import { areas, me } from '../data.mjs'
import { page } from '../lib.mjs'
import { projects } from '../projects.mjs'
const urls = ['', ...areas.map((a) => a.slug + '/'), ...projects.map((p) => `work/${p.slug}/`), 'job-tracker/']
export default { dir: '', files: {
  '404.html': page({ id: 'lost', b: '/', title: 'Page not found | Rohid Baig', desc: 'This page does not exist.', index: false, body: '<section class="lost"><h1>No door here.</h1><p>That page has moved or never existed.</p><a class="pill" href="/#doors">Back to the doors</a></section>' }),
  'sitemap.xml': `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${me.url}${u}</loc></url>`).join('\n')}\n</urlset>\n` } }
