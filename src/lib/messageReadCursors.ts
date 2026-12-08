import 'server-only'
import pool from '@/lib/db'

export async function markRead(
  coreId: string,
  friendCoreId: string,
  messageId: string
): Promise<void> {
  await pool.query(
    `INSERT INTO message_read_cursors (core_id, friend_core_id, last_read_message_id)
    VALUES ($1::uuid, $2::uuid, $3::bigint)
    ON CONFLICT (core_id, friend_core_id) DO UPDATE
    SET last_read_message_id = greatest(
      message_read_cursors.last_read_message_id,
      excluded.last_read_message_id
    )`,
    [coreId, friendCoreId, messageId]
  )
}

export async function getUnreadCounts(
  coreId: string,
  friendCoreIds: string[]
): Promise<Map<string, number>> {
  const map = new Map<string, number>()
  if (friendCoreIds.length === 0) return map

  const result = await pool.query<{
    friend_core_id: string
    unread_count: number
  }>(
    `SELECT
      m.sender_id AS friend_core_id,
      count(*)::int AS unread_count
    FROM messages m
    LEFT JOIN message_read_cursors c
      ON c.core_id = $1::uuid
      AND c.friend_core_id = m.sender_id
    WHERE (m.user_a = $1::uuid OR m.user_b = $1::uuid)
      AND m.sender_id = ANY($2::uuid[])
      AND m.sender_id != $1::uuid
      AND m.id > coalesce(c.last_read_message_id, 0)
    GROUP BY m.sender_id`,
    [coreId, friendCoreIds]
  )

  for (const row of result.rows) {
    if (row.unread_count > 0) {
      map.set(row.friend_core_id, row.unread_count)
    }
  }

  return map
}
