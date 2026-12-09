'use client'
import { create } from 'zustand'

type PopupMessage = {
  id: string
  text: string
  variant: 'info' | 'success' | 'error'
}

type UiState = {
  settingsPanelOpen: boolean
  friendsDrawerOpen: boolean
  popupQueue: PopupMessage[]
  showWelcomeModal: boolean
  showNewsModal: boolean
  aiVoiceEnabled: boolean
  setSettingsPanelOpen: (open: boolean) => void
  setFriendsDrawerOpen: (open: boolean) => void
  pushPopup: (popup: Omit<PopupMessage, 'id'>) => void
  dismissPopup: (id: string) => void
  setShowWelcomeModal: (open: boolean) => void
  setShowNewsModal: (open: boolean) => void
  setAiVoiceEnabled: (enabled: boolean) => void
}

export const useUiStore = create<UiState>((set) => ({
  settingsPanelOpen: false,
  friendsDrawerOpen: false,
  popupQueue: [],
  showWelcomeModal: false,
  showNewsModal: false,
  aiVoiceEnabled: false,
  setSettingsPanelOpen: (open) => set({ settingsPanelOpen: open }),
  setFriendsDrawerOpen: (open) => set({ friendsDrawerOpen: open }),
  pushPopup: (popup) =>
    set((state) => ({
      popupQueue: [...state.popupQueue, { ...popup, id: crypto.randomUUID() }]
    })),
  dismissPopup: (id) =>
    set((state) => ({
      popupQueue: state.popupQueue.filter((p) => p.id !== id)
    })),
  setShowWelcomeModal: (open) => set({ showWelcomeModal: open }),
  setShowNewsModal: (open) => set({ showNewsModal: open }),
  setAiVoiceEnabled: (enabled) => set({ aiVoiceEnabled: enabled })
}))