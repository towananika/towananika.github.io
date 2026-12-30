// フォロー管理・フォロー点検・フォロー分析・フォロー記録（2026-12-11 remitech「フォロー作業タブを追加」、2026-12-14「フォロー作業もおなじく作業・分析・記録に分けて記録は生成編集削除」、
// 2026-12-17「フォローに関する作業をフォロー管理と名前を変更」。点検（30日・180日）と7日後・14日後の確認は follow-check.js）
// 記録は いいね分析 と同じ文書（ハブの /posts、likes-YYYY-MM）の act:'follow'（フォローだけ）・'both'（先にいいね＋フォロー）の相手。
// アカウントのフォロワー数・フォロー数は同じ文書の counts[ch][date] = { followers, following, by, at }（運用アカウントは フォロワー＞フォロー を保つ）。
import { tr } from '/remitech/owner/owner-nav.js?v=17';
import { checkLikes, PROJ, UNF_DAYS, FOLLOW_DAYS, isDue, kstDay, prevMonth, esc, md, pct, rate, chName, calcStats, groupBy, get as getDoc, renderLogSection, results, folResults, setKinds, predModel } from './like-log.js?v=43';
import { makeJudge, KL, TL, trustWhy, trustBadge } from './judge.js?v=25';
import { REFOLLOW_DAYS, FB_WAIT_DAYS, refollowAt, loadRegs, syncBack, summarize, renderCheck, bindCheck, setFilter, FB_LIMIT, FB_ROUND, FB_TIMES, REACT_MIN, scoreRule, badRule, SCORE_DAYS, HOLD_DAYS, add as fcAdd, syncMutual, isOwn } from './follow-check.js?v=49';
// フォローしてくれる見込み（2026-12-17 remitech「フォローしたとき、どういう判断でフォローしたかを記録する。また、その判断がのちに合ってか、みればいい」
// 「予想と実際（フォローしたかどうか）をあとの記録でみれるようにすればいいね」）。計算は odds-core.js
import { REASONS, kindOf, MIN_N, model as oddsModel, predict as oddsPredict, fmtPct, showPct, showScore, wilson, trustOf, features, SRC, TRUST_HIGH_N, folStage, needCheck, settled, matchDue, followersComplete, FOLLOWERS_MIN_RATIO, plusDays } from './odds-core.js?v=21';
import { overall, sureOf, effectOf, DAYS as OV_DAYS } from './overall-core.js?v=10';

const C = window.PostsCore;
C.setToken(() => (window.triToken ? window.triToken() : ''));
const PER_DAY = 10;
// あと何人フォローできるか（2026-12-17 本人「その基準案を採用する」）：ふだんは フォロワー＞フォロー（フォロワー−フォロー−1）。
// X はフォロー数が500を超えたら「フォロー ≦ フォロワー×0.6」も目安にする（X の Tweepcred の規則：フォロー>500 かつ フォロー/フォロワー>0.6 で評価を割り引く）。IG は対象外
export const X_FOLLOW_SOFT = 500, X_RATIO = 0.6;
// よい割合（うちの目安）：フォロー÷フォロワー
export const GOOD_RATIO = 0.9;
export function roomOf(ch, followers, following) {
  const base = Math.min(Math.floor(followers * GOOD_RATIO), followers - 1) - following;
  if (ch !== 'X') return { room: base, ratio: false };
  const cap = Math.max(X_FOLLOW_SOFT - following, Math.floor(followers * X_RATIO) - following);
  return cap < base ? { room: cap, ratio: true } : { room: base, ratio: false };
}
const isFol = (it) => it.act === 'follow' || it.act === 'both';
const kOf = (a) => String(a || '').trim().replace(/^@/, '').toLowerCase();
const nf = (n) => (typeof n === 'number' ? n.toLocaleString('ja-JP') : '—');

// ---- 読み書き ----
async function counts(p, ch, v, date) {
  if (!PROJ[p]) throw new Error('project: ' + p);
  date = date || kstDay(); ch = ch === 'IG' ? 'IG' : 'X';
  const n = (x) => (x === undefined || x === null || x === '' ? null : Math.round(+x));
  const followers = n(v.followers), following = n(v.following);
  if ([followers, following].some((x) => x === null || Number.isNaN(x) || x < 0)) throw new Error('followers / following: number');
  const doc = await getDoc(p, date.slice(0, 7));
  doc.counts = doc.counts || {}; doc.counts[ch] = doc.counts[ch] || {};
  doc.counts[ch][date] = { followers, following, by: v.by || 'ai', at: new Date().toISOString() };
  const r = await C.put(p, doc);
  if (r.status !== 200) throw new Error('save ' + r.status + ' ' + (r.error || ''));
  CACHE = null;
  redrawVisible();
  return { ok: true, p, ch, date, followers, following, ...roomOf(ch, followers, following) };
}
async function add(p, round) {
  if (!window.likeLog) throw new Error('likeLog not loaded');
  // 判断（rs）・相手の数（tf/tg/age）・時刻（ft）はそのまま渡す。見込み（est）と時刻は likeLog.add が自動で入れる
  const items = (round.items || []).map((it) => ({ ...it, act: it.act === 'both' ? 'both' : 'follow' }));
  const r = await window.likeLog.add(p, { strategy: 'フォロー追加', ...round, items });
  CACHE = null;
  redrawVisible();
  return r;
}
// ---- 答え合わせをまとめて（2026-12-17 remitech「答え合わせの時点が必要かも…フォローリストで確認できるのなら、それはいいかも」） ----
// 時点：毎日1回、9時の回の最初。そのアカウントのフォロワー一覧を1回読み、フォローした日から7日の相手（返したかを見る）と14日の相手（解除の判断と返し率の答え）、
// をまとめて入れる。同じ一覧で、フォロー管理の全員の「うちをフォローしているか」も新しくする（点数に使う。2026-12-24）。反応は通知から（2026-12-23 本人「折衷案にする」）
// followLog.due('hiyoko','X') → いま確認が要る相手（stage：7・14）
// followLog.checkDue('hiyoko','X',{ followers:[…一覧の全員], total: フォロワー数, reacted:[…通知で反応した人], dry:true }) → まとめて入れる（dry は試しだけ）
async function dueOf(p, ch) {
  const docs = await ensureCache(true);
  return flatFol(docs).filter((x) => x.p === p && x.ch === ch && !isOwn(x.acct) && needCheck(x)).map((x) => ({ ...x, stage: folStage(x) === 'final' ? 14 : 7 }));
}
const dueRow = ({ acct, date, stage, back }) => ({ acct, date, stage, ...(back === undefined ? {} : { back }) });
async function due(p, ch) {
  ch = ch === 'IG' ? 'IG' : 'X';
  return (await dueOf(p, ch)).map(dueRow);
}
async function checkDue(p, ch, o = {}) {
  ch = ch === 'IG' ? 'IG' : 'X';
  const fl = Array.isArray(o.followers) ? o.followers : null;
  if (!fl) throw new Error('followers: フォロワー一覧（全員）が要る');
  if (!o.force && !followersComplete(fl.length, o.total)) throw new Error(`followers: 一覧 ${fl.length}人がフォロワー数 ${o.total ?? '?'} の${FOLLOWERS_MIN_RATIO * 100}%に足りない（全部読めていないと「返していない」と誤るので止めた）`);
  const m = matchDue(await dueOf(p, ch), o), at = new Date().toISOString();
  const n = (f) => m.filter(f).length;
  const sum = { checked: m.length, day7: n((x) => x.stage === 7), day14: n((x) => x.stage === 14), back: n((x) => x.back === true), react: n((x) => x.back === 'react'), none: n((x) => x.back === false), at };
  const list = m.map(dueRow);
  if (o.dry) return { ...sum, dry: !!o.dry, list };
  const byDate = {};
  for (const x of m) (byDate[x.date] ||= {})[x.acct] = x.back;
  for (const [date, map] of Object.entries(byDate)) await folResults(p, date, map, 'ai', { at, note: 'followers-list' });
  const items = m.filter((x) => x.back).map((x) => ({ acct: x.acct, followed: x.date, from: x.back === true ? 'follow' : 'react' }));
  if (items.length) await fcAdd(p, { ch, items, by: 'ai' });
  if (followersComplete(fl.length, o.total)) {
    // いいねだけの相手も、同じ一覧で「返した・返していない」を入れる（2026-12-28）。いいねの前からのフォロワーは入れない
    const box = Object.fromEntries((await window.followCheck.list(p, ch)).map((e) => [String(e.acct).replace(/^@/, '').toLowerCase(), e]));
    sum.likes = await checkLikes(p, ch, fl, { at, before: (a, d) => { const e = box[String(a).replace(/^@/, '').toLowerCase()]; return !!e && ['fb', 'old'].includes(e.from) && e.since <= d && e.mutual !== false; } });
    sum.mutual = await syncMutual(p, ch, fl);
  }   // 一覧が足りないとき（force）は「外した」と誤るので入れない
  CACHE = null;
  return { ...sum, list };
}
window.followLog = { add, counts, due, checkDue, setKinds, PER_DAY, UNF_DAYS, FOLLOW_DAYS };

// ---- 見込み（AI もここから） ----
const numsOf = (o) => { const n = (v) => (v === '' || v === null || v === undefined || Number.isNaN(+v) ? undefined : +v); return { tf: n(o.tf), tg: n(o.tg), age: n(o.age) }; };
// 分析の表＝フォローした相手だけ。見込み（予測）＝いいねも含めた全部の記録（predModel）
function modelOf(docs) { if (!docs._odds) docs._odds = oddsModel(flatFol(docs), flatAll(docs)); return docs._odds; }
// followOdds.predict('hiyoko', { ch:'X', act:'both', rs:['notif','en'], tf:800, tg:1200, age:20, acct:'@abc' }) → { pct, sure, used, base, checked }
async function predictApi(p, it = {}) {
  const docs = await ensureCache(), m = predModel(docs), ch = it.ch === 'IG' ? 'IG' : 'X';
  const r = oddsPredict(m, { ...it, ...numsOf(it), p, ch: it.ch === 'IG' ? 'IG' : 'X', act: ['like', 'follow', 'both'].includes(it.act) ? it.act : 'follow', date: it.date || kstDay(), _new: true });
  // hold＝解除して90日たっていない相手の、次にフォローできる日（それまではフォローしない）
  const hold = refollowAt(docs.regs?.[p]?.people?.[ch]?.[kOf(it.acct)], it.date || kstDay());
  return { pct: r.pct, sure: r.sure, used: r.used, base: fmtPct(m.p0), checked: m.n, ...(hold ? { hold } : {}) };
}
// 候補を見込みの高い順に（相手選びに使う）
async function rankApi(p, list = []) {
  const out = [];
  for (const it of list) out.push({ ...it, ...(await predictApi(p, it)) });
  return out.sort((a, b) => !!a.hold - !!b.hold || b.pct - a.pct);   // まだフォローしない相手は最後
}
async function summaryApi() {
  const m = modelOf(await ensureCache());
  return { base: fmtPct(m.p0), checked: m.n, followedBack: m.fb, reasons: REASONS.map((r) => { const x = m.rows.get(r.k); return { k: r.k, name: r.ja, used: x.used, checked: x.n, back: x.k, est: fmtPct(x.est), verdict: x.verdict }; }) };
}
window.followOdds = { predict: predictApi, rank: rankApi, summary: summaryApi, reasons: REASONS.map((r) => r.k) };

const RL = (r) => tr(r.ja, r.ko);
const JUDGE = makeJudge({ mode: 'follow', getModel: () => (CACHE ? predModel(CACHE) : null), getTrust: () => (CACHE ? modelOf(CACHE).trust : null) });

// ---- データ読み込み ----
let CACHE = null, ANA_FILTER = 'all', LOG_FILTER = 'all', LOG_STATE = 'all', LOG_CH = 'all', LOG_PG = 0, busy = false;
document.addEventListener('likelog-changed', () => { CACHE = null; });
document.addEventListener('fcheck-changed', () => { CACHE = null; });

async function loadAll() {
  const m = kstDay().slice(0, 7), months = [m, prevMonth(m)], docs = [];
  const j = (u) => fetch(u, { cache: 'no-cache' }).then((r) => r.json()).catch(() => null);
  const [kpi, ch] = await Promise.all([j('/remitech/kpi.json'), j('/remitech/chores.json')]);
  await Promise.all(Object.keys(PROJ).map(async (p) => {
    const l = await C.list(p);
    if (l.status === 401 || l.status === 403) throw Object.assign(new Error('login'), { login: true });
    const names = (l.list || []).map((x) => x.name).filter((n) => /^likes-\d{4}-\d{2}$/.test(n) && months.includes(n.slice(6)));
    docs.push(...await Promise.all(names.map(async (n) => [p, await getDoc(p, n.slice(6))])));
  }));
  docs.kpi = kpi; docs.ch = ch;
  docs.regs = await loadRegs();
  if (await syncBack(docs, docs.regs)) docs.regs = await loadRegs();
  return docs;
}
function accounts(docs) {
  const out = [];
  for (const li of docs.ch?.lists || []) {
    if (li.title || (li.kind && li.kind !== 'follow')) continue;
    const t = (li.tasks || []).filter((x) => /follow\s*[+-]/i.test(x.task || ''));
    if (!t.length) continue;
    const addT = t.find((x) => /follow\s*\+/i.test(x.task)), unT = t.find((x) => /follow\s*-/i.test(x.task));
    out.push({ p: li.channel, ch: li.platform, add: addT ? +(addT.task.match(/\d+/) || [0])[0] : 0, un: unT ? +(unT.task.match(/\d+/) || [0])[0] : 0 });
  }
  return out;
}
function lastCount(docs, p, ch) {
  let best = null;
  for (const [q, doc] of docs) if (q === p) for (const [d, v] of Object.entries(doc.counts?.[ch] || {})) if (!best || d > best.date) best = { date: d, ...v };
  const k = (docs.kpi?.rows || []).filter((r) => r.channel === p && r.platform === ch && typeof r.followers === 'number').sort((a, b) => (a.date < b.date ? 1 : -1))[0];
  if (k && (!best || k.date > best.date)) return { date: k.date, followers: k.followers, following: best ? best.following : null, fdate: best ? best.date : null };
  return best ? { ...best, fdate: best.date } : null;
}
function flatAll(docs) {
  const out = [];
  for (const [p, doc] of docs) for (const d of doc.days || []) for (const r of d.rounds || []) for (const it of r.items || []) out.push({ p, ch: r.ch, acct: it.acct, date: d.date });
  return out;
}
function flatFol(docs) {
  const out = [];
  for (const [p, doc] of docs) for (const d of doc.days || []) for (const r of d.rounds || []) for (const it of r.items || [])
    if (isFol(it)) {
      // 14日の日より前に分かった「返した」は、その日まで率に入れない（early の印がない古い記録もそろえる）
      const end = plusDays(d.date, FOLLOW_DAYS), res = it.res?.fb && !it.res.early && end > kstDay() ? { ...it.res, early: end } : it.res;
      out.push({ ...it, ...(res ? { res } : {}), p, date: d.date, ch: r.ch, slot: r.slot, strategy: r.strategy || '', round: r.id });
    }
  return out;
}

// ---- 1. フォロー作業画面 ----
function renderWork(el, docs) {
  const items = flatFol(docs), today = kstDay();
  const accs = accounts(docs), asOfs = new Set(), todo = [];
  const rows = accs.map((a) => {
    const c = lastCount(docs, a.p, a.ch), mine = items.filter((x) => x.p === a.p && x.ch === a.ch);
    const todayN = mine.filter((x) => x.date === today).length, sm = summarize(docs, docs.regs, a.p, a.ch);
    const lim = FB_LIMIT[a.ch];
    const fbTxt = !lim ? `${sm.fbToday}<small title="${tr('IG は上限なし', 'IG는 제한 없음')}">/${tr('上限なし', '제한 없음')}</small>` : sm.fbToday >= lim ? `<b class="warn" title="${tr('今日のフォローバックはここまで', '오늘 맞팔로우는 여기까지')}">${sm.fbToday}<small>/${lim}</small></b>` : `${sm.fbToday}<small>/${lim}</small>`;
    todo.push({ a, sm });
    const rm = c && typeof c.following === 'number' ? roomOf(a.ch, c.followers, c.following) : null, room = rm ? rm.room : null;
    const warn = room !== null && room < PER_DAY;
    const why = rm && rm.ratio ? tr(`X はフォロー${X_FOLLOW_SOFT}超で「フォロー≦フォロワー×${X_RATIO}」を目安に（超えると評価が下がる）。解除を先に`, `X는 팔로우 ${X_FOLLOW_SOFT} 초과 시 "팔로우≦팔로워×${X_RATIO}"를 기준으로(넘으면 평가가 내려감). 언팔로우 먼저`) : tr('フォロワー＞フォローを保つため、解除を先に', '팔로워>팔로우를 지키려면 언팔로우 먼저');
    const roomTxt = room === null ? '<small>—</small>' : room <= 0 ? `<b class="warn" title="${esc(why)}">${tr('休む', '쉬기')}</b>` : warn ? `<b class="warn" title="${esc(why)}">${room}${tr('人', '명')} ⚠</b>` : `<b${rm.ratio ? ` title="${esc(why.replace(/。.*$/, ''))}"` : ''}>${room}</b>${tr('人', '명')}`;
    const ratioTxt = rm && c.followers ? `${Math.round(c.following / c.followers * 100)}%` : '<small>—</small>';
    if (c) { asOfs.add(c.date); if (c.fdate) asOfs.add(c.fdate); }
    return `<tr><th scope="row">${esc(chName(a.p, a.ch))}</th><td>${nf(c?.followers)}</td><td>${nf(c?.following)}${rm ? `<small class="ts">${ratioTxt}</small>` : ''}</td><td class="rc">${ratioTxt}</td><td>${roomTxt}</td><td>${todayN}<small>/${a.add || PER_DAY}</small></td><td>${fbTxt}</td></tr>`;
  }).join('');
  // フォロー返し率の列は外した（2026-12-30 remitech「フォロー返しは中期に検証が必要なので、このページでは不要かも」）。記録と計算はそのまま、率は #follow-analysis-group のSNSごと
  const tAcc = accs.length ? `<h3>${tr('アカウント', '계정')}</h3><div class="card tbl"><table><thead><tr><th>SNS</th><th>${tr('フォロワー', '팔로워')}</th><th>${tr('フォロー', '팔로우')}</th><th class="rc" title="${tr('フォロー÷フォロワー', '팔로우÷팔로워')}">${tr('割合', '비율')}</th><th title="${tr(`フォロワー＞フォローを保ったまま、あと何人フォローできるか（X はフォロー${X_FOLLOW_SOFT}超なら フォロワー×${X_RATIO} まで）`, `팔로워>팔로우를 지키면서 몇 명 더 팔로우할 수 있는지(X는 팔로우 ${X_FOLLOW_SOFT} 초과면 팔로워×${X_RATIO}까지)`)}"><span class="tl">${tr('あとフォローできる', '더 팔로우 가능')}</span><span class="ts">${tr('あと', '여유')}</span></th><th><span class="tl">${tr('今日フォロー', '오늘 팔로우')}</span><span class="ts">${tr('今日', '오늘')}</span></th><th title="${tr(`今日のフォロバ（相手が先にフォローしてくれたので、うちがフォロー。1アカウント1日 IG ${FB_LIMIT.IG}人・X ${FB_LIMIT.X}人まで。フォロー追加とは別に数える）`, `오늘 맞팔(상대가 먼저 팔로우해서 우리가 팔로우. 계정당 하루 IG ${FB_LIMIT.IG}명·X ${FB_LIMIT.X}명까지. 팔로우 추가와 따로 셈)`)}"><span class="tl">${tr('今日フォロバ', '오늘 맞팔')}</span><span class="ts">${tr('フォロバ', '맞팔')}</span></th></tr></thead><tbody>${rows}</tbody></table>` +
    `<p class="foot">${asOfs.size ? tr(`数は ${[...asOfs].sort().map(md).join('・')} 時点。`, `숫자는 ${[...asOfs].sort().map(md).join('・')} 기준. `) : ''}${tr(`%＝フォロー÷フォロワー。目安は${Math.round(GOOD_RATIO * 100)}%まで。「休む」はフォロー追加を休み、解除を先に。`, `%=팔로우÷팔로워. 기준은 ${Math.round(GOOD_RATIO * 100)}%까지. 「쉬기」는 팔로우 추가를 쉬고 언팔로우를 먼저.`)} <a href="#follow-analysis-group">${tr('フォローを返してくれた率は「分析」で', '맞팔해 준 비율은 「분석」에서')}</a></p></div>` : '';

  const cntBtn = `<div class="logbar"><button type="button" class="logbtn" data-act="toggle-cnt">${tr('フォロワー・フォロー数を記録する', '팔로워·팔로우 수 기록하기')}</button></div>` +
    `<div class="card" id="fol-cntBox" hidden><form class="logf" data-form="cnt"><div class="row">` +
    `<label>${tr('プロジェクト', '프로젝트')}<select name="p">${Object.keys(PROJ).map((p) => `<option value="${p}">${esc(PROJ[p])}</option>`).join('')}</select></label>` +
    `<label>SNS<select name="ch"><option value="X">X</option><option value="IG">Instagram</option></select></label>` +
    `<label>${tr('日付', '날짜')}<input type="date" name="date" value="${today}" required></label>` +
    `</div><div class="row">` +
    `<label>${tr('フォロワー数', '팔로워 수')}<input type="number" name="followers" min="0" required></label>` +
    `<label>${tr('フォロー数', '팔로우 수')}<input type="number" name="following" min="0" required></label>` +
    `</div><div class="acts"><button type="submit" class="logbtn pri">${tr('保存する', '저장하기')}</button><button type="button" class="logbtn" data-act="cancel-cnt">${tr('閉じる', '닫기')}</button><span class="logmsg" data-msg></span></div></form></div>`;

  const T = { wait7: 0, wait14: 0, unf: 0, cand: 0, due: 0, low: 0, watch: 0 };
  for (const { sm } of todo) for (const k of Object.keys(T)) T[k] += sm[k];
  const tItem = (k, n, ja, ko) => `<li${n ? ' class="on"' : ''}><a href="#follow-check${['unf', 'cand'].includes(k) ? '' : '-work'}" data-fcgo="${k}"><b>${n}</b>${tr('人', '명')}</a> ${tr(ja, ko)}</li>`;
  const tTodo = todo.length ? `<h3>${tr('やること', '할 일')}</h3><div class="card"><ul class="fctodo">` +
    tItem('wait7', T.wait7, `先にフォローして${UNF_DAYS}日たった相手：フォローを返したか確認`, `먼저 팔로우하고 ${UNF_DAYS}일 지난 상대: 맞팔했는지 확인`) +
    tItem('unf', T.unf, `${FOLLOW_DAYS}日たっても返さず反応もない相手：解除する（減点のある人を先に）`, `${FOLLOW_DAYS}일 지나도 맞팔도 반응도 없는 상대: 언팔로우(감점이 있는 상대 먼저)`) +
    tItem('due', T.due, '点検の日が来た相手：反応と最近の投稿を見て点数を付ける', '점검일이 된 상대: 반응과 최근 게시물을 보고 점수 매기기') +
    tItem('cand', T.cand, '最優先解除・点数の改善なし・反応がなくなった相手：解除する', '최우선 언팔로우·점수 개선 없음·반응이 없어진 상대: 언팔로우') +
    tItem('wait14', T.wait14, `フォローから${FOLLOW_DAYS}日たった相手：返したか・反応があったかを確定する（どちらもなければ解除）`, `팔로우 ${FOLLOW_DAYS}일이 지난 상대: 맞팔·반응 결과 확정(둘 다 없으면 언팔로우)`) +
    `</ul><p class="foot">${tr(`解除候補（改善を待っている）${T.low}人・見守り中 ${T.watch}人。`, `언팔로우 후보(개선 대기) ${T.low}명·지켜보는 중 ${T.watch}명. `)}</p></div>` : '';

  el.innerHTML = tTodo + tAcc + cntBtn;

  if (!el.dataset.cntBound) {
    el.dataset.cntBound = '1';
    el.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-act]');
      if (!b) return;
      const box = document.getElementById('fol-cntBox');
      if (b.dataset.act === 'toggle-cnt') box.hidden = !box.hidden;
      if (b.dataset.act === 'cancel-cnt') box.hidden = true;
    });
    el.addEventListener('submit', async (e) => {
      const form = e.target.closest('form[data-form="cnt"]');
      if (!form) return;
      e.preventDefault();
      const msg = form.querySelector('[data-msg]'), sub = form.querySelector('button[type="submit"]');
      sub.disabled = true; msg.className = 'logmsg'; msg.textContent = tr('保存中…', '저장 중…');
      try {
        await counts(form.p.value, form.ch.value, { followers: form.followers.value, following: form.following.value, by: 'owner' }, form.date.value);
        msg.textContent = tr('保存しました', '저장했습니다');
      } catch (err) {
        msg.className = 'logmsg err'; msg.textContent = err.message || tr('保存できませんでした', '저장하지 못했습니다');
      } finally { sub.disabled = false; }
    });
  }
}

// 決まり（#follow-rules）：見出しだけ並べ、押すと中身が出る（2026-12-29 remitech「１ページにすべてを込めず、UIを改善」）。文は「<b>見出し</b>：中身」の形で書く
export function drawRules(el) {
  const rules = `<ul class="rules">` +
    `<li>${tr('<b>押すのは人</b>：フォロー・フォロバ・解除は、X も Instagram も人が押す。AI は記録・点数・分析をする。<a href="guide/#scope">任せられる範囲</a>・<a href="guide/#follow">フォローの手順</a>', '<b>누르는 것은 사람</b>: 팔로우·맞팔·언팔로우는 X도 Instagram도 사람이 누른다. AI는 기록·점수·분석을 한다. <a href="guide/#scope">맡길 수 있는 범위</a>·<a href="guide/#follow">팔로우 순서</a>')}</li>` +
    `<li>${tr(`<b>フォロー追加</b>：1アカウント1日<b>${PER_DAY}人</b>（12/12から。NACHA X だけ20人、12/21から）。時間は決めない。フォローする相手には先にいいね。`, `<b>팔로우 추가</b>: 계정당 하루 <b>${PER_DAY}명</b>(12/12부터. NACHA X만 20명, 12/21부터). 시간은 정하지 않는다. 팔로우할 상대에게는 먼저 좋아요.`)}</li>` +
    `<li>${tr(`<b>フォロー数の目安</b>：運用アカウントは フォロワー＞フォロー。<b>X はフォローが${X_FOLLOW_SOFT}人を超えたら「フォロー ≦ フォロワー×${X_RATIO}」</b>まで（超えると X の評価が下がる）。表の「あと」はこの線で数える。IG は対象外。`, `<b>팔로우 수 기준</b>: 운영 계정은 팔로워>팔로우. <b>X는 팔로우가 ${X_FOLLOW_SOFT}명을 넘으면 "팔로우 ≦ 팔로워×${X_RATIO}"</b>까지(넘으면 X 평가가 내려감). 표의 "여유"는 이 선으로 센다. IG는 대상 아님.`)}</li>` +
    `<li>${tr(`<b>フォロバ（フォローバック）</b>：相手が先にフォローしてくれたため、ボタンが活性化している人（お知らせ・通知）を<b>うちがフォローすること</b>（IG はホーム → お知らせ →「すべて見る」のフォローバックボタン）。最近フォローしてくれたありがたい人たちなので、<b>全員返す</b>（暗号資産・BOTかも・成人向けも。残すかは点数で決める）。平日の${FB_TIMES.join('時と')}時の2回（8時間以上あける）、X も IG も<b>1回${FB_ROUND.X}人まで</b>（1アカウント1日${FB_LIMIT.X}人）。超えた分は次の回へ。返す相手がいなければ休む。警告が出たら24時間止める。<b>フォロー追加（1日${PER_DAY}人）とは別に数える</b>（タスクには別の項目で出さない）。フォロバした人はフォロー管理に入れる。X は通知の返信・メンションにもいいね（いいね作業の件数には入れない）。`, `<b>맞팔(우리가 팔로우)</b>: 상대가 먼저 팔로우해서 버튼이 활성화된 사람(알림)을 <b>우리가 팔로우하는 것</b>(IG는 홈 → 알림 → "모두 보기"의 맞팔로우 버튼). 최근 팔로우해 준 고마운 사람들이므로 <b>모두 맞팔</b>(암호화폐·BOT일 수도·성인물도. 남길지는 점수로 정한다). 평일 ${FB_TIMES.join('시와 ')}시 2회(8시간 이상 간격), X도 IG도 <b>1회 ${FB_ROUND.X}명까지</b>(계정당 하루 ${FB_LIMIT.X}명). 넘으면 다음 회로. 맞팔할 상대가 없으면 쉰다. 경고가 나오면 24시간 멈춘다. <b>팔로우 추가(하루 ${PER_DAY}명)와 따로 센다</b>(태스크에는 따로 항목으로 내지 않음). 맞팔한 사람은 팔로우 관리에 넣는다. X는 알림의 답글·멘션에도 좋아요(좋아요 작업 횟수에는 넣지 않음).`)}</li>` +
    `<li>${tr('<b>フォロー返し</b>：うちのいいね・フォローなどの行動で、<b>相手がうちをフォローしてくれること</b>。<b>フォロー返し率が高い行動を分析して強化</b>し、フォロワーを増やす。', '<b>팔로우 답례</b>: 우리의 좋아요·팔로우 같은 행동으로 <b>상대가 우리를 팔로우해 주는 것</b>. <b>팔로우 답례율이 높은 행동을 분석·강화</b>해 팔로워를 늘린다.')}</li>` +
    `<li>${tr(`<b>A 先にフォローした相手</b>：言語は問わない。フォローした日から<b>${UNF_DAYS}日後</b>に見る。フォローを返した → B へ。返さなくても、こちらの投稿への反応（いいね・返信・リポストなど）が${REACT_MIN}回以上あれば続け、<b>${HOLD_DAYS}日ごとに見て、最近${SCORE_DAYS}日に反応があるかぎり残す</b>（フォローしてくれなくてもありがたい人）。なくなったら解除。どちらもない → まだ決めずに待ち、<b>${FOLLOW_DAYS}日後</b>にもう一度見て、それでもなければ解除する。返し率の答えもこのとき確定する。`, `<b>A 먼저 팔로우한 상대</b>: 언어는 상관없다. 팔로우한 날부터 <b>${UNF_DAYS}일 후</b> 본다. 맞팔함 → B로. 맞팔은 없어도 우리 게시물에 반응(좋아요·답글·리포스트 등)이 ${REACT_MIN}회 이상이면 유지하고, <b>${HOLD_DAYS}일마다 보며 최근 ${SCORE_DAYS}일에 반응이 있는 한 남긴다</b>(팔로우해 주지 않아도 고마운 사람). 없어지면 언팔로우. 둘 다 없음 → 아직 정하지 않고 기다렸다가 <b>${FOLLOW_DAYS}일 후</b> 다시 보고, 그래도 없으면 언팔로우. 맞팔률 결과도 이때 확정.`)}</li>` +
    `<li>${tr(`<b>B フォローしてくれた相手</b>（返してくれた A の相手・前からの相手も）：フォローしてくれた日か、分かった日から<b>${SCORE_DAYS}日ごと</b>に点数を付ける。日数だけでは解除しない。${scoreRule()}`, `<b>B 팔로우해 준 상대</b>(맞팔해 준 A의 상대·이전부터의 상대도): 팔로우해 준 날이나 알게 된 날부터 <b>${SCORE_DAYS}일마다</b> 점수를 매긴다. 날짜만으로는 언팔로우하지 않는다. ${scoreRule()}`)}</li>` +
    `<li>${tr('<b>個人・ビジネス</b>：フォローするときに相手の種類を付ける。<b>個人</b>＝1人の人（作家・ファンなど。絵の依頼を受けていても個人）、<b>ビジネス</b>＝会社・店・団体・メディア・公式。返し率は「分析」で分けて見る。', '<b>개인·비즈니스</b>: 팔로우할 때 상대의 종류를 붙인다. <b>개인</b>=한 사람(작가·팬 등. 그림 의뢰를 받아도 개인), <b>비즈니스</b>=회사·가게·단체·미디어·공식. 맞팔률은 "분석"에서 나눠 본다.')}</li>` +
    `<li>${tr('<b>最優先解除</b>：<b>長くフォローしているのに返してくれない相手</b>に付ける印。一覧の古い方（X はフォロー中の一覧の下が昔）から、名前・最近の投稿・こちらへのいいねなどの反応を見て決め、予定の日にいちばん先に解除する。最近30日に反応がある相手には付けない。', '<b>최우선 언팔로우</b>: <b>오래 팔로우했는데 맞팔하지 않는 상대</b>에게 붙이는 표시. 목록의 오래된 쪽(X는 팔로우 중 목록의 아래가 예전)부터 이름·최근 게시물·우리에게 준 좋아요 등 반응을 보고 정하고, 예정일에 가장 먼저 언팔로우한다. 최근 30일 안에 반응이 있는 상대에게는 붙이지 않는다.')}</li>` +
    `<li>${tr(`<b>うちに悪い影響（減点）</b>：当てはまるものの点を引く（BOTは反応があれば引かない）。<b>なりすまし・詐欺・成人向け・30日に2回以上の宣伝は、点数に関係なく解除候補</b>。ほかは、いい反応があれば残る（宣伝だけの返信は反応に数えない）。<br>${badRule()}<br><b>引かないもの</b>：投稿しない・ジャンルが違う・暗号資産の話だけ・フォローが多いだけ（その分の点が入らないだけ）。フォロワー−フォローの余裕が足りないアカウントだけ、解除候補の7日を待たずに、減点の大きい人から先に外してよい。`, `<b>우리에게 나쁜 영향(감점)</b>: 해당하는 것의 점수를 뺀다(BOT은 반응이 있으면 감점 안 함). <b>사칭·사기·성인물·30일에 2회 이상 광고는 점수와 관계없이 언팔로우 후보</b>. 그 외는 좋은 반응이 있으면 남는다(광고뿐인 답글은 반응으로 세지 않음).<br>${badRule()}<br><b>감점하지 않는 것</b>: 게시하지 않음·장르가 다름·암호화폐 이야기만·팔로우가 많을 뿐(그만큼 점수가 안 들어갈 뿐). 팔로워−팔로우 여유가 부족한 계정만 언팔로우 후보의 7일을 기다리지 않고 감점이 큰 사람부터 먼저 언팔로우해도 된다.`)}</li>` +
    `<li>${tr('<b>点数の見直し</b>：点数と線はやってみながら良くしていく。「解除」の<a href="#follow-check-score">「点数の様子」</a>に、合格・落第の人数と、採点から30日後の答え合わせ（反応をくれたか・フォローを外されたか、解除した人のその後）が出る。', '<b>점수 재검토</b>: 점수와 기준은 해 보면서 개선한다. "언팔"의 <a href="#follow-check-score">"점수 현황"</a>에 합격·탈락 인원과 채점 30일 후 결과 확인(반응을 줬는지·팔로우를 끊었는지, 언팔로우한 사람의 그 후)이 나온다.')}</li>` +
    `<li>${tr('<b>作業するアカウント</b>：フォローの作業（追加・フォローバック・点検・解除・7日確認）は <b>HIYOKO と NACHA だけ</b>。REEL・YUYU などは登録して残すが、作業はしない（「作業対象外」）。', '<b>작업하는 계정</b>: 팔로우 작업(추가·맞팔로우·점검·언팔로우·7일 확인)은 <b>HIYOKO와 NACHA만</b>. REEL·YUYU 등은 등록해서 남기지만 작업은 하지 않는다("작업 대상 아님").')}</li>` +
    `<li>${tr(`<b>フォロー解除</b>：すぐしてよい。大量の解除・追加は注意。<b>Remitech で運営するアカウント同士（HIYOKO・NACHA・REEL など）は解除しない</b>（点検の解除候補にも出ない）。解除するのは、A で反応がない相手と、B で点数の改善がない相手、最優先解除の相手だけ。雰囲気や活動だけでは解除しない（点数の中で見る）。<b>5人解除したらタスクは済み</b>にしてよく、そのあとも続けて解除してよい。上限は別の決まりで、<b>1アカウント1日20人まで</b>（NACHA は30人。続けて8人まで、フォローしてから48時間以内には外さない）。<b>解除した相手は${REFOLLOW_DAYS}日のあいだこちらからフォローしない</b>（点数がよくなっても。採点3回分）。<b>解除したあとに相手からフォローしてくれた人は、解除した日から${FB_WAIT_DAYS}日たったらフォローバックする</b>（<b>2回以上解除した人は${REFOLLOW_DAYS}日</b>。解除する前からフォローしてくれていた人も${REFOLLOW_DAYS}日。解除したことがない人にはすぐ返す）。解除した理由はフォロー管理の記録に残す（あとで基準を見直すため）。各アカウントの「雰囲気が合う」基準は点検の「解除の順番」の上に。`, `<b>언팔로우</b>: 바로 해도 된다. 대량 언팔로우·추가는 주의. <b>Remitech 운영 계정끼리(HIYOKO·NACHA·REEL 등)는 언팔로우하지 않는다</b>(점검의 언팔로우 후보에도 안 나옴). 언팔로우하는 것은 A에서 반응이 없는 상대, B에서 점수 개선이 없는 상대, 최우선 언팔로우 상대뿐. 분위기나 활동만으로는 언팔로우하지 않는다(점수 안에서 본다). <b>5명 언팔로우하면 태스크는 완료</b>로 해도 되고, 그 후에도 계속 언팔로우해도 된다. 상한은 별도 규칙으로 <b>계정당 하루 20명까지</b>(NACHA는 30명. 연속 8명까지, 팔로우 후 48시간 안에는 취소하지 않는다). <b>언팔로우한 상대는 ${REFOLLOW_DAYS}일 동안 우리가 먼저 팔로우하지 않는다</b>(점수가 좋아져도. 채점 3회분). <b>언팔로우한 뒤 상대가 팔로우해 주면 언팔로우한 날부터 ${FB_WAIT_DAYS}일이 지나면 맞팔한다</b>(<b>두 번 이상 언팔로우한 사람은 ${REFOLLOW_DAYS}일</b>. 언팔로우 전부터 팔로우해 준 사람도 ${REFOLLOW_DAYS}일. 언팔로우한 적이 없는 사람에게는 바로 맞팔). 언팔로우한 이유는 팔로우 관리 기록에 남긴다(나중에 기준을 다시 보기 위해). 각 계정의 "분위기 맞음" 기준은 점검의 "언팔로우 순서" 위에.`)}</li>` +
    `<li>${tr('済みのボタンは「ダッシュボード」と「いいね」の「全体」の人アイコン（フォロー−・＋）。', '완료 버튼은 "대시보드"와 "좋아요"의 "전체"의 사람 아이콘(팔로우−·＋).')}</li></ul>`;

  el.innerHTML = rules.replace(/<ul class="rules">|<\/ul>/g, '').replace(/<li>([\s\S]*?)<\/li>/g, (_, t) => { const m = /^(<b>[\s\S]+?<\/b>[^：:]*)[：:]\s*([\s\S]*)$/.exec(t); return m ? `<details class="card rule"><summary><span>${m[1]}</span></summary><p>${m[2]}</p></details>` : `<p class="foot">${t}</p>`; });
}
// 相手選びの目安（分析の「判断」）
function pickHtml(m) {
  const V = VD();
  const top = REASONS.map((r) => [r, m.rows.get(r.k)]).filter(([, x]) => x.used).sort((a, b) => b[1].est - a[1].est);
  return `<h3>${tr('相手選びの目安', '상대 고르기 기준')}</h3><div class="card">` + (top.length
    ? `<ol class="pick">${top.slice(0, 5).map(([r, x]) => `<li><span class="pn">${esc(RL(r))}</span><b>${pc(x.est)}</b><span class="vd ${V[x.verdict][1]}">${V[x.verdict][0]}</span></li>`).join('')}</ol>` +
      `<p class="foot">${tr(`判断ごとの、フォローしてくれる推定（全体の平均 ${pc(m.p0)}、答えが出た相手 ${m.n}人）。上の判断があてはまる相手を先に選ぶ。`, `판단별 팔로우해 줄 추정(전체 평균 ${pc(m.p0)}, 결과가 나온 상대 ${m.n}명). 위의 판단에 해당하는 상대를 먼저 고른다.`)}</p>`
    : `<p class="none">${tr('「新規」で「判断：なぜフォローしたか」を付けていくと、どの判断の相手が返してくれやすいかがここに出ます。', '"신규"에서 "판단: 왜 팔로우했나"를 붙여 가면, 어떤 판단의 상대가 맞팔해 주기 쉬운지 여기에 나옵니다.')} <a href="#follow-log">→ ${tr('新規へ', '신규로')}</a></p>`) + '</div>';
}

// ---- 2. フォロー分析画面 ----
// 率と信頼度（2026-12-24 remitech「数字の表示はあってもいいけど、それが信頼度が低いことは示すべきかも」）：答えが MIN_N 人より少ない率はうすく出して「信頼度 低い」を付ける
const SURE_W = () => ({ low: tr('低い', '낮음'), mid: tr('ふつう', '보통'), high: tr('高い', '높음') });
const sureTag = (n) => { const s = sureOf(n); return `<span class="sure s-${s}" title="${tr(`答えが出た相手 ${n}人（${MIN_N}人から「ふつう」、${TRUST_HIGH_N}人から「高い」）`, `결과가 나온 상대 ${n}명(${MIN_N}명부터 "보통", ${TRUST_HIGH_N}명부터 "높음")`)}">${tr('信頼度', '신뢰도')} ${SURE_W()[s]}</span>`; };
const rateS = (k, n) => (!n ? '<small>—</small>' : n < MIN_N ? `<span class="weak">${rate(k, n)}</span> ${sureTag(n)}` : rate(k, n));

// 全体：アカウントを並べて、どの行動がフォロワーにつながったかを比べる（数え方は overall-core.js）
// スマホは1アカウント1行（2026-12-24 本人「できればモバイルでは一行で表示されてほしい」）：信頼度が低い率は「仮」の札（.mk）、くわしい数は行を押すと出る（tr.open）
function overallHtml(docs) {
  const seen = new Set(), accs = [];
  for (const li of docs.ch?.lists || []) {
    const k = li.channel + '|' + li.platform;
    if (li.title || (li.kind && li.kind !== 'follow') || !PROJ[li.channel] || !['X', 'IG'].includes(li.platform) || seen.has(k)) continue;
    seen.add(k); accs.push({ p: li.channel, ch: li.platform });
  }
  const rows = overall(docs, accs, kstDay()), sign = (n) => (n > 0 ? '+' : n < 0 ? '−' : '±') + nf(Math.abs(n));
  const EF = { low: tr('効果 低い', '효과 낮음'), mid: tr('効果 ふつう', '효과 보통'), high: tr('効果 高い', '효과 높음') };
  const cell = (l, t) => { const e = effectOf(t.k, t.n); return `<td data-l="${l}">${t.n ? `<span class="rt${t.n < MIN_N ? ' weak' : ''}"><b>${pct(t.k, t.n)}%</b> <small>${t.k}/${t.n}${tr('人', '명')}</small></span><span class="tags">${e ? `<span class="ef e-${e}">${EF[e]}</span>` : ''}${sureTag(t.n)}</span><span class="mk${e ? '' : ' s-low'}">${e ? SURE_W()[e] : tr('仮', '임시')}</span>` : `<small class="nd">${t.wait ? tr(`答え待ち ${t.wait}人`, `결과 대기 ${t.wait}명`) : '—'}</small>`}</td>`; };
  const H = [tr('フォロワー', '팔로워'), tr('フォロー返し', '팔로우 답례'), tr('いいねだけ', '좋아요만'), tr('向こうから先に', '상대가 먼저')];
  const S = [tr('増えた', '증가'), tr('返した', '답례'), tr('いいね', '좋아요'), tr('先に来た', '먼저 옴')];  // スマホの短い見出し
  const body = rows.map((r) => `<tr data-ovr><th scope="row"><button type="button" class="ovb" aria-expanded="false"><span class="ln">${esc(chName(r.p, r.ch))}</span><span class="sn">${esc((r.p === 'yuyu' ? 'YUYU' : PROJ[r.p]) + ' ' + r.ch)}</span></button></th>` +
    `<td data-l="${H[0]}"><span>${r.gain ? `<b class="gn ${r.gain.n > 0 ? 'up' : r.gain.n < 0 ? 'dn' : ''}">${sign(r.gain.n)}<span class="un">${tr('人', '명')}</span></b> <small>${nf(r.gain.a)} → ${nf(r.gain.b)}</small>` : '<small>—</small>'}</span></td>` +
    cell(H[1], r.fol) + cell(H[2], r.like) +
    `<td data-l="${H[3]}"><span>${r.came.n ? `<b>${r.came.n}<span class="un">${tr('人', '명')}</span></b> <small>${[r.came.reel ? tr(`リールから ${r.came.reel}`, `릴스에서 ${r.came.reel}`) : '', r.came.bot ? tr(`BOTかも ${r.came.bot}`, `BOT일 수도 ${r.came.bot}`) : ''].filter(Boolean).join('・')}</small>` : '<small>—</small>'}</span></td></tr>`).join('');
  return `<h3>${tr(`アカウントごとの効き方（この${OV_DAYS}日）`, `계정별 효과(최근 ${OV_DAYS}일)`)}</h3><div class="card tbl ovt"><table><thead><tr><th>SNS</th>${H.map((h, i) => `<th><span class="ln">${h}</span><span class="sn">${S[i]}</span></th>`).join('')}</tr></thead><tbody>${body}</tbody></table>` +
    `<p class="foot sn">${tr(`「仮」のうすい率＝信頼度 低い（答えが${MIN_N}人未満）。低い・ふつう・高い＝効果。行を押すとくわしく出る。`, `"임시"로 흐린 비율=신뢰도 낮음(결과 ${MIN_N}명 미만). 낮음·보통·높음=효과. 행을 누르면 자세히 나온다.`)}</p><p class="foot">${tr(`率は、${UNF_DAYS}日たった相手のうちフォローしてくれた人（フォローした相手の率は${FOLLOW_DAYS}日後に確定）。効果は答えが${MIN_N}人そろってから出す：3%未満＝低い、6%以上＝高い。向こうから先に＝先にフォローしてくれて、こちらが返した人。`, `비율은 ${UNF_DAYS}일 지난 상대 중 팔로우해 준 사람(팔로우한 상대의 비율은 ${FOLLOW_DAYS}일 후 확정). 효과는 결과가 ${MIN_N}명 모인 뒤에 표시: 3% 미만=낮음, 6% 이상=높음. 상대가 먼저=먼저 팔로우해 줘서 우리가 맞팔한 사람.`)}</p></div>`;
}

function table(title, rows, keyName) {
  if (!rows.length) return '';
  return `<h3>${esc(title)}</h3><div class="card tbl"><table><thead><tr><th>${esc(keyName)}</th><th>${tr('相手', '상대')}</th><th title="${tr('フォロー返しの予想確率の平均', '팔로우 답례 예상 확률 평균')}">${tr('予測', '예측')}</th><th>${tr('フォロー返し率', '팔로우 답례율')}</th></tr></thead><tbody>` +
    rows.map(([k, s]) => `<tr><th scope="row">${esc(k)}</th><td>${s.n}<small>${s.chk < s.n ? ' ' + tr('確認', '확인') + ' ' + s.chk : ''}</small></td><td>${s.predAvg === null ? '<small>—</small>' : s.predAvg + '%'}</td><td>${rateS(s.fb, s.chk)}</td></tr>`).join('') + '</tbody></table></div>';
}

// ---- 判断の答え合わせ・予想と実際 ----
const VD = () => ({ good: [tr('効いている', '효과 있음'), 'g'], up: [tr('良さそう', '좋아 보임'), 'y'], same: [tr('差は小さい', '차이 작음'), 'n'], down: [tr('よくなさそう', '안 좋아 보임'), 'y'], bad: [tr('逆効果', '역효과'), 'r'], few: [tr('まだ分からない', '아직 모름'), 'n'] });
const pc = (p) => showPct(fmtPct(p)) + '%';
function judgeHtml(m) {
  const head = `<h3>${tr('判断の答え合わせ', '판단 확인')}</h3>`;
  const rows = REASONS.map((r) => [r, m.rows.get(r.k)]).filter(([, x]) => x.used).sort((a, b) => b[1].est - a[1].est);
  if (!rows.length) return head + `<div class="card"><p class="none">${tr('まだ判断の記録がありません。「新規」で相手を追加するときに「判断：なぜフォローしたか」にチェックを入れると、ここで判断ごとに「その判断の相手は本当に返してくれたか」を見られます。', '아직 판단 기록이 없습니다. "신규"에서 상대를 추가할 때 "판단: 왜 팔로우했나"에 체크하면, 여기서 판단별로 "그 판단의 상대가 정말 맞팔했는지"를 볼 수 있습니다.')}</p></div>`;
  const V = VD();
  const body = rows.map(([r, x]) => {
    const [vl, vc] = V[x.verdict];
    const more = x.verdict === 'few' ? `<small>${tr(`あと${MIN_N - x.n}人`, `${MIN_N - x.n}명 더`)}</small>` : '';
    return `<tr><th scope="row" title="${esc(RL(r))}">${esc(tr(r.sja, r.sko))}</th><td class="c-n">${x.used}<small>${x.n < x.used ? ' ' + tr('答え', '결과') + ' ' + x.n : ''}</small></td><td>${rate(x.k, x.n)}</td><td>${rate(x.without.k, x.without.n)}</td>` +
      `<td class="c-est"><b>${pc(x.est)}</b>${x.n ? ` <small>(${showPct(fmtPct(x.ci[0]))}–${pc(x.ci[1])})</small>` : ''}</td><td><span class="vd ${vc}">${vl}</span>${more}</td></tr>`;
  }).join('');
  return head + `<div class="card tbl"><table><thead><tr><th>${tr('判断', '판단')}</th><th class="c-n">${tr('相手', '상대')}</th><th title="${tr('この判断でフォローした相手のうち、返してくれた率', '이 판단으로 팔로우한 상대 중 맞팔한 비율')}">${tr('返した率', '맞팔률')}</th><th title="${tr('この判断が付いていない相手の率（比べる相手）', '이 판단이 없는 상대의 비율(비교 대상)')}"><span class="tl">${tr('付けていない相手', '판단 없는 상대')}</span><span class="ts">${tr('なし', '없음')}</span></th><th class="c-est" title="${tr('少ない数でぶれないよう全体の率に寄せた推定と、90%の幅', '적은 수로 흔들리지 않게 전체 비율에 맞춘 추정과 90% 범위')}">${tr('推定', '추정')}</th><th>${tr('判定', '판정')}</th></tr></thead><tbody>${body}</tbody></table>` +
    `<p class="foot jleg">${rows.map(([r]) => `<b>${esc(tr(r.sja, r.sko))}</b>＝${esc(RL(r))}`).join('　')}</p>` +
    `<p class="foot">${tr(`返した率＝その判断でフォローした相手のうち、${FOLLOW_DAYS}日以内に返してくれた率。「付けていない相手」と比べて高ければ、その判断は合っていた。推定＝答えが少ないうちは全体の平均（いま ${pc(m.p0)}）に寄せた数、下の小さい数は90%の幅。判定は答えが出た相手が${MIN_N}人になってから（返すのは100人に数人なので、少ない数ではたまたまが大きい）。`, `맞팔률 = 그 판단으로 팔로우한 상대 중 ${FOLLOW_DAYS}일 안에 맞팔한 비율. "판단 없는 상대"보다 높으면 그 판단은 맞았다. 추정 = 결과가 적을 때는 전체 평균(지금 ${pc(m.p0)})에 맞춘 수, 아래 작은 수는 90% 범위. 판정은 결과가 나온 상대가 ${MIN_N}명이 된 뒤부터(맞팔은 100명 중 몇 명이라 적은 수로는 우연이 크다).`)}</p></div>`;
}
// ---- 予測の信頼度（2026-12-17 remitech「予測システムの信頼度を導入。」）：要約1行、くわしくは開く ----
const tw = (t) => (t.n ? `${t.exp.toFixed(1)}${tr('人', '명')} → ${t.act}${tr('人', '명')}` : '—');
const skillTxt = (t) => (t.skill === null || t.n < MIN_N ? '—' : t.skill > 0.02 ? tr('当たっている', '맞음') : t.skill < -0.02 ? tr('外れている', '틀림') : tr('ほぼ同じ', '거의 같음'));
function trustRow(label, t) {
  return `<tr><th scope="row">${label}</th><td>${t.n}</td><td>${tw(t)}</td><td class="c-n">${skillTxt(t)}</td><td>${trustBadge(t)} <small>${showScore(t.score)}${tr('点', '점')}・${esc(trustWhy(t))}</small></td></tr>`;
}
export function trustLine(T) {
  if (!T) return '';
  const t = T.model.all.n || !T.ai.all.n ? T.model.all : T.ai.all;
  return `<p class="tline">${tr('予測の信頼度', '예측 신뢰도')} ${trustBadge(t)} <span>${showScore(t.score)}${tr('点', '점')}・${esc(trustWhy(t))}</span> <a href="#follow-analysis">${tr('くわしく', '자세히')}</a></p>` +
    `<p class="tline">${tr(`答え合わせ：毎日9時の回の最初に、フォローして${UNF_DAYS}日（返したかを見る）と${FOLLOW_DAYS}日（解除の判断・返し率の答え）の相手を、フォロワー一覧でまとめて入れる`, `결과 확인: 매일 9시 회차 처음에 팔로우하고 ${UNF_DAYS}일(맞팔했는지 확인)·${FOLLOW_DAYS}일(언팔로우 판단·맞팔률 결과) 지난 상대를 팔로워 목록으로 한꺼번에 입력`)}</p>`;
}
function trustHtml(m, items) {
  const T = m.trust, main = T.model.all;
  const head = `<h3>${tr('予測の信頼度', '예측 신뢰도')}</h3>`;
  const sum = `<p class="tsum">${trustBadge(main)} <b>${tr('見込み', '예상')}</b>：${showScore(main.score)}${tr('点', '점')}・${esc(trustWhy(main))}</p>` +
    (T.ai.all.n ? `<p class="tsum">${trustBadge(T.ai.all)} <b>${tr('AIの予測', 'AI 예측')}</b>${tr('（見込みがない古い記録）', '(예상이 없는 옛 기록)')}：${showScore(T.ai.all.score)}${tr('点', '점')}・${esc(trustWhy(T.ai.all))}</p>` : '');
  const th = `<thead><tr><th></th><th>${tr('答え', '결과')}</th><th title="${tr('予想（見込みの合計）→ 実際に返した人数', '예상(예상 합계) → 실제 맞팔 인원')}">${tr('予想 → 実際', '예상 → 실제')}</th><th class="c-n" title="${tr('全員に同じ率を言うより、返す人と返さない人を見分けられているか', '모두에게 같은 비율을 말하는 것보다 맞팔할 사람을 구분하는지')}">${tr('見分け', '구분')}</th><th>${tr('信頼度', '신뢰도')}</th></tr></thead>`;
  const sys = [[tr('見込み 全体', '예상 전체'), T.model.all], ['　X', T.model.X], ['　Instagram', T.model.IG]];
  if (T.ai.all.n) sys.push([tr('AIの予測 全体', 'AI 예측 전체'), T.ai.all], ['　X', T.ai.X], ['　Instagram', T.ai.IG]);
  const sysTbl = `<table>${th}<tbody>${sys.map(([l, t]) => trustRow(l, t)).join('')}</tbody></table>`;
  // 判断ごと：その判断が付いた相手の予想と実際（見込みのある記録）
  const withEst = items.filter((x) => SRC.model(x) !== null);
  const rsRows = REASONS.map((r) => [r, trustOf(withEst.filter((x) => features(x, m.hist).has(r.k)))]).filter(([, t]) => t.n);
  const rsTbl = rsRows.length ? `<p class="tsub">${tr('判断ごと', '판단별')}</p><table>${th}<tbody>${rsRows.map(([r, t]) => trustRow(esc(tr(r.sja, r.sko)), t)).join('')}</tbody></table>` : '';
  const foot = `<p class="foot">${tr(`信頼度は、その見込みをどこまで信じてよいかを0〜100点で表し、20点ごとに「とても低い・低い・ふつう・高い・とても高い」。点＝答え合わせの人数（${TRUST_HIGH_N}人で満点）×（予想と実際の近さ6割＋返す人と返さない人の見分け4割）。答えは${FOLLOW_DAYS}日後に出る。見込みの言葉は、3%未満＝とても低い、3〜6%＝低い、6〜12%＝ふつう、12〜25%＝高い、25%以上＝とても高い（見知らぬ相手が返すのは約3%が土台）。1人ずつの信頼度は、全体・そのSNS・使った判断の答えの多さのいちばん低いもの。「新規」の一覧では、信頼度が「高い」以上になるまで見込みを「集め中」と出す（見込みは裏で記録して答え合わせに使う）。数字は記録の行を押すと出る。`, `신뢰도는 그 예상을 얼마나 믿어도 되는지를 0~100점으로 나타내고 20점마다 "매우 낮음·낮음·보통·높음·매우 높음". 점수 = 결과 확인 인원(${TRUST_HIGH_N}명에서 만점) × (예상과 실제의 가까움 6할 + 맞팔할 사람 구분 4할). 결과는 ${FOLLOW_DAYS}일 후. 예상의 말은 3% 미만 = 매우 낮음, 3~6% = 낮음, 6~12% = 보통, 12~25% = 높음, 25% 이상 = 매우 높음. "신규" 목록에서는 신뢰도가 "높음" 이상이 될 때까지 예상을 "수집 중"으로 표시(예상은 뒤에서 기록해 결과 확인에 사용). 숫자는 기록의 행을 누르면 나온다.`)}</p>`;
  return head + `<div class="card tbl trust">${sum}<details><summary>${tr('くわしく（SNS別・判断別）', '자세히(SNS별·판단별)')}</summary>${sysTbl}${rsTbl}${foot}</details></div>`;
}
function versusHtml(items) {
  const e = items.filter((x) => typeof x.est === 'number' && settled(x));
  const head = `<h3>${tr('予想と実際', '예상과 실제')}</h3>`;
  if (!e.length) return head + `<div class="card"><p class="none">${tr(`フォローしたときの見込み（予想）と、${FOLLOW_DAYS}日後の実際（返したか）がそろった相手がまだいません。記録の「返した／返さない」を押すと、ここに並びます。`, `팔로우할 때의 예상과 ${FOLLOW_DAYS}일 후의 실제(맞팔했는지)가 모두 있는 상대가 아직 없습니다. 기록의 "맞팔함/안 함"을 누르면 여기에 나옵니다.`)}</p></div>`;
  const B = [[0, 5, '0–5%'], [5, 10, '5–10%'], [10, 20, '10–20%'], [20, 101, '20%+']];
  const rows = B.map(([a, b, l]) => { const g = e.filter((x) => x.est >= a && x.est < b); return [l, g]; }).filter(([, g]) => g.length);
  const all = e.length, exp = e.reduce((a, x) => a + x.est, 0) / 100, act = e.filter((x) => x.res.fb).length;
  const body = rows.map(([l, g]) => { const ex = g.reduce((a, x) => a + x.est, 0) / 100, ac = g.filter((x) => x.res.fb).length;
    return `<tr><th scope="row">${l}</th><td>${g.length}</td><td>${ex.toFixed(1)}${tr('人', '명')} <small>${pc(ex / g.length)}</small></td><td>${ac}${tr('人', '명')} <small>${pc(ac / g.length)}</small></td></tr>`; }).join('');
  const [lo, hi] = wilson(act, all), avg = exp / all;
  const say = avg < lo ? tr('見込みが低すぎる（実際はもっと返してくれる）', '예상이 너무 낮다(실제는 더 맞팔해 준다)') : avg > hi ? tr('見込みが高すぎる（実際はもっと少ない）', '예상이 너무 높다(실제는 더 적다)') : tr('だいたい合っている', '대체로 맞다');
  return head + `<div class="card tbl"><p class="vs">${tr(`見込みどおりなら <b>${exp.toFixed(1)}人</b> → 実際は <b>${act}人</b>（${all}人中）：${say}`, `예상대로면 <b>${exp.toFixed(1)}명</b> → 실제는 <b>${act}명</b>(${all}명 중): ${say}`)}</p>` +
    `<table><thead><tr><th>${tr('見込み', '예상')}</th><th>${tr('相手', '상대')}</th><th>${tr('予想', '예상')}</th><th>${tr('実際', '실제')}</th></tr></thead><tbody>${body}</tbody></table>` +
    `<p class="foot">${tr('見込み＝フォローしたときに記録した「フォローしてくれる確率」。予想＝見込みを足した人数。実際と近いほど、見込みが当たっている。', '예상 = 팔로우할 때 기록한 "팔로우해 줄 확률". 예상 인원 = 예상 확률을 더한 인원. 실제와 가까울수록 예상이 맞다.')}</p></div>`;
}

function renderAnalysis(el, docs) {
  const all = flatFol(docs), ps = [...new Set(all.map((x) => x.p))];
  if (ANA_FILTER !== 'all' && !ps.includes(ANA_FILTER)) ANA_FILTER = 'all';
  const items = ANA_FILTER === 'all' ? all : all.filter((x) => x.p === ANA_FILTER);
  const filt = ps.length > 1 ? `<div class="anaf" role="group" aria-label="${tr('プロジェクト', '프로젝트')}">${[['all', tr('全体', '전체')], ...ps.map((p) => [p, PROJ[p] || p])].map(([k, l]) => `<button type="button" data-faf="${esc(k)}" aria-pressed="${ANA_FILTER === k}">${esc(l)}</button>`).join('')}</div>` : '';

  if (!items.length) {
    el.innerHTML = filt + `<div class="card"><p class="none">${tr('まだ記録がありません。「新規」から追加できます。', '아직 기록이 없습니다. "신규"에서 추가할 수 있습니다.')}</p><p style="margin:8px 0 0"><a href="#follow-log">→ ${tr('新規へ', '신규로')}</a></p></div>`;
    return;
  }
  // 3ページ：#follow-analysis 全体／-judge 判断／-group 分けて見る（並びは index.html の #faNav）。プロジェクトの選択は共通
  const page = { '#follow-analysis-judge': 'judge', '#follow-analysis-group': 'group' }[location.hash] || 'sum';
  if (page === 'judge') { const jm = ANA_FILTER === 'all' ? modelOf(docs) : oddsModel(items, flatAll(docs)); el.innerHTML = filt + pickHtml(jm) + judgeHtml(jm) + trustHtml(jm, items); return; }
  if (page === 'sum' && ANA_FILTER === 'all') { el.innerHTML = filt + overallHtml(docs); return; }
  const s = calcStats(items), sBoth = calcStats(items.filter((x) => x.act === 'both')), sOnly = calcStats(items.filter((x) => x.act === 'follow'));
  const waitN = items.filter((x) => isDue(x.date, x)).length, notYet = items.filter((x) => !settled(x) && !isDue(x.date, x)).length;
  const hero = `<div class="card hero"><div class="big"><span class="lbl">${tr('フォロー返し率', '팔로우 답례율')}</span><span class="num${s.chk && s.chk < MIN_N ? ' weak' : ''}">${s.chk ? pct(s.fb, s.chk) + '%' : '—'}</span>${s.chk ? sureTag(s.chk) : ''}<span class="sub2">${s.chk
    ? tr(`フォローした相手 ${s.chk}人のうち ${s.fb}人が${FOLLOW_DAYS}日以内にフォロー返し`, `팔로우한 상대 ${s.chk}명 중 ${s.fb}명이 ${FOLLOW_DAYS}일 안에 팔로우 답례`) + (s.predChk === null ? '' : tr(`（予測は平均 ${s.predChk}%）`, `(예측 평균 ${s.predChk}%)`))
    : tr(`まだ結果がありません（フォローから${FOLLOW_DAYS}日たったら確認）`, `아직 결과가 없습니다(팔로우 ${FOLLOW_DAYS}일 후 확인)`)}</span></div>` +
    `<dl class="kpis"><div><dt>${tr('予測の当たり', '예측 적중')}</dt><dd>${rateS(s.hit, s.pr)}</dd></div>` +
    `<div><dt>${tr('先にいいね＋フォロー', '먼저 좋아요+팔로우')}</dt><dd>${rateS(sBoth.fb, sBoth.chk)}</dd></div>` +
    `<div><dt>${tr('フォローだけ', '팔로우만')}</dt><dd>${rateS(sOnly.fb, sOnly.chk)}</dd></div>` +
    `<div><dt>${tr('フォローした相手', '팔로우한 상대')}</dt><dd><b>${s.n}</b> <small>${tr('確認待ち', '확인 대기')} ${waitN}・${tr('まだ早い', '아직 이름')} ${notYet}</small></dd></div></dl>` +
    `<p class="foot">${tr(`フォロー返し＝うちの行動で相手がうちをフォローしてくれること（フォロバ＝相手が先なので、うちがフォローすること）。予測＝フォロー返ししてくれる確率。結果＝フォローから${FOLLOW_DAYS}日以内にフォロー返しがあったか。予測の当たり＝予測50%以上を「フォロー返しあり」として実際と合った割合。`, `팔로우 답례 = 우리 행동으로 상대가 우리를 팔로우해 주는 것(맞팔 = 상대가 먼저라서 우리가 팔로우하는 것). 예측 = 팔로우 답례해 줄 확률. 결과 = 팔로우 후 ${FOLLOW_DAYS}일 안에 팔로우 답례가 있었는지. 예측 적중 = 예측 50% 이상을 "답례 있음"으로 보고 실제와 맞은 비율.`)}</p></div>`;

  const byDay = groupBy(items, (x) => x.date).sort((a, b) => (a[0] < b[0] ? -1 : 1)).slice(-14);
  const bars = `<h3>${tr('フォローした日ごとのフォロー返し率', '팔로우한 날별 팔로우 답례율')}</h3><div class="card"><div class="bars" role="img" aria-label="${tr('日ごとのフォロー返し率', '날별 팔로우 답례율')}">` +
    byDay.map(([d, x]) => { const v = pct(x.fb, x.chk); const t = `${md(d)}　${v === null ? tr('結果まだ', '결과 아직') : v + '%（' + x.fb + '/' + x.chk + '）'}　${tr('相手', '상대')} ${x.n}`;
      return `<div class="bar" title="${esc(t)}"><span class="v">${v === null ? '' : v + '%'}</span><span class="col${v === null ? ' none' : ''}" style="height:${v === null ? 100 : Math.max(v, 2)}%"></span><span class="d">${md(d)}</span></div>`; }).join('') +
    `</div></div>`;

  // 個人・ビジネスごと（2026-12-23 本人「アカウントで個人とビジネスをわける」→「採用」）。印のある相手がいるときだけ出す
  const K = KL(), tKind = items.some((x) => kindOf(x)) ? table(tr('個人・ビジネスごと', '개인·비즈니스별'), groupBy(items, (x) => K[kindOf(x)]), tr('相手の種類', '상대 종류')) : '';
  const tChan = table(tr('SNSごと', 'SNS별'), groupBy(items, (x) => chName(x.p, x.ch)), 'SNS');
  const tTag = table(tr('タグごと', '태그별'), groupBy(items, (x) => (x.tag ? '#' + x.tag : '')), tr('タグ', '태그'));
  const tStr = table(tr('やり方ごと', '방법별'), groupBy(items, (x) => x.strategy), tr('やり方', '방법'));
  const B = [[0, 29, '0–29%'], [30, 59, '30–59%'], [60, 100, '60–100%']];
  const cal = B.map(([a, b, l]) => [l, calcStats(items.filter((x) => typeof x.pred === 'number' && x.pred >= a && x.pred <= b))]).filter(([, x]) => x.n);
  const tCal = table(tr('予測の確率別（予測どおりフォロー返しがあるか）', '예측 확률별(예측대로 팔로우 답례가 있는지)'), cal, tr('予測', '예측'));

  // 全アカウントを混ぜた率は出さない（2026-12-24）。全体では SNS ごとだけにする
  if (page === 'group' && ANA_FILTER === 'all') { el.innerHTML = filt + tChan + `<p class="foot">${tr('タグ・やり方・相手の種類ごとは、上でプロジェクトを選ぶと出ます。', '태그·방법·상대 종류별은 위에서 프로젝트를 고르면 나옵니다.')}</p>`; return; }
  el.innerHTML = filt + (page === 'group' ? tChan + versusHtml(items) + tKind + tTag + tStr + tCal : hero + bars);
}

// ---- 表示制御 ----
const workBox = () => document.getElementById('folBody');
const anaBox = () => document.getElementById('folAnaBody');
const logBox = () => document.getElementById('folLogBody');
const chkBox = () => document.getElementById('folChkBody');
const listBox = () => document.getElementById('folListBody');

async function ensureCache(force) {
  if (force || !CACHE) CACHE = await loadAll();
  return CACHE;
}
function errHtml(e) {
  return `<div class="card"><p class="none">${e.login ? tr('見るにはオーナーのログインが必要です（右上からログイン）。', '보려면 오너 로그인이 필요합니다(오른쪽 위에서 로그인).') : tr('読みこめませんでした。少し待ってから開きなおしてください。', '불러오지 못했습니다. 잠시 후 다시 열어 주세요.')}</p></div>`;
}
export async function drawWork(force) {
  const el = workBox(); if (!el || busy) return;
  if (document.getElementById('follow').hidden && !force) return;
  busy = true;
  try { renderWork(el, await ensureCache(force)); }
  catch (e) { el.innerHTML = errHtml(e); }
  finally { busy = false; }
}
export async function drawAnalysis(force) {
  const el = anaBox(); if (!el || busy) return;
  if (document.getElementById('follow-analysis').hidden && !force) return;
  busy = true;
  try { renderAnalysis(el, await ensureCache(force)); }
  catch (e) { el.innerHTML = errHtml(e); }
  finally { busy = false; }
}
export async function drawLog(force) {
  const el = logBox(); if (!el || busy) return;
  if (document.getElementById('follow-log').hidden && !force) return;
  busy = true;
  try {
    const docs = await ensureCache(force);
    renderLogSection(el, docs, {
      mode: 'follow', filter: LOG_FILTER, stateFilter: LOG_STATE, chFilter: LOG_CH, page: LOG_PG, judge: JUDGE, compact: true, note: trustLine(modelOf(docs).trust),
      onFilter: (f) => { LOG_FILTER = f; LOG_PG = 0; if (CACHE) return drawLog(false); },
      onStateFilter: (s) => { LOG_STATE = s; LOG_PG = 0; if (CACHE) return drawLog(false); },
      onChFilter: (c) => { LOG_CH = c; LOG_PG = 0; if (CACHE) return drawLog(false); },
      onPage: async (n) => { LOG_PG = n; await drawLog(false); logBox()?.querySelector('.card.cl')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); },
      onChanged: (k) => { if (k === 'add') LOG_PG = 0; return drawLog(true); },
    });
  } catch (e) { el.innerHTML = errHtml(e); }
  finally { busy = false; }
}
export async function drawCheck(force) {
  const el = chkBox(); if (!el || busy) return;
  if (document.getElementById('follow-check').hidden && !force) return;
  busy = true;
  try {
    const docs = await ensureCache(force);
    try { const g = sessionStorage.getItem('fc-filter'); if (g) { sessionStorage.removeItem('fc-filter'); setFilter(g); } } catch {}
    renderCheck(el, docs, docs.regs);
    bindCheck(el, (f) => (f || !CACHE ? drawCheck(true) : renderCheck(el, CACHE, CACHE.regs)));
  } catch (e) { el.innerHTML = errHtml(e); }
  finally { busy = false; }
}
// フォローリスト（2026-12-17 remitech「プロジェクトとSNSを選んで、フォローリストとステータス？などをみれるようにしたい」）
export async function drawList(force) {
  const el = listBox(); if (!el || busy) return;
  if (document.getElementById('follow-list').hidden && !force) return;
  busy = true;
  try {
    const docs = await ensureCache(force);
    const { renderList, bindList } = await import('./follow-list.js?v=33');
    renderList(el, docs.regs);
    bindList(el, () => renderList(el, CACHE.regs));
  } catch (e) { el.innerHTML = errHtml(e); }
  finally { busy = false; }
}
export const draw = drawWork;
function redrawVisible() {
  if (!document.getElementById('follow')?.hidden) drawWork(true);
  if (!document.getElementById('follow-analysis')?.hidden) drawAnalysis(true);
  if (!document.getElementById('follow-log')?.hidden) drawLog(true);
  if (!document.getElementById('follow-check')?.hidden) drawCheck(true);
  if (!document.getElementById('follow-list')?.hidden) drawList(true);
}
// 「やること」の数を押したら、点検のその状態を開く
document.addEventListener('click', (e) => { const a = e.target.closest('a[data-fcgo]'); if (a) try { sessionStorage.setItem('fc-filter', a.dataset.fcgo); } catch {} });

document.addEventListener('click', (e) => {
  // 全体の1アカウント1行（スマホ）：押すとくわしい数を開く・閉じる
  const row = e.target.closest('#folAnaBody tr[data-ovr]');
  if (row) { row.querySelector('.ovb').setAttribute('aria-expanded', String(row.classList.toggle('open'))); return; }
  const b = e.target.closest('#folAnaBody button[data-faf]');
  if (!b) return;
  ANA_FILTER = b.dataset.faf;
  if (CACHE) renderAnalysis(anaBox(), CACHE);
});
// 実際（ドロップダウン）：未確認・返した・反応あり・なし
document.addEventListener('change', async (e) => {
  const s = e.target.closest('#folLogBody select[data-frs]'); if (!s) return;
  const val = { '': null, fb: true, react: 'react', none: false }[s.value];
  s.disabled = true;
  try { await folResults(s.dataset.p, s.dataset.d, { [s.dataset.a]: val }, 'owner'); await drawLog(true); }
  catch (err) { s.value = s.dataset.v; s.disabled = false; s.classList.add('err'); s.title = err.message || tr('保存できませんでした', '저장하지 못했습니다'); }
});
document.addEventListener('change', async (e) => {
  const s = e.target.closest('#folLogBody select.rs'); if (!s) return;
  const map = { '': null, fb: { fb: true }, none: { fb: false, lb: false } };
  s.disabled = true;
  try { await results(s.dataset.p, s.dataset.d, { [s.dataset.a]: map[s.value] }, 'owner'); await drawLog(true); }
  catch { s.value = s.dataset.v; s.disabled = false; s.classList.add('err'); s.title = tr('保存できませんでした', '저장하지 못했습니다'); }
});
