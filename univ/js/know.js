/* ライブラリ：知識を蓄える場所（2026-12-13 ひびき「とわな大学を生涯学習基盤に」計画 16 全科目横断検索・17 知識マップ・18 知識図鑑・19 前提知識・20 学習ノート）。
   app.js の knowPage（#know）が画面の枠を作り、ここが中身を作る（計画 02：新しい機能は別のファイル。app.js には twApi() の窓口だけ）。
   記録：S.note[学科|講] = { t: メモ, q: 疑問, e: 自分の言葉の説明, d }・S.kn[語] = { m: 個人メモ, d }。クラウドと合わせる（LANG_STATE.merge、新しいほう）。
   講の本文・語・科目のデータは読むだけ（変えない）。学問ツリー・科目分類も変えない。知識マップは「学んだ講の語が、どの分野にまたがっているか」から自動で作る。 */
(() => {
  const N = s => String(s == null ? '' : s).normalize('NFKC').toLowerCase();
  const pre = sj => String(sj.code || '').split(' ')[0], num = sj => +(String(sj.code || '').split(' ')[1] || 0) || 0;
  const uniq = A => { const seen = new Set(), out = []; A.sjInfo(A.p).forEach(({ sj }) => { if (!seen.has(sj.id)) { seen.add(sj.id); out.push(sj); } }); return out; };
  const done = (A, u) => (A.S.units[A.p.id + '|' + u.id] || 0) >= 2, tried = (A, u) => !!A.S.units[A.p.id + '|' + u.id];
  // 講の語：本文の語の説明（gloss）と、講の形の「大事な語」（LA_FMT[講].k / kj）。[語, 日本語, 大事さ, 定義]
  const terms = u => { const F = (window.LA_FMT || {})[u.id] || {}, g = (u.gloss || []).slice(); (F.k || []).forEach((w, i) => { if (w && !g.some(x => N(x[0]) === N(w))) g.push([w, (F.kj || [])[i] || '', 3, '']); }); return g; };
  const noteOf = (A, u) => (A.S.note || {})[A.p.id + '|' + u.id];
  const snip = (s, q) => { const t = String(s), i = N(t).indexOf(q); if (i < 0) return ''; const a = Math.max(0, i - 40); return (a ? '…' : '') + t.slice(a, i + q.length + 60) + '…'; };

  // 16 横断検索：科目名・講の名前・語（専門用語）・本文（英語と日本語）・自分のノート。人物・理論は本文の中から見つかる
  function search(A, q0) {
    const q = N(q0).trim(); if (q.length < 2) return [];
    const out = [], J = window.LA_JA || {};
    uniq(A).forEach(sj => {
      if (N([sj.code, A.nm(sj), sj.title, sj.titleT, sj.desc, sj.descT].join(' ')).includes(q)) out.push({ s: 100, sj, where: '科目' });
      (sj.units || []).forEach((u, i) => {
        const n = noteOf(A, u), ja = J[u.id] || {};
        const f = [['講', 60, [u.title, u.titleT].join(' ')], ['語', 40, terms(u).map(g => g[0] + ' ' + g[1] + ' ' + (g[3] || '')).join(' / ')], ['ノート', 30, n ? [n.t, n.q, n.e].join(' ') : ''], ['本文', 10, u.text || ''], ['本文', 10, [ja.x, ja.h].join(' ')]];
        const hit = f.find(x => x[2] && N(x[2]).includes(q)); if (hit) out.push({ s: hit[1] + (done(A, u) ? 5 : 0), sj, u, i, where: hit[0], sn: snip(hit[2], q) });
      });
    });
    return out.sort((a, b) => b.s - a.s).slice(0, 60);
  }
  // 18 知識図鑑の材料：講の語（名前・日本語・定義・大事さ）を語ごとにまとめる。all=false なら学んだ（合格した）講だけ
  function concepts(A, all) {
    const M = {};
    uniq(A).forEach(sj => (sj.units || []).forEach((u, i) => { if (!all && !done(A, u)) return; terms(u).forEach(([w, ja, star, def]) => {
      const k = N(w); const c = M[k] = M[k] || { w, ja, def, star: 0, at: [] }; c.star = Math.max(c.star, star || 0); if (!c.def && def) c.def = def; if (!c.ja && ja) c.ja = ja;
      if (!c.at.some(x => x.u === u)) c.at.push({ sj, u, i });
    }); }));
    return Object.values(M);
  }
  const lecLink = (A, x) => `<a href="#" data-crs="${A.esc(x.sj.id)}">${A.esc(x.sj.code || '')} ${A.t('第{0}講', x.i + 1)}</a>`;

  function html(A, tab, q) {
    const { t, esc, S } = A, tabs = [['find', '🔎 ' + t('検索')], ['dict', '📗 ' + t('知識図鑑')], ['map', '🕸 ' + t('つながり')], ['note', '📝 ' + t('ノート')]];
    let body = '';
    if (tab === 'find') {
      const r = search(A, q || '');
      body = `<p class="mvrow"><input id="kwQ" type="search" value="${esc(q || '')}" placeholder="${t('ことば・人物・理論・科目（2文字から）')}" style="flex:1;min-width:12em" autofocus></p>
        <p class="small">${q && N(q).trim().length >= 2 ? t('{0} 件', r.length) + (r.length >= 60 ? '（' + t('上位60件') + '）' : '') : t('全科目の科目名・講・語・本文・自分のノートからさがします。')}</p>
        <ul class="kwres" style="list-style:none;padding:0">${r.map((x, j) => `<li class="kwr"><p><b>${esc(x.sj.code || '')}</b> ${esc(A.nm(x.sj))}${x.u ? ` · ${t('第{0}講', x.i + 1)} ${esc(A.nm(x.u))}` : ''} <span class="small">［${t(x.where)}］${x.u && done(A, x.u) ? ' ✓' : ''}</span></p>${x.sn ? `<p class="small">${esc(x.sn)}</p>` : ''}
          <p class="small">${x.u ? `<button class="link" data-read="${j}">${t('本文を読む')}</button> · ` : ''}<a href="#" data-crs="${esc(x.sj.id)}">${t('科目のページへ')}</a></p><div class="kwread" id="kwr${j}" hidden></div></li>`).join('')}</ul>`;
      html.last = r;
    } else if (tab === 'dict') {
      const cs = concepts(A, false).sort((a, b) => b.star - a.star || N(a.w).localeCompare(N(b.w))), K = S.kn || {};
      body = `<p class="small">${t('合格した講の大事な語（講の「大事な語」と語の説明）が、自動でここにたまります（{0} 語）。名前・定義・関連する科目と語・出典の講・理解度・自分のメモ。', cs.length)}</p>
        <p class="mvrow"><input id="kdQ" type="search" placeholder="${t('しぼりこむ')}" style="flex:1"></p>
        <ul class="kdict" style="list-style:none;padding:0">${cs.map(c => { const lv = c.at.map(x => A.knowU(A.p.id, x.u.id).r).filter(v => v != null), r = lv.length ? lv.reduce((a, b) => a + b, 0) / lv.length : null, rel = [...new Set(c.at.flatMap(x => terms(x.u).map(g => g[0])).filter(w => N(w) !== N(c.w)))].slice(0, 5);
          return `<li class="kd" data-k="${esc(N(c.w + ' ' + c.ja + ' ' + c.def))}"><p><b>${esc(c.w)}</b> ${c.ja ? '· ' + esc(c.ja) : ''} ${'★'.repeat(Math.min(3, c.star))}</p>${c.def ? `<p class="small">${esc(c.def)}</p>` : ''}
            <p class="small">${t('出典')}：${c.at.map(x => lecLink(A, x)).join('、')}${r != null ? ' · ' + t('覚えている度合い') + ' ' + Math.round(r * 100) + '%' : ''}</p>${rel.length ? `<p class="small">${t('関連する語')}：${rel.map(esc).join('、')}</p>` : ''}
            <p class="small"><input class="kmemo" data-w="${esc(c.w)}" value="${esc((K[c.w] || {}).m || '')}" placeholder="${t('自分のメモ')}" maxlength="300" style="width:100%"></p></li>`; }).join('')}</ul>`;
    } else if (tab === 'map') {
      const all = q === 'all', cs = concepts(A, all).map(c => Object.assign(c, { f: [...new Set(c.at.map(x => pre(x.sj)))] })).filter(c => c.f.length >= 2).sort((a, b) => b.f.length - a.f.length || b.star - a.star);
      body = `<p class="small">${t('ひとつの考え方が、いくつの分野にまたがっているか。学問ツリー（科目の分類）とは別に、あなたが学んだ講の語から作ります。')}</p>
        <p class="chipsrow"><button class="fchip${all ? '' : ' on'}" data-map="">${t('学んだ講だけ')}</button><button class="fchip${all ? ' on' : ''}" data-map="all">${t('まだの科目も含める')}</button></p>
        ${cs.length ? `<ul style="list-style:none;padding:0">${cs.slice(0, 80).map(c => `<li class="kmap"><p><b>${esc(c.w)}</b> ${c.ja ? '· ' + esc(c.ja) : ''} <span class="small">${t('{0} 分野', c.f.length)}</span></p><p class="small">${c.f.map(f => `<span class="fchip on">${esc(f)}</span> ${c.at.filter(x => pre(x.sj) === f).map(x => lecLink(A, x)).join('、')}`).join(' ')}</p></li>`).join('')}</ul>` : `<p class="small">${all ? t('分野をまたぐ語は見つかりませんでした。') : t('まだ、2つ以上の分野にまたがる語はありません。ほかの分野の科目を学ぶと、ここにつながりが出ます。')}</p>`}`;
    } else {
      const ns = Object.entries(S.note || {}).filter(([k]) => k.startsWith(A.p.id + '|')), byU = {};
      uniq(A).forEach(sj => (sj.units || []).forEach((u, i) => { byU[u.id] = byU[u.id] || { sj, u, i }; }));
      body = `<p class="small">${t('講を読む画面の「📝 ノート」に書いたメモ・疑問・自分の言葉の説明（{0} 講）。', ns.length)}</p>
        <p class="mvrow"><input id="knQ" type="search" placeholder="${t('ノートをさがす')}" style="flex:1"><button class="back" id="knMd">⬇ ${t('Markdown で書き出す')}</button></p>
        <ul style="list-style:none;padding:0">${ns.sort((a, b) => (b[1].d || '').localeCompare(a[1].d || '')).map(([k, n]) => { const x = byU[k.split('|')[1]]; return `<li class="kn" data-k="${esc(N([n.t, n.q, n.e].join(' ')))}"><p><b>${x ? esc(x.sj.code || '') + ' ' + t('第{0}講', x.i + 1) + ' ' + esc(A.nm(x.u)) : esc(k)}</b> <span class="small">${esc((n.d || '').slice(5))}</span></p>${n.t ? `<p class="small">📝 ${esc(n.t)}</p>` : ''}${n.q ? `<p class="small">❓ ${esc(n.q)}</p>` : ''}${n.e ? `<p class="small">💬 ${esc(n.e)}</p>` : ''}${x ? `<p class="small">${t('関連する語')}：${terms(x.u).map(g => esc(g[0])).join('、') || '—'} · <button class="link" data-nread="${esc(x.u.id)}">${t('本文と編集')}</button></p><div class="kwread" id="kn_${esc(x.u.id)}" hidden></div>` : ''}</li>`; }).join('')}</ul>`;
    }
    return `<p class="chipsrow" role="tablist">${tabs.map(([k, l]) => `<button class="fchip${k === tab ? ' on' : ''}" role="tab" aria-selected="${k === tab}" data-ktab="${k}">${l}</button>`).join('')}</p>${body}`;
  }

  // 本文を読む（講を始めない：始めると最初の1回の点になるので、ここでは読むだけ）＋ノート
  function readInto(A, el, u) {
    if (!el.hidden) { el.hidden = true; return; }
    let body = ''; try { body = A.passage(u); } catch (e) { const ja = (window.LA_JA || {})[u.id]; body = `<p>${A.esc((A.S.clang === 'ja' && ja && ja.x) || u.text || '')}</p>`; }
    el.innerHTML = `<article class="psg-text">${body}</article>`; el.hidden = false; noteBox(A, u, null, el);
  }

  function bind(A, again, tab, q) {
    const $ = id => document.getElementById(id);
    document.querySelectorAll('[data-ktab]').forEach(b => { b.onclick = () => again(b.dataset.ktab, ''); });
    document.querySelectorAll('[data-map]').forEach(b => { b.onclick = () => again('map', b.dataset.map); });
    document.querySelectorAll('[data-crs]').forEach(a => { a.onclick = e => { e.preventDefault(); A.courseScreen(a.dataset.crs); }; });
    if ($('kwQ')) { let tm = 0; $('kwQ').oninput = () => { clearTimeout(tm); tm = setTimeout(() => { const v = $('kwQ').value; again('find', v); const e = $('kwQ'); if (e) { e.focus(); e.setSelectionRange(v.length, v.length); } }, 250); }; }
    document.querySelectorAll('[data-read]').forEach(b => { b.onclick = () => { const x = html.last[+b.dataset.read]; readInto(A, $('kwr' + b.dataset.read), x.u); }; });
    document.querySelectorAll('[data-nread]').forEach(b => { b.onclick = () => { const u = uniq(A).flatMap(sj => sj.units || []).find(u => u.id === b.dataset.nread); if (u) readInto(A, $('kn_' + u.id), u); }; });
    const filt = (inp, sel) => { if ($(inp)) $(inp).oninput = () => { const v = N($(inp).value).trim(); document.querySelectorAll(sel).forEach(li => { li.hidden = !!v && !li.dataset.k.includes(v); }); }; };
    filt('kdQ', '.kd'); filt('knQ', '.kn');
    document.querySelectorAll('.kmemo').forEach(i => { i.onchange = () => { A.S.kn = A.S.kn || {}; const v = i.value.trim().slice(0, 300); if (v) A.S.kn[i.dataset.w] = { m: v, d: A.today() }; else delete A.S.kn[i.dataset.w]; A.save(); }; });
    if ($('knMd')) $('knMd').onclick = () => A.download('towana-notes-' + A.today() + '.md', notesMd(A), 'text/markdown');
  }
  // ノートを Markdown に（計画 20・32）
  function notesMd(A) {
    const byU = {}; uniq(A).forEach(sj => (sj.units || []).forEach((u, i) => { byU[u.id] = byU[u.id] || { sj, u, i }; }));
    const ns = Object.entries(A.S.note || {}).filter(([k]) => k.startsWith(A.p.id + '|'));
    return `# とわな大学 学習ノート（${A.today()}）\n\n` + ns.map(([k, n]) => { const x = byU[k.split('|')[1]]; return `## ${x ? (x.sj.code || '') + ' ' + A.nm(x.sj) + ' · 第' + (x.i + 1) + '講 ' + A.nm(x.u) : k}\n\n` + (n.t ? `- メモ：${n.t}\n` : '') + (n.q ? `- 疑問：${n.q}\n` : '') + (n.e ? `- 自分の言葉で：${n.e}\n` : '') + (x && terms(x.u).length ? `- 関連する語：${terms(x.u).map(g => g[0]).join('、')}\n` : '') + `- 日付：${n.d || ''}\n`; }).join('\n');
  }

  // 20 学習ノート：講を読む画面（と、ライブラリの「本文を読む」）の下に。書くとすぐ保存（1つ2000字まで）
  function noteBox(A, u, before, into) {
    const k = A.p.id + '|' + u.id, n = (A.S.note || {})[k] || {}, box = document.createElement('details'); box.className = 'rules knote'; if (n.t || n.q || n.e) box.open = true;
    const ta = (f, ph) => `<label class="fld" style="display:block"><span>${A.t(ph)}</span><textarea data-f="${f}" rows="2" maxlength="2000" style="width:100%">${A.esc(n[f] || '')}</textarea></label>`;
    box.innerHTML = `<summary>📝 ${A.t('ノート（メモ・疑問・自分の言葉で説明）')}</summary>${ta('t', 'メモ')}${ta('q', '疑問')}${ta('e', '自分の言葉で説明すると')}<p class="small" aria-live="polite"></p>`;
    if (before && before.parentNode) before.parentNode.insertBefore(box, before); else if (into) into.appendChild(box); else return;
    let tm = 0; box.querySelectorAll('textarea').forEach(x => { x.oninput = () => { clearTimeout(tm); tm = setTimeout(() => {
      const o = {}; box.querySelectorAll('textarea').forEach(y => { const v = y.value.trim(); if (v) o[y.dataset.f] = v.slice(0, 2000); });
      A.S.note = A.S.note || {}; if (Object.keys(o).length) A.S.note[k] = Object.assign(o, { d: A.today() }); else delete A.S.note[k];
      A.save(); box.querySelector('p.small').textContent = A.t('保存しました');
    }, 600); }; });
  }

  // 19 前提知識：科目のページに。①同じ分野の下の番号の科目でまだ修了していないもの ②この科目の語を、下の番号の科目のどの講で先に学ぶか（まだ合格していない講だけ）
  function preBox(A, sj, sec) {
    if (!sec || !sj || !num(sj) || num(sj) < 200) return;
    const all = uniq(A), lower = all.filter(x => x.id !== sj.id && num(x) && num(x) < Math.floor(num(sj) / 100) * 100);
    const sameF = lower.filter(x => pre(x) === pre(sj) && !A.subjectDone(A.p, x)).sort((a, b) => num(a) - num(b)).slice(0, 4);
    const idx = {}; lower.forEach(x => (x.units || []).forEach((u, i) => terms(u).forEach(g => { const k = N(g[0]); if (!idx[k] || num(x) < num(idx[k].sj)) idx[k] = { sj: x, u, i }; })));
    const need = []; (sj.units || []).forEach(u => terms(u).forEach(g => { const h = idx[N(g[0])]; if (h && !done(A, h.u) && !need.some(z => z.w === g[0])) need.push({ w: g[0], h }); }));
    if (!sameF.length && !need.length) return;
    const box = document.createElement('div'); box.className = 'inote soft kpre';
    box.innerHTML = `<p class="small"><b>🧩 ${A.t('前提知識')}</b> · ${A.t('先に学んでおくと楽になるもの（受けるのに必須ではありません）')}</p>
      ${sameF.length ? `<p class="small">${A.t('同じ分野の基礎')}：${sameF.map(x => `<a href="#" data-crs="${A.esc(x.id)}">${A.esc(x.code || '')} ${A.esc(A.nm(x))}</a>`).join('、')}</p>` : ''}
      ${need.length ? `<p class="small">${A.t('この科目の語を先に学ぶ講')}：${need.slice(0, 8).map(z => `${A.esc(z.w)} → ${lecLink(A, z.h)}`).join('、')}</p>` : ''}`;
    sec.appendChild(box);
    box.querySelectorAll('[data-crs]').forEach(a => { a.onclick = e => { e.preventDefault(); A.courseScreen(a.dataset.crs); }; });
  }

  window.TW_KNOW = { html, bind, noteBox, preBox, search, concepts, notesMd };
})();
