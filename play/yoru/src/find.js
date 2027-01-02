// 灯の見つけ方。人の悩みごとにちがう。画面なし・node でも動く（test/night.mjs）
// l.awake＝目がさめた（さわるとともる）、l.wake＝見た目の 0〜1、l.min＝いちばん近づいた距離、l.far＝目がさめてから、いちばん離れた距離
'use strict';
export const NEAR = { run: 13, bike: 20, swim: 13 }, PASS = { run: 7, bike: 10, swim: 7 }, BACK = { run: 3.5, bike: 6, swim: 3.5 };
export const away = (l, b) => (l.float ? Math.hypot(l.x - b.x, l.y - b.y, l.z - b.z) : Math.hypot(l.x - b.x, l.z - b.z, Math.max(0, Math.abs(l.y - b.y) - 2)));
const gone = (l, b, d) => { const m = b.mode; if (d < NEAR[m]) l.min = Math.min(l.min, d); else if (l.min >= PASS[m]) l.min = 1e9; return l.min < PASS[m] && d > l.min + BACK[m]; }; // 通りすぎて、少し離れた
const still = (b) => !b.air && Math.abs(b.v || 0) < 0.6, facing = (l, b) => { const a = Math.atan2(l.x - b.x, l.z - b.z) - b.yaw; return Math.cos(a) > 0.5; };
// 返り true＝灯の目がさめる。l.hold＝その形でいる時間（秒）
// ネセマ（nagi）：その場では気づけない。通りすぎて少し離れると、うしろで色がつく
// ビモナ（ren）：急いでいると、光は見えてもさわれない。近くで立ち止まると、色がつく
// カピマ（kaya）：先へ行きすぎる。通りすぎてから、ふり返って待つと、光が追いついて、ひとりでにともる
export const HOLD = { ren: 0.9, kaya: 0.7 }, CATCH = 2.6; // CATCH＝カピマに光が追いつくまで（秒）
export const HOW = {
  nagi: (l, b, d) => gone(l, b, d),
  ren: (l, b, d, dt) => { l.hold = d < PASS[b.mode] && still(b) ? l.hold + dt : 0; return l.hold > HOLD.ren; },
  kaya: (l, b, d, dt) => { l.hold = gone(l, b, d) && d < NEAR[b.mode] * 2 && still(b) && facing(l, b) ? l.hold + dt : 0; return l.hold > HOLD.kaya; }
};
const LATER = new Set(['ren', 'kaya']); // 近づいた時に光に気づき、あとから目がさめる人
export function sleep(w, lit) { w.lights.forEach((l, n) => { l.awake = lit.includes(n); l.wake = l.awake ? 1 : 0; l.min = 1e9; l.far = 0; l.back = false; l.seen = l.awake; l.hold = 0; if (l.high) { l.awake = l.back = l.seen = true; l.wake = 1; } }); }
// 世界を夜の形にする：灯はトライアだけ。現実は駅の前だけ使う（相手が立つ所）。w.meet＝{ x, y, z, yaw }
export function prepare(G, S, N, k) {
  const w = G.w; if (N.lit[k]) S.lit = N.lit[k]; else { const m = w.meet || { x: 146, z: 206, yaw: Math.PI }; w.lights = []; S.free = true; w.gate = { x: m.x, y: m.y == null ? w.P.at(m.x, m.z) : m.y, z: m.z, yaw: m.yaw, r: 2.4, hide: true }; } sleep(w, S.lit);
}
// 返り＝{ wake, recall, catch }：今、光に気づいた灯、思い出した灯、ひとりでに追いついた灯の番号（なければ -1）
export function find(who, G, S, dt) {
  const got = { wake: -1, recall: -1, catch: -1 }, late = LATER.has(who), b = G.b; G.w.lights.forEach((l, n) => {
    const lit = S.lit.includes(n), d = away(l, b); if (late && !l.seen && !lit && d < NEAR[b.mode]) { l.seen = true; got.wake = n; }
    if (!l.awake && (lit || HOW[who](l, b, d, dt))) { l.awake = true; l.hold = 0; if (!lit) { got[late ? 'recall' : 'wake'] = n; l.back = late; } }
    else if (l.awake && !lit) { if (!l.back) { l.far = Math.max(l.far, d); if (d < l.far - 2) { l.back = true; got.recall = n; } } if (who === 'kaya' && !l.high && (l.hold += dt) > CATCH) { l.hold = -1e9; got.catch = n; } }
    l.wake += ((l.awake ? 1 : l.seen ? 0.35 : 0) - l.wake) * Math.min(1, dt * 2.2); }); return got;
}
