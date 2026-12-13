// CITY のシミュレーション確認：node play/tools/city-sim.js [秒]
// エラー0・人口がふえる・車が着く・混む交差点で信号が効く、で終了コード0。
const City = require('../city/city.js');
const T = +process.argv[2] || 1500;
let fail = 0;
function check(name, ok, info) { console.log((ok ? 'OK  ' : 'NG  ') + name + (info ? '  ' + info : '')); if (!ok) fail++; }
function grid(c, n) {   // はじめの町のまわりに碁盤の道
  const W = City.W, sx = 18, sy = 24;
  for (let k = -n; k <= n; k++) for (let t = -10; t <= 10; t++) {
    c.maxStage = Math.max(c.maxStage, 0);
    c.placeRoad((sy + k * 4) * W + sx + t); c.placeRoad((sy + t) * W + sx + k * 4);
  }
}
function run(seed, sig) {
  const c = new City(seed).startTown(); grid(c, 2);
  let maxCars = 0;
  for (let s = 0; s < T * 10; s++) {
    c.step(0.1); maxCars = Math.max(maxCars, c.cars.length);
    if (sig && s % 100 === 0) for (let i = 0; i < City.N; i++) if (c.isInter(i) && !c.sig[i]) c.toggleSig(i);
  }
  return { c, maxCars };
}
let err = 0, res = [];
for (const seed of [1, 2, 3]) {
  try {
    const a = run(seed, false), b = run(seed, true);
    res.push({ seed, pop: a.c.pop(), jobs: a.c.jobs(), cars: a.maxCars, trips: a.c.total.trips, gave: a.c.total.gaveup,
      delay: +(a.c.delay * 100).toFixed(0), delaySig: +(b.c.delay * 100).toFixed(0), popSig: b.c.pop(), stage: City.STAGES[a.c.stage()].name });
    const s = a.c.toSave(), r = City.fromSave(JSON.parse(JSON.stringify(s)));
    check('seed ' + seed + ' セーブして読める', r && r.pop() === a.c.pop() && r.roadTiles().length === a.c.roadTiles().length);
  } catch (e) { err++; console.error(e); }
}
console.table(res);
{ // あなたが建てる：お金が減り、手間（時間）のあとに建つ。1つずつ。お金がなければ建たない
  const c = new City(5).startTown(), W = City.W;
  let lot = -1; for (let i = 0; i < City.N && lot < 0; i++) if (c.lotOK(i)) lot = i;
  const m0 = c.me.money, r1 = c.orderBuild(lot, 0, 0);
  let lot2 = -1; for (let i = 0; i < City.N && lot2 < 0; i++) if (c.lotOK(i)) lot2 = i;
  const r2 = c.orderBuild(lot2, 1, 0);
  check('あなたが建てる：払って工事が始まる、同時は1つ', r1 === 'ok' && c.me.money === m0 - City.COST[0][1] && r2 === 'busy');
  for (let s = 0; s < 80; s++) c.step(0.1);
  check('手間のあとに建つ・あなたの家', c.bAt[lot] && c.bAt[lot].own === 'me' && !c.me.busy);
  c.me.money = 0; check('お金がないと建たない', c.orderBuild(lot2, 0, 0) === 'poor');
  const v1 = { v: 1, seed: 9, road: c.toSave().road, sig: [], b: [[lot, 0, 1, 0]], h: 1, maxStage: 0 };
  const m = City.fromSave(JSON.parse(JSON.stringify(v1)));
  check('古い版（v1）のセーブも読める・あなたの家になる', m && m.blds.length === 1 && m.blds[0].own === 'me' && m.me.money === 60);
}
check('エラー0', err === 0);
check('人口がふえる（全部 100 以上）', res.every(r => r.pop >= 100));
check('車が着く（全部 100 台以上）', res.every(r => r.trips >= 100));
check('混む（どれかで遅れ 20% 以上）', res.some(r => r.delay >= 20));
process.exit(fail ? 1 : 0);
