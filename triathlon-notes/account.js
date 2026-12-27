// とわなにか共通ログインの表示（ログイン、ログアウト、今だれか）。しくみは /login/ と /triathlon/login/auth.js のものをそのまま使う。
// ほかのページやゲームからの使い方：
//   <div data-tri-account></div> と <script type="module" src="/triathlon-notes/account.js"></script>
//   色は文字の色を受けつぐ。置き場所がなければ <main> の先頭に入る。
//   import { user, onUser, token, role, login, logout } from '/triathlon-notes/account.js' でも使える。
// ここで分かるのは「だれか」だけ。見せてよいかどうかは、必ず token() を受けたサーバーが決める。
const later = ms => new Promise(r => setTimeout(r, ms));
const ready = import('/triathlon/login/auth.js?v=0.29').then(async () => {
  for (let i = 0; i < 100 && window.TRI_USER === undefined; i++) await later(100);
  if (window.TRI_USER === undefined) throw Error('login');
});
ready.catch(() => {});

/** ログインしている人 { name, photo, email, verified }。いなければ null。確かめられなければ失敗する */
export const user = async () => { await ready; return window.TRI_USER; };
/** 今の人を渡し、変わるたびにもう一度呼ぶ */
export const onUser = f => { document.addEventListener('tri-user', e => f(e.detail)); if (window.TRI_USER !== undefined) f(window.TRI_USER); };
/** サーバーへ送る、本人だと証明する札 */
export const token = async () => { await ready; return window.triToken(); };
let asked;
/** サーバーが確かめた段階。'owner'（オーナー）、'admin'（管理者）、'member'（関係者）、''（一般、ログインなし、確かめられない時）。リンクを出すかどうかだけに使う。中身は、サーバーが渡す鍵で守る */
export const role = () => asked ||= (async () => {
  try {
    if (!await user()) return '';
    const r = await fetch('https://hibiki-sync.jaykim-can.workers.dev/notes/keys', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + await token() }, body: '{}' });
    return (await r.json()).level || '';
  } catch (e) { return ''; }
})();
export const login = () => { location.href = '/login/?next=' + encodeURIComponent(location.pathname + location.search + location.hash); };
export const logout = async () => {
  await ready; await window.triLogout();
  for (const s of ['sessionStorage', 'localStorage']) try { for (const k of Object.keys(window[s])) if (k.startsWith('triathlon-notes-')) window[s].removeItem(k); } catch (e) {}
  location.reload();
};

const BTN = 'font:inherit;font-weight:700;color:inherit;background:none;border:1px solid;border-radius:6px;min-height:44px;margin:0;padding:6px 16px;cursor:pointer';
export function mount(box = document.querySelector('[data-tri-account]')) {
  if (!box) {
    const m = document.querySelector('main'); if (!m) return;
    box = document.createElement('div'); box.dataset.triAccount = ''; m.prepend(box);
  }
  if (box.childElementCount) return;
  box.style.cssText = 'display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:6px 12px;font-size:15px;line-height:1.4;min-height:44px';
  const who = document.createElement('span'), b = document.createElement('button');
  who.style.overflowWrap = 'anywhere'; who.setAttribute('role', 'status'); b.type = 'button'; b.style.cssText = BTN; b.hidden = true;
  box.append(who, b);
  const paint = u => {
    who.textContent = u ? (u.name && u.name !== 'ユーザー' ? u.name : u.email || 'ユーザー') + ' さん' : '';
    b.textContent = u ? 'ログアウト' : 'ログイン'; b.hidden = false; b.disabled = false;
    b.onclick = u ? async () => { b.disabled = true; try { await logout(); } catch (e) { b.disabled = false; who.textContent = 'ログアウトできませんでした。もう一度押してください。'; } } : login;
  };
  onUser(paint);
  ready.catch(() => { who.textContent = 'ログインを確かめられませんでした。'; });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => mount()); else mount();
