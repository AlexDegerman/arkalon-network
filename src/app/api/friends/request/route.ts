import { NextResponse } from 'next/server'
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'
import { sendRequest } from '@/lib/friends'

export async function POST(req: Request) {
  if (!checkInternalSecret(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: { coreId?: string; query?: string; shortId?: string } = {}
    try {
      body = await req.json()
    } catch {}

    const coreId = validateUuid(body.coreId)
    if (!coreId) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const query = typeof body.query === 'string' ? body.query : ''
    const shortId = typeof body.shortId === 'string' ? body.shortId : undefined

    const result = await sendRequest(coreId, query, shortId)
    return NextResponse.json(result)
  } catch (err) {
    console.error('[API /friends/request]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
