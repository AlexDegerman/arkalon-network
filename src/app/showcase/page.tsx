import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight, Code2, Mail, ShieldCheck } from 'lucide-react'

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
      'Video demonstration and architecture showcase of Arkalon Network, RPS League, Arkalon Daily, Arkalon Laboratories, and Arkalon Nexus.',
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

interface ShowcaseAppCardProps {
  name: string
  titleClass: string
  category: string
  description: string
  stack: string[]
  href: string
  repoHref?: string
}

function ShowcaseAppCard({
  name,
  titleClass,
  category,
  description,
  stack,
  href,
  repoHref
}: ShowcaseAppCardProps) {
  return (
    <div
      className="group flex flex-col justify-between rounded-xl border p-4 sm:p-5 transition-all duration-200 hover:border-(--border-active)"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-default)',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.4)'
      }}
    >
      <div>
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="text-[10px] font-mono tracking-widest uppercase text-(--text-muted)">
            {category}
          </span>
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-(--status-online)/10 border border-(--status-online)/30">
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--status-online)' }}
            />
            <span
              className="text-[9px] font-mono font-bold tracking-wider leading-none"
              style={{ color: 'var(--status-online)' }}
            >
              ONLINE
            </span>
          </span>
        </div>

        <h3
          className={`text-base sm:text-lg font-black tracking-wide mb-1.5 ${titleClass}`}
        >
          {name}
        </h3>
        <p className="text-xs text-(--text-secondary) leading-relaxed">
          {description}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {stack.map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-mono px-2 py-0.5 rounded border border-(--border-default) text-(--text-secondary)"
              style={{ backgroundColor: 'var(--bg-primary)' }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-(--border-default) flex items-center justify-between gap-3 text-xs font-mono font-bold">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-indigo-300 hover:text-white transition-colors"
        >
          <span>OPEN LIVE APP</span>
          <ArrowUpRight size={14} />
        </a>

        {repoHref && (
          <a
            href={repoHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-(--border-default) text-(--text-secondary) hover:text-white hover:border-(--border-active) transition-colors"
            style={{ backgroundColor: 'var(--bg-primary)' }}
          >
            <Code2 size={13} />
            <span>SOURCE</span>
          </a>
        )}
      </div>
    </div>
  )
}

export default function ShowcasePage() {
  return (
    <main className="min-h-screen w-full px-4 pt-5 pb-8 sm:pt-7 sm:pb-12 flex flex-col items-center justify-between relative z-10">
      {/* Top Header */}
      <header className="max-w-4xl w-full text-center flex flex-col items-center mb-6 sm:mb-8">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-(--border-default) bg-(--bg-surface) mb-4">
          <ShieldCheck size={13} style={{ color: 'var(--accent-network)' }} />
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-(--text-secondary)">
            Live Production Portfolio &middot; Solo Built
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight select-none mb-3">
          <span className="g-dqgs">ARKALON ECOSYSTEM</span>
          <br className="sm:hidden" />
          <span className="text-white sm:ml-3">SHOWCASE</span>
        </h1>

        <p className="text-xs sm:text-sm text-(--text-secondary) max-w-2xl leading-relaxed">
          Five live production web applications unified by custom
          cross-subdomain SSO, isolated PostgreSQL databases, real-time
          Server-Sent Events, deterministic puzzle engines, and BigInt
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

      {/* Desktop Walkthrough: Network Hub + Arkalon Labs (16:9) */}
      <section className="w-full max-w-3xl flex flex-col items-center mb-8 sm:mb-10">
        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-(--text-secondary) mb-2.5">
          01 &middot; Hub, AI Oracle &amp; Arkalon Labs (Desktop)
        </span>
        <div
          className="relative w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden border-2 bg-black shadow-2xl"
          style={{
            borderColor: 'var(--border-active)',
            boxShadow: '0 0 50px rgba(99, 102, 241, 0.15)'
          }}
        >
          <video
            controls
            playsInline
            preload="metadata"
            className="w-full h-full object-contain bg-black"
          >
            <source
              src="/brand/landscape-showcase.mp4#t=0.1"
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>

      {/* Mobile Walkthrough: RPS League + Arkalon Daily (Portrait) */}
      <section className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-[320px_1fr] items-center gap-8 mb-14 sm:mb-16">
        <div className="flex flex-col items-center">
          <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-(--text-secondary) mb-3">
            02 &middot; RPS League &amp; Daily (Mobile)
          </span>
          <div
            className="relative w-full max-w-75 sm:max-w-[320px] aspect-320/670 rounded-[2.2rem] overflow-hidden border-2 sm:border-4 bg-black shadow-2xl"
            style={{
              borderColor: 'var(--border-active)',
              boxShadow: '0 0 50px rgba(99, 102, 241, 0.2)'
            }}
          >
            <video
              controls
              playsInline
              preload="metadata"
              className="w-full h-full object-contain bg-black"
            >
              <source
                src="/brand/vertical-showcase.mp4#t=0.1"
                type="video/mp4"
              />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>

        <div
          className="rounded-xl border p-5 sm:p-6 flex flex-col gap-4"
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
          <ul className="flex flex-col gap-3 text-xs sm:text-sm text-(--text-secondary) leading-relaxed">
            <li>
              <strong className="text-white">Zero-friction SSO:</strong> Instant
              UUID, 3-word handle, and HMAC-signed session cookies across{' '}
              <code className="text-indigo-300 font-mono text-xs">
                .rpsleague.fi
              </code>
              .
            </li>
            <li>
              <strong className="text-white">Real-time &amp; BigInt:</strong>{' '}
              RPS League streams 5-second rounds via SSE and has processed 4M+
              matches; Labs scales exact BigInt math to{' '}
              <code className="text-indigo-300 font-mono text-xs">10^1000</code>
              .
            </li>
            <li>
              <strong className="text-white">Deterministic &amp; RAG:</strong>{' '}
              Daily generates identical UTC puzzles from HMAC-SHA256 seeds,
              while Network AI runs sub-2ms in-memory RAG with multi-model
              failover.
            </li>
            <li>
              <strong className="text-white">Shared Friends Package:</strong>{' '}
              <code className="text-indigo-300 font-mono text-xs">
                @alexdegerman/arkalonfriends
              </code>{' '}
              shares one friend list, block list, moderation queue and
              friends-only chat across all four apps, backed by the Network
              hub&apos;s secret-protected internal APIs.
            </li>
          </ul>
        </div>
      </section>

      {/* Nexus Walkthrough: public stats dashboard (16:9) */}
      <section className="w-full max-w-3xl flex flex-col items-center mb-14 sm:mb-16">
        <span className="text-[10px] font-mono font-bold uppercase tracking-[0.25em] text-(--text-secondary) mb-2.5">
          03 &middot; Arkalon Nexus Stats Dashboard
        </span>
        <div
          className="relative w-full aspect-video rounded-xl sm:rounded-2xl overflow-hidden border-2 bg-black shadow-2xl"
          style={{
            borderColor: 'var(--border-active)',
            boxShadow: '0 0 50px rgba(14, 165, 233, 0.15)'
          }}
        >
          <video
            controls
            playsInline
            preload="metadata"
            poster="/nexus-poster.jpg"
            className="w-full h-full object-contain bg-black"
          >
            <source src="/nexus.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </section>

      {/* Production Satellite Applications */}
      <section className="max-w-4xl w-full mb-14">
        <div className="text-center mb-5">
          <h2 className="text-xs font-mono font-bold uppercase tracking-[0.25em] text-(--text-muted)">
            Live Production Applications
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ShowcaseAppCard
            name="ARKALON NETWORK"
            titleClass="g-dqgs"
            category="SSO Hub & AI Oracle"
            description="Master identity authority issuing cryptographic mnemonic recovery codes, 3-word handles, dual-cookie root SSO, shared friends APIs, and in-memory RAG support."
            stack={['Next.js 16', 'HMAC SSO', 'Mistral RAG', 'PostgreSQL']}
            href="https://network.rpsleague.fi"
            repoHref="https://github.com/AlexDegerman/arkalon-network"
          />

          <ShowcaseAppCard
            name="RPS LEAGUE"
            titleClass="title-rps"
            category="Real-Time Arena"
            description="5-second prediction cycles with SSE event broadcasts, astronomical BigInt multiplier scaling, and synchronized World Boss raids."
            stack={['Express', 'SSE', 'BigInt', 'PostgreSQL']}
            href="https://rpsleague.fi"
            repoHref="https://github.com/AlexDegerman/rps-league-app"
          />

          <ShowcaseAppCard
            name="ARKALON DAILY"
            titleClass="title-daily"
            category="Deterministic Puzzle Platform"
            description="Five daily logic challenges generated from deterministic HMAC-SHA256 seeds with server-authoritative scoring and leaderboards."
            stack={['Next.js 16', 'HMAC-SHA256', 'Canvas', 'PostgreSQL']}
            href="https://daily.rpsleague.fi"
            repoHref="https://github.com/AlexDegerman/arkalon-daily"
          />

          <ShowcaseAppCard
            name="ARKALON LABS"
            titleClass="title-labs"
            category="BigInt Idle Engine"
            description="Research facility simulation with 20 equipment tiers, 44 research nodes, three nested prestige layers, and stepped offline progression."
            stack={['Next.js 16', 'BigInt', 'Offline Sim', 'PostgreSQL']}
            href="https://labs.rpsleague.fi"
            repoHref="https://github.com/AlexDegerman/arkalon-labs"
          />

          <ShowcaseAppCard
            name="ARKALON NEXUS"
            titleClass="title-nexus"
            category="Public Stats Dashboard"
            description="Anonymous, aggregate-only stats for the whole ecosystem, pulled every five minutes through one versioned contract, with small-group masking and no leaderboards."
            stack={['Next.js 16', 'zod', 'SVG Charts', 'PostgreSQL']}
            href="https://nexus.rpsleague.fi"
            repoHref="https://github.com/AlexDegerman/arkalon-nexus"
          />
        </div>

        <div className="mt-4 text-center text-[11px] font-mono text-(--text-muted) flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
          <span>
            Shared UI Package:{' '}
            <a
              href="https://github.com/AlexDegerman/arkalon-friends"
              target="_blank"
              rel="noopener noreferrer"
              className="text-indigo-300 hover:text-white hover:underline"
            >
              @alexdegerman/arkalonfriends
            </a>
          </span>
          {/* <span>&middot;</span>
          <span>
            Engine and upcoming game source private, walkthrough on request.
          </span> */}
        </div>
      </section>

      <footer className="w-full max-w-4xl border-t border-(--border-default) pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-(--text-muted)">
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
