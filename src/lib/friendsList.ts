import 'server-only'
import { getFriends } from '@/lib/friends'
import { getPresenceForUsers, type PresenceInfo } from '@/lib/presence'
import { getMutualApps } from '@/lib/mutualApps'
import { getUnreadCounts } from '@/lib/messageReadCursors'
import { getNotesBatch } from '@/lib/friendNotes'
import { MAX_FRIENDS } from '@/lib/friendLimit'
import pool from './db'

type FriendsMe = {
  coreId: string
  shortId: string
  nickname: string
}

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

// The caller's own profile, shown at the top of the friend list
async function getMe(coreId: string): Promise<FriendsMe | null> {
  const result = await pool.query<{
    id: string
    short_id: string | null
    nickname: string | null
  }>(
    `SELECT
      id,
      short_id,
      nickname
    FROM core_identities
    WHERE id = $1::uuid`,
    [coreId]
  )
  const row = result.rows[0]
  if (!row) return null
  return {
    coreId: row.id,
    shortId: row.short_id || row.id.slice(0, 10),
    nickname: row.nickname || 'Unknown Player'
  }
}

export async function getEnrichedFriends(
  coreId: string
): Promise<{
  me: FriendsMe | null
  friends: EnrichedFriend[]
  meta: FriendsMeta
}> {
  const [me, baseFriends] = await Promise.all([
    getMe(coreId),
    getFriends(coreId)
  ])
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

  return {
    me,
    friends,
    meta: { limit: MAX_FRIENDS, count: baseFriends.length }
  }
}
