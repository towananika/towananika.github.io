// 相談ごとの確かめ： node play/triathlon/test/soudan.cjs
const assert = require('assert'), T = require('../engine.js'), Q = require('../soudan.js');
const S = (id, q) => Object.assign(T.newGame(() => 0), { id: id || 'mio', born: 1, ask: { id: q, on: 1 } }), txt = (r) => r.out.map((m) => m.t).join(' ');
const WHO = ['ai', 'oji', 'oba', 'hata', 'fune', 'hoken', 'ko'];
for (const q of Q.LIST) { for (const k of ['mio', 'genta', 'sora']) assert(q.q[k].length === 3); for (const x of q.a) { assert(WHO.includes(x.say[0]) && WHO.includes(x.later[0]) && x.rule.endsWith('。')); if (x.o) assert(T.O[x.o] && (!x.p || T.P[x.p])); } }
// ふつうの言い方 → どの答えになるか
const R = { rain: [['休んでいいと思う', 1], ['雨の日は働かなくていいよ', 1], ['本人に聞いてみたら？', 0], ['自分で決めたらいい', 0], ['仕方ない、働くしかない', 2]], stop: [['いすを置いてあげたら？', 0], ['一緒に歩いてあげて', 1], ['声をかけてみよう', 1], ['そっとしておこう', 2], ['何も言わないほうがいい', 2]],
  name: [['はらないほうがいいと思う', 0], ['いいと思わない', 0], ['みんなの名前をはろう', 1], ['いいと思う', 2], ['ありがとうって書いたら？', 1]], wrong: [['手伝ってあげて', 0], ['だまっておこう', 1], ['正直に話したほうがいい', 2], ['言わないほうがいい', 1]], week: [['みんなで休もう', 1], ['それぞれが決めればいい', 0], ['休みの日はいらない', 2], ['決めたほうが休みやすい', 1]],
  land: [['畑がいい', 0], ['公園がいい', 1], ['何もしないでおこう', 2], ['そのままがいい', 2]], night: [['灯をつけよう', 2], ['星が見たいから、つけない', 1], ['足もとだけ照らそう', 0], ['明るいほうが安全', 2]], clock: [['直してあげよう', 2], ['直さなくていい', 1], ['本人の話を聞こう', 0]], come: [['みんなでごはんを食べよう', 2], ['そっとしておく', 0], ['だれかが案内してあげて', 1]] };
let bad = 0; for (const q in R) for (const [t, k] of R[q]) for (const id of ['mio', 'genta', 'sora']) { const s = S(id, q), r = T.hear(s, t), g = Q.rules(s)[0]; if (!g || g.k !== k) { bad++; if (id === 'mio') console.log('ちがう', q, t, g && g.k, k, txt(r)); } else assert(!s.ask && T.okSave(JSON.parse(JSON.stringify(s)))); } assert.equal(bad, 0);
// 建物の相談は、計画が始まる。「それでいい」で建つ。もうあれば、建てない
{ const s = S('mio', 'stop'); T.hear(s, 'いすを置こう'); assert.equal(s.plan.o, 'bench'); T.hear(s, 'それでいい'); assert.equal(s.built[0].o, 'bench'); }
// 相談の途中でも、質問、たのみ事、つらい言葉は、いつもどおり。相談は消えない
{ const s = S('mio', 'rain'); assert(/月/.test(txt(T.hear(s, '今日は何月？')))); assert(s.ask); T.hear(s, '店を作って'); assert(s.plan && s.ask); T.hear(s, 'やめる'); assert(T.hear(s, '消えたい').sos && s.ask); T.hear(s, 'むむむむ'); assert(s.ask && s.ask.on); T.hear(s, 'わからない'); assert(s.ask && !s.ask.on); }
// 続き：1か月あとに1回だけ。全部答えたら、もう聞かない
{ const s = S('sora', 'rain'); T.hear(s, '休もう、雨の日は'); assert(!Q.after(s)); s.day += 31; assert(Q.news(s) && Q.after(s).length === 2 && !Q.after(s) && Q.rules(s).length === 1); assert(Q.sim(s).rain > 0); assert(!Q.ready(s)); s.asked = 0; for (let i = 0; i < 20 && Q.next(s); i++) { const id = Q.next(s); s.ask = { id, on: 1 }; T.hear(s, R[id][0][0]); s.plan = null; } assert.equal(Q.rules(s).length, Q.LIST.length); assert(!Q.ready(s)); assert(T.okSave(s)); }
console.log('OK 相談', Q.LIST.length);
