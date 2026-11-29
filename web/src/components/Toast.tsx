import { useEffect } from 'react'

interface Props {
  message: string
  onClose: () => void
}

export function Toast({ message, onClose }: Props) {
  useEffect(() => {
    if (!message) return
    const t = setTimeout(onClose, 2200)
    return () => clearTimeout(t)
  }, [message, onClose])

  if (!message) return null
  return (
    <div className="fixed bottom-5 left-1/2 z-50 w-full max-w-md -translate-x-1/2 px-4" role="status" aria-live="polite">
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[#30363D] bg-[#111827]/96 px-4 py-3 text-sm text-[#F8FAFC] shadow-2xl backdrop-blur">
        <span>{message}</span>
        <button onClick={onClose} className="focus-ring inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#A8B3CF] hover:bg-white/5 hover:text-[#F8FAFC]" aria-label="Dismiss notification">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6l-12 12"/></svg>
        </button>
      </div>
    </div>
  )
}
