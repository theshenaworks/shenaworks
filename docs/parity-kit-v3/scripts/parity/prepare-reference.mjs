// Prepares the reference site for the tests.
//   node scripts/parity/prepare-reference.mjs [--src docs/reference/site] [--out .parity/ref] [--download] [--local-fonts]
//
// - copies your reference folder (every .html page plus styles.css, forms.js, cookie-banner.js, images, ...) to .parity/ref
// - rewrites external photo URLs (Pexels) in the copied .html files to /parity/img/<id>.jpg
// - creates those images in public/parity/img (placeholders, or the real photos with --download) so the reference
//   and your Next.js pages load byte-identical files
// - with --local-fonts, swaps the Google Fonts <link> for @font-face rules that use your self-hosted files in public/fonts
// The originals are never modified.
import { readFileSync, writeFileSync, mkdirSync, existsSync, readdirSync, statSync, copyFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
import path from 'node:path'

const arg = (k, d) => { const i = process.argv.indexOf(k); return i > -1 ? process.argv[i + 1] : d }
const root = process.cwd()
const src = path.resolve(root, arg('--src', 'docs/reference/site'))
const out = path.resolve(root, arg('--out', '.parity/ref'))
const imgDir = path.join(root, 'public/parity/img')
const download = process.argv.includes('--download')
const localFonts = process.argv.includes('--local-fonts')
if (!existsSync(src)) { console.error(`reference folder not found: ${src}`); process.exit(1) }
mkdirSync(imgDir, { recursive: true })

function* files(dir) { for (const f of readdirSync(dir)) { const p = path.join(dir, f); if (statSync(p).isDirectory()) yield* files(p); else yield p } }

async function placeholder(file, seed) {
  const sharp = (await import('sharp')).default
  const h = createHash('md5').update(seed).digest()
  const a = [60 + (h[0] % 120), 60 + (h[1] % 100), 50 + (h[2] % 90)], b = [30 + (h[3] % 100), 30 + (h[4] % 90), 30 + (h[5] % 80)]
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1067"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="rgb(${a})"/><stop offset="1" stop-color="rgb(${b})"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><circle cx="${300 + h[6] * 4}" cy="${250 + h[7] * 2}" r="${120 + h[8]}" fill="rgba(255,255,255,.12)"/><rect x="${80 + h[9]}" y="${700 - h[10]}" width="520" height="14" fill="rgba(255,255,255,.2)"/></svg>`
  await sharp(Buffer.from(svg)).jpeg({ quality: 82 }).toFile(file)
}
const face = (fam, wt, st, file) => `@font-face{font-family:'${fam}';font-style:${st};font-weight:${wt};font-display:swap;src:url(/fonts/${file}) format('woff2')}`
const FONT_CSS = [face('Roboto', 400, 'normal', 'roboto-v32-latin-400.woff2'), face('Roboto', 400, 'italic', 'roboto-v32-latin-400italic.woff2'), face('Roboto', 700, 'normal', 'roboto-v32-latin-700.woff2'), face('Roboto Condensed', 400, 'normal', 'roboto-condensed-v27-latin-400.woff2'), face('Roboto Condensed', 700, 'normal', 'roboto-condensed-v27-latin-700.woff2')].join('\n')

const seen = new Set()
let pages = 0
for (const file of files(src)) {
  const rel = path.relative(src, file), dest = path.join(out, rel)
  mkdirSync(path.dirname(dest), { recursive: true })
  if (!file.endsWith('.html')) { copyFileSync(file, dest); continue }
  pages++
  let html = readFileSync(file, 'utf8')
  const urls = [...new Set([...html.matchAll(/https:\/\/images\.pexels\.com\/photos\/(\d+)\/[^"')\s]+/g)].map((m) => m[0]))]
  for (const url of urls) {
    const id = url.match(/photos\/(\d+)\//)[1]
    const img = path.join(imgDir, `${id}.jpg`)
    if (!existsSync(img) && !seen.has(id)) {
      if (download) { const r = await fetch(url); if (!r.ok) throw new Error(`download failed ${r.status} ${url}`); writeFileSync(img, Buffer.from(await r.arrayBuffer())) }
      else await placeholder(img, id)
    }
    seen.add(id)
    html = html.split(url).join(`/parity/img/${id}.jpg`)
  }
  if (localFonts) html = html.replace(/<link[^>]*fonts\.(googleapis|gstatic)\.com[^>]*>/g, '').replace('</head>', `<style>${FONT_CSS}</style></head>`)
  writeFileSync(dest, html)
}
console.log(`prepared ${pages} page(s) and ${seen.size} image(s): ${path.relative(root, out)}`)
