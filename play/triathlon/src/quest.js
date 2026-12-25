// 夢の町の夜の「目的・冒険・成長」。数字と画面の文（日本語・英語）はここだけ。画面なし・node でも動く
'use strict';

// 成長：ともした灯の数で決まる（0〜3）。灯は保存されるので、育った分も次の夜に残る。別の保存は要らない
// leap＝とぶ高さの倍率（w.leap）、reach＝魔法が届く長さ m（E.REACH）、push＝物に足す速さ（E.PUSH）、top＝走る速さの倍率（G.man.top にかける）、bright＝地面と街灯の光の倍率
export const GROW = [
  { leap: 1, reach: 2.6, push: 3.4, top: 1, bright: 1 },
  { leap: 6, reach: 2.6, push: 3.4, top: 1, bright: 1.15 },
  { leap: 6, reach: 6, push: 5, top: 1, bright: 1.3 },
  { leap: 6, reach: 6, push: 5, top: 1.2, bright: 1.5 }
];
export const grow = (lit) => GROW[Math.max(0, Math.min(3, lit))];

// 灯1の場所：始まりから道のりで FIRST m。灯3の足場：1段 STEP m を3段（手では上がれず、灯1の成長でとべる高さ）
export const FIRST = 150, STEP = 1.5, STEPS = 3;

// 迷い灯：WAIT 秒、そばで止まっていると来る。速く走ると、その場で待つ。いなくならない
export const MAYOI = { near: 5, still: 0.6, wait: 3, behind: 1.6, lose: 4.5, back: 3, goal: 3, speed: 4 }; // m、m/秒、秒、うしろにつく距離、これより速いと止まって待つ、また来る距離、灯に着いたとみなす距離、ついて来る速さ

// 寄り道の光。拾う距離 m と数。拾った番号は保存する（N.found）
export const FIND = { near: 2.2, total: 6 };

// いまやること。画面のすみに、いつも1行。返りは TEXT の鍵
export const TEXT = {
  start: ['朝までに、町の灯を3つともそう', 'Light the town’s 3 lamps before morning'],
  one: ['光の柱の灯へ行く', 'Go to the pillar of light'],
  pass: ['灯の前を、通りすぎてみる', 'Run past the lamp'],
  back: ['うしろの灯に、もどってさわる', 'Turn back and touch the lamp'],
  more: ['光の柱へ。つぎの灯をともす', 'Go to the pillar. Light the next lamp'],
  stop: ['灯のそばで、立ち止まる', 'Stop beside the lamp'],
  turn: ['通りすぎたら、ふり返って待つ', 'Run past, then turn and wait'],
  touch: ['灯にさわる', 'Touch the lamp'],
  two: ['光の柱へ。迷い灯をさがす', 'Go to the pillar. Find the lost light'],
  wait: ['そばで止まって、待つ', 'Stop beside it and wait'],
  lead: ['迷い灯を、灯までつれていく', 'Lead the lost light to the lamp'],
  slow: ['迷い灯が待っている。もどろう', 'The lost light is waiting. Go back'],
  three: ['光の柱へ。高い所の灯をめざす', 'Go to the pillar. The lamp is up high'],
  climb: ['とんで、上の灯にさわる', 'Jump up and touch the lamp'],
  early: ['まだ高くとべない。先に、1つめの灯へ', 'Too high for now. Light the first lamp'],
  home: ['朝の駅へ帰る', 'Go back to the morning station'],
  meet: ['駅で待つビモナと話す', 'Talk to Bimona at the station'],
  again: ['町に残った、小さな光をさがす', 'Find the small lights left in town'],
  all: ['ぜんぶ見つけた。朝の駅へ帰る', 'All found. Go back to the station'],
  up1: ['体が軽い。高くとべるようになった', 'You feel light. You can jump higher'],
  up2: ['魔法が、遠くまで届くようになった', 'Your magic reaches farther'],
  up3: ['足が軽い。速く走れるようになった', 'Your feet feel light. You run faster'],
  left: ['あと{n}つ。帰りたくなったら、朝の駅へも行ける', '{n} to go. You can also head home now'],
  leftAll: ['町の灯が、ぜんぶともった', 'All the town’s lamps are lit'],
  found: ['小さな光 {n}/6', 'Small lights {n}/6'],

  lead0: ['眠ると、もう1つの町へ。朝までに、灯を3つともそう。', 'Fall asleep and wake in another town. Light 3 lamps before morning.']
};
export const text = (k, en, n) => TEXT[k][en ? 1 : 0].replace('{n}', n);

// 小さな光を拾った時の、ネセマのひとりごと（場所の順）
export const SMALL = [
  ['かさ、返しそびれてた。もう晴れてる', 'I never gave the umbrella back. It’s sunny now'],
  ['「ごちそうさま」って、言ったっけ', 'Did I ever say thanks for the meal?'],
  ['きのうの話、いま笑うところだった', 'Yesterday’s joke. I just got it'],
  ['あれ、ほめられてたんだ。いま、うれしい', 'Oh, that was a compliment. Now I’m happy'],
  ['「またね」に、手をふってなかった', 'They said “see you.” I never waved back'],
  ['この景色、三日たったら好きになってる', 'Give me three days. I’ll love this view']
];
// 1番めの小さな光（かさ）を見つけた朝だけ足す。場所は、台本の words.last（「引っ越したら、ちょっとさみしい」）のすぐ前。last のあとに足すと、ビモナの返事「それ、いま言う？」が、かさへの返事になってしまう
export const EXTRA = [
  { who: 'nagi', text: 'あと、かさ。返すの忘れてた', en: 'Also, your umbrella. I forgot to return it' },
  { who: 'ren', text: 'あれ、あげたつもりだったよ', en: 'That? I meant for you to keep it' }
];

// いまやることを選ぶ。o＝{ at:'tria'|'home', who:主役, lit:[番号], found:数, awake:目あての灯が目ざめたか, close:目あての灯が近いか, high:目あての灯が高い所か, again:3つともった次の夜か }
const PASS = { nagi: 'pass', ren: 'stop', kaya: 'turn' };
export function goal(o) {
  if (o.at === 'home') return 'meet';
  const n = target(o.lit); if (n < 0) return o.again ? (o.found < FIND.total ? 'again' : 'all') : 'home';
  if (o.high) return !o.lit.length ? 'early' : o.close ? 'climb' : 'three';
  if (o.awake) return o.who === 'ren' ? 'touch' : 'back';
  return o.close ? PASS[o.who] || 'pass' : o.lit.length ? 'more' : 'one';
}
// 光の柱を立てる灯：1、2、3の順。先に別の灯をともしてもよい
export const target = (lit) => [0, 1, 2].find((n) => !lit.includes(n)) ?? -1;

// 小さな光を置く所。地図に w.finds があればそれを、なければ、まわり道のそばに6つ
export const finds = (w) => (w.finds && w.finds.length ? w.finds : w.W ? [38, 128, 290, 505, 690, 850].map((s, i) => { const a = w.W.at(s), b = w.W.at(s + 1), d = i % 2 ? 6 : -6, x = a[0] - (b[1] - a[1]) * d, z = a[1] + (b[0] - a[0]) * d; return { x, y: w.P.floor(x, z, 400, 0), z }; }) : []);
