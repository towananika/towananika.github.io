// まわり灯籠：9まいの切り絵の並びと、つながった道の形。絵を焼く時（play/tools/lamp/）と、画面（index.html）の両方で使う
// 横の場所 u は、1まい＝1（0〜9で1周）。縦は、紙の上から下へ 0〜1000
(function (root) {
  'use strict';
  const TAU = Math.PI * 2;
  // はめる順。色が、黄→緑→水色→青→むらさき→銀→桃→赤→だいだい→黄 と、1周でつながる
  const RING = ['sora', 'coco', 'sumi', 'yuna', 'mata', 'toki', 'kagami', 'biri', 'rina'], N = RING.length, PW = 720, PH = 1000;
  // 道の高さ。1周でぴったりもどるように、9で割り切れる波だけを足す
  const road = (u) => 468 + 26 * Math.sin(TAU * u / 9 * 2 + 0.6) + 15 * Math.sin(TAU * u / 9 * 5 + 2.1) + 7 * Math.sin(TAU * u / 9 * 11);
  // 灯のありか：はまっている紙の上だけを進む。次の紙がないと、手前のはしで待つ。have[i]＝i番の紙があるか
  // s = { u, lap, wait }。1周もどると lap がふえる
  function go(s, have, d) { let left = d; s.wait = false; if (!have[Math.floor(s.u) % N]) { s.wait = true; s.lost = true; return s; } s.lost = false; while (left > 1e-9) { const i = Math.floor(s.u + 1e-9), end = i + 1, room = end - 0.06 - s.u, nx = (i + 1) % N; if (have[nx]) { const m = Math.min(left, end - s.u); s.u += m; left -= m; if (s.u >= N - 1e-9) { s.u -= N; s.lap++; } if (m <= 0) break; } else { const m = Math.max(0, Math.min(left, room)); s.u += m; if (room <= left) s.wait = true; break; } } return s; }
  root.Lamp = { RING, N, PW, PH, road, go };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.Lamp;
})(typeof window !== 'undefined' ? window : globalThis);
