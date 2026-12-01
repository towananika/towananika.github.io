/* /hiyoko/mgt/comments/ コメント管理（2026-11-30）。管理者以上だけ。
   サーバー（hibiki-sync /hiyoko/cm_*）が10分ごとに @hiyoko_global の新しいコメントを集め、「運営者の声」の型から返信の下書きを選ぶ（無料）。
   ここでは下書きを直してコピーし、Instagram で返信して「返信した」を押す。送るのは人。コメントの中身はリポジトリに置かない。 */
(function () {
  'use strict';
  var API = 'https://hibiki-sync.jaykim-can.workers.dev/hiyoko/';
  var gate = document.getElementById('gate'), box = document.getElementById('cm');
  if (!box) return;
  var data = null, tab = 'open', done = '', MIN = 60000, timer = null;
  var KIND = { love: '💛 愛情', praise: '👏 ほめ', emoji: '😊 絵文字', gif: '🖼 GIF・スタンプ', tag: '👥 友だちタグ', answer: '🎯 参加の答え', same: '😮‍💨 あるある', did: '💧 やったよ', hi: '👋 あいさつ', who: '❓ ひよこについて', appq: '🎮 アプリの質問', want: '💡 要望', question: '❓ 質問', price: '💰 価格', buy: '🛒 買い方', complaint: '⚠️ 不満', bot: '🤖 業者っぽい', other: '💬 その他' };
  // 優先：1=すぐ 2=60分 3=今日中 9=返さない（返信の決まりページと同じ）
  var PRI = { complaint: 1, buy: 1, price: 1, question: 1, appq: 1, who: 1, tag: 2, answer: 2, love: 2, praise: 2, want: 2, did: 2, same: 2, hi: 2, emoji: 3, gif: 3, other: 3, bot: 9 };
  var DOT = { 1: '🔴', 2: '🟡', 3: '🟢', 9: '⚪' };
  function pri(it) { return PRI[it.kind] || 3; }
  function copy(t, ta) { return (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).catch(function () { ta.select(); document.execCommand('copy'); }); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function btn(text, ghost, fn) { var b = el('button', 'gate-btn' + (ghost ? ' ghost' : ''), text); b.type = 'button'; b.addEventListener('click', fn); return b; }
  function ago(t) {
    var m = Math.floor((Date.now() - Date.parse(t)) / MIN);
    if (m < 1) return 'いま'; if (m < 60) return m + '分前'; if (m < 1440) return Math.floor(m / 60) + '時間前'; return Math.floor(m / 1440) + '日前';
  }
  function toast(t) { var d = el('div', 'cm-toast', t); document.body.appendChild(d); setTimeout(function () { d.remove(); }, 1800); }
  function call(action, body) {
    return window.triToken().then(function (tk) {
      return fetch(API + action, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: JSON.stringify(body || {}) });
    }).then(function (r) { return r.json(); });
  }
  function errText(e) {
    if (!e) return '';
    if (/permission|manage_comments|\(#10\)|\(#200\)|#10\b|#200\b/i.test(e)) return 'Instagram のコメントを読む許可がまだありません。トークンに「instagram_manage_comments」を足して作り直す必要があります。';
    return '取り込みでエラー：' + e;
  }

  function card(it) {
    var post = (data.posts || {})[it.post] || {};
    var c = el('article', 'cm-card');
    var p = el('div', 'cm-post');
    if (/^https:\/\//.test(post.thumb || '')) { var im = el('img'); im.src = post.thumb; im.alt = ''; im.loading = 'lazy'; im.referrerPolicy = 'no-referrer'; im.onerror = function () { im.remove(); }; p.appendChild(im); }
    p.appendChild(el('span', '', (post.text || '投稿').split('\n')[0]));
    var left = post.at ? 60 - Math.floor((Date.now() - Date.parse(post.at)) / MIN) : -1;
    if (left > 0 && it.status === 'open') p.appendChild(el('b', 'cm-timer', '⏱ 残り' + left + '分'));
    c.appendChild(p);
    var who = el('div', 'cm-who'); who.appendChild(el('b', '', it.user ? '@' + it.user : '名前なし')); who.appendChild(document.createTextNode(' ・ ' + ago(it.at)));
    if (it.kind) who.appendChild(el('span', 'cm-chip' + (it.kind === 'bot' || it.kind === 'complaint' || it.kind === 'price' || it.kind === 'buy' ? ' warn' : ''), (it.status === 'open' ? DOT[pri(it)] + ' ' : '') + (KIND[it.kind] || it.kind)));
    c.appendChild(who);
    c.appendChild(el('p', 'cm-text', it.text));
    
    if (it.status === 'open') {
      if (it.kind === 'tag') c.appendChild(el('p', 'cm-ja', '友だちをタグしたコメントです。タグされた人にもあいさつすると、会話が2人に広がります。'));
      if (it.kind === 'bot') c.appendChild(el('p', 'cm-ja', '業者・宣伝っぽいコメントです。返信せず、Instagram で非表示にするのがおすすめです。'));
      var ta = el('textarea', 'cm-draft'); ta.value = it.draft || ''; ta.placeholder = it.kind ? '返信を書く' : '下書きは次の取り込み（10分以内）で入ります'; ta.rows = 2;
      ta.addEventListener('change', function () { call('cm_set', { id: it.id, draft: ta.value }).then(function (o) { if (o.item) it.draft = o.item.draft; }); });
      c.appendChild(ta);
      var b = el('div', 'cm-btns');
      var ig = /^https:\/\/www\.instagram\.com\//.test(post.url || '');
      var ok = btn('返信した ✓', true, function () { setStatus(it, 'done', ta.value); });
      // 1回で「コピー」＋「IGを開く」。戻ってきたら「返信した」を押すだけ
      b.appendChild(btn(ig ? 'コピーしてIGで開く' : 'コピー', false, function () {
        copy(ta.value, ta).then(function () { toast('コピーしました'); });
        if (ig) window.open(post.url, '_blank', 'noopener');
        ok.className = 'gate-btn'; c.classList.add('cm-go');
      }));
      b.appendChild(ok);
      var re = btn('別の案', true, function () {
        re.disabled = true; re.textContent = '書いています…';
        call('cm_redraft', { id: it.id }).then(function (o) { if (o.item) { Object.assign(it, o.item); render(); } else { toast('替えられませんでした'); re.disabled = false; re.textContent = '別の案'; } });
      });
      b.appendChild(re);
      b.appendChild(btn(it.kind === 'bot' ? '非表示にした' : '返さない', true, function () { setStatus(it, 'hidden'); }));
      c.appendChild(b);
    } else {
      var t = it.status === 'hidden' ? '返さない（非表示）' : it.by === 'auto' ? 'Instagram で返信ずみ' : '返信した';
      c.appendChild(el('p', 'cm-done', '✓ ' + t + (it.reply ? '：「' + it.reply + '」' : it.draft && it.status === 'done' ? '：「' + it.draft + '」' : '')));
      var bb = el('div', 'cm-btns'); bb.appendChild(btn('未対応にもどす', true, function () { setStatus(it, 'open'); })); c.appendChild(bb);
    }
    return c;
  }
  function setStatus(it, st, draft) {
    var body = { id: it.id, status: st }; if (typeof draft === 'string') body.draft = draft;
    call('cm_set', body).then(function (o) { if (o.item) { Object.assign(it, o.item); data.open = data.items.filter(function (x) { return x.status === 'open'; }).length; render(); toast(st === 'open' ? '未対応にもどしました' : '済みにしました'); } });
  }

  function render() {
    box.replaceChildren(); box.hidden = false; gate.hidden = true;
    var top = el('div', 'cm-top'), big = el('div', 'cm-big', '未対応 ' + data.open + '件');
    big.appendChild(el('small', '', '10分ごとに自動で集めます。最終確認：' + (data.last ? ago(new Date(data.last).toISOString()) : 'まだ')));
    top.appendChild(big);
    var run = btn('いま集める', true, function () { run.disabled = true; run.textContent = '集めています…'; call('cm_run').then(function () { load(); }, function () { load(); }); });
    top.appendChild(run); box.appendChild(top);
    if (!data.ig) box.appendChild(el('div', 'cm-alert', 'Instagram がまだつながっていません。管理ページの「Instagram 自動取り込み」でトークンを入れてください。'));
    if (data.err) box.appendChild(el('div', 'cm-alert', errText(data.err)));
    var op = data.items.filter(function (i) { return i.status === 'open'; }), cnt = { 1: 0, 2: 0, 3: 0, 9: 0 };
    op.forEach(function (i) { cnt[pri(i)]++; });
    var sum = el('div', 'cm-sum');
    [[1, 'すぐ'], [2, '60分以内'], [3, '今日中'], [9, '業者']].forEach(function (x) { if (cnt[x[0]]) sum.appendChild(el('span', '', DOT[x[0]] + ' ' + x[1] + ' ' + cnt[x[0]])); });
    if (op.length) box.appendChild(sum);
    box.appendChild(el('p', 'note', '上から順に返します（急ぐもの → 待たせている順）。「コピーしてIGで開く」で貼りつけて送り、戻ったら「返信した」（押し忘れても、IG で返信していれば10分ほどで自動で済みになります）。'));
    var tabs = el('div', 'cm-tabs');
    [['open', '未対応'], ['done', '返信ずみ'], ['hidden', '返さない']].forEach(function (x) {
      var n = data.items.filter(function (i) { return i.status === x[0]; }).length;
      var b = btn(x[1] + ' ' + n, false, function () { tab = x[0]; render(); }); b.className = ''; b.setAttribute('aria-pressed', String(tab === x[0])); tabs.appendChild(b);
    });
    box.appendChild(tabs);
    var list = el('div', 'cm-list'), its = data.items.filter(function (i) { return i.status === tab; });
    // 未対応は 優先（🔴→🟡→🟢→業者）→ 古い順（待たせている人から）
    if (tab === 'open') its = its.slice().sort(function (a, b) { return pri(a) - pri(b) || Date.parse(a.at) - Date.parse(b.at); });
    its.forEach(function (i) { list.appendChild(card(i)); });
    if (!its.length) list.appendChild(el('div', 'cm-empty', tab === 'open' ? '🎉 未対応のコメントはありません' : 'まだありません'));
    box.appendChild(list);
    box.appendChild(el('p', 'note', '下書きはふつうの短い文の型から選び、最近3日に使った文はとばします。合わないときだけ、相手の言葉に合わせて少し直してください。決まりは「返信の決まり」ページへ。'));
  }
  function load() {
    call('cm_list').then(function (o) {
      if (o.error === 'forbidden') { box.hidden = true; gate.hidden = false; gate.replaceChildren(el('p', 'gate-msg', 'このページは管理者だけが使えます。')); return; }
      if (o.error) { gate.hidden = false; gate.replaceChildren(el('p', 'gate-msg', '読みこめませんでした（' + o.error + '）。')); return; }
      // 書いている途中の下書きは消さない
      var typing = document.activeElement && document.activeElement.classList.contains('cm-draft');
      data = o; if (!typing) render();
    }).catch(function () { gate.hidden = false; gate.replaceChildren(el('p', 'gate-msg', '読みこめませんでした。通信を確かめてください。')); });
  }
  function on(u) {
    if (!u) { box.hidden = true; gate.hidden = false; gate.replaceChildren(el('p', 'gate-msg', 'ログインすると使えます（管理者のみ）。')); done = ''; clearInterval(timer); return; }
    if (done === u.email || !window.triToken) return;
    done = u.email; load();
    clearInterval(timer); timer = setInterval(function () { if (!document.hidden) load(); }, 2 * MIN);
  }
  document.addEventListener('tri-user', function (e) { on(e.detail); });
  var tries = 0, iv = setInterval(function () { if (window.TRI_USER !== undefined && window.triToken) { clearInterval(iv); on(window.TRI_USER); } else if (++tries > 40) clearInterval(iv); }, 250);
})();
