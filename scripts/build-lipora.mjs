// Writes the Lipora skincare shop pages. Header, footer and scripts live here once.
// Styles: lipora/site.css, products and behaviour: lipora/site.js
// Usage: node scripts/build-lipora.mjs
import { writeFileSync } from 'node:fs'
const OUT = new URL('../public/demos/lipora/', import.meta.url)
const NAV = [['shop.html', 'Shop'], ['routine.html', 'Find my routine'], ['about.html', 'Our garden'], ['help.html', 'Delivery and help']]

const page = (file, title, desc, main) => writeFileSync(new URL(file, OUT), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${title}</title>
<meta name="description" content="${desc} Sample website for a brand that does not exist.">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='16' fill='%232f4d3a'/%3E%3Cpath d='M16 26C7 21 8 11 16 6c8 5 9 15 0 20Z' fill='%23e3e6a6'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Josefin+Sans:wght@300;400;600&family=Mulish:wght@400;600;700&display=swap" rel="stylesheet">
<script>(function(){var m;try{m=localStorage.getItem('lipora-mode')}catch(e){}var h=new Date().getHours();document.documentElement.dataset.mode=m||(h>=5&&h<17?'morning':'evening')})()</script>
<link rel="stylesheet" href="site.css">
<!-- data-handbuilt: written by scripts/build-lipora.mjs; scripts/build-demos.mjs leaves it alone -->
</head>
<body data-page="${file.replace('.html', '')}">
<a class="skip" href="#main">Skip to content</a>
<p class="ribbon">Sample website. Lipora is not a real brand and nothing here is for sale.</p>
<header class="top"><div class="wrap">
  <a class="logo" href="index.html" aria-label="Lipora home">Lipora</a>
  <nav id="nav" aria-label="Main">${NAV.map(([h, t]) => `<a href="${h}"${h === file ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
  <div class="tools">
    <label class="cur"><span class="sr">Currency</span><select data-currency><option>EUR</option><option>CZK</option><option>USD</option></select></label>
    <button class="bag" data-bag-open>Bag <b data-bag-count>0</b></button>
    <button class="burger" aria-expanded="false" aria-controls="nav">Menu</button>
  </div>
</div></header>
<main id="main">${main}</main>
<footer><div class="wrap foot">
  <div><a class="logo" href="index.html">Lipora</a><p>Six skincare products made around linden blossom.</p></div>
  <ul>${NAV.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}</ul>
  <p class="made">Concept demo by <a href="https://rohidbaig18.github.io/">Rohid Baig</a>. The brand, products and prices are made up. The product pictures are 3D renders made for this demo.</p>
</div></footer>
<dialog class="drawer" id="bag" aria-labelledby="bagh"><div class="dh"><h2 id="bagh">Your bag</h2><button data-close>Close</button></div><div data-bag></div></dialog>
<div class="toast" role="status" aria-live="polite"></div>
<script src="site.js"></script>
</body>
</html>
`)
const SWITCH = `<div class="switch" role="group" aria-label="Time of day"><button data-mode-set="morning">Morning</button><button data-mode-set="evening">Evening</button></div>`

page('index.html', 'Lipora | Skincare for morning and evening', 'Linden blossom skincare for morning and evening.', `
<section class="hero">
  <div class="htext">
    <h1><span class="m">Good morning, skin.</span><span class="e">Good evening, skin.</span></h1>
    <p class="lead"><span class="m">Wash, freshen, protect. Three light steps that take about four minutes before you leave the house.</span><span class="e">Wash the day off, then feed your skin while you sleep. Four slow steps and nothing to rush for.</span></p>
    ${SWITCH}
    <p class="cta"><a class="btn" href="routine.html">Find my routine</a><a class="txt" href="shop.html">See all six products</a></p>
  </div>
  <div class="stage">
    <img class="m" src="img/morning.webp" srcset="img/morning-s.webp 900w, img/morning.webp 1800w" sizes="(max-width:900px) 100vw, 62vw" width="1800" height="1125" alt="The six Lipora products on pale stone in morning sun">
    <img class="e" src="img/evening.webp" srcset="img/evening-s.webp 900w, img/evening.webp 1800w" sizes="(max-width:900px) 100vw, 62vw" width="1800" height="1125" alt="The six Lipora products in warm lamp light at night">
    <div data-spots></div>
  </div>
</section>
<section class="wrap steps"><div class="sh"><h2><span class="m">Your morning, in order</span><span class="e">Your evening, in order</span></h2><p data-steps-total></p></div><ol data-steps></ol></section>
<section class="inside"><div class="wrap">
  <h2>What is in the bottle</h2>
  <p class="lead">We use few ingredients and say what each one is there for.</p>
  <table><thead><tr><th scope="col">Ingredient</th><th scope="col">Why we use it</th><th scope="col">Found in</th></tr></thead><tbody>
    <tr><th scope="row">Linden blossom water</th><td>Feels cool and calm on the skin</td><td>Cleansing milk, toner, day cream</td></tr>
    <tr><th scope="row">Apricot kernel oil</th><td>Softens without a heavy film</td><td>Night serum, hand cream</td></tr>
    <tr><th scope="row">Beeswax and honey</th><td>Holds moisture in dry places</td><td>Honey balm</td></tr>
    <tr><th scope="row">Oat extract</th><td>Gentle enough for every day</td><td>Cleansing milk, day cream</td></tr>
  </tbody></table>
</div></section>
<section class="wrap set"><div class="setpics"><img src="img/milk.webp" alt="" loading="lazy" width="900" height="1100"><img src="img/serum.webp" alt="" loading="lazy" width="900" height="1100"><img src="img/day.webp" alt="" loading="lazy" width="900" height="1100"></div>
  <div><h2>Start with three</h2><p>Cleansing milk, day cream and night serum cover both ends of the day. Bought together they cost 10% less.</p><p class="price" data-set-price></p><button class="btn" data-add-set="milk,day,serum">Add the set</button></div></section>
`)

page('shop.html', 'Shop | Lipora', 'All six Lipora products.', `
<section class="wrap ph"><h1>Six products</h1><p class="lead">Choose your skin and the time of day. We will show what fits.</p></section>
<section class="wrap">
  <form class="filters" data-filters>
    <fieldset><legend>My skin is</legend><div class="chips">${['any', 'dry', 'oily', 'sensitive'].map((v, i) => `<label><input type="radio" name="skin" value="${v}"${i ? '' : ' checked'}><span>${v[0].toUpperCase() + v.slice(1)}</span></label>`).join('')}</div></fieldset>
    <fieldset><legend>I need it for</legend><div class="chips">${[['any', 'Any time'], ['morning', 'Morning'], ['evening', 'Evening']].map(([v, t], i) => `<label><input type="radio" name="time" value="${v}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</div></fieldset>
    <label class="sort">Sort by <select name="sort"><option value="step">Order of use</option><option value="low">Lowest price</option><option value="high">Highest price</option></select></label>
  </form>
  <p class="count" data-count aria-live="polite"></p><div class="grid" data-grid></div>
</section>`)

page('product.html', 'Product | Lipora', 'Product details.', `<div data-product></div><section class="wrap also"><h2>Goes well with</h2><div class="grid three" data-also></div></section>`)

page('routine.html', 'Find my routine | Lipora', 'Three questions, one skincare routine.', `
<section class="wrap ph"><h1>Three questions, one routine</h1><p class="lead">Your answers stay in this browser.</p></section>
<section class="wrap quiz"><form data-quiz>
  <fieldset><legend>By the afternoon, how does your skin feel?</legend><div class="opts">${[['dry', 'Tight or flaky'], ['oily', 'Shiny'], ['sensitive', 'Red or easily upset'], ['normal', 'Fine, mostly']].map(([v, t]) => `<label><input type="radio" name="skin" value="${v}" required><span>${t}</span></label>`).join('')}</div></fieldset>
  <fieldset><legend>How long do you want to spend?</legend><div class="opts">${[['short', 'Two minutes'], ['long', 'As long as it takes']].map(([v, t]) => `<label><input type="radio" name="time" value="${v}" required><span>${t}</span></label>`).join('')}</div></fieldset>
  <fieldset><legend>Do your hands get dry too?</legend><div class="opts">${[['yes', 'Yes'], ['no', 'No']].map(([v, t]) => `<label><input type="radio" name="hands" value="${v}" required><span>${t}</span></label>`).join('')}</div></fieldset>
  <button class="btn">Show my routine</button></form>
  <div class="result" data-result tabindex="-1" aria-live="polite"><p>Your morning and evening steps will appear here.</p></div></section>`)

page('about.html', 'Our garden | Lipora', 'Where Lipora comes from.', `
<section class="wrap ph"><h1>It starts with nine linden trees</h1><p class="lead">They flower for about two weeks each summer. Everything we make is planned around those two weeks.</p></section>
<section class="wide"><img src="img/morning.webp" width="1800" height="1125" alt="The Lipora range on pale stone"></section>
<section class="wrap year"><h2>One year at Lipora</h2><dl><div><dt>June</dt><dd>The trees flower. We pick by hand, early, before the heat.</dd></div><div><dt>July</dt><dd>The blossom is dried and distilled into the water that goes into our toner.</dd></div><div><dt>September</dt><dd>Small batches are mixed, rested and tested on volunteers, never on animals.</dd></div><div><dt>November</dt><dd>Bottles go out in cardboard, with paper tape and no plastic filler.</dd></div></dl>
<p class="note">This story is an example. A real brand's own photos and facts would go here.</p></section>`)

page('help.html', 'Delivery and help | Lipora', 'Delivery times, returns and contact.', `
<section class="wrap ph"><h1>Delivery and help</h1></section>
<section class="wrap help"><div>
  <h2>Delivery</h2><label class="field">Where should we send it? <select data-country><option value="cz">Czech Republic</option><option value="eu">Elsewhere in the EU</option><option value="uk">United Kingdom</option><option value="world">Rest of the world</option></select></label><p class="ship" data-ship aria-live="polite"></p>
  <h2>Questions</h2>
  <details><summary>Can I return an opened product?</summary><p>Yes, within 30 days. Skin is personal, and you cannot know until you try.</p></details>
  <details><summary>How long does a bottle last?</summary><p>The cleansing milk and the creams last about two months with daily use. The serum lasts about three.</p></details>
  <details><summary>Is it safe during pregnancy?</summary><p>Please ask your doctor or midwife, and bring the ingredient list from the product page.</p></details></div>
  <form class="contact" data-contact novalidate><h2>Write to us</h2><label class="field">Name<input name="name" autocomplete="name" required></label><label class="field">Email<input name="email" type="email" autocomplete="email" required></label><label class="field">Message<textarea name="msg" rows="5" required></textarea></label><p class="err" role="alert"></p><button class="btn">Check my message</button><p class="note">This is a sample site, so the form checks your answers but does not send them.</p></form></section>`)
console.log('Lipora: 6 pages written')
