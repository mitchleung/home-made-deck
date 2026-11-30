import { useEffect, useState } from "react";
import { TopBar } from "../components/TopBar";
import type { Profile, Slot } from "../types";
import { clone } from "../lib/clone";

interface Props {
  profile: Profile;
  onSave: (profile: Profile) => void;
  onCancel: () => void;
  onMenu: () => void;
}

export function ConfigurationPage({
  profile,
  onSave,
  onCancel,
  onMenu,
}: Props) {
  const [draft, setDraft] = useState<Profile>(() => clone(profile));
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    setDraft(clone(profile));
    setSelectedIndex(0);
  }, [profile]);

  const updateSlot = (index: number, patch: Partial<Slot>) => {
    setDraft((prev) => ({
      ...prev,
      slots: prev.slots.map((s, i) => (i === index ? { ...s, ...patch } : s)),
    }));
  };

  const selectedSlot = draft.slots[selectedIndex];

  return (
    <div className="min-h-screen bg-animated pt-5">
      <TopBar
        title="Configure Deck"
        subtitle={`${draft.name} • Save when ready`}
        onBack={onCancel}
        onMenu={onMenu}
        right={
          <>
            <button
              onClick={onCancel}
              className="focus-ring inline-flex h-11 items-center rounded-xl border border-[#30363D] px-3 text-sm font-medium text-[#D7DEEA] hover:border-[#455064] hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={() => onSave(draft)}
              className="focus-ring inline-flex h-11 items-center rounded-xl bg-[#FF6B35] px-4 text-sm font-semibold text-white hover:bg-[#E55A2B] transition-colors shadow-glow"
            >
              Save
            </button>
          </>
        }
      />
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto grid max-w-[1600px] grid-cols-1 gap-3 px-3 py-3 sm:px-4 sm:py-4 lg:px-6 xl:grid-cols-5"
      >
        <section className="rounded-2xl border border-[#30363D] bg-[#111827]/88 p-3 sm:p-4 xl:col-span-3">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="font-heading text-lg font-semibold text-[#F8FAFC]">
              Grid Slots
            </h2>
            <p className="text-[13px] font-medium text-[#A8B3CF]">4 × 5 grid</p>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-5 sm:gap-3">
            {draft.slots.map((slot, i) => {
              const filled = !!(slot.label || slot.target);
              const selected = i === selectedIndex;
              return (
                <button
                  key={slot.id || i}
                  onClick={() => setSelectedIndex(i)}
                  className={`focus-ring min-h-[92px] rounded-xl border p-3 text-left transition-colors ${selected ? "border-[#FF6B35] bg-[#FF6B35]/10 shadow-glow" : "border-[#30363D] bg-[#0A0E17]/35 hover:border-[#455064]"}`}
                  aria-label={`Edit slot ${i + 1}${filled ? ": " + (slot.label || slot.target) : ", empty"}`}
                  aria-pressed={selected}
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="text-[12px] font-medium text-[#A8B3CF]">
                      Slot {i + 1}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${filled ? "bg-[#38A169]" : "bg-[#455064]"}`}
                      aria-hidden="true"
                    ></span>
                  </div>
                  <p
                    className={`line-clamp-2 text-sm font-medium leading-snug ${filled ? "text-[#F8FAFC]" : "text-[#A8B3CF]"}`}
                  >
                    {filled ? slot.label || slot.target : "Empty"}
                  </p>
                  <p className="mt-1 text-[12px] text-[#7C879F]">
                    {filled ? slot.type : "Tap to edit"}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        <section className="rounded-2xl border border-[#30363D] bg-[#111827]/88 p-4 sm:p-5 xl:col-span-2">
          <h2 className="font-heading text-lg font-semibold text-[#F8FAFC]">
            Slot {selectedIndex + 1}
          </h2>
          <p className="mt-1 text-[13px] leading-5 text-[#A8B3CF]">
            Choose what this button launches on your Mac.
          </p>

          <div className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="slot-label"
                className="mb-1.5 block text-sm font-medium text-[#D7DEEA]"
              >
                Button label
              </label>
              <input
                id="slot-label"
                autoComplete="off"
                spellCheck={false}
                className="w-full rounded-xl border border-[#30363D] bg-[#161D2F] px-3 py-2.5 text-[15px] text-[#F8FAFC] placeholder-[#7C879F] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
                value={selectedSlot.label}
                onChange={(e) =>
                  updateSlot(selectedIndex, { label: e.target.value })
                }
                placeholder="e.g. Spotify"
                maxLength={24}
              />
            </div>
            <div>
              <label
                htmlFor="slot-type"
                className="mb-1.5 block text-sm font-medium text-[#D7DEEA]"
              >
                Type
              </label>
              <select
                id="slot-type"
                className="w-full min-h-[44px] rounded-xl border border-[#30363D] bg-[#161D2F] px-3 py-2.5 text-[15px] text-[#F8FAFC] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
                value={selectedSlot.type}
                onChange={(e) =>
                  updateSlot(selectedIndex, {
                    type: e.target.value as Slot["type"],
                  })
                }
              >
                <option value="app">macOS App</option>
                <option value="shortcut">macOS Shortcut</option>
              </select>
            </div>
            <div>
              <label
                htmlFor="slot-target"
                className="mb-1.5 block text-sm font-medium text-[#D7DEEA]"
              >
                {selectedSlot.type === "shortcut"
                  ? "Shortcut name"
                  : "App name"}
              </label>
              <input
                id="slot-target"
                autoComplete="off"
                spellCheck={false}
                className="w-full rounded-xl border border-[#30363D] bg-[#161D2F] px-3 py-2.5 text-[15px] text-[#F8FAFC] placeholder-[#7C879F] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
                value={selectedSlot.target}
                onChange={(e) =>
                  updateSlot(selectedIndex, { target: e.target.value })
                }
                placeholder={
                  selectedSlot.type === "shortcut"
                    ? "e.g. Movie Mode"
                    : "e.g. Safari"
                }
                maxLength={40}
              />
            </div>
            <div>
              <label
                htmlFor="slot-icon"
                className="mb-1.5 block text-sm font-medium text-[#D7DEEA]"
              >
                Icon text/emoji
              </label>
              <input
                id="slot-icon"
                autoComplete="off"
                spellCheck={false}
                className="w-full rounded-xl border border-[#30363D] bg-[#161D2F] px-3 py-2.5 text-[15px] text-[#F8FAFC] placeholder-[#7C879F] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
                value={selectedSlot.icon}
                onChange={(e) =>
                  updateSlot(selectedIndex, { icon: e.target.value })
                }
                placeholder="e.g. ♪ or S"
                maxLength={2}
              />
            </div>
            <div>
              <button
                onClick={() =>
                  updateSlot(selectedIndex, {
                    label: "",
                    target: "",
                    icon: "",
                    type: "app",
                  })
                }
                className="focus-ring inline-flex h-11 items-center rounded-xl border border-[#30363D] px-3 text-sm font-medium text-[#D7DEEA] hover:border-[#455064] hover:bg-white/5 transition-colors"
              >
                Clear slot
              </button>
            </div>
          </div>

          <div className="mt-5 rounded-xl border border-[#30363D] bg-[#0A0E17]/35 p-4">
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#7C879F]">
              Preview
            </p>
            <div className="grid auto-cols-min grid-flow-col items-center gap-3">
              <div
                className="flex h-11 w-11 items-center justify-center rounded-xl text-white font-semibold"
                style={{ backgroundColor: draft.color || "#FF6B35" }}
              >
                {selectedSlot.icon ||
                  (selectedSlot.label || selectedSlot.target || "?")
                    .slice(0, 1)
                    .toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-[15px] font-semibold text-[#F8FAFC]">
                  {selectedSlot.label || selectedSlot.target || "Empty slot"}
                </p>
                <p className="truncate text-[13px] text-[#A8B3CF]">
                  {selectedSlot.target
                    ? `${selectedSlot.type === "shortcut" ? "Shortcut" : "App"}: ${selectedSlot.target}`
                    : "No action assigned"}
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
