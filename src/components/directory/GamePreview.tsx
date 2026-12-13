'use client'

import { useRef, useEffect, useState } from 'react'
import type { AppPreviewSource } from '@/types/registry'

type Props = {
  app: AppPreviewSource
  featured?: boolean
}

export function GamePreview({ app, featured = false }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const [videoFailed, setVideoFailed] = useState(false)
  const [imageFailed, setImageFailed] = useState(false)

  const hasVideo = Boolean(app.previewMediaUrl) && !videoFailed
  const hasScreenshot = Boolean(app.screenshotUrl) && !imageFailed

  // Lazy autoplay via IntersectionObserver
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {})
        } else {
          video.pause()
        }
      },
      { threshold: 0.3 }
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [])

  const isPortrait = app.previewOrientation === 'portrait'

  // Portrait media gets a tall frame and is letterboxed instead of cropped
  const aspectClass = isPortrait
    ? 'aspect-3/4 sm:aspect-auto sm:h-104'
    : featured
      ? 'aspect-video'
      : 'aspect-4/3'
  const fitClass = isPortrait ? 'object-contain' : 'object-cover'
  const frameStyle = isPortrait
    ? {
        background:
          'radial-gradient(ellipse at 50% 40%, rgba(99, 102, 241, 0.22), transparent 70%), #05050a'
      }
    : undefined

  if (hasVideo) {
    return (
      <div
        ref={containerRef}
        className={`relative w-full ${aspectClass} overflow-hidden rounded-t-lg bg-black`}
        style={frameStyle}
      >
        <video
          ref={videoRef}
          src={app.previewMediaUrl}
          muted
          loop
          playsInline
          preload="none"
          poster={app.screenshotUrl}
          onError={() => setVideoFailed(true)}
          aria-label={`${app.name} preview`}
          className={`w-full h-full ${fitClass} transition-transform duration-500 ${isPortrait || featured ? '' : 'group-hover:scale-105'}`}
        />
      </div>
    )
  }

  if (hasScreenshot) {
    return (
      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-t-lg bg-black`}
        style={frameStyle}
      >
        <img
          src={app.screenshotUrl}
          alt={`${app.name} screenshot`}
          loading="lazy"
          onError={() => setImageFailed(true)}
          className={`w-full h-full ${fitClass} transition-transform duration-500 ${isPortrait || featured ? '' : 'group-hover:scale-105'}`}
        />
        {(app.status === 'development' || app.status === 'coming_soon') && (
          <div className="absolute bottom-0 inset-x-0 bg-black/70 px-3 py-1.5">
            <span
              className="text-[0.625rem] font-semibold tracking-widest uppercase"
              style={{
                color: 'var(--text-muted)',
                fontFamily: "var(--font-jetbrains-mono), monospace"
              }}
            >
              WORK IN PROGRESS
            </span>
          </div>
        )}
      </div>
    )
  }

  // No video or screenshot - atmospheric coming soon banner
  return (
    <div
      className={`relative w-full ${aspectClass} overflow-hidden rounded-t-lg flex items-center justify-center`}
      style={{ backgroundColor: '#08080d' }}
    >
      {/* Animated grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `
            linear-gradient(var(--accent-network) 1px, transparent 1px),
            linear-gradient(90deg, var(--accent-network) 1px, transparent 1px)
          `,
          backgroundSize: '32px 32px'
        }}
      />
      {/* Radial glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(99, 102, 241, 0.08), transparent 70%)'
        }}
      />
      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")"
        }}
      />
      <div className="flex flex-col items-center gap-3 z-10">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{
            border: '1px solid rgba(99, 102, 241, 0.3)',
            backgroundColor: 'rgba(99, 102, 241, 0.08)',
            boxShadow: '0 0 20px rgba(99, 102, 241, 0.1)'
          }}
        >
          <span
            className="text-sm font-black"
            style={{ color: 'var(--accent-network)', opacity: 0.6 }}
          >
            ?
          </span>
        </div>
        <span
          className="text-[0.625rem] font-semibold tracking-[0.2em]"
          style={{
            color: 'var(--text-muted)',
            fontFamily: "var(--font-jetbrains-mono), monospace",
            opacity: 0.7
          }}
        >
          COMING SOON
        </span>
      </div>
    </div>
  )
}
