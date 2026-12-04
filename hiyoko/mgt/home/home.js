/* HIYOKO 管理のはじめのページ「きょうの仕事」（2026-12-01）。
   開いた人がまず「いま何をするか」だけ分かるように、役割ごとに今日の仕事をカードで出す。
   数字はサーバー（hibiki-sync）から読み、見た目は共通の型（kit.js）で作る。ページを手で組まない。
   見られる物：関係者＝投稿チェック・IGの今週、管理者＝＋未対応コメント・メンバー。 */
(function () {
  'use strict';
  var CM_FROM = Date.parse('2026-12-05T00:00:00+09:00'); // 12/4 までのコメントは管理の対象外（コメント管理ページと同じ）
  var API = 'https://hibiki-sync.jaykim-can.workers.dev/hiyoko/';
  var gate = document.getElementById('gate'), box = document.getElementById('hm'), done = '';
  var DAY = 86400000, URGENT = { complaint: 1, buy: 1, price: 1, question: 1, appq: 1, who: 1 };  // cm.js の PRI=1 と同じ
  var REELS_WEEK = 7, GOAL = 30000;  // 目標：IGリール週7本（ヘジョン）、2029/1/1 に X+IG 3万人
  var NS = 80;  // 北極星：X+IG の週の新規フォロー（今期の目標 80人/週。mgt.json の OKR と同じ）
  var SEND = /send (this|it|to)|share (this|it|with)|tag (a|your)/i;  // 「送ってね」系のキャプション（12/1〜のテスト）
  function msg(t) { gate.hidden = false; box.hidden = true; gate.innerHTML = '<p class="gate-msg">' + t + '</p>'; }
  function n(v) { return Number(v || 0).toLocaleString('ja-JP'); }
  function ago(ms) { var h = Math.floor(ms / 3600000); return h >= 24 ? Math.floor(h / 24) + '日' : h >= 1 ? h + '時間' : '1時間以内'; }
  function call(tk, action) {
    return fetch(API + action, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: '{}' })
      .then(function (r) { return r.json(); }).catch(function () { return { error: 'net' }; });
  }

  function md(t) { var d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate(); }
  // 📊 先週の成績表（2026-12-04）：北極星（週の新規フォロー）と、次に作るもの。数字→次の一手 を1か所で
  // X：管理ページで入れたCSV（x_data）があれば、その最後の7日。なければ SNS分析の週データ（analysis/week.json）
  function xWeek(xd, xw) {
    var ks = xd && !xd.error ? Object.keys(xd.days || {}).sort() : [];
    if (ks.length) {
      var last = ks[ks.length - 1], from = new Date(Date.parse(last) - 6 * DAY).toISOString().slice(0, 10), f = 0, u = 0, top = null;
      ks.filter(function (k) { return k >= from; }).forEach(function (k) { f += xd.days[k].follows || 0; u += xd.days[k].unfollows || 0; });
      (xd.posts || []).forEach(function (p) { if (p.at >= from && p.at <= last && (!top || p.imp > top.imp)) top = p; });
      return { week: from, end: last, days: ks.filter(function (k) { return k >= from; }).length, follows: f, unfollows: u,
        top: top ? [{ t: top.text, u: top.url, imp: top.imp, likes: top.likes, date: top.at }] : [] };
    }
    return xw && xw.x && xw.x[xw.x.length - 1];
  }
  // X のフォロワー数：入れた数（なければ 11/30 の 348）＋ そのあとの日ごとの増減
  function xFollowers(xd) {
    var base = xd && xd.account ? xd.account : { followers: 348, date: '2026-11-30' }, add = 0, ks = Object.keys((xd && xd.days) || {}).sort();
    ks.forEach(function (k) { if (k > base.date) add += (xd.days[k].follows || 0) - (xd.days[k].unfollows || 0); });
    return { n: base.followers + add, note: 'X ' + n(base.followers + add) + '（' + md(base.date) + ' ' + n(base.followers) + '人' + (add ? '＋CSVの増減' : '') + '）', last: ks[ks.length - 1] };
  }
  function score(ig, xw, now, xd) {
    var out = [], st = [], tot = 0, next = [];
    var xl = xWeek(xd, xw);
    if (xl) {
      var xn = (xl.follows || 0) - (xl.unfollows || 0); tot += xn;
      st.push({ label: 'X（' + md(xl.week) + '〜' + (xl.end ? md(xl.end) : '') + (xl.days < 7 ? '・' + xl.days + '日分' : '') + '）', value: xn, unit: '人' });
      var xt = (xl.top || [])[0];
      if (xt && /^https:\/\/x\.com\//.test(xt.u || '')) next.push({ icon: '🐦', title: 'Xの当たりの続き（スハ）', href: xt.u,
        text: md(xt.date) + '「' + String(xt.t).slice(0, 28) + '…」表示 ' + n(xt.imp) + '・いいね ' + n(xt.likes) + '。同じ話題・同じ形で続きを' });
      var xe = xl.end || new Date(Date.parse(xl.week) + 6 * DAY).toISOString().slice(0, 10);
      if (now - Date.parse(xe) > 8 * DAY) next.push({ icon: '📥', title: 'Xの数字が古い', tone: 'warn', href: '../../internal/admin/#x-h', text: md(xe) + 'までです。X Analytics の書き出しCSVを入れてください（管理者）' });
    }
    if (ig && !ig.error) {
      var ks = Object.keys(ig.days || {}).sort().slice(-7), ign = 0, got = 0;
      ks.forEach(function (k) { var d = ig.days[k]; if (d && typeof d.follows === 'number') { ign += d.follows; got++; } });
      if (got) { tot += ign; st.push({ label: 'Instagram（直近' + got + '日）', value: ign, unit: '人' }); }
      // 「送ってね」テスト：直近21日・リーチ100以上の投稿で、シェア率をくらべる
      var ps = (ig.posts || []).filter(function (p) { return now - Date.parse(p.at) <= 21 * DAY && p.reach >= 100; });
      var a = ps.filter(function (p) { return SEND.test(p.text || ''); }), b = ps.filter(function (p) { return !SEND.test(p.text || ''); });
      var rate = function (l) { var r = 0, s = 0; l.forEach(function (p) { r += p.reach; s += p.shares || 0; }); return r ? s / r * 100 : 0; };
      if (a.length >= 2 && b.length >= 2) {
        var ra = rate(a), rb = rate(b), win = ra > rb * 1.2;
        next.push({ icon: '🧪', title: '「送ってね」テスト：' + (win ? '効いています' : ra < rb * 0.8 ? '逆効果かも' : 'まだ差がない'), tone: win ? 'good' : '',
          text: 'シェア率 あり ' + ra.toFixed(1) + '%（' + a.length + '本）／なし ' + rb.toFixed(1) + '%（' + b.length + '本）。' + (win ? 'キャプションに続けて入れる' : '入れる・入れないを半々で続ける') });
      } else next.push({ icon: '🧪', title: '「送ってね」テスト：まだ数が足りない', text: '「send this to …」ありの投稿 ' + a.length + '本（2本以上でくらべます）' });
    }
    if (!st.length) return out;
    st.push({ label: '合計（目標 ' + NS + '人/週）', value: tot, unit: '人', note: tot >= NS ? '▲ 目標に届いた' : 'あと ' + (NS - tot) + '人' });
    out.push({ type: 'stats', heading: '📊 先週の成績表（新規フォロー）', items: st });
    if (next.length) out.push({ type: 'cards', heading: '➡️ 次の一手', items: next });
    return out;
  }

  function build(me, ig, cm, ls, xw, xd) {
    var admin = me.rank >= 3, now = Date.now(), blocks = [];
    // ① 返信（ジソン）— 一番時間に追われる仕事なので一番上
    var post = [];
    if (cm && !cm.error) {
      var open = (cm.items || []).filter(function (i) { return i.status === 'open' && i.kind !== 'bot' && (i.test || Date.parse(i.at) >= CM_FROM); });
      var red = open.filter(function (i) { return URGENT[i.kind]; }).length;
      var old = open.reduce(function (m, i) { var t = Date.parse(i.at); return t && t < m ? t : m; }, now);
      post.push(open.length ? { icon: '💬', title: '未対応コメント ' + open.length + '件', tone: red ? 'warn' : '', href: '../comments/',
        text: (red ? '🔴 急ぎ ' + red + '件。' : '') + 'いちばん古いのは ' + ago(now - old) + '前' } :
        { icon: '💬', title: 'コメントはぜんぶ返信ずみ', tone: 'good', href: '../comments/', text: '10分ごとに自動で集めています' });
    }
    post.push({ icon: '✅', title: '出す前チェック', href: '../../internal/play/', text: '投稿ボタンの前に。80点以上で出す' });
    post.push({ icon: '⏱', title: '出したあと60分', href: '../../internal/play/', text: 'ついた返信・コメントに全部返す' });
    blocks.push({ type: 'cards', heading: '📤 投稿・返信（ジソン）', items: post });

    // ② 制作（スハ・ヘジョン）— 今週の本数と、当たった投稿（続きを作る材料）
    var make = [], prog = null;
    if (ig && !ig.error && ig.posts) {
      var wk = ig.posts.filter(function (p) { return now - Date.parse(p.at) <= 7 * DAY; });
      var reels = wk.filter(function (p) { return p.type === 'REELS'; }).length;
      var reach = wk.reduce(function (s, p) { return s + (p.reach || 0); }, 0), sh = wk.reduce(function (s, p) { return s + (p.shares || 0); }, 0);
      var hit = ig.posts.filter(function (p) { return now - Date.parse(p.at) <= 14 * DAY && p.reach >= 100; })
        .sort(function (a, b) { return (b.shares || 0) / b.reach - (a.shares || 0) / a.reach; })[0];
      prog = { type: 'progress', heading: '📈 今週のInstagram（直近7日）', items: [{ label: 'リール', value: reels, max: REELS_WEEK, unit: '本' }] };
      blocks.push(null);  // 制作カードの後ろに入れる場所
      make.push({ icon: '🎬', title: 'リール ' + reels + ' / ' + REELS_WEEK + '本', tone: reels >= REELS_WEEK ? 'good' : '', text: reels >= REELS_WEEK ? '今週の目標に届きました' : 'あと ' + (REELS_WEEK - reels) + '本（10秒以内・文字なし）' });
      if (hit && /^https:\/\/www\.instagram\.com\//.test(hit.url || '')) make.push({ icon: '🔥', title: '当たりの続きを作る', href: hit.url,
        text: new Date(hit.at).toLocaleDateString('ja-JP', { month: 'numeric', day: 'numeric' }) + 'の' + (hit.type === 'REELS' ? 'リール' : '投稿') + '：シェア率 ' + ((hit.shares || 0) / hit.reach * 100).toFixed(1) + '%。1週間以内に同じ型で続きを' });
      prog.items.push({ label: 'シェア率（目安3%）', value: reach ? +(sh / reach * 100).toFixed(1) : 0, max: 3, unit: '%' });
    }
    make.push({ icon: '✅', title: '作ったらチェック', href: '../../internal/play/', text: '出す前に80点以上か見る' });
    var mi = blocks.indexOf(null), mk = { type: 'cards', heading: '🎨 制作（スハ・ヘジョン）', items: make };
    if (mi >= 0) blocks.splice(mi, 1, mk, prog); else blocks.push(mk);

    // 成績表：月曜（数字の見直し日）は一番上、ほかの日は制作のあと
    var sc = score(ig, xw, now, xd);
    if (new Date(now).getDay() === 1) blocks = sc.concat(blocks); else blocks = blocks.concat(sc);

    // ③ 管理者だけ：チームの準備と目標
    if (admin) {
      var adm = [];
      if (ls && !ls.error) {
        var mem = (ls.members || []).length;
        adm.push(mem ? { icon: '👥', title: '関係者 ' + mem + '人', href: '../members/', text: '追加・権限の変更' } :
          { icon: '👥', title: 'まだ関係者が0人', tone: 'warn', href: '../members/', text: 'スハ・ヘジョンのメールを入れると、2人もこの画面を使えます' });
      }
      adm.push({ icon: '🎯', title: '目標と計画', href: '../', text: '3万人までの道すじ・今期の目標' });
      adm.push({ icon: '📈', title: 'KPI', href: '../kpi/', text: '目標に対していまどこか・効いている要因' });
      blocks.push({ type: 'cards', heading: '🧭 管理', items: adm });
      var f = ig && ig.account && ig.account.followers;
      var xf = xFollowers(xd);
      if (f) blocks.push({ type: 'goal', heading: '🐣 3万人まで', value: f + xf.n, target: GOAL, unit: '人', sub: 'IG ' + n(f) + '（自動）＋ ' + xf.note + '。2029年1月1日まで' });
    }
    return { noTitle: true, blocks: blocks };
  }

  function on(u) {
    if (!u) { done = ''; msg('関係者だけが使える画面です。右上からログインしてください。'); return; }
    if (done === u.email || !window.triToken) return;
    done = u.email;
    window.triToken().then(function (tk) {
      return call(tk, 'me').then(function (me) {
        var rank = typeof me.rank === 'number' ? me.rank : me.owner ? 4 : me.member ? 2 : 0;
        me.rank = rank;
        if (rank < 2) { msg(u.email + ' はまだ関係者に入っていません。管理者に追加してもらってください。'); return; }
        return Promise.all([call(tk, 'ig_data'), rank >= 3 ? call(tk, 'cm_list') : null, rank >= 3 ? call(tk, 'list') : null,
          fetch('../../analysis/week.json', { cache: 'no-cache' }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
          call(tk, 'x_data')]).then(function (r) {
          window.HyKit.render(box, build(me, r[0], r[1], r[2], r[3], r[4]));
          gate.hidden = true; box.hidden = false;
        });
      });
    }).catch(function () { done = ''; msg('サーバーにつながりませんでした。少し待ってから開き直してください。'); });
  }
  var d = new Date(), W = '日月火水木金土';
  document.getElementById('hm-date').textContent = (d.getMonth() + 1) + '月' + d.getDate() + '日（' + W[d.getDay()] + '）' + (d.getDay() === 1 ? '・月曜は数字の見直し日' : '');
  document.addEventListener('tri-user', function (e) { on(e.detail); });
  import('/triathlon/login/auth.js?v=0.28').then(function () { if (window.TRI_USER !== undefined) on(window.TRI_USER); })
    .catch(function () { msg('ログインの仕組みを読み込めませんでした。'); });
})();
