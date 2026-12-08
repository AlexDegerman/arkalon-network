import { NextResponse } from 'next/server'
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'
import { getNote } from '@/lib/friendNotes'

export async function POST(req: Request) {
  if (!checkInternalSecret(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: { coreId?: string; friendCoreId?: string } = {}
    try {
      body = await req.json()
    } catch {}

    const coreId = validateUuid(body.coreId)
    const friendCoreId = validateUuid(body.friendCoreId)
    if (!coreId || !friendCoreId) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const note = await getNote(coreId, friendCoreId)
    return NextResponse.json({ note })
  } catch (err) {
    console.error('[API /friends/note/get]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
