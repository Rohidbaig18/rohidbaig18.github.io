document.documentElement.classList.add('js');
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
    $('[data-msg]').textContent = 'Hello, can I come on ' + f(days[n], { weekday: 'long', day: 'numeric', month: 'long' }) + ', in the ' + parts[val('p')][0] + '?\nName: ' + (nm.value.trim() || '(your name)') + '\nFor: ' + form.elements.for.value;
    $('[data-done]').textContent = '';
  };
  form.addEventListener('input', () => { nm.removeAttribute('aria-invalid'); $('#nm-h').textContent = ''; draw(); });
  const send = (e) => { e.preventDefault(); if (!nm.value.trim()) { nm.setAttribute('aria-invalid', 'true'); $('#nm-h').textContent = 'Write your name so the clinic knows who is coming.'; nm.focus(); return; }
    $('[data-done]').textContent = 'This is a sample, so nothing was sent. On the finished website this opens WhatsApp with your message to the clinic.'; };
  form.addEventListener('submit', send); $('[data-send]').addEventListener('click', send); draw();
})();
