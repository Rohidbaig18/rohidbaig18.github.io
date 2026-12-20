// Writes public/demos/<id>/index.html for every config in demos.config.mjs.
// Usage: npm run demos
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import demos from './demos.config.mjs'

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'demos')

for (const d of demos) {
  const { id, ...cfg } = d
  // Hand-built sites (marked "data-handbuilt" in their HTML) are never overwritten.
  const out = join(root, id, 'index.html')
  if (existsSync(out) && readFileSync(out, 'utf8').includes('data-handbuilt')) {
    console.log('skip', `demos/${id}/index.html (hand-built)`)
    continue
  }
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex">
  <title>${d.name} | ${d.tagline}</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="../_engine/engine.css">
</head>
<body>
  <!-- Concept demo for a fictional business, by Rohid Baig.
       Edit the config below, or replace this whole file with a hand-built site. -->
  <script>
    window.DEMO = ${JSON.stringify(cfg, null, 2).replace(/\n/g, '\n    ')}
  </script>
  <script src="../_engine/engine.js"></script>
</body>
</html>
`
  const dir = join(root, id)
  mkdirSync(dir, { recursive: true })
  writeFileSync(join(dir, 'index.html'), html)
  console.log('wrote', `demos/${id}/index.html`)
}
