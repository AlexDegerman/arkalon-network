import { NextResponse } from 'next/server'
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'
import { reportUser } from '@/lib/reports'

export async function POST(req: Request) {
  if (!checkInternalSecret(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: {
      coreId?: string
      reportedCoreId?: string
      reason?: string
      details?: string
      source?: string
    } = {}
    try {
      body = await req.json()
    } catch {}

    const coreId = validateUuid(body.coreId)
    const reportedCoreId = validateUuid(body.reportedCoreId)
    if (!coreId || !reportedCoreId || typeof body.reason !== 'string') {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const result = await reportUser(
      coreId,
      reportedCoreId,
      body.reason,
      body.details,
      body.source
    )
    return NextResponse.json(result)
  } catch (err) {
    console.error('[API /friends/report]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
