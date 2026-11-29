import { test, expect, type Page } from '@playwright/test'
import fs from 'node:fs'
import path from 'node:path'

const widths = [320, 768, 1440] as const
const pages = ['launch', 'landing', 'configuration', 'manage-profiles', 'add-profile', 'settings'] as const

function outDir(width: number) {
  const dir = path.resolve('screenshots', `${width}`)
  fs.mkdirSync(dir, { recursive: true })
  return dir
}

async function shot(page: Page, width: number, name: string) {
  await page.screenshot({ path: path.join(outDir(width), `${name}.png`), fullPage: true })
}

async function openMenu(page: Page) {
  const menuButton = page.getByRole('button', { name: 'Open menu' })
  await menuButton.click()
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible()
}

async function navigateFromMenu(page: Page, label: string, heading: string | RegExp) {
  await openMenu(page)
  await page.getByRole('navigation', { name: 'Primary' }).getByRole('button', { name: new RegExp(`^${label}`) }).click()
  await expect(page.getByRole('heading', { name: heading }).first()).toBeVisible()
}

test.describe('HomeMadeDeck screenshots', () => {
  for (const width of widths) {
    test(`capture pages at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/')

      // Launch screen (capture quickly before auto-advance)
      await expect(page.getByText('HomeMadeDeck')).toBeVisible()
      await shot(page, width, 'launch')

      // Landing
      await expect(page.getByRole('region', { name: 'Launch grid' })).toBeVisible({ timeout: 15_000 })
      await shot(page, width, 'landing')

      // Configuration
      await navigateFromMenu(page, 'Configure', 'Configure Deck')
      await shot(page, width, 'configuration')

      // Manage Profiles
      await navigateFromMenu(page, 'Manage Profiles', 'Manage Profiles')
      await shot(page, width, 'manage-profiles')

      // Add Profile
      await navigateFromMenu(page, 'Add Profile', 'Add Profile')
      await shot(page, width, 'add-profile')

      // Settings
      await navigateFromMenu(page, 'Settings', 'Settings')
      await shot(page, width, 'settings')
    })
  }
})
