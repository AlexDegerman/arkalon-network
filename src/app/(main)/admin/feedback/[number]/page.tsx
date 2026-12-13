import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isFeedbackAdmin } from '@/lib/feedbackAdmin'
import { getThread } from '@/lib/feedback'
import {
  FEEDBACK_CATEGORY_LABELS,
  FEEDBACK_STATUS_COLORS,
  FEEDBACK_STATUS_LABELS,
  formatFeedbackTime,
  getFeedbackAppName
} from '@/constants/feedback'
import {
  adminCloseAction,
  adminLoginAction,
  adminReplyAction
} from '@/app/actions/feedbackAdmin'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Feedback Admin | Arkalon Network',
  robots: { index: false, follow: false }
}

const PANEL_STYLE = {
  backgroundColor: 'var(--bg-surface)',
  borderColor: 'var(--border-default)'
}

const INPUT_CLASS =
  'w-full rounded-md px-3 py-2.5 text-sm tracking-wide focus-visible:outline-2 focus-visible:outline-offset-2'

const INPUT_STYLE = {
  backgroundColor: 'var(--bg-primary)',
  border: '1px solid var(--border-default)',
  color: 'var(--text-primary)'
}

const BUTTON_CLASS =
  'px-4 py-2 rounded-md text-xs font-black uppercase tracking-widest cursor-pointer'

const PRIMARY_STYLE = {
  backgroundColor: 'var(--accent-network)',
  color: '#ffffff'
}

const SECONDARY_STYLE = {
  backgroundColor: 'var(--bg-primary)',
  border: '1px solid var(--border-default)',
  color: 'var(--text-secondary)'
}

interface FeedbackAdminPageProps {
  params: Promise<{ number: string }>
  searchParams: Promise<{ denied?: string }>
}

export default async function FeedbackAdminPage({
  params,
  searchParams
}: FeedbackAdminPageProps) {
  const { number: rawNumber } = await params
  const { denied } = await searchParams
  const number = Number(rawNumber)
  if (!Number.isInteger(number) || number <= 0) notFound()

  if (!(await isFeedbackAdmin())) {
    return (
      <main className="mx-auto w-full max-w-md px-4 py-10 min-h-dvh flex flex-col justify-center">
        <form
          action={adminLoginAction}
          className="rounded-xl border p-6 flex flex-col gap-3"
          style={PANEL_STYLE}
        >
          <h1
            className="text-sm font-black tracking-widest"
            style={{ color: 'var(--text-primary)' }}
          >
            FEEDBACK ADMIN
          </h1>
          <input type="hidden" name="number" value={number} />
          <input
            type="password"
            name="key"
            required
            autoComplete="current-password"
            placeholder="Admin key"
            aria-label="Admin key"
            className={INPUT_CLASS}
            style={INPUT_STYLE}
          />
          {denied && (
            <p
              className="text-xs"
              style={{ color: 'var(--status-maintenance)' }}
            >
              Wrong key.
            </p>
          )}
          <button type="submit" className={BUTTON_CLASS} style={PRIMARY_STYLE}>
            Unlock
          </button>
        </form>
      </main>
    )
  }

  const thread = await getThread(number)
  if (!thread) notFound()

  return (
    <main className="mx-auto w-full max-w-2xl px-3 sm:px-4 py-5 min-h-dvh flex flex-col gap-4">
      <div
        className="rounded-lg border px-3.5 py-3 flex flex-col gap-1"
        style={PANEL_STYLE}
      >
        <div className="flex items-center gap-2 flex-wrap">
          <span
            className="text-sm font-black"
            style={{ color: 'var(--text-primary)' }}
          >
            #{thread.number}
          </span>
          <span
            className="text-xs font-bold"
            style={{ color: 'var(--text-secondary)' }}
          >
            {FEEDBACK_CATEGORY_LABELS[thread.category] ?? thread.category}
          </span>
          <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
            {getFeedbackAppName(thread.appSlug)}
          </span>
          <span
            className="ml-auto text-[10px] font-black uppercase tracking-widest"
            style={{ color: FEEDBACK_STATUS_COLORS[thread.status] }}
          >
            {FEEDBACK_STATUS_LABELS[thread.status]}
          </span>
        </div>
        <p
          className="text-xs"
          style={{
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-jetbrains-mono), monospace'
          }}
        >
          {thread.nickname} ({thread.shortId})
          {thread.hasScreenshot ? ', screenshot in Discord' : ''}
        </p>
      </div>

      <ol className="flex flex-col gap-2">
        {thread.messages.map((message) => (
          <li
            key={message.id}
            className="rounded-lg border px-3.5 py-3"
            style={{
              backgroundColor:
                message.author === 'dev'
                  ? 'rgba(99, 102, 241, 0.08)'
                  : 'var(--bg-surface)',
              borderColor:
                message.author === 'dev'
                  ? 'var(--accent-network)'
                  : 'var(--border-default)'
            }}
          >
            <div className="flex items-center justify-between gap-2 mb-1">
              <span
                className="text-[10px] font-black uppercase tracking-widest"
                style={{ color: 'var(--text-label)' }}
              >
                {message.author === 'dev' ? 'You' : thread.nickname}
              </span>
              <span
                className="text-[10px] font-mono"
                style={{ color: 'var(--text-muted)' }}
              >
                {formatFeedbackTime(message.createdAt)}
              </span>
            </div>
            <p
              className="text-sm whitespace-pre-wrap break-words"
              style={{ color: 'var(--text-primary)' }}
            >
              {message.body}
            </p>
          </li>
        ))}
      </ol>

      {thread.status === 'closed' ? (
        <p
          className="text-xs text-center"
          style={{ color: 'var(--text-muted)' }}
        >
          Closed. Replies are locked.
        </p>
      ) : (
        <>
          <form action={adminReplyAction} className="flex flex-col gap-2">
            <input type="hidden" name="number" value={thread.number} />
            <textarea
              name="body"
              required
              rows={4}
              maxLength={4000}
              placeholder="Reply to the player..."
              aria-label="Reply"
              className={`${INPUT_CLASS} resize-y`}
              style={INPUT_STYLE}
            />
            <button
              type="submit"
              className={BUTTON_CLASS}
              style={PRIMARY_STYLE}
            >
              Send reply
            </button>
          </form>

          <form action={adminCloseAction} className="flex flex-wrap gap-2">
            <input type="hidden" name="number" value={thread.number} />
            <button
              type="submit"
              name="withNote"
              value="1"
              className={BUTTON_CLASS}
              style={SECONDARY_STYLE}
            >
              Close with thanks
            </button>
            <button
              type="submit"
              name="withNote"
              value="0"
              className={BUTTON_CLASS}
              style={SECONDARY_STYLE}
            >
              Close
            </button>
          </form>
        </>
      )}
    </main>
  )
}
