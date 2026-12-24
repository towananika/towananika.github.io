// フォローリスト（2026-12-17 remitech「フォロータブを追加。プロジェクトとSNSを選んで、フォローリストとステータス？などをみれるようにしたい」）
// プロジェクトと SNS を選ぶと、フォロー管理に登録したフォロー中の相手を1人1行で出す。状態・印・次の点検・解除候補か。
// 記録はフォロー点検と同じ fcheck-0000-00（follow-check.js）。ここは見るだけ（印・解除はフォロー点検で）。
import { tr } from '/remitech/owner/owner-nav.js?v=15';
import { PROJ, kstDay, esc, md, chName, profUrl } from './like-log.js?v=27';
import { WORK, isWork, isOwn, reactedOf, lastReactOf, relOf, lowOf, botOf, botWait, botCut, topOf, nextOf, exOf, lowWait, scoreHold, scoreTip, SCORE_OK } from './follow-check.js?v=29';

// 2026-12-17 本人「フォローリストが長すぎるので、ページ型に」：1ページ PER 人、前へ・番号・次へ
let P = 'hiyoko', CH = 'X', ST = 'all', Q = '', PG = 0;
const PER = 50;
const STS = ['all', 'order', 'keep', 'gone'];

const ST_L = () => ({
  all: tr('フォロー中', '팔로우 중'), watch: tr('見守り中', '지켜보는 중'), due: tr('点検の日', '점검일'), order: tr('解除候補', '언팔로우 후보'),
  cand: tr('非アクティブ', '비활성'), keep: tr('残す', '남김'), gone: tr('解除済み', '언팔로우함'),
});
const FROM = () => ({ fb: tr('フォローバック', '맞팔로우'), follow: tr('先にフォロー→返した', '먼저 팔로우→맞팔'), react: tr('先にフォロー→反応あり', '먼저 팔로우→반응 있음'), old: tr('以前から', '이전부터') });

// 1人の状態（フォロー点検の決まりと同じ）
function info(p, e, today) {
  const own = isOwn(e.acct);
  const st = e.state === 'gone' ? 'gone' : own ? 'watch' : e.state === 'cand' || topOf(e, today) === 'now' ? 'cand' : (nextOf(e, today) || '9') <= today ? 'due' : 'watch';
  const reacted = reactedOf(e, today);
  const order = isWork(p) && st !== 'gone' && !e.keep && !own && ((!botWait(e, today) && !scoreHold(e)) || topOf(e, today)) && (st === 'cand' || (!reacted && (topOf(e, today) || botCut(e, today) || lowOf(e, today) || relOf(e) === 'unrel')));
  const keep = st !== 'gone' && (e.keep || own || reacted);
  return { st, order, keep, reacted, own, nofy: !!e.fy && !e.fy.ok, low: lowWait(e), top: topOf(e, today) };
}

// 判断の短い札（2〜4字、フォロー記録と同じ形）。長い名前は title に
function chips(e, x) {
  const b = [];
  if (x.own) b.push(['keep', tr('運営', '운영'), tr('運営アカウント（解除しない）', '운영 계정(언팔로우 안 함)')]);
  else if (e.keep) b.push(['keep', tr('残す', '남김'), tr('解除しない印', '언팔로우 안 함 표시')]);
  if (x.top) b.push(['cand', tr('最優先', '최우선'), tr(`最優先解除（長くフォローしているのに返さない）${md(e.top)} に解除`, `최우선 언팔로우(오래 팔로우했는데 맞팔 안 함) ${md(e.top)}에 언팔로우`)]);
  if (x.reacted) b.push(['watch', tr('反応', '반응'), tr('60日以内にこちらへ反応あり', '60일 이내 우리에게 반응 있음') + (lastReactOf(e) ? ' ' + md(lastReactOf(e)) : '')]);
  const r = relOf(e);
  if (exOf(e)) b.push(['btc', tr('交換', '교환'), tr('交換目的（#followback・F4F など）→ 雰囲気が合わない側', '교환 목적(#followback·F4F 등) → 분위기 안 맞음 쪽')]);
  else if (r === 'rel') b.push(['watch', tr('近い', '비슷'), tr('雰囲気が近い', '분위기 비슷')]);
  else if (e.rel === false) b.push(['btc', tr('合わない', '안 맞음'), tr('雰囲気が合わない', '분위기 안 맞음')]);
  if (e.tag === 'btc') b.push(['btc', 'BTC', tr('BTC・暗号資産関連', 'BTC·암호화폐 관련')]);
  if (botOf(e)) b.push(['btc', tr('BOTかも', 'BOT?'), tr('BOTかもしれない（フォローから7日後に相手のフォローがなければ優先して解除）', 'BOT일 수도(팔로우 7일 후 상대의 팔로우가 없으면 우선 언팔로우)')]);
  if (lowOf(e)) b.push(['btc', tr('活動少', '활동 적음'), tr('最近30日に投稿がない', '최근 30일 게시물 없음')]);
  if (e.sc) b.push([e.sc.pt >= SCORE_OK ? 'watch' : 'cand', tr(`${e.sc.pt}点`, `${e.sc.pt}점`), tr('スコア：', '점수: ') + scoreTip(e)]);
  if (e.mutual === true) b.push(['', tr('相互', '맞팔'), tr('相手もフォローしている', '상대도 팔로우 중')]);
  else if (e.mutual === false) b.push(['', tr('返さない', '맞팔 아님'), tr('相手はフォローしていない', '상대는 팔로우하지 않음')]);
  return b;
}
const chipHtml = (b) => b.map(([c, t, l]) => `<span class="fcs${c ? ' fcs-' + c : ''}" title="${esc(l)}">${esc(t)}</span>`).join('');

const stLabel = (x) => {
  const L = ST_L();
  if (x.st === 'gone') return ['gone', L.gone];
  if (x.st === 'cand') return ['cand', x.nofy || x.top ? tr('先に解除', '먼저 언팔') : L.cand];
  if (x.order) return ['unf', L.order];
  if (x.st === 'due') return ['due', L.due];
  if (x.low) return ['cand', tr('候補', '후보')];
  return ['watch', L.watch];
};

function pager(pg, n, total) {
  if (n <= 1) return '';
  const nums = [];
  for (let i = 0; i < n; i++) if (i === 0 || i === n - 1 || Math.abs(i - pg) <= 2) nums.push(i); else if (nums[nums.length - 1] !== -1) nums.push(-1);
  const btn = (i, lb, al) => `<button type="button" class="logbtn sm" data-flpg="${i}"${i === pg && !al ? ' aria-current="page"' : ''}${al ? ` aria-label="${esc(al)}"` : ''}${i < 0 || i >= n ? ' disabled' : ''}>${lb}</button>`;
  const from = pg * PER + 1, to = Math.min(total, pg * PER + PER);
  return `<nav class="flpg" aria-label="${tr('ページ', '페이지')}">` + btn(pg - 1, tr('‹ 前へ', '‹ 이전'), tr('前のページ', '이전 페이지')) +
    nums.map((i) => (i < 0 ? '<span class="gap">…</span>' : btn(i, String(i + 1)))).join('') +
    btn(pg + 1, tr('次へ ›', '다음 ›'), tr('次のページ', '다음 페이지')) + `<span class="cnt">${from}–${to} / ${total}${tr('人', '명')}</span></nav>`;
}

export function renderList(el, regs) {
  const today = kstDay();
  const ps = Object.keys(PROJ).filter((p) => regs?.[p] && (Object.keys(regs[p].people?.X || {}).length || Object.keys(regs[p].people?.IG || {}).length));
  if (!ps.includes(P)) P = ps[0] || 'hiyoko';
  if (!STS.includes(ST)) ST = 'all';
  const box = regs?.[P]?.people?.[CH] || {};
  const all = Object.values(box).map((e) => ({ e, x: info(P, e, today) }));
  const cnt = { all: 0, watch: 0, due: 0, order: 0, cand: 0, keep: 0, gone: 0 };
  for (const r of all) {
    if (r.x.st !== 'gone') cnt.all++;
    cnt[r.x.st === 'gone' ? 'gone' : r.x.st === 'cand' ? 'cand' : r.x.st === 'due' ? 'due' : 'watch']++;
    if (r.x.order) cnt.order++;
    if (r.x.keep) cnt.keep++;
  }
  const q = Q.trim().toLowerCase().replace(/^@/, '');
  let pick = all.filter((r) => (ST === 'all' ? r.x.st !== 'gone' : ST === 'order' ? r.x.order : ST === 'keep' ? r.x.keep : r.x.st === ST));
  if (q) pick = pick.filter((r) => [r.e.acct, r.e.note, r.e.ana?.why, r.e.goneWhy].some((t) => String(t || '').toLowerCase().includes(q)));
  pick.sort((a, b) => (a.x.order === b.x.order ? 0 : a.x.order ? -1 : 1) || (!a.x.top === !b.x.top ? 0 : a.x.top ? -1 : 1) || String(a.e.acct).toLowerCase().localeCompare(String(b.e.acct).toLowerCase()));

  // 2026-12-17 本人「フォローリストをシンプルにして」：上はアカウント（プロジェクト×SNS）と状態だけ、1行は相手と状態だけ。細かいことは行を押して開く
  const accts = [];
  for (const p of ps) for (const c of ['X', 'IG']) if (Object.keys(regs?.[p]?.people?.[c] || {}).length) accts.push([p, c]);
  const af = `<div class="anaf" role="group" aria-label="${tr('アカウント', '계정')}">${accts.map(([p, c]) => `<button type="button" data-flp="${esc(p)}" data-flc="${c}" aria-pressed="${P === p && CH === c}">${esc(chName(p, c))}</button>`).join('')}</div>`;
  const L = ST_L();
  const sf = `<div class="anaf" role="group" aria-label="${tr('状態', '상태')}">${['all', 'order', 'keep', 'gone'].map((k) => `<button type="button" data-fls="${k}" aria-pressed="${ST === k}">${esc(L[k])} ${cnt[k] || 0}</button>`).join('')}</div>`;
  const search = `<input type="search" class="flq" placeholder="${tr('アカウントで探す', '계정으로 찾기')}" value="${esc(Q)}" aria-label="${tr('アカウントで探す', '계정으로 찾기')}">`;
  const F = FROM();
  // 2026-12-17 本人「フィロー記録のように一行でみやすく」：フォロー記録と同じ形。1人1行（相手→判断→状態→次の点検）、行を押すと詳細
  const head = `<div class="clh"><span>${tr('相手', '상대')}</span><span>${tr('判断', '판단')}</span><span>${tr('状態', '상태')}</span><span>${tr('次の点検', '다음 점검')}</span></div>`;
  const pages = Math.max(1, Math.ceil(pick.length / PER));
  if (PG >= pages) PG = pages - 1;
  const items = pick.slice(PG * PER, PG * PER + PER).map(({ e, x }) => {
    const [sc, sl] = stLabel(x), cb = chips(e, x);
    const memo = String((x.st === 'gone' ? e.goneWhy : e.ana?.why || e.note) || '').replace(/^(解除候補|要確認)：/, '');
    const when = x.st === 'gone' ? (e.goneAt ? md(e.goneAt) : '—') : nextOf(e, today) ? md(nextOf(e, today)) : '—';
    const dl = [];
    const row = (k, v) => v && dl.push(`<div><dt>${k}</dt><dd>${v}</dd></div>`);
    row(tr('判断', '판단'), cb.map((c) => esc(c[2])).join('・'));
    if (x.st === 'gone') row(tr('解除', '언팔로우'), `${md(e.goneAt || today)}${e.goneWhy ? '：' + esc(e.goneWhy) : ''}`);
    else row(tr('次の点検', '다음 점검'), nextOf(e, today) ? md(nextOf(e, today)) : '');
    if (e.ana) row(tr('分析', '분석'), `${md(e.ana.date)}：${esc(e.ana.why)}`);
    row(tr('メモ', '메모'), esc(e.note || ''));
    row(tr('入った', '들어옴'), `${esc(F[e.from] || '')}${e.since ? ' ' + md(e.since) : ''}`);
    row(tr('開く', '열기'), `<a href="${esc(profUrl(CH, e.acct))}" target="_blank" rel="noopener">${tr('プロフィール', '프로필')} ↗</a>`);
    return `<li class="cr" title="${tr('押すと詳細', '누르면 상세')}"><span class="ac">${esc(e.acct)}</span>` +
      `<span class="cj">${chipHtml(cb.slice(0, 3)) || (memo ? '' : '<span class="no">—</span>')}${memo ? `<span class="cw">${esc(memo)}</span>` : ''}</span>` +
      `<span class="cs"><span class="fcs fcs-${sc}">${esc(sl)}</span></span><span class="ct">${when}</span>` +
      `<dl class="cdet" hidden>${dl.join('')}</dl></li>`;
  }).join('');
  const off = isWork(P) ? '' : `<p class="foot">${tr('作業対象外（登録だけ残す）', '작업 대상 아님(등록만 남김)')}</p>`;
  const lst = pick.length
    ? `<div class="card cl fll2">${head}<ul class="crs">${items}</ul>` + pager(PG, pages, pick.length) + `</div>`
    : `<div class="card"><p class="none">${tr('いません。', '없습니다.')}</p></div>`;
  el.innerHTML = af + sf + off + search + lst;
}

export function bindList(el, redraw) {
  if (el.dataset.flBound) return;
  el.dataset.flBound = '1';
  el.addEventListener('click', (ev) => {
    const li = ev.target.closest('li.cr');
    if (li && !ev.target.closest('a,button,input,.cdet')) { const d = li.querySelector(':scope > .cdet'); if (d) { d.hidden = !d.hidden; li.classList.toggle('open', !d.hidden); } return; }
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.flp) { P = b.dataset.flp; CH = b.dataset.flc || CH; PG = 0; return redraw(); }
    if (b.dataset.fls) { ST = b.dataset.fls; PG = 0; return redraw(); }
    if (b.dataset.flpg != null) { PG = +b.dataset.flpg; redraw(); el.querySelector('.fll2')?.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
  });
  let t = null;
  el.addEventListener('input', (ev) => {
    if (!ev.target.matches('.flq')) return;
    clearTimeout(t);
    t = setTimeout(() => { Q = ev.target.value; PG = 0; redraw(); const i = el.querySelector('.flq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 250);
  });
}
export { WORK };
