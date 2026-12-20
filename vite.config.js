import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Serve /demos/<name>/ as /demos/<name>/index.html in dev and preview.
// (Static hosts such as Netlify, Vercel and GitHub Pages already do this.)
const demoIndex = () => {
  const rewrite = (req, _res, next) => {
    const [path, query = ''] = req.url.split('?')
    if (/^\/demos\/[^/.]+\/?$/.test(path)) {
      req.url = path.replace(/\/?$/, '/index.html') + (query ? `?${query}` : '')
    }
    next()
  }
  return {
    name: 'demo-index',
    configureServer(s) {
      s.middlewares.use(rewrite)
    },
    configurePreviewServer(s) {
      s.middlewares.use(rewrite)
    },
  }
}

export default defineConfig({
  // Relative paths so the site works from any folder or host (incl. Claude artifacts).
  base: './',
  plugins: [demoIndex(), react(), tailwindcss()],
})
