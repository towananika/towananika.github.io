// YUYU のヘッダー：とわなにかの統合ログイン（/triathlon/login/auth.js）と、言語の切り替え（HIYOKO と同じ形）。
// ログインは「だれか」を知るためだけ。管理ページの中身はサーバーが管理者だけに渡す。
const L = {
  en: { in: 'Log in', out: 'Log out', admin: 'Admin page', fail: 'Could not log in' },
  km: { in: 'ចូល', out: 'ចាកចេញ', admin: 'ទំព័រគ្រប់គ្រង', fail: 'មិនអាចចូលបានទេ' },
  zh: { in: '登录', out: '退出', admin: '管理页面', fail: '登录失败' },
  ja: { in: 'ログイン', out: 'ログアウト', admin: '管理ページ', fail: 'ログインできませんでした' },
};
const lang = document.documentElement.lang;
const t = L[lang] || L.ja;
const box = document.getElementById('account');
const adminHref = box.dataset.admin;
const store = (k, v) => { try { return v === undefined ? localStorage.getItem(k) : localStorage.setItem(k, v); } catch { return null; } };

// 言語：選んだものを覚える。英語（既定）のページに来たとき、ほかの言語を選んでいればそちらへ
for (const a of document.querySelectorAll('.lang [data-lang]')) a.addEventListener('click', () => store('yuyu-lang', a.dataset.lang));
const want = store('yuyu-lang');
if (lang === 'en' && want && want !== 'en') {
  const a = document.querySelector(`.lang [data-lang="${CSS.escape(want)}"]`);
  // YUYU の中から英語のページへ来たとき（リンクをたどった）は移らない。外から来たときだけ
  const fromYuyu = document.referrer.startsWith(location.origin + '/yuyu/');
  if (a && !fromYuyu) location.replace(a.href);
}
// メニューは1つだけ開く・外を押すと閉じる
const menus = () => [...document.querySelectorAll('header details.pick')];
document.addEventListener('click', e => menus().forEach(d => { if (!d.contains(e.target)) d.open = false; }));
document.addEventListener('keydown', e => { if (e.key === 'Escape') menus().forEach(d => { d.open = false; }); });
document.addEventListener('toggle', e => { if (e.target.open && e.target.matches?.('details.pick')) menus().forEach(d => { if (d !== e.target) d.open = false; }); }, true);

function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function draw(u) {
  box.replaceChildren();
  if (u === undefined) return;
  if (!u) {
    const b = el('button', 'pill-btn', t.in); b.type = 'button';
    b.onclick = () => { b.disabled = true; window.triLogin('google').catch(() => { b.textContent = t.fail; setTimeout(() => { b.textContent = t.in; }, 2000); }).finally(() => { b.disabled = false; }); };
    box.append(b); return;
  }
  const name = u.name || u.email || '?';
  const d = el('details', 'pick acct'), su = el('summary');
  su.append(el('span', 'acct-ic', name.trim().charAt(0).toUpperCase()), el('span', 'pick-n', name));
  const p = el('div', 'pick-p'); p.setAttribute('role', 'menu');
  p.append(el('div', 'acct-e', u.email || ''));
  const a = el('a', '', t.admin); a.href = adminHref; a.setAttribute('role', 'menuitem');
  const o = el('button', '', t.out); o.type = 'button'; o.setAttribute('role', 'menuitem');
  o.onclick = () => window.triLogout && window.triLogout();
  p.append(a, o); d.append(su, p); box.append(d);
}
document.addEventListener('tri-user', e => draw(e.detail));
try {
  await import('/triathlon/login/auth.js?v=0.28');
  if (window.TRI_USER !== undefined) draw(window.TRI_USER);
} catch { /* ログインが読めなくてもページは見られる */ }
