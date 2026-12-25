// 新しいキャラの見た目。22〜30歳の9人のうち、先に作る3人（2026-12-25 本人「26歳から 上と下で各1歳ごとにキャラをつくってみて」「まずはサンプルビジュアル作って」）
// 名前・来歴・色・髪は、どれも Claude の案（仮）。年齢は、このファイルの age だけに置き、画面には出さない（本人「数字はだせず」）
// 体は motion/people-new.js。直したら tools/bake-hero.cjs → tools/frame.mjs で焼き直す
import * as T from 'three';
const put = (m, p, r, s) => { m.position.set(...p); if (r) m.rotation.set(...r); if (s) m.scale.set(...s); m.updateMatrix(); return m; };
// 大人の顔：目は小さめ、あごまでを長く
const FACE = { ex: 0.9, ey: 0.76, jaw: 0.05, chin: 0.006, short: -0.16, iris: 0.92, tilt: 0.05, browT: 1.3 };
const cuff = (c, col, y) => { c.fillStyle = col; c.fillRect(40, y || 414, 432, 44); };
const adder = (flow, out) => (az, to, y, w, o) => out.push(Object.assign({ g: flow(Object.assign({ az, to, y }, o)), w, t: 0.012, prof: 'tip', flex: y < 1.42 ? 0.5 : 0.16 }, o && o.k));

export const NEW = {
  // 25歳・泳ぐのが得意。広い肩と長い腕。髪は、塩素で毛先の色がぬけた短髪
  nagi: { age: 25, say: '', worry: '', mark: '毛先の色がぬけた短い髪', shadow: '', stand: { q: {} }, name: 'ナギ', h: 1.075, head: 0.85, bib: null,
    hair: { lux: 1, round: 0.55, flow: 1, a: '#2f4a52', b: '#1b2e36', tip: '#b98a5a', tip2: '#e6c08a', dip: [0.16, 0.36], in: '#24393f', in2: '#1b2c33', ac: '#7c6a4e', acTip: '#e6c08a', hi: '#9cc0c4', hi2: '#5f8a92', shade: '#4a5a7a', rim: '#5a8aa0' }, lux: { rim: '#cfe6ff', rimK: 0.3, wisps: 0, acK: 0.2 },
    eye: { d: '#12333a', m: '#2a8a8c', l: '#8fe6d4', g: '#f0fff8', lux: '#5ad0c0', star: '#e8fff4' }, face: { ...FACE, ey: 0.74, jaw: 0.02, brow: -0.05, browT: 1.6 }, skin: { tone: '#f6d8bc', blush: 0.2, eyeC: 'rgba(60,120,120,A)' }, mood: { MTH_Fun: 0.35 },
    wear: { top: '#16607a', trim: '#f4f1e6', shade: '#8fb0c0', pants: '#22303c', hem: 0.6, loose: 0.026, pantsTrim: '#f2b84a', shoe: ['#f2b84a', '#f4f1e6'], noNeck: 1, plain: 1, folds: 1, fit: { hem: 0.87, gather: 0.02, puff: 0.02, sleeve: 0.017, slim: 0.1 },
      art: (c) => { c.fillStyle = '#16607a'; c.fillRect(0, 40, 512, 440); /* 胸のコースロープ */ for (let i = 0; i < 12; i++) { c.fillStyle = i % 3 ? '#f4f1e6' : '#f2b84a'; c.beginPath(); c.roundRect(92 + i * 28, 206, 23, 15, 7); c.fill(); } } },
    locks: ({ flow }) => { const out = [], add = adder(flow, out);
      for (let i = 0; i < 13; i++) { const az = 78 + i * 17; add(az, az, 1.425 - 0.02 * Math.cos((az - 180) * Math.PI / 180), 0.062, { off: -0.008, s: 0.2, n: 9, k: { col: 1, flex: 0.03 } }); }
      for (const [az, to, y, w, f] of [[74, 92, 1.462, 0.05, 0.012], [98, 112, 1.45, 0.058, 0.016], [124, 134, 1.436, 0.06, 0.02], [150, 158, 1.424, 0.06, 0.022], [180, 180, 1.418, 0.06, 0.024], [210, 202, 1.424, 0.06, 0.022], [236, 226, 1.436, 0.06, 0.02], [262, 248, 1.45, 0.058, 0.016], [286, 268, 1.462, 0.05, 0.012]]) { add(az, to, y, w, { off: 0.004, s: 0.04, flick: f, bow: 5 }); add(az + 9, to + 12, y + 0.03, w * 0.6, { off: 0.012, s: 0.03, flick: f * 1.4, bow: -5 }); }
      // 前は、ひたいを出して右へかきあげる
      for (const [az, to, y, w, o] of [[-46, -72, 1.482, 0.046, 0.012], [-30, -62, 1.5, 0.05, 0.02], [-12, -48, 1.512, 0.05, 0.026], [6, -30, 1.516, 0.046, 0.03], [22, 48, 1.506, 0.046, 0.022], [38, 64, 1.49, 0.044, 0.014], [54, 76, 1.474, 0.036, 0.008], [-2, -40, 1.494, 0.018, 0.034], [30, 58, 1.482, 0.016, 0.024]]) add(az, to, y, w, { off: o, s: 0.03, bow: az > 14 ? -8 : 10, flick: 0.012 });
      return out; } },

  // 26歳・こぐのが得意。背は高くなく、ももとふくらはぎが太い。長い三つ編みを1本。ほおに小さな赤いハート
  ren: { age: 26, say: '', worry: '', mark: 'ほおの小さな赤いハート（レースの日に自分でかく）', shadow: '', stand: { q: {} }, name: 'レン', h: 1.006, head: 0.86, bib: null,
    hair: { lux: 1, round: 0.55, flow: 1, a: '#4a2c24', b: '#2c1814', tip: '#8a4a2e', tip2: '#b8693c', dip: [0.5, 0.85], in: '#3a211a', in2: '#2a1712', ac: '#7a4430', acTip: '#b8693c', hi: '#d8a080', hi2: '#9a5a40', shade: '#6a4a5a', rim: '#8a5a4a' }, lux: { rim: '#ffe0c8', rimK: 0.3, wisps: 0, acK: 0.15 },
    eye: { d: '#33190e', m: '#9a5a22', l: '#f0b860', g: '#fff2c8', lux: '#ff9a5a', star: '#fff2c0' }, face: { ...FACE, ey: 0.8, ex: 0.94, cheek: 0.03, jaw: 0, brow: 0.02 }, skin: { tone: '#fbe2cc', blush: 0.34, eyeC: 'rgba(150,80,40,A)' }, mood: { MTH_Fun: 0.5 },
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
  kaya: { age: 27, say: '', worry: '', mark: '汗どめの帯', shadow: '', stand: { q: {} }, name: 'カヤ', h: 1.044, head: 0.85, bib: null,
    hair: { lux: 1, round: 0.55, flow: 1, a: '#6a4a78', b: '#3c2848', tip: '#a874a0', tip2: '#d8a8c0', dip: [0.3, 0.6], in: '#54385f', in2: '#3c2848', ac: '#8a6496', acTip: '#d8a8c0', hi: '#d8c0e4', hi2: '#9a7aae', shade: '#5a4a7a', rim: '#8a6aa8' }, lux: { rim: '#e8d8ff', rimK: 0.3, wisps: 0, acK: 0.2 },
    eye: { d: '#2a1638', m: '#7a4a9a', l: '#d0a0e0', g: '#fbf0ff', lux: '#c07aff', star: '#fff0ff' }, face: { ...FACE, ey: 0.72, jaw: 0.09, chin: 0.008, tilt: 0.08, brow: 0.0 }, skin: { tone: '#fdeadd', blush: 0.22, eyeC: 'rgba(120,80,150,A)' }, mood: { MTH_Fun: 0.12 },
    wear: { top: '#e4533a', trim: '#fbf5ea', shade: '#c89098', pants: '#2c2440', pantsTrim: '#e4533a', hem: 0.66, loose: 0.03, bands: [[0.17, 0.4, 0.003, '#fbf5ea'], [0.375, 0.395, 0.0045, '#e4533a']], sleeves: '#fbf5ea', cuff: '#e4533a', sleeve: 0.005, shoe: ['#fbf5ea', '#e4533a'], noNeck: 1, plain: 1, folds: 1, fit: { hem: 0.88, gather: 0, puff: 0.02, sleeve: 0.016, slim: 0.12 },
      art: (c) => { c.fillStyle = '#e4533a'; c.fillRect(0, 40, 512, 440); c.fillStyle = '#fbf5ea'; c.beginPath(); c.moveTo(80, 330); c.lineTo(432, 170); c.lineTo(432, 206); c.lineTo(80, 366); c.fill(); } },
    locks: ({ flow }) => { const out = [], add = adder(flow, out);
      for (let i = 0; i < 13; i++) { const az = 70 + i * 18.3; add(az, az, 1.36, 0.064, { off: -0.004, s: 0.2, n: 11, k: { col: 1 } }); }
      const wave = (az, y, w, f, b, d) => { add(az, az + b, y, w, { off: 0.008, s: 0.03, n: 17, flick: f, bow: b * 2.4 }); add(az + d, az + d - b, y + 0.022, w * 0.6, { off: 0.016, s: 0.05, n: 15, flick: f * 1.3, bow: -b * 2.6 }); };
      for (const [az, y, f, b] of [[74, 1.346, 0.02, 5], [98, 1.336, 0.034, -6], [124, 1.326, 0.03, 6], [152, 1.32, 0.034, -6], [180, 1.316, 0.03, 6], [208, 1.32, 0.034, -6], [236, 1.326, 0.03, 6], [262, 1.336, 0.034, -6], [286, 1.346, 0.02, 5]]) wave(az, y, 0.066, f, b, 12);
      // 前髪は、右の目の横へ長く流す
      for (const [az, to, y, w, o] of [[20, 56, 1.45, 0.05, 0.02], [34, 66, 1.42, 0.044, 0.014], [6, 34, 1.476, 0.044, 0.024], [-8, -44, 1.462, 0.05, 0.024], [-26, -60, 1.434, 0.046, 0.018], [-44, -70, 1.404, 0.04, 0.012], [52, 74, 1.39, 0.036, 0.01], [-14, -52, 1.446, 0.018, 0.03], [27, 60, 1.434, 0.016, 0.026]]) add(az, to, y, w, { off: o, s: 0.05, bow: az > 0 ? -9 : 9, flick: 0.008 });
      return out; },
    extra: ({ stick, solid }) => { const g = new T.CylinderGeometry(0.1, 0.1, 0.022, 40, 1, true); stick('head', put(solid(g, '#fbf5ea', { side: 1 }), [0, 1.536, -0.014], [-0.2, 0, 0], [1.25, 1, 1.52])); const h = new T.CylinderGeometry(0.101, 0.101, 0.006, 40, 1, true); stick('head', put(solid(h, '#e4533a', { side: 1 }), [0, 1.536, -0.014], [-0.2, 0, 0], [1.25, 1, 1.52])); } }
};
