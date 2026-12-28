// AIの作業記録の中身（見た目・通信なし。テスト tests/ai-log.test.mjs）
// 2026-12-24 remitech「AIが何を見て、何を判断し、どのような操作を行ったのかを、人間が確認・監督できる仕組みです」「操作履歴、判断理由、実行結果を確認できるように」
//
// 1件の形：
//   { id, p, kind, ch?, at, end?, title, ask:{ t, by?, url? },          … いつ・どのアカウントで・何を・誰の頼みで
//     saw:[{ t, url? }],                                                … 見たもの
//     picks:[{ t, act:'pick'|'skip', why, url? }],                       … 判断（選んだ・見送った）と理由
//     ops:[{ t, url?, at?, ok? }],                                       … 行った操作（ok:false＝失敗した操作）
//     res:{ st:'run'|'ok'|'part'|'ng', t, check, url? },                 … 結果と、どう確かめたか
//     open?:[文], keys?:[鍵], thread?:{ t, url }, by:'ai', src:'live'|'back', rec, rev?:[{ at, was }], hc?:{ st, note?, at }, hl?:[hc…] }
//   keys＝ほかの記録とのつながり。予約管理の枠 'ret|2026-12-26|X|09:00'、タスク 'task:2026-12-24|nacha|X|reply'
//   src 'back'＝あとから、残っている記録だけで写したもの。書いていない欄は画面で「記録なし」と出す（理由をあとから作らない）
export const PROJ = { hiyoko: 'HIYOKO', nacha: 'NACHA', reel: 'REEL', yuyu: 'YUYU', ret: 'RET', site: 'REMITECH' };
export const KINDS = { book: ['投稿の予約', '게시물 예약'], links: ['投稿リンク集め', '게시물 링크 모으기'], reply: ['リプライ', '답글'], record: ['数字などの記録', '숫자 등 기록'], like: ['いいね', '좋아요'], follow: ['フォロー', '팔로우'], unfollow: ['フォロー解除', '언팔로우'], make: ['文・画像・資料づくり', '글·이미지·자료 만들기'], site: ['サイトの変更', '사이트 변경'], other: ['そのほか', '기타'] };
export const RES = ['run', 'ok', 'part', 'ng'];
export const RUN_MS = 2 * 36e5;   // 「作業中」のまま2時間たったら「結果の記録なし」と見なす
export const BASE_DOC = 'aisite-0000-00';
export const docName = (p, month) => `ai${p}-${month}`;

export const kst = (ms) => new Date(ms + 9 * 36e5).toISOString();
export const kstDay = (ms = Date.now()) => kst(ms).slice(0, 10);
export const hm = (iso) => (iso && !Number.isNaN(Date.parse(iso)) ? kst(Date.parse(iso)).slice(11, 16) : '');
const S = (v, n) => String(v ?? '').trim().slice(0, n);
const U = (v) => { const u = S(v, 500); return /^https:\/\/[^\s"'<>]+$/i.test(u) ? u : ''; };
const arr = (v) => (Array.isArray(v) ? v : v === undefined || v === null || v === '' ? [] : [v]);
const obj = (v) => (v && typeof v === 'object' ? v : { t: v });
const put = (o, k, v) => { if (v !== '' && v !== undefined && v !== null) o[k] = v; return o; };
const isoOf = (v) => { const t = typeof v === 'number' ? v : Date.parse(v || ''); return Number.isNaN(t) ? '' : new Date(t).toISOString(); };

const line = (x) => { x = obj(x); const o = { t: S(x.t, 400) }; put(o, 'url', U(x.url)); return o.t || o.url ? o : null; };
const pick = (x) => { x = obj(x); const o = { t: S(x.t, 300), act: x.act === 'skip' ? 'skip' : 'pick' }; put(o, 'why', S(x.why, 800)); put(o, 'url', U(x.url)); return o.t || o.why ? o : null; };
const op = (x) => { const o = line(x); if (!o) return null; x = obj(x); put(o, 'at', isoOf(x.at)); if (x.ok === false) o.ok = false; return o; };
const res = (r) => { r = r && typeof r === 'object' ? r : {}; const o = { st: RES.includes(r.st) ? r.st : '' }; put(o, 't', S(r.t, 800)); put(o, 'check', S(r.check, 800)); put(o, 'url', U(r.url)); return o; };
const FIELDS = {
  kind: (v) => (KINDS[v] ? v : 'other'), ch: (v) => S(v, 20), title: (v) => S(v, 140), at: isoOf, end: isoOf,
  ask: (v) => { const l = line(v); if (!l) return ''; return put(l, 'by', S(obj(v).by, 60)); },
  saw: (v) => arr(v).map(line).filter(Boolean).slice(0, 60), picks: (v) => arr(v).map(pick).filter(Boolean).slice(0, 150), ops: (v) => arr(v).map(op).filter(Boolean).slice(0, 150),
  res, open: (v) => arr(v).map((x) => S(x, 400)).filter(Boolean).slice(0, 20), keys: (v) => arr(v).map((x) => S(x, 100)).filter(Boolean).slice(0, 100),
  thread: (v) => line(v) || '',
};
export function clean(e, now = Date.now()) {
  const o = { p: PROJ[e.p] ? e.p : '' };
  for (const [k, f] of Object.entries(FIELDS)) { const v = f(e[k]); if (Array.isArray(v) ? v.length : v) o[k] = v; }
  o.at = o.at || new Date(now).toISOString();
  o.by = 'ai'; o.src = e.src === 'back' ? 'back' : 'live'; o.rec = new Date(now).toISOString();
  o.id = /^\d{4}-\d{2}-\d{2}_[a-z]+_[\w-]{4,40}$/.test(e.id || '') ? e.id : `${kstDay(Date.parse(o.at))}_${o.p}_${kst(Date.parse(o.at)).slice(11, 19).replace(/:/g, '')}-${Math.random().toString(36).slice(2, 6).padEnd(4, '0')}`;
  return o;
}
// 足りない欄。live の記録は、これが空でないと保存しない。back は保存して「記録なし」と出す
export function missing(e) {
  const m = [], run = e.res?.st === 'run';
  if (!e.p) m.push('p'); if (!e.title) m.push('title'); if (!e.ask) m.push('ask');
  if (!e.saw?.length) m.push('saw');
  if (!e.picks?.length || e.picks.some((x) => !x.why)) m.push('why');
  if (!run && !e.ops?.length) m.push('ops');
  if (!e.res?.st || (!run && !e.res.t)) m.push('res'); if (!run && !e.res?.check) m.push('check');
  return m;
}
export const NEED = { p: 'p（プロジェクト）', title: 'title（何をしたか）', ask: 'ask（誰の頼み・どの決まりで）', saw: 'saw（見たもの）', why: 'picks（判断。1件ずつ why＝理由）', ops: 'ops（行った操作。何もしなかったなら「操作なし」と書く）', res: 'res.st と res.t（結果）', check: 'res.check（結果をどう確かめたか。確かめていなければ「確かめていない」と書く）' };
export function assertFull(e) {
  const m = missing(e), hard = e.src === 'back' ? m.filter((k) => k === 'p' || k === 'title') : m;
  if (hard.length) throw new Error('足りない欄: ' + hard.map((k) => NEED[k]).join(' / '));
}
// 直す：前の中身を rev に残す。「作業中」の記録を書き進めるだけのときは残さない。人の確認（hc）はここでは変えない
export function amend(old, patch, now = Date.now()) {
  const next = { ...old }, was = {};
  for (const [k, f] of Object.entries(FIELDS)) if (k in patch && k !== 'at') { const v = f(patch[k]); if (JSON.stringify(v) !== JSON.stringify(old[k] ?? (Array.isArray(v) ? [] : ''))) { was[k] = old[k] ?? null; next[k] = v; } }
  if (!Object.keys(was).length) return old;
  if (old.res?.st !== 'run') next.rev = [...(old.rev || []), { at: new Date(now).toISOString(), was }].slice(-20);
  assertFull(next);
  return next;
}
export function confirm(old, st, note, now = Date.now()) {
  const hc = st ? put({ st: st === 'ng' ? 'ng' : 'ok', at: new Date(now).toISOString() }, 'note', S(note, 800)) : null;
  const next = { ...old, hl: [...(old.hl || []), ...(old.hc ? [old.hc] : [])].slice(-20) };
  if (hc) next.hc = hc; else delete next.hc;
  return next;
}
// 2つの同じ月の文書を合わせる（同じ id は書いた時刻の新しいほう）。KV は書いた直後に古い中身が返ることがあるため
export const stamp = (e) => [e.rec, e.hc?.at, ...(e.hl || []).map((x) => x.at), ...(e.rev || []).map((x) => x.at), e.upd].filter(Boolean).sort().pop() || '';
export function mergeDays(a, b) {
  const m = new Map();
  for (const d of [...(a || []), ...(b || [])]) for (const e of d.acts || []) { const o = m.get(e.id); if (!o || stamp(e) > stamp(o)) m.set(e.id, e); }
  const days = new Map();
  for (const e of m.values()) { const d = e.id.slice(0, 10); if (!days.has(d)) days.set(d, []); days.get(d).push(e); }
  return [...days].sort(([x], [y]) => (x < y ? -1 : 1)).map(([date, acts]) => ({ date, acts: acts.sort((x, y) => (x.at < y.at ? -1 : 1)) }));
}

// ---- 予約管理・タスク・いいねの記録から出すもの（保存しない。見るたびに作る） ----
const owned = (v) => typeof v === 'string' && (v.startsWith('owner') || v.startsWith('role:'));
const memoLinks = (v) => String(v || '').split('\n').map((l) => { const i = l.lastIndexOf('|https://'), u = U(i < 0 ? l : l.slice(i + 1)); return u ? { t: (i < 0 ? '' : l.slice(0, i)).trim() || u, url: u } : null; }).filter(Boolean);
export const boardKey = /^(\w+)\|(\d{4}-\d{2}-\d{2})\|(\w+)\|(\d{2}:\d{2})$/;
// 予約管理の枠の状態：''（印なし）・tmp（仮チェック）・ok（人が確定）・post（投稿確認完了）・miss（投稿ミス）
export function boardState(book, key) {
  const m = book?.memos || {}, s = book?.slots?.[key];
  if (m['post|' + key] === 'miss') return 'miss'; if (m['post|' + key] === 'done') return 'post';
  if (!s?.scheduled || s.skip) return ''; return owned(m['ok|' + key]) ? 'ok' : 'tmp';
}
export const boardOkDay = (book, key) => (/\d{4}-\d{2}-\d{2}/.exec(book?.memos?.['ok|' + key] || '') || [''])[0];
const TMP_FROM = '2026-12-04';  // 仮チェックの決まりができた日
export function boardKeys(book) {
  const m = book?.memos || {}, out = new Set();
  for (const k of Object.keys(book?.slots || {})) { const x = boardKey.exec(k); if (x && x[2] >= TMP_FROM && PROJ[x[1]] && boardState(book, k) === 'tmp') out.add(k); }
  for (const [k, v] of Object.entries(m)) if (k.startsWith('go|') && v) { const b = k.slice(3), x = boardKey.exec(b); if (x && PROJ[x[1]] && boardState(book, b)) out.add(b); }
  return [...out].sort();
}
const der = (o) => ({ by: 'ai', src: 'found', ...o });
export function fromBoard(book, covered, base) {
  return boardKeys(book).filter((k) => !covered.has(k)).map((k) => {
    const [, p, date, sns, time] = boardKey.exec(k), st = boardState(book, k), links = memoLinks(book.memos?.['go|' + k]);
    return der({ id: 'board:' + k, p, kind: 'book', ch: sns, at: '', day: '', post: `${date} ${time}`, keys: [k], from: 'board', links, res: { st: st === 'miss' ? 'ng' : '' }, gap: !!base && !base.has(k) });
  });
}
export function fromReplies(chores, book, covered, base) {
  const out = [];
  for (const [date, day] of Object.entries(chores?.done || {})) for (const id of Object.keys(day)) {
    if (!/^\w+\|\w+\|reply/.test(id)) continue;
    const v = book?.links?.[`rep:${date}|${id}`], url = U(typeof v === 'string' ? v : v?.url), tmp = !!day['ai:' + id];
    if (!url && !tmp) continue;   // AI がやったと分かる印（仮チェックか返信先のリンク）があるものだけ
    const key = `task:${date}|${id}`; if (covered.has(key)) continue;
    const [p, ch] = id.split('|'); if (!PROJ[p]) continue;
    const at = String(v?.at || '').split('|')[0] || chores.at?.[date]?.['ai:' + id] || chores.at?.[date]?.[id] || '';
    out.push(der({ id: key, p, kind: 'reply', ch, at, day: date, keys: [key], from: 'task', links: url ? [{ t: '', url }] : [], ok: !tmp, res: { st: '' }, gap: !!base && !base.has(key) }));
  }
  return out;
}
const accUrl = (ch, a) => { const k = String(a).replace(/^@/, ''); return ch === 'IG' ? `https://www.instagram.com/${encodeURIComponent(k)}/` : `https://x.com/${encodeURIComponent(k)}`; };
export function fromLikes(p, doc) {
  return (doc?.days || []).flatMap((d) => (d.rounds || []).filter((r) => r.by !== 'owner').map((r) => {
    const its = r.items || [], fol = its.some((x) => x.act !== 'like'), lk = its.some((x) => x.act !== 'follow');
    return der({ id: `like:${p}:${r.id}`, p, kind: fol && !lk ? 'follow' : 'like', ch: r.ch, at: '', time: r.slot || '', rec: r.at, day: d.date, from: 'likes', n: its.length, fol: its.filter((x) => x.act !== 'like').length, strategy: r.strategy || '',
      picks: its.map((x) => ({ t: x.acct, act: 'pick', did: x.act, why: x.why || '', url: U(x.url) || accUrl(r.ch, x.acct), tag: x.tag || '', pred: x.pred, fb: x.res ? !!x.res.fb : null })),
      res: { st: '' }, known: its.filter((x) => x.res).length, fb: its.filter((x) => x.res?.fb).length, noWhy: its.filter((x) => !x.why).length });
  }));
}
export function fromUnfollow(p, doc, month) {
  const by = {};
  for (const ch of ['X', 'IG']) for (const e of Object.values(doc?.people?.[ch] || {})) if (e.state === 'gone' && (e.goneAt || '').startsWith(month)) (by[`${e.goneAt}|${ch}`] = by[`${e.goneAt}|${ch}`] || []).push(e);
  return Object.entries(by).map(([k, es]) => { const [day, ch] = k.split('|');
    const picks = es.map((e) => ({ t: e.acct, act: 'pick', did: 'unfollow', why: e.goneWhy || e.ana?.why || '', url: accUrl(ch, e.acct) }));
    return der({ id: `unf:${p}:${k}`, p, kind: 'unfollow', ch, at: '', day, from: 'fcheck', n: es.length, picks, res: { st: '' }, noWhy: picks.filter((x) => !x.why).length }); });
}

// ---- 見る側 ----
export const dayOf = (e) => (e.src === 'found' ? e.day : e.id.slice(0, 10));
// 人の確認：ok（確認した）・ng（問題あり）・again（確認のあとに AI が直した）・''（まだ）。予約管理で全部の枠が確定なら、二度押さなくてよいように ok と見なす
export function checked(e, book) {
  if (e.src === 'found') { if (e.from === 'task') return e.ok ? 'ok' : ''; if (e.from !== 'board') return 'na'; const s = boardState(book, e.keys[0]); return s === 'ok' || s === 'post' ? 'ok' : s === 'miss' ? 'ng' : ''; }
  if (e.hc) return (e.rev || []).some((r) => r.at > e.hc.at) ? 'again' : e.hc.st;
  const ks = (e.keys || []).filter((k) => boardKey.test(k)), st = ks.map((k) => boardState(book, k));
  if (st.includes('miss')) return 'ng';
  return ks.length && st.every((s) => s === 'ok' || s === 'post') ? 'ok' : '';
}
export function result(e, now = Date.now()) {
  const st = e.res?.st || ''; if (st === 'run') return now - Date.parse(e.upd || e.rec) > RUN_MS ? 'lost' : 'run';
  return st || 'none';
}
