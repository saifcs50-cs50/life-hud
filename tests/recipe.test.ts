import { describe, expect, it, vi } from 'vitest'
import { isValidExportBundle } from '../src/lib/dataTransfer'
import { shouldShowGuide } from '../src/lib/install-guide'

// The real module opens the browser's database as it loads.
vi.mock('../src/lib/db', () => ({ default: {} }))

const tables = ['dailyLogs', 'customTrackers', 'bossFights', 'trophies', 'qualifyingTargets', 'settings', 'brainDumpNotes']

describe('backup check', () => {
  const bundle = Object.fromEntries(tables.map((t) => [t, []]))

  it('accepts a backup with every table', () => {
    expect(isValidExportBundle(bundle)).toBe(true)
  })

  it('refuses a file with a table missing or that is not an object', () => {
    expect(isValidExportBundle({ ...bundle, trophies: undefined })).toBe(false)
    expect(isValidExportBundle(null)).toBe(false)
    expect(isValidExportBundle('[]')).toBe(false)
  })
})

describe('iPhone install guide', () => {
  const nav = (userAgent: string, standalone = false) => ({ userAgent, standalone, platform: '', maxTouchPoints: 5 }) as unknown as Navigator
  const win = (extra = {}) => ({ matchMedia: () => ({ matches: false }), ...extra }) as unknown as Window

  it('shows only to an iPhone that has not installed the app', () => {
    expect(shouldShowGuide(nav('iPhone'), win())).toBe(true)
    expect(shouldShowGuide(nav('iPhone', true), win())).toBe(false)
    expect(shouldShowGuide(nav('Android'), win())).toBe(false)
    expect(shouldShowGuide(nav('iPhone'), win({ Capacitor: {} }))).toBe(false)
  })
})
