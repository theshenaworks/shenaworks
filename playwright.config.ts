import { existsSync, readdirSync } from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { chromium, defineConfig, devices } from '@playwright/test'

function resolveChromeExecutable(): string | undefined {
  if (process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH) {
    return process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH
  }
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

const port = process.env.PLAYWRIGHT_PORT || '3000'
const executablePath = resolveChromeExecutable()

export default defineConfig({
  timeout: 60000,
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'list',
  use: {
    baseURL: process.env.PLAYWRIGHT_BASE_URL || `http://127.0.0.1:${port}`,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: executablePath ? { executablePath } : {},
      },
    },
  ],
  webServer: {
    command: `pnpm start -p ${port}`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60000,
    env: {
      PLAYWRIGHT_TEST: 'true',
    },
  },
})
