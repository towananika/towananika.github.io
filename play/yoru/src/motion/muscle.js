// 走る時の筋肉：どの筋肉が、いつ、どれだけ力を出すか（0〜1）。画面なし・node でも動く
//   m = create() → 毎フレーム step(m, r（stride.js の走り）, dt, { acc, slope }) → m.act.L[番号]・m.act.R[番号]
// 時の区切りは、足が着いた時を0、次に着く時を1とした1周。着いている間（0〜sd）と、浮いている間（sd〜1）を、実測の区切り（離れるのは37%）に合わせてのばす
// 数字のもと：10の筋肉の筋電図、毎秒2.9m（Chumanov ほか 2012 の表。着地0〜15%・30〜50%・70〜80%・80〜90%・90〜100%）。その間をなめらかにつなぐ
//   速いほど強い、とくに着く前と受け止める時（Kyröläinen ほか 2005）。ブレーキは前もも、前へ進む力はふくらはぎが中心（Hamner ほか 2013）。腸腰筋は35〜60%（Physiopedia）
//   うでと背中・わき腹は実測の表が見つからず、うでのふりの向きと速さから計算した目安（仮）
(function (root) {
  'use strict';
  const node = typeof module !== 'undefined' && module.exports, C = node ? require('./core.js') : root.TriCore, { clamp, cyc, loop, ss } = C;
  const NAMES = ['しり', '前もも', 'もも裏', 'ふくらはぎ', 'すね', '腰の前', '肩の前', '肩の後ろ', '力こぶ', '腕の裏', '背中', 'わき腹'], N = NAMES.length, OFF = 0.37;
  // [1周の中の時, 強さ（その人の1周の平均＝1）]
  const EMG = {
    glut: [[0.03, 1.8], [0.08, 2.0], [0.16, 1.5], [0.27, 0.5], [0.40, 0.25], [0.62, 0.3], [0.75, 0.55], [0.85, 0.9], [0.95, 1.7]],
    quad: [[0.02, 2.2], [0.08, 3.1], [0.16, 2.7], [0.25, 1.0], [0.34, 0.35], [0.44, 0.4], [0.60, 0.3], [0.75, 0.3], [0.85, 0.65], [0.95, 1.3]],
    ham: [[0.03, 1.2], [0.10, 0.95], [0.20, 0.8], [0.33, 0.45], [0.45, 0.3], [0.60, 0.5], [0.75, 1.05], [0.85, 2.2], [0.95, 1.65]],
    calf: [[0.02, 1.4], [0.08, 2.0], [0.17, 2.9], [0.25, 2.3], [0.33, 0.8], [0.42, 0.25], [0.65, 0.2], [0.85, 0.5], [0.95, 1.0]],
    shin: [[0.02, 1.2], [0.08, 0.9], [0.18, 0.45], [0.30, 0.5], [0.40, 0.85], [0.55, 1.1], [0.72, 1.2], [0.85, 1.5], [0.95, 1.0]],
    psoas: [[0.05, 0.2], [0.20, 0.35], [0.33, 1.2], [0.45, 2.3], [0.55, 1.6], [0.66, 0.6], [0.85, 0.25]],
  }, TOP = 3.2;
  const phase = (p, sd) => (p < sd ? p / sd * OFF : OFF + (p - sd) / (1 - sd) * (1 - OFF)); // その速さでの時 → 表の時
  const at = (k, p, sd) => loop(EMG[k], phase(cyc(p), sd))[0] / TOP;
  const create = () => ({ act: { L: new Float32Array(N), R: new Float32Array(N) }, a0: { L: 0, R: 0 } });
  function step(m, r, dt, o) {
    o = o || {}; const v = r.v * (r.size || 1), on = r.on && v > 0.5 ? ss((v - 0.5) / 1.8) : 0, up = clamp(0.62 + 0.13 * v, 0.6, 1.5) * 0.92, acc = clamp((o.acc || 0) / 4, -1, 1), sl = o.slope || 0;
    for (const [s, off] of [['R', 0], ['L', 0.5]]) {
      const p = cyc(r.ph + off), sd = r.sd || 0.3, hit = p > 0.8 || p < 0.2 ? up : 0.55 + 0.45 * up, A = m.act[s], g = (k) => at(k, p, sd) * hit, w = Math.cos(C.TAU * (p - 0.29)), dw = -Math.sin(C.TAU * (p - 0.29)), st = p < sd ? Math.sin(Math.PI * p / sd) : 0;
      // うで：反対の足といっしょに前へ。前へふり出す始めと、後ろへ引く始めに力が入る
      const want = [g('glut') * (1 + 0.4 * Math.max(0, acc) + 2.5 * Math.max(0, sl)), g('quad') * (1 + 0.35 * Math.max(0, -acc) + 1.5 * Math.abs(sl)), g('ham') * (1 + 0.3 * Math.max(0, acc)), g('calf') * (1 + 0.35 * Math.max(0, acc) + 1.8 * Math.max(0, sl)), g('shin'), g('psoas') * (1 + 0.3 * Math.max(0, acc)),
        0.12 + 0.38 * up * Math.max(0, dw - 0.3 * w), 0.12 + 0.45 * up * Math.max(0, -dw + 0.3 * w), 0.28 + 0.18 * up * Math.max(0, w), 0.10 + 0.25 * up * Math.max(0, -dw), 0.18 + 0.40 * up * st, 0.15 + 0.35 * up * Math.max(0, Math.sin(C.TAU * p))];
      for (let i = 0; i < N; i++) { const q = clamp(want[i], 0, 1) * on + 0.04 * (1 - on); A[i] += (q - A[i]) * (1 - Math.exp(-dt / (q > A[i] ? 0.02 : 0.045))); } // 力は、入る時が速く、ぬける時がおそい
    }
    return m;
  }
  const rest = (m, dt) => { for (const s of ['L', 'R']) for (let i = 0; i < N; i++) m.act[s][i] += (0.04 - m.act[s][i]) * (1 - Math.exp(-dt / 0.15)); };

  // 体の点が、どの筋肉の上にあるか。[番号, 濃さ 0〜1]。x,y,z＝まっすぐ立って腕を横に開いた形での場所（m）、nz＝面の前（＋）・後ろ（−）、b＝いちばん効く骨の名前
  const bump = (t, c, w) => { const k = clamp(1 - Math.abs(t - c) / w, 0, 1); return k * k * (3 - 2 * k); };
  function where(x, y, z, nz, ny, b) {
    const ax = Math.abs(x), F = ss(nz * 1.1 + 0.4), B = ss(-nz * 1.1 + 0.4);
    if (/UpperLeg$/.test(b) && y < 0.80) { const t = (0.868 - y) / 0.353, k = bump(t, 0.55, 0.52); return F > B ? [1, k * F] : [2, k * B]; }
    if (/LowerLeg$/.test(b)) { const t = (0.515 - y) / 0.415; return B > F * 0.9 ? [3, bump(t, 0.30, 0.42) * B] : [4, bump(t, 0.36, 0.40) * F]; }
    if (/^hips$|UpperLeg$/.test(b)) return nz < 0 ? [0, bump(y, 0.865, 0.11) * B] : [5, bump(y, 0.86, 0.09) * F * (ax > 0.03 ? 1 : 0.3)];
    if (/UpperArm$/.test(b)) { const t = (ax - 0.109) / 0.22; return t < 0.32 ? [nz > 0 ? 6 : 7, bump(t, 0.1, 0.34)] : ny > -0.1 && nz > -0.3 ? [8, bump(t, 0.62, 0.38)] : [9, bump(t, 0.58, 0.42)]; }
    if (/Shoulder$/.test(b)) return [nz > 0 ? 6 : 7, 0.45];
    if (/^(spine|chest|upperChest)$/.test(b)) return nz < -0.25 ? [10, bump(y, 1.12, 0.20) * B * (ax < 0.11 ? 1 : 0.5)] : ax > 0.055 ? [11, bump(y, 1.05, 0.12)] : [11, 0.35 * bump(y, 1.03, 0.10)];
    return [0, 0];
  }
  root.TriMuscle = { NAMES, N, EMG, at, create, step, rest, where };
  if (node) module.exports = root.TriMuscle;
})(typeof window !== 'undefined' ? window : globalThis);
