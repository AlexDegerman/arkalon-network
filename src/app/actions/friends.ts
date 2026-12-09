'use server'

import type {
  ActionResult,
  ChatHistory,
  ChatSendResult,
  EnrichedFriend,
  Friend,
  FriendRequest,
  FriendsMeta,
  FriendsSummary,
  ReportReason
} from '@alexdegerman/arkalonfriends'
import { validateOwnership } from '@/lib/identity/validateOwnership'
import { validateUuid } from '@/lib/internalAuth'
import {
  getPending as libGetPending,
  sendRequest as libSendRequest,
  respondToRequest as libRespondToRequest,
  removeFriend as libRemoveFriend,
  cancelRequest as libCancelRequest,
  blockUser as libBlockUser,
  unblockUser as libUnblockUser,
  getBlocked as libGetBlocked
} from '@/lib/friends'
import { getEnrichedFriends } from '@/lib/friendsList'
import { getSummary as libGetSummary } from '@/lib/friendsSummary'
import { getHistory, sendMessage as libSendMessage } from '@/lib/messages'
import { reportUser as libReportUser } from '@/lib/reports'
import { upsertPresence } from '@/lib/presence'
import { markRead as libMarkRead } from '@/lib/messageReadCursors'
import { setNote as libSetNote } from '@/lib/friendNotes'
import { MAX_FRIENDS } from '@/lib/friendLimit'

const APP_SOURCE = 'network'

const SIGNED_OUT = 'Not signed in.'
const INVALID_REQUEST = 'Invalid request.'
const NETWORK_ERROR = 'Could not reach the network. Try again.'

const DIGITS_RE = /^\d+$/

async function resolveCoreId(): Promise<string | null> {
  try {
    const ownership = await validateOwnership()
    return ownership.valid ? ownership.coreId : null
  } catch {
    return null
  }
}

// Missing cursors are valid, present ones must be bigint strings
function isValidCursor(value: unknown): boolean {
  return (
    value === undefined ||
    value === null ||
    (typeof value === 'string' && DIGITS_RE.test(value))
  )
}

export async function getFriends(): Promise<{
  friends: EnrichedFriend[]
  meta: FriendsMeta
}> {
  const coreId = await resolveCoreId()
  if (!coreId) return { friends: [], meta: { limit: MAX_FRIENDS, count: 0 } }
  return getEnrichedFriends(coreId)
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

export async function getSummary(): Promise<FriendsSummary> {
  const coreId = await resolveCoreId()
  if (!coreId) return { incomingRequests: 0, unreadMessages: 0 }
  return libGetSummary(coreId)
}

export async function getMessages(
  otherCoreId: string,
  afterId?: string,
  beforeId?: string
): Promise<ChatHistory> {
  const coreId = await resolveCoreId()
  if (!coreId) return { allowed: false, messages: [] }
  const otherId = validateUuid(otherCoreId)
  if (
    !otherId ||
    !isValidCursor(afterId) ||
    !isValidCursor(beforeId) ||
    (afterId && beforeId)
  ) {
    return { allowed: false, messages: [] }
  }
  return getHistory(
    coreId,
    otherId,
    afterId || undefined,
    beforeId || undefined
  )
}

export async function sendRequest(query: string): Promise<ActionResult> {
  const coreId = await resolveCoreId()
  if (!coreId) return { success: false, error: SIGNED_OUT }
  if (typeof query !== 'string') {
    return { success: false, error: INVALID_REQUEST }
  }
  try {
    return await libSendRequest(coreId, query)
  } catch {
    return { success: false, error: NETWORK_ERROR }
  }
}

export async function respondToRequest(
  requestId: string,
  accept: boolean
): Promise<ActionResult> {
  const coreId = await resolveCoreId()
  if (!coreId) return { success: false, error: SIGNED_OUT }
  const reqId = validateUuid(requestId)
  if (!reqId || typeof accept !== 'boolean') {
    return { success: false, error: INVALID_REQUEST }
  }
  try {
    return await libRespondToRequest(coreId, reqId, accept)
  } catch {
    return { success: false, error: NETWORK_ERROR }
  }
}

export async function removeFriend(otherCoreId: string): Promise<ActionResult> {
  const coreId = await resolveCoreId()
  if (!coreId) return { success: false, error: SIGNED_OUT }
  const otherId = validateUuid(otherCoreId)
  if (!otherId) return { success: false, error: INVALID_REQUEST }
  try {
    return await libRemoveFriend(coreId, otherId)
  } catch {
    return { success: false, error: NETWORK_ERROR }
  }
}

export async function cancelRequest(requestId: string): Promise<ActionResult> {
  const coreId = await resolveCoreId()
  if (!coreId) return { success: false, error: SIGNED_OUT }
  const reqId = validateUuid(requestId)
  if (!reqId) return { success: false, error: INVALID_REQUEST }
  try {
    return await libCancelRequest(coreId, reqId)
  } catch {
    return { success: false, error: NETWORK_ERROR }
  }
}

export async function blockUser(otherCoreId: string): Promise<ActionResult> {
  const coreId = await resolveCoreId()
  if (!coreId) return { success: false, error: SIGNED_OUT }
  const otherId = validateUuid(otherCoreId)
  if (!otherId) return { success: false, error: INVALID_REQUEST }
  try {
    return await libBlockUser(coreId, otherId)
  } catch {
    return { success: false, error: NETWORK_ERROR }
  }
}

export async function unblockUser(otherCoreId: string): Promise<ActionResult> {
  const coreId = await resolveCoreId()
  if (!coreId) return { success: false, error: SIGNED_OUT }
  const otherId = validateUuid(otherCoreId)
  if (!otherId) return { success: false, error: INVALID_REQUEST }
  try {
    return await libUnblockUser(coreId, otherId)
  } catch {
    return { success: false, error: NETWORK_ERROR }
  }
}

export async function reportUser(
  reportedCoreId: string,
  reason: ReportReason,
  details: string
): Promise<ActionResult> {
  const coreId = await resolveCoreId()
  if (!coreId) return { success: false, error: SIGNED_OUT }
  const reportedId = validateUuid(reportedCoreId)
  if (
    !reportedId ||
    typeof reason !== 'string' ||
    (details !== undefined && typeof details !== 'string')
  ) {
    return { success: false, error: INVALID_REQUEST }
  }
  try {
    return await libReportUser(coreId, reportedId, reason, details, APP_SOURCE)
  } catch {
    return { success: false, error: NETWORK_ERROR }
  }
}

export async function setNote(
  friendCoreId: string,
  note: string
): Promise<ActionResult> {
  const coreId = await resolveCoreId()
  if (!coreId) return { success: false, error: SIGNED_OUT }
  const friendId = validateUuid(friendCoreId)
  if (!friendId || typeof note !== 'string') {
    return { success: false, error: INVALID_REQUEST }
  }
  try {
    return await libSetNote(coreId, friendId, note)
  } catch {
    return { success: false, error: NETWORK_ERROR }
  }
}

export async function sendMessage(
  otherCoreId: string,
  body: string
): Promise<ChatSendResult> {
  const coreId = await resolveCoreId()
  if (!coreId) return { success: false, error: SIGNED_OUT }
  const otherId = validateUuid(otherCoreId)
  if (!otherId || typeof body !== 'string') {
    return { success: false, error: INVALID_REQUEST }
  }
  try {
    return await libSendMessage(coreId, otherId, body)
  } catch {
    return { success: false, error: 'Could not send message' }
  }
}

export async function markRead(
  friendCoreId: string,
  messageId: string
): Promise<void> {
  const coreId = await resolveCoreId()
  if (!coreId) return
  const friendId = validateUuid(friendCoreId)
  if (
    !friendId ||
    typeof messageId !== 'string' ||
    !DIGITS_RE.test(messageId)
  ) {
    return
  }
  try {
    await libMarkRead(coreId, friendId, messageId)
  } catch {}
}

export async function reportPresence(isInteraction: boolean): Promise<void> {
  const coreId = await resolveCoreId()
  if (!coreId) return
  if (typeof isInteraction !== 'boolean') return
  try {
    await upsertPresence(coreId, APP_SOURCE, isInteraction)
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
