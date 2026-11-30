import { useState, type FormEvent } from "react";
import { TopBar } from "../components/TopBar";
import { createEmptySlots } from "../data/defaultState";
import type { Profile } from "../types";

interface Props {
  onSave: (profile: Profile) => void;
  onCancel: () => void;
  onMenu: () => void;
}

export function AddProfilePage({ onSave, onCancel, onMenu }: Props) {
  const [name, setName] = useState("");
  const [icon, setIcon] = useState("🚀");
  const [color, setColor] = useState("#FF6B35");
  const [error, setError] = useState("");

  const icons = ["🚀", "🎮", "💼", "🎵", "🎬", "🏠", "⚡", "🌙"];
  const colors = [
    "#FF6B35",
    "#4A90E2",
    "#38A169",
    "#E53E3E",
    "#9F7AEA",
    "#ED64A6",
  ];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Profile name is required.");
      return;
    }
    onSave({
      id: `p-${Date.now()}`,
      name: name.trim(),
      icon,
      color,
      slots: createEmptySlots(),
    });
  };

  return (
    <div className="min-h-screen bg-animated pt-5">
      <TopBar
        title="Add Profile"
        subtitle="Create a new deck profile."
        onBack={onCancel}
        onMenu={onMenu}
      />
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-3xl px-3 py-4 sm:px-4 sm:py-5 lg:px-6"
      >
        <form
          onSubmit={submit}
          className="space-y-5 rounded-2xl border border-[#30363D] bg-[#111827]/88 p-4 sm:p-5"
        >
          <div>
            <label
              htmlFor="profile-name"
              className="mb-1.5 block text-sm font-medium text-[#D7DEEA]"
            >
              Profile name
            </label>
            <input
              id="profile-name"
              autoComplete="off"
              className="w-full rounded-xl border border-[#30363D] bg-[#161D2F] px-3 py-2.5 text-[15px] text-[#F8FAFC] placeholder-[#7C879F] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setError("");
              }}
              placeholder="e.g. Movie Night"
              maxLength={30}
            />
            {error && (
              <p className="mt-2 text-sm text-[#FC8181]" role="alert">
                {error}
              </p>
            )}
          </div>

          <div>
            <p
              id="profile-icon-label"
              className="mb-1.5 block text-sm font-medium text-[#D7DEEA]"
            >
              Icon
            </p>
            <div
              className="grid auto-cols-min grid-flow-col gap-2"
              role="group"
              aria-labelledby="profile-icon-label"
            >
              {icons.map((ic) => (
                <button
                  key={ic}
                  type="button"
                  onClick={() => setIcon(ic)}
                  className={`focus-ring inline-flex h-11 w-11 items-center justify-center rounded-xl border text-xl transition-colors ${icon === ic ? "border-[#FF6B35] bg-[#FF6B35]/14" : "border-[#30363D] bg-[#161D2F] hover:border-[#455064]"}`}
                  aria-label={`Choose icon ${ic}`}
                  aria-pressed={icon === ic}
                >
                  {ic}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p
              id="profile-color-label"
              className="mb-1.5 block text-sm font-medium text-[#D7DEEA]"
            >
              Color
            </p>
            <div
              className="grid auto-cols-min grid-flow-col gap-2.5"
              role="group"
              aria-labelledby="profile-color-label"
            >
              {colors.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`focus-ring h-11 w-11 rounded-full border-2 transition-transform ${color === c ? "border-white scale-105" : "border-transparent hover:scale-105"}`}
                  style={{ backgroundColor: c }}
                  aria-label={`Choose color ${c}`}
                  aria-pressed={color === c}
                ></button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-[#30363D] bg-[#0A0E17]/35 p-4">
            <p className="mb-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-[#7C879F]">
              Preview
            </p>
            <div className="grid auto-cols-max grid-flow-col items-center gap-3">
              <div
                className="flex h-12 w-12 items-center justify-center rounded-xl text-xl"
                style={{ backgroundColor: color }}
                aria-hidden="true"
              >
                {icon}
              </div>
              <div>
                <p className="font-heading text-base font-semibold text-[#F8FAFC]">
                  {name || "Profile name"}
                </p>
                <p className="text-[13px] text-[#A8B3CF]">
                  20 empty slots ready to configure
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-end gap-2 pt-1 sm:flex-row">
            <button
              type="button"
              onClick={onCancel}
              className="focus-ring inline-flex h-11 items-center justify-center rounded-xl border border-[#30363D] px-4 text-sm font-medium text-[#D7DEEA] hover:border-[#455064] hover:bg-white/5 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="focus-ring inline-flex h-11 items-center justify-center rounded-xl bg-[#FF6B35] px-5 text-sm font-semibold text-white hover:bg-[#E55A2B] transition-colors shadow-glow"
            >
              Create Profile
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}
