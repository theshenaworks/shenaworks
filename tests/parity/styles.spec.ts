import { test, expect } from '@playwright/test'
import { WIDTHS, open } from './helpers'
import { PAGES, refUrl, targetUrl } from './pages'
import { domSignature, styleSignature } from './signature'

// Computed style + geometry of EVERY element in header, drawer, main, footer and action bar, per page, at every width.
for (const pg of PAGES) for (const w of WIDTHS) {
  test(`[${pg.name}] computed styles and geometry @${w}px`, async ({ browser }) => {
    const ctx = await browser.newContext()
    const ref = await ctx.newPage(), tgt = await ctx.newPage()
    await open(ref, refUrl(pg), w); await open(tgt, targetUrl(pg), w)
    const da = await domSignature(ref), db = await domSignature(tgt)
    expect(da.length, 'DOM node count differs: fix the DOM test first').toBe(db.length)
    const a = await styleSignature(ref), b = await styleSignature(tgt)
    const bad: string[] = []
    for (let i = 0; i < Math.min(a.length, b.length) && bad.length < 40; i++) {
      if (a[i].v === b[i].v) continue
      const pa = a[i].v.split(/;| (?=[a-z-]+:)/), pb = b[i].v.split(/;| (?=[a-z-]+:)/)
      const changed = pa.map((x, k) => (x !== pb[k] ? `${x}  =>  ${pb[k]}` : null)).filter(Boolean).slice(0, 6)
      bad.push(`${a[i].id}\n     ${changed.join('\n     ')}`)
    }
    expect(bad, `${bad.length}+ elements differ @${w}px. reference  =>  yours:\n${bad.join('\n')}\n`).toEqual([])
    await ctx.close()
  })
}
