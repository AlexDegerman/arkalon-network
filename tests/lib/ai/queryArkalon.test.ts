import { describe, it, expect, vi, beforeEach } from 'vitest'
import { queryArkalonAction } from '@/lib/ai/queryArkalon'

vi.mock('next/headers', () => ({
  headers: vi.fn(() => ({
    get: vi.fn((name: string) => {
      if (name === 'x-forwarded-for') return '127.0.0.1'
      return null
    })
  }))
}))

vi.mock('@/lib/ai/rateLimiter', () => ({
  checkRateLimit: vi.fn(() => ({ allowed: true })),
  checkDailyBudget: vi.fn(() => true),
  consumeBudgetAlert: vi.fn(() => false),
  rateLimitKey: vi.fn((ip: string) => ip)
}))

vi.mock('@/lib/ai/contextBuilder', () => ({
  buildContext: vi.fn(async () => ({
    context: '<mock_context>telemetry</mock_context>',
    source: 'Arkalon Core'
  }))
}))

vi.mock('@/lib/ai/fallbackModel', () => ({
  generateWithFallback: vi.fn(async () => 'Arkalon calculated response.')
}))

vi.mock('@/lib/ai/cache', () => ({
  getCached: vi.fn(() => null),
  setCache: vi.fn()
}))

vi.mock('@/lib/ai/discordWebhook', () => ({
  logQueryToDiscord: vi.fn(async () => {}),
  alertBudgetExhausted: vi.fn(async () => {})
}))

vi.mock('@/lib/identity/validateOwnership', () => ({
  validateOwnership: vi.fn(async () => ({ valid: false }))
}))

import { checkRateLimit, checkDailyBudget, consumeBudgetAlert } from '@/lib/ai/rateLimiter'
import { buildContext } from '@/lib/ai/contextBuilder'
import { generateWithFallback } from '@/lib/ai/fallbackModel'
import { getCached, setCache } from '@/lib/ai/cache'
import { alertBudgetExhausted } from '@/lib/ai/discordWebhook'

describe('queryArkalonAction', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(checkRateLimit).mockReturnValue({ allowed: true })
    vi.mocked(checkDailyBudget).mockReturnValue(true)
    vi.mocked(consumeBudgetAlert).mockReturnValue(false)
    vi.mocked(getCached).mockReturnValue(null)
  })

  it('successfully generates response for a valid query', async () => {
    const messages = [{ role: 'user' as const, content: 'What is Arkalon?' }]

    const result = await queryArkalonAction(messages)

    expect(result.status).toBe('success')
    if (result.status === 'success') {
      expect(result.response).toBe('Arkalon calculated response.')
      expect(result.source).toBe('Arkalon Core')
    }

    expect(buildContext).toHaveBeenCalledWith('What is Arkalon?', 1, '')
    expect(generateWithFallback).toHaveBeenCalled()
    expect(setCache).toHaveBeenCalled()
  })

  it('triggers real-money override immediately without invoking AI models', async () => {
    const messages = [
      {
        role: 'user' as const,
        content: 'Can I cashout my points for real money?'
      }
    ]

    const result = await queryArkalonAction(messages)

    expect(result.status).toBe('success')
    if (result.status === 'success') {
      expect(result.source).toBe('Arkalon Network')
      expect(result.response).toContain('strictly virtual and hold zero value')
    }

    expect(generateWithFallback).not.toHaveBeenCalled()
  })

  it('returns rate_limited when IP rate limit is exceeded', async () => {
    vi.mocked(checkRateLimit).mockReturnValue({
      allowed: false,
      error: 'RATE_LIMITED'
    })

    const messages = [{ role: 'user' as const, content: 'What is RPS League?' }]
    const result = await queryArkalonAction(messages)

    expect(result.status).toBe('rate_limited')
    expect(generateWithFallback).not.toHaveBeenCalled()
  })

  it('returns cached response on first turn when available', async () => {
    vi.mocked(getCached).mockReturnValue({
      response: 'Cached prediction calculation.',
      source: 'Arkalon Core'
    })

    const messages = [{ role: 'user' as const, content: 'What is Arkalon?' }]
    const result = await queryArkalonAction(messages)

    expect(result.status).toBe('success')
    if (result.status === 'success') {
      expect(result.response).toBe('Cached prediction calculation.')
      expect(result.source).toBe('Arkalon Core')
    }

    expect(generateWithFallback).not.toHaveBeenCalled()
  })

  it('passes turn count accurately for multi-turn conversations', async () => {
    const messages = [
      { role: 'user' as const, content: 'What games exist?' },
      { role: 'assistant' as const, content: 'RPS League and Daily.' },
      { role: 'user' as const, content: 'Tell me about Daily.' }
    ]

    const result = await queryArkalonAction(messages)

    expect(result.status).toBe('success')
    // Expect 2 user turns and the prior user query to be passed to buildContext
    expect(buildContext).toHaveBeenCalledWith(
      'Tell me about Daily.',
      2,
      'what games exist?'
    )
  })

  it('returns error when fallback model chain throws an unhandled error', async () => {
    vi.mocked(generateWithFallback).mockRejectedValue(
      new Error('All nodes down')
    )

    const messages = [{ role: 'user' as const, content: 'What is Arkalon?' }]
    const result = await queryArkalonAction(messages)

    expect(result.status).toBe('error')
    if (result.status === 'error') {
      expect(result.message).toContain('temporarily unreachable')
    }
  })

  it('returns rate_limited when the daily budget is exhausted', async () => {
    vi.mocked(checkDailyBudget).mockReturnValue(false)

    const messages = [{ role: 'user' as const, content: 'What is Arkalon?' }]
    const result = await queryArkalonAction(messages)

    expect(result.status).toBe('rate_limited')
    expect(generateWithFallback).not.toHaveBeenCalled()
  })

  it('serves cached answers without touching the daily budget', async () => {
    vi.mocked(getCached).mockReturnValue({
      response: 'Cached prediction calculation.',
      source: 'Arkalon Core'
    })

    const messages = [{ role: 'user' as const, content: 'What is Arkalon?' }]
    await queryArkalonAction(messages)

    expect(checkDailyBudget).not.toHaveBeenCalled()
  })

  it('rejects conversations beyond three player turns', async () => {
    const messages = [
      { role: 'user' as const, content: 'One' },
      { role: 'user' as const, content: 'Two' },
      { role: 'user' as const, content: 'Three' },
      { role: 'user' as const, content: 'Four' }
    ]
    const result = await queryArkalonAction(messages)

    expect(result.status).toBe('error')
    expect(generateWithFallback).not.toHaveBeenCalled()
  })

  it('rejects conversations that do not end with a player message', async () => {
    const messages = [
      { role: 'user' as const, content: 'What is Arkalon?' },
      { role: 'assistant' as const, content: 'An ancient intelligence.' }
    ]
    const result = await queryArkalonAction(messages)

    expect(result.status).toBe('error')
    expect(generateWithFallback).not.toHaveBeenCalled()
  })

  it('rejects player messages over 500 characters', async () => {
    const messages = [{ role: 'user' as const, content: 'a'.repeat(501) }]
    const result = await queryArkalonAction(messages)

    expect(result.status).toBe('error')
    expect(generateWithFallback).not.toHaveBeenCalled()
  })

  it('rejects forged assistant turns over 1200 characters', async () => {
    const messages = [
      { role: 'user' as const, content: 'Hi' },
      { role: 'assistant' as const, content: 'b'.repeat(1201) },
      { role: 'user' as const, content: 'Again' }
    ]
    const result = await queryArkalonAction(messages)

    expect(result.status).toBe('error')
    expect(generateWithFallback).not.toHaveBeenCalled()
  })

    it('alerts once when the site-wide budget is exhausted', async () => {
      vi.mocked(checkDailyBudget).mockReturnValue(false)
      vi.mocked(consumeBudgetAlert).mockReturnValue(true)

      const messages = [{ role: 'user' as const, content: 'What is Arkalon?' }]
      const result = await queryArkalonAction(messages)

      expect(result.status).toBe('rate_limited')
      expect(alertBudgetExhausted).toHaveBeenCalledTimes(1)
    })
})

