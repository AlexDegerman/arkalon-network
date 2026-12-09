import { NextResponse } from 'next/server'
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'
import { getHistory } from '@/lib/messages'

const DIGITS_RE = /^\d+$/

export async function POST(req: Request) {
  if (!checkInternalSecret(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: {
      coreId?: string
      otherCoreId?: string
      afterId?: string
      beforeId?: string
    } = {}
    try {
      body = await req.json()
    } catch {}

    const coreId = validateUuid(body.coreId)
    const otherCoreId = validateUuid(body.otherCoreId)
    if (!coreId || !otherCoreId) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const hasAfter = body.afterId !== undefined && body.afterId !== null
    const hasBefore = body.beforeId !== undefined && body.beforeId !== null

    // Only one paging direction per request
    if (hasAfter && hasBefore) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    if (hasAfter) {
      if (typeof body.afterId !== 'string' || !DIGITS_RE.test(body.afterId)) {
        return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
      }
    }

    if (hasBefore) {
      if (typeof body.beforeId !== 'string' || !DIGITS_RE.test(body.beforeId)) {
        return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
      }
    }

    const result = await getHistory(
      coreId,
      otherCoreId,
      body.afterId || undefined,
      body.beforeId || undefined
    )
    return NextResponse.json(result)
  } catch (err) {
    console.error('[API /messages/history]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
