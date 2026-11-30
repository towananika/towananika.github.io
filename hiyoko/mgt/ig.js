/* /hiyoko/mgt/ の「IG 自動データ」（2026-11-30）。サーバー（hibiki-sync /hiyoko/ig_data、関係者以上）が毎朝6時に取り込んだ
   @hiyoko_global の数字を表示する。数字はリポジトリに置かない。ログインは doc.js と同じ（tri-user を待つ）。 */
(function () {
  'use strict';
  var API = 'https://hibiki-sync.jaykim-can.workers.dev/hiyoko/ig_data';
  var box = document.getElementById('ig-live'), done = '';
  if (!box) return;
  var DAY = 86400000;
  function n(v) { return v == null ? '—' : Number(v).toLocaleString('ja-JP'); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function kpi(label, big, sub) { var d = el('div', 'kpi'); d.appendChild(el('b', '', big)); d.appendChild(el('span', '', label + (sub ? '（' + sub + '）' : ''))); return d; }
  function sum(a, k) { return a.reduce(function (s, p) { return s + (Number(p[k]) || 0); }, 0); }
  function draw(o) {
    box.replaceChildren(); box.hidden = false;
    var now = Date.now(), posts = o.posts || [], acc = o.account || {};
    var wk = posts.filter(function (p) { return now - Date.parse(p.at) <= 7 * DAY; });
    var pw = posts.filter(function (p) { var a = now - Date.parse(p.at); return a > 7 * DAY && a <= 14 * DAY; });
    var reels = wk.filter(function (p) { return p.type === 'REELS'; }).length;
    var days = o.days || {}, keys = Object.keys(days).sort(), last = keys[keys.length - 1], wkAgo = keys.filter(function (k) { return Date.parse(k) <= Date.parse(last) - 7 * DAY; }).pop();
    var net = last && wkAgo ? days[last].followers - days[wkAgo].followers : null;
    var reach = sum(wk, 'reach'), shares = sum(wk, 'shares');
    box.appendChild(el('h2', '', '📈 Instagram 自動データ'));
    box.appendChild(el('p', 'note', '毎朝6時（韓国時間）に自動で更新。最終更新：' + (o.at ? new Date(o.at).toLocaleString('ja-JP') : 'まだ') + '。直近7日の投稿で集計（前の7日と比べる）。'));
    var k = el('div', 'kpis');
    k.appendChild(kpi('IGフォロワー', n(acc.followers), net == null ? '週の増減は記録がたまると出ます' : '7日で ' + (net >= 0 ? '+' : '') + net));
    k.appendChild(kpi('投稿（7日）', wk.length + '本', 'うちリール ' + reels + '本／前週 ' + pw.length + '本'));
    k.appendChild(kpi('リーチ合計（7日）', n(reach), '前週 ' + n(sum(pw, 'reach'))));
    k.appendChild(kpi('シェア率（7日）', reach ? (shares / reach * 100).toFixed(1) + '%' : '—', 'シェア ' + n(shares) + '・目安3%'));
    box.appendChild(k);
    var top = posts.filter(function (p) { return now - Date.parse(p.at) <= 30 * DAY; }).sort(function (a, b) { return (b.shares || 0) - (a.shares || 0); }).slice(0, 5);
    if (top.length) {
      box.appendChild(el('h3', '', 'シェアが多い投稿（30日・上位5本）'));
      var w = el('div', 'tbl'), t = el('table'), h = el('tr');
      ['日付', '種類', 'リーチ', '再生', 'シェア', '保存', 'フォロー', ''].forEach(function (x) { h.appendChild(el('th', '', x)); });
      var th = el('thead'); th.appendChild(h); t.appendChild(th);
      var tb = el('tbody');
      top.forEach(function (p) {
        var r = el('tr');
        [new Date(p.at).toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' }), p.type === 'REELS' ? 'リール' : p.media === 'CAROUSEL_ALBUM' ? 'カルーセル' : '画像',
          n(p.reach), n(p.views), n(p.shares), n(p.saved), n(p.follows)].forEach(function (x, i) { var c = el('td', i > 1 ? 'n' : '', x); r.appendChild(c); });
        var c = el('td'), a = el('a', '', '開く'); if (/^https:\/\/www\.instagram\.com\//.test(p.url || '')) { a.href = p.url; a.target = '_blank'; a.rel = 'noopener'; c.appendChild(a); }
        r.appendChild(c); tb.appendChild(r);
      });
      t.appendChild(tb); w.appendChild(t); box.appendChild(w);
    }
  }
  function on(u) {
    if (!u) { box.hidden = true; box.replaceChildren(); done = ''; return; }
    if (done === u.email || !window.triToken) return;
    done = u.email;
    window.triToken().then(function (tk) {
      return fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: '{}' });
    }).then(function (r) { return r.json(); }).then(function (o) {
      if (o && !o.error && (o.account || (o.posts && o.posts.length))) draw(o); else box.hidden = true;
    }).catch(function () { done = ''; box.hidden = true; });
  }
  document.addEventListener('tri-user', function (e) { on(e.detail); });
  var tries = 0, iv = setInterval(function () { if (window.TRI_USER !== undefined && window.triToken) { clearInterval(iv); on(window.TRI_USER); } else if (++tries > 40) clearInterval(iv); }, 250);
})();
