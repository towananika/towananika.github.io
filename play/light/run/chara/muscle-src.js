// 顔の筋肉（2026-12-25、本人「表情をいちいち作るのではなく、顔の筋肉で」）。絵の表情は作らず、16の筋肉の縮みぐあい（左右べつ）を足して、顔の点を毎回うごかす。
// 線の筋肉＝骨につく所 O へ、皮ふにつく所 I を引く（O で0、I で最大、その先で0へ。Waters 1987 の考え方）。輪の筋肉＝目・口のまわりをしぼる。まぶたをとじる形と口があく形だけは、lite.bin の形（mb・ma）を借りる。
// 直す所：FEEL（走りの力・息・うれしさ → 筋肉）、WHO（人ごとのくせ）、GAIN（筋肉ごとの強さ）
const mm = 0.001, HP = Math.PI / 2, cl = (x, a, b) => Math.max(a, Math.min(b, x)), ss = (a, b, x) => { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); }, ga = (x, s) => Math.exp(-x * x / (2 * s * s));
const line = (O, I, A, om, rf = 1.4, bul = 0) => (x, y) => { const ax = x - O[0], ay = y - O[1], r = Math.hypot(ax, ay) || 1e-9, lx = I[0] - O[0], ly = I[1] - O[1], L = Math.hypot(lx, ly), an = Math.acos(cl((ax * lx + ay * ly) / (r * L), -1, 1)) * 57.3; if (an >= om || r >= L * rf) return [0, 0, 0]; const c = Math.cos(an / om * HP) ** 2, k = c * (r < L ? Math.sin(r / L * HP) ** 1.5 : Math.cos((r - L) / (L * (rf - 1)) * HP) ** 1.2) * A * mm; return [-ax / r * k, -ay / r * k, r < L ? bul * mm * c * Math.sin(r / L * Math.PI) : 0]; };
const blob = (C, sx, sy, d) => (x, y) => { const k = ga(x - C[0], sx) * ga(y - C[1], sy) * mm; return [d[0] * k, d[1] * k, (d[2] || 0) * k]; };
const add = (...F) => (x, y) => { const s = [0, 0, 0]; for (const f of F) { const q = f(x, y); s[0] += q[0]; s[1] += q[1]; s[2] += q[2]; } return s; };
// 顔の目じるし：目の中心 x,y・目の半分のはば・高さ、口の角 x,y、まゆの内 x,y・外 x,y（m）。顔の形（lite.bin）を変えたら、ここも変える
const MARK = {
  rina: [0.045, 1.4394, 0.0226, 0.0146, 0.0078, 1.3891, 0.0259, 1.4782, 0.0633, 1.4796], yuna: [0.0445, 1.4408, 0.0227, 0.0088, 0.0084, 1.3866, 0.0242, 1.4761, 0.0658, 1.481], coco: [0.0463, 1.4405, 0.0216, 0.0128, 0.012, 1.3902, 0.0345, 1.484, 0.0559, 1.4801],
  sora: [0.0456, 1.4395, 0.0224, 0.0107, 0.0096, 1.3881, 0.0271, 1.4853, 0.064, 1.4778], toki: [0.0452, 1.4406, 0.022, 0.0088, 0.0125, 1.3826, 0.0238, 1.4746, 0.065, 1.476], mata: [0.0446, 1.4419, 0.0204, 0.0114, 0.0132, 1.3849, 0.025, 1.4836, 0.0653, 1.4799],
  kagami: [0.0482, 1.4399, 0.0191, 0.0166, 0.0071, 1.3877, 0.0362, 1.487, 0.0556, 1.4778], biri: [0.0471, 1.4414, 0.0207, 0.0123, 0.018, 1.3879, 0.029, 1.482, 0.0626, 1.4783], sumi: [0.0444, 1.4406, 0.0221, 0.0113, 0.0066, 1.3854, 0.024, 1.4835, 0.067, 1.4812] };
const NAMES = ['frontM', 'frontL', 'corr', 'proc', 'palp', 'orb', 'lev', 'zyg', 'levL', 'ris', 'dep', 'depL', 'ment', 'oris', 'mass', 'jaw'], NM = NAMES.length, AT = Object.fromEntries(NAMES.map((n, i) => [n, i]));
const GAIN = [1.7, 1.8, 1.9, 1.9, 1.35, 1.35, 1.4, 1.15, 1.3, 1.1, 1.3, 1.4, 1.5, 1.4, 1.6, 1];
const fields = ([ex, ey, ew, eh, mx, my, bi, by, ox, oy]) => { const cw = Math.min(12.5, mx * 1000), far = (O) => 1 + mx * 1.6 / Math.hypot(mx - O[0], my - O[1]), zO = [0.060, ey - 0.016], rO = [0.058, my + 0.002]; return {
  frontM: line([bi * 0.8, by + 0.062], [bi + 0.002, by], 5.5, 30, 1.35), frontL: line([ox - 0.004, oy + 0.060], [ox - 0.012, oy + 0.002], 5, 34, 1.35), // 前頭筋（内・外）：まゆを上げる
  corr: add(line([0.002, by - 0.020], [bi + 0.010, by], 5.2, 42, 1.55), blob([bi * 0.5, by - 0.004], 0.008, 0.010, [0, -1.2, 1.0])), // 皺眉筋：まゆを寄せる
  proc: add(line([0.002, ey - 0.012], [bi * 0.55, by - 0.006], 3.2, 34, 1.5), blob([0.004, ey + 0.006], 0.006, 0.006, [0, 0, 0.8])), // 鼻根筋
  palp: add(blob([ex, ey - eh * 0.95], ew * 0.75, eh * 0.62, [0, 2.2, 0]), blob([ex, ey + eh * 1.05], ew * 0.8, eh * 0.55, [0, -1.5, 0])), // 眼輪筋（まぶた）
  orb: add(blob([ex + 0.004, ey - eh - 0.014], 0.020, 0.0105, [-0.3, 3.6, 1.6]), blob([ex, ey - eh * 0.95], ew * 0.8, eh * 0.6, [0, 1.8, 0]), blob([ex + ew * 1.15, ey + 0.004], 0.010, 0.014, [-1.6, 0.2, 0.4]), blob([ox, oy], 0.014, 0.008, [-0.4, -1.0, 0])), // 眼輪筋（外）：ほおを上げる
  lev: blob([ex, ey + eh], ew * 0.85, eh * 0.55, [0, 2.8, 0]), // 上まぶたを上げる筋
  zyg: add(line(zO, [mx, my], cw * 0.62, 40, far(zO), 1.2), blob([mx + 0.012, my + 0.013], 0.009, 0.009, [0.4, 1.0, 1.1])), // 大頬骨筋：口の角を上げる
  levL: add(line([0.020, ey - 0.010], [mx * 0.55, my + 0.0004], 2.2, 24, 1.02, 0.6), blob([0.010, 1.409], 0.006, 0.007, [1.0, 1.6, 0.3])), ris: line(rO, [mx, my], cw * 0.42, 30, far([0.058, my])), // 上くちびる・笑筋
  dep: line([mx + 0.012, my - 0.034], [mx, my], cw * 0.36, 24, 1.25), depL: line([0.012, my - 0.034], [mx * 0.5, my - 0.0004], 2.2, 30, 1.02), ment: add(blob([0, my - 0.020], 0.012, 0.008, [0, 3.4, 1.0]), blob([0, my - 0.004], 0.010, 0.004, [0, 1.3, 0.6])), // 口の角・下くちびるを下げる、おとがい
  oris: (x, y) => { const k = 1 - ss(0.012, 0.030, Math.hypot(x, (y - my) * 1.6)); return [-x * 0.30 * k, -(y - my) * 0.18 * k, 1.6 * mm * k * ga(x, 0.012)]; }, // 口輪筋
  mass: add(blob([0.052, my + 0.004], 0.010, 0.014, [1.3, 0.2, 0.6]), (x, y) => { const k = (1 - ss(0.010, 0.022, Math.abs(x))) * ga(y - my, 0.007); return [0, -(y - my) * 0.38 * k, -0.4 * mm * k]; }), // 咬筋：かみしめる
  jaw: (x, y) => { const k = ss(my - 0.002, my - 0.030, y) * (1 - ss(0.045, 0.070, Math.abs(x))); return [0, -6 * mm * k, -1.2 * mm * k]; } }; }; // あごを下げる筋

// 人ごとのくせ：g＝強さ、r＝ふだんから入っている力、e＝力を出すと入る力（ソラは、ふだんねむそうで、全力で目が開く）、lr＝左右の差（悩みと願いから。Claude の案）
const WHO = {
  rina: { g: { palp: 0.6, zyg: 1.05, corr: 1.3, lev: 1.1 }, r: { lev: 0.12 } },
  yuna: { e: { lev: 0.12 }, g: { zyg: 0.5, jaw: 0.85, orb: 0.6, corr: 1.25, frontM: 0.5, frontL: 0.6, dep: 0.8 }, r: { corr: 0.22, mass: 0.2 }, lr: { zyg: [1.35, 0.5] } },
  coco: { g: { palp: 0.7, zyg: 1.2, orb: 1.35, jaw: 1.15, corr: 0.7, dep: 0.55 }, r: { zyg: 0.28, orb: 0.10, frontM: 0.08 } },
  sora: { e: { lev: 0.45 }, g: { palp: 0.1, zyg: 0.6, jaw: 0.95, corr: 0.7, mass: 0.7, lev: 1.3, frontL: 0.8, dep: 0.6, ment: 0.6 }, r: { close: 0.20 } },
  toki: { e: { lev: 0.3 }, g: { palp: 0.7, mass: 1.2, zyg: 0.75, frontL: 1.1, jaw: 0.8 }, r: { mass: 0.2 }, lr: { frontL: [1.3, 0.4], zyg: [0.7, 1.2] } },
  mata: { g: { palp: 0.7, zyg: 0.9, orb: 1.3, jaw: 0.8, corr: 0.8, lev: 0.8 }, r: { zyg: 0.12 } },
  kagami: { g: { palp: 0.6, corr: 0.65,  frontM: 1.45, ment: 1.25, dep: 1.1, zyg: 0.85, lev: 0.4 }, r: { frontM: 0.22 } },
  biri: { g: { zyg: 1.0, corr: 1.1, jaw: 1.1 }, r: { frontL: 0.1, zyg: 0.08 }, lr: { zyg: [1.12, 0.88], frontL: [0.6, 1.3] } },
  sumi: { g: { palp: 0.7, zyg: 0.6, orb: 0.8, jaw: 0.9, corr: 0.7, frontM: 1.05, lev: 0.75, dep: 0.8, mass: 0.8 }, r: { frontM: 0.12, close: 0.06 } } };
// 走りの体 → 筋肉。q = { ef 力, tire つかれ, mouth 息で口があく, joy うれしさ, grit くいしばり, wow おどろき }（どれも 0〜1）
// 力が大きいと、かむ筋肉と眉の筋肉が働く（自転車の実験で、力とかむ筋肉の強さが r=.72〜.85、眉は強い力の時だけ上がる。PMC4234963）。つかれても、悲しい顔にはしない（口の角は下げない）
function FEEL(q, o) { const shut = 1 - cl(q.mouth * 1.6, 0, 1), hi = Math.max(ss(0.45, 0.95, q.ef), q.grit * 0.9), low = q.tire * (1 - 0.6 * hi); o.fill(0); const s = (n, v) => { o[AT[n]] = v; };
  s('mass', (0.15 * q.ef + 0.85 * hi) * (0.35 + 0.65 * shut)); s('corr', hi * 1.15 + 0.25 * q.tire * q.ef); s('proc', hi * 0.7); s('palp', 0.12 * q.ef + 0.26 * hi); s('orb', Math.max(0.12 * hi, q.joy * 0.95)); s('ment', 0.45 * hi * shut); s('oris', 0.3 * hi * shut);
  s('jaw', cl(q.mouth * (1.45 + 0.35 * q.tire) + q.joy * 0.42 + q.wow * 0.45, 0, 1.2)); s('frontM', 0.55 * low + 0.35 * q.mouth * (1 - hi) + 0.8 * q.wow); s('frontL', 0.35 * q.joy + 0.9 * q.wow); s('levL', 0.9 * q.mouth * hi); s('zyg', q.joy * 1.1); s('lev', 0.6 * q.wow); return o; }

const near = (a, i, r, g, b) => Math.abs(a[i * 3] - r) + Math.abs(a[i * 3 + 1] - g) + Math.abs(a[i * 3 + 2] - b) < 9;
// h＝lite.bin の見出し、g＝形。顔の点（肌・目の白・まつげとまゆ・口・瞳）を影の色で見つけて、筋肉ごとの動きを先に計算しておく。返す drive が、毎回の顔を g の mb に書く
export function muscles(h, g, BufferAttribute) {
  const mk = MARK[h.id], who = WHO[h.id]; if (!mk) return null;
  const n = h.n, P = g.attributes.position.array, N = g.attributes.normal.array, S = g.attributes.shade.array, SI = g.attributes.si.array, B = g.attributes.mb.array, A = g.attributes.ma.array, sw = g.attributes.sway.array, id = [], kind = [];
  for (let i = 0; i < n; i++) { if (SI[i * 4] !== 5 || sw[i]) continue; const k = near(S, i, 255, 210, 200) ? 0 : near(S, i, 220, 211, 220) ? 1 : near(S, i, 255, 255, 255) ? 2 : near(S, i, 200, 154, 154) ? 3 : near(S, i, 240, 232, 232) ? 4 : -1; if (k >= 0) { id.push(i); kind.push(k); } }
  const m = id.length; if (!m) return null; const pos = (i, d) => h.lo[d] + P[i * 3 + d] / 65535 * (h.hi[d] - h.lo[d]), X = id.map((i) => pos(i, 0)), Y = id.map((i) => pos(i, 1)), Z = id.map((i) => pos(i, 2));
  // 顔の丸み：点が横や上へ動いたら、肌にそって前後にも動かす
  const skin = []; for (let j = 0; j < m; j++) if (!kind[j] && Z[j] > -0.02 && N[id[j] * 3 + 2] > 20) skin.push(j); const zAt = (x, y) => { let a = 0, b = 0; for (const j of skin) { const d = (X[j] - x) ** 2 + (Y[j] - y) ** 2 + 4e-6, w = 1 / (d * d); a += w * Z[j]; b += w; } return a / b; }, e = 0.004;
  const F = fields(mk), D = NAMES.map(() => []); // D[筋肉] = [点, 左右, dx, dy, dz, …]
  for (let j = 0; j < m; j++) { const x = X[j], y = Y[j], z = Z[j]; if (z < -0.045 || kind[j] === 4) continue; const wz = ss(-0.045, -0.01, z); let zx = null, zy = 0; NAMES.forEach((k, c) => { if (kind[j] === 1 && k !== 'palp' && k !== 'orb' && k !== 'lev') return; for (const s of [1, -1]) { const w = ss(-0.004, 0.004, s * x) * wz; if (!w) continue; const d = F[k](s * x, y), dx = d[0] * s * w * GAIN[c], dy = d[1] * w * GAIN[c]; if (Math.abs(dx) + Math.abs(dy) + Math.abs(d[2]) < 2e-5) continue; if (zx === null) { zx = z > 0 ? (zAt(x + e, y) - zAt(x - e, y)) / (2 * e) : 0; zy = z > 0 ? (zAt(x, y + e) - zAt(x, y - e)) / (2 * e) : 0; } D[c].push(j, s > 0 ? 0 : 1, dx, dy, d[2] * w * GAIN[c] + cl(zx, -1.5, 1.5) * dx + cl(zy, -1.5, 1.5) * dy); } }); }
  const M = D.map((d) => Float32Array.from(d)), blink = new Float32Array(m * 3), open = new Float32Array(m * 3); id.forEach((i, j) => { for (let d = 0; d < 3; d++) { blink[j * 3 + d] = B[i * 3 + d] / 127 * h.mo; open[j * 3 + d] = A[i * 3 + d] / 127 * h.mo; } });
  const out = new BufferAttribute(new Float32Array(n * 3), 3); out.setUsage(35048); g.setAttribute('mb', out); const R = []; { let a = id[0], b = a; for (const i of id) { if (i > b + 40) { R.push([a * 3, (b - a + 1) * 3]); a = i; } b = i; } R.push([a * 3, (b - a + 1) * 3]); }
  // slit＝もともと目の細い子は、力を出してもまぶたをあまりとじない（遠くから、ねているように見えるため）
  const want = new Float32Array(NM), now = new Float32Array(NM), acc = new Float32Array(m * 3), q = { ef: 0, tire: 0, mouth: 0, joy: 0, grit: 0, wow: 0 }, slit = Math.min(1, (mk[3] / 0.014) ** 1.5), G = NAMES.map((k) => (who.g[k] || 1) * (k === 'palp' ? slit : 1)), RS = NAMES.map((k) => who.r[k] || 0), LR = NAMES.map((k) => (who.lr && who.lr[k]) || [1, 1]), rc = who.r.close || 0, E = NAMES.map((k) => (who.e && who.e[k]) || 0); let t = (n * 7) % 10, busy = 0;
  // o = { ef, tire, mouth, joy, grit, wow, blink }, dt 秒。縮むのは速く（約0.08秒）、ゆるむのはおそい（約0.25秒）。あごは息に合わせて速い
  const write = (a, lid) => { acc.fill(0); const cL = [0, 0], lazy = 1 - busy; for (let s = 0; s < 2; s++) cL[s] = cl(rc * lazy + a[AT.orb] * 0.42 + a[AT.palp] * 0.22 - a[AT.lev] * 0.15, -0.12, 1) * (1 - lid) + lid; const jw = a[AT.jaw] * 0.84;
    for (let j = 0; j < m; j++) { const c = X[j] > 0 ? cL[0] : cL[1]; for (let d = 0; d < 3; d++) acc[j * 3 + d] = blink[j * 3 + d] * c + open[j * 3 + d] * jw; if (kind[j] === 4) acc[j * 3 + 2] = -0.0024 - 0.0016 * Math.max(0, c); } // 瞳：まぶたの前へ出ないよう、少しおくへ
    for (let c = 0; c < NM; c++) { const v = a[c]; if (v < 0.004) continue; const w = M[c], l = Math.min(1.5, v * LR[c][0]), r = Math.min(1.5, v * LR[c][1]); for (let k = 0; k < w.length; k += 5) { const j = w[k] * 3, f = w[k + 1] ? r : l; acc[j] += w[k + 2] * f; acc[j + 1] += w[k + 3] * f; acc[j + 2] += w[k + 4] * f; } }
    const O = out.array; for (let j = 0; j < m; j++) { const i = id[j] * 3; O[i] = acc[j * 3]; O[i + 1] = acc[j * 3 + 1]; O[i + 2] = acc[j * 3 + 2]; } out.clearUpdateRanges(); for (const [a0, k] of R) out.addUpdateRange(a0, k); out.needsUpdate = true; };
  return { now, count: m, names: NAMES, write, drive(o, dt) { for (const k in q) q[k] = cl(o[k] || 0, 0, 1); FEEL(q, want); t += dt; busy += (cl(q.ef * 1.3 + q.joy + q.grit + q.wow, 0, 1) - busy) * (dt > 0 ? Math.min(1, dt * 4) : 1); const sh = 1 + 0.07 * Math.sin(t * 31) * q.ef; // 強い力の時は、筋肉が少しふるえる
      for (let c = 0; c < NM; c++) { const v = cl((want[c] * G[c] + E[c] * q.ef) * 1.2 * (c === AT.mass || c === AT.palp ? sh : 1) + RS[c] * (1 - 0.6 * busy) * (c === AT.zyg ? 1 - q.ef : 1), 0, 1.4), up = v > now[c]; now[c] += (v - now[c]) * (dt > 0 ? Math.min(1, dt * (c === AT.jaw ? 22 : up ? 12 : 4)) : 1); } write(now, cl(o.blink || 0, 0, 1)); } };
}
