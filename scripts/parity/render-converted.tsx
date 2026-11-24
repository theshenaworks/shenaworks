// Renders the generated components back to static HTML so the conversion itself can be tested.
//   tsx scripts/parity/render-converted.tsx <generatedRoot> <refDir> <outDir> name=file.html ...
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'

const [, , genRoot, refDir, outDir, ...pages] = process.argv
mkdirSync(outDir, { recursive: true })
for (const f of readdirSync(refDir)) if (!f.endsWith('.html') && statSync(path.join(refDir, f)).isFile()) copyFileSync(path.join(refDir, f), path.join(outDir, f))

const load = async (dir: string, file: string, exp: string) => (await import(pathToFileURL(path.resolve(dir, file)).href))[exp]
async function main() {
for (const spec of pages) {
  const [name, file] = spec.split('=')
  const dir = path.join(genRoot, name)
  const src = readFileSync(path.join(refDir, file), 'utf8')
  const head = src.match(/<head>[\s\S]*?<\/head>/)![0]
  const bodyOpen = src.match(/<body[^>]*>/)![0]
  const Main = await load(dir, `main.${name}.tsx`, Object.keys(await import(pathToFileURL(path.resolve(dir, `main.${name}.tsx`)).href)).find((k) => k.endsWith('Main'))!)
  const parts = [await load(dir, 'sprite.tsx', 'LogoSprite'), await load(dir, 'scrim.tsx', 'Scrim'), await load(dir, 'header.tsx', 'SiteHeader'), await load(dir, 'drawer.tsx', 'MobileDrawer'), Main, await load(dir, 'footer.tsx', 'SiteFooter'), await load(dir, 'actions.tsx', 'MobileActionBar')]
  const body = parts.map((P) => renderToStaticMarkup(createElement(P))).join('\n')
  // Re-attach the page's original scripts (inline and src) so the converted markup runs with the same behaviour.
  const scripts = (src.slice(src.indexOf('<body')).match(/<script\b[^>]*>[\s\S]*?<\/script>/g) || []).join('\n')
  writeFileSync(path.join(outDir, file), `<!DOCTYPE html>\n<html lang="${(src.match(/<html[^>]*lang="([^"]+)"/) || [])[1] || 'en'}">\n${head}\n${bodyOpen}\n${body}\n${scripts}\n</body>\n</html>\n`)
}
console.log(`rendered ${pages.length} page(s) -> ${outDir}`)
}
main().catch((e) => { console.error(e); process.exit(1) })
