import 'server-only'
import pool from '@/lib/db'
import { APP_SLUG_RE } from '@/lib/internalAuth'

const VALID_REASONS = [
  'harassment',
  'spam',
  'inappropriate_name',
  'cheating',
  'other'
] as const

export async function reportUser(
  coreId: string,
  reportedCoreId: string,
  reason: string,
  details: string | null | undefined,
  source: string | null | undefined
): Promise<{ success: boolean; error?: string }> {
  // Self check
  if (coreId === reportedCoreId) {
    return { success: false, error: 'You cannot report yourself' }
  }

  // Validate reason
  if (!VALID_REASONS.includes(reason as (typeof VALID_REASONS)[number])) {
    return { success: false, error: 'Invalid reason' }
  }

  // Validate reported player exists
  const target = await pool.query(
    `SELECT id FROM core_identities WHERE id = $1`,
    [reportedCoreId]
  )
  if (target.rows.length === 0) {
    return { success: false, error: 'Player not found' }
  }

  // Rate limit by database count: 5 per hour
  const countResult = await pool.query(
    `SELECT COUNT(*) AS cnt FROM reports
      WHERE reporter_id = $1
        AND created_at > NOW() - INTERVAL '1 hour'`,
    [coreId]
  )
  if (parseInt(countResult.rows[0].cnt, 10) >= 5) {
    return { success: false, error: 'Too many reports, try again later' }
  }

  // Clean details
  let cleanDetails: string | null = null
  if (details && typeof details === 'string') {
    const trimmed = details.trim().slice(0, 500)
    if (trimmed.length > 0) cleanDetails = trimmed
  }

  // Clean source
  let cleanSource = 'unknown'
  if (source && typeof source === 'string' && APP_SLUG_RE.test(source)) {
    cleanSource = source
  }

  // Insert with ON CONFLICT DO NOTHING on the open pair
  await pool.query(
    `INSERT INTO reports (id, reporter_id, reported_id, reason, details, source, status, created_at)
      VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, 'open', NOW())
      ON CONFLICT DO NOTHING`,
    [coreId, reportedCoreId, reason, cleanDetails, cleanSource]
  )

  return { success: true }
}
