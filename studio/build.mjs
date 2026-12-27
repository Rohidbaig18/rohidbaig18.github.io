// Builds the whole portfolio into studio/out. Usage: node studio/build.mjs
import { cpSync, mkdirSync, rmSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
const here = dirname(fileURLToPath(import.meta.url)), out = join(here, 'out')
rmSync(out, { recursive: true, force: true }); mkdirSync(out)
cpSync(join(here, 'assets'), join(out, 'assets'), { recursive: true })
for (const dir of ['concepts', 'apps', 'ux', 'src/pages']) {
  if (!existsSync(join(here, dir))) continue
  for (const f of readdirSync(join(here, dir)).filter((f) => f.endsWith('.mjs'))) {
    const { default: s } = await import(pathToFileURL(join(here, dir, f)).href)
    for (const site of [s].flat()) for (const [name, body] of Object.entries(site.files)) {
      const p = join(out, site.dir, name); mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, body)
    }
  }
}
console.log('built', out)
