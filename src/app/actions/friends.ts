'use server'

import { validateOwnership } from '@/lib/identity/validateOwnership'
import {
  getFriends as libGetFriends,
  getPending as libGetPending,
  sendRequest as libSendRequest,
  respondToRequest as libRespondToRequest,
  removeFriend as libRemoveFriend,
  cancelRequest as libCancelRequest,
  blockUser as libBlockUser,
  unblockUser as libUnblockUser,
  getBlocked as libGetBlocked
} from '@/lib/friends'
import { getHistory, sendMessage as libSendMessage } from '@/lib/messages'
import { reportUser as libReportUser } from '@/lib/reports'
import {
  getPresenceForUsers,
  upsertPresence,
  PresenceInfo,
  PresenceStatus
} from '@/lib/presence'
import { getMutualApps } from '@/lib/mutualApps'
import {
  getUnreadCounts,
  markRead as libMarkRead
} from '@/lib/messageReadCursors'
import { getNotesBatch, setNote as libSetNote } from '@/lib/friendNotes'
import { MAX_FRIENDS } from '@/lib/friendLimit'

const APP_SOURCE = 'network'

export type { PresenceStatus, PresenceInfo }

export type Friend = { coreId: string; shortId: string; nickname: string }

export type EnrichedFriend = {
  coreId: string
  shortId: string
  nickname: string
  presence: PresenceInfo | null
  mutualApps: string[]
  unreadCount: number
  note: string
}

export type FriendsMeta = {
  limit: number
  count: number
}

export type NoteResult = { success: boolean; error?: string }

type FriendRequest = {
  id: string
  from: Friend
  to: Friend
  initiatedBy: string
  createdAt: string
}
type ChatMessage = {
  id: string
  senderId: string
  body: string
  createdAt: string
}
type ReportReason =
  | 'harassment'
  | 'spam'
  | 'inappropriate_name'
  | 'cheating'
  | 'other'

async function resolveCoreId(): Promise<string | null> {
  try {
    const ownership = await validateOwnership()
    return ownership.valid ? ownership.coreId : null
  } catch {
    return null
  }
}

export async function getFriends(): Promise<{
  friends: EnrichedFriend[]
  meta: FriendsMeta
}> {
  const coreId = await resolveCoreId()
  if (!coreId) return { friends: [], meta: { limit: MAX_FRIENDS, count: 0 } }

  const baseFriends = await libGetFriends(coreId)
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

export async function getPending(): Promise<{
  incoming: FriendRequest[]
  outgoing: FriendRequest[]
}> {
  const coreId = await resolveCoreId()
  if (!coreId) return { incoming: [], outgoing: [] }
  return libGetPending(coreId)
}

export async function getBlocked(): Promise<Friend[]> {
  const coreId = await resolveCoreId()
  if (!coreId) return []
  return libGetBlocked(coreId)
}

export async function sendRequest(
  query: string
): Promise<{ success: boolean; error?: string }> {
  const coreId = await resolveCoreId()
  if (!coreId) return { success: false, error: 'Not signed in.' }
  try {
    return await libSendRequest(coreId, query)
  } catch {
    return { success: false, error: 'Could not reach the network. Try again.' }
  }
}

export async function respondToRequest(
  requestId: string,
  accept: boolean
): Promise<void> {
  const coreId = await resolveCoreId()
  if (!coreId) return
  try {
    await libRespondToRequest(coreId, requestId, accept)
  } catch {}
}

export async function removeFriend(otherCoreId: string): Promise<void> {
  const coreId = await resolveCoreId()
  if (!coreId) return
  try {
    await libRemoveFriend(coreId, otherCoreId)
  } catch {}
}

export async function cancelRequest(requestId: string): Promise<void> {
  const coreId = await resolveCoreId()
  if (!coreId) return
  try {
    await libCancelRequest(coreId, requestId)
  } catch {}
}

export async function blockUser(otherCoreId: string): Promise<void> {
  const coreId = await resolveCoreId()
  if (!coreId) return
  try {
    await libBlockUser(coreId, otherCoreId)
  } catch {}
}

export async function unblockUser(otherCoreId: string): Promise<void> {
  const coreId = await resolveCoreId()
  if (!coreId) return
  try {
    await libUnblockUser(coreId, otherCoreId)
  } catch {}
}

export async function reportUser(
  reportedCoreId: string,
  reason: ReportReason,
  details: string
): Promise<{ success: boolean; error?: string }> {
  const coreId = await resolveCoreId()
  if (!coreId) return { success: false, error: 'Not signed in.' }
  try {
    return await libReportUser(
      coreId,
      reportedCoreId,
      reason,
      details,
      APP_SOURCE
    )
  } catch {
    return { success: false, error: 'Could not reach the network. Try again.' }
  }
}

export async function getMessages(
  otherCoreId: string,
  afterId?: string
): Promise<{ allowed: boolean; messages: ChatMessage[] }> {
  const coreId = await resolveCoreId()
  if (!coreId) return { allowed: false, messages: [] }
  return getHistory(coreId, otherCoreId, afterId)
}

export async function sendMessage(
  otherCoreId: string,
  body: string
): Promise<{ success: boolean; error?: string; message?: ChatMessage }> {
  const coreId = await resolveCoreId()
  if (!coreId) return { success: false, error: 'Not signed in.' }
  try {
    return await libSendMessage(coreId, otherCoreId, body)
  } catch {
    return { success: false, error: 'Could not send message' }
  }
}

export async function reportPresence(isInteraction: boolean): Promise<void> {
  const coreId = await resolveCoreId()
  if (!coreId) return
  try {
    await upsertPresence(coreId, APP_SOURCE, isInteraction)
  } catch {}
}

export async function setNote(
  friendCoreId: string,
  note: string
): Promise<NoteResult> {
  const coreId = await resolveCoreId()
  if (!coreId) return { success: false, error: 'Not signed in.' }
  try {
    return await libSetNote(coreId, friendCoreId, note)
  } catch {
    return { success: false, error: 'Could not reach the network. Try again.' }
  }
}

export async function markRead(
  friendCoreId: string,
  messageId: string
): Promise<void> {
  const coreId = await resolveCoreId()
  if (!coreId) return
  try {
    await libMarkRead(coreId, friendCoreId, messageId)
  } catch {}
}

export async function getPendingCount(): Promise<number> {
  const coreId = await resolveCoreId()
  if (!coreId) return 0
  try {
    const pending = await libGetPending(coreId)
    return pending.incoming.length
  } catch {
    return 0
  }
}