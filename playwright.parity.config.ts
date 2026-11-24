import { existsSync, readdirSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { chromium, defineConfig } from '@playwright/test'

function resolveChromeExecutable(): string | undefined {
  if (process.env.PARITY_CHROME) return process.env.PARITY_CHROME
  try {
    const def = chromium.executablePath()
    if (def && existsSync(def)) return undefined
  } catch {
    // ignore
  }
  const cacheDir = path.join(os.homedir(), '.cache/ms-playwright')
  if (!existsSync(cacheDir)) return undefined
  const dirs = readdirSync(cacheDir)
    .filter((d) => d.startsWith('chromium-'))
    .sort()
    .reverse()
  for (const d of dirs) {
    const candidate = path.join(cacheDir, d, 'chrome-linux64', 'chrome')
    if (existsSync(candidate)) return candidate
  }
  return undefined
}

const executablePath = resolveChromeExecutable()

const webServer: any[] = [
  { command: 'node scripts/parity/serve-reference.mjs', url: 'http://localhost:4173/', reuseExistingServer: true, timeout: 30_000 },
]
// Optional: let Playwright start your Next.js app too (otherwise start it yourself on :3000).
if (process.env.TARGET_CMD) {
  webServer.push({ command: process.env.TARGET_CMD, url: process.env.TARGET_URL ?? 'http://localhost:3000/parity/home', reuseExistingServer: true, timeout: 180_000 })
}

export default defineConfig({
  testDir: './tests/parity',
  outputDir: './parity-results',
  timeout: 120_000,
  workers: 1,
  retries: 0,
  reporter: [['list'], ['html', { outputFolder: 'parity-report', open: 'never' }]],
  use: {
    browserName: 'chromium', deviceScaleFactor: 1, colorScheme: 'light', locale: 'en-KE', timezoneId: 'Africa/Nairobi',
    launchOptions: executablePath ? { executablePath } : {},
  },
  webServer,
})
