import { TopBar } from "../components/TopBar";
import type { Page, Profile, Slot } from "../types";

interface Props {
  profiles: Profile[];
  activeProfileId: string;
  setActiveProfileId: (id: string) => void;
  onNavigate: (page: Page) => void;
  onLaunch: (slot: Slot, profile: Profile) => void;
  onMenu: () => void;
}

export function LandingPage({
  profiles,
  activeProfileId,
  setActiveProfileId,
  onNavigate,
  onLaunch,
  onMenu,
}: Props) {
  const activeProfile =
    profiles.find((p) => p.id === activeProfileId) || profiles[0];
  const slots = activeProfile?.slots ?? [];
  const filledSlots = slots.filter((s) => s.label || s.target).length;

  return (
    <div className="min-h-screen bg-animated pt-5 flex flex-col">
      <TopBar
        title="HomeMadeDeck"
        subtitle={
          activeProfile
            ? `${activeProfile.name} • ${filledSlots}/20 ready`
            : "Choose a profile"
        }
        onMenu={onMenu}
      />

      <main
        id="main-content"
        tabIndex={-1}
        className="flex-1 min-h-0 w-full max-w-[1600px] mx-auto px-3 sm:px-4 lg:px-6 py-3 sm:py-4 flex flex-col gap-4"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Profiles"
          >
            {profiles.map((p) => {
              const active = p.id === activeProfile?.id;
              return (
                <button
                  key={p.id}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveProfileId(p.id)}
                  className={`focus-ring inline-flex min-h-[44px] items-center rounded-full border px-3 py-2 text-[13px] font-medium transition-colors sm:text-sm ${active ? "border-transparent text-white shadow-glow" : "border-[#30363D] bg-[#111827]/70 text-[#D7DEEA] hover:border-[#455064] hover:text-[#F8FAFC]"}`}
                  style={active ? { backgroundColor: p.color } : undefined}
                >
                  <span
                    aria-hidden="true"
                    className="text-sm leading-none mr-2"
                  >
                    {p.icon}
                  </span>
                  <span>{p.name}</span>
                </button>
              );
            })}
          </div>
          <p className="text-[13px] leading-5 text-[#A8B3CF] sm:text-sm">
            Tap a slot to launch. Empty slots open configuration.
          </p>
        </div>

        <section
          aria-label="Launch grid"
          className="flex-1 min-h-0 overflow-y-auto overscroll-contain pt-1 pb-1"
        >
          <div className="grid min-h-full grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3 lg:grid-cols-5 auto-rows-[minmax(108px,1fr)]">
            {Array.from({ length: 20 }, (_, i) => {
              const slot = slots[i] || {
                id: `empty-${i}`,
                label: "",
                type: "app" as const,
                target: "",
                icon: "",
              };
              const filled = !!(slot.label || slot.target);
              return (
                <button
                  key={slot.id || i}
                  onClick={() =>
                    filled && activeProfile
                      ? onLaunch(slot, activeProfile)
                      : onNavigate("configuration")
                  }
                  className={`focus-ring group relative flex min-h-[104px] flex-col rounded-2xl border p-3 text-left transition-[transform,border-color,background-color,box-shadow] duration-200 sm:p-3.5 ${filled ? "border-[#30363D] bg-[#111827]/88 hover:-translate-y-0.5 hover:border-[#FF6B35]/70 hover:shadow-glow" : "border-dashed border-[#3A4553] bg-[#111827]/35 hover:border-[#455064] hover:bg-[#111827]/55"}`}
                  aria-label={
                    filled
                      ? `Launch ${slot.label || slot.target}`
                      : `Empty slot ${i + 1}. Open configuration`
                  }
                >
                  <div className="flex items-start justify-between gap-2">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-semibold ${filled ? "text-white" : "bg-white/5 text-[#A8B3CF]"}`}
                      style={
                        filled
                          ? {
                              backgroundColor:
                                activeProfile?.color || "#FF6B35",
                            }
                          : undefined
                      }
                      aria-hidden="true"
                    >
                      {filled
                        ? slot.icon ||
                          (slot.label || "?").slice(0, 1).toUpperCase()
                        : "+"}
                    </div>
                    <span
                      className={`rounded-full px-2 py-1 text-[12px] font-semibold uppercase tracking-[0.04em] ${filled ? "bg-white/[0.08] text-[#D7DEEA]" : "text-[#7C879F]"}`}
                    >
                      {filled ? slot.type : `${i + 1}`}
                    </span>
                  </div>
                  <div className="mt-auto pt-3">
                    <p
                      className={`line-clamp-2 text-[15px] font-semibold leading-snug ${filled ? "text-[#F8FAFC]" : "text-[#A8B3CF]"}`}
                    >
                      {filled ? slot.label || slot.target : "Add action"}
                    </p>
                    <p className="mt-1 line-clamp-1 text-[13px] leading-5 text-[#A8B3CF]">
                      {filled
                        ? slot.target ||
                          (slot.type === "shortcut"
                            ? "macOS Shortcut"
                            : "macOS App")
                        : "App or Shortcut"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
