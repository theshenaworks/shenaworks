import { test, expect, type Browser, type Page, type TestInfo } from '@playwright/test'
import { PNG } from 'pngjs'
import pixelmatch from 'pixelmatch'
import { WIDTHS, MAX_DIFF_RATIO, open, parkPointer } from './helpers'
import { PAGES, refUrl, targetUrl, type PageCfg } from './pages'

type Step = { name: string; act?: (p: Page) => Promise<void>; full?: boolean }
type Opts = { reducedMotion?: boolean; banner?: boolean }

// The reference and your page are captured one after the other, each in a fresh browser context.
// (Two tabs at once get throttled, which corrupts anything driven by scroll or timers.)
async function capture(browser: Browser, url: string, width: number, steps: Step[], opts: Opts) {
  const ctx = await browser.newContext()
  const p = await ctx.newPage()
  await open(p, url, width, opts)
  const out: Record<string, Buffer> = {}
  for (const s of steps) {
    if (s.act) await s.act(p)
    out[s.name] = await p.screenshot({ fullPage: !!s.full, animations: 'disabled' })
  }
  await ctx.close()
  return out
}

async function compare(info: TestInfo, name: string, a: Buffer, b: Buffer) {
  const A = PNG.sync.read(a), B = PNG.sync.read(b)
  await info.attach(`${name}-1-reference.png`, { body: a, contentType: 'image/png' })
  await info.attach(`${name}-2-yours.png`, { body: b, contentType: 'image/png' })
  if (A.width !== B.width || A.height !== B.height) {
    throw new Error(`${name}: size differs. reference ${A.width}x${A.height}, yours ${B.width}x${B.height}. Fix layout/structure first.`)
  }
  const diff = new PNG({ width: A.width, height: A.height })
  const n = pixelmatch(A.data, B.data, diff.data, A.width, A.height, { threshold: 0.1 })
  await info.attach(`${name}-3-diff.png`, { body: PNG.sync.write(diff), contentType: 'image/png' })
  const ratio = n / (A.width * A.height)
  expect(ratio, `${name}: ${n} pixels differ (${(ratio * 100).toFixed(3)}%), allowed ${(MAX_DIFF_RATIO * 100).toFixed(3)}%. See the diff image in the report.`).toBeLessThanOrEqual(MAX_DIFF_RATIO)
}

async function run(browser: Browser, info: TestInfo, pg: PageCfg, width: number, steps: Step[], opts: Opts = {}) {
  const a = await capture(browser, refUrl(pg), width, steps, opts)
  const b = await capture(browser, targetUrl(pg), width, steps, opts)
  for (const s of steps) await compare(info, `${pg.name}-${s.name}`, a[s.name], b[s.name])
}

const scrollToEnd = async (p: Page, back = 0) => p.evaluate((b) => window.scrollTo(0, Math.max(0, document.documentElement.scrollHeight - innerHeight - b)), back)

for (const pg of PAGES) {
  for (const w of WIDTHS) {
    test(`[${pg.name}] full page @${w}px`, async ({ browser }, info) => run(browser, info, pg, w, [{ name: `full-${w}`, full: true }]))
  }

  test(`[${pg.name}] reduced motion, full page @1440px`, async ({ browser }, info) =>
    run(browser, info, pg, 1440, [{ name: 'full-1440-reduced-motion', full: true }], { reducedMotion: true }))

  const hoverNav = (i: number) => async (p: Page) => {
    await parkPointer(p, 1440); await p.waitForTimeout(450)
    await p.locator('.nav .has > a').nth(i).hover(); await p.waitForTimeout(200)
  }
  test(`[${pg.name}] mega panels (Services, Equipment, About, Insights) @1440px`, async ({ browser }, info) =>
    run(browser, info, pg, 1440, [
      { name: 'mega-services', act: hoverNav(0) },
      { name: 'mega-equipment', act: hoverNav(1) },
      { name: 'mega-about', act: hoverNav(2) },
      { name: 'mega-insights', act: hoverNav(3) },
    ]))

  test(`[${pg.name}] header after scrolling up (solid) @1440px`, async ({ browser }, info) =>
    run(browser, info, pg, 1440, [{
      name: 'header-solid-1440',
      act: async (p) => { await scrollToEnd(p); await p.waitForTimeout(200); await scrollToEnd(p, 40); await p.waitForTimeout(250) },
    }]))

  test(`[${pg.name}] mobile drawer open, then Services expanded @390px`, async ({ browser }, info) =>
    run(browser, info, pg, 390, [
      { name: 'drawer-open-390', act: async (p) => { await p.locator('#mb').click(); await p.waitForTimeout(250) } },
      { name: 'drawer-services-390', act: async (p) => { await p.locator('#dr details > summary').first().click(); await p.waitForTimeout(250) } },
    ]))

  test(`[${pg.name}] mobile sticky action bar @390px (scrolled)`, async ({ browser }, info) =>
    run(browser, info, pg, 390, [{ name: 'actionbar-390', act: async (p) => { await p.evaluate(() => window.scrollTo(0, Math.min(900, document.documentElement.scrollHeight))); await p.waitForTimeout(250) } }]))

  if (pg.kind === 'home') {
    const atStatement = (f: number) => async (p: Page) => {
      await p.evaluate((fr) => {
        const run = document.querySelector('.stmt-run') as HTMLElement
        const top = run.getBoundingClientRect().top + window.scrollY
        window.scrollTo(0, top + fr * (run.offsetHeight - innerHeight))
      }, f)
      await p.waitForTimeout(250)
    }
    test(`[${pg.name}] pinned statement at 3 scroll positions @1440px`, async ({ browser }, info) =>
      run(browser, info, pg, 1440, [
        { name: 'statement-35', act: atStatement(0.35) },
        { name: 'statement-50', act: atStatement(0.5) },
        { name: 'statement-70', act: atStatement(0.7) },
      ]))

    for (const w of [1440, 390]) {
      test(`[${pg.name}] cookie banner visible @${w}px`, async ({ browser }, info) =>
        run(browser, info, pg, w, [{ name: `cookie-banner-${w}` }], { banner: true }))
    }
  }

  if (pg.kind === 'contact') {
    const typeStep = (v: string) => async (p: Page) => { await p.locator(`#cf input[name=type][value="${v}"]`).check({ force: true }); await p.waitForTimeout(200) }
    for (const w of [1440, 390]) {
      test(`[${pg.name}] enquiry type switching, full page @${w}px`, async ({ browser }, info) => {
        const types = await (async () => { const c = await browser.newContext(); const p = await c.newPage(); await open(p, refUrl(pg), w); const t = await p.locator('#cf input[name=type]').evaluateAll((e) => e.map((x) => (x as HTMLInputElement).value)); await c.close(); return t })()
        return run(browser, info, pg, w, types.map((v) => ({ name: `type-${v}-${w}`, act: typeStep(v), full: true })))
      })
      test(`[${pg.name}] error summary after submitting empty @${w}px`, async ({ browser }, info) =>
        run(browser, info, pg, w, [{ name: `errors-${w}`, full: true, act: async (p) => { await p.locator('#cf button[type=submit]').click(); await p.waitForTimeout(300) } }]))
    }
  }
}
