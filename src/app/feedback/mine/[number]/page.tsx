'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { AlertCircle, ArrowLeft, Paperclip } from 'lucide-react'
import {
  closeMyThreadAction,
  getMyThreadAction,
  sendFollowUpAction
} from '@/app/actions/myFeedback'
import { FeedbackHeader } from '@/components/feedback/FeedbackHeader'
import { notifyFeedbackRead } from '@/components/feedback/useFeedbackUnread'
import {
  FEEDBACK_CATEGORY_LABELS,
  FEEDBACK_STATUS_COLORS,
  FEEDBACK_STATUS_LABELS,
  formatFeedbackTime,
  getFeedbackAppName
} from '@/constants/feedback'
import type { FeedbackThread } from '@/types/feedback'

const REPLY_MAX = 2000
const NETWORK_ERROR = 'Could not reach the network. Try again.'

export default function MyFeedbackThreadPage() {
  const params = useParams<{ number: string }>()
  const number = Number(params.number)
  const [thread, setThread] = useState<FeedbackThread | null>(null)
  const [loaded, setLoaded] = useState(false)
  const [reply, setReply] = useState('')
  const [busy, setBusy] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')

  const loadThread = useCallback(async () => {
    const result = await getMyThreadAction(number)
    setThread(result)
    setLoaded(true)
    notifyFeedbackRead()
  }, [number])

  useEffect(() => {
    loadThread().catch(() => setLoaded(true))
  }, [loadThread])

  const runAction = async (
    action: () => Promise<{ success: boolean; error?: string }>
  ) => {
    if (busy) return false
    setBusy(true)
    setErrorMsg('')
    try {
      const result = await action()
      if (!result.success) {
        setErrorMsg(result.error ?? NETWORK_ERROR)
        return false
      }
      await loadThread()
      return true
    } catch {
      setErrorMsg(NETWORK_ERROR)
      return false
    } finally {
      setBusy(false)
    }
  }

  const handleSend = async () => {
    if (!reply.trim()) return
    const sent = await runAction(() => sendFollowUpAction(number, reply))
    if (sent) setReply('')
  }

  const handleClose = () => runAction(() => closeMyThreadAction(number))

  return (
    <main className="mx-auto w-full max-w-2xl px-3 sm:px-4 pt-3 pb-6 sm:py-5 min-h-dvh flex flex-col">
      <FeedbackHeader active="mine" />

      <Link
        href="/feedback/mine"
        className="inline-flex items-center gap-1.5 mb-3 text-[11px] font-semibold tracking-wider transition-colors hover:text-text-primary"
        style={{ color: 'var(--text-secondary)' }}
      >
        <ArrowLeft size={13} />
        ALL FEEDBACK
      </Link>

      {!loaded ? (
        <p
          className="text-center text-xs py-10"
          style={{ color: 'var(--text-muted)' }}
        >
          Loading...
        </p>
      ) : !thread ? (
        <p
          className="text-center text-sm py-10"
          style={{ color: 'var(--text-secondary)' }}
        >
          This feedback was not found. Threads are deleted 180 days after the
          last message.
        </p>
      ) : (
        <div className="flex flex-col gap-4">
          <div
            className="rounded-lg border px-3.5 py-3 flex items-center gap-2 flex-wrap"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-default)'
            }}
          >
            <span
              className="text-[11px] font-bold"
              style={{
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-jetbrains-mono), monospace'
              }}
            >
              #{thread.number}
            </span>
            <span
              className="text-xs font-bold"
              style={{ color: 'var(--text-primary)' }}
            >
              {FEEDBACK_CATEGORY_LABELS[thread.category] ?? thread.category}
            </span>
            <span
              className="text-[11px]"
              style={{ color: 'var(--text-muted)' }}
            >
              {getFeedbackAppName(thread.appSlug)}
            </span>
            <span
              className="ml-auto text-[9px] font-black uppercase tracking-widest"
              style={{ color: FEEDBACK_STATUS_COLORS[thread.status] }}
            >
              {FEEDBACK_STATUS_LABELS[thread.status]}
            </span>
          </div>

          <ol className="flex flex-col gap-2">
            {thread.messages.map((message, index) => {
              const fromDev = message.author === 'dev'
              return (
                <li
                  key={message.id}
                  className="rounded-lg border px-3.5 py-3"
                  style={{
                    backgroundColor: fromDev
                      ? 'rgba(99, 102, 241, 0.08)'
                      : 'var(--bg-surface)',
                    borderColor: fromDev
                      ? 'var(--accent-network)'
                      : 'var(--border-default)'
                  }}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className="text-[10px] font-black uppercase tracking-widest"
                      style={{
                        color: fromDev
                          ? 'var(--accent-network)'
                          : 'var(--text-label)'
                      }}
                    >
                      {fromDev ? 'Developer' : 'You'}
                    </span>
                    <span
                      className="text-[9px] font-mono"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {formatFeedbackTime(message.createdAt)}
                    </span>
                  </div>
                  <p
                    className="text-sm leading-relaxed whitespace-pre-wrap break-words"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {message.body}
                  </p>
                  {index === 0 && thread.hasScreenshot && (
                    <p
                      className="mt-1.5 inline-flex items-center gap-1 text-[10px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      <Paperclip size={11} />
                      Screenshot attached
                    </p>
                  )}
                </li>
              )
            })}
          </ol>

          {thread.status === 'closed' ? (
            <div
              className="rounded-lg border px-3.5 py-3 flex flex-col items-center gap-2 text-center"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-default)'
              }}
            >
              <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                This thread is closed. Send new feedback if something else comes
                up.
              </p>
              <Link
                href="/feedback"
                className="px-4 py-2 rounded-md text-xs font-semibold tracking-wider cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent-network)',
                  color: '#ffffff'
                }}
              >
                SEND FEEDBACK
              </Link>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <textarea
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                placeholder="Add a follow-up..."
                aria-label="Follow-up message"
                rows={3}
                maxLength={REPLY_MAX}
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
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={handleSend}
                  disabled={busy || !reply.trim()}
                  className="flex-1 py-2.5 rounded-md text-xs font-black uppercase tracking-widest transition-all duration-150 active:scale-[0.98] cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: 'var(--accent-network)',
                    color: '#ffffff'
                  }}
                >
                  {busy ? 'SENDING...' : 'SEND'}
                </button>
                <button
                  type="button"
                  onClick={handleClose}
                  disabled={busy}
                  className="px-4 py-2.5 rounded-md text-xs font-semibold tracking-wider cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  style={{
                    backgroundColor: 'var(--bg-primary)',
                    border: '1px solid var(--border-default)',
                    color: 'var(--text-secondary)'
                  }}
                >
                  CLOSE
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </main>
  )
}
