import 'server-only'
import pool from '@/lib/db'

export const MAX_FRIENDS = 100

export async function checkFriendLimit(coreId: string): Promise<boolean> {
  const result = await pool.query<{ cnt: number }>(
    `SELECT count(*)::int AS cnt
    FROM friendships
    WHERE (user_a = $1::uuid OR user_b = $1::uuid)
      AND status = 'accepted'`,
    [coreId]
  )
  return Number(result.rows[0]?.cnt ?? 0) < MAX_FRIENDS
}
