// REEL の全ページ共通：右上の LOGIN と、ログイン後のメニュー（マイページ・管理ページ・ログアウト）。
// 使い方：<header class="top"> の中に <div class="nav" id="nav"></div> を置き、<script type="module" src="/reel/site.js"></script>。
// ログイン状態は auth.js の 'tri-user' イベントで受ける。表示のためだけで、守りには使わない。
const BASE = '/reel/';
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
let user;

function renderNav() {
  const nav = document.getElementById('nav'); if (!nav) return;
  if (!user) { nav.innerHTML = `<a class="login-btn" href="${BASE}login/">LOGIN</a>`; return; }
  nav.innerHTML = `<div class="menu"><button class="login-btn" type="button" aria-haspopup="true" aria-expanded="false" id="menu-btn">${esc(user.name || user.email || 'ACCOUNT')}</button>
    <div class="menu-list" id="menu-list" hidden>
      <a href="${BASE}mypage/">マイページ</a>
      <a href="${BASE}admin/">管理ページ</a>
      <a href="/remitech/owner/">オーナーページ</a>
      <button type="button" data-act="logout">ログアウト</button>
    </div></div>`;
}
function closeMenu() {
  const l = document.getElementById('menu-list'), b = document.getElementById('menu-btn');
  if (l && !l.hidden) { l.hidden = true; b?.setAttribute('aria-expanded', 'false'); }
}
document.addEventListener('click', (e) => {
  const mb = e.target.closest('#menu-btn');
  if (mb) { const l = document.getElementById('menu-list'); l.hidden = !l.hidden; mb.setAttribute('aria-expanded', String(!l.hidden)); return; }
  if (e.target.closest('[data-act="logout"]')) { closeMenu(); window.triLogout && window.triLogout(); return; }
  if (!e.target.closest('.menu')) closeMenu();
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
document.addEventListener('tri-user', (e) => { user = e.detail; renderNav(); });

renderNav();
import('/triathlon/login/auth.js?v=0.28').then(() => { if (window.TRI_USER !== undefined) { user = window.TRI_USER; renderNav(); } }).catch(() => {});
