// 投稿管理（REMITECH のデザイン。2026-12-09 remitech「管理画面に投稿管理内容は削除。レミテクに移動して」で /nacha/admin/posts/ から移した）
// 中身・データは全プロジェクト共通の /remitech/posts-core.js（NACHA は KV nin:posts-*）。言語は board-lang（日本語／한국어）
// 2026-12-08 remitech:「投稿管理画面をプロジェクトごとではなく統一」「デザやUIの雰囲気を維持しながら機能だけわかりやすく、便利に」
//   「プロジェクト選択ができて、どっちの画面でも共有され見えるように」「統一となるデザをまず、ナチャからしてみよ」
// 構成（一般的な投稿カレンダー（Buffer・Sprout・Planable）と、要るときだけ詳しく出す考え方にそろえた）:
//   上：プロジェクト（見られる人だけ）・月・SNS タブ・表示タブ（作業／一覧／管理）
//   「作業に必要なものだけを表示する。他の情報は別途タブ」（2026-12-08 remitech）→ 作業 = 今日からの日だけ、1日1行（ひらくとコピー）。
//   一覧 = 月の全部の日・数・しぼりこみ。管理 = 新しい月・取り込み・予約管理・保存の記録（書ける人だけ）
// 中身は公開リポジトリに置かない（サーバーの KV だけ）。使う文は英語だけ（2026-12-08 remitech「使うところは英語のところだけよ」）
(function () {
  var C = window.PostsCore; if (!C) return;
  var T = function (ja, ko) { return document.documentElement.lang === 'ko' ? ko : ja; };
  // 共通ログイン（オーナー）でも読めるように。NACHA・ハブのログインの鍵があればそれを先に使う（posts-core）
  C.setToken(function () { return window.triToken ? window.triToken() : ''; });
  var $ = function (id) { return document.getElementById(id); };
  var me = null, proj = 'nacha', write = false, view = 'work', names = [], sns = '', month = '', doc = null, filter = 'all', editing = null, pending = null, first = true, showPast = false, keepOpen = '', wk = '', sel = '', cache = {}, ACC = null;
  // 表示方法（2026-12-18 remitech「Aで表示方法を選べるように」）：one＝SNSごと（タブで1つ）／all＝その日の全SNSを横に並べる。端末に覚える
  // シンプルな画面（下の drawSimple）ができてからは、全SNSを並べるのは「⋯」から開いている間だけ
  var mode = 'one';
  // シンプルな画面（2026-12-29 remitech「投稿UIの改善。もっとシンプルでも見やすくする」→「カレンダーがいい。ただ、ほかの方法もいいので、選択できるようにする」）
  // form：cal カレンダー（はじめ）／list 一覧＋1日／day 1日ずつ。端末に覚える。classic＝いままでの画面を「⋯」から開いている間だけ
  var FORMS = ['cal', 'list', 'day'], form = 'cal', classic = false, opened = false, edge = 0, run = [];  // run＝カレンダーに続けて出している月（下へスクロールすると次の月を足す）
  try { if (FORMS.indexOf(localStorage.getItem('pm-form')) >= 0) form = localStorage.getItem('pm-form'); } catch (e) {}
  function isSimple() { return !classic && !(pending && pending.view); }
  var MON = new WeakMap();  // 日 → その日の入っている月（週が月をまたぐとき用）
  function mOf(day) { return MON.get(day) || (doc && doc.month) || ''; }
  // 予約済みは予約管理ボードと同じ記録（ハブの /book）を読む・書く（2026-12-09 remitech「９日投稿済みなの？」「治して」）
  var BOOK = 'https://remitech-chores.jaykim-can.workers.dev/book', R = null, BK = { slots: {}, memos: {} }, ROWS = null, BM = null;
  // REEL は IG のストーリーを別の1つ（igs）にする（2026-12-30 remitech「REELはX IG IGストーリー3つなのでのせてね」）。ほかのプロジェクトは今までどおり ig にまとめる
  var STORY = { reel: true };
  function pfOf(s) { return s === 'ig' && STORY[proj] ? ['IG'] : PF[s] || []; }
  var PF = { x: ['X'], ig: ['IG', 'IGS'], igs: ['IGS'], fb: ['FB'], tt: ['TT'], yt: ['YT'], tg: ['TG'] };
  function snsName(k) { return k === 'igs' ? T('IGストーリー', 'IG 스토리') : C.SNS[k] || k; }
  var DOWS = ['日', '月', '火', '水', '木', '金', '土'];
  var NOSHOW = /次善|プロンプト\s*[（(]?B\b|^\s*B\b|^\s*B[：:（(・ 　]|photoshop|フォトショ|ps\s*指示/i;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function toast(m) { var t = $('toast'); if (!t) return; t.firstElementChild ? t.firstElementChild.textContent = m : t.textContent = m; t.hidden = false; clearTimeout(toast.k); toast.k = setTimeout(function () { t.hidden = true; }, 1600); }
  function copy(text) { (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(function () { toast(T('コピーしました', '복사했습니다')); }, function () { var a = el('textarea'); a.value = text; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); toast(T('コピーしました', '복사했습니다')); } catch (e) {} a.remove(); }); }
  function cpBtn(label, text) { var b = el('button', 'pm-cp', label); b.type = 'button'; b.addEventListener('click', function () { copy(text); }); return b; }
  function gate(html) { var g = $('pmGate'); g.hidden = false; g.innerHTML = html; }
  var LOGIN = ' <a class="btn sm" href="/login/?next=' + encodeURIComponent(location.pathname) + '">' + T('ログイン', '로그인') + '</a> <a class="btn alt sm" href="/nacha/team/">' + T('NACHA のマイページでログイン', 'NACHA 마이페이지에서 로그인') + '</a>';
  function err(j) { return '（' + (j.error || j.status) + '）'; }
  function when(m) { var a = m.at || ''; return (a ? +a.slice(5, 7) + '/' + +a.slice(8, 10) + ' ' + a.slice(11, 16) : '') + (m.by ? '・' + m.by : ''); }
  function ym(m) { return +m.slice(0, 4) + T('年', '년 ') + Number(m.slice(5, 7)) + T('月', '월'); }

  // ---- はじめ：ログイン → 見られるプロジェクト ----
  function start() {
    C.hasLogin().then(function (ok) {
      if (!ok) { gate(T('このページは関係者だけが見られます。', '이 페이지는 관계자만 볼 수 있습니다.') + LOGIN); return; }
      C.me().then(function (j) {
        if (j.status === 401) { gate(T('ログインの期限が切れました。', '로그인 기한이 지났습니다.') + LOGIN); return; }
        if (j.status !== 200 || !j.projects || !j.projects.length) { gate(T('このページは関係者だけが見られます。', '이 페이지는 관계자만 볼 수 있습니다.')); return; }
        me = j;
        var want = (location.hash.match(/p=([a-z]+)/) || [])[1];
        proj = j.projects.some(function (p) { return p.id === want; }) ? want : j.projects.some(function (p) { return p.id === 'nacha'; }) ? 'nacha' : j.projects[0].id;
        var s = $('pmProj'); s.textContent = '';
        j.projects.forEach(function (p) { var o = el('option', null, C.PROJECTS[p.id] || p.id); o.value = p.id; s.appendChild(o); });
        s.value = proj; s.hidden = j.projects.length < 2 || window.top !== window;
        $('pmBoard').hidden = !(j.all || j.board);   // 予約管理は関係者以上（会員管理の区分も）
        drawView();
        $('pmBox').hidden = false;
        var wd = location.hash.match(/&s=([a-z]+)&d=(\d{4}-\d\d)-(\d\d)/);  // 予約管理の指示の印から、そのSNSのその日を開く（2026-12-29）
        if (wd) { wantDay = wd[2] + '-' + wd[3]; loadList(wd[1] + '-' + wd[2]); } else loadList();
        if (pending) showImport();
      }, function () { gate(T('通信できませんでした。少ししてから開き直してください。', '통신하지 못했습니다. 잠시 후 다시 열어 주세요.')); });
    });
  }
  function loadList(pick) {
    $('pmList').textContent = T('読み込み中…', '불러오는 중…');
    cache = {};
    Promise.all([C.list(proj), ACC || fetch('/remitech/posts.json', { cache: 'no-cache' }).then(function (r) { return r.json(); }).catch(function () { return {}; })]).then(function (a) {
      var j = a[0]; ACC = a[1] || {};
      write = !!j.write; if (!write && view === 'admin') view = 'work'; drawView();
      names = (j.list || []).map(function (x) { return x.name; }).sort();
      // SNS は企画のあるものに加えて、そのプロジェクトのアカウント（posts.json）も全部出す（2026-12-09 remitech「プロジェクトとSNSを選択できるように」）
      var KIND = { X: 'x', Instagram: 'ig', Facebook: 'fb', TikTok: 'tt', YouTube: 'yt', Threads: 'th', Telegram: 'tg' };
      var acc = (((ACC.channels || []).filter(function (c) { return c.id === proj; })[0] || {}).links || []).map(function (l) { return KIND[l.kind]; });
      var has = function (k) { return names.some(function (n) { return n.indexOf(k + '-') === 0; }); };
      var snsList = Object.keys(C.SNS).filter(function (k) { return has(k) || acc.indexOf(k) >= 0 || (k === 'igs' && STORY[proj]); });
      if (sns && !has(sns) && snsList.indexOf(sns) >= 0) { /* 企画のない SNS を選んだまま */ } else if (!has(sns)) sns = snsList.filter(has)[0] || snsList[0] || '';
      if (pick) { sns = pick.split('-')[0]; month = pick.slice(sns.length + 1); }
      if (snsList.indexOf(sns) < 0) sns = snsList[0] || '';
      drawSns(snsList, has);
      drawMonths();
    });
  }
  function drawView() {
    chrome();
    var v = $('pmView'); v.textContent = '';
    var tabs = [['work', T('作業', '작업')], ['all', T('一覧', '목록')]]; if (write || (me && me.all)) tabs.push(['admin', T('管理', '관리')]);
    tabs.forEach(function (x) { var b = el('button', view === x[0] ? 'on' : '', x[1]); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(view === x[0])); b.addEventListener('click', function () { view = x[0]; editing = null; drawView(); draw(); }); v.appendChild(b); });
    $('pmAll').hidden = view !== 'all'; $('pmList').hidden = view === 'admin'; $('pmAdmin').hidden = view !== 'admin'; $('pmTools').hidden = !write && !(me && me.all);
    $('pmNewBtn').hidden = $('pmFileBtn').hidden = !write;
    var mv = $('pmMode'); mv.textContent = ''; mv.hidden = view !== 'work';
    mv.appendChild(el('span', 'pm-ml', T('表示', '보기')));
    [['one', T('SNSごと', 'SNS별')], ['all', T('全SNSを並べる', '전체 SNS 나란히')]].forEach(function (x) {
      var b = el('button', mode === x[0] ? 'on' : '', x[1]); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(mode === x[0]));
      b.addEventListener('click', function () { if (mode === x[0]) return; setMode(x[0]); }); mv.appendChild(b);
    });
    if (snsNow) $('pmSns').hidden = !snsNow.list.length || (view === 'work' && mode === 'all');
  }
  function setMode(m, k) {
    mode = m;
    editing = null; keepOpen = ''; drawView();
    if (k && k !== sns) { sns = k; cache = {}; drawSns(snsNow.list, snsNow.has); drawMonths(); return; }
    if (snsNow) drawSns(snsNow.list, snsNow.has);
    if (doc) draw(); else if (view === 'work' && mode === 'all') drawAllOnly();
  }
  // 外の投稿管理（/remitech/owner/posts/）の中で開いたときは、SNS の選択は外の上の行に出す（2026-12-09 remitech「プロジェクト選択、SNS選択を作って シンプルにさせる」）
  var framed = window.top !== window, snsNow = null;
  function drawSns(list, has) {
    snsNow = { list: list, has: has };
    // SNS は外のプルダウンでなく、ここのタブで選ぶ（2026-12-18 案 A「SNS は上のタブで横に並べる」）。全SNSを並べる表示のときは出さない
    var t = $('pmSns'); t.textContent = ''; t.hidden = !list.length || (view === 'work' && mode === 'all');  // 企画のない SNS はうすく
    list.forEach(function (k) { var b = el('button', has && !has(k) ? 'na' : null, snsName(k)); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(k === sns)); b.addEventListener('click', function () { sns = k; cache = {}; drawSns(list, has); drawMonths(); }); t.appendChild(b); });
  }
  function drawMonths() {
    var s = $('pmMonth'); s.textContent = '';
    var ms = names.filter(function (n) { return n.indexOf(sns + '-') === 0; }).map(function (n) { return n.slice(sns.length + 1); }).sort().reverse();
    if (!ms.length) {
      var o = el('option', null, T('まだ登録がありません', '아직 등록이 없습니다')); o.value = ''; s.appendChild(o);
      doc = null; $('pmAlert').hidden = true; $('pmMonth').hidden = false; $('pmList').className = ''; $('pmList').style.height = ''; document.body.classList.remove('pm-screen'); $('pmStats').textContent = ''; $('pmChips').textContent = ''; $('pmSum').textContent = '';
      $('pmList').textContent = ''; $('pmList').appendChild(el('p', 'card note2', write ? T('まだ投稿の企画がありません。右上の「⋯」の「月をつくる・読み込む」から始められます。', '아직 게시물 기획이 없습니다. 오른쪽 위 「⋯」의 「달 만들기·불러오기」에서 시작할 수 있습니다.') : T('まだ投稿の企画がありません。', '아직 게시물 기획이 없습니다.')));
      if (pending && pending.view) draw();
      else if (view === 'work' && mode === 'all') drawAllOnly();
      return;
    }
    ms.forEach(function (m) { var o = el('option', null, ym(m)); o.value = m; s.appendChild(o); });
    var now = C.todayKst().slice(0, 7);
    if (ms.indexOf(month) < 0) month = ms.indexOf(now) >= 0 ? now : ms[0];
    s.value = month;
    loadDoc();
  }
  var wantDay = '';
  function loadDoc() {
    opened = edge !== 0; editing = null; run = [month]; calBase = month;
    $('pmList').textContent = T('読み込み中…', '불러오는 중…');
    Promise.all([C.get(proj, sns + '-' + month), loadBook()]).then(function (a) { var j = a[0];
      if (j.status !== 200 || !j.days) { edge = 0; $('pmList').textContent = T('読み込めませんでした', '불러오지 못했습니다') + err(j); return; }
      delete j.status; doc = j; cache[sns + '-' + month] = j; editing = null;
      if (edge && j.days.length) sel = C.iso(j.days[edge > 0 ? 0 : j.days.length - 1], j.month); edge = 0; draw();
      if (wantDay) { var w0 = wantDay; wantDay = ''; if (w0.slice(0, 7) === month) goDay(w0); else toast(T('この日の企画はまだ投稿管理にありません：', '이 날 기획은 아직 게시물 관리에 없습니다: ') + w0); }
      // 作業では上の「やり残し」「今日」が先に見えるよう、今日の行へは動かない（2026-12-09 remitech「画面を見て改善して」）
      if (first) { first = false; var t = !isSimple() && view !== 'work' && $('d' + C.todayKst()); if (t) t.scrollIntoView({ block: 'start' }); }
    });
  }

  // ---- 予約（予約管理ボードと同じ行・同じ決まり：/remitech/owner/board/rules.js）----
  function tok() { return Promise.resolve(window.triToken ? window.triToken() : null).catch(function () { return null; }); }
  function loadBook() {
    var g = function (u, o) { return fetch(u, o).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }); };
    return Promise.all([R || import('/remitech/owner/board/rules.js?v=8').catch(function () { return null; }), import('/remitech/owner/book-read.js?v=2').then(function (m) { return m.readBook(); }).then(function (r) { return r.book; }).catch(function () { return null; }), ROWS || g('/remitech/book_rows.json', { cache: 'no-cache' }),
      (BM && !BM.guest) ? BM : tok().then(function (t) { return t ? g(BOOK.replace(/\/book$/, '/board/me'), { cache: 'no-store', headers: { Authorization: 'Bearer ' + t } }) : null; }), g(CHORE, { cache: 'no-store' })])
      .then(function (a) { R = a[0]; if (a[1]) BK = { slots: a[1].slots || {}, memos: a[1].memos || {} }; ROWS = a[2]; BM = a[3] || { owner: false, role: null, guest: true }; if (a[4]) CHD = { done: a[4].done || {}, at: a[4].at || {} }; });
  }
  // リプライはタスクページの「チェック」と同じ記録にする（2026-12-09 remitech「リプライは予約できないので、タスクとして扱うのがいい」）。
  // タスクのリプライ（/chores の id）で済みなら、ここでも済み。ここで押したら、この端末に編集用パスワードがあれば /chores にも書く
  var CHORE = 'https://remitech-chores.jaykim-can.workers.dev/chores', CHD = { done: {}, at: {} };
  var RID = { nacha: { x: 'nacha|X|reply' }, hiyoko: { x: 'hiyoko|X|reply', ig: 'hiyoko|IG|reply' }, reel: { x: 'reel|X|reply', ig: 'reel|IG|reply' } };
  function rid() { return (RID[proj] || {})[sns] || ''; }
  // 翌朝まとめて返すリプライ（2026-12-10 remitech「ナチャXのリプは９：００に変更」→「前日の投稿につなぐ」）：
  // NACHA X は 20:00 の投稿へのリプライを翌日 9:00 に確認（タスクの「20時リプ・確認 9:00」。2026-12-11 に名前を変えた）。タスクの済み（/chores）は翌日の日付で読む・書く。12/10 の投稿から。
  // 12/28 の投稿だけは当日 20:27 に返した。次の日から翌日 9:00 に戻した（2026-12-29 remitech「前日の２０時ごろに投稿されたコンテンツにリプをすること」）
  var RNEXT = { nacha: { x: { at: '09:00', from: '2026-12-10' } } };
  function rNext(di) { var r = (RNEXT[proj] || {})[sns]; return r && di >= r.from ? r : null; }
  function rDay(di) { return rNext(di) ? addD(di, 1) : di; }
  function rDone(day) {
    if (day.replyDone) return day.replyDone;
    var id = rid(), di = rDay(C.iso(day, mOf(day))), a = (CHD.at[di] || {})[id];
    return id && (CHD.done[di] || {})[id] ? { at: a ? new Date(Date.parse(a) + 9 * 36e5).toISOString().slice(0, 16) : '', by: T('タスク', '태스크') } : null;
  }
  function chSync(di, on, id0, s0) {
    var id = id0 || rid(), code = ''; if (!id) return; di = s0 && s0 !== sns ? withSns(s0, null, function () { return rDay(di); }) : rDay(di);
    if (on) { (CHD.done[di] = CHD.done[di] || {})[id] = true; } else if (CHD.done[di]) delete CHD.done[di][id];
    try { code = localStorage.getItem('remitech-team-code') || ''; } catch (e) {}
    if (code) fetch(CHORE, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ date: di, id: id, on: on, code: code }) }).catch(function () {});
  }
  function bookRows(day) {
    if (!R || !ROWS || !doc) return [];
    var pfs = pfOf(doc.sns), di = C.iso(day, mOf(day));
    return R.rowsIn(ROWS.groups || [], proj).filter(function (r) { return pfs.indexOf((r.platforms || ['X'])[0]) >= 0; })
      .map(function (r) { var o = { r: r, st: R.stateIn({ slots: BK.slots, memos: BK.memos, local: {}, yuyu: { months: new Set(), days: {} } }, proj, r, di) };
        // 担当がいる行（rules.js の OWNER。例 NACHA IG 動画）は、こちらは予約せず「アップロードされたか確認」だけ（2026-12-10 remitech「動画投稿はウニョンが担当…私たちはアップロードされているかを確認すればよい」）
        var who = (R.OWNER || {})[proj + '|' + r.label]; if (who) { o.chk = who; o.post = BK.memos['post|' + R.slotKeyOf(proj, r, di)] || ''; }
        return o; })
      .filter(function (x) { return x.st !== 'off'; });
  }
  // 投稿（slot）ごとの予約の行：時刻が同じ予約管理の行（2026-12-09 remitech「各フィードごとに投稿予約と予約済みを追加」）
  function slotRow(day, s, br) { var di = C.iso(day, mOf(day)); return (br || bookRows(day)).filter(function (x) { return s.time && (R.timeOn(proj, x.r, di) === s.time || x.r.showTime === s.time || x.r.planTime === s.time); })[0] || null; }
  function looseRows(day, br) { var sl = (day.slots || []).filter(function (s) { return !NOSHOW.test(s.label || ''); }); return br.filter(function (x) { return !sl.some(function (s) { return slotRow(day, s, [x]); }); }); }
  var green = function () { return !!(BM && (BM.owner || (BM.role && BM.role.green))); };
  function canBook(r) { if (!BM) return false; if (BM.owner) return true; var ro = BM.role; return !!ro && (r.platforms || ['X']).every(function (pf) { return ro.accounts.indexOf('*') >= 0 || ro.accounts.indexOf(proj + '|' + pf) >= 0; }); }
  function stText(st) { return st === 'ok' ? T('✓ 予約済み', '✓ 예약 완료') : st === 'tmp' ? T('仮チェック', '임시 체크') : st === 'skip' ? T('投稿しない', '게시 안 함') : T('まだ', '아직'); }
  function bookPost(body) {
    return tok().then(function (t) { if (!t) return 'login'; return fetch(BOOK, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + t }, body: JSON.stringify(body) }).then(function (r) { return r.ok ? '' : r.status === 401 || r.status === 403 ? 'scope' : 'net'; }, function () { return 'net'; }); });
  }
  // 予約管理ボードの丸と同じ動き：オーナー・green の役割は まだ→確定、仮→確定、確定→まだ。ほかの役割は まだ⇄仮
  function bookToggle(day, x, btn) {
    var r = x.r, di = C.iso(day, mOf(day)), cur = x.st, own = green();
    if (cur === 'ok' && !own) { toast(T('確定した予約は、オーナーかジソンだけが戻せます', '확정된 예약은 오너나 지손만 되돌릴 수 있습니다')); return; }
    var ok = 'ok|' + R.slotKeyOf(proj, r, di), fix = (BM.owner ? 'owner' : 'role:' + ((BM.role && BM.role.name) || '')) + ':' + C.todayKst();
    var keys = (r.platforms || ['X']).map(function (pf) { return proj + '|' + di + '|' + pf + '|' + R.timeOn(proj, r, di); });
    var on = cur === 'todo', jobs = [];
    if (!(cur === 'tmp' && own)) keys.forEach(function (k) { var o = BK.slots[k] || {}; jobs.push({ kind: 's', key: k, value: { scheduled: on, reply: !!o.reply, replyAt: o.replyAt || '', status: o.status || '', skip: false } }); });
    var okv = cur === 'tmp' && own ? fix : on ? (own ? fix : '') : ''; if ((BK.memos[ok] || '') !== okv) jobs.push({ kind: 'm', key: ok, value: okv });
    btn.disabled = true;
    jobs.reduce(function (p, b) { return p.then(function (e) { return e || bookPost(b); }); }, Promise.resolve('')).then(function (e) {
      if (e) { btn.disabled = false; toast(e === 'scope' || e === 'login' ? T('この行を変える権限がありません', '이 행을 바꿀 권한이 없습니다') : T('通信できませんでした', '통신하지 못했습니다')); return; }
      jobs.forEach(function (b) { if (b.kind === 's') BK.slots[b.key] = b.value; else BK.memos[b.key] = b.value; });
      keepOpen = di; draw(); toast(T('予約管理に記録しました', '예약 관리에 기록했습니다'));
    });
  }

  // ---- 一覧：数 → しぼりこみ → 週ごとに1日1行 ----
  function textOf(day) { var s = (day.slots || [])[0] || {}; return (s.en || s.ja || s.ko || '').trim(); }
  function hasText(day) { return (day.slots || []).some(function (s) { return (s.en || s.ja || s.ko || '').trim(); }); }
  function stat(label, n, all) { var d = el('div', 'pm-stat'); d.appendChild(el('b', null, all == null ? String(n) : n + ' / ' + all)); d.appendChild(document.createTextNode(label)); if (all) { var i = el('i'), x = el('s'); x.style.width = Math.round(n / all * 100) + '%'; i.appendChild(x); d.appendChild(i); } return d; }
  // 印の色は予約管理と同じ決まり（2026-12-09 remitech「リプライの色は予約管理の色ルールにする」）：
  // 緑＝済み、黄の点線＝仮チェック、赤＝過ぎたのにまだ、灰色＝まだ（これから）。青は予約管理で「投稿確認完了」なので使わない
  function bookDot(day, di, t) {
    var br = bookRows(day).filter(function (y) { return !y.chk; }); if (!br.length) return null;
    var nok = br.filter(function (y) { return y.st === 'ok'; }).length, ntm = br.filter(function (y) { return y.st === 'tmp'; }).length;
    var c = nok === br.length ? ' ok' : ntm && nok + ntm === br.length ? ' tmp' : di < t && hasText(day) ? ' late' : '';  // 企画なし（文がない日）は過ぎても赤にしない（2026-12-10 remitech「企画なしは別に危険なことではないので赤はおかしい」）
    return el('span', 'pm-dot' + c, nok === br.length ? T('予約 ✓', '예약 ✓') : ntm && nok + ntm === br.length ? T('予約 仮', '예약 임시') : T('予約 ', '예약 ') + (br.length > 1 ? nok + '/' + br.length : '—'));
  }
  function naDot(label) { return el('span', 'pm-dot na', label + T(' なし', ' 없음')); }
  function replyItems(day) {
    if (proj === 'hiyoko' && sns === 'x') {
      var sl = (day.slots || []).map(function (s, idx) { return { s: s, idx: idx }; })
        .filter(function (x) { return !NOSHOW.test(x.s.label || '') && x.s.time !== '13:00'; });
      if (sl.length >= 2) {
        return sl.map(function (x, k) {
          var isMain = k === sl.length - 1, tm = x.s.time || '';
          var lbl = (tm ? tm + ' ' : '') + (tm && tm < '12:00' ? T('午前リプライ', '오전 답글') : T('午後リプライ', '오후 답글'));
          return isMain
            ? { key: 'reply', label: lbl, time: tm || postTime(day), text: day.reply || x.s.reply || '', done: rDone(day) || x.s.replyDone || null }
            : { key: 'reply:' + x.idx, label: lbl, time: tm || '09:30', text: x.s.reply || '', done: x.s.replyDone || null };
        });
      }
    }
    return [{ key: 'reply', label: '', time: postTime(day), text: day.reply || '', done: rDone(day) }];
  }
  function replyDot(day, di) {
    var items = replyItems(day).filter(function (x) { return !!x.text; });
    if (!items.length) return null;
    var allDone = items.every(function (x) { return !!x.done; });
    var anyLate = items.some(function (x) { return !x.done && replyLate(day, x); });
    var c = allDone ? ' ok' : anyLate && di >= '2026-12-09' ? ' late' : '';  // リプライの記録は 12/9 から。赤は目安の時刻を過ぎてから
    return el('span', 'pm-dot' + c, allDone ? 'Reply ✓' : 'Reply —');
  }
  // ---- 作業：週（月曜はじまり）。左に7日、右に選んだ日（2026-12-09 remitech「週別に」→ 1画面の案 C）----
  function addD(iso, n) { return new Date(Date.parse(iso + 'T00:00:00Z') + n * 864e5).toISOString().slice(0, 10); }
  function monOf(iso) { var dt = new Date(iso + 'T00:00:00Z'); return addD(iso, -((dt.getUTCDay() + 6) % 7)); }
  // 週1投稿のプロジェクト（2026-12-18 remitech「RET投稿では週１なので、カレンダーの日付は週１の専用で」）：左の一覧は 1か月の投稿日（曜日）だけ、◀▶ は月ごと
  var WEEKLY = { ret: 6 };  // 値＝投稿の曜日（0＝日〜6＝土）。RET は毎週土曜 09:00
  function wkly() { return proj in WEEKLY; }
  var wkW = null;  // いまの wk が週1の形か
  function anch(iso) { return wkly() ? iso.slice(0, 8) + '01' : monOf(iso); }
  // 週1は下へスクロールすると次の月も続けて出す（2026-12-18 remitech「下にスクロールダウンすればつぎの日付も見えるように」「月を単位にロード」）。wkN＝出している月の数
  var wkN = 2, wkSc = 0, WK_MAX = 12;
  function spanMonths() { var out = [], y = +wk.slice(0, 4), m = +wk.slice(5, 7) - 1, n = wkly() ? wkN : 1; for (var i = 0; i < n; i++) out.push(new Date(Date.UTC(y, m + i, 1)).toISOString().slice(0, 7)); return out; }
  function spanDates() {
    if (!wkly()) { var a = []; for (var i = 0; i < 7; i++) a.push(addD(wk, i)); return a; }
    var out = [], d = wk, end = spanEnd(); while (d <= end) { if (new Date(d + 'T00:00:00Z').getUTCDay() === WEEKLY[proj]) out.push(d); d = addD(d, 1); } return out;
  }
  function spanEnd() { if (!wkly()) return addD(wk, 6); var ms = spanMonths(), lm = ms[ms.length - 1], y = +lm.slice(0, 4), m = +lm.slice(5, 7); return lm + '-' + String(new Date(Date.UTC(y, m, 0)).getUTCDate()).padStart(2, '0'); }
  // 週1の左の一覧：月の見出し・下の「次の月も見る」・スクロールで次の月を足す。描き直してもスクロールの位置を保つ
  function wkMonthHead(list, iso, prev) { if (wkly() && (!prev || prev.slice(0, 7) !== iso.slice(0, 7))) list.appendChild(el('p', 'pm-mh', T(+iso.slice(5, 7) + '月', +iso.slice(5, 7) + '월') + (iso.slice(0, 4) !== wk.slice(0, 4) ? ' ' + iso.slice(0, 4) : ''))); }
  function wkMore(left) {
    if (!wkly()) return;
    if (wkN < WK_MAX) { var mb = el('button', 'pm-cp pm-more', T('▼ 次の月も見る', '▼ 다음 달도 보기')); mb.type = 'button'; mb.addEventListener('click', function () { wkSc = left.scrollTop; wkN++; draw(); }); left.appendChild(mb); }
    left.addEventListener('scroll', function () { wkSc = left.scrollTop; if (wkN < WK_MAX && !loadingWk && left.scrollTop + left.clientHeight >= left.scrollHeight - 24) { wkN++; draw(); } });
    setTimeout(function () { left.scrollTop = wkSc; }, 0);
  }
  function stepSpan(n) { if (!wkly()) return addD(wk, 7 * n); var y = +wk.slice(0, 4), m = +wk.slice(5, 7) - 1 + n; return new Date(Date.UTC(y, m, 1)).toISOString().slice(0, 10); }
  // 左の上の行（◀ 期間 ▶ 今週・今月へ）
  function spanNav(nav, t, go) {
    var w = wkly(), pv = el('button', 'pm-cp', '◀'); pv.type = 'button'; pv.title = w ? T('前の月', '지난달') : T('前の週', '지난주'); pv.addEventListener('click', function () { go(stepSpan(-1)); });
    var nx = el('button', 'pm-cp', '▶'); nx.type = 'button'; nx.title = w ? T('次の月', '다음 달') : T('次の週', '다음 주'); nx.addEventListener('click', function () { go(stepSpan(1)); });
    var sh = function (x) { return +x.slice(5, 7) + '/' + +x.slice(8); }, lb = el('b', null, w ? T(+wk.slice(5, 7) + '月〜・週1', +wk.slice(5, 7) + '월~·주 1회') : sh(wk) + ' 〜 ' + sh(addD(wk, 6)));  // 左は細いので曜日なし
    nav.appendChild(pv); nav.appendChild(lb); nav.appendChild(nx);
    if (wk === anch(t)) lb.appendChild(el('span', 'pm-tw', w ? T('今月', '이번 달') : T('今週', '이번 주')));
    else { var tw = el('button', 'pm-cp', w ? T('今月へ', '이번 달로') : T('今週へ', '이번 주로')); tw.type = 'button'; tw.addEventListener('click', function () { go(anch(t)); }); nav.appendChild(tw); }
  }
  // 選ぶ日のはじめ：期間に今日があれば今日（週1は今日からの次の投稿日）、なければ企画のある最初の日
  function firstSel(ds, t) { if (ds.indexOf(t) >= 0) return t; var nx = ds.filter(function (d) { return d >= t; })[0]; if (nx && t >= wk) return nx; for (var q = 0; q < ds.length; q++) if (dayAt(ds[q])) return ds[q]; return ds[0] || wk; }
  function dl(iso) { var dt = new Date(iso + 'T00:00:00Z'); return (dt.getUTCMonth() + 1) + '/' + dt.getUTCDate() + T('（', '(') + DOWS[dt.getUTCDay()] + T('）', ')'); }
  // 読みこんだ月の日を全部（MON に月を覚えさせる）
  function allDays() {
    var out = [];
    Object.keys(cache).forEach(function (k) { var d = cache[k]; if (!d || !d.days || k.indexOf(sns + '-') !== 0) return; d.days.forEach(function (day) { MON.set(day, d.month); out.push(day); }); });
    return out;
  }
  function dayAt(iso) { var m = iso.slice(0, 7), d = cache[sns + '-' + m]; if (!d || !d.days) return null; var key = +iso.slice(5, 7) + '/' + +iso.slice(8); for (var i = 0; i < d.days.length; i++) if (d.days[i].date === key) { MON.set(d.days[i], d.month); return { day: d.days[i], i: i, doc: d }; } return null; }
  // 週にかかる月（前の月・次の月）がまだなら読んでから描く
  function needMonths() {
    var ms = spanMonths(), t = C.todayKst(); if (ms.indexOf(spanEnd().slice(0, 7)) < 0) ms.push(spanEnd().slice(0, 7)); [addD(t, -3).slice(0, 7)].forEach(function (m) { if (ms.indexOf(m) < 0) ms.push(m); });
    return ms.filter(function (m) { return !(sns + '-' + m in cache) && names.indexOf(sns + '-' + m) >= 0; });
  }
  var loadingWk = false;
  function drawWork(L, t) {
    if (wkW !== wkly()) { wk = ''; sel = ''; wkN = 2; wkSc = 0; wkW = wkly(); }  // 週1⇔毎日のプロジェクトに替えたときは今日の期間から
    wk = anch(wk || t);
    var need = needMonths();
    if (need.length) {
      if (!loadingWk) { loadingWk = true; Promise.all(need.map(function (m) { return C.get(proj, sns + '-' + m).then(function (j) { if (j.status === 200 && j.days) { delete j.status; cache[sns + '-' + m] = j; } else cache[sns + '-' + m] = null; }, function () { cache[sns + '-' + m] = null; }); })).then(function () { loadingWk = false; draw(); }); }
      // 週1で下に足した月だけを読んでいるときは、画面を消さずにそのまま描く（読めたら描き直す）
      if (!(wkly() && need.every(function (m) { return m > wk.slice(0, 7); }))) { L.appendChild(el('p', 'card note2', T('読み込み中…', '불러오는 중…'))); return; }
    }
    need.forEach(function (m) { cache[sns + '-' + m] = null; });
    var ds = spanDates();
    if (!sel || ds.indexOf(sel) < 0) sel = firstSel(ds, t);  // 今週なら今日、ほかの週は企画のある最初の日
    // 選んだ日の月を「いまの月」にする（編集・保存はその月の企画に）
    var cur = dayAt(sel);
    if (cur && cur.doc !== doc) { doc = cur.doc; month = doc.month; $('pmMonth').value = month; }
    // やり残し（上の行の右に1つの札。押すとその日へ）
    var tl = todo(t), al = $('pmAlert');
    al.hidden = !tl.length; al.textContent = T('やり残し ', '남은 작업 ') + tl.length; al.title = tl.map(function (x) { return x[1]; }).join('\n');
    al.onclick = function () { if (tl[0]) openDay(tl[0][0]); };
    // 左：週の一覧
    var left = el('section', 'card pm-wl'), nav = el('div', 'pm-wkn');
    var go = function (n) { wk = n; sel = ''; editing = null; wkN = 2; wkSc = 0; draw(); };
    spanNav(nav, t, go);
    left.appendChild(nav);
    ds.forEach(function (iso, q) {
      wkMonthHead(left, iso, ds[q - 1]);
      var x = dayAt(iso), row = el('button', 'pm-wr' + (iso === sel ? ' on' : '') + (iso < t ? ' past' : '')); row.type = 'button';
      var dt = new Date(iso + 'T00:00:00Z'), dd = el('b', null, +iso.slice(5, 7) + '/' + +iso.slice(8)); dd.appendChild(el('small', null, DOWS[dt.getUTCDay()] + (iso === t ? T('・今日', '·오늘') : ''))); row.appendChild(dd);
      if (x) {
        var day = x.day;
        // テーマ名・文・画像は出さない（2026-12-09 remitech「左にテーマ名は不要」「文、画像も不要」）。予約と Reply だけ
        var sd = el('span', 'pm-st');
        // 印はどの SNS・プロジェクトでも同じ3つ：文・予約・Reply。要らない日は点線の「なし」（2026-12-18 案 A）
        var tx = hasText(day);
        [el('span', 'pm-dot' + (tx ? ' ok' : ''), tx ? T('文 ✓', '문구 ✓') : T('文 —', '문구 —')), bookDot(day, iso, t) || naDot(T('予約', '예약')), replyDot(day, iso) || naDot('Reply')].forEach(function (n) { sd.appendChild(n); });
        row.appendChild(sd);
      } else { row.classList.add('none'); row.appendChild(el('span', 'pm-wt', T('企画なし', '기획 없음'))); }
      row.addEventListener('click', function () { sel = iso; editing = null; keepOpen = ''; draw(); });
      left.appendChild(row);
    });
    wkMore(left);
    if (SHOW_VID) left.appendChild(vidBox());
    L.appendChild(left); setTimeout(function () { var o = left.querySelector('.on'); if (o && innerWidth <= 760) left.scrollLeft = o.offsetLeft - left.offsetLeft - 90; }, 0);
    // 右：選んだ日
    if (cur) L.appendChild(todayBox(cur.day, sel, cur.i));
    else { var no = el('section', 'card pm-det'); no.appendChild(el('h2', null, dl(sel))); no.appendChild(el('p', 'pm-meta', T('この日の企画はありません。', '이 날의 기획이 없습니다.') + (write ? T('「管理」の「＋ 新しい月をつくる」から作れます。', '「관리」의 「＋ 새 달 만들기」에서 만들 수 있습니다.') : ''))); L.appendChild(no); }
    fitScreen();
  }
  // ---- 全SNSを並べる表示（2026-12-18 remitech「Aで表示方法を選べるように」→ 案 B の形を A の中の表示の1つに）----
  // 左：週の7日 × SNS の小さな印。右：選んだ日を 行＝①投稿文 ②予約 ③リプライ、列＝SNS で並べる。くわしく・編集・画像は SNS の名前を押して「SNSごと」へ
  // 中の関数（bookRows・replyItems など）はいまの sns・doc を見るので、列ごとに一時的に切りかえて作る
  function withSns(k, d, fn) {
    var s0 = sns, d0 = doc; sns = k; doc = d || { sns: k, month: (sel || C.todayKst()).slice(0, 7), days: [] };
    try { return fn(); } finally { sns = s0; doc = d0; }
  }
  function snsAll() { return (snsNow && snsNow.list) || []; }
  function snsHas(k) { return names.some(function (n) { return n.indexOf(k + '-') === 0; }); }
  function needAll() {
    var t = C.todayKst(), ms = spanMonths().concat([spanEnd().slice(0, 7), addD(t, -3).slice(0, 7)]), out = [];
    snsAll().forEach(function (k) { ms.forEach(function (m) { var n = k + '-' + m; if (!(n in cache) && names.indexOf(n) >= 0 && out.indexOf(n) < 0) out.push(n); }); });
    return out;
  }
  function drawAllOnly() { var L = $('pmList'); L.textContent = ''; L.className = 'pm-two'; document.body.classList.add('pm-screen'); $('pmMonth').hidden = true; drawWorkAll(L, C.todayKst()); }
  // その日のその SNS の状態：ok 済み／tmp 仮チェック／late 過ぎたのにまだ／todo これから／na 企画なし
  function snsState(iso, t) {
    var x = dayAt(iso); if (!x) return 'na';
    var day = x.day, br = bookRows(day).filter(function (y) { return !y.chk; }), ri = replyItems(day).filter(function (y) { return !!y.text; });
    if (!hasText(day) && !br.length) return 'na';
    var bOk = br.every(function (y) { return y.st === 'ok' || y.st === 'skip'; }), bTmp = br.some(function (y) { return y.st === 'tmp'; }) && br.every(function (y) { return y.st !== 'todo'; });
    var rOk = ri.every(function (y) { return !!y.done; });
    if (bOk && rOk) return 'ok';  // 文が企画に無くても、予約とリプライが済めば済み
    if ((iso < t && hasText(day) && br.some(function (y) { return y.st === 'todo'; })) || ri.some(function (y) { return !y.done && replyLate(day, y) && iso >= '2026-12-09'; })) return 'late';
    if (bTmp && rOk) return 'tmp';
    return 'todo';
  }
  var SNS_SHORT = { x: 'X', ig: 'IG', igs: 'IGS', fb: 'FB', tt: 'TT', yt: 'YT', th: 'TH', tg: 'TG' };
  var ST_MARK = { ok: '✓', tmp: '仮', late: '!', todo: '・', na: '–' };
  function drawWorkAll(L, t) {
    if (wkW !== wkly()) { wk = ''; sel = ''; wkN = 2; wkSc = 0; wkW = wkly(); }  // 週1⇔毎日のプロジェクトに替えたときは今日の期間から
    wk = anch(wk || t);
    var need = needAll(), list = snsAll();
    if (need.length || !R) {
      if (!loadingWk) { loadingWk = true; Promise.all(need.map(function (n) { return C.get(proj, n).then(function (j) { if (j.status === 200 && j.days) { delete j.status; cache[n] = j; } else cache[n] = null; }, function () { cache[n] = null; }); }).concat(R ? [] : [loadBook()])).then(function () { loadingWk = false; if (doc) draw(); else drawAllOnly(); }); }
      if (!(R && wkly() && need.every(function (n) { return n.slice(-7) > wk.slice(0, 7); }))) { L.appendChild(el('p', 'card note2', T('読み込み中…', '불러오는 중…'))); return; }
    }
    var ds = spanDates();
    if (!sel || ds.indexOf(sel) < 0) sel = ds.indexOf(t) >= 0 ? t : (ds.filter(function (d) { return d >= t && t >= wk; })[0] || ds[0] || wk);
    // やり残し（全部の SNS をまとめて）
    var tl = [], al = $('pmAlert');
    list.forEach(function (k) { if (snsHas(k)) withSns(k, null, function () { todo(t).forEach(function (x) { tl.push([x[0], (snsName(k)) + '：' + x[1]]); }); }); });
    al.hidden = !tl.length; al.textContent = T('やり残し ', '남은 작업 ') + tl.length; al.title = tl.map(function (x) { return x[1]; }).join('\n');
    al.onclick = function () { if (tl[0]) { wk = anch(tl[0][0]); sel = tl[0][0]; draw(); } };
    // 左：週の一覧（1日1行に SNS ごとの印）
    var left = el('section', 'card pm-wl pm-wla'), nav = el('div', 'pm-wkn');
    var go = function (n) { wk = n; sel = ''; wkN = 2; wkSc = 0; draw(); if (!doc) drawAllOnly(); };
    spanNav(nav, t, go);
    left.appendChild(nav);
    var hd = el('div', 'pm-wr pm-wrh'); hd.appendChild(el('b')); var hs = el('span', 'pm-sd'); list.forEach(function (k) { hs.appendChild(el('i', null, SNS_SHORT[k] || k)); }); hd.appendChild(hs); left.appendChild(hd);
    ds.forEach(function (iso, q) {
      wkMonthHead(left, iso, ds[q - 1]);
      var row = el('button', 'pm-wr' + (iso === sel ? ' on' : '') + (iso < t ? ' past' : '')); row.type = 'button';
      var dt = new Date(iso + 'T00:00:00Z'), dd = el('b', null, +iso.slice(5, 7) + '/' + +iso.slice(8)); dd.appendChild(el('small', null, DOWS[dt.getUTCDay()] + (iso === t ? T('・今日', '·오늘') : ''))); row.appendChild(dd);
      var sd = el('span', 'pm-sd');
      list.forEach(function (k) { var st = withSns(k, null, function () { return snsState(iso, t); }); var i = el('i', st, ST_MARK[st]); i.title = (snsName(k)) + '：' + ({ ok: T('済み', '완료'), tmp: T('仮チェック', '임시 체크'), late: T('過ぎたのにまだ', '시간 지남'), todo: T('これから', '예정'), na: T('企画なし', '기획 없음') })[st]; sd.appendChild(i); });
      row.appendChild(sd);
      row.addEventListener('click', function () { sel = iso; keepOpen = ''; draw(); if (!doc) drawAllOnly(); });
      left.appendChild(row);
    });
    wkMore(left);
    left.appendChild(el('p', 'pm-meta pm-lg', T('✓ 済み・仮 仮チェック・! 過ぎたのにまだ・– 企画なし', '✓ 완료·仮 임시·! 시간 지남·– 기획 없음')));
    L.appendChild(left);
    // 右：選んだ日（行＝①②③、列＝SNS）
    var box = el('section', 'card pm-det pm-all'), h = el('h2', null, dl(sel)); if (sel === t) h.appendChild(el('span', 'pm-tw', T('今日', '오늘')));
    var theme = ''; list.forEach(function (k) { var x = withSns(k, null, function () { return dayAt(sel); }); if (!theme && x && x.day.theme) theme = x.day.theme; });
    if (theme) h.appendChild(el('small', null, theme)); box.appendChild(h);
    var cols = list.map(function (k) { var x = withSns(k, null, function () { return dayAt(sel); }); return { k: k, x: x, d: x ? x.doc : null }; });
    // その日に何もない SNS の列は細く（文がある SNS を広く読めるように）
    var busy = function (c) { return !!c.x && withSns(c.k, c.d, function () { return hasText(c.x.day) || bookRows(c.x.day).length > 0; }); };
    var g = el('div', 'pm-grid'); g.style.gridTemplateColumns = '76px ' + cols.map(function (c) { return busy(c) ? 'minmax(0,1fr)' : 'minmax(72px,.42fr)'; }).join(' ');
    g.appendChild(el('div'));
    cols.forEach(function (c) {
      var hb = el('button', 'pm-ch' + (c.x ? '' : ' na')); hb.type = 'button'; hb.title = T('この SNS だけで開く（くわしく・編集・画像）', '이 SNS만 열기 (자세히·편집·이미지)');
      hb.appendChild(el('b', null, snsName(c.k)));
      var tms = c.x ? (c.x.day.slots || []).filter(function (s) { return !NOSHOW.test(s.label || ''); }).map(function (s) { return s.time || ''; }).filter(Boolean).join('・') : '';
      hb.appendChild(el('small', null, tms || (c.x ? '' : T('企画なし', '기획 없음'))));
      hb.addEventListener('click', function () { setMode('one', c.k); });
      g.appendChild(hb);
    });
    var cell = function (cls, nodes) { var d = el('div', 'pm-cell' + (cls ? ' ' + cls : '')); nodes.forEach(function (n) { d.appendChild(n); }); return d; };
    var none = function (txt) { return cell('none', [el('span', null, txt)]); };
    // ① 投稿文
    g.appendChild(el('b', 'pm-rh', T('① 投稿文', '① 게시 문구')));
    cols.forEach(function (c) {
      if (!c.x) { g.appendChild(none(T('企画なし', '기획 없음'))); return; }
      g.appendChild(withSns(c.k, c.d, function () {
        var day = c.x.day, sl = (day.slots || []).filter(function (s) { return s.en && !NOSHOW.test(s.label || ''); });
        if (!sl.length) return none(T('文はまだありません', '문구가 아직 없습니다'));
        var ns = [el('small', 'pm-cs', '✓ ' + (C.hasImage(day) ? T('画像あり', '이미지 있음') : T('画像なし', '이미지 없음')))];
        sl.forEach(function (s) { if (sl.length > 1) ns.push(el('small', 'pm-cs', (s.time || '') + ' ' + (s.label || ''))); ns.push(el('div', 'pm-txt pm-clip', s.en)); ns.push(cpBtn(T('コピー', '복사'), s.en)); });
        return cell('done', ns);
      }));
    });
    // ② 予約
    g.appendChild(el('b', 'pm-rh', T('② 予約', '② 예약')));
    cols.forEach(function (c) {
      g.appendChild(withSns(c.k, c.d, function () {
        if (!c.x) return none('—');
        var day = c.x.day, br = bookRows(day); if (!br.length) return none(T('予約の行なし', '예약 행 없음'));
        var tl2 = toolEl(), ns = tl2 ? [tl2] : [];
        br.slice().sort(function (a, b) { return (a.r.showTime || a.r.time || '') < (b.r.showTime || b.r.time || '') ? -1 : 1; }).forEach(function (x) { ns.push(bookBigEl(day, x)); });
        return cell(br.every(function (x) { return x.chk ? x.post === 'done' : x.st === 'ok'; }) ? 'done' : '', ns);
      }));
    });
    // ③ リプライ
    g.appendChild(el('b', 'pm-rh', T('③ リプライ', '③ 답글')));
    cols.forEach(function (c) {
      g.appendChild(withSns(c.k, c.d, function () {
        if (!c.x) return none('—');
        var day = c.x.day, ri = replyItems(day).filter(function (it) { return !!it.text; });
        if (!ri.length) return none(T('この日の Reply なし', '이 날 Reply 없음'));
        var ns = [];
        ri.forEach(function (it) { if (it.label) ns.push(el('small', 'pm-cs', it.label + (it.done ? ' ✓' : ''))); ns.push(el('div', 'pm-txt pm-clip', it.text)); replyCtl(day, it).forEach(function (n) { ns.push(n); }); });
        return cell(ri.every(function (it) { return !!it.done; }) ? 'done' : '', ns);
      }));
    });
    box.appendChild(g);
    box.appendChild(el('p', 'pm-meta', T('くわしく・編集・画像は、上の SNS の名前を押すと「SNSごと」の表示で開きます。', '자세히·편집·이미지는 위의 SNS 이름을 누르면 「SNS별」 보기로 열립니다.')));
    L.appendChild(box);
    fitScreen();
  }
  // 1画面に収める（PC）：一覧の高さを窓の下までにし、左右それぞれの中でスクロール
  function fitScreen() { var L = document.querySelector('.sm-list-w') || $('pmList'); if (!L.classList.contains('pm-two') && !L.classList.contains('sm-list-w')) return; if (innerWidth <= 760) { L.style.height = ''; return; } L.style.height = Math.max(320, innerHeight - L.getBoundingClientRect().top - window.scrollY - 8) + 'px'; }
  window.addEventListener('resize', fitScreen);
  function draw() {
    var d = pending && pending.view ? pending.doc : doc; if (!d) return;
    var n = C.counts(d), t = C.todayKst();
    var st = $('pmStats'); st.textContent = '';
    st.appendChild(stat(T('投稿文', '게시 문구'), n.text, n.all)); st.appendChild(stat(T('画像', '이미지'), n.ok, n.all)); st.appendChild(stat(T('今日からの日数', '오늘부터 남은 날'), n.from));
    $('pmSum').textContent = (d.title || '') + (d.savedAt ? T('　最後の保存 ', '　마지막 저장 ') + d.savedAt.slice(0, 10) + ' ' + (d.savedBy || '') : '');
    var preview = pending && pending.view;
    if (preview) { $('pmList').hidden = false; $('pmAll').hidden = false; }
    // 作業：1週ずつ、左に週の一覧・右に選んだ日（2026-12-09 remitech が 1画面の案 C を選んだ）
    var work = view === 'work' && !preview, simple = isSimple(); chrome();
    document.body.classList.toggle('pm-screen', work && !simple); $('pmMonth').hidden = work && !simple; $('pmAlert').hidden = true;
    var c = $('pmChips'); c.textContent = '';
    [['all', T('すべて', '전체'), n.all], ['from', T('今日から', '오늘부터'), n.from], ['noimg', T('画像なし', '이미지 없음'), n.no], ['notext', T('投稿文なし', '문구 없음'), n.all - n.text]].forEach(function (x) {
      var bt = el('button', filter === x[0] ? 'on' : '', x[1] + ' ' + x[2]); bt.type = 'button'; bt.setAttribute('role', 'tab'); bt.setAttribute('aria-selected', String(filter === x[0]));
      bt.addEventListener('click', function () { filter = x[0]; draw(); }); c.appendChild(bt);
    });
    var L = $('pmList'), old = L.querySelector('.sm-day'), keep = old && old.dataset.d === sel ? old.scrollTop : 0; L.textContent = ''; var lastWeek = ''; $('pmBulk').textContent = ''; if (view === 'all' && !preview && write) $('pmBulk').appendChild(bulkBox()); L.className = work ? 'pm-two' : ''; L.style.height = '';
    if (simple) { L.className = ''; drawSimple(L, d, keep); return; }
    if (work) { if (mode === 'all') drawWorkAll(L, t); else drawWork(L, t); return; }
    d.days.forEach(function (day, i) {
      var di = C.iso(day, d.month), img = C.hasImage(day), txt = hasText(day);
      if (work && di < t && !showPast) return;
      if (work && di === t && L.querySelector('.pm-today')) return;  // 今日は上のカードにある（重複をなくした。2026-12-09）
      if (!work) { if (filter === 'from' && di < t) return; if (filter === 'noimg' && img) return; if (filter === 'notext' && txt) return; }
      // 週の見出し（月曜はじまり）
      var dt = new Date(di + 'T00:00:00Z'), mon = new Date(dt - ((dt.getUTCDay() + 6) % 7) * 864e5), sun = new Date(+mon + 6 * 864e5);
      var wk = (mon.getUTCMonth() + 1) + '/' + mon.getUTCDate() + '〜' + (sun.getUTCMonth() + 1) + '/' + sun.getUTCDate();
      if (wk !== lastWeek) { lastWeek = wk; L.appendChild(el('p', 'pm-week', wk + (di <= t && t <= sun.toISOString().slice(0, 10) && t >= mon.toISOString().slice(0, 10) ? T('（今週）', '(이번 주)') : ''))); }
      var card = el('details', 'card pm-day' + (di === t ? ' today' : di < t ? ' past' : '')); card.id = 'd' + di;
      if ((di === t && !work) || editing === i || di === keepOpen) card.open = true;
      var sm = el('summary');
      var dd = el('span', 'pm-d', day.date); dd.appendChild(el('small', null, (day.dow || DOWS[dt.getUTCDay()]) + (di === t ? T('・今日', '·오늘') : ''))); sm.appendChild(dd);
      var one = el('span', 'pm-one'); one.appendChild(el('b', null, day.theme || textOf(day).split('\n')[0] || T('（まだ書いていません）', '(아직 쓰지 않았습니다)'))); one.appendChild(el('span', null, day.theme ? textOf(day).split('\n')[0] : (day.slots || []).map(function (s) { return (s.time || '') + ' ' + (s.label || ''); }).join('・'))); sm.appendChild(one);
      var sd = el('span', 'pm-st'); sd.appendChild(el('span', 'pm-dot' + (txt ? ' ok' : ''), txt ? T('文 ✓', '문구 ✓') : T('文 —', '문구 —'))); sd.appendChild(el('span', 'pm-dot' + (img ? ' ok' : ''), img ? T('画像 ✓', '이미지 ✓') : T('画像 —', '이미지 —')));
      [bookDot(day, di, t), replyDot(day, di)].forEach(function (n) { if (n) sd.appendChild(n); }); sm.appendChild(sd);
      card.appendChild(sm);
      if (!work && !preview) { var nm = sns + '-' + d.month, dot = sd.children[1]; sm.classList.add('hasth'); sm.insertBefore(oneThumb(day), one); imgItems(nm).then(function () { sd.replaceChild(stTag(nm, di), dot); }); }
      var body = el('div', 'pm-body'); card.appendChild(body);
      card.addEventListener('toggle', function () { if (card.open && !body.childNodes.length) fill(body, day, i); }, { once: false });
      if (card.open) fill(body, day, i);
      L.appendChild(card);
    });
    if (!L.children.length) L.appendChild(el('p', 'card note2', work ? T('この月の残りの投稿はありません。「一覧」で全部の日を見られます。', '이번 달 남은 게시물이 없습니다. 「목록」에서 모든 날을 볼 수 있습니다.') : T('この条件に合う日はありません', '이 조건에 맞는 날이 없습니다')));
  }
  // 1日をひらいたときの中身（要るときだけ作る）
  function fill(w, day, i, inToday) {
    if (w.childNodes.length) return;
    if (!inToday) w.appendChild(imgBox(day));  // 今日の箱では①に出している
    if (day.memo && !inToday) w.appendChild(el('p', 'pm-memo', '📝 ' + day.memo));  // 今日の箱では①に出している
    (day.slots || []).forEach(function (s, k) {
      if (NOSHOW.test(s.label || '')) return;  // 次善策の投稿は出さない（2026-12-08 remitech「B次善策とかいらない」）
      var b = el('div', 'pm-slot');
      b.appendChild(el('h3', null, (s.time ? s.time + ' ' : '') + (s.label || '投稿')));
      var r = el('div', 'pm-row');
      if (s.en) { b.appendChild(el('div', 'pm-txt', s.en)); r.appendChild(cpBtn(T('投稿文をコピー', '문구 복사'), s.en)); }
      else b.appendChild(el('p', 'pm-meta', T('投稿文はまだありません', '게시 문구가 아직 없습니다')));
      if (r.childNodes.length) b.appendChild(r);
      var sx = slotRow(day, s); if (sx) b.appendChild(bookRowEl(day, sx, true));
      if (s.prompt) { var dp = el('details'); dp.appendChild(el('summary', null, T('画像プロンプト：', '이미지 프롬프트: ') + (s.promptLabel || 'A'))); dp.appendChild(cpBtn(T('プロンプトをコピー', '프롬프트 복사'), s.prompt)); dp.appendChild(el('div', 'pm-pr', s.prompt)); b.appendChild(dp); }
      // B次善策・フォトショップは出さない（2026-12-08 remitech「投稿管理でB次善策とかいらない。フォトショップとかも」）
      (s.extras || []).filter(function (x) { return !NOSHOW.test((x.label || '') + ' ' + (x.text || '').slice(0, 40)); }).forEach(function (x) { var dx = el('details'); dx.appendChild(el('summary', null, x.label || T('そのほか', '기타'))); dx.appendChild(cpBtn(T('コピー', '복사'), x.text || '')); dx.appendChild(el('div', 'pm-pr', x.text || '')); b.appendChild(dx); });
      w.appendChild(b);
    });
    var tb = !inToday && thumbBox(day); if (tb) w.appendChild(tb);  // 今日の箱では①②③の下に出している
    // 予約（予約管理ボードと同じ記録）
    var br = looseRows(day, bookRows(day));
    if (br.length) {
      var bb = el('div', 'pm-slot pm-book'); bb.appendChild(el('h3', null, T('📅 予約（予約管理と同じ）', '📅 예약 (예약 관리와 같음)')));
      br.forEach(function (x) { bb.appendChild(bookRowEl(day, x)); });
      w.appendChild(bb);
    }
    // Reply（投稿の下に自分で返す文。HIYOKO X は午前・午後の複数ブロック対応）
    var ritems = replyItems(day);
    ritems.forEach(function (it) {
      if (!it.text && !(proj === 'hiyoko' && sns === 'x' && ritems.length > 1)) return;
      var rp = el('div', 'pm-slot');
      rp.appendChild(el('h3', null, T('💬 Reply', '💬 Reply') + (it.label ? '（' + it.label + '）' : T('（投稿の下に返す）', ' (게시물 아래에 답글)'))));
      if (it.text) rp.appendChild(el('div', 'pm-txt', it.text));
      else rp.appendChild(el('p', 'pm-meta', T('Reply はまだありません', 'Reply 가 아직 없습니다')));
      replyCtl(day, it).forEach(function (n) { rp.appendChild(n); });
      w.appendChild(rp);
    });
    if (write && !(pending && pending.view)) {
      if (editing === i) w.appendChild(editForm(day, i));
      else { var eb = el('button', 'pm-cp', T('編集する', '편집하기')); eb.type = 'button'; eb.style.marginTop = '10px'; eb.addEventListener('click', function () { editing = i; draw(); var c = $('d' + C.iso(day, mOf(day))); if (c) c.scrollIntoView(); }); w.appendChild(eb); }
    }
  }
  // サムネ（動画のカバー）を選んだ記録。あとで再生数と合わせて見る（2026-12-10 remitech「投稿管理でこれの場合、ナチャの各SNSでしょ？それを追加すればいいはず」）
  // day.thumb = { cands 候補, pick 選んだ候補, by 選んだ人, why 根拠, url 投稿URL, views 再生数メモ }。SNS ごとの企画（tt・yt など）の日に入れる
  var THUMB = [['cands', T('候補', '후보')], ['pick', T('選んだ候補', '고른 후보')], ['by', T('選んだ人', '고른 사람')], ['why', T('根拠', '근거')], ['url', T('投稿URL', '게시물 URL')], ['views', T('再生数メモ', '조회수 메모')]];
  function thumbBox(day) {
    var t = day.thumb; if (!t || !THUMB.some(function (k) { return t[k[0]]; })) return null;
    var b = el('div', 'pm-slot pm-thumb'); b.appendChild(el('h3', null, T('🖼 サムネ（カバー）の記録', '🖼 썸네일(커버) 기록')));
    var dl = el('dl');
    THUMB.forEach(function (k) {
      var v = t[k[0]]; if (!v) return; dl.appendChild(el('dt', null, k[1])); var dd = el('dd');
      if (k[0] === 'url' && /^https:\/\//.test(v)) { var a = el('a', null, v); a.href = v; a.target = '_blank'; a.rel = 'noopener'; dd.appendChild(a); } else dd.textContent = v;
      dl.appendChild(dd);
    });
    b.appendChild(dl);
    // 投稿づくり・分析に渡すとき用（「項目: 値」の行でコピー）
    var r = el('div', 'pm-row'); r.appendChild(cpBtn(T('記録をコピー', '기록 복사'), thumbText(day))); b.appendChild(r);
    return b;
  }
  function thumbText(day) { var t = day.thumb || {}; return [(doc && doc.project || proj) + ' ' + (snsName(sns)) + ' ' + C.iso(day, mOf(day))].concat(THUMB.filter(function (k) { return t[k[0]]; }).map(function (k) { return k[1] + ': ' + t[k[0]]; })).join('\n'); }
  // AI が書き込むための口（記録はふだん AI が入れる。2026-12-10 remitech「いつもAIで記録するけど、入力しやすく、また投稿生成もしやすい形にする」）
  // 投稿管理を開いたブラウザ（書ける人のログイン）で：await pmThumb.set('nacha', 'tt', '2026-12-13', { cands, pick, by, why, url, views })
  // 決まった項目だけ入る（ほかは捨てる）。空文字の項目は消す。その月の企画がなければ、空の月を作ってから入れる。pmThumb.get(proj, sns, month) でその月の記録の一覧
  window.pmThumb = {
    keys: THUMB.map(function (k) { return k[0]; }),
    set: function (p, s, iso, rec) {
      var m = iso.slice(0, 7), key = s + '-' + m, date = +iso.slice(5, 7) + '/' + +iso.slice(8, 10);
      return C.get(p, key).then(function (j) {
        if (j.status === 404 || (j.status === 200 && !j.days)) j = C.blankMonth(p, s, m, '');
        else if (j.status !== 200) throw j; else delete j.status;
        var x = j.days.filter(function (d) { return d.date === date; })[0]; if (!x) throw { error: 'day' };
        var t = x.thumb || {}; THUMB.forEach(function (k) { if (rec && k[0] in rec) { var v = String(rec[k[0]] == null ? '' : rec[k[0]]).trim(); if (v) t[k[0]] = v; else delete t[k[0]]; } });
        if (Object.keys(t).length) { t.at = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 16); x.thumb = t; } else delete x.thumb;
        return C.put(p, j).then(function (r) { if (!r.ok) throw r; if (p === proj) { cache[key] = j; if (doc && doc.sns === s && doc.month === m) doc = j; if (names.indexOf(key) < 0) loadList(); else draw(); } return x.thumb || null; });
      });
    },
    get: function (p, s, m) { return C.get(p, s + '-' + m).then(function (j) { return (j.days || []).filter(function (d) { return d.thumb; }).map(function (d) { var o = { date: m + '-' + ('0' + d.date.split('/')[1]).slice(-2) }; Object.keys(d.thumb).forEach(function (k) { o[k] = d.thumb[k]; }); return o; }); }); }
  };
  // 予約する場所（posts.json の channels[].bookTools[sns] = {name,url}）
  function toolEl() {
    var t = ((((ACC || {}).channels || []).filter(function (c) { return c.id === proj; })[0] || {}).bookTools || {})[sns === 'igs' ? 'ig' : sns]; if (!t || !t.url) return null;
    var d = el('div', 'pm-tool'); d.appendChild(el('span', null, T('予約する場所', '예약하는 곳')));
    var a = el('a', null, T(t.name + ' を開く ↗', t.name + ' 열기 ↗')); a.href = t.url; a.target = '_blank'; a.rel = 'noopener'; d.appendChild(a); return d;
  }
  // 案 B：1行が1つのボタン。色は予約管理と同じ（緑＝確定・黄点線＝仮・赤＝過ぎたのにまだ・灰＝まだ）。押すと bookToggle（予約管理の丸と同じ動き）
  function bookBigEl(day, x) {
    if (x.chk) return checkBigEl(day, x);
    var di = C.iso(day, mOf(day)), st = x.st, own = green();
    var can = st !== 'skip' && canBook(x.r) && !(pending && pending.view) && !(st === 'ok' && !own);
    var late = st === 'todo' && di < C.todayKst() && hasText(day);
    var nm = R.nameOf ? R.nameOf(proj, x.r) : { kind: x.r.label || '' };
    var mark = st === 'ok' ? '●' : st === 'tmp' ? '◐' : st === 'skip' ? '－' : '○';
    var b = el(can ? 'button' : 'div', 'pm-bb ' + (st === 'ok' ? 'ok' : st === 'tmp' ? 'tmp' : st === 'skip' ? 'skip' : late ? 'late' : 'todo'));
    b.appendChild(el('b', null, mark + ' ' + (x.r.showTime || x.r.time || '') + ' ' + (nm.kind || '') + '　' + stText(st).replace(/^✓ /, '')));
    var fx = BK.memos['ok|' + R.slotKeyOf(proj, x.r, di)] || '', who = '';
    if (st === 'ok' && fx) { var m = fx.match(/^(owner|role:([^:]*)):(\d{4})-(\d\d)-(\d\d)$/); who = m ? T('確定 ', '확정 ') + (+m[4]) + '/' + (+m[5]) + ' ' + (m[1] === 'owner' ? T('オーナー', '오너') : m[2]) : ''; }
    var hint = !can ? (st === 'ok' ? T('戻せるのはオーナーとジソンだけ', '되돌리기는 오너와 지손만') : '') :
      st === 'ok' ? T('押すと取り消し', '누르면 취소') : st === 'tmp' ? (own ? T('確定まだ・押すと確定（緑）', '확정 전·누르면 확정(초록)') : T('確定まだ・押すと取り消し', '확정 전·누르면 취소')) :
      own ? T('予約したら押す（緑になる）', '예약했으면 누르기(초록)') : T('予約したら押す（仮チェック・黄）', '예약했으면 누르기(임시·노랑)');
    var sub = [who, late ? T('時刻を過ぎています', '시간이 지났습니다') : '', hint].filter(Boolean).join(T(' ・ ', ' · '));
    if (sub) b.appendChild(el('span', null, sub));
    if (can) { b.type = 'button'; b.addEventListener('click', function () { bookToggle(day, x, b); }); }
    return b;
  }
  // 確認だけの行：押すと予約管理の「投稿確認完了」（青。memos post|枠の鍵 = done）。もう一度で取り消し。投稿時刻を過ぎてから押せる
  function checkBigEl(day, x) {
    var di = C.iso(day, mOf(day)), tm = R.timeOn(proj, x.r, di), done = x.post === 'done', miss = x.post === 'miss';
    var open = nowK() >= di + ' ' + tm, can = canBook(x.r) && !(pending && pending.view) && open;
    var nm = R.nameOf ? R.nameOf(proj, x.r) : { kind: x.r.label || '' };
    var b = el(can ? 'button' : 'div', 'pm-bb chk' + (done ? ' done' : miss ? ' late' : ''));
    b.appendChild(el('b', null, (done ? '✓ ' : '◇ ') + (x.r.showTime || tm) + ' ' + (nm.kind || '') + '　' + (done ? T('投稿確認済み', '게시 확인 완료') : miss ? T('投稿ミス', '게시 미스') : T('担当 ', '담당 ') + x.chk)));
    b.appendChild(el('span', null, (done ? T('担当 ', '담당 ') + x.chk + T(' ・ 押すと取り消し', ' · 누르면 취소') : !open ? T('予約はしない・', '예약은 안 함·') + tm + T(' を過ぎたらアップロードを確認', ' 이후 업로드 확인') : T('予約はしない・アップロードされていたら押す', '예약은 안 함·업로드됐으면 누르기'))));
    if (can) { b.type = 'button'; b.addEventListener('click', function () {
      var k = 'post|' + R.slotKeyOf(proj, x.r, di), v = done ? '' : 'done'; b.disabled = true;
      bookPost({ kind: 'm', key: k, value: v }).then(function (e) {
        if (e) { b.disabled = false; toast(e === 'scope' || e === 'login' ? T('この行を変える権限がありません', '이 행을 바꿀 권한이 없습니다') : T('通信できませんでした', '통신하지 못했습니다')); return; }
        BK.memos[k] = v; keepOpen = di; draw(); toast(v ? T('投稿確認完了にしました', '게시 확인 완료로 했습니다') : T('取り消しました', '취소했습니다'));
      });
    }); }
    return b;
  }
  function bookRowEl(day, x, inSlot) {
    if (x.chk) { var rw = el('div', 'pm-bk'); rw.appendChild(el('span', 'pm-bkn', (x.r.label || '') + ' ' + (x.r.showTime || x.r.time || ''))); rw.appendChild(el('span', 'pm-dot' + (x.post === 'done' ? ' chk' : ''), x.post === 'done' ? T('✓ 投稿確認済み', '✓ 게시 확인 완료') : T('担当 ', '담당 ') + x.chk + T('（確認だけ）', '(확인만)'))); return rw; }
    var row = el('div', 'pm-bk'); row.appendChild(el('span', 'pm-bkn', inSlot ? T('予約', '예약') : (x.r.label || '') + ' ' + (x.r.showTime || x.r.time || '')));
    // 押せる人は「✓ 予約済み」「仮チェック」をもう一度押すと取り消し。別の取り消しボタンは出さない（2026-12-09 remitech「予約済みを再度押して取り消しに。取り消しボタンは不要」）
    var can = x.st !== 'skip' && canBook(x.r) && !(pending && pending.view) && !(x.st === 'ok' && !green());
    var undo = can && (x.st === 'ok' || (x.st === 'tmp' && !green()));
    var dot = el(undo ? 'button' : 'span', 'pm-dot' + (x.st === 'ok' ? ' ok' : x.st === 'tmp' ? ' tmp' : x.st === 'todo' && C.iso(day, mOf(day)) < C.todayKst() && hasText(day) ? ' late' : '') + (undo ? ' pm-undo' : ''), stText(x.st));
    if (undo) { dot.type = 'button'; dot.title = T('もう一度押すと取り消し', '다시 누르면 취소'); dot.addEventListener('click', function () { bookToggle(day, x, dot); }); }
    row.appendChild(dot);
    if (can && !undo) {
      var bt = el('button', 'btn sm', x.st === 'todo' ? T('投稿予約', '게시 예약') : T('確定する', '확정'));
      bt.type = 'button'; bt.addEventListener('click', function () { bookToggle(day, x, bt); }); row.appendChild(bt);
    }
    return row;
  }
  // 投稿のいちばん遅い時刻（韓国時間）と、それを過ぎたか
  function postTime(day) { return (day.slots || []).map(function (s) { return s.time || ''; }).filter(Boolean).sort().pop() || '00:00'; }
  function nowK() { return new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 16).replace('T', ' '); }
  // リプライの時間（2026-12-09 remitech「リプライ作業はSNS別効率的な時間差と投稿誤差を適用する」）
  // 予約投稿は数分おくれて出る（例 NACHA X 20:00 → 20:04）ので、投稿時刻＋誤差 10 分から押せる。
  // from＝始めてよい時刻（分）、to＝ここまでに（分）。過ぎたら赤・やり残し。どの SNS も最初の1時間の反応が大事（Buffer など）
  // X：自分の投稿への返信なので出てすぐ（＋10分〜1時間）。IG・FB：コメントが付くのを待ってから（＋30分〜1時間半）
  var DRIFT = 10, RT = { x: [DRIFT, 60], ig: [30, 90], fb: [30, 90] }, RT0 = [30, 120];
  function rt() { return RT[sns] || RT0; }
  function plusK(di, hm, min) { var t = new Date(Date.parse(di + 'T' + hm + ':00Z') + min * 6e4).toISOString(); return t.slice(0, 10) + ' ' + t.slice(11, 16); }
  function replyAt(day, k, it) { var di = C.iso(day, mOf(day)), r = rNext(di), pt = (it && it.time) || postTime(day); return r ? plusK(addD(di, 1), r.at, k ? RT.x[1] : 0) : plusK(di, pt, rt()[k]); }
  // 押せるのは投稿が出てから（翌朝まとめての SNS も、投稿＋誤差のあとなら早めに返してよい）
  function replyFrom(day, it) { var di = C.iso(day, mOf(day)), pt = (it && it.time) || postTime(day); return rNext(di) ? plusK(di, pt, DRIFT) : replyAt(day, 0, it); }
  function replyOpen(day, it) { return nowK() >= replyFrom(day, it); }
  function replyLate(day, it) { return nowK() >= replyAt(day, 1, it); }
  function hmOf(day, v) { return v.slice(0, 10) === C.iso(day, mOf(day)) ? v.slice(11) : +v.slice(5, 7) + '/' + +v.slice(8, 10) + ' ' + v.slice(11); }
  function replyWin(day, it) { var a = replyAt(day, 0, it), b = replyAt(day, 1, it); return hmOf(day, a) + '〜' + (a.slice(0, 10) === b.slice(0, 10) ? b.slice(11) : hmOf(day, b)); }
  // Reply のコピー・リプライ投稿（2026-12-09 remitech「リプライ完了ボタンを作って」→「リプライ投稿ってボタンが必要。押したらリプライ投稿済み」。記録は day.replyDone {at, by}。もう一度押すと取り消し）
  // 投稿の前は押せない（2026-12-09 remitech「９日はまだ投稿ないためリプライできないよ」）
  function replyCtl(day, it) {
    it = it || { key: 'reply', text: day.reply || '', done: rDone(day), time: postTime(day) };
    var out = [], rr = el('div', 'pm-row'), dn = it.done, pt = it.time || postTime(day);
    if (it.text) rr.appendChild(cpBtn(T('Reply をコピー', 'Reply 복사'), it.text));
    if (!dn && !replyOpen(day, it)) rr.appendChild(el('span', 'pm-meta', T('投稿（', '게시 (') + pt + T('）のあと、', ') 후 ') + hmOf(day, replyFrom(day, it)) + T(' から「リプライ投稿」を押せます', ' 부터 「답글 게시」를 누를 수 있습니다')));
    else if (write && !(pending && pending.view)) { var db = el('button', dn ? 'pm-cp' : 'btn sm', dn ? T('投稿済みを取り消す', '게시 완료 취소') : T('リプライ投稿', '답글 게시')); db.type = 'button'; var s0 = sns, d0 = doc; db.addEventListener('click', function () { withSns(s0, d0, function () { mark(day, it.key, db); }); }); rr.appendChild(db); }
    out.push(rr);
    if (dn) out.push(el('p', 'pm-done', T('✓ リプライ投稿済み ', '✓ 답글 게시 완료 ') + when(dn)));
    else out.push(el('p', 'pm-meta' + (replyLate(day, it) ? ' pm-late' : ''), T('リプライの目安 ', '답글 기준 ') + replyWin(day, it) + (rNext(C.iso(day, mOf(day))) ? T('（翌朝 ', ' (다음 날 아침 ') + rNext(C.iso(day, mOf(day))).at.replace(/^0/, '') + T(' に確認。タスクの「20時リプ」）', ' 확인. 태스크 「20시 답글」)') : T('（予約投稿のずれも見込んだ時間）', ' (예약 게시 오차 포함)'))));
    if (!dn && !write && replyOpen(day, it)) out.push(el('p', 'pm-meta', T('「リプライ投稿」は、書ける人が押せます', '「답글 게시」는 편집 권한이 있는 사람이 누를 수 있습니다')));
    return out;
  }
  // ---- 作業の上：やり残しと「今日やること」（2026-12-09 remitech が UI 案 A を選んだ）----
  function md(day, di) { var dt = new Date(di + 'T00:00:00Z'); return day.date + T('（', '(') + (day.dow || DOWS[dt.getUTCDay()]) + T('）', ')'); }
  function openDay(di) { wk = anch(di); sel = di; draw(); }
  function todo(t) {
    var out = [];
    allDays().forEach(function (day) {
      // 直近3日だけ（古い日まで出すと並びすぎるため）
      var di = C.iso(day, mOf(day)); if (di > t || new Date(t) - new Date(di) > 3 * 864e5) return;
      if (di < t && hasText(day) && bookRows(day).some(function (x) { return !x.chk && x.st === 'todo'; })) out.push([di, md(day, di) + T('の予約がまだです', ' 예약이 아직입니다')]);
      replyItems(day).forEach(function (it) {
        if (it.text && !it.done && replyLate(day, it) && di >= '2026-12-09') out.push(  // リプライ完了の記録は 12/9 から
          [di, md(day, di) + (it.label ? '（' + it.label + '）' : '') + T('のリプライがまだです', ' 답글이 아직입니다')]);
      });
    });
    return out;
  }
  // ---- 画像（2026-12-09 remitech「やりやすいのでやっていいよ」）----
  // デザイナーがその日の画像を入れる → 予約する人がここから「画像をコピー」して Typefully・Slack に貼る。PC のフォルダを使わない
  var IMGS = {}, URLS = {};  // 'proj|x-2026-12' → { '2026-12-15': meta } ／ 'proj|x|2026-12-15|at' → blob URL
  function imgItems(name) {
    var k = proj + '|' + name;
    if (!IMGS[k]) IMGS[k] = C.imgList(proj, name).then(function (j) { if (j.status !== 200) { delete IMGS[k]; return {}; } var it = j.items || {}; var p = j.sels || {}; if (!j.sels) Object.keys(j.picks || {}).forEach(function (d) { p[d] = [j.picks[d]]; }); NEARF = j.near || null; nearBar(); CAND[k] = { c: j.cands || {}, p: p, t: j.tents || {}, b: j.bads || {}, i: it }; return it; }, function () { delete IMGS[k]; return {}; });
    return IMGS[k];
  }
  // 候補の原寸
  function fullBlob(p, s, di, n, m) {
    var k = [p, s, di, n, m.at].join('|');
    if (!URLS[k]) URLS[k] = C.imgGet(p, s, di, n).catch(function (e) { delete URLS[k]; throw e; });
    return URLS[k];
  }
  var OBJ = new WeakMap();  // blob → 画面で使う URL（描き直すたびに作らない）
  function urlOf(b) { if (!OBJ.has(b)) OBJ.set(b, URL.createObjectURL(b)); return OBJ.get(b); }
  function copyImg(get) {  // get() は画像の Promise（押してから読む）
    if (!window.ClipboardItem || !navigator.clipboard || !navigator.clipboard.write) { toast(T('このブラウザではコピーできません。「保存」を使ってください', '이 브라우저에서는 복사할 수 없습니다. 「저장」을 쓰세요')); return; }
    toast(T('画像を読んでいます…', '이미지를 읽는 중…'));
    var got = get();
    navigator.clipboard.write([new ClipboardItem({ 'image/png': got.then(toPng) })]).then(function () { toast(T('画像をコピーしました（貼りつけできます）', '이미지를 복사했습니다 (붙여넣기 가능)')); }, function () { got.then(function () { toast(T('コピーできませんでした', '복사하지 못했습니다')); }, noFull); });
  }
  // 置いてあるのは WebP（画素は元と同じ）。名前が .png なら PNG に戻して渡す
  function saveImg(get, file) { return get().then(function (b) { return b.type === 'image/webp' && /\.png$/i.test(file) ? toPng(b) : b; }).then(function (b) { var a = el('a'); a.href = urlOf(b); a.download = file; document.body.appendChild(a); a.click(); a.remove(); }, noFull); }
  function noFull(e) { toast(e && e.status === 404 ? T('FULL SIZE が見つかりません', 'FULL SIZE 를 찾을 수 없습니다') : T('画像を読めませんでした', '이미지를 읽지 못했습니다')); }
  // 画像を変えたあと：シンプルな画面ではカレンダー・一覧の小さい画像も変わるよう全部描き直す（編集の途中は、書いた文を消さないようその箱だけ）
  function redraw(show) { if (isSimple() && editing === null) draw(); else show(); }
  function toPng(blob) {
    if (blob.type === 'image/png') return Promise.resolve(blob);
    return (blob.type === 'image/webp' ? C.imgPng(blob) : Promise.resolve(null)).then(function (p) {
      return p || createImageBitmap(blob).then(function (b) { var c = document.createElement('canvas'); c.width = b.width; c.height = b.height; c.getContext('2d').drawImage(b, 0, 0); return new Promise(function (ok) { c.toBlob(ok, 'image/png'); }); });
    });
  }
  function sizeOf(file) { return createImageBitmap(file).then(function (b) { var r = [b.width, b.height]; b.close && b.close(); return r; }, function () { return [0, 0]; }); }
  // その日の image（has・file）を最新の記録に書く（ほかの人の編集を消さないよう読み直してから）
  // 続けて押しても、前の保存が終わってから次を書く（同じ月の記録を上書きし合わないため）
  var DAYQ = Promise.resolve();
  function setDayImage(day, has, file) { var key = doc.sns + '-' + mOf(day), p = proj, go = function () { return p === proj ? putDayImage(key, day, has, file) : null; }; return DAYQ = DAYQ.then(go, go); }
  function putDayImage(key, day, has, file) {
    return C.get(proj, key).then(function (j) {
      if (j.status !== 200 || !j.days) return;
      delete j.status; var x = j.days.filter(function (d) { return d.date === day.date; })[0]; if (!x) return;
      x.image = { has: has, file: file || '' };
      return C.put(proj, j).then(function (r) { if (r.ok) { j.savedAt = r.at; j.savedBy = me.id; cache[key] = j; if (doc.month === j.month) doc = j; day.image = x.image; } });
    });
  }
  // ---- 1日に何枚も（候補1〜4）。軽い画像をならべ、押すと原寸（2026-12-29 remitech「投稿するイメージまでアップして見せる」「できればFULL SIZE」）----
  var CAND = {}, SMALL = {}, NMAX = 20;
  function candOf(name) { return CAND[proj + '|' + name] || (CAND[proj + '|' + name] = { c: {}, p: {}, t: {}, i: {} }); }
  // その日の画像：c＝番号→説明（前からある1日1枚の画像は 0 番）、s＝選んだ番号（投稿の順。0番だけの日は選ばなくても確定）
  function dayImgs(name, di, p) {
    var cd = CAND[(p || proj) + '|' + name] || { c: {}, p: {}, i: {} }, c = Object.assign({}, cd.c[di]); if (cd.i[di]) c[0] = cd.i[di];
    return { c: c, ks: Object.keys(c).map(Number).sort(function (a, b) { return a - b; }), b: ((cd.b || {})[di] || []).filter(function (n) { return c[n]; }), s: (cd.p[di] || (c[0] ? [0] : [])).filter(function (n) { return c[n]; }) };
  }
  function smallUrl(p, s, di, n, at) {
    var k = [p, s, di, n, at].join('|');
    if (!SMALL[k]) SMALL[k] = C.imgGet(p, s, di, n, n > 0).then(function (b) { return URL.createObjectURL(b); }).catch(function (e) { delete SMALL[k]; throw e; });
    return SMALL[k];
  }
  // 見えるところに来てから読む（1か月で100枚をこえるため）
  var SEE = window.IntersectionObserver ? new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { SEE.unobserve(e.target); e.target._load(); } }); }, { rootMargin: '300px' }) : null;
  function smallImg(di, n, m, p, s) {
    var im = el('img'); p = p || proj; s = s || sns; im.alt = m.file || di + ' ' + n; im.width = 320; im.height = Math.round(320 * (m.h || 9) / (m.w || 16));
    im._load = function () { smallUrl(p, s, di, n, m.at).then(function (u) { im.src = u; }, function () { im.replaceWith(el('span', 'pm-nog', T('読めませんでした', '읽지 못했습니다'))); }); };
    if (SEE) SEE.observe(im); else im._load(); return im;
  }
  // 軽い画像を作る（横 640px の JPEG。1枚 60KB くらい）
  function makeSmall(file) {
    return createImageBitmap(file).then(function (b) {
      var w = Math.min(640, b.width), h = Math.round(b.height * w / b.width), c = document.createElement('canvas'); c.width = w; c.height = h;
      var x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.imageSmoothingQuality = 'high'; x.drawImage(b, 0, 0, w, h);
      var r = { w: b.width, h: b.height }; b.close && b.close();
      return new Promise(function (ok, ng) { c.toBlob(function (o) { if (!o) { ng({ error: 'image' }); return; } r.blob = o; ok(r); }, 'image/jpeg', 0.82); });
    });
  }
  // 軽い画像（品質90、約10分の1）だけを置くプロジェクト。元の画像は Google Drive に置き、日の drive: { 案の番号: 'https://drive.google.com/…' } のリンクで開く
  // （2026-12-30 remitech「Google driveってところで高画質を保存するのがいいかも」。ナチャも同じ形にするときは LIGHT に足す）
  var LIGHT = { reel: true };
  function driveUrl(day, n) { var u = String((day.drive || {})[n] || ''); return /^https:\/\/drive\.google\.com\//.test(u) ? u : ''; }
  function driveLink(day, n) { var u = driveUrl(day, n); if (!u) return null; var a = el('a', 'pm-cp', T('元の画像を開く（Drive）↗', '원본 이미지 열기 (Drive) ↗')); a.href = u; a.target = '_blank'; a.rel = 'noopener'; return a; }
  // 画素が同じ軽い形にしてから、原寸 → 軽い画像 の順に送る（軽い画像が入って初めて一覧に出る）
  function sendCand(p, s, di, n, f) {
    return makeSmall(f).then(function (t) {
      return (LIGHT[p] ? C.imgLight(f) : C.imgPack(f)).then(function (g) { return C.imgPut(p, s, di, g, t.w, t.h, { n: n, file: f.name }).then(function (j) { if (!j.ok) throw j; return C.imgPut(p, s, di, t.blob, t.w, t.h, { n: n, th: true, size: g.size, type: g.type, file: f.name }); }); });
    }).then(function (j) { if (!j.ok) throw j; var cd = CAND[p + '|' + s + '-' + di.slice(0, 7)] || (CAND[p + '|' + s + '-' + di.slice(0, 7)] = { c: {}, p: {}, t: {}, i: {} }); (cd.c[di] = cd.c[di] || {})[n] = j.item; return j.item; });
  }
  function candFile(name, di) { var x = dayImgs(name, di); return x.s.map(function (n) { return x.c[n].file || ''; }).filter(Boolean).join(', '); }
  // バツ＝使わない画像の印（2026-12-30 remitech「ばつって投稿管理からクリックできるように」「全部罰も必要」）。画像は消えず、もう一度押すと戻る
  // 選んでいた画像をバツにすると、残りの案の1枚目が仮になる。残りがなければ「どれも選ばない」。戻したときは仮
  function okLeft(x) { return x.ks.filter(function (n) { return x.b.indexOf(n) < 0; }); }
  function setBad(day, di, name, ns, on, done) {
    var cd = candOf(name), x = dayImgs(name, di), b = x.b.filter(function (n) { return ns.indexOf(n) < 0; }); if (on) b = b.concat(ns);
    var was = cd.b || (cd.b = {}), old = was[di]; was[di] = b;
    var s = x.s.filter(function (n) { return b.indexOf(n) < 0; }), left = okLeft(dayImgs(name, di)), tmp = tent(name, di); if (!s.length && left.length) { s = [left[0]]; tmp = true; }
    was[di] = old; if (!old) delete was[di];
    setPicks(day, di, name, s, tmp, done, b, on ? T('バツにしました。もう一度押すと戻ります', '제외했습니다. 다시 누르면 되돌립니다') : T('バツを取り消しました', '제외를 취소했습니다'));
  }
  function badBtn(day, di, name, n, done, cls) {
    var on = dayImgs(name, di).b.indexOf(n) >= 0, b = el('button', 'pm-cp pm-bad' + (on ? ' on' : '') + (cls || ''), on ? T('バツを取り消す', '제외 취소') : T('✕ バツにする', '✕ 제외')); b.type = 'button'; b.setAttribute('aria-pressed', String(on));
    b.addEventListener('click', function () { setBad(day, di, name, [n], !on, function () {}); done(); }); return b;
  }
  function tent(name, di) { return !!((candOf(name).t || {})[di]); }
  function stTag(name, di) {
    var x = dayImgs(name, di), k = x.s.length > 1 ? ' ' + x.s.length + T('枚', '장') : '';
    return !x.ks.length ? el('span', 'pm-dot', T('画像なし', '이미지 없음')) : !okLeft(x).length ? el('span', 'pm-dot late', T('✕ 全部バツ', '✕ 모두 제외')) : !x.s.length ? el('span', 'pm-dot late', T('未選択', '미선택')) : tent(name, di) ? el('span', 'pm-dot tmp', T('仮（おすすめ）', '임시 (추천)') + k) : el('span', 'pm-dot ok', T('✓ 確定', '✓ 확정') + k);
  }
  // 選んだ番号を保存する。続けて押しても、保存は1つずつ・いちばん新しい形だけ（同じ鍵は1秒に1回まで書けるため）
  var PICKQ = {};
  function setPicks(day, di, name, ns, tmp, done, bad, msg) {
    var p = proj, s = sns, k = p + '|' + name + '|' + di, cd = candOf(name), q = PICKQ[k] || (PICKQ[k] = { back: [cd.p[di], cd.t[di], (cd.b || {})[di]] });
    if (!cd.b) cd.b = {}; bad = (bad || cd.b[di] || []).filter(function (n) { return ns.indexOf(n) < 0; }); if (bad.length) cd.b[di] = bad; else delete cd.b[di];  // 選んだ画像のバツは外れる
    cd.p[di] = ns; if (tmp && ns.length) cd.t[di] = true; else delete cd.t[di];
    q.want = { ns: ns, tmp: !!tmp, bad: bad, msg: msg }; if (done) q.done = done; if (q.on) return; q.on = true;
    (function next() {
      var w = q.want; q.want = null;
      C.imgPicks(p, s, di, w.ns, w.tmp, w.bad).then(function (j) { if (!j.ok) throw j; q.back = [w.ns, w.tmp, w.bad]; return new Promise(function (ok) { setTimeout(ok, 1100); }); }).then(function () {
        if (q.want) { next(); return; }
        delete PICKQ[k]; if (p !== proj) return;
        var has = okLeft(dayImgs(name, di)).length > 0, fl = candFile(name, di), im = day.image || {};
        return (w.msg && !!im.has === has && (im.file || '') === fl ? Promise.resolve() : setDayImage(day, has, fl)).then(function () { toast(w.msg ? w.msg : w.ns.length ? (w.tmp ? T('仮で選びました：', '임시로 골랐습니다: ') : T('確定しました：', '확정했습니다: ')) + w.ns.length + T('枚', '장') : T('どれも選んでいません', '선택한 이미지가 없습니다')); if (q.done) q.done(); });
      }).catch(function (j) { delete PICKQ[k]; cd.p[di] = q.back[0]; if (!cd.p[di]) delete cd.p[di]; if (q.back[1]) cd.t[di] = true; else delete cd.t[di]; if (q.back[2] && q.back[2].length) cd.b[di] = q.back[2]; else delete cd.b[di]; toast(T('保存できませんでした', '저장하지 못했습니다') + (j && (j.error || j.status) ? err(j) : '')); if (q.done) q.done(); });
    })();
  }
  // 置き場所が残り少ないとき、いちばん上に出す（書ける人だけ。押すと片づけ）
  var NEARF = null;
  function nearBar() {
    var b = $('pmFull'), h = document.querySelector('.pm-head'); if (!NEARF) { if (b) b.remove(); return; }
    if (!b && h) { b = el('button', 'pm-bb late pm-full'); b.type = 'button'; b.id = 'pmFull'; b.addEventListener('click', storeView); h.parentNode.insertBefore(b, h); }
    if (b) b.textContent = T('画像の置き場所が残り少なくなっています（', '이미지 저장 공간이 얼마 남지 않았습니다 (') + mb(NEARF.bytes) + ' / ' + mb(NEARF.cap) + T('）。押すと片づけられます', '). 누르면 정리할 수 있습니다');
  }
  // 画像の容量と片づけ（「⋯」から）。消すのは押したときだけ。出すのは、投稿確認（青）から1か月たった日の、選ばなかった画像
  function mb(b) { return (b / 1e6).toFixed(b < 1e7 ? 1 : 0) + 'MB'; }
  function shown(s, di) {  // 投稿確認が全部すんだ日だけ。確認メモに公開日が書いてあれば、おそいほうから数える
    var rows = R && ROWS ? R.rowsIn(ROWS.groups || [], proj).filter(function (r) { return pfOf(s).indexOf((r.platforms || ['X'])[0]) >= 0 && ['off', 'skip'].indexOf(R.stateIn({ slots: BK.slots, memos: BK.memos, local: {}, yuyu: { months: new Set(), days: {} } }, proj, r, di)) < 0; }) : [], last = di;
    if (!rows.length || !rows.every(function (r) { var k = R.slotKeyOf(proj, r, di), m = String(BK.memos['note|' + k] || '').match(/(20\d\d)[-\/.年](\d{1,2})[-\/.月](\d{1,2})/); if (m) { var v = m[1] + '-' + ('0' + m[2]).slice(-2) + '-' + ('0' + m[3]).slice(-2); if (v > last) last = v; } return BK.memos['post|' + k] === 'done'; })) return false;
    return addD(last, 30) <= C.todayKst();
  }
  function storeView() {
    var d = el('dialog', 'pm-big pm-store'), p = proj, close = function () { d.close(); }; document.body.appendChild(d);
    d.addEventListener('close', function () { d.remove(); }); d.addEventListener('click', function (e) { if (e.target === d) close(); });
    var top = el('div', 'pm-bt'), x = el('button', 'pm-cp', T('閉じる', '닫기')); x.type = 'button'; x.addEventListener('click', close); top.appendChild(el('b', null, T('画像の容量・片づけ', '이미지 용량·정리'))); top.appendChild(x); d.appendChild(top);
    var w = el('div', null, T('数えています…', '계산 중…')); w.setAttribute('role', 'status'); d.appendChild(w); d.showModal();
    C.imgStore(p).then(function (j) {
      if (j.status !== 200) { w.textContent = T('読めませんでした', '읽지 못했습니다') + err(j); return; }
      w.textContent = ''; w.appendChild(el('p', null, mb(j.bytes) + ' / ' + mb(j.limit) + T('（全プロジェクトの合計。', ' (전체 프로젝트 합계. ') + mb(j.cap) + T('で新しい画像を止めます）', '에서 새 이미지를 막습니다)') + T(' あと ', ' 남은 용량 ') + mb(Math.max(0, j.cap - j.bytes))));
      var bar = el('div', 'pm-bar' + (j.near ? ' hot' : '')), f = el('i'); f.style.width = Math.max(1, Math.min(100, j.bytes / j.limit * 100)) + '%'; bar.appendChild(f); w.appendChild(bar);
      var by = {}; (j.olds || []).filter(function (o) { return shown(o.sns, o.date); }).forEach(function (o) { var k = o.sns + '-' + o.date.slice(0, 7); (by[k] = by[k] || []).push(o); });
      // 残りが少ないときだけ：古い確定画像を強く圧縮（元の画質には戻せない）
      var ke = j.near ? (j.keeps || []).filter(function (o) { return shown(o.sns, o.date); }) : [];
      if (ke.length) {
        var kb = el('button', 'pm-cp', T('強く圧縮する', '강하게 압축')); kb.type = 'button';
        kb.addEventListener('click', function () {
          if (kb.dataset.sure !== '1') { kb.dataset.sure = '1'; kb.textContent = ke.length + T('枚を圧縮する（元の画質には戻せません）', '장 압축 (원래 화질로 되돌릴 수 없음)'); return; }
          kb.disabled = true; var ok = 0;
          ke.reduce(function (q, o) { return q.then(function () { return C.imgStrong(p, o.sns, o.date, o.n, o).then(function (z) { if (z.ok) ok++; kb.textContent = ok + ' / ' + ke.length; }, function () {}); }); }, Promise.resolve()).then(function () { IMGS = {}; URLS = {}; kb.textContent = ok + T('枚を圧縮しました', '장을 압축했습니다'); });
        });
        var kr = el('div', 'pm-row'); kr.appendChild(el('span', null, T('古い確定画像 ', '오래된 확정 이미지 ') + ke.length + T('枚・', '장·') + mb(ke.reduce(function (t, o) { return t + o.size; }, 0)))); kr.appendChild(kb); w.appendChild(kr);
        w.appendChild(el('p', 'pm-meta', T('見た目はほぼ同じまま、約10分の1になります。', '보기에는 거의 같고 약 1/10 크기가 됩니다.')));
      }
      w.appendChild(el('b', null, T('消してもよい画像', '삭제해도 되는 이미지'))); w.appendChild(el('p', 'pm-meta', T('投稿を確認してから1か月たった日の、選ばなかった案です。押すまで消えません。', '게시 확인 후 1개월이 지난 날의, 고르지 않은 시안입니다. 누르기 전에는 삭제되지 않습니다.')));
      if (!Object.keys(by).length) w.appendChild(el('p', null, T('いまはありません', '지금은 없습니다')));
      Object.keys(by).sort().forEach(function (k) {
        var a = by[k], r = el('div', 'pm-row'), lab = ({ x: 'X', ig: 'Instagram', igs: T('IGストーリー', 'IG 스토리'), fb: 'Facebook', tt: 'TikTok', yt: 'YouTube' }[k.split('-')[0]] || k.split('-')[0]) + ' ' + k.split('-')[1] + '/' + +k.split('-')[2] + '：' + a.length + T('枚・', '장·') + mb(a.reduce(function (t, o) { return t + o.size; }, 0));
        var b = el('button', 'pm-cp', T('消す', '삭제')); b.type = 'button'; r.appendChild(el('span', null, lab)); r.appendChild(b); w.appendChild(r);
        w.appendChild(el('p', 'pm-meta', a.map(function (o) { return +o.date.slice(8) + '-' + o.n; }).join('  ')));
        b.addEventListener('click', function () {
          if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = a.length + T('枚を本当に消す（戻せません）', '장을 정말 삭제 (되돌릴 수 없음)'); return; }
          b.disabled = true; var ok = 0, ng = 0;
          a.reduce(function (q, o) { return q.then(function () { return C.imgDel(p, o.sns, o.date, o.n).then(function (z) { if (z.ok) { ok++; b.textContent = ok + ' / ' + a.length; } else ng++; }, function () { ng++; }); }); }, Promise.resolve()).then(function () { delete IMGS[p + '|' + k]; b.textContent = ok + T('枚を消しました', '장을 삭제했습니다') + (ng ? T('（消せなかった：', ' (실패: ') + ng + '）' : ''); if (p === proj && doc) draw(); });
        });
      });
    }, function () { w.textContent = T('通信できませんでした', '통신하지 못했습니다'); });
  }
  // その日の画像：何枚でも入れられ、丸を押して選んだものが確定（投稿する画像）。押した順が投稿の順。ほかは「ドラフト」にたたむ
  // （2026-12-29 remitech「複数のイメージをアップできるように」「そこから一つまたは複数枚を選択」「それは確定イメージである」）
  var DROPEN = {}, PERPOST = { x: 4 };
  function okImg(f) { return f && /^image\/(png|jpeg|webp)$/.test(f.type) && f.size <= 15e6; }
  function imgBox(day) {
    var di = C.iso(day, mOf(day)), name = sns + '-' + mOf(day), p = proj, s = sns, spec = C.imgSpec(sns, proj), box = el('div', 'pm-one1'), can = write && !(pending && pending.view);
    function put(fs) {
      fs = [].slice.call(fs || []); if (!fs.length) return;
      var ok = fs.filter(okImg), bad = fs.length - ok.length, c = dayImgs(name, di).c, free = []; for (var n = 1; n <= NMAX; n++) if (!c[n]) free.push(n);
      if (ok.length > free.length) { toast(T('1日に入れられるのは ', '하루에 넣을 수 있는 것은 ') + NMAX + T('枚までです。あと ', '장까지입니다. 앞으로 ') + free.length + T('枚入ります', '장 넣을 수 있습니다')); return; }
      if (!ok.length) { toast(T('PNG・JPEG・WebP で 15MB までの画像をえらんでください', 'PNG·JPEG·WebP, 15MB 이하 이미지를 고르세요')); return; }
      box.classList.add('busy'); DROPEN[di] = true; var in1 = 0, ng = 0, full = false;
      ok.reduce(function (q, f, i) { return q.then(function () { toast(T('入れています… ', '넣는 중… ') + (i + 1) + ' / ' + ok.length); return sendCand(p, s, di, free[i], f).then(function () { in1++; }, function (e) { ng++; if (e && e.error === 'full') full = true; }); }); }, Promise.resolve())
        .then(function () { return in1 ? setDayImage(day, true, candFile(name, di)) : null; }).catch(function () {}).then(function () {
          box.classList.remove('busy'); redraw(show);
          toast((in1 ? in1 + T('枚入れました。丸を押すと確定になります', '장 넣었습니다. 동그라미를 누르면 확정됩니다') : T('入れられませんでした', '넣지 못했습니다')) + (ng && in1 ? T('。入らなかった：', '. 실패: ') + ng + T('枚', '장') : '') + (full ? T('。置き場所がいっぱいに近いので止めました（「⋯」→ 画像の容量・片づけ）', '. 저장 공간이 거의 차서 멈췄습니다 (「⋯」→ 이미지 용량·정리)') : '') + (bad ? T('。使えない形：', '. 쓸 수 없는 파일: ') + bad + T('枚', '장') : ''));
        });
    }
    if (can) {  // ファイルをここへ落としても入れられる
      box.addEventListener('dragover', function (e) { e.preventDefault(); box.classList.add('drop'); });
      box.addEventListener('dragleave', function () { box.classList.remove('drop'); });
      box.addEventListener('drop', function (e) { e.preventDefault(); box.classList.remove('drop'); put(e.dataTransfer.files); });
    }
    var big = function (n) { bigView(day, di, name, n, function (chg) { if (chg) redraw(show); }); };
    function tile(x, n, large) {
      var m = x.c[n], at = x.s.indexOf(n), w = el('div', 'pm-tile' + (large ? ' big' : '') + (at >= 0 ? ' on' : '')), b = el('button', large ? 'pm-o1b' : 'pm-ci'); b.type = 'button'; b.setAttribute('aria-label', T('大きく見る', '크게 보기') + ' ' + (m.file || n)); b.appendChild(smallImg(di, n, m)); b.addEventListener('click', function () { big(n); }); w.appendChild(b); if (x.b.indexOf(n) >= 0) w.classList.add('bad');
      if (n) b.appendChild(el('span', 'pm-cn no', T('案', '시안') + n));
      if (at >= 0 && tent(name, di)) b.appendChild(el('span', 'pm-cn tmp', T('おすすめ', '추천')));
      if (can) {
        var c = el('button', 'pm-ck', at < 0 ? '' : x.s.length > 1 ? String(at + 1) : '✓'); c.type = 'button'; c.setAttribute('aria-pressed', String(at >= 0)); c.setAttribute('aria-label', at >= 0 ? T('確定から外す', '확정에서 빼기') : T('確定に入れる', '확정에 넣기')); c.title = c.getAttribute('aria-label');
        c.addEventListener('click', function () { var y = dayImgs(name, di).s; DROPEN[di] = true; setPicks(day, di, name, at >= 0 ? y.filter(function (k) { return k !== n; }) : tent(name, di) ? [n] : y.concat(n), false, function () { redraw(show); }); show(); }); w.appendChild(c);
        if (at < 0 && x.s.length) { var sw = el('button', 'pm-cp pm-sw', T('これに変える', '이걸로 변경')); sw.type = 'button'; sw.addEventListener('click', function () { DROPEN[di] = true; setPicks(day, di, name, [n], false, function () { redraw(show); }); show(); }); w.appendChild(sw); }
        w.appendChild(badBtn(day, di, name, n, show, ' pm-sw'));
      } else if (at >= 0 && x.s.length > 1) w.appendChild(el('span', 'pm-ck', String(at + 1)));
      return w;
    }
    // 選ぶ（まだ保存しない）→ 下の「確定する」で決まる（2026-12-29 remitech「イメージ確定機能があればいいな」）
    var cur = null;
    function choice(x, n, pick) {
      var m = x.c[n], w = el('div', 'pm-tile'), b = fitBox(el('button', 'pm-ci')), v = el('button', 'pm-cp pm-sw', T('大きく見る', '크게 보기')); b.type = v.type = 'button'; b.dataset.n = n;
      b.setAttribute('aria-label', (n ? T('案', '시안') + n : m.file || '') + T(' を選ぶ', ' 선택')); b.appendChild(smallImg(di, n, m)); if (n) b.appendChild(el('span', 'pm-cn no', T('案', '시안') + n)); if (x.s.indexOf(n) >= 0) b.appendChild(el('span', 'pm-cn tmp', T('おすすめ', '추천')));
      b.appendChild(el('span', 'pm-ck', '✓')); b.addEventListener('click', function () { pick(n); }); v.addEventListener('click', function () { big(n); });
      if (x.b.indexOf(n) >= 0) w.classList.add('bad'); var r2 = el('div', 'pm-two'); r2.appendChild(v); r2.appendChild(badBtn(day, di, name, n, function () { cur = null; show(); }, ' pm-sw')); w.appendChild(b); w.appendChild(r2); return w;
    }
    // その日の画像を全部バツに／全部戻す（2枚以上の日だけ）
    function allBad(x) {
      if (x.ks.length < 2) return null; var on = !okLeft(x).length, b = el('button', 'pm-cp pm-bad' + (on ? ' on' : ''), on ? T('全部のバツを取り消す', '모두 제외 취소') : T('✕ 全部バツにする', '✕ 모두 제외')); b.type = 'button';
      b.addEventListener('click', function () { cur = null; setBad(day, di, name, x.ks, !on, function () {}); show(); }); return b;
    }
    function fixBar(x) {  // 確定ずみの印と、取り消し（仮に戻す。画像は消えない）
      var w = el('div', 'pm-fix'); w.appendChild(el('b', null, T('✓ 画像は確定ずみ', '✓ 이미지 확정됨') + (x.s.length > 1 ? '（' + x.s.length + T('枚', '장') + '）' : x.s[0] ? '（' + T('案', '시안') + x.s[0] + '）' : '')));
      if (can) { var b = el('button', 'pm-cp', T('確定を取り消す', '확정 취소')); b.type = 'button'; b.addEventListener('click', function () { cur = null; setPicks(day, di, name, x.s, true, function () { redraw(show); }); show(); }); w.appendChild(b); }
      return w;
    }
    function show() {
      imgItems(name).then(function () {
        var x = dayImgs(name, di), rest = x.ks.filter(function (n) { return x.s.indexOf(n) < 0; }); box.textContent = '';
        var h = el('div', 'pm-o1h'); h.appendChild(el('b', null, T('投稿する画像', '게시할 이미지'))); h.appendChild(stTag(name, di)); box.appendChild(h);
        if (can && LIGHT[p]) box.appendChild(el('p', 'pm-meta', T('ここには軽い画像だけが入ります。元の画像は消さずに残してください。', '여기에는 가벼운 이미지만 들어갑니다. 원본은 지우지 말고 남겨 두세요.')));
        if (!x.ks.length) {
          var e = el(can ? 'label' : 'div', 'pm-o1n'); e.appendChild(el('span', null, T('この日の画像はまだありません', '이 날 이미지는 아직 없습니다')));
          if (can) { e.appendChild(el('small', null, T('＋ 画像を入れる（何枚でも）', '＋ 이미지 넣기 (여러 장 가능)'))); e.appendChild(fileIn(put, true)); } box.appendChild(e); return;
        }
        // まだ決めていない日（おすすめ＝仮、または未選択）：全部の案を同じ大きさでならべ、1枚選んで「確定する」
        // （2026-12-29 remitech「カレンダーで仮なのは、おすすめの一枚をみせること。くりっくして複数のイメージから一つを選ぶの」）
        if (can && (tent(name, di) || !x.s.length)) {
          box.appendChild(el('p', 'pm-pickh', okLeft(x).length ? T('画像を選んで「確定する」を押してください', '이미지를 고르고 「확정」을 누르세요') : T('全部バツです。ほかの画像を入れるか、バツを取り消してください', '모두 제외했습니다. 다른 이미지를 넣거나 제외를 취소하세요')));
          var g0 = el('div', 'pm-pick'), go = el('button', 'btn pm-go'), pick = function (n) {
            cur = n; [].forEach.call(g0.querySelectorAll('.pm-ci'), function (b) { var on = +b.dataset.n === n; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
            go.disabled = n === null; go.textContent = n === null ? T('画像を選んでください', '이미지를 고르세요') : T('✓ ', '✓ ') + (n ? T('案', '시안') + n : T('この画像', '이 이미지')) + T(' で確定する', '(으)로 확정');
          };
          x.ks.forEach(function (n) { g0.appendChild(choice(x, n, pick)); }); box.appendChild(g0); go.type = 'button'; box.appendChild(go); pick(x.c[cur] ? cur : x.s.length ? x.s[0] : null);
          go.addEventListener('click', function () { var n = cur; cur = null; setPicks(day, di, name, x.s.length > 1 && x.s.indexOf(n) === 0 ? x.s : [n], false, function () { redraw(show); }); show(); });
          var ad = el('label', 'pm-cp'); ad.appendChild(document.createTextNode(T('＋ 画像を入れる', '＋ 이미지 넣기'))); ad.appendChild(fileIn(put, true)); var rw = el('div', 'pm-row'), ab = allBad(x); rw.appendChild(ad); if (ab) rw.appendChild(ab); box.appendChild(rw); return;
        }
        if (x.s.length && !tent(name, di)) box.appendChild(fixBar(x));
        if (x.s.length) {
          var g1 = el('div', 'pm-sel' + (x.s.length > 1 ? ' many' : '')); x.s.forEach(function (n) { g1.appendChild(tile(x, n, true)); }); box.appendChild(g1);
          var r = el('div', 'pm-row'), n1 = x.s[0], v = el('button', 'pm-cp', T('FULL SIZEを保存', 'FULL SIZE 저장') + (x.s.length > 1 ? '（' + x.s.length + T('枚', '장') + '）' : '')); v.type = 'button';
          if (x.s.length === 1) { var q = el('button', 'pm-cp', T('画像をコピー', '이미지 복사')); q.type = 'button'; q.addEventListener('click', function () { copyImg(function () { return fullBlob(p, s, di, n1, x.c[n1]); }); }); r.appendChild(q); }
          v.addEventListener('click', function () { x.s.reduce(function (z, n, i) { return z.then(function () { return saveImg(function () { return fullBlob(p, s, di, n, x.c[n]); }, x.c[n].file || di + '-' + n + '.png'); }).then(function () { return new Promise(function (ok) { setTimeout(ok, i < x.s.length - 1 ? 400 : 0); }); }); }, Promise.resolve()); }); r.appendChild(v); x.s.forEach(function (n) { var a = driveLink(day, n); if (a) r.appendChild(a); });
          r.appendChild(el('small', 'pm-hint', x.s.length > 1 ? T('数字が投稿の順。画像を押すとFULL SIZEとコピー', '숫자가 게시 순서. 이미지를 누르면 FULL SIZE·복사') : T('画像を押すとFULL SIZE', '이미지를 누르면 FULL SIZE'))); box.appendChild(r);
          if (PERPOST[s] && x.s.length > PERPOST[s]) box.appendChild(el('p', 'pm-meta pm-warn', T('X は1つの投稿に画像4枚までです（いま ', 'X 는 게시물 하나에 이미지 4장까지입니다 (지금 ') + x.s.length + T('枚）', '장)')));
          var off = x.s.filter(function (n) { var m = x.c[n]; return m.w && m.h && Math.abs(m.w / m.h / (spec[0] / spec[1]) - 1) > 0.02; }); if (off.length) box.appendChild(el('p', 'pm-meta pm-warn', T('たて横の比率が規格（', '가로세로 비율이 규격(') + spec[0] + '×' + spec[1] + T('）と違います：', ')과 다릅니다: ') + off.map(function (n) { return x.c[n].w + '×' + x.c[n].h; }).join(', ')));
        } else box.appendChild(el('p', 'pm-meta pm-warn', can ? T('投稿する画像をまだ選んでいません。右上の丸を押すと確定になります（何枚でも）', '게시할 이미지를 아직 고르지 않았습니다. 오른쪽 위 동그라미를 누르면 확정됩니다 (여러 장 가능)') : T('投稿する画像はまだ決まっていません', '게시할 이미지가 아직 정해지지 않았습니다')));
        if (rest.length || can) {
          var dt = el('details', 'pm-dr'); dt.open = di in DROPEN ? DROPEN[di] : !x.s.length || (can && rest.length > 0 && di >= C.todayKst()); dt.appendChild(el('summary', null, rest.length ? T('ほかの案（ドラフト） ', '다른 시안 (드래프트) ') + rest.length + T('枚', '장') : T('画像を足す', '이미지 추가')));
          dt.addEventListener('toggle', function () { if (dt.isConnected) DROPEN[di] = dt.open; });
          var g = el('div', 'pm-cg'); rest.forEach(function (n) { g.appendChild(tile(x, n)); });
          if (can) { var a = el('label', 'pm-ci none'); a.appendChild(el('small', null, T('＋ 画像を入れる', '＋ 이미지 넣기'))); a.appendChild(el('span', 'pm-hint', T('何枚でも', '여러 장 가능'))); a.appendChild(fileIn(put, true)); g.appendChild(a); }
          dt.appendChild(g); if (can) { var ab2 = allBad(x); if (ab2) dt.appendChild(ab2); } box.appendChild(dt);
        }
      });
    }
    show(); return box;
  }
  // 小さい画像（カレンダー・一覧・帯）：選んだ1枚、なければ1日1枚の画像。見えるところに来てから読む。txt＝画像がない日に出す文
  // 縦長の SNS は、箱もその比率にする（切らずに全体が大きく見える。2026-12-30）
  function fitBox(e) { var q = C.imgSpec(sns, proj); if (q[1] > q[0]) { e.style.aspectRatio = q[0] + '/' + q[1]; e.classList.add('tall'); } return e; }
  function oneThumb(day, txt) {
    var di = C.iso(day, mOf(day)), name = sns + '-' + mOf(day), p = proj, s = sns, w = fitBox(el('span', 'pm-th'));
    var none = function (msg) { w.textContent = ''; w.classList.add('none'); if (txt) w.appendChild(el('span', 'pm-thx', txt)); w.appendChild(el('small', null, msg)); };
    imgItems(name).then(function () {
      var x = dayImgs(name, di, p), n = x.s.length ? x.s[0] : x.ks[0];
      if (!x.ks.length) { none(T('画像なし', '이미지 없음')); return; }
      w.appendChild(smallImg(di, n, x.c[n], p, s)); if (!okLeft(x).length) w.classList.add('bad');  // 印は画像に重ねず、日付の横に出す（calEl）
    });
    return w;
  }
  // ===== シンプルな画面（最初に見えるのは 日付・画像・文・状態 だけ）=====
  // 状態は1日に1つだけ：いちばん先にやることを出す。色は予約管理と同じ決まり
  function oneSt(day) {
    var di = C.iso(day, mOf(day)), t = C.todayKst(), all = bookRows(day), br = all.filter(function (x) { return !x.chk && x.st !== 'skip'; }), chk = all.filter(function (x) { return x.chk; });
    if (all.length && !br.length && !chk.length) return ['na', T('投稿しない', '게시 안 함')];
    if (!hasText(day)) return ['na', T('文なし', '문구 없음')];
    if (br.some(function (x) { return x.st === 'todo'; })) return di < t ? ['late', T('予約がまだ', '예약 안 됨')] : ['', T('これから予約', '예약 전')];
    if (br.some(function (x) { return x.st === 'tmp'; })) return ['tmp', T('仮の予約', '임시 예약')];
    var out = nowK() >= di + ' ' + (postTime(day) || '23:59');
    if (!out) return br.length ? ['ok', T('予約済み', '예약 완료')] : ['', T('文あり', '문구 있음')];
    var ri = di >= '2026-12-09' ? replyItems(day).filter(function (x) { return x.text && !x.done; }) : [];
    if (ri.some(function (x) { return replyLate(day, x); })) return ['late', T('リプがまだ', '답글 안 됨')];
    if (ri.length) return ['tmp', T('リプ待ち', '답글 대기')];
    if (chk.some(function (x) { return x.post !== 'done'; })) return ['', T('公開の確認', '게시 확인')];
    return br.length || chk.length ? ['ok', T('完了', '완료')] : ['', T('文あり', '문구 있음')];
  }
  function stEl(day) { var x = oneSt(day); return el('span', 'pm-dot ' + x[0], (x[0] === 'ok' ? '✓ ' : '') + x[1]); }
  // カレンダー・一覧の印（2026-12-30 remitech「確定、済み（予約済み）」「完了より公開がいいね」「イメージはじゃまにならないように」）：確定＝画像が決まった → 済み＝予約した → 公開＝公開を確認した（予約管理の青）。
  // その前は控えめに 仮・バツ・空き。急ぐもの（予約がまだ・リプがまだ）は赤のまま
  var ICO = { fix: 'M3 8.5l3.2 3.2L13 5', book: 'M8 1.8a6.2 6.2 0 1 0 0 12.4A6.2 6.2 0 0 0 8 1.8zM8 4.8V8l2.3 1.6', pub: 'M8 13.5V3M3.8 7L8 2.8 12.2 7', tmp: 'M3 8h.01M8 8h.01M13 8h.01', bad: 'M4 4l8 8M12 4l-8 8', none: 'M4 8h8', late: 'M8 3v6M8 12.6h.01' };
  function calKey(day) {
    var o = oneSt(day), di = C.iso(day, mOf(day)), name = sns + '-' + mOf(day), all = bookRows(day), br = all.filter(function (x) { return x.st !== 'skip'; });
    if (o[0] === 'late') return ['late', o[1]];
    if (all.length && !br.length) return ['none', T('投稿しない', '게시 안 함')];
    if (br.length && br.every(function (x) { return BK.memos['post|' + R.slotKeyOf(proj, x.r, di)] === 'done'; })) return ['pub', T('公開', '공개')];
    var mine = br.filter(function (x) { return !x.chk; });
    if (mine.length && mine.every(function (x) { return x.st !== 'todo'; })) return ['book', T('予約済み', '예약 완료'), T('済み', '예약')];  // 仮の予約（人の確認待ち）も予約はできているので「予約済み」。3つめは場所が足りないときの短い言葉（12/30 remitech）
    var x = dayImgs(name, di), k = x.s.length > 1 ? ' ' + x.s.length + T('枚', '장') : '';
    return !x.ks.length ? ['none', T('空き', '비어 있음')] : !okLeft(x).length ? ['bad', T('バツ', '제외')] : !x.s.length || tent(name, di) ? ['tmp', T('仮', '임시') + k] : ['fix', T('確定', '확정') + k];
  }
  function calEl(day, box) {
    var w = el('span', 'pm-cs'), p = proj, s = sns;
    imgItems(sns + '-' + mOf(day)).then(function () {
      if (p !== proj || s !== sns) return; var k = calKey(day); w.className = 'pm-cs ' + k[0]; box.dataset.s = k[0]; box.title = [k[1], hasText(day) ? '' : T('文なし', '문구 없음')].filter(Boolean).join('・');
      w.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="' + ICO[k[0]] + '"/></svg>'; w.appendChild(el('span', k[2] ? 'lg' : null, k[1])); if (k[2]) w.appendChild(el('span', 'sh', k[2]));
      var h = box.querySelector('.pm-co') || box; h.setAttribute('aria-label', day.date + ' ' + box.title);
    });
    return w;
  }
  function dowOf(iso) { return T(DOWS, ['일', '월', '화', '수', '목', '금', '토'])[new Date(iso + 'T00:00:00Z').getUTCDay()]; }
  // いまの SNS にある月（古い順）
  function snsMonths() { return names.filter(function (n) { return n.indexOf(sns + '-') === 0; }).map(function (n) { return n.slice(sns.length + 1); }).sort(); }
  function goMonth(m, e) { edge = e || 0; month = m; $('pmMonth').value = m; loadDoc(); }
  // 画面の位置。REMITECH の投稿管理では枠（iframe）の中なので、PC では動かすのは外のページ（枠 .fit は中身と同じ高さで、枠の中はスクロールしない）
  var backY = null, wantTop = false;
  function scr() { try { if (framed && window.frameElement && window.frameElement.classList.contains('fit')) return { w: window.parent, at: window.frameElement.getBoundingClientRect().top + window.parent.scrollY }; } catch (e) {} return { w: window, at: 0 }; }
  function getY() { return scr().w.scrollY; }
  // 高さは少しおくれて伸びるので、とどくまで何回か（最長1.5秒、人が動かしたらやめる）
  var ySeq = 0;
  function setY(y) {
    var q = ++ySeq, w = scr().w, end = Date.now() + 1500, stop = function () { ySeq++; };
    ['wheel', 'touchstart', 'keydown'].forEach(function (k) { window.addEventListener(k, stop, { once: true, passive: true }); });
    (function go() { if (q !== ySeq) return; if (Math.abs(w.scrollY - y) > 1) w.scrollTo(0, y); if (Date.now() < end) setTimeout(go, 60); })();
  }
  function wideList() { return form === 'list' && innerWidth > 760; }
  // カレンダー・一覧へもどる（「←」とブラウザの戻る）。押す前と同じ月・同じ位置へ（2026-12-29 remitech「カレンダーで日付をクリックしたら戻る機能できるように」）
  function closeDay() {
    if (!opened) return; opened = false; editing = null; wantTop = false; var y = backY; backY = null; draw();
    var o = document.querySelector('.sm-w .on'); if (y !== null) setY(y); else if (o) o.scrollIntoView({ block: 'center' }); if (o) (o.querySelector('.pm-co') || o).focus({ preventScroll: true });
  }
  window.addEventListener('popstate', function (e) {
    var d = e.state && e.state.pmDay; document.querySelectorAll('dialog.pm-big').forEach(function (x) { x.close(); });
    if (!isSimple() || form === 'day') return; if (d && !opened && doc) goDay(d, true); else if (!d) closeDay();
  });
  // その日をひらく（ほかの月なら、その月を読んでから）。いつもその日の箱のいちばん上から
  function goDay(di, again) {
    if (isSimple() && form !== 'day' && !wideList()) {
      if (!opened) { backY = getY(); if (!again) history.pushState({ pmDay: di }, ''); }
      wantTop = true;
    }
    var box = wantTop;
    var m = di.slice(0, 7), c = cache[sns + '-' + m]; editing = null; sel = di; opened = true;
    if (doc && doc.month === m) draw();
    else if (c && c.days) { doc = c; month = m; $('pmMonth').value = m; draw(); }
    else { edge = 0; month = m; $('pmMonth').value = m; loadDoc(); opened = true; }
    if (!box) window.scrollTo(0, 0);
  }
  // 上の1行：プロジェクト・月・SNS・やり残し・今日・形の切りかえ・⋯（いままでの画面では「シンプルな画面へ」）
  function chrome() {
    var on = isSimple(), hd = document.querySelector('.pm-head'), B = document.body.classList; B.toggle('sm', on); if (!on) B.remove('sm-open');
    var bt = function (cls, label, fn) { var b = el('button', cls, label); b.type = 'button'; b.addEventListener('click', fn); return b; };
    if (!$('smForm')) {
      var today = bt('pm-cp sm-today', T('今日', '오늘'), function () { goDay(C.todayKst()); }); today.id = 'smToday'; hd.appendChild(today);
      var f = el('div', 'sm-form'); f.id = 'smForm'; f.setAttribute('role', 'group'); f.setAttribute('aria-label', T('見る形', '보는 방식'));
      [['cal', T('カレンダー', '캘린더')], ['list', T('一覧', '목록')], ['day', T('1日ずつ', '하루씩')]].forEach(function (x) {
        var b = bt('', x[1], function () { form = x[0]; opened = false; editing = null; try { localStorage.setItem('pm-form', form); } catch (e) {} chrome(); if (doc) draw(); }); b.dataset.f = x[0]; f.appendChild(b);
      }); hd.appendChild(f);
      var m = el('details', 'sm-menu'), sum = el('summary', null, '⋯'), ml = el('div', 'card'); m.id = 'smMenu'; sum.setAttribute('aria-label', T('ほかの表示・管理', '다른 보기·관리')); m.appendChild(sum); m.appendChild(ml); hd.appendChild(m);
      document.addEventListener('click', function (e) { if (m.open && !m.contains(e.target)) m.open = false; });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && m.open) { m.open = false; sum.focus(); } });
      var back = bt('pm-cp', T('← シンプルな画面へ', '← 간단한 화면으로'), function () { plain(); drawView(); if (snsNow) drawSns(snsNow.list, snsNow.has); if (doc) draw(); else drawMonths(); }); back.id = 'smBack'; hd.insertBefore(back, hd.firstChild);
    }
    var ml2 = $('smMenu').lastChild; ml2.textContent = '';
    [['work', 'one', T('いままでの画面（1週ずつ）', '지금까지의 화면 (1주씩)')], ['work', 'all', T('全SNSを並べる', '전체 SNS 나란히')], ['all', 'one', T('しぼりこみ・画像をまとめて入れる', '필터·이미지 한꺼번에 넣기')]].concat(write || (me && me.all) ? [['admin', 'one', T('月をつくる・読み込む', '달 만들기·불러오기')]] : []).forEach(function (x) {
      ml2.appendChild(bt('', x[2], function () { $('smMenu').open = false; classic = true; view = x[0]; mode = x[1]; editing = null; keepOpen = ''; wk = sel ? anch(sel) : ''; drawView(); if (snsNow) drawSns(snsNow.list, snsNow.has); if (doc) draw(); else drawMonths(); window.scrollTo(0, 0); }));
    });
    if (write) ml2.appendChild(bt('', T('画像の容量・片づけ', '이미지 용량·정리'), function () { $('smMenu').open = false; storeView(); }));
    $('smForm').hidden = $('smMenu').hidden = !on; $('smBack').hidden = on || !!(pending && pending.view);
    $('smToday').hidden = !on || snsMonths().indexOf(C.todayKst().slice(0, 7)) < 0;
    [].forEach.call($('smForm').children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.f === form)); });
  }
  function plain() { classic = false; view = 'work'; mode = 'one'; editing = null; opened = false; filter = 'all'; }
  // やり残し：直近3日。月のはじめは前の月も見る（まだ読んでいなければ、あとから札だけ出す）
  var loadingTodo = false;
  function drawTodo(t) {
    var tl = todo(t), al = $('pmAlert'); al.hidden = !tl.length; al.textContent = T('やり残し ', '남은 작업 ') + tl.length; al.title = tl.map(function (x) { return x[1]; }).join('\n'); al.onclick = function () { if (tl[0]) goDay(tl[0][0]); };
    var p = proj, s = sns, need = [t.slice(0, 7), addD(t, -3).slice(0, 7)].filter(function (m, i, a) { return a.indexOf(m) === i && !(s + '-' + m in cache) && names.indexOf(s + '-' + m) >= 0; });
    if (!need.length || loadingTodo) return; loadingTodo = true;
    Promise.all(need.map(function (m) { return C.get(p, s + '-' + m).then(function (j) { return j.status === 200 && j.days ? (delete j.status, j) : null; }, function () { return null; }); })).then(function (r) {
      loadingTodo = false; if (p !== proj || s !== sns) { if (isSimple() && doc) drawTodo(t); return; }
      r.forEach(function (j, i) { if (!(s + '-' + need[i] in cache)) cache[s + '-' + need[i]] = j; }); if (isSimple()) drawTodo(t);
    });
  }
  // 選んだ日：左に画像、右に文・予約・リプ。ほかは「もっと見る」
  function dayBox(day, i, d) {
    var di = C.iso(day, d.month), b = el('section', 'card sm-day'), h = el('div', 'sm-h'), ms = snsMonths(), mi = ms.indexOf(d.month); b.dataset.d = di;
    var mv = function (n, tx, lb) {  // 月のはしでは、となりの月へ続く
      var x = el('button', 'pm-cp', tx), o = d.days[i + n], m = ms[mi + n]; x.type = 'button'; x.setAttribute('aria-label', lb); x.disabled = !o && !m;
      x.addEventListener('click', function () { editing = null; wantTop = !wideList() && form !== 'day'; if (o) { sel = C.iso(o, d.month); draw(); } else goMonth(m, n); }); return x;
    };
    if (form !== 'day') { var bk = el('button', 'pm-cp sm-back', form === 'cal' ? T('← カレンダー', '← 캘린더') : T('← 一覧', '← 목록')); bk.type = 'button'; bk.addEventListener('click', function () { if (history.state && history.state.pmDay) history.back(); else closeDay(); }); h.appendChild(bk); }
    h.appendChild(mv(-1, '◀', T('前の日', '이전 날'))); h.appendChild(el('h2', null, day.date + T('（', '(') + dowOf(di) + T('）', ')'))); h.appendChild(mv(1, '▶', T('次の日', '다음 날'))); h.appendChild(stEl(day)); b.appendChild(h);
    if (day.theme) b.appendChild(el('p', 'sm-th', day.theme));
    var g = el('div', 'sm-g'), l = el('div'), r = el('div'); l.appendChild(imgBox(day)); g.appendChild(l); g.appendChild(r); b.appendChild(g);
    var sl = (day.slots || []).filter(function (s) { return s.en && !NOSHOW.test(s.label || ''); });
    sl.forEach(function (s) { if (sl.length > 1) r.appendChild(el('b', 'sm-t', (s.time || '') + ' ' + (s.label || ''))); r.appendChild(el('div', 'pm-txt', s.en)); r.appendChild(cpBtn(T('文をコピー', '문구 복사'), s.en)); });
    if (!sl.length) r.appendChild(el('p', 'pm-meta', T('投稿文はまだありません', '게시 문구가 아직 없습니다')));
    if (sl.length > 1 && sl.every(function (s) { return s.time === sl[0].time; })) r.appendChild(cpBtn(T('本文をまとめてコピー', '본문 모두 복사'), sl.map(function (s) { return s.en; }).join('\n\n')));
    var bw = el('div', 'sm-bk'), tl = toolEl(); bookRows(day).forEach(function (x) { bw.appendChild(bookBigEl(day, x)); }); if (tl) bw.appendChild(tl.querySelector('a')); if (bw.childNodes.length) r.appendChild(bw);
    var ri = replyItems(day).filter(function (x) { return x.text; });
    if (ri.length) {
      var rd = el('details', 'sm-more'); rd.open = ri.some(function (x) { return !x.done && replyOpen(day, x); }); rd.appendChild(el('summary', null, T('リプ', '답글') + (ri.every(function (x) { return x.done; }) ? ' ✓' : '')));
      ri.forEach(function (it) { if (it.label) rd.appendChild(el('b', 'sm-t', it.label)); rd.appendChild(el('div', 'pm-txt', it.text)); replyCtl(day, it).forEach(function (n) { rd.appendChild(n); }); }); r.appendChild(rd);
    }
    var mo = el('details', 'sm-more'), body = el('div'), more = function () { if (body.childNodes.length) return; fill(body, day, i, true); var tb = thumbBox(day); if (tb) body.appendChild(tb); };
    mo.appendChild(el('summary', null, T('もっと見る（メモ・プロンプト・編集）', '더 보기 (메모·프롬프트·편집)'))); if (day.memo) mo.appendChild(el('p', 'pm-memo', '📝 ' + day.memo)); mo.appendChild(body); mo.id = 'smMore';
    if (editing === i) { mo.open = true; more(); } mo.addEventListener('toggle', function () { if (mo.open) more(); }); b.appendChild(mo);
    return b;
  }
  // カレンダーの上：画像の確定が月ごとに何日ぶんすんだか。まだの日は開くと並び、押すとその日へ（きょうから先だけ。候補が1枚もない月には出さない）
  // 出ている月をまとめて1行にする（月の間に入れると、カレンダーがそこで切れるため。2026-12-30）
  var FS = null;
  function fixSum() {
    var w = el('div', 'pm-fs'), p = proj, t = C.todayKst(), by = {}, docs = {}; w.hidden = true;
    w._add = function (d) {  // d＝月の記録、または変えた日（その月を数え直す）
      if (!d.month) d = docs[mOf(d)]; if (!d) return; docs[d.month] = d;
      var name = sns + '-' + d.month;
      imgItems(name).then(function () {
        if (p !== proj) return; var ds = d.days.map(function (x) { MON.set(x, d.month); var di = C.iso(x, d.month); return { di: di, x: dayImgs(name, di, p), day: x }; }).filter(function (o) { return o.di >= t && (o.x.ks.length || hasText(o.day)); });
        if (!ds.some(function (o) { return o.x.ks.length; })) return;
        by[d.month] = { all: ds.length, ng: ds.filter(function (o) { return !o.x.s.length || tent(name, o.di); }) }; show();
      });
    };
    function show() {
      var ms = Object.keys(by).sort(), ng = [], was = w.querySelector('details'), op = !!was && was.open; w.textContent = ''; w.hidden = false;
      w.appendChild(el('b', null, T('画像の確定 ', '이미지 확정 ') + ms.map(function (m) { var o = by[m]; ng = ng.concat(o.ng); return (+m.slice(5)) + T('月 ', '월 ') + (o.all - o.ng.length) + '/' + o.all + T('日', '일') + (o.ng.length ? '' : ' ✓'); }).join('・')));
      w.classList.toggle('all', !ng.length); if (!ng.length) return;
      var dt = el('details'), r = el('div'); dt.open = op; dt.appendChild(el('summary', null, T('まだの日 ', '아직인 날 ') + ng.length + T('日', '일')));
      ng.forEach(function (o) { var b = el('button', 'pm-cp', o.day.date + (!o.x.ks.length ? T(' 画像なし', ' 이미지 없음') : okLeft(o.x).length ? T(' 仮', ' 임시') : T(' バツ', ' 제외'))); b.type = 'button'; b.addEventListener('click', function () { goDay(o.di); }); r.appendChild(b); });
      dt.appendChild(r); w.appendChild(dt);
    }
    return w;
  }
  // カレンダー：月を続けて並べる。いちばん下が見えたら、次の月を読んで足す
  // （2026-12-29 remitech「来月のところもスクロールしてロード、表示されるように」）
  // 月の間は切らず、1つの表のまま続ける。月の1日に「1月」の札（2026-12-30 remitech「カレンダーで12月と1月が自然につなぐのがいいかも」）
  // 今月を開いたときは今日の週から。「前の日程を見る」を押すたびに1か月ずつさかのぼる（2026-12-30 remitech「今日以前のは前の日程を見るで確認できるようにする」）
  // calFrom＝さかのぼって出している最初の日（''＝今日の週から）、calBase＝開いた月。週が月をまたぐとき（1/1 の週など）は前の月も読む
  var calFrom = '', calBase = '', preBusy = {};
  function calCut(m0, t) {  // → 出す最初の日（''＝切らない）。run の前に、要る月を足す
    if (run.indexOf(m0) < 0) { run = [m0]; calBase = m0; }
    if (calBase !== t.slice(0, 7)) return '';
    var w = monOf(t), cut = calFrom && calFrom < w ? calFrom : w;
    run = snsMonths().filter(function (m) { return m >= cut.slice(0, 7) && m < calBase; }).concat(run.filter(function (m) { return m >= calBase; }));
    return cut;
  }
  function calPrev(cut) {  // もう1つ前の区切り（なければ ''）
    var m = addD(cut, -1).slice(0, 7), ms = snsMonths(), c = cache[sns + '-' + m];
    if (ms.indexOf(m) >= 0 && !(c && c.days && !c.days.some(function (x) { return C.iso(x, m) < cut; }))) return m + '-01';
    var o = ms.filter(function (x) { return x < m; }).pop(); return o ? o + '-01' : '';
  }
  function nextMonths(w, docOf, grid, cut) {
    var p = proj, s = sns, fs = FS = fixSum(), g = null; w.appendChild(fs);
    $('pmMonth').value = calBase;  // ほかの月の日を開いて戻っても、上の月は開いた月のまま
    if (cut) pastBtns();
    run.forEach(function (m) { var j = docOf(m); if (j && j.days) add(j); else if (m < calBase) pre(m); }); foot();
    function add(j) { if (!j || !j.days) return; fs._add(j); if (g) { grid(j, g); return; } g = grid(j); w.appendChild(g); }
    function pastBtns() {
      var r = el('div', 'sm-past'), pv = calPrev(cut), wait = run.some(function (m) { return m < calBase && !docOf(m); });
      function bt(tx, to) { var b = el('button', 'pm-cp', tx); b.type = 'button'; b.addEventListener('click', function () { calFrom = to; draw(); }); r.appendChild(b); return b; }
      if (wait) bt(T('読み込み中…', '불러오는 중…'), calFrom).disabled = true;
      else if (pv) bt(calFrom && cut === calFrom ? T('▲ もっと前の日程を見る', '▲ 더 이전 일정 보기') : T('▲ 前の日程を見る', '▲ 지난 일정 보기'), pv);
      if (cut < monOf(C.todayKst())) bt(T('✕ 前の日程を閉じる', '✕ 지난 일정 닫기'), '');
      if (r.childNodes.length) w.appendChild(r);
    }
    function pre(m) {
      var k = p + '|' + s + '-' + m; if (preBusy[k]) return; preBusy[k] = true;
      C.get(p, s + '-' + m).then(function (j) { if (j.status !== 200 || !j.days) throw j; delete j.status; return j; }).then(function (j) {
        preBusy[k] = false; if (p !== proj || s !== sns) return; if (!(cache[s + '-' + m] || {}).days) cache[s + '-' + m] = j; if (!opened && form === 'cal') draw();
      }).catch(function () { preBusy[k] = false; if (p !== proj || s !== sns) return; var b = w.querySelector('.sm-past button:disabled'); if (b) { b.disabled = false; b.textContent = T('読み込めませんでした。もう一度', '불러오지 못했습니다. 다시'); } });
    }
    function foot() {
      var ms = snsMonths(), m = ms[ms.indexOf(run[run.length - 1]) + 1];
      if (!m) { w.appendChild(el('p', 'sm-mend', T('この先の月はまだありません', '다음 달은 아직 없습니다'))); return; }
      var b = el('button', 'sm-mnext', ym(m) + T('を表示', ' 보기')); b.type = 'button'; w.appendChild(b);
      b._load = function () {
        if (b.disabled) return; b.disabled = true; b.textContent = ym(m) + T('を読み込み中…', ' 불러오는 중…');
        var c = cache[s + '-' + m];
        (c && c.days ? Promise.resolve(c) : C.get(p, s + '-' + m).then(function (j) { if (j.status !== 200 || !j.days) throw j; delete j.status; return j; })).then(function (j) {
          if (p !== proj || s !== sns) return; if (!(cache[s + '-' + m] || {}).days) cache[s + '-' + m] = j;
          if (!w.isConnected || run.indexOf(m) >= 0) return;
          b.remove(); run.push(m); add(cache[s + '-' + m]); foot();
        }).catch(function () { b.disabled = false; b.textContent = T('読み込めませんでした。もう一度', '불러오지 못했습니다. 다시') + '（' + ym(m) + '）'; });
      };
      b.addEventListener('click', b._load); if (SEE) SEE.observe(b);
    }
  }
  function drawSimple(L, d, keep) {
    var t = C.todayKst(), ix = {}; d.days.forEach(function (x, i) { ix[C.iso(x, d.month)] = i; });
    drawTodo(t);
    if (!d.days.length) { document.body.classList.remove('sm-open'); L.appendChild(el('p', 'card note2', T('この月の投稿はまだありません', '이 달의 게시물이 아직 없습니다'))); return; }
    if (!(sel in ix)) sel = firstSel(Object.keys(ix), t) || C.iso(d.days[0], d.month);
    document.body.classList.toggle('sm-open', opened || form === 'day');
    var cal = form === 'cal', free = cal && wkly(), w = el('div', 'sm-w sm-' + form + '-w'), g = null;
    // 今月は今日の週から（2026-12-29 remitech「カレンダで今日からのカレンダーをみせること」）
    var cut = cal ? calCut(d.month, t) : '', rows = [], grid = function (d, into) {
    var g = into || el('div', cal ? 'pm-cal' + (free ? ' free' : '') : form === 'day' ? 'sm-strip' : 'card sm-list');
    // カレンダーは月曜はじまり。週1のプロジェクト（RET）は曜日の列を作らず、投稿日だけを大きく並べる
    if (cal && !free && !into) T(['月', '火', '水', '木', '金', '土', '日'], ['월', '화', '수', '목', '금', '토', '일']).forEach(function (x) { g.appendChild(el('b', 'pm-calh', x)); });
    d.days.forEach(function (day) {
      MON.set(day, d.month); if (cut && C.iso(day, d.month) < cut) return;
      var di = C.iso(day, d.month), wd = new Date(di + 'T00:00:00Z').getUTCDay(), wm = monOf(di), b = el(cal ? 'div' : 'button', (cal ? 'pm-calc' : form === 'day' ? 'sm-si' : 'sm-li') + (di === sel ? ' on' : '') + (di === t ? ' now' : di < t ? ' past' : '')), hit = cal ? el('button', 'pm-co') : b; hit.type = 'button'; if (di === sel) hit.setAttribute('aria-current', 'date'); if (cal) { hit.setAttribute('aria-label', day.date + ' ' + oneSt(day)[1]); b.appendChild(hit); }
      if (rows.indexOf(wm) < 0) rows.push(wm);
      var dd = el('b', 'sm-d', day.date); dd.appendChild(el('small', null, dowOf(di))); if (cal && di.slice(8) === '01') { b.classList.add('m1'); dd.appendChild(el('em', 'sm-m1', +di.slice(5, 7) + T('月', '월'))); } if (di === t) dd.appendChild(el('em', 'sm-now', T('今日', '오늘')));
      var line = day.theme || textOf(day).split('\n')[0] || '';
      if (form === 'list') { b.appendChild(oneThumb(day)); var x = el('span', 'sm-x'), tp = el('span', 'sm-tp'); tp.appendChild(dd); tp.appendChild(calEl(day, b)); x.appendChild(tp); x.appendChild(el('span', 'sm-tx', textOf(day).split('\n')[0] || day.theme || '')); b.appendChild(x); }
      else if (cal) { if (!free) { b.style.setProperty('--c', (wd + 6) % 7 + 1); b.style.setProperty('--r', rows.length + 1); } var h = el('span', 'pm-calt'); h.appendChild(dd); h.appendChild(calEl(day, b)); b.appendChild(h); b.appendChild(oneThumb(day, line)); }
      else { b.appendChild(oneThumb(day)); var k = oneSt(day); dd.appendChild(el('i', 'sm-dot ' + k[0])); b.appendChild(dd); b.title = k[1]; b.setAttribute('aria-label', day.date + ' ' + k[1]); }
      hit.addEventListener('click', function () { goDay(di); }); g.appendChild(b);
    });
    return g; };
    // カレンダーで日を開いていない間は、1日の箱を作らない（隠れた画像を読まないため）
    if (cal) { if (!opened) nextMonths(w, function (m) { return m === d.month ? d : cache[sns + '-' + m]; }, grid, cut); }
    else { g = grid(d); w.appendChild(g); }
    var box = null; if (!cal || opened) { box = dayBox(d.days[ix[sel]], ix[sel], d); w.appendChild(box); } L.appendChild(w); fitScreen();
    var o = g && g.querySelector('.on'); if (o && form === 'day') g.scrollLeft = o.offsetLeft - g.offsetLeft - g.clientWidth / 2 + 60; else if (o && form === 'list') g.scrollTop = o.offsetTop - g.offsetTop - 60;
    if (box && keep) box.scrollTop = keep;
    if (box && wantTop && opened) { wantTop = false; var sc = scr(); setY(Math.max(0, sc.at + box.getBoundingClientRect().top + (sc.w === window ? window.scrollY : 0) - 8)); }
    if (editing !== null && $('smMore')) $('smMore').scrollIntoView({ block: 'start' });
  }
  function fileIn(cb, many) { var fi = el('input'); fi.type = 'file'; fi.multiple = !!many; fi.accept = 'image/png,image/jpeg,image/webp'; fi.className = 'pm-fi'; fi.addEventListener('change', function () { cb(many ? fi.files : fi.files && fi.files[0]); fi.value = ''; }); return fi; }
  // 開いた窓を、いま見えているところの上にそろえる。REMITECH の投稿管理では枠が中身と同じ高さなので、そのままだと枠のまん中（画面の外）に出る
  function openAtTop(d) {
    var x = scr(), y0 = x.w === window ? null : x.w.scrollY;
    if (y0 !== null) {
      if (x.at > y0) x.w.scrollTo(0, x.at);  // 上のメニューの分も画像に使う（閉じたら元の位置へ）
      var top = Math.max(0, x.w.scrollY - x.at), h = Math.min(x.w.innerHeight, innerHeight - top);
      if (h < 420) { top = Math.max(0, innerHeight - 420); h = Math.min(420, innerHeight); }
      d.style.setProperty('--vh', h + 'px'); d.style.marginTop = top + 12 + 'px';
      d.addEventListener('close', function () { x.w.scrollTo(0, y0); });
    }
    d.showModal();
  }
  // 大きく見る（まず軽い画像、原寸が届いたら入れかえる）。画像がいちばん上（2026-12-30 remitech「大きく見るで上にイメージがみれるのがいい」）
  function bigView(day, di, name, n0, done) {
    var d = el('dialog', 'pm-big'), p = proj, s = sns, n = n0, seq = 0, chg = false; document.body.appendChild(d);
    d.addEventListener('close', function () { d.remove(); if (done) done(chg); });
    d.addEventListener('click', function (e) { if (e.target === d) d.close(); });
    var ns = function () { return dayImgs(name, di).ks; };
    var step = function (k) { var a = ns(); n = a[(a.indexOf(n) + k + a.length) % a.length]; show(); };
    d.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
    function btn(label, fn, cls) { var b = el('button', cls || 'pm-cp', label); b.type = 'button'; b.addEventListener('click', function () { fn(b); }); return b; }
    function fail(b, msg) { return function (j) { b.disabled = false; toast(msg + (j && (j.error || j.status) ? err(j) : '')); }; }
    function show() {
      var cd = candOf(name), x = dayImgs(name, di), m = x.c[n], at = x.s.indexOf(n), q = ++seq; if (!m) { d.close(); return; }
      d.textContent = '';
      var x0 = btn('✕', function () { d.close(); }, 'pm-bx'); x0.setAttribute('aria-label', T('閉じる', '닫기')); d.appendChild(x0);
      var im = el('img'); im.alt = m.file || ''; if (m.w && m.h) { im.style.aspectRatio = m.w + '/' + m.h; im.style.width = 'min(100%, ' + m.w + 'px, calc((var(--vh, 100dvh) - 190px) * ' + m.w / m.h + '))'; } d.appendChild(im);
      var top = el('div', 'pm-bt'); top.appendChild(el('b', null, md(day, di) + (n ? T(' 案', ' 시안') + n : '') + (at < 0 ? '' : (tent(name, di) ? T('・仮（おすすめ）', '·임시 (추천)') : T('・✓ 確定', '·✓ 확정')) + (x.s.length > 1 ? ' ' + (at + 1) + ' / ' + x.s.length : '')))); d.appendChild(top);
      var st = el('p', 'pm-meta', T('FULL SIZEを読み込み中…', '원본을 불러오는 중…')); st.setAttribute('role', 'status'); d.appendChild(st);
      smallUrl(p, s, di, n, m.at).then(function (u) { if (!im.src) im.src = u; }, function () {});
      var got = fullBlob(p, s, di, n, m), acts = [];
      got.then(function (b) { if (q !== seq) return; im.src = urlOf(b); st.textContent = T('FULL SIZE ', 'FULL SIZE ') + m.w + '×' + m.h + '・' + (b.size / 1e6).toFixed(1) + 'MB' + (m.file ? '・' + m.file : ''); },
        function (e) { if (q !== seq) return; acts.forEach(function (b) { b.disabled = true; }); st.textContent = e && e.status === 404 ? T('原寸が見つかりません。上は軽い画像です', '원본을 찾을 수 없습니다. 위는 가벼운 이미지입니다') : T('原寸を読めませんでした。上は軽い画像です', '원본을 읽지 못했습니다. 위는 가벼운 이미지입니다'); });
      var r = el('div', 'pm-row');
      if (ns().length > 1) { r.appendChild(btn('◀', function () { step(-1); })); r.appendChild(btn('▶', function () { step(1); })); }
      if (write) {
        // 確定に入れる・外す・順番・仮（あとで選び直す印。その日の全部にかかる）
        var tm = tent(name, di), set = function (label, list, tmp, cls) { r.appendChild(btn(label, function () { chg = true; setPicks(day, di, name, list, tmp, function () { if (d.isConnected) show(); else done(true); }); show(); }, cls)); };
        if (at < 0) { if (x.s.length) set(T('これに変える', '이걸로 변경'), [n], false, 'btn sm'); set(x.s.length ? T('この画像も足す', '이 이미지도 추가') : T('確定に入れる', '확정에 넣기'), x.s.concat(n), false, x.s.length ? '' : 'btn sm'); }
        else {
          if (tm) set(T('確定にする', '확정하기'), x.s, false, 'btn sm');
          set(T('確定から外す', '확정에서 빼기'), x.s.filter(function (k) { return k !== n; }), tm);
          if (at > 0) set(T('順番を前へ', '순서 앞으로'), x.s.map(function (k, i) { return i === at - 1 ? n : i === at ? x.s[at - 1] : k; }), tm);
          if (!tm) set(T('仮に戻す（あとで選ぶ）', '임시로 되돌리기 (나중에 선택)'), x.s, true);
        }
        r.appendChild(badBtn(day, di, name, n, function () { chg = true; show(); }));
      }
      acts.push(btn(T('画像をコピー', '이미지 복사'), function () { copyImg(function () { return got; }); }));
      acts.push(btn(T('FULL SIZEを保存', 'FULL SIZE 저장'), function () { saveImg(function () { return got; }, m.file || (di + '-' + n + '.png')); }));
      acts.forEach(function (b) { r.appendChild(b); });
      var dl = driveLink(day, n); if (dl) r.appendChild(dl);
      if (write) {
        if (n) { var rp = el('label', 'pm-cp', T('入れかえる', '바꾸기')); rp.appendChild(fileIn(function (f) {
          if (!f) return; d.classList.add('busy');
          sendCand(p, s, di, n, f).then(function () { chg = true; if (dayImgs(name, di).b.indexOf(n) >= 0) setBad(day, di, name, [n], false, function () {}); d.classList.remove('busy'); show(); toast(T('入れかえました', '바꿨습니다')); }, function (j) { d.classList.remove('busy'); toast(T('入れられませんでした', '넣지 못했습니다') + (j && (j.error || j.status) ? err(j) : '')); });
        })); r.appendChild(rp); }
        r.appendChild(btn(T('消す', '삭제'), function (b) {
          if (b.dataset.sure !== '1') { b.dataset.sure = '1'; b.textContent = T('本当に消す', '정말 삭제'); return; }
          b.disabled = true;
          C.imgDel(p, s, di, n).then(function (j) { if (!j.ok) throw j; chg = true; if (n) { delete cd.c[di][n]; if (!Object.keys(cd.c[di]).length) delete cd.c[di]; } else delete cd.i[di]; if (cd.p[di]) { cd.p[di] = cd.p[di].filter(function (k) { return k !== n; }); if (!cd.p[di].length) { delete cd.p[di]; delete cd.t[di]; } } return setDayImage(day, ns().length > 0, candFile(name, di)); }).then(function () { d.close(); toast(T('消しました', '삭제했습니다')); }, fail(b, T('消せませんでした', '삭제하지 못했습니다')));
        }));
      }
      d.appendChild(r); im.classList.toggle('bad', x.b.indexOf(n) >= 0);
    }
    show(); openAtTop(d);
  }
  // 1か月ぶんをまとめて入れる：名前（1-2.png／1日-2.png）で日と番号に分ける
  function bulkBox() {
    var box = el('div', 'pm-img pm-bulk'), p = proj, s = sns, d = doc, name = s + '-' + d.month, last = new Date(+d.month.slice(0, 4), +d.month.slice(5, 7), 0).getDate();
    var msg = el('p', 'pm-meta', T('「1-2.png」か「1日-2.png」の名前（日-番号）の画像を、まとめてここに落とせます。', '「1-2.png」 또는 「1日-2.png」 이름(일-번호)의 이미지를 한꺼번에 여기에 놓을 수 있습니다.')); msg.setAttribute('role', 'status');
    var lb = el('label', 'btn alt sm', T('画像をまとめて入れる', '이미지 한꺼번에 넣기') + '（' + ym(d.month) + '）'), fi = el('input'); fi.type = 'file'; fi.multiple = true; fi.accept = 'image/png,image/jpeg,image/webp'; fi.className = 'pm-fi'; lb.appendChild(fi);
    var ask = el('div', 'pm-row'); box.appendChild(lb); box.appendChild(msg); box.appendChild(ask);
    fi.addEventListener('change', function () { ready([].slice.call(fi.files)); fi.value = ''; });
    ['dragover', 'dragleave', 'drop'].forEach(function (t) { box.addEventListener(t, function (e) { e.preventDefault(); box.classList.toggle('drop', t === 'dragover'); if (t === 'drop') ready([].slice.call(e.dataTransfer.files || [])); }); });
    function ready(fs) {
      var jobs = [], bad = [];
      fs.forEach(function (f) { var x = C.imgName(f.name); if (x && x.day <= last && /^image\/(png|jpeg|webp)$/.test(f.type) && f.size <= 15e6) jobs.push({ f: f, n: x.n, di: d.month + '-' + String(x.day).padStart(2, '0') }); else bad.push(f.name); });
      ask.textContent = '';
      imgItems(name).then(function () {
        var over = jobs.filter(function (j) { return (candOf(name).c[j.di] || {})[j.n]; }).length;
        msg.textContent = ym(d.month) + T('に ', '에 ') + jobs.length + T('枚入れます', '장 넣습니다') + '（' + Math.round(jobs.reduce(function (a, j) { return a + j.f.size; }, 0) / 1e6) + 'MB）' + (over ? T('。うち ', '. 그중 ') + over + T('枚は入れかえ', '장은 교체') : '') + (bad.length ? T('。使わない：', '. 제외: ') + bad.slice(0, 5).join('、') + (bad.length > 5 ? T(' ほか', ' 외') : '') : '');
        if (!jobs.length) return;
        var go = el('button', 'btn sm', T('入れる', '넣기')); go.type = 'button'; go.addEventListener('click', function () { ask.textContent = ''; run(jobs); }); ask.appendChild(go);
      });
    }
    function run(jobs) {
      var i = 0, ok = 0, ng = []; box.classList.add('busy');
      var next = function () {
        if (i >= jobs.length) return Promise.resolve();
        var j = jobs[i++];
        return sendCand(p, s, j.di, j.n, j.f).then(function () { ok++; j.done = true; }, function (e) { ng.push(j); if (e && (e.status === 401 || e.status === 403 || e.error === 'limit')) i = jobs.length; })
          .then(function () { msg.textContent = T('送っています… ', '보내는 중… ') + (ok + ng.length) + ' / ' + jobs.length; return next(); });
      };
      Promise.all([next(), next(), next()]).then(function () {
        // 「画像あり」をまとめて1回で書く（最新を読み直してから）
        return !ok ? null : C.get(p, name).then(function (j) {
          if (j.status !== 200 || !j.days) throw j; delete j.status;
          j.days.forEach(function (x) { var di = C.iso(x, j.month), c = candOf(name).c[di]; if (c && Object.keys(c).length) x.image = { has: true, file: candFile(name, di) || (x.image && x.image.file) || '' }; });
          return C.put(p, j).then(function (r) { if (!r.ok) throw r; j.savedAt = r.at; j.savedBy = me.id; cache[name] = j; if (doc && doc.sns === j.sns && doc.month === j.month && proj === p) doc = j; });
        });
      }).catch(function () { toast(T('画像は入りましたが、「画像あり」の印を保存できませんでした', '이미지는 들어갔지만 「이미지 있음」 표시를 저장하지 못했습니다')); }).then(function () {
        box.classList.remove('busy'); var left = jobs.length - ok;
        msg.textContent = ok + T('枚入れました', '장 넣었습니다') + (left ? T('。入らなかった：', '. 실패: ') + left + T('枚', '장') : '');
        if (left) { var again = el('button', 'btn sm', T('残りをもう一度', '나머지 다시')); again.type = 'button'; again.addEventListener('click', function () { ask.textContent = ''; run(jobs.filter(function (j) { return j.done !== true; })); }); ask.appendChild(again); }
        else draw();
      });
    }
    return box;
  }
  // ---- 動画の一時置き場（2026-12-09 remitech「動画一つを一時に保管するもの」）----
  // プロジェクトごとに1本だけ。デザイナーが入れる → 予約する人（Claude もブラウザだけで）が TikTok などに入れる。3日で自動で消える
  // 画面には出さない（2026-12-09 remitech「機能は他で使うかもなので残して。非表示に」。TikTok のページは外から動画を取りこめないため）。サーバーの仕組みと PostsCore.vid* は残す
  var SHOW_VID = false;
  var VID = {};
  function vidSize(f) {
    return new Promise(function (ok) {
      var v = document.createElement('video'), u = URL.createObjectURL(f), done = function (r) { URL.revokeObjectURL(u); ok(r); };
      v.preload = 'metadata'; v.muted = true;
      v.onloadedmetadata = function () { done({ w: v.videoWidth || 0, h: v.videoHeight || 0, dur: isFinite(v.duration) ? v.duration : 0 }); };
      v.onerror = function () { done({}); }; setTimeout(function () { done({}); }, 8000); v.src = u;
    });
  }
  function vidBox() {
    var box = el('div', 'pm-img pm-vid');
    var upload = function (f) {
      if (!f || !/^video\//.test(f.type)) { toast(T('動画のファイルをえらんでください', '동영상 파일을 고르세요')); return; }
      box.classList.add('busy'); box.dataset.busy = T('送っています…', '보내는 중…');
      vidSize(f).then(function (m) { return C.vidPut(proj, f, { w: m.w, h: m.h, dur: m.dur ? m.dur.toFixed(1) : 0 }); }).then(function (j) {
        box.classList.remove('busy'); if (!j.ok) throw j;
        delete VID[proj]; show(); toast(T('動画を入れました', '동영상을 넣었습니다'));
      }).catch(function (j) { box.classList.remove('busy'); toast(T('入れられませんでした', '넣지 못했습니다') + (j && (j.error || j.status) ? err(j) : '')); });
    };
    var picker = function (label) {
      var b = el('button', 'pm-cp', label); b.type = 'button';
      var fi = el('input'); fi.type = 'file'; fi.accept = 'video/mp4,video/quicktime,video/webm'; fi.hidden = true;
      fi.addEventListener('change', function () { upload(fi.files && fi.files[0]); fi.value = ''; });
      b.addEventListener('click', function () { fi.click(); }); return [b, fi];
    };
    if (write) {
      box.addEventListener('dragover', function (e) { e.preventDefault(); box.classList.add('drop'); });
      box.addEventListener('dragleave', function () { box.classList.remove('drop'); });
      box.addEventListener('drop', function (e) { e.preventDefault(); box.classList.remove('drop'); upload(e.dataTransfer.files && e.dataTransfer.files[0]); });
    }
    function show() {
      box.textContent = ''; box.appendChild(el('b', null, T('動画の一時置き場', '동영상 임시 보관함')));
      if (!VID[proj]) VID[proj] = C.vidInfo(proj).then(function (j) { if (j.status !== 200) { delete VID[proj]; return null; } return j; }, function () { delete VID[proj]; return null; });
      VID[proj].then(function (j) {
        var r = el('div', 'pm-row');
        if (!j || !j.item) {
          box.appendChild(el('p', 'pm-meta', T('1本だけ置けます。3日で自動で消えます。', '1개만 둘 수 있습니다. 3일 후 자동으로 지워집니다.') + (write ? T('（ここにファイルを落としても入れられます）', ' (여기에 파일을 끌어다 놓아도 됩니다)') : '')));
          if (write) picker(T('動画を入れる', '동영상 넣기')).forEach(function (n) { r.appendChild(n); });
          box.appendChild(r); return;
        }
        var m = j.item, off = m.w && m.h && (m.w !== 1080 || m.h !== 1920);
        var info = [m.file, (m.size / 1e6).toFixed(1) + 'MB', m.dur ? m.dur + T('秒', '초') : '', m.w ? m.w + '×' + m.h : ''].filter(Boolean).join('・');
        box.appendChild(el('p', 'pm-meta' + (off ? ' pm-warn' : ''), info + (off ? T('（規格 1080×1920 と違います）', ' (규격 1080×1920 과 다릅니다)') : '')));
        box.appendChild(el('p', 'pm-meta', when(m) + (j.until ? T('・', '·') + +j.until.slice(5, 7) + '/' + +j.until.slice(8, 10) + T(' に消えます', ' 에 지워집니다') : '')));
        var see = el('button', 'pm-cp', T('見る', '보기')); see.type = 'button';
        see.addEventListener('click', function () {
          see.disabled = true;
          C.vidLink(proj).then(function (k) { if (!k.url) throw k; var v = el('video'); v.controls = true; v.playsInline = true; v.src = k.url; see.replaceWith(v); }).catch(function (k) { see.disabled = false; toast(T('開けませんでした', '열지 못했습니다') + (k && (k.error || k.status) ? err(k) : '')); });
        });
        r.appendChild(see);
        if (write) {
          picker(T('入れかえる', '바꾸기')).forEach(function (n) { r.appendChild(n); });
          var del = el('button', 'pm-cp', T('消す', '삭제')); del.type = 'button';
          del.addEventListener('click', function () {
            if (del.dataset.sure !== '1') { del.dataset.sure = '1'; del.textContent = T('本当に消す', '정말 삭제'); return; }
            del.disabled = true;
            C.vidDel(proj).then(function (k) { if (!k.ok) throw k; delete VID[proj]; show(); toast(T('消しました', '삭제했습니다')); }, function (k) { del.disabled = false; toast(T('消せませんでした', '삭제하지 못했습니다') + (k && (k.error || k.status) ? err(k) : '')); });
          });
          r.appendChild(del);
        }
        box.appendChild(r);
      });
    }
    show(); return box;
  }
  function todayBox(day, di, i) {
    var b = el('section', 'card pm-today pm-det'), h = el('h2', null, md(day, di)); if (di === C.todayKst()) h.appendChild(el('span', 'pm-tw', T('今日', '오늘')));
    if (day.theme) h.appendChild(el('small', null, day.theme)); b.appendChild(h);
    var g = el('div', 'pm-steps');
    var step = function (n, title, done, sub, nodes) { var s = el('div', 'pm-step' + (done ? ' done' : '')), h = el('div'); h.appendChild(el('b', null, n + ' ' + title + (done ? ' ✓' : ''))); if (sub) h.appendChild(el('small', null, sub)); s.appendChild(h); var a = el('div', 'pm-sa'); nodes.forEach(function (x) { a.appendChild(x); }); s.appendChild(a); g.appendChild(s); };
    var txt = hasText(day), sl = (day.slots || []).filter(function (s) { return s.en && !NOSHOW.test(s.label || ''); }), br = bookRows(day);
    // 本文を見せてからコピー（2026-12-09 実データの画面で「何をコピーするか見えない」）
    var one = sl.length > 1 && sl.every(function (s) { return s.time === sl[0].time; });  // 同じ時刻の何本か（REEL のスレッド）は「17:00 投稿・3本」
    step('①', T('投稿文', '게시 문구'), txt, txt ? (one ? (sl[0].time || '') + T(' 投稿・', ' 게시·') + sl.length + T('本', '개') : sl.map(function (s) { return (s.time || '') + ' ' + (s.label || ''); }).join('・')) + (C.hasImage(day) ? T('・画像あり', '·이미지 있음') : T('・画像なし', '·이미지 없음')) : T('まだありません', '아직 없습니다'),
      // 同じ時刻に何本もある（REEL のスレッド Feed 1〜5）ときは、名前を出して「まとめてコピー」も（2026-12-18 統一で REEL を移した）
      [].concat.apply([], sl.map(function (s) { var same = sl.some(function (o) { return o !== s && o.time === s.time; }); return (same ? [el('small', 'pm-cs', s.label || '')] : []).concat([el('div', 'pm-txt pm-clip', s.en), cpBtn(T('投稿文をコピー', '문구 복사') + (sl.length > 1 ? ' ' + (same ? s.label || '' : s.time || '') : ''), s.en)]); }))
        .concat(sl.length > 1 && sl.every(function (s) { return s.time === sl[0].time; }) ? [cpBtn(T('本文をまとめてコピー', '본문 모두 복사'), sl.map(function (s) { return s.en; }).join('\n\n'))] : [])
        .concat(day.memo ? [el('p', 'pm-memo', '📝 ' + day.memo)] : []).concat([imgBox(day)]));
    // 予約は②にまとめ、1行＝1つの大きいボタン（2026-12-10 remitech 案 B「1行が大きいボタン」）。上に予約する場所（posts.json の bookTools、remitech「Typefully…設定が必要かも」）
    var tl = toolEl();
    step('②', T('予約', '예약'), br.length && br.every(function (x) { return x.chk ? x.post === 'done' : x.st === 'ok'; }), br.length ? '' : T('この日の予約の行はありません', '이 날 예약 행이 없습니다'), (tl ? [tl] : []).concat(br.slice().sort(function (a, b) { return (a.r.showTime || a.r.time || '') < (b.r.showTime || b.r.time || '') ? -1 : 1; }).map(function (x) { return bookBigEl(day, x); })));
    var ritems = replyItems(day), rMulti = ritems.length > 1;
    var rDoneAll = ritems.some(function (x) { return !!x.text; }) && ritems.every(function (x) { return !x.text || !!x.done; });
    var rNodes = rMulti ? ritems.map(function (it) {
      var blk = el('div', 'pm-rblk' + (it.done ? ' done' : ''));
      blk.appendChild(el('b', 'pm-rblk-h', it.label + (it.done ? ' ✓' : '')));
      if (it.text) blk.appendChild(el('div', 'pm-txt pm-clip', it.text));
      else blk.appendChild(el('p', 'pm-meta', T('Reply はまだありません', 'Reply 가 아직 없습니다')));
      replyCtl(day, it).forEach(function (n) { blk.appendChild(n); });
      return blk;
    }) : (ritems[0].text ? [el('div', 'pm-txt pm-clip', ritems[0].text)].concat(replyCtl(day, ritems[0])) : []);
    step('③', T('リプライ', '답글'), rDoneAll, rMulti || ritems[0].text ? '' : T('この日の Reply はありません', '이 날 Reply 가 없습니다'), rNodes);
    b.appendChild(g);
    var tbx = thumbBox(day); if (tbx) b.appendChild(tbx);  // サムネの記録はその日の投稿のすぐ下に
    // くわしく・編集（画像プロンプト・編集。前は下の一覧の今日の行で開いていた）
    var mo = el('details', 'pm-more'), body = el('div', 'pm-body'); mo.appendChild(el('summary', null, T('くわしく・編集（画像プロンプトなど）', '자세히·편집 (이미지 프롬프트 등)'))); mo.appendChild(body);
    if (editing === i || keepOpen === di) { mo.open = true; fill(body, day, i, true); }
    mo.addEventListener('toggle', function () { if (mo.open) fill(body, day, i, true); });
    b.appendChild(mo); return b;
  }
  // 最新を読み直してから、その日の replyDone だけ変えて保存（ほかの人の編集を消さないため）
  // その日の replyDone（リプライ完了）。予約済みは予約管理ボードの記録（bookToggle）
  function mark(day, k, btn) {
    var key = doc.sns + '-' + mOf(day), at = new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 16), di = C.iso(day, mOf(day)), cid = rid(), csn = sns;
    var isReply = k === 'reply' || k.indexOf('reply:') === 0;
    btn.disabled = true; var want = k === 'reply' ? !rDone(day) : null;
    C.get(proj, key).then(function (j) {
      if (j.status !== 200 || !j.days) throw j;
      delete j.status; var x = j.days.filter(function (d) { return d.date === day.date; })[0]; if (!x) throw { error: 'day' };
      var o = k === 'reply' ? x : k.indexOf('reply:') === 0 ? (x.slots || [])[+k.slice(6)] : (x.slots || [])[k];
      var f = isReply ? 'replyDone' : 'booked'; if (!o) throw { error: 'slot' };
      if (want === null ? o[f] : !want) delete o[f]; else o[f] = { at: at, by: me.id };
      return C.put(proj, j).then(function (r) { if (!r.ok) throw r; if (want !== null) chSync(di, want, cid, csn); j.savedAt = r.at; j.savedBy = me.id; cache[key] = j; if (doc && doc.sns === j.sns && doc.month === j.month) doc = j; keepOpen = di; draw(); toast(!o[f] ? T('取り消しました', '취소했습니다') : isReply ? T('リプライ投稿済みにしました', '답글 게시 완료로 했습니다') : T('予約済みにしました', '예약 완료로 했습니다')); });
    }).catch(function (j) { btn.disabled = false; toast(T('保存できませんでした', '저장하지 못했습니다') + (j && (j.error || j.status) ? err(j) : '')); });
  }
  function field(f, label, value, rows) { f.appendChild(el('label', null, label)); var x = el(rows ? 'textarea' : 'input'); if (rows) x.rows = rows; else x.type = 'text'; x.value = value || ''; f.appendChild(x); return x; }
  function editForm(day, i) {
    var f = el('div', 'pm-edit');
    var th = field(f, T('テーマ', '테마'), day.theme);
    var l1 = el('label'); var cb = el('input'); cb.type = 'checkbox'; cb.checked = C.hasImage(day); l1.appendChild(cb); l1.appendChild(document.createTextNode(T(' 画像あり', ' 이미지 있음'))); f.appendChild(l1);
    var fn = field(f, T('画像のファイル名（例 15.png）', '이미지 파일 이름 (예 15.png)'), day.image && day.image.file);
    var mm = field(f, T('メモ', '메모'), day.memo, 2);
    var tas = (day.slots || []).map(function (s) {
      var n = (s.time || '') + ' ' + (s.label || ''), t = { en: field(f, T('投稿文・英語（', '게시 문구·영어 (') + n + '）', s.en, 6) };
      if (s.enOrig) { var dz = el('details'); dz.appendChild(el('summary', null, T('直す前の英語', '고치기 전 영어'))); dz.appendChild(el('div', 'pm-txt', s.enOrig)); f.appendChild(dz); }
      return t;
    });
    var ritems = replyItems(day);
    var rtas = ritems.map(function (it) {
      return { key: it.key, ta: field(f, T('Reply（英語', 'Reply (영어') + (it.label ? '・' + it.label : '') + T('。なければ空のまま）', '. 없으면 비워 두기)'), it.text, 4) };
    });
    var tbd = el('details'); tbd.appendChild(el('summary', null, T('🖼 サムネ（カバー）の記録', '🖼 썸네일(커버) 기록'))); f.appendChild(tbd);
    var tbf = THUMB.map(function (k) { return [k[0], field(tbd, k[1], (day.thumb || {})[k[0]], k[0] === 'why' ? 2 : 0)]; });
    if (day.thumb) tbd.open = true;
    var r = el('div', 'pm-row'); r.style.marginTop = '8px';
    var sv = el('button', 'btn sm', T('保存する', '저장하기')); sv.type = 'button';
    var cn = el('button', 'btn alt sm', T('やめる', '취소')); cn.type = 'button';
    cn.addEventListener('click', function () { editing = null; draw(); });
    sv.addEventListener('click', function () {
      var nd = JSON.parse(JSON.stringify(doc)), x = nd.days[i];
      x.theme = th.value.trim(); x.image = { has: cb.checked, file: fn.value.trim() }; x.memo = mm.value.trim();
      tas.forEach(function (t, k) { x.slots[k].en = t.en.value; });
      rtas.forEach(function (rt) {
        var v = rt.ta.value.trim();
        if (rt.key === 'reply') { if (v) x.reply = v; else delete x.reply; }
        else if (rt.key.indexOf('reply:') === 0) { var idx = +rt.key.slice(6); if (x.slots[idx]) { if (v) x.slots[idx].reply = v; else delete x.slots[idx].reply; } }
      });
      var th2 = {}; tbf.forEach(function (q) { var v = q[1].value.trim(); if (v) th2[q[0]] = v; }); if (Object.keys(th2).length) x.thumb = th2; else delete x.thumb;
      sv.disabled = true;
      C.put(proj, nd).then(function (j) { sv.disabled = false; if (j.ok) { doc = nd; doc.savedAt = j.at; doc.savedBy = me.id; cache[C.nameOf(nd)] = nd; editing = null; draw(); toast(T('保存しました', '저장했습니다')); } else toast(T('保存できませんでした', '저장하지 못했습니다') + err(j)); }, function () { sv.disabled = false; toast(T('通信できませんでした', '통신하지 못했습니다')); });
    });
    r.appendChild(sv); r.appendChild(cn); f.appendChild(r); return f;
  }

  // ---- 新しい月（書ける人だけ）----
  function showNew() {
    var f = $('pmNew'); f.hidden = !f.hidden; if (f.hidden) return; f.textContent = '';
    f.appendChild(el('label', null, 'SNS')); var ss = el('select'); Object.keys(C.SNS).forEach(function (k) { var o = el('option', null, snsName(k)); o.value = k; ss.appendChild(o); }); ss.value = sns || 'x'; f.appendChild(ss);
    f.appendChild(el('label', null, '月')); var mi = el('input'); mi.type = 'month'; var nx = new Date(Date.now() + 9 * 36e5); nx.setUTCDate(1); nx.setUTCMonth(nx.getUTCMonth() + 1); mi.value = nx.toISOString().slice(0, 7); f.appendChild(mi);
    f.appendChild(el('label', null, T('投稿の時刻（韓国時間。あとで日ごとに直せます）', '게시 시각 (한국 시간. 나중에 날마다 고칠 수 있습니다)'))); var ti = el('input'); ti.type = 'time'; ti.value = '21:00'; f.appendChild(ti);
    var r = el('div', 'pm-row'); r.style.marginTop = '8px'; var go = el('button', 'btn sm', T('つくる', '만들기')); go.type = 'button'; r.appendChild(go); f.appendChild(r);
    go.addEventListener('click', function () {
      if (!/^\d{4}-\d{2}$/.test(mi.value)) { toast(T('月をえらんでください', '달을 고르세요')); return; }
      var nd = C.blankMonth(proj, ss.value, mi.value, ti.value);
      if (wkly()) nd.days = nd.days.filter(function (x) { return x.dow === DOWS[WEEKLY[proj]]; });  // 週1は投稿の曜日だけ
      if (names.indexOf(C.nameOf(nd)) >= 0) { toast(T('その月はもうあります', '그 달은 이미 있습니다')); return; }
      go.disabled = true;
      C.put(proj, nd).then(function (j) { go.disabled = false; if (j.ok) { f.hidden = true; toast(T('つくりました', '만들었습니다')); plain(); loadList(C.nameOf(nd)); } else toast(T('つくれませんでした', '만들지 못했습니다') + err(j)); }, function () { go.disabled = false; toast(T('通信できませんでした', '통신하지 못했습니다')); });
    });
  }

  // ---- 取り込み（dash.remitech.work・JSON ファイル。書ける人が中身を見てから保存）----
  function showImport() {
    var b = $('pmImport'); b.hidden = false; b.textContent = '';
    var d = pending.doc;
    if (!me) { b.textContent = T('取り込みのデータを受け取りました。ログインを確かめています…', '가져온 데이터를 받았습니다. 로그인을 확인하는 중…'); return; }
    if (pending.project !== proj) { proj = pending.project; $('pmProj').value = proj; }
    var ok = me.projects.some(function (p) { return p.id === proj && p.write; });
    if (!ok) { b.textContent = T('取り込みは管理者だけができます。', '가져오기는 관리자만 할 수 있습니다.'); return; }
    classic = true; view = 'all'; drawView();
    b.appendChild(document.createTextNode('「' + (d.title || C.nameOf(d)) + '」（' + d.days.length + T('日分）を受け取りました。下で中身を確かめてから保存してください。 ', '일분)을 받았습니다. 아래에서 내용을 확인한 뒤 저장하세요. ')));
    var r = el('div', 'pm-row'); r.style.marginTop = '8px';
    var sv = el('button', 'btn sm', T('保存する', '저장하기')); sv.type = 'button'; var cn = el('button', 'btn alt sm', T('やめる', '취소')); cn.type = 'button';
    sv.addEventListener('click', function () {
      sv.disabled = true;
      C.get(proj, C.nameOf(d)).then(function (old) {
        var nd = C.merge(JSON.parse(JSON.stringify(d)), old && old.days ? old : null);
        return C.put(proj, nd);
      }).then(function (j) {
        if (j.ok) { toast(T('保存しました', '저장했습니다')); pending = null; b.hidden = true; plain(); drawView(); loadList(C.nameOf(d)); }
        else { sv.disabled = false; toast(T('保存できませんでした', '저장하지 못했습니다') + err(j)); }
      }, function () { sv.disabled = false; toast(T('通信できませんでした', '통신하지 못했습니다')); });
    });
    cn.addEventListener('click', function () { pending = null; b.hidden = true; plain(); drawView(); if (doc) draw(); else drawMonths(); });
    r.appendChild(sv); r.appendChild(cn); b.appendChild(r);
    pending.view = true; filter = 'all'; draw();
  }
  C.onImport(function (project, d) { pending = { project: project, doc: d }; if (me) $('pmBox').hidden = false; showImport(); });
  $('pmFileBtn').addEventListener('click', function () { $('pmFile').click(); });
  $('pmFile').addEventListener('change', function () {
    var f = this.files && this.files[0]; if (!f) return;
    f.text().then(function (t) { var d = JSON.parse(t); if (!C.valid(d)) throw 0; pending = { project: proj, doc: d }; showImport(); }).catch(function () { toast(T('読み込めないファイルです', '읽을 수 없는 파일입니다')); });
    this.value = '';
  });
  $('pmNewBtn').addEventListener('click', showNew);
  // 外（REMITECH の投稿管理）で #p= が変わったら、そのプロジェクトに切りかえる（枠はハッシュだけ変わると読み直さないため）
  window.addEventListener('hashchange', function () {
    var want = (location.hash.match(/p=([a-z]+)/) || [])[1];
    if (!me || !want || want === proj || !me.projects.some(function (p) { return p.id === want; })) return;
    proj = want; $('pmProj').value = proj; sns = ''; month = ''; showPast = false; first = true; loadList();
  });
  window.addEventListener('message', function (e) {
    if (e.origin !== location.origin || !e.data || e.data.type !== 'pm-set-sns' || !snsNow || snsNow.list.indexOf(e.data.sns) < 0) return;
    sns = e.data.sns; cache = {}; drawSns(snsNow.list, snsNow.has); drawMonths();
  });
  $('pmProj').addEventListener('change', function () { proj = this.value; sns = ''; month = ''; history.replaceState(null, '', '#p=' + proj); loadList(); });
  // 日付（韓国時間）が変わったら、開いたままの画面も今日に合わせる。日を開いている・書いている間は待つ
  var dayNow = C.todayKst();
  function dayTick() {
    var t = C.todayKst(), a = document.activeElement; if (t === dayNow || !doc || !isSimple() || opened || editing !== null || document.querySelector('dialog[open]') || (a && /^(TEXTAREA|INPUT|SELECT)$/.test(a.tagName))) return;
    var m0 = dayNow.slice(0, 7), m1 = t.slice(0, 7); dayNow = t;
    if (m0 !== m1 && calBase === m0 && snsMonths().indexOf(m1) >= 0) goMonth(m1); else draw();
  }
  setInterval(dayTick, 60000); document.addEventListener('visibilitychange', function () { if (!document.hidden) dayTick(); });
  $('pmMonth').addEventListener('change', function () { if (this.value) { month = this.value; loadDoc(); } });
  // はじめ：NACHA・ハブの鍵があればすぐ。なければ共通ログインの結果（tri-user）を待つ
  var started = false;
  function boot() { if (!started) { started = true; start(); } }
  document.addEventListener('tri-user', boot);
  // NACHA・ハブの鍵で先に始まると、共通ログイン（Firebase）がまだで権限が「ログインなし」のまま残る（2026-12-10 オーナーなのに「戻せるのはオーナーとジソンだけ」と出た）→ ログインが来たら権限を読み直す
  document.addEventListener('tri-user', function () { if (started && BM && BM.guest) { BM = null; loadBook().then(function () { if (doc) draw(); }); } });
  C.hasLogin().then(function (ok) { if (ok || window.TRI_USER !== undefined) boot(); });
  setTimeout(boot, 5000);
})();
