import 'server-only'
import pool from '@/lib/db'

export async function getNote(
  coreId: string,
  friendCoreId: string
): Promise<string> {
  const result = await pool.query<{ note: string }>(
    `SELECT note
    FROM friend_notes
    WHERE core_id = $1::uuid
      AND friend_core_id = $2::uuid`,
    [coreId, friendCoreId]
  )
  return result.rows[0]?.note ?? ''
}

export async function setNote(
  coreId: string,
  friendCoreId: string,
  note: string
): Promise<{ success: boolean; error?: string }> {
  if (note.length > 200) {
    return { success: false, error: 'Note is too long (max 200 characters).' }
  }

  const friendship = await pool.query(
    `SELECT 1
    FROM friendships
    WHERE user_a = LEAST($1::uuid, $2::uuid)
      AND user_b = GREATEST($1::uuid, $2::uuid)
      AND status = 'accepted'
    LIMIT 1`,
    [coreId, friendCoreId]
  )
  if ((friendship.rowCount ?? 0) === 0) {
    return { success: false, error: 'Not friends.' }
  }

  await pool.query(
    `INSERT INTO friend_notes (core_id, friend_core_id, note, updated_at)
    VALUES ($1::uuid, $2::uuid, $3, now())
    ON CONFLICT (core_id, friend_core_id) DO UPDATE
    SET note = excluded.note,
      updated_at = now()`,
    [coreId, friendCoreId, note]
  )

  return { success: true }
}

export async function getNotesBatch(
  coreId: string,
  friendCoreIds: string[]
): Promise<Map<string, string>> {
  const map = new Map<string, string>()
  if (friendCoreIds.length === 0) return map

  const result = await pool.query<{ friend_core_id: string; note: string }>(
    `SELECT friend_core_id, note
    FROM friend_notes
    WHERE core_id = $1::uuid
      AND friend_core_id = ANY($2::uuid[])`,
    [coreId, friendCoreIds]
  )

  for (const row of result.rows) {
    if (row.note) {
      map.set(row.friend_core_id, row.note)
    }
  }

  return map
}
