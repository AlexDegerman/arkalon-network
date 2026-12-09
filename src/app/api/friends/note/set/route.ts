import { NextResponse } from 'next/server'
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'
import { setNote } from '@/lib/friendNotes'

export async function POST(req: Request) {
  if (!checkInternalSecret(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: { coreId?: string; friendCoreId?: string; note?: string } = {}
    try {
      body = await req.json()
    } catch {}

    const coreId = validateUuid(body.coreId)
    const friendCoreId = validateUuid(body.friendCoreId)
    if (!coreId || !friendCoreId || typeof body.note !== 'string') {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const result = await setNote(coreId, friendCoreId, body.note)
    return NextResponse.json(result)
  } catch (err) {
    console.error('[API /friends/note/set]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
