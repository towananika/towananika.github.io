// 線だけの町（/play/light/town/）のテスト：スタートから、8人全員の所まで歩いて行けるか。町の外・家の中へ出ないか
// node play/tools/town-walk.js
'use strict';
const W = require('../light/town/world.js'), G = 0.75, R = 0.28; let bad = 0;
for (const t of W.TOWNS) {
  const w = W.make(t), a = w.start, seen = new Map([['0,0', a]]), q = [[0, 0, a]]; let far = 0;
  while (q.length) { const [i, j, p] = q.pop(); for (const [u, v] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = (i + u) + ',' + (j + v); if (seen.has(k)) continue; const c = Object.assign({}, p), X = a.x + (i + u) * G, Z = a.z + (j + v) * G; w.move(c, X - p.x, Z - p.z, R); if (Math.hypot(c.x - X, c.z - Z) > 0.3) continue; seen.set(k, c); far = Math.max(far, Math.abs(c.l)); q.push([i + u, j + v, c]); } }
  const pts = [...seen.values()], miss = w.spots.filter((s) => !pts.some((p) => Math.hypot(p.x - s.x, p.z - s.z) < 1.5)).length, S = pts.map((p) => p.s), nan = pts.some((p) => !Number.isFinite(p.x + p.y + p.z)), lines = w.chunks.reduce((n, c) => n + c.line.length / 12, 0), tri = w.chunks.reduce((n, c) => n + c.face.length / 9, 0);
  // でたらめに3分走りまわっても、町の外へ出ない・とばない
  let jump = 0; const p = Object.assign({}, a); let h = 0; for (let i = 0; i < 10800; i++) { if (i % 90 === 0) h = Math.sin(i * 12.9) * 9; const x = p.x, z = p.z; w.move(p, Math.sin(h) * 4.6 / 60, Math.cos(h) * 4.6 / 60, R); jump = Math.max(jump, Math.hypot(p.x - x, p.z - z)); }
  const ok = !miss && !nan && Math.min(...S) < 0 && Math.max(...S) > w.L && far < 22.5 && jump < 0.6; if (!ok) bad++;
  console.log(`${ok ? '合格' : '不合格'} ${w.name}：行けない人 ${miss}/8、歩ける広さ ${Math.round(pts.length * G * G)}m2、道の ${Math.round(Math.min(...S))}〜${Math.round(Math.max(...S))}m、横 ${far.toFixed(1)}m まで、1コマの最大 ${jump.toFixed(2)}m、線 ${lines}、面 ${tri}、家 ${w.boxes.length}、わき道 ${w.gaps.length}`);
}
process.exit(bad ? 1 : 0);
