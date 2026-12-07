import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest'
vi.mock('server-only', () => ({}))
import { checkInternalSecret, validateUuid } from '@/lib/internalAuth'

const SECRET = 'test-internal-secret'

function makeRequest(secret: string | null): Request {
  return {
    headers: {
      get: (name: string) => (name === 'x-internal-secret' ? secret : null)
    }
  } as unknown as Request
}

describe('internalAuth', () => {
  const originalSecret = process.env.INTERNAL_SERVICE_SECRET

  beforeAll(() => {
    process.env.INTERNAL_SERVICE_SECRET = SECRET
  })

  afterAll(() => {
    process.env.INTERNAL_SERVICE_SECRET = originalSecret
  })

  describe('checkInternalSecret', () => {
    it('accepts a request with the matching internal secret', () => {
      expect(checkInternalSecret(makeRequest(SECRET))).toBe(true)
    })

    it('rejects a request without the internal secret header', () => {
      expect(checkInternalSecret(makeRequest(null))).toBe(false)
    })

    it('rejects a wrong secret of the same length', () => {
      expect(checkInternalSecret(makeRequest('test-internal-secreX'))).toBe(
        false
      )
    })

    it('rejects every request when the server secret is unset', () => {
      process.env.INTERNAL_SERVICE_SECRET = ''
      expect(checkInternalSecret(makeRequest(''))).toBe(false)
      expect(checkInternalSecret(makeRequest(SECRET))).toBe(false)
      process.env.INTERNAL_SERVICE_SECRET = SECRET
    })
  })

  describe('validateUuid', () => {
    it('lowercases a valid uuid', () => {
      expect(validateUuid('123E4567-E89B-12D3-A456-426614174000')).toBe(
        '123e4567-e89b-12d3-a456-426614174000'
      )
    })

    it('rejects values that are not uuids', () => {
      expect(validateUuid('not-a-uuid')).toBeNull()
      expect(validateUuid('123e4567e89b12d3a456426614174000')).toBeNull()
      expect(validateUuid(12345)).toBeNull()
      expect(validateUuid(undefined)).toBeNull()
    })
  })
})
