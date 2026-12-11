// フォロー作業（2026-12-11 remitech「フォロー作業タブを追加」「良いね作業と似ていて、フォローしてフォロワーになってくれるのかを追跡する」）
// こちらからフォローした相手ごとに、フォローバックしてくれる予想確率（pred）と、7日以内にフォローバックしたか（res.fb）を見る。
// 記録は いいね分析 と同じ文書（ハブの /posts、likes-YYYY-MM）の act:'follow'（フォローだけ）・'both'（先にいいね＋フォロー）の相手。
// アカウントのフォロワー数・フォロー数は同じ文書の counts[ch][date] = { followers, following, by, at }（運用アカウントは フォロワー＞フォロー を保つ）。
// AI はタスクページを開いた Chrome（オーナーでログイン）で
//   await followLog.add('hiyoko', { date, ch:'X', slot:'12:00', items:[{ acct:'@abc', act:'follow'|'both', tag, pred:40, why }] })   // = likeLog.add（strategy の初期値「フォロー追加」）
//   await likeLog.results('hiyoko', '2026-12-11', { '@abc': { fb:true } })   // 結果（7日たったら）
//   await followLog.counts('hiyoko', 'X', { followers:384, following:257 })   // 今日のフォロワー数・フォロー数
import { tr } from '/remitech/owner/owner-nav.js?v=15';

const C = window.PostsCore;
C.setToken(() => (window.triToken ? window.triToken() : ''));
const PROJ = { hiyoko: 'HIYOKO', nacha: 'NACHA', reel: 'REEL', yuyu: 'Yuyu Kannondo', ret: 'RET' };
const CHECK_DAYS = 7;
const PER_DAY = 10;  // フォロー追加は 2026-12-12 から1アカウント1日10人（remitech「明日からフォロ追加を１０人に増やす」）
const kstDay = (ms = Date.now()) => new Date(ms + 9 * 36e5).toISOString().slice(0, 10);
const prevMonth = (ym) => { const [y, m] = ym.split('-').map(Number); return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, '0')}`; };
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = (d) => +d.slice(5, 7) + '/' + +d.slice(8);
const pct = (a, b) => (b ? Math.round((a / b) * 100) : null);
const rate = (a, b) => (b ? `<b>${pct(a, b)}%</b> <small>${a}/${b}</small>` : '<small>—</small>');
const isFol = (it) => it.act === 'follow' || it.act === 'both';
const nf = (n) => (typeof n === 'number' ? n.toLocaleString('ja-JP') : '—');

// ---- 読み書き ----
async function getDoc(p, month) {
  const j = await C.get(p, 'likes-' + month);
  if (j.status === 404) return { sns: 'likes', month, title: `${PROJ[p]} いいね分析 ${month}`, days: [] };
  if (j.status !== 200) throw new Error('read ' + j.status + ' ' + (j.error || ''));
  delete j.status; j.days = Array.isArray(j.days) ? j.days : []; return j;
}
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
  draw(true);
  return { ok: true, p, ch, date, followers, following, room: followers - following - 1 };
}
async function add(p, round) {
  if (!window.likeLog) throw new Error('likeLog not loaded');
  const items = (round.items || []).map((it) => ({ ...it, act: it.act === 'both' ? 'both' : 'follow' }));
  const r = await window.likeLog.add(p, { strategy: 'フォロー追加', ...round, items });
  draw(true);
  return r;
}
window.followLog = { add, counts, PER_DAY, CHECK_DAYS };

// ---- 画面 ----
let CACHE = null, busy = false;
async function loadAll() {
  const m = kstDay().slice(0, 7), months = [m, prevMonth(m)], docs = [];
  const j = (u) => fetch(u, { cache: 'no-cache' }).then((r) => r.json()).catch(() => null);
  const [kpi, ch] = await Promise.all([j('/remitech/kpi.json'), j('/remitech/chores.json')]);
  await Promise.all(Object.keys(PROJ).map(async (p) => {
    const l = await C.list(p);
    if (l.status === 401 || l.status === 403) throw Object.assign(new Error('login'), { login: true });
    const names = (l.list || []).map((x) => x.name).filter((n) => /^likes-\d{4}-\d{2}$/.test(n) && months.includes(n.slice(6)));
    for (const n of names) docs.push([p, await getDoc(p, n.slice(6))]);
  }));
  docs.kpi = kpi; docs.ch = ch;
  return docs;
}
// フォロー作業のあるアカウント：chores.json で FOLLOW の作業がある行（kind:'follow'。いまは HIYOKO・NACHA の X と IG）
function accounts(docs) {
  const out = [];
  for (const li of docs.ch?.lists || []) {
    if (li.title || (li.kind && li.kind !== 'follow')) continue;
    const t = (li.tasks || []).filter((x) => /follow\s*[+-]/i.test(x.task || ''));
    if (!t.length) continue;
    const add = t.find((x) => /follow\s*\+/i.test(x.task)), un = t.find((x) => /follow\s*-/i.test(x.task));
    out.push({ p: li.channel, ch: li.platform, add: add ? +(add.task.match(/\d+/) || [0])[0] : 0, un: un ? +(un.task.match(/\d+/) || [0])[0] : 0 });
  }
  return out;
}
function lastCount(docs, p, ch) {
  let best = null;
  for (const [q, doc] of docs) if (q === p) for (const [d, v] of Object.entries(doc.counts?.[ch] || {})) if (!best || d > best.date) best = { date: d, ...v };
  // フォロワー数は kpi.json に新しい日があればそちら（フォロー数は counts だけ）
  const k = (docs.kpi?.rows || []).filter((r) => r.channel === p && r.platform === ch && typeof r.followers === 'number').sort((a, b) => (a.date < b.date ? 1 : -1))[0];
  if (k && (!best || k.date > best.date)) return { date: k.date, followers: k.followers, following: best ? best.following : null, fdate: best ? best.date : null };
  return best ? { ...best, fdate: best.date } : null;
}
function flat(docs) {
  const out = [];
  for (const [p, doc] of docs) for (const d of doc.days || []) for (const r of d.rounds || []) for (const it of r.items || [])
    if (isFol(it)) out.push({ ...it, p, date: d.date, ch: r.ch, slot: r.slot, strategy: r.strategy || '', round: r.id });
  return out;
}
function stats(items) {
  const chk = items.filter((x) => x.res), fb = chk.filter((x) => x.res.fb);
  const pr = chk.filter((x) => typeof x.pred === 'number'), hit = pr.filter((x) => (x.pred >= 50) === !!x.res.fb);
  const allPr = items.filter((x) => typeof x.pred === 'number');
  return { n: items.length, chk: chk.length, fb: fb.length, pr: pr.length, hit: hit.length,
    predAvg: allPr.length ? Math.round(allPr.reduce((s, x) => s + x.pred, 0) / allPr.length) : null,
    predChk: pr.length ? Math.round(pr.reduce((s, x) => s + x.pred, 0) / pr.length) : null };
}
const chName = (p, ch) => `${PROJ[p] || p} ${ch}`;
const profUrl = (ch, a) => { const k = String(a).trim().replace(/^@/, ''); return /^https?:/.test(k) ? k : ch === 'IG' ? 'https://www.instagram.com/' + encodeURIComponent(k) + '/' : 'https://x.com/' + encodeURIComponent(k); };
const resKey = (r) => (!r ? '' : r.fb ? 'fb' : 'none');
const RES_OPTS = () => [['', tr('未確認', '미확인')], ['fb', tr('フォローバック', '맞팔로우')], ['none', tr('返さない', '안 함')]];

function render(el, docs) {
  const items = flat(docs), today = kstDay(), due = kstDay(Date.now() - CHECK_DAYS * 864e5);
  const s = stats(items), sBoth = stats(items.filter((x) => x.act === 'both')), sOnly = stats(items.filter((x) => x.act === 'follow'));
  const waitN = items.filter((x) => !x.res && x.date <= due).length, notYet = items.filter((x) => !x.res && x.date > due).length;
  // 見出し：フォローした相手のうち、7日以内にフォローバックしてくれた率
  const hero = `<div class="card hero"><div class="big"><span class="lbl">${tr('フォローバック率', '맞팔로우율')}</span><span class="num">${s.chk ? pct(s.fb, s.chk) + '%' : '—'}</span><span class="sub2">${s.chk
      ? tr(`フォローした相手 ${s.chk}人のうち ${s.fb}人が${CHECK_DAYS}日以内にフォローバック`, `팔로우한 상대 ${s.chk}명 중 ${s.fb}명이 ${CHECK_DAYS}일 안에 맞팔로우`) + (s.predChk === null ? '' : tr(`（予測は平均 ${s.predChk}%）`, `(예측 평균 ${s.predChk}%)`))
      : items.length ? tr(`まだ結果がありません（フォローから${CHECK_DAYS}日たったら確認）`, `아직 결과가 없습니다(팔로우 ${CHECK_DAYS}일 후 확인)`) : tr('まだ記録がありません', '아직 기록이 없습니다')}</span></div>` +
    `<dl class="kpis"><div><dt>${tr('予測の当たり', '예측 적중')}</dt><dd>${rate(s.hit, s.pr)}</dd></div>` +
    `<div><dt>${tr('先にいいね＋フォロー', '먼저 좋아요+팔로우')}</dt><dd>${rate(sBoth.fb, sBoth.chk)}</dd></div>` +
    `<div><dt>${tr('フォローだけ', '팔로우만')}</dt><dd>${rate(sOnly.fb, sOnly.chk)}</dd></div>` +
    `<div><dt>${tr('フォローした相手', '팔로우한 상대')}</dt><dd><b>${s.n}</b> <small>${tr('確認待ち', '확인 대기')} ${waitN}・${tr('まだ早い', '아직 이름')} ${notYet}</small></dd></div></dl>` +
    `<p class="foot">${tr(`予測＝フォローするときに付ける「フォローバックしてくれる確率」。結果＝フォローから${CHECK_DAYS}日以内にフォローバックしたか。予測の当たり＝予測50%以上を「フォローバックする」として、実際と合った割合。`, `예측 = 팔로우할 때 붙이는 "맞팔로우해 줄 확률". 결과 = 팔로우 후 ${CHECK_DAYS}일 안에 맞팔로우했는지. 예측 적중 = 예측 50% 이상을 "맞팔로우한다"로 보고 실제와 맞은 비율.`)}</p></div>`;
  // アカウントごと：フォロワー・フォロー・あと何人フォローできるか（フォロワー＞フォロー）・今日のフォロー・フォローバック率
  const accs = accounts(docs), asOfs = new Set();
  const rows = accs.map((a) => {
    const c = lastCount(docs, a.p, a.ch), mine = items.filter((x) => x.p === a.p && x.ch === a.ch), st = stats(mine);
    const todayN = mine.filter((x) => x.date === today).length;
    const room = c && typeof c.following === 'number' ? c.followers - c.following - 1 : null;
    const warn = room !== null && room < PER_DAY;
    const roomTxt = room === null ? '<small>—</small>' : warn ? `<b class="warn" title="${tr('フォロワー＞フォローを保つため、解除を先に', '팔로워>팔로우를 지키려면 언팔로우 먼저')}">${room < 0 ? 0 : room}${tr('人', '명')} ⚠</b>` : `<b>${room}</b>${tr('人', '명')}`;
    if (c) { asOfs.add(c.date); if (c.fdate) asOfs.add(c.fdate); }
    return `<tr><th scope="row">${esc(chName(a.p, a.ch))}</th><td>${nf(c?.followers)}</td><td>${nf(c?.following)}</td><td>${roomTxt}</td><td>${todayN}<small>/${a.add || PER_DAY}</small></td><td>${rate(st.fb, st.chk)}</td></tr>`;
  }).join('');
  const tAcc = accs.length ? `<h3>${tr('アカウント', '계정')}</h3><div class="card tbl"><table><thead><tr><th>SNS</th><th>${tr('フォロワー', '팔로워')}</th><th>${tr('フォロー', '팔로우')}</th><th title="${tr('フォロワー＞フォローを保ったまま、あと何人フォローできるか', '팔로워>팔로우를 지키면서 몇 명 더 팔로우할 수 있는지')}"><span class="tl">${tr('あとフォローできる', '더 팔로우 가능')}</span><span class="ts">${tr('あと', '여유')}</span></th><th><span class="tl">${tr('今日のフォロー', '오늘 팔로우')}</span><span class="ts">${tr('今日', '오늘')}</span></th><th><span class="tl">${tr('フォローバック率', '맞팔로우율')}</span><span class="ts">${tr('返し率', '맞팔율')}</span></th></tr></thead><tbody>${rows}</tbody></table>` +
    `<p class="foot">${asOfs.size ? tr(`数は ${[...asOfs].sort().map(md).join('・')} 時点。`, `숫자는 ${[...asOfs].sort().map(md).join('・')} 기준. `) : ''}${tr('運用アカウントはいつも フォロワー＞フォロー。「あとフォローできる」が1日の人数より少ないときは ⚠（フォロー解除を先に、追加を減らす）。', '운영 계정은 항상 팔로워>팔로우. "더 팔로우 가능"이 하루 인원보다 적으면 ⚠(언팔로우 먼저, 추가는 줄이기).')}</p></div>` : '';
  // やり方（決まり）
  const rules = `<div class="card"><ul class="rules">` +
    `<li>${tr(`<b>フォロー追加</b>：1アカウント1日<b>${PER_DAY}人</b>（12/12から）。時間は決めない。フォローする相手には先にいいね。`, `<b>팔로우 추가</b>: 계정당 하루 <b>${PER_DAY}명</b>(12/12부터). 시간은 정하지 않는다. 팔로우할 상대에게는 먼저 좋아요.`)}</li>` +
    `<li>${tr('<b>フォローバック</b>：お知らせ（通知）に出ている人は全員、すぐにフォローバック。X は通知の返信・メンションにもいいね。', '<b>맞팔로우</b>: 알림에 뜬 사람은 모두 바로 맞팔로우. X는 알림의 답글·멘션에도 좋아요.')}</li>` +
    `<li>${tr('<b>フォロー解除</b>：すぐしてよい。フォローを返さない人から（古い順）。大量の解除・追加は注意。', '<b>언팔로우</b>: 바로 해도 된다. 맞팔로우 안 하는 사람부터(오래된 순). 대량 언팔로우·추가는 주의.')}</li>` +
    `<li>${tr('済みのボタンは「ダッシュボード」と「いいね作業」の人アイコン（フォロー−・＋）。', '완료 버튼은 "대시보드"와 "좋아요 작업"의 사람 아이콘(팔로우−·＋).')}</li></ul></div>`;
  // 記録（新しい回から、フォローした相手だけ）。結果はここで選んでも入れられる
  const rounds = [];
  for (const [p, doc] of docs) for (const d of doc.days || []) for (const r of d.rounds || []) { const its = (r.items || []).filter(isFol); if (its.length) rounds.push({ p, date: d.date, r, its }); }
  rounds.sort((a, b) => (a.date + (a.r.slot || '') < b.date + (b.r.slot || '') ? 1 : -1));
  const AL = { follow: tr('フォロー', '팔로우'), both: tr('いいね＋フォロー', '좋아요+팔로우') };
  const recs = `<h3>${tr('フォローした相手', '팔로우한 상대')}</h3>` + (rounds.length ? rounds.slice(0, 40).map(({ p, date, r, its }, i) => {
    const st = stats(its), canCheck = date <= due, from = md(kstDay(Date.parse(date + 'T00:00:00+09:00') + CHECK_DAYS * 864e5));
    return `<details class="card rnd"${i === 0 ? ' open' : ''}><summary><b>${md(date)}${date === today ? ' ' + tr('今日', '오늘') : ''}${r.slot ? ' ' + esc(r.slot) : ''}</b> ${esc(chName(p, r.ch))}${r.strategy ? ` <span class="strat">${esc(r.strategy)}</span>` : ''} <span class="meta">${st.n}${tr('人', '명')} · ${tr('確認', '확인')} ${st.chk}${st.chk ? ' · ' + tr('フォローバック', '맞팔로우') + ' ' + pct(st.fb, st.chk) + '%' : ''}${!canCheck && st.chk < st.n ? ' · ' + tr(`${from}から確認`, `${from}부터 확인`) : ''}</span></summary><ul class="its">` +
      its.map((it) => `<li><a class="ac" href="${esc(profUrl(r.ch, it.acct))}" target="_blank" rel="noopener">${esc(it.acct)}</a><span class="act">${esc(AL[it.act])}</span>${it.tag ? `<span class="tg">#${esc(it.tag)}</span>` : ''}${typeof it.pred === 'number' ? `<span class="pd" title="${tr('フォローバックの予想確率', '맞팔로우 예상 확률')}">${it.pred}%</span>` : ''}` +
        `<select class="rs" aria-label="${tr('結果', '결과')}" data-p="${esc(p)}" data-d="${esc(date)}" data-a="${esc(it.acct)}" data-v="${resKey(it.res)}">${RES_OPTS().map(([v, l]) => `<option value="${v}"${resKey(it.res) === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>` +
        `${it.why ? `<span class="why">${esc(it.why)}</span>` : ''}</li>`).join('') + '</ul></details>';
  }).join('') : `<div class="card"><p class="none">${tr('まだ記録がありません。フォロー作業のときに、フォローした相手と予測を AI が記録します。', '아직 기록이 없습니다. 팔로우 작업 때 팔로우한 상대와 예측을 AI가 기록합니다.')}</p></div>`);
  el.innerHTML = hero + tAcc + rules + recs;
}
const box = () => document.getElementById('folBody');
export async function draw(force) {
  const el = box(); if (!el || busy) return;
  if (document.getElementById('follow').hidden && !force) return;
  busy = true;
  try {
    if (force || !CACHE) CACHE = await loadAll();
    render(el, CACHE);
  } catch (e) {
    el.innerHTML = `<div class="card"><p class="none">${e.login ? tr('見るにはオーナーのログインが必要です（右上からログイン）。', '보려면 오너 로그인이 필요합니다(오른쪽 위에서 로그인).') : tr('読みこめませんでした。少し待ってから開きなおしてください。', '불러오지 못했습니다. 잠시 후 다시 열어 주세요.')}</p></div>`;
  } finally { busy = false; }
}
document.addEventListener('change', async (e) => {
  const s = e.target.closest('#folBody select.rs'); if (!s) return;
  const map = { '': null, fb: { fb: true }, none: { fb: false, lb: false } };
  s.disabled = true;
  try { await window.likeLog.results(s.dataset.p, s.dataset.d, { [s.dataset.a]: map[s.value] }, 'owner'); await draw(true); }
  catch { s.value = s.dataset.v; s.disabled = false; s.classList.add('err'); s.title = tr('保存できませんでした', '저장하지 못했습니다'); }
});
