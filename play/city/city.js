/* CITY 都市をつくる — シミュレーションの中身（画面なし。node でも動く）
   道路を引く → 家と仕事場が道ぞいに勝手に建つ → 車1台ずつが通勤し、混むと並ぶ。
   セーブは版番号つき（migrate）。更新してもプレイヤーの町は消さない。 */
(function (root) {
'use strict';
/* 地図の広さ（本人 2026-12-13「マップ拡張を最優先とする」）：48×48 → 96×96。前の町は真ん中（OFF だけずらす）にそのまま移す（セーブ v7） */
var W0 = 48, OFF = 24, GW = 96;
/* 実寸（本人 2026-12-13「道路、建物など実際のサイズに合わせる」、カード「設計どおり、実寸から」）：1マス＝10m。
   地形は 96×96（20m）で作って 2 倍にのばす。地図は 192×192＝約1.9km 四方。家・店は 2×2（20m）、工場は 3×3（30m）。道路1マス＝10m（片側1車線）。セーブ v8 */
var SC = 2, W = GW * SC, H = W, N = W * H;
var DX = [1, 0, -1, 0, 1, 1, -1, -1], DY = [0, 1, 0, -1, -1, 1, 1, -1];   // 0東 1南 2西 3北 4北東 5南東 6南西 7北西（4〜7はナナメ）
var LEN = [1, 1, 1, 1, Math.SQRT2, Math.SQRT2, Math.SQRT2, Math.SQRT2];
var MAXL = 8;   // 片側の車線（本人「車線は敷くほどできるようにしたい」）。4車線から上は道の両わきに建物がないこと
// 車線の矢印のかた：[名前, 左の車線, 真ん中, 右の車線, 2車線のときの左, 右]（向きビット 1左 2直進 4右）
var ARW = [['自動'], ['左＋直｜直＋右', 3, 2, 6, 3, 6], ['左折専用', 1, 2, 6, 1, 6], ['右折専用', 3, 2, 4, 3, 4], ['左｜直｜右', 1, 2, 4, 1, 6]];
function arwMask(v, L, l) {   // かた v・L 車線のとき 車線 l（0＝左）で行ける向き。0 は制限なし
  var a = ARW[v]; if (!a || a.length < 2 || L < 2) return 0;
  if (L === 2) return l === 0 ? a[4] : a[5];
  return l === 0 ? a[1] : l === L - 1 ? a[3] : a[2];
}
function opp(d) { return d < 4 ? (d + 2) % 4 : 4 + (d - 2) % 4; }
var SPEED = 3.0;          // 車の速さ（マス/秒。1マス10m）
var GAP = 0.34;           // 前の車との間（マス）
var CROSS = 0.42;         // 信号なし交差点：1台通るのにかかる秒
var CYCLE = 7;            // 信号：片方が青の秒
var STUCK = 25;           // 先頭で25秒動けないと、別の道を探す（車は消さない。本人 2026-12-13「車は途中で消えない」）
var SQUEEZE = 40;         // 40秒待ったら、間をつめて次の道に入る（詰まりの輪をほどく）
var POP = [0, 4, 12, 30], JOBS = [0, 5, 14, 34];
var STAGES = [
  { name: '村', pop: 0 }, { name: '町', pop: 100 }, { name: '市', pop: 600 }, { name: '大都市', pop: 2000 }
];
var SAVE_VER = 9;
// 建物はキャラが自分のお金と手間で建てる（本人 2026-12-13）。[種類][段階] = お金、TIME = 手間（秒）
var COST = [[0, 30, 80, 200], [0, 40, 100, 240]];
/* 時間（本人 2026-12-13「時間システムを導入。道路をしくとか、建物をたてるときの本当にかかる時間の目安を適用する」、カード「現実1分＝ゲーム1週間」）
   ゲームの1日 = DAY 秒（現実）。工事の日数は本当の目安：一戸建て 着工→完成 約7.6か月（米国勢調査 2024）、
   集合住宅 約15か月（2019）、20階ほどの建物 約2.5年。道路 1マス（約20m）ふつう5日・木を切ると+2日・橋 45日。 */
var DAY = 60 / 7;                       // 現実1分 = 7日
var BDAYS = [0, 230, 450, 900];         // 建物の段階ごとの工事日数
var TIME = BDAYS.map(function (d) { return d * DAY; });   // 手間（秒）
var COMP = [0, 15, 40, 100];     // 人の建物をこわす時の立ち退き料

function rng(seed) {
  var s = (seed >>> 0) || 1;
  return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

function genOld(seed) {   // 48×48 のころの地形（前の町の地形を1マスも変えない）
  var W = W0, H = W0, N = W0 * W0;
  var r = rng(seed * 7 + 3);
  var terr = new Uint8Array(N), tree = new Uint8Array(N);
  function noise(sc) {
    var gw = Math.ceil(W / sc) + 3, gh = Math.ceil(H / sc) + 3, g = [];
    for (var k = 0; k < gw * gh; k++) g.push(r());
    return function (x, y) {
      var fx = x / sc, fy = y / sc, ix = Math.floor(fx), iy = Math.floor(fy), dx = fx - ix, dy = fy - iy;
      var sx = dx * dx * (3 - 2 * dx), sy = dy * dy * (3 - 2 * dy);
      var a = g[iy * gw + ix], b = g[iy * gw + ix + 1], c = g[(iy + 1) * gw + ix], d = g[(iy + 1) * gw + ix + 1];
      return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
    };
  }
  var n1 = noise(9), n2 = noise(4), n3 = noise(6);
  var rx0 = W * (0.64 + r() * 0.1), ph = r() * 6.28, amp = 2.5 + r() * 2.5;
  var sx = 18, sy = 24;
  for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
    var i = y * W + x;
    var cx = rx0 + Math.sin(y / 7 + ph) * amp + (n2(x, y) - 0.5) * 2.5;
    var wd = 1.3 + n1(x, y) * 1.1;
    var water = Math.abs(x - cx) < wd;
    var far = Math.hypot(x - sx, y - sy) > 11;
    if (far && n3(x + 30, y + 30) > 0.8) water = true;            // 池
    terr[i] = water ? 1 : 0;
    if (!water && Math.hypot(x - sx, y - sy) > 4 && n2(x + 60, y) * 0.55 + n1(x + 20, y + 20) * 0.6 > 0.72) tree[i] = 1;
  }
  return { terr: terr, tree: tree, sx: sx, sy: sy, rx0: rx0, ph: ph, amp: amp };
}

function genTerrain(seed) {   // 96×96：真ん中は前の地形のまま、まわりは同じ川がつづく新しい土地
  var o = genOld(seed), r = rng(seed * 13 + 5);
  var terr = new Uint8Array((GW * GW)), tree = new Uint8Array((GW * GW));
  function noise(sc) {
    var gw = Math.ceil(GW / sc) + 3, gh = Math.ceil(GW / sc) + 3, g = [];
    for (var k = 0; k < gw * gh; k++) g.push(r());
    return function (x, y) {
      var fx = x / sc, fy = y / sc, ix = Math.floor(fx), iy = Math.floor(fy), dx = fx - ix, dy = fy - iy;
      var sx = dx * dx * (3 - 2 * dx), sy = dy * dy * (3 - 2 * dy);
      var a = g[iy * gw + ix], b = g[iy * gw + ix + 1], c = g[(iy + 1) * gw + ix], d = g[(iy + 1) * gw + ix + 1];
      return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
    };
  }
  var n1 = noise(9), n2 = noise(4), n3 = noise(6), n4 = noise(14);
  var sx = o.sx + OFF, sy = o.sy + OFF;
  for (var y = 0; y < GW; y++) for (var x = 0; x < GW; x++) {
    var i = y * GW + x, ox = x - OFF, oy = y - OFF;
    if (ox >= 0 && oy >= 0 && ox < W0 && oy < W0) { terr[i] = o.terr[oy * W0 + ox]; tree[i] = o.tree[oy * W0 + ox]; continue; }
    var cx = OFF + o.rx0 + Math.sin(oy / 7 + o.ph) * o.amp + (n2(x, y) - 0.5) * 2.5;
    var water = Math.abs(x - cx) < 1.3 + n1(x, y) * 1.1;
    if (n3(x + 30, y + 30) > 0.8) water = true;                     // 池
    if (n4(x, y) > 0.86) water = true;                              // 湖
    terr[i] = water ? 1 : 0;
    if (!water && n2(x + 60, y) * 0.55 + n1(x + 20, y + 20) * 0.6 > 0.72) tree[i] = 1;
  }
  return { terr: terr, tree: tree, sx: sx, sy: sy };
}

/* 地球から場所をえらんだ町（本人 2026-12-13 カード「町の場所を地球からえらぶ」）：その土地らしい地形（海・川・森・砂漠・山）
   place = { lat, lon, ter: 2平地|3森|4砂漠|5山, river, sea: [東,南,西,北] 海がある向き, name } */
var BIOME = { 2: { tree: 0.72, pond: 0.8, rock: 2 }, 3: { tree: 0.56, pond: 0.82, rock: 2 }, 4: { tree: 9, pond: 9, rock: 0.78 }, 5: { tree: 0.66, pond: 0.86, rock: 0.6 } };
function genPlace(seed, pl) {
  var r = rng(seed * 17 + 11), terr = new Uint8Array((GW * GW)), tree = new Uint8Array((GW * GW));
  function noise(sc) {
    var gw = Math.ceil(GW / sc) + 3, gh = Math.ceil(GW / sc) + 3, g = [];
    for (var k = 0; k < gw * gh; k++) g.push(r());
    return function (x, y) {
      var fx = x / sc, fy = y / sc, ix = Math.floor(fx), iy = Math.floor(fy), dx = fx - ix, dy = fy - iy;
      var sx = dx * dx * (3 - 2 * dx), sy = dy * dy * (3 - 2 * dy);
      var a = g[iy * gw + ix], b = g[iy * gw + ix + 1], c = g[(iy + 1) * gw + ix], d = g[(iy + 1) * gw + ix + 1];
      return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
    };
  }
  var n1 = noise(9), n2 = noise(4), n3 = noise(6), n4 = noise(7), n5 = noise(16);
  var bi = BIOME[pl.ter] || BIOME[2], sea = pl.sea || [0, 0, 0, 0];
  var rx0 = GW * (0.62 + r() * 0.12), ph = r() * 6.28, amp = 3 + r() * 3, sx = GW / 2, sy = GW / 2;
  for (var y = 0; y < GW; y++) for (var x = 0; x < GW; x++) {
    var i = y * GW + x, water = false, far = Math.hypot(x - sx, y - sy);
    var edge = [GW - 1 - x, GW - 1 - y, x, y];   // 東・南・西・北の端までの距離
    for (var s2 = 0; s2 < 4; s2++) if (sea[s2] && edge[s2] < 20 + (n5(x + s2 * 13, y) - 0.5) * 16) water = true;   // 海岸
    if (pl.river) { var cx = rx0 + Math.sin(y / 9 + ph) * amp + (n2(x, y) - 0.5) * 3; if (Math.abs(x - cx) < 1.5 + n1(x, y) * 1.4) water = true; }
    if (far > 11 && n3(x + 30, y + 30) > bi.pond) water = true;   // 池・オアシス
    terr[i] = water ? 1 : 0;
    if (!water && far > 7 && n4(x, y) > bi.rock) terr[i] = 2;     // 岩山（建てられない・道も引けない）
    if (terr[i] === 0 && far > 4 && n2(x + 60, y) * 0.55 + n1(x + 20, y + 20) * 0.6 > bi.tree) tree[i] = 1;
  }
  // 町のはじまり：真ん中の近くの陸
  var best = -1, bd = 1e9;
  for (var j = 0; j < (GW * GW); j++) if (terr[j] === 0) { var d = Math.hypot(j % GW - sx, ((j / GW) | 0) - sy); if (d < bd) { bd = d; best = j; } }
  if (best >= 0) { sx = best % GW; sy = (best / GW) | 0; }
  for (var k2 = 0; k2 < (GW * GW); k2++) if (Math.hypot(k2 % GW - sx, ((k2 / GW) | 0) - sy) < 6 && terr[k2] === 2) terr[k2] = 0;
  return { terr: terr, tree: tree, sx: sx, sy: sy };
}
/* 地球の地図（earth.js）の1マスから場所をつくる */
var EA = '0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ-_';
City.placeFrom = function (E, idx) {
  var C = E.COLS, R = E.ROWS, rr = (idx / C) | 0, cc = idx % C, RH = Math.sqrt(3) / 2;
  var ter = function (r2, c2) { if (r2 < 0 || r2 >= R) return 1; return EA.indexOf(E.ter[r2 * C + ((c2 % C) + C) % C]) & 15; };
  var v = EA.indexOf(E.ter[idx]), t = v & 15;
  if (t === 0 || t === 1) return null;   // 海・氷には町をつくれない
  return { lat: Math.round((E.LAT0 - (rr + 0.5) * RH * E.D) * 10) / 10, lon: Math.round((-180 + (cc + 0.5 + 0.5 * (rr & 1)) * E.D) * 10) / 10,
    ter: t, river: v >= 16, cell: idx, sea: [ter(rr, cc + 1) === 0 ? 1 : 0, ter(rr + 1, cc) === 0 ? 1 : 0, ter(rr, cc - 1) === 0 ? 1 : 0, ter(rr - 1, cc) === 0 ? 1 : 0] };
};
function up2(t) {   // 20m の地形を 10m のマスにのばす
  var terr = new Uint8Array(N), tree = new Uint8Array(N);
  for (var i = 0; i < N; i++) { var g = (((i / W) | 0) >> 1) * GW + ((i % W) >> 1); terr[i] = t.terr[g]; tree[i] = t.tree[g]; }
  return { terr: terr, tree: tree, sx: t.sx * SC, sy: t.sy * SC };
}
function fp(t, kind) { return t === 1 && kind >= 2 ? 3 : 2; }   // 建物がしめるマス（一辺）
function City(seed, place) {
  this.seed = seed >>> 0;
  this.place = place || null;
  var t = up2(place ? genPlace(this.seed, place) : genTerrain(this.seed));
  this.terr = t.terr; this.tree = t.tree; this.sx0 = t.sx; this.sy0 = t.sy;
  this.road = new Uint8Array(N);     // 0=なし 1=片側1車線 2=片側2車線
  this.dg = new Uint8Array(N);       // ナナメのつながり（bit k = 方向 4+k）。カーブ道路はナナメと縦横のつながりでできる
  this.sig = new Uint8Array(N);
  this.arw = new Uint8Array(N);       // 車線の矢印（0 自動、ARW のかた。このマスから交差点へ入る車線ごとの進む向き）
  this.bAt = new Array(N).fill(null);
  this.blds = [];
  this.cars = [];
  this.q = {};                       // 道の向き(key=i*8+d) → [車線ごとの列]
  this.lock = new Float64Array(N);
  this.wait = new Float64Array(N);   // 交差点の待ち（色づけ用）
  this.time = 0; this.tick = 0;
  this.r = rng(this.seed * 31 + 11);
  this.h = 1;                        // 満足（0.1〜1）
  this.ratios = [];                  // 最近の通勤：実際/すいている時
  this.maxStage = 0;
  this.total = { trips: 0, gaveup: 0, roads: 0 };
  this.events = [];
  this.growT = 0; this.nextId = 1;
  this.dirty = true;                 // 地面の描きなおし
  this.started = Date.now();
  this.sites = []; this.siteAt = new Array(N).fill(null);   // 工事中
  this.me = { money: 60, busy: false };                       // あなた（プレイヤーのキャラ）
  this.landMe = new Uint8Array(N);                            // 土地登記：あなたの土地
  // 道路の工事（本人 2026-12-13「建てるまで時間がかかる」「作業の難易度、材料によって費用が発生」「費用に労働者が応じてくれないと、けんせつはできない」）
  this.plan = []; this.planAt = new Uint8Array(N); this.pdg = new Uint8Array(N); this.work = [];
  this.me.pay = 1.2;                                            // あなたが出す給料（0.9 安め・1.2 ふつう・1.5 高め）
  this.waitWhy = '';
  this.town = { money: 100, inc: 0, exp: 0 }; this.taxRate = 0; this.taxMood = 1; this.tax = { biz: 0, prop: 0, car: 0, inh: 0 }; this.taxIn = { inc: 0, biz: 0, prop: 0, car: 0, inh: 0 }; this.walkers = [];   // 町の財布・税・歩く人
}
var P = City.prototype;

P.xy = function (i) { return [i % W, (i / W) | 0]; };
P.cells = function (i, s) {   // i を左上に s×s のマス（地図の外にはみ出すと null）
  var x = i % W, y = (i / W) | 0, o = []; if (i < 0 || x + s > W || y + s > H) return null;
  for (var dy = 0; dy < s; dy++) for (var dx = 0; dx < s; dx++) o.push(i + dy * W + dx); return o;
};
P.cover = function (arr, i, s, v) { var c = this.cells(i, s) || [i]; for (var k = 0; k < c.length; k++) arr[c[k]] = v; return c; };
P.nb = function (i, d) {
  var x = i % W + DX[d], y = ((i / W) | 0) + DY[d];
  return (x < 0 || y < 0 || x >= W || y >= H) ? -1 : y * W + x;
};
P.linked = function (i, d) {   // i から d の向きへ道がつながっているか（縦横はとなりが道ならつながる。ナナメは dg）
  var j = this.nb(i, d);
  if (j < 0 || !this.road[j]) return -1;
  if (d >= 4 && !(this.dg[i] >> (d - 4) & 1)) return -1;
  return j;
};
P.roadN = function (i) {
  var c = 0; for (var d = 0; d < 8; d++) if (this.linked(i, d) >= 0) c++; return c;
};
P.crossing = function (a, d) {   // ナナメ a→d と X に交わるナナメがあるか
  var x = a % W, y = (a / W) | 0, b = (y) * W + x + DX[d], c = (y + DY[d]) * W + x;
  if (x + DX[d] < 0 || x + DX[d] >= W || y + DY[d] < 0 || y + DY[d] >= H) return false;
  var dd = DY[d] * DX[d] < 0 ? (DX[d] > 0 ? 7 : 5) : (DX[d] > 0 ? 6 : 4);   // b から c へのナナメの向き
  return !!(this.dg[b] >> (dd - 4) & 1);
};
P.canDiag = function (a, d) { var j = this.nb(a, d); return j >= 0 && d >= 4 && !this.crossing(a, d); };
P.linkDiag = function (a, d) {   // 両はしが道のときだけつなぐ
  var j = this.nb(a, d);
  if (j < 0 || d < 4 || !this.road[a] || !this.road[j] || this.crossing(a, d)) return false;
  this.dg[a] |= 1 << (d - 4); this.dg[j] |= 1 << (opp(d) - 4); this.fixSignals(a); this.fixSignals(j); this.dirty = true;
  return true;
};
P.isInter = function (i) { return this.road[i] > 0 && this.roadN(i) >= 3; };
P.stage = function () {
  var p = this.pop(), s = 0;
  for (var k = 0; k < STAGES.length; k++) if (p >= STAGES[k].pop) s = k;
  return Math.max(s, this.maxStage);
};
function occ(b) { return b.occ === undefined ? POP[b.lv] : b.occ; }   // 住んでいる人（空き部屋があると POP より少ない）
P.pop = function () { var s = 0; for (var k = 0; k < this.blds.length; k++) if (this.blds[k].t === 0) s += occ(this.blds[k]); return s; };
P.vacancy = function () { var cap = 0, live = 0; for (var k = 0; k < this.blds.length; k++) { var b = this.blds[k]; if (b.t === 0) { cap += POP[b.lv]; live += occ(b); } } return { cap: cap, free: cap - live, rate: cap ? (cap - live) / cap : 0 }; };
P.jobs = function () { var s = 0; for (var k = 0; k < this.blds.length; k++) if (this.blds[k].t === 1) s += JOBS[this.blds[k].lv]; return s; };

/* ---------- 道路をいじる ---------- */
P.canRoad = function (i) {
  if (i < 0 || this.road[i]) return false;
  if (this.bAt[i] || this.siteAt[i] || this.planAt[i]) return false;
  if (this.terr[i] === 1 && this.stage() < 1) return false;      // 橋は「町」から
  if (this.terr[i] === 2) return false;                          // 岩山には引けない
  return true;
};
P.placeRoad = function (i) {
  if (!this.canRoad(i)) return false;
  this.road[i] = 1; this.tree[i] = 0; this.total.roads++;
  this.fixSignals(i); this.dirty = true;
  return true;
};
P.fixSignals = function (i) {
  for (var d = -1; d < 8; d++) { var j = d < 0 ? i : this.nb(i, d); if (j >= 0 && this.sig[j] && !this.isInter(j)) this.sig[j] = 0; }
};
P.removeAt = function (i) {
  if (i < 0) return false;
  if (this.planAt[i]) {                       // 道路の工事の予定をやめる（まだ払っていなければ0。工事中なら、まだ作っていない分のお金がもどる）
    this.planAt[i] = 0; var pk = this.plan.indexOf(i); if (pk >= 0) this.plan.splice(pk, 1);
    for (var wk = this.work.length - 1; wk >= 0; wk--) if (this.work[wk].i === i) {
      var ww = this.work[wk], paid = ww.pay !== undefined ? ww.pay : this.tileCost(i).money;
      this.me.money += Math.floor(paid * Math.max(0, 1 - ww.prog / ww.need)); this.work.splice(wk, 1);
    }
    for (var pd = 4; pd < 8; pd++) if (this.pdg[i] >> (pd - 4) & 1) { var pj = this.nb(i, pd); if (pj >= 0) this.pdg[pj] &= ~(1 << (opp(pd) - 4)); }
    this.pdg[i] = 0; return 'plan';
  }
  var st = this.siteAt[i];
  if (st) {                                   // 工事をやめる（半分もどる）
    this.cover(this.siteAt, st.i, st.s || 1, null); this.sites.splice(this.sites.indexOf(st), 1);
    if (st.own === 'me') { this.me.busy = false; this.me.money += Math.floor(st.cost / 2); }
    else if (st.by) st.by.busy = false;
    return 'site';
  }
  var b = this.bAt[i];
  if (b) {
    if (b.own !== 'me') {                     // 人の建物は立ち退き料を払ってこわす
      var comp = COMP[b.lv];
      if (this.me.money < comp) return 'poor';
      this.me.money -= comp;
    }
    this.cover(this.bAt, b.i, b.s || 1, null); this.blds.splice(this.blds.indexOf(b), 1); this.dirty = true; return 'bld';
  }
  if (this.road[i]) {
    this.road[i] = 0; this.sig[i] = 0; this.arw[i] = 0;   // 走っている車は残る（次の角で別の道を探す）
    for (var dd = 4; dd < 8; dd++) if (this.dg[i] >> (dd - 4) & 1) { var jj = this.nb(i, dd); if (jj >= 0) this.dg[jj] &= ~(1 << (opp(dd) - 4)); }
    this.dg[i] = 0; this.fixSignals(i);
    this.dirty = true; return 'road';
  }
  return false;
};
P.setLanes = function (i, n) {   // 片側 1〜3 車線（本人「車線をユーザーがカスタムできる」）
  n = Math.max(1, Math.min(MAXL, n | 0));
  if (!this.road[i] || this.stage() < 1) return false;
  if (this.road[i] === n) return false;
  if (n >= 4 && n > this.road[i]) {   // 広い道は両わき（道に直角のとなり）に建物がないこと
    var self = this, x = i % W, y = (i / W) | 0, reach = Math.ceil((n - 3) / 3);
    for (var dx = -reach; dx <= reach; dx++) for (var dy = -reach; dy <= reach; dy++) {
      var xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
      if (self.bAt[yy * W + xx] || self.siteAt[yy * W + xx]) return 'space';
    }
  }
  this.road[i] = n; return true;
};
P.setArrow = function (i, v) {   // 車線の矢印のかた（ARW）。交差点の手前のマスにつける
  if (!this.road[i] || this.stage() < 1) return false;
  v = ((v | 0) % ARW.length + ARW.length) % ARW.length;
  this.arw[i] = v; return true;
};
P.turnAt = function (path, k) {   // path[k]→path[k+1] の道の先（交差点）で曲がる向き：1 左・2 直進・4 右（0 は交差点でない／着く）
  if (k + 2 >= path.length || !this.isInter(path[k + 1])) return 0;
  var d1 = this.dirTo(path[k], path[k + 1]), d2 = this.dirTo(path[k + 1], path[k + 2]);
  if (d1 < 0 || d2 < 0) return 0;
  var cr = DX[d1] * DY[d2] - DY[d1] * DX[d2], dt = DX[d1] * DX[d2] + DY[d1] * DY[d2];
  if (dt > 0 && Math.abs(cr) <= dt) return 2;   // 45° までは直進
  return cr > 0 ? 4 : 1;                          // 画面は y が下：右回り＝右折。Uターンは左あつかい
};
P.laneOK = function (i, L, turn) {   // 入ってよい車線のビット（車線0＝いちばん左＝中央より）
  var all = (1 << L) - 1, v = this.arw[i] || 0;
  if (!turn || !v || L < 2) return all;
  var ok = 0; for (var l = 0; l < L; l++) if (arwMask(v, L, l) & turn) ok |= 1 << l;
  return ok || all;
};
P.toggleSig = function (i) {
  if (!this.isInter(i)) return false;
  this.sig[i] = this.sig[i] ? 0 : 1; return true;
};
P.green = function (i) {   // 0 = 東西が青, 1 = 南北が青
  return Math.floor((this.time + (i * 2.3) % CYCLE) / CYCLE) % 2;
};

/* ---------- 列（車線ごと） ---------- */
P.lanes = function (a, b) { return Math.min(this.road[a] || 1, this.road[b] || 1); };
P.qOf = function (a, d) {
  var key = a * 8 + d, q = this.q[key];
  if (!q) { q = this.q[key] = []; for (var l = 0; l < MAXL; l++) q.push([]); }
  return q;
};
P.load = function (a, d) {   // 0〜1：その向きの道の混み
  var q = this.q[a * 8 + d]; if (!q) return 0;
  var j = this.nb(a, d), L = j >= 0 ? this.lanes(a, j) : 1;
  var n = 0; for (var l = 0; l < L; l++) n += q[l].length;
  return Math.min(1, n / (L * (LEN[d] / GAP)));
};
P.dirTo = function (a, b) { for (var d = 0; d < 8; d++) if (this.nb(a, d) === b) return d; return -1; };

/* ---------- 道さがし（A*：混みと交差点を考える） ---------- */
P.findPath = function (s, g) {
  if (s === g) return null;
  var gs = new Float64Array(N).fill(Infinity), from = new Int32Array(N).fill(-1);
  var gx = g % W, gy = (g / W) | 0;
  var heap = [], self = this;
  function hz(i) { var dx = Math.abs(i % W - gx), dy = Math.abs(((i / W) | 0) - gy); return Math.max(dx, dy) + 0.4142 * Math.min(dx, dy); }   // ナナメもある距離
  function push(i, f) { heap.push([f, i]); var k = heap.length - 1; while (k > 0) { var p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; var t = heap[p]; heap[p] = heap[k]; heap[k] = t; k = p; } }
  function pop() { var top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; var k = 0; for (;;) { var l = 2 * k + 1, r2 = l + 1, m = k; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r2 < heap.length && heap[r2][0] < heap[m][0]) m = r2; if (m === k) break; var t = heap[m]; heap[m] = heap[k]; heap[k] = t; k = m; } } return top; }
  gs[s] = 0; push(s, 0);
  while (heap.length) {
    var top = pop(), i = top[1];
    if (i === g) break;
    if (top[0] - hz(i) > gs[i] + 1e-9) continue;
    for (var d = 0; d < 8; d++) {
      var j = self.nb(i, d); if (j < 0 || !self.road[j]) continue;
      if (d >= 4 && !(self.dg[i] >> (d - 4) & 1)) continue;
      var c = LEN[d] * (1 + self.load(i, d) * 2.2);
      if (self.isInter(j)) c += self.sig[j] ? 0.45 : 0.2 + Math.min(2, self.wait[j] * 0.15);
      var ng = gs[i] + c;
      if (ng < gs[j]) { gs[j] = ng; from[j] = i; push(j, ng + hz(j)); }
    }
  }
  if (from[g] < 0) return null;
  var path = [g]; while (path[0] !== s) path.unshift(from[path[0]]);
  return path;
};

/* ---------- 車 ---------- */
var COLS = ['#ff7b72', '#ffd166', '#7bdff2', '#b8f2a0', '#f7aef8', '#ffffff', '#a0c4ff', '#ffb38a'];
P.access = function (b) { return this.edgeRoad(b.i, b.s || 1); };   // 建物のまわりの道
P.spawnCar = function (from, to, hb, wb) {
  var a = this.access(from), b = this.access(to);
  if (a < 0 || b < 0 || a === b) return false;
  var path = this.findPath(a, b);
  if (!path || path.length < 2) return false;
  var d = this.dirTo(path[0], path[1]), q = this.qOf(path[0], d);
  var L = this.lanes(path[0], path[1]), lane = this.pickLane(q, L, LEN[d], this.laneOK(path[0], L, this.turnAt(path, 0)));
  if (lane < 0) return false;
  var inter = 0, dist = 0; for (var k = 1; k < path.length; k++) { if (k < path.length - 1 && this.isInter(path[k])) inter++; dist += LEN[this.dirTo(path[k - 1], path[k])]; }
  var car = { id: this.nextId++, path: path, k: 0, lane: lane, p: 0, t0: this.time, w: 0,
    free: dist / SPEED + inter * 0.3, col: COLS[this.nextId % COLS.length], st: 0, hb: hb, wb: wb };
  q[lane].push(car); this.cars.push(car);
  return true;
};
P.pickLane = function (q, L, len, ok) {   // ok：入ってよい車線のビット（矢印）。なければどれでも
  var best = -1, bp = -1, gap = GAP / (len || 1);
  for (var l = 0; l < L; l++) {
    if (ok !== undefined && !(ok >> l & 1)) continue;
    var arr = q[l], last = arr.length ? arr[arr.length - 1].p : 9;
    if (last >= gap && last > bp) { bp = last; best = l; }
  }
  return best;
};
P.dropCar = function (c) {
  var a = c.path[c.k], b = c.path[c.k + 1];
  var q = this.q[a * 8 + this.dirTo(a, b)];
  if (q) { var arr = q[c.lane], ix = arr.indexOf(c); if (ix >= 0) arr.splice(ix, 1); }
  var k = this.cars.indexOf(c); if (k >= 0) this.cars.splice(k, 1);
};
P.reroute = function (c) {   // 今いる道の先（b）から、目的地までの道を探しなおす。見つかれば true
  var b = c.path[c.k + 1], g = c.path[c.path.length - 1];
  if (b === g) return false;
  var np = this.findPath(b, g);
  if (!np && c.w > 15 && b !== c.path[0]) np = this.findPath(b, c.path[0]);   // 行けないまま15秒：出発地へ引き返す（うしろの車をふさがない）
  if (!np) return false;
  c.path = c.path.slice(0, c.k + 1).concat(np); this.total.rerouted = (this.total.rerouted || 0) + 1;
  return true;
};
P.record = function (ratio) {
  this.ratios.push(ratio); if (this.ratios.length > 80) this.ratios.shift();
  var s = 0; for (var k = 0; k < this.ratios.length; k++) s += this.ratios[k];
  var avg = this.ratios.length ? s / this.ratios.length : 1;
  this.delay = Math.max(0, avg - 1);
  this.h = Math.max(0.1, Math.min(1, 1.15 - this.delay * 0.9));
};

P.moveCars = function (dt) {
  this.tick++;
  var keys = Object.keys(this.q);
  for (var w = 0; w < N; w++) this.wait[w] *= 0.98;
  for (var n = 0; n < keys.length; n++) {
    var q = this.q[keys[n]], len = LEN[keys[n] % 8];
    for (var l = 0; l < MAXL; l++) {
      var arr = q[l];
      for (var k = 0; k < arr.length; k++) {
        var c = arr[k];
        if (c.st === this.tick) continue;
        c.st = this.tick;
        var lim = k === 0 ? 1 : arr[k - 1].p - GAP / len;
        var np = Math.min(c.p + SPEED * dt / len, lim);
        if (np > c.p) c.p = np;
        if (k === 0 && c.p >= 1) {
          if (this.advance(c)) { k--; }
          else {
            c.w += dt;
            var at = c.path[c.k + 1]; this.wait[at] += dt;
            if (c.w > STUCK && (c.rt || 0) <= this.time) { this.reroute(c); c.rt = this.time + 5; }
          }
        }
      }
    }
    if (q.every(function (a) { return !a.length; })) delete this.q[keys[n]];
  }
};
P.advance = function (c) {      // 交差点をこえて次の道へ（できたら true：今の列から抜ける）
  var a = c.path[c.k], b = c.path[c.k + 1];
  var q = this.q[a * 8 + this.dirTo(a, b)];
  if (c.k + 1 === c.path.length - 1) {          // 着いた
    q[c.lane].shift(); this.cars.splice(this.cars.indexOf(c), 1);
    this.total.trips++; this.record(Math.max(1, (this.time - c.t0) / c.free));
    // お金の動きは econ（住民の経済）にまとめた
    return true;
  }
  var nx = c.path[c.k + 2];
  if (this.linked(b, this.dirTo(b, nx)) !== nx) {   // この先の道が消えた：その場で別の道を探す（なければ待って5秒ごとに）
    if ((c.rt || 0) > this.time) return false;
    if (!this.reroute(c)) { c.rt = this.time + 5; return false; }
    nx = c.path[c.k + 2];
  }
  if (this.isInter(b)) {
    var din = this.dirTo(a, b);
    if (this.sig[b]) { if (this.green(b) !== (din < 4 ? din % 2 : (din - 4) % 2)) return false; }
    else { if (this.lock[b] > this.time && c.w < SQUEEZE) return false; }   // 長く待った車は先に通す（ずっと待たされない）
  }
  var d2 = this.dirTo(b, nx), q2 = this.qOf(b, d2);
  var L2 = this.lanes(b, nx), ok2 = this.laneOK(b, L2, this.turnAt(c.path, c.k + 1));
  var lane = this.pickLane(q2, L2, LEN[d2], ok2);
  if (lane < 0) { if (c.w < SQUEEZE) return false; lane = 0; while (lane < L2 - 1 && !(ok2 >> lane & 1)) lane++; }
  if (this.isInter(b) && !this.sig[b]) this.lock[b] = this.time + CROSS;
  q[c.lane].shift();
  c.k++; c.p = 0; c.lane = lane; c.w = 0; c.st = this.tick;
  q2[lane].push(c);
  return true;
};

/* ---------- 町が育つ ---------- */
P.roadTiles = function () { var r = []; for (var i = 0; i < N; i++) if (this.road[i]) r.push(i); return r; };
P.freeSpot = function (rt, s, who) {   // 道のとなりの s×s の空き地（左上）
  s = s || 2;
  for (var tries = 0; tries < 14; tries++) {
    var i = rt[(this.r() * rt.length) | 0], x = i % W, y = (i / W) | 0, d = (this.r() * 4) | 0, sh = (this.r() * s) | 0;
    var p = d === 0 ? [x + 1, y - sh] : d === 2 ? [x - s, y - sh] : d === 1 ? [x - sh, y + 1] : [x - sh, y - s];
    if (p[0] < 0 || p[1] < 0) continue;
    var j = p[1] * W + p[0]; if (this.lotOK(j, who, s)) return j;
  }
  return -1;
};
P.pay = function (b, v) {
  if (!b || !this.bAt[b.i]) return;
  b.m = (b.m || 0) + v;
  if (b.own === 'me') this.me.money += v;    // あなたの建物の売り上げ・家賃はあなたに入る
};
/* ---------- 道路の工事：材料と難しさで費用、作業員が給料に応じたら1マスずつ ---------- */
P.tileCost = function (i) {   // 材料・作業の難しさ（川の上の橋は材料も手間も多い、木を切るのも手間）
  var water = this.terr[i] === 1, tree = this.tree[i] === 1;
  var mat = water ? 3 : 0.5, lab = (water ? 2 : 0.5) + (tree ? 0.5 : 0), days = (water ? 25 : 3) + (tree ? 1 : 0);   // 10m あたり
  return { mat: mat, lab: lab, money: Math.ceil(mat + lab * this.me.pay), need: days * DAY * City.timeScale, days: days };
};
P.crews = function () { return Math.min(8, 2 + Math.floor(this.pop() / 100)); };
P.market = function () {      // 作業員の給料の相場（町の工事が多いと上がる。ゆっくり上下する）
  var busy = this.sites.length / Math.max(1, this.labor());
  return 0.75 + 0.3 * Math.min(1, busy) + 0.15 * Math.sin(this.time / 90 + (this.seed % 7));
};
P.accepts = function () { return this.me.pay >= this.market() - 1e-9; };
P.planPath = function (tl) {  // 引いた道を工事の予定にする（すでに道のところはそのまま）。→ 予定に入れたマスの数
  var n = 0, self = this;
  tl.forEach(function (i) { if (i >= 0 && !self.road[i] && !self.planAt[i] && self.canRoad(i)) { self.planAt[i] = 1; self.plan.push(i); n++; } });
  for (var k = 1; k < tl.length; k++) {
    var a = tl[k - 1], d = this.dirTo(a, tl[k]);
    if (d < 4 || this.crossing(a, d)) continue;
    if (this.road[a] && this.road[tl[k]]) this.linkDiag(a, d);
    else { this.pdg[a] |= 1 << (d - 4); this.pdg[tl[k]] |= 1 << (opp(d) - 4); }
  }
  return n;
};
P.cancelRoads = function (tl) {   // 頼んだ道路工事を取り消す（本人 2026-12-13「道路敷くとき、キャンセルもできるように」）→ 取り消したマスの数
  var n = 0, self = this; (tl || []).forEach(function (i) { if (i >= 0 && self.planAt[i] && self.removeAt(i) === 'plan') n++; }); return n;
};
P.planMoney = function (tl) { var s = 0, self = this; tl.forEach(function (i) { if (!self.road[i] && !self.planAt[i]) s += self.tileCost(i).money; }); return s; };
P.workRoads = function (dt) {
  while (this.work.length < this.crews() && this.plan.length) {
    var i = this.plan[0];
    if (this.road[i] || this.bAt[i] || this.siteAt[i]) { this.plan.shift(); this.planAt[i] = 0; continue; }
    if (!this.accepts()) { this.waitWhy = 'pay'; break; }
    var tc = this.tileCost(i);
    if (this.me.money < tc.money) { this.waitWhy = 'money'; break; }
    this.me.money -= tc.money; this.plan.shift(); this.total.roadPay = (this.total.roadPay || 0) + tc.money;
    this.work.push({ i: i, prog: 0, need: tc.need, pay: tc.money });
  }
  for (var k = this.work.length - 1; k >= 0; k--) {
    var w = this.work[k]; w.prog += dt;
    if (w.prog < w.need) continue;
    this.work.splice(k, 1); this.planAt[w.i] = 0;
    if (!this.placeRoad(w.i)) continue;
    for (var d = 4; d < 8; d++) if (this.pdg[w.i] >> (d - 4) & 1) {
      var j = this.nb(w.i, d);
      if (j >= 0 && this.road[j]) { this.linkDiag(w.i, d); this.pdg[w.i] &= ~(1 << (d - 4)); this.pdg[j] &= ~(1 << (opp(d) - 4)); }
    }
  }
};
P.lotOK = function (j, who, s) {   // 建てられる土地：s×s の空いた陸で、どこかが道のとなり（あなたの土地にはあなただけ）
  var c = this.cells(j, s || 2); if (!c) return false;
  var zn = who !== 'me' && this.zones && this.zones.length, k, q;
  for (k = 0; k < c.length; k++) {
    q = c[k];
    if (this.road[q] || this.bAt[q] || this.siteAt[q] || this.planAt[q] || this.terr[q] !== 0) return false;
    if (this.landMe[q] && who !== 'me') return false;   // 町が買った土地（あなたの土地）には住民は建てない
    if (zn && this.zoneIsReserved(q)) return false;     // 緑の区域の保全マス
  }
  return this.edgeRoad(j, s || 2) >= 0;
};
P.edgeRoad = function (j, s) {   // s×s のまわりの道（なければ -1）
  var x0 = j % W, y0 = (j / W) | 0;
  for (var t = 0; t < s; t++) {
    var e = [[x0 + t, y0 - 1], [x0 + t, y0 + s], [x0 - 1, y0 + t], [x0 + s, y0 + t]];
    for (var u = 0; u < 4; u++) { var x = e[u][0], y = e[u][1]; if (x >= 0 && y >= 0 && x < W && y < H && this.road[y * W + x]) return y * W + x; }
  }
  return -1;
};
P.cap = function () { var st = this.stage(); return st >= 2 ? 3 : st >= 1 ? 2 : 1; };
P.labor = function () { return 4 + Math.floor(this.pop() / 15); };   // 同時に工事できる町の人手（工事は本当の日数なので、同時にたくさん建てる）
P.startSite = function (i, t, lv, kind, own, by, b) {
  var cost = COST[t][lv];
  var st = { i: i, t: t, lv: lv, kind: kind, own: own, by: by || null, b: b || null, cost: cost, need: TIME[lv] * City.timeScale, prog: 0, s: b ? (b.s || 2) : fp(t, kind) };
  this.sites.push(st); if (!b) { var cc = this.cover(this.siteAt, i, st.s, st); for (var q = 0; q < cc.length; q++) this.tree[cc[q]] = 0; this.dirty = true; }
  return st;
};
P.finishSite = function (st) {
  this.sites.splice(this.sites.indexOf(st), 1);
  if (st.b) { if (this.bAt[st.b.i] === st.b) { if (st.b.t === 0) st.b.occ = occ(st.b) + POP[st.lv] - POP[st.b.lv]; st.b.lv = st.lv; st.b.born = this.time; st.b.cond = 1; } }
  else {
    this.cover(this.siteAt, st.i, st.s, null);
    var nb = { i: st.i, t: st.t, lv: st.lv, born: this.time, kind: st.kind, m: 5, own: st.own === 'me' ? 'me' : 0, occ: st.t === 0 ? POP[st.lv] : 0, cond: 1, s: st.s, age: st.t === 0 ? 25 + this.r() * 20 : undefined };
    if (st.own === 'me') this.cover(this.landMe, st.i, st.s, 1);
    this.blds.push(nb); this.cover(this.bAt, st.i, st.s, nb); this.dirty = true;
  }
  if (st.own === 'me') { this.me.busy = false; this.events.push({ type: 'built', st: st }); }
  else if (st.by) st.by.busy = false;
};
/* あなたが建てる（お金を払い、自分の手間で1つずつ） */
P.orderBuild = function (i, t, kind) {
  if (this.me.busy) return 'busy';
  if (!this.lotOK(i, 'me', fp(t, kind))) return 'lot';
  var cost = COST[t][1]; if (this.me.money < cost) return 'poor';
  this.me.money -= cost; this.me.busy = true;
  this.startSite(i, t, 1, kind, 'me');
  return 'ok';
};
P.orderUpgrade = function (b) {
  if (!b || b.own !== 'me') return 'notmine';
  if (b.lv >= this.cap()) return 'cap';
  if (this.me.busy) return 'busy';
  if (this.sites.some(function (s) { return s.b === b; })) return 'busy';
  var cost = COST[b.t][b.lv + 1]; if (this.me.money < cost) return 'poor';
  this.me.money -= cost; this.me.busy = true;
  this.startSite(b.i, b.t, b.lv + 1, b.kind, 'me', null, b);
  return 'ok';
};
/* ---------- 土地登記と買い取り（本人 2026-12-13「プレイヤーは住民から建物および土地を購入できる」「交渉は住民による」） ---------- */
function hh(i, k) { var h = (i * 374761393 + k * 668265263) | 0; h = (h ^ (h >>> 13)) * 1274126177; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
P.owner = function (i) {      // 'me' | 'res'（住民）| 'town'（町）| 'road'
  if (i < 0) return null;
  if (this.road[i]) return 'road';
  var b = this.bAt[i]; if (b) return b.own === 'me' ? 'me' : 'res';
  if (this.landMe[i]) return 'me';
  return 'town';
};
P.persona = function (b) {    // 住民ひとりずつの気持ち：欲ばり度・思い入れ（建物ごとに決まっている）
  return { greed: hh(b.i * 31 + b.kind, 101), attach: hh(b.i * 17 + b.t, 211) };
};
P.landPrice = function () { return Math.round([10, 20, 40, 80][this.stage()] * (this.rentMul || 1)); };   // 土地の値段も需要と供給（家賃の倍率）で動く
P.askPrice = function (b) {   // 住民が心の中で決めている値段
  var p = this.persona(b);
  return Math.round((COST[b.t][b.lv] + this.landPrice()) * (1.1 + p.greed * 1.2));
};
P.offerBase = function (b) { return COST[b.t][b.lv] + this.landPrice(); };
P.buyLand = function (i) {
  if (this.owner(i) !== 'town' || this.terr[i] !== 0 || this.siteAt[i]) return 'no';
  var p = this.landPrice(); if (this.me.money < p) return 'poor';
  this.me.money -= p; this.landMe[i] = 1; return 'ok';
};
P.offer = function (b, amount) {   // → { r: yes|counter|no|never|angry|cool|poor|busy, price }
  if (!b || b.own === 'me') return { r: 'no' };
  if (b.busy || this.sites.some(function (s) { return s.b === b || s.by === b; })) return { r: 'busy' };
  if (this.me.money < amount) return { r: 'poor' };
  if ((b.cool || 0) > this.time) return { r: 'cool' };
  var p = this.persona(b), ask = this.askPrice(b);
  if (p.attach > 0.85) return { r: 'never' };
  if (amount >= ask) {
    this.me.money -= amount; b.own = 'me'; b.m = 0; this.cover(this.landMe, b.i, b.s || 1, 1);
    return { r: 'yes', price: amount };
  }
  if (amount >= ask * 0.8) return { r: 'counter', price: ask };
  b.cool = this.time + 45;
  return { r: amount < ask * 0.6 ? 'angry' : 'no' };
};

/* ---------- 住民の経済・税・歩行者（2026-12-13。下書きは ChatGPT、Claude が直して入れた） ----------
   本人「住民はしごとをしていきる。経済を導入」「プレイヤーは住民から税を取れる」「シティには歩行者も要る」
   1分あたり：住民1人 給料3×就業率・家賃0.75・買い物1・残りは貯金。仕事場は従業員1人 売上3.6×(0.6+0.4×満足)・給料3。 */
P.econ = function (dt) {
  var scale = Math.max(0, dt) / 60; if (!scale) return;
  var homes = [], works = [], shops = [], pop = 0, jobs = 0, i, b, n;
  for (i = 0; i < this.blds.length; i++) {
    b = this.blds[i];
    if (b.t === 0) { n = occ(b); homes.push([b, n]); pop += n; }
    else { n = JOBS[b.lv]; works.push([b, n]); if (b.kind < 2) shops.push([b, n]); jobs += n; }
  }
  var workers = Math.min(pop, jobs), emp = pop ? workers / pop : 0, fill = jobs ? workers / jobs : 0;
  var tax = Math.max(0, Math.min(0.3, this.taxRate || 0));
  this.taxMood = 1 - tax * (0.4 / 0.3);                          // 税が高いと町に来る人がへる（30%で0.6倍）
  var zn = !!(this.zones && this.zones.length);
  /* 家賃は需要と供給で決まる（本人 2026-12-13「需供により値段が決定される」）：空き部屋が少ない・仕事が多いと上がり、空きが多いと下がる。ゆっくり動く */
  var vac = this.vacancy(), target = Math.max(0.5, Math.min(2.5, 1 + (0.06 - vac.rate) * 8 + (pop ? Math.max(-0.5, Math.min(1, jobs / pop - 1)) * 0.5 : 0)));
  this.rentMul = (this.rentMul || 1) + (target - (this.rentMul || 1)) * (1 - Math.pow(0.5, scale / 5));
  var days = Math.max(0, dt) / DAY, moves = [];
  /* 税の種類（本人 2026-12-13「税を詳細に加える。また、車販売とかに税を上げ、車を抑えることもできる」）：
     所得税 taxRate（住民の給料）・事業税 tax.biz（店・工場のもうけ）・固定資産税 tax.prop（建物の値打ち、持ち主が払う）・車の税 tax.car（車を使う通勤ごと。高いと車を使う人がへる） */
  var TX = this.tax || (this.tax = { biz: 0, prop: 0, car: 0, inh: 0 }), got = { inc: 0, biz: 0, prop: 0, inh: 0 };
  var bizT = Math.max(0, Math.min(0.3, TX.biz || 0)), propT = Math.max(0, Math.min(0.3, TX.prop || 0));
  this.bizMood = 1 - bizT * (0.5 / 0.3);                        // 事業税が高いと店・工場がふえにくい（30%で0.5倍）
  var townInc = 0, me = 0, give = function (bb, v) {
    if (v > 0 && bb.own !== 'me' && bb.t === 1) { var bt2 = v * bizT; v -= bt2; me += bt2; got.biz += bt2; }
    if (bb.own === 'me') me += v; else bb.m = Math.max(0, (bb.m || 0) + v);
  };
  for (i = 0; i < homes.length; i++) {
    b = homes[i][0]; n = homes[i][1];
    var bt = zn ? this.zoneTaxRateAt(b.i, tax * 100) / 100 : tax;   // 区域の税率（なければ町の税率）
    var wage = n * 3 * emp * scale, tx = wage * bt, rent = n * this.rentOf(b) * scale, shop = n * scale;
    var pt = b.own === 'me' ? 0 : COST[0][b.lv] * propT * 0.02 * scale * (b.cond === undefined ? 1 : 0.5 + 0.5 * b.cond);   // 固定資産税（古いほど安い）
    me += tx + pt; got.inc += tx; got.prop += pt; if (zn && tx + pt > 0) this.zoneRecordMoney(b.i, tx + pt, 0);
    if (b.own === 'me') me += rent; else townInc += rent;
    var avail = (b.m || 0) + wage - tx - pt - rent - shop, need = n * UPKEEP * scale;   // 修繕費：住民が所得から払う
    var fix = Math.min(Math.max(0, avail), need); this.aging(b, days, need > 0 ? fix / need : 0);   // 空き家はだれも手入れしない
    var left = avail - need;
    if (left < 0 && n > 0) moves.push(b);   // 払えない：安い家へ引っ越す（なければ町を出る）
    b.m = Math.max(0, left);
  }
  var sw = 0; for (i = 0; i < shops.length; i++) sw += shops[i][1];
  for (i = 0; i < shops.length && sw; i++) give(shops[i][0], pop * scale * shops[i][1] / sw);
  for (i = 0; i < works.length; i++) {
    var e = works[i][1] * fill;
    give(works[i][0], e * (3.6 * (0.6 + 0.4 * this.h) - 3) * scale);
    var wb = works[i][0];
    if (wb.own !== 'me' && propT) { var wpt = Math.min(Math.max(0, wb.m || 0), COST[1][wb.lv] * propT * 0.02 * scale); wb.m -= wpt; me += wpt; got.prop += wpt; }
    var need = JOBS[wb.lv] * UPKEEP * 0.5 * scale;   // 仕事場の修繕費は店・工場のお金から（あなたの建物はあなたの金から）
    var pay = wb.own === 'me' ? need : Math.min(Math.max(0, wb.m || 0), need);
    if (wb.own === 'me') me -= pay; else wb.m = (wb.m || 0) - pay;
    this.aging(wb, days, need > 0 ? pay / need : 1);
  }
  for (i = 0; i < moves.length; i++) this.moveOut(moves[i]);
  if (days > 0) for (i = 0; i < homes.length; i++) me += this.life(homes[i][0], days / 360, got);
  var rts = this.roadTiles(), townExp = rts.length * 0.03 * scale;          // 道路の維持費
  if (zn && this.town.money + townInc >= townExp) for (i = 0; i < rts.length; i++) this.zoneRecordMoney(rts[i], 0, 0.03 * scale);
  this.town.money = Math.max(0, this.town.money + townInc - townExp);
  this.me.money = Math.max(0, this.me.money + me);
  var ti = this.taxIn || (this.taxIn = { inc: 0, biz: 0, prop: 0, car: 0 }), ta = 1 - Math.pow(0.9, scale * 20);
  ti.inc += (got.inc / scale - ti.inc) * ta; ti.biz += (got.biz / scale - ti.biz) * ta; ti.prop += (got.prop / scale - ti.prop) * ta;
  ti.car += ((this.carGot || 0) / scale - ti.car) * ta; this.carGot = 0; ti.inh = (ti.inh || 0) + (got.inh / scale - (ti.inh || 0)) * ta;
  var a = 1 - Math.pow(0.9, scale * 20);
  this.town.inc += (townInc / scale - this.town.inc) * a; this.town.exp += (townExp / scale - this.town.exp) * a;
};
/* 建物の老朽化と修繕（本人 2026-12-13「現実同じく、建物は修繕（管理）が必要。だんだん老化していく。住民は所得でそれを払えないとき、やすいところへ引っ越す」）
   cond 1＝新しい → 0＝ぼろぼろ。手入れしないと 約20年で 0。修繕費を払えば保たれる。古いほど家賃は安い（安い家になる）。 */
var UPKEEP = 0.25;                 // 修繕費：1人あたり 1分（＝1週間）
var AGE_DAYS = 20 * 360;           // 手入れしないと約20年でぼろぼろ
P.aging = function (b, days, frac) {   // frac（0〜1）＝修繕費を払えた割合。全部払えば古びず、少しずつ直る
  if (b.cond === undefined) b.cond = 1;
  b.cond = Math.max(0, Math.min(1, b.cond - days / AGE_DAYS * (1 - frac) + (frac >= 1 ? days / AGE_DAYS * 0.5 : 0)));
};
/* 寿命と世代交代（本人 2026-12-13「キャラは無限に生きるのではない」「税に相続税をついか」）
   家ごとに世帯主の年齢 b.age（年）。年をとり、80歳をこえるころから亡くなりやすい（平均 約80歳）。亡くなると1人へり、
   財産（家のお金）は子が相続して、相続税 tax.inh があなたに入る。若い世帯（22〜42歳）には子が生まれる。 */
P.life = function (b, years, got) {   // → あなたに入る相続税
  if (b.age === undefined) b.age = 25 + hh(b.i, 7) * 40;
  if (occ(b) <= 0) { b.age = 30; return 0; }
  b.age += years;
  var tax = 0, hz = 0.0005 * Math.exp(0.085 * (b.age - 30));   // 亡くなる率（1年あたり。ゴンペルツの形）
  if (this.r() < hz * years) {
    b.occ = occ(b) - 1; this.total.died = (this.total.died || 0) + 1;
    var t = Math.max(0, Math.min(0.5, (this.tax && this.tax.inh) || 0)), m = Math.max(0, b.m || 0);
    tax = m * t; b.m = m - tax; if (got) got.inh += tax;
    b.age = occ(b) > 0 ? Math.max(20, b.age - 28) : 30;   // 子が世帯をつぐ
  } else if (b.age >= 22 && b.age <= 42 && occ(b) < POP[b.lv] && this.r() < 0.08 * years) {
    b.occ = occ(b) + 1; this.total.born = (this.total.born || 0) + 1;
  }
  return tax;
};
P.rentOf = function (b) { return 0.75 * (this.rentMul || 1) * (0.5 + 0.5 * (b.cond === undefined ? 1 : b.cond)) * (1 + 0.15 * (b.lv - 1)); };   // 1人あたりの家賃（1分）
P.moveOut = function (b) {   // 払えない人：もっと安くて空きのある家へ。なければ町を出る
  var k = Math.max(1, Math.ceil(occ(b) / 4)), cost = this.rentOf(b), best = null, bc = cost * 0.95;
  for (var q = 0; q < this.blds.length; q++) {
    var o = this.blds[q]; if (o === b || o.t !== 0 || occ(o) >= POP[o.lv]) continue;
    var c2 = this.rentOf(o); if (c2 < bc) { bc = c2; best = o; }
  }
  b.occ = occ(b) - k;
  if (best) { var fit = Math.min(k, POP[best.lv] - occ(best)); best.occ = occ(best) + fit; this.total.moved = (this.total.moved || 0) + fit; k -= fit; }
  this.total.left = (this.total.left || 0) + k;
};
P.spawnWalker = function (from, to) {
  if (this.walkers.length >= 200) return false;
  var a = this.access(from), b = this.access(to);
  if (a < 0 || b < 0) return false;
  var path = a === b ? [a, b] : this.findPath(a, b);
  if (!path) return false;
  this.walkers.push({ path: path, k: 0, p: 0, col: (this.nextId++ % 5) });
  return true;
};
P.moveWalkers = function (dt) {
  for (var i = this.walkers.length - 1; i >= 0; i--) {
    var w = this.walkers[i], dist = dt * 0.7;                    // 歩く速さ 0.7マス/秒
    while (dist > 0 && w.k < w.path.length - 1) {
      var len = LEN[Math.max(0, this.dirTo(w.path[w.k], w.path[w.k + 1]))] || 1, rem = len - w.p;
      if (dist >= rem) { dist -= rem; w.k++; w.p = 0; } else { w.p += dist; dist = 0; }
    }
    if (w.k >= w.path.length - 1) { this.walkers.splice(i, 1); this.total.trips++; this.total.walks = (this.total.walks || 0) + 1; this.record(1); }
  }
};
P.walkerPos = function (w) {   // タイル座標。進む向きの右（歩道）へ 0.38
  var a = w.path[w.k], b = w.path[Math.min(w.k + 1, w.path.length - 1)];
  var ax = a % W, ay = (a / W) | 0, dx = b % W - ax, dy = ((b / W) | 0) - ay, len = Math.hypot(dx, dy) || 1;
  dx /= len; dy /= len;
  return { x: ax + 0.5 + dx * w.p - dy * 0.38, y: ay + 0.5 + dy * w.p + dx * 0.38 };
};

/* 町の人（NPC）が自分のお金で建てる。人手（labor）とお金がないと増えない */
P.grow = function (rate) {
  var rt = this.roadTiles(); if (!rt.length) return;
  var pop = this.pop(), jobs = this.jobs(), cap = this.cap();
  var npcSites = 0; for (var q = 0; q < this.sites.length; q++) if (this.sites[q].own !== 'me') npcSites++;
  var free = this.labor() - npcSites;
  for (var n = 0; n < 6 && free > 0 && this.blds.length; n++) {
    var b = this.blds[(this.r() * this.blds.length) | 0];
    if (b.own === 'me' || b.busy) continue;
    var up = b.lv < cap && this.r() < 0.45 && this.access(b) >= 0;
    if (up && (b.m || 0) >= COST[b.t][b.lv + 1] && this.h > 0.4) {
      b.m -= COST[b.t][b.lv + 1]; b.busy = true; this.startSite(b.i, b.t, b.lv + 1, b.kind, 0, b, b); free--; continue;
    }
    // 家族・のれん分け：となりに同じ種類をもう1軒
    var t = b.t; if (t === 0 && jobs < pop * 0.7) continue; if (t === 1 && (jobs > pop * 1.3 || this.r() > (this.bizMood === undefined ? 1 : this.bizMood))) continue;
    if ((b.m || 0) >= COST[t][1] * 1.5) {
      var kd = (this.r() * 4) | 0, j = this.freeSpot(rt, fp(t, kd));
      if (j >= 0) { b.m -= COST[t][1]; b.busy = true; this.startSite(j, t, 1, kd, 0, b); free--; }
    }
  }
  // 引っ越してくる人：仕事が余っていて、渋滞がひどくない町に来る（お金は持ってくる）
  // 空き部屋があれば、まずそこに引っ越してくる（家賃が高いほど来にくい）
  var vac = this.vacancy();
  if (vac.free > 0 && this.r() < 0.6 * rate * this.taxMood / (this.rentMul || 1)) {
    var hs = this.blds.filter(function (o) { return o.t === 0 && occ(o) < POP[o.lv]; });
    var hb = hs[(this.r() * hs.length) | 0]; hb.occ = Math.min(POP[hb.lv], occ(hb) + 1 + ((this.r() * 3) | 0)); hb.m = (hb.m || 0) + 10;
  }
  else if (free > 0 && this.r() < 0.55 * rate * this.taxMood) {
    var t2 = jobs + 6 < pop * 0.8 ? 1 : (jobs > pop * 1.05 || this.r() < 0.5 ? 0 : 1);
    var kd2 = (this.r() * 4) | 0, j2 = this.freeSpot(rt, fp(t2, kd2));
    if (j2 >= 0) this.startSite(j2, t2, 1, kd2, 0, null);
  }
  var ns = this.stage();
  if (ns > this.maxStage) { this.maxStage = ns; this.events.push({ type: 'stage', s: ns }); }
};
P.trips = function (dt) {
  var res = [], wk = [], pop = 0;
  for (var k = 0; k < this.blds.length; k++) { var b = this.blds[k]; if (b.t === 0 && occ(b) > 0) { res.push(b); pop += occ(b); } else if (b.t === 1) wk.push(b); }
  if (!res.length || !wk.length) return;
  var want = pop * 0.022 * dt, cap = 40 + pop * 0.5;
  while (want > 0) {
    if (want < 1 && this.r() > want) break;
    want -= 1;
    if (this.cars.length > Math.min(cap, 480)) break;
    var x = this.r() * pop, h = res[0];
    for (var k2 = 0; k2 < res.length; k2++) { x -= occ(res[k2]); if (x <= 0) { h = res[k2]; break; } }
    var best = null, bw = -1;
    for (var s = 0; s < 4; s++) {
      var o = wk[(this.r() * wk.length) | 0];
      var dist = Math.abs(o.i % W - h.i % W) + Math.abs(((o.i / W) | 0) - ((h.i / W) | 0));
      var wgt = JOBS[o.lv] / (1 + dist / 24) * (0.5 + this.r());
      if (wgt > bw) { bw = wgt; best = o; }
    }
    var near = Math.abs(best.i % W - h.i % W) + Math.abs(((best.i / W) | 0) - ((h.i / W) | 0)) <= 12;   // 近い通勤（約120m）は歩く
    var go = this.r() < 0.5, A = go ? h : best, B = go ? best : h;
    if (near && this.spawnWalker(A, B)) continue;
    var carT = Math.max(0, Math.min(0.3, (this.tax && this.tax.car) || 0));
    if (carT && this.r() < carT * 2.4) {   // 車の税が高いと車を持たない人がふえる（30%で約7割が車をやめる）：歩ける距離なら歩き、遠ければ出かけない
      if (Math.abs(best.i % W - h.i % W) + Math.abs(((best.i / W) | 0) - ((h.i / W) | 0)) <= 24) this.spawnWalker(A, B);
      this.total.noCar = (this.total.noCar || 0) + 1; continue;
    }
    if (this.spawnCar(A, B, h, best) && carT) { var ct = carT * 2; this.me.money += ct; this.carGot = (this.carGot || 0) + ct; }   // 車の税はあなたに入る
  }
};
P.step = function (dt) {
  this.time += dt;
  this.moveCars(dt); this.moveWalkers(dt);
  this.econT = (this.econT || 0) + dt; if (this.econT >= 3) { this.econ(this.econT); this.econT = 0; }
  this.trips(dt);
  this.waitWhy = '';
  var ok = this.accepts();
  for (var k = this.sites.length - 1; k >= 0; k--) {
    var st = this.sites[k];
    if (st.own === 'me' && !ok) { this.waitWhy = 'pay'; continue; }   // あなたの工事は、作業員が給料に応じたときだけ進む
    st.prog += dt; if (st.prog >= st.need) this.finishSite(st);
  }
  this.workRoads(dt);
  if (this.zones && this.zones.length) this.zoneStep(dt, this.zoneHooks());   // 区域の計画係（自動がONの区域だけ、3秒に1件まで）
  this.meT = (this.meT || 0) + dt;
  if (this.meT >= 3) { this.meT -= 3; this.me.money += 1; }   // あなた自身のお仕事
  this.growT += dt;
  while (this.growT > 1.5) { this.growT -= 1.5; this.grow(this.h); }
};
P.catchUp = function (sec) {     // 閉じている間も時間はリアルタイムで進む（車は動かさず、お金・工事・育ちだけ。最大3日）
  var ticks = Math.min(3 * 86400, sec) / 1.5, it = Math.min(6000, Math.floor(ticks)), k = it ? ticks / it : 0;
  var before = this.pop(), m0 = this.me.money;
  for (var n = 0; n < it; n++) {
    this.econ(1.5 * k);
    this.me.money += 0.5 * k;
    if (this.r() < 0.4) this.grow(this.h);   // 渋滞の分だけおそく（車を動かさない代わり）
    var okc = this.accepts();
    for (var s2 = this.sites.length - 1; s2 >= 0; s2--) { if (this.sites[s2].own === 'me' && !okc) continue; this.sites[s2].prog += 1.5 * k; if (this.sites[s2].prog >= this.sites[s2].need) this.finishSite(this.sites[s2]); }
    this.workRoads(1.5 * k);
    if (this.zones && this.zones.length) this.zoneStep(1.5 * k, this.zoneHooks());
  }
  this.time += Math.min(3 * 86400, sec);
  this.me.money = Math.floor(this.me.money);
  return { pop: this.pop() - before, money: this.me.money - m0 };
};

/* ---------- はじめの町 ---------- */
P.startTown = function () {
  var sx = this.sx0, sy = this.sy0, self = this;
  function R(x, y) { var i = y * W + x; if (self.terr[i] === 0) { self.road[i] = 1; self.tree[i] = 0; } }
  for (var x = sx - 10; x <= sx + 10; x++) R(x, sy);
  for (var y = sy - 6; y <= sy + 6; y++) R(sx, y);
  var put = [[sx - 7, sy - 2, 0, 0], [sx - 4, sy + 1, 0, 1], [sx + 3, sy - 2, 0, 2], [sx + 1, sy + 3, 1, 3], [sx + 5, sy + 1, 1, 0]];
  for (var k = 0; k < put.length; k++) {
    var i = put[k][1] * W + put[k][0], s2 = fp(put[k][2], put[k][3]);
    if (!this.lotOK(i, 'me', s2)) continue;
    var b = { i: i, t: put[k][2], lv: 1, born: -9, kind: put[k][3], m: 20, own: k === 0 ? 'me' : 0, s: s2 };
    this.blds.push(b); var cc = this.cover(this.bAt, i, s2, b); for (var q = 0; q < cc.length; q++) this.tree[cc[q]] = 0;
    if (k === 0) this.cover(this.landMe, i, s2, 1);
  }
  return this;
};

/* ---------- セーブ（版番号つき。古い版は migrate で直して読む） ---------- */
P.toSave = function () {
  var zd = this.zoneSave(), road = '', sig = [];
  for (var i = 0; i < N; i++) { road += this.road[i]; if (this.sig[i]) sig.push(i); }
  var dg = []; for (var k = 0; k < N; k++) if (this.dg[k]) dg.push([k, this.dg[k]]);
  var arw = []; for (var a2 = 0; a2 < N; a2++) if (this.arw[a2] && this.road[a2]) arw.push([a2, this.arw[a2]]);
  return { v: SAVE_VER, seed: this.seed, road: road, sig: sig, dg: dg, arw: arw,
    b: this.blds.map(function (b) { return [b.i, b.t, b.lv, b.kind, Math.round(b.m || 0), b.own === 'me' ? 1 : 0, occ(b), Math.round((b.cond === undefined ? 1 : b.cond) * 1000), b.s || 1, b.age === undefined ? -1 : Math.round(b.age * 10)]; }),
    rm: Math.round((this.rentMul || 1) * 1000) / 1000, tx: { biz: this.tax.biz, prop: this.tax.prop, car: this.tax.car, inh: this.tax.inh || 0 },
    sites: this.sites.map(function (s) { return [s.i, s.t, s.lv, s.kind, s.own === 'me' ? 1 : 0, Math.round(s.prog), s.b ? 1 : 0, s.s || 1]; }),
    me: { money: Math.floor(this.me.money), pay: this.me.pay }, town: Math.floor(this.town.money), tax: this.taxRate,
    plan: this.plan.slice(), work: this.work.map(function (w) { return w.i; }),
    pdg: (function (a) { var o = []; for (var i = 0; i < N; i++) if (a[i]) o.push([i, a[i]]); return o; })(this.pdg),
    land: (function (a) { var o = []; for (var i = 0; i < N; i++) if (a[i]) o.push(i); return o; })(this.landMe),
    h: this.h, maxStage: this.maxStage, total: this.total, time: Math.round(this.time),
    savedAt: Date.now(), started: this.started, place: this.place,
    zones: zd.zones, zoneNextId: zd.zoneNextId };
};
function migrate(o) {
  if (!o || typeof o !== 'object') return null;
  // 版が上がったらここに変換を足していく。プレイヤーの町は消さない。
  if (o.v === 1 || !o.v) {      // v1 → v2：建物にお金、あなたの財布、工事中を足す
    o.b = (o.b || []).map(function (a) { return [a[0], a[1], a[2], a[3] || 0, 10, 0]; });
    if (o.b.length) o.b[0][5] = 1;   // いちばん古い家をあなたの家に
    o.me = { money: 60 }; o.sites = []; o.v = 2;
  }
  if (o.v === 2) { o.dg = []; o.v = 3; }   // v2 → v3：ナナメ（カーブ）のつながりを足す
  if (o.v === 3) { o.zones = []; o.zoneNextId = 1; o.v = 4; }   // v3 → v4：区域を足す（ほかはそのまま）
  if (o.v === 4) { o.b = (o.b || []).map(function (a) { return a.slice(0, 6).concat([a[1] === 0 ? POP[a[2]] || 0 : 0, 1000]); }); o.rm = 1; o.v = 5; }   // v4 → v5：住んでいる人・建物の状態（みな満室・新品から）
  if (o.v === 5) { o.tx = { biz: 0, prop: 0, car: 0 }; o.v = 6; }   // v5 → v6：税の種類（事業税・固定資産税・車の税。はじめは0%）
  if (o.v === 6) {   // v6 → v7：地図を 96×96 に広げ、前の町を真ん中へ（どのマスも OFF だけずらす）
    var mv = function (i) { return (((i / W0) | 0) + OFF) * GW + (i % W0) + OFF; };   // v7 の地図は 96×96
    var rd = new Array(GW * GW + 1).join('0').split(''), str = o.road || '';
    for (var q = 0; q < str.length && q < W0 * W0; q++) if (str[q] !== '0') rd[mv(q)] = str[q];
    o.road = rd.join('');
    o.sig = (o.sig || []).map(mv);
    o.dg = (o.dg || []).map(function (a) { return [mv(a[0]), a[1]]; });
    o.pdg = (o.pdg || []).map(function (a) { return [mv(a[0]), a[1]]; });
    o.b = (o.b || []).map(function (a) { a = a.slice(); a[0] = mv(a[0]); return a; });
    o.sites = (o.sites || []).map(function (a) { a = a.slice(); a[0] = mv(a[0]); return a; });
    o.plan = (o.plan || []).map(mv); o.work = (o.work || []).map(mv); o.land = (o.land || []).map(mv);
    o.zones = (o.zones || []).map(function (z) { var c = {}; for (var k in z) c[k] = z[k]; c.cells = (z.cells || []).map(mv); return c; });
    o.moved = OFF; o.v = 7;
  }
  if (o.v === 7) {   // v7 → v8：1マス20m → 10m。どのマスも2倍の位置へ。道路はあいだをつなぎ、建物は 2×2、土地・区域は 4マスに
    var G = W / SC, m2 = function (i) { return (((i / G) | 0) * SC) * W + (i % G) * SC; }, rs = o.road || '', R2 = new Array(N + 1).join('0').split('');
    var dg7 = {}; (o.dg || []).forEach(function (a) { dg7[a[0]] = a[1]; });
    var DXs = [1, 0, -1, 0, 1, 1, -1, -1], DYs = [0, 1, 0, -1, -1, 1, 1, -1], ndg = {};
    for (var q = 0; q < G * G && q < rs.length; q++) {
      if (rs[q] === '0') continue; var L = rs[q], x = q % G, y = (q / G) | 0, n0 = m2(q); R2[n0] = L;
      if (x + 1 < G && rs[q + 1] !== '0') R2[n0 + 1] = String(Math.min(+L, +rs[q + 1]));
      if (y + 1 < G && rs[q + G] !== '0') R2[n0 + W] = String(Math.min(+L, +rs[q + G]));
      for (var d = 4; d < 8; d++) if ((dg7[q] >> (d - 4)) & 1) {   // ナナメ：あいだのマスを道にして2回ナナメでつなぐ
        var mid = n0 + DYs[d] * W + DXs[d], far = mid + DYs[d] * W + DXs[d], od = d < 4 ? d : 4 + (d - 2) % 4;
        if (R2[mid] === '0') R2[mid] = '1';
        ndg[n0] = (ndg[n0] || 0) | 1 << (d - 4); ndg[mid] = (ndg[mid] || 0) | 1 << (od - 4) | 1 << (d - 4); ndg[far] = (ndg[far] || 0) | 1 << (od - 4);
      }
    }
    o.road = R2.join(''); o.dg = Object.keys(ndg).map(function (k) { return [+k, ndg[k]]; });
    o.sig = (o.sig || []).map(m2); o.pdg = [];
    var four = function (i) { var b2 = m2(i); return [b2, b2 + 1, b2 + W, b2 + W + 1]; };
    var planned = {}; (o.plan || []).concat(o.work || []).forEach(function (i) { planned[i] = 1; });
    var link = function (list) { var out = []; list.forEach(function (i) { out.push(m2(i)); var x = i % G; if (x + 1 < G && (planned[i + 1] || rs[i + 1] > '0')) out.push(m2(i) + 1); if (planned[i + G] || rs[i + G] > '0') out.push(m2(i) + W); if (x > 0 && rs[i - 1] > '0') out.push(m2(i) - 1); if (rs[i - G] > '0') out.push(m2(i) - W); }); return out; };
    o.plan = link((o.plan || []).concat(o.work || [])); o.work = [];
    var bm = function (i) {   // 建物は 2×2。道が西・北にしかなければ、そちらへ1マス寄せて道のとなりにする
      var x = i % G, y = (i / G) | 0, R = function (xx, yy) { return xx >= 0 && yy >= 0 && xx < G && yy < G && rs[yy * G + xx] > '0'; };
      var n2 = m2(i); if (R(x + 1, y) || R(x, y + 1)) return n2; if (R(x - 1, y)) return n2 - 1; if (R(x, y - 1)) return n2 - W; return n2;
    };
    o.b = (o.b || []).map(function (a) { a = a.slice(); a[0] = bm(a[0]); a[8] = 2; return a; });
    o.sites = (o.sites || []).map(function (a) { a = a.slice(); a[0] = bm(a[0]); a[7] = 2; return a; });
    o.land = [].concat.apply([], (o.land || []).map(four));
    o.zones = (o.zones || []).map(function (z) { var c2 = {}; for (var k in z) c2[k] = z[k]; c2.cells = [].concat.apply([], (z.cells || []).map(four)); return c2; });
    o.v = 8;
  }
  if (o.v === 8) {   // v8 → v9：世帯主の年齢（25〜65歳に散らす）・相続税（0%）
    o.b = (o.b || []).map(function (a) { a = a.slice(); a[9] = a[1] === 0 ? Math.round((25 + hh(a[0], 7) * 40) * 10) : -1; return a; });
    if (o.tx) o.tx.inh = 0; o.v = 9;
  }
  return o;
}
City.fromSave = function (o) {
  o = migrate(o); if (!o || !o.road) return null;
  var c = new City(o.seed, o.place || null);
  for (var i = 0; i < N && i < o.road.length; i++) c.road[i] = +o.road[i] || 0;
  (o.dg || []).forEach(function (a) { if (a[0] >= 0 && a[0] < N && c.road[a[0]]) c.dg[a[0]] = a[1] & 15; });
  (o.sig || []).forEach(function (i) { c.sig[i] = 1; });
  (o.arw || []).forEach(function (a) { if (a[0] >= 0 && a[0] < N && c.road[a[0]] && a[1] > 0 && a[1] < ARW.length) c.arw[a[0]] = a[1]; });
  (o.b || []).forEach(function (a) {
    var s2 = a[8] || fp(a[1], a[3] || 0), cl = c.cells(a[0], s2);
    if (!cl || cl.some(function (q) { return c.bAt[q] || c.road[q]; })) return;
    var b = { i: a[0], t: a[1], lv: a[2], kind: a[3] || 0, born: -9, m: a[4] || 0, own: a[5] ? 'me' : 0, occ: a[1] === 0 ? Math.max(0, Math.min(POP[a[2]], a[6] === undefined ? POP[a[2]] : a[6])) : 0, cond: a[7] === undefined ? 1 : Math.max(0, Math.min(1, a[7] / 1000)), s: s2, age: a[9] >= 0 ? a[9] / 10 : undefined }; c.blds.push(b); cl.forEach(function (q) { c.bAt[q] = b; c.tree[q] = 0; });
  });
  c.me = { money: (o.me && o.me.money) || 0, busy: false, pay: (o.me && o.me.pay) || 1.2 };
  (o.work || []).forEach(function (i) { if (i >= 0 && i < N && !c.road[i] && !c.planAt[i] && !c.bAt[i]) { c.planAt[i] = 1; c.work.push({ i: i, prog: 0, need: c.tileCost(i).need }); } });   // 工事中（払いずみ）
  (o.plan || []).forEach(function (i) { if (i >= 0 && i < N && !c.road[i] && !c.planAt[i] && !c.bAt[i]) { c.planAt[i] = 1; c.plan.push(i); } });
  (o.pdg || []).forEach(function (a) { if (a[0] >= 0 && a[0] < N) c.pdg[a[0]] = a[1] & 15; });
  (o.land || []).forEach(function (i) { if (i >= 0 && i < N) c.landMe[i] = 1; });
  c.blds.forEach(function (b) { if (b.own === 'me') c.cover(c.landMe, b.i, b.s || 1, 1); });
  (o.sites || []).forEach(function (a) {
    var own = a[4] ? 'me' : 0, b = a[6] ? c.bAt[a[0]] : null;
    if (a[6] && !b) return; if (!a[6] && !c.lotOK(a[0], 'me', a[7] || fp(a[1], a[3] || 0)) && (c.bAt[a[0]] || c.road[a[0]] || c.siteAt[a[0]])) return;
    var st = c.startSite(a[0], a[1], a[2], a[3], own, b, b); st.prog = a[5] || 0;
    if (own) c.me.busy = true; else if (b) b.busy = true;
  });
  for (var j = 0; j < N; j++) if (c.road[j]) c.tree[j] = 0;
  if (o.town !== undefined) c.town.money = o.town; c.taxRate = o.tax || 0;
  c.h = o.h || 1; c.maxStage = o.maxStage || 0; c.total = o.total || c.total; c.time = o.time || 0;
  c.started = o.started || Date.now(); c.rentMul = o.rm || 1; var tx = o.tx || {}; c.tax = { biz: +tx.biz || 0, prop: +tx.prop || 0, car: +tx.car || 0, inh: +tx.inh || 0 };
  c.zoneLoad(o);
  return c;
};

/* ---------- 区域（本人 2026-12-13「プレイヤーは区域設定ができる。区域は都市の行政の区分にもなれるし、AIに都市計画を任せるのもできる」）
   下書きは ChatGPT（bmw-development-handoff.md）、Claude が直して入れた。外部 AI は使わない（ゲームの中の計算の計画係）。
   区域ごとの税率（0〜30%、空欄は町の税率）、収支（町の会計の内訳。別の財布ではない）、計画係 4種（交通優先・商業優先・緑の多い町・高密度）。
   計画係の工事は zoneHooks() を通して、いつもの工事（道路の予定・住民の工事・お金・人手・給料の相場）に従う。
   ZONES START */
(function () {
  'use strict';
  var OWN = Object.prototype.hasOwnProperty;
  var TYPES = { traffic:1, commerce:1, green:1, dense:1 };
  var NAMES = {traffic:'交通優先',commerce:'商業優先',green:'緑の多い町',dense:'高密度'};
  function finite(n) { return typeof n === 'number' && isFinite(n); }
  function int(n) { return finite(n) && Math.floor(n) === n; }
  function valid(i) { return int(i) && i >= 0 && i < W * H; }
  function tax(n) { return finite(n) && n >= 0 && n <= 30 ? n : null; }
  function name(n) { return typeof n === 'string' ? n.replace(/^\s+|\s+$/g,'').slice(0,40) : ''; }
  function type(n) { return OWN.call(TYPES,n) ? n : 'traffic'; }
  function amount(n) { return finite(n) && n >= 0 ? n : 0; }
  function error(s) { return {ok:false,reason:s}; }
  function adj(i) {
    var x=i%W,y=Math.floor(i/W),a=[];
    if(x+1<W) a.push(i+1); if(y+1<H) a.push(i+W);
    if(x>0) a.push(i-1); if(y>0) a.push(i-W);
    return a;
  }
  function reserve(i) { return ((i%W)*13+Math.floor(i/W)*7)%5===0; }
  function zoneCopy(z) {
    return {id:z.id,name:z.name,cells:z.cells.slice(),taxRate:z.taxRate,
      planner:z.planner,auto:z.auto,inc:z.inc,exp:z.exp};
  }
  P.zoneInit = function () {
    if (!this.zones) this.zones=[];
    if (!int(this.zoneNextId) || this.zoneNextId<1) this.zoneNextId=1;
    if (!this._zoneIndex || this._zoneIndex.length!==W*H) this.zoneReindex();
    if (!finite(this._zoneClock)) this._zoneClock=0;
    if (!int(this._zoneRound)) this._zoneRound=0;
    if (!this._zoneCursor) this._zoneCursor={};
  };
  P.zoneReindex = function () {
    var i,j,z; this._zoneIndex=new Int32Array(W*H); this._zoneById={};
    for(i=0;i<this.zones.length;i++) {
      z=this.zones[i]; this._zoneById[z.id]=z;
      for(j=0;j<z.cells.length;j++) if(valid(z.cells[j])) this._zoneIndex[z.cells[j]]=z.id;
    }
  };
  P.zoneAt = function(i) {
    this.zoneInit(); return valid(i) ? this._zoneById[this._zoneIndex[i]] || null : null;
  };
  P.zoneGet = function(id) { this.zoneInit(); return int(id) ? this._zoneById[id] || null : null; };
  P.zoneList = function() { this.zoneInit(); return this.zones.map(zoneCopy); };
  P.zonePlannerTypes = function() { return {traffic:NAMES.traffic,commerce:NAMES.commerce,green:NAMES.green,dense:NAMES.dense}; };
  P.zoneSet = function(id,cells,options) {
    this.zoneInit(); options=options||{};
    var z=id===null ? null : this.zoneGet(id), seen={},out=[],i,v,n,t,kind,auto;
    if(id!==null && !z) return error('区域がありません');
    if(!Array.isArray(cells) || !cells.length) return error('区域が空です');
    for(i=0;i<cells.length;i++) {
      v=cells[i]; if(!valid(v)) return error('地図の外です');
      if(this._zoneIndex[v] && (!z || this._zoneIndex[v]!==z.id)) return error('ほかの区域と重なっています');
      if(!seen[v]) {seen[v]=1;out.push(v);}
    }
    n=OWN.call(options,'name') ? name(options.name) : (z ? z.name : '区域 '+this.zoneNextId);
    if(!n) return error('区域名を入力してください');
    t=OWN.call(options,'taxRate') ? options.taxRate : (z ? z.taxRate : null);
    if(t!==null && tax(t)===null) return error('税率は0〜30%です');
    kind=OWN.call(options,'planner') ? options.planner : (z ? z.planner : 'traffic');
    if(!OWN.call(TYPES,kind)) return error('計画係の種類が不明です');
    auto=OWN.call(options,'auto') ? options.auto===true : (z ? z.auto : false);
    if(!z) {
      if(this.zoneNextId>2147483647) return error('区域数の上限です');
      z={id:this.zoneNextId++,inc:0,exp:0}; this.zones.push(z);
    }
    z.name=n;z.cells=out.sort(function(a,b){return a-b;});z.taxRate=t;z.planner=kind;z.auto=auto;
    this._zoneCursor[z.id]=0; this.zoneReindex(); return {ok:true,zone:zoneCopy(z)};
  };
  P.zoneDelete = function(id) {   // 区域をなくす（町の道路・建物はそのまま）
    var z=this.zoneGet(id);if(!z)return false;this.zones.splice(this.zones.indexOf(z),1);delete this._zoneCursor[id];this.zoneReindex();return true;
  };
  P.zoneConfigure = function(id,opts) {
    var z=this.zoneGet(id);return z ? this.zoneSet(id,z.cells,opts) : error('区域がありません');
  };
  P.zoneTaxRateAt = function(i,defaultPercent) {
    var z=this.zoneAt(i);return z && z.taxRate!==null ? z.taxRate : defaultPercent;
  };
  /* Record only after an existing payment succeeds. Positive values, in gold.
   * This is a reporting ledger, not a second treasury; never change town.money here. */
  P.zoneRecordMoney = function(i,inc,exp) {
    var z=this.zoneAt(i);if(!z || !finite(inc) || !finite(exp) || inc<0 || exp<0) return false;
    if(!finite(z.inc+inc) || !finite(z.exp+exp)) return false;
    z.inc+=inc;z.exp+=exp;return true;
  };
  P.zoneStats = function(id) {
    var z=this.zoneGet(id),i,b,s;if(!z)return null;
    s={id:z.id,tiles:z.cells.length,roads:0,homes:0,jobs:0,reserved:0,inc:z.inc,exp:z.exp,balance:z.inc-z.exp};
    for(i=0;i<z.cells.length;i++) {
      if(this.road[z.cells[i]])s.roads++;
      if(this.zoneIsReserved(z.cells[i]))s.reserved++;
    }
    for(i=0;i<this.blds.length;i++) {
      b=this.blds[i];if(this._zoneIndex[b.i]===id){if(b.t===0)s.homes++;if(b.t===1)s.jobs++;}
    }
    return s;
  };
  /* Reservation applies to new automated development, not existing buildings or roads.
   * Integrate with grow() if autonomous construction is to respect green zones. */
  P.zoneIsReserved = function(i) {var z=this.zoneAt(i);return !!(z && z.planner==='green' && reserve(i));};
  /* Trace through tile centres. Close the polygon implicitly; rasterise its interior AND edges.
   * A two-point diagonal drag is a rectangle. A single tile is also a valid area. */
  P.zoneTraceCells = function(trace) {
    var pts=[],out=[],mark={},i,j,p,x,y,minX=W,minY=H,maxX=-1,maxY=-1,inside,a,b,dx,dy,steps,k;
    if(!Array.isArray(trace)||!trace.length)return [];
    for(i=0;i<trace.length;i++) {
      if(!valid(trace[i]))return [];
      if(i && trace[i]===trace[i-1])continue;
      p={x:trace[i]%W,y:Math.floor(trace[i]/W)};pts.push(p);
      minX=Math.min(minX,p.x);minY=Math.min(minY,p.y);maxX=Math.max(maxX,p.x);maxY=Math.max(maxY,p.y);
    }
    if(pts.length<=2 || minX===maxX || minY===maxY) {
      for(y=minY;y<=maxY;y++)for(x=minX;x<=maxX;x++)out.push(y*W+x);return out;
    }
    for(i=0;i<pts.length;i++) {
      a=pts[i];b=pts[(i+1)%pts.length];dx=b.x-a.x;dy=b.y-a.y;steps=Math.max(Math.abs(dx),Math.abs(dy));
      for(k=0;k<=steps;k++)mark[(Math.round(a.y+(steps?dy*k/steps:0)))*W+Math.round(a.x+(steps?dx*k/steps:0))]=1;
    }
    for(y=minY;y<=maxY;y++)for(x=minX;x<=maxX;x++) {
      inside=false;
      for(i=0,j=pts.length-1;i<pts.length;j=i++) {
        a=pts[i];b=pts[j];if((a.y>y)!==(b.y>y) && x<(b.x-a.x)*(y-a.y)/(b.y-a.y)+a.x)inside=!inside;
      }
      if(inside||mark[y*W+x])out.push(y*W+x);
    }
    return out;
  };
  /* hooks.canBuild(action, zone, city): true only if existing terrain, ownership,
   * funds, sites, plan, connection, reservation, etc permit the normal construction path.
   * hooks.submit(action, zone, city): true only after the existing paid queue accepts it.
   * Optional hooks.trafficAt(tile,city): congestion 0..1; hooks.roadSeed(tile,city): true
   * only if a legal starter road can be built. All methods are synchronous.
   * `action` is {kind:'road'|'home'|'job'|'upgrade',i:tile,...}. */
  P.zonePlan = function(id,hooks) {
    var z=this.zoneGet(id),city=this,byTile={},i,j,b,counts={home:0,job:0},choices=[],cursor,n,idx,near,adjRoad,adjBld,traffic,kind,score,other;
    if(!z||!hooks||typeof hooks.canBuild!=='function')return [];
    for(i=0;i<this.blds.length;i++) {b=this.blds[i];byTile[b.i]=b;if(this._zoneIndex[b.i]===id)counts[b.t===0?'home':'job']++;}
    function add(k,t,s,lv) {var a={kind:k,i:t,score:s};if(lv)a.level=lv;choices.push(a);}
    cursor=this._zoneCursor[id]||0;n=Math.min(z.cells.length,256);
    for(j=0;j<n;j++) {
      i=z.cells[(cursor+j)%z.cells.length];b=byTile[i];near=adj(i);adjRoad=0;adjBld=0;traffic=0;
      for(idx=0;idx<near.length;idx++) {
        other=near[idx];if(this.road[other]) {
          adjRoad++;
          if(typeof hooks.trafficAt==='function') {var v=hooks.trafficAt(other,this);if(finite(v))traffic=Math.max(traffic,Math.max(0,Math.min(1,v)));}
        }
        if(byTile[other])adjBld++;
      }
      if(b) {if(z.planner==='dense' && b.lv<3)add('upgrade',i,80+b.lv,b.lv+1);continue;}
      if(this.road[i] || (z.planner==='green' && reserve(i)))continue;
      if(adjRoad || (typeof hooks.roadSeed==='function' && hooks.roadSeed(i,this)===true)) {
        if(z.planner==='traffic') score=50+traffic*55+adjRoad*5+adjBld*4;
        else score=adjRoad ? 15+adjBld*10 : 45;
        add('road',i,score);
      }
      if(!adjRoad)continue;
      kind=counts.home<=counts.job?'home':'job';
      if(z.planner==='commerce') {kind=counts.job<Math.max(2,counts.home*2)?'job':'home';score=65+adjRoad*3;}
      else if(z.planner==='green')score=55-adjBld*3;
      else if(z.planner==='dense')score=65+adjBld*4+adjRoad*2;
      else score=55+adjBld*2;
      add(kind,i,score);add(kind==='home'?'job':'home',i,score-20);
    }
    this._zoneCursor[id]=(cursor+n)%z.cells.length;
    choices.sort(function(a,b){return b.score-a.score||a.i-b.i||(a.kind<b.kind?-1:a.kind>b.kind?1:0);});
    return choices.filter(function(a){return hooks.canBuild(a,z,city)===true;}).slice(0,8);
  };
  /* At most one accepted project every 3 simulated seconds across all active zones.
   * No unbounded catch-up loop. The original construction system controls actual cost/time. */
  P.zoneStep = function(dt,hooks) {
    this.zoneInit();if(!finite(dt)||dt<=0||!hooks||typeof hooks.submit!=='function'||typeof hooks.canBuild!=='function')return null;
    this._zoneClock=Math.min(3,this._zoneClock+dt);if(this._zoneClock<3)return null;this._zoneClock=0;
    var active=this.zones.filter(function(z){return z.auto;}),z,a,i,k;
    if(!active.length)return null;
    z=active[this._zoneRound%active.length];this._zoneRound=(this._zoneRound+1)%active.length;
    a=this.zonePlan(z.id,hooks);
    for(i=0;i<a.length;i++) {k=a[i];if(hooks.canBuild(k,z,this)===true && hooks.submit(k,z,this)===true)return k;}
    return null;
  };
  P.zoneSave = function() {this.zoneInit();return {zones:this.zoneList(),zoneNextId:this.zoneNextId};};
  P.zoneLoad = function(data) {
    var raw=data&&Array.isArray(data.zones)?data.zones:[],used={},ids={},i,j,z,v,cells,max=0;
    this.zones=[];this.zoneNextId=1;this._zoneClock=0;this._zoneRound=0;this._zoneCursor={};
    for(i=0;i<raw.length;i++) {
      z=raw[i];if(!z||!int(z.id)||z.id<1||z.id>2147483647||ids[z.id]||!Array.isArray(z.cells))continue;
      cells=[];
      for(j=0;j<z.cells.length;j++){v=z.cells[j];if(valid(v)&&!used[v]){used[v]=1;cells.push(v);}}
      if(!cells.length)continue;ids[z.id]=1;max=Math.max(max,z.id);
      this.zones.push({id:z.id,name:name(z.name)||'区域 '+z.id,cells:cells.sort(function(a,b){return a-b;}),
        taxRate:tax(z.taxRate),planner:type(z.planner),auto:z.auto===true,inc:amount(z.inc),exp:amount(z.exp)});
    }
    this.zoneNextId=Math.max(max+1,data&&int(data.zoneNextId)&&data.zoneNextId<=2147483648?data.zoneNextId:1);
    this.zoneReindex();
  };
}());
/* ZONES END */

/* 計画係の工事の入口：道路はあなたが頼む道路工事と同じ（作業員・材料・給料）。家・仕事場・増築は町が費用を出し、住民が住む／働く。
   町が買った土地（あなたの土地）には住民の建物を建てない（本人 2026-12-13）。一度に頼むのは少しだけ（予定がたまりすぎない）。 */
P.zoneHooks = function () {
  var self = this;
  function npcFree() { var n = 0; for (var q = 0; q < self.sites.length; q++) if (self.sites[q].own !== 'me') n++; return self.labor() - n; }
  return {
    canBuild: function (a) {
      if (!a || !self.accepts()) return false;
      if (a.kind === 'road') return !self.road[a.i] && !self.planAt[a.i] && !self.bAt[a.i] && !self.siteAt[a.i] && self.canRoad(a.i) && self.plan.length < 4 && self.me.money >= self.tileCost(a.i).money + 5;
      if (a.kind === 'home' || a.kind === 'job') return self.lotOK(a.i) && npcFree() > 0 && self.me.money >= COST[a.kind === 'home' ? 0 : 1][1] + 5;
      if (a.kind === 'upgrade') {
        var b = self.bAt[a.i];
        return !!b && b.own !== 'me' && !b.busy && b.lv < self.cap() && a.level === b.lv + 1 && self.access(b) >= 0 && npcFree() > 0 && self.me.money >= COST[b.t][b.lv + 1] + 5 &&
          !self.sites.some(function (s) { return s.b === b; });
      }
      return false;
    },
    submit: function (a, z) {
      if (!this.canBuild(a)) return false;
      if (a.kind === 'road') { var c = self.tileCost(a.i).money; if (!self.planPath([a.i])) return false; self.zoneRecordMoney(a.i, 0, c); return true; }
      var t, cost;
      if (a.kind === 'upgrade') {
        var b = self.bAt[a.i]; cost = COST[b.t][b.lv + 1];
        self.me.money -= cost; b.busy = true; self.startSite(b.i, b.t, b.lv + 1, b.kind, 0, b, b);
      } else {
        t = a.kind === 'home' ? 0 : 1; cost = COST[t][1];
        self.me.money -= cost; self.startSite(a.i, t, 1, (self.r() * 4) | 0, 0, null);
      }
      self.zoneRecordMoney(a.i, 0, cost); return true;
    },
    trafficAt: function (i) { return Math.min(1, (self.wait[i] || 0) / 5); }
  };
};

City.DAY = DAY; City.BDAYS = BDAYS; City.timeScale = 1;   // timeScale はテストだけで小さくする（ゲームでは 1）
P.days = function () { return this.time / DAY; };
P.dateText = function () {   // ゲームの日付：1年目1月1日から。1か月30日・1年360日の簡単な暦
  var d = Math.floor(this.days()), y = Math.floor(d / 360) + 1, m = Math.floor(d % 360 / 30) + 1, dd = d % 30 + 1;
  return y + '年目 ' + m + '月' + dd + '日 ' + Math.floor((this.days() % 1) * 24) + '時';   // ゲームの時刻（現実1分＝7日なので、1時間は約0.36秒）
};
/* お金の数字は漢字圏の書き方（本人 2026-12-13「貨幣単位を万　億など　漢字圏の数字方法にへんこう」）：123456789 → 1億2,345万6,789 */
City.kan = function (n) {
  n = Math.floor(+n || 0); var neg = n < 0; n = Math.abs(n);
  var cm = function (v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }, out = '', U = [['京', 1e16], ['兆', 1e12], ['億', 1e8], ['万', 1e4]];
  for (var k = 0; k < U.length; k++) { var q = Math.floor(n / U[k][1]); if (q) { out += cm(q) + U[k][0]; n -= q * U[k][1]; } }
  if (n || !out) out += cm(n);
  return (neg ? '−' : '') + out;
};
City.OFF = OFF; City.W0 = W0; City.GW = GW; City.SC = SC; City.fp = fp;
City.W = W; City.H = H; City.N = N; City.STAGES = STAGES; City.POP = POP; City.JOBS = JOBS;
City.ARW = ARW; City.arwMask = arwMask; City.MAXL = MAXL; City.LEN = LEN; City.opp = opp; City.COST = COST; City.TIME = TIME; City.COMP = COMP; City.DX = DX; City.DY = DY; City.GAP = GAP; City.SAVE_VER = SAVE_VER; City.migrate = migrate;
if (typeof module !== 'undefined' && module.exports) module.exports = City; else root.City = City;
})(this);
