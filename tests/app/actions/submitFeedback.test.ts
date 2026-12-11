import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const {
  mockValidateOwnership,
  mockFindIdentityById,
  mockIsBanned,
  mockSendDiscordWebhook,
  mockCreateThread,
  mockDeleteThread,
  mockIsFeedbackRateLimited,
  mockPurgeExpiredThreads
} = vi.hoisted(() => ({
  mockValidateOwnership: vi.fn(),
  mockFindIdentityById: vi.fn(),
  mockIsBanned: vi.fn(),
  mockSendDiscordWebhook: vi.fn(),
  mockCreateThread: vi.fn(),
  mockDeleteThread: vi.fn(),
  mockIsFeedbackRateLimited: vi.fn(),
  mockPurgeExpiredThreads: vi.fn()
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
    createThread: mockCreateThread,
    deleteThread: mockDeleteThread,
    isFeedbackRateLimited: mockIsFeedbackRateLimited,
    purgeExpiredThreads: mockPurgeExpiredThreads
  }
})

vi.mock('@/lib/db', () => ({
  default: { query: vi.fn() }
}))

import { submitFeedbackAction } from '@/app/actions/submitFeedback'

const coreId = '123e4567-e89b-12d3-a456-426614174000'

function form(values: Record<string, string | File>): FormData {
  const data = new FormData()
  for (const [key, value] of Object.entries(values)) data.append(key, value)
  return data
}

function sentEmbed(): Record<string, unknown> {
  return mockSendDiscordWebhook.mock.calls[0][0].payload.embeds[0]
}

describe('submitFeedbackAction', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.stubEnv('DISCORD_FEEDBACK_WEBHOOK_URL', 'https://discord.test/hook')
    mockValidateOwnership.mockResolvedValue({ valid: true, coreId })
    mockFindIdentityById.mockResolvedValue({
      id: coreId,
      nickname: 'SwiftCrimsonHawk',
      short_id: 'Hqo7qUSe38',
      signup_town: 'Helsinki',
      signup_country: 'FI'
    })
    mockIsBanned.mockResolvedValue(false)
    mockIsFeedbackRateLimited.mockResolvedValue(false)
    mockCreateThread.mockResolvedValue({ id: 'thread-id', number: 42 })
    mockSendDiscordWebhook.mockResolvedValue(true)
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('rejects an empty message', async () => {
    const result = await submitFeedbackAction(
      form({ category: 'bug', message: '   ' })
    )

    expect(result).toEqual({ status: 'error', message: 'Message is required.' })
    expect(mockCreateThread).not.toHaveBeenCalled()
  })

  it('rejects an unknown category', async () => {
    const result = await submitFeedbackAction(
      form({ category: 'toString', message: 'Hello' })
    )

    expect(result).toEqual({ status: 'error', message: 'Invalid category.' })
  })

  it('returns a configuration error without a webhook URL', async () => {
    vi.stubEnv('DISCORD_FEEDBACK_WEBHOOK_URL', '')
    const error = vi.spyOn(console, 'error').mockImplementation(() => {})

    const result = await submitFeedbackAction(
      form({ category: 'bug', message: 'Hello' })
    )

    expect(result).toEqual({
      status: 'error',
      message: 'Server configuration error.'
    })
    error.mockRestore()
  })

  it('creates a thread and posts its number and reply link to Discord', async () => {
    const result = await submitFeedbackAction(
      form({ appSlug: 'rps', category: 'bug', message: '  It breaks  ' })
    )

    expect(result).toEqual({ status: 'success', number: 42 })
    expect(mockCreateThread).toHaveBeenCalledWith({
      coreId,
      appSlug: 'rps',
      category: 'bug',
      body: 'It breaks',
      hasScreenshot: false
    })
    const embed = sentEmbed()
    expect(String(embed.title)).toMatch(/^#42 /)
    expect(JSON.stringify(embed.fields)).toContain('/admin/feedback/42')
    expect(mockPurgeExpiredThreads).toHaveBeenCalledTimes(1)
  })

  it('never sends an email even when the form includes one', async () => {
    await submitFeedbackAction(
      form({ category: 'bug', message: 'Hello', email: 'dev@example.com' })
    )

    expect(JSON.stringify(sentEmbed())).not.toContain('dev@example.com')
  })

  it('falls back to any for an invalid app slug', async () => {
    await submitFeedbackAction(
      form({ appSlug: 'Not Valid!', category: 'bug', message: 'Hello' })
    )

    expect(mockCreateThread).toHaveBeenCalledWith(
      expect.objectContaining({ appSlug: 'any' })
    )
  })

  it('sends signed-out feedback one-way without a thread', async () => {
    mockValidateOwnership.mockResolvedValue({
      valid: false,
      reason: 'no_cookie'
    })

    const result = await submitFeedbackAction(
      form({ category: 'general', message: 'Hello' })
    )

    expect(result).toEqual({ status: 'success', number: null })
    expect(mockCreateThread).not.toHaveBeenCalled()
    expect(JSON.stringify(sentEmbed())).not.toContain('Admin')
  })

  it('rejects an account deletion request without a session', async () => {
    mockValidateOwnership.mockResolvedValue({
      valid: false,
      reason: 'no_cookie'
    })

    const result = await submitFeedbackAction(
      form({ category: 'deletion', message: 'Delete me' })
    )

    expect(result).toEqual({
      status: 'error',
      message: 'Account deletion requests need a signed-in identity.'
    })
    expect(mockSendDiscordWebhook).not.toHaveBeenCalled()
  })

  it('returns banned for a banned identity', async () => {
    mockIsBanned.mockResolvedValue(true)

    const result = await submitFeedbackAction(
      form({ category: 'bug', message: 'Hello' })
    )

    expect(result).toEqual({ status: 'banned' })
    expect(mockCreateThread).not.toHaveBeenCalled()
  })

  it('enforces the hourly feedback limit', async () => {
    mockIsFeedbackRateLimited.mockResolvedValue(true)

    const result = await submitFeedbackAction(
      form({ category: 'bug', message: 'Hello' })
    )

    expect(result).toEqual({
      status: 'error',
      message: 'Too much feedback in a short time. Try again later.'
    })
    expect(mockCreateThread).not.toHaveBeenCalled()
  })

  it('rejects an unsupported screenshot type before creating a thread', async () => {
    const file = new File(['gif'], 'shot.gif', { type: 'image/gif' })

    const result = await submitFeedbackAction(
      form({ category: 'bug', message: 'Hello', screenshot: file })
    )

    expect(result).toEqual({
      status: 'error',
      message: 'Only PNG, JPG, and WEBP images are allowed.'
    })
    expect(mockCreateThread).not.toHaveBeenCalled()
  })

  it('records an attached screenshot on the thread', async () => {
    const file = new File(['png'], 'shot.png', { type: 'image/png' })

    await submitFeedbackAction(
      form({ category: 'bug', message: 'Hello', screenshot: file })
    )

    expect(mockCreateThread).toHaveBeenCalledWith(
      expect.objectContaining({ hasScreenshot: true })
    )
  })

  it('deletes the new thread when the webhook fails', async () => {
    mockSendDiscordWebhook.mockResolvedValue(false)

    const result = await submitFeedbackAction(
      form({ category: 'bug', message: 'Hello' })
    )

    expect(result).toEqual({
      status: 'error',
      message: 'Discord webhook error.'
    })
    expect(mockDeleteThread).toHaveBeenCalledWith('thread-id')
    expect(mockPurgeExpiredThreads).not.toHaveBeenCalled()
  })
})
