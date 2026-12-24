// 光の駅伝：12人が一度に走る形の試し計算（画面なし）。node play/tools/run-pack-sim.js [回数=700]
// 企画書 light/plan/run.html#race の「作戦・道・適性・仲間の風よけ」のつり合いを見る。勝ちは1着の子がいるチーム（2026-12-24 本人の決定）。本番は light/run/run.js。式の形と多くの数字は run.js の P から写し、400m に合わせた。
'use strict';
const L = 400, DT = 0.1, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
const P = { v: [5.1, 0.125], tank: [0.823, 0.158], use: 3.2, dry: 0.626, fade: 0.14, guts: 0.825, draft: 0.9, mate: 0.78, press: 0.103, kick: 0.347, will: 0.086, form: 0.0167 };
// 場所。good＝得をする作戦、bad＝損をする作戦（速さの倍率 UP / DOWN）
const KIND = {
  town: { n: '駅前', sp: 1.6 },
  river: { n: '川ぞい（風）', use: 1.14, good: 'follow', bad: 'lead' },
  bridge: { n: '橋（せまい）', press: 2.6, use: 0.97, calm: 1, good: 'lead', bad: 'late' },
  hill: { n: '坂', use: 1.1, will: 1.9, slow: 0.965, good: 'late', bad: 'lead' },
  curve: { n: '急カーブ', slow: 0.955, good: 'lead', bad: 'late' }
};
// P.draft＝人のうしろ、P.mate＝同じチームの子のうしろ（力のへり方）。仲間どうしは近くにいてもあせらない。勝ちが1着だけで決まっても、ほかの3人の作戦が効くように入れた
const UP = 1.03, DOWN = 0.975, PLACE_HI = 1.03, PLACE_LO = 0.965, FIT_HI = 0.975, FIT_LO = 1.03; // 作戦×道、場所の適性、走り方の適性（力のへり方）
const PLAN = { lead: '先に逃げる', follow: '中で待つ', late: '最後に追いこむ' }, PK = Object.keys(PLAN), KK = Object.keys(KIND);
// 走る人：[名前, 走り方の得意, 走り方の苦手, 場所の得意, 場所の苦手]。4人ずつ3チーム
const WHO = [
  ['ココ', 'follow', 'lead', 'town', 'bridge'], ['ソラ', 'lead', 'late', 'river', 'town'], ['ユナ', 'lead', 'follow', 'hill', 'river'], ['リナ', 'late', 'lead', 'bridge', 'hill'],
  ['時間がない子', 'lead', 'follow', 'town', 'hill'], ['やり直している子', 'lead', 'late', 'town', 'bridge'], ['遠くから来た子', 'follow', 'late', 'river', 'town'], ['家をあけられない子', 'late', 'lead', 'hill', 'river'],
  ['ハル', 'follow', 'late', 'bridge', 'town'], ['ミオ', 'late', 'lead', 'river', 'bridge'], ['成績がいちばん下だった子', 'late', 'lead', 'hill', 'town'], ['共感するふりをする子', 'follow', 'lead', 'town', 'hill']
];
const rng = (seed) => { let s = (seed * 48271) % 2147483647 || 1; const r = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 5; i++) r(); return r; };
const nrm = (r) => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r());
const roll = (r) => { const n = () => Math.round(40 + 40 * (r() + r()) / 2); return { sp: n(), st: n(), gu: n(), wi: n(), he: n() }; };

function race(run, course, seed) { // run：12人の { s: ステータス, plan }。返すのは、着いた時間と、100mごとの順位
  const r = rng(seed), A = run.map((q, k) => ({ k, s: q.s, plan: q.plan, w: WHO[k], x: 0, v: 0, tank: P.tank[0] + P.tank[1] * q.s.st / 100, pain: 0, will: 0, form: 1 + nrm(r) * P.form, fin: 0 })), rank = [];
  for (let time = DT, done = 0; done < 12 && time < 200; time += DT) {
    const go = ss(time / 1.4), X = A.map((a) => a.x);
    for (const a of A) {
      if (a.fin) continue; const s = a.s, u = a.x / L, id = course[Math.min(3, Math.floor(a.x / 100))], pl = KIND[id];
      let ah = 99, mate = 99, near = 0; for (const o of A) { if (o === a || o.fin) continue; const d = X[o.k] - X[a.k], my = o.k >> 2 === a.k >> 2; if (d > 0.3 && d < ah) ah = d; if (my && d > 0.3 && d < mate) mate = d; if (!my && d > -1 && d < 4) near++; }
      const even = () => clamp(Math.pow(Math.max(0.02, a.tank - 0.06) / Math.max(0.03, 1 - u), 1 / P.use), 0.9, 1.07 + 0.08 * s.sp / 100);
      const e = a.plan === 'lead' ? (u < 0.42 ? 1.03 : even()) : a.plan === 'late' ? (u < 0.6 ? 0.95 : even()) : (u < 0.68 && ah < 6 ? clamp(1 + (ah - 1.3) * 0.035, 0.93, 1.07) : even());
      let m = (pl.use || 1) * (a.plan === a.w[1] ? FIT_HI : a.plan === a.w[2] ? FIT_LO : 1); if (mate < 3.6) m *= P.mate; else if (ah < 3.6) m *= P.draft; if (u > 0.6) m *= 1 - P.kick * s.sp / 100;
      if (near > 1) m *= 1 + P.press * (pl.press || 1) * (1 - (pl.calm ? s.wi : s.he) / 100) * Math.min(1, near / 4);
      a.tank = Math.max(0, a.tank - Math.pow(e, P.use) * m * a.v * DT / L); a.pain = ss((P.dry - a.tank) / P.dry); a.will = u > 0.7 ? a.pain * s.he / 100 : 0;
      const base = (P.v[0] + P.v[1] * (0.5 + (s.sp / 100 - 0.5) * (pl.sp || 1))) * (pl.slow || 1) * (id === a.w[3] ? PLACE_HI : id === a.w[4] ? PLACE_LO : 1) * (pl.good === a.plan ? UP : pl.bad === a.plan ? DOWN : 1) * (a.plan === 'lead' ? 1.004 : a.plan === 'late' && u > 0.7 ? 1.02 : 1);
      a.v += (base * a.form * go * e * (1 - a.pain * P.fade * (1 - P.guts * s.gu / 100) + a.will * P.will * (pl.will || 1)) - a.v) * Math.min(1, DT * 4); a.x += a.v * DT;
      if (a.x >= L) { a.fin = time - (a.x - L) / a.v; done++; }
    }
    if (rank.length < 3) { const xs = A.map((a) => a.x); if (xs.reduce((p, c) => p + c) / 12 >= (rank.length + 1) * 100) rank.push(xs.map((x) => xs.filter((y) => y > x).length)); }
  }
  const t = A.map((a) => a.fin || 999); rank.push(t.map((x) => t.filter((y) => y < x).length)); return { t, rank };
}
const first = (t) => t.indexOf(Math.min(...t)); // 1着の子。勝ちは、この子がいるチーム（番号 >> 2）
// 遊ぶ人が作戦をえらぶ時の見こみ。見えている場所だけで足す
const TB = { lead: { town: -0.1, river: -0.7, bridge: 0.65, hill: -0.65, curve: 0.7 }, follow: { town: 0, river: 0.45, bridge: -0.1, hill: -0.1, curve: -0.1 }, late: { town: 0, river: 0.2, bridge: -0.5, hill: 0.8, curve: -0.6 } };
const pick = (w, fit, seen) => PK.map((p) => [(fit ? (p === w[1] ? 0.5 : p === w[2] ? -0.5 : 0) : 0) + seen.reduce((t, k) => t + TB[p][k], 0) + (p === 'follow' ? 0.05 : 0), p]).sort((a, b) => b[0] - a[0])[0][1];
const WAY = { 'でたらめ': (w, c, h, r) => PK[Math.floor(r() * 3)], '全員 逃げる': () => 'lead', '全員 待つ': () => 'follow', '全員 追いこむ': () => 'late', '適性だけ見る': (w) => pick(w, true, []), '道だけ見る（2か所）': (w, c, h) => pick(w, false, h), '適性と道を見る（2か所）': (w, c, h) => pick(w, true, h), '道が全部見えたら': (w, c) => pick(w, true, c) };

function main(N) {
  const win = {}, who = [0, 0, 0, 0], ace = [0, 0], mv = [0, 0, 0], mc = [0, 0, 0], BOTH = '適性と道を見る（2か所）'; let late = 0, sec = 0, n1 = 0; for (const k in WAY) win[k] = 0;
  for (let n = 0; n < N; n++) {
    const r = rng(n + 1), c = [0, 1, 2, 3].map(() => KK[Math.floor(r() * 5)]), h1 = Math.floor(r() * 4), h2 = (h1 + 1 + Math.floor(r() * 3)) % 4, seen = [c[h1], c[h2]];
    const base = WHO.map((w) => ({ s: roll(r), plan: r() < 0.6 ? w[1] : PK[Math.floor(r() * 3)] })); // 相手は、6割は得意な作戦、あとはばらばら
    for (const k in WAY) {
      const z = race(base.map((q, i) => i < 4 ? { s: q.s, plan: WAY[k](WHO[i], c, seen, r) } : q), c, n + 9), g = first(z.t); win[k] += g < 4; if (k === BOTH && g < 4) who[g]++;
      n1++; sec += Math.max(...z.t); late += z.rank[2].indexOf(0) >> 2 !== g >> 2;
      for (let q = 1; q < 4; q++) WHO.forEach((w, i) => { const v = c[q] === w[3] ? 2 : c[q] === w[4] ? 0 : 1; mv[v] += z.rank[q - 1][i] - z.rank[q][i]; mc[v]++; });
    }
    // 1人だけ全部のステータスが15高い時：ほかの3人の作戦を考えたか、でたらめかで、どれだけ変わるか
    const st = n % 4, good = WHO.slice(0, 4).map((w) => pick(w, true, seen));
    [0, 1].forEach((bad) => { ace[bad] += first(race(base.map((q, i) => i > 3 ? q : { s: i === st ? Object.fromEntries(Object.entries(q.s).map(([k, v]) => [k, v + 15])) : q.s, plan: bad && i !== st ? PK[Math.floor(r() * 3)] : good[i] }), c, n + 9).t) < 4; });
  }
  const pc = (x, d) => Math.round(x / d * 100), out = {}; for (const k in WAY) { out[k] = pc(win[k], N); console.log(k.padEnd(14, '　') + out[k] + '%'); }
  const w4 = who.map((x) => pc(x, win[BOTH])), a0 = pc(ace[0], N), a1 = pc(ace[1], N);
  console.log(`勝った時の1着：${w4.map((x, i) => WHO[i][0] + ' ' + x + '%').join('・')}\n1人だけ強い時：ほかの3人も考える ${a0}%・ほかの3人はでたらめ ${a1}%`);
  console.log(`長さ ${(sec / n1).toFixed(0)}秒　300m の時とちがう組が勝つ ${pc(late, n1)}%　100mで動く順位：苦手 ${(mv[0] / mc[0]).toFixed(1)}・ふつう ${(mv[1] / mc[1]).toFixed(1)}・得意 ${(mv[2] / mc[2]).toFixed(1)}`);
  let ok = true; const need = (c, t) => { if (!c) { ok = false; console.log('  × ' + t); } }, both = out[BOTH], fixed = Math.max(out['全員 逃げる'], out['全員 待つ'], out['全員 追いこむ']);
  need(both - fixed >= 6, 'いつも同じ作戦でも勝ててしまう'); need(both >= out['適性だけ見る'] + 2, '適性に合わせるだけで足りてしまう'); need(both >= out['道だけ見る（2か所）'] + 2, '道を見るだけで足りてしまう'); need(both <= 60, '考えれば必ず勝てる形になっている'); need(out['道が全部見えたら'] >= both, '見えない所に意味がない');
  need(a0 - a1 >= 5, '強い1人だけで決まり、ほかの3人の作戦が効かない'); need(Math.max(...w4) <= 40 && Math.min(...w4) >= 12, '1着になる子がかたよっている');
  console.log(ok ? 'OK' : 'だめな所あり'); if (!ok) process.exitCode = 1;
}
if (require.main === module) main(+process.argv[2] || 700);
module.exports = { race, first, pick, WHO, KIND, PLAN, roll, rng };
