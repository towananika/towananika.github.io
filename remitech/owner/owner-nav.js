// オーナーページ共通の右上メニュー。名前を押すと REMITECH・予約管理・投稿づくり・フォロワー・マイページ・設定・ログアウト。
// 使い方：import { renderWho } from '/remitech/owner/owner-nav.js'; ログイン状態が変わるたびに renderWho(user)
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ITEMS = [
  ['/remitech/', 'REMITECH'],  // 2026-12-07：オーナーページ → REMITECH のページ
  ['/remitech/owner/board/', '予約管理'],  // 旧名：投稿予約ボード・投稿管理（2026-12-04 remitech指定で予約管理に）
  ['/remitech/owner/posts/', '投稿づくり'],  // 旧名：投稿管理
  ['/remitech/owner/followers/', 'フォロワー'],  // 旧名：フォロワーボード（2026-12-07 remitech指定で短く）
  ['/reel/mypage/', 'マイページ'],
  ['/remitech/owner/settings/', '設定'],
];
export function renderWho(u) {
  const el = document.getElementById('who'); if (!el) return;
  if (!u) { el.innerHTML = '<a href="/reel/login/">ログイン</a>'; return; }
  const name = u.name || u.email || 'ACCOUNT', here = location.pathname;
  el.innerHTML = `<div class="menu"><button type="button" class="menu-btn" id="menu-btn" aria-haspopup="true" aria-expanded="false"><span class="av" aria-hidden="true">${esc([...name][0].toUpperCase())}</span><span class="nm">${esc(name)}</span></button>
    <div class="menu-list" id="menu-list" hidden>${u.email ? `<div class="mail">${esc(u.email)}</div>` : ''}${ITEMS.map(([h, t]) => `<a href="${h}"${here === h ? ' aria-current="page"' : ''}>${t}</a>`).join('')}<hr><button type="button" data-act="logout">ログアウト</button></div></div>`;
}
function close() { const l = document.getElementById('menu-list'), b = document.getElementById('menu-btn'); if (l && !l.hidden) { l.hidden = true; b?.setAttribute('aria-expanded', 'false'); } }
document.addEventListener('click', (e) => {
  const b = e.target.closest('#menu-btn');
  if (b) { const l = document.getElementById('menu-list'); l.hidden = !l.hidden; b.setAttribute('aria-expanded', String(!l.hidden)); if (!l.hidden) l.querySelector('a,button')?.focus(); return; }
  if (e.target.closest('[data-act="logout"]')) { close(); window.triLogout && window.triLogout(); return; }
  if (!e.target.closest('.menu')) close();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { close(); document.getElementById('menu-btn')?.focus(); } });
