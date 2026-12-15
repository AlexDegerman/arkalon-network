'use client'

import { memo, useState, useEffect } from 'react'
import { StatusBadge } from './StatusBadge'
import { GamePreview } from './GamePreview'
import { CtaButton } from './CtaButton'
import { HypeSelector } from './HypeSelector'
import { Play } from 'lucide-react'
import { ArkalonApp, InterestVote } from '@/types/registry'
import { TrailerModal } from '../modals/TrailerModal'

type Props = {
  app: ArkalonApp
  featured?: boolean
  // Full-row card with the spotlight layout, without the featured badge
  wide?: boolean
  index?: number
  // Visitor's hype vote; undefined while loading
  initialVote?: InterestVote | null
}

const APP_TITLE_STYLES: Record<string, string> = {
  rps: 'title-rps',
  daily: 'title-daily',
  labs: 'title-labs',
  farms: 'title-farms',
  'tower-defense': 'title-tower-defense',
  breach: 'title-breach',
  realms: 'title-realms',
  'chaos-racing': 'title-chaos-racing',
  market: 'title-market',
  dungeons: 'title-dungeons',
  nexus: 'title-nexus',
  party: 'title-party',
  colony: 'title-colony',
  arena: 'title-arena',
  dreadwood: 'title-dreadwood',
  raids: 'title-raids',
  auction: 'title-auction',
  dispatch: 'title-dispatch'
}

function AppCardInner({
  app,
  featured = false,
  wide = false,
  index = 0,
  initialVote
}: Props) {
  const isWide = featured || wide
  const [badgeVisible, setBadgeVisible] = useState(false)
  const [trailerOpen, setTrailerOpen] = useState(false)

  useEffect(() => {
    if (!app.badge?.type) return
    try {
      const seen = localStorage.getItem(`arkalon_seen_app_badge_${app.slug}`)
      if (seen !== app.badge.id) {
        setBadgeVisible(true)
      }
    } catch {}
  }, [app.badge, app.slug])

  const handleCtaClick = () => {
    if (!app.badge?.type) return
    setBadgeVisible(false)
    try {
      localStorage.setItem(`arkalon_seen_app_badge_${app.slug}`, app.badge.id)
    } catch {}
  }

  const isUpdated = app.badge?.type === 'updated'
  const isDev = app.status === 'development'
  const isComingSoon = app.status === 'coming_soon'
  const isMuted = isDev || isComingSoon

  return (
    <article
      className={`w-full rounded-lg border overflow-hidden transition-all duration-300 group hover:z-10 ${
        isWide ? 'lg:grid lg:grid-cols-[3fr_2fr]' : 'hover:scale-[1.02]'
      } ${wide && !featured ? 'sm:col-span-2' : ''}`}
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-default)',
        opacity: isMuted ? 0.7 : 1,
        boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        transition:
          'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
        animation: 'card-enter 0.4s ease-out both',
        animationDelay: `${index * 60}ms`
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = 'var(--accent-network)'
        e.currentTarget.style.boxShadow =
          '0 4px 24px rgba(99, 102, 241, 0.25), 0 0 0 1px rgba(99, 102, 241, 0.15)'
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = 'var(--border-default)'
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.3)'
      }}
    >
      {/* Media area */}
      <div
        className={`relative ${app.fullVideoUrl ? 'cursor-pointer group/media' : ''}`}
        onClick={app.fullVideoUrl ? () => setTrailerOpen(true) : undefined}
      >
        <GamePreview app={app} featured={isWide} />

        {/* Bottom gradient fade for depth */}
        {app.previewOrientation !== 'portrait' && (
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

        {/* Dev ribbon */}
        {isDev && (
          <div
            className="absolute bottom-0 inset-x-0 px-3 py-1.5 z-10"
            style={{ backgroundColor: 'rgba(245, 158, 11, 0.12)' }}
          >
            <span
              className="text-[0.625rem] font-semibold tracking-widest uppercase"
              style={{
                color: 'var(--status-development)',
                fontFamily: 'var(--font-jetbrains-mono), monospace'
              }}
            >
              IN DEVELOPMENT
            </span>
          </div>
        )}
      </div>

      {/* Card body */}
      <div
        className={`px-4 py-3.5 flex flex-col gap-2.5 relative ${
          isWide ? 'lg:px-8 lg:py-6 lg:justify-center lg:gap-4' : ''
        }`}
        style={{
          background:
            'linear-gradient(to bottom, var(--bg-surface), rgba(10, 10, 15, 0.5))'
        }}
      >
        {/* Title */}
        <div className="flex items-center gap-2 flex-wrap">
          {app.logoUrl && (
            <img
              src={app.logoUrl}
              alt=""
              aria-hidden="true"
              width={isWide ? 32 : 26}
              height={isWide ? 32 : 26}
              className={`${isWide ? 'size-8' : 'size-6.5'} shrink-0 rounded-md`}
            />
          )}
          <h3
            className={`${isWide ? 'text-[1.25rem]' : 'text-[1.0625rem]'} font-black leading-snug tracking-wide ${APP_TITLE_STYLES[app.slug] ?? ''}`}
          >
            {app.name.toUpperCase()}
          </h3>
          {badgeVisible && app.badge?.type && (
            <span
              className="text-[9px] font-mono font-black uppercase px-1.5 py-0.5 rounded border leading-none"
              style={{
                backgroundColor: isUpdated
                  ? 'rgba(245, 158, 11, 0.15)'
                  : 'rgba(34, 197, 94, 0.15)',
                color: isUpdated
                  ? 'var(--status-development)'
                  : 'var(--status-online)',
                borderColor: isUpdated
                  ? 'rgba(245, 158, 11, 0.35)'
                  : 'rgba(34, 197, 94, 0.35)'
              }}
            >
              {isUpdated ? 'UPDATED' : 'NEW'}
            </span>
          )}
          {featured && (
            <span
              className="text-[0.5625rem] font-mono font-black uppercase px-2 py-0.5 rounded-full leading-none"
              style={{
                background:
                  'linear-gradient(135deg, var(--accent-network), #a78bfa)',
                color: '#ffffff',
                letterSpacing: '0.1em'
              }}
            >
              MOST POPULAR
            </span>
          )}
          <div className="ml-auto">
            <StatusBadge status={app.status} />
          </div>
        </div>
        {/* Description */}
        <p
          className={`text-[0.8125rem] leading-relaxed ${
            isWide ? 'lg:text-[0.9375rem]' : ''
          }`}
          style={{ color: 'var(--text-secondary)' }}
        >
          {isWide && app.extendedDescription ? (
            <>
              <span className="lg:hidden">{app.shortDescription}</span>
              <span className="hidden lg:inline">
                {app.extendedDescription}
              </span>
            </>
          ) : (
            app.shortDescription
          )}
        </p>

        {/* Actions row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <CtaButton
            label={app.ctaLabel}
            route={app.route}
            onClick={handleCtaClick}
          />
          <HypeSelector appSlug={app.slug} initialVote={initialVote} />
        </div>
      </div>
      {trailerOpen && app.fullVideoUrl && (
        <TrailerModal
          url={app.fullVideoUrl}
          appName={app.name}
          variant={
            app.previewOrientation === 'portrait' ? 'portrait' : 'landscape'
          }
          onClose={() => setTrailerOpen(false)}
        />
      )}
    </article>
  )
}

export const AppCard = memo(AppCardInner)
