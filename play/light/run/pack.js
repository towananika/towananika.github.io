// 光の駅伝：9人が一度に走る個人戦（本人 2026-12-25「キャラ９人まで追加。」、2026-12-24「チームではなく個人戦にする。ベンチマークはやはりウマ娘」）。画面なし・node でも動く。確かめ：node play/tools/run-pack-sim.js
// 決まっていること（本人 2026-12-24）：9人が1人ずつ競い、勝つのは1着の子だけ。作戦を走る前に選ぶ、道は毎回少し変わり、まん中の2か所は走るまで分からない、適性を入れる、走行中は操作なし。応援する1人だけ作戦を選び、ほかの8人は自分で決める形は Claude の案
(function (root) {
  'use strict';
  const C = root.LightCourse || require('./course.js'), { rng, KIND, PART } = C, clamp = (x, a, b) => Math.max(a, Math.min(b, x)), ss = (k) => { k = clamp(k, 0, 1); return k * k * (3 - 2 * k); };
  const nrm = (r) => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r());
  const PLAN = { lead: '先に逃げる', follow: '中で待つ', late: '最後に追いこむ' }, PK = Object.keys(PLAN), STAT = { sp: '速さ', st: '体力', gu: 'ねばり', wi: '賢さ', he: '心' };
  // id, 作戦の得意・苦手, 場所の得意・苦手。あとの4人は、はじめの4人の1人ずつと、作戦も悩みもぶつかる子（ユナ×時間のない子、ソラ×やり直す子、ココ×わかるふりの子、リナ×最下位の子）。REST＝応援にまわる4人
  const WHO = [['coco', 'follow', 'lead', 'town', 'bridge'], ['sora', 'lead', 'late', 'river', 'town'], ['yuna', 'lead', 'follow', 'hill', 'river'], ['rina', 'late', 'lead', 'bridge', 'hill'],
    ['toki', 'lead', 'follow', 'town', 'hill'], ['mata', 'lead', 'late', 'town', 'bridge'], ['kagami', 'follow', 'lead', 'town', 'hill'], ['biri', 'late', 'lead', 'hill', 'town'], ['sumi', 'follow', 'lead', 'river', 'bridge']], // スミ（仮の名前）＝9人目。本人 2026-12-25「キャラ９人まで追加。」、カードで「この9人で入れる」
   
    REST = [['tou', 'follow', 'late', 'river', 'town'], ['mori', 'late', 'lead', 'hill', 'river'], ['haru', 'follow', 'late', 'bridge', 'town'], ['mio', 'late', 'lead', 'river', 'bridge']], N = WHO.length,
    COLOR = { coco: '#4fdcae', sora: '#ffd83d', yuna: '#5f86ff', rina: '#ff8a2e', toki: '#c3cbdc', mata: '#a284ff', kagami: '#ff92bd', biri: '#ff5b4d', sumi: '#93dcff' }; // その子の光の色。服の主役の色とそろえる（たすき・手首の灯・道の灯・上の印）
  // 速さの目安：大学の女子1500mの決勝は、1着が4分16〜21秒（関東インカレ 2022・2023・2025）。平均で時速約21km。ここは坂と風のある夜の町なので、少しおそい
  const P = { v: [5.5, 0.24], tau: 1.25, first: 0.13, tau0: 1.02, // はじめの100mは、だれもが場所をとるために出しきる（2025年の世界選手権・女子1500m決勝は、はじめの100mが止まった所から15.0〜15.6秒で、次の100mの16.2〜16.7秒より速い）。だれも得をしない
    race: [300, 0.03, 0.02], // 競り合いが効く残りの長さ（m）・追う子の上のせ・1人で前にいる子のゆるみ
    surge: [235, 70, 0.10, 0.55], // スパート：残り約235m（1人ずつ±28m）で、残った力のぶんだけ、2秒ほどではっきり速くなる（本人 2026-12-25「スパートのときより加速するように」）。苦しい子は、のびが半分くらい
    last: 0.07, // 最後の80mは、全員がもう1段上げる（だれも得をしない）
    tank: [0.823, 0.158], use: 3.2, burn: 0.87, dry: 0.5, fade: 0.13, guts: 0.825,
    air: 0.16, slip: 0.74, drag: 0.03, // 空気：抵抗は速さの2乗。1人で7.6m/秒なら、力の約16%が空気に使われる。すぐ後ろなら最大74%よけられる。だれの後ろでも同じ
    climb: [0.45, 0.5], bend: 0.7, grip: 4.7, gain: 1.6, // 坂：上りで増える力（Minetti 2002 の式）を、速さと体力に分けて受ける。曲がり角：外へふられるぶん、少しおそい
    gap: [4.5, 9.5], cruise: [1.0, 0.985], rush: [0.12, 0.085, 0.05], rise: 0.035, go: [440, 390, 320], top: [1.14, 0.16], // 待つ子・追いこむ子が先頭からあける間（m）、残り何mから出しきる走りに変わるか、出せる力の上
    even: { coco: -2.2, sora: 2.3, yuna: -0.2, rina: 0.9, toki: 1.7, mata: -1.3, kagami: 0.4, biri: 0.2, sumi: -1.8 }, planEven: { lead: 1.5, follow: -2.1, late: 0.1 }, // 作戦と場所の組みあわせで、勝ちやすさが少しかたよるのを、ならす（1＝1000分の1）
    hop: [0.12, 0.26], press: 0.103, kick: 0.347, will: 0.086, form: 0.005, fitHi: 0.978, fitLo: 1.022, placeHi: [1.026, 1.008], placeLo: [0.976, 0.993], up: 1.085, down: 0.92, lead: 0.991, late: 1.112,
    kind: { town: { sp: 1.6 }, river: { good: 'follow', bad: 'lead' }, bridge: { press: 2.2, use: 0.97, calm: 1, good: 'lead', bad: 'late' }, hill: { will: 1.9, good: 'late', bad: 'lead' }, down: { good: 'lead', bad: 'late' }, curve: { good: 'lead', bad: 'late' }, uturn: {}, tunnel: { calm: 1, good: 'follow' } } };
  // 坂の角度（高さ÷長さ）→ 平らな道の何倍の力がいるか
  const cost = (i) => (((((155.4 * i - 30.4) * i - 43.3) * i + 46.3) * i + 19.5) * i + 3.6) / 3.6;
  const roll = (r) => { const n = () => Math.round(40 + 40 * (r() + r()) / 2); return { sp: n(), st: n(), gu: n(), wi: n(), he: n() }; };

  // run：9人の { s: ステータス, plan }。course：LightCourse.make() の道
  function create(seed, run, course) {
    const L = course.L, r = rng(seed), A = run.map((q, k) => { const w = WHO[k]; return { k, id: w[0], s: q.s, plan0: q.plan, plan: q.plan, w, pm: q.place || null, /* 場所の得意・苦手を、WHO の代わりに渡す時だけ（育てる画面 ../grow/） */ x: 0, lat: 0, lv: 0, v: 0, a: 0, react: 0, tank: P.tank[0] + P.tank[1] * q.s.st / 100, pain: 0, will: 0, e: 1, form: 1 + nrm(r) * P.form + (course.even || P.even)[w[0]] / 1000 + (course.planEven || P.planEven)[q.plan] / 1000, pref: (r() - 0.5) * 0.8, rk: 0, kick: 0, hi: 0, hop: -1, leap: 0, ah: 99, air: 1, slip: 0, fin: 0, place: 0, behind: {}, duel: {} }; });
    // ならび順：毎回くじで決める
    const sr = rng(seed * 31 + 11), slot = A.map((a) => a.k); for (let i = N - 1; i > 0; i--) { const j = Math.floor(sr() * (i + 1)); [slot[i], slot[j]] = [slot[j], slot[i]]; } slot.forEach((k, i) => { A[k].lat = (i - (N - 1) / 2) * 0.86; }); for (const a of A) a.react = 0.13 + r() * 0.09 + (100 - a.s.wi) / 100 * 0.05;
    const o = { A, t: 0, n: 0, end: 0, ev: [], course, seed, order: A.slice(), marks: [] };
    o.step = (dt) => {
      o.t += dt; const X = A.map((a) => a.x), lx = Math.max(...X), x2 = o.order[1].x, Y = A.map((a) => a.lat), VV = A.map((a) => a.v);
      for (const a of A) {
        const s = a.s, u = a.x / L; if (a.fin) { const stop = L + 14.2 - (a.place || N) * 0.95 - 1.5, left = stop - a.x; // 着いた順に、奥から止まる
          a.a = left > 0.05 ? -a.v * a.v / (2 * left) : -9; a.v = Math.max(0, a.v + a.a * dt); if (a.v < 0.25) a.v = 0; a.x += a.v * dt; const to = [0, -1.45, 1.45, -2.6, 2.6, -0.75, 0.75, -2, 2][((a.place || N) - 1) % 9]; /* 1着の子が、まん中のいちばん前 */ a.lat += clamp((to - a.lat) * 1.3, -1.4, 1.4) * Math.min(1, a.v / 3) * dt; continue; }
        if (o.t < a.react) { a.a = 0; continue; }
        const kn = course.curv(a.x), sc = clamp(1 - kn * a.lat, 0.4, 2), id = course.kindAt(a.x), sl = course.slope(a.x), pl = P.kind[course.sub[course.iOf(a.x)]], cs = cost(sl), D = L - a.x, gap = lx - a.x; let ah = 99, pull = -1, near = 0, wall = 99, wv = 0, open = 1; for (let j = 0; j < N; j++) { if (j === a.k) continue; const d = (X[j] - X[a.k]) * sc, g = Math.abs(Y[j] - Y[a.k]); if (d > 0.3 && d < 9 && g < 1.3) open *= 1 - P.slip * Math.exp(-g * g / 0.3) * ss((d - 0.3) / 0.8) * Math.exp(-Math.max(0, d - 1.4) / 2.6); if (d > 0.3 && g < 1.6) { if (d < ah) ah = d; if (d < 3.6 && (pull < 0 || d < X[pull] - X[a.k])) pull = j; } if (d > -1 && d < 4) near++; if (u > 0.5 && Math.abs(d) < 2.5) a.duel[j] = (a.duel[j] || 0) + dt; if (d > 0 && d < 1.7 && g < 0.5 && d < wall) { wall = d; wv = VV[j]; } } a.ah = ah; const wind = Math.max(0, a.v + course.headwind(a.x)) / 7.6; a.slip = 1 - open; a.air = wind * wind * open; // 空気の力（1＝風のない所を、1人で7.6m/秒）
        const even = () => clamp(Math.pow(Math.max(0.02, a.tank - 0.06) / Math.max(0.03, 1 - u), 1 / P.use), 0.9, P.top[0] + P.top[1] * s.sp / 100);
        // 前半は集団で走る：逃げる子は前で引き、待つ子は先頭のすぐ後ろ、追いこむ子は集団の後ろ。残りが近づくと、残った力を使いきる走りに変わる
        let e = a.plan === 'lead' ? (D > P.go[0] ? (a.rk === 1 && lx - x2 > 9 ? P.cruise[1] : P.cruise[0]) : even()) : a.plan === 'late' ? (D > P.go[2] ? clamp(P.cruise[1] + (gap - P.gap[1]) * 0.012, 0.93, 1.05) : even()) : (D > P.go[1] ? clamp(P.cruise[1] + (gap - P.gap[0]) * 0.012, 0.93, 1.05) : even()); if (a.x < 170) e += P.rush[PK.indexOf(a.plan)] * (1 - ss((a.x - 70) / 90)); else if (D > P.go[0]) e += P.rise * ss((a.x - L * 0.5) / 300); // はじめの100mは位置をとるために速く → 落ち着く → 半分をすぎると、少しずつ上がる
        a.e += (e - a.e) * Math.min(1, dt * 2.2); e = a.e;
        let m = P.burn * (pl.use || 1) * Math.pow(cs, P.climb[1]) * (1 + P.air * a.air) / (1 + P.air) * (a.plan === a.w[1] ? P.fitHi : a.plan === a.w[2] ? P.fitLo : 1); if (pull >= 0) a.behind[pull] = (a.behind[pull] || 0) + dt; if (D < 500) m *= 1 - P.kick * s.sp / 100; if (near > 2) m *= 1 + P.press * (pl.press || 1) * (1 - (pl.calm ? s.wi : s.he) / 100) * Math.min(1, near / 5);
        const go = clamp(a.v / 6, 0, 1); a.tank = Math.max(0, a.tank - Math.pow(e, P.use) * m * go * a.v * dt / L); a.pain = ss((P.dry - a.tank) / P.dry); a.will = u > 0.7 ? a.pain * s.he / 100 : 0;
        const base = (P.v[0] + P.v[1] * (0.5 + (s.sp / 100 - 0.5) * (pl.sp || 1))) * Math.min(1.1, Math.pow(cs, -P.climb[0])) * (1 - P.bend * Math.min(0.03, Math.abs(kn)) - P.drag * clamp(a.air - 0.6, -0.6, 1.5)) * (a.pm ? a.pm[id] || 1 : id === a.w[3] ? P.placeHi[+(id === 'town')] : id === a.w[4] ? P.placeLo[+(id === 'town')] : 1) * (pl.good === a.plan ? P.up : pl.bad === a.plan ? P.down : 1) * (a.plan === 'lead' ? P.lead : a.plan === 'late' && D < P.go[2] ? P.late : 1);
        let want = base * a.form * e * (1 - a.pain * P.fade * (1 - P.guts * s.gu / 100) + a.will * P.will * (pl.will || 1)); if (wall < 1.25) want = Math.min(want, wv + (wall - 0.85) * 1.2); // 前がふさがっていると、すぐには抜けない
        if (D < P.race[0] + 60) want *= 1 + ss((P.race[0] + 60 - D) / 60) * (a.rk === 1 ? -P.race[2] * ss((lx - o.order[1].x - 1.5) / 5) : P.race[1] * ss((ah - 0.8) / 2) * (1 - ss((ah - 8) / 5)) * (1 - a.pain * (1 - s.gu / 100) * 0.6)); // 競り合い：前の背中が見える子は追う力が出て、1人で前にいる子は少しゆるむ。だから最後の直線まで決まらない
        if (!a.kick && D < P.surge[0] + a.pref * P.surge[1]) a.kick = o.t; if (a.kick) want *= 1 + P.surge[2] * (1 - a.pain * P.surge[3]) * ss((o.t - a.kick) / 1.1);
        want *= 1 + P.last * ss((a.x - L + 80) / 30); // 折り返し：回れる速さまで、手前からゆるめる（横むきの力は体重の約半分まで）。回りおわったら、もう一度上げる
        for (let q = 0; q <= 21; q += 3) { const k = course.curv(a.x + q); if (Math.abs(k) > 0.05) { const R = Math.max(1.7, 1 / Math.abs(k) - Math.sign(k) * a.lat), top = Math.sqrt(P.grip * R + 2 * 1.9 * Math.max(0, q - 2)); if (top < want) want = top; } }
        if (a.x < 120) want *= 1 + P.first * (1 - ss((a.x - 45) / 70)); a.a = clamp((want - a.v) / (want > a.v ? a.x < 45 ? P.tau0 : P.tau : 0.5), -2.6, 5.6); a.v = Math.max(0, a.v + a.a * dt); if (a.a > 0 && a.x > 30) a.tank = Math.max(0, a.tank - a.a * a.v * dt * P.gain / L); const adv = a.v * dt / Math.max(0.42, 1 - kn * a.lat); a.x += adv;
        // とびこえる所：14m手前で、とぶか、そのままふんでいくかを自分で決める（つかれきった子は、水たまりをふむ）。とぶと着地で少し、水の中を走るともう少し、速さが落ちる
        const hp = course.hops[a.hi]; if (hp && a.x > hp.s - 14) { if (a.hop !== a.hi) { a.hop = a.hi; const u = Math.sin((seed % 9973) * 12.9 + a.k * 78.2 + a.hi * 37.7) * 43758.5; a.leap = a.pain < 0.8 && u - Math.floor(u) > 0.4 ? 1 : 0; } if (a.x > hp.s + hp.len / 2 + 0.3) { a.v = Math.max(1, a.v - P.hop[1 - a.leap]); a.hi++; } }
        // 横の動き：曲がり角の内がわへ寄りながら、となりとぶつからない。前がふさがったら、あいている側へ出る
        const hw = course.half(a.x + 3) - 0.3, ahead = course.curv(a.x + 9); let to = clamp(clamp(ahead * 90, -1, 1) * hw * (Math.abs(ahead) > 0.05 ? 0.85 : 0.62) + a.pref * hw, -hw, hw); if (a.x < 26) to = a.lat + (to - a.lat) * ss((a.x - 6) / 20);
        if (wall < 1.7 && want >= wv - 0.1) { const f = (g) => { let n = 0; for (let j = 0; j < N; j++) if (j !== a.k && X[j] - X[a.k] > -0.8 && X[j] - X[a.k] < 3.2 && Math.abs(Y[j] - g) < 0.62) n++; return n + (Math.abs(g) > hw ? 9 : 0); }, l = f(a.lat - 0.85), q = f(a.lat + 0.85); to = a.lat + (l < q || (l === q && a.pref < 0) ? -1 : 1) * 0.9; }
        let f = clamp((to - a.lat) * 1.5, -1.1, 1.1); for (let j = 0; j < N; j++) { if (j === a.k) continue; const d = (X[j] - X[a.k]) * sc, g = Y[a.k] - Y[j]; if (Math.abs(d) < 1.1 && Math.abs(g) < 0.68) f += (g > 0 || (g === 0 && a.k > j) ? 1 : -1) * (0.68 - Math.abs(g)) * 5 * (1 - Math.abs(d) / 1.1); }
        if (a.x < 5) f *= a.x / 5; a.lv += (f - a.lv) * Math.min(1, dt * 5); a.lat = clamp(a.lat + a.lv * dt, -hw - 0.1, hw + 0.1);
        if (a.x >= L) { a.fin = o.t - (a.x - L) / Math.max(1, a.v); a.x = Math.max(a.x, L); o.n++; }
      }
      o.order.sort((p, q) => (p.fin && q.fin ? p.fin - q.fin : p.fin ? -1 : q.fin ? 1 : q.x - p.x)); o.order.forEach((a, i) => { if (!a.fin && a.rk && i + 1 < a.rk && o.t > 3) o.ev.push({ k: 'over', id: a.id, i: a.k, to: i + 1, t: o.t }); if (a.fin && !a.place) { a.place = i + 1; o.ev.push({ k: 'goal', id: a.id, i: a.k, place: a.place, t: o.t }); } a.rk = i + 1; });
      while (o.marks.length < course.N && o.order[4].x >= PART * (o.marks.length + 1)) o.marks.push(A.map((a) => a.rk)); // 場所ごとの順位（5番目の子が着いた時）
      if (o.n === N && !o.end) o.end = o.t; return o; };
    return o;
  }
  const play = (seed, run, course, dt) => { const o = create(seed, run, course); while (!o.end && o.t < 600) o.step(dt || 1 / 10); return o; };
  // 9人ぶんの、きょうの調子（ステータス）と作戦。自分で決める子は、6割が得意な作戦で来る。応援する子の所は、呼ぶ側で入れかえる
  function field(seed) { const r = rng(seed); return WHO.map((w) => ({ s: roll(r), plan: r() < 0.6 ? w[1] : PK[Math.floor(r() * 3)] })); }
  // 走り終わったあと：同じレースをもう一度、応援した子の作戦だけ変えて走らせてみる。着順（同じなら、1着との差）が良くなるほうを返す
  function other(seed, run, course, me) { const val = (q) => { const o = play(seed, q, course), a = o.A[me]; return { place: a.place, d: Math.min(...o.A.filter((x) => x !== a).map((x) => x.fin)) - a.fin }; }, b = val(run); let best = null; for (const p of PK) { if (p === run[me].plan) continue; const q = run.slice(); q[me] = { s: run[me].s, plan: p }; const v = val(q); if (!best || v.d > best.gap) best = { plan: p, gap: v.d, d: v.d - b.d, place: v.place, up: b.place - v.place }; } return best; }
  // 遊ぶ人への目安：得意・苦手と、見えている場所だけから。数字＝その場所で何秒とくをするか（でたらめな作戦のレース400回から出した）。まだ暗い所は、出やすさの平均
  const TIP = { lead: { town: 0, river: -2.29, bridge: 1.76, hill: -0.94, down: 0.94 }, follow: { town: 0, river: 1.49, bridge: -0.94, hill: 0, down: 0 }, late: { town: 0, river: 0.94, bridge: 0.14, hill: 0.81, down: -0.81 } }, FIT = [0.95, -1.05];
  const suit = (k, course, o) => { o = o || {}; return PK.map((p) => { let v = o.fit === false ? 0 : p === WHO[k][1] ? FIT[0] : p === WHO[k][2] ? FIT[1] : 0; if (course) for (const i in course.alt) if (o.all || course.seen.includes(+i)) { let m = 0; for (const q in course.alt[i]) m += course.alt[i][q] * TIP[p][q]; v += TIP[p][course.sub[i]] - m; } return [v, p]; }).sort((a, b) => b[0] - a[0])[0][1]; };
  root.LightPack = { P, PLAN, PK, STAT, WHO, REST, COLOR, N, roll, field, create, play, other, suit, TIP, rng };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightPack;
})(typeof window !== 'undefined' ? window : globalThis);
