// 町の人の長い時間の決まり：仕事、かくれたつかれ、仲のよさ、家の決め方。数字と決まりだけで、画面も通信もない。地図の画面（home.html）も、あとで3Dの町も、同じこの決まりと同じ保存を使う
'use strict';

const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));

export const random = (s) => () => { s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

// ---- 人。全員、大人。temper は気質の7つ（0〜1）
export const person = (o) => ({ adult: true, parents: [], elders: [], job: null, stress: 0.15, off: 0, away: 0, rel: {}, mate: null, wish: true, ...o });

// ---- 仕事3つ。1時間の「ひかり」（町の人のお礼が、数になった物）。はたらくのは1日5時間まで
export const JOBS = {
  shop: { name: ['店番', 'Shopkeeping'], pay: 20, like: { people: 1.4, sense: -0.5, move: -0.5 } },
  carry: { name: ['荷物くばり', 'Deliveries'], pay: 20, like: { move: 1.4, fresh: 0.4, people: -0.2 } },
  make: { name: ['灯づくり', 'Lamp making'], pay: 20, like: { sense: 1.2, move: -0.9, people: -0.5 } }
};
export const ALL = 1.2, HOURS = 5; // 3つの仕事に1人ずついる日は、みんなのひかりが1.2倍
// 好き（1）〜苦手（−1）
export const like = (p, job) => clamp(Object.entries(JOBS[job].like).reduce((s, [k, v]) => s + v * (p.temper[k] - 0.5), 0) * 1.6, -1, 1);
export const best = (p) => Object.keys(JOBS).sort((a, b) => like(p, b) - like(p, a))[0];

// ---- 使い道5つ。強くなる物はない。本物のお金では買えない
export const GOODS = {
  flower: { name: ['花たば', 'Bouquet'], price: 60 }, // 贈り物。仲が少し深まるきっかけ。恋の答えは変えない
  lamp: { name: ['町の灯', 'Town lamp'], price: 200 }, // 好きな道ばたに1つ立つ
  boat: { name: ['浮き舟', 'Float boat'], price: 400 }, // 車。2人まで
  house: { name: ['家', 'House'], price: 600 }, // 飾れる。だれかと暮らせる。2人で暮らす時は、2人で決める（settle）
  store: { name: ['自分の店', 'Your own shop'], price: 1800 } // 店番の人が、自分の作った物をならべる
};

// ---- かくれたつかれ。0〜1。画面にも、報告にも、数やゲージを出さない
export const STRESS = {
  work: 0.02, hate: 0.045, love: 0.018, // 仕事1時間：だれでも・苦手な分・好きな分
  sleep: 0.005, free: 0.013, rest: 0.022, friend: 0.016, mate: 0.02, // 1時間にやわらぐ分：眠る・好きなこと・休みの日・友人と・恋人と
  hear: 0.15, // 話を聞く（1日1回）
  sign: [0.3, 0.5, 0.7, 0.85], // サインの段
  days: 3, trip: 3, back: 0.2 // 元気にもどらないまま「今日は休む」がこの回数になったら旅へ、旅の日数、帰った時
};
export const level = (p) => STRESS.sign.filter((s) => p.stress >= s).length; // 0〜4
export const hear = (p, day) => { if (p.heard === day) return false; p.heard = day; p.stress = clamp(p.stress - STRESS.hear); return true; };
// サイン。段が上がるほど足されていく。breath＝息の速さの倍率、stoop＝肩の落ち、wait＝返事の間（秒を足す）、words＝口数の倍率、tour＝寄り道のわりあい、smile＝笑顔（−で消える）
export const STYLE = { nagi: { wait: 2 }, ren: { smile: -1, words: -0.6, leave: 1 }, kaya: { ahead: 1 } };
export function sign(p) {
  const n = level(p), s = STYLE[p.base] || {}, k = (i) => (n >= i ? 1 : 0);
  return { breath: 1 + 0.08 * n, stoop: 0.15 * n, wait: k(2) * 0.6 * n * (s.wait || 1), words: clamp(1 - k(2) * 0.18 * n * (s.words || 1), 0.3, 1.6), smile: -k(2) * 0.2 * n * (s.smile || 1), tour: k(3) * 0.35, ahead: k(2) * (s.ahead || 0), leave: k(2) * (s.leave || 0), refuse: n >= 4 };
}
export const quality = (p, job) => (1 + 0.25 * like(p, job)) * [1, 1, 0.92, 0.8, 0.8][level(p)];

// ---- 仲のよさと、いっしょに暮らす約束。大人どうしだけ。両方の気持ちがそろった時だけ
export const LOVE = { friend: 0.45, love: 0.7 }, DATE = 0.13; // DATE＝会って話す1回で深まる分。1日2回まで。2回目は半分
export function meet(p, q, g) { for (const [a, b] of [[p, q], [q, p]]) { const n = a.rel[b.id] == null ? 0.3 : a.rel[b.id]; a.rel[b.id] = clamp(n + g * (1 - n * 0.6)); } }
export const yes = (a, b) => a.adult === true && b.adult === true && !a.mate && (a.rel[b.id] || 0) >= LOVE.love && (a.fond || []).includes(b.id); // 答えは、いつもその人のもの。贈り物では変わらない
export function propose(a, b) { if (!yes(a, b) || !yes(b, a)) return false; a.mate = b.id; b.mate = a.id; return true; }

// 出会いから家まで。進むのは仲のよさと、その日の出来事。日数では決めない
export const tired = (q) => { q.stress = Math.max(q.stress, 0.55); }; // 場面 tired の始めに呼ぶ：その日はサインが必ず見える。気づかずに帰っても、次の日も見える
export const PATH = ['meet', 'walk', 'tired', 'roof', 'home', 'lamp']; // 出会う → 歩く → つかれに気づく → 夜明けの屋根 → 2人で家を決める → 窓に灯
export function step(p, q, done) { // done＝すんだ場面。返り＝今日できる次の場面か null
  const n = Math.min(p.rel[q.id] || 0, q.rel[p.id] || 0), k = PATH.find((x) => !done.includes(x)); return { meet: true, walk: n >= 0.3, tired: n >= LOVE.friend, roof: yes(p, q) && yes(q, p) && level(q) < 3, home: p.mate === q.id, lamp: p.mate === q.id }[k] ? k : null; }

// ---- 2人の家。3つを、2人で1つずつ決める
export const HOME = {
  window: { ask: ['窓は、どっちに向ける？', 'Which way should the window face?'], of: { sea: ['海', 'The sea'], town: ['町の灯', 'The town lights'] } },
  garden: { ask: ['庭には、何を植える？', 'What shall we plant?'], of: { flower: ['花', 'Flowers'], food: ['食べられる物', 'Something to eat'] } },
  front: { ask: ['1階は、どうする？', 'What about downstairs?'], of: { shop: ['小さな店', 'A small shop'], bench: ['だれでもすわれる長いす', 'A bench for anyone'] } }
};
export const want = (p, k) => p.home[k];
// 返り＝決まった物と、どう決まったか。same＝同じだった、you＝相手がゆずった、me＝こちらがゆずる番（相手がゆずるのは続けて1回まで）、both＝1階は両方できる
export function settle(k, mine, q, gave) { const w = want(q, k); if (w === mine) return { pick: w, how: 'same' }; if (k === 'front') return { pick: 'both', how: 'both' }; return gave ? { pick: w, how: 'me' } : { pick: mine, how: 'you' }; }
