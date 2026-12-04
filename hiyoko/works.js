/* みんなの作品（2026-12-04）：ファンがひよこメーカーで作った画像。承認ずみだけ表示。サーバーは hibiki-sync の /hiyoko/ug_*（hibiki/worker/hiyoko-ug.js）。
   メーカー：「みんなの作品に出す」（Googleでログイン）。ギャラリー：#ug-list に一覧。 */
(function () {
  'use strict';
  var API = 'https://hibiki-sync.jaykim-can.workers.dev/hiyoko/';
  function el(tag, cls, t) { var e = document.createElement(tag); if (cls) e.className = cls; if (t != null) e.textContent = t; return e; }
  function call(action, data, tk) {
    var h = { 'Content-Type': 'application/json' }; if (tk) h.Authorization = 'Bearer ' + tk;
    return fetch(API + action, { method: 'POST', headers: h, body: JSON.stringify(data || {}) }).then(function (r) { return r.json(); }).catch(function () { return { error: 'net' }; });
  }
  var MSG = { login: 'ログインしてから出してください', img_big: '画像が大きすぎました', too_many_today: '1日に出せるのは5つまでです。また明日ね', net: 'つながりませんでした。少し待ってからもう一度', bad: 'いまは出せません（準備中）' };
  // ① メーカー：みんなの作品に出す
  var btn = document.getElementById('ug-send');
  if (btn) {
    var note = document.getElementById('ug-note'), nm = document.getElementById('ug-name');
    try { nm.value = localStorage.getItem('hiyoko-ug-name') || ''; } catch (e) {}
    btn.onclick = function () {
      if (!window.TRI_USER) { note.textContent = 'Googleでログインしてください（だれが出したかは表示しません。ニックネームだけ出ます）'; if (window.triLogin) window.triLogin('google').catch(function () {}); return; }
      var cv = document.getElementById('mk-cv'); if (!cv || !window.HyMaker) return;
      btn.disabled = true; note.textContent = '送っています…';
      try { localStorage.setItem('hiyoko-ug-name', nm.value.trim()); } catch (e) {}
      window.HyMaker.jpeg(720, 0.85).then(function (data) {
        return window.triToken().then(function (tk) { return call('ug_post', { data: data, name: nm.value.trim(), chick: window.HyMaker.chick() }, tk); });
      }).then(function (o) {
        btn.disabled = false;
        note.textContent = o.error ? (MSG[o.error] || 'エラー：' + o.error) : '受け取りました！ 管理者が見てから「みんなの作品」に載ります 🐣';
      }).catch(function () { btn.disabled = false; note.textContent = MSG.net; });
    };
  }
  // ② ギャラリー：承認ずみの一覧
  var box = document.getElementById('ug-list');
  if (box) {
    call('ug_list').then(function (o) {
      var items = (o && o.items) || [];
      if (!items.length) { box.appendChild(el('p', 'note', 'まだ作品がありません。ひよこメーカーで作って、いちばんに出してみよう！')); return; }
      var g = el('div', 'ck-grid');
      items.forEach(function (x) {
        var a = el('a', 'ck-cell'); a.href = API + 'img/' + x.id; a.target = '_blank'; a.rel = 'noopener';
        var i = el('img'); i.src = API + 'img/' + x.id; i.alt = (x.name || 'ファン') + ' の作品'; i.loading = 'lazy'; i.width = 360; i.height = 360;
        a.appendChild(i); a.appendChild(el('span', 'ck-name', x.name || 'ファン')); g.appendChild(a);
      });
      box.appendChild(g);
    });
  }
})();
