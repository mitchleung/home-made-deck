import { TopBar } from "../components/TopBar";
import type { Profile } from "../types";

interface Props {
  profiles: Profile[];
  activeProfileId: string;
  onSetActive: (id: string) => void;
  onDelete: (id: string) => void;
  onBack: () => void;
  onAdd: () => void;
  onMenu: () => void;
}

export function ManageProfilesPage({
  profiles,
  activeProfileId,
  onSetActive,
  onDelete,
  onBack,
  onAdd,
  onMenu,
}: Props) {
  return (
    <div className="min-h-screen bg-animated pt-5">
      <TopBar
        title="Manage Profiles"
        subtitle="Switch, add, or remove profiles."
        onBack={onBack}
        onMenu={onMenu}
        right={
          <button
            onClick={onAdd}
            className="focus-ring inline-flex h-11 items-center rounded-xl bg-[#FF6B35] px-4 text-sm font-semibold text-white hover:bg-[#E55A2B] transition-colors shadow-glow"
          >
            + Add
          </button>
        }
      />
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-4xl px-3 py-4 sm:px-4 sm:py-5 lg:px-6"
      >
        <div className="space-y-3">
          {profiles.map((p) => {
            const active = p.id === activeProfileId;
            const configured = p.slots.filter(
              (s) => s.label || s.target,
            ).length;
            return (
              <div
                key={p.id}
                className="grid grid-flow-col justify-between gap-3 rounded-2xl border border-[#30363D] bg-[#111827]/88 p-4 sm:flex-row sm:items-center"
              >
                <div className="grid grid-flow-col min-w-0 items-center gap-3">
                  <div
                    className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl"
                    style={{ backgroundColor: p.color }}
                    aria-hidden="true"
                  >
                    {p.icon}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate font-heading text-base font-semibold text-[#F8FAFC] sm:text-lg">
                      {p.name}
                      {active && (
                        <span className="ml-2 inline-flex rounded-full bg-[#38A169]/18 px-2 py-0.5 text-[12px] font-medium text-[#7BD89A] align-middle">
                          Active
                        </span>
                      )}
                    </p>
                    <p className="text-[13px] text-[#A8B3CF] sm:text-sm">
                      {configured}/20 slots configured
                    </p>
                  </div>
                </div>
                <div className="grid auto-cols-min grid-flow-col shrink-0 gap-2">
                  {!active && (
                    <button
                      onClick={() => onSetActive(p.id)}
                      className="focus-ring inline-flex h-11 items-center rounded-xl border border-[#30363D] px-3 text-sm font-medium text-[#D7DEEA] hover:border-[#455064] hover:bg-white/5 transition-colors"
                    >
                      Set active
                    </button>
                  )}
                  <button
                    onClick={() => onDelete(p.id)}
                    className="focus-ring inline-flex h-11 items-center rounded-xl border border-[#E53E3E]/45 px-3 text-sm font-medium text-[#FC8181] hover:bg-[#E53E3E]/10 transition-colors"
                    aria-label={`Delete ${p.name} profile`}
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
