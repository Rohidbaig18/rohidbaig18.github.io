/* Rohid Baig portfolio. No libraries: one pointer loop drives the 3D portrait, doors, cord, pad and card. */
(() => {
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], R = document.documentElement
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, fine = matchMedia('(hover:hover) and (pointer:fine)').matches
const M = { x: 0, y: 0, tx: 0, ty: 0, px: innerWidth / 2, py: innerHeight / 2, seen: false }, loops = []
addEventListener('pointermove', (e) => { M.px = e.clientX; M.py = e.clientY; M.seen = true; if (e.pointerType !== 'touch') { M.tx = e.clientX / innerWidth * 2 - 1; M.ty = e.clientY / innerHeight * 2 - 1 } }, { passive: true })
document.addEventListener('mouseleave', () => { M.tx = M.ty = 0 })
const lerp = (a, b, k) => a + (b - a) * k, clamp = (v, a, b) => Math.max(a, Math.min(b, v))
let last = 0
const tick = (t) => { const dt = Math.min(48, t - last || 16); last = t; const k = 1 - Math.pow(.92, dt / 16)
  if (!fine && !calm) { M.tx = Math.sin(t / 2600) * .55; M.ty = Math.cos(t / 3400) * .3 }
  if (!calm) { M.x = lerp(M.x, M.tx, k); M.y = lerp(M.y, M.ty, k); R.style.setProperty('--mx', M.x.toFixed(4)); R.style.setProperty('--my', M.y.toFixed(4)) }
  for (const f of loops) f(t, dt); requestAnimationFrame(tick) }
requestAnimationFrame(tick)
const seen = (el, f, o = {}) => new IntersectionObserver((e) => e.forEach((x) => f(x.isIntersecting, x)), o).observe(el)

// clock, menu, scroll ring
const clock = () => { const d = new Date(); $$('[data-clock]').forEach((e) => e.textContent = d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', timeZone: 'Asia/Kolkata' })); $$('[data-date]').forEach((e) => e.textContent = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' })) }
clock(); setInterval(clock, 15000)
const bg = $('.burger'), menu = $('#menu'), setM = (o) => { menu.classList.toggle('open', o); bg.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : '' }
bg.onclick = () => setM(!menu.classList.contains('open')); menu.onclick = (e) => e.target.closest('a,button') && setM(false); addEventListener('keydown', (e) => e.key === 'Escape' && setM(false))
const top = $('.totop'), ring = () => { const h = R.scrollHeight - innerHeight; top.style.setProperty('--sy', h > 0 ? scrollY / h : 0); top.classList.toggle('on', scrollY > innerHeight * .8) }; addEventListener('scroll', ring, { passive: true }); ring()

// ---- 3D portrait: depth parallax, and colour that wakes up under the cursor
const fig = $('#fig')
if (fig) portrait(fig)
function portrait(fig) {
  const img = $('img', fig), cv = $('canvas', fig), gl = cv.getContext('webgl', { premultipliedAlpha: true, alpha: true }); if (!gl) return
  const depth = new Image(); depth.src = (R.dataset.b || '') + 'assets/rohid-depth.webp'
  const mk = document.createElement('canvas'); mk.width = 128; mk.height = 122; const mc = mk.getContext('2d', { willReadFrequently: false })
  Promise.all([img.decode(), depth.decode()]).then(() => {
    const vs = 'attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}'
    const fs = `precision mediump float;varying vec2 u;uniform sampler2D c,d,m;uniform vec2 o;
void main(){vec2 v=u;for(int i=0;i<5;i++){float z=texture2D(d,v).r-.34;v=mix(v,u-o*z,.7);}
vec4 t=texture2D(c,v);float hit=smoothstep(.04,.62,texture2D(m,u).r);
float g=dot(t.rgb,vec3(.3,.56,.14));g=clamp((g-.5)*1.1+.5,0.,1.);
float zx=texture2D(d,v+vec2(.012,0.)).r-texture2D(d,v-vec2(.012,0.)).r,zy=texture2D(d,v+vec2(0.,.012)).r-texture2D(d,v-vec2(0.,.012)).r;
float l=1.+clamp(-(zx*o.x+zy*o.y)*28.,-.2,.24);
vec3 k=mix(vec3(g),t.rgb*1.04,hit)*l;gl_FragColor=vec4(k*t.a,t.a);}`
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); return x }, P = gl.createProgram()
    gl.attachShader(P, sh(gl.VERTEX_SHADER, vs)); gl.attachShader(P, sh(gl.FRAGMENT_SHADER, fs)); gl.linkProgram(P); if (!gl.getProgramParameter(P, gl.LINK_STATUS)) return
    gl.useProgram(P); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(P, 0, 'p'); gl.vertexAttribPointer(gl.getAttribLocation(P, 'p'), 2, gl.FLOAT, false, 0, 0)
    const tex = (i, n, s) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [a, b] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, a, b); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, s); gl.uniform1i(gl.getUniformLocation(P, n), i) }
    mc.fillRect(0, 0, 128, 122); tex(0, 'c', img); tex(1, 'd', depth); tex(2, 'm', mk)
    const uo = gl.getUniformLocation(P, 'o'); let vis = true, lx = -1, ly = -1, w0 = 0, lit = 0, intro = 0
    const size = () => { const r = Math.min(2, devicePixelRatio || 1), w = Math.round(fig.clientWidth * r), h = Math.round(fig.clientHeight * r); if (w && w !== w0) { w0 = w; cv.width = w; cv.height = h; gl.viewport(0, 0, w, h) } }
    size(); addEventListener('resize', size); seen(fig, (v) => vis = v)
    const dab = (x, y, a) => { const g = mc.createRadialGradient(x, y, 0, x, y, 27); g.addColorStop(0, `rgba(255,255,255,${a})`); g.addColorStop(1, 'rgba(255,255,255,0)'); mc.globalCompositeOperation = 'lighter'; mc.fillStyle = g; mc.fillRect(x - 27, y - 27, 54, 54); mc.globalCompositeOperation = 'source-over' }
    const paint = (t, dt) => { if (!vis || document.hidden) return
      mc.fillStyle = `rgba(0,0,0,${(calm ? .05 : .028) * dt / 16})`; mc.fillRect(0, 0, 128, 122); if (lit > 0 && --lit === 0) { mc.fillStyle = '#000'; mc.fillRect(0, 0, 128, 122) }
      const b = cv.getBoundingClientRect(), x = (M.px - b.left) / b.width * 128, y = (M.py - b.top) / b.height * 122
      if (M.seen && (x !== lx || y !== ly)) { if (lx > -30 && x > -30 && x < 158 && y > -30 && y < 152) { const n = Math.max(1, Math.ceil(Math.hypot(x - lx, y - ly) / 7)); for (let i = 1; i <= n; i++) dab(lerp(lx, x, i / n), lerp(ly, y, i / n), .34); lit = 260 } lx = x; ly = y }
      if (!fine && !calm) { dab(64 + Math.sin(t / 1900) * 46, 60 + Math.sin(t / 2700) * 48, .1 * dt / 16); lit = 260 }
      else if (!calm && intro < 1) { intro = Math.min(1, intro + dt / 1500); if (intro < 1) { dab(intro * 128, 34 + intro * 60, .2); lit = 260 } }
      gl.activeTexture(gl.TEXTURE2); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mk); gl.uniform2f(uo, M.x * .062, M.y * .04); gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4) }
    paint(0, 16); fig.classList.add('live'); loops.push(paint)
    cv.addEventListener('webglcontextlost', (e) => { e.preventDefault(); fig.classList.remove('live'); vis = false })
  }).catch(() => {})
}

// ---- tear-off pad
const sh = $$('.sheet'); if (sh.length && !calm) { let i = 0; setInterval(() => { if (document.hidden) return; const a = sh[i]; i = (i + 1) % sh.length; sh.forEach((s) => s.classList.remove('off')); a.classList.remove('on'); a.classList.add('off'); sh[i].classList.add('on') }, 2600) }

// ---- doors: hinge follows the cursor, click walks through
const wall = $('.wall')
if (wall) {
  const D = $$('[data-door]').map((el) => ({ el, a: $('.dw', el), r: 0, t: 0 })), fo = $('.follow'); let hot = null, going = false, fx = M.px, fy = M.py
  const wide = matchMedia('(min-width:861px)')
  const set = (d) => { if (going) return; hot = d; wall.classList.toggle('act', !!d); D.forEach((x) => x.el.classList.toggle('hot', x === d)) }
  D.forEach((d) => { d.a.addEventListener('pointerenter', (e) => e.pointerType !== 'touch' && set(d)); d.a.addEventListener('focus', () => d.a.matches(':focus-visible') && set(d)); d.a.addEventListener('blur', () => set(null))
    d.a.addEventListener('click', (e) => { if (e.metaKey || e.ctrlKey || e.shiftKey || calm) return; e.preventDefault(); if (going) return; set(d); going = true; hot = d; d.t = 86
      const w = wall.getBoundingClientRect(), b = d.a.getBoundingClientRect(); setTimeout(() => { wall.style.transformOrigin = `${b.left + b.width / 2 - w.left}px ${b.top + b.height * .55 - w.top}px`; wall.classList.add('go') }, 330); setTimeout(() => location.href = d.a.href, 1020) }) })
  wall.addEventListener('pointerleave', () => set(null)); $('ul', wall).addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch' && !e.target.closest('.dw')) set(null) })
  addEventListener('pageshow', (e) => { if (e.persisted) { going = false; wall.classList.remove('go'); D.forEach((d) => d.t = d.r = 0); set(null) } })
  let vis = false; seen(wall, (v) => vis = v)
  loops.push((t, dt) => { if (!vis) return; const k = 1 - Math.pow(going ? .84 : .88, dt / 16)
    for (const d of D) { if (!going) { if (!wide.matches) { const b = d.a.getBoundingClientRect(), c = Math.abs(b.left + b.width / 2 - innerWidth / 2) / innerWidth; d.t = calm ? 0 : clamp(1 - c * 2.4, 0, 1) * (25 + M.x * 9) } else if (d === hot) { const b = d.a.getBoundingClientRect(); d.t = calm ? 18 : 14 + clamp((M.px - b.left) / b.width, 0, 1) * 34 } else d.t = 0 }
      d.r = lerp(d.r, d.t, k); if (Math.abs(d.r - (d.w ?? -1)) > .02) { d.w = d.r; d.el.style.setProperty('--r', d.r.toFixed(2) + 'deg'); d.el.style.setProperty('--k', (d.r / 60).toFixed(3)) } }
    fx = lerp(fx, M.px, .2); fy = lerp(fy, M.py, .2); fo.style.transform = `translate3d(${fx}px,${fy}px,0) translate(-50%,-50%)` })
  const h = $('[data-type]'), full = h.textContent; if (!calm) { h.setAttribute('aria-label', full); let done = false; seen(h, (v) => { if (!v || done) return; done = true; let i = 0; h.style.minHeight = h.offsetHeight + 'px'; const s = setInterval(() => { h.innerHTML = `<span aria-hidden="true">${full.slice(0, ++i)}<span style="opacity:0">${full.slice(i)}</span></span>`; if (i >= full.length) clearInterval(s) }, 34) }, { threshold: .6 }) }
}

// ---- light cord: a small rope simulation
const cord = $('.cord')
if (cord) {
  const N = 11, L = innerWidth < 861 ? 9 : 21, P = Array.from({ length: N }, (_, i) => ({ x: 0, y: i * L, ox: 0, oy: i * L })), path = $('path', cord), kn = $('button', cord); let drag = null, base = 0, pulled = false
  const flip = () => { const n = R.classList.toggle('night'); try { localStorage.lamp = n ? 'off' : 'on' } catch (e) {} kn.setAttribute('aria-pressed', n) }; kn.setAttribute('aria-pressed', R.classList.contains('night'))
  const at = (e) => { const b = cord.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top } }
  kn.addEventListener('pointerdown', (e) => { drag = at(e); base = drag.y; pulled = false; kn.setPointerCapture(e.pointerId) }); kn.addEventListener('pointermove', (e) => { if (drag) { drag = at(e); if (drag.y - base > 34) pulled = true } })
  const up = () => { if (!drag) return; if (pulled) flip(); drag = null }; kn.addEventListener('pointerup', up); kn.addEventListener('pointercancel', () => drag = null)
  kn.addEventListener('click', (e) => { if (!pulled) { P[N - 1].oy -= 16; flip() } pulled = false })
  let pmx = M.px
  loops.push(() => { const b = cord.getBoundingClientRect(), cx = M.px - b.left, cy = M.py - b.top, vx = clamp(M.px - pmx, -30, 30); pmx = M.px
    for (let i = 1; i < N; i++) { const p = P[i], nx = p.x + (p.x - p.ox) * .985, ny = p.y + (p.y - p.oy) * .985 + .55; p.ox = p.x; p.oy = p.y; p.x = nx; p.y = ny; if (!calm && fine && !drag) { const q = Math.hypot(p.x - cx, p.y - cy); if (q < 70) p.x += vx * .1 * (1 - q / 70) } }
    if (drag) { const p = P[N - 1]; p.x = clamp(drag.x, -120, 20); p.y = clamp(drag.y, 20, N * L + 70) }
    for (let k = 0; k < 14; k++) for (let i = 1; i < N; i++) { const a = P[i - 1], c = P[i], dx = c.x - a.x, dy = c.y - a.y, d = Math.hypot(dx, dy) || 1, stretch = drag ? L * 1.28 : L, f = d > stretch ? (d - stretch) / d : (drag ? 0 : (d - L) / d), wa = i === 1 ? 0 : .5, wc = drag && i === N - 1 ? 0 : (i === 1 ? 1 : .5); a.x += dx * f * wa; a.y += dy * f * wa; c.x -= dx * f * wc; c.y -= dy * f * wc }
    const e = P[N - 1], g = P[N - 2]; path.setAttribute('d', 'M' + P.map((p) => (p.x + 150).toFixed(1) + ' ' + p.y.toFixed(1)).join('L')); kn.style.transform = `translate(${e.x.toFixed(1)}px,${e.y.toFixed(1)}px) rotate(${(-Math.atan2(e.x - g.x, e.y - g.y)).toFixed(3)}rad)`; kn.style.transformOrigin = '24px 8px' })
}

// ---- story: rolling year and a dial that turns with the scroll and cursor
const st = $('.story')
if (st) {
  const li = $$('ol>li', st), dg = $$('.year i', st), sw = $('.sw', st), n = $('.sp b', st), bar = $('.sp u', st), cv = $('.dial', st), c = cv.getContext('2d'); let cur = -1, vis = false; seen(st, (v) => vis = v)
  const go = (i) => { if (i === cur) return; cur = i; li.forEach((l, k) => l.classList.toggle('on', k === i)); $$('.amb i', st).forEach((g, k) => g.classList.toggle('on', k === i % 4)); [...li[i].dataset.y].forEach((d, k) => dg[k].style.transform = `translateY(-${d * 10}%)`); sw.textContent = li[i].dataset.w; n.textContent = i + 1; bar.style.transform = `scaleX(${(i + 1) / li.length})` }
  const pick = () => { const y = innerHeight * .56; let b = 0; li.forEach((l, i) => { if (l.getBoundingClientRect().top < y) b = i }); go(b) }; addEventListener('scroll', pick, { passive: true }); pick()
  loops.push(() => { if (!vis || innerWidth < 861) return; const w = innerWidth * .56 | 0, h = innerHeight; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h } const b = st.getBoundingClientRect(), y = clamp(-b.top, 0, b.height - h); cv.style.transform = `translateY(${y}px)`; c.clearRect(0, 0, w, h); const X = w * .4 + M.x * 22, Y = h * .54 + M.y * 16; c.strokeStyle = getComputedStyle(st).color
    for (let r = 0; r < 4; r++) { const q = 170 + r * 92, m = 60 + r * 18, a = scrollY * .0009 * (r % 2 ? -1 : 1) * (1 + r * .3) + M.x * .12 * (r + 1); c.lineWidth = 1.4; for (let i = 0; i < m; i++) { const t = a + i / m * Math.PI * 2, l = i % 5 ? 7 : 20; c.globalAlpha = i % 5 ? .1 : .22; c.beginPath(); c.moveTo(X + Math.cos(t) * q, Y + Math.sin(t) * q); c.lineTo(X + Math.cos(t) * (q + l), Y + Math.sin(t) * (q + l)); c.stroke() } } })
}

// ---- 3D tilt for anything marked data-tilt (monitors, phones, prints)
$$('[data-tilt]').forEach((el) => { let v = false, rx = 0, ry = 0; const a = +el.dataset.tilt || 9; seen(el, (x) => v = x); loops.push(() => { if (!v || calm) return; const b = el.parentElement.getBoundingClientRect(), x = fine ? clamp((M.px - b.left - b.width / 2) / innerWidth, -1, 1) : M.x * .5, y = fine ? clamp((M.py - b.top - b.height / 2) / innerHeight, -1, 1) : M.y * .5; rx = lerp(rx, -y * a, .09); ry = lerp(ry, x * a * 1.5, .09); el.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)` }) })

// ---- wireframe slider
$$('.cmp').forEach((c) => { const i = $('input', c), set = () => c.style.setProperty('--p', i.value + '%'); i.oninput = set; if (fine) c.addEventListener('pointermove', (e) => { const b = c.getBoundingClientRect(); i.value = (e.clientX - b.left) / b.width * 100; set() }) })

// ---- prints on a line: they swing when the cursor or the scroll passes
$$('[data-rope]').forEach((rp, n) => { const tr = $('.track', rp), L = $$('li', rp).map((el, i) => ({ el, a: (i % 2 ? 1 : -1) * 1.6, v: 0 })); let vis = false, pm = M.px, sl = 0, dr = null; seen(rp, (v) => vis = v)
  tr.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') dr = { x: e.clientX, s: tr.scrollLeft, m: 0 } }); addEventListener('pointermove', (e) => { if (dr) { dr.m = Math.max(dr.m, Math.abs(e.clientX - dr.x)); tr.scrollLeft = dr.s - (e.clientX - dr.x) } }); let block = 0; addEventListener('pointerup', () => { if (dr) block = dr.m > 6 ? performance.now() : 0; dr = null }); tr.addEventListener('click', (e) => { if (performance.now() - block < 60) e.preventDefault() }, true); tr.addEventListener('dragstart', (e) => e.preventDefault())
  loops.push((t, dt) => { if (!vis || calm) return; const vx = clamp(M.px - pm, -40, 40), ds = tr.scrollLeft - sl; pm = M.px; sl = tr.scrollLeft; if (fine && !dr) { const b = rp.getBoundingClientRect(), k = clamp((innerHeight - b.top) / (innerHeight + b.height), 0, 1); tr.scrollLeft = lerp(tr.scrollLeft, (tr.scrollWidth - tr.clientWidth) * clamp(k * .55 + (M.x + 1) * .225, 0, 1), .03) }
    for (const o of L) { const b = o.el.getBoundingClientRect(); if (b.right < -200 || b.left > innerWidth + 200) continue; if (M.px > b.left && M.px < b.right && M.py > b.top && M.py < b.bottom) o.v += vx * .012; o.v += clamp(-ds * .012, -.4, .4); o.v += Math.sin(t / 1500 + n + b.left / 400) * .004; o.v -= o.a * .012; o.v *= .965; o.a = clamp(o.a + o.v * dt / 16, -13, 13); o.el.style.transform = `rotate(${(-o.a).toFixed(2)}deg) rotateY(${(M.x * 9).toFixed(2)}deg)` } }) })

// ---- gallery
const gal = $('#gal')
if (gal) { const li = $$('li', gal), lb = $('#lb'), im = $('img', lb), cap = $('figcaption', lb); let cur = 0; const open_ = () => li.filter((l) => !l.hidden)
  $$('.flt button').forEach((b) => b.onclick = () => { const f = b.dataset.f, go = () => { li.forEach((l) => l.hidden = f !== 'All' && l.dataset.c !== f); $$('.flt button').forEach((x) => x.setAttribute('aria-pressed', x === b)) }; document.startViewTransition && !calm ? document.startViewTransition(go) : go() })
  const put = (k) => { const a = open_(); cur = (k + a.length) % a.length; const s = $('img', a[cur]); im.src = s.src; im.alt = s.alt; cap.textContent = `${s.alt}. Photograph by ${s.dataset.by}, Unsplash. ${cur + 1} of ${a.length}` }, step = (d) => document.startViewTransition && !calm ? document.startViewTransition(() => put(cur + d)) : put(cur + d)
  gal.onclick = (e) => { const l = e.target.closest('li'); if (l) { put(open_().indexOf(l)); lb.showModal() } }; $('.p', lb).onclick = () => step(-1); $('.n', lb).onclick = () => step(1); lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') step(-1); if (e.key === 'ArrowRight') step(1) }); let sx = null; lb.addEventListener('pointerdown', (e) => sx = e.clientX); lb.addEventListener('pointerup', (e) => { if (sx !== null && Math.abs(e.clientX - sx) > 50) step(e.clientX < sx ? 1 : -1); sx = null }) }

// ---- ability card
const cd = $('#card'), c3 = $('#c3')
{ let rx = 0, ry = 0, spin = 0, ts = 0, dr = null, open = false; const show = () => { cd.showModal(); open = true; ts = 0; spin = calm ? 0 : -200 }
  $$('[data-card]').forEach((b) => b.onclick = show); cd.addEventListener('close', () => open = false); $('[data-flip]').onclick = () => { ts = Math.round(ts / 180) * 180 + 180 }
  c3.addEventListener('pointerdown', (e) => { dr = { x: e.clientX, s: ts }; c3.setPointerCapture(e.pointerId) }); c3.addEventListener('pointermove', (e) => { if (dr) ts = dr.s + (e.clientX - dr.x) * .7 }); const end = () => { if (dr) { ts = Math.round(ts / 180) * 180; dr = null } }; c3.addEventListener('pointerup', end); c3.addEventListener('pointercancel', end)
  loops.push(() => { if (!open) return; spin = lerp(spin, ts, .09); rx = lerp(rx, calm ? 0 : -M.y * 17, .1); ry = lerp(ry, calm ? 0 : M.x * 24, .1); c3.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${(spin + ry).toFixed(2)}deg)`; c3.style.setProperty('--gx', (50 + M.x * 45) + '%'); c3.style.setProperty('--gy', (40 + M.y * 45) + '%') }) }

// ---- project form: five steps, then a real WhatsApp or email message (or your form service when it is set)
const hd = $('#hire'), f = $('form', hd), S = $$('[data-step]', f); let step = 0
const err = (m) => $('.err', f).textContent = m || '', val = (n) => (f.elements[n]?.value || '').trim()
const draw = (focus) => { S.forEach((s, i) => s.hidden = i !== step); $('#hp').textContent = `${step + 1} of 5`; $('.prog b', f).style.width = (step + 1) * 20 + '%'; $('[data-back]', f).hidden = !step; $('[data-next]', f).hidden = step === 4; $('.send', f).hidden = step !== 4; err(); $('.ok', f).textContent = ''; if (focus) S[step].querySelector('input,textarea')?.focus({ preventScroll: true }) }
const good = () => { const bad = (n, m) => { err(m); const e = f.elements[n]; if (e.focus) { e.setAttribute('aria-invalid', 'true'); e.focus() } return false }; $$('[aria-invalid]', f).forEach((e) => e.removeAttribute('aria-invalid')); err()
  if (step < 3) { const n = ['need', 'budget', 'time'][step]; return val(n) ? true : (err('Choose one to continue.'), false) }
  if (step === 3) { if (val('about').length < 10) return bad('about', 'Write a sentence or two about the project.'); if (val('site') && !/^https?:\/\/\S+\.\S+/.test(val('site'))) return bad('site', 'Start the website address with https://') ; return true }
  if (!val('name')) return bad('name', 'Add your name.'); if (!/^\S+@\S+\.\S+$/.test(val('email'))) return bad('email', 'Check the email address.'); if (val('phone') && val('phone').replace(/\D/g, '').length < 7) return bad('phone', 'Check the phone number.'); return true }
const text = () => [`Hi Rohid, I have a project.`, '', `Need: ${val('need')}`, `Budget: ${val('budget')}`, `Timeline: ${val('time')}`, `About: ${val('about')}`, val('company') && `Company: ${val('company')}`, val('site') && `Website: ${val('site')}`, '', `Name: ${val('name')}`, `Email: ${val('email')}`, val('phone') && `Phone: ${val('phone')}`].filter((x) => x !== '' || true).filter(Boolean).join('\n')
$$('[data-hire]').forEach((b) => b.onclick = () => { setM(false); draw(); hd.showModal() }); $('[data-next]', f).onclick = () => { if (good()) { step++; draw(true) } }; $('[data-back]', f).onclick = () => { step--; draw(true) }
f.onsubmit = (e) => { e.preventDefault(); if (step < 4) $('[data-next]', f).click() }
f.addEventListener('change', (e) => e.target.type === 'radio' && err())
$$('[data-send]', f).forEach((b) => b.onclick = async () => { if (!good()) return; const ok = $('.ok', f), t = text(), ep = f.dataset.endpoint
  if (ep && b.dataset.send === 'mail') { ok.textContent = 'Sending…'; try { const r = await fetch(ep, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(f))) }); if (!r.ok) throw 0; ok.textContent = 'Sent. I will reply by email.' } catch (e) { ok.textContent = 'That did not go through. Please use WhatsApp instead.' } return }
  if (b.dataset.send === 'wa') { open(`https://wa.me/917416147720?text=${encodeURIComponent(t)}`, '_blank', 'noopener'); ok.textContent = 'WhatsApp is opening with your message written. Press send there to reach me.' }
  else { location.href = `mailto:rohidbaiggvl2000@gmail.com?subject=${encodeURIComponent('Project: ' + val('need'))}&body=${encodeURIComponent(t)}`; ok.textContent = 'Your email app is opening with the message written. Press send there to reach me.' } })
$$('dialog').forEach((d) => { d.addEventListener('click', (e) => { if (e.target.closest('[data-close]') || (e.target === d && d.id !== 'card')) d.close() }) })
window.RB = { $, $$, M, loops, seen, lerp, clamp, calm, fine }
})()
