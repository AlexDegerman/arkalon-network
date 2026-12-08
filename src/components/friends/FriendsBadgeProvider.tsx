'use client'

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback
} from 'react'
import { getPendingCount } from '@/app/actions/friends'

const FriendsBadgeContext = createContext<number>(0)

export function useFriendsBadge() {
  return useContext(FriendsBadgeContext)
}

export function FriendsBadgeProvider({
  children
}: {
  children: React.ReactNode
}) {
  const [count, setCount] = useState(0)

  const refresh = useCallback(async () => {
    try {
      const c = await getPendingCount()
      setCount(c)
    } catch {}
  }, [])

  useEffect(() => {
    refresh()
    const interval = setInterval(refresh, 60_000)
    return () => clearInterval(interval)
  }, [refresh])

  return (
    <FriendsBadgeContext.Provider value={count}>
      {children}
    </FriendsBadgeContext.Provider>
  )
}
