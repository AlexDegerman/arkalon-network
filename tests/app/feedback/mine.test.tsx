import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import type { FeedbackThread } from '@/types/feedback'

const {
  mockGetMyFeedbackAction,
  mockGetMyThreadAction,
  mockSendFollowUpAction,
  mockCloseMyThreadAction
} = vi.hoisted(() => ({
  mockGetMyFeedbackAction: vi.fn(),
  mockGetMyThreadAction: vi.fn(),
  mockSendFollowUpAction: vi.fn(),
  mockCloseMyThreadAction: vi.fn()
}))

vi.mock('@/app/actions/myFeedback', () => ({
  getMyFeedbackAction: mockGetMyFeedbackAction,
  getMyThreadAction: mockGetMyThreadAction,
  sendFollowUpAction: mockSendFollowUpAction,
  closeMyThreadAction: mockCloseMyThreadAction,
  getFeedbackUnreadAction: vi.fn().mockResolvedValue(0)
}))

vi.mock('next/navigation', () => ({
  useParams: () => ({ number: '42' })
}))

import MyFeedbackPage from '@/app/(main)/feedback/mine/page'
import MyFeedbackThreadPage from '@/app/(main)/feedback/mine/[number]/page'

const thread: FeedbackThread = {
  number: 42,
  appSlug: 'rps',
  category: 'bug',
  status: 'replied',
  hasScreenshot: true,
  nickname: 'SwiftCrimsonHawk',
  shortId: 'Hqo7qUSe38',
  createdAt: '2026-12-11T10:00:00.000Z',
  messages: [
    {
      id: '1',
      author: 'player',
      body: 'The arena froze',
      createdAt: '2026-12-11T10:00:00.000Z'
    },
    {
      id: '2',
      author: 'dev',
      body: 'Try a reload, that was a known hiccup',
      createdAt: '2026-12-11T11:00:00.000Z'
    }
  ]
}

describe('My feedback list', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('shows an empty state with a link to send feedback', async () => {
    mockGetMyFeedbackAction.mockResolvedValue([])

    render(<MyFeedbackPage />)

    expect(await screen.findByText(/Nothing sent yet/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'SEND FEEDBACK' })).toHaveAttribute(
      'href',
      '/feedback'
    )
  })

  it('lists threads with status, app and a link to each thread', async () => {
    mockGetMyFeedbackAction.mockResolvedValue([
      {
        number: 42,
        appSlug: 'rps',
        category: 'bug',
        status: 'replied',
        preview: 'The arena froze',
        updatedAt: '2026-12-11T11:00:00.000Z',
        unread: true
      },
      {
        number: 7,
        appSlug: 'any',
        category: 'suggestion',
        status: 'received',
        preview: 'Dark mode please',
        updatedAt: '2026-12-10T11:00:00.000Z',
        unread: false
      }
    ])

    render(<MyFeedbackPage />)

    expect(await screen.findByText('The arena froze')).toBeInTheDocument()
    expect(screen.getByText('New reply')).toBeInTheDocument()
    expect(screen.getByText('Received')).toBeInTheDocument()
    expect(screen.getByText('RPS League')).toBeInTheDocument()
    expect(screen.getByText('The arena froze').closest('a')).toHaveAttribute(
      'href',
      '/feedback/mine/42'
    )
  })
})

describe('My feedback thread', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockGetMyThreadAction.mockResolvedValue(thread)
  })

  it('loads the thread from the route number and shows both sides', async () => {
    render(<MyFeedbackThreadPage />)

    expect(await screen.findByText('The arena froze')).toBeInTheDocument()
    expect(
      screen.getByText('Try a reload, that was a known hiccup')
    ).toBeInTheDocument()
    expect(screen.getByText('You')).toBeInTheDocument()
    expect(screen.getByText('Developer')).toBeInTheDocument()
    expect(screen.getByText('Screenshot attached')).toBeInTheDocument()
    expect(mockGetMyThreadAction).toHaveBeenCalledWith(42)
  })

  it('shows a not-found message for a missing thread', async () => {
    mockGetMyThreadAction.mockResolvedValue(null)

    render(<MyFeedbackThreadPage />)

    expect(
      await screen.findByText(/This feedback was not found/)
    ).toBeInTheDocument()
  })

  it('sends a follow-up, clears the box and reloads the thread', async () => {
    mockSendFollowUpAction.mockResolvedValue({ success: true })

    render(<MyFeedbackThreadPage />)
    const box = await screen.findByLabelText('Follow-up message')
    fireEvent.change(box, { target: { value: 'Reload worked' } })
    fireEvent.click(screen.getByRole('button', { name: 'SEND' }))

    await waitFor(() => {
      expect(mockSendFollowUpAction).toHaveBeenCalledWith(42, 'Reload worked')
    })
    await waitFor(() => {
      expect(box).toHaveValue('')
    })
    expect(mockGetMyThreadAction).toHaveBeenCalledTimes(2)
  })

  it('keeps the text and shows the error when sending fails', async () => {
    mockSendFollowUpAction.mockResolvedValue({
      success: false,
      error: 'Too much feedback in a short time. Try again later.'
    })

    render(<MyFeedbackThreadPage />)
    const box = await screen.findByLabelText('Follow-up message')
    fireEvent.change(box, { target: { value: 'Again' } })
    fireEvent.click(screen.getByRole('button', { name: 'SEND' }))

    expect(
      await screen.findByText(/Too much feedback in a short time/)
    ).toBeInTheDocument()
    expect(box).toHaveValue('Again')
  })

  it('closes an open thread', async () => {
    mockCloseMyThreadAction.mockResolvedValue({ success: true })

    render(<MyFeedbackThreadPage />)
    fireEvent.click(await screen.findByRole('button', { name: 'CLOSE' }))

    await waitFor(() => {
      expect(mockCloseMyThreadAction).toHaveBeenCalledWith(42)
    })
  })

  it('locks a closed thread and links to new feedback', async () => {
    mockGetMyThreadAction.mockResolvedValue({ ...thread, status: 'closed' })

    render(<MyFeedbackThreadPage />)

    expect(await screen.findByText(/This thread is closed/)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'SEND FEEDBACK' })).toHaveAttribute(
      'href',
      '/feedback'
    )
    expect(screen.queryByLabelText('Follow-up message')).not.toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'SEND' })
    ).not.toBeInTheDocument()
    expect(
      screen.queryByRole('button', { name: 'CLOSE' })
    ).not.toBeInTheDocument()
  })
})
