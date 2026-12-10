import { NextResponse } from 'next/server'
import pool from '@/lib/db'
import { checkInternalSecret } from '@/lib/internalAuth'

export const dynamic = 'force-dynamic'

interface CountsRow {
  total: string
  active_24h: string
  active_7d: string
  new_24h: string
  new_7d: string
  friendships: string
  messages: string
}

interface CounterRow {
  counter_key: string
  value: string
}

const COUNTS_SQL = `
  SELECT
    COUNT(*)::text AS total,
    COUNT(*) FILTER (WHERE last_seen_at >= now() - interval '24 hours')::text AS active_24h,
    COUNT(*) FILTER (WHERE last_seen_at >= now() - interval '7 days')::text AS active_7d,
    COUNT(*) FILTER (WHERE created_at >= now() - interval '24 hours')::text AS new_24h,
    COUNT(*) FILTER (WHERE created_at >= now() - interval '7 days')::text AS new_7d,
    (SELECT COUNT(*) FROM friendships WHERE status = 'accepted')::text AS friendships,
    (SELECT COUNT(*) FROM messages)::text AS messages
  FROM core_identities
`

const COUNTERS_SQL = `
  SELECT
    counter_key,
    value::text AS value
  FROM nexus_counters
`

export async function GET(request: Request) {
  if (!checkInternalSecret(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const [countsRes, countersRes] = await Promise.all([
      pool.query<CountsRow>(COUNTS_SQL),
      pool.query<CounterRow>(COUNTERS_SQL)
    ])

    const c = countsRes.rows[0]
    const counters = new Map(
      countersRes.rows.map((row) => [row.counter_key, row.value])
    )

    const payload = {
      schemaVersion: 1,
      app: 'network',
      generatedAt: new Date().toISOString(),
      players: {
        total: Number(c.total),
        active24h: Number(c.active_24h),
        active7d: Number(c.active_7d),
        new24h: Number(c.new_24h),
        new7d: Number(c.new_7d)
      },
      playtime: null,
      metrics: {
        friendships_total: c.friendships,
        messages_total: c.messages,
        ai_queries_total: counters.get('ai_queries') ?? '0',
        nickname_rerolls_total: counters.get('nickname_rerolls') ?? '0'
      },
      distributions: {}
    }

    return NextResponse.json(payload, {
      status: 200,
      headers: { 'Cache-Control': 'no-store, no-cache' }
    })
  } catch (err) {
    console.error('[GET /api/internal/nexus-stats] error:', err)
    return NextResponse.json(
      { error: 'Failed to query stats' },
      { status: 500 }
    )
  }
}
