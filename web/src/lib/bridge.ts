import type { Settings, Slot } from '../types'

export async function launchSlot(slot: Slot, settings: Settings): Promise<{ ok: boolean; message: string }> {
  const target = (slot.target || slot.label).trim()
  if (!target) return { ok: false, message: 'No target configured for this slot.' }

  if (!settings.bridgeEnabled) {
    return { ok: true, message: `Demo: ${slot.label || target} (${slot.type})` }
  }

  try {
    const res = await fetch(`${settings.bridgeUrl.replace(/\/$/, '')}/launch`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Token': settings.bridgeToken,
      },
      body: JSON.stringify({ type: slot.type, target }),
    })
    const data = await res.json().catch(() => ({}))
    if (!res.ok) return { ok: false, message: data.message || `Bridge error (${res.status})` }
    return { ok: true, message: data.message || `Launched ${target}` }
  } catch {
    return { ok: false, message: 'Could not reach Mac bridge. Check URL/token and network.' }
  }
}

export async function testBridge(settings: Settings): Promise<{ ok: boolean; message: string }> {
  try {
    const res = await fetch(`${settings.bridgeUrl.replace(/\/$/, '')}/health`)
    if (!res.ok) return { ok: false, message: `Health check failed (${res.status})` }
    return { ok: true, message: 'Bridge connected successfully.' }
  } catch {
    return { ok: false, message: 'Could not reach bridge health endpoint.' }
  }
}
