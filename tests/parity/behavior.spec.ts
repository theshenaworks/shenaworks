import { test, expect, type Browser, type Page } from '@playwright/test'
import { open, parkPointer } from './helpers'
import { PAGES, refUrl, targetUrl, type PageCfg } from './pages'
import { domSignature } from './signature'

// Each page is exercised alone, in a fresh context, one after the other (background tabs are throttled).
async function traceOf<T>(browser: Browser, url: string, width: number, fn: (p: Page) => Promise<T>, opts: { freeze?: boolean; banner?: boolean } = {}) {
  const ctx = await browser.newContext()
  const p = await ctx.newPage()
  await open(p, url, width, opts)
  const r = await fn(p)
  await ctx.close()
  return r
}
async function expectSame<T>(browser: Browser, pg: PageCfg, width: number, fn: (p: Page) => Promise<T>, opts: { freeze?: boolean; banner?: boolean } = {}) {
  const ref = await traceOf(browser, refUrl(pg), width, fn, opts)
  const tgt = await traceOf(browser, targetUrl(pg), width, fn, opts)
  expect(tgt).toEqual(ref)
}

const navState = (p: Page) => p.evaluate(() => {
  const pan = (h: Element) => { const el = h.querySelector('.pan') as HTMLElement; const cs = getComputedStyle(el); const r = el.getBoundingClientRect(); return { v: cs.visibility, o: cs.opacity, x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) } }
  const sc = document.getElementById('sc')!, scs = getComputedStyle(sc)
  return {
    header: document.getElementById('hd')!.className, body: document.body.className,
    items: [...document.querySelectorAll('.nav .has')].map((h) => ({ cls: h.className, expanded: h.firstElementChild!.getAttribute('aria-expanded'), pan: pan(h) })),
    scrim: { o: scs.opacity, v: scs.visibility },
    active: (document.activeElement as HTMLElement)?.textContent?.replace(/\s+/g, ' ').trim().slice(0, 40) ?? null,
  }
})

async function desktopTrace(p: Page) {
  const t: Record<string, unknown> = {}
  t.initial = await navState(p)
  const links = p.locator('.nav .has > a')
  const n = await links.count()
  for (let i = 0; i < n; i++) { await links.nth(i).hover(); await p.waitForTimeout(90); t[`hover-${i}`] = await navState(p) }
  await p.locator('.nav > a').first().hover(); await p.waitForTimeout(90); t.hoverPlainLink = await navState(p)
  await links.nth(1).hover(); await p.waitForTimeout(90)
  await parkPointer(p, 1440); await p.waitForTimeout(450); t.afterMouseLeave = await navState(p)
  await links.first().focus(); await p.keyboard.press('ArrowDown'); await p.waitForTimeout(90); t.arrowDown = await navState(p)
  await p.keyboard.press('Escape'); await p.waitForTimeout(90); t.escape = await navState(p)
  await links.nth(2).hover(); await p.waitForTimeout(90); await p.mouse.click(720, 880); await p.waitForTimeout(120); t.scrimClick = await navState(p)
  await links.nth(0).hover(); await p.waitForTimeout(90)
  await p.evaluate(() => window.scrollTo(0, 40)); await p.waitForTimeout(120); t.scrollClosesMenu = await navState(p)
  await p.evaluate(() => window.scrollTo(0, 0)); await parkPointer(p, 1440); await p.waitForTimeout(450)
  const seq: unknown[] = []
  const max = await p.evaluate(() => document.documentElement.scrollHeight - innerHeight)
  for (const y of [0, 100, 200, 400, 300, 700, 1200, 1150, 100, 0].map((v) => Math.min(v, max))) {
    await p.evaluate((v) => window.scrollTo(0, v), y); await p.waitForTimeout(110)
    seq.push({ y, header: await p.evaluate(() => document.getElementById('hd')!.className) })
  }
  t.headerOnScroll = seq
  return t
}

async function mobileTrace(p: Page) {
  const t: Record<string, unknown> = {}
  const st = () => p.evaluate(() => ({
    drawer: document.getElementById('dr')!.className, body: document.body.className, bodyOverflow: document.body.style.overflow,
    header: document.getElementById('hd')!.className,
    btn: { expanded: document.getElementById('mb')!.getAttribute('aria-expanded'), label: document.getElementById('mb')!.getAttribute('aria-label') },
    icon: document.getElementById('mi')!.getAttribute('d'),
    details: [...document.querySelectorAll('#dr details')].map((d) => (d as HTMLDetailsElement).open),
  }))
  t.initial = await st()
  await p.locator('#mb').click(); await p.waitForTimeout(100); t.opened = await st()
  const sums = p.locator('#dr details > summary')
  await sums.first().click(); await p.waitForTimeout(100); t.firstSection = await st()
  if ((await sums.count()) > 1) { await sums.nth(1).click(); await p.waitForTimeout(100); t.secondSection = await st() }
  await p.locator('#mb').click(); await p.waitForTimeout(100); t.closed = await st()
  await p.evaluate(() => window.scrollTo(0, Math.min(300, document.documentElement.scrollHeight))); await p.waitForTimeout(120)
  t.afterScrollDown = await st()
  await p.evaluate(() => window.scrollTo(0, 250)); await p.waitForTimeout(120)
  await p.locator('#mb').click(); await p.waitForTimeout(100); t.openedWhenScrolled = await st()
  await p.locator('#mb').click(); await p.waitForTimeout(100); t.closedWhenScrolled = await st()
  return t
}


// Generic interaction trace: used for every page of kind "plain" (filters, galleries, accordions, share buttons, hire forms...).
// Clicks/fills the first interactive controls in <main> in order and records a hash of main's markup after each step.
async function genericTrace(p: Page) {
  const out: string[] = []
  const hash = async () => {
    const sig = (await domSignature(p)).join('\n')
    let x = 5381; for (let k = 0; k < sig.length; k++) x = ((x << 5) + x + sig.charCodeAt(k)) | 0
    const h = await p.evaluate(() => `${Math.round(document.querySelector('main')!.getBoundingClientRect().height)}:${document.activeElement?.tagName}:${location.hash}`)
    return `${sig.length}:${x}:${h}`
  }
  out.push('initial ' + (await hash()))
  const text = 'main input:not([type=checkbox]):not([type=radio]):not([type=hidden]):not([type=file]):not([type=submit]):not([type=button]), main textarea'
  const nt = Math.min(await p.locator(text).count(), 6)
  for (let i = 0; i < nt; i++) {
    const el = p.locator(text).nth(i)
    if (!(await el.isVisible())) { out.push('text-hidden'); continue }
    await el.fill('a'); await p.waitForTimeout(80); out.push(`text${i} ${await hash()}`)
  }
  const sel = 'main button:not([type=submit]), main summary, main [role=tab], main input[type=checkbox], main input[type=radio], main select'
  const n = Math.min(await p.locator(sel).count(), 30)
  for (let i = 0; i < n; i++) {
    const el = p.locator(sel).nth(i)
    if (!(await el.isVisible())) { out.push('hidden'); continue }
    const tag = await el.evaluate((e) => e.tagName)
    if (tag === 'SELECT') { if ((await el.locator('option').count()) > 1) await el.selectOption({ index: 1 }) } else await el.click({ timeout: 2000 }).catch(() => {})
    await p.waitForTimeout(80)
    out.push(`step${i} ${await hash()}`)
  }
  return out
}

for (const pg of PAGES) {
  test(`[${pg.name}] desktop: header, mega panels, keyboard, scrim and scroll behavior match`, async ({ browser }) => { await expectSame(browser, pg, 1440, desktopTrace) })
  test(`[${pg.name}] mobile: menu button, drawer, accordion sections and scroll lock match`, async ({ browser }) => { await expectSame(browser, pg, 390, mobileTrace) })

  if (pg.kind === 'plain') {
    test(`[${pg.name}] controls in main behave the same (clicks, fills, selects, toggles)`, async ({ browser }) => { await expectSame(browser, pg, 1440, genericTrace) })
  }

  if (pg.kind === 'home') {
    const statementTrace = async (p: Page) => {
      const out: unknown[] = []
      for (const f of [0, 0.2, 0.3, 0.4, 0.5, 0.6, 0.8, 1]) {
        await p.evaluate((fr) => { const run = document.querySelector('.stmt-run') as HTMLElement; const top = run.getBoundingClientRect().top + window.scrollY; window.scrollTo(0, top + fr * (run.offsetHeight - innerHeight)) }, f)
        await p.waitForTimeout(120)
        out.push(await p.evaluate((fr) => { const l2 = document.querySelector('.stmt-layer.l2') as HTMLElement; return { f: fr, p: Number(l2.style.getPropertyValue('--p')).toFixed(3), clip: getComputedStyle(l2).clipPath } }, f))
      }
      return out
    }
    test(`[${pg.name}] pinned statement: wipe progress follows scroll identically`, async ({ browser }) => { await expectSame(browser, pg, 1440, statementTrace) })

    const chipTrace = async (p: Page) => {
      const out: unknown[] = []
      const chips = p.locator('.chip:not([hidden])')
      const n = await chips.count()
      for (let i = 0; i < n; i++) {
        await chips.nth(i).scrollIntoViewIfNeeded(); await chips.nth(i).click(); await p.waitForTimeout(80)
        out.push(await p.evaluate(() => ({ pressed: [...document.querySelectorAll('.chip')].map((c) => c.getAttribute('aria-pressed')), hidden: [...document.querySelectorAll('#pgrid .card')].map((c) => (c as HTMLElement).hidden), count: document.getElementById('pcount')!.textContent })))
      }
      return out
    }
    test(`[${pg.name}] project filter chips: pressed state, hidden cards and live count match`, async ({ browser }) => { await expectSame(browser, pg, 1440, chipTrace) })

    const anim = (p: Page) => p.evaluate(() => [...document.querySelectorAll('.hero, .hero *')].map((e) => { const c = getComputedStyle(e); return `${e.tagName.toLowerCase()}.${[...e.classList].join('.')}|${c.animationName}|${c.animationDuration}|${c.animationDelay}|${c.animationTimingFunction}|${c.animationFillMode}` }).filter((s) => !s.includes('|none|')))
    test(`[${pg.name}] hero entrance animation uses the same keyframes and timing`, async ({ browser }) => { await expectSame(browser, pg, 1440, anim, { freeze: false }) })

    const cookieTrace = async (p: Page) => {
      const t: Record<string, unknown> = {}
      const st = () => p.evaluate(() => { const b = document.getElementById('sw-cookie'); return { present: !!b, hidden: b ? (b as HTMLElement).hidden : null, cookie: document.cookie.match(/sw_consent=(\w+)/)?.[1] ?? null, active: document.activeElement?.textContent?.trim().slice(0, 30) ?? null } })
      t.initial = await st()
      await p.locator('#sw-cookie .swc-o').click(); await p.waitForTimeout(400); t.afterEssential = await st()
      await p.locator('[data-cookie-settings]').first().click(); await p.waitForTimeout(150); t.reopened = await st()
      await p.keyboard.press('Escape'); await p.waitForTimeout(400); t.afterEscape = await st()
      await p.locator('[data-cookie-settings]').first().click(); await p.waitForTimeout(150)
      await p.locator('#sw-cookie .swc-s').click(); await p.waitForTimeout(400); t.afterAccept = await st()
      return t
    }
    test(`[${pg.name}] cookie banner: choices, cookie value, reopen from footer, Escape`, async ({ browser }) => { await expectSame(browser, pg, 1440, cookieTrace, { banner: true }) })
  }

  if (pg.kind === 'contact') {
    const contactTrace = async (p: Page) => {
      const t: Record<string, unknown> = {}
      const snap = () => p.evaluate(() => ({
        type: (document.querySelector('#cf input[name=type]:checked') as HTMLInputElement | null)?.value ?? null,
        label: document.getElementById('ml')?.textContent?.replace(/\s+/g, ' ').trim() ?? null, helpHidden: (document.getElementById('mh') as HTMLElement | null)?.hidden ?? null, button: document.getElementById('sb')?.textContent ?? null,
        groups: [...document.querySelectorAll('#cf [data-t]')].map((w) => `${(w as HTMLElement).dataset.t}:${(w as HTMLElement).hidden}`),
        disabled: [...document.querySelectorAll('#cf input,#cf select,#cf textarea')].filter((e) => (e as HTMLInputElement).disabled).map((e) => (e as HTMLInputElement).id || (e as HTMLInputElement).name).join(','),
      }))
      const types: string[] = await p.locator('#cf input[name=type]').evaluateAll((e) => e.map((x) => (x as HTMLInputElement).value))
      for (const v of types) {
        await p.locator(`#cf input[name=type][value="${v}"]`).check({ force: true }); await p.waitForTimeout(80)
        t[`type-${v}`] = await snap()
        await p.locator('#cf button[type=submit]').click(); await p.waitForTimeout(150)
        t[`errors-${v}`] = await p.evaluate(() => ({
          summary: document.getElementById('st')?.textContent?.replace(/\s+/g, ' ').trim() ?? null,
          list: [...document.querySelectorAll('#sl li')].map((l) => l.textContent),
          invalid: [...document.querySelectorAll('#cf [aria-invalid="true"]')].map((e) => e.id).join(','),
          messages: [...document.querySelectorAll('#cf .err')].map((e) => `${e.id}=${e.textContent}`),
          focus: (document.activeElement as HTMLElement)?.id || document.activeElement?.tagName || null,
        }))
      }
      // field level validation on blur
      await p.locator('#cf input[name=type][value="project"]').check({ force: true }); await p.waitForTimeout(80)
      for (const [id, val] of [['name', 'x'], ['phone', '123'], ['email', 'nope'], ['location', 'x'], ['message', 'short']] as const) {
        // scoped to the form: the SVG sprite also has <symbol id="email">, so a bare #email would be ambiguous
        const el = p.locator('#cf #' + id)
        if (!(await el.count()) || !(await el.isVisible())) { t[`blur-${id}`] = 'not visible'; continue }
        await el.fill(val); await el.blur(); await p.waitForTimeout(60)
        t[`blur-${id}`] = await p.evaluate((i) => ({ invalid: document.querySelector('#cf #' + i)!.getAttribute('aria-invalid'), msg: document.getElementById(i + '-e')?.textContent ?? null }), id)
      }
      // file picker
      if (await p.locator('#files').count()) {
        await p.locator('#files').setInputFiles([
          { name: 'plan.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(2048) },
          { name: 'photo.jpg', mimeType: 'image/jpeg', buffer: Buffer.alloc(300000) },
          { name: 'virus.exe', mimeType: 'application/octet-stream', buffer: Buffer.alloc(100) },
          { name: 'a.png', mimeType: 'image/png', buffer: Buffer.alloc(100) },
          { name: 'b.png', mimeType: 'image/png', buffer: Buffer.alloc(100) },
        ])
        await p.waitForTimeout(150)
        t.files = await p.evaluate(() => ({ list: [...document.querySelectorAll('#fl li')].map((l) => l.textContent), err: document.getElementById('files-e')?.textContent ?? null, stat: document.getElementById('fstat')?.textContent ?? null, n: (document.getElementById('files') as HTMLInputElement).files!.length }))
        await p.locator('#fl .fx').first().click(); await p.waitForTimeout(100)
        t.afterRemove = await p.evaluate(() => ({ list: [...document.querySelectorAll('#fl li')].map((l) => l.textContent), stat: document.getElementById('fstat')?.textContent ?? null }))
      }
      // deep links: ?type=hire&equipment=...
      return t
    }
    test(`[${pg.name}] enquiry form: type switching, validation messages and file picker match`, async ({ browser }) => { await expectSame(browser, pg, 1440, contactTrace) })
    test(`[${pg.name}] enquiry form deep link ?type=hire preselects the type`, async ({ browser }) => {
      const read = async (url: string) => { const c = await browser.newContext(); const p = await c.newPage(); await open(p, url + '?type=hire', 1440); const r = await p.evaluate(() => (document.querySelector('#cf input[name=type]:checked') as HTMLInputElement)?.value); await c.close(); return r }
      expect(await read(targetUrl(pg))).toEqual(await read(refUrl(pg)))
    })
  }
}
