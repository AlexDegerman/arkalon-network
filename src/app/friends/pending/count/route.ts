import { NextResponse } from 'next/server'
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'
import pool from '@/lib/db'

export async function POST(req: Request) {
  if (!checkInternalSecret(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: { coreId?: string } = {}
    try {
      body = await req.json()
    } catch {}

    const coreId = validateUuid(body.coreId)
    if (!coreId) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const result = await pool.query<{ cnt: number }>(
      `SELECT count(*)::int AS cnt
      FROM friendships
      WHERE (user_a = $1::uuid OR user_b = $1::uuid)
        AND status = 'pending'
        AND initiated_by != $1::uuid`,
      [coreId]
    )

    return NextResponse.json({ count: Number(result.rows[0]?.cnt ?? 0) })
  } catch (err) {
    console.error('[API /friends/pending/count]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
