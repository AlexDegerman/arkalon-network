import 'server-only'
import pool from '@/lib/db'

type FriendsSummary = {
  incomingRequests: number
  unreadMessages: number
}

export async function getSummary(coreId: string): Promise<FriendsSummary> {
  const [requests, unread] = await Promise.all([
    pool.query<{ cnt: number }>(
      `SELECT count(*)::int AS cnt
      FROM friendships
      WHERE (user_a = $1::uuid OR user_b = $1::uuid)
        AND status = 'pending'
        AND initiated_by != $1::uuid`,
      [coreId]
    ),
    pool.query<{ cnt: number }>(
      `SELECT count(*)::int AS cnt
      FROM messages m
      JOIN friendships f
        ON f.user_a = m.user_a
        AND f.user_b = m.user_b
        AND f.status = 'accepted'
      LEFT JOIN message_read_cursors c
        ON c.core_id = $1::uuid
        AND c.friend_core_id = m.sender_id
      WHERE (m.user_a = $1::uuid OR m.user_b = $1::uuid)
        AND m.sender_id != $1::uuid
        AND m.id > coalesce(c.last_read_message_id, 0)`,
      [coreId]
    )
  ])

  return {
    incomingRequests: Number(requests.rows[0]?.cnt ?? 0),
    unreadMessages: Number(unread.rows[0]?.cnt ?? 0)
  }
}
