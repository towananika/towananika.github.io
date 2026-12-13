// CITY のシミュレーション確認：node play/tools/city-sim.js [秒]
// エラー0・人口がふえる・車が着く・混む交差点で信号が効く、で終了コード0。
const City = require('../city/city.js');
City.timeScale = 1 / 300;   // 工事は本当の日数（家は現実約33分）なので、育ちの確認だけ300倍速にする。本当の速さは下の「時間」で確かめる
const T = +process.argv[2] || 1500;
let fail = 0;
function legacy(s) {   // いまのセーブを 48×48 のころの形に（真ん中だけ。古い版のセーブを作って移行を試す）
  const W = City.W, W0 = City.W0, O = City.OFF, inn = i => { const x = i % W - O, y = ((i / W) | 0) - O; return x >= 0 && y >= 0 && x < W0 && y < W0; };
  const back = i => (((i / W) | 0) - O) * W0 + (i % W) - O;
  const o = JSON.parse(JSON.stringify(s));
  let r = ''; for (let i = 0; i < W0 * W0; i++) r += s.road[((((i / W0) | 0) + O) * W) + (i % W0) + O]; o.road = r;
  const L = a => a.filter(inn).map(back), P = a => a.filter(x => inn(x[0])).map(x => [back(x[0])].concat(x.slice(1)));
  o.sig = L(s.sig || []); o.dg = P(s.dg || []); o.pdg = P(s.pdg || []); o.b = P(s.b || []); o.sites = P(s.sites || []);
  o.plan = L(s.plan || []); o.work = L(s.work || []); o.land = L(s.land || []);
  o.zones = (s.zones || []).map(z => Object.assign({}, z, { cells: L(z.cells) }));
  return o;
}
function check(name, ok, info) { console.log((ok ? 'OK  ' : 'NG  ') + name + (info ? '  ' + info : '')); if (!ok) fail++; }
function grid(c, n) {   // はじめの町のまわりに碁盤の道
  const W = City.W, sx = 18 + City.OFF, sy = 24 + City.OFF;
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
    res.push({ seed, pop: a.c.pop(), jobs: a.c.jobs(), cars: a.maxCars, trips: a.c.total.trips, rr: a.c.total.rerouted || 0, maxWait: Math.round(Math.max(0, ...a.c.cars.map(x => x.w))),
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
  c.me.money = 5000;
  const land = (() => { for (let i = 0; i < City.N; i++) if (c.owner(i) === 'town' && c.terr[i] === 0 && c.lotOK(i)) return i; })();
  check('土地を買うとあなたの登記、町の人はそこに建てない', c.buyLand(land) === 'ok' && c.owner(land) === 'me' && !c.lotOK(land) && c.lotOK(land, 'me'));
  const res = c.blds.filter(b => b.own !== 'me' && !b.busy);
  const c2 = City.fromSave(JSON.parse(JSON.stringify(c.toSave()))); c2.me.money = 5000;
  const outs = res.map(b => { const lo = c.offer(b, 1).r; const b2 = c2.bAt[b.i]; const hi = c2.offer(b2, c2.askPrice(b2)).r; return [lo, hi]; });
  check('交渉は住民による：安すぎると断る・売らない人もいる・言い値なら売る', outs.every(o => ['angry','no','never'].includes(o[0])) && outs.some(o => o[1] === 'yes') && outs.every(o => ['yes','never'].includes(o[1])), JSON.stringify(outs));
  const s2 = City.fromSave(JSON.parse(JSON.stringify(c.toSave())));
  check('登記はセーブに残る', s2.owner(land) === 'me' && s2.blds.filter(b => b.own === 'me').length === c.blds.filter(b => b.own === 'me').length);
  const v1 = { v: 1, seed: 9, road: legacy(c.toSave()).road, sig: [], b: [[(((lot / City.W) | 0) - City.OFF) * City.W0 + lot % City.W - City.OFF, 0, 1, 0]], h: 1, maxStage: 0 };
  const m = City.fromSave(JSON.parse(JSON.stringify(v1)));
  check('古い版（v1）のセーブも読める・あなたの家になる', m && m.blds.length === 1 && m.blds[0].own === 'me' && m.me.money === 60);
}
{ // 車は途中で消えない：走っている道を消しても車は残り、別の道で着く
  const c = new City(7).startTown(); grid(c, 2);
  for (let s = 0; s < 3000; s++) c.step(0.1);
  const busy = c.cars.filter(x => x.k + 2 < x.path.length).map(x => x.path[x.k + 2]);
  const n0 = c.cars.length, t0 = c.total.trips;
  busy.slice(0, 6).forEach(i => c.removeAt(i));
  check('道を消しても車は消えない', c.cars.length === n0, n0 + '台');
  const ids = new Set(c.cars.map(x => x.id));
  for (let s = 0; s < 3000; s++) c.step(0.1);
  const left = c.cars.filter(x => ids.has(x.id));
  const noWay = left.filter(x => !c.findPath(x.path[x.k + 1], x.path[x.path.length - 1])).length;
  check('消えた道の車も、道があれば別の道で着く（残りは道がなくて待つ車だけ）', left.length === noWay && c.total.trips > t0, 'のこり ' + left.length + '・道なし ' + noWay);
}
{ // カーブ道路：ナナメでつながる・X に交わらない・セーブに残る・古い版（v2）も読める
  const c = new City(11), W = City.W, at = (x, y) => y * W + x;
  [[5,5],[6,6],[7,7],[8,7],[9,7],[10,8]].forEach(([x, y]) => c.placeRoad(at(x, y)));
  const ok = c.linkDiag(at(5,5), 5) && c.linkDiag(at(6,6), 5) && c.linkDiag(at(9,7), 5);
  const p = c.findPath(at(5,5), at(10,8));
  c.placeRoad(at(6,5)); c.placeRoad(at(5,6));
  const x = !c.linkDiag(at(6,5), 6);
  const r = City.fromSave(JSON.parse(JSON.stringify(c.toSave())));
  const v2 = legacy(c.toSave()); v2.v = 2; delete v2.dg;
  check('カーブ道路：ナナメでつながり、車の道になる・X には交わらない・セーブに残る', ok && p && p.length === 6 && x && r.dg[at(6,6)] === c.dg[at(6,6)] && City.fromSave(v2).dg[at(6,6)] === 0, p && p.join(','));
}
{ // 道路の工事：すぐにはできない・材料と難しさで費用・作業員が給料に応じないと進まない
  const c = new City(13).startTown(), W = City.W;
  let a = -1; for (let i = 0; i < City.N && a < 0; i++) if (c.road[i] && c.road[i + 1] === 0 && c.canRoad(i + 1) && c.canRoad(i + 2) && c.canRoad(i + 3)) a = i;
  const tl = [a, a + 1, a + 2, a + 3]; c.me.money = 500;
  const cost = c.planMoney(tl); c.planPath(tl);
  const now = c.road[a + 1];
  c.me.pay = 0.5; for (let s = 0; s < 60; s++) c.step(0.1);
  const refused = !c.road[a + 1] && c.waitWhy === 'pay' && !c.total.roadPay;
  const r = City.fromSave(JSON.parse(JSON.stringify(c.toSave())));
  c.me.pay = 1.6; for (let s = 0; s < 200; s++) c.step(0.1);
  const built = tl.every(i => c.road[i]);
  check('道路は工事：すぐにはできない・安い給料だと作業員が来ない・給料を上げると費用を払って建つ・予定はセーブに残る', !now && refused && built && c.total.roadPay === cost && r.plan.length === 3 && cost > 0, 'cost ' + cost);
}
{ // 住民の経済・税・歩行者
  const c = new City(17).startTown(); grid(c, 1);
  for (let s = 0; s < 3000; s++) c.step(0.1);
  const m0 = c.me.money, t0 = c.town.money; c.taxRate = 0.3; c.econ(60);
  const taxed = c.me.money - m0;
  const c2 = City.fromSave(JSON.parse(JSON.stringify(c.toSave())));
  check('住民の経済：町に家賃が入る・税はあなたに入る・税が高いと来る人がへる・歩く人がいる・セーブに残る', c.town.money > 0 && taxed > 0 && c.taxMood < 1 && (c.total.walks || 0) > 0 && c2.taxRate === 0.3, 'tax ' + taxed.toFixed(1) + ' walks ' + c.total.walks + ' town ' + Math.round(c.town.money));
}
{ // 区域：v3 のセーブが v4 で読める・区域の税・計画係はいつもの工事を通す・町が買った土地に住民は建てない・セーブに残る
  const c = new City(21).startTown(); grid(c, 1);
  for (let s = 0; s < 1500; s++) c.step(0.1);
  const v3 = legacy(c.toSave()); v3.v = 3; delete v3.zones; delete v3.zoneNextId;
  const m3 = City.fromSave(JSON.parse(JSON.stringify(v3)));
  check('区域：v3 のセーブも読める（町はそのまま・区域0）', m3 && m3.zoneList().length === 0 && m3.pop() === c.pop() && m3.roadTiles().length === c.roadTiles().length && Math.floor(m3.me.money) === Math.floor(c.me.money));
  const W = City.W, O = City.OFF, cells = c.zoneTraceCells([(10 + O) * W + 8 + O, (38 + O) * W + 30 + O]);
  const r = c.zoneSet(null, cells, { name: '中央', taxRate: 0, planner: 'traffic', auto: true });
  c.taxRate = 0.3; const m0 = c.me.money; c.econ(60);
  const inside = c.blds.filter(b => b.t === 0 && c.zoneAt(b.i)).length, outside = c.blds.filter(b => b.t === 0 && !c.zoneAt(b.i)).length;
  check('区域の税 0% は区域の家から取らない（ほかは町の税率）', r.ok && inside > 0 && c.zoneGet(r.zone.id).inc === 0 && (outside === 0 || c.me.money > m0));
  c.me.money = 5000; const mine = cells.filter(i => c.lotOK(i)).slice(0, 6); mine.forEach(i => c.buyLand(i));
  const s0 = c.sites.length, p0 = c.plan.length + c.work.length + c.roadTiles().length;
  for (let s = 0; s < 1200; s++) c.step(0.1);
  const z = c.zoneStats(r.zone.id);
  check('計画係が工事を頼む（道路か建物）・支出に記録・町が買った土地に住民の建物なし', z.exp > 0 && (c.plan.length + c.work.length + c.roadTiles().length > p0 || c.sites.length > s0 || z.homes + z.jobs > 0) && mine.every(i => !c.bAt[i] || c.bAt[i].own === 'me') && c.me.money >= 0, 'exp ' + z.exp.toFixed(1));
  c.zoneConfigure(r.zone.id, { planner: 'green' });
  const g = City.fromSave(JSON.parse(JSON.stringify(c.toSave())));
  const gz = g.zoneGet(r.zone.id);
  check('区域はセーブに残る（名前・税率・計画係・収支）', g && gz && gz.name === '中央' && gz.taxRate === 0 && gz.planner === 'green' && gz.auto && Math.abs(gz.exp - c.zoneGet(r.zone.id).exp) < 1e-9 && g.zoneNextId === c.zoneNextId);
  const res2 = cells.filter(i => g.zoneIsReserved(i));
  check('緑の区域の保全マスには住民は建てない', res2.length > 0 && res2.every(i => !g.lotOK(i)));
}
{ // 道路工事の取り消し：予定は消え、工事中なら残りのお金がもどる。できた道路は消さない
  const sc0 = City.timeScale; City.timeScale = 1;
  const c = new City(23).startTown(), W = City.W; c.me.money = 1000;
  let row = -1; for (let y = 2; y < City.H - 2 && row < 0; y++) { let ok = true; for (let x = 2; x < 14; x++) if (!c.canRoad(y * W + x) || c.road[y * W + x]) ok = false; if (ok) row = y; }
  const tl = []; for (let x = 2; x < 14; x++) tl.push(row * W + x);
  c.planPath(tl); for (let s = 0; s < 5; s++) c.step(0.1);
  const m1 = c.me.money, working = c.work.length, n = c.cancelRoads(tl);
  check('道路工事の取り消し：予定も工事中も消え、工事中の分はお金がもどる', working > 0 && n === tl.length && c.plan.length === 0 && c.work.length === 0 && c.me.money > m1 && tl.every(i => !c.road[i] && !c.planAt[i]), 'もどった ' + (c.me.money - m1));
  City.timeScale = sc0;
}
{ // 時間：現実1分＝ゲーム1週間、工事は本当の日数の目安
  const sc = City.timeScale; City.timeScale = 1;
  const c = new City(29).startTown(); c.me.money = 999;
  let lot = -1; for (let i = 0; i < City.N && lot < 0; i++) if (c.lotOK(i, 'me')) lot = i;
  c.orderBuild(lot, 0, 0); const st = c.sites.find(x => x.own === 'me');
  for (let s = 0; s < 600; s++) c.step(0.1);   // 現実1分
  const road = c.tileCost(lot + 1);
  check('時間：1分で7日・家は約230日（現実約33分）・道路1マスは5日〜', Math.floor(c.days()) === 7 && c.dateText() === '1年目 1月8日' && Math.round(st.need / 60) === 33 && !c.bAt[lot] && road.days >= 5, c.dateText() + ' 家 ' + Math.round(st.need / 60) + '分');
  City.timeScale = sc;
}
{ // 老朽化・修繕・引っ越し・需要と供給の家賃
  const c = new City(31).startTown(); grid(c, 1);
  for (let s = 0; s < 2000; s++) c.step(0.1);
  const v4 = legacy(c.toSave()); v4.v = 4; v4.b = v4.b.map(a => a.slice(0, 6)); delete v4.rm;
  const m4 = City.fromSave(JSON.parse(JSON.stringify(v4)));
  check('v4 のセーブも読める（みな満室・新品から）', m4 && m4.blds.length === c.blds.length && m4.blds.every(b => b.cond === 1) && m4.vacancy().free === 0);
  const h = c.blds.find(b => b.t === 0 && b.own !== 'me'); h.m = 0; h.cond = 1;
  const poor = { t: 0, lv: 1, own: 0, m: 0, cond: 1 }; c.aging(poor, 360 * 5, 0);
  const kept = { t: 0, lv: 1, own: 0, m: 0, cond: 0.8 }; c.aging(kept, 360, 1);
  check('修繕費を払わないと古びる（5年で約25%）・払えば直る', Math.abs(poor.cond - 0.75) < 0.01 && kept.cond > 0.8);
  // 仕事がなくなると払えない → 安い家へ引っ越すか町を出る
  const p0 = c.pop(); c.blds.filter(b => b.t === 1).forEach(b => { c.bAt[b.i] = null; }); c.blds = c.blds.filter(b => b.t === 0);
  c.blds.forEach(b => { b.m = 0; }); for (let k = 0; k < 20; k++) c.econ(3);
  check('所得で払えない住民は引っ越す・町を出る（空き部屋ができる）', c.pop() < p0 && ((c.total.left || 0) + (c.total.moved || 0)) > 0 && c.vacancy().free > 0, 'pop ' + p0 + '→' + c.pop() + ' moved ' + (c.total.moved || 0) + ' left ' + (c.total.left || 0));
  for (let k = 0; k < 200; k++) c.econ(3); const highVac = c.rentMul;
  const d = new City(32).startTown(); grid(d, 1); for (let s = 0; s < 2000; s++) d.step(0.1);
  d.blds.forEach(b => { if (b.t === 1) b.lv = 3; }); for (let k = 0; k < 60; k++) d.econ(3);
  check('家賃は需要と供給：空きが多いと下がり、仕事が多く満室だと上がる・土地の値段も動く', highVac < 1 && d.rentMul > 1 && d.landPrice() !== c.landPrice(), 'rent ' + highVac.toFixed(2) + ' / ' + d.rentMul.toFixed(2));
  const r = City.fromSave(JSON.parse(JSON.stringify(c.toSave())));
  check('住んでいる人・建物の状態・家賃の倍率はセーブに残る', r.pop() === c.pop() && Math.abs(r.rentMul - c.rentMul) < 0.01);
}
{ // 税の種類：車の税で車がへる・税はあなたに入る・事業税・固定資産税・セーブに残る・v5 も読める
  const run = (car) => { const c = new City(41).startTown(); grid(c, 2); c.tax.car = car; c.tax.biz = 0.2; c.tax.prop = 0.2; let cars = 0; for (let s = 0; s < 3000; s++) { c.step(0.1); cars += c.cars.length; } return { c, cars }; };
  const a = run(0), b = run(0.3);
  check('車の税を上げると車がへる・車の税はあなたに入る', b.cars < a.cars * 0.6 && b.c.taxIn.car > 0 && (b.c.total.noCar || 0) > 0, 'cars ' + a.cars + '→' + b.cars);
  check('事業税・固定資産税もあなたに入る', a.c.taxIn.biz > 0 && a.c.taxIn.prop > 0, 'biz ' + a.c.taxIn.biz.toFixed(2) + ' prop ' + a.c.taxIn.prop.toFixed(2));
  const r = City.fromSave(JSON.parse(JSON.stringify(b.c.toSave())));
  const v5 = legacy(b.c.toSave()); v5.v = 5; delete v5.tx;
  check('税の種類はセーブに残る・v5 のセーブも読める（0%から）', r.tax.car === 0.3 && r.tax.biz === 0.2 && City.fromSave(JSON.parse(JSON.stringify(v5))).tax.car === 0);
}
{ // 地図の拡張：96×96。v6（48×48）の町は真ん中にそのまま移る（道路・建物・区域・土地の位置）
  const c = new City(51).startTown(); grid(c, 1); for (let s = 0; s < 1500; s++) c.step(0.1);
  c.zoneSet(null, c.zoneTraceCells([(City.OFF + 20) * City.W + City.OFF + 14, (City.OFF + 28) * City.W + City.OFF + 22]), { name: 'まち' });
  const v6 = legacy(c.toSave()); v6.v = 6;
  const m = City.fromSave(JSON.parse(JSON.stringify(v6)));
  const same = m && m.road.every((v, i) => v === c.road[i]) && m.blds.length === c.blds.length && m.blds.every(b => c.bAt[b.i] && c.bAt[b.i].t === b.t) && m.zoneList()[0].cells.join() === c.zoneList()[0].cells.join();
  let water = 0, out = 0; for (let i = 0; i < City.N; i++) { const x = i % City.W, y = (i / City.W) | 0; if (x < City.OFF || y < City.OFF || x >= City.OFF + City.W0 || y >= City.OFF + City.W0) { out++; if (m.terr[i]) water++; } }
  check('地図の拡張：96×96・前の町は真ん中にそのまま・まわりに新しい土地（川・池）', City.W === 96 && same && water > 0 && water < out * 0.3, 'water ' + water + '/' + out);
}
{ // 地球から場所をえらぶ：海・氷はだめ、海ぞいは海、砂漠は木がない、山は岩山・道は引けない、セーブに残る
  const E = require('../city/earth.js'), A = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_';
  const find = f => { for (let i = 0; i < E.ter.length; i++) { const p = City.placeFrom(E, i); if (p && f(p)) return p; } };
  const sea = find(p => p.sea[0] && p.ter === 2), des = find(p => p.ter === 4 && !p.river), mt = find(p => p.ter === 5);
  const cs = new City(3, sea).startTown(), cd = new City(3, des).startTown(), cm = new City(3, mt).startTown();
  const cnt = (c, f) => { let n = 0; for (let i = 0; i < City.N; i++) if (f(c, i)) n++; return n; };
  const east = cnt(cs, (c, i) => i % City.W > City.W - 6 && c.terr[i] === 1), rock = cnt(cm, (c, i) => c.terr[i] === 2);
  let rockTile = -1; for (let i = 0; i < City.N; i++) if (cm.terr[i] === 2) { rockTile = i; break; }
  const r = City.fromSave(JSON.parse(JSON.stringify(cm.toSave())));
  check('地球から場所：海はだめ・海ぞいは海・砂漠は木なし・山は岩山（道は引けない）・町ができる・セーブに残る',
    City.placeFrom(E, 0) === null && east > City.H * 3 && cnt(cd, (c, i) => c.tree[i]) === 0 && rock > 50 && !cm.canRoad(rockTile) &&
    cs.pop() > 0 && cd.pop() > 0 && cm.pop() > 0 && r.place.cell === mt.cell && r.terr.every((v, i) => v === cm.terr[i]), 'east ' + east + ' rock ' + rock);
}
check('詰まりっぱなしにならない（最長の待ち 120秒未満）', res.every(r => r.maxWait < 120), res.map(r => r.maxWait).join(','));
check('エラー0', err === 0);
check('人口がふえる（全部 100 以上）', res.every(r => r.pop >= 100));
check('車が着く（全部 100 台以上）', res.every(r => r.trips >= 100));
check('混む（どれかで遅れ 20% 以上）', res.some(r => Math.max(r.delay, r.delaySig) >= 20));
process.exit(fail ? 1 : 0);
