/* HIYOKO 管理のはじめのページ「きょうの仕事」（2026-12-01）。
   開いた人がまず「いま何をするか」だけ分かるように、役割ごとに今日の仕事をカードで出す。
   数字はサーバー（hibiki-sync）から読み、見た目は共通の型（kit.js）で作る。ページを手で組まない。
   見られる物：関係者＝投稿チェック・IGの今週、管理者＝＋未対応コメント・メンバー。 */
(function () {
  'use strict';
  var API = 'https://hibiki-sync.jaykim-can.workers.dev/hiyoko/';
  var gate = document.getElementById('gate'), box = document.getElementById('hm'), done = '';
  var DAY = 86400000, URGENT = { complaint: 1, buy: 1, price: 1, question: 1, appq: 1, who: 1 };  // cm.js の PRI=1 と同じ
  var REELS_WEEK = 7, GOAL = 30000;  // 目標：IGリール週7本（ヘジョン）、2029/1/1 に X+IG 3万人
  function msg(t) { gate.hidden = false; box.hidden = true; gate.innerHTML = '<p class="gate-msg">' + t + '</p>'; }
  function n(v) { return Number(v || 0).toLocaleString('ja-JP'); }
  function ago(ms) { var h = Math.floor(ms / 3600000); return h >= 24 ? Math.floor(h / 24) + '日' : h >= 1 ? h + '時間' : '1時間以内'; }
  function call(tk, action) {
    return fetch(API + action, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: '{}' })
      .then(function (r) { return r.json(); }).catch(function () { return { error: 'net' }; });
  }

  function build(me, ig, cm, ls) {
    var admin = me.rank >= 3, now = Date.now(), blocks = [];
    // ① 返信（ジソン）— 一番時間に追われる仕事なので一番上
    var post = [];
    if (cm && !cm.error) {
      var open = (cm.items || []).filter(function (i) { return i.status === 'open' && i.kind !== 'bot'; });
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

    // ③ 管理者だけ：チームの準備と目標
    if (admin) {
      var adm = [];
      if (ls && !ls.error) {
        var mem = (ls.members || []).length;
        adm.push(mem ? { icon: '👥', title: '関係者 ' + mem + '人', href: '../../internal/admin/', text: '追加・権限の変更' } :
          { icon: '👥', title: 'まだ関係者が0人', tone: 'warn', href: '../../internal/admin/', text: 'スハ・ヘジョンのメールを入れると、2人もこの画面を使えます' });
      }
      adm.push({ icon: '🎯', title: '目標と計画', href: '../', text: '3万人までの道すじ・今期の目標' });
      blocks.push({ type: 'cards', heading: '🧭 管理', items: adm });
      var f = ig && ig.account && ig.account.followers;
      if (f) blocks.push({ type: 'goal', heading: '🐣 3万人まで', value: f + 348, target: GOAL, unit: '人', sub: 'IG ' + n(f) + '（自動）＋ X 348（11/30 手入力）。2029年1月1日まで' });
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
        return Promise.all([call(tk, 'ig_data'), rank >= 3 ? call(tk, 'cm_list') : null, rank >= 3 ? call(tk, 'list') : null]).then(function (r) {
          window.HyKit.render(box, build(me, r[0], r[1], r[2]));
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
