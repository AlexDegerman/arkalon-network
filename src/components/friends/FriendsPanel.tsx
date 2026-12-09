'use client'

import { FriendList } from '@alexdegerman/arkalonfriends'
import * as friends from '@/app/actions/friends'

export function FriendsPanel({ className = '' }: { className?: string }) {
  return <FriendList {...friends} app="network" className={className} />
}
