// 走る企画書（play/light/plan/run.html）の育成の数字を試す。画面なし。
// 使い方：node play/tools/run-plan-sim.js [回数=4000]
// 主人公1人ぶんの4週間。光がくすむ理由は「体のつかれ」と「心のおもさ」の2つで、光だけでは見分けられない。
// 前の日のできごとと合わせて読むと見分けられる。重荷は、合った選び方をするまで残る。いらない休みは、その日を使ってしまう。
// 確かめること：何も見ない順番（5,460とおり）でも、きのうを読まず光だけで回すやり方（1,020とおり）でも、勝ちにくいこと。
//   直した抜け道：1つめの案は「いっしょに走る→休む」だけで92%。3つめの案は「話す→だめなら休む」で62%（2026-12-23）。
//   いまは、重荷が合った選び方で1段ずつ軽くなり、はずすと重くなることがある。相手の強さは、読む人が4回に3回ほど勝つように合わせた。
// 数字は企画の仮のもの。楽しいかどうかは、ここではわからない。
'use strict';
const P = {
  days: 28, races: [7, 14, 21, 28], exam: [15, 20],
  grow: { run: 4, with: 2.6 }, eff: [1, 0.35, 0.05], // 重荷が0・1・2のときの、練習の伸び
  tire: 0.1, tireRun: 0.12, heavy: 0.17, examUp: 0.08,   // 体／心の重荷がふえる見こみ（走った次の日は、体がつかれやすい）
  brood: 0.6, late: 0.6, fade: 0.05, withHelp: 0.2, hurt: 0.3,       // 心がおもい日にひとりで休むと考えこむ／体がつかれた日に話しこむと寝不足になる／ひとりでに軽くなる／いっしょに走って軽くなる／無理をして足を痛める
  bond: { run: 0, with: 3, talk: 5, rest: 0 }, refuse: 0.35, // 絆が浅いと、「休もう」「話そう」を断って走る
  fog: 0.14, load: [0, -4, -9], hand: 0.06, cheer: 0.8, noise: 4,
  start: { p: 20, b: 10 }, rival: [28.8, 43.7, 59.5, 60.6]
};
const ACT = ['run', 'with', 'talk', 'rest'];
let s = 1; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
const gauss = () => Math.sqrt(-2 * Math.log(rnd())) * Math.cos(6.283185 * rnd());
// dim＝光がくすんで見えるか（絆が浅いほど見まちがえる）。acc＝前の日のできごとから、理由を正しく読める割合
const read = (acc) => (g, dim) => {
  if (!dim) return g.b < 25 ? 'with' : 'run';
  const heart = g.M > g.T || (g.M === g.T && rnd() < 0.5);
  return heart === (rnd() < acc) ? 'talk' : 'rest';
};
const STYLE = {
  '練習だけ': () => 'run',
  '「大丈夫」を信じる': (g) => g.T === 2 && g.M === 2 ? 'rest' : g.d % 5 === 0 ? 'talk' : 'run', // 限界まで「大丈夫」と言う
  'でたらめ': () => ACT[Math.floor(rnd() * 4)],
  '光だけを見て、くすんだら休む': (g, dim) => dim ? 'rest' : g.b < 25 ? 'with' : 'run',
  '光とできごとを合わせて読む': read(0.85)
};
function season(pick, cheer) {
  const g = Object.assign({ d: 0, T: 0, M: 0, hurt: 0, hurts: 0, prev: '' }, P.start), res = []; let last = null;
  for (g.d = 1; g.d <= P.days; g.d++) {
    const ex = g.d >= P.exam[0] && g.d <= P.exam[1] ? P.examUp : 0;
    if (rnd() < P.tire + ex + (g.prev === 'run' ? P.tireRun : 0)) g.T = Math.min(2, g.T + 1);
    if (rnd() < P.heavy + ex) g.M = Math.min(2, g.M + 1); else if (g.M && rnd() < P.fade) g.M--;
    const real = g.T + g.M > 0, dim = rnd() < P.fog * (1 - Math.min(g.b, 80) / 100) ? !real : real;
    g.dark = dim ? (g.dark || 0) + 1 : 0; // くすんで見えた日が、何日つづいているか
    let a = pick(g, dim);
    if ((a === 'rest' || a === 'talk') && rnd() < P.refuse * (1 - Math.min(g.b, 50) / 50)) a = 'run';
    if (g.hurt) { a = 'rest'; g.hurt--; }
    const e = P.eff[Math.max(g.T, g.M)];
    if (a === 'run' || a === 'with') {
      if (g.T === 2 && rnd() < P.hurt) { g.hurt = 2; g.hurts++; } else g.p += P.grow[a] * e;
      if (a === 'with' && g.M && rnd() < P.withHelp) g.M--;
    } else if (a === 'rest') { g.T = Math.max(0, g.T - 1); if (g.M && rnd() < P.brood) g.M = 2; }
    else { g.M = Math.max(0, g.M - 1); if (g.T && rnd() < P.late) g.T = 2; }
    g.b = Math.min(100, g.b + P.bond[a]); g.prev = a;
    const r = P.races.indexOf(g.d);
    if (r >= 0) {
      const raise = g.p + P.load[Math.max(g.T, g.M)] + g.b * P.hand, ch = cheer * P.cheer * 3, m = raise + ch + gauss() * P.noise - P.rival[r];
      res.push(m); last = { raise, ch, m };
    }
  }
  return { res, last, g };
}
function rate(pick, cheer, n, seed) { s = seed; const w = [0, 0, 0, 0]; let h = 0; for (let i = 0; i < n; i++) { const r = season(pick, cheer); r.res.forEach((x, j) => { if (x > 0) w[j] += 1 / n; }); h += r.g.hurts / n; } return { w, h }; }
// 何も見ない順番を全部ためし、いちばん強いものを数えなおす
function bestBlind(n) {
  const all = [];
  for (let L = 1; L <= 6; L++) for (let c = 0; c < 4 ** L; c++) { const q = []; for (let i = 0, x = c; i < L; i++, x >>= 2) q.push(ACT[x & 3]); all.push([rate((g) => q[(g.d - 1) % L], 1, 60, 77).w[3], q]); }
  all.sort((a, b) => b[0] - a[0]);
  return all.slice(0, 40).map(([, q]) => [rate((g) => q[(g.d - 1) % q.length], 1, n, 4242).w[3], q]).sort((a, b) => b[0] - a[0])[0];
}
// きのうのできごとを読まず、光だけで回すやり方の総当たり：くすんで1日目・2日目…にすること（長さ1〜4のくり返し）×明るい日にすること
// 2回目の採点で「話す→だめなら休む」が62%勝つと見つかった。重荷が一度に1段ずつ軽くなり、はずすと重くなる形に直した。
function bestLight(n) {
  const all = [];
  for (const br of ['run', 'with', 'mix']) for (let L = 1; L <= 4; L++) for (let c = 0; c < 4 ** L; c++) {
    const q = []; for (let i = 0, x = c; i < L; i++, x >>= 2) q.push(ACT[x & 3]);
    const pick = (g, dim) => dim ? q[(g.dark - 1) % L] : br === 'mix' ? (g.b < 25 ? 'with' : 'run') : br;
    all.push([rate(pick, 1, 150, 77).w[3], q, br, pick]);
  }
  all.sort((a, b) => b[0] - a[0]);
  return all.slice(0, 40).map(([, q, br, pick]) => [rate(pick, 1, n, 4242).w[3], q, br, pick]).sort((a, b) => b[0] - a[0])[0];
}
module.exports = { P, STYLE, season, rate, bestBlind, bestLight, read };
if (require.main === module) {
  const N = +process.argv[2] || 4000, pct = (x) => (100 * x).toFixed(0).padStart(3) + '%', T = {};
  const [bw, bq] = bestBlind(N); STYLE['見ないで回す（5,460とおりで最強）'] = (g) => bq[(g.d - 1) % bq.length];
  const [lw, lq, lb, lp] = bestLight(N); STYLE['きのうを読まず、光だけで回す（1,020とおりで最強）'] = lp;
  console.log('何も見ない順番で最強：', bq.join('→'), '｜ 光だけで最強：くすんだ日', lq.join('→'), '明るい日', lb);
  console.log('育て方：第4週に先に着く割合 応援なし/ふつう/合う言葉 ｜ 週ごと（ふつう）｜ 足を痛めた回数');
  for (const k of Object.keys(STYLE)) { const r = [0, 1, 2].map((c) => rate(STYLE[k], c, N, 4242)); T[k] = r.map((x) => x.w[3]); T[k].wk = r[1].w; console.log(k, T[k].map(pct).join('/'), '｜', r[1].w.map(pct).join(' '), '｜', r[1].h.toFixed(1)); }
  s = 777; const M = [], ks = Object.keys(STYLE);
  for (let i = 0; i < N * 3; i++) { const r = season(STYLE[ks[Math.floor(rnd() * ks.length)]], Math.floor(rnd() * 3)).last; M.push([r.raise, r.ch, r.m - r.raise - r.ch]); }
  const v = [0, 1, 2].map((j) => { const a = M.reduce((x, m) => x + m[j], 0) / M.length; return M.reduce((x, m) => x + (m[j] - a) ** 2, 0) / M.length; }), S = v[0] + v[1] + v[2];
  console.log('差を動かすもの 育て方', pct(v[0] / S), '応援', pct(v[1] / S), '当日の運', pct(v[2] / S));
  const A = T['光とできごとを合わせて読む'];
  const ok = [['きのうを読まず、光だけで回すと、最強でも50%以下', lw <= 0.5], ['見ない順番は、最強でも50%以下', bw <= 0.5], ['合わせて読むと65〜85%', A[1] >= 0.65 && A[1] <= 0.85], ['合わせて読むほうが、光だけの最強より20ポイント以上強い', A[1] - lw >= 0.2],
    ['合わせて読むほうが、見ない最強より20ポイント以上強い', A[1] - bw >= 0.2], ['第3週は、読める人でも30〜50%', A.wk[2] >= 0.3 && A.wk[2] <= 0.5], ['練習だけは25%以下', T['練習だけ'][1] <= 0.25], ['応援の効き目は25ポイント以下', ks.every((k) => T[k][2] - T[k][0] <= 0.25)], ['育て方が差の60%以上', v[0] / S >= 0.6]];
  ok.forEach(([n, r]) => console.log(r ? 'OK' : 'NG', n)); process.exitCode = ok.every((x) => x[1]) ? 0 : 1;
}
