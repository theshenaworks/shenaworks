// Proves the converter is faithful BEFORE you bind any content:
// reference HTML -> TSX -> static HTML (no scripts) -> served on :4174 -> compared with the reference by the parity tests.
//   node scripts/parity/verify-conversion.mjs index.html contact.html
//   (then)  TARGET_BASE=http://localhost:4174 pnpm parity --grep "DOM|computed|full page"
import { execFileSync } from 'node:child_process'
import { writeFileSync, mkdirSync, rmSync } from 'node:fs'
import path from 'node:path'
const root = process.cwd()
const ref = path.join(root, '.parity/ref'), gen = path.join(root, '.parity/generated'), out = path.join(root, '.parity/converted')
const pages = process.argv.slice(2)
if (!pages.length) { console.error('usage: verify-conversion.mjs index.html contact.html ...'); process.exit(1) }
const spec = []
const baseline = path.join(root, '.parity/chrome-baseline.json')
rmSync(baseline, { force: true })
for (const f of pages) {
  const name = f.replace(/\.html$/, '').replace(/[^a-z0-9]+/gi, '-')
  execFileSync('node', [path.join(root, 'scripts/parity/html-to-tsx.mjs'), path.join(ref, f), path.join(gen, name), name], { stdio: 'inherit', env: { ...process.env, CHROME_BASELINE: baseline } })
  spec.push(`${name}=${f}`)
}
mkdirSync(path.join(root, '.parity'), { recursive: true })
writeFileSync(path.join(root, '.parity/tsconfig.json'), JSON.stringify({ compilerOptions: { jsx: 'react-jsx', module: 'esnext', moduleResolution: 'bundler', target: 'es2022', strict: true, skipLibCheck: true } }))
execFileSync(process.platform === 'win32' ? 'npx.cmd' : 'npx', ['tsx', '--tsconfig', path.join(root, '.parity/tsconfig.json'), path.join(root, 'scripts/parity/render-converted.tsx'), gen, ref, out, ...spec], { stdio: 'inherit', shell: process.platform === 'win32' })
console.log('\nServe it:  REF_DIR=.parity/converted REF_PORT=4174 node scripts/parity/serve-reference.mjs')
