import { NextResponse } from 'next/server'
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'
import { getFriends } from '@/lib/friends'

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

    const friends = await getFriends(coreId)
    return NextResponse.json(friends)
  } catch (err) {
    console.error('[API /friends/list]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
