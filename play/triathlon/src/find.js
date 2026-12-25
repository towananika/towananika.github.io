// 灯の見つけ方。人の悩みごとにちがう。画面なし・node でも動く（test/night.mjs）
// l.awake＝目がさめた（さわるとともる）、l.wake＝見た目の 0〜1、l.min＝いちばん近づいた距離
'use strict';
export const NEAR = { run: 13, bike: 20, swim: 13 }, PASS = { run: 7, bike: 10, swim: 7 }, BACK = { run: 3.5, bike: 6, swim: 3.5 };
export const away = (l, b) => (l.float ? Math.hypot(l.x - b.x, l.y - b.y, l.z - b.z) : Math.hypot(l.x - b.x, l.z - b.z, Math.max(0, Math.abs(l.y - b.y) - 2)));
// ナギ：その場では気づけない。通りすぎて少し離れると、うしろで色がつく
export const HOW = {
  nagi: (l, b, d) => { const m = b.mode; if (d < NEAR[m]) l.min = Math.min(l.min, d); else if (l.min >= PASS[m]) l.min = 1e9; return l.min < PASS[m] && d > l.min + BACK[m]; }
};
export function sleep(w, lit) { w.lights.forEach((l, n) => { l.awake = lit.includes(n); l.wake = l.awake ? 1 : 0; l.min = 1e9; }); }
// 返り＝今、目がさめた灯の番号（なければ -1）
export function find(who, G, S, dt) {
  let got = -1; G.w.lights.forEach((l, n) => { if (!l.awake && (S.lit.includes(n) || HOW[who](l, G.b, away(l, G.b)))) { l.awake = true; if (!S.lit.includes(n)) got = n; } l.wake += ((l.awake ? 1 : 0) - l.wake) * Math.min(1, dt * 2.2); }); return got;
}
