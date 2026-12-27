// Builds the unlisted sample site for SPS Dental Clinic: node scripts/build-sps-dental.mjs
// Facts (address, phone, hours, 5.0 from 412 reviews, listed services) come from the clinic's Google listing, 27 Dec 2026.
import { writeFileSync, mkdirSync } from 'node:fs'
const OUT = new URL('../public/samples/sps-dental/', import.meta.url)
mkdirSync(OUT, { recursive: true })
const NAME = 'SPS Dental Clinic'
const BASE = 'https://rohidbaig18.github.io/samples/sps-dental/'
const MAP = 'https://www.google.com/maps/search/?api=1&amp;query=SPS%20Dental%20clinic&amp;query_place_id=ChIJk71KipFDOToRen1KhvORFrc'
const WA = 'https://wa.me/917416147720?text=' + encodeURIComponent('Hi Rohid, I saw the sample website for SPS Dental Clinic.')
const TEL = '<a href="tel:+918919199485">+91 89191 99485</a>'
const NAV = [['treatments.html', 'Treatments'], ['find-us.html', 'Find us'], ['book.html', 'Book a visit']]
const img = (n, alt, w, h, sizes, extra = 'loading="lazy"') => `<img src="img/${n}.webp" srcset="img/${n}-s.webp ${w > h ? 800 : Math.round(Math.min(800, 1200 * w / h))}w, img/${n}.webp ${w}w" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" ${extra}>`

// Upper teeth, left to right: width, height, crooked x, y, turn
const T = [[56, 92, 5, -7, 9], [58, 98, -7, 9, -13], [64, 118, 9, -12, 11], [62, 106, -10, 14, -17], [86, 128, 9, -5, 8], [86, 128, -8, 9, -7], [62, 106, 12, -11, 16], [64, 118, -11, 13, -12], [58, 98, 8, -9, 14], [56, 92, -5, 6, -9]]
const total = T.reduce((a, t) => a + t[0] - 3, 0)
let x = (800 - total) / 2
const teeth = T.map(([w, h, dx, dy, r], i) => {
  const cx = x + w / 2; x += w - 3
  const k = (cx - 400) / 400, top = 104 - k * k * 58, a = w / 2, point = i === 2 || i === 7 ? 13 : 0
  const d = `M${-a * .74} ${h * .2}C${-a * .66} ${-h * .03} ${a * .66} ${-h * .03} ${a * .74} ${h * .2}C${a * .98} ${h * .5} ${a} ${h * .7} ${a * .95} ${h * .9 - point}Q${a * .9} ${h - point} ${a * .55} ${h - point * .3}Q0 ${h + 3 + point * .4} ${-a * .55} ${h - point * .3}Q${-a * .9} ${h - point} ${-a * .95} ${h * .9 - point}C${-a} ${h * .7} ${-a * .98} ${h * .5} ${-a * .74} ${h * .2}Z`
  return `<g class="tooth" data-t="${cx.toFixed(1)},${top.toFixed(1)},${dx},${dy},${r},${h}" transform="translate(${(cx + dx).toFixed(1)} ${(top + dy).toFixed(1)}) rotate(${r} 0 ${h / 2})"><path d="${d}" fill="url(#enamel)"/><path d="${d}" fill="url(#side)"/><path d="M${-a * .42} ${h * .3}Q${-a * .52} ${h * .55} ${-a * .44} ${h * .74}" class="shine"/></g>`
}).join('')
const mouth = `<svg class="mouth" viewBox="0 0 800 300" role="img" aria-label="A drawing of ten upper teeth">
<defs><linearGradient id="enamel" x1="0" y1="0" x2="0" y2="1"><stop class="e1" offset="0"/><stop class="e2" offset=".35"/><stop class="e3" offset="1"/></linearGradient>
<linearGradient id="side"><stop class="s1" offset="0"/><stop class="s0" offset=".22"/><stop class="s0" offset=".76"/><stop class="s1" offset="1"/></linearGradient>
<linearGradient id="gum" x1="0" y1="0" x2="0" y2="1"><stop class="g1" offset="0"/><stop class="g2" offset="1"/></linearGradient></defs>
<path d="M0 0H800V100Q400 218 0 100Z" fill="url(#gum)"/>${teeth}</svg>`

const page = (file, title, desc, body, cls = '') => {
  const cur = (h) => (h === file ? ' aria-current="page"' : '')
  writeFileSync(new URL(file, OUT), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta property="og:title" content="Sample website for ${NAME}">
<meta property="og:description" content="A sample design by Rohid Baig, freelance web developer. Not the clinic's official website.">
<meta property="og:image" content="${BASE}img/preview.jpg">
<meta property="og:url" content="${BASE}${file === 'index.html' ? '' : file}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%23f28a1c'/%3E%3Cpath d='M9 18Q20 36 31 18Z' fill='%23fffaf3'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Figtree:wght@400..700&family=Young+Serif&display=swap">
<link rel="stylesheet" href="site.css">
</head>
<body data-handbuilt class="${cls}">
<a class="skip" href="#main">Skip to content</a>
<p class="ribbon">Sample design by Rohid Baig for ${NAME}. This is not the clinic’s official website. <a href="${WA}">Message Rohid</a></p>
<header class="top"><div class="container top__in">
  <a class="brand" href="index.html"><svg viewBox="0 0 40 24" aria-hidden="true"><path d="M2 3Q20 40 38 3Q20 14 2 3Z"/></svg>${NAME}</a>
  <nav aria-label="Main"><button class="menu" type="button" aria-expanded="false" aria-controls="links">Menu</button>
  <ul id="links">${NAV.map(([h, t]) => `<li><a href="${h}"${cur(h)}>${t}</a></li>`).join('')}</ul></nav>
</div></header>
<main id="main">
${body}
</main>
<footer class="foot"><div class="container foot__in">
  <p class="foot__name">${NAME}, MVP Colony</p>
  <address>2nd floor, Plot 35, near SBI park<br>Ushodaya Center, MVP Colony<br>Visakhapatnam 530017</address>
  <p>Monday to Saturday, 10 am to 8:30 pm<br>Sunday, 10 am to 1 pm<br>${TEL}</p>
  <p class="foot__note">Sample website, built by Rohid Baig to show what this clinic’s site could be. Address, hours, phone, rating and services are from the clinic’s Google listing on 27 December 2026. The photographs are stand-ins from <a href="https://unsplash.com/">Unsplash</a> and do not show this clinic, its staff or its patients.</p>
</div></footer>
<script src="site.js"></script>
</body>
</html>
`)
}

const week = [['Monday', 0], ['Tuesday', 0], ['Wednesday', 0], ['Thursday', 0], ['Friday', 0], ['Saturday', 0], ['Sunday', 1]]
const hours = `<table class="hours"><caption class="vh">Opening hours</caption><tbody>${week.map(([d, s], i) => `<tr data-day="${(i + 1) % 7}"><th scope="row">${d}</th><td>${s ? '10 am to 1 pm' : '10 am to 8:30 pm'}</td></tr>`).join('')}</tbody></table>`

page('index.html', `${NAME}, MVP Colony, Visakhapatnam`, 'Sample website for a dental clinic in MVP Colony, Visakhapatnam. Straightening, implants, whitening and everyday care.', `
<section class="hero">
  ${img('hero', 'A young woman smiles with her eyes closed, in front of an orange wall', 2000, 1333, '(min-width:48rem) 75vw, 130vw', 'class="hero__img" fetchpriority="high"')}
  <div class="container hero__in">
    <h1>Smile like nobody is looking</h1>
    <p class="lead">Dental care in MVP Colony, open every day of the week.</p>
    <a class="btn" href="book.html">Book a visit</a>
    <p class="open" data-open>Monday to Saturday until 8:30 pm</p>
  </div>
</section>

<section class="five"><div class="container five__in">
  <h2>412 people reviewed us. 406 gave five stars.</h2>
  <div><p>That is why Google shows 5.0 beside the clinic’s name.</p><a class="link" href="${MAP}">Read the reviews on Google</a></div>
</div></section>

<section class="align"><div class="container">
  <div class="align__head"><h2>Slide to straighten</h2><p>Teeth move a little at a time. That is all braces and aligners do.</p></div>
  <div class="align__stage">${mouth}</div>
  <div class="align__ctl"><label for="mv">Crooked</label><input type="range" id="mv" min="0" max="100" value="0" aria-label="Straighten the teeth"><span aria-hidden="true">Straight</span></div>
  <p class="align__note">This is a drawing, not a promise. How far your teeth can move, and how long it takes, needs a proper check. <a href="treatments.html#straightening">About straightening</a></p>
</div></section>

<section class="why"><div class="container why__in">
  <a class="tile tile--a" href="treatments.html#implants">${img('elder', 'An older woman smiles at the camera', 1400, 2100, '(min-width:48rem) 40vw, 100vw')}<span>A tooth is missing</span></a>
  <a class="tile tile--b" href="treatments.html#cosmetic">${img('laugh', 'A woman with curly hair laughs under a clear sky', 1400, 2100, '(min-width:48rem) 55vw, 100vw')}<span>I hide my teeth in photos</span></a>
  <a class="tile tile--c" href="treatments.html#checkups">${img('lamp', 'A dentist in blue adjusts the lamp above a patient', 1400, 933, '(min-width:48rem) 55vw, 100vw')}<span>Something hurts</span></a>
</div></section>

<section class="when"><div class="when__pic">${img('coast', 'The green coast road and the blue sea at Visakhapatnam', 1400, 1050, '(min-width:60rem) 50vw, 100vw')}</div>
  <div class="when__text"><h2>After work, or before Sunday lunch</h2>${hours}<a class="btn btn--line" href="book.html">Book a visit</a></div>
</section>
`, 'home')

const tr = [
  ['straightening', 'Straightening', 'mirror', 'A young woman looks at her smile in a hand mirror', 1400, 1867, 'For teeth that are crowded, gapped or do not meet well. Braces or aligners move them slowly, with regular visits to adjust and check.', 'Am I too old for this? How long will mine take? Will I need a retainer after?'],
  ['implants', 'Implants', 'implant', 'A model of three teeth, one of them held by an implant screw', 1400, 933, 'A small post takes the place of the missing root. Once it has healed, a new tooth is fixed on top.', 'Is there enough bone? How many visits is it? What are my other choices?'],
  ['whitening', 'Whitening', 'whiten', 'A dentist holds a small light near a patient’s front teeth', 1400, 2100, 'Whitening lightens the natural colour of teeth. It does not change crowns or fillings, so ask first if you have any at the front.', 'Will my teeth feel sensitive? How long does the colour last?'],
  ['cosmetic', 'Cosmetic work', 'laugh', 'A woman with curly hair laughs under a clear sky', 1400, 2100, 'For a chip, a gap, or a shape you have never liked. The dentist shows you the options, from the smallest change up.', 'What is the least I can do? Can I see how it may look before I decide?'],
  ['checkups', 'Check-ups and pain', 'treat', 'A dentist treats a patient under the lamp', 1400, 2100, 'If something hurts, say so when you book. If nothing hurts, a check-up helps find small problems early.', 'What is causing this? What happens if I wait?'],
]
page('treatments.html', `Treatments, ${NAME}`, 'Sample treatments page: straightening, implants, whitening, cosmetic work and check-ups.', `
<section class="page"><div class="container"><h1>What would you like to fix?</h1><p class="lead">Open one to see what it is, and what to ask us.</p></div></section>
<section class="list"><div class="container">
${tr.map(([id, h, p, alt, w, hh, t, q], i) => `<details class="tr" id="${id}" name="tr"${i ? '' : ' open'}><summary><h2>${h}</h2></summary>
  <div class="tr__in"><figure>${img(p, alt, w, hh, '(min-width:48rem) 40vw, 100vw')}</figure><div><p class="tr__lead">${t}</p><h3>Good questions to ask</h3><ul>${q.split('? ').map((s) => `<li>${s.replace(/\?$/, '')}?</li>`).join('')}</ul><a class="btn" href="book.html?for=${encodeURIComponent(h)}">Ask about this</a></div></div></details>`).join('\n')}
  <p class="list__note">These come from the services on the clinic’s Google listing. The clinic’s own list, photos and prices would replace this text.</p>
</div></section>
`)

page('find-us.html', `Find us, ${NAME}`, 'Sample page: how to find the clinic near SBI park in MVP Colony, and what to bring.', `
<section class="page"><div class="container"><h1>Second floor, near SBI park</h1><p class="lead">In Ushodaya Center, MVP Colony.</p></div></section>
<section class="marks"><div class="container marks__in">
  <div><h2>Look for these</h2><ul><li>SBI park</li><li>Rama Lakshmi Apartment</li><li>Plot 35, then go up to the 2nd floor</li></ul>
  <p>If stairs are hard for you, call before you come: ${TEL}.</p><a class="btn" href="${MAP}">Open in Google Maps</a></div>
  <figure>${img('coast', 'The green coast road and the blue sea at Visakhapatnam', 1400, 1050, '(min-width:60rem) 55vw, 100vw')}</figure>
</div></section>
<section class="meet"><div class="container meet__in">
  <div class="slot"><span>The dentist’s own photograph goes here</span></div>
  <div><h2>Who will look after you</h2><p>A new patient wants to see a face before the first visit. The dentist’s name, training and a few words of welcome belong here.</p></div>
</div></section>
<section class="bring"><div class="container bring__in"><h2>Before you leave home</h2>
  <dl><div><dt>Bring</dt><dd>Old X-rays or reports, and the names of any medicines you take.</dd></div>
  <div><dt>Tell us</dt><dd>If you are pregnant, have allergies, or get nervous at the dentist.</dd></div>
  <div><dt>Sunday</dt><dd>The clinic closes at 1 pm, so come in the morning.</dd></div></dl></div></section>
`)

page('book.html', `Book a visit, ${NAME}`, 'Sample booking page: choose a day and part of the day, and ask on WhatsApp.', `
<section class="book"><div class="container book__in"><h1>When can you come?</h1>
  <form data-book novalidate>
    <fieldset><legend>Day</legend><div class="days" data-days></div></fieldset>
    <fieldset><legend>Part of the day</legend><div class="parts" data-parts></div></fieldset>
    <div class="two"><div><label for="nm">Your name</label><input id="nm" name="nm" autocomplete="name" aria-describedby="nm-h"><p class="help" id="nm-h" aria-live="polite"></p></div>
    <div><label for="for">What is it for?</label><select id="for" name="for">${tr.map((t) => `<option>${t[1]}</option>`).join('')}<option>Something else</option></select></div></div>
    <noscript><p>Please call ${TEL} to book.</p></noscript>
  </form>
  <aside><h2>Your message</h2><p class="msg" data-msg aria-live="polite"></p><button class="btn" type="button" data-send>Send on WhatsApp</button><p class="help" data-done aria-live="polite"></p></aside>
</div></section>
<section class="soon"><div class="container soon__in"><h2>In pain today? Call instead.</h2><p class="soon__tel">${TEL}</p>${hours}</div></section>
`)

writeFileSync(new URL('site.css', OUT), `/* Hallmark · shape: Sunrise Poster · genre: editorial · theme: custom · job: book · idea: "Vizag faces the sunrise, so the site opens on orange light and a real smile, then cools to the sea" · vibe: "warm, open, unafraid to laugh"
 * paper: oklch(97.4% 0.008 225) · accent: oklch(74% 0.17 58) · display: Young Serif · body: Figtree · hero: Poster, a smile on orange with the head low and left · nav: wordmark and three links · footer: sea band · imagery: photographs · signature: the slider that straightens a row of teeth
 * axes: light/roman-serif/warm · posture: committed · contrast: pass · fold: pass · v2.0.0 */
/* Hallmark · pre-emit critique: P4 H5 E4 S5 R4 V4 · weakest: E, the smile curve is kept to the hero edge and the mark */
/* Hallmark · waive 80 · the teeth are a working control, not decoration · straightening is a listed service and cannot be shown honestly with a real patient */
:root{
--space-2xs:4px;--space-xs:8px;--space-sm:12px;--space-md:16px;--space-lg:24px;--space-xl:40px;--space-2xl:64px;--space-3xl:96px;
--text-sm:.9375rem;--text-md:1.0625rem;--text-title:clamp(1.25rem,.6vw + 1rem,1.625rem);--text-lead:clamp(1.125rem,.4vw + 1rem,1.375rem);--text-section:clamp(2rem,2.8vw + 1rem,3.75rem);--text-display:clamp(2.75rem,5.4vw + .75rem,6rem);
--color-paper:oklch(97.4% .008 225);--color-paper-2:oklch(92% .028 225);--color-warm:oklch(98.5% .012 75);
--color-ink:oklch(26% .055 240);--color-muted:oklch(44% .04 238);--color-rule:oklch(80% .03 228);
--color-accent:oklch(76% .168 60);--color-accent-ink:oklch(24% .05 240);--color-focus:oklch(45% .13 240);
--color-sea:oklch(41% .095 238);--color-deep:oklch(29% .065 240);--color-gum:oklch(70% .115 18);--color-gum-2:oklch(61% .13 18);
--color-enamel:oklch(98.5% .012 90);--color-enamel-2:oklch(95% .022 88);--color-enamel-3:oklch(87% .025 230);--color-error:oklch(48% .18 28);
--font-display:"Young Serif",Georgia,serif;--font-body:Figtree,ui-sans-serif,system-ui,sans-serif;
--ease-out:cubic-bezier(.16,1,.3,1);--dur:200ms;--container:1320px;--gutter:clamp(16px,4.4vw,64px);--gap:clamp(24px,5vw,80px);--sec:clamp(72px,9vw,136px);--radius:14px}
*,*::before,*::after{box-sizing:border-box}
html,body{overflow-x:clip}
html{scroll-padding-top:24px;-webkit-text-size-adjust:100%;scrollbar-color:var(--color-muted) var(--color-paper);caret-color:var(--color-sea)}
body{margin:0;background:var(--color-paper);color:var(--color-ink);font:400 var(--text-md)/1.55 var(--font-body);-webkit-font-smoothing:antialiased}
::selection{background:var(--color-accent);color:var(--color-accent-ink)}
:focus-visible{outline:3px solid var(--color-focus);outline-offset:3px}
h1,h2,h3{margin:0;font-family:var(--font-display);font-weight:400;font-synthesis:none;letter-spacing:-.015em;line-height:1.04;text-wrap:balance;overflow-wrap:break-word;min-width:0}
h1{font-size:var(--text-display)}h2{font-size:var(--text-section)}h3{font-size:var(--text-title);letter-spacing:0}
p,ul,dl,dd,figure,address,fieldset{margin:0;padding:0;border:0;font-style:normal;min-width:0}ul{list-style:none}
p{max-width:56ch;text-wrap:pretty}a{color:inherit;text-underline-offset:.18em;text-decoration-thickness:1px}
img,svg{display:block;max-width:100%}img{height:auto}button,input,select{font:inherit;color:inherit}
.container{width:100%;max-width:calc(var(--container) + 2*var(--gutter));margin-inline:auto;padding-inline:var(--gutter)}
.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.skip{position:absolute;left:8px;top:-80px;z-index:9;padding:var(--space-sm) var(--space-md);background:var(--color-ink);color:var(--color-paper)}.skip:focus{top:8px}
.lead{font-size:var(--text-lead);line-height:1.4}
.ribbon{max-width:none;padding:var(--space-xs) var(--gutter);background:var(--color-deep);color:var(--color-paper);font-size:var(--text-sm);line-height:1.4;text-align:center}
.top{position:relative;z-index:5}.home .top{position:absolute;left:0;right:0;color:var(--color-accent-ink)}
.top__in{display:flex;align-items:center;justify-content:space-between;gap:var(--space-lg);min-height:80px}
.brand{display:inline-flex;align-items:center;gap:var(--space-sm);min-height:44px;font:400 1.375rem/1.1 var(--font-display);text-decoration:none}.brand svg{flex:none;width:34px;fill:currentColor}
.top ul{display:flex;gap:var(--space-xl)}.top li a{display:inline-flex;align-items:center;min-height:44px;font-weight:600;text-decoration:none}.top li a:hover,.top li a[aria-current]{text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:.4em}
.menu{display:none}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 var(--space-lg);border:2px solid var(--color-deep);border-radius:var(--radius);background:var(--color-deep);color:var(--color-paper);font-weight:600;line-height:1.1;text-decoration:none;cursor:pointer;transition:background-color var(--dur) var(--ease-out),color var(--dur) var(--ease-out),transform 120ms var(--ease-out)}
.btn:hover{background:var(--color-sea);border-color:var(--color-sea)}.btn:active{transform:translateY(1px)}.btn:disabled{opacity:.55;cursor:not-allowed}
.btn--line{background:transparent;border-color:currentColor;color:inherit}.btn--line:hover{background:var(--color-paper);border-color:var(--color-paper);color:var(--color-ink)}
.link{display:inline-flex;align-items:center;min-height:44px;font-weight:600}.link:hover{text-decoration-thickness:3px}

.hero{position:relative;overflow:clip;background:var(--color-accent);color:var(--color-accent-ink);height:clamp(600px,calc(100svh - 38px),880px);border-radius:0 0 50% 50%/0 0 clamp(36px,6vw,96px) clamp(36px,6vw,96px)}
.hero__img{position:absolute;right:0;top:0;width:auto;max-width:none;height:100%;aspect-ratio:3/2;object-fit:cover;object-position:50% 40%;-webkit-mask:linear-gradient(90deg,transparent,var(--color-ink) 30%);mask:linear-gradient(90deg,transparent,var(--color-ink) 30%)}
.hero__in{position:relative;display:grid;align-content:center;justify-items:start;gap:var(--space-md);height:100%;padding-top:var(--space-2xl)}
.hero h1{max-width:8.4ch;line-height:.98}.hero .lead{max-width:24ch}.hero .btn{margin-top:var(--space-xs)}.open{font-weight:600}

.five__in{display:grid;grid-template-columns:minmax(0,8fr) minmax(0,4fr);gap:var(--gap);align-items:end;padding-block:var(--sec)}
.align{background:var(--color-paper-2)}.align .container{padding-block:var(--sec)}
.align__head{display:grid;grid-template-columns:minmax(0,8fr) minmax(0,4fr);gap:var(--gap);align-items:end;margin-bottom:var(--space-xl)}
.align__stage{overflow:hidden;border-radius:var(--radius) var(--radius) 50% 50%/var(--radius) var(--radius) 42% 42%;background:var(--color-deep)}
.mouth{width:100%;height:auto}.mouth .e1{stop-color:var(--color-enamel-2)}.mouth .e2{stop-color:var(--color-enamel)}.mouth .e3{stop-color:var(--color-enamel-3)}.mouth .s1{stop-color:var(--color-sea);stop-opacity:.26}.mouth .s0{stop-color:var(--color-sea);stop-opacity:0}.mouth .g1{stop-color:var(--color-gum-2)}.mouth .g2{stop-color:var(--color-gum)}
.shine{fill:none;stroke:var(--color-paper);stroke-width:5;stroke-linecap:round;opacity:.85}
.align__ctl{display:flex;align-items:center;gap:var(--space-lg);max-width:760px;margin:var(--space-xl) auto var(--space-lg);font:400 var(--text-title)/1 var(--font-display)}
input[type=range]{-webkit-appearance:none;appearance:none;flex:1;min-width:0;height:48px;margin:0;background:transparent;cursor:grab}input[type=range]:active{cursor:grabbing}
input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:4px;background:var(--color-sea)}input[type=range]::-moz-range-track{height:8px;border-radius:4px;background:var(--color-sea)}
input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:48px;height:48px;margin-top:-20px;border:4px solid var(--color-deep);border-radius:50%;background:var(--color-accent)}input[type=range]::-moz-range-thumb{width:36px;height:36px;border:4px solid var(--color-deep);border-radius:50%;background:var(--color-accent)}
.align__note{margin-inline:auto;text-align:center;color:var(--color-muted)}

.why__in{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);grid-template-rows:repeat(2,minmax(280px,30vw));gap:var(--space-md);padding-block:var(--sec)}
.tile{position:relative;overflow:hidden;border-radius:var(--radius);background:var(--color-paper-2);color:var(--color-ink);text-decoration:none}.tile img{width:100%;height:100%;object-fit:cover}
.tile span{position:absolute;left:0;bottom:0;padding:var(--space-md) var(--space-lg);border-radius:0 var(--radius) 0 0;background:var(--color-paper);font:400 var(--text-title)/1.1 var(--font-display)}.tile:hover span{background:var(--color-accent)}
.tile--a{grid-row:1/3}.tile--a img{object-position:50% 20%}.tile--b img{object-position:50% 56%}
.when{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);background:var(--color-sea);color:var(--color-paper)}.when__pic img{width:100%;height:100%;object-fit:cover}
.when__text{display:grid;justify-items:start;align-content:center;gap:var(--space-xl);max-width:calc(var(--container)/2 + var(--gutter));padding:var(--sec) var(--gutter) var(--sec) var(--gap)}
.hours{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}.hours th,.hours td{padding:var(--space-sm) 0;border-top:1px solid currentColor;font-weight:400;text-align:left}.hours td{text-align:right}.hours tr:last-child>*{border-bottom:1px solid currentColor}
.hours .today>*{font-weight:700}.hours .today th::after{content:" (today)"}
.when :focus-visible,.foot :focus-visible,.ribbon :focus-visible,.soon :focus-visible{outline-color:var(--color-accent)}

.page .container{padding-block:clamp(32px,5vw,72px) var(--space-2xl)}.page h1{max-width:14ch;margin-bottom:var(--space-md)}
.list .container{padding-bottom:var(--sec)}.tr{border-top:2px solid var(--color-ink)}.tr:last-of-type{border-bottom:2px solid var(--color-ink)}
.tr summary{display:flex;align-items:center;justify-content:space-between;gap:var(--space-lg);padding-block:var(--space-lg);cursor:pointer;list-style:none}.tr summary::-webkit-details-marker{display:none}.tr summary:hover h2{color:var(--color-sea)}
.tr summary::after{content:"";flex:none;width:34px;height:17px;border:4px solid currentColor;border-top:0;border-radius:0 0 34px 34px;transform:rotate(180deg);transition:transform var(--dur) var(--ease-out)}.tr[open] summary::after{transform:none;border-color:var(--color-accent)}
.tr__in{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:var(--gap);align-items:center;padding-bottom:var(--space-2xl)}.tr figure{overflow:hidden;aspect-ratio:4/5;max-height:560px;width:100%;border-radius:var(--radius)}.tr figure img{width:100%;height:100%;object-fit:cover}
.tr__lead{font-size:var(--text-lead);line-height:1.45;margin-bottom:var(--space-lg)}.tr li{padding-block:var(--space-sm);border-bottom:1px solid var(--color-rule)}.tr h3{margin-bottom:var(--space-xs)}.tr .btn{margin-top:var(--space-lg)}
.list__note{margin-top:var(--space-xl);color:var(--color-muted)}
.marks__in{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:var(--gap);align-items:center;padding-bottom:var(--sec)}.marks figure img{width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:var(--radius)}
.marks li{padding-block:var(--space-md);border-bottom:1px solid var(--color-rule);font:400 var(--text-title)/1.2 var(--font-display)}.marks ul{margin-block:var(--space-md) var(--space-lg)}.marks .btn{margin-top:var(--space-lg)}
.meet{background:var(--color-paper-2)}.meet__in{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:var(--gap);align-items:center;padding-block:var(--sec)}.meet p{margin-top:var(--space-md)}
.slot{display:grid;place-items:center;aspect-ratio:1;padding:var(--space-lg);border:2px dashed var(--color-muted);border-radius:50%;background:var(--color-paper);font-weight:600;text-align:center}.slot span{max-width:16ch}
.bring__in{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,7fr);gap:var(--gap);padding-block:var(--sec)}.bring dl>div{display:grid;grid-template-columns:minmax(0,3fr) minmax(0,7fr);gap:var(--space-md);padding-block:var(--space-lg);border-top:1px solid var(--color-rule)}.bring dt{font:400 var(--text-title)/1.2 var(--font-display)}

.book__in{display:grid;grid-template-columns:minmax(0,8fr) minmax(0,4fr);gap:var(--space-xl) var(--gap);padding-block:var(--space-xl) var(--sec);align-items:start}.book h1{grid-column:1/-1}
.book form{display:grid;gap:var(--space-xl)}.book legend,.book label{display:block;margin-bottom:var(--space-xs);padding:0;font-weight:600}
.days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:var(--space-xs)}.parts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:var(--space-xs)}
.pick{position:relative}.pick input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer}.book .pick label{display:grid;align-content:center;justify-items:center;gap:var(--space-2xs);min-height:92px;margin:0;border:2px solid var(--color-rule);border-radius:var(--radius);line-height:1.15;text-align:center}
.pick b{font:400 1.75rem/1 var(--font-display)}.parts .pick b{font-size:var(--text-title)}.pick small{font-size:var(--text-sm);font-weight:500}
.pick input:hover:not(:disabled)+label{border-color:var(--color-ink)}.pick input:checked+label,.pick input:checked:hover+label{border-color:var(--color-deep);background:var(--color-accent)}.pick input:focus-visible+label{outline:3px solid var(--color-focus);outline-offset:2px}.pick input:disabled{cursor:not-allowed}.pick input:disabled+label{border-style:dashed;color:var(--color-muted);background:var(--color-paper-2)}
.two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--space-lg)}.two input,.two select{width:100%;min-height:54px;padding:0 var(--space-md);border:2px solid var(--color-muted);border-radius:var(--radius);background:var(--color-warm)}.two [aria-invalid]{border-color:var(--color-error)}
.help{min-height:1.5em;margin-top:var(--space-2xs);font-size:var(--text-sm);color:var(--color-muted)}[aria-invalid]+.help{color:var(--color-error);font-weight:600}
.book aside h2{font-size:var(--text-title);margin-bottom:var(--space-sm)}.msg{margin-bottom:var(--space-md);padding:var(--space-lg);border-radius:4px var(--radius) var(--radius) var(--radius);background:var(--color-paper-2);white-space:pre-line;overflow-wrap:anywhere}.book aside .btn{width:100%}
.soon{background:var(--color-accent);color:var(--color-accent-ink)}.soon__in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:var(--space-lg) var(--gap);padding-block:clamp(56px,7vw,104px)}.soon__tel{font:700 var(--text-section)/1.1 var(--font-body);letter-spacing:-.02em;align-self:end}.soon .hours{grid-column:2;grid-row:1/3}.soon :focus-visible{outline-color:var(--color-deep)}
.foot{background:var(--color-deep);color:var(--color-paper)}.foot__in{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,4fr) minmax(0,4fr);gap:var(--space-xl);padding-block:var(--space-2xl)}.foot__name{font:400 var(--text-title)/1.15 var(--font-display)}.foot__note{grid-column:1/-1;max-width:100ch;font-size:var(--text-sm)}

@media (max-width:60rem){.five__in,.align__head,.marks__in,.bring__in,.when,.book__in{grid-template-columns:minmax(0,1fr)}.five__in,.align__head{gap:var(--space-lg)}.when__pic{aspect-ratio:4/3}.when__text{max-width:none;padding-left:var(--gutter)}}
@media (max-width:48rem){
.top__in{position:relative;min-height:68px}.brand{font-size:1.1875rem}
.js .menu{display:inline-flex;align-items:center;min-height:44px;padding:0 var(--space-md);border:2px solid currentColor;border-radius:var(--radius);background:transparent;font-weight:600}
.js .top ul{display:none;position:absolute;left:var(--gutter);right:var(--gutter);top:100%;padding:var(--space-xs) var(--space-lg);border-radius:var(--radius);background:var(--color-deep);color:var(--color-paper)}.js .top ul.open{display:grid;gap:0}.top li a{width:100%;min-height:52px}
html:not(.js) .top__in,html:not(.js) .top ul{flex-wrap:wrap;gap:var(--space-xs) var(--space-md)}
.hero{height:clamp(640px,calc(100svh - 80px),760px)}.hero__img{height:62%;min-width:100%;top:auto;bottom:0;right:50%;transform:translateX(50%);-webkit-mask:linear-gradient(180deg,transparent,var(--color-ink) 22%);mask:linear-gradient(180deg,transparent,var(--color-ink) 22%)}
.hero__in{align-content:start;gap:var(--space-sm);padding-top:84px}.hero h1{max-width:none;font-size:clamp(2.5rem,11.6vw,3.6rem)}.hero .lead{max-width:none}.hero .open{display:none}
.why__in{grid-template-columns:minmax(0,1fr);grid-template-rows:repeat(3,300px)}.tile--a{grid-row:auto}.tile--a img{object-position:50% 42%}.tile--b img{object-position:50% 52%}.align__stage{margin-inline:calc(var(--gutter)*-1);border-radius:0 0 50% 50%/0 0 34% 34%}.mouth{width:128%;max-width:none;margin-left:-14%}.align__ctl{gap:var(--space-md)}
.tr__in,.meet__in,.soon__in,.foot__in,.two{grid-template-columns:minmax(0,1fr)}.tr__in{gap:var(--space-lg)}.tr figure{aspect-ratio:4/3}.soon .hours{grid-column:auto;grid-row:auto}.slot{max-width:260px}
.days{grid-template-columns:repeat(4,minmax(0,1fr))}.book .pick label{min-height:76px}
}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01ms!important;animation-duration:.01ms!important}}
`)

writeFileSync(new URL('site.js', OUT), `document.documentElement.classList.add('js');
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const menu = $('.menu'), links = $('#links');
  menu.addEventListener('click', () => { const o = links.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && links.classList.contains('open')) { menu.click(); menu.focus(); } });

  // Clinic time, whatever the visitor's own clock says
  const ist = new Date(Date.now() + 330 * 6e4), day = ist.getUTCDay(), now = ist.getUTCHours() + ist.getUTCMinutes() / 60;
  const shut = (d) => (d === 0 ? 13 : 20.5), say = (d) => (d === 0 ? '1 pm' : '8:30 pm');
  $$('.hours tr[data-day="' + day + '"]').forEach((r) => r.classList.add('today'));
  const open = $('[data-open]');
  if (open) open.textContent = now < 10 ? 'Opens today at 10 am' : now < shut(day) ? 'Open now, until ' + say(day) : 'Closed now, opens tomorrow at 10 am';

  // Straighten the teeth
  const mv = $('#mv');
  if (mv) { const teeth = $$('.tooth').map((g) => [g, ...g.dataset.t.split(',').map(Number)]);
    const set = () => { const k = 1 - mv.value / 100; teeth.forEach(([g, x, y, dx, dy, r, h]) => g.setAttribute('transform', 'translate(' + (x + dx * k) + ' ' + (y + dy * k) + ') rotate(' + r * k + ' 0 ' + h / 2 + ')')); mv.setAttribute('aria-valuetext', mv.value + ' percent straight'); };
    mv.addEventListener('input', set); set(); }

  // Open the treatment named in the address
  const show = () => { const d = location.hash && document.getElementById(location.hash.slice(1)); if (d && d.matches('details')) { $$('details.tr').forEach((x) => { x.open = x === d; }); d.scrollIntoView(); } };
  addEventListener('hashchange', show); show();

  // Booking
  const form = $('[data-book]'); if (!form) return;
  const days = Array.from({ length: 7 }, (_, n) => new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() + n)));
  const f = (d, o) => d.toLocaleDateString('en-IN', { timeZone: 'UTC', ...o });
  const parts = [['morning', '10 am to 1 pm', 13], ['afternoon', '1 pm to 5 pm', 17], ['evening', '5 to 8:30 pm', 20.5]];
  const free = (n, p) => !(days[n].getUTCDay() === 0 && p > 0) && !(n === 0 && now >= parts[p][2] - 0.5);
  const radio = (name, v, html, label, off) => '<div class="pick"><input type="radio" name="' + name + '" id="' + name + v + '" value="' + v + '"' + (off ? ' disabled' : '') + ' aria-label="' + label + '"><label for="' + name + v + '">' + html + '</label></div>';
  $('[data-days]').innerHTML = days.map((d, n) => radio('d', n, '<small>' + (n ? f(d, { weekday: 'short' }) : 'Today') + '</small><b>' + d.getUTCDate() + '</b>', f(d, { weekday: 'long', day: 'numeric', month: 'long' }), !parts.some((_, p) => free(n, p)))).join('');
  $('[data-parts]').innerHTML = parts.map((p, i) => radio('p', i, '<b>' + p[0][0].toUpperCase() + p[0].slice(1) + '</b><small>' + p[1] + '</small>', p[0] + ', ' + p[1])).join('');
  const val = (n) => +form.querySelector('[name=' + n + ']:checked').value, first = days.findIndex((_, n) => parts.some((_, p) => free(n, p)));
  form.querySelector('#d' + first).checked = true;
  const want = new URLSearchParams(location.search).get('for'), o = [...form.elements.for.options].find((x) => x.text === want); if (o) form.elements.for.value = o.text;
  const nm = form.elements.nm;
  const draw = () => {
    const n = val('d'); parts.forEach((_, p) => { const i = $('#p' + p); i.disabled = !free(n, p); if (i.disabled) i.checked = false; });
    if (!form.querySelector('[name=p]:checked')) $('#p' + parts.findIndex((_, p) => free(n, p))).checked = true;
    $('[data-msg]').textContent = 'Hello, can I come on ' + f(days[n], { weekday: 'long', day: 'numeric', month: 'long' }) + ', in the ' + parts[val('p')][0] + '?\\nName: ' + (nm.value.trim() || '(your name)') + '\\nFor: ' + form.elements.for.value;
    $('[data-done]').textContent = '';
  };
  form.addEventListener('input', () => { nm.removeAttribute('aria-invalid'); $('#nm-h').textContent = ''; draw(); });
  const send = (e) => { e.preventDefault(); if (!nm.value.trim()) { nm.setAttribute('aria-invalid', 'true'); $('#nm-h').textContent = 'Write your name so the clinic knows who is coming.'; nm.focus(); return; }
    $('[data-done]').textContent = 'This is a sample, so nothing was sent. On the finished website this opens WhatsApp with your message to the clinic.'; };
  form.addEventListener('submit', send); $('[data-send]').addEventListener('click', send); draw();
})();
`)
console.log('built')
