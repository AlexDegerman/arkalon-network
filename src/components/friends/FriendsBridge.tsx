'use client'

import {
  useFriendsSummary,
  usePresenceHeartbeat
} from '@alexdegerman/arkalonfriends'
import { getSummary, reportPresence } from '@/app/actions/friends'

// Keeps one shared heartbeat and summary poller alive on every page
export function FriendsBridge() {
  usePresenceHeartbeat(reportPresence)
  useFriendsSummary(getSummary)
  return null
}
