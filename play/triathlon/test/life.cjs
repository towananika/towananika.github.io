// 暮らしと経済の確かめ：30年まわして、飢え、値段の暴走、だれも働かない、お金のふえすぎが起きないか。不作が続く時も
const assert = require('assert'), L = require('../life.js');
const go = (bad, days) => { L.bad = bad; const s = L.start(0), r = { food: 1e9, lo: 9, hi: 0, cash: 0, debt: 0, work: 1e9, late: 0, fund: 1e9 };
  for (let i = 0; i < days; i++) { L.step(s); for (const k of ['ame', 'moto']) { const t = s.t[k]; r.food = Math.min(r.food, t.food / t.n); r.cash = Math.max(r.cash, t.wallet / t.g); r.fund = Math.min(r.fund, t.fund); for (const x of L.GK) { const v = t.price[x] / L.base(x); r.lo = Math.min(r.lo, v); r.hi = Math.max(r.hi, v); } for (const a of L.LIFE) r.late = Math.max(r.late, t.late[a]); if (i > 60) r.work = Math.min(r.work, L.LIFE.reduce((a, b) => a + t.hours[b], 0) / t.n); } for (const k in s.debt) r.debt = Math.max(r.debt, Math.abs(s.debt[k])); }
  L.bad = null; r.hunger = s.log.hunger; return r; };
const a = go(null, 10950); assert.equal(a.hunger, 0); assert(a.food > 15 && a.lo >= .799 && a.hi <= 1.301 && a.cash < 15 && a.debt <= 100 && a.work > .8 && a.late < 1 && a.fund > -10, JSON.stringify(a));
for (const f of [() => .65, (y) => (y / 3 % 8 < 3 ? .5 : 1), (y) => ((y / 3 | 0) === 4 ? .3 : 1)]) assert.equal(go(f, 5475).hunger, 0);
const one = JSON.stringify(L.to(5000).s); L.to(200); assert.equal(JSON.stringify(L.to(5000).s), one); L.to(4990); assert.equal(JSON.stringify(L.to(5000).s), one); // 同じ日付なら同じ結果
const s = L.to(700).s; for (const p of L.PEOPLE) { const n = s.now[p.i]; if (p.a === 'c' && n) assert(!L.ACT[n[0]].pay, 'children do not do paid work'); }
console.log('OK 30年', JSON.stringify(Object.fromEntries(Object.entries(a).map(([k, v]) => [k, +v.toFixed(2)]))));
// 相談で決まった決まりがあっても、飢えない（どの組み合わせでも）
for (const o of [{ rain: 0 }, { work: 0 }, { week: 0 }, { rain: 0, week: 0 }]) { L.rule(o); const r = go(null, 10950), b = go(() => .65, 5475); assert(!r.hunger && !b.hunger && r.late < 2.5 && r.hi <= 1.301, JSON.stringify([o, r])); console.log('決まり', JSON.stringify(o), 'いちばんたまった仕事', r.late.toFixed(2), '食べ物', r.food.toFixed(0)); } L.rule(null);
// 100年後の町（12月15日から）：人数が多くても、見本の人だけで計算する。飢えない、値段が暴れない、軽い
{ L.setup(290, 140, 105); assert(L.F > 1 && L.PEOPLE.length < 110); const t0 = Date.now(), s = L.to(3000).s, ms = Date.now() - t0, h = s.log.hunger; for (const k of ['ame', 'moto']) for (const x of L.GK) { const v = s.t[k].price[x] / L.base(x); assert(v >= .799 && v <= 1.301); } assert.equal(h, 0); assert(s.bank.on); const long = L.to(3600 * 9).s; assert.equal(long.log.hunger, 0); assert(ms < 1500, ms + 'ms'); console.log('100年後 見本', L.PEOPLE.length, '×' + L.F, ms + 'ms'); }
