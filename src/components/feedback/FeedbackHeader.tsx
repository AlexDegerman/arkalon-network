import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { AudioControls } from '@/components/layout/AudioControls'
import { FeedbackTabs, type FeedbackTab } from './FeedbackTabs'

export function FeedbackHeader({ active }: { active: FeedbackTab }) {
  return (
    <>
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
      <FeedbackTabs active={active} />
    </>
  )
}
