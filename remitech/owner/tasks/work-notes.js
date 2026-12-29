// いいね・フォロー・解除の「AIの作業メモ」（2026-12-29 remitech「重なる部分はいいねやフォローのところで追加し、ほかのオリジナル記録は、作業のAI記録として残そう」）
// 相手と理由の正本はこのページの記録（likes-*・fcheck）。ここには、それにない分だけ出す：結果と確かめ方・見送った理由・操作で起きたこと・決めてほしいこと。
// 中身は aiLog.add の kind like・follow・unfollow（ai/ailog.js）。読むだけ。全部の欄と「確認した・問題あり」は、くわしく（AI記録のページの1件）で見る
import { tr } from '/remitech/owner/owner-nav.js?v=17';
import * as C from '/remitech/owner/ai/ai-core.js?v=2';
import * as L from '/remitech/owner/ai/ailog.js?v=4';

const FIRST = '2026-12';   // AI記録を始めた月
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const text = (t) => esc(t).replace(/\n/g, '<br>');
const prev = (m) => { const [y, x] = m.split('-').map(Number); return x === 1 ? `${y - 1}-12` : `${y}-${String(x - 1).padStart(2, '0')}`; };
// 月ごとの読みこみは、タブを行き来しても使い回す（書いたら読み直す）
const docs = new Map();
const load = (m) => { if (!docs.has(m)) { const p = Promise.all(Object.keys(C.PROJ).map((k) => L.month(k, m))).then((a) => a.flat().flatMap((d) => d.acts).filter(C.isTask)); docs.set(m, p); p.catch(() => docs.delete(m)); } return docs.get(m); };
let last = null, months = 2, opened = false;

// 相手の名前が入った「選んだ」は、下の相手の一覧と重なるので出さない
const own = (e) => (e.picks || []).filter((x) => x.act === 'skip' || !/@[\w.]+/.test(x.t || ''));
const ul = (a) => `<ul>${a.map((x) => `<li>${x}</li>`).join('')}</ul>`;
function body(e) {
  const h = [], add = (ja, ko, v) => { if (v) h.push(`<dt>${tr(ja, ko)}</dt><dd>${v}</dd>`); };
  const ps = own(e), notes = [...(e.hl || []), e.hc].filter((x) => x?.note);
  add('結果', '결과', text(e.res?.t));
  add('確かめ方', '확인 방법', text(e.res?.check));
  add('判断', '판단', ps.length && ul(ps.map((x) => `${x.act === 'skip' ? tr('見送った：', '건너뜀: ') : ''}${text(x.t)}${x.why ? `<br><small>${tr('理由：', '이유: ')}${text(x.why)}</small>` : ''}`)));
  add('操作', '조작', e.ops?.length && ul(e.ops.map((x) => text(x.t) + (x.ok === false ? ` <span class="bad">${tr('失敗', '실패')}</span>` : ''))));
  add('人に決めてほしいこと', '사람이 정해 줬으면 하는 것', e.open?.length && ul(e.open.map(text)));
  add('人のことば', '사람의 메모', notes.length && ul(notes.map((x) => text(x.note))));
  return `<dl>${h.join('')}<dt></dt><dd><a href="${esc(L.urlOf(e.id))}">${tr('全部の欄・確認する →', '모든 항목·확인하기 →')}</a></dd></dl>`;
}
const mark = (e) => { const r = C.result(e);
  if (e.hc?.st === 'ng') return `<span class="bad">${tr('問題あり', '문제 있음')}</span>`;
  return { ng: `<span class="bad">${tr('失敗', '실패')}</span>`, part: `<span class="part">${tr('一部だけ', '일부만')}</span>`, lost: `<span class="part">${tr('結果の記録なし', '결과 기록 없음')}</span>`, run: `<span class="part">${tr('作業中', '작업 중')}</span>` }[r] || ''; };
const row = (e) => { const d = C.dayOf(e); return `<li><details><summary><span class="wd">${+d.slice(5, 7)}/${+d.slice(8)} ${C.hm(e.at)}</span><span class="wd">${esc(C.PROJ[e.p])} ${esc(e.ch || '')}</span><span class="wt">${esc(e.title)}</span>${mark(e)}</summary>${body(e)}</details></li>`; };

export async function draw(el, kind) {
  if (!el) return;
  last = [el, kind];
  const ms = []; let m = C.kstDay().slice(0, 7);
  while (ms.length < months && m >= FIRST) { ms.push(m); m = prev(m); }
  let all;
  try { all = (await Promise.all(ms.map(load))).flat(); }
  // 見る権限がない人（タスクだけの人）には出さない
  catch (err) { if (last[0] === el) el.innerHTML = err.login ? '' : `<p class="when">${tr('AI の作業メモを読めませんでした。', 'AI 작업 메모를 읽지 못했습니다.')}</p>`; return; }
  const list = all.filter((e) => e.kind === kind).sort((a, b) => (a.at < b.at ? 1 : -1)), more = m >= FIRST;
  if (!list.length && !more) { el.innerHTML = ''; return; }
  el.innerHTML = `<details class="card"${opened ? ' open' : ''}><summary><b>${tr(`AI の作業メモ（${list.length}件）`, `AI 작업 메모 (${list.length}건)`)}</b> ${tr('確かめ方・見送った理由など', '확인 방법·건너뛴 이유 등')}</summary><ul class="wl">${list.map(row).join('')}</ul>${more ? `<p class="wmore"><button type="button" class="logbtn" data-wmore>${tr('前の月も見る', '이전 달도 보기')}</button></p>` : ''}</details>`;
}
document.addEventListener('toggle', (e) => { if (e.target.matches?.('.wn>details')) opened = e.target.open; }, true);
document.addEventListener('click', (e) => { if (e.target.closest('[data-wmore]') && last) { months++; draw(...last); } });
document.addEventListener('ailog-changed', () => { docs.clear(); if (last && !last[0].closest('[hidden]')) draw(...last); });
document.addEventListener('tri-user', () => { if (last && !last[0].closest('[hidden]')) draw(...last); });
