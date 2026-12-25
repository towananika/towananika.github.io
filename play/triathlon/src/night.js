// 夜の決まり。画面なし・node でも動く（test/night.mjs）
// 現実 → トライア → アスロン → 朝の現実。灯が1つともると、次の世界が開く。のこりの灯は寄り道。開いた世界は、いつでも行き来できる
// 朝の期限に間に合わなくても、何も失わない。灯も、開いた世界も、そのまま次の夜へ続く。期限は消せる
'use strict';
export const ORDER = ['real', 'tria', 'athlon', 'home'], LIGHTS = 3, NEED = 1; // NEED＝次の世界を開けるのに要る灯の数
export const LONG = 15 * 60; // 一晩の長さ（秒）。3つの世界を合わせた時間。ここだけ変えればよい
export const fresh = (who) => ({ v: 1, who, night: 1, t: 0, limit: true, at: 'real', open: ['real'], lit: { real: [], tria: [], athlon: [] }, met: false, end: false });
export const after = (k) => ORDER[ORDER.indexOf(k) + 1] || null;
export const count = (N) => ORDER.reduce((a, k) => a + (N.lit[k] || []).length, 0);
export const MAX = LIGHTS * 3;
// 灯の数を見て、次の世界を開ける。返り＝今開いた世界（なければ null）
export function unlock(N) { let got = null; for (const k of ORDER) { const n = after(k); if (!N.open.includes(k) || !n) break; if (N.lit[k].length >= NEED && !N.open.includes(n)) { N.open.push(n); got = n; } } return got; }
export function go(N, k) { if (N.end || !N.open.includes(k)) return false; N.at = k; return true; }
// 時間を進める。朝になったら true。朝の現実に着いたあとは、時間は進まない
export function tick(N, dt) { if (N.end || N.at === 'home') return false; N.t += dt; return N.limit && N.t >= LONG; }
export function next(N) { N.night++; N.t = 0; N.at = 'real'; N.end = false; }
export function finish(N) { N.end = true; N.met = true; }
// 0（夜のはじめ）〜1（朝）。期限を消した時は、夜のまま
export const dawn = (N) => (N.at === 'home' ? 1 : N.limit ? Math.min(1, N.t / LONG) : 0);
// 保存した物を読む。形がちがう所は、はじめの値にもどす（開いていない世界には行かせない）
export function load(o, who) {
  const N = fresh(who); if (!o || o.v !== 1) return N; const nums = (a) => (Array.isArray(a) ? [...new Set(a.filter((n) => Number.isInteger(n) && n >= 0 && n < LIGHTS))] : []);
  for (const k in N.lit) N.lit[k] = nums(o.lit && o.lit[k]); unlock(N); for (const k in N.lit) if (!N.open.includes(k)) N.lit[k] = [];
  if (o.night > 0) N.night = Math.floor(o.night); if (o.t > 0 && o.t < LONG) N.t = o.t; N.limit = o.limit !== false; if (N.open.includes(o.at)) N.at = o.at; N.met = !!o.met; N.end = !!o.end && N.open.includes('home'); return N;
}
