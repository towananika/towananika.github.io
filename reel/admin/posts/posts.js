// REEL 投稿管理（ボード）。SNS（X / Instagram / Telegram）ごとに、月の投稿をカードで並べる。
// カードを押すと、その日の投稿を開く：コピー・予約済みの記録・画像・作成／修正／削除（フィードは足す・消すが自由）。
// 投稿の文はリミテクハブの REEL 編集（Worker の /editor。メンバーだけ読み書きできる）にある。この公開リポジトリには文を置かない。
// 文の整形・画像プロンプトはハブと同じ関数（/remitech/reel-workflow.mjs）を使う。
// 予約済み・投稿済の印はこの端末に保存し、X と IG フィードの予約はハブ（/book）にも記録する。
import * as R from '/remitech/reel-workflow.mjs';
import { igPrompt, storyPrompt, LOGO, ONE_SHOT } from './ig-prompt.js?v=5';

const API = (() => { try { return (localStorage.getItem('remitech-chore-api') || 'https://remitech-chores.jaykim-can.workers.dev/chores').replace(/\/chores.*$/, '/editor'); } catch { return 'https://remitech-chores.jaykim-can.workers.dev/editor'; } })();
const STORE = 'reel-admin-plan';
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const WD = ['日', '月', '火', '水', '木', '金', '土'];
const NAME = { X: 'X', IG: 'Instagram', TG: 'Telegram' };
const HANDLE = { X: '@REEL_Experience', IG: '@reelofficialch', TG: 'Reel_Official' };
const STATUS = { plan: '未作成', ready: '準備OK', booked: '予約済み', done: '投稿済' };
const MAX_PARTS = 10;

let weeks = [], visuals = {}, cores = {}, sns = 'X', plan = {}, open = '', edit = null, gallery = false, busy = false;
try { plan = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch { plan = {}; }
const savePlan = () => { try { localStorage.setItem(STORE, JSON.stringify(plan)); } catch {} };

function hubToken() {
  try { const a = JSON.parse(localStorage.getItem('remitech-auth') || 'null'); return a && a.token && a.exp > Date.now() ? a : null; } catch { return null; }
}
const auth = () => ({ Authorization: 'Bearer ' + hubToken()?.token });
function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 1800); }
async function copy(text, msg) {
  try { await navigator.clipboard.writeText(text); toast(msg || 'コピーしました'); } catch { toast('コピーできませんでした'); }
}
const sortWeeks = (ws) => ws.slice().sort((x, y) => x.start.localeCompare(y.start));
async function reload() {
  const r = await fetch(API, { cache: 'no-store', headers: auth() });
  if (r.ok) weeks = sortWeeks((await r.json()).weeks || []);
  return r;
}

// ---------- データ ----------
const src = (s) => (s === 'TG' ? 'X' : s);  // Telegram は X の文を使う
const key = (date) => sns + '|' + date;
const weekOf = (date) => weeks.find((w) => w.start === R.monday(date));
const dayOf = (date) => weekOf(date)?.days?.find((d) => d.date === date);
const postFor = (date) => dayOf(date)?.posts?.[src(sns)];
const isC = (p) => /comment/i.test(p.label || '');
function partsOf(post, date) {
  if (!post) return [];
  const pf = src(sns);
  if (post.parts?.length) return post.parts.map((p, i) => ({ label: p.label, en: R.formatEnglishPost(R.englishPart(post, i), date, pf), ja: p.ja }));
  return [{ label: 'Feed 1', en: R.formatEnglishPost(R.english(post), date, pf), ja: post.ja }];
}
const feedText = (post, date) => partsOf(post, date).filter((p) => !isC(p)).map((p) => p.en).join('\n\n');
function statusOf(date) {
  const p = plan[key(date)], post = postFor(date);
  if (p?.st === 'done') return 'done';
  if (sns === 'IG') return p?.feed && p?.story ? 'booked' : post ? 'ready' : 'plan';
  if (p?.st === 'booked' || p?.feed) return 'booked';
  return post ? 'ready' : 'plan';
}
const partDone = (date, part) => { const p = plan[key(date)]; return !!(p?.[part] || ['booked', 'done'].includes(p?.st)); };
function monthDays(month) {
  const [y, m] = month.split('-').map(Number), n = new Date(Date.UTC(y, m, 0)).getUTCDate();
  return Array.from({ length: n }, (_, i) => `${month}-${String(i + 1).padStart(2, '0')}`);
}
function fillMonths() {
  const today = R.today(), ms = new Set(weeks.flatMap((w) => (w.days || []).map((d) => d.date.slice(0, 7))));
  ms.add(today.slice(0, 7));
  const last = [...ms].sort().pop(); const [y, m] = last.split('-').map(Number);
  ms.add(m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, '0')}`);  // 次の月も作れるように
  const list = [...ms].sort(), cur = $('month').value;
  $('month').innerHTML = list.map((x) => `<option value="${x}">${x.replace('-', '年')}月</option>`).join('');
  $('month').value = list.includes(cur) ? cur : list.includes(today.slice(0, 7)) ? today.slice(0, 7) : list[list.length - 1];
}

// ---------- ハブの予約（共有・公開の /book。本文なし） ----------
const BOOK = API.replace(/\/editor$/, '/book');
async function hubBook(date, platform, scheduled, retry = true) {
  const w = weekOf(date); if (!hubToken() || !w) return false;
  try {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify({ op: 'book', start: w.start, date, platform, scheduled, revision: w.revision }) });
    if (r.status === 409 && retry) { await reload(); return hubBook(date, platform, scheduled, false); }
    if (!r.ok) return false;
    const j = await r.json(); if (j.week) putWeek(j.week);
    return true;
  } catch { return false; }
}
async function syncHub() {
  let slots = {}; try { const r = await fetch(BOOK, { cache: 'no-store' }); if (!r.ok) return; slots = (await r.json()).slots || {}; } catch { return; }
  for (const w of weeks) for (const d of w.days || []) for (const pf of ['IG', 'X']) {
    if (!d.posts?.[pf]) continue;
    const on = !!slots[`reel|${d.date}|${pf}|17:00`]?.scheduled, k = pf + '|' + d.date, p = plan[k] || {};
    if (on && !p.feed) plan[k] = { ...p, feed: true, hub: true };
    else if (!on && p.feed && p.hub && p.st !== 'done') plan[k] = { ...p, feed: false, st: p.st === 'booked' ? '' : p.st, hub: false };
  }
  savePlan(); render();
}

// ---------- 画像（ハブの /reel-img。メンバーだけ読める） ----------
const IMG = API.replace(/\/editor$/, '/reel-img');
let imgs = {}, imgOK = false; const imgURL = {};
const ik = (pf, date) => pf + '|' + date;
async function loadImgs() {
  try { const r = await fetch(IMG, { cache: 'no-store', headers: auth() }); if (!r.ok) return; imgs = (await r.json()).items || {}; imgOK = true; render(); } catch {}
}
async function showImg(el) {
  const k = el.dataset.img, it = imgs[k]; if (!it) return;
  const c = imgURL[k]; if (c && c.at === it.at) { el.src = c.url; return; }
  const [pf, date] = k.split('|');
  try {
    const r = await fetch(`${IMG}?pf=${pf}&date=${date}`, { headers: auth() }); if (!r.ok) return;
    const url = URL.createObjectURL(await r.blob()); if (c) URL.revokeObjectURL(c.url);
    imgURL[k] = { at: it.at, url }; document.querySelectorAll(`img[data-img="${k}"]`).forEach((x) => { x.src = url; });
  } catch {}
}
const fillImgs = () => document.querySelectorAll('img[data-img]').forEach(showImg);
async function shrink(file) {  // 長い辺 1600px の JPEG に
  const bmp = await createImageBitmap(file), s = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * s); cv.height = Math.round(bmp.height * s);
  cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
  for (const q of [0.88, 0.8, 0.7, 0.6]) { const b = await new Promise((ok) => cv.toBlob(ok, 'image/jpeg', q)); if (b.size < 1_400_000) return b; }
  throw new Error('大きすぎます');
}
async function putImg(pf, date, file, quiet) {
  if (!hubToken()) { toast('ハブにログインしてください'); return false; }
  if (!quiet) toast('画像を入れています…');
  try {
    const b = await shrink(file), buf = new Uint8Array(await b.arrayBuffer());
    let bin = ''; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
    const r = await fetch(IMG, { method: 'POST', headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify({ pf, date, type: 'image/jpeg', data: btoa(bin) }) });
    if (!r.ok) throw new Error(r.status);
    const j = await r.json(); imgs[ik(pf, date)] = { at: j.item.at, size: j.item.size, type: 'image/jpeg' };
    if (!quiet) { toast('画像を入れました'); render(); } return true;
  } catch (e) { toast('画像を入れられませんでした（' + (e.message || 'エラー') + '）'); return false; }
}
async function delImg(pf, date) {
  try { const r = await fetch(IMG, { method: 'POST', headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify({ op: 'delete', pf, date }) }); if (!r.ok) throw 0; delete imgs[ik(pf, date)]; toast('画像を外しました'); render(); }
  catch { toast('画像を外せませんでした'); }
}
function promptFor(post, date) {
  const concept = visuals[date + '|' + src(sns)] || '';
  return sns === 'IG' ? igPrompt(feedText(post, date), concept, cores[date]) : ONE_SHOT + ' ' + R.imagePrompt(src(sns), post, concept) + ' ' + LOGO;
}

// ---------- 作成・修正・削除（ハブの /editor） ----------
const ERR = { 'already-booked': 'ハブで予約済みの日は直せません。先に「予約済み」を外してください。', 'duplicate-text': 'ほかの日と同じ文になっています。', conflict: 'ほかの人が同じ週を直したばかりです。読みなおしたので、もう一度保存してください。', draft: '空のフィードがあるか、文が長すぎます。', structure: 'フィードの並びが正しくありません（コメントは最後に1つまで）。', theme: '週のテーマを入れてください。', 'theme-overlap': '近い週に同じテーマがあります。別のテーマにしてください。' };
function putWeek(w) { weeks = sortWeeks([...weeks.filter((x) => x.start !== w.start), w]); }
async function send(body) {
  if (busy) return false; busy = true; render();
  try {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', ...auth() }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok && j.week) { putWeek(j.week); return true; }
    if (r.status === 409 && j.error === 'conflict') await reload();
    toast(ERR[j.error] || '保存できませんでした（' + (j.error || r.status) + '）'); return false;
  } catch { toast('ハブにつながりませんでした'); return false; }
  finally { busy = false; render(); }
}
function startEdit(date) {
  const post = postFor(date);
  const parts = post ? (post.parts?.length ? post.parts : [{ label: 'Feed 1', ja: post.ja, en: post.en }]).map((p, i) => ({ en: post.parts?.length ? R.englishPart(post, i) : R.english(post), ja: p.ja || '', comment: isC(p) }))
    : [{ en: '', ja: '', comment: false }];
  edit = { date, parts, theme: weekOf(date)?.theme || '' };
}
function readEdit() {
  document.querySelectorAll('[data-ed]').forEach((t) => { const [i, f] = t.dataset.ed.split('|'); if (f === 'theme') edit.theme = t.value; else edit.parts[+i][f] = t.value; });
}
async function saveEdit() {
  readEdit();
  const date = edit.date, w = weekOf(date), post = postFor(date);
  const parts = edit.parts.map((p) => ({ ja: p.ja.trim(), en: p.en.trim(), ...(p.comment ? { comment: true } : {}) }));
  if (parts.some((p) => !p.en || !p.ja)) { toast('英語と日本語の両方を入れてください（空のフィードは × で消せます）'); return; }
  const body = { op: post ? 'edit' : 'draft', start: R.monday(date), date, platform: src(sns), revision: w?.revision || 0, parts };
  if (!w) { if (!edit.theme.trim()) { toast(ERR.theme); return; } body.theme = edit.theme.trim(); body.arc = edit.theme.trim(); }
  if (await send(body)) { edit = null; toast(post ? '保存しました' : '作成しました'); render(); }
}
async function deletePost(date) {
  const w = weekOf(date); if (!w || !postFor(date)) return;
  if (!confirm(`${+date.slice(5, 7)}/${+date.slice(8)} の${NAME[src(sns)]}の投稿を消しますか？`)) return;
  if (await send({ op: 'delete', start: w.start, date, platform: src(sns), revision: w.revision })) { edit = null; toast('消しました'); render(); }
}

// ---------- 予約済みの記録 ----------
function setBook(date, part, on) {
  const k = key(date); plan[k] = { ...(plan[k] || {}) };
  if (part === 'all') { Object.assign(plan[k], { feed: false, story: false, st: '' }); }
  else { plan[k][part] = on; if (!on && plan[k].st === 'booked') plan[k].st = ''; }
  savePlan(); render();
  toast(on ? '予約済みにしました' : '予約済みを外しました');
  const pf = sns === 'TG' ? '' : sns;
  if (pf && (part === 'feed' || part === 'all')) hubBook(date, pf, on && part !== 'all').then((ok) => { if (ok) { plan[k].hub = on; savePlan(); } else toast('ハブへの記録ができませんでした。この端末には残っています'); });
}

// ---------- 描画 ----------
const md = (date) => `${+date.slice(5, 7)}/${+date.slice(8)}（${WD[new Date(date + 'T00:00:00Z').getUTCDay()]}）`;
function card(date, today) {
  const post = postFor(date), st = statusOf(date), parts = partsOf(post, date), feeds = parts.filter((p) => !isC(p)), k = ik(src(sns), date);
  const thumb = imgs[k] && sns !== 'TG' ? `<img class="c-img" data-img="${k}" alt="">` : '';
  return `<button type="button" class="card-d s-${st}${date === today ? ' today' : ''}${date === open ? ' sel' : ''}" data-open="${date}">
    <span class="c-h"><b>${+date.slice(8)}</b><small>${WD[new Date(date + 'T00:00:00Z').getUTCDay()]}</small><i>${STATUS[st]}</i></span>
    ${post ? `${thumb}<span class="c-t">${esc(feeds[0]?.en || '')}</span><span class="c-n">${feeds.length}フィード${parts.length > feeds.length ? '＋コメント' : ''}</span>` : `<span class="c-add">${sns === 'TG' ? 'Xの文がありません' : '＋ 作成'}</span>`}
  </button>`;
}
function editor() {
  const w = weekOf(edit.date), n = edit.parts.length, hasC = edit.parts.some((p) => p.comment);
  const row = (p, i) => `<section class="blk ed${p.comment ? ' blk-comment' : ''}">
      <header><b>${p.comment ? 'COMMENT' : 'FEED ' + (edit.parts.slice(0, i + 1).filter((x) => !x.comment).length)}${i === 0 && !p.comment && sns !== 'IG' ? ' <small>画像つき</small>' : ''}</b>
        <span class="hd">${i > 0 ? `<button type="button" class="cp" data-ed-act="up" data-i="${i}" aria-label="上へ">↑</button>` : ''}${n > 1 ? `<button type="button" class="cp" data-ed-act="del" data-i="${i}" aria-label="このフィードを消す">×</button>` : ''}</span></header>
      <label>英語（投稿する文）<textarea data-ed="${i}|en" rows="3">${esc(p.en)}</textarea></label>
      <label>日本語<textarea data-ed="${i}|ja" rows="2">${esc(p.ja)}</textarea></label>
    </section>`;
  return `${w ? '' : `<label class="ed-theme">週のテーマ（この週の最初の投稿です）<input data-ed="0|theme" value="${esc(edit.theme)}" placeholder="例：平日の夜のゲーマーあるある"></label>`}
    ${edit.parts.map(row).join('')}
    <div class="acts">${n < MAX_PARTS ? `<button type="button" data-ed-act="add">＋ フィードを足す</button>` : ''}${!hasC && n < MAX_PARTS ? `<button type="button" data-ed-act="addc">＋ コメントを足す</button>` : ''}</div>
    <div class="acts end"><button type="button" data-ed-act="cancel">やめる</button><button type="button" class="main" data-ed-act="save"${busy ? ' disabled' : ''}>${busy ? '保存しています…' : postFor(edit.date) ? '保存する' : '作成する'}</button></div>`;
}
function detail(date) {
  const post = postFor(date), st = statusOf(date), parts = partsOf(post, date), k = ik(src(sns), date), has = !!imgs[k];
  const days = monthDays($('month').value), i = days.indexOf(date);
  const head = `<div class="dt-h"><button type="button" class="cp" data-open="${days[i - 1] || ''}"${i > 0 ? '' : ' disabled'} aria-label="前の日">‹</button>
    <div><b>${md(date)}</b><small>${esc(weekOf(date)?.theme || '')}</small></div>
    <button type="button" class="cp" data-open="${days[i + 1] || ''}"${i < days.length - 1 ? '' : ' disabled'} aria-label="次の日">›</button>
    <button type="button" class="cp x" data-close aria-label="閉じる">×</button></div>`;
  if (edit && edit.date === date) return head + editor();
  if (!post) return head + (sns === 'TG' ? '<p class="empty">Telegram は X の文を使います。X で作成してください。</p>' : `<p class="empty">まだ投稿がありません。</p><div class="acts"><button type="button" class="main" data-ed-act="new">＋ この日の投稿を作成</button></div>`);
  let n = 0;
  const blocks = parts.map((p, j) => `<section class="blk${isC(p) ? ' blk-comment' : ''}"><header><b>${isC(p) ? 'COMMENT' : 'FEED ' + ++n}</b><button type="button" class="cp" data-copy="${j}">コピー</button></header>
      <p class="text">${esc(p.en)}</p>${p.ja ? `<details><summary>日本語</summary><p class="text">${esc(p.ja)}</p></details>` : ''}</section>`).join('');
  const bookBtn = (part, label) => partDone(date, part)
    ? `<button type="button" class="booked" data-book="${part}" data-on="0">✓ ${label}予約済み</button>`
    : `<button type="button" class="book" data-book="${part}" data-on="1">☐ ${label}予約済みにする</button>`;
  const books = st === 'done' ? '<span class="booked-mark">✓ 投稿済み</span>' : sns === 'IG' ? bookBtn('feed', 'フィード') + bookBtn('story', 'ストーリー') : bookBtn('feed', '');
  const image = sns === 'TG' ? '' : `<section class="blk blk-image"><header><b>IMAGE</b></header>
      ${has ? `<img class="pv-img" data-img="${k}" alt="${date} の画像">` : `<p class="hint">${imgOK ? '画像はまだ入っていません。' : '画像の置き場に接続できません。'}</p>`}
      <div class="acts"><label class="up">${has ? '画像を入れかえる' : '画像を入れる'}<input type="file" accept="image/*" data-up="${k}" hidden></label>${has ? `<button type="button" data-imgdel>外す</button>` : ''}
        <button type="button" data-prompt="feed">${sns === 'IG' ? 'フィード（4:5）' : '画像（16:9）'}のプロンプト</button>${sns === 'IG' ? `<button type="button" data-prompt="story">ストーリー（9:16）のプロンプト</button>` : ''}</div></section>`;
  return head + `<div class="acts">${books}<button type="button" data-copyall>本文をまとめてコピー</button></div>${blocks}${image}
    ${sns === 'TG' ? '' : `<div class="acts end"><button type="button" data-ed-act="edit"${st === 'booked' || st === 'done' ? ' title="予約済みの日はハブで直せないことがあります"' : ''}>修正する</button><button type="button" class="danger" data-ed-act="delete">削除</button></div>`}
    <details class="st-more"><summary>状態を変える</summary><div class="acts"><button type="button" data-st="done">投稿済みにする</button><button type="button" data-st="">記録を外す</button></div></details>`;
}
function render() {
  if (!weeks) return;
  document.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.sns === sns)));
  const month = $('month').value, today = R.today(), ds = monthDays(month);
  const cnt = { ready: 0, booked: 0, done: 0 }; ds.forEach((d) => { const s = statusOf(d); if (s in cnt) cnt[s]++; });
  $('count').textContent = `作成 ${cnt.ready + cnt.booked + cnt.done}/${ds.length} ・ 予約済み ${cnt.booked + cnt.done}`;
  if (gallery) {
    const pf = src(sns);
    $('board').innerHTML = `<div class="gal">${ds.filter((d) => imgs[ik(pf, d)]).map((d) => `<button type="button" class="gal-i" data-open="${d}"><img data-img="${ik(pf, d)}" alt="${d}"><span>${md(d)}</span></button>`).join('') || '<p class="empty">この月の画像はまだ入っていません。</p>'}</div>`;
  } else {
    // 週ごとの行（月〜日）。行の頭に週のテーマ
    let html = '', first = new Date(ds[0] + 'T00:00:00Z').getUTCDay();
    const lead = (first + 6) % 7;
    for (let i = -lead; i < ds.length; i += 7) {
      const row = Array.from({ length: 7 }, (_, j) => ds[i + j]);
      const anyDate = row.find(Boolean), th = weekOf(anyDate)?.theme || '';
      html += `<div class="wk"><p class="wk-h">${esc(th) || '<span>テーマ未定</span>'}</p><div class="wk-r">${row.map((d) => (d ? card(d, today) : '<span class="pad"></span>')).join('')}</div></div>`;
    }
    $('board').innerHTML = html;
  }
  const dt = $('detail');
  if (open) { dt.innerHTML = detail(open); dt.hidden = false; document.body.classList.add('dt-open'); }
  else { dt.hidden = true; dt.innerHTML = ''; document.body.classList.remove('dt-open'); }
  $('galbtn').hidden = $('bulk').hidden = sns === 'TG'; $('galbtn').textContent = gallery ? 'ボードに戻る' : '画像の一覧';
  fillImgs();
}
function openDay(date) { if (edit && edit.date !== date) { readEdit(); if (!confirm('編集中の内容を捨てて移りますか？')) return; edit = null; } open = date; render(); }

// ---------- 操作 ----------
document.addEventListener('click', async (e) => {
  const t = e.target;
  const o = t.closest('[data-open]'); if (o) { if (o.dataset.open) { gallery = false; openDay(o.dataset.open); } return; }
  if (t.closest('[data-close]') || t.id === 'detail-bg') { if (edit) { readEdit(); if (!confirm('編集中の内容を捨てますか？')) return; } edit = null; open = ''; render(); return; }
  if (t.closest('#galbtn')) { gallery = !gallery; render(); return; }
  if (!open) return;
  const date = open, post = postFor(date), parts = partsOf(post, date);
  const c = t.closest('[data-copy]'); if (c) { copy(parts[+c.dataset.copy]?.en || '', 'コピーしました'); return; }
  if (t.closest('[data-copyall]')) { copy(feedText(post, date), '本文をまとめてコピーしました'); return; }
  const b = t.closest('[data-book]'); if (b) { setBook(date, b.dataset.book, b.dataset.on === '1'); return; }
  const s = t.closest('[data-st]'); if (s) { const k = key(date); if (s.dataset.st === 'done') { plan[k] = { ...(plan[k] || {}), st: 'done' }; savePlan(); render(); toast('投稿済みにしました'); } else setBook(date, 'all', false); return; }
  if (t.closest('[data-imgdel]')) { if (confirm('この日の画像を外しますか？')) delImg(src(sns), date); return; }
  const p = t.closest('[data-prompt]'); if (p) { copy(p.dataset.prompt === 'story' ? storyPrompt(feedText(post, date), visuals[date + '|IG'] || '', cores[date]) : promptFor(post, date), '画像プロンプトをコピーしました'); return; }
  const a = t.closest('[data-ed-act]'); if (!a) return;
  const act = a.dataset.edAct;
  if (act === 'new' || act === 'edit') { startEdit(date); render(); document.querySelector('[data-ed]')?.focus(); return; }
  if (act === 'delete') { deletePost(date); return; }
  if (!edit) return;
  readEdit();
  if (act === 'cancel') { edit = null; render(); return; }
  if (act === 'save') { saveEdit(); return; }
  const i = +a.dataset.i, ps = edit.parts, ci = ps.findIndex((x) => x.comment);
  if (act === 'add') ps.splice(ci < 0 ? ps.length : ci, 0, { en: '', ja: '', comment: false });
  if (act === 'addc') ps.push({ en: '', ja: '', comment: true });
  if (act === 'del') ps.splice(i, 1);
  if (act === 'up' && !ps[i].comment) [ps[i - 1], ps[i]] = [ps[i], ps[i - 1]];
  if (ps.findIndex((x) => x.comment) >= 0) edit.parts = [...ps.filter((x) => !x.comment), ...ps.filter((x) => x.comment)];
  render();
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.up) { const f = t.files?.[0]; const [pf, date] = t.dataset.up.split('|'); if (f) putImg(pf, date, f); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && open && !edit) { open = ''; render(); } });
document.querySelector('.tabs').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-sns]'); if (!b) return;
  if (edit) { readEdit(); if (!confirm('編集中の内容を捨てますか？')) return; edit = null; }
  sns = b.dataset.sns; try { localStorage.setItem(STORE + '-sns', sns); } catch {} render();
});
$('month').addEventListener('change', () => { edit = null; open = ''; render(); });
// まとめて入れる：ファイル名の日付（MMDD か YYYY-MM-DD）で、いま選んでいる月・SNSの日に入れる
$('bulkin').addEventListener('change', async (e) => {
  const files = [...e.target.files], y = $('month').value.slice(0, 4), m = $('month').value.slice(5, 7), pf = src(sns), todo = [];
  for (const f of files) {
    const a = /^(\d{2})(\d{2})\.(png|jpe?g|webp)$/i.exec(f.name), b = /^(\d{4})-(\d{2})-(\d{2})\.(png|jpe?g|webp)$/i.exec(f.name);
    const date = a ? `${y}-${a[1]}-${a[2]}` : b ? `${b[1]}-${b[2]}-${b[3]}` : '';
    if (date && date.slice(5, 7) === m && postFor(date)) todo.push([date, f]);
  }
  e.target.value = '';
  if (!todo.length) { toast('この月の日付のファイルがありませんでした'); return; }
  let ok = 0; for (const [date, f] of todo) { toast(`画像を入れています… ${ok + 1}/${todo.length}`); if (await putImg(pf, date, f, true)) ok++; }
  toast(`${ok}/${todo.length}枚 入れました`); render();
});
try { sns = localStorage.getItem(STORE + '-sns') || 'X'; } catch {}
if (!NAME[sns]) sns = 'X';

// ---------- 入口：REEL のログイン → ハブのメンバー確認 ----------
function gate(html) { $('gate').innerHTML = html; $('gate').hidden = false; $('body').hidden = true; }
async function load() {
  if (!hubToken()) { gate('<p>投稿の文はリミテクハブにあります。リミテクハブにメンバーでログインしてから、このページを開きなおしてください。</p><a class="btn primary" href="/remitech/">リミテクハブでログイン</a>'); return; }
  gate('<p>読みこんでいます…</p>');
  try {
    const [r, v, c] = await Promise.all([
      reload(),
      fetch('/remitech/reel-visuals.json', { cache: 'no-cache' }).then((x) => (x.ok ? x.json() : {})).catch(() => ({})),
      fetch('ig-core.json', { cache: 'no-cache' }).then((x) => (x.ok ? x.json() : {})).catch(() => ({})),
    ]);
    if (r.status === 401 || r.status === 403) { gate('<p>リミテクハブのメンバーとして読めませんでした。ハブでログインしなおしてください。</p><a class="btn primary" href="/remitech/">リミテクハブへ</a>'); return; }
    if (!r.ok) throw new Error(r.status);
    visuals = v || {}; cores = c || {};
  } catch (e) { gate('<p>読みこめませんでした（' + esc(e.message || 'エラー') + '）。少し待ってから開きなおしてください。</p>'); return; }
  $('gate').hidden = true; $('body').hidden = false;
  fillMonths();
  if (/^#d-\d{4}-\d{2}-\d{2}$/.test(location.hash)) { open = location.hash.slice(3); $('month').value = open.slice(0, 7); }
  render(); syncHub(); loadImgs();
}
let started = false;
function onUser(u) {
  if (!u) { started = false; gate('<p>このページは管理用です。ログインしてください。</p><a class="btn primary" href="../../login/">ログインする</a>'); return; }
  if (!started) { started = true; load(); }
}
document.addEventListener('tri-user', (e) => onUser(e.detail));
if (window.TRI_USER !== undefined) onUser(window.TRI_USER);
