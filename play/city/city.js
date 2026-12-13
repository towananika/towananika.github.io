/* CITY 都市をつくる — シミュレーションの中身（画面なし。node でも動く）
   道路を引く → 家と仕事場が道ぞいに勝手に建つ → 車1台ずつが通勤し、混むと並ぶ。
   セーブは版番号つき（migrate）。更新してもプレイヤーの町は消さない。 */
(function (root) {
'use strict';
var W = 48, H = 48, N = W * H;
var DX = [1, 0, -1, 0, 1, 1, -1, -1], DY = [0, 1, 0, -1, -1, 1, 1, -1];   // 0東 1南 2西 3北 4北東 5南東 6南西 7北西（4〜7はナナメ）
var LEN = [1, 1, 1, 1, Math.SQRT2, Math.SQRT2, Math.SQRT2, Math.SQRT2];
function opp(d) { return d < 4 ? (d + 2) % 4 : 4 + (d - 2) % 4; }
var SPEED = 2.0;          // 車の速さ（マス/秒）
var GAP = 0.34;           // 前の車との間（マス）
var CROSS = 0.42;         // 信号なし交差点：1台通るのにかかる秒
var CYCLE = 7;            // 信号：片方が青の秒
var STUCK = 25;           // 先頭で25秒動けないと、別の道を探す（車は消さない。本人 2026-12-13「車は途中で消えない」）
var SQUEEZE = 40;         // 40秒待ったら、間をつめて次の道に入る（詰まりの輪をほどく）
var POP = [0, 4, 12, 30], JOBS = [0, 5, 14, 34];
var STAGES = [
  { name: '村', pop: 0 }, { name: '町', pop: 100 }, { name: '市', pop: 600 }, { name: '大都市', pop: 2000 }
];
var SAVE_VER = 3;
// 建物はキャラが自分のお金と手間で建てる（本人 2026-12-13）。[種類][段階] = お金、TIME = 手間（秒）
var COST = [[0, 30, 80, 200], [0, 40, 100, 240]], TIME = [0, 6, 12, 20];
var COMP = [0, 15, 40, 100];     // 人の建物をこわす時の立ち退き料

function rng(seed) {
  var s = (seed >>> 0) || 1;
  return function () { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}

function genTerrain(seed) {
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
  return { terr: terr, tree: tree, sx: sx, sy: sy };
}

function City(seed) {
  this.seed = seed >>> 0;
  var t = genTerrain(this.seed);
  this.terr = t.terr; this.tree = t.tree;
  this.road = new Uint8Array(N);     // 0=なし 1=片側1車線 2=片側2車線
  this.dg = new Uint8Array(N);       // ナナメのつながり（bit k = 方向 4+k）。カーブ道路はナナメと縦横のつながりでできる
  this.sig = new Uint8Array(N);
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
  this.town = { money: 100, inc: 0, exp: 0 }; this.taxRate = 0; this.taxMood = 1; this.walkers = [];   // 町の財布・税・歩く人
}
var P = City.prototype;

P.xy = function (i) { return [i % W, (i / W) | 0]; };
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
P.pop = function () { var s = 0; for (var k = 0; k < this.blds.length; k++) if (this.blds[k].t === 0) s += POP[this.blds[k].lv]; return s; };
P.jobs = function () { var s = 0; for (var k = 0; k < this.blds.length; k++) if (this.blds[k].t === 1) s += JOBS[this.blds[k].lv]; return s; };

/* ---------- 道路をいじる ---------- */
P.canRoad = function (i) {
  if (i < 0 || this.road[i]) return false;
  if (this.bAt[i] || this.siteAt[i] || this.planAt[i]) return false;
  if (this.terr[i] === 1 && this.stage() < 1) return false;      // 橋は「町」から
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
  if (this.planAt[i]) {                       // 道路の工事の予定をやめる（始まっていた分のお金はもどらない）
    this.planAt[i] = 0; var pk = this.plan.indexOf(i); if (pk >= 0) this.plan.splice(pk, 1);
    for (var wk = this.work.length - 1; wk >= 0; wk--) if (this.work[wk].i === i) this.work.splice(wk, 1);
    for (var pd = 4; pd < 8; pd++) if (this.pdg[i] >> (pd - 4) & 1) { var pj = this.nb(i, pd); if (pj >= 0) this.pdg[pj] &= ~(1 << (opp(pd) - 4)); }
    this.pdg[i] = 0; return 'plan';
  }
  var st = this.siteAt[i];
  if (st) {                                   // 工事をやめる（半分もどる）
    this.siteAt[i] = null; this.sites.splice(this.sites.indexOf(st), 1);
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
    this.bAt[i] = null; this.blds.splice(this.blds.indexOf(b), 1); this.dirty = true; return 'bld';
  }
  if (this.road[i]) {
    this.road[i] = 0; this.sig[i] = 0;   // 走っている車は残る（次の角で別の道を探す）
    for (var dd = 4; dd < 8; dd++) if (this.dg[i] >> (dd - 4) & 1) { var jj = this.nb(i, dd); if (jj >= 0) this.dg[jj] &= ~(1 << (opp(dd) - 4)); }
    this.dg[i] = 0; this.fixSignals(i);
    this.dirty = true; return 'road';
  }
  return false;
};
P.setLanes = function (i, n) {
  if (!this.road[i] || this.stage() < 1) return false;
  if (this.road[i] === n) return false;
  this.road[i] = n; return true;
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
  if (!q) { q = this.q[key] = [[], []]; }
  return q;
};
P.load = function (a, d) {   // 0〜1：その向きの道の混み
  var q = this.q[a * 8 + d]; if (!q) return 0;
  var j = this.nb(a, d), L = j >= 0 ? this.lanes(a, j) : 1;
  return Math.min(1, (q[0].length + (L > 1 ? q[1].length : 0)) / (L * (LEN[d] / GAP)));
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
P.access = function (b) {   // 建物のとなりの道
  for (var d = 0; d < 4; d++) { var j = this.nb(b.i, d); if (j >= 0 && this.road[j]) return j; }
  return -1;
};
P.spawnCar = function (from, to, hb, wb) {
  var a = this.access(from), b = this.access(to);
  if (a < 0 || b < 0 || a === b) return false;
  var path = this.findPath(a, b);
  if (!path || path.length < 2) return false;
  var d = this.dirTo(path[0], path[1]), q = this.qOf(path[0], d);
  var L = this.lanes(path[0], path[1]), lane = this.pickLane(q, L, LEN[d]);
  if (lane < 0) return false;
  var inter = 0, dist = 0; for (var k = 1; k < path.length; k++) { if (k < path.length - 1 && this.isInter(path[k])) inter++; dist += LEN[this.dirTo(path[k - 1], path[k])]; }
  var car = { id: this.nextId++, path: path, k: 0, lane: lane, p: 0, t0: this.time, w: 0,
    free: dist / SPEED + inter * 0.3, col: COLS[this.nextId % COLS.length], st: 0, hb: hb, wb: wb };
  q[lane].push(car); this.cars.push(car);
  return true;
};
P.pickLane = function (q, L, len) {
  var best = -1, bp = -1, gap = GAP / (len || 1);
  for (var l = 0; l < L; l++) {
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
    for (var l = 0; l < 2; l++) {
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
    if (!q[0].length && !q[1].length) delete this.q[keys[n]];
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
  var lane = this.pickLane(q2, this.lanes(b, nx), LEN[d2]);
  if (lane < 0) { if (c.w < SQUEEZE) return false; lane = 0; }
  if (this.isInter(b) && !this.sig[b]) this.lock[b] = this.time + CROSS;
  q[c.lane].shift();
  c.k++; c.p = 0; c.lane = lane; c.w = 0; c.st = this.tick;
  q2[lane].push(c);
  return true;
};

/* ---------- 町が育つ ---------- */
P.roadTiles = function () { var r = []; for (var i = 0; i < N; i++) if (this.road[i]) r.push(i); return r; };
P.freeSpot = function (rt) {
  for (var tries = 0; tries < 14; tries++) {
    var i = rt[(this.r() * rt.length) | 0], j = this.nb(i, (this.r() * 4) | 0);
    if (j >= 0 && !this.road[j] && !this.bAt[j] && this.terr[j] === 0) return j;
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
  var mat = water ? 6 : 1, lab = (water ? 4 : 1) + (tree ? 1 : 0);
  return { mat: mat, lab: lab, money: Math.ceil(mat + lab * this.me.pay), need: 1.2 * (water ? 3 : 1) * (tree ? 1.3 : 1) };
};
P.crews = function () { return Math.min(4, 1 + Math.floor(this.pop() / 150)); };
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
P.planMoney = function (tl) { var s = 0, self = this; tl.forEach(function (i) { if (!self.road[i] && !self.planAt[i]) s += self.tileCost(i).money; }); return s; };
P.workRoads = function (dt) {
  while (this.work.length < this.crews() && this.plan.length) {
    var i = this.plan[0];
    if (this.road[i] || this.bAt[i] || this.siteAt[i]) { this.plan.shift(); this.planAt[i] = 0; continue; }
    if (!this.accepts()) { this.waitWhy = 'pay'; break; }
    var tc = this.tileCost(i);
    if (this.me.money < tc.money) { this.waitWhy = 'money'; break; }
    this.me.money -= tc.money; this.plan.shift(); this.total.roadPay = (this.total.roadPay || 0) + tc.money;
    this.work.push({ i: i, prog: 0, need: tc.need });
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
P.lotOK = function (j, who) {   // 建てられる土地：道のとなりの空いた陸（あなたの土地にはあなただけ）
  if (j < 0 || this.road[j] || this.bAt[j] || this.siteAt[j] || this.planAt[j] || this.terr[j] !== 0) return false;
  if (this.landMe[j] && who !== 'me') return false;
  for (var d = 0; d < 4; d++) { var k = this.nb(j, d); if (k >= 0 && this.road[k]) return true; }
  return false;
};
P.cap = function () { var st = this.stage(); return st >= 2 ? 3 : st >= 1 ? 2 : 1; };
P.labor = function () { return 2 + Math.floor(this.pop() / 80); };   // 同時に工事できる町の人手
P.startSite = function (i, t, lv, kind, own, by, b) {
  var cost = COST[t][lv];
  var st = { i: i, t: t, lv: lv, kind: kind, own: own, by: by || null, b: b || null, cost: cost, need: TIME[lv], prog: 0 };
  this.sites.push(st); if (!b) { this.siteAt[i] = st; this.tree[i] = 0; this.dirty = true; }
  return st;
};
P.finishSite = function (st) {
  this.sites.splice(this.sites.indexOf(st), 1);
  if (st.b) { if (this.bAt[st.b.i] === st.b) { st.b.lv = st.lv; st.b.born = this.time; } }
  else {
    this.siteAt[st.i] = null;
    var nb = { i: st.i, t: st.t, lv: st.lv, born: this.time, kind: st.kind, m: 5, own: st.own === 'me' ? 'me' : 0 };
    if (st.own === 'me') this.landMe[st.i] = 1;
    this.blds.push(nb); this.bAt[st.i] = nb; this.dirty = true;
  }
  if (st.own === 'me') { this.me.busy = false; this.events.push({ type: 'built', st: st }); }
  else if (st.by) st.by.busy = false;
};
/* あなたが建てる（お金を払い、自分の手間で1つずつ） */
P.orderBuild = function (i, t, kind) {
  if (this.me.busy) return 'busy';
  if (!this.lotOK(i, 'me')) return 'lot';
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
P.landPrice = function () { return [10, 20, 40, 80][this.stage()]; };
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
    this.me.money -= amount; b.own = 'me'; b.m = 0; this.landMe[b.i] = 1;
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
    if (b.t === 0) { n = POP[b.lv]; homes.push([b, n]); pop += n; }
    else { n = JOBS[b.lv]; works.push([b, n]); if (b.kind < 2) shops.push([b, n]); jobs += n; }
  }
  var workers = Math.min(pop, jobs), emp = pop ? workers / pop : 0, fill = jobs ? workers / jobs : 0;
  var tax = Math.max(0, Math.min(0.3, this.taxRate || 0));
  this.taxMood = 1 - tax * (0.4 / 0.3);                          // 税が高いと町に来る人がへる（30%で0.6倍）
  var townInc = 0, me = 0, give = function (bb, v) { if (bb.own === 'me') me += v; else bb.m = Math.max(0, (bb.m || 0) + v); };
  for (i = 0; i < homes.length; i++) {
    b = homes[i][0]; n = homes[i][1];
    var wage = n * 3 * emp * scale, tx = wage * tax, rent = n * 0.75 * scale, shop = n * scale;
    me += tx;
    if (b.own === 'me') me += rent; else townInc += rent;
    b.m = Math.max(0, (b.m || 0) + wage - tx - rent - shop);
  }
  var sw = 0; for (i = 0; i < shops.length; i++) sw += shops[i][1];
  for (i = 0; i < shops.length && sw; i++) give(shops[i][0], pop * scale * shops[i][1] / sw);
  for (i = 0; i < works.length; i++) {
    var e = works[i][1] * fill;
    give(works[i][0], e * (3.6 * (0.6 + 0.4 * this.h) - 3) * scale);
  }
  var townExp = this.roadTiles().length * 0.03 * scale;          // 道路の維持費
  this.town.money = Math.max(0, this.town.money + townInc - townExp);
  this.me.money = Math.max(0, this.me.money + me);
  var a = 1 - Math.pow(0.9, scale * 20);
  this.town.inc += (townInc / scale - this.town.inc) * a; this.town.exp += (townExp / scale - this.town.exp) * a;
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
    var t = b.t; if (t === 0 && jobs < pop * 0.7) continue; if (t === 1 && jobs > pop * 1.3) continue;
    if ((b.m || 0) >= COST[t][1] * 1.5) {
      var j = this.freeSpot(rt);
      if (j >= 0 && this.lotOK(j)) { b.m -= COST[t][1]; b.busy = true; this.startSite(j, t, 1, (this.r() * 4) | 0, 0, b); free--; }
    }
  }
  // 引っ越してくる人：仕事が余っていて、渋滞がひどくない町に来る（お金は持ってくる）
  if (free > 0 && this.r() < 0.55 * rate * this.taxMood) {
    var t2 = jobs + 6 < pop * 0.8 ? 1 : (jobs > pop * 1.05 || this.r() < 0.5 ? 0 : 1);
    var j2 = this.freeSpot(rt);
    if (j2 >= 0 && this.lotOK(j2)) this.startSite(j2, t2, 1, (this.r() * 4) | 0, 0, null);
  }
  var ns = this.stage();
  if (ns > this.maxStage) { this.maxStage = ns; this.events.push({ type: 'stage', s: ns }); }
};
P.trips = function (dt) {
  var res = [], wk = [], pop = 0;
  for (var k = 0; k < this.blds.length; k++) { var b = this.blds[k]; if (b.t === 0) { res.push(b); pop += POP[b.lv]; } else wk.push(b); }
  if (!res.length || !wk.length) return;
  var want = pop * 0.022 * dt, cap = 40 + pop * 0.5;
  while (want > 0) {
    if (want < 1 && this.r() > want) break;
    want -= 1;
    if (this.cars.length > Math.min(cap, 480)) break;
    var x = this.r() * pop, h = res[0];
    for (var k2 = 0; k2 < res.length; k2++) { x -= POP[res[k2].lv]; if (x <= 0) { h = res[k2]; break; } }
    var best = null, bw = -1;
    for (var s = 0; s < 4; s++) {
      var o = wk[(this.r() * wk.length) | 0];
      var dist = Math.abs(o.i % W - h.i % W) + Math.abs(((o.i / W) | 0) - ((h.i / W) | 0));
      var wgt = JOBS[o.lv] / (1 + dist / 12) * (0.5 + this.r());
      if (wgt > bw) { bw = wgt; best = o; }
    }
    var near = Math.abs(best.i % W - h.i % W) + Math.abs(((best.i / W) | 0) - ((h.i / W) | 0)) <= 6;   // 近い通勤は歩く
    var go = this.r() < 0.5, A = go ? h : best, B = go ? best : h;
    if (!(near && this.spawnWalker(A, B))) this.spawnCar(A, B, h, best);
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
  }
  this.time += Math.min(3 * 86400, sec);
  this.me.money = Math.floor(this.me.money);
  return { pop: this.pop() - before, money: this.me.money - m0 };
};

/* ---------- はじめの町 ---------- */
P.startTown = function () {
  var t = genTerrain(this.seed), sx = t.sx, sy = t.sy, self = this;
  function R(x, y) { var i = y * W + x; if (self.terr[i] === 0) { self.road[i] = 1; self.tree[i] = 0; } }
  for (var x = sx - 5; x <= sx + 5; x++) R(x, sy);
  for (var y = sy - 3; y <= sy + 3; y++) R(sx, y);
  var put = [[sx - 3, sy - 1, 0], [sx - 2, sy + 1, 0], [sx + 2, sy - 1, 0], [sx + 1, sy + 2, 1], [sx + 3, sy + 1, 1]];
  for (var k = 0; k < put.length; k++) {
    var i = put[k][1] * W + put[k][0];
    if (this.terr[i] || this.road[i]) continue;
    var b = { i: i, t: put[k][2], lv: 1, born: -9, kind: k % 4, m: 20, own: k === 0 ? 'me' : 0 };
    this.blds.push(b); this.bAt[i] = b; this.tree[i] = 0;
  }
  return this;
};

/* ---------- セーブ（版番号つき。古い版は migrate で直して読む） ---------- */
P.toSave = function () {
  var road = '', sig = [];
  for (var i = 0; i < N; i++) { road += this.road[i]; if (this.sig[i]) sig.push(i); }
  var dg = []; for (var k = 0; k < N; k++) if (this.dg[k]) dg.push([k, this.dg[k]]);
  return { v: SAVE_VER, seed: this.seed, road: road, sig: sig, dg: dg,
    b: this.blds.map(function (b) { return [b.i, b.t, b.lv, b.kind, Math.round(b.m || 0), b.own === 'me' ? 1 : 0]; }),
    sites: this.sites.map(function (s) { return [s.i, s.t, s.lv, s.kind, s.own === 'me' ? 1 : 0, Math.round(s.prog), s.b ? 1 : 0]; }),
    me: { money: Math.floor(this.me.money), pay: this.me.pay }, town: Math.floor(this.town.money), tax: this.taxRate,
    plan: this.plan.slice(), work: this.work.map(function (w) { return w.i; }),
    pdg: (function (a) { var o = []; for (var i = 0; i < N; i++) if (a[i]) o.push([i, a[i]]); return o; })(this.pdg),
    land: (function (a) { var o = []; for (var i = 0; i < N; i++) if (a[i]) o.push(i); return o; })(this.landMe),
    h: this.h, maxStage: this.maxStage, total: this.total, time: Math.round(this.time),
    savedAt: Date.now(), started: this.started };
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
  return o;
}
City.fromSave = function (o) {
  o = migrate(o); if (!o || !o.road) return null;
  var c = new City(o.seed);
  for (var i = 0; i < N && i < o.road.length; i++) c.road[i] = +o.road[i] || 0;
  (o.dg || []).forEach(function (a) { if (a[0] >= 0 && a[0] < N && c.road[a[0]]) c.dg[a[0]] = a[1] & 15; });
  (o.sig || []).forEach(function (i) { c.sig[i] = 1; });
  (o.b || []).forEach(function (a) {
    if (c.bAt[a[0]] || c.road[a[0]]) return;
    var b = { i: a[0], t: a[1], lv: a[2], kind: a[3] || 0, born: -9, m: a[4] || 0, own: a[5] ? 'me' : 0 }; c.blds.push(b); c.bAt[a[0]] = b; c.tree[a[0]] = 0;
  });
  c.me = { money: (o.me && o.me.money) || 0, busy: false, pay: (o.me && o.me.pay) || 1.2 };
  (o.work || []).forEach(function (i) { if (i >= 0 && i < N && !c.road[i] && !c.planAt[i] && !c.bAt[i]) { c.planAt[i] = 1; c.work.push({ i: i, prog: 0, need: c.tileCost(i).need }); } });   // 工事中（払いずみ）
  (o.plan || []).forEach(function (i) { if (i >= 0 && i < N && !c.road[i] && !c.planAt[i] && !c.bAt[i]) { c.planAt[i] = 1; c.plan.push(i); } });
  (o.pdg || []).forEach(function (a) { if (a[0] >= 0 && a[0] < N) c.pdg[a[0]] = a[1] & 15; });
  (o.land || []).forEach(function (i) { if (i >= 0 && i < N) c.landMe[i] = 1; });
  c.blds.forEach(function (b) { if (b.own === 'me') c.landMe[b.i] = 1; });
  (o.sites || []).forEach(function (a) {
    var own = a[4] ? 'me' : 0, b = a[6] ? c.bAt[a[0]] : null;
    if (a[6] && !b) return; if (!a[6] && (c.bAt[a[0]] || c.road[a[0]] || c.siteAt[a[0]])) return;
    var st = c.startSite(a[0], a[1], a[2], a[3], own, b, b); st.prog = a[5] || 0;
    if (own) c.me.busy = true; else if (b) b.busy = true;
  });
  for (var j = 0; j < N; j++) if (c.road[j]) c.tree[j] = 0;
  if (o.town !== undefined) c.town.money = o.town; c.taxRate = o.tax || 0;
  c.h = o.h || 1; c.maxStage = o.maxStage || 0; c.total = o.total || c.total; c.time = o.time || 0;
  c.started = o.started || Date.now();
  return c;
};

City.W = W; City.H = H; City.N = N; City.STAGES = STAGES; City.POP = POP; City.JOBS = JOBS;
City.LEN = LEN; City.opp = opp; City.COST = COST; City.TIME = TIME; City.COMP = COMP; City.DX = DX; City.DY = DY; City.GAP = GAP; City.SAVE_VER = SAVE_VER; City.migrate = migrate;
if (typeof module !== 'undefined' && module.exports) module.exports = City; else root.City = City;
})(this);
