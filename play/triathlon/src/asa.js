// アサ：このゲームの主役（25歳。名前と見た目は案）。体の土台は光の駅伝の chara/（VRM の体と、髪・服を計算で作るしくみ）を借り、見た目だけをここで決める
// 直したら node tools/bake-hero.cjs で hero.bin を焼き直す（ゲームは hero.bin だけを読む）
import { WHO } from '../../light/run/chara/who-src.js';
import { NEW } from './who-new.js';
import { STYLE } from '../../light/run/chara/face-src.js';
import * as T from 'three';

const put = (m, p, r, s) => { m.position.set(...p); if (r) m.rotation.set(...r); if (s) m.scale.set(...s); m.updateMatrix(); return m; };
const RING = ['#ff8a3d', '#5cc46a', '#3d9bff']; // 現実・トライア・アスロン

WHO.asa = {
  say: '', worry: '', mark: '背中と髪どめの3つの輪', shadow: '', stand: { q: {} }, name: 'アサ', h: 1.06, head: 0.875, bib: null,
  hair: { lux: 1, round: 0.55, flow: 1, a: '#2c3f6e', b: '#18244a', tip: '#3f8fb4', tip2: '#86dfe0', dip: [0.3, 0.62], in: '#2f6f96', in2: '#1d466c', ac: '#4f7fb8', acTip: '#9beaea', hi: '#a9c8ee', hi2: '#6f97d0', shade: '#5a5f9e', rim: '#6a8ad0' },
  lux: { rim: '#cfe6ff', rimK: 0.3, wisps: 1, acK: 0.15 },
  eye: { d: '#14243f', m: '#2c78a8', l: '#8fe0e6', g: '#f4ffff', lux: '#5aa0ff', star: '#fff2c0' },
  face: { ex: 1.0, ey: 0.9, tilt: 0.06, jaw: 0.07, chin: 0.003, iris: 0.97, brow: -0.03, browT: 1.35 }, skin: { tone: '#fff0e5', blush: 0.24, eyeC: 'rgba(70,110,190,A)' }, mood: { MTH_Fun: 0.22 },
  // 服：風よけの白い上着、ゆったりした短パンの下に長いタイツ。3つの世界とも同じ服
  wear: { top: '#f3f6fa', trim: '#2d6f9c', shade: '#aebbd8', pants: '#2b3a5e', waist: '#2b3a5e', hem: 0.62, loose: 0.03, tights: '#232c48', sleeves: '#f3f6fa', cuff: '#2d6f9c', sleeve: 0.02, shoe: ['#ff8a3d', '#fdfbf6'], noNeck: 1, plain: 1, folds: 1, fit: { hem: 0.86, gather: 0.07, puff: 0.05, sleeve: 0.018, slim: 0.09 }, armBands: [[0.3, 0.314, RING[0]], [0.318, 0.332, RING[1]], [0.336, 0.35, RING[2]]],
    art: (c, front) => { c.fillStyle = '#f3f6fa'; c.fillRect(0, 40, 512, 440); c.fillStyle = '#2d6f9c'; c.beginPath(); c.moveTo(60, 50); c.lineTo(452, 50); c.lineTo(452, 150); c.lineTo(256, front ? 176 : 164); c.lineTo(60, 150); c.fill(); c.fillStyle = '#ffffff'; c.beginPath(); c.moveTo(60, 151); c.lineTo(256, front ? 177 : 165); c.lineTo(452, 151); c.lineTo(452, 159); c.lineTo(256, front ? 185 : 173); c.lineTo(60, 159); c.fill();
      if (front) { c.fillStyle = '#1f4d70'; c.fillRect(252, 50, 8, 370); c.fillStyle = '#ff8a3d'; c.fillRect(249, 78, 14, 20); RING.forEach((k, i) => { c.strokeStyle = k; c.lineWidth = 4.5; c.beginPath(); c.arc(306 + i * 13, 214, 9, 0, 7); c.stroke(); }); }
      else RING.forEach((k, i) => { c.strokeStyle = k; c.lineWidth = 13; c.beginPath(); c.arc(256 + (i - 1) * 37, 262 + (i === 1 ? 14 : -8), 31, 0, 7); c.stroke(); });
      c.fillStyle = '#2d6f9c'; c.fillRect(40, 404, 432, 54); c.strokeStyle = 'rgba(10,30,60,.18)'; c.lineWidth = 2; for (let x = 100; x < 420; x += 7) { c.beginPath(); c.moveTo(x, 404); c.lineTo(x, 450); c.stroke(); } } },
  locks: ({ flow, guide }) => { const out = [], add = (az, to, y, w, o) => out.push(Object.assign({ g: flow(Object.assign({ az, to, y }, o)), w, t: 0.012, prof: 'tip', flex: y < 1.42 ? 0.5 : 0.22 }, o && o.k));
    // 高い所でまとめた髪：頭の面を、むすび目（後ろの上）へ向けて上げる
    for (let i = 0; i < 15; i++) { const az = 62 + i * 16.9; add(az, az + (180 - az) * 0.18, 1.40 + Math.abs(i - 7) * 0.004, 0.066, { off: -0.004, s: 0.16, n: 10, k: { col: 1, flex: 0.05 } }); }
    for (const s of [1, -1]) for (const [a, e, l, w] of [[50, 50, 0.2, 0.05], [66, 36, 0.21, 0.054], [84, 20, 0.215, 0.054], [104, 6, 0.2, 0.052], [126, -8, 0.18, 0.05], [150, -16, 0.165, 0.048]]) { const P0 = guide({ az: s * a, el: e, len: 0.02, off: 0.12 }).P[0], K = new T.Vector3(s * 0.008, 1.565, -0.142), P = []; for (let i = 0; i <= 11; i++) { const k = i / 11, p = P0.clone().lerp(K, k), C = new T.Vector3(0, 1.488, -0.02), d = p.clone().sub(C), R = 0.121 + 0.012 * k; d.set(d.x / 0.98, d.y / 1.04, d.z / 1.1); const n = d.length(); if (n < R) p.sub(C).multiplyScalar(R / n).add(C); P.push(p); } out.push({ g: { P, free: 99 }, w, t: 0.013, prof: 'tail', stiff: 0.8, flex: 0.02 }); }
    for (let i = 0; i < 9; i++) { const a = i / 9 * 6.283, x = Math.cos(a) * 0.016, y = Math.sin(a) * 0.013; out.push({ g: guide({ from: [x, 1.572 + y, -0.146], dir: [x * 8, 0.42 + y * 6, -0.95], len: 0.47 + (i % 3) * 0.045, n: 18, keep: 0.8, flare: 0.06 }), w: 0.044, t: 0.022, prof: 'tail', col: i % 3 === 1 ? 1 : 0, stiff: 0.05, flex: 1, off: () => [x * 1.4, y * 1.5] }); }
    // 顔の横と前髪：右へ流す
    add(58, 64, 1.352, 0.032, { off: 0.008, s: 0.08, lean: -0.012, bow: 4 }); add(-58, -64, 1.345, 0.034, { off: 0.008, s: 0.08, lean: 0.012, bow: -4 }); add(70, 73, 1.392, 0.026, { off: 0.01, s: 0.08, flick: 0.014 }); add(-70, -73, 1.388, 0.026, { off: 0.01, s: 0.08, flick: 0.014 });
    for (const [az, to, y, w, o] of [[-14, -34, 1.452, 0.056, 0.011], [-2, -18, 1.468, 0.052, 0.013], [10, -2, 1.478, 0.044, 0.012], [-28, -48, 1.43, 0.048, 0.008], [24, 38, 1.456, 0.05, 0.01], [36, 52, 1.43, 0.044, 0.007], [48, 61, 1.405, 0.034, 0.006], [-42, -58, 1.408, 0.036, 0.006], [16, 22, 1.476, 0.022, 0.017], [-8, -27, 1.462, 0.017, 0.018], [30, 46, 1.446, 0.016, 0.015]]) add(az, to, y, w, { off: o, s: 0.05, bow: az > 12 ? -7 : 8 });
    return out; },
  extra: ({ stick, solid }) => { // 髪どめ：3つの輪。首もとは立てたえり
    RING.forEach((c, i) => stick('head', put(solid(new T.TorusGeometry(0.0235 - i * 0.0008, 0.0062, 8, 26), c), [0, 1.569 + i * 0.0035, -0.147 - i * 0.0105], [0.33, 0, 0])));
    const col = (r0, r1, h, c, y) => { const g = new T.CylinderGeometry(r1, r0, h, 32, 1, true, 0.34, Math.PI * 2 - 0.68); stick('upperChest', put(solid(g, c, { side: 1 }), [0, y, -0.022], [0.2, 0, 0], [1.1, 1, 1])); }; col(0.077, 0.071, 0.056, '#2d6f9c', 1.306); col(0.0735, 0.0675, 0.054, '#dfe9f4', 1.306); }
};STYLE.bang = 0; // ひたいを出す髪なので、前髪の影は肌にかかない
Object.assign(WHO, NEW); // 新しいキャラも、いっしょに焼く
export { cast } from '../../light/run/chara/cast-src.js';
export { BONES } from '../../light/run/chara/lite-src.js';
export { WHO, T as THREE };
