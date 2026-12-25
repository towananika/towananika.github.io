// カピマの主役の服「並んで走る2本の線」。1着＝1つの関数（closet.mjs と同じ決まり）
import { clamp, mix, ss, core } from './field.mjs';
import { Garment, surf, torso, bodySeam, bodyUV, chain, B } from './make.mjs';
import { KIT } from './closet.mjs';
import { hemPipe } from './resort.mjs';
const { neckCut, flat, topF, trousers } = KIT, abs = Math.abs;

export const KAPIMA = {
  // ひざ下までの、そでのない長い上着。前は開けて着る。腰から下は、走ると後ろへ流れる
  gilet() {
    const G = new Garment('gilet'), hem = 0.36, xa = (y) => 0.121 + 0.074 * ss(1.225, 1.13, y) ** 1.3, gap = (y) => 0.03 + 0.062 * ss(1.24, 0.8, y) + 0.03 * ss(0.8, 0.34, y) + 0.018 * ss(1.24, 1.31, y) + 0.045 * ss(1.24, 1.06, y) * ss(0.85, 0.98, y), o = { hem, neck: { x: 0.074, f: 0.03, b: 1.308 }, e: 0.021, he: 0.05, fall: 0.03, shape: (y, a, r) => { if (y > 1.02) return r; const d = 1.02 - y, b = core(0.99, a) + 0.046; return Math.max(mix(r, b, ss(0, 0.05, d)), mix(b, core(0.86, a) + 0.042, ss(0, 0.24, d)), b + d * 0.16) + ss(0.05, 0.3, d) * (0.011 * Math.sin(a * 7 + 0.5) + 0.005 * Math.sin(a * 12)); } }, f = topF(o);
    const ex = (x, y) => (y > 0.98 ? [0, 0, 0] : [ss(0.98, 0.7, y), ss(1.0, hem, y), 0]), wt = (x, y, z) => (y < 0.93 ? { [B.hips]: 1 } : y < 1.12 ? chain(y) : torso(x, y, z));
    const m = surf(f, [[-0.4, hem - 0.03, -0.36], [0.4, 1.375, 0.36]], { cuts: [(x, y) => hem - y, neckCut(o.neck), (x, y) => (y > 1.11 ? abs(x) - xa(y) : -1), (x, y, z) => (z > -0.02 && y < 1.36 ? gap(y) - abs(x) : -1)], h: 0.0074, err: 0.0011, keep: (x, y) => y > 1.1, wt, tall: 0.07 });
    G.sheet = 2.46; G.panel('front', 1.18, 1.1, 0.3).panel('back', 1.18, 1.1, 0.3).panel('trim', 0.02, 0.02); G.add(m, bodyUV(f.w), wt, { seams: [bodySeam], rim: 0.0026, deep: 0.005, ex }); for (const p of hemPipe(m, () => true, 0.0022, 0.014)) G.add(p, flat('trim', 0, 0.01), wt, { rim: 0, ex, w: 'g' }); G.hide = {}; return G; },
  // まっすぐ下りる、くるぶしまでのズボン
  straight() { const T = [[0.92, 0.072], [0.8, 0.0775], [0.7, 0.0765], [0.6, 0.072], [0.5, 0.0675], [0.3, 0.0655], [0.1, 0.064]], at = (y) => { let k = 0; while (k < T.length - 2 && y < T[k + 1][0]) k++; const p = T[k], q = T[k + 1]; return mix(q[1], p[1], clamp((y - q[0]) / (p[0] - q[0]), 0, 1)); }, G = trousers('straight', { hem: 0.1, waist: 1.03, hip: -0.004, err: 0.0006, r: (y, a) => at(y) + 0.003 * Math.max(0, Math.cos(a)) ** 6 * ss(0.8, 0.6, y), cx: (y) => 0.01 * ss(0.5, 0.1, y) }); G.hide = { body: 1, leg: 0.16 }; return G; },
};
