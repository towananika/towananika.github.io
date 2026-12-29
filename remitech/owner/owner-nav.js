// REMITECH 共通の上の帯（2026-12-07 「ウェブ全体を普通のウェブに」）。
// どのページも <header><div class="wrap"><a class="logo">…</a><div class="who" id="who"></div></div></header> を置いて、これを import するだけ。
//  - ロゴの横に メニュー（予約管理・投稿管理・フォロワー・タスク）を出す。いまのページは太字。スマホは文字を小さくして1行のまま
//  - 右はアカウント（名前を押すと メール・マイページ・設定・旧バージョン・ログアウト）。ログインしていなければ「ログイン」（共通ログイン /login/?next=いまのページ）
//  - 言語は <html lang>（予約管理の 日本語／한국어 切りかえに合わせて変わる）
// 使い方：import { renderWho } from '/remitech/owner/owner-nav.js'; ログイン状態が変わるたびに renderWho(user)
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const L = {
  ja: { board: '予約管理', posts: '投稿管理', followers: 'KPI', tasks: 'タスク', ai: 'AI記録', org: '組織図', members: '会員管理', mypage: 'マイページ', settings: '設定', old: '旧バージョン（リミテクハブ）', logout: 'ログアウト', login: 'ログイン', nav: 'メニュー' },
  ko: { board: '예약 관리', posts: '게시물 관리', followers: 'KPI', tasks: '태스크', ai: 'AI 기록', org: '조직도', members: '회원 관리', mypage: '마이페이지', settings: '설정', old: '이전 버전 (리미테크 허브)', logout: '로그아웃', login: '로그인', nav: '메뉴' },
};
const t = (k) => (L[document.documentElement.lang === 'ko' ? 'ko' : 'ja'])[k];
// 言語（2026-12-08 remitech「わかりやすく」：全ページで同じ言語に）。設定で選ぶ 'board-lang'（ja／ko）。まだ選んでいなければ端末の言語。
// 各ページは <head> で <html lang> をこれに合わせる（下の LANG_HEAD を写す）。訳は2通り：
//  - 決まった文：要素に data-ko="한국어" を付ける（中身の HTML が日本語。lang が ko なら入れかえる）。aria-label は data-ko-label、title は data-ko-title
//  - JS で作る文：tr('日本語', '한국어')
export function getLang() { let v = ''; try { v = localStorage.getItem('board-lang') || ''; } catch {} return v === 'ja' || v === 'ko' ? v : (/^ko/i.test(navigator.language || '') ? 'ko' : 'ja'); }
export function setLang(v) { try { localStorage.setItem('board-lang', v); } catch {} document.documentElement.lang = v; }
export const tr = (ja, ko) => (document.documentElement.lang === 'ko' ? ko : ja);
export function applyLang(root = document) {
  const ko = document.documentElement.lang === 'ko';
  for (const el of root.querySelectorAll('[data-ko]')) { if (!('ja' in el.dataset)) el.dataset.ja = el.innerHTML; el.innerHTML = ko ? el.dataset.ko : el.dataset.ja; }
  for (const a of ['label', 'title']) {
    const attr = a === 'label' ? 'aria-label' : 'title';
    for (const el of root.querySelectorAll(`[data-ko-${a}]`)) {
      if (!el.hasAttribute(`data-ja-${a}`)) el.setAttribute(`data-ja-${a}`, el.getAttribute(attr) || '');
      el.setAttribute(attr, el.getAttribute(ko ? `data-ko-${a}` : `data-ja-${a}`));
    }
  }
}
// 上のメニュー（名前は 2026-12-04・12-07 remitech指定：予約管理・投稿づくり・フォロワー。2026-12-08 remitech「投稿づくりを投稿管理に変更」）
const NAV = [
  ['/remitech/owner/board/', 'board'],
  ['/remitech/owner/posts/', 'posts', true],
  ['/remitech/owner/followers/', 'followers'],
  ['/remitech/owner/tasks/', 'tasks', 'staff'],  // 2026-12-08 remitech：旧バージョンのタスク機能をそのまま。2026-12-18 本人「フォローバックなど作業に関しては、関係者以上の権限があればみれるようにする」でオーナーだけ→関係者以上
  ['/remitech/owner/ai/', 'ai', true],  // 2026-12-24 remitech「AIが何を見て、何を判断し、どのような操作を行ったのかを、人間が確認・監督できる仕組みです」
  ['/remitech/owner/members/', 'members', true],  // 2026-12-29 remitech「レミテクページで会員管理に関するページを追加」。ここだけは権限を渡せない（オーナーだけ）
  ['/remitech/owner/org/', 'org', 'staff'],  // 2026-12-08 remitech「リミテクの組織図を作る。これは関係者のみ」
];
// メニューに出さないページ（ページと権限の確認はそのまま。戻すときはここから外し、入口 remitech/index.html のカードの hidden も外す）
const HIDDEN = ['org'];  // 2026-12-24 remitech「組織図って使わないので、非表示。あとで使えるかもだけどわからないし」
// オーナーだけのメニュー（3つめが true）。2026-12-08 remitech「タスクは私のためのものであるため、オーナーのみ見えるメニューとする」「投稿管理（投稿づくり）も同じく」
// 2026-12-29 から、会員管理（owner/members/）で閲覧権限を付けた人には出す（/board/me の pages。中身を守るのは Worker）
// それ以外の人（ログインなし・関係者）にはメニューも入口のカードも出さず、そのページを開いたら入口 /remitech/ へ送る
const OWNER_PAGES = NAV.filter((x) => x[2] === true).map((x) => x[0]);
const onOwnerPage = () => OWNER_PAGES.some((h) => location.pathname.startsWith(h));
// 関係者以上だけのメニュー（3つめが 'staff'）。一般にはメニューもカードも出さず、開いたら入口 /remitech/ へ送る
const STAFF_PAGES = NAV.filter((x) => x[2] === 'staff').map((x) => x[0]);
const onStaffPage = () => STAFF_PAGES.some((h) => location.pathname.startsWith(h));
// 関係者以上のページのうち、ログインなしでは開かないもの（組織図はページがログインを案内するので含めない）
const STAFF_LOGIN = ['/remitech/owner/tasks/'];
const needLogin = () => STAFF_LOGIN.some((h) => location.pathname.startsWith(h));
// いまのページのメニューの鍵と、この人が開けるページ（ログインの確認のあとに入る）
const hereKey = () => (NAV.find((x) => location.pathname.startsWith(x[0])) || [])[1];
let can = new Set(), staffOk = false;
// 確かめ終わるまで、オーナーだけ・関係者以上だけのページは中身を隠す
if (onOwnerPage() || onStaffPage()) document.documentElement.classList.add('owner-wait');
{ const st = document.createElement('style'); st.textContent = 'html.owner-wait body{visibility:hidden}html:not(.is-owner) [data-owner-only]{display:none!important}html:not(.is-owner):not(.is-staff) [data-staff-only]{display:none!important}' + ['posts', 'ai', 'tasks'].map((k) => `html:not(.is-owner):not(.can-${k}) [data-page="${k}"]{display:none!important}`).join(''); document.head.appendChild(st); }
// 読み込み中の骨組み（スケルトン。2026-12-11 ひびき「スケルトンスクリーン、適用してみ」）：灰色の形を先に出して、待ち時間を短く感じさせる
//  - ページの中：<div class="sk" role="status" aria-label="…"><i class="w4"></i><i></i><i class="k"></i></div>（i＝1行、.k＝カード、.w8 .w6 .w4＝幅）。JS では skel()
//  - オーナー／関係者だけのページは、ログインを確かめるあいだ中身を隠すので、そのあいだ画面に骨組みを重ねる（0.3秒より長いときだけ）
//  - 動きを減らす設定なら光らせない
{
  const st = document.createElement('style');
  st.textContent = '.sk{display:grid;gap:10px}.sk i{display:block;height:14px;border-radius:7px;background:linear-gradient(90deg,rgba(128,128,140,.14) 30%,rgba(128,128,140,.26) 50%,rgba(128,128,140,.14) 70%);background-size:300% 100%;animation:sk-shine 1.4s ease-in-out infinite}' +
    '.sk .k{height:84px;border-radius:12px}.sk .h{height:28px;width:40%;border-radius:8px}.sk .w8{width:80%}.sk .w6{width:60%}.sk .w4{width:40%}' +
    '#sk-wait{display:none;position:fixed;inset:0;pointer-events:none;overflow:hidden}html.owner-wait.sk-slow #sk-wait{display:block;visibility:visible}#sk-wait .bar{height:56px;border-radius:0;margin-bottom:20px}#sk-wait .sk{max-width:1080px;margin:0 auto;padding:0 16px 24px}#sk-wait .sk:first-child{max-width:none;padding:0}html.tw-snap #sk-wait{display:none!important}' +
    '@keyframes sk-shine{from{background-position:100% 0}to{background-position:0 0}}@media (prefers-reduced-motion:reduce){.sk i{animation:none}}';
  document.head.appendChild(st);
  if (document.documentElement.classList.contains('owner-wait')) {
    setTimeout(() => document.documentElement.classList.add('sk-slow'), 300);
    const add = () => document.body.insertAdjacentHTML('beforeend', '<div id="sk-wait" aria-hidden="true"><div class="sk"><i class="bar"></i></div><div class="sk"><i class="h"></i><i class="w6"></i><i class="k"></i><i class="k"></i><i class="k"></i></div></div>');
    if (document.body) add(); else document.addEventListener('DOMContentLoaded', add);
  }
}
// 読み込み中は、このページの本物の形・色の骨組みを出す（/skeleton.js。2026-12-11 remitech「ロードするUIにあわせて、ロードUIをやったほうがいいかも」「読込みするとき、UIをできる限りにせて」）。
// 前に開いたときに覚えた形（予約管理の表など、データで作る部分まで）→ なければ、ログイン確認中に隠している中身からその場で → なければ remitech/skel/ の主な画面の形
// （作りなおし：リポジトリのルートで node .claude/skills/check-page/skel-defaults.mjs remitech）。読み込み終わり＝ログインの確認が済み、ページの中の .sk が見えなくなったとき
{
  const s = document.createElement('script'); s.src = '/skeleton.js?v=2';
  const wait = () => document.documentElement.classList.contains('owner-wait');
  s.onload = () => window.TwSkel?.auto({
    key: location.pathname,
    ready: () => !wait() && ![...document.querySelectorAll('main .sk')].some((e) => e.offsetParent),
    live: wait,
    defaults: (k) => '/remitech/skel/' + k.replace(/^\/remitech\//, '').replace(/[^a-z0-9@]+/gi, '_').replace(/^@/, 'top@') + '.json'
  });
  document.head.appendChild(s);
}
export const skel = (n = 3) => `<div class="sk" role="status" aria-label="${esc(tr('読みこんでいます…', '불러오는 중…'))}"><i class="w4"></i>${'<i class="k"></i>'.repeat(n)}</div>`;
// アカウントのメニュー
const MENU = [
  ['/reel/mypage/', 'mypage'],
  ['/remitech/owner/settings/', 'settings'],
  ['/remitech/old/', 'old'],
];
// 関係者以上か（オーナー、または予約管理の「役割と権限」で役割のある人）。関係者以上には言語の切りかえを出さず、設定 → 言語で変える（2026-12-08 remitech指定）
const OWNER_UID = '3wzoIaBNjLf9x0BW3HRUcqOHCAG2';
export function isOwnerNow() { try { return !!window.triUid && window.triUid() === OWNER_UID; } catch { return false; } }
const ME_API = (() => { try { return (localStorage.getItem('remitech-chore-api') || 'https://remitech-chores.jaykim-can.workers.dev/chores').replace(/\/chores.*$/, '/board/me'); } catch { return 'https://remitech-chores.jaykim-can.workers.dev/board/me'; } })();
let meFor = null, meP = null;
// この人の段階と開けるページ（/board/me）。読めなければ null
function meNow() {
  let uid = null; try { uid = window.triUid ? window.triUid() : null; } catch {}
  if (!uid) return Promise.resolve(null);
  if (uid === OWNER_UID) return Promise.resolve({ owner: true });
  if (meFor === uid && meP) return meP;
  meFor = uid;
  meP = (async () => {
    try { const tk = window.triToken ? await window.triToken() : null; if (!tk) return null;
      const r = await fetch(ME_API, { cache: 'no-store', headers: { Authorization: 'Bearer ' + tk } }); return r.ok ? await r.json() : null;
    } catch { return null; }
  })();
  return meP;
}
export const isStaff = () => meNow().then((me) => !!(me && (me.owner || me.role)));
// 開けるメニューの鍵。オーナーは全部、役割のある人は 'staff' のページ、ほかは会員管理で付けたページ
const canOf = (me) => new Set(!me ? [] : NAV.filter((x) => me.owner || (me.role && x[2] === 'staff') || (me.pages || []).includes(x[1])).map((x) => x[1]));
export const loginHref = () => '/login/?next=' + encodeURIComponent(location.pathname + location.search);
const here = () => location.pathname;

function renderNav() {
  const wrap = document.querySelector('header .wrap'); if (!wrap) return;
  const logo = wrap.querySelector('.logo');
  if (logo && !logo.querySelector('.mark')) logo.innerHTML = '<img class="mark" src="/remitech/favicon.svg" alt="" width="26" height="26"><span>REMITECH</span>';
  let nav = wrap.querySelector('.gnav');
  if (!nav) { nav = document.createElement('nav'); nav.className = 'gnav'; (logo ? logo.after(nav) : wrap.prepend(nav)); }
  nav.setAttribute('aria-label', t('nav'));
  const own = isOwnerNow(); document.documentElement.classList.toggle('is-owner', own);
  nav.innerHTML = NAV.filter((x) => !HIDDEN.includes(x[1])).filter((x) => !x[2] || own || can.has(x[1])).map(([h, k]) => `<a href="${h}"${here().startsWith(h) ? ' aria-current="page"' : ''}>${t(k)}</a>`).join('');
  document.body.classList.add('has-gnav');
  requestAnimationFrame(fitNav);
}
// 狭いスマホでメニューが入りきらないとき（横にすべる）は、いまのページの名前が見えるところまで送る
function fitNav() {
  const nav = document.querySelector('header .gnav'), cur = nav && nav.querySelector('[aria-current]');
  if (cur && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = Math.max(0, cur.offsetLeft - nav.offsetLeft + cur.offsetWidth - nav.clientWidth);
}
addEventListener('load', fitNav);

let last = null, known = false;
export function renderWho(u) {
  last = u === undefined ? null : u; known = true;
  renderNav();
  const root = document.documentElement, gated = onOwnerPage() || onStaffPage(), show = () => root.classList.remove('owner-wait');
  const setCan = (next, staff) => {
    if (staff === staffOk && next.size === can.size && [...next].every((k) => can.has(k))) return;
    can = next; staffOk = staff; root.classList.toggle('is-staff', staff);
    for (const k of ['posts', 'ai', 'tasks']) root.classList.toggle('can-' + k, can.has(k));
    renderNav();
  };
  if (!u) {
    setCan(new Set(), false);
    // 組織図の中身はサーバーが関係者にだけ返す（名前はリポジトリにない）。ログインしていない人には、ページがログインを案内する
    if (gated) { if (onOwnerPage() || needLogin()) { location.replace('/remitech/'); return; } show(); }
  } else if (isOwnerNow()) show();
  else meNow().then((me) => {
    if (last !== u) return;   // 待っているあいだにログアウト・切りかえ
    setCan(canOf(me), !!(me && me.role));
    if (gated) { if (can.has(hereKey())) show(); else location.replace('/remitech/'); }
  });
  const el = document.getElementById('who'); if (!el) return;
  // ログインのボタン。幅の狭いスマホでは人の形の印だけにする（メニュー4つが1行に入るように。2026-12-08 公開にしたので未ログインの画面がふつうになった）
  if (!u) { el.innerHTML = `<a class="login-btn" href="${esc(loginHref())}" aria-label="${t('login')}"><svg class="li" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg><span>${t('login')}</span></a>`; return; }
  const name = u.name || u.email || 'ACCOUNT';
  el.innerHTML = `<div class="menu"><button type="button" class="menu-btn" id="menu-btn" aria-haspopup="true" aria-expanded="false" aria-label="${esc(name)}"><span class="av" aria-hidden="true">${esc([...name][0].toUpperCase())}</span><span class="nm">${esc(name)}</span></button>
    <div class="menu-list" id="menu-list" hidden>${u.email ? `<div class="mail">${esc(u.email)}</div>` : ''}${MENU.map(([h, k]) => `<a href="${h}"${here() === h ? ' aria-current="page"' : ''}>${t(k)}</a>`).join('')}<hr><button type="button" data-act="logout">${t('logout')}</button></div></div>`;
}
// import した時点でメニューを出す（ログインの確認を待たない）
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => { renderNav(); applyLang(); }); else { renderNav(); applyLang(); }
// 言語が変わったら文字だけ出しなおす
new MutationObserver(() => { applyLang(); known ? renderWho(last) : renderNav(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

function close() { const l = document.getElementById('menu-list'), b = document.getElementById('menu-btn'); if (l && !l.hidden) { l.hidden = true; b?.setAttribute('aria-expanded', 'false'); } }
document.addEventListener('click', (e) => {
  const b = e.target.closest('#menu-btn');
  if (b) { const l = document.getElementById('menu-list'); l.hidden = !l.hidden; b.setAttribute('aria-expanded', String(!l.hidden)); if (!l.hidden) l.querySelector('a,button')?.focus(); return; }
  if (e.target.closest('[data-act="logout"]')) { close(); window.triLogout && window.triLogout(); return; }
  if (!e.target.closest('.menu')) close();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); document.getElementById('menu-btn')?.focus(); } });
