'use client'

import { useState, useMemo, useEffect } from 'react'
import { PUBLIC_APPS } from '@/lib/registry/apps'
import { GENRE_FILTERS } from '@/constants/genres'
import { getAppInterestsAction } from '@/app/actions/getAppInterest'
import { AppCard } from './AppCard'
import { DirectoryNav } from './DirectoryNav'
import { ArkalonApp, InterestVote } from '@/types/registry'

const FEATURED_SLUG = 'labs'
const SHOW_GENRE_FILTERS: boolean = false

// Landscape previews are cropped in a half-width card, so they get a full row
function hasLandscapeVideo(app: ArkalonApp): boolean {
  return Boolean(app.previewMediaUrl) && app.previewOrientation !== 'portrait'
}

export function AppDirectory() {
  const [activeCategory, setActiveCategory] = useState<string>('all')
  // Visitor's hype votes for all cards, undefined while loading
  const [votes, setVotes] = useState<Record<string, InterestVote> | undefined>(
    undefined
  )

  // One lookup for every card instead of one server action per card
  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const res = await getAppInterestsAction()
        if (!cancelled) setVotes(res.votes)
      } catch {
        if (!cancelled) setVotes({})
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const voteFor = (slug: string): InterestVote | null | undefined =>
    votes === undefined ? undefined : (votes[slug] ?? null)

  const counts = useMemo(() => {
    const map: Record<string, number> = {}
    for (const filter of GENRE_FILTERS) {
      map[filter.id] = PUBLIC_APPS.filter((app) => filter.match(app)).length
    }
    return map
  }, [])

  const filteredApps = useMemo(() => {
    const activeFilter = GENRE_FILTERS.find((f) => f.id === activeCategory)
    const apps =
      !activeFilter || activeFilter.id === 'all'
        ? PUBLIC_APPS
        : PUBLIC_APPS.filter((app) => activeFilter.match(app))

    // Labs always first
    const featured = apps.find((a) => a.slug === FEATURED_SLUG)
    const rest = apps.filter((a) => a.slug !== FEATURED_SLUG)
    return featured ? [featured, ...rest] : rest
  }, [activeCategory])

  return (
    <div className="flex flex-col flex-1 min-w-0 w-full">
      {/* Nav row */}
      <div className="mb-3 sm:mb-4 flex items-center justify-between">
        <DirectoryNav />
      </div>

      {/* Sticky genre filter bar */}
      {SHOW_GENRE_FILTERS && (
        <div
          className="sticky top-0 z-30 -mx-4 px-4 py-3 mb-4"
          style={{
            backgroundColor: 'rgba(10, 10, 15, 0.85)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            borderBottom: '1px solid var(--border-default)'
          }}
        >
          <div
            className="flex items-center gap-2 overflow-x-auto arkalon-scroll pb-1"
            role="tablist"
            aria-label="Filter by genre"
          >
            {GENRE_FILTERS.map((filter) => {
              const isActive = activeCategory === filter.id
              return (
                <button
                  key={filter.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(filter.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[0.6875rem] font-semibold tracking-wider whitespace-nowrap transition-all duration-150 cursor-pointer shrink-0"
                  style={{
                    backgroundColor: isActive
                      ? 'var(--accent-network)'
                      : 'var(--bg-surface)',
                    color: isActive ? '#ffffff' : 'var(--text-secondary)',
                    border: isActive
                      ? '1px solid var(--accent-network)'
                      : '1px solid var(--border-default)',
                    fontFamily: 'var(--font-jetbrains-mono), monospace'
                  }}
                >
                  <span>{filter.label}</span>
                  <span
                    className="text-[0.5625rem] px-1 rounded"
                    style={{
                      backgroundColor: isActive
                        ? 'rgba(255,255,255,0.2)'
                        : 'var(--border-default)',
                      color: isActive ? '#ffffff' : 'var(--text-muted)'
                    }}
                  >
                    {counts[filter.id] ?? 0}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Featured card */}
      {filteredApps.find((a) => a.slug === FEATURED_SLUG) && (
        <section aria-label="Featured game" className="mb-6">
          <AppCard
            app={filteredApps.find((a) => a.slug === FEATURED_SLUG)!}
            featured
            index={0}
            initialVote={voteFor(FEATURED_SLUG)}
          />
        </section>
      )}

      {/* Game grid */}
      <section
        aria-label="Application directory"
        className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1"
      >
        {filteredApps
          .filter((a) => a.slug !== FEATURED_SLUG)
          .map((app, i) => (
            <AppCard
              key={app.slug}
              app={app}
              wide={hasLandscapeVideo(app)}
              index={i + 1}
              initialVote={voteFor(app.slug)}
            />
          ))}
      </section>

      {/* Ecosystem stats */}
      <div
        className="mt-8 rounded-lg border px-6 py-4 flex flex-wrap items-center justify-center gap-8"
        style={{
          backgroundColor: 'rgba(18, 18, 26, 0.6)',
          borderColor: 'var(--border-default)',
          backdropFilter: 'blur(8px)'
        }}
      >
        {[
          { label: 'GAMES', value: PUBLIC_APPS.length.toString() },
          {
            label: 'ONLINE',
            value: PUBLIC_APPS.filter(
              (a) => a.status === 'online'
            ).length.toString()
          },
          {
            label: 'IN DEV',
            value: PUBLIC_APPS.filter(
              (a) => a.status === 'development'
            ).length.toString()
          },
          {
            label: 'COMING',
            value: PUBLIC_APPS.filter(
              (a) => a.status === 'coming_soon'
            ).length.toString()
          }
        ].map((stat) => (
          <div key={stat.label} className="flex flex-col items-center gap-1">
            <span
              className="text-[1.25rem] font-black"
              style={{ color: 'var(--text-primary)' }}
            >
              {stat.value}
            </span>
            <span
              className="text-[0.5625rem] font-semibold tracking-[0.15em]"
              style={{
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-jetbrains-mono), monospace'
              }}
            >
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
