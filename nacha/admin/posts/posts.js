// 投稿管理（NACHA のデザインのまま。中身・データは全プロジェクト共通の /remitech/posts-core.js）
// 2026-12-08 remitech:「投稿管理画面をプロジェクトごとではなく統一」「デザやUIの雰囲気を維持しながら機能だけわかりやすく、便利に」
//   「プロジェクト選択ができて、どっちの画面でも共有され見えるように」「統一となるデザをまず、ナチャからしてみよ」
// 構成（一般的な投稿カレンダー（Buffer・Sprout・Planable）と、要るときだけ詳しく出す考え方にそろえた）:
//   上：プロジェクト（見られる人だけ）・月・SNS タブ・表示タブ（作業／一覧／管理）
//   「作業に必要なものだけを表示する。他の情報は別途タブ」（2026-12-08 remitech）→ 作業 = 今日からの日だけ、1日1行（ひらくとコピー）。
//   一覧 = 月の全部の日・数・しぼりこみ。管理 = 新しい月・取り込み・予約管理・保存の記録（書ける人だけ）
// 中身は公開リポジトリに置かない（サーバーの KV だけ）。使う文は英語だけ（2026-12-08 remitech「使うところは英語のところだけよ」）
(function () {
  var C = window.PostsCore; if (!C) return;
  var $ = function (id) { return document.getElementById(id); };
  var me = null, proj = 'nacha', write = false, view = 'work', names = [], sns = '', month = '', doc = null, filter = 'all', editing = null, pending = null, first = true;
  var DOWS = ['日', '月', '火', '水', '木', '金', '土'];
  var NOSHOW = /次善|プロンプト\s*[（(]?B\b|^\s*B\b|^\s*B[：:（(・ 　]|photoshop|フォトショ|ps\s*指示/i;

  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function toast(m) { var t = $('toast'); if (!t) return; t.firstElementChild ? t.firstElementChild.textContent = m : t.textContent = m; t.hidden = false; clearTimeout(toast.k); toast.k = setTimeout(function () { t.hidden = true; }, 1600); }
  function copy(text) { (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(function () { toast('コピーしました'); }, function () { var a = el('textarea'); a.value = text; document.body.appendChild(a); a.select(); try { document.execCommand('copy'); toast('コピーしました'); } catch (e) {} a.remove(); }); }
  function cpBtn(label, text) { var b = el('button', 'pm-cp', label); b.type = 'button'; b.addEventListener('click', function () { copy(text); }); return b; }
  function gate(html) { var g = $('pmGate'); g.hidden = false; g.innerHTML = html; }
  var LOGIN = '<a class="btn sm" style="display:inline-flex;margin-left:8px" href="../../team/">マイページでログイン</a>';
  function err(j) { return '（' + (j.error || j.status) + '）'; }
  function ym(m) { return +m.slice(0, 4) + '年' + Number(m.slice(5, 7)) + '月'; }

  // ---- はじめ：ログイン → 見られるプロジェクト ----
  function start() {
    C.hasLogin().then(function (ok) {
      if (!ok) { gate('このページは関係者だけが見られます。' + LOGIN); return; }
      C.me().then(function (j) {
        if (j.status === 401) { gate('ログインの期限が切れました。' + LOGIN); return; }
        if (j.status !== 200 || !j.projects || !j.projects.length) { gate('このページは関係者だけが見られます。'); return; }
        me = j;
        var want = (location.hash.match(/p=([a-z]+)/) || [])[1];
        proj = j.projects.some(function (p) { return p.id === want; }) ? want : j.projects.some(function (p) { return p.id === 'nacha'; }) ? 'nacha' : j.projects[0].id;
        var s = $('pmProj'); s.textContent = '';
        j.projects.forEach(function (p) { var o = el('option', null, C.PROJECTS[p.id] || p.id); o.value = p.id; s.appendChild(o); });
        s.value = proj; s.hidden = j.projects.length < 2;
        $('pmBoard').hidden = !j.all;   // 予約管理はハブの関係者だけが見られる
        drawView();
        $('pmBox').hidden = false;
        loadList();
        if (pending) showImport();
      }, function () { gate('通信できませんでした。少ししてから開き直してください。'); });
    });
  }
  function loadList(pick) {
    $('pmList').textContent = '読み込み中…';
    C.list(proj).then(function (j) {
      write = !!j.write; if (!write && view === 'admin') view = 'work'; drawView();
      names = (j.list || []).map(function (x) { return x.name; }).sort();
      var snsList = Object.keys(C.SNS).filter(function (k) { return names.some(function (n) { return n.indexOf(k + '-') === 0; }); });
      if (pick) { sns = pick.split('-')[0]; month = pick.slice(sns.length + 1); }
      if (snsList.indexOf(sns) < 0) sns = snsList[0] || '';
      drawSns(snsList);
      drawMonths();
    });
  }
  function drawView() {
    var v = $('pmView'); v.textContent = '';
    var tabs = [['work', '作業'], ['all', '一覧']]; if (write || (me && me.all)) tabs.push(['admin', '管理']);
    tabs.forEach(function (x) { var b = el('button', view === x[0] ? 'on' : '', x[1]); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(view === x[0])); b.addEventListener('click', function () { view = x[0]; editing = null; drawView(); draw(); }); v.appendChild(b); });
    $('pmAll').hidden = view !== 'all'; $('pmList').hidden = view === 'admin'; $('pmAdmin').hidden = view !== 'admin'; $('pmTools').hidden = !write && !(me && me.all);
    $('pmNewBtn').hidden = $('pmFileBtn').hidden = !write;
  }
  function drawSns(list) {
    var t = $('pmSns'); t.textContent = '';
    list.forEach(function (k) { var b = el('button', null, C.SNS[k] || k); b.type = 'button'; b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', String(k === sns)); b.addEventListener('click', function () { sns = k; drawSns(list); drawMonths(); }); t.appendChild(b); });
  }
  function drawMonths() {
    var s = $('pmMonth'); s.textContent = '';
    var ms = names.filter(function (n) { return n.indexOf(sns + '-') === 0; }).map(function (n) { return n.slice(sns.length + 1); }).sort().reverse();
    if (!ms.length) {
      var o = el('option', null, 'まだ登録がありません'); o.value = ''; s.appendChild(o);
      doc = null; $('pmStats').textContent = ''; $('pmChips').textContent = ''; $('pmSum').textContent = '';
      $('pmList').textContent = ''; $('pmList').appendChild(el('p', 'card note2', write ? 'まだ投稿の企画がありません。「管理」の「＋ 新しい月をつくる」から始められます。' : 'まだ投稿の企画がありません。'));
      if (pending && pending.view) draw();
      return;
    }
    ms.forEach(function (m) { var o = el('option', null, ym(m)); o.value = m; s.appendChild(o); });
    var now = C.todayKst().slice(0, 7);
    if (ms.indexOf(month) < 0) month = ms.indexOf(now) >= 0 ? now : ms[0];
    s.value = month;
    loadDoc();
  }
  function loadDoc() {
    $('pmList').textContent = '読み込み中…';
    C.get(proj, sns + '-' + month).then(function (j) {
      if (j.status !== 200 || !j.days) { $('pmList').textContent = '読み込めませんでした' + err(j); return; }
      delete j.status; doc = j; editing = null; draw();
      if (first) { first = false; var t = $('d' + C.todayKst()); if (t) t.scrollIntoView({ block: 'start' }); }
    });
  }

  // ---- 一覧：数 → しぼりこみ → 週ごとに1日1行 ----
  function textOf(day) { var s = (day.slots || [])[0] || {}; return (s.en || s.ja || s.ko || '').trim(); }
  function hasText(day) { return (day.slots || []).some(function (s) { return (s.en || s.ja || s.ko || '').trim(); }); }
  function stat(label, n, all) { var d = el('div', 'pm-stat'); d.appendChild(el('b', null, all == null ? String(n) : n + ' / ' + all)); d.appendChild(document.createTextNode(label)); if (all) { var i = el('i'), x = el('s'); x.style.width = Math.round(n / all * 100) + '%'; i.appendChild(x); d.appendChild(i); } return d; }
  function draw() {
    var d = pending && pending.view ? pending.doc : doc; if (!d) return;
    var n = C.counts(d), t = C.todayKst();
    var st = $('pmStats'); st.textContent = '';
    st.appendChild(stat('投稿文', n.text, n.all)); st.appendChild(stat('画像', n.ok, n.all)); st.appendChild(stat('今日からの日数', n.from));
    $('pmSum').textContent = (d.title || '') + (d.savedAt ? '　最後の保存 ' + d.savedAt.slice(0, 10) + ' ' + (d.savedBy || '') : '');
    var preview = pending && pending.view;
    if (preview) { $('pmList').hidden = false; $('pmAll').hidden = false; }
    // 作業：今日からの日だけ（月がまるごと過去なら全部）
    var work = view === 'work' && !preview && d.month >= t.slice(0, 7);
    var c = $('pmChips'); c.textContent = '';
    [['all', 'すべて', n.all], ['from', '今日から', n.from], ['noimg', '画像なし', n.no], ['notext', '投稿文なし', n.all - n.text]].forEach(function (x) {
      var bt = el('button', filter === x[0] ? 'on' : '', x[1] + ' ' + x[2]); bt.type = 'button'; bt.setAttribute('role', 'tab'); bt.setAttribute('aria-selected', String(filter === x[0]));
      bt.addEventListener('click', function () { filter = x[0]; draw(); }); c.appendChild(bt);
    });
    var L = $('pmList'); L.textContent = ''; var lastWeek = '';
    d.days.forEach(function (day, i) {
      var di = C.iso(day, d.month), img = C.hasImage(day), txt = hasText(day);
      if (work && di < t) return;
      if (!work) { if (filter === 'from' && di < t) return; if (filter === 'noimg' && img) return; if (filter === 'notext' && txt) return; }
      // 週の見出し（月曜はじまり）
      var dt = new Date(di + 'T00:00:00Z'), mon = new Date(dt - ((dt.getUTCDay() + 6) % 7) * 864e5), sun = new Date(+mon + 6 * 864e5);
      var wk = (mon.getUTCMonth() + 1) + '/' + mon.getUTCDate() + '〜' + (sun.getUTCMonth() + 1) + '/' + sun.getUTCDate();
      if (wk !== lastWeek) { lastWeek = wk; L.appendChild(el('p', 'pm-week', wk + (di <= t && t <= sun.toISOString().slice(0, 10) && t >= mon.toISOString().slice(0, 10) ? '（今週）' : ''))); }
      var card = el('details', 'card pm-day' + (di === t ? ' today' : di < t ? ' past' : '')); card.id = 'd' + di;
      if (di === t || editing === i) card.open = true;
      var sm = el('summary');
      var dd = el('span', 'pm-d', day.date); dd.appendChild(el('small', null, (day.dow || DOWS[dt.getUTCDay()]) + (di === t ? '・今日' : ''))); sm.appendChild(dd);
      var one = el('span', 'pm-one'); one.appendChild(el('b', null, day.theme || textOf(day).split('\n')[0] || '（まだ書いていません）')); one.appendChild(el('span', null, day.theme ? textOf(day).split('\n')[0] : (day.slots || []).map(function (s) { return (s.time || '') + ' ' + (s.label || ''); }).join('・'))); sm.appendChild(one);
      var sd = el('span', 'pm-st'); sd.appendChild(el('span', 'pm-dot' + (txt ? ' ok' : ''), txt ? '文 ✓' : '文 —')); sd.appendChild(el('span', 'pm-dot' + (img ? ' ok' : ''), img ? '画像 ✓' : '画像 —')); sm.appendChild(sd);
      card.appendChild(sm);
      var body = el('div', 'pm-body'); card.appendChild(body);
      card.addEventListener('toggle', function () { if (card.open && !body.childNodes.length) fill(body, day, i); }, { once: false });
      if (card.open) fill(body, day, i);
      L.appendChild(card);
    });
    if (!L.children.length) L.appendChild(el('p', 'card note2', work ? 'この月の残りの投稿はありません。「一覧」で全部の日を見られます。' : 'この条件に合う日はありません'));
  }
  // 1日をひらいたときの中身（要るときだけ作る）
  function fill(w, day, i) {
    if (w.childNodes.length) return;
    var img = C.hasImage(day);
    w.appendChild(el('span', 'pm-badge ' + (img ? 'ok' : 'no'), img ? '画像あり' + (day.image.file ? '（' + day.image.file + '）' : '') : '画像なし'));
    if (day.memo) w.appendChild(el('p', 'pm-memo', '📝 ' + day.memo));
    (day.slots || []).forEach(function (s) {
      var b = el('div', 'pm-slot');
      b.appendChild(el('h3', null, (s.time ? s.time + ' ' : '') + (s.label || '投稿')));
      if (s.en) { b.appendChild(el('div', 'pm-txt', s.en)); var r = el('div', 'pm-row'); r.appendChild(cpBtn('投稿文をコピー', s.en)); b.appendChild(r); }
      else b.appendChild(el('p', 'pm-meta', '投稿文はまだありません'));
      if (s.prompt) { var dp = el('details'); dp.appendChild(el('summary', null, '画像プロンプト：' + (s.promptLabel || 'A'))); dp.appendChild(cpBtn('プロンプトをコピー', s.prompt)); dp.appendChild(el('div', 'pm-pr', s.prompt)); b.appendChild(dp); }
      // B次善策・フォトショップは出さない（2026-12-08 remitech「投稿管理でB次善策とかいらない。フォトショップとかも」）
      (s.extras || []).filter(function (x) { return !NOSHOW.test((x.label || '') + ' ' + (x.text || '').slice(0, 40)); }).forEach(function (x) { var dx = el('details'); dx.appendChild(el('summary', null, x.label || 'そのほか')); dx.appendChild(cpBtn('コピー', x.text || '')); dx.appendChild(el('div', 'pm-pr', x.text || '')); b.appendChild(dx); });
      w.appendChild(b);
    });
    // Reply（投稿の下に自分で返す文。日ごとに1つ。2026-12-08 remitech「リプライも足す」）
    if (day.reply) { var rp = el('div', 'pm-slot'); rp.appendChild(el('h3', null, '💬 Reply（投稿の下に返す）')); rp.appendChild(el('div', 'pm-txt', day.reply)); var rr = el('div', 'pm-row'); rr.appendChild(cpBtn('Reply をコピー', day.reply)); rp.appendChild(rr); w.appendChild(rp); }
    if (write && !(pending && pending.view)) {
      if (editing === i) w.appendChild(editForm(day, i));
      else { var eb = el('button', 'pm-cp', '編集する'); eb.type = 'button'; eb.style.marginTop = '10px'; eb.addEventListener('click', function () { editing = i; draw(); var c = $('d' + C.iso(day, doc.month)); if (c) c.scrollIntoView(); }); w.appendChild(eb); }
    }
  }
  function field(f, label, value, rows) { f.appendChild(el('label', null, label)); var x = el(rows ? 'textarea' : 'input'); if (rows) x.rows = rows; else x.type = 'text'; x.value = value || ''; f.appendChild(x); return x; }
  function editForm(day, i) {
    var f = el('div', 'pm-edit');
    var th = field(f, 'テーマ', day.theme);
    var l1 = el('label'); var cb = el('input'); cb.type = 'checkbox'; cb.checked = C.hasImage(day); l1.appendChild(cb); l1.appendChild(document.createTextNode(' 画像あり')); f.appendChild(l1);
    var fn = field(f, '画像のファイル名（例 15.png）', day.image && day.image.file);
    var mm = field(f, 'メモ', day.memo, 2);
    var tas = (day.slots || []).map(function (s) {
      var n = (s.time || '') + ' ' + (s.label || ''), t = { en: field(f, '投稿文・英語（' + n + '）', s.en, 6) };
      if (s.enOrig) { var dz = el('details'); dz.appendChild(el('summary', null, '直す前の英語')); dz.appendChild(el('div', 'pm-txt', s.enOrig)); f.appendChild(dz); }
      return t;
    });
    var rta = field(f, 'Reply（英語。なければ空のまま）', day.reply, 4);
    var r = el('div', 'pm-row'); r.style.marginTop = '8px';
    var sv = el('button', 'btn sm', '保存する'); sv.type = 'button';
    var cn = el('button', 'btn alt sm', 'やめる'); cn.type = 'button';
    cn.addEventListener('click', function () { editing = null; draw(); });
    sv.addEventListener('click', function () {
      var nd = JSON.parse(JSON.stringify(doc)), x = nd.days[i];
      x.theme = th.value.trim(); x.image = { has: cb.checked, file: fn.value.trim() }; x.memo = mm.value.trim();
      tas.forEach(function (t, k) { x.slots[k].en = t.en.value; }); x.reply = rta.value.trim(); if (!x.reply) delete x.reply;
      sv.disabled = true;
      C.put(proj, nd).then(function (j) { sv.disabled = false; if (j.ok) { doc = nd; doc.savedAt = j.at; doc.savedBy = me.id; editing = null; draw(); toast('保存しました'); } else toast('保存できませんでした' + err(j)); }, function () { sv.disabled = false; toast('通信できませんでした'); });
    });
    r.appendChild(sv); r.appendChild(cn); f.appendChild(r); return f;
  }

  // ---- 新しい月（書ける人だけ）----
  function showNew() {
    var f = $('pmNew'); f.hidden = !f.hidden; if (f.hidden) return; f.textContent = '';
    f.appendChild(el('label', null, 'SNS')); var ss = el('select'); Object.keys(C.SNS).forEach(function (k) { var o = el('option', null, C.SNS[k]); o.value = k; ss.appendChild(o); }); ss.value = sns || 'x'; f.appendChild(ss);
    f.appendChild(el('label', null, '月')); var mi = el('input'); mi.type = 'month'; var nx = new Date(Date.now() + 9 * 36e5); nx.setUTCDate(1); nx.setUTCMonth(nx.getUTCMonth() + 1); mi.value = nx.toISOString().slice(0, 7); f.appendChild(mi);
    f.appendChild(el('label', null, '投稿の時刻（韓国時間。あとで日ごとに直せます）')); var ti = el('input'); ti.type = 'time'; ti.value = '21:00'; f.appendChild(ti);
    var r = el('div', 'pm-row'); r.style.marginTop = '8px'; var go = el('button', 'btn sm', 'つくる'); go.type = 'button'; r.appendChild(go); f.appendChild(r);
    go.addEventListener('click', function () {
      if (!/^\d{4}-\d{2}$/.test(mi.value)) { toast('月をえらんでください'); return; }
      var nd = C.blankMonth(proj, ss.value, mi.value, ti.value);
      if (names.indexOf(C.nameOf(nd)) >= 0) { toast('その月はもうあります'); return; }
      go.disabled = true;
      C.put(proj, nd).then(function (j) { go.disabled = false; if (j.ok) { f.hidden = true; toast('つくりました'); loadList(C.nameOf(nd)); } else toast('つくれませんでした' + err(j)); }, function () { go.disabled = false; toast('通信できませんでした'); });
    });
  }

  // ---- 取り込み（dash.remitech.work・JSON ファイル。書ける人が中身を見てから保存）----
  function showImport() {
    var b = $('pmImport'); b.hidden = false; b.textContent = '';
    var d = pending.doc;
    if (!me) { b.textContent = '取り込みのデータを受け取りました。ログインを確かめています…'; return; }
    if (pending.project !== proj) { proj = pending.project; $('pmProj').value = proj; }
    var ok = me.projects.some(function (p) { return p.id === proj && p.write; });
    if (!ok) { b.textContent = '取り込みは管理者だけができます。'; return; }
    view = 'all'; drawView();
    b.appendChild(document.createTextNode('「' + (d.title || C.nameOf(d)) + '」（' + d.days.length + '日分）を受け取りました。下で中身を確かめてから保存してください。 '));
    var r = el('div', 'pm-row'); r.style.marginTop = '8px';
    var sv = el('button', 'btn sm', '保存する'); sv.type = 'button'; var cn = el('button', 'btn alt sm', 'やめる'); cn.type = 'button';
    sv.addEventListener('click', function () {
      sv.disabled = true;
      C.get(proj, C.nameOf(d)).then(function (old) {
        var nd = C.merge(JSON.parse(JSON.stringify(d)), old && old.days ? old : null);
        return C.put(proj, nd);
      }).then(function (j) {
        if (j.ok) { toast('保存しました'); pending = null; b.hidden = true; drawView(); loadList(C.nameOf(d)); }
        else { sv.disabled = false; toast('保存できませんでした' + err(j)); }
      }, function () { sv.disabled = false; toast('通信できませんでした'); });
    });
    cn.addEventListener('click', function () { pending = null; b.hidden = true; drawView(); draw(); });
    r.appendChild(sv); r.appendChild(cn); b.appendChild(r);
    pending.view = true; filter = 'all'; draw();
  }
  C.onImport(function (project, d) { pending = { project: project, doc: d }; if (me) $('pmBox').hidden = false; showImport(); });
  $('pmFileBtn').addEventListener('click', function () { $('pmFile').click(); });
  $('pmFile').addEventListener('change', function () {
    var f = this.files && this.files[0]; if (!f) return;
    f.text().then(function (t) { var d = JSON.parse(t); if (!C.valid(d)) throw 0; pending = { project: proj, doc: d }; showImport(); }).catch(function () { toast('読み込めないファイルです'); });
    this.value = '';
  });
  $('pmNewBtn').addEventListener('click', showNew);
  $('pmProj').addEventListener('change', function () { proj = this.value; sns = ''; month = ''; history.replaceState(null, '', '#p=' + proj); loadList(); });
  $('pmMonth').addEventListener('change', function () { if (this.value) { month = this.value; loadDoc(); } });
  start();
})();
