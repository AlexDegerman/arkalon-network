'use client'

import Link from 'next/link'
import { useFeedbackUnread } from './useFeedbackUnread'

const TABS = [
  { key: 'send', href: '/feedback', label: 'Send' },
  { key: 'mine', href: '/feedback/mine', label: 'My feedback' }
] as const

export type FeedbackTab = (typeof TABS)[number]['key']

export function FeedbackTabs({ active }: { active: FeedbackTab }) {
  const unread = useFeedbackUnread()

  return (
    <nav
      aria-label="Feedback"
      className="flex gap-1.5 p-1 rounded-lg border mb-5 shrink-0"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-default)'
      }}
    >
      {TABS.map((tab) => {
        const isActive = tab.key === active
        return (
          <Link
            key={tab.key}
            href={tab.href}
            aria-current={isActive ? 'page' : undefined}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-md text-[11px] font-black uppercase tracking-widest transition-colors cursor-pointer"
            style={{
              backgroundColor: isActive
                ? 'var(--accent-network)'
                : 'transparent',
              color: isActive ? '#ffffff' : 'var(--text-secondary)'
            }}
          >
            <span>{tab.label}</span>
            {tab.key === 'mine' && unread > 0 && (
              <span
                className="min-w-4 h-4 px-1 rounded-full inline-flex items-center justify-center text-[9px] font-black leading-none"
                style={{
                  backgroundColor: 'var(--status-maintenance)',
                  color: '#ffffff'
                }}
                aria-label={`${unread} new replies`}
              >
                {unread > 9 ? '9+' : unread}
              </span>
            )}
          </Link>
        )
      })}
    </nav>
  )
}
