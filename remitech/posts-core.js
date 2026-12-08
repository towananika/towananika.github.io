/* 投稿管理の共通の中身（2026-12-08 remitech「投稿管理画面をプロジェクトごとではなく統一」「デザやUIの雰囲気を維持しながら機能だけ」）
 * 見た目は持たない。データ・権限・計算だけ。画面（NACHA・REMITECH など）はそれぞれのデザインでこれを使う。
 * 置き場所はサーバー（remitech-chores の POST /posts → KV）。公開リポジトリに投稿の中身は置かない。
 *
 * 1か月分の形（全プロジェクト共通。NACHA の 12月の X と同じ形）:
 *   { project, sns, month:'2026-12', title,
 *     days:[{ date:'12/1', dow:'月', theme, phase?, memo,
 *             image:{ has, file },
 *             slots:[{ time:'21:00', label:'投稿', en, enOrig?, ja?, ko?, reply?, promptLabel, prompt, extras:[{label,text}] }] }],
 *     savedBy, savedAt }
 *
 * 使い方: <script src="/remitech/posts-core.js"></script> → window.PostsCore
 */
(function () {
  var API = 'https://remitech-chores.jaykim-can.workers.dev';
  try { var o = localStorage.getItem('remitech-chore-api'); if (o) API = o.replace(/\/chores.*$/, ''); } catch (e) {}
  var PROJECTS = { hiyoko: 'HIYOKO', nacha: 'NACHA', reel: 'REEL', yuyu: 'YUYU', ret: 'RET' };
  var SNS = { x: 'X', ig: 'Instagram', fb: 'Facebook', tt: 'TikTok', yt: 'YouTube', th: 'Threads', tg: 'Telegram' };
  var DOW = ['日', '月', '火', '水', '木', '金', '土'];
  var DASH = 'https://dash.remitech.work';

  // ログインの鍵：NACHA と ハブは同じアカウント・同じ鍵。どちらかがあれば使う。共通ログイン（オーナー）は tokenFn で渡す
  function saved(k) { try { var v = JSON.parse(localStorage.getItem(k) || 'null'); return v && v.token && v.exp > Date.now() ? v.token : ''; } catch (e) { return ''; } }
  var tokenFn = null;
  function token() {
    var t = saved('nacha-auth') || saved('remitech-auth');
    if (t || !tokenFn) return Promise.resolve(t);
    return Promise.resolve().then(tokenFn).then(function (x) { return x || ''; }, function () { return ''; });
  }
  function call(op, body) {
    return token().then(function (t) {
      var b = Object.assign({ op: op }, body || {});
      return fetch(API + '/posts', { method: 'POST', cache: 'no-store', headers: Object.assign({ 'Content-Type': 'application/json' }, t ? { Authorization: 'Bearer ' + t } : {}), body: JSON.stringify(b) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j.status = r.status; return j; }); });
    });
  }

  function pad(n) { return String(n).padStart(2, '0'); }
  function nameOf(d) { return d.sns + '-' + d.month; }
  function todayKst() { return new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10); }
  // '12/1' → '2026-12-01'
  function iso(day, month) { var p = String(day.date || '').split('/'); return month.slice(0, 5) + pad(p[0]) + '-' + pad(p[1] || ''); }
  function hasImage(day) { return !!(day.image && day.image.has); }
  function counts(d) {
    var n = { all: d.days.length, no: 0, ok: 0, from: 0, text: 0 }, t = todayKst();
    d.days.forEach(function (x) {
      if (hasImage(x)) n.ok++; else n.no++;
      if (iso(x, d.month) >= t) n.from++;
      if ((x.slots || []).some(function (s) { return (s.en || s.ja || s.ko || '').trim(); })) n.text++;
    });
    return n;
  }
  function valid(d) { return !!d && typeof d === 'object' && /^[a-z]{1,8}$/.test(d.sns || '') && /^\d{4}-\d{2}$/.test(d.month || '') && Array.isArray(d.days) && d.days.length > 0 && d.days.length <= 62; }
  // 取り込みで、今の記録のメモ・「画像あり」・返信は消さない
  function merge(nd, old) {
    if (!old || !old.days) return nd;
    var m = {}; old.days.forEach(function (x) { m[x.date] = x; });
    nd.days.forEach(function (x) {
      var o = m[x.date]; if (!o) return;
      if (o.memo && !x.memo) x.memo = o.memo;
      if (hasImage(o) && !hasImage(x)) x.image = o.image;
      (x.slots || []).forEach(function (s, i) { var os = (o.slots || [])[i]; if (os && os.reply && !s.reply) s.reply = os.reply; });
    });
    return nd;
  }
  // 空の1か月（SNS・月を選んで、これから書きこむとき）
  function blankMonth(project, sns, month, time) {
    var y = +month.slice(0, 4), m = +month.slice(5, 7), last = new Date(y, m, 0).getDate(), days = [];
    for (var i = 1; i <= last; i++) days.push({ date: m + '/' + i, dow: DOW[new Date(y, m - 1, i).getDay()], theme: '', memo: '', image: { has: false, file: '' }, slots: [{ time: time || '', label: '投稿', en: '' }] });
    return { project: project, sns: sns, month: month, title: (PROJECTS[project] || project) + ' ' + (SNS[sns] || sns) + ' ' + y + '-' + pad(m), days: days };
  }
  // 予約管理（REMITECH。予約の印はこちら）。見られるのはハブの関係者だけなので、me().all のときだけ出す
  var BOARD = '/remitech/owner/board/';

  // dash.remitech.work からの取り込み（postMessage）。type は 'posts-import' {project, doc}、前の形 'nacha-posts-import' {doc} は NACHA
  function onImport(cb) {
    window.addEventListener('message', function (e) {
      if (e.origin !== DASH) return;
      var m = e.data; if (!m) return;
      var project = m.type === 'nacha-posts-import' ? 'nacha' : m.type === 'posts-import' ? m.project : '';
      if (!PROJECTS[project] || !valid(m.doc)) return;
      try { e.source && e.source.postMessage({ type: m.type === 'nacha-posts-import' ? 'nacha-posts-ack' : 'posts-ack', days: m.doc.days.length }, e.origin); } catch (err) {}
      cb(project, m.doc);
    });
  }

  window.PostsCore = {
    PROJECTS: PROJECTS, SNS: SNS,
    setToken: function (fn) { tokenFn = fn; },
    hasLogin: function () { return token().then(function (t) { return !!t; }); },
    me: function () { return call('me'); },
    list: function (project) { return call('list', { project: project }); },
    get: function (project, name) { return call('get', { project: project, name: name }); },
    put: function (project, doc) { return call('put', { project: project, name: nameOf(doc), doc: doc }); },
    nameOf: nameOf, todayKst: todayKst, iso: iso, hasImage: hasImage, counts: counts, valid: valid, merge: merge,
    blankMonth: blankMonth, BOARD: BOARD, onImport: onImport
  };
})();
