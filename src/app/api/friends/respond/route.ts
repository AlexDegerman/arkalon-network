import { NextResponse } from 'next/server'
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'
import { respondToRequest } from '@/lib/friends'

export async function POST(req: Request) {
  if (!checkInternalSecret(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: { coreId?: string; requestId?: string; accept?: boolean } = {}
    try {
      body = await req.json()
    } catch {}

    const coreId = validateUuid(body.coreId)
    const requestId = validateUuid(body.requestId)
    if (!coreId || !requestId || typeof body.accept !== 'boolean') {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const result = await respondToRequest(coreId, requestId, body.accept)
    return NextResponse.json(result)
  } catch (err) {
    console.error('[API /friends/respond]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
