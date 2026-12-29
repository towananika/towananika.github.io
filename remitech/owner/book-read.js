// 予約の記録（ハブの /book）を読むところ。予約管理・入口の「今日」・投稿管理・タスク・AI記録・旧バージョンなどで共通に使う（2026-12-29）。
// 返すもの：{ status, book }（読めなければ book は null）。book.full が true なら社内の内容（メモ・確認先のリンク・担当など）まで入っている。
// 決めるのは Worker：関係者以上のログインの鍵があれば全部、なければ予約の状態だけ。
//  - readBook()                 ログインの確認を待って、鍵を付けて読む
//  - readBook({ first:true })   最初に表を出すとき。前に全部読めた端末でなければ、ログインを待たずに読む（あとでログインが分かったら読み直す）
//  - readBook({ open:true })    予約の状態だけでよいとき。鍵を付けない
const API = (() => { try { return (localStorage.getItem('remitech-chore-api') || '').replace(/\/chores.*$/, '') || 'https://remitech-chores.jaykim-can.workers.dev'; } catch { return 'https://remitech-chores.jaykim-can.workers.dev'; } })();
const FLAG = 'book-full';
const saved = (k) => { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v && v.token && v.exp > Date.now() ? v.token : ''; } catch { return ''; } };
// 共通ログインの確認が済むのを待つ（ログインの部品がないページでは、ここで読みこむ）
let ready = null;
const loginReady = () => (ready ||= (async () => {
  if (window.TRI_USER !== undefined) return;
  const ev = new Promise((ok) => { document.addEventListener('tri-user', ok, { once: true }); setTimeout(ok, 8000); });
  try { await import('/triathlon/login/auth.js?v=0.28'); } catch { return; }
  if (window.TRI_USER === undefined) await ev;
})());
async function get(tk) {
  try { const r = await fetch(API + '/book', { cache: 'no-store', headers: tk ? { Authorization: 'Bearer ' + tk } : {} }); return { status: r.status, book: r.ok ? await r.json() : null }; }
  catch { return { status: 0, book: null }; }
}
const known = () => { try { return localStorage.getItem(FLAG) === '1'; } catch { return false; } };
const remember = (on) => { try { on ? localStorage.setItem(FLAG, '1') : localStorage.removeItem(FLAG); } catch {} };
export async function readBook({ first, open } = {}) {
  const hub = ['remitech-auth', 'nacha-auth'].map(saved).filter(Boolean);
  if (open || (first && window.TRI_USER === undefined && !hub.length && !known())) return get('');
  let res = null;
  const tryAll = async (list) => { for (const tk of new Set(list)) { const r = await get(tk); if (r.book || !res) res = r; if (r.book && r.book.full) return true; if (!r.status) return true; } return false; };
  if (!await tryAll(hub)) {
    await loginReady();
    let tk = ''; try { tk = window.triToken ? (await window.triToken()) || '' : ''; } catch {}
    if (tk) await tryAll([tk]);
  }
  res ||= await get('');
  if (res.book) remember(!!res.book.full);
  return res;
}
