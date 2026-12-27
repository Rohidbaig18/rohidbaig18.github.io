// ─────────────────────────────────────────────────────────────
//  PROJECTS — 19 website showcases and one personal web app.
//
//  The websites are DEMONSTRATION projects for fictional businesses, built to
//  show what a website for each kind of business can look like. They are
//  not client work, and the portfolio labels them as concept demos.
//
//  Each project has:
//    id          used for the thumbnail file name
//    name        business name
//    category    label shown on the card
//    filters     which filter tabs show it: restaurants | cafes | hotels | bakeries | clinics | education | shops | interiors | apps
//    description one or two lines for the card
//    tech        badges
//    featured    true for the hand-built flagship demos (shows a "Featured" badge)
//    demoUrl     the website itself. Local demos live in /public/demos/<id>/ (relative path, no leading slash).
//                ▸ To use your own build or a hosted site, replace this URL.
//                ▸ Set it to '' to mark the project as "coming soon": the card
//                  stays, but its buttons show a notice instead of a broken link.
//    label       optional text instead of "Concept demo" (for work that is not a demo business)
//    codeUrl     optional link to the source code
//    thumbnail   screenshot in /src/assets/images/projects/ (regenerate with
//                `npm run thumbs` after changing a demo)
// ─────────────────────────────────────────────────────────────

const thumbs = import.meta.glob('../assets/images/projects/*.webp', {
  eager: true,
  import: 'default',
})
const thumb = (id) => thumbs[`../assets/images/projects/${id}.webp`] ?? ''

export const filters = [
  { id: 'all', label: 'All Projects' },
  { id: 'restaurants', label: 'Restaurants' },
  { id: 'cafes', label: 'Cafés' },
  { id: 'hotels', label: 'Hotels' },
  { id: 'bakeries', label: 'Bakeries' },
  { id: 'clinics', label: 'Clinics' },
  { id: 'education', label: 'Coaching' },
  { id: 'shops', label: 'Online shops' },
  { id: 'interiors', label: 'Interiors' },
  { id: 'apps', label: 'Web apps' },
]

const raw = [
  // ── Online shops and interiors ───────────────────────────
  {
    id: 'lipora',
    name: 'Lipora',
    category: 'Skincare Shop',
    filters: ['shops'],
    description: 'Six page skincare shop that changes between morning and evening, with a routine finder, filters, three currencies and a shopping bag.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Blender'],
    featured: true,
    demoUrl: 'demos/lipora/index.html',
  },
  {
    id: 'noon-and-sill',
    name: 'Noon & Sill',
    category: 'Interior Design Studio',
    filters: ['interiors'],
    description: 'Interior and fit-out studio with a floor plan you can tap, a before and after slider, and a guided planner that writes a brief with a price range.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Blender'],
    featured: true,
    demoUrl: 'demos/noon-and-sill/index.html',
  },

  // ── Restaurants ──────────────────────────────────────────
  {
    id: 'urban-spoon',
    name: 'The Urban Spoon',
    category: 'Restaurant',
    filters: ['restaurants'],
    description: 'Five page restaurant website: home, a searchable menu, gallery, about and contact, with an order cart that follows you between pages and table booking.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    featured: true,
    demoUrl: 'demos/urban-spoon/index.html',
  },
  {
    id: 'spice-route',
    name: 'Spice Route Kitchen',
    category: 'Indian Restaurant',
    filters: ['restaurants'],
    description: 'Luxury dark theme with an interactive map of India’s regions, flip-card spice library and a build-your-own tasting menu.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    featured: true,
    demoUrl: 'demos/spice-route/index.html',
  },
  {
    id: 'hungry-fork',
    name: 'The Hungry Fork',
    category: 'Restaurant',
    filters: ['restaurants'],
    description: 'Bold street-food brand with an animated build-your-burger tool, live price and calories, a deal countdown and a cart.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    featured: true,
    demoUrl: 'demos/hungry-fork/index.html',
  },
  // ── Clinics and coaching centres ─────────────────────────
  {
    id: 'mogra-dental',
    name: 'Mogra Dental House',
    category: 'Dental Clinic',
    filters: ['clinics'],
    description: 'Dental clinic site with a tap-the-tooth guide, clear price list, live opening status and a visit booking form that writes the WhatsApp message.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    featured: true,
    demoUrl: 'demos/mogra-dental/index.html',
  },
  {
    id: 'palaka-academy',
    name: 'Palaka Academy',
    category: 'Coaching Centre',
    filters: ['education'],
    description: 'Coaching centre site with a slate students can write on, worked solutions, batches and fees by class, and free trial class booking.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    featured: true,
    demoUrl: 'demos/palaka-academy/index.html',
  },
  // ── Web apps ─────────────────────────────────────────────
  {
    id: 'job-tracker',
    name: 'Applied',
    category: 'Job application tracker',
    filters: ['apps'],
    label: 'Personal project',
    description: 'A web app that shows which job applications need a follow-up today. It draws each one as a timeline, and saves everything in your own browser.',
    tech: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    demoUrl: 'https://rohidbaig18.github.io/job-tracker/',
    codeUrl: 'https://github.com/Rohidbaig18/job-tracker',
  },

  // ── More restaurants ─────────────────────────────────────
  {
    id: 'olive-plate',
    name: 'Olive & Plate',
    category: 'Restaurant',
    filters: ['restaurants'],
    description: 'Premium casual restaurant with a calm, refined layout and seasonal tasting menu.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'demos/olive-plate/index.html',
  },
  {
    id: 'curry-leaf',
    name: 'Curry Leaf Corner',
    category: 'Indian Restaurant',
    filters: ['restaurants'],
    description: 'Warm, homely site for authentic local Indian food, thalis and family dining.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'demos/curry-leaf/index.html',
  },

  // ── Cafés ────────────────────────────────────────────────
  {
    id: 'brew-bean',
    name: 'Brew & Bean',
    category: 'Café',
    filters: ['cafes'],
    description: 'Minimal coffee shop site: clean menu, brewing methods and opening hours at a glance.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'demos/brew-bean/index.html',
  },
  {
    id: 'cozy-cup',
    name: 'The Cozy Cup',
    category: 'Café',
    filters: ['cafes'],
    description: 'Warm, aesthetic café with soft colours, a seasonal drinks menu and a visit-us section.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'demos/cozy-cup/index.html',
  },
  {
    id: 'mocha-street',
    name: 'Mocha Street Café',
    category: 'Café',
    filters: ['cafes'],
    description: 'Trendy urban café with a dark street-style look, events and an all-day menu.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'demos/mocha-street/index.html',
  },
  {
    id: 'daily-grind',
    name: 'Daily Grind Coffee',
    category: 'Coffee Shop',
    filters: ['cafes'],
    description: 'Specialty coffee roaster site with origin stories, brew guides and a bean menu.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'demos/daily-grind/index.html',
  },
  {
    id: 'sugar-crumb',
    name: 'Sugar & Crumb',
    category: 'Bakery / Café',
    filters: ['cafes', 'bakeries'],
    description: 'Pastel bakery and dessert site with bestsellers and a custom cake order form.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'demos/sugar-crumb/index.html',
  },

  // ── Hotels ───────────────────────────────────────────────
  {
    id: 'green-valley',
    name: 'Green Valley Stay',
    category: 'Hotel',
    filters: ['hotels'],
    description: 'Nature-inspired boutique hotel with a booking bar, room cards and amenities.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'demos/green-valley/index.html',
  },
  {
    id: 'grand-nest',
    name: 'The Grand Nest',
    category: 'Hotel',
    filters: ['hotels'],
    description: 'Modern small hotel in navy and gold with rooms, rates and an enquiry form.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'demos/grand-nest/index.html',
  },
  {
    id: 'blue-horizon',
    name: 'Blue Horizon Residency',
    category: 'Hotel',
    filters: ['hotels'],
    description: 'Elegant accommodation site with calm ocean tones, suites and guest services.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'demos/blue-horizon/index.html',
  },
  {
    id: 'palm-grove',
    name: 'Palm Grove Retreat',
    category: 'Resort',
    filters: ['hotels'],
    description: 'Tropical boutique resort with villas, experiences and a stay-planner form.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'demos/palm-grove/index.html',
  },
  {
    id: 'willow-inn',
    name: 'The Willow Inn',
    category: 'Hotel',
    filters: ['hotels'],
    description: 'Cozy, welcoming countryside inn with homely rooms, breakfast and local guides.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    demoUrl: 'demos/willow-inn/index.html',
  },
]

export const projects = raw.map((p) => ({ ...p, thumbnail: thumb(p.id) }))
