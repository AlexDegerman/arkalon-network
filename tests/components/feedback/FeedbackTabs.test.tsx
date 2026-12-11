import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor, act } from '@testing-library/react'

const { mockGetFeedbackUnreadAction } = vi.hoisted(() => ({
  mockGetFeedbackUnreadAction: vi.fn()
}))

vi.mock('@/app/actions/myFeedback', () => ({
  getFeedbackUnreadAction: mockGetFeedbackUnreadAction
}))

import { FeedbackTabs } from '@/components/feedback/FeedbackTabs'
import { notifyFeedbackRead } from '@/components/feedback/useFeedbackUnread'

describe('FeedbackTabs', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockGetFeedbackUnreadAction.mockResolvedValue(0)
  })

  it('marks the active tab and links both tabs', async () => {
    render(<FeedbackTabs active="mine" />)

    const mine = screen.getByRole('link', { name: 'My feedback' })
    expect(mine).toHaveAttribute('aria-current', 'page')
    expect(mine).toHaveAttribute('href', '/feedback/mine')
    expect(screen.getByRole('link', { name: 'Send' })).not.toHaveAttribute(
      'aria-current'
    )
    await waitFor(() => {
      expect(mockGetFeedbackUnreadAction).toHaveBeenCalledTimes(1)
    })
  })

  it('shows no badge without new replies', async () => {
    render(<FeedbackTabs active="send" />)

    await waitFor(() => {
      expect(mockGetFeedbackUnreadAction).toHaveBeenCalled()
    })
    expect(screen.queryByLabelText(/new replies/)).not.toBeInTheDocument()
  })

  it('shows the unread count on My feedback', async () => {
    mockGetFeedbackUnreadAction.mockResolvedValue(3)

    render(<FeedbackTabs active="send" />)

    expect(await screen.findByLabelText('3 new replies')).toHaveTextContent('3')
  })

  it('caps the badge at 9+', async () => {
    mockGetFeedbackUnreadAction.mockResolvedValue(15)

    render(<FeedbackTabs active="send" />)

    expect(await screen.findByLabelText('15 new replies')).toHaveTextContent(
      '9+'
    )
  })

  it('refreshes the count after a thread is read', async () => {
    mockGetFeedbackUnreadAction.mockResolvedValueOnce(2).mockResolvedValue(0)

    render(<FeedbackTabs active="mine" />)
    await screen.findByLabelText('2 new replies')

    act(() => {
      notifyFeedbackRead()
    })

    await waitFor(() => {
      expect(screen.queryByLabelText(/new replies/)).not.toBeInTheDocument()
    })
    expect(mockGetFeedbackUnreadAction).toHaveBeenCalledTimes(2)
  })

  it('refreshes the count when the tab becomes visible', async () => {
    render(<FeedbackTabs active="send" />)
    await waitFor(() => {
      expect(mockGetFeedbackUnreadAction).toHaveBeenCalledTimes(1)
    })

    act(() => {
      document.dispatchEvent(new Event('visibilitychange'))
    })

    await waitFor(() => {
      expect(mockGetFeedbackUnreadAction).toHaveBeenCalledTimes(2)
    })
  })
})
