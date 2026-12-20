/* Food illustrations for the hand-built demos, drawn in SVG (no stock photos).
   Use in HTML:  <div data-art="plate:paneer:#efe6d6"></div>
   spec = name[:variant][:background]. Also callable: Art.draw(spec), Art.burger(layers). */
(function () {
  let uid = 0
  const rng = (seed) => () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 }
  const svg = (inner, defs = '', vb = '0 0 400 400', par = 'xMidYMid slice') =>
    `<svg viewBox="${vb}" preserveAspectRatio="${par}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><defs>${defs}</defs>${inner}</svg>`
  const shadowF = (id, dy = 12, sd = 14, op = 0.3) => `<filter id="${id}" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="${dy}" stdDeviation="${sd}" flood-color="#1a0d05" flood-opacity="${op}"/></filter>`
  const rad = (id, stops, cx = '42%', cy = '38%') => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="70%">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</radialGradient>`
  const lin = (id, stops, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`
  const leaf = (x, y, s, rot, fill, vein = true) =>
    `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0,0 C${s * .45},${-s * .42} ${s * 1.05},${-s * .32} ${s * 1.4},0 C${s * 1.05},${s * .32} ${s * .45},${s * .42} 0,0Z" fill="${fill}"/>${vein ? `<path d="M2,0 L${s * 1.25},0" stroke="#000" stroke-opacity=".18" stroke-width="1"/>` : ''}</g>`
  const blob = (cx, cy, r, R, fill, rot = 0, n = 9, j = 0.4) => {
    const p = []
    for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2, rr = r * (1 - j / 2 + R() * j); p.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr]) }
    let d = `M${(p[0][0] + p[n - 1][0]) / 2},${(p[0][1] + p[n - 1][1]) / 2}`
    for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n]; d += ` Q${a[0].toFixed(1)},${a[1].toFixed(1)} ${((a[0] + b[0]) / 2).toFixed(1)},${((a[1] + b[1]) / 2).toFixed(1)}` }
    return `<path d="${d}Z" fill="${fill}" transform="rotate(${rot} ${cx} ${cy})"/>`
  }
  const bgRect = (bg) => `<rect width="400" height="400" fill="${bg}"/>`
  const linen = (bg, R) => {
    let s = bgRect(bg)
    for (let i = 0; i < 26; i++) s += `<circle cx="${R() * 400}" cy="${R() * 400}" r="${40 + R() * 90}" fill="#fff" opacity="${0.008 + R() * 0.012}"/>`
    return s
  }
  function plateBase(id, R = 150, c = '#fbf7f0', cx = 200, cy = 200) {
    const d = shadowF(`s${id}`) + rad(`p${id}`, [[0, '#ffffff'], [0.6, c], [1, '#ded6c8']])
    const s = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="url(#p${id})" filter="url(#s${id})"/><circle cx="${cx}" cy="${cy}" r="${R * 0.74}" fill="${c}" stroke="#000" stroke-opacity=".06" stroke-width="3"/><path d="M${cx - R * 0.62} ${cy - R * 0.55} A${R * 0.86} ${R * 0.86} 0 0 1 ${cx + R * 0.2} ${cy - R * 0.84}" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>`
    return { d, s }
  }
  const micro = (R, x, y, spread, n = 10) => {
    let s = ''
    for (let i = 0; i < n; i++) s += leaf(x + (R() - 0.5) * spread, y + (R() - 0.5) * spread, 9 + R() * 8, R() * 360, ['#5f8f3a', '#7cae4a', '#4a7a2c'][i % 3], false)
    return s
  }

  const A = {}

  /* ── plated dishes (top-down) ─────────────────────── */
  A.plate = (variant = 'paneer', bg = '#e9e1d3', seed = 3) => {
    const R = rng(seed), id = ++uid
    const base = plateBase(id)
    let food = ''
    if (variant === 'paneer') {
      food += `<path d="M120 250 C160 300 260 300 290 230" stroke="#6b3a1c" stroke-width="16" fill="none" stroke-linecap="round" opacity=".85"/>`
      food += blob(232, 228, 34, R, '#f3ead6', 10)
      ;[[165, 175, -18], [205, 160, 8], [178, 214, 22]].forEach(([x, y, r]) => {
        food += `<g transform="rotate(${r} ${x} ${y})"><rect x="${x - 30}" y="${y - 22}" width="60" height="44" rx="9" fill="#e7b25c"/><rect x="${x - 30}" y="${y - 22}" width="60" height="44" rx="9" fill="url(#gr${id})" opacity=".55"/>${[-14, 0, 14].map((o) => `<path d="M${x - 24} ${y + o - 6} L${x + 24} ${y + o + 6}" stroke="#5a2e12" stroke-width="4" stroke-linecap="round" opacity=".75"/>`).join('')}</g>`
      })
      ;['#d6322a', '#f2b51f', '#d6322a'].forEach((c, i) => (food += `<path d="M${238 + i * 10} ${150 + i * 6} q30 10 40 40" stroke="${c}" stroke-width="10" fill="none" stroke-linecap="round"/>`))
      food += micro(R, 200, 200, 90, 9)
      base.d += rad(`gr${id}`, [[0, '#fff3c8'], [1, '#b8741f']])
    } else if (variant === 'pasta') {
      for (let i = 0; i < 26; i++) food += `<path d="M${200 + Math.cos(i) * 18} ${200 + Math.sin(i) * 18} q${(R() - .5) * 180} ${(R() - .5) * 180} ${(R() - .5) * 160} ${(R() - .5) * 160}" stroke="${i % 2 ? '#f0cf7a' : '#e6bd5c'}" stroke-width="7" fill="none" stroke-linecap="round"/>`
      for (let i = 0; i < 5; i++) { const a = R() * 6.28, x = 200 + Math.cos(a) * 60, y = 200 + Math.sin(a) * 60; food += `<circle cx="${x}" cy="${y}" r="14" fill="#d8291e"/><circle cx="${x - 3}" cy="${y - 4}" r="4" fill="#fff" opacity=".35"/>` }
      for (let i = 0; i < 4; i++) food += leaf(170 + R() * 60, 170 + R() * 60, 26, R() * 360, '#3f7d2a')
      for (let i = 0; i < 14; i++) food += `<rect x="${150 + R() * 100}" y="${150 + R() * 100}" width="10" height="5" rx="1" fill="#fbf2d5" transform="rotate(${R() * 180} 200 200)"/>`
    } else if (variant === 'salad') {
      for (let i = 0; i < 22; i++) food += leaf(130 + R() * 140, 130 + R() * 140, 30 + R() * 20, R() * 360, ['#7fb24a', '#5c9535', '#a6c95b', '#3f7d2a'][i % 4])
      for (let i = 0; i < 8; i++) food += `<rect x="${150 + R() * 100}" y="${150 + R() * 100}" width="18" height="18" rx="3" fill="#fbfaf3" stroke="#e8e3d2"/>`
      for (let i = 0; i < 6; i++) food += `<ellipse cx="${150 + R() * 100}" cy="${150 + R() * 100}" rx="9" ry="7" fill="#2d2420"/>`
      for (let i = 0; i < 5; i++) { const x = 150 + R() * 100, y = 150 + R() * 100; food += `<path d="M${x - 14} ${y} a14 14 0 0 1 28 0z" fill="#e2342a" transform="rotate(${R() * 360} ${x} ${y})"/>` }
    } else if (variant === 'cheesecake') {
      food += `<path d="M135 255 L290 185 L270 290 Z" fill="#f6e3b8"/><path d="M135 255 L290 185 L282 215 L148 268Z" fill="#5a2b12"/><path d="M135 255 L290 185" stroke="#2e1408" stroke-width="5"/>`
      food += `<path d="M120 300 C170 320 240 318 300 296" stroke="#8c1730" stroke-width="12" fill="none" stroke-linecap="round"/>`
      for (let i = 0; i < 7; i++) food += `<circle cx="${130 + R() * 160}" cy="${290 + R() * 30}" r="${6 + R() * 5}" fill="${i % 2 ? '#6d1027' : '#a0122e'}"/>`
      food += leaf(250, 150, 22, -30, '#3f7d2a') + leaf(252, 150, 22, 30, '#4f8f35')
    } else if (variant === 'steak') {
      food += blob(195, 205, 70, R, '#6e2d17', 0, 10, 0.25) + blob(190, 198, 58, R, '#8a3a1e', 0, 10, 0.2)
      for (let i = -2; i <= 2; i++) food += `<path d="M${150 + i * 18} 150 L${210 + i * 18} 260" stroke="#2c1208" stroke-width="6" opacity=".7"/>`
      food += blob(275, 160, 30, R, '#f3e7c9', 0) + micro(R, 270, 260, 50, 8)
      for (let i = 0; i < 9; i++) food += `<circle cx="${120 + R() * 40}" cy="${240 + R() * 50}" r="10" fill="#4e8a2f"/>`
    }
    return svg(linen(bg, R) + base.s + food, base.d)
  }

  /* ── bowls ─────────────────────────────────────────── */
  A.bowl = (variant = 'ramen', bg = '#2b2622', seed = 5) => {
    const R = rng(seed), id = ++uid
    let d = shadowF(`s${id}`, 14, 16, 0.45) + rad(`b${id}`, [[0, '#3b3734'], [1, '#141211']])
    let s = linen(bg, R) + `<circle cx="200" cy="200" r="156" fill="url(#b${id})" filter="url(#s${id})"/><circle cx="200" cy="200" r="132" fill="#c98a3c"/>`
    if (variant === 'ramen') {
      d += rad(`br${id}`, [[0, '#f0c27a'], [1, '#b8742b']])
      s += `<circle cx="200" cy="200" r="132" fill="url(#br${id})"/>`
      for (let i = 0; i < 14; i++) s += `<path d="M${110 + i * 6} ${250 - i * 2} q20 -20 40 0 t40 0 t40 0" stroke="#f5dd96" stroke-width="6" fill="none" stroke-linecap="round"/>`
      ;[[155, 165], [205, 150]].forEach(([x, y]) => (s += `<ellipse cx="${x}" cy="${y}" rx="28" ry="22" fill="#fffaf0"/><circle cx="${x + 2}" cy="${y}" r="13" fill="#f29a1d"/><circle cx="${x - 2}" cy="${y - 3}" r="4" fill="#fff" opacity=".5"/>`))
      s += `<rect x="248" y="130" width="40" height="70" rx="3" fill="#1c2a1c" transform="rotate(18 268 165)"/>`
      for (let i = 0; i < 12; i++) s += `<circle cx="${170 + R() * 110}" cy="${200 + R() * 70}" r="${4 + R() * 4}" fill="#5aa13a"/>`
      for (let i = 0; i < 18; i++) s += `<circle cx="${110 + R() * 180}" cy="${110 + R() * 180}" r="${2 + R() * 3}" fill="#b5260f" opacity=".85"/>`
    } else {
      const curries = { butter: ['#e0702a', '#b6461a'], palak: ['#4f7d2b', '#2f561a'], dal: ['#6a3a1d', '#3e1f0c'], chettinad: ['#9c3a12', '#5e1e06'], moilee: ['#f2c66b', '#d69a32'] }
      const [c1, c2] = curries[variant] || curries.butter
      d += rad(`c${id}`, [[0, c1], [1, c2]])
      d += rad(`cu${id}`, [[0, '#f4c27c'], [0.7, '#b5652b'], [1, '#7a3a14']])
      s = linen(bg, R) + `<circle cx="200" cy="200" r="150" fill="url(#cu${id})" filter="url(#s${id})"/><circle cx="200" cy="200" r="128" fill="url(#c${id})"/>`
      for (let i = 0; i < 16; i++) s += `<circle cx="${110 + R() * 180}" cy="${110 + R() * 180}" r="${3 + R() * 7}" fill="#ffd36b" opacity=".35"/>`
      if (variant !== 'palak') s += `<path d="M140 190 C170 140 250 150 262 200 C270 240 210 262 186 232 C170 212 196 196 214 206" stroke="#fdf3df" stroke-width="9" fill="none" stroke-linecap="round" opacity=".9"/>`
      else for (let i = 0; i < 9; i++) s += `<rect x="${150 + R() * 90}" y="${150 + R() * 90}" width="20" height="20" rx="4" fill="#fbf4e2"/>`
      for (let i = 0; i < 10; i++) s += leaf(150 + R() * 100, 150 + R() * 100, 16, R() * 360, '#3d7a25')
      s += `<path d="M300 90 C330 60 360 70 370 90" stroke="#c87b33" stroke-width="12" fill="none" stroke-linecap="round"/>`
    }
    return svg(s, d)
  }

  A.thali = (bg = '#4a1414', seed = 7) => {
    const R = rng(seed), id = ++uid
    let d = shadowF(`s${id}`, 14, 16, 0.4) + rad(`t${id}`, [[0, '#f7f5f0'], [0.8, '#cfcac1'], [1, '#9e978c']]) + rad(`k${id}`, [[0, '#efece6'], [1, '#a9a297']])
    let s = linen(bg, R) + `<circle cx="200" cy="200" r="180" fill="url(#t${id})" filter="url(#s${id})"/><circle cx="200" cy="200" r="164" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2"/>`
    const fills = ['#d9682a', '#f0c23a', '#4f7d2b', '#7a3b16', '#f6ead0', '#b0281a']
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * 6.28 - 1.3, x = 200 + Math.cos(a) * 112, y = 200 + Math.sin(a) * 112
      s += `<circle cx="${x}" cy="${y + 4}" r="40" fill="#000" opacity=".15"/><circle cx="${x}" cy="${y}" r="40" fill="url(#k${id})"/><circle cx="${x}" cy="${y}" r="32" fill="${fills[i]}"/>`
      if (i === 4) for (let k = 0; k < 6; k++) s += leaf(x - 10 + R() * 20, y - 10 + R() * 20, 7, R() * 360, '#3d7a25', false)
      else s += `<circle cx="${x - 8}" cy="${y - 8}" r="6" fill="#fff" opacity=".22"/>`
    }
    s += blob(200, 196, 50, R, '#fbf8ef', 0, 11, 0.25)
    for (let i = 0; i < 40; i++) s += `<ellipse cx="${165 + R() * 70}" cy="${165 + R() * 62}" rx="5" ry="1.6" fill="#eee5cf" transform="rotate(${R() * 180} 200 200)"/>`
    s += `<circle cx="248" cy="246" r="34" fill="#e2b46b"/><circle cx="248" cy="246" r="34" fill="none" stroke="#c38a3f" stroke-width="3" stroke-dasharray="3 7"/>`
    for (let i = 0; i < 6; i++) s += `<circle cx="${232 + R() * 34}" cy="${230 + R() * 34}" r="3" fill="#8a4a16" opacity=".6"/>`
    return svg(s, d)
  }

  A.biryani = (bg = '#3a120f', seed = 11) => {
    const R = rng(seed), id = ++uid
    const d = shadowF(`s${id}`, 14, 16, 0.45) + rad(`h${id}`, [[0, '#c0884a'], [0.7, '#7a4a22'], [1, '#3d220d']])
    let s = linen(bg, R) + `<circle cx="200" cy="200" r="158" fill="url(#h${id})" filter="url(#s${id})"/><circle cx="200" cy="200" r="132" fill="#f5ead0"/>`
    for (let i = 0; i < 420; i++) { const a = R() * 6.28, r = Math.sqrt(R()) * 126; const x = 200 + Math.cos(a) * r, y = 200 + Math.sin(a) * r; s += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="1.8" fill="${R() < 0.22 ? '#f0a21b' : R() < 0.1 ? '#d9641a' : '#fbf5e6'}" transform="rotate(${(R() * 180).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>` }
    ;[[170, 175], [235, 225]].forEach(([x, y]) => (s += `<ellipse cx="${x}" cy="${y}" rx="24" ry="18" fill="#fff"/><circle cx="${x}" cy="${y}" r="11" fill="#f4a51c"/>`))
    for (let i = 0; i < 26; i++) s += `<path d="M${130 + R() * 140} ${130 + R() * 140} q8 -6 16 0" stroke="#7a3b12" stroke-width="3.5" fill="none" stroke-linecap="round"/>`
    for (let i = 0; i < 10; i++) s += leaf(140 + R() * 120, 140 + R() * 120, 14, R() * 360, '#3d7a25', false)
    return svg(s, d)
  }

  A.kebab = (bg = '#2a1410', seed = 13) => {
    const R = rng(seed), id = ++uid
    const d = shadowF(`s${id}`, 10, 10, 0.4) + lin(`bd${id}`, [[0, '#5a3a22'], [1, '#3d2614']], 1, 1)
    let s = linen(bg, R) + `<rect x="40" y="70" width="320" height="260" rx="22" fill="url(#bd${id})" filter="url(#s${id})"/>`
    for (let i = 0; i < 9; i++) s += `<path d="M50 ${90 + i * 28} L350 ${90 + i * 28}" stroke="#000" stroke-opacity=".12" stroke-width="2"/>`
    ;[0, 1, 2].forEach((k) => {
      const y = 140 + k * 62
      s += `<path d="M60 ${y + 20} L340 ${y - 20}" stroke="#c7c2b8" stroke-width="4"/>`
      for (let j = 0; j < 6; j++) { const x = 90 + j * 42, yy = y + 16 - j * 6; s += `<rect x="${x - 17}" y="${yy - 15}" width="34" height="30" rx="12" fill="${k === 1 ? '#efc27a' : '#b2541f'}" transform="rotate(-8 ${x} ${yy})"/><path d="M${x - 12} ${yy - 4} l24 -4 M${x - 12} ${yy + 6} l24 -4" stroke="#2c1206" stroke-width="3" opacity=".6"/>` }
    })
    for (let i = 0; i < 5; i++) s += `<ellipse cx="${80 + i * 60}" cy="${305 - (i % 2) * 6}" rx="22" ry="9" fill="none" stroke="#c973b6" stroke-width="4"/>`
    s += `<path d="M300 300 a26 26 0 0 1 52 0z" fill="#f3e24a"/><path d="M304 300 a22 22 0 0 1 44 0" fill="none" stroke="#fffbd0" stroke-width="3"/>`
    return svg(s, d)
  }

  A.naan = (bg = '#2a1410', seed = 17) => {
    const R = rng(seed), id = ++uid
    const d = shadowF(`s${id}`, 10, 12, 0.35) + rad(`n${id}`, [[0, '#f6dba0'], [0.8, '#e0b062'], [1, '#b97c33']])
    let s = linen(bg, R) + `<path d="M90 120 C150 60 300 80 330 160 C360 250 290 330 200 320 C110 310 50 210 90 120Z" fill="url(#n${id})" filter="url(#s${id})"/>`
    for (let i = 0; i < 22; i++) s += blob(110 + R() * 200, 110 + R() * 190, 6 + R() * 10, R, '#7a3f12', 0, 7, 0.5).replace('/>', ' opacity=".7"/>')
    for (let i = 0; i < 16; i++) s += leaf(120 + R() * 180, 120 + R() * 170, 10, R() * 360, '#3d7a25', false)
    s += `<path d="M120 150 C170 110 260 120 300 170" stroke="#fff6d6" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>`
    return svg(s, d)
  }

  A.chai = (bg = '#7a1f1d', seed = 19) => {
    const R = rng(seed), id = ++uid
    const d = lin(`g${id}`, [[0, 'rgba(255,255,255,.55)'], [1, 'rgba(255,255,255,.2)']], 1, 0) + lin(`ch${id}`, [[0, '#d39a5c'], [1, '#9a5a24']])
    let s = linen(bg, R) + `<ellipse cx="200" cy="330" rx="110" ry="16" fill="#000" opacity=".25"/>`
    s += `<path d="M135 120 L265 120 L248 325 L152 325Z" fill="url(#ch${id})"/><path d="M135 120 L265 120 L248 325 L152 325Z" fill="url(#g${id})" opacity=".5"/>`
    for (let i = 0; i < 6; i++) s += `<path d="M${142 + i * 2} ${150 + i * 32} L${258 - i * 2} ${150 + i * 32}" stroke="#fff" stroke-opacity=".25" stroke-width="3"/>`
    s += `<ellipse cx="200" cy="122" rx="65" ry="10" fill="#e8c493"/>`
    for (let i = 0; i < 3; i++) s += `<path d="M${180 + i * 20} 100 C${170 + i * 20} 70 ${200 + i * 20} 60 ${188 + i * 20} 30" stroke="#fff" stroke-opacity=".35" stroke-width="6" fill="none" stroke-linecap="round"/>`
    return svg(s, d)
  }

  /* ── burgers (side view), stackable layers ────────── */
  const L = {
    bunBottom: { h: 34, c: 0, draw: (y, id) => `<path d="M95 ${y} H305 Q312 ${y + 30} 280 ${y + 34} H120 Q88 ${y + 30} 95 ${y}Z" fill="url(#bb${id})"/>` },
    beef: { h: 36, c: 290, draw: (y) => `<rect x="86" y="${y}" width="228" height="36" rx="16" fill="#5a2c14"/><rect x="86" y="${y}" width="228" height="12" rx="6" fill="#7a3e1d"/>${[...Array(9)].map((_, i) => `<circle cx="${102 + i * 25}" cy="${y + 22}" r="3" fill="#2e1306"/>`).join('')}` },
    chicken: { h: 38, c: 320, draw: (y) => `<path d="M84 ${y + 19} ${[...Array(12)].map((_, i) => `Q${92 + i * 19} ${y - 6 + (i % 2) * 8} ${102 + i * 19} ${y + 2}`).join(' ')} L316 ${y + 19} ${[...Array(12)].map((_, i) => `Q${306 - i * 19} ${y + 44 - (i % 2) * 8} ${296 - i * 19} ${y + 36}`).join(' ')}Z" fill="#d9902f"/><rect x="96" y="${y + 8}" width="208" height="8" rx="4" fill="#f2c068" opacity=".7"/>` },
    paneer: { h: 34, c: 260, draw: (y) => `<rect x="92" y="${y}" width="216" height="34" rx="8" fill="#f2dca8"/>${[...Array(6)].map((_, i) => `<path d="M${110 + i * 34} ${y + 4} l18 26" stroke="#7a3f12" stroke-width="5" stroke-linecap="round" opacity=".7"/>`).join('')}` },
    veg: { h: 34, c: 210, draw: (y) => `<rect x="88" y="${y}" width="224" height="34" rx="16" fill="#8a5a2b"/>${[...Array(14)].map((_, i) => `<circle cx="${100 + (i * 53) % 200}" cy="${y + 8 + (i * 7) % 20}" r="3" fill="${i % 2 ? '#7cae4a' : '#f2b51f'}"/>`).join('')}` },
    cheese: { h: 10, c: 90, draw: (y) => `<path d="M82 ${y} H318 L306 ${y + 10} L292 ${y + 26} L282 ${y + 10} H210 L198 ${y + 30} L186 ${y + 10} H128 L116 ${y + 22} L104 ${y + 10} Z" fill="#ffbe1a"/>` },
    lettuce: { h: 16, c: 5, draw: (y) => `<path d="M78 ${y + 8} ${[...Array(12)].map((_, i) => `Q${88 + i * 20} ${y + (i % 2 ? 22 : -4)} ${98 + i * 20} ${y + 8}`).join(' ')} L322 ${y + 14} L78 ${y + 14}Z" fill="#6fb33c"/>` },
    tomato: { h: 14, c: 5, draw: (y) => `<rect x="100" y="${y}" width="96" height="14" rx="7" fill="#e0301f"/><rect x="204" y="${y}" width="96" height="14" rx="7" fill="#d1261a"/>${[120, 150, 175, 225, 255, 280].map((x) => `<ellipse cx="${x}" cy="${y + 7}" rx="5" ry="3" fill="#ffd2a8" opacity=".8"/>`).join('')}` },
    onion: { h: 10, c: 5, draw: (y) => [110, 160, 210, 260].map((x) => `<ellipse cx="${x + 15}" cy="${y + 5}" rx="26" ry="6" fill="none" stroke="#b56ac6" stroke-width="4"/>`).join('') },
    jalapeno: { h: 10, c: 4, draw: (y) => [105, 145, 185, 225, 265].map((x) => `<ellipse cx="${x + 15}" cy="${y + 5}" rx="16" ry="5" fill="#3f8a2a" stroke="#285e18" stroke-width="2"/>`).join('') },
    egg: { h: 14, c: 90, draw: (y) => `<path d="M84 ${y + 10} Q120 ${y - 6} 200 ${y} Q280 ${y - 8} 316 ${y + 10} L84 ${y + 14}Z" fill="#fffaf0"/><ellipse cx="210" cy="${y + 4}" rx="24" ry="8" fill="#f4a51c"/>` },
    sauce: { h: 6, c: 60, draw: (y) => `<path d="M86 ${y} H314 L310 ${y + 6} Q300 ${y + 20} 292 ${y + 6} H200 Q192 ${y + 18} 184 ${y + 6} H110 Q102 ${y + 16} 94 ${y + 6}Z" fill="#c9411a"/>` },
    mayo: { h: 6, c: 70, draw: (y) => `<path d="M86 ${y} H314 L310 ${y + 6} Q298 ${y + 18} 290 ${y + 6} H160 Q150 ${y + 18} 142 ${y + 6} H94Z" fill="#fbf1d6"/>` },
    bunTop: { h: 78, c: 0, draw: (y, id) => `<path d="M90 ${y + 78} Q86 ${y + 4} 200 ${y} Q314 ${y + 4} 310 ${y + 78}Z" fill="url(#bt${id})"/><path d="M120 ${y + 30} Q200 ${y - 4} 280 ${y + 30}" stroke="#fff3d0" stroke-width="6" fill="none" opacity=".35" stroke-linecap="round"/>${[[140, 30], [170, 18], [205, 14], [240, 20], [268, 34], [155, 50], [195, 40], [230, 46], [120, 58], [280, 58]].map(([x, o]) => `<ellipse cx="${x}" cy="${y + o}" rx="5" ry="2.6" fill="#fbefcf" transform="rotate(${(x * 7) % 60 - 30} ${x} ${y + o})"/>`).join('')}` },
  }
  A.layers = L
  A.burger = (stack = ['bunBottom', 'sauce', 'beef', 'cheese', 'tomato', 'lettuce', 'bunTop'], bg = 'transparent', animate = false) => {
    const id = ++uid
    const d = lin(`bt${id}`, [[0, '#f0b45a'], [0.6, '#d9893a'], [1, '#b86a25']]) + lin(`bb${id}`, [[0, '#e9a95a'], [1, '#b8702c']]) + shadowF(`s${id}`, 8, 8, 0.3)
    // stack bottom-up with a small overlap, then scale the whole burger to fill the frame
    const gap = (k) => (k === 'bunBottom' ? 0 : k === 'bunTop' ? 10 : 3)
    let y = 1000
    const layers = stack.map((k, i) => {
      const l = L[k]; if (!l) return ''
      y -= l.h - gap(k)
      return `<g class="ly" style="--i:${i}">${l.draw(y, id)}</g>`
    })
    const top = y, bottom = 1000 + 34, h = bottom - top
    const sc = Math.min(1.45, 290 / h)
    const ty = 200 - ((top + bottom) / 2) * sc - 6
    const tx = 200 - 200 * sc
    const floor = 200 + (h * sc) / 2 + 8
    const s = (bg === 'transparent' ? '' : bgRect(bg)) + `<ellipse cx="200" cy="${floor}" rx="${120 * sc}" ry="${10 * sc}" fill="#000" opacity=".18"/><g transform="translate(${tx.toFixed(1)} ${ty.toFixed(1)}) scale(${sc.toFixed(3)})"><g filter="url(#s${id})" class="${animate ? 'stack-anim' : ''}">${layers.join('')}</g></g>`
    return svg(s, d, '0 0 400 400', 'xMidYMid meet')
  }
  A.burgerCal = (stack) => stack.reduce((a, k) => a + (L[k]?.c || 0), 0) + 260

  /* ── sides & drinks ───────────────────────────────── */
  A.fries = (bg = '#ff4d1c', seed = 23) => {
    const R = rng(seed), id = ++uid
    const d = shadowF(`s${id}`, 10, 10, 0.3)
    let s = linen(bg, R)
    for (let i = 0; i < 16; i++) { const x = 140 + i * 8 + (R() - .5) * 10, h = 120 + R() * 70; s += `<rect x="${x}" y="${250 - h}" width="16" height="${h}" rx="3" fill="${i % 3 ? '#f7c548' : '#e9ad2c'}" transform="rotate(${(R() - .5) * 24} ${x} 250)"/>` }
    s += `<path d="M120 200 L280 200 L262 340 L138 340Z" fill="#fff" filter="url(#s${id})"/><path d="M120 200 L280 200 L276 230 L124 230Z" fill="#161311"/><text x="200" y="295" text-anchor="middle" font-family="Archivo Black, sans-serif" font-size="30" fill="#161311">FORK</text>`
    return svg(s, d)
  }
  A.shake = (flavor = 'caramel', bg = '#ffc233', seed = 29) => {
    const R = rng(seed), id = ++uid
    const cols = { caramel: ['#c98a4b', '#e9b77a'], berry: ['#d94f7c', '#f29bb8'], choco: ['#5a3220', '#8a5a3c'], mango: ['#f5a623', '#ffd27a'] }[flavor] || ['#c98a4b', '#e9b77a']
    const d = lin(`sh${id}`, [[0, cols[1]], [1, cols[0]]]) + shadowF(`s${id}`, 10, 10, 0.3)
    let s = linen(bg, R) + `<ellipse cx="200" cy="350" rx="90" ry="12" fill="#000" opacity=".2"/>`
    s += `<rect x="226" y="20" width="16" height="140" rx="8" fill="#ff4d1c" transform="rotate(12 234 90)"/>`
    s += blob(200, 120, 70, R, '#fffaf0', 0, 12, 0.2) + blob(175, 105, 40, R, '#fff', 0, 10, 0.2)
    s += `<path d="M130 140 L270 140 L250 340 L150 340Z" fill="url(#sh${id})" filter="url(#s${id})"/><path d="M130 140 L270 140 L268 160 L132 160Z" fill="#fff" opacity=".5"/>`
    s += `<circle cx="200" cy="70" r="14" fill="#c8102e"/>`
    for (let i = 0; i < 8; i++) s += `<path d="M${160 + i * 10} ${150 + R() * 40} q4 20 0 40" stroke="${cols[0]}" stroke-width="5" fill="none" stroke-linecap="round" opacity=".6"/>`
    return svg(s, d)
  }
  A.wings = (bg = '#161311', seed = 31) => {
    const R = rng(seed), id = ++uid
    const base = plateBase(id, 150, '#fbf3e4')
    let food = ''
    for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.28, x = 200 + Math.cos(a) * 62, y = 200 + Math.sin(a) * 62; food += blob(x, y, 30, R, '#b8401a', a * 57, 8, 0.4) + blob(x - 6, y - 6, 18, R, '#e06a2a', 0, 8, 0.3) }
    for (let i = 0; i < 30; i++) food += `<circle cx="${140 + R() * 120}" cy="${140 + R() * 120}" r="1.8" fill="#fbf2d5"/>`
    food += `<circle cx="200" cy="200" r="26" fill="#f6f0e0"/><circle cx="200" cy="200" r="20" fill="#e9e1c8"/>`
    for (let i = 0; i < 5; i++) food += `<rect x="${178 + i * 8}" y="185" width="5" height="30" rx="2" fill="#7cae4a"/>`
    return svg(linen(bg, R) + base.s + food, base.d)
  }
  A.tacos = (bg = '#2f8f5b', seed = 37) => {
    const R = rng(seed), id = ++uid
    const d = shadowF(`s${id}`, 10, 10, 0.3)
    let s = linen(bg, R)
    ;[110, 200, 290].forEach((x, k) => {
      s += `<g filter="url(#s${id})"><path d="M${x - 70} 260 A70 70 0 0 1 ${x + 70} 260Z" fill="#f2c56b"/>`
      for (let i = 0; i < 10; i++) s += `<circle cx="${x - 50 + R() * 100}" cy="${215 + R() * 30}" r="${6 + R() * 6}" fill="${['#6fb33c', '#e0301f', '#b56ac6', '#f6efd9', k === 1 ? '#c98a3c' : '#9c4a1f'][i % 5]}"/>`
      s += `<path d="M${x - 70} 260 A70 70 0 0 1 ${x + 70} 260" stroke="#d9a44a" stroke-width="6" fill="none"/></g>`
    })
    return svg(s, d)
  }
  A.pizza = (bg = '#161311', seed = 41) => {
    const R = rng(seed), id = ++uid
    const d = shadowF(`s${id}`, 10, 12, 0.4) + rad(`cr${id}`, [[0, '#f0c27a'], [0.86, '#e0a050'], [1, '#a8642a']])
    let s = linen(bg, R) + `<circle cx="200" cy="200" r="160" fill="url(#cr${id})" filter="url(#s${id})"/><circle cx="200" cy="200" r="136" fill="#d6401f"/>`
    for (let i = 0; i < 18; i++) s += blob(120 + R() * 160, 120 + R() * 160, 18 + R() * 12, R, '#fbf1d0', 0, 8, 0.4)
    for (let i = 0; i < 9; i++) s += leaf(130 + R() * 140, 130 + R() * 140, 22, R() * 360, '#3f7d2a')
    for (let i = 0; i < 4; i++) s += `<path d="M200 200 L${200 + Math.cos(i * 1.57 + .3) * 160} ${200 + Math.sin(i * 1.57 + .3) * 160}" stroke="#a8642a" stroke-width="3" opacity=".5"/>`
    return svg(s, d)
  }
  A.dessert = (bg = '#f3e6dd', seed = 43) => {
    const R = rng(seed), id = ++uid
    const d = lin(`j${id}`, [[0, 'rgba(255,255,255,.7)'], [1, 'rgba(255,255,255,.25)']], 1, 0)
    let s = linen(bg, R) + `<ellipse cx="200" cy="340" rx="100" ry="14" fill="#000" opacity=".15"/>`
    const layers = [['#5a2e17', 60], ['#f4e6c4', 50], ['#8a4b26', 30], ['#fbf3df', 46]]
    let y = 330
    layers.forEach(([c, h]) => { y -= h; s += `<rect x="130" y="${y}" width="140" height="${h}" fill="${c}"/>` })
    s += `<rect x="124" y="130" width="152" height="206" rx="16" fill="url(#j${id})" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>`
    for (let i = 0; i < 30; i++) s += `<circle cx="${140 + R() * 120}" cy="${150 + R() * 8}" r="1.5" fill="#4a2410"/>`
    s += `<circle cx="200" cy="138" r="14" fill="#b3122f"/>` + leaf(206, 128, 16, -40, '#3f7d2a')
    return svg(s, d)
  }

  /* ── spices (for spice cards) ─────────────────────── */
  A.spice = (kind = 'cardamom', bg = '#1e0f0e', seed = 47) => {
    const R = rng(seed), id = ++uid
    const d = shadowF(`s${id}`, 6, 6, 0.4)
    let s = linen(bg, R) + `<ellipse cx="200" cy="215" rx="120" ry="104" fill="#000" opacity=".25"/><ellipse cx="200" cy="205" rx="120" ry="104" fill="#3a2418"/><ellipse cx="200" cy="200" rx="104" ry="88" fill="#4a2e1e"/>`
    const draw = {
      cardamom: () => { let o = ''; for (let i = 0; i < 12; i++) { const x = 130 + R() * 140, y = 150 + R() * 100; o += `<g transform="rotate(${R() * 180} ${x} ${y})"><ellipse cx="${x}" cy="${y}" rx="22" ry="13" fill="#8fae5a"/><path d="M${x - 18} ${y} Q${x} ${y - 9} ${x + 18} ${y}" stroke="#5e7d34" stroke-width="2" fill="none"/></g>` } return o },
      saffron: () => { let o = ''; for (let i = 0; i < 40; i++) { const x = 130 + R() * 140, y = 140 + R() * 120; o += `<path d="M${x} ${y} q${(R() - .5) * 30} ${10 + R() * 14} ${(R() - .5) * 20} ${24 + R() * 10}" stroke="${R() > .3 ? '#d4321c' : '#f2a516'}" stroke-width="2.5" fill="none" stroke-linecap="round"/>` } return o },
      chilli: () => { let o = ''; for (let i = 0; i < 7; i++) { const x = 140 + R() * 110, y = 150 + R() * 90; o += `<g transform="rotate(${R() * 360} ${x} ${y})"><path d="M${x - 40} ${y} Q${x} ${y - 22} ${x + 36} ${y + 6} Q${x} ${y - 4} ${x - 40} ${y}Z" fill="#b3170f"/><path d="M${x - 40} ${y} l-10 -6" stroke="#3f6a22" stroke-width="5" stroke-linecap="round"/></g>` } return o },
      pepper: () => { let o = ''; for (let i = 0; i < 70; i++) { const x = 115 + R() * 170, y = 130 + R() * 140; if (((x - 200) / 104) ** 2 + ((y - 200) / 88) ** 2 > 1) continue; o += `<circle cx="${x}" cy="${y}" r="${5 + R() * 2}" fill="#1f1712"/><circle cx="${x - 1.5}" cy="${y - 1.5}" r="1.5" fill="#fff" opacity=".2"/>` } return o },
      staranise: () => { let o = ''; for (let k = 0; k < 4; k++) { const cx = 150 + (k % 2) * 100, cy = 165 + Math.floor(k / 2) * 75; o += `<g transform="rotate(${R() * 60} ${cx} ${cy})">${[...Array(8)].map((_, i) => `<ellipse cx="${cx}" cy="${cy - 18}" rx="7" ry="18" fill="#6a2f17" transform="rotate(${i * 45} ${cx} ${cy})"/>`).join('')}<circle cx="${cx}" cy="${cy}" r="6" fill="#3a170a"/></g>` } return o },
      turmeric: () => blob(200, 200, 70, R, '#e8a314', 0, 14, 0.12) + blob(185, 188, 30, R, '#f5c53c', 0, 10, 0.2),
      cinnamon: () => { let o = ''; for (let i = 0; i < 5; i++) { const y = 150 + i * 24; o += `<rect x="120" y="${y}" width="160" height="18" rx="9" fill="#8a4a22" transform="rotate(${-8 + i * 4} 200 ${y})"/><rect x="120" y="${y + 4}" width="160" height="4" rx="2" fill="#b36c3a" transform="rotate(${-8 + i * 4} 200 ${y})"/>` } return o },
      clove: () => { let o = ''; for (let i = 0; i < 18; i++) { const x = 130 + R() * 140, y = 150 + R() * 100; o += `<g transform="rotate(${R() * 360} ${x} ${y})"><rect x="${x - 2}" y="${y}" width="4" height="26" rx="2" fill="#4a2414"/><circle cx="${x}" cy="${y}" r="6" fill="#5e2e18"/></g>` } return o },
    }
    s += `<g filter="url(#s${id})">${(draw[kind] || draw.cardamom)()}</g>`
    return svg(s, d)
  }

  /* ── interiors ─────────────────────────────────────── */
  A.interior = (mood = 'warm', bg = '#2a1a12', seed = 53) => {
    const R = rng(seed), id = ++uid
    const warm = mood === 'warm'
    const d = lin(`w${id}`, [[0, warm ? '#3a2416' : '#1b0d0c'], [1, warm ? '#1c120b' : '#0d0606']]) + rad(`l${id}`, [[0, 'rgba(255,200,120,.75)'], [1, 'rgba(255,200,120,0)']], '50%', '50%')
    let s = `<rect width="400" height="400" fill="url(#w${id})"/>`
    for (let i = 0; i < 4; i++) { const x = 60 + i * 95; s += `<line x1="${x}" y1="0" x2="${x}" y2="70" stroke="#000" stroke-width="2"/><path d="M${x - 22} 70 Q${x} 52 ${x + 22} 70Z" fill="${warm ? '#d9962b' : '#e3a53a'}"/><circle cx="${x}" cy="90" r="70" fill="url(#l${id})"/>` }
    s += `<rect y="250" width="400" height="150" fill="#000" opacity=".25"/>`
    for (let i = 0; i < 3; i++) { const x = 70 + i * 130; s += `<ellipse cx="${x}" cy="275" rx="52" ry="12" fill="${warm ? '#6b4428' : '#4a1d18'}"/><rect x="${x - 3}" y="277" width="6" height="70" fill="#111"/><circle cx="${x - 8}" cy="266" r="5" fill="#f6e3b8"/><rect x="${x + 6}" y="258" width="5" height="12" rx="2" fill="#fff" opacity=".5"/>` }
    for (let i = 0; i < 4; i++) s += leaf(20 + R() * 20, 200 + i * 20, 36, -60 - i * 20, '#3f6a2a')
    s += `<rect x="330" y="150" width="50" height="100" rx="25" fill="#000" opacity=".2"/>`
    return svg(s, d)
  }

  /* ── public API ───────────────────────────────────── */
  function draw(spec = '') {
    const [name, ...args] = String(spec).split(':')
    const fn = A[name]
    if (!fn) return ''
    return fn(...args.map((a) => (a === '' ? undefined : a)))
  }
  window.Art = { draw, ...A }
  const paint = () => document.querySelectorAll('[data-art]').forEach((el) => { if (!el.dataset.painted) { el.innerHTML = draw(el.dataset.art); el.dataset.painted = 1 } })
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', paint)
  else paint()
})()
