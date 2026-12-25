// 自転車の線。bike.js の parts()（部品の場所）から、毎コマ引く。線の太さと霧は draw.js の Live と同じ。solid（ふつうの画面）は、本物の太さの棒：太さ1＝直径2.4cm
const TAU = Math.PI * 2, mid = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), sub = (a, b) => a.map((v, i) => v - b[i]), cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = (a) => { const n = Math.hypot(...a) || 1; return a.map((v) => v / n); };
export const LINES = 240;
const WH = 44, DARK = [0.13, 0.14, 0.17], RIM = [0.62, 0.65, 0.7];
export function bikeLines(D, B, crank, ink, accent, solid) {
  if (solid) { accent = ink; ink = DARK; } const fat = solid ? 0.64 : 1, rim = solid ? RIM : ink, spoke = solid ? 0.16 : 0.55;
  const l = (a, b, w, c) => D.line(a, b, c || ink, (w || 1) * fat), side = B.dir([1, 0, 0]), at = (c, x) => c.map((v, i) => v + side[i] * x);
  // 車輪：外の輪2つ（タイヤの幅）と、スポーク
  for (const c of [B.rear, B.front]) { const up = B.dir([0, 1, 0]), fw = B.dir([0, 0, 1]), P = (a, r, x) => c.map((v, i) => v + (up[i] * Math.cos(a) + fw[i] * Math.sin(a)) * r + side[i] * x); for (let i = 0; i < WH; i++) { const a = i / WH * TAU, b = (i + 1) / WH * TAU; l(P(a, B.radius, 0), P(b, B.radius, 0), 1.7); if (i % 2 === 0) l(P(a, B.radius - 0.045, 0), P(b + TAU / WH, B.radius - 0.045, 0), 0.7, rim); } for (let i = 0; i < 10; i++) { const a = B.spin + i / 10 * TAU, x = i % 2 ? 0.03 : -0.03; l(P(a, 0.02, x), P(a, B.radius - 0.045, 0), spoke, rim); } }
  // フレーム
  for (const [a, b] of [[B.bb, B.seatTop], [B.seatTop, B.headTop], [B.bb, B.headLow], [B.headTop, B.headLow]]) l(a, b, 2.4, accent);
  l(B.seatTop, B.tail.map((v, i) => (v + B.nose[i]) / 2), 1.6); for (const x of [0.045, -0.045]) { l(at(B.bb, x * 0.7), at(B.rear, x), 1.2, accent); l(at(B.seatTop, x * 0.4), at(B.rear, x), 1.2, accent); l(at(B.headLow, x * 0.8), at(B.front, x), 1.4, accent); }
  D.poly([B.nose, B.tailL, B.tail, B.tailR], ink, true, solid ? 2 : 1.5);
  // ハンドル：上の棒 → にぎり → 下のにぎり、エアロの棒とひじ置き
  l(B.headTop, B.stem, 1.8); l(B.barL, B.barR, 1.7); for (const s of ['L', 'R']) { l(B['bar' + s], B['hood' + s], 1.9); l(B['hood' + s], B['lever' + s], 1.9); l(B['lever' + s], B['drop1' + s], 1.2); l(B['drop1' + s], B['drop2' + s], 1.7); l(B.stem, B['pad' + s], 0.9); l(B['pad' + s], B['aero' + s], 1.3); l(B['aero' + s], B['tip' + s], 1.3); }
  // クランクとペダル、歯車
  { const f = unit(sub(B.armL, B.armR)), u = unit(cross(side, f)), R = 0.082, c = at(B.bb, -0.05); for (let i = 0; i < 16; i++) { const p = (k) => c.map((v, j) => { const g = unit(sub(f, side.map((n) => n * f.reduce((q, w, m) => q + w * side[m], 0)))); return v + (g[j] * Math.cos(k) + u[j] * Math.sin(k)) * R; }); l(p(i / 16 * TAU), p((i + 1) / 16 * TAU), 1); } l(c, at(B.rear, -0.05), 0.6); }
  for (const s of ['L', 'R']) { l(B['bb' + s], B['arm' + s], 2); l(B['arm' + s], B['pedal' + s], 2.2); } l(B.bbL, B.bbR, 1.6);
}
