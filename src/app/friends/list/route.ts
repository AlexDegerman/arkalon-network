import { NextResponse } from 'next/server'
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'
import { getFriends } from '@/lib/friends'
import { getPresenceForUsers } from '@/lib/presence'
import { getMutualApps } from '@/lib/mutualApps'
import { getUnreadCounts } from '@/lib/messageReadCursors'
import { getNotesBatch } from '@/lib/friendNotes'
import { MAX_FRIENDS } from '@/lib/friendLimit'

export async function POST(req: Request) {
  if (!checkInternalSecret(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    let body: { coreId?: string; enrich?: boolean } = {}
    try {
      body = await req.json()
    } catch {}

    const coreId = validateUuid(body.coreId)
    if (!coreId) {
      return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
    }

    const baseFriends = await getFriends(coreId)

    if (!body.enrich) {
      return NextResponse.json(baseFriends)
    }

    const friendIds = baseFriends.map((f) => f.coreId)

    const [presenceMap, mutualAppsMap, unreadMap, notesMap] = await Promise.all(
      [
        getPresenceForUsers(friendIds),
        getMutualApps(coreId, friendIds),
        getUnreadCounts(coreId, friendIds),
        getNotesBatch(coreId, friendIds)
      ]
    )

    const enriched = baseFriends.map((f) => ({
      ...f,
      presence: presenceMap.get(f.coreId) ?? null,
      mutualApps: mutualAppsMap.get(f.coreId) ?? [],
      unreadCount: unreadMap.get(f.coreId) ?? 0,
      note: notesMap.get(f.coreId) ?? ''
    }))

    return NextResponse.json({
      friends: enriched,
      meta: { limit: MAX_FRIENDS, count: baseFriends.length }
    })
  } catch (err) {
    console.error('[API /friends/list]', err)
    return NextResponse.json({ error: 'Internal error' }, { status: 500 })
  }
}
