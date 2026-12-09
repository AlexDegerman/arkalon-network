import { NextResponse } from 'next/server'
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'
import { getSummary } from '@/lib/friendsSummary'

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

    const summary = await getSummary(coreId)
    return NextResponse.json(summary)
  } catch (err) {
    console.error('[API /friends/summary]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
