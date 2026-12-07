import { NextResponse } from 'next/server'
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'
import { sendMessage } from '@/lib/messages'

export async function POST(req: Request) {
  if (!checkInternalSecret(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: { coreId?: string; otherCoreId?: string; body?: string } = {}
    try {
      body = await req.json()
    } catch {}

    const coreId = validateUuid(body.coreId)
    const otherCoreId = validateUuid(body.otherCoreId)
    if (!coreId || !otherCoreId || typeof body.body !== 'string') {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const result = await sendMessage(coreId, otherCoreId, body.body)
    return NextResponse.json(result)
  } catch (err) {
    console.error('[API /messages/send]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
