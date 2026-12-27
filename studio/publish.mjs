// Puts the finished site together in dist-studio/ and, with --push, publishes it to GitHub Pages.
// node studio/publish.mjs          build only
// node studio/publish.mjs --push   build and publish (npm run deploy)
import { execSync } from 'node:child_process'
import { cpSync, existsSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
const here = dirname(fileURLToPath(import.meta.url)), root = join(here, '..'), dist = join(root, 'dist-studio'), run = (c, cwd = root) => execSync(c, { stdio: 'inherit', cwd }), get = (c) => execSync(c, { cwd: root }).toString().trim()
run('node studio/build.mjs'); rmSync(dist, { recursive: true, force: true })
cpSync(join(root, 'public'), dist, { recursive: true }) // demos and samples already sent to clients must keep working
cpSync(join(here, 'out'), dist, { recursive: true }); writeFileSync(join(dist, '.nojekyll'), '')
for (const p of ['index.html', 'demos', 'samples', 'work', 'robots.txt']) if (!existsSync(join(dist, p))) throw new Error('missing ' + p)
if (process.argv.includes('--push')) {
  const who = `-c user.name="${get('git config user.name')}" -c user.email="${get('git config user.email')}"`
  run('git init -q -b gh-pages', dist); run(`git ${who} add -A`, dist); run(`git ${who} commit -q -m "Publish portfolio"`, dist); run(`git push -f ${get('git remote get-url origin')} gh-pages`, dist)
  console.log('Published. Live in about a minute at https://rohidbaig18.github.io/')
}
