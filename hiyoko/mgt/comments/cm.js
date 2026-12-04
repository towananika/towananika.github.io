/* /hiyoko/mgt/comments/ コメント管理（2026-11-30）。管理者以上だけ。
   サーバー（hibiki-sync /hiyoko/cm_*）が10分ごとに @hiyoko_global の新しいコメントを集め、「運営者の声」の型から返信の下書きを選ぶ（無料）。
   ここでは下書きを直してコピーし、Instagram で返信して「返信した」を押す。送るのは人。コメントの中身はリポジトリに置かない。 */
(function () {
  'use strict';
  var API = 'https://hibiki-sync.jaykim-can.workers.dev/hiyoko/';
  var gate = document.getElementById('gate'), box = document.getElementById('cm');
  if (!box) return;
  var data = null, tab = 'open', kf = '', done = '', MIN = 60000, timer = null, nextId = '';
  var pf = 'ig', xk = 'love', xl = 'en', xo = null; // pf=IG/X の切りかえ。X は種類と言語を選ぶと、サーバーが部品を組み合わせて候補を4つ出す
  try { pf = localStorage.getItem('cm-pf') === 'x' ? 'x' : 'ig'; xl = localStorage.getItem('cm-xl') || 'en'; } catch (e) {}
  var GUIDE = '../../internal/cmplan/';
  // 2026-12-04 オーナー決定：12/4（日本時間）までに届いたコメントは未対応のまま確定し、管理の対象外（消さずに隠すだけ）
  var CM_FROM = Date.parse('2026-12-05T00:00:00+09:00'), past = 0;
  var KIND = { love: '💛 愛情', praise: '👏 ほめ', emoji: '😊 絵文字', gif: '🖼 GIF・スタンプ', tag: '👥 友だちタグ', answer: '🎯 参加の答え', same: '😮‍💨 あるある', did: '💧 やったよ', hi: '👋 あいさつ', who: '❓ ひよこについて', appq: '🎮 アプリの質問', want: '💡 要望', question: '❓ 質問', price: '💰 価格', buy: '🛒 買い方', complaint: '⚠️ 不満', bot: '🤖 業者っぽい', other: '💬 その他' };
  // 優先：1=すぐ 2=60分 3=今日中 9=返さない（コメント管理の説明書と同じ）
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
    p.appendChild(el('span', '', it.test ? '🧪 テスト' : (post.text || '投稿').split('\n')[0]));
    var left = post.at ? 60 - Math.floor((Date.now() - Date.parse(post.at)) / MIN) : -1;
    if (left > 0 && it.status === 'open') p.appendChild(el('b', 'cm-timer', '⏱ 残り' + left + '分'));
    c.appendChild(p);
    var who = el('div', 'cm-who'); who.appendChild(el('b', '', it.user ? '@' + it.user : '名前なし'));
    // 待たせている時間。60分の決まりに対して 緑→黄→赤
    var wm = Math.floor((Date.now() - Date.parse(it.at)) / MIN);
    who.appendChild(el('span', 'cm-wait' + (it.status !== 'open' ? '' : wm >= 60 ? ' late' : wm >= 30 ? ' soon' : ' ok'), (it.status === 'open' && wm >= 60 ? '⏱ ' : '') + ago(it.at)));
    var warn = it.kind === 'bot' || it.kind === 'complaint' || it.kind === 'price' || it.kind === 'buy';
    if (it.kind && it.status === 'open') {
      // 種類の札。ちがっていたら選び直せる（候補もその種類に替わる）
      var sel = el('select', 'cm-chip cm-kind' + (warn ? ' warn' : '')); sel.setAttribute('aria-label', 'コメントの種類');
      Object.keys(KIND).sort(function (a, b) { return (PRI[a] || 3) - (PRI[b] || 3); }).forEach(function (k) { var o = el('option', '', DOT[PRI[k] || 3] + ' ' + KIND[k]); o.value = k; if (k === it.kind) o.selected = true; sel.appendChild(o); });
      sel.addEventListener('change', function () { call('cm_set', { id: it.id, kind: sel.value }).then(function (o) { if (o.item) { Object.assign(it, o.item); render(); toast('種類を直しました'); } }); });
      who.appendChild(sel);
    } else if (it.kind) who.appendChild(el('span', 'cm-chip' + (warn ? ' warn' : ''), KIND[it.kind] || it.kind));
    c.appendChild(who);
    c.appendChild(el('p', 'cm-text', it.text));
    
    if (it.status === 'open') {
      var ta = el('textarea', 'cm-draft'); ta.value = it.draft || ''; ta.placeholder = it.kind ? '返信を書く' : '下書きは次の取り込み（10分以内）で入ります'; ta.rows = 2;
      ta.addEventListener('change', function () { call('cm_set', { id: it.id, draft: ta.value }).then(function (o) { if (o.item) it.draft = o.item.draft; }); });
      c.appendChild(ta);
      var b = el('div', 'cm-btns');
      var ig = /^https:\/\/www\.instagram\.com\//.test(post.url || '');
      var ok = btn('返信した ✓', true, function () { setStatus(it, 'done', ta.value); });
      // 1回で「コピー」＋「IGを開く」。戻ってきたら「返信した」を押すだけ
      var go = function(t) {
        copy(t, ta).then(function () { toast('コピーしました'); });
        if (ig) window.open(post.url, '_blank', 'noopener');
        ok.className = 'gate-btn'; c.classList.add('cm-go');
      };
      // この種類の返信候補。押すと そのままコピーしてIGが開く
      if (it.opts && it.opts.length) {
        var ol = el('div', 'cm-opts');
        it.opts.forEach(function (t) {
          var o = btn(t, true, function () { ta.value = t; it.draft = t; call('cm_set', { id: it.id, draft: t }); ol.querySelectorAll('.cm-opt').forEach(function (x) { x.setAttribute('aria-pressed', String(x === o)); }); go(t); });
          o.className = 'cm-opt'; o.setAttribute('aria-pressed', String(t === ta.value)); ol.appendChild(o);
        });
        c.appendChild(ol);
      }
      b.appendChild(btn(ig ? 'コピーしてIGで開く' : 'コピー', false, function () { go(ta.value); }));
      b.appendChild(ok);
      b.appendChild(btn(it.kind === 'bot' ? '非表示にした' : '返さない', true, function () { setStatus(it, 'hidden'); }));
      if (it.test) b.appendChild(btn('🗑 テストを消す', true, function () { call('cm_set', { id: it.id, del: true }).then(function () { toast('テストを消しました'); load(); }); }));
      c.appendChild(b);
    } else {
      var t = it.status === 'hidden' ? '返さない（非表示）' : it.by === 'auto' ? 'Instagram で返信ずみ' : '返信した';
      c.appendChild(el('p', 'cm-done', '✓ ' + t + (it.reply ? '：「' + it.reply + '」' : it.draft && it.status === 'done' ? '：「' + it.draft + '」' : '')));
      var bb = el('div', 'cm-btns'); bb.appendChild(btn('未対応にもどす', true, function () { setStatus(it, 'open'); }));
      if (it.test) bb.appendChild(btn('🗑 テストを消す', true, function () { call('cm_set', { id: it.id, del: true }).then(function () { toast('テストを消しました'); load(); }); }));
      c.appendChild(bb);
    }
    return c;
  }
  function setStatus(it, st, draft) {
    var body = { id: it.id, status: st }; if (typeof draft === 'string') body.draft = draft;
    call('cm_set', body).then(function (o) { if (o.item) { Object.assign(it, o.item); data.open = data.items.filter(function (x) { return x.status === 'open'; }).length; if (st !== 'open') nextId = it.id; render(); toast(st === 'open' ? '未対応にもどしました' : '済みにしました'); } });
  }

  function render() {
    box.replaceChildren(); box.hidden = false; gate.hidden = true;
    // 1段目：IG / X の切りかえ ＋ 説明書へ（作業画面には説明を置かない）
    var bar = el('div', 'cm-bar'), seg = el('div', 'cm-seg');
    var nOpen = function (p) { return data.items.filter(function (i) { return (i.pf || 'ig') === p && i.status === 'open'; }).length; };
    var xn = nOpen('x');
    [['ig', 'Instagram ' + nOpen('ig')], ['x', 'X' + (xn ? ' ' + xn : '')]].forEach(function (x) {
      var b = btn(x[1], false, function () { pf = x[0]; try { localStorage.setItem('cm-pf', pf); } catch (e) {} render(); });
      b.className = ''; b.setAttribute('aria-pressed', String(pf === x[0])); seg.appendChild(b);
    });
    bar.appendChild(seg);
    var gl = el('a', 'cm-guide', '📖 説明書'); gl.href = GUIDE; bar.appendChild(gl);
    box.appendChild(bar);
    if (pf === 'x') { renderX(); return; }
    var items = data.items.filter(function (i) { return (i.pf || 'ig') === 'ig'; }), open = nOpen('ig');
    var top = el('div', 'cm-top'), big = el('div', 'cm-big', '未対応 ' + open + '件');
    big.appendChild(el('small', '', '最終 ' + (data.last ? ago(new Date(data.last).toISOString()) : 'まだ')));
    top.appendChild(big);
    var run = btn('↻ いま集める', true, function () { run.disabled = true; run.textContent = '集めています…'; call('cm_run').then(function () { load(); }, function () { load(); }); });
    top.appendChild(run); box.appendChild(top);
    if (!data.ig) box.appendChild(el('div', 'cm-alert', 'Instagram がまだつながっていません。管理ページの「Instagram 取り込み」でトークンを入れてください。'));
    if (data.err) box.appendChild(el('div', 'cm-alert', errText(data.err)));
    var tabs = el('div', 'cm-tabs');
    [['open', '未対応'], ['done', '返信ずみ'], ['hidden', '返さない']].forEach(function (x) {
      var n = items.filter(function (i) { return i.status === x[0]; }).length;
      var b = btn(x[1] + ' ' + n, false, function () { tab = x[0]; kf = ''; render(); }); b.className = ''; b.setAttribute('aria-pressed', String(tab === x[0])); tabs.appendChild(b);
    });
    box.appendChild(tabs);
    // 種類ごとのしぼりこみ（急ぐ種類が左）
    var cnt = {}; items.forEach(function (i) { if (i.status === tab && i.kind) cnt[i.kind] = (cnt[i.kind] || 0) + 1; });
    if (kf && !cnt[kf]) kf = '';
    var ks = Object.keys(cnt).sort(function (a, b) { return (PRI[a] || 3) - (PRI[b] || 3) || cnt[b] - cnt[a]; });
    if (ks.length > 1) {
      var sum = el('div', 'cm-sum'), all = btn('すべて', false, function () { kf = ''; render(); }); all.className = ''; all.setAttribute('aria-pressed', String(!kf)); sum.appendChild(all);
      ks.forEach(function (k) { var x = btn((tab === 'open' ? DOT[PRI[k] || 3] + ' ' : '') + (KIND[k] || k) + ' ' + cnt[k], false, function () { kf = kf === k ? '' : k; render(); }); x.className = ''; x.setAttribute('aria-pressed', String(kf === k)); sum.appendChild(x); });
      box.appendChild(sum);
    }
    var list = el('div', 'cm-list'), its = items.filter(function (i) { return i.status === tab && (!kf || i.kind === kf); });
    // 未対応は 優先（🔴→🟡→🟢→業者）→ 古い順（待たせている人から）
    if (tab === 'open') its = its.slice().sort(function (a, b) { return pri(a) - pri(b) || Date.parse(a.at) - Date.parse(b.at); });
    its.forEach(function (i) { list.appendChild(card(i)); });
    if (!its.length) list.appendChild(el('div', 'cm-empty', tab === 'open' ? '🎉 未対応のコメントはありません' : 'まだありません'));
    box.appendChild(list);
    testBtn();
    // 「返信した」のあと、次のカードを画面の上へ
    if (nextId && tab === 'open') { var f = list.querySelector('.cm-card'); if (f && f.scrollIntoView) f.scrollIntoView({ block: 'start', behavior: 'smooth' }); }
    nextId = '';
  }
  // テスト用コメントを3件（いま見ている IG / X に）
  function testBtn() {
    var tb = btn('🧪 テストを3件たす', true, function () { tb.disabled = true; call('cm_test', { pf: pf, n: 3 }).then(function () { tab = 'open'; kf = ''; toast('テスト用コメントを足しました'); load(); }); });
    tb.classList.add('cm-testbtn'); box.appendChild(tb);
  }
  // X：API は有料なので集めない。通知を開き、型を押してコピー → X で貼って返す
  var XL = { en: '🇬🇧 English', ja: '🇯🇵 日本語', ko: '🇰🇷 한국어' };
  function renderX() {
    var top = el('div', 'cm-top');
    top.appendChild(el('div', 'cm-big', 'X'));
    var a = el('a', 'gate-btn', '𝕏 通知を開く'); a.href = 'https://x.com/notifications/mentions'; a.target = '_blank'; a.rel = 'noopener'; top.appendChild(a);
    box.appendChild(top);
    var xs = data.items.filter(function (i) { return i.pf === 'x' && i.status === 'open'; }).sort(function (a, b) { return pri(a) - pri(b) || Date.parse(a.at) - Date.parse(b.at); });
    if (xs.length) { var xlst = el('div', 'cm-list'); xs.forEach(function (i) { xlst.appendChild(card(i)); }); box.appendChild(xlst); }
    var lg = el('div', 'cm-tabs');
    Object.keys(XL).forEach(function (k) { var b = btn(XL[k], false, function () { xl = k; xo = null; try { localStorage.setItem('cm-xl', k); } catch (e) {} render(); }); b.className = ''; b.setAttribute('aria-pressed', String(xl === k)); lg.appendChild(b); });
    box.appendChild(lg);
    var sum = el('div', 'cm-sum');
    Object.keys(KIND).filter(function (k) { return k !== 'bot'; }).sort(function (a, b) { return (PRI[a] || 3) - (PRI[b] || 3); }).forEach(function (k) {
      var b = btn(KIND[k], false, function () { xk = k; xo = null; render(); }); b.className = ''; b.setAttribute('aria-pressed', String(xk === k)); sum.appendChild(b);
    });
    box.appendChild(sum);
    if (!xo) { box.appendChild(el('div', 'cm-empty', '…')); loadX(); return; }
    if (!xo.length) { box.appendChild(el('div', 'cm-empty', '候補を読みこめませんでした')); testBtn(); return; }
    var ol = el('div', 'cm-opts');
    xo.forEach(function (t) {
      var o = btn(t, true, function () {
        (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { toast('コピーしました'); }, function () { toast('コピーできませんでした'); });
        var r = xrec(); r.unshift(t); try { localStorage.setItem(XR(), JSON.stringify(r.slice(0, 12))); } catch (e) {}
        o.setAttribute('aria-pressed', 'true'); setTimeout(function () { xo = null; if (pf === 'x') render(); }, 900);
      });
      o.className = 'cm-opt'; o.setAttribute('aria-pressed', 'false'); ol.appendChild(o);
    });
    box.appendChild(ol);
    testBtn();
  }
  // この端末で最近コピーした文（言語・種類ごと）。サーバーはこれと部品がかぶらない候補を返す
  function XR() { return 'cm-xrec-' + xl + '-' + xk; }
  function xrec() { try { return JSON.parse(localStorage.getItem(XR()) || '[]'); } catch (e) { return []; } }
  function loadX() {
    call('cm_opts', { lang: xl, kind: xk, recent: xrec() }).then(function (o) { xo = (o && o.opts) || []; }, function () { xo = []; }).then(function () { if (pf === 'x') render(); });
  }
  function load() {
    call('cm_list').then(function (o) {
      if (o.error === 'forbidden') { box.hidden = true; gate.hidden = false; gate.replaceChildren(el('p', 'gate-msg', 'このページは管理者だけが使えます。')); return; }
      if (o.error) { gate.hidden = false; gate.replaceChildren(el('p', 'gate-msg', '読みこめませんでした（' + o.error + '）。')); return; }
      // 書いている途中の下書きは消さない
      var typing = document.activeElement && document.activeElement.classList.contains('cm-draft');
      var all = o.items || []; o.items = all.filter(function (i) { return i.test || Date.parse(i.at) >= CM_FROM; }); past = all.length - o.items.length;
      o.open = o.items.filter(function (i) { return i.status === 'open'; }).length;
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
