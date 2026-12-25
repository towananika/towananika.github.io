// 動きの部品の、共通の計算。画面なし・node でも動く。
// 骨の長さと姿勢の形（q）は、光の駅伝と同じ（../../../light/run/joints.js）。だから、9人の体がそのまま使える
// place：joints() が出した体を、傾け（泳ぐ・坂・曲がる）てから、世界の中の場所へ置く
(function (root) {
  'use strict';
  const D = Math.PI / 180, TAU = Math.PI * 2, node = typeof module !== 'undefined' && module.exports, LJ = node ? require('../../../light/run/joints.js') : root.LightJoints;
  // 骨の長さは、画面に出る体（frame.bin の10人は、どれも同じ骨で、大きさだけがちがう）に合わせる。走りの表（joints.js の L）は腕が約4cm長く、そのまま使うと手がハンドルからはなれる
  const L = Object.assign({}, LJ.L, { thigh: 0.353, shin: 0.415, ank: 0.101, hip: 0.077, up: 0.24, sh: 0.115, ua: 0.22, fa: 0.215 });
  // joints.js の式をそのまま使い、計算のあいだだけ長さを差しかえる
  function joints(fr, pos) { const old = Object.assign({}, LJ.L); Object.assign(LJ.L, L); try { return LJ.joints(fr, pos); } finally { Object.assign(LJ.L, old); } }
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); }, cyc = (p) => ((p % 1) + 1) % 1, ease = (dt, t) => 1 - Math.exp(-dt / t);
  // なめらかな追いかけ：動きだしも止まりぎわも、速さがとばない（ease だけだと、動きだしで体ががくっとする）。t＝だいたいの時間
  function soft(r, k, to, t, dt) { const w = 2 / t, x = w * dt, e = 1 / (1 + x + 0.48 * x * x + 0.235 * x * x * x), n = '~' + k, d = r[k] - to, q = ((r[n] || 0) + w * d) * dt; r[n] = ((r[n] || 0) - w * q) * e; r[k] = to + (d + q) * e; }
  const add = (a, b, k) => a.map((v, i) => v + b[i] * (k == null ? 1 : k)), sub = (a, b) => a.map((v, i) => v - b[i]), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], len = (a) => Math.hypot(a[0], a[1], a[2]), norm = (a) => { const n = len(a) || 1; return a.map((v) => v / n); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], lerp = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);

  // 1周でもとにもどる、なめらかな曲線。K＝[時（0〜1）, 数, 数, …] を時の順にならべたもの。全部の点を通り、点のあいだで行きすぎない
  function loop(K, p) {
    p = cyc(p); const n = K.length; let i = n - 1; for (let j = 0; j < n; j++) if (K[j][0] <= p) i = j; if (p < K[0][0]) i = n - 1;
    const at = (j) => { const w = Math.floor(j / n), k = K[((j % n) + n) % n]; return [k, k[0] + w]; }, [b, tb] = at(i), [c, tc] = at(i + 1), [a, ta] = at(i - 1), [d, td] = at(i + 2), q = p < tb ? p + 1 : p, h = tc - tb, u = (q - tb) / h, u2 = u * u, u3 = u2 * u, out = [];
    for (let m = 1; m < b.length; m++) {
      const s0 = (b[m] - a[m]) / (tb - ta), s1 = (c[m] - b[m]) / h, s2 = (d[m] - c[m]) / (td - tc), sl = (x, y, hx, hy) => (x * y <= 0 ? 0 : (hx + hy) * 3 / ((2 * hy + hx) / x + (hy + 2 * hx) / y)), m0 = sl(s0, s1, tb - ta, h) * h, m1 = sl(s1, s2, h, td - tc) * h;
      out.push((2 * u3 - 3 * u2 + 1) * b[m] + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * c[m] + (u3 - u2) * m1);
    }
    return out;
  }
  // 2本の骨（長さ A・B）で、from から to へとどかせる。pole＝関節（ひじ・ひざ）を向ける方向。返すのは、2本の骨の向き
  function reach(from, to, A, B, pole) {
    const v = sub(to, from), u = norm(v), l = clamp(len(v), Math.abs(A - B) + 0.02, (A + B) * 0.9995), c = (A * A + l * l - B * B) / (2 * A * l), s = Math.sqrt(Math.max(0, 1 - c * c)), n = norm(sub(pole, u.map((x) => x * dot(pole, u)))), a = add(u.map((x) => x * c), n, s), mid = a.map((x) => x * A), end = u.map((x) => x * l);
    return [a, norm(sub(end, mid))];
  }
  const side = (u, a, dr) => { const x = [Math.cos(a), dr || 0, -Math.sin(a)]; return norm(sub(x, u.map((v) => v * dot(u, x)))); };
  // joints.js と同じ式で、肩と股の場所を先に出す（手と足の行き先を決めるため）。腰＝原点
  function shoulder(q, k, a) { const up = norm(q.sp), cu = norm(q.ch), cl = side(cu, q.tw || 0, -(q.pdrop || 0) * 0.5), cf = cross(cl, cu), lift = Math.max(0, a[1] + 0.25); return add(add(add(add(up.map((v) => v * L.lo), cu, L.up), cl, (L.sh - lift * 0.022) * k), cu, -0.034 + lift * 0.05 + (q.br || 0) * 0.02), cf, q[k > 0 ? 'gL' : 'gR'] || 0); }
  function hip(q, k) { const pl = norm([Math.cos(q.pt || 0), q.pdrop || 0, -Math.sin(q.pt || 0)]); return add(pl.map((v) => v * L.hip * k), norm(q.sp), -0.03); }
  // 手首を to へ。肩は腕の向きで少し動くので、3回くり返して合わせる
  function arm(q, k, to, pole) { let a = norm(sub(to, [k * 0.15, 0.35, 0])), f = a; for (let i = 0; i < 4; i++) [a, f] = reach(shoulder(q, k, a), to, L.ua, L.fa, pole); return [a, f]; }

  // 2つの q のあいだ
  function blend(a, b, k) { if (k <= 0) return a; if (k >= 1) return b; const o = Object.assign({}, a); for (const n in b) { const u = a[n], v = b[n]; o[n] = Array.isArray(v) ? (Array.isArray(u) ? norm(lerp(u, v, k)) : v) : typeof v === 'number' ? mix(typeof u === 'number' ? u : v, v, k) : v; } return o; }

  const VEC = /^(so|fw|tw|fd)[LR]$|^(up|left|cu|cl|cf|pf|hu|hf|bodyL)$/, PT = /^(pel|wai|che|nec|hea|ground)$|^(sh|el|wr|ha|hi|kn|an|he|ba|to|b0|b1|b2)[LR]$/;
  // 動かし方 m（向きと場所）を作る。順は、体の大きさ → 前後の傾き tip（地面の点のまわり）→ 横の傾き bank → 坂 slope → 向き yaw → 場所 at
  function frame(o) {
    const s = o.size || 1, off = o.off || [0, 0, 0], tip = o.tip || 0, bk = o.bank || 0, sl = Math.atan(o.slope || 0), y = o.yaw || 0, at = o.at || [0, 0, 0], ct = Math.cos(tip), st = Math.sin(tip), cb = Math.cos(bk), sb = Math.sin(bk), cs = Math.cos(sl), ns = Math.sin(sl), cy = Math.cos(y), sy = Math.sin(y);
    const dir = (v) => { let [a, b, c] = v; [b, c] = [b * ct - c * st, b * st + c * ct]; [a, b] = [a * cb + b * sb, b * cb - a * sb]; [b, c] = [b * cs + c * ns, c * cs - b * ns]; return [a * cy + c * sy, b, c * cy - a * sy]; };
    return { dir, pt: (v) => add(dir([(v[0] + off[0]) * s, (v[1] + off[1]) * s, (v[2] + off[2]) * s]), at) };
  }
  function place(q, m) { const J = joints({ q, yaw: 0, lo: 0, bank: 0 }, [0, 0, 0]), O = {}; for (const n in J) O[n] = PT.test(n) ? m.pt(J[n]) : VEC.test(n) ? m.dir(J[n]) : J[n]; return O; }

  root.TriCore = { D, TAU, L, clamp, mix, ss, cyc, ease, soft, add, sub, dot, len, norm, cross, lerp, loop, reach, arm, hip, shoulder, blend, frame, place, joints };
  if (node) module.exports = root.TriCore;
})(typeof window !== 'undefined' ? window : globalThis);
