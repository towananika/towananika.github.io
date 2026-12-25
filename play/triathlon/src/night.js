// 夜の決まり。画面なし・node でも動く（test/night.mjs）
// 現実 → トライア → アスロン → 朝の現実。灯が3つともると、次の世界が開く。開いた世界は、いつでも行き来できる
// 朝の期限に間に合わなくても、何も失わない。灯も、開いた世界も、そのまま次の夜へ続く。期限は消せる
'use strict';
export const ORDER = ['real', 'tria', 'athlon', 'home'], LIGHTS = 3, LONG = 15 * 60; // LONG＝一晩の長さ（秒）。夜10時から朝5時までにあたる
const FROM = 22, HOURS = 7;
export const fresh = (who) => ({ v: 1, who, night: 1, t: 0, limit: true, at: 'real', open: ['real'], lit: { real: [], tria: [], athlon: [] }, seen: [], end: false });
export const full = (N, k) => k === 'home' || (N.lit[k] || []).length >= LIGHTS;
export const after = (k) => ORDER[ORDER.indexOf(k) + 1] || null;
// 灯をともす。3つめなら、次の世界が開く。返り＝今ともったか
export function light(N, n) { const L = N.lit[N.at]; if (N.end || !L || L.includes(n) || n < 0 || n >= LIGHTS) return false; L.push(n); const k = after(N.at); if (full(N, N.at) && k && !N.open.includes(k)) N.open.push(k); return true; }
export function go(N, k) { if (N.end || !N.open.includes(k)) return false; N.at = k; return true; }
// 門：その世界の灯がそろっていれば、次の世界へ。朝の現実の門（家の戸）で、物語が終わる
export function gate(N) { if (N.end || !full(N, N.at)) return null; const k = after(N.at); if (!k) { N.end = true; return 'end'; } go(N, k); return k; }
// 時間を進める。朝になったら true。朝の現実では、時間は進まない
export function tick(N, dt) { if (N.end || N.at === 'home') return false; N.t += dt; return N.limit && N.t >= LONG; }
export function next(N) { N.night++; N.t = 0; N.at = N.open.includes('home') ? 'home' : 'real'; }
// 0（夜のはじめ）〜1（朝）。期限を消した時は、ずっと夜の深い所にいる
export const dark = (N) => (N.limit ? Math.min(1, N.t / LONG) : Math.min(0.5, N.t / LONG));
export const clock = (N) => { const m = Math.floor(dark(N) * HOURS * 60 / 10) * 10, h = (FROM + Math.floor(m / 60)) % 24; return `${h}:${String(m % 60).padStart(2, '0')}`; };
export const left = (N) => Math.max(0, LONG - N.t);
// 保存した物を読む。形がちがう所は、はじめの値にもどす（知らない世界や、開いていない場所には行かせない）
export function load(o, who) {
  const N = fresh(who); if (!o || o.v !== 1) return N; const nums = (a) => (Array.isArray(a) ? [...new Set(a.filter((n) => Number.isInteger(n) && n >= 0 && n < LIGHTS))] : []);
  for (const k in N.lit) N.lit[k] = nums(o.lit && o.lit[k]); for (let i = 0; i < 3 && full(N, ORDER[i]); i++) N.open.push(ORDER[i + 1]); for (const k in N.lit) if (!N.open.includes(k)) N.lit[k] = [];
  if (typeof o.who === 'string') N.who = o.who; if (o.night > 0) N.night = Math.floor(o.night); if (o.t > 0 && o.t < LONG) N.t = o.t; N.limit = o.limit !== false; if (N.open.includes(o.at)) N.at = o.at; N.end = !!o.end && N.open.includes('home'); if (Array.isArray(o.seen)) N.seen = o.seen.filter((s) => typeof s === 'string').slice(0, 200); return N;
}
