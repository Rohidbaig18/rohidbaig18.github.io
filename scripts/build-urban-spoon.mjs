// Writes the five Urban Spoon pages. The header, footer and scripts live here once,
// so every page stays the same. Styles: urban-spoon/site.css, behaviour: urban-spoon/site.js
// Usage: node scripts/build-urban-spoon.mjs
import { writeFileSync } from 'node:fs'

const OUT = new URL('../public/demos/urban-spoon/', import.meta.url)
const NAV = [['index.html', 'Home'], ['menu.html', 'Menu'], ['gallery.html', 'Gallery'], ['about.html', 'About'], ['contact.html', 'Contact']]
const BAG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 7h14l-1.5 11a2 2 0 0 1-2 1.7H8.5a2 2 0 0 1-2-1.7Z"/><path d="M9 7a3 3 0 0 1 6 0"/></svg>'

const page = (file, title, desc, main) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="theme-color" content="#f6f1e8">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400;1,9..144,600&family=Manrope:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="../_premium/common.css">
<link rel="stylesheet" href="site.css">
<!-- data-handbuilt: written by scripts/build-urban-spoon.mjs; scripts/build-demos.mjs leaves it alone -->
</head>
<body data-tax="0.05" data-site="urban-spoon">

<header class="hdr" id="hdr">
  <div class="wrap">
    <a class="logo" href="index.html" aria-label="The Urban Spoon home">
      <svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="16" fill="#c4532d"/><ellipse cx="16" cy="11" rx="5" ry="6.5" fill="#fffaf2"/><rect x="14.8" y="16" width="2.4" height="11" rx="1.2" fill="#fffaf2"/></svg>
      The Urban Spoon
    </a>
    <nav aria-label="Main">${NAV.map(([h, l]) => `<a href="${h}"${h === file ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</nav>
    <div class="act">
      <span class="open" data-hours-now></span>
      <button class="cart-btn" data-cart-open aria-label="Open your order">${BAG}<b data-cart-count>0</b></button>
      <a class="btn btn-a btn-sm" href="contact.html#book">Book a table</a>
      <button class="nav-toggle" aria-label="Menu" aria-expanded="false"><span></span><span></span><span></span></button>
    </div>
  </div>
</header>

<main id="top">
${main.trim()}
</main>

<footer class="ftr">
  <div class="wrap">
    <div class="top">
      <div>
        <h2>Hungry for news?</h2>
        <p style="opacity:.7;margin-top:10px">New menus, brunch specials and events. One email a month.</p>
        <form data-demo><label class="sr" for="nl">Email</label><input id="nl" type="email" required placeholder="you@email.com"><button class="btn btn-a" type="submit">Subscribe</button></form>
      </div>
      <div><h3>Pages</h3><ul>${NAV.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>
      <div><h3>Visit</h3><ul><li>14 Park Street</li><li>Banjara Hills, Hyderabad</li><li>Open daily from 12 PM</li><li>Weekend brunch from 9 AM</li></ul></div>
    </div>
    <div class="bot"><span>© <span id="yr"></span> The Urban Spoon. Fictional business, concept demo.</span><a href="../../index.html#projects" target="_top">Website by Rohid Baig</a></div>
  </div>
</footer>

<script src="../_premium/photos.js"></script>
<script src="../_premium/common.js"></script>
<script src="site.js"></script>
</body>
</html>
`

const BAND = ['Wood-fired', 'Seasonal plates', 'Local farms', 'Weekend brunch', 'Craft mocktails', 'Private dining'].map((t) => `<span>${t}</span>`).join('')
const BRUNCH = '<li><span>Shakshuka with sourdough</span><b>₹340</b></li><li><span>Masala French toast</span><b>₹290</b></li><li><span>Avocado &amp; feta smash</span><b>₹360</b></li><li><span>Bottomless filter coffee</span><b>₹160</b></li>'

/* ── Home ── */
const home = `
  <section class="hero">
    <div class="wrap">
      <div>
        <span class="chip">🌿 New seasonal menu is here</span>
        <h1 aria-label="Good food, great company, every day.">
          <span class="w" style="--i:0">Good</span> <span class="w" style="--i:1">food,</span><br>
          <span class="w" style="--i:2">great</span> <span class="w" style="--i:3">company,</span><br>
          <em class="w" style="--i:4">every</em> <em class="w" style="--i:5">day.</em>
        </h1>
        <p class="lead">A relaxed neighbourhood restaurant serving seasonal plates, wood-fired favourites and weekend brunch in Banjara Hills.</p>
        <div class="ctas"><a class="btn btn-a" href="contact.html#book">Reserve a table</a><a class="btn btn-o" href="menu.html">See the menu</a></div>
        <div class="perks"><span>Wood-fired oven</span><span>Local farm produce</span><span>Brunch on weekends</span></div>
      </div>
      <div class="stage">
        <div class="plate" id="spin" data-photo="hero:0" data-eager></div>
        <div class="float f1"><div><small>Chef’s pick</small><b>Smoked Paneer Steak</b><small>₹420</small></div><button class="add" data-add='{"id":"smoked-paneer-steak","name":"Smoked Paneer Steak","price":420}' aria-label="Add Smoked Paneer Steak to your order">+</button></div>
        <a class="float f2" href="menu.html#brunch"><div><small>This weekend</small><b>Brunch · 9 AM – 1 PM</b></div></a>
      </div>
    </div>
  </section>

  <div class="band marquee" aria-hidden="true"><div>${BAND}</div><div>${BAND}</div></div>

  <section class="sec">
    <div class="wrap">
      <div class="head">
        <h2>The dishes our regulars order again.</h2>
        <div class="car-ctl"><button data-car-prev="sig" aria-label="Previous dishes">←</button><button data-car-next="sig" aria-label="Next dishes">→</button></div>
      </div>
      <div class="car" data-carousel="sig" id="sigs"></div>
      <p class="more"><a class="lnk" href="menu.html">See the full menu</a></p>
    </div>
  </section>

  <section class="sec story" style="padding-top:0">
    <div class="wrap">
      <div class="pic" data-reveal data-photo="gallery:4"></div>
      <div data-reveal>
        <h2 class="big">A kitchen built around the oven.</h2>
        <p class="body">The fire is lit at ten every morning and stays on until the last table leaves. Pizza, paneer, mushrooms and bread all go through it.</p>
        <p class="more"><a class="lnk" href="about.html">Read our story</a></p>
      </div>
    </div>
  </section>

  <section>
    <div class="brunch">
      <div class="wrap">
        <div>
          <h2>Weekend brunch, done properly.</h2>
          <p class="when">Saturdays and Sundays, 9 AM to 1 PM</p>
          <div class="ctas"><a class="btn cream" href="contact.html#book">Book brunch</a><a class="btn btn-o" href="menu.html#brunch">Brunch menu</a></div>
        </div>
        <div class="art" data-photo="brunch:0" data-reveal></div>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <div class="plan" id="today">
        <div><h2>Coming today?</h2><p id="today-line"></p></div>
        <div><b>14 Park Street, Banjara Hills</b><p>Valet parking every evening. <a class="lnk" href="contact.html#visit">Map and hours</a></p></div>
        <a class="btn btn-a" href="contact.html#book">Reserve a table</a>
      </div>
    </div>
  </section>`

/* ── Menu ── */
const menu = `
  <section class="ph">
    <div class="wrap"><h1>The menu</h1><p class="lead">Search for a dish, filter by what you eat, and add plates to your order for pickup or delivery.</p></div>
  </section>

  <section class="menu-sec" id="menu">
    <div class="wrap">
      <div class="menu-bar">
        <div class="menu-tools">
          <label class="search"><span class="sr">Search the menu</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="q" type="search" placeholder="Search dishes, e.g. paneer, pasta…" autocomplete="off"></label>
          <div class="pills" role="group" aria-label="Filter dishes">
            <button class="pill" data-f="all" aria-pressed="true">All</button>
            <button class="pill" data-f="v" aria-pressed="false">🌱 Veg</button>
            <button class="pill" data-f="s" aria-pressed="false">🌶 Spicy</button>
            <button class="pill" data-f="c" aria-pressed="false">★ Chef’s pick</button>
          </div>
        </div>
        <div class="cats" role="group" aria-label="Menu sections"></div>
      </div>
      <div id="mlist" aria-live="polite"></div>
      <p class="allergy">Allergies? Tell your server before you order. Our kitchen handles nuts, dairy, gluten, egg and shellfish every day.</p>
    </div>
  </section>

  <section class="sec" id="brunch" style="padding-bottom:0">
    <div class="brunch">
      <div class="wrap">
        <div>
          <h2>Weekend brunch</h2>
          <p class="when">Saturdays and Sundays, 9 AM to 1 PM</p>
          <ul>${BRUNCH}</ul>
          <div class="ctas"><a class="btn cream" href="contact.html#book">Book brunch</a></div>
        </div>
        <div class="art" data-photo="brunch:0"></div>
      </div>
    </div>
  </section>
  <div class="gap"></div>`

/* ── Gallery: photo, group, shape, caption ── */
const G = [
  ['gallery:0', 'place', 'wide tall', 'The dining room, set for lunch'],
  ['sig:4', 'main', '', 'Wood-fired Margherita'],
  ['sig:1', 'main', 'tall', 'Urban Ramen Bowl'],
  ['brunch:0', 'sweet', '', 'Shakshuka, straight from the pan'],
  ['gallery:4', 'place', 'wide', 'A pizza halfway through its bake'],
  ['sig:5', 'sweet', '', 'Burnt Basque Cheesecake'],
  ['sig:2', 'main', '', 'Pesto Burrata Pasta'],
  ['gallery:5', 'main', 'tall', 'Off the grill, with herb oil'],
  ['hero:0', 'main', 'wide', 'Paneer from the tandoor'],
  ['sig:3', 'main', '', 'Portobello with rocket and feta'],
  ['gallery:3', 'sweet', '', 'Cheesecake with mango sauce'],
  ['gallery:2', 'main', 'wide', 'Ramen with pickled ginger'],
]
const gallery = `
  <section class="ph">
    <div class="wrap"><h1>Gallery</h1><p class="lead">The room, the oven and what comes out of it. Choose a photo to see it larger.</p>
      <div class="pills" role="group" aria-label="Filter photos" id="gf">
        <button class="pill" data-g="all" aria-pressed="true">All photos</button>
        <button class="pill" data-g="main" aria-pressed="false">Mains</button>
        <button class="pill" data-g="sweet" aria-pressed="false">Brunch and dessert</button>
        <button class="pill" data-g="place" aria-pressed="false">The restaurant</button>
      </div>
    </div>
  </section>
  <section class="gal-sec">
    <div class="wrap">
      <div class="gal2" data-lightbox id="gal">
${G.map(([p, g, c, t]) => `        <div class="${c}" data-photo="${p}" data-group="${g}" data-caption="${t}" aria-label="${t}. Open larger"></div>`).join('\n')}
      </div>
    </div>
  </section>
  <section class="sec">
    <div class="wrap"><div class="plan two"><div><h2>Better in person.</h2><p>Tables open seven days ahead.</p></div><a class="btn btn-a" href="contact.html#book">Reserve a table</a></div></div>
  </section>`

/* ── About ── */
const DAY = [
  ['10 AM', 'The oven is lit', 'It takes two hours of oak to reach 400°C, so this comes before everything else.'],
  ['11 AM', 'Vegetables arrive', 'Six farms, all within 100 km. What they bring decides the soup and the sorbet.'],
  ['12 PM', 'Doors open', 'Lunch is quick and busy. Most tables are back at work inside an hour.'],
  ['4 PM', 'Dough for tomorrow', 'We shape it now and rest it overnight. That is where the flavour comes from.'],
  ['7 PM', 'Candles and long tables', 'Dinner is slower. Stay as long as you like, nobody will bring the bill early.'],
]
const about = `
  <section class="ph about-top">
    <div class="wrap"><h1>Simple food, cooked over fire, for people who like to linger.</h1></div>
  </section>
  <section><div class="wrap"><div class="room" data-photo="gallery:0" data-eager></div></div></section>

  <section class="sec">
    <div class="wrap split">
      <h2 class="big">How we cook</h2>
      <div class="prose">
        <p>The Urban Spoon started with one oven and a short menu. The menu has grown to twenty-four dishes, but the idea has not changed: buy good ingredients nearby, do as little as possible to them, and serve them while they are hot.</p>
        <p>More than half the menu is vegetarian. That was never a rule. It is just what the farms around Hyderabad do best.</p>
        <div class="stats">
          <div><b data-count="24">0</b><span>Dishes on the menu</span></div>
          <div><b data-count="120">0</b><span>Seats inside and out</span></div>
          <div><b data-count="6">0</b><span>Partner farms</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="sec day">
    <div class="wrap">
      <h2 class="big">A day in the kitchen</h2>
      <ol>
${DAY.map(([t, h, d]) => `        <li><time>${t}</time><div><h3>${h}</h3><p>${d}</p></div></li>`).join('\n')}
      </ol>
    </div>
  </section>

  <section class="sec story">
    <div class="wrap">
      <div>
        <h2 class="big">A room of your own</h2>
        <p class="body">The private dining room seats 40 for birthdays, team dinners and family events. For something bigger, the whole restaurant seats 120.</p>
        <p class="more"><a class="btn btn-a" href="contact.html#event">Ask about an event</a></p>
      </div>
      <div class="pic flat" data-photo="sig:4"></div>
    </div>
  </section>`

/* ── Contact ── */
const PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>'
const TEL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>'
const contact = `
  <section class="ph book" id="book">
    <div class="wrap">
      <div>
        <h1>Book a table</h1>
        <p class="lead">Pick a day, a time and how many of you are coming. Walk-ins are welcome, but weekends fill up fast.</p>
        <div class="info">
          <div>${PIN}<div><b>14 Park Street, Banjara Hills</b><span>Hyderabad, valet parking in the evening</span></div></div>
          <div data-phone>${TEL}<div><b>+91 00000 00000</b><span>Call for groups larger than 12</span></div></div>
        </div>
      </div>
      <div class="card"><div class="bk" data-booking data-windows="12:00-15:30,19:00-23:00" data-weekend-windows="09:00-15:30,19:00-23:00"></div></div>
    </div>
  </section>

  <section class="sec visit" id="visit">
    <div class="wrap">
      <div>
        <h2 class="big">Find us</h2>
        <div class="map">
          <svg viewBox="0 0 400 300" role="img" aria-label="Map showing The Urban Spoon on Park Street"><rect width="400" height="300" fill="#efe7da"/><path d="M0 210 L400 150" stroke="#fff" stroke-width="22"/><path d="M140 0 L190 300" stroke="#fff" stroke-width="16"/><path d="M0 70 Q200 110 400 40" stroke="#fff" stroke-width="10" fill="none"/><path d="M300 0 L320 300" stroke="#fff" stroke-width="10"/><rect x="20" y="230" width="90" height="60" rx="8" fill="#cfe0c3"/><circle cx="350" cy="250" r="40" fill="#cfe0c3"/><path d="M0 30 Q100 60 140 0" stroke="#bfd8e8" stroke-width="18" fill="none"/><text x="230" y="184" font-size="11" fill="#6d665c" transform="rotate(-8 230 184)" font-family="Manrope">Park Street</text><g transform="translate(228 172)"><circle r="26" fill="#c4532d" opacity=".18"/><path d="M0 0 C-14 -16 -14 -34 0 -38 C14 -34 14 -16 0 0Z" fill="#c4532d"/><circle cy="-26" r="6" fill="#fff"/></g></svg>
        </div>
      </div>
      <div>
        <h2 class="big">Opening hours</h2>
        <table class="hours" id="hours" aria-label="Opening hours"></table>
      </div>
    </div>
  </section>

  <section class="sec event" id="event">
    <div class="wrap split">
      <div><h2 class="big">Plan an event</h2><p class="body">Tell us the date and how many guests. The private room seats 40, the full restaurant 120.</p></div>
      <form class="card ev" data-demo>
        <label>Your name<input name="name" required autocomplete="name"></label>
        <label>Email<input name="email" type="email" required autocomplete="email"></label>
        <label>Date<input name="date" type="date" required></label>
        <label>Guests<input name="guests" type="number" min="13" max="120" value="20" required></label>
        <label class="full">What are you celebrating?<textarea name="msg" rows="4"></textarea></label>
        <button class="btn btn-a" type="submit">Send enquiry</button>
      </form>
    </div>
  </section>

  <section class="sec">
    <div class="wrap split">
      <h2 class="big">Questions guests ask</h2>
      <div>
        <details open><summary>Do you have vegetarian and vegan options?</summary><p>Yes. More than half the menu is vegetarian, and we can adapt many dishes to be vegan. Look for the 🌱 tag on the <a class="lnk" href="menu.html">menu</a>.</p></details>
        <details><summary>Is there parking?</summary><p>Valet parking is available every evening and all day on weekends.</p></details>
        <details><summary>Are kids welcome?</summary><p>Yes. We have high chairs and a small kids’ menu.</p></details>
        <details><summary>Do you deliver?</summary><p>Order online for pickup, or through our delivery partners within 5 km.</p></details>
      </div>
    </div>
  </section>`

const pages = [
  ['index.html', 'The Urban Spoon | Modern casual dining', 'The Urban Spoon: seasonal plates, wood-fired favourites and weekend brunch. Concept demo website.', home],
  ['menu.html', 'Menu | The Urban Spoon', 'Search and filter the full menu at The Urban Spoon. Concept demo website.', menu],
  ['gallery.html', 'Gallery | The Urban Spoon', 'Photos of the food, the oven and the dining room at The Urban Spoon. Concept demo website.', gallery],
  ['about.html', 'About | The Urban Spoon', 'How The Urban Spoon cooks, and a day in the kitchen. Concept demo website.', about],
  ['contact.html', 'Book and contact | The Urban Spoon', 'Book a table, plan an event, or find The Urban Spoon. Concept demo website.', contact],
]
for (const p of pages) writeFileSync(new URL(p[0], OUT), page(...p))
console.log('Wrote ' + pages.map((p) => p[0]).join(', '))
