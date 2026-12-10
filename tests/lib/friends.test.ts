import { describe, it, expect, vi, beforeEach } from 'vitest'
vi.mock('server-only', () => ({}))
vi.mock('@/lib/friends/rateLimit', () => ({
  checkFriendsRateLimit: vi.fn(() => true)
}))

vi.mock('@/lib/friendLimit', () => ({
  MAX_FRIENDS: 100,
  checkFriendLimit: vi.fn().mockResolvedValue(true)
}))
vi.mock('@/lib/db', () => ({
  default: {
    query: vi.fn()
  }
}))
import pool from '@/lib/db'
import { checkFriendsRateLimit } from '@/lib/friends/rateLimit'
import { checkFriendLimit } from '@/lib/friendLimit'
import {
  getPending,
  sendRequest,
  respondToRequest,
  removeFriend,
  blockUser,
  unblockUser
} from '@/lib/friends'

describe('friends', () => {
  const coreId = '123e4567-e89b-12d3-a456-426614174000'
  const otherId = '223e4567-e89b-12d3-a456-426614174001'
  const shortId = 'Hqo7qUSe38'
  const nickname = 'SwiftCrimsonHawk'
  const targetRow = { id: otherId, short_id: shortId, nickname }

  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(checkFriendsRateLimit).mockReturnValue(true)
    vi.mocked(checkFriendLimit).mockResolvedValue(true)
  })

  it('separates incoming and outgoing requests by initiator', async () => {
    vi.mocked(pool.query).mockResolvedValue({
      rows: [
        {
          request_id: 'request-1',
          initiated_by: otherId,
          created_at: new Date('2026-12-01T10:00:00Z'),
          user_a: coreId,
          user_b: otherId,
          a_id: coreId,
          a_short_id: shortId,
          a_nickname: nickname,
          b_id: otherId,
          b_short_id: 'Bbb2222222',
          b_nickname: 'CalmAzureOtter'
        },
        {
          request_id: 'request-2',
          initiated_by: coreId,
          created_at: new Date('2026-12-02T10:00:00Z'),
          user_a: coreId,
          user_b: otherId,
          a_id: coreId,
          a_short_id: shortId,
          a_nickname: nickname,
          b_id: otherId,
          b_short_id: 'Bbb2222222',
          b_nickname: 'CalmAzureOtter'
        }
      ]
    } as any)

    const result = await getPending(coreId)

    expect(result.incoming).toHaveLength(1)
    expect(result.outgoing).toHaveLength(1)
    expect(result.incoming[0].from.coreId).toBe(otherId)
    expect(result.incoming[0].to.coreId).toBe(coreId)
    expect(result.outgoing[0].from.coreId).toBe(coreId)
    expect(result.outgoing[0].to.coreId).toBe(otherId)
    expect(result.incoming[0].createdAt).toBe('2026-12-01T10:00:00.000Z')
  })

  it('returns the rate limit error before looking up a player', async () => {
    vi.mocked(checkFriendsRateLimit).mockReturnValue(false)

    const result = await sendRequest(coreId, nickname)

    expect(result).toEqual({
      success: false,
      error: 'Too many requests, try again soon'
    })
    expect(pool.query).not.toHaveBeenCalled()
  })

  it('rejects queries that are neither a short id nor a nickname', async () => {
    const result = await sendRequest(coreId, 'not a valid handle')

    expect(result).toEqual({ success: false, error: 'Player not found' })
    expect(pool.query).not.toHaveBeenCalled()
  })

  it('falls back to the short id when the query is blank', async () => {
    vi.mocked(pool.query)
      .mockResolvedValueOnce({ rows: [targetRow] } as any)
      .mockResolvedValueOnce({ rows: [] } as any)
      .mockResolvedValueOnce({ rows: [] } as any)

    const result = await sendRequest(coreId, '', shortId)

    expect(result).toEqual({ success: true })
    expect(pool.query).toHaveBeenNthCalledWith(
      1,
      expect.stringContaining('WHERE short_id = $1'),
      [shortId]
    )
    expect(pool.query).toHaveBeenNthCalledWith(
      3,
      expect.stringContaining('INSERT INTO friendships'),
      [coreId, otherId]
    )
  })

  it('rejects adding yourself', async () => {
    vi.mocked(pool.query).mockResolvedValue({
      rows: [{ id: coreId, short_id: shortId, nickname }]
    } as any)

    const result = await sendRequest(coreId, nickname)

    expect(result).toEqual({
      success: false,
      error: 'You cannot add yourself'
    })
    expect(pool.query).toHaveBeenCalledTimes(1)
  })

  it('asks for a short id when a nickname is ambiguous', async () => {
    vi.mocked(pool.query).mockResolvedValue({
      rows: [targetRow, { ...targetRow, id: 'another-uuid' }]
    } as any)

    const result = await sendRequest(coreId, nickname)

    expect(result).toEqual({
      success: false,
      error: 'Several players use that nickname, use their Short ID'
    })
    expect(pool.query).toHaveBeenCalledWith(
      expect.stringContaining('lower(nickname) = lower($1)'),
      [nickname]
    )
    expect(pool.query).toHaveBeenCalledTimes(1)
  })

  it('hides blocked relationships behind a generic error', async () => {
    vi.mocked(pool.query)
      .mockResolvedValueOnce({ rows: [targetRow] } as any)
      .mockResolvedValueOnce({
        rows: [{ id: 'request-1', status: 'blocked', initiated_by: otherId }]
      } as any)

    const result = await sendRequest(coreId, nickname)

    expect(result).toEqual({
      success: false,
      error: 'Could not send request'
    })
    expect(pool.query).toHaveBeenCalledTimes(2)
  })

  it('auto-accepts a mutual pending request', async () => {
    vi.mocked(pool.query)
      .mockResolvedValueOnce({ rows: [targetRow] } as any)
      .mockResolvedValueOnce({
        rows: [{ id: 'request-1', status: 'pending', initiated_by: otherId }]
      } as any)
      .mockResolvedValueOnce({ rowCount: 1, rows: [] } as any)

    const result = await sendRequest(coreId, nickname)

    expect(result).toEqual({ success: true })
    expect(pool.query).toHaveBeenNthCalledWith(
      3,
      expect.stringContaining("SET status = 'accepted'"),
      ['request-1']
    )
  })

  it('rejects a mutual request when the caller is at the friend limit', async () => {
    vi.mocked(checkFriendLimit).mockResolvedValueOnce(false)
    vi.mocked(pool.query)
      .mockResolvedValueOnce({ rows: [targetRow] } as any)
      .mockResolvedValueOnce({
        rows: [{ id: 'request-1', status: 'pending', initiated_by: otherId }]
      } as any)

    const result = await sendRequest(coreId, nickname)

    expect(result).toEqual({
      success: false,
      error: 'You have reached the friend limit (100).'
    })
    expect(pool.query).toHaveBeenCalledTimes(2)
  })

  it('rejects a mutual request when the other player is at the friend limit', async () => {
    vi.mocked(checkFriendLimit)
      .mockResolvedValueOnce(true)
      .mockResolvedValueOnce(false)
    vi.mocked(pool.query)
      .mockResolvedValueOnce({ rows: [targetRow] } as any)
      .mockResolvedValueOnce({
        rows: [{ id: 'request-1', status: 'pending', initiated_by: otherId }]
      } as any)

    const result = await sendRequest(coreId, nickname)

    expect(result).toEqual({
      success: false,
      error: 'This player has reached their friend limit.'
    })
    expect(pool.query).toHaveBeenCalledTimes(2)
  })

  it('returns already sent when a simultaneous insert conflicts', async () => {
    vi.mocked(pool.query)
      .mockResolvedValueOnce({ rows: [targetRow] } as any)
      .mockResolvedValueOnce({ rows: [] } as any)
      .mockRejectedValueOnce(
        Object.assign(new Error('duplicate key value'), { code: '23505' })
      )

    const result = await sendRequest(coreId, nickname)

    expect(result).toEqual({
      success: false,
      error: 'Request already sent'
    })
  })

  it('refuses to accept your own outgoing request', async () => {
    vi.mocked(pool.query).mockResolvedValue({ rowCount: 0, rows: [] } as any)

    const result = await respondToRequest(coreId, 'request-1', true)

    expect(result).toEqual({
      success: false,
      error: 'This request is no longer available'
    })
    expect(pool.query).toHaveBeenCalledWith(
      expect.stringContaining('initiated_by != $2'),
      ['request-1', coreId]
    )
  })

  it('rejects accepting a request when the caller is at the friend limit', async () => {
    vi.mocked(checkFriendLimit).mockResolvedValueOnce(false)
    vi.mocked(pool.query).mockResolvedValueOnce({
      rows: [{ user_a: coreId, user_b: otherId }]
    } as any)

    const result = await respondToRequest(coreId, 'request-1', true)

    expect(result).toEqual({
      success: false,
      error: 'You have reached the friend limit (100).'
    })
    expect(pool.query).toHaveBeenCalledTimes(1)
  })

  it('returns unavailable when accepting a request that is no longer pending', async () => {
    vi.mocked(pool.query)
      .mockResolvedValueOnce({
        rows: [{ user_a: coreId, user_b: otherId }]
      } as any)
      .mockResolvedValueOnce({ rowCount: 0, rows: [] } as any)

    const result = await respondToRequest(coreId, 'request-1', true)

    expect(result).toEqual({
      success: false,
      error: 'This request is no longer available'
    })
  })

  it('does not check the friend limit when declining a request', async () => {
    vi.mocked(pool.query).mockResolvedValue({ rowCount: 1, rows: [] } as any)

    const result = await respondToRequest(coreId, 'request-1', false)

    expect(result).toEqual({ success: true })
    expect(checkFriendLimit).not.toHaveBeenCalled()
  })

  it('returns an error when removeFriend deletes no row', async () => {
    vi.mocked(pool.query).mockResolvedValue({ rowCount: 0, rows: [] } as any)

    const result = await removeFriend(coreId, otherId)

    expect(result).toEqual({
      success: false,
      error: 'You are not friends with this player'
    })
  })

  it('rejects blocking yourself', async () => {
    const result = await blockUser(coreId, coreId)

    expect(result).toEqual({
      success: false,
      error: 'You cannot block yourself'
    })
    expect(pool.query).not.toHaveBeenCalled()
  })

  it('returns Player not found when blockUser hits a 23503 error', async () => {
    vi.mocked(pool.query).mockRejectedValueOnce(
      Object.assign(new Error('foreign key violation'), { code: '23503' })
    )

    const result = await blockUser(coreId, otherId)

    expect(result).toEqual({
      success: false,
      error: 'Player not found'
    })
  })

  it('only removes blocks you created', async () => {
    vi.mocked(pool.query).mockResolvedValue({ rowCount: 1, rows: [] } as any)

    const result = await unblockUser(coreId, otherId)

    expect(result).toEqual({ success: true })
    expect(pool.query).toHaveBeenCalledWith(
      expect.stringContaining('initiated_by = $1'),
      [coreId, otherId]
    )
  })
})
