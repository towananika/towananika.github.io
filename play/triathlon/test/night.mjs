// 夜の決まり・灯の見つけ方・台本の確かめ：node test/night.mjs
// 通して遊ぶ：ナギの見つけ方で、決まった灯をまわって朝の駅へ着くまで（画面なし、自動プレイ）
import * as N from '../src/night.js';
import * as Y from '../src/story.js';
import { sleep, find } from '../src/find.js';
import { enter, step } from '../src/sim.js';
import { plan, pilot } from '../src/auto.js';
import { from } from '../src/rules.js';
import RA from '../vendor/rapier.js';
let bad = 0; const ok = (v, n) => { console.log(v ? 'OK' : 'NG', n); if (!v) bad++; };
const lamp = (s, k, n) => { s.lit[k].push(n); return N.unlock(s); }, IDS = ['rina', 'coco', 'sora', 'yuna', 'toki', 'mata', 'kagami', 'biri', 'sumi', 'nagi', 'ren', 'kaya'];
{ const s = N.fresh('nagi'); ok(!N.go(s, 'tria') && !N.go(s, 'home'), '灯がともる前は、次の世界へ行けない'); ok(lamp(s, 'real', 1) === 'tria' && lamp(s, 'real', 0) === null, '1つともると次が開き、2つめでは何も開かない'); ok(N.go(s, 'tria') && N.go(s, 'real') && !N.go(s, 'athlon') && !s.open.includes('athlon'), '開いた世界は行き来できる'); N.go(s, 'tria'); ok(lamp(s, 'tria', 0) === 'home' && N.after('tria') === 'home', 'トライアの次は、朝の駅'); ok(N.go(s, 'home') && N.dawn(s) === 1 && !N.tick(s, 1e6), '朝の現実では、時間が進まない'); N.finish(s); ok(!N.go(s, 'real'), '終わったあとは動かない'); N.next(s); ok(s.night === 2 && s.at === 'real' && !s.end && N.count(s) === 3, '終わったあとも、灯を残して次の夜へ行ける'); }
{ const s = N.fresh('nagi'); lamp(s, 'real', 1); N.go(s, 'tria'); let t = 0; while (!N.tick(s, 1)) t++; ok(Math.abs(t - N.LONG) < 2, `${N.LONG / 60}分で朝になる`); N.next(s); ok(s.night === 2 && s.t === 0 && s.lit.real.length === 1 && s.open.includes('tria'), '朝になっても、灯と開いた世界は残る'); s.limit = false; ok(!N.tick(s, 1e5) && N.dawn(s) === 0, '期限を消すと、朝は来ない'); }
{ const s = N.fresh('nagi'); lamp(s, 'real', 2); N.go(s, 'tria'); s.t = 80; ok(JSON.stringify(N.load(JSON.parse(JSON.stringify(s)), 'nagi')) === JSON.stringify(s), '保存して読むと、同じ'); for (const o of [null, 3, {}, { v: 1, lit: { athlon: [0, 1, 2] }, at: 'home', end: true, t: -4, night: 'x' }, { v: 1, lit: { real: [0, 0, 9, 'a'], athlon: [1] }, at: 'athlon' }]) { const l = N.load(o, 'nagi'); ok(l.open.includes(l.at) && l.t >= 0 && l.night >= 1 && !l.end, 'こわれた記録でも始められる ' + JSON.stringify(o).slice(0, 40)); } }
for (const k in Y.SCRIPT) { const e = Y.check(Y.SCRIPT[k], IDS); ok(!e.length, `${k} の台本の形 ${e.join(' ')}`); } { const s = N.fresh('nagi'); for (const k of ['real', 'tria']) { lamp(s, k, 1); lamp(s, k, 0); } ok(Y.morning(s).length === 2 + 4 + 1 + Y.SCRIPT.nagi.reply.many.length, '朝の駅：ともした灯の分だけ言葉を言う'); s.night = 9; ok(Y.late(s).text === Y.SCRIPT.nagi.late.at(-1).text, '6回目からは、最後の連絡をくり返す'); }

await RA.init(); const DT = 1 / 60;
for (const all of [false, true]) { const s = N.fresh('nagi'); let late = false; for (const k of ['real', 'tria']) { N.go(s, k); const G = enter(k, RA), S = from(k); S.lit = s.lit[k]; sleep(G.w, S.lit); if (!all) G.w.lights.forEach((l, i) => { l.skip = i !== 0; }); const A = plan(G, true); let woke = 0, early = 0; while (!G.over && G.t < 500) { step(G, S, pilot(G, S, A, DT), DT); late = N.tick(s, DT) || late; const w = find('nagi', G, S, DT); if (w >= 0) woke++; for (const e of G.ev.splice(0)) if (e.type === 'light') { if (!G.w.lights[e.v].awake) early++; N.unlock(s); } } const want = all ? 3 : 1; ok(G.over && s.lit[k].length === want && woke >= want && !early, `${all ? '灯ぜんぶ' : '灯1つ'} ${k} ${G.t.toFixed(0)}秒 目ざめ${woke} 灯${s.lit[k].length}`); G.space.free(); } ok(s.open.includes('home') && !late, `${all ? '灯ぜんぶ' : '灯1つずつ'}で、朝の駅が開くまで ${(s.t / 60).toFixed(1)}分（一晩 ${N.LONG / 60}分）`); }
if (bad) process.exitCode = 1; console.log(bad ? `NG ${bad}件` : '夜の決まりは全部OK');
