import { describe, it, expect, vi, beforeEach } from 'vitest'
vi.mock('server-only', () => ({}))
vi.mock('@/lib/db', () => ({
  default: {
    query: vi.fn()
  }
}))
import pool from '@/lib/db'
import { getMutualApps } from '@/lib/mutualApps'

describe('mutualApps', () => {
  const coreId = '11111111-1111-4111-8111-111111111111'
  const friend1 = '22222222-2222-4222-8222-222222222222'
  const friend2 = '33333333-3333-4333-8333-333333333333'

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns only apps both the caller and the friend have in presence_apps', async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [
        { core_id: coreId, app: 'rps' },
        { core_id: coreId, app: 'chess' },
        { core_id: friend1, app: 'rps' },
        { core_id: friend1, app: 'trivia' },
        { core_id: friend2, app: 'trivia' }
      ]
    } as any)

    const result = await getMutualApps(coreId, [friend1, friend2])

    expect(result.get(friend1)).toEqual(['rps'])
    expect(result.has(friend2)).toBe(false)
  })

  it('passes network as the excluded app parameter', async () => {
    vi.mocked(pool.query).mockResolvedValueOnce({ rows: [] } as any)

    await getMutualApps(coreId, [friend1])

    expect(pool.query).toHaveBeenCalledWith(
      expect.stringContaining('app <> $2'),
      [[coreId, friend1], 'network']
    )
  })

  it('returns an empty map when caller has no rows and runs no query for empty friends', async () => {
    const emptyFriendsResult = await getMutualApps(coreId, [])
    expect(emptyFriendsResult.size).toBe(0)
    expect(pool.query).not.toHaveBeenCalled()

    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [{ core_id: friend1, app: 'rps' }]
    } as any)

    const noCallerRowsResult = await getMutualApps(coreId, [friend1])
    expect(noCallerRowsResult.size).toBe(0)
  })
})
