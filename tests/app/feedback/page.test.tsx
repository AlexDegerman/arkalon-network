import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import FeedbackPage from '@/app/(main)/feedback/page'

const mockSubmitFeedbackAction = vi.fn()

vi.mock('@/app/actions/submitFeedback', () => ({
  submitFeedbackAction: (...args: any[]) => mockSubmitFeedbackAction(...args)
}))

const mockValidateSessionAction = vi.fn()
vi.mock('@/app/actions/validateSession', () => ({
  validateSessionAction: (...args: any[]) => mockValidateSessionAction(...args)
}))

vi.mock('@/app/actions/myFeedback', () => ({
  getFeedbackUnreadAction: vi.fn().mockResolvedValue(0)
}))

describe('FeedbackPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    sessionStorage.clear()
    mockSubmitFeedbackAction.mockResolvedValue({
      status: 'success',
      number: 42
    })
    mockValidateSessionAction.mockResolvedValue({
      valid: true,
      coreId: '123e4567-e89b-12d3-a456-426614174000',
      shortId: 'Hqo7qUSe38',
      nickname: 'SwiftCrimsonHawk',
      recoveryCode: 'TEST-CODE-1234'
    })
  })

  it('renders the feedback form heading', () => {
    render(<FeedbackPage />)
    expect(screen.getByText('FEEDBACK')).toBeInTheDocument()
  })

  it('renders all form fields: app, category, and message, with no email field', () => {
    render(<FeedbackPage />)
    expect(screen.getByText('App')).toBeInTheDocument()
    expect(screen.getByText('Category')).toBeInTheDocument()
    expect(screen.getByText('Message')).toBeInTheDocument()
    expect(screen.queryByText(/email/i)).not.toBeInTheDocument()
    expect(
      screen.queryByPlaceholderText('your@email.com')
    ).not.toBeInTheDocument()
  })

  it('renders the Send and My feedback tabs with Send active', () => {
    render(<FeedbackPage />)
    expect(screen.getByRole('link', { name: 'Send' })).toHaveAttribute(
      'aria-current',
      'page'
    )
    expect(screen.getByRole('link', { name: 'My feedback' })).toHaveAttribute(
      'href',
      '/feedback/mine'
    )
  })

  it('defaults to "any" app slug', () => {
    render(<FeedbackPage />)
    const selects = screen.getAllByRole('combobox')
    expect(selects[0]).toHaveValue('any')
  })

  it('shows AI Arkalon category when app is "any"', () => {
    render(<FeedbackPage />)
    expect(
      screen.getByRole('button', { name: /ai arkalon/i })
    ).toBeInTheDocument()
  })

  it('hides AI Arkalon category when a specific app is selected', () => {
    render(<FeedbackPage />)
    const appSelect = screen.getAllByRole('combobox')[0]
    fireEvent.change(appSelect, { target: { value: 'rps' } })
    expect(
      screen.queryByRole('button', { name: /ai arkalon/i })
    ).not.toBeInTheDocument()
  })

  it('resets category to first available when app changes', () => {
    render(<FeedbackPage />)
    const appSelect = screen.getAllByRole('combobox')[0]

    // Change app to 'rps'
    fireEvent.change(appSelect, { target: { value: 'rps' } })

    // The first category for 'rps' is 'general'
    // Verify the "General Feedback" button is now active (has accent background)
    const generalButton = screen.getByRole('button', {
      name: /general feedback/i
    })
    expect(generalButton).toHaveStyle({
      backgroundColor: 'var(--accent-network)'
    })
  })

  it('shows base placeholder for "any" app', () => {
    render(<FeedbackPage />)
    expect(screen.getByLabelText('Message')).toHaveAttribute(
      'placeholder',
      'Share your thoughts or general feedback...'
    )
  })

  it('appends app name to placeholder for specific apps', () => {
    render(<FeedbackPage />)
    const appSelect = screen.getAllByRole('combobox')[0]
    fireEvent.change(appSelect, { target: { value: 'rps' } })
    expect(
      screen.getByLabelText('Message').getAttribute('placeholder')
    ).toMatch(/for RPS League/i)
  })

  it('updates placeholder when category changes', () => {
    render(<FeedbackPage />)
    // Categories are buttons, so we click the "Bug Report" button
    const bugButton = screen.getByRole('button', { name: /bug report/i })
    fireEvent.click(bugButton)
    expect(screen.getByLabelText('Message')).toHaveAttribute(
      'placeholder',
      'Describe the issue, steps to reproduce, and expected behavior...'
    )
  })

  it('calls submitFeedbackAction on form submission', async () => {
    render(<FeedbackPage />)
    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'Test feedback message' }
    })

    const submitButton = screen.getByRole('button', {
      name: /transmit feedback/i
    })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(mockSubmitFeedbackAction).toHaveBeenCalledTimes(1)
    })
  })

  it('disables submit button while submission is pending', async () => {
    mockSubmitFeedbackAction.mockImplementation(
      () => new Promise(() => {}) // never resolves
    )

    render(<FeedbackPage />)

    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'Test message' }
    })

    const submitButton = screen.getByRole('button', {
      name: /transmit feedback/i
    })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(submitButton).toBeDisabled()
    })
  })

  it('shows success state after successful submission', async () => {
    render(<FeedbackPage />)
    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'Test message' }
    })

    const submitButton = screen.getByRole('button', {
      name: /transmit feedback/i
    })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/transmission received/i)).toBeInTheDocument()
    })
  })

  it('shows error state when submission fails', async () => {
    mockSubmitFeedbackAction.mockResolvedValue({
      status: 'error',
      message: 'Failed to submit'
    })

    render(<FeedbackPage />)

    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'Test message' }
    })

    const submitButton = screen.getByRole('button', {
      name: /transmit feedback/i
    })
    fireEvent.click(submitButton)

    await waitFor(() => {
      expect(screen.getByText(/Failed to submit/i)).toBeInTheDocument()
    })
  })

  it('shows the anonymous identity strip with the session nickname', async () => {
    render(<FeedbackPage />)
    expect(await screen.findByText('SwiftCrimsonHawk')).toBeInTheDocument()
    expect(screen.getByText('Anonymous transmission')).toBeInTheDocument()
  })

  it('falls back to Anonymous when no session exists', async () => {
    mockValidateSessionAction.mockResolvedValue({ valid: false })
    render(<FeedbackPage />)
    expect(await screen.findByText('Anonymous')).toBeInTheDocument()
  })

  it('offers the Account Deletion category only to signed-in players', async () => {
    render(<FeedbackPage />)
    expect(
      await screen.findByRole('button', { name: /account deletion/i })
    ).toBeInTheDocument()
  })

  it('hides the Account Deletion category without a session', async () => {
    mockValidateSessionAction.mockResolvedValue({ valid: false })
    render(<FeedbackPage />)
    await screen.findByText('Anonymous')
    expect(
      screen.queryByRole('button', { name: /account deletion/i })
    ).not.toBeInTheDocument()
  })

  it('hides the Account Deletion category for a specific app', async () => {
    render(<FeedbackPage />)
    await screen.findByRole('button', { name: /account deletion/i })
    fireEvent.change(screen.getAllByRole('combobox')[0], {
      target: { value: 'rps' }
    })
    expect(
      screen.queryByRole('button', { name: /account deletion/i })
    ).not.toBeInTheDocument()
  })

  it('sends no email field with the submission', async () => {
    render(<FeedbackPage />)
    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'Test message' }
    })
    fireEvent.click(screen.getByRole('button', { name: /transmit feedback/i }))
    await waitFor(() => {
      expect(mockSubmitFeedbackAction).toHaveBeenCalledTimes(1)
    })
    const sent = mockSubmitFeedbackAction.mock.calls[0][0] as FormData
    expect(sent.has('email')).toBe(false)
  })

  it('links to the new thread after a signed-in submission', async () => {
    render(<FeedbackPage />)
    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'Test message' }
    })
    fireEvent.click(screen.getByRole('button', { name: /transmit feedback/i }))
    const link = await screen.findByRole('link', { name: /view my feedback/i })
    expect(link).toHaveAttribute('href', '/feedback/mine/42')
    expect(screen.getByText(/shows up under My feedback/i)).toBeInTheDocument()
  })

  it('shows no thread link when the submission had no thread', async () => {
    mockSubmitFeedbackAction.mockResolvedValue({
      status: 'success',
      number: null
    })
    render(<FeedbackPage />)
    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'Test message' }
    })
    fireEvent.click(screen.getByRole('button', { name: /transmit feedback/i }))
    await screen.findByText(/transmission received/i)
    expect(
      screen.queryByRole('link', { name: /view my feedback/i })
    ).not.toBeInTheDocument()
  })

  it('inserts a quick starter into the message box', () => {
    render(<FeedbackPage />)
    fireEvent.click(screen.getByRole('button', { name: 'I really like' }))
    expect(screen.getByLabelText('Message')).toHaveValue('I really like ')
  })

  it('shows a send-another action after success that returns to the form', async () => {
    render(<FeedbackPage />)
    fireEvent.change(screen.getByLabelText('Message'), {
      target: { value: 'Great hub' }
    })
    fireEvent.click(screen.getByRole('button', { name: /transmit feedback/i }))
    await waitFor(() => {
      expect(screen.getByText(/transmission received/i)).toBeInTheDocument()
    })
    fireEvent.click(screen.getByRole('button', { name: /send another/i }))
    expect(screen.getByLabelText('Message')).toBeInTheDocument()
  })

  it('routes an AI report to Arkalon Network and attaches the transcript', async () => {
    sessionStorage.setItem(
      'arkalon_ai_report',
      JSON.stringify({
        query: 'How do probes work?',
        response: 'Probes cost RP to run.'
      })
    )
    render(<FeedbackPage />)
    await waitFor(() => {
      expect(screen.getByText('Arkalon transcript')).toBeInTheDocument()
    })
    expect(screen.getByText(/How do probes work\?/)).toBeInTheDocument()
    expect(screen.getByText(/Probes cost RP to run\./)).toBeInTheDocument()
    expect(screen.getAllByRole('combobox')[0]).toHaveValue('network')
    expect(screen.getByLabelText('Message')).toHaveValue('')
    expect(sessionStorage.getItem('arkalon_ai_report')).toBeNull()
  })

  it('deselects an AI report reason when tapped again', async () => {
    sessionStorage.setItem(
      'arkalon_ai_report',
      JSON.stringify({ query: 'What is in development?', response: 'Nothing.' })
    )
    render(<FeedbackPage />)
    const chip = await screen.findByRole('button', { name: /unfair refusal/i })
    expect(chip).toHaveAttribute('aria-pressed', 'false')
    fireEvent.click(chip)
    expect(chip).toHaveAttribute('aria-pressed', 'true')
    fireEvent.click(chip)
    expect(chip).toHaveAttribute('aria-pressed', 'false')
  })

  it('sends each selected reason once with the transcript appended', async () => {
    sessionStorage.setItem(
      'arkalon_ai_report',
      JSON.stringify({
        query: 'What is in development?',
        response: 'Nothing is in development.'
      })
    )
    render(<FeedbackPage />)
    const chip = await screen.findByRole('button', { name: /wrong numbers/i })
    fireEvent.click(chip)
    fireEvent.click(chip)
    fireEvent.click(chip)
    fireEvent.click(screen.getByRole('button', { name: /missing feature/i }))
    fireEvent.click(screen.getByRole('button', { name: /transmit feedback/i }))
    await waitFor(() => {
      expect(mockSubmitFeedbackAction).toHaveBeenCalledTimes(1)
    })
    const sent = mockSubmitFeedbackAction.mock.calls[0][0] as FormData
    const body = sent.get('message') as string
    expect(body.match(/The numbers or costs do not match\./g)).toHaveLength(1)
    expect(body).toContain('It described something that does not exist.')
    expect(body).toContain('--- Arkalon transcript ---')
    expect(body).toContain('What is in development?')
    expect(sent.get('appSlug')).toBe('network')
  })

  it('keeps quick starters app-agnostic when a specific app is selected', () => {
    render(<FeedbackPage />)
    fireEvent.change(screen.getAllByRole('combobox')[0], {
      target: { value: 'rps' }
    })
    fireEvent.click(screen.getByRole('button', { name: 'I wish' }))
    const el = screen.getByLabelText('Message') as HTMLTextAreaElement
    expect(el.value).toBe('I wish: ')
    expect(el.value.toLowerCase()).not.toContain('network')
  })

  it('inserts an open difficulty prompt without a forced choice', () => {
    render(<FeedbackPage />)
    fireEvent.change(screen.getAllByRole('combobox')[0], {
      target: { value: 'rps' }
    })
    fireEvent.click(screen.getByRole('button', { name: /gameplay & balance/i }))
    fireEvent.click(screen.getByRole('button', { name: 'Difficulty' }))
    expect(screen.getByLabelText('Message')).toHaveValue(
      'The difficulty felt: '
    )
  })
})
