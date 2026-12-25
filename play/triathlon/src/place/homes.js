// いまの住まいの型：戸建て（日本・韓国・台湾の新しい家）と、低層の共用住宅（アパート・マンション・ヴィラ）。K＝place/kit.js の道具
// 決まり：色は 地・さし色・黒い線 の3つまで。窓は上下の列をそろえ、わくは細く暗い。1階の高さは約2.9m、手すりは1.1m、ベランダの奥行きは約1.1m
'use strict';
import { rod, cyl, disc } from '../map/parts.js';
import { tint } from '../map/net.js';

export function homes(F, D, S, R, mid, Q, K) {
  const { box, pane, face, fade, mix, pick, roof } = K, FL = 2.9;
  const room = (k) => { const on = Q() < S.lit * (k || 1); return [on, on ? S.room[Q() * S.room.length | 0] : S.glass2]; };
  let sash = S.black, blind = 0; // 窓わくの色（黒・うす灰・白の順に多い）と、引き違い窓のシャッターの箱（戸建ての約半分）
  // 窓：細い暗いわく。wide なら引き違い（まん中に1本）、lace なら内がわのカーテン
  function win(m, x, y, w, h, o = {}) { const [on, c] = room(o.k), e = o.e || 0; pane(mid, m, x, y - 0.05, w + 0.1, h + 0.1, 0.03 + e, sash); pane(mid, m, x, y, w, h, 0.05 + e, c, 0, on); if (w > 1.3) { pane(D, m, x, y, 0.045, h, 0.07 + e, sash); if (blind && !o.k) { box(mid, (a, b, k = 0) => m(a, b, 0.09 + e + k), x, y + h + 0.05, 0, w + 0.24, 0.27, 0.16, sash, { under: 1 }); for (const q of [-1, 1]) pane(D, m, x + q * (w / 2 + 0.08), y - 0.02, 0.07, h + 0.08, 0.1 + e, sash); } } else if (h > 0.9 && w > 0.5) pane(D, m, x + w * 0.38, y + h * 0.42, 0.03, 0.16, 0.08 + e, S.sash); if (o.lace && w > 1) for (const s of [-1, 1]) pane(D, m, x + s * w * 0.38, y, w * 0.2, h, 0.06 + e, on ? S.room[1] : S.lace, 0, on); }
  // 出っぱった板（さし色の壁）。返り＝その面の上に描くための座標
  function slab(M, z, x, y, w, h, e, c) { box(F, M, x, y, z + e / 2 - 0.02, w, h, e + 0.04, c, { under: 1 }); return (a, b, k = 0) => M(a, b, z + e + k); }
  const seams = (m, W, H, c) => { for (let y = 0.9; y < H - 0.2; y += 0.9) pane(D, m, 0, y, W, 0.018, 0.012, tint(c, -0.09)); };
  // 玄関：木目か黒の戸・細いガラス・うすいひさし・足もとの灯
  function entry(M, m, x, z, wood) { pane(mid, m, x, 0.1, 1.42, 2.38, 0.03, S.black); pane(mid, m, x - 0.17, 0.12, 0.96, 2.32, 0.05, wood); pane(mid, m, x + 0.49, 0.12, 0.28, 2.32, 0.05, S.room[1], 0, !S.day); rod(D, m(x + 0.2, 0.8, 0.1), m(x + 0.2, 1.7, 0.1), 0.02, S.sash, 0, 4); box(mid, M, x, 2.62, z + 0.55, 2.2, 0.12, 1.1, S.black, { under: 1 }); pane(mid, (a, b) => M(a, 2.61, z + b), x, 0.3, 0.3, 0.3, 0, S.room[1], 0, 1); box(mid, M, x, -0.3, z + 0.55, 2.1, 0.42, 1.1, S.conc); }
  // ベランダ：床の板と、手すり（0 壁と同じ・1 くもりガラス・2 たての格子）
  function deck(M, x, y, z, w, dep, kind, c, o = {}) {
    box(F, M, x, y - 0.2, z + dep / 2, w, 0.2, dep, o.slab || S.white, { under: 1 }); const h = 1.1, Z = z + dep - 0.05, col = kind === 1 ? S.frost : c, side = [[x - w / 2 + 0.03, 1], [x + w / 2 - 0.03, 1]];
    if (kind < 2) { box(F, M, x, y - (kind ? -0.08 : 0.22), Z, w, h - (kind ? 0.12 : -0.22), 0.08, col); for (const [u] of side) box(F, M, u, y - (kind ? -0.08 : 0.22), z + dep / 2, 0.07, h - (kind ? 0.12 : -0.22), dep, col); box(mid, M, x, y + h - 0.02, Z, w + 0.04, 0.06, 0.12, kind ? S.sash : S.black); }
    else { for (const b of [0.1, h - 0.04]) box(mid, M, x, y + b, Z, w, 0.05, 0.05, S.black); const n = Math.max(3, Math.round(w / 0.22)); for (let i = 0; i <= n; i++) pane(mid, (a, b) => M(a, b, Z), x - w / 2 + w * i / n, y + 0.1, 0.035, h - 0.1, 0, S.black); }
  }
  const unit = (M, x, y, z, c) => { box(mid, M, x, y, z, 0.76, 0.55, 0.28, fade(S.white, R() * 0.4), { under: 1 }); disc(D, (a, b) => M(x - 0.12 + a, y + 0.28 + b, z + 0.15), 0.2, 10, S.dark); };
  const laundry = (M, x, y, z, w) => { rod(D, M(x - w / 2, y + 1.85, z), M(x + w / 2, y + 1.85, z), 0.018, S.metal, 0, 3); for (let a = -w / 2 + 0.2; a < w / 2 - 0.4; a += 0.55) { if (R() < 0.3) continue; const l = 0.45 + R() * 0.4; pane(mid, (u, v) => M(u, v, z), x + a + 0.2, y + 1.84 - l, 0.42, l, 0, pick(S.cloth)); } };
  // 太陽光の板：屋根の面にそって
  const solar = (P, n) => { for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const a = (i + 0.04) / n, b = (i + 0.96) / n, c = j / 2 + 0.02, d = j / 2 + 0.48; F.fc = S.solar; F.quad(P(a, c), P(b, c), P(b, d), P(a, d)); F.fc = null; } };
  // 片流れの屋根。dir 1 なら前が高い
  function mono(M, w, d, H, dir, c, wall, panels) { const r = Math.min(1.5, 0.15 * d), e = 0.32, t = 0.2, y = (z) => H + r * (0.5 + dir * z / d), X = w / 2 + e, Z = d / 2 + e, q = (x, z, k = 0) => M(x, y(z) + 0.02 + k, z), lo = [q(-X, Z), q(X, Z), q(X, -Z), q(-X, -Z)], up = [q(-X, Z, t), q(X, Z, t), q(X, -Z, t), q(-X, -Z, t)];
    F.fc = c; F.quad(...up); F.fc = tint(c, -0.3); F.quad(...lo); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; F.quad(lo[i], lo[j], up[j], up[i]); } F.fc = wall; F.quad(M(-w / 2, H, dir * d / 2), M(w / 2, H, dir * d / 2), M(w / 2, H + r, dir * d / 2), M(-w / 2, H + r, dir * d / 2)); for (const s of [-1, 1]) F.tri(M(s * w / 2, H, d / 2), M(s * w / 2, H, -d / 2), M(s * w / 2, H + r, dir * d / 2)); F.fc = null;
    for (let i = 1; i < w / 0.9; i++) { const x = -X + i * 0.9; D.fc = tint(c, 0.14); D.quad(q(x, Z, t + 0.03), q(x + 0.05, Z, t + 0.03), q(x + 0.05, -Z, t + 0.03), q(x, -Z, t + 0.03)); D.fc = null; }
    if (panels) solar((a, b) => q((a - 0.5) * w * 0.8, (b - 0.5) * d * 0.62, t + 0.09), Math.max(2, Math.round(w * 0.8 / 1.7))); K.lie(M, 0, 0, w / 2, d / 2, y(-d / 2) + t, y(d / 2) + t); return H + r + t; }
  // 陸屋根：立ち上がりと、暗い笠木
  function cube(M, w, d, H, wall) { const p = 0.42; box(F, M, 0, H, 0, w, p, d, wall, { open: 1 }); F.fc = S.black; const X = w / 2 + 0.05, Z = d / 2 + 0.05; for (const [x, z, a, b] of [[0, Z - 0.08, X * 2, 0.18], [0, 0.08 - Z, X * 2, 0.18], [X - 0.08, 0, 0.18, Z * 2], [0.08 - X, 0, 0.18, Z * 2]]) box(F, M, x, H + p, z, a, 0.09, b, S.black, { under: 1 }); F.fc = tint(S.conc, -0.08); F.quad(M(-w / 2, H + 0.12, d / 2), M(w / 2, H + 0.12, d / 2), M(w / 2, H + 0.12, -d / 2), M(-w / 2, H + 0.12, -d / 2)); F.fc = null; K.lie(M, 0, 0, w / 2, d / 2, H + 0.12, H + 0.12); return H + p; }

  // 1軒の色と形。同じ家の、はなれや出っぱりにも使う
  const look = () => { const dark = R() < 0.2, wall = pick(dark ? S.newDark : S.newWalls); return { wall, sub: pick(dark ? S.newWoods : R() < 0.55 ? S.newDark : S.newWoods), door: R() < 0.8 ? pick(S.newWoods) : R() < 0.5 ? S.black : S.sash, sash: ((k) => (k < 0.46 ? S.black : k < 0.78 ? S.sashGray : S.white))(R()), blind: R() < 0.53, top: pick(S.newRoofs), roof: ['mono', 'cube', 'mono', 'gable'][R() * 4 | 0], face: R() * 3 | 0, side: R() < 0.5 ? -1 : 1, rail: R() * 3 | 0, dir: R() < 0.5 ? 1 : -1 }; };

  // 戸建て。返り＝壁の高さ
  function modern(M, o) {
    const { w, d, open } = o, T = o.look; sash = T.sash; blind = T.blind; const wall = fade(T.wall, o.age * 0.3), two = o.main ? o.h > 4.6 && w * d > 24 : o.h > 5, H = two ? Math.max(5.6, Math.min(o.h, 6.2)) : Math.max(2.7, Math.min(o.h, 3.3)), fs = face(M, w, d), Z = d / 2; box(F, M, 0, -0.6, 0, w, H + 0.6, d, wall, { open: 1 });
    fs.forEach((m, k) => { if (open[k]) { const W = k % 2 ? d : w; pane(mid, m, 0, -0.6, W + 0.03, 0.85, 0.015, tint(S.conc, -0.12)); seams(m, W, H, wall); } });
    // 正面
    if (open[0]) { const m = fs[0], s = T.side, f = o.main ? T.face : 3, big = Math.min(2.6, w * 0.38);
      if (f === 0) { // さし色の縦の帯に玄関と細い窓、となりに大きな窓とベランダ
        const aw = Math.max(1.9, w * 0.34), x = s * (w / 2 - aw / 2), n = slab(M, Z, x, -0.5, aw, H + 0.5 + (T.roof === 'cube' ? 0.42 : 0), 0.16, T.sub), x2 = -s * aw / 2, W2 = w - aw; entry(M, n, x, Z + 0.16, T.door); if (two) for (const e of aw > 2.6 ? [-0.55, 0, 0.55] : [-0.35, 0.35]) win(n, x + e, 3.5, 0.34, 1.75); win(m, x2, 0.35, Math.min(big, W2 - 0.8), 1.95, { lace: 1 }); if (two) { win(m, x2, FL + 0.25, Math.min(big, W2 - 0.9), 1.95, { lace: 1 }); if (o.room[0]) { deck(M, x2, FL + 0.1, Z, W2 - 0.5, 1.1, T.rail, T.rail ? T.sub : wall); if (R() < 0.4) laundry(M, x2, FL + 0.1, Z + 0.55, W2 - 1.2); } } }
      else if (f === 1 && two) { // 2階がせり出し、下は暗い色
        const e = o.room[0] ? 0.8 : 0.16, n = slab(M, Z, 0, FL - 0.1, w, H - FL + 0.1 + (T.roof === 'cube' ? 0.42 : 0), e, wall), g = slab(M, Z, 0, -0.5, w - 0.04, FL + 0.4, 0.04, T.sub); entry(M, g, s * (w / 2 - 1.2), Z + 0.04, T.door); win(g, -s * w * 0.18, 0.35, big, 1.95, { lace: 1 }); const c = Math.max(2, Math.round(w / 2.6)); for (let i = 0; i < c; i++) win(n, -w / 2 + (i + 0.5) * w / c, i % c === (s > 0 ? 0 : c - 1) ? 3.35 : 3.9, i % c === (s > 0 ? 0 : c - 1) ? 1.65 : 0.62, i % c === (s > 0 ? 0 : c - 1) ? 1.7 : 0.62, { lace: 1 }); if (e > 0.5) pane(mid, (a, b) => M(a, FL - 0.11, Z + b), s * (w / 2 - 1.2), 0.25, 0.25, 0.25, 0, S.room[1], 0, 1); }
      else if (f < 3) { // すっきりした箱：上下の列をそろえた窓と、木の板の玄関まわり
        const aw = Math.min(2.7, w * 0.4), x = s * (w / 2 - aw / 2 - 0.35), n = slab(M, Z, x, -0.5, aw, 3.1, 0.08, T.door), c = Math.max(1, Math.round((w - aw - 0.6) / 1.9)); entry(M, n, x, Z + 0.08, T.door === S.black ? S.sash : S.black); for (let i = 0; i < c; i++) { const u = -s * (w / 2 - 0.35 - (i + 0.5) * (w - aw - 0.7) / c); win(m, u, 0.5, 0.75, 1.85); if (two) win(m, u, 3.45, 0.75, 1.75); } if (two) win(m, x, 3.45, 1.65, 1.75, { lace: 1 }); }
      else { const c = Math.max(1, Math.floor(w / 3)); for (let i = 0; i < c; i++) { win(m, -w / 2 + (i + 0.5) * w / c, 0.9, Math.min(1.5, w / c - 0.5), 1.2); if (two) win(m, -w / 2 + (i + 0.5) * w / c, 3.8, Math.min(1.5, w / c - 0.5), 1.1); } } }
    // 横と後ろ：小さい窓を、上下そろえて
    for (const k of [1, 2, 3]) if (open[k]) { const m = fs[k], W = k % 2 ? d : w, n = Math.max(1, Math.floor(W / 3.3)); for (let i = 0; i < n; i++) { const x = -W / 2 + (i + 0.5) * W / n, t = R(); if (t < 0.15) continue; const [y, a, b] = t < 0.45 ? [1.05, 0.38, 1.3] : t < 0.75 ? [1.75, 1.2, 0.45] : [0.95, 1.65, 1.1]; win(m, x, y, Math.min(a, W / n - 0.5), b); if (two) win(m, x, FL + y, Math.min(a, W / n - 0.5), Math.min(b, 1.2)); } if (R() < 0.6 && W > 3) { const x = (R() - 0.5) * (W - 1.6); K.aircon(m, x, 0.05, o.age * 0.4); } rod(D, m(W / 2 - 0.1, 0, 0.07), m(W / 2 - 0.1, H, 0.07), 0.04, T.wall === S.newDark[0] ? S.black : S.sash, 0, 4); }
    if (T.roof === 'mono') mono(M, w, d, H, T.dir, T.top, wall, o.main && T.dir < 0 && w > 5 && R() < 0.5); else if (T.roof === 'cube') cube(M, w, d, H, wall); else { const y = roof(M, w, d, H, 'gable', T.top, wall, { over: 0.3, pitch: 0.34, metal: 1, age: 0 }); if (o.main && R() < 0.35) { const g = (s, a, b) => { const turn = d > w * 1.05, X = (turn ? d : w), Y = (turn ? w : d) / 2, z = Y * (0.86 - 0.66 * b), u = (a - 0.5) * X * 0.72, h = H + (y - H) * (1 - z / (Y + 0.3)) + 0.1; return turn ? M(z, h, -u) : M(u, h, z); }; solar((a, b) => g(1, a, b), Math.max(2, Math.round(Math.max(w, d) * 0.72 / 1.7))); } }
    return H;
  }

  // 低層の共用住宅。長い面をベランダに、まん中の近くに階段と入口の塔。3階建ての一部は、1階が柱だけの車置き場
  // 返り＝{ H, parts }：parts があれば、当たりは footprint のかわりにその箱（前後は M の中の座標）
  function flats(M0, o) {
    let { w, d, open, room: rm } = o, M = M0, T = o.look, turn = 0; sash = T.sash; blind = 0; if (d > w * 1.12 || !open[0]) { const k = d > w * 0.8 && open[1] ? 1 : d > w * 0.8 && open[3] ? -1 : 0; if (k) { turn = k; M = (a, b, e) => M0(k * e, b, -k * a); [w, d] = [d, w]; open = k > 0 ? [1, 2, 3, 0].map((i) => open[i]) : [3, 0, 1, 2].map((i) => open[i]); rm = k > 0 ? [1, 2, 3, 0].map((i) => rm[i]) : [3, 0, 1, 2].map((i) => rm[i]); } }
    const fl = o.fl, fh = FL, H = fl * fh + 0.1, wall = fade(T.wall, o.age * 0.35), Z = d / 2, fs = face(M, w, d), pil = fl > 2 && T.side > 0 && open[0] && d > 7.5, base = pil ? fh : 0, tw = 2.5, n = Math.max(2, Math.round((w - tw) / 5.6)), left = Math.floor(n / 2), U = (w - tw) / n, tx = -w / 2 + left * U + tw / 2, ux = (i) => -w / 2 + (i + 0.5) * U + (i >= left ? tw : 0), dep = rm[0] ? 1.1 : 0.4, parts = [];
    box(F, M, 0, base - (pil ? 0.25 : 0.7), 0, w, H - base + (pil ? 0.25 : 0.7), d, wall, { open: 1, under: pil }); fs.forEach((m, k) => { if (open[k]) for (let j = 1; j < fl; j++) pane(D, m, 0, j * fh - 0.02, k % 2 ? d : w, 0.03, 0.014, tint(wall, -0.12)); });
    // 階段と入口の塔（さし色のタイル）
    const n0 = slab(M, Z, tx, -0.6, tw, H + 0.6 + 0.9, 0.3, T.sub); pane(mid, n0, tx, 0.08, 1.7, 2.4, 0.03, S.black); pane(mid, n0, tx, 0.12, 1.58, 2.3, 0.05, S.room[1], 0, !S.day); pane(D, n0, tx, 0.12, 0.05, 2.3, 0.07, S.black); box(mid, M, tx, 2.72, Z + 0.95, 2.5, 0.13, 1.3, S.black, { under: 1 }); for (let j = 1; j < fl; j++) win(n0, tx, j * fh + 0.3, 0.55, 2.0, { k: 2 }); for (let y = 0.5; y < H + 0.7; y += 0.5) pane(D, n0, tx, y, tw, 0.02, 0.012, tint(T.sub, -0.12));
    // ベランダの面
    if (open[0]) for (let j = pil ? 1 : 0; j < fl; j++) { const y = j * fh; for (let i = 0; i < n; i++) { const x = ux(i), a = Math.min(2.4, U * 0.44); win(fs[0], x - U * 0.2, y + 0.12, a, 2.05, { lace: 1 }); if (U > 4) win(fs[0], x + U * 0.27, y + 0.12, Math.min(1.65, U * 0.3), 2.05, { lace: 1 }); if (!j) continue; if (R() < 0.75 && dep > 1) unit(M, x + U * 0.06, y + 0.02, Z + 0.3); if (R() < 0.3 && dep > 1) laundry(M, x - U * 0.18, y, Z + 0.7, U * 0.45); }
      if (j) for (const [a, b] of [[0, left], [left, n]]) if (b > a) { const x0 = ux(a) - U / 2, x1 = ux(b - 1) + U / 2; deck(M, (x0 + x1) / 2, y, Z, x1 - x0 - 0.06, dep, T.rail, T.rail === 2 ? S.black : j === fl - 1 && T.face === 1 ? T.sub : wall); for (let i = a + 1; i < b; i++) box(mid, M, ux(i) - U / 2, y, Z + dep / 2, 0.06, 1.95, dep - 0.14, S.white); } }
    // 1階が柱だけの車置き場
    if (pil) { F.fc = S.conc; F.quad(M(-w / 2, 0.03, Z), M(w / 2, 0.03, Z), M(w / 2, 0.03, -Z), M(-w / 2, 0.03, -Z)); F.fc = null; box(F, M, tx, -0.5, Z / 2 - 0.2, tw, fh + 0.3, Z + 0.4, T.sub); box(F, M, 0, -0.5, -Z + 0.15, w, fh + 0.3, 0.3, wall); parts.push([tx, Z / 2 - 0.05, tw / 2, Z / 2 + 0.35, -1.5, fh], [0, -Z + 0.15, w / 2, 0.15, -1.5, fh], [0, 0, w / 2, d / 2, fh - 0.25, H + 0.4]);
      for (const x of [-w / 2 + 0.25, w / 2 - 0.25, ...Array.from({ length: n }, (_, i) => ux(i) + U / 2).filter((x) => Math.abs(x - tx) > tw / 2 + 0.8 && x < w / 2 - 1)]) for (const z of [Z - 0.25, 0]) { box(F, M, x, -0.5, z, 0.4, fh + 0.3, 0.4, wall); parts.push([x, z, 0.2, 0.2, -1.5, fh]); } for (let i = 0; i < n; i++) { o.lamp(M(ux(i), fh - 0.3, Z * 0.4)); pane(mid, (a, b) => M(a, fh - 0.26, b), ux(i), Z * 0.4 - 0.1, 1.1, 0.2, 0, S.room[2], 0, !S.day); if (R() < 0.6) { K.kei(K.shift(M, ux(i), 0.03, Z - 2.4, 0), R() * 0.5); parts.push([ux(i), Z - 2.4, 0.78, 1.7, -0.5, 1.6]); } } }
    // 後ろ：外のろうかと、戸
    if (open[2]) for (let j = pil ? 1 : 0; j < fl; j++) { const y = j * fh, B = (a, b, e) => M(-a, b, -e); for (let i = 0; i < n; i++) { const x = -ux(i); pane(mid, fs[2], x - U * 0.18, y + 0.06, 0.95, 2.1, 0.04, S.black); pane(mid, fs[2], x - U * 0.18, y + 0.06, 0.85, 2.05, 0.05, T.door); win(fs[2], x + U * 0.2, y + 1.0, 1.0, 1.0); } if (j && rm[2]) deck(B, 0, y, Z, w - 0.1, 1.1, T.rail === 1 ? 0 : T.rail, T.rail === 2 ? S.black : wall); }
    for (const k of [1, 3]) if (open[k]) for (let j = pil ? 1 : 0; j < fl; j++) { win(fs[k], -d * 0.2, j * fh + 0.95, 0.6, 1.2); if (d > 6) win(fs[k], d * 0.22, j * fh + 0.95, 0.6, 1.2); }
    cube(M, w, d, H, wall); box(F, M, tx, H, Z - 1.6, tw, 2.2, 3, T.sub); K.lie(M, tx, Z - 1.6, tw / 2, 1.5, H + 2.2, H + 2.2, H); if (R() < 0.6) solar((a, b) => M(-w / 2 + 0.8 + a * (Math.max(3, left * U) - 1.2), H + 0.5 + b * 0.5, -Z + 1 + (1 - b) * 2.2), 3); if (R() < 0.4) cyl(F, M, w / 2 - 1.8, H + 0.15, -Z + 1.8, 0.8, 0.8, 1.6, 10, null, { fc: S.sash });
    return { H, parts: pil ? parts.map(([x, z, hx, hz, y0, y1]) => { const q = M(x, 0, z); return { x: q[0], z: q[2], hx, hz, y0, y1, turn: turn * Math.PI / 2 }; }) : null };
  }
  // いまの物置・車庫：うすい平らな屋根と、横すじのシャッター
  function store(M, o) { sash = S.black; blind = 0; const { w, d, open } = o, wall = pick(R() < 0.45 ? S.newDark : S.newWalls), H = Math.max(2.3, Math.min(o.h, 2.9)), fs = face(M, w, d); box(F, M, 0, -0.5, 0, w, H + 0.5, d, wall, { open: 1 }); box(F, M, 0, H, 0, w + 0.24, 0.13, d + 0.24, S.black, { under: 1 }); K.lie(M, 0, 0, w / 2, d / 2, H + 0.13, H + 0.13); if (open[0] && w > 1.8) { const W = Math.min(w - 0.5, 5), c = tint(S.sash, -0.08); pane(mid, fs[0], 0, 0.03, W, H - 0.35, 0.03, c); for (let y = 0.25; y < H - 0.4; y += 0.22) pane(D, fs[0], 0, y, W, 0.02, 0.045, tint(c, -0.16)); } for (const k of [1, 2, 3]) if (open[k] && (k % 2 ? d : w) > 3) win(fs[k], 0, 1.55, 1.1, 0.4); return H; }
  // 家の前の、低い塀と横格子
  function fence(A, B, h, T) { const l = Math.hypot(B[0] - A[0], B[2] - A[2]) || 1, yaw = Math.atan2(-(B[2] - A[2]), B[0] - A[0]), y0 = Math.min(A[1], B[1]), M = (a, b, e) => { const k = a / l + 0.5; return [A[0] + (B[0] - A[0]) * k + Math.sin(yaw) * e, A[1] + (B[1] - A[1]) * k + b, A[2] + (B[2] - A[2]) * k + Math.cos(yaw) * e]; }; box(F, M, 0, -0.4, 0, l, 0.85, 0.14, T.wall); for (let y = 0.52; y < h; y += 0.14) { pane(mid, M, 0, y, l, 0.1, 0.02, S.black); pane(mid, (a, b, e) => M(-a, b, -e), 0, y, l, 0.1, 0.02, S.black); } for (const a of [-l / 2 + 0.05, 0, l / 2 - 0.05]) box(mid, M, a, 0.4, 0, 0.06, h - 0.38, 0.06, S.black); return y0; }
  // 門の柱：表札とポストと灯（文字は入れない）
  const gatepost = (M, T) => { box(F, M, 0, -0.3, 0, 0.9, 1.75, 0.18, T.sub); const m = (a, b, e = 0) => M(a, b, 0.09 + e); pane(mid, m, 0.12, 0.95, 0.38, 0.14, 0.012, S.sash); pane(mid, m, -0.22, 1.1, 0.12, 0.2, 0.012, S.black); pane(mid, m, 0, 1.38, 0.7, 0.035, 0.012, S.room[0], 0, 1); };
  // 車の屋根：片がわの2本の柱と、うすい板
  function carport(M) { for (const z of [-1.7, 1.7]) { box(F, M, 1.35, -0.2, z, 0.12, 2.6, 0.12, S.black); box(F, M, 0, 2.38, z, 2.8, 0.1, 0.1, S.black, { under: 1 }); } F.fc = S.frost; F.quad(M(-1.45, 2.5, 2.6), M(1.45, 2.5, 2.6), M(1.45, 2.5, -2.6), M(-1.45, 2.5, -2.6)); F.quad(M(-1.45, 2.47, -2.6), M(1.45, 2.47, -2.6), M(1.45, 2.47, 2.6), M(-1.45, 2.47, 2.6)); F.fc = null; box(F, M, 0, 2.42, 2.6, 2.9, 0.1, 0.06, S.black, { under: 1 }); }
  return { modern, flats, store, look, fence, gatepost, carport };
}
