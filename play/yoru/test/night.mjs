// 夜の決まり・灯の見つけ方・台本の確かめ：node test/night.mjs
// 通して遊ぶ：ナギの見つけ方で、決まった灯をまわって朝の駅へ着くまで（画面なし、自動プレイ）
import * as N from '../src/night.js';
import * as Y from '../src/story.js';
import { prepare, find, away } from '../src/find.js';
import { echo } from '../src/echo.js';
import { enter, step, kindle } from '../src/sim.js';
import { plan, pilot } from '../src/auto.js';
import { from } from '../src/rules.js';
import RA from '../vendor/rapier.js';
let bad = 0; const ok = (v, n) => { console.log(v ? 'OK' : 'NG', n); if (!v) bad++; };
const lamp = (s, n) => { s.lit.tria.push(n); return N.unlock(s); }, IDS = ['rina', 'coco', 'sora', 'yuna', 'toki', 'mata', 'kagami', 'biri', 'sumi', 'nagi', 'ren', 'kaya'];
{ const s = N.fresh('nagi'); ok(s.at === 'real' && !N.tick(s, 1e6) && !N.go(s, 'home') && !N.go(s, 'athlon') && N.go(s, 'tria') && !N.go(s, 'real'), '眠ると夢の町へ。灯がともるまで、朝の駅へは行けない'); ok(lamp(s, 1) && !lamp(s, 0), 'トライアの灯が1つともると朝の駅が開き、2つめでは何も開かない'); ok(N.after('real') === 'tria' && N.after('tria') === 'home', '門の順番'); ok(N.go(s, 'home') && N.dawn(s) === 1 && !N.tick(s, 1e6), '朝の駅では、時間が進まない'); N.finish(s); ok(!N.go(s, 'tria'), '終わったあとは動かない'); N.next(s); ok(s.night === 2 && s.at === 'tria' && !s.end && N.count(s) === 2, '終わったあとも、灯を残して次の夜へ行ける'); }
{ const s = N.fresh('nagi'); N.go(s, 'tria'); lamp(s, 1); let t = 0; while (!N.tick(s, 1)) t++; ok(Math.abs(t - N.LONG) < 2, `${N.LONG / 60}分で朝になる`); N.next(s); ok(s.night === 2 && s.t === 0 && N.count(s) === 1 && s.open.includes('home'), '朝になっても、灯と開いた世界は残る'); s.limit = false; ok(!N.tick(s, 1e5) && N.dawn(s) === 0, '期限を消すと、朝は来ない'); }
{ const s = N.fresh('nagi'); N.go(s, 'tria'); lamp(s, 2); s.t = 80; s.seen = true; ok(JSON.stringify(N.load(JSON.parse(JSON.stringify(s)), 'nagi')) === JSON.stringify(s), '保存して読むと、同じ'); for (const o of [null, 3, {}, { v: 1, lit: { athlon: [0, 1, 2] }, at: 'home', end: true, t: -4, night: 'x' }, { v: 1, lit: { real: [0, 0, 9, 'a'], athlon: [1] }, at: 'athlon' }]) { const l = N.load(o, 'nagi'); ok((l.open.includes(l.at) || (l.at === 'real' && !N.count(l) && l.night === 1)) && l.t >= 0 && l.night >= 1 && !l.end, 'こわれた記録でも始められる ' + JSON.stringify(o).slice(0, 40)); } }
for (const k in Y.SCRIPT) { const e = Y.check(Y.SCRIPT[k], IDS); ok(!e.length, `${k} の台本の形 ${e.join(' ')}`); } { const s = N.fresh('nagi'), R = Y.SCRIPT.nagi.reply; for (const [n, r] of [[1, R.few], [0, R.many], [2, R.all]]) { lamp(s, n); ok(Y.morning(s).length === 2 + 1 + N.count(s) + 1 + r.length, `朝の駅：灯${N.count(s)}つ分の言葉と返事`); } s.night = 9; ok(Y.late(s).text === Y.SCRIPT.nagi.late.at(-1).text, '6回目からは、最後の連絡をくり返す'); }

await RA.init(); const DT = 1 / 60, REST = { x: 0, y: 0, z: 0, hold: false };
for (const who of ['nagi', 'ren', 'kaya']) for (const all of [false, true]) { const s = N.fresh(who); let late = false; for (const k of ['tria', 'home']) {
  N.go(s, k); const G = enter(k, RA), S = from(k); prepare(G, S, s, k); if (k === 'tria' && who === 'nagi') G.echo = echo(); if (!all) G.w.lights.forEach((l, i) => { l.skip = i !== 0; }); const A = plan(G, true); let woke = 0, back = 0, early = 0;
  while (!G.over && G.t < 500) { const L = G.w.lights.find((l, i) => !S.lit.includes(i) && !l.skip && l.seen && !l.awake && away(l, G.b) < 6 && (who === 'ren' ? away(l, G.b) < 5 : who === 'kaya' && l.min < 7 && away(l, G.b) > l.min + 3.6 && Math.cos(Math.atan2(l.x - G.b.x, l.z - G.b.z) - G.b.yaw) > 0.6)); step(G, S, L ? REST : pilot(G, S, A, DT), DT); late = N.tick(s, DT) || late; const w = find(who, G, S, DT); if (w.catch >= 0) kindle(G, S, w.catch); if (w.wake >= 0) woke++; if (w.recall >= 0) back++; for (const e of G.ev.splice(0)) if (e.type === 'light') { if (!G.w.lights[e.v].awake) early++; N.unlock(s); } }
  const want = all ? 3 : 1, w = k === 'tria' ? want : 0; ok(G.over && N.count(s) === want && woke >= w && back >= w && !early, `${who} ${all ? '灯ぜんぶ' : '灯1つ'} ${k} ${G.t.toFixed(0)}秒 目ざめ${woke} もどり${back} 灯${N.count(s)}`); G.space.free(); }
  ok(s.open.includes('home') && !late, `${who} ${all ? '灯ぜんぶ' : '灯1つ'}で、朝の駅へ着くまで、夢の中は ${(s.t / 60).toFixed(1)}分（一晩 ${N.LONG / 60}分）`); }
if (bad) process.exitCode = 1; console.log(bad ? `NG ${bad}件` : '夜の決まりは全部OK');
