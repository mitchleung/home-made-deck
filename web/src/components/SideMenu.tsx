import { useEffect } from 'react'
import type { Page } from '../types'

interface Props {
  open: boolean
  currentPage: Page
  onClose: () => void
  onNavigate: (page: Page) => void
}

const items: { page: Page; label: string; description: string }[] = [
  { page: 'landing', label: 'Deck', description: 'Your launch grid' },
  { page: 'configuration', label: 'Configure', description: 'Assign apps and shortcuts' },
  { page: 'manage-profiles', label: 'Manage Profiles', description: 'Switch or remove profiles' },
  { page: 'add-profile', label: 'Add Profile', description: 'Create a new profile' },
  { page: 'settings', label: 'Settings', description: 'Bridge, appearance, backup' },
]

export function SideMenu({ open, currentPage, onClose, onNavigate }: Props) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/55 transition-opacity duration-200 ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
        aria-hidden="true"
        onClick={onClose}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-[min(20rem,calc(100vw-2rem))] border-r border-[#30363D] bg-[#111827] shadow-2xl transition-transform duration-200 ${open ? 'translate-x-0' : '-translate-x-full'}`}
        aria-label="Main menu"
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between border-b border-[#30363D] px-4 py-4">
          <div>
            <p className="font-heading text-lg font-semibold text-[#F8FAFC]">HomeMadeDeck</p>
            <p className="text-[13px] text-[#A8B3CF]">Local Mac launcher</p>
          </div>
          <button
            onClick={onClose}
            className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#30363D] text-[#A8B3CF] hover:text-[#F8FAFC] hover:border-[#455064] hover:bg-white/5 transition-colors"
            aria-label="Close menu"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6l-12 12" /></svg>
          </button>
        </div>
        <nav className="p-3" aria-label="Primary">
          <p className="px-3 pb-2 text-[12px] font-semibold uppercase tracking-[0.08em] text-[#7C879F]">Navigation</p>
          <div className="space-y-1">
            {items.map((item) => {
              const active = currentPage === item.page
              return (
                <button
                  key={item.page}
                  onClick={() => { onNavigate(item.page); onClose() }}
                  className={`focus-ring w-full rounded-xl border px-3 py-3 text-left transition-colors ${active ? 'border-[#FF6B35]/45 bg-[#FF6B35]/12 text-[#F8FAFC]' : 'border-transparent text-[#D7DEEA] hover:border-[#30363D] hover:bg-white/5 hover:text-[#F8FAFC]'}`}
                  aria-current={active ? 'page' : undefined}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium sm:text-[15px]">{item.label}</span>
                    {active && <span className="h-2 w-2 rounded-full bg-[#FF6B35]" aria-hidden="true" />}
                  </div>
                  <div className="mt-0.5 text-[13px] leading-5 text-[#A8B3CF]">{item.description}</div>
                </button>
              )
            })}
          </div>
        </nav>
      </aside>
    </>
  )
}
