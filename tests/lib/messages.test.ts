import { describe, it, expect, vi, beforeEach } from 'vitest'
vi.mock('server-only', () => ({}))
vi.mock('@/lib/db', () => ({
  default: {
    query: vi.fn()
  }
}))
import pool from '@/lib/db'
import { getHistory, sendMessage } from '@/lib/messages'

describe('messages', () => {
  const coreId = '123e4567-e89b-12d3-a456-426614174000'
  const otherId = '223e4567-e89b-12d3-a456-426614174001'
  const createdAt = new Date('2026-12-01T10:00:00Z')

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('denies history when the players are not friends for both cursor directions', async () => {
    vi.mocked(pool.query).mockResolvedValue({ rowCount: 0, rows: [] } as any)

    const afterResult = await getHistory(coreId, otherId, '41')
    const beforeResult = await getHistory(coreId, otherId, undefined, '41')

    expect(afterResult).toEqual({ allowed: false, messages: [] })
    expect(beforeResult).toEqual({ allowed: false, messages: [] })
    expect(pool.query).toHaveBeenCalledTimes(2)
  })

  it('reads forward from the cursor id and maps message rows', async () => {
    vi.mocked(pool.query)
      .mockResolvedValueOnce({ rowCount: 1, rows: [] } as any)
      .mockResolvedValueOnce({
        rows: [
          { id: '42', sender_id: otherId, body: 'hello', created_at: createdAt }
        ]
      } as any)

    const result = await getHistory(coreId, otherId, '41')

    expect(result.allowed).toBe(true)
    expect(result.messages).toEqual([
      {
        id: '42',
        senderId: otherId,
        body: 'hello',
        createdAt: '2026-12-01T10:00:00.000Z'
      }
    ])
    expect(pool.query).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining('AND id > $3'),
      [coreId, otherId, '41']
    )
  })

  it('reads backward from beforeId using id < $3', async () => {
    vi.mocked(pool.query)
      .mockResolvedValueOnce({ rowCount: 1, rows: [] } as any)
      .mockResolvedValueOnce({
        rows: [
          { id: '40', sender_id: otherId, body: 'older', created_at: createdAt }
        ]
      } as any)

    const result = await getHistory(coreId, otherId, undefined, '41')

    expect(result.allowed).toBe(true)
    expect(result.messages).toHaveLength(1)
    expect(pool.query).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining('id < $3'),
      [coreId, otherId, '41']
    )
  })

  it('rejects empty and oversized bodies before any query', async () => {
    const empty = await sendMessage(coreId, otherId, '   ')
    const tooLong = await sendMessage(coreId, otherId, 'a'.repeat(501))

    expect(empty).toEqual({
      success: false,
      error: 'Message cannot be empty'
    })
    expect(tooLong).toEqual({
      success: false,
      error: 'Message is too long'
    })
    expect(pool.query).not.toHaveBeenCalled()
  })

  it('refuses to send to a player who is not a friend', async () => {
    vi.mocked(pool.query).mockResolvedValue({ rowCount: 0, rows: [] } as any)

    const result = await sendMessage(coreId, otherId, 'hello')

    expect(result).toEqual({
      success: false,
      error: 'You can no longer chat with this player'
    })
    expect(pool.query).toHaveBeenCalledTimes(1)
  })

  it('enforces the database send limit of 20 per minute', async () => {
    vi.mocked(pool.query)
      .mockResolvedValueOnce({ rowCount: 1, rows: [] } as any)
      .mockResolvedValueOnce({ rows: [{ cnt: '20' }] } as any)

    const result = await sendMessage(coreId, otherId, 'hello')

    expect(result).toEqual({ success: false, error: 'Slow down a little' })
    expect(pool.query).toHaveBeenCalledTimes(2)
    expect(pool.query).toHaveBeenNthCalledWith(
      2,
      expect.stringContaining("INTERVAL '1 minute'"),
      [coreId]
    )
  })

  it('trims the body and returns the stored message', async () => {
    vi.mocked(pool.query)
      .mockResolvedValueOnce({ rowCount: 1, rows: [] } as any)
      .mockResolvedValueOnce({ rows: [{ cnt: '0' }] } as any)
      .mockResolvedValueOnce({
        rows: [
          { id: '7', sender_id: coreId, body: 'hello', created_at: createdAt }
        ]
      } as any)

    const result = await sendMessage(coreId, otherId, '  hello  ')

    expect(result.success).toBe(true)
    expect(result.message).toEqual({
      id: '7',
      senderId: coreId,
      body: 'hello',
      createdAt: '2026-12-01T10:00:00.000Z'
    })
    expect(pool.query).toHaveBeenNthCalledWith(
      3,
      expect.stringContaining('INSERT INTO messages'),
      [coreId, otherId, 'hello']
    )
  })
})
