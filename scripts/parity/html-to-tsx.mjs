#!/usr/bin/env node
// Mechanical HTML -> TSX converter. It does NOT interpret or "improve" anything: it re-spells the markup in JSX.
//
//   node scripts/parity/html-to-tsx.mjs <page.html> <outDir> <Name>
//
// Writes into <outDir>:
//   sprite.tsx  scrim.tsx  header.tsx  drawer.tsx  footer.tsx  actions.tsx   (shared chrome, from this page)
//   main.<Name>.tsx                                                           (the <main> of this page)
// and prints which chrome parts differ from <outDir>/.chrome-baseline.json (written by the first page converted),
// so you can see exactly what varies per page (for example aria-current on the active nav link).
//
// Inline <script> and <style> elements are skipped (port scripts separately). Comments are dropped.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import path from 'node:path'
import { parse } from 'parse5'

const [, , input, outDir, name = 'Page'] = process.argv
if (!input || !outDir) { console.error('usage: html-to-tsx.mjs <page.html> <outDir> <Name>'); process.exit(1) }

const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr'])
const INLINE = new Set(['a', 'abbr', 'b', 'button', 'code', 'em', 'i', 'img', 'input', 'label', 'select', 'small', 'span', 'strong', 'sub', 'sup', 'svg', 'textarea', 'time', 'u', 'br'])
const ATTR = {
  class: 'className', for: 'htmlFor', tabindex: 'tabIndex', maxlength: 'maxLength', minlength: 'minLength', novalidate: 'noValidate',
  enctype: 'encType', autocomplete: 'autoComplete', crossorigin: 'crossOrigin', fetchpriority: 'fetchPriority', srcset: 'srcSet',
  readonly: 'readOnly', colspan: 'colSpan', rowspan: 'rowSpan', datetime: 'dateTime', contenteditable: 'contentEditable',
  spellcheck: 'spellCheck', autofocus: 'autoFocus', inputmode: 'inputMode', enterkeyhint: 'enterKeyHint', playsinline: 'playsInline',
  viewbox: 'viewBox', 'xlink:href': 'xlinkHref', 'xml:space': 'xmlSpace', accesskey: 'accessKey', usemap: 'useMap', formaction: 'formAction',
}
const BOOL = new Set(['hidden', 'disabled', 'multiple', 'required', 'novalidate', 'open', 'readonly', 'defer', 'async', 'autofocus', 'selected', 'checked', 'inert'])
const hasUpper = (s) => /[A-Z]/.test(s)
const warnings = []

const attrName = (n) => {
  if (ATTR[n]) return ATTR[n]
  if (n.startsWith('aria-') || n.startsWith('data-')) return n
  if (hasUpper(n)) return n // SVG attributes parse5 already camel-cased (viewBox, ...)
  if (n.includes('-') && !n.includes(':')) return n.replace(/-([a-z])/g, (_, c) => c.toUpperCase()) // stroke-width, fill-rule, clip-rule...
  return n
}
const lit = (s) => JSON.stringify(s)
const attrVal = (v) => (/^[^"'{}<>&\\\n]*$/.test(v) ? `"${v}"` : `{${lit(v)}}`)

function styleObj(css) {
  const parts = []; let depth = 0, cur = ''
  for (const ch of css) { if (ch === '(') depth++; if (ch === ')') depth--; if (ch === ';' && depth === 0) { parts.push(cur); cur = '' } else cur += ch }
  if (cur.trim()) parts.push(cur)
  const items = parts.map((d) => d.trim()).filter(Boolean).map((d) => {
    const i = d.indexOf(':'); const k = d.slice(0, i).trim(), v = d.slice(i + 1).trim()
    const key = k.startsWith('--') ? lit(k) : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase())
    return `${key}: ${lit(v)}`
  })
  return `{{ ${items.join(', ')} }}`
}

function jsxAttrs(el, ctx) {
  const out = []
  const type = (el.attrs.find((a) => a.name === 'type') || {}).value
  for (const a of el.attrs) {
    let n = a.name, v = a.value
    if (el.tagName === 'option' && n === 'selected') { ctx.selected = true; continue }
    if (/^on[a-z]+$/.test(n)) { // inline event handler attribute: React needs a function, and the page becomes a client component
      const camel = 'on' + n[2].toUpperCase() + n.slice(3)
      if (/^\s*return\s+false;?\s*$/.test(v)) { out.push(`${camel}={(e) => e.preventDefault()}`); ctx.client = true }
      else warnings.push(`<${el.tagName}> ${n}="${v}" was dropped: port this inline handler by hand`)
      continue
    }
    if (n === 'style') { out.push(`style=${styleObj(v)}`); continue }
    if (el.tagName === 'input' && n === 'checked') { out.push('defaultChecked'); continue }
    if (el.tagName === 'input' && n === 'value' && !['radio', 'checkbox', 'submit', 'button', 'reset', 'hidden'].includes(type)) { out.push(`defaultValue=${attrVal(v)}`); continue }
    if (el.tagName === 'select' && n === 'value') { out.push(`defaultValue=${attrVal(v)}`); continue }
    const jn = attrName(n)
    if (BOOL.has(n) && (v === '' || v === n)) out.push(jn)
    else if (v === '' && n === 'crossorigin') out.push(`${jn}=""`)
    else out.push(`${jn}=${attrVal(v)}`)
  }
  return out
}

const isEl = (n) => !!n.tagName
const isText = (n) => n.nodeName === '#text'
const inlineish = (n) => !n || isText(n) || (isEl(n) && INLINE.has(n.tagName))

const NO_WS = new Set(['svg', 'symbol', 'defs', 'g', 'select', 'datalist', 'optgroup', 'table', 'thead', 'tbody', 'tfoot', 'tr', 'colgroup'])
function children(el, pre) {
  const kids = (el.tagName === 'template' ? el.content.childNodes : el.childNodes).filter((c) => !(c.nodeName === '#comment') && !(isEl(c) && (c.tagName === 'script' || c.tagName === 'style')))
  const out = []
  kids.forEach((c, i) => {
    if (isText(c)) {
      let t = c.value
      if (!pre) {
        if (!t.trim()) { // whitespace between two siblings is rendered (CSS may make <li>/<a> inline-block), so keep one space
          if (!NO_WS.has(el.tagName) && i > 0 && i < kids.length - 1) out.push({ text: ' ' })
          return
        }
        t = t.replace(/\s+/g, ' ')
      }
      out.push({ text: t })
    } else if (isEl(c)) out.push({ el: c })
  })
  return out
}

function gen(el, ind, pre = false) {
  const tag = el.tagName
  const pad = '  '.repeat(ind)
  const ctx = {}
  const kids = children(el, pre || tag === 'pre' || tag === 'textarea')
  let attrs = jsxAttrs(el, ctx)
  if (tag === 'select') { // hoist <option selected> to defaultValue on the select
    const sel = el.childNodes.find((o) => o.tagName === 'option' && o.attrs.some((a) => a.name === 'selected'))
    if (sel) {
      const va = sel.attrs.find((a) => a.name === 'value')
      const text = (sel.childNodes || []).filter((c) => c.nodeName === '#text').map((c) => c.value).join('').replace(/\s+/g, ' ').trim()
      attrs.push(`defaultValue=${attrVal(va ? va.value : text)}`) // an option without a value attribute submits its text
    }
  }
  if (tag === 'textarea') {
    const t = kids.filter((k) => k.text !== undefined).map((k) => k.text).join('')
    if (t.trim()) attrs.push(`defaultValue=${attrVal(t)}`)
    return `${pad}<textarea${attrs.length ? ' ' + attrs.join(' ') : ''} />`
  }
  const open = `<${tag}${attrs.length ? ' ' + attrs.join(' ') : ''}`
  if (VOID.has(tag)) return `${pad}${open} />`
  if (!kids.length) return `${pad}${open}></${tag}>`
  const body = kids.map((k) => {
    if (k.text !== undefined) {
      const t = k.text
      if (t === ' ') return `${pad}  {" "}`
      return /[{}<>&'"\\]|^\s|\s$/.test(t) ? `${pad}  {${lit(t)}}` : `${pad}  ${t}`
    }
    return gen(k.el, ind + 1, pre)
  }).join('\n')
  return `${pad}${open}>\n${body}\n${pad}</${tag}>`
}

const walk = (n, f) => { if (isEl(n)) f(n); (n.childNodes || []).forEach((c) => walk(c, f)); if (n.content) walk(n.content, f) }
const cls = (n) => ((n.attrs.find((a) => a.name === 'class') || {}).value || '').split(/\s+/)
const doc = parse(readFileSync(input, 'utf8'))
const found = {}
walk(doc, (n) => {
  if (n.tagName === 'svg' && n.childNodes.some((c) => c.tagName === 'symbol') && !found.sprite) found.sprite = n
  else if (n.tagName === 'div' && cls(n).includes('scrim')) found.scrim = n
  else if (n.tagName === 'header' && !found.header) found.header = n
  else if (n.tagName === 'div' && cls(n).includes('drawer')) found.drawer = n
  else if (n.tagName === 'main' && !found.main) found.main = n
  else if (n.tagName === 'footer' && !found.footer) found.footer = n
  else if (n.tagName === 'nav' && cls(n).includes('actions')) found.actions = n
})

mkdirSync(outDir, { recursive: true })
// A component name may not start with a digit (404.html would have produced `404Main`), so prefix those with `Page`.
const fn = (s) => { const p = s.replace(/(^|[-_.])(\w)/g, (_, __, c) => c.toUpperCase()); return /^\d/.test(p) ? `Page${p}` : p }
const files = { sprite: 'LogoSprite', scrim: 'Scrim', header: 'SiteHeader', drawer: 'MobileDrawer', footer: 'SiteFooter', actions: 'MobileActionBar' }
const baselinePath = process.env.CHROME_BASELINE || path.join(outDir, '.chrome-baseline.json')
const baseline = existsSync(baselinePath) ? JSON.parse(readFileSync(baselinePath, 'utf8')) : null
const nextBaseline = baseline || {}
const rep = []

function emit(file, comp, el) {
  const code = gen(el, 2)
  const src = `${/\bon[A-Z][A-Za-z]+=\{/.test(code) ? "'use client'\n" : ''}/* eslint-disable @next/next/no-img-element */\n// GENERATED by scripts/parity/html-to-tsx.mjs from ${path.basename(input)}.\n// Structure is a faithful re-spelling of the reference. Change text, href, src and alt to props only.\nexport function ${comp}() {\n  return (\n${code}\n  )\n}\n`
  writeFileSync(path.join(outDir, file), src)
  return code
}

for (const [key, comp] of Object.entries(files)) {
  if (!found[key]) { rep.push(`MISSING ${key}`); continue }
  const code = emit(`${key}.tsx`, comp, found[key])
  if (baseline && baseline[key] !== undefined) {
    if (baseline[key] !== code) {
      const A = baseline[key].split('\n'), B = code.split('\n')
      const diffs = []
      for (let i = 0; i < Math.max(A.length, B.length) && diffs.length < 6; i++) if (A[i] !== B[i]) diffs.push(`    line ${i + 1}\n      first page: ${(A[i] || '').trim()}\n      ${name}: ${(B[i] || '').trim()}`)
      rep.push(`${key}: DIFFERS from the first converted page (${diffs.length}+ lines)\n${diffs.join('\n')}`)
    } else rep.push(`${key}: identical to the first converted page`)
  } else nextBaseline[key] = code
}
if (found.main) { const code = gen(found.main, 2); writeFileSync(path.join(outDir, `main.${name}.tsx`), `${/\bon[A-Z][A-Za-z]+=\{/.test(code) ? "'use client'\n" : ''}/* eslint-disable @next/next/no-img-element */\n// GENERATED by scripts/parity/html-to-tsx.mjs from ${path.basename(input)}.\nexport function ${fn(name)}Main() {\n  return (\n${code}\n  )\n}\n`) } else rep.push('MISSING main')

// Facts about each page that the Next.js layout has to reproduce but that are not part of the JSX:
// <html lang>, <body class>, classes a head script adds to <html>, other inline head scripts, canonical, JSON-LD, robots.
{
  const el = (tag) => { let r; walk(doc, (n) => { if (!r && n.tagName === tag) r = n }); return r }
  const at = (n, a) => ((n && n.attrs.find((x) => x.name === a)) || {}).value
  const txt = (n) => (n.childNodes || []).map((c) => c.value || '').join('')
  const head = el('head'), headScripts = []; let ld = 0, canonical = false, robots = ''
  if (head) walk(head, (n) => {
    if (n.tagName === 'script' && !at(n, 'src')) { if (at(n, 'type') === 'application/ld+json') ld++; else headScripts.push(txt(n).trim()) }
    if (n.tagName === 'link' && at(n, 'rel') === 'canonical') canonical = true
    if (n.tagName === 'meta' && at(n, 'name') === 'robots') robots = at(n, 'content') || ''
  })
  const htmlClass = [...headScripts.join('\n').matchAll(/documentElement\.classList\.add\('([^']+)'\)/g)].map((m) => m[1])
  writeFileSync(path.join(outDir, 'meta.json'), JSON.stringify({ source: path.basename(input), lang: at(el('html'), 'lang') || 'en', bodyClass: at(el('body'), 'class') || '', htmlClassAddedByHeadScript: htmlClass, headInlineScripts: headScripts, canonical, jsonLdBlocks: ld, robots }, null, 2) + '\n')
}

if (!baseline) writeFileSync(baselinePath, JSON.stringify(nextBaseline))
console.log(`converted ${path.basename(input)} -> ${outDir}\n` + rep.map((r) => '  ' + r).join('\n') + (warnings.length ? '\n  WARNINGS\n' + [...new Set(warnings)].map((w) => '    ' + w).join('\n') : ''))
