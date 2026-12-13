import { describe, it, expect, vi, beforeEach } from 'vitest'

const {
  mockValidateOwnership,
  mockGetFriends,
  mockGetPending,
  mockGetBlocked,
  mockSendRequest,
  mockRespondToRequest,
  mockRemoveFriend,
  mockCancelRequest,
  mockBlockUser,
  mockUnblockUser,
  mockGetHistory,
  mockSendMessage,
  mockReportUser,
  mockGetSummary,
  mockUpsertPresence,
  mockPoolQuery
} = vi.hoisted(() => ({
  mockValidateOwnership: vi.fn(),
  mockGetFriends: vi.fn(),
  mockGetPending: vi.fn(),
  mockGetBlocked: vi.fn(),
  mockSendRequest: vi.fn(),
  mockRespondToRequest: vi.fn(),
  mockRemoveFriend: vi.fn(),
  mockCancelRequest: vi.fn(),
  mockBlockUser: vi.fn(),
  mockUnblockUser: vi.fn(),
  mockGetHistory: vi.fn(),
  mockSendMessage: vi.fn(),
  mockReportUser: vi.fn(),
  mockGetSummary: vi.fn(),
  mockUpsertPresence: vi.fn(),
  mockPoolQuery: vi.fn()
}))

vi.mock('@/lib/identity/validateOwnership', () => ({
  validateOwnership: mockValidateOwnership
}))

vi.mock('@/lib/friends', () => ({
  getFriends: mockGetFriends,
  getPending: mockGetPending,
  getBlocked: mockGetBlocked,
  sendRequest: mockSendRequest,
  respondToRequest: mockRespondToRequest,
  removeFriend: mockRemoveFriend,
  cancelRequest: mockCancelRequest,
  blockUser: mockBlockUser,
  unblockUser: mockUnblockUser
}))

vi.mock('@/lib/messages', () => ({
  getHistory: mockGetHistory,
  sendMessage: mockSendMessage
}))

vi.mock('@/lib/reports', () => ({
  reportUser: mockReportUser
}))

vi.mock('@/lib/friendsSummary', () => ({
  getSummary: mockGetSummary
}))

vi.mock('@/lib/db', () => ({
  default: { query: mockPoolQuery }
}))

vi.mock('@/lib/presence', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/presence')>()
  return {
    ...actual,
    upsertPresence: mockUpsertPresence
  }
})

import {
  getFriends,
  getPending,
  getBlocked,
  getSummary,
  sendRequest,
  respondToRequest,
  removeFriend,
  cancelRequest,
  blockUser,
  unblockUser,
  reportUser,
  getMessages,
  sendMessage,
  markRead,
  reportPresence,
  setNote
} from '@/app/actions/friends'

const CALLER_ID = '11111111-1111-4111-8111-111111111111'
const OTHER_ID = '22222222-2222-4222-8222-222222222222'
const REQUEST_ID = '33333333-3333-4333-8333-333333333333'

describe('friends hub adapter actions', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockValidateOwnership.mockResolvedValue({ valid: true, coreId: CALLER_ID })
    mockPoolQuery.mockResolvedValue({ rows: [] })
  })

  describe('unauthenticated paths', () => {
    beforeEach(() => {
      mockValidateOwnership.mockResolvedValue({
        valid: false,
        reason: 'no_cookie'
      })
    })

    it('returns empty defaults and never calls libs when signed out', async () => {
      expect(await getFriends()).toEqual({
        friends: [],
        meta: { limit: 100, count: 0 }
      })
      expect(await getPending()).toEqual({ incoming: [], outgoing: [] })
      expect(await getBlocked()).toEqual([])
      expect(await getBlocked()).toEqual([])
      expect(await getSummary()).toEqual({
        incomingRequests: 0,
        unreadMessages: 0
      })
      expect(await getMessages(OTHER_ID)).toEqual({
        allowed: false,
        messages: []
      })
      expect(await sendRequest('Abc1234567')).toEqual({
        success: false,
        error: 'Not signed in.'
      })
      expect(await reportUser(OTHER_ID, 'spam', 'links')).toEqual({
        success: false,
        error: 'Not signed in.'
      })
      expect(await sendMessage(OTHER_ID, 'hello')).toEqual({
        success: false,
        error: 'Not signed in.'
      })

      expect(await respondToRequest(REQUEST_ID, true)).toEqual({
        success: false,
        error: 'Not signed in.'
      })
      expect(await removeFriend(OTHER_ID)).toEqual({
        success: false,
        error: 'Not signed in.'
      })
      expect(await cancelRequest(REQUEST_ID)).toEqual({
        success: false,
        error: 'Not signed in.'
      })
      expect(await blockUser(OTHER_ID)).toEqual({
        success: false,
        error: 'Not signed in.'
      })
      expect(await unblockUser(OTHER_ID)).toEqual({
        success: false,
        error: 'Not signed in.'
      })

      expect(mockGetFriends).not.toHaveBeenCalled()
      expect(mockGetPending).not.toHaveBeenCalled()
      expect(mockGetBlocked).not.toHaveBeenCalled()
      expect(mockGetSummary).not.toHaveBeenCalled()
      expect(mockGetHistory).not.toHaveBeenCalled()
      expect(mockSendRequest).not.toHaveBeenCalled()
      expect(mockReportUser).not.toHaveBeenCalled()
      expect(mockSendMessage).not.toHaveBeenCalled()
      expect(mockRespondToRequest).not.toHaveBeenCalled()
      expect(mockRemoveFriend).not.toHaveBeenCalled()
      expect(mockCancelRequest).not.toHaveBeenCalled()
      expect(mockBlockUser).not.toHaveBeenCalled()
      expect(mockUnblockUser).not.toHaveBeenCalled()
      expect(await reportPresence(true)).toBeUndefined()
      expect(await markRead(OTHER_ID, '10')).toBeUndefined()
      expect(await setNote(OTHER_ID, 'note')).toEqual({
        success: false,
        error: 'Not signed in.'
      })
    })

    it('treats validateOwnership rejection as unauthenticated', async () => {
      mockValidateOwnership.mockRejectedValue(new Error('db down'))
      expect(await getFriends()).toEqual({
        friends: [],
        meta: { limit: 100, count: 0 }
      })
      expect(await sendMessage(OTHER_ID, 'hi')).toEqual({
        success: false,
        error: 'Not signed in.'
      })
    })
  })

  describe('mutations map lib errors', () => {
    it('does not throw when underlying lib calls reject', async () => {
      mockRespondToRequest.mockRejectedValue(new Error('db error'))
      mockRemoveFriend.mockRejectedValue(new Error('db error'))
      mockCancelRequest.mockRejectedValue(new Error('db error'))
      mockBlockUser.mockRejectedValue(new Error('db error'))
      mockUnblockUser.mockRejectedValue(new Error('db error'))

      const networkError = {
        success: false,
        error: 'Could not reach the network. Try again.'
      }

      expect(await respondToRequest(REQUEST_ID, true)).toEqual(networkError)
      expect(await removeFriend(OTHER_ID)).toEqual(networkError)
      expect(await cancelRequest(REQUEST_ID)).toEqual(networkError)
      expect(await blockUser(OTHER_ID)).toEqual(networkError)
      expect(await unblockUser(OTHER_ID)).toEqual(networkError)
    })
  })

  describe('getters rethrow lib errors', () => {
    it('rethrows errors from getFriends, getPending, getBlocked, getSummary, and getMessages', async () => {
      mockGetFriends.mockRejectedValue(new Error('friends fail'))
      mockGetPending.mockRejectedValue(new Error('pending fail'))
      mockGetBlocked.mockRejectedValue(new Error('blocked fail'))
      mockGetSummary.mockRejectedValue(new Error('summary fail'))
      mockGetHistory.mockRejectedValue(new Error('history fail'))

      await expect(getFriends()).rejects.toThrow('friends fail')
      await expect(getPending()).rejects.toThrow('pending fail')
      await expect(getBlocked()).rejects.toThrow('blocked fail')
      await expect(getSummary()).rejects.toThrow('summary fail')
      await expect(getMessages(OTHER_ID)).rejects.toThrow('history fail')
      await expect(reportPresence(true)).resolves.toBeUndefined()
      await expect(markRead(OTHER_ID, '10')).resolves.toBeUndefined()
    })
  })

  describe('result-returning mutations', () => {
    it('maps lib rejections to error strings', async () => {
      mockSendRequest.mockRejectedValue(new Error('db error'))
      mockReportUser.mockRejectedValue(new Error('db error'))
      mockSendMessage.mockRejectedValue(new Error('db error'))

      expect(await sendRequest('SwiftFox')).toEqual({
        success: false,
        error: 'Could not reach the network. Try again.'
      })
      expect(await reportUser(OTHER_ID, 'harassment', 'bad')).toEqual({
        success: false,
        error: 'Could not reach the network. Try again.'
      })
      expect(await sendMessage(OTHER_ID, 'hello')).toEqual({
        success: false,
        error: 'Could not send message'
      })
    })

    it('passes lib success and validation results through unchanged', async () => {
      const msg = {
        id: '10',
        senderId: CALLER_ID,
        body: 'hello',
        createdAt: '2026-12-07T00:00:00.000Z'
      }
      mockSendRequest.mockResolvedValue({ success: true })
      mockReportUser.mockResolvedValue({ success: true })
      mockSendMessage.mockResolvedValue({ success: true, message: msg })

      expect(await sendRequest('SwiftFox')).toEqual({ success: true })
      expect(await reportUser(OTHER_ID, 'spam', '')).toEqual({ success: true })
      expect(await sendMessage(OTHER_ID, 'hello')).toEqual({
        success: true,
        message: msg
      })
    })

    it('passes a lib failure result with an error string through unchanged', async () => {
      mockSendRequest.mockResolvedValue({
        success: false,
        error: 'Already friends'
      })

      expect(await sendRequest('SwiftFox')).toEqual({
        success: false,
        error: 'Already friends'
      })
    })

    it('returns Invalid request. for an invalid id without calling the lib', async () => {
      expect(await removeFriend('not-a-uuid')).toEqual({
        success: false,
        error: 'Invalid request.'
      })
      expect(mockRemoveFriend).not.toHaveBeenCalled()
    })
  })

  describe('argument forwarding and identity binding', () => {
    it('resolves coreId from validateOwnership and sets source to network on reportUser', async () => {
      mockGetFriends.mockResolvedValue([])
      mockGetPending.mockResolvedValue({ incoming: [], outgoing: [] })
      mockGetBlocked.mockResolvedValue([])
      mockSendRequest.mockResolvedValue({ success: true })
      mockRespondToRequest.mockResolvedValue({ success: true })
      mockRemoveFriend.mockResolvedValue({ success: true })
      mockCancelRequest.mockResolvedValue({ success: true })
      mockBlockUser.mockResolvedValue({ success: true })
      mockUnblockUser.mockResolvedValue({ success: true })
      mockReportUser.mockResolvedValue({ success: true })
      mockSendMessage.mockResolvedValue({ success: true })

      await getFriends()
      expect(mockGetFriends).toHaveBeenCalledWith(CALLER_ID)

      await getPending()
      expect(mockGetPending).toHaveBeenCalledWith(CALLER_ID)

      await getBlocked()
      expect(mockGetBlocked).toHaveBeenCalledWith(CALLER_ID)

      await sendRequest('Abc1234567')
      expect(mockSendRequest).toHaveBeenCalledWith(CALLER_ID, 'Abc1234567')

      await respondToRequest(REQUEST_ID, false)
      expect(mockRespondToRequest).toHaveBeenCalledWith(
        CALLER_ID,
        REQUEST_ID,
        false
      )

      await removeFriend(OTHER_ID)
      expect(mockRemoveFriend).toHaveBeenCalledWith(CALLER_ID, OTHER_ID)

      await cancelRequest(REQUEST_ID)
      expect(mockCancelRequest).toHaveBeenCalledWith(CALLER_ID, REQUEST_ID)

      await blockUser(OTHER_ID)
      expect(mockBlockUser).toHaveBeenCalledWith(CALLER_ID, OTHER_ID)

      await unblockUser(OTHER_ID)
      expect(mockUnblockUser).toHaveBeenCalledWith(CALLER_ID, OTHER_ID)

      await reportUser(OTHER_ID, 'cheating', 'details')
      expect(mockReportUser).toHaveBeenCalledWith(
        CALLER_ID,
        OTHER_ID,
        'cheating',
        'details',
        'network'
      )

      await sendMessage(OTHER_ID, 'hi')
      expect(mockSendMessage).toHaveBeenCalledWith(CALLER_ID, OTHER_ID, 'hi')

      await reportPresence(true)
      expect(mockUpsertPresence).toHaveBeenCalledWith(
        CALLER_ID,
        'network',
        true
      )
    })

    it('omits afterId on initial getMessages load and forwards cursors when set', async () => {
      mockGetHistory.mockResolvedValue({ allowed: true, messages: [] })

      await getMessages(OTHER_ID)
      expect(mockGetHistory).toHaveBeenNthCalledWith(
        1,
        CALLER_ID,
        OTHER_ID,
        undefined,
        undefined
      )

      await getMessages(OTHER_ID, '42')
      expect(mockGetHistory).toHaveBeenNthCalledWith(
        2,
        CALLER_ID,
        OTHER_ID,
        '42',
        undefined
      )

      await getMessages(OTHER_ID, undefined, '42')
      expect(mockGetHistory).toHaveBeenNthCalledWith(
        3,
        CALLER_ID,
        OTHER_ID,
        undefined,
        '42'
      )
    })

    it('denies getMessages with both cursors or a non-digit cursor without calling getHistory', async () => {
      expect(await getMessages(OTHER_ID, '10', '20')).toEqual({
        allowed: false,
        messages: []
      })
      expect(await getMessages(OTHER_ID, 'abc')).toEqual({
        allowed: false,
        messages: []
      })
      expect(mockGetHistory).not.toHaveBeenCalled()
    })
  })
})