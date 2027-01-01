/* 使いやすさ（2026-12-13 ひびき「とわな大学を生涯学習基盤に」計画 22 アクセシビリティ・23 読書モード）。
   表示の設定はこの端末だけ（localStorage towana-ui。学習の記録ではないので、クラウドにも送らず書き出しにも入れない）：
   fs＝文字の大きさ（%、本文の #app を zoom で拡大。style.css は px なので、ブラウザの拡大と同じ考え方）、th＝画面（auto 端末に合わせる・light・dark）、rd＝読書モードの背景（paper・sepia・dark）。
   画面の明暗は style.css の (prefers-color-scheme) のルールの条件を書きかえて切りかえる（ルールを写さないので、style.css が増えても追いつく）。 */
(() => {
  const KEY = 'towana-ui', get = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const put = o => { try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) { /* なし */ } };
  let U = get();
  const orig = new WeakMap();
  function theme(th) {
    for (const ss of document.styleSheets) {
      let rules; try { rules = ss.cssRules; } catch (e) { continue; }
      for (const r of rules) {
        if (!r.media) continue; if (!orig.has(r)) orig.set(r, r.media.mediaText); const m0 = orig.get(r);
        const dark = /prefers-color-scheme:\s*dark/.test(m0), light = /prefers-color-scheme:\s*light/.test(m0); if (!dark && !light) continue;
        const rest = m0.replace(/(and\s*)?\(prefers-color-scheme:\s*(dark|light)\)(\s*and)?/, '').trim() || 'all';
        const want = !th || th === 'auto' ? m0 : (th === 'dark') === dark ? rest : 'not all';
        if (r.media.mediaText !== want) r.media.mediaText = want;
      }
    }
    document.documentElement.dataset.th = th || 'auto';
  }
  function apply() {
    const a = document.getElementById('app'); if (a) { const z = U.fs && U.fs !== 100 ? U.fs / 100 : ''; a.style.zoom = z; a.style.setProperty('--z', z || 1); }   // --z：画面の高さ（dvh）も zoom で大きくなるので、style.css で割りもどす
    theme(U.th); document.documentElement.dataset.yo = U.yo || 'on';   // 用語のふりがな（js/yomi.js）
  }
  // 読書モードの見た目（このファイルが入れる。style.css にはさわらない）
  const css = `body.rdmode header.top, body.rdmode nav.tabs, body.rdmode .whereb, body.rdmode .where, body.rdmode .goaltag, body.rdmode .gtag { display: none !important; }
    body.rdmode .reading { max-width: 40em; margin: 0 auto; } body.rdmode .reading .psg-text { font-size: 1.12em; line-height: 2; letter-spacing: .01em; }
    body.rdmode[data-rd=sepia] { background: #f4ecd8; color: #3b2f1e; } body.rdmode[data-rd=sepia] .reading, body.rdmode[data-rd=sepia] .psg-text { background: transparent; color: #3b2f1e; }
    body.rdmode[data-rd=dark] { background: #12151b; color: #dcd7cc; } body.rdmode[data-rd=dark] .reading, body.rdmode[data-rd=dark] .psg-text { background: transparent; color: #dcd7cc; }
    #rdbar { position: fixed; left: 0; top: 0; height: 3px; background: #4a7bd0; z-index: 50; width: 0; transition: width .1s; }
    .rdtools { display: flex; gap: 6px; flex-wrap: wrap; align-items: center; margin: 6px 0; } .rdtools button { min-height: 36px; }
    /* 計画 21：小さいボタンの押せる広さだけを広げる（見た目の高さは変えない。マイ学習の6科目が1画面に入る形はそのまま） */
    @media (pointer: coarse) { .shead, .linkb.trc, .stmjb { padding-top: 6px; padding-bottom: 6px; margin-top: -6px; margin-bottom: -6px; } }
    .know input[type=search], .dash input[type=number], .uxset button { min-height: 40px; }
    .rdtools:not(:has(.rdthemes:not([hidden]))) { display: none; }
    body.rdmode[data-rd=sepia] .play > .bar { background: #f4ecd8; } body.rdmode[data-rd=dark] .play > .bar { background: #12151b; }`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  const bar = () => { const b = document.getElementById('rdbar'); if (!b) return; const h = document.documentElement.scrollHeight - innerHeight; b.style.width = (h > 0 ? Math.min(100, scrollY / h * 100) : 100) + '%'; };
  function rdOff() { document.body.classList.remove('rdmode'); delete document.body.dataset.rd; const b = document.getElementById('rdbar'); if (b) b.remove(); removeEventListener('scroll', bar); }
  function rdOn() { document.body.classList.add('rdmode'); document.body.dataset.rd = U.rd || 'paper'; if (!document.getElementById('rdbar')) { const b = document.createElement('div'); b.id = 'rdbar'; b.setAttribute('aria-hidden', 'true'); document.body.appendChild(b); } addEventListener('scroll', bar, { passive: true }); bar(); }
  // 講を読む画面に「Aa」＝読書モード（app.js の読む画面のあとで呼ぶ）。問題へ進む・画面を変えると自動で戻る
  function readBtn(t, sec) {
    if (!sec || sec.querySelector('.rdtools')) return;
    const box = document.createElement('div'); box.className = 'rdtools';
    const rd = U.rd || 'paper', btn = (k, l) => `<button class="fchip${rd === k ? ' on' : ''}" data-rd="${k}">${t(l)}</button>`;
    box.innerHTML = `<span class="rdthemes" hidden>${btn('paper', '白')}${btn('sepia', 'セピア')}${btn('dark', '暗い')}<button class="fchip" data-rdfs="-10">A−</button><button class="fchip" data-rdfs="10">A＋</button></span>`;
    // 「Aa」は上の細い行の右に、選ぶもの（背景・文字の大きさ）はその下に（2026-12-23。前は本文の前に1行あった）
    const tog = document.createElement('button'); tog.className = 'rdaa'; tog.id = 'rdTog'; tog.textContent = 'Aa'; tog.setAttribute('aria-pressed', 'false'); tog.setAttribute('aria-label', t('読書モードと文字の大きさ')); tog.title = t('読書モードと文字の大きさ');
    const top = sec.querySelector('.bar'); if (!top) return; top.appendChild(tog); top.after(box);
    const th = box.querySelector('.rdthemes');
    tog.onclick = () => { const on = !document.body.classList.contains('rdmode'); if (on) rdOn(); else rdOff(); tog.setAttribute('aria-pressed', String(on)); tog.classList.toggle('on', on); th.hidden = !on; };
    box.querySelectorAll('[data-rd]').forEach(b => { b.onclick = () => { U.rd = b.dataset.rd; put(U); document.body.dataset.rd = U.rd; box.querySelectorAll('[data-rd]').forEach(x => x.classList.toggle('on', x === b)); }; });
    box.querySelectorAll('[data-rdfs]').forEach(b => { b.onclick = () => { U.fs = Math.max(80, Math.min(160, (U.fs || 100) + +b.dataset.rdfs)); put(U); apply(); }; });
    // 読む画面がなくなったら（問題へ・やめる）読書モードを外す
    const mo = new MutationObserver(() => { if (!document.body.contains(sec)) { rdOff(); mo.disconnect(); } }); mo.observe(document.getElementById('app') || document.body, { childList: true });
  }
  // マイページ → 設定 に置く「表示」（文字の大きさ・画面の明るさ）
  const DEF = { fs: 100, th: 'auto', yo: 'on' };
  function setHtml(t) {
    const c = (k, v, l) => `<button class="fchip${(U[k] || DEF[k]) == v ? ' on' : ''}" data-ux="${k}" data-v="${v}" aria-pressed="${(U[k] || DEF[k]) == v}">${t(l)}</button>`;
    return `<div class="uxset"><p><b>${t('表示')}</b></p>
      <p class="small">${t('文字の大きさ')}</p><div class="chipsrow">${c('fs', 100, '標準')}${c('fs', 115, '大きめ')}${c('fs', 130, 'とても大きい')}</div>
      <p class="small">${t('画面の明るさ')}</p><div class="chipsrow">${c('th', 'auto', '端末に合わせる')}${c('th', 'light', '明るい')}${c('th', 'dark', '暗い')}</div>
      ${document.documentElement.lang === 'en' ? '' : `<p class="small">${t('用語のふりがな（いまは心理学概論Ⅰ・Ⅱ）')}</p><div class="chipsrow">${c('yo', 'on', '出す')}${c('yo', 'off', '出さない')}</div>`}
      <p class="small">${t('この端末だけの設定です。講を読む画面の「Aa」（読書モード）で、背景（白・セピア・暗い）と行間も変えられます。')}</p></div>`;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-ux]'); if (!b) return;
    U[b.dataset.ux] = b.dataset.ux === 'fs' ? +b.dataset.v : b.dataset.v; put(U); apply();
    b.parentNode.querySelectorAll('[data-ux]').forEach(x => { const on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', String(on)); });
  });
  // 本文（#app）は app.js が描きなおすたびに入れかわらないので、最初と、スタイルが入ったあとに当てる
  apply(); addEventListener('load', apply);
  window.TW_UX = { apply, readBtn, setHtml, rdOff, get: () => U };
})();
