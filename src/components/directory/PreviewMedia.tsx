'use client'

import { useRef, useState, useEffect, useCallback } from 'react'
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize2,
  Minimize2
} from 'lucide-react'
import { useMusicStore } from '@/app/stores/musicStore'

type Props = {
  url: string
  appName: string
  variant?: 'portrait' | 'landscape'
  large?: boolean
  autoPlay?: boolean
  fullscreenRef?: React.RefObject<(() => void) | null>
}

function formatTime(seconds: number): string {
  if (isNaN(seconds) || seconds === 0) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export function PreviewMedia({
  url,
  appName,
  variant = 'portrait',
  large = false,
  autoPlay = false,
  fullscreenRef
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const bgmInterruptedByVideo = useRef(false)

  const interruptBgm = useCallback(() => {
    const musicState = useMusicStore.getState()
    if (musicState.isPlaying && !musicState.isMuted) {
      bgmInterruptedByVideo.current = true
      musicState.setIsPlaying(false)
    }
  }, [])

  const restoreBgm = useCallback(() => {
    if (bgmInterruptedByVideo.current) {
      useMusicStore.getState().setIsPlaying(true)
      bgmInterruptedByVideo.current = false
    }
  }, [])

  useEffect(() => {
    return () => {
      restoreBgm()
    }
  }, [restoreBgm])

  // Track fullscreen state changes (e.g. user presses Escape)
  useEffect(() => {
    const handleFsChange = () => {
      const fs = Boolean(document.fullscreenElement)
      setIsFullscreen(fs)
      if (!fs && variant === 'landscape') {
        screen.orientation?.unlock?.()
      }
    }
    document.addEventListener('fullscreenchange', handleFsChange)
    return () =>
      document.removeEventListener('fullscreenchange', handleFsChange)
  }, [variant])
  useEffect(() => {
    if (!autoPlay) return
    const video = videoRef.current
    if (!video) return
    video.muted = false
    setIsMuted(false)
    video.play().catch(() => {})
  }, [autoPlay])

  const togglePlay = useCallback(() => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.muted = false
      setIsMuted(false)
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [])

  const toggleSound = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation()
      const video = videoRef.current
      if (!video) return

      const nextMuted = !video.muted
      video.muted = nextMuted
      setIsMuted(nextMuted)

      if (!nextMuted) {
        if (!video.paused) {
          interruptBgm()
        }
      } else {
        restoreBgm()
      }
    },
    [interruptBgm, restoreBgm]
  )

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value)
    if (videoRef.current) {
      videoRef.current.currentTime = time
      setCurrentTime(time)
    }
  }

  const handleFullscreen = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation()
      const container = containerRef.current
      const video = videoRef.current
      if (!container || !video) return

      if (!document.fullscreenElement) {
        if (container.requestFullscreen) {
          container
            .requestFullscreen()
            .then(() => {
              if (variant === 'landscape') {
                const orientation = screen.orientation as ScreenOrientation & {
                  lock?: (
                    orientation: 'landscape' | 'portrait'
                  ) => Promise<void>
                }
                orientation?.lock?.('landscape')?.catch(() => {})
              }
            })
            .catch(() => {})
        } else if (
          (video as HTMLVideoElement & { webkitEnterFullscreen?: () => void })
            .webkitEnterFullscreen
        ) {
          ;(video as HTMLVideoElement & { webkitEnterFullscreen?: () => void })
            .webkitEnterFullscreen!()
        }
      } else {
        if (document.exitFullscreen) {
          document.exitFullscreen().catch(() => {})
        }
      }
    },
    [variant]
  )

  useEffect(() => {
    if (fullscreenRef) {
      fullscreenRef.current = () => handleFullscreen()
    }
    return () => {
      if (fullscreenRef) {
        fullscreenRef.current = null
      }
    }
  }, [fullscreenRef, handleFullscreen])

  return (
    <div
      ref={containerRef}
      onClick={togglePlay}
      className={`relative ${
        isFullscreen
          ? 'w-full h-dvh max-w-none flex items-center justify-center rounded-none border-0'
          : `${
              variant === 'landscape'
                ? 'w-full aspect-video'
                : large
                  ? 'h-[80dvh] aspect-320/670 max-w-full'
                  : 'w-40 sm:w-52 aspect-320/670 max-w-full'
            } rounded-xl border shadow-xl`
      } overflow-hidden cursor-pointer group select-none bg-black`}
      style={{
        borderColor: isFullscreen ? 'transparent' : 'var(--border-active)'
      }}
    >
      <video
        ref={videoRef}
        src={url}
        aria-label={`${appName} preview`}
        loop
        playsInline
        preload="metadata"
        onPlay={() => {
          setIsPlaying(true)
          if (!videoRef.current?.muted) {
            interruptBgm()
          }
        }}
        onPause={() => {
          setIsPlaying(false)
          restoreBgm()
        }}
        onTimeUpdate={() => setCurrentTime(videoRef.current?.currentTime || 0)}
        onLoadedMetadata={() => setDuration(videoRef.current?.duration || 0)}
        className="w-full h-full object-contain block"
      >
        Your browser does not support the video tag.
      </video>

      {/* Center play icon when paused */}
      {!isPlaying && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/40 z-10 pointer-events-none">
          <div className="p-3 rounded-full bg-black/70 text-white shadow-lg">
            <Play size={22} fill="currentColor" />
          </div>
        </div>
      )}

      {/* Bottom control bar */}
      <div
        onClick={(e) => e.stopPropagation()}
        className={`absolute bottom-0 inset-x-0 bg-linear-to-t from-black/95 via-black/70 to-transparent px-2.5 z-20 flex flex-col gap-1 ${
          isFullscreen ? 'pt-4 pb-2' : 'pt-2.5 pb-1.5 sm:pt-4 sm:pb-2'
        }`}
      >
        {/* Scrubber slider */}
        <input
          type="range"
          min={0}
          max={duration || 100}
          step={0.1}
          value={currentTime}
          onChange={handleSeek}
          aria-label="Seek video"
          className="w-full h-1 bg-white/30 rounded-lg appearance-none cursor-pointer accent-indigo-400"
        />

        {/* Control buttons & Duration */}
        <div className="flex items-center justify-between text-[10px] text-zinc-300 font-mono pt-0.5">
          <div className="flex items-center gap-2 text-white">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
              className="hover:text-indigo-400 transition-colors p-0.5"
            >
              {isPlaying ? (
                <Pause size={12} fill="currentColor" />
              ) : (
                <Play size={12} fill="currentColor" />
              )}
            </button>

            <button
              type="button"
              onClick={toggleSound}
              aria-label={isMuted ? 'Unmute video' : 'Mute video'}
              className="hover:text-indigo-400 transition-colors p-0.5"
            >
              {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
            </button>

            <button
              type="button"
              onClick={handleFullscreen}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Open fullscreen'}
              className="hover:text-indigo-400 transition-colors p-0.5"
            >
              {isFullscreen ? <Minimize2 size={12} /> : <Maximize2 size={12} />}
            </button>
          </div>

          <span className="text-[9px] sm:text-[10px] tabular-nums shrink-0">
            {formatTime(currentTime)}
            <span className="hidden min-[380px]:inline">
              {' '}
              / {formatTime(duration)}
            </span>
          </span>
        </div>
      </div>
    </div>
  )
}
