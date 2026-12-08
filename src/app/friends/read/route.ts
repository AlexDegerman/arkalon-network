import { NextResponse } from 'next/server'
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'
import { markRead } from '@/lib/messageReadCursors'

const DIGITS_RE = /^\d+$/

export async function POST(req: Request) {
  if (!checkInternalSecret(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: { coreId?: string; friendCoreId?: string; messageId?: string } =
      {}
    try {
      body = await req.json()
    } catch {}

    const coreId = validateUuid(body.coreId)
    const friendCoreId = validateUuid(body.friendCoreId)
    if (
      !coreId ||
      !friendCoreId ||
      typeof body.messageId !== 'string' ||
      !DIGITS_RE.test(body.messageId)
    ) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    await markRead(coreId, friendCoreId, body.messageId)
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[API /friends/read]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
