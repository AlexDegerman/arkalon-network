'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import { getMyFeedbackAction } from '@/app/actions/myFeedback'
import { FeedbackHeader } from '@/components/feedback/FeedbackHeader'
import {
  FEEDBACK_CATEGORY_LABELS,
  FEEDBACK_STATUS_COLORS,
  FEEDBACK_STATUS_LABELS,
  formatFeedbackTime,
  getFeedbackAppName
} from '@/constants/feedback'
import type { FeedbackThreadSummary } from '@/types/feedback'

export default function MyFeedbackPage() {
  const [threads, setThreads] = useState<FeedbackThreadSummary[]>([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let cancelled = false
    getMyFeedbackAction()
      .then((rows) => {
        if (!cancelled) setThreads(rows)
      })
      .catch(() => {})
      .finally(() => {
        if (!cancelled) setLoaded(true)
      })
    return () => {
      cancelled = true
    }
  }, [])

  return (
    <main className="mx-auto w-full max-w-2xl px-3 sm:px-4 pt-3 pb-6 sm:py-5 min-h-dvh flex flex-col">
      <FeedbackHeader active="mine" />

      {!loaded ? (
        <p
          className="text-center text-xs py-10"
          style={{ color: 'var(--text-muted)' }}
        >
          Loading...
        </p>
      ) : threads.length === 0 ? (
        <div
          className="rounded-lg border px-4 py-8 flex flex-col items-center gap-3 text-center"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-default)'
          }}
        >
          <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
            Nothing sent yet. When the developer replies to your feedback, it
            shows up here.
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
        <ul className="flex flex-col gap-2">
          {threads.map((thread) => (
            <li key={thread.number}>
              <Link
                href={`/feedback/mine/${thread.number}`}
                className="flex items-center gap-3 rounded-lg border px-3.5 py-3 transition-colors hover:bg-bg-elevated cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: thread.unread
                    ? 'var(--accent-network)'
                    : 'var(--border-default)'
                }}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className="text-[10px] font-bold"
                      style={{
                        color: 'var(--text-muted)',
                        fontFamily: 'var(--font-jetbrains-mono), monospace'
                      }}
                    >
                      #{thread.number}
                    </span>
                    <span
                      className="text-[11px] font-bold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {FEEDBACK_CATEGORY_LABELS[thread.category] ??
                        thread.category}
                    </span>
                    <span
                      className="text-[10px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {getFeedbackAppName(thread.appSlug)}
                    </span>
                  </div>
                  <p
                    className="text-[11px] mt-0.5 truncate"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {thread.preview}
                  </p>
                </div>
                <div className="flex flex-col items-end gap-0.5 shrink-0">
                  <span
                    className="text-[9px] font-black uppercase tracking-widest"
                    style={{
                      color: thread.unread
                        ? 'var(--status-maintenance)'
                        : FEEDBACK_STATUS_COLORS[thread.status]
                    }}
                  >
                    {thread.unread
                      ? 'New reply'
                      : FEEDBACK_STATUS_LABELS[thread.status]}
                  </span>
                  <span
                    className="text-[9px] font-mono"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {formatFeedbackTime(thread.updatedAt)}
                  </span>
                </div>
                <ChevronRight
                  size={14}
                  className="shrink-0"
                  style={{ color: 'var(--text-muted)' }}
                />
              </Link>
            </li>
          ))}
        </ul>
      )}

      <p
        className="text-center text-[10px] mt-4"
        style={{ color: 'var(--text-muted)' }}
      >
        Only you and the developer can see these. Threads are deleted 180 days
        after the last message.
      </p>
    </main>
  )
}
