// Writes the Noon & Sill interior studio pages. Header, footer, plan and scripts live here once.
// Styles: noon-and-sill/site.css, rooms and behaviour: noon-and-sill/site.js
// Usage: node scripts/build-noon-and-sill.mjs
import { writeFileSync } from 'node:fs'
const OUT = new URL('../public/demos/noon-and-sill/', import.meta.url)
const NAV = [['rooms.html', 'Rooms'], ['process.html', 'How we work'], ['planner.html', 'Plan my home'], ['contact.html', 'Contact']]

// One apartment, drawn once: 1000 x 700 units. Buttons sit on top of this drawing.
const PLAN = `<div class="plan" data-plan><svg viewBox="-12 -12 1024 724" aria-hidden="true"><g class="furn">
<path d="M90 40h230v62H90zM90 40v-0M205 40v62M70 34h270M150 150h110v66H150z"/><circle cx="352" cy="182" r="30"/><path d="M50 128h320v150H50z"/>
<circle cx="550" cy="170" r="58"/><path d="M488 90l34-20 14 24-34 20zM578 70l34 20-14 24-34-20zM488 250l34 20 14-24-34-20zM578 270l34-20-14-24-34 20z"/>
<path d="M700 0v52h300M960 0v200M760 130h170v62H760zM890 8h46v34h-46z"/><circle cx="790" cy="222" r="13"/><circle cx="845" cy="222" r="13"/><circle cx="900" cy="222" r="13"/>
<path d="M130 480h200v208H130zM130 560h200M145 640h78v36h-78zM237 640h78v36h-78zM84 640h36v44H84zM340 640h36v44h-36z"/>
<path d="M492 340h210v46H492z"/><ellipse cx="545" cy="363" rx="28" ry="15"/><ellipse cx="645" cy="363" rx="28" ry="15"/><path d="M620 540h90v150h-90zM620 540l90 150M710 540l-90 150M490 610h44v66h-44z"/>
<path d="M940 420v180h50V420z"/></g>
<g class="wall"><path d="M100 0H0v110M0 250v80h330M400 330h60v60M460 460v240H0V560M0 450V330M300 0h700v330H870M790 330H720v90M720 500v200H460M720 700h130M930 700h70V330M680 0v40M680 210v120h-20M560 330h-60M420 330v-60M420 90V0"/></g>
<g class="glass"><path d="M100 0h200M0 110v140M0 450v110"/></g><g class="door"><path d="M850 700v-80a80 80 0 0 1 80 80M720 420h80a80 80 0 0 1-80 80M460 390h-70a70 70 0 0 0 70 70"/></g></svg>
${[['living', 'Living room', 0, 0, 42, 47.1], ['dining', 'Dining', 42, 0, 26, 47.1], ['kitchen', 'Kitchen', 68, 0, 32, 47.1], ['bedroom', 'Bedroom', 0, 47.1, 46, 52.9], ['bath', 'Bathroom', 46, 47.1, 26, 52.9]].map(([id, t, x, y, w, h]) => `<button type="button" data-room="${id}" aria-pressed="false" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><span>${t}</span></button>`).join('')}</div>`

const page = (file, title, desc, main) => writeFileSync(new URL(file, OUT), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>${title}</title>
<meta name="description" content="${desc} Sample website for a studio that does not exist.">
<meta name="theme-color" content="#16384c">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Cpath fill='%2316384c' d='M0 0h32v32H0z'/%3E%3Ccircle cx='16' cy='14' r='7' fill='%23f0b02c'/%3E%3Cpath fill='%23fff' d='M5 23h22v3H5z'/%3E%3C/svg%3E">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="site.css">
<!-- data-handbuilt: written by scripts/build-noon-and-sill.mjs; scripts/build-demos.mjs leaves it alone -->
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<p class="ribbon">Sample website. Noon &amp; Sill is not a real studio.</p>
<header class="top"><div class="wrap"><a class="logo" href="index.html" aria-label="Noon and Sill home"><svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="13" r="8" fill="#f0b02c"/><path fill="currentColor" d="M3 24h26v3H3z"/></svg>Noon &amp; Sill</a>
<button class="burger" aria-expanded="false" aria-controls="nav">Menu</button>
<nav id="nav" aria-label="Main">${NAV.map(([h, t]) => `<a href="${h}"${h === file ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></div></header>
<main id="main">${main}</main>
<footer><div class="wrap foot"><div><p class="big">Interiors and fit-out for homes in Dubai.</p><p><a href="planner.html">Plan my home</a></p></div><p class="made">Concept demo by <a href="https://rohidbaig18.github.io/">Rohid Baig</a>. Noon &amp; Sill is not a real studio, and the prices and timings are examples. The rooms are 3D renders made for this demo, with some free furniture models from Poly Haven (CC0).</p></div></footer>
<script src="site.js"></script>
</body>
</html>
`)

page('index.html', 'Noon & Sill | Interior design and fit-out in Dubai', 'Interior design and fit-out for Dubai homes.', `
<section class="hero wrap"><div class="hh"><h1>Tap a room to see how we would finish it.</h1><p>We design homes in Dubai and build what we design, with one team from the first sketch to the last handle.</p></div>
<div class="duo">${PLAN}<figure class="view" data-view aria-live="polite"></figure></div></section>
<section class="ba"><div class="wrap bah"><h2>The same wall, eleven weeks apart</h2><p>Drag the line. The window, the light and the camera have not moved.</p></div>
<div class="slider" style="--x:50%"><img src="img/living.webp" alt="Finished living room with walnut wall, blue sofa and leather chair" width="1800" height="1200" loading="lazy"><img class="b" src="img/before.webp" alt="The same room as a bare concrete shell" width="1800" height="1200" loading="lazy"><i aria-hidden="true"></i><label class="sr" for="cmp">Show more of the bare or the finished room</label><input id="cmp" type="range" min="0" max="100" value="50" data-compare><span class="t1">Week 0</span><span class="t2">Week 11</span></div></section>
<section class="wrap own"><h2>What one team changes</h2><div class="three"><div><h3>One price</h3><p>Design, joinery, stone, electrical work and painting sit in one contract, so there is no gap for costs to hide in.</p></div><div><h3>One diary</h3><p>The people who draw your kitchen book the people who fit it. You get a dated plan before work starts.</p></div><div><h3>One phone number</h3><p>Your project lead answers it, from the first visit until a year after you move in.</p></div></div></section>
<section class="go"><div class="wrap"><div><h2>Find out what your home might cost</h2><p>Five questions give you a price range, a timeline and a written brief to keep.</p></div><a class="btn" href="planner.html">Plan my home</a></div></section>`)

page('rooms.html', 'Rooms | Noon & Sill', 'Five rooms and the materials in them.', `<section class="wrap ph"><h1>Five rooms from one apartment</h1><p>Every material is named, so you know what to ask for.</p></section><div data-rooms></div>`)

const PH = [['Brief', 0, 1, 'We visit, measure and agree what matters most.'], ['Design', 1, 3, 'Drawings, samples and 3D views, until you can picture it.'], ['Approvals', 3, 2, 'We prepare the papers your building management asks for.'], ['Build', 5, 5.5, 'Services first, then joinery, stone and paint.'], ['Handover', 10.5, .5, 'We walk through together and fix what you spot.']]
page('process.html', 'How we work | Noon & Sill', 'Eleven weeks, from first visit to handover.', `<section class="wrap ph"><h1>Eleven weeks for a two bedroom apartment</h1><p>This is an example schedule. Yours comes with dates, not week numbers.</p></section>
<section class="wrap"><ol class="gantt">${PH.map(([t, s, l, d]) => `<li><div class="gt"><h2>${t}</h2><p>${d}</p></div><div class="gb"><i style="left:${s / 11 * 100}%;width:${l / 11 * 100}%"></i><b style="left:${s / 11 * 100}%">${l < 1 ? '3 days' : l === 5.5 ? '5 to 6 weeks' : l === 1 ? '1 week' : l + ' weeks'}</b></div></li>`).join('')}</ol></section>
<section class="wrap faq"><h2>Before you ask</h2><details><summary>Can we live there while you work?</summary><p>For one room, usually yes. For a whole apartment we suggest moving out during the build weeks.</p></details><details><summary>Can we keep some of our furniture?</summary><p>Please do. Tell us which pieces, and we design around them.</p></details><details><summary>What if we change our mind?</summary><p>Changes are free until the drawings are signed. After that we price each one before doing it.</p></details></section>`)

page('planner.html', 'Plan my home | Noon & Sill', 'Five questions to a price range and a written brief.', `<section class="wrap planner"><div class="chat"><h1>Plan my home</h1><p class="rule">This guide follows fixed rules and example prices. It is not a quote.</p><div class="log" data-log aria-live="polite"></div></div>
<aside class="side">${PLAN}<div class="est" data-est></div></aside></section>`)

page('contact.html', 'Contact | Noon & Sill', 'Arrange a visit.', `<section class="wrap contact"><div><h1>Ask us to visit</h1><p>We look at the light first, so tell us when the sun reaches your main room if you know.</p><img src="img/bath.webp" width="1800" height="1200" alt="Bathroom with walnut vanity, two round mirrors and pale stone"></div>
<form data-form novalidate><label>Name<input name="name" autocomplete="name" required></label><label>Phone or email<input name="reach" required></label><label>Area of Dubai<input name="area"></label><label>What would you like to change?<textarea name="msg" rows="6" required></textarea></label><p class="err" role="alert"></p><button class="btn">Check my request</button><p class="small">This is a sample site, so the form checks your answers but does not send them.</p></form></section>`)
console.log('Noon & Sill: 5 pages written')
