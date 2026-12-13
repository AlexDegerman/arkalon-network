'use client'

import { useState } from 'react'
import { ArrowUpRight, Code2, Play } from 'lucide-react'
import { GamePreview } from '@/components/directory/GamePreview'
import { StatusBadge } from '@/components/directory/StatusBadge'
import { TrailerModal } from '@/components/modals/TrailerModal'
import type { ShowcaseApp } from '@/types/registry'

type Props = {
  app: ShowcaseApp
  index?: number
}

export function ShowcaseCard({ app, index = 0 }: Props) {
  const [trailerOpen, setTrailerOpen] = useState(false)

  const isPortrait = app.previewOrientation === 'portrait'
  const isWide = app.wide === true

  return (
    <article
      className={`w-full rounded-lg border overflow-hidden bg-(--bg-surface) border-(--border-default) shadow-[0_2px_8px_rgba(0,0,0,0.3)] transition-[border-color,box-shadow] duration-300 hover:border-(--accent-network) hover:shadow-[0_4px_24px_rgba(99,102,241,0.25),0_0_0_1px_rgba(99,102,241,0.15)] ${
        isWide ? 'sm:col-span-2 lg:grid lg:grid-cols-[3fr_2fr]' : ''
      }`}
      style={{
        animation: 'card-enter 0.4s ease-out both',
        animationDelay: `${index * 60}ms`
      }}
    >
      {/* Media area */}
      <div
        className={`relative ${app.fullVideoUrl ? 'cursor-pointer group/media' : ''}`}
        onClick={app.fullVideoUrl ? () => setTrailerOpen(true) : undefined}
      >
        {/* Landscape media keeps 16:9 in half-width cards instead of cropping */}
        <GamePreview app={app} featured={!isPortrait} />

        {/* Bottom gradient fade for depth */}
        {!isPortrait && (
          <div
            className={`absolute bottom-0 inset-x-0 h-16 pointer-events-none z-1 ${isWide ? 'lg:hidden' : ''}`}
            style={{
              background:
                'linear-gradient(to top, var(--bg-surface), transparent)'
            }}
          />
        )}

        {app.fullVideoUrl && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setTrailerOpen(true)
            }}
            className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-[0.625rem] font-semibold tracking-wider cursor-pointer transition-transform duration-150 group-hover/media:scale-105"
            style={{
              backgroundColor: 'rgba(0, 0, 0, 0.7)',
              color: '#ffffff',
              backdropFilter: 'blur(8px)',
              fontFamily: 'var(--font-jetbrains-mono), monospace'
            }}
          >
            <Play size={10} />
            WATCH FULL
          </button>
        )}
      </div>

      {/* Card body */}
      <div
        className={`px-4 py-3.5 flex flex-col gap-2.5 ${
          isWide ? 'lg:px-8 lg:py-6 lg:justify-center lg:gap-4' : ''
        }`}
        style={{
          background:
            'linear-gradient(to bottom, var(--bg-surface), rgba(10, 10, 15, 0.5))'
        }}
      >
        {/* Category and status share a row so the title never wraps around the badge */}
        <div className="flex items-center justify-between gap-3">
          <span
            className="text-[0.625rem] font-semibold tracking-[0.15em] sm:tracking-[0.2em] uppercase"
            style={{
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-jetbrains-mono), monospace'
            }}
          >
            {app.category}
          </span>
          <StatusBadge status={app.status} />
        </div>

        {/* Title */}
        <div className="flex items-center gap-2 min-w-0">
          {app.logoUrl && (
            <img
              src={app.logoUrl}
              alt=""
              aria-hidden="true"
              width={32}
              height={32}
              className={`size-6.5 ${isWide ? 'lg:size-8' : ''} shrink-0 rounded-md`}
            />
          )}
          <h3
            className={`text-[1.0625rem] ${isWide ? 'lg:text-[1.25rem]' : ''} font-black leading-snug tracking-wide ${app.titleClass}`}
          >
            {app.name.toUpperCase()}
          </h3>
        </div>

        {/* Description */}
        <p
          className={`text-[0.8125rem] leading-relaxed ${
            isWide ? 'lg:text-[0.9375rem]' : ''
          }`}
          style={{ color: 'var(--text-secondary)' }}
        >
          {app.techDescription}
        </p>

        {/* Stack */}
        <div className="flex flex-wrap gap-1.5">
          {app.stack.map((tech) => (
            <span
              key={tech}
              className="text-[10px] font-mono px-2 py-0.5 rounded border border-(--border-default) text-(--text-secondary) bg-(--bg-primary)"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Actions row */}
        <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono font-bold">
          {app.liveUrl && (
            <a
              href={app.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-indigo-300 hover:text-white transition-colors"
            >
              <span>OPEN LIVE APP</span>
              <ArrowUpRight size={14} />
            </a>
          )}
          <a
            href={app.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-(--border-default) bg-(--bg-primary) text-(--text-secondary) hover:text-white hover:border-(--border-active) transition-colors"
          >
            <Code2 size={13} />
            <span>SOURCE</span>
          </a>
        </div>
      </div>

      {trailerOpen && app.fullVideoUrl && (
        <TrailerModal
          url={app.fullVideoUrl}
          appName={app.name}
          variant={isPortrait ? 'portrait' : 'landscape'}
          onClose={() => setTrailerOpen(false)}
        />
      )}
    </article>
  )
}
