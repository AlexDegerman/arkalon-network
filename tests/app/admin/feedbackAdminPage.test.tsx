import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import type { FeedbackThread } from '@/types/feedback'

const { mockIsFeedbackAdmin, mockGetThread, mockNotFound } = vi.hoisted(() => ({
  mockIsFeedbackAdmin: vi.fn(),
  mockGetThread: vi.fn(),
  mockNotFound: vi.fn(() => {
    throw new Error('NOT_FOUND')
  })
}))

vi.mock('next/navigation', () => ({
  notFound: mockNotFound
}))

vi.mock('@/lib/feedbackAdmin', () => ({
  isFeedbackAdmin: mockIsFeedbackAdmin
}))

vi.mock('@/lib/feedback', () => ({
  getThread: mockGetThread
}))

vi.mock('@/app/actions/feedbackAdmin', () => ({
  adminCloseAction: vi.fn(),
  adminLoginAction: vi.fn(),
  adminReplyAction: vi.fn()
}))

import FeedbackAdminPage from '@/app/(main)/admin/feedback/[number]/page'

const thread: FeedbackThread = {
  number: 42,
  appSlug: 'rps',
  category: 'bug',
  status: 'received',
  hasScreenshot: false,
  nickname: 'SwiftCrimsonHawk',
  shortId: 'Hqo7qUSe38',
  createdAt: '2026-12-11T10:00:00.000Z',
  messages: [
    {
      id: '1',
      author: 'player',
      body: 'The arena froze',
      createdAt: '2026-12-11T10:00:00.000Z'
    }
  ]
}

async function renderPage(number: string, denied?: string) {
  const page = await FeedbackAdminPage({
    params: Promise.resolve({ number }),
    searchParams: Promise.resolve(denied ? { denied } : {})
  })
  render(page)
}

describe('FeedbackAdminPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockIsFeedbackAdmin.mockResolvedValue(true)
    mockGetThread.mockResolvedValue(thread)
  })

  it('rejects an invalid thread number', async () => {
    await expect(renderPage('abc')).rejects.toThrow('NOT_FOUND')
    expect(mockGetThread).not.toHaveBeenCalled()
  })

  it('shows the key form without reading the thread when signed out', async () => {
    mockIsFeedbackAdmin.mockResolvedValue(false)

    await renderPage('42', '1')

    expect(screen.getByLabelText('Admin key')).toBeInTheDocument()
    expect(screen.getByText('Wrong key.')).toBeInTheDocument()
    expect(mockGetThread).not.toHaveBeenCalled()
  })

  it('shows the thread with reply and close forms while open', async () => {
    await renderPage('42')

    expect(mockGetThread).toHaveBeenCalledWith(42)
    expect(screen.getByText('The arena froze')).toBeInTheDocument()
    expect(screen.getByLabelText('Reply')).toBeInTheDocument()
    expect(
      screen.getByRole('button', { name: 'Close with thanks' })
    ).toBeInTheDocument()
  })

  it('locks replies on a closed thread', async () => {
    mockGetThread.mockResolvedValue({ ...thread, status: 'closed' })

    await renderPage('42')

    expect(screen.getByText('Closed. Replies are locked.')).toBeInTheDocument()
    expect(screen.queryByLabelText('Reply')).not.toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'Close' })
    ).not.toBeInTheDocument()
  })

  it('returns not found for a missing thread', async () => {
    mockGetThread.mockResolvedValue(null)

    await expect(renderPage('42')).rejects.toThrow('NOT_FOUND')
  })
})
