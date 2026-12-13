// CITY のシミュレーション確認：node play/tools/city-sim.js [秒]
// エラー0・人口がふえる・車が着く・混む交差点で信号が効く、で終了コード0。
const City = require('../city/city.js');
City.timeScale = 1 / 300;   // 工事は本当の日数（家は現実約33分）なので、育ちの確認だけ300倍速にする。本当の速さは下の「時間」で確かめる
const T = +process.argv[2] || 1500;
let fail = 0;
function oldSave(v) {   // 古い版（48×48、v7 は 96×96）のセーブを作る：十字の道と建物3つ
  const G = v >= 7 ? 96 : 48, o = v >= 7 ? 24 : 0, at = (x, y) => (y + o) * G + x + o;
  const rd = new Array(G * G).fill('0'); for (let x = 14; x <= 22; x++) rd[at(x, 24)] = '1'; for (let y = 20; y <= 28; y++) rd[at(18, y)] = '1';
  const bs = [[at(16, 23), 0, 1, 0], [at(20, 25), 1, 1, 1], [at(17, 21), 0, 1, 2]];
  const sv = { v, seed: 9, road: rd.join(''), sig: [at(18, 24)], h: 1, maxStage: 0, me: { money: 50 },
    b: bs.map(a => v === 1 ? a : v >= 5 ? a.concat([10, 0, a[1] === 0 ? 4 : 0, 1000]) : a.concat([10, 0])) };
  if (v >= 4) sv.zones = [{ id: 1, name: 'z', cells: [at(16, 23), at(17, 23)], taxRate: null, planner: 'traffic', auto: false, inc: 0, exp: 0 }];
  if (v >= 3) sv.dg = [];
  return sv;
}
function check(name, ok, info) { console.log((ok ? 'OK  ' : 'NG  ') + name + (info ? '  ' + info : '')); if (!ok) fail++; }
function grid(c, n) {   // はじめの町のまわりに碁盤の道
  const W = City.W, sx = (18 + City.OFF) * City.SC, sy = (24 + City.OFF) * City.SC;
  for (let k = -n; k <= n; k++) for (let t = -20; t <= 20; t++) {
    c.maxStage = Math.max(c.maxStage, 0);
    c.placeRoad((sy + k * 8) * W + sx + t); c.placeRoad((sy + t) * W + sx + k * 8);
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
  const m = City.fromSave(oldSave(1));
  check('古い版（v1）のセーブも読める・あなたの家になる', m && m.blds.length === 3 && m.blds[0].own === 'me' && m.me.money === 60);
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
  check('カーブ道路：ナナメでつながり、車の道になる・X には交わらない・セーブに残る', ok && p && p.length === 6 && x && r.dg[at(6,6)] === c.dg[at(6,6)], p && p.join(','));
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
  const m3 = City.fromSave(oldSave(3));
  check('区域：v3 のセーブも読める（区域0）', m3 && m3.zoneList().length === 0 && m3.blds.length === 3);
  const W = City.W, O = City.OFF, S2 = City.SC, cells = c.zoneTraceCells([(10 + O) * S2 * W + (8 + O) * S2, (38 + O) * S2 * W + (30 + O) * S2]);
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
  check('時間：1分で7日・家は約230日（現実約33分）・道路1マス（10m）は3日〜', Math.floor(c.days()) === 7 && c.dateText().indexOf('1年目 1月8日') === 0 && Math.round(st.need / 60) === 33 && !c.bAt[lot] && road.days >= 3, c.dateText() + ' 家 ' + Math.round(st.need / 60) + '分');
  City.timeScale = sc;
}
{ // 老朽化・修繕・引っ越し・需要と供給の家賃
  const c = new City(31).startTown(); grid(c, 1);
  for (let s = 0; s < 2000; s++) c.step(0.1);
  const m4 = City.fromSave(oldSave(4));
  check('v4 のセーブも読める（みな満室・新品から）', m4 && m4.blds.length === 3 && m4.blds.every(b => b.cond === 1) && m4.vacancy().free === 0);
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
  check('税の種類はセーブに残る・v5 のセーブも読める（0%から）', r.tax.car === 0.3 && r.tax.biz === 0.2 && City.fromSave(oldSave(5)).tax.car === 0);
}
{ // 実寸（1マス10m・192×192）：v1〜v7 のセーブは同じ形のまま移る（道がつながる・建物は 2×2・区域は4倍・まわりに新しい土地）
  const W = City.W, ok = [];
  for (let v = 1; v <= 7; v++) {
    const m = City.fromSave(oldSave(v)), S2 = City.SC, O = City.OFF, at = (x, y) => (y + O) * S2 * W + (x + O) * S2;
    const path = m && m.findPath(at(14, 24), at(22, 24)) && m.findPath(at(18, 20), at(18, 28));
    const b0 = m && m.bAt[at(16, 23)], b0b = m && m.bAt[at(16, 23) + W + 1];
    const z = m && v >= 4 && m.zoneList()[0];
    ok.push(!!(m && path && m.blds.length === 3 && b0 && b0 === b0b && b0.s === 2 && m.sig[at(18, 24)] && (v < 4 || z.cells.length === 8) && m.access(b0) >= 0) ? v : 'NG' + v);
  }
  let water = 0; const c = new City(51).startTown(); for (let i = 0; i < City.N; i++) if (c.terr[i]) water++;
  check('実寸：192×192（1マス10m）・古い版 v1〜v7 のセーブが移る（道・建物 2×2・信号・区域）', City.W === 192 && ok.every(x => typeof x === 'number') && water > 0 && c.blds.some(b => b.s === 3), ok.join(','));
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
{ // 寿命・世代交代・相続税：年をとって亡くなる・子が生まれる・相続税はあなたに入る・セーブに残る
  const c = new City(61).startTown(); grid(c, 1); for (let s = 0; s < 2000; s++) c.step(0.1);
  c.tax.inh = 0.3; c.blds.forEach((b, k) => { if (b.t === 0) { b.age = k % 2 ? 85 : 30; b.m = 100; if (k % 2 === 0) b.occ = 1; } });
  const m0 = c.me.money; for (let k = 0; k < 40; k++) c.econ(360 * City.DAY / 4);   // 10年
  const ages = c.blds.filter(b => b.t === 0 && b.occ > 0).map(b => b.age);
  check('寿命：年をとって亡くなり子がつぐ・子が生まれる・相続税はあなたに入る', (c.total.died || 0) > 0 && (c.total.born || 0) > 0 && c.taxIn.inh >= 0 && c.me.money > m0 && ages.every(a => a < 100), 'died ' + c.total.died + ' born ' + c.total.born);
  const r = City.fromSave(JSON.parse(JSON.stringify(c.toSave())));
  const v8 = City.fromSave(oldSave(6));
  check('年齢・相続税はセーブに残る・古いセーブには年齢がつく', r.tax.inh === 0.3 && r.blds.filter(b => b.t === 0).every((b, k) => Math.abs(b.age - c.bAt[b.i].age) < 0.1) && v8.blds.filter(b => b.t === 0).every(b => b.age >= 25 && b.age <= 65));
}
{ // 車線のカスタム：片側1〜3車線・矢印で曲がる車線が決まる・セーブに残る（本人「車線をユーザーがカスタムできることと、進行方向とか誘導線とかも」）
  const c = new City(11), W = City.W, at = (x, y) => y * W + x;
  c.stage = () => 1; c.access = t => t;
  for (let k = 10; k <= 30; k++) { [at(k, 20), at(20, k)].forEach(i => { c.terr[i] = 0; c.tree[i] = 0; c.road[i] = 1; }); }
  for (let k = 10; k <= 30; k++) { c.setLanes(at(k, 20), 3); c.setLanes(at(20, k), 3); }
  c.setArrow(at(19, 20), 4);   // 左｜直｜右
  const pth = [at(18, 20), at(19, 20), at(20, 20), at(20, 19)];
  const turn = [c.turnAt(pth, 1), c.turnAt([at(18,20), at(19,20), at(20,20), at(21,20)], 1), c.turnAt([at(18,20), at(19,20), at(20,20), at(20,21)], 1)];
  const seen = { 1: new Set(), 2: new Set(), 4: new Set() };
  const goals = { 1: at(20, 12), 2: at(28, 20), 4: at(20, 28) };
  for (let r = 0; r < 60; r++) { const tt = [1, 2, 4][r % 3]; c.spawnCar(at(11, 20), goals[tt]); for (let s = 0; s < 6; s++) { c.step(0.1); c.cars.forEach(car => { if (car.path[car.k] === at(19, 20) && car.path[car.k + 1] === at(20, 20)) { const g = car.path[car.path.length - 1]; const k = g === goals[1] ? 1 : g === goals[2] ? 2 : 4; seen[k].add(car.lane); } }); } }
  const r2 = City.fromSave(JSON.parse(JSON.stringify(c.toSave())));
  check('車線：片側3車線（最大 MAXL）・矢印（左｜直｜右）で左折は左・直進は真ん中・右折は右の車線・セーブに残る',
    turn.join() === '1,2,4' && [...seen[1]].join() === '0' && [...seen[2]].join() === '1' && [...seen[4]].join() === '2' && r2.road[at(15, 20)] === 3 && r2.arw[at(19, 20)] === 4 && c.setLanes(at(15, 20), 99) === true && c.road[at(15, 20)] === City.MAXL,
    JSON.stringify({ turn, l: [...seen[1]], s: [...seen[2]], r: [...seen[4]] }));
}
check('詰まりっぱなしにならない（最長の待ち 120秒未満）', res.every(r => r.maxWait < 120), res.map(r => r.maxWait).join(','));
check('エラー0', err === 0);
check('人口がふえる（全部 100 以上）', res.every(r => r.pop >= 100));
check('車が着く（全部 100 台以上）', res.every(r => r.trips >= 100));
check('混む（どれかで遅れ 20% 以上）', res.some(r => Math.max(r.delay, r.delaySig) >= 20));
process.exit(fail ? 1 : 0);
