import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const {
  mockValidateOwnership,
  mockFindIdentityById,
  mockIsBanned,
  mockSendDiscordWebhook,
  mockAddPlayerMessage,
  mockCloseThread,
  mockGetThread,
  mockGetUnreadCount,
  mockIsFeedbackRateLimited,
  mockListThreads,
  mockMarkThreadRead
} = vi.hoisted(() => ({
  mockValidateOwnership: vi.fn(),
  mockFindIdentityById: vi.fn(),
  mockIsBanned: vi.fn(),
  mockSendDiscordWebhook: vi.fn(),
  mockAddPlayerMessage: vi.fn(),
  mockCloseThread: vi.fn(),
  mockGetThread: vi.fn(),
  mockGetUnreadCount: vi.fn(),
  mockIsFeedbackRateLimited: vi.fn(),
  mockListThreads: vi.fn(),
  mockMarkThreadRead: vi.fn()
}))

vi.mock('@/lib/identity/validateOwnership', () => ({
  validateOwnership: mockValidateOwnership
}))

vi.mock('@/lib/identity/coreId', () => ({
  findIdentityById: mockFindIdentityById
}))

vi.mock('@/lib/bans', () => ({
  isBanned: mockIsBanned,
  getBanUrl: vi.fn(() => 'https://ban')
}))

vi.mock('@/lib/discord', () => ({
  sendDiscordWebhook: mockSendDiscordWebhook
}))

vi.mock('@/lib/feedback', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/feedback')>()
  return {
    cleanFeedbackBody: actual.cleanFeedbackBody,
    addPlayerMessage: mockAddPlayerMessage,
    closeThread: mockCloseThread,
    getThread: mockGetThread,
    getUnreadCount: mockGetUnreadCount,
    isFeedbackRateLimited: mockIsFeedbackRateLimited,
    listThreads: mockListThreads,
    markThreadRead: mockMarkThreadRead
  }
})

vi.mock('@/lib/db', () => ({
  default: { query: vi.fn() }
}))

import {
  closeMyThreadAction,
  getFeedbackUnreadAction,
  getMyFeedbackAction,
  getMyThreadAction,
  sendFollowUpAction
} from '@/app/actions/myFeedback'

const coreId = '123e4567-e89b-12d3-a456-426614174000'

describe('myFeedback actions', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.stubEnv('DISCORD_FEEDBACK_WEBHOOK_URL', 'https://discord.test/hook')
    mockValidateOwnership.mockResolvedValue({ valid: true, coreId })
    mockIsBanned.mockResolvedValue(false)
    mockIsFeedbackRateLimited.mockResolvedValue(false)
    mockFindIdentityById.mockResolvedValue({
      id: coreId,
      nickname: 'SwiftCrimsonHawk',
      short_id: 'Hqo7qUSe38'
    })
    mockSendDiscordWebhook.mockResolvedValue(true)
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  describe('getMyFeedbackAction', () => {
    it('returns an empty list for a signed-out caller', async () => {
      mockValidateOwnership.mockResolvedValue({
        valid: false,
        reason: 'no_cookie'
      })

      expect(await getMyFeedbackAction()).toEqual([])
      expect(mockListThreads).not.toHaveBeenCalled()
    })

    it('lists the caller threads', async () => {
      mockListThreads.mockResolvedValue([{ number: 1 }])

      expect(await getMyFeedbackAction()).toEqual([{ number: 1 }])
      expect(mockListThreads).toHaveBeenCalledWith(coreId)
    })

    it('returns an empty list on a database error', async () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      mockListThreads.mockRejectedValue(new Error('DB down'))

      expect(await getMyFeedbackAction()).toEqual([])
      error.mockRestore()
    })
  })

  describe('getMyThreadAction', () => {
    it('rejects an invalid thread number', async () => {
      expect(await getMyThreadAction(0)).toBeNull()
      expect(await getMyThreadAction(1.5)).toBeNull()
      expect(mockGetThread).not.toHaveBeenCalled()
    })

    it('reads the caller own thread and marks it read', async () => {
      mockGetThread.mockResolvedValue({ number: 5 })

      expect(await getMyThreadAction(5)).toEqual({ number: 5 })
      expect(mockGetThread).toHaveBeenCalledWith(5, coreId)
      expect(mockMarkThreadRead).toHaveBeenCalledWith(coreId, 5)
    })

    it('does not mark a missing thread read', async () => {
      mockGetThread.mockResolvedValue(null)

      expect(await getMyThreadAction(5)).toBeNull()
      expect(mockMarkThreadRead).not.toHaveBeenCalled()
    })
  })

  describe('sendFollowUpAction', () => {
    it('rejects an empty body or invalid number', async () => {
      expect(await sendFollowUpAction(5, '  ')).toEqual({
        success: false,
        error: 'Invalid request.'
      })
      expect(await sendFollowUpAction(-1, 'Hi')).toEqual({
        success: false,
        error: 'Invalid request.'
      })
    })

    it('rejects a signed-out caller', async () => {
      mockValidateOwnership.mockResolvedValue({
        valid: false,
        reason: 'expired'
      })

      expect(await sendFollowUpAction(5, 'Hi')).toEqual({
        success: false,
        error: 'Not signed in.'
      })
    })

    it('blocks a banned identity', async () => {
      mockIsBanned.mockResolvedValue(true)

      const result = await sendFollowUpAction(5, 'Hi')

      expect(result.success).toBe(false)
      expect(mockAddPlayerMessage).not.toHaveBeenCalled()
    })

    it('enforces the hourly feedback limit', async () => {
      mockIsFeedbackRateLimited.mockResolvedValue(true)

      expect(await sendFollowUpAction(5, 'Hi')).toEqual({
        success: false,
        error: 'Too much feedback in a short time. Try again later.'
      })
      expect(mockAddPlayerMessage).not.toHaveBeenCalled()
    })

    it('reports a thread that is not the caller own', async () => {
      mockAddPlayerMessage.mockResolvedValue(null)
      mockGetThread.mockResolvedValue(null)

      expect(await sendFollowUpAction(5, 'Hi')).toEqual({
        success: false,
        error: 'Feedback not found.'
      })
      expect(mockSendDiscordWebhook).not.toHaveBeenCalled()
    })

    it('rejects a follow-up on a closed thread', async () => {
      mockAddPlayerMessage.mockResolvedValue(null)
      mockGetThread.mockResolvedValue({ number: 5, status: 'closed' })

      expect(await sendFollowUpAction(5, 'Hi')).toEqual({
        success: false,
        error: 'This thread is closed.'
      })
      expect(mockGetThread).toHaveBeenCalledWith(5, coreId)
      expect(mockSendDiscordWebhook).not.toHaveBeenCalled()
    })

    it('saves the follow-up and posts a follow-up embed', async () => {
      mockAddPlayerMessage.mockResolvedValue({
        appSlug: 'rps',
        category: 'bug'
      })

      expect(await sendFollowUpAction(5, '  Still broken  ')).toEqual({
        success: true
      })
      expect(mockAddPlayerMessage).toHaveBeenCalledWith(
        coreId,
        5,
        'Still broken'
      )
      const embed = mockSendDiscordWebhook.mock.calls[0][0].payload.embeds[0]
      expect(embed.title).toBe('#5 Follow-up [RPS League] 🐛 Bug Report')
      expect(embed.description).toBe('Still broken')
    })

    it('still succeeds when the webhook fails, since the message is saved', async () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      mockAddPlayerMessage.mockResolvedValue({
        appSlug: 'any',
        category: 'general'
      })
      mockSendDiscordWebhook.mockResolvedValue(false)

      expect(await sendFollowUpAction(5, 'Hi')).toEqual({ success: true })
      expect(error).toHaveBeenCalled()
      error.mockRestore()
    })

    it('maps a thrown error to a network error', async () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      mockAddPlayerMessage.mockRejectedValue(new Error('DB down'))

      expect(await sendFollowUpAction(5, 'Hi')).toEqual({
        success: false,
        error: 'Could not reach the network. Try again.'
      })
      error.mockRestore()
    })
  })

  describe('closeMyThreadAction', () => {
    it('closes the caller own thread', async () => {
      mockCloseThread.mockResolvedValue(true)

      expect(await closeMyThreadAction(5)).toEqual({ success: true })
      expect(mockCloseThread).toHaveBeenCalledWith(5, coreId)
    })

    it('reports a missing thread', async () => {
      mockCloseThread.mockResolvedValue(false)

      expect(await closeMyThreadAction(5)).toEqual({
        success: false,
        error: 'Feedback not found.'
      })
    })

    it('rejects an invalid thread number', async () => {
      expect(await closeMyThreadAction(0)).toEqual({
        success: false,
        error: 'Invalid request.'
      })
    })
  })

  describe('getFeedbackUnreadAction', () => {
    it('returns the unread count for a signed-in caller', async () => {
      mockGetUnreadCount.mockResolvedValue(3)
      expect(await getFeedbackUnreadAction()).toBe(3)
    })

    it('returns 0 for a signed-out caller or on error', async () => {
      const error = vi.spyOn(console, 'error').mockImplementation(() => {})
      mockValidateOwnership.mockResolvedValueOnce({
        valid: false,
        reason: 'no_cookie'
      })
      expect(await getFeedbackUnreadAction()).toBe(0)
      mockGetUnreadCount.mockRejectedValue(new Error('DB down'))
      expect(await getFeedbackUnreadAction()).toBe(0)
      error.mockRestore()
    })
  })
})
