// 新しいキャラの見た目。20〜30歳の大人（2026-12-25 本人「26歳から 上と下で各1歳ごとにキャラをつくってみて」「まずはサンプルビジュアル作って」）。20歳未満は作らない
// 全員の見た目をまとめて直す時は、下の FACE（顔）・FIT（服の形）・gather（まとめ髪）を直す。1人だけ直す時は、その人の所を直す
// 名前・来歴・色・髪は、どれも Claude の案（仮）。年齢は、このファイルの age だけに置き、画面には出さない（本人「数字はだせず」）
// 体は motion/people-new.js。直したら tools/bake-hero.cjs → tools/frame.mjs で焼き直す
import * as T from 'three';
const put = (m, p, r, s) => { m.position.set(...p); if (r) m.rotation.set(...r); if (s) m.scale.set(...s); m.updateMatrix(); return m; };
// 大人の顔：目は小さめ、あごまでを長く
const FACE = { ex: 0.9, ey: 0.76, jaw: 0.05, chin: 0.006, short: -0.16, iris: 0.92, tilt: 0.05, browT: 1.3 };
const MAN = { ex: 0.84, ey: 0.6, jaw: -0.12, chin: 0.012, short: -0.24, iris: 0.86, tilt: 0.03, browT: 2.1, browY: -0.004 }; // 男性の顔：目は細く、あごは広く、まゆは太く低く
const FIT = { hem: 0.88, gather: 0.02, puff: 0.02, sleeve: 0.016, slim: 0.11 };
const cuff = (c, col, y) => { c.fillStyle = col; c.fillRect(40, y || 414, 432, 44); };
const adder = (flow, out) => (az, to, y, w, o) => out.push(Object.assign({ g: flow(Object.assign({ az, to, y }, o)), w, t: 0.012, prof: 'tip', flex: y < 1.42 ? 0.5 : 0.16 }, o && o.k));
// 肌・目・髪は、東アジアの人の幅の中で1人ずつ変える（本人「はだや顔、髪も」）。髪は黒〜こげ茶、目は茶、肌は明るい〜日に焼けた色。tools/east.mjs が見る。人が一目でちがって見えるのは、髪形・顔・体・服の色で
// 肌：L* a* b* は、測った時の肌の色。画面では、線の絵で暗く見えすぎないように、明るさを上げて使う
const skin = (L, a, b, blush) => { const l = 100 - (100 - L) * 0.62, f = (l + 16) / 116, g = (t) => (t ** 3 > 0.008856 ? t ** 3 : (t - 16 / 116) / 7.787), X = 0.95047 * g(f + a * 0.8 / 500), Y = g(f), Z = 1.08883 * g(f - b * 0.85 / 200), tone = '#' + [3.2406 * X - 1.5372 * Y - 0.4986 * Z, -0.9689 * X + 1.8758 * Y + 0.0415 * Z, 0.0557 * X - 0.204 * Y + 1.057 * Z].map((v) => Math.round(255 * Math.max(0, Math.min(1, v < 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055))).toString(16).padStart(2, '0')).join(''); return { tone, blush, eyeC: 'rgba(130,84,60,A)' }; };
// 髪の色：a 上, b 影, t 毛先, t2 先の先, hi つや, h2 弱いつや
const hue = (a, b, t, t2, hi, h2, dip) => ({ lux: 1, round: 0.55, flow: 1, a, b, tip: t, tip2: t2, dip: dip || [0.35, 0.65], in: b, in2: b, ac: h2, acTip: t2, hi, hi2: h2, shade: b, rim: h2 });
const LUX = { rim: '#f4ece4', rimK: 0.3, wisps: 0, acK: 0.2 };
// 上着とズボンの基本。o で、その人の分だけ変える
const wear = (top, trim, pants, shoe, art, o) => Object.assign({ top, trim, shade: '#b8a8b8', pants, pantsTrim: trim, hem: 0.62, loose: 0.026, shoe, noNeck: 1, plain: 1, folds: 1, fit: FIT, art: (c, front) => { c.fillStyle = top; c.fillRect(0, 40, 512, 440); if (art) art(c, front); } }, o);
// 目の色：d 濃い, m 中, l 明るい, g 光
const eye = (d, m, l, g) => ({ d, m, l, g, lux: l, star: g });
// まとめ髪：頭の面にそって、K の1点へ集める。sag＝横へのふくらみ、bangs＝ひたいにかかる短い前髪の長さ（0で、ひたいを出す）
const gather = (out, guide, add, K, sag, bangs) => { const C = new T.Vector3(0, 1.488, -0.02), KV = new T.Vector3(...K), up = K[1] > 1.48;
  for (let i = 0; i < 13; i++) { const az = 66 + i * 19; add(az, az + (180 - az) * 0.6, 1.392, 0.06, { off: -0.008, s: 0.16, n: 10, k: { col: 1, flex: 0.03 } }); } for (const az of [-34, -20, -7, 7, 20, 34]) add(az, az, bangs || 1.515, 0.05, { off: -0.003, s: 0.02, n: 8, k: { col: 1, flex: 0.02 } });
  const L = up ? [[4, 62], [14, 52], [26, 44], [40, 34], [56, 24], [74, 10], [94, -4], [116, -16], [140, -24], [164, -28], [10, 84], [150, 20]] : [[4, 62], [14, 50], [26, 38], [40, 24], [58, 10], [80, -6], [104, -16], [10, 86], [120, 60], [150, 30]];
  for (const s of [1, -1]) for (const [a, e] of L) { const d0 = guide({ az: s * a, el: e, len: 0.02, off: 0.1 }).P[0].sub(C).normalize(), d1 = KV.clone().sub(C).normalize(), P = []; for (let i = 0; i <= 13; i++) { const k = i / 13, d = d0.clone().lerp(d1, k).addScaledVector(new T.Vector3(s, up ? 0.1 : -0.25, 0), Math.sin(k * Math.PI) * sag * (a > 90 ? 0.25 : 1)).normalize(), r = 1 / Math.sqrt((d.x / 0.106) ** 2 + (d.y / 0.128) ** 2 + (d.z / 0.122) ** 2), q = C.clone().addScaledVector(d, r + 0.004); P.push(k > 0.85 ? q.lerp(KV, (k - 0.85) / 0.15) : q); } out.push({ g: { P, free: 99 }, w: 0.053, t: 0.013, prof: 'tail', stiff: 0.8, flex: 0.02 }); } };
// たばねた髪：K から dir へ、n 本
const tail = (out, guide, K, dir, len, n, w, o) => { for (let i = 0; i < n; i++) { const a = i / n * 6.283, x = Math.cos(a) * 0.014, y = Math.sin(a) * 0.012; out.push({ g: guide(Object.assign({ from: [K[0] + x, K[1] + y, K[2]], dir: [dir[0] + x * 8, dir[1] + y * 6, dir[2]], len: len * (0.88 + 0.12 * (i % 3)), n: Math.max(7, Math.round(len * 36)), keep: 0.8, flare: 0.05 }, o)), w, t: w * 0.5, prof: 'tail', col: i % 3 === 1 ? 3 : 0, stiff: 0.05, flex: 0.9 }); } };
// 短い髪：後ろと横は side の高さまで（大きいほど短い）、上は dir の向きへ。top＝[az, to, y, w, off] の並び
const crop = (add, side, flick, top) => { for (let i = 0; i < 13; i++) { const az = 74 + i * 17.7; add(az, az, side + 0.004, 0.06, { off: -0.009, s: 0.2, n: 9, k: { col: 1, flex: 0.02 } }); } for (const az of [-40, -24, -8, 8, 24, 40]) add(az, az, 1.52, 0.046, { off: -0.004, s: 0.02, n: 8, k: { col: 1, flex: 0.02 } });
  for (const s of [1, -1]) for (const [az, d] of [[70, 0.026], [90, 0.02], [112, 0.012], [136, 0.004], [160, 0], [180, 0]]) { add(s * az, s * (az + 6), side + d, 0.056, { off: 0.0, s: 0.05, flick, bow: s * 4, k: { flex: 0.05 } }); add(s * (az + 11), s * (az + 11), side + d + 0.03, 0.036, { off: 0.006, s: 0.04, flick: flick * 1.3, bow: s * -4, k: { flex: 0.05 } }); }
  for (const [az, to, y, w, o, f] of top) add(az, to, y, w, { off: o, s: 0.03, bow: (to - az) * -0.15, flick: f || 0.01, k: { flex: 0.12 } }); };
const knot = (stick, solid, K, col, r) => stick('head', put(solid(new T.TorusGeometry(r || 0.021, 0.0065, 6, 18), col), K, [0.3, 0, 0]));

export const NEW = {
  // 25歳・泳ぐのが得意。広い肩と長い腕。髪は、塩素で毛先の色がぬけた短髪
  nagi: { age: 25, say: '', worry: '', mark: '毛先の色がぬけた短い髪', shadow: '', stand: { q: {} }, name: 'ネセマ', h: 1.044, head: 0.875, bib: null,
    hair: hue('#2b221e', '#171210', '#4a3024', '#6e4a34', '#9a7a66', '#4e3c32', [0.4, 0.8]), lux: LUX,
    eye: eye('#1a100c', '#4e3020', '#93684a', '#f6e8d8'), face: { ...FACE, ey: 0.74, jaw: 0.02, brow: -0.05, browT: 1.6 }, skin: skin(67.5, 10, 18, 0.16), mood: { MTH_Fun: 0.35 },
    wear: { top: '#16607a', trim: '#f4f1e6', shade: '#8fb0c0', pants: '#22303c', hem: 0.6, loose: 0.02, pantsTrim: '#f2b84a', shoe: ['#f2b84a', '#f4f1e6'], noNeck: 1, plain: 1, folds: 1, fit: { hem: 0.86, gather: 0.03, puff: 0.004, sleeve: 0.009, slim: 0.17 },
      art: (c) => { c.fillStyle = '#16607a'; c.fillRect(0, 40, 512, 440); /* 胸のコースロープ */ for (let i = 0; i < 12; i++) { c.fillStyle = i % 3 ? '#f4f1e6' : '#f2b84a'; c.beginPath(); c.roundRect(92 + i * 28, 206, 23, 15, 7); c.fill(); } } },
    locks: ({ flow }) => { const out = [], add = adder(flow, out);
      for (let i = 0; i < 13; i++) { const az = 78 + i * 17; add(az, az, 1.425 - 0.02 * Math.cos((az - 180) * Math.PI / 180), 0.062, { off: -0.008, s: 0.2, n: 9, k: { col: 1, flex: 0.03 } }); }
      for (const [az, to, y, w, f] of [[74, 92, 1.462, 0.05, 0.012], [98, 112, 1.45, 0.058, 0.016], [124, 134, 1.436, 0.06, 0.02], [150, 158, 1.424, 0.06, 0.022], [180, 180, 1.418, 0.06, 0.024], [210, 202, 1.424, 0.06, 0.022], [236, 226, 1.436, 0.06, 0.02], [262, 248, 1.45, 0.058, 0.016], [286, 268, 1.462, 0.05, 0.012]]) { add(az, to, y, w, { off: 0.004, s: 0.04, flick: f, bow: 5 }); add(az + 9, to + 12, y + 0.03, w * 0.6, { off: 0.012, s: 0.03, flick: f * 1.4, bow: -5 }); }
      // 前は、ひたいを出して右へかきあげる
      for (const [az, to, y, w, o] of [[-46, -72, 1.482, 0.046, 0.012], [-30, -62, 1.5, 0.05, 0.02], [-12, -48, 1.512, 0.05, 0.026], [6, -30, 1.516, 0.046, 0.03], [22, 48, 1.506, 0.046, 0.022], [38, 64, 1.49, 0.044, 0.014], [54, 76, 1.474, 0.036, 0.008], [-2, -40, 1.494, 0.018, 0.034], [30, 58, 1.482, 0.016, 0.024]]) add(az, to, y, w, { off: o, s: 0.03, bow: az > 14 ? -8 : 10, flick: 0.012 });
      return out; } },

  // 26歳・こぐのが得意。背は高くなく、ももとふくらはぎが太い。長い三つ編みを1本。ほおに小さな赤いハート
  ren: { age: 26, say: '', worry: '', mark: 'ほおの小さな赤いハート（レースの日に自分でかく）', shadow: '', stand: { q: {} }, name: 'ビモナ', h: 0.975, head: 0.88, bib: null,
    hair: hue('#33241d', '#1d1411', '#46302a', '#5a3e30', '#a08470', '#5a4236'), lux: LUX,
    eye: eye('#1c110c', '#5c3a24', '#a5784e', '#f8ead6'), face: { ...FACE, ey: 0.8, ex: 0.94, cheek: 0.03, jaw: 0, brow: 0.02 }, skin: skin(70, 10, 18, 0.24), mood: { MTH_Fun: 0.5 },
    wear: { top: '#f0c23c', trim: '#20242e', shade: '#c8a880', side: '#20242e', pants: '#20242e', pantsTrim: '#f0c23c', hem: 0.56, loose: 0.012, bands: [[0.13, 0.25, 0.003, '#f7f4ea'], [0.222, 0.24, 0.0045, '#e4574a']], shoe: ['#e4574a', '#f7f4ea'], noNeck: 1, plain: 1, folds: 1, fit: { hem: 0.88, gather: 0.05, puff: 0.015, sleeve: 0.015, slim: 0.12 },
      art: (c, front) => { c.fillStyle = '#f0c23c'; c.fillRect(0, 40, 512, 440); c.fillStyle = '#20242e'; c.fillRect(40, 226, 432, 40); c.fillStyle = '#e4574a'; c.fillRect(40, 272, 432, 10); if (front) { c.fillRect(253, 60, 6, 360); } cuff(c, '#20242e', 430); } },
    locks: ({ flow, guide }) => { const out = [], add = adder(flow, out);
      // まん中で分けて、頭の面にそって、えりあしの1点へ集める
      for (let i = 0; i < 13; i++) { const az = 66 + i * 19; add(az, az + (180 - az) * 0.62, 1.392, 0.06, { off: -0.008, s: 0.16, n: 10, k: { col: 1, flex: 0.03 } }); }
      for (const az of [-34, -20, -7, 7, 20, 34]) add(az, az, 1.492, 0.05, { off: -0.003, s: 0.02, n: 8, k: { col: 1, flex: 0.02 } });
      const C = new T.Vector3(0, 1.488, -0.02), K = new T.Vector3(0, 1.402, -0.108);
      for (const s of [1, -1]) for (const [a, e, w, sag] of [[4, 62, 0.05, 0.1], [14, 50, 0.052, 0.2], [26, 38, 0.054, 0.3], [40, 24, 0.054, 0.34], [58, 10, 0.052, 0.3], [80, -6, 0.05, 0.2], [104, -16, 0.048, 0.1], [10, 86, 0.056, 0], [120, 60, 0.056, 0], [150, 30, 0.054, 0]]) {
        const p0 = guide({ az: s * a, el: e, len: 0.02, off: 0.1 }).P[0], d0 = p0.clone().sub(C).normalize(), d1 = K.clone().sub(C).normalize(), P = []; for (let i = 0; i <= 13; i++) { const k = i / 13, side = new T.Vector3(s, -0.25, 0).multiplyScalar(Math.sin(k * Math.PI) * (0.55 + sag)), d = d0.clone().lerp(d1, k).addScaledVector(side, a > 90 ? 0.25 : 1).normalize(), r = 1 / Math.sqrt((d.x / 0.106) ** 2 + (d.y / 0.128) ** 2 + (d.z / (d.z > 0 ? 0.124 : 0.12)) ** 2), q = C.clone().addScaledVector(d, r + 0.004); P.push(k > 0.85 ? q.lerp(K, (k - 0.85) / 0.15) : q); }
        out.push({ g: { P, free: 99 }, w, t: 0.013, prof: 'tail', stiff: 0.8, flex: 0.02 }); }
      for (const s of [1, -1]) { add(s * 22, s * 56, 1.4, 0.02, { off: 0.016, s: 0.05, bow: s * -7 }); add(s * 34, s * 66, 1.372, 0.016, { off: 0.014, s: 0.05, flick: 0.008 }); }
      // 三つ編み：3本が、左右に入れかわりながら下りる
      const path = guide({ from: [0, 1.392, -0.112], dir: [0, -0.6, -0.8], len: 0.4, n: 34, keep: 0.8, flare: 0.05 }); for (let j = 0; j < 3; j++) { const p = j * Math.PI * 2 / 3; out.push({ g: { P: path.P.map((v) => v.clone()), free: 1 }, w: 0.036, t: 0.024, prof: 'tail', col: j === 1 ? 3 : 0, stiff: 0.05, flex: 0.8, off: (i, k) => [Math.sin(k * 21 + p) * 0.015 * (1 - 0.35 * k), Math.sin(2 * (k * 21 + p)) * 0.008 * (1 - 0.35 * k)] }); }
      const e = path.P[path.P.length - 1]; for (const x of [-0.006, 0.006, 0]) out.push({ g: guide({ from: [e.x + x, e.y + 0.012, e.z], dir: [x * 14, -1, -0.12], len: 0.085, n: 7, keep: 0.9 }), w: 0.024, t: 0.014, prof: 'tip', col: 1, flex: 0.9 });
      return out; },
    extra: ({ stick, solid }) => { // 小さな赤いハート：左の目の下。どのキャラも大人で、ハートは年の印ではない
      const s = new T.Shape(), k = 0.0098; s.moveTo(0, -k); s.bezierCurveTo(-k * 1.5, -k * 0.1, -k * 1.15, k * 1.05, -k * 0.5, k * 0.95); s.quadraticCurveTo(-k * 0.08, k * 0.9, 0, k * 0.42); s.quadraticCurveTo(k * 0.08, k * 0.9, k * 0.5, k * 0.95); s.bezierCurveTo(k * 1.15, k * 1.05, k * 1.5, -k * 0.1, 0, -k);
      stick('head', put(solid(new T.ShapeGeometry(s, 8), '#d81e34', { side: 1 }), [0.0515, 1.4165, 0.0765], [0.05, 0.62, 0.12])); } },

  // 27歳・走るのが得意。すねが長く、脂肪が少ない。肩までの波打つ髪を、汗どめの帯でおさえる
  kaya: { age: 27, say: '', worry: '', mark: '汗どめの帯', shadow: '', stand: { q: {} }, name: 'カピマ', h: 1.013, head: 0.87, bib: null,
    hair: hue('#1d1b1c', '#0f0e10', '#2a2627', '#3a3432', '#8a807c', '#423c3a'), lux: LUX,
    eye: eye('#150e0c', '#3e281e', '#7e5a44', '#f2e6da'), face: { ...FACE, ey: 0.72, jaw: 0.09, chin: 0.008, tilt: 0.08, brow: 0.0 }, skin: skin(65, 11, 18.5, 0.14), mood: { MTH_Fun: 0.12 },
    wear: { top: '#e4533a', trim: '#fbf5ea', shade: '#c89098', pants: '#2c2440', pantsTrim: '#e4533a', hem: 0.66, loose: 0.03, bands: [[0.17, 0.4, 0.003, '#fbf5ea'], [0.375, 0.395, 0.0045, '#e4533a']], sleeves: '#fbf5ea', cuff: '#e4533a', sleeve: 0.005, shoe: ['#fbf5ea', '#e4533a'], noNeck: 1, plain: 1, folds: 1, fit: { hem: 0.88, gather: 0, puff: 0.02, sleeve: 0.016, slim: 0.12 },
      art: (c) => { c.fillStyle = '#e4533a'; c.fillRect(0, 40, 512, 440); c.fillStyle = '#fbf5ea'; c.beginPath(); c.moveTo(80, 330); c.lineTo(432, 170); c.lineTo(432, 206); c.lineTo(80, 366); c.fill(); } },
    locks: ({ flow }) => { const out = [], add = adder(flow, out);
      for (let i = 0; i < 13; i++) { const az = 70 + i * 18.3; add(az, az, 1.36, 0.064, { off: -0.004, s: 0.2, n: 11, k: { col: 1 } }); }
      const wave = (az, y, w, f, b, d) => { add(az, az + b, y, w, { off: 0.008, s: 0.03, n: 17, flick: f, bow: b * 2.4 }); add(az + d, az + d - b, y + 0.022, w * 0.6, { off: 0.016, s: 0.05, n: 15, flick: f * 1.3, bow: -b * 2.6 }); };
      for (const [az, y, f, b] of [[74, 1.346, 0.02, 5], [98, 1.336, 0.034, -6], [124, 1.326, 0.03, 6], [152, 1.32, 0.034, -6], [180, 1.316, 0.03, 6], [208, 1.32, 0.034, -6], [236, 1.326, 0.03, 6], [262, 1.336, 0.034, -6], [286, 1.346, 0.02, 5]]) wave(az, y, 0.066, f, b, 12);
      // 前髪は、右の目の横へ長く流す
      for (const [az, to, y, w, o] of [[20, 56, 1.45, 0.05, 0.02], [34, 66, 1.42, 0.044, 0.014], [6, 34, 1.476, 0.044, 0.024], [-8, -44, 1.462, 0.05, 0.024], [-26, -60, 1.434, 0.046, 0.018], [-44, -70, 1.404, 0.04, 0.012], [52, 74, 1.39, 0.036, 0.01], [-14, -52, 1.446, 0.018, 0.03], [27, 60, 1.434, 0.016, 0.026]]) add(az, to, y, w, { off: o, s: 0.05, bow: az > 0 ? -9 : 9, flick: 0.008 });
      return out; },
    extra: ({ stick, solid }) => { const g = new T.CylinderGeometry(0.1, 0.1, 0.022, 40, 1, true); stick('head', put(solid(g, '#fbf5ea', { side: 1 }), [0, 1.536, -0.014], [-0.2, 0, 0], [1.25, 1, 1.52])); const h = new T.CylinderGeometry(0.101, 0.101, 0.006, 40, 1, true); stick('head', put(solid(h, '#e4533a', { side: 1 }), [0, 1.536, -0.014], [-0.2, 0, 0], [1.25, 1, 1.52])); } },

  // 20歳・短く速く走りだすのが得意。もとは短距離。おしりとももが強い。高い位置で1つにたばねた長い髪
  chika: { age: 20, say: '', worry: '', mark: '高い位置の長いたばね髪', shadow: '', stand: { q: {} }, name: 'チカ', h: 1.025, head: 0.87, bib: null,
    hair: hue('#241d1b', '#13100f', '#362b27', '#4a3a32', '#94827a', '#483a34'), lux: LUX, eye: eye('#180f0b', '#4a3022', '#8c644a', '#f4e8da'), face: { ...FACE, ey: 0.75, ex: 0.92, tilt: 0.09, jaw: 0.0, cheek: 0.02, brow: -0.05, browT: 1.5 }, skin: skin(68, 10.5, 18, 0.18), mood: { MTH_Fun: 0.35 },
    wear: wear('#6d5bb8', '#f6f3ff', '#2a2740', ['#f6f3ff', '#6d5bb8'], (c, front) => { c.fillStyle = '#f6f3ff'; c.beginPath(); c.moveTo(40, 150); c.lineTo(256, 214); c.lineTo(472, 150); c.lineTo(472, 186); c.lineTo(256, 250); c.lineTo(40, 186); c.fill(); }, { hem: 0.68 }),
    locks: ({ flow, guide }) => { const out = [], add = adder(flow, out), K = [0, 1.566, -0.126]; gather(out, guide, add, K, 0.3, 0); tail(out, guide, K, [0, 0.25, -0.95], 0.36, 9, 0.04); for (const s of [1, -1]) add(s * 44, s * 62, 1.42, 0.016, { off: 0.012, s: 0.05, bow: s * -6 }); return out; },
    extra: ({ stick, solid }) => knot(stick, solid, [0, 1.564, -0.132], '#6d5bb8') },

  // 21歳・種目の乗りかえが速い。泳ぐ・こぐ・走るが同じくらいできる、平均の体。鎖骨までの髪の上半分をとめる
  aki: { age: 21, say: '', worry: '', mark: '上半分をとめた髪', shadow: '', stand: { q: {} }, name: 'アキ', h: 0.994, head: 0.88, bib: null,
    hair: hue('#36281f', '#201713', '#4a362a', '#604636', '#a68c78', '#5c4638'), lux: LUX, eye: eye('#1c110c', '#5a3a26', '#a07652', '#f8ecd8'), face: { ...FACE, ey: 0.77, ex: 0.9, tilt: 0.02, jaw: 0.03, cheek: 0.03, brow: 0.04, browT: 1.2 }, skin: skin(70.5, 9, 17.5, 0.22), mood: { MTH_Fun: 0.4 },
    wear: wear('#8cc4e6', '#24344e', '#24344e', ['#f7f4ec', '#e87a3c'], (c) => { c.fillStyle = '#24344e'; c.fillRect(0, 226, 512, 16); c.fillStyle = '#f7f4ec'; c.fillRect(0, 242, 512, 16); c.fillStyle = '#e87a3c'; c.fillRect(0, 258, 512, 16); }, { hem: 0.6 }),
    locks: ({ flow, guide }) => { const out = [], add = adder(flow, out), K = [0, 1.5, -0.142];
      for (let i = 0; i < 13; i++) { const az = 70 + i * 18.3; add(az, az, 1.33, 0.064, { off: -0.004, s: 0.2, n: 12, k: { col: 1 } }); } for (const az of [-30, -15, 0, 15, 30]) add(az, az, 1.518, 0.05, { off: -0.003, s: 0.02, n: 8, k: { col: 1, flex: 0.02 } });
      for (const [az, y, f] of [[78, 1.3, 0.008], [100, 1.29, 0.01], [124, 1.284, 0.01], [150, 1.28, 0.01], [180, 1.278, 0.01], [210, 1.28, 0.01], [236, 1.284, 0.01], [260, 1.29, 0.01], [282, 1.3, 0.008]]) add(az, az, y, 0.064, { off: 0.006, s: 0.03, n: 16, flick: f });
      gather(out, guide, () => 0, K, 0.4, 0); // 上半分を、頭の後ろへ集める
      for (const s of [1, -1]) for (const [az, to, y, w, o] of [[5, 46, 1.462, 0.044, 0.02], [18, 60, 1.424, 0.044, 0.016], [34, 72, 1.376, 0.036, 0.012]]) add(s * az, s * to, y, w, { off: o, s: 0.03, bow: s * -8 }); return out; },
    extra: ({ stick, solid }) => stick('head', put(solid(new T.CylinderGeometry(0.009, 0.009, 0.062, 10), '#e87a3c'), [0, 1.5, -0.152], [0, 0, 1.571])) },

  // 22歳・跳ぶのが得意。もとは走り幅とび。足首とふくらはぎのばねが強い。高い位置で短くたばねた髪
  mio: { age: 22, say: '', worry: '', mark: '高い位置の短いたばね髪', shadow: '', stand: { q: {} }, name: 'ミオ', h: 1.006, head: 0.88, bib: null,
    hair: hue('#2a201b', '#16100e', '#44322a', '#5c4434', '#98806e', '#4e3e34'), lux: LUX, eye: eye('#1a100b', '#54361f', '#9c7048', '#f8ecd8'), face: { ...FACE, ey: 0.8, tilt: 0.1, brow: -0.03 }, skin: skin(66.5, 11, 19, 0.18), mood: { MTH_Fun: 0.45 },
    wear: wear('#b6d63e', '#25402e', '#25402e', ['#25402e', '#f6f8e8'], (c) => { c.fillStyle = '#25402e'; for (const x of [150, 178, 206]) { c.beginPath(); c.moveTo(x, 40); c.lineTo(x + 14, 40); c.lineTo(x - 60, 480); c.lineTo(x - 74, 480); c.fill(); } }, { hem: 0.68, bands: [[0.13, 0.2, 0.003, '#f6f8e8']] }),
    locks: ({ flow, guide }) => { const out = [], add = adder(flow, out), K = [0, 1.572, -0.128]; gather(out, guide, add, K, 0.35, 1.486); tail(out, guide, K, [0, 0.5, -0.9], 0.15, 8, 0.042); add(40, 58, 1.41, 0.022, { off: 0.014, s: 0.05, bow: -6 }); add(-40, -58, 1.4, 0.022, { off: 0.014, s: 0.05, bow: 6 }); return out; },
    extra: ({ stick, solid }) => knot(stick, solid, [0, 1.57, -0.134], '#b6d63e') },

  // 23歳・泳ぐ力が強い。もとは水球。9人でいちばん背が高く、骨も太い。低い位置で1つにたばねた長い髪
  saki: { age: 23, say: '', worry: '', mark: '背の高さ', shadow: '', stand: { q: {} }, name: 'サキ', h: 1.075, head: 0.875, bib: null,
    hair: hue('#1c1a1d', '#0e0d10', '#28262a', '#3a363a', '#88848a', '#3e3b40'), lux: LUX, eye: eye('#140e0d', '#3c2820', '#7a5846', '#f2e8e0'), face: { ...FACE, ey: 0.7, ex: 0.88, jaw: -0.03, chin: 0.008, tilt: 0.02, browT: 1.6 }, skin: skin(71, 9, 17, 0.16), mood: { MTH_Fun: 0.2 },
    wear: wear('#f4f6f8', '#c8323c', '#1f2c50', ['#1f2c50', '#f4f6f8'], (c) => { c.fillStyle = '#1f2c50'; c.fillRect(0, 40, 512, 118); c.fillStyle = '#c8323c'; c.fillRect(0, 158, 512, 12); }, { hem: 0.58 }),
    locks: ({ flow, guide }) => { const out = [], add = adder(flow, out), K = [0, 1.412, -0.118]; gather(out, guide, add, K, 0.6, 0); tail(out, guide, K, [0, -0.5, -0.85], 0.36, 8, 0.046); for (const [az, to, y, w] of [[10, 44, 1.462, 0.044], [24, 58, 1.43, 0.038], [-4, -26, 1.486, 0.036]]) add(az, to, y, w, { off: 0.018, s: 0.04, bow: az > 0 ? -8 : 8 }); return out; },
    extra: ({ stick, solid }) => knot(stick, solid, [0, 1.408, -0.124], '#c8323c') },

  // 24歳・のぼり坂をこぐのが得意。小がらで軽い。前下がりの短い髪
  tomo: { age: 24, say: '', worry: '', mark: '前下がりの髪', shadow: '', stand: { q: {} }, name: 'トモ', h: 0.956, head: 0.865, bib: null,
    hair: hue('#3b2a20', '#231812', '#4e382a', '#644a36', '#ac9078', '#624a3a'), lux: LUX, eye: eye('#1e120b', '#603e24', '#a87c50', '#faecd6'), face: { ...FACE, ey: 0.72, ex: 0.9, tilt: 0.09, jaw: 0.08, chin: 0.008, brow: -0.06, browT: 1.5 }, skin: skin(69, 10, 18, 0.2), mood: { MTH_Fun: 0.1 },
    wear: wear('#f08a4a', '#33303e', '#33303e', ['#fbf4ea', '#f08a4a'], (c, front) => { c.fillStyle = '#fbf4ea'; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(40, 330 - i * 26); c.lineTo(256, 250 - i * 26); c.lineTo(472, 330 - i * 26); c.lineTo(472, 338 - i * 26); c.lineTo(256, 258 - i * 26); c.lineTo(40, 338 - i * 26); c.fill(); } if (front) { c.fillStyle = '#33303e'; c.fillRect(253, 60, 6, 360); } }, { hem: 0.56, loose: 0.012, bands: [[0.13, 0.22, 0.003, '#33303e']] }),
    locks: ({ flow }) => { const out = [], add = adder(flow, out); for (let i = 0; i < 13; i++) { const az = 70 + i * 18.3; add(az, az, 1.4, 0.062, { off: -0.006, s: 0.2, n: 10, k: { col: 1, flex: 0.05 } }); }
      for (const s of [1, -1]) for (const [az, y, w] of [[62, 1.352, 0.05], [80, 1.364, 0.06], [102, 1.38, 0.064], [126, 1.394, 0.064], [152, 1.406, 0.062], [178, 1.412, 0.05]]) { add(s * az, s * (az - 7), y, w, { off: 0.008, s: 0.03, bow: s * 4 }); add(s * (az + 10), s * (az + 2), y + 0.014, w * 0.55, { off: 0.014, s: 0.04, bow: s * -4 }); }
      for (const [az, to, y, w, o] of [[-30, -4, 1.462, 0.05, 0.014], [-14, 16, 1.468, 0.05, 0.018], [4, 34, 1.46, 0.05, 0.018], [22, 50, 1.436, 0.046, 0.012], [40, 60, 1.4, 0.04, 0.008], [-44, -54, 1.41, 0.04, 0.008], [-36, -34, 1.44, 0.036, 0.012], [12, 40, 1.45, 0.017, 0.026]]) add(az, to, y, w, { off: o, s: 0.03, bow: 6 }); return out; } },

  // 28歳・長く同じ速さで進むのが得意。体に脂肪のたくわえがあり、やわらかい体つき。低い位置のおだんご
  shino: { age: 28, say: '', worry: '', mark: '低いおだんご', shadow: '', stand: { q: {} }, name: 'シノ', h: 0.987, head: 0.88, bib: null,
    hair: hue('#2e2521', '#1a1412', '#40332c', '#54443a', '#9c8676', '#524238'), lux: LUX, eye: eye('#1a110d', '#4c3224', '#8e674c', '#f6eadc'), face: { ...FACE, ey: 0.7, ex: 0.92, tilt: -0.02, cheek: 0.05, jaw: -0.02, brow: 0.05, browT: 1.1 }, skin: skin(72, 8, 17, 0.24), mood: { MTH_Fun: 0.4 },
    wear: wear('#6fa28a', '#f6efdc', '#4a4038', ['#f6efdc', '#6fa28a'], (c) => { c.fillStyle = '#f6efdc'; c.fillRect(0, 300, 512, 26); c.fillRect(0, 338, 512, 10); }, { hem: 0.5, loose: 0.02 }),
    locks: ({ flow, guide }) => { const out = [], add = adder(flow, out), K = [0, 1.425, -0.13]; gather(out, guide, add, K, 0.7, 0); for (let j = 0; j < 3; j++) { const P = [], r = 0.03 - j * 0.009; for (let i = 0; i <= 14; i++) { const a = i / 14 * 6.6 + j * 2; P.push(new T.Vector3(Math.cos(a) * r, 1.425 + Math.sin(a) * r, -0.142 - j * 0.011)); } out.push({ g: { P, free: 99 }, w: 0.04, t: 0.026, prof: 'tail', col: j === 1 ? 3 : 0, stiff: 0.8, flex: 0.03 }); }
      for (const s of [1, -1]) { add(s * 8, s * 52, 1.44, 0.044, { off: 0.018, s: 0.03, bow: s * -10 }); add(s * 20, s * 66, 1.4, 0.034, { off: 0.014, s: 0.04, bow: s * -8 }); add(s * 40, s * 70, 1.35, 0.016, { off: 0.012, s: 0.05, flick: 0.01 }); } return out; } },

  // 29歳・海の長い泳ぎが得意。むだのない細長い筋肉。黒い髪を後ろへ流す
  ritsu: { age: 29, say: '', worry: '', mark: '後ろへ流した長めの髪', shadow: '', stand: { q: {} }, name: 'リツ', h: 1.025, head: 0.87, bib: null,
    hair: hue('#252223', '#131113', '#353031', '#484040', '#928888', '#484142'), lux: LUX, eye: eye('#150f0d', '#422c20', '#82604a', '#f2e8dc'), face: { ...FACE, ey: 0.66, ex: 0.88, tilt: 0.08, jaw: 0.04, chin: 0.01, short: -0.2, brow: -0.04, browT: 1.4 }, skin: skin(63, 11, 19, 0.1), mood: { MTH_Fun: 0.08 },
    wear: wear('#2a3a44', '#3ec0b0', '#2a3a44', ['#3ec0b0', '#2a3a44'], (c) => { c.strokeStyle = '#3ec0b0'; c.lineWidth = 9; for (let j = 0; j < 3; j++) { c.beginPath(); for (let x = 0; x <= 512; x += 8) c.lineTo(x, 214 + j * 26 + Math.sin(x / 26 + j) * 8); c.stroke(); } }, { hem: 0.64 }),
    locks: ({ flow }) => { const out = [], add = adder(flow, out); for (let i = 0; i < 13; i++) { const az = 70 + i * 18.3; add(az, az, 1.385, 0.062, { off: -0.006, s: 0.2, n: 10, k: { col: 1, flex: 0.05 } }); } for (const az of [-30, -15, 0, 15, 30]) add(az, az, 1.522, 0.05, { off: -0.003, s: 0.02, n: 8, k: { col: 1, flex: 0.02 } });
      for (const s of [1, -1]) for (const [az, to, y, w, o, b] of [[6, 96, 1.42, 0.052, 0.022, 14], [18, 112, 1.4, 0.056, 0.02, 12], [32, 126, 1.384, 0.058, 0.016, 8], [48, 138, 1.374, 0.058, 0.012, 2], [70, 150, 1.366, 0.06, 0.01, 0], [96, 160, 1.36, 0.06, 0.01, 0], [126, 170, 1.356, 0.06, 0.01, 0], [156, 178, 1.352, 0.058, 0.012, 0]]) add(s * az, s * to, y, w, { off: o, s: 0.06, n: 15, flick: 0.014, bow: s * -b }); return out; } },

  // 30歳・こぐ力と走る力の両方が強い。脚も上半身も筋肉が多い。まき毛を、布でまとめる
  maki: { age: 30, say: '', worry: '', mark: '髪をまとめる布', shadow: '', stand: { q: {} }, name: 'マキ', h: 1.031, head: 0.875, bib: null,
    hair: hue('#2a1f1c', '#150e0d', '#3e2c26', '#563c32', '#987c6c', '#4c3a32'), lux: LUX, eye: eye('#190f0b', '#50321f', '#966a46', '#f6e8d6'), face: { ...FACE, ey: 0.7, ex: 0.93, tilt: 0.05, jaw: -0.02, chin: 0.009, cheek: 0.03, short: -0.2, brow: -0.02, browT: 1.6 }, skin: skin(64.5, 12, 19, 0.12), mood: { MTH_Fun: 0.35 },
    wear: wear('#8a2a4a', '#e8b84a', '#2a2430', ['#e8b84a', '#8a2a4a'], (c, front) => { c.fillStyle = '#e8b84a'; c.beginPath(); c.moveTo(40, 60); c.lineTo(256, 240); c.lineTo(472, 60); c.lineTo(472, 92); c.lineTo(256, 272); c.lineTo(40, 92); c.fill(); }, { hem: 0.6 }),
    locks: ({ flow, guide }) => { const out = [], add = adder(flow, out), K = [0, 1.55, -0.13]; gather(out, guide, add, K, 0.3, 0); for (let i = 0; i < 26; i++) { const a = i * 2.4, u = 1 - (i + 0.5) / 26 * 1.35, r = Math.sqrt(Math.max(0, 1 - u * u)); out.push({ g: guide({ from: [Math.cos(a) * r * 0.02, 1.552 + Math.sin(a) * r * 0.02, -0.132], dir: [Math.cos(a) * r, Math.sin(a) * r + 0.12, -u], len: 0.115 + (i % 4) * 0.014, n: 10, keep: 1.25, wave: 0.5, ph: i }), w: 0.034, t: 0.02, prof: 'tail', col: i % 4 === 1 ? 3 : 0, stiff: 0.2, flex: 0.45 }); } return out; },
    extra: ({ stick, solid }) => { const b = (h, c, y) => stick('head', put(solid(new T.CylinderGeometry(0.1, 0.1, h, 40, 1, true), c, { side: 1 }), [0, y, -0.012], [-0.3, 0, 0], [1.17, 1, 1.4])); b(0.036, '#e8b84a', 1.545); b(0.006, '#8a2a4a', 1.546); } },

  // ここから男性。25歳・こぐのが得意。ももが太く、背が高い。立てた短い髪
  taku: { age: 25, say: '', worry: '', mark: '立てた短い髪', shadow: '', stand: { q: {} }, name: 'タク', h: 1.088, head: 0.89, bib: null,
    hair: hue('#2a211c', '#16110e', '#3a2e26', '#4c3c30', '#927c6a', '#4a3c32'), lux: LUX, eye: eye('#170f0b', '#4a2f20', '#8a6246', '#f4e8d8'), face: { ...MAN, tilt: 0.04 }, skin: skin(64, 12, 19, 0.05), mood: { MTH_Fun: 0.15 },
    wear: wear('#d8432f', '#1f2430', '#1f2430', ['#1f2430', '#f4f0e6'], (c, front) => { c.fillStyle = '#f4f0e6'; c.fillRect(0, 214, 512, 34); c.fillStyle = '#1f2430'; c.fillRect(0, 254, 512, 14); if (front) c.fillRect(253, 60, 6, 360); }, { hem: 0.56, loose: 0.014, bands: [[0.13, 0.27, 0.003, '#f4f0e6'], [0.245, 0.26, 0.0045, '#d8432f']] }),
    locks: ({ flow }) => { const out = [], add = adder(flow, out); crop(add, 1.44, 0.008, [[-40, -52, 1.49, 0.044, 0.014], [-24, -30, 1.516, 0.046, 0.028, 0.03], [-8, -14, 1.528, 0.046, 0.036, 0.036], [8, 4, 1.53, 0.046, 0.038, 0.036], [22, 24, 1.522, 0.046, 0.032, 0.03], [40, 50, 1.492, 0.044, 0.014], [-16, -8, 1.54, 0.03, 0.044, 0.04], [14, 18, 1.542, 0.03, 0.046, 0.04], [120, 130, 1.54, 0.05, 0.02, 0.02], [-120, -130, 1.54, 0.05, 0.02, 0.02], [70, 80, 1.535, 0.05, 0.022, 0.02], [-70, -80, 1.535, 0.05, 0.022, 0.02]]); return out; } },

  // 26歳・走るのが得意。細くて脚が長い。まん中で分けた、耳にかかる髪
  sou: { age: 26, say: '', worry: '', mark: 'まん中で分けた髪', shadow: '', stand: { q: {} }, name: 'ソウ', h: 1.075, head: 0.88, bib: null,
    hair: hue('#1f1d1f', '#100f11', '#2c292a', '#3c3736', '#8c8482', '#443f3e'), lux: LUX, eye: eye('#140e0c', '#402a1f', '#7e5c48', '#f2e8de'), face: { ...MAN, jaw: -0.05, chin: 0.013, tilt: 0.06, browT: 1.7 }, skin: skin(71, 8, 17, 0.06), mood: { MTH_Fun: 0.1 },
    wear: wear('#2f7f6a', '#f3ecd8', '#23303a', ['#f3ecd8', '#2f7f6a'], (c) => { c.fillStyle = '#f3ecd8'; c.beginPath(); c.moveTo(330, 40); c.lineTo(392, 40); c.lineTo(232, 480); c.lineTo(170, 480); c.fill(); }, { hem: 0.68, bands: [[0.13, 0.19, 0.003, '#f3ecd8']] }),
    locks: ({ flow }) => { const out = [], add = adder(flow, out); crop(add, 1.405, 0.014, []); for (const s of [1, -1]) for (const [az, to, y, w, o] of [[3, 40, 1.474, 0.046, 0.026], [12, 54, 1.45, 0.048, 0.022], [26, 66, 1.432, 0.048, 0.016], [42, 78, 1.42, 0.048, 0.012], [62, 92, 1.414, 0.05, 0.012], [6, 32, 1.462, 0.018, 0.032]]) add(s * az, s * to, y, w, { off: o, s: 0.02, bow: s * -10, flick: 0.008 }); return out; } },

  // 27歳・泳ぐのが得意。3人でいちばん背が高く、肩がいちばん広い。ごく短い髪
  kai: { age: 27, say: '', worry: '', mark: '広い肩', shadow: '', stand: { q: {} }, name: 'カイ', h: 1.138, head: 0.89, bib: null,
    hair: hue('#1d1a19', '#0f0d0c', '#2a2523', '#38302c', '#887c74', '#423a36'), lux: LUX, eye: eye('#170f0c', '#4c3222', '#8e664a', '#f4e8da'), face: { ...MAN, jaw: -0.16, ex: 0.86, brow: 0.02, browT: 2.0 }, skin: skin(61.5, 12, 19, 0.04), mood: { MTH_Fun: 0.35 },
    wear: wear('#f2efe4', '#2a6fb0', '#2a6fb0', ['#2a6fb0', '#f2efe4'], (c) => { c.fillStyle = '#2a6fb0'; c.fillRect(0, 40, 512, 96); c.fillStyle = '#f0b63c'; for (let x = 0; x < 512; x += 44) c.fillRect(x, 150, 26, 10); }, { hem: 0.6 }),
    locks: ({ flow }) => { const out = [], add = adder(flow, out); crop(add, 1.47, 0.002, [[-42, -46, 1.508, 0.044, 0.001, 0.002], [-26, -27, 1.522, 0.046, 0.004, 0.004], [-9, -9, 1.527, 0.046, 0.005, 0.005], [9, 9, 1.527, 0.046, 0.005, 0.005], [26, 27, 1.522, 0.046, 0.004, 0.004], [42, 46, 1.508, 0.044, 0.001, 0.002], [90, 96, 1.52, 0.054, 0.006], [-90, -96, 1.52, 0.054, 0.006], [140, 150, 1.52, 0.054, 0.006], [-140, -150, 1.52, 0.054, 0.006], [180, 180, 1.52, 0.05, 0.006]]); return out; } },
};
