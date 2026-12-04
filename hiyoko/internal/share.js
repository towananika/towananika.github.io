/* HIYOKO 社内資料の「共有」（2026-12-04、Google ドキュメントの共有と同じ形）。
   管理者：右上の「共有」→ 関係者を選んで 閲覧者／編集者、全体の範囲（関係者全員／管理者だけ／追加した人だけ）、リンクのコピー。
   編集者：「更新」で資料のファイル（JSON／HTML）を上書き。判定はサーバー（hibiki/worker/hiyoko.js の share_get / share_set / put）。
   使い方：社内資料のページ（<div id="gate" data-doc="…">）に <script src="…/share.js" defer> を置くだけ。 */
(function () {
  'use strict';
  var API = 'https://hibiki-sync.jaykim-can.workers.dev/hiyoko/';
  var gate = document.getElementById('gate'); if (!gate) return;
  var id = gate.getAttribute('data-doc'); if (!id) return;
  var W = {
    '共有': ['Share', '공유'], '更新': ['Update', '업데이트'], 'を共有': ['Share', '공유'], 'ユーザーを追加': ['Add people', '사용자 추가'],
    '閲覧者': ['Viewer', '뷰어'], '編集者': ['Editor', '편집자'], 'アクセスを削除': ['Remove access', '액세스 삭제'], '追加': ['Add', '추가'],
    'アクセスできるユーザー': ['People with access', '액세스 권한이 있는 사용자'], '一般的なアクセス': ['General access', '일반 액세스'],
    '関係者全員': ['All members', '관계자 전원'], '管理者だけ': ['Admins only', '관리자만'], '追加した人だけ': ['Only people added', '추가한 사람만'],
    'リンクをコピー': ['Copy link', '링크 복사'], 'コピーしました': ['Copied', '복사했습니다'], '完了': ['Done', '완료'],
    '管理者': ['Admin', '관리자'], 'オーナー': ['Owner', '오너'], '関係者を選ぶ': ['Choose a member', '관계자 선택'],
    '更新しました': ['Updated', '업데이트했습니다'], '更新できませんでした': ['Could not update', '업데이트하지 못했습니다'], '保存できませんでした': ['Could not save', '저장하지 못했습니다']
  };
  function lang() { return window.HyLang ? window.HyLang.cur() : 'ja'; }
  function t(s) { var l = lang(), v = W[s]; return l === 'ja' || !v ? s : v[l === 'en' ? 0 : 1]; }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function call(action, data) {
    return window.triToken().then(function (tk) {
      return fetch(API + action, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: JSON.stringify(data || {}) });
    }).then(function (r) { return r.json().catch(function () { return { error: 'http' + r.status }; }); });
  }
  var css = el('link'); css.rel = 'stylesheet'; css.href = '/hiyoko/internal/share.css?v=sh1204'; document.head.appendChild(css);
  var bar = el('div', 'sh-bar'), h1 = document.querySelector('main h1'), mine = '', S = null, dlg = null, who = '';
  if (h1) { var head = el('div', 'sh-head'); h1.parentNode.insertBefore(head, h1); head.appendChild(h1); head.appendChild(bar); }

  function drawBar() {
    bar.replaceChildren();
    if (mine === 'edit' || mine === 'admin') {
      var up = el('label', 'gate-btn ghost sh-up'); up.appendChild(document.createTextNode('⤴ ' + t('更新')));
      var f = el('input'); f.type = 'file'; f.accept = '.html,.json,text/html,application/json'; f.hidden = true; up.appendChild(f);
      f.onchange = function () {
        var file = f.files[0]; f.value = ''; if (!file) return;
        file.text().then(function (html) { return call('put', { id: id, html: html }); }).then(function (o) {
          if (o.error) window.alert(t('更新できませんでした') + ' (' + o.error + ')'); else location.reload();
        });
      };
      bar.appendChild(up);
    }
    if (mine === 'admin') { var b = el('button', 'gate-btn sh-btn', '🔗 ' + t('共有')); b.type = 'button'; b.onclick = open; bar.appendChild(b); }
  }
  function save(data) {
    return call('share_set', Object.assign({ id: id }, data)).then(function (o) {
      if (o.error) { window.alert(t('保存できませんでした') + ' (' + o.error + ')'); return; }
      S.access = o.access; S.people = o.people; drawDlg();
    });
  }
  function roleSel(cur, withRemove) {
    var s = el('select', 'sh-role');
    [['view', '閲覧者'], ['edit', '編集者']].concat(withRemove ? [['', 'アクセスを削除']] : []).forEach(function (r) {
      var o = el('option', '', t(r[1])); o.value = r[0]; if (r[0] === cur) o.selected = true; s.appendChild(o);
    });
    return s;
  }
  function person(name, email, right) {
    var row = el('div', 'sh-p'), av = el('span', 'sh-av', (name || email || '?').slice(0, 1).toUpperCase()), tx = el('div', 'sh-pt');
    tx.appendChild(el('b', '', name || email.split('@')[0])); tx.appendChild(el('small', '', email));
    row.appendChild(av); row.appendChild(tx); row.appendChild(right); return row;
  }
  function drawDlg() {
    var box = dlg.querySelector('.sh-in'); box.replaceChildren();
    var title = (document.querySelector('main h1') || {}).textContent || id;
    box.appendChild(el('h2', '', '「' + title.replace(/^🔒\s*/, '') + '」' + t('を共有')));
    // 追加：まだ入っていない関係者だけ
    var add = el('div', 'sh-add'), ps = el('select', 'sh-who');
    var o0 = el('option', '', t('関係者を選ぶ')); o0.value = ''; ps.appendChild(o0);
    S.members.filter(function (e) { return !S.people[e] && S.admins.indexOf(e) < 0; }).forEach(function (e) {
      var o = el('option', '', (S.names[e] ? S.names[e] + '（' + e + '）' : e)); o.value = e; ps.appendChild(o);
    });
    ps.setAttribute('aria-label', t('ユーザーを追加'));
    var ar = roleSel('view'), ab = el('button', 'gate-btn', t('追加')); ab.type = 'button';
    ab.onclick = function () { if (ps.value) { ab.disabled = true; save({ email: ps.value, role: ar.value }); } };
    add.appendChild(ps); add.appendChild(ar); add.appendChild(ab); box.appendChild(add);
    // アクセスできる人
    box.appendChild(el('h3', '', t('アクセスできるユーザー')));
    var list = el('div', 'sh-list');
    S.owners.forEach(function (e) { list.appendChild(person(S.names[e] || '', e, el('span', 'sh-fix', t('オーナー')))); });
    S.admins.forEach(function (e) { list.appendChild(person(S.names[e] || '', e, el('span', 'sh-fix', t('管理者')))); });
    Object.keys(S.people).sort().forEach(function (e) {
      var s = roleSel(S.people[e], true);
      s.onchange = function () { s.disabled = true; save({ email: e, role: s.value }); };
      list.appendChild(person(S.names[e] || '', e, s));
    });
    box.appendChild(list);
    // 一般的なアクセス
    box.appendChild(el('h3', '', t('一般的なアクセス')));
    var g = el('div', 'sh-gen'), ic = el('span', 'sh-av sh-gi', S.access === 'members' ? '👥' : '🔒'), gs = el('select', 'sh-acc');
    [['members', '関係者全員'], ['admins', '管理者だけ'], ['people', '追加した人だけ']].forEach(function (a) {
      var o = el('option', '', t(a[1])); o.value = a[0]; if (a[0] === S.access) o.selected = true; gs.appendChild(o);
    });
    gs.setAttribute('aria-label', t('一般的なアクセス'));
    gs.onchange = function () { gs.disabled = true; save({ access: gs.value }); };
    g.appendChild(ic); g.appendChild(gs); box.appendChild(g);
    // 下：リンク・完了
    var foot = el('div', 'sh-foot'), cp = el('button', 'gate-btn ghost', '🔗 ' + t('リンクをコピー')), dn = el('button', 'gate-btn', t('完了'));
    cp.type = 'button'; dn.type = 'button';
    cp.onclick = function () { var u = location.href.split('#')[0]; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { cp.textContent = '✓ ' + t('コピーしました'); }, function () { window.prompt('', u); }); };
    dn.onclick = function () { dlg.close(); };
    foot.appendChild(cp); foot.appendChild(dn); box.appendChild(foot);
  }
  function open() {
    Promise.all([call('share_get', { id: id }), call('list')]).then(function (r) {
      var sg = r[0], l = r[1]; if (sg.error || l.error) return;
      S = { access: sg.access, people: sg.people || {}, members: (l.members || []).filter(function (e) { return (l.paused || []).indexOf(e) < 0; }), admins: (l.admins || []).filter(function (e) { return (l.owners || []).indexOf(e) < 0; }),
        names: l.names || {}, owners: (l.owners || []).filter(function (e) { return (l.members || []).indexOf(e) >= 0 || e === l.me; }) };
      if (!dlg) {
        dlg = el('dialog', 'sh-dlg'); dlg.appendChild(el('div', 'sh-in')); document.body.appendChild(dlg);
        dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
      }
      drawDlg(); dlg.showModal();
    });
  }
  function on(u) {
    if (!u || u.email === who) { if (!u) { who = ''; mine = ''; drawBar(); } return; }
    who = u.email;
    call('share_get', { id: id }).then(function (o) { mine = o.error ? '' : o.mine; drawBar(); });
  }
  document.addEventListener('hy-lang', function () { drawBar(); if (dlg && dlg.open) drawDlg(); });
  document.addEventListener('tri-user', function (e) { on(e.detail); });
  import('/triathlon/login/auth.js?v=0.28').then(function () { if (window.TRI_USER !== undefined) on(window.TRI_USER); }).catch(function () {});
})();
