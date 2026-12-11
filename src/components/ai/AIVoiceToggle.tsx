'use client'

import { Volume2, VolumeX } from 'lucide-react'
import { useUiStore } from '@/app/stores/uiStore'
import {
  cancelArkalonSpeech,
  primeArkalonVoices,
  unlockArkalon
} from '@/lib/arkalonTTS'

export function AiVoiceToggle() {
  const voiceEnabled = useUiStore((s) => s.aiVoiceEnabled)
  const setVoiceEnabled = useUiStore((s) => s.setAiVoiceEnabled)

  const handleToggle = () => {
    const next = !voiceEnabled
    if (next) {
      unlockArkalon()
      primeArkalonVoices()
    } else {
      cancelArkalonSpeech()
    }
    setVoiceEnabled(next)
  }

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-pressed={voiceEnabled}
      aria-label={
        voiceEnabled
          ? 'Disable Arkalon text-to-speech'
          : 'Enable Arkalon text-to-speech'
      }
      title={voiceEnabled ? 'Arkalon TTS on' : 'Arkalon TTS off'}
      className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-xs font-semibold tracking-wider transition-colors duration-150 shrink-0 cursor-pointer"
      style={{
        backgroundColor: voiceEnabled
          ? 'rgba(99, 102, 241, 0.15)'
          : 'var(--bg-surface)',
        border: voiceEnabled
          ? '1px solid var(--accent-network)'
          : '1px solid var(--border-default)',
        color: voiceEnabled ? '#ffffff' : 'var(--text-secondary)',
        boxShadow: voiceEnabled ? '0 0 12px rgba(99, 102, 241, 0.35)' : 'none',
        fontFamily: "var(--font-jetbrains-mono), monospace"
      }}
    >
      {voiceEnabled ? <Volume2 size={13} /> : <VolumeX size={13} />}
      <span className="inline-block w-[8ch] text-left whitespace-nowrap">
        {voiceEnabled ? 'TTS ON' : 'TTS OFF'}
      </span>
    </button>
  )
}
