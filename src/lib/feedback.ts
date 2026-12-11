import 'server-only'
import pool from '@/lib/db'
import type {
  FeedbackAuthor,
  FeedbackStatus,
  FeedbackThread,
  FeedbackThreadSummary
} from '@/types/feedback'

// Room for an attached AI transcript, Discord embeds allow 4096
export const FEEDBACK_MAX_LENGTH = 4000

const HOURLY_LIMIT = 10

export function cleanFeedbackBody(body: unknown): string | null {
  if (typeof body !== 'string') return null
  const trimmed = body.trim().slice(0, FEEDBACK_MAX_LENGTH)
  return trimmed.length > 0 ? trimmed : null
}

// Counts new threads and follow-ups together
export async function isFeedbackRateLimited(coreId: string): Promise<boolean> {
  const result = await pool.query<{ cnt: number }>(
    `SELECT count(*)::int AS cnt
    FROM feedback_messages m
    JOIN feedback_threads t ON t.id = m.thread_id
    WHERE t.core_id = $1
      AND m.author = 'player'
      AND m.created_at > now() - interval '1 hour'`,
    [coreId]
  )
  return Number(result.rows[0]?.cnt ?? 0) >= HOURLY_LIMIT
}

export async function createThread(params: {
  coreId: string
  appSlug: string
  category: string
  body: string
  hasScreenshot: boolean
}): Promise<{ id: string; number: number }> {
  const result = await pool.query<{ id: string; number: number }>(
    `WITH thread AS (
      INSERT INTO feedback_threads (
        core_id,
        app_slug,
        category,
        has_screenshot
      )
      VALUES ($1, $2, $3, $4)
      RETURNING id, number
    ),
    message AS (
      INSERT INTO feedback_messages (
        thread_id,
        author,
        body
      )
      SELECT id, 'player', $5
      FROM thread
    )
    SELECT id, number
    FROM thread`,
    [
      params.coreId,
      params.appSlug,
      params.category,
      params.hasScreenshot,
      params.body
    ]
  )
  return result.rows[0]
}

export async function deleteThread(id: string): Promise<void> {
  await pool.query(`DELETE FROM feedback_threads WHERE id = $1`, [id])
}

// Enforces the 180-day feedback retention from the Privacy Policy
export function purgeExpiredThreads(): void {
  pool
    .query(
      `DELETE FROM feedback_threads
      WHERE updated_at < now() - interval '180 days'`
    )
    .catch((err) => console.error('[purgeExpiredThreads]', err))
}

export async function listThreads(
  coreId: string
): Promise<FeedbackThreadSummary[]> {
  const result = await pool.query<{
    number: number
    app_slug: string
    category: string
    status: FeedbackStatus
    preview: string
    updated_at: Date
    unread: boolean
  }>(
    `SELECT
      t.number,
      t.app_slug,
      t.category,
      t.status,
      left(first_message.body, 140) AS preview,
      t.updated_at,
      coalesce(t.last_dev_reply_at > t.user_last_read_at, false) AS unread
    FROM feedback_threads t
    CROSS JOIN LATERAL (
      SELECT m.body
      FROM feedback_messages m
      WHERE m.thread_id = t.id
      ORDER BY m.id
      LIMIT 1
    ) first_message
    WHERE t.core_id = $1
    ORDER BY t.updated_at DESC
    LIMIT 50`,
    [coreId]
  )
  return result.rows.map((row) => ({
    number: row.number,
    appSlug: row.app_slug,
    category: row.category,
    status: row.status,
    preview: row.preview,
    updatedAt: row.updated_at.toISOString(),
    unread: row.unread
  }))
}

// Without coreId the thread is read as the developer, with no owner check
export async function getThread(
  number: number,
  coreId?: string
): Promise<FeedbackThread | null> {
  const threadResult = await pool.query<{
    id: string
    number: number
    app_slug: string
    category: string
    status: FeedbackStatus
    has_screenshot: boolean
    created_at: Date
    nickname: string
    short_id: string | null
  }>(
    `SELECT
      t.id,
      t.number,
      t.app_slug,
      t.category,
      t.status,
      t.has_screenshot,
      t.created_at,
      ci.nickname,
      ci.short_id
    FROM feedback_threads t
    JOIN core_identities ci ON ci.id = t.core_id
    WHERE t.number = $1
      AND ($2::uuid IS NULL OR t.core_id = $2::uuid)`,
    [number, coreId ?? null]
  )
  const thread = threadResult.rows[0]
  if (!thread) return null

  const messagesResult = await pool.query<{
    id: string
    author: FeedbackAuthor
    body: string
    created_at: Date
  }>(
    `SELECT
      id::text AS id,
      author,
      body,
      created_at
    FROM feedback_messages
    WHERE thread_id = $1
    ORDER BY id`,
    [thread.id]
  )

  return {
    number: thread.number,
    appSlug: thread.app_slug,
    category: thread.category,
    status: thread.status,
    hasScreenshot: thread.has_screenshot,
    nickname: thread.nickname,
    shortId: thread.short_id || 'n/a',
    createdAt: thread.created_at.toISOString(),
    messages: messagesResult.rows.map((row) => ({
      id: row.id,
      author: row.author,
      body: row.body,
      createdAt: row.created_at.toISOString()
    }))
  }
}

export async function markThreadRead(
  coreId: string,
  number: number
): Promise<void> {
  await pool.query(
    `UPDATE feedback_threads
    SET user_last_read_at = now()
    WHERE number = $1
      AND core_id = $2`,
    [number, coreId]
  )
}

// A follow-up reopens the thread
export async function addPlayerMessage(
  coreId: string,
  number: number,
  body: string
): Promise<{ appSlug: string; category: string } | null> {
  const result = await pool.query<{ app_slug: string; category: string }>(
    `WITH thread AS (
      UPDATE feedback_threads
      SET
        status = 'received',
        updated_at = now()
      WHERE number = $1
        AND core_id = $2
      RETURNING id, app_slug, category
    ),
    message AS (
      INSERT INTO feedback_messages (
        thread_id,
        author,
        body
      )
      SELECT id, 'player', $3
      FROM thread
    )
    SELECT app_slug, category
    FROM thread`,
    [number, coreId, body]
  )
  const row = result.rows[0]
  return row ? { appSlug: row.app_slug, category: row.category } : null
}

export async function addDevReply(
  number: number,
  body: string
): Promise<boolean> {
  const result = await pool.query(
    `WITH thread AS (
      UPDATE feedback_threads
      SET
        status = 'replied',
        last_dev_reply_at = now(),
        updated_at = now()
      WHERE number = $1
      RETURNING id
    ),
    message AS (
      INSERT INTO feedback_messages (
        thread_id,
        author,
        body
      )
      SELECT id, 'dev', $2
      FROM thread
    )
    SELECT id
    FROM thread`,
    [number, body]
  )
  return (result.rowCount ?? 0) > 0
}

// Without coreId the thread is closed as the developer
export async function closeThread(
  number: number,
  coreId?: string
): Promise<boolean> {
  const result = await pool.query(
    `UPDATE feedback_threads
    SET
      status = 'closed',
      updated_at = now()
    WHERE number = $1
      AND ($2::uuid IS NULL OR core_id = $2::uuid)`,
    [number, coreId ?? null]
  )
  return (result.rowCount ?? 0) > 0
}

export async function getUnreadCount(coreId: string): Promise<number> {
  const result = await pool.query<{ cnt: number }>(
    `SELECT count(*)::int AS cnt
    FROM feedback_threads
    WHERE core_id = $1
      AND last_dev_reply_at > user_last_read_at`,
    [coreId]
  )
  return Number(result.rows[0]?.cnt ?? 0)
}
