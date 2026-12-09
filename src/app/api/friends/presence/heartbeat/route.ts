import { NextResponse } from 'next/server'
import {
  APP_SLUG_RE,
  checkInternalSecret,
  validateUuid
} from '@/lib/internalAuth'
import { upsertPresence } from '@/lib/presence'

export async function POST(req: Request) {
  if (!checkInternalSecret(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: { coreId?: string; app?: string; isInteraction?: boolean } = {}
    try {
      body = await req.json()
    } catch {}

    const coreId = validateUuid(body.coreId)
    const app = typeof body.app === 'string' ? body.app.trim() : ''
    if (
      !coreId ||
      !APP_SLUG_RE.test(app) ||
      typeof body.isInteraction !== 'boolean'
    ) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    await upsertPresence(coreId, app, body.isInteraction)
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[API /friends/presence/heartbeat]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
