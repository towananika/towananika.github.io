/* 研究・実践（2026-12-13 ひびき「とわな大学を生涯学習基盤に」計画 25 参考文献・26 研究ノート・27 ポートフォリオ・28 実践課題・29 シミュレーター・30 響との連携・31 AI連携・32 データ出力）。
   app.js の labPage（#lab/<tab>）が枠を作り、ここが中身（計画 02：別のファイル。app.js には twApi() の窓口だけ）。
   記録（クラウドと合わせる：配列の中の id ごとに新しいほう）：S.refs 参考文献・S.rs 研究ノート・S.pr 実践課題。
   外の AI へ自動で送ることはしない（計画 31：出力してコピーするだけ。有料 API なし）。響へは、本人が「共有する」を選んだ時だけ、名前・記録の中身のない短いまとめを同じブラウザに置く（計画 30）。 */
(() => {
  const TABS = [['sim', '🧪 シミュレーター'], ['rs', '🔬 研究ノート'], ['refs', '📚 参考文献'], ['pr', '🌱 実践課題'], ['pf', '🎓 ポートフォリオ'], ['out', '⬇ 出力・連携']];
  const FIELDS = [['経済学', '資産管理・経済分析'], ['心理学', '人間理解・自己分析'], ['経営学', 'マーケティング・組織管理'], ['哲学', '意思決定・価値観'], ['健康科学', '運動・生活習慣'], ['情報科学', 'システム開発'], ['そのほか', '']];
  const RS = [['theme', '研究テーマ'], ['q', '研究質問'], ['hyp', '仮説'], ['mat', '資料'], ['ana', '分析'], ['dis', '考察'], ['con', '結論'], ['next', '今後の課題']];
  const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  const list = (A, k) => (A.S[k] = A.S[k] || []);
  const uniq = A => { const seen = new Set(), out = []; A.sjInfo(A.p).forEach(({ sj }) => { if (!seen.has(sj.id)) { seen.add(sj.id); out.push(sj); } }); return out; };
  const lecList = A => { const o = []; uniq(A).forEach(sj => (sj.units || []).forEach((u, i) => { if (A.S.units[A.p.id + '|' + u.id]) o.push({ k: u.id, label: (sj.code || '') + ' 第' + (i + 1) + '講 ' + A.nm(u), sj, u }); })); return o; };

  /* ---------- 29 シミュレーター（操作して理論をつかむ。数字はすべてこの画面の中で計算） ---------- */
  const fmt = n => Math.round(n).toLocaleString();
  function chart(series, opt = {}) {   // series: [{ pts: [[x,y]…], c: 色, l: 名前 }]
    const W = 320, H = 170, P = 30, xs = series.flatMap(s => s.pts.map(p => p[0])), ys = series.flatMap(s => s.pts.map(p => p[1])).concat(opt.y0 != null ? [opt.y0] : []);
    const x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys) || 1;
    const X = x => P + (x - x0) / ((x1 - x0) || 1) * (W - P - 8), Y = y => H - 20 - (y - y0) / ((y1 - y0) || 1) * (H - 30);
    return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:520px;height:auto" role="img" aria-label="${opt.label || ''}"><line x1="${P}" y1="${H - 20}" x2="${W - 8}" y2="${H - 20}" stroke="currentColor" opacity=".3"/><line x1="${P}" y1="10" x2="${P}" y2="${H - 20}" stroke="currentColor" opacity=".3"/>
      <text x="${P - 3}" y="14" font-size="9" text-anchor="end" fill="currentColor">${opt.fy ? opt.fy(y1) : fmt(y1)}</text><text x="${P - 3}" y="${H - 20}" font-size="9" text-anchor="end" fill="currentColor">${opt.fy ? opt.fy(y0) : fmt(y0)}</text><text x="${W - 8}" y="${H - 6}" font-size="9" text-anchor="end" fill="currentColor">${opt.fx ? opt.fx(x1) : x1}</text><text x="${P}" y="${H - 6}" font-size="9" fill="currentColor">${opt.fx ? opt.fx(x0) : x0}</text>
      ${series.map(s => `<polyline fill="none" stroke="${s.c}" stroke-width="2" ${s.dash ? 'stroke-dasharray="4 3"' : ''} points="${s.pts.map(p => X(p[0]).toFixed(1) + ',' + Y(p[1]).toFixed(1)).join(' ')}"/>`).join('')}
      ${(opt.dots || []).map(d => `<circle cx="${X(d[0])}" cy="${Y(d[1])}" r="4" fill="${d[2] || '#d33'}"/>`).join('')}</svg>
      <p class="small">${series.filter(s => s.l).map(s => `<span style="color:${s.c}">━</span> ${s.l}`).join('　')}</p>`;
  }
  const SIMS = {
    cmp: { t: '複利', f: [['p', '元本（万円）', 100, 0, 1000, 10], ['m', '毎月の積立（万円）', 3, 0, 30, 1], ['r', '年利（%）', 5, 0, 15, 0.5], ['n', '年数', 20, 1, 50, 1]],
      run: v => { const c = [], s = [], d = []; let a = v.p, sim = v.p; for (let y = 0; y <= v.n; y++) { c.push([y, a]); s.push([y, sim]); d.push([y, v.p + v.m * 12 * y]); for (let k = 0; k < 12; k++) { a = a * (1 + v.r / 100 / 12) + v.m; } sim += v.p * v.r / 100 + v.m * 12 + v.m * 12 * v.r / 100 * (y + 0.5) * 0; }
        return chart([{ pts: c, c: '#2a7', l: '複利' }, { pts: d, c: '#888', l: '入れたお金', dash: 1 }], { label: '複利' }) + `<p>${v.n}年後：<b>${fmt(c[c.length - 1][1])}</b> 万円（入れたお金 ${fmt(d[d.length - 1][1])} 万円・増えた分 ${fmt(c[c.length - 1][1] - d[d.length - 1][1])} 万円）。72の法則：約 ${v.r ? (72 / v.r).toFixed(1) : '—'} 年で2倍。</p>`; } },
    sd: { t: '需要と供給', f: [['dshift', '需要の変化（右へ＋）', 0, -40, 40, 5], ['sshift', '供給の変化（右へ＋）', 0, -40, 40, 5], ['cap', '上限価格（0＝なし）', 0, 0, 100, 5]],
      run: v => { const Qd = P => 100 + v.dshift - P, Qs = P => -20 + v.sshift + P * 1.4, Pe = (120 + v.dshift - v.sshift) / 2.4, Qe = Qd(Pe), D = [], S = [];
        for (let P = 0; P <= 100; P += 5) { D.push([Math.max(0, Qd(P)), P]); S.push([Math.max(0, Qs(P)), P]); }
        const cap = v.cap && v.cap < Pe ? `<p>上限価格 ${v.cap} では、買いたい量 ${fmt(Qd(v.cap))} に対して売りたい量 ${fmt(Math.max(0, Qs(v.cap)))}：<b>不足 ${fmt(Qd(v.cap) - Math.max(0, Qs(v.cap)))}</b>（行列・やみ取引の原因）。</p>` : '';
        return chart([{ pts: D, c: '#36c', l: '需要' }, { pts: S, c: '#d63', l: '供給' }].concat(v.cap ? [{ pts: [[0, v.cap], [120, v.cap]], c: '#999', l: '上限価格', dash: 1 }] : []), { dots: [[Qe, Pe]], fx: x => '量' + Math.round(x), fy: y => '¥' + Math.round(y), label: '需要と供給' }) + `<p>つりあう価格 <b>${Pe.toFixed(1)}</b>・量 <b>${Qe.toFixed(1)}</b>。需要が増えると価格も量も上がり、供給が増えると価格は下がり量は上がる。</p>${cap}`; } },
    inf: { t: 'インフレーション', f: [['a', 'いまのお金（万円）', 100, 1, 1000, 1], ['i', 'インフレ率（%）', 3, 0, 15, 0.5], ['n', '年数', 20, 1, 50, 1], ['r', '預金の金利（%）', 1, 0, 10, 0.5]],
      run: v => { const real = [], dep = []; for (let y = 0; y <= v.n; y++) { real.push([y, v.a / Math.pow(1 + v.i / 100, y)]); dep.push([y, v.a * Math.pow(1 + v.r / 100, y) / Math.pow(1 + v.i / 100, y)]); }
        return chart([{ pts: real, c: '#c33', l: 'しまっておいた時の実質の価値' }, { pts: dep, c: '#2a7', l: '預金した時の実質の価値' }], { label: 'インフレ' }) + `<p>${v.n}年後、しまっておいた ${v.a} 万円で買えるのは、いまの <b>${fmt(real[real.length - 1][1])}</b> 万円分。70の法則：物価は約 ${v.i ? (70 / v.i).toFixed(1) : '—'} 年で2倍。実質金利＝${(v.r - v.i).toFixed(1)}%。</p>`; } },
    prob: { t: '確率・統計（大数の法則）', f: [['n', '投げる回数', 200, 10, 5000, 10], ['q', '表が出る確率（%）', 50, 1, 99, 1]], btn: 'もう一度投げる',
      run: v => { let h = 0; const pts = []; const step = Math.max(1, Math.floor(v.n / 150)); for (let k = 1; k <= v.n; k++) { if (Math.random() < v.q / 100) h++; if (k % step === 0 || k === v.n) pts.push([k, h / k * 100]); }
        const sd = Math.sqrt(v.q / 100 * (1 - v.q / 100) / v.n) * 100;
        return chart([{ pts, c: '#36c', l: '表の割合（%）' }, { pts: [[1, v.q], [v.n, v.q]], c: '#999', l: '本当の確率', dash: 1 }], { fy: y => Math.round(y) + '%', label: '大数の法則' }) + `<p>${v.n}回で表は ${h} 回（${(h / v.n * 100).toFixed(1)}%）。回数を増やすほど本当の確率 ${v.q}% に近づく。ぶれの目安（標準誤差）は ±${sd.toFixed(1)}%。少ない回数の結果で決めつけない。</p>`; } },
    dec: { t: '意思決定（期待値とリスク）', f: [['p', 'A：当たる確率（%）', 30, 1, 99, 1], ['w', 'A：当たった時（万円）', 100, 0, 1000, 10], ['l', 'A：外れた時（万円）', -20, -500, 0, 5], ['s', 'B：必ずもらえる（万円）', 15, 0, 500, 5]],
      run: v => { const ev = v.p / 100 * v.w + (1 - v.p / 100) * v.l, sd = Math.sqrt(v.p / 100 * Math.pow(v.w - ev, 2) + (1 - v.p / 100) * Math.pow(v.l - ev, 2));
        return `<table class="tr prof"><tr><th>A（くじ）の期待値</th><td><b>${ev.toFixed(1)}</b> 万円</td></tr><tr><th>A のばらつき（標準偏差）</th><td>${sd.toFixed(1)} 万円</td></tr><tr><th>B（確実）</th><td>${v.s} 万円</td></tr></table>
          <p>${ev > v.s ? '期待値では A が上。' : ev < v.s ? '期待値では B が上。' : '期待値は同じ。'}多くの人は、期待値が少し低くても確実な B を選ぶ（リスク回避）。損を避けたい気持ちは、同じ額の得より約2倍強いことが知られている（損失回避、Kahneman & Tversky 1979）。1回きりか、何度もくり返せるかでも、よい選び方は変わる。</p>`; } },
    pop: { t: '人口変動', f: [['p0', 'はじめの人口（万人）', 5000, 100, 15000, 100], ['b', '出生率（人口1000人あたり）', 7, 0, 40, 0.5], ['d', '死亡率（人口1000人あたり）', 12, 0, 40, 0.5], ['m', '移民（毎年・万人）', 10, -50, 100, 5], ['n', '年数', 50, 5, 100, 5]],
      run: v => { let x = v.p0; const pts = [[0, x]]; for (let y = 1; y <= v.n; y++) { x = x * (1 + (v.b - v.d) / 1000) + v.m; pts.push([y, Math.max(0, x)]); }
        const r = (v.b - v.d) / 10; return chart([{ pts, c: '#a5c', l: '人口' }], { label: '人口' }) + `<p>${v.n}年後：<b>${fmt(pts[pts.length - 1][1])}</b> 万人。自然増加率 ${r.toFixed(2)}%/年${r > 0 ? `（約 ${(70 / r).toFixed(0)} 年で2倍）` : r < 0 ? `（約 ${(70 / -r).toFixed(0)} 年で半分、移民がなければ）` : ''}。出生が死亡を下回ると、移民がない限り人口は減っていく。</p>`; } }
  };
  function simHtml(A, id) {
    const s = SIMS[id] || SIMS.cmp, v = Object.assign({}, ...s.f.map(f => ({ [f[0]]: f[2] })), (simHtml.v || {})[id] || {});
    return `<p class="chipsrow">${Object.entries(SIMS).map(([k, x]) => `<button class="fchip${k === (SIMS[id] ? id : 'cmp') ? ' on' : ''}" data-sim="${k}">${A.t(x.t)}</button>`).join('')}</p>
      <div class="simf">${s.f.map(([k, l, d, mn, mx, st]) => `<label class="fld" style="display:block"><span>${A.t(l)}：<b id="sv_${k}">${v[k]}</b></span><input type="range" data-sv="${k}" min="${mn}" max="${mx}" step="${st}" value="${v[k]}" style="width:100%"></label>`).join('')}${s.btn ? `<p><button class="back" id="simAgain">${A.t(s.btn)}</button></p>` : ''}</div>
      <div id="simOut">${s.run(v)}</div><p class="small">${A.t('数字はこの画面の中だけで計算しています。式はかんたんにしたモデルです。')}</p>`;
  }

  /* ---------- 画面 ---------- */
  function html(A, tab, arg) {
    const { t, esc, S } = A; let body = '';
    const bar = `<p class="chipsrow" role="tablist">${TABS.map(([k, l]) => `<button class="fchip${k === tab ? ' on' : ''}" data-ltab="${k}">${t(l)}</button>`).join('')}</p>`;
    if (tab === 'sim') body = simHtml(A, arg || 'cmp');
    else if (tab === 'rs') {
      const rs = list(A, 'rs'), cur = rs.find(r => r.id === arg), refs = list(A, 'refs');
      body = `<p class="small">${t('研究テーマ → 研究質問 → 仮説 → 資料 → 分析 → 考察 → 結論 → 今後の課題 の順に書きます。書くとすぐ保存。')}</p>
        <p class="mvrow"><button class="back" id="rsNew">＋ ${t('新しい研究ノート')}</button></p>
        ${rs.length ? `<ul style="list-style:none;padding:0">${rs.slice().sort((a, b) => (b.d || '').localeCompare(a.d || '')).map(r => `<li><button class="link" data-rs="${esc(r.id)}">${esc(r.theme || t('（テーマ未記入）'))}</button> <span class="small">${esc((r.d || '').slice(5))}${r.con ? ' · ' + t('結論あり') : ''}</span></li>`).join('')}</ul>` : ''}
        ${cur ? `<div class="rsform inote soft" data-id="${esc(cur.id)}">${RS.map(([k, l]) => `<label class="fld" style="display:block"><span>${t(l)}</span><textarea data-rk="${k}" rows="${k === 'theme' ? 1 : 3}" maxlength="3000" style="width:100%">${esc(cur[k] || '')}</textarea></label>`).join('')}
          <p class="small">${t('参考文献')}：${refs.length ? refs.map(f => `<label style="margin-right:8px"><input type="checkbox" data-rref="${esc(f.id)}" ${(cur.refs || []).includes(f.id) ? 'checked' : ''}> ${esc(f.title)}</label>`).join('') : t('「参考文献」に足すと、ここで結びつけられます。')}</p>
          <p class="small" id="rsMsg" aria-live="polite"></p><p><button class="back danger" id="rsDel">${t('この研究ノートを消す')}</button></p></div>` : ''}`;
    } else if (tab === 'refs') {
      const refs = list(A, 'refs'), L = lecList(A), lab = k => (L.find(x => x.k === k) || {}).label || k;
      body = `<p class="small">${t('書籍・論文・資料・出典を記録し、講や研究ノートと結びつけます。')}</p>
        <div class="inote soft"><p class="mvrow"><select id="rfType"><option>${t('書籍')}</option><option>${t('論文')}</option><option>${t('資料')}</option><option>${t('ウェブ')}</option></select><input id="rfTitle" placeholder="${t('題名')}" style="flex:1;min-width:10em"></p>
          <p class="mvrow"><input id="rfAuth" placeholder="${t('著者')}" style="flex:1"><input id="rfYear" placeholder="${t('年')}" style="width:5em" inputmode="numeric"></p>
          <p class="mvrow"><input id="rfUrl" placeholder="URL / DOI / ISBN" style="flex:1"><input id="rfLec" list="rfLecs" placeholder="${t('関係する講（任意）')}" style="flex:1"><datalist id="rfLecs">${L.map(x => `<option value="${esc(x.label)}">`).join('')}</datalist></p>
          <p class="mvrow"><input id="rfMemo" placeholder="${t('メモ（どこが役に立ったか）')}" style="flex:1"><button class="back" id="rfAdd">＋ ${t('足す')}</button></p></div>
        <ul style="list-style:none;padding:0">${refs.slice().reverse().map(f => `<li class="kn"><p><b>${esc(f.title)}</b> <span class="small">［${esc(f.type || '')}］${f.author ? ' ' + esc(f.author) : ''}${f.year ? '（' + esc(f.year) + '）' : ''}</span></p>${f.url ? `<p class="small">${/^https?:\/\//.test(f.url) ? `<a href="${esc(f.url)}" target="_blank" rel="noopener">${esc(f.url)}</a>` : esc(f.url)}</p>` : ''}${f.memo ? `<p class="small">${esc(f.memo)}</p>` : ''}${(f.lec || []).length ? `<p class="small">${t('講')}：${f.lec.map(k => esc(lab(k))).join('、')}</p>` : ''}<p class="small"><button class="link" data-rfdel="${esc(f.id)}">${t('消す')}</button></p></li>`).join('')}</ul>`;
    } else if (tab === 'pr') {
      const pr = list(A, 'pr'), L = lecList(A);
      body = `<p class="small">${t('学んだことを生活で使い、その結果を記録します。')}</p>
        <table class="tr prof">${FIELDS.slice(0, 6).map(([f, d]) => `<tr><th>${t(f)}</th><td class="small">${t(d)}</td></tr>`).join('')}</table>
        <div class="inote soft"><p class="mvrow"><select id="prF">${FIELDS.map(([f]) => `<option>${t(f)}</option>`).join('')}</select><input id="prT" placeholder="${t('やること（例：家計の固定費を3つ見直す）')}" style="flex:1;min-width:10em"></p>
          <p class="mvrow"><input id="prLec" list="prLecs" placeholder="${t('使う講（任意）')}" style="flex:1"><datalist id="prLecs">${L.map(x => `<option value="${esc(x.label)}">`).join('')}</datalist><button class="back" id="prAdd">＋ ${t('足す')}</button></p></div>
        <ul style="list-style:none;padding:0">${pr.slice().reverse().map(x => `<li class="kn inote soft" data-pid="${esc(x.id)}"><p><b>${esc(x.title)}</b> <span class="small">［${esc(x.f)}］${esc((x.d || '').slice(5))}${x.lec ? ' · ' + esc(x.lec) : ''}</span></p>
          <label class="fld" style="display:block"><span>${t('やってみた結果')}</span><textarea data-pk="res" rows="2" maxlength="2000" style="width:100%">${esc(x.res || '')}</textarea></label>
          <label class="fld" style="display:block"><span>${t('わかったこと・次に変えること')}</span><textarea data-pk="lrn" rows="2" maxlength="2000" style="width:100%">${esc(x.lrn || '')}</textarea></label>
          <p class="small"><label><input type="checkbox" data-pk="done" ${x.done ? 'checked' : ''}> ${t('やりとげた')}</label> · <button class="link" data-prdel="${esc(x.id)}">${t('消す')}</button></p></li>`).join('')}</ul>`;
    } else if (tab === 'pf') body = pfHtml(A);
    else body = outHtml(A);
    return bar + body;
  }

  // 27 ポートフォリオ：修了科目・学習成果・研究・実践・身につけた力（修了科目の学習目標）。印刷できる
  function pfHtml(A) {
    const { t, esc, S } = A, sjs = uniq(A), done = sjs.filter(sj => A.subjectDone(A.p, sj)), ea = A.earned(A.p);
    const lec = Object.keys(S.units || {}).filter(k => k.startsWith(A.p.id + '|') && S.units[k] >= 2).length;
    const goals = done.flatMap(sj => (sj.goals || []).map(g => ({ sj, g: Array.isArray(g) ? g[0] : g }))).slice(0, 40);
    const rs = (S.rs || []).filter(r => r.theme), pr = (S.pr || []).filter(x => x.done || x.res);
    return `<p class="mvrow"><button class="back" id="pfPrint">🖨 ${t('印刷・PDF')}</button></p>
      <table class="tr prof"><tr><th>${t('修得単位')}</th><td>${ea.total}${ea.H ? ' · ' + t('準備中 {0}', ea.H) : ''}${ea.gpa != null ? ' · GPA ' + ea.gpa.toFixed(2) : ''}</td></tr><tr><th>${t('できた講')}</th><td>${lec}</td></tr><tr><th>${t('履修済みの科目')}</th><td>${done.length}</td></tr><tr><th>${t('研究ノート')}</th><td>${rs.length}</td></tr><tr><th>${t('実践課題')}</th><td>${pr.length}</td></tr></table>
      <h2 class="group">${t('履修済みの科目')}</h2>${done.length ? `<ul>${done.map(sj => `<li>${esc(sj.code || '')} ${esc(A.nm(sj))}（${sj.credits || 0}${t('単位')}）</li>`).join('')}</ul>` : `<p class="small">${t('まだありません。')}</p>`}
      <h2 class="group">${t('身につけた力（履修済みの科目の学習目標）')}</h2>${goals.length ? `<ul>${goals.map(x => `<li>${esc(x.g)} <span class="small">${esc(x.sj.code || '')}</span></li>`).join('')}</ul>` : `<p class="small">${t('科目が履修済みになると、その科目の学習目標がここに並びます。')}</p>`}
      <h2 class="group">${t('研究成果')}</h2>${rs.length ? `<ul>${rs.map(r => `<li><b>${esc(r.theme)}</b>${r.con ? '：' + esc(r.con) : ''}</li>`).join('')}</ul>` : `<p class="small">${t('研究ノートに結論を書くと、ここに出ます。')}</p>`}
      <h2 class="group">${t('実践課題')}</h2>${pr.length ? `<ul>${pr.map(x => `<li><b>${esc(x.title)}</b> ［${esc(x.f)}］${x.lrn ? '：' + esc(x.lrn) : ''}</li>`).join('')}</ul>` : `<p class="small">${t('実践課題に結果を書くと、ここに出ます。')}</p>`}
      <p class="small">${t('レポートや課題の本文は、各科目のページにあります。ここは自分の記録のまとめで、正式な証明書ではありません（成績証明書は成績のページ）。')}</p>`;
  }

  /* ---------- 31・32 出力、30 響との連携 ---------- */
  function rows(A) {   // 講ごとの記録（CSV・AI まとめ用）
    const o = []; uniq(A).forEach(sj => (sj.units || []).forEach((u, i) => { const k = A.p.id + '|' + u.id, st = A.S.units[k]; if (!st) return; const kn = A.knowU(A.p.id, u.id);
      o.push({ code: sj.code || '', course: A.nm(sj), no: i + 1, lecture: A.nm(u), star: st, first: (A.S.first || {})[k], best: (A.S.best || {})[k], pass: (A.S.passOn || {})[k] || '', keep: kn.r != null ? Math.round(kn.r * 100) : '', self: ((A.S.lv || {})[k] || {}).v || '' }); }));
    return o;
  }
  const csv = rs => { const h = ['code', 'course', 'no', 'lecture', 'star', 'first', 'best', 'pass', 'keep', 'self'], q = v => /[",\n]/.test(String(v == null ? '' : v)) ? '"' + String(v).replace(/"/g, '""') + '"' : String(v == null ? '' : v); return '﻿' + h.join(',') + '\n' + rs.map(r => h.map(k => q(r[k])).join(',')).join('\n'); };
  function weak(A) {   // 苦手：最初の点が低い講・うすれた講・誤答の多い問い
    const r = rows(A), low = r.filter(x => x.first != null && x.first < 80).sort((a, b) => a.first - b.first).slice(0, 8), fade = r.filter(x => x.keep !== '' && x.keep < 80).sort((a, b) => a.keep - b.keep).slice(0, 8);
    const miss = Object.values(A.S.miss || {}).sort((a, b) => (b.n || 0) - (a.n || 0)).slice(0, 8); return { low, fade, miss };
  }
  function aiText(A, ail) {
    const { S } = A, r = rows(A), ea = A.earned(A.p), w = weak(A), due = A.reviewList().length, d = A.today(), reg = A.regOf(A.p), cur = ((reg.terms || {})[reg.term] || []).map(id => (A.infoOf(A.p, id) || {}).sj).filter(Boolean);
    const notes = Object.entries(S.note || {}).filter(([k]) => k.startsWith(A.p.id + '|')).slice(-10);
    if (ail) return [`ail@0.4 doc:towana-learning asof:${d}`, `claim: 修得単位=${ea.total}${ea.H ? ' 準備中=' + ea.H : ''}${ea.gpa != null ? ' gpa=' + ea.gpa.toFixed(2) : ''} | src: towana earned() | conf: high`,
      `claim: 履修中=[${cur.map(sj => sj.code).join(',')}] | src: reg.terms | conf: high`, `num: できた講=${r.filter(x => x.star >= 2).length} 記録のある講=${r.length} 今日の復習=${due} | src: S.units, reviewList | conf: high`,
      ...w.low.map(x => `claim: 苦手(最初の点) ${x.code}#${x.no} first=${x.first} | src: S.first | conf: mid`), ...w.fade.map(x => `claim: うすれ ${x.code}#${x.no} keep=${x.keep}% | src: 間隔反復の記録 | conf: mid`),
      ...w.miss.map(m => `claim: 誤答 n=${m.n} q="${(m.q || '').slice(0, 60)}" ans="${(m.a || '').slice(0, 40)}" mine="${(m.m || '').slice(0, 40)}" | src: S.miss | conf: high`),
      ...notes.map(([k, n]) => `claim: ノート ${k.split('|')[1]} ${[n.q && '疑問=' + n.q.slice(0, 80), n.e && '説明=' + n.e.slice(0, 80)].filter(Boolean).join(' ')} | src: S.note | conf: high`)].join('\n');
    return `# 現来書院の学習のまとめ（${d}）\n\n- 修得単位：${ea.total}${ea.H ? '（準備中 ' + ea.H + '）' : ''}${ea.gpa != null ? '（GPA ' + ea.gpa.toFixed(2) + '）' : ''}\n- 履修中：${cur.map(sj => sj.code + ' ' + A.nm(sj)).join('、') || 'なし'}\n- できた講：${r.filter(x => x.star >= 2).length}（記録のある講 ${r.length}）\n- 今日の復習：${due} 問\n\n## 苦手なところ\n` +
      (w.low.length ? w.low.map(x => `- ${x.code} 第${x.no}講「${x.lecture}」`).join('\n') : '- （なし）') + '\n' + w.fade.map(x => `- ${x.code} 第${x.no}講「${x.lecture}」：覚えている度合い ${x.keep}%`).join('\n') +
      `\n\n## よくまちがえる問い\n` + (w.miss.length ? w.miss.map(m => `- ${m.q}（正解：${m.a}／わたし：${m.m}、${m.n}回）`).join('\n') : '- なし') +
      `\n\n## ノート（新しい10）\n` + (notes.length ? notes.map(([k, n]) => `- ${k.split('|')[1]}：${[n.t, n.q && '疑問 ' + n.q, n.e && '説明 ' + n.e].filter(Boolean).join(' / ')}`).join('\n') : '- なし') +
      `\n\nこのまとめをもとに、苦手なところの説明と、次の1週間の復習の計画を手伝ってください。`;
  }
  function outHtml(A) {
    const { t, S } = A, hb = !!(S.hb && S.hb.on);
    return `<h2 class="group">${t('データ出力')}</h2>
      <p class="mvrow"><button class="back" data-out="json">JSON（${t('バックアップ・復元')}）</button><button class="back" data-out="csv">CSV（${t('講ごとの記録')}）</button><button class="back" data-out="md">Markdown（${t('ノート・研究・実践')}）</button><button class="back" data-out="ail">AIL（${t('実験')}）</button></p>
      <p class="small">${t('JSON はマイページ「あなたのデータ」の「記録を読み込む」で戻せます。CSV は表計算ソフトで開けます。')}</p>
      <h2 class="group">${t('AI と共有')}</h2>
      <p class="small">${t('学習の進み・苦手・まちがえた問い・ノート・復習の数をまとめた文を作ります。コピーして、使っている AI に貼ってください（自動では送りません）。')}</p>
      <p class="chipsrow"><button class="fchip on" data-ai="0">${t('ふつうの文')}</button><button class="fchip" data-ai="1">AIL（${t('実験・短い表記')}）</button></p>
      <textarea id="aiTxt" rows="10" style="width:100%" readonly>${A.esc(aiText(A, false))}</textarea><p class="mvrow"><button class="back" id="aiCopy">📋 ${t('コピー')}</button><span class="small" id="aiMsg" aria-live="polite"></span></p>
      <h2 class="group">${t('響との連携')}</h2>
      <p class="small">${t('大学は知識の獲得と研究、響は生活での実践と自己理解。「共有する」にすると、このブラウザの響のページが読める短いまとめ（履修済みの科目・履修中の科目・実践課題の題と分野・修得単位）を置きます。名前・点数・ノート・まちがえた問いは入れません。インターネットには送りません。')}</p>
      <p class="chipsrow"><button class="fchip${hb ? ' on' : ''}" data-hb="1">${t('共有する')}</button><button class="fchip${hb ? '' : ' on'}" data-hb="0">${t('共有しない')}</button></p>
      ${hb ? `<p class="small">${t('共有中（{0} に更新）。', (S.hb.d || '').slice(5))}</p>` : ''}`;
  }
  function hbWrite(A) {   // 響へ：同じ origin の localStorage に、必要な分だけ（キーは towana-lang- で始めない＝クラウドに送らない）
    try {
      if (!(A.S.hb && A.S.hb.on)) { localStorage.removeItem('hibiki-from-towana'); return; }
      const sjs = uniq(A), reg = A.regOf(A.p), cur = ((reg.terms || {})[reg.term] || []).map(id => (A.infoOf(A.p, id) || {}).sj).filter(Boolean);
      localStorage.setItem('hibiki-from-towana', JSON.stringify({ v: 1, at: A.today(), credits: A.earned(A.p).total, done: sjs.filter(sj => A.subjectDone(A.p, sj)).map(sj => sj.code), now: cur.map(sj => sj.code), practice: (A.S.pr || []).map(x => ({ f: x.f, t: x.title, done: !!x.done })) }));
      A.S.hb.d = A.today();
    } catch (e) { /* なし */ }
  }

  function bind(A, again, tab, arg) {
    const $ = id => document.getElementById(id), S = A.S, touch = o => { o.d = A.today(); o.at = Date.now(); };
    document.querySelectorAll('[data-ltab]').forEach(b => { b.onclick = () => again(b.dataset.ltab); });
    // シミュレーター
    document.querySelectorAll('[data-sim]').forEach(b => { b.onclick = () => again('sim', b.dataset.sim); });
    const sid = SIMS[arg] ? arg : 'cmp', redraw = () => { const v = {}; document.querySelectorAll('[data-sv]').forEach(i => { v[i.dataset.sv] = +i.value; const o = $('sv_' + i.dataset.sv); if (o) o.textContent = i.value; }); simHtml.v = simHtml.v || {}; simHtml.v[sid] = v; $('simOut').innerHTML = SIMS[sid].run(v); };
    document.querySelectorAll('[data-sv]').forEach(i => { i.oninput = redraw; }); if ($('simAgain')) $('simAgain').onclick = redraw;
    // 研究ノート
    if ($('rsNew')) $('rsNew').onclick = () => { const r = { id: uid() }; touch(r); list(A, 'rs').push(r); A.save(); again('rs', r.id); };
    document.querySelectorAll('[data-rs]').forEach(b => { b.onclick = () => again('rs', b.dataset.rs); });
    const form = document.querySelector('.rsform');
    if (form) { const r = list(A, 'rs').find(x => x.id === form.dataset.id); let tm = 0;
      form.querySelectorAll('textarea').forEach(x => { x.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { form.querySelectorAll('textarea').forEach(y => { r[y.dataset.rk] = y.value.trim().slice(0, 3000); }); touch(r); A.save(); $('rsMsg').textContent = A.t('保存しました'); }, 600); }; });   // まとめて保存（続けて書いた欄も落とさない）
      form.querySelectorAll('[data-rref]').forEach(c => { c.onchange = () => { r.refs = [...form.querySelectorAll('[data-rref]:checked')].map(y => y.dataset.rref); touch(r); A.save(); }; });
      $('rsDel').onclick = () => { if (!$('rsDel').classList.contains('sure')) { $('rsDel').classList.add('sure'); $('rsDel').textContent = A.t('本当に消しますか？ もう一度押すと消えます。'); return; } S.rs = S.rs.filter(x => x.id !== r.id); (S.del = S.del || {})[r.id] = Date.now(); A.save(); again('rs'); };
    }
    // 参考文献
    const lecKey = v => { const x = lecList(A).find(y => y.label === (v || '').trim()); return x ? x.k : null; };
    if ($('rfAdd')) $('rfAdd').onclick = () => { const ti = $('rfTitle').value.trim(); if (!ti) { $('rfTitle').focus(); return; } const k = lecKey($('rfLec').value), f = { id: uid(), type: $('rfType').value, title: ti.slice(0, 300), author: $('rfAuth').value.trim().slice(0, 200), year: $('rfYear').value.trim().slice(0, 10), url: $('rfUrl').value.trim().slice(0, 500), memo: $('rfMemo').value.trim().slice(0, 1000), lec: k ? [k] : [] }; touch(f); list(A, 'refs').push(f); A.save(); again('refs'); };
    document.querySelectorAll('[data-rfdel]').forEach(b => { b.onclick = () => { S.refs = S.refs.filter(x => x.id !== b.dataset.rfdel); (S.del = S.del || {})[b.dataset.rfdel] = Date.now(); A.save(); again('refs'); }; });
    // 実践課題
    if ($('prAdd')) $('prAdd').onclick = () => { const ti = $('prT').value.trim(); if (!ti) { $('prT').focus(); return; } const x = { id: uid(), f: $('prF').value, title: ti.slice(0, 300), lec: ($('prLec').value || '').trim().slice(0, 200) }; touch(x); list(A, 'pr').push(x); A.save(); hbWrite(A); again('pr'); };
    document.querySelectorAll('[data-pid]').forEach(li => { const x = list(A, 'pr').find(y => y.id === li.dataset.pid); if (!x) return; let tm = 0;
      li.querySelectorAll('textarea[data-pk]').forEach(ta => { ta.oninput = () => { clearTimeout(tm); tm = setTimeout(() => { li.querySelectorAll('textarea[data-pk]').forEach(y => { x[y.dataset.pk] = y.value.trim().slice(0, 2000); }); touch(x); A.save(); }, 600); }; });
      const cb = li.querySelector('input[data-pk="done"]'); if (cb) cb.onchange = () => { x.done = cb.checked; touch(x); A.save(); hbWrite(A); };
      const del = li.querySelector('[data-prdel]'); if (del) del.onclick = () => { S.pr = S.pr.filter(y => y.id !== x.id); (S.del = S.del || {})[x.id] = Date.now(); A.save(); hbWrite(A); again('pr'); };
    });
    // ポートフォリオ・出力・連携
    if ($('pfPrint')) $('pfPrint').onclick = () => window.print();
    document.querySelectorAll('[data-out]').forEach(b => { b.onclick = () => { const k = b.dataset.out, d = A.today();
      if (k === 'json') return A.exportJson();
      if (k === 'csv') return A.download('towana-lectures-' + d + '.csv', csv(rows(A)), 'text/csv');
      if (k === 'ail') return A.download('towana-learning-' + d + '.ail.txt', aiText(A, true), 'text/plain');
      const md = (window.TW_KNOW ? window.TW_KNOW.notesMd(A) : '') + '\n\n# 研究ノート\n\n' + (S.rs || []).map(r => `## ${r.theme || '（テーマ未記入）'}\n\n` + RS.slice(1).filter(([k]) => r[k]).map(([k, l]) => `- ${l}：${r[k]}`).join('\n') + ((r.refs || []).length ? `\n- 参考文献：${r.refs.map(id => ((S.refs || []).find(f => f.id === id) || {}).title).filter(Boolean).join('、')}` : '')).join('\n\n') +
        '\n\n# 実践課題\n\n' + (S.pr || []).map(x => `- [${x.done ? 'x' : ' '}] ${x.title}（${x.f}）${x.res ? '：結果 ' + x.res : ''}${x.lrn ? '／わかったこと ' + x.lrn : ''}`).join('\n') +
        '\n\n# 参考文献\n\n' + (S.refs || []).map(f => `- ${f.author ? f.author + '（' + (f.year || 'n.d.') + '）' : ''}『${f.title}』${f.url ? ' ' + f.url : ''}`).join('\n') + '\n';
      A.download('towana-notes-research-' + d + '.md', md, 'text/markdown'); }; });
    document.querySelectorAll('[data-ai]').forEach(b => { b.onclick = () => { $('aiTxt').value = aiText(A, b.dataset.ai === '1'); document.querySelectorAll('[data-ai]').forEach(x => x.classList.toggle('on', x === b)); }; });
    if ($('aiCopy')) $('aiCopy').onclick = async () => { try { await navigator.clipboard.writeText($('aiTxt').value); $('aiMsg').textContent = A.t('コピーしました'); } catch (e) { $('aiTxt').select(); $('aiMsg').textContent = A.t('選んだので、コピーしてください'); } };
    document.querySelectorAll('[data-hb]').forEach(b => { b.onclick = () => { S.hb = { on: b.dataset.hb === '1', at: Date.now() }; hbWrite(A); A.save(); again('out'); }; });
    if (S.hb && S.hb.on) hbWrite(A);
  }

  window.TW_LAB = { html, bind, SIMS, aiText, csv, rows };
})();
