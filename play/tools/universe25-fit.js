// 記録に合う数をさがす（作るときだけ使う）: node play/tools/universe25-fit.js social|germ [回数]
const U = require('../universe25/v1/sim.js');
const cause = process.argv[2] || 'social', iters = +(process.argv[3] || 400), S = +(process.argv[4] || 1);
const keys = Object.keys(U.P[cause]), move = process.argv[5] ? process.argv[5].split(',') : keys; // 5番目：動かす数だけ選ぶ
function score(p, seeds, cut) {
  let e = 0;
  for (const sd of seeds) {
    const s = new U.Sim(sd, cause, p); let x = 0, b6 = 0;
    for (const [d, n, src] of U.RECORD) { if (d === 736) { s.run(630); b6 = s.births; } s.run(d); if (s.N > 6000) { x += 50; break; } const q = Math.log((s.N + 1) / (n + 1)); x += q * q * (d < 600 ? 8 : 3); if ((e + x) / seeds.length > cut) return 1e9;
       if (d === 736 && cause === 'social') { const w = s.stats(); x += 20 * Math.min(0, w.alone / Math.max(1, w.f + w.m) - .5) ** 2; } if (d === 1331) { const a = s.stats().avg - 776; x += 3 * (a / 60) ** 2; }
      if (d === 1444) { const t = s.stats(); x += 80 * (t.f / Math.max(1, t.f + t.m) - .82) ** 2; } }
    x += 2 * Math.min(4, (s.births - b6) / 10) + .1 * ((s.lastGood - 600) / 60) ** 2 + ((s.lastConc - 920) / 120) ** 2; e += x;
  }
  return e / seeds.length;
}
const r = U.rng(S * 77); const g = () => Math.sqrt(-2 * Math.log(r() + 1e-12)) * Math.cos(6.2832 * r());
let best = { ...U.P[cause] }, bs = 1e9; const seeds = [1, 2, 3, 4, 5, 6]; bs = score(best, seeds); let sg = move === keys ? .25 : .12;
const t0 = Date.now(); for (let i = 0; i < iters && Date.now() - t0 < 50e3; i++) {
  const p = { ...best }; for (const k of move) if (r() < .4) { p[k] *= Math.exp(g() * sg * (/^b/.test(k) ? .4 : /^a/.test(k) ? 1.5 : 1)); }
  // 生きもののふつうの範囲
  p.surv = Math.min(.97, p.surv); p.litter = Math.min(7, Math.max(5, p.litter)); p.mature = Math.min(65, Math.max(45, p.mature)); p.conc = Math.min(.08, p.conc); p.roleA = Math.min(1.2, p.roleA); p.h = Math.min(20, p.h); if (p.c1) p.c1 = Math.min(1450, Math.max(1000, p.c1)); if (p.sk) p.sk = Math.min(.6, Math.max(.2, p.sk)); if (p.tau) p.tau = Math.min(250, p.tau);
  const s = score(p, seeds, bs); if (s < bs) { bs = s; best = p; sg = Math.min(.3, sg * 1.1); } else sg = Math.max(.03, sg * .995);
}
console.log(cause, bs.toFixed(3), JSON.stringify(Object.fromEntries(keys.map(k => [k, +best[k].toPrecision(4)]))));
