import Link from 'next/link'
import { ArrowLeft, Users } from 'lucide-react'
import { FriendsPanel } from '@/components/friends/FriendsPanel'

export default function FriendsPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-3 sm:px-4 pt-3 pb-6 sm:py-5 min-h-dvh flex flex-col">
      <div className="flex items-center justify-between gap-3 mb-5 shrink-0">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-semibold tracking-wider transition-colors duration-150 hover:bg-(--bg-surface-hover) cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-surface)',
            border: '1px solid var(--border-default)',
            color: 'var(--text-secondary)',
            fontFamily: "'JetBrains Mono', monospace"
          }}
          aria-label="Back to Hub"
        >
          <ArrowLeft size={13} />
          <span>HUB</span>
        </Link>
        <div className="flex items-center gap-2">
          <Users size={14} style={{ color: 'var(--accent-network)' }} />
          <h1
            className="text-sm sm:text-base font-black tracking-wider"
            style={{ color: 'var(--text-primary)' }}
          >
            FRIENDS
          </h1>
        </div>
        <div className="w-14 shrink-0" aria-hidden="true" />
      </div>
      <FriendsPanel />
    </main>
  )
}
