import 'server-only'
import pool from '@/lib/db'

export type PresenceStatus = 'online' | 'away' | 'offline'

export type PresenceInfo = {
  status: PresenceStatus
  app: string
  lastSeen: string
}

const RATE_LIMIT_MS = 10_000
const ONLINE_WINDOW_MS = 2 * 60 * 1000
const AWAY_INTERACTION_WINDOW_MS = 5 * 60 * 1000

export async function upsertPresence(
  coreId: string,
  app: string,
  isInteraction: boolean
): Promise<void> {
  const existing = await pool.query<{ last_seen: Date }>(
    `SELECT last_seen
    FROM presence
    WHERE core_id = $1::uuid`,
    [coreId]
  )

  if (existing.rows.length > 0) {
    const ageMs = Date.now() - new Date(existing.rows[0].last_seen).getTime()
    if (ageMs < RATE_LIMIT_MS) return
  }

  await pool.query(
    `INSERT INTO presence (core_id, app, last_seen, last_interaction)
    VALUES ($1::uuid, $2, now(), now())
    ON CONFLICT (core_id) DO UPDATE
    SET app = excluded.app,
      last_seen = now(),
      last_interaction = CASE
        WHEN $3 THEN now()
        ELSE presence.last_interaction
      END`,
    [coreId, app, isInteraction]
  )
}

export async function getPresenceForUsers(
  coreIds: string[]
): Promise<Map<string, PresenceInfo>> {
  const map = new Map<string, PresenceInfo>()
  if (coreIds.length === 0) return map

  const result = await pool.query<{
    core_id: string
    app: string
    last_seen: Date
    last_interaction: Date
  }>(
    `SELECT core_id, app, last_seen, last_interaction
    FROM presence
    WHERE core_id = ANY($1::uuid[])`,
    [coreIds]
  )

  const now = Date.now()
  for (const row of result.rows) {
    const lastSeenMs = new Date(row.last_seen).getTime()
    const lastInteractionMs = new Date(row.last_interaction).getTime()

    let status: PresenceStatus = 'offline'
    if (now - lastSeenMs <= ONLINE_WINDOW_MS) {
      status =
        now - lastInteractionMs <= AWAY_INTERACTION_WINDOW_MS
          ? 'online'
          : 'away'
    }

    map.set(row.core_id, {
      status,
      app: row.app,
      lastSeen: new Date(row.last_seen).toISOString()
    })
  }

  return map
}
