// 人ごとのちがい：同じ表情の数字を、強さ・早さ・くせの数字だけで、その人の表情にする。顔の絵や形は人ごとに作らない
// temper＝気質の数字（0〜1、0.5がふつう。よい・わるいの点ではない）。もとは物語のスレッドの正本。ここには数字だけを写す
const T = ['sense', 'force', 'speed', 'settle', 'move', 'people', 'fresh'], t = (...v) => Object.fromEntries(T.map((k, i) => [k, v[i]]));
// gain＝表情の大きさ（B 自然を1とする。はぶくと気質の force から出す）
// rest＝ふだんの顔の力、mul＝筋肉ごとの倍率、side＝[左, 右] の倍率、add＝表情のたびに足す力（on の表情だけ）、wait＝顔に出るまでの間の力、after＝表情のあとの、ひと動き [秒, 力]
// hurt＝傷ついた時の順番：first すぐ出る顔、wait 秒のあとに then
const FEW = ['smile', 'laugh', 'polite', 'relief', 'joy', 'trouble'], IN = ['sad', 'tears', 'worry', 'angry', 'pain'];
export const WHO = {
  nagi: { name: 'ネセマ', gain: 0.72, temper: t(0.85, 0.3, 0.15, 0.2, 0.35, 0.3, 0.45), rest: { zyg: 0.10 }, mul: { jaw: 0.6, levL: 0.6 }, wait: { lev: 0.45, frontL: 0.12 }, say: ['顔に出るのが、おそい', '出る前に、目だけが少し開く', '笑っても、口はあまりあけない', '消えるのも、ゆっくり'], hurt: { first: {}, then: { sad: 0.5, knit: 0.2 }, wait: 6 } },
  ren: { name: 'ビモナ', gain: 1.25, temper: t(0.55, 0.9, 0.9, 0.85, 0.9, 0.9, 0.9), rest: { zyg: 0.28, orb: 0.08, frontL: 0.08 }, mul: { jaw: 1.15 }, after: { on: FEW, s: 0.7, a: { eyeX: [0, 0.8], lev: 0.25, frontM: 0.35 } }, say: ['すぐに、大きく出る', '口が大きくあく', '笑ったあと、相手をちらっと見る', '傷つくと、先に笑う'], hurt: { first: { smile: 0.8 }, then: { sad: 0.35 }, wait: 1.2 } },
  kaya: { name: 'カピマ', gain: 0.80, temper: t(0.6, 0.15, 0.6, 0.25, 0.75, 0.5, 0.2), rest: { press: 0.12 }, mul: { jaw: 0.30, levL: 0.3, part: 0.5 }, side: { zyg: [1.35, 0.55] }, add: [{ on: FEW, a: { press: 0.35, ment: 0.10 } }, { on: IN, a: { press: 0.40, ment: 0.15, eyeX: [0, 0.75], neckX: [0, 0.35] }, late: 0.35 }], say: ['小さくしか出ない', '口をむすんで、おさえる', '笑う時は、片がわだけ上がる', 'つらい時は、目をそらす'], hurt: { first: { smile: 0.25 }, then: { knit: 0.35, sad: 0.3 }, wait: 2.5 } },
};
const BASE = { name: '', temper: t(0.5, 0.5, 0.5, 0.5, 0.5, 0.5, 0.5), rest: {}, say: [], hurt: { first: {}, then: { sad: 0.4 }, wait: 1 } };
// 物語の側の言葉（smile・sad・knit・brow）を、筋肉に直す
export const WORD = { smile: { zyg: 0.95, orb: 0.55 }, sad: { frontM: 1, corr: 0.35, dep: 0.85, ment: 0.3, eyeD: 0.6, neckD: 0.6 }, knit: { corr: 1, proc: 0.3 }, brow: { frontL: 1, frontM: 0.8 } };
// 出し方の大きさ：全員にかける、1つのつまみ。A ひかえめ、B 自然、C 大きめ。top＝口とまゆの力の上限（まぶたは、いつも1まで）
export const LEVEL = { A: { name: 'ひかえめ', k: 0.60, top: 1 }, B: { name: '自然', k: 1, top: 1 }, C: { name: '大きめ', k: 1.45, top: 1.3 } };
// 気質から、表情の強さと時間を出す。late 出るまでの秒、rise 出きるまでの秒、fall 消えるまでの秒、stay 長く残る秒、left あとに残る力
// plain＝くせも気質も入れない、もとの数字のままの顔（表をたしかめる時）
export function manner(id, temper, level = 'B', plain = false) {
  const W = plain ? BASE : { ...BASE, ...WHO[id] }, q = temper || W.temper, lin = (a, b, x) => a + (b - a) * x, Z = LEVEL[level] || LEVEL.B, g = (plain ? 1 : W.gain ?? 0.35 + 0.9 * q.force) * Z.k;
  return { ...W, id, temper: q, level, top: Z.top, k: Z.k, gain: g, eyes: 1 - (1 - g) * 0.55, late: 0.10 + 1.05 * Math.pow(1 - q.speed, 1.5), rise: 0.35 + 0.5 * (1 - q.speed), fall: 0.4 + 2.0 * Math.pow(1 - q.settle, 1.5), stay: 1.2 * (1 - q.settle), left: 0.25 * (1 - q.settle), nod: lin(0.6, 1.25, q.move) };
}
