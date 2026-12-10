import {
  describe,
  it,
  expect,
  vi,
  beforeAll,
  afterAll,
  beforeEach
} from 'vitest'

const {
  mockGetSummary,
  mockGetFriends,
  mockGetEnrichedFriends,
  mockRespondToRequest,
  mockGetHistory,
  mockUpsertPresence
} = vi.hoisted(() => ({
  mockGetSummary: vi.fn(),
  mockGetFriends: vi.fn(),
  mockGetEnrichedFriends: vi.fn(),
  mockRespondToRequest: vi.fn(),
  mockGetHistory: vi.fn(),
  mockUpsertPresence: vi.fn()
}))

vi.mock('@/lib/friendsSummary', () => ({
  getSummary: mockGetSummary
}))

vi.mock('@/lib/friends', () => ({
  getFriends: mockGetFriends,
  respondToRequest: mockRespondToRequest
}))

vi.mock('@/lib/friendsList', () => ({
  getEnrichedFriends: mockGetEnrichedFriends
}))

vi.mock('@/lib/messages', () => ({
  getHistory: mockGetHistory
}))

vi.mock('@/lib/presence', () => ({
  upsertPresence: mockUpsertPresence
}))

import { POST as summaryPost } from '@/app/api/friends/summary/route'
import { POST as listPost } from '@/app/api/friends/list/route'
import { POST as respondPost } from '@/app/api/friends/respond/route'
import { POST as historyPost } from '@/app/api/messages/history/route'
import { POST as heartbeatPost } from '@/app/api/friends/presence/heartbeat/route'

const SECRET = 'test-internal-secret'
const CALLER_ID = '11111111-1111-4111-8111-111111111111'
const OTHER_ID = '22222222-2222-4222-8222-222222222222'
const REQUEST_ID = '33333333-3333-4333-8333-333333333333'

function makeRequest(body: unknown, secret: string | null = SECRET): Request {
  const headers = new Headers({ 'content-type': 'application/json' })
  if (secret !== null) {
    headers.set('x-internal-secret', secret)
  }
  return new Request('http://localhost/api/test', {
    method: 'POST',
    headers,
    body: JSON.stringify(body)
  })
}

describe('friends api routes', () => {
  const originalSecret = process.env.INTERNAL_SERVICE_SECRET

  beforeAll(() => {
    process.env.INTERNAL_SERVICE_SECRET = SECRET
  })

  afterAll(() => {
    process.env.INTERNAL_SERVICE_SECRET = originalSecret
  })

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('returns 401 for summary, list, and respond without or with a wrong secret', async () => {
    const handlers = [summaryPost, listPost, respondPost]
    for (const handler of handlers) {
      const missing = await handler(makeRequest({ coreId: CALLER_ID }, null))
      const wrong = await handler(makeRequest({ coreId: CALLER_ID }, 'wrong'))

      expect(missing.status).toBe(401)
      expect(wrong.status).toBe(401)
    }
  })

  it('returns 400 on respond for a malformed requestId without calling the lib', async () => {
    const res = await respondPost(
      makeRequest({ coreId: CALLER_ID, requestId: 'bad-id', accept: true })
    )

    expect(res.status).toBe(400)
    expect(mockRespondToRequest).not.toHaveBeenCalled()
  })

  it('returns 200 with domain failure payload on respond', async () => {
    mockRespondToRequest.mockResolvedValue({
      success: false,
      error: 'This request is no longer available'
    })

    const res = await respondPost(
      makeRequest({ coreId: CALLER_ID, requestId: REQUEST_ID, accept: true })
    )

    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({
      success: false,
      error: 'This request is no longer available'
    })
  })

  it('returns enriched or plain friends on list based on enrich flag', async () => {
    const plain = [{ coreId: OTHER_ID, shortId: 'Abc1234567', nickname: 'Fox' }]
    const enriched = {
      friends: [
        {
          coreId: OTHER_ID,
          shortId: 'Abc1234567',
          nickname: 'Fox',
          presence: null,
          mutualApps: [],
          unreadCount: 0,
          note: ''
        }
      ],
      meta: { limit: 100, count: 1 }
    }
    mockGetFriends.mockResolvedValue(plain)
    mockGetEnrichedFriends.mockResolvedValue(enriched)

    const enrichedRes = await listPost(
      makeRequest({ coreId: CALLER_ID, enrich: true })
    )
    expect(enrichedRes.status).toBe(200)
    expect(await enrichedRes.json()).toEqual(enriched)
    expect(mockGetEnrichedFriends).toHaveBeenCalledWith(CALLER_ID)

    const plainRes = await listPost(makeRequest({ coreId: CALLER_ID }))
    expect(plainRes.status).toBe(200)
    expect(await plainRes.json()).toEqual(plain)
    expect(mockGetFriends).toHaveBeenCalledWith(CALLER_ID)
  })

  it('returns 400 on messages/history when both afterId and beforeId are set', async () => {
    const res = await historyPost(
      makeRequest({
        coreId: CALLER_ID,
        otherCoreId: OTHER_ID,
        afterId: '10',
        beforeId: '20'
      })
    )

    expect(res.status).toBe(400)
    expect(mockGetHistory).not.toHaveBeenCalled()
  })

  it('validates app slug on presence/heartbeat', async () => {
    mockUpsertPresence.mockResolvedValue(undefined)

    const invalid = await heartbeatPost(
      makeRequest({
        coreId: CALLER_ID,
        app: 'RPS League',
        isInteraction: true
      })
    )
    expect(invalid.status).toBe(400)
    expect(mockUpsertPresence).not.toHaveBeenCalled()

    const valid = await heartbeatPost(
      makeRequest({
        coreId: CALLER_ID,
        app: 'rps',
        isInteraction: true
      })
    )
    expect(valid.status).toBe(200)
    expect(mockUpsertPresence).toHaveBeenCalledWith(CALLER_ID, 'rps', true)
  })

  it('returns 500 with Internal error when a lib throws', async () => {
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    mockGetSummary.mockRejectedValue(new Error('db down'))

    const res = await summaryPost(makeRequest({ coreId: CALLER_ID }))

    expect(res.status).toBe(500)
    expect(await res.json()).toEqual({ error: 'Internal error' })
    errorSpy.mockRestore()
  })
})
