// Builds the unlisted sample site for Dr. Khanna's Dental Worlld: node scripts/build-khannas-dental.mjs
// Facts (address, phone, hours, access, 4.9 from 915 reviews) come from the clinic's Google listing, 27 Dec 2026.
import { writeFileSync, mkdirSync } from 'node:fs'
const OUT = new URL('../public/samples/khannas-dental/', import.meta.url)
mkdirSync(OUT, { recursive: true })
const NAME = 'Dr. Khanna’s Dental Worlld'
const BASE = 'https://rohidbaig18.github.io/samples/khannas-dental/'
const MAP = 'https://www.google.com/maps/search/?api=1&amp;query=Dr.%20Khanna%E2%80%99s%20Dental%20Worlld&amp;query_place_id=ChIJX9ZCXLbtDzkRLLzpob0D158'
const WA = 'https://wa.me/917416147720?text=' + encodeURIComponent("Hi Rohid, I saw the sample website for Dr. Khanna's Dental Worlld.")
const NAV = [['treatments.html', 'Treatments'], ['visit.html', 'Your visit'], ['book.html', 'Hours and address']]

const img = (n, alt, w, h, sizes, extra = '') =>
  `<img src="img/${n}.webp" srcset="img/${n}-s.webp 800w, img/${n}.webp 1600w" sizes="${sizes}" width="${w}" height="${h}" alt="${alt}" ${extra || 'loading="lazy"'}>`

const facade = (id) => `<div class="facade" id="${id}" data-facade>
  <noscript><p class="nojs">Open 9 am to 9 pm, Monday to Sunday. Call +91 98880 22104 to book.</p></noscript>
</div>`

const page = (file, title, desc, body) => {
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
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect width='40' height='40' fill='%23174a9c'/%3E%3Crect x='8' y='8' width='10' height='10' fill='%23f6bd1a'/%3E%3Crect x='22' y='8' width='10' height='10' fill='%23eef0ee'/%3E%3Crect x='8' y='22' width='10' height='10' fill='%23eef0ee'/%3E%3Crect x='22' y='22' width='10' height='10' fill='%23eef0ee'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400..700&family=Jost:wght@500..700&display=swap">
<link rel="stylesheet" href="site.css">
</head>
<body data-handbuilt>
<a class="skip" href="#main">Skip to content</a>
<p class="ribbon">Sample design by Rohid Baig for ${NAME}. This is not the clinic’s official website. <a href="${WA}">Message Rohid</a></p>
<header class="top"><div class="container top__in">
  <a class="brand" href="index.html"><span class="brand__mark" aria-hidden="true"><i></i><i></i><i></i><i></i></span>${NAME}</a>
  <nav aria-label="Main"><button class="menu" type="button" aria-expanded="false" aria-controls="links">Menu</button>
  <ul id="links">${NAV.map(([h, t]) => `<li><a href="${h}"${cur(h)}>${t}</a></li>`).join('')}</ul></nav>
</div></header>
<main id="main">
${body}
</main>
<footer class="foot"><div class="container foot__in">
  <p class="foot__name">${NAME}</p>
  <address>Ground Floor, 2104, Sector 35C<br>In front of Inner Market<br>Chandigarh 160022</address>
  <p>Open 9 am to 9 pm<br>Monday to Sunday<br><a href="tel:+919888022104">+91 98880 22104</a></p>
  <ul>${NAV.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join('')}<li><a href="${MAP}">Open in Google Maps</a></li></ul>
  <p class="foot__note">Sample website, built by Rohid Baig to show what this clinic’s site could be. Address, hours, phone and rating are from the clinic’s Google listing on 27 December 2026. The photographs are stand-ins from <a href="https://unsplash.com/">Unsplash</a> and do not show this clinic, its staff or its patients.</p>
</div></footer>
<script src="site.js"></script>
</body>
</html>
`)
}

const access = [['Entrance', 'Wheelchair accessible'], ['Parking', 'Wheelchair accessible'], ['Seating', 'Wheelchair accessible'], ['Restroom', 'Wheelchair accessible']]

page('index.html', `${NAME}, Sector 35, Chandigarh`, 'Sample website for a dental clinic in Sector 35, Chandigarh. Open nine to nine, all seven days.', `
<section class="hero"><div class="container hero__in">
  <div class="hero__text">
    <h1>Open nine to nine, all seven days</h1>
    <p class="lead">Pick a window and ask for that time on WhatsApp.</p>
    <p class="sill" aria-live="polite"><span data-chosen>Choose a time</span></p>
    <a class="btn" data-ask href="book.html">Ask for this time</a>
    <p class="rate"><b>4.9</b> from 915 Google reviews</p>
  </div>
  ${facade('home-facade')}
</div></section>

<section class="proof"><div class="container proof__in">
  <p class="proof__n" aria-hidden="true">4.9</p>
  <div><h2>878 of 915 reviewers gave five stars</h2>
  <p>That is an average of 4.9 on Google, for a clinic in the middle of Sector 35.</p>
  <a class="link" href="${MAP}">Read the reviews on Google</a></div>
</div></section>

<section class="see"><div class="container see__in">
  <figure class="ph ph--tall">${img('xray', 'A dentist points to a patient’s X-ray on a screen above the chair', 1600, 1200, '(min-width:60rem) 58vw, 100vw')}</figure>
  <div class="see__text"><h2>See it on the screen first</h2>
  <p>Ask to look at your own X-ray. It is easier to agree to a treatment when you can see the tooth it is for.</p>
  <a class="link" href="visit.html">What happens on a first visit</a></div>
</div></section>

<section class="care"><div class="container">
  <div class="care__head"><h2>What brings you in?</h2>
  <div class="tabs" role="tablist" aria-label="Reason for visiting">
    <button role="tab" id="t1" aria-controls="p1" aria-selected="true">Bleeding gums</button>
    <button role="tab" id="t2" aria-controls="p2" aria-selected="false" tabindex="-1">A missing tooth</button>
    <button role="tab" id="t3" aria-controls="p3" aria-selected="false" tabindex="-1">Just a check-up</button>
  </div></div>
  <div class="panel" role="tabpanel" id="p1" aria-labelledby="t1"><figure class="ph">${img('gums', 'A dentist checks a patient’s upper teeth with a mirror', 1600, 1200, '(min-width:60rem) 50vw, 100vw')}</figure><div class="panel__text panel__text--red"><h3>Gums that bleed need a look</h3><p>Bleeding when you brush is often an early sign of gum disease. Caught early, it is simpler to treat.</p><a class="link" href="treatments.html#gums">About gum care</a></div></div>
  <div class="panel" role="tabpanel" id="p2" aria-labelledby="t2"><figure class="ph">${img('implant', 'Hands hold a model jaw that shows a dental implant', 1600, 1200, '(min-width:60rem) 50vw, 100vw')}</figure><div class="panel__text panel__text--blue"><h3>Fill the gap, or leave it?</h3><p>An implant stands in for the root and carries a new tooth. The dentist checks the bone first to see if it suits you.</p><a class="link" href="treatments.html#implants">About implants</a></div></div>
  <div class="panel" role="tabpanel" id="p3" aria-labelledby="t3"><figure class="ph">${img('smile', 'A woman with dark wavy hair smiles', 1600, 1067, '(min-width:60rem) 50vw, 100vw')}</figure><div class="panel__text panel__text--green"><h3>Nothing hurts. Good.</h3><p>That is the best time to come. Small problems are found before you feel them.</p><a class="link" href="treatments.html#checkups">About check-ups</a></div></div>
</div></section>

<section class="reach"><div class="container reach__in">
  <div><h2>No stairs to the dentist</h2>
  <p>The clinic is on the ground floor, in front of Inner Market. Bring your parents, a pram or a wheelchair.</p>
  <a class="btn btn--quiet" href="${MAP}">Get directions</a></div>
  <dl class="rows">${access.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
</div></section>
`)

const treat = (id, tone, h, ph, alt, w, hh, p1, list, q) => `
<section class="tr tr--${tone}" id="${id}"><div class="container tr__in">
  <figure class="ph ph--tall">${img(ph, alt, w, hh, '(min-width:60rem) 50vw, 100vw')}</figure>
  <div class="tr__text"><h2>${h}</h2><p>${p1}</p>
  <h3>Come in if</h3><ul>${list.map((x) => `<li>${x}</li>`).join('')}</ul>
  <a class="link" href="book.html?why=${encodeURIComponent(q)}">Ask about ${q.toLowerCase()}</a></div>
</div></section>`

page('treatments.html', `Treatments, ${NAME}`, 'Sample treatments page: gum care, dental implants and check-ups.', `
<section class="page"><div class="container page__in"><h1>Gums, implants and everyday teeth</h1><p class="lead">Start with what you have noticed. The dentist does the rest.</p></div></section>
${treat('gums', 'red', 'Gum care', 'gums', 'A dentist checks a patient’s upper teeth with a mirror', 1600, 1200, 'Gum disease can move slowly and quietly. Treatment usually starts with a careful cleaning, above and below the gum line.', ['Your gums bleed when you brush', 'Your gums look red, or feel sore', 'A tooth feels loose'], 'Gum care')}
${treat('implants', 'blue', 'Dental implants', 'scan', 'A gloved hand points at a scan of a jaw on a tablet', 1600, 1067, 'An implant is a small post placed in the jaw. It heals first, then carries a new tooth. A scan shows whether there is enough bone.', ['You have lost a tooth', 'Your denture slips when you eat', 'You were told a tooth cannot be saved'], 'Implants')}
${treat('checkups', 'green', 'Check-ups', 'consult', 'A dentist talks with a patient who is sitting in the chair', 1600, 1200, 'The dentist looks at your teeth and gums, asks what you have noticed, and explains anything that needs attention.', ['It has been a while since the last one', 'Cold water makes a tooth hurt', 'You want a second opinion'], 'A check-up')}
<section class="more"><div class="container more__in"><h2>Room for every treatment</h2><p>This page covers what the clinic’s Google listing mentions. On the finished website, the clinic’s own full list goes here, with its own photos and prices if it wants them.</p></div></section>
`)

page('visit.html', `Your visit, ${NAME}`, 'Sample page: what happens on a first visit, and how to reach the clinic in Sector 35.', `
<section class="page"><div class="container page__in"><h1>Your first visit, start to finish</h1><p class="lead">Four things happen. You can stop and ask at any of them.</p></div></section>
<section class="steps"><div class="container steps__in">
  <ol>
    <li><h2>You say what is wrong</h2><p>Where it hurts, when it started, and any medicine you take.</p></li>
    <li><h2>The dentist looks</h2><p>Teeth, gums and bite. If a picture is needed, an X-ray.</p></li>
    <li><h2>You see the plan</h2><p>What can wait, what should not, and what each choice costs.</p></li>
    <li><h2>You decide</h2><p>Start that day, book another time, or go home and think.</p></li>
  </ol>
  <figure class="ph ph--stick">${img('waiting', 'A bright clinic waiting room with turquoise sofas', 1600, 1038, '(min-width:60rem) 45vw, 100vw')}</figure>
</div></section>
<section class="doc"><div class="container doc__in">
  <div class="slot"><span>Dr. Khanna’s own photograph goes here</span></div>
  <div><h2>Know who you will meet</h2><p>People choose a dentist, not a building. A clear photograph and a few honest lines about training and experience belong here, in the doctor’s own words.</p></div>
</div></section>
<section class="find"><div class="container find__in">
  <figure class="ph ph--city">${img('street', 'A Chandigarh road lined with flowering trees', 1600, 838, '100vw')}</figure>
  <div class="find__text"><h2>Look for Inner Market</h2><p>The clinic faces it, on the ground floor of 2104, Sector 35C.</p><a class="btn btn--quiet" href="${MAP}">Get directions</a></div>
  <dl class="rows">${access.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>
</div></section>
<section class="ask"><div class="container ask__in"><h2>Before you come</h2><div>
  <details open><summary>What should I bring?</summary><p>Any old X-rays or reports, and the names of medicines you take.</p></details>
  <details><summary>Can I come after work?</summary><p>Yes. The clinic is listed as open until 9 pm, every day of the week.</p></details>
  <details><summary>Can I come on a Sunday?</summary><p>Yes. Sunday hours are the same, 9 am to 9 pm.</p></details>
  <details><summary>I am nervous. What do I do?</summary><p>Say so when you book. It helps the dentist go slowly and tell you each step first.</p></details>
</div></div></section>
`)

page('book.html', `Book a time, ${NAME}`, 'Sample booking page: choose a day and time, and ask on WhatsApp.', `
<section class="book"><div class="container book__in">
  <div class="book__pick"><h1>Which window suits you?</h1><p class="lead">Pick a day and hour. The clinic confirms it.</p>${facade('book-facade')}</div>
  <form class="book__form" data-book novalidate>
    <p class="sill" aria-live="polite"><span data-chosen>Choose a time</span></p>
    <label for="nm">Your name</label><input id="nm" name="nm" autocomplete="name" aria-describedby="nm-h"><p class="help" id="nm-h" aria-live="polite"></p>
    <label for="why">Reason for the visit</label><select id="why" name="why"><option>A check-up</option><option>Gum care</option><option>Implants</option><option>Tooth pain</option><option>Something else</option></select>
    <p class="msg__t">The clinic receives this message</p>
    <p class="msg" data-msg></p>
    <button class="btn" type="submit">Send on WhatsApp</button>
    <p class="help" data-done aria-live="polite"></p>
  </form>
</div></section>
<section class="where"><div class="container where__in">
  <div class="where__text"><h2>Sector 35C, facing Inner Market</h2>
  <dl class="rows rows--light"><div><dt>Hours</dt><dd>9 am to 9 pm, Monday to Sunday</dd></div><div><dt>Address</dt><dd>Ground Floor, 2104, Sector 35C, Chandigarh 160022</dd></div><div><dt>Phone</dt><dd><a href="tel:+919888022104">+91 98880 22104</a></dd></div></dl>
  <a class="btn btn--sun" href="${MAP}">Get directions</a></div>
  <figure class="ph ph--port">${img('assembly', 'The concrete Palace of Assembly in Chandigarh, reflected in water', 1600, 2400, '(min-width:60rem) 38vw, 100vw')}<figcaption>The Palace of Assembly, Chandigarh. Its deep concrete windows gave this site its booking wall.</figcaption></figure>
</div></section>
`)

writeFileSync(new URL('site.css', OUT), `/* Hallmark · shape: Booking Wall · genre: editorial · theme: custom · job: book · idea: "The clinic is open 84 hours a week, so the week is a concrete façade of 84 windows to choose from" · vibe: "sunlit concrete, primary colours, plain speech"
 * paper: oklch(95.6% 0.004 150) · accent: oklch(83% 0.165 84) · display: Jost · body: Hanken Grotesk · hero: Counter, head on four columns and the booking wall on eight · nav: wordmark and three links · footer: ink band, four columns · imagery: photographs · signature: the wall of 84 windows, one lit by the visitor
 * axes: light/geometric-sans/warm · posture: committed · contrast: pass · fold: pass · v2.0.0 */
/* Hallmark · pre-emit critique: P4 H4 E4 S5 R4 V4 · weakest: H, the head was enlarged and the wall given one lit state */
:root{
--space-2xs:4px;--space-xs:8px;--space-sm:12px;--space-md:16px;--space-lg:24px;--space-xl:40px;--space-2xl:64px;--space-3xl:96px;
--text-sm:.9375rem;--text-md:1.0625rem;--text-title:clamp(1.35rem,.75vw + 1rem,1.75rem);--text-lead:clamp(1.125rem,.35vw + 1rem,1.375rem);--text-section:clamp(2.1rem,2.6vw + 1rem,3.6rem);--text-display:clamp(2.75rem,3.4vw + 1rem,4.5rem);--text-huge:clamp(8rem,24vw,21rem);
--color-paper:oklch(95.6% .004 150);--color-paper-2:oklch(90.5% .006 150);--color-paper-3:oklch(83% .008 150);
--color-ink:oklch(24% .035 258);--color-ink-2:oklch(33% .035 258);--color-muted:oklch(43% .02 255);--color-rule:oklch(80% .008 200);
--color-accent:oklch(83% .165 84);--color-accent-ink:oklch(24% .035 258);--color-focus:oklch(46% .16 260);
--color-blue:oklch(43% .15 260);--color-red:oklch(50% .175 30);--color-green:oklch(43% .095 158);
--color-shade:oklch(62% .01 160);--color-deep:oklch(46% .015 220);--color-glass:oklch(72% .012 200);--color-error:oklch(48% .18 28);
--font-display:Jost,Futura,"Century Gothic",sans-serif;--font-body:"Hanken Grotesk",ui-sans-serif,system-ui,sans-serif;
--ease-out:cubic-bezier(.16,1,.3,1);--dur:200ms;--container:1360px;--gutter:clamp(16px,4vw,56px);--gap:32px;--split:clamp(32px,5vw,80px);--sec:clamp(72px,9vw,136px)}
*,*::before,*::after{box-sizing:border-box}
html,body{overflow-x:clip}
html{scroll-padding-top:24px;scrollbar-color:var(--color-muted) var(--color-paper);caret-color:var(--color-blue);-webkit-text-size-adjust:100%}
body{margin:0;background:var(--color-paper);color:var(--color-ink);font:400 var(--text-md)/1.55 var(--font-body);-webkit-font-smoothing:antialiased}
::selection{background:var(--color-accent);color:var(--color-accent-ink)}
:focus-visible{outline:3px solid var(--color-focus);outline-offset:3px}
h1,h2,h3{margin:0;font-family:var(--font-display);font-weight:600;letter-spacing:-.02em;line-height:1.02;text-wrap:balance;overflow-wrap:break-word;min-width:0}
h1{font-size:var(--text-display)}h2{font-size:var(--text-section)}h3{font-size:var(--text-title);line-height:1.12;letter-spacing:-.01em}
p,ul,ol,dl,dd,figure,address{margin:0;padding:0;font-style:normal}ul,ol{list-style:none}
p{max-width:58ch;text-wrap:pretty}a{color:inherit;text-underline-offset:.18em;text-decoration-thickness:1px}
img{display:block;max-width:100%;height:auto}button,input,select{font:inherit;color:inherit}
.container{width:100%;max-width:calc(var(--container) + 2*var(--gutter));margin-inline:auto;padding-inline:var(--gutter)}
.skip{position:absolute;left:8px;top:-80px;background:var(--color-ink);color:var(--color-paper);padding:var(--space-sm) var(--space-md);z-index:9}.skip:focus{top:8px}
.lead{font-size:var(--text-lead);line-height:1.45;color:var(--color-ink-2)}
.ribbon{max-width:none;background:var(--color-ink);color:var(--color-paper);font-size:var(--text-sm);line-height:1.4;text-align:center;padding:var(--space-xs) var(--gutter)}
.top__in{display:flex;align-items:center;justify-content:space-between;min-height:72px;gap:var(--space-lg)}
.brand{display:inline-flex;align-items:center;gap:var(--space-sm);min-height:44px;font:600 1.25rem/1.1 var(--font-display);letter-spacing:-.01em;text-decoration:none}
.brand__mark{flex:none;display:grid;grid-template-columns:12px 12px;gap:var(--space-2xs);padding:var(--space-2xs);background:var(--color-blue)}.brand__mark i{height:12px;background:var(--color-paper)}.brand__mark i:first-child{background:var(--color-accent)}
.top ul{display:flex;gap:var(--space-xl)}.top li a{display:inline-flex;align-items:center;min-height:44px;text-decoration:none;font-weight:500;border-bottom:2px solid transparent}
.top li a:hover,.top li a[aria-current]{border-color:currentColor}.menu{display:none}
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:54px;padding:0 var(--space-lg);border:2px solid var(--color-ink);background:var(--color-ink);color:var(--color-paper);font:600 var(--text-md)/1.1 var(--font-body);text-decoration:none;cursor:pointer;transition:background-color var(--dur) var(--ease-out),color var(--dur) var(--ease-out),transform 120ms var(--ease-out)}
.btn:hover{background:var(--color-blue);border-color:var(--color-blue)}.btn:active{transform:translateY(1px)}.btn:disabled{opacity:.55;cursor:not-allowed}
.btn--quiet{background:transparent;color:var(--color-ink)}.btn--quiet:hover{background:var(--color-ink);border-color:var(--color-ink);color:var(--color-paper)}
.btn--sun{background:var(--color-accent);border-color:var(--color-accent);color:var(--color-accent-ink)}.btn--sun:hover{background:var(--color-paper);border-color:var(--color-paper);color:var(--color-ink)}
.link{display:inline-flex;align-items:center;min-height:44px;font-weight:600}.link:hover{text-decoration-thickness:3px}
.ph{position:relative;aspect-ratio:4/3;background:var(--color-paper-3)}.ph img{width:100%;height:100%;object-fit:cover}

/* the wall */
.hero__in{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:var(--split);align-items:center;padding-block:clamp(var(--space-md),3.4vh,var(--space-xl)) clamp(var(--space-xl),6vh,var(--space-2xl))}
.hero__text{display:grid;justify-items:start;gap:var(--space-md)}
.sill{font:600 var(--text-title)/1.15 var(--font-display);min-height:1.2em;margin-top:var(--space-xs)}.sill span{box-shadow:inset 0 -.42em var(--color-accent)}
.rate{color:var(--color-ink-2)}.rate b{font:600 1.5rem/1 var(--font-display);color:var(--color-ink)}
.facade{--rows:7;display:grid;grid-template-columns:auto repeat(12,minmax(0,1fr));grid-template-rows:auto repeat(7,minmax(0,1fr));gap:var(--space-xs);padding:var(--space-md) var(--space-md) var(--space-md) var(--space-sm);background:var(--color-paper-3);background-image:repeating-linear-gradient(90deg,transparent 0 118px,color-mix(in oklab,var(--color-shade) 34%,transparent) 118px 119px),linear-gradient(170deg,color-mix(in oklab,var(--color-paper) 55%,transparent),transparent 60%);height:min(66vh,560px);min-height:440px;box-shadow:0 26px 40px -30px var(--color-ink)}
.facade .hr,.facade .dy{font-size:.875rem;font-weight:600;line-height:1.1;font-variant-numeric:tabular-nums;color:var(--color-ink)}
.facade .hr{text-align:center;padding-bottom:var(--space-2xs);grid-row:1;grid-column:calc(var(--h) + 2)}.facade .dy{display:grid;align-content:center;padding-right:var(--space-xs);grid-column:1;grid-row:calc(var(--d) + 2)}.dy small{font-size:.8125rem;font-weight:500;color:var(--color-ink-2)}
.win{position:relative;grid-column:calc(var(--h) + 2);grid-row:calc(var(--d) + 2);min-width:0;padding:0;border:0;border-radius:0;cursor:pointer;background:var(--color-glass);box-shadow:inset 9px 9px 0 var(--color-deep),inset 11px 11px 14px color-mix(in oklab,var(--color-ink) 45%,transparent),1px 1px 0 color-mix(in oklab,var(--color-paper) 80%,transparent);transition:background-color var(--dur) var(--ease-out)}
.win[data-c="b"]{box-shadow:inset 9px 9px 0 var(--color-blue),1px 1px 0 var(--color-paper)}.win[data-c="r"]{box-shadow:inset 9px 9px 0 var(--color-red),1px 1px 0 var(--color-paper)}.win[data-c="g"]{box-shadow:inset 9px 9px 0 var(--color-green),1px 1px 0 var(--color-paper)}
.win:hover:not(:disabled){background:color-mix(in oklab,var(--color-accent) 55%,var(--color-paper))}
.win[aria-pressed="true"],.win[aria-pressed="true"]:hover{background:var(--color-accent);box-shadow:inset 0 0 0 3px var(--color-ink)}
.win[aria-pressed="true"]::after{content:"";position:absolute;left:50%;top:46%;width:9px;height:17px;border:solid var(--color-ink);border-width:0 4px 4px 0;transform:translate(-50%,-50%) rotate(42deg)}
.win:disabled,.win[data-c]:disabled{cursor:not-allowed;background:var(--color-shade);box-shadow:none;opacity:.55}
.win:focus-visible{outline-offset:1px;z-index:2}.nojs{grid-column:1/-1;font-weight:600}

.proof{background:var(--color-accent);color:var(--color-accent-ink)}
.proof__in{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:var(--gap);align-items:center;padding-block:clamp(var(--space-xl),5vw,var(--space-2xl))}
.proof__n{font:600 var(--text-huge)/.8 var(--font-display);letter-spacing:-.06em;margin-left:-.04em}
.proof h2+p{margin:var(--space-md) 0 var(--space-xs)}
.see__in{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:var(--split);align-items:center;padding-block:var(--sec)}
.see__text{display:grid;justify-items:start;gap:var(--space-md)}
.care{background:var(--color-paper-2)}.care .container{padding-block:var(--sec)}
.care__head{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:var(--space-lg);margin-bottom:var(--space-xl)}
.tabs{display:flex;flex-wrap:wrap;border:2px solid var(--color-ink)}.tabs button{min-height:50px;padding:0 var(--space-lg);border:0;border-right:2px solid var(--color-ink);background:transparent;font-weight:600;cursor:pointer;transition:background-color var(--dur) var(--ease-out)}.tabs button:last-child{border-right:0}
.tabs button:hover{background:var(--color-paper)}.tabs button[aria-selected="true"]{background:var(--color-ink);color:var(--color-paper)}
.panel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.panel+.panel{margin-top:var(--gap)}.js .panel+.panel{margin-top:0}.panel[hidden]{display:none}
.panel .ph{aspect-ratio:auto;height:clamp(420px,38vw,540px)}
.panel__text{display:grid;align-content:end;justify-items:start;gap:var(--space-md);padding:clamp(var(--space-lg),4vw,var(--space-2xl));color:var(--color-paper)}.panel__text h3{font-size:var(--text-section);line-height:1.02}
.panel__text--red,.tr--red .tr__text{background:var(--color-red);color:var(--color-paper)}.panel__text--blue,.tr--blue .tr__text{background:var(--color-blue);color:var(--color-paper)}.panel__text--green,.tr--green .tr__text{background:var(--color-green);color:var(--color-paper)}
.panel :focus-visible,.tr__text :focus-visible,.where :focus-visible,.foot :focus-visible,.ribbon :focus-visible{outline-color:var(--color-accent)}
.reach__in{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:var(--split);padding-block:var(--sec);align-items:center}
.reach p,.find__text p{margin:var(--space-md) 0 var(--space-lg)}
.rows>div{display:flex;justify-content:space-between;align-items:baseline;gap:var(--space-lg);padding:var(--space-md) 0;border-top:2px solid var(--color-ink)}.rows>div:last-child{border-bottom:2px solid var(--color-ink)}
.rows dt{font:600 var(--text-title)/1.1 var(--font-display)}.rows dd{text-align:right}

.page__in{padding-block:clamp(var(--space-xl),6vw,var(--space-3xl))}.page h1{max-width:15ch;margin-bottom:var(--space-md)}
.tr__in{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);padding-block:0 var(--gap)}.tr:nth-of-type(odd) .ph{order:2}
.tr .ph{aspect-ratio:auto;min-height:560px}.tr .ph img{position:absolute;inset:0}
.tr__text{display:grid;align-content:center;justify-items:start;gap:var(--space-md);padding:clamp(var(--space-lg),5vw,var(--space-2xl));color:var(--color-paper)}
.tr__text h3{margin-top:var(--space-sm)}.tr__text ul{width:100%}.tr__text li{padding:var(--space-sm) 0;border-top:1px solid currentColor}
.more__in{padding-block:var(--sec);display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:var(--gap)}
.steps__in{display:grid;grid-template-columns:minmax(0,6fr) minmax(0,6fr);gap:var(--split);padding-bottom:var(--sec);align-items:start}
.steps ol{counter-reset:s}.steps li{counter-increment:s;display:grid;grid-template-columns:84px minmax(0,1fr);padding:var(--space-lg) 0;border-top:2px solid var(--color-ink);column-gap:var(--space-md)}
.steps li::before{content:counter(s);grid-row:1/3;font:600 4.5rem/.8 var(--font-display);color:var(--color-blue)}.steps li h2{font-size:var(--text-title)}.steps li p{margin-top:var(--space-2xs)}
.ph--stick{aspect-ratio:1;position:sticky;top:24px}
.doc{background:var(--color-paper-2)}.doc__in{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,7fr);gap:var(--split);align-items:center;padding-block:var(--sec)}.doc p{margin-top:var(--space-md)}
.slot{aspect-ratio:4/5;display:grid;place-items:center;text-align:center;padding:var(--space-lg);border:2px dashed var(--color-muted);background:var(--color-paper);font-weight:600;color:var(--color-ink-2)}.slot span{max-width:18ch}
.find__in{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6fr);gap:var(--space-xl) clamp(var(--space-lg),7vw,var(--space-3xl));padding-block:var(--sec)}.ph--city{grid-column:1/-1;aspect-ratio:21/9}
.ask__in{display:grid;grid-template-columns:minmax(0,4fr) minmax(0,8fr);gap:var(--gap);padding-bottom:var(--sec)}
details{border-top:2px solid var(--color-ink)}details:last-child{border-bottom:2px solid var(--color-ink)}summary{cursor:pointer;min-height:64px;display:flex;align-items:center;justify-content:space-between;gap:var(--space-md);font:600 var(--text-title)/1.15 var(--font-display);list-style:none}summary::-webkit-details-marker{display:none}
summary::after{content:"";flex:none;width:12px;height:12px;border:solid currentColor;border-width:0 3px 3px 0;transform:rotate(45deg);transition:transform var(--dur) var(--ease-out)}details[open] summary::after{transform:rotate(225deg)}details p{padding:0 0 var(--space-lg)}

.book__in{display:grid;grid-template-columns:minmax(0,8fr) minmax(0,4fr);gap:var(--split);padding-block:clamp(var(--space-lg),4vw,var(--space-2xl)) var(--sec);align-items:start}
.book h1{margin-bottom:var(--space-sm)}.book .facade{margin-top:var(--space-lg)}
.book__form{display:grid;gap:var(--space-xs);align-content:start}.book__form label,.msg__t{font-weight:600;margin-top:var(--space-sm)}
.book__form input,.book__form select{width:100%;min-height:52px;padding:0 var(--space-sm);border:2px solid var(--color-ink);border-radius:0;background:var(--color-paper);outline-offset:2px}.book__form [aria-invalid]{border-color:var(--color-error)}
.msg{background:color-mix(in oklab,var(--color-green) 16%,var(--color-paper));border-radius:0 14px 14px 14px;padding:var(--space-md);white-space:pre-line;overflow-wrap:anywhere}
.help{min-height:1.5em;font-size:var(--text-sm);color:var(--color-ink-2)}[aria-invalid]+.help{color:var(--color-error);font-weight:600}.book__form .btn{margin-top:var(--space-xs)}
.where{background:var(--color-blue);color:var(--color-paper)}.where__in{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:var(--split);align-items:center;padding-block:clamp(var(--space-2xl),7vw,var(--space-3xl))}
.where h2{max-width:13ch;margin-bottom:var(--space-xl)}.rows--light>div,.rows--light>div:last-child{border-color:currentColor}.rows--light+.btn{margin-top:var(--space-xl)}
.ph--port{aspect-ratio:auto;background:none}.ph--port img{aspect-ratio:4/5;height:auto}.ph figcaption{margin-top:var(--space-sm);font-size:var(--text-sm)}
.foot{background:var(--color-ink);color:var(--color-paper)}.foot__in{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--space-xl) var(--gap);padding-block:var(--space-2xl)}
.foot__name{font:600 var(--text-title)/1.1 var(--font-display)}.foot li a{display:inline-flex;min-height:36px;align-items:center}.foot__note{grid-column:1/-1;max-width:100ch;font-size:var(--text-sm);border-top:1px solid var(--color-muted);padding-top:var(--space-lg)}

@media (max-width:64rem){
.hero__in,.book__in{grid-template-columns:minmax(0,1fr)}.hero__text{gap:var(--space-sm)}
.see__in,.reach__in,.steps__in,.find__in,.where__in,.ask__in,.more__in{grid-template-columns:minmax(0,1fr)}
}
@media (max-width:48rem){
.top__in{min-height:64px;position:relative}.brand{font-size:1.125rem}
.js .menu{display:inline-flex;align-items:center;min-height:44px;padding:0 var(--space-sm);border:2px solid var(--color-ink);background:transparent;font-weight:600}
.js .top ul{display:none;position:absolute;z-index:20;left:0;right:0;top:100%;background:var(--color-paper);border-block:2px solid var(--color-ink);padding:var(--space-xs) var(--gutter) var(--space-md)}.js .top ul.open{display:grid;gap:0}.top li a{width:100%;min-height:52px;font-size:1.125rem}
html:not(.js) .top__in,html:not(.js) .top ul{flex-wrap:wrap;gap:var(--space-xs) var(--space-md)}
.facade{grid-template-columns:auto repeat(7,minmax(0,1fr));grid-template-rows:auto repeat(12,44px);height:auto;min-height:0;gap:var(--space-2xs);margin-inline:calc(var(--gutter)*-1);padding:var(--space-sm) var(--space-sm) var(--space-sm) var(--space-xs)}
.facade .hr{grid-column:1;grid-row:calc(var(--h) + 2);display:grid;align-content:center;text-align:left;padding:0 var(--space-2xs) 0 0}.facade .dy{grid-row:1;grid-column:calc(var(--d) + 2);text-align:center;padding:0 0 var(--space-2xs)}
.win{grid-column:calc(var(--d) + 2);grid-row:calc(var(--h) + 2)}
.win:not(:disabled):not([aria-pressed="true"]){box-shadow:inset 6px 6px 0 var(--color-deep)}.win[data-c="b"]:not(:disabled):not([aria-pressed="true"]){box-shadow:inset 6px 6px 0 var(--color-blue)}.win[data-c="r"]:not(:disabled):not([aria-pressed="true"]){box-shadow:inset 6px 6px 0 var(--color-red)}.win[data-c="g"]:not(:disabled):not([aria-pressed="true"]){box-shadow:inset 6px 6px 0 var(--color-green)}
.hero__text .btn{width:100%}.proof__in,.panel,.tr__in,.doc__in{grid-template-columns:minmax(0,1fr)}
.panel .ph{height:auto;aspect-ratio:4/3}.tr .ph{min-height:0;aspect-ratio:4/3}.tr:nth-of-type(odd) .ph{order:0}.tr__in{padding-inline:0}
.tabs{width:100%;display:grid}.tabs button{border-right:0;border-bottom:2px solid var(--color-ink);text-align:left}.tabs button:last-child{border-bottom:0}
.ph--stick{position:relative;top:0;order:-1;aspect-ratio:4/3}.ph--city{aspect-ratio:16/10}.slot{aspect-ratio:4/3}
.steps li{grid-template-columns:60px minmax(0,1fr)}.foot__in{grid-template-columns:minmax(0,1fr)}
}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01ms!important;animation-duration:.01ms!important}}
`)

writeFileSync(new URL('site.js', OUT), `document.documentElement.classList.add('js');
(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const menu = $('.menu'), links = $('#links');
  menu.addEventListener('click', () => { const o = links.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && links.classList.contains('open')) { menu.click(); menu.focus(); } });

  // Reasons to visit
  const tabs = $$('[role=tab]');
  const pick = (t, f) => { tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !on; }); if (f) t.focus(); };
  if (tabs.length) { pick(tabs[0]); tabs.forEach((t, i) => { t.addEventListener('click', () => pick(t)); t.addEventListener('keydown', (e) => { const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); pick(tabs[(i + d + tabs.length) % tabs.length], true); } }); }); }

  // The wall: seven days from today by twelve hours, in Chandigarh time
  const wall = $('[data-facade]'); if (!wall) return;
  const ist = new Date(Date.now() + 330 * 6e4), nowH = ist.getUTCHours();
  const days = Array.from({ length: 7 }, (_, d) => new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate() + d)));
  const f = (d, o) => d.toLocaleDateString('en-IN', { timeZone: 'UTC', ...o });
  const hr = (h) => (h % 12 || 12) + (h < 12 ? ' am' : ' pm');
  const tint = { 3: 'b', 10: 'r', 17: 'g', 20: 'b', 26: 'r', 32: 'b', 40: 'g', 45: 'r', 51: 'b', 58: 'g', 64: 'b', 69: 'r', 75: 'g', 81: 'b' };
  const q = new URLSearchParams(location.search), iso = (d) => d.toISOString().slice(0, 10);
  let html = '';
  for (let h = 0; h < 12; h++) html += '<span class="hr" style="--h:' + h + '" aria-hidden="true">' + hr(h + 9) + '</span>';
  days.forEach((d, n) => {
    html += '<span class="dy" style="--d:' + n + '" aria-hidden="true">' + f(d, { weekday: 'short' }) + '<small>' + d.getUTCDate() + '</small></span>';
    for (let h = 0; h < 12; h++) { const past = n === 0 && h + 9 <= nowH, c = tint[n * 12 + h];
      html += '<button type="button" class="win" tabindex="-1" aria-pressed="false" style="--d:' + n + ';--h:' + h + '" data-d="' + n + '" data-h="' + h + '"' + (c && !past ? ' data-c="' + c + '"' : '') + (past ? ' disabled' : '') + ' aria-label="' + f(d, { weekday: 'long', day: 'numeric', month: 'long' }) + ', ' + hr(h + 9) + '"></button>'; }
  });
  wall.innerHTML = html; wall.setAttribute('role', 'group'); wall.setAttribute('aria-label', 'Choose a day and time. Use the arrow keys to move.');
  const at = (d, h) => $('.win[data-d="' + d + '"][data-h="' + h + '"]', wall);
  let day = null, hour = null; const form = $('[data-book]'), ask = $('[data-ask]');
  const when = () => f(days[day], { weekday: 'long', day: 'numeric', month: 'long' }) + ', ' + hr(hour + 9);
  const message = () => 'Hello, I would like to visit on ' + when() + '.\\nName: ' + (form.nm.value.trim() || '(your name)') + '\\nReason: ' + form.why.value + '\\nIs this time free?';
  const draw = () => { if (form) $('[data-msg]').textContent = message(); };
  const choose = (b) => {
    $$('.win', wall).forEach((x) => { x.setAttribute('aria-pressed', x === b); x.tabIndex = x === b ? 0 : -1; });
    day = +b.dataset.d; hour = +b.dataset.h; $('[data-chosen]').textContent = when();
    if (ask) ask.href = 'book.html?d=' + iso(days[day]) + '&h=' + (hour + 9);
    if (form) $('[data-done]').textContent = ''; draw();
  };
  wall.addEventListener('click', (e) => { const b = e.target.closest('.win'); if (b) choose(b); });
  wall.addEventListener('keydown', (e) => {
    const b = e.target.closest('.win'); if (!b) return; const tall = matchMedia('(max-width:48rem)').matches;
    let v = { ArrowRight: [0, 1], ArrowLeft: [0, -1], ArrowDown: [1, 0], ArrowUp: [-1, 0] }[e.key]; if (!v) return; e.preventDefault();
    if (tall) v = [v[1], v[0]]; let d = +b.dataset.d, h = +b.dataset.h, n;
    do { d += v[0]; h += v[1]; n = at(d, h); } while (n && n.disabled);
    if (n) { $$('.win', wall).forEach((x) => { x.tabIndex = -1; }); n.tabIndex = 0; n.focus(); }
  });
  if (form && q.get('why')) { const o = [...form.why.options].find((x) => x.text === q.get('why')); if (o) form.why.value = o.text; }
  const qd = days.findIndex((d) => iso(d) === q.get('d')), wanted = qd > -1 ? at(qd, q.get('h') - 9) : null;
  // Start on the next early evening window
  const start = wanted && !wanted.disabled ? wanted : [at(0, 9), at(1, 9)].find((b) => b && !b.disabled);
  choose(start);
  if (form) {
    form.addEventListener('input', () => { form.nm.removeAttribute('aria-invalid'); $('#nm-h').textContent = ''; $('[data-done]').textContent = ''; draw(); });
    form.addEventListener('submit', (e) => { e.preventDefault();
      if (!form.nm.value.trim()) { form.nm.setAttribute('aria-invalid', 'true'); $('#nm-h').textContent = 'Write your name so the clinic knows who is coming.'; form.nm.focus(); return; }
      $('[data-done]').textContent = 'This is a sample, so nothing was sent. On the finished website this opens WhatsApp with your message to the clinic.'; });
  }
})();
`)
console.log('built')
