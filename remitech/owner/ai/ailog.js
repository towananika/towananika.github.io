// AIの作業記録の読み書き。置き場所はハブの /posts（KV。公開リポジトリには置かない。Worker の変更なし）。
// 文書はプロジェクト・月ごとに ai<プロジェクト>-YYYY-MM（例 airet-2026-12、サイト全体は aisite-…）。全部 project:'hiyoko' の口に置く
// （/posts は5プロジェクトの名前しか受け取らない。'nacha' の口は NACHA だけの関係者も読めるので使わない）。
// AI の使い方（オーナーでログインした REMITECH の AI記録・予約管理・タスクのページのコンソール）：
//   await aiLog.add({ p:'ret', kind:'book', ch:'X', title, ask, saw, picks, ops, res, keys, thread })  → { ok, id, url }
//   いいね・フォロー・解除は { p, kind:'like'|'follow'|'unfollow', ch, title, res } だけでよい。相手と理由は likeLog.add・followCheck.unfollow に1回だけ書く
//   await aiLog.fix(id, { ops:[…全部…], res:{…} })   …書き足す・直す（前の中身は残る）
//   await aiLog.feedback('ret', 'book')               …人の「問題あり」と確認のことば。同じ作業を始める前に読む
// 人の確認（確認した・問題あり）は AI記録のページの中だけ。ここには出さない（AI は押さない）。
import * as C from './ai-core.js?v=2';
import { readBook } from '/remitech/owner/book-read.js?v=1';
const API = (() => { try { return (localStorage.getItem('remitech-chore-api') || '').replace(/\/chores.*$/, '') || 'https://remitech-chores.jaykim-can.workers.dev'; } catch { return 'https://remitech-chores.jaykim-can.workers.dev'; } })();
const LAST = 'ailog-last';
async function call(path, body) {
  const tk = window.triToken ? await window.triToken() : ''; if (!tk) throw Object.assign(new Error('login'), { login: true });
  const r = await fetch(API + path, { method: 'POST', cache: 'no-store', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (r.status === 404) return null;
  if (!r.ok) throw Object.assign(new Error(`${r.status} ${j.error || ''}`), { login: r.status === 401 || r.status === 403 });
  return j;
}
export const getDoc = (project, name) => call('/posts', { op: 'get', project, name });
const putDoc = (name, doc) => call('/posts', { op: 'put', project: 'hiyoko', name, doc });
export const getOpen = (path) => path === '/book' ? readBook().then((r) => { if (!r.book) throw new Error(path + ' ' + r.status); return r.book; }) : fetch(API + path, { cache: 'no-store' }).then((r) => { if (!r.ok) throw new Error(path + ' ' + r.status); return r.json(); });
// 同じブラウザで少し前に書いた中身（読み直しが古いときに合わせる）
const lastOf = (name) => { try { const v = JSON.parse(localStorage.getItem(LAST) || 'null'); return v && v.name === name && Date.now() - v.at < 3e5 ? v.days : []; } catch { return []; } };
export async function month(p, m) { const name = C.docName(p, m), d = await getDoc('hiyoko', name); return C.mergeDays(d?.days, lastOf(name)); }
const idParts = (id) => { const x = /^(\d{4}-\d{2})-\d{2}_([a-z]+)_/.exec(id || ''); if (!x || !C.PROJ[x[2]]) throw new Error('id: ' + id); return { m: x[1], p: x[2] }; };
// 読む→直す→書く→読み直して確かめる。同じブラウザのほかのタブとは順番に（Web Locks）
async function edit(p, m, id, fn) {
  const name = C.docName(p, m);
  const work = async () => {
    for (let i = 0; i < 3; i++) {
      const days = await month(p, m), old = days.flatMap((d) => d.acts).find((x) => x.id === id), e = fn(old);
      if (e === old) return e;
      e.upd = new Date().toISOString();
      const next = C.mergeDays(days, [{ acts: [e] }]);
      await putDoc(name, { sns: name.split('-')[0], month: m, title: `${C.PROJ[p]} AIの作業記録 ${m}`, days: next });
      const back = await getDoc('hiyoko', name), got = C.mergeDays(back?.days).flatMap((d) => d.acts).find((x) => x.id === id);
      try { localStorage.setItem(LAST, JSON.stringify({ name, at: Date.now(), days: next })); } catch {}
      if (got && C.stamp(got) >= C.stamp(e)) { document.dispatchEvent(new CustomEvent('ailog-changed')); return e; }
      await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
    }
    throw new Error('保存を確かめられません。少し待って、同じ id でもう一度: ' + id);
  };
  return navigator.locks ? navigator.locks.request('ailog', work) : work();
}
export const urlOf = (id) => `${location.origin}/remitech/owner/ai/#e=${id}`;
export async function add(entry) {
  const e = C.clean(entry || {}); C.assertFull(e);
  const { m, p } = idParts(e.id);
  await edit(p, m, e.id, (old) => { if (old) throw new Error('同じ id があります。直すときは aiLog.fix: ' + e.id); return e; }).catch((err) => { if (!/同じ id/.test(err.message)) err.message += ' / id ' + e.id; throw err; });
  return { ok: true, id: e.id, url: urlOf(e.id) };
}
export async function fix(id, patch) {
  const { m, p } = idParts(id);
  await edit(p, m, id, (old) => { if (!old) throw new Error('ありません: ' + id); return C.amend(old, patch || {}); });
  return { ok: true, id, url: urlOf(id) };
}
export const setCheck = (id, st, note) => { const { m, p } = idParts(id); return edit(p, m, id, (old) => { if (!old) throw new Error('ありません: ' + id); return C.confirm(old, st, note); }); };
export async function feedback(p, kind, months = 2) {
  const ms = []; let [y, m] = C.kstDay().split('-').map(Number);
  for (let i = 0; i < months; i++) { ms.push(`${y}-${String(m).padStart(2, '0')}`); if (--m === 0) { m = 12; y--; } }
  const all = (await Promise.all((p ? [p] : Object.keys(C.PROJ)).flatMap((q) => ms.map((x) => month(q, x))))).flat().flatMap((d) => d.acts);
  return all.filter((e) => (!kind || e.kind === kind) && [e.hc, ...(e.hl || [])].some((h) => h && (h.st === 'ng' || h.note)))
    .map((e) => ({ id: e.id, p: e.p, kind: e.kind, title: e.title, now: e.hc?.st || '', notes: [...(e.hl || []), e.hc].filter((h) => h && (h.note || h.st === 'ng')).map((h) => ({ st: h.st, note: h.note || '', at: h.at })) }));
}
// 仕組みができる前からあった印。これより後で、記録のないものを「記録もれ」と出す
export async function base() { const d = await getDoc('hiyoko', C.BASE_DOC); return d?.base ? new Set(d.base) : null; }
export async function setBase() {
  if (await base()) throw new Error('もうあります（作りなおさない）');
  const [book, chores] = await Promise.all([getOpen('/book'), getOpen('/chores')]), none = new Set();
  const keys = [...C.boardKeys(book), ...C.fromReplies(chores, book, none, null).map((e) => e.id)];
  await putDoc(C.BASE_DOC, { sns: 'aisite', month: '0000-00', title: 'AIの作業記録 はじめる前の印', days: [], base: keys, at: new Date().toISOString() });
  return { ok: true, n: keys.length };
}
window.aiLog = { add, fix, feedback, setBase, url: urlOf, get: async (id) => { const { m, p } = idParts(id); return (await month(p, m)).flatMap((d) => d.acts).find((x) => x.id === id) || null; } };
