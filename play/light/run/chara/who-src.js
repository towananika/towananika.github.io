// 6人の見た目。目印は1人に1つだけ、その子の悩みから生まれたもの。色・髪・ふだんの服は企画書（light/plan/）の #six・#three に合わせる
import * as T from 'three';
const L = (guide, az, el, len, w, t, o) => Object.assign({ at: { az, el, len, o }, g: guide(Object.assign({ az, el, len }, o)), w, t }, o && { prof: o.prof, col: o.col, stiff: o.stiff, free: o.free });
const ring = (guide, n, a0, a1, el, len, w, t, o) => Array.from({ length: n }, (_, i) => { const k = n > 1 ? i / (n - 1) : 0.5, az = a0 + (a1 - a0) * k, q = typeof o === 'function' ? o(k, i, az) : o || {}; return L(guide, az + (q.daz || 0), q.el || el, (typeof len === 'function' ? len(k, i) : len), q.w || w, t, q); });
const zig = (i, a, b) => (i % 3 === 0 ? a : i % 3 === 1 ? b : 0);
const tubeAt = (pts, r, seg) => new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), seg || 40, r, 8, false);
const flat = (w, h, b) => { const s = new T.Shape(), r = Math.min(w, h) * (b || 0.3); s.moveTo(-w / 2 + r, -h / 2); s.lineTo(w / 2 - r, -h / 2); s.quadraticCurveTo(w / 2, -h / 2, w / 2, -h / 2 + r); s.lineTo(w / 2, h / 2 - r); s.quadraticCurveTo(w / 2, h / 2, w / 2 - r, h / 2); s.lineTo(-w / 2 + r, h / 2); s.quadraticCurveTo(-w / 2, h / 2, -w / 2, h / 2 - r); s.lineTo(-w / 2, -h / 2 + r); s.quadraticCurveTo(-w / 2, -h / 2, -w / 2 + r, -h / 2); return s; };
const put = (m, p, r, s) => { m.position.set(...p); if (r) m.rotation.set(...r); if (s) m.scale.set(...s); m.updateMatrix(); return m; };
const slab = (w, h, d, b) => { const g = new T.ExtrudeGeometry(flat(w, h, b), { depth: d, bevelEnabled: true, bevelSize: d * 0.4, bevelThickness: d * 0.4, bevelSegments: 2, curveSegments: 6 }); g.translate(0, 0, -d / 2); return g; };
const group = (...m) => { const g = new T.Group(); g.add(...m.flat()); return g; };

// 前髪を細く：太い1ふさを、主な1ふさと、長さのちがう細い毛2本に分ける
export const fine = (list, guide, lux) => { const a = split(list, guide); return lux && lux.wisps ? a.concat(wisps(list, guide, lux)) : a; };
// 毛束の重なり：それぞれのふさの上に、少し浮いた細い毛を足す。色は、明るい毛か差し色
const wisps = (list, guide, lux) => list.flatMap((l, i) => { const A = l.at; if (!A || A.len < 0.1 || l.w < 0.03 || (A.o && A.o.from) || l.col === 1) return []; const n = lux.wisps, deg = l.w * 330; return Array.from({ length: n }, (_, j) => { const r = Math.sin(i * 17.3 + j * 41.9) * 0.5 + 0.5, q = Math.sin(i * 7.7 + j * 23.1 + 2) * 0.5 + 0.5; return Object.assign({}, l, { at: null, prof: 'lock', col: q < (lux.acK || 0.2) ? 2 : 3, w: l.w * (0.16 + r * 0.16), t: l.t * 0.55, g: guide(Object.assign({ az: A.az + (r - 0.5) * deg * 1.1, el: A.el - 2, n: Math.round(A.len / 0.018) + 3 }, A.o, { len: A.len * (0.8 + q * 0.26), off: ((A.o && A.o.off) || 0.05) + 0.022 + r * 0.014, sweep: ((A.o && A.o.sweep) || 0) + (q - 0.5) * 0.22 })) }); }); });
const split = (list, guide) => list.flatMap((l, i) => { const A = l.at; if (!A || Math.abs(A.az) > 56 || A.len > 0.24 || (A.o && (A.o.from || A.o.curl)) || l.w < 0.025) return [l]; const q = Math.sin(i * 37.7) * 0.5 + 0.5, deg = l.w * 330, flat = l.prof === 'blunt', mk = (d, k, w, off) => Object.assign({}, l, { g: guide(Object.assign({ az: A.az + d, el: A.el, n: 15 }, A.o, { len: A.len * k, off: ((A.o && A.o.off) || 0.05) + off })), w: l.w * w, t: l.t * (w < 0.6 ? 0.75 : 1) }); return [mk(0, 1, 0.92, 0), mk(deg * (0.34 + q * 0.12), flat ? 0.99 : 0.9 - q * 0.1, 0.42, 0.014), mk(-deg * (0.44 - q * 0.12), flat ? 0.965 + q * 0.03 : 0.84 + q * 0.13, 0.36, 0.01)]; });

export const WHO = {
  rina: {
    say: '言ったら、笑われるから', worry: '夢を「無理」と言われてきた。笑いながら、止まれない', mark: '手首のバンド。何度も書き直した「夢の紙」を折って、巻いている', shadow: '半歩おくれて、口をおさえている',
    stand: { q: { hd: [0.05, 1, 0.0], aL: [0.2, -0.85, 0.42], fL: [-0.62, 0.42, 0.62], aR: [-0.22, -0.86, 0.36], fR: [0.72, 0.12, 0.62], tL: [0.16, -1, 0.1], sL: [0.03, -1, -0.14], tR: [-0.13, -1, 0.02], sR: [-0.03, -1, -0.04] }, face: { smile: 0.55, mouth: 0.15 } }, shade: { q: { hd: [0, 0.9, 0.3], aR: [-0.18, -0.55, 0.75], fR: [0.42, 0.86, 0.12], aL: [0.12, -1, 0.1], fL: [-0.5, -0.45, 0.6] }, yaw: -0.75, s: 0.9 },
    look: { aL: [0.1, -0.72, 0.6], fL: [-0.42, 0.86, 0.3], aR: [-0.16, -1, 0.05], fR: [0, -0.95, 0.3] },
    name: 'リナ', h: 0.985, head: 0.925, bib: '3',
    lux: { rim: '#8f96ff', rimK: 0.42, wisps: 2, acK: 0.3 },
    hair: { lux: 1, a: '#33263e', b: '#170d22', tip: '#ff3f3a', tip2: '#ff9a4a', dip: [0.24, 0.4], in: '#ff5a38', in2: '#e02a4a', ac: '#ff4338', acTip: '#ffb04a', hi: '#e6b4c4', hi2: '#ff5a4e', shade: '#7a5a9e', rim: '#4c4a9a' }, eye: { d: '#4a0c1c', m: '#e0281f', l: '#ff8a34', g: '#ffe27a', lux: '#ff5a9a', star: '#ffd25a' },
    face: { ex: 1.04, ey: 1.06, tilt: 0.05, jaw: 0.02, iris: 1.04, brow: -0.07, browT: 1.7 }, skin: { tone: '#fff1e6', blush: 0.4, eyeC: 'rgba(255,70,60,A)' }, mood: { BRW_Angry: 0.18, MTH_Fun: 0.25 },
    wear: { top: '#f4452c', trim: '#ffd27a', side: '#231c48', zip: 0, pants: '#1f1a3c', pantsTrim: '#ffb648', hem: 0.62, loose: 0.02, tights: '#241f46', sleeves: '#2a2250', cuff: '#ffb648', sleeve: 0.02, endL: 0.46, shoe: ['#ff4a2e', '#fff8f0'], noNeck: 1, folds: 1,
      armBands: [[0.33, 0.345, '#ff4a2e'], [0.36, 0.368, '#ffd27a']], bands: [[0.13, 0.4, 0.007, '#fff4e8', 0.008], [0.385, 0.41, 0.012, '#ff4a2e'], [0.41, 0.42, 0.012, '#ffd27a'], [0.12, 0.14, 0.012, '#ff4a2e'], [0.335, 0.35, 0.0165, '#ff4a2e'], [0.32, 0.326, 0.0165, '#231c48']],
      art: (c, front) => { // ほうき星のユニフォーム：えりから すそへ、明るくなる朱と、ななめに走る星の尾
        const g = c.createLinearGradient(0, 80, 0, 430); g.addColorStop(0, '#d8203e'); g.addColorStop(0.55, '#ff4038'); g.addColorStop(1, '#ff6a4a'); c.fillStyle = g; c.beginPath(); c.moveTo(134, 60); c.lineTo(378, 60); c.quadraticCurveTo(366, 300, 382, 440); c.lineTo(130, 440); c.quadraticCurveTo(146, 300, 134, 60); c.fill();
        c.fillStyle = '#231c48'; c.beginPath(); c.moveTo(40, 40); c.lineTo(472, 40); c.lineTo(472, 170); c.lineTo(400, 178); c.lineTo(256, 226); c.lineTo(112, 178); c.lineTo(40, 170); c.fill(); for (const [w, col, d] of [[7, '#ffd27a', 0], [3, '#fff4e8', 11]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(40, 172 + d); c.lineTo(112, 180 + d); c.lineTo(256, 228 + d); c.lineTo(400, 180 + d); c.lineTo(472, 172 + d); c.stroke(); }
        const star = (x, y, r, col) => { c.fillStyle = col; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 - 1.571, d = i % 2 ? r * 0.45 : r; c.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d); } c.fill(); };
        for (const [x0, y0, x1, y1, w, col] of [[60, 470, 420, 330, 30, '#fff4e8'], [60, 506, 440, 356, 14, '#ffd27a'], [80, 430, 380, 318, 6, '#ffd27a']]) { c.fillStyle = col; c.beginPath(); c.moveTo(x0, y0 - w); c.lineTo(x1, y1); c.lineTo(x0, y0 + w); c.fill(); }
        star(392, 334, 24, '#fff4e8'); star(392, 334, 15, '#ffd27a'); if (front) { star(330, 140, 16, '#ffd27a'); } else star(256, 138, 26, '#ffd27a'); for (let i = 0; i < 16; i++) star(130 + (i * 71) % 250, 250 + (i * 47) % 150, 2.5 + i % 3, '#ffe9c0');
        c.fillStyle = '#231c48'; c.fillRect(40, 402, 432, 14); c.fillStyle = '#ffd27a'; c.fillRect(40, 396, 432, 5);
      } },
    // 布：すそから広がる布と、えりの後ろから流れる ほうき星の尾
    cloth: ({ guide, canvasTex, shirtHem, hemR }) => {
      const pleat = canvasTex(256, 256, (c) => { [['#231c48', '#3a3080'], ['#ff3f3a', '#ff6a4a']].forEach(([a, b], q) => { const X = q * 128, g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, a); g.addColorStop(1, b); c.fillStyle = g; c.fillRect(X, 0, 128, 256); c.fillStyle = q ? '#fff4e8' : '#ffd27a'; c.fillRect(X, 214, 128, 14); c.fillStyle = q ? '#ffd27a' : '#ff5a30'; c.fillRect(X, 236, 128, 7); }); }), tail = canvasTex(128, 512, (c) => { const g = c.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#c81f3a'); g.addColorStop(0.45, '#ff5a30'); g.addColorStop(0.8, '#ffb648'); g.addColorStop(1, '#fff0b8'); c.fillStyle = g; c.fillRect(0, 0, 128, 512); c.fillStyle = 'rgba(255,244,210,.85)'; c.fillRect(8, 0, 7, 512); c.fillRect(113, 0, 7, 512); for (let i = 0; i < 9; i++) { c.beginPath(); for (let k = 0; k < 10; k++) { const a = k / 10 * 6.283 - 1.571, d = (k % 2 ? 0.45 : 1) * (6 + i * 1.6); c.lineTo(64 + (i % 2 ? 18 : -18) + Math.cos(a) * d, 90 + i * 46 + Math.sin(a) * d); } c.fill(); } });
      const n = 20, y = shirtHem + 0.028, sk = Array.from({ length: n }, (_, i) => { const a = (i + 0.5) / n * Math.PI * 2, r = hemR(a) - 0.012 + (i % 2 ? 0 : 0.004), X = Math.sin(a), Z = Math.cos(a); return { g: guide({ from: [X * r, y, Z * r], dir: [X * 0.42, -1, Z * 0.42], keep: 0.9, len: 0.135 + 0.04 * (1 - Z) / 2, n: 7 }), w: 0.074, t: 0.003, prof: 'panel', flat: 1, col: i % 2, flex: 0.4, free: 1 }; });
      return [{ bone: 'hips', tex: pleat, cols: 2, list: sk, wind: 0.55 }, { bone: 'upperChest', tex: tail, cols: 1, glow: 0.12, list: [1, -1].map((s) => ({ g: guide({ from: [s * 0.082, 1.262, -0.098], dir: [s * 0.35, -0.7, -0.6], keep: 0.5, len: 0.56 + (s > 0 ? 0.06 : 0), n: 16 }), w: 0.055, t: 0.003, prof: 'ribbon', flat: 1, flex: 1, free: 1 })) }];
    },
    locks: ({ guide }) => [].concat(
      ring(guide, 13, 56, 304, 74, (k, i) => 0.245 + zig(i, 0.022, -0.02), (k, i) => 0, 0.015, (k, i) => ({ w: i % 2 ? 0.082 : 0.064, prof: 'leaf', tuck: 0.12, sweep: (k - 0.5) * 0.2, off: i % 2 ? 0.17 : 0.12, flare: i % 3 === 1 ? 0.5 : 0.16 })),
      ring(guide, 13, 72, 288, 34, (k, i) => 0.168 + zig(i, 0.014, 0), 0.05, 0.01, { col: 1, off: 0.055, tuck: 0.15 }),
      [[50, 0.235, 0.05], [66, 0.24, 0.05], [84, 0.235, 0.05]].flatMap(([a, l, w], i) => [1, -1].map((s) => L(guide, s * a, 66, l + (s < 0 ? 0.008 : 0), w, 0.013, { off: 0.12, tuck: 0.55 - i * 0.1 }))),
      [[-46, 0.15, 0.036, -0.1], [-31, 0.132, 0.04, 0.1], [-16, 0.122, 0.042, 0.22], [-1, 0.128, 0.04, 0.2], [14, 0.116, 0.038, 0.3], [30, 0.138, 0.042, 0.12], [46, 0.152, 0.038, 0.1]].map(([a, l, w, s]) => L(guide, a, 66, l + 0.05, w * 1.3, 0.013, { sweep: s, off: 0.15, prof: 'leaf' })),
      [[70, 0.30, 0.028], [80, 0.27, 0.022]].map(([a, l, w]) => L(guide, a, 58, l, w, 0.011, { off: 0.15, tuck: 0.2 })), [[-72, 0.275, 0.026]].map(([a, l, w]) => L(guide, a, 58, l, w, 0.011, { off: 0.15, tuck: 0.2 })),
      [[120, 0.25], [150, 0.26], [180, 0.265], [210, 0.26], [240, 0.25]].map(([a, l]) => L(guide, a, 50, l, 0.046, 0.011, { off: 0.12, flare: 0.42 })),
      [L(guide, 5, 70, 0.108, 0.02, 0.01, { sweep: -0.3, off: 0.17 }), L(guide, 172, 82, 0.12, 0.016, 0.006, { lift: 0.42, off: 0.14, sweep: 0.5 }), L(guide, 150, 82, 0.085, 0.011, 0.005, { lift: 0.3, off: 0.15, sweep: -0.5 })]),
    extra: ({ stick, solid, canvasTex, copy, cloth, boneAt }) => {
      const star = (r, d) => { const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2 + Math.PI / 2, q = i % 2 ? r * 0.5 : r; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: d, bevelEnabled: true, bevelSize: d * 0.5, bevelThickness: d * 0.5, bevelSegments: 2 }); g.translate(0, 0, -d / 2); return g; };
      // 髪かざり：ほうき星（星1つと、尾の2本のピン）
      stick('head', put(solid(star(0.02, 0.006), '#ffd05a', { glow: 0.25 }), [0.066, 1.538, 0.099], [-0.36, 0.6, 0.35])); for (const [y, l, c] of [[0.004, 0.04, '#ff4a38'], [-0.011, 0.03, '#fff4e8']]) stick('head', put(solid(slab(l, 0.0065, 0.004), c), [0.09, 1.537 + y, 0.077], [-0.3, 0.95, 0.12]));
      // 立ちえり、胸の星、肩のかざり
      const col = (r0, r1, h, c) => { const g = new T.CylinderGeometry(r1, r0, h, 28, 1, true, 0.42, Math.PI * 2 - 0.84); return solid(g, c, { side: 1 }); }; stick('upperChest', put(col(0.062, 0.071, 0.045, '#231c48'), [0, 1.302, -0.022], [0.16, 0, 0], [1.12, 1, 1])); stick('upperChest', put(col(0.0715, 0.0725, 0.007, '#ffd27a'), [0, 1.326, -0.018], [0.16, 0, 0], [1.12, 1, 1]));
      // 目印：何度も書き直した「夢の紙」を折って巻いた、手首のバンド
      const paper = canvasTex(512, 64, (c) => { c.fillStyle = '#fff6dc'; c.fillRect(0, 0, 512, 64); c.strokeStyle = '#9db4d8'; c.lineWidth = 1.5; for (let y = 10; y < 64; y += 11) { c.beginPath(); c.moveTo(0, y); c.lineTo(512, y); c.stroke(); } c.strokeStyle = '#3a3550'; c.lineWidth = 2.6; for (let i = 0; i < 46; i++) { const x = 8 + i * 11, y = 15 + (i % 4) * 11; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 2, y - 8, x + 6, y + 6, x + 9, y - 3); c.stroke(); } c.strokeStyle = '#e8402c'; c.lineWidth = 4; for (const [x, y, l] of [[30, 20, 90], [150, 42, 120], [300, 30, 80], [410, 50, 90]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y - 3); c.moveTo(x, y + 5); c.lineTo(x + l, y + 2); c.stroke(); } c.fillStyle = 'rgba(120,80,60,.25)'; for (const x of [70, 200, 330, 460]) c.fillRect(x, 0, 3, 64); });
      const g = new T.CylinderGeometry(0.0262, 0.0275, 0.03, 20, 1, true), ms = copy(cloth, paper, '#cdb6c8', '#5a4450'); ms.forEach((_, i) => g.addGroup(0, g.index.count, i)); ms[0].side = T.DoubleSide; const b = new T.Mesh(g, ms), h = boneAt('leftHand').lerp(boneAt('leftLowerArm'), 0.17); stick('leftLowerArm', put(b, h.toArray(), [0, 0, Math.PI / 2], [1.06, 1, 1.12])); const fold = solid(slab(0.02, 0.016, 0.004, 0.05), '#fff6dc'); stick('leftLowerArm', put(fold, [h.x, h.y, h.z + 0.0315], [0, 0, 0.5]));
      // えりあしのテープ結び
      for (const s of [1, -1]) stick('head', put(solid(slab(0.012, 0.075, 0.002, 0.1), '#ff5a38'), [s * 0.014, 1.345, -0.1], [0.12, 0, s * 0.2])); stick('head', put(solid(new T.SphereGeometry(0.0125, 12, 8), '#ff5a38'), [0, 1.385, -0.104]));
    }
  },
  haru: {
    say: 'あの子は、もっとやってる', worry: 'いつも人とくらべて、自分の気持ちを言えない', mark: '左右でちがうくつ。片方だけ、リナと同じ色', shadow: 'ずっと、となりばかり見ている',
    stand: { q: { hd: [0.12, 1, 0.1], aR: [-0.18, -0.72, 0.6], fR: [0.3, 0.95, 0.12], aL: [0.16, -1, 0.02], fL: [-0.02, -0.95, 0.3], tL: [0.09, -1, 0.05], sL: [0.0, -1, -0.08], tR: [-0.09, -1, 0.03], sR: [0.02, -1, -0.05] }, face: { smile: -0.15, mouth: 0 }, gaze: 0.6 }, shade: { q: { hd: [-0.28, 1, 0.1], sp: [-0.14, 1, 0.1], ch: [-0.2, 1, 0.08], aR: [-0.2, -1, 0.1], fR: [0, -1, 0.2], aL: [0.2, -1, 0.1], fL: [0, -1, 0.2] }, yaw: -0.9, s: 1.06 },
    name: 'ハル', h: 1.07, head: 0.885, bib: '2',
    hair: { a: '#a06a44', b: '#6a3c2a', tip: '#bd8252', in: '#8a5636', hi: '#e8b984' }, eye: { d: '#1c3324', m: '#4c8458', l: '#a8d08a', g: '#ecf7b8' },
    face: { ex: 1.0, ey: 1.0, tilt: -0.2, jaw: -0.05, short: 0.05, round: 0.16, iris: 1.03, brow: 0.08, browT: 1.2, browY: 0.0015, cheek: 0.03 }, skin: { tone: '#ffeedd', blush: 0.42, freckle: 1 }, mood: { BRW_Sorrow: 0.45, MTH_Small: 0.3 },
    wear: { top: '#c2283e', trim: '#f6e6cf', side: '#5e1230', pants: '#6e5847', pantsTrim: '#4e3c34', hem: 0.16, loose: 0.03, sleeves: '#f3e6d0', cuff: '#e2ceb0', sleeve: 0.012, shoe: ['#f1e4d0', '#fffaf0'], shoeR: ['#f4512f', '#fff8f0'] },
    locks: ({ guide }) => { const out = [].concat(
      ring(guide, 13, 60, 300, 76, (k, i) => 0.2 + zig(i, 0.01, -0.006), 0.064, 0.014, (k) => ({ tuck: 0.7, sweep: 0.34 - k * 0.2, off: 0.1, stiff: 0.4 })),
      ring(guide, 6, 120, 250, 30, 0.13, 0.06, 0.012, { sweep: 0.55, tuck: 0.4, off: 0.06, stiff: 0.45 }),
      [[-52, 0.27, 0.036, 0.1], [-62, 0.225, 0.034, 0]].map(([a, l, w, s]) => L(guide, a, 64, l, w, 0.012, { sweep: s, off: 0.12, wave: 0.18 })), [[54, 0.25, 0.034], [66, 0.2, 0.04]].map(([a, l, w]) => L(guide, a, 64, l, w, 0.012, { off: 0.12, wave: 0.18, ph: 2 })),
      [[-47, 0.155, 0.044, -0.12], [-33, 0.14, 0.05, -0.16], [-19, 0.126, 0.05, -0.18], [-7, 0.112, 0.044, -0.14], [5, 0.108, 0.042, 0.02], [16, 0.12, 0.048, 0.16], [30, 0.136, 0.052, 0.18], [45, 0.156, 0.046, 0.14]].map(([a, l, w, s]) => L(guide, a, 68, l + 0.055, w * 1.12, 0.013, { sweep: s, off: 0.15, lift: 0.05 })));
      // 横の三つ編み（左の肩の前）
      const g = guide({ from: [0.078, 1.408, 0.006], dir: [0.18, -0.9, 0.38], len: 0.36, n: 30, keep: 0.75 }); for (let s = 0; s < 3; s++) { const ph = s * 2.094; out.push({ g, w: 0.034, t: 0.015, prof: 'tube', col: s === 1 ? 1 : 0, stiff: 0.05, off: (i, k) => { const a = i * 0.61 + ph, r = 1 - k * 0.42; return [Math.sin(a) * 0.017 * r, Math.sin(2 * a) * 0.009 * r]; } }); }
      const e = g.P[29], d = g.P[29].clone().sub(g.P[28]).normalize(); for (const q of [-1, 0, 1]) out.push({ g: { P: g.P.slice(26).map((p, i) => i < 3 ? p.clone() : e.clone().addScaledVector(d, 0.045).add(new T.Vector3(q * 0.012, 0, 0))), free: 0 }, w: 0.022, t: 0.013, stiff: 0.05 }); return out; },
    extra: ({ stick, solid }) => { // 赤いネックウォーマー。照れると口もとまで上げる
      const g = new T.TorusGeometry(0.058, 0.026, 12, 28); g.scale(1, 1.02, 1.25); for (const [y, s, r] of [[1.325, 1.12, 0.14], [1.347, 0.98, 0.1]]) { const m = solid(g.clone(), '#d8303f'); stick('neck', put(m, [0, y, 0.0], [Math.PI / 2 + r, 0, 0], [s, s, 1])); } }
  },
  yuna: {
    say: '2位って、言えなかった', worry: '1位でないと、認めてもらえない。まちがえるのがこわい', mark: '髪の銀のリボン。2位の賞状から、だまって外してきたもの', shadow: '本人より背が高く、ずっと見下ろしている',
    stand: { q: { sp: [0, 1, -0.02], ch: [0, 1, -0.05], hd: [0, 1, -0.02], aL: [0.12, -0.92, 0.2], fL: [-0.72, 0.1, 0.62], aR: [-0.18, -0.6, 0.62], fR: [0.06, 1, 0.18], tL: [0.05, -1, 0.03], sL: [0.0, -1, -0.04], tR: [-0.05, -1, 0.03], sR: [0.0, -1, -0.04] }, face: { smile: 0.25, mouth: 0 } }, shade: { q: { hd: [0, 0.78, 0.5], sp: [0, 1, 0.08], ch: [0, 1, 0.1], aL: [0.55, -0.8, -0.05], fL: [-0.8, -0.3, 0.45], aR: [-0.55, -0.8, -0.05], fR: [0.8, -0.3, 0.45] }, s: 1.1 },
    name: 'ユナ', h: 1.03, head: 0.9, bib: '1',
    hair: { a: '#2b2436', b: '#15101e', tip: '#2f2740', in: '#1f1a2a', hi: '#7d7898' }, eye: { d: '#2c0f2a', m: '#7a2f5c', l: '#d88aa8', g: '#ffd6dc' },
    face: { ex: 1.02, ey: 0.92, tilt: 0.12, jaw: 0.09, chin: 0.003, iris: 0.98, brow: -0.02, browT: 1.1 }, skin: { tone: '#fff3ec', blush: 0.2, mole: [664, 770] }, mood: { MTH_Fun: 0.3, EYE_Fun: 0.08 },
    wear: { top: '#7a1f3f', trim: '#e9e4ee', side: '#4c1230', yoke: '#8f2a4c', pants: '#1f2036', pantsTrim: '#7a1f3f', hem: 0.56, loose: 0.016, tights: '#201c30', sleeves: '#f8f5fa', cuff: '#7a1f3f', sleeve: 0.005, shoe: ['#7a1f3f', '#faf6fa'] },
    locks: ({ guide }) => [].concat(
      ring(guide, 13, 66, 294, 74, (k, i) => 0.47 + zig(i, 0.012, -0.01), 0.06, 0.013, { off: 0.09, tuck: 0.03, prof: 'blunt' }), ring(guide, 11, 96, 264, 36, 0.39, 0.056, 0.012, { off: 0.055, prof: 'blunt', col: 1 }),
      // ハーフアップ：横の髪を後ろの高い所へ
      [1, -1].flatMap((s) => [[34, 62], [50, 56], [66, 48]].map(([a, e], i) => L(guide, s * a, e, 0.19 - i * 0.012, 0.042, 0.013, { sweep: s * 1.5, off: 0.14 + i * 0.012, stiff: 0.6, prof: 'tail', free: 99 }))),
      [0, 1, 2, 3].map((i) => L(guide, 180 + (i - 1.5) * 9, 32, 0.3, 0.034, 0.014, { off: 0.2, flare: 0.05, prof: 'tail' })),
      [1, -1].flatMap((s) => [[54, 0.262, 0.034], [64, 0.27, 0.034]].map(([a, l, w]) => L(guide, s * a, 60, l, w, 0.012, { off: 0.12, prof: 'blunt' }))),
      [[-44, 0.146], [-30, 0.136], [-17, 0.13], [-5, 0.128], [7, 0.128], [19, 0.13], [31, 0.136], [44, 0.146]].map(([a, l]) => L(guide, a, 66, l + 0.046, 0.041, 0.011, { off: 0.13, prof: 'blunt', sweep: a > 0 ? 0.05 : -0.05 }))),
    extra: ({ stick, solid }) => { // 目印：2位の賞状についていた、銀のリボン
      const c = '#d6dcf0', y = 1.535, z = -0.172; for (const s of [1, -1]) { stick('head', put(solid(slab(0.07, 0.042, 0.007, 0.45), c), [s * 0.041, y + 0.006, z], [0.2, s * 0.35, s * 0.24])); stick('head', put(solid(slab(0.019, 0.13, 0.003, 0.08), c), [s * 0.02, y - 0.075, z - 0.012], [0.12, 0, s * 0.13])); } stick('head', put(solid(slab(0.02, 0.026, 0.014, 0.4), '#aab4d2'), [0, y, z - 0.006])); }
  },
  mio: {
    say: '写真、消していい？', worry: '見た目に自信がない。写ると、消したくなる', mark: '首のカメラ。自分に向けたことは、一度もない', shadow: '顔の所だけ、四角く切りぬかれている',
    stand: { q: { hd: [0.08, 1, 0.12], aL: [0.26, -0.9, 0.24], fL: [-0.68, 0.32, 0.78], aR: [-0.26, -0.9, 0.24], fR: [0.68, 0.32, 0.78], tL: [0.07, -1, 0.02], sL: [0.02, -1, -0.03], tR: [-0.12, -1, 0.1], sR: [-0.02, -1, -0.12] }, face: { smile: 0, mouth: 0 }, gaze: -0.7 }, shade: { q: { hd: [0, 1, 0.02], aL: [0.16, -1, 0], fL: [0.02, -1, 0.1], aR: [-0.16, -1, 0], fR: [-0.02, -1, 0.1] }, s: 1.04, cut: 1 },
    look: { aL: [0.22, -1, 0], fL: [0.02, -1, 0.15], aR: [-0.22, -1, 0], fR: [-0.02, -1, 0.15] },
    name: 'ミオ', h: 1.01, head: 0.9, bib: '4',
    hair: { a: '#26302f', b: '#121a1c', tip: '#2f4038', in: '#5d8a4e', in2: '#38562f', hi: '#6f8a80' }, eye: { d: '#1d2418', m: '#5b6b38', l: '#b9bf72', g: '#eef0b4', ps: 0.86 },
    face: { ex: 1.04, ey: 0.82, tilt: 0.1, jaw: 0.1, chin: 0.001, iris: 0.95, brow: -0.05, browT: 1.25, browY: -0.002 }, skin: { tone: '#f9e6da', blush: 0.14 }, mood: { MTH_Small: 0.35, MTH_Down: 0.15 },
    wear: { top: '#66713f', trim: '#e6dfc4', side: '#3e4828', zip: 1, plain: 0, pants: '#5d616e', pantsTrim: '#40434e', hem: 0.15, loose: 0.024, sleeves: '#66713f', cuff: '#3e4828', sleeve: 0.026, shoe: ['#6a4c38', '#d8c8a8'] }, 
    locks: ({ guide }) => { const out = [].concat(
      ring(guide, 13, 58, 302, 74, 0.205, 0.062, 0.013, (k) => ({ tuck: 0.8, off: 0.085, sweep: (0.5 - k) * 1.1, stiff: 0.5 })), ring(guide, 7, 110, 250, 30, 0.12, 0.06, 0.011, (k) => ({ tuck: 0.6, off: 0.05, sweep: (0.5 - k) * 1.4, stiff: 0.5 })),
      // 右目をかくす前髪
      [[-47, 0.2, 0.046, 0.12], [-36, 0.196, 0.052, 0.16], [-25, 0.19, 0.052, 0.14], [-14, 0.176, 0.05, 0.02], [-3, 0.15, 0.046, -0.1]].map(([a, l, w, s], i) => L(guide, a, 70, l + 0.055, w * 1.1, 0.013, { sweep: s, off: 0.15 + i * 0.006, tuck: 0.12 })), [[13, 0.116, 0.044, 0.1], [26, 0.122, 0.046, 0.14], [38, 0.14, 0.044, 0.12], [49, 0.17, 0.038, 0.08]].map(([a, l, w, s]) => L(guide, a, 70, l + 0.05, w * 1.1, 0.012, { sweep: s, off: 0.13 })),
      [1, -1].map((s) => L(guide, s * 60, 62, 0.255, 0.028, 0.011, { off: 0.11 }))); for (let i = 0; i < 7; i++) { const a = i / 7 * 6.283, x = Math.cos(a) * 0.011, y = Math.sin(a) * 0.008; out.push({ g: guide({ from: [x, 1.402 + y, -0.118], dir: [x * 6, -0.5, -0.85], len: 0.46 + (i % 3) * 0.03, n: 13, keep: 0.6 }), w: 0.024, t: 0.016, prof: 'tail', col: i % 3 === 1 ? 1 : 0, stiff: 0.05, off: () => [x * 1.3, y * 1.6] }); } return out; },
    extra: ({ stick, solid, T: Q }) => { stick('head', put(solid(new Q.TorusGeometry(0.0165, 0.007, 8, 18), '#66713f'), [0, 1.4, -0.124], [0.5, 0, 0]));
      // 目印：自分には一度も向けたことがないカメラ
      const strap = '#2c2a26'; stick('upperChest', solid(tubeAt([[0.055, 1.335, -0.03], [0.074, 1.312, 0.03], [0.07, 1.25, 0.098], [0.045, 1.17, 0.13], [0.03, 1.135, 0.134]], 0.0042), strap)); stick('upperChest', solid(tubeAt([[-0.055, 1.335, -0.03], [-0.074, 1.312, 0.03], [-0.07, 1.25, 0.098], [-0.045, 1.17, 0.13], [-0.03, 1.135, 0.134]], 0.0042), strap)); stick('upperChest', solid(tubeAt([[-0.055, 1.335, -0.03], [-0.03, 1.34, -0.062], [0.03, 1.34, -0.062], [0.055, 1.335, -0.03]], 0.0042), strap));
      const cam = [put(solid(slab(0.082, 0.05, 0.026, 0.16), '#34343c'), [0, 1.118, 0.142]), put(solid(slab(0.082, 0.012, 0.027, 0.2), '#c8c4b8'), [0, 1.148, 0.142]), put(solid(new Q.CylinderGeometry(0.0205, 0.0215, 0.028, 20), '#1f1f26'), [0.006, 1.116, 0.168], [Math.PI / 2, 0, 0]), put(solid(new Q.CylinderGeometry(0.015, 0.015, 0.004, 20), '#6f94b8'), [0.006, 1.116, 0.1835], [Math.PI / 2, 0, 0]), put(solid(new Q.CylinderGeometry(0.006, 0.006, 0.008, 10), '#e0584a'), [-0.028, 1.157, 0.142])]; for (const m of cam) stick('upperChest', m); }
  },
  coco: {
    say: 'みんな、私なしで約束してた', worry: '3人でいると、いつも自分だけ外れる。笑ってごまかす', mark: '3人でおそろいに買った、3色の髪ゴム。今もつけているのは、ココだけ', shadow: '3つに分かれて、2つは先に行ってしまう',
    stand: { q: { hd: [-0.13, 1, 0.0], sp: [0.05, 1, 0.02], aR: [-0.8, -0.1, 0.3], fR: [-0.1, 1, 0.16], aL: [0.3, -0.85, 0.2], fL: [-0.35, -0.55, 0.75], tL: [0.12, -1, 0.02], sL: [0.02, -1, -0.03], tR: [-0.06, -1, 0.05], sR: [-0.05, -1, -0.12] }, face: { smile: 0.9, mouth: 0.6 }, open: 1 }, shade: { q: { hd: [0, 0.8, 0.45], aL: [0.12, -1, 0.05], fL: [0, -1, 0.15], aR: [-0.12, -1, 0.05], fR: [0, -1, 0.15] }, s: 1, away: 1 },
    name: 'ココ', h: 0.935, head: 0.955, bib: '6',
    hair: { a: '#c98f5e', b: '#8a5338', tip: '#dfae78', in: '#b67a4c', hi: '#f6d9a6' }, eye: { d: '#123a36', m: '#2f9c86', l: '#9ff0d0', g: '#f0fff0', ps: 0.92 },
    face: { ex: 1.03, ey: 1.14, tilt: -0.07, jaw: -0.07, cheek: 0.045, short: 0.08, round: 0.14, iris: 1.08, brow: 0.05, browT: 1.3, browY: 0.003 }, skin: { tone: '#fff0e4', blush: 0.5 }, mood: { MTH_Joy: 0.32, EYE_Fun: 0.1 },
    wear: { top: '#4fc4a0', trim: '#fff8e6', side: '#2c8c78', zip: 1, pants: '#ece6da', pantsTrim: '#4fc4a0', hem: 0.63, loose: 0.026, tights: '#3a4b5c', sleeves: '#4fc4a0', cuff: '#fff8e6', sleeve: 0.028, shoe: ['#ffc94a', '#ff7f6a'] },
    locks: ({ guide, onHead }) => { const out = [].concat(
      ring(guide, 14, 56, 304, 76, 0.2, 0.06, 0.013, (k) => ({ tuck: 0.7, off: 0.085, sweep: (k < 0.5 ? -1 : 1) * 0.42, stiff: 0.5 })), ring(guide, 7, 118, 242, 24, (k, i) => 0.115 + zig(i, 0.014, 0), 0.044, 0.01, { off: 0.05, flare: 0.3 }),
      [[-50, 0.2, 0.03, 0], [-40, 0.15, 0.038, -0.12], [-26, 0.132, 0.042, -0.1], [-12, 0.12, 0.042, -0.05], [2, 0.118, 0.04, 0.04], [16, 0.122, 0.042, 0.08], [30, 0.136, 0.04, 0.12], [43, 0.155, 0.036, 0.12], [52, 0.205, 0.03, 0]].map(([a, l, w, s]) => L(guide, a, 66, l + 0.045, w * 1.12, 0.0135, { sweep: s, off: 0.14, tuck: 0.1 })));
      for (const s of [1, -1]) { const c = new T.Vector3(s * 0.072, 1.607, -0.034), ax = new T.Vector3(s * 0.62, 0.78, -0.05).normalize(), u = new T.Vector3(0, 0, 1).cross(ax).normalize(), v = ax.clone().cross(u); // お団子
        for (const [r, up, w, t, ph] of [[0.027, 0.012, 0.036, 0.024, 0], [0.022, 0.027, 0.034, 0.021, 2], [0.01, 0.04, 0.03, 0.02, 4]]) { const P = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * 6.5 + ph; P.push(c.clone().addScaledVector(u, Math.cos(a) * r).addScaledVector(v, Math.sin(a) * r).addScaledVector(ax, up)); } out.push({ g: { P, free: 26 }, w, t, prof: 'tube', col: ph === 2 ? 1 : 0, flat: 1, v: ph === 2 ? 0.42 : 0.3 }); }
        out.push(L(guide, s * 62, 60, 0.17, 0.018, 0.009, { off: 0.12, flare: 0.5, curl: s * 0.4 })); } return out; },
    extra: ({ stick, solid }) => { // 目印：3人でおそろいに買った、3色の髪ゴム。いまもつけているのは、ココだけ
      const C = ['#ff6f7d', '#ff6f7d', '#ffd24a', '#ffd24a', '#6aa8ff', '#6aa8ff']; C.forEach((c, i) => { const s = i % 2 ? -1 : 1, k = i >> 1, ax = new T.Vector3(s * 0.62, 0.78, -0.05).normalize(), m = solid(new T.TorusGeometry(0.0335 - k * 0.0016, 0.0058, 8, 30), c), p = new T.Vector3(s * 0.072, 1.607, -0.034).addScaledVector(ax, -0.021 + k * 0.0092); m.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), ax); m.position.copy(p); m.updateMatrix(); stick('head', m); });
      const hood = new T.TorusGeometry(0.072, 0.03, 10, 26, Math.PI * 1.35); hood.rotateZ(-Math.PI * 0.175); hood.scale(1.1, 1.05, 1); stick('upperChest', put(solid(hood, '#4fc4a0'), [0, 1.318, -0.022], [-Math.PI / 2 - 0.42, 0, 0])); }
  },
  sora: {
    say: '夢を書く欄が、いつも白い', worry: 'やりたいことがない。人の世話なら、できるのに', mark: '白紙のゼッケン。番号を聞かれて、書けなかった', shadow: '中が白く、ふちだけが見える',
    stand: { q: { hd: [0.1, 1, 0.06], sp: [-0.04, 1, 0.0], aL: [0.32, -1, 0.0], fL: [0.05, -0.96, 0.3], aR: [-0.2, -0.68, 0.62], fR: [0.42, 0.95, 0.02], tL: [0.1, -1, 0.06], sL: [0.0, -1, -0.08], tR: [-0.1, -1, 0.0], sR: [0.0, -1, -0.02] }, face: { smile: 0.2, mouth: 0, eye: 0.86 } }, shade: { q: { hd: [0, 1, 0.05], aL: [0.5, -0.85, 0.1], fL: [0.5, -0.4, 0.5], aR: [-0.5, -0.85, 0.1], fR: [-0.5, -0.4, 0.5] }, s: 1.04, hollow: 1 },
    name: 'ソラ', h: 1.0, head: 0.905, bib: '',
    hair: { a: '#38507e', b: '#1f2c52', tip: '#5a7cae', in: '#6f97c8', in2: '#3f5f92', hi: '#a4bfe6' }, eye: { d: '#14234a', m: '#4670a8', l: '#b4dcf2', g: '#ffffff', ps: 0.8 },
    face: { ex: 0.98, ey: 0.86, tilt: -0.17, jaw: 0.03, chin: 0.002, round: 0.06, iris: 1.0, brow: 0.07, browT: 1.15 }, skin: { tone: '#fdeee6', blush: 0.24 }, mood: { MTH_Fun: 0.12, BRW_Sorrow: 0.15 },
    wear: { top: '#f4f6fa', trim: '#7fa8d6', side: '#a9c8e8', pants: '#26335a', pantsTrim: '#7fa8d6', hem: 0.42, loose: 0.036, tights: '#e9ecf4', sleeves: '#a9cdea', cuff: '#86b2da', sleeve: 0.018, shoe: ['#86b2da', '#fbfdff'] },
    locks: ({ guide }) => [].concat(
      ring(guide, 15, 50, 310, 74, (k, i) => 0.31 + zig(i, 0.02, -0.02), 0.058, 0.015, (k, i) => ({ off: 0.11, wave: 0.42, ph: i * 1.3, flare: 0.14 })), ring(guide, 11, 74, 286, 36, (k, i) => 0.24 + zig(i, 0.02, 0), 0.05, 0.013, (k, i) => ({ off: 0.06, wave: 0.45, ph: i * 2.1, col: 1, flare: 0.2 })),
      [1, -1].flatMap((s) => [[46, 0.27, 0.034], [58, 0.3, 0.036]].map(([a, l, w], i) => L(guide, s * a, 64, l, w, 0.013, { off: 0.13, wave: 0.4, ph: s + i * 2 }))),
      [[-46, 0.165, 0.044, -0.06], [-32, 0.144, 0.05, -0.14], [-18, 0.126, 0.05, -0.2], [-5, 0.112, 0.046, -0.22], [8, 0.11, 0.044, -0.12], [21, 0.124, 0.048, 0.1], [34, 0.142, 0.048, 0.14], [47, 0.165, 0.042, 0.08]].map(([a, l, w, s], i) => L(guide, a, 69, l + 0.055, w * 1.12, 0.013, { sweep: s, off: 0.15, wave: 0.12, ph: i })), [L(guide, 150, 82, 0.09, 0.013, 0.005, { lift: 0.3, off: 0.18, sweep: 0.7 })]),
    extra: ({ stick, solid }) => { const f = '#d9b36a'; for (const s of [1, -1]) { const g = new T.TorusGeometry(0.0255, 0.0016, 8, 32); g.scale(1.06, 1, 1); stick('head', put(solid(g, f), [s * 0.0365, 1.437, 0.0835], [-0.05, s * 0.2, 0])); stick('head', solid(tubeAt([[s * 0.062, 1.443, 0.079], [s * 0.085, 1.447, 0.045], [s * 0.099, 1.447, 0.0]], 0.0014, 12), f)); } stick('head', solid(tubeAt([[-0.011, 1.441, 0.0875], [0, 1.4445, 0.0905], [0.011, 1.441, 0.0875]], 0.0015, 8), f));
      const s = new T.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 + Math.PI / 2, r = i % 2 ? 0.0068 : 0.0145; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); const g = new T.ExtrudeGeometry(s, { depth: 0.003, bevelEnabled: true, bevelSize: 0.0012, bevelThickness: 0.0012, bevelSegments: 1 }); stick('head', put(solid(g, '#ffd86a'), [-0.072, 1.522, 0.083], [-0.2, -0.62, 0.2])); }
  }
};
