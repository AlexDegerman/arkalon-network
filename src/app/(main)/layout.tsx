import { IdentityBootstrap } from '@/components/layout/IdentityBootstrap'
import { MusicBootstrap } from '@/components/layout/MusicBootstrap'
import { FriendsBridge } from '@/components/friends/FriendsBridge'

// Player shell: identity, music and friends run only on app routes
export default function MainLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <IdentityBootstrap />
      <MusicBootstrap />
      <FriendsBridge />
      {children}
    </>
  )
}
