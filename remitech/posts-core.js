/* 投稿管理の共通の中身（2026-12-08 remitech「投稿管理画面をプロジェクトごとではなく統一」「デザやUIの雰囲気を維持しながら機能だけ」）
 * 見た目は持たない。データ・権限・計算だけ。画面（NACHA・REMITECH など）はそれぞれのデザインでこれを使う。
 * 置き場所はサーバー（remitech-chores の POST /posts → KV）。公開リポジトリに投稿の中身は置かない。
 *
 * 1か月分の形（全プロジェクト共通。NACHA の 12月の X と同じ形）:
 *   { project, sns, month:'2026-12', title,
 *     days:[{ date:'12/1', dow:'月', theme, phase?, memo, reply?（その日の Reply。投稿の下に自分で返す文）,
 *             image:{ has, file },
 *             slots:[{ time:'21:00', label:'投稿', en, enOrig?, ja?, ko?, promptLabel, prompt, extras:[{label,text}] }] }],
 *     savedBy, savedAt }
 *
 * 使い方: <script src="/remitech/posts-core.js"></script> → window.PostsCore
 */
(function () {
  var API = 'https://remitech-chores.jaykim-can.workers.dev';
  try { var o = localStorage.getItem('remitech-chore-api'); if (o) API = o.replace(/\/chores.*$/, ''); } catch (e) {}
  var PROJECTS = { hiyoko: 'HIYOKO', nacha: 'NACHA', reel: 'REEL', yuyu: 'YUYU', ret: 'RET' };
  var SNS = { x: 'X', ig: 'Instagram', igs: 'IGストーリー', fb: 'Facebook', tt: 'TikTok', yt: 'YouTube', th: 'Threads', tg: 'Telegram' };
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
  function call(op, body) { return call2('/posts', Object.assign({ op: op }, body || {})); }

  // 画像（2026-12-09。サーバーの /posts-img。その日の投稿画像を1枚、原寸のまま）
  function imgCall(body) { return call2('/posts-img', body); }
  function call2(path, body) {
    return token().then(function (t) {
      return fetch(API + path, { method: 'POST', cache: 'no-store', headers: Object.assign({ 'Content-Type': 'application/json' }, t ? { Authorization: 'Bearer ' + t } : {}), body: JSON.stringify(body) })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j.status = r.status; return j; }); });
    });
  }
  function imgList(project, name) { return imgCall({ op: 'list', project: project, name: name }); }
  // n = 候補の番号（1〜20。0＝前からある1日1枚の画像。なし＝選んだ1枚目）、th = 軽い画像
  function imgGet(project, sns, date, n, th) {
    return token().then(function (t) {
      return fetch(API + '/posts-img?project=' + project + '&sns=' + sns + '&date=' + date + (n || n === 0 ? '&n=' + n : '') + (th ? '&th=1' : ''), { cache: 'no-store', headers: t ? { Authorization: 'Bearer ' + t } : {} })
        .then(function (r) { if (!r.ok) throw { status: r.status }; return r.blob(); });
    });
  }
  // file: File（w・h は画面で測った大きさ）
  // more = { n, th, size, type, file }（候補の番号。th は軽い画像で、size・type・file は元の画像のもの）
  function imgPut(project, sns, date, file, w, h, more) {
    more = more || {};
    return token().then(function (t) {
      var q = 'project=' + project + '&sns=' + sns + '&date=' + date + '&file=' + encodeURIComponent(more.file || file.name || '') + '&w=' + (w || 0) + '&h=' + (h || 0) + (more.n || more.n === 0 ? '&n=' + more.n : '') + (more.pack ? '&pack=' + (more.strong ? 2 : 1) + '&at=' + encodeURIComponent(more.pack) : '') + (more.th ? '&th=1&size=' + (more.size || 0) + '&type=' + encodeURIComponent(more.type || '') : '');
      return fetch(API + '/posts-img?' + q, { method: 'POST', headers: Object.assign({ 'Content-Type': file.type || 'image/png' }, t ? { Authorization: 'Bearer ' + t } : {}), body: file })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j.status = r.status; return j; }); });
    });
  }
  // PNG を、画素が元と同じまま軽い WebP（可逆）にする。元と1つずつ比べ、同じで小さいときだけ使う。だめなら元のファイルを返す（2026-12-29 remitech「画質がもどればいい」）
  // 作業は plan/webp/ の裏方（worker）がする。canvas は Brave が画素を少し変えるので使わない
  var PW = null, PWQ = {}, PWN = 0;
  function pw(op, blob) {  // → ArrayBuffer か null（できない・同じにならない）
    if (!window.Worker || !window.ImageDecoder || !window.CompressionStream) return Promise.resolve(null);
    return blob.arrayBuffer().then(function (buf) {
      if (!PW) { PW = new Worker('/remitech/plan/webp/pack-worker.js?v=1', { type: 'module' }); PW.onmessage = function (e) { var f = PWQ[e.data.id]; delete PWQ[e.data.id]; if (f) f(e.data.buf); }; PW.onerror = function () { var q = PWQ; PWQ = {}; PW = null; Object.keys(q).forEach(function (k) { q[k](null); }); }; }
      return new Promise(function (ok) { var id = ++PWN; PWQ[id] = ok; PW.postMessage({ id: id, op: op, buf: buf, type: blob.type }, [buf]); });
    }).catch(function () { return null; });
  }
  function imgPack(file) {
    if (!file || file.type !== 'image/png') return Promise.resolve(file);
    return pw('pack', file).then(function (b) { return b ? new Blob([b], { type: 'image/webp' }) : file; });
  }
  function imgPng(blob) {  // 画素そのままで PNG に戻す。できないブラウザでは null
    return pw('png', blob).then(function (b) { return b ? new Blob([b], { type: 'image/png' }) : null; });
  }
  // もう入っている原寸を軽い形に置きかえる（n＝番号。m＝一覧の説明）。{ ok, item } か { skip }
  function imgRepack(project, sns, date, n, m) {
    if (m.type !== 'image/png') return Promise.resolve({ skip: true });
    return imgGet(project, sns, date, n).then(function (b) { return imgPack(b).then(function (w) { return w === b ? { skip: true } : imgPut(project, sns, date, w, m.w, m.h, { n: n, pack: m.at, file: m.file }); }); });
  }
  // 強い圧縮（たて横は同じ、品質90の WebP。元には戻せない）。置き場所が少なくなったとき、古い確定画像に人が押して使う
  function imgLight(b) { return createImageBitmap(b).then(function (i) { var c = document.createElement('canvas'); c.width = i.width; c.height = i.height; c.getContext('2d').drawImage(i, 0, 0); return new Promise(function (ok) { c.toBlob(ok, 'image/webp', 0.9); }); }).then(function (w) { return !w || w.type !== 'image/webp' || w.size >= b.size ? b : w; }); }
  function imgStrong(project, sns, date, n, m) {
    return imgGet(project, sns, date, n).then(function (b) { return imgLight(b).then(function (w) { return w === b ? { skip: true } : imgPut(project, sns, date, w, m.w, m.h, { n: n, pack: m.at, strong: true, file: m.file }); }); });
  }
  function imgStore(project) { return imgCall({ op: 'store', project: project }); }
  function imgDel(project, sns, date, n) { return imgCall({ op: 'delete', project: project, sns: sns, date: date, n: n || 0 }); }
  // 外から画像を入れる15分だけの合言葉を認める（hash = 合言葉の SHA-256）
  function imgUplink(project, sns, month, hash) { return imgCall({ op: 'uplink', project: project, sns: sns, month: month, hash: hash }); }
  // tent = 仮の採用（あとで選び直す日の印）
  function imgPick(project, sns, date, n, tent) { return imgCall({ op: 'pick', project: project, sns: sns, date: date, n: n || 0, tent: !!tent }); }
  // ns = 選んだ番号の並び（投稿の順。[] はどれも選ばない）
  // bad = バツ（使わない）の番号。渡さなければ、今のバツはそのまま
  function imgPicks(project, sns, date, ns, tent, bad) { return imgCall({ op: 'pick', project: project, sns: sns, date: date, ns: ns, tent: !!tent, bad: bad }); }
  // 画像の名前 → 日と番号。「1-2.png」「1日-2.png」のどちらも読める（合わなければ null）
  function imgName(name) { var m = /^(\d{1,2})日?-([1-9]|1\d|20)\.(png|jpe?g|webp)$/i.exec(String(name || '').trim()); return m && +m[1] >= 1 && +m[1] <= 31 ? { day: +m[1], n: +m[2] } : null; }
  function imgLink(project, sns, date, n) { return imgCall({ op: 'link', project: project, sns: sns, date: date, n: n || 0 }); }
  // 規格（2026-11-23 remitech：画像 1080x1440。X だけ 1920x1080（2026-12-02））
  // REEL・YUYU は自分の規格（2026-12-18 投稿管理の統一で移した。REEL X 1672×941・IG 1080×1350、YUYU 4:5 の 1080×1350）
  var SPEC = { reel: { x: [1672, 941], ig: [1080, 1350], igs: [1080, 1920] }, yuyu: { x: [1080, 1350], ig: [1080, 1350] } };
  function imgSpec(sns, project) { return (SPEC[project] || {})[sns] || (sns === 'x' ? [1920, 1080] : [1080, 1440]); }
  // 動画の一時置き場（2026-12-09。プロジェクトごとに1本・3日で消える）。meta = { w, h, dur }
  function vidPut(project, file, meta) {
    meta = meta || {};
    return token().then(function (t) {
      var q = 'project=' + project + '&slot=video&file=' + encodeURIComponent(file.name || '') + '&w=' + (meta.w || 0) + '&h=' + (meta.h || 0) + '&dur=' + (meta.dur || 0);
      return fetch(API + '/posts-img?' + q, { method: 'POST', headers: Object.assign({ 'Content-Type': file.type || 'video/mp4' }, t ? { Authorization: 'Bearer ' + t } : {}), body: file })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { j.status = r.status; return j; }); });
    });
  }
  function vidInfo(project) { return imgCall({ op: 'vinfo', project: project }); }
  function vidLink(project) { return imgCall({ op: 'vlink', project: project }); }
  function vidDel(project) { return imgCall({ op: 'vdel', project: project }); }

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
      if (o.reply && !x.reply) x.reply = o.reply;
      if (o.replyDone && !x.replyDone) x.replyDone = o.replyDone;
      if (Array.isArray(o.slots) && Array.isArray(x.slots)) x.slots.forEach(function (s, idx) {
        var os = o.slots[idx]; if (!os) return;
        if (os.reply && !s.reply) s.reply = os.reply;
        if (os.replyDone && !s.replyDone) s.replyDone = os.replyDone;
      });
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
    blankMonth: blankMonth, BOARD: BOARD, onImport: onImport,
    imgList: imgList, imgGet: imgGet, imgPut: imgPut, imgDel: imgDel, imgLink: imgLink, imgPick: imgPick, imgPicks: imgPicks, imgUplink: imgUplink, imgPack: imgPack, imgPng: imgPng, imgRepack: imgRepack, imgStore: imgStore, imgStrong: imgStrong, imgLight: imgLight, imgName: imgName, imgSpec: imgSpec,
    vidPut: vidPut, vidInfo: vidInfo, vidLink: vidLink, vidDel: vidDel
  };
})();
