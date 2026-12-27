// Preview server: studio/out first, then the existing public folder (demos, samples, images).
import { createServer } from 'node:http'; import { readFile, stat } from 'node:fs/promises'; import { dirname, extname, join, normalize } from 'node:path'; import { fileURLToPath } from 'node:url'
const h = dirname(fileURLToPath(import.meta.url)), roots = [join(h, 'out'), join(h, '../public')]
const T = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.json': 'application/json', '.vcf': 'text/vcard' }
createServer(async (q, r) => { let u = normalize(decodeURIComponent(q.url.split('?')[0])).replace(/^([/\\]?\.\.)+/, '')
  for (const root of roots) { try { let p = join(root, u), s = await stat(p); if (s.isDirectory()) { if (!/[\\/]$/.test(u)) { r.writeHead(301, { Location: q.url + '/' }); return r.end() } p = join(p, 'index.html') } const b = await readFile(p); r.writeHead(200, { 'Content-Type': (T[extname(p)] || 'application/octet-stream') + '; charset=utf-8', 'Cache-Control': 'no-store' }); return r.end(b) } catch {} }
  r.writeHead(404); r.end('Not found') }).listen(5185, '127.0.0.1', () => console.log('http://localhost:5185'))
