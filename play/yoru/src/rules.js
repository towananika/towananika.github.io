// 遊びの決まり。画面なし・node でも動く（rules.test.cjs）
// 現実を走る → トライアをこぐ → アスロンを泳ぐ → 朝の現実へ帰る。どの世界も、灯を1つともすと門が開き、のこり2つは寄り道。負けはない
'use strict';
export const ORDER = ['real', 'tria', 'athlon', 'home'];
export const WORLD = {
  real: { name: '現実', kana: 'げんじつ', move: '走る', say: '眠れない夜は、走る。', color: '#ff8a3d', lights: 3 },
  tria: { name: 'トライア', kana: 'TRIA', move: 'こぐ', say: '生きる世界。風の中に、灯がある。', color: '#5cc46a', lights: 3 },
  athlon: { name: 'アスロン', kana: 'ATHLON', move: '泳ぐ', say: '休む世界。力をぬいても、沈まない。', color: '#3d9bff', lights: 3 },
  home: { name: '現実', kana: 'あさ', move: '帰る', say: '朝が来た。', color: '#ffb84a', lights: 0 }
};
export const fresh = () => ({ i: 0, lit: [], times: {}, t: 0, done: false });
export const id = (S) => ORDER[S.i];
export const need = (S) => Math.min(1, WORLD[id(S)].lights); // 門を開けるのに要る灯の数
export const open = (S) => !!S.free || S.lit.length >= need(S);
export function tick(S, dt) { if (!S.done) S.t += dt; }
export function light(S, n) { if (S.done || S.lit.includes(n) || n < 0 || n >= WORLD[id(S)].lights) return false; S.lit.push(n); return true; }
// 門に入る：灯がそろっていなければ、進めない
export function pass(S) { if (S.done || !open(S)) return false; S.times[id(S)] = S.t; S.t = 0; S.lit = []; if (S.i === ORDER.length - 1) S.done = true; else S.i++; return true; }
export const total = (S) => ORDER.reduce((a, k) => a + (S.times[k] || 0), 0);
export const clock = (t) => { const s = Math.max(0, Math.round(t)); return `${Math.floor(s / 60)}分${String(s % 60).padStart(2, '0')}秒`; };
// 記録：世界ごとの、いちばん速かった時間。形がちがう記録は使わない
export function best(old, times) { const B = {}; for (const k of ORDER) { const a = old && typeof old[k] === 'number' && old[k] > 0 ? old[k] : null, b = times[k]; const v = a == null ? b : b == null ? a : Math.min(a, b); if (v != null) B[k] = v; } return B; }
// 途中から：着いたことのある世界は、題の画面から選んで始められる
export const from = (k) => Object.assign(fresh(), { i: Math.max(0, ORDER.indexOf(k)) });
