'use client'

import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X, Maximize2 } from 'lucide-react'
import { PreviewMedia } from '../directory/PreviewMedia'

type Props = {
  url: string
  appName: string
  variant: 'portrait' | 'landscape'
  onClose: () => void
}

export function TrailerModal({ url, appName, variant, onClose }: Props) {
  const fullscreenRef = useRef<(() => void) | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [onClose])

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${appName} full video`}
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`flex flex-col items-end gap-2 ${
          variant === 'landscape' ? 'w-full max-w-4xl' : 'w-fit max-w-full'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2">
          {variant === 'landscape' && (
            <button
              type="button"
              onClick={() => fullscreenRef.current?.()}
              aria-label="Fullscreen video"
              className="sm:hidden inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 border text-[0.6875rem] font-semibold tracking-wider transition-colors hover:bg-(--bg-surface-hover) cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-active)',
                color: '#ffffff',
                fontFamily: "var(--font-jetbrains-mono), monospace"
              }}
            >
              <Maximize2 size={13} />
              <span>FULLSCREEN</span>
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close video"
            className="rounded-lg p-1.5 border transition-colors hover:bg-(--bg-surface-hover) cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-active)',
              color: '#ffffff'
            }}
          >
            <X size={16} />
          </button>
        </div>
        <PreviewMedia
          url={url}
          appName={appName}
          variant={variant}
          large
          autoPlay
          fullscreenRef={fullscreenRef}
        />
      </div>
    </div>,
    document.body
  )
}
