// 「今日のいいね回り」の作業画面（2026-12-24 remitech「自動でって理由でできないなら、早くさせるようにして」）
// いいねを押すのは人。このページで押すのは「開く」と「終わる」の2回で済むようにする：
//   アカウントと回は自動で選んでおく → 開く（検索・タグのページ）→ 押し終わったら「終わる」＝タスクの印（緑）と件数・時間の記録 → 次のアカウントを選んでおく（開かない）
// X・Instagram のページは人のクリックでだけ開く。自動で開く・時間で進む・中を読む・押すコードは入れない。
// 件数の記録：ハブの /posts（KV）の文書 lkrun-YYYY-MM（プロジェクトごと。公開リポジトリに置かない、Worker の変更なし）
//   { sns:'lkrun', month, title, days:[{ date, runs:[{ id:'2026-12-24|hiyoko|X|7', date, ch, slot, n, goal, st?, en, tags, by:'owner', at, del? }] }] }
import { tr } from '/remitech/owner/owner-nav.js?v=16';
import * as R from './like-run-core.js?v=1';
const C = window.PostsCore;
const $ = (s, r = document) => r.querySelector(s);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const load = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const PROG = 'like-run', LOG = 'like-run-log';   // 途中の件数／この端末で書いた記録（送れなかった分もここに残る）
const now = () => new Date().toISOString();
const md = (d) => +d.slice(5, 7) + '/' + +d.slice(8);

let H = null, ACCS = [], SEL = null, LAST = null, BUSY = false, MSG = '', PIP = null, REMOTE = {}, box = null;

// ---- 途中の件数 ----
const progAll = () => load(PROG, {});
const rid = () => `${SEL.date}|${SEL.task.id}`;
const prog = () => progAll()[rid()] || { n: 0, op: [] };
function setProg(v, id = rid()) { const a = progAll(), from = new Date(Date.now() - 3 * 864e5).toISOString().slice(0, 10); for (const k of Object.keys(a)) if (k.slice(0, 10) < from) delete a[k]; if (v) a[id] = v; else delete a[id]; save(PROG, a); }

// ---- 記録 ----
const local = () => load(LOG, []);
const runsOf = (p) => R.mergeRuns(REMOTE[p] || [], local().filter((r) => r.p === p));
const runOf = (id) => { const r = runsOf(id.split('|')[1]).find((x) => x.id === id); return r && !r.del ? r : null; };
function keep(r) { const from = new Date(Date.now() - 60 * 864e5).toISOString().slice(0, 10); save(LOG, R.mergeRuns(local(), [r]).filter((x) => x.date >= from)); }
async function pull(p, month) {
  const j = await C.get(p, 'lkrun-' + month);
  if (j.status !== 200 && j.status !== 404) throw new Error('read ' + j.status);
  const got = R.fromDays(j.days); REMOTE[p] = R.mergeRuns(REMOTE[p] || [], got); return got;
}
// その月の記録を、読む→合わせる→書く。書いたあと、この端末の分に「送った」印を付ける
let chain = Promise.resolve();
const push = (p, month) => (chain = chain.catch(() => {}).then(async () => {
  const got = await pull(p, month), mine = local().filter((r) => r.p === p && r.date.startsWith(month));
  const runs = R.mergeRuns(got, mine).map(({ sent, ...r }) => r);
  const j = await C.put(p, { sns: 'lkrun', month, title: `${p.toUpperCase()} いいねの件数 ${month}`, days: R.toDays(runs) });
  if (j.status !== 200) throw new Error('save ' + j.status);
  REMOTE[p] = R.mergeRuns(REMOTE[p] || [], runs);
  const ids = new Map(mine.map((r) => [r.id, r.at]));
  save(LOG, local().map((r) => (ids.get(r.id) === r.at ? { ...r, sent: 1 } : r)));
}));
let synced = false;
async function sync() {
  if (synced || !H || !(await C.hasLogin().catch(() => false))) return; synced = true;
  const m = H.date().slice(0, 7), wait = new Set(local().filter((r) => !r.sent).map((r) => r.p + ' ' + r.date.slice(0, 7)));
  await Promise.allSettled([...new Set(ACCS.map((a) => a.p))].map((p) => pull(p, m)));
  for (const w of wait) await push(...w.split(' ')).catch(() => {});
  render();
}
document.addEventListener('tri-user', sync);

// ---- 選ぶ ----
const tagsOf = (a) => H.tags.run?.[a.p]?.[a.pf] || H.tags.tags?.[a.p]?.[a.pf] || [];
const nowSlot = () => R.slotNow(R.slotsOf(ACCS), H.hm());
function select(a, slot) { const task = a.tasks.find((t) => t.time === slot) || a.tasks[0]; SEL = { a, slot: task.time, task, date: H.date(), at: nowSlot() }; }
function autoSelect() {
  const slot = nowSlot(), a = R.nextUndone(ACCS, slot, H.done(H.date())) || ACCS[0];
  if (a) select(a, slot);
}

// ---- 表示 ----
const ico = (pf) => `<svg aria-label="${pf === 'IG' ? 'Instagram' : 'X'}" role="img"><use href="#ic-${pf}"/></svg>`;
const linkName = (l) => (l.all ? tr('合うタグをまとめて', '맞는 태그 한 번에') : '#' + l.tag);
function openA(l, cls, text, add) { return `<a class="${cls}" href="${esc(l.url)}" target="_blank" rel="noopener" data-open="${esc(l.k)}"${add ? ' data-add="10"' : ''}>${text}</a>`; }
function drawBox() {
  const { a, task } = SEL, P = prog(), done = !!H.done(SEL.date)[task.id], run = runOf(rid()), ls = R.linksOf(a.pf, tagsOf(a)), op = new Set(P.op), started = P.op.length > 0;
  const end = Math.max(P.n, task.goal), nx = a.pf === 'IG' ? ls.find((l) => !op.has(l.k)) : ls[0], left = Math.max(0, task.goal - P.n);
  let go = '';
  if (nx && !started) go = openA(nx, 'lr-go pri', `${tr('開く', '열기')} ↗ <small>${esc(linkName(nx))}</small>`);
  else if (nx && a.pf === 'IG') go = openA(nx, 'lr-go', `${tr('＋10 して次を開く', '+10 하고 다음 열기')} ↗ <small>${esc(linkName(nx))}</small>`, true);
  else if (nx) go = openA(nx, 'lr-go', `${tr('もう一度開く', '다시 열기')} ↗ <small>${esc(linkName(nx))}</small>`);
  const isDone = done && (run || !P.n);
  const fin = isDone
    ? `<p class="lr-done">✓ ${tr('済み', '완료')}${run ? ` · ${run.n}${tr('件', '건')}${mins(run)}` : ''}${run ? ` <button type="button" class="logbtn sm" data-undo="${esc(run.id)}">${tr('取り消す', '취소')}</button>` : ''}</p>`
    : `<button type="button" class="lr-fin${started || P.n ? ' pri' : ''}" data-fin="${end}"${BUSY ? ' disabled' : ''}>${BUSY ? tr('保存中…', '저장 중…') : tr(`${end}件で終わる`, `${end}건으로 끝내기`)} <small>${tr('済み＋記録', '완료+기록')}</small></button>` + (P.n && left && !BUSY ? `<button type="button" class="lr-part" data-fin="${P.n}">${tr(`${P.n}件で終わる`, `${P.n}건으로 끝내기`)}</button>` : '');
  box.innerHTML = `<div class="lr-hd">${ico(a.pf)}<b>${esc(H.name(a.p))}</b><span>${esc(task.time)}</span>${H.handle(a.p, a.pf) ? `<span class="hd">${esc(H.handle(a.p, a.pf))}</span>` : ''}</div>` +
    go +
    `<div class="lr-cnt"><button type="button" data-n="-1" aria-label="${tr('1件へらす', '1건 줄이기')}"${P.n ? '' : ' disabled'}>−1</button><output aria-live="polite"><b>${P.n}</b><small> / ${task.goal}</small></output><button type="button" data-n="1">＋1</button><button type="button" data-n="10" class="ten">＋10</button></div>` +
    `<div class="lr-bar" aria-hidden="true"><i style="width:${Math.min(100, P.n / task.goal * 100)}%"></i></div>` + fin +
    `<p class="lr-msg" role="status">${MSG || (P.n && left ? tr(`あと ${left}件`, `${left}건 남음`) : '')}</p>`;
}
const mins = (r) => { const m = R.minutes(r.st, r.en); return m ? ` · ${m}${tr('分', '분')}` : ''; };
function guide(a) {
  const yes = a.p === 'yuyu' ? [tr('お寺・仏像・祈り・カンボジアの写真や絵', '절·불상·기도·캄보디아 사진이나 그림')] : [tr('かわいいキャラ・ちび絵・漫画（個人の作家）', '귀여운 캐릭터·치비 그림·만화(개인 작가)')];
  yes.push(a.pf === 'X' ? tr('24時間以内の投稿', '24시간 이내 게시물') : tr('新しい投稿（1年以内まで）', '새 게시물(1년 이내까지)'), tr('いいね300以下・小さめのアカウント', '좋아요 300 이하·작은 계정'), tr('絵がよければ言語は問わない', '그림이 좋으면 언어는 상관없음'));
  const no = [tr('暗号資産・NFT の話', '암호화폐·NFT 이야기'), tr('性的な絵・言葉（YCH・adopt は画像も見る）', '성적인 그림·말(YCH·adopt는 이미지도 확인)'), tr('同じ文の連続投稿', '같은 글 연속 게시'), tr('#F4F などの交換目的', '#F4F 등 교환 목적')];
  return `<div class="lr-g"><div class="y"><b>♥ ${tr('押す', '누른다')}</b><ul>${yes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div class="n"><b>→ ${tr('飛ばす', '넘긴다')}</b><ul>${no.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>`;
}
function history() {
  const all = [...new Set(ACCS.map((a) => a.p))].flatMap((p) => runsOf(p).filter((r) => !r.del)).sort((a, b) => (b.en || '').localeCompare(a.en || '')).slice(0, 40);
  if (!all.length) return '';
  return `<details class="lr-his"><summary>${tr('件数と時間の記録', '건수와 시간 기록')}</summary><ul>${all.map((r) => `<li><span>${md(r.date)} ${esc(r.slot)}</span>${ico(r.ch)}<b>${esc(H.name(r.p))}</b><span class="v">${r.n}${tr('件', '건')}${mins(r)}</span></li>`).join('')}</ul><p>${tr('時間は、最初に開いてから「終わる」まで。', '시간은 처음 연 때부터 "끝내기"까지.')}</p></details>`;
}
function render() {
  if (!H || !SEL) return;
  const root = H.el, D = H.done(SEL.date), { a } = SEL, op = new Set(prog().op), hisOpen = !!$('.lr-his[open]', root);
  const seg = (on, attr, html, ok) => `<button type="button" ${attr} aria-pressed="${on}"${ok ? ' class="ok"' : ''}>${html}${ok ? `<i aria-label="${tr('済み', '완료')}">✓</i>` : ''}</button>`;
  $('.lr-sel', root).innerHTML = `<div class="lr-seg" role="group" aria-label="${tr('回', '회차')}">${a.tasks.map((t) => seg(t.time === SEL.slot, `data-slot="${esc(t.time)}"`, esc(t.time), ACCS.every((x) => x.tasks.every((y) => y.time !== t.time || D[y.id])))).join('')}</div>` +
    `<div class="lr-seg acc" role="group" aria-label="${tr('アカウント', '계정')}">${ACCS.map((x) => { const t = x.tasks.find((y) => y.time === SEL.slot); return seg(x === a, `data-acc="${esc(x.key)}"`, ico(x.pf) + `<span>${esc(H.name(x.p).split(' ')[0])}</span>`, t && D[t.id]); }).join('')}</div>`;
  $('.lr-last', root).innerHTML = LAST ? `<span>✓ ${esc(LAST.t)}</span> <button type="button" class="logbtn sm" data-undo="${esc(LAST.id)}">${tr('取り消す', '취소')}</button>` : '';
  $('.lr-last', root).hidden = !LAST;
  drawBox();
  $('.lr-side', root).innerHTML = `<div class="lr-tags"><span>${tr('タグ別に開く', '태그별로 열기')}</span>${R.linksOf(a.pf, tagsOf(a)).filter((l) => !l.all).map((l) => openA(l, op.has(l.k) ? 'on' : '', (op.has(l.k) ? '✓ ' : '') + '#' + esc(l.tag))).join('')}</div>` + guide(a) +
    (a.pf === 'X' ? `<p class="lr-keys"><kbd>J</kbd> ${tr('次の投稿', '다음 게시물')}　<kbd>L</kbd> ${tr('いいね', '좋아요')}　<kbd>K</kbd> ${tr('前へ', '이전')} <small>${tr('X の公式のキー。今の画面で効くかは未確認', 'X 공식 단축키. 지금 화면에서 되는지는 미확인')}</small></p>` : '') +
    ('documentPictureInPicture' in window ? `<p class="lr-pip"><button type="button" class="logbtn sm" data-pip>${PIP ? tr('小窓を閉じる', '작은 창 닫기') : tr('件数を小窓で前に出す', '건수를 작은 창으로 띄우기')}</button></p>` : '');
  $('.lr-hisw', root).innerHTML = history(); if (hisOpen && $('.lr-his', root)) $('.lr-his', root).open = true;
}

// ---- 操作 ----
async function finish(n) {
  if (BUSY || !SEL) return;
  const { a, task, date } = SEL, id = rid(), P = prog(); BUSY = true; MSG = ''; render();
  try {
    await H.mark(date, task.id, true);
    const at = now(), r = { id, p: a.p, date, ch: a.pf, slot: task.time, n, goal: task.goal, ...(P.st ? { st: P.st } : {}), en: at, tags: P.op, by: 'owner', at };
    keep(r); setProg(null, id);
    LAST = { id, t: `${H.name(a.p)} ${a.pf} ${task.time} · ${n}${tr('件', '건')}${mins(r)}` };
    const nx = R.nextUndone(ACCS, task.time, H.done(date), a.key);
    if (nx) select(nx, task.time); else MSG = tr(`${task.time} の回は全部終わりました`, `${task.time} 회차가 모두 끝났습니다`);
    send(a.p, date);
  } catch (e) { MSG = e.code === 403 ? tr('上の欄に編集用パスワードを入れて、もう一度押してください', '위 칸에 편집용 비밀번호를 넣고 다시 눌러 주세요') : tr('保存できませんでした。もう一度押してください（件数は残っています）', '저장하지 못했습니다. 다시 눌러 주세요(건수는 남아 있음)'); }
  BUSY = false; render();
}
const send = (p, date) => push(p, date.slice(0, 7)).then(render, () => { MSG = tr('印は付きました。件数はこの端末に残し、次にログインして開いたとき送ります', '표시는 됐습니다. 건수는 이 기기에 남겨 두고, 다음에 로그인해 열 때 보냅니다'); render(); });
async function undo(id) {
  if (BUSY) return; const r = runOf(id); if (!r) return;
  const task = id.slice(11), a = ACCS.find((x) => x.tasks.some((t) => t.id === task)); BUSY = true; MSG = '';
  try {
    await H.mark(r.date, task, false);
    keep({ ...r, sent: undefined, del: true, at: now() }); setProg({ n: r.n, op: r.tags || [], ...(r.st ? { st: r.st } : {}) }, id);
    if (LAST?.id === id) LAST = null;
    if (a) { select(a, r.slot); SEL.date = r.date; }
    send(r.p, r.date);
  } catch { MSG = tr('取り消せませんでした。もう一度押してください', '취소하지 못했습니다. 다시 눌러 주세요'); }
  BUSY = false; render();
}
async function pip() {
  if (PIP) { PIP.close(); return; }
  try {
    const w = await window.documentPictureInPicture.requestWindow({ width: 320, height: 300 }); PIP = w;
    w.document.documentElement.lang = document.documentElement.lang; if (document.documentElement.dataset.theme) w.document.documentElement.dataset.theme = document.documentElement.dataset.theme;
    document.querySelectorAll('link[rel="stylesheet"],style').forEach((s) => w.document.head.append(s.cloneNode(true)));
    const sp = document.querySelector('symbol#ic-X')?.closest('svg'); if (sp) w.document.body.append(sp.cloneNode(true));
    w.document.body.className = 'lr-pipb'; w.document.title = tr('いいねの件数', '좋아요 건수');
    w.document.body.append(box); w.addEventListener('pagehide', () => { PIP = null; $('.lr-main', H.el).prepend(box); render(); });
  } catch { PIP = null; }
  render();
}
function onClick(e) {
  const t = e.target.closest('[data-open],[data-n],[data-fin],[data-undo],[data-slot],[data-acc],[data-pip]'); if (!t || t.disabled) return;
  const d = t.dataset;
  if (d.open !== undefined) {   // リンクそのものはブラウザが開く（ここは印と件数だけ）
    const P = prog(); if (!P.op.includes(d.open)) P.op.push(d.open); P.st = P.st || now(); if (d.add) P.n += +d.add; setProg(P); MSG = ''; setTimeout(render, 0); return;
  }
  if (d.n) { const P = prog(); P.n = Math.max(0, Math.min(999, P.n + +d.n)); setProg(P); MSG = ''; return render(); }
  if (d.fin) return finish(+d.fin);
  if (d.undo) return undo(d.undo);
  if (d.pip !== undefined) return pip();
  MSG = '';
  if (d.slot) select(SEL.a, d.slot); else if (d.acc) select(ACCS.find((x) => x.key === d.acc), SEL.slot);
  render();
}
// 描き直すたびに index.html の drawLikes から呼ぶ。hooks: { el, lists, tags, date(), hm(), done(date), name(p), handle(p,pf), mark(date,id,on) }
export function draw(hooks) {
  const first = !H; H = hooks; ACCS = R.accounts(H.lists); if (!ACCS.length) return;
  if (first) {
    H.el.innerHTML = '<div class="lr-sel"></div><p class="lr-last" hidden></p><div class="lr-cols"><div class="lr-main"></div><div class="lr-side"></div></div><div class="lr-hisw"></div>';
    box = document.createElement('div'); box.className = 'lr-box'; $('.lr-main', H.el).append(box);
    H.el.addEventListener('click', onClick); box.addEventListener('click', (e) => { if (PIP) onClick(e); });
  }
  if (SEL) { const a = ACCS.find((x) => x.key === SEL.a.key), t = a?.tasks.find((x) => x.id === SEL.task.id); if (a && t) { SEL.a = a; SEL.task = t; } else SEL = null; }
  // 途中でないなら、回か日付が変わったときに、いまの回・まだのアカウントへ合わせ直す
  if (!SEL || (!prog().n && !prog().op.length && (SEL.at !== nowSlot() || SEL.date !== H.date()))) autoSelect();
  render(); sync();
}
