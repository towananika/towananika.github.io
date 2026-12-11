// いいね分析・予測（2026-12-11 remitech「良いね分析と予測タブをタスクについて」「いいね作業によってフォローしてくれる率を計算できるはず」）
// いいね・フォローした相手ごとに、フォローバックしてくれる予想確率（pred）と理由を記録し、
// （2026-12-11 remitech「いいねするときに、このユーザーが良いねしたときフォローバック？してくれる予想確率を設定する。また、７日以内にフォローバックしてくれたのかを」）
// あとで結果（フォロー返し・いいね返し）を入れて、フォロー返し率と予測の当たり具合を出す。
//
// 置き場所：ハブの /posts（KV）。プロジェクトごと・月ごとの文書 likes-YYYY-MM（投稿管理と同じ口。公開リポジトリには置かない）。
//   { sns:'likes', month:'2026-12', title, days:[{ date:'2026-12-11', rounds:[{ id, ch:'X'|'IG', slot:'13:00', strategy, by, at,
//       items:[{ acct:'@abc', act:'like'|'follow'|'both', tag, post, pred:0..100, why, res?:{ fb, lb, at, by } }] }] }] }
// AI はタスクページを開いた Chrome（オーナーでログイン）で
//   await likeLog.add('hiyoko', { date, ch:'X', slot:'13:00', strategy, items:[…] })
//   await likeLog.result('hiyoko', '2026-12-11', '@abc', { fb:true, lb:false })     // 1人
//   await likeLog.results('hiyoko', '2026-12-11', { '@abc': { fb:true }, '@def': { lb:true } })  // まとめて
//   await likeLog.get('hiyoko', '2026-12')
import { tr } from '/remitech/owner/owner-nav.js?v=15';

const C = window.PostsCore;
C.setToken(() => (window.triToken ? window.triToken() : ''));
const PROJ = { hiyoko: 'HIYOKO', nacha: 'NACHA', reel: 'REEL', yuyu: 'Yuyu Kannondo', ret: 'RET' };
const CHECK_DAYS = 7;  // 結果を見る期間：いいねした日から7日以内にフォローバックしたか（7日たったら確かめる）
const ACTS = ['like', 'follow', 'both'];
const kstDay = (ms = Date.now()) => new Date(ms + 9 * 36e5).toISOString().slice(0, 10);
const prevMonth = (ym) => { const [y, m] = ym.split('-').map(Number); return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, '0')}`; };
const keyOf = (a) => String(a || '').trim().replace(/^@/, '').toLowerCase();
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---- 読み書き ----
async function get(p, month) {
  if (!PROJ[p]) throw new Error('project: ' + p);
  if (!/^\d{4}-\d{2}$/.test(month || '')) throw new Error('month: YYYY-MM');
  const j = await C.get(p, 'likes-' + month);
  if (j.status === 404) return { sns: 'likes', month, title: `${PROJ[p]} いいね分析 ${month}`, days: [] };
  if (j.status !== 200) throw new Error('read ' + j.status + ' ' + (j.error || ''));
  delete j.status; j.days = Array.isArray(j.days) ? j.days : []; return j;
}
async function put(p, doc) {
  const r = await C.put(p, doc);
  if (r.status !== 200) throw new Error('save ' + r.status + ' ' + (r.error || ''));
  CACHE = null; return r;
}
const dayOf = (doc, date, make) => { let d = doc.days.find((x) => x.date === date); if (!d && make) { d = { date, rounds: [] }; doc.days.push(d); doc.days.sort((a, b) => (a.date < b.date ? -1 : 1)); } if (d) d.rounds = d.rounds || []; return d; };
const cleanItem = (it) => {
  const acct = String(it.acct || it.account || '').trim().slice(0, 80);
  if (!acct) return null;
  const pred = it.pred === undefined || it.pred === null || it.pred === '' ? null : Math.max(0, Math.min(100, Math.round(+it.pred)));
  const o = { acct, act: ACTS.includes(it.act) ? it.act : 'like' };
  for (const k of ['tag', 'post', 'url', 'why', 'note']) if (it[k]) o[k] = String(it[k]).slice(0, k === 'why' || k === 'note' ? 300 : 300);
  if (o.tag) o.tag = o.tag.replace(/^#/, '');
  if (pred !== null && !Number.isNaN(pred)) o.pred = pred;
  if (it.res) o.res = cleanRes(it.res, it.res.by);
  return o;
};
const cleanRes = (r, by) => ({ fb: !!r.fb, lb: !!r.lb, at: r.at || new Date().toISOString(), by: by || r.by || 'ai', ...(r.note ? { note: String(r.note).slice(0, 200) } : {}) });

async function add(p, round) {
  const date = round.date || kstDay();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error('date: YYYY-MM-DD');
  const ch = round.ch === 'IG' ? 'IG' : 'X', slot = /^\d{1,2}:\d{2}$/.test(round.slot || '') ? round.slot.padStart(5, '0') : '';
  const items = (round.items || []).map(cleanItem).filter(Boolean);
  if (!items.length) throw new Error('items: empty');
  const doc = await get(p, date.slice(0, 7)), day = dayOf(doc, date, true);
  const id = round.id || `${date}-${ch}-${slot || 'x'}${round.strategy ? '-' + keyOf(round.strategy).replace(/[^a-z0-9぀-ヿ一-鿿]+/g, '').slice(0, 20) : ''}`;
  let r = day.rounds.find((x) => x.id === id), added = 0;
  if (!r) { r = { id, ch, slot, strategy: String(round.strategy || '').slice(0, 120), by: round.by || 'ai', at: new Date().toISOString(), items: [] }; day.rounds.push(r); }
  // 同じ回に同じ相手がいたら上書き（結果は残す）
  for (const it of items) { const i = r.items.findIndex((x) => keyOf(x.acct) === keyOf(it.acct)); if (i < 0) { r.items.push(it); added++; } else r.items[i] = { ...it, res: it.res || r.items[i].res }; }
  await put(p, doc);
  draw(true);
  return { ok: true, id, added, total: r.items.length };
}
async function results(p, date, map, by) {
  const doc = await get(p, date.slice(0, 7)), day = dayOf(doc, date, false);
  if (!day) throw new Error('no records on ' + date);
  const want = {}; for (const [a, v] of Object.entries(map || {})) want[keyOf(a)] = v;
  const hit = new Set();
  for (const r of day.rounds) for (const it of r.items || []) { const v = want[keyOf(it.acct)]; if (v === undefined) continue; hit.add(keyOf(it.acct)); if (v === null) delete it.res; else it.res = cleanRes(v, by); }
  if (!hit.size) throw new Error('not found: ' + Object.keys(want).join(', '));
  await put(p, doc);
  draw(true);
  return { ok: true, updated: hit.size, missing: Object.keys(want).filter((k) => !hit.has(k)) };
}
const result = (p, date, acct, res, by) => results(p, date, { [acct]: res }, by);
window.likeLog = { add, result, results, get, CHECK_DAYS };

// ---- 計算 ----
const pct = (a, b) => (b ? Math.round((a / b) * 100) : null);
const rate = (a, b) => (b ? `<b>${pct(a, b)}%</b> <small>${a}/${b}</small>` : '<small>—</small>');
function stats(items) {
  const liked = items.filter((x) => x.act !== 'follow'), lc = liked.filter((x) => x.res);
  const chk = items.filter((x) => x.res), eff = chk.filter((x) => x.res.fb || x.res.lb);
  const pr = chk.filter((x) => typeof x.pred === 'number'), hit = pr.filter((x) => (x.pred >= 50) === !!x.res.fb);  // 予測はフォローバックの確率なので、当たり＝フォローバックと比べる
  const allPr = items.filter((x) => typeof x.pred === 'number');
  return {
    n: items.length, chk: chk.length, liked: liked.length, lchk: lc.length, lfb: lc.filter((x) => x.res.fb).length,
    eff: eff.length, pr: pr.length, hit: hit.length,
    predAvg: allPr.length ? Math.round(allPr.reduce((s, x) => s + x.pred, 0) / allPr.length) : null,
    // 結果のある相手での予測の平均（実際のフォロー返し率と並べる）
    predChk: pr.length ? Math.round(pr.reduce((s, x) => s + x.pred, 0) / pr.length) : null,
  };
}
function flat(docs) {
  const out = [];
  for (const [p, doc] of docs) for (const d of doc.days || []) for (const r of d.rounds || []) for (const it of r.items || [])
    out.push({ ...it, p, date: d.date, ch: r.ch, slot: r.slot, strategy: r.strategy || '', round: r.id });
  return out;
}

// ---- 画面 ----
let CACHE = null, FILTER = 'all', busy = false;
async function loadAll() {
  const m = kstDay().slice(0, 7), months = [m, prevMonth(m)], docs = [];
  await Promise.all(Object.keys(PROJ).map(async (p) => {
    const l = await C.list(p);
    if (l.status === 401 || l.status === 403) throw Object.assign(new Error('login'), { login: true });
    const names = (l.list || []).map((x) => x.name).filter((n) => /^likes-\d{4}-\d{2}$/.test(n) && months.includes(n.slice(6)));
    for (const n of names) docs.push([p, await get(p, n.slice(6))]);
  }));
  // いいね作業とフォロワー（原因と結果）：フォロワーの記録 kpi.json・いいね作業の回数 chores.json・済みの記録 /chores（どれも今までの公開の記録）
  const j = (u) => fetch(u, { cache: 'no-cache' }).then((r) => r.json()).catch(() => null);
  const [kpi, ch, dn] = await Promise.all([j('/remitech/kpi.json'), j('/remitech/chores.json'), fetch(CHORE_API, { cache: 'no-store' }).then((r) => r.json()).catch(() => null)]);
  docs.fx = { kpi, ch, done: (dn && dn.done) || {} };
  return docs;
}
const CHORE_API = (() => { try { return localStorage.getItem('remitech-chore-api') || 'https://remitech-chores.jaykim-can.workers.dev/chores'; } catch { return 'https://remitech-chores.jaykim-can.workers.dev/chores'; } })();

// ---- いいね作業 → フォロワー（2026-12-11 remitech「良いね作業でフォロワーが増えることがわかればいいかも。分析でその原因と結果のつながりがあれば、最適化できるはず」）----
// アカウント（プロジェクト×SNS）ごとに、週（月曜はじまり）の いいね回数（済みにした時間帯 × chores.json の回数）と、フォロワーの増減（kpi.json。記録のない日は前後の数から線でつなぐ）を並べる。
// いいねした週としなかった週の平均の増え方、100いいねあたりの増え方、記録した相手からのフォロー（いいね経由とわかっている数）も出す。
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
    // フォロワーの数（日付順）。記録のない日は前後から線でつなぐ
    const pts = (fx.kpi?.rows || []).filter((r) => r.channel === p && r.platform === pf && typeof r.followers === 'number').map((r) => [r.date, r.followers]).sort((a, b) => (a[0] < b[0] ? -1 : 1));
    const valOn = (d) => {
      if (!pts.length || d < pts[0][0]) return null;
      let a = null; for (const x of pts) { if (x[0] === d) return x[1]; if (x[0] < d) a = x; else { const t0 = Date.parse(a[0]), t1 = Date.parse(x[0]); return a[1] + (x[1] - a[1]) * (Date.parse(d) - t0) / (t1 - t0); } }
      return null;  // 最後の記録より後は分からない
    };
    const last = pts.length ? pts[pts.length - 1][0] : '';
    const rows = weeks.map((m) => {
      const sun = addDays(m, 6), end = [sun, today, last].sort()[0], partial = end < sun;
      let likes = 0; for (let d = m; d <= [sun, today].sort()[0]; d = addDays(d, 1)) likes += likesOn(d);
      const v0 = valOn(addDays(m, -1)), v1 = end >= m ? valOn(end) : null;
      const gain = v0 === null || v1 === null ? null : Math.round(v1 - v0);
      const fb = items.filter((x) => x.p === p && x.ch === pf && x.res && x.res.fb && x.date >= m && x.date <= sun).length;
      // その週の中に本当の記録がない（前後から線でつないだだけ）＝推定。うすく「≈」で出す
      const est = gain !== null && !pts.some((x) => x[0] >= addDays(m, -1) && x[0] <= end && x[0] > addDays(m, -1)) ;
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
const box = () => document.getElementById('anaBody');
export async function draw(force) {
  const el = box(); if (!el || busy) return;
  if (document.getElementById('analysis').hidden && !force) return;
  busy = true;
  try {
    if (force || !CACHE) CACHE = await loadAll();
    render(el, CACHE);
  } catch (e) {
    el.innerHTML = `<div class="card"><p class="none">${e.login ? tr('見るにはオーナーのログインが必要です（右上からログイン）。', '보려면 오너 로그인이 필요합니다(오른쪽 위에서 로그인).') : tr('読みこめませんでした。少し待ってから開きなおしてください。', '불러오지 못했습니다. 잠시 후 다시 열어 주세요.')}</p></div>`;
  } finally { busy = false; }
}
const chName = (p, ch) => `${PROJ[p] || p} ${ch}`;
const md = (d) => +d.slice(5, 7) + '/' + +d.slice(8);
const profUrl = (ch, a) => { const k = String(a).trim().replace(/^@/, ''); return /^https?:/.test(k) ? k : ch === 'IG' ? 'https://www.instagram.com/' + encodeURIComponent(k) + '/' : 'https://x.com/' + encodeURIComponent(k); };
const resKey = (r) => (!r ? '' : r.fb && r.lb ? 'both' : r.fb ? 'fb' : r.lb ? 'lb' : 'none');
const RES_OPTS = () => [['', tr('未確認', '미확인')], ['fb', tr('フォロー返し', '맞팔로우')], ['lb', tr('いいね返し', '좋아요 답례')], ['both', tr('両方', '둘 다')], ['none', tr('反応なし', '반응 없음')]];
const ACT_LB = () => ({ like: tr('いいね', '좋아요'), follow: tr('フォロー', '팔로우'), both: tr('いいね＋フォロー', '좋아요+팔로우') });

function table(title, rows, keyName) {
  if (!rows.length) return '';
  return `<h3>${esc(title)}</h3><div class="card tbl"><table><thead><tr><th>${esc(keyName)}</th><th>${tr('相手', '상대')}</th><th title="${tr('フォローバックの予想確率の平均', '맞팔로우 예상 확률 평균')}">${tr('予測', '예측')}</th><th>${tr('フォロー返し率', '맞팔로우율')}</th><th title="${tr('フォローかいいねを返してくれた率', '팔로우나 좋아요를 돌려준 비율')}">${tr('いいね返しも', '좋아요 답례 포함')}</th></tr></thead><tbody>` +
    rows.map(([k, s]) => `<tr><th scope="row">${esc(k)}</th><td>${s.n}<small>${s.chk < s.n ? ' ' + tr('確認', '확인') + ' ' + s.chk : ''}</small></td><td>${s.predAvg === null ? '<small>—</small>' : s.predAvg + '%'}</td><td>${rate(s.lfb, s.lchk)}</td><td>${rate(s.eff, s.chk)}</td></tr>`).join('') + '</tbody></table></div>';
}
const groupBy = (items, fn) => { const m = new Map(); for (const x of items) { const k = fn(x); if (!k) continue; if (!m.has(k)) m.set(k, []); m.get(k).push(x); } return [...m].map(([k, v]) => [k, stats(v)]).sort((a, b) => b[1].n - a[1].n); };

function render(el, docs) {
  const all = flat(docs), ps = [...new Set([...all.map((x) => x.p), ...((docs.fx?.ch?.lists || []).filter((li) => !li.kind && !li.title && (li.tasks || []).some((t) => /like\s*\d+/i.test(t.task))).map((li) => li.channel))])];
  if (FILTER !== 'all' && !ps.includes(FILTER)) FILTER = 'all';
  const items = FILTER === 'all' ? all : all.filter((x) => x.p === FILTER);
  const today = kstDay(), due = kstDay(Date.now() - CHECK_DAYS * 864e5);
  const filt = ps.length > 1 ? `<div class="anaf" role="group" aria-label="${tr('プロジェクト', '프로젝트')}">${[['all', tr('すべて', '전체')], ...ps.map((p) => [p, PROJ[p] || p])].map(([k, l]) => `<button type="button" data-f="${esc(k)}" aria-pressed="${FILTER === k}">${esc(l)}</button>`).join('')}</div>` : '';
  const fxH = effectHtml(effect(docs.fx, items, FILTER));
  if (!items.length) {
    el.innerHTML = filt + fxH + `<h3>${tr('いいねした相手のフォロー返し', '좋아요한 상대의 맞팔로우')}</h3><div class="card"><p class="none">${tr('まだ記録がありません。いいね作業のときに、いいね・フォローした相手と予測を AI が記録します。', '아직 기록이 없습니다. 좋아요 작업 때 좋아요·팔로우한 상대와 예측을 AI가 기록합니다.')}</p></div>`;
    return;
  }
  const s = stats(items), lonly = stats(items.filter((x) => x.act === 'like')), lboth = stats(items.filter((x) => x.act === 'both'));
  const waitN = items.filter((x) => !x.res && x.date <= due).length, notYet = items.filter((x) => !x.res && x.date > due).length;
  // 見出しの数：いいねした相手のうち、フォローしてくれた率
  const hero = `<div class="card hero"><div class="big"><span class="lbl">${tr('フォロー返し率', '맞팔로우율')}</span><span class="num">${s.lchk ? pct(s.lfb, s.lchk) + '%' : '—'}</span><span class="sub2">${s.lchk ? tr(`いいねした相手 ${s.lchk}人のうち ${s.lfb}人が7日以内にフォロー`, `좋아요한 상대 ${s.lchk}명 중 ${s.lfb}명이 7일 안에 팔로우`) + (s.predChk === null ? '' : tr(`（予測は平均 ${s.predChk}%）`, `(예측 평균 ${s.predChk}%)`)) : tr('まだ結果がありません（いいねから' + CHECK_DAYS + '日たったら確認）', '아직 결과가 없습니다(좋아요 ' + CHECK_DAYS + '일 후 확인)')}</span></div>` +
    `<dl class="kpis"><div><dt>${tr('予測の当たり', '예측 적중')}</dt><dd>${rate(s.hit, s.pr)}</dd></div>` +
    `<div><dt>${tr('いいね返しも含めた率', '좋아요 답례 포함 비율')}</dt><dd>${rate(s.eff, s.chk)}</dd></div>` +
    `<div><dt>${tr('いいねだけ → フォロー', '좋아요만 → 팔로우')}</dt><dd>${rate(lonly.lfb, lonly.lchk)}</dd></div>` +
    `<div><dt>${tr('いいね＋フォロー → フォロー', '좋아요+팔로우 → 팔로우')}</dt><dd>${rate(lboth.lfb, lboth.lchk)}</dd></div>` +
    `<div><dt>${tr('記録した相手', '기록한 상대')}</dt><dd><b>${s.n}</b> <small>${tr('確認待ち', '확인 대기')} ${waitN}・${tr('まだ早い', '아직 이름')} ${notYet}</small></dd></div></dl>` +
    `<p class="foot">${tr(`予測＝いいねするときに付ける「フォローバックしてくれる確率」。結果＝いいねから${CHECK_DAYS}日以内にフォローバックしたか（${CHECK_DAYS}日たったら確かめる）。予測の当たり＝予測50%以上を「フォローバックする」として、実際と合った割合。`, `예측 = 좋아요할 때 붙이는 "맞팔로우해 줄 확률". 결과 = 좋아요 후 ${CHECK_DAYS}일 안에 맞팔로우했는지(${CHECK_DAYS}일 지나면 확인). 예측 적중 = 예측 50% 이상을 "맞팔로우한다"로 보고 실제와 맞은 비율.`)}</p></div>`;
  // 日ごと（いいねした日）のフォロー返し率：棒（1系列なので色は1つ）。結果のない日は灰色の点線
  const byDay = groupBy(items, (x) => x.date).sort((a, b) => (a[0] < b[0] ? -1 : 1)).slice(-14);
  const bars = `<h3>${tr('いいねした日ごとのフォロー返し率', '좋아요한 날별 맞팔로우율')}</h3><div class="card"><div class="bars" role="img" aria-label="${tr('日ごとのフォロー返し率', '날별 맞팔로우율')}">` +
    byDay.map(([d, x]) => { const v = pct(x.lfb, x.lchk); const t = `${md(d)}　${v === null ? tr('結果まだ', '결과 아직') : v + '%（' + x.lfb + '/' + x.lchk + '）'}　${tr('相手', '상대')} ${x.n}`;
      return `<div class="bar" title="${esc(t)}"><span class="v">${v === null ? '' : v + '%'}</span><span class="col${v === null ? ' none' : ''}" style="height:${v === null ? 100 : Math.max(v, 2)}%"></span><span class="d">${md(d)}</span></div>`; }).join('') +
    `</div></div>`;
  const tChan = table(tr('SNSごと', 'SNS별'), groupBy(items, (x) => chName(x.p, x.ch)), 'SNS');
  const tTag = table(tr('タグごと', '태그별'), groupBy(items, (x) => (x.tag ? '#' + x.tag : '')), tr('タグ', '태그'));
  const tStr = table(tr('やり方ごと', '방법별'), groupBy(items, (x) => x.strategy), tr('やり方', '방법'));
  // 予測の見込み別：見込みが高いほど本当に来ているか
  const B = [[0, 29, '0–29%'], [30, 59, '30–59%'], [60, 100, '60–100%']];
  const cal = B.map(([a, b, l]) => [l, stats(items.filter((x) => typeof x.pred === 'number' && x.pred >= a && x.pred <= b))]).filter(([, x]) => x.n);
  const tCal = table(tr('予測の確率別（予測どおりフォローバックしているか）', '예측 확률별(예측대로 맞팔로우하는지)'), cal, tr('予測', '예측'));
  // 記録（新しい回から）。結果はここで選んでも入れられる
  const rounds = [];
  for (const [p, doc] of docs) if (FILTER === 'all' || FILTER === p) for (const d of doc.days || []) for (const r of d.rounds || []) rounds.push({ p, date: d.date, r });
  rounds.sort((a, b) => (a.date + a.r.slot < b.date + b.r.slot ? 1 : -1));
  const AL = ACT_LB();
  const recs = `<h3>${tr('記録', '기록')}</h3>` + rounds.slice(0, 40).map(({ p, date, r }, i) => {
    const st = stats(r.items || []), canCheck = date <= due;
    const from = md(kstDay(Date.parse(date + 'T00:00:00+09:00') + CHECK_DAYS * 864e5));
    return `<details class="card rnd"${i === 0 ? ' open' : ''}><summary><b>${md(date)}${date === today ? ' ' + tr('今日', '오늘') : ''}${r.slot ? ' ' + esc(r.slot) : ''}</b> ${esc(chName(p, r.ch))}${r.strategy ? ` <span class="strat">${esc(r.strategy)}</span>` : ''} <span class="meta">${st.n}${tr('人', '명')} · ${tr('確認', '확인')} ${st.chk}${st.lchk ? ' · ' + tr('フォロー返し', '맞팔로우') + ' ' + pct(st.lfb, st.lchk) + '%' : ''}${!canCheck && st.chk < st.n ? ' · ' + tr(`${from}から確認`, `${from}부터 확인`) : ''}</span></summary><ul class="its">` +
      (r.items || []).map((it) => `<li><a class="ac" href="${esc(profUrl(r.ch, it.acct))}" target="_blank" rel="noopener">${esc(it.acct)}</a><span class="act">${esc(AL[it.act] || it.act)}</span>${it.tag ? `<span class="tg">#${esc(it.tag)}</span>` : ''}${typeof it.pred === 'number' ? `<span class="pd" title="${tr('フォローバックの予想確率', '맞팔로우 예상 확률')}">${it.pred}%</span>` : ''}` +
        `<select class="rs" aria-label="${tr('結果', '결과')}" data-p="${esc(p)}" data-d="${esc(date)}" data-a="${esc(it.acct)}" data-v="${resKey(it.res)}">${RES_OPTS().map(([v, l]) => `<option value="${v}"${resKey(it.res) === v ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select>` +
        `${it.why ? `<span class="why">${esc(it.why)}</span>` : ''}</li>`).join('') + '</ul></details>';
  }).join('');
  el.innerHTML = filt + hero + fxH + bars + tChan + tTag + tStr + tCal + recs;
}
// 絞り込み・結果の選択
document.addEventListener('click', (e) => { const b = e.target.closest('#anaBody .anaf button'); if (!b) return; FILTER = b.dataset.f; if (CACHE) render(box(), CACHE); });
document.addEventListener('change', async (e) => {
  const s = e.target.closest('#anaBody select.rs'); if (!s) return;
  const v = s.value, map = { '': null, fb: { fb: true }, lb: { lb: true }, both: { fb: true, lb: true }, none: { fb: false, lb: false } };
  s.disabled = true;
  try { await results(s.dataset.p, s.dataset.d, { [s.dataset.a]: map[v] }, 'owner'); }
  catch { s.value = s.dataset.v; s.disabled = false; s.classList.add('err'); s.title = tr('保存できませんでした', '저장하지 못했습니다'); }
});
