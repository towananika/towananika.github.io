// 灯の見つけ方。人の悩みごとにちがう。画面なし・node でも動く（test/night.mjs）
// l.awake＝目がさめた（さわるとともる）、l.wake＝見た目の 0〜1、l.min＝いちばん近づいた距離、l.far＝目がさめてから、いちばん離れた距離
'use strict';
export const NEAR = { run: 13, bike: 20, swim: 13 }, PASS = { run: 7, bike: 10, swim: 7 }, BACK = { run: 3.5, bike: 6, swim: 3.5 };
export const away = (l, b) => (l.float ? Math.hypot(l.x - b.x, l.y - b.y, l.z - b.z) : Math.hypot(l.x - b.x, l.z - b.z, Math.max(0, Math.abs(l.y - b.y) - 2)));
// ナギ：その場では気づけない。通りすぎて少し離れると、うしろで色がつく
export const HOW = {
  nagi: (l, b, d) => { const m = b.mode; if (d < NEAR[m]) l.min = Math.min(l.min, d); else if (l.min >= PASS[m]) l.min = 1e9; return l.min < PASS[m] && d > l.min + BACK[m]; }
};
export function sleep(w, lit) { w.lights.forEach((l, n) => { l.awake = lit.includes(n); l.wake = l.awake ? 1 : 0; l.min = 1e9; l.far = 0; l.back = false; }); }
// 世界を夜の形にする：灯はトライアだけ。現実は駅の前だけ使う（相手が立つ所）。w.meet＝{ x, y, z, yaw }
export function prepare(G, S, N, k) {
  const w = G.w; if (N.lit[k]) S.lit = N.lit[k]; else { const m = w.meet || { x: 146, z: 206, yaw: Math.PI }; w.lights = []; S.free = true; w.gate = { x: m.x, y: m.y == null ? w.P.at(m.x, m.z) : m.y, z: m.z, yaw: m.yaw, r: 2.4, hide: true }; } sleep(w, S.lit);
}
// 返り＝{ wake, recall }：今、目がさめた灯、もどってきた灯の番号（なければ -1）
export function find(who, G, S, dt) {
  const got = { wake: -1, recall: -1 }; G.w.lights.forEach((l, n) => { if (!l.awake && (S.lit.includes(n) || HOW[who](l, G.b, away(l, G.b)))) { l.awake = true; if (!S.lit.includes(n)) got.wake = n; } else if (l.awake && !l.back && !S.lit.includes(n)) { const d = away(l, G.b); l.far = Math.max(l.far, d); if (d < l.far - 2) { l.back = true; got.recall = n; } } l.wake += ((l.awake ? 1 : 0) - l.wake) * Math.min(1, dt * 2.2); }); return got;
}
