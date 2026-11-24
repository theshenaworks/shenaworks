// Static server for the prepared reference (default http://localhost:4173) plus the shared /parity/ and /fonts/ files.
//   REF_DIR=.parity/ref  REF_PORT=4173
import http from 'node:http'
import { readFileSync, existsSync, statSync } from 'node:fs'
import path from 'node:path'
const root = process.cwd()
const dir = path.resolve(root, process.env.REF_DIR || '.parity/ref')
const port = Number(process.env.REF_PORT || 4173)
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.woff2': 'font/woff2', '.json': 'application/json' }
http.createServer((req, res) => {
  let url = decodeURIComponent(new URL(req.url, 'http://x').pathname)
  if (url === '/') url = '/index.html'
  let file = url.startsWith('/parity/') || url.startsWith('/fonts/') ? path.join(root, 'public', url) : path.join(dir, url)
  if (!existsSync(file) && !path.extname(file) && existsSync(file + '.html')) file += '.html'
  if (file.startsWith(dir) || file.startsWith(path.join(root, 'public'))) {
    if (existsSync(file) && statSync(file).isFile()) {
      res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' })
      return res.end(readFileSync(file))
    }
  }
  res.writeHead(404); res.end('not found')
}).listen(port, () => console.log(`reference ${dir} on http://localhost:${port}`))
