/* 画面のうしろで life.js を動かす。1こま＝6分 */
importScripts('life.js?v=2');
var w = null, sel = 0, per = 1000, on = true, last = 0, acc = 0, view = '', force = true, gen = 0;
var A = U25L.ACT;
function find(id) { for (var k = 0; k < w.n; k++) { var i = w.list[k]; if (w.id[i] === id && w.alive[i]) return i; } return -1; }
function start(o) { w = o ? U25L.load(o) : new U25L.World({ seed: 7 }).enter(4); w.keepDead = 3000; w.exit = 0; w.ev = []; if (!o) for (var i = 0; i < 6; i++) w.tick(); gen++; force = true; }
function person(id) { // 名前のかわりの番号と、生きているか
  if (!id) return null; var i = find(id); return i < 0 ? { id: id, on: 0 } : { id: id, on: 1, fem: w.fem[i], pup: w.act[i] === A.pup ? 1 : 0 };
}
function detail() {
  var i = find(sel), k, d, o; if (i < 0) { for (k = w.dead.length - 1; k >= 0; k--) if (w.dead[k].id === sel) { d = w.dead[k]; return { id: sel, dead: 1, fem: d.fem, age: d.age, day: d.day, why: d.why, log: d.log, kids: d.kids }; } return { id: sel, dead: 1, lost: 1 }; }
  var Z = w.Z, f = [], best = 0, worst = 0, b = i * 16, bv = 5, wv = -5, kin = [], j, a = w.age(i);
  for (k = 0; k < Z; k++) f.push([+w.own[i * Z + k].toFixed(2), +w.fear[i * Z + k].toFixed(2)]);
  for (k = 0; k < 16; k++) { if (w.mId[b + k] && w.mV[b + k] > bv && find(w.mId[b + k]) >= 0) { bv = w.mV[b + k]; best = w.mId[b + k]; } if (w.mId[b + k] && w.mV[b + k] < wv && find(w.mId[b + k]) >= 0) { wv = w.mV[b + k]; worst = w.mId[b + k]; } }
  for (k = 0; k < w.n && kin.length < 9; k++) { j = w.list[k]; if (w.alive[j] && w.momId[j] === sel) kin.push(person(w.id[j])); }
  o = { id: sel, fem: w.fem[i], age: a, pup: w.act[i] === A.pup ? 1 : 0, act: w.act[i], kind: w.kind(i), w: w.w[i], food: w.food[i] / w.p.stomach, wat: w.wat[i] / 2, slp: w.slp[i], cort: w.cort[i], conf: w.conf[i], soc: w.soc[i], care: w.matern(i), wound: w.wound[i], scar: w.scar[i], bold: w.bold[i], agg: w.agg[i], milk: w.e[i],
    preg: w.preg[i] ? (w.preg[i] - w.t) / 240 : 0, est: w.est[i] > 0 ? 1 : 0, lact: w.lact[i], npup: w.npup[i], kids: w.kids[i], mom: person(w.momId[i]), dad: person(w.dadId[i]), kin: kin, best: person(best), worst: person(worst), map: f, log: w.log[i], old: a > w.meno[i] ? 1 : 0, mate: w.part[i] >= 0 ? w.id[w.part[i]] : 0, warm: w.wrm ? w.wrm[w.pl[i]] : 1 };
  return o;
}
function post() {
  var n = 0, k, i, m = w.n, id = new Int32Array(m), pl = new Int16Array(m), ac = new Uint8Array(m), kd = new Uint8Array(m), fl = new Uint8Array(m), sz = new Uint8Array(m), c = [0, 0, 0, 0, 0, 0, 0];
  for (k = 0; k < m; k++) { i = w.list[k]; if (!w.alive[i]) continue; id[n] = w.id[i]; pl[n] = w.pl[i]; ac[n] = w.act[i]; kd[n] = w.kind(i); c[kd[n]]++; fl[n] = (w.fem[i] ? 1 : 0) | (w.wound[i] > 0.12 || w.scar[i] > 4 ? 2 : 0) | (w.age(i) > 560 ? 4 : 0); sz[n] = Math.min(255, w.w[i] * 8); n++; }
  var msg = { gen: gen, t: w.t, N: w.N, n: n, id: id, pl: pl, ac: ac, kd: kd, fl: fl, sz: sz, c: c, gone: w.gone, ev: w.ev.slice(0, 60), h: w.hist.length, night: w.night, sel: sel ? detail() : null };
  if (view === 'scent') { msg.mo = w.markO.slice(); msg.ms = w.markS.slice(); }
  msg.ev = msg.ev.map(function (e) { return e[0] === 'fight' ? ['fight', w.id[e[1]], w.id[e[2]], e[3]] : [e[0], w.id[e[1]], e[2], e[3] || 0]; }); w.ev = [];
  msg.last = w.hist.length ? w.hist[w.hist.length - 1] : null; postMessage(msg, [id.buffer, pl.buffer, ac.buffer, kd.buffer, fl.buffer, sz.buffer]);
}
function loop() {
  var now = Date.now(), dt = Math.min(1200, now - last), k = 0, t0 = now; last = now;
  if (w && on && w.n) { acc += dt / per; if (acc > 500) acc = 500; while (acc >= 1 && w.n) { acc--; w.tick(); k++; if (Date.now() - t0 > 60) { acc = Math.min(acc, 1); break; } } }
  if (w && (k || force)) { force = false; post(); }
  setTimeout(loop, per >= 200 ? 40 : 66);
}
onmessage = function (e) {
  var m = e.data, i, k;
  if (m.c === 'start') { start(m.o); acc = 0; sel = m.sel || 0; if (sel && find(sel) < 0) sel = 0; if (!sel) { for (k = 0; k < w.n; k++) { i = w.list[k]; if (w.fem[i] && w.lact[i]) { sel = w.id[i]; break; } } if (!sel) sel = w.id[w.list[Math.min(1, w.n - 1)]]; } }
  else if (m.c === 'speed') { per = m.per; acc = 0; on = m.on; last = Date.now(); }
  else if (m.c === 'sel') sel = m.id;
  else if (m.c === 'view') view = m.v;
  else if (m.c === 'exit') w.exit = m.v ? 1 : 0;
  else if (m.c === 'young') w.enter(4);
  else if (m.c === 'blank') for (k = 0; k < w.n; k++) { i = w.list[k]; w.soc[i] = 0.05; w.care[i] = 0; w.mexp[i] = 0; w.vS[i] = 0; }
  force = true;
};
last = Date.now(); loop();
