import { defineConfig } from '@playwright/test'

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
    // Only needed if Playwright's own browser is not installed: PARITY_CHROME=/path/to/chrome
    launchOptions: process.env.PARITY_CHROME ? { executablePath: process.env.PARITY_CHROME } : {},
  },
  webServer,
})
