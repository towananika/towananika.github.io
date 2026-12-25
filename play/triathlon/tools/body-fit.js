// 体型の量をさがす：光の駅伝の9人の太さ（play/light/run/people.js の body）に、いちばん近くなる 骨の太さ・筋肉・脂肪 を出す
// node tools/body-fit.js → src/motion/body.js の MADE に写す表と、くらべた結果
'use strict';
globalThis.window = globalThis; const B = require('../src/motion/body.js'), P = require('../../light/run/people.js'), KS = ['ch', 'wa', 'hi', 'gT', 'gC', 'gA', 'gF'], V = ['frame', 'muU', 'muL', 'fat', 'low'];
const LIM = { frame: [0.92, 1.1], muU: [0.7, 1.5], muL: [0.7, 1.6], fat: [0.45, 1.9], low: [-0.6, 0.6] }, soft = { frame: 1.5, muU: 0.03, muL: 0.03, fat: 0.03, low: 0.03 };
for (const id in P.TABLE) { const t = P.get(id, 'body'), cost = (b) => { const g = B.girths(b); return KS.reduce((s, k) => s + Math.pow(g[k] - t[k], 2), 0) + V.reduce((s, k) => s + soft[k] * 0.05 * Math.pow(b[k] - B.BASE[k], 2), 0); };
  let b = Object.assign({}, B.BASE), st = 0.2, c = cost(b); while (st > 0.0005) { let up = false; for (const k of V) for (const d of [st, -st]) { const n = Object.assign({}, b); n[k] = Math.min(LIM[k][1], Math.max(LIM[k][0], n[k] + d)); const e = cost(n); if (e < c - 1e-12) { b = n; c = e; up = true; } } if (!up) st /= 2; }
  for (const k of V) b[k] = +b[k].toFixed(2); const g = B.girths(b), w = B.body(Object.assign({}, t, b)); console.log(`    ${id}: ${JSON.stringify(b).replace(/"/g, '')},`, `// ${t.H}cm ${w.mass.toFixed(1)}kg BMI ${w.bmi.toFixed(1)} 脂肪${(w.fat * 100).toFixed(0)}% 筋肉${(w.muscle * 100).toFixed(0)}% 重心${(w.com / w.height * 100).toFixed(1)}% 力${w.power.toFixed(2)} ずれ最大${Math.max(...KS.map((k) => Math.abs(g[k] - t[k]))).toFixed(3)}`); }
const w = B.body({}); console.log('もと', w.mass.toFixed(1), 'kg 脂肪', (w.fat * 100).toFixed(1), '% 筋肉', (w.muscle * 100).toFixed(1), '% 重心', (w.com / w.height * 100).toFixed(1), '%');
