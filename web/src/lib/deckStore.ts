import { createEmptySlots, defaultState } from '../data/defaultState'
import type { AppState, Profile, Settings } from '../types'

export interface DeckPersistence {
  load(): unknown
  save(state: AppState): void
}

export interface DeckStore {
  getState(): AppState
  subscribe(listener: () => void): () => void
  setActiveProfile(id: string): void
  saveProfile(profile: Profile): void
  addProfile(profile: Profile): void
  deleteProfile(id: string): { removed: boolean }
  resetCurrentProfile(): void
  replaceState(state: AppState): void
  setSettings(settings: Settings): void
  importProfile(profile: Profile): { mode: 'added' | 'replaced' }
}

function cloneState(state: AppState): AppState {
  return JSON.parse(JSON.stringify(state)) as AppState
}

function isAppState(value: unknown): value is Partial<AppState> {
  return !!value && typeof value === 'object'
}

function normalizeState(value: unknown): AppState {
  const fallback = cloneState(defaultState)
  if (!isAppState(value)) return fallback

  const next: AppState = {
    profiles: Array.isArray(value.profiles) && value.profiles.length > 0 ? (value.profiles as Profile[]) : fallback.profiles,
    activeProfileId: typeof value.activeProfileId === 'string' ? value.activeProfileId : fallback.activeProfileId,
    settings: { ...defaultState.settings, ...((value.settings as Partial<Settings>) || {}) },
  }

  const repaired = cloneState(next)
  const activeExists = repaired.profiles.some((p) => p.id === repaired.activeProfileId)
  if (!activeExists) repaired.activeProfileId = repaired.profiles[0].id
  return repaired
}

export function createDeckStore(persistence: DeckPersistence): DeckStore {
  let state: AppState = cloneState(defaultState)
  try {
    state = normalizeState(persistence.load())
  } catch {
    state = cloneState(defaultState)
  }

  const listeners = new Set<() => void>()

  const persist = (next: AppState) => {
    try {
      persistence.save(next)
    } catch {
      // ignore persistence failures; keep in-memory state working
    }
  }

  const emit = () => { listeners.forEach((l) => l()) }
  const update = (updater: (current: AppState) => AppState) => {
    state = normalizeState(updater(cloneState(state)))
    persist(state)
    emit()
  }

  return {
    getState() {
      return state
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    setActiveProfile(id) {
      update((s) => ({ ...s, activeProfileId: id }))
    },
    saveProfile(profile) {
      update((s) => ({ ...s, profiles: s.profiles.map((p) => (p.id === profile.id ? profile : p)) }))
    },
    addProfile(profile) {
      update((s) => ({ ...s, profiles: [...s.profiles, profile], activeProfileId: profile.id }))
    },
    deleteProfile(id) {
      const exists = state.profiles.some((p) => p.id === id)
      if (!exists) return { removed: false }
      update((s) => {
        const profiles = s.profiles.filter((p) => p.id !== id)
        return { ...s, profiles }
      })
      return { removed: true }
    },
    resetCurrentProfile() {
      update((s) => ({
        ...s,
        profiles: s.profiles.map((p) =>
          p.id === s.activeProfileId ? { ...p, slots: createEmptySlots() } : p,
        ),
      }))
    },
    replaceState(nextState) {
      update(() => nextState)
    },
    setSettings(settings) {
      update((s) => ({ ...s, settings }))
    },
    importProfile(profile) {
      const exists = state.profiles.some((p) => p.id === profile.id)
      update((s) => {
        const profiles = exists ? s.profiles.map((p) => (p.id === profile.id ? profile : p)) : [...s.profiles, profile]
        return { ...s, profiles, activeProfileId: profile.id }
      })
      return { mode: exists ? 'replaced' : 'added' }
    },
  }
}
