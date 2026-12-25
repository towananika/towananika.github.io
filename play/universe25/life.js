/* ユニバース25：ネズミを1匹ずつ生かす計算（画面なし。node でも Worker でも動く）

   人口・こみ具合・滅びかたの式は入れない。入れるのは
     (1) 部屋の形（論文の寸法）
     (2) 1匹の体・感覚・気持ち・学習・子育て（ネズミの研究と、かごでの事実）
   だけ。増えるか、止まるか、滅びるかは、その積み重ねで決まる。
   数字の出どころは SRC。L=ネズミの研究 U=ユニバース25の論文の部屋と体の事実 A=こちらで仮に決めた数。
   かごの事実との照合は tools/universe25-life.js cage（大きな部屋の記録には合わせない）。 */
(function (root) {
'use strict';

var TPD = 240;                       // 1日＝240こま（1こま＝6分）
var P = {
  // 体
  food: 4.0, eatRate: 0.45, stomach: 1.4, water: 5, drinkRate: 1.5, adultM: 26, adultF: 22,
  medF: 757, medM: 707, gomp: 0.008, meno: 560, menoSd: 60,
  // 繁殖
  puberF: 49, puberM: 38, cycle: 5, estrus: 70, copulate: 10, conceive: 0.75, gest: 20, delay: 5, litter: 6.2, litterSd: 1.6, stillborn: 0.13, bruce: 0.02,
  // におい
  urineF: 80, urineS: 0.7,
  // 気持ちと学習
  cortDecay: 0.93, alloTau: 10, win: 0.12, lose: 0.16, mem: 16, jostle: 0.05, pass: 0.6, hurt: 0.35,
  attack: -1.0, infantM: 0.12, infantF: 0.01, weak: 0.00008, trample: 0.00006
};
var SRC = {
  medF: 'L', medM: 'L', gomp: 'A', meno: 'U', menoSd: 'A', food: 'L', puberF: 'L', puberM: 'L', cycle: 'L', estrus: 'L', copulate: 'L', conceive: 'L', gest: 'L', delay: 'L',
  litter: 'L', stillborn: 'L', bruce: 'A', urineF: 'A', urineS: 'A', cortDecay: 'A', alloTau: 'A', win: 'A', lose: 'A', mem: 'A', jostle: 'A', pass: 'A', hurt: 'A', attack: 'A', infantM: 'A', infantF: 'A', weak: 'L', trample: 'L'
};
// すること
var ACT = { sleep: 0, eat: 1, drink: 2, groom: 3, patrol: 4, social: 5, mate: 6, nurse: 7, nest: 8, explore: 9, flee: 10, fight: 11, pup: 12, court: 13 };
// できごと（1匹の一生の記録）
var EV = { born: 1, weaned: 2, early: 3, win: 4, lose: 5, mated: 6, birth: 7, lostLitter: 8, terr: 9, terrLost: 10, floor: 11, abandoned: 12, meno: 13, resorb: 14, moved: 15, entered: 16, raised: 17 };

function World(o) {
  o = o || {};
  this.seed0 = o.seed || 1; this.s = (o.seed || 1) >>> 0;
  this.p = Object.assign({}, P, o.p || {});
  this.side = o.side || 2.57;          // 部屋の1辺（m）U
  this.walls = o.walls || 4; this.cellsPer = o.cellsPer || 4; this.colsPer = o.colsPer || 4; this.levels = o.levels || 4; // U: 16区画×管4本×4段＝256の巣箱
  this.boxCap = o.boxCap || 15; this.feedCap = o.feedCap || 25; this.drinkCap = o.drinkCap || 8; // U
  this.nCell = this.walls * this.cellsPer; this.nCol = this.nCell * this.colsPer; this.nBox = this.nCol * this.levels;
  this.g = o.grid || 12; this.nPatch = this.g * this.g;
  this.clean = o.clean === undefined ? 42 : o.clean; // U: 4〜8週ごとに掃除
  this.exit = 0; this.gone = 0;
  // 場所の番号：0..床, 床..巣箱, エサ, 水
  this.oBox = this.nPatch; this.oFeed = this.oBox + this.nBox; this.oDrink = this.oFeed + this.nCell; this.nPl = this.oDrink + this.nCell;
  this.Z = this.nCell + 1;           // なわばりの単位：壁ぎわの区画＋まん中（どこのものでもない所）
  this.build();
  var C = this.cap = o.cap || 9000, i;
  var F = function () { return new Float32Array(C); }, I = function () { return new Int32Array(C); }, U = function () { return new Uint8Array(C); };
  this.alive = U(); this.id = I(); this.born = I(); this.fem = U(); this.pl = new Int16Array(C); this.act = U(); this.dur = I(); this.why = U();
  this.mom = I(); this.momId = I(); this.dadId = I(); this.home = new Int16Array(C); this.nestPl = new Int16Array(C);
  this.w = F(); this.food = F(); this.wat = F(); this.fat = F(); this.slp = F(); this.wound = F(); this.scar = F(); this.fatg = F(); this.bio = F(); this.meno = F();
  this.cort = F(); this.allo = F(); this.conf = F(); this.soc = F(); this.care = F(); this.vS = F(); this.vF = F(); this.vM = F(); this.vN = F(); this.bold = F(); this.agg = F(); this.mexp = F();
  this.ph = F(); this.est = I(); this.preg = I(); this.fet = U(); this.sire = I(); this.lact = I(); this.npup = U(); this.born0 = U(); this.lastMate = I(); this.cool = I(); this.prog = F(); this.part = I();
  this.e = F(); this.cold = F(); this.cc = I(); this.bc = I(); this.nz = I(); this.parity = I(); this.kids = I();
  this.xF = F(); this.xC = F(); this.xG = F(); this.xP = F(); this.dF = U(); this.dC = U(); this.dG = U(); this.dP = U(); this.slept = U();
  this.fear = new Float32Array(C * this.Z); this.own = new Float32Array(C * this.Z); this.hab = new Float32Array(C * this.nCell);
  this.mId = new Int32Array(C * 16); this.mV = new Int8Array(C * 16);
  this.log = new Array(C); this.free = []; for (i = C - 1; i >= 0; i--) this.free.push(i);
  this.list = new Int32Array(C); this.n = 0; this.nid = 1;
  this.start = new Int32Array(this.nPl + 1); this.items = new Int32Array(C); this.cnt = new Int32Array(this.nPl); this.ac = new Int32Array(this.nPl); this.def = new Int32Array(this.nPl);
  this.markO = new Int32Array(this.nPatch); this.markS = new Float32Array(this.nPatch); this.uF = new Float32Array(this.Z); this.uM = new Float32Array(this.Z);
  this.estL = []; this.t = 0; this.N = 0;
  this.hist = []; this.d = this.zero(); this.dead = []; this.keepDead = o.keepDead === undefined ? 400 : o.keepDead; this.tot = this.zero();
  this.ev = null;                    // 画面用：このこまで起きたこと
}
var W = World.prototype;
W.zero = function () { return { births: 0, weaned: 0, early: 0, pupDie: 0, starve: 0, coldd: 0, killed: 0, die: 0, old: 0, woundd: 0, fights: 0, mates: 0, inter: 0, concep: 0, resorb: 0, bruce: 0, litters: 0, left: 0, est: 0 }; };
W.r = function () { var a = this.s = (this.s + 0x6D2B79F5) | 0, t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
W.norm = function () { return Math.sqrt(-2 * Math.log(this.r() + 1e-9)) * Math.cos(6.2832 * this.r()); };
function sig(x) { return 1 / (1 + Math.exp(-x)); }
function cl(x, a, b) { return x < a ? a : x > b ? b : x; }

// ---- 部屋
W.build = function () {
  var n = this.nPl, i, S = this.side, g = this.g; this.x = new Float32Array(n); this.y = new Float32Array(n); this.zone = new Int8Array(n); this.base = new Int16Array(n);
  var self = this;
  function patchAt(x, y) { return cl(Math.floor(y / S * g), 0, g - 1) * g + cl(Math.floor(x / S * g), 0, g - 1); }
  function wallPos(f, out) { var w = Math.floor(f * self.walls), u = (f * self.walls - w) * S; return w === 0 ? [u, out] : w === 1 ? [S - out, u] : w === 2 ? [S - u, S - out] : [out, S - u]; }
  for (i = 0; i < this.nPatch; i++) {
    var px = (i % g + 0.5) / g * S, py = (Math.floor(i / g) + 0.5) / g * S; this.x[i] = px; this.y[i] = py; this.base[i] = i;
    var dw = Math.min(px, py, S - px, S - py), z = this.nCell;
    if (S < 0.6 || dw < S * 0.27) { // 壁ぎわは、いちばん近い区画のもの
      var b = 1e9, c, q; for (c = 0; c < this.nCell; c++) { q = wallPos((c + 0.5) / this.nCell, 0); var dd = (q[0] - px) * (q[0] - px) + (q[1] - py) * (q[1] - py); if (dd < b) { b = dd; z = c; } }
    }
    this.zone[i] = z;
  }
  for (i = 0; i < this.nBox; i++) { var col = Math.floor(i / this.levels), q = wallPos((col + 0.5) / this.nCol, S * 0.02), p = this.oBox + i; this.x[p] = q[0]; this.y[p] = q[1]; this.zone[p] = Math.floor(col / this.colsPer); this.base[p] = patchAt(q[0], q[1]); }
  for (i = 0; i < this.nCell; i++) { var a = wallPos((i + 0.82) / this.nCell, S * 0.05), k; for (k = 0; k < 2; k++) { p = (k ? this.oDrink : this.oFeed) + i; q = k ? wallPos((i + 0.3) / this.nCell, S * 0.05) : a; this.x[p] = q[0]; this.y[p] = q[1]; this.zone[p] = i; this.base[p] = patchAt(q[0], q[1]); } }
  this.wallPos = wallPos; this.exitPl = patchAt(S / 2, S * 0.99);
};
W.isBox = function (p) { return p >= this.oBox && p < this.oFeed; };
W.level = function (p) { return (p - this.oBox) % this.levels; };

// ---- 生まれる・入る・死ぬ
W.add = function (o) {
  if (!this.free.length) return -1;
  var i = this.free.pop(), Z = this.Z, k, p = this.p; this.alive[i] = 1; this.id[i] = this.nid++; this.born[i] = o.born; this.fem[i] = o.fem; this.pl[i] = o.pl; this.home[i] = o.pl; this.nestPl[i] = -1;
  this.act[i] = o.pup ? ACT.pup : ACT.explore; this.dur[i] = 0; this.why[i] = 0; this.mom[i] = o.mom === undefined ? -1 : o.mom; this.momId[i] = o.momId || 0; this.dadId[i] = o.dadId || 0;
  this.w[i] = o.w || 1.3; this.food[i] = 0.8; this.wat[i] = 1; this.fat[i] = o.pup ? 0 : 2.5; this.slp[i] = 0.4; this.wound[i] = this.scar[i] = this.fatg[i] = 0; this.bio[i] = Math.max(0, -o.born / TPD); this.meno[i] = p.meno + p.menoSd * this.norm();
  this.cort[i] = 0.1; this.allo[i] = 0.05; this.conf[i] = 0; this.soc[i] = o.soc === undefined ? 0.1 : o.soc; this.care[i] = o.care === undefined ? 0 : o.care; this.vS[i] = 0.5; this.vF[i] = 0; this.vM[i] = 0.5; this.vN[i] = 0.5;
  this.bold[i] = cl(0.5 + 0.15 * this.norm(), 0, 1); this.agg[i] = cl(0.5 + 0.18 * this.norm(), 0, 1); this.mexp[i] = 0;
  this.ph[i] = this.r() * 4; this.est[i] = 0; this.preg[i] = 0; this.fet[i] = 0; this.lact[i] = 0; this.npup[i] = 0; this.born0[i] = 0; this.lastMate[i] = -1e8; this.cool[i] = 0; this.prog[i] = 0; this.part[i] = -1;
  this.e[i] = 0.7; this.cold[i] = 0; this.cc[i] = this.bc[i] = 0; this.nz[i] = 0; this.parity[i] = 0; this.kids[i] = 0; this.xF[i] = this.xC[i] = this.xG[i] = this.xP[i] = 0; this.dF[i] = this.dC[i] = this.dG[i] = this.dP[i] = 0; this.slept[i] = 0;
  for (k = 0; k < Z; k++) { this.fear[i * Z + k] = 0; this.own[i * Z + k] = 0; } for (k = 0; k < this.nCell; k++) this.hab[i * this.nCell + k] = 0; for (k = 0; k < 16; k++) { this.mId[i * 16 + k] = 0; this.mV[i * 16 + k] = 0; }
  this.log[i] = [this.t, o.pup ? EV.born : EV.entered, 0]; this.list[this.n++] = i; return i;
};
// よそのかごで、ふつうに育った48日のネズミを入れる
W.enter = function (pairs, age) { for (var i = 0; i < pairs * 2; i++) { var j = this.add({ born: this.t - (age || 48) * TPD, fem: i % 2, pl: Math.floor(this.r() * this.nPatch), w: i % 2 ? 18 : 21, soc: 0.85, care: 0.6 }); this.bio[j] = age || 48; } this.count(); return this; };
W.note = function (i, e, x) { var L = this.log[i]; if (L.length > 120) L.splice(9, 3); L.push(this.t, e, x || 0); };
W.kill = function (i, why) {
  if (!this.alive[i]) return; this.alive[i] = 0; var pup = this.act[i] === ACT.pup, m = this.mom[i];
  if (pup) { this.d.pupDie++; if (why === 'starve') this.d.starve++; else if (why === 'cold') this.d.coldd++; else if (why === 'killed') this.d.killed++; if (m >= 0 && this.id[m] === this.momId[i] && this.alive[m] && this.npup[m] > 0) { if (--this.npup[m] === 0) this.endLitter(m, true); } }
  else { if (why === 'left') this.d.left++; else { this.d.die++; if (why === 'old') this.d.old++; if (why === 'wound') this.d.woundd++; }
    if (this.npup[i]) { for (var k = 0; k < this.n; k++) { var j = this.list[k]; if (this.alive[j] && this.mom[j] === i) this.mom[j] = -1; } }
    if (this.keepDead) { this.dead.push({ id: this.id[i], fem: this.fem[i], age: Math.floor((this.t - this.born[i]) / TPD), day: Math.floor(this.t / TPD), why: why, log: this.log[i], kids: this.kids[i] }); if (this.dead.length > this.keepDead) this.dead.shift(); } }
  if (this.ev) this.ev.push(['die', i, this.pl[i], pup ? 1 : 0]);
};
W.endLitter = function (m, lost) { this.npup[m] = 0; this.lact[m] = 0; this.nestPl[m] = -1; this.vN[m] += 0.3 * ((lost ? -0.2 : 1) - this.vN[m]); if (lost) this.note(m, EV.lostLitter); };
W.age = function (i) { return (this.t - this.born[i]) / TPD; };
W.count = function () { var a = 0, i; for (i = 0; i < this.n; i++) if (this.alive[this.list[i]] && this.act[this.list[i]] !== ACT.pup) a++; this.N = a; return a; };

// ---- 覚えている相手（多すぎると、古い相手から忘れる）
W.recall = function (i, j) { var b = i * 16, id = this.id[j], K = this.p.mem, k; for (k = 0; k < K; k++) if (this.mId[b + k] === id) return b + k; return -1; };
W.knows = function (i, j) { return (this.home[i] === this.home[j] && this.home[i] >= 0) || this.mom[i] === j || this.mom[j] === i || (this.mom[i] >= 0 && this.mom[i] === this.mom[j]) || this.recall(i, j) >= 0; };
W.learn = function (i, j, v) {
  var b = i * 16, k = this.recall(i, j), K = this.p.mem, q, lo = 999, at = 0;
  if (k < 0) { for (q = 0; q < K; q++) { if (!this.mId[b + q]) { at = q; break; } var a = Math.abs(this.mV[b + q]); if (a < lo || (a === lo && this.r() < 0.4)) { lo = a; at = q; } } k = b + at; this.mId[k] = this.id[j]; this.mV[k] = 0; }
  this.mV[k] = cl(this.mV[k] + v, -100, 100);
};
W.stress = function (i, x) { var c = this.cort[i]; this.cort[i] = c + x * (1 - c); };
W.fearOf = function (i, z) { var q = i * this.Z + z; return this.fear[q] - this.own[q]; };
W.maleT = function (i, a) { return a < this.p.puberM ? 0 : Math.min(1, (a - this.p.puberM) / 14) * (1 - 0.5 * this.allo[i]) * (a > 550 ? Math.max(0.2, 1 - (a - 550) / 500) : 1); };

// ---- だれかと出あう。戻り値：1＝じゃまが入った（していたことが切れる）
W.meet = function (i, j) {
  if (!this.alive[j] || i === j || this.act[j] === ACT.pup) return 0;
  var p = this.p, a = this.age(i), b = this.age(j), z = this.zone[this.pl[i]], known = this.recall(i, j), kv = known < 0 ? 0 : this.mV[known] / 100, fam = known >= 0 || this.knows(i, j), qi = i * this.Z + z;
  var box = this.isBox(this.pl[i]), mv = this.act[j] === ACT.sleep ? 0 : 1, x, fi = this.fem[i], fj = this.fem[j];
  // 攻撃したくなるか
  if (!fi) {
    var Ti = this.maleT(i, a);
    if (fj || Ti < 0.05) x = -7 + 2 * this.cort[i];
    else x = p.attack + 2.6 * this.own[qi] - 1.8 * this.fear[qi] + 1.1 * this.conf[i] + this.vF[i] + 1.4 * this.agg[i] * Ti + 0.8 * mv + (fam ? 0 : 0.6) + 1.2 * this.cort[i] - 1.3 * this.fatg[i] - this.wound[i] - 2.2 * Math.max(0, -kv) + (b < 45 ? -2.5 : 0);
  } else {
    x = -6 + 2.2 * this.cort[i] + (fam ? -1 : 0);
    if (this.lact[i] && this.nestPl[i] === this.pl[i] && !(fam && fj)) x += 4.2 * this.matern(i); // 巣を守る母
    if (b < 28) x -= 1;
  }
  if (this.r() < sig(x)) { this.fight(i, j, z); return 1; }
  // おだやかな出あい。ほかの動く知らないネズミに切られると、最後まで続かない
  var k = this.pl[i], cut = 0;
  if (this.ac[k] > 2) { var o = this.items[this.start[k] + Math.floor(this.r() * this.cnt[k])]; if (o !== i && o !== j && this.alive[o] && this.act[o] !== ACT.sleep && this.act[o] !== ACT.pup && !this.knows(i, o) && this.r() < 1 - Math.exp(-p.jostle * this.ac[k])) cut = 1; }
  if (cut) { this.d.inter++; this.bad(i, 0.02); return 1; }
  if (fam || this.r() < 0.5) this.learn(i, j, 4);
  var lr = a < 45 ? 0.04 : 0.012; if (fam) { this.vS[i] += lr * (1 - this.vS[i]); this.cc[i]++; } else { this.cc[i]++; this.stress(i, 0.04 * (1.3 - this.soc[i])); }
  // 妊娠のはじめに知らないおすのにおい（ブルース効果）
  if (this.preg[i] && !fj && !fam && this.preg[i] - this.t > (p.gest - 5) * TPD && this.maleT(j, b) > 0.3 && this.r() < p.bruce) { this.preg[i] = 0; this.fet[i] = 0; this.d.bruce++; this.note(i, EV.resorb); }
  return 0;
};
W.bad = function (i, c) { this.bc[i]++; this.stress(i, c); this.vS[i] += (this.age(i) < 45 ? 0.03 : 0.01) * (-0.2 - this.vS[i]); };
W.fight = function (i, j, z) {
  var p = this.p, Z = this.Z, qi = i * Z + z, qj = j * Z + z, ai = this.age(i), aj = this.age(j);
  this.d.fights++; if (this.dF[i] < 255) this.dF[i]++; if (this.dF[j] < 255) this.dF[j]++;
  var adv = 0.25 * (this.w[i] - this.w[j]) + 1.5 * (this.conf[i] - this.conf[j]) + 1.2 * (this.own[qi] - this.fear[qi] - this.own[qj] + this.fear[qj]) - (this.wound[i] - this.wound[j]) + (this.lact[i] ? 1 : 0) + 0.5;
  var pj = this.pl[j], crowd = this.ac[pj] / (this.isBox(pj) ? 3 : 1.2 * this.areaScale), flee = this.r() < sig(1.2 * adv + 0.6 * this.norm() - 0.2), win = flee ? 1 : this.r() < sig(adv) ? 1 : 0;
  var W0 = win ? i : j, L = win ? j : i, qw = W0 * Z + z, ql = L * Z + z, escaped = flee && this.r() < Math.exp(-0.05 * crowd);
  var hurt = escaped ? 0.01 : flee ? 0.05 : 0.09; hurt *= p.hurt * (0.4 + 1.2 * this.r()); this.wound[L] = Math.min(1.5, this.wound[L] + hurt); this.scar[L] += hurt; if (!flee) { this.wound[W0] = Math.min(1.5, this.wound[W0] + hurt * 0.35); this.scar[W0] += hurt * 0.35; }
  this.fatg[i] = Math.min(1.5, this.fatg[i] + 0.12); this.fatg[j] = Math.min(1.5, this.fatg[j] + 0.1);
  this.stress(L, 0.35); this.stress(W0, 0.15);
  this.conf[W0] += p.win * (1 - this.conf[W0]) * (flee ? 0.5 : 1); this.conf[L] -= p.lose * (1 + this.conf[L]) * (flee ? 0.6 : 1);
  if (!this.fem[W0]) { this.own[qw] += 0.08 * (1 - this.own[qw]); this.vF[W0] += 0.1 * (0.7 - 0.6 * this.fatg[W0] - this.wound[W0] - this.vF[W0]); }
  this.own[ql] *= 0.75; this.fear[ql] += 0.2 * (1.2 - this.fear[ql]); this.vF[L] += 0.1 * (-0.8 - this.vF[L]);
  var k, s; for (s = 0; s < 2; s++) { k = Math.floor(this.r() * Z); this.fear[L * Z + k] += 0.02; } // こわさは、よそにも少し広がる
  this.bad(L, 0); this.learn(W0, L, 20); this.learn(L, W0, -35);
  this.lastWin = W0; if (this.ev) this.ev.push(['fight', W0, L, this.pl[i]]);
  if (this.scar[L] > 0.25 || !this.fem[L]) { if (this.dF[L] === 1) this.note(L, EV.lose, this.id[W0]); if (this.dF[W0] === 1) this.note(W0, EV.win, this.id[L]); }
  this.act[i] = this.act[j] = ACT.fight; this.dur[i] = this.dur[j] = 0; this.breakMate(i); this.breakMate(j);
  if (flee || !win) this.runAway(L);
};
W.runAway = function (i) { // こわくない方へ
  var k, b = -1, bu = -1e9, u, z, c; for (k = 0; k < 4; k++) { c = Math.floor(this.r() * this.nPatch); z = this.zone[c]; u = -this.fearOf(i, z) - 0.3 * this.dist(this.pl[i], c) + 0.3 * this.r(); if (u > bu) { bu = u; b = c; } }
  this.pl[i] = b; this.act[i] = ACT.flee; this.dur[i] = 1; if (this.exit && this.r() < 0.05) this.tryLeave(i);
};
W.breakMate = function (i) { var j = this.part[i]; if (j < 0) return; this.part[i] = -1; this.prog[i] *= 0.5; if (this.part[j] === i) { this.part[j] = -1; this.prog[j] *= 0.5; if (this.act[j] === ACT.mate) { this.dur[j] = 0; this.act[j] = ACT.groom; } } };
W.dist = function (a, b) { var dx = this.x[a] - this.x[b], dy = this.y[a] - this.y[b]; return Math.sqrt(dx * dx + dy * dy); };

// ---- 移る。途中で出あう
W.go = function (i, to) {
  var from = this.pl[i], d = this.dist(from, to), k = Math.min(3, Math.ceil(d / 0.45)), s, f, x, y, g = this.g, S = this.side, c, n;
  for (s = 1; s <= k; s++) {
    f = s / (k + 1); x = this.x[from] + (this.x[to] - this.x[from]) * f; y = this.y[from] + (this.y[to] - this.y[from]) * f; c = Math.floor(cl(y / S, 0, 0.999) * g) * g + Math.floor(cl(x / S, 0, 0.999) * g);
    n = this.ac[c]; if (n && this.r() < 1 - Math.exp(-this.p.pass * n / this.areaScale)) { this.pl[i] = c; if (this.meet(i, this.items[this.start[c] + Math.floor(this.r() * this.cnt[c])]) && (this.act[i] === ACT.flee || this.act[i] === ACT.fight)) return false; }
  }
  if (to >= this.nPatch && (c = this.base[to]) !== this.base[from] && (n = this.ac[c]) && this.r() < 1 - Math.exp(-this.p.pass * n / this.areaScale)) { this.pl[i] = c; if (this.meet(i, this.items[this.start[c] + Math.floor(this.r() * this.cnt[c])]) && (this.act[i] === ACT.flee || this.act[i] === ACT.fight)) return false; } // 壁へのぼるには、管の入り口を通る
  this.pl[i] = to;
  if (this.isBox(to)) { var m = this.def[to] - 1; // 母がいる巣
    if (m >= 0 && m !== i && this.alive[m] && this.pl[m] === to && this.home[i] !== to && this.r() < 0.7) { this.stress(m, 0.12); this.nz[m]++; if (this.meet(m, i)) { if (this.pl[i] === to) this.runAway(i); return false; } }
  }
  return true;
};
W.tryLeave = function (i) { var a = this.age(i), z, f = 0, o = 0, q = i * this.Z; if (a < 30 || a > 300 || this.lact[i]) return; for (z = 0; z < this.Z; z++) { f += this.fear[q + z]; o = Math.max(o, this.own[q + z]); } if (this.r() < 0.5 * sig(0.8 * f - 4 * o - 1)) { this.gone++; this.kill(i, 'left'); } };

// ---- 母らしさ：育てられ方・人づきあい・経験・気持ちで変わる
W.matern = function (i) { return cl((0.15 + 0.3 * this.soc[i] + 0.4 * this.care[i] + 0.2 * Math.min(1, this.mexp[i] / 2)) * (0.6 + 0.5 * this.vN[i]) * (1 - 0.6 * this.cort[i]), 0, 1); };
W.pickBox = function (i, nest) {
  var k, b = -1, bu = -1e9, c, u, n, z; for (k = 0; k < (nest ? 10 : 6); k++) {
    if (k === 0 && this.home[i] >= 0) c = this.home[i]; else if (k < 4 && this.home[i] >= this.oBox) { var col = Math.floor((this.home[i] - this.oBox) / this.levels) + Math.floor(this.r() * 5) - 2; col = (col + this.nCol) % this.nCol; c = this.oBox + col * this.levels + Math.floor(this.r() * this.levels); } else if (k === 5 && !nest) { c = Math.floor(this.r() * this.nPatch); for (n = 0; n < 6 && this.zone[c] !== this.nCell; n++) c = Math.floor(this.r() * this.nPatch); } else c = this.oBox + Math.floor(this.r() * this.nBox);
    var bx = this.isBox(c); n = this.cnt[c]; z = this.zone[c]; u = (bx ? 0.9 : 0) - 1.3 * this.fearOf(i, z) + (c === this.home[i] ? 0.5 : 0) - 0.15 * this.dist(this.pl[i], c) + 0.3 * this.r();
    if (bx) { u -= 0.06 * this.level(c); if (n >= this.boxCap * 1.6) continue; if (n > this.boxCap) u -= 0.8; }
    if (nest) u -= 0.18 * n + (bx ? 0 : 3); else { u += this.vS[i] * 0.5 * Math.min(1, n / 5) - (this.def[c] && this.def[c] - 1 !== i && c !== this.home[i] ? 0.7 : 0); if (!bx) u -= n > 40 * this.areaScale ? 0.5 : 0; }
    if (u > bu) { bu = u; b = c; }
  }
  return b < 0 ? Math.floor(this.r() * this.nPatch) : b;
};
W.pickCell = function (i, drink) { // エサ場：近い・こわくない・いつもの所。だれかと食べた所が「いつもの所」になる
  var c, b = 0, bu = -1e9, o = drink ? this.oDrink : this.oFeed, capn = drink ? this.drinkCap : this.feedCap, q = i * this.nCell; for (c = 0; c < this.nCell; c++) { var p = o + c, u = -0.45 * this.dist(this.pl[i], p) - 1.2 * this.fearOf(i, this.zone[p]) + this.hab[q + c] + 0.5 * this.r() - (this.cnt[p] >= capn ? 1 : 0); if (u > bu) { bu = u; b = c; } } return o + b;
};

// ---- 次に何をするか：体と気持ちのいちばん強いもの
W.choose = function (i, a) {
  var r = this.r.bind(this), fem = this.fem[i], c = this.cort[i], hungry = 1 - this.food[i] / this.p.stomach, thirsty = 1 - this.wat[i] / 2, u, best = ACT.groom, bu = 0.28 + 0.25 * r() + 0.1 * c, z = this.zone[this.pl[i]], juv = a < 45;
  function t(A, v) { v += 0.25 * r(); if (v > bu) { bu = v; best = A; } }
  t(ACT.eat, 1.5 * hungry * hungry + (hungry > 0.8 ? 0.8 : 0)); t(ACT.drink, 1.4 * thirsty * thirsty + (thirsty > 0.8 ? 0.8 : 0));
  t(ACT.sleep, 1.6 * (this.slp[i] - this.wakeDrive) + 0.3 * this.wound[i] + 0.3 * this.fatg[i]);
  t(ACT.explore, 0.12 + 0.25 * this.bold[i] + (juv ? 0.15 : 0) - 0.35 * c - 0.3 * this.wound[i] - (a > 400 ? 0.1 : 0));
  t(ACT.social, 0.5 * this.vS[i] * (0.4 + 0.6 * this.soc[i]) + (juv ? 0.25 * this.vS[i] : 0) - 0.3 * c);
  if (fem) {
    if (this.lact[i] && this.npup[i]) t(ACT.nurse, 1.35 * this.matern(i) * this.pupNeed(i));
    else if (this.preg[i] && this.preg[i] - this.t < 4 * TPD && this.nestPl[i] < 0) t(ACT.nest, 0.9 * (0.4 + this.matern(i)));
  } else {
    var T = this.maleT(i, a);
    if (T > 0) {
      var q = i * this.Z, o = 0, oz = z, k, v; for (k = 0; k < this.nCell; k++) { v = this.own[q + k] - 0.5 * this.fear[q + k]; if (v > o) { o = v; oz = k; } } this.oz = oz;
      t(ACT.patrol, T * (0.15 + 0.7 * o + 0.35 * Math.max(-0.5, this.conf[i]) + 0.15 * this.agg[i]) - 0.4 * this.fatg[i] - 0.4 * this.wound[i]);
      if (this.estL.length && this.cool[i] < this.t) t(ACT.court, T * (0.35 + 0.8 * this.vM[i]) * (0.4 + 0.6 * this.soc[i]) - 0.3 * c);
    }
  }
  this.start1(i, best, a);
};
W.start1 = function (i, A, a) {
  var to, ok = true, j, k, z; this.act[i] = A; this.dur[i] = 0; if (this.pl[i] >= this.oFeed && A !== ACT.eat && A !== ACT.drink) this.pl[i] = this.base[this.pl[i]]; // 食べおわったら、場所をあける
  if (A === ACT.sleep) { to = this.pickBox(i, false); ok = to === this.pl[i] || this.go(i, to); if (ok) { this.act[i] = A; this.dur[i] = 5 + Math.floor(this.r() * 12); if (this.home[i] !== to) { if (++this.slept[i] > 4 || this.r() < 0.12) { if (to < this.nPatch && this.home[i] >= this.nPatch && a > 45) this.note(i, EV.floor); this.home[i] = to; this.slept[i] = 0; } } else this.slept[i] = 0; } }
  else if (A === ACT.eat || A === ACT.drink) { to = this.pickCell(i, A === ACT.drink); ok = this.go(i, to); if (ok) { if (this.cnt[to] >= (A === ACT.eat ? this.feedCap : this.drinkCap)) { this.bad(i, 0.03); this.pl[i] = this.base[to]; ok = false; } else { this.act[i] = A; this.dur[i] = 1 + Math.floor(this.r() * 2); } } }
  else if (A === ACT.groom) { this.dur[i] = 1 + Math.floor(this.r() * 3); }
  else if (A === ACT.explore) { k = 0; do { to = Math.floor(this.r() * this.nPl); } while (++k < 6 && this.r() < 0.8 * this.fearOf(i, this.zone[to])); if (this.exit && this.r() < 0.1) to = this.exitPl; ok = this.go(i, to); if (ok) { this.act[i] = A; this.dur[i] = 1; if (this.exit && to === this.exitPl) { this.tryLeave(i); if (!this.alive[i]) return; } if (this.isBox(to)) this.visitNest(i, to, a); } }
  else if (A === ACT.patrol) { // 自分の所を回って、においをつける
    z = this.oz; for (k = 0; k < 8; k++) { to = Math.floor(this.r() * this.nPatch); if (this.zone[to] === z) break; } ok = this.go(i, to); if (ok) { this.act[i] = A; this.dur[i] = 2; this.mark(i, to); } }
  else if (A === ACT.social) { j = this.near(i); if (j < 0) { this.act[i] = ACT.groom; this.dur[i] = 1; } else { ok = this.pl[j] === this.pl[i] || this.go(i, this.pl[j]); if (ok) { this.act[i] = A; this.dur[i] = 1; this.meet(i, j); } } if (this.dC[i] < 255 && A === ACT.social) this.dC[i]++; }
  else if (A === ACT.court) { this.court(i, a); }
  else if (A === ACT.nurse) { to = this.nestPl[i]; ok = this.pl[i] === to || this.go(i, to); if (ok) { this.act[i] = A; this.dur[i] = 3 + Math.floor(this.r() * 6 * this.matern(i)); } }
  else if (A === ACT.nest) { to = this.pickBox(i, true); if (this.isBox(to)) { ok = this.go(i, to); if (ok) { this.act[i] = A; this.dur[i] = 4; this.nestPl[i] = to; this.home[i] = to; } } }
  if (!ok && this.alive[i] && this.act[i] !== ACT.flee && this.act[i] !== ACT.fight) { this.act[i] = ACT.groom; this.dur[i] = 0; }
};
W.near = function (i) { // 会いに行く相手：同じ所にいるもの、または覚えているもの・家族・たまたま
  var p = this.pl[i], j, k; if (this.cnt[p] > 1) { for (k = 0; k < 3; k++) { j = this.items[this.start[p] + Math.floor(this.r() * this.cnt[p])]; if (j !== i && this.alive[j] && this.act[j] !== ACT.pup) return j; } }
  p = this.home[i]; if (p >= 0 && this.cnt[p] && this.r() < 0.6) { j = this.items[this.start[p] + Math.floor(this.r() * this.cnt[p])]; if (j !== i && this.alive[j] && this.act[j] !== ACT.pup) return j; }
  for (k = 0; k < 3; k++) { j = this.list[Math.floor(this.r() * this.n)]; if (j !== i && this.alive[j] && this.act[j] !== ACT.pup && this.dist(this.pl[i], this.pl[j]) < 1 && this.r() > this.fearOf(i, this.zone[this.pl[j]])) return j; } return -1;
};
W.mark = function (i, to) {
  var q = i * this.Z + this.zone[to], me = this.id[i]; if (this.dP[i] < 255) this.dP[i]++; this.own[q] += 0.012 * (1 - this.own[q]) * (0.5 + 0.5 * Math.max(-1, this.conf[i]));
  if (this.markO[to] === me) this.markS[to] = Math.min(1, this.markS[to] + 0.25); else if (this.markS[to] < 0.3) { this.markO[to] = me; this.markS[to] = 0.3; } else { this.markS[to] -= 0.2; } // 上書きの、においの取りあい
};

// ---- 恋。BALB/c は終わるまで約1時間、じゃまが入ると切れる
W.court = function (i, a) {
  var j = -1, k, c; for (k = 0; k < 3; k++) { c = this.estL[Math.floor(this.r() * this.estL.length)]; if (this.alive[c] && this.est[c] > 0 && this.part[c] < 0 && this.r() > 0.7 * this.fearOf(i, this.zone[this.pl[c]]) && this.r() > 0.25 * this.dist(this.pl[i], this.pl[c])) { j = c; break; } }
  if (this.dC[i] < 250) this.dC[i] += 3;
  if (j < 0) { this.act[i] = ACT.explore; this.dur[i] = 1; return; }
  if (this.pl[i] !== this.pl[j] && !this.go(i, this.pl[j])) return;
  this.act[i] = ACT.court; this.dur[i] = 1;
  var z = this.zone[this.pl[i]], yes = sig(-1.6 + 1.8 * this.soc[i] + 1.4 * this.soc[j] + 0.8 * this.own[i * this.Z + z] + 0.5 * this.conf[i] - 2 * this.cort[j]);
  if (this.r() < yes) { this.part[i] = j; this.part[j] = i; this.act[i] = this.act[j] = ACT.mate; this.dur[i] = this.dur[j] = 99; if (this.prog[j] < 0.01) this.prog[j] = 0; }
  else this.vM[i] += 0.03 * (-0.3 - this.vM[i]);
};
W.mating = function (i) { // オスの番で進める
  var j = this.part[i], p = this.pl[i], n = this.ac[p], o; if (j < 0 || !this.alive[j] || this.part[j] !== i || this.est[j] <= 0) { this.breakMate(i); this.dur[i] = 0; this.act[i] = ACT.groom; return; }
  this.pl[j] = p;
  if (n > 2) { o = this.items[this.start[p] + Math.floor(this.r() * this.cnt[p])]; if (o !== i && o !== j && this.alive[o] && this.act[o] !== ACT.sleep && this.act[o] !== ACT.pup) {
    if (!this.fem[o] && this.age(o) > 45 && this.r() < 0.5 && this.meet(o, i)) return;
    if (!this.knows(i, o) && this.r() < 1 - Math.exp(-this.p.jostle * n)) { this.d.inter++; this.stress(j, 0.05); this.vM[i] += 0.02 * (-0.3 - this.vM[i]); this.breakMate(i); this.dur[i] = 0; this.act[i] = ACT.groom; return; } } }
  if (++this.prog[j] < this.p.copulate) return;
  var a = this.age(j), al = this.allo[j]; this.prog[j] = 0; this.part[i] = this.part[j] = -1; this.dur[i] = this.dur[j] = 0; this.act[i] = this.act[j] = ACT.groom; this.est[j] = 0; this.lastMate[i] = this.t; this.cool[i] = this.t + TPD * 1.5; this.vM[i] += 0.3 * (1 - this.vM[i]); this.d.mates++; this.learn(i, j, 30); this.learn(j, i, 30); this.note(i, EV.mated, this.id[j]); this.note(j, EV.mated, this.id[i]);
  var ov = cl((this.meno[j] - a) / 150, 0, 1); if (this.r() < this.p.conceive * (1 - 0.8 * al) * Math.min(1, 2 * ov)) { this.preg[j] = this.t + Math.round((this.p.gest + (this.lact[j] ? this.p.delay : 0)) * TPD); this.fet[j] = Math.max(1, Math.round((this.p.litter + this.p.litterSd * this.norm()) * (0.5 + 0.5 * ov))); this.sire[j] = this.id[i]; this.d.concep++; } else this.ph[j] = -8;
};

// ---- 出産と子
W.birth = function (i) {
  var pl = this.nestPl[i], n = this.fet[i], k, j, q; this.preg[i] = 0; this.fet[i] = 0; if (!n) return;
  if (pl < 0 || !this.isBox(pl)) { pl = this.isBox(this.home[i]) ? this.home[i] : this.pickBox(i, true); }
  if (this.npup[i]) for (k = 0; k < this.n; k++) { q = this.list[k]; if (this.alive[q] && this.mom[q] === i && this.act[q] === ACT.pup) this.wean(q, this.age(q) < 17); }
  this.pl[i] = pl; this.nestPl[i] = this.home[i] = pl; this.act[i] = ACT.nurse; this.dur[i] = 8; this.lact[i] = 1; this.npup[i] = 0; this.parity[i]++; this.d.litters++; this.mexp[i] += 0.5;
  for (k = 0; k < n; k++) { if (this.r() < this.p.stillborn) { this.d.births++; this.d.pupDie++; continue; } j = this.add({ born: this.t, fem: this.r() < 0.5 ? 1 : 0, pl: pl, w: 1.3, mom: i, momId: this.id[i], dadId: this.sire[i], pup: true }); if (j < 0) break; this.d.births++; this.npup[i]++; }
  this.born0[i] = this.npup[i]; this.ph[i] = this.p.cycle - 0.6; this.note(i, EV.birth, n); if (!this.npup[i]) this.endLitter(i, true); if (this.ev) this.ev.push(['birth', i, pl]);
};
W.pupNeed = function (i) { return this.need && this.need[i] ? this.need[i] : 0.5; };
W.wean = function (j, early) {
  var m = this.mom[j]; this.act[j] = ACT.explore; this.dur[j] = 0; this.food[j] = 0.4; this.wat[j] = 0.8; this.fat[j] = 0.12 * this.w[j]; if (early) { this.d.early++; this.stress(j, 0.4); this.note(j, EV.early); } else this.note(j, EV.weaned); this.d.weaned++; this.home[j] = this.pl[j];
  this.soc[j] = 0.08 + 0.3 * this.care[j]; this.bio[j] = this.age(j); if (m >= 0 && this.alive[m] && this.id[m] === this.momId[j]) { this.kids[m]++; if (this.npup[m] > 0 && --this.npup[m] === 0) { this.note(m, EV.raised); this.endLitter(m, false); this.mexp[m] += 0.5; } } else this.mom[j] = -1;
};
W.pupTick = function (i) {
  var a = this.age(i), p = this.pl[i], m = this.mom[i], n = this.cnt[p], warm, k, o; if (m >= 0 && (!this.alive[m] || this.id[m] !== this.momId[i])) m = this.mom[i] = -1;
  // 乳：同じ巣箱で乳をやっている母（自分の母でなくてもよい）
  var ml = this.milk[p]; if (ml > 0) { this.e[i] = Math.min(1, this.e[i] + ml); this.care[i] += (2.5 * this.calm[p] - this.care[i]) * 0.0012; } else this.care[i] *= 0.99985; if (this.care[i] > 1) this.care[i] = 1;
  warm = this.wrm[p]; // おとなの体とくっつく兄弟の数
  var cold = a < 12 && !warm ? 1.6 / Math.sqrt(Math.max(1, n)) * (1 - a / 14) : 0; this.e[i] -= (1 / 330) * (1 + cold); this.w[i] += (0.42 / TPD) * (this.e[i] > 0.15 ? Math.min(1, 0.4 + this.e[i]) : 0);
  if (this.e[i] <= 0) { this.kill(i, cold > 0.5 ? 'cold' : 'starve'); return; }
  if (a < 5) { o = this.big[p]; if (this.r() < this.p.weak + this.p.trample * o / (1 + o / 12)) { this.kill(i, this.r() < 0.5 ? 'weak' : 'killed'); return; } } // 生まれてすぐの弱さと、年上の子に乳をとられる・ふまれるぶん（2〜7ポイント：Morello 2020）
  if (a > 16 && this.r() < 0.004) { this.e[i] = Math.min(1, this.e[i] + 0.25); } // かたいものを食べはじめる
  if (a >= 21 && this.w[i] > 7.5 && this.r() < 0.01) this.wean(i, false);
};
W.visitNest = function (i, p, a) { // 知らない巣に入ったとき
  if (!this.pupsIn[p] || this.home[i] === p || a < 35) return; var k, j, m = this.def[p] - 1, guard = m >= 0 && this.alive[m] && this.pl[m] === p, since = (this.t - this.lastMate[i]) / TPD, q;
  q = this.fem[i] ? this.p.infantF * (1 + 6 * this.cort[i]) : this.p.infantM * this.maleT(i, a) * (since > 12 && since < 50 ? 0.1 : 1) * 1; if (guard) q *= 0.25; if (this.r() > q) return;
  for (k = 0; k < this.cnt[p]; k++) { j = this.items[this.start[p] + k]; if (this.alive[j] && this.act[j] === ACT.pup && this.age(j) < 12 && this.r() < 0.6) this.kill(j, 'killed'); }
};
W.motherTick = function (i, a) { // 巣が荒れたとき：移すか、わが子にもあたるか
  var k, j, c = this.cort[i], pl = this.nestPl[i], mt, to; if (this.nz[i] && c > 0.35 && this.r() < 0.06 * c) {
    this.nz[i] = 0; to = this.pickBox(i, true); if (this.isBox(to) && to !== pl) { mt = this.matern(i); this.note(i, EV.moved); for (k = 0; k < this.n; k++) { j = this.list[k]; if (this.alive[j] && this.mom[j] === i && this.act[j] === ACT.pup) { if (this.r() < 0.55 + 0.45 * mt) this.pl[j] = to; else { this.note(j, EV.abandoned); } } } this.nestPl[i] = this.home[i] = this.pl[i] = to; return; } }
  if (c > 0.45 && this.pl[i] === pl && this.cnt[pl] > 1 && this.r() < 0.05 * (c - 0.45)) { j = this.items[this.start[pl] + Math.floor(this.r() * this.cnt[pl])]; if (this.alive[j] && this.mom[j] === i && this.act[j] === ACT.pup) { this.wound[j] += 0.15; this.scar[j] += 0.15; if (this.age(j) >= 13) this.wean(j, this.age(j) < 19); else if (this.r() < 0.25) this.kill(j, 'killed'); } }
};

// ---- 1こま（6分）
W.tick = function () {
  var t = ++this.t, n = this.n, L = this.list, i, k, p, a, S = this.start, m = 0, hour = (t % TPD) / 10, need = this.need || (this.need = new Float32Array(this.cap)), P0 = this.p;
  if (!this.milk) { this.milk = new Float32Array(this.nPl); this.calm = new Float32Array(this.nPl); this.wrm = new Uint8Array(this.nPl); this.big = new Uint16Array(this.nPl); this.pupsIn = new Uint16Array(this.nPl); this.areaScale = (this.side / this.g) * (this.side / this.g) / 0.0459; }
  this.night = hour >= 18 || hour < 6; this.wakeDrive = this.night ? 0.72 : 0.22;
  for (k = 0; k < n; k++) if (this.alive[L[k]]) L[m++] = L[k]; else { this.free.unshift(L[k]); } this.n = n = m;
  this.cnt.fill(0); this.ac.fill(0); this.def.fill(0); this.milk.fill(0); this.calm.fill(0); this.wrm.fill(0); this.big.fill(0); this.pupsIn.fill(0); this.estL.length = 0;
  var A = this.act, pl = this.pl; for (k = 0; k < n; k++) { i = L[k]; p = pl[i]; this.cnt[p]++; if (A[i] === ACT.pup) this.pupsIn[p]++; else { if (A[i] !== ACT.sleep) this.ac[p]++; this.wrm[p] = 1; } if (this.est[i] > 0) this.estL.push(i); }
  for (k = 0, p = 0; p < this.nPl; p++) { S[p] = k; k += this.cnt[p]; this.cnt[p] = 0; } S[p] = k;
  for (k = 0; k < n; k++) { i = L[k]; p = pl[i]; this.items[S[p] + this.cnt[p]++] = i;
    if (this.lact[i]) { if (this.nestPl[i] === p) this.def[p] = i + 1; if (A[i] === ACT.nurse) { this.milk[p] += 0.13; this.calm[p] = Math.max(this.calm[p], this.matern(i)); } }
    if (this.pupsIn[p] && !this.lact[i]) { if (A[i] !== ACT.pup) this.big[p] += this.fem[i] || t - this.born[i] < 45 * TPD ? 2 : 0; else if (t - this.born[i] > 11 * TPD) this.big[p] += 2; } } // 赤ちゃんがふまれる・乳をとられるおそれ：年上の子とほかのメスで大きい
  for (p = this.oBox; p < this.oFeed; p++) if (this.milk[p] > 0 && this.pupsIn[p]) this.milk[p] = Math.min(0.022, this.milk[p] / this.pupsIn[p]);
  if (t % 5 === 0) { for (k = 0; k < n; k++) { i = L[k]; if (this.lact[i]) need[i] = 0; } for (k = 0; k < n; k++) { i = L[k]; if (A[i] === ACT.pup && this.mom[i] >= 0) { a = this.age(i); need[this.mom[i]] += (1.25 - this.e[i]) * (a < 12 ? 1.1 : 0.8) / Math.max(3, this.npup[this.mom[i]]); } } }
  var off = Math.floor(this.r() * n), eat = P0.food / TPD, wat = P0.water / TPD;
  for (k = 0; k < n; k++) {
    i = L[(k + off) % n]; if (!this.alive[i]) continue; if (A[i] === ACT.pup) { this.pupTick(i); continue; }
    a = (t - this.born[i]) / TPD; var f = A[i];
    // 体
    var use = eat * (this.w[i] / 24) * (f === ACT.sleep ? 0.8 : 1.25) * (a < 50 ? 1.35 : 1) + (this.lact[i] ? this.npup[i] * 0.005 : 0); this.food[i] -= use; if (this.food[i] < 0) { this.fat[i] += this.food[i] * 0.4; this.food[i] = 0; this.stress(i, 0.002); if (this.fat[i] < 0) { this.kill(i, 'starve'); continue; } } else if (this.fat[i] < 0.11 * this.w[i]) this.fat[i] += use * 0.08;
    this.wat[i] -= wat * (this.lact[i] ? 2 : 1); if (this.wat[i] < 0) { this.wat[i] = 0; this.fat[i] -= 0.008; if (this.fat[i] < 0) { this.kill(i, 'starve'); continue; } } this.cort[i] = 0.05 + (this.cort[i] - 0.05) * P0.cortDecay; if (this.est[i] > 0) this.est[i]--;
    if (f === ACT.sleep) { this.slp[i] = Math.max(0, this.slp[i] - 0.0125); this.fatg[i] *= 0.92; if (this.cnt[pl[i]] > 1 && this.ac[pl[i]] && this.r() < 0.008 * Math.min(12, this.ac[pl[i]])) this.dur[i] = 0; } else { this.slp[i] = Math.min(1.4, this.slp[i] + 0.0125); this.fatg[i] *= 0.96; }
    if (this.lact[i] && this.npup[i]) this.motherTick(i, a);
    if (this.preg[i] && t >= this.preg[i]) { this.birth(i); continue; }
    if (f === ACT.mate) { if (!this.fem[i]) this.mating(i); else if (this.part[i] < 0) { A[i] = ACT.groom; this.dur[i] = 0; } continue; }
    if (f === ACT.eat) { this.food[i] = Math.min(P0.stomach, this.food[i] + P0.eatRate); var q = i * this.nCell + this.zone[pl[i]]; this.hab[q] += 0.02 * ((this.ac[pl[i]] > 1 ? 0.4 + 0.8 * this.vS[i] : 0.4) - this.hab[q]); }
    else if (f === ACT.drink) this.wat[i] = Math.min(2, this.wat[i] + P0.drinkRate);
    else if (f === ACT.patrol && this.dur[i] > 0) { var pz = this.zone[pl[i]], pk, pt; for (pk = 0; pk < 6; pk++) { pt = Math.floor(this.r() * this.nPatch); if (this.zone[pt] === pz) break; } if (this.go(i, pt) && A[i] === f) this.mark(i, pt); if (A[i] !== f) continue; }
    else if (f === ACT.groom) { if (this.dG[i] < 255) this.dG[i]++; this.cort[i] *= 0.98; }
    if (this.dur[i] > 0) {
      this.dur[i]--;
      if (f !== ACT.sleep && this.ac[pl[i]] > 1 && this.r() < 0.6) { var j = this.items[S[pl[i]] + Math.floor(this.r() * this.cnt[pl[i]])]; if (j !== i && this.meet(i, j) && this.alive[i] && A[i] === f) this.dur[i] = 0; }
      continue;
    }
    this.choose(i, a);
  }
  if (t % 10 === 0) this.odour(); if (t % TPD === 0) this.daily();
};
W.odour = function () { // においは床に残り、ゆっくり消える
  var k, i, z, a; for (k = 0; k < this.nPatch; k++) this.markS[k] *= 0.985; for (z = 0; z < this.Z; z++) { this.uF[z] *= 0.98; this.uM[z] *= 0.98; }
  for (k = 0; k < this.n; k++) { i = this.list[k]; a = this.age(i); if (a < 35) continue; z = this.zone[this.pl[i]]; if (this.fem[i]) this.uF[z] += 0.02; else this.uM[z] += 0.02 * (0.3 + 0.7 * Math.max(0, this.conf[i])); }
};
W.daily = function () {
  var day = this.t / TPD, k, i, z, q, a, P0 = this.p, Z = this.Z, zA = this.side * this.side / this.Z, x, o; if (this.clean && day % this.clean === 0) { this.markS.fill(0); for (z = 0; z < Z; z++) { this.uF[z] *= 0.1; this.uM[z] *= 0.1; } }
  for (k = 0; k < this.n; k++) {
    i = this.list[k]; if (!this.alive[i] || this.act[i] === ACT.pup) continue; a = this.age(i); q = i * Z;
    // 育つ・老いる・傷
    x = this.fem[i] ? P0.adultF : P0.adultM; this.w[i] += (x * (0.9 + 0.2 * this.bold[i]) - this.w[i]) * 0.045 * (this.food[i] > 0 ? 1 : 0.2); this.bio[i] += 1 + 0.35 * (this.allo[i] - 0.05); this.allo[i] += (this.cortDay(i) - this.allo[i]) / P0.alloTau; var w0 = this.wound[i]; this.wound[i] *= 0.88;
    var B = P0.gomp, md = this.fem[i] ? P0.medF : P0.medM, h = 0.6931 * B / (Math.exp(B * md) - 1) * Math.exp(B * this.bio[i]); if (this.r() < h) { this.kill(i, 'old'); continue; } if (this.r() < 0.006 * w0 * w0 * w0) { this.kill(i, 'wound'); continue; }
    // 子どもから若者のあいだに、人づきあい（ネズミづきあい）を覚える。じゃまばかりだと身につかない
    if (a < 45) { var g = this.cc[i], bq = g / (g + 2 * this.bc[i] + 1); this.soc[i] += 0.075 * (g / (g + 12)) * (bq - 0.0) * (1 - this.soc[i]) - 0.02 * (1 - bq) * this.soc[i]; } else { this.soc[i] += 0.002 * (this.cc[i] > 5 ? 0.6 - this.soc[i] : -this.soc[i]) * (this.soc[i] < 0.6 || this.cc[i] <= 5 ? 1 : 0); } this.soc[i] = cl(this.soc[i], 0, 1);
    this.cc[i] = this.bc[i] = 0; this.conf[i] *= 0.985; this.vF[i] *= 0.98; var had = this.top(i); for (z = 0; z < Z; z++) { this.fear[q + z] *= 0.94; this.own[q + z] *= 0.95; } o = this.top(i); if (had < 0.35 && o >= 0.35 * 0.95 && !this.terr(i)) { this.setTerr(i, 1); this.note(i, EV.terr); } else if (o < 0.15 && this.terr(i)) { this.setTerr(i, 0); this.note(i, EV.terrLost); }
    this.xF[i] += (this.dF[i] - this.xF[i]) * 0.1; this.xC[i] += (this.dC[i] - this.xC[i]) * 0.1; this.xG[i] += (this.dG[i] - this.xG[i]) * 0.1; this.xP[i] += (this.dP[i] - this.xP[i]) * 0.1; this.dF[i] = this.dC[i] = this.dG[i] = this.dP[i] = 0;
    if (!this.fem[i]) continue;
    // メスの体のめぐり。においで早くも遅くもなる
    z = this.zone[this.pl[i]]; var fd = this.uF[z] / zA, md2 = this.uM[z] / zA, sup = P0.urineS * fd / (fd + P0.urineF) * (1 - 0.6 * md2 / (md2 + 20)), pub = P0.puberF - 5 * md2 / (md2 + 5) + 14 * sup;
    if (a > this.meno[i]) { if (this.meno[i] > 0 && !(this.parity[i] & 1024)) { this.parity[i] |= 1024; this.note(i, EV.meno); } continue; }
    if (this.preg[i]) { if (this.r() < 0.05 * Math.max(0, this.allo[i] - 0.15)) { this.fet[i]--; this.d.resorb++; if (!this.fet[i] || this.fet[i] > 200) { this.fet[i] = 0; this.preg[i] = 0; this.note(i, EV.resorb); } } continue; }
    if (a < pub) continue; var pp = this.lact[i] && this.ph[i] > P0.cycle - 1; if (this.lact[i] && !pp) { this.ph[i] = 1; continue; } // 乳をやる間は休む（産後すぐの1回のほか）
    this.ph[i] += (1 - sup) * (1 - 0.7 * this.allo[i]); if (this.ph[i] >= P0.cycle) { this.ph[i] = 0; this.est[i] = Math.round(P0.estrus * (0.8 + 0.4 * this.r())); this.d.est++; this.prog[i] = 0; } // 真夜中すぎから6〜8時間だけ
  }
  this.count(); var D = this.d, key; for (key in D) this.tot[key] += D[key]; this.hist.push([day, this.N, D.births, D.weaned, D.die, D.fights, D.mates, D.pupDie]); this.last = D; this.d = this.zero(); if (this.onDay) this.onDay(this);
};
W.cortDay = function (i) { return this.cort[i]; };
W.top = function (i) { var o = 0, z, q = i * this.Z; for (z = 0; z < this.nCell; z++) if (this.own[q + z] > o) o = this.own[q + z]; return o; };
W.terr = function (i) { return this.parity[i] & 2048; }; W.setTerr = function (i, v) { this.parity[i] = v ? this.parity[i] | 2048 : this.parity[i] & ~2048; };
W.run = function (d) { while (this.t < d * TPD && this.n) this.tick(); return this; };

// ---- 見わけ：くらしぶりを、あとから見て名づける（計算には使わない）
// 0子 1なわばりのオス 2ふつう 3床に集まる負けたオス 4だれとも関わらない（美しいもの） 5子育て中 6老いた
W.kind = function (i) {
  if (this.act[i] === ACT.pup || this.age(i) < 45) return 0; var a = this.age(i); if (this.lact[i]) return 5; if (a > this.meno[i] && this.fem[i] || a > 600) return 6; if (!this.fem[i] && this.top(i) > 0.35) return 1;
  if (!this.fem[i] && this.home[i] < this.nPatch && this.scar[i] > 0.5) return 3; if (a > 70 && this.scar[i] < 0.5 && this.xF[i] < 0.6 && this.xC[i] < 6 && !this.preg[i] && this.t - this.lastMate[i] > 60 * TPD) return 4; return 2;
};
W.stats = function () {
  var o = { n: this.N, pups: 0, f: 0, m: 0, k: [0, 0, 0, 0, 0, 0, 0], soc: 0, allo: 0, preg: 0, ad: 0, fert: 0, age: 0, floor: 0, vS: 0, conf: 0, care: 0, scar: 0, young: 1e9 }, k, i, a;
  for (k = 0; k < this.n; k++) { i = this.list[k]; if (!this.alive[i]) continue; if (this.act[i] === ACT.pup) { o.pups++; o.k[0]++; continue; } a = this.age(i); o.k[this.kind(i)]++; if (this.fem[i]) o.f++; else o.m++; o.age += a; o.soc += this.soc[i]; o.allo += this.allo[i]; o.vS += this.vS[i]; o.care += this.care[i]; o.scar += this.scar[i]; if (a < o.young) o.young = a; if (this.home[i] < this.nPatch) o.floor++; if (a > 60) { o.ad++; if (this.fem[i] && a < this.meno[i]) { o.fert++; if (this.preg[i]) o.preg++; } } }
  var q = Math.max(1, o.f + o.m); o.age /= q; o.soc /= q; o.allo /= q; o.vS /= q; o.care /= q; o.scar /= q; return o;
};

// ---- 途中の部屋をしまう・もどす（ページで好きな日から始めるため。小数は細かい所を丸める）
function b64(u8) { var s = '', i; for (i = 0; i < u8.length; i += 8192) s += String.fromCharCode.apply(null, u8.subarray(i, i + 8192)); return btoa(s); }
function un64(t) { var s = atob(t), u = new Uint8Array(s.length), i; for (i = 0; i < s.length; i++) u[i] = s.charCodeAt(i); return u; }
W.save = function () {
  var ids = [], at = {}, k, i, o = { v: 1, t: this.t, s: this.s, nid: this.nid, N: this.N, gone: this.gone, tot: this.tot, hist: this.hist, a: {}, w: {}, log: [] }, key, v, m, q, lo, hi, out;
  for (k = 0; k < this.n; k++) if (this.alive[i = this.list[k]]) { at[i] = ids.length; ids.push(i); }
  for (key in this) { v = this[key]; if (!ArrayBuffer.isView(v) || v.length % this.cap || key === 'list' || key === 'items' || key === 'need') continue; m = v.length / this.cap;
    out = new v.constructor(ids.length * m); for (k = 0; k < ids.length; k++) for (q = 0; q < m; q++) out[k * m + q] = v[ids[k] * m + q];
    if (key === 'mom' || key === 'part') for (k = 0; k < out.length; k++) out[k] = out[k] >= 0 && at[out[k]] !== undefined ? at[out[k]] : -1;
    if (v instanceof Float32Array) { lo = Infinity; hi = -Infinity; for (k = 0; k < out.length; k++) { if (out[k] < lo) lo = out[k]; if (out[k] > hi) hi = out[k]; } var big = m === 1, top = big ? 65535 : 255, u = big ? new Uint16Array(out.length) : new Uint8Array(out.length); for (k = 0; k < out.length; k++) u[k] = Math.round((out[k] - lo) / (hi - lo || 1) * top); o.a[key] = [m, lo, hi, b64(new Uint8Array(u.buffer))]; }
    else o.a[key] = [m, b64(new Uint8Array(out.buffer))]; }
  ['markO', 'markS', 'uF', 'uM'].forEach(function (x) { o.w[x] = Array.from(this[x]).map(function (y) { return +y.toFixed(3); }); }, this);
  o.log = ids.map(function (j) { return this.log[j]; }, this); return o;
};
function load(o, opt) {
  var w = new World(opt), n = o.log.length, key, x, m, k, q, u, V; w.t = o.t; w.s = o.s; w.nid = o.nid; w.N = o.N; w.gone = o.gone; w.tot = Object.assign({}, o.tot); w.hist = o.hist.slice();
  for (key in o.a) { x = o.a[key]; m = x[0]; V = w[key]; if (V instanceof Float32Array) { u = un64(x[3]); if (m === 1) u = new Uint16Array(u.buffer); q = m === 1 ? 65535 : 255; for (k = 0; k < u.length; k++) V[k] = x[1] + (x[2] - x[1]) * u[k] / q; } else V.set(new V.constructor(un64(x[1]).buffer)); }
  for (key in o.w) w[key].set(o.w[key]); w.free = []; for (k = w.cap - 1; k >= n; k--) w.free.push(k); for (k = 0; k < n; k++) { w.list[k] = k; w.log[k] = o.log[k].slice(); } w.n = n; return w;
}

var api = { World: World, P: P, SRC: SRC, ACT: ACT, EV: EV, TPD: TPD, load: load };
if (typeof module !== 'undefined') module.exports = api; else root.U25L = api;
})(typeof self !== 'undefined' ? self : this);
