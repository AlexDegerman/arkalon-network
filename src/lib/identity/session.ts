import 'server-only'
import pool from '@/lib/db'
import { signSessionToken, hashSessionToken } from '@/lib/identity/recoveryCode'

const DAY_MS = 24 * 60 * 60 * 1000
const SESSION_MS = 30 * DAY_MS

export async function issueSession(coreId: string): Promise<string> {
  const sessionToken = signSessionToken(coreId)
  await pool.query(
    `INSERT INTO validated_sessions (id, core_id, session_token, created_at, expires_at)
      VALUES (gen_random_uuid(), $1, $2, now(), now() + interval '30 days')`,
    [coreId, hashSessionToken(sessionToken)]
  )
  return sessionToken
}

// Rolls a live session to a full 30 days, writing at most once a day
export async function extendSessionIfDue(
  tokenHash: string,
  expiresAt: Date
): Promise<void> {
  if (Date.now() + SESSION_MS - expiresAt.getTime() < DAY_MS) return
  await pool.query(
    `UPDATE validated_sessions
    SET expires_at = now() + interval '30 days'
    WHERE session_token = $1`,
    [tokenHash]
  )
}

export async function hasLiveSession(coreId: string): Promise<boolean> {
  const result = await pool.query(
    `SELECT 1
    FROM validated_sessions
    WHERE core_id = $1::uuid
      AND expires_at > now()
    LIMIT 1`,
    [coreId]
  )
  return result.rows.length > 0
}
