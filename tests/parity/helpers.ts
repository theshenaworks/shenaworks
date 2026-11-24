import type { Page } from '@playwright/test'

export const WIDTHS = (process.env.PARITY_WIDTHS ?? '390,768,1024,1280,1440,1920').split(',').map(Number)
export const HEIGHT = 900
/** Fraction of pixels allowed to differ (anti-aliasing noise only). */
export const MAX_DIFF_RATIO = Number(process.env.PARITY_MAX_DIFF ?? 0.0005)

const HIDE_DEV_UI = `nextjs-portal,next-route-announcer,#__next-build-watcher{display:none!important}html{scroll-behavior:auto!important}`
const FREEZE = `*,*::before,*::after{animation-duration:0s!important;animation-delay:0s!important;transition-duration:0s!important;transition-delay:0s!important}`

type Opts = { freeze?: boolean; reducedMotion?: boolean; banner?: boolean }

export async function open(page: Page, url: string, width: number, opts: Opts = {}) {
  const freeze = opts.freeze ?? true
  // Offline CI / sandbox: set PARITY_ABORT_FONTS=1 so Google Fonts requests fail fast on BOTH pages.
  if (process.env.PARITY_ABORT_FONTS) await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.abort())
  // The cookie banner is covered by its own test; elsewhere a saved choice keeps it out of every screenshot.
  if (!opts.banner) await page.context().addCookies([{ name: 'sw_consent', value: 'essential', url: new URL(url).origin }])
  await page.emulateMedia({ reducedMotion: opts.reducedMotion ? 'reduce' : 'no-preference' })
  await page.setViewportSize({ width, height: HEIGHT })
  await page.goto(url, { waitUntil: 'load' })
  await page.addStyleTag({ content: HIDE_DEV_UI + (freeze ? FREEZE : '') })
  await page.evaluate(() => (document as any).fonts.ready)
  await warmLazyImages(page)
  await parkPointer(page, width)
  await settle(page)
}

/** The header turns white on :hover, so the pointer must never rest on it. */
export async function parkPointer(page: Page, width: number) {
  await page.mouse.move(Math.round(width / 2), HEIGHT - 4)
}

export async function settle(page: Page) {
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(150)
}

/** Make every lazy image load now (no scrolling needed), wait until all are decoded, return to top. */
export async function warmLazyImages(page: Page) {
  await page.evaluate(() => document.querySelectorAll('img[loading="lazy"]').forEach((i) => i.setAttribute('loading', 'eager')))
  await page.evaluate(() => Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = () => r(null) })))))
  await page.evaluate(() => window.scrollTo(0, 0))
  await page.waitForTimeout(60)
}

/** Minimal LCS line diff; returns readable lines for the first `limit` differences. */
export function diffLines(a: string[], b: string[], limit = 30): string[] {
  const n = a.length, m = b.length
  const dp: Uint32Array[] = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1))
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])
  const out: string[] = []
  let i = 0, j = 0
  while (i < n && j < m && out.length < limit) {
    if (a[i] === b[j]) { i++; j++ }
    else if (dp[i + 1][j] >= dp[i][j + 1]) out.push(`- reference: ${a[i++]}`)
    else out.push(`+ yours:     ${b[j++]}`)
  }
  while (i < n && out.length < limit) out.push(`- reference: ${a[i++]}`)
  while (j < m && out.length < limit) out.push(`+ yours:     ${b[j++]}`)
  return out
}
