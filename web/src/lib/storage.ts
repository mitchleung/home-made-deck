import type { AppState } from '../types'
import type { DeckPersistence } from './deckStore'

const STORAGE_KEY = 'homemadedeck-state-v1'

export const localStoragePersistence: DeckPersistence = {
  load(): unknown {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) return null
      return JSON.parse(raw) as unknown
    } catch {
      return null
    }
  },
  save(state: AppState) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  },
}
