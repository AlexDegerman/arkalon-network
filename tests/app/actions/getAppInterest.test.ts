import { describe, it, expect, vi, beforeEach } from 'vitest'
import { getAppInterestsAction } from '@/app/actions/getAppInterest'

vi.mock('@/lib/identity/validateOwnership', () => ({
  validateOwnership: vi.fn()
}))

vi.mock('@/lib/db', () => ({
  default: {
    query: vi.fn()
  }
}))

import { validateOwnership } from '@/lib/identity/validateOwnership'
import pool from '@/lib/db'

describe('getAppInterestsAction', () => {
  const mockCoreId = '123e4567-e89b-12d3-a456-426614174000'

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns empty votes when ownership validation fails', async () => {
    vi.mocked(validateOwnership).mockResolvedValue({
      valid: false,
      reason: 'no_cookie'
    })

    const result = await getAppInterestsAction()

    expect(result.status).toBe('success')
    expect(result.votes).toEqual({})
    expect(pool.query).not.toHaveBeenCalled()
  })

  it('returns every vote keyed by app slug from a single query', async () => {
    vi.mocked(validateOwnership).mockResolvedValue({
      valid: true,
      coreId: mockCoreId
    })
    vi.mocked(pool.query).mockResolvedValue({
      rows: [
        { app_slug: 'rps', vote: 'hyped' },
        { app_slug: 'labs', vote: 'not_interested' }
      ]
    } as any)

    const result = await getAppInterestsAction()

    expect(result.status).toBe('success')
    expect(result.votes).toEqual({ rps: 'hyped', labs: 'not_interested' })
    expect(pool.query).toHaveBeenCalledTimes(1)
    expect(pool.query).toHaveBeenCalledWith(
      expect.stringContaining('SELECT app_slug, vote FROM app_interest_votes'),
      [mockCoreId]
    )
  })

  it('returns empty votes when user has not voted', async () => {
    vi.mocked(validateOwnership).mockResolvedValue({
      valid: true,
      coreId: mockCoreId
    })
    vi.mocked(pool.query).mockResolvedValue({ rows: [] } as any)

    const result = await getAppInterestsAction()

    expect(result.status).toBe('success')
    expect(result.votes).toEqual({})
  })

  it('returns empty votes and logs error when database query fails', async () => {
    const consoleErrorSpy = vi
      .spyOn(console, 'error')
      .mockImplementation(() => {})
    vi.mocked(validateOwnership).mockResolvedValue({
      valid: true,
      coreId: mockCoreId
    })
    vi.mocked(pool.query).mockRejectedValue(
      new Error('Database connection lost')
    )

    const result = await getAppInterestsAction()

    expect(result.status).toBe('success')
    expect(result.votes).toEqual({})
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      '[getAppInterestsAction]',
      expect.any(Error)
    )

    consoleErrorSpy.mockRestore()
  })
})
