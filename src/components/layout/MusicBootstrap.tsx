'use client'

import { useEffect } from 'react'
import { initBGM } from '@/app/stores/musicStore'

export function MusicBootstrap() {
  useEffect(() => {
    initBGM()
  }, [])

  return null
}
