import type { Page } from '@playwright/test'

const ROOTS = ['svg:has(symbol#shena-logo)', '.scrim', 'header', '.drawer', 'main', 'footer', 'nav.actions']

/** Serialises the structural DOM of the compared regions into comparable text lines. */
export async function domSignature(page: Page): Promise<string[]> {
  return page.evaluate((ROOTS) => {
    // Attributes that legitimately differ between a hand-written <img> and next/image are ignored.
    const IGNORE = new Set(['style', 'srcset', 'sizes', 'decoding', 'loading', 'fetchpriority', 'data-nimg', 'nonce', 'width', 'height'])
    const norm = (s: string) => s.replace(/\s+/g, ' ').trim()
    const hrefNorm = (v: string) => { if (v.startsWith('#')) return v; try { const u = new URL(v, location.href); return u.origin === location.origin ? u.pathname + u.search + u.hash : u.href } catch { return v } }
    const imgName = (v: string) => {
      try {
        const u = new URL(v, location.href)
        const inner = u.searchParams.get('url')
        const p = inner ? decodeURIComponent(inner) : u.pathname
        return p.split('/').pop() || p
      } catch { return v }
    }
    const lines: string[] = []
    const walk = (el: Element, depth: number) => {
      const tag = el.tagName.toLowerCase()
      const cls = [...el.classList].sort().join('.')
      const attrs: string[] = []
      for (const a of [...el.attributes].sort((x, y) => x.name.localeCompare(y.name))) {
        if (a.name === 'class' || IGNORE.has(a.name) || /^on[a-z]+$/.test(a.name)) continue
        let v = a.value
        // share links etc. embed the page's own URL (raw or URL-encoded); host and route differ between reference and app
        for (const [needle, token] of [[location.href, '<url>'], [location.origin + location.pathname, '<url>'], [location.origin, '<origin>'], [location.pathname, '<path>']] as const) {
          v = v.split(needle).join(token).split(encodeURIComponent(needle)).join(token)
        }
        if ((a.name === 'href' || a.name === 'xlink:href') && tag !== 'use') v = hrefNorm(v)
        if (a.name === 'src' && tag === 'img') v = imgName(v)
        attrs.push(`${a.name}=${JSON.stringify(norm(v))}`)
      }
      const kids = [...el.children]
      const text = kids.length
        ? [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => norm(n.textContent || '')).filter(Boolean).join('|')
        : norm(el.textContent || '')
      lines.push(`${depth}\t${tag}${cls ? '.' + cls : ''}${attrs.length ? ' [' + attrs.join(' ') + ']' : ''}${text ? ' "' + text + '"' : ''}`)
      for (const k of kids) walk(k, depth + 1)
    }
    for (const sel of ROOTS) {
      const el = document.querySelector(sel)
      if (!el) { lines.push(`0\tMISSING ${sel}`); continue }
      walk(el, 0)
    }
    lines.push(`0\tbody.class=${[...document.body.classList].sort().join('.')}`)
    return lines
  }, ROOTS)
}

/** Computed style + geometry for every element of the compared regions, in document order. */
export async function styleSignature(page: Page): Promise<{ id: string; v: string }[]> {
  return page.evaluate((ROOTS) => {
    const PROPS = ['display', 'position', 'top', 'right', 'bottom', 'left', 'z-index', 'width', 'height', 'min-height', 'max-width',
      'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left',
      'border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width', 'border-top-style', 'border-bottom-style',
      'border-top-color', 'border-bottom-color', 'border-radius', 'box-shadow', 'background-color', 'background-image', 'background-size', 'background-position',
      'color', 'font-family', 'font-size', 'font-weight', 'font-style', 'line-height', 'letter-spacing', 'text-transform', 'text-align', 'text-decoration-line',
      'opacity', 'transform', 'overflow-x', 'overflow-y', 'visibility', 'object-fit', 'aspect-ratio', 'clip-path',
      'grid-template-columns', 'grid-template-rows', 'grid-column-start', 'grid-column-end', 'grid-row-start', 'grid-row-end', 'row-gap', 'column-gap',
      'align-items', 'align-content', 'justify-content', 'justify-items', 'flex-direction', 'flex-wrap', 'flex-grow', 'flex-shrink', 'cursor', 'list-style-type', 'white-space']
    const out: { id: string; v: string }[] = []
    const label = (el: Element) => el.tagName.toLowerCase() + (el.classList.length ? '.' + [...el.classList].sort().join('.') : '') + (el.id ? '#' + el.id : '')
    const r = (n: number) => Math.round(n * 2) / 2
    const walk = (el: Element, path: string) => {
      const cs = getComputedStyle(el)
      const bb = el.getBoundingClientRect()
      const geo = `box=${r(bb.left)},${r(bb.top + window.scrollY)},${r(bb.width)},${r(bb.height)}`
      const propVal = (p: string) => {
        const val = cs.getPropertyValue(p)
        // Next.js 16 Turbopack/LightningCSS minifies `background:none` to `background:0 0` (0px 0px === 0% 0%).
        if (p === 'background-position' && val === '0px 0px') return '0% 0%'
        return val
      }
      out.push({ id: path + ' ' + label(el), v: geo + ' ' + PROPS.map((p) => `${p}:${propVal(p)}`).join(';') })
      ;[...el.children].forEach((k, i) => walk(k, `${path}/${i}`))
    }
    ROOTS.forEach((sel, i) => { const el = document.querySelector(sel); if (el) walk(el, `r${i}`) })
    return out
  }, ROOTS)
}
