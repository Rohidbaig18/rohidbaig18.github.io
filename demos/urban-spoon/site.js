/* The Urban Spoon: behaviour for all five pages. Each block runs only where its elements exist. */
{
  const { $, $$, esc, fmt, photo } = window.Demo
  $('#yr').textContent = new Date().getFullYear()

  // links to sections of the old one page version
  const OLD = { '#menu': 'menu.html', '#signatures': 'menu.html', '#book': 'contact.html#book', '#visit': 'contact.html#visit', '#gallery': 'gallery.html', '#story': 'about.html' }
  if ($('#sigs') && OLD[location.hash]) location.replace(OLD[location.hash])

  // header line, and the hero plate grows a little on scroll
  const hdr = $('#hdr'), spin = $('#spin')
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const onScroll = () => {
    hdr.classList.toggle('scrolled', scrollY > 10)
    if (!reduce && spin) spin.style.transform = `scale(${1 + Math.min(scrollY, 600) / 6000})`
  }
  addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  // opening hours, Monday first: [day, opens, closes] on a 24 hour clock
  const H = [['Monday', 12, 23], ['Tuesday', 12, 23], ['Wednesday', 12, 23], ['Thursday', 12, 23], ['Friday', 12, 24], ['Saturday', 9, 24], ['Sunday', 9, 23]]
  const hr = (h) => `${(h % 12) || 12} ${h % 24 < 12 ? 'AM' : 'PM'}`
  function showHours() {
    const now = new Date(), t = (now.getDay() + 6) % 7, h = now.getHours() + now.getMinutes() / 60
    const [, o, c] = H[t], open = h >= o && h < c
    const next = h < o ? `opens ${hr(o)}` : `opens ${hr(H[(t + 1) % 7][1])} tomorrow`
    $$('[data-hours-now]').forEach((el) => { el.classList.toggle('is-open', open); el.innerHTML = `<i></i>${open ? `Open until ${hr(c)}` : `Closed, ${next}`}` })
    const line = $('#today-line')
    if (line) line.textContent = open ? `We are open now, until ${hr(c)}.` : `We are closed right now. The kitchen ${next}.`
    const tb = $('#hours')
    if (tb) tb.innerHTML = H.map(([d, a, b], i) => `<tr class="${i === t ? 'today' : ''}"><td>${d}${i === t ? ' (today)' : ''}</td><td>${hr(a)} – ${hr(b)}</td></tr>`).join('')
  }
  showHours()
  setInterval(showHours, 60000)

  // signature dishes (home)
  const sigs = [
    { id: 'smoked-paneer-steak', name: 'Smoked Paneer Steak', text: 'Charred paneer, roasted peppers, herb butter and garlic mash.', price: 420, photo: 'sig:0', ingredients: 'Paneer, bell peppers, garlic, potato, butter, microgreens', allergens: 'Dairy', spice: 1, tag: 'Chef’s pick' },
    { id: 'urban-ramen-bowl', name: 'Urban Ramen Bowl', text: 'Slow-cooked broth, noodles, roast pork, soft egg and spring onion.', price: 360, photo: 'sig:1', ingredients: 'Wheat noodles, pork, egg, spring onion, nori, chilli oil', allergens: 'Gluten, egg, soy', spice: 2, tag: 'Bestseller' },
    { id: 'pesto-burrata-pasta', name: 'Pesto Burrata Pasta', text: 'Hand-rolled pasta, basil pesto, burrata and blistered tomatoes.', price: 410, photo: 'sig:2', ingredients: 'Pasta, basil, pine nuts, burrata, cherry tomatoes, parmesan', allergens: 'Gluten, dairy, nuts', spice: 0, tag: 'Vegetarian' },
    { id: 'grilled-portobello-toast', name: 'Grilled Portobello Toast', text: 'Portobello mushroom, rocket and feta on toasted baguette.', price: 440, photo: 'sig:3', ingredients: 'Portobello, rocket, feta, baguette, olive oil', allergens: 'Gluten, dairy', spice: 0, tag: 'Vegetarian' },
    { id: 'wood-fired-margherita', name: 'Wood-fired Margherita', text: 'San Marzano tomato, fior di latte and basil from the oven.', price: 380, photo: 'sig:4', ingredients: 'Sourdough base, tomato, mozzarella, basil, olive oil', allergens: 'Gluten, dairy', spice: 0, tag: 'From the oven' },
    { id: 'burnt-basque-cheesecake', name: 'Burnt Basque Cheesecake', text: 'Caramelised top, creamy centre, berry compote.', price: 280, photo: 'sig:5', ingredients: 'Cream cheese, eggs, sugar, berries', allergens: 'Dairy, egg', spice: 0, tag: 'Dessert' },
  ]
  if ($('#sigs')) {
    $('#sigs').innerHTML = sigs.map((d) => `
      <article class="sig" data-dish='${esc(JSON.stringify(d))}' tabindex="0" aria-label="${esc(d.name)}, ${fmt(d.price)}. Open details">
        <div class="art">${photo(d.photo)}</div>
        <div class="in"><span class="chip" style="justify-self:start">${esc(d.tag)}</span><h3>${esc(d.name)}</h3><p>${esc(d.text)}</p>
        <div class="row"><b>${fmt(d.price)}</b><button class="addb" data-add='${esc(JSON.stringify({ id: d.id, name: d.name, price: d.price }))}'>+ Add</button></div></div>
      </article>`).join('')
    $('#sigs').addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.matches('.sig')) e.target.click() })
  }

  // full menu
  const M = {
    Starters: [['Crispy Corn Bhel', 'Sweet corn, onion, tamarind, sev', 220, 'v'], ['Garlic Prawns', 'Butter, chilli, lemon, toasted bread', 390, 'sc'], ['Mezze Board', 'Hummus, baba ganoush, pita, olives', 340, 'v'], ['Tomato Basil Soup', 'Roasted tomato, cream, croutons', 190, 'v'], ['Chilli Paneer Bao', 'Two steamed buns, pickled onion', 280, 'vs'], ['Chicken Satay', 'Peanut sauce, cucumber relish', 320, ''], ['Grilled Portobello Toast', 'Rocket and feta on toasted baguette', 440, 'v']],
    Mains: [['Wood-fired Margherita', 'San Marzano tomato, mozzarella, basil', 380, 'v'], ['Grilled Chicken Platter', 'Herb rice, salad, peri-peri sauce', 450, 'sc'], ['Mushroom Risotto', 'Arborio, parmesan, truffle oil', 410, 'vc'], ['Fish & Chips', 'Beer-battered basa, tartare, fries', 430, ''], ['Smoked Paneer Steak', 'Peppers, herb butter, mash', 420, 'vc'], ['Thai Green Curry', 'Jasmine rice, veg or chicken', 390, 's'], ['Urban Ramen Bowl', 'Roast pork, soft egg, spring onion', 360, 's'], ['Pesto Burrata Pasta', 'Basil pesto, burrata, tomatoes', 410, 'v']],
    Desserts: [['Sizzling Brownie', 'With vanilla ice cream', 240, 'v'], ['Tiramisu Jar', 'Espresso, mascarpone, cocoa', 260, 'v'], ['Gulab Jamun Cheesecake', 'Our house favourite', 270, 'vc'], ['Burnt Basque Cheesecake', 'Caramelised top, creamy centre', 280, 'v'], ['Seasonal Sorbet', 'Ask for today’s flavour', 180, 'v']],
    Drinks: [['Cold Coffee', 'Thick and creamy', 180, 'v'], ['Mint Lime Cooler', 'Fresh, fizzy, cold', 150, 'v'], ['Iced Hibiscus Tea', 'Lightly sweet', 160, 'v'], ['Spiced Mango Lassi', 'Alphonso, cardamom', 170, 'v']],
  }
  if ($('#mlist')) {
    let cat = 'All', filter = 'all', q = ''
    const cats = ['All', ...Object.keys(M)]
    $('.cats').innerHTML = cats.map((c) => `<button class="cat" data-c="${c}">${c}</button>`).join('')
    const tags = (t) => (t.includes('v') ? '<span class="tag v">🌱 Veg</span>' : '') + (t.includes('s') ? '<span class="tag s">🌶 Spicy</span>' : '') + (t.includes('c') ? '<span class="tag c">★ Chef’s pick</span>' : '')
    const row = ([n, d, p, t]) => `<div class="mi"><h3>${esc(n)}</h3><div class="side"><b>${fmt(p)}</b><button class="addb" aria-label="Add ${esc(n)}" data-add='${esc(JSON.stringify({ id: n.toLowerCase().replace(/\W+/g, '-'), name: n, price: p }))}'>+ Add</button></div><p>${esc(d)}</p><div class="tags">${tags(t)}</div></div>`
    function render() {
      $$('.cat').forEach((b) => b.setAttribute('aria-pressed', b.dataset.c === cat))
      const groups = Object.entries(M).filter(([c]) => cat === 'All' || c === cat)
        .map(([c, items]) => [c, items.filter(([n, d, , t]) => (filter === 'all' || t.includes(filter)) && (!q || (n + ' ' + d).toLowerCase().includes(q)))])
        .filter(([, items]) => items.length)
      $('#mlist').innerHTML = groups.map(([c, items]) => `<section class="mgroup"><h2>${c}</h2><div class="mlist">${items.map(row).join('')}</div></section>`).join('')
        || `<p class="none">No dishes match${q ? ` “${esc(q)}”` : ' that filter'}. Try another search or filter.</p>`
    }
    $('.cats').addEventListener('click', (e) => { const b = e.target.closest('.cat'); if (b) { cat = b.dataset.c; render() } })
    $$('[data-f]').forEach((b) => b.addEventListener('click', () => { filter = b.dataset.f; $$('[data-f]').forEach((x) => x.setAttribute('aria-pressed', x === b)); render() }))
    $('#q').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); render() })
    render()
  }

  // gallery filter
  $$('[data-g]').forEach((b) => b.addEventListener('click', () => {
    $$('[data-g]').forEach((x) => x.setAttribute('aria-pressed', x === b))
    $$('#gal > div').forEach((d) => { d.hidden = b.dataset.g !== 'all' && d.dataset.group !== b.dataset.g })
  }))

  // events cannot be in the past
  const date = $('.ev [name=date]')
  if (date) { const d = new Date(); date.min = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}` }

  // the menu and carousel are drawn by this script, so go to a linked section once they are in place
  if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView()
}
