// 絵と音の部品。5つの遊びで同じ物を使い、ちがいを「楽しさ」だけにする。
'use strict';
const W = 400, H = 640;
const C = {sea:'#123038', deep:'#0c2229', paper:'#f2ecdc', ink:'#17323a', mist:'#a9c3c4', lamp:'#ffd07a', coral:'#ee7358', leaf:'#5f9b74', leaf2:'#417a5d', sand:'#d9c79c', brick:'#c4694f', blue:'#4f9db0'};
const rnd = n => Math.floor(Math.random() * n), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
function hex(a, b, t) { // 2色のあいだ
  const p = s => [1, 3, 5].map(i => parseInt(s.slice(i, i + 2), 16)), x = p(a), y = p(b);
  return 'rgb(' + x.map((v, i) => Math.round(mix(v, y[i], clamp(t, 0, 1)))).join() + ')';
}
const glowImg = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 2, 64, 64, 64);
  r.addColorStop(0, 'rgba(255,214,130,.85)'); r.addColorStop(.3, 'rgba(255,200,110,.32)'); r.addColorStop(1, 'rgba(255,190,100,0)'); g.fillStyle = r; g.fillRect(0, 0, 128, 128); return c; })();
const D = {
  glow(g, x, y, r, a = 1) { if (a <= 0) return; g.save(); g.globalAlpha *= a; g.globalCompositeOperation = 'lighter'; g.drawImage(glowImg, x - r, y - r, r * 2, r * 2); g.restore(); },
  sky(g, a, b, h = H) { const s = g.createLinearGradient(0, 0, 0, h); s.addColorStop(0, a); s.addColorStop(1, b); g.fillStyle = s; g.fillRect(0, 0, W, h); },
  poly(g, c, ...p) { g.fillStyle = c; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.closePath(); g.fill(); },
  rr(g, c, x, y, w, h, r = 6) { g.fillStyle = c; g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); },
  dot(g, c, x, y, r) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); },
  line(g, c, w, ...p) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i < p.length; i += 2) g.lineTo(p[i], p[i + 1]); g.stroke(); },
  text(g, s, x, y, size = 16, c = C.paper, al = 'center', w = 700) { g.fillStyle = c; g.textAlign = al; g.textBaseline = 'middle'; g.font = w + ' ' + size + 'px "Hiragino Maru Gothic ProN","Hiragino Sans","Noto Sans JP","Yu Gothic",sans-serif'; g.fillText(s, x, y); },
  // ななめから見た箱。x,y は底のまん中、s は底の半分の幅、h は高さ
  box(g, x, y, s, h, top, l, r) {
    const k = s / 2;
    D.poly(g, l, x - s, y, x, y + k, x, y + k - h, x - s, y - h);
    D.poly(g, r, x + s, y, x, y + k, x, y + k - h, x + s, y - h);
    D.poly(g, top, x, y - k - h, x + s, y - h, x, y + k - h, x - s, y - h);
  },
  house(g, x, y, s, lv, lit) { // lv 0〜3
    const h = [12, 18, 30, 44][lv], w = s * [.52, .62, .66, .68][lv], roof = [C.brick, C.brick, '#3f7f91', '#d88b45'][lv];
    D.box(g, x, y, w, h, '#fff', '#cfc6b0', '#efe7d3');
    const k = w / 2, t = y - h, o = 3;
    D.poly(g, hex(typeof roof === 'string' ? roof : C.brick, '#000000', .22), x - w - o, t + 1, x, t + k + o, x, t - 13);
    D.poly(g, roof, x + w + o, t + 1, x, t + k + o, x, t - 13);
    const on = lit > .25 ? hex('#6c8a8c', C.lamp, lit) : '#6c8a8c';
    for (let f = 0; f <= Math.max(0, lv - 1); f++) { const yy = y - 5 - f * 14; D.poly(g, on, x + w * .35, yy + k * .62, x + w * .65, yy + k * .38, x + w * .65, yy + k * .38 - 7, x + w * .35, yy + k * .62 - 7); D.poly(g, on, x - w * .35, yy + k * .62, x - w * .65, yy + k * .38, x - w * .65, yy + k * .38 - 7, x - w * .35, yy + k * .62 - 7); }
    D.glow(g, x, y - h * .3, 26 + lv * 8, lit * .55);
  },
  tree(g, x, y, k = 1) { D.line(g, '#75553f', 3 * k, x, y, x, y - 12 * k); D.dot(g, C.leaf2, x, y - 19 * k, 10 * k); D.dot(g, C.leaf, x + 2 * k, y - 22 * k, 7.5 * k); },
  // 大人の立ち姿・走る姿。頭は小さく、手足は長く
  person(g, x, y, k, o = {}) {
    const c = o.c || C.coral, d = o.dir || 1, t = o.run, sw = t == null ? .12 : Math.sin(t), up = o.air, L = 17 * k;
    g.save(); g.translate(x, y); g.scale(d, 1);
    const hipY = -32 * k, shY = -57 * k, lean = t == null ? 0 : 6 * k;
    const leg = (a, col) => { const kx = Math.sin(a) * L, ky = hipY + Math.cos(a) * L, b = t == null ? a : a - .75 + Math.min(0, Math.sin(a)) * .8; D.line(g, col, 5.2 * k, 0, hipY, kx, ky, kx + Math.sin(b) * L, Math.min(-1, ky + Math.cos(b) * L)); };
    const arm = (a, col) => { const kx = lean + Math.sin(a) * 12 * k, ky = shY + 3 * k + Math.cos(a) * 12 * k, b = a + (t == null ? .1 : 1.3); D.line(g, col, 3.8 * k, lean, shY + 3 * k, kx, ky, kx + Math.sin(b) * 11 * k, ky + Math.cos(b) * 11 * k); };
    leg(up ? -.7 : -sw * .95, '#23404a'); arm(up ? 1.9 : sw * .9, hex(c.startsWith('#') ? c : C.coral, '#000000', .25));
    leg(up ? .9 : sw * .95, '#2f5560');
    D.line(g, c, 11 * k, 0, hipY - 1 * k, lean * .8, shY + 5 * k);
    arm(up ? -1.6 : -sw * .9, c);
    D.dot(g, '#e7bd98', lean * 1.25, shY - 8 * k, 5.6 * k); D.poly(g, '#26282d', lean * 1.25 - 6.4 * k, shY - 4 * k, lean * 1.25 - 6.2 * k, shY - 12 * k, lean * 1.25, shY - 15 * k, lean * 1.25 + 5.6 * k, shY - 11 * k, lean * 1.25 - 1 * k, shY - 9.6 * k, lean * 1.25 - 2.6 * k, shY - 4 * k);
    g.restore();
  },
};
// 音：短い音だけ。高さは五音音階なので、どう鳴ってもにごらない
const A = {
  on: true, ac: null,
  start() { if (!this.on) return; try { this.ac = this.ac || new (window.AudioContext || window.webkitAudioContext)(); if (this.ac.state === 'suspended') this.ac.resume(); } catch (e) { this.on = false; } },
  note(n, v = .12, len = .5, type = 'triangle') {
    if (!this.on || !this.ac) return; const t = this.ac.currentTime, o = this.ac.createOscillator(), g = this.ac.createGain(), s = [0, 2, 4, 7, 9];
    o.type = type; o.frequency.value = 261.6 * Math.pow(2, (s[((n % 5) + 5) % 5] + 12 * Math.floor(n / 5)) / 12);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len); o.connect(g).connect(this.ac.destination); o.start(t); o.stop(t + len + .05);
  },
  chord(n) { [0, 2, 4].forEach((d, i) => setTimeout(() => this.note(n + d, .09, 1.1), i * 70)); },
};
