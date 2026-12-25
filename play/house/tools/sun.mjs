// 日ざしを1年ぶん計算する（ブラウザなし）。使い方：node play/house/tools/sun.mjs [間取り…]
import { PLANS } from '../src/plans.js'; import { sunPos, riseSet, beam, diffuse, SHINE } from '../src/sun.js'; import { lit, patch, up, heat, sky } from '../src/rays.js';
const keys = process.argv[2] ? process.argv[2].split(',') : ['d', 'a', 'c'], r = (v, k = 1) => +v.toFixed(k), T = h => h == null ? '-' : `${Math.floor(h)}:${String(Math.round(h % 1 * 60)).padStart(2, '0')}`;
export function day(P, rects, m, { turn = 0, hill, step = .2 } = {}) { let sum = 0, hrs = 0, first = null, last = null, mx = 0; for (let h = 5; h < 20; h += .25) { const s = sunPos(h, m, turn); if (!up(s, hill)) continue; const a = patch(P, rects, s.d, step); sum += a / 4; if (a > .12) { hrs += .25; first ??= h; last = h; } mx = Math.max(mx, a); } return { sum, hrs, first, last, mx }; }
const A = r => r.reduce((s, q) => s + (q[2] - q[0]) * (q[3] - q[1]), 0);
if (process.argv[1].endsWith('sun.mjs')) {
  console.log('日の出・入り・南中', [12, 3, 6, 9].map(m => [m, ...riseSet(m).map(T)].join(' ')).join(' / '));
  for (const k of keys) { const P = PLANS[k], R = P.area, o = []; console.log(`\n== ${k} ${P.name} ${P.size[0]}㎡`);
    for (const [n, q] of Object.entries(R)) { const D = [12, 3, 6, 8, 9].map(m => { const d = day(P, q, m); return `${m}月 ${r(d.sum)}㎡h ${r(d.hrs)}h ${T(d.first)}〜 最大${r(d.mx)}`; }); console.log(n, r(A(q)) + '㎡', D.join(' | ')); }
    console.log('冬至 寝室の朝日 平ら/谷', T(day(P, R.bed, 12).first), T(day(P, R.bed, 12, { hill: 'valley' }).first), '主役', T(day(P, R.main, 12).first), T(day(P, R.main, 12, { hill: 'valley' }).first), 'valley 主役sum', r(day(P, R.main, 12, { hill: 'valley' }).sum));
    console.log('向き 主役12月', [-30, -15, 0, 15, 30].map(t => `${t}:${r(day(P, R.main, 12, { turn: t }).sum)}/${T(day(P, R.bed, 12, { turn: t }).first)}/夏熱${r(heat(P, 8, { turn: t }))}`).join(' '));
    console.log('窓の熱 kWh/日', [12, 1, 2, 7, 8, 9].map(m => `${m}月${r(heat(P, m))}`).join(' ')); 
    let g = 0, e = 0, N = 0; const [sx, sn] = P.screen, [ex, en] = P.seat, f = [sx - ex, sn - en], fl = Math.hypot(...f); for (let m = 1; m <= 12; m++) for (let h = 6; h < 19; h += .25) { const s = sunPos(h, m); if (!up(s)) continue; N++; const dot = (s.d[0] * f[0] + s.d[1] * f[1]) / fl; if (dot < 0 && lit(P, sx - f[0] / fl * .06, sn - f[1] / fl * .06, 1.05, s.d)) g++; if (dot > .5 * Math.hypot(s.d[0], s.d[1]) && lit(P, ex, en, 1.2, s.d)) e++; } console.log('画面に日 h/日平均', r(g * .25 / 12, 2), '目に日', r(e * .25 / 12, 2));
    const df = sky(P, ex + f[0] / fl * .35, en + f[1] / fl * .35, .75), dc = sky(P, ...P.counter, .9), dw = sky(P, ...P.washer, .9); console.log('昼光率% 机', r(df * 100), '台所', r(dc * 100), '洗う', r(dw * 100), '12月 机の明るさlx 8/9/10/12/14/15/16時', [8, 9, 10, 12, 14, 15, 16].map(h => Math.round(df * diffuse(h, 12) * 120)).join(' '), ' 台所カウンターに日 12月h', r((() => { let c = 0; for (let h = 6; h < 19; h += .25) { const s = sunPos(h, 12); if (up(s) && lit(P, ...P.counter, .9, s.d)) c += .25; } return c; })())); }
}
