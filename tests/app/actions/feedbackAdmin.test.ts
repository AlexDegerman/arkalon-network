import { describe, it, expect, vi, beforeEach } from 'vitest'

const {
  mockRedirect,
  mockRevalidatePath,
  mockCheckAdminKey,
  mockIsFeedbackAdmin,
  mockSetAdminCookie,
  mockAddDevReply,
  mockCloseThread
} = vi.hoisted(() => ({
  mockRedirect: vi.fn((path: string) => {
    throw new Error(`REDIRECT:${path}`)
  }),
  mockRevalidatePath: vi.fn(),
  mockCheckAdminKey: vi.fn(),
  mockIsFeedbackAdmin: vi.fn(),
  mockSetAdminCookie: vi.fn(),
  mockAddDevReply: vi.fn(),
  mockCloseThread: vi.fn()
}))

vi.mock('next/navigation', () => ({
  redirect: mockRedirect
}))

vi.mock('next/cache', () => ({
  revalidatePath: mockRevalidatePath
}))

vi.mock('@/lib/feedbackAdmin', () => ({
  checkAdminKey: mockCheckAdminKey,
  isFeedbackAdmin: mockIsFeedbackAdmin,
  setAdminCookie: mockSetAdminCookie
}))

vi.mock('@/lib/feedback', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@/lib/feedback')>()
  return {
    cleanFeedbackBody: actual.cleanFeedbackBody,
    addDevReply: mockAddDevReply,
    closeThread: mockCloseThread
  }
})

vi.mock('@/lib/db', () => ({
  default: { query: vi.fn() }
}))

import {
  adminCloseAction,
  adminLoginAction,
  adminReplyAction
} from '@/app/actions/feedbackAdmin'

function form(values: Record<string, string>): FormData {
  const data = new FormData()
  for (const [key, value] of Object.entries(values)) data.append(key, value)
  return data
}

describe('feedback admin actions', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockIsFeedbackAdmin.mockResolvedValue(true)
  })

  describe('adminLoginAction', () => {
    it('sets the admin cookie and returns to the thread for the right key', async () => {
      mockCheckAdminKey.mockReturnValue(true)

      await expect(
        adminLoginAction(form({ number: '42', key: 'right' }))
      ).rejects.toThrow('REDIRECT:/admin/feedback/42')
      expect(mockSetAdminCookie).toHaveBeenCalledTimes(1)
    })

    it('returns to the thread with denied for a wrong key', async () => {
      mockCheckAdminKey.mockReturnValue(false)

      await expect(
        adminLoginAction(form({ number: '42', key: 'wrong' }))
      ).rejects.toThrow('REDIRECT:/admin/feedback/42?denied=1')
      expect(mockSetAdminCookie).not.toHaveBeenCalled()
    })

    it('redirects home for an invalid thread number', async () => {
      mockCheckAdminKey.mockReturnValue(false)

      await expect(
        adminLoginAction(form({ number: 'abc', key: 'wrong' }))
      ).rejects.toThrow('REDIRECT:/')
    })
  })

  describe('adminReplyAction', () => {
    it('does nothing without the admin cookie', async () => {
      mockIsFeedbackAdmin.mockResolvedValue(false)

      await adminReplyAction(form({ number: '42', body: 'Hi' }))

      expect(mockAddDevReply).not.toHaveBeenCalled()
    })

    it('ignores an empty reply', async () => {
      await adminReplyAction(form({ number: '42', body: '   ' }))
      expect(mockAddDevReply).not.toHaveBeenCalled()
    })

    it('saves a trimmed reply and refreshes the thread page', async () => {
      await adminReplyAction(form({ number: '42', body: '  Fixed now  ' }))

      expect(mockAddDevReply).toHaveBeenCalledWith(42, 'Fixed now')
      expect(mockRevalidatePath).toHaveBeenCalledWith('/admin/feedback/42')
    })
  })

  describe('adminCloseAction', () => {
    it('does nothing without the admin cookie', async () => {
      mockIsFeedbackAdmin.mockResolvedValue(false)

      await adminCloseAction(form({ number: '42', withNote: '0' }))

      expect(mockCloseThread).not.toHaveBeenCalled()
    })

    it('closes without a reply', async () => {
      await adminCloseAction(form({ number: '42', withNote: '0' }))

      expect(mockAddDevReply).not.toHaveBeenCalled()
      expect(mockCloseThread).toHaveBeenCalledWith(42)
      expect(mockRevalidatePath).toHaveBeenCalledWith('/admin/feedback/42')
    })

    it('posts the stock thanks before closing', async () => {
      await adminCloseAction(form({ number: '42', withNote: '1' }))

      expect(mockAddDevReply).toHaveBeenCalledWith(42, 'Thanks, noted.')
      expect(mockCloseThread).toHaveBeenCalledWith(42)
    })
  })
})
