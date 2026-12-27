// 手で遊ぶ4つ。どれも tick(dt)・draw(g)・down/move/up・score() を持つ。
'use strict';
const GAMES = {};
class Pops { // うかぶ文字と光のつぶ
  constructor() { this.a = []; }
  say(s, x, y, c = C.lamp, z = 18) { this.a.push({s, x, y, c, z, t: 0, vx: 0, vy: -34, l: 1.1}); }
  burst(x, y, c = C.lamp, n = 9) { for (let i = 0; i < n; i++) { const a = i / n * 6.28 + Math.random(); this.a.push({x, y, c, t: 0, l: .6, vx: Math.cos(a) * 70, vy: Math.sin(a) * 70 - 20}); } }
  tick(d) { this.a = this.a.filter(p => { p.t += d; p.x += p.vx * d; p.y += p.vy * d; return p.t < p.l; }); }
  draw(g) { for (const p of this.a) { g.globalAlpha = 1 - (p.t / p.l) ** 2; p.s ? D.text(g, p.s, p.x, p.y, p.z, p.c) : D.dot(g, p.c, p.x, p.y, 2.6); } g.globalAlpha = 1; }
}

// ---- 1 町を育てる：置くと、となりどうしで育つ ----
GAMES.town = {
  nm: '町を育てる', desc: 'がれきの岸に、家と木と店を置く', hint: '光るマスに置く。家は、となりに木・店・水があると育つ', time: 60,
  make() {
    const N = 6, S = 31, P = new Pops(), cell = Array(N * N).fill(null), pos = i => { const x = i % N, y = i / N | 0; return [W / 2 + (x - y) * S, 200 + (x + y) * S / 2]; };
    const bag = []; const draw1 = () => { if (!bag.length) { bag.push('h', 'h', 'h', 'h', 't', 't', 's', 'w'); bag.sort(() => Math.random() - .5); } return bag.pop(); };
    let q = ['h', 't', 'h', draw1()], people = 0, shown = 0, T = 0, n = 0, dusk = 0, hov = -1;
    for (let k = 0; k < 5; k++) { let i = rnd(N * N); cell[i] = {k: 'r', t: 1, lv: 0}; }
    const near = i => { const x = i % N, y = i / N | 0, r = []; if (x) r.push(i - 1); if (x < N - 1) r.push(i + 1); if (y) r.push(i - N); if (y < N - 1) r.push(i + N); return r; };
    const lvOf = i => new Set(near(i).map(j => cell[j] && cell[j].k).filter(k => k === 't' || k === 's' || k === 'w')).size;
    const PP = [2, 5, 11, 24];
    const total = () => cell.reduce((a, c, i) => a + (c && c.k === 'h' ? PP[lvOf(i)] : 0), 0);
    const gain = i => { const o = cell[i], b = total(); cell[i] = {k: q[0]}; const v = total() - b; cell[i] = o; return v; };
    const free = i => !cell[i] || cell[i].k === 'r';
    let G = []; const plan = () => { G = cell.map((c, i) => free(i) ? gain(i) : -1); }; plan();
    const NM = {h: '家', t: '木', s: '店', w: '水'};
    const thing = (g, k, x, y, lv, lit) => {
      if (k === 'h') D.house(g, x, y, S, lv, lit);
      if (k === 't') { D.tree(g, x - 9, y + 2, 1); D.tree(g, x + 9, y + 5, .85); D.tree(g, x + 1, y - 4, 1.15); }
      if (k === 'w') { g.fillStyle = '#7cc4cf'; g.beginPath(); g.ellipse(x, y, 21, 10.5, 0, 0, 7); g.fill(); g.fillStyle = '#b9e4e4'; g.beginPath(); g.ellipse(x - 5, y - 2, 8, 3, 0, 0, 7); g.fill(); }
      if (k === 's') { D.box(g, x, y, S * .62, 17, '#fff', '#b9d0c8', '#dcebe2'); const w = S * .62; for (let a = 0; a < 4; a++) { const u = a / 4, v = (a + 1) / 4; D.poly(g, a % 2 ? C.paper : C.coral, x + w * u, y - 17 + w / 2 * (1 - u), x + w * v, y - 17 + w / 2 * (1 - v), x + w * v + 5, y - 9 + w / 2 * (1 - v), x + w * u + 5, y - 9 + w / 2 * (1 - u)); } D.glow(g, x + 8, y, 26, lit * .6); }
      if (k === 'r') { D.poly(g, '#7f8b86', x - 14, y + 4, x - 7, y - 9, x + 1, y + 5); D.poly(g, '#98a29b', x - 1, y + 7, x + 9, y - 5, x + 15, y + 4); }
    };
    return {
      tick(d) { T += d; P.tick(d); shown += (people - shown) * Math.min(1, d * 7); dusk = clamp((T - 22) / 34, 0, 1); for (const c of cell) if (c && c.t < 1) c.t = Math.min(1, c.t + d * 3.6); return cell.every((c, i) => !free(i)); },
      at(x, y) { const u = (x - W / 2) / S, v = (y - 200) / (S / 2), a = Math.round((u + v) / 2), b = Math.round((v - u) / 2); return a >= 0 && b >= 0 && a < N && b < N ? b * N + a : -1; },
      move(x, y) { hov = this.at(x, y); },
      down(x, y) {
        const i = this.at(x, y); if (i < 0 || !free(i)) return; const old = cell.map((c, j) => c && c.k === 'h' ? lvOf(j) : -1), v = G[i];
        cell[i] = {k: q[0], t: 0}; q.shift(); q.push(draw1()); people = total(); n++; const [px, py] = pos(i);
        P.burst(px, py - 10); if (v) P.say('+' + v + '人', px, py - 44); let up = 0; cell.forEach((c, j) => { if (c && c.k === 'h' && j !== i && lvOf(j) > old[j]) { c.t = .3; up++; } });
        up || v > 9 ? A.chord(2 + up) : A.note(n % 7, .11); plan(); return true;
      },
      draw(g) {
        D.sky(g, hex('#8fc7cf', '#152f47', dusk), hex('#f4dcb0', '#3b5a6d', dusk)); g.fillStyle = hex('#5fb0b9', '#1b4656', dusk); g.fillRect(0, 150, W, H);
        for (let k = 0; k < 14; k++) { const y = 170 + k * 32, x = (k * 97 + T * 9) % 460 - 40; D.line(g, hex('#a5d8d8', '#3b6c78', dusk), 2, x, y, x + 26, y); }
        const cy = 200 + (N - 1) * S / 2; D.box(g, W / 2, cy + 14, N * S + 12, 14, hex('#dccb9d', '#57695f', dusk), hex('#a8936a', '#2d423f', dusk), hex('#c3ad7f', '#3b534d', dusk));
        const best = Math.max(...G);
        for (let i = 0; i < N * N; i++) { const [x, y] = pos(i), k = S / 2, c = cell[i], fr = free(i); D.poly(g, hex(c && c.k === 't' ? '#8fb87c' : (i + (i / N | 0)) % 2 ? '#cdbb8b' : '#d5c494', '#53695c', dusk * .85), x, y - k + 1, x + S - 1, y, x, y + k - 1, x - S + 1, y);
          if (fr && best > 0 && G[i] === best) { g.globalAlpha = .45 + .2 * Math.sin(T * 5); D.poly(g, C.lamp, x, y - k + 2, x + S - 2, y, x, y + k - 2, x - S + 2, y); g.globalAlpha = 1; }
          if (i === hov && fr) { D.line(g, C.paper, 2.5, x, y - k, x + S, y, x, y + k, x - S, y, x, y - k); }
          if (fr && G[i] > 0 && !(c)) D.text(g, '+' + G[i], x, y, 12, hex(C.ink, C.paper, dusk)); }
        for (let i = 0; i < N * N; i++) if (cell[i]) { const [x, y] = pos(i), c = cell[i], e = c.t < 1 ? 1 + Math.sin(c.t * 3.14) * .28 - (1 - c.t) * .7 : 1; g.save(); g.translate(x, y); g.scale(2 - e > 1.4 ? 1.1 : 1, Math.max(.05, e)); thing(g, c.k, 0, 0, c.k === 'h' ? lvOf(i) : 0, dusk * (.8 + .2 * Math.sin(T * 2 + i))); g.restore(); }
        P.draw(g); D.text(g, Math.round(shown) + '人', W / 2, 128, 34, C.paper);
        D.rr(g, '#0c2229cc', 92, 508, 216, 112, 18); D.text(g, '次は ' + NM[q[0]], 150, 526, 14, C.lamp); g.save(); g.translate(150, 588); g.scale(1.45, 1.45); thing(g, q[0], 0, 0, 1, 0); g.restore();
        D.text(g, 'その次', 254, 526, 12, C.mist); g.globalAlpha = .75; thing(g, q[1], 254, 588, 1, 0); g.globalAlpha = 1;
      },
      score: () => ({v: people, s: people + '人がくらす町になった'}),
    };
  },
};

// ---- 2 屋根を走る：1つの操作で、とぶ ----
GAMES.roof = {
  nm: '屋根を走る', desc: '夜の町を、屋根から屋根へ', hint: '押すと、とぶ。長く押すと、遠くへ', time: 60,
  make() {
    const P = new Pops(), R = []; let x = 60, y = 400, vy = 0, sp = 200, dist = 0, hold = false, ground = true, coy = 0, buf = 0, T = 0, lamps = 0, fl = 0, best = 0, run = 0, trail = [], nextX = 0, lift = 0, shake = 0;
    const add = first => { const w = first ? 420 : 120 + rnd(150), last = R[R.length - 1], h = first ? 400 : clamp(last.y + (Math.random() - .55) * 120, Math.max(300, last.y - 46), 480); const r = {x: nextX, w, y: h, lit: 0, on: 0, c: ['#2b5562', '#345f63', '#3b5266'][rnd(3)], win: rnd(99), top: rnd(3)}; if (!first) { const air = Math.random() < .45; r.lamp = {x: air ? -20 - rnd(20) : w * (.35 + Math.random() * .4), y: air ? -74 : -36}; } R.push(r); nextX += w + sp * (.26 + Math.random() * .2); };
    add(true); while (nextX < 1200) add();
    const jump = () => { vy = -500; ground = false; coy = 0; buf = 0; lift = .24; A.note(3 + rnd(3), .06, .2); };
    return {
      down() { hold = true; buf = .13; return true; }, up() { hold = false; },
      tick(d) {
        T += d; P.tick(d); shake = Math.max(0, shake - d); const cur0 = R.find(r => x >= r.x && x <= r.x + r.w);
        if (fl > 0) { // 落ちても、ふわりと次の屋根へ
          fl -= d; const to = R.find(r => r.x > x - 10) || R[1]; if (!this.to) this.to = R.find(r => r.x + 30 > x); const t = this.to; x += (t.x + 34 - x) * Math.min(1, d * 4); y += (t.y - 60 - y) * Math.min(1, d * 4); vy = 0; if (fl <= 0) { this.to = null; ground = false; x = t.x + 34; } 
        } else {
          sp = Math.min(350, sp + d * 4.5); x += sp * d; dist += sp * d / 34; run += sp * d / 34; best = Math.max(best, run); buf -= d; coy -= d;
          if (buf > 0 && (ground || coy > 0)) jump();
          lift -= d; vy += (hold && lift > 0 ? 250 : 1500) * d; const py = y; y += vy * d;
          const r = R.find(r => x + 7 >= r.x && x - 7 <= r.x + r.w); const was = ground; ground = false;
          if (r && vy >= 0 && y >= r.y && py <= r.y + 26) { if (!was && vy > 300) { P.burst(x, r.y, '#8fb0b0', 4); } y = r.y; vy = 0; ground = true; }
          else if (r && y > r.y + 26 && x < r.x + 24) x = r.x - 8; // かべ
          if (was && !ground && vy >= 0) coy = .1;
          if (y > 640) { fl = .95; sp = Math.max(200, sp - 60); run = 0; shake = .2; A.note(-4, .12, .6); }
        }
        for (const r of R) { if (r.on && r.lit < 1) r.lit = Math.min(1, r.lit + d * 3); if (r.lamp && !r.on && Math.hypot(r.x + r.lamp.x - x, r.y + r.lamp.y - (y - 34)) < 36) { r.on = 1; lamps++; A.note(5 + lamps % 6, .12, .7); P.burst(x, y - 34); } }
        if (T % .04 < d) { trail.push([x, y - 44]); if (trail.length > 13) trail.shift(); }
        while (nextX < x + 700) add(); while (R[0].x + R[0].w < x - 500) R.shift();
      },
      draw(g) {
        D.sky(g, '#0e2338', '#4a6f86'); D.dot(g, '#f4ecd0', 312, 118, 24); D.dot(g, '#1a3447', 303, 112, 21); D.glow(g, 312, 118, 90, .35);
        for (let l = 0; l < 2; l++) { const k = l ? .35 : .14, ox = x * k; g.fillStyle = l ? '#1d4050' : '#2b536a'; for (let i = Math.floor(ox / 70) - 1; i < ox / 70 + 7; i++) { const h = 90 + ((i * 7919 + l * 31) % 97 + 97) % 97; g.fillRect(i * 70 - ox, (l ? 420 : 370) - h, 58, 500); } }
        g.save(); g.translate(110 - x + (shake ? Math.sin(T * 90) * 3 : 0), 0);
        for (const r of R) { if (r.x > x + 330 || r.x + r.w < x - 130) continue; D.rr(g, hex(r.c, '#4d6a6a', r.lit * .5), r.x, r.y, r.w, 400, 3); g.fillStyle = '#7f9fa0'; g.fillRect(r.x - 4, r.y, r.w + 8, 7);
          for (let a = 0; a < Math.floor((r.w - 20) / 30); a++) for (let b = 0; b < 5; b++) { const lit = r.lit && (a * 3 + b * 5 + r.win) % 4 ? r.lit : (a * 7 + b * 11 + r.win) % 9 ? 0 : .5; g.fillStyle = hex('#1d3c49', C.lamp, lit); g.fillRect(r.x + 14 + a * 30, r.y + 26 + b * 40, 14, 18); }
          if (r.lit) D.glow(g, r.x + r.w / 2, r.y + 60, r.w * .7, r.lit * .28);
          if (r.top === 1) { D.rr(g, '#597b80', r.x + r.w * .8, r.y - 15, 17, 15, 2); } if (r.top === 2) D.line(g, '#597b80', 2, r.x + 14, r.y, r.x + 14, r.y - 34, r.x + 4, r.y - 28, r.x + 24, r.y - 28);
          if (r.lamp && !r.on) { const lx = r.x + r.lamp.x, ly = r.y + r.lamp.y + Math.sin(T * 3 + r.win) * 3; D.glow(g, lx, ly, 34, .8); D.rr(g, C.lamp, lx - 6, ly - 8, 12, 15, 4); g.fillStyle = C.coral; g.fillRect(lx - 5, ly - 10, 10, 3); } }
        for (let i = 1; i < trail.length; i++) { g.globalAlpha = i / trail.length * .8; D.line(g, C.coral, 1 + i / 3.2, ...trail[i - 1], ...trail[i]); } g.globalAlpha = 1;
        if (fl > 0) D.glow(g, x, y - 30, 80, .9); D.person(g, x, y, .82, {c: C.coral, run: x / 21, air: !ground}); P.draw(g); g.restore();
        D.text(g, Math.floor(dist) + 'm', W / 2, 128, 34); D.text(g, '灯 ' + lamps, W / 2, 158, 15, C.lamp);
      },
      auto() { const c = R.find(r => x >= r.x - 7 && x <= r.x + r.w + 7), n = R.find(r => r.x > x); return {ground, edge: c ? c.x + c.w - x : 0, gap: c && n ? n.x - c.x - c.w : 0, sp}; },
      score: () => ({v: Math.floor(dist), s: Math.floor(dist) + 'm走って、灯を' + lamps + 'つともした', m: '落ちずに続いた長さ ' + Math.floor(best) + 'm'}),
    };
  },
};

// ---- 3 灯を広げる：だれを、どこへ ----
GAMES.spread = {
  nm: '灯を広げる', desc: '仲間をえらんで、暗い土地へ送る', hint: '人を押して、光る土地を押す。同じ形なら速い', time: 60,
  make(api) {
    const P = new Pops(), K = [{c: C.coral, n: 'なおす人'}, {c: '#7fc08f', n: '育てる人'}, {c: '#7cc7dd', n: '話す人'}];
    const X = [[200, 470], [105, 428], [292, 420], [55, 345], [172, 362], [258, 332], [350, 350], [98, 268], [196, 268], [318, 258], [50, 195], [142, 186], [240, 190], [345, 180]];
    const E = [[0, 1], [0, 2], [0, 4], [1, 3], [1, 4], [2, 5], [2, 6], [4, 5], [3, 7], [4, 7], [4, 8], [5, 8], [5, 9], [6, 9], [7, 10], [7, 11], [8, 11], [8, 12], [9, 12], [9, 13]];
    const need = []; while (need.length < 14) need.push(...[0, 1, 2].sort(() => Math.random() - .5));
    const L = X.map(([x, y], i) => ({x, y, k: need[i], lit: i ? 0 : 1, on: !i, w: 0, by: null})), nb = i => E.filter(e => e.includes(i)).map(e => e[0] === i ? e[1] : e[0]);
    const M = [0, 1, 2].map(k => ({k, x: 170 + k * 30, y: 478, to: -1, lv: 1})); let sel = 0, T = 0, lit = 1, wait = false;
    const open = i => !L[i].on && L[i].by == null && nb(i).some(j => L[j].on), slot = i => [W / 2 + (i - (M.length - 1) / 2) * 70, 578];
    const shape = (g, k, x, y, r, c) => { if (k === 0) D.rr(g, c, x - r * .85, y - r * .85, r * 1.7, r * 1.7, 2); if (k === 1) D.poly(g, c, x, y - r * 1.1, x + r * 1.1, y + r * .8, x - r * 1.1, y + r * .8); if (k === 2) D.dot(g, c, x, y, r); };
    const rate = (m, l) => (m.k === l.k ? .2 : .07) * (1 + (m.lv - 1) * .16);
    const pickFree = () => { if (M[sel] && M[sel].to < 0) return; const f = M.findIndex(m => m.to < 0); if (f >= 0) sel = f; };
    return {
      L, M, open, rate, send(m, i) { M[m].to = i; L[i].by = m; A.note(m * 2, .1, .3); pickFree(); },
      down(x, y) {
        if (wait) return; const s = M.findIndex((m, i) => Math.hypot(slot(i)[0] - x, slot(i)[1] - y) < 34); if (s >= 0) { if (M[s].to < 0) { sel = s; A.note(s, .07, .2); } return true; }
        let b = -1, bd = 44; L.forEach((l, i) => { const d = Math.hypot(l.x - x, l.y - y); if (d < bd && open(i)) { bd = d; b = i; } }); if (b < 0) return; if (M[sel].to >= 0) { P.say('みんな出かけている', x, y - 20, C.paper, 14); return true; } this.send(sel, b); return true;
      },
      tick(d) {
        if (wait) return; T += d; P.tick(d);
        for (const m of M) { if (m.to < 0) continue; const l = L[m.to], dx = l.x - m.x, dy = l.y + 8 - m.y, q = Math.hypot(dx, dy), v = 74 + m.lv * 7; if (q > 4) { m.x += dx / q * Math.min(q, v * d); m.y += dy / q * Math.min(q, v * d); m.d = dx < 0 ? -1 : 1; m.mv = 1; continue; } m.mv = 0; l.w += rate(m, l) * d;
          if (l.w >= 1) { l.on = true; l.by = null; const match = m.k === l.k; m.to = -1; if (match) { m.lv++; P.say('速くなった', l.x, l.y - 40, K[m.k].c, 14); } lit++; P.burst(l.x, l.y - 14, C.lamp, 14); A.chord(lit % 6); pickFree();
            if ((lit === 5 || lit === 10) && lit < 14) { wait = true; api.ask('仲間が1人ふえる。だれを呼ぶ？', K.map(k => k.n), k => { M.push({k, x: l.x, y: l.y + 8, to: -1, lv: 1}); wait = false; pickFree(); }); } } }
        for (const l of L) if (l.on) l.lit = Math.min(1, l.lit + d * 2); return lit >= 14;
      },
      draw(g) {
        D.sky(g, '#122b39', '#1d4a50'); g.fillStyle = '#0f2932'; g.beginPath(); g.moveTo(0, 520); g.quadraticCurveTo(100, 492, 210, 515); g.quadraticCurveTo(320, 535, 400, 500); g.lineTo(400, 640); g.lineTo(0, 640); g.fill();
        for (const l of L) if (l.lit) D.glow(g, l.x, l.y, 100, l.lit * .75);
        for (const [a, b] of E) { const o = L[a].on && L[b].on, n = L[a].on || L[b].on; g.setLineDash(o ? [] : [3, 8]); D.line(g, o ? '#e6bd72' : n ? '#7b9b98' : '#31545b', o ? 4 : 2.5, L[a].x, L[a].y, L[b].x, L[b].y); } g.setLineDash([]);
        const m0 = M[sel];
        L.forEach((l, i) => { const o = open(i), k = l.on ? 1 : o ? 1 : .8; g.save(); g.translate(l.x, l.y); g.scale(k, k);
          D.poly(g, l.on ? '#8bab74' : o ? '#557a76' : '#29474d', 0, -17, 33, 0, 0, 17, -33, 0); D.poly(g, l.on ? '#5b7a50' : '#1c363c', -33, 0, 0, 17, 33, 0, 33, 6, 0, 23, -33, 6);
          if (l.on) { D.house(g, -8, 0, 21, i % 3, l.lit); D.tree(g, 14, 5, .7); } else { D.dot(g, '#0c2229', 0, -3, 14); shape(g, l.k, 0, -3, 7.5, o || l.by != null ? K[l.k].c : hex(K[l.k].c, '#29474d', .55)); }
          if (o && m0 && m0.to < 0) { g.globalAlpha = .55 + .4 * Math.sin(T * 6); g.strokeStyle = m0.k === l.k ? C.lamp : C.mist; g.lineWidth = m0.k === l.k ? 4 : 1.6; g.beginPath(); g.arc(0, -3, 19, 0, 7); g.stroke(); g.globalAlpha = 1; }
          if (!l.on && l.w > 0) { g.strokeStyle = C.lamp; g.lineWidth = 5; g.beginPath(); g.arc(0, -3, 19, -1.57, -1.57 + l.w * 6.28); g.stroke(); } g.restore(); });
        M.forEach((m, i) => D.person(g, m.x, m.y, .5, {c: K[m.k].c, dir: m.d, run: m.mv ? T * 11 : null}));
        M.forEach((m, i) => { const [x, y] = slot(i), a = m.to < 0; g.globalAlpha = a ? 1 : .4; D.rr(g, i === sel && a ? C.paper : '#21464f', x - 31, y - 38, 62, 80, 14); D.person(g, x - 7, y + 24, .78, {c: K[m.k].c}); shape(g, m.k, x + 15, y - 20, 7, K[m.k].c); for (let q = 0; q < Math.min(5, m.lv); q++) D.dot(g, i === sel && a ? C.ink : C.lamp, x + 15, y + 26 - q * 8, 2.4); g.globalAlpha = 1; });
        P.draw(g); D.text(g, lit + ' / 14', W / 2, 128, 28);
      },
      score: () => ({v: lit, s: lit >= 14 ? '14の土地ぜんぶに、灯がともった' : lit + 'の土地に、灯がともった', m: lit >= 14 ? Math.ceil(T) + '秒で、ぜんぶ' : ''}),
    };
  },
};

// ---- 4 手に入れる：同じ物を合わせて、上の物に ----
const ITEM = [
  ['ねじ', '車輪', '自転車', 'スクーター', '車', '赤いオープンカー'],
  ['れんが', 'かべ', '小屋', '家', '2階の家', '海の見える家'],
];
function item(g, k, lv, x, y, s = 1) {
  g.save(); g.translate(x, y); g.scale(s, s); const wheel = (a, b, r) => { D.dot(g, '#22343b', a, b, r); D.dot(g, '#c9d4d2', a, b, r * .45); };
  if (k === 0) {
    if (lv === 0) { D.line(g, '#8fa5aa', 6, -9, 9, 7, -7); D.poly(g, '#b8c8ca', 2, -13, 13, -2, 8, 3, -3, -8); }
    if (lv === 1) { wheel(0, 0, 17); D.line(g, '#c9d4d2', 1.5, -12, 0, 12, 0); D.line(g, '#c9d4d2', 1.5, 0, -12, 0, 12); }
    if (lv === 2) { for (const a of [-14, 14]) { g.strokeStyle = '#22343b'; g.lineWidth = 3; g.beginPath(); g.arc(a, 8, 9.5, 0, 7); g.stroke(); } D.line(g, C.blue, 3.4, -14, 8, -5, -7, 9, -7, 0, 8, -14, 8); D.line(g, C.blue, 3.4, 0, 8, -6, -11); D.line(g, C.blue, 3.4, 14, 8, 8, -13, 14, -14); D.line(g, C.ink, 4, -10, -12, -3, -12); }
    if (lv === 3) { wheel(-14, 12, 7.5); wheel(15, 12, 7.5); D.poly(g, '#e9b44c', -22, 6, -19, -5, -3, -5, 1, 6, 7, 6, 10, -14, 15, -14, 18, 6, 15, 11, -6, 11); D.line(g, C.ink, 4, -18, -7, -5, -7); D.line(g, C.ink, 3, 8, -17, 16, -17); D.dot(g, C.paper, 16, -8, 3); }
    if (lv === 4) { D.rr(g, C.blue, -25, -3, 50, 14, 5); D.poly(g, C.blue, -17, -2, -10, -15, 9, -15, 17, -2); D.poly(g, '#d5ecec', -12, -3, -7, -12, -1, -12, -1, -3); D.poly(g, '#d5ecec', 2, -3, 2, -12, 7, -12, 12, -3); wheel(-14, 11, 6.5); wheel(14, 11, 6.5); D.dot(g, C.lamp, 23, 2, 2.6); }
    if (lv === 5) { D.glow(g, 0, 0, 46, .7); D.poly(g, '#d93f35', -28, 9, -28, -1, -17, -5, -2, -4, 5, -5, 26, 0, 28, 9); D.line(g, '#d5ecec', 3, 4, -5, -1, -15); D.dot(g, C.ink, -9, -6, 4); D.line(g, '#f59a80', 2, -24, 1, 24, 2); wheel(-16, 10, 7); wheel(17, 10, 7); D.dot(g, C.lamp, 26, 3, 2.6); }
  } else {
    if (lv === 0) D.box(g, 0, 4, 14, 9, '#dc8468', '#9e4e39', '#c4694f');
    if (lv === 1) { for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) D.rr(g, (r + c) % 2 ? '#c4694f' : '#d87d62', -20 + c * 13 + (r % 2) * 3, -15 + r * 8, 12, 7, 1.5); }
    if (lv === 2) { D.box(g, 0, 7, 17, 13, '#fff', '#7f6148', '#a58160'); D.poly(g, '#5b7d6b', -20, -5, 0, 5, 0, -15); D.poly(g, '#79a08a', 20, -5, 0, 5, 0, -15); }
    if (lv === 3) D.house(g, 0, 10, 28, 1, .5);
    if (lv === 4) D.house(g, 0, 14, 29, 2, .7);
    if (lv === 5) { D.glow(g, 0, 0, 46, .7); D.poly(g, C.blue, -27, 13, 0, 26, 27, 13, 0, 0); D.box(g, -2, 9, 19, 14, C.sand, '#d3cbb8', '#fbf6e8'); D.box(g, 4, -6, 13, 13, '#f4e3b4', '#d3cbb8', '#fbf6e8'); D.poly(g, C.lamp, 6, -5, 15, -9.5, 15, -16, 6, -11.5); D.poly(g, C.lamp, 2, 14, 14, 8, 14, 0, 2, 6); D.tree(g, -19, 12, .7); }
  }
  g.restore();
}
GAMES.have = {
  nm: '手に入れる', desc: '拾って、合わせて、車と家まで', hint: '「拾う」で集め、同じ物どうしを重ねる', time: 60,
  make() {
    const P = new Pops(), N = 5, Q = 68, X0 = 30, Y0 = 158, B = Array(25).fill(null), top = [-1, -1]; let T = 0, drag = null, sel = -1, cnt = 0, press = 0, fresh = null;
    const pos = i => [X0 + (i % N + .5) * Q, Y0 + ((i / N | 0) + .5) * Q], at = (x, y) => { const a = Math.floor((x - X0) / Q), b = Math.floor((y - Y0) / Q); return a >= 0 && b >= 0 && a < N && b < N ? b * N + a : -1; };
    const seen = (k, lv) => { if (lv > top[k]) { top[k] = lv; if (lv > 1) { fresh = {k, lv, t: 0}; A.chord(lv + 2); } } };
    const same = (a, b) => a !== b && B[a] && B[b] && B[a].k === B[b].k && B[a].lv === B[b].lv && B[a].lv < 5;
    const O = {
      B, pick() { press = 1; const f = B.map((b, i) => b ? -1 : i).filter(i => i >= 0); if (!f.length) { P.say('いっぱい。合わせよう', W / 2, 545, C.paper, 15); return; } const i = f[rnd(f.length)], r = Math.random(); cnt++; B[i] = {k: rnd(2), lv: r < .06 ? 2 : r < .3 ? 1 : 0, t: 0}; seen(B[i].k, B[i].lv); A.note(cnt % 3, .05, .15); },
      join(a, b) { if (!same(a, b)) return false; const o = B[b]; B[a] = null; o.lv++; o.t = 0; const [x, y] = pos(b); P.burst(x, y, o.lv > 3 ? C.coral : C.lamp, 8 + o.lv * 3); A.note(o.lv * 2, .12, .6); seen(o.k, o.lv); return true; },
      down(x, y) { if (y > 530 && x > 90 && x < 310) { O.pick(); return true; } const i = at(x, y); if (i < 0) return; if (sel >= 0 && O.join(sel, i)) { sel = -1; return true; } if (B[i]) { drag = {i, x, y, x0: x, y0: y}; sel = i; } else if (sel >= 0) { B[i] = B[sel]; B[sel] = null; sel = -1; } return true; },
      move(x, y) { if (drag) { drag.x = x; drag.y = y; } },
      up(x, y) { if (!drag) return; const i = at(drag.x, drag.y), f = drag.i, mv = Math.hypot(drag.x - drag.x0, drag.y - drag.y0) > 14; drag = null; if (!mv) return; sel = -1; if (i < 0 || i === f) return; if (!O.join(f, i)) { const t = B[i]; B[i] = B[f]; B[f] = t; } },
      tick(d) { T += d; P.tick(d); press = Math.max(0, press - d * 6); for (const b of B) if (b) b.t = Math.min(1, b.t + d * 5); if (fresh && (fresh.t += d) > 1.5) fresh = null; return top[0] === 5 && top[1] === 5; },
      draw(g) {
        D.sky(g, '#2b6670', '#e8b98a'); D.rr(g, '#12303899', X0 - 6, Y0 - 6, Q * N + 12, Q * N + 12, 16);
        const h = drag ? drag.i : sel;
        for (let i = 0; i < 25; i++) { const [x, y] = pos(i), hot = h >= 0 && same(h, i); D.rr(g, hot ? '#ffd07a' : i === sel ? '#f2ecdc' : (i % 2 ? '#e3dcc6cc' : '#ece5d2cc'), x - 31, y - 31, 62, 62, 10); }
        for (let i = 0; i < 25; i++) if (B[i] && !(drag && drag.i === i)) { const [x, y] = pos(i), b = B[i]; item(g, b.k, b.lv, x, y, .3 + .7 * b.t + Math.sin(b.t * 3.14) * .3); }
        if (drag && B[drag.i]) item(g, B[drag.i].k, B[drag.i].lv, drag.x, drag.y - 14, 1.25);
        for (const k of [0, 1]) { const x = k ? 300 : 100; const t = Math.max(0, top[k]); item(g, k, t, x - 42, 118, .8); D.text(g, top[k] < 0 ? '―' : ITEM[k][t], x - 12, 118, t > 4 ? 13 : 15, C.paper, 'left'); }
        D.rr(g, C.deep, 100, 536, 200, 74, 20); D.rr(g, C.coral, 100, 530 + press * 6, 200, 70, 20); D.text(g, '拾う', W / 2, 565 + press * 6, 25);
        P.draw(g); if (fresh) { g.globalAlpha = Math.min(1, (1.5 - fresh.t) * 3); D.rr(g, '#0c2229ee', 80, 250, 240, 168, 22); item(g, fresh.k, fresh.lv, W / 2, 322, 2 + Math.max(0, .4 - fresh.t)); D.text(g, ITEM[fresh.k][fresh.lv], W / 2, 390, 20, C.lamp); g.globalAlpha = 1; }
      },
      score: () => (fresh = null, {v: (top[0] + 1) + (top[1] + 1), s: ITEM[0][Math.max(0, top[0])] + 'と、' + ITEM[1][Math.max(0, top[1])] + 'を手に入れた'}),
    };
    return O;
  },
};
