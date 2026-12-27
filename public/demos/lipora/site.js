(() => {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], root = document.documentElement
  const P = [
    { id: 'milk', name: 'Cleansing milk', size: '200 ml', eur: 19, step: 1, when: ['morning', 'evening'], skin: ['dry', 'oily', 'sensitive', 'normal'], line: 'Lifts off the day without the tight feeling.', use: 'Massage onto dry skin for a minute, then rinse with warm water.', inc: 'Linden blossom water, oat extract, sunflower oil, glycerin.', at: [21, 19] },
    { id: 'toner', name: 'Blossom toner', size: '150 ml', eur: 17, step: 2, when: ['morning', 'evening'], skin: ['oily', 'sensitive', 'normal'], line: 'Cool linden water that freshens after washing.', use: 'Pour a little into your palms and press onto clean skin.', inc: 'Linden blossom water, aloe juice, glycerin.', at: [52.5, 33] },
    { id: 'serum', name: 'Night serum', size: '30 ml', eur: 34, step: 3, when: ['evening'], skin: ['dry', 'oily', 'sensitive', 'normal'], line: 'Five drops of light oil before bed.', use: 'Warm five drops between your fingers and press onto your face and neck.', inc: 'Apricot kernel oil, squalane from olives, vitamin E.', at: [63, 49] },
    { id: 'day', name: 'Day cream', size: '50 ml', eur: 28, step: 4, when: ['morning'], skin: ['dry', 'oily', 'sensitive', 'normal'], line: 'Light, quick to sink in and calm under make-up.', use: 'Smooth a pea-sized amount over your face. Add sunscreen on top when you go outside.', inc: 'Linden blossom water, oat extract, shea butter.', at: [34, 66] },
    { id: 'balm', name: 'Honey balm', size: '40 ml', eur: 15, step: 5, when: ['evening'], skin: ['dry', 'sensitive'], line: 'A rich balm for lips, elbows and cold days.', use: 'Melt a little on your fingertip and pat onto dry places.', inc: 'Beeswax, honey, apricot kernel oil.', at: [83, 70] },
    { id: 'hand', name: 'Hand cream', size: '75 ml', eur: 12, step: 6, when: ['morning', 'evening'], skin: ['dry', 'oily', 'sensitive', 'normal'], line: 'Sinks in before you pick up your phone.', use: 'Use after washing your hands, as often as you like.', inc: 'Apricot kernel oil, shea butter, glycerin.', at: [77.5, 47.5] },
  ]
  const by = id => P.find(p => p.id === id)
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('lipora-' + k)) ?? d } catch { return d } }, set(k, v) { try { localStorage.setItem('lipora-' + k, JSON.stringify(v)) } catch {} } }
  // Example exchange rates, fixed for the demo
  const CUR = { EUR: [1, 'en-IE'], CZK: [25, 'cs-CZ'], USD: [1.1, 'en-US'] }
  let cur = CUR[store.get('cur')] ? store.get('cur') : 'EUR'
  const money = e => new Intl.NumberFormat(CUR[cur][1], { style: 'currency', currency: cur, maximumFractionDigits: cur === 'CZK' ? 0 : 2 }).format(e * CUR[cur][0])
  let bag = Object.fromEntries(Object.entries(store.get('bag', {}) || {}).filter(([k, v]) => by(k) && Number.isInteger(v) && v > 0 && v < 100))
  const mode = () => root.dataset.mode
  const pic = (p, a = '') => `<img src="img/${p.id}.webp" width="900" height="1100" alt="${a}" loading="lazy">`
  const link = p => `product.html?p=${p.id}`
  const card = p => `<article class="pc"><a class="pic" href="${link(p)}" tabindex="-1" aria-hidden="true">${pic(p)}</a><h3><a href="${link(p)}">${p.name}</a></h3><p>${p.line}</p><div class="row"><span>${money(p.eur)}, ${p.size}</span><button class="add" data-add="${p.id}" aria-label="Add ${p.name} to bag">Add</button></div></article>`

  let tt; const toast = t => { const e = $('.toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 2400) }
  const add = (ids, n = 1) => { ids.forEach(i => { bag[i] = Math.min(99, (bag[i] || 0) + n) }); save(); toast(ids.length > 1 ? `${ids.length} products added to your bag` : `${by(ids[0]).name} added to your bag`) }
  const save = () => { store.set('bag', bag); drawBag() }
  const SET = ['milk', 'day', 'serum']

  function drawBag() {
    const L = Object.entries(bag), n = L.reduce((a, [, q]) => a + q, 0); $('[data-bag-count]').textContent = n
    const sub = L.reduce((a, [i, q]) => a + by(i).eur * q, 0), sets = Math.min(...SET.map(i => bag[i] || 0)), off = sets * SET.reduce((a, i) => a + by(i).eur, 0) * .1, tot = sub - off, left = 50 - tot
    $('[data-bag]').innerHTML = n ? `<p>${left > 0 ? `${money(left)} more for free delivery` : 'Delivery is free'}</p><div class="bar"><i style="width:${Math.min(100, tot * 2)}%"></i></div>${L.map(([i, q]) => { const p = by(i); return `<div class="line">${pic(p)}<div><p><b>${p.name}</b></p><p>${money(p.eur * q)}</p><button class="rm" data-rm="${i}" aria-label="Remove ${p.name}">Remove</button></div>${qty(q, `data-q="${i}"`, p.name)}</div>` }).join('')}${off ? `<div class="sum"><span>Set of three, 10% off</span><span>−${money(off)}</span></div>` : ''}<div class="sum"><span>Total</span><span>${money(tot)}</span></div><button class="btn" data-checkout>Go to checkout</button><p class="note" data-co role="status"></p>` : `<p>Your bag is empty.</p><a class="btn" href="shop.html">See the products</a>`
  }
  const qty = (n, attr, name) => `<span class="qty" ${attr}><button type="button" data-d="-1" aria-label="One less ${name}">−</button><b>${n}</b><button type="button" data-d="1" aria-label="One more ${name}">+</button></span>`

  const spots = () => { const e = $('[data-spots]'); if (e) e.innerHTML = P.map(p => `<a class="spot${p.at[0] > 70 ? " r" : p.at[0] < 30 ? " l" : ""}" href="${link(p)}" style="left:${p.at[0]}%;top:${p.at[1]}%"><span>${p.name}, ${money(p.eur)}</span></a>`).join('') }
  const STEPS = { morning: [['milk', 1], ['toner', 1], ['day', 2]], evening: [['milk', 2], ['toner', 1], ['serum', 2], ['balm', 1]] }
  function steps() {
    const e = $('[data-steps]'); if (!e) return; const S = STEPS[mode()]
    $('[data-steps-total]').textContent = `About ${S.reduce((a, s) => a + s[1], 0)} minutes`
    e.innerHTML = S.map(([i, m], n) => { const p = by(i); return `<li><b>${n + 1}</b>${pic(p)}<h3><a href="${link(p)}">${p.name}</a></h3><p>${p.use}</p><button class="add" data-add="${i}" aria-label="Add ${p.name} to bag">Add, ${money(p.eur)}</button></li>` }).join('')
  }
  function setPrice() { const e = $('[data-set-price]'); if (!e) return; const s = SET.reduce((a, i) => a + by(i).eur, 0); e.innerHTML = `${money(s * .9)} <s aria-label="instead of ${money(s)}">${money(s)}</s>` }
  function shop() {
    const f = $('[data-filters]'); if (!f) return; const d = new FormData(f), k = d.get('skin'), t = d.get('time'), o = d.get('sort')
    const R = P.filter(p => (k === 'any' || p.skin.includes(k)) && (t === 'any' || p.when.includes(t))).sort((a, b) => o === 'low' ? a.eur - b.eur : o === 'high' ? b.eur - a.eur : a.step - b.step)
    $('[data-count]').textContent = `${R.length} products`; $('[data-grid]').innerHTML = R.map(card).join('')
  }
  let pq = 1
  function product() {
    const e = $('[data-product]'); if (!e) return; const p = by(new URLSearchParams(location.search).get('p')) || P[0]; document.title = `${p.name} | Lipora`
    e.innerHTML = `<section class="wrap pd"><div class="big"><img src="img/${p.id}.webp" width="900" height="1100" alt="${p.name}, ${p.size}"></div><div class="info"><p><a href="shop.html">All products</a></p><h1>${p.name}</h1><p class="lead">${p.line}</p><p class="price">${money(p.eur)}</p><p>${p.size}, for ${p.when.join(' and ')}.</p><div class="buy">${qty(pq, 'data-pq', p.name)}<button class="btn" data-add-many="${p.id}">Add to bag</button></div><details open><summary>How to use it</summary><p>${p.use}</p></details><details><summary>What is in it</summary><p>${p.inc}</p></details><details><summary>Who it suits</summary><p>${p.skin.length > 3 ? 'All skin types.' : 'Best for ' + p.skin.join(', ') + ' skin.'} Try a little on your arm first if your skin reacts easily.</p></details></div></section>`
    $('[data-also]').innerHTML = P.filter(x => x !== p).sort((a, b) => Math.abs(a.step - p.step) - Math.abs(b.step - p.step)).slice(0, 3).map(card).join('')
  }
  let answer
  function result() {
    if (!answer) return; const { skin, time, hands } = answer, long = time === 'long'
    const am = ['milk', ...(long && skin !== 'dry' ? ['toner'] : []), 'day'], pm = ['milk', ...(long && skin !== 'dry' ? ['toner'] : []), 'serum', ...(long && ['dry', 'sensitive'].includes(skin) ? ['balm'] : []), ...(hands === 'yes' ? ['hand'] : [])]
    const all = [...new Set([...am, ...pm])], li = a => `<ol>${a.map(i => `<li><a href="${link(by(i))}">${by(i).name}</a></li>`).join('')}</ol>`
    $('[data-result]').innerHTML = `<h2>Your routine</h2><p>${{ dry: 'Skip the toner and keep everything rich.', oily: 'Keep it light, and do not skip the cream.', sensitive: 'Add one new product a week, so you can see how your skin takes it.', normal: 'Your skin is doing well, so keep it simple.' }[skin]}</p><h3>Morning</h3>${li(am)}<h3>Evening</h3>${li(pm)}<button class="btn" data-add-set="${all.join()}">Add all ${all.length}, ${money(all.reduce((a, i) => a + by(i).eur, 0))}</button>`
  }
  const SHIP = { cz: ['1 to 2 working days', 3], eu: ['3 to 5 working days', 6], uk: ['4 to 7 working days', 9], world: ['7 to 14 working days', 14] }
  const ship = () => { const s = $('[data-country]'); if (s) { const [d, c] = SHIP[s.value]; $('[data-ship]').textContent = `${d}. ${money(c)}, or free over ${money(50)}.` } }
  const all = () => { spots(); steps(); setPrice(); shop(); product(); result(); ship(); drawBag() }
  const press = () => $$('[data-mode-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.modeSet === mode()))

  document.addEventListener('click', ev => {
    const c = s => ev.target.closest(s); let b
    if (b = c('[data-mode-set]')) { root.dataset.mode = b.dataset.modeSet; try { localStorage.setItem('lipora-mode', b.dataset.modeSet) } catch {} press(); steps() }
    else if (b = c('[data-add]')) add([b.dataset.add])
    else if (b = c('[data-add-set]')) add(b.dataset.addSet.split(','))
    else if (b = c('[data-add-many]')) add([b.dataset.addMany], pq)
    else if (c('[data-bag-open]')) $('#bag').showModal()
    else if (c('[data-close]') || ev.target.id === 'bag') $('#bag').close()
    else if (b = c('[data-rm]')) { delete bag[b.dataset.rm]; save(); $('[data-close]').focus() }
    else if (c('[data-checkout]')) $('[data-co]').textContent = 'This is a sample shop, so checkout stops here. A real one would open card payment.'
    else if (c('.burger')) { const o = $('#nav').classList.toggle('open'); $('.burger').setAttribute('aria-expanded', o) }
    else if (b = c('[data-d]')) {
      const d = +b.dataset.d, q = b.closest('.qty')
      if (q.dataset.q) { const i = q.dataset.q; bag[i] = Math.min(99, bag[i] + d); if (bag[i] < 1) delete bag[i]; save(); ($(`[data-q="${i}"] [data-d="${d}"]`) || $('[data-close]')).focus() }
      else { pq = Math.max(1, Math.min(20, pq + d)); $('b', q).textContent = pq }
    }
  })
  document.addEventListener('change', ev => { if (ev.target.matches('[data-currency]')) { cur = ev.target.value; store.set('cur', cur); all() } else if (ev.target.closest('[data-filters]')) shop(); else if (ev.target.matches('[data-country]')) ship() })
  $('[data-quiz]')?.addEventListener('submit', ev => { ev.preventDefault(); answer = Object.fromEntries(new FormData(ev.target)); result(); $('[data-result]').focus() })
  $('[data-contact]')?.addEventListener('submit', ev => { ev.preventDefault(); const f = ev.target, e = $('.err', f), bad = [...f.elements].find(x => x.willValidate && !x.checkValidity()); e.textContent = bad ? (bad.name === 'email' && bad.value ? 'Please check the email address.' : `Please fill in your ${bad.name === 'msg' ? 'message' : bad.name}.`) : 'All good. On a real site this would now be sent.'; bad?.focus() })
  $('[data-currency]').value = cur; press(); all()
})()
