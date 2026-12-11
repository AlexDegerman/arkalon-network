'use client'

import { useEffect, useState } from 'react'
import { getFeedbackUnreadAction } from '@/app/actions/myFeedback'

const READ_EVENT = 'arkalon:feedback-read'

export function notifyFeedbackRead(): void {
  window.dispatchEvent(new Event(READ_EVENT))
}

// Replies are rare, so this refreshes on mount, tab focus and after reading instead of polling
export function useFeedbackUnread(): number {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let cancelled = false
    const refresh = () => {
      getFeedbackUnreadAction()
        .then((value) => {
          if (!cancelled) setCount(value)
        })
        .catch(() => {})
    }
    const handleVisibility = () => {
      if (document.visibilityState === 'visible') refresh()
    }

    refresh()
    document.addEventListener('visibilitychange', handleVisibility)
    window.addEventListener(READ_EVENT, refresh)
    return () => {
      cancelled = true
      document.removeEventListener('visibilitychange', handleVisibility)
      window.removeEventListener(READ_EVENT, refresh)
    }
  }, [])

  return count
}
