// フォローリスト（2026-12-17 remitech「フォロータブを追加。プロジェクトとSNSを選んで、フォローリストとステータス？などをみれるようにしたい」）
// プロジェクトと SNS を選ぶと、フォロー管理に登録したフォロー中の相手を1人1行で出す。状態・印・次の点検・解除候補か。
// 記録はフォロー点検と同じ fcheck-0000-00（follow-check.js）。ここは見るだけ（印・解除はフォロー点検で）。
import { tr } from '/remitech/owner/owner-nav.js?v=15';
import { PROJ, kstDay, esc, md, chName, profUrl } from './like-log.js?v=19';
import { WORK, isWork, isOwn, reactedOf, lastReactOf, relOf, lowOf, botOf } from './follow-check.js?v=21';

let P = 'hiyoko', CH = 'X', ST = 'all', Q = '', SHOW = 100;

const ST_L = () => ({
  all: tr('すべて', '전체'), watch: tr('見守り中', '지켜보는 중'), due: tr('点検の日', '점검일'), order: tr('解除候補', '언팔로우 후보'),
  cand: tr('非アクティブ', '비활성'), keep: tr('残す（反応あり・運営など）', '남김(반응 있음·운영 등)'), gone: tr('解除済み', '언팔로우함'),
});
const FROM = () => ({ fb: tr('フォローバック', '맞팔로우'), follow: tr('先にフォロー→返した', '먼저 팔로우→맞팔'), react: tr('先にフォロー→反応あり', '먼저 팔로우→반응 있음'), old: tr('以前から', '이전부터') });

// 1人の状態（フォロー点検の決まりと同じ）
function info(p, e, today) {
  const own = isOwn(e.acct);
  const st = e.state === 'gone' ? 'gone' : own ? 'watch' : e.state === 'cand' ? 'cand' : e.next && e.next <= today ? 'due' : 'watch';
  const reacted = reactedOf(e, today);
  const order = isWork(p) && st !== 'gone' && !e.keep && !own && (st === 'cand' || (!reacted && (botOf(e) || lowOf(e, today) || relOf(e) === 'unrel')));
  const keep = st !== 'gone' && (e.keep || own || reacted);
  return { st, order, keep, reacted, own };
}

function badges(e, x) {
  const b = [];
  if (x.own) b.push(['keep', tr('運営アカウント', '운영 계정')]);
  else if (e.keep) b.push(['keep', tr('解除しない', '언팔로우 안 함')]);
  if (x.reacted) b.push(['watch', tr('反応あり', '반응 있음') + (lastReactOf(e) ? ' ' + md(lastReactOf(e)) : '')]);
  const r = relOf(e);
  if (r === 'rel') b.push(['watch', tr('雰囲気が近い', '분위기 비슷')]);
  else if (e.rel === false) b.push(['btc', tr('雰囲気が合わない', '분위기 안 맞음')]);
  if (e.tag === 'btc') b.push(['btc', tr('BTC関連', 'BTC 관련')]);
  if (botOf(e)) b.push(['btc', 'BOT']);
  if (lowOf(e)) b.push(['btc', tr('活動少', '활동 적음')]);
  if (e.mutual === true) b.push(['', tr('相互', '맞팔')]);
  else if (e.mutual === false) b.push(['', tr('フォローされていない', '맞팔 아님')]);
  return b.map(([c, t]) => `<span class="fcs${c ? ' fcs-' + c : ''}">${esc(t)}</span>`).join('');
}

const stLabel = (x) => {
  const L = ST_L();
  if (x.st === 'gone') return ['gone', L.gone];
  if (x.st === 'cand') return ['cand', L.cand];
  if (x.order) return ['unf', L.order];
  if (x.st === 'due') return ['due', L.due];
  return ['watch', L.watch];
};

export function renderList(el, regs) {
  const today = kstDay();
  const ps = Object.keys(PROJ).filter((p) => regs?.[p] && (Object.keys(regs[p].people?.X || {}).length || Object.keys(regs[p].people?.IG || {}).length));
  if (!ps.includes(P)) P = ps[0] || 'hiyoko';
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
  pick.sort((a, b) => (a.x.order === b.x.order ? 0 : a.x.order ? -1 : 1) || String(a.e.acct).toLowerCase().localeCompare(String(b.e.acct).toLowerCase()));
  const mut = all.filter((r) => r.x.st !== 'gone' && r.e.mutual === true).length, one = all.filter((r) => r.x.st !== 'gone' && r.e.mutual === false).length;

  const pf = `<div class="anaf" role="group" aria-label="${tr('プロジェクト', '프로젝트')}">${ps.map((p) => `<button type="button" data-flp="${esc(p)}" aria-pressed="${P === p}">${esc(PROJ[p])}</button>`).join('')}</div>`;
  const cf = `<div class="anaf" role="group" aria-label="SNS">${['X', 'IG'].map((c) => `<button type="button" data-flc="${c}" aria-pressed="${CH === c}">${c === 'IG' ? 'Instagram' : 'X'} ${Object.keys(regs?.[P]?.people?.[c] || {}).length || ''}</button>`).join('')}</div>`;
  const L = ST_L();
  const sf = `<div class="anaf" role="group" aria-label="${tr('状態', '상태')}">${['all', 'order', 'due', 'watch', 'keep', 'cand', 'gone'].map((k) => `<button type="button" data-fls="${k}" aria-pressed="${ST === k}">${esc(L[k])}${cnt[k] ? ' ' + cnt[k] : ''}</button>`).join('')}</div>`;
  const off = isWork(P) ? '' : `<p class="foot">${tr(`${esc(PROJ[P])} は登録だけ残していて、点検・解除の作業はしない（作業対象外）。`, `${esc(PROJ[P])}는 등록만 남기고 점검·언팔로우 작업은 하지 않음(작업 대상 아님).`)}</p>`;
  const sum = `<p class="foot fllead">${tr(`<b>${esc(chName(P, CH))}</b>：フォロー中 <b>${cnt.all}</b>人（相互 ${mut}・フォローされていない ${one}・解除候補 ${isWork(P) ? cnt.order : '—'}）`, `<b>${esc(chName(P, CH))}</b>: 팔로우 중 <b>${cnt.all}</b>명(맞팔 ${mut}·맞팔 아님 ${one}·언팔로우 후보 ${isWork(P) ? cnt.order : '—'})`)}</p>`;
  const search = `<div class="logbar"><input type="search" class="flq" placeholder="${tr('アカウントで探す', '계정으로 찾기')}" value="${esc(Q)}" aria-label="${tr('アカウントで探す', '계정으로 찾기')}"></div>`;

  const F = FROM();
  const rows = pick.slice(0, SHOW).map(({ e, x }) => {
    const [sc, sl] = stLabel(x);
    const nxt = x.st === 'gone' ? tr(`解除 ${md(e.goneAt || today)}`, `언팔로우 ${md(e.goneAt || today)}`) : e.next ? md(e.next) : '—';
    const why = (x.st === 'gone' && e.goneWhy ? `<div class="flwhy">${tr('解除の理由', '언팔로우 이유')}：${esc(e.goneWhy)}</div>` : '') +
      (e.ana ? `<div class="flwhy">${tr(`分析 ${md(e.ana.date)}`, `분석 ${md(e.ana.date)}`)}：${esc(e.ana.why)}</div>` : '') + (e.note ? `<div class="flwhy">${esc(e.note)}</div>` : '');
    return `<tr><th scope="row"><a class="ac" href="${esc(profUrl(CH, e.acct))}" target="_blank" rel="noopener">${esc(e.acct)}</a><div class="flb">${badges(e, x)}</div>${why}</th>` +
      `<td><span class="fcs fcs-${sc}">${esc(sl)}</span></td><td class="fln" data-l="${x.st === 'gone' ? '' : esc(tr('次の点検', '다음 점검'))}">${esc(nxt)}</td><td class="flf">${esc(F[e.from] || '')}<br><small>${e.since ? md(e.since) : ''}</small></td></tr>`;
  }).join('');
  const tbl = pick.length
    ? `<div class="card fltab"><table><thead><tr><th scope="col">${tr('相手', '상대')}</th><th scope="col">${tr('状態', '상태')}</th><th scope="col">${tr('次の点検', '다음 점검')}</th><th scope="col">${tr('入った', '들어옴')}</th></tr></thead><tbody>${rows}</tbody></table>` +
      (pick.length > SHOW ? `<p class="foot"><button type="button" class="logbtn sm" data-flmore>${tr(`もっと見る（あと${pick.length - SHOW}人）`, `더 보기(${pick.length - SHOW}명 더)`)}</button></p>` : '') + `</div>`
    : `<div class="card"><p class="none">${tr('この条件の人はいません。', '이 조건의 사람은 없습니다.')}</p></div>`;
  el.innerHTML = pf + cf + off + sum + sf + search + tbl;
}

export function bindList(el, redraw) {
  if (el.dataset.flBound) return;
  el.dataset.flBound = '1';
  el.addEventListener('click', (ev) => {
    const b = ev.target.closest('button'); if (!b) return;
    if (b.dataset.flp) { P = b.dataset.flp; SHOW = 100; return redraw(); }
    if (b.dataset.flc) { CH = b.dataset.flc; SHOW = 100; return redraw(); }
    if (b.dataset.fls) { ST = b.dataset.fls; SHOW = 100; return redraw(); }
    if (b.hasAttribute('data-flmore')) { SHOW += 200; return redraw(); }
  });
  let t = null;
  el.addEventListener('input', (ev) => {
    if (!ev.target.matches('.flq')) return;
    clearTimeout(t);
    t = setTimeout(() => { Q = ev.target.value; SHOW = 100; redraw(); const i = el.querySelector('.flq'); if (i) { i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 250);
  });
}
export { WORK };
