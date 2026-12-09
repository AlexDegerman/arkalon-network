import 'server-only'
import { getFriends } from '@/lib/friends'
import { getPresenceForUsers, type PresenceInfo } from '@/lib/presence'
import { getMutualApps } from '@/lib/mutualApps'
import { getUnreadCounts } from '@/lib/messageReadCursors'
import { getNotesBatch } from '@/lib/friendNotes'
import { MAX_FRIENDS } from '@/lib/friendLimit'

type EnrichedFriend = {
  coreId: string
  shortId: string
  nickname: string
  presence: PresenceInfo | null
  mutualApps: string[]
  unreadCount: number
  note: string
}

type FriendsMeta = {
  limit: number
  count: number
}

export async function getEnrichedFriends(
  coreId: string
): Promise<{ friends: EnrichedFriend[]; meta: FriendsMeta }> {
  const baseFriends = await getFriends(coreId)
  const friendIds = baseFriends.map((f) => f.coreId)

  const [presenceMap, mutualAppsMap, unreadMap, notesMap] = await Promise.all([
    getPresenceForUsers(friendIds),
    getMutualApps(coreId, friendIds),
    getUnreadCounts(coreId, friendIds),
    getNotesBatch(coreId, friendIds)
  ])

  const friends: EnrichedFriend[] = baseFriends.map((f) => ({
    ...f,
    presence: presenceMap.get(f.coreId) ?? null,
    mutualApps: mutualAppsMap.get(f.coreId) ?? [],
    unreadCount: unreadMap.get(f.coreId) ?? 0,
    note: notesMap.get(f.coreId) ?? ''
  }))

  return { friends, meta: { limit: MAX_FRIENDS, count: baseFriends.length } }
}
