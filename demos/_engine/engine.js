/* ─────────────────────────────────────────────────────────────
   Demo website engine.
   Every demo's index.html defines `window.DEMO = { ... }` and loads this
   file. The engine applies the theme, loads the fonts, draws illustrations
   in SVG (no stock photos needed) and renders the sections in order.

   To replace a demo with a hand-built site, just replace the demo's
   index.html (or point `demoUrl` in src/data/projects.js somewhere else).
   ───────────────────────────────────────────────────────────── */
(function () {
  const D = window.DEMO
  if (!D) return
  const P = D.palette // [bg, light, a1, a2, a3, dark]
  const PORTFOLIO = '../../index.html#projects'

  /* ── helpers ─────────────────────────────────────────── */
  const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c])
  const rng = (seed) => () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
  const pick = (r, arr) => arr[Math.floor(r() * arr.length)]
  const svg = (inner, vb = '0 0 400 400') =>
    `<svg viewBox="${vb}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`
  const blob = (cx, cy, r, r1, fill, rot = 0) => {
    const pts = 9, a = []
    for (let i = 0; i < pts; i++) {
      const ang = (i / pts) * Math.PI * 2
      const rr = r * (0.78 + r1() * 0.44)
      a.push([cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr])
    }
    let d = `M${a[0][0]},${a[0][1]}`
    for (let i = 0; i < pts; i++) {
      const p1 = a[i], p2 = a[(i + 1) % pts]
      d += ` Q${p1[0]},${p1[1]} ${(p1[0] + p2[0]) / 2},${(p1[1] + p2[1]) / 2}`
    }
    return `<path d="${d}Z" fill="${fill}" transform="rotate(${rot} ${cx} ${cy})"/>`
  }
  const leaf = (x, y, s, rot, fill) =>
    `<path d="M0,0 C${s * 0.5},${-s * 0.45} ${s * 1.1},${-s * 0.3} ${s * 1.4},0 C${s * 1.1},${s * 0.3} ${s * 0.5},${s * 0.45} 0,0Z" fill="${fill}" transform="translate(${x} ${y}) rotate(${rot})"/>`

  /* ── illustrations ───────────────────────────────────── */
  const ART = {
    plate(seed) {
      const r = rng(seed), bg = pick(r, [P[0], P[2], P[5]])
      let s = `<rect width="400" height="400" fill="${bg}"/>`
      s += `<circle cx="212" cy="214" r="160" fill="#000" opacity=".16"/>`
      s += `<circle cx="200" cy="200" r="160" fill="${P[1]}"/><circle cx="200" cy="200" r="122" fill="none" stroke="#000" stroke-opacity=".07" stroke-width="3"/>`
      const n = 3 + Math.floor(r() * 3)
      for (let i = 0; i < n; i++) {
        const a = r() * 6.28, d = r() * 40
        s += blob(200 + Math.cos(a) * d, 200 + Math.sin(a) * d, 34 + r() * 26, r, pick(r, [P[2], P[3], P[4], P[5]]), r() * 90)
      }
      for (let i = 0; i < 7; i++) s += leaf(150 + r() * 100, 150 + r() * 100, 16 + r() * 10, r() * 360, P[4])
      for (let i = 0; i < 14; i++) s += `<circle cx="${140 + r() * 120}" cy="${140 + r() * 120}" r="${2 + r() * 3}" fill="${pick(r, [P[1], P[3], '#fff'])}" opacity=".9"/>`
      s += `<rect x="372" y="60" width="10" height="280" rx="5" fill="${P[1]}" opacity=".85"/><rect x="18" y="80" width="10" height="250" rx="5" fill="${P[1]}" opacity=".85"/>`
      return svg(s)
    },
    bowl(seed) {
      const r = rng(seed)
      let s = `<rect width="400" height="400" fill="${P[5]}"/>`
      for (let i = 0; i < 18; i++) s += `<circle cx="${r() * 400}" cy="${r() * 400}" r="${3 + r() * 5}" fill="${P[2]}" opacity=".35"/>`
      s += `<circle cx="210" cy="212" r="150" fill="#000" opacity=".25"/><circle cx="200" cy="200" r="150" fill="${P[1]}"/><circle cx="200" cy="200" r="126" fill="${P[3]}"/>`
      s += blob(200, 200, 95, r, P[2], 20)
      s += `<path d="M150 190 C180 150 240 160 250 200 C258 236 210 250 190 226" fill="none" stroke="${P[1]}" stroke-width="9" stroke-linecap="round" opacity=".9"/>`
      for (let i = 0; i < 6; i++) s += leaf(160 + r() * 80, 170 + r() * 60, 22, r() * 360, P[4])
      for (let i = 0; i < 10; i++) s += `<circle cx="${130 + r() * 140}" cy="${130 + r() * 140}" r="3" fill="#7a1d0c"/>`
      return svg(s)
    },
    thali(seed) {
      const r = rng(seed)
      let s = `<rect width="400" height="400" fill="${P[2]}"/>`
      s += `<circle cx="210" cy="212" r="176" fill="#000" opacity=".2"/><circle cx="200" cy="200" r="176" fill="#d9d6cf"/><circle cx="200" cy="200" r="160" fill="#ebe8e1"/>`
      const cols = [P[3], P[4], P[5], '#e9b949', '#8a3b12', '#f4e7c8']
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * 6.28 - 1.2, x = 200 + Math.cos(a) * 108, y = 200 + Math.sin(a) * 108
        s += `<circle cx="${x + 3}" cy="${y + 4}" r="40" fill="#000" opacity=".12"/><circle cx="${x}" cy="${y}" r="40" fill="#cfcac0"/><circle cx="${x}" cy="${y}" r="32" fill="${cols[i]}"/>`
      }
      s += blob(200, 200, 46, r, '#fbf7ee', 0)
      for (let i = 0; i < 8; i++) s += leaf(185 + r() * 30, 185 + r() * 30, 10, r() * 360, P[4])
      return svg(s)
    },
    cup(seed) {
      const r = rng(seed), bg = pick(r, [P[0], P[2], P[1]])
      let s = `<rect width="400" height="400" fill="${bg}"/>`
      for (let i = 0; i < 9; i++) s += bean(r() * 400, r() * 400, 13, r() * 180, P[5], 0.55)
      s += `<circle cx="212" cy="214" r="150" fill="#000" opacity=".14"/><circle cx="200" cy="200" r="150" fill="${P[1]}"/><circle cx="200" cy="200" r="132" fill="none" stroke="#000" stroke-opacity=".06" stroke-width="3"/>`
      s += `<rect x="285" y="182" width="70" height="36" rx="18" fill="${P[1]}" stroke="#000" stroke-opacity=".08"/>`
      s += `<circle cx="200" cy="200" r="100" fill="${P[1]}" stroke="#000" stroke-opacity=".08" stroke-width="2"/><circle cx="200" cy="200" r="84" fill="${P[5]}"/><circle cx="200" cy="200" r="78" fill="${P[4]}"/>`
      s += `<path d="M200 248 C160 220 150 196 168 178 C182 166 196 172 200 186 C204 172 218 166 232 178 C250 196 240 220 200 248Z" fill="${P[1]}" opacity=".95"/>`
      s += `<path d="M200 186 L200 236" stroke="${P[4]}" stroke-width="3" opacity=".6"/>`
      return svg(s)
    },
    glass(seed) {
      const r = rng(seed)
      let s = `<rect width="400" height="400" fill="${pick(r, [P[2], P[3], P[0]])}"/>`
      s += `<ellipse cx="200" cy="350" rx="110" ry="16" fill="#000" opacity=".15"/>`
      s += `<path d="M130 90 L270 90 L252 345 L148 345Z" fill="#fff" opacity=".35"/>`
      s += `<path d="M140 180 L260 180 L252 345 L148 345Z" fill="${P[5]}"/>`
      s += `<path d="M138 150 L262 150 L260 186 L140 186Z" fill="${P[1]}"/>`
      for (let i = 0; i < 5; i++) s += `<rect x="${155 + r() * 70}" y="${200 + r() * 90}" width="26" height="26" rx="5" fill="#fff" opacity=".35" transform="rotate(${r() * 40} 200 260)"/>`
      s += `<rect x="215" y="40" width="12" height="160" rx="6" fill="${P[4]}" transform="rotate(14 220 120)"/>`
      s += `<path d="M130 90 L270 90" stroke="#fff" stroke-width="4" opacity=".7"/>`
      return svg(s)
    },
    beans(seed) {
      const r = rng(seed)
      let s = `<rect width="400" height="400" fill="${P[5]}"/>`
      for (let i = 0; i < 60; i++) s += bean(r() * 420 - 10, r() * 420 - 10, 16 + r() * 10, r() * 180, pick(r, [P[2], P[3], P[4]]), 1)
      return svg(s)
    },
    cake(seed) {
      const r = rng(seed)
      let s = `<rect width="400" height="400" fill="${pick(r, [P[0], P[2], P[1]])}"/>`
      s += `<circle cx="80" cy="80" r="36" fill="${P[1]}" opacity=".5"/><circle cx="340" cy="110" r="20" fill="${P[3]}" opacity=".4"/>`
      s += `<ellipse cx="200" cy="330" rx="150" ry="24" fill="${P[5]}" opacity=".25"/><ellipse cx="200" cy="322" rx="150" ry="22" fill="#fff"/>`
      s += `<rect x="90" y="220" width="220" height="100" rx="14" fill="${P[3]}"/><rect x="90" y="262" width="220" height="12" fill="${P[1]}"/>`
      s += `<rect x="118" y="150" width="164" height="80" rx="14" fill="${P[4]}"/><rect x="118" y="184" width="164" height="10" fill="${P[1]}"/>`
      s += `<path d="M118 160 Q118 146 132 146 L268 146 Q282 146 282 160 L282 176 Q272 196 262 176 Q252 200 240 176 Q228 194 216 176 Q204 202 192 176 Q180 194 168 176 Q156 200 144 176 Q132 194 118 176Z" fill="#fff"/>`
      s += `<circle cx="200" cy="132" r="16" fill="#c8102e"/><path d="M200 118 Q206 98 222 92" stroke="#3b5b2a" stroke-width="3" fill="none"/>`
      for (let i = 0; i < 18; i++) s += `<rect x="${100 + r() * 200}" y="${230 + r() * 80}" width="8" height="3" rx="1.5" fill="${pick(r, ['#fff', P[2], P[5]])}" transform="rotate(${r() * 180} 200 270)"/>`
      return svg(s)
    },
    donut(seed) {
      const r = rng(seed)
      let s = `<rect width="400" height="400" fill="${pick(r, [P[2], P[1], P[0]])}"/>`
      s += `<circle cx="212" cy="214" r="140" fill="#000" opacity=".14"/><circle cx="200" cy="200" r="140" fill="#d9a066"/>`
      let d = ''
      for (let i = 0; i <= 24; i++) { const a = (i / 24) * 6.28, rr = 122 + (i % 2 ? 10 : -6); d += `${i ? 'L' : 'M'}${200 + Math.cos(a) * rr},${200 + Math.sin(a) * rr}` }
      s += `<path d="${d}Z" fill="${P[3]}"/><circle cx="200" cy="200" r="46" fill="#c88a50"/><circle cx="200" cy="200" r="38" fill="${pick(r, [P[2], P[1]])}"/>`
      for (let i = 0; i < 40; i++) { const a = r() * 6.28, rr = 60 + r() * 60; s += `<rect x="${200 + Math.cos(a) * rr}" y="${200 + Math.sin(a) * rr}" width="12" height="4" rx="2" fill="${pick(r, ['#fff', P[4], P[5], '#ffd166'])}" transform="rotate(${r() * 180} ${200 + Math.cos(a) * rr} ${200 + Math.sin(a) * rr})"/>` }
      return svg(s)
    },
    macarons(seed) {
      const r = rng(seed)
      let s = `<rect width="400" height="400" fill="${P[1]}"/>`
      const cols = [P[2], P[3], P[4], '#f6d186', '#b8e0d2']
      for (let i = 0; i < 4; i++) {
        const y = 300 - i * 52, c = cols[(i + Math.floor(r() * 5)) % 5]
        s += `<ellipse cx="200" cy="${y + 18}" rx="96" ry="18" fill="#000" opacity=".06"/>`
        s += `<rect x="104" y="${y - 22}" width="192" height="26" rx="13" fill="${c}"/><rect x="112" y="${y + 2}" width="176" height="12" fill="#fff8ee"/><rect x="104" y="${y + 12}" width="192" height="24" rx="12" fill="${c}"/>`
      }
      return svg(s)
    },
    bread(seed) {
      const r = rng(seed)
      let s = `<rect width="400" height="400" fill="${pick(r, [P[0], P[2]])}"/>`
      s += `<rect x="40" y="250" width="320" height="110" rx="10" fill="${P[5]}" opacity=".2"/>`
      s += `<ellipse cx="200" cy="230" rx="150" ry="80" fill="#c98a4b"/><ellipse cx="200" cy="218" rx="140" ry="66" fill="#dca363"/>`
      for (let i = 0; i < 4; i++) s += `<path d="M${120 + i * 50} 180 Q${140 + i * 50} 215 ${130 + i * 50} 252" stroke="#f3d6a4" stroke-width="9" fill="none" stroke-linecap="round"/>`
      for (let i = 0; i < 30; i++) s += `<circle cx="${80 + r() * 240}" cy="${170 + r() * 110}" r="1.6" fill="#fff" opacity=".7"/>`
      return svg(s)
    },
    building(seed) {
      const r = rng(seed)
      let s = `<defs><linearGradient id="sk${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P[1]}"/><stop offset="1" stop-color="${P[0]}"/></linearGradient></defs><rect width="400" height="400" fill="url(#sk${seed})"/>`
      s += `<circle cx="320" cy="90" r="34" fill="${P[3]}" opacity=".8"/>`
      s += `<rect x="70" y="110" width="260" height="290" fill="${P[2]}"/><rect x="62" y="100" width="276" height="16" fill="${P[5]}"/>`
      for (let row = 0; row < 4; row++) for (let col = 0; col < 4; col++) {
        const x = 92 + col * 58, y = 132 + row * 52
        s += `<rect x="${x}" y="${y}" width="40" height="34" rx="${row === 0 ? 20 : 3}" fill="${r() > 0.55 ? P[3] : P[5]}" opacity="${r() > 0.55 ? 0.95 : 0.55}"/>`
      }
      s += `<path d="M168 400 L168 350 Q200 318 232 350 L232 400Z" fill="${P[5]}"/><rect x="150" y="334" width="100" height="10" fill="${P[4]}"/>`
      s += `<circle cx="96" cy="384" r="22" fill="${P[4]}"/><circle cx="304" cy="384" r="22" fill="${P[4]}"/>`
      return svg(s)
    },
    mountain(seed) {
      const r = rng(seed)
      let s = `<defs><linearGradient id="mt${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P[1]}"/><stop offset="1" stop-color="${P[0]}"/></linearGradient></defs><rect width="400" height="400" fill="url(#mt${seed})"/>`
      s += `<circle cx="${110 + r() * 180}" cy="120" r="40" fill="${P[3]}" opacity=".9"/>`
      s += `<path d="M0 260 L80 170 L140 220 L220 120 L300 210 L350 160 L400 210 L400 400 L0 400Z" fill="${P[4]}" opacity=".55"/>`
      s += `<path d="M0 300 L70 240 L150 290 L240 210 L330 280 L400 240 L400 400 L0 400Z" fill="${P[2]}"/>`
      s += `<path d="M0 340 Q120 300 220 340 T400 330 L400 400 L0 400Z" fill="${P[5]}"/>`
      for (let i = 0; i < 9; i++) { const x = r() * 400, y = 330 + r() * 30, h = 30 + r() * 26; s += `<path d="M${x} ${y - h} L${x + 12} ${y} L${x - 12} ${y}Z" fill="${P[5]}"/><path d="M${x} ${y - h} L${x + 12} ${y} L${x - 12} ${y}Z" fill="#000" opacity=".15"/>` }
      return svg(s)
    },
    sea(seed) {
      const r = rng(seed)
      let s = `<defs><linearGradient id="se${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P[1]}"/><stop offset=".6" stop-color="${P[0]}"/></linearGradient></defs><rect width="400" height="400" fill="url(#se${seed})"/>`
      s += `<circle cx="${140 + r() * 120}" cy="210" r="56" fill="${P[3]}" opacity=".9"/>`
      s += `<rect y="220" width="400" height="180" fill="${P[2]}"/>`
      for (let i = 0; i < 7; i++) s += `<path d="M0 ${240 + i * 24} Q50 ${232 + i * 24} 100 ${240 + i * 24} T200 ${240 + i * 24} T300 ${240 + i * 24} T400 ${240 + i * 24}" stroke="${P[1]}" stroke-width="2.5" fill="none" opacity="${0.5 - i * 0.05}"/>`
      s += `<rect x="${160 + r() * 60}" y="226" width="50" height="5" rx="2" fill="${P[3]}" opacity=".7"/>`
      s += `<path d="M60 230 L84 230 L80 238 L64 238Z M72 230 L72 206 L86 226Z" fill="${P[5]}"/>`
      return svg(s)
    },
    palm(seed) {
      const r = rng(seed)
      let s = `<rect width="400" height="400" fill="${P[1]}"/><circle cx="${230 + r() * 60}" cy="150" r="80" fill="${P[3]}"/>`
      s += `<path d="M0 320 Q200 280 400 320 L400 400 L0 400Z" fill="#f1dcb5"/><path d="M0 335 Q200 300 400 340 L400 345 Q200 310 0 340Z" fill="${P[0]}" opacity=".6"/>`
      s += `<path d="M120 400 Q112 260 150 150" stroke="${P[5]}" stroke-width="14" fill="none" stroke-linecap="round"/>`
      const fr = (rot, len) => `<path d="M0 0 Q${len * 0.5} ${-len * 0.35} ${len} ${len * 0.1} Q${len * 0.5} ${-len * 0.1} 0 0Z" fill="${P[4]}" transform="translate(150 150) rotate(${rot})"/>`
      ;[-160, -120, -80, -30, 10, 50].forEach((a) => (s += fr(a, 110 + r() * 30)))
      s += `<path d="M300 400 Q296 310 318 250" stroke="${P[5]}" stroke-width="9" fill="none"/>`
      ;[-150, -100, -50, 0, 40].forEach((a) => (s += `<path d="M0 0 Q35 -25 70 6 Q35 -6 0 0Z" fill="${P[2]}" transform="translate(318 250) rotate(${a})"/>`))
      return svg(s)
    },
    room(seed) {
      const r = rng(seed)
      let s = `<rect width="400" height="400" fill="${P[1]}"/><rect y="300" width="400" height="100" fill="${P[0]}"/>`
      s += `<rect x="150" y="70" width="100" height="72" rx="4" fill="${P[2]}" opacity=".9"/><rect x="158" y="78" width="84" height="56" fill="${pick(r, [P[3], P[4]])}" opacity=".8"/>`
      s += `<rect x="80" y="170" width="240" height="90" rx="16" fill="${P[5]}"/>`
      s += `<rect x="70" y="248" width="260" height="62" rx="10" fill="#fff"/><rect x="70" y="272" width="260" height="38" rx="8" fill="${P[2]}"/>`
      s += `<rect x="104" y="226" width="80" height="34" rx="14" fill="#fff" stroke="#000" stroke-opacity=".06"/><rect x="216" y="226" width="80" height="34" rx="14" fill="#fff" stroke="#000" stroke-opacity=".06"/>`
      s += `<rect x="20" y="250" width="40" height="56" rx="4" fill="${P[5]}" opacity=".7"/><path d="M28 210 L52 210 L58 240 L22 240Z" fill="${P[3]}"/><rect x="38" y="240" width="4" height="12" fill="${P[5]}"/>`
      s += `<rect x="342" y="250" width="40" height="56" rx="4" fill="${P[5]}" opacity=".7"/>`
      for (let i = 0; i < 5; i++) s += leaf(362, 248, 22, -150 + i * 30, P[4])
      return svg(s)
    },
    willow(seed) {
      const r = rng(seed)
      let s = `<rect width="400" height="400" fill="${P[1]}"/><circle cx="90" cy="90" r="30" fill="${P[3]}" opacity=".8"/>`
      s += `<path d="M0 300 Q200 250 400 290 L400 400 L0 400Z" fill="${P[2]}"/>`
      s += `<path d="M230 300 L230 230 L290 190 L350 230 L350 300Z" fill="${P[0]}"/><path d="M220 234 L290 182 L360 234" stroke="${P[5]}" stroke-width="12" fill="none" stroke-linejoin="round"/>`
      s += `<rect x="252" y="246" width="26" height="24" fill="${P[3]}"/><rect x="300" y="246" width="26" height="24" fill="${P[3]}"/><rect x="278" y="270" width="22" height="30" fill="${P[5]}"/>`
      s += `<path d="M120 310 Q116 230 128 170" stroke="${P[5]}" stroke-width="12" fill="none"/>`
      s += `<ellipse cx="128" cy="160" rx="80" ry="52" fill="${P[4]}"/>`
      for (let i = 0; i < 26; i++) { const x = 56 + i * 5.6 + r() * 4; s += `<path d="M${x} ${150 + r() * 20} Q${x - 6} ${210} ${x + (r() - 0.5) * 10} ${240 + r() * 40}" stroke="${P[4]}" stroke-width="3" fill="none" opacity=".9"/>` }
      return svg(s)
    },
    pattern(seed) {
      const r = rng(seed)
      let s = `<rect width="400" height="400" fill="${P[2]}"/>`
      for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) s += `<circle cx="${40 + x * 80}" cy="${40 + y * 80}" r="${18 + r() * 14}" fill="${pick(r, [P[1], P[3], P[4]])}" opacity=".7"/>`
      return svg(s)
    },
  }
  function bean(x, y, s, rot, fill, op) {
    return `<g transform="translate(${x} ${y}) rotate(${rot})" opacity="${op}"><ellipse rx="${s}" ry="${s * 0.68}" fill="${fill}"/><path d="M${-s * 0.8} 0 Q0 ${-s * 0.3} ${s * 0.8} 0" stroke="#000" stroke-opacity=".35" stroke-width="2" fill="none"/></g>`
  }
  // A slot can be a real photo ({ src, alt }) or the name of a drawn illustration.
  const art = (kind, seed = 1) => {
    if (kind && typeof kind === 'object' && kind.src) {
      const eager = seed < 30 // hero images load first
      return `<img class="photo" src="${esc(kind.src)}" alt="${esc(kind.alt || '')}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`
    }
    return (ART[kind] || ART.pattern)(seed)
  }

  /* ── icons (stroke) ──────────────────────────────────── */
  const IC = {
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    wifi: '<path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M2 9a15 15 0 0 1 20 0"/><circle cx="12" cy="19.5" r=".8"/>',
    pool: '<path d="M2 19c2 0 2-1.5 4-1.5S8 19 10 19s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5M8 15V6a2 2 0 0 1 4 0M14 15V6a2 2 0 0 1 4 0M8 10h6"/>',
    coffee: '<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',
    car: '<rect x="3" y="11" width="18" height="6" rx="2"/><path d="M5 11l2-5h10l2 5"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/>',
    leaf: '<path d="M5 19c0-9 6-14 15-14 0 9-5 15-14 15M5 19l8-8"/>',
    snow: '<path d="M12 3v18M3 12h18M5.6 5.6l12.8 12.8M18.4 5.6 5.6 18.4"/>',
    food: '<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M16 3c-2 1-3 4-3 7h3v11"/>',
    bed: '<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-8v3"/><circle cx="6.5" cy="10.5" r="1.5"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2-6-2zM9 4v14M15 6v14"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',
    spa: '<path d="M12 21c-5 0-8-3-8-7 3 0 6 1 8 4 2-3 5-4 8-4 0 4-3 7-8 7zM12 18c-2-3-2-7 0-12 2 5 2 9 0 12z"/>',
    cake: '<path d="M4 21h16M5 21v-7h14v7M5 16c2 1 3-1 4.5 0s2.5 1 3.5 0 2.5-1 4 0 2 1 2 0M12 11V8"/><circle cx="12" cy="6" r="1"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
    bike: '<circle cx="6" cy="17" r="3.5"/><circle cx="18" cy="17" r="3.5"/><path d="M6 17l4-8h5l3 8M10 9 8 6H6M14 9l-2 8"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  }
  const icon = (k) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[k] || IC.star}</svg>`

  /* ── theme ───────────────────────────────────────────── */
  function applyTheme() {
    const t = D.theme, f = D.fonts, root = document.documentElement.style
    const vars = {
      '--bg': t.bg, '--surface': t.surface, '--card': t.card || t.bg, '--ink': t.ink, '--muted': t.muted, '--line': t.line,
      '--accent': t.accent, '--accent-ink': t.accentInk, '--hero-bg': t.heroBg || t.bg, '--hero-ink': t.heroInk || t.ink,
      '--hero-accent': t.heroAccent || t.accent, '--footer-bg': t.footerBg || t.ink, '--footer-ink': t.footerInk || t.bg,
      '--radius': t.radius || '18px', '--btn-radius': t.btnRadius || '999px', '--display': `"${f.display}"`, '--body': `"${f.body}"`,
      '--display-weight': f.weight || 600, '--display-case': f.upper ? 'uppercase' : 'none', '--display-spacing': f.spacing || '-0.01em',
    }
    if (t.heroShade) vars['--hero-shade'] = t.heroShade
    Object.entries(vars).forEach(([k, v]) => root.setProperty(k, v))
    const fam = [f.display, f.body].filter((v, i, a) => a.indexOf(v) === i)
      .map((n) => `family=${n.replace(/ /g, '+')}:${f.axes?.[n] || 'wght@400;500;600;700'}`).join('&')
    const link = document.createElement('link')
    link.rel = 'stylesheet'
    link.href = `https://fonts.googleapis.com/css2?${fam}&display=swap`
    document.head.appendChild(link)
    document.title = `${D.name} | ${D.tagline}`
    const m = document.createElement('meta'); m.name = 'description'; m.content = `${D.name}: ${D.hero.text}`; document.head.appendChild(m)
    const tc = document.createElement('meta'); tc.name = 'theme-color'; tc.content = t.heroBg || t.bg; document.head.appendChild(tc)
  }

  /* ── sections ────────────────────────────────────────── */
  const navLinks = () => D.nav.map(([label, id]) => `<a href="#${id}">${esc(label)}</a>`).join('')
  const ribbon = () =>
    `<div class="ribbon"><span class="long">Concept demo website for a fictional business, designed &amp; developed by Rohid Baig.</span><span class="short">Concept demo by Rohid Baig</span><a href="${PORTFOLIO}" target="_top">Back to portfolio</a></div>`
  const header = (overHero) => `
    <header class="hdr${overHero ? ' on-hero' : ''}" id="hdr"><div class="wrap">
      <a class="logo" href="#top">${D.logoMark ? `<i>${esc(D.logoMark)}</i>` : ''}${esc(D.name)}</a>
      <nav class="nav" aria-label="Main">${navLinks()}</nav>
      <a class="btn btn-a btn-sm cta" href="#${D.cta[1]}">${esc(D.cta[0])}</a>
      <button class="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span><span></span></button>
    </div></header>`

  const heroText = (h) => `
    <span class="eyebrow">${esc(h.eyebrow)}</span>
    <h1>${h.title}</h1>
    <p class="lead">${esc(h.text)}</p>
    <div class="ctas">
      <a class="btn btn-a" href="#${h.primary[1]}">${esc(h.primary[0])}</a>
      <a class="btn btn-o" href="#${h.secondary[1]}">${esc(h.secondary[0])}</a>
    </div>`

  function hero() {
    const h = D.hero, a = h.art || [], L = D.layout
    if (L === 'full')
      return `<section class="hero hero-full" id="top"><div class="bgart">${art(a[0], 7)}</div><div class="shade"></div><div class="wrap">${heroText(h)}</div></section>`
    if (L === 'centered')
      return `<section class="hero hero-centered" id="top"><div class="wrap">${heroText(h)}<div class="strip">${a.slice(0, 3).map((k, i) => `<div>${art(k, 11 + i)}</div>`).join('')}</div></div></section>`
    if (L === 'editorial')
      return `<section class="hero hero-editorial" id="top"><div class="wrap">
        <span class="eyebrow">${esc(h.eyebrow)}</span><h1 style="margin-top:18px">${h.title}</h1>
        <div class="ed-row"><p class="lead" style="margin-top:0">${esc(h.text)}</p>
        <div class="ctas" style="margin-top:0;justify-content:flex-end"><a class="btn btn-a" href="#${h.primary[1]}">${esc(h.primary[0])}</a><a class="btn btn-o" href="#${h.secondary[1]}">${esc(h.secondary[0])}</a></div></div>
        <div class="ed-art">${a.slice(0, 3).map((k, i) => `<div>${art(k, 21 + i)}</div>`).join('')}</div></div></section>`
    return `<section class="hero hero-split" id="top"><div class="wrap"><div>${heroText(h)}</div><div class="frame ${h.shape || 'arch'}">${art(a[0], 5)}</div></div></section>`
  }

  function bookbar() {
    return `<div class="bookbar"><div class="wrap"><form data-demo>
      <label>Check in<input type="date" required></label>
      <label>Check out<input type="date" required></label>
      <label>Guests<select><option>1 adult</option><option selected>2 adults</option><option>2 adults, 1 child</option><option>Family (4)</option></select></label>
      <button class="btn btn-a" type="submit">Check availability</button>
      <p class="note" hidden role="status"></p></form></div></div>`
  }

  const head = (s, center) =>
    `<div class="head${center ? ' center' : ''}"><span class="eyebrow">${esc(s.eyebrow)}</span><h2>${s.title}</h2>${s.text ? `<p>${esc(s.text)}</p>` : ''}</div>`

  function intro() {
    const s = D.intro
    return `<section class="sec" id="${s.id || 'about'}"><div class="wrap intro">
      <div class="frame ${s.shape || 'rounded'}">${art(s.art, 31)}</div>
      <div><span class="eyebrow">${esc(s.eyebrow)}</span><h2 style="font-size:clamp(32px,4vw,52px);margin-top:12px">${s.title}</h2>
      <p class="body">${esc(s.text)}</p>
      ${s.stats ? `<div class="stats">${s.stats.map(([v, l]) => `<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('')}</div>` : ''}</div>
    </div></section>`
  }

  function cards() {
    const s = D.cards
    return `<section class="sec ${s.tone || 'alt'}" id="${s.id}"><div class="wrap">${head(s, s.center)}
      <div class="cards">${s.items.map((c, i) => `
        <article class="card"><div class="art">${art(c.art, 40 + i)}</div><div class="body">
          <h3>${esc(c.name)}</h3><p>${esc(c.text)}</p>
          ${c.chips ? `<div class="chips">${c.chips.map((x) => `<span>${esc(x)}</span>`).join('')}</div>` : ''}
          ${c.price ? `<div class="row"><span>${esc(c.meta || '')}</span><span class="price">${esc(c.price)}</span></div>` : ''}
        </div></article>`).join('')}</div></div></section>`
  }

  function menu() {
    const s = D.menu
    return `<section class="sec ${s.tone || ''}" id="${s.id || 'menu'}"><div class="wrap">${head(s, s.center)}
      <div class="tabs" role="tablist">${s.groups.map((g, i) => `<button class="tab" role="tab" aria-selected="${i === 0}" data-tab="${i}">${esc(g.name)}</button>`).join('')}</div>
      ${s.groups.map((g, i) => `<div class="panel menu-list" data-panel="${i}"${i ? ' hidden' : ''}>${g.items.map(([n, d, p, tag]) => `
        <div class="item"><div class="top"><h4>${esc(n)}${tag ? `<span class="tag">${esc(tag)}</span>` : ''}</h4><span class="dots"></span><span class="p">${esc(p)}</span></div><p>${esc(d)}</p></div>`).join('')}</div>`).join('')}
    </div></section>`
  }

  function amenities() {
    const s = D.amenities
    return `<section class="sec" id="${s.id || 'amenities'}"><div class="wrap">${head(s, s.center)}
      <div class="amen">${s.items.map(([ic, t, d]) => `<div>${icon(ic)}<h4>${esc(t)}</h4><p>${esc(d)}</p></div>`).join('')}</div></div></section>`
  }

  function gallery() {
    const s = D.gallery
    return `<section class="sec ${s.tone || 'alt'}" id="${s.id || 'gallery'}"><div class="wrap">${head(s, s.center)}
      <div class="gallery">${s.items.map(([k, label], i) => `<div>${art(k, 60 + i)}${label ? `<span>${esc(label)}</span>` : ''}</div>`).join('')}</div></div></section>`
  }

  function band() {
    const s = D.band
    return `<section class="band"><div class="wrap"><h2>${s.title}</h2>${s.text ? `<p>${esc(s.text)}</p>` : ''}${s.cta ? `<a class="btn" href="#${s.cta[1]}">${esc(s.cta[0])}</a>` : ''}</div></section>`
  }

  const field = (f) => {
    const [label, type, opts] = f
    const id = 'f' + Math.random().toString(36).slice(2, 8)
    const full = type === 'textarea' || f[3] === 'full'
    let input
    if (type === 'select') input = `<select id="${id}">${opts.map((o) => `<option>${esc(o)}</option>`).join('')}</select>`
    else if (type === 'textarea') input = `<textarea id="${id}" rows="3" placeholder="${esc(opts || '')}"></textarea>`
    else input = `<input id="${id}" type="${type}" ${type !== 'text' || label === 'Name' ? 'required' : ''} placeholder="${esc(opts || '')}">`
    return `<div class="${full ? 'full' : ''}"><label for="${id}">${esc(label)}</label>${input}</div>`
  }

  function reserve() {
    const s = D.reserve
    return `<section class="sec ${s.tone || ''}" id="${s.id || 'reserve'}"><div class="wrap reserve">
      <div>${head(s)}<div class="info">${D.info.map(([ic, t, d]) => `<div>${icon(ic)}<div><b>${esc(t)}</b><span>${esc(d)}</span></div></div>`).join('')}</div></div>
      <form class="form" data-demo><h3>${esc(s.formTitle)}</h3><div class="grid2">${s.fields.map(field).join('')}</div>
        <button class="btn btn-a" type="submit">${esc(s.button)}</button><p class="note" hidden role="status"></p></form>
    </div></section>`
  }

  function credits() {
    if (!D.credits || !D.credits.length) return ''
    return `<details class="credits"><summary>Photo credits</summary><ul>${D.credits.map((c) => `<li><a href="${esc(c.page)}" target="_blank" rel="noopener noreferrer">${esc(c.title)}</a> by ${esc(c.artist)}, ${esc(c.license)}</li>`).join('')}</ul></details>`
  }
  function footer() {
    const y = new Date().getFullYear()
    return `<footer class="ftr"><div class="wrap"><div class="cols">
      <div><div class="logo">${D.logoMark ? `<i>${esc(D.logoMark)}</i>` : ''}${esc(D.name)}</div><p>${esc(D.footerText || D.tagline)}</p></div>
      <div><h5>Visit</h5><ul>${D.info.slice(0, 2).map(([, , d]) => `<li>${esc(d)}</li>`).join('')}</ul></div>
      <div><h5>Explore</h5><ul>${D.nav.map(([l, id]) => `<li><a href="#${id}">${esc(l)}</a></li>`).join('')}</ul></div>
      <div><h5>Follow</h5><ul><li>Instagram</li><li>Facebook</li><li>Google Maps</li></ul></div>
    </div><div class="bottom"><span>© ${y} ${esc(D.name)}. Fictional business, concept demo.</span><a href="${PORTFOLIO}" target="_top">Website by Rohid Baig</a></div>${credits()}</div></footer>`
  }

  const RENDER = { hero, bookbar, intro, cards, menu, amenities, gallery, band, reserve }

  /* ── mount ───────────────────────────────────────────── */
  applyTheme()
  const overHero = D.layout === 'full'
  document.body.innerHTML = ribbon() + header(overHero) + '<main>' + D.sections.map((k) => RENDER[k]()).join('') + '</main>' + footer()

  // mobile nav
  const hdr = document.getElementById('hdr'), burger = hdr.querySelector('.burger')
  burger.addEventListener('click', () => {
    const open = hdr.classList.toggle('open')
    burger.setAttribute('aria-expanded', open)
  })
  hdr.querySelectorAll('.nav a').forEach((a) => a.addEventListener('click', () => hdr.classList.remove('open')))
  if (overHero) {
    const onScroll = () => hdr.classList.toggle('stuck', window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll()
  }

  // menu tabs
  document.querySelectorAll('.tabs').forEach((tabs) => {
    const sec = tabs.parentElement
    tabs.addEventListener('click', (e) => {
      const b = e.target.closest('.tab'); if (!b) return
      tabs.querySelectorAll('.tab').forEach((t) => t.setAttribute('aria-selected', t === b))
      sec.querySelectorAll('.panel').forEach((p) => (p.hidden = p.dataset.panel !== b.dataset.tab))
    })
  })

  // demo forms: honest, never pretend to send
  document.querySelectorAll('form[data-demo]').forEach((f) => {
    f.addEventListener('submit', (e) => {
      e.preventDefault()
      const n = f.querySelector('.note')
      n.textContent = 'This is a demo website, so this form is not connected and nothing was sent. On a live site it would go straight to the business.'
      n.hidden = false
    })
  })
})()
