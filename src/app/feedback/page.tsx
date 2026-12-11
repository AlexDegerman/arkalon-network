'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Upload,
  X,
  Check,
  AlertCircle,
  ChevronDown,
  ShieldCheck,
  Sparkles,
  Mail
} from 'lucide-react'
import { submitFeedbackAction } from '@/app/actions/submitFeedback'
import { validateSessionAction } from '@/app/actions/validateSession'
import { PUBLIC_APPS } from '@/lib/registry/apps'
import { AudioControls } from '@/components/layout/AudioControls'

const APP_OPTIONS = [
  { slug: 'any', name: 'Any App' },
  { slug: 'network', name: 'Arkalon Network' },
  ...PUBLIC_APPS.map((a) => ({ slug: a.slug, name: a.name }))
]

function getCategories(slug: string) {
  if (slug === 'any' || slug === 'network') {
    return [
      { key: 'general', label: '💬 General Feedback' },
      { key: 'suggestion', label: '💡 Feature Request' },
      { key: 'bug', label: '🐛 Bug Report' },
      { key: 'ai', label: '🔮 AI Arkalon' }
    ]
  }
  if (slug === 'nexus') {
    return [
      { key: 'general', label: '💬 General Feedback' },
      { key: 'suggestion', label: '💡 Feature Request' },
      { key: 'bug', label: ' Bug Report' }
    ]
  }
  return [
    { key: 'general', label: '💬 General Feedback' },
    { key: 'suggestion', label: '💡 Feature Request' },
    { key: 'bug', label: '🐛 Bug Report' },
    { key: 'gameplay', label: '⚖️ Gameplay & Balance' },
    { key: 'visuals', label: '🎨 Visuals & Audio' }
  ]
}

function getPlaceholder(category: string, appSlug: string) {
  const base =
    {
      general: 'Share your thoughts or general feedback...',
      suggestion: 'Describe your feature request or suggestion...',
      bug: 'Describe the issue, steps to reproduce, and expected behavior...',
      ai: 'Ask Arkalon a question or provide feedback about Arkalon AI...',
      gameplay: 'Share feedback on mechanics, difficulty, or balance...',
      visuals: 'Feedback on graphics, UI, animations, or sound design...'
    }[category] || 'Describe your feedback...'

  if (appSlug === 'any') return base
  const appName = APP_OPTIONS.find((a) => a.slug === appSlug)?.name || appSlug
  return `${base} for ${appName}`
}

const STARTERS: Record<string, { label: string; text: string }[]> = {
  general: [
    { label: 'Something confused me', text: 'Something confused me: ' },
    { label: 'I really like', text: 'I really like ' },
    { label: 'I wish', text: 'I wish: ' }
  ],
  suggestion: [
    { label: 'It would be great if', text: 'It would be great if ' },
    { label: 'Please add', text: 'Please add ' },
    { label: 'Quality of life', text: 'A small quality-of-life improvement: ' }
  ],
  bug: [
    {
      label: 'Bug template',
      text: 'What happened:\n\nSteps to reproduce:\n1. \n\nExpected:'
    },
    { label: 'It breaks when', text: 'It breaks when I ' },
    { label: 'Used to work', text: 'This used to work, but now ' }
  ],
  ai: [
    { label: 'Bad answer', text: 'This answer seemed bad: ' },
    {
      label: 'Unfair refusal',
      text: 'Arkalon refused a reasonable question: '
    },
    { label: 'AI idea', text: 'An idea for the AI: ' }
  ],
  gameplay: [
    { label: 'Balance issue', text: 'This feels unbalanced: ' },
    { label: 'Difficulty', text: 'The difficulty felt: ' },
    { label: 'Confusing mechanic', text: 'A mechanic that confused me: ' }
  ],
  visuals: [
    { label: 'Visual polish', text: 'The visuals could improve: ' },
    { label: 'Audio issue', text: 'A sound or music issue: ' },
    { label: 'Animation idea', text: 'An animation or effect idea: ' }
  ]
}

const AI_REPORT_REASONS = [
  {
    key: 'contradicts',
    label: 'Contradicts the app',
    text: 'It contradicts what I see in the app.'
  },
  {
    key: 'ignored',
    label: 'Ignored my question',
    text: 'It did not answer what I asked.'
  },
  {
    key: 'refusal',
    label: 'Unfair refusal',
    text: 'It refused a reasonable question.'
  },
  {
    key: 'numbers',
    label: 'Wrong numbers',
    text: 'The numbers or costs do not match.'
  },
  {
    key: 'missing',
    label: 'Missing feature',
    text: 'It described something that does not exist.'
  }
] as const

type Status = 'idle' | 'submitting' | 'success' | 'error'

function FieldLabel({
  children,
  htmlFor,
  trailing
}: {
  children: React.ReactNode
  htmlFor?: string
  trailing?: React.ReactNode
}) {
  const className = 'text-[10px] font-black uppercase tracking-widest shrink-0'
  const style = { color: 'var(--text-label)' }
  return (
    <div className="flex items-center gap-2.5">
      {htmlFor ? (
        <label htmlFor={htmlFor} className={className} style={style}>
          {children}
        </label>
      ) : (
        <span className={className} style={style}>
          {children}
        </span>
      )}
      <span
        className="flex-1 h-px min-w-3"
        style={{
          background:
            'linear-gradient(to right, rgba(99, 102, 241, 0.28), transparent)'
        }}
        aria-hidden="true"
      />
      {trailing}
    </div>
  )
}

export default function FeedbackPage() {
  const [appSlug, setAppSlug] = useState('any')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [category, setCategory] = useState(getCategories('any')[0].key)
  const [screenshot, setScreenshot] = useState<File | null>(null)
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(
    null
  )
  const [status, setStatus] = useState<Status>('idle')
  const [errorMsg, setErrorMsg] = useState('')
  const [isDragging, setIsDragging] = useState(false)
  const [isBanned, setIsBanned] = useState(false)
  const [emailOpen, setEmailOpen] = useState(false)
  const [nickname, setNickname] = useState<string | null>(null)
  const [aiReport, setAiReport] = useState<{
    query: string
    response: string
  } | null>(null)
  const [aiReasons, setAiReasons] = useState<string[]>([])
  const [transcriptOpen, setTranscriptOpen] = useState(true)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const appSelectRef = useRef<HTMLSelectElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  const handleFile = useCallback((file: File) => {
    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp']
    if (!allowedTypes.includes(file.type)) {
      setErrorMsg('Images only (PNG, JPG, WEBP)')
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Max 5 MB')
      return
    }
    setErrorMsg('')
    setScreenshot(file)
    setScreenshotPreview(URL.createObjectURL(file))
  }, [])

  useEffect(() => {
    const handlePaste = (e: ClipboardEvent) => {
      const item = Array.from(e.clipboardData?.items ?? []).find((i) =>
        i.type.startsWith('image/')
      )
      if (item) {
        const file = item.getAsFile()
        if (file) handleFile(file)
      }
    }
    window.addEventListener('paste', handlePaste)
    return () => window.removeEventListener('paste', handlePaste)
  }, [handleFile])

  useEffect(() => {
    const currentPreview = screenshotPreview
    return () => {
      if (currentPreview) {
        URL.revokeObjectURL(currentPreview)
      }
    }
  }, [screenshotPreview])

  useEffect(() => {
    let cancelled = false
    validateSessionAction()
      .then((session) => {
        if (!cancelled) {
          setNickname(session.valid ? session.nickname : 'Anonymous')
        }
      })
      .catch(() => {
        if (!cancelled) setNickname('Anonymous')
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    const raw = sessionStorage.getItem('arkalon_ai_report')
    if (!raw) return
    sessionStorage.removeItem('arkalon_ai_report')
    try {
      const report = JSON.parse(raw) as { query?: string; response?: string }
      if (!report.query) return
      setAppSlug('network')
      setCategory('ai')
      setAiReport({
        query: report.query,
        response: report.response ?? ''
      })
    } catch {}
  }, [])

  const toggleEmail = () => {
    if (emailOpen) setEmail('')
    setEmailOpen(!emailOpen)
  }

  const applyStarter = (text: string) => {
    setMessage(text)
    messageRef.current?.focus()
  }

  const toggleAiReason = (key: string) => {
    setAiReasons((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    )
  }

  const buildMessage = () => {
    if (!aiReport) return message
    const lines: string[] = []
    if (aiReasons.length > 0) {
      lines.push('Why this answer seems bad:')
      for (const reason of AI_REPORT_REASONS) {
        if (aiReasons.includes(reason.key)) lines.push(`- ${reason.text}`)
      }
    }
    if (message.trim()) {
      if (lines.length > 0) lines.push('')
      lines.push(message.trim())
    }
    lines.push('', '--- Arkalon transcript ---', `Q: ${aiReport.query}`)
    if (aiReport.response) lines.push(`A: ${aiReport.response}`)
    return lines.join('\n')
  }

  const canSubmit = Boolean(message.trim()) || aiReasons.length > 0

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const removeScreenshot = () => {
    setScreenshot(null)
    setScreenshotPreview(null)
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const handleSubmit = async () => {
    if (!canSubmit) {
      setErrorMsg('Message is required')
      return
    }
    setErrorMsg('')
    setStatus('submitting')
    const formData = new FormData()
    formData.append('appSlug', appSlug)
    formData.append('category', category)
    formData.append('email', email)
    formData.append('message', buildMessage())
    if (screenshot) formData.append('screenshot', screenshot)
    const result = await submitFeedbackAction(formData)
    if (result.status === 'success') {
      setStatus('success')
      setMessage('')
      setEmail('')
      setEmailOpen(false)
      setAiReport(null)
      setAiReasons([])
      setTranscriptOpen(true)
      removeScreenshot()
    } else if (result.status === 'banned') {
      setIsBanned(true)
      setStatus('idle')
    } else {
      setErrorMsg(result.message || 'Submission failed')
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <main className="mx-auto w-full max-w-2xl px-3 sm:px-4 pt-3 pb-6 sm:py-5 min-h-dvh flex flex-col items-center justify-center text-center">
        <div
          className="rounded-xl border p-8 flex flex-col items-center gap-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--status-online)'
          }}
        >
          <div
            className="p-3 rounded-full"
            style={{ backgroundColor: 'rgba(34, 197, 94, 0.1)' }}
          >
            <Check size={32} style={{ color: 'var(--status-online)' }} />
          </div>
          <h2
            className="text-lg font-black tracking-wider"
            style={{ color: 'var(--text-primary)' }}
          >
            TRANSMISSION RECEIVED
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Logged as{' '}
            <span
              className="font-bold"
              style={{
                color: 'var(--accent-network)',
                fontFamily: "var(--font-jetbrains-mono), monospace"
              }}
            >
              {nickname ?? 'Anonymous'}
            </span>{' '}
            and delivered straight to the developer. Thank you for shaping the
            network.
          </p>
          <div className="mt-2 flex flex-col sm:flex-row items-center gap-2">
            <button
              type="button"
              onClick={() => setStatus('idle')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold tracking-wider transition-colors duration-150 cursor-pointer"
              style={{
                backgroundColor: 'var(--accent-network)',
                color: '#ffffff'
              }}
            >
              SEND ANOTHER
            </button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold tracking-wider transition-colors duration-150 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-default)',
                color: 'var(--text-secondary)'
              }}
            >
              <ArrowLeft size={13} />
              <span>RETURN TO HUB</span>
            </Link>
          </div>
        </div>
      </main>
    )
  }
  if (isBanned) {
    return (
      <main className="mx-auto w-full max-w-2xl px-3 sm:px-4 pt-3 pb-6 sm:py-5 min-h-dvh flex flex-col items-center justify-center text-center">
        <div
          className="rounded-xl border p-8 flex flex-col items-center gap-4"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--status-maintenance)'
          }}
        >
          <div
            className="p-3 rounded-full"
            style={{ backgroundColor: 'rgba(239, 68, 68, 0.1)' }}
          >
            <AlertCircle
              size={32}
              style={{ color: 'var(--status-maintenance)' }}
            />
          </div>
          <h2
            className="text-lg font-black tracking-wider"
            style={{ color: 'var(--text-primary)' }}
          >
            TRANSMISSION BLOCKED
          </h2>
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Your identity has been restricted from submitting feedback.
          </p>
          <Link
            href="/"
            className="mt-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-md text-xs font-semibold tracking-wider transition-colors duration-150 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-primary)',
              border: '1px solid var(--border-default)',
              color: 'var(--text-secondary)'
            }}
          >
            <ArrowLeft size={13} />
            <span>RETURN TO HUB</span>
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="mx-auto w-full max-w-2xl px-3 sm:px-4 pt-3 pb-6 sm:py-5 min-h-dvh flex flex-col">
      <div className="flex items-center justify-between gap-3 mb-5 shrink-0">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold tracking-wider transition-colors duration-150 hover:bg-bg-elevated cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-default)',
            color: 'var(--text-secondary)',
            fontFamily: 'var(--font-jetbrains-mono), monospace'
          }}
          aria-label="Back to Hub"
        >
          <ArrowLeft size={13} />
          <span>HUB</span>
        </Link>
        <div className="flex items-center gap-2">
          <h1
            className="text-sm sm:text-base font-black tracking-wider"
            style={{ color: 'var(--text-primary)' }}
          >
            FEEDBACK
          </h1>
        </div>
        <div className="w-14 shrink-0 flex justify-end">
          <AudioControls />
        </div>
      </div>

      <div className="flex flex-col gap-5 flex-1">
        <div
          className="flex items-start gap-3 rounded-lg border px-3.5 py-3"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)'
          }}
        >
          <div
            className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center"
            style={{
              backgroundColor: 'rgba(99, 102, 241, 0.12)',
              border: '1px solid var(--accent-network)'
            }}
          >
            <ShieldCheck size={15} style={{ color: 'var(--accent-network)' }} />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span
                className="text-[10px] font-black uppercase tracking-widest"
                style={{
                  color: 'var(--text-label)',
                  fontFamily: 'var(--font-jetbrains-mono), monospace'
                }}
              >
                Anonymous transmission
              </span>
              <span
                className="text-[11px] font-bold truncate"
                style={{
                  color: 'var(--accent-network)',
                  fontFamily: 'var(--font-jetbrains-mono), monospace'
                }}
              >
                {nickname ?? 'Linking identity...'}
              </span>
            </div>
            <p
              className="text-[11px] leading-relaxed mt-0.5"
              style={{ color: 'var(--text-secondary)' }}
            >
              Sent under your random Arkalon nickname, Short ID and approximate
              town. No real name is needed, and nothing is posted publicly.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <FieldLabel htmlFor="feedback-app">App</FieldLabel>
          <div className="relative">
            <select
              id="feedback-app"
              ref={appSelectRef}
              value={appSlug}
              onChange={(e) => {
                setAppSlug(e.target.value)
                setCategory(getCategories(e.target.value)[0].key)
              }}
              className="w-full appearance-none rounded-md px-3 py-2.5 text-sm font-bold tracking-wide transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 cursor-pointer"
              style={
                {
                  backgroundColor: 'var(--bg-primary)',
                  border: '1px solid var(--border-default)',
                  color: 'var(--text-primary)',
                  fontFamily: 'var(--font-jetbrains-mono), monospace',
                  '--tw-outline-color': 'var(--accent-network)'
                } as React.CSSProperties
              }
            >
              {APP_OPTIONS.map(({ slug, name }) => (
                <option key={slug} value={slug}>
                  {name}
                </option>
              ))}
            </select>
            <div
              className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3"
              style={{ color: 'var(--text-muted)' }}
            >
              <ChevronDown size={14} />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <FieldLabel>Category</FieldLabel>
          <div className="flex flex-wrap gap-1.5">
            {getCategories(appSlug).map(({ key, label }) => (
              <button
                key={key}
                type="button"
                onClick={() => setCategory(key)}
                className="px-3 py-1.5 rounded-md text-[11px] font-bold border transition-all cursor-pointer"
                style={{
                  backgroundColor:
                    category === key
                      ? 'var(--accent-network)'
                      : 'var(--bg-primary)',
                  borderColor:
                    category === key
                      ? 'var(--accent-network)'
                      : 'var(--border-default)',
                  color: category === key ? '#ffffff' : 'var(--text-secondary)'
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {aiReport && (
          <div
            className="rounded-lg border overflow-hidden"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-default)'
            }}
          >
            <button
              type="button"
              onClick={() => setTranscriptOpen((prev) => !prev)}
              aria-expanded={transcriptOpen}
              className="w-full flex items-center gap-2 px-3 py-2 text-left transition-colors cursor-pointer hover:bg-bg-elevated"
            >
              <Sparkles
                size={12}
                className="shrink-0"
                style={{ color: 'var(--accent-network)' }}
              />
              <span
                className="flex-1 min-w-0 text-[10px] font-black uppercase tracking-widest truncate"
                style={{ color: 'var(--text-label)' }}
              >
                Arkalon transcript
              </span>
              <span
                className="text-[9px] font-mono shrink-0"
                style={{ color: 'var(--status-online)' }}
              >
                Attached
              </span>
              <ChevronDown
                size={13}
                className="shrink-0 transition-transform duration-150"
                style={{
                  color: 'var(--text-muted)',
                  transform: transcriptOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                }}
              />
            </button>
            {transcriptOpen && (
              <div
                className="arkalon-scroll max-h-32 overflow-y-auto px-3 pt-2 pb-2.5 flex flex-col gap-1.5 border-t"
                style={{ borderColor: 'var(--border-default)' }}
              >
                <p
                  className="text-[11px] leading-relaxed"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span
                    className="font-bold"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Q:{' '}
                  </span>
                  {aiReport.query}
                </p>
                {aiReport.response && (
                  <p
                    className="text-[11px] leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <span
                      className="font-bold"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      A:{' '}
                    </span>
                    {aiReport.response}
                  </p>
                )}
              </div>
            )}
          </div>
        )}

        {aiReport && category === 'ai' && (
          <div className="flex flex-col gap-1.5">
            <FieldLabel>Pick what looked off</FieldLabel>
            <div className="flex flex-wrap gap-1.5">
              {AI_REPORT_REASONS.map((reason) => {
                const active = aiReasons.includes(reason.key)
                return (
                  <button
                    key={reason.key}
                    type="button"
                    onClick={() => toggleAiReason(reason.key)}
                    aria-pressed={active}
                    className="inline-flex items-center gap-1 px-2 py-1 rounded-full border text-[10px] font-semibold transition-all cursor-pointer"
                    style={{
                      backgroundColor: active
                        ? 'var(--accent-network)'
                        : 'var(--bg-surface)',
                      borderColor: active
                        ? 'var(--accent-network)'
                        : 'var(--border-default)',
                      color: active ? '#ffffff' : 'var(--text-secondary)'
                    }}
                  >
                    {active && <Check size={11} className="shrink-0" />}
                    <span>{reason.label}</span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        <div className="flex flex-col gap-1.5">
          <FieldLabel
            htmlFor="feedback-message"
            trailing={
              <span
                className="text-[9px] font-mono shrink-0"
                style={{ color: 'var(--text-muted)' }}
              >
                {message.length} / 2000
              </span>
            }
          >
            Message
          </FieldLabel>
          <textarea
            id="feedback-message"
            ref={messageRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={
              aiReport
                ? 'Add detail in your own words (optional)...'
                : getPlaceholder(category, appSlug)
            }
            rows={aiReport ? 3 : 4}
            maxLength={2000}
            className="arkalon-scroll w-full rounded-md px-3 py-2.5 text-sm tracking-wide transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 resize-none"
            style={
              {
                backgroundColor: 'var(--bg-primary)',
                border: '1px solid var(--border-default)',
                color: 'var(--text-primary)',
                fontFamily: 'var(--font-inter), system-ui, sans-serif',
                '--tw-outline-color': 'var(--accent-network)'
              } as React.CSSProperties
            }
          />
          {!aiReport && !message && (
            <div className="flex flex-wrap gap-1.5">
              {(STARTERS[category] ?? STARTERS.general).map((starter) => (
                <button
                  key={starter.label}
                  type="button"
                  onClick={() => applyStarter(starter.text)}
                  className="px-2 py-1 rounded-full border text-[10px] font-semibold transition-colors cursor-pointer hover:border-(--accent-network) hover:text-white"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-default)',
                    color: 'var(--text-secondary)'
                  }}
                >
                  {starter.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <button
            type="button"
            onClick={toggleEmail}
            aria-expanded={emailOpen}
            className="flex items-center gap-2 rounded-md border px-3 py-2.5 text-left transition-colors cursor-pointer hover:bg-bg-elevated"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-default)'
            }}
          >
            <Mail size={13} style={{ color: 'var(--text-muted)' }} />
            <span
              className="flex-1 text-[11px] font-semibold"
              style={{ color: 'var(--text-secondary)' }}
            >
              Want a reply? Add an email
            </span>
            <span
              className="text-[9px] font-black uppercase tracking-widest px-1.5 py-0.5 rounded"
              style={{
                backgroundColor: 'var(--bg-primary)',
                color: 'var(--text-muted)'
              }}
            >
              Optional
            </span>
            <ChevronDown
              size={13}
              className="transition-transform duration-150"
              style={{
                color: 'var(--text-muted)',
                transform: emailOpen ? 'rotate(180deg)' : 'rotate(0deg)'
              }}
            />
          </button>
          {emailOpen && (
            <div className="flex flex-col gap-1">
              <input
                id="feedback-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                aria-label="Email for reply"
                className="w-full rounded-md px-3 py-2.5 text-sm tracking-wide transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={
                  {
                    backgroundColor: 'var(--bg-primary)',
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-inter), system-ui, sans-serif',
                    '--tw-outline-color': 'var(--accent-network)'
                  } as React.CSSProperties
                }
              />
              <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                Used only to reply to this report, and deleted with it after 180
                days.
              </p>
            </div>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          <FieldLabel>Screenshot (Optional)</FieldLabel>
          <div
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className="relative w-full rounded-md border border-dashed transition-all duration-150 flex flex-col items-center justify-center gap-2 py-6 cursor-pointer"
            style={{
              backgroundColor: isDragging
                ? 'var(--bg-surface-hover)'
                : 'var(--bg-primary)',
              borderColor: isDragging
                ? 'var(--accent-network)'
                : 'var(--border-default)'
            }}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png, image/jpeg, image/webp"
              onChange={(e) => {
                const file = e.target.files?.[0]
                if (file) handleFile(file)
              }}
              className="hidden"
            />
            {screenshotPreview ? (
              <div className="relative w-full max-w-xs">
                <img
                  src={screenshotPreview}
                  alt="Screenshot preview"
                  className="w-full rounded-md border"
                  style={{ borderColor: 'var(--border-default)' }}
                />
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    removeScreenshot()
                  }}
                  className="absolute -top-2 -right-2 p-1 rounded-full cursor-pointer"
                  style={{
                    backgroundColor: 'var(--status-maintenance)',
                    color: '#ffffff'
                  }}
                >
                  <X size={14} />
                </button>
              </div>
            ) : (
              <>
                <Upload size={20} style={{ color: 'var(--text-muted)' }} />
                <span
                  className="text-xs font-medium"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  Click to upload or paste (Ctrl+V)
                </span>
                <span
                  className="text-[10px]"
                  style={{ color: 'var(--text-muted)' }}
                >
                  PNG, JPG, WEBP up to 5MB
                </span>
              </>
            )}
          </div>
        </div>

        {errorMsg && (
          <div
            className="flex items-start gap-2 rounded-md border p-2.5 text-xs"
            style={{
              borderColor: 'var(--status-maintenance)',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              color: 'var(--status-maintenance)'
            }}
          >
            <AlertCircle size={14} className="mt-0.5 shrink-0" />
            <p>{errorMsg}</p>
          </div>
        )}

        <button
          type="button"
          onClick={handleSubmit}
          disabled={status === 'submitting' || !canSubmit}
          className="w-full py-3 rounded-md text-xs font-black uppercase tracking-widest transition-all duration-150 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            backgroundColor: 'var(--accent-network)',
            color: '#ffffff'
          }}
        >
          {status === 'submitting' ? 'TRANSMITTING...' : 'TRANSMIT FEEDBACK'}
        </button>
        <p
          className="text-center text-[10px] -mt-2"
          style={{ color: 'var(--text-muted)' }}
        >
          Goes to a private Discord only the developer can open, and is kept for
          180 days. A short message is enough.{' '}
          <Link
            href="/privacy"
            className="font-bold hover:underline"
            style={{ color: 'var(--accent-network)' }}
          >
            Privacy Policy
          </Link>
        </p>
      </div>
    </main>
  )
}
