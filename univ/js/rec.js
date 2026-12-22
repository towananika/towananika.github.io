/* 科目追加の「あなたへのおすすめ」（2026-12-22 ひびき「科目追加で、学生の分析により、おすすめの科目を提供するのはどうだろうか？」）。
   app.js の regScreen（科目選択）が twApi() を渡して呼ぶ。ここは「何を・なぜすすめるか」を決めるだけ（登録も保存もしない）。
   使う記録（この学生のものだけ。ほかの学生とはくらべない）：合格した講 S.units・最初の1回の点 S.first・ランダム勉強の「面白い」S.rand。
   すすめ方は3つ。好きな分野だけにかたよらないよう、いつも1つずつ出す：
   - deep 深める：最初の点が高い分野の、次の科目。高い分野がなければ base 固める：80% に届きにくい分野の、同じ段か下の段の科目
   - link つながる：もう学んだ言葉が本文に出てくる、別の分野の科目
   - wide 広げる：まだ1講も学んでいない分野の入門
   理由を「前に学んだ言葉」で書くのは、知らない科目でも受けてみたいと思いやすくなるため（Yu, Pardos, Chau & Brusilovsky 2021、学生67人の実験）。
   似た科目だけのおすすめは目新しさがない、も同じグループの研究（Pardos & Jiang 2020、70人）。学習スタイルや能力の決めつけには使わない。 */
(() => {
  const MIN = 2, GOOD = 80;   // おすすめを出し始める講の数・「1回で通る」の線（講の合格と同じ 80%）
  const N = s => String(s == null ? '' : s).normalize('NFKC').toLowerCase();
  const fld = x => String(x.code).split(' ')[0], num = x => +(String(x.code).match(/\d+/) || [0])[0], hun = x => Math.floor(num(x) / 100) * 100;
  const toks = s => (N(s).match(/[a-z][a-z'’-]*/g) || []).map(w => w.replace(/['’]s$/, '').replace(/([^s])s$/, '$1'));

  // 言葉の索引：講の「大事な語」（LA_FMT[講].k）が、どの科目のどの講の本文に出てくるか。多くの科目に出る語（study など）は使わない。1回だけ作る
  let IX = null;
  function index(xs) {
    if (IX && IX.n === xs.length) return IX;
    const F = window.LA_FMT || {}, dict = {}, first = {};
    xs.forEach(x => (x.sj.units || []).forEach(u => { const f = F[u.id] || {}; (f.k || []).forEach((w, i) => {
      const a = toks(w); if (!a.length || a.length > 4 || a.join('').length < 4 || /\d/.test(w)) return;
      const k = a.join(' '); if (!dict[k]) { dict[k] = { k, a, w, j: (f.kj || [])[i] || '' }; (first[a[0]] = first[a[0]] || []).push(dict[k]); } else if (!dict[k].j) dict[k].j = (f.kj || [])[i] || ''; }); }));
    const inC = {}, inU = {}, key = {}, keyC = {};   // 語 → { 科目: [講の番号] }、講 → 語の集まり、講 → その講の「大事な語」、科目 → 同じ
    xs.forEach(x => { const c = keyC[x.sj.id] = {}; (x.sj.units || []).forEach((u, i) => { const s = key[u.id] = new Set(((F[u.id] || {}).k || []).map(w => toks(w).join(' ')).filter(k => dict[k])); s.forEach(k => { if (!c[k]) c[k] = i + 1; }); }); });
    xs.forEach(x => (x.sj.units || []).forEach((u, i) => {
      if (inU[u.id]) return; const set = inU[u.id] = new Set(), t = toks([u.text, ((F[u.id] || {}).k || []).join(' . ')].join(' . '));
      t.forEach((w, n) => (first[w] || []).forEach(d => { if (!set.has(d.k) && d.a.every((y, m) => t[n + m] === y)) { set.add(d.k); const c = inC[d.k] = inC[d.k] || {}; (c[x.sj.id] = c[x.sj.id] || []).push(i + 1); } }));
    }));
    const max = Math.max(3, xs.length * 0.08);
    return (IX = { n: xs.length, dict, inC, inU, key, keyC, w: k => { const n = Object.keys(inC[k] || {}).length; return n >= 2 && n <= max ? Math.log(xs.length / n) * (dict[k].a.length > 1 ? 1.3 : 1) : 0; } });
  }

  // pool＝いま申請できる科目、sel＝もう選んである科目の id、o = { pre: 先に学ぶ科目, like: Map(科目id → 面白いと答えた分野の名前) }
  function pick(A, pool, sel, o = {}) {
    const p = A.p, S = A.S, seen = new Set(), all = A.sjInfo(p).filter(x => (x.sj.units || []).length && !x.sj.xl && !seen.has(x.sj.id) && seen.add(x.sj.id)), like = o.like || new Map();
    const key = u => p.id + '|' + u.id, okU = u => (S.units[key(u)] || 0) >= 2;
    const st = {}, cs = {}, fs = {}; let n = 0; const mine = new Map();   // 学んだ語 → 2（講の大事な語だった）か 1（本文に出てきた）
    const ix = index(all);
    all.forEach(x => { const us = x.sj.units, f = fld(x), ps = us.filter(okU); cs[x.sj.id] = ps.length / us.length; if (!ps.length) return;
      n += ps.length; const a = fs[f] = fs[f] || { n: 0, s: [], top: 0, lv: {} }; a.n += ps.length; if (cs[x.sj.id] >= 0.5) { a.top = Math.max(a.top, hun(x)); a.lv[hun(x)] = (a.lv[hun(x)] || 0) + 1; }
      ps.forEach(u => { const v = (S.first || {})[key(u)]; if (v != null) a.s.push(v); (ix.inU[u.id] || new Set()).forEach(k => { if (ix.w(k)) mine.set(k, Math.max(mine.get(k) || 0, ix.key[u.id] && ix.key[u.id].has(k) ? 2 : 1)); }); }); });
    if (n < MIN) return { n, need: MIN - n, list: [] };
    Object.values(fs).forEach(a => { a.avg = a.s.length ? a.s.reduce((x, y) => x + y, 0) / a.s.length : null; });
    const half = all.filter(x => cs[x.sj.id] >= 0.5).length;
    // むずかしさ：その分野で半分以上進んだ段の、次の段まで。はじめての分野の200番台は、4科目を半分以上進めてから。先に学ぶ科目がある時は、それが半分以上
    const fit = x => { const a = fs[fld(x)], h = hun(x); if (h > 100 && h > ((a && a.top) || 0) + 100 && !(h === 200 && half >= 4)) return false; if (h > 200 && !(a && a.top >= 200)) return false;
      return ((o.pre || {})[x.sj.id] || []).every(id => !(id in cs) || cs[id] >= 0.5); };
    const cand = pool.filter(x => !x.sj.xl && !x.sj.endEd && !sel.has(x.sj.id) && !cs[x.sj.id] && !/^A[12]/.test(x.lv || '') && fit(x));
    // 両方で大事な語・片方で大事な語だけを「つながり」に数える（どちらの講でも、たまたま本文に出ただけの語は数えない）
    const words = x => [...mine.keys()].filter(k => ix.inC[k] && ix.inC[k][x.sj.id]).map(k => { const at = ix.inC[k][x.sj.id], kc = ix.keyC[x.sj.id][k]; return { k, at: kc || at[0], w: ix.w(k) * ((mine.get(k) === 2 ? 1 : 0) + (kc ? 1 : 0) + (at.length > 1 ? 0.5 : 0)), ok: mine.get(k) === 2 || !!kc, both: mine.get(k) === 2 && !!kc }; }).filter(y => y.ok).sort((a, b) => b.w - a.w);
    const inf = cand.map(x => { const ws = words(x); return { x, f: fld(x), ws, link: ws.slice(0, 6).reduce((a, y) => a + y.w, 0), li: like.get(x.sj.id) || '' }; });
    const by = sc => (a, b) => sc(b) - sc(a) || num(a.x) - num(b.x), bon = y => (y.li ? 4 : 0);
    const str = f => fs[f] && fs[f].n >= 2 && fs[f].avg != null ? fs[f].avg : null;
    const deep = inf.filter(y => str(y.f) >= GOOD && str(y.f) != null).sort(by(y => str(y.f) / 5 + Math.min(fs[y.f].n, 14) / 2 + y.link / 4 + bon(y) - (hun(y.x) < fs[y.f].top ? 3 : 0) - (hun(y.x) > Math.max(100, fs[y.f].top) && (fs[y.f].lv[fs[y.f].top] || 0) < 2 ? 8 : 0)));
    const base = inf.filter(y => str(y.f) != null && str(y.f) < GOOD && hun(y.x) <= Math.max(100, fs[y.f].top)).sort(by(y => (GOOD - str(y.f)) / 5 + y.link / 2 + bon(y)));
    const link = inf.filter(y => y.ws.length >= (fs[y.f] ? 3 : 2) || (!fs[y.f] && y.ws.some(z => z.both))).sort(by(y => y.link + bon(y) - (!fs[y.f] && hun(y.x) > 100 ? 4 : 0)));
    const kei = o.kei || fld, kd = new Set(all.filter(x => cs[x.sj.id]).map(x => kei(fld(x))));   // もう学んだ学部
    const wide = inf.filter(y => !fs[y.f] && hun(y.x) === 100).sort(by(y => Math.min(4, y.link / 2) + (kd.has(kei(y.f)) ? 0 : 5) + bon(y) - Math.min(4, (num(y.x) - 100) / 4)));
    const used = new Set(), usedF = new Set(), out = [];
    const take = (kind, xs) => { const ys = xs.filter(y => !used.has(y.x.sj.id) && !usedF.has(y.f)); if (!ys.length) return; const y = ys[0]; used.add(y.x.sj.id); usedF.add(y.f); out.push(mk(kind, y)); };
    const mk = (kind, y) => ({ kind, x: y.x, f: y.f, like: y.li, avg: str(y.f), lec: (fs[y.f] || {}).n || 0,
      words: y.ws.slice(0, 2).map(z => ({ w: ix.dict[z.k].w, j: ix.dict[z.k].j, at: z.at })) });
    take(deep.length ? 'deep' : 'base', deep.length ? deep : base); take('link', link); take('wide', wide);
    return { n, need: 0, list: out };
  }
  window.TW_REC = { pick };
})();
