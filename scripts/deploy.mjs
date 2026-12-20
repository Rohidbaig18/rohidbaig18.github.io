// Builds the site and publishes dist/ to the gh-pages branch (GitHub Pages).
// Usage: npm run deploy
import { execSync } from 'node:child_process'
import { writeFileSync } from 'node:fs'

const run = (cmd, cwd) => execSync(cmd, { stdio: 'inherit', cwd })
const remote = execSync('git remote get-url origin').toString().trim()
const name = execSync('git config user.name').toString().trim()
const email = execSync('git config user.email').toString().trim()

run('npm run build')
writeFileSync('dist/.nojekyll', '') // keep folders that start with "_" (demos/_engine)
run('git init -q -b gh-pages', 'dist')
run(`git -c user.name="${name}" -c user.email="${email}" add -A`, 'dist')
run(`git -c user.name="${name}" -c user.email="${email}" commit -q -m "Deploy ${new Date().toISOString()}"`, 'dist')
run(`git push -f ${remote} gh-pages`, 'dist')
console.log('\nDeployed. Live in about a minute at https://rohidbaig18.github.io/')
