import type { AppState, Profile, Slot } from '../types'

export type ExportPayload =
  | { version: 1; kind: 'profile'; exportedAt: string; profile: Profile }
  | { version: 1; kind: 'state'; exportedAt: string; state: AppState }

function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

function stamp() {
  return new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-')
}

export function readFileText(file: File): Promise<string> {
  if (typeof file.text === 'function') return file.text()
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(typeof reader.result === 'string' ? reader.result : '')
    reader.onerror = () => reject(reader.error || new Error('Failed to read file.'))
    reader.readAsText(file)
  })
}

export function exportProfile(profile: Profile) {
  const payload: ExportPayload = {
    version: 1,
    kind: 'profile',
    exportedAt: new Date().toISOString(),
    profile,
  }
  downloadJson(`homemadedeck-profile-${profile.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${stamp()}.json`, payload)
}

export function exportState(state: AppState) {
  const payload: ExportPayload = {
    version: 1,
    kind: 'state',
    exportedAt: new Date().toISOString(),
    state,
  }
  downloadJson(`homemadedeck-config-${stamp()}.json`, payload)
}

function isSlot(v: unknown): v is Slot {
  return !!v && typeof v === 'object' && typeof (v as any).id === 'string' && typeof (v as any).label === 'string'
    && ((v as any).type === 'app' || (v as any).type === 'shortcut')
    && typeof (v as any).target === 'string' && typeof (v as any).icon === 'string'
}

function isProfile(v: unknown): v is Profile {
  return !!v && typeof v === 'object' && typeof (v as any).id === 'string' && typeof (v as any).name === 'string'
    && typeof (v as any).icon === 'string' && typeof (v as any).color === 'string'
    && Array.isArray((v as any).slots) && (v as any).slots.every(isSlot)
}

function isAppState(v: unknown): v is AppState {
  return !!v && typeof v === 'object' && Array.isArray((v as any).profiles) && (v as any).profiles.every(isProfile)
    && typeof (v as any).activeProfileId === 'string' && !!(v as any).settings && typeof (v as any).settings === 'object'
}

export function parseImport(text: string): { kind: 'profile'; profile: Profile } | { kind: 'state'; state: AppState } {
  const parsed = JSON.parse(text)
  if (parsed?.kind === 'profile' && isProfile(parsed.profile)) return { kind: 'profile', profile: parsed.profile }
  if (parsed?.kind === 'state' && isAppState(parsed.state)) return { kind: 'state', state: parsed.state }
  if (isProfile(parsed)) return { kind: 'profile', profile: parsed }
  if (isAppState(parsed)) return { kind: 'state', state: parsed }
  throw new Error('Unrecognized import file format.')
}
