import type { AppState, Profile, Slot } from '../types'

export function createEmptySlots(): Slot[] {
  return Array.from({ length: 20 }, (_, i) => ({
    id: `slot-${i + 1}-${Math.random().toString(36).slice(2, 7)}`,
    label: '',
    type: 'app',
    target: '',
    icon: '',
  }))
}

export const defaultProfiles: Profile[] = [
  {
    id: 'p1',
    name: 'Game Night',
    icon: '🎮',
    color: '#FF6B35',
    slots: [
      { id: 's1', label: 'Steam', type: 'app', target: 'Steam', icon: 'S' },
      { id: 's2', label: 'Discord', type: 'app', target: 'Discord', icon: 'D' },
      { id: 's3', label: 'Spotify', type: 'app', target: 'Spotify', icon: '♪' },
      { id: 's4', label: 'OBS', type: 'app', target: 'OBS Studio', icon: 'O' },
      { id: 's5', label: 'Safari', type: 'app', target: 'Safari', icon: '◉' },
      { id: 's6', label: 'Movie Mode', type: 'shortcut', target: 'Movie Mode Shortcut', icon: '▶' },
      { id: 's7', label: 'Mute Mic', type: 'shortcut', target: 'Mute Mic Shortcut', icon: 'M' },
      { id: 's8', label: 'Lights', type: 'shortcut', target: 'Living Room Lights', icon: '☀' },
      { id: 's9', label: 'YouTube', type: 'app', target: 'YouTube', icon: 'Y' },
      { id: 's10', label: 'Twitch', type: 'app', target: 'Twitch', icon: 'T' },
      { id: 's11', label: 'ChatGPT', type: 'app', target: 'ChatGPT', icon: 'C' },
      { id: 's12', label: 'Apple TV', type: 'app', target: 'Apple TV', icon: 'A' },
      { id: 's13', label: 'Record', type: 'shortcut', target: 'Start Recording', icon: '●' },
      { id: 's14', label: 'Volume Up', type: 'shortcut', target: 'Volume Up', icon: '+' },
      { id: 's15', label: 'Volume Down', type: 'shortcut', target: 'Volume Down', icon: '−' },
      { id: 's16', label: 'Do Not Disturb', type: 'shortcut', target: 'Focus Mode', icon: 'Z' },
      { id: 's17', label: 'Photos', type: 'app', target: 'Photos', icon: 'P' },
      { id: 's18', label: 'Notes', type: 'app', target: 'Notes', icon: 'N' },
      { id: 's19', label: 'Music', type: 'app', target: 'Music', icon: '♫' },
      { id: 's20', label: 'Sleep', type: 'shortcut', target: 'Sleep Mac', icon: '☾' },
    ],
  },
  {
    id: 'p2',
    name: 'Workday',
    icon: '💼',
    color: '#4A90E2',
    slots: [
      { id: 'w1', label: 'Mail', type: 'app', target: 'Mail', icon: '✉' },
      { id: 'w2', label: 'Calendar', type: 'app', target: 'Calendar', icon: '📅' },
      { id: 'w3', label: 'Slack', type: 'app', target: 'Slack', icon: 'S' },
      { id: 'w4', label: 'Zoom', type: 'app', target: 'Zoom', icon: 'Z' },
      { id: 'w5', label: 'Notes', type: 'app', target: 'Notes', icon: 'N' },
      { id: 'w6', label: 'VS Code', type: 'app', target: 'Visual Studio Code', icon: '</>' },
      { id: 'w7', label: 'Terminal', type: 'app', target: 'Terminal', icon: '>_' },
      { id: 'w8', label: 'Figma', type: 'app', target: 'Figma', icon: 'F' },
      { id: 'w9', label: 'Standup', type: 'shortcut', target: 'Open Standup Notes', icon: '☕' },
      { id: 'w10', label: 'Focus', type: 'shortcut', target: 'Focus Mode', icon: '◐' },
      { id: 'w11', label: 'Timer', type: 'shortcut', target: '25-min Timer', icon: '⏱' },
      { id: 'w12', label: 'Files', type: 'app', target: 'Finder', icon: '▤' },
      { id: 'w13', label: 'Browser', type: 'app', target: 'Safari', icon: '◉' },
      { id: 'w14', label: 'Music', type: 'app', target: 'Music', icon: '♫' },
      { id: 'w15', label: 'Mute', type: 'shortcut', target: 'Mute Mic', icon: 'M' },
      { id: 'w16', label: 'Screen Rec', type: 'shortcut', target: 'Start Recording', icon: '●' },
      { id: 'w17', label: 'Reminders', type: 'app', target: 'Reminders', icon: 'R' },
      { id: 'w18', label: 'Numbers', type: 'app', target: 'Numbers', icon: '#' },
      { id: 'w19', label: 'AirDrop', type: 'shortcut', target: 'AirDrop', icon: '⇪' },
      { id: 'w20', label: 'Lock', type: 'shortcut', target: 'Lock Screen', icon: '🔒' },
    ],
  },
]

export const defaultState: AppState = {
  profiles: defaultProfiles,
  activeProfileId: defaultProfiles[0].id,
  settings: {
    notifications: true,
    darkMode: true,
    bridgeEnabled: false,
    bridgeUrl: 'http://localhost:9998',
    bridgeToken: 'change-me',
  },
}
