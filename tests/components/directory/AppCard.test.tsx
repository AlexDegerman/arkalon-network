import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { AppCard } from '@/components/directory/AppCard'
import { ArkalonApp } from '@/types/registry'

vi.mock('@/components/directory/StatusBadge', () => ({
  StatusBadge: ({ status }: any) => (
    <span data-testid="status-badge">{status}</span>
  )
}))

vi.mock('@/components/directory/PreviewMedia', () => ({
  PreviewMedia: ({ appName }: any) => (
    <div data-testid="preview-media">{appName}</div>
  )
}))

vi.mock('@/components/directory/CtaButton', () => ({
  CtaButton: ({ label, route }: any) => (
    <a data-testid="cta-button" href={route}>
      {label}
    </a>
  )
}))

vi.mock('@/components/directory/HypeSelector', () => ({
  HypeSelector: ({ appSlug }: any) => (
    <div data-testid="hype-selector">{appSlug}</div>
  )
}))

const mockApp: ArkalonApp = {
  slug: 'rps',
  name: 'RPS League',
  shortDescription: 'Live-service Rock Paper Scissors predicting platform.',
  extendedDescription: 'Extended description here.',
  status: 'online',
  categories: ['prediction', 'competitive'],
  previewMediaUrl: '/video.mp4',
  fullVideoUrl: '/full.mp4',
  route: 'https://rpsleague.fi',
  ctaLabel: 'PLAY HERE',
  public: true
}

describe('AppCard', () => {
  it('renders app name, short description, status badge, CTA, and hype selector', () => {
    render(<AppCard app={mockApp} />)
    expect(screen.getByText('RPS LEAGUE')).toBeInTheDocument()
    expect(
      screen.getByText('Live-service Rock Paper Scissors predicting platform.')
    ).toBeInTheDocument()
    expect(screen.getByTestId('status-badge')).toHaveTextContent('online')
    expect(screen.getByTestId('cta-button')).toHaveAttribute(
      'href',
      'https://rpsleague.fi'
    )
    expect(screen.getByTestId('cta-button')).toHaveTextContent('PLAY HERE')
    expect(screen.getByTestId('hype-selector')).toHaveTextContent('rps')
  })

  it('applies title style class based on app slug', () => {
    render(<AppCard app={mockApp} />)
    const title = screen.getByText('RPS LEAGUE')
    expect(title).toHaveClass('title-rps')
  })

  it('renders MOST POPULAR badge and extended description when featured', () => {
    render(<AppCard app={mockApp} featured />)
    expect(screen.getByText('MOST POPULAR')).toBeInTheDocument()
    expect(screen.getByText('Extended description here.')).toBeInTheDocument()
  })

  it('renders IN DEVELOPMENT ribbon for development status', () => {
    const devApp: ArkalonApp = {
      ...mockApp,
      status: 'development',
      previewMediaUrl: undefined,
      fullVideoUrl: undefined
    }
    render(<AppCard app={devApp} />)
    expect(screen.getByText('IN DEVELOPMENT')).toBeInTheDocument()
  })

  it('renders COMING SOON fallback banner when media is missing', () => {
    const comingSoonApp: ArkalonApp = {
      ...mockApp,
      status: 'coming_soon',
      previewMediaUrl: undefined,
      fullVideoUrl: undefined
    }
    render(<AppCard app={comingSoonApp} />)
    expect(screen.getByText('COMING SOON')).toBeInTheDocument()
  })

  it('opens and closes trailer modal when WATCH FULL button is clicked', () => {
    render(<AppCard app={mockApp} />)
    fireEvent.click(screen.getByRole('button', { name: /watch full/i }))
    expect(
      screen.getByRole('dialog', { name: 'RPS League full video' })
    ).toBeInTheDocument()
    expect(screen.getByTestId('preview-media')).toHaveTextContent('RPS League')

    fireEvent.click(screen.getByRole('button', { name: 'Close video' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('opens trailer modal when preview media area is clicked', () => {
    render(<AppCard app={mockApp} />)
    fireEvent.click(screen.getByLabelText('RPS League preview'))
    expect(
      screen.getByRole('dialog', { name: 'RPS League full video' })
    ).toBeInTheDocument()
  })

  it('does not render WATCH FULL button when fullVideoUrl is omitted', () => {
    const noTrailerApp: ArkalonApp = {
      ...mockApp,
      fullVideoUrl: undefined
    }
    render(<AppCard app={noTrailerApp} />)
    expect(
      screen.queryByRole('button', { name: /watch full/i })
    ).not.toBeInTheDocument()
  })

  it('renders the app logo before the title when logoUrl is set', () => {
    const { container } = render(
      <AppCard app={{ ...mockApp, logoUrl: '/app/rps.png' }} />
    )
    expect(
      container.querySelector('img[src="/app/rps.png"]')
    ).toBeInTheDocument()
  })

  it('renders no logo when logoUrl is omitted', () => {
    const { container } = render(<AppCard app={mockApp} />)
    expect(container.querySelector('img[src^="/app/"]')).not.toBeInTheDocument()
  })
})