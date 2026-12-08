import type { Metadata, Viewport } from 'next'
import './globals.css'
import { UtmTracker } from '@/components/layout/UtmTracker'
import { IdentityBootstrap } from '@/components/layout/IdentityBootstrap'
import { FriendsBadgeProvider } from '@/components/friends/FriendsBadgeProvider'
import { MusicBootstrap } from '@/components/layout/MusicBootstrap'

export const viewport: Viewport = {
  themeColor: '#0a0a0f',
  colorScheme: 'dark'
}

export const metadata: Metadata = {
  title: 'Arkalon Network',
  description: 'The Arkalon application ecosystem.',
  manifest: '/manifest.json',
  openGraph: {
    title: 'Arkalon Network',
    description: 'The Arkalon application ecosystem.',
    url: 'https://network.rpsleague.fi',
    siteName: 'Arkalon Network',
    images: [
      {
        url: 'https://network.rpsleague.fi/brand/network.png',
        width: 1280,
        height: 720,
        alt: 'Arkalon Network'
      }
    ],
    locale: 'en_US',
    type: 'website'
  },
  icons: {
    icon: [
      {
        url: '/brand/arkalon-icon-32.svg',
        media: '(prefers-color-scheme: light)',
        type: 'image/svg+xml'
      },
      {
        url: '/brand/arkalon-emblem-mono-white.svg',
        media: '(prefers-color-scheme: dark)',
        type: 'image/svg+xml'
      }
    ],
    apple: [
      {
        url: '/brand/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png'
      }
    ]
  },
  appleWebApp: {
    capable: true,
    statusBarStyle: 'black-translucent',
    title: 'Arkalon Network'
  }
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=JetBrains+Mono:wght@600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen relative">
        <div className="metallic-sheen" aria-hidden="true" />
        <UtmTracker />
        <IdentityBootstrap />
        <FriendsBadgeProvider>{children}</FriendsBadgeProvider>
      </body>
    </html>
  )
}
