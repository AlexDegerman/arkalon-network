import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { createHmac } from 'crypto'

const { mockGet, mockSet } = vi.hoisted(() => ({
  mockGet: vi.fn(),
  mockSet: vi.fn()
}))

vi.mock('server-only', () => ({}))
vi.mock('next/headers', () => ({
  cookies: vi.fn(async () => ({ get: mockGet, set: mockSet }))
}))

import {
  checkAdminKey,
  isFeedbackAdmin,
  setAdminCookie
} from '@/lib/feedbackAdmin'

const ADMIN_KEY = 'test-admin-key-1234567890'
const token = createHmac('sha256', ADMIN_KEY)
  .update('feedback-admin')
  .digest('hex')

describe('feedback admin auth', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.stubEnv('FEEDBACK_ADMIN_KEY', ADMIN_KEY)
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  describe('checkAdminKey', () => {
    it('accepts the configured key', () => {
      expect(checkAdminKey(ADMIN_KEY)).toBe(true)
    })

    it('rejects a wrong key, a different length and non-strings', () => {
      expect(checkAdminKey('test-admin-key-0000000000')).toBe(false)
      expect(checkAdminKey('short')).toBe(false)
      expect(checkAdminKey(null)).toBe(false)
    })

    it('rejects every key when none is configured', () => {
      vi.stubEnv('FEEDBACK_ADMIN_KEY', '')
      expect(checkAdminKey('')).toBe(false)
    })
  })

  describe('setAdminCookie', () => {
    it('sets a host-only HttpOnly cookie scoped to /admin', async () => {
      await setAdminCookie()

      expect(mockSet).toHaveBeenCalledWith(
        'arkalon_feedback_admin',
        token,
        expect.objectContaining({
          httpOnly: true,
          sameSite: 'lax',
          path: '/admin',
          maxAge: 60 * 60 * 24 * 30
        })
      )
      expect(mockSet.mock.calls[0][2]).not.toHaveProperty('domain')
    })

    it('sets nothing without a configured key', async () => {
      vi.stubEnv('FEEDBACK_ADMIN_KEY', '')
      await setAdminCookie()
      expect(mockSet).not.toHaveBeenCalled()
    })
  })

  describe('isFeedbackAdmin', () => {
    it('accepts the token derived from the key', async () => {
      mockGet.mockReturnValue({ value: token })
      expect(await isFeedbackAdmin()).toBe(true)
    })

    it('rejects the raw key, a tampered token and a missing cookie', async () => {
      mockGet.mockReturnValueOnce({ value: ADMIN_KEY })
      expect(await isFeedbackAdmin()).toBe(false)
      mockGet.mockReturnValueOnce({ value: `${token.slice(0, -1)}0` })
      expect(await isFeedbackAdmin()).toBe(false)
      mockGet.mockReturnValueOnce(undefined)
      expect(await isFeedbackAdmin()).toBe(false)
    })

    it('rejects every cookie when no key is configured', async () => {
      vi.stubEnv('FEEDBACK_ADMIN_KEY', '')
      mockGet.mockReturnValue({ value: token })
      expect(await isFeedbackAdmin()).toBe(false)
    })
  })
})
