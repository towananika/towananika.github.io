// 白の試作 第2版（play/light/core/core.js）の試し。node play/tools/core-sim.js [回数]
// 4つの遊び方 × 4つの相手 × 6つの組（赤3×緑2、青はソラ）で何度も戦わせ、手ごたえを数字で見る。
// 合格の目安（終了コード0）：
//   押さない（スキルを使わない）：勝ち 30%以下（どの相手でも）
//   ふつう（1〜2.5秒おきに考え、ねらいは少しずれる、強打の予告に半分だけ答える）：勝ち 65〜92%、平均 90〜180秒
//   すぐ使う（ねらいは正確・予告にほぼ答える・コストがたまり次第使う）
//   上手（すぐ使うと同じで、ためる⏳のために3色ぶんのコストをとっておく）：強打をふせげる子（ユナかココ）がいる組で勝ち 95%以上、
//     すぐ使うより勝つ or 3秒以上速い（ふせげる子がいない組は負けやすい＝3人えらびに意味がある）
// 前の版の試しは play/tools/core-sim-v1.js。
const C = require('../light/core/core.js');
const N = +process.argv[2] || 300;
const TEAMS = [];
for (const r of ['rina', 'haru', 'yuna']) for (const g of ['mio', 'coco']) TEAMS.push([r, g, 'sora']);

function center(list) { const n = list.length || 1; return { x: list.reduce((s, a) => s + a.x, 0) / n, y: list.reduce((s, a) => s + a.y, 0) / n }; }
// 敵がいちばん多く入る点（相手の位置からえらぶ）
function bestFoePoint(b, r) {
  const fa = C.foesAlive(b); let best = null, bn = -1;
  for (const e of fa) { const n = fa.filter((o) => C.d2(o, e.x, e.y) <= r).length + (e.kind === 'boss' ? 0.5 : 0); if (n > bn) { bn = n; best = e; } }
  return best ? { x: best.x, y: best.y, n: bn } : null;
}
function play(foe, style, seed) {
  const team = TEAMS[seed % TEAMS.length];
  const b = C.newBattle(foe, team, seed);
  const r = C.rng(seed * 13 + 7);
  const S = {
    idle: null,
    normal: { think: [1, 2.5], aim: 6, slam: 0.5, hold: false, smart: 0.6 },
    rush: { think: [0.3, 0.6], aim: 1, slam: 0.95, hold: false, smart: 1 },
    expert: { think: [0.3, 0.6], aim: 1, slam: 0.95, hold: true, smart: 1 }
  }[style];
  let next = 0; const seen = new Set();
  const idx = (id) => b.team.findIndex((a) => a.id === id);
  const noise = (v) => v + (r() * 2 - 1) * S.aim;
  const use = (id, x, y) => { const i = idx(id); if (i >= 0 && C.canEx(b, i)) return C.ex(b, i, noise(x), noise(y)).ok; return false; };
  while (!b.over) {
    C.step(b);
    if (!S || b.t < next) continue;
    next = b.t + S.think[0] + r() * (S.think[1] - S.think[0]);
    const bo = C.boss(b), al = C.alive(b);
    // 強打の予告にこたえる（盾の壁 or まぶしい玉）
    if (bo && bo.wind && bo.wind.k === 'slam' && !seen.has(b.st.slams)) {
      seen.add(b.st.slams);
      if (r() < S.slam) { if (use('coco', bo.x, bo.y) || use('yuna', bo.wind.x, bo.wind.y)) continue; }
    }
    // ためる⏳：3色そろえて白
    const g = bo && bo.wind && bo.wind.k === 'gather';
    const chain = C.chainState(b);
    if (S.hold && g && b.cost + chain.length * 3 >= 0) {
      // 足りない色を順に
      for (const a of b.team) {
        if (a.hp <= 0 || chain.includes(a.c)) continue;
        const i = idx(a.id); if (!C.canEx(b, i)) break;
        const tgt = a.ex.aim === 'foe' ? (bo || C.nearestFoe(b, a.x, a.y)) : (a.id === 'sora' || a.id === 'yuna' ? center(al) : (bestFoePoint(b, a.ex.r) || bo));
        if (tgt) C.ex(b, i, tgt.x, tgt.y);
        break;
      }
      continue;
    }
    const chainCost = b.team.reduce((s2, m) => s2 + m.ex.cost, 0);
    const reserve = S.hold && bo && (bo.hp / bo.max < 0.66 || b.gatherNext > 0) ? chainCost : (style !== 'normal' && bo && (idx('coco') >= 0 || idx('yuna') >= 0) ? 2 : 0);
    const can = (m) => b.cost - m.ex.cost >= reserve - 1e-9;
    // ふだん：回復が要れば鈴、それ以外は攻め
    const hurt = al.filter((m) => m.hp / m.max < 0.55);
    const smart = r() < S.smart;
    if (hurt.length && smart && idx('sora') >= 0 && can(b.team[idx('sora')])) { const c = center(hurt); if (use('sora', c.x, c.y)) continue; }
    const opts = b.team.filter((m, i) => C.canEx(b, i) && can(m) && (m.id !== 'yuna' && m.id !== 'sora' || !smart));
    if (!opts.length) continue;
    const a = opts[Math.floor(r() * opts.length)];
    let t = null;
    if (a.id === 'sora' || a.id === 'yuna') t = center(al);
    else if (a.ex.aim === 'foe') t = smart ? (bo || C.nearestFoe(b, C.front(b), 10)) : C.nearestFoe(b, C.front(b) + r() * 20, r() * 20);
    else t = smart ? bestFoePoint(b, a.ex.r) : { x: C.front(b) + r() * 25, y: r() * 20 };
    if (t) use(a.id, t.x, t.y);
  }
  return C.result(b);
}

function evaluate(n) {
  let ok = true;
  const rows = [];
  for (const f of C.FOES) {
    const row = { foe: f.name };
    for (const style of ['idle', 'normal', 'rush', 'expert']) {
      let w = 0, t = 0, ex = 0, br = 0, sl = 0, so = 0;
      for (let i = 0; i < n; i++) { const res = play(f.id, style, i + 1); if (res.win) w++; t += res.time; ex += res.ex; br += res.broke; sl += res.slams; so += res.slamOK; }
      row[style] = { win: w / n, time: t / n, ex: ex / n, broke: br / n, slam: so / Math.max(1, sl) };
    }
    // 強打をふせげる子（ユナ・ココ）がいる組だけの上手
    { let w = 0, m = 0; for (let i = 0; i < n; i++) { const tm = TEAMS[(i + 1) % TEAMS.length]; if (!tm.includes('yuna') && !tm.includes('coco')) continue; m++; if (play(f.id, 'expert', i + 1).win) w++; } row.expertGuard = { win: w / Math.max(1, m) }; }
    rows.push(row);
    const fail = [];
    if (row.idle.win > 0.3) fail.push('押さなくても勝ちすぎ');
    if (row.normal.win < 0.65 || row.normal.win > 0.92) fail.push('ふつうの勝ちが帯の外');
    if (row.normal.time < 90 || row.normal.time > 180) fail.push('ふつうの1戦の長さが帯の外');
    if (row.expertGuard.win < 0.95) fail.push('上手（強打をふせげる子あり）でも負ける');
    if (!(row.expert.win > row.rush.win + 0.01 || row.expert.time < row.rush.time - 3)) fail.push('白をとっておく意味が出ていない');
    if (fail.length) { ok = false; row.fail = fail; }
  }
  return { ok, rows };
}
function show({ ok, rows }) {
  for (const r of rows) {
    const f = (x) => `${Math.round(x.win * 100)}% ${Math.round(x.time)}秒`;
    console.log(`${r.foe}\t押さない ${f(r.idle)}\tふつう ${f(r.normal)}（スキル${r.normal.ex.toFixed(0)}回）\tすぐ使う ${f(r.rush)}\t上手 ${f(r.expert)}・ふせげる組 ${Math.round(r.expertGuard.win * 100)}%（くずし ${r.expert.broke.toFixed(1)}回・強打をふせぐ ${Math.round(r.expert.slam * 100)}%）${r.fail ? '\t× ' + r.fail.join('・') : ''}`);
  }
  console.log(ok ? '合格' : '不合格');
  return ok;
}
if (require.main === module) process.exit(show(evaluate(N)) ? 0 : 1);
module.exports = { play, evaluate, show, TEAMS };
