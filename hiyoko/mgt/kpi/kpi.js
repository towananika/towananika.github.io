/* HIYOKO 管理「KPI」（2026-12-04）。目標（3万人・週80人）に対して いまどこか と、KPIツリーの各数字、
   それを動かしている要因の分析を、サーバー（hibiki-sync）の数字から開くたびに計算して出す。
   見た目は共通の型（kit.js）。文は表示言語（日本語・English・한국어）に合わせてここで作る（i18n.js は数字入りの文を訳せないため）。
   決まり：とびぬけた投稿・週は平均から外して「特別事項」に。差は「件数5以上・1.3倍以上」のときだけ結論にする。相関は「推定」と書く。 */
(function () {
  'use strict';
  var API = 'https://hibiki-sync.jaykim-can.workers.dev/hiyoko/';
  var DAY = 86400000, GOAL = 30000, GOAL_AT = Date.parse('2029-01-01T00:00:00+09:00');
  // 今期の目標（mgt.json の OKR・きょうの仕事と同じ）
  var TG = { ns: 80, xPosts: 14, xImp: 6000, xRate: 10, igReels: 7, igShare: 3, reply: 100, total: 4500, totalAt: '2027-02-28' };
  var SEND = /send (this|it|to)|share (this|it|with)|tag (a|your)/i;
  var MIN_N = 5, LIFT = 1.3;
  var gate = document.getElementById('gate'), box = document.getElementById('kp'), guide = !!document.getElementById('kp-guide');
  var lang = 'ja', data = null;

  // ---- ことば（ja / en / ko）。{0} {1} に数字が入る
  var W = {
    gate_login: ['管理者だけが使える画面です。右上からログインしてください。', 'Admins only. Please log in (top right).', '관리자 전용 화면입니다. 오른쪽 위에서 로그인해 주세요.'],
    gate_rank: ['{0} は管理者ではありません。', '{0} is not an admin.', '{0} 은(는) 관리자가 아닙니다.'],
    gate_net: ['サーバーにつながりませんでした。少し待ってから開き直してください。', 'Could not reach the server. Please reopen in a moment.', '서버에 연결하지 못했습니다. 잠시 후 다시 열어 주세요.'],
    tab_now: ['📊 いま', '📊 Now', '📊 지금'], tab_tree: ['🌳 KPIツリー', '🌳 KPI tree', '🌳 KPI 트리'], tab_an: ['🔍 詳細分析', '🔍 Deep dive', '🔍 상세 분석'],
    goal_h: ['🐣 3万人まで', '🐣 To 30,000', '🐣 3만 명까지'],
    goal_sub: ['IG {0}＋X {1}。2029年1月1日まで あと{2}週', 'IG {0} + X {1}. {2} weeks left until Jan 1, 2029', 'IG {0} + X {1}. 2029년 1월 1일까지 {2}주'],
    pace_h: ['ペース', 'Pace', '페이스'],
    need: ['必要なペース', 'Needed pace', '필요한 페이스'], now8: ['いまのペース（8週平均）', 'Current pace (8-week avg)', '현재 페이스(8주 평균)'],
    reach_at: ['このままだと3万人', '30,000 at this pace', '이 페이스로 3만 명'],
    per_wk: ['人/週', '/wk', '명/주'], ppl: ['人', '', '명'], posts_u: ['本', '', '개'],
    never: ['届かない', 'not reached', '도달 못 함'], ym: ['{0}年{1}月', '{1}/{0}', '{0}년 {1}월'],
    week_h: ['今週の成績（{0}〜{1}）', 'This week ({0}–{1})', '이번 주 성적({0}~{1})'],
    ns: ['フォロー純増（X＋IG）', 'Net new followers (X+IG)', '팔로워 순증(X+IG)'], x_net: ['X 純増', 'X net', 'X 순증'], ig_net: ['IG 純増', 'IG net', 'IG 순증'],
    vs: ['先週 {0}', 'Prev {0}', '지난주 {0}'], goal_n: ['目標 {0}', 'Goal {0}', '목표 {0}'],
    okr_h: ['今期の目標（〜2027年2月）', 'This term (to Feb 2027)', '이번 분기 목표(~2027년 2월)'],
    okr_total: ['合計フォロワー', 'Total followers', '전체 팔로워'], okr_reels: ['リール（この7日）', 'Reels (7 days)', '릴스(7일)'],
    okr_ximp: ['X 表示（この7日）', 'X impressions (7 days)', 'X 노출(7일)'], okr_xpost: ['X 投稿（この7日）', 'X posts (7 days)', 'X 게시물(7일)'],
    trend_h: ['フォロー純増の推移（7日ごと）', 'Net followers per 7 days', '팔로워 순증 추이(7일 단위)'],
    sp_h: ['⚠️ 特別事項（平均から外した）', '⚠️ Special cases (left out of averages)', '⚠️ 특별 사항(평균에서 제외)'],
    sp_week: ['{0}〜の7日：純増 {1}人（ふつうの週の{2}倍）', '7 days from {0}: net {1} ({2}× a normal week)', '{0}~ 7일: 순증 {1}명(보통 주의 {2}배)'],
    sp_post: ['{0} {1}「{2}…」{3} {4}（同じ形式のふつうの{5}倍）', '{0} {1} "{2}…" {3} {4} ({5}× a normal post of its kind)', '{0} {1} "{2}…" {3} {4}(같은 형식 보통의 {5}배)'],
    stale: ['Xの数字が古い（{0}まで）', 'X numbers are old (to {0})', 'X 숫자가 오래됨({0}까지)'], stale_t: ['X 取り込み（CSV）へ', 'Go to X import (CSV)', 'X 가져오기(CSV)로'],
    // ツリー
    tr_ns: ['⭐ フォロー純増', '⭐ Net new followers', '⭐ 팔로워 순증'],
    tr_x: ['🐦 X', '🐦 X', '🐦 X'], tr_ig: ['📸 Instagram', '📸 Instagram', '📸 Instagram'], tr_cm: ['💬 コミュニティ', '💬 Community', '💬 커뮤니티'],
    m_xposts: ['投稿数', 'Posts', '게시물 수'], m_ximp: ['表示', 'Impressions', '노출'], m_xrate: ['1000表示あたりフォロー', 'Follows per 1K impressions', '1000노출당 팔로우'],
    m_xlike: ['いいね率', 'Like rate', '좋아요율'], m_xpv: ['プロフィール訪問', 'Profile visits', '프로필 방문'],
    m_igposts: ['投稿数', 'Posts', '게시물 수'], m_igreels: ['リール', 'Reels', '릴스'], m_igreach: ['リーチ', 'Reach', '도달'],
    m_igshare: ['シェア率', 'Share rate', '공유율'], m_igsave: ['保存率', 'Save rate', '저장률'], m_reply: ['返信率', 'Reply rate', '답글률'],
    th_m: ['指標', 'Metric', '지표'], th_now: ['この7日', 'Last 7 days', '최근 7일'], th_prev: ['前の7日', 'Previous 7', '이전 7일'], th_d: ['差', 'Change', '변화'],
    th_goal: ['目標', 'Goal', '목표'], th_st: ['', '', ''],
    tbl_h: ['数字の一覧', 'All numbers', '숫자 목록'],
    // 分析
    an_x: ['🐦 X：どんな投稿が見られるか（直近90日・{0}本）', '🐦 X: what gets seen (last 90 days, {0} posts)', '🐦 X: 어떤 글이 보이나(최근 90일·{0}개)'],
    an_ig: ['📸 Instagram：どんな投稿が届くか（直近90日・{0}本）', '📸 Instagram: what reaches people (last 90 days, {0} posts)', '📸 Instagram: 어떤 글이 닿나(최근 90일·{0}개)'],
    an_cor: ['🔗 Xのフォローと一緒に動く数字（日ごと・{0}日）', '🔗 What moves with X follows (daily, {0} days)', '🔗 X 팔로우와 함께 움직이는 숫자(일별·{0}일)'],
    an_find: ['✅ わかったこと', '✅ Findings', '✅ 알게 된 것'], an_next: ['➡️ 次の一手', '➡️ Next moves', '➡️ 다음 수'],
    an_none: ['まだはっきりした差はありません', 'No clear difference yet', '아직 뚜렷한 차이가 없습니다'],
    an_none_t: ['件数5以上・1.3倍以上の差だけを結論にしています', 'Only differences with 5+ posts and 1.3×+ count', '5개 이상·1.3배 이상 차이만 결론으로 봅니다'],
    g_tag: ['ハッシュタグ', 'Hashtags', '해시태그'], g_len: ['文の長さ', 'Length', '글 길이'], g_link: ['リンク', 'Link', '링크'],
    g_wd: ['曜日', 'Weekday', '요일'], g_load: ['その日の本数', 'Posts that day', '그날 게시 수'],
    g_type: ['形式', 'Format', '형식'], g_hour: ['時間帯（韓国時間）', 'Time (KST)', '시간대(한국 시간)'], g_send: ['「送ってね」の一言', '"Send this" line', '"보내 줘" 한마디'],
    v_tag0: ['なし', 'none', '없음'], v_tag12: ['1〜2個', '1–2', '1~2개'], v_tag3: ['3個以上', '3+', '3개 이상'],
    v_s: ['〜80字', '≤80 chars', '~80자'], v_m: ['81〜200字', '81–200', '81~200자'], v_l: ['201字〜', '201+', '201자~'],
    v_yes: ['あり', 'yes', '있음'], v_no: ['なし', 'no', '없음'], v_12: ['1〜2本', '1–2', '1~2개'], v_3: ['3本以上', '3+', '3개 이상'],
    v_reel: ['リール', 'Reel', '릴스'], v_img: ['画像', 'Image', '이미지'], v_car: ['カルーセル', 'Carousel', '캐러셀'], v_vid: ['動画', 'Video', '동영상'],
    v_h0: ['0〜6時', '0–6', '0~6시'], v_h1: ['6〜12時', '6–12', '6~12시'], v_h2: ['12〜18時', '12–18', '12~18시'], v_h3: ['18〜24時', '18–24', '18~24시'],
    wd: ['日月火水木金土', 'SunMonTueWedThuFriSat', '일월화수목금토'],
    c_grp: ['', '', ''], c_n: ['本', 'Posts', '개'], c_imp: ['平均表示', 'Avg imp.', '평균 노출'], c_like: ['いいね率', 'Like rate', '좋아요율'],
    c_reach: ['平均リーチ', 'Avg reach', '평균 도달'], c_share: ['シェア率', 'Share rate', '공유율'], c_save: ['保存率', 'Save rate', '저장률'], c_x: ['ふつうとくらべて', 'vs. normal', '보통 대비'],
    c_m: ['数字', 'Metric', '숫자'], c_r: ['相関', 'Correlation', '상관'], c_read: ['読み方', 'Reading', '해석'],
    r_strong: ['強い', 'strong', '강함'], r_mid: ['ややある', 'some', '약간'], r_weak: ['ほぼない', 'little', '거의 없음'],
    cor_imp: ['表示', 'Impressions', '노출'], cor_like: ['いいね', 'Likes', '좋아요'], cor_pv: ['プロフィール訪問', 'Profile visits', '프로필 방문'], cor_posts: ['投稿数', 'Posts', '게시물 수'],
    few: ['（少ない）', ' (few)', '(적음)'],
    f_good: ['{0}「{1}」は {2}が ふつうの{3}倍', '{0} "{1}": {2} is {3}× normal', '{0} "{1}": {2}이(가) 보통의 {3}배'],
    f_bad: ['{0}「{1}」は {2}が ふつうの{3}倍しかない', '{0} "{1}": {2} only {3}× normal', '{0} "{1}": {2}이(가) 보통의 {3}배뿐'],
    f_cor: ['Xのフォローは「{0}」と一緒に動く（相関 {1}）', 'X follows move with "{0}" (r = {1})', 'X 팔로우는 "{0}"와(과) 함께 움직임(상관 {1})'],
    n_more: ['「{1}」を増やす（{0}）', 'Do more "{1}" ({0})', '"{1}" 늘리기({0})'], n_less: ['「{1}」を減らす（{0}）', 'Do less "{1}" ({0})', '"{1}" 줄이기({0})'],
    n_cor: ['「{0}」を増やす手を優先', 'Prioritize raising "{0}"', '"{0}"을(를) 늘리는 일을 우선'],
    n_basis: ['{0}本 平均 {1}／ふつう {2}', '{0} posts, avg {1} vs {2}', '{0}개 평균 {1} / 보통 {2}'],
    n_cor_t: ['{0}日分の日ごとの数字から（推定）', 'From {0} days of daily numbers (estimate)', '{0}일 치 일별 숫자 기준(추정)'],
    sep: ['・', ' · ', ' · '], c_rel: ['同じ形式とくらべたリーチ', 'Reach vs. same format', '같은 형식 대비 도달'],
    est: ['推定', 'Estimate', '추정'],
    nodata: ['データなし', 'No data', '데이터 없음'],
    guide_link: ['📖 説明書', '📖 Guide', '📖 설명서']
  };
  function T(k) { var a = W[k], i = lang === 'en' ? 1 : lang === 'ko' ? 2 : 0, s = a ? (a[i] != null ? a[i] : a[0]) : k, args = arguments; return s.replace(/\{(\d)\}/g, function (_, i) { return args[+i + 1]; }); }
  function n(v, d) { return v == null || !isFinite(v) ? '—' : Number(v).toLocaleString(lang === 'ko' ? 'ko-KR' : lang === 'en' ? 'en-US' : 'ja-JP', { maximumFractionDigits: d || 0 }); }
  function md(t) { var d = new Date(t); return (d.getUTCMonth() + 1) + '/' + d.getUTCDate(); }
  function ymd(t) { return new Date(t).toISOString().slice(0, 10); }
  function kst(at) { return new Date(Date.parse(at) + 9 * 3600000); }  // IG の時刻は韓国時間で見る
  function sum(a, f) { return a.reduce(function (s, x) { var v = f(x); return s + (v > 0 ? v : 0); }, 0); }
  function median(a) { if (!a.length) return 0; var s = a.slice().sort(function (x, y) { return x - y; }), m = s.length >> 1; return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2; }
  function diff(a, b, pct) { if (a == null || b == null) return '—'; var d = a - b; if (pct && b) return (d >= 0 ? '▲' : '▼') + n(Math.abs(d / b * 100)) + '%'; return (d > 0 ? '▲' : d < 0 ? '▼' : '±') + n(Math.abs(d), 1); }
  // とびぬけた値（バズ）：同じ形式の中央値の10倍をこえるもの（同じ形式が10件以上あるときだけ判定）
  var OUT = 10;
  function splitOut(list, f, kind) {
    var g = {}, ok = [], out = [];
    kind = kind || function () { return 1; };
    list.forEach(function (x) { (g[kind(x)] = g[kind(x)] || []).push(x); });
    Object.keys(g).forEach(function (k) {
      var l = g[k], m = median(l.map(f)), lim = l.length >= 10 ? Math.max(m * OUT, 1) : Infinity;
      l.forEach(function (x) { if (f(x) > lim) { x._r = f(x) / (m || 1); out.push(x); } else ok.push(x); });
    });
    return { ok: ok, out: out };
  }
  function cut24(s) { return Array.from(String(s || '').replace(/\s+/g, ' ')).slice(0, 24).join(''); }
  function arrow(a, b) { return a > b ? '▲ ' : a < b ? '▼ ' : ''; }
  function pearson(xs, ys) {
    var k = xs.length; if (k < 3) return null;
    var mx = sum(xs, Number) / k, my = sum(ys, Number) / k, a = 0, b = 0, c = 0;
    for (var i = 0; i < k; i++) { a += (xs[i] - mx) * (ys[i] - my); b += (xs[i] - mx) * (xs[i] - mx); c += (ys[i] - my) * (ys[i] - my); }
    return b && c ? a / Math.sqrt(b * c) : null;
  }

  // ---- 7日ごとの数字
  function xWin(xd, from, to) {  // from..to（YYYY-MM-DD を含む）
    var ks = Object.keys(xd.days || {}).filter(function (k) { return k >= from && k <= to; });
    if (!ks.length) return null;
    var g = function (f) { return sum(ks, function (k) { return xd.days[k][f]; }); };
    var ps = (xd.posts || []).filter(function (p) { return p.at >= from && p.at <= to; });
    return { days: ks.length, imp: g('imp'), likes: g('likes'), follows: g('follows'), unfollows: g('unfollows'), pv: g('pv'), net: g('follows') - g('unfollows'), posts: ps.length };
  }
  function igFollowers(ig, day) {  // その日（以前で一番近い日）のフォロワー数
    var ks = Object.keys(ig.days || {}).filter(function (k) { return k <= day && ig.days[k] && typeof ig.days[k].followers === 'number'; }).sort();
    return ks.length ? { n: ig.days[ks[ks.length - 1]].followers, d: ks[ks.length - 1] } : null;
  }
  function igWin(ig, from, to) {
    var a = igFollowers(ig, to), b = igFollowers(ig, ymd(Date.parse(from) - DAY));
    var ps = (ig.posts || []).filter(function (p) { var d = ymd(kst(p.at)); return d >= from && d <= to; });
    var reach = sum(ps, function (p) { return p.reach; });
    return { net: a && b && a.d > b.d && b.d >= ymd(Date.parse(from) - 2 * DAY) ? a.n - b.n : null, posts: ps.length,
      reels: ps.filter(function (p) { return p.type === 'REELS'; }).length, reach: reach,
      share: reach ? sum(ps, function (p) { return p.shares; }) / reach * 100 : null, save: reach ? sum(ps, function (p) { return p.saved; }) / reach * 100 : null };
  }
  function replyRate(cm, from, to) {
    if (!cm || cm.error) return null;
    var it = (cm.items || []).filter(function (i) { var d = String(i.at || '').slice(0, 10); return i.kind !== 'bot' && i.status !== 'hidden' && !i.test && d >= from && d <= to; });
    return it.length ? it.filter(function (i) { return i.status === 'done'; }).length / it.length * 100 : null;
  }

  // ---- 投稿のグループ比較（とびぬけた投稿は先に外す）
  function compare(title, list, keyF, order, metric) {
    var base = sum(list, metric.f) / (list.length || 1), g = {};
    list.forEach(function (p) { var k = keyF(p); if (k == null) return; (g[k] = g[k] || []).push(p); });
    var rows = [], finds = [];
    order.forEach(function (k) {
      var l = g[k[0]]; if (!l || !l.length) return;
      var avg = metric.rate ? metric.rate(l) : sum(l, metric.f) / l.length, bs = metric.rate ? metric.rate(list) : base, r = bs ? avg / bs : 0;
      var enough = l.length >= MIN_N && list.length - l.length >= MIN_N;
      var row = [k[1] + ' (' + l.length + ')' + (l.length < MIN_N ? T('few') : ''), metric.fmt(avg)];
      row.push(!enough ? '—' : (r >= LIFT ? '🟢 ' : r <= 1 / LIFT ? '🔴 ' : '') + '×' + n(r, 1));
      rows.push(row);
      if (enough && (r >= LIFT || r <= 1 / LIFT))
        finds.push({ good: r >= LIFT, g: title, v: k[1], m: metric.name, r: r, n: l.length, avg: metric.fmt(avg), base: metric.fmt(bs) });
    });
    return { rows: rows, finds: finds };
  }

  function build(xd, ig, cm) {
    var now = Date.now(), today = ymd(now + 9 * 3600000), yest = ymd(Date.parse(today) - DAY);
    var xok = xd && !xd.error, igok = ig && !ig.error;
    var xLast = xok ? Object.keys(xd.days || {}).sort().pop() : null;
    // 7日のくぎり：Xの最新日がこの10日以内ならそこまで（XとIGを同じ7日でくらべる）。古ければきのうまで
    var end = xLast && Date.parse(today) - Date.parse(xLast) <= 10 * DAY ? (xLast < yest ? xLast : yest) : yest;
    function win(k) { var to = ymd(Date.parse(end) - k * 7 * DAY), from = ymd(Date.parse(to) - 6 * DAY); return { from: from, to: to }; }
    var w0 = win(0), w1 = win(1);
    var X0 = xok ? xWin(xd, w0.from, w0.to) : null, X1 = xok ? xWin(xd, w1.from, w1.to) : null;
    var I0 = igok ? igWin(ig, w0.from, w0.to) : null, I1 = igok ? igWin(ig, w1.from, w1.to) : null;
    var ns0 = (X0 ? X0.net : 0) + (I0 && I0.net != null ? I0.net : 0), ns1 = X1 || (I1 && I1.net != null) ? (X1 ? X1.net : 0) + (I1 && I1.net != null ? I1.net : 0) : null;

    // フォロワー数
    var igF = igok && ig.account ? ig.account.followers : 0;
    var xb = xok && xd.account ? xd.account : { followers: 348, date: '2026-11-30' }, xF = xb.followers;
    if (xok) Object.keys(xd.days || {}).forEach(function (k) { if (k > xb.date) xF += (xd.days[k].follows || 0) - (xd.days[k].unfollows || 0); });
    var total = igF + xF;

    // 推移（8つの7日）と特別週
    var weeks = [];
    for (var k = 7; k >= 0; k--) {
      var w = win(k), a = xok ? xWin(xd, w.from, w.to) : null, b = igok ? igWin(ig, w.from, w.to) : null;
      if (!a && !(b && b.net != null)) continue;
      weeks.push({ from: w.from, v: (a ? a.net : 0) + (b && b.net != null ? b.net : 0) });
    }
    var wm = median(weeks.map(function (x) { return Math.abs(x.v); })), spW = weeks.filter(function (x) { return weeks.length >= 4 && wm > 0 && x.v > wm * 3; });
    var normal = weeks.filter(function (x) { return spW.indexOf(x) < 0; }), pace = normal.length ? sum(normal, function (x) { return x.v + 1e9; }) / normal.length - 1e9 : null;
    var wLeft = Math.max(1, Math.ceil((GOAL_AT - now) / (7 * DAY))), need = Math.ceil((GOAL - total) / wLeft);
    var eta = pace > 0 ? new Date(now + (GOAL - total) / pace * 7 * DAY) : null;
    var rg = function (v) { return Math.max(0, v); };

    // ---- タブ1：いま
    var nowB = [];
    if (xLast && Date.parse(today) - Date.parse(xLast) > 8 * DAY) nowB.push({ type: 'cards', items: [{ icon: '📥', title: T('stale', md(xLast)), text: T('stale_t'), tone: 'warn', href: '../../internal/admin/#x-h' }] });
    nowB.push({ type: 'goal', heading: T('goal_h'), value: total, target: GOAL, unit: T('ppl'), sub: T('goal_sub', n(igF), n(xF), n(wLeft)) });
    nowB.push({ type: 'stats', heading: T('pace_h'), items: [
      { label: T('need'), value: need, unit: T('per_wk') },
      { label: T('now8'), value: pace == null ? '—' : Math.round(pace), unit: T('per_wk'), note: pace == null ? '' : pace >= need ? '▲' : '▼ ' + n(need - pace) },
      { label: T('reach_at'), value: eta ? T('ym', eta.getFullYear(), eta.getMonth() + 1) : T('never') }] });
    nowB.push({ type: 'stats', heading: T('week_h', md(w0.from), md(w0.to)), items: [
      { label: T('ns'), value: ns0, unit: T('ppl'), note: (ns1 == null ? '' : arrow(ns0, ns1) + T('vs', n(ns1)) + T('sep')) + T('goal_n', TG.ns) },
      { label: T('x_net'), value: X0 ? X0.net : '—', unit: T('ppl'), note: X1 && X0 ? arrow(X0.net, X1.net) + T('vs', n(X1.net)) : '' },
      { label: T('ig_net'), value: I0 && I0.net != null ? I0.net : '—', unit: T('ppl'), note: I1 && I1.net != null && I0.net != null ? arrow(I0.net, I1.net) + T('vs', n(I1.net)) : '' }] });
    nowB.push({ type: 'progress', heading: T('okr_h'), items: [
      { label: T('ns'), value: rg(ns0), max: TG.ns, unit: T('per_wk') },
      { label: T('okr_total'), value: total, max: TG.total, unit: T('ppl') },
      { label: T('okr_reels'), value: I0 ? I0.reels : 0, max: TG.igReels, unit: T('posts_u') },
      { label: T('okr_ximp'), value: X0 ? X0.imp : 0, max: TG.xImp },
      { label: T('okr_xpost'), value: X0 ? X0.posts : 0, max: TG.xPosts, unit: T('posts_u') }] });
    var top = Math.max(TG.ns, Math.max.apply(null, weeks.map(function (x) { return x.v; }).concat([1])));
    if (weeks.length) nowB.push({ type: 'progress', heading: T('trend_h'), items: weeks.map(function (x) { return { label: md(x.from) + '〜' + (spW.indexOf(x) >= 0 ? ' ⚠️' : ''), value: x.v, max: top, unit: T('ppl') }; }) });

    // ---- タブ2：KPIツリー
    function st(v, g, up) { return v == null || g == null ? '' : (up === false ? v <= g : v >= g) ? '✅' : '⚠️'; }
    var xr0 = X0 && X0.imp ? X0.follows / X0.imp * 1000 : null, xr1 = X1 && X1.imp ? X1.follows / X1.imp * 1000 : null;
    var xl0 = X0 && X0.imp ? X0.likes / X0.imp * 100 : null, xl1 = X1 && X1.imp ? X1.likes / X1.imp * 100 : null;
    var rr0 = replyRate(cm, w0.from, w0.to), rr1 = replyRate(cm, w1.from, w1.to);
    var M = [  // [グループ, 名前, この7日, 前の7日, 目標, 表示の小数, 差を%で]
      ['ns', 'tr_ns', ns0, ns1, TG.ns, 0],
      ['x', 'm_xposts', X0 && X0.posts, X1 && X1.posts, TG.xPosts, 0], ['x', 'm_ximp', X0 && X0.imp, X1 && X1.imp, TG.xImp, 0, 1],
      ['x', 'm_xrate', xr0, xr1, TG.xRate, 1], ['x', 'm_xlike', xl0, xl1, null, 1, 0, '%'], ['x', 'm_xpv', X0 && X0.pv, X1 && X1.pv, null, 0, 1],
      ['ig', 'm_igposts', I0 && I0.posts, I1 && I1.posts, null, 0], ['ig', 'm_igreels', I0 && I0.reels, I1 && I1.reels, TG.igReels, 0],
      ['ig', 'm_igreach', I0 && I0.reach, I1 && I1.reach, null, 0, 1], ['ig', 'm_igshare', I0 && I0.share, I1 && I1.share, TG.igShare, 1, 0, '%'],
      ['ig', 'm_igsave', I0 && I0.save, I1 && I1.save, null, 1, 0, '%'],
      ['cm', 'm_reply', rr0, rr1, TG.reply, 0, 0, '%']];
    function val(m, v) { return v == null ? '—' : n(v, m[5]) + (m[7] || ''); }
    function node(m) { return { title: T(m[1]) + ' ' + val(m, m[2]) + ' ' + st(m[2], m[4]), text: T('vs', val(m, m[3])) + (m[4] != null ? T('sep') + T('goal_n', n(m[4]) + (m[7] || '')) : '') }; }
    var by = function (g) { return M.filter(function (m) { return m[0] === g; }).map(node); };
    var treeB = [{ type: 'tree', items: [{ title: node(M[0]).title, text: node(M[0]).text, children: [
      { title: T('tr_x'), children: by('x') }, { title: T('tr_ig'), children: by('ig') }, { title: T('tr_cm'), children: by('cm') }] }] },
    { type: 'table', heading: T('tbl_h'), columns: [T('th_m'), T('th_now') + ' (' + T('th_prev') + ')', T('th_goal')],
      rows: M.map(function (m) { return [(m[0] === 'x' ? '🐦 ' : m[0] === 'ig' ? '📸 ' : m[0] === 'cm' ? '💬 ' : '') + T(m[1]),
        '**' + val(m, m[2]) + '** ' + diff(m[2], m[3], m[6]) + (m[7] && m[2] != null && m[3] != null ? 'pt' : '') + ' (' + val(m, m[3]) + ')',
        m[4] == null ? '—' : n(m[4]) + (m[7] || '') + ' ' + st(m[2], m[4])]; }) }];

    // ---- タブ3：詳細分析
    var anB = [], finds = [], spP = [], cut = ymd(Date.parse(end) - 89 * DAY);
    var WD = T('wd'), wdN = lang === 'en' ? function (i) { return WD.substr(i * 3, 3); } : function (i) { return WD.charAt(i); };
    var wdOrder = [1, 2, 3, 4, 5, 6, 0].map(function (i) { return [i, wdN(i)]; });
    if (xok) {
      var xp = (xd.posts || []).filter(function (p) { return p.at >= cut && p.at <= end; });
      var so = splitOut(xp, function (p) { return p.imp; }), xs = so.ok;
      so.out.forEach(function (p) { spP.push(T('sp_post', '🐦', md(p.at), cut24(p.text), T('m_ximp'), n(p.imp), n(p._r))); });
      var perDay = {}; xp.forEach(function (p) { perDay[p.at] = (perDay[p.at] || 0) + 1; });
      var mImp = { name: T('c_imp'), f: function (p) { return p.imp; }, fmt: function (v) { return n(v); } };
      var cols = [T('c_grp'), T('c_imp'), T('c_x')];
      var tags = function (p) { return (String(p.text).match(/#[^\s#]+/g) || []).length; };
      var G = [
        [T('g_tag'), function (p) { var t = tags(p); return t === 0 ? 'a' : t <= 2 ? 'b' : 'c'; }, [['a', T('v_tag0')], ['b', T('v_tag12')], ['c', T('v_tag3')]]],
        [T('g_len'), function (p) { var l = String(p.text).length; return l <= 80 ? 'a' : l <= 200 ? 'b' : 'c'; }, [['a', T('v_s')], ['b', T('v_m')], ['c', T('v_l')]]],
        [T('g_link'), function (p) { return /https?:\/\/|t\.co\//.test(p.text) ? 'a' : 'b'; }, [['a', T('v_yes')], ['b', T('v_no')]]],
        [T('g_load'), function (p) { return perDay[p.at] <= 2 ? 'a' : 'b'; }, [['a', T('v_12')], ['b', T('v_3')]]],
        [T('g_wd'), function (p) { return new Date(p.at + 'T00:00:00Z').getUTCDay(); }, wdOrder]];
      if (xs.length) {
        void 0;
        anB.push({ type: 'text', heading: T('an_x', xs.length) });
        G.forEach(function (g) { var c = compare(g[0], xs, g[1], g[2], mImp); finds = finds.concat(c.finds); anB.push({ type: 'table', heading: g[0], columns: cols, rows: c.rows }); });
      }
      // 日ごとの相関（直近90日、投稿のある期間）
      var dk = Object.keys(xd.days || {}).filter(function (k) { return k >= cut && k <= end; }).sort();
      if (dk.length >= 30) {
        var fo = dk.map(function (k) { return xd.days[k].follows || 0; }), cr = [], pFrom = xp.length ? xp[xp.length - 1].at : end;
        [['cor_imp', 'imp'], ['cor_like', 'likes'], ['cor_pv', 'pv'], ['cor_posts', null]].forEach(function (c) {
          var ks = c[1] ? dk : dk.filter(function (k) { return k >= pFrom; });
          var r = pearson(ks.map(function (k) { return c[1] ? xd.days[k][c[1]] || 0 : perDay[k] || 0; }), ks.map(function (k) { return xd.days[k].follows || 0; }));
          if (r == null) return;
          cr.push([T(c[0]), n(r, 2), Math.abs(r) >= 0.4 ? T('r_strong') : Math.abs(r) >= 0.2 ? T('r_mid') : T('r_weak')]);
          if (r >= 0.4 && ks.length >= 30) finds.push({ cor: true, m: T(c[0]), r: r, days: ks.length });
        });
        if (cr.length) anB.push({ type: 'table', heading: T('an_cor', dk.length), label: T('est'), columns: [T('c_m'), T('c_r'), T('c_read')], rows: cr });
        void fo;
      }
    }
    if (igok) {
      var ip = (ig.posts || []).filter(function (p) { var d = ymd(kst(p.at)); return d >= cut && d <= end && p.reach > 0; });
      var typ = function (p) { return p.type === 'REELS' ? 'r' : p.media === 'CAROUSEL_ALBUM' ? 'c' : p.media === 'VIDEO' ? 'v' : 'i'; };
      var io = splitOut(ip, function (p) { return p.reach; }, typ), is = io.ok;
      io.out.forEach(function (p) { spP.push(T('sp_post', '📸', md(kst(p.at)), cut24(p.text), T('m_igreach'), n(p.reach), n(p._r))); });
      var rate = function (f) { return function (l) { var r = sum(l, function (p) { return p.reach; }); return r ? sum(l, function (p) { return p[f]; }) / r * 100 : 0; }; };
      var mReach = { name: T('c_reach'), f: function (p) { return p.reach; }, fmt: function (v) { return n(v); } };
      var mShare = { name: T('c_share'), rate: rate('shares'), f: function (p) { return p.shares; }, fmt: function (v) { return n(v, 1) + '%'; } };
      var tOrder = [['r', T('v_reel')], ['i', T('v_img')], ['c', T('v_car')], ['v', T('v_vid')]];
      if (is.length) {
        anB.push({ type: 'text', heading: T('an_ig', is.length) });
        var c1 = compare(T('g_type'), is, typ, tOrder, mReach), c1b = compare(T('g_type'), is, typ, tOrder, mShare);
        finds = finds.concat(c1.finds, c1b.finds);
        anB.push({ type: 'table', heading: T('g_type'), columns: [T('c_grp'), T('c_reach'), T('c_x')], rows: c1.rows });
        anB.push({ type: 'table', columns: [T('c_grp'), T('c_share'), T('c_x')], rows: c1b.rows });
        // 曜日・時間帯は形式のちがい（リールは画像よりずっと届く）を消すため、同じ形式の中央値とくらべた倍率で見る
        var tm = {}; is.forEach(function (p) { (tm[typ(p)] = tm[typ(p)] || []).push(p.reach); });
        Object.keys(tm).forEach(function (k) { tm[k] = median(tm[k]) || 1; });
        is.forEach(function (p) { p._n = p.reach / tm[typ(p)]; });
        var mRel = { name: T('c_rel'), f: function (p) { return p._n; }, fmt: function (v) { return '×' + n(v, 1); } };
        [[T('g_wd'), function (p) { return kst(p.at).getUTCDay(); }, wdOrder, mRel],
         [T('g_hour'), function (p) { return Math.floor(kst(p.at).getUTCHours() / 6); }, [[0, T('v_h0')], [1, T('v_h1')], [2, T('v_h2')], [3, T('v_h3')]], mRel],
         [T('g_send'), function (p) { return SEND.test(p.text || '') ? 'a' : 'b'; }, [['a', T('v_yes')], ['b', T('v_no')]], mShare]].forEach(function (g) {
          var c = compare(g[0], is, g[1], g[2], g[3]); finds = finds.concat(c.finds);
          anB.push({ type: 'table', heading: g[0], columns: [T('c_grp'), g[3].name, T('c_x')], rows: c.rows });
        });
      }
    }
    // わかったこと・次の一手（強いものから。同じ見出しは1つ）
    finds.sort(function (a, b) { return (b.cor ? b.r * 3 : Math.abs(Math.log(b.r))) - (a.cor ? a.r * 3 : Math.abs(Math.log(a.r))); });
    var fi = finds.slice(0, 6), head = [];
    head.push(fi.length ? { type: 'cards', heading: T('an_find'), items: fi.map(function (f) {
      return f.cor ? { icon: '🔗', title: T('f_cor', f.m, n(f.r, 2)), text: T('n_cor_t', f.days), label: T('est') } :
        { icon: f.good ? '🟢' : '🔴', title: T(f.good ? 'f_good' : 'f_bad', f.g, f.v, f.m, n(f.r, 1)), text: T('n_basis', f.n, f.avg, f.base) };
    }) } : { type: 'callout', tone: 'info', title: T('an_none'), text: T('an_none_t') });
    if (fi.length) head.push({ type: 'cards', heading: T('an_next'), items: fi.slice(0, 3).map(function (f) {
      return f.cor ? { icon: '➡️', title: T('n_cor', f.m) } : { icon: '➡️', title: T(f.good ? 'n_more' : 'n_less', f.g, f.v) };
    }) });
    anB = head.concat(anB);
    var sp = spW.map(function (x) { return T('sp_week', md(x.from), n(x.v), n(x.v / (wm || 1), 0)); }).concat(spP);
    if (sp.length) anB.push({ type: 'text', heading: T('sp_h'), list: sp.slice(0, 12) });

    return { noTitle: true, tabs: [{ id: 'now', title: T('tab_now'), blocks: nowB }, { id: 'tree', title: T('tab_tree'), blocks: treeB }, { id: 'analysis', title: T('tab_an'), blocks: anB }] };
  }

  // ---- 説明書（同じことばの表から作る）
  var G_W = {
    g1: ['この画面でわかること', 'What this page shows', '이 화면에서 알 수 있는 것'],
    g1t: ['目標（2029年1月1日に X＋IG 3万人、今期は週80人）に対していまどこか、KPIツリーの数字、それを動かす要因。開くたびにサーバーの数字から計算します。',
      'Where we are against the goal (30,000 on X+IG by Jan 1, 2029; 80/week this term), the KPI tree numbers, and what drives them. Recalculated from the server numbers each time you open it.',
      '목표(2029년 1월 1일까지 X+IG 3만 명, 이번 분기 주 80명) 대비 현재 위치, KPI 트리 숫자, 그것을 움직이는 요인. 열 때마다 서버 숫자로 계산합니다.'],
    g2: ['「この7日」とは', '"Last 7 days"', '"최근 7일"이란'],
    g2t: ['Xの書き出しCSVの最新日（10日以内）まで、古ければきのうまでの7日。XとIGを同じ7日でくらべます。「前の7日」はその前の7日。',
      'The 7 days up to the newest day in the X CSV (if within 10 days), otherwise up to yesterday. X and IG use the same 7 days. "Previous 7" is the 7 days before.',
      'X CSV의 최신일(10일 이내)까지, 오래되었으면 어제까지의 7일. X와 IG를 같은 7일로 비교합니다. "이전 7일"은 그 전 7일.'],
    g3: ['数字の出どころ', 'Where numbers come from', '숫자 출처'],
    g3t: ['X：管理 → X 取り込み（CSV）で入れた X Analytics の書き出し。IG：毎朝6時の自動取り込み（フォロワー数の日ごとの差を純増とする）。返信率：コメント管理の返信ずみ÷対象コメント（ボット・非表示を除く）。',
      'X: the X Analytics export added in Admin → X import (CSV). IG: automatic import every morning at 6 (net = daily change in follower count). Reply rate: answered ÷ comments in Comment management (bots and hidden excluded).',
      'X: 관리 → X 가져오기(CSV)로 넣은 X Analytics 내보내기. IG: 매일 아침 6시 자동 가져오기(팔로워 수의 일별 차이를 순증으로). 답글률: 댓글 관리의 답변 완료 ÷ 대상 댓글(봇·숨김 제외).'],
    g4: ['分析の決まり', 'Rules of the analysis', '분석 규칙'],
    g4t: ['直近90日の投稿をくらべます。中央値の5倍をこえる投稿・週は「特別事項」として平均から外します。結論にするのは、件数5以上で、ふつうとの差が1.3倍以上（または0.77倍以下）のときだけ。相関は「推定」（いっしょに動くだけで、原因とは限らない）。',
      'Compares posts from the last 90 days. Posts or weeks above 5× the median are listed as special cases and left out of averages. Only differences with 5+ posts and 1.3× or more (or 0.77× or less) count as findings. Correlations are estimates (moving together is not proof of cause).',
      '최근 90일 게시물을 비교합니다. 중앙값의 5배를 넘는 게시물·주는 "특별 사항"으로 평균에서 뺍니다. 5개 이상이고 보통과 1.3배 이상(또는 0.77배 이하) 차이일 때만 결론으로 봅니다. 상관은 "추정"(함께 움직일 뿐 원인이라고는 할 수 없음).'],
    g5: ['目標の数字', 'Targets', '목표 숫자'],
    g5t: ['週80人、X投稿 週14本、X表示 週6,000、1000表示あたりフォロー10、リール 週7本、シェア率3%、返信率100%、合計フォロワー 2027年2月末 4,500人（目標と計画の「今期の目標」と同じ）。',
      '80/week, 14 X posts/week, 6,000 X impressions/week, 10 follows per 1K impressions, 7 reels/week, 3% share rate, 100% reply rate, 4,500 total followers by end of Feb 2027 (same as "This term" in Goals & plan).',
      '주 80명, X 게시 주 14개, X 노출 주 6,000, 1000노출당 팔로우 10, 릴스 주 7개, 공유율 3%, 답글률 100%, 2027년 2월 말 전체 팔로워 4,500명(목표와 계획의 "이번 분기 목표"와 같음).'],
    g6: ['記号', 'Marks', '기호'],
    g6t: ['✅ 目標に届いた ⚠️ まだ届いていない 🟢 ふつうの1.3倍以上 🔴 0.77倍以下 （少ない）5本未満なので参考',
      '✅ goal met ⚠️ not yet 🟢 1.3× normal or more 🔴 0.77× or less (few) under 5 posts, reference only',
      '✅ 목표 달성 ⚠️ 아직 🟢 보통의 1.3배 이상 🔴 0.77배 이하 (적음) 5개 미만이라 참고용']
  };
  function buildGuide() { for (var k in G_W) W[k] = G_W[k]; var b = []; ['g1', 'g2', 'g3', 'g4', 'g5', 'g6'].forEach(function (k) { b.push({ type: 'text', heading: T(k), text: T(k + 't') }); }); return { noTitle: true, blocks: b }; }

  function msg(t) { gate.hidden = false; box.hidden = true; gate.innerHTML = '<p class="gate-msg">' + t + '</p>'; }
  function draw() {
    if (guide) { window.HyKit.render(box, buildGuide()); return; }
    if (!data) return;
    var h = location.hash; window.HyKit.render(box, build(data[0], data[1], data[2]));
    if (h) try { history.replaceState(null, '', h); } catch (e) {}
    var a = document.getElementById('kp-guide-a'); if (a) a.textContent = T('guide_link');
  }
  function curLang() { try { return (window.HyLang && window.HyLang.cur()) || localStorage.getItem('hiyoko-lang') || 'ja'; } catch (e) { return 'ja'; } }
  document.addEventListener('hy-lang', function (e) { lang = e.detail || 'ja'; if (!box.hidden) draw(); });
  lang = curLang();
  if (guide) { gate.hidden = true; box.hidden = false; draw(); return; }

  var done = '';
  function call(tk, action) {
    return fetch(API + action, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: '{}' })
      .then(function (r) { return r.json(); }).catch(function () { return { error: 'net' }; });
  }
  function on(u) {
    lang = curLang();
    if (!u) { done = ''; msg(T('gate_login')); return; }
    if (done === u.email || !window.triToken) return;
    done = u.email;
    window.triToken().then(function (tk) {
      return call(tk, 'me').then(function (me) {
        var rank = typeof me.rank === 'number' ? me.rank : me.owner ? 4 : me.member ? 2 : 0;
        if (rank < 3) { msg(T('gate_rank', u.email)); return; }
        return Promise.all([call(tk, 'x_data'), call(tk, 'ig_data'), call(tk, 'cm_list')]).then(function (r) {
          data = r; gate.hidden = true; box.hidden = false; draw();
        });
      });
    }).catch(function () { done = ''; msg(T('gate_net')); });
  }
  window.HyKpi = { build: build, setLang: function (l) { lang = l; } };  // 確認用
  document.addEventListener('tri-user', function (e) { on(e.detail); });
  import('/triathlon/login/auth.js?v=0.28').then(function () { if (window.TRI_USER !== undefined) on(window.TRI_USER); })
    .catch(function () { msg(T('gate_net')); });
})();
