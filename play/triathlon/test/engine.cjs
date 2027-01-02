// しくみの確かめ： node play/triathlon/test/engine.cjs
const assert = require('assert'), T = require('../engine.js');
const S = (id) => Object.assign(T.newGame(() => 0), { id: id || 'mio' }), say = (s, t) => { const r = T.hear(s, t); assert(r.out.length, '返事がない: ' + t); assert(T.okSave(JSON.parse(JSON.stringify(s))), 'セーブがこわれた: ' + t); return r; };
// 1. 言葉 → 物と場所
const R = [['テントから川まで、ゆっくり曲がる道がほしい', 'road', 'kawa'], ['坂の途中に座れる所がほしい', 'bench', 'saka'], ['小山の上で夕日が見たい', 'tower', 'oka'], ['川べりに市場を作ろう', 'market', 'kawa'], ['高い所に家を建てて', 'house', 'nishi'], ['畑', 'veg'], ['みんなが集まる家を作りたい', 'hall'], ['川を渡れるようにして', 'ferry'], ['桜を植えよう', 'tree'], ['花のある道を作って', 'road'], ['ベンチのある公園を作ろう', 'park'], ['子どもが遊べる場所がほしい', 'park'], ['橋をかけよう', 'bridge'], ['夜も歩けるように明かりをつけて', 'lamp'], ['坂の下の広場に市場を作ろう', 'market', 'hiroba'], ['田んぼを平地に作ろう', 'rice', 'ta'], ['海まで自転車の道を作りたい', 'road', 'kawa'], ['病院がほしい', 'clinic'], ['図書館を建てよう', 'school']];
let bad = 0; for (const [t, o, p] of R) { const r = T.read(t); if (r.o !== o || (p && r.p !== p)) { bad++; console.log('ちがう:', t, '→', r.o, r.p, 'のはずは', o, p || ''); } } assert.equal(bad, 0);
// 2. 反対 → 理由 → 直す → できる
{ const s = S(); let r = say(s, '川べりに家を建てよう'); assert(r.out.some((x) => x.side < 0)); r = say(s, 'なんで？'); assert(/大雨|強い雨/.test(r.out[0].t)); r = say(s, 'じゃあ言うとおりにしよう'); assert.equal(s.plan.p, 'tento'); assert(!s.plan.bad); r = say(s, 'それでいいよ'); assert.equal(s.built.length, 1); assert.equal(s.stress, 0); assert(s.built[0].wait && s.day < 2); say(s, '進めて'); assert(!s.built[0].wait && s.day > 10); }
{ const s = S('genta'); say(s, 'テントから広場までまっすぐな道'); assert(s.plan.bad); say(s, '曲がる道にして'); assert(!s.plan.bad && !s.plan.m.straight); say(s, 'ベンチもつけて'); assert.deepEqual(s.plan.with, ['bench']); assert.equal(s.plan.o, 'road'); const r = say(s, 'お願い'); assert(r.built); assert.equal(T.town(s).roads.length, 0); say(s, '進めて'); assert.equal(T.town(s).roads.length, 1); }
// 3. 無理を通すとストレス、休むともどる
{ const s = S('sora'); for (const p of ['川べりに家を建てて', '川べりに診療所を作って', '川べりに学校を作って']) { say(s, p); say(s, 'それでいい'); } assert(s.stress >= 3); say(s, '川べりに畑を作って'); assert(!s.plan); assert.equal(s.built.length, 3); say(s, '今日は休もう'); assert.equal(s.stress, 0); say(s, '畑を作って'); assert(s.plan); say(s, 'やめる'); assert(!s.plan); say(s, '家を高い所に動かして'); assert(s.plan); say(s, 'いいよ'); assert.equal(s.built.length, 3); assert(s.built.some((b) => b.o === 'house' && b.p === 'nishi')); say(s, '学校をこわして'); assert.equal(s.built.length, 2); }
// 4. 話すこと。「好き」「帰りたい」で物が建たない
{ const s = S(); for (const t of ['こんにちは', 'ミオは何が好き？', '家に帰りたい', '疲れた', 'ありがとう', 'この道、好きだな', '大丈夫？', 'あああ', '🌸', '<b>x</b>']) { say(s, t); assert(!s.plan, t); } assert.equal(T.hear(s, '死にたい').sos, 1); }
// 5. 言葉の願い
{ const s = S(); s.done = ['seat', 'cart']; say(s, 'いすを作って'); say(s, 'うん'); assert.equal(s.wish, null); say(s, '進めて'); assert.equal(s.wish, 'home'); say(s, '帰れる日まで、ここで待っているよ'); assert(s.done.includes('home')); }
// 時計：町の1日は HOUR の24倍。見ていない間もできあがり、悪いことは起きない
{ const s = S(), day = 24 * T.HOUR; T.advance(s, day); assert(Math.abs(s.day - 2 - 7 / 24) < 1e-6); say(s, '坂の途中にベンチがほしい'); say(s, 'うん'); say(s, '高い所に家を建てて'); say(s, 'うん'); assert.equal(T.people(s), 12); assert(s.built[1].d > s.built[0].d);
  const t = T.town(s).parts.length; T.advance(s, 3 * T.HOUR); assert(!T.settle(s).out.length); const r = T.back(s, 30 * day); assert(!s.built.some((b) => b.wait)); assert.equal(T.people(s), 15); assert(T.town(s).parts.length > t); assert.equal(s.stress, 0); assert(r.out.find((m) => /変わったこと/.test(m.t)).t.split('。').length <= 5); assert(T.okSave(JSON.parse(JSON.stringify(s))));
  const far = S('sora'); T.back(far, 400 * day); assert(/2年目/.test(T.stamp(far.day))); const old = Object.assign(S(), { day: 5, built: [{ o: 'bench', p: 'saka', s: 0, d: 3 }] }); assert.equal(T.doing(old).length, 0); T.back(old, day); assert.equal(old.built.length, 1); }
// 6. でたらめに3000回。こわれない、ぜんぶの物が地図の形になる
const words = [...R.map((x) => x[0]), 'うん', 'それでいい', 'やめる', 'なんで？', '高い所にして', '休もう', 'ありがとう', '急げ', '動かして', '家をこわして', '窓口を作って', '洗い場がほしい', '井戸', '太陽の板', 'たき火', '小屋を坂に', '無人の店', '舟着き場', '階段がほしい', '札を見せて', 'だれ？', 'いま何時', '進めて', '進めて', '進めて'];
let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, all = new Set(), far = (v) => Number.isFinite(v) && Math.abs(v) < 9e3;
for (const id in T.C) { let s = S(id); for (let i = 0; i < 1000; i++) { const r = say(s, words[Math.floor(rnd() * words.length)]); for (const x of r.out) assert(x.t && !/undefined|NaN|\{|\}/.test(x.t), x.t); const t = T.town(s); assert(t.parts.every((p) => p.slice(1).every(far)) && t.roads.every((q) => q.p.length > 1 && q.p.every((p) => p.every(far))) && t.pins.every((p) => far(p.x) && far(p.y))); s.built.forEach((b) => all.add(b.o)); if (r.built) assert(T.spot(r.built).every(far)); if (s.built.length > 60) s = S(id); } }
assert.deepEqual(Object.keys(T.O).filter((o) => o !== 'bridge' && !all.has(o)), []);
console.log('OK', all.size, '種類');
