import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { HypeSelector } from '@/components/directory/HypeSelector'
import { submitAppInterestAction } from '@/app/actions/submitAppInterest'

vi.mock('@/app/actions/submitAppInterest', () => ({
  submitAppInterestAction: vi.fn()
}))

const mockAppSlug = 'rps'

describe('HypeSelector', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    vi.mocked(submitAppInterestAction).mockResolvedValue({
      status: 'success'
    } as any)
  })

  it('renders a placeholder while votes are loading', () => {
    const { container } = render(<HypeSelector appSlug={mockAppSlug} />)

    expect(screen.queryByText('HYPED')).not.toBeInTheDocument()
    expect(container.querySelector('[aria-hidden="true"]')).toBeInTheDocument()
  })

  it('renders both vote buttons once the vote is loaded', () => {
    render(<HypeSelector appSlug={mockAppSlug} initialVote={null} />)

    expect(screen.getByText('HYPED')).toBeInTheDocument()
    expect(screen.getByText('NOT INTERESTED')).toBeInTheDocument()
  })

  it('shows the loaded not_interested vote as pressed', () => {
    render(<HypeSelector appSlug={mockAppSlug} initialVote="not_interested" />)

    expect(screen.getByTitle('Not interested')).toHaveAttribute(
      'aria-pressed',
      'true'
    )
  })

  it('submits hyped vote when HYPED button is clicked', async () => {
    render(<HypeSelector appSlug={mockAppSlug} initialVote={null} />)

    fireEvent.click(screen.getByText('HYPED'))

    await waitFor(() => {
      expect(submitAppInterestAction).toHaveBeenCalledWith(mockAppSlug, 'hyped')
    })
  })

  it('submits not_interested vote when NOT INTERESTED button is clicked', async () => {
    render(<HypeSelector appSlug={mockAppSlug} initialVote={null} />)

    fireEvent.click(screen.getByTitle('Not interested'))

    await waitFor(() => {
      expect(submitAppInterestAction).toHaveBeenCalledWith(
        mockAppSlug,
        'not_interested'
      )
    })
  })

  it('toggles off active vote when clicking the same button again', async () => {
    render(<HypeSelector appSlug={mockAppSlug} initialVote="hyped" />)

    fireEvent.click(screen.getByText('HYPED'))

    await waitFor(() => {
      expect(submitAppInterestAction).toHaveBeenCalledWith(mockAppSlug, null)
    })
  })

  it('disables buttons during pending submission', async () => {
    vi.mocked(submitAppInterestAction).mockReturnValue(
      new Promise(() => {}) as any
    )
    render(<HypeSelector appSlug={mockAppSlug} initialVote={null} />)

    fireEvent.click(screen.getByText('HYPED'))

    await waitFor(() => {
      expect(screen.getByText('HYPED').closest('button')).toBeDisabled()
      expect(screen.getByTitle('Not interested')).toBeDisabled()
    })
  })

  it('reverts optimistic update when submission fails', async () => {
    vi.mocked(submitAppInterestAction).mockResolvedValue({
      status: 'error'
    } as any)
    render(<HypeSelector appSlug={mockAppSlug} initialVote={null} />)

    const notInterested = screen.getByTitle('Not interested')
    fireEvent.click(notInterested)

    await waitFor(() => {
      expect(submitAppInterestAction).toHaveBeenCalled()
      expect(notInterested).toHaveAttribute('aria-pressed', 'false')
    })
  })
})
