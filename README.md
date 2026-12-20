# Rohid Baig: Freelance Web Developer Portfolio

React + Vite + Tailwind CSS v4 + Framer Motion + Lucide.
A portfolio for winning restaurant, café, bakery and hotel clients, with 15 working demo websites.

```
npm install
npm run dev        # http://localhost:5173
npm run build      # output in dist/ (demos included)
```

## Fill in your details: `src/data/personalInfo.js`

| Field | What to put |
|---|---|
| `photo` | Put your portrait in `public/images/` (e.g. `rohid.jpg`, portrait, 900×1100+) and set `'/images/rohid.jpg'` |
| `email` | Your email: powers "Email Me", the hero link and the contact form fallback |
| `whatsapp` | Digits only with country code, e.g. `'919876543210'` |
| `github`, `linkedin` | Full profile URLs |
| `formEndpoint` | Optional Formspree / Web3Forms URL so the form sends without an email app |

Anything left `''` still renders, but shows a small "not added yet" notice instead of a broken link.
The contact form never pretends to send: with `formEndpoint` it POSTs, with only `email` it opens the visitor's email app, and with neither it says it isn't connected.

## Projects: `src/data/projects.js`

All 15 projects (name, category, filters, description, tech badges, `demoUrl`).
- **Replace a demo with a real site:** change its `demoUrl` (e.g. to a hosted URL).
- **Mark as coming soon:** set `demoUrl: ''`. The card stays, and its buttons show a notice.
- Filters: `restaurants`, `cafes`, `hotels`, `bakeries` (a project can be in several).

## Demo websites: `public/demos/<id>/`

Each demo is a static page served at `/demos/<id>/`. They share one small engine
(`public/demos/_engine/engine.js` + `engine.css`) and differ by config: palette, fonts, layout
(split / full / centered / editorial), menu or rooms, forms. All illustrations are SVG, drawn in code.
Every demo carries a "concept demo for a fictional business" ribbon, and its forms say plainly that nothing is sent.

- Edit all demo content in `scripts/demos.config.mjs`, then run `npm run demos` to rewrite the pages.
- Or replace any `public/demos/<id>/index.html` with a hand-built site (then don't re-run `npm run demos`).
- After changing a demo, run `npm run thumbs` to retake the card screenshots
  (needs Python with Pillow, plus Chrome or Edge). Output: `src/assets/images/projects/<id>.webp`.

## Structure

```
src/components/  Navbar, Hero, ProjectGrid, ProjectFilters, ProjectCard, PreviewModal, About, Contact, Footer, ui
src/data/        personalInfo.js, projects.js
src/assets/images/projects/   card thumbnails
public/demos/    15 demo websites + shared engine
scripts/         demos.config.mjs, build-demos.mjs, make_thumbs.py
```

## Publish updates

The live site is https://rohidbaig18.github.io (GitHub Pages, served from the `gh-pages` branch).
After any change: commit and push your code to `main`, then run `npm run deploy`. It's live about a minute later.
