// 表情の数字の表：どの筋肉を、どれだけ使うか（0〜1）。絵や形は持たない。全員が同じ表を使い、強さ・速さ・くせは who.js の数字で変わる
// [左, 右] と書くと左右べつ。t＝筋肉ごとに、始まりをおくらせる秒。on＝始まりから、出きるまでの秒の倍率。hold＝続く秒の目安。src＝もとにした研究（README）と、Claude が決めた所
// 目を先に動かす（東アジアの人は、早い時の目の動きから強さを読む：Jack ほか 2012。日本の人は目もとを重く見る：Yuki ほか 2007）。さびしさは、まゆの内がわで見せる（アニメ調の顔では、まゆが決め手：2021）
export const MIX = {
  calm: { name: 'ふつう', use: '力を抜いた顔', a: {} },
  smile: { name: 'ほほえむ', use: 'うれしい時の、静かな笑い', a: { orb: 0.50, zyg: 0.70, frontL: 0.15, part: 0.10, glint: 0.3 }, t: { zyg: 0.10 }, hold: 2.4 },
  laugh: { name: '笑う', use: '声を出して笑う', a: { orb: 1, shut: 0.75, zyg: 1, jaw: 0.75, levL: 0.45, frontL: 0.45, neckU: 0.25, trap: 0.2, rib: 0.6, glint: 0.3 }, t: { zyg: 0.05, jaw: 0.12, shut: 0.22, neckU: 0.2 }, hold: 2.2, shake: 0.10 },
  polite: { name: '作り笑い', use: '目が笑っていない', a: { zyg: 0.72, ris: 0.22, bucc: 0.12, lev: 0.05, dull: 0.45 }, on: 0.7, off: 0.4, hold: 3.6 },
  relief: { name: 'ほっとする', use: '力が抜ける', a: { frontM: 0.42, shut: 0.55, orb: 0.35, zyg: 0.42, part: 0.55, neckU: 0.2, out: 0.9, pupL: 0.2 }, t: { shut: 0.1, zyg: 0.45, part: 0.25 }, on: 1.5, hold: 2.4 },
  shy: { name: 'てれる', use: '目をそらしてから、笑いをおさえる', a: { eyeD: 0.75, eyeX: [0.7, 0], orb: 0.4, zyg: 0.62, press: 0.45, ment: 0.2, frontM: 0.35, neckD: 0.5, neckX: [0.55, 0], blush: 1, pupL: 0.4, glint: 0.4 }, t: { eyeD: 0, eyeX: 0, press: 0.55, zyg: 0.95, orb: 0.95, neckX: 1.1, neckD: 0.9, blush: 0.6 }, hold: 3.2 },
  startle: { name: 'おどろく', use: 'びっくりした時', a: { frontM: 0.95, frontL: 1, lev: 1, jaw: 0.72, part: 0.4, neckU: 0.12, trap: 0.25, dia: 0.8, pupS: 0.75 }, t: { jaw: 0.08 }, on: 0.4, hold: 1.0 },
  joy: { name: 'うれしくておどろく', use: 'おくり物をもらった時', a: { frontM: 0.7, frontL: 0.95, lev: 0.65, orb: 0.38, zyg: 0.95, jaw: 0.60, levL: 0.35, dia: 0.6, blush: 0.4, pupL: 0.6, glint: 1 }, t: { orb: 0.35, zyg: 0.22, jaw: 0.15 }, on: 0.6, hold: 2.0 },
  sad: { name: 'さびしい', use: '別れのあと', a: { frontM: 1, corr: 0.50, shut: 0.24, dep: 1, ment: 0.45, eyeD: 0.5, neckD: 0.45, pecm: 0.3, dull: 0.5 }, t: { dep: 0.3, neckD: 0.5 }, on: 1.3, hold: 3.2 },
  tears: { name: 'なみだをこらえる', use: 'くちびるを結んで、がまんする', a: { frontM: 1, corr: 0.75, palp: 0.55, dep: 0.65, ment: 0.95, press: 0.65, zygm: 0.3, neckD: 0.2, trap: 0.25, tear: 0.5 }, t: { ment: 0.25, press: 0.35, tear: 0.5 }, shake: 0.12, hold: 3 },
  cry: { name: '泣く', use: 'こらえきれなくなった時', a: { frontM: 1, corr: 0.8, palp: 0.6, shut: 0.25, dep: 0.8, ment: 0.6, zygm: 0.6, ris: 0.35, jaw: 0.22, part: 0.4, neckD: 0.35, trap: 0.4, rib: 0.7, blush: 0.5, tear: 1, glint: 0.3 }, t: { jaw: 0.4, part: 0.4, tear: 0.7 }, shake: 0.14, hold: 4 },
  worry: { name: '心配する', use: 'だいじょうぶかな', a: { frontM: 0.85, corr: 0.55, lev: 0.2, part: 0.35, bucc: 0.2, neckF: 0.3, neckZ: [0.25, 0] }, hold: 2.6 },
  fear: { name: 'こわい', use: '急に暗くなった時', a: { frontM: 0.9, frontL: 0.55, corr: 0.6, lev: 0.95, ris: 0.75, part: 0.5, jaw: 0.12, trap: 0.7, dia: 0.7, neckU: 0.1, pupS: 0.6, dull: 0.3 }, t: { ris: 0.15 }, on: 0.5, shake: 0.10, hold: 2 },
  angry: { name: '怒る', use: 'がまんできない時', a: { corr: 1, proc: 0.85, lev: 0.15, palp: 0.75, press: 0.60, dep: 0.90, mass: 0.6, nas: 0.15, neckD: 0.12, pupS: 0.45 }, t: { press: 0.15 }, hold: 2.6 },
  sulk: { name: 'むくれる', use: 'すねて、横を向く', a: { corr: 0.55, frontL: 0.15, palp: 0.35, puck: 0.6, ment: 0.45, puff: 0.8, eyeX: [0, 0.9], neckX: [0, 0.35] }, t: { puff: 0.3, puck: 0.2, eyeX: 0.1 }, hold: 3 },
  yuck: { name: 'いやがる', use: 'にがい物を食べた時', a: { nas: 1, corr: 0.65, palp: 0.7, levL: 0.42, dep: 0.45, ment: 0.3, neckU: 0.12, neckX: [0.2, 0] }, on: 0.7, hold: 1.8 },
  pain: { name: '痛い', use: '足をひねった時', a: { corr: 0.95, orb: 0.7, palp: 0.8, shut: 0.55, nas: 0.6, levL: 0.45, ris: 0.55, mass: 0.6, trap: 0.4 }, on: 0.5, hold: 1.6 },
  glare: { name: 'まぶしい', use: '日ざしに目を細める', a: { corr: 0.55, palp: 0.95, orb: 0.55, nas: 0.25, levL: 0.12, neckD: 0.2, pupS: 0.9 }, on: 0.5, hold: 2.4 },
  tired: { name: 'つかれた', use: '長く走ったあと', a: { frontM: 0.4, shut: 0.42, part: 0.7, jaw: 0.24, dep: 0.2, neckD: 0.4, rib: 1, pecm: 0.4, dull: 0.6 }, on: 1.6, hold: 3.4 },
  sleepy: { name: 'ねむい', use: 'まぶたが重い', a: { shut: 0.68, frontL: 0.4, frontM: 0.25, part: 0.3, neckD: 0.35, neckZ: [0, 0.4], dull: 0.4 }, on: 2, hold: 3.4 },
  focus: { name: '集中する', use: '細かい物を見る', a: { corr: 0.42, palp: 0.42, press: 0.35, neckF: 0.4, neckD: 0.12, pupS: 0.25 }, hold: 3 },
  effort: { name: '力を出す', use: '坂をかけ上がる', a: { corr: 0.95, proc: 0.6, palp: 0.6, orb: 0.3, mass: 1, levL: 0.42, ris: 0.55, depL: 0.45, trap: 0.35, rib: 0.8 }, on: 0.7, shake: 0.10, hold: 2.4 },
  think: { name: '考える', use: '思い出そうとする', a: { eyeU: 0.7, eyeX: [0, 0.7], frontL: [0.65, 0.1], corr: [0, 0.4], puck: 0.35, bucc: [0.35, 0], neckZ: [0.35, 0], dull: 0.15 }, t: { puck: 0.3 }, hold: 3 },
  trouble: { name: 'こまって笑う', use: 'まゆは下がり、口は笑う', a: { frontM: 0.95, corr: 0.3, orb: 0.3, zyg: 0.55, bucc: 0.3, part: 0.2, neckZ: [0, 0.3] }, t: { zyg: 0.3 }, hold: 2.6 },
};
export const NAMES = Object.keys(MIX);
