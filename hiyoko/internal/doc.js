/* HIYOKO 社内資料：統合ログイン（/triathlon/login/auth.js）の札をサーバー（hibiki-sync の /hiyoko/doc）へ送り、
   サーバーが本人と許可リストを確かめてから中身を返す（中身はリポジトリに置かない。サーバーは towananika/towananika.github.io の hibiki/worker/hiyoko.js）。
   使い方：<div id="gate" data-doc="strategy"></div><div id="doc-body" hidden></div> */
(function () {
  'use strict';
  var API = 'https://hibiki-sync.jaykim-can.workers.dev/hiyoko/';
  var gate = document.getElementById('gate'), body = document.getElementById('doc-body');
  var id = gate.getAttribute('data-doc'), shown = null;
  function say(html) { gate.innerHTML = html; gate.hidden = false; body.hidden = true; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function loginBtn() {
    var b = gate.querySelector('[data-login]');
    if (b) b.addEventListener('click', function () {
      if (window.triLogin) window.triLogin('google').catch(function () { say('<p class="gate-msg">ログインできませんでした。もう一度お試しください。</p><button type="button" class="gate-btn" data-login>Googleでログイン</button>'); loginBtn(); });
    });
  }
  // 中身は別の窓（sandbox の iframe）で表示し、このサイトのログイン情報には触れさせない
  var FIT = '<script>(function(){function s(){var b=document.body,c=getComputedStyle(b);parent.postMessage({hiyokoDocHeight:Math.ceil(b.getBoundingClientRect().height+parseFloat(c.marginTop)+parseFloat(c.marginBottom))},"*");}' +
    'addEventListener("load",s);addEventListener("resize",s);new MutationObserver(s).observe(document.documentElement,{subtree:true,childList:true,attributes:true});' +
    'document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");if(a&&!/^#/.test(a.getAttribute("href")))a.target="_blank";});setInterval(s,1500);})();<\/script>';
  function render(d) {
    var html = String(d.html || '');
    html = /<\/body>/i.test(html) ? html.replace(/<\/body>/i, FIT + '</body>') : html + FIT;
    var f = document.createElement('iframe');
    f.className = 'doc-frame'; f.title = d.title || '社内資料';
    f.setAttribute('sandbox', 'allow-scripts allow-popups allow-popups-to-escape-sandbox');
    f.srcdoc = html;
    body.replaceChildren(f);
    var meta = document.getElementById('doc-meta');
    if (meta && d.at && d.at.toDate) meta.textContent = '更新：' + d.at.toDate().toLocaleDateString('ja-JP');
    gate.hidden = true; body.hidden = false;
  }
  // 中身が JSON なら、共通の型（/hiyoko/kit/）で表示する。文字はエスケープされるので iframe はいらない
  function kit(json, at) {
    var d; try { d = JSON.parse(json); } catch (e) { say('<p class="gate-msg">資料の形式が正しくありません（JSON）。</p>'); return; }
    // 2026-12-04：資料に i18n:{en:{…},ko:{…}} があれば、サイトの表示言語の版を出す（なければ日本語）。言語を変えたら出し直す
    function pick() { var l = (window.HyLang && window.HyLang.cur()) || ''; if (!l) try { l = localStorage.getItem('hiyoko-lang') || ''; } catch (e) {} return (d.i18n && d.i18n[l]) || d; }
    if (d.i18n && !kit.on) { kit.on = 1; document.addEventListener('hy-lang', function () { if (window.HyKit) go(); }); }
    function go() { var v = pick(); v.noTitle = true; var cur = body.querySelector('.hk-tabs [aria-selected="true"]'), tab = cur && cur.getAttribute('data-i'); window.HyKit.render(body, v); if (tab) { var b = body.querySelector('.hk-tabs [data-i="' + tab + '"]'); if (b) b.click(); } gate.hidden = true; body.hidden = false; var meta = document.getElementById('doc-meta'); if (meta && at) meta.textContent = '更新：' + new Date(at).toLocaleDateString('ja-JP'); }
    if (window.HyKit) return go();
    var c = document.createElement('link'); c.rel = 'stylesheet'; c.href = '/hiyoko/kit/kit.css?v=4'; document.head.appendChild(c);
    var j = document.createElement('script'); j.src = '/hiyoko/kit/kit.js?v=4'; j.onload = go; j.onerror = function () { say('<p class="gate-msg">ページの型を読み込めませんでした。</p>'); }; document.head.appendChild(j);
  }
  window.addEventListener('message', function (e) {
    var f = body.querySelector('iframe');
    if (f && e.source === f.contentWindow && e.data && e.data.hiyokoDocHeight) f.style.height = Math.min(e.data.hiyokoDocHeight + 8, 40000) + 'px';
  });
  function on(u) {
    if (!u) { shown = null; body.replaceChildren(); say('<p class="gate-msg">関係者だけが見られるページです。ログインしてください。</p><button type="button" class="gate-btn" data-login>Googleでログイン</button>'); loginBtn(); return; }
    if (shown === u.email) return;
    say('<p class="gate-msg">確認しています…</p>');
    window.triToken().then(function (tk) {
      return fetch(API + 'doc', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: JSON.stringify({ id: id }) });
    }).then(function (r) { return r.json().catch(function () { return { error: 'http' + r.status }; }); }).then(function (out) {
      shown = u.email;
      if (out.error === 'none') { say('<p class="gate-msg">この資料はまだ登録されていません。</p>'); return; }
      if (out.error === 'forbidden') {
        shown = null;
        say('<p class="gate-msg">' + esc(u.email) + ' には、この資料を見る権限がありません。' + (id === 'mgt' ? '管理者だけが見られる資料です。' : '管理者に関係者として追加してもらってください。') + '</p><button type="button" class="gate-btn ghost" data-logout>別のアカウントでログイン</button>');
      } else if (out.error) { shown = null; say('<p class="gate-msg">読み込めませんでした（' + esc(out.error) + '）。</p>'); }
      else if (/^\s*\{/.test(out.html || '')) { kit(out.html, out.at); return; }
      else { render({ html: out.html, title: out.title, at: { toDate: function () { return new Date(out.at); } } }); return; }
      var lo = gate.querySelector('[data-logout]'); if (lo) lo.addEventListener('click', function () { window.triLogout && window.triLogout(); });
    }).catch(function () { shown = null; say('<p class="gate-msg">サーバーにつながりませんでした。少し待ってから開き直してください。</p>'); });
  }
  say('<p class="gate-msg">確認しています…</p>');
  document.addEventListener('tri-user', function (e) { on(e.detail); });
  import('/triathlon/login/auth.js?v=0.28').then(function () { if (window.TRI_USER !== undefined) on(window.TRI_USER); })
    .catch(function () { say('<p class="gate-msg">ログインの仕組みを読み込めませんでした。</p>'); });
})();
