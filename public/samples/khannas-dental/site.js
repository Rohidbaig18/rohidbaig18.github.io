document.documentElement.classList.add('js');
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
  const message = () => 'Hello, I would like to visit on ' + when() + '.\nName: ' + (form.nm.value.trim() || '(your name)') + '\nReason: ' + form.why.value + '\nIs this time free?';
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
