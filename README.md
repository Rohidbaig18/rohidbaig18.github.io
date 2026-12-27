# Rohid Baig: Freelance Web Developer Portfolio

React + Vite + Tailwind CSS v4 + Framer Motion + Lucide.
A portfolio for winning restaurant, café, bakery and hotel clients, with 19 working demo websites.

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

All 20 projects (name, category, filters, description, tech badges, `demoUrl`).
- **Replace a demo with a real site:** change its `demoUrl` (e.g. to a hosted URL).
- **Mark as coming soon:** set `demoUrl: ''`. The card stays, and its buttons show a notice.
- Filters: `restaurants`, `cafes`, `hotels`, `bakeries`, `clinics`, `education` (a project can be in several).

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
public/demos/    19 demo websites + shared engine
scripts/         demos.config.mjs, build-demos.mjs, make_thumbs.py
```

## Publish updates

The live site is https://rohidbaig18.github.io (GitHub Pages, served from the `gh-pages` branch).
After any change: commit and push your code to `main`, then run `npm run deploy`. It's live about a minute later.

## Photos in the demo sites

Every demo uses real, openly licensed photographs from Wikimedia Commons (CC0, public domain,
CC BY or CC BY-SA, so commercial use is allowed). They are loaded straight from Wikimedia's
image servers, and each site lists its photo credits in the footer, as the licences require.

- `scripts/photos.json` holds every pick (URL, alt text, author, licence, source page).
- The 12 engine sites get their photos when you run `npm run demos`.
- The 3 hand-built sites read `public/demos/_premium/photos.js`.
- `scripts/photo-picker/` has the tools used to search Commons and choose photos
  (`slots.py` lists what each slot shows, `overrides.json` holds the hand-picked choices).
  To swap one photo, change its entry in `scripts/photos.json` (and `photos.js` for the top 3),
  then run `npm run demos` and `npm run thumbs`.

## Current site (December 2026 redesign)

The live site is built from `studio/`. Text is in `studio/src/data.mjs` and `studio/src/projects.mjs`.

- `node studio/build.mjs` builds the pages, `node studio/serve.mjs` previews them on port 5185
- `npm run deploy` publishes the site together with `public/` (demos and samples)
- `npm run deploy:old-design` publishes the earlier React version kept in `src/`
