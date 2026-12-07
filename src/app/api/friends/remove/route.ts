import { NextResponse } from 'next/server'
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'
import { removeFriend } from '@/lib/friends'

export async function POST(req: Request) {
  if (!checkInternalSecret(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: { coreId?: string; otherCoreId?: string } = {}
    try {
      body = await req.json()
    } catch {}

    const coreId = validateUuid(body.coreId)
    const otherCoreId = validateUuid(body.otherCoreId)
    if (!coreId || !otherCoreId) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const result = await removeFriend(coreId, otherCoreId)
    return NextResponse.json(result)
  } catch (err) {
    console.error('[API /friends/remove]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
