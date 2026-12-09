import 'server-only'
import pool from '@/lib/db'

type ChatMessage = {
  id: string
  senderId: string
  body: string
  createdAt: string
}

async function areFriends(
  coreId: string,
  otherCoreId: string
): Promise<boolean> {
  const result = await pool.query(
    `SELECT 1 FROM friendships
     WHERE user_a = LEAST($1::uuid, $2::uuid)
       AND user_b = GREATEST($1::uuid, $2::uuid)
       AND status = 'accepted'
     LIMIT 1`,
    [coreId, otherCoreId]
  )
  return (result.rowCount ?? 0) > 0
}

export async function getHistory(
  coreId: string,
  otherCoreId: string,
  afterId?: string,
  beforeId?: string
): Promise<{ allowed: boolean; messages: ChatMessage[] }> {
  if (!(await areFriends(coreId, otherCoreId))) {
    return { allowed: false, messages: [] }
  }

  let result
  if (afterId) {
    result = await pool.query(
      `SELECT id, sender_id, body, created_at
       FROM messages
       WHERE user_a = LEAST($1::uuid, $2::uuid)
         AND user_b = GREATEST($1::uuid, $2::uuid)
         AND id > $3
       ORDER BY id ASC
       LIMIT 50`,
      [coreId, otherCoreId, afterId]
    )
  } else if (beforeId) {
    result = await pool.query(
      `SELECT
        id,
        sender_id,
        body,
        created_at
      FROM (
        SELECT
          id,
          sender_id,
          body,
          created_at
        FROM messages
        WHERE user_a = LEAST($1::uuid, $2::uuid)
          AND user_b = GREATEST($1::uuid, $2::uuid)
          AND id < $3::bigint
        ORDER BY id DESC
        LIMIT 50
      ) sub
      ORDER BY id ASC`,
      [coreId, otherCoreId, beforeId]
    )
  } else {
    result = await pool.query(
      `SELECT id, sender_id, body, created_at FROM (
         SELECT id, sender_id, body, created_at
         FROM messages
         WHERE user_a = LEAST($1::uuid, $2::uuid)
           AND user_b = GREATEST($1::uuid, $2::uuid)
         ORDER BY id DESC
         LIMIT 50
       ) sub ORDER BY id ASC`,
      [coreId, otherCoreId]
    )
  }

  const messages: ChatMessage[] = result.rows.map(
    (row: {
      id: string
      sender_id: string
      body: string
      created_at: Date
    }) => ({
      id: String(row.id),
      senderId: row.sender_id,
      body: row.body,
      createdAt: new Date(row.created_at).toISOString()
    })
  )

  return { allowed: true, messages }
}

export async function sendMessage(
  coreId: string,
  otherCoreId: string,
  body: string
): Promise<{ success: boolean; error?: string; message?: ChatMessage }> {
  // Validate body
  const trimmed = body?.trim() ?? ''
  if (trimmed.length === 0) {
    return { success: false, error: 'Message cannot be empty' }
  }
  if (trimmed.length > 500) {
    return { success: false, error: 'Message is too long' }
  }

  // Friendship check
  if (!(await areFriends(coreId, otherCoreId))) {
    return { success: false, error: 'You can no longer chat with this player' }
  }

  // Rate limit by database count: 20 per minute
  const countResult = await pool.query(
    `SELECT COUNT(*) AS cnt FROM messages
      WHERE sender_id = $1
        AND created_at > NOW() - INTERVAL '1 minute'`,
    [coreId]
  )
  if (parseInt(countResult.rows[0].cnt, 10) >= 20) {
    return { success: false, error: 'Slow down a little' }
  }

  // Insert
  const result = await pool.query(
    `INSERT INTO messages (user_a, user_b, sender_id, body, created_at)
      VALUES (LEAST($1::uuid, $2::uuid), GREATEST($1::uuid, $2::uuid), $1, $3, NOW())
      RETURNING id, sender_id, body, created_at`,
    [coreId, otherCoreId, trimmed]
  )

  const row = result.rows[0]
  return {
    success: true,
    message: {
      id: String(row.id),
      senderId: row.sender_id,
      body: row.body,
      createdAt: new Date(row.created_at).toISOString()
    }
  }
}
