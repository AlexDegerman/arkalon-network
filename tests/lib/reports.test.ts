import { describe, it, expect, vi, beforeEach } from 'vitest'
vi.mock('server-only', () => ({}))
vi.mock('@/lib/db', () => ({
  default: {
    query: vi.fn()
  }
}))
import pool from '@/lib/db'
import { reportUser } from '@/lib/reports'

describe('reportUser', () => {
  const coreId = '123e4567-e89b-12d3-a456-426614174000'
  const reportedId = '223e4567-e89b-12d3-a456-426614174001'

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('rejects reporting yourself', async () => {
    const result = await reportUser(coreId, coreId, 'spam', null, 'rps')

    expect(result).toEqual({
      success: false,
      error: 'You cannot report yourself'
    })
    expect(pool.query).not.toHaveBeenCalled()
  })

  it('rejects an unknown reason', async () => {
    const result = await reportUser(coreId, reportedId, 'nonsense', null, 'rps')

    expect(result).toEqual({ success: false, error: 'Invalid reason' })
    expect(pool.query).not.toHaveBeenCalled()
  })

  it('rejects reporting a player that does not exist', async () => {
    vi.mocked(pool.query).mockResolvedValue({ rows: [] } as any)

    const result = await reportUser(coreId, reportedId, 'spam', null, 'rps')

    expect(result).toEqual({ success: false, error: 'Player not found' })
    expect(pool.query).toHaveBeenCalledTimes(1)
  })

  it('enforces the hourly report limit', async () => {
    vi.mocked(pool.query)
      .mockResolvedValueOnce({ rows: [{ id: reportedId }] } as any)
      .mockResolvedValueOnce({ rows: [{ cnt: '5' }] } as any)

    const result = await reportUser(coreId, reportedId, 'spam', null, 'rps')

    expect(result).toEqual({
      success: false,
      error: 'Too many reports, try again later'
    })
    expect(pool.query).toHaveBeenCalledTimes(2)
    expect(pool.query).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining("INTERVAL '1 hour'"),
      [coreId]
    )
  })

  it('truncates details and falls back to unknown for an invalid source', async () => {
    vi.mocked(pool.query)
      .mockResolvedValueOnce({ rows: [{ id: reportedId }] } as any)
      .mockResolvedValueOnce({ rows: [{ cnt: '0' }] } as any)
      .mockResolvedValueOnce({ rows: [] } as any)

    const result = await reportUser(
      coreId,
      reportedId,
      'spam',
      `  ${'x'.repeat(600)}`,
      'Not Valid!'
    )

    expect(result).toEqual({ success: true })
    expect(pool.query).toHaveBeenNthCalledWith(
      3,
      expect.stringContaining('ON CONFLICT DO NOTHING'),
      [coreId, reportedId, 'spam', 'x'.repeat(500), 'unknown']
    )
  })
})
