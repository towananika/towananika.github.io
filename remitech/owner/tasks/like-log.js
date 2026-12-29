// いいね分析・予測・記録（2026-12-11 remitech「良いね分析と予測タブ」「いいね記録は投稿生成編集削除など機能をいれる」）
// いいね・フォローした相手ごとに、フォローバックしてくれる予想確率（pred）と理由を記録し、
// あとで結果（フォロー返し・いいね返し）を入れて、フォロー返し率と予測の当たり具合を出す。
//
// 置き場所：ハブの /posts（KV）。プロジェクトごと・月ごとの文書 likes-YYYY-MM（投稿管理と同じ口。公開リポジトリには置かない）。
//   { sns:'likes', month:'2026-12', title, days:[{ date:'2026-12-11', rounds:[{ id, ch:'X'|'IG', slot:'13:00', strategy, by, at,
//       items:[{ acct:'@abc', act:'like'|'follow'|'both', tag, post, url, pred:0..100, why, rs?:['notif',…], tf?, tg?, age?, bot?, w7?:{ at, by, react? }, res?:{ fb, lb, cm?, at, by, early? }, lg?, via?, rx?:{ 日:{like,reply,…} } }] }] }], seen?:{ X:[[どの日の分から, 読んだ日]], IG:[…] } }
//   lg＝相手の言語、via＝見つけ方、rx＝こちらへの反応（日ごと）、seen＝通知を読んだ期間（2026-12-28、react-core.js）
//   pk＝おすすめから選んだ（top 点数順／lot くじ）、ps＝そのときの点。文書の picks:{ X:{ 相手:[日, pk, ps] } } はおすすめした一覧で、add が3日以内なら自動で写す（2026-12-28、pick-core.js）
//   aud＝いいねした時点の相手の分け方：なし＝新規、'fol'＝フォロー中（うちだけ）、'mut'＝相互フォロー、'fan'＝そのほかのフォロワー（2026-12-29、fan-core.js）。フォローが返る率・点数・予測には入れない
//   rs＝フォローしたときの判断、tf/tg＝相手のフォロワー数/フォロー数、age＝投稿から何時間（2026-12-17、odds-core.js）
import { tr } from '/remitech/owner/owner-nav.js?v=17';
import { notFollowing, UNF_DAYS, FOLLOW_DAYS, needCheck, dayResult, settled, KINDS, cleanJudge, cleanRx, rxCount, rxMax, plusDays, MIN_N, model as oddsModel, predict as oddsPredict, fmtPct, showPct, wilson } from './odds-core.js?v=21';
import { RX_WIN, cleanWho, addSeen, people, reactStats, split, sizeOf, ratioOf, LANGS, VIAS, SIZES } from './react-core.js?v=4';
import { LEARN_N, CMP_MIN, pickModel, topTraits, choose, cleanPick, compare, backN } from './pick-core.js?v=4';
import { isFol, isOurs, audAt, markFans, fanShare, folShare, pickFans, pickFols, weave, countOn, growth, FAN_WEEKS } from './fan-core.js?v=4';
import { makeJudge, WHO, numsOf, oddsWord } from './judge.js?v=25';

const C = window.PostsCore;
C.setToken(() => (window.triToken ? window.triToken() : ''));
export const PROJ = { hiyoko: 'HIYOKO', nacha: 'NACHA', reel: 'REEL', yuyu: 'Yuyu Kannondo', ret: 'RET' };
export const CHECK_DAYS = 7;  // いいねだけの相手
const PAGE_PER = 50;  // フォローの「新規」の1ページの人数（「一覧」と同じ）
export { UNF_DAYS, FOLLOW_DAYS };  // フォローした相手（act follow/both）は7日で返したかを見て、14日で解除の判断と答え合わせ
const PICK_DAYS = 3;  // おすすめした日から何日以内に押した分を、おすすめの結果として数えるか
const isFolAct = (act) => act === 'follow' || act === 'both';
const ACTS = ['like', 'follow', 'both'];
export const kstDay = (ms = Date.now()) => new Date(ms + 9 * 36e5).toISOString().slice(0, 10);
// 確認の日が来て、まだ見ていないか（フォローした相手は7日と14日の2回）
export const isDue = (date, it) => (isOurs(it) ? false : isFolAct(it.act) ? needCheck(it, kstDay(), date) : !it.res && date <= kstDay(Date.now() - CHECK_DAYS * 864e5));
export const prevMonth = (ym) => { const [y, m] = ym.split('-').map(Number); return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, '0')}`; };
const keyOf = (a) => String(a || '').trim().replace(/^@/, '').toLowerCase();
export const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const md = (d) => +d.slice(5, 7) + '/' + +d.slice(8);
export const pct = (a, b) => (b ? Math.round((a / b) * 100) : null);
export const rate = (a, b) => (b ? `<b>${pct(a, b)}%</b> <small>${a}/${b}</small>` : '<small>—</small>');
export const chName = (p, ch) => `${PROJ[p] || p} ${ch}`;
export const profUrl = (ch, a) => { const k = String(a).trim().replace(/^@/, ''); return /^https?:/.test(k) ? k : ch === 'IG' ? 'https://www.instagram.com/' + encodeURIComponent(k) + '/' : 'https://x.com/' + encodeURIComponent(k); };
const CHORE_API = (() => { try { return localStorage.getItem('remitech-chore-api') || 'https://remitech-chores.jaykim-can.workers.dev/chores'; } catch { return 'https://remitech-chores.jaykim-can.workers.dev/chores'; } })();

// ---- 読み書き ----
export async function get(p, month) {
  if (!PROJ[p]) throw new Error('project: ' + p);
  if (!/^\d{4}-\d{2}$/.test(month || '')) throw new Error('month: YYYY-MM');
  const j = await C.get(p, 'likes-' + month);
  if (j.status === 404) return { sns: 'likes', month, title: `${PROJ[p]} いいね分析 ${month}`, days: [] };
  if (j.status !== 200) throw new Error('read ' + j.status + ' ' + (j.error || ''));
  delete j.status; j.days = Array.isArray(j.days) ? j.days : []; return markFans(j);
}
async function put(p, doc) {
  const r = await C.put(p, doc);
  if (r.status !== 200) throw new Error('save ' + r.status + ' ' + (r.error || ''));
  CACHE = null;
  document.dispatchEvent(new CustomEvent('likelog-changed'));
  return r;
}
const dayOf = (doc, date, make) => {
  let d = doc.days.find((x) => x.date === date);
  if (!d && make) { d = { date, rounds: [] }; doc.days.push(d); doc.days.sort((a, b) => (a.date < b.date ? -1 : 1)); }
  if (d) d.rounds = d.rounds || [];
  return d;
};
const cleanRes = (r, by) => ({ fb: !!r.fb, lb: !!r.lb, ...(r.cm ? { cm: true } : {}), at: r.at || new Date().toISOString(), by: by || r.by || 'ai', ...(r.early ? { early: String(r.early).slice(0, 10) } : {}), ...(r.note ? { note: String(r.note).slice(0, 200) } : {}) });
// 7日の確認で返していなかった記録（react＝反応はあった）。14日の答え合わせで res が入る
const cleanW7 = (w, by) => ({ at: w.at || new Date().toISOString(), by: by || w.by || 'ai', ...(w.react ? { react: true } : {}) });
// いいね・フォローした時刻（2026-12-17 remitech「いいねまたはフォローした時間を作業別に記録しておこう」）。lt＝いいね、ft＝フォロー。ISO で持つ。'13:05' なら date の韓国時間
const isoAt = (v, date) => {
  if (!v) return null;
  const m = /^(\d{1,2}):(\d{2})$/.exec(String(v).trim());
  const t = m && date ? Date.parse(`${date}T${m[1].padStart(2, '0')}:${m[2]}:00+09:00`) : Date.parse(v);
  return Number.isNaN(t) ? null : new Date(t).toISOString();
};
export const hm = (iso) => (iso ? new Date(Date.parse(iso) + 9 * 36e5).toISOString().slice(11, 16) : '');
const cleanItem = (it, date) => {
  const acct = String(it.acct || it.account || '').trim().slice(0, 80);
  if (!acct) return null;
  const pred = it.pred === undefined || it.pred === null || it.pred === '' ? null : Math.max(0, Math.min(100, Math.round(+it.pred)));
  const o = { acct, act: ACTS.includes(it.act) ? it.act : 'like' };
  for (const k of ['tag', 'post', 'url', 'why', 'note']) if (it[k]) o[k] = String(it[k]).slice(0, 300);
  if (o.tag) o.tag = o.tag.replace(/^#/, '');
  if (pred !== null && !Number.isNaN(pred)) o.pred = pred;
  Object.assign(o, cleanJudge(it), cleanWho(it), cleanPick(it));
  if (it.rx && typeof it.rx === 'object' && Object.keys(it.rx).length) o.rx = it.rx;
  for (const k of ['lt', 'ft']) { const v = isoAt(it[k], date || it._date); if (v) o[k] = v; }
  if (isOurs(it)) { o.aud = it.aud; o.act = 'like'; delete o.pk; delete o.ps; }   // フォローを返した分は followCheck.add へ
  if (it.bot) o.bot = true;   // BOTかも（14日後に返していなければ優先して解除）
  if (it.w7) o.w7 = cleanW7(it.w7);
  if (it.res) o.res = cleanRes(it.res, it.res.by);
  return o;
};

export async function add(p, round) {
  const date = round.date || kstDay();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('date: YYYY-MM-DD');
  const ch = round.ch === 'IG' ? 'IG' : 'X', slot = /^\d{1,2}:\d{2}$/.test(round.slot || '') ? round.slot.padStart(5, '0') : '';
  // 見込み（est）がなければ、記録したときの見込みを入れる（あとで予想と実際を比べる。2026-12-17）
  let pm = null;
  if ((round.items || []).some((it) => it && it.est === undefined)) { try { pm = predModel(await ensureCache()); } catch {} }
  const items = (round.items || []).map((it) => (it && it.est === undefined && !isOurs(it) && pm ? { ...it, est: fmtPct(oddsPredict(pm, { ...it, ...numsOf(it), p, ch, date, act: ['like', 'follow', 'both'].includes(it.act) ? it.act : 'like', _new: true }).p) } : it))
    .map((it) => { if (!it) return it; const a = ['like', 'follow', 'both'].includes(it.act) ? it.act : 'like', now = new Date().toISOString(), today = date === kstDay();
      // 時刻がなければ、今日の記録は今の時刻を作業ごとに入れる（いいね→lt、フォロー→ft、両方→両方）
      return { ...it, lt: it.lt || (today && a !== 'follow' ? now : undefined), ft: it.ft || (today && a !== 'like' ? now : undefined) }; })
    .map((it) => cleanItem(it, date)).filter(Boolean);
  if (!items.length) throw new Error('items: empty');
  const doc = await get(p, date.slice(0, 7)), day = dayOf(doc, date, true);
  // おすすめ（suggest）から3日以内の相手なら、点数順かくじかの印を写す
  const from = plusDays(date, -PICK_DAYS), pdocs = from.slice(0, 7) < date.slice(0, 7) ? [await get(p, from.slice(0, 7)), doc] : [doc];
  const picks = Object.assign({}, ...pdocs.map((d) => d.picks?.[ch] || {}));
  for (const it of items) { const k = picks[keyOf(it.acct)]; if (!it.pk && !isOurs(it) && k && k[0] >= from && k[0] <= date) Object.assign(it, ['fan', 'fol', 'mut'].includes(k[1]) ? (it.act === 'like' ? { aud: k[1] } : {}) : cleanPick({ pk: k[1], ps: k[2] })); if (isOurs(it)) delete it.est; }
  // 解除して90日たっていない相手はフォローとして入れない（follow-check.js の holds）。「両方」はいいねだけにする。もうその日の記録にある相手は止めない
  const had = new Set(day.rounds.flatMap((x) => (x.ch === ch ? x.items || [] : [])).filter((x) => isFolAct(x.act)).map((x) => keyOf(x.acct)));
  const fol = items.filter((x) => isFolAct(x.act) && !had.has(keyOf(x.acct))).map((x) => x.acct);
  const FC = fol.length ? window.followCheck || await import('./follow-check.js?v=49') : null, hold = FC ? await FC.holds(p, ch, fol, date) : [];
  if (hold.length) {
    const no = new Set(hold.map((x) => keyOf(x.acct)));
    for (let i = items.length - 1; i >= 0; i--) if (no.has(keyOf(items[i].acct))) { if (items[i].act === 'both') { items[i].act = 'like'; delete items[i].ft; } else if (items[i].act === 'follow') items.splice(i, 1); }
    if (!items.length) throw new Error(FC.holdMsg(hold));
  }
  const id = round.id || `${date}-${ch}-${slot || 'x'}${round.strategy ? '-' + keyOf(round.strategy).replace(/[^a-z0-9぀-ヿ一-鿿]+/g, '').slice(0, 20) : ''}`;
  let r = day.rounds.find((x) => x.id === id), added = 0;
  if (!r) { r = { id, ch, slot, strategy: String(round.strategy || '').slice(0, 120), by: round.by || 'ai', at: new Date().toISOString(), items: [] }; day.rounds.push(r); }
  for (const it of items) { const i = r.items.findIndex((x) => keyOf(x.acct) === keyOf(it.acct)); if (i < 0) { r.items.push(it); added++; } else { const o = r.items[i]; r.items[i] = { ...o, ...it, ...(o.lt ? { lt: o.lt } : {}), ...(o.ft ? { ft: o.ft } : {}), res: it.res || o.res }; } }
  await put(p, doc);
  redrawVisible();
  return { ok: true, id, added, total: r.items.length, ...(hold.length ? { hold } : {}) };
}

export async function results(p, date, map, by) {
  const doc = await get(p, date.slice(0, 7)), day = dayOf(doc, date, false);
  if (!day) throw new Error('no records on ' + date);
  const want = {}; for (const [a, v] of Object.entries(map || {})) want[keyOf(a)] = v;
  const hit = new Set();
  for (const r of day.rounds) for (const it of r.items || []) { const v = want[keyOf(it.acct)]; if (v === undefined) continue; hit.add(keyOf(it.acct)); if (v === null) { delete it.res; delete it.w7; } else it.res = cleanRes(v, by); }
  if (!hit.size) throw new Error('not found: ' + Object.keys(want).join(', '));
  await put(p, doc);
  redrawVisible();
  return { ok: true, updated: hit.size, missing: Object.keys(want).filter((k) => !hit.has(k)) };
}
// フォローした相手の確認を入れる：map = { '@a': true（返した）|'react'（反応だけ）|false（どちらもない）|null（取り消し） }。7日の確認か14日の答えかは日付で決まる
export async function folResults(p, date, map, by, extra = {}) {
  const doc = await get(p, date.slice(0, 7)), day = dayOf(doc, date, false);
  if (!day) throw new Error('no records on ' + date);
  const want = {}; for (const [a, v] of Object.entries(map || {})) want[keyOf(a)] = v;
  let n = 0;
  for (const r of day.rounds) for (const it of r.items || []) {
    const v = want[keyOf(it.acct)]; if (v === undefined || !isFolAct(it.act)) continue;
    if (v === null) { delete it.res; delete it.w7; n++; continue; }
    const d = dayResult(it, v, kstDay(), date);
    if (!d) throw new Error(tr(`「返さない」は、フォローした日から${UNF_DAYS}日たってから`, `"맞팔 없음"은 팔로우한 날부터 ${UNF_DAYS}일이 지난 뒤에`));
    if (d.res) it.res = cleanRes({ ...d.res, ...extra }, by); else { delete it.res; it.w7 = cleanW7({ ...d.w7, at: extra.at }, by); }
    n++;
  }
  if (!n) throw new Error('not found: ' + Object.keys(want).join(', '));
  await put(p, doc);
  redrawVisible();
  return { ok: true, updated: n };
}
// 相手の種類（個人・ビジネス）をまとめて付ける（1回の保存）：month='YYYY-MM'、map = { '@a': 'person'|'biz'|'' }。その月のフォローの記録すべてに入る
export async function setKinds(p, month, map) {
  const doc = await get(p, month), want = {}; for (const [a, v] of Object.entries(map || {})) want[keyOf(a)] = v;
  const hit = new Set();
  for (const d of doc.days || []) for (const r of d.rounds || []) for (const it of r.items || []) {
    const v = want[keyOf(it.acct)]; if (v === undefined || !isFolAct(it.act)) continue;
    if (KINDS.includes(v)) it.kd = v; else delete it.kd;
    hit.add(keyOf(it.acct));
  }
  if (hit.size) { await put(p, doc); redrawVisible(); }
  return { ok: true, updated: hit.size, missing: Object.keys(want).filter((k) => !hit.has(k)) };
}
// ---- 反応の記録（2026-12-28 本人「良いねバックまたは良い反応、コメント、フォローしてくれるなどアクションをくれればいい。それが優先」） ----
// 通知・お知らせで見た反応を、いちばん近いいいね・フォローの記録に入れる。ふだんは followCheck.reacts から呼ばれる（フォロー管理にいない相手の分も残る）
// map = { '@a': {like:1}, '@b': {comment:1} }。だれも反応していなくても {} で呼ぶ：「読んだ」ことが残り、反応なしと言えるようになる
// o.from＝どの日の分から読んだか。なければ、前に読んだ日から（はじめてなら、その日だけ）
const twoMonths = async (p, date) => { const m = date.slice(0, 7); return [await get(p, m), await get(p, prevMonth(m))]; };
const eachItem = function* (docs, ch) { for (const doc of docs) for (const d of doc.days || []) for (const r of d.rounds || []) if (r.ch === ch) for (const it of r.items || []) yield { doc, date: d.date, it }; };
const RX_KEEP = 30;   // これより前のいいねへの反応とは見ない
export async function reactsLike(p, ch, map, o = {}) {
  ch = ch === 'IG' ? 'IG' : 'X';
  const date = /^\d{4}-\d{2}-\d{2}$/.test(o.date || '') ? o.date : kstDay(), want = {};
  for (const [a, v] of Object.entries(map || {})) { const rx = cleanRx(ch, v); if (rxCount(rx)) want[keyOf(a)] = rx; }
  const docs = await twoMonths(p, date), hit = {}, touched = new Set([docs[0]]);
  for (const x of eachItem(docs, ch)) { const k = keyOf(x.it.acct); if (want[k] && x.date <= date && x.date > plusDays(date, -RX_KEEP) && (!hit[k] || x.date >= hit[k].date)) hit[k] = x; }
  for (const [k, x] of Object.entries(hit)) { x.it.rx = { ...x.it.rx, [date]: rxMax(x.it.rx?.[date], want[k]) }; touched.add(x.doc); }
  const last = docs.flatMap((d) => d.seen?.[ch] || []).map((s) => s[1]).filter((d) => d <= date).sort().pop();
  const from = /^\d{4}-\d{2}-\d{2}$/.test(o.from || '') && o.from <= date ? o.from : last || date;
  docs[0].seen = { ...docs[0].seen, [ch]: addSeen(docs[0].seen?.[ch], from, date) };
  for (const d of touched) await put(p, d);
  redrawVisible();
  return { ok: true, liked: Object.keys(hit).length, from, date };
}
// いいねだけの相手がフォローしてくれた：フォロー管理に「フォローバック」で入れた人と照らして、いいねの記録に「返した」を入れる（followCheck.add から）
export async function followsLike(p, ch, accts, date) {
  const want = new Set((accts || []).map(keyOf)), docs = await twoMonths(p, date), touched = new Set(); let n = 0;
  for (const { doc, date: d, it } of eachItem(docs, ch)) {
    if (isOurs(it) || it.act !== 'like' || !want.has(keyOf(it.acct)) || it.res?.fb || d > date || d <= plusDays(date, -RX_KEEP)) continue;
    const end = plusDays(d, CHECK_DAYS);   // 7日の日が来るまで率に入れない（返した人だけ先に入ると高く出る）
    it.res = cleanRes({ fb: true, lb: !!it.res?.lb || rxCount(it.rx?.[date]) > 0, note: 'follow-back', ...(end > date ? { early: end } : {}) }, 'ai');
    touched.add(doc); n++;
  }
  for (const d of touched) await put(p, d);
  return n;
}
// いいねだけの相手の答え合わせ：フォロワー一覧（全員分）と照らし、7日たった人の「返した・返していない」をまとめて入れる（followLog.checkDue から）
// before(acct, いいねした日)＝いいねの前からフォローしてくれていたか。その人は「いいねで返した」に数えないので入れない
export async function checkLikes(p, ch, followers, { date = kstDay(), at, before = () => false } = {}) {
  const F = new Set((followers || []).map(keyOf)), docs = await twoMonths(p, date), touched = new Set(), fol = new Set(), out = { checked: 0, back: 0 };
  for (const { it } of eachItem(docs, ch)) if (isFolAct(it.act)) fol.add(keyOf(it.acct));
  for (const { doc, date: d, it } of eachItem(docs, ch)) {
    if (isOurs(it) || it.act !== 'like' || it.res || fol.has(keyOf(it.acct)) || d > plusDays(date, -CHECK_DAYS) || before(it.acct, d)) continue;
    const fb = F.has(keyOf(it.acct));
    it.res = cleanRes({ fb, lb: Object.values(it.rx || {}).some(rxCount), at, note: 'followers-list' }, 'ai');
    touched.add(doc); out.checked++; if (fb) out.back++;
  }
  for (const d of touched) await put(p, d);
  if (touched.size) redrawVisible();
  return out;
}
// 相手の言語・見つけ方をあとからまとめて付ける：map = { '@a': { lg:'ja', via:'tag' } }
export async function setWho(p, month, map) {
  const doc = await get(p, month), want = {}; for (const [a, v] of Object.entries(map || {})) want[keyOf(a)] = v || {};
  let n = 0;
  for (const d of doc.days || []) for (const r of d.rounds || []) for (const it of r.items || []) {
    const v = want[keyOf(it.acct)]; if (!v) continue;
    const c = cleanWho({ ...it, ...v }); delete it.lg; delete it.via; Object.assign(it, c); n++;
  }
  if (n) { await put(p, doc); redrawVisible(); }
  return { ok: true, updated: n };
}
const result = (p, date, acct, res, by) => results(p, date, { [acct]: res }, by);

export async function updateItem(p, date, roundId, index, patch) {
  const doc = await get(p, date.slice(0, 7)), day = dayOf(doc, date, false);
  const r = day?.rounds?.find((x) => x.id === roundId);
  if (!r || !r.items || !r.items[index]) throw new Error('item not found');
  const cur = r.items[index];
  const merged = cleanItem({ ...cur, ...patch, res: patch.res !== undefined ? patch.res : cur.res }, date);
  if (!merged) throw new Error('acct required');
  r.items[index] = merged;
  await put(p, doc);
  redrawVisible();
  return { ok: true, item: merged };
}

export async function deleteItem(p, date, roundId, index) {
  const doc = await get(p, date.slice(0, 7)), day = dayOf(doc, date, false);
  const rIdx = day?.rounds?.findIndex((x) => x.id === roundId) ?? -1;
  if (rIdx < 0 || !day.rounds[rIdx].items?.[index]) throw new Error('item not found');
  day.rounds[rIdx].items.splice(index, 1);
  if (!day.rounds[rIdx].items.length) day.rounds.splice(rIdx, 1);
  if (!day.rounds.length) doc.days = doc.days.filter((x) => x.date !== date);
  await put(p, doc);
  redrawVisible();
  return { ok: true };
}

export async function updateRound(p, date, roundId, patch) {
  const doc = await get(p, date.slice(0, 7)), day = dayOf(doc, date, false);
  const rIdx = day?.rounds?.findIndex((x) => x.id === roundId) ?? -1;
  if (rIdx < 0) throw new Error('round not found');
  const r = day.rounds[rIdx];
  const newDate = patch.date && /^\d{4}-\d{2}-\d{2}$/.test(patch.date) ? patch.date : date;
  const ch = patch.ch === 'IG' ? 'IG' : patch.ch === 'X' ? 'X' : r.ch;
  const slot = patch.slot !== undefined ? (/^\d{1,2}:\d{2}$/.test(patch.slot) ? patch.slot.padStart(5, '0') : '') : r.slot;
  const strategy = patch.strategy !== undefined ? String(patch.strategy).slice(0, 120) : r.strategy;
  const updated = { ...r, ch, slot, strategy };
  if (newDate === date) {
    day.rounds[rIdx] = updated;
    await put(p, doc);
  } else {
    day.rounds.splice(rIdx, 1);
    if (!day.rounds.length) doc.days = doc.days.filter((x) => x.date !== date);
    if (newDate.slice(0, 7) === date.slice(0, 7)) {
      dayOf(doc, newDate, true).rounds.push(updated);
      await put(p, doc);
    } else {
      await put(p, doc);
      const doc2 = await get(p, newDate.slice(0, 7));
      dayOf(doc2, newDate, true).rounds.push(updated);
      await put(p, doc2);
    }
  }
  redrawVisible();
  return { ok: true };
}

export async function deleteRound(p, date, roundId) {
  const doc = await get(p, date.slice(0, 7)), day = dayOf(doc, date, false);
  const rIdx = day?.rounds?.findIndex((x) => x.id === roundId) ?? -1;
  if (rIdx < 0) throw new Error('round not found');
  day.rounds.splice(rIdx, 1);
  if (!day.rounds.length) doc.days = doc.days.filter((x) => x.date !== date);
  await put(p, doc);
  redrawVisible();
  return { ok: true };
}

window.likeLog = { add, result, results, get, updateItem, deleteItem, updateRound, deleteRound, folResults, reactsLike, setWho, CHECK_DAYS, UNF_DAYS, FOLLOW_DAYS };

// ---- 計算 ----
export function calcStats(items) {
  const total = items.length; items = items.filter((x) => !isOurs(x));   // n は全員、率は新規だけ
  const liked = items.filter((x) => x.act !== 'follow'), lc = liked.filter((x) => settled(x));
  const chk = items.filter((x) => settled(x)), eff = chk.filter((x) => x.res.fb || x.res.lb);
  const pr = chk.filter((x) => typeof x.pred === 'number'), hit = pr.filter((x) => (x.pred >= 50) === !!x.res.fb);
  const allPr = items.filter((x) => typeof x.pred === 'number');
  return {
    n: total, chk: chk.length, liked: liked.length, lchk: lc.length, lfb: lc.filter((x) => x.res.fb).length,
    fb: chk.filter((x) => x.res.fb).length,
    eff: eff.length, pr: pr.length, hit: hit.length,
    predAvg: allPr.length ? Math.round(allPr.reduce((s, x) => s + x.pred, 0) / allPr.length) : null,
    predChk: pr.length ? Math.round(pr.reduce((s, x) => s + x.pred, 0) / pr.length) : null,
  };
}
// フォロー管理（分け方を読むためだけ。loadAll で読む）
let REGS = {};
const audNow = (p, ch, date, it) => { const e = it.aud === 'fan' ? REGS[p]?.people?.[ch]?.[keyOf(it.acct)] : null; return audAt(it, date, e, notFollowing(e)); };
const withAud = (it, p, ch, date) => (it.aud === 'fan' ? { ...it, aud: audNow(p, ch, date, it) } : it);
const AUD_LB = () => ({ '': tr('新規', '신규'), fol: tr('フォロー中', '팔로우 중'), mut: tr('相互フォロー', '맞팔로우'), fan: tr('そのほか', '그 밖') });
function flat(docs) {
  const out = [];
  for (const [p, doc] of docs) for (const d of doc.days || []) for (const r of d.rounds || []) for (const it of r.items || [])
    out.push({ ...withAud(it, p, r.ch, d.date), p, date: d.date, ch: r.ch, slot: r.slot, strategy: r.strategy || '', round: r.id });
  return out;
}
const flatNew = (docs) => flat(docs).filter((x) => !isOurs(x));
export const groupBy = (items, fn) => {
  const m = new Map();
  for (const x of items) { const k = fn(x); if (!k) continue; if (!m.has(k)) m.set(k, []); m.get(k).push(x); }
  return [...m].map(([k, v]) => [k, calcStats(v)]).sort((a, b) => b[1].n - a[1].n);
};

// 見込みの計算に使う形（いいね・フォローの全部の記録。行動＝いいね／フォロー も判断の1つ）
export function predModel(docs) { if (!docs._pm) { const all = flatNew(docs); docs._pm = oddsModel(all, all); } return docs._pm; }
const LIKE_JUDGE = makeJudge({ mode: 'like', getModel: () => (CACHE ? predModel(CACHE) : null) });
// likeLog.predict('hiyoko', { ch:'X', act:'like', rs:['notif'], tf:800, tg:1200, age:20, acct:'@abc' }) → { pct, sure, used, base, checked }
window.likeLog.predict = async (p, it = {}) => {
  const m = predModel(await ensureCache()), ch = it.ch === 'IG' ? 'IG' : 'X';
  const r = oddsPredict(m, { ...it, ...numsOf(it), p, ch, act: ['like', 'follow', 'both'].includes(it.act) ? it.act : 'like', date: it.date || kstDay(), _new: true });
  return { pct: r.pct, sure: r.sure, used: r.used, base: fmtPct(m.p0), checked: m.n };
};

// アカウント別のおすすめ（2026-12-28 カードで「この案で始める」）：候補から20人を選び、点数順15人とくじ5人の印を付けて残す
// likeLog.suggest('nacha', 'IG', [{ acct:'@abc', tag:'chibiart', lg:'en', via:'tag', tf:800, tg:1200, … }], { n: 20 }) → { list:[{ …, pk:'top'|'lot', ps }], skip:[{ acct, why }], left }
// もううちをフォローしている人（follower）と、30日以内に記録した人（recent）は入れない。save: false で見るだけ
const seenIn = (docs) => (p, ch) => docs.filter(([q]) => q === p).flatMap(([, d]) => d.seen?.[ch] || []);
const learnDocs = (docs) => [...docs, ...(docs.old || [])];
const learnPeople = (docs) => { if (!docs._lp) { const l = learnDocs(docs); docs._lp = people(flatNew(l), seenIn(l)); } return docs._lp; };
const learnModel = (docs) => { if (!docs._lm) docs._lm = pickModel(learnPeople(docs)); return docs._lm; };
// fans＝お知らせで見えたフォロワー（最近いいね・コメントをくれた人、最近フォローしてくれた人。優先する順）。n 人のうち fanN 人（なければ fanShare）をここから選び、aud:'fan' を付けて新規の間に入れる
//   フォロー管理にいない人は、いまフォローしてくれていると確かめたら fol:true を付ける。足りない分は新規で埋める（合計は n のまま）。fanSkip の why：not-follower／gap（14日以内にいいね）／full
// fols＝うちがもうフォローしている人（見えた投稿から）。n 人のうち folN 人（なければ folShare＝1割）に aud:'fol' を付けて入れる。記録で分からない人は、うちがフォロー中と画面で確かめたら me:true。
//   もうフォロワーだと分かっている人は自動で fans の後ろへ、fans のうちまだ返していないフォロー中の人は fols の前へ回す。folSkip の why：not-following／cut（解除する人）／own／week／full
// うちがフォロー中の人の今：フォロー管理と、フォローした記録から
async function folState(p, ch, docs, FC, known) {
  const today = kstDay(), m = new Map(), gone = {};
  for (const e of await FC.list(p, ch)) { const k = keyOf(e.acct);
    if (e.state === 'gone') { gone[k] = e.goneAt || today; continue; }
    if (!known.has(k)) m.set(k, { st: e.state === 'cand' || FC.topOf(e) || FC.badsOf(e).length ? 'cut' : 'following', since: e.since || '' }); }
  for (const x of flat(learnDocs(docs))) { const k = keyOf(x.acct);
    if (x.p !== p || x.ch !== ch || !isFolAct(x.act) || known.has(k) || m.has(k) || (gone[k] && gone[k] >= x.date)) continue;
    const back = x.res?.fb, kept = x.res?.lb || x.res?.cm || x.w7?.react || Object.values(x.rx || {}).some(rxCount);
    m.set(k, { st: back ? 'follower' : !kept && x.date <= plusDays(today, -FOLLOW_DAYS) ? 'cut' : 'following', since: x.date }); }
  return (k) => (FC.isOwn('@' + k) ? { st: 'own' } : known.has(k) ? { st: 'follower' } : m.get(k) || { st: gone[k] ? 'cut' : '' });
}
window.likeLog.suggest = async (p, channel, cands, { n = 20, save = true, fans = [], fanN, fols = [], folN } = {}) => {
  if (!PROJ[p]) throw new Error('project: ' + p);
  const ch = channel === 'IG' ? 'IG' : 'X', docs = await ensureCache(true), today = kstDay();
  const FC = await import('./follow-check.js?v=49'), fol = new Set((await FC.list(p, ch)).filter((e) => (e.state === 'gone' ? !!e.fbAt : !notFollowing(e))).map((e) => keyOf(e.acct)));
  const recent = new Set(flat(docs).filter((x) => x.p === p && x.ch === ch && x.date > plusDays(today, -30)).map((x) => keyOf(x.acct)));
  const lastLike = {}; for (const x of flat(docs)) if (x.p === p && x.ch === ch && x.act !== 'follow' && x.date > (lastLike[keyOf(x.acct)] || '')) lastLike[keyOf(x.acct)] = x.date;
  const state = await folState(p, ch, docs, FC, fol), st = (c) => state(keyOf(c?.acct)).st;
  // fans・fols のどちらに入っていても、今の状態で分け直す。フォロワーの枠では、相互フォローを先に（その中では最近反応をくれた人を先に）
  const reg = (await FC.list(p, ch)).filter((e) => e.state !== 'gone'), inReg = new Set(reg.map((e) => keyOf(e.acct))), hot = new Set(reg.filter((e) => FC.reactedOf(e, today)).map((e) => keyOf(e.acct))), first = (l) => [...l.filter((c) => hot.has(keyOf(c.acct))), ...l.filter((c) => !hot.has(keyOf(c.acct)))], isBack = (c) => c?.fol === true || st(c) === 'follower';
  const mutual = (c) => isBack(c) && (c.me === true || inReg.has(keyOf(c.acct)) || ['follower', 'following'].includes(st(c)) && !fol.has(keyOf(c.acct)));
  const given = [...fans, ...fols], toFol = (c) => !isBack(c) && (st(c) === 'following' || c?.me === true || fols.includes(c));
  const fanAll = given.filter((c) => !toFol(c)).map((c) => (isBack(c) ? { ...c, fol: true } : c)), fanIn = [...first(fanAll.filter(mutual)), ...fanAll.filter((c) => !mutual(c))], muts = new Set(fanAll.filter(mutual).map((c) => keyOf(c.acct)));
  const folIn = given.filter(toFol);
  const F = pickFans(fanIn, { size: fanN ?? fanShare(p, ch, n), today, known: fol, last: (k) => lastLike[k] || '' });
  for (const c of F.list) if (muts.has(keyOf(c.acct))) c.aud = 'mut';
  const used = new Set(F.list.map((c) => keyOf(c.acct))), W = pickFols(folIn.filter((c) => !used.has(keyOf(c?.acct))), { size: Math.min(folN ?? folShare(n), n - F.list.length), today, state, last: (k) => lastLike[k] || '' });
  const ours = [...F.list, ...W.list], fanKeys = new Set([...fanIn.filter((c) => c?.fol === true), ...F.list].map((c) => keyOf(c.acct))), folKeys = new Set([...folIn.filter((c) => c?.me === true), ...W.list].map((c) => keyOf(c.acct)));
  const out = choose(learnModel(docs), p, ch, (cands || []).map((c) => ({ ...c, ...numsOf(c) })), { n: n - ours.length, skip: (k) => { const s = state(k).st;
    return fol.has(k) || fanKeys.has(k) || s === 'follower' ? 'follower' : folKeys.has(k) || s === 'following' ? 'following' : recent.has(k) ? 'recent' : ''; } });
  out.list = weave(weave(out.list, W.list), F.list); out.fans = F.list.length; out.fanSkip = F.skip; out.muts = F.list.filter((c) => c.aud === 'mut').length; out.fols = W.list.length; out.folSkip = W.skip;
  if (save && out.list.length) {
    const doc = await get(p, today.slice(0, 7)); doc.picks = doc.picks || {}; doc.picks[ch] = doc.picks[ch] || {};
    for (const c of out.list) doc.picks[ch][keyOf(c.acct)] = isOurs(c) ? [today, c.aud] : [today, c.pk, c.ps];
    await put(p, doc);
  }
  return out;
};

// ---- データ読み込み ----
let CACHE = null, LOG_FILTER = 'all', LOG_STATE = 'all', PENDING_ADD = null, busy = false;
let ROUNDN = 15;   // いいねの記録：はじめに見せる回の数。「前の回を見る」で30回ずつ
const LEARN_MONTHS = 6;
async function loadAll() {
  const m = kstDay().slice(0, 7), months = [m, prevMonth(m)], docs = [], old = docs.old = [];
  await Promise.all(Object.keys(PROJ).map(async (p) => {
    const l = await C.list(p);
    if (l.status === 401 || l.status === 403) throw Object.assign(new Error('login'), { login: true });
    const names = (l.list || []).map((x) => x.name).filter((n) => /^likes-\d{4}-\d{2}$/.test(n)).sort().slice(-LEARN_MONTHS);
    // 画面は今月と先月。それより前（old）は、おすすめの点数の計算だけに使う
    for (const n of names) (months.includes(n.slice(6)) ? docs : old).push([p, await get(p, n.slice(6))]);
  }));
  const j = (u) => fetch(u, { cache: 'no-cache' }).then((r) => r.json()).catch(() => null);
  const [kpi, ch, dn, tg] = await Promise.all([j('/remitech/kpi.json'), j('/remitech/chores.json'), fetch(CHORE_API, { cache: 'no-store' }).then((r) => r.json()).catch(() => null), j('/remitech/like-tags.json')]);
  docs.fx = { kpi, ch, done: (dn && dn.done) || {} };
  docs.tags = tg || {};
  const FC = await import('./follow-check.js?v=49');
  REGS = Object.fromEntries(await Promise.all(Object.keys(PROJ).map(async (p) => [p, await FC.getDoc(p).catch(() => null)])));
  return docs;
}

// ---- いいね作業 → フォロワー ----
const WEEKS = 8;
const addDays = (d, n) => kstDay(Date.parse(d + 'T00:00:00+09:00') + n * 864e5);
const mondayOf = (d) => { const wd = new Date(d + 'T00:00:00Z').getUTCDay(); return addDays(d, -((wd + 6) % 7)); };
function effect(fx, items, only) {
  if (!fx || !fx.ch) return [];
  const today = kstDay(), weeks = []; let w = mondayOf(today);
  for (let i = 0; i < WEEKS; i++) { weeks.unshift(w); w = addDays(w, -7); }
  const out = [];
  const lists = (fx.ch.lists || []).filter((li) => !li.kind && !li.title && (li.tasks || []).some((t) => /like\s*\d+/i.test(t.task)));
  for (const li of lists) {
    const p = li.channel, pf = li.platform === 'IG' ? 'IG' : 'X';
    if (only !== 'all' && only !== p) continue;
    const likeTasks = (li.tasks || []).map((t) => [t.id, +((/like\s*(\d+)/i.exec(t.task) || [])[1] || 0)]).filter((x) => x[1]);
    const likesOn = (d) => likeTasks.reduce((s, [id, n]) => s + (fx.done[d] && fx.done[d][id] ? n : 0), 0);
    const pts = (fx.kpi?.rows || []).filter((r) => r.channel === p && r.platform === pf && typeof r.followers === 'number').map((r) => [r.date, r.followers]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
    const valOn = (d) => {
      if (!pts.length || d < pts[0][0]) return null;
      let a = null; for (const x of pts) { if (x[0] === d) return x[1]; if (x[0] < d) a = x; else { const t0 = Date.parse(a[0]), t1 = Date.parse(x[0]); return a[1] + (x[1] - a[1]) * (Date.parse(d) - t0) / (t1 - t0); } }
      return null;
    };
    const last = pts.length ? pts[pts.length - 1][0] : '';
    const rows = weeks.map((m) => {
      const sun = addDays(m, 6), end = [sun, today, last].sort()[0], partial = end < sun;
      let likes = 0; for (let d = m; d <= [sun, today].sort()[0]; d = addDays(d, 1)) likes += likesOn(d);
      const v0 = valOn(addDays(m, -1)), v1 = end >= m ? valOn(end) : null;
      const gain = v0 === null || v1 === null ? null : Math.round(v1 - v0);
      const fb = items.filter((x) => x.p === p && x.ch === pf && !isOurs(x) && x.res && x.res.fb && x.date >= m && x.date <= sun).length;
      const est = gain !== null && !pts.some((x) => x[0] >= addDays(m, -1) && x[0] <= end && x[0] > addDays(m, -1));
      return { m, likes, gain, fb, partial, est };
    });
    if (!rows.some((r) => r.likes) && !pts.length) continue;
    out.push({ p, pf, rows, pts: pts.length });
  }
  return out;
}
function effectHtml(list) {
  if (!list.length) return '';
  const sign = (n) => (n > 0 ? '+' : n < 0 ? '−' : '±') + Math.abs(n);
  const avg = (a) => (a.length ? a.reduce((s, x) => s + x, 0) / a.length : null);
  const f1 = (n) => (n === null ? '—' : (n > 0 ? '+' : n < 0 ? '−' : '±') + Math.abs(Math.round(n * 10) / 10));
  return `<h3>${tr('いいね作業とフォロワーの増え方', '좋아요 작업과 팔로워 증가')}</h3><p class="when2">${tr(`週ごと（月曜はじまり、この${WEEKS}週）。いいね＝済みにした時間帯 × いまの回数（chores.json）の目安。フォロワー＝記録（KPI）の差。記録のない日は前後の数から線でつないで出す（記録のない週はうすく「≈」）。`, `주별(월요일 시작, 최근 ${WEEKS}주). 좋아요 = 완료한 시간대 × 현재 횟수(chores.json) 기준. 팔로워 = 기록(KPI)의 차이. 기록 없는 날은 앞뒤 숫자로 이어서 계산.`)}</p>` +
    list.map(({ p, pf, rows }) => {
      const full = rows.filter((r) => r.gain !== null && !r.partial), withL = full.filter((r) => r.likes > 0), noL = full.filter((r) => r.likes === 0);
      const likes = full.reduce((s, r) => s + r.likes, 0), gain = full.reduce((s, r) => s + r.gain, 0), fb = rows.reduce((s, r) => s + r.fb, 0);
      const per100 = likes ? (gain / likes) * 100 : null;
      const aW = avg(withL.map((r) => r.gain)), aN = avg(noL.map((r) => r.gain));
      const maxL = Math.max(1, ...rows.map((r) => r.likes)), maxG = Math.max(1, ...rows.map((r) => Math.abs(r.gain || 0)));
      const sum = `<p class="fxsum">${tr('いいね', '좋아요')} <b>${likes.toLocaleString()}</b>${tr('回', '회')} → ${tr('フォロワー', '팔로워')} <b>${full.length ? sign(gain) : '—'}</b>${tr('人', '명')}` +
        (per100 === null ? '' : `<span class="sep">・</span>${tr('100いいねあたり', '좋아요 100회당')} <b>${f1(per100)}</b>${tr('人', '명')}`) +
        (withL.length && noL.length ? `<span class="sep">・</span>${tr('いいねした週', '좋아요한 주')} <b>${f1(aW)}</b>／${tr('しなかった週', '안 한 주')} <b>${f1(aN)}</b>${tr('人（週の平均）', '명(주 평균)')}` : '') +
        `<span class="sep">・</span>${tr('いいね相手からのフォロー（記録）', '좋아요 상대의 팔로우(기록)')} <b>${fb}</b>${tr('人', '명')}${gain > 0 && fb ? `（${tr('増えた分の', '증가분의')} ${pct(fb, gain)}%）` : ''}</p>`;
      const cols = rows.map((r) => {
        const t = `${md(r.m)}〜${r.partial ? tr('（途中）', '(진행 중)') : ''}　${tr('いいね', '좋아요')} ${r.likes}　${tr('フォロワー', '팔로워')} ${r.gain === null ? '—' : sign(r.gain)}${r.likes && r.gain !== null ? '　' + tr('100いいねあたり', '100회당') + ' ' + f1((r.gain / r.likes) * 100) : ''}`;
        const gh = r.gain === null ? 0 : Math.max(Math.abs(r.gain) / maxG * 100, r.gain ? 4 : 0);
        return `<div class="fxc${r.partial ? ' part' : ''}${r.est ? ' est' : ''}" title="${esc(t + (r.est ? '　' + tr('（記録がない週なので推定）', '(기록 없는 주라 추정)') : ''))}"><span class="lv">${r.likes ? (r.likes >= 1000 ? (r.likes / 1000).toFixed(1) + 'k' : r.likes) : ''}</span><span class="lb" style="height:${(r.likes / maxL) * 100}%"></span>` +
          `<span class="gz"><span class="gup">${r.gain > 0 ? `<span class="gv">${r.est ? '≈' : ''}${sign(r.gain)}</span><span class="gb" style="height:${gh}%"></span>` : ''}</span><span class="gdn">${r.gain < 0 ? `<span class="gb neg" style="height:${gh}%"></span><span class="gv">${r.est ? '≈' : ''}${sign(r.gain)}</span>` : ''}</span></span>` +
          `<span class="d">${r.gain === null ? '<i>—</i>' : r.gain === 0 ? '±0' : ''}${md(r.m)}</span></div>`;
      }).join('');
      return `<div class="card fx"><p class="fxh"><b>${esc(chName(p, pf))}</b></p>${sum}<div class="fxg" role="img" aria-label="${esc(chName(p, pf) + ' ' + tr('週ごとのいいね回数とフォロワーの増減', '주별 좋아요 횟수와 팔로워 증감'))}"><div class="fxl"><span>${tr('いいね', '좋아요')}</span><span>${tr('フォロワー増減', '팔로워 증감')}</span></div>${cols}</div></div>`;
    }).join('');
}

// ---- 分析画面描画 ----
const resKey = (r) => (!r ? '' : r.cm ? 'cm' : r.fb && r.lb ? 'both' : r.fb ? 'fb' : r.lb ? 'lb' : 'none');
const RES_OPTS = () => [['', tr('未確認', '미확인')], ['fb', tr('フォロー返し', '맞팔로우')], ['lb', tr('いいね返し', '좋아요 답례')], ['cm', tr('コメント・返信', '댓글·답글')], ['both', tr('フォロー＋いいね', '팔로우+좋아요')], ['none', tr('反応なし', '반응 없음')]];
const ACT_LB = () => ({ like: tr('いいね', '좋아요'), follow: tr('フォロー', '팔로우'), both: tr('いいね＋フォロー', '좋아요+팔로우') });

function table(title, rows, keyName) {
  if (!rows.length) return '';
  return `<h3>${esc(title)}</h3><div class="card tbl"><table><thead><tr><th>${esc(keyName)}</th><th>${tr('相手', '상대')}</th><th title="${tr('フォロー返しの予想確率の平均', '팔로우 답례 예상 확률 평균')}">${tr('予測', '예측')}</th><th>${tr('フォロー返し率', '팔로우 답례율')}</th><th title="${tr('フォローかいいねを返してくれた率', '팔로우나 좋아요를 돌려준 비율')}">${tr('いいね返しも', '좋아요 답례 포함')}</th></tr></thead><tbody>` +
    rows.map(([k, s]) => `<tr><th scope="row">${esc(k)}</th><td>${s.n}<small>${s.chk < s.n ? ' ' + tr('確認', '확인') + ' ' + s.chk : ''}</small></td><td>${s.predAvg === null ? '<small>—</small>' : s.predAvg + '%'}</td><td>${rate(s.lfb, s.lchk)}</td><td>${rate(s.eff, s.chk)}</td></tr>`).join('') + '</tbody></table></div>';
}

// 分析は4ページ（2026-12-29 remitech「いいねの返し率の分析を改善して。見やすく、ページをわけてアクセス性もよくする」）
//   #analysis まとめ ／ #analysis-who どんな相手 ／ #analysis-pick おすすめ ／ #analysis-trend 推移。上の並びは index.html の #anaNav
// ACC＝見るアカウント（'nacha|X' など。4ページ共通）、RA＝いいねだけ・フォローもした、RMORE＝どんな相手の内訳の列を出すか
let ACC = 'all', RA = 'all', RMORE = false;
const inAcc = (x) => ACC === 'all' || `${x.p}|${x.ch}` === ACC;
const accName = (k) => chName(...k.split('|'));
const p1 = (k, n) => { const v = (k / n) * 100; return (v > 0 && v < 10 ? Math.round(v * 10) / 10 : Math.round(v)) + '%'; };
const people2 = (n) => tr(`${n.toLocaleString()}人`, `${n.toLocaleString()}명`);

// 相手の分け方ごとの結果（2026-12-29 本人「新規、フォロー中（うちが）、相互フォローにわけ、すこしつづやりながらデータを詰めよう」）。アカウントの選択に合わせる
function audHtml(docs) {
  const fl = flat(learnDocs(docs)), seen = seenIn(learnDocs(docs)), L = AUD_LB(), id = (x) => `${x.p}|${x.ch}|${keyOf(x.acct)}`;
  const c = (k, n) => `<td${n < MIN_N ? ' class="weak"' : ''}>${rate(k, n)}</td>`, na = '<td><small>—</small></td>';
  const fols = new Map(); for (const x of fl) if (isFolAct(x.act)) { const k = id(x); if (!fols.has(k)) fols.set(k, []); fols.get(k).push(x); }
  const rows = ['', 'fol', 'mut', 'fan'].map((g) => {
    const m = fl.filter((x) => x.act !== 'follow' && (x.aud || '') === g && inAcc(x)); if (!m.length && g === 'fan') return '';
    const P = people(m, seen), s = reactStats(P);
    // フォロー中：こちらのフォローから14日の答えが、いいねのあとに出た人だけ
    const ans = g !== 'fol' ? [] : [...new Map(m.map((x) => [id(x), x])).entries()].map(([k, y]) => (fols.get(k) || []).find((x) => x.date <= y.date && x.date > plusDays(y.date, -FOLLOW_DAYS) && settled(x))).filter(Boolean);
    return `<tr><th scope="row">${L[g]}<small>${people2(P.length)}</small></th>${g === '' ? c(s.fb, s.fchk) : g === 'fol' ? c(ans.filter((x) => x.res.fb).length, ans.length) : na}${c(s.like, s.rchk)}${c(s.talk, s.rchk)}</tr>`;
  }).join('');
  return `<h3>${tr('相手の分け方ごと', '상대 구분별')}</h3><div class="card tbl whot"><table><thead><tr><th scope="col">${tr('相手', '상대')}</th><th scope="col">${tr('フォロー', '팔로우')}</th><th scope="col">${tr('いいね', '좋아요')}</th><th scope="col">${tr('コメント', '댓글')}</th></tr></thead><tbody>${rows}</tbody></table>` +
    `<p class="foot">${tr(`分け方は、いいねしたときの関係。フォロー中＝うちだけがフォロー。そのほか＝うちがフォローしていない（または分からない）フォロワー。新規には、同時にフォローもした人を含む。数字は、返してくれた率と、返した人／答えが出た人。${MIN_N}人未満はうすく出す。相手の選び方が違うので、分け方どうしの率の差は、いいねの効果とは言い切れない。`, `구분은 좋아요했을 때의 관계. 팔로우 중=우리만 팔로우. 그 밖=우리가 팔로우하지 않는(또는 알 수 없는) 팔로워. 신규에는 동시에 팔로우도 한 사람을 포함. 숫자는 돌려준 비율과 돌려준 사람/답이 나온 사람. ${MIN_N}명 미만은 흐리게 표시. 상대를 고른 방법이 달라서, 구분 간 비율 차이를 좋아요의 효과라고 단정할 수 없음.`)}</p></div>`;
}

// まとめ：いいねだけの相手と、フォローもした相手で、返してくれた人の数と率
function sumHtml(P, docs) {
  const like = reactStats(P.filter((x) => !x.follow)), fol = reactStats(P.filter((x) => x.follow));
  const card = (t, s) => { const no = s.chk - s.ret, un = s.n - s.back - no, w = (v) => (s.n ? (v / s.n) * 100 : 0);
    return `<div class="card"><h3>${t}</h3><p class="n"><b>${s.back.toLocaleString()}</b><span>${tr(`人が返してくれた（記録した${people2(s.n)}のうち）`, `명이 돌려줌(기록한 ${people2(s.n)} 중)`)}</span></p>` +
      `<div class="stk" aria-hidden="true"><i class="a" style="width:${w(s.back)}%"${s.back ? '' : ' hidden'}></i><i class="b" style="width:${w(no)}%"></i></div>` +
      `<ul class="lgd"><li class="a"><i></i>${tr('返してくれた', '돌려줌')} ${people2(s.back)}</li><li class="b"><i></i>${tr('返しは見つからず', '답례를 찾지 못함')} ${people2(no)}</li><li><i></i>${tr('まだ分からない', '아직 모름')} ${people2(un)}</li></ul>` +
      `<p class="rt">${s.chk >= MIN_N ? tr(`結果が出た${people2(s.chk)}では <b>${p1(s.ret, s.chk)}</b>`, `결과가 나온 ${people2(s.chk)}에서는 <b>${p1(s.ret, s.chk)}</b>`) : tr(`結果が出たのは${people2(s.chk)}。率を出すにはまだ少ない`, `결과가 나온 사람은 ${people2(s.chk)}. 비율을 내기에는 아직 적음`)}</p></div>`; };
  // はっきり言えるのは、幅を見ても差があるときだけ。フォローは、まだ分からない人を「返していない」と数えた低めの率、いいねだけは、お知らせを全部読めた人の率の高めの端で比べる
  const lo = wilson(fol.back, fol.n, 1.96)[0], hi = wilson(like.any, like.rchk, 1.96)[1], sure = like.rchk >= MIN_N && fol.n >= MIN_N;
  const say = sure && lo > hi ? tr('フォローもした相手のほうが、よく返してくれています。', '팔로우도 한 상대가 더 잘 돌려줍니다.') + `<small>${tr('相手の選び方が同じではないので、フォローしたおかげとまでは言えません。', '상대를 고른 방법이 같지 않아서, 팔로우 덕분이라고까지는 말할 수 없습니다.')}</small>`
    : tr('いいねだけと、フォローもした相手の差は、まだはっきりしません。', '좋아요만 한 상대와 팔로우도 한 상대의 차이는 아직 분명하지 않습니다.');
  const cell = (s) => `<td>${s.n ? `<b>${s.back}</b><small> / ${s.n.toLocaleString()}</small>` : '<small>—</small>'}</td>`;
  const rows = [...new Set(P.map((x) => `${x.p}|${x.ch}`))].sort().map((k) => { const l = P.filter((x) => `${x.p}|${x.ch}` === k), a = reactStats(l), un = a.n - a.back - (a.chk - a.ret);
    return `<tr><th scope="row">${esc(accName(k))}</th>${cell(reactStats(l.filter((x) => !x.follow)))}${cell(reactStats(l.filter((x) => x.follow)))}<td>${un.toLocaleString()}</td></tr>`; }).join('');
  const t = pickGroups(docs), go = (h, a, b) => `<li><a href="${h}"><b>${a}</b><span>${b}</span></a></li>`;
  return `<p class="say">${say}</p><div class="duo">${card(tr('フォローもした相手', '팔로우도 한 상대'), fol)}${card(tr('いいねだけの相手', '좋아요만 한 상대'), like)}</div>` + audHtml(docs) +
    `<h3>${tr('アカウントごと', '계정별')}</h3><div class="card tbl"><table><thead><tr><th scope="col">${tr('アカウント', '계정')}</th><th scope="col">${tr('いいねだけ', '좋아요만')}</th><th scope="col">${tr('フォローもした', '팔로우도 함')}</th><th scope="col">${tr('まだ分からない', '아직 모름')}</th></tr></thead><tbody>${rows}</tbody></table><p class="foot">${tr('太い数字＝返してくれた人、うすい数字＝記録した人。', '굵은 숫자=돌려준 사람, 흐린 숫자=기록한 사람.')}</p></div>` +
    `<ul class="gos">${go('#analysis-who', tr('どんな相手', '어떤 상대'), tr('言語・見つけ方・規模・タグごとの返し率', '언어·찾은 방법·규모·태그별 비율'))}${go('#analysis-pick', tr('おすすめ', '추천'), tr(`点数で選んだ人は当たっているか（いま${people2(t.top.n + t.lot.n)}）`, `점수로 고른 사람이 맞는지(지금 ${people2(t.top.n + t.lot.n)})`))}${go('#analysis-trend', tr('推移', '추이'), tr('フォロワーの増え方と、日ごとの返し率', '팔로워 증가와 날짜별 비율'))}</ul>` +
    `<details class="more"><summary>${tr('数え方', '세는 방법')}</summary><p class="foot">${tr(`返してくれた＝フォロー・いいね返し・コメント・拡散のどれか1つ以上。同じ人は1回だけ数える。結果が出た＝フォローを確かめた人（いいねだけは${CHECK_DAYS}日、フォローもした相手は${FOLLOW_DAYS}日たってから）か、${RX_WIN}日分のお知らせを全部読めた人。見ていない人は「まだ分からない」に入れる。フォローだけを確かめた人は、いいね返しやコメントを見落としていることがある。`, `돌려줌=팔로우·좋아요 답례·댓글·확산 중 하나 이상. 같은 사람은 한 번만 셈. 결과가 나옴=팔로우를 확인한 사람(좋아요만은 ${CHECK_DAYS}일, 팔로우도 한 상대는 ${FOLLOW_DAYS}일 지난 뒤)이나 ${RX_WIN}일치 알림을 모두 읽은 사람. 보지 않은 사람은 "아직 모름"에 넣음. 팔로우만 확인한 사람은 좋아요 답례나 댓글을 놓쳤을 수 있음.`)}</p></details>`;
}

// どんな相手：条件ごとの返し率（棒）。内訳（フォロー・いいね返し・コメント）はボタンで出す
function whoHtml(P) {
  const l = P.filter((x) => RA === 'all' || x.follow === (RA === 'follow')), W = WHO(), un = tr('不明', '알 수 없음');
  const SZ = { s: tr('500以下', '500 이하'), m: '501〜2,000', l: tr('2,001〜1万', '2,001~1만'), xl: tr('1万超', '1만 초과') };
  const RT = { more: tr('フォロー中のほうが多い', '팔로우가 더 많음'), less: tr('フォロワーのほうが多い', '팔로워가 더 많음') };
  const tags = split(l, (x) => x.tags), G = [
    [tr('相手の言語', '상대 언어'), split(l, (x) => x.lang, LANGS).map(([k, s]) => [k === '' ? un : W.lg[k] || k, s])],
    [tr('見つけ方', '찾은 방법'), split(l, (x) => x.via, VIAS).map(([k, s]) => [k === '' ? un : W.via[k] || k, s])],
    [tr('フォロワーの数', '팔로워 수'), split(l, sizeOf, SIZES).map(([k, s]) => [SZ[k] || un, s])],
    [tr('フォロー中とフォロワー', '팔로우와 팔로워'), split(l, ratioOf, ['more', 'less']).map(([k, s]) => [RT[k] || un, s])],
    [tr('タグ（多い順に10個）', '태그(많은 순 10개)'), tags.slice(0, 10).map(([k, s]) => ['#' + k, s])],
  ];
  const all = reactStats(l), max = Math.max(5, ...G.flatMap(([, r]) => r).concat([['', all]]).filter(([, s]) => s.chk >= MIN_N).map(([, s]) => (s.ret / s.chk) * 100));
  const c = (k, n) => `<td${n < MIN_N ? ' class="weak"' : ''}>${rate(k, n)}</td>`;
  const row = ([n, s]) => { const ok = s.chk >= MIN_N;
    return `<tr><th scope="row">${esc(n)}<small>${people2(s.n)}</small></th><td class="br">${ok ? `<span aria-hidden="true"><i style="width:${((s.ret / s.chk) * 100 / max) * 100}%"></i></span>` : ''}</td><td>${ok ? `<b>${p1(s.ret, s.chk)}</b> <small>${s.ret}/${s.chk}</small>` : `<span class="few">${tr('まだ少ない', '아직 적음')}</span> <small>${s.ret}/${s.chk}</small>`}</td>${RMORE ? c(s.fb, s.fchk) + c(s.like, s.rchk) + c(s.talk, s.rchk) : ''}</tr>`; };
  const tbl = (t, rows) => (rows.length ? `<div class="card tbl whot${RMORE ? ' more' : ''}"><h3>${esc(t)}</h3><table><thead><tr><th scope="col"><small>${tr('記録した人', '기록한 사람')}</small></th><th scope="col" class="br"></th><th scope="col">${tr('返してくれた率', '돌려준 비율')}</th>${RMORE ? `<th scope="col">${tr('フォロー', '팔로우')}</th><th scope="col">${tr('いいね返し', '좋아요 답례')}</th><th scope="col">${tr('コメント', '댓글')}</th>` : ''}</tr></thead><tbody>${rows.map(row).join('')}</tbody></table></div>` : '');
  return `<div class="ctl"><div class="anaf" role="group" aria-label="${tr('したこと', '한 일')}">${[['all', tr('すべて', '전체')], ['like', tr('いいねだけ', '좋아요만')], ['follow', tr('フォローもした', '팔로우도 함')]].map(([k, n]) => `<button type="button" data-ra="${k}" aria-pressed="${RA === k}">${n}</button>`).join('')}</div>` +
    `<div class="anaf"><button type="button" data-more="1" aria-pressed="${RMORE}">${tr('内訳も見る', '내역도 보기')}</button></div></div>` +
    tbl(tr('全体', '전체'), [[tr('全員', '전원'), all]]) + G.map(([t, r]) => tbl(t, r)).join('') +
    (tags.length > 10 ? `<details class="more"><summary>${tr(`ほかのタグ（${tags.length - 10}個）`, `다른 태그(${tags.length - 10}개)`)}</summary>${tbl(tr('ほかのタグ', '다른 태그'), tags.slice(10).map(([k, s]) => ['#' + k, s]))}</details>` : '') +
    `<p class="foot">${tr(`率＝返してくれた人／結果が出た人。結果が${MIN_N}人未満の所は「まだ少ない」とし、率は出さない。言語と見つけ方は、記録がなければタグとメモから見た目安。`, `비율=돌려준 사람/결과가 나온 사람. 결과가 ${MIN_N}명 미만인 곳은 "아직 적음"으로 하고 비율은 내지 않음. 언어와 찾은 방법은 기록이 없으면 태그와 메모로 본 추정.`)}</p>`;
}

// おすすめ：点数順とくじの返し率、機械学習までの人数、アカウントごとの条件
function pickGroups(docs) {
  const l = learnDocs(docs), pks = flat(l).filter((x) => x.pk && inAcc(x)), G = (k) => reactStats(people(pks.filter((x) => x.pk === k), seenIn(l)));
  return { top: G('top'), lot: G('lot') };
}
function pickHtml(P, docs, items) {
  const M = learnModel(docs), W = WHO(), { top: t, lot: o } = pickGroups(docs), nBack = backN(P);
  const NM = { lang: W.lg, via: W.via, size: { s: tr('フォロワー500以下', '팔로워 500 이하'), m: tr('フォロワー501〜2,000', '팔로워 501~2,000'), l: tr('フォロワー2,001〜1万', '팔로워 2,001~1만'), xl: tr('フォロワー1万超', '팔로워 1만 초과') }, ratio: { more: tr('フォロー中のほうが多い', '팔로우가 더 많음'), less: tr('フォロワーのほうが多い', '팔로워가 더 많음') } };
  const nm = (k) => { const i = k.indexOf(':'), g = k.slice(0, i), v = k.slice(i + 1); return g === 'tag' ? '#' + v : NM[g]?.[v] || v; };
  const tl = (l) => (l.length ? l.map((x) => esc(nm(x.t))).join('・') : tr('まだない', '아직 없음'));
  const v = compare(t.any, t.rchk, o.any, o.rchk), pt = (x) => (x > 0 ? '+' : '') + Math.round(x * 100);
  const range = v.d === undefined ? '' : `<small>${tr(`差は ${pt(v.d)} ポイント（考えられる幅 ${pt(v.lo)}〜${pt(v.hi)}）`, `차이는 ${pt(v.d)}포인트(가능한 범위 ${pt(v.lo)}~${pt(v.hi)})`)}</small>`;
  const say = { few: tr('おすすめが当たっているかは、まだ分かりません。', '추천이 맞는지는 아직 알 수 없습니다.') + `<small>${tr(`点数順とくじの、それぞれ${CMP_MIN}人の結果が出てから比べます。`, `점수순과 제비뽑기에서 각각 ${CMP_MIN}명의 결과가 나온 뒤에 비교합니다.`)}</small>`, same: tr('点数順とくじに、差があるとはまだ言えません。', '점수순과 제비뽑기에 차이가 있다고는 아직 말할 수 없습니다.') + range, good: tr('点数順の人のほうが、よく返してくれています。', '점수순으로 고른 사람이 더 잘 돌려줍니다.') + range, bad: tr('くじの人のほうが、よく返してくれています。点数を見直します。', '제비뽑기로 고른 사람이 더 잘 돌려줍니다. 점수를 다시 봅니다.') + range }[v.v];
  const bar = (n, k, m) => `<div class="pgs"><p><span>${n}</span><b>${k.toLocaleString()} / ${m}</b></p><progress max="${m}" value="${Math.min(k, m)}" aria-label="${n}"></progress></div>`;
  const c = (k, n) => `<td${n < MIN_N ? ' class="weak"' : ''}>${rate(k, n)}</td>`, row = (n, s) => `<tr><th scope="row">${n}</th><td>${s.n}</td>${c(s.fb, s.fchk)}${c(s.any, s.rchk)}</tr>`;
  const accs = [...new Set(P.map((x) => `${x.p}|${x.ch}`))].sort().map((a) => { const l = P.filter((x) => `${x.p}|${x.ch}` === a), T = topTraits(M, a);
    return `<div class="card"><h4>${esc(accName(a))}</h4>${bar(tr('返してくれた人', '돌려준 사람'), backN(l), LEARN_N)}<dl><dt>${tr('点を上げている条件', '점수를 올리는 조건')}</dt><dd>${tl(T.filter((x) => x.z > 0).slice(0, 3))}</dd><dt>${tr('点を下げている条件', '점수를 내리는 조건')}</dt><dd>${tl(T.filter((x) => x.z < 0).slice(-3).reverse())}</dd></dl></div>`; }).join('');
  const s = calcStats(items), B = [[0, 29, '0–29%'], [30, 59, '30–59%'], [60, 100, '60–100%']];
  const cal = B.map(([a, b, l]) => [l, calcStats(items.filter((x) => typeof x.pred === 'number' && x.pred >= a && x.pred <= b))]).filter(([, x]) => x.n);
  return `<p class="say">${say}</p><div class="card">${bar(tr('点数順の結果', '점수순 결과'), t.rchk, CMP_MIN)}${bar(tr('くじの結果', '제비뽑기 결과'), o.rchk, CMP_MIN)}${ACC === 'all' ? bar(tr('機械学習を試すまで（返してくれた人）', '기계 학습을 시험하기까지(돌려준 사람)'), nBack, LEARN_N) : ''}</div>` +
    `<div class="card tbl"><table><thead><tr><th scope="col">${tr('選び方', '고른 방법')}</th><th scope="col">${tr('いいねした人', '좋아요한 사람')}</th><th scope="col">${tr('フォロー', '팔로우')}</th><th scope="col">${tr('何か返した', '무언가 돌려줌')}</th></tr></thead><tbody>${row(tr('点数順', '점수순'), t)}${row(tr('くじ', '제비뽑기'), o)}</tbody></table></div>` +
    `<h3>${tr('アカウントごとの、返してくれやすい相手', '계정별로 잘 돌려주는 상대')}</h3><div class="pks">${accs}</div><p class="foot" style="margin-top:8px">${tr(`いまの記録からの見込みで、少ないうちは大きく変わる。記録が少ないアカウントは、全アカウントの傾向に近づけている。アカウントごとの機械学習は、返してくれた人がそれぞれ${LEARN_N}人になってから。`, `지금 기록으로 본 가능성이며, 적을 때는 크게 바뀜. 기록이 적은 계정은 모든 계정의 경향에 가깝게 함. 계정별 기계 학습은 돌려준 사람이 각각 ${LEARN_N}명이 된 뒤.`)}</p>` +
    `<details class="more"><summary>${tr('前からの予測の当たりと、やり方ごとの集計', '이전 예측의 적중과 방법별 집계')}</summary><p>${tr('予測の当たり', '예측 적중')} ${rate(s.hit, s.pr)}</p><p class="foot">${tr('予測＝いいねするときに付けた「フォローを返してくれる確率」。50%以上を「返す」と見て、実際と合った割合。返す人は少ないので、「返さない」と予測するだけでも高く出る。', '예측=좋아요할 때 붙인 "팔로우를 돌려줄 확률". 50% 이상을 "돌려줌"으로 보고 실제와 맞은 비율. 돌려주는 사람이 적어서 "돌려주지 않음"이라고만 예측해도 높게 나옴.')}</p>` +
    table(tr('予測の確率ごと', '예측 확률별'), cal, tr('予測', '예측')) + table(tr('やり方ごと', '방법별'), groupBy(items, (x) => x.strategy), tr('やり方', '방법')) + '</details>';
}

// フォロワーへのいいね：本人の条件「これが結果としてフォロワー上昇につながるなら」を見る。1人ずつの効果は分からないので、始める前と後の増え方を比べる
function fanHtml(docs) {
  const all = flat(learnDocs(docs)).filter((x) => isOurs(x) && inAcc(x));
  const h = `<h3>${tr('フォロー中・相互フォローへのいいね', '팔로우 중·맞팔로우 상대에게 하는 좋아요')}</h3>`;
  if (!all.length) return h + `<div class="card"><p class="none">${tr('まだ記録がありません。12/29 17:00 の回から始めます。', '아직 기록이 없습니다. 12/29 17:00 회차부터 시작합니다.')}</p></div>`;
  const f1 = (v) => { const r = Math.round(v * 10) / 10; return (r > 0 ? '+' : r < 0 ? '−' : '±') + Math.abs(r); };
  const rows = [...new Set(all.map((x) => `${x.p}|${x.ch}`))].sort().map((a) => {
    const l = all.filter((x) => `${x.p}|${x.ch}` === a), [p, ch] = a.split('|'), start = l.map((x) => x.date).sort()[0];
    const pts = (docs.fx?.kpi?.rows || []).filter((r) => r.channel === p && r.platform === ch && typeof r.followers === 'number').map((r) => [r.date, r.followers]).sort((x, y) => (x[0] < y[0] ? -1 : 1)), g = growth(pts, start);
    const V = { wait: tr(`${md(g.end)} まで待つ`, `${md(g.end)}까지 기다림`), none: tr('前の数が足りない', '이전 숫자가 부족함'), up: tr('前より多い', '이전보다 많음'), down: tr('前より少ない', '이전보다 적음'), same: tr('はっきりした差なし', '뚜렷한 차이 없음') }[g.v];
    return {
      g: `<tr><th scope="row">${esc(accName(a))}</th><td>${g.before === null ? '—' : f1(g.before)}</td><td>${g.after === null ? '—' : f1(g.after) + (g.weeks < FAN_WEEKS ? `<small>${tr(`${g.weeks}週分`, `${g.weeks}주분`)}</small>` : '')}</td><td>${V}</td></tr>` }; });
  const th = (l) => `<thead><tr>${l.map((x) => `<th scope="col">${x}</th>`).join('')}</tr></thead>`, A = tr('アカウント', '계정');
  return h + `<div class="card tbl whot"><h3>${tr('フォロワーの増え方（1週あたり）', '팔로워 증가(1주당)')}</h3><table>${th([A, tr('始める前の4週', '시작 전 4주'), tr('始めたあと', '시작 후'), tr('いまの見方', '현재 판단')])}<tbody>${rows.map((x) => x.g).join('')}</tbody></table>` +
    `<p class="foot">${tr(`始めた日は、フォロー中か相互フォローなどの人への最初のいいねの日。ほぼ同時に始めたので、どちらの効果かは分けられない。増えても、このいいねのおかげとは言い切れない。投稿・リール・フォロー作業・新規へのいいねも同じ時期に動き、分けられないため。${FAN_WEEKS}週そろってから、平均が前のどの週よりも多いときだけ「前より多い」とする。`, `시작한 날은 팔로우 중이나 맞팔로우 등의 사람에게 처음 좋아요한 날. 거의 동시에 시작해서 어느 쪽 효과인지는 나눌 수 없음. 늘어도 이 좋아요 덕분이라고 단정할 수 없음. 게시물·릴스·팔로우 작업·신규 상대에게 한 좋아요도 같은 시기에 움직여 나눌 수 없기 때문. ${FAN_WEEKS}주가 모인 뒤, 평균이 이전 어느 주보다도 많을 때만 "이전보다 많음"으로 함.`)}</p></div>`;
}

// 推移：いいねした日ごとの返し率と、週ごとのフォロワーの増え方
function trendHtml(docs, items) {
  const [p, ch] = ACC.split('|'), fx = effect(docs.fx, items, ACC === 'all' ? 'all' : p).filter((x) => ACC === 'all' || x.pf === ch);
  const byDay = groupBy(items, (x) => x.date).sort((a, b) => (a[0] < b[0] ? -1 : 1)).slice(-14);
  const bars = `<h3>${tr('いいねした日ごとのフォロー返し率', '좋아요한 날별 맞팔로우율')}</h3><div class="card"><div class="bars" role="img" aria-label="${esc(tr('日ごとのフォロー返し率：', '날별 맞팔로우율: ') + byDay.map(([d, x]) => `${md(d)} ${x.lchk ? pct(x.lfb, x.lchk) + '%' : tr('結果まだ', '결과 아직')}`).join('、'))}">` +
    byDay.map(([d, x]) => { const v = pct(x.lfb, x.lchk); const t = `${md(d)}　${v === null ? tr('結果まだ', '결과 아직') : v + '%（' + x.lfb + '/' + x.lchk + '）'}　${tr('相手', '상대')} ${x.n}`;
      return `<div class="bar" title="${esc(t)}"><span class="v">${v === null ? '' : v + '%'}</span><span class="col${v === null ? ' none' : ''}" style="height:${v === null ? 100 : Math.max(v, 2)}%"></span><span class="d">${md(d)}</span></div>`; }).join('') +
    `</div><p class="foot" style="margin-top:6px">${tr('点線の日は、まだ結果が出ていない。', '점선인 날은 아직 결과가 나오지 않음.')}</p></div>`;
  return fanHtml(docs) + (effectHtml(fx) || '') + bars;
}

function renderAnalysis(el, docs) {
  const page = { '#analysis-who': 'who', '#analysis-pick': 'pick', '#analysis-trend': 'trend' }[location.hash] || 'sum';
  const all = learnPeople(docs), accs = [...new Set([...all.map((x) => `${x.p}|${x.ch}`), ...effect(docs.fx, [], 'all').map((x) => `${x.p}|${x.pf}`)])].sort();
  if (ACC !== 'all' && !accs.includes(ACC)) ACC = 'all';
  const P = all.filter(inAcc), items = flatNew(docs).filter(inAcc);
  const sel = accs.length > 1 ? `<p class="acsel"><label for="anaAcc">${tr('アカウント', '계정')}</label><select id="anaAcc">${[['all', tr('すべて', '전체')], ...accs.map((k) => [k, accName(k)])].map(([k, n]) => `<option value="${esc(k)}"${ACC === k ? ' selected' : ''}>${esc(n)}</option>`).join('')}</select></p>` : '';
  const none = `<div class="card"><p class="none">${tr('まだ記録がありません。「記録」から追加できます。', '아직 기록이 없습니다. "기록"에서 추가할 수 있습니다.')}</p></div>`;
  const body = page === 'trend' ? trendHtml(docs, items) : !P.length ? none : page === 'who' ? whoHtml(P) : page === 'pick' ? pickHtml(P, docs, items) : sumHtml(P, docs);
  el.innerHTML = sel + body + `<p class="foot" style="margin-top:14px"><a href="#like-log">${tr('いいねした相手の記録を見る（追加・編集・削除）', '좋아요한 상대 기록 보기(추가·편집·삭제)')}</a></p>`;
}

// ページ送り（フォローの一覧と新規で同じもの）。押したページは data-flpg（0から）
export function pager(pg, total, per) {
  const n = Math.ceil(total / per);
  if (n <= 1) return '';
  const nums = [];
  for (let i = 0; i < n; i++) if (i === 0 || i === n - 1 || Math.abs(i - pg) <= 2) nums.push(i); else if (nums[nums.length - 1] !== -1) nums.push(-1);
  const btn = (i, lb, al) => `<button type="button" class="logbtn sm" data-flpg="${i}"${i === pg && !al ? ' aria-current="page"' : ''}${al ? ` aria-label="${esc(al)}"` : ''}${i < 0 || i >= n ? ' disabled' : ''}>${lb}</button>`;
  const from = pg * per + 1, to = Math.min(total, pg * per + per);
  return `<nav class="flpg" aria-label="${tr('ページ', '페이지')}">` + btn(pg - 1, tr('‹ 前へ', '‹ 이전'), tr('前のページ', '이전 페이지')) +
    nums.map((i) => (i < 0 ? '<span class="gap">…</span>' : btn(i, String(i + 1)))).join('') +
    btn(pg + 1, tr('次へ ›', '다음 ›'), tr('次のページ', '다음 페이지')) + `<span class="cnt">${from}–${to} / ${total}${tr('人', '명')}</span></nav>`;
}

// 相手：新規・もうフォロワーの人・うちがフォロー中の人（新規以外を選ぶと、行動はいいねだけになる）
const audField = (it) => `<label>${tr('相手', '상대')}<select name="aud">${Object.entries(AUD_LB()).map(([k, l]) => `<option value="${k}"${(it.aud || '') === k ? ' selected' : ''}>${l}</option>`).join('')}</select></label>`;
// ---- 共通：記録（生成・編集・削除）UI ----
export function renderLogSection(el, docs, opts) {
  const mode = opts.mode || 'like'; // 'like' | 'follow'
  const isFolMode = mode === 'follow';
  const J = opts.judge || null; // 判断と見込み（judge.js）
  const filterFn = isFolMode ? (it) => it.act === 'follow' || it.act === 'both' : () => true;
  const projKeys = Object.keys(PROJ);
  const filterVal = opts.filter || 'all';
  const stateVal = opts.stateFilter || 'all';
  // どこで（SNS）は列にせず絞り込みで分ける（2026-12-17 remitech「そのかたちにしてみよ」＝5W1Hの順）
  const chVal = opts.chFilter || 'all', chOk = (ch) => chVal === 'all' || chVal === (ch === 'IG' ? 'IG' : 'X');
  const today = kstDay(), rDays = isFolMode ? UNF_DAYS : CHECK_DAYS, due = kstDay(Date.now() - rDays * 864e5);

  // プロジェクト別の絞り込み後の全アイテムから「確認待ち」「未確認」数を集計
  let dueCnt = 0, unresCnt = 0;
  for (const [p, doc] of docs) {
    if (filterVal !== 'all' && filterVal !== p) continue;
    for (const d of doc.days || []) for (const r of d.rounds || []) for (const it of r.items || []) {
      if (!filterFn(it) || isOurs(it) || it.res || !chOk(r.ch)) continue;
      unresCnt++;
      if (isDue(d.date, it)) dueCnt++;
    }
  }

  // 絞り込みは選択欄（2026-12-29 remitech「いいねとフォロータブなど、１ページにすべてを込めず、UIを改善」）
  const fsel = (k, label, v, o) => `<label>${label}<select data-fsel="${k}">${o.map(([x, t]) => `<option value="${esc(x)}"${v === x ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
  const filt = `<div class="fsel">${fsel('lf', tr('プロジェクト', '프로젝트'), filterVal, [['all', tr('すべて', '전체')], ...projKeys.map((p) => [p, PROJ[p]])])}` +
    fsel('sf', tr('しぼりこみ', '필터'), stateVal, [['all', tr('全員', '전원')], ['due', tr(`確認待ち（${dueCnt}人）`, `확인 대기(${dueCnt}명)`)], ['unres', tr(`結果まだ（${unresCnt}人）`, `결과 아직(${unresCnt}명)`)], ...(isFolMode ? [] : Object.entries(AUD_LB()).map(([k, l]) => [k || 'new', l]))]) +
    (opts.onChFilter ? fsel('cf', 'SNS', chVal, [['all', tr('すべて', '전체')], ['X', 'X'], ['IG', 'Instagram']]) : '') + '</div>';

  // タグ・やり方の入力候補（datalist）
  const tagSet = new Set(), stratSet = new Set();
  for (const m of [docs.tags?.tags, docs.tags?.more]) if (m) for (const pfMap of Object.values(m)) for (const arr of Object.values(pfMap || {})) for (const t of arr || []) if (t) tagSet.add(t);
  for (const [, doc] of docs) for (const d of doc.days || []) for (const r of d.rounds || []) {
    if (r.strategy) stratSet.add(r.strategy);
    for (const it of r.items || []) if (it.tag) tagSet.add(it.tag);
  }
  const datalists = `<datalist id="${mode}-tagList">${[...tagSet].map((t) => `<option value="${esc(t)}">`).join('')}</datalist>` +
    `<datalist id="${mode}-stratList">${[...stratSet].map((s) => `<option value="${esc(s)}">`).join('')}</datalist>`;

  const preset = !isFolMode && PENDING_ADD ? PENDING_ADD : null;
  if (preset) PENDING_ADD = null;
  const defProj = preset?.p || (filterVal !== 'all' ? filterVal : 'hiyoko');
  const defCh = preset?.ch || 'X';
  const defSlot = preset?.slot !== undefined ? preset.slot : (isFolMode ? '' : '13:00');
  const defAct = isFolMode ? 'follow' : 'like';
  const defStrat = isFolMode ? tr('フォロー追加', '팔로우 추가') : '';

  const addPanel = `<div class="logbar"><button type="button" class="logbtn pri" data-act="toggle-add">+ ${tr('新しい記録を追加', '새 기록 추가')}</button></div>` +
    `<div class="card" id="${mode}-addBox"${preset ? '' : ' hidden'}><form class="logf" data-form="add">` +
    `<div class="row">` +
    `<label>${tr('プロジェクト', '프로젝트')}<select name="p">${projKeys.map((p) => `<option value="${p}"${p === defProj ? ' selected' : ''}>${esc(PROJ[p])}</option>`).join('')}</select></label>` +
    `<label>${tr('日付', '날짜')}<input type="date" name="date" value="${today}" required></label>` +
    `<label>SNS<select name="ch"><option value="X"${defCh === 'X' ? ' selected' : ''}>X</option><option value="IG"${defCh === 'IG' ? ' selected' : ''}>Instagram</option></select></label>` +
    `<label>${tr('時間帯', '시간대')}<input type="text" name="slot" placeholder="09:00 / 13:00 / 17:00" value="${esc(defSlot)}"></label>` +
    `<label title="${tr('空なら今日は今の時刻', '비우면 오늘은 지금 시각')}">${isFolMode ? tr('フォローした時刻', '팔로우한 시각') : tr('いいねした時刻', '좋아요한 시각')}<input type="time" name="at"></label>` +
    `</div>` +
    `<div class="row">` +
    `<label style="grid-column:span 2">${tr('相手アカウント（改行・スペース区切りで複数人可）', '상대 계정(줄바꿈·공백으로 여러 명 가능)')} *<textarea name="acct" rows="2" placeholder="@user1&#10;@user2" required></textarea></label>` +
    `<label>${tr('行動', '행동')}<select name="act">${(isFolMode ? ['follow', 'both'] : ['like', 'both', 'follow']).map((a) => `<option value="${a}"${a === defAct ? ' selected' : ''}>${esc(ACT_LB()[a])}</option>`).join('')}</select></label>` +
    (isFolMode ? '' : audField({})) +
    `<label>${tr('タグ', '태그')}<input type="text" name="tag" list="${mode}-tagList" placeholder="hiyoko"></label>` +
    `<label>${tr('予想確率 (%)', '예상 확률 (%)')}<input type="number" name="pred" min="0" max="100" placeholder="50"></label>` +
    `</div>` +
    `<div class="row">` +
    `<label>${tr('やり方・メモ', '방법·메모')}<input type="text" name="strategy" list="${mode}-stratList" value="${esc(defStrat)}" placeholder="${tr('例: タグ検索', '예: 태그 검색')}"></label>` +
    `<label>${tr('投稿URL（任意）', '게시물 URL(선택)')}<input type="url" name="url" placeholder="https://..."></label>` +
    `</div>` +
    (J ? J.fields({}) : '') +
    `<label>${tr(J ? '理由のメモ（任意）' : '理由（なぜこの相手か）', J ? '이유 메모(선택)' : '이유(왜 이 상대인가)')}<input type="text" name="why" placeholder="${tr('見出しのように短く（例：相互タグの英語作家・いいね少なめ）', '헤드라인처럼 짧게(예: 맞팔 태그의 영어 작가·좋아요 적음)')}"></label>` +
    `<div class="acts"><button type="submit" class="logbtn pri">${tr('保存する', '저장하기')}</button><button type="button" class="logbtn" data-act="cancel-add">${tr('閉じる', '닫기')}</button><span class="logmsg" data-msg></span></div>` +
    `</form></div>`;

  const stateMatch = (date, it) => {
    if (stateVal === 'due') return isDue(date, it);
    if (stateVal === 'unres') return !it.res && !isOurs(it);
    if (stateVal === 'new') return !it.aud;
    if (['fol', 'mut', 'fan'].includes(stateVal)) return it.aud === stateVal;
    return true;
  };
  const rounds = [];
  for (const [p, doc] of docs) {
    if (filterVal !== 'all' && filterVal !== p) continue;
    for (const d of doc.days || []) for (const r of d.rounds || []) {
      if (!chOk(r.ch)) continue;
      const its = (r.items || []).map((it, idx) => ({ ...withAud(it, p, r.ch, d.date), _idx: idx })).filter((it) => filterFn(it) && stateMatch(d.date, it));
      if (its.length) rounds.push({ p, date: d.date, r, its });
    }
  }
  rounds.sort((a, b) => (a.date + (a.r.slot || '') < b.date + (b.r.slot || '') ? 1 : -1));
  const AL = ACT_LB();
  const resOpts = isFolMode
    ? [['', tr('未確認', '미확인')], ['fb', tr('フォロー返し', '팔로우 답례')], ['none', tr('返さない', '안 함')]]
    : RES_OPTS();

  // 一画面で見渡す形（2026-12-17 remitech「フォロー記録でできれば、一画面でみれるようにデザしたほうが良いかも」）：
  // 回は細い見出し1行、相手は1人1行（ユーザー名・判断・時刻・見込み・実際・編集）。数とメモはユーザー名に乗せると出る、編集で全部見られる
  const compact = () => {
    if (!rounds.length) return `<div class="card"><p class="none">${tr('まだ記録がありません。上の「＋ 新しい記録を追加」から登録できます。', '아직 기록이 없습니다. 위의 "+ 새 기록 추가"에서 등록할 수 있습니다.')}</p></div>`;
    // 見込み・信頼度の説明は列見出しの右の i で開く（2026-12-17 remitech「見込みや信頼度に関する説明はその行見出しの右にIマークで見れるようにして」）
    const ib = (id, lb) => `<button type="button" class="hinfo sm" data-hinfo="${id}" aria-expanded="false" aria-controls="${id}" aria-label="${esc(lb + tr('の説明', ' 설명'))}" title="${esc(lb + tr('の説明', ' 설명'))}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg></button>`;
    const lO = tr('見込み', '예상'), lT = tr('信頼度', '신뢰도');
    const help = `<div class="cexp" id="cexpOdds" hidden><b>${lO}</b>${tr(
        'この相手がフォローを返す見込み。判断（通知・相互など）と相手の数から自動で計算する。通知でこちらに反応してくれた相手（♡くれた・声かけ・拡散）は、答えが集まるまで高めに見る。5段階：とても低い 3%未満・低い 3〜6%・ふつう 6〜12%・高い 12〜25%・とても高い 25%以上。信頼度が「高い」になるまでは「集め中」と出し、数字は行を押した詳細で見る。',
        '이 상대가 팔로우를 돌려줄 예상. 판단(알림·맞팔 등)과 상대의 수로 자동 계산. 알림으로 반응해 준 상대(♡받음·말 걸기·확산)는 답이 모일 때까지 높게 본다. 5단계: 매우 낮음 3% 미만·낮음 3~6%·보통 6~12%·높음 12~25%·매우 높음 25% 이상. 신뢰도가 "높음"이 될 때까지는 "수집 중"으로 나오고, 숫자는 행을 눌러 상세에서 본다.')}</div>` +
      `<div class="cexp" id="cexpTrust" hidden><b>${lT}</b>${tr(
        '見込みがどれだけ当てになるか。14日後の答え（返したか）が集まるほど上がる。0〜100点＝答えの人数（60人で満点）×（予想と実際の近さ6割＋見分けの良さ4割）。5段階：とても低い 20点未満・低い 20〜40・ふつう 40〜60・高い 60〜80・とても高い 80以上。1人の信頼度は、全体・SNS・使った判断のうち一番低いもの。',
        '예상이 얼마나 믿을 만한지. 14일 후 답(돌려줬는지)이 모일수록 올라간다. 0~100점 = 답한 인원(60명이면 만점) × (예상과 실제의 근접도 60% + 구별력 40%). 5단계: 매우 낮음 20점 미만·낮음 20~40·보통 40~60·높음 60~80·매우 높음 80 이상. 한 사람의 신뢰도는 전체·SNS·사용한 판단 중 가장 낮은 것.')}</div>`;
    // スマホは列見出しを出さないので、表の上に「見込み i・信頼度 i」だけの行を置く
    const head = `<div class="clh"><span>${tr('相手', '상대')}</span><span>${tr('判断', '판단')}</span><span class="hi">${lO}${ib('cexpOdds', lO)}</span><span class="hi">${lT}${ib('cexpTrust', lT)}</span><span>${tr('実際', '실제')}</span><span></span></div>` +
      `<div class="clm"><span class="hi">${lO}${ib('cexpOdds', lO)}</span><span class="hi">${lT}${ib('cexpTrust', lT)}</span></div>` + help;
    // 1ページ PAGE_PER 人（2026-12-24 remitech「最初のページから全部みせるとロード時間かかるので、一つのページで表示する内容を制限する」）。
    // 回の途中でページが変わるときは、次のページにも同じ回の見出しを「続き」で出す。見出しの人数・返し率は回の全員の数
    const total = rounds.reduce((n, x) => n + x.its.length, 0);
    const pg = Math.min(Math.max(0, opts.page || 0), Math.ceil(total / PAGE_PER) - 1), lo = pg * PAGE_PER, hi = lo + PAGE_PER;
    const shown = [];
    let at0 = 0;
    for (const x of rounds) {
      const a = Math.max(lo - at0, 0), rows = x.its.slice(a, Math.max(hi - at0, 0));
      if (rows.length) shown.push({ ...x, rows, cont: a > 0 });
      at0 += x.its.length;
      if (at0 >= hi) break;
    }
    return (opts.note || '') + `<div class="card cl">${head}` + shown.map(({ p, date, r, its, rows, cont }) => {
      const st = calcStats(its), canCheck = date <= due;
      const from = md(kstDay(Date.parse(date + 'T00:00:00+09:00') + rDays * 864e5));
      const meta = `${st.n}${tr('人', '명')}${J.roundStat(its)}${!canCheck && st.chk < st.n ? ' · ' + tr(`${from}から確認`, `${from}부터 확인`) : ''}${cont ? ' · ' + tr('続き', '이어서') : ''}`;
      return `<section class="rnd cmp" data-p="${esc(p)}" data-d="${esc(date)}" data-rid="${esc(r.id)}">` +
        `<div class="rh"><b>${date.slice(2).replace(/-/g, '/')}${r.slot ? ' ' + esc(r.slot) : ''}</b><span class="rn">${esc(chName(p, r.ch))}</span>${r.strategy ? `<span class="strat">${esc(r.strategy)}</span>` : ''}<span class="meta">${meta}</span>` +
        `<span class="ra"><button type="button" class="ib" data-act="add-to-round" data-p="${esc(p)}" data-d="${esc(date)}" data-ch="${esc(r.ch)}" data-slot="${esc(r.slot || '')}" data-strat="${esc(r.strategy || '')}" title="${tr('この回に相手を追加', '이 회차에 상대 추가')}" aria-label="${tr('この回に相手を追加', '이 회차에 상대 추가')}">＋</button>` +
        `<button type="button" class="ib" data-act="edit-round" title="${tr('回を編集・削除', '회차 편집·삭제')}" aria-label="${tr('回を編集・削除', '회차 편집·삭제')}">✎</button></span></div>` +
        `<div class="rnd-edit-slot"></div><ul class="crs">` +
        rows.map((it) => {
          const curRes = !it.res ? '' : it.res.fb ? 'fb' : it.res.lb ? 'lb' : 'none';
          const x = { ...it, p, date, ch: r.ch }, ch = J.chips(x, { nums: false, max: it.why ? 2 : 3 });
          const tip = [typeof it.tf === 'number' ? `${tr('フォロワー', '팔로워')} ${it.tf.toLocaleString('ja-JP')}${typeof it.tg === 'number' ? ' / ' + tr('フォロー', '팔로우') + ' ' + it.tg.toLocaleString('ja-JP') : ''}` : '', typeof it.pred === 'number' ? tr('予測 ', '예측 ') + it.pred + '%' : '', it.tag ? '#' + it.tag : '', it.why || ''].filter(Boolean).join(' / ');
          // 詳細の日時は yy/mm/dd 00:00・韓国時間（2026-12-17 remitech「時刻を日付に変更　表示方式は　yy/mm/dd 00:00」）
          // 列は起きた順（2026-12-17 remitech「行見出しの順番をわかりやすく」）：相手→判断→見込み→実際→編集
          // 日付は一覧から外し、行を押すと開く詳細に（2026-12-17 remitech「フォロー記録で、日付は詳細でひょうじすればよい」）。回の見出しに日付は残る
          return `<li data-idx="${it._idx}" class="cr${curRes ? ' r-' + curRes : ''}" title="${tr('押すと詳細（日時・判断・数・メモ）', '누르면 상세(일시·판단·수·메모)')}">` + `<a class="ac" href="${esc(profUrl(r.ch, it.acct))}" target="_blank" rel="noopener"${tip ? ` title="${esc(tip)}"` : ''}>${esc(it.acct)}</a>` +
            `<span class="cj">${ch.tags || (it.why ? '' : '<span class="no">—</span>')}${it.why ? `<span class="cw" title="${esc(it.why)}">${esc(it.why)}</span>` : ''}</span>` +
            (() => {
              const v = typeof it.est === 'number' ? it.est : typeof it.pred === 'number' ? it.pred : null;
              if (v === null) return '<span class="ce">—</span>';
              // 見込みは信頼度が「高い」以上になってから一覧に出す（2026-12-17 remitech「信頼度が高い以上から見込みを表示させるのはどうだろうか」）。数字は記録して答え合わせに使い、行の詳細で見られる
              const lv = J.trust5 ? J.trust5(x) : 'high';
              if (lv !== 'high' && lv !== 'vhigh') return `<span class="ce"><span class="w5 gather" title="${tr(`信頼度が「高い」になるまで、見込みは行を押した詳細で見る（いま ${showPct(v)}%）`, `신뢰도가 "높음"이 될 때까지 예상은 행을 눌러 상세에서 본다(지금 ${showPct(v)}%)`)}">${tr('集め中', '수집 중')}</span></span>`;
              return typeof it.est === 'number' ? `<span class="ce">${oddsWord(it.est, tr('見込み', '예상'))}</span>` : `<span class="ce pv">${oddsWord(it.pred, tr('記録したときのAIの予測', '기록할 때 AI 예측'))}</span>`;
            })() +
            // 見込みのすぐ右に信頼度の列（2026-12-17 remitech「見込みの右に信頼度を表示したい」）
            `<span class="cq"><i class="ql">${tr('信頼度', '신뢰도')}</i>${J.trust(x) || '—'}</span>` +
            J.result(x, curRes, isDue(date, it)) +
            `<button type="button" class="ib" data-act="edit-item" title="${tr('編集・削除', '편집·삭제')}" aria-label="${tr('編集・削除', '편집·삭제')}">✎</button>` + J.detail(x, r.slot) + '</li>';
        }).join('') + '</ul></section>';
    }).join('') + pager(pg, total, PAGE_PER) + '</div>';
  };
  const recs = opts.compact && J ? compact() : rounds.length ? rounds.slice(0, ROUNDN).map(({ p, date, r, its }, i) => {
    const st = calcStats(its), canCheck = date <= due;
    const from = md(kstDay(Date.parse(date + 'T00:00:00+09:00') + rDays * 864e5));
    const statLabel = isFolMode
      ? `${st.n}${tr('人', '명')} · ${tr('確認', '확인')} ${st.chk}${st.chk ? ' · ' + tr('フォロー返し', '팔로우 답례') + ' ' + pct(st.fb, st.chk) + '%' : ''}${J ? J.roundStat(its) : ''}`
      : `${st.n}${tr('人', '명')} · ${tr('確認', '확인')} ${st.chk}${st.lchk ? ' · ' + tr('フォロー返し', '팔로우 답례') + ' ' + pct(st.lfb, st.lchk) + '%' : ''}${J ? J.roundStat(its) : ''}`;
    return `<details class="card rnd"${i === 0 ? ' open' : ''} data-p="${esc(p)}" data-d="${esc(date)}" data-rid="${esc(r.id)}">` +
      `<summary><div class="rnd-hd"><span><b>${md(date)}${date === today ? ' ' + tr('今日', '오늘') : ''}${r.slot ? ' ' + esc(r.slot) : ''}</b> ${esc(chName(p, r.ch))}${r.strategy ? ` <span class="strat">${esc(r.strategy)}</span>` : ''} <span class="meta">${statLabel}${!canCheck && st.chk < st.n ? ' · ' + tr(`${from}から確認`, `${from}부터 확인`) : ''}</span></span>` +
      `<span class="rnd-acts"><button type="button" class="logbtn sm" data-act="add-to-round" data-p="${esc(p)}" data-d="${esc(date)}" data-ch="${esc(r.ch)}" data-slot="${esc(r.slot || '')}" data-strat="${esc(r.strategy || '')}" title="${tr('この回に相手を追加', '이 회차에 상대 추가')}">+ ${tr('追加', '추가')}</button>` +
      `<button type="button" class="logbtn sm" data-act="edit-round">${tr('回を編集', '회차 편집')}</button>` +
      `<button type="button" class="logbtn sm dng" data-act="del-round">${tr('削除', '삭제')}</button></span></div></summary>` +
      `<div class="rnd-edit-slot"></div>` +
      `<ul class="its">` +
      its.map((it) => {
        const curRes = isFolMode ? (!it.res ? '' : it.res.fb ? 'fb' : it.res.lb ? 'lb' : 'none') : resKey(it.res);
        const tms = [it.lt ? tr('いいね ', '좋아요 ') + hm(it.lt) : '', it.ft ? tr('フォロー ', '팔로우 ') + hm(it.ft) : ''].filter(Boolean).join('・');
        const sub = [tms ? `<span class="tms" title="${tr('いいね・フォローした時刻（韓国時間）', '좋아요·팔로우한 시각(한국 시간)')}">${tms}</span>` : esc(AL[it.act] || it.act), it.tag ? '#' + esc(it.tag) : '', it.url ? `<a href="${esc(it.url)}" target="_blank" rel="noopener">${tr('投稿', '게시물')}</a>` : '', it.why ? esc(it.why) : ''].filter(Boolean).join('　');
        // 見やすい形（2026-12-17 remitech「ユーザー名といいねした判断の根拠、フォローしてくれる予想の確率くらいかな」）：
        // 1行目 ユーザー名と見込み、2行目 判断、3行目 実際（結果）と編集、4行目 時刻・メモ（小さく）
        if (J) { const ch = J.chips({ ...it, p, date, ch: r.ch });
          return `<li data-idx="${it._idx}" class="jl"><div class="jr1"><a class="ac" href="${esc(profUrl(r.ch, it.acct))}" target="_blank" rel="noopener">${esc(it.acct)}</a>${isOurs(it) ? `<span class="tg">${AUD_LB()[it.aud]}</span>` : ''}${ch.est}` +
          `${typeof it.pred === 'number' ? `<span class="pd" title="${tr('記録した人が付けた予測', '기록한 사람이 붙인 예측')}">${tr('予測 ', '예측 ')}${it.pred}%</span>` : ''}</div>` +
          (ch.tags ? `<div class="jr2">${ch.tags}</div>` : '') +
          `<div class="jr3">` + (J.result ? J.result({ ...it, p, date, ch: r.ch }, curRes, isDue(date, it)) : `<label class="rsl">${tr('実際', '실제')} <select class="rs" aria-label="${tr('実際', '실제')}" data-p="${esc(p)}" data-d="${esc(date)}" data-a="${esc(it.acct)}" data-v="${curRes}">${resOpts.map(([v, l]) => `<option value="${v}"${curRes === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></label>`) +
          `<span class="its-acts"><button type="button" class="logbtn sm" data-act="edit-item" title="${tr('編集', '편집')}">✎</button><button type="button" class="logbtn sm dng" data-act="del-item" title="${tr('削除', '삭제')}">×</button></span></div>` +
          `<span class="why">${sub}</span></li>`; }
        return `<li data-idx="${it._idx}"><a class="ac" href="${esc(profUrl(r.ch, it.acct))}" target="_blank" rel="noopener">${esc(it.acct)}</a>` +
          `<span class="act">${esc(AL[it.act] || it.act)}</span>${it.tag ? `<span class="tg">#${esc(it.tag)}</span>` : ''}` +
          `${it.url ? `<a class="tg" href="${esc(it.url)}" target="_blank" rel="noopener">${tr('投稿', '게시물')}</a>` : ''}` +
          `${typeof it.pred === 'number' ? `<span class="pd" title="${tr('フォロー返しの予想確率', '팔로우 답례 예상 확률')}">${it.pred}%</span>` : ''}` +
          (`<select class="rs" aria-label="${tr('結果', '결과')}" data-p="${esc(p)}" data-d="${esc(date)}" data-a="${esc(it.acct)}" data-v="${curRes}">${resOpts.map(([v, l]) => `<option value="${v}"${curRes === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>`) +
          `<span class="its-acts"><button type="button" class="logbtn sm" data-act="edit-item" title="${tr('編集', '편집')}">✎</button><button type="button" class="logbtn sm dng" data-act="del-item" title="${tr('削除', '삭제')}">×</button></span>` +
          `${it.why ? `<span class="why">${esc(it.why)}</span>` : ''}</li>`;
      }).join('') + '</ul></details>';
  }).join('') + (rounds.length > ROUNDN ? `<div class="logbar"><button type="button" class="logbtn" data-morer>${tr(`前の回を見る（あと${rounds.length - ROUNDN}回）`, `이전 회차 보기(남은 ${rounds.length - ROUNDN}회)`)}</button></div>` : '') : `<div class="card"><p class="none">${tr('まだ記録がありません。上の「＋ 新しい記録を追加」から登録できます。', '아직 기록이 없습니다. 위의 "+ 새 기록 추가"에서 등록할 수 있습니다.')}</p></div>`;

  el.innerHTML = datalists + filt + addPanel + recs;
  if (J) J.live(el.querySelector(`#${mode}-addBox form`));
  if (preset) el.querySelector(`#${mode}-addBox [name="acct"]`)?.focus();

  // イベント委譲（1回だけバインド）
  if (!el.dataset.logBound) {
    el.dataset.logBound = '1';
    el.addEventListener('change', async (e) => {
      const f = e.target.dataset?.fsel; if (!f) return;
      await { lf: opts.onFilter, sf: opts.onStateFilter, cf: opts.onChFilter }[f]?.(e.target.value);
      el.querySelector(`[data-fsel="${f}"]`)?.focus();
    });
    el.addEventListener('click', async (e) => {
      const row = e.target.closest('li.cr');
      if (row && !e.target.closest('a,button,select,form,input,textarea,label,.cdet')) { const d = row.querySelector(':scope > .cdet'); if (d) { d.hidden = !d.hidden; row.classList.toggle('open', !d.hidden); } return; }
      if (e.target.closest('button[data-morer]')) { ROUNDN += 30; opts.onMore?.(); return; }
      const pb = e.target.closest('button[data-flpg]');
      if (pb) { opts.onPage?.(+pb.dataset.flpg); return; }
      const btn = e.target.closest('button[data-act]');
      if (!btn) return;
      const act = btn.dataset.act;
      const addBox = document.getElementById(`${mode}-addBox`);
      if (act === 'toggle-add') { addBox.hidden = !addBox.hidden; if (!addBox.hidden) addBox.querySelector('[name="acct"]')?.focus(); return; }
      if (act === 'cancel-add') { addBox.hidden = true; return; }
      if (act === 'add-to-round') {
        e.preventDefault(); e.stopPropagation();
        addBox.hidden = false;
        const form = addBox.querySelector('form');
        form.p.value = btn.dataset.p; form.date.value = btn.dataset.d; form.ch.value = btn.dataset.ch;
        form.slot.value = btn.dataset.slot; form.strategy.value = btn.dataset.strat;
        form.acct.focus();
        addBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        return;
      }
      const rndEl = btn.closest('.rnd');
      if (!rndEl) return;
      const p = rndEl.dataset.p, date = rndEl.dataset.d, rid = rndEl.dataset.rid;
      if (act === 'del-round') {
        e.preventDefault(); e.stopPropagation();
        if (!confirm(tr(`${date} のこの回の記録をすべて削除しますか？`, `${date} 이 회차의 기록을 모두 삭제할까요?`))) return;
        btn.disabled = true;
        try { await deleteRound(p, date, rid); await opts.onChanged(); } catch (err) { alert(err.message); btn.disabled = false; }
        return;
      }
      if (act === 'edit-round') {
        e.preventDefault(); e.stopPropagation();
        rndEl.open = true;
        const slotEl = rndEl.querySelector('.rnd-edit-slot');
        if (slotEl.innerHTML) { slotEl.innerHTML = ''; return; }
        const curDoc = docs.find(([qp]) => qp === p)?.[1];
        const curR = curDoc?.days?.find((d) => d.date === date)?.rounds?.find((r) => r.id === rid);
        if (!curR) return;
        slotEl.innerHTML = `<form class="logf item-edit" data-form="edit-round" data-p="${esc(p)}" data-d="${esc(date)}" data-rid="${esc(rid)}">` +
          `<div class="row"><label>${tr('日付', '날짜')}<input type="date" name="date" value="${esc(date)}" required></label>` +
          `<label>SNS<select name="ch"><option value="X"${curR.ch === 'X' ? ' selected' : ''}>X</option><option value="IG"${curR.ch === 'IG' ? ' selected' : ''}>Instagram</option></select></label>` +
          `<label>${tr('時間帯', '시간대')}<input type="text" name="slot" value="${esc(curR.slot || '')}" placeholder="13:00"></label>` +
          `<label>${tr('やり方', '방법')}<input type="text" name="strategy" value="${esc(curR.strategy || '')}"></label></div>` +
          `<div class="acts"><button type="submit" class="logbtn pri sm">${tr('保存', '저장')}</button><button type="button" class="logbtn sm" data-act="close-rnd-edit">${tr('キャンセル', '취소')}</button>${opts.compact ? `<button type="button" class="logbtn sm dng" data-act="del-round">${tr('この回を削除', '이 회차 삭제')}</button>` : ''}<span class="logmsg" data-msg></span></div></form>`;
        return;
      }
      if (act === 'close-rnd-edit') { rndEl.querySelector('.rnd-edit-slot').innerHTML = ''; return; }
      const li = btn.closest('[data-idx]');
      if (!li) return;
      const idx = +li.dataset.idx;
      if (act === 'del-item') {
        if (!confirm(tr('この相手の記録を削除しますか？', '이 상대의 기록을 삭제할까요?'))) return;
        btn.disabled = true;
        try { await deleteItem(p, date, rid, idx); await opts.onChanged(); } catch (err) { alert(err.message); btn.disabled = false; }
        return;
      }
      if (act === 'edit-item') {
        const old = li.querySelector('.item-edit');
        if (old) { old.remove(); return; }
        const curDoc = docs.find(([qp]) => qp === p)?.[1];
        const curIt = curDoc?.days?.find((d) => d.date === date)?.rounds?.find((r) => r.id === rid)?.items?.[idx];
        if (!curIt) return;
        const formHtml = `<form class="logf item-edit" data-form="edit-item" data-p="${esc(p)}" data-d="${esc(date)}" data-rid="${esc(rid)}" data-idx="${idx}">` +
          `<div class="row"><label>${tr('相手アカウント', '상대 계정')}<input type="text" name="acct" value="${esc(curIt.acct)}" required></label>` +
          `<label>${tr('行動', '행동')}<select name="act">${['like', 'both', 'follow'].map((a) => `<option value="${a}"${curIt.act === a ? ' selected' : ''}>${esc(ACT_LB()[a])}</option>`).join('')}</select></label>` +
          (isFolMode ? '' : audField(curIt)) +
          `<label>${tr('タグ', '태그')}<input type="text" name="tag" value="${esc(curIt.tag || '')}"></label>` +
          `<label>${tr('予想確率 (%)', '예상 확률 (%)')}<input type="number" name="pred" min="0" max="100" value="${typeof curIt.pred === 'number' ? curIt.pred : ''}"></label></div>` +
          `<div class="row"><label>${tr('投稿URL', '게시물 URL')}<input type="url" name="url" value="${esc(curIt.url || '')}"></label>` +
          `<label>${tr('理由', '이유')}<input type="text" name="why" value="${esc(curIt.why || '')}" placeholder="${tr('見出しのように短く', '헤드라인처럼 짧게')}"></label></div>` +
          `<div class="row"><label>${tr('いいねした時刻', '좋아요한 시각')}<input type="time" name="lt" value="${hm(curIt.lt)}"></label>` +
          `<label>${tr('フォローした時刻', '팔로우한 시각')}<input type="time" name="ft" value="${hm(curIt.ft)}"></label></div>` +
          (J ? J.fields(curIt) : '') +
          `<div class="acts"><button type="submit" class="logbtn pri sm">${tr('更新', '수정')}</button><button type="button" class="logbtn sm" data-act="close-item-edit">${tr('キャンセル', '취소')}</button>${opts.compact ? `<button type="button" class="logbtn sm dng" data-act="del-item">${tr('この相手を削除', '이 상대 삭제')}</button>` : ''}<span class="logmsg" data-msg></span></div></form>`;
        li.insertAdjacentHTML('beforeend', formHtml);
        if (J) J.live(li.querySelector('.item-edit'));
        return;
      }
      if (act === 'close-item-edit') { li.querySelector('.item-edit')?.remove(); }
    });

    if (J) {
      el.addEventListener('input', (e) => { const f = e.target.closest('form.logf'); if (f) J.live(f, e.target); });
      el.addEventListener('change', (e) => { const f = e.target.closest('form.logf'); if (f) J.live(f, e.target); });
    }
    el.addEventListener('submit', async (e) => {
      const form = e.target.closest('form.logf');
      if (!form) return;
      e.preventDefault();
      const kind = form.dataset.form;
      const msg = form.querySelector('[data-msg]');
      const sub = form.querySelector('button[type="submit"]');
      if (sub) sub.disabled = true;
      if (msg) { msg.className = 'logmsg'; msg.textContent = tr('保存中…', '저장 중…'); }
      try {
        if (kind === 'add') {
          const accts = form.acct.value.split(/[\s,、]+/).map((s) => s.trim()).filter(Boolean);
          if (!accts.length) throw new Error(tr('相手アカウントを入力してください', '상대 계정을 입력해 주세요'));
          const items = accts.map((acct) => ({
            acct, act: form.act.value, ...(form.aud?.value ? { aud: form.aud.value } : {}), tag: form.tag.value.trim(),
            pred: form.pred.value, url: form.url.value.trim(), why: form.why.value.trim(), ...(J ? J.read(form) : {}),
            ...(form.at.value ? { lt: form.act.value !== 'follow' ? form.at.value : undefined, ft: form.act.value !== 'like' ? form.at.value : undefined } : {}),
          }));
          const res = await add(form.p.value, {
            date: form.date.value, ch: form.ch.value, slot: form.slot.value.trim(),
            strategy: form.strategy.value.trim(), by: 'owner', items,
          });
          form.acct.value = ''; form.why.value = ''; form.url.value = '';
          if (J) J.reset(form);
          if (msg) msg.textContent = res.hold ? window.followCheck.holdMsg(res.hold) : tr(`${items.length}件追加しました`, `${items.length}건 추가했습니다`);
          await opts.onChanged('add');
        } else if (kind === 'edit-item') {
          await updateItem(form.dataset.p, form.dataset.d, form.dataset.rid, +form.dataset.idx, {
            acct: form.acct.value.trim(), act: form.act.value, ...(form.aud ? { aud: form.aud.value } : {}), tag: form.tag.value.trim(),
            pred: form.pred.value === '' ? null : +form.pred.value, url: form.url.value.trim(), why: form.why.value.trim(), ...(J ? J.read(form) : {}),
            lt: form.lt.value, ft: form.ft.value,
          });
          await opts.onChanged();
        } else if (kind === 'edit-round') {
          await updateRound(form.dataset.p, form.dataset.d, form.dataset.rid, {
            date: form.date.value, ch: form.ch.value, slot: form.slot.value.trim(), strategy: form.strategy.value.trim(),
          });
          await opts.onChanged();
        }
      } catch (err) {
        if (msg) { msg.className = 'logmsg err'; msg.textContent = err.message || tr('保存できませんでした', '저장하지 못했습니다'); }
      } finally { if (sub) sub.disabled = false; }
    });
  }
}

// ---- 表示制御 ----
const anaBox = () => document.getElementById('anaBody');
const logBox = () => document.getElementById('likeLogBody');

async function ensureCache(force) {
  if (force || !CACHE) CACHE = await loadAll();
  return CACHE;
}
function errHtml(e) {
  return `<div class="card"><p class="none">${e.login ? tr('見るにはオーナーのログインが必要です（右上からログイン）。', '보려면 오너 로그인이 필요합니다(오른쪽 위에서 로그인).') : tr('読みこめませんでした。少し待ってから開きなおしてください。', '불러오지 못했습니다. 잠시 후 다시 열어 주세요.')}</p></div>`;
}
export async function drawAnalysis(force) {
  const el = anaBox(); if (!el || busy) return;
  if (document.getElementById('analysis').hidden && !force) return;
  busy = true;
  try { renderAnalysis(el, await ensureCache(force)); }
  catch (e) { el.innerHTML = errHtml(e); }
  finally { busy = false; }
}
export async function drawLog(force) {
  const el = logBox(); if (!el || busy) return;
  if (document.getElementById('like-log').hidden && !force) return;
  busy = true;
  try {
    const docs = await ensureCache(force);
    renderLogSection(el, docs, {
      mode: 'like', filter: LOG_FILTER, stateFilter: LOG_STATE, judge: LIKE_JUDGE,
      onFilter: (f) => { LOG_FILTER = f; if (CACHE) return drawLog(false); },
      onStateFilter: (s) => { LOG_STATE = s; if (CACHE) return drawLog(false); },
      onMore: () => drawLog(false),
      onChanged: () => drawLog(true),
    });
  } catch (e) { el.innerHTML = errHtml(e); }
  finally { busy = false; }
}
export function openLogAdd(preset) {
  PENDING_ADD = preset || {};
  if (location.hash === '#like-log') drawLog(false);
  else location.hash = '#like-log';
}
window.openLikeLogAdd = openLogAdd;
export const draw = drawAnalysis;
function redrawVisible() {
  if (!document.getElementById('analysis')?.hidden) drawAnalysis(true);
  if (!document.getElementById('like-log')?.hidden) drawLog(true);
}

// 絞り込み・結果の選択
document.addEventListener('click', (e) => { const b = e.target.closest('#anaBody [data-ra], #anaBody [data-more]'); if (!b || !CACHE) return; const k = b.dataset.ra ? 'ra' : 'more'; if (k === 'ra') RA = b.dataset.ra; else RMORE = !RMORE; renderAnalysis(anaBox(), CACHE); document.querySelector(k === 'ra' ? `#anaBody [data-ra="${RA}"]` : '#anaBody [data-more]')?.focus(); });
document.addEventListener('change', async (e) => {
  const s = e.target.closest('#likeLogBody select.rs, #anaBody select.rs'); if (!s) return;
  const v = s.value, map = { '': null, fb: { fb: true }, lb: { lb: true }, cm: { cm: true }, both: { fb: true, lb: true }, none: { fb: false, lb: false } };
  s.disabled = true;
  try { await results(s.dataset.p, s.dataset.d, { [s.dataset.a]: map[v] }, 'owner'); }
  catch { s.value = s.dataset.v; s.disabled = false; s.classList.add('err'); s.title = tr('保存できませんでした', '저장하지 못했습니다'); }
});
// 分析のアカウントの選択（4ページで共通）
document.addEventListener('change', (e) => { if (e.target.id !== 'anaAcc') return; ACC = e.target.value; if (CACHE) renderAnalysis(anaBox(), CACHE); document.getElementById('anaAcc')?.focus(); });
