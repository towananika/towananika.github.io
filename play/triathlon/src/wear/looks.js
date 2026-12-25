// だれが何を着るか。1つの組＝[名前, ひとこと, [ [服, 色と柄], … ], 季節の場面]。どれも Claude の案
// 好みの出し方（悩みと願いから。画面では説明しない）
//   ナギ：気持ちがあとから来る人。前は無地で、柄は背中にある（通りすぎたあとに気づく）。色は水と藍
//   レン：好かれているうちに離れる人。同じ柄を2回着ない。毎回、大きくてちがう柄。色は黄・赤・紺
//   カヤ：約束を、しなくなった人。どの服にも、並んだ2本の線がある。色は白・朱・紫
// 決まり：全員大人の街着。透ける布（alpha）の下には、必ず透けない服を着る。check() が見て、足りなければ止める
const COT = { weave: 'poplin' }, JER = { weave: 'jersey' }, LIN = { weave: 'linen' }, DEN = { weave: 'denim' };
export const NAME = { nagi: 'ネセマ', ren: 'ビモナ', kaya: 'カピマ' };
export const LOOKS = {
  nagi: [
    { id: 'town', n: '町を歩く', say: '背中だけに、波のししゅう', wear: [['tee', { ...JER, c: '#eef1ee', rib: '#dfe5e3', mark: [{ on: 'back', m: 'wave', u: 0, v: 1.13, s: 0.2, c: '#2f7f95' }] }], ['wide', { ...LIN, c: '#39607c', edge: '#22415a', waist: '#33566f' }]], shoe: ['canvas', { c: '#e9e4d6', c2: '#39607c', lace: '#ffffff', sole2: '#39607c' }] },
    { id: 'sheer', n: 'シースルー', say: '水色のシアーシャツを、白いタンクトップに重ねる', wear: [['singlet', { ...JER, c: '#f6f3ea' }], ['shorts', { ...LIN, c: '#2f4f6b', waist: '#2f4f6b' }], ['sheer', { weave: 'organza', c: '#8fd3e8', alpha: 0.4, edge: '#4f9db8', button: '#ffffff' }]], shoe: ['strappy', { c: '#8a6a4c', sole: '#c9a57c' }] },
    { id: 'dress', n: '海のそば', say: '3段のワンピース。下へ行くほど、色が深い', wear: [['dress', { weave: 'poplin', c: '#dcecee', edge: '#7fa9b4', print: [{ p: 'block', b: [[0.2, 0.488, '#5f9fb4'], [0.488, 0.738, '#9cc8d2']] }] }]], shoe: ['espa', { ...LIN, c: '#f4efe2' }] },
    { id: 'run', n: '運動', say: '軽い編み目のシャツと、ひざ下までの運動用タイツ', wear: [['singlet', { weave: 'mesh', c: '#2a8c9c', edge: '#17606e', mark: [{ on: 'back', m: 'two', u: 0, v: 1.12, s: 0.16, w: 0.02, c: '#f2b84a', c2: '#dff0ee' }] }], ['runner', { weave: 'poplin', c: '#1f3344', side: '#dff0ee', waist: '#16283a' }]], tights: { c: '#22313f', den: 0.985, hem: 0.3, foot: 0, leg: { p: 'panel', c: '#2f5e70' }, gloss: 0.12 }, shoe: ['racer', { weave: 'mesh', c: '#f2b84a', c2: '#e08a2c', c3: '#ffffff', sole: '#ffffff', sole2: '#2a8c9c' }] },
    { id: 'yukata', n: '浴衣', say: '白地に、藍の水の輪', wear: [['yukata', { ...COT, c: '#f3f4ef', edge: '#c9d3d6', eri: '#f3f4ef', print: [{ p: 'ripple', g: 0.135, c: '#27517e', c2: '#5d9bb8', c3: '#d9604f' }], obi: '#27517e', obi2: '#4b7ba6', obi3: '#e8c56a' }]], shoe: ['geta', { wood: '#c99a64', strap: '#27517e', strap2: '#ffffff' }] },
  ],
  ren: [
    { id: 'town', n: '町を歩く', say: '大きな葉の開襟シャツ', wear: [['camp', { weave: 'poplin', c: '#f4c23a', edge: '#b9841c', button: '#fff6dc', print: [{ p: 'leaf', g: 0.125, c: '#1f5f58', c2: '#2f8a6c', c3: '#e4503f', c4: '#fbe7a6' }] }], ['shorts', { ...DEN, c: '#34507e', edge: '#d99a4a', stitch: '#d99a4a', waist: '#34507e' }]], shoe: ['sport', { c: '#e4503f', c2: '#f7d9a0', sole: '#2a2f3c' }] },
    { id: 'sheer', n: 'シースルー', say: '水玉のチュールを、赤いスカートに重ねる', wear: [['tee', { ...JER, c: '#fbf7ec', rib: '#e4503f', hemTuck: 1, print: [{ p: 'stripe', w: 0.009, g: 0.034, c: '#26304a', from: 0.9, to: 1.2 }] }], ['skirt', { ...COT, c: '#d8463c', waist: '#d8463c', rib: '#26304a' }], ['tulle', { weave: 'organza', c: '#ffc9bd', alpha: 0.26, edge: '#f2a497', stitch: null, print: [{ p: 'dots', g: 0.085, w: 0.0062, c: '#26304a' }] }]], tights: { c: '#26304a', den: 0.72, leg: { p: 'dots', c: '#141a2c' } }, shoe: ['canvas', { c: '#e4503f', c2: '#26304a', lace: '#ffffff', sole2: '#26304a' }] },
    { id: 'dress', n: '海のそば', say: '格子のシャツを羽おる', wear: [['tee', { ...JER, c: '#26304a', rib: '#26304a', mark: [{ on: 'front', m: 'sun', u: 0, v: 1.1, s: 0.15, c: '#f4c23a', c2: '#f4c23a' }] }], ['shorts', { ...LIN, c: '#f1e6cc', waist: '#f1e6cc' }], ['over', { ...LIN, c: '#fbf3df', edge: '#c96f4a', print: [{ p: 'madras', g: 0.105, c: '#e8743c', c2: '#2b8c8c', c3: '#f4c23a' }] }]], shoe: ['espa', { ...COT, c: '#e8743c' }] },
    { id: 'run', n: '運動', say: '自転車の印と、左右で色のちがうそで', wear: [['tee', { weave: 'mesh', c: '#f4c23a', rib: '#26304a', sleeve: '#26304a', edge: '#b9841c', mark: [{ on: 'front', m: 'wheel', u: 0, v: 1.07, s: 0.19, c: '#26304a' }], print: [{ p: 'block', b: [[0.8, 0.9, '#e4503f']], on: ['front', 'back'] }] }], ['runner', { weave: 'poplin', c: '#26304a', side: '#e4503f', waist: '#26304a' }]], tights: { c: '#1c2233', den: 0.985, hem: 0.12, foot: 0, leg: { p: 'panel', c: '#e4503f' }, gloss: 0.12 }, shoe: ['racer', { weave: 'mesh', c: '#e4503f', c2: '#a92c2c', c3: '#ffe08a', sole: '#ffffff', sole2: '#26304a' }] },
    { id: 'yukata', n: '浴衣', say: '紺地に、回る風車', wear: [['yukata', { ...COT, c: '#232c4c', edge: '#131a33', eri: '#232c4c', print: [{ p: 'pinwheel', g: 0.135, c: '#f4c23a', c2: '#e4503f', c3: '#f6efe0', c4: '#232c4c' }], obi: '#f4c23a', obi2: '#e39a2a', obi3: '#e4503f' }]], shoe: ['geta', { wood: '#7a4a32', strap: '#e4503f', strap2: '#ffe9b8' }] },
  ],
  kaya: [
    { id: 'town', n: '町を歩く', say: '2本ずつならぶ、細いしま', wear: [['blouse', { ...COT, c: '#fbf8f0', edge: '#cfc4c4', rib: '#fbf8f0', button: '#e2dccb', print: [{ p: 'pin', w: 0.0028, g: 0.032, twin: 1, c: '#7f6aa0' }] }], ['skirt', { ...LIN, c: '#5c4674', rib: '#4d3a63' }]], tights: { c: '#2b2336', den: 0.62 }, shoe: ['strappy', { c: '#3a2c3f', sole: '#6b5148', gloss: 0.3 }] },
    { id: 'sheer', n: 'シースルー', say: '花を散らしたシアーの羽織り', wear: [['tee', { ...JER, c: '#f7f2ea', rib: '#efe7dc', mark: [{ on: 'front', m: 'two', u: 0, v: 1.09, s: 0.1, w: 0.005, c: '#d9553f', c2: '#7f6aa0' }] }], ['wide', { ...LIN, c: '#efe9dd', waist: '#efe9dd', edge: '#c4b9a8' }], ['veil', { weave: 'organza', c: '#c9b3df', alpha: 0.42, edge: '#9c80ba', stitch: null, print: [{ p: 'flock', g: 0.07, w: 0.0052, c: '#f8f1ff' }] }]], shoe: ['strappy', { c: '#c9a06a', sole: '#e2c79c', gloss: 0.3 }] },
    { id: 'dress', n: '海のそば', say: '朱色の小花のワンピース', wear: [['dress', { ...COT, c: '#fbf4ea', edge: '#d8a493', print: [{ p: 'floret', g: 0.062, c: '#d9553f', c2: '#7a8f62', c3: '#8d74ae' }] }]], shoe: ['espa', { ...LIN, c: '#d9553f' }] },
    { id: 'run', n: '運動', say: '胸に2本の線。すそに切れこみ', wear: [['singlet', { weave: 'mesh', c: '#e4553c', edge: '#a8331f', print: [{ p: 'stripe', w: 0.014, g: 9, twin: 1, c: '#fff6ea' }, { p: 'block', b: [[1.075, 1.089, '#fff6ea'], [1.103, 1.117, '#fff6ea']] }] }], ['runner', { weave: 'poplin', c: '#2c2440', waist: '#2c2440' }]], tights: { c: '#2c2440', den: 0.985, hem: 0.46, foot: 0, gloss: 0.12 }, shoe: ['racer', { weave: 'mesh', c: '#fbf6ec', c2: '#e4553c', c3: '#2c2440', sole: '#ffffff', sole2: '#e4553c' }] },
    { id: 'yukata', n: '浴衣', say: '2本のしまに、朝顔', wear: [['yukata', { ...COT, c: '#4a3a66', edge: '#2e2244', eri: '#4a3a66', print: [{ p: 'pin', w: 0.004, g: 0.052, twin: 1, c: '#6b5890' }, { p: 'asagao', g: 0.17, c: '#e98fa6', c2: '#a9c4ee', c3: '#7fae8c' }], obi: '#f0e2c4', obi2: '#d9b98a', obi3: '#d9553f' }]], shoe: ['geta', { wood: '#3b2a2c', strap: '#e98fa6', strap2: '#ffffff' }] },
  ],
};
// タイツ10種類。den＝正面から見た時に、肌をかくす割合。色・柄は Claude の案。上には、必ず透けない服を着る
export const TIGHTS = [
  { id: 'black', n: 'うすい黒', say: '20デニールくらいのうすさ。正面は肌の色がまざり、はしは濃い', c: '#1b1b24', den: 0.46 },
  { id: 'rain', n: '雨の青', say: '30デニールくらい。うすい青が、足首へ向かって濃くなる', c: '#3f7391', den: 0.6 },
  { id: 'pearl', n: '真珠', say: '40デニールくらい。光のあたる所が、やわらかく光る', c: '#dcd8e2', den: 0.74, gloss: 0.42 },
  { id: 'navy', n: '濃い紺', say: '80デニールくらい。つやのない、しっかりした厚さ', c: '#222e52', den: 0.975 },
  { id: 'ribs', n: 'うね編み', say: '深い緑。たてのうねが並ぶ、厚い編み', c: '#2f6050', den: 0.99, leg: { p: 'ribs', c: '#1f463a', c2: '#417866' } },
  { id: 'cable', n: 'なわ編み', say: '生成りの毛糸。太い束が、交わりながら上がる', c: '#e6dac2', den: 0.995, leg: { p: 'cable', c: '#b9a783', c2: '#f3ead7' } },
  { id: 'net', n: '細かいあみ目', say: '墨色の糸の、小さなひし形。あみ目の間に肌が見える', c: '#5a5566', den: 0.1, leg: { p: 'net', c: '#1d1c26' } },
  { id: 'dots', n: '小さな水玉', say: '紫がかった黒の、すける地。水玉だけが濃い', c: '#4a3a56', den: 0.52, leg: { p: 'dots', c: '#20162b' } },
  { id: 'argyle', n: 'ひし形の格子', say: '茶とからし色。町の革ぐつに合う、厚い編み', c: '#6b4a38', den: 0.99, leg: { p: 'argyle', c: '#6b4a38', c2: '#b98436', c3: '#efe0c0' } },
  { id: 'flora', n: '花の織り柄', say: 'えんじ色。すける地に、花とつるが厚く浮かぶ', c: '#8a3f57', den: 0.6, leg: { p: 'flora', c: '#561f35' } },
];
// タイツを見る時の服：柄のじゃまをしない、無地のシャツと半ズボン
export const PLAIN = { id: 'plain', wear: [['camp', { weave: 'poplin', c: '#f2f1ec', edge: '#b9b6ae', button: '#ffffff' }], ['shorts', { weave: 'linen', c: '#4a5262', edge: '#2e3543', waist: '#4a5262' }]], shoe: ['canvas', { c: '#f4f1ea', c2: '#cfcac0', lace: '#ffffff', sole2: '#a9a59b' }] };
// 主役の服（ネセマ）。形は tools/wear/hero.mjs
export const HERO = {
  nagi: [
    { id: 'cape', line: 0.00034, toon: 1, n: '雨上がりのケープ', say: '左の前が長い、ななめのすそ。雨の色の、うすい布', wear: [['knit', { weave: 'none', c: '#343b45', edge: '#20252d', rib: '#343b45', print: [{ p: 'pin', w: 0.0022, g: 0.0085, c: '#2a3039' }] }], ['slim', { weave: 'denim', amt: 0.6, c: '#7f92a4', edge: '#4c5e72', waist: '#7f92a4', fold: '#223044', press: '#a9bac8', print: [{ p: 'dip', c: '#2b3a4b', from: 0.2, to: 0.86 }] }], ['cape', { weave: 'none', c: '#a9dbe0', edge: '#6fb3bd', back: '#4d8f9e', gloss: 0.35, bind: '#2f7c8b', print: [{ p: 'drops', c: '#e4f7f8', c2: '#5fa9b5', top: 1.2, bot: 0.74 }], parts: { cord: '#e23b56' } }], ['umbrella', { weave: 'none', c: '#e23b56', parts: { wood: '#c79a62', metal: '#dfe5e8', strap: '#b02840' } }]], shoe: ['rain', { weave: 'none', c: '#f1f5f5', edge: '#b9c9cd', sole: '#2f7c8b', gloss: 0.5, parts: { lip: '#2f7c8b' } }] },
  ],
};
// 大人の夏の服（1案＝1人）。形は tools/wear/resort.mjs。見るページは resort.html
export const RESORT = [
  { id: 'nagi-no', who: 'kaya', n: '凪のカシュクール', say: '前で重ねて右の腰で結ぶ、長いワンピース。すそは前が短く、後ろが長い', items: '麦わら帽子、真珠1粒の首飾り、金の平らなサンダル', hat: 1, wear: [['kachi', { weave: 'poplin', amt: 0.6, c: '#fbfcfa', edge: '#c9dde4', back: '#cfe6ee', stitch: null, fold: '#a9cbd9', print: [{ p: 'dip', c: '#a4d8e8', from: 0.2, to: 0.95 }], parts: { trim: '#d9b25a', sash: '#f3f8f8' } }], ['strawhat', { weave: 'none', c: '#ead2a0', edge: '#b98f52', parts: { ribbon: '#5fa9c4', tail: '#5fa9c4' } }], ['pearl', { weave: 'none', c: '#fffaf2', gloss: 0.6, parts: { chain: '#d9b25a' } }]], shoe: ['strappy', { c: '#d9b25a', sole: '#ecd9a8', gloss: 0.6 }] },
  { id: 'yubae', who: 'kaya', band: 0, n: '夕映えのVネック', say: 'そでのないVネックと、腰の高い広いズボン。うすい長い羽織りを重ねる', items: 'しずく形の金の耳飾り、細い革の帯、編んだかごバッグ', wear: [['vtop', { weave: 'poplin', amt: 0.6, c: '#f08a72', back: '#e07c66', edge: '#c65a48', stitch: null, fold: '#b9474a', parts: { trim: '#fbd9b8' } }], ['flow', { ...LIN, amt: 0.6, c: '#f9c9a8', edge: '#d99a78', waist: '#f9c9a8', fold: '#d08a62', print: [{ p: 'dip', c: '#ee9a72', from: 0.05, to: 0.55 }] }], ['haori', { weave: 'organza', c: '#f7a58a', alpha: 0.42, edge: '#e2765c', stitch: null, fold: '#dc6f5a', print: [{ p: 'dip', c: '#ea7a80', from: 0.3, to: 0.95, on: ['front', 'back'] }], parts: { trim: '#0f6b6b' } }], ['belt', { weave: 'leather', c: '#0f6b6b', gloss: 0.3, parts: { buckle: '#e6bd58' } }], ['hoops', { weave: 'none', c: '#e6bd58', gloss: 0.8 }], ['basket', { weave: 'none', c: '#dcb277', edge: '#8f6233', band: '#0f6b6b', parts: { handle: '#8a5a34' } }]], shoe: ['strappy', { c: '#0f6b6b', sole: '#d9b98a', gloss: 0.3 }] },
  { id: 'yoru', who: 'kaya', band: 0, n: '夜の海のリネン', say: '麻の、上下が続くつなぎ。背中を少し開け、幅の広い布で腰をしめる', items: '絹のスカーフ、銀の腕輪、サングラス、麻ひもの厚底サンダル', wear: [['vback', { ...LIN, amt: 0.8, c: '#2b3b63', back: '#26345a', edge: '#141f3d', stitch: null, fold: '#17233f', parts: { trim: '#3c4f7d' } }], ['linenpant', { ...LIN, amt: 0.8, c: '#2b3b63', edge: '#141f3d', waist: '#2b3b63', fold: '#17233f' }], ['obisash', { ...LIN, amt: 0.5, c: '#efe6d2', edge: '#c9bb9c', fold: '#b6a684' }], ['scarf', { weave: 'none', c: '#e9edf2', c2: '#5e76ac', gloss: 0.5 }], ['bangle', { weave: 'none', c: '#d7dde6', gloss: 0.9 }], ['shades', { weave: 'none', c: '#2a2f3c', gloss: 0.7, parts: { lens: '#0c0f18', frame: '#c4ccd8' } }]], shoe: ['wedge', { ...LIN, c: '#efe6d2', gloss: 0.05 }] },
];
// 透ける布の下に、透けない服があるか。上着の下は胴、重ねスカートの下はスカートかズボン
const TOP = ['tee', 'singlet', 'camp', 'over', 'blouse', 'dress', 'yukata', 'knit', 'kachi', 'vtop', 'vback'], LOW = ['skirt', 'wide', 'shorts', 'runner', 'dress', 'yukata', 'slim', 'kachi', 'flow', 'linenpant'];
export function check(look) { const solid = look.wear.filter(([, s]) => !(s.alpha < 1)).map(([n]) => n), bad = []; if (!solid.some((n) => TOP.includes(n) && n !== 'over')) bad.push('透けない上着がない'); if (!solid.some((n) => LOW.includes(n))) bad.push('透けないスカートかズボンがない'); return bad; }
