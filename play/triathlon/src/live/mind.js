// 次にすることを、自分で決める所。画面・体の動きは知らない。node でも動く
// やり方：できることを並べ、「いま、どれだけうれしいか」を点にする。点は、おなか・つかれなどの足りなさ、好き、めずらしさ、時間、近さの足し算で、足した理由を残す
// 約束・仕事・眠りは段（rank）を上げて先にする。同じ段では、点の高い物の中から、点に合わせてくじで選ぶ（いつも同じにならない）
'use strict';
export const DAY = 1440, NEEDS = ['energy', 'food', 'water', 'people', 'play', 'quiet'];
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), U = (x) => 1 - (1 - clamp(x, 0, 1)) ** 2.4; // 足りない時ほど、少しの足しでうれしい
const HEAVY = { energy: 1.2, food: 1.3, water: 0.9, people: 1, play: 0.9, quiet: 0.8 };
export const hourOf = (min) => ((min % DAY) + DAY) % DAY, dayOf = (min) => Math.floor(min / DAY) % 7;

// できること。gain＝終わった時に足される量、dur＝かかる分、hours＝できる時間、like＝people.js の taste、tag＝場所の種類（なければ家）
export const ACTS = {
  eat: { name: 'ごはんを食べる', home: 1, dur: [25, 40], gain: { food: 0.75, water: 0.4 }, again: 1 },
  water: { name: '水を飲む', home: 1, dur: [4, 6], gain: { water: 0.7 }, again: 1 },
  sip: { name: '外で水を飲む', tag: 'tap', dur: [2, 4], gain: { water: 0.6 }, again: 1 },
  rest: { name: '家で休む', home: 1, dur: [30, 60], gain: { energy: 0.12, quiet: 0.5 } },
  bath: { name: 'おふろに入る', home: 1, dur: [20, 35], hours: [1110, 1350], gain: { quiet: 0.35, energy: 0.08 }, once: 1 },
  radio: { name: 'ラジオを聞く', home: 1, dur: [20, 45], hours: [1080, 1380], gain: { quiet: 0.2, play: 0.15 } },
  picnic: { name: '外でおにぎりを食べる', tag: 'sit', like: 'sit', dur: [25, 35], hours: [600, 1110], gain: { food: 0.55, quiet: 0.2 }, again: 1 },
  tea: { name: 'むぎ茶を飲む', here: 1, bag: 'mugicha', dur: [4, 6], gain: { water: 0.6 }, again: 1 },
  buy: { name: '買い物をする', tag: 'shop', dur: [6, 11], hours: [420, 1200], gain: {} },
  swim: { name: '泳ぐ', tag: 'swim', like: 'swim', dur: [30, 50], hours: [330, 1110], gain: { play: 0.65, quiet: 0.35, energy: -0.12 }, sport: 1 },
  run: { name: '走る', loop: 1, like: 'run', dur: [25, 45], hours: [300, 1200], gain: { play: 0.6, energy: -0.12 }, sport: 1 },
  ride: { name: '自転車で知らない道へ行く', loop: 1, like: 'explore', dur: [35, 60], hours: [330, 1200], gain: { play: 0.6, energy: -0.1 }, sport: 1 },
  sea: { name: '海を見る', tag: 'sea', like: 'sea', dur: [20, 40], hours: [300, 1230], gain: { quiet: 0.45, play: 0.12 } },
  sit: { name: 'すわって休む', tag: 'sit', like: 'sit', dur: [15, 30], hours: [360, 1260], gain: { quiet: 0.32, energy: 0.06 } },
  read: { name: 'はり紙を読む', tag: 'read', like: 'read', dur: [8, 15], hours: [360, 1200], gain: { play: 0.18 } },
  ball: { name: 'ボールで遊ぶ', tag: 'ball', like: 'ball', dur: [18, 35], hours: [420, 1110], gain: { play: 0.45, energy: -0.06 }, sport: 1 },
  shrine: { name: '神社へ行く', tag: 'shrine', like: 'shrine', dur: [10, 18], hours: [330, 1140], gain: { quiet: 0.28 } },
  view: { name: '景色をながめる', tag: 'far', like: 'explore', dur: [12, 25], hours: [330, 1230], gain: { quiet: 0.25, play: 0.15 } },
  plant: { name: '花の種をまく', tag: 'plant', like: 'plant', bag: 'seed', dur: [12, 18], hours: [360, 1140], gain: { play: 0.25 } },
  tend: { name: '花に水をやる', tag: 'plant', like: 'plant', dur: [6, 10], hours: [330, 1140], gain: { play: 0.15 } },
  visit: { name: '会いに行く', friend: 1, dur: [6, 12], hours: [420, 1230], gain: { people: 0.45 }, again: 1 },
  sleep: { name: '眠る', home: 1, dur: [60, 600], gain: {}, again: 1 },
  // 仕事と約束。段が上の物
  keep: { name: '棚の店番をする', tag: 'shop', job: 1 }, train: { name: '電車で仕事へ行く', tag: 'station', job: 1 }, carry: { name: '荷物をくばる', tag: 'shop', job: 1 },
  meet: { name: '約束の場所へ行く', job: 1 }, asked: { name: '気になった所へ行く' }, wait: { name: '立ち止まる' }, talk: { name: '話す' }
};
export const TOGETHER = { run: { name: 'いっしょに走る', like: 'run' }, sea: { name: 'いっしょに海を見る', like: 'sea', dur: 35 }, ball: { name: 'いっしょにボールで遊ぶ', like: 'ball', dur: 30 }, swim: { name: 'いっしょに泳ぐ', like: 'swim', dur: 35 }, tea: { name: 'いっしょにむぎ茶を飲む', like: 'sit', dur: 25 } };

// 今日の仕事（休みなら null）
export const shift = (p, min) => { const w = p.D.work, d = Math.floor(min / DAY); return w && w.days.includes(dayOf(min)) ? { kind: 'work', act: w.act, at: d * DAY + w.from, to: d * DAY + w.to, id: 'w' + d } : null; };
// これから行く仕事と約束。早い順
export function duties(T, p) {
  const L = T.dates.filter((d) => d.who.includes(p.id) && !d.end && T.min < d.at + 60).map((d) => ({ kind: 'date', act: 'meet', at: d.at, to: d.at + d.dur, id: d.id, date: d }));
  for (const m of [T.min, T.min + DAY]) { const s = shift(p, m); if (s && T.min < s.to - 30 && !p.done.includes(s.id)) L.push(s); } return L.sort((a, b) => a.at - b.at);
}
const placeOf = (T, p, d) => (d.kind === 'date' ? d.date.spot : T.byTag(ACTS[d.act].tag)[0].id);
// 出る時刻＝始まり − 道のり − 早く着くくせ
export const leaveAt = (T, p, d) => d.at - T.travel(p, placeOf(T, p, d), true) - (d.kind === 'date' ? p.D.early : Math.min(12, p.D.early));

// 相手は、いまどこにいそうか。見た所か、いつもの仕事場。分からなければ null（本当の居場所は使わない）
export function guess(T, p, o) {
  const s = p.seen[o.id]; if (s && T.min - s.at < 45 && !s.gone) return { spot: s.spot, sure: 0.75 };
  const w = o.D.work, h = hourOf(T.min); if (w && !w.away && w.act === 'keep' && w.days.includes(dayOf(T.min)) && h > w.from + 10 && h < w.to - 20) return { spot: T.byTag('shop')[0].id, sure: 0.85 };
  if (s && s.gone && T.min - s.gone < 240) return null; if (h > 420 && h < 1230 && !(w && w.away && w.days.includes(dayOf(T.min)) && h < w.to + 30)) return { spot: o.D.home, sure: 0.4 }; return null;
}

export function options(T, p) {
  const h = hourOf(T.min), L = [], D = p.D, n = p.need, duty = duties(T, p)[0], leave = duty ? leaveAt(T, p, duty) : 1e12;
  const late = h > D.bed || h < D.wake - 20;
  const push = (id, spot, o) => {
    const A = ACTS[id], s = spot && T.S[spot], parts = [], add = (why, v) => { if (v) parts.push({ why, v }); }; o = o || {};
    if (A.hours && (h < A.hours[0] || h > A.hours[1])) return; if (A.bag && !p.bag[A.bag]) return; if (s && s.id !== D.home && T.crowd(s.id, p.id) >= s.cap) return;
    const go = spot ? T.travel(p, spot) : 0; let dur = A.dur[0] + T.rand() * (A.dur[1] - A.dur[0]); const room = leave - T.min - go; if (id !== 'sleep' && room < dur) { if (room < A.dur[0] * 0.7) return; dur = room; } // 次の用事に間に合わない物は、選ばない
    if (A.sport && (n.energy < 0.3 || n.food < 0.2)) return; if (A.gain && A.gain.food && n.food > 0.6) return; if (A.once && p.last[id] != null && T.min - p.last[id] < 720) return; if (late && !A.home && !A.here) return;
    for (const k in A.gain) { const g = A.gain[k], v = (U(n[k] + g) - U(n[k])) * HEAVY[k] * (o.sure || 1); add(k, v); }
    if (A.like) add('like', (D.taste[A.like] || 0) * (D.taste[A.like] < 0 ? 1 : 0.55)); if (o.parts) for (const q of o.parts) add(...q);
    if (!A.home && !A.here && !A.friend) { const v = s ? p.went[s.id] : p.last[id]; add('new', 0.2 * (v == null ? 1 : clamp((T.min - v) / (3 * DAY), 0, 1))); }
    if ((id === 'sea' || id === 'view') && h > 1000 && h < 1130) add('evening', 0.2); if ((id === 'run' || id === 'swim') && h < 450) add('morning', 0.16);
    if (D.habit && D.habit.act === id && h > D.habit.from && h < D.habit.to) add('habit', 0.35); if (T.hot() > 0.6 && (id === 'swim' || id === 'tea' || id === 'water')) add('hot', 0.12 * T.hot()); if (T.hot() > 0.7 && (id === 'run' || id === 'ball')) add('hot', -0.2);
    const M = T.mood(p); if (M && M.m > 0.15 && A.friend && o.with === M.to) add('glad', 0.2 * M.m); if (M && M.m < -0.15 && D.soothe.includes(id)) add('hurt', -0.3 * M.m); // 気持ちは、その人の stay だけ残る
    if (D.lean === 'beside' && A.tag && ['sit', 'sea', 'picnic'].includes(id)) { const f = T.all.find((q) => q !== p && p.rel[q.id].near > 0.5 && p.seen[q.id] && p.seen[q.id].spot === spot && !p.seen[q.id].gone && T.min - p.seen[q.id].at < 45); if (f) add('beside', 0.25 * p.rel[f.id].near); }
    add('far', -0.0055 * Math.min(60, go)); const ago = p.last[id] == null ? 1e9 : T.min - p.last[id], soon = ago < (A.friend ? 60 : 45) && !(A.friend && p.act && p.act.with !== o.with), mul = soon ? 0 : A.again ? 1 : ago < 240 ? 0.25 : ago < 720 ? 0.6 : 1, old = p.last[id + '@' + spot], day = A.home || A.here || A.again || A.friend || old == null || T.min - old > 1800 ? 1 : 0.6; // さっきした事は、しばらくしない。きのう同じ所でした事は、少しあきる
    const v = parts.reduce((a, q) => a + q.v, 0) * mul * day * (o.mul || 1); if (v > 0.015) L.push({ id, spot, dur, parts, mul: mul * day, v, rank: o.rank || 0, ...(o.with ? { with: o.with } : {}), ...(o.item ? { item: o.item } : {}) });
  };
  for (const id in ACTS) {
    const A = ACTS[id]; if (A.job || !A.dur || id === 'sleep') continue; if (id === 'sip' && p.in) continue; if (A.here) push(id, null);
    else if (A.friend) { for (const o of T.all) if (o !== p) { const r = p.rel[o.id], g = guess(T, p, o); if (!g || T.min - r.last < 100) continue; const word = p.later.find((l) => l.to === o.id && l.at <= T.min), parts = [['friend', 0.22 * r.near]]; if (word) parts.push(['later', 0.35 * (0.4 + r.near) * clamp((T.min - word.at) / 600 + 0.5, 0.5, 1.4)]); push(id, g.spot, { with: o.id, sure: g.sure, parts, mul: g.sure }); } }
    else if (id === 'buy') { const it = wish(T, p); if (it) for (const s of T.byTag('shop')) push(id, s.id, { item: it.id, parts: [['want', it.v]] }); }
    else if (id === 'ride' && !D.ride) continue; else if (id === 'tend') { const dry = new Set(T.plants.filter((f) => f.by === p.id && T.min - f.wet > 900).map((f) => f.spot)); for (const spot of dry) push(id, spot, { parts: [['flower', 0.3]] }); } // 花がいくつあっても、行く所は1つ
    else if (A.loop) push(id, null); else if (A.home) push(id, D.home, id === 'eat' && n.food < 0.12 ? { rank: n.food < 0.06 ? 3 : 2 } : id === 'water' && n.water < 0.1 ? { rank: 3 } : {}); else for (const s of T.byTag(A.tag)) push(id, s.id, id === 'sip' && n.water < 0.1 ? { rank: 3 } : {});
  }
  // 眠り：眠い時刻と、つかれで決まる
  const sleepy = clamp((h > 720 ? h - D.bed : h + DAY - D.bed) / 90, -9, 1), night = h > 1140 || h < D.wake - 40; if (night && (sleepy > -0.8 || n.energy < 0.25)) L.push({ id: 'sleep', spot: D.home, dur: 600, mul: 1, v: 0.5 + sleepy, rank: sleepy > 0.3 || n.energy < 0.15 ? 3 : 0, parts: [{ why: 'energy', v: U(1) - U(n.energy) }, { why: 'night', v: 0.5 + Math.max(0, sleepy) }] });
  else if (n.energy < 0.12) L.push({ id: 'rest', spot: D.home, dur: 90, mul: 1, v: 1, rank: 3, parts: [{ why: 'energy', v: 1 }] });
  if (duty && T.min >= leave - 1) L.push({ id: duty.act, spot: placeOf(T, p, duty), dur: duty.to - duty.at, mul: 1, v: 1, rank: 5, duty, parts: [{ why: duty.kind === 'date' ? 'date' : 'work', v: 1 }] });
  return L;
}
// いま買いたい物（お金がたりる中で、いちばんほしい物）
export function wish(T, p) {
  let b = null; for (const g of T.goods) { if (g.yen > p.yen) continue; const i = p.D.want.indexOf(g.id), have = p.bag[g.id] || 0; let v = g.id === 'mugicha' ? (have ? 0 : 0.08 + 0.4 * (1 - p.need.water)) : i < 0 || p.own.includes(g.id) || have ? 0 : 0.34 - 0.06 * i; if (g.id === 'seed' && T.plants.some((f) => f.by === p.id)) v = 0; if (v > 0 && (!b || v > b.v)) b = { id: g.id, v }; } return b;
}
// くじの割合。いちばん上の段だけ、いちばんの点の55%より上だけを残す
export function odds(L) { if (!L.length) return []; const r = Math.max(...L.map((o) => o.rank)), A = L.filter((o) => o.rank === r), m = Math.max(...A.map((o) => o.v)), B = A.filter((o) => o.v >= m * 0.55), s = B.reduce((a, o) => a + o.v ** 3, 0); return B.map((o) => ({ o, p: o.v ** 3 / s })).sort((a, b) => b.p - a.p); }
export const reasons = (o) => { const q = o.parts.filter((x) => x.v > 0).sort((a, b) => b.v - a.v); return q.filter((x, i) => i < 2 && x.v > q[0].v * 0.45).map((x) => x.why); };
export function choose(T, p) {
  const O = odds(options(T, p));
  if (!O.length) { const d = duties(T, p)[0], room = d ? leaveAt(T, p, d) - T.min : 1e9; if (room < 14) return { id: d.act, spot: placeOf(T, p, d), dur: d.to - d.at, duty: d, parts: [], v: 1, rank: 5, why: [d.kind === 'date' ? 'date' : 'work'], also: [] }; return { id: 'rest', spot: p.D.home, dur: Math.min(40, Math.max(8, room - T.travel(p, p.D.home) * 2)), parts: [], v: 0.1, rank: 0, why: ['quiet'], also: [] }; } // できることがない時：用事が近ければ早めに出る。なければ家で休む
  let r = T.rand(), k = 0; while (k < O.length - 1 && (r -= O[k].p) > 0) k++; const c = O[k].o; return { ...c, why: reasons(c), p: O[k].p, also: O.filter((q) => q.o.id !== c.id).slice(0, 2).map((q) => ({ id: q.o.id, spot: q.o.spot, p: q.p, why: reasons(q.o) })) };
}
