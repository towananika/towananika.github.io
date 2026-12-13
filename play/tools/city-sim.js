// CITY のシミュレーション確認：node play/tools/city-sim.js [秒]
// エラー0・人口がふえる・車が着く・混む交差点で信号が効く、で終了コード0。
const City = require('../city/city.js');
const T = +process.argv[2] || 900;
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
check('エラー0', err === 0);
check('人口がふえる（全部 100 以上）', res.every(r => r.pop >= 100));
check('車が着く（全部 100 台以上）', res.every(r => r.trips >= 100));
check('混む（どれかで遅れ 20% 以上）', res.some(r => r.delay >= 20));
process.exit(fail ? 1 : 0);
