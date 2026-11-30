import type { ReactNode } from "react";

interface Props {
  title: string;
  subtitle?: string;
  right?: ReactNode;
  onBack?: () => void;
  onMenu?: () => void;
}

export function TopBar({ title, subtitle, right, onBack, onMenu }: Props) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#30363D] bg-[#0A0E17]/92 backdrop-blur">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-3 py-2 sm:px-4 lg:px-6">
        <div className="grid grid-flow-col min-w-0 items-center gap-2">
          {onMenu && (
            <button
              onClick={onMenu}
              className="focus-ring inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#30363D] bg-[#111827]/70 text-[#F8FAFC] hover:border-[#455064] hover:bg-[#161D2F] transition-colors"
              aria-label="Open menu"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          )}
          {onBack && (
            <button
              onClick={onBack}
              className="focus-ring inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#30363D] bg-[#111827]/70 text-[#A8B3CF] hover:text-[#F8FAFC] hover:border-[#455064] hover:bg-[#161D2F] transition-colors"
              aria-label="Go back"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </button>
          )}
          <div className="min-w-0">
            <h1 className="truncate font-heading text-lg font-semibold tracking-tight text-[#F8FAFC] sm:text-xl">
              {title}
            </h1>
            {subtitle && (
              <p className="truncate text-[13px] leading-5 text-[#A8B3CF] sm:text-sm">
                {subtitle}
              </p>
            )}
          </div>
        </div>
        {right && (
          <div className="grid auto-cols-max grid-flow-col shrink-0 items-center gap-2">
            {right}
          </div>
        )}
      </div>
    </header>
  );
}
