import 'server-only'
import pool from '@/lib/db'

export type NexusCounterKey = 'ai_queries' | 'nickname_rerolls'

// Fire-and-forget: never awaited, errors swallowed, host actions are unaffected
export function incrementNexusCounter(key: NexusCounterKey): void {
  try {
    pool
      .query(
        `
        INSERT INTO nexus_counters (
          counter_key,
          value
        )
        VALUES (
          $1,
          1
        )
        ON CONFLICT (counter_key) DO UPDATE
        SET
          value = nexus_counters.value + 1,
          updated_at = now()
        `,
        [key]
      )
      .catch(() => {})
  } catch {}
}
