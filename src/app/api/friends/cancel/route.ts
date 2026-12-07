import { NextResponse } from 'next/server'
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'
import { cancelRequest } from '@/lib/friends'

export async function POST(req: Request) {
  if (!checkInternalSecret(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: { coreId?: string; requestId?: string } = {}
    try {
      body = await req.json()
    } catch {}

    const coreId = validateUuid(body.coreId)
    const requestId = validateUuid(body.requestId)
    if (!coreId || !requestId) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const result = await cancelRequest(coreId, requestId)
    return NextResponse.json(result)
  } catch (err) {
    console.error('[API /friends/cancel]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
