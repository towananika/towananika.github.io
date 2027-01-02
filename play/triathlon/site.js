// 道、住居、商業の部品が、どこに置けるか（画面なし。node でも動く）。使うのはキャラとAIで、遊ぶ人のボタンはない（本人「キャラが作るから」）
// 地図の高さ、川、土地の使い方、道から決める。数字は案。大水の線だけは町の決まり（5.6m）
(function (root) {
  'use strict';
  const FLOOD = 5.6, FREE = 1, SEA = 1, FAR = 700, WALK = 400, STEP = 10, WET = 9, QUIET = 60; // WET は田に水を引ける高さ、QUIET は作業場を家からはなす広さ（案）。 FREE は大水の線からの余り。WALK は歩いて5分の輪
  // 作業時間（本人「傾斜によるコストを適用する。」「現実のようにいつも」）。数字は共有フォルダの economy/工事の費用.json（版1）の写し。根拠はそちらにある
  // 道：新しく作ると、人だけで100mに22時間（はば1.8m）。坂の倍率は、道を横切る向きの坂。建物は、敷地の坂。30%より急な所には作らない
  const ROAD = .22, LANE = ROAD * .67, CUT = [[.03, 1], [.08, 1.6], [.15, 2.4], [.3, 4]], LOT = [[.03, 1], [.08, 1], [.15, 1.1], [.3, 1.3]], times = (g, t) => { const k = t.find((v) => g <= v[0] + 1e-9); return k ? k[1] : 0; };
  const UP = .08, MAX = .12, RUN = 3; // 道の進む向きの坂：荷車が通れる8%まで。続けて30m（RUN×10m）までなら12%まで（案）
  const FLAT = .03, GENTLE = .08; // 家と店は平地（坂3%まで）を必ず先に。なければ8%まで。山には建てない（本人「山にはコストがかかるので、つかえる平地を使うように」）
  const inPoly = (p, x, y) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > y) !== (p[j][1] > y) && x < (p[j][0] - p[i][0]) * (y - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
  const ck = (x, y) => Math.round(x / STEP) * 4096 + Math.round(y / STEP);
  // g: 地図からもらう物 { h(x,y), kawa, use, plan, lots, fields, parts, roads }、base: 町の中心
  // far：中心から調べる広さ（m）。遠い道をさがす時だけ大きくする
  function site(g, base, far) {
    far = far || FAR; const near0 = (x, y) => Math.hypot(x - base[0], y - base[1]) < 36, near = (x, y) => Math.hypot(x - base[0], y - base[1]) < far, H = new Map(), h = (x, y) => { const k = ck(x, y); let v = H.get(k); if (v === undefined) H.set(k, v = g.h(x, y)); return v; };
    const use = new Map(), keep = [], next = [], field = new Set(), wet = new Map();
    for (const [c, x, y, n] of (g.use && g.use.r) || []) for (let i = 0; i < n; i++) if (near(x + i * STEP, y)) use.set(ck(x + i * STEP, y), c);
    for (const a of (g.use && g.use.a) || []) if (a.k === 6) keep.push(a.p);
    for (const z of g.plan || []) for (const u of z.u || []) for (const p of u.p || []) if (p.length > 2 && p.some((q) => near(q[0], q[1]))) { if (/水をきれい|残す|柿|公園|広場/.test(u.n)) keep.push(p); else if (/家/.test(u.n)) next.push(p); }
    for (const f of g.fields || []) for (const [x, y, n] of f.r) for (let i = 0; i < n; i++) field.add(ck(x + i * STEP, y));
    for (const l of g.kawa || []) for (let i = 1; i < l.length; i++) { const a = l[i - 1], b = l[i]; if (!near(a[0], a[1]) && !near(b[0], b[1])) continue; const n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 5) || 1; for (let t = 0; t <= n; t++) { const k = ck(a[0] + (b[0] - a[0]) * t / n, a[1] + (b[1] - a[1]) * t / n); wet.set(k, Math.max(wet.get(k) || 0, a[3] < 0 ? 99 : a[3] || 1)); } }
    const ring = (x, y, r, f) => { for (let i = -r; i <= r; i += STEP) for (let j = -r; j <= r; j += STEP) if (Math.hypot(i, j) <= r + 1 && f(x + i, y + j)) return true; return false; };
    const roads = [], road = new Set(); for (const l of g.roads || []) for (let i = 0; i < l.p.length; i++) { const a = l.p[i - 1] || l.p[i], b = l.p[i], n = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 6) || 1; for (let t = 1; t <= n; t++) { const x = a[0] + (b[0] - a[0]) * t / n, y = a[1] + (b[1] - a[1]) * t / n; if (near(x, y)) { roads.push([x, y]); road.add(ck(x, y)); } } }
    const toRoad = (x, y) => { let d = 1e9, p = null; for (const q of roads) { const e = Math.hypot(q[0] - x, q[1] - y); if (e < d) { d = e; p = q; } } return { d, p }; };
    const wells = (g.parts || []).filter((p) => p[0] === 'pump' || p[0] === 'wash'), isKept = (x, y) => use.get(ck(x, y)) === 6 || keep.some((p) => inPoly(p, x, y)), isWet = (x, y) => wet.has(ck(x, y)) || h(x, y) < SEA;
    // 置けない理由。置けるなら ''。kind は土地の使い方の番号（1 住居、2 商業、3 工業、4 畑、5 公共、6 公園、8 田）。o.homes は家のある所
    const tilt = (x, y, r) => { const v = [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]].map(([i, j]) => h(x + i, y + j)); return (Math.max(...v) - Math.min(...v)) / (2 * r); };
    function why(x, y, r, kind, o) {
      if (isWet(x, y) || ring(x, y, r, isWet)) return 'river';
      let a = 1e9, b = -1e9; for (const [i, j] of [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r]]) { const v = h(x + i, y + j); a = Math.min(a, v); b = Math.max(b, v); }
      if (kind === 8) { if (a < SEA + 1) return 'river'; if (b > WET) return 'dry'; } else if (a < FLOOD + FREE) return 'flood'; if (!times((b - a) / (2 * r), LOT)) return 'steep';
      if (isKept(x, y) || wells.some((p) => Math.hypot(p[1] - x, p[2] - y) < 30)) return 'keep';
      const c = use.get(ck(x, y)); if (c === 7) return 'ai'; if (c === 3 && kind !== 3) return 'work'; if (c === 4 && kind !== 4 && kind !== 8 || ring(x, y, r, (u, v) => field.has(ck(u, v))) || (g.lots || []).some((l) => inPoly(l.p, x, y))) return 'field';
      if (kind === 3 && o && (o.homes || []).some((p) => Math.hypot(p[0] - x, p[1] - y) < QUIET)) return 'noise'; return '';
    }
    // いい場所をさがす。at があれば、そのまわり within m の中だけ。見つからない時は { why: いちばん多かった理由 }
    function find(kind, r, o) {
      const c = [], all = {}, R = o.at ? o.within || 70 : WALK, [X, Y] = o.at || base, late = (w) => { all[w] = (all[w] || 0) + 1; };
      for (let x = Math.round((X - R) / STEP) * STEP; x <= X + R; x += STEP) for (let y = Math.round((Y - R) / STEP) * STEP; y <= Y + R; y += STEP) {
        const d = Math.hypot(x - X, y - Y); if (d > R || near0(x, y)) continue; const w = why(x, y, r, kind, o); if (w) { late(w); continue; } const g1 = tilt(x, y, r), flat = g1 <= FLAT; if (g1 > GENTLE) { late('hill'); continue; } const q = toRoad(x, y); if (q.d > 90) { late('far'); continue; }
        const m = times(g1, LOT), u = use.get(ck(x, y)), fit = u === (kind === 8 ? 4 : kind) || kind === 1 && next.some((p) => inPoly(p, x, y)); c.push({ x, y, d, q, fit, flat, g: g1, m, s: d * (o.at ? .35 : .3) + Math.abs(q.d - r - 8) * 1.2 + (fit ? 0 : 30) + (kind === 3 && u === 1 ? 150 : 0) });
      }
      c.sort((a, b) => b.flat - a.flat || a.s - b.s); for (const k of c) { if (o.busy && o.busy(k.x, k.y, r)) { late('busy'); continue; } const lane = link(k, r); if (!lane) { late('far'); continue; } return { x: k.x, y: k.y, l: lane, road: Math.round(k.q.d), up: +(h(k.x, k.y) - FLOOD).toFixed(0), fit: k.fit, g: k.g, m: k.m }; }
      return { why: Object.keys(all).sort((a, b) => all[b] - all[a])[0] || 'far' };
    }
    // 建物の戸口から、いちばん近い道までの小道
    function link(k, r) { const d = k.q.d, p = k.q.p, e = Math.min(d - 1, r * .7); const a = [k.x + (p[0] - k.x) * e / d, k.y + (p[1] - k.y) * e / d]; for (let t = 0; t <= 1; t += .1) if (isWet(a[0] + (p[0] - a[0]) * t, a[1] + (p[1] - a[1]) * t)) return null; return [[+p[0].toFixed(1), +p[1].toFixed(1)], [+a[0].toFixed(1), +a[1].toFixed(1)]]; }
    // 道を横切る向きの坂。(i, j) は道の向き
    const cross = (x, y, i, j) => { const L = Math.hypot(i, j) || 1, u = -j / L * 6, v = i / L * 6; return Math.abs(g.h(x + u, y + v) - g.h(x - u, y - v)) / 12; }, cuts = new Map(), cutAt = (x, y, i, j) => { const k = ck(x, y) + ':' + i + ',' + j; let v = cuts.get(k); if (v === undefined) cuts.set(k, v = times(cross(x, y, i, j), CUT)); return v; };
    // 沢をわたる所（本人「川をわたる道は現実も同じく、こすとがかかる」）。はば18mまで。数字は 工事の費用.json（版3）の「川をわたる」の写し（推定）
    // 石の渡り：作る 4×はば、10年の手入れとかけかえもふくめて 8×はば+10。遠回りの道とくらべるのは、この10年分
    const ford = (x, y) => { const w = wet.get(ck(x, y)); return w && w <= 18 && h(x, y) >= SEA ? Math.max(2, w) : 0; }, ten = (w) => (8 * w + 10) / ROAD;
    // 道を引く：川と急な坂、畑、残す所、建物をよけ、今ある道はなるべくそのまま使う。from がなければ、今ある道のどこからでも
    function route(from, to, o) {
      // ますの番号に、8%をこえた坂が何m続いているか（0〜RUN）を付けて数える
      const Q = 4, S = ck(to[0], to[1]) * Q, at = (k) => { const y = ((k % 4096) + 4096 + 2048) % 4096 - 2048; return [(k - y) / 4096 * STEP, y * STEP]; }, goal = from && ck(from[0], from[1]), cost = new Map([[S, 0]]), prev = new Map(), heap = [[0, S]], done = new Set();
      const push = (v) => { let i = heap.push(v) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= v[0]) break; heap[i] = heap[p]; i = p; } heap[i] = v; }, pop = () => { const t = heap[0], v = heap.pop(); if (heap.length) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= heap.length) break; if (c + 1 < heap.length && heap[c + 1][0] < heap[c][0]) c++; if (heap[c][0] >= v[0]) break; heap[i] = heap[c]; i = c; } heap[i] = v; } return t; };
      const fulls = new Map(), full = (n, x, y) => { let v = fulls.get(n); if (v === undefined) fulls.set(n, v = !!(o && o.busy && o.busy(x, y, 3))); return v; };
      let end = null; while (heap.length) {
        const [c, kq] = pop(); if (done.has(kq)) continue; done.add(kq); const k = Math.floor(kq / Q), ran = kq - k * Q; if (from ? k === goal : road.has(k)) { end = kq; break; } const [x, y] = at(k), z = h(x, y);
        for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1], [2, 1], [1, 2], [-2, 1], [-1, 2], [2, -1], [1, -2], [-2, -1], [-1, -2]]) {
          const X = x + i * STEP, Y = y + j * STEP, n = ck(X, Y); if (!near(X, Y)) continue;
          if (n !== goal && isWet(X, Y) && !road.has(n)) { const w = o && o.dry ? 0 : ford(X, Y); for (let m = 2; w && m < 4; m++) { const u = x + i * STEP * m, v = y + j * STEP * m, e = ck(u, v); if (!near(u, v)) break; if (isWet(u, v)) { if (ford(u, v)) continue; break; } const D = Math.hypot(u - x, v - y), cost1 = c + D + ten(w); if (Math.abs(h(u, v) - z) / D <= UP && !done.has(e * Q) && cost1 < (cost.has(e * Q) ? cost.get(e * Q) : 1e9)) { cost.set(e * Q, cost1); prev.set(e * Q, kq); push([cost1, e * Q]); } break; } continue; }
          if (isWet(x + i * 5, y + j * 5) && !(road.has(n) && road.has(k))) continue;
          const L = Math.hypot(i, j) * STEP, grade = Math.abs(h(X, Y) - z) / L, on = road.has(n) && road.has(k), hard = !on && grade > UP + 1e-9, r = hard ? ran + Math.round(L / STEP) : 0; if (!on && grade > MAX + 1e-9 || r > RUN) continue;
          const t = on ? 1 : cutAt(x + i * 5, y + j * 5, i, j), nq = n * Q + r; if (!t || done.has(nq)) continue;
          const v = c + L * (on ? (o && o.fresh ? .9 : .4) : t + (hard ? 3 : 0) + (field.has(n) || isKept(X, Y) ? 6 : 0) + (n !== goal && !road.has(n) && full(n, X, Y) ? 8 : 0)); if (v < (cost.has(nq) ? cost.get(nq) : 1e9)) { cost.set(nq, v); prev.set(nq, kq); push([v, nq]); }
        }
      }
      if (end === null) return null; const p = []; for (let k = end; k !== undefined; k = prev.get(k)) p.push(Math.floor(k / Q));
      // 新しく引く所だけを線にする（はしの、今ある道と重なる所は引かない）
      let fresh = 0, total = 0, steep = 0, work = 0, i0 = -1, i1 = -1; for (let i = 1; i < p.length; i++) { const a = at(p[i - 1]), b = at(p[i]), L = Math.hypot(b[0] - a[0], b[1] - a[1]); total += L; if (!(road.has(p[i - 1]) && road.has(p[i]))) { if (i0 < 0) i0 = i - 1; i1 = i; const k = Math.abs(h(b[0], b[1]) - h(a[0], a[1])) / L; fresh += L; steep = Math.max(steep, k); work += L * ROAD * (cutAt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (b[0] - a[0]) / STEP, (b[1] - a[1]) / STEP) || 4); } }
      const over = []; for (let i = 1; i < p.length; i++) if (!(road.has(p[i - 1]) && road.has(p[i]))) { const a = at(p[i - 1]), b = at(p[i]), L = Math.hypot(b[0] - a[0], b[1] - a[1]); let w = 0, m = null; for (let t = .1; t < .95; t += .1) { const q = ford(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t); if (q > w) { w = q; m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; } } if (w && L > STEP * 1.9 && isWet((a[0] + b[0]) / 2, (a[1] + b[1]) / 2)) { const e = Math.min(L / 2, w / 2 + 1), u = (b[0] - a[0]) / L * e, v = (b[1] - a[1]) / L * e; over.push({ w: +w.toFixed(1), l: [m[0] - u, m[1] - v, m[0] + u, m[1] + v].map((z) => +z.toFixed(1)) }); } }
      const line = i0 < 0 ? null : p.slice(i0, i1 + 1).map(at); if (line) for (const k of [0, line.length - 1]) { const q = toRoad(line[k][0], line[k][1]); if (q.d < 12) line[k] = q.p; }
      return { l: line ? smooth(line) : null, fresh: Math.round(fresh), total: Math.round(total), steep, work: Math.round(work), over };
    }
    // かどを丸める（端はそのまま）。記録を小さくするため、点は小数1けた
    function smooth(l) { let p = l; for (let n = 0; n < 2; n++) { p = p.map((q, i) => (i && i < p.length - 1 ? [(p[i - 1][0] + q[0] * 2 + p[i + 1][0]) / 4, (p[i - 1][1] + q[1] * 2 + p[i + 1][1]) / 4] : q)); } while (p.length > 40) p = p.filter((_, i) => i % 2 === 0 || i === p.length - 1); return p.map((q) => [+q[0].toFixed(1), +q[1].toFixed(1)]); }
    // まっすぐな線を作ると：why は作れない理由（'river' 川、'steep' 急。作れるなら ''）、g いちばん急な坂、work 作業時間、len 長さ
    function straight(a, b) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(L / STEP), d = L / n, o = { why: '', g: 0, work: 0, len: Math.round(L) }; let z = h(a[0], a[1]), run = 0; for (let i = 1; i <= n; i++) { const x = a[0] + (b[0] - a[0]) * i / n, y = a[1] + (b[1] - a[1]) * i / n, v = h(x, y), g = Math.abs(v - z) / d, t = cutAt(x, y, b[0] - a[0], b[1] - a[1]); if (i < n && isWet(x, y)) o.why = 'river'; o.g = Math.max(o.g, g); run = g > UP + 1e-9 ? run + d : 0; if (!o.why && (!t || g > MAX + 1e-9 || run > RUN * STEP + 1)) o.why = 'steep'; o.work += d * ROAD * t; z = v; } o.work = Math.round(o.work); return o; }
    return { h, why, find, route, straight, toRoad, LANE };
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = site; else root.TRI_SITE = site;
})(typeof window !== 'undefined' ? window : globalThis);
