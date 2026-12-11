import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { AppDirectory } from '@/components/directory/AppDirectory'

vi.mock('@/components/directory/AppCard', () => ({
  AppCard: ({ app, featured }: any) => (
    <div data-testid={`app-card-${app.slug}`} data-featured={!!featured}>
      {app.name}
    </div>
  )
}))

vi.mock('@/app/actions/myFeedback', () => ({
  getFeedbackUnreadAction: vi.fn().mockResolvedValue(0)
}))

describe('AppDirectory', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders public apps from the registry', () => {
    render(<AppDirectory />)
    expect(screen.getByTestId('app-card-rps')).toBeInTheDocument()
    expect(screen.getByTestId('app-card-daily')).toBeInTheDocument()
    expect(screen.getByTestId('app-card-labs')).toBeInTheDocument()
  })

  it('renders Arkalon Labs as featured and remaining apps in the directory grid', () => {
    render(<AppDirectory />)
    const featuredRegion = screen.getByRole('region', {
      name: 'Featured game'
    })
    const directoryRegion = screen.getByRole('region', {
      name: 'Application directory'
    })
    const labsCard = screen.getByTestId('app-card-labs')
    const rpsCard = screen.getByTestId('app-card-rps')

    expect(featuredRegion).toContainElement(labsCard)
    expect(labsCard).toHaveAttribute('data-featured', 'true')
    expect(directoryRegion).toContainElement(rpsCard)
    expect(rpsCard).toHaveAttribute('data-featured', 'false')
    expect(directoryRegion).not.toContainElement(labsCard)
  })

  it('renders directory navigation links', () => {
    render(<AppDirectory />)
    expect(screen.getByRole('link', { name: 'NEWS' })).toHaveAttribute(
      'href',
      '/news'
    )
    expect(screen.getByRole('link', { name: 'ASK AI' })).toHaveAttribute(
      'href',
      '/ai'
    )
    expect(screen.getByRole('link', { name: 'FEEDBACK' })).toHaveAttribute(
      'href',
      '/feedback'
    )
  })

  it('renders ecosystem stats summary', () => {
    render(<AppDirectory />)
    expect(screen.getByText('GAMES')).toBeInTheDocument()
    expect(screen.getByText('ONLINE')).toBeInTheDocument()
    expect(screen.getByText('IN DEV')).toBeInTheDocument()
    expect(screen.getByText('COMING')).toBeInTheDocument()
  })
})