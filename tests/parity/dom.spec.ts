import { test, expect } from '@playwright/test'
import { open, diffLines } from './helpers'
import { PAGES, refUrl, targetUrl } from './pages'
import { domSignature } from './signature'

// Lines look like "<depth>\t<tag.classes [attrs] "text">". Content is compared first, then nesting depth,
// so a stray wrapper <div> is reported as a nesting problem instead of a wall of differences.
const content = (l: string) => l.slice(l.indexOf('\t') + 1)
const depth = (l: string) => Number(l.slice(0, l.indexOf('\t')))

for (const pg of PAGES) {
  test(`[${pg.name}] DOM structure, classes, attributes and text match the reference`, async ({ browser }) => {
    const ctx = await browser.newContext()
    const ref = await ctx.newPage(), tgt = await ctx.newPage()
    await open(ref, refUrl(pg), 1440); await open(tgt, targetUrl(pg), 1440)
    const a = await domSignature(ref), b = await domSignature(tgt)
    const A = a.map(content), B = b.map(content)
    if (A.join('\n') !== B.join('\n')) {
      const d = diffLines(A, B, 40)
      expect(d, `DOM content differs from the reference (${a.length} vs ${b.length} nodes). First differences:\n${d.join('\n')}\n`).toEqual([])
    }
    const i = a.findIndex((l, k) => depth(l) !== depth(b[k]))
    expect(i, i < 0 ? '' : `Same elements, different nesting. First at node ${i}: reference depth ${depth(a[i])}, yours ${depth(b[i])}\n  ${content(a[i])}\nLook for an extra or missing wrapper element just above this node.`).toBe(-1)
    await ctx.close()
  })

  test(`[${pg.name}] document head: language, title, description, canonical path, Open Graph, JSON-LD types`, async ({ browser }) => {
    const ctx = await browser.newContext()
    const ref = await ctx.newPage(), tgt = await ctx.newPage()
    await open(ref, refUrl(pg), 1440); await open(tgt, targetUrl(pg), 1440)
    const head = (p: any) => p.evaluate(() => {
      const m = (sel: string) => document.querySelector(sel)?.getAttribute('content') ?? null
      return {
        lang: document.documentElement.lang, title: document.title, description: m('meta[name="description"]'),
        viewport: m('meta[name="viewport"]'), ogTitle: m('meta[property="og:title"]'), ogDescription: m('meta[property="og:description"]'), ogType: m('meta[property="og:type"]'),
        canonicalPath: (() => { const h = document.querySelector('link[rel="canonical"]')?.getAttribute('href'); try { return h ? new URL(h).pathname : null } catch { return h ?? null } })(),
        ldTypes: [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((s) => { try { const j = JSON.parse(s.textContent || '{}'); return (Array.isArray(j['@graph']) ? j['@graph'] : [j]).map((n: any) => String(n['@type'])) } catch { return ['INVALID'] } }).sort(),
      }
    })
    expect(await head(tgt)).toEqual(await head(ref))
    await ctx.close()
  })
}
