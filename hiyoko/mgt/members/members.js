/* HIYOKO 会員管理（2026-12-04）。一覧・役割・一時停止・削除・招待コード。
   判定はサーバー（hibiki-sync の /hiyoko/*、このリポジトリの hibiki/worker/hiyoko.js）。画面の出しわけは見た目だけ。
   文言は下の W（日本語 → [英語, 韓国語]）で表示言語に合わせる。 */
(function () {
  'use strict';
  var API = 'https://hibiki-sync.jaykim-can.workers.dev/hiyoko/';
  var SITE = 'https://towananika.github.io/hiyoko/join/';
  var W = {
    'すべて': ['All', '전체'], '管理者': ['Admin', '관리자'], '関係者': ['Member', '관계자'], 'オーナー': ['Owner', '오너'], 'AI': ['AI', 'AI'],
    '停止中': ['Paused', '정지 중'], '名前': ['Name', '이름'], '役割': ['Role', '역할'], '登録': ['Joined', '등록'], '最終ログイン': ['Last login', '마지막 로그인'],
    '招待': ['Invite', '초대'], '手動': ['Added', '수동'], 'きょう': ['Today', '오늘'], 'きのう': ['Yesterday', '어제'], '日前': [' days ago', '일 전'], 'まだ': ['Never', '아직'],
    '止める': ['Pause', '정지'], '再開': ['Resume', '재개'], '削除': ['Remove', '삭제'], '追加': ['Add', '추가'], 'メールアドレス': ['Email address', '이메일 주소'],
    '名前・メールで検索': ['Search name or email', '이름·이메일 검색'], 'いません': ['No one', '없음'],
    '招待コード': ['Invite code', '초대 코드'], '受付中': ['Open', '접수 중'], '期限切れ': ['Expired', '기한 만료'], '上限に達しました': ['Limit reached', '상한 도달'], '受付停止中': ['Closed', '접수 정지'],
    '期限': ['Expires', '기한'], 'なし': ['None', '없음'], '回数': ['Uses', '횟수'], '回': ['', '회'], '日': [' days', '일'], '使った人': ['Joined with it', '사용한 사람'],
    'リンクをコピー': ['Copy link', '링크 복사'], 'コピーしました': ['Copied', '복사했습니다'], '受付を止める': ['Close', '접수 정지'], '新しいコードを作る': ['New code', '새 코드 만들기'],
    '変更の記録': ['Change log', '변경 기록'], 'まだありません': ['None yet', '아직 없습니다'],
    '関係者にした': ['added as member', '관계자로 추가'], '関係者から外した': ['removed', '삭제'], '管理者にした': ['made admin', '관리자로 지정'], '管理者から戻した': ['made member', '관계자로 되돌림'],
    '止めた': ['paused', '정지'], '再開した': ['resumed', '재개'],
    '権限がありません': ['Not allowed', '권한이 없습니다'], 'オーナーは変えられません': ["The owner can't be changed", '오너는 바꿀 수 없습니다'], '自分は変えられません': ["You can't change yourself", '자신은 바꿀 수 없습니다'],
    'メールの形がちがいます': ['Invalid email', '이메일 형식이 다릅니다'], '人数が多すぎます': ['Too many people', '인원이 너무 많습니다'], 'ログインし直してください': ['Please log in again', '다시 로그인해 주세요'], 'エラー': ['Error', '오류'],
    'を止めますか？（あとで再開できます）': ['— pause? (You can resume later)', '을(를) 정지할까요? (나중에 재개 가능)'],
    'を削除しますか？': ['— remove?', '을(를) 삭제할까요?'],
    'を管理者にしますか？': ['— make admin?', '을(를) 관리자로 할까요?'], 'を関係者に戻しますか？': ['— make member?', '을(를) 관계자로 되돌릴까요?'],
    '今のコードは使えなくなります。作りますか？': ['The current code will stop working. Make a new one?', '지금 코드는 쓸 수 없게 됩니다. 만들까요?'],
    '新しい登録の受付を止めますか？': ['Stop accepting new sign-ups?', '새 등록 접수를 멈출까요?'],
    'このページは管理者だけが使えます。': ['Admins only.', '관리자만 쓸 수 있습니다.'], 'Googleでログイン': ['Log in with Google', 'Google로 로그인'],
    'は管理者ではありません。': ['is not an admin.', '은(는) 관리자가 아닙니다.'], '確認しています…': ['Checking…', '확인 중…'],
    'とわなにか全体': ['All of Towananika', '토와나니카 전체'], '全プロジェクト': ['All projects', '모든 프로젝트'], '来たサイト': ['Sites', '방문한 사이트'], '役割を変える': ['Change roles', '역할 변경'],
    '選ぶ': ['Choose', '선택'], '九つの光': ['Nine Lights', '아홉 개의 빛'], 'トライアスロン': ['Triathlon', '트라이애슬론'], 'ひびき': ['Hibiki', '히비키'], 'ログイン': ['Login', '로그인'], '言語': ['Language', '언어'], '道具': ['Tools', '도구'],
    'すべてのプロジェクトで': ['In all projects:', '모든 프로젝트에서'], 'にしますか？': ['— apply?', '(으)로 할까요?'],
    'サーバーにつながりませんでした。少し待ってから開き直してください。': ['Could not reach the server. Please reopen in a moment.', '서버에 연결하지 못했습니다. 잠시 후 다시 열어 주세요.']
  };
  function lang() { return window.HyLang ? window.HyLang.cur() : 'ja'; }
  function t(s) { var l = lang(), v = W[s]; return l === 'ja' || !v ? s : v[l === 'en' ? 0 : 1]; }
  var ERR = { forbidden: '権限がありません', owner: 'オーナーは変えられません', self: '自分は変えられません', bad_email: 'メールの形がちがいます', too_many: '人数が多すぎます', login: 'ログインし直してください' };
  function err(e) { return t(ERR[e] || 'エラー'); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function btn(text, ghost) { var b = el('button', 'gate-btn' + (ghost ? ' ghost' : ''), t(text)); b.type = 'button'; return b; }
  function loc() { var l = lang(); return l === 'en' ? 'en-US' : l === 'ko' ? 'ko-KR' : 'ja-JP'; }
  function date(ms) { return ms ? new Date(ms).toLocaleDateString(loc()) : '—'; }
  function ago(ms) {
    if (!ms) return t('まだ');
    var d0 = new Date(); d0.setHours(0, 0, 0, 0);
    var n = Math.ceil((d0 - ms) / 86400000);
    if (n <= 0) return t('きょう'); if (n === 1) return t('きのう');
    return n + t('日前');
  }
  function call(action, data) {
    return window.triToken().then(function (tk) {
      return fetch(API + action, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: JSON.stringify(data || {}) });
    }).then(function (r) { return r.json().catch(function () { return { error: 'http' + r.status }; }); });
  }

  var gate = document.getElementById('gate'), root = document.getElementById('mb'), S = null, F = 'all', Q = '', done = false;
  function say(html) { gate.innerHTML = html; gate.hidden = false; root.hidden = true; }

  // 一覧の行：人とAIをいっしょに
  function rows() {
    var out = [], seen = {};
    (S.owners || []).forEach(function (e) { seen[e] = 1; out.push({ email: e, name: S.names[e] || '', role: 'owner', info: S.minfo[e] || {} }); });
    S.members.forEach(function (e) {
      if (seen[e]) return;
      out.push({ email: e, name: S.names[e] || '', role: S.admins.indexOf(e) >= 0 ? 'admin' : 'member', info: S.minfo[e] || {}, paused: S.paused.indexOf(e) >= 0 });
    });
    S.ais.forEach(function (a) { out.push({ ai: a, name: a.name, email: '', role: 'ai', info: { at: a.at, last: a.last } }); });
    return out;
  }
  var ROLE = { owner: 'オーナー', admin: '管理者', member: '関係者', ai: 'AI' };
  var ORDER = { owner: 0, admin: 1, member: 2, ai: 3 };
  function match(r) {
    if (F === 'paused' ? !r.paused : F !== 'all' && r.role !== F) return false;
    if (!Q) return true;
    return (r.name + ' ' + r.email).toLowerCase().indexOf(Q) >= 0;
  }
  // 自分が触ってよい行か
  function canTouch(r) {
    if (r.role === 'owner' || r.email === S.me) return false;
    if (r.role === 'admin' && S.rank < 4) return false;
    return true;
  }
  function run(p, b) { if (b) b.disabled = true; return p.then(function (o) { if (o.error) { window.alert(err(o.error)); if (b) b.disabled = false; } else load(); return o; }); }

  function drawFilters(all) {
    var box = el('div', 'cm-tabs mb-tabs');
    [['all', 'すべて'], ['admin', '管理者'], ['member', '関係者'], ['ai', 'AI'], ['paused', '停止中'], ['tw', 'とわなにか全体']].forEach(function (f) {
      var n = all.filter(function (r) { return f[0] === 'all' ? true : f[0] === 'paused' ? r.paused : f[0] === 'admin' ? r.role === 'admin' || r.role === 'owner' : r.role === f[0]; }).length;
      if (f[0] === 'paused' && !n) return;
      if (f[0] === 'tw') { if (S.rank < 4) return; n = TW ? Object.keys(TW.people).length : '…'; }
      var b = el('button'); b.type = 'button'; b.setAttribute('aria-pressed', F === f[0] ? 'true' : 'false');
      b.appendChild(document.createTextNode(t(f[1]) + ' ')); b.appendChild(el('b', '', String(n)));
      b.onclick = function () { F = f[0]; if (F === 'tw') loadTw(); draw(); };
      box.appendChild(b);
    });
    return box;
  }
  function drawTools() {
    var box = el('div', 'mb-tools');
    var q = el('input'); q.type = 'search'; q.placeholder = t('名前・メールで検索'); q.setAttribute('aria-label', t('名前・メールで検索')); q.value = Q;
    q.oninput = function () { Q = q.value.trim().toLowerCase(); drawList(); };
    var f = el('form', 'mb-add'), m = el('input'); m.type = 'email'; m.required = true; m.autocomplete = 'off'; m.placeholder = t('メールアドレス'); m.setAttribute('aria-label', t('メールアドレス'));
    var b = btn('追加'); b.type = 'submit'; f.appendChild(m); f.appendChild(b);
    f.onsubmit = function (e) { e.preventDefault(); var v = m.value.trim(); if (v) run(call('member', { email: v, on: true }), b); };
    box.appendChild(q); box.appendChild(f);
    return box;
  }
  function roleCell(r) {
    var td = el('td', 'mb-role');
    if (S.rank >= 4 && (r.role === 'admin' || r.role === 'member') && r.email !== S.me && !r.paused) {
      var s = el('select'); s.setAttribute('aria-label', t('役割'));
      ['admin', 'member'].forEach(function (k) { var o = el('option', '', t(ROLE[k])); o.value = k; if (k === r.role) o.selected = true; s.appendChild(o); });
      s.onchange = function () {
        var on = s.value === 'admin';
        if (!window.confirm((r.name || r.email) + ' ' + t(on ? 'を管理者にしますか？' : 'を関係者に戻しますか？'))) { s.value = r.role; return; }
        run(call('admin', { email: r.email, on: on }), s);
      };
      td.appendChild(s);
    } else td.appendChild(el('span', 'mb-chip mb-' + r.role, t(ROLE[r.role])));
    if (r.paused) td.appendChild(el('span', 'mb-chip mb-paused', t('停止中')));
    return td;
  }
  // とわなにか全体（オーナーだけ）：全サイトのメンバーを1人1行、プロジェクトごとの役割
  var TW = null;
  var PJ = { hiyoko: 'HIYOKO', nacha: 'NACHA', remitech: 'REMITECH', reel: 'REEL', yuyu: 'YUYU', triathlon: '九つの光', 'triathlon-game': 'トライアスロン', hibiki: 'ひびき', lang: '言語', uso: 'USO', drive: 'DRIVE', tool: '道具', login: 'ログイン' };
  function loadTw() { return call('pp_list').then(function (o) { if (!o.error) { TW = o; if (F === 'tw') draw(); } }); }
  function twSel(cur, cb, first) {
    var s = el('select'); (first ? [['?', first]] : []).concat([['', 'なし'], ['member', '関係者'], ['admin', '管理者']]).forEach(function (r) {
      var o = el('option', '', t(r[1])); o.value = r[0]; if (r[0] === cur) o.selected = true; s.appendChild(o);
    });
    s.onchange = function () { cb(s); }; return s;
  }
  function twRole(email, project, role, s) {
    s.disabled = true;
    call('pp_role', { email: email, project: project, role: role }).then(function (o) { if (o.error) { window.alert(err(o.error)); s.disabled = false; return; } TW.roles = o.roles; load(); draw(); });
  }
  function drawTw(wrap) {
    if (!TW) { wrap.appendChild(el('p', 'mb-empty', t('確認しています…'))); return; }
    var list = Object.keys(TW.people).map(function (e) { var p = TW.people[e]; return { email: e, name: p.name || '', last: p.last || 0, sites: p.sites || {}, roles: TW.roles[e] || {} }; })
      .filter(function (r) { return !Q || (r.name + ' ' + r.email).toLowerCase().indexOf(Q) >= 0; })
      .sort(function (a, b) { return b.last - a.last; });
    if (!list.length) { wrap.appendChild(el('p', 'mb-empty', t('いません'))); return; }
    var box = el('div', 'tw-list');
    list.forEach(function (r) {
      var own = (TW.owners || []).indexOf(r.email) >= 0;
      var d = el('details', 'tw-row'), sm = el('summary'), n = el('div', 'mb-name');
      n.appendChild(el('b', '', r.name || r.email.split('@')[0])); n.appendChild(el('small', '', r.email));
      var chips = el('div', 'tw-chips');
      if (own) chips.appendChild(el('span', 'mb-chip mb-owner', t('オーナー')));
      Object.keys(r.roles).forEach(function (k) { if (PJ[k] && r.roles[k]) chips.appendChild(el('span', 'mb-chip ' + (r.roles[k] === 'admin' ? 'mb-admin' : ''), t(PJ[k]) + ' · ' + t(ROLE[r.roles[k]]))); });
      var sites = el('div', 'tw-sites'); Object.keys(r.sites).forEach(function (k) { sites.appendChild(el('span', 'tw-site', t(PJ[k] || k))); });
      var last = el('div', 'mb-last'); last.setAttribute('data-h', t('最終ログイン')); last.textContent = ago(r.last);
      sm.appendChild(n); sm.appendChild(chips); sm.appendChild(sites); sm.appendChild(last); d.appendChild(sm);
      if (!own) {
        var ed = el('div', 'tw-ed');
        var all = el('label', 'mb-sel tw-all'); all.appendChild(el('span', '', t('全プロジェクト')));
        all.appendChild(twSel('?', function (s) {
          if (s.value === '?') return;
          if (!window.confirm((r.name || r.email) + ' — ' + t('すべてのプロジェクトで') + ' ' + t(s.value ? ROLE[s.value] : 'なし') + ' ' + t('にしますか？'))) { s.value = '?'; return; }
          twRole(r.email, 'all', s.value, s);
        }, t('選ぶ')));
        ed.appendChild(all);
        (TW.projects || []).forEach(function (pj) {
          var w = el('label', 'mb-sel'); w.appendChild(el('span', '', t(PJ[pj] || pj)));
          w.appendChild(twSel(r.roles[pj] || '', function (s) { twRole(r.email, pj, s.value, s); }));
          ed.appendChild(w);
        });
        d.appendChild(ed);
      }
      box.appendChild(d);
    });
    wrap.appendChild(box);
  }
  function drawList() {
    var list = rows().filter(match).sort(function (a, b) { return (ORDER[a.role] - ORDER[b.role]) || ((b.info.last || 0) - (a.info.last || 0)); });
    var wrap = document.getElementById('mb-list'); wrap.replaceChildren();
    if (F === 'tw') { drawTw(wrap); return; }
    if (!list.length) { wrap.appendChild(el('p', 'mb-empty', t('いません'))); return; }
    var tb = el('table', 'mb-tbl'), th = el('thead'), hr = el('tr');
    ['名前', '役割', '登録', '最終ログイン', ''].forEach(function (h) { hr.appendChild(el('th', '', h ? t(h) : '')); });
    th.appendChild(hr); tb.appendChild(th);
    var body = el('tbody');
    list.forEach(function (r) {
      var tr = el('tr', r.paused ? 'is-paused' : '');
      var n = el('td', 'mb-name'); n.appendChild(el('b', '', r.name || (r.email ? r.email.split('@')[0] : '—')));
      if (r.email) n.appendChild(el('small', '', r.email));
      var j = el('td', 'mb-at'); j.setAttribute('data-h', t('登録'));
      j.appendChild(el('span', '', date(r.info.at)));
      if (r.info.via) j.appendChild(el('small', '', t(r.info.via === 'invite' ? '招待' : '手動')));
      var l = el('td', 'mb-last'); l.setAttribute('data-h', t('最終ログイン')); l.textContent = ago(r.info.last);
      var a = el('td', 'mb-acts');
      if (r.role === 'ai') {
        var d0 = btn('削除', true); d0.onclick = function () { if (window.confirm(r.name + ' ' + t('を削除しますか？'))) run(call('ai_off', { id: r.ai.id }), d0); }; a.appendChild(d0);
      } else if (canTouch(r)) {
        var p = btn(r.paused ? '再開' : '止める', true);
        p.onclick = function () { if (r.paused || window.confirm((r.name || r.email) + ' ' + t('を止めますか？（あとで再開できます）'))) run(call('pause', { email: r.email, on: !r.paused }), p); };
        var d = btn('削除', true); d.classList.add('mb-del');
        d.onclick = function () { if (window.confirm((r.name || r.email) + ' ' + t('を削除しますか？'))) run(call('member', { email: r.email, on: false }), d); };
        a.appendChild(p); a.appendChild(d);
      }
      tr.appendChild(n); tr.appendChild(roleCell(r)); tr.appendChild(j); tr.appendChild(l); tr.appendChild(a);
      body.appendChild(tr);
    });
    tb.appendChild(body); wrap.appendChild(tb);
  }
  function drawInvite() {
    var box = el('section', 'mb-inv'), inv = S.inv;
    box.appendChild(el('h2', '', '🎟 ' + t('招待コード')));
    var card = el('div', 'mb-card');
    if (inv) {
      var top = el('div', 'mb-inv-top');
      top.appendChild(el('b', 'mb-code', inv.code));
      var st = !inv.open ? (inv.max && inv.used >= inv.max ? '上限に達しました' : '期限切れ') : '受付中';
      top.appendChild(el('span', 'mb-chip ' + (inv.open ? 'mb-open' : 'mb-paused'), t(st)));
      card.appendChild(top);
      var facts = el('dl', 'mb-facts');
      [[t('期限'), inv.exp ? date(inv.exp) : t('なし')], [t('回数'), inv.used + (inv.max ? ' / ' + inv.max : '') + t('回')]].forEach(function (f) {
        var d = el('div'); d.appendChild(el('dt', '', f[0])); d.appendChild(el('dd', '', f[1])); facts.appendChild(d);
      });
      var who = S.members.filter(function (e) { var i = S.minfo[e]; return i && i.via === 'invite' && i.at >= inv.at; }).map(function (e) { return S.names[e] || e.split('@')[0]; });
      who = who.concat(S.ais.filter(function (a) { return a.at >= inv.at; }).map(function (a) { return a.name; }));
      var d2 = el('div'); d2.appendChild(el('dt', '', t('使った人'))); d2.appendChild(el('dd', '', who.length ? who.join('、') : '—')); facts.appendChild(d2);
      card.appendChild(facts);
      var acts = el('div', 'mb-row');
      if (inv.open) {
        var c = btn('リンクをコピー');
        c.onclick = function () { var u = SITE + '#' + inv.code; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(function () { c.textContent = t('コピーしました'); }, function () { window.prompt('', u); }); };
        acts.appendChild(c);
      }
      var off = btn('受付を止める', true);
      off.onclick = function () { if (window.confirm(t('新しい登録の受付を止めますか？'))) run(call('invite', { off: true }), off); };
      acts.appendChild(off); card.appendChild(acts);
    } else {
      var top0 = el('div', 'mb-inv-top'); top0.appendChild(el('b', 'mb-code mb-none', '—')); top0.appendChild(el('span', 'mb-chip mb-paused', t('受付停止中'))); card.appendChild(top0);
    }
    // 新しいコード：期限と回数を選んで作る
    var f = el('div', 'mb-row mb-make');
    function sel(label, opts, def) {
      var w = el('label', 'mb-sel'); w.appendChild(el('span', '', label));
      var s = el('select'); opts.forEach(function (o) { var op = el('option', '', o[1]); op.value = o[0]; if (o[0] === def) op.selected = true; s.appendChild(op); });
      w.appendChild(s); return w;
    }
    var ex = sel(t('期限'), [['1', '1' + t('日')], ['7', '7' + t('日')], ['30', '30' + t('日')], ['0', t('なし')]], '7');
    var mx = sel(t('回数'), [['1', '1' + t('回')], ['5', '5' + t('回')], ['10', '10' + t('回')], ['30', '30' + t('回')], ['0', t('なし')]], '5');
    var mk = btn('新しいコードを作る');
    mk.onclick = function () {
      if (inv && inv.open && !window.confirm(t('今のコードは使えなくなります。作りますか？'))) return;
      run(call('invite', { days: +ex.querySelector('select').value, max: +mx.querySelector('select').value }), mk);
    };
    f.appendChild(ex); f.appendChild(mx); f.appendChild(mk); card.appendChild(f);
    box.appendChild(card);
    return box;
  }
  var WHAT = { 'member+': '関係者にした', 'member-': '関係者から外した', 'admin+': '管理者にした', 'admin-': '管理者から戻した', 'pause+': '止めた', 'pause-': '再開した' };
  function drawLog() {
    var d = el('details', 'fold mb-log'); d.appendChild(el('summary', '', t('変更の記録')));
    var ul = el('ul');
    if (!S.log.length) ul.appendChild(el('li', '', t('まだありません')));
    S.log.slice(0, 50).forEach(function (x) {
      var li = el('li'); li.appendChild(el('time', '', new Date(x.at).toLocaleString(loc())));
      li.appendChild(document.createTextNode(' ' + (S.names[x.by] || x.by.split('@')[0]) + ' → ' + (S.names[x.email] || x.email) + ' : ' + t(WHAT[x.what] || x.what)));
      ul.appendChild(li);
    });
    d.appendChild(ul); return d;
  }
  function draw() {
    if (!S) return;
    var all = rows();
    root.replaceChildren(drawFilters(all), drawTools(), el('div', 'mb-list'), drawInvite(), drawLog());
    root.children[2].id = 'mb-list';
    drawList();
  }
  function load() {
    return call('list').then(function (o) {
      if (o.error) { window.alert(err(o.error)); return; }
      S = { members: o.members || [], admins: o.admins || [], names: o.names || {}, ais: o.ais || [], minfo: o.minfo || {}, paused: o.paused || [],
        inv: o.inv || null, log: o.log || [], rank: o.rank || 3, me: o.me || '', owners: (o.owners || []).filter(function (e) { return (o.members || []).indexOf(e) >= 0 || e === o.me; }) };
      draw();
    });
  }
  function on(u) {
    if (!u) { done = false; say('<p class="gate-msg">' + t('このページは管理者だけが使えます。') + '</p><button type="button" class="gate-btn" data-login>' + t('Googleでログイン') + '</button>');
      gate.querySelector('[data-login]').onclick = function () { window.triLogin && window.triLogin('google'); }; return; }
    if (done) return;
    say('<p class="gate-msg">' + t('確認しています…') + '</p>');
    call('list').then(function (o) {
      if (o.error === 'forbidden') { var p = el('p', 'gate-msg', u.email + ' ' + t('は管理者ではありません。')); gate.replaceChildren(p); return; }
      if (o.error) { say('<p class="gate-msg">' + err(o.error) + '</p>'); return; }
      done = true; gate.hidden = true; root.hidden = false; load();
    }).catch(function () { say('<p class="gate-msg">' + t('サーバーにつながりませんでした。少し待ってから開き直してください。') + '</p>'); });
  }
  document.addEventListener('hy-lang', draw);
  say('<p class="gate-msg">' + t('確認しています…') + '</p>');
  document.addEventListener('tri-user', function (e) { on(e.detail); });
  import('/triathlon/login/auth.js?v=0.28').then(function () { if (window.TRI_USER !== undefined) on(window.TRI_USER); })
    .catch(function () { say('<p class="gate-msg">' + t('エラー') + '</p>'); });
})();
