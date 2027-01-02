(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)]
  // rate = example price in AED for one square metre, middle finish
  const ROOMS = {
    living: { name: 'Living room', rate: 1500, share: .32, alt: 'Living room with a walnut slat wall, blue sofa, leather chair and pale rug', line: 'A walnut wall gives the sofa a home.', mats: [['Walnut slats', '#7b4a31'], ['Blue wool', '#1f4a66'], ['Oak herringbone floor', '#c8a88e'], ['Tan leather', '#5b3424']] },
    kitchen: { name: 'Kitchen', rate: 3600, share: .16, alt: 'Kitchen with a white stone island, walnut fronts and three stools', line: 'Stone where you work, wood where you sit.', mats: [['White veined stone', '#e9e7e3'], ['Walnut fronts', '#9a5f42'], ['Petrol blue lacquer', '#24485d'], ['Brushed brass', '#c09a55']] },
    dining: { name: 'Dining', rate: 1300, share: .14, alt: 'Round dining table with four wood and leather chairs under a globe lamp', line: 'A round table, so nobody sits at the end.', mats: [['Pale veined stone', '#e4dccb'], ['Walnut frames', '#6e4029'], ['Black leather', '#24262a'], ['Opal glass', '#f7efe2']] },
    bedroom: { name: 'Bedroom', rate: 1600, share: .26, alt: 'Bedroom with a dark slat wall, white bed and blue throw', line: 'Dark behind you, daylight in front.', mats: [['Walnut slats', '#7b4a31'], ['Washed linen', '#e6e1d8'], ['Blue wool throw', '#1f4a66'], ['Sheer curtains', '#f1eeea']] },
    bath: { name: 'Bathroom', rate: 4200, share: .12, alt: 'Bathroom with a floating walnut vanity, two round mirrors and pale stone', line: 'The vanity floats, so the floor looks larger.', mats: [['Pale limestone', '#ddd2bf'], ['Walnut vanity', '#9a5f42'], ['Brass shower', '#c09a55'], ['Clear glass', '#c9dbe0']] },
  }
  const aed = n => 'AED ' + (Math.round(n / 1000) * 1000).toLocaleString('en-US')
  const img = (id, extra = '') => `<img src="img/${id}.webp" width="1800" height="1200" alt="${ROOMS[id].alt}" ${extra}>`

  const view = $('[data-view]')
  function show(id) {
    const r = ROOMS[id]; $$('[data-room]').forEach(b => b.setAttribute('aria-pressed', b.dataset.room === id))
    view.innerHTML = `${img(id)}<figcaption><p><b>${r.name}.</b> ${r.line}</p><p>From AED ${(r.rate * .75).toLocaleString('en-US')} per m²</p></figcaption>`
  }
  if (view) { show('living'); $('[data-plan]').addEventListener('click', e => { const b = e.target.closest('[data-room]'); if (b) show(b.dataset.room) }); addEventListener('load', () => Object.keys(ROOMS).forEach(i => { new Image().src = `img/${i}.webp` })) }

  const list = $('[data-rooms]')
  if (list) list.outerHTML = `<div class="wrap">${Object.entries(ROOMS).map(([id, r], n) => `<article class="rm">${img(id, n ? 'loading="lazy"' : '')}<div><h2>${r.name}</h2><p>${r.line}</p><ul>${r.mats.map(([t, c]) => `<li><i style="background:${c}"></i>${t}</li>`).join('')}</ul></div></article>`).join('')}</div>`

  $('[data-compare]')?.addEventListener('input', e => e.target.parentElement.style.setProperty('--x', e.target.value + '%'))

  // Guided planner: fixed questions, fixed rules
  const log = $('[data-log]')
  if (log) {
    const Q = [
      { k: 'home', q: 'Hello. What are we working on?', o: [['apartment', 'An apartment'], ['villa', 'A villa'], ['townhouse', 'A townhouse']] },
      { k: 'rooms', q: 'Which rooms? Tap them here or on the plan, then press Done.', multi: 1 },
      { k: 'size', q: 'Roughly how big is the whole home?', o: [[80, 'About 80 m²'], [130, 'About 130 m²'], [220, 'About 220 m²'], [400, '400 m² or more']] },
      { k: 'finish', q: 'How special should the finish be?', o: [[.75, 'Simple and hard-wearing'], [1, 'Natural wood and stone'], [1.5, 'Made to measure throughout']] },
      { k: 'start', q: 'When would you like to start?', o: [['now', 'As soon as possible'], ['3m', 'In about three months'], ['later', 'I am only looking']] },
    ]
    let a = { rooms: [] }, step = 0
    const label = q => q.multi ? a.rooms.map(r => ROOMS[r].name).join(', ') : q.o.find(o => o[0] === a[q.k])?.[1]
    const calc = () => { const s = a.size || 130, f = a.finish || 1, mid = a.rooms.reduce((t, r) => t + ROOMS[r].rate * ROOMS[r].share * s * f, 0), area = a.rooms.reduce((t, r) => t + ROOMS[r].share * s, 0); return { lo: mid * .85, hi: mid * 1.2, area: Math.round(area), wk: Math.max(5, Math.round(4 + a.rooms.length * .9 + area / 50 + (f > 1 ? 2 : 0))) } }
    const brief = () => { const c = calc(); return `Home: ${label(Q[0])}\nRooms: ${label(Q[1])}\nSize of the home: ${label(Q[2])} (about ${c.area} m² of work)\nFinish: ${label(Q[3])}\nStart: ${label(Q[4])}\nPrice range: ${aed(c.lo)} to ${aed(c.hi)}\nTime: about ${c.wk} weeks` }
    function draw(focus) {
      let h = ''
      Q.forEach((q, i) => {
        if (i > step) return
        h += `<p class="q">${q.q}</p>`
        if (i < step) h += `<div class="a"><button data-edit="${i}" aria-label="Change answer: ${label(q)}">Change</button><b>${label(q)}</b></div>`
        else if (q.multi) h += `<div class="ch" role="group" aria-label="Rooms">${Object.entries(ROOMS).map(([id, r]) => `<button data-pick="${id}" aria-pressed="${a.rooms.includes(id)}">${r.name}</button>`).join('')}<button class="done" data-next ${a.rooms.length ? '' : 'disabled'}>Done</button></div>`
        else h += `<div class="ch" role="group" aria-label="${q.q}">${q.o.map((o, n) => `<button data-opt="${n}">${o[1]}</button>`).join('')}</div>`
      })
      if (step === Q.length) h += `<div class="brief" tabindex="-1"><h2>Your brief</h2><pre>${brief()}</pre><button class="btn" data-copy>Copy the brief</button><button class="btn" data-again>Start again</button><p role="status" data-cs></p></div>`
      log.innerHTML = h
      $$('[data-room]').forEach(b => b.setAttribute('aria-pressed', a.rooms.includes(b.dataset.room)))
      const c = calc(); $('[data-est]').innerHTML = a.rooms.length ? `<p>${a.rooms.length === 1 ? '1 room' : a.rooms.length + ' rooms'}, about ${c.area} m²</p><p class="n">${aed(c.lo)} to ${aed(c.hi)}</p><p>About ${c.wk} weeks${step < 4 ? '. This gets closer as you answer.' : ''}</p>` : '<p>Pick a room and the price range starts here.</p>'
      if (focus) (step === Q.length ? $('.brief') : $('.ch button', log))?.focus({ preventScroll: matchMedia('(min-width:901px)').matches && step < Q.length })
    }
    const pick = id => { a.rooms = a.rooms.includes(id) ? a.rooms.filter(r => r !== id) : Object.keys(ROOMS).filter(r => r === id || a.rooms.includes(r)) }
    log.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset
      if (d.opt) { a[Q[step].k] = Q[step].o[+d.opt][0]; step++; while (step < Q.length && !Q[step].multi && a[Q[step].k] !== undefined) step++; if (step < Q.length && Q[step].multi && a.rooms.length) { step++; while (step < Q.length && a[Q[step].k] !== undefined) step++ } draw(1) }
      else if (d.pick) { pick(d.pick); draw(); $(`[data-pick="${d.pick}"]`).focus() }
      else if ('next' in d) { step++; while (step < Q.length && a[Q[step].k] !== undefined) step++; draw(1) }
      else if (d.edit) { step = +d.edit; if (!Q[step].multi) delete a[Q[step].k]; draw(1) }
      else if ('again' in d) { a = { rooms: [] }; step = 0; draw(1) }
      else if ('copy' in d) (navigator.clipboard ? navigator.clipboard.writeText(brief()) : Promise.reject()).then(() => { $('[data-cs]').textContent = 'Copied.' }, () => { $('[data-cs]').textContent = 'Copying is blocked here. Please select the text above.' })
    })
    $('[data-plan]').addEventListener('click', e => { const b = e.target.closest('[data-room]'); if (!b) return; if (a.rooms.length === 1 && a.rooms[0] === b.dataset.room && step > 1) return; pick(b.dataset.room); draw() })
    draw()
  }

  $('[data-form]')?.addEventListener('submit', e => { e.preventDefault(); const f = e.target, bad = [...f.elements].find(x => x.willValidate && !x.checkValidity()); $('.err', f).textContent = bad ? `Please fill in ${{ name: 'your name', reach: 'a phone number or email', msg: 'what you would like to change' }[bad.name]}.` : 'All good. On a real site this would now be sent.'; bad?.focus() })
  $('.burger').addEventListener('click', e => { const o = $('#nav').classList.toggle('open'); e.target.setAttribute('aria-expanded', o) })
})()
