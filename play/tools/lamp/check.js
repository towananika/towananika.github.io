// 灯は、9まいそろった時だけ1周する。1まいでも欠けると、その手前で待つ。  node play/tools/lamp/check.js
const L = require('../../light/lamp/lamp.js'), N = L.N; let bad = 0; const ok = (c, t) => { if (!c) bad++; console.log((c ? 'OK  ' : 'NG  ') + t); };
const run = (have, sec, u = 0.32) => { const s = { u, lap: 0, wait: false, lost: false }; for (let i = 0; i < sec * 30; i++) L.go(s, have, 0.27 / 30); return s; };
const all = Array(N).fill(true); ok(run(all, 120).lap === 3, '9まい：120秒で3周（' + run(all, 120).lap + '周）');
for (let k = 1; k < N; k++) { const h = all.slice(); h[k] = false; const s = run(h, 600); ok(s.lap === 0 && s.wait && Math.floor(s.u) === k - 1, L.RING[k] + 'の紙がない：10分たっても0周、手前の' + L.RING[k - 1] + 'のところで待つ'); }
{ const h = all.slice(); h[4] = false; const s = run(h, 60); h[4] = true; for (let i = 0; i < 40 * 30; i++) L.go(s, h, 0.27 / 30); ok(s.lap === 1, 'はめ直すと、また走って1周する'); }
for (let i = 0; i < N; i++) { const a = L.road(i + 1 - 1e-6), b = L.road(i + 1 === N ? 0 : i + 1); ok(Math.abs(a - b) < 0.5, L.RING[i] + 'と' + L.RING[(i + 1) % N] + 'の道の高さがそろう（ちがい ' + Math.abs(a - b).toFixed(3) + '）'); }
process.exit(bad ? 1 : 0);
