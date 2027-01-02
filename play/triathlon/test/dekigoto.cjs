// 出来事、思い出、まとめの確かめ： node play/triathlon/test/dekigoto.cjs
const assert = require('assert'), T = require('../engine.js'), E = require('../dekigoto.js'), town = JSON.parse(require('fs').readFileSync(__dirname + '/../../../triathlon-map/town.json'));
const pins = new Set(town.pins.map((p) => p.n)), base = 519; for (const e of E.EV) { assert(pins.has(e.at), e.at); for (const k of ['mio', 'genta', 'sora']) assert(e[k] && e[k].length < 50, e.k + k); }
for (const to of [600, 900, 2000, 5000, 29000]) for (const ago of [70, 400, 20000]) { const from = Math.max(519, to - ago), l = E.digest({ kid: 'mio', from, to, town, base, mine: [{ day: to - 5, n: 'x', x: 1, y: 1 }] }); assert(l.length <= 3 && l.length && l.every((m) => m.day > from && m.day <= to && (m.x != null || pins.has(m.at))), to + ' ' + ago); } // 先の物は出さない
const s = Object.assign(T.newGame(() => 0), { day: 700, built: [{ o: 'bench', p: 'saka', s: 0, d: 600 }] }), a = E.recall(s, T.named, 1e12); assert(a && !/\{o\}/.test(a)); assert(!E.recall(s, T.named, 1e12 + 1000)); assert.notEqual(E.recall(s, T.named, 1e12 + 7e5), a); assert(T.okSave(s));
console.log('OK 出来事', E.EV.length);
