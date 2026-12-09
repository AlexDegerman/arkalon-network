import 'server-only'
import pool from '@/lib/db'

// The hub is excluded because every player uses it
const HUB_APP = 'network'

export async function getMutualApps(
  coreId: string,
  friendCoreIds: string[]
): Promise<Map<string, string[]>> {
  const map = new Map<string, string[]>()
  if (friendCoreIds.length === 0) return map

  const result = await pool.query<{ core_id: string; app: string }>(
    `SELECT
      core_id,
      app
    FROM presence_apps
    WHERE core_id = ANY($1::uuid[])
      AND app <> $2`,
    [[coreId, ...friendCoreIds], HUB_APP]
  )

  const callerApps = new Set<string>()
  const friendApps = new Map<string, Set<string>>()

  for (const row of result.rows) {
    if (row.core_id === coreId) {
      callerApps.add(row.app)
    } else {
      let set = friendApps.get(row.core_id)
      if (!set) {
        set = new Set<string>()
        friendApps.set(row.core_id, set)
      }
      set.add(row.app)
    }
  }

  if (callerApps.size === 0) return map

  for (const [friendId, apps] of friendApps) {
    const mutual = [...apps].filter((app) => callerApps.has(app))
    if (mutual.length > 0) {
      map.set(friendId, mutual)
    }
  }

  return map
}
