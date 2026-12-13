/* CITY 都市をつくる — シミュレーションの中身（画面なし。node でも動く）
   道路を引く → 家と仕事場が道ぞいに勝手に建つ → 車1台ずつが通勤し、混むと並ぶ。
   セーブは版番号つき（migrate）。更新してもプレイヤーの町は消さない。 */
(function (root) {
'use strict';
var W = 48, H = 48, N = W * H;
var DX = [1, 0, -1, 0], DY = [0, 1, 0, -1];           // 0東 1南 2西 3北
var SPEED = 2.0;          // 車の速さ（マス/秒）
var GAP = 0.34;           // 前の車との間（マス）
var CROSS = 0.42;         // 信号なし交差点：1台通るのにかかる秒
var CYCLE = 7;            // 信号：片方が青の秒
var GIVEUP = 25;          // 先頭で25秒動けないと、あきらめて消える
var POP = [0, 4, 12, 30], JOBS = [0, 5, 14, 34];
var STAGES = [
  { name: '村', pop: 0 }, { name: '町', pop: 100 }, { name: '市', pop: 600 }, { name: '大都市', pop: 2000 }
];
var SAVE_VER = 1;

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
  this.sig = new Uint8Array(N);
  this.bAt = new Array(N).fill(null);
  this.blds = [];
  this.cars = [];
  this.q = {};                       // 道の向き(key=i*4+d) → [車線ごとの列]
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
}
var P = City.prototype;

P.xy = function (i) { return [i % W, (i / W) | 0]; };
P.nb = function (i, d) {
  var x = i % W + DX[d], y = ((i / W) | 0) + DY[d];
  return (x < 0 || y < 0 || x >= W || y >= H) ? -1 : y * W + x;
};
P.roadN = function (i) {
  var c = 0; for (var d = 0; d < 4; d++) { var j = this.nb(i, d); if (j >= 0 && this.road[j]) c++; } return c;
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
  if (this.bAt[i]) return false;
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
  for (var d = -1; d < 4; d++) { var j = d < 0 ? i : this.nb(i, d); if (j >= 0 && this.sig[j] && !this.isInter(j)) this.sig[j] = 0; }
};
P.removeAt = function (i) {
  if (i < 0) return false;
  var b = this.bAt[i];
  if (b) { this.bAt[i] = null; this.blds.splice(this.blds.indexOf(b), 1); this.dirty = true; return 'bld'; }
  if (this.road[i]) {
    this.road[i] = 0; this.sig[i] = 0; this.fixSignals(i);
    for (var k = this.cars.length - 1; k >= 0; k--) {
      var c = this.cars[k];
      if (c.path.indexOf(i, c.k) >= 0) this.dropCar(c);
    }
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
  var key = a * 4 + d, q = this.q[key];
  if (!q) { q = this.q[key] = [[], []]; }
  return q;
};
P.load = function (a, d) {   // 0〜1：その向きの道の混み
  var q = this.q[a * 4 + d]; if (!q) return 0;
  var j = this.nb(a, d), L = j >= 0 ? this.lanes(a, j) : 1;
  return Math.min(1, (q[0].length + (L > 1 ? q[1].length : 0)) / (L * (1 / GAP)));
};
P.dirTo = function (a, b) { for (var d = 0; d < 4; d++) if (this.nb(a, d) === b) return d; return -1; };

/* ---------- 道さがし（A*：混みと交差点を考える） ---------- */
P.findPath = function (s, g) {
  if (s === g) return null;
  var gs = new Float64Array(N).fill(Infinity), from = new Int32Array(N).fill(-1);
  var gx = g % W, gy = (g / W) | 0;
  var heap = [], self = this;
  function push(i, f) { heap.push([f, i]); var k = heap.length - 1; while (k > 0) { var p = (k - 1) >> 1; if (heap[p][0] <= heap[k][0]) break; var t = heap[p]; heap[p] = heap[k]; heap[k] = t; k = p; } }
  function pop() { var top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; var k = 0; for (;;) { var l = 2 * k + 1, r2 = l + 1, m = k; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r2 < heap.length && heap[r2][0] < heap[m][0]) m = r2; if (m === k) break; var t = heap[m]; heap[m] = heap[k]; heap[k] = t; k = m; } } return top; }
  gs[s] = 0; push(s, 0);
  while (heap.length) {
    var top = pop(), i = top[1];
    if (i === g) break;
    if (top[0] - (Math.abs(i % W - gx) + Math.abs(((i / W) | 0) - gy)) > gs[i] + 1e-9) continue;
    for (var d = 0; d < 4; d++) {
      var j = self.nb(i, d); if (j < 0 || !self.road[j]) continue;
      var c = 1 + self.load(i, d) * 2.2;
      if (self.isInter(j)) c += self.sig[j] ? 0.45 : 0.2 + Math.min(2, self.wait[j] * 0.15);
      var ng = gs[i] + c;
      if (ng < gs[j]) { gs[j] = ng; from[j] = i; push(j, ng + Math.abs(j % W - gx) + Math.abs(((j / W) | 0) - gy)); }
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
P.spawnCar = function (from, to) {
  var a = this.access(from), b = this.access(to);
  if (a < 0 || b < 0 || a === b) return false;
  var path = this.findPath(a, b);
  if (!path || path.length < 2) return false;
  var d = this.dirTo(path[0], path[1]), q = this.qOf(path[0], d);
  var L = this.lanes(path[0], path[1]), lane = this.pickLane(q, L);
  if (lane < 0) return false;
  var inter = 0; for (var k = 1; k < path.length - 1; k++) if (this.isInter(path[k])) inter++;
  var car = { id: this.nextId++, path: path, k: 0, lane: lane, p: 0, t0: this.time, w: 0,
    free: (path.length - 1) / SPEED + inter * 0.3, col: COLS[this.nextId % COLS.length], st: 0 };
  q[lane].push(car); this.cars.push(car);
  return true;
};
P.pickLane = function (q, L) {
  var best = -1, bp = -1;
  for (var l = 0; l < L; l++) {
    var arr = q[l], last = arr.length ? arr[arr.length - 1].p : 9;
    if (last >= GAP && last > bp) { bp = last; best = l; }
  }
  return best;
};
P.dropCar = function (c) {
  var a = c.path[c.k], b = c.path[c.k + 1];
  var q = this.q[a * 4 + this.dirTo(a, b)];
  if (q) { var arr = q[c.lane], ix = arr.indexOf(c); if (ix >= 0) arr.splice(ix, 1); }
  var k = this.cars.indexOf(c); if (k >= 0) this.cars.splice(k, 1);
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
    var q = this.q[keys[n]];
    for (var l = 0; l < 2; l++) {
      var arr = q[l];
      for (var k = 0; k < arr.length; k++) {
        var c = arr[k];
        if (c.st === this.tick) continue;
        c.st = this.tick;
        var lim = k === 0 ? 1 : arr[k - 1].p - GAP;
        var np = Math.min(c.p + SPEED * dt, lim);
        if (np > c.p) c.p = np;
        if (k === 0 && c.p >= 1) {
          if (this.advance(c)) { k--; }
          else {
            c.w += dt;
            var at = c.path[c.k + 1]; this.wait[at] += dt;
            if (c.w > GIVEUP) { this.dropCar(c); this.total.gaveup++; this.record(4); k--; }
          }
        }
      }
    }
    if (!q[0].length && !q[1].length) delete this.q[keys[n]];
  }
};
P.advance = function (c) {      // 交差点をこえて次の道へ（できたら true：今の列から抜ける）
  var a = c.path[c.k], b = c.path[c.k + 1];
  var q = this.q[a * 4 + this.dirTo(a, b)];
  if (c.k + 1 === c.path.length - 1) {          // 着いた
    q[c.lane].shift(); this.cars.splice(this.cars.indexOf(c), 1);
    this.total.trips++; this.record(Math.max(1, (this.time - c.t0) / c.free));
    return true;
  }
  var nx = c.path[c.k + 2];
  if (!this.road[nx]) { this.dropCar(c); return true; }
  if (this.isInter(b)) {
    var din = this.dirTo(a, b);
    if (this.sig[b]) { if (this.green(b) !== (din % 2)) return false; }
    else { if (this.lock[b] > this.time) return false; }
  }
  var d2 = this.dirTo(b, nx), q2 = this.qOf(b, d2);
  var lane = this.pickLane(q2, this.lanes(b, nx));
  if (lane < 0) return false;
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
P.grow = function (rate) {
  var rt = this.roadTiles(); if (!rt.length) return;
  var pop = this.pop(), jobs = this.jobs(), st = this.stage();
  if (this.r() < 0.75 * rate) {
    var j = this.freeSpot(rt);
    if (j >= 0) {
      var t = jobs < pop * 0.7 ? 1 : (jobs > pop * 1.1 ? 0 : (this.r() < 0.5 ? 1 : 0));
      var b = { i: j, t: t, lv: 1, born: this.time, kind: (this.r() * 4) | 0 };
      this.blds.push(b); this.bAt[j] = b; this.tree[j] = 0; this.dirty = true;
    }
  }
  if (this.blds.length && this.r() < 0.4 * rate) {
    var b2 = this.blds[(this.r() * this.blds.length) | 0];
    var cap = st >= 2 ? 3 : st >= 1 ? 2 : 1;
    var near = 0; for (var d = 0; d < 4; d++) { var k = this.nb(b2.i, d); if (k >= 0 && (this.bAt[k] || this.road[k])) near++; }
    if (b2.lv < cap && near >= 2 && this.access(b2) >= 0 && this.h > 0.55) { b2.lv++; b2.born = this.time; }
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
    if (this.r() < 0.5) this.spawnCar(h, best); else this.spawnCar(best, h);
  }
};
P.step = function (dt) {
  this.time += dt;
  this.moveCars(dt);
  this.trips(dt);
  this.growT += dt;
  while (this.growT > 1.5) { this.growT -= 1.5; this.grow(this.h); }
};
P.catchUp = function (sec) {     // 閉じている間も少し育つ（最大2時間ぶん、半分の速さ）
  var n = Math.min(4800, Math.floor(sec / 1.5));
  var before = this.pop();
  for (var k = 0; k < n; k++) this.grow(this.h * 0.5);
  return this.pop() - before;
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
    var b = { i: i, t: put[k][2], lv: 1, born: -9, kind: k % 4 };
    this.blds.push(b); this.bAt[i] = b; this.tree[i] = 0;
  }
  return this;
};

/* ---------- セーブ（版番号つき。古い版は migrate で直して読む） ---------- */
P.toSave = function () {
  var road = '', sig = [];
  for (var i = 0; i < N; i++) { road += this.road[i]; if (this.sig[i]) sig.push(i); }
  return { v: SAVE_VER, seed: this.seed, road: road, sig: sig,
    b: this.blds.map(function (b) { return [b.i, b.t, b.lv, b.kind]; }),
    h: this.h, maxStage: this.maxStage, total: this.total, time: Math.round(this.time),
    savedAt: Date.now(), started: this.started };
};
function migrate(o) {
  if (!o || typeof o !== 'object') return null;
  // 版が上がったらここに if (o.v === 1) { …; o.v = 2; } を足していく。消さない。
  return o;
}
City.fromSave = function (o) {
  o = migrate(o); if (!o || !o.road) return null;
  var c = new City(o.seed);
  for (var i = 0; i < N && i < o.road.length; i++) c.road[i] = +o.road[i] || 0;
  (o.sig || []).forEach(function (i) { c.sig[i] = 1; });
  (o.b || []).forEach(function (a) {
    if (c.bAt[a[0]] || c.road[a[0]]) return;
    var b = { i: a[0], t: a[1], lv: a[2], kind: a[3] || 0, born: -9 }; c.blds.push(b); c.bAt[a[0]] = b; c.tree[a[0]] = 0;
  });
  for (var j = 0; j < N; j++) if (c.road[j]) c.tree[j] = 0;
  c.h = o.h || 1; c.maxStage = o.maxStage || 0; c.total = o.total || c.total; c.time = o.time || 0;
  c.started = o.started || Date.now();
  return c;
};

City.W = W; City.H = H; City.N = N; City.STAGES = STAGES; City.POP = POP; City.JOBS = JOBS;
City.DX = DX; City.DY = DY; City.GAP = GAP; City.SAVE_VER = SAVE_VER; City.migrate = migrate;
if (typeof module !== 'undefined' && module.exports) module.exports = City; else root.City = City;
})(this);
