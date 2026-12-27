// 灯をともす町：地図で遊ぶ「だれが、どこへ」の計算。画面なし。決まりは world.js、会話は talk.js、画面は page.js
// const g = create(seed) か load(保存)。毎コマ tick(g, 秒)、頼むのは send(g, だれ, どこ)、朝へは sleep(g)、留守の分は away(g, 現実の時間)
// 起きた事は g.ev にたまる（画面が取り出す）：{ k:'scene'|'talk'|'say'|'lit'|'morning'|'house'|'gift' … }
// 保存は save(g) の形だけ。3Dの町も、この形をそのまま読む。場所の名前（PLACES の鍵）を、3Dの町の場所に結びつける
'use strict';
import { random, person, JOBS, ALL, HOURS, like, best, GOODS, STRESS, HOME, level, hear, sign, quality, CHAT, meet, tired, step, settle } from './world.js';
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
export const SEC = 5, WAKE = 7, NIGHT = 22, CAP = 72, V = 1; // 町の1時間＝遊んでいる時の5秒。いない間は現実と同じ速さで、上限は3日分

// ---- 場所。x・y は地図の 0〜100。dark＝はじめは暗い土地
export const PLACES = {
  square: { x: 48, y: 61, r: 17 }, inn: { x: 33, y: 71, r: 13, n: ['宿', 'Inn'], act: 'rest' }, shop: { x: 63, y: 71, r: 14, n: ['店', 'Shop'], act: 'shop' }, bath: { x: 66, y: 54, r: 14, n: ['湯屋', 'Bathhouse'], act: 'rest', ease: 1.6 },
  depot: { x: 27, y: 55, r: 13, n: ['荷物置き場', 'Depot'], act: 'carry' }, works: { x: 43, y: 45, r: 13, n: ['灯の工房', 'Lamp works'], act: 'make' }, beach: { x: 48, y: 82, r: 16, n: ['海べ', 'Beach'], act: 'free', ease: 1.4 },
  roof: { x: 27, y: 36, r: 11, n: ['夜明けの屋根', 'Dawn roof'], act: 'roof' }, plot: { x: 73, y: 36, r: 12, n: ['家の土地', 'House plot'], act: 'plot' }, hill: { x: 55, y: 24, r: 14, n: ['坂の上', 'Hilltop'], act: 'free', ease: 1.4 },
  cove: { x: 86, y: 80, r: 17, n: ['入り江', 'Cove'], act: 'rest', ease: 1.7, dark: 1 }, grove: { x: 12, y: 18, r: 18, n: ['林', 'Grove'], act: 'rest', ease: 1.7, dark: 1 }, ridge: { x: 86, y: 13, r: 17, n: ['風の丘', 'Windy ridge'], act: 'rest', ease: 1.7, dark: 1 }
};
export const DARK = ['cove', 'grove', 'ridge'];
export const ROADS = [['square', 'inn'], ['square', 'shop'], ['square', 'bath'], ['square', 'depot'], ['square', 'works'], ['square', 'beach'], ['inn', 'beach'], ['works', 'hill'], ['bath', 'plot'], ['plot', 'hill'], ['works', 'roof'], ['depot', 'roof'], ['shop', 'cove'], ['roof', 'grove'], ['hill', 'ridge']];
const LINK = {}; for (const [a, b] of ROADS) { (LINK[a] = LINK[a] || []).push(b); (LINK[b] = LINK[b] || []).push(a); }
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
function road(a, b) { const D = { [a]: 0 }, from = {}, open = new Set([a]); while (open.size) { const k = [...open].sort((x, y) => D[x] - D[y])[0]; open.delete(k); if (k === b) break; for (const n of LINK[k]) { const d = D[k] + dist(PLACES[k], PLACES[n]); if (D[n] == null || d < D[n]) { D[n] = d; from[n] = k; open.add(n); } } } const R = [b]; while (R[0] !== a) R.unshift(from[R[0]]); return R; }

// ---- 町の仲間。全員、大人。始める人（sou）、最初に出会う人（shino）、前からの3人。home＝みんなの家への希望（HOME の with の分だけ使う）
const TEAM = [
  { id: 'sou', ja: 'マビド', en: 'Mabido', base: 'sou', color: '#2f6fd6', bed: 'inn', at: 'square', temper: { sense: 0.6, force: 0.25, speed: 0.2, settle: 0.35, move: 0.5, people: 0.45, fresh: 0.3 } },
  { id: 'shino', ja: 'ソメバ', en: 'Someba', base: 'shino', color: '#d8452b', bed: 'bath', at: 'bath', temper: { sense: 0.45, force: 0.4, speed: 0.25, settle: 0.85, move: 0.35, people: 0.6, fresh: 0.2 }, order: 'carry', stress: 0.6, home: { window: 'sea' } },
  { id: 'nagi', ja: 'ネセマ', en: 'Nesema', base: 'nagi', color: '#0f8f86', bed: 'works', at: 'works', temper: { sense: 0.85, force: 0.3, speed: 0.15, settle: 0.2, move: 0.35, people: 0.3, fresh: 0.45 }, home: { garden: 'flower' } },
  { id: 'ren', ja: 'ビモナ', en: 'Bimona', base: 'ren', color: '#b26a00', bed: 'depot', at: 'depot', temper: { sense: 0.55, force: 0.9, speed: 0.9, settle: 0.85, move: 0.9, people: 0.9, fresh: 0.9 }, home: { front: 'shop' } },
  { id: 'kaya', ja: 'カピマ', en: 'Kapima', base: 'kaya', color: '#7a4bc2', bed: 'inn', at: 'inn', temper: { sense: 0.6, force: 0.15, speed: 0.6, settle: 0.25, move: 0.75, people: 0.5, fresh: 0.2 } }
];
export const by = (g, id) => g.people.find((p) => p.id === id);
const fresh = () => ({ earn: 0, trip: [], home: [], off: [], lit: [], near: null });
export function create(seed = 1) {
  const g = { v: V, seed, hour: 10, hikari: 0, done: [], people: TEAM.map((t) => person({ order: null, ...t, x: PLACES[t.at].x, y: PLACES[t.at].y })), lit: [], lamp: {}, land: {}, goods: {}, home: null, date: { day: -1, n: 0 }, log: fresh(), ev: [] };
  const b = by(g, 'shino'); b.x = 57; b.y = 57.5; b.at = null; for (const p of g.people) { idle(p); p.job = p.order || (p.id === 'sou' ? null : best(p)); if (p.id === 'sou' || p === b) p.task = { k: 'hold' }; } return g; // hold＝出会うまで、2人は道で待っている
}
export const day = (g) => Math.floor(g.hour / 24), clock = (g) => g.hour % 24;
const rnd = (g) => { g.seed = (Math.imul(g.seed, 1103515245) + 12345) & 0x7fffffff; return random(g.seed)(); };
const idle = (p) => { p.task = null; p.path = null; p.wait = 0; p.hrs = 0; };
export const team = (g) => (g.done.includes('walk') ? g.people.map((p) => p.id) : ['sou']); // はじめは1人。坂の上へ行ったあと、みんなに頼める
export const workplace = (p, job) => (job === 'shop' ? (p.id === 'shino' ? 'bath' : 'shop') : job === 'carry' ? 'depot' : 'works'); // ソメバの店番は、湯屋の番
export const jobOf = (p, at) => (at === 'bath' && p.id === 'shino' ? 'shop' : JOBS[PLACES[at].act] ? PLACES[at].act : null);
const bed = (g, p) => (g.home ? 'plot' : p.bed); // 家が建ったら、みんなそこで眠る
const gone = (g) => g.people.find((p) => p.away); // 旅に出ている人。みんなで決める事は、帰るまで待つ
const nearest = (p) => Object.keys(PLACES).filter((k) => LINK[k]).sort((a, b) => dist(PLACES[a], p) - dist(PLACES[b], p))[0];
const spot = (k, p) => { const P = PLACES[k], i = TEAM.findIndex((t) => t.id === p.id), a = (i - 2) * 0.62; return { x: P.x + Math.sin(a) * 5.4, y: P.y + 3.4 + Math.cos(a) * 1.6 }; }; // 同じ場所でも重ならない立ち位置
function walk(p, to, via) { const from = p.at || nearest(p), R = via ? [...road(from, via), ...road(via, to).slice(1)] : road(from, to); p.path = [...(p.at ? R.slice(1) : R).map((k) => ({ x: PLACES[k].x, y: PLACES[k].y })), spot(to, p)]; p.to = to; if (p.path.length > 1) p.path.splice(-2, 1); p.at = null; }
export const open = (g, k) => !PLACES[k].dark || g.lit.includes(k);

// ---- 頼む。返り { ok, say }。say は言葉の鍵（page.js の SAY）。いやな時は、ことわる。返事の間（p.wait 秒）は、つかれた人ほど長い
export function send(g, id, where) {
  const p = by(g, id), no = (say, o) => { talk(g, p, say, o); return { ok: false, say, ...o }; }; if (!p || p.away || !team(g).includes(id)) return { ok: false, say: null };
  const s = sign(p), go = (task, say, o = {}) => { p.task = { ...task, asked: true }; p.hrs = 0; p.path = null; p.wait = 0.35 + s.wait * 1.2; talk(g, p, level(p) >= 2 && !s.leave ? 'slow' : say, { ...o, late: p.wait }); return { ok: true, say }; };
  const q = by(g, where); if (q) { // 人に会いに行く
    if (q === p) return { ok: false, say: null }; if (q.away) return no('trip', { who: q.id }); if (level(p) >= 4) { rest(g, p); return no('refuse'); } return go({ k: 'visit', who: q.id }, 'visit', { who: q.id }); }
  const P = PLACES[where]; if (!P || !P.act) return { ok: false, say: null }; const job = jobOf(p, where);
  if (!open(g, where)) { // 暗い土地に、灯をともしに行く
    if (level(p) >= 3) { rest(g, p); return no('refuse'); } const with_ = g.people.some((x) => x !== p && x.task && x.task.k === 'light' && x.task.at === where); if (p.temper.fresh < 0.25 && !with_) return no('alone');
    if (!g.lamp[where]) { if (g.hikari < GOODS.lamp.price) return no('short', { n: Math.ceil(GOODS.lamp.price - g.hikari) }); g.hikari -= GOODS.lamp.price; g.lamp[where] = { p: 0 }; } return go({ k: 'light', at: where }, 'light'); }
  if (job) { if (level(p) >= 4) { rest(g, p); return no('refuse'); } p.order = job; p.job = job; if (p.worked >= HOURS) return no('tomorrow'); return go({ k: 'work', at: where }, like(p, job) < -0.25 ? 'hmm' : like(p, job) > 0.25 ? 'glad' : 'yes'); }
  if (where === 'plot' && !g.home) { if (!g.done.includes('roof')) return no('plot'); if (gone(g)) return no('trip', { who: gone(g).id }); if (g.hikari < GOODS.house.price) return no('short', { n: Math.ceil(GOODS.house.price - g.hikari) }); g.ev.push({ k: 'house' }); return { ok: true, say: null }; }
  if (where === 'roof' && !g.done.includes('roof') && (id === 'sou' || id === 'shino')) { const a = by(g, 'sou'), b = by(g, 'shino'); if (gone(g)) return no('trip', { who: gone(g).id }); if (step(a, b, g.done) === 'roof') { g.ev.push({ k: 'scene', id: 'roof' }); return { ok: true, say: null }; } if (g.done.includes('tired')) { g.ev.push({ k: 'talk', id: 'think' }); return { ok: false, say: null }; } }
  return go({ k: 'free', at: where, until: 3 }, 'rest');
}
export function free(g, id) { const p = by(g, id); p.order = null; p.job = level(p) >= 2 ? null : best(p); if (!p.away) idle(p); talk(g, p, 'free'); } // まかせる
const talk = (g, p, say, o = {}) => g.ev.push({ k: 'say', id: p.id, say, late: o.late || 0, ...o });
function rest(g, p) { p.order = null; p.job = null; idle(p); p.task = { k: 'free', at: bed(g, p), until: 6 }; }

// ---- 買う（差し入れ、浮き舟、自分の店）。灯は暗い土地へ行く時、家は土地をえらんだ時
export function buy(g, k) { const price = GOODS[k].price; if (g.hikari < price || !can(g, k)) return false; g.hikari -= price; g.goods[k] = (g.goods[k] || 0) + 1; if (k === 'store') g.ev.push({ k: 'talk', id: 'store' }); return true; }
export const can = (g, k) => ({ snack: !g.goods.snack && g.done.includes('walk'), boat: !g.goods.boat && g.lit.includes('cove'), store: !g.goods.store && g.lit.includes('ridge') && g.done.includes('lamp') }[k] || false);

// ---- 1コマ
export function tick(g, dt) {
  const dh = dt / SEC; g.hour += dh; const h = clock(g), full = crew(g);
  for (const p of g.people) {
    if (p.away) continue; if (p.wait > 0) { p.wait -= dt; continue; }
    if (p.path) { move(g, p, dt); continue; } if (!p.task) decide(g, p, h);
    const T = p.task; if (!T || T.k === 'hold') continue; if (T.k === 'visit') { chase(g, p, dt); continue; }
    if (p.at !== T.at) { const s = sign(p); walk(p, T.at, s.tour && !T.asked && rnd(g) < s.tour * 2 ? 'beach' : null); continue; } // つかれると、寄り道をする
    if (T.k === 'work') { if ((p.worked || 0) >= HOURS) { idle(p); continue; } work(g, p, dh, full); }
    else if (T.k === 'light') light(g, p, dh); else if (T.k !== 'stroll') { ease(g, p, dh); p.hrs += dh; if (p.hrs >= T.until) idle(p); }
  }
}
const crew = (g) => { const on = g.people.filter((p) => !p.away && p.task && p.task.k === 'work' && p.at === p.task.at); return Object.keys(JOBS).every((j) => on.some((p) => p.job === j)) ? ALL : 1; };
// 灯のともった土地は、いなかのままか、まちにするか。どちらも正解で、いつでもかえられる。いなか＝よく休める、まち＝人とお礼が早くふえるが、少しつかれやすい（静かな所が好きな人ほど）
export const LAND = { rural: { more: 0.09, ease: 1.35, sleep: 0.3, work: 0, folk: 2, days: 2 }, town: { more: 0.13, ease: 1, sleep: 0, work: 0.004, folk: 3, days: 1 } };
export const settleLand = (g, k, kind) => { if (!PLACES[k].dark || !g.lit.includes(k) || !LAND[kind]) return false; g.land[k] = { kind, day: g.land[k] ? g.land[k].day : day(g) }; return true; };
export const folk = (g, k, d = day(g)) => { const L = g.land[k]; return L ? Math.max(0, Math.min(LAND[L.kind].folk, Math.floor((d - L.day) / LAND[L.kind].days))) : 0; }; // ひっこしてきた人の数
const sum = (g, f) => g.lit.reduce((s, k) => s + (g.land[k] ? LAND[g.land[k].kind][f] : f === 'more' ? 0.09 : 0), 0), more = (g) => 1 + sum(g, 'more');
function work(g, p, dh, full) { const k = like(p, p.job), e = JOBS[p.job].pay * quality(p, p.job) * full * more(g) * dh; g.hikari += e; g.log.earn += e; p.worked = (p.worked || 0) + dh; p.stress = clamp(p.stress + dh * (sum(g, 'work') * 2 * p.temper.sense + STRESS.work + STRESS.hate * Math.max(0, -k) - STRESS.love * Math.max(0, k))); if (level(p) >= 4) p.full = true; }
function ease(g, p, dh) { const pals = g.people.some((q) => q !== p && !q.away && q.at === p.at && q.at); p.stress = clamp(p.stress - dh * (STRESS.rest * (PLACES[p.at].ease || 1) * (g.land[p.at] ? LAND[g.land[p.at].kind].ease : 1) + (pals ? STRESS.friend * 0.5 : 0))); }
function light(g, p, dh) { const L = g.lamp[p.at], k = p.at; if (g.lit.includes(k)) return idle(p); L.p += dh / 3 * (1 + 0.4 * like(p, 'make') + 0.15 * Math.min(4, p.lit || 0)); p.stress = clamp(p.stress + dh * (0.02 + 0.05 * Math.max(0, 0.6 - p.temper.fresh))); if (L.p < 1) return; g.lit.push(k); g.log.lit.push(k); const T = g.people.filter((q) => q.task && q.task.k === 'light' && q.task.at === k); for (const q of T) { q.lit = (q.lit || 0) + 1; for (const r of T) if (q.id < r.id) meet(q, r, 0.06); idle(q); q.task = { k: 'free', at: k, until: 1.5 }; } g.ev.push({ k: 'lit', at: k, who: T.map((q) => q.id) }); }
function decide(g, p, h) {
  if (h >= 20.5 || h < WAKE) { p.task = { k: 'free', at: bed(g, p), until: 9 }; return; }
  if (p.job && (p.worked || 0) < HOURS && h >= 8 && h < 17) { p.task = { k: 'work', at: workplace(p, p.job) }; return; }
  const t = p.temper, L = [['beach', 0.4 + t.sense * 0.4], ['hill', 0.2 + t.move * 0.5], ['bath', 0.3 + t.people * 0.4 + (level(p) >= 2 ? 0.6 : 0)], ['shop', t.people * 0.5], [p.bed, 0.7 - t.move * 0.4], ...g.lit.map((k) => [k, 0.3 + t.fresh * 0.4])]; let x = rnd(g) * L.reduce((s, a) => s + a[1], 0); p.task = { k: 'free', at: L.find((a) => (x -= a[1]) <= 0)?.[0] || 'beach', until: 1.5 + rnd(g) * 2 };
}
export const pace = (g, p) => 7.5 * (0.85 + 0.3 * p.temper.move) * (1 - 0.13 * level(p) + (sign(p).ahead ? 0.25 : 0)) * (g.goods.boat ? 1.5 : 1);
function move(g, p, dt) { let d = pace(g, p) * dt; while (d > 0 && p.path.length) { const q = p.path[0], L = dist(p, q); if (L <= d) { p.x = q.x; p.y = q.y; p.path.shift(); d -= L; } else { p.x += (q.x - p.x) / L * d; p.y += (q.y - p.y) / L * d; d = 0; } } if (!p.path.length) { p.path = null; p.at = p.to; if (p.task && p.task.k === 'stroll' && p.lead) { p.lead = false; g.ev.push({ k: 'scene', id: 'walk' }); } } }
function chase(g, p, dt) { const q = by(g, p.task.who); if (q.away) return idle(p); const L = dist(p, q); if (L < 5.5) return found(g, p, q); const k = nearest(q), via = p.at || nearest(p); if (L > 16 && k !== via) { if (!p.leg || !p.leg.length || p.goal !== k) { p.goal = k; p.leg = road(via, k); } const t = PLACES[p.leg[0]]; if (dist(p, t) < 0.6) p.leg.shift(); toward(g, p, t, dt); } else { p.leg = null; toward(g, p, q, dt); } p.at = null; }
function toward(g, p, t, dt) { const L = dist(p, t) || 1, d = Math.min(L, pace(g, p) * 1.25 * dt); p.x += (t.x - p.x) / L * d; p.y += (t.y - p.y) / L * d; }

// ---- 会えた。マビドとソメバは、今日できる場面があれば、それが始まる
function found(g, p, q) {
  p.leg = null; idle(p); p.task = { k: 'free', at: q.at || nearest(q), until: 1 }; p.at = q.at; const pair = [p.id, q.id].sort().join() === 'shino,sou'; if (!pair) { const heavy = level(q) >= 2, ok = hear(q, day(g)); hear(p, day(g)); meet(p, q, 0.05); if (heavy && ok && q.order && like(q, q.order) < 0) { q.order = null; q.job = best(q); g.ev.push({ k: 'talk', id: 'heard', who: q.id, from: p.id }); } else g.ev.push({ k: 'talk', id: heavy ? 'heavy' : 'fine', who: q.id, from: p.id }); return; }
  const a = by(g, 'sou'), b = by(g, 'shino'); if (g.date.day !== day(g)) g.date = { day: day(g), n: 0 }; if (g.date.n >= 2) { g.ev.push({ k: 'talk', id: 'no' }); return; }
  const k = step(a, b, g.done); if (k === 'walk') { stroll(g, a, b); return; } if (k === 'tired') tired(b); if (k === 'meet' || k === 'tired') { g.ev.push({ k: 'scene', id: k }); return; }
  close(g); if (hear(b, day(g))) b.stress = clamp(b.stress); if (g.goods.snack) { g.goods.snack--; meet(a, b, 0.02); g.ev.push({ k: 'talk', id: 'snack' }); } else g.ev.push({ k: 'talk', id: 'chat' });
}
function stroll(g, a, b) { for (const p of [a, b]) { idle(p); p.task = { k: 'stroll', at: 'hill' }; walk(p, 'hill'); } a.lead = true; }
const close = (g) => { if (g.date.day !== day(g)) g.date = { day: day(g), n: 0 }; meet(by(g, 'sou'), by(g, 'shino'), CHAT / (g.date.n ? 2 : 1)); g.date.n++; };
// 場面が終わった。pick＝tired の選び。画面が、会話を最後まで見せてから呼ぶ
export function finish(g, k, pick) {
  const a = by(g, 'sou'), b = by(g, 'shino'); if (g.done.includes(k)) return; if (k === 'tired' && pick === 'miss') { g.date.n++; return; }
  if (k === 'meet') { a.rel.shino = b.rel.sou = 0.3; idle(b); } if (k !== 'home' && k !== 'lamp') close(g); for (const p of [a, b]) if (p.task && p.task.k === 'stroll') { idle(p); p.task = { k: 'free', at: 'hill', until: 1.5 }; }
  if (k === 'tired') { hear(b, day(g)); b.order = null; b.job = 'shop'; } if (k === 'roof') dawn(g); g.done.push(k);
}
// 家を1つずつ決める。mine＝{ window, garden, front }。返り＝それぞれ、どう決まったか
export function decideHome(g, mine) { if (g.home || g.hikari < GOODS.house.price) return null; const out = []; let gave = false; const H = {}; for (const k of ['window', 'garden', 'front']) { const r = settle(k, mine[k], by(g, HOME[k].with), gave); gave = r.how === 'you'; H[k] = r.pick; out.push({ k, mine: mine[k], ...r }); } g.hikari -= GOODS.house.price; g.home = H; finish(g, 'home'); g.hour = day(g) * 24 + Math.max(clock(g), 19); for (const p of g.people) { if (p.away) continue; idle(p); p.at = 'plot'; Object.assign(p, spot('plot', p)); p.task = { k: 'free', at: 'plot', until: 9 }; } return out; }

// ---- 眠る・いない間。1時間ずつ、まとめて進める。体は動かさない
function coarse(g, n) {
  for (let i = 0; i < n; i++) { g.hour = Math.floor(g.hour) + 1; const h = clock(g); if (h === WAKE) morning(g); const on = g.people.filter((p) => !p.away && p.job && (p.worked || 0) < HOURS && h >= 9 && h < 17), full = Object.keys(JOBS).every((j) => on.some((p) => p.job === j)) ? ALL : 1;
    for (const p of g.people) { if (p.away) continue; if (on.includes(p)) work(g, p, Math.min(1, HOURS - (p.worked || 0)), full); else if (h >= NIGHT || h < WAKE) p.stress = clamp(p.stress - STRESS.sleep * (1 + sum(g, 'sleep'))); else { p.stress = clamp(p.stress - (p.job ? STRESS.free : STRESS.rest)); if (rnd(g) < 0.2) { const q = g.people[Math.floor(rnd(g) * g.people.length)]; if (q !== p && !q.away) { const story = [p.id, q.id].sort().join() === 'shino,sou'; if (!story || g.done.includes('meet')) { meet(p, q, story ? 0.004 : 0.012); g.log.near = [p.id, q.id]; } } } } } }
}
function morning(g) { // 朝、その日どうするかを自分で決める
  for (const p of g.people) { p.worked = 0; if (p.away) { if (--p.away) continue; p.stress = STRESS.back; p.off = 0; p.full = false; g.log.home.push(p.id); }
    if (p.full) { p.full = false; p.job = null; if (++p.off >= STRESS.days) { p.away = STRESS.trip; p.order = null; g.log.trip.push(p.id); } else g.log.off.push(p.id); continue; }
    if (p.stress < STRESS.sign[0]) p.off = 0; p.job = p.id === 'sou' && !team(g).includes('shino') ? p.order : p.order || (p.stress > 0.55 ? null : best(p)); }
}
function wake(g, from) { for (const p of g.people) { idle(p); p.at = bed(g, p); Object.assign(p, spot(p.at, p)); } const L = g.log; g.log = fresh(); g.ev.push({ k: 'morning', lines: lines(g, L), days: day(g) - from }); }
const toMorning = (g) => { const h = clock(g); return Math.max(1, Math.ceil((h < WAKE ? WAKE : WAKE + 24) - Math.floor(h))); };
export function sleep(g) { const d = day(g); coarse(g, toMorning(g)); wake(g, d); }
export function dawn(g) { coarse(g, toMorning(g)); g.log = fresh(); for (const p of g.people) { idle(p); p.at = p.away ? bed(g, p) : 'roof'; Object.assign(p, spot(p.at, p)); if (p.at === 'roof') p.task = { k: 'free', at: 'roof', until: 0.8 }; } }
export function away(g, hours) { const n = Math.min(CAP, Math.floor(hours)); if (!(n >= 1)) return false; const d = day(g); coarse(g, n); if (clock(g) !== WAKE) coarse(g, toMorning(g)); wake(g, d); return true; }
// 朝の3行：1 手に入った物、2 人、3 町か、つかれのようす（数は言わない）。[鍵, 値] で返し、言葉は画面が作る
function lines(g, L) {
  const w = g.people.filter((p) => !p.away && level(p) >= 2).sort((a, b) => b.stress - a.stress)[0], n = Math.round(L.earn), came = g.lit.find((k) => folk(g, k) > folk(g, k, day(g) - 1));
  return [n ? ['earn', { n }] : ['none', {}], L.home[0] ? ['home', { a: L.home[0] }] : g.done.includes('lamp') && !L.near ? ['two', {}] : L.near ? ['near', { a: L.near[0], b: L.near[1] }] : ['calm', {}], L.trip[0] ? ['trip', { a: L.trip[0] }] : L.off.length ? ['off', { a: L.off.at(-1) }] : w ? [level(w) >= 3 ? 'tour' : 'quiet', { a: w.id }] : came ? ['came', { at: came }] : L.lit[0] ? ['lit', { at: L.lit.at(-1) }] : ['ok', {}]];
}

// ---- いま、やること。1つだけ。[言葉の鍵, 光らせる場所か人, 値]
export function goal(g) {
  const a = by(g, 'sou'), b = by(g, 'shino'), D = g.done, today = g.date.day === day(g) ? g.date.n : 0, k = step(a, b, D), night = clock(g) >= 19, on = g.people.find((p) => p.task && p.task.k === 'light'); if (!D.includes('meet')) return ['meet', 'shino']; if (on) return ['watch', on.task.at, { a: on.id }]; if (b.away || a.away) return ['trip', null];
  if (!D.includes('walk')) return ['walk', 'shino']; if (!D.includes('roof') && k === 'roof') return gone(g) ? ['trip', null] : ['roof', 'roof']; if (!D.includes('tired')) { if (!a.order && !night) return ['work', 'shop']; return today < 2 && k === 'tired' ? ['see', 'shino'] : ['sleep', null]; }
  if (!D.includes('roof')) return today < 2 && !night ? ['more', 'shino'] : g.hikari >= GOODS.lamp.price && g.lit.length < 1 && !night ? ['dark', DARK.find((x) => !g.lit.includes(x))] : ['sleep', null];
  if (!g.home) return g.hikari >= GOODS.house.price && gone(g) ? ['trip', null] : g.hikari >= GOODS.house.price ? ['house', 'plot'] : ['save', null, { n: Math.ceil(GOODS.house.price - g.hikari) }];
  if (g.lit.length < DARK.length) return g.hikari >= GOODS.lamp.price || DARK.some((x) => g.lamp[x] && !open(g, x)) ? ['dark', DARK.find((x) => !open(g, x) && g.lamp[x]) || DARK.find((x) => !open(g, x))] : ['save', null, { n: Math.ceil(GOODS.lamp.price - g.hikari) }];
  return !g.goods.store ? (g.hikari >= GOODS.store.price ? ['store', null] : ['store', null, { n: Math.ceil(GOODS.store.price - g.hikari) }]) : ['end', null];
}

// ---- 保存。端末の中だけ
export const save = (g, now) => JSON.stringify({ ...g, ev: [], now });
export function load(s) { let d; try { d = JSON.parse(s); } catch (e) { return null; } if (!d || d.v !== V || !Number.isFinite(d.hour) || !Number.isFinite(d.hikari) || !Array.isArray(d.people)) return null; const g = create(d.seed || 1); for (const k of ['seed', 'hour', 'hikari', 'done', 'lit', 'lamp', 'land', 'goods', 'home', 'date', 'log']) if (d[k] != null) g[k] = d[k]; if (g.goods.flower) { g.goods.snack = g.goods.flower; delete g.goods.flower; } for (const p of g.people) { const q = d.people.find((x) => x && x.id === p.id); if (!q) continue; for (const k of ['order', 'job', 'stress', 'off', 'away', 'rel', 'worked', 'heard', 'lit', 'full']) if (q[k] !== undefined) p[k] = q[k]; if (Number.isFinite(q.x) && Number.isFinite(q.y)) { p.x = q.x; p.y = q.y; p.at = PLACES[q.at] ? q.at : null; } if (g.done.includes('meet')) idle(p); } return g; }
