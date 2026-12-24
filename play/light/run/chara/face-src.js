// 顔の画風。2026-12-24 ひびき「３Dモデルだと１３かな」＝9つの見本の1（線がはっきりしたポップ）と3（やわらかいウェブ漫画）。
// 同じ日に、3つの案から「切れ長の目・細いあご」に決まった。
// 色と形のちがい（1人ずつ）は who-src.js、ここは全員に共通の描き方。体型は変えない。
export const STYLE = { profile: 1, smooth: 0.75, hairShade: '#ecaaae', hairDrop: [0.004, -0.011], through: 0.42, line: 1.35, ex: 1.18, ey: 1.12, eyMax: 1.34, tilt: 0.09, eyeY: -0.002, iris: 1.04, jaw: 0.06, chin: 0, short: 0, round: 0, browT: 1.1, lash: 1.2, wing: 1.35, warm: 0.35, crisp: 0.5, blush: 0.45, bang: 0.8, lip: 0.8, faceLit: 0.25, toony: 0.85, skinShade: '#f0b0a4', skinLine: '#6e3136', glow: 1, form: 1 };

export function irisArt(c, E, S) {
  c.fillStyle = E.d; c.fillRect(0, 0, 1024, 512);
  for (const X of [257, 767]) {
    c.save(); c.translate(X, 262); c.beginPath(); c.ellipse(0, 0, 113, 131, 0, 0, 7); c.clip();
    const g = c.createLinearGradient(0, -131, 0, 131); g.addColorStop(0, E.d); g.addColorStop(0.3, E.d); g.addColorStop(0.55 - S.crisp * 0.06, E.m); g.addColorStop(0.86, E.l); g.addColorStop(1, E.l); c.fillStyle = g; c.fillRect(-120, -135, 240, 270);
    // 下の三日月の明るい所
    c.save(); c.beginPath(); c.ellipse(0, 0, 100, 118, 0, 0, 7); c.clip(); const r = c.createRadialGradient(0, 92, 6, 0, 84, 98); r.addColorStop(0, E.g); r.addColorStop(0.55, E.g + 'a0'); r.addColorStop(1, E.g + '00'); c.fillStyle = r; c.globalAlpha = S.glow; c.fillRect(-120, -20, 240, 150); c.globalAlpha = 1; c.restore();
    // ひとみ
    const ps = E.ps || 1; c.fillStyle = E.m; c.globalAlpha = 0.55; c.beginPath(); c.ellipse(0, 6, 56 * ps, 68 * ps, 0, 0, 7); c.fill(); c.globalAlpha = 1; c.fillStyle = E.p || '#1c0c1c'; c.beginPath(); c.ellipse(0, 2, 37 * ps, 50 * ps, 0, 0, 7); c.fill();
    // すじ
    c.globalAlpha = 0.35; c.strokeStyle = E.d; c.lineWidth = 2.5; for (let i = 0; i < 17; i++) { const a = 0.35 + i / 16 * 2.44, k = i % 2 ? 0.8 : 0.9; c.beginPath(); c.moveTo(Math.cos(a) * 62, Math.sin(a) * 74); c.lineTo(Math.cos(a) * 104 * k, Math.sin(a) * 122 * k); c.stroke(); } c.globalAlpha = 1;
    // ふち：上と横は太く、下は細く
    c.strokeStyle = E.d; for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, b = a + 0.17, up = 0.5 - 0.5 * Math.sin(a); c.lineWidth = 5 + 15 * up; c.beginPath(); c.ellipse(0, 0, 108, 126, 0, a, b); c.stroke(); }
    // まぶたの影
    c.fillStyle = 'rgba(24,8,30,.5)'; c.beginPath(); c.ellipse(0, -124, 140, 78, 0, 0, 7); c.fill();
    // lux：下に2色めの三日月、こまかい光のつぶ、ひとみの中の星
    if (E.lux) { c.save(); c.globalCompositeOperation = 'screen'; const q = c.createRadialGradient(0, 118, 4, 0, 112, 74); q.addColorStop(0, E.lux); q.addColorStop(0.6, E.lux + '90'); q.addColorStop(1, E.lux + '00'); c.fillStyle = q; c.fillRect(-120, 20, 240, 120); c.globalAlpha = 0.8; for (let i = 0; i < 13; i++) { const a = 0.5 + i / 12 * 2.15, k = 0.72 + 0.17 * Math.sin(i * 5.3), s = 2.2 + 2.6 * Math.abs(Math.sin(i * 3.1)); c.fillStyle = i % 3 ? E.g : '#fff'; c.beginPath(); c.arc(Math.cos(a) * 104 * k, Math.sin(a) * 122 * k, s, 0, 7); c.fill(); } c.restore();
      c.strokeStyle = E.g; c.globalAlpha = 0.55; c.lineWidth = 4; c.beginPath(); c.ellipse(0, 4, 50 * ps, 63 * ps, 0, 0.35, 2.8); c.stroke(); c.globalAlpha = 1; const star = (x, y, R, k, col) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283 - 1.571, d = i % 2 ? R * k : R; c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d * 1.15); } c.fill(); }; star(0, 6, 30 * ps, 0.34, E.star || E.l); star(50, -34, 17, 0.3, '#ffffff'); }
    // 光：大きい1つ、小さい2つ
    c.fillStyle = '#ffffff'; c.globalAlpha = 0.6; c.beginPath(); c.ellipse(-52, 22, 7, 9, 0, 0, 7); c.fill(); c.globalAlpha = 1; c.restore();
  }
}

export function whiteArt(c, S) { // 白目：上に、まぶたの影
  c.fillStyle = '#fffbfa'; c.fillRect(0, 0, 512, 256); const g = c.createLinearGradient(0, 60, 0, 170), e = 0.5 - S.crisp * 0.3; g.addColorStop(0, '#b3a0c2'); g.addColorStop(0.5 - e * 0.5, '#c9bad4'); g.addColorStop(0.5 + e, '#fffbfa00'); c.fillStyle = g; c.fillRect(0, 0, 512, 256); c.fillStyle = '#b3a0c2'; c.fillRect(0, 0, 512, 60);
}

// まつげ：もとの細い線のかわりに、目の上のふちにそって、外がわほど太い帯と、外へはねる毛を作る。まばたきは、もとの線の動きを写す
export function lashArt(T, o, f, S, EX) {
  const G = o.geometry, p = G.attributes.position, uv = G.attributes.uv, si = G.attributes.skinIndex, sw = G.attributes.skinWeight, mt = G.morphAttributes.position || [], ix = G.index, used = new Set(); for (let i = 0; i < ix.count; i++) used.add(ix.getX(i));
  const V = [...used].filter((v) => uv.getY(v) > 0.24), pos = [], near = [], uvs = [], idx = [];
  const at = [], curves = []; for (const s of [1, -1]) {
    const side = curves.length, W = V.filter((v) => p.getX(v) * s > 0), ax = W.map((v) => p.getX(v) * s), a0 = Math.min(...ax), a1 = Math.max(...ax), N = 22, C = [];
    for (let i = 0; i <= N; i++) { const x = a0 + (a1 - a0) * i / N, c = W.slice().sort((a, b) => Math.abs(p.getX(a) * s - x) - Math.abs(p.getX(b) * s - x)).slice(0, 4); let lo = c[0]; for (const v of c) if (p.getY(v) < p.getY(lo) && Math.abs(p.getX(v) * s - x) < 0.004) lo = v; C.push({ x, y: p.getY(lo), z: Math.max(...c.map((v) => p.getZ(v))), v: lo }); }
    const cut = C.reduce((b, q, i) => (q.y > C[b].y ? i : b), 0); for (let k = 0; k < 3; k++) for (let i = 1; i < N; i++) C[i].y = C[i].y * 0.5 + (C[i - 1].y + C[i + 1].y) * 0.25;
    curves.push(C); const add = (x, y, z, v, u, tp) => { pos.push(x * s, y, z); near.push(v); uvs.push(u, 0.5); at.push([side, Math.min(1, u), tp || 0]); return pos.length / 3 - 1; }; let pa = -1, pb = -1; const th = (u) => S.lash * (0.0011 + 0.0043 * Math.pow(u, 1.15)) * Math.min(1, 0.35 + u * 4);
    C.forEach((q, i) => { const u = i / N, a = add(q.x, q.y - 0.0003, q.z + 0.0012, q.v, u), b = add(q.x + 0.0008 * u, q.y + th(u), q.z + 0.0009, q.v, u); if (i) idx.push(pa, a, pb, pb, a, b); pa = a; pb = b; });
    // 外へのはね
    const E = C[N], F2 = C[N - 2], w = S.wing * (1 + f.tilt * 2), tip = add(E.x + 0.0066 * w, E.y + (S.form ? 0.0024 + f.tilt * 0.014 : 0.0044 + f.tilt * 0.02) * w, E.z - 0.004, E.v, 1, 1), r0 = add(F2.x, F2.y - 0.0002, F2.z + 0.001, F2.v, 0.9); idx.push(r0, tip, pb, r0, pa, tip);
    for (const [k, l, h] of [[0.84, 0.0036, 0.0046], [0.62, 0.0016, 0.0034]]) { const i = Math.round(k * N), q = C[i], n = C[i + 1], t = th(k); const a = add(q.x - 0.0004, q.y + t * 0.5, q.z + 0.001, q.v, k), b = add(n.x + 0.0008, n.y + t * 0.6, n.z + 0.001, n.v, k), c = add(q.x + l * S.wing, q.y + t + h * 0.62 * S.wing, q.z + 0.0002, q.v, k, 0.7); idx.push(a, b, c); }
  }
  const g = new T.BufferGeometry(), n = near.length, SI = new Uint16Array(n * 4), SW = new Float32Array(n * 4), NN = new Float32Array(n * 3); near.forEach((v, i) => { for (let k = 0; k < 4; k++) { SI[i * 4 + k] = si.getComponent(v, k); SW[i * 4 + k] = sw.getComponent(v, k); } NN[i * 3 + 2] = 1; });
  g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(NN, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2)); g.setAttribute('skinIndex', new T.BufferAttribute(SI, 4)); g.setAttribute('skinWeight', new T.BufferAttribute(SW, 4)); g.setIndex(idx);
  g.morphAttributes.position = mt.map((a) => { const d = new Float32Array(n * 3); near.forEach((v, i) => { d[i * 3] = a.getX(v); d[i * 3 + 1] = a.getY(v); d[i * 3 + 2] = a.getZ(v); });
    // 目を閉じる動きのとき：目じりのまつげも、まぶたの線になめらかにつづける
    curves.forEach((C, q) => { const N = C.length - 1, cy = C.map((c) => c.y + a.getY(c.v)), mid = C.slice(N * 0.3 | 0, N * 0.7 | 0).reduce((z, c) => z + a.getY(c.v), 0) / (N * 0.4); if (mid > -0.004) return; const e = cy.map(() => 0), i0 = Math.round(N * 0.62); let y = cy[i0]; for (let i = i0 + 1; i <= N; i++) { const lim = y - 0.0002 - 0.0007 * (i - i0) / (N - i0); y = Math.min(cy[i], lim); e[i] = y - cy[i]; }
      at.forEach(([w2, u, tp], i) => { if (w2 !== q) return; const k = u * N, j = Math.min(N - 1, Math.floor(k)), r = k - j; d[i * 3 + 1] += e[j] * (1 - r) + e[j + 1] * r - tp * 0.0052; d[i * 3 + 2] += 0.0022 * Math.max(0, u - 0.5) * 2; }); }); return new T.BufferAttribute(d, 3); }); g.morphTargetsRelative = G.morphTargetsRelative; return g;
}

export function skinArt(c, src, s, S) {
  c.drawImage(src, 0, 0); if (s.tone) { c.globalCompositeOperation = 'multiply'; c.fillStyle = s.tone; c.fillRect(0, 0, 1024, 1024); c.globalCompositeOperation = 'source-over'; }
  const base = c.getImageData(512, 560, 1, 1).data, skin = (a) => `rgba(${base[0]},${base[1]},${base[2]},${a})`, soft = (x, y, rx, ry, col, a) => { c.save(); c.translate(x, y); c.scale(1, ry / rx); const g = c.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, col.replace('A', a)); g.addColorStop(0.45, col.replace('A', a * 0.7)); g.addColorStop(1, col.replace('A', 0)); c.fillStyle = g; c.fillRect(-rx, -rx, rx * 2, rx * 2); c.restore(); };
  // 前髪の影：上から、眉の少し上まで
  if (S.bang) { c.save(); c.globalCompositeOperation = 'multiply'; const y = 452, g = c.createLinearGradient(0, y - 40 + S.crisp * 30, 0, y + 24 - S.crisp * 18); g.addColorStop(0, `rgba(240,172,160,${S.bang})`); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(60, 40, 904, 440); c.restore(); }
  // 鼻：もとの赤い点を消して、片がわに小さな影
  soft(512, 668, 34, 30, skin('A').replace(/,A\)/, ',A)'), 1); soft(512, 668, 26, 22, skin('A'), 1); c.fillStyle = 'rgba(196,96,84,.5)'; c.beginPath(); c.moveTo(506, 676); c.quadraticCurveTo(516, 683, 525, 674); c.quadraticCurveTo(516, 679, 506, 676); c.fill(); soft(508, 655, 7, 8, 'rgba(255,255,255,A)', 0.7);
  // ほお
  for (const x of [312, 712]) { soft(x, 668, 100, 74, 'rgba(255,112,100,A)', (s.blush || 0.3) * S.blush * 0.8); if (S.crisp > 0.5) { c.strokeStyle = `rgba(226,84,78,${0.32 * S.blush})`; c.lineWidth = 4; c.lineCap = 'round'; for (let i = -1; i < 2; i++) { c.beginPath(); c.moveTo(x + i * 18 + 6, 652); c.lineTo(x + i * 18 - 6, 672); c.stroke(); } } }
  // まぶた（ふたえ）と、下のまつげの線
  c.lineCap = 'round'; for (const [x, k] of [[348, -1], [676, 1]]) { c.strokeStyle = 'rgba(158,72,66,.5)'; c.lineWidth = 3.5; c.beginPath(); c.ellipse(x, 552, 74, 60, 0, k > 0 ? -2.2 : -2.6, k > 0 ? -0.55 : -0.95); c.stroke(); c.strokeStyle = 'rgba(120,48,50,.6)'; c.lineWidth = 4; c.beginPath(); c.ellipse(x, 552, 69, 45, 0, k > 0 ? 0.35 : 1.75, k > 0 ? 1.4 : 2.8); c.stroke(); }
  // lux：目じりの色（アイシャドウ）と、くちびるの色
  if (s.eyeC) for (const [x, k] of [[348, -1], [676, 1]]) { soft(x + k * 60, 536, 62, 40, s.eyeC, 0.5); soft(x + k * 34, 604, 56, 15, s.eyeC, 0.42); }
  // くちびる
  soft(512, 793, 44, 13, 'rgba(232,84,84,A)', S.lip); soft(512, 789, 16, 5, 'rgba(255,255,255,A)', S.lip * 0.9);
  // 立体：光は左上から。鼻の右がわと下、下くちびるの下、ほおの外がわだけに、うすい影を置く
  if (S.form) { const sh = 'rgba(214,112,96,A)', f = S.form; c.save(); c.globalCompositeOperation = 'multiply';
    soft(534, 628, 15, 46, sh, 0.12 * f); c.fillStyle = `rgba(206,104,92,${0.38 * f})`; c.beginPath(); c.moveTo(515, 660); c.quadraticCurveTo(533, 668, 534, 681); c.quadraticCurveTo(520, 690, 503, 684); c.quadraticCurveTo(517, 680, 515, 660); c.fill();
    soft(512, 738, 12, 14, sh, 0.09 * f); soft(514, 827, 36, 10, sh, 0.4 * f); soft(208, 770, 74, 130, sh, 0.2 * f); soft(816, 760, 100, 150, sh, 0.28 * f); soft(700, 880, 120, 44, sh, 0.2 * f); c.restore();
    c.strokeStyle = `rgba(118,38,44,${0.85 * f})`; c.lineWidth = 5; c.beginPath(); c.moveTo(458, 767); c.quadraticCurveTo(512, 769, 566, 767); c.stroke();
    c.strokeStyle = 'rgba(96,34,42,.75)'; c.lineWidth = 3.5; for (const k of [-1, 1]) for (const [a, l] of [[62, 13], [48, 10]]) { const x = 512 + k * (164 + a), y = 552 + 45 * Math.sqrt(1 - Math.pow(a / 69, 2)); c.beginPath(); c.moveTo(x, y); c.lineTo(x + k * l * 0.75, y + l * 0.6); c.stroke(); } }
  if (s.freckle) { c.fillStyle = 'rgba(176,96,66,.5)'; for (let i = 0; i < 22; i++) { const q = Math.sin(i * 91.7) * 0.5 + 0.5, r = Math.sin(i * 47.3 + 2) * 0.5 + 0.5, x = (i % 2 ? 318 : 704) + (q - 0.5) * 150; c.beginPath(); c.arc(x, 640 + r * 46, 3 + q * 2, 0, 7); c.fill(); } } if (s.mole) { c.fillStyle = '#5a2c2c'; c.beginPath(); c.arc(...s.mole, 5.5, 0, 7); c.fill(); }
}
