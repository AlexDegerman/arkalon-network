import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ArkalonOracle } from '@/components/ai/ArkalonOracle'
import { InfoDisclaimer } from '@/lib/ai/InfoDisclaimer'
import { AiVoiceToggle } from '@/components/ai/AIVoiceToggle'

export default function AIPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-3 sm:px-4 pt-3 pb-6 sm:py-5 min-h-dvh flex flex-col justify-between">
      <div className="flex items-center justify-between gap-2 mb-2 shrink-0">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold tracking-wider transition-colors duration-150 hover:bg-(--bg-surface-hover) cursor-pointer"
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

        <div className="flex items-center gap-1.5 shrink-0">
          <h1 className="text-sm sm:text-base font-black tracking-wider whitespace-nowrap title-ai">
            ARKALON AI
          </h1>
          <InfoDisclaimer />
        </div>

        {/* Voice toggle mirrors the navigation button to keep the title centered */}
        <AiVoiceToggle />
      </div>

      <div className="flex-1 flex flex-col min-h-0 justify-start">
        <ArkalonOracle />
        <p
          className="mt-2 text-center text-[10px] font-mono leading-relaxed"
          style={{ color: 'var(--text-muted)' }}
        >
          Arkalon AI is an AI assistant powered by Mistral AI. Questions are
          logged with your nickname and approximate town for 90 days.{' '}
          <Link
            href="/privacy"
            className="font-bold hover:underline"
            style={{ color: 'var(--accent-network)' }}
          >
            Privacy Policy
          </Link>
        </p>
        <p
          className="mt-1 text-center text-[10px] font-mono"
          style={{ color: 'var(--text-muted)' }}
        >
          Spotted a bug or have an idea?{' '}
          <Link
            href="/feedback"
            className="font-bold hover:underline"
            style={{ color: 'var(--accent-network)' }}
          >
            Send feedback
          </Link>
        </p>
      </div>
    </main>
  )
}
