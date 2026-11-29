interface Props {
  checked: boolean
  onChange: (value: boolean) => void
  label: string
  id: string
  description?: string
}

export function Toggle({ checked, onChange, label, id, description }: Props) {
  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <div className="min-w-0">
        <label htmlFor={id} className="cursor-pointer text-[15px] font-medium text-[#F8FAFC]">{label}</label>
        {description && <p className="mt-1 text-[13px] leading-5 text-[#A8B3CF]">{description}</p>}
      </div>
      <button
        id={id}
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className="focus-ring inline-flex h-11 w-14 shrink-0 items-center justify-center rounded-full"
      >
        <span className={`relative inline-flex h-8 w-14 items-center rounded-full border transition-colors ${checked ? 'border-[#FF6B35] bg-[#FF6B35]' : 'border-[#455064] bg-[#30363D]'}`}>
          <span className={`inline-block h-6 w-6 transform rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-7' : 'translate-x-1'}`} />
        </span>
      </button>
    </div>
  )
}
