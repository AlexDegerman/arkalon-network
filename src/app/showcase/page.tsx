import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Code2, Mail, ShieldCheck } from 'lucide-react'
import { ShowcaseCard } from '@/components/showcase/ShowcaseCard'
import { SHOWCASE_APPS, SHOWCASE_INFRA } from '@/lib/registry/showcase'

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: false
  },
  title: 'Arkalon Ecosystem Showcase',
  description:
    'Architecture and live production walkthrough of the Arkalon multi-application ecosystem.',
  openGraph: {
    title: 'Arkalon Ecosystem Showcase',
    description:
      'Video demonstrations and architecture showcase of Arkalon Network, RPS League, Arkalon Daily, Arkalon Laboratories, Arkalon Nexus, Arkalon Engine, Arkalon Sentinel and the shared Arkalon Friends package.',
    url: 'https://network.rpsleague.fi/showcase',
    siteName: 'Arkalon Network',
    images: [
      {
        url: 'https://network.rpsleague.fi/brand/network.png',
        width: 1280,
        height: 720,
        alt: 'Arkalon Ecosystem Showcase'
      }
    ],
    locale: 'en_US',
    type: 'website'
  }
}

export default function ShowcasePage() {
  return (
    <main className="min-h-screen w-full px-4 pt-5 pb-8 sm:pt-7 sm:pb-12 flex flex-col items-center relative z-10">
      {/* Top Header */}
      <header className="max-w-4xl w-full text-center flex flex-col items-center mb-6 sm:mb-10">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-(--border-default) bg-(--bg-surface) mb-4">
          <ShieldCheck size={13} style={{ color: 'var(--accent-network)' }} />
          <span className="text-[9px] sm:text-[10px] font-mono font-bold tracking-wider sm:tracking-widest uppercase whitespace-nowrap text-(--text-secondary)">
            Live Production Portfolio &middot; Solo Built
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight select-none mb-3">
          <span className="g-dqgs">ARKALON ECOSYSTEM</span>
          <br className="sm:hidden" />
          <span className="text-white sm:ml-3">SHOWCASE</span>
        </h1>

        <p className="text-xs sm:text-sm text-(--text-secondary) max-w-2xl leading-relaxed">
          Five live production web applications plus shared infrastructure: a
          2.5D game engine, a private error tracker and a shared UI package.
          Unified by custom cross-subdomain SSO, isolated PostgreSQL databases,
          real-time Server-Sent Events, deterministic puzzle engines, and BigInt
          progression math.
        </p>

        <p className="mt-3 text-xs text-(--text-muted) max-w-2xl leading-relaxed">
          Built by{' '}
          <span className="text-white font-semibold">Alex Degerman</span>,
          junior full-stack developer in Helsinki (AI-first workflow: system
          design, LLM direction, audit, testing, deployment and operations).
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-xs font-mono">
          <a
            href="mailto:alex.degerman.dev@gmail.com"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-(--border-default) bg-(--bg-surface) text-indigo-300 hover:text-white hover:border-(--border-active) transition-colors"
          >
            <Mail size={12} />
            <span>alex.degerman.dev@gmail.com</span>
          </a>
          <a
            href="https://www.linkedin.com/in/alex-degerman"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-(--border-default) bg-(--bg-surface) text-indigo-300 hover:text-white hover:border-(--border-active) transition-colors"
          >
            <span>LinkedIn</span>
            <ArrowUpRight size={12} />
          </a>
          <a
            href="https://github.com/AlexDegerman"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md border border-(--border-default) bg-(--bg-surface) text-indigo-300 hover:text-white hover:border-(--border-active) transition-colors"
          >
            <Code2 size={12} />
            <span>GitHub</span>
          </a>
        </div>
      </header>

      {/* Live production applications */}
      <section className="max-w-5xl w-full mb-8 sm:mb-12">
        <h2 className="text-center text-xs font-mono font-bold uppercase tracking-[0.25em] text-(--text-muted) mb-4 sm:mb-5">
          Live Production Applications
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SHOWCASE_APPS.map((app, i) => (
            <ShowcaseCard key={app.slug} app={app} index={i} />
          ))}
        </div>
      </section>

      {/* Shared infrastructure */}
      <section className="max-w-5xl w-full mb-8 sm:mb-12">
        <h2 className="text-center text-xs font-mono font-bold uppercase tracking-[0.25em] text-(--text-muted) mb-4 sm:mb-5">
          Infrastructure
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {SHOWCASE_INFRA.map((app, i) => (
            <ShowcaseCard
              key={app.slug}
              app={app}
              index={SHOWCASE_APPS.length + i}
            />
          ))}
        </div>
      </section>

      {/* Architecture highlights */}
      <section
        className="max-w-5xl w-full mb-10 sm:mb-14 rounded-xl border p-5 sm:p-6 flex flex-col gap-4"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-default)'
        }}
      >
        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-indigo-300">
          Architecture Highlights
        </span>
        <h2 className="text-lg sm:text-xl font-black tracking-wide text-white">
          Shared Identity, Isolated Services
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-xs sm:text-sm text-(--text-secondary) leading-relaxed">
          <li>
            <strong className="text-white">Zero-friction SSO:</strong> Instant
            UUID, 3-word handle, and HMAC-signed session cookies across{' '}
            <code className="text-indigo-300 font-mono text-xs">
              .rpsleague.fi
            </code>
            .
          </li>
          <li>
            <strong className="text-white">Real-time &amp; BigInt:</strong> RPS
            League streams 5-second rounds via SSE and has processed 4M+
            matches; Labs scales exact BigInt math to{' '}
            <code className="text-indigo-300 font-mono text-xs">10^1000</code>.
          </li>
          <li>
            <strong className="text-white">Deterministic &amp; RAG:</strong>{' '}
            Daily generates identical UTC puzzles from HMAC-SHA256 seeds, while
            Arkalon AI grounds every answer in a curated knowledge base covering
            all live apps, with sub-2ms keyword retrieval and multi-model
            failover.
          </li>
          <li>
            <strong className="text-white">Self-hosted observability:</strong>{' '}
            Every app, container and host job reports to Sentinel, which
            fingerprints, scrubs and alerts on Discord. It replaced Sentry, so
            the ecosystem runs without a third-party monitoring SDK.
          </li>
        </ul>
      </section>

      <footer className="w-full max-w-5xl border-t border-(--border-default) pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-(--text-muted)">
        <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span>Alex Degerman &middot; Helsinki</span>
          <a
            href="mailto:alex.degerman.dev@gmail.com"
            className="text-indigo-300 hover:text-white hover:underline"
          >
            alex.degerman.dev@gmail.com
          </a>
          <a
            href="https://www.linkedin.com/in/alex-degerman"
            target="_blank"
            rel="noopener noreferrer"
            className="text-indigo-300 hover:text-white hover:underline"
          >
            LinkedIn
          </a>
        </div>

        <Link
          href="/"
          className="text-(--accent-network) hover:underline font-bold"
        >
          Open Live Hub &rarr;
        </Link>
      </footer>
    </main>
  )
}
