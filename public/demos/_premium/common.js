/* Shared behaviour for the hand-built demo sites. Everything is driven by
   data attributes so each page's HTML stays readable:

   data-reveal            fade/slide in on scroll (style="--d:2" staggers)
   data-count="120"       counts up when visible (data-suffix="+")
   .nav-toggle            opens the mobile menu (toggles body.nav-open)
   form[data-demo]        never pretends to send: shows an honest note
   data-add='{"id","name","price"}'   adds to the cart drawer
   data-cart-open         opens the cart; [data-cart-count] shows the count
   data-booking           table-booking widget (data-windows="12:00-15:30,19:00-23:00", optional data-weekend-windows)
   data-lightbox          children with data-art + data-caption open full screen
   data-open-now          "Open now / Closed" pill (data-open="12:00" data-close="23:00")
   data-countdown         time left until midnight
   data-carousel="id"     scroll-snap row; buttons data-car-prev/next="id"
   data-dish='{...}'      opens the dish modal
*/
(function () {
  const $ = (s, r = document) => r.querySelector(s)
  const $$ = (s, r = document) => [...r.querySelectorAll(s)]
  const fmt = (n) => '₹' + Math.round(n).toLocaleString('en-IN')
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])
  const DEMO_MSG = 'This is a concept demo for a fictional business, so nothing was sent or booked. On a live site this would go straight to the restaurant.'
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)) } catch { return null } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)) } catch { /* storage unavailable */ } },
  }

  /* real photos: window.PHOTOS (photos.js) holds every site's picks; data-photo="slot:i" paints one */
  const SITE = document.body.dataset.site
  const P = (window.PHOTOS || {})[SITE] || {}
  function photo(spec, eager) {
    const [k, i = 0] = String(spec).split(':')
    const p = (P[k] || [])[+i]
    if (!p) return ''
    return `<img class="photo" src="${esc(p.src)}" alt="${esc(p.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
  }
  $$('[data-photo]').forEach((el) => { el.innerHTML = photo(el.dataset.photo, 'eager' in el.dataset) + el.innerHTML })

  /* ribbon */
  const rib = document.createElement('div')
  rib.className = 'd-ribbon'
  rib.innerHTML = '<span class="l">Concept demo website for a fictional business, designed &amp; developed by Rohid Baig.</span><span class="s">Concept demo by Rohid Baig</span><a href="../../index.html#projects" target="_top">Back to portfolio</a>'
  document.body.prepend(rib)

  /* toast */
  const toastEl = document.createElement('div')
  toastEl.className = 'd-toast'
  toastEl.setAttribute('role', 'status')
  document.body.append(toastEl)
  let tt
  function toast(msg) {
    toastEl.textContent = msg
    toastEl.classList.add('on')
    clearTimeout(tt)
    tt = setTimeout(() => toastEl.classList.remove('on'), 2600)
  }

  /* reveal + counters */
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return
    e.target.classList.add('in')
    if (e.target.dataset.count) countUp(e.target)
    io.unobserve(e.target)
  }), { rootMargin: '0px 0px -8% 0px' })
  $$('[data-reveal],[data-count]').forEach((el) => io.observe(el))
  function countUp(el) {
    const end = +el.dataset.count, suf = el.dataset.suffix || '', dec = (el.dataset.count.split('.')[1] || '').length
    const t0 = performance.now(), dur = 1400
    const step = (t) => {
      const p = Math.min(1, (t - t0) / dur), v = end * (1 - Math.pow(1 - p, 3))
      el.textContent = v.toFixed(dec) + suf
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }

  /* nav */
  $$('.nav-toggle').forEach((b) => b.addEventListener('click', () => {
    const open = document.body.classList.toggle('nav-open')
    b.setAttribute('aria-expanded', open)
  }))
  $$('nav a[href^="#"]').forEach((a) => a.addEventListener('click', () => document.body.classList.remove('nav-open')))

  /* demo forms */
  $$('form[data-demo]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault()
    let n = $('.form-note', f)
    if (!n) { n = document.createElement('p'); n.className = 'form-note'; n.setAttribute('role', 'status'); f.append(n) }
    n.textContent = DEMO_MSG
    n.hidden = false
  }))

  /* open now */
  $$('[data-open-now]').forEach((el) => {
    const toMin = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m }
    const o = toMin(el.dataset.open), c = toMin(el.dataset.close)
    const update = () => {
      const d = new Date(), now = d.getHours() * 60 + d.getMinutes()
      const open = now >= o && now < c
      el.classList.toggle('is-open', open)
      el.innerHTML = `<i></i>${open ? `Open now · until ${el.dataset.closeLabel || el.dataset.close}` : `Closed · opens ${el.dataset.openLabel || el.dataset.open}`}`
    }
    update()
    setInterval(update, 60000)
  })

  /* countdown to midnight */
  $$('[data-countdown]').forEach((el) => {
    const tick = () => {
      const now = new Date(), end = new Date(now); end.setHours(24, 0, 0, 0)
      let s = Math.max(0, Math.floor((end - now) / 1000))
      const h = String(Math.floor(s / 3600)).padStart(2, '0'); s %= 3600
      const m = String(Math.floor(s / 60)).padStart(2, '0'), ss = String(s % 60).padStart(2, '0')
      el.innerHTML = `<span>${h}</span>:<span>${m}</span>:<span>${ss}</span>`
    }
    tick()
    setInterval(tick, 1000)
  })

  /* carousels */
  $$('[data-car-prev],[data-car-next]').forEach((b) => b.addEventListener('click', () => {
    const car = $(`[data-carousel="${b.dataset.carPrev || b.dataset.carNext}"]`)
    const card = car.firstElementChild
    const w = card ? card.getBoundingClientRect().width + 22 : 300
    car.scrollBy({ left: b.dataset.carPrev ? -w : w, behavior: 'smooth' })
  }))

  /* ── cart ─────────────────────────────────────────── */
  const cartKey = 'cart:' + (SITE || location.pathname) // one order across all pages of a site
  const cart = new Map(Object.entries(store.get(cartKey) || {}))
  const tax = +(document.body.dataset.tax || 0.05)
  let drawer
  function ensureDrawer() {
    if (drawer) return
    document.body.insertAdjacentHTML('beforeend', `
      <div class="d-shade" data-cart-close></div>
      <aside class="d-drawer" aria-label="Your order" aria-hidden="true">
        <header><h3>Your order</h3><button class="d-x" data-cart-close aria-label="Close order">×</button></header>
        <div class="d-items"></div>
        <div class="d-sum"></div>
      </aside>`)
    drawer = $('.d-drawer')
    $$('[data-cart-close]').forEach((b) => b.addEventListener('click', closeCart))
    drawer.addEventListener('click', (e) => {
      const b = e.target.closest('[data-q]'); if (!b) return
      const it = cart.get(b.dataset.id); if (!it) return
      it.qty += +b.dataset.q
      if (it.qty <= 0) cart.delete(b.dataset.id)
      renderCart()
    })
  }
  function renderCart() {
    ensureDrawer()
    store.set(cartKey, Object.fromEntries(cart))
    const items = [...cart.entries()]
    const count = items.reduce((a, [, i]) => a + i.qty, 0)
    $$('[data-cart-count]').forEach((b) => { b.textContent = count; b.classList.toggle('on', count > 0) })
    $('.d-items', drawer).innerHTML = items.length
      ? items.map(([id, i]) => `<div class="d-line"><b>${esc(i.name)}</b><div class="d-qty"><button data-q="-1" data-id="${esc(id)}" aria-label="Remove one">−</button><span>${i.qty}</span><button data-q="1" data-id="${esc(id)}" aria-label="Add one">+</button></div><small>${fmt(i.price)} each${i.note ? ' · ' + esc(i.note) : ''}</small></div>`).join('')
      : '<p class="d-empty">Your order is empty.<br>Add something delicious.</p>'
    const sub = items.reduce((a, [, i]) => a + i.price * i.qty, 0)
    $('.d-sum', drawer).innerHTML = items.length ? `
      <div><span>Subtotal</span><span>${fmt(sub)}</span></div>
      <div><span>GST (${Math.round(tax * 100)}%)</span><span>${fmt(sub * tax)}</span></div>
      <div class="t"><span>Total</span><span>${fmt(sub * (1 + tax))}</span></div>
      <button class="btn btn-a" data-place>Place order</button><p class="form-note" hidden role="status"></p>` : ''
    const place = $('[data-place]', drawer)
    if (place) place.addEventListener('click', () => { const n = $('.form-note', drawer); n.textContent = DEMO_MSG; n.hidden = false })
  }
  function openCart() { ensureDrawer(); renderCart(); document.body.classList.add('cart-open'); drawer.setAttribute('aria-hidden', 'false'); $('.d-x', drawer).focus() }
  function closeCart() { document.body.classList.remove('cart-open'); drawer?.setAttribute('aria-hidden', 'true') }
  function addToCart(item) {
    const id = item.id + (item.note ? ':' + item.note : '')
    const cur = cart.get(id) || { name: item.name, price: item.price, qty: 0, note: item.note || '' }
    cur.qty += item.qty || 1
    cart.set(id, cur)
    renderCart()
    $$('.cart-btn').forEach((b) => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump') })
    toast(`Added ${item.name} to your order`)
  }
  document.addEventListener('click', (e) => {
    const add = e.target.closest('[data-add]')
    if (add) { e.preventDefault(); addToCart(JSON.parse(add.dataset.add)) }
    if (e.target.closest('[data-cart-open]')) { e.preventDefault(); openCart() }
  })
  if ($('[data-cart-count]')) renderCart()

  /* ── dish modal ───────────────────────────────────── */
  let modal
  function openDish(d) {
    if (!modal) {
      document.body.insertAdjacentHTML('beforeend', '<div class="d-modal" role="dialog" aria-modal="true" aria-label="Dish details"><div class="box"><div class="art"></div><div class="in"></div></div></div>')
      modal = $('.d-modal')
      modal.addEventListener('click', (e) => { if (e.target === modal || e.target.closest('.d-x')) closeDish() })
    }
    $('.art', modal).innerHTML = photo(d.photo, true)
    const heat = d.spice != null ? `<p><b>Spice</b> ${'<span style="color:var(--accent)">●</span>'.repeat(d.spice)}${'<span style="opacity:.25">●</span>'.repeat(3 - d.spice)}</p>` : ''
    $('.in', modal).innerHTML = `<button class="d-x" aria-label="Close">×</button>
      <span class="chip">${esc(d.tag || 'Signature')}</span>
      <h3 style="font-size:clamp(28px,4vw,40px)">${esc(d.name)}</h3>
      <p style="color:var(--muted)">${esc(d.text)}</p>
      ${d.ingredients ? `<p><b>Ingredients</b><br>${esc(d.ingredients)}</p>` : ''}
      ${d.allergens ? `<p><b>Allergens</b> ${esc(d.allergens)}</p>` : ''}${heat}
      <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:8px"><b style="font-size:24px">${fmt(d.price)}</b>
      <button class="btn btn-a" data-add='${esc(JSON.stringify({ id: d.id, name: d.name, price: d.price }))}'>Add to order</button></div>`
    modal.classList.add('on')
    $('.d-x', modal).focus()
  }
  function closeDish() { modal?.classList.remove('on') }
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-dish]')
    if (t && !e.target.closest('[data-add]')) openDish(JSON.parse(t.dataset.dish))
  })

  /* ── lightbox ─────────────────────────────────────── */
  let lb, lbItems = [], lbI = 0
  function showLb() {
    const it = lbItems[lbI]
    $('.fig', lb).innerHTML = it.dataset.photo ? photo(it.dataset.photo, true) : ''
    $('p', lb).textContent = it.dataset.caption || ''
  }
  $$('[data-lightbox]').forEach((g) => {
    const items = [...g.children]
    items.forEach((it, i) => {
      it.tabIndex = 0
      it.setAttribute('role', 'button')
      const open = () => {
        if (!lb) {
          document.body.insertAdjacentHTML('beforeend', '<div class="d-lb" role="dialog" aria-modal="true" aria-label="Gallery"><button class="x" aria-label="Close">×</button><button class="pv" aria-label="Previous">‹</button><div><div class="fig"></div><p></p></div><button class="nx" aria-label="Next">›</button></div>')
          lb = $('.d-lb')
          lb.addEventListener('click', (e) => {
            if (e.target.closest('.x') || e.target === lb) lb.classList.remove('on')
            if (e.target.closest('.pv')) { lbI = (lbI - 1 + lbItems.length) % lbItems.length; showLb() }
            if (e.target.closest('.nx')) { lbI = (lbI + 1) % lbItems.length; showLb() }
          })
        }
        lbItems = items.filter((x) => !x.hidden); lbI = lbItems.indexOf(it); showLb(); lb.classList.add('on'); $('.x', lb).focus()
      }
      it.addEventListener('click', open)
      it.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open() } })
    })
  })

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeCart(); closeDish(); lb?.classList.remove('on'); document.body.classList.remove('nav-open') }
    if (lb?.classList.contains('on') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
      lbI = (lbI + (e.key === 'ArrowRight' ? 1 : -1) + lbItems.length) % lbItems.length; showLb()
    }
  })

  /* ── booking widget ───────────────────────────────── */
  $$('[data-booking]').forEach((root) => {
    const parse = (s) => s.split(',').map((w) => w.split('-').map((t) => { const [h, m] = t.split(':').map(Number); return h * 60 + m }))
    const windows = parse(root.dataset.windows || '12:00-15:00,19:00-23:00')
    const weekend = root.dataset.weekendWindows ? parse(root.dataset.weekendWindows) : windows
    const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + i); return d })
    const label = (m) => { const h = Math.floor(m / 60), mm = String(m % 60).padStart(2, '0'); return `${((h + 11) % 12) + 1}:${mm} ${h < 12 ? 'AM' : 'PM'}` }
    let day = 0, party = 2, slot = null
    root.innerHTML = `
      <div><h4>Date</h4><div class="bk-days">${days.map((d, i) => `<button type="button" class="bk-day" data-day="${i}" aria-pressed="${i === 0}"><small>${i === 0 ? 'Today' : d.toLocaleDateString('en-IN', { weekday: 'short' })}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString('en-IN', { month: 'short' })}</small></button>`).join('')}</div></div>
      <div><h4>Guests</h4><div class="bk-party"><button type="button" data-p="-1" aria-label="Fewer guests">−</button><output aria-live="polite"></output><button type="button" data-p="1" aria-label="More guests">+</button></div></div>
      <div><h4>Time</h4><div class="bk-slots"></div><p class="bk-legend">Crossed-out times are fully booked.</p></div>
      <div class="bk-sum"><p></p><button type="button" class="btn btn-a" data-confirm disabled>Confirm table</button></div>
      <p class="form-note" hidden role="status"></p>`
    const hash = (s) => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0 }
    function render() {
      $('output', root).textContent = `${party} ${party === 1 ? 'guest' : 'guests'}`
      $$('.bk-day', root).forEach((b) => b.setAttribute('aria-pressed', +b.dataset.day === day))
      const now = new Date(), nowMin = now.getHours() * 60 + now.getMinutes()
      const slots = []
      ;(days[day].getDay() % 6 ? windows : weekend).forEach(([a, b]) => { for (let m = a; m <= b - 60; m += 30) slots.push(m) })
      $('.bk-slots', root).innerHTML = slots.map((m) => {
        const full = (day === 0 && m < nowMin + 30) || hash(`${days[day].toDateString()}${m}${party > 6 ? 'big' : ''}`) % 4 === 0
        return `<button type="button" class="bk-slot" data-m="${m}" ${full ? 'disabled' : ''} aria-pressed="${slot === m && !full}">${label(m)}</button>`
      }).join('')
      if (slot != null && !$(`.bk-slot[data-m="${slot}"]:not(:disabled)`, root)) slot = null
      const d = days[day].toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })
      $('.bk-sum p', root).innerHTML = slot == null ? `<b>${party} guests</b> · ${d}<br><span style="color:var(--muted)">Pick a time to continue</span>` : `<b>Table for ${party}</b><br>${d} at ${label(slot)}`
      $('[data-confirm]', root).disabled = slot == null
    }
    root.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return
      if (b.dataset.day) { day = +b.dataset.day; slot = null }
      if (b.dataset.p) party = Math.min(12, Math.max(1, party + +b.dataset.p))
      if (b.dataset.m) slot = +b.dataset.m
      if ('confirm' in b.dataset) { const n = $('.form-note', root); n.textContent = DEMO_MSG; n.hidden = false; return }
      $('.form-note', root).hidden = true
      render()
    })
    render()
  })

  /* photo credits (licences ask for attribution) */
  const all = Object.values(P).flat().filter((p, i, a) => a.findIndex((x) => x.page === p.page) === i)
  const foot = $('footer .wrap')
  if (all.length && foot) foot.insertAdjacentHTML('beforeend', `<details class="d-credits"><summary>Photo credits</summary><ul>${all.map((c) => `<li><a href="${esc(c.page)}" target="_blank" rel="noopener noreferrer">${esc(c.title)}</a> by ${esc(c.artist)}, ${esc(c.license)}</li>`).join('')}</ul></details>`)

  window.Demo = { toast, fmt, esc, addToCart, openCart, photo, $, $$ }
})()
