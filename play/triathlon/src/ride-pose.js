// 乗り物に乗る姿勢。骨の向き q（motion/core.js と同じ形）を返す。C＝TriCore、画面なし
// ride＝ride.js の b.ride。hero.js では place(...) の体を fit(Q, at, o, ride.hands) へわたす
'use strict';
import { KINDS } from './ride.js';
const K = KINDS.scooter, hy = K.half[1], RAD = Math.PI / 180, dir = (a) => [0, Math.cos(a * RAD), Math.sin(a * RAD)];
// スクーター：腰はシート、足の裏は床板、少し前へ。進む力で体が前後に少しゆれる（acc）、曲がる時は頭を起こす
export function sit(C, size, s) {
  const { L } = C, z = 1 / size, pel = [K.seat[0] * z, (K.seat[1] + hy) * z, K.seat[2] * z], fast = C.clamp((s.v || 0) / 8, 0, 1), q = { w: -1, hy: 0, amp: 1, roll: 0, pdrop: 0, pt: 0, tw: 0, gL: 0, gR: 0, br: 0.2, sp: dir(9 + 4 * fast), ch: dir(16 + 5 * fast), hd: dir(3 + 2 * fast) };
  for (const [n, k] of [['L', 1], ['R', -1]]) {
    const ankle = [k * 0.115 * z - pel[0], (0.305 * z + L.ank) - pel[1], 0.12 * z - pel[2]], [t, sh] = C.reach(C.hip(q, k), ankle, L.thigh, L.shin, [k * 0.1, 1, 0.9]), foot = C.norm([k * 0.12, 0.02, 1]); q['t' + n] = t; q['s' + n] = sh; q['d' + n] = q['e' + n] = foot; q['p' + n] = 0; q['y' + n] = k * 0.12;
    const hand = [k * K.hands[0] * z - pel[0], (K.hands[1] + hy) * z - pel[1], K.hands[2] * z - pel[2]]; [q['a' + n], q['f' + n]] = C.arm(q, k, hand, [k * 0.7, -1, -0.2]);
  }
  q.lo = -pel[1]; return C.place(q, C.frame({ size: 1, off: pel, bank: s.bank || 0, slope: Math.tan(C.clamp(s.tilt || 0, -1, 1)), yaw: s.yaw, at: [0, 0, 0] }));
}
