import { PUBLIC_APPS } from '@/lib/registry/apps'
import type { FeedbackStatus } from '@/types/feedback'

export const FEEDBACK_CATEGORY_LABELS: Record<string, string> = {
  general: '💬 General Feedback',
  suggestion: '💡 Feature Request',
  bug: '🐛 Bug Report',
  ai: '🔮 AI Arkalon',
  gameplay: '⚖️ Gameplay & Balance',
  visuals: '🎨 Visuals & Audio',
  deletion: '🗑️ Account Deletion'
}

export const FEEDBACK_CATEGORY_COLORS: Record<string, number> = {
  general: 0x95a5a6,
  suggestion: 0x3498db,
  bug: 0xe74c3c,
  ai: 0xe67e22,
  gameplay: 0x2ecc71,
  visuals: 0x9b59b6,
  deletion: 0x7f8c8d
}

export const FEEDBACK_STATUS_LABELS: Record<FeedbackStatus, string> = {
  received: 'Received',
  replied: 'Replied',
  closed: 'Closed'
}

export const FEEDBACK_STATUS_COLORS: Record<FeedbackStatus, string> = {
  received: 'var(--text-muted)',
  replied: 'var(--accent-network)',
  closed: 'var(--text-muted)'
}

export function isFeedbackCategory(value: unknown): value is string {
  return (
    typeof value === 'string' &&
    Object.prototype.hasOwnProperty.call(FEEDBACK_CATEGORY_LABELS, value)
  )
}

export function getFeedbackAppName(appSlug: string): string {
  if (appSlug === 'network') return 'Arkalon Network'
  if (appSlug === 'any') return 'Any App'
  return PUBLIC_APPS.find((a) => a.slug === appSlug)?.name ?? 'Unknown App'
}

export function formatFeedbackTime(iso: string): string {
  return new Date(iso).toLocaleString('en-GB', {
    day: 'numeric',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit'
  })
}
