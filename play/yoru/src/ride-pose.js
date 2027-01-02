// 乗り物に乗る姿勢。骨の向き q（motion/core.js と同じ形）を返す。C＝TriCore、画面なし
// ride＝ride.js の b.ride。hero.js では place(...) の体を fit(Q, at, o, ride.hands) へわたす
'use strict';
import { KINDS } from './ride.js';
import { leap } from './poses.js';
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
// 浮き舟：床に立つ。右手は、かじの棒へ（hero.js の fit がとどかせる）。足の裏は床につけたまま、足を少し開いてひざをゆるめ、速さが上がる時は前へ、曲がる時は内がわへ腰をよせてつり合う。乗る時は、とび乗る
export function deck(C, size, s) {
  const { L } = C, r = s.ride, go = C.ss((s.go || 0) / 4), sway = Math.sin(r.t * 1.7) * 0.012, f = C.clamp(r.acc * 0.035, -0.12, 0.12), w = C.clamp(r.side * 0.03, -0.1, 0.1) + sway, dn = 0.03 + 0.012 * go + 0.006 * Math.sin(r.t * 2.3);
  const q = { w: -1, hy: 0, amp: 1, roll: 0, pdrop: 0, pt: -0.1 * go, tw: 0.05 * go, gL: 0, gR: 0, br: 0.2, sp: C.norm([w * 0.9 - (s.bank || 0) * 0.6, 1, f + 0.03 + 0.05 * go]), ch: C.norm([w * 0.6 - (s.bank || 0) * 0.8, 1, f * 0.7 + 0.02 + 0.04 * go]), hd: C.norm([sway - (s.bank || 0), 1, 0.05]) };
  const pel = [w * 0.8, L.ank + L.thigh + L.shin + 0.03 - dn, f * 0.8 + 0.01];
  for (const [n, k] of [['L', 1], ['R', -1]]) {
    const ankle = [k * (0.1 + 0.04 * go) - pel[0], L.ank - pel[1], (k > 0 ? 0.05 + 0.06 * go : -0.03 - 0.07 * go) - pel[2]], [t, sh] = C.reach(C.hip(q, k), ankle, L.thigh, L.shin, [k * 0.25, 0, 1]), foot = C.norm([k * 0.28, 0, 1]); q['t' + n] = t; q['s' + n] = sh; q['d' + n] = q['e' + n] = foot; q['p' + n] = 0; q['y' + n] = k * 0.28;
    const out = 0.2 + 0.2 * go + k * w * 1.5; q['a' + n] = C.norm([k * out, -1, -0.06 - f]); q['f' + n] = C.norm([k * (out * 0.7), -1, 0.22 + 0.2 * go - f]);
  }
  const up = Math.sin(Math.PI * C.clamp(r.t / 0.35, 0, 1)); q.lo = -pel[1]; return C.place(up > 0.01 ? C.blend(q, { ...leap(1.5, r.t), lo: q.lo }, up * 0.8) : q, C.frame({ size: 1, off: pel, bank: s.bank || 0, slope: Math.tan(C.clamp(s.tilt || 0, -1, 1)), yaw: s.yaw, at: [0, 0, 0] }));
}
