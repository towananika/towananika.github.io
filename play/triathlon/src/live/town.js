// 町の暮らし：時計、体、決めること（mind.js）をつなぐ。画面なし・node でも動く。外のサービスは使わない
// const T = live({ w, seed }); 毎コマ T.step(dt)。T.pose(id) を hero.set に渡す
'use strict';
import { PEOPLE } from './people.js';
import { goods as GOODS, PAY, START } from './goods.js';
import { spotsOf } from './spots.js';
import { ACTS, TOGETHER, DAY, NEEDS, hourOf, duties, leaveAt, choose, options, odds, guess, shift } from './mind.js';
import { WHY, DID, TALK, WHAT } from './lines.js';
import * as B from './body.js';

const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const FALL = { energy: 0.046, food: 0.12, water: 0.115, people: 0.06, play: 0.075, quiet: 0.02 }; // 起きている時、1時間にへる量
export const RULE = { rate: 12, ask: 0.5, refuse: 3, meet: 6, see: 22 }; // rate＝現実の1分がゲームの何分か、ask＝頼める間かく（秒）、refuse＝1日にことわる回数、meet・see＝声をかける、見える距離（m）
export const clock = (min) => { const h = hourOf(min); return `${Math.floor(h / 60)}:${String(Math.floor(h % 60)).padStart(2, '0')}`; };
const WEEK = '月火水木金土日', part = (h) => (h < 600 ? '朝の' : h < 960 ? '昼の' : '夕方の');

export function live(o) {
  const w = o.w, T = { min: o.min == null ? 300 : o.min, sec: 0, rate: o.rate || RULE.rate, S: spotsOf(w), goods: o.goods || GOODS, dates: [], plants: [], talks: [], log: [], all: [], by: {}, n: 1, seed: (o.seed || 1) >>> 0 };
  T.rand = () => { let t = (T.seed = (T.seed + 0x6d2b79f5) >>> 0); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  let wn = T.seed; const pick = (a) => { wn = (Math.imul(wn, 1664525) + 1013904223) >>> 0; return a[Math.floor(wn / 4294967296 * a.length)]; } /* 言葉のくじは、行動のくじと別にする（文を直しても、暮らしは変わらない） */, spots = Object.values(T.S), span = {};
  T.byTag = (t) => spots.filter((s) => s.tags.includes(t)); T.hot = () => clamp(1 - Math.abs(hourOf(T.min) - 800) / 330, 0, 1);
  T.crowd = (id, me) => T.all.filter((p) => p.id !== me && p.act && p.act.spot === id && p.act.phase !== 'think').length;
  T.near = (p, tag) => T.byTag(tag).reduce((m, s) => (!m || Math.hypot(s.at[0] - p.b.x, s.at[1] - p.b.z) < Math.hypot(m.at[0] - p.b.x, m.at[1] - p.b.z) ? s : m), null).id;
  // 道のり（ゲームの分）。場所から場所は、道にそった長さを1度だけ計算して覚える
  const len = (a, b) => { const k = a + '>' + b; if (span[k] == null) { const q = B.body(...T.S[a].at); B.go(w, q, T.S[b].at, 0, T.S[a].via, T.S[b].via); span[k] = span[b + '>' + a] = q.path.L; } return span[k]; };
  // うれしい事（＋）と、いやな事（−）。late 分あとに来て、stay 分かけてうすれる。why は page.js の言葉の鍵、to は相手
  T.mood = (p) => { const f = p.mood; if (!f || T.min < f.at) return null; const m = f.v * Math.exp(-(T.min - f.at) / p.D.stay); return Math.abs(m) < 0.05 ? null : { m, why: f.why, to: f.to }; };
  const feel = (p, v, why, to) => { const M = T.mood(p); if (M && Math.abs(M.m) > Math.abs(v)) return; const w0 = p.mood; p.mood = { v, why, to, at: w0 && T.min < w0.at && w0.v * v > 0 ? w0.at : T.min + p.D.late }; };
  T.feel = feel;
  const ahead = (a) => { const s = T.S[a.spot]; return a.id === 'keep' ? [s.at[0] * 2 - s.look[0], s.at[1] * 2 - s.look[1]] : s.look; }; // 店番は、棚を背にして通りを見る
  const speed = (p, m, hurry) => { const M = p.D.brisk > 1 && T.mood(p); return p.D.ride && m > 90 ? B.SPEED.bike : (hurry && m > B.SPEED.near) || m > 170 ? p.D.run : p.D.walk * (M && M.m < -0.15 ? p.D.brisk : 1); };
  T.travel = (p, id, hurry) => { const s = T.S[id]; const m = p.at && p.at !== id && T.S[p.at] ? len(p.at, id) : p.at === id ? 0 : Math.hypot(s.at[0] - p.b.x, s.at[1] - p.b.z) * 1.35; return m / speed(p, m, hurry) * T.rate / 60; };

  for (const id of o.who || Object.keys(PEOPLE)) {
    const D = PEOPLE[id], h = T.S[D.home].at, p = { id, D, b: B.body(h[0], h[1], 0), need: { energy: 0.95, food: 0.5, water: 0.55, people: 0.45 + T.rand() * 0.2, play: 0.4 + T.rand() * 0.2, quiet: 0.7 }, yen: START, bag: {}, own: [], act: null, at: D.home, in: true, gone: false, held: false, talk: null, say: null, mem: [], last: {}, went: {}, seen: {}, rel: {}, later: [], done: [], ask: { n: 0, day: -1, last: null, t: -9 }, sign: null, joy: 0 };
    B.feet(w, p.b); T.all.push(p); T.by[id] = p;
  }
  for (const p of T.all) for (const q of T.all) if (p !== q) p.rel[q.id] = { near: 0.3 + T.rand() * 0.1, last: -9999, met: -9999, told: [] };

  const say = (p, text, long) => { if (text) p.say = { text, t: long || 1.6 + text.length * 0.13 }; };
  const line = (k, id, v) => { const a = TALK[k][id]; return a ? pick(a).replace(/\{(\w+)\}/g, (m, x) => v[x]) : ''; };
  const note = (p, act, spot, more) => { p.last[act] = T.min; if (spot) p.went[spot] = p.last[act + '@' + spot] = T.min; p.mem.push({ n: T.n++, act, spot, min: Math.round(T.min), ...more }); if (p.mem.length > 24) p.mem.shift(); };
  const inside = (p, v) => { p.in = v; };

  // ---- 決める
  function decide(p, forced) {
    const c = forced || choose(T, p); p.act = { id: c.id, spot: c.spot, dur: c.dur, why: c.why || c.parts.map((x) => x.why), also: c.also || [], rank: c.rank || 0, phase: 'think', t: 0, hurry: !!c.duty, with: c.with, item: c.item, duty: c.duty ? { id: c.duty.id, at: c.duty.at, to: c.duty.to, kind: c.duty.kind, date: c.duty.date ? c.duty.date.id : null } : null, gain: c.duty ? {} : ACTS[c.id].gain || {}, p: c.p == null ? 1 : c.p };
    if (!forced || c.why) { const L = WHY[p.id] && WHY[p.id][p.act.why[0]]; if (L && !(p.in && !c.spot)) { const s = pick(L); if (s !== p.lastSay || L.length === 1) say(p, s); p.lastSay = s; } }
    T.log.push({ min: Math.round(T.min), who: p.id, act: p.act.id, spot: p.act.spot || null, why: p.act.why, p: +p.act.p.toFixed(2), also: p.act.also, with: p.act.with }); if (T.log.length > (o.keep || 300)) T.log.shift(); return p.act;
  }
  T.decide = decide;
  const stand = (p, a) => { const s = T.S[a.spot]; if (!s) return [p.b.x, p.b.z]; if (s.id === p.D.home) return s.at; const k = [0, 1, -1, 2, -2][T.all.filter((q) => q !== p && q.act && q.act.spot === a.spot && q.act.phase !== 'think' && !q.in && q.act.slot != null).map((q) => q.act.slot).reduce((m, v, _, all) => (all.includes(m) ? m + 1 : m), 0) % 5]; a.slot = [0, 1, -1, 2, -2].indexOf(k); const [lx, lz] = s.look || [s.at[0], s.at[1] + 1], l = Math.hypot(lx - s.at[0], lz - s.at[1]) || 1; return [s.at[0] + (lz - s.at[1]) / l * k * 0.95, s.at[1] - (lx - s.at[0]) / l * k * 0.95]; };
  const travelTo = (p, to, id, side) => { const A = p.at && T.S[p.at], C = id && T.S[id]; B.go(w, p.b, to, side, A && A !== C && A.via, C && A !== C && C.via); p.at = null; };
  function leave(p) { const a = p.act, was = p.in, s0 = a.spot; inside(p, false); p.b.mode = 'run'; const to = stand(p, a); let pts = to; // カヤは、待ち合わせの場所の少し手前で待つ
    if (a.id === 'meet' && p.id === 'kaya' && !T.dates.find((d) => d.id === a.duty.date).in.length) { const s = T.S[a.spot], x = p.b.x - to[0], z = p.b.z - to[1], l = Math.hypot(x, z) || 1; if (l > 8 && s) pts = [to[0] + x / l * 3.2, to[1] + z / l * 3.2]; }
    const m = Math.hypot(p.b.x - pts[0], p.b.z - pts[1]); if (m < 0.4) { p.b.path = null; if (was && a.spot === p.D.home) inside(p, true); return; } travelTo(p, pts, s0); a.fast = speed(p, p.b.path.L, a.hurry); p.b.mode = a.fast === B.SPEED.bike ? 'bike' : 'run'; }
  // 走る・こぐ・くばる時の、次の行き先。長く行っていない所ほど選ばれやすい
  function onward(p) { const c = spots.filter((s) => !s.tags.includes('home') && s.id !== 'cove' && Math.hypot(s.at[0] - p.b.x, s.at[1] - p.b.z) > 25), v = c.map((s) => { const g = p.went[s.id], d = Math.hypot(s.at[0] - p.b.x, s.at[1] - p.b.z); return (0.25 + (g == null ? 1 : clamp((T.min - g) / DAY, 0, 1))) * (p.D.ride ? 1 : 60 / (60 + d)); }); let r = T.rand() * v.reduce((a, b) => a + b, 0), i = 0; while (i < c.length - 1 && (r -= v[i]) > 0) i++; return c[i]; }

  // ---- する
  function arrive(p) {
    const a = p.act, s = a.spot && T.S[a.spot], date = a.duty && a.duty.date && T.dates.find((d) => d.id === a.duty.date); a.phase = 'do'; a.t = 0; if (s) { p.at = s.id; if (s.id === p.D.home && a.id !== 'visit') inside(p, true); }
    p.b.mode = 'run'; a.until = a.duty ? a.duty.to : T.min + a.dur; a.from = T.min;
    if (a.id === 'swim') { p.b.mode = 'swim'; ring(p); }
    if (a.id === 'train') { a.phase = 'do'; p.gone = true; p.talk = null; }
    if (a.id === 'sleep') { const next = duties(T, p)[0], wake = Math.floor(T.min / DAY) * DAY + p.D.wake + (hourOf(T.min) > 720 ? DAY : 0), off = !shift(p, wake); a.until = Math.min(wake + (off ? 20 + T.rand() * 60 : T.rand() * 15), next ? leaveAt(T, p, next) - 30 : 1e12); if (a.until < T.min + 5) a.until = T.min + 60; }
    if (date) { if (!date.in.includes(p.id)) date.in.push(p.id); if (date.in.length < 2) say(p, line('wait', p.id, {})); else begin(date); }
    if (a.id === 'visit') { const q = T.by[a.with]; if (q.in && q.at === a.spot && q.act && q.act.id !== 'sleep' && !q.talk) { inside(q, false); talk(p, q); } else if (!free(q) || dist(p.b, q.b) > 14 || !talk(p, q)) { p.seen[q.id] = { ...(p.seen[q.id] || { at: -9999 }), gone: T.min }; say(p, line('gone', p.id, {})); feel(p, -0.6, 'gone', q.id); a.until = T.min + 1; a.miss = true; } }
  }
  const ring = (p) => { const L = T.S[p.act.spot].loop || [], k = p.id.charCodeAt(0) % 2 ? 1 : 1.12, c = L.reduce((m, q) => [m[0] + q[0] / L.length, m[1] + q[1] / L.length], [0, 0]); if (L.length) B.trail(p.b, L.map((q) => [c[0] + (q[0] - c[0]) * k, c[1] + (q[1] - c[1]) * k])); };
  function finish(p) {
    const a = p.act; if (!a) return; if (a.phase === 'do' && !a.miss) {
      if (a.id === 'buy') { const g = T.goods.find((x) => x.id === a.item); if (g && p.yen >= g.yen) { p.yen -= g.yen; p.bag[g.id] = (p.bag[g.id] || 0) + 1; if (g.use !== 'drink' && g.use !== 'plant') p.own.push(g.id); } }
      if (a.id === 'tea' && p.bag.mugicha) p.bag.mugicha--; if (a.id === 'plant' && p.bag.seed) { p.bag.seed--; T.plants.push({ id: T.n++, by: p.id, spot: a.spot, x: p.b.x + Math.sin(p.b.yaw), z: p.b.z + Math.cos(p.b.yaw), born: T.min, wet: T.min, water: 1 }); } if (a.id === 'tend') for (const f of T.plants) if (f.by === p.id && f.spot === a.spot) { f.wet = T.min; f.water++; }
      if (a.duty && a.duty.kind === 'work') { p.yen += PAY * p.D.work.pay; p.done.push(a.duty.id); if (p.done.length > 9) p.done.shift(); } note(p, a.id, a.spot, a.with ? { with: a.with } : {});
    }
    if (a.id === 'visit') p.last.visit = T.min;
    if (p.gone) { p.gone = false; for (const q of T.all) q.seen[p.id] = { ...(q.seen[p.id] || { spot: 'station', at: -9999 }), gone: 0 }; } p.b.mode = 'run'; p.act = null;
  }
  // 約束の2人がそろった
  function begin(d) { d.on = T.min; d.to = T.min + (TOGETHER[d.act].dur || 30); for (const id of d.who) { const p = T.by[id], a = p.act; a.joint = d.id; a.until = d.to - (id === 'ren' && p.rel[d.who.find((x) => x !== id)].near < 0.6 ? d.dur * 0.25 : 0); a.gain = { ...(ACTS[d.act].gain || {}), people: 0.45 }; a.dur = Math.max(5, a.until - T.min); a.lap = 0; a.wait = true; if (d.act === 'swim') { p.b.mode = 'swim'; } }
    if (d.act === 'run') { d.way = []; let from = { b: { x: T.S[d.spot].at[0], z: T.S[d.spot].at[1] }, went: {}, D: { ride: false } }; for (let i = 0; i < 3; i++) { const s = onward(from); d.way.push(s.id); from = { ...from, b: { x: s.at[0], z: s.at[1] } }; } } talk(T.by[d.who[0]], T.by[d.who[1]], true); }
  function doing(p, dt) {
    const a = p.act, A = ACTS[a.id], date = a.joint && T.dates.find((d) => d.id === a.joint), others = T.all.filter((q) => q !== p && !q.in && !q.gone).map((q) => q.b); a.t += dt; if (p.talk) return;
    if (date && date.act === 'run') { const q = T.by[date.who.find((x) => x !== p.id)]; if (a.wait) { const back = q.act && q.act.joint === date.id && (q.act.lap >= a.lap) && dist(p.b, q.b) < 12; B.face(p.b, q.b.x, q.b.z, dt); if (back || dt > 0.2) { a.wait = false; if (T.min < a.until - 2 && a.lap < date.way.length) { p.b.mode = 'run'; travelTo(p, T.S[date.way[a.lap]].at, date.way[a.lap], 0.5 + 0.6 * date.who.indexOf(p.id)); } else a.until = T.min; } else if (p.id === 'kaya' && !a.front && dist(p.b, q.b) > 14) { a.front = true; say(p, line('front', 'kaya', {})); } } else if (B.move(w, p.b, p.D.run, dt, others)) { a.lap++; a.wait = true; p.at = null; } }
    else if (p.b.mode === 'swim') { if (B.move(w, p.b, B.SPEED.swim, dt)) ring(p); }
    else if (A.loop || (a.id === 'carry' && !a.joint)) { if (!p.b.path && !(a.rest > 0)) { if (a.id === 'carry' && a.out) { a.out = false; travelTo(p, T.S[a.spot].at, a.spot); } else { const s = onward(p); a.out = true; a.to = s.id; if (A.loop && T.min > a.until - 4) { a.until = T.min; return; } travelTo(p, s.at, s.id); } p.b.mode = a.id === 'ride' ? 'bike' : 'run'; p.at = null; }
      if (a.rest > 0) { a.rest -= dt; } else if (B.move(w, p.b, a.id === 'ride' ? B.SPEED.bike * 0.85 : a.id === 'run' ? p.D.run : p.D.walk * 1.15, dt, others)) { a.rest = a.id === 'carry' ? 12 : 3; const s = a.id === 'carry' && !a.out ? a.spot : a.to; p.at = s; p.went[s] = T.min; } }
    else if (p.b.path) B.move(w, p.b, p.D.walk, dt); // 店などで、少し動く
    else if (a.spot && T.S[a.spot].look && !p.in) { const d = date && date.in.length > 1 ? null : date; if (d && p.id !== 'nagi') { const q = T.by[d.who.find((x) => x !== p.id)]; if (!q.gone && dist(p.b, q.b) < 30) { B.face(p.b, q.b.x, q.b.z, dt); return; } } B.face(p.b, ...ahead(a), dt); }
  }

  // ---- 立ち話
  const free = (p) => p && !p.talk && !p.gone && !p.in && !p.held && p.act && p.act.id !== 'sleep' && p.b.mode === 'run' && !(p.act.joint);
  const spare = (p) => { const d = duties(T, p)[0]; return !d || p.act && p.act.duty && p.act.duty.id === d.id && p.act.phase === 'do' ? 60 : leaveAt(T, p, d) - T.min; };
  const errand = (x) => x.D.lean === 'errand' && x.act && x.act.id === 'visit'; // 会いに来る時は、飲み物を持って来る
  function talk(p, q, joint) {
    if (!joint && (spare(p) < 3 || spare(q) < 3)) return false; const R = [], v = { [p.id]: { to: q.D.name }, [q.id]: { to: p.D.name } }, row = (x, k, ev) => { const s = line(k, x.id, v[x.id]); if (s) R.push({ who: x.id, text: s, ev }); }, fact = (x) => { const y = x === p ? q : p, r = x.rel[y.id], m = x.mem.filter((e) => DID[e.act] && T.min - e.min < 1500 && !(e.with === y.id)), n = m.filter((e) => !r.told.includes(e.n)), t = m.filter((e) => r.told.includes(e.n)), old = r.near > 0.5 && t.length && TALK.heard[y.id] && (!n.length || T.rand() < 0.25) ? t[0] : null; return { r, y, e: old || n[n.length - 1] || null, old: !!old }; };
    const topic = (x) => { const { r, y, e, old } = fact(x); if (!e) return false; if (old && x.id === 'ren') row(x, 'again'); R.push({ who: x.id, text: DID[e.act] + (x.id === 'ren' ? '！' : ''), ev: { told: e.n, to: y.id, old } }); if (old && TALK.heard[y.id]) R.push({ who: y.id, text: line('heard', y.id, {}), ev: { warm: x.id } }); else row(y, 'hear', { hear: x.id, about: e.act }); r.told.push(e.n); if (r.told.length > 40) r.told.shift(); return true; };
    const stay = (x, y) => (spare(x) < 12 ? 1 : x.id === 'ren' && x.rel[y.id].near < 0.55 ? 1 : 1 + (x.need.people < 0.6 ? 1 : 0) + (T.rand() < x.rel[y.id].near ? 1 : 0)), sp = stay(p, q), sq = stay(q, p), n = Math.min(sp, sq);
    if (!joint) { row(p, 'hi'); row(q, 'hi'); } for (const [x, y] of [[p, q], [q, p]]) { const l = x.later.find((c) => c.to === y.id && c.at <= T.min); if (l) { row(x, 'later', { said: l.n }); row(y, 'got', { warm: x.id }); } }
    let any = topic(p); if (n > 1 || !any) { row(p, 'ask'); any = topic(q) || any; } if (n > 2) topic(p);
    for (const [x, y] of [[p, q], [q, p]]) { const g = ['mugicha', 'seed'].find((k) => x.bag[k] > (k === 'seed' ? 0 : 1) || (k === 'mugicha' && x.bag[k] && (y.need.water < 0.35 || errand(x)))); if (g && T.rand() < (errand(x) ? 1 : 0.3) + x.rel[y.id].near * 0.5) { row(x, 'gift', { gift: g, to: y.id }); row(y, 'thank', { warm: x.id }); break; } }
    if (!joint && !T.dates.some((d) => !d.end && d.who.includes(p.id) && d.who.includes(q.id))) { const x = p.id === 'kaya' ? q : p, y = x === p ? q : p, can = (z) => z.id !== 'kaya' || z.rel[(z === p ? q : p).id].near > 0.6; if (can(x) && T.rand() < 0.3 + x.rel[y.id].near * 0.6) invite(x, y, R); }
    if (!joint) { const e = sp <= sq ? p : q; row(e, 'end', { bye: 1 }); row(e === p ? q : p, 'end'); }
    if (R.length < 1) return false; const K = { a: p.id, b: q.id, i: -1, t: 0, R, topics: n, joint: !!joint }; T.talks.push(K); p.talk = q.talk = K; for (const x of [p, q]) { const y = x === p ? q : p; x.rel[y.id].last = T.min; x.rel[y.id].met = T.min; x.say = null; } return true;
  }
  // さそう：2人とも空いている、いちばん近い時間。返事は、好みと、その人のくせで決まる
  function invite(x, y, R) {
    const like = Object.keys(TOGETHER).filter((k) => (x.D.taste[TOGETHER[k].like] || 0) >= 0); if (!like.length) return; const act = like[Math.floor(T.rand() * like.length)], hours = act === 'tea' || act === 'sea' ? [960, 1020] : act === 'swim' ? [540, 960] : [480, 960, 1020], day = Math.floor(T.min / DAY); let at = null;
    for (let d = day; d < day + 4 && at == null; d++) for (const h of hours) { const t = d * DAY + h; if (t < T.min + 120) continue; const busy = (p) => { const s = shift(p, t), e = shift(p, t); return (s && t > s.at - 70 && t < e.to + 45) || T.dates.some((q) => !q.end && q.who.includes(p.id) && Math.abs(q.at - t) < 150); }; if (!busy(x) && !busy(y)) { at = t; break; } } if (at == null) return;
    const d = Math.floor(at / DAY) - day, h = hourOf(at), when = (d === 0 ? '今日の' : d === 1 ? 'あしたの' : WEEK[Math.floor(at / DAY) % 7] + '曜の') + part(h).replace('の', '') + (h / 60 > 12 ? h / 60 - 12 : h / 60) + '時', warm = y.rel[x.id].near; R.push({ who: x.id, text: line('invite', x.id, { when, what: WHAT[act] }) });
    const yes = (y.D.taste[TOGETHER[act].like] || 0) > -0.2 && T.rand() < 0.75 + warm * 0.3; if (!yes) { R.push({ who: y.id, text: line('no', y.id, {}), ev: { no: x.id } }); return; }
    const S = act === 'run' ? T.byTag('meet') : act === 'swim' ? [T.S.pier || T.byTag('meet')[0]] : act === 'tea' ? T.byTag('sit').filter((s) => s.tags.includes('meet')) : T.byTag(act).filter((s) => s.tags.includes('meet')); if (!S.length) return; R.push({ who: y.id, text: y.id === 'kaya' && warm > 0.6 ? line('sure', y.id, {}) : line('yes', y.id, {}), ev: { unsure: y.id === 'kaya' && warm <= 0.6, date: { act, at, spot: S[Math.floor(T.rand() * S.length)].id, who: [x.id, y.id], dur: TOGETHER[act].dur || 40 } } });
  }
  function talking(K, dt) {
    const p = T.by[K.a], q = T.by[K.b]; for (const [x, y] of [[p, q], [q, p]]) if (x.b.mode !== 'swim' && !x.held) { const fix = x.act && x.act.phase === 'do' && ['keep', 'meet'].includes(x.act.id); if (fix || K.joint) B.face(x.b, y.b.x, y.b.z, dt); else if (!B.toward(w, x.b, y.b, x.D.walk, (x.D.gap + y.D.gap) / 2, dt)) x.off = true; else B.face(x.b, y.b.x, y.b.z, dt); } if (K.i < 0 && !K.joint && (K.far = (K.far || 0) + dt) < 6 && dist(p.b, q.b) > 2.2) return; K.t -= dt; // 近づいてから話す
    while (K.t <= 0) { K.i++; const r = K.R[K.i]; if (!r) { K.over = true; p.talk = q.talk = null; for (const x of [p, q]) { const a = x.act; if (x.off) { x.off = false; B.mend(x.b); } if (a && a.id === 'visit' && a.phase === 'do') a.until = Math.min(a.until, T.min + 0.5); if (x.at === x.D.home && a && a.spot === x.at && a.phase === 'do' && a.id !== 'visit') inside(x, true); } return; }
      const x = T.by[r.who], y = x === p ? q : p, e = r.ev || {}, long = 1.3 + r.text.length * 0.12; K.t += long + (K.R[K.i + 1] && K.R[K.i + 1].who === 'nagi' ? 0.9 : 0.25); x.say = { text: r.text, t: long, to: y.id }; const near = (a, b, v) => { const k = a.rel[b.id]; k.near = clamp(k.near + 1.6 * v * (1 - k.near) ** 2, 0, 1); }; // ナギの返事は、一拍おくれる
      x.need.people = clamp(x.need.people + 0.05, 0, 1); y.need.people = clamp(y.need.people + 0.05, 0, 1);
      if (e.told) { near(x, y, 0.006); near(y, x, 0.006); if (y.id === 'nagi' && y.later.length < 3 && T.rand() < 0.55) y.later.push({ n: T.n++, to: x.id, at: T.min + 240 + T.rand() * 3 * DAY * (1 - y.rel[x.id].near * 0.6) }); } if (e.old) near(x, y, 0.04); if (e.warm) { near(x, y, 0.015); near(y, x, 0.015); y.joy = 1.5; x.joy = 1.5; feel(x, 0.7, 'warm', y.id); feel(y, 0.7, 'warm', x.id); }
      if (e.said) x.later = x.later.filter((l) => l.n !== e.said); if (e.gift && x.bag[e.gift]) { x.bag[e.gift]--; y.bag[e.gift] = (y.bag[e.gift] || 0) + 1; } if (e.no) feel(y, -0.6, 'no', x.id); if (e.date) { if (e.unsure && y.id === 'ren') feel(y, -0.4, 'unsure', x.id); else feel(y, 0.5, 'yes', x.id); } if (e.date) T.dates.push({ id: 'd' + T.n++, in: [], ...e.date }); }
  }

  // ---- 見る・気づく（0.5秒に1回）
  function look() {
    for (let i = 0; i < T.all.length; i++) for (let j = i + 1; j < T.all.length; j++) { const p = T.all[i], q = T.all[j]; if (p.gone || q.gone || p.in || q.in) continue; const d = dist(p.b, q.b); if (d > RULE.see) continue; p.seen[q.id] = { spot: q.at || T.near(q, 'meet'), at: T.min }; q.seen[p.id] = { spot: p.at || T.near(p, 'meet'), at: T.min };
      if (d > RULE.meet) continue; const go = (a) => a.act && a.act.phase === 'go' && (a.act.with === q.id || a.act.with === p.id); if (go(p) || go(q)) { const a = go(p) ? p : q, b = a === p ? q : p; if (a.act.with === b.id && free(a) && free(b)) { if (talk(a, b)) { a.act.phase = 'do'; a.act.until = T.min + 60; a.act.from = T.min; a.b.path = null; } } continue; }
      const r = p.rel[q.id]; if (T.min - r.met < 40) continue; r.met = q.rel[p.id].met = T.min; const calm = free(p) && free(q) && T.min - r.last > 110 && Math.min(spare(p), spare(q)) > 8, want = 0.15 + (2 - p.need.people - q.need.people) * 0.55 + r.near * 0.25; if (calm && T.rand() < want && talk(p, q)) continue; for (const [a, b] of [[p, q], [q, p]]) if (!a.held && !a.talk && a.b.mode !== 'swim' && !(a.act && a.act.joint)) { a.sign = { id: 'wave', to: b.id, t: 1.4 }; if (T.rand() < 0.6) say(a, line('wave', a.id, {})); } }
  }

  function needs(p, dm) {
    const h = dm / 60, a = p.act, D = p.D, n = p.need, asleep = a && a.id === 'sleep' && a.phase === 'do', sport = a && a.phase === 'do' && (ACTS[a.id].sport || a.joint) ? 1.4 : 1; const near = T.all.some((q) => q !== p && !q.in && !q.gone && !p.gone && !p.in && dist(p.b, q.b) < 7);
    for (const k of NEEDS) { let r = -FALL[k] * (D.needs[k] || 1); if (asleep) r = k === 'energy' ? 0.125 : k === 'food' || k === 'water' ? r * 0.3 : k === 'quiet' ? 0.05 : 0; else if (k === 'food' || k === 'water' || k === 'energy') r *= sport; if (k === 'water' && !asleep) r *= 1 + 0.5 * T.hot(); if (k === 'people' && (near || p.gone)) r = 0.02; if (k === 'quiet' && (near || p.gone)) r = -0.09 * D.needs.quiet; n[k] = clamp(n[k] + r * h, 0, 1); }
    if (a && a.phase === 'do' && !a.miss) { if (a.duty && a.duty.kind === 'work') { n.water = clamp(n.water + 0.2 * h, 0, 1); const long = a.duty.to - a.duty.at, meal = long > 420 ? [0.12, 0.62] : [0.4], k = a.ate || 0; if (k < meal.length && T.min > a.duty.at + long * meal[k]) { a.ate = k + 1; n.food = clamp(n.food + 0.6, 0, 1); } if (a.id !== 'carry') n.people = clamp(n.people + 0.03 * h, 0, 1); else n.play = clamp(n.play + 0.12 * h, 0, 1); } else if (!a.duty || a.joint) { const k = Math.min(1, dm / Math.max(1, a.dur)); for (const g in a.gain) n[g] = clamp(n[g] + a.gain[g] * k, 0, 1); } }
  }
  function mind(p, dt) {
    const b = p.b; if (p.say && (p.say.t -= dt) <= 0) p.say = null; if (p.sign && (p.sign.t -= dt) <= 0) p.sign = null; p.joy = Math.max(0, p.joy - dt); if (p.held) return; if (!p.act) { decide(p); if (p.act.id === 'sleep' || p.in) p.act.t = 9; } const a = p.act;
    // 用事の時刻が来たら、いまの事を切り上げる
    p.tick = (p.tick || 0) - dt * T.rate / 60; if (p.tick <= 0 && !p.talk) { p.tick = 1; const d = duties(T, p)[0]; if (d && !(a.duty && a.duty.id === d.id) && !a.joint && T.min >= leaveAt(T, p, d)) { finish(p); decide(p); return; } if (!['sleep', 'rest', 'bath'].includes(a.id) && !a.duty && p.need.energy < 0.06) { finish(p); decide(p); return; } }
    if (a.phase === 'think') { a.t += dt; const wait = p.in ? 0.4 : a.hurry ? 0.5 : p.D.think; if (p.talk) return; if (a.spot && !p.in && T.S[a.spot]) B.face(b, ...T.S[a.spot].at, dt); if (a.t >= wait) { if (ACTS[a.id].here) { a.phase = 'do'; a.until = T.min + a.dur; a.from = T.min; } else if (!a.spot) { inside(p, false); arrive(p); } else { leave(p); a.phase = 'go'; a.t = 0; } } }
    else if (a.phase === 'go') { a.t += dt; if (p.talk) return; const top = a.id === 'meet' && p.id === 'ren' ? a.fast * 1.05 : a.fast || p.D.walk; if (B.move(w, b, top, dt, T.all.filter((q) => q !== p && !q.in && !q.gone).map((q) => q.b).concat(T.guest || []))) arrive(p); }
    else { doing(p, dt); if (p.talk) return; const d = a.duty && a.duty.date && T.dates.find((x) => x.id === a.duty.date); if (d && !a.joint) { if (T.min > d.at + 35 || d.end) { d.end = d.end || 'miss'; say(p, line('miss', p.id, {})); feel(p, -1, 'miss', d.who.find((x) => x !== p.id)); note(p, 'miss', a.spot); a.miss = true; finish(p); } return; }
      if (T.min >= a.until) { if (a.id === 'visit' && p.talk) return; if (d) { d.end = 'ok'; const q = T.by[d.who.find((x) => x !== p.id)], r = p.rel[q.id]; r.near = clamp(r.near + 0.05 * (1 - r.near) ** 2, 0, 1); r.last = T.min; note(p, d.act, a.spot, { with: q.id }); feel(p, 1, 'date', q.id); if (q.act && q.act.joint === d.id) say(p, line('end', p.id, {})); a.miss = true; } finish(p); } }
  }

  T.step = (dt) => {
    let left = dt; const cut = o.cut || Math.max(0.5, 60 / T.rate); while (left > 1e-9) { const d = Math.min(cut, left); left -= d; T.sec += d; const dm = d * T.rate / 60; T.min += dm; for (const p of T.all) needs(p, dm); for (const K of T.talks) talking(K, d); if (T.talks.some((K) => K.over)) T.talks = T.talks.filter((K) => !K.over); for (const p of T.all) mind(p, d); T.eye = (T.eye || 0) - d; if (T.eye <= 0) { T.eye = 0.5; look(); } }
    if (T.dates.length > 12) T.dates = T.dates.filter((x) => !x.end || T.min - x.at < DAY);
  };
  T.skip = (min) => T.step(min * 60 / T.rate); // 見ていない間を、まとめて進める

  // ---- 遊ぶ人が動かす人。hold＝操作中（体は外から put で入れる）、free＝まかせる
  T.hold = (id) => { const p = T.by[id]; if (p.talk) { p.talk.over = true; const q = T.by[p.talk.a === id ? p.talk.b : p.talk.a]; p.talk = q.talk = null; if (q.off) { q.off = false; B.mend(q.b); } T.talks = T.talks.filter((K) => !K.over); } if (p.act) { p.act.miss = true; finish(p); } p.b.path = null; p.b.mode = 'run'; inside(p, false); p.gone = false; p.held = true; p.at = null; };
  T.put = (id, b) => { const q = T.by[id].b; q.x = b.x; q.y = b.y; q.z = b.z; q.yaw = b.yaw; q.v = b.v || 0; q.mode = b.mode || 'run'; };
  T.free = (id) => { const p = T.by[id]; p.held = false; p.act = null; };
  // 頼む：cmd = { go: [x, z] } か { wait: true }。must＝進むために要ること（ことわらない）
  // 返り { ok, how: 'go' | 'wait' | 'other' | 'soon', act, why }。同じことを2回ことわらない。頼めるのは0.5秒に1回
  T.ask = (id, cmd, must) => {
    const p = T.by[id], A = p.ask, day = Math.floor(T.min / DAY); if (T.sec - A.t < RULE.ask) return { ok: false, how: 'soon' }; A.t = T.sec; if (A.day !== day) { A.day = day; A.n = 0; } if (p.held) T.free(id); const same = A.last && (cmd.wait ? A.last.wait : A.last.go && cmd.go && Math.hypot(A.last.go[0] - cmd.go[0], A.last.go[1] - cmd.go[1]) < 6) && T.sec - A.last.t < 60;
    const obey = () => { if (p.act) { p.act.miss = true; finish(p); } if (p.gone || p.in) { p.gone = false; inside(p, false); } A.last = null; if (cmd.wait) { p.b.path = null; p.act = { id: 'wait', spot: null, phase: 'do', t: 0, dur: 4, from: T.min, until: T.min + 20 * T.rate / 60, why: ['whim'], also: [], gain: {}, p: 1 }; return { ok: true, how: 'wait' }; } p.b.mode = 'run'; travelTo(p, cmd.go); const m = p.b.path.L; p.act = { id: 'asked', spot: null, phase: 'go', t: 0, dur: 3, fast: m > 25 ? p.D.run : p.D.walk, why: ['whim'], also: [], gain: {}, p: 1 }; return { ok: true, how: 'go' }; };
    if (must || same || A.n >= RULE.refuse || cmd.wait) return obey(); const d = duties(T, p)[0], tired = p.need.energy < 0.15, soon = d && leaveAt(T, p, d) - T.min < 8; if (!tired && !soon) return obey(); // ことわるのは、理由がある時だけ。別の案を出して、先に動く
    A.n++; A.last = { ...cmd, t: T.sec }; if (p.act && p.act.phase === 'do' && p.act.duty) return { ok: false, how: 'other', act: p.act.id, why: p.act.why }; if (p.act) finish(p); decide(p, soon ? null : { id: 'sit', spot: T.near(p, 'sit'), dur: 12, why: ['energy'], parts: [], v: 1, rank: 1 }); return { ok: false, how: 'other', act: p.act.id, why: p.act.why };
  };

  // ---- 画面へ。hero.set にそのまま渡せる形。hide＝家の中か、町の外
  const FEEL = { squint: 0, knit: 0, brow: 0, sad: 0, smile: 0, shrug: 0, tire: 0 };
  T.pose = (id) => { const p = T.by[id], b = p.b, a = p.act, q = p.talk ? T.by[p.talk.a === id ? p.talk.b : p.talk.a] : p.sign ? T.by[p.sign.to] : null, s = a && a.spot && T.S[a.spot], M = T.mood(p), md = M ? M.m : 0; let look = null; if (q) look = [q.b.x, q.b.y + 1.45, q.b.z]; else if (a && a.phase === 'think' && s) look = [s.at[0], b.y + 1.4, s.at[1]]; else if (a && a.phase === 'do' && s && s.look && !b.path) { const q = ahead(a); look = [q[0], b.y + 1.2, q[1]]; }
    return { mode: b.mode, x: b.x, y: b.y, z: b.z, yaw: b.yaw, v: b.v, vy: 0, air: false, slope: 0, bank: b.mode === 'bike' ? b.bank : 0, pitch: 0, tilt: 0, dash: false, coast: b.v < 0.3, joy: p.joy > 0, surf: b.mode === 'swim' ? 1 : 0, look, feel: { ...FEEL, tire: clamp((0.45 - p.need.energy) / 0.45, 0, 1), smile: p.joy > 0 ? 0.8 : p.talk ? 0.35 : clamp(md * 0.3, 0, 0.3), sad: p.talk ? 0 : clamp(-md * 0.5, 0, 0.5), squint: 0.4 * T.hot() }, act: a && a.phase === 'do' && !b.path && !p.talk && b.mode === 'run' ? (s && s.seat && ['sit', 'picnic', 'sea', 'tea'].includes(a.joint ? T.dates.find((d) => d.id === a.joint)?.act : a.id) ? 'sit' : a.id) : p.sign ? p.sign.id : null, hide: p.in || p.gone }; };
  T.clock = () => clock(T.min); T.day = () => WEEK[Math.floor(T.min / DAY) % 7]; T.name = (a) => (a.joint ? TOGETHER[T.dates.find((d) => d.id === a.joint)?.act]?.name : null) || ACTS[a.id].name;
  // 次の予定（見るページと、確かめに使う）
  T.plan = (id) => duties(T, T.by[id]); T.think = (id) => odds(options(T, T.by[id])); T.guess = (a, b) => guess(T, T.by[a], T.by[b]);

  // ---- 保存。体の行き先は、読んだ時に道を引きなおす
  T.save = () => JSON.parse(JSON.stringify({ v: 1, min: T.min, seed: T.seed, n: T.n, dates: T.dates, plants: T.plants, who: Object.fromEntries(T.all.map((p) => { const { id, D, b, talk: _t, say: _s, sign: _g, held: _h, ...k } = p; return [id, { ...k, b: { x: b.x, y: b.y, z: b.z, yaw: b.yaw, mode: b.mode } }]; })) }));
  T.load = (s) => { try { if (!s || s.v !== 1 || !(s.min > 0)) return false; for (const p of T.all) { const k = s.who[p.id]; if (!k || !NEEDS.every((n) => Number.isFinite(k.need[n])) || !Number.isFinite(k.b.x + k.b.z)) return false; } s = JSON.parse(JSON.stringify(s)); T.min = s.min; T.seed = s.seed >>> 0; T.n = s.n; T.dates = s.dates; T.plants = s.plants; T.talks = []; for (const p of T.all) { const k = s.who[p.id], b = k.b, a = k.act; Object.assign(p, k, { b: Object.assign(B.body(b.x, b.z, b.yaw), { mode: b.mode }), talk: null, say: null, sign: null, held: false }); if (a && a.phase === 'go') { a.phase = 'think'; a.t = 9; if (!a.spot) p.act = null; } if (a && a.phase === 'do' && b.mode === 'swim') ring(p); B.feet(w, p.b); } return true; } catch (e) { return false; } };
  return T;
}
