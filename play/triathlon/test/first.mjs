// 最初の1軒の確かめ：どの場所、どの形、どの直し方でも、心配が3人ずつ出て、言葉があり、通る
import * as G from '../src/first/game.js';
import * as S from '../src/first/story.js';
import { AT } from '../src/first/art.js';
import { readFileSync } from 'fs';
let bad = 0, n = 0; const ok = (c, m) => { if (!c) { bad++; console.log('NG ' + m); } }, seen = new Set();
for (const place in S.PLACE) for (const shape in S.SHAPE) {
  const g = { ...G.create(), place, shape }, W = G.worries(g); ok(new Set(W.map((w) => w[0])).size === 3, `${place} ${shape} は3人`); ok(!G.passes(g), 'だれの話も聞かずには、通らない');
  for (const [id, k] of W) { const C = S.CARE[id]; seen.add(id); ok(C.first[k], `${id} ${k} の言葉`); for (const h of [null, ...Object.keys(C.help)]) { const x = { ...G.create(), place, shape }; const f = G.mend(x, id, h); ok(S.FIX[f] && C.lit[f], `${id} ${f}`); ok(G.passes(x) && G.enter(x) === id, '1人聞けば通り、その人が最初に入る'); ok(h !== id, '自分に相談しない'); n++; } }
  for (const [id] of W) G.mend(g, id, Object.keys(S.CARE[id].help)[0]); ok(G.nods(g).length === 5, '3人聞けば、5人ともうなずく'); for (const m of ['wood', 'stone', 'glass']) { const L = G.carriers(g, m); ok(new Set(L).size === 3, '候補は3人'); g.got[m] = L[0]; } ok(new Set(Object.values(g.got)).size === 3, '運ぶ人は、かわりばんこ'); ok(JSON.stringify(G.load(G.save(g))) === G.save(g), '保存');
}
const near = readFileSync('src/grow/town.js', 'utf8').match(/export const SPOT = (\{.*?\});/)[1], SPOT = Function(`return ${near}`)(); for (const [k, q] of Object.entries({ fire: 'fire', wall: 0, sea: 1, river: 2, wood: 'wood', stone: 'stone', glass: 'glass' })) ok(AT[k][0] === SPOT[q][0] && AT[k][1] === SPOT[q][1], `${k} の場所が3Dの町とちがう`);
ok(seen.size === 5, '5人とも、どこかの案で心配する'); ok(!G.load('{') && !G.load('{"v":1,"step":5,"fix":{},"deep":[],"got":{}}'), 'こわれた保存'); const T = []; const walk = (o) => { if (Array.isArray(o) && typeof o[0] === 'string' && (S.WHO[o[0]] ? o.length === 3 : o.length >= 2)) { T.push(o); } else if (o && typeof o === 'object') Object.values(o).forEach(walk); }; walk(S); ok(T.every((x) => x.every((s) => typeof s !== 'string' || s.length)), '空の言葉がない'); ok(!/核|アスロン|輪廻|ストレス/.test(JSON.stringify(S)), '書かない言葉');
console.log(bad ? `NG ${bad}` : `最初の1軒は全部OK（直し方 ${n}通り、言葉 ${T.length}）`); process.exit(bad ? 1 : 0);
