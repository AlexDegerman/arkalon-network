'use server'

import pool from '@/lib/db'
import { validateOwnership } from '@/lib/identity/validateOwnership'
import type { InterestVote } from '@/types/registry'

// Visitor's own votes for every app in one query, keyed by app slug
export async function getAppInterestsAction() {
  const votes: Record<string, InterestVote> = {}

  try {
    const ownership = await validateOwnership()
    if (!ownership.valid) {
      return { status: 'success' as const, votes }
    }

    const result = await pool.query<{ app_slug: string; vote: InterestVote }>(
      `SELECT app_slug, vote FROM app_interest_votes WHERE core_id = $1`,
      [ownership.coreId]
    )

    for (const row of result.rows) {
      votes[row.app_slug] = row.vote
    }

    return { status: 'success' as const, votes }
  } catch (err) {
    console.error('[getAppInterestsAction]', err)
    return { status: 'success' as const, votes }
  }
}
