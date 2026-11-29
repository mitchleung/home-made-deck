import { useEffect, useState, useSyncExternalStore } from 'react'
import { SideMenu } from './components/SideMenu'
import { Toast } from './components/Toast'
import { defaultState } from './data/defaultState'
import { launchSlot } from './lib/bridge'
import { createDeckStore } from './lib/deckStore'
import { localStoragePersistence } from './lib/storage'
import { exportProfile, exportState, parseImport, readFileText } from './lib/transfer'
import { AddProfilePage } from './pages/AddProfilePage'
import { ConfigurationPage } from './pages/ConfigurationPage'
import { LandingPage } from './pages/LandingPage'
import { LaunchScreen } from './pages/LaunchScreen'
import { ManageProfilesPage } from './pages/ManageProfilesPage'
import { SettingsPage } from './pages/SettingsPage'
import type { AppState, Page, Profile, Slot } from './types'

export default function App() {
  const [store] = useState(() => createDeckStore(localStoragePersistence))
  const state = useSyncExternalStore(store.subscribe, store.getState, store.getState)
  const [page, setPage] = useState<Page>('launch')
  const [menuOpen, setMenuOpen] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', !!state.settings.darkMode)
  }, [state.settings.darkMode])

  const activeProfile = state.profiles.find((p) => p.id === state.activeProfileId) || state.profiles[0]

  const notify = (msg: string) => { if (state.settings.notifications) setToast(msg) }
  const openMenu = () => setMenuOpen(true)
  const closeMenu = () => setMenuOpen(false)

  const handleLaunch = async (slot: Slot, _profile: Profile) => {
    const result = await launchSlot(slot, state.settings)
    notify(result.message)
  }

  const handleSaveConfig = (draft: Profile) => {
    store.saveProfile(draft)
    notify('Profile configuration saved.')
    setPage('landing')
  }

  const handleAddProfile = (profile: Profile) => {
    store.addProfile(profile)
    notify(`Profile "${profile.name}" created.`)
    setPage('landing')
  }

  const handleDeleteProfile = (id: string) => {
    const target = state.profiles.find((p) => p.id === id)
    if (!window.confirm(`Delete profile "${target?.name ?? 'this profile'}"? This cannot be undone.`)) return
    const result = store.deleteProfile(id)
    if (result.removed) notify('Profile deleted.')
  }

  const handleResetCurrent = () => {
    if (!window.confirm("Reset the current profile's slots? This will clear all configured apps and shortcuts.")) return
    store.resetCurrentProfile()
    notify('Current profile reset.')
  }

  const handleResetAll = () => {
    if (!window.confirm('Reset all settings and profiles to defaults? This cannot be undone.')) return
    store.replaceState(defaultState)
    notify('All settings reset to defaults.')
    setPage('landing')
  }

  const handleExportCurrentProfile = () => {
    if (!activeProfile) return
    exportProfile(activeProfile)
    notify(`Exported profile "${activeProfile.name}".`)
  }

  const handleExportAll = () => {
    exportState(state)
    notify('Exported all profiles and settings.')
  }

  const handleImportFile = async (file: File) => {
    try {
      const text = await readFileText(file)
      const imported = parseImport(text)
      if (imported.kind === 'state') {
        if (!window.confirm('Import full configuration? This will replace your current profiles and settings.')) return
        store.replaceState(imported.state as AppState)
        notify('Configuration imported.')
        setPage('landing')
        return
      }
      const profile = imported.profile
      const existing = state.profiles.find((p) => p.id === profile.id)
      if (existing) {
        if (!window.confirm(`Profile "${profile.name}" already exists. Replace it?`)) return
      }
      const result = store.importProfile(profile)
      notify(result.mode === 'replaced' ? `Profile "${profile.name}" replaced.` : `Profile "${profile.name}" imported.`)
      setPage('landing')
    } catch (e) {
      notify(e instanceof Error ? e.message : 'Failed to import file.')
    }
  }

  return (
    <div className={state.settings.darkMode ? 'min-h-screen bg-[#0A0E17] text-[#F8FAFC]' : 'min-h-screen bg-[#F3F5F8] text-[#111827]'}>
      {page !== 'launch' && <SideMenu open={menuOpen} currentPage={page} onClose={closeMenu} onNavigate={setPage} />}
      {page === 'launch' && <LaunchScreen onDone={() => setPage('landing')} />}
      {page === 'landing' && (
        <LandingPage
          profiles={state.profiles}
          activeProfileId={state.activeProfileId}
          setActiveProfileId={(id) => store.setActiveProfile(id)}
          onNavigate={setPage}
          onLaunch={handleLaunch}
          onMenu={openMenu}
        />
      )}
      {page === 'configuration' && activeProfile && (
        <ConfigurationPage profile={activeProfile} onSave={handleSaveConfig} onCancel={() => setPage('landing')} onMenu={openMenu} />
      )}
      {page === 'add-profile' && (
        <AddProfilePage onSave={handleAddProfile} onCancel={() => setPage('landing')} onMenu={openMenu} />
      )}
      {page === 'manage-profiles' && (
        <ManageProfilesPage
          profiles={state.profiles}
          activeProfileId={state.activeProfileId}
          onSetActive={(id) => store.setActiveProfile(id)}
          onDelete={handleDeleteProfile}
          onBack={() => setPage('landing')}
          onAdd={() => setPage('add-profile')}
          onMenu={openMenu}
        />
      )}
      {page === 'settings' && (
        <SettingsPage
          settings={state.settings}
          onChangeSettings={(settings) => store.setSettings(settings)}
          onResetCurrent={handleResetCurrent}
          onResetAll={handleResetAll}
          onExportCurrentProfile={handleExportCurrentProfile}
          onExportAll={handleExportAll}
          onImportFile={handleImportFile}
          onBack={() => setPage('landing')}
          onMenu={openMenu}
        />
      )}
      <Toast message={toast} onClose={() => setToast('')} />
    </div>
  )
}
