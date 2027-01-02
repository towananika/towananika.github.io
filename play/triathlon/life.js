// 3つの町の暮らしと経済（画面なし、node でも動く）。みんなが毎日、自分で仕事か活動を選ぶ
// 本人の決定（2027-01-02）：「はしもとにかぎらずみな自由にお仕事や活動ができる。」「経済システムを導入」「もらったお金は１時間１すなである。」「橋本銀行を設立。」
// 決まりは共有フォルダ economy の「自由経済と銀行.md」「橋本銀行.json」。ここの係数（人の好み、食べ物のとれ方、値段の幅）は案
// 1日ずつ進める。ゆれは日付と人から作るので、同じ日付なら、だれの画面でも同じ結果。10年（SPAN日）ごとに、ふつうの年の形から数え直す（遠い日でもすぐ出せるように）
(function (root) {
  'use strict';
  const SPAN = 3650, SLOT = 3; // 1日は午前と午後の2回。1回は3時間
  const rnd = (a, b, c) => { let h = Math.imul(a + 1, 374761393) ^ Math.imul(b + 7, 668265263) ^ Math.imul(c + 13, 2147483647); h = Math.imul(h ^ h >>> 13, 1274126177); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
  // 仕事と活動。life：くらしの仕事（分け合う。すなは付かない）、pay：売る物と、たのまれた仕事（1時間1すな）、ほかは活動（お金は出ない）
  // e：つかれ、need：1人1日に要る時間
  const ACT = {
    food: { n: '田畑と魚とり', life: 1, e: .2, need: .5, out: 1 }, cook: { n: '料理と片づけ', life: 1, e: .12, need: .35 }, home: { n: '家と水と道の手入れ', life: 1, e: .2, need: .4, out: 1 }, care: { n: '手当てと世話', life: 1, e: .14, need: .15 }, watch: { n: '見回り', life: 1, e: .1, need: .1, out: 1 },
    make: { n: '物作り', pay: 1, e: .12 }, job: { n: 'たのまれた仕事', pay: 1, e: .15 },
    rest: { n: '休む', e: -.3 }, play: { n: '遊ぶ', e: -.06 }, learn: { n: '学ぶ', e: .02 }, meet: { n: '人に会う', e: -.08 }, sing: { n: '歌う', e: -.08 }, study: { n: '調べて研究する', e: .04 },
    build: { n: '町の工事', work: 1, e: .15, out: 1 }, // 本人「全文明、開発をいつも最大最速にする」：手の空いた人が次の工事へ。みんなの物を作る仕事なので、すなは付かない
  }, AK = Object.keys(ACT), LIFE = AK.filter((k) => ACT[k].life), FUN = AK.filter((k) => !ACT[k].life && !ACT[k].pay && !ACT[k].work), IX = Object.fromEntries(AK.map((k, i) => [k, i]));
  // 品物。t：1つ作る時間、m：材料、w：いたむ分。値段のもとは t+m+w（すな）。by：作る町、from：作り始める日、use：大人1人が1か月にほしい数
  const GOODS = {
    sweet: { n: 'おやつ（せんべい10枚）', t: .8, m: .15, w: .05, by: 'ame', use: .35 }, cloth: { n: '布の袋とふきん', t: .85, m: .1, w: .05, by: 'ame', use: .2 }, note: { n: 'ノートとこま', t: .4, m: .08, w: .02, by: 'ame', use: .2 },
    fish: { n: '干し魚', t: .15, m: .03, w: .02, by: 'moto', use: 1.3 }, soap: { n: 'せっけんとろうそく', t: .15, m: .04, w: .01, by: 'moto', use: .9 }, tool: { n: '道具の直し', t: .9, m: .05, w: .05, by: 'moto', use: .12 },
    board: { n: '板', t: .7, m: .2, w: .1, by: 'hashi', from: 190, use: .1 }, cell: { n: '電池の貸し出し', t: .22, m: .01, w: .07, by: 'hashi', from: 951, use: .45 },
  }, GK = Object.keys(GOODS), base = (g) => +(GOODS[g].t + GOODS[g].m + GOODS[g].w).toFixed(2), LOW = .8, HIGH = 1.3;
  const TOWN = { ame: { n: '雨坂' }, moto: { n: 'もとまち' }, hashi: { n: '橋本' } }, TK = Object.keys(TOWN);
  // 名前のある住民。a：大人、o：お年寄り、c：子ども、i：AI、like：とくに好きなこと
  const P0 = [
    ['mio', 'ミオ', 'ame', 'c', 'learn', 'sing'], ['genta', 'ゲンタ', 'ame', 'c', 'play', 'meet'], ['sora', 'ソラ', 'ame', 'c', 'study', 'play'], ['ko', '小さい子', 'ame', 'c', 'play', 'sing'],
    ['ta', '田の人', 'ame', 'a', 'food', 'rest'], ['hata', '畑の人', 'ame', 'a', 'food', 'meet'], ['ichi', '市場の人', 'ame', 'a', 'make', 'meet'], ['hako', '荷物を運ぶ人', 'ame', 'a', 'job', 'play'], ['dai', '家を直す人', 'ame', 'a', 'home', 'make'], ['mi', '見回りの人', 'ame', 'a', 'watch', 'study'], ['oji', '荷車のおじさん', 'ame', 'a', 'job', 'home'], ['hoken', '手当ての人', 'ame', 'a', 'care', 'learn'], ['dai2', '台所の人', 'ame', 'a', 'cook', 'sing'], ['oya', 'おおやまさん', 'ame', 'a', 'care', 'meet'], ['oba', 'おばあさん', 'ame', 'o', 'sing', 'cook'],
    ['miha', '見はり役', 'moto', 'a', 'watch', 'study'], ['kan', '看護の人', 'moto', 'a', 'care', 'meet'], ['mhata', 'もとまちの畑の人', 'moto', 'a', 'food', 'rest'], ['chichi', '漁に出るお父さん', 'moto', 'a', 'food', 'play'], ['nigu', '荷車の人', 'moto', 'a', 'job', 'meet'], ['hayate', 'ハヤテ', 'moto', 'c', 'play', 'learn'],
    ['tsukuru', 'つくる', 'hashi', 'i', 'make', 'home'], ['mamoru', 'まもる', 'hashi', 'i', 'watch', 'home'], ['kurashi', 'くらし', 'hashi', 'i', 'meet', 'food'], ['naosu', 'なおす', 'hashi', 'i', 'job', 'home', 684], ['shiraberu', 'しらべる', 'hashi', 'i', 'study', 'watch', 684], ['hakobu', 'はこぶ', 'hashi', 'i', 'job', 'make', 1277], ['sodateru', 'そだてる', 'hashi', 'i', 'food', 'study', 1277], ['tsutaeru', 'つたえる', 'hashi', 'i', 'meet', 'study', 1277],
  ];
  // 100年後の町（2027-01-02 本人「100年後から以前の街データは削除してよい」）：人が多いので、全員を1人ずつは計算しない。80人ほどを見本にして、F 倍で見せる。店も銀行も開いた後（OFF 日目）から数える
  let F = 1, OFF = 0;
  let GROW = [[273, 16], [700, 21], [1065, 24], [1430, 28], [1795, 32]]; // 雨坂の人数の見こみ（地図の work.popr のまん中）。そのあとは同じ
  let MOTO = 45;
  const BANK = { open: 634, fee: .1, share: .3, keep: 230, give: [.5, .3, .2] };
  const make = () => {
    const l = P0.map(([k, n, t, a, x, y, from]) => ({ k, n, t, a, from: from || 0, love: [x, y] })), mix = ['a', 'a', 'c', 'a', 'o', 'a', 'c'];
    const like = (i) => AK.filter((k) => k !== 'rest'), more = (t, n, from, j, name) => { const i = l.length, a = mix[j % 7], c = like(i), kids = ['play', 'learn', 'sing', 'meet', 'study'], pool = a === 'c' ? kids : c; l.push({ k: t + j, n: name, t, a, from, love: [pool[Math.floor(rnd(i, 1, 1) * pool.length)], pool[Math.floor(rnd(i, 2, 2) * pool.length)]] }); };
    for (let j = 0; l.filter((p) => p.t === 'moto').length < MOTO; j++) more('moto', 0, 0, j, { a: 'もとまちの大人', c: 'もとまちの子', o: 'もとまちのお年寄り' }[mix[j % 7]]);
    let j = 0; for (const [d, n] of GROW) while (l.filter((p) => p.t === 'ame').length < n) more('ame', 0, d, j++, '新しく来た' + { a: '大人', c: '子', o: 'お年寄り' }[mix[(j - 1) % 7]]);
    l.forEach((p, i) => { p.i = i; p.like = AK.map((k, x) => (k === p.love[0] ? .5 : k === p.love[1] ? .36 : rnd(i, x, 3) * .26)); }); return l;
  };
  let PEOPLE = make();
  // あなたの言葉で決まった町の決まり（soudan.js の sim）：{ rain: 決めた日, work: …, week: … }。決めた日から先だけに効く
  let RU = {}; function rule(o) { const k = JSON.stringify(o || {}); if (k !== JSON.stringify(RU)) { RU = o || {}; S = null; } } const ru = (k, d) => RU[k] != null && d - OFF >= RU[k];
  const DEV = .42; // 工事の選びやすさ（案）。つかれたら休む、は変えない
  const mon = (d) => new Date(Date.UTC(2002, 8, 1 + Math.floor(d))), rain = (d) => rnd(Math.floor(d), 5, 9) < (/^[5689]$/.test(mon(d).getUTCMonth()) ? .38 : .24);
  const crop = (y) => { const r = rnd(y, 77, 4); return L.bad ? L.bad(y) : r < .08 ? .65 : .85 + r * .25; }; // その年のでき。約12年に1回は不作
  let cnt = {}, edge = []; const edges = () => { cnt = {}; edge = [...new Set(PEOPLE.map((p) => p.from))].sort((a, b) => b - a); }; edges();
  function setup(ame, moto, off) { F = Math.max(1, Math.ceil((ame + moto) / 80)); OFF = 3653 + (off || 0); MOTO = Math.max(8, Math.round(moto / F)); GROW = [[0, Math.max(16, Math.round(ame / F))]]; PEOPLE = make(); edges(); S = null; L.PEOPLE = PEOPLE; L.F = F; L.OFF = OFF; }
  const era = (day) => edge.find((e) => e <= day), memo = (k, t, day, f) => { const q = k + t + era(day); return cnt[q] || (cnt[q] = f(era(day))); };
  const live = (t, day) => memo('l', t, day, (e) => PEOPLE.filter((p) => p.t === t && p.from <= e)), num = (t, day) => live(t, day).length;

  // はじめの形。day は数え始める日
  function start(day) {
    const s = { day, t: {}, tired: PEOPLE.map(() => .3), last: PEOPLE.map(() => -1), now: PEOPLE.map(() => null), debt: { 'ame-moto': 0, 'ame-hashi': 0, 'moto-hashi': 0 }, paid: 0, made: 0, bank: { on: 0, loan: 0, fee: 0 }, log: { hunger: 0, help: 0, idle: 0 } };
    for (const k of TK) {
      const n = num(k, day), g = grown(k, day), t = { food: k === 'hashi' ? 0 : n * (day ? 60 : 75), care: 1, late: {}, stock: {}, price: {}, wallet: k === 'hashi' ? 0 : 3 * g, fund: k === 'hashi' ? (day ? BANK.keep : 20) : 3 * g, born: 0, n, g, hours: {}, ill: 0 }; // 1人3すな。金庫にも同じだけ
      for (const a of LIFE) t.late[a] = 0; for (const x of GK) { t.stock[x] = k === 'hashi' || !(GOODS[x].from > day) ? (k === 'hashi' && GOODS[x].by !== 'hashi' ? 0 : want(x, k, g) * (GOODS[x].from > day ? 0 : 1)) : 0; t.price[x] = base(x); } s.t[k] = t;
    } return s;
  }
  const grown = (t, day) => memo('g', t, day, (e) => [PEOPLE.filter((p) => p.t === t && p.a !== 'c' && p.a !== 'i' && p.from <= e).length])[0];
  const want = (x, k, g) => GOODS[x].use * g * 1.5; // 店に置きたい数：1か月半の分
  const all = (x, s) => GOODS[x].use * (s.t.ame.g + s.t.moto.g); // 2つの町が1か月に使う数

  // 1人が、いまの町を見て、自分で選ぶ。返すのは [何を, 理由]
  function choose(s, p, half, left, wet, sick) {
    const r0 = rnd(p.i, s.day * 2 + half, 5) * 997, t = s.t[p.t], z = s.tired[p.i], kid = p.a === 'c', ai = p.a === 'i', old = p.a === 'o'; let best = -9, pick = 'rest', why = 'like'; if (sick) return ['rest', 'sick'];
    let top = '', most = .25; for (const k of LIFE) { const v = left[k] > 0 ? t.late[k] + left[k] / (t.n * ACT[k].need + 1) * .5 : 0; if (v > most) { most = v; top = k; } } // 町にいちばん足りない仕事は、選びやすい
    for (let i = 0; i < AK.length; i++) {
      const k = AK[i], a = ACT[k]; if (kid && (a.pay || a.work || a.life && k !== 'cook' && k !== 'food')) continue; // 子どもは遊びと学びが中心。お金の仕事はしない
      let need = 0; if (a.work) need = old ? .1 : ai ? .6 : DEV; else if (a.life) { if (left[k] <= 0) continue; need = Math.min(1.1, .32 + left[k] / (t.n * a.need + 1) * .32 + t.late[k] * .12 + (k === top ? .12 : 0)) * (kid ? .25 : old ? .6 : 1); if (k === 'food' && p.t !== 'hashi' && t.food < t.n * 40) need += kid ? 0 : .3; }
      else if (a.pay) { if (left[k] <= 0 || old && k === 'job') continue; need = .3 + Math.min(.3, left[k] / (t.n + 4) * .3); } else need = kid ? (k === 'play' || k === 'learn' ? .4 : .18) : k === 'rest' ? 0 : .1;
      let v = p.like[i] + need + (r0 * (i * 1.37 + 1)) % 1 * .24 - (a.e > 0 ? z * a.e * (ai ? 1 : 4.2) : 0) + (k === 'rest' ? z * (ai ? .2 : .95) : 0) - (s.last[p.i] === i ? .17 : 0) - (wet && a.out ? ru('work', s.day) ? 0 : ru('rain', s.day) && !(k === 'food' && t.food < t.n * 40) ? .9 : .22 : 0) - (!kid && !ai && s.day % 7 === 6 && ru('week', s.day) && (a.pay || a.work || k === 'home' || k === 'watch') ? .9 : 0);
      if (v > best) { best = v; pick = k; why = k === 'rest' ? 'tired' : a.work ? 'dev' : p.like[i] >= .36 ? 'like' : need > .42 && !kid ? 'need' : s.last[p.i] >= 0 && ACT[AK[s.last[p.i]]].e > .1 && a.e <= .04 ? 'change' : 'mood'; }
    }
    // 町にいちばん足りない仕事を、ことわって休んだ時
    if (pick === 'rest' && !kid && LIFE.some((k) => t.late[k] > 1)) why = 'no'; return [pick, why];
  }

  // 次の取り入れ（6月12日、10月20日）まで、倉が足りなさそうな時。魚とりと野菜をふやす
  const lean = (t, m) => { const y = m.getUTCFullYear(), a = [Date.UTC(y, 5, 12), Date.UTC(y, 9, 20), Date.UTC(y + 1, 5, 12)].find((x) => x > +m), b = (a - m) / 864e5; return t.food < t.n * (b * .8 + 12); };
  function step(s) {
    const d = s.day, m = mon(d), M = m.getUTCMonth(), D = m.getUTCDate(), wet = rain(d), fresh = d % SPAN === 0;
    for (const k of TK) {
      const t = s.t[k], n = num(k, d), g = grown(k, d); if (g > t.g) { t.wallet += 3 * (g - t.g); } if (n > t.n && k !== 'hashi') t.food += (n - t.n) * 20; t.n = n; t.g = g; // 新しく来た人にも3すな。食べ物を少し持って来る
      const left = {}, did = {}; for (const a of AK) did[a] = 0;
      if (k === 'hashi') { left.food = d > 230 ? 3 : 0; left.cook = left.care = 0; left.home = 6; left.watch = 2; } else for (const a of LIFE) left[a] = ACT[a].need * n * (a === 'food' ? [.6, .6, 1, 1.2, 1.3, 1.2, 1, .9, 1.2, 1.6, .9, .6][M] : 1) + t.late[a] * n * ACT[a].need * .5; if (k !== 'hashi' && (t.lean = lean(t, m) ? 1 : 0)) left.food += n * ACT.food.need;
      // 売る物は、店に置きたい数より少ない時だけ作る。金庫が空なら、たのまない
      let mk = 0; for (const x of GK) { const q = GOODS[x]; if (q.by !== k || q.from > d) continue; const aim = want(x, k, k === 'hashi' ? s.t.ame.g + s.t.moto.g : g) + all(x, s), lack = aim * 1.15 - t.stock[x]; if (lack > 0) mk += lack * q.t / 8; } const rich = k === 'hashi' || t.fund > 0;
      left.make = rich ? mk : 0; left.job = k === 'hashi' ? (d >= 456 ? 2 : 0) : g * .05; if (!rich) left.job = 0;
      const today = live(k, d), off = Math.floor(rnd(d, 3, 1) * today.length);
      for (let half = 0; half < 2; half++) for (let j = 0; j < today.length; j++) {
        const p = today[(j + off) % today.length], sick = p.a !== 'i' && rnd(p.i, Math.floor(d / 4), 21) < (M < 2 || M > 10 ? .035 : .015), [a, w] = choose(s, p, half, left, wet, sick), h = SLOT * (p.a === 'c' ? .3 : p.a === 'o' ? .6 : 1), q = ACT[a];
        if (q.life || q.pay) { left[a] -= h; did[a] += h; } else did[a] += SLOT; if (half === Math.floor(rnd(p.i, d, 31) * 2)) s.now[p.i] = [a, w]; s.last[p.i] = IX[a]; s.tired[p.i] = Math.max(0, Math.min(1, s.tired[p.i] + q.e - .05));
      }
      // 残った仕事は、次の日に回す。たまったら、人気のない仕事はロボットと機械が受け持つ（1日の時間に限りがある）
      let bot = k === 'hashi' ? 20 : k === 'ame' ? 4 : 3; for (const a of LIFE) { if (k === 'hashi') continue; const w = n * ACT[a].need; if (left[a] > 0 && t.late[a] > .6 && a !== 'care') { const b = Math.min(bot, left[a]); left[a] -= b; bot -= b; did[a] += b; } t.late[a] = Math.max(0, Math.min(4, t.late[a] * .5 + Math.max(0, left[a]) / w * .5)); }
      if (k !== 'hashi') {
        const q = Math.min(2.2, did.food / (n * ACT.food.need)), low = t.food < n * 30 ? 1.3 : 1; t.care += (Math.min(1, q) - t.care) / 60; // 田畑の世話がどれだけできたか（60日のならし）
        t.food += n * .3 * q * low * (wet ? .8 : 1); const y = Math.floor((d + 243) / 365), cr = crop(y * 3 + (k === 'moto' ? 1 : 0)), c = .55 + .45 * Math.min(1, t.care * 1.15);
        if (M === 9 && D === 20) t.food += n * 365 * .72 * cr * c; if (M === 5 && D === 12) t.food += n * 365 * .2 * cr * c; t.food *= .9996;
        const eat = Math.min(n, t.food); t.food -= eat; if (eat < n * .999) { s.log.hunger += n - eat; t.ill++; } t.food = Math.min(t.food, n * 480);
      } else if (M === 9 && D === 10 && d > 300) t.food = Math.min(4000, t.food + 2600 * crop(Math.floor(d / 365) * 3 + 2));
      // 作る。働いた時間だけ、金庫が1時間1すなを払う（橋本は町の金庫に入るので、出て行かない）
      let hm = did.make; if (k === 'hashi') { hm += Math.min(bot, Math.max(0, left.make)); } const lk = GK.filter((x) => GOODS[x].by === k && !(GOODS[x].from > d)).sort((a, b) => t.stock[a] / all(a, s) - t.stock[b] / all(b, s)); for (const x of lk) { const q = GOODS[x], aim = (want(x, k, k === 'hashi' ? 0 : g) + all(x, s) * 1.5) * 1.15, c = Math.min(hm, Math.max(0, aim - t.stock[x]) * q.t); t.stock[x] += c / q.t; hm -= c; if (k !== 'hashi') { t.fund -= c; t.wallet += c; s.paid += c; } else { t.fund -= c * .1; } }
      const jb = did.job; if (k !== 'hashi') { const c = Math.min(Math.max(0, t.fund), jb * .15); t.fund -= c; t.wallet += c; s.paid += c; } else if (d >= 456) t.fund += jb * .12; // たのまれた仕事は、ほとんど人から人へ。町からは少し
      for (const a of AK) t.hours[a] = (t.hours[a] || 0) * .967 + did[a] * .033; // 1か月のならし
      // 買う。店の品は金庫にもどり、そのぶんのすなは消える
      if (k !== 'hashi') for (const x of GK) { if (GOODS[x].from > d) continue; const b = base(x), pr = t.price[x], q = Math.min(t.stock[x], GOODS[x].use * g / 30 * Math.pow(b / pr, 1.2) * Math.min(1.6, Math.max(.15, t.wallet / (3 * g))) * (.7 + rnd(d, IX.rest, GK.indexOf(x)) * .6)); if (q * pr > t.wallet) continue; t.stock[x] -= q; t.wallet -= q * pr; t.fund += q * pr; }
      // 値段：もとは「時間＋材料＋いたむ分」。足りないと少し上がり、余ると少し下がる（0.8〜1.3倍）。1日に動くのは1%まで
      for (const x of GK) { const b = base(x), f = k === 'hashi' ? want(x, k, s.t.ame.g + s.t.moto.g) + all(x, s) : want(x, k, g) + (GOODS[x].by === k ? all(x, s) : 0), r = t.stock[x] / f, to = b * Math.max(LOW, Math.min(HIGH, 1 + .35 * (1 - r))); t.price[x] += Math.max(-.01 * b, Math.min(.01 * b, to - t.price[x])); }
    }
    if (D === 1) month(s, d); if (d % SPAN % 365 === 364) year(s); s.day++; return s;
  }
  const key = (a, b) => TK.filter((k) => k === a || k === b).join('-'), owe = (s, a, b) => { const k = key(a, b); return k.startsWith(a) ? s.debt[k] : -s.debt[k]; }, add = (s, a, b, v) => { const k = key(a, b); s.debt[k] += k.startsWith(a) ? v : -v; }; // owe(a,b)：a が b から受け取る分
  // 月に1回：町と町の売り買い、全員に配る分、銀行
  function month(s, d) {
    for (const x of GK) { const q = GOODS[x]; if (q.from > d) continue; const A = q.by; for (const B of ['ame', 'moto']) { if (B === A) continue; const t = s.t[B], lack = Math.max(0, want(x, B, t.g) * 1.35 - t.stock[x]), v = Math.min(lack, s.t[A].stock[x] * .6), room = Math.min(100 - owe(s, A, B), Math.max(0, t.fund + 5)) / base(x), c = Math.max(0, Math.min(v, room)); s.t[A].stock[x] -= c; t.stock[x] += c; add(s, A, B, c * base(x)); s.t[A].fund += c * base(x); t.fund -= c * base(x); } }
    // 橋本のいもと大豆。2つの町の倉が少ない時に、帳簿で買う
    for (const B of ['ame', 'moto']) { const t = s.t[B]; if (t.food < t.n * 220 && s.t.hashi.food > 100) { const c = Math.min(150, s.t.hashi.food, Math.max(0, Math.min(60 - owe(s, 'hashi', B), t.fund)) / .11); s.t.hashi.food -= c; t.food += c; add(s, 'hashi', B, c * .11); s.t.hashi.fund += c * .11; t.fund -= c * .11; } }
    // こまっている町には、値段より先に助け合う
    for (const [A, B] of [['ame', 'moto'], ['moto', 'ame']]) { const a = s.t[A], b = s.t[B]; if (b.food < b.n * 25 && a.food > a.n * 70) { const c = Math.min((a.food - a.n * 60), b.n * 30); a.food -= c; b.food += c; s.log.help++; } }
    // 差が60すなをこえたら、古い機械や米を買うか、手伝いで返す（100はこえない）
    for (const k in s.debt) { const [a, b] = k.split('-'), v = s.debt[k]; if (Math.abs(v) > 20) { const c = Math.sign(v) * Math.min(Math.abs(v) - 20, Math.abs(v) > 60 ? 25 : 8); s.debt[k] -= c; s.t[a].fund -= c; s.t[b].fund += c; } }
    for (const k of ['ame', 'moto']) { const t = s.t[k], low = t.g * 2, c = Math.min(t.g, Math.max(0, t.fund - low)); t.fund -= c; t.wallet += c; if (t.wallet > 6 * t.g) { const b = (t.wallet - 6 * t.g) * .2; t.wallet -= b; t.fund += b; } if (t.fund < 0 && t.wallet > 3 * t.g) { const b = Math.min(-t.fund, t.wallet - 3 * t.g) * .3; t.wallet -= b; t.fund += b; } } // 売れた分から、大人とお年寄りに1すなずつ
    const b = s.bank, h = s.t.hashi; if (d >= BANK.open) { b.on = 1; const cap = Math.max(0, h.fund) * BANK.share; b.loan *= .8; if (rnd(d, 8, 8) < .4) { const c = Math.min(12, Math.max(0, cap - b.loan)); if (c > 1) { b.loan += c; b.fee += BANK.fee; h.fund += BANK.fee; } } b.loan = Math.min(b.loan, cap); } h.fund -= Math.min(Math.max(0, h.fund), d < 90 ? 0 : h.fund > BANK.keep ? 12 : h.fund > 60 ? 5 : 3); // 部品、種、人のためし。足りない月は、買うのを待つ。残すと決めた230すながたまるまでは、少なくする
  }
  // 年に1回：橋本のもうけを、部品5、2つの町3、研究2に分ける。いつも230すなを残す
  function year(s) { const h = s.t.hashi, g = h.fund - BANK.keep; if (g > 0) { h.fund -= g; for (const k of ['ame', 'moto']) s.t[k].fund += g * BANK.give[1] / 2; s.gain = g; } else s.gain = 0; }

  // day の日まで進めた形。ms：1回に使ってよい時間（ミリ秒）。まだ着いていなければ done は false
  let S = null;
  function to(day, ms) { day = Math.max(0, Math.floor(day)) + OFF; const s0 = Math.floor(day / SPAN) * SPAN; if (!S || S.day > day + 1 || S.day < s0) S = start(s0); const end = ms ? Date.now() + ms : Infinity; while (S.day <= day) { step(S); if (S.day % 16 === 0 && Date.now() > end) break; } return { s: S, done: S.day > day }; }
  const L = { F, OFF, setup, ACT, GOODS, GK, TOWN, TK, PEOPLE, BANK, LOW, HIGH, SPAN, LIFE, FUN, base, want, start, step, rule, to, owe, grown, num }; if (typeof module !== 'undefined' && module.exports) module.exports = L; root.TRI_LIFE = L;
})(typeof window !== 'undefined' ? window : globalThis);
