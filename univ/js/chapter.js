/* 1章＝約25分の形（2026-12-23 ひびき「１章あたり３時間ほどの学習量までは要らないと思うが、さくっとやれて、内容は集中してできるくらいならいいかな」
   「内容をフルにうめる。構成を学習に楽しく、わかりやすく、すらすら読めるものにしたらいいかもしれない。これについてはネットで調べて」）。
   場面 → 予想 → 1節ずつ読む（節のあとに1問か「つづける」）→ 場面の答え → クイズ（今までどおり）→ 使ってみる（お手本 → 3問 → 3行で書く）→ ひと休み。根拠は METHOD.md「1章＝約25分の形」。
   LA_FMT[講] に sc / us がある講だけに出る（ない講は今までどおり）。データの形は data/ed/las160-ch-2027-03.js の頭。
   - 読む途中の確認・使ってみるの問いは、点にも復習にも入らない（クイズの記録は変えない）。できた講を開き直した時と「全部ひらく」では、はじめから全部見える。
   - 書いたものは S.wr[学科|講|use] = { t, d, r }、終えた日は S.hw[学科|講|use]（どちらも前からある入れ物。端末とクラウド）。AI の採点はしない。
   app.js の呼び口は3つ：readScreen（box）・結果の画面（res）・時間の目安 uMin（min） */
(() => {
  const F = u => (window.LA_FMT || {})[u.id] || {};
  const pickL = (f, k, ja) => (ja && f[k + 'j']) || (ja ? null : f[k]) || null;
  const key = (A, u) => A.S.lang + '|' + u.id + '|use';
  const WHO = { a: ['アオ', 'Ao'], m: ['マヤ', 'Maya'], s: ['ソラ', 'Sora'] };
  const ROLE = { a: ['店の新人', 'new at the café'], m: ['店長', 'the manager'], s: ['お客さん', 'a customer'] };

  /* ---------- 時間の目安（1問1分・日本語 300字/分・英語 150語/分は app.js uMin と同じ。書く課題は4分・休みは入れない） ---------- */
  const size = (x, ja) => { const s = [x].flat(9).filter(y => typeof y === 'string').join(' '); return ja ? s.replace(/\s/g, '').length : s.split(/\s+/).filter(Boolean).length; };
  const vals = o => Object.values(o || {});
  function parts(u, ja) {
    const f = F(u), sc = pickL(f, 'sc', ja), us = pickL(f, 'us', ja), sp = ja ? 300 : 150;
    const ck = vals(pickL(f, 'ck', ja)), rd = sc ? size([sc, pickL(f, 'fin', ja) || [], ck], ja) / sp + ck.length * 0.5 : 0;
    return { read: rd, use: us ? size([us.ex, us.pr, us.w[0]], ja) / sp + us.pr.length + 4 : 0 };
  }
  const min = (u, ja) => { const p = parts(u, ja); return p.read + p.use; };

  /* ---------- 会話 ---------- */
  function talk(A, ls, ja, first) {
    const { esc } = A, seen = new Set();
    return `<ol class="chtalk">${ls.map(([w, x]) => {
      const n = WHO[w][ja ? 0 : 1], r = first && !seen.has(w) ? ROLE[w][ja ? 0 : 1] : ''; seen.add(w);
      return `<li class="ch-${w}"><span class="chav" aria-hidden="true">${esc(n[0])}</span><div class="chb"><small>${esc(n)}${r ? `<i>${esc(r)}</i>` : ''}</small><p>${esc(x)}</p></div></li>`;
    }).join('')}</ol>`;
  }
  /* ---------- 1問（点にならない）。見た目と数字キーは「前の講を思い出す」と同じ（.warmo） ---------- */
  function qHtml(A, q, tag) {
    const { t, esc } = A, os = A.shuffle([q[1]].concat(q[2]));
    return `<div class="warmq chq"><p class="warmqq">${tag ? `<span class="warmno">${esc(tag)}</span>` : ''}<span>${esc(q[0])}</span></p>
      <div class="warmo">${os.map((o, i) => `<button type="button" class="warmb" data-ok="${o === q[1] ? 1 : 0}"><span class="warmk" aria-hidden="true">${i + 1}</span><span class="warmt">${esc(o)}</span></button>`).join('')}</div>
      <div class="warmr" hidden role="status"><p class="warmv"></p><p class="warmy">${esc(q[3])}</p></div></div>`;
  }
  function bindQ(A, el, done) {
    el.querySelectorAll('.warmb').forEach(b => b.onclick = () => {
      const good = b.dataset.ok === '1', r = el.querySelector('.warmr'); el.classList.add('done');
      el.querySelectorAll('.warmb').forEach(x => { x.disabled = true; const ok = x.dataset.ok === '1';
        if (ok || x === b) { x.classList.add(ok ? 'ok' : 'ng'); x.querySelector('.warmk').textContent = ok ? '✓' : '✗'; } });
      r.classList.add(good ? 'ok' : 'ng');
      r.querySelector('.warmv').innerHTML = good ? `✓ <b>${A.t('そのとおり！')}</b>` : `✗ <b>${A.t('おしい。正しい答えは ✓ の選択肢です。')}</b>`;
      r.hidden = false; if (done) done(good);
    });
  }

  /* ---------- 読む画面 ---------- */
  function box(A, u, ja, art) {
    const f = F(u), sc = pickL(f, 'sc', ja); if (!art || !sc) return;
    const { t } = A, sec = art.closest('section.reading'), ck = pickL(f, 'ck', ja) || {}, fin = pickL(f, 'fin', ja), us = pickL(f, 'us', ja), p = parts(u, ja);
    const passed = A.passed(A.p.id, u), qn = (u.qs || []).length;
    art.classList.add('chp'); if (ja) art.lang = 'ja';
    // この章の流れ（時間の目安）と、場面
    const base = A.uMin ? A.uMin(u) : 10;
    const rd = Math.max(1, Math.round(base - qn - p.use));
    const head = document.createElement('div');
    head.innerHTML = `<p class="chplan"><b>${t('読む 約{0}分', rd)}</b><span aria-hidden="true">→</span>${t('クイズ 約{0}分', qn)}${us ? `<span aria-hidden="true">→</span>${t('使ってみる 約{0}分', Math.round(p.use))}` : ''}</p>
      <section class="chscene" aria-label="${t('場面')}">${talk(A, sc, ja, true)}</section>`;
    const warm = art.querySelector('.warmbox'), pre = art.querySelector('.prebox');
    if (warm) warm.after(...head.children); else art.prepend(...head.children);
    // 「使ってみる」がある講では、同じ中身の「日常で見つける・書いてみる」は出さない（前に書いたものがある時は残す）。課題は、やらなくてよいことがはっきりわかる名前に
    if (us) { const tr = art.querySelector('.trybox'); if (tr && !(A.S.wr || {})[A.S.lang + '|' + u.id]) tr.remove(); }
    const hw = art.querySelector('.hwbox > summary'); if (hw) { const m = hw.querySelector('.small'); hw.querySelector('b').textContent = '📚 ' + t('もっと深く（自由）'); if (m) m.textContent = t('原典と練習。やらなくても、次へ進めます') + (/✓/.test(m.textContent) ? ' · ✓' : ''); }
    // 本文を小見出しごとの節に分ける。答え（.bluf）と「物語と説明」の見出しは1節めに入れる
    const kids = [...art.children], from = kids.findIndex(x => x.matches('.bluf, h3.ph')), h1 = kids.findIndex(x => x.matches('.bdh'));
    if (from < 0 || h1 < 0) return;
    const secs = []; let cur = null, tail = null;
    kids.slice(from).forEach((x, i) => {
      if (tail) { tail.push(x); return; }
      if (from + i > h1 && x.matches('.sumbox')) { tail = [x]; return; }
      if (!cur || (x.matches('.bdh') && from + i > h1)) secs.push(cur = []);
      cur.push(x);
    });
    const wrap = els => { const d = document.createElement('div'); d.className = 'chsec'; els[0].before(d); d.append(...els); return d; };
    const boxes = secs.map(wrap), last = tail ? wrap(tail) : null;
    boxes.forEach((d, i) => { if (ck[i]) { d.insertAdjacentHTML('beforeend', qHtml(A, ck[i], t('ちょっと確認'))); } });
    if (fin) { const h = `<section class="chscene chfin"><h3>${t('場面にもどると')}</h3>${talk(A, fin, ja)}</section>`; if (last) last.insertAdjacentHTML('afterbegin', h); else boxes[boxes.length - 1].insertAdjacentHTML('beforeend', h); }
    const all = last ? boxes.concat(last) : boxes;
    const open = i => { if (all[i]) all[i].hidden = false; const end = !all.some(x => x.hidden); sec.classList.toggle('chwait', !end); if (end) { const o = art.querySelector('.chall'); if (o) o.remove(); } };
    // 節の終わり：確認の問いに答えるか「つづける」で、次の節が下に開く
    const more = (d, i) => { d.insertAdjacentHTML('beforeend', `<p class="chmore"><button type="button" class="go ghost">${t('つづける')} ↓</button></p>`); const b = d.lastElementChild; b.firstElementChild.onclick = () => { b.remove(); open(i); const n = all[i]; if (n) { n.tabIndex = -1; n.focus({ preventScroll: true }); } }; };
    boxes.forEach((d, i) => { const q = d.querySelector('.chq'); if (q) bindQ(A, q, () => { if (all[i + 1] && all[i + 1].hidden) open(i + 1); }); });
    if (us && passed) { const c = sec.querySelector('.cta'); if (c) { c.insertAdjacentHTML('beforeend', `<button type="button" class="go ghost big" id="chUse">✍️ ${t('使ってみる')}</button>`); c.querySelector('#chUse').onclick = () => use(A, u, null); } }
    if (passed) return;
    all.forEach((d, i) => { if (i || pre) d.hidden = true; });
    sec.classList.add('chwait');
    boxes.forEach((d, i) => { if (!d.querySelector('.chq') && all[i + 1]) more(d, i + 1); });
    if (pre) pre.querySelectorAll('.preb').forEach(b => b.addEventListener('click', () => open(0)));
    art.insertAdjacentHTML('beforeend', `<p class="chall"><button type="button" class="link">${t('全部ひらく')}</button></p>`);
    art.querySelector('.chall button').onclick = () => { art.querySelectorAll('.chmore').forEach(x => x.remove()); all.forEach((_, i) => open(i)); };
  }

  /* ---------- クイズのあと：「使ってみる」をいちばん目立つボタンに、次の講は枠だけに ---------- */
  function res(A, u, next) {
    const ja = !!A.jaU(u.id), us = pickL(F(u), 'us', ja), ag = document.getElementById('again'); if (!us || !ag) return;
    const done = (A.S.hw || {})[key(A, u)], row = ag.closest('.row');
    const b = document.createElement('button'); b.type = 'button'; b.id = 'chUse'; b.className = 'go big' + (done ? ' ghost' : '');
    b.textContent = `✍️ ${A.t('使ってみる（約{0}分）', Math.round(parts(u, ja).use))}`; b.onclick = () => use(A, u, next);
    if (done) row.append(b); else { row.prepend(b); ag.classList.add('ghost'); }
  }

  /* ---------- 書いて残す（使ってみると、週の章・クイズ js/week.js で同じ）：書く → 見本とくらべる → 自分で確かめる。o = { head, skip, done, go } ---------- */
  function writeStep(A, shell, w0, k, o) {
    const { t, esc, S } = A, [task, start, sample, pts] = w0, old = (S.wr || {})[k], L = [t('まだ'), t('少し'), t('できた')];
    shell(o.head, `<p class="chq0">${esc(task)}</p><p class="small">${t('書き出し')}：${esc(start)}</p>
      <textarea id="chT" rows="6" maxlength="2000" aria-label="${o.head}" placeholder="${esc(start)}">${old ? esc(old.t) : ''}</textarea>
      <p class="small" id="chM" role="status"></p>
      <div id="chA" hidden><h3>${t('見本の答え（一例）')}</h3><p class="chsm">${esc(sample)}</p><h3>${t('自分で確かめる')}</h3>
      <ol class="wrrb">${pts.map((x, n) => `<li><span>${esc(x)}</span><span class="wrsc" role="group" aria-label="${esc(x)}">${L.map((l, v) => `<button type="button" data-n="${n}" data-v="${v}" aria-pressed="false">${l}</button>`).join('')}</span></li>`).join('')}</ol></div>`, { x: t('残して、見本とくらべる') });
    document.querySelector('.chuse .cta').insertAdjacentHTML('afterend', `<p class="chskip"><button type="button" class="link" id="chK">${o.skip}</button></p>`);
    const sk = document.getElementById('chK'), go = o.go; sk.onclick = go;
    const ta = document.getElementById('chT'), box = document.getElementById('chA'), b = document.getElementById('chN'), rec = () => (S.wr || {})[k];
    const paint = () => box.querySelectorAll('[data-n]').forEach(x => { const on = ((rec() || {}).r || [])[+x.dataset.n] === +x.dataset.v; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    const show = () => { box.hidden = false; sk.hidden = true; b.textContent = o.done; paint(); };
    const keep = v => { const w = rec(); S.wr = S.wr || {}; S.wr[k] = { t: v, d: A.today(), r: w && w.t === v ? w.r || [] : [] }; A.save(); };
    b.onclick = () => {
      const v = ta.value.trim(), m = document.getElementById('chM');
      if (v.length < 10) { m.textContent = t('もう少し書いてみよう（10字から）'); ta.focus(); return; }
      const w = rec(), fresh = !w || w.t !== v; if (!box.hidden && !fresh) { go(); return; }   // 見本を見たあと書き直していなければ、次へ
      if (box.hidden || !fresh) { keep(v); m.textContent = t('残しました。'); show(); return; }
      const pr = (w && w.r) || []; keep(v); rec().r = pr; A.save(); go();   // 見本を見て書き直した：自分で確かめた印は残して、次へ
    };
    box.querySelectorAll('[data-n]').forEach(x => x.onclick = () => { const w = rec(); if (!w) return; w.r = w.r || []; w.r[+x.dataset.n] = +x.dataset.v; A.save(); paint(); });
    if (old) show();
  }

  /* ---------- 使ってみる：お手本 → 3問 → 3行で書く → ひと休み ---------- */
  function use(A, u, next) {
    const { t, esc, S } = A, ja = !!A.jaU(u.id), us = pickL(F(u), 'us', ja); if (!us) return;
    const N = us.pr.length + 2; let i = 0, tm = 0;
    const [sj, no] = (() => { for (const l of A.p.levels || []) for (const s of l.subjects || []) { const k = (s.units || []).findIndex(x => x.id === u.id); if (k >= 0) return [s, k + 1]; } return [null, 0]; })();
    const nx = (sj && sj.units.slice(no).find(x => !A.passed(A.p.id, x))) || next || null;   // 同じ科目の次の講を先に
    const wk = window.TW_WK ? window.TW_WK.after(A, u) : null;   // 同じ週の次の章（js/week.js）
    const t0 = Date.now();
    A.focus(true);
    const shell = (label, body, btn) => {
      clearInterval(tm);
      A.app.innerHTML = `<section class="play reading chuse">
        <div class="bar"><button class="quit" id="chQ" aria-label="${t('やめる')}">✕</button><span class="rwh">${t('使ってみる')}${no ? ` · ${t('第{0}講', no)}` : ''}</span><span class="chn">${Math.min(i + 1, N)} / ${N}</span></div>
        <div class="chbar" aria-hidden="true"><i style="width:${Math.round(Math.min(i + 1, N) / N * 100)}%"></i></div>
        <h1 class="rt">${label}</h1><article class="psg-text chp"${ja ? ' lang="ja"' : ''}>${body}</article>
        <div class="cta"><button type="button" class="go big" id="chN"${btn && btn.off ? ' disabled' : ''}>${(btn && btn.x) || t('つぎへ')}</button></div></section>`;
      document.getElementById('chQ').onclick = () => { clearInterval(tm); A.home(); };
      document.getElementById('chN').onclick = () => { i++; step(); };
      window.scrollTo(0, 0);
    };
    const step = () => i === 0 ? example() : i <= us.pr.length ? problem() : i === us.pr.length + 1 ? write() : rest();
    function example() {
      const [q, st, a] = us.ex; let n = 0;
      shell(t('お手本を見る'), `<p class="chq0">${esc(q)}</p><ol class="chst">${st.map(x => `<li hidden>${esc(x)}</li>`).join('')}</ol><p class="chans" hidden><b>${t('答え')}</b>${esc(a)}</p>`, { x: t('1つ目の手順を見る') });
      const b = document.getElementById('chN'), li = [...A.app.querySelectorAll('.chst li')], an = A.app.querySelector('.chans');
      b.onclick = () => {
        if (n < li.length) { li[n].hidden = false; n++; b.textContent = n < li.length ? t('次の手順を見る') : t('答えを見る'); }
        else if (an.hidden) { an.hidden = false; b.textContent = t('自分で解いてみる'); }
        else { i++; step(); }
      };
    }
    function problem() {
      shell(t('自分で解く'), qHtml(A, us.pr[i - 1], `${i}/${us.pr.length}`), { off: true });
      bindQ(A, A.app.querySelector('.chq'), () => { const b = document.getElementById('chN'); b.disabled = false; b.focus({ preventScroll: true }); });
    }
    const write = () => writeStep(A, shell, us.w, key(A, u), { head: t('3行で書く'), skip: t('書かずに終える'), done: t('できた。ひと休みへ'), go: () => { i++; step(); } });
    function rest() {
      S.hw = S.hw || {}; S.hw[key(A, u)] = A.today(); if (window.TW_WK) window.TW_WK.first(A, u, (Date.now() - t0) / 1000); A.save();
      shell(t('ひと休み'), `<p class="chrest">${t('画面から目をはなして、遠くを見よう。何も覚えなくていい時間です。')}</p><p class="chclock" id="chC" role="timer">2:00</p><p class="small chrest">${t('とばしても、だいじょうぶ。')}</p>`, { x: wk ? '▶ ' + esc(wk.label) : nx ? '▶ ' + t('次の講へ') : t('マイ学習へ') });
      const bar = A.app.querySelector('.chn'); if (bar) bar.textContent = '✓';
      const end = Date.now() + 120000;
      tm = setInterval(() => { const c = document.getElementById('chC'); if (!c) { clearInterval(tm); return; }
        const s = Math.max(0, Math.round((end - Date.now()) / 1000)); c.textContent = s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : t('おつかれさま'); if (!s) clearInterval(tm); }, 500);
      document.getElementById('chN').onclick = () => { clearInterval(tm); if (wk) wk.go(); else if (nx) A.startUnit(nx.id); else A.home(); };
    }
    step();
  }
  window.TW_CH = { box, res, use, min, parts, talk, qHtml, bindQ, writeStep };
})();
