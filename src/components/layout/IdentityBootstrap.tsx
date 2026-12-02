'use client'
import { useEffect, useRef, useCallback } from 'react'
import { useUiStore } from '@/app/stores/uiStore'
import { validateSessionAction } from '@/app/actions/validateSession'
import { createCoreIdentityAction } from '@/app/actions/createCoreIdentity'
import { WelcomeModal } from '@/components/modals/WelcomeModal'
import { NewsModal } from '@/components/modals/NewsModal'
import { NEWS_VERSION } from '@/constants/news'

export function IdentityBootstrap() {
  const setShowWelcomeModal = useUiStore((s) => s.setShowWelcomeModal)
  const setShowNewsModal = useUiStore((s) => s.setShowNewsModal)
  const showNewsModal = useUiStore((s) => s.showNewsModal)

  const bootstrapped = useRef(false)

  const ensureIdentity = useCallback(async () => {
    try {
      const session = await validateSessionAction()
      if (!session.valid) {
        await createCoreIdentityAction()
      }

      if (typeof window !== 'undefined') {
        const hasWelcomed = localStorage.getItem('arkalon_welcomed') === '1'
        if (!hasWelcomed) {
          setShowWelcomeModal(true)
        } else {
          const seenNewsVersion = localStorage.getItem('arkalon_news_seen')
          if (seenNewsVersion !== NEWS_VERSION) {
            setTimeout(() => {
              setShowNewsModal(true)
            }, 600)
          }
        }
      }
    } catch (err) {
      console.error('[IdentityBootstrap] Auto-provisioning failed:', err)
    }
  }, [setShowWelcomeModal, setShowNewsModal])

  useEffect(() => {
    if (bootstrapped.current) return
    bootstrapped.current = true
    ensureIdentity()
  }, [ensureIdentity])

  const handleNewsClose = () => {
    setShowNewsModal(false)
    if (typeof window !== 'undefined') {
      localStorage.setItem('arkalon_news_seen', NEWS_VERSION)
    }
  }

  return (
    <>
      <WelcomeModal />
      {showNewsModal && <NewsModal onClose={handleNewsClose} />}
    </>
  )
}
