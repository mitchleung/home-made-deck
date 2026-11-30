import { useRef, useState, type ChangeEvent } from "react";
import { TopBar } from "../components/TopBar";
import { Toggle } from "../components/Toggle";
import { testBridge } from "../lib/bridge";
import type { Settings } from "../types";

interface Props {
  settings: Settings;
  onChangeSettings: (settings: Settings) => void;
  onResetCurrent: () => void;
  onResetAll: () => void;
  onExportCurrentProfile: () => void;
  onExportAll: () => void;
  onImportFile: (file: File) => Promise<void>;
  onBack: () => void;
  onMenu: () => void;
}

export function SettingsPage({
  settings,
  onChangeSettings,
  onResetCurrent,
  onResetAll,
  onExportCurrentProfile,
  onExportAll,
  onImportFile,
  onBack,
  onMenu,
}: Props) {
  const [bridgeStatus, setBridgeStatus] = useState<string>("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleTestBridge = async () => {
    setBridgeStatus("Testing…");
    const result = await testBridge(settings);
    setBridgeStatus(result.message);
  };

  const handleImportClick = () => fileInputRef.current?.click();
  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (file) await onImportFile(file);
  };

  return (
    <div className="min-h-screen bg-animated pt-5">
      <TopBar
        title="Settings"
        subtitle="Preferences, bridge, backup, and reset."
        onBack={onBack}
        onMenu={onMenu}
      />
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto max-w-3xl space-y-4 px-3 py-4 sm:px-4 sm:py-5 lg:px-6"
      >
        <section className="rounded-2xl border border-[#30363D] bg-[#111827]/88 p-4 sm:p-5">
          <h2 className="font-heading text-lg font-semibold text-[#F8FAFC]">
            Preferences
          </h2>
          <p className="mt-1 text-[13px] text-[#A8B3CF]">
            Control notifications and appearance.
          </p>
          <div className="mt-2 divide-y divide-[#30363D]">
            <Toggle
              id="notifications-toggle"
              label="Notifications"
              description="Show launch and status feedback."
              checked={settings.notifications}
              onChange={(v) =>
                onChangeSettings({ ...settings, notifications: v })
              }
            />
            <Toggle
              id="darkmode-toggle"
              label="Dark mode"
              description="Use the dark deck theme."
              checked={settings.darkMode}
              onChange={(v) => onChangeSettings({ ...settings, darkMode: v })}
            />
          </div>
        </section>

        <section className="rounded-2xl border border-[#30363D] bg-[#111827]/88 p-4 sm:p-5">
          <h2 className="font-heading text-lg font-semibold text-[#F8FAFC]">
            Mac Bridge
          </h2>
          <p className="mt-1 text-[13px] text-[#A8B3CF]">
            Connect to the native Mac bridge to launch apps and Shortcuts.
          </p>
          <div className="mt-2 divide-y divide-[#30363D]">
            <Toggle
              id="bridge-toggle"
              label="Enable Mac bridge"
              description="When off, taps show demo feedback only."
              checked={settings.bridgeEnabled}
              onChange={(v) =>
                onChangeSettings({ ...settings, bridgeEnabled: v })
              }
            />
          </div>
          <div className="mt-4 space-y-4">
            <div>
              <label
                htmlFor="bridge-url"
                className="mb-1.5 block text-sm font-medium text-[#D7DEEA]"
              >
                Bridge URL
              </label>
              <input
                id="bridge-url"
                type="url"
                spellCheck={false}
                className="w-full rounded-xl border border-[#30363D] bg-[#161D2F] px-3 py-2.5 text-[15px] text-[#F8FAFC] placeholder-[#7C879F] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
                value={settings.bridgeUrl}
                onChange={(e) =>
                  onChangeSettings({ ...settings, bridgeUrl: e.target.value })
                }
                placeholder="http://192.168.1.20:9998"
                autoComplete="off"
              />
            </div>
            <div>
              <label
                htmlFor="bridge-token"
                className="mb-1.5 block text-sm font-medium text-[#D7DEEA]"
              >
                Bridge token
              </label>
              <input
                id="bridge-token"
                type="text"
                spellCheck={false}
                className="w-full rounded-xl border border-[#30363D] bg-[#161D2F] px-3 py-2.5 text-[15px] text-[#F8FAFC] placeholder-[#7C879F] focus:outline-none focus:ring-2 focus:ring-[#FF6B35]"
                value={settings.bridgeToken}
                onChange={(e) =>
                  onChangeSettings({ ...settings, bridgeToken: e.target.value })
                }
                placeholder="your-secret-token"
                autoComplete="off"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={handleTestBridge}
                className="focus-ring inline-flex h-11 items-center rounded-xl border border-[#30363D] px-3 text-sm font-medium text-[#D7DEEA] hover:border-[#455064] hover:bg-white/5 transition-colors"
              >
                Test connection
              </button>
              {bridgeStatus && (
                <p className="text-[13px] text-[#A8B3CF]" role="status">
                  {bridgeStatus}
                </p>
              )}
            </div>
          </div>
        </section>

        <section className="rounded-2xl border border-[#30363D] bg-[#111827]/88 p-4 sm:p-5">
          <h2 className="font-heading text-lg font-semibold text-[#F8FAFC]">
            Import / Export
          </h2>
          <p className="mt-1 text-[13px] text-[#A8B3CF]">
            Back up or move your profiles and configuration as JSON.
          </p>
          <div className="mt-4 grid auto-cols-max grid-flow-col gap-2">
            <button
              onClick={onExportCurrentProfile}
              className="focus-ring inline-flex h-11 items-center justify-center rounded-xl border border-[#30363D] px-3 text-sm font-medium text-[#D7DEEA] hover:border-[#455064] hover:bg-white/5 transition-colors"
            >
              Export current profile
            </button>
            <button
              onClick={onExportAll}
              className="focus-ring inline-flex h-11 items-center justify-center rounded-xl border border-[#30363D] px-3 text-sm font-medium text-[#D7DEEA] hover:border-[#455064] hover:bg-white/5 transition-colors"
            >
              Export all config
            </button>
            <button
              onClick={handleImportClick}
              className="focus-ring inline-flex h-11 items-center justify-center rounded-xl bg-[#FF6B35] px-4 text-sm font-semibold text-white hover:bg-[#E55A2B] transition-colors shadow-glow"
            >
              Import JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              onChange={handleFileChange}
              aria-label="Import configuration JSON file"
            />
          </div>
          <p className="mt-3 text-[12px] leading-5 text-[#7C879F]">
            Supports a single profile export or a full HomeMadeDeck config
            export.
          </p>
        </section>

        <section className="rounded-2xl border border-[#30363D] bg-[#111827]/88 p-4 sm:p-5">
          <h2 className="font-heading text-lg font-semibold text-[#F8FAFC]">
            Reset
          </h2>
          <p className="mt-1 text-[13px] text-[#A8B3CF]">
            Resets replace saved data with defaults.
          </p>
          <div className="mt-4 grid auto-cols-max grid-flow-col gap-2 sm:flex-row">
            <button
              onClick={onResetCurrent}
              className="focus-ring inline-flex h-11 items-center justify-center rounded-xl border border-[#FF6B35]/45 px-3 text-sm font-medium text-[#FFB199] hover:bg-[#FF6B35]/10 transition-colors"
            >
              Reset current profile
            </button>
            <button
              onClick={onResetAll}
              className="focus-ring inline-flex h-11 items-center justify-center rounded-xl border border-[#E53E3E]/45 px-3 text-sm font-medium text-[#FC8181] hover:bg-[#E53E3E]/10 transition-colors"
            >
              Reset all settings
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-[#30363D] bg-[#111827]/88 p-4 sm:p-5">
          <h2 className="font-heading text-lg font-semibold text-[#F8FAFC]">
            About HomeMadeDeck
          </h2>
          <p className="mt-2 text-sm leading-6 text-[#A8B3CF]">
            HomeMadeDeck turns an old iOS device on your local network into a
            Steam Deck-style launcher for macOS apps and Shortcuts. Built for
            quick taps, big readable controls, and a focused deck.
          </p>
        </section>
      </main>
    </div>
  );
}
