'use client'
import Link from 'next/link'
import { Newspaper, Bot, MessageSquare, Users } from 'lucide-react'
import { useFriendsBadge } from '@/components/friends/FriendsBadgeProvider'

const NAV_ITEMS = [
  { href: '/news', label: 'NEWS', Icon: Newspaper },
  { href: '/ai', label: 'ASK AI', Icon: Bot },
  { href: '/feedback', label: 'FEEDBACK', Icon: MessageSquare },
  { href: '/friends', label: 'FRIENDS', Icon: Users }
] as const

export function DirectoryNav() {
  const pendingCount = useFriendsBadge()

  return (
    <div className="flex items-center gap-2">
      {NAV_ITEMS.map(({ href, label, Icon }) => {
        const isFriends = href === '/friends'
        const hasBadge = isFriends && pendingCount > 0
        const badgeLabel = pendingCount > 9 ? '9+' : String(pendingCount)

        return (
          <Link
            key={href}
            href={href}
            className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-[0.75rem] font-semibold tracking-wider transition-colors duration-150 border hover:bg-(--bg-surface-hover) cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-default)',
              color: 'var(--text-primary)',
              fontFamily: "'JetBrains Mono', monospace"
            }}
          >
            <div className="relative inline-flex items-center">
              <Icon size={14} className="min-[420px]:hidden" />
              {hasBadge && (
                <span
                  className="min-[420px]:hidden absolute -top-2 -right-2.5 min-w-4 h-4 px-1 rounded-full flex items-center justify-center text-[9px] font-black leading-none"
                  style={{
                    backgroundColor: 'var(--status-maintenance)',
                    color: '#ffffff'
                  }}
                  aria-label={`${pendingCount} pending friend request${pendingCount === 1 ? '' : 's'}`}
                >
                  {badgeLabel}
                </span>
              )}
            </div>
            <span className="hidden min-[420px]:inline">{label}</span>
            {hasBadge && (
              <span
                className="hidden min-[420px]:inline-flex min-w-4 h-4 px-1 rounded-full items-center justify-center text-[9px] font-black leading-none ml-0.5"
                style={{
                  backgroundColor: 'var(--status-maintenance)',
                  color: '#ffffff'
                }}
                aria-label={`${pendingCount} pending friend request${pendingCount === 1 ? '' : 's'}`}
              >
                {badgeLabel}
              </span>
            )}
          </Link>
        )
      })}
    </div>
  )
}
