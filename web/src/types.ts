export type SlotType = 'app' | 'shortcut'

export interface Slot {
  id: string
  label: string
  type: SlotType
  target: string
  icon: string
}

export interface Profile {
  id: string
  name: string
  icon: string
  color: string
  slots: Slot[]
}

export interface Settings {
  notifications: boolean
  darkMode: boolean
  bridgeEnabled: boolean
  bridgeUrl: string
  bridgeToken: string
}

export interface AppState {
  profiles: Profile[]
  activeProfileId: string
  settings: Settings
}

export type Page = 'launch' | 'landing' | 'configuration' | 'add-profile' | 'manage-profiles' | 'settings'
