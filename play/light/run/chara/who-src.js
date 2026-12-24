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

// 立ちえり：外と、うら地の2枚
const collarOf = (stick, solid, put2, out, inn, edge, o) => { const mk = (r0, r1, h, c) => { const g = new T.CylinderGeometry(r1, r0, h, 32, 1, true, o.open, Math.PI * 2 - o.open * 2); return solid(g, c, { side: 1 }); }; stick('upperChest', put(mk(o.r0, o.r1, o.h, out), [0, 1.296 + o.h / 2 - 0.018, -0.022], [0.2, 0, 0], [1.1, 1, 1])); stick('upperChest', put(mk(o.r0 - 0.003, o.r1 - 0.003, o.h - 0.002, inn), [0, 1.296 + o.h / 2 - 0.018, -0.022], [0.2, 0, 0], [1.1, 1, 1])); if (edge) stick('upperChest', put(mk(o.r1 + 0.0006, o.r1 + 0.0012, 0.004, edge), [0, 1.296 + o.h - 0.02, -0.022 + (o.h / 2 - 0.002) * 0.2], [0.2, 0, 0], [1.1, 1, 1])); };
const rinaBand = ({ stick, solid, canvasTex, copy, cloth, boneAt }) => {
      // 目印：何度も書き直した「夢の紙」を折って巻いた、手首のバンド
      const paper = canvasTex(512, 64, (c) => { c.fillStyle = '#fff6dc'; c.fillRect(0, 0, 512, 64); c.strokeStyle = '#9db4d8'; c.lineWidth = 1.5; for (let y = 10; y < 64; y += 11) { c.beginPath(); c.moveTo(0, y); c.lineTo(512, y); c.stroke(); } c.strokeStyle = '#3a3550'; c.lineWidth = 2.6; for (let i = 0; i < 46; i++) { const x = 8 + i * 11, y = 15 + (i % 4) * 11; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 2, y - 8, x + 6, y + 6, x + 9, y - 3); c.stroke(); } c.strokeStyle = '#e8402c'; c.lineWidth = 4; for (const [x, y, l] of [[30, 20, 90], [150, 42, 120], [300, 30, 80], [410, 50, 90]]) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + l, y - 3); c.moveTo(x, y + 5); c.lineTo(x + l, y + 2); c.stroke(); } c.fillStyle = 'rgba(120,80,60,.25)'; for (const x of [70, 200, 330, 460]) c.fillRect(x, 0, 3, 64); });
      const g = new T.CylinderGeometry(0.0262, 0.0275, 0.03, 20, 1, true), ms = copy(cloth, paper, '#cdb6c8', '#5a4450'); ms.forEach((_, i) => g.addGroup(0, g.index.count, i)); ms[0].side = T.DoubleSide; const b = new T.Mesh(g, ms), h = boneAt('leftHand').lerp(boneAt('leftLowerArm'), 0.17); stick('leftLowerArm', put(b, h.toArray(), [0, 0, Math.PI / 2], [1.06, 1, 1.12])); const fold = solid(slab(0.02, 0.016, 0.004, 0.05), '#fff6dc'); stick('leftLowerArm', put(fold, [h.x, h.y, h.z + 0.0315], [0, 0, 0.5]));
};

export const WHO = {
  rina: {
    say: '言ったら、笑われるから', worry: '夢を「無理」と言われてきた。笑いながら、止まれない', mark: '手首のバンド。何度も書き直した「夢の紙」を折って、巻いている', shadow: '半歩おくれて、口をおさえている',
    stand: { q: { aL: [0.2, -0.85, 0.42], fL: [-0.62, 0.42, 0.62], aR: [-0.22, -0.86, 0.36], fR: [0.72, 0.12, 0.62], sp: [-0.05, 1, 0.03], ch: [0.05, 1, 0], hd: [-0.04, 1, 0.02], pdrop: 0.09, tL: [-0.09, -1, 0.03], sL: [-0.03, -1, -0.05], tR: [0.03, -1, 0.2], sR: [-0.05, -1, -0.2], pR: 0.12, yL: 0.12, yR: -0.4 }, face: { smile: 0.55, mouth: 0.15 } }, shade: { q: { hd: [0, 0.9, 0.3], aR: [-0.18, -0.55, 0.75], fR: [0.42, 0.86, 0.12], aL: [0.12, -1, 0.1], fL: [-0.5, -0.45, 0.6] }, yaw: -0.75, s: 0.9 },
    look: { aL: [0.1, -0.72, 0.6], fL: [-0.42, 0.86, 0.3], aR: [-0.16, -1, 0.05], fR: [0, -0.95, 0.3] },
    name: 'リナ', h: 1, head: 0.9, bib: '3',
    lux: { rim: '#ffd8c0', rimK: 0.3, wisps: 2, acK: 0.15 },
    hair: { lux: 1, round: 0.55, flow: 1, a: '#5a3038', b: '#331a26', tip: '#c65a4c', tip2: '#f0a07a', dip: [0.24, 0.4], in: '#a8463e', in2: '#7a2c34', ac: '#a04a44', acTip: '#f0a07a', hi: '#f0c0b0', hi2: '#c8705e', shade: '#7a5a9e', rim: '#6a4a8a' }, eye: { d: '#4a0c1c', m: '#e0281f', l: '#ff8a34', g: '#ffe27a', lux: '#ff5a9a', star: '#ffd25a' },
    face: { ex: 1.04, ey: 1.06, tilt: 0.05, jaw: 0.02, iris: 1.04, brow: -0.07, browT: 1.7 }, skin: { tone: '#fff1e6', blush: 0.4, eyeC: 'rgba(255,70,60,A)' }, mood: { BRW_Angry: 0.18, MTH_Fun: 0.25 },
    // 服：リナが自分で選んだもの。何年も着ている大きめのスウェットと、動きやすい白いプリーツ（下は短パンとタイツ）。胸の小さなほうき星は、自分でぬったししゅう
    wear: { top: '#e08a72', trim: '#fff3e4', shade: '#c9a0a8', pants: '#54424e', waist: '#f6ead8', hem: 0.685, loose: 0.018, tights: '#54424e', sleeves: '#e08a72', cuff: '#c8705c', sleeve: 0.021, endL: 0.46, shoe: ['#fff3e4', '#e08a72'], noNeck: 1, plain: 1, folds: 1, bibS: 0.62, bibY: 4, fit: { hem: 0.85, gather: 0.08, puff: 0.06, sleeve: 0.018, slim: 0.08 },
      art: (c, front) => { const g = c.createLinearGradient(0, 60, 0, 420); g.addColorStop(0, '#e08a72'); g.addColorStop(1, '#dc826b'); c.fillStyle = g; c.fillRect(0, 40, 512, 440);
        if (front) { c.fillStyle = 'rgba(120,40,30,.3)'; c.fillRect(253, 60, 8, 108); c.fillStyle = '#fff3e4'; c.fillRect(254, 60, 4, 108); c.fillRect(252, 66, 8, 16);
          c.save(); c.translate(312, 176); c.fillStyle = '#fff3e4'; c.beginPath(); for (let i = 0; i < 10; i++) { const a = i / 10 * 6.283 - 1.571, d = i % 2 ? 4 : 8.5; c.lineTo(Math.cos(a) * d, Math.sin(a) * d); } c.fill(); c.strokeStyle = '#fff3e4'; c.lineWidth = 2; c.lineCap = 'round'; for (const [x, y, l] of [[-9, 3, 22], [-8, 8, 15], [-11, -2, 12]]) { c.setLineDash([4, 3]); c.beginPath(); c.moveTo(x, y); c.lineTo(x - l, y + l * 0.45); c.stroke(); } c.restore(); }
        c.fillStyle = '#c8705c'; c.fillRect(40, 398, 432, 60); c.strokeStyle = 'rgba(80,20,20,.16)'; c.lineWidth = 2; for (let x = 100; x < 420; x += 7) { c.beginPath(); c.moveTo(x, 398); c.lineTo(x, 450); c.stroke(); } } },
    skirt: ({ canvasTex }) => ({ len: 0.222, shade: '#c8a8b0', line: '#6a4a4a', tex: canvasTex(128, 256, (c) => { const g = c.createLinearGradient(0, 0, 128, 0); g.addColorStop(0, '#e2cab6'); g.addColorStop(0.3, '#fff6ea'); g.addColorStop(1, '#f3e2d0'); c.fillStyle = g; c.fillRect(0, 0, 128, 256); c.fillStyle = '#e08a72'; c.fillRect(0, 234, 128, 6); }) }),
    // 髪：大きなふさで形を作り、毛先を2〜3本ずつ寄せる。中・細いふさは、すき間と動きのためだけに足す
    locks: ({ flow, guide }) => { const out = [], add = (az, to, y, w, o) => out.push(Object.assign({ g: flow(Object.assign({ az, to, y }, o)), w, t: 0.012, prof: 'tip', flex: y < 1.42 ? 0.6 : 0.3 }, o && o.k)), clump = (az, to, y, w, o) => { o = o || {}; const c = Object.assign({}, o), sd = o.side || 1; add(az, to, y, w, c); add(az + sd * w * 170, to + sd * w * 120, y + 0.016, w * 0.56, Object.assign({}, c, { off: (c.off || 0) + 0.003 })); if (o.three) add(az - sd * w * 190, to - sd * w * 150, y + 0.026, w * 0.42, Object.assign({}, c, { off: (c.off || 0) + 0.002 })); };
      // 内がわ：えりあしまで、暗い色でうめる
      for (let i = 0; i < 13; i++) { const az = 72 + i * 18; add(az, az + (i % 2 ? 5 : -5), 1.352 + (i % 3) * 0.007, 0.062, { off: -0.008, s: 0.3, n: 10, k: { col: 1 } }); }
      // 後ろと横：つむじから下りる大きなふさ。毛先はとなりどうしで寄せ、ところどころ外へはねる
      for (const [az, to, y, w, sd, fl, bow] of [[78, 88, 1.374, 0.064, -1, 0.004, 4], [103, 101, 1.39, 0.074, 1, 0.03, -5], [130, 138, 1.366, 0.07, -1, 0.004, 5], [156, 152, 1.384, 0.076, 1, 0.022, -4], [181, 189, 1.358, 0.07, -1, 0, 5], [207, 202, 1.38, 0.076, 1, 0.02, -5], [232, 236, 1.364, 0.07, -1, 0.004, 5], [258, 252, 1.392, 0.074, 1, 0.034, -5], [283, 275, 1.372, 0.064, 1, 0.006, -4]]) clump(az, to, y, w, { side: sd, off: 0.006, flick: fl, s: 0.03, bow, three: 1 });
      // 顔の横：あごへ向かう、細長いふさ
      add(60, 65, 1.348, 0.036, { off: 0.008, s: 0.08, lean: -0.016, bow: 4 }); add(71, 74, 1.382, 0.03, { off: 0.011, s: 0.08, flick: 0.012 }); add(-58, -63, 1.36, 0.034, { off: 0.008, s: 0.08, lean: 0.014, bow: -4 }); add(-70, -74, 1.39, 0.03, { off: 0.011, s: 0.08, flick: 0.016 });
      // 前髪：分け目（少し左）から左右へ流す。大・中・小
      for (const [az, to, y, w, o] of [[19, 36, 1.46, 0.054, 0.01], [34, 52, 1.436, 0.046, 0.007], [5, 17, 1.47, 0.046, 0.011], [-5, -9, 1.478, 0.034, 0.008], [-15, -25, 1.462, 0.052, 0.011], [-31, -43, 1.446, 0.048, 0.008], [-46, -56, 1.42, 0.04, 0.006], [48, 61, 1.41, 0.036, 0.006], [11, 29, 1.478, 0.018, 0.017], [27, 45, 1.452, 0.016, 0.015], [-9, -17, 1.472, 0.016, 0.017], [-24, -36, 1.458, 0.018, 0.015]]) add(az, to, y, w, { off: o, s: 0.05, bow: az > 0 ? -7 : 7 });
      // 細いふさ：つやの切れ目と、外へはねる毛先
      for (const [az, to, y, w, fl] of [[95, 105, 1.388, 0.016, 0.045], [122, 119, 1.376, 0.014, 0.02], [169, 175, 1.378, 0.015, 0.024], [218, 212, 1.38, 0.014, 0.03], [246, 243, 1.384, 0.016, 0.03], [270, 262, 1.386, 0.016, 0.05]]) add(az, to, y, w, { off: 0.014, s: 0.08, flick: fl, k: { col: 3, t: 0.006 } });
      // 頭のてっぺんのはね毛：いつもの2本
      out.push(L(guide, 172, 82, 0.115, 0.015, 0.006, { lift: 0.42, off: 0.14, sweep: 0.5, prof: 'tip' }), L(guide, 150, 82, 0.075, 0.01, 0.005, { lift: 0.3, off: 0.15, sweep: -0.5, prof: 'tip' }));
      return out; },
    extra: ({ stick, solid, canvasTex, copy, cloth, boneAt }) => {
      collarOf(stick, solid, put, '#e08a72', '#fff3e4', null, { r0: 0.076, r1: 0.075, h: 0.044, open: 0.42 });
      stick('head', put(solid(slab(0.034, 0.0052, 0.003), '#fff3e4'), [0.083, 1.53, 0.093], [-0.28, 0.72, -0.1]));
      rinaBand({ stick, solid, canvasTex, copy, cloth, boneAt }); // 目印：「夢の紙」のバンド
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
  },
  // ---- 2026-12-24 本人「12人にしよ」「登場人物も３Dに」：となりの組の6人。悩みは企画書 #girls。走る場面では、軽い体（lite.bin）だけを使う
  toki: { // 時間がない子：働きながら走る。髪をまとめ直す間もない
    say: 'あと10分だけ、走れる', worry: '働きながらで、時間がない', mark: 'ジャージの下から出たままの、エプロンのひも', shadow: '', stand: { q: {} }, name: '', h: 1.02, head: 0.895, bib: '7',
    hair: { a: '#4a3a34', b: '#231a1c', tip: '#7a5a42', in: '#5e4538', hi: '#c0987a' }, eye: { d: '#2e1a0e', m: '#a06a2a', l: '#f0c060', g: '#fff0b8' },
    face: { ex: 1.0, ey: 0.9, tilt: 0.04, jaw: 0.05, iris: 0.98, brow: -0.02, browT: 1.3 }, skin: { tone: '#f8e2d2', blush: 0.25 }, mood: { MTH_Fun: 0.12 },
    wear: { top: '#3a4a86', trim: '#f2ead8', side: '#28335e', zip: 1, pants: '#2a2e44', pantsTrim: '#f2ead8', hem: 0.5, loose: 0.02, tights: '#23232f', sleeves: '#3a4a86', cuff: '#28335e', sleeve: 0.022, shoe: ['#e9e4d8', '#3a4a86'] },
    locks: ({ guide }) => { const out = [].concat(
      ring(guide, 13, 58, 302, 74, 0.17, 0.062, 0.013, (k) => ({ tuck: 0.7, off: 0.075, sweep: (0.5 - k) * 1.6, stiff: 0.5 })), ring(guide, 7, 110, 250, 34, 0.1, 0.058, 0.011, (k) => ({ tuck: 0.6, off: 0.05, sweep: (0.5 - k) * 1.7, stiff: 0.5 })),
      [[-46, 0.2, 0.034, -0.12], [-32, 0.13, 0.042, -0.2], [-18, 0.108, 0.044, -0.24], [-4, 0.1, 0.04, -0.2], [9, 0.112, 0.042, 0.2], [23, 0.126, 0.044, 0.24], [37, 0.15, 0.04, 0.2], [48, 0.21, 0.03, 0.1]].map(([a, l, w, s]) => L(guide, a, 68, l + 0.05, w * 1.1, 0.013, { sweep: s, off: 0.14 })),
      [1, -1].flatMap((s) => [[58, 0.24, 0.016], [70, 0.2, 0.014], [82, 0.17, 0.013]].map(([a, l, w]) => L(guide, s * a, 60, l, w, 0.008, { off: 0.13, wave: 0.2, ph: a })))); // 出たままの後れ毛
      for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283, x = Math.cos(a) * 0.015, y = Math.sin(a) * 0.012; out.push({ g: guide({ from: [x, 1.572 + y, -0.118], dir: [x * 9, 0.35 + y * 6, -0.95], len: 0.34 + (i % 3) * 0.035, n: 14, keep: 0.85, flare: 0.1 }), w: 0.034, t: 0.02, prof: 'tail', col: i % 3 === 1 ? 1 : 0, stiff: 0.05, off: () => [x * 1.3, y * 1.4] }); } return out; },
    extra: ({ stick, solid }) => { stick('head', put(solid(new T.TorusGeometry(0.021, 0.008, 8, 18), '#f2ead8'), [0, 1.572, -0.122], [0.25, 0, 0])); const c = '#f6efe0';
      for (const s of [1, -1]) { stick('spine', put(solid(slab(0.075, 0.045, 0.008, 0.45), c), [s * 0.043, 0.985, -0.142], [0.1, s * 0.3, s * 0.28])); stick('spine', put(solid(slab(0.022, 0.21, 0.004, 0.08), c), [s * 0.026, 0.86, -0.152], [-0.08, 0, s * 0.1])); } stick('spine', put(solid(slab(0.024, 0.03, 0.016, 0.4), '#e2d6c0'), [0, 0.985, -0.148])); }
  },
  mata: { // やり直している子：短いえんぴつを、すてられない
    say: 'もう1回、のほうが長い', worry: '何度もやり直して、同じ年の子に先を行かれた', mark: '胸のポケットの、短くなったえんぴつ3本', shadow: '', stand: { q: {} }, name: '', h: 1.0, head: 0.9, bib: '8',
    hair: { a: '#8f86a8', b: '#5a5276', tip: '#b4acc8', in: '#6d6488', hi: '#e2dcf0' }, eye: { d: '#241c3a', m: '#6a5aa0', l: '#c0b4f0', g: '#f4f0ff' },
    face: { ex: 1.02, ey: 0.95, tilt: -0.05, jaw: 0.02, iris: 1, brow: 0.03, browT: 1.2 }, skin: { tone: '#fdeee6', blush: 0.25 }, mood: { MTH_Small: 0.15 },
    wear: { top: '#b9b2d4', trim: '#5c5488', side: '#8c84b4', pants: '#4a4668', pantsTrim: '#b9b2d4', hem: 0.62, loose: 0.02, tights: '#33304a', sleeves: '#f2eff8', cuff: '#8c84b4', sleeve: 0.014, shoe: ['#5c5488', '#f2eff8'] },
    locks: ({ guide }) => [].concat(
      ring(guide, 15, 48, 312, 74, (k, i) => 0.235 + zig(i, 0.006, -0.004), 0.058, 0.014, { off: 0.105, tuck: 0.35, prof: 'blunt' }), ring(guide, 11, 74, 286, 36, 0.165, 0.054, 0.012, { off: 0.06, tuck: 0.3, col: 1, prof: 'blunt' }),
      [1, -1].flatMap((s) => [[45, 0.235, 0.036], [57, 0.24, 0.036]].map(([a, l, w]) => L(guide, s * a, 62, l, w, 0.013, { off: 0.13, tuck: 0.2 }))),
      [[-40, 0.12, 0.044, -0.4], [-26, 0.1, 0.046, -0.6], [-10, 0.085, 0.046, -0.9], [6, 0.1, 0.044, 0.5], [20, 0.125, 0.046, 0.25], [34, 0.145, 0.044, 0.16]].map(([a, l, w, s]) => L(guide, a, 69, l + 0.055, w * 1.12, 0.013, { sweep: s, off: 0.14 }))),
    extra: ({ stick, solid }) => { for (const [x, y, r] of [[-0.052, 1.533, 0.5], [-0.066, 1.518, 0.62]]) stick('head', put(solid(slab(0.04, 0.0062, 0.0036, 0.4), '#ffd86a'), [x, y, 0.0925], [-0.25, -0.5, r]));
      stick('upperChest', put(solid(slab(0.05, 0.052, 0.006, 0.12), '#8c84b4'), [0.066, 1.196, 0.094], [-0.12, 0.35, 0])); ['#ffb84a', '#6ab7e8', '#ff7f8a'].forEach((c, i) => { stick('upperChest', put(solid(new T.CylinderGeometry(0.0042, 0.0042, 0.04, 7), c), [0.053 + i * 0.012, 1.23 + (i % 2) * 0.006, 0.0925 - i * 0.004], [-0.12, 0, (i - 1) * 0.12])); stick('upperChest', put(solid(new T.ConeGeometry(0.0042, 0.011, 7), '#f6dcc0'), [0.053 + i * 0.012, 1.2555 + (i % 2) * 0.006, 0.0895 - i * 0.004], [-0.12, 0, (i - 1) * 0.12])); }); }
  },
  tou: { // 遠くから来た子：地元では一番、都会ではふつう
    say: '地元では、一番だったのに', worry: '遠くから来た。ここでは、だれも自分を知らない', mark: 'くつの底に残った、ふるさとの土', shadow: '', stand: { q: {} }, name: '', h: 1.05, head: 0.89, bib: '9',
    hair: { a: '#3c4a3e', b: '#1b2520', tip: '#5e7258', in: '#2c3a30', hi: '#9ab08e' }, eye: { d: '#1a2a30', m: '#3e7c8c', l: '#a0dce0', g: '#f0ffff' },
    face: { ex: 1.02, ey: 0.98, tilt: 0, jaw: 0.0, round: 0.05, iris: 1.03, brow: 0, browT: 1.6 }, skin: { tone: '#f3d8c2', blush: 0.4, freckle: 1 }, mood: { MTH_Fun: 0.1 },
    wear: { top: '#4a86b8', trim: '#fdf6e4', side: '#2f5f8c', yoke: '#fdf6e4', pants: '#3b4454', pantsTrim: '#4a86b8', hem: 0.16, loose: 0.028, sleeves: '#4a86b8', cuff: '#fdf6e4', sleeve: 0.02, shoe: ['#d8cdb8', '#8a6242'] },
    locks: ({ guide }) => { const out = [].concat(
      ring(guide, 13, 58, 302, 76, 0.215, 0.064, 0.014, (k) => ({ tuck: 0.8, off: 0.09, sweep: (0.5 - k) * 0.8, stiff: 0.5 })), ring(guide, 7, 110, 250, 30, 0.13, 0.06, 0.012, (k) => ({ tuck: 0.6, off: 0.055, sweep: (0.5 - k) * 1.1, stiff: 0.5 })),
      [[-48, 0.18, 0.042, 0], [-34, 0.142, 0.048, -0.04], [-19, 0.13, 0.048, -0.02], [-5, 0.124, 0.046, 0.02], [9, 0.124, 0.046, 0.04], [23, 0.13, 0.048, 0.06], [37, 0.146, 0.046, 0.06], [49, 0.185, 0.04, 0]].map(([a, l, w, s]) => L(guide, a, 68, l + 0.046, w * 1.12, 0.013, { sweep: s, off: 0.14, tuck: 0.08 })));
      const g = guide({ from: [0, 1.395, -0.112], dir: [0, -0.6, -0.8], len: 0.42, n: 34, keep: 0.6 }); for (let s = 0; s < 3; s++) { const ph = s * 2.094; out.push({ g, w: 0.05, t: 0.024, prof: 'tube', col: s === 1 ? 1 : 0, stiff: 0.05, off: (i, k) => { const a = i * 0.52 + ph, r = 1 - k * 0.4; return [Math.sin(a) * 0.026 * r, Math.sin(2 * a) * 0.013 * r]; } }); }
      const e = g.P[33], d = g.P[33].clone().sub(g.P[32]).normalize(); for (const q of [-1, 0, 1]) out.push({ g: { P: g.P.slice(30).map((p, i) => i < 3 ? p.clone() : e.clone().addScaledVector(d, 0.06).add(new T.Vector3(q * 0.016, 0, 0))), free: 0 }, w: 0.03, t: 0.016, stiff: 0.05 }); return out; },
    extra: ({ stick, solid }) => { for (const s of ['left', 'right']) stick(s + 'Foot', put(solid(slab(0.07, 0.17, 0.012, 0.3), '#7a5233'), [(s === 'left' ? 1 : -1) * 0.083, 0.007, 0.028], [Math.PI / 2, 0, 0])); }
  },
  mori: { // 家をあけられない子：いつでも電話に出られるように
    say: 'もう帰らなきゃ', worry: '家族の世話で、長く家をあけられない', mark: '腕につけたスマホ。家からの電話を待っている', shadow: '', stand: { q: {} }, name: '', h: 0.98, head: 0.91, bib: '10',
    hair: { a: '#8a5e66', b: '#523640', tip: '#b08088', in: '#6c4a52', hi: '#e6bcc0' }, eye: { d: '#3a1c28', m: '#a05a70', l: '#f0b0b8', g: '#fff0ee' },
    face: { ex: 1.0, ey: 0.94, tilt: -0.14, jaw: 0.0, round: 0.08, iris: 1, brow: 0.05, browT: 1.15 }, skin: { tone: '#ffeee4', blush: 0.4 }, mood: { MTH_Fun: 0.25 },
    wear: { top: '#7c5a94', trim: '#f0e2ee', side: '#5a3e70', zip: 1, pants: '#d9ccd8', pantsTrim: '#7c5a94', hem: 0.44, loose: 0.03, tights: '#4a3e54', sleeves: '#7c5a94', cuff: '#f0e2ee', sleeve: 0.024, shoe: ['#f0e2ee', '#7c5a94'] },
    locks: ({ guide }) => { const out = [].concat(
      ring(guide, 13, 58, 302, 75, 0.19, 0.062, 0.014, (k) => ({ tuck: 0.8, off: 0.1, sweep: (0.5 - k) * 0.9, stiff: 0.5 })), ring(guide, 7, 112, 248, 30, 0.1, 0.058, 0.011, { off: 0.05, tuck: 0.6, stiff: 0.5 }),
      [[-50, 0.24, 0.032, 0.05], [-38, 0.17, 0.042, -0.2], [-24, 0.135, 0.046, -0.26], [-9, 0.115, 0.044, -0.3], [6, 0.115, 0.044, 0.2], [20, 0.13, 0.046, 0.26], [35, 0.16, 0.044, 0.22], [49, 0.24, 0.032, 0]].map(([a, l, w, s]) => L(guide, a, 68, l + 0.05, w * 1.1, 0.013, { sweep: s, off: 0.15, wave: 0.1, ph: a })));
      const c = new T.Vector3(0, 1.45, -0.148), ax = new T.Vector3(0, 0.25, -1).normalize(), u = new T.Vector3(1, 0, 0), v = ax.clone().cross(u); for (const [r, up, w, t2, ph] of [[0.036, 0.004, 0.044, 0.028, 0], [0.028, 0.022, 0.04, 0.026, 2], [0.012, 0.038, 0.036, 0.024, 4]]) { const P = []; for (let i = 0; i <= 26; i++) { const a = i / 26 * 6.5 + ph; P.push(c.clone().addScaledVector(u, Math.cos(a) * r).addScaledVector(v, Math.sin(a) * r).addScaledVector(ax, up)); } out.push({ g: { P, free: 26 }, w, t: t2, prof: 'tube', col: ph === 2 ? 1 : 0, flat: 1, v: 0.3 }); }
      for (const [x, l] of [[0.03, 0.12], [-0.034, 0.1], [0.012, 0.14]]) out.push({ g: guide({ from: [x, 1.43, -0.15], dir: [x * 8, -0.8, -0.4], len: l, n: 8, keep: 0.5 }), w: 0.013, t: 0.008, prof: 'lock', stiff: 0.05 }); return out; },
    extra: ({ stick, solid, boneAt }) => { const h = boneAt('leftUpperArm').lerp(boneAt('leftLowerArm'), 0.56).toArray(); const b = solid(new T.CylinderGeometry(0.05, 0.05, 0.05, 20, 1, true), '#2c2836', { side: 1 }); stick('leftUpperArm', put(b, h, [0, 0, Math.PI / 2])); stick('leftUpperArm', put(solid(slab(0.085, 0.046, 0.008, 0.2), '#1f1c28'), [h[0], h[1] + 0.052, h[2]], [-Math.PI / 2, 0, 0])); stick('leftUpperArm', put(solid(slab(0.074, 0.037, 0.003, 0.16), '#bfe6ff', { glow: 0.6 }), [h[0], h[1] + 0.0585, h[2]], [-Math.PI / 2, 0, 0])); }
  },
  biri: { // 成績がいちばん下だった子：笑われる前に、自分で笑う
    say: '下から数えて、1番！', worry: 'ずっと最下位。笑われる前に、自分で笑いにする', mark: '腰にはさんだ、折った答案', shadow: '', stand: { q: {} }, name: '', h: 0.96, head: 0.93, bib: '11',
    hair: { a: '#e2b45a', b: '#a87434', tip: '#f6d88a', in: '#c08c42', hi: '#fff0c0' }, eye: { d: '#143046', m: '#2f86b8', l: '#9ae0ff', g: '#f0fdff' },
    face: { ex: 1.05, ey: 1.08, tilt: 0.06, jaw: -0.04, short: 0.05, round: 0.1, iris: 1.05, brow: -0.02, browT: 1.5, browY: 0.002 }, skin: { tone: '#ffead8', blush: 0.5 }, mood: { MTH_Joy: 0.25, EYE_Fun: 0.08 },
    wear: { top: '#e0607e', trim: '#fff4e2', side: '#b03e5c', pants: '#fff4e2', pantsTrim: '#e0607e', hem: 0.66, loose: 0.03, tights: '#5a3444', sleeves: '#fff4e2', cuff: '#e0607e', sleeve: 0.016, shoe: ['#ffd24a', '#e0607e'] },
    locks: ({ guide }) => [].concat(
      ring(guide, 16, 46, 314, 72, (k, i) => 0.2 + zig(i, 0.028, -0.018), 0.052, 0.016, (k, i) => ({ off: 0.13, wave: 0.5, ph: i * 1.7, flare: 0.75, sweep: i % 2 ? 0.3 : -0.3, lift: 0.05 })), ring(guide, 11, 70, 290, 40, (k, i) => 0.14 + zig(i, 0.02, 0), 0.046, 0.014, (k, i) => ({ off: 0.08, wave: 0.5, ph: i * 2.3, flare: 0.9, col: 1 })),
      ring(guide, 7, 0, 309, 86, 0.1, 0.03, 0.012, (k, i) => ({ off: 0.2, lift: 0.18, sweep: i % 2 ? 0.8 : -0.8, wave: 0.3, ph: i })),
      [[-48, 0.16, 0.036, -0.3], [-34, 0.125, 0.04, 0.3], [-20, 0.105, 0.042, -0.4], [-6, 0.095, 0.04, 0.36], [8, 0.11, 0.042, -0.3], [22, 0.12, 0.042, 0.4], [36, 0.13, 0.04, -0.2], [49, 0.16, 0.036, 0.3]].map(([a, l, w, s], i) => L(guide, a, 70, l + 0.05, w * 1.1, 0.014, { sweep: s, off: 0.17, wave: 0.3, ph: i * 2 }))),
    extra: ({ stick, solid, canvasTex, copy, cloth }) => { const paper = canvasTex(128, 128, (c) => { c.fillStyle = '#fffdf4'; c.fillRect(0, 0, 128, 128); c.strokeStyle = '#a8b4cc'; c.lineWidth = 2; for (let y = 20; y < 128; y += 14) { c.beginPath(); c.moveTo(10, y); c.lineTo(118, y); c.stroke(); } c.strokeStyle = '#e0384a'; c.lineWidth = 7; for (const [x, y] of [[34, 48], [76, 84]]) { c.beginPath(); c.moveTo(x - 12, y - 12); c.lineTo(x + 12, y + 12); c.moveTo(x + 12, y - 12); c.lineTo(x - 12, y + 12); c.stroke(); } }); const g = new T.PlaneGeometry(0.085, 0.1, 3, 3), ms = copy(cloth, paper, '#c8bcd0', '#6a5a70'); ms.forEach((_, i) => g.addGroup(0, g.index.count, i)); ms[0].side = T.DoubleSide; stick('hips', put(new T.Mesh(g, ms), [0.128, 0.86, 0.075], [-0.1, 0.95, -0.2])); }
  },
  kagami: { // 共感するふりをする子：台本どおりに、うなずく
    say: 'うんうん、わかるよ。', worry: '人の気持ちがわからない。わかるふりだけ、うまくなった', mark: '手のひらに書いた、小さな台本', shadow: '', stand: { q: {} }, name: '', h: 1.04, head: 0.89, bib: '12',
    hair: { a: '#d6d8e8', b: '#9a9cbc', tip: '#eceef8', in: '#b4b6d0', hi: '#ffffff' }, eye: { d: '#2a1030', m: '#8a3a8c', l: '#e8a0e0', g: '#ffe8ff' },
    face: { ex: 1.02, ey: 0.86, tilt: 0.14, jaw: 0.08, chin: 0.002, iris: 0.94, brow: -0.04, browT: 1.0 }, skin: { tone: '#fdf0ee', blush: 0.12 }, mood: { MTH_Fun: 0.35, EYE_Fun: 0.12 },
    wear: { top: '#2b2734', trim: '#e0506a', side: '#46405a', zip: 1, pants: '#2b2734', pantsTrim: '#e0506a', hem: 0.58, loose: 0.014, tights: '#3a3548', sleeves: '#2b2734', cuff: '#e0506a', sleeve: 0.014, shoe: ['#2b2734', '#e0506a'] },
    locks: ({ guide }) => [].concat(
      ring(guide, 15, 62, 298, 74, 0.52, 0.056, 0.012, { off: 0.085, tuck: 0.02, prof: 'blunt' }), ring(guide, 12, 90, 270, 36, 0.44, 0.054, 0.011, { off: 0.05, prof: 'blunt', col: 1 }),
      [1, -1].flatMap((s) => [[46, 0.215, 0.04], [56, 0.215, 0.04]].map(([a, l, w]) => L(guide, s * a, 60, l, w, 0.012, { off: 0.125, prof: 'blunt', tuck: 0.05 }))),
      [[-40, 0.14], [-29, 0.137], [-18, 0.135], [-7, 0.134], [4, 0.134], [15, 0.134], [26, 0.136], [37, 0.139]].map(([a, l]) => L(guide, a, 66, l + 0.042, 0.038, 0.011, { off: 0.13, prof: 'blunt' }))),
    extra: ({ stick, solid, boneAt }) => { const h = boneAt('rightHand').toArray(); for (const [i, l] of [[0, 0.03], [1, 0.024], [2, 0.028]]) stick('rightHand', put(solid(slab(l, 0.0022, 0.001, 0.1), '#3a3a6a'), [h[0] - 0.05, h[1] - 0.018, h[2] + 0.012 - i * 0.008], [Math.PI / 2, 0, 0])); }
  }
};

