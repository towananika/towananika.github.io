(function () {
'use strict';
var $ = function (i) { return document.getElementById(i); }, L = U25L, A = L.ACT, E = L.EV, RUNS = window.U25RUNS || { snaps: [], room: [], sweep: [] }, G = new L.World({ cap: 4 });
var worker = new Worker('worker.js?v=2'), calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
var REC = [[0, 8], [104, 20], [315, 620], [560, 2200], [736, 2056], [956, 1650], [1210, 690], [1444, 122], [1588, 27]];
var SPD = [['とまる', '', 0], ['1秒で', '6分', 1000], ['1秒で', '2時間', 50], ['1秒で', '1日', 1000 / 240], ['最速', '', 0.5]];
var KIND = [['子ども', '乳をのんでいる子と、45日より若い子'], ['なわばりのオス', '床の一角ににおいをつけ、ほかのオスを追いはらう'], ['ふつうのおとな', '食べて、ねて、なかまとくらす'], ['床で寝る負けたオス', 'けがが多く、巣箱に入らない'], ['だれとも関わらない', '戦わず、恋もせず、傷もない。実験をした人が「美しいもの」とよんだくらし方'], ['子育て中の母', '巣箱で乳をやっている'], ['老いたネズミ', '子を産めない年のメスと、600日をこえたオス']];
var st = { spd: 1, start: 0, sel: 0, close: true, kind: -1, mind: false, scent: false, exit: false }, F = null, M = new Map(), hist = [[0, 8]], gen = 0, D = null, sparks = [];
function fmt(n) { return Math.round(n).toLocaleString('ja-JP'); }
function hash(n) { n = Math.imul(n ^ n >>> 16, 0x45d9f3b); n = Math.imul(n ^ n >>> 15, 0x2c1b3c6d); return (n ^ n >>> 16) >>> 0; }

// ---- 部屋の形。床のまわりに、4つの壁を外へたおして開く
var OUT = 0.4, nP = G.nPatch, oF = G.oFeed, oD = G.oDrink, BW = 1 / 16, LV = 0.077;
function wall(f, d) { var w = Math.min(3, Math.floor(f * 4)), u = f * 4 - w; return w === 0 ? [u, -d, w] : w === 1 ? [1 + d, u, w] : w === 2 ? [1 - u, 1 + d, w] : [-d, 1 - u, w]; }
function centre(p) {
  if (p < nP) return [(p % G.g + 0.5) / G.g, (Math.floor(p / G.g) + 0.5) / G.g, -1];
  if (p < oF) { var b = p - nP; return wall((Math.floor(b / 4) + 0.5) / 64, 0.076 + (b % 4 + 0.5) * LV); }
  return p < oD ? wall((p - oF + 0.82) / 16, 0.036) : wall((p - oD + 0.3) / 16, 0.036);
}
var CEN = []; for (var q0 = 0; q0 < G.nPl; q0++) CEN.push(centre(q0));
function spot(p, id, act, t) { // その場所の中での、立ち位置（場所は計算、細かい位置は絵のため）
  var c = CEN[p], h = hash(id + (act === A.sleep || act === A.pup ? 0 : t * 7919)), a = (h % 997) / 997 - 0.5, b = ((h >>> 11) % 997) / 997 - 0.5;
  if (p < nP) { var r = act === A.sleep ? 0.045 : 0.08; return [Math.max(0.012, Math.min(0.988, c[0] + a * r)), Math.max(0.012, Math.min(0.988, c[1] + b * r))]; }
  var al = p < oF ? (act === A.pup ? 0.026 : 0.042) : 0.04, ou = p < oF ? (act === A.pup ? 0.03 : 0.052) : 0.03; return c[2] % 2 ? [c[0] + b * ou, c[1] + a * al] : [c[0] + a * al, c[1] + b * ou];
}
function foot(p) { if (p < nP) return null; var c = CEN[p]; return c[2] === 0 ? [c[0], 0.012] : c[2] === 1 ? [0.988, c[1]] : c[2] === 2 ? [c[0], 0.988] : [0.012, c[1]]; }

// ---- ネズミの絵（BALB/c：白い毛、赤い目、ももいろの耳としっぽ）
var SP = {}, SS = 96;
function sprite(kind, pose) {
  var key = kind + pose; if (SP[key]) return SP[key]; var c = document.createElement('canvas'); c.width = c.height = SS; var g = c.getContext('2d'), fur = kind === 'old' ? '#ece3cf' : '#fdfdfb', edge = kind === 'old' ? '#a4967a' : '#8d989e', pink = '#e79aa9', s = pose % 2 ? 1 : -1; g.translate(SS / 2, SS / 2); g.lineCap = 'round'; g.lineJoin = 'round';
  if (kind === 'pup') { g.fillStyle = '#f0a9b2'; g.strokeStyle = '#b86a7a'; g.lineWidth = 2; g.beginPath(); g.ellipse(0, 0, 17, 10, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.arc(13, 0, 7.5, 0, 7); g.fill(); g.fillStyle = '#7d3e4c'; g.beginPath(); g.arc(15, -3, 1.3, 0, 7); g.arc(15, 3, 1.3, 0, 7); g.fill(); return SP[key] = c; }
  if (pose === 4) { // まるくなってねる
    g.strokeStyle = pink; g.lineWidth = 3.4; g.beginPath(); g.arc(0, 0, 19, 0.5, 3.4); g.stroke(); g.fillStyle = fur; g.strokeStyle = edge; g.lineWidth = 2; g.beginPath(); g.ellipse(0, 0, 18, 15.5, 0, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(9, 7, 9, 7, 0.9, 0, 7); g.fill(); g.stroke(); g.fillStyle = pink; g.beginPath(); g.arc(6, 1, 4, 0, 7); g.fill();
    if (kind === 'hurt') { g.strokeStyle = '#a82742'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-10, -6); g.lineTo(-4, -9); g.moveTo(-12, 1); g.lineTo(-6, -1); g.stroke(); } return SP[key] = c; }
  g.strokeStyle = pink; g.lineWidth = 3; g.beginPath(); g.moveTo(-20, 0); g.bezierCurveTo(-29, 7 * s, -35, -8 * s, -45, 3 * s); g.stroke();
  g.fillStyle = pink; [[-11, -11, s], [-11, 11, -s], [10, -9, -s], [10, 9, s]].forEach(function (f) { g.beginPath(); g.ellipse(f[0] + f[2] * 3, f[1], 4.6, 2.6, 0, 0, 7); g.fill(); });
  g.fillStyle = fur; g.strokeStyle = edge; g.lineWidth = 2; g.beginPath(); g.moveTo(-21, 0); g.bezierCurveTo(-21, -15, -3, -14, 9, -9); g.bezierCurveTo(18, -7, 25, -3, 28, 0); g.bezierCurveTo(25, 3, 18, 7, 9, 9); g.bezierCurveTo(-3, 14, -21, 15, -21, 0); g.fill(); g.stroke();
  g.fillStyle = pink; g.strokeStyle = '#b86a7a'; g.lineWidth = 1.4; g.beginPath(); g.ellipse(10, -8.5, 5.2, 4.6, -0.5, 0, 7); g.fill(); g.stroke(); g.beginPath(); g.ellipse(10, 8.5, 5.2, 4.6, 0.5, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#c22f45'; g.beginPath(); g.arc(19, -4, 1.7, 0, 7); g.arc(19, 4, 1.7, 0, 7); g.fill(); g.fillStyle = '#e79aa9'; g.beginPath(); g.arc(27.5, 0, 1.8, 0, 7); g.fill();
  if (kind === 'hurt') { g.strokeStyle = '#a82742'; g.lineWidth = 2.4; g.beginPath(); g.moveTo(-15, -6); g.lineTo(-8, -9); g.moveTo(-16, 3); g.lineTo(-9, 1); g.moveTo(-7, 6); g.lineTo(-2, 4); g.stroke(); }
  return SP[key] = c;
}
function mini(kind, pose, px) { var key = 'm' + px + kind + pose; if (SP[key]) return SP[key]; var c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = px; g.imageSmoothingQuality = 'high'; g.drawImage(sprite(kind, pose), 0, 0, px, px); return SP[key] = c; } // 小さく描く時の絵（毎回ちぢめない）
var bed = (function () { var c = document.createElement('canvas'); c.width = c.height = 700; var g = c.getContext('2d'), i, h; g.fillStyle = '#cdb78f'; g.fillRect(0, 0, 700, 700); for (i = 0; i < 9000; i++) { h = hash(i + 1); g.fillStyle = ['#dac8a4', '#bfa77c', '#d4bf97', '#b59b6e'][h % 4]; g.save(); g.translate((h >>> 4) % 700, (h >>> 14) % 700); g.rotate(h % 7); g.fillRect(-3, -1.1, 4 + h % 4, 2.2); g.restore(); } return c; })();

// ---- 画面
var pen = $('pen'), g = pen.getContext('2d'), W = 0, dpr = 1, cam = { x: 0.5, y: 0.5, k: 1 }, camT = null;
function size() { dpr = Math.min(2, devicePixelRatio || 1); W = pen.clientWidth; pen.width = pen.height = Math.round(W * dpr); chart(); }
function K() { return W / (1 + 2 * OUT); }
function frame(m) {
  if (m.gen !== gen) { gen = m.gen; M.clear(); sparks = []; $('load').hidden = true; cam.snap = true; }
  F = m; var now = performance.now(), per = SPD[st.spd][2] || 1000, slow = per >= 200, k, id, o, p, ac, s, a, b;
  for (k = 0; k < m.n; k++) { id = m.id[k]; p = m.pl[k]; ac = m.ac[k]; o = M.get(id); if (!o) { s = spot(p, id, ac, 0); o = { id: id, x: s[0], y: s[1], a: hash(id) % 628 / 100, p: p, path: [], ph: hash(id) % 100, act: -1 }; M.set(id, o); }
    if (o.p !== p || o.act !== ac && ac !== A.sleep) { o.mv = (o.mv || 0) + 1; s = spot(p, id, ac, o.mv); o.path = []; if (per < 10 && o.p !== p) { o.a = Math.atan2(s[1] - o.y, s[0] - o.x); o.x = s[0]; o.y = s[1]; } if (o.p !== p && slow) { if (a = foot(o.p)) o.path.push(a); if (b = foot(p)) o.path.push(b); } o.path.push(s); var len = 0, x = o.x, y = o.y; o.path.forEach(function (q) { len += Math.hypot(q[0] - x, q[1] - y); x = q[0]; y = q[1]; }); o.v = len / (slow ? 0.75 * per / 1000 : 0.12); }
    o.p = p; o.act = ac; o.kd = m.kd[k]; o.fl = m.fl[k]; o.sz = m.sz[k]; o.g = m.t; }
  M.forEach(function (v, i) { if (v.g !== m.t) M.delete(i); });
  if (per >= 40) m.ev.forEach(function (e) { if (sparks.length < 60) sparks.push({ e: e[0], p: e[0] === 'fight' ? e[3] : e[2], id: e[1], t: now }); });
  var d = Math.floor(m.t / 240), h = Math.floor(m.t % 240 / 10); $('day').textContent = 'Day ' + fmt(d); $('clock').textContent = h + '時（' + (m.night ? '夜' : '昼') + '）'; $('n').textContent = fmt(m.n - countPup(m)); $('pups').textContent = '乳をのむ子 ' + fmt(countPup(m));
  if (m.last && m.last[0] > hist[hist.length - 1][0]) hist.push([m.last[0], m.last[1]]);
  if (m.sel) { D = m.sel; st.sel = D.id; }
  if (now - (frame.u || 0) > 180) { frame.u = now; who(); kinds(); if (now - (frame.c || 0) > 700) { frame.c = now; chart(); } }
}
function countPup(m) { if (m.pc === undefined) { m.pc = 0; for (var k = 0; k < m.n; k++) if (m.ac[k] === A.pup) m.pc++; } return m.pc; }
function draw(dt, now) {
  var k0 = K(), sel = M.get(st.sel), z = st.close && sel ? 1500 / k0 : 1, tx = st.close && sel ? sel.x : 0.5, ty = st.close && sel ? sel.y : 0.5, e = cam.snap || calm ? 1 : 1 - Math.exp(-dt * 4); cam.snap = false;
  z = Math.min(z, 6.8); cam.k += (z - cam.k) * e; cam.x += (tx - cam.x) * e; cam.y += (ty - cam.y) * e; var k = k0 * cam.k, hv = W / 2 / k, lim = 0.5 + OUT - hv, cx = lim > 0 ? Math.max(0.5 - lim, Math.min(0.5 + lim, cam.x)) : 0.5, cy = lim > 0 ? Math.max(0.5 - lim, Math.min(0.5 + lim, cam.y)) : 0.5, ox = W / 2 - cx * k, oy = W / 2 - cy * k; camT = { k: k, ox: ox, oy: oy };
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.fillStyle = '#8fa1aa'; g.fillRect(0, 0, W, W); g.setTransform(dpr * k, 0, 0, dpr * k, dpr * ox, dpr * oy);
  // 壁
  var i, c, b, x0 = cx - hv - 0.06, x1 = cx + hv + 0.06, y0 = cy - hv - 0.06, y1 = cy + hv + 0.06, n = F ? F.night : false; g.fillStyle = '#a9b8bf'; g.fillRect(0, -OUT + 0.01, 1, 2 * OUT + 0.98); g.fillRect(-OUT + 0.01, 0, 2 * OUT + 0.98, 1);
  g.drawImage(bed, 0, 0, 1, 1);
  g.strokeStyle = '#c4d0d5'; g.lineWidth = 0.011; g.beginPath(); for (i = 0; i < 64; i++) { c = wall((i + 0.5) / 64, 0); b = wall((i + 0.5) / 64, 0.38); g.moveTo(c[0], c[1]); g.lineTo(b[0], b[1]); } g.stroke(); // のぼり管
  for (i = nP; i < oF; i++) { c = CEN[i]; if (c[0] < x0 || c[0] > x1 || c[1] < y0 || c[1] > y1) continue; b = c[2] % 2 ? [0.068, 0.054] : [0.054, 0.068]; g.fillStyle = '#5d7079'; g.fillRect(c[0] - b[0] / 2, c[1] - b[1] / 2, b[0], b[1]); g.fillStyle = '#73868f'; g.fillRect(c[0] - b[0] / 2 + 0.004, c[1] - b[1] / 2 + 0.004, b[0] - 0.008, b[1] - 0.008); }
  for (i = oF; i < oD; i++) { c = CEN[i]; b = c[2] % 2 ? [0.036, 0.05] : [0.05, 0.036]; g.fillStyle = '#7b5a35'; g.fillRect(c[0] - b[0] / 2, c[1] - b[1] / 2, b[0], b[1]); g.fillStyle = '#a57c4b'; g.fillRect(c[0] - b[0] / 2 + 0.005, c[1] - b[1] / 2 + 0.005, b[0] - 0.01, b[1] - 0.01); }
  for (i = oD; i < G.nPl; i++) { c = CEN[i]; g.fillStyle = '#3f86ad'; g.beginPath(); g.arc(c[0], c[1], 0.014, 0, 7); g.fill(); g.fillStyle = '#bfe0ef'; g.beginPath(); g.arc(c[0] - 0.004, c[1] - 0.004, 0.004, 0, 7); g.fill(); }
  if (st.exit) { g.fillStyle = '#17262e'; g.fillRect(0.44, 0.985, 0.12, 0.03); }
  if (n) { g.fillStyle = 'rgba(22,32,68,.34)'; g.fillRect(-OUT, -OUT, 1 + 2 * OUT, 1 + 2 * OUT); }
  if (st.scent && F && F.mo) for (i = 0; i < nP; i++) if (F.ms[i] > 0.05) { g.fillStyle = 'hsla(' + hash(F.mo[i]) % 360 + ',75%,45%,' + Math.min(0.75, F.ms[i] * 0.75) + ')'; g.fillRect(i % 12 / 12, Math.floor(i / 12) / 12, 1 / 12, 1 / 12); }
  if (st.mind && D && D.map) for (i = 0; i < nP; i++) { c = D.map[G.zone[i]]; b = c[0] - c[1]; if (Math.abs(b) > 0.03) { g.fillStyle = b > 0 ? 'rgba(184,50,90,' + Math.min(0.75, b) + ')' : 'rgba(30,56,120,' + Math.min(0.8, -b * 0.8) + ')'; g.fillRect(i % 12 / 12, Math.floor(i / 12) / 12, 1 / 12, 1 / 12); } }
  // ネズミ
  var big = Math.max(1, Math.min(2.1, (st.close ? 62 : M.size < 150 ? 13 : M.size < 700 ? 10 : 7.5) / (0.036 * k))), step = dt, run = st.spd > 0, px = 0.036 * big * k * dpr * SS / 50, tiny = px < 60 ? Math.max(12, Math.ceil(px / 8) * 8) : 0;
  M.forEach(function (o) {
    if (o.path.length && run) { var v = o.v * step, t = o.path[0], dx = t[0] - o.x, dy = t[1] - o.y, q = Math.hypot(dx, dy); while (q <= v && o.path.length) { o.x = t[0]; o.y = t[1]; v -= q; o.path.shift(); if (!o.path.length) break; t = o.path[0]; dx = t[0] - o.x; dy = t[1] - o.y; q = Math.hypot(dx, dy); } if (o.path.length && q > 1e-6) { o.x += dx / q * v; o.y += dy / q * v; var w = Math.atan2(dy, dx) - o.a; w = Math.atan2(Math.sin(w), Math.cos(w)); o.a += w * Math.min(1, step * 14); } }
    if (o.x < x0 || o.x > x1 || o.y < y0 || o.y > y1) return;
    var pup = o.act === A.pup, sleep = o.act === A.sleep || o.act === A.nurse, kind = pup ? 'pup' : o.fl & 2 ? 'hurt' : o.fl & 4 ? 'old' : 'ok', mv = o.path.length > 0, pose = sleep && !mv ? 4 : mv || !calm && (o.act === A.fight || o.act === A.groom) ? Math.floor(now / 110 + o.ph) % 2 : o.ph % 2, r = 0.036 * big * (pup ? 0.75 : 0.62 + o.sz / 200 * 0.4) * SS / 50, wob = !mv && !sleep && !calm && run ? Math.sin(now / 260 + o.ph) * 0.12 : 0;
    g.globalAlpha = st.kind < 0 || o.kd === st.kind || o.id === st.sel ? 1 : 0.16; g.save(); g.translate(o.x, o.y); g.rotate(o.a + wob); g.drawImage(tiny ? mini(kind, pose, tiny) : sprite(kind, pose), -r / 2, -r / 2, r, r); g.restore();
  }); g.globalAlpha = 1;
  sparks = sparks.filter(function (s) { var a = (now - s.t) / 700; if (a > 1 || !CEN[s.p]) return false; if (s.e === 'die') return false; var o = M.get(s.id), x = o ? o.x : CEN[s.p][0], y = o ? o.y : CEN[s.p][1]; g.strokeStyle = s.e === 'fight' ? 'rgba(168,39,66,' + (1 - a) + ')' : 'rgba(255,240,244,' + (1 - a) + ')'; g.lineWidth = 0.004; g.beginPath(); if (s.e === 'fight') for (var i = 0; i < 6; i++) { var t = i * 1.047; g.moveTo(x + Math.cos(t) * (0.02 + a * 0.012), y + Math.sin(t) * (0.02 + a * 0.012)); g.lineTo(x + Math.cos(t) * (0.03 + a * 0.02), y + Math.sin(t) * (0.03 + a * 0.02)); } else g.arc(x, y, 0.02 + a * 0.05, 0, 7); g.stroke(); return true; });
  if (sel) { g.strokeStyle = '#fff'; g.lineWidth = 4.5 / k; g.beginPath(); g.arc(sel.x, sel.y, 0.03 * big, 0, 7); g.stroke(); g.strokeStyle = '#b8325a'; g.lineWidth = 2.5 / k; g.stroke(); }
  g.setTransform(dpr, 0, 0, dpr, 0, 0); if (st.exit) { g.fillStyle = '#fff'; g.font = '700 12px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('出口', ox + 0.5 * k, oy + k); }
  if (sel && D && D.id === st.sel && !D.dead) { var s = short(D), X = ox + sel.x * k, Y = oy + sel.y * k - 0.034 * big * k - 18; if (Y < 70) Y = oy + sel.y * k + 0.034 * big * k + 18; g.font = '700 13px "Hiragino Sans",sans-serif'; var tw = g.measureText(s).width + 18; X = Math.max(tw / 2 + 6, Math.min(W - tw / 2 - 6, X)); g.fillStyle = '#fff'; g.beginPath(); if (g.roundRect) g.roundRect(X - tw / 2, Y - 13, tw, 26, 13); else g.rect(X - tw / 2, Y - 13, tw, 26); g.fill(); g.fillStyle = '#17262e'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, X, Y + 1); }
}
var last = 0; function loop(t) { var dt = (t - last) / 1000; if (dt > (M.size > 900 ? 0.028 : 0.014)) { last = t; if (!document.hidden) draw(Math.min(0.06, dt), t); } requestAnimationFrame(loop); }

// ---- 1匹のこと
var DO = {}; DO[A.sleep] = 'ねている'; DO[A.eat] = '食べている'; DO[A.drink] = '水をのんでいる'; DO[A.groom] = '毛づくろい'; DO[A.patrol] = '見まわり'; DO[A.social] = 'なかまのそばへ'; DO[A.mate] = '恋のさなか'; DO[A.nurse] = '乳をやっている'; DO[A.nest] = '巣づくり'; DO[A.explore] = 'さんぽ'; DO[A.flee] = 'にげている'; DO[A.fight] = 'けんか'; DO[A.pup] = '巣の中'; DO[A.court] = '恋の相手をさがす';
function short(d) { return DO[d.act] || ''; }
function why(d) {
  if (d.pup) return d.milk < 0.25 ? 'おなかがすいて鳴いている。乳がたりない。' : d.age < 12 ? 'まだ目があかない。' + (d.warm ? '体のあたたかさの中にいる。' : '母がいなくて、ひえていく。') : '目があいた。乳をのみながら、外を見はじめている。';
  var hu = 1 - d.food, th = 1 - d.wat;
  switch (d.act) {
    case A.sleep: return F && F.night ? 'つかれて、夜だけれどねている。' : '昼は、体が休む時間。ねている。'; case A.eat: return hu > 0.5 ? 'おなかがすいて、エサ箱に来た。' : 'エサ箱で食べている。'; case A.drink: return 'のどがかわいて、水をのみに来た。';
    case A.groom: return d.cort > 0.35 ? 'さっきのことで気が立っている。毛をととのえて、しずめている。' : 'いま強くしたいことはない。毛をととのえている。'; case A.patrol: return '自分の場所を歩いて、においをつけなおしている。'; case A.social: return 'だれかのそばにいたくて、近づいている。';
    case A.mate: return '終わるまで1時間ほど。だれかにじゃまされると、切れてしまう。'; case A.nurse: return d.npup + '匹に乳をやっている。' + (d.care < 0.4 ? 'でも、世話はとぎれがち。' : ''); case A.nest: return 'もうすぐ生まれる。静かな巣箱をさがしている。'; case A.explore: return '気になるほうへ歩いている。'; case A.flee: return 'おわれて、こわくないほうへ走っている。'; case A.fight: return 'けんかになった。'; case A.court: return '発情したメスのにおいを追っている。'; } return '';
}
function meter(n, v, w, hot) { return '<div' + (hot ? ' class="hot"' : '') + '><dt>' + n + '<span>' + w + '</span></dt><dd><i style="width:' + Math.round(100 * Math.max(0, Math.min(1, v))) + '%"></i></dd></div>'; }
function lv(v, a) { return a[Math.max(0, Math.min(a.length - 1, Math.floor(v * a.length)))]; }
function tie(p, t) { return p.on ? '<button type="button" data-id="' + p.id + '">' + (t ? t + ' ' : '') + p.id + '番' + '</button>' : '<span class="gone">' + (t ? t + ' ' : '') + p.id + '番（もういない）</span> '; }
function put(el, h) { if (el._h !== h) { el._h = h; el.innerHTML = h; } }
function who() {
  var d = D; if (!d) return; $('wName').textContent = d.id + '番';
  if (d.dead) { $('wSub').textContent = d.lost ? 'この子の記録は残っていません' : (d.fem ? 'メス' : 'オス') + '。' + fmt(d.age) + '日生きた（Day ' + fmt(d.day) + 'まで）'; $('wNow').textContent = d.lost ? 'ほかの子をえらんでください。' : { old: '年をとって死んだ。', wound: 'けがで死んだ。', starve: '食べられずに死んだ。', cold: 'ひえて死んだ。', weak: '生まれてすぐ、体が弱くて死んだ。', killed: 'ほかのネズミに殺されたか、ふまれて死んだ。', left: '出口から外へ出ていった。' }[d.why] + (d.kids ? '育てあげた子は' + d.kids + '匹。' : '育てた子はいない。'); put($('wFeel'), ''); put($('wTies'), ''); $('mind').hidden = true; if (d.log) life(d.log); return; }
  $('mind').hidden = false; $('wSub').textContent = (d.fem ? 'メス' : 'オス') + '、生まれて' + fmt(d.age) + '日、' + Math.round(d.w) + 'g' + (d.preg > 0 ? '。あと' + Math.ceil(d.preg) + '日で出産' : '') + (d.est ? '。今夜は発情している' : '') + (d.fem && d.old && !d.pup ? '。もう子は産めない年' : ''); $('wNow').textContent = why(d);
  put($('wFeel'), d.pup ? meter('おなかの乳', d.milk, lv(d.milk, ['からっぽ', '少ない', 'ある', 'いっぱい']), d.milk < 0.25) : meter('おなか', d.food, lv(d.food, ['ぺこぺこ', 'すいた', 'ふつう', 'いっぱい']), d.food < 0.2) + meter('のど', d.wat, lv(d.wat, ['からから', 'かわいた', 'ふつう', 'うるおう']), d.wat < 0.2) + meter('ねむけ', d.slp / 1.2, lv(d.slp / 1.2, ['ない', '少し', 'ねむい', 'とても'])) + meter('緊張', d.cort, lv(d.cort * 1.6, ['おだやか', '少し', '強い', 'とても強い']), d.cort > 0.4) + meter('自信', (d.conf + 1) / 2, lv((d.conf + 1) / 2, ['おびえ', 'よわい', 'ふつう', '強い'])) + meter('つきあい方', d.soc, lv(d.soc, ['ほぼない', '少し', 'ある', 'よくある'])) + meter('けが', d.wound, d.wound < 0.03 ? 'なし' : d.wound < 0.2 ? '小さい' : '大きい', d.wound > 0.1) + (d.fem ? meter('母らしさ', d.care, lv(d.care, ['とぼしい', 'よわい', 'ある', 'こまやか'])) : meter('けんかっ早さ', d.agg, lv(d.agg, ['おとなしい', 'ふつう', 'ややある', '強い']))));
  var h = ''; if (d.mom) h += tie(d.mom, '母'); if (d.dad && d.dad.id) h += tie(d.dad, '父'); if (d.kin.length) h += '<br>生きている子 ' + d.kin.map(function (p) { return tie(p); }).join(''); if (d.best) h += '<br>親しい相手 ' + tie(d.best); if (d.worst) h += ' こわい相手 ' + tie(d.worst); put($('wTies'), h); life(d.log);
}
function life(l) {
  var T = {}, h = '', k, a, t0 = l[0], n = 0, prev = '', line; T[E.entered] = 'この部屋に来た'; T[E.born] = '生まれた'; T[E.weaned] = '乳ばなれした'; T[E.early] = '早すぎる乳ばなれをした'; T[E.win] = 'けんかに勝った（相手 @番）'; T[E.lose] = 'けんかに負けた（相手 @番）'; T[E.mated] = '@番と結ばれた'; T[E.birth] = '子を@匹うんだ'; T[E.lostLitter] = '子がみんないなくなった'; T[E.terr] = '自分のなわばりを持った'; T[E.terrLost] = 'なわばりを失った'; T[E.floor] = '巣箱を出て、床でねるようになった'; T[E.abandoned] = '引っこしのとき、置いていかれた'; T[E.meno] = '子を産めない年になった'; T[E.resorb] = 'おなかの子が育たなかった'; T[E.moved] = '巣を引っこした'; T[E.raised] = '子どもたちが巣立った';
  for (k = l.length - 3; k >= 0 && n < 40; k -= 3) { a = Math.floor((l[k] - t0) / 240) + (l[1] === E.entered ? 48 : 0); line = T[l[k + 1]]; if (!line) continue;
    if (l[k + 1] === E.win || l[k + 1] === E.lose) { var wi = 0, lo = 0, k2 = k; while (k2 >= 0 && (l[k2 + 1] === E.win || l[k2 + 1] === E.lose)) { l[k2 + 1] === E.win ? wi++ : lo++; k2 -= 3; } if (wi + lo > 1) { line = 'けんかが' + (wi + lo) + '日あった（勝ち' + wi + '、負け' + lo + '）'; k = k2 + 3; } }
    line = line.replace('@', l[k + 2]); if (line === prev) continue; prev = line; h += '<li><time>' + (a ? fmt(a) + '日目' : l[1] === E.entered ? '48日目' : '0日') + '</time><span>' + line + '</span></li>'; n++; } put($('wLife'), h);
}
function kinds() { var b = $('kinds').children, i; for (i = 0; i < b.length; i++) b[i].querySelector('em').textContent = fmt(F.c[+b[i].dataset.k]); }

// ---- グラフ
var ch = $('ch'), q = ch.getContext('2d'), box = {}, others = RUNS.room.concat(RUNS.sweep);
function chart() {
  var w = ch.clientWidth, h = ch.clientHeight; if (!w) return; if (ch.width !== Math.round(w * dpr)) { ch.width = Math.round(w * dpr); ch.height = Math.round(h * dpr); } q.setTransform(dpr, 0, 0, dpr, 0, 0); q.clearRect(0, 0, w, h);
  var x1 = Math.max(1750, hist[hist.length - 1][0] * 1.04), ym = 2350, i; others.forEach(function (o) { o.forEach(function (v) { if (v > ym) ym = v; }); }); hist.forEach(function (p) { if (p[1] > ym) ym = p[1]; }); ym *= 1.04; var l = 48, r = w - 8, tp = 10, b = h - 26, X = function (d) { return l + d / x1 * (r - l); }, Y = function (n) { return b - n / ym * (b - tp); }; box = { l: l, r: r, x1: x1 };
  q.font = '12.5px "Hiragino Sans",sans-serif'; q.fillStyle = '#4e626c'; q.strokeStyle = '#c3cfd5'; q.lineWidth = 1; q.textAlign = 'right'; q.textBaseline = 'middle'; for (i = 0; i <= ym; i += ym > 4500 ? 1000 : 500) { q.beginPath(); q.moveTo(l, Y(i)); q.lineTo(r, Y(i)); q.stroke(); q.fillText(fmt(i), l - 7, Y(i)); }
  q.textBaseline = 'top'; q.textAlign = 'center'; for (i = 0; i <= x1; i += w < 500 ? 500 : 250) q.fillText(i ? fmt(i) : 'Day 0', Math.min(r - 16, Math.max(l + 14, X(i))), b + 8);
  q.lineJoin = 'round'; q.strokeStyle = 'rgba(110,130,140,.5)'; q.lineWidth = 1.2; others.forEach(function (o) { q.beginPath(); o.forEach(function (v, k) { q[k ? 'lineTo' : 'moveTo'](X(k * 25), Y(v)); }); q.stroke(); });
  q.strokeStyle = '#b8325a'; q.lineWidth = 3; q.beginPath(); hist.forEach(function (p, k) { q[k ? 'lineTo' : 'moveTo'](X(p[0]), Y(p[1])); }); q.stroke(); var e = hist[hist.length - 1]; q.fillStyle = '#b8325a'; q.beginPath(); q.arc(X(e[0]), Y(e[1]), 4.5, 0, 7); q.fill();
  REC.forEach(function (p) { q.beginPath(); q.arc(X(p[0]), Y(p[1]), 5, 0, 7); q.fillStyle = '#17262e'; q.fill(); q.lineWidth = 2; q.strokeStyle = '#dfe5e8'; q.stroke(); });
}
function tip(e) { var r = ch.getBoundingClientRect(), x = e.clientX - r.left, d = (x - box.l) / (box.r - box.l) * box.x1, t = $('tip'); if (d < 0 || d > box.x1) { t.hidden = true; return; } var b = null, c = null, s; hist.forEach(function (p) { if (!b || Math.abs(p[0] - d) < Math.abs(b[0] - d)) b = p; }); REC.forEach(function (p) { if (Math.abs(p[0] - d) < box.x1 * 0.025) c = p; }); s = c ? 'Day ' + fmt(c[0]) + '　記録 ' + fmt(c[1]) + '匹' : ''; if (b && Math.abs(b[0] - d) < 20) s = (s ? s + '　' : 'Day ' + fmt(b[0]) + '　') + 'この部屋 ' + fmt(b[1]) + '匹'; if (!s) { t.hidden = true; return; } t.textContent = s; t.hidden = false; t.style.left = Math.max(0, Math.min(r.width - t.offsetWidth, x - t.offsetWidth / 2)) + 'px'; }
ch.addEventListener('pointermove', tip); ch.addEventListener('pointerdown', tip); ch.addEventListener('pointerleave', function () { $('tip').hidden = true; });

// ---- ボタン
function press(el, v) { el.setAttribute('aria-pressed', !!v); }
function each(id, f) { [].forEach.call($(id).children, f); }
function speed(i) { st.spd = i; each('speeds', function (b, k) { press(b, k === i); }); worker.postMessage({ c: 'speed', per: SPD[i][2] || 1000, on: i > 0 }); }
function show() { $('penBox').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: innerWidth < 940 ? 'start' : 'nearest' }); }
function camUI() { $('cam').textContent = st.close ? '部屋ぜんぶを見る' : 'この子のそばへ'; }
function jump(d) {
  st.start = d; each('jumps', function (b) { press(b, +b.dataset.d === d); }); $('load').hidden = false; st.exit = false; press($('exit'), false); $('ifNote').textContent = '';
  if (!d) { hist = [[0, 8]]; worker.postMessage({ c: 'start' }); return; }
  fetch('snap/' + d + '.json?v=2').then(function (r) { if (!r.ok) throw 0; return r.json(); }).then(function (o) { if (st.start !== d) return; hist = [[0, 8]].concat(o.hist.map(function (h) { return [h[0], h[1]]; })); worker.postMessage({ c: 'start', o: o }); chart(); }).catch(function () { $('load').hidden = true; $('ifNote').textContent = 'その日の部屋を読みこめませんでした。通信をたしかめて、もう一度えらんでください。'; });
}
$('speeds').innerHTML = SPD.map(function (s) { return '<button type="button">' + (s[1] ? '<small>' + s[0] + '</small>' + s[1] : s[0]) + '</button>'; }).join(''); each('speeds', function (b, i) { b.onclick = function () { speed(i); }; });
$('jumps').innerHTML = [[0, 8]].concat(RUNS.snaps).map(function (s) { return '<button type="button" data-d="' + s[0] + '">Day ' + fmt(s[0]) + '<small>' + fmt(s[1]) + '匹</small></button>'; }).join(''); each('jumps', function (b) { b.onclick = function () { jump(+b.dataset.d); }; });
$('kinds').innerHTML = [1, 2, 5, 4, 3, 6, 0].map(function (k) { return '<button type="button" data-k="' + k + '" aria-pressed="false"><b>' + KIND[k][0] + '</b><em>0</em><small>' + KIND[k][1] + '</small></button>'; }).join('');
each('kinds', function (b) { b.onclick = function () { var k = +b.dataset.k; st.kind = st.kind === k ? -1 : k; each('kinds', function (x) { press(x, +x.dataset.k === st.kind); }); if (st.kind >= 0) { st.close = false; camUI(); show(); } }; });
$('cam').onclick = function () { st.close = !st.close; camUI(); };
$('mind').onclick = function () { st.mind = !st.mind; press(this, st.mind); $('mindKey').hidden = !st.mind; if (st.mind) { st.close = false; camUI(); show(); } };
$('scent').onclick = function () { st.scent = !st.scent; press(this, st.scent); worker.postMessage({ c: 'view', v: st.scent ? 'scent' : '' }); if (st.scent) { st.close = false; camUI(); show(); } };
$('exit').onclick = function () { st.exit = !st.exit; press(this, st.exit); worker.postMessage({ c: 'exit', v: st.exit }); $('ifNote').textContent = st.exit ? '床のはしに出口ができました。居場所がなく、こわい所ばかりの若者は、出ていくことがあります。' : '出口をとじました。'; };
$('young').onclick = function () { worker.postMessage({ c: 'young' }); $('ifNote').textContent = 'よそのかごでふつうに育った、48日の若い4組を床に入れました。'; };
$('blank').onclick = function () { worker.postMessage({ c: 'blank' }); $('ifNote').textContent = 'つきあい方と、育ててもらった記憶を、いまいる全員から消しました。体はそのままです。速さを「1秒で1日」にすると、このあとがわかります。'; };
function choose(id) { st.sel = id; worker.postMessage({ c: 'sel', id: id }); }
$('wTies').onclick = function (e) { var b = e.target.closest('button'); if (b) choose(+b.dataset.id); };
$('other').onclick = function () { if (!F) return; var a = [], k; for (k = 0; k < F.n; k++) if (F.id[k] !== st.sel && (st.kind < 0 ? F.ac[k] !== A.pup : F.kd[k] === st.kind)) a.push(F.id[k]); if (a.length) choose(a[Math.floor(Math.random() * a.length)]); };
pen.onclick = function (e) { var r = pen.getBoundingClientRect(), x = (e.clientX - r.left - camT.ox) / camT.k, y = (e.clientY - r.top - camT.oy) / camT.k, b = null, bd = 26 / camT.k; M.forEach(function (o) { var d = Math.hypot(o.x - x, o.y - y); if (d < bd) { bd = d; b = o; } }); if (b) choose(b.id); };
addEventListener('resize', size); worker.onmessage = function (e) { frame(e.data); };
$('result').innerHTML = window.U25TEXT || ''; camUI(); size(); speed(1); jump(0); requestAnimationFrame(loop);
window.__u25 = { st: st, M: M, get F() { return F; }, jump: jump, speed: speed };
})();
