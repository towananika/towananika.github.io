// 予約の記録（ハブの /book）を読むところ。予約管理・入口の「今日」・投稿管理・タスク・AI記録・旧バージョンなどで共通に使う（2026-12-29）。
// ふだんは誰でも読める。会員管理で「関係者以上だけ」にすると、ログインの鍵が要る（決めるのは Worker）。
//  - readBook()          → { status, book }。読めなければ book は null（401＝ログインが要る、403＝関係者以上だけ、0＝通信の失敗）
//  - readBook(合言葉)    → 共有リンクで読む（ログインなし・見るだけ。/book-view）
// 閉じているかは、この端末に覚える（'book-closed'）：開いているあいだはログインを待たずに読み、閉じていれば先に鍵を付ける
const API = (() => { try { return (localStorage.getItem('remitech-chore-api') || '').replace(/\/chores.*$/, '') || 'https://remitech-chores.jaykim-can.workers.dev'; } catch { return 'https://remitech-chores.jaykim-can.workers.dev'; } })();
const FLAG = 'book-closed';
const closed = () => { try { return localStorage.getItem(FLAG) === '1'; } catch { return false; } };
const setClosed = (on) => { try { on ? localStorage.setItem(FLAG, '1') : localStorage.removeItem(FLAG); } catch {} };
const saved = (k) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v && v.token && v.exp > Date.now() ? v.token : ''; } catch { return ''; } };
// 共通ログインの確認が済むのを待つ（ログインの部品がないページでは、ここで読みこむ）
let ready = null;
const loginReady = () => (ready ||= (async () => {
  if (window.TRI_USER !== undefined) return;
  const ev = new Promise((ok) => { document.addEventListener('tri-user', ok, { once: true }); setTimeout(ok, 8000); });
  try { await import('/triathlon/login/auth.js?v=0.28'); } catch { return; }
  if (window.TRI_USER === undefined) await ev;
})());
// 使える鍵を順に：共通ログイン、リミテクハブ、NACHA のログイン
async function tokens() {
  await loginReady();
  let tk = ''; try { tk = window.triToken ? (await window.triToken()) || '' : ''; } catch {}
  return [...new Set([tk, saved('remitech-auth'), saved('nacha-auth')].filter(Boolean))];
}
async function get(tk) {
  try {
    const r = await fetch(API + '/book', { cache: 'no-store', headers: tk ? { Authorization: 'Bearer ' + tk } : {} });
    const book = r.ok ? await r.json() : null;
    if (book) setClosed(!!book.closed); else if (r.status === 401 || r.status === 403) setClosed(true);
    return { status: r.status, book };
  } catch { return { status: 0, book: null }; }
}
export async function readBook(share) {
  if (share) {
    try { const r = await fetch(API + '/book-view', { method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: share }) }); return { status: r.status, book: r.ok ? await r.json() : null }; }
    catch { return { status: 0, book: null }; }
  }
  let res = null;
  if (!closed()) { res = await get(''); if (res.status !== 401 && res.status !== 403) return res; }
  for (const tk of await tokens()) { res = await get(tk); if (res.status !== 401 && res.status !== 403) return res; }
  return res || get('');   // 鍵がない人も1回は聞く（だれでも見られる設定に戻っているかもしれない）
}
