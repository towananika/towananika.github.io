/* 週・章・節（2026-12-23 ひびき「単位３は３ｘ１５時間の学習量を目標とする」「１週目と章など分離する。週目ごとに複数の章になっていいし、章のしたに下位の区分をもうけてもよい」）。
   週＝学習量の単位（約3時間）、章＝中身のまとまり（週にいくつでも）、節＝章の下の小見出し。論理学入門の第1週で試作（日本語だけ）。決まりは METHOD.md「週と章を分ける」。
   LA_FMT[講].wkj がある講だけに出る（データの形は data/ed/las160-wk-2027-03.js の頭）。その講が、その週のはじめの章になる。
   - 1画面に1つずつ進む。やめた所から続けられる（S.wkp、この端末だけ）。終えた日は S.hw[学科|講|w番号]、書いたものは S.wr[学科|講|w番号]、週のクイズの点は S.wr[学科|講|wq] = { t: '8/10', d, r: [] }（端末とクラウド）。
   - 試しの記録（2026-12-23 ひびき「科目ごとに最初から45時間の学習ページは大変だし、よくできたか検討が必要かも。…いい方法でやっていきたい」）：S.wk[学科|講|w番号] = { s: かかった秒, i: 進んだ画面, n: 画面の数, fb: ひとこと, f: 最初の点, at }（端末とクラウド）。
     1画面は5分まで数える（開いたまま離れた時間を入れない）。はじめの章は w〜 のかわりに c（講とクイズと「使ってみる」）。週のクイズの7日後に「1週間後の確かめ」（章の途中の問いから10問、キーは r）が開く。
   - 試作の間は、合格にも成績にも復習にも入らない。
   呼び口：科目のページ（course、app.js courseScreen）・「使ってみる」のあと（after、js/chapter.js） */
(() => {
  const get = (A, u) => (u && A.jaU(u.id) && ((window.LA_FMT || {})[u.id] || {}).wkj) || null;
  const key = (A, u, i) => A.S.lang + '|' + u.id + '|w' + i;
  const doneOf = (A, u, i) => (A.S.hw || {})[key(A, u, i)];
  const RE = 10, WAIT = 7, CAP = 300;   // 1週間後の確かめの問いの数・待つ日数・1画面で数える秒の上限
  const recOf = (A, k) => { A.S.wk = A.S.wk || {}; return A.S.wk[k] = A.S.wk[k] || {}; };
  const minOf = (A, k) => Math.round((((A.S.wk || {})[k] || {}).s || 0) / 60);
  /* はじめの章（ふつうの講）にかかった時間。講が終わった時と「使ってみる」が終わった時に足す */
  function first(A, u, sec) { if (!get(A, u)) return; const r = recOf(A, A.S.lang + '|' + u.id + '|wc'); r.s = (r.s || 0) + Math.min(3600, Math.round(sec)); r.at = Date.now(); A.save(); }
  /* 1週間後の確かめ：週のクイズを終えた日の7日後から。問いは章の途中の「ちょっと確認」から、章ごとに同じくらいずつ */
  const reDay = (A, u, w) => { const i = w.it.findIndex(x => x.k === 'quiz'), d = i >= 0 && doneOf(A, u, i); return d ? A.shiftDay(d, WAIT) : ''; };
  function reQs(A, w) {
    const g = w.it.filter(x => x.k === 'ch').map(x => A.shuffle(x.st.filter(s => s[0] === 'q').map(s => s.slice(1)))), o = [];
    for (let j = 0; o.length < RE && g.some(x => x.length > j); j++) g.forEach(x => { if (x[j] && o.length < RE) o.push(x[j]); });
    return A.shuffle(o);
  }
  const lenJa = x => [x].flat(9).filter(y => typeof y === 'string').join('').replace(/\s/g, '').length;
  /* 時間の目安：日本語 300字/分・問い 1問1分・紙に書く問い 2分・書いて残す課題 4分（tools/hours.js と同じ） */
  const mins = it => it.st.reduce((a, [k, ...r]) => a + lenJa(r) / 300 + (k === 'q' ? 1 : k === 'o' ? 2 : k === 'w' ? 4 : k === 'quiz' ? r[0].length : 0), 0);
  const heads = it => it.st.reduce((a, s) => a + (s[0] === 'x' ? (s[1].match(/^# /gm) || []).length : 0), 0);
  const chNo = (w, no, i) => no + w.it.slice(0, i + 1).filter(x => x.k === 'ch').length;   // 章の番号（はじめの章 = 講の番号のあと）
  const place = (A, u) => { for (const l of A.p.levels || []) for (const s of l.subjects || []) { const k = (s.units || []).findIndex(x => x.id === u.id); if (k >= 0) return [s, k + 1]; } return [null, 1]; };
  const title = (A, u, w, i) => { const it = w.it[i]; return it.k === 'ch' ? A.t('第{0}章', chNo(w, place(A, u)[1], i)) + ' ' + it.t : it.t; };
  const todo = (A, u, w) => w.it.findIndex((_, i) => !doneOf(A, u, i));

  /* ---------- 科目のページ：はじめの章の行を「第1週」の一覧に移し、同じ週の章・練習・クイズを下に並べる ---------- */
  function course(A, sj, sec) {
    const ul = sec && sec.querySelector('.lecs'); if (!ul) return;
    const { t, esc } = A;
    (sj.units || []).forEach(u => {
      const w = get(A, u), b = w && ul.querySelector(`[data-u="${u.id}"]`); if (!b) return;
      const no = place(A, u)[1], nx = A.passed(A.p.id, u) ? todo(A, u, w) : -1, all = Math.round((w.it.reduce((a, it) => a + mins(it), 0) + (A.uMin ? A.uMin(u) : 20)) / 60 * 2) / 2;
      const wl = document.createElement('ul'); wl.className = 'cl wkl';
      const first = b.closest('li'), x = b.querySelector('.x'); if (x) x.insertAdjacentHTML('beforeend', `<small>${t('第{0}章', no)} · ${t('約{0}分', A.uMin ? A.uMin(u) : 20)}</small>`);
      wl.append(first);
      wl.insertAdjacentHTML('beforeend', w.it.map((it, i) => {
        const d = doneOf(A, u, i), at = !d && (A.S.wkp || {})[key(A, u, i)], sc = it.k === 'quiz' && ((A.S.wr || {})[A.S.lang + '|' + u.id + '|wq'] || {}).t;
        const mi = d ? minOf(A, key(A, u, i)) : 0;
        const s = [it.k === 'ch' ? t('第{0}章', chNo(w, no, i)) + ' · ' + t('{0}つの節', heads(it)) : '', mi ? t('実際 {0}分（目安 {1}分）', mi, Math.round(mins(it))) : t('約{0}分', Math.round(mins(it))), at ? t('途中から') : '', sc ? t('できた問い {0}', esc(sc)) : ''].filter(Boolean).join(' · ');
        return `<li><button class="cl-r ${d ? 'ok' : ''} ${i === nx ? 'nx' : ''}" data-w="${i}" ${i === nx ? 'aria-current="step"' : ''}><span class="n" aria-hidden="true">${d ? '✓' : it.k === 'ch' ? chNo(w, no, i) : it.k === 'px' ? '✎' : '?'}</span><span class="x">${esc(it.t)}<small>${s}</small></span>${i === nx ? `<span class="v nxt">${t('次')}</span>` : ''}</button></li>`;
      }).join(''));
      const rd = reDay(A, u, w), rk = A.S.lang + '|' + u.id + '|wr', rs = ((A.S.wk || {})[rk] || {}).f, can = rd && rd <= A.today();
      if (rd) wl.insertAdjacentHTML('beforeend', `<li><button class="cl-r ${rs ? 'ok' : can ? 'nx' : ''}" data-w="r" ${can ? '' : 'disabled'}><span class="n" aria-hidden="true">${rs ? '✓' : '↺'}</span><span class="x">${t('1週間後の確かめ')}<small>${rs ? t('できた問い {0}', esc(rs)) : can ? t('{0}問・どれだけ残っているか', RE) : t('{0} に開きます', A.dLong(rd))}</small></span></button></li>`);
      const h = ul.previousElementSibling, wh = document.createElement('h2'); wh.className = 'group'; wh.textContent = t('第{0}週：{1}', w.n, w.t);
      const p = document.createElement('p'); p.className = 'small wkp'; const tot = ['c', 'r'].concat(w.it.map((_, i) => i)).reduce((a, i) => a + (((A.S.wk || {})[key(A, u, i)] || {}).s || 0), 0) / 60;
      p.textContent = t('約{0}時間。好きな所で切り上げて、続きから始められます。', all) + (tot >= 1 ? ' ' + t('ここまで {0}分。', Math.round(tot)) : '');
      (h || ul).before(wh, p, wl);
      if (h) h.textContent = t('このあとの講（これから週に組みかえます）');
      wl.querySelectorAll('[data-w]').forEach(y => y.onclick = () => play(A, u, y.dataset.w === 'r' ? 'r' : +y.dataset.w));
      // 週の途中なら、いちばん上のボタンも同じ週の続きに（先の講へ進んだ人は、そのまま）
      const c = document.getElementById('cNext'), later = (sj.units || []).slice(no).some(y => A.passed(A.p.id, y));
      if (c && nx >= 0 && !later) { c.textContent = '▶ ' + title(A, u, w, nx); c.onclick = () => play(A, u, nx); const o = ul.querySelector('.cl-r.nx'); if (o) { o.classList.remove('nx'); o.removeAttribute('aria-current'); const v = o.querySelector('.nxt'); if (v) v.remove(); } }
    });
  }
  /* はじめの章の「使ってみる」のあと：同じ週の、まだの所へ */
  function after(A, u) {
    const w = get(A, u), i = w ? todo(A, u, w) : -1; if (i < 0) return null;
    return { label: title(A, u, w, i), go: () => play(A, u, i) };
  }

  /* ---------- 1つずつ進む画面 ---------- */
  const FB = ['ちょうどいい', '長い', 'むずかしい', 'やさしすぎる', 'つまらない'];
  function play(A, u, idx) {
    const w = get(A, u), C = window.TW_CH, re = idx === 'r'; if (!w || !(re || w.it[idx]) || !C) return;
    const { t, esc, S } = A, it = re ? { t: t('1週間後の確かめ'), k: 'quiz', st: [['quiz', reQs(A, w)]] } : w.it[idx], k = key(A, u, idx), sj = place(A, u)[0];
    // クイズは1問1画面に。段の列を平らにする
    const st = it.st.flatMap(s => s[0] === 'quiz' ? s[1].map((q, i) => ['qz', q, i, s[1].length]).concat([['score', s[1]]]) : [s]), N = st.length, pick = [];
    let i = Math.min((S.wkp || {})[k] || 0, N - 1);
    const no = place(A, u)[1], sub = it.k === 'ch' ? chNo(w, no, idx) : 0;
    if (['qz', 'score'].includes(st[i][0])) i = st.findIndex(s => s[0] === 'qz');   // クイズの途中でやめたら、クイズのはじめから
    const back = () => { tick(); S.wkp = S.wkp || {}; if (i && !doneOf(A, u, idx)) S.wkp[k] = i; else delete S.wkp[k]; A.save(); if (sj) A.courseScreen(sj.id); else A.home(); };
    /* かかった時間と、進んだ画面。画面が変わるたびに足す */
    let t1 = Date.now();
    const tick = () => { const s = Math.min(CAP, Math.round((Date.now() - t1) / 1000)), r = recOf(A, k); t1 = Date.now(); r.s = (r.s || 0) + s; r.n = N; r.i = Math.max(r.i || 0, Math.min(i + 1, N)); r.at = Date.now(); if (A.addTime) A.addTime(s); };
    A.focus(true);
    const shell = (label, body, btn) => {
      A.app.innerHTML = `<section class="play reading chuse">
        <div class="bar"><button class="quit" id="chQ" aria-label="${t('やめる')}">✕</button><span class="rwh">${esc(sub ? t('第{0}章', sub) + ' ' + it.t : it.t)}</span><span class="chn">${Math.min(i + 1, N)} / ${N}</span></div>
        <div class="chbar" aria-hidden="true"><i style="width:${Math.round(Math.min(i + 1, N) / N * 100)}%"></i></div>
        ${label ? `<h1 class="rt">${label}</h1>` : ''}<article class="psg-text chp" lang="ja">${body}</article>
        <div class="cta"><button type="button" class="go big" id="chN"${btn && btn.off ? ' disabled' : ''}>${(btn && btn.x) || t('つぎへ')}</button></div>
        ${i > 0 && i < N && !['qz', 'score'].includes((st[i - 1] || [])[0]) ? `<p class="chskip"><button type="button" class="link" id="chB">← ${t('前の画面')}</button></p>` : ''}</section>`;
      document.getElementById('chQ').onclick = back;
      document.getElementById('chN').onclick = go;
      const p = document.getElementById('chB'); if (p) p.onclick = () => { tick(); i--; step(); };
      window.scrollTo(0, 0);
    };
    const go = () => { tick(); i++; S.wkp = S.wkp || {}; S.wkp[k] = i; A.save(); step(); };
    const ready = () => { const b = document.getElementById('chN'); b.disabled = false; b.focus({ preventScroll: true }); };
    // 節の番号：章の中の小見出しを 2.1・2.2 … と数える（教科書でよくある書き方。2026-12-23 ひびき「区分の表現は実際によくあるものを使う」）
    const secNo = n => st.slice(0, n).reduce((a, s) => a + (s[0] === 'x' ? (s[1].match(/^# /gm) || []).length : 0), 0);
    const bodyOf = s => { let n = secNo(i); return A.bodyHtml(sub ? s.replace(/^# (.*)$/gm, (_, h) => `# ${sub}.${++n} ${h}`) : s, null, true); };
    const F = {
      talk: s => shell(t('場面'), `<section class="chscene">${C.talk(A, s[1], true, true)}</section>`),
      x: s => shell('', bodyOf(s[1])),
      q: s => { shell(t('ちょっと確認'), C.qHtml(A, s.slice(1)), { off: true }); C.bindQ(A, A.app.querySelector('.chq'), ready); },
      ex: s => {
        const [, q, hs, a] = s; let n = 0;
        shell(t('お手本を見る'), `<p class="chq0">${esc(q)}</p><ol class="chst">${hs.map(x => `<li hidden>${esc(x)}</li>`).join('')}</ol><p class="chans" hidden><b>${t('答え')}</b>${esc(a)}</p>`, { x: t('1つ目の手順を見る') });
        const b = document.getElementById('chN'), li = [...A.app.querySelectorAll('.chst li')], an = A.app.querySelector('.chans');
        b.onclick = () => { if (n < li.length) { li[n].hidden = false; n++; b.textContent = n < li.length ? t('次の手順を見る') : t('答えを見る'); } else if (an.hidden) { an.hidden = false; b.textContent = t('つぎへ'); } else go(); };
      },
      o: s => {
        shell(t('自分で答えてみる'), `<p class="chq0 wkq">${esc(s[1])}</p><p class="small wkh">${t('頭の中で答えても、紙に書いてもよい。先に自分の答えを決めてから、見本とくらべよう。')}</p><p class="chans" hidden><b>${t('見本の答え（一例）')}</b>${esc(s[2])}</p>`, { x: t('答えを決めた。見本を見る') });
        const b = document.getElementById('chN'); b.onclick = () => { const an = A.app.querySelector('.chans'); if (an.hidden) { an.hidden = false; const h = A.app.querySelector('.wkh'); if (h) h.remove(); b.textContent = t('つぎへ'); } else go(); };
      },
      w: s => C.writeStep(A, shell, s.slice(1), k, { head: t('書いて残す'), skip: t('書かずに進む'), done: t('つぎへ'), go }),
      // 週のクイズ：点は終わりに。1問ごとには正解を出さない（全部を自分で思い出すため）
      qz: s => {
        const [, q, n, m] = s, os = A.shuffle([q[1]].concat(q[2])); let v = null;
        shell(re ? t('問い {0} / {1}', n + 1, m) : t('週のクイズ {0} / {1}', n + 1, m), `<div class="warmq chq"><p class="warmqq"><span>${esc(q[0])}</span></p><div class="warmo">${os.map((o, j) => `<button type="button" class="warmb" aria-pressed="false" data-j="${j}"><span class="warmk" aria-hidden="true">${j + 1}</span><span class="warmt">${esc(o)}</span></button>`).join('')}</div></div>`, { off: true });
        const bs = [...A.app.querySelectorAll('.warmb')];
        bs.forEach(b => b.onclick = () => { v = os[+b.dataset.j]; bs.forEach(x => { x.classList.toggle('wkon', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); document.getElementById('chN').disabled = false; });
        document.getElementById('chN').onclick = () => { pick[n] = v; go(); };
      },
      score: s => {
        const qs = s[1], ok = qs.filter((q, n) => pick[n] === q[1]).length, r = recOf(A, k);
        if (!r.f) r.f = ok + '/' + qs.length; r.at = Date.now();   // 最初の点を残す（やり直しの点で上書きしない）
        if (!re) { S.wr = S.wr || {}; S.wr[A.S.lang + '|' + u.id + '|wq'] = { t: ok + '/' + qs.length, d: A.today(), r: [] }; } A.save();
        shell(t('{0} 問中 {1} 問できた', qs.length, ok), `${ok < qs.length ? `<p>${t('まちがえた問いは、上に並べました。なぜかを、自分の言葉で言ってから次へ。')}</p>` : ''}<ol class="wkres">${qs.map((q, n) => [q, pick[n], pick[n] === q[1]]).sort((a, b) => a[2] - b[2]).map(([q, a, g]) => `<li class="${g ? 'ok' : 'ng'}"><p class="chq0">${g ? '✓' : '✗'} ${esc(q[0])}</p>${g ? '' : `<p>${t('えらんだ答え')}：${esc(a || '—')}</p>`}<p><b>${t('答え')}</b>：${esc(q[1])}</p><p class="small">${esc(q[3])}</p></li>`).join('')}</ol>`);
      },
    };
    function end() {
      S.hw = S.hw || {}; S.hw[k] = A.today(); if (S.wkp) delete S.wkp[k]; A.save();
      const n = re ? -1 : todo(A, u, w), one = re || A.passed(A.p.id, u);
      shell(re ? t('確かめが終わりました') : n < 0 && one ? t('第{0}週が終わりました', w.n) : t('ここまで、できました'), `<p>${re ? t('まちがえた所は、その章をもう一度読むと思い出せます。') : n < 0 && one ? t('この週の章・練習・クイズを、すべて終えました。1週間後に、おぼえているかを確かめる問いが出ます。') : t('ここで休んでも、続きから始められます。')}</p>
        ${re ? '' : `<div class="wkfb" role="group" aria-label="${t('どうでしたか（答えなくてもよい）')}"><p class="small">${t('どうでしたか（答えなくてもよい）')}</p>${FB.map(x => `<button type="button" class="wkfbb" data-f="${x}">${t(x)}</button>`).join('')}</div>`}`, { x: n >= 0 ? '▶ ' + esc(title(A, u, w, n)) : !one ? '▶ ' + t('第{0}章', no) : t('科目のページへ') });
      const c = A.app.querySelector('.chn'); if (c) c.textContent = '✓';
      const fb = [...A.app.querySelectorAll('.wkfbb')], pf = () => fb.forEach(b => { const on = (recOf(A, k).fb || []).includes(b.dataset.f); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      fb.forEach(b => b.onclick = () => { const r = recOf(A, k), f = b.dataset.f; r.fb = (r.fb || []).includes(f) ? r.fb.filter(x => x !== f) : (r.fb || []).concat(f); r.at = Date.now(); A.save(); pf(); }); pf();
      document.getElementById('chN').onclick = () => n >= 0 ? play(A, u, n) : !one ? A.startUnit(u.id) : back();
      if (n >= 0 || !one) { A.app.querySelector('.chuse .cta').insertAdjacentHTML('afterend', `<p class="chskip"><button type="button" class="link" id="chK">${t('科目のページへ')}</button></p>`); document.getElementById('chK').onclick = back; }
    }
    const step = () => i >= N ? end() : F[st[i][0]](st[i]);
    step();
  }
  window.TW_WK = { first, course, after, play, get, mins };
})();
