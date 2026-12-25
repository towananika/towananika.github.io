// 夜の決まりの確かめ：node test/night.mjs
import * as N from '../src/night.js';
let bad = 0; const ok = (v, n) => { console.log(v ? 'OK' : 'NG', n); if (!v) bad++; };
{ const s = N.fresh('nagi'); ok(!N.go(s, 'tria') && N.gate(s) === null && !N.light(s, 3), '灯がそろう前は、次の世界へ行けない'); for (const n of [0, 0, 1, 2]) N.light(s, n); ok(s.lit.real.length === 3 && N.go(s, 'tria') && N.go(s, 'real') && !N.go(s, 'athlon'), '灯が3つで次が開き、開いた世界は行き来できる');
  ok(N.gate(s) === 'tria', '門で次の世界へ'); for (const k of ['tria', 'athlon']) { for (const n of [0, 1, 2]) N.light(s, n); ok(N.gate(s) === N.after(k), k + ' の次へ'); } ok(!N.tick(s, 1e6) && N.gate(s) === 'end' && s.end && !N.go(s, 'real'), '朝の現実では時間が進まず、戸で終わる'); }
{ const s = N.fresh('ren'); for (const n of [0, 1, 2]) N.light(s, n); N.gate(s); N.light(s, 1); let t = 0; while (!N.tick(s, 1)) t++; ok(Math.abs(t - N.LONG) < 2 && N.clock(s) === '5:00', `${N.LONG / 60}分で朝の5時`); N.next(s); ok(s.night === 2 && s.t === 0 && s.at === 'real' && s.lit.tria.length === 1 && s.open.includes('tria'), '朝になっても、灯と開いた世界は残る');
  s.limit = false; ok(!N.tick(s, 1e5), '期限を消すと、朝は来ない'); s.t = 0; ok(N.clock(s) === '22:00', '夜は22時から'); }
{ const s = N.fresh('kaya'); for (const n of [0, 1, 2]) N.light(s, n); N.gate(s); s.t = 80; s.seen.push('a'); ok(JSON.stringify(N.load(JSON.parse(JSON.stringify(s)))) === JSON.stringify(s), '保存して読むと、同じ'); for (const o of [null, 3, {}, { v: 1, lit: { athlon: [0, 1, 2] }, at: 'home', end: true, t: -4, night: 'x' }, { v: 1, lit: { real: [0, 0, 9, 'a'] }, at: 'tria' }]) { const l = N.load(o, 'nagi'); ok(l.at === 'real' && !l.end && l.lit.athlon.length === 0 && l.t === 0 && l.night === 1, 'こわれた記録でも、始められる'); } }
if (bad) process.exitCode = 1; console.log(bad ? `NG ${bad}件` : '夜の決まりは全部OK');
