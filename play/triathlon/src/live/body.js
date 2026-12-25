// 体の動き：決めた所へ、道にそって歩く・走る・こぐ・泳ぐ。どうするかは決めない
// 線の上を進むので、何倍に早送りしても、はまったり、壁をぬけたりしない。物理の体が要る時は、want（行きたい速さ）を使う
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), turn = (a, b) => { let d = (b - a) % 6.283185; if (d > 3.141593) d -= 6.283185; if (d < -3.141593) d += 6.283185; return d; };
const SURF = 0.24; // 泳ぐ体のまん中が、水面からどれだけ上か（背中と頭が見える）
export const SPEED = { bike: 5.6, swim: 1.05, near: 24 }; // near m より遠い所へは、急ぐ時に走る
const SIDE = 0.9; // 道の左がわを行く（まん中からの m）

export function body(x, z, yaw) { return { x, y: 0, z, yaw: yaw || 0, v: 0, mode: 'run', path: null, s: 0, end: null, side: 0, px: 0, pz: 0, bank: 0 }; }
// 点の列を、道の左へ少しずらし、長さを付ける。はじめと終わりはずらさない
export function lay(pts, side) {
  const P = pts.filter((p, i) => !i || Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) > 0.3), o = []; let L = 0;
  P.forEach((p, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, k = i < 2 || i > P.length - 3 ? 0 : side, x = p[0] + (b[1] - a[1]) / l * k, z = p[1] - (b[0] - a[0]) / l * k; if (o.length) L += Math.hypot(x - o[o.length - 1][0], z - o[o.length - 1][1]); o.push([x, z, L]); });
  o.L = L; return o;
}
// 間に物も段もなければ、道に出ずに、まっすぐ行ける。少しの物なら、わきをよけて行く
const open = (w, a, b, far, r) => { if (!w.P) return false; const n = Math.ceil(far / 0.6); let y = null; for (let i = 0; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, z = a[1] + (b[1] - a[1]) * i / n, g = w.P.floor(x, z, 1e4, 0), q = { x, y: g, z }; if ((y != null && Math.abs(g - y) > 0.4) || g < (w.water || 0) + 0.1) return false; y = g; w.P.push(q, r || 0.4, 1.6); if (Math.hypot(q.x - x, q.z - z) > 0.01) return false; } return true; };
// from から to までの点の列。近い時と、道がない時は、まっすぐ
export function route(w, from, to) {
  const far = Math.hypot(from[0] - to[0], from[1] - to[1]); if (far < 9 || !w.net || !w.net.way || (far < 40 && open(w, from, to, far))) return [from, to]; if (far < 40 && w.P) { const c = clear(w, lay([from, to], 0)); if (c.L < far * 1.7 && c.every((p, i) => !i || (Math.hypot(p[0] - c[i - 1][0], p[1] - c[i - 1][1]) < 1.5 && open(w, c[i - 1], p, 0.6, 0.3)))) return c.map((p) => [p[0], p[1]]); } const q = w.net.way(from, to); if (!q) return [from, to]; const m = q.map((p) => [p[0], p[2]]), d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
  while (m.length > 1 && d(from, m[1]) < d(m[0], m[1])) m.shift(); while (m.length > 1 && d(to, m[m.length - 2]) < d(m[m.length - 1], m[m.length - 2])) m.pop(); return [from, ...m, to]; // 行きすぎてもどる点を、はぶく
}
// 道すじを、先に壁や柱からはなしておく（歩きながら急に横へ動かない）。物にふれる所の前後だけ、細かい点にしてならす
function clear(w, path) {
  const P = [[path[0][0], path[0][1]]]; for (let i = 1; i < path.length; i++) { const a = path[i - 1], b = path[i], n = Math.max(1, Math.ceil((b[2] - a[2]) / 0.7)); for (let k = 1; k <= n; k++) P.push([a[0] + (b[0] - a[0]) * k / n, a[1] + (b[1] - a[1]) * k / n]); }
  const push = (p) => { const f = w.P.floor(p[0], p[1], 1e4, 0), g = w.P.at(p[0], p[1]), q = { x: p[0], y: f > g + 0.6 ? w.P.floor(p[0], p[1], g + 0.3) : f, z: p[1] }; w.P.push(q, 0.36, 1.6); const d = Math.hypot(q.x - p[0], q.z - p[1]); p[0] = q.x; p[1] = q.z; return d > 0.01; };
  const on = P.map(() => false), n = P.length; for (let i = 1; i < n - 1; i++) if (push(P[i])) for (let k = -6; k <= 6; k++) if (i + k > 0 && i + k < n - 1) on[i + k] = true;
  for (let r = 0; r < 8; r++) for (let i = 1; i < n - 1; i++) if (on[i]) { P[i][0] = (P[i][0] * 2 + P[i - 1][0] + P[i + 1][0]) / 4; P[i][1] = (P[i][1] * 2 + P[i - 1][1] + P[i + 1][1]) / 4; push(P[i]); }
  return lay(P, 0);
}
// out・into＝道から場所までの、決まった通り道 [[x, z], …]（場所の側が via で持つ）
export const go = (w, b, to, side, out, into) => { const A = out ? out.slice().reverse() : [], C = into || [], a = A.length ? A[A.length - 1] : [b.x, b.z], c = C[0] || to; b.path = lay([...(A.length ? [[b.x, b.z], ...A.slice(0, -1)] : []), ...route(w, a, c), ...C.slice(1), ...(C.length ? [to] : [])], side == null ? SIDE : side); if (w.P) b.path = clear(w, b.path); b.s = b.px = b.pz = 0; };
export const trail = (b, pts) => { b.path = lay([[b.x, b.z], ...pts], 0); b.s = b.px = b.pz = 0; };
const on = (P, s) => { let i = 1; while (i < P.length - 1 && P[i][2] < s) i++; const A = P[i - 1], B = P[i], k = clamp((s - A[2]) / ((B[2] - A[2]) || 1), 0, 1); return [A[0] + (B[0] - A[0]) * k, A[1] + (B[1] - A[1]) * k]; };
// 進める。返り＝着いたら true。others＝よける相手 [{x, z}]
export function move(w, b, top, dt, others) {
  if (!b.path) { b.v = 0; return true; } const P = b.path, left = P.L - b.s, acc = b.mode === 'bike' ? 2.4 : 5, aim = Math.min(top, Math.sqrt(2 * acc * 0.5 * Math.max(0, left)) + 0.25);
  if (dt > 0.2) b.v = top; else b.v += clamp(aim - b.v, -acc * 1.6 * dt, acc * dt);
  b.s += b.v * dt; if (b.s >= P.L - 0.02) { const e = P[P.length - 1]; b.x = e[0]; b.z = e[1]; b.path = null; b.v = 0; b.side = 0; feet(w, b, dt); return true; }
  const p = on(P, b.s), q = on(P, Math.min(P.L, b.s + 0.5 + b.v * 0.25)), yaw = Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.02 ? Math.atan2(q[0] - p[0], q[1] - p[1]) : b.yaw; let want = 0;
  if (dt <= 0.2 && others) for (const o of others) { const dx = o.x - p[0], dz = o.z - p[1], f = dx * Math.sin(yaw) + dz * Math.cos(yaw), r = dx * Math.cos(yaw) - dz * Math.sin(yaw); if (f > -0.3 && f < 3 && Math.abs(r) < 0.8) want = r > 0 ? r - 0.85 : r + 0.85; } // 前の人をよける
  if (left < 3) want = 0; b.side += (want - b.side) * Math.min(1, dt * 3); if (dt > 0.2) b.side = 0; b.x = p[0] + Math.cos(yaw) * b.side; b.z = p[1] - Math.sin(yaw) * b.side; const was = b.yaw; b.yaw += dt > 0.2 ? turn(b.yaw, yaw) : turn(b.yaw, yaw) * Math.min(1, dt * (b.mode === 'swim' ? 2.5 : 7)); b.bank += (clamp(turn(was, b.yaw) / Math.max(dt, 1e-3) * b.v * 0.035, -0.35, 0.35) - b.bank) * Math.min(1, dt * 6); feet(w, b, dt); return false;
}
export function feet(w, b, dt) { if (b.mode === 'swim') { b.px = b.pz = 0; b.y = (w.water || 0) + SURF; return; } const q = { x: b.x, y: w.P.floor(b.x, b.z, 1e4, 0), z: b.z }; if (q.y > w.P.at(b.x, b.z) + 0.6) q.y = w.P.floor(b.x, b.z, b.y + 0.3); w.P.push(q, 0.28, 1.6); const k = dt && dt <= 0.2 ? Math.min(1, dt * 9) : 1; const dx = (q.x - b.x - b.px) * k, dz = (q.z - b.z - b.pz) * k, c = k < 1 ? Math.min(1, 3 * dt / (Math.hypot(dx, dz) || 1)) : 1; b.px += dx * c; b.pz += dz * c; b.x += b.px; b.z += b.pz; b.y = Math.max(q.y, w.P.at(b.x, b.z)); } // 物のわきでは、少しずつよける
export const face = (b, x, z, dt) => { if (Math.hypot(x - b.x, z - b.z) > 0.2) b.yaw += turn(b.yaw, Math.atan2(x - b.x, z - b.z)) * Math.min(1, dt * 3.5); };
// 相手のほうへ、道に関係なく歩く。gap m まで近づいたら true
export function toward(w, b, o, top, gap, dt) { const dx = o.x - b.x, dz = o.z - b.z, d = Math.hypot(dx, dz), left = d - gap; if (left < 0.05) { b.v = 0; return true; } const v = Math.min(top, left * 2 + 0.3), m = Math.min(left, v * dt); b.v = dt > 0.2 ? 0 : v; b.x += dx / d * m; b.z += dz / d * m; face(b, o.x, o.z, dt); feet(w, b, dt); return false; }
// 道からはなれたあと、のこりの道へつなぎなおす
export function mend(b) { const P = b.path; if (!P) return; const rest = P.filter((p) => p[2] > b.s + 2.5).map((p) => [p[0], p[1]]), e = P[P.length - 1]; b.path = lay([[b.x, b.z], ...(rest.length ? rest : [[e[0], e[1]]])], 0); b.s = b.px = b.pz = 0; b.side = 0; }
