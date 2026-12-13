/* 学習ダッシュボード（2026-12-13 ひびき「とわな大学を生涯学習基盤に」計画 08 ダッシュボード・09 学習再開・11 誤答ノート・12 理解度・13 学習計画・14 履修管理・15 学習統計）。
   app.js の dashPage（#dash）が画面の枠を作り、ここが中身を作る。app.js の中にはさわらず、twApi() の窓口 A だけを使う（計画 02：新しい機能は別のファイルに）。
   記録：S.miss（誤答ノート、app.js missNote）・S.dq（日ごとの正答）・S.lv（理解度の自己評価 { v, d }）・S.pl（{ at, want:[科目id], m:講/月, y:単位/年, wk:分/週 }）。どれもクラウドと合わせる（LANG_STATE.merge）。
   単位・修了・成績の決まりは変えない（見せるだけ）。 */
(() => {
  const LV = ['未学習', '認知：用語を知っている', '理解：意味が分かる', '説明：自分の言葉で説明できる', '応用：別の問題に使える', '発展：批判・分析・新しい考察ができる'];
  const pc = x => Math.round(x * 100) + '%', mins = s => Math.round((s || 0) / 60);
  const unitCourse = A => { const m = {}; A.sjInfo(A.p).forEach(({ sj }) => (sj.units || []).forEach(u => { if (!m[u.id]) m[u.id] = sj; })); return m; };
  // 確認による理解度（問いの記録から自動で）：0 未学習・1 学んだ（まだ合格していない）・2 合格（80%以上）。3 以上は自分の言葉・課題で確かめるもので、自動では付けない
  const chkLv = (A, u) => { const k = A.p.id + '|' + u.id, st = A.S.units[k] || 0; if (st >= 2) return 2; const x = A.knowU(A.p.id, u.id); return st || x.n ? 1 : 0; };
  const selfLv = (A, u) => ((A.S.lv || {})[A.p.id + '|' + u.id] || {}).v || 0;
  const avg = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  const weekStart = (A, d) => { const [y, m, dd] = d.split('-').map(Number), w = new Date(y, m - 1, dd).getDay(); return A.shiftDay(d, -((w + 6) % 7)); };   // 月曜はじまり

  function courseRows(A) {
    const r = A.regOf(A.p), cur = (r.terms || {})[r.term] || [], pl = (A.S.pl || {}).want || [], seen = new Set(), rows = [];
    const due = new Set(A.reviewList().map(it => it.unit));
    const row = (id, st0) => {
      if (seen.has(id)) return; const x = A.infoOf(A.p, id); if (!x) return; seen.add(id);
      const us = (x.sj.units || []), n = us.length, ok = us.filter(u => A.passed(A.p.id, u)).length, done = A.subjectDone(A.p, x.sj);
      const fs = us.map(u => (A.S.first || {})[A.p.id + '|' + u.id]).filter(v => v != null);
      const st = done ? (us.some(u => due.has(u.id)) ? 'rev' : 'done') : st0;
      rows.push({ id, x, n, ok, st, acc: avg(fs), ck: avg(us.map(u => chkLv(A, u))), sf: avg(us.map(u => selfLv(A, u)).filter(v => v)) });
    };
    cur.forEach(id => row(id, 'now'));
    pl.forEach(id => row(id, 'plan'));
    Object.values(r.terms || {}).forEach(ids => (ids || []).forEach(id => { const x = A.infoOf(A.p, id); if (x && A.subjectDone(A.p, x.sj)) row(id, 'done'); }));
    return rows;
  }
  const ST = { now: '履修中', plan: '履修予定', done: '修了', rev: '復習中' };

  function html(A) {
    const { S, t, esc } = A, d = A.today(), p = A.p, r = A.regOf(p), nu = A.nextUnit(p), cm = unitCourse(A), due = A.reviewList().length;
    const dq = S.dq || {}, tod = dq[d] || [0, 0], passedToday = Object.entries(S.passOn || {}).filter(([k, v]) => v === d && k.startsWith(p.id + '|')).length;
    const rows = courseRows(A), ea = A.earned(p);
    // 09 学習再開：次の講（今学期の科目で、まだ合格していない最初の講）。講の途中からの再開はしない（途中で閉じた講は「やめる」と同じ扱い：学業上の誠実さ）
    const nsj = nu && cm[nu.id], nno = nsj ? (nsj.units || []).indexOf(nu) + 1 : 0;
    const resume = nu ? `<p><button class="go" id="dsGo">▶ ${t('つづきから')}：${nsj ? esc(nsj.code || '') + ' ' : ''}${nno ? t('第{0}講', nno) + ' ' : ''}${esc(A.nm(nu))}</button></p>` : '';
    // 15 学習統計：14日の時間、8週の表
    const days = []; for (let i = 13; i >= 0; i--) days.push(A.shiftDay(d, -i));
    const mx = Math.max(1, ...days.map(x => mins((S.time || {})[x])));
    const bars = `<div class="dsbars" style="display:flex;align-items:flex-end;gap:3px;height:64px;margin:6px 0" role="img" aria-label="${t('14日の学習時間')}">${days.map(x => { const m = mins((S.time || {})[x]); return `<span title="${x.slice(5)} ${m}${t('分')}" style="flex:1;background:var(--acc,#3b6);opacity:${m ? 0.85 : 0.15};height:${Math.max(3, Math.round(m / mx * 60))}px;border-radius:2px"></span>`; }).join('')}</div><p class="small">${days[0].slice(5)} 〜 ${d.slice(5)} · ${t('最長 {0} 分', mx)}</p>`;
    const weeks = []; for (let i = 7; i >= 0; i--) weeks.push(weekStart(A, A.shiftDay(d, -7 * i)));
    const wk = weeks.map(w => { let sec = 0, ok = 0, n = 0, lec = 0; for (let i = 0; i < 7; i++) { const x = A.shiftDay(w, i); sec += (S.time || {})[x] || 0; if (dq[x]) { ok += dq[x][0]; n += dq[x][1]; } } Object.entries(S.passOn || {}).forEach(([k, v]) => { if (k.startsWith(p.id + '|') && v >= w && v <= A.shiftDay(w, 6)) lec++; }); return { w, m: mins(sec), lec, acc: n ? ok / n : null, n }; });
    const mon = d.slice(0, 7), yr = d.slice(0, 4), pl = S.pl || {};
    const lecMon = Object.entries(S.passOn || {}).filter(([k, v]) => k.startsWith(p.id + '|') && v.startsWith(mon)).length;
    const wkNow = wk[wk.length - 1];
    const bar = (v, g) => g ? `<span class="meter"><i style="width:${pc(Math.min(1, v / g))}"></i></span> ${v} / ${g}` : `${v}`;
    // 11 誤答ノート：新しい順に。次の復習日は間隔反復の記録から
    const miss = Object.entries(S.miss || {}).filter(([, v]) => v.c === p.id || !v.c).sort((a, b) => (b[1].d || '').localeCompare(a[1].d || '') || (b[1].n || 0) - (a[1].n || 0));
    const nextRev = k => { const st = (S.items || {})[k]; if (!st || !st.last) return null; return A.shiftDay(st.last, A.GAP[Math.min(st.box || 0, A.GAP.length - 1)]); };
    const missRow = ([k, v]) => { const sj = cm[v.u], nr = nextRev(k);
      return `<li class="dsmiss"><p><b>${esc(v.q || '')}</b></p><p class="small">${t('あなた')}：${esc(v.m || '—')} · ${t('正解')}：<b>${esc(v.a || '')}</b></p>${v.w ? `<p class="small">${t('なぜ')}：${esc(v.w)}</p>` : ''}<p class="small">${sj ? esc(sj.code || '') + ' · ' : ''}${t('まちがい {0} 回', v.n || 1)} · ${t('最後')} ${esc((v.d || '').slice(5))}${v.ok ? ' · ✓ ' + t('{0} に正解', esc(v.ok.slice(5))) : ''}${nr ? ' · ' + t('次の復習 {0}', esc(nr.slice(5))) : ''}</p></li>`; };
    const all = A.sjInfo(p).map(({ sj }) => sj).filter((sj, i, a) => a.findIndex(x => x.id === sj.id) === i && !rows.some(r0 => r0.id === sj.id));
    return `
      <h2 class="group">${t('次の学習')}</h2>
      ${resume}
      <p class="small">${due ? `<button class="back" id="dsRev">🔁 ${t('今日の復習 {0} 問', due)}</button>` : t('今日の復習はありません。')}</p>
      <h2 class="group">${t('今日')}</h2>
      <table class="tr prof"><tr><th>${t('学習時間')}</th><td>${mins((S.time || {})[d])} ${t('分')}</td></tr><tr><th>${t('合格した講')}</th><td>${passedToday}</td></tr><tr><th>${t('答えた問い')}</th><td>${tod[1]}${tod[1] ? ' · ' + t('正答率') + ' ' + pc(tod[0] / tod[1]) : ''}</td></tr>
        <tr><th>${t('修得単位')}</th><td>${ea.total}${ea.gpa != null ? ' · GPA ' + ea.gpa.toFixed(2) : ''}</td></tr></table>
      <h2 class="group">${t('履修')}</h2>
      ${rows.length ? `<table class="tr prof dscrs"><tr><th></th><th>${t('講')}</th><th>${t('最初の点')}</th><th>${t('理解度')}</th></tr>${rows.map(x => `<tr><th><a href="#" data-crs="${esc(x.id)}">${esc(x.x.sj.code || '')} ${esc(A.nm(x.x.sj))}</a><br><span class="small">${t(ST[x.st])}</span></th>
        <td>${x.ok}/${x.n}<br><span class="meter"><i style="width:${pc(x.n ? x.ok / x.n : 0)}"></i></span></td><td>${x.acc != null ? Math.round(x.acc) + '%' : '—'}</td>
        <td class="small">${t('確認')} Lv${x.ck != null ? x.ck.toFixed(1) : '0'}${x.sf != null ? '<br>' + t('自己') + ' Lv' + x.sf.toFixed(1) : ''}</td></tr>`).join('')}</table>` : `<p class="small">${t('まだ科目がありません。')}</p>`}
      <p class="small">${t('理解度：確認＝問いの記録から（0 未学習・1 学んだ・2 合格）。自己＝講のあとに自分でつけた段階（1〜5）。Lv3 説明・Lv4 応用・Lv5 発展は、自分の言葉や課題で確かめるので自動ではつけません。')}</p>
      <details class="rules"><summary>${t('履修予定に科目を足す')}</summary>
        <p class="mvrow"><input id="dsWant" list="dsAll" placeholder="${t('科目の番号か名前')}" style="flex:1;min-width:12em"><datalist id="dsAll">${all.map(sj => `<option value="${esc((sj.code || '') + ' ' + A.nm(sj))}">`).join('')}</datalist><button class="back" id="dsWantAdd">${t('足す')}</button></p>
        ${(pl.want || []).length ? `<p class="chipsrow">${pl.want.map(id => { const x = A.infoOf(p, id); return x ? `<button class="fchip on" data-unwant="${esc(id)}">${esc(x.sj.code || '')} ✕</button>` : ''; }).join('')}</p>` : ''}
        <p class="small">${t('予定は見えるようにするだけです。申請（科目選択）と単位の決まりは変わりません。')}</p></details>
      <h2 class="group">${t('計画')}</h2>
      <table class="tr prof"><tr><th>${t('今週の学習時間')}</th><td>${bar(wkNow.m, pl.wk)} ${t('分')}</td></tr><tr><th>${t('今月の合格した講')}</th><td>${bar(lecMon, pl.m)}</td></tr><tr><th>${t('今年の修得単位')}</th><td>${pl.y ? t('目標 {0} 単位', pl.y) + ' · ' : ''}${t('いまの合計 {0}', ea.total)}</td></tr></table>
      ${r.plan ? `<p class="small">${t('週の予定')}：${(r.plan.days || []).map(i => '日月火水木金土'[i]).join('・')} · ${esc(r.plan.cue || '')} · ${r.plan.min || ''}${t('分')}</p>` : ''}
      <p class="mvrow"><label class="fld"><span>${t('分/週')}</span><input type="number" min="0" max="3000" id="dsWk" value="${pl.wk || ''}" style="width:6em"></label><label class="fld"><span>${t('講/月')}</span><input type="number" min="0" max="300" id="dsM" value="${pl.m || ''}" style="width:5em"></label><label class="fld"><span>${t('単位/年')}</span><input type="number" min="0" max="60" id="dsY" value="${pl.y || ''}" style="width:5em"></label><button class="back" id="dsGoal">${t('目標を保存')}</button></p>
      <h2 class="group">${t('誤答ノート')}</h2>
      ${miss.length ? `<ul class="dsmisses" style="list-style:none;padding:0">${miss.slice(0, 12).map(missRow).join('')}</ul>${miss.length > 12 ? `<p class="small">${t('ほか {0} 問。まちがえた問いは自動で復習に入ります。', miss.length - 12)}</p>` : ''}` : `<p class="small">${t('まちがえた問いは、ここにたまります（自分の答え・正解・なぜ）。')}</p>`}
      <h2 class="group">${t('学習統計')}</h2>
      ${bars}
      <table class="tr prof"><tr><th>${t('週')}</th><td>${t('時間')}</td><td>${t('講')}</td><td>${t('正答率')}</td></tr>${wk.slice().reverse().map(x => `<tr><th>${esc(x.w.slice(5))}〜</th><td>${x.m}${t('分')}</td><td>${x.lec}</td><td>${x.acc != null ? pc(x.acc) + ` <span class="small">(${x.n})</span>` : '—'}</td></tr>`).join('')}</table>
      <p class="small">${t('正答率の週ごとの記録は 2026-12-13 から。それより前は、成績の自己分析を見てください。')}</p>`;
  }

  function bind(A, again) {
    const $ = id => document.getElementById(id), nu = A.nextUnit(A.p);
    if ($('dsGo') && nu) $('dsGo').onclick = () => A.startUnit(nu.id);
    if ($('dsRev')) $('dsRev').onclick = () => A.startReview();
    document.querySelectorAll('[data-crs]').forEach(a => { a.onclick = e => { e.preventDefault(); A.courseScreen(a.dataset.crs); }; });
    const pl = () => (A.S.pl = Object.assign({ want: [] }, A.S.pl || {}));
    if ($('dsGoal')) $('dsGoal').onclick = () => { const o = pl(), n = id => Math.max(0, Math.round(+$(id).value || 0)) || undefined; o.wk = n('dsWk'); o.m = n('dsM'); o.y = n('dsY'); o.at = Date.now(); A.save(); again(); };
    if ($('dsWantAdd')) $('dsWantAdd').onclick = () => {
      const v = ($('dsWant').value || '').trim().toLowerCase(); if (!v) return;
      const hit = A.sjInfo(A.p).map(({ sj }) => sj).find(sj => ((sj.code || '') + ' ' + A.nm(sj)).toLowerCase() === v || (sj.code || '').toLowerCase() === v || A.nm(sj).toLowerCase() === v);
      if (!hit) { $('dsWant').value = ''; $('dsWant').placeholder = A.t('見つかりませんでした'); return; }
      const o = pl(); if (!o.want.includes(hit.id)) o.want.push(hit.id); o.at = Date.now(); A.save(); again();
    };
    document.querySelectorAll('[data-unwant]').forEach(b => { b.onclick = () => { const o = pl(); o.want = o.want.filter(x => x !== b.dataset.unwant); o.at = Date.now(); A.save(); again(); }; });
  }

  // 講のあとの自己評価（計画 12）：結果の画面の下に1〜5を出す。押すと S.lv に残る（確認の結果とは別に記録）
  function lvAsk(A, u) {
    if (!u) return; const sec = document.querySelector('#app section') || document.getElementById('app'); if (!sec || document.getElementById('lvAsk')) return;
    const k = A.p.id + '|' + u.id, cur = ((A.S.lv || {})[k] || {}).v || 0;
    const box = document.createElement('div'); box.id = 'lvAsk'; box.className = 'inote soft';
    box.innerHTML = `<p class="small"><b>${A.t('この講、どこまで分かった？（自己評価・任意）')}</b></p><p class="chipsrow">${[1, 2, 3, 4, 5].map(v => `<button class="fchip${v === cur ? ' on' : ''}" data-lv="${v}" title="${A.esc(A.t(LV[v]))}">Lv${v} ${A.esc(A.t(LV[v].split('：')[0]))}</button>`).join('')}</p><p class="small" id="lvMsg" aria-live="polite"></p>`;
    sec.appendChild(box);
    box.querySelectorAll('[data-lv]').forEach(b => { b.onclick = () => { A.S.lv = A.S.lv || {}; A.S.lv[k] = { v: +b.dataset.lv, d: A.today() }; A.save(); box.querySelectorAll('[data-lv]').forEach(x => x.classList.toggle('on', x === b)); document.getElementById('lvMsg').textContent = A.t('記録しました：') + A.t(LV[+b.dataset.lv]); }; });
  }

  window.TW_DASH = { html, bind, lvAsk, LV };
})();
