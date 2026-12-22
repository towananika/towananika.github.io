/* まちがい方（2026-12-22 ひびき「回答で、正解不正解を分析して、パターンと傾向がわかるかもしれない。完全に間違った選択肢もあれば、ちょっと微妙なものもあるから」
   「教養学入門で 完全にわかるわからないっていうより、ちょっとなんとなくって感じが多かった」）。成績 → 🧭自己分析に出す。
   ・わかり方：はっきり正解・なんとなく（「なんとなくだった」を押した正解と、もう一度で正解）・まちがい。S.gt（app.js gtAdd・gutNote）
   ・まちがい方：S.miss の「最初に選んだ答え」の種類（data/mk.js TW_MK、付け方は tools/miss-kinds.js）を数え、
     その時に出ていた選択肢からでたらめに選んだ場合の割合とくらべる（離れた選択肢が多く出ていた問いでは、多く選ばれて当たり前なので）。
     かたよりと言うのは、3問以上で z が 2.4 以上の時だけ（種類が6つあるので、でたらめに答えた人に「かたより」と出るのを約5%におさえる。2026-12-22 に400回ずつ試して決めた）。
   ・同じまちがいを2回以上：S.miss[問い].h。覚えちがいは、忘れているのとちがって、くり返しても同じ答えになりやすい。
   ・問いの聞かれ方ごとの正解率：S.items（前からの記録ぜんぶ）。
   app.js には twApi() の窓口だけ */
(() => {
  const cl = x => String(x == null ? '' : x).replace(/\s+/g, ' ').trim().slice(0, 120);
  const hash = x => { let h = 2166136261; for (const c of cl(x)) { h ^= c.codePointAt(0); h = Math.imul(h, 16777619); } return ((h >>> 0) % 1679616).toString(36).padStart(4, '0'); };
  const kindOf = (u, x) => { const s = (window.TW_MK || {})[u]; if (!s || !x) return ''; const h = hash(x); for (let i = 0; i < s.length; i += 5) if (s.substr(i, 4) === h) return s[i + 4]; return ''; };
  // [記号, 名前, どういうまちがいか, 高めたい時の1つ]
  const KINDS = [
    ['k', '混ざり', 'となりの知識や、ほかの問いの答えと取りちがえた', '似た2つをならべて、ちがいを1行で書くと、見分けやすくなります（くらべて学ぶ）。'],
    ['g', '逆', '向きや大小を反対にした', '「なぜそうなるか」を、→ でつないで1回書いてみると、向きを取りちがえにくくなります。'],
    ['h', '半分', '一部は合っているが、数・範囲・条件がちがう', '答えを見る前に「どんな時に？どこまで？」を足して思い出すと、細かいところが残ります。'],
    ['o', '思いこみ', 'ありそうな話だが、講の中身とはちがう', '選ぶ前に「本文のどこに書いてあった？」と1回だけ自分に聞いてみてください。'],
    ['e', '言いすぎ', '「いつも・だけ・まったく」のような強すぎる言い方を選んだ', '強い言い方の選択肢は、あてはまらない例を1つさがしてから選ぶと外せます。'],
    ['x', '離れた', '中身を知っていれば外せるもの', 'まだ中身に入る前かもしれません。問いより先に、講のまとめを読みなおすのが近道です。']];

  // 1つの記録に、その時に出ていたまちがいの選択肢を足す。前の記録（o がない）は、いまの問いから同じ選択肢をさがす
  function optsOf(A, by, k, v) {
    if (v.o && v.o.length) return v.o;
    const it = by[k]; if (!it) return null; const j = A.jaC(it);
    return [j && j[2], it.bad].filter(Array.isArray).map(b => b.map(cl)).find(b => b.includes(v.m)) || null;
  }
  // 混ぜない計算だけの形（テストからも呼ぶ）。rows＝[{ u, m, o }]
  function sum(rows) {
    const K = {}; KINDS.forEach(([c]) => { K[c] = { n: 0, e: 0, v: 0 }; }); let n = 0, no = 0;
    rows.forEach(r => {
      const m = kindOf(r.u, r.m), o = (r.o || []).map(x => kindOf(r.u, x)); if (!m || !o.length || o.some(x => !x)) { no++; return; }
      n++; K[m].n++; const add = (c, l) => { const p = l.filter(x => x === c).length / l.length; K[c].e += p; K[c].v += p * (1 - p); };
      add('x', o); if (m !== 'x') { const near = o.filter(x => x !== 'x'); KINDS.forEach(([c]) => { if (c !== 'x') add(c, near); }); }   // 惜しいものどうしは、惜しいものの中でくらべる（離れたものをさけられるだけで、ほかの種類が多く見えないように）
    });
    KINDS.forEach(([c]) => { const x = K[c]; x.z = x.v > 0 ? (x.n - x.e) / Math.sqrt(x.v) : 0; });
    const lead = KINDS.map(([c]) => c).filter(c => K[c].n >= 3 && K[c].z >= 2.4).sort((a, b) => K[b].z - K[a].z);
    return { K, n, no, lead };
  }
  const askOf = q => { const s = String(q || '').trim(); if (/[。.！!][」』”"’)]*\s*\S[^。]*[？?]/.test(s)) return 'use'; return /なぜ|どうして|理由|わけは|\bwhy\b|\breason/i.test(s) ? 'why' : 'what'; };
  const ASK = { what: '意味や事実をたずねる問い', why: '理由をたずねる問い', use: '場面で使う問い' };

  function html(A) {
    const { S, t, esc } = A, pc = x => Math.round(x * 100) + '%', its = A.items().filter(it => it.kind === 'c' && !it.ord), by = {}; its.forEach(it => { by[it.k] = it; });
    const miss = Object.entries(S.miss || {}).filter(([, v]) => v.u && v.m && v.m !== v.a).map(([k, v]) => ({ k, u: v.u, m: v.m, a: v.a, q: v.q, h: v.h || [v.m], d: v.d, o: optsOf(A, by, k, v) })).filter(x => x.o);
    const s = sum(miss), g = S.gt || {}, gn = (g.c || 0) + (g.g || 0) + (g.s || 0) + (g.w || 0), va = (g.g || 0) + (g.s || 0), out = [];
    // 1 わかり方
    out.push(`<h2 class="group">${t('わかり方')}</h2>`);
    if (gn >= 10) {
      const seg = [['ok', 'はっきり正解', g.c || 0], ['mid', 'なんとなく', va], ['ng', 'まちがい', g.w || 0]];
      const gu = {}; Object.values(S.gs || {}).forEach(v => { gu[v.u] = (gu[v.u] || 0) + 1; }); Object.values(S.miss || {}).forEach(v => { if (v.t && v.t[0]) gu[v.u] = (gu[v.u] || 0) + 1; });
      const top = Object.entries(gu).filter(([, n]) => n >= 2).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([u, n]) => { const f = A.unitById(u); return f && f.u ? `${esc(A.nm(f.u))}（${t('{0} 問', n)}）` : ''; }).filter(Boolean);
      out.push(`<div class="msbar" role="img" aria-label="${seg.map(x => t(x[1]) + ' ' + pc(x[2] / gn)).join('、')}">${seg.map(x => x[2] ? `<i class="${x[0]}" style="flex:${x[2]}"></i>` : '').join('')}</div>
        <p class="msleg">${seg.map(x => `<span class="${x[0]}">${t(x[1])} <b>${pc(x[2] / gn)}</b></span>`).join('')}</p>
        <p class="small">${t('答えた {0} 問。「なんとなく」は、正解のあとに「なんとなくだった」を押した {1} 問と、もう一度えらんで正解した {2} 問です。', gn, g.g || 0, g.s || 0)}</p>
        ${top.length ? `<p class="small">${t('なんとなくが多い講：{0}', top.join('、'))}</p>` : ''}`);
    } else out.push(`<p class="small">${t('正解しても自信がなかった時は、「つぎへ」の代わりに「なんとなくだった」を押してください。あと {0} 問答えると、はっきり・なんとなく・まちがいの割合が出ます。', 10 - gn)}</p>`);
    // 2 まちがい方
    out.push(`<h2 class="group">${t('まちがい方')}</h2>`);
    if (s.n >= 8) {
      const far = s.K.x, L = s.lead[0] && KINDS.find(x => x[0] === s.lead[0]);
      out.push(`<p class="selfkn"><b>${L ? t('かたより：{0}', t(L[1])) : t('はっきりしたかたよりは、まだありません')}</b>${L ? ' — ' + t(L[2]) : ''}</p>
        <p class="small">${far.e / s.n >= 0.05 || far.n ? t('最初に選んだまちがい {0} 問のうち、惜しいもの {1}・離れたもの {2}。でたらめに選ぶと、離れたものは {3} になります。', s.n, pc(1 - far.n / s.n), pc(far.n / s.n), pc(far.e / s.n)) : t('最初に選んだまちがい {0} 問から。この問いには、離れた選択肢はほとんど出ていません。', s.n)}</p>
        <table class="tr prof mstab">${KINDS.filter(([c]) => s.K[c].n || s.K[c].e / s.n >= 0.01).map(([c, n, d]) => `<tr class="${s.lead.includes(c) ? 'on' : ''}"><th>${t(n)}<small>${t(d)}</small></th><td>${pc(s.K[c].n / s.n)}</td><td><span class="meter ms"><i style="width:${pc(s.K[c].n / s.n)}"></i><s style="left:${pc(s.K[c].e / s.n)}"></s></span></td></tr>`).join('')}</table>
        <p class="small">${t('たて線は、同じ選択肢からでたらめに選んだ時の割合です。線より大きくこえた種類が、あなたのかたよりです。')}${s.no ? ' ' + t('ほかの {0} 問は、選択肢の種類分けがまだの科目なので入れていません。', s.no) : ''}</p>
        ${L ? `<p class="mstip">${t(L[3])}</p>` : ''}`);
      if (L) { const ex = miss.filter(x => kindOf(x.u, x.m) === L[0]).sort((a, b) => (a.d < b.d ? 1 : -1)).slice(0, 3);
        out.push(`<details class="rules"><summary>${t('「{0}」のまちがいを見る', t(L[1]))}</summary>${ex.map(row(t, esc)).join('')}</details>`); }
    } else out.push(`<p class="small">${t('あと {0} 問まちがえると、逆にしやすい・混ざりやすいなどの傾向が出ます。', 8 - s.n)}${s.no ? ' ' + t('ほかの {0} 問は、選択肢の種類分けがまだの科目なので入れていません。', s.no) : ''}</p>`);
    // 3 同じまちがい
    const same = miss.filter(x => x.h.filter(h => h === x.m).length >= 2).slice(0, 3);
    if (same.length) out.push(`<h3 class="growh">${t('同じまちがいを2回以上（覚えちがいかもしれない）')}</h3>${same.map(row(t, esc)).join('')}`);
    // 4 聞かれ方ごとの正解率（前からの記録ぜんぶ）
    const R = {}; its.forEach(it => { const st = (S.items || {})[it.k]; if (!st) return; const j = A.jaC(it), a = askOf(j ? j[0] : it.q), x = R[a] = R[a] || [0, 0]; x[0] += st.r || 0; x[1] += (st.r || 0) + (st.w || 0); });
    const rs = Object.entries(R).filter(([, x]) => x[1] >= 10).sort((a, b) => b[1][0] / b[1][1] - a[1][0] / a[1][1]);
    if (rs.length >= 2) out.push(`<h2 class="group">${t('聞かれ方と正解')}</h2><table class="tr prof">${rs.map(([a, x]) => `<tr><th>${t(ASK[a])}</th><td>${pc(x[0] / x[1])}</td><td><span class="meter"><i style="width:${pc(x[0] / x[1])}"></i></span></td><td class="small">${x[1]}</td></tr>`).join('')}</table><p class="small">${t('正解の割合の多い順。右は答えた数です。')}</p>`);
    return out.join('');
  }
  const row = (t, esc) => x => `<div class="msrow"><p>${esc(x.q)}</p><p class="small"><s>${esc(x.m)}</s> → <b>${esc(x.a)}</b></p></div>`;

  let got = null;
  const load = () => got || (got = new Promise(r => { if (window.TW_MK) return r(); const e = document.createElement('script'); e.src = 'data/mk.js'; e.onload = r; e.onerror = () => { got = null; r(); }; document.head.appendChild(e); }));
  function mount(A, el) { if (el) load().then(() => { if (el.isConnected) { try { el.innerHTML = html(A); } catch (e) { console.error(e); el.innerHTML = ''; } } }); }
  window.TW_MS = { hash, kindOf, sum, askOf, KINDS, mount };
})();
