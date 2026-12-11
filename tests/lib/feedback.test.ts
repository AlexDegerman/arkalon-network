import { describe, it, expect, vi, beforeEach } from 'vitest'
vi.mock('server-only', () => ({}))
vi.mock('@/lib/db', () => ({
  default: {
    query: vi.fn()
  }
}))
import pool from '@/lib/db'
import {
  FEEDBACK_MAX_LENGTH,
  addDevReply,
  addPlayerMessage,
  cleanFeedbackBody,
  closeThread,
  createThread,
  getThread,
  getUnreadCount,
  isFeedbackRateLimited,
  listThreads,
  markThreadRead
} from '@/lib/feedback'

describe('feedback threads', () => {
  const coreId = '123e4567-e89b-12d3-a456-426614174000'
  const created = new Date('2026-12-11T10:00:00.000Z')
  const updated = new Date('2026-12-11T12:00:00.000Z')

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('cleanFeedbackBody', () => {
    it('trims the body', () => {
      expect(cleanFeedbackBody('  hello  ')).toBe('hello')
    })

    it('rejects empty, whitespace and non-string bodies', () => {
      expect(cleanFeedbackBody('   ')).toBeNull()
      expect(cleanFeedbackBody('')).toBeNull()
      expect(cleanFeedbackBody(null)).toBeNull()
      expect(cleanFeedbackBody(42)).toBeNull()
    })

    it('caps the body at the maximum length', () => {
      const body = cleanFeedbackBody('x'.repeat(FEEDBACK_MAX_LENGTH + 50))
      expect(body).toHaveLength(FEEDBACK_MAX_LENGTH)
    })
  })

  describe('isFeedbackRateLimited', () => {
    it('allows a player below the hourly limit', async () => {
      vi.mocked(pool.query).mockResolvedValue({ rows: [{ cnt: 9 }] } as any)
      expect(await isFeedbackRateLimited(coreId)).toBe(false)
    })

    it('blocks a player at the hourly limit of 10 messages', async () => {
      vi.mocked(pool.query).mockResolvedValue({ rows: [{ cnt: 10 }] } as any)
      expect(await isFeedbackRateLimited(coreId)).toBe(true)
      expect(pool.query).toHaveBeenCalledWith(
        expect.stringContaining("interval '1 hour'"),
        [coreId]
      )
    })

    it('counts only player messages', async () => {
      vi.mocked(pool.query).mockResolvedValue({ rows: [] } as any)
      expect(await isFeedbackRateLimited(coreId)).toBe(false)
      expect(pool.query).toHaveBeenCalledWith(
        expect.stringContaining("m.author = 'player'"),
        [coreId]
      )
    })
  })

  describe('createThread', () => {
    it('creates the thread and its first message in one query', async () => {
      vi.mocked(pool.query).mockResolvedValue({
        rows: [{ id: 'thread-id', number: 7 }]
      } as any)

      const result = await createThread({
        coreId,
        appSlug: 'rps',
        category: 'bug',
        body: 'It breaks',
        hasScreenshot: true
      })

      expect(result).toEqual({ id: 'thread-id', number: 7 })
      expect(pool.query).toHaveBeenCalledTimes(1)
      expect(pool.query).toHaveBeenCalledWith(
        expect.stringContaining('INSERT INTO feedback_messages'),
        [coreId, 'rps', 'bug', true, 'It breaks']
      )
    })
  })

  describe('listThreads', () => {
    it('maps rows to summaries with ISO dates', async () => {
      vi.mocked(pool.query).mockResolvedValue({
        rows: [
          {
            number: 3,
            app_slug: 'network',
            category: 'general',
            status: 'replied',
            preview: 'Hello',
            updated_at: updated,
            unread: true
          }
        ]
      } as any)

      expect(await listThreads(coreId)).toEqual([
        {
          number: 3,
          appSlug: 'network',
          category: 'general',
          status: 'replied',
          preview: 'Hello',
          updatedAt: updated.toISOString(),
          unread: true
        }
      ])
      expect(pool.query).toHaveBeenCalledWith(
        expect.stringContaining('WHERE t.core_id = $1'),
        [coreId]
      )
    })
  })

  describe('getThread', () => {
    it('returns null for an unknown or foreign thread', async () => {
      vi.mocked(pool.query).mockResolvedValue({ rows: [] } as any)

      expect(await getThread(5, coreId)).toBeNull()
      expect(pool.query).toHaveBeenCalledTimes(1)
      expect(pool.query).toHaveBeenCalledWith(expect.any(String), [5, coreId])
    })

    it('reads without an owner check for the developer', async () => {
      vi.mocked(pool.query).mockResolvedValue({ rows: [] } as any)

      await getThread(5)

      expect(pool.query).toHaveBeenCalledWith(expect.any(String), [5, null])
    })

    it('maps the thread and its messages', async () => {
      vi.mocked(pool.query)
        .mockResolvedValueOnce({
          rows: [
            {
              id: 'thread-id',
              number: 5,
              app_slug: 'rps',
              category: 'bug',
              status: 'received',
              has_screenshot: false,
              created_at: created,
              nickname: 'SwiftCrimsonHawk',
              short_id: null
            }
          ]
        } as any)
        .mockResolvedValueOnce({
          rows: [
            { id: '1', author: 'player', body: 'Broken', created_at: created },
            { id: '2', author: 'dev', body: 'Fixed', created_at: updated }
          ]
        } as any)

      const thread = await getThread(5, coreId)

      expect(thread).toEqual({
        number: 5,
        appSlug: 'rps',
        category: 'bug',
        status: 'received',
        hasScreenshot: false,
        nickname: 'SwiftCrimsonHawk',
        shortId: 'n/a',
        createdAt: created.toISOString(),
        messages: [
          {
            id: '1',
            author: 'player',
            body: 'Broken',
            createdAt: created.toISOString()
          },
          {
            id: '2',
            author: 'dev',
            body: 'Fixed',
            createdAt: updated.toISOString()
          }
        ]
      })
      expect(pool.query).toHaveBeenNthCalledWith(2, expect.any(String), [
        'thread-id'
      ])
    })
  })

  describe('markThreadRead', () => {
    it('updates the read time for the owner only', async () => {
      vi.mocked(pool.query).mockResolvedValue({ rows: [] } as any)

      await markThreadRead(coreId, 5)

      expect(pool.query).toHaveBeenCalledWith(
        expect.stringContaining('user_last_read_at = now()'),
        [5, coreId]
      )
    })
  })

  describe('addPlayerMessage', () => {
    it('returns null when the thread is not the player own', async () => {
      vi.mocked(pool.query).mockResolvedValue({ rows: [] } as any)
      expect(await addPlayerMessage(coreId, 5, 'Hi')).toBeNull()
    })

    it('moves the thread to received and returns its app and category', async () => {
      vi.mocked(pool.query).mockResolvedValue({
        rows: [{ app_slug: 'daily', category: 'suggestion' }]
      } as any)

      expect(await addPlayerMessage(coreId, 5, 'Hi')).toEqual({
        appSlug: 'daily',
        category: 'suggestion'
      })
      expect(pool.query).toHaveBeenCalledWith(
        expect.stringContaining("status = 'received'"),
        [5, coreId, 'Hi']
      )
    })

    it('never writes to a closed thread', async () => {
      vi.mocked(pool.query).mockResolvedValue({ rows: [] } as any)

      expect(await addPlayerMessage(coreId, 5, 'Hi')).toBeNull()
      expect(pool.query).toHaveBeenCalledWith(
        expect.stringContaining("AND status != 'closed'"),
        [5, coreId, 'Hi']
      )
    })
  })

  describe('addDevReply', () => {
    it('marks the thread replied and reports success', async () => {
      vi.mocked(pool.query).mockResolvedValue({ rowCount: 1 } as any)

      expect(await addDevReply(5, 'Thanks')).toBe(true)
      expect(pool.query).toHaveBeenCalledWith(
        expect.stringContaining('last_dev_reply_at = now()'),
        [5, 'Thanks']
      )
    })

    it('reports failure for an unknown thread', async () => {
      vi.mocked(pool.query).mockResolvedValue({ rowCount: 0 } as any)
      expect(await addDevReply(99, 'Thanks')).toBe(false)
    })

    it('never writes to a closed thread', async () => {
      vi.mocked(pool.query).mockResolvedValue({ rowCount: 0 } as any)

      expect(await addDevReply(5, 'Thanks')).toBe(false)
      expect(pool.query).toHaveBeenCalledWith(
        expect.stringContaining("AND status != 'closed'"),
        [5, 'Thanks']
      )
    })
  })

  describe('closeThread', () => {
    it('closes only the owner thread for a player', async () => {
      vi.mocked(pool.query).mockResolvedValue({ rowCount: 1 } as any)

      expect(await closeThread(5, coreId)).toBe(true)
      expect(pool.query).toHaveBeenCalledWith(
        expect.stringContaining("status = 'closed'"),
        [5, coreId]
      )
    })

    it('closes any thread for the developer', async () => {
      vi.mocked(pool.query).mockResolvedValue({ rowCount: 0 } as any)

      expect(await closeThread(5)).toBe(false)
      expect(pool.query).toHaveBeenCalledWith(expect.any(String), [5, null])
    })
  })

  describe('getUnreadCount', () => {
    it('counts threads with a reply newer than the last read', async () => {
      vi.mocked(pool.query).mockResolvedValue({ rows: [{ cnt: 2 }] } as any)

      expect(await getUnreadCount(coreId)).toBe(2)
      expect(pool.query).toHaveBeenCalledWith(
        expect.stringContaining('last_dev_reply_at > user_last_read_at'),
        [coreId]
      )
    })

    it('falls back to zero on an empty result', async () => {
      vi.mocked(pool.query).mockResolvedValue({ rows: [] } as any)
      expect(await getUnreadCount(coreId)).toBe(0)
    })
  })
})
