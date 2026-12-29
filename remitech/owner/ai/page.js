// AIの作業記録の画面（2026-12-24）。中身の決まりは ai-core.js、読み書きは ailog.js
import { renderWho, tr, isOwnerNow } from '/remitech/owner/owner-nav.js?v=17';
import * as C from './ai-core.js?v=1';
import * as L from './ailog.js?v=1';
document.addEventListener('tri-user', (e) => { renderWho(e.detail); if (e.detail) load(); });
import('/triathlon/login/auth.js?v=0.28').then(() => { if (window.TRI_USER !== undefined) { renderWho(window.TRI_USER); if (window.TRI_USER) load(); } }).catch(() => renderWho(null));

const $ = (id) => document.getElementById(id);
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const T = (a) => tr(a[0], a[1]);
const NONE = () => `<span class="none">${tr('記録なし', '기록 없음')}</span>`;
const DOW = () => tr('日月火水木金土', '일월화수목금토');
const md = (d) => `${+d.slice(5, 7)}/${+d.slice(8, 10)}`;
const dl = (d) => `${md(d)}（${DOW()[new Date(d + 'T00:00:00Z').getUTCDay()]}）`;
const when = (iso) => { const s = C.kst(Date.parse(iso)); return `${md(s)} ${s.slice(11, 16)}`; };
const link = (u, t) => (u ? `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t || u)}</a>` : esc(t));
const text = (t) => esc(t).replace(/\n/g, '<br>');
const BOARD = '/remitech/owner/board/', TASKS = '/remitech/owner/tasks/';

let S = { all: [], undated: [], book: null, errs: [], ready: false }, F = 'all', open = '', days = 7, busy = 0;
const Q = { m: C.kstDay().slice(0, 7), p: '', k: '', q: '' };
const want = () => (/^#e=(.+)$/.exec(decodeURIComponent(location.hash)) || [])[1] || '';
if (/^\d{4}-\d{2}/.test(want())) Q.m = want().slice(0, 7);

async function load() {
  const n = ++busy, m = Q.m, errs = [];
  const get = (name, pr) => pr.catch((e) => { if (e.login) throw e; errs.push(name); return null; });
  const four = ['hiyoko', 'nacha', 'reel', 'yuyu', 'ret'];
  try {
    const [book, chores, base, logs, prev, likes, fch] = await Promise.all([
      get(tr('予約管理', '예약 관리'), L.getOpen('/book')), get(tr('タスク', '태스크'), L.getOpen('/chores')), get(tr('はじめる前の印', '시작 전 표시'), L.base()),
      Promise.all(Object.keys(C.PROJ).map((p) => get(C.PROJ[p], L.month(p, m)))),
      // 枠との照らし合わせ用に、ほかの月の記録も見る（今月と前の月）
      Promise.all(Object.keys(C.PROJ).flatMap((p) => near(m).map((x) => get(C.PROJ[p], L.month(p, x))))),
      Promise.all(four.map((p) => get(tr('いいね', '좋아요'), L.getDoc(p, 'likes-' + m)))),
      Promise.all(four.map((p) => get(tr('フォロー', '팔로우'), L.getDoc(p, 'fcheck-0000-00')))),
    ]);
    if (n !== busy) return;
    const acts = logs.flatMap((d) => (d || []).flatMap((x) => x.acts)), more = prev.flatMap((d) => (d || []).flatMap((x) => x.acts));
    const covered = new Set([...acts, ...more].flatMap((e) => e.keys || []));
    // 記録そのものが読めないときは、照らし合わせができないので「記録もれ」と言わない
    const b = errs.length ? null : base;
    S = { book, errs: [...new Set(errs)], ready: true,
      undated: book ? C.fromBoard(book, covered, b) : [],
      all: [...acts, ...C.fromReplies(chores, book, covered, b).filter((e) => e.day.startsWith(m)), ...four.flatMap((p, i) => C.fromLikes(p, likes[i])), ...four.flatMap((p, i) => C.fromUnfollow(p, fch[i], m))] };
    if (want()) { open = want(); setTimeout(() => document.querySelector('.it.open')?.scrollIntoView({ block: 'start' }), 50); days = 99; }
  } catch (e) {
    if (n !== busy) return;
    S = { all: [], undated: [], book: null, errs: [], ready: true, fail: e.login ? 'login' : String(e.message || e) };
  }
  draw();
}
const near = (m) => { const now = C.kstDay().slice(0, 7), [y, x] = now.split('-').map(Number), p = x === 1 ? `${y - 1}-12` : `${y}-${String(x - 1).padStart(2, '0')}`; return [now, p].filter((v) => v !== m); };

// ---- 見出しの文 ----
const chOf = (e) => ({ IG: 'IG', IGS: 'IG Stories', TT: 'TikTok', YT: 'YouTube' }[e.ch] || e.ch || '');
function title(e) {
  if (e.src !== 'found') return e.title;
  if (e.from === 'board') return tr(`投稿の予約（${md(e.post)} ${e.post.slice(11)} の投稿）`, `게시물 예약 (${md(e.post)} ${e.post.slice(11)} 게시)`);
  if (e.from === 'task') return tr('リプライ', '답글');
  if (e.from === 'likes') return e.kind === 'follow' ? tr(`フォロー ${e.n}人`, `팔로우 ${e.n}명`) : tr(`いいね ${e.n}人`, `좋아요 ${e.n}명`) + (e.fol ? tr(`（うちフォロー ${e.fol}人）`, ` (그중 팔로우 ${e.fol}명)`) : '') + (e.strategy ? ` · ${e.strategy}` : '');
  return tr(`フォロー解除 ${e.n}人`, `언팔로우 ${e.n}명`);
}
const RT = { ok: ['g', '成功', '성공'], part: ['y', '一部だけ', '일부만'], ng: ['r', '失敗', '실패'], run: ['g', '作業中', '작업 중'], lost: ['y', '結果の記録なし', '결과 기록 없음'], none: ['', '結果 記録なし', '결과 기록 없음'] };
const CT = { ok: ['g', '確認した', '확인함'], ng: ['r', '問題あり', '문제 있음'], again: ['y', '直した・再確認', '수정됨·재확인'], '': ['y', '確認待ち', '확인 대기'] };
const tag = (x, cls = '') => `<span class="tag ${x[0]} ${cls}">${esc(tr(x[1], x[2]))}</span>`;
const GAP = ['r', '記録もれ', '기록 누락'], FOUND = ['', '理由 記録なし', '이유 기록 없음'];
const stOf = (e) => { const r = C.result(e), c = C.checked(e, S.book); return { r, c, gap: !!e.gap, live: e.src !== 'found' }; };
function tags(e) {
  const { r, c, gap, live } = stOf(e);
  if (gap) return tag(GAP);
  if (!live) return (e.from === 'likes' || e.from === 'fcheck') ? (e.noWhy ? tag(['', `理由なし ${e.noWhy}人`, `이유 없음 ${e.noWhy}명`]) : tag(['', '理由あり', '이유 있음'])) : tag(FOUND);
  // スマホは1つだけ：失敗・問題あり・結果なし > 確認
  const bad = ['ng', 'part', 'lost', 'run'].includes(r) && c !== 'ng';
  return tag(RT[r], bad ? '' : 'hide-s') + (r === 'run' ? '' : tag(CT[c], bad ? 'hide-s' : ''));
}
const isWait = (e) => { const s = stOf(e); return s.live && s.r !== 'run' && (s.c === '' || s.c === 'again'); };
const isBad = (e) => { const s = stOf(e); return s.c === 'ng' || (s.live && ['ng', 'part', 'lost'].includes(s.r)); };
const FS = { all: () => true, wait: isWait, bad: isBad, gap: (e) => !!e.gap };

// ---- くわしく ----
const lines = (a, tagName = 'ul') => (a?.length ? `<${tagName}>${a.map((x) => `<li>${x.at ? `<span class="meta">${C.hm(x.at)}</span> ` : ''}${x.url ? link(x.url, x.t) : text(x.t)}${x.ok === false ? ' ' + tag(['r', '失敗', '실패']) : ''}</li>`).join('')}</${tagName}>` : `<p>${NONE()}</p>`);
const sec = (ja, ko, html) => `<h3>${tr(ja, ko)}</h3>${html}`;
const DID = { like: ['いいね', '좋아요'], follow: ['フォロー', '팔로우'], both: ['いいね＋フォロー', '좋아요+팔로우'], unfollow: ['解除', '언팔로우'] };
function detail(e) {
  if (e.src === 'found') return found(e);
  const h = [], ks = (e.keys || []).filter((k) => C.boardKey.test(k));
  h.push(`<p class="meta">${when(e.at)}${e.end ? '〜' + C.hm(e.end) : ''}${e.thread ? ' · ' + (e.thread.url ? link(e.thread.url, e.thread.t || tr('スレッド', '스레드')) : esc(e.thread.t)) : ''}${e.src === 'back' ? ' · ' + tr(`あとから、残っていた記録だけで写したもの（${when(e.rec)}）`, `나중에 남아 있던 기록만으로 옮긴 것 (${when(e.rec)})`) : ''}</p>`);
  h.push(sec('頼まれたこと', '요청받은 일', e.ask ? `<p>${e.ask.by ? esc(e.ask.by) + tr('：', ': ') : ''}${e.ask.url ? link(e.ask.url, e.ask.t) : text(e.ask.t)}</p>` : `<p>${NONE()}</p>`));
  h.push(sec('見たもの', '본 것', lines(e.saw)));
  h.push(sec('判断と理由', '판단과 이유', e.picks?.length ? `<ul class="pk">${e.picks.map((x) => `<li>${tag(x.act === 'skip' ? ['', '見送った', '건너뜀'] : ['g', '選んだ', '선택'])}<span>${x.url ? link(x.url, x.t) : text(x.t)}<span class="why"><b>${tr('理由', '이유')}</b> ${x.why ? text(x.why) : NONE()}</span></span></li>`).join('')}</ul>` : `<p>${NONE()}</p>`));
  h.push(sec('行った操作', '한 조작', lines(e.ops, 'ol')));
  const r = C.result(e);
  h.push(sec('結果', '결과', `<p>${tag(RT[r])} ${e.res?.t ? (e.res.url ? link(e.res.url, e.res.t) : text(e.res.t)) : ''}</p><p class="meta">${tr('確かめ方', '확인 방법')}${tr('：', ': ')}${e.res?.check ? text(e.res.check) : NONE()}</p>`));
  if (ks.length) h.push(`<p class="meta">${link(BOARD, tr('予約管理', '예약 관리'))}${tr('：', ': ')}${ks.map((k) => { const [, , d, s, t] = C.boardKey.exec(k), st = C.boardState(S.book, k); return `${esc(s)} ${md(d)} ${t} ${{ '': tr('予約の印なし', '예약 표시 없음'), tmp: tr('仮チェック', '임시 체크'), ok: tr('人が確定', '사람이 확정'), post: tr('投稿確認完了', '게시 확인 완료'), miss: tr('投稿ミス', '게시 실수') }[st]}`; }).join(tr('、', ', '))}</p>`);
  if (e.open?.length) h.push(sec('人に決めてほしいこと', '사람이 정해 줬으면 하는 것', `<ul>${e.open.map((x) => `<li>${text(x)}</li>`).join('')}</ul>`));
  h.push(check(e));
  if (e.rev?.length) h.push(`<details class="rv"><summary>${tr(`AI があとから直した記録（${e.rev.length}回）`, `AI가 나중에 고친 기록 (${e.rev.length}번)`)}</summary>${e.rev.map((v) => `<p class="meta">${when(v.at)} ${tr('直す前', '고치기 전')}</p><pre>${esc(Object.entries(v.was).map(([k, x]) => `${k}: ${x === null ? '—' : typeof x === 'string' ? x : JSON.stringify(x, null, 1)}`).join('\n'))}</pre>`).join('')}</details>`);
  return h.join('');
}
// 確認を押せるのはオーナーだけ（会員管理で見る権限をもらった人には、結果だけ出す）
function check(e) {
  const c = C.checked(e, S.book), by = e.hc ? '' : c === 'ok' ? tr('予約管理で確定ずみなので、ここで押さなくてもかまいません。', '예약 관리에서 확정했으므로 여기서 누르지 않아도 됩니다.') : '';
  const old = [...(e.hl || []), ...(e.hc ? [e.hc] : [])];
  return `<div class="ck"><h3>${tr('人の確認', '사람 확인')} ${tag(CT[c])}</h3>
    ${old.map((x) => `<p><span class="meta">${when(x.at)} ${x.st === 'ng' ? tr('問題あり', '문제 있음') : tr('確認した', '확인함')}</span>${x.note ? '<br>' + text(x.note) : ''}</p>`).join('')}${by && isOwnerNow() ? `<p class="meta">${by}</p>` : ''}
    ${!isOwnerNow() ? '' : `<textarea id="hn" aria-label="${tr('気づいたこと', '메모')}" placeholder="${tr('気づいたこと・直してほしい判断（書かなくてもよい）', '알아챈 점·고쳐야 할 판단 (안 써도 됨)')}"></textarea>
    <div class="acts"><button type="button" class="btn g" data-ck="ok">${tr('確認した', '확인함')}</button><button type="button" class="btn r" data-ck="ng">${tr('問題あり', '문제 있음')}</button>${e.hc ? `<button type="button" class="btn" data-ck="">${tr('確認を取り消す', '확인 취소')}</button>` : ''}<span class="msg" id="hm" role="alert"></span></div>`}</div>`;
}
function found(e) {
  const h = [];
  if (e.gap) h.push(`<p class="note" style="margin-top:12px">${tr('印は付いていますが、AI の作業記録がありません。何を見て、なぜそうしたかは、ここでは確かめられません。', '표시는 있지만 AI 작업 기록이 없습니다. 무엇을 보고 왜 그렇게 했는지 여기서는 확인할 수 없습니다.')}</p>`);
  if (e.from === 'board' || e.from === 'task') {
    const st = e.from === 'board' ? C.boardState(S.book, e.keys[0]) : e.ok ? 'ok' : 'tmp', okd = e.from === 'board' ? C.boardOkDay(S.book, e.keys[0]) : '';
    h.push(`<p class="meta" style="margin-top:12px">${e.from === 'board' ? tr('予約管理の印から出しています。', '예약 관리의 표시에서 가져왔습니다.') : tr('タスクの印から出しています。', '태스크의 표시에서 가져왔습니다.')}${tr('理由などは残っていないため「記録なし」です。仮チェックは、オーナー以外の人が付けたものも混ざることがあります。', '이유 등은 남아 있지 않아 "기록 없음"입니다. 임시 체크에는 오너가 아닌 사람이 한 것도 섞일 수 있습니다.')}</p>`);
    h.push(sec('操作した日時', '조작한 날짜·시각', `<p>${e.at ? when(e.at) : NONE()}</p>`), sec('見たもの', '본 것', `<p>${NONE()}</p>`), sec('判断と理由', '판단과 이유', `<p>${NONE()}</p>`));
    h.push(sec('結果', '결과', `<p>${{ tmp: tr('仮チェック（人の確認待ち）', '임시 체크 (사람 확인 대기)'), ok: tr('人が確定', '사람이 확정') + (okd ? `（${md(okd)}）` : ''), post: tr('投稿確認完了', '게시 확인 완료'), miss: tr('投稿ミス', '게시 실수') }[st] || NONE()}</p>`));
    if (e.links?.length) h.push(sec('残っているリンク', '남아 있는 링크', `<ul>${e.links.map((x) => `<li>${link(x.url, x.t || x.url)}</li>`).join('')}</ul>`));
    h.push(`<p style="margin-top:12px">${link(e.from === 'board' ? BOARD : TASKS, e.from === 'board' ? tr('予約管理を開く', '예약 관리 열기') : tr('タスクを開く', '태스크 열기'))}</p>`);
    return h.join('');
  }
  const unf = e.from === 'fcheck';
  h.push(`<p class="meta" style="margin-top:12px">${unf ? tr('タスクの「解除」の記録から出しています。', '태스크의 "해제" 기록에서 가져왔습니다.') : tr('タスクの「いいね」「フォロー」の記録から出しています。', '태스크의 "좋아요"·"팔로우" 기록에서 가져왔습니다.')}</p>`);
  h.push(sec(`相手と理由（${e.n}人）`, `상대와 이유 (${e.n}명)`, `<ul class="pk">${e.picks.map((x) => `<li>${tag(['', ...(DID[x.did] || DID.like)])}<span>${link(x.url, x.t)}${x.tag ? ` <span class="meta">#${esc(x.tag)}</span>` : ''}<span class="why"><b>${tr('理由', '이유')}</b> ${x.why ? text(x.why) : NONE()}${x.pred !== undefined && x.pred !== null ? tr(`・返してくれる予想 ${x.pred}%`, ` · 맞팔 예상 ${x.pred}%`) : ''}${x.fb === true ? tr('・結果 返してくれた', ' · 결과 맞팔함') : x.fb === false ? tr('・結果 返していない', ' · 결과 맞팔 안 함') : ''}</span></span></li>`).join('')}</ul>`));
  if (!unf) h.push(sec('結果', '결과', e.known ? `<p>${tr(`結果が分かった ${e.known}人のうち ${e.fb}人がフォローを返した`, `결과가 나온 ${e.known}명 중 ${e.fb}명이 맞팔`)}</p>` : `<p>${NONE()}</p>`));
  return h.join('');
}

// ---- 一覧 ----
function hit(e) {
  if (Q.p && e.p !== Q.p) return false; if (Q.k && e.kind !== Q.k) return false;
  if (!Q.q) return true;
  const s = (JSON.stringify([e.title, e.ask, e.saw, e.picks, e.ops, e.res, e.open, e.hc, e.keys, e.strategy, e.ch, e.links]) + title(e)).toLowerCase();
  return Q.q.toLowerCase().split(/\s+/).every((w) => s.includes(w));
}
const tmOf = (e) => (e.at ? C.hm(e.at) : e.time || '');
const row = (e) => { const on = open === e.id; return `<div class="it${on ? ' open' : ''}"><button type="button" class="row" data-id="${esc(e.id)}" aria-expanded="${on}"><span class="tm">${tmOf(e) || '—'}</span><span class="pj">${esc(C.PROJ[e.p])}${chOf(e) ? ' ' + esc(chOf(e)) : ''}</span><span class="tt">${esc(title(e))}</span><span class="tgs">${tags(e)}</span></button>${on ? `<div class="dt">${detail(e)}</div>` : ''}</div>`; };
function draw() {
  if (!S.ready) return;
  const base = S.all.filter(hit), und = S.undated.filter(hit), both = [...base, ...und];
  const n = (k) => both.filter(FS[k]).length;
  $('chips').innerHTML = [['all', 'すべて', '전체', ''], ['wait', '確認待ち', '확인 대기', 'w'], ['bad', '問題・失敗', '문제·실패', 'b'], ['gap', '記録もれ', '기록 누락', 'b']].map(([k, ja, ko, c]) => `<button type="button" class="${n(k) ? c : ''}" data-f="${k}" aria-pressed="${F === k}">${tr(ja, ko)}${k === 'all' ? '' : `<b>${n(k)}</b>`}</button>`).join('');
  $('warn').innerHTML = S.fail ? `<p class="note">${S.fail === 'login' ? tr('オーナーのログインで読めます。', '오너 로그인으로 볼 수 있습니다.') : tr('読めませんでした：', '읽지 못했습니다: ') + esc(S.fail)}</p>` : S.errs.length ? `<p class="note">${tr('読めなかった記録があります（出ていない作業があるかもしれません）：', '읽지 못한 기록이 있습니다(표시되지 않은 작업이 있을 수 있음): ')}${esc(S.errs.join('・'))}</p>` : '';
  const list = base.filter(FS[F]), by = new Map();
  for (const e of list) { const d = C.dayOf(e); if (!by.has(d)) by.set(d, []); by.get(d).push(e); }
  const ds = [...by.keys()].sort().reverse(), show = ds.slice(0, days);
  const u = und.filter(FS[F]).sort((a, b) => (a.post < b.post ? 1 : -1));
  const ta = $('hn')?.value;
  $('out').innerHTML = (S.fail ? '' : show.map((d) => `<h2>${dl(d)} <small>${tr(`${by.get(d).length}件`, `${by.get(d).length}건`)}</small></h2><div class="list">${by.get(d).sort((a, b) => ((a.at || a.time || '') && (b.at || b.time || '') ? (sortT(a) < sortT(b) ? 1 : -1) : a.at || a.time ? -1 : 1)).map(row).join('')}</div>`).join('')
    || (u.length && !S.fail ? '' : `<div class="list"><p class="empty">${tr('この条件の記録はありません。', '이 조건의 기록이 없습니다.')}</p></div>`))
    + (ds.length > show.length ? `<button type="button" class="btn more" id="more">${tr('もっと前を見る', '더 이전 보기')}</button>` : '')
    + (u.length ? `<details class="old"${F === 'gap' || u.some((e) => e.id === open) || oldOpen ? ' open' : ''}><summary>${tr(`いつ操作したかの記録がない予約（${u.length}件）`, `언제 조작했는지 기록이 없는 예약 (${u.length}건)`)}</summary><div class="list">${u.map(row).join('')}</div></details>` : '');
  if (ta && $('hn')) $('hn').value = ta;
}
let oldOpen = false;
const sortT = (e) => (e.at ? C.hm(e.at) : e.time || '');
document.addEventListener('toggle', (e) => { if (e.target.matches?.('details.old')) oldOpen = e.target.open; }, true);

$('chips').addEventListener('click', (e) => { const b = e.target.closest('[data-f]'); if (!b) return; F = b.dataset.f; days = F === 'all' ? 7 : 99; draw(); });
$('out').addEventListener('click', async (e) => {
  if (e.target.closest('#more')) { days += 14; draw(); return; }
  const r = e.target.closest('.row'); if (r) { open = open === r.dataset.id ? '' : r.dataset.id; history.replaceState(null, '', open ? '#e=' + encodeURIComponent(open) : location.pathname); draw(); return; }
  const c = e.target.closest('[data-ck]'); if (!c) return;
  const id = open, st = c.dataset.ck, note = $('hn').value;
  if (st === 'ng' && !note.trim()) { $('hm').textContent = tr('何が問題かを書いてください。次の AI がこれを読みます。', '무엇이 문제인지 써 주세요. 다음 AI가 이것을 읽습니다.'); $('hn').focus(); return; }
  document.querySelectorAll('[data-ck]').forEach((x) => { x.disabled = true; });
  try { const ne = await L.setCheck(id, st, note); $('hn').value = ''; const i = S.all.findIndex((x) => x.id === id); if (i >= 0) S.all[i] = ne; draw(); }
  catch (err) { document.querySelectorAll('[data-ck]').forEach((x) => { x.disabled = false; }); $('hm').textContent = tr('保存できませんでした：', '저장하지 못했습니다: ') + err.message; }
});
function opts() {
  const ms = []; let [y, m] = C.kstDay().split('-').map(Number); while (`${y}-${String(m).padStart(2, '0')}` >= '2026-10') { ms.push(`${y}-${String(m).padStart(2, '0')}`); if (--m === 0) { m = 12; y--; } }
  if (!ms.includes(Q.m)) ms.push(Q.m);
  $('fm').innerHTML = ms.map((x) => `<option value="${x}">${(x.slice(0, 4) === C.kstDay().slice(0, 4) ? '' : tr(`${x.slice(0, 4)}年`, `${x.slice(0, 4)}년 `)) + tr(`${+x.slice(5)}月`, `${+x.slice(5)}월`)}</option>`).join(''); $('fm').value = Q.m;
  $('fp').innerHTML = `<option value="">${tr('全プロジェクト', '전체 프로젝트')}</option>` + Object.entries(C.PROJ).map(([k, v]) => `<option value="${k}">${v}</option>`).join(''); $('fp').value = Q.p;
  $('fk').innerHTML = `<option value="">${tr('全部の作業', '모든 작업')}</option>` + Object.entries(C.KINDS).map(([k, v]) => `<option value="${k}">${T(v)}</option>`).join(''); $('fk').value = Q.k;
  $('fq').placeholder = tr('ことばで探す', '검색');
}
opts();
$('fm').addEventListener('change', (e) => { Q.m = e.target.value; days = 7; load(); });
$('fp').addEventListener('change', (e) => { Q.p = e.target.value; draw(); });
$('fk').addEventListener('change', (e) => { Q.k = e.target.value; draw(); });
$('fq').addEventListener('input', (e) => { Q.q = e.target.value.trim(); days = Q.q ? 99 : 7; draw(); });
addEventListener('hashchange', () => { const w = want(); if (!w) return; if (w.slice(0, 7) !== Q.m && /^\d{4}-\d{2}/.test(w)) { Q.m = w.slice(0, 7); opts(); load(); } else { open = w; days = 99; draw(); } });
document.addEventListener('ailog-changed', () => { if (!document.querySelector('[data-ck]:disabled')) load(); });
new MutationObserver(() => { opts(); draw(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
