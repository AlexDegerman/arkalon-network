'use client'
import Link from 'next/link'
import { Newspaper, Bot, MessageSquare, Users } from 'lucide-react'
import { getSummary } from '@/app/actions/friends'
import { useFriendsSummary } from '@alexdegerman/arkalonfriends'
import { useUiStore } from '@/app/stores/uiStore'
import { useFeedbackUnread } from '@/components/feedback/useFeedbackUnread'

const NAV_ITEMS = [
  { href: '/news', label: 'NEWS', Icon: Newspaper },
  { href: '/ai', label: 'ASK AI', Icon: Bot },
  { href: '/feedback', label: 'FEEDBACK', Icon: MessageSquare }
] as const

const NAV_CLASS =
  'relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[0.75rem] font-semibold tracking-wider transition-colors duration-150 border hover:bg-bg-elevated cursor-pointer'

const NAV_STYLE = {
  backgroundColor: 'var(--bg-surface)',
  borderColor: 'var(--border-default)',
  color: 'var(--text-primary)',
  fontFamily: "var(--font-jetbrains-mono), monospace"
}

const BADGE_STYLE = {
  backgroundColor: 'var(--status-maintenance)',
  color: '#ffffff'
}

export function DirectoryNav() {
  const { total, incomingRequests, unreadMessages } =
    useFriendsSummary(getSummary)
  const feedbackUnread = useFeedbackUnread()
  const setFriendsDrawerOpen = useUiStore((s) => s.setFriendsDrawerOpen)
  const hasBadge = total > 0
  const badgeLabel = total > 9 ? '9+' : String(total)
  const badgeAriaLabel = `${incomingRequests} friend requests, ${unreadMessages} unread messages`
  const feedbackBadgeLabel = feedbackUnread > 9 ? '9+' : String(feedbackUnread)
  const feedbackBadgeAriaLabel = `${feedbackUnread} new feedback replies`

  return (
    <div className="flex items-center gap-2">
      {NAV_ITEMS.map(({ href, label, Icon }) => {
        const showBadge = href === '/feedback' && feedbackUnread > 0
        return (
          <Link key={href} href={href} className={NAV_CLASS} style={NAV_STYLE}>
            <div className="relative inline-flex items-center">
              <Icon size={14} className="min-[420px]:hidden" />
              {showBadge && (
                <span
                  className="min-[420px]:hidden absolute -top-2 -right-2.5 min-w-4 h-4 px-1 rounded-full flex items-center justify-center text-[9px] font-black leading-none"
                  style={BADGE_STYLE}
                  aria-label={feedbackBadgeAriaLabel}
                >
                  {feedbackBadgeLabel}
                </span>
              )}
            </div>
            <span className="hidden min-[420px]:inline">{label}</span>
            {showBadge && (
              <span
                className="hidden min-[420px]:inline-flex min-w-4 h-4 px-1 rounded-full items-center justify-center text-[9px] font-black leading-none ml-0.5"
                style={BADGE_STYLE}
                aria-label={feedbackBadgeAriaLabel}
              >
                {feedbackBadgeLabel}
              </span>
            )}
          </Link>
        )
      })}
      <button
        type="button"
        onClick={() => setFriendsDrawerOpen(true)}
        aria-haspopup="dialog"
        className={NAV_CLASS}
        style={NAV_STYLE}
      >
        <div className="relative inline-flex items-center">
          <Users size={14} className="min-[420px]:hidden" />
          {hasBadge && (
            <span
              className="min-[420px]:hidden absolute -top-2 -right-2.5 min-w-4 h-4 px-1 rounded-full flex items-center justify-center text-[9px] font-black leading-none"
              style={BADGE_STYLE}
              aria-label={badgeAriaLabel}
            >
              {badgeLabel}
            </span>
          )}
        </div>
        <span className="hidden min-[420px]:inline">FRIENDS</span>
        {hasBadge && (
          <span
            className="hidden min-[420px]:inline-flex min-w-4 h-4 px-1 rounded-full items-center justify-center text-[9px] font-black leading-none ml-0.5"
            style={BADGE_STYLE}
            aria-label={badgeAriaLabel}
          >
            {badgeLabel}
          </span>
        )}
      </button>
    </div>
  )
}
