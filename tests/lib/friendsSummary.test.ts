import { describe, it, expect, vi, beforeEach } from 'vitest'
vi.mock('server-only', () => ({}))
vi.mock('@/lib/db', () => ({
  default: {
    query: vi.fn()
  }
}))
import pool from '@/lib/db'
import { getSummary } from '@/lib/friendsSummary'

describe('friendsSummary', () => {
  const coreId = '11111111-1111-4111-8111-111111111111'

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns both counts as numbers from the two query rows', async () => {
    vi.mocked(pool.query)
      .mockResolvedValueOnce({ rows: [{ cnt: '2' }] } as any)
      .mockResolvedValueOnce({ rows: [{ cnt: '5' }] } as any)

    const result = await getSummary(coreId)

    expect(result).toEqual({ incomingRequests: 2, unreadMessages: 5 })
  })

  it('returns zeros when the rows are empty', async () => {
    vi.mocked(pool.query)
      .mockResolvedValueOnce({ rows: [] } as any)
      .mockResolvedValueOnce({ rows: [] } as any)

    const result = await getSummary(coreId)

    expect(result).toEqual({ incomingRequests: 0, unreadMessages: 0 })
  })

  it('joins friendships on accepted status in the unread query', async () => {
    vi.mocked(pool.query)
      .mockResolvedValueOnce({ rows: [{ cnt: 0 }] } as any)
      .mockResolvedValueOnce({ rows: [{ cnt: 0 }] } as any)

    await getSummary(coreId)

    expect(pool.query).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining("status = 'accepted'"),
      [coreId]
    )
  })
})
