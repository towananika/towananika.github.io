/* HIYOKO 管理の設定（管理者以上）。資料の登録・取り込み・作品の承認。会員と招待は ../../mgt/members/（2026-12-04）。
   判定はサーバー（hibiki-sync の /hiyoko/*、towananika/towananika.github.io の hibiki/worker/hiyoko.js）。画面の出しわけは見た目だけ。 */
(function () {
  'use strict';
  var API = 'https://hibiki-sync.jaykim-can.workers.dev/hiyoko/';
  var gate = document.getElementById('gate'), body = document.getElementById('admin-body'), done = false;
  var DOCS = [['strategy', '企画・目標・方向性'], ['review', '振り返り'], ['play', '投稿チェック'], ['cmplan', 'コメント管理の説明書（管理者のみ）'], ['mgt', '目標と計画（管理者のみ）']];
  function say(html) { gate.innerHTML = html; gate.hidden = false; body.hidden = true; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function day(t) { return t ? new Date(t).toLocaleString('ja-JP') : ''; }
  function call(action, data) {
    return window.triToken().then(function (tk) {
      return fetch(API + action, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: JSON.stringify(data || {}) });
    }).then(function (r) { return r.json().catch(function () { return { error: 'http' + r.status }; }); });
  }
  var MSG = { forbidden: '権限がありません', bad_email: 'メールの形がちがいます', too_big: 'ファイルが大きすぎます（900KBまで）', too_many: '人数が多すぎます', not_member: '先に関係者にしてください', login: 'ログインし直してください' };
  function err(e) { return MSG[e] || e || 'エラー'; }

  function btn(text, ghost) { var b = document.createElement('button'); b.type = 'button'; b.className = 'gate-btn' + (ghost ? ' ghost' : ''); b.textContent = text; return b; }
  function drawDocs(docs) {
    var box = document.getElementById('docs'); box.replaceChildren();
    DOCS.forEach(function (d) {
      var cur = docs[d[0]], row = document.createElement('div'); row.className = 'adm-row';
      row.innerHTML = '<div><b>' + d[1] + '</b><small data-st></small></div><label class="gate-btn ghost">HTML／JSONを選んで登録<input type="file" accept=".html,.json,text/html,application/json" hidden></label>';
      var st = row.querySelector('[data-st]');
      st.textContent = cur ? '登録済み・更新 ' + day(cur.at) : 'まだ登録されていません';
      row.querySelector('input').addEventListener('change', function (ev) {
        var file = ev.target.files[0]; ev.target.value = ''; if (!file) return;
        st.textContent = '登録しています…';
        file.text().then(function (html) { return call('put', { id: d[0], html: html }); })
          .then(function (o) { st.textContent = o.error ? '登録できませんでした（' + err(o.error) + '）' : '登録しました（' + file.name + '）'; })
          .catch(function () { st.textContent = '登録できませんでした（通信）'; });
      });
      box.appendChild(row);
    });
  }
  // Instagram 自動取り込み（2026-11-30）。トークンはサーバーの箱だけに置く（hibiki-sync の hiyoko-ig.js）
  var IGMSG = { bad_token: 'トークンが使えませんでした。もう一度生成して貼ってください', no_token: 'まだつながっていません', ig: 'Instagram から読めませんでした', no_ig_page: 'Instagram がつながった Facebook ページが見つかりませんでした（ページを選んで許可したか確認してください）' };
  function igNote(t) { document.getElementById('ig-note').textContent = t; }
  function drawIg(o) {
    var st = document.getElementById('ig-st'), sub = document.getElementById('ig-sub');
    if (!o || o.error) { st.textContent = '状態を読めませんでした'; sub.textContent = o ? err(o.error) : ''; return; }
    st.textContent = o.connected ? '✅ @' + (o.user || '') + ' とつながっています' : '未接続';
    sub.textContent = o.connected ? '最後に取り込んだ日時 ' + (o.ok ? day(o.ok) : 'まだ') + '／日ごと ' + o.days + '日・投稿 ' + o.posts + '件' + (o.err ? '／前回エラー：' + o.err : '') : 'トークンを貼るとつながります';
    document.getElementById('ig-run').hidden = !o.connected; document.getElementById('ig-off').hidden = !o.connected;
  }
  function loadIg() { call('ig_status').then(drawIg, function () { drawIg(null); }); }
  document.getElementById('ig-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var input = document.getElementById('ig-token'), v = input.value.trim(); if (!v) return;
    igNote('確かめています…');
    call('ig_token', { token: v }).then(function (o) {
      input.value = '';
      if (o.error) {
        var m = IGMSG[o.error] || err(o.error);
        if (o.error === 'no_ig_page') m += '／見えたページ：' + ((o.pages || []).join('、') || 'なし') + '／許可された権限：' + ((o.perms || []).join(', ') || 'なし');
        else if (o.detail) m += '（' + o.detail + '）';
        igNote(m); return;
      }
      igNote('つながりました。最初の取り込みをしています…');
      return call('ig_run').then(function (r) { igNote(r.error ? (IGMSG[r.error] || r.error) + (r.detail ? '（' + r.detail + '）' : '') : '取り込みました（投稿 ' + r.n + '件）'); loadIg(); });
    }).catch(function () { igNote('通信できませんでした'); });
  });
  document.getElementById('ig-run').onclick = function () {
    igNote('取り込んでいます…');
    call('ig_run').then(function (r) { igNote(r.error ? (IGMSG[r.error] || r.error) + (r.detail ? '（' + r.detail + '）' : '') : '取り込みました（投稿 ' + r.n + '件）'); loadIg(); });
  };
  document.getElementById('ig-off').onclick = function () {
    if (!window.confirm('Instagram の自動取り込みを止めますか？（取り込んだ数字は残ります）')) return;
    call('ig_off').then(function () { igNote('止めました'); loadIg(); });
  };

  // X の書き出しCSV（2026-12-04）：ブラウザで表にして、日ごと・投稿ごとの数字だけをサーバーへ
  function csv(t) {
    var rows = [], row = [], f = '', q = false;
    t = t.replace(/^﻿/, '');
    for (var i = 0; i < t.length; i++) {
      var c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
      else if (c === '"') q = true;
      else if (c === ',') { row.push(f); f = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; row.push(f); rows.push(row); row = []; f = ''; }
      else f += c;
    }
    if (f || row.length) { row.push(f); rows.push(row); }
    return rows.filter(function (r) { return r.length > 1; });
  }
  function ymd(s) { var d = new Date(String(s).replace(/^[A-Za-z]{3},\s*/, '') + ' 12:00 UTC'); return isNaN(d) ? '' : d.toISOString().slice(0, 10); }
  function readX(texts) {
    var days = {}, posts = [], kinds = [];
    texts.forEach(function (t) {
      var rows = csv(t); if (!rows.length) return;
      var h = rows[0].map(function (x) { return x.trim(); }), at = function (name) { return h.indexOf(name); };
      var col = function (r, name) { var i = at(name); return i >= 0 ? Number(String(r[i]).replace(/,/g, '')) || 0 : 0; };
      if (at('Post id') >= 0) {
        kinds.push('投稿');
        rows.slice(1).forEach(function (r) { var d = ymd(r[at('Date')]); if (d) posts.push({ id: r[at('Post id')], at: d, text: r[at('Post text')], url: r[at('Post Link')], imp: col(r, 'Impressions'), likes: col(r, 'Likes'), follows: col(r, 'New follows') }); });
      } else if (at('Date') >= 0 && at('New follows') >= 0) {
        kinds.push('アカウントの概要');
        rows.slice(1).forEach(function (r) { var d = ymd(r[at('Date')]); if (d) days[d] = { imp: col(r, 'Impressions'), likes: col(r, 'Likes'), follows: col(r, 'New follows'), unfollows: col(r, 'Unfollows'), pv: col(r, 'Profile visits') }; });
      }
    });
    return { days: days, posts: posts, kinds: kinds };
  }
  function xNote(t) { document.getElementById('x-note').textContent = t; }
  function loadX() {
    call('x_data').then(function (o) {
      var st = document.getElementById('x-st'), sub = document.getElementById('x-sub');
      if (o.error) { st.textContent = '状態を読めませんでした'; return; }
      var ks = Object.keys(o.days || {}).sort();
      st.textContent = ks.length ? '✅ ' + ks[ks.length - 1] + ' までの数字があります' : 'まだ入っていません';
      sub.textContent = (o.at ? '最後に入れた日時 ' + day(o.at) + '／' : '') + '日ごと ' + ks.length + '日・投稿 ' + (o.posts || []).length + '件' + (o.account ? '／フォロワー ' + o.account.followers + '人（' + o.account.date + '）' : '');
    });
  }
  document.getElementById('x-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var files = Array.prototype.slice.call(document.getElementById('x-file').files || []), fol = Number(document.getElementById('x-fol').value);
    if (!files.length) return;
    xNote('読んでいます…');
    Promise.all(files.map(function (f) { return f.text(); })).then(function (texts) {
      var x = readX(texts);
      if (!x.kinds.length) { xNote('X Analytics の CSV ではないようです（「アカウントの概要」か「投稿」の書き出しを選んでください）'); return; }
      var body = { days: x.days, posts: x.posts };
      if (fol > 0) body.followers = { n: fol, date: new Date().toISOString().slice(0, 10) };
      return call('x_put', body).then(function (o) {
        xNote(o.error ? '入れられませんでした（' + err(o.error) + '）' : '取り込みました：' + x.kinds.join('・') + '（日ごと ' + o.days + '日・投稿 ' + o.posts + '件）');
        if (!o.error) { document.getElementById('x-form').reset(); loadX(); }
      });
    }).catch(function () { xNote('読めませんでした'); });
  });

  // みんなの作品の承認（2026-12-04）
  var UGST = { wait: '⏳ 待ち', ok: '✅ 載せている', no: '🚫 載せない' };
  function loadUg() {
    call('ug_admin').then(function (o) {
      var box = document.getElementById('ug-admin'), st = document.getElementById('ug-st'); box.innerHTML = '';
      if (o.error) { st.textContent = '読めませんでした（' + err(o.error) + '）'; return; }
      var items = o.items || [], w = items.filter(function (x) { return x.st === 'wait'; }).length;
      st.textContent = '待ち ' + w + '件／ぜんぶで ' + items.length + '件';
      items.forEach(function (x) {
        var c = document.createElement('div'); c.className = 'ug-c ug-' + x.st;
        c.innerHTML = '<img loading="lazy" width="160" height="160" alt=""><div><b></b><small></small></div><div class="ug-btns"></div>';
        c.querySelector('img').src = API + 'img/' + x.id; c.querySelector('b').textContent = x.name || 'ファン';
        c.querySelector('small').textContent = UGST[x.st] + '・' + day(x.at);
        [['ok', '載せる'], ['no', '載せない'], ['del', '消す']].forEach(function (a) {
          if (a[0] === x.st) return;
          var b = btn(a[1], a[0] !== 'ok'); b.onclick = function () {
            if (a[0] === 'del' && !window.confirm('この作品を消しますか？（もとに戻せません）')) return;
            b.disabled = true; call('ug_set', { id: x.id, st: a[0] }).then(function (r) { if (r.error) window.alert(err(r.error)); loadUg(); });
          };
          c.querySelector('.ug-btns').appendChild(b);
        });
        box.appendChild(c);
      });
    });
  }

  function on(u) {
    if (!u) { done = false; say('<p class="gate-msg">このページは管理者だけが使えます。</p><button type="button" class="gate-btn" data-login>Googleでログイン</button>');
      gate.querySelector('[data-login]').onclick = function () { window.triLogin && window.triLogin('google'); }; return; }
    if (done) return;
    say('<p class="gate-msg">確認しています…</p>');
    call('list').then(function (o) {
      if (o.error === 'forbidden') { say('<p class="gate-msg">' + esc(u.email) + ' は管理者ではありません。</p>'); return; }
      if (o.error) { say('<p class="gate-msg">読み込めませんでした（' + esc(err(o.error)) + '）。</p>'); return; }
      done = true; gate.hidden = true; body.hidden = false; drawDocs(o.docs); loadIg(); loadX(); loadUg();
    }).catch(function () { say('<p class="gate-msg">サーバーにつながりませんでした。少し待ってから開き直してください。</p>'); });
  }
  say('<p class="gate-msg">確認しています…</p>');
  document.addEventListener('tri-user', function (e) { on(e.detail); });
  import('/triathlon/login/auth.js?v=0.28').then(function () { if (window.TRI_USER !== undefined) on(window.TRI_USER); })
    .catch(function () { say('<p class="gate-msg">ログインの仕組みを読み込めませんでした。</p>'); });
})();
