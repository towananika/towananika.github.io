/* ユニバース25のつづき：ネズミ1匹ずつの計算（画面なし。node でも動く）
   記録の数字は Calhoun 1973 "Death Squared"（doi:10.1177/00359157730661P202）。
   記録にない数字は P に集め、tools/universe25-sim.js で記録に合わせて決めた。 */
(function (root) {
'use strict';
// 記録（日＝ネズミを入れてからの日数、数＝乳ばなれした匹数）。src: t=本文の数字, g=図2から読んだおよその数
var RECORD = [
  [315, 620, 't'], [560, 2200, 't'], [736, 2056, 't'], [795, 1890, 'g'], [895, 1860, 'g'], [956, 1650, 'g'],
  [1012, 1570, 'g'], [1029, 1285, 'g'], [1210, 690, 'g'], [1270, 505, 'g'], [1331, 350, 'g'],
  [1444, 122, 't'], [1471, 100, 't'], [1588, 27, 't']
];
var FIX = {
  menopause: 560,   // 本文
  roles: 150,       // 本文：役割をもてるおとなの数（14の群れ）
  nests: 3840,      // 本文：巣箱が足りなくなる数
  wean: 21, gest: 20,
  firstMate: 84,    // 最初の子が Day 104 に生まれた（本文）
  removeDay: 1020, removeN: 150 // ほかの研究のために約150匹を出した（図2の注。日は図の段差から）
};
// 記録に合わせて決めた数（原因の考え方ごと）
var P = {
  social: { conc: 0.0432, litter: 6.18, surv: 0.97, mature: 45, roleA: 0.978, c0: 2183, h: 20, c1: 1100, sk: 0.6, wear: 0.01705, am: 1.134e-5, bm: 0.00977, af: 2.98e-6, bf: 0.00807 },
  germ:   { conc: 0.0297, litter: 6.25, surv: 0.836, mature: 45, roleA: 1.2, c0: 1202, h: 20, tau: 133, am: 5.85e-6, bm: 0.01106, af: 3.47e-6, bf: 0.00805 }
};
function rng(a) { a = a >>> 0; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
function poisson(l, r) { var L = Math.exp(-l), k = 0, p = 1; do { k++; p *= r(); } while (p > L); return k - 1; }
var uid = 1;
function mouse(born, sex, skill) { return { id: uid++, born: born, f: sex, s: skill, due: 0, x: null }; }

function Sim(seed, cause, p) {
  this.r = rng(seed); this.cause = cause || 'social'; this.p = p || P[this.cause];
  this.day = 0; this.mice = []; this.space = 1; this.exit = false; this.clean = false;
  this.germ = 0; this.lastGood = 0; this.lastConc = 0; this.left = 0; this.births = 0; this.removed = false; this.N = 8;
  for (var i = 0; i < 8; i++) this.mice.push(mouse(-48, i % 2, 1));
}
// こみぐあいが子育てをこわす度合い（1＝ふつう、0＝全くだめ）
Sim.prototype.care = function (c0) {
  var c = (this.cause === 'germ' ? this.germ : this.N) / this.space / (c0 || this.p.c0);
  return 1 / (1 + Math.pow(c, this.p.h));
};
Sim.prototype.step = function () {
  var p = this.p, r = this.r, d = ++this.day, m = this.mice, out = [], i, a;
  var social = this.cause === 'social', care = this.care(), grow = social ? this.care(p.c1) : 1, adults = 0, able = 0, maleS = 0, fem = 0;
  for (i = 0; i < m.length; i++) { a = d - m[i].born; if (a >= p.mature) { if (a < 800) { adults++; if (m[i].s >= 0.3) able++; } if (m[i].f) fem++; else maleS += (a < 800 ? m[i].s : 0); } }
  var roles = FIX.roles * this.space;
  var role = able > roles ? Math.pow(roles / able, p.roleA) : 1; // 役割を取りあうのは、ひきこもっていないおとな
  var mate = Math.min(1, maleS / (0.1 * fem + 0.5));
  var room = Math.max(0, 1 - Math.pow(this.N / (FIX.nests * this.space), 6));
  var rm = 0;
  if (!this.removed && d >= FIX.removeDay && !this.noRemove) { this.removed = true; rm = Math.min(1, FIX.removeN / m.length); }
  var N = 0, first = d === FIX.firstMate ? 0.8 : 0;
  for (i = 0; i < m.length; i++) {
    var x = m[i]; a = d - x.born;
    if (rm && r() < rm) continue;
    if (a > 100) { if (r() < (x.f ? p.af * Math.exp(p.bf * a) : p.am * Math.exp(p.bm * a))) continue; }
    // 出口：役割のない若いネズミが出ていける
    if (this.exit && adults > roles && a >= p.mature && a < 400 && r() < 0.03 * (1 - roles / adults)) { this.left++; adults--; continue; }
    out.push(x); if (a >= FIX.wean) N++;
    if (social && a >= p.mature) x.s *= 1 - p.wear * (1 - care); // こみすぎの中では、おとなも子育ての力をなくしていく
    if (!x.f) continue;
    if (x.due) {
      if (d >= x.due) { // 出産。育たない子はすぐ消える
        x.due = 0;
        var n = Math.max(1, poisson(p.litter, r)), ok = p.surv * care * room * (social ? x.s : 1), g = 0;
        for (var k = 0; k < n; k++) if (r() < ok) {
          var s = 1;
          if (social) { var q = x.s * x.s; s = Math.min(1, 1.12 * q / (q + p.sk * p.sk)) * (0.1 + 0.9 * grow); s = Math.max(0, Math.min(1, s + (r() - 0.5) * 0.15)); }
          out.push(mouse(d, r() < 0.5 ? 1 : 0, s)); g++;
        }
        this.births += g; if (g) this.lastGood = d;
      }
    } else if (a >= p.mature && a < FIX.menopause && d >= FIX.firstMate) {
      if (r() < first || r() < p.conc * role * mate * (social ? x.s * (0.1 + 0.9 * care) : 0.05 + 0.95 * care)) { x.due = d + FIX.gest; this.lastConc = d; }
    }
  }
  this.mice = out; this.N = N;
  if (!social) { var tau = this.clean ? p.tau / 20 : p.tau; this.germ += this.N / p.tau - this.germ / tau; }
  return this;
};
// 今の状態を写して、別のさいころで続きを動かす
Sim.prototype.clone = function (seed) {
  var c = Object.create(Sim.prototype), k; for (k in this) if (Object.prototype.hasOwnProperty.call(this, k)) c[k] = this[k];
  c.mice = this.mice.map(function (x) { return { id: x.id, born: x.born, f: x.f, s: x.s, due: x.due, x: null }; }); c.r = rng(seed); return c;
};
Sim.prototype.run = function (day) { while (this.day < day && this.mice.length) this.step(); return this; };
// もしも
Sim.prototype.act = function (o) {
  if (o.space) this.space = 4;
  if (o.exit) this.exit = true;
  if (o.clean) this.clean = true;
  if (o.young) for (var i = 0; i < 8; i++) this.mice.push(mouse(this.day - 48, i % 2, 1));
  this.noRemove = this.noRemove || this.day >= FIX.removeDay;
  return this;
};
// 記録の最後（Day 1588、メス23・オス4）に、匹数と性別をぴったり合わせる。年齢は計算で残ったネズミから取る
Sim.prototype.fitEnd = function () {
  var d = this.day, r = this.r, self = this;
  function pick(f, n) {
    var pool = self.mice.filter(function (x) { return x.f === f && d - x.born > 987; }), o = [];
    while (o.length < n) o.push(pool.length ? pool.splice(Math.floor(r() * pool.length), 1)[0] : mouse(d - 988 - Math.floor(r() * 120), f, 0));
    return o;
  }
  this.mice = pick(1, 23).concat(pick(0, 4)); this.N = 27; return this;
};
Sim.prototype.stats = function () {
  var d = this.day, o = { n: this.N, f: 0, m: 0, fertile: 0, alone: 0, avg: 0, young: 1e9 }, i, x, a;
  for (i = 0; i < this.mice.length; i++) { x = this.mice[i]; a = d - x.born; if (x.f) { o.f++; if (a >= this.p.mature && a < FIX.menopause) o.fertile++; } else o.m++; if (x.s < 0.3) o.alone++; o.avg += a; if (a < o.young) o.young = a; }
  if (this.mice.length) o.avg /= this.mice.length; else o.young = 0;
  return o;
};
var api = { Sim: Sim, RECORD: RECORD, FIX: FIX, P: P, rng: rng };
if (typeof module !== 'undefined') module.exports = api; else root.U25 = api;
})(this);
