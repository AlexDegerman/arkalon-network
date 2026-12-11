import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'

const { mockUseFriendsSummary, mockUseFeedbackUnread } = vi.hoisted(() => ({
  mockUseFriendsSummary: vi.fn(),
  mockUseFeedbackUnread: vi.fn()
}))

vi.mock('@alexdegerman/arkalonfriends', () => ({
  useFriendsSummary: mockUseFriendsSummary
}))

vi.mock('@/app/actions/friends', () => ({
  getSummary: vi.fn()
}))

vi.mock('@/components/feedback/useFeedbackUnread', () => ({
  useFeedbackUnread: mockUseFeedbackUnread
}))

import { DirectoryNav } from '@/components/directory/DirectoryNav'

describe('DirectoryNav', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockUseFeedbackUnread.mockReturnValue(0)
  })

  it('renders no badge when total is 0', () => {
    mockUseFriendsSummary.mockReturnValue({
      total: 0,
      incomingRequests: 0,
      unreadMessages: 0
    })

    render(<DirectoryNav />)

    expect(screen.queryByLabelText(/friend requests/)).not.toBeInTheDocument()
  })

  it('renders badge count and accessible label for requests and unread messages', () => {
    mockUseFriendsSummary.mockReturnValue({
      total: 3,
      incomingRequests: 1,
      unreadMessages: 2
    })

    render(<DirectoryNav />)

    const badges = screen.getAllByLabelText(
      '1 friend requests, 2 unread messages'
    )
    expect(badges.length).toBeGreaterThan(0)
    expect(badges[0]).toHaveTextContent('3')
  })

  it('renders 9+ when total is 10 or more', () => {
    mockUseFriendsSummary.mockReturnValue({
      total: 10,
      incomingRequests: 4,
      unreadMessages: 6
    })

    render(<DirectoryNav />)

    const badges = screen.getAllByLabelText(
      '4 friend requests, 6 unread messages'
    )
    expect(badges[0]).toHaveTextContent('9+')
  })

  it('renders no feedback badge when there are no new replies', () => {
    mockUseFriendsSummary.mockReturnValue({
      total: 0,
      incomingRequests: 0,
      unreadMessages: 0
    })

    render(<DirectoryNav />)

    expect(
      screen.queryByLabelText(/new feedback replies/)
    ).not.toBeInTheDocument()
  })

  it('renders the feedback reply badge with an accessible label', () => {
    mockUseFriendsSummary.mockReturnValue({
      total: 0,
      incomingRequests: 0,
      unreadMessages: 0
    })
    mockUseFeedbackUnread.mockReturnValue(2)

    render(<DirectoryNav />)

    const badges = screen.getAllByLabelText('2 new feedback replies')
    expect(badges.length).toBeGreaterThan(0)
    expect(badges[0]).toHaveTextContent('2')
  })

  it('caps the feedback reply badge at 9+', () => {
    mockUseFriendsSummary.mockReturnValue({
      total: 0,
      incomingRequests: 0,
      unreadMessages: 0
    })
    mockUseFeedbackUnread.mockReturnValue(12)

    render(<DirectoryNav />)

    expect(
      screen.getAllByLabelText('12 new feedback replies')[0]
    ).toHaveTextContent('9+')
  })
})
