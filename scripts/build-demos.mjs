// Writes public/demos/<id>/index.html for every config in demos.config.mjs.
// Usage: npm run demos
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import demos from './demos.config.mjs'

// Real photos for each site's art slots (picked from Wikimedia Commons, see photos.json).
const photos = JSON.parse(readFileSync(new URL('./photos.json', import.meta.url), 'utf8'))
const pic = (p) => ({ src: p.src, alt: p.alt })
function applyPhotos(d) {
  const P = photos[d.id]
  if (!P) return d
  if (P.hero) d.hero.art = P.hero.map(pic)
  if (P.intro && d.intro) d.intro.art = pic(P.intro[0])
  if (P.cards && d.cards) d.cards.items.forEach((c, i) => P.cards[i] && (c.art = pic(P.cards[i])))
  if (P.gallery && d.gallery) d.gallery.items.forEach((g, i) => P.gallery[i] && (g[0] = pic(P.gallery[i])))
  const seen = new Set()
  d.credits = Object.values(P).flat().filter((p) => !seen.has(p.page) && seen.add(p.page))
    .map(({ title, artist, license, page }) => ({ title, artist, license, page }))
  return d
}

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'demos')

for (const d of demos) {
  const { id, ...cfg } = applyPhotos(structuredClone(d))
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
