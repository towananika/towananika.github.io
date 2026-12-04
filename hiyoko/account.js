/* HIYOKO：右上の「ログイン」（とわなにかの統合ログイン /triathlon/login/auth.js）。
   ログインは「だれか」を知るためだけ。社内資料を見られるかはサーバーが決める（internal/doc.js）。 */
(function () {
  'use strict';
  var brand = document.querySelector('.sitenav .brand');
  var base = brand ? brand.getAttribute('href') : './';
  if (base === './') base = '';
  var bar = document.querySelector('.hy-set');
  if (!bar) { bar = document.createElement('div'); bar.className = 'hy-set'; var m = document.querySelector('main') || document.body; m.insertBefore(bar, m.firstChild); }
  var box = document.createElement('div'); box.className = 'hy-acct';
  bar.insertBefore(box, bar.firstChild);
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function link(href, text) { var a = el('a', 'hy-acct-a', text); a.href = base + href; return a; }
  // 2026-12-04 user: 言語設定はプロフィールボタンの中。ログインしていなくても、このボタンから言語を変えられる
  var PERSON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
  function langs(p) {
    // 2026-12-04 user: プロフのリストはシンプルに。「🌐 言語設定」1行だけ出し、押すと言語の選択が開く
    var H = window.HyLang; if (!H) return;
    var wrap = el('div', 'hy-acct-lang'), row = el('button', 'hy-acct-row'), list = el('div', 'lang-sw hy-acct-ls');
    row.type = 'button'; row.setAttribute('aria-expanded', 'false');
    row.appendChild(el('span', '', '🌐 言語設定')); var now = el('span', 'hy-acct-now', H.label[H.cur()] + ' ›'); row.appendChild(now);
    list.hidden = true; list.setAttribute('role', 'group'); list.setAttribute('aria-label', 'Language');
    row.addEventListener('click', function () { var o = list.hidden; list.hidden = !o; row.setAttribute('aria-expanded', o ? 'true' : 'false'); now.textContent = H.label[H.cur()] + (o ? ' ⌄' : ' ›'); });
    H.list.forEach(function (l) {
      var b = el('button'); b.type = 'button'; b.setAttribute('data-l', l); b.setAttribute('lang', l); b.setAttribute('aria-checked', H.cur() === l ? 'true' : 'false'); b.setAttribute('role', 'menuitemradio');
      b.innerHTML = '<span>' + H.label[l] + '<small>' + H.sub[l] + '</small></span>';
      b.addEventListener('click', function () { H.set(l); list.hidden = true; row.setAttribute('aria-expanded', 'false'); now.textContent = H.label[l] + ' ›'; });
      list.appendChild(b);
    });
    wrap.appendChild(row); wrap.appendChild(list); p.appendChild(wrap);
  }
  var last;
  function show(u) {
    last = u; box.replaceChildren();
    var dt = el('details', 'hy-acct-d'), su = el('summary'), p = el('div', 'hy-set-p');
    su.setAttribute('aria-label', u ? 'プロフィールと設定' : 'ログインと言語');
    if (u) { su.appendChild(el('span', 'hy-acct-ic', (u.name || u.email || '?').trim().charAt(0).toUpperCase())); su.appendChild(el('span', 'hy-acct-n', u.name || u.email || '')); }
    else { var ic = el('span', 'hy-acct-ic hy-acct-guest'); ic.innerHTML = PERSON; su.appendChild(ic); su.style.padding = '3px'; }
    dt.appendChild(su);
    if (!u) {
      langs(p);
      if (u === null) {
        var b = el('button', 'hy-acct-btn ghost', 'ログイン'); b.type = 'button';
        b.addEventListener('click', function () {
          if (!window.triLogin) return;
          b.disabled = true;
          window.triLogin('google').catch(function () {}).then(function () { b.disabled = false; });
        });
        p.appendChild(b);
      }
      dt.appendChild(p); box.appendChild(dt); return;
    }
    p.appendChild(el('div', 'hy-acct-e', u.email || ''));
    // 2026-12-01: 入口は「管理画面」1つ（中のメニューで全部たどれる）。関係者以上に出す
    var mem = el('div', 'mem-only');
    mem.appendChild(el('div', 'hy-set-h', 'チーム（関係者のみ）'));
    mem.appendChild(link('mgt/home/', '🏠 管理画面（きょうの仕事）'));
    var adm = el('div', 'adm-only');
    adm.appendChild(link('mgt/comments/', '💬 コメント管理'));
    mem.appendChild(adm);
    p.appendChild(mem);
    langs(p);
    var out = el('button', 'hy-acct-btn ghost', 'ログアウト'); out.type = 'button';
    out.addEventListener('click', function () { window.triLogout && window.triLogout(); });
    p.appendChild(out); dt.appendChild(p); box.appendChild(dt);
  }
  // メニューの外を押す・Esc で閉じる。片方を開いたら、もう片方（設定）は閉じる（1回だけ登録）
  function menus() { return [].slice.call(document.querySelectorAll('.hy-set details')); }
  document.addEventListener('click', function (e) { menus().forEach(function (d) { if (d.open && !d.contains(e.target)) d.open = false; }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') menus().forEach(function (d) { d.open = false; }); });
  document.addEventListener('toggle', function (e) { var t = e.target; if (t.open && t.closest && t.closest('.hy-set')) menus().forEach(function (d) { if (d !== t) d.open = false; }); }, true);
  // 権限はサーバー（hibiki-sync の /hiyoko/me）が決める。順位：一般 0 ＜ AI 1 ＜ 関係者 2 ＜ 管理者 3 ＜ オーナー 4（2026-11-30）
  // 上の権限は下を全部含むので、順位で <html> に is-member（2以上）・is-admin（3以上）・is-owner（4）を付ける。
  // 入口：社内資料 .mem-only、管理 .adm-only、Towananika の道しるべ .own-only。
  // 一般の人には入口そのものを出さない（中身はもともとサーバーが本人を確かめてから返す）。
  var API = 'https://hibiki-sync.jaykim-can.workers.dev/hiyoko/', KEY = 'hyRank', asked = null;
  function setRank(n) {
    var c = document.documentElement.classList;
    c.toggle('is-member', n >= 2); c.toggle('is-admin', n >= 3); c.toggle('is-owner', n >= 4);
  }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); if (v === null) sessionStorage.removeItem(k); else sessionStorage.setItem(k, v); } catch (e) { return null; } }
  // 覚えておく形：「メール|順位」（タブを閉じるまで）
  function cached(email) { var v = ss(KEY), i = v ? v.lastIndexOf('|') : -1; return i > 0 && v.slice(0, i) === email ? +v.slice(i + 1) : -1; }
  function member(u) {
    if (u === undefined) return;
    if (!u) { setRank(0); ss(KEY, null); asked = null; return; }
    var c = cached(u.email);
    if (c >= 0) { setRank(c); return; }
    if (asked === u.email || !window.triToken) return;
    asked = u.email;
    window.triToken().then(function (tk) {
      return fetch(API + 'me', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: '{}' });
    }).then(function (r) { return r.json(); }).then(function (o) {
      if (o.error) { asked = null; return; }
      var n = typeof o.rank === 'number' ? o.rank : o.owner ? 4 : o.member ? 2 : 0;
      setRank(n); ss(KEY, u.email + '|' + n);
    }).catch(function () { asked = null; });
  }
  (function () { var v = ss(KEY), i = v ? v.lastIndexOf('|') : -1; if (i > 0) setRank(+v.slice(i + 1)); })();
  try { sessionStorage.removeItem('hyMember'); sessionStorage.removeItem('hyOwner'); } catch (e) {}
  show(undefined);
  document.addEventListener('hy-lang-ready', function () { show(last); });
  document.addEventListener('tri-user', function (e) { show(e.detail); member(e.detail); });
  import('/triathlon/login/auth.js?v=0.28').then(function () { if (window.TRI_USER !== undefined) { show(window.TRI_USER); member(window.TRI_USER); } })
    .catch(function () { show(null); });
  var st = document.createElement('style');
  st.textContent = '.hy-set{gap:8px;align-items:center}.hy-acct{position:relative}' +
    '.hy-acct-btn{display:inline-flex;align-items:center;min-height:36px;padding:4px 14px;border:1px solid var(--ink);border-radius:99px;background:var(--ink);color:var(--paper);font:inherit;font-size:.82rem;font-weight:700;cursor:pointer}' +
    '.hy-acct-btn.ghost{background:transparent;color:var(--ink);width:100%;justify-content:center;margin-top:10px}.hy-acct-btn:disabled{opacity:.5}' +
    '.hy-acct-d>summary{list-style:none;display:inline-flex;align-items:center;gap:6px;min-height:36px;padding:3px 12px 3px 3px;border:1px solid var(--line);border-radius:99px;background:var(--card);font-size:.82rem;font-weight:700;cursor:pointer;max-width:200px}' +
    '.hy-acct-d>summary::-webkit-details-marker{display:none}.hy-acct-d[open]>summary{border-color:var(--ink)}' +
    '.hy-acct-ic.hy-acct-guest{background:var(--card);color:var(--ink);border:1.5px solid var(--line)}.hy-acct-lang{border-top:1px solid var(--line);margin-top:10px;padding-top:10px}.hy-acct-d>.hy-set-p>.hy-acct-lang:first-child{border-top:0;margin-top:0;padding-top:0}' +
    '.hy-acct-row{display:flex;width:100%;justify-content:space-between;align-items:center;gap:10px;min-height:44px;padding:6px 8px;border:0;border-radius:8px;background:none;color:var(--ink);font:inherit;font-size:.88rem;cursor:pointer;text-align:left}.hy-acct-row:hover{background:var(--paper)}.hy-acct-now{color:var(--muted);font-size:.8rem;white-space:nowrap}.hy-acct-ls{padding:4px 0 0 8px}' +
    '.hy-acct-ic{display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:var(--ink);color:var(--paper);font-size:.8rem;flex:none}' +
    '.hy-acct-n{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}@media (max-width:560px){.hy-acct-n{display:none}.hy-acct-d>summary{padding:3px}}' +
    '.hy-acct-e{font-size:.78rem;color:var(--muted);margin:0 0 10px;word-break:break-all}' +
    'html:not(.is-owner) .own-only{display:none}html:not(.is-admin) .adm-only{display:none}' +
    '.hy-acct-a{display:block;padding:7px 8px;border-radius:8px;color:var(--ink);text-decoration:none;font-size:.88rem}.hy-acct-a:hover{background:var(--paper)}';
  document.head.appendChild(st);
})();
