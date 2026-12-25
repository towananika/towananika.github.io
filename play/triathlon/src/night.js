// 夜の決まり。画面なし・node でも動く（test/night.mjs）
// 夜の駅の会話（real。始まりだけ）→ 眠って、夢のトライア（灯が3つ）→ 目がさめて、朝の駅（home）。灯が1つともると朝の駅が開き、のこりは寄り道
// 朝の期限に間に合わなくても、何も失わない。灯も、開いた世界も、そのまま次の夜へ続く。期限は消せる
'use strict';
export const ORDER = ['real', 'tria', 'home'], LIGHTS = 3, NEED = 1; // NEED＝朝の駅を開けるのに要る灯の数
export const LONG = 15 * 60; // 一晩の長さ（秒）。夢の中の時間。ここだけ変えればよい
export const fresh = (who) => ({ v: 1, who, night: 1, t: 0, limit: true, at: 'real', open: ['tria'], lit: { tria: [] }, seen: false, met: false, end: false, found: [] });
export const after = (k) => ORDER[ORDER.indexOf(k) + 1] || null; // 門の先
export const count = (N) => ORDER.reduce((a, k) => a + (N.lit[k] || []).length, 0);
export const MOST = LIGHTS;
// 灯の数を見て、朝の駅を開ける。返り＝今開いたか
export function unlock(N) { if (N.open.includes('home') || count(N) < NEED) return false; N.open.push('home'); return true; }
export function go(N, k) { if (N.end || !N.open.includes(k)) return false; N.at = k; return true; }
// 時間を進める。朝になったら true。進むのは夢の中だけ
export function tick(N, dt) { if (N.end || N.at !== 'tria') return false; N.t += dt; return N.limit && N.t >= LONG; }
export function next(N) { N.night++; N.t = 0; N.at = 'tria'; N.end = false; }
export function finish(N) { N.end = true; N.met = true; }
// 0（夜のはじめ）〜1（朝）。期限を消した時は、夜のまま
export const dawn = (N) => (N.at === 'home' ? 1 : N.limit ? Math.min(1, N.t / LONG) : 0);
// 保存した物を読む。形がちがう所は、はじめの値にもどす（開いていない世界には行かせない）
export function load(o, who) {
  const N = fresh(who); if (!o || o.v !== 1) return N; const nums = (a) => (Array.isArray(a) ? [...new Set(a.filter((n) => Number.isInteger(n) && n >= 0 && n < LIGHTS))] : []);
  for (const k in N.lit) N.lit[k] = nums(o.lit && o.lit[k]); unlock(N); for (const k in N.lit) if (!N.open.includes(k)) N.lit[k] = [];
  if (o.night > 0) N.night = Math.floor(o.night); if (o.t > 0 && o.t < LONG) N.t = o.t; N.limit = o.limit !== false; if (N.open.includes(o.at)) N.at = o.at; N.met = !!o.met; N.seen = !!o.seen; N.end = !!o.end && N.open.includes('home'); N.found = Array.isArray(o.found) ? [...new Set(o.found.filter((n) => Number.isInteger(n) && n >= 0 && n < 6))] : []; if (N.at === 'real' && (count(N) || N.night > 1)) N.at = 'tria'; return N;
}
