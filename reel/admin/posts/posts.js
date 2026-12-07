// REEL 投稿管理。SNS（X / Instagram / Telegram）ごとに、日付順で投稿の中身と進み具合を見る。
// 投稿の文はリミテクハブの REEL 編集（Worker の /editor。メンバーだけ読める）から読む。この公開リポジトリには文を置かない。
// 文の整形・画像プロンプトはハブと同じ関数（/remitech/reel-workflow.mjs）を使う。
// 状態（企画中/準備OK/投稿済）とメモは、この端末のブラウザにだけ保存する。
import * as R from '/remitech/reel-workflow.mjs';
import { igPrompt, storyPrompt, LOGO, ONE_SHOT } from './ig-prompt.js?v=5';

const API = (() => { try { return (localStorage.getItem('remitech-chore-api') || 'https://remitech-chores.jaykim-can.workers.dev/chores').replace(/\/chores.*$/, '/editor'); } catch { return 'https://remitech-chores.jaykim-can.workers.dev/editor'; } })();
const HUB = '/remitech/#/prep/reel';
const STORE = 'reel-admin-plan';
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const WD = ['日', '月', '火', '水', '木', '金', '土'];
const wide = () => matchMedia('(min-width: 960px)').matches;

// 公式アカウントの最近の投稿（2026-12-01 に確認）。企画の目安。
const REF = {
  X: { name: 'X', url: 'https://x.com/REEL_Experience', handle: '@REEL_Experience',
    style: '毎日1件。英語の短い2文（身近な場面 → 気づき）に、暗い青のAI画像1枚（「AIで作成」の表示つき）。週末はやわらかい振り返り。',
    recent: '例：A reply arrives on a review you wrote a month ago. / The sale countdown keeps ticking.' },
  IG: { name: 'Instagram', url: 'https://www.instagram.com/reelofficialch/', handle: '@reelofficialch',
    style: '毎日1枚（4:5）。黒に近い紺の背景、青白い光、ガラスの物ひとつ。左上に白い太字の英語見出し、右下に REEL ロゴ。',
    recent: '例：YOUR WORDS REACHED SOMEONE ／ …PLAY FORWARD.' },
  TG: { name: 'Telegram', url: 'https://t.me/ReelOfficial', handle: 'Reel_Official（グループ）',
    style: 'グループ（約50人）。外からは投稿が見えない。X と同じ日の 17:00 に、X と同じ英文を流す（ハブの設定）。',
    recent: '' },
};
const STATUS = { plan: '企画中', ready: '準備OK', booked: '予約済み', done: '投稿済' };

let gallery = false;
let weeks = [], visuals = {}, cores = {}, sns = 'X', plan = {}, sel = '', peek = '';  // peek: 予約済みの日を一時的に開いたとき  // sel: カレンダーで選んだ日（その1日だけ表示する）
try { plan = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch { plan = {}; }
// ハブの予約（共有・公開の /book。本文なし）。IG フィードと X はここに記録し、予約ボードで他のメンバーも見られる（2026-12-01 remitech）
// plan の hub: true は「ハブにも入れた」印。ハブで取り消されたら、こちらも取り消す
const BOOK = API.replace(/\/editor$/, '/book');
const HUBP = { IG: 'feed', X: '' };  // ハブに入れるもの：IG はフィード、X は1つ（Telegram・IG ストーリーはハブにまだ枠が無い）
async function hubBook(date, platform, scheduled, retry = true) {
  const a = hubToken(), w = weeks.find((x) => (x.days || []).some((d) => d.date === date));
  if (!a || !w) return false;
  try {
    const r = await fetch(API, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + a.token }, body: JSON.stringify({ op: 'book', start: w.start, date, platform, scheduled, revision: w.revision }) });
    if (r.status === 409 && retry) {  // ほかの人が同じ週を直したばかり：読みなおして1回だけやりなおす
      const g = await fetch(API, { cache: 'no-store', headers: { Authorization: 'Bearer ' + a.token } });
      if (g.ok) weeks = ((await g.json()).weeks || []).slice().sort((x, y) => x.start.localeCompare(y.start));
      return hubBook(date, platform, scheduled, false);
    }
    if (!r.ok) return false;
    const j = await r.json(); if (j.week) weeks = weeks.map((x) => (x.start === j.week.start ? j.week : x));
    return true;
  } catch { return false; }
}
// 読みこみ時：ハブの予約とこの端末の記録をそろえる
async function syncHub() {
  let slots = {}; try { const r = await fetch(BOOK, { cache: 'no-store' }); if (r.ok) slots = (await r.json()).slots || {}; else return; } catch { return; }
  const push = [];
  for (const d of days()) for (const pf of ['IG', 'X']) {
    if (!d.posts?.[pf]) continue;
    const on = !!slots[`reel|${d.date}|${pf}|17:00`]?.scheduled, k = pf + '|' + d.date, p = plan[k] || {};
    // ハブの枠＝IG はフィード、X は本文（スレッド）。X のコメントはこの端末だけ
    const mine = !!(p.feed || p.st === 'booked'), other = pf === 'IG' ? p.story : (p.cmt || !hasCmt(d.posts[pf], d.date));
    if (on && !mine) { plan[k] = { ...p, feed: true, st: p.st === 'done' ? 'done' : other ? 'booked' : 'ready', hub: true }; }
    else if (!on && mine && p.hub) { plan[k] = { ...p, feed: false, ...(p.st === 'booked' ? (pf === 'IG' ? { story: true } : { cmt: true }) : {}), st: p.st === 'done' ? 'done' : 'ready', hub: false }; }
    else if (!on && mine && !p.hub && p.st !== 'done') push.push([d.date, pf]);
    else if (on) plan[k] = { ...plan[k], hub: true };
  }
  savePlan(); render();
  for (const [date, pf] of push) if (await hubBook(date, pf, true)) { plan[pf + '|' + date].hub = true; savePlan(); }
}
// 予約した画像（ハブの /reel-img。メンバーだけ読める。公開リポジトリには置かない）2026-12-07
const IMG = API.replace(/\/editor$/, '/reel-img');
let imgs = {}, imgOK = false; const imgURL = {};
const ik = (pf, date) => pf + '|' + date;
async function loadImgs() {
  const a = hubToken(); if (!a) return;
  try { const r = await fetch(IMG, { cache: 'no-store', headers: { Authorization: 'Bearer ' + a.token } }); if (!r.ok) return; imgs = (await r.json()).items || {}; imgOK = true; render(); } catch {}
}
// 画像は認証つきで読むので、blob にして <img> に入れる
async function showImg(el) {
  const k = el.dataset.img, it = imgs[k]; if (!it) return;
  const c = imgURL[k]; if (c && c.at === it.at) { el.src = c.url; return; }
  const a = hubToken(); if (!a) return;
  const [pf, date] = k.split('|');
  try {
    const r = await fetch(`${IMG}?pf=${pf}&date=${date}`, { headers: { Authorization: 'Bearer ' + a.token } }); if (!r.ok) return;
    const url = URL.createObjectURL(await r.blob()); if (c) URL.revokeObjectURL(c.url);
    imgURL[k] = { at: it.at, url }; document.querySelectorAll(`img[data-img="${k}"]`).forEach((x) => { x.src = url; });
  } catch {}
}
const fillImgs = () => document.querySelectorAll('img[data-img]').forEach(showImg);
// 縮めて JPEG にしてから送る（長い辺 1600px）
async function shrink(file) {
  const bmp = await createImageBitmap(file), s = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * s); cv.height = Math.round(bmp.height * s);
  cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
  for (const q of [0.88, 0.8, 0.7, 0.6]) { const b = await new Promise((ok) => cv.toBlob(ok, 'image/jpeg', q)); if (b.size < 1_400_000) return b; }
  throw new Error('大きすぎます');
}
async function putImg(pf, date, file, quiet) {
  const a = hubToken(); if (!a) { toast('ハブにログインしてください'); return; }
  if (!quiet) toast('画像を入れています…');
  try {
    const b = await shrink(file), buf = new Uint8Array(await b.arrayBuffer());
    let bin = ''; for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
    const r = await fetch(IMG, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + a.token }, body: JSON.stringify({ pf, date, type: 'image/jpeg', data: btoa(bin) }) });
    if (!r.ok) throw new Error(r.status);
    const j = await r.json(); imgs[ik(pf, date)] = { at: j.item.at, size: j.item.size, type: 'image/jpeg' };
    if (!quiet) { toast('画像を入れました'); render(); } return true;
  } catch (e) { toast('画像を入れられませんでした（' + (e.message || 'エラー') + '）'); return false; }
}
async function delImg(pf, date) {
  const a = hubToken(); if (!a) return;
  try { const r = await fetch(IMG, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + a.token }, body: JSON.stringify({ op: 'delete', pf, date }) }); if (!r.ok) throw 0; delete imgs[ik(pf, date)]; toast('画像を外しました'); render(); }
  catch { toast('画像を外せませんでした'); }
}
// SNS での見え方（本文のスレッド＋画像＋コメント）
function preview(d, parts) {
  const pf = src(sns), k = ik(pf, d.date), has = !!imgs[k];
  const isC = (p) => /comment/i.test(p.label), feeds = parts.filter((p) => !isC(p)), cmts = parts.filter(isC);
  const img = has ? `<img class="pv-img" data-img="${k}" alt="${d.date} の画像">` : `<p class="pv-noimg">${imgOK ? '画像はまだ入っていません' : '画像の置き場に接続できません'}</p>`;
  const one = (p, i, c) => `<div class="pv-post${c ? ' pv-c' : ''}"><span class="pv-av" aria-hidden="true"><svg><use href="#mark"/></svg></span><div><b class="pv-name">REEL <small>${esc(REF[pf]?.handle || '')}${c ? ' ・ コメント' : feeds.length > 1 ? ` ・ ${i + 1}/${feeds.length}` : ''}</small></b><p class="text">${esc(p.en)}</p>${!c && i === 0 ? img : ''}</div></div>`;
  return `<div class="pv">${feeds.map((p, i) => one(p, i)).join('')}${cmts.map((p) => one(p, 0, true)).join('')}</div>`;
}
const savePlan = () => { try { localStorage.setItem(STORE, JSON.stringify(plan)); } catch {} };

function toast(msg) { const t = $('toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('on'), 1600); }
async function copy(text, msg) {
  try { await navigator.clipboard.writeText(text); toast(msg || 'コピーしました'); }
  catch { toast('コピーできませんでした'); }
}

function hubToken() {
  try { const a = JSON.parse(localStorage.getItem('remitech-auth') || 'null'); return a && a.token && a.exp > Date.now() ? a : null; } catch { return null; }
}

function gate(html) { $('gate').innerHTML = html; $('gate').hidden = false; $('body').hidden = true; }

async function load() {
  const a = hubToken();
  if (!a) { gate('<p>投稿の文はリミテクハブにあります。リミテクハブにメンバーでログインしてから、このページを開きなおしてください。</p><a class="btn primary" href="/remitech/">リミテクハブでログイン</a>'); return; }
  gate('<p>読みこんでいます…</p>');
  try {
    const [r, v, c] = await Promise.all([
      fetch(API, { cache: 'no-store', headers: { Authorization: 'Bearer ' + a.token } }),
      fetch('/remitech/reel-visuals.json', { cache: 'no-cache' }).then((x) => (x.ok ? x.json() : {})).catch(() => ({})),
      fetch('ig-core.json', { cache: 'no-cache' }).then((x) => (x.ok ? x.json() : {})).catch(() => ({})),
    ]);
    if (r.status === 401 || r.status === 403) { gate('<p>リミテクハブのメンバーとして読めませんでした。ハブでログインしなおしてください。</p><a class="btn primary" href="/remitech/">リミテクハブへ</a>'); return; }
    if (!r.ok) throw new Error(r.status);
    weeks = ((await r.json()).weeks || []).slice().sort((x, y) => x.start.localeCompare(y.start));
    visuals = v || {}; cores = c || {};
  } catch (e) { gate('<p>読みこめませんでした（' + esc(e.message || 'エラー') + '）。少し待ってから開きなおしてください。</p>'); return; }
  $('gate').hidden = true; $('body').hidden = false;
  fillMonths(); render(); syncHub(); loadImgs();
}

function days() {
  const out = [];
  for (const w of weeks) for (const d of w.days || []) out.push({ ...d, week: w });
  return out;
}
function fillMonths() {
  const today = R.today();
  const ms = [...new Set(days().map((d) => d.date.slice(0, 7)))].sort();
  if (!ms.includes(today.slice(0, 7))) ms.push(today.slice(0, 7));
  $('month').innerHTML = ms.map((m) => `<option value="${m}">${m.replace('-', '年')}月</option>`).join('');
  $('month').value = ms.includes(today.slice(0, 7)) ? today.slice(0, 7) : ms[ms.length - 1];
}

// Telegram は X の文を使う
const src = (s) => (s === 'TG' ? 'X' : s);
const key = (date) => sns + '|' + date;
const hasCmt = (post, date) => partsOf(post, date).some((p) => /comment/i.test(p.label));
// X・Telegram：本文（FEED 1〜3 は1つのスレッド）とコメントを別々に記録。両方そろったら予約済み（コメントがない日は本文だけで）
function statusOf(d, post) {
  const p = plan[key(d.date)];
  if (p?.st === 'done') return 'done';
  if (sns === 'IG') return p?.feed && p?.story ? 'booked' : p?.st || (post ? 'ready' : 'plan');
  if (p?.st === 'booked' || (p?.feed && (p.cmt || !hasCmt(post, d.date)))) return 'booked';
  return p?.st || (post ? 'ready' : 'plan');
}
const dayDone = (date) => ['booked', 'done'].includes(statusOf({ date }, postFor(date)));
// IG はフィードとストーリーズを別々に予約する（先にフィードを順に、そのあとストーリーズを順に）
const IGP = { feed: 'フィード', story: 'ストーリーズ' }, IGB = { feed: 'フィード', story: 'ストーリー' };
const partDone = (date, part) => { const p = plan[key(date)]; return !!(p?.[part] || ['booked', 'done'].includes(p?.st)); };
const XB = { feed: '本文', cmt: 'コメント' };
// 次にやる日：IG はフィードの未予約が残っていればフィード、なければストーリーズ
function nextTodo(vis, from, part) {
  const today = R.today();
  if (sns !== 'IG') return vis.find((x) => x >= from && !dayDone(x));
  const order = part === 'story' ? ['story'] : ['feed', 'story'];
  for (const pt of order) { const x = vis.find((y) => y >= (pt === part ? from : today) && !partDone(y, pt)); if (x) return x; }
}

function partsOf(post, date) {
  if (!post) return [];
  const pf = src(sns);
  if (post.parts?.length) return post.parts.map((p, i) => ({ label: p.label, en: R.formatEnglishPost(R.englishPart(post, i), date, pf), ja: p.ja }));
  return [{ label: '', en: R.formatEnglishPost(R.english(post), date, pf), ja: post.ja }];
}

function render() {
  document.querySelectorAll('.tabs button').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.sns === sns)));
  const ref = REF[sns];
  $('ref').innerHTML = `<b>最近の投稿 ・ ${esc(ref.name)}</b><p>${esc(ref.style)}</p>${ref.recent ? `<p>${esc(ref.recent)}</p>` : ''}<p><a href="${ref.url}" target="_blank" rel="noopener">${esc(ref.handle)} を開く</a></p>`;
  const month = $('month').value, only = $('only').value, today = R.today();
  const list = days().filter((d) => d.date.startsWith(month));
  let html = '', jump = '', ready = 0;
  // 表示する1日：選んだ日 → 次のタスク → 今日 → その月の最初の日（絞りこみに合う日の中から）
  const visible = list.filter((d) => !only || statusOf(d, d.posts?.[src(sns)]) === only).map((d) => d.date);
  // はじめは「今日から先の、まだ予約していない日」＝次のタスク
  const todo = nextTodo(visible, today);
  if (!visible.includes(sel)) sel = todo || (visible.includes(today) ? today : visible[0] || '');
  const open = wide() ? ' open' : '';
  // その日に予約した画像（ハブに入れたもの）と、入れる・入れかえるボタン
  const imgBox = (date) => { const pf = src(sns), k = ik(pf, date), has = !!imgs[k];
    return `<div class="img-saved">${has ? `<img class="pv-img" data-img="${k}" alt="${date} の予約画像">` : ''}
      <div class="img-row"><label class="cp up">${has ? '画像を入れかえる' : '予約した画像を入れる'}<input type="file" accept="image/*" data-up="${k}" hidden></label>${has ? `<button type="button" class="cp" data-act="imgdel" data-date="${date}">外す</button>` : ''}</div>
      <p class="hint">${imgOK ? 'ここに入れた画像は、ログインしたメンバーだけが見られます。' : '画像の置き場（ハブ）に接続できません。'}</p></div>`; };
  for (const d of list) {
    const post = d.posts?.[src(sns)];
    const st = statusOf(d, post);
    if (st !== 'plan') ready++;
    if (only && st !== only) continue;
    const dt = new Date(d.date + 'T00:00:00Z');
    jump += `<a href="#d-${d.date}" data-day="${d.date}"${jump ? '' : ` style="--start:${(dt.getUTCDay() + 6) % 7 + 1}"`} class="j-${st}${sns === 'IG' && st !== 'booked' && st !== 'done' && partDone(d.date, 'feed') ? ' j-half' : ''}${d.date === today ? ' j-today' : ''}${d.date === sel ? ' j-sel' : ''}"${d.date === sel ? ' aria-current="date"' : ''} title="${sns === 'IG' ? `フィード：${partDone(d.date, 'feed') ? '予約済み' : 'まだ'} ／ ストーリー：${partDone(d.date, 'story') ? '予約済み' : 'まだ'}` : STATUS[st]}">${+d.date.slice(8)}<small>${WD[dt.getUTCDay()]}</small>${sns === 'IG' && post ? `<span class="fs"><i class="${partDone(d.date, 'feed') ? 'on' : ''}">F</i><i class="${partDone(d.date, 'story') ? 'on' : ''}">S</i></span>` : ''}</a>`;
    if (d.date !== sel) continue;
    const i = visible.indexOf(sel);
    html += `<div class="daynav"><button type="button" data-day="${visible[i - 1] || ''}"${i > 0 ? '' : ' disabled'} aria-label="前の日">‹ 前の日</button><h2 class="week">${esc(d.week.theme || '')}<small>${esc(d.week.angle || '')}</small></h2><button type="button" data-day="${visible[i + 1] || ''}"${i < visible.length - 1 ? '' : ' disabled'} aria-label="次の日">次の日 ›</button></div>`;
    const parts = partsOf(post, d.date);
    // 区分ごとのブロック（FEED・COMMENT・IMAGE）。ブロックの右上にその区分のコピー
    const isC = (p) => /comment/i.test(p.label);
    const feeds = parts.filter((p) => !isC(p)), comments = parts.filter(isC);
    // X・Telegram：コピーの右に予約済み。FEED 1〜3 は同じ1つの記録、コメントは別
    const xBook = (part) => sns === 'IG' || st === 'done' ? '' : partDone(d.date, part)
      ? `<button class="booked" role="switch" aria-checked="true" data-act="unbook" data-part="${part}" data-date="${d.date}" title="押すと記録を取り消します">✓ 予約済み</button>`
      : `<button class="book" role="switch" aria-checked="false" data-act="book" data-part="${part}" data-date="${d.date}" title="SNSで${XB[part]}の予約を済ませたら押す記録用。ここから投稿はしません">☐ 予約済み</button>`;
    const block = (kind, title, p, i) => `<section class="blk blk-${kind}">
        <header><b>${title}</b><span class="hd"><button class="cp" data-act="part" data-kind="${kind}" data-i="${i}" data-date="${d.date}">コピー</button>${xBook(kind === 'comment' ? 'cmt' : 'feed')}</span></header>
        <p class="text">${esc(p.en)}</p>${p.ja ? `<details${open}><summary>日本語</summary><p class="text">${esc(p.ja)}</p></details>` : ''}
      </section>`;
    const body = parts.length
      ? feeds.map((p, i) => block('feed', feeds.length > 1 ? `FEED ${i + 1}` : 'FEED', p, i)).join('') + comments.map((p, i) => block('comment', 'COMMENT', p, i)).join('')
      : `<p class="empty">まだ文がありません。<a href="${HUB}?date=${d.date}&sns=${src(sns)}">ハブで書く</a></p>`;
    const igBook = (part) => st === 'done' ? `<span class="booked-mark">✓ 投稿済み</span>` : partDone(d.date, part)
      ? `<button class="booked" role="switch" aria-checked="true" data-act="unbook" data-part="${part}" data-date="${d.date}" title="押すと記録を取り消します">✓ ${IGB[part]}予約済み<small>（取り消す）</small></button>`
      : `<button class="book" role="switch" aria-checked="false" data-act="book" data-part="${part}" data-date="${d.date}" title="SNSで予約を済ませたら押す記録用。ここから投稿はしません">☐ ${IGB[part]}予約済み</button>`;
    const image = parts.length && sns !== 'TG' ? `<section class="blk blk-image">
        <header><b>IMAGE</b></header>
        <div class="img-acts">
          ${sns === 'IG' ? `<div class="img-row"><button class="cp" data-act="img" data-date="${d.date}">フィード（4:5）をコピー</button><div class="acts">${igBook('feed')}</div></div>
          <div class="img-row"><button class="cp" data-act="story" data-date="${d.date}">ストーリー（9:16）をコピー</button><div class="acts">${igBook('story')}</div></div>`
          : `<button class="cp" data-act="img" data-date="${d.date}">画像（16:9）のプロンプトをコピー</button>`}
        </div>
        <p class="hint">ロゴ画像を添付して生成すると、ロゴがそのまま入ります。</p>
        ${imgBox(d.date)}
      </section>` : '';
    // SNS側で投稿予約を済ませたら押す、記録だけのチェック（ここから予約・投稿はしない）。この端末に保存
    const book = parts.length && sns !== 'IG' && st === 'done' ? `<span class="booked-mark">✓ 投稿済み</span>` : '';
    html += `<article class="day${st === 'done' ? ' done' : ''}${d.date === today ? ' today' : ''}" id="d-${d.date}">
      <div class="day-h"><time datetime="${d.date}">${+d.date.slice(5, 7)}/${+d.date.slice(8)}（${WD[dt.getUTCDay()]}）</time><span class="focus">${esc(d.focus || '')}</span>
        <select class="st" data-date="${d.date}" aria-label="状態">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}"${k === st ? ' selected' : ''}>${v}</option>`).join('')}</select></div>
      ${(st === 'booked' || st === 'done') && peek !== key(d.date)
        ? `<div class="hidden-post"><p>${st === 'done' ? '✓ 投稿済み' : '✓ 予約済み'}。予約した内容です（カレンダーでこの日を押すと、コピーなどの操作も出ます）。</p>${parts.length ? preview(d, parts) : ''}<div class="acts">${st === 'booked' ? `<button type="button" data-act="unbook" data-date="${d.date}">予約済みを取り消す</button>` : ''}${visible[i + 1] ? `<button type="button" class="cp" data-day="${visible[i + 1]}">次の日へ ›</button>` : ''}</div></div>`
        : `<div class="col-text">${body}</div>
      <div class="col-side">${image}${book ? `<div class="acts">${book}</div>` : ''}</div>`}
    </article>`;
  }
  if (gallery) html = `<div class="gal-h"><b>${esc(month.replace('-', '年'))}月の${esc(REF[src(sns)].name)}画像</b><button type="button" class="cp" data-gal="0">一覧を閉じる</button></div><div class="gal">${list.filter((d) => imgs[ik(src(sns), d.date)]).map((d) => { const dt = new Date(d.date + 'T00:00:00Z'); return `<a href="#d-${d.date}" data-day="${d.date}" class="gal-i"><img data-img="${ik(src(sns), d.date)}" alt="${d.date}"><span>${+d.date.slice(5, 7)}/${+d.date.slice(8)}（${WD[dt.getUTCDay()]}）${['booked', 'done'].includes(statusOf(d, d.posts?.[src(sns)])) ? ' ✓' : ''}</span></a>`; }).join('') || '<p class="empty">この月の画像はまだ入っていません。</p>'}</div>`;
  $('list').innerHTML = html || '<p class="empty">この月の投稿はまだありません。</p>';
  fillImgs();
  $('galbtn').hidden = $('bulk').hidden = $('bulkhint').hidden = sns === 'TG'; $('galbtn').textContent = gallery ? '一覧を閉じる' : 'この月の画像を一覧で見る';
  $('jump').innerHTML = jump;
  if (sns === 'IG' && list.length) {  // IG はフィードとストーリーの予約の進み具合を別々に
    const n = list.length, f = list.filter((d) => partDone(d.date, 'feed')).length, st = list.filter((d) => partDone(d.date, 'story')).length;
    const bar = (label, k, x) => `<span class="prog prog-${k}"><b>${label}</b> ${x}/${n}<i><s style="width:${Math.round(x / n * 100)}%"></s></i></span>`;
    $('count').innerHTML = bar('フィード', 'f', f) + bar('ストーリー', 's', st) + '<span class="legend"><i class="on">F</i><i class="on">S</i> 予約済み　<i>F</i><i>S</i> まだ</span>';
  } else $('count').textContent = list.length ? `準備OK以降 ${ready}/${list.length}日` : '';
}

const feedText = (post, date) => partsOf(post, date).filter((p) => !/comment/i.test(p.label)).map((p) => p.en).join('\n\n');

// IG は 12月IGプロンプトと同じ形（ig-prompt.js）、X はハブと同じ形
function promptFor(post, date) {
  const concept = visuals[date + '|' + src(sns)] || '';
  // 画像の文字は本文（Feed）だけから。コメント欄の文は使わない
  const feed = feedText(post, date);
  return sns === 'IG' ? igPrompt(feed, concept, cores[date]) : ONE_SHOT + ' ' + R.imagePrompt(src(sns), post, concept) + ' ' + LOGO;
}

function postFor(date) {
  const d = days().find((x) => x.date === date);
  return d && d.posts?.[src(sns)];
}

$('list').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-act]'); if (!b) return;
  const date = b.dataset.date, post = postFor(date); if (!post) return;
  const ps = partsOf(post, date), isC = (p) => /comment/i.test(p.label);
  if (b.dataset.act === 'part') { const list = ps.filter((p) => (b.dataset.kind === 'comment') === isC(p)); copy(list[+b.dataset.i]?.en || '', (b.dataset.kind === 'comment' ? 'コメント' : '本文') + 'をコピーしました'); return; }
  if (b.dataset.act === 'body') copy(ps.filter((p) => !isC(p)).map((p) => p.en).join('\n\n'), '本文をコピーしました');
  if (b.dataset.act === 'comment') copy(ps.filter(isC).map((p) => p.en).join('\n\n'), 'コメントをコピーしました');
  if (b.dataset.act === 'book' || b.dataset.act === 'unbook') {
    const k = key(date), on = b.dataset.act === 'book', part = b.dataset.part || 'feed'; plan[k] = plan[k] || {};
    if (!b.dataset.part) {  // たたんだ日の「予約済みを取り消す」：その日の記録をぜんぶ取り消す
      Object.assign(plan[k], { feed: false, story: false, cmt: false, st: 'ready' });
    } else if (sns === 'IG') {  // IG：フィード・ストーリーズを別々に記録。両方そろったら予約済み
      if (plan[k].st === 'booked') { plan[k].feed = plan[k].story = true; }
      plan[k][part] = on; plan[k][part + 'At'] = on ? new Date().toISOString() : undefined;
      plan[k].st = plan[k].feed && plan[k].story ? 'booked' : 'ready';
    } else {  // X・Telegram：本文（FEED 1〜3 まとめて）とコメントを別々に。両方そろったら予約済み
      if (plan[k].st === 'booked') { plan[k].feed = plan[k].cmt = true; }
      plan[k][part] = on; plan[k][part + 'At'] = on ? new Date().toISOString() : undefined;
      plan[k].st = 'ready'; plan[k].st = dayDone(date) ? 'booked' : 'ready';  // いったん ready にしてから数えなおす
    }
    const whole = sns === 'IG' ? false : plan[k].st === 'booked';
    peek = '';
    if (on) {  // 予約したら次のまだの日へ（IG はフィードならフィード、ストーリーズならストーリーズの次）
      const vis = days().filter((x) => x.date.startsWith($('month').value)).map((x) => x.date);
      // X・Telegram は本文とコメントの両方そろったら次の日付へ。片方だけならこの日のまま
      const next = sns === 'IG' ? nextTodo(vis.filter((x) => x !== date), date, part) : whole ? vis.find((x) => x > date && !dayDone(x)) : '';
      if (next) sel = next; else peek = key(date);
    } else peek = key(date);
    const what = (sns === 'IG' ? IGP[part] : XB[part]) + 'を';
    savePlan(); render(); toast(on ? what + '予約済みにしました。' + (sns === 'IG' || whole ? '次の投稿へ' : '') : what + '予約済みの記録を取り消しました');
    // IG フィード・X はハブにも（予約ボードで共有）。Telegram は X の文でもハブには入れない
    const pf = sns === 'TG' ? '' : sns;
    if (pf && part === 'feed') hubBook(date, pf, on).then((ok) => { if (ok) { plan[k].hub = on; savePlan(); } else toast('ハブへの記録ができませんでした。この端末には残っています'); });
    return;
  }
  if (b.dataset.act === 'imgdel') { if (confirm('この日の画像を外しますか？')) delImg(src(sns), date); return; }
  if (b.dataset.act === 'story') copy(storyPrompt(feedText(post, date), visuals[date + '|IG'] || '', cores[date]), 'ストーリーズの画像プロンプトをコピーしました');
  if (b.dataset.act === 'img') copy(promptFor(post, date), '画像プロンプトをコピーしました');
});
$('list').addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.up) { const f = t.files?.[0]; const [pf, date] = t.dataset.up.split('|'); if (f) putImg(pf, date, f); return; }
  if (!t.dataset.date) return;
  const k = key(t.dataset.date); plan[k] = plan[k] || {};
  if (t.matches('select')) { plan[k].st = t.value; savePlan(); render(); }
});
document.querySelector('.tabs').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-sns]'); if (!b) return;
  sns = b.dataset.sns; try { localStorage.setItem(STORE + '-sns', sns); } catch {}
  // チャンネルを替えたら、そのチャンネルでまだ予約していない最初の1件から
  sel = ''; peek = ''; history.replaceState(null, '', location.pathname + location.search); render();
});
$('month').addEventListener('change', render);
// まとめて入れる：ファイル名の日付（MMDD か YYYY-MM-DD）で、いま選んでいる月・SNSの日に入れる
$('bulkin').addEventListener('change', async (e) => {
  const files = [...e.target.files], y = $('month').value.slice(0, 4), m = $('month').value.slice(5, 7), pf = src(sns), todo = [];
  for (const f of files) {
    const a = /^(\d{2})(\d{2})\.(png|jpe?g|webp)$/i.exec(f.name), b = /^(\d{4})-(\d{2})-(\d{2})\.(png|jpe?g|webp)$/i.exec(f.name);
    const date = a ? `${y}-${a[1]}-${a[2]}` : b ? `${b[1]}-${b[2]}-${b[3]}` : '';
    if (date && date.slice(5, 7) === m && days().some((d) => d.date === date)) todo.push([date, f]);
  }
  e.target.value = '';
  if (!todo.length) { toast('この月の日付のファイルがありませんでした'); return; }
  let ok = 0; for (const [date, f] of todo) { toast(`画像を入れています… ${ok + 1}/${todo.length}`); if (await putImg(pf, date, f, true)) ok++; }
  toast(`${ok}/${todo.length}枚 入れました`); render();
});
document.addEventListener('click', (e) => { const g = e.target.closest('[data-gal]'); if (!g) return; gallery = g.dataset.gal === 'toggle' ? !gallery : false; render(); });
// カレンダー・前後の日：選んだ1日だけ描きなおす
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-day]'); if (!a || !a.dataset.day) return;
  e.preventDefault(); gallery = false; sel = a.dataset.day; peek = key(sel); history.replaceState(null, '', '#d-' + sel); render();
  if (!wide()) $('list').scrollIntoView({ block: 'start', behavior: 'smooth' });
});
if (/^#d-\d{4}-\d{2}-\d{2}$/.test(location.hash)) sel = location.hash.slice(3);
matchMedia('(min-width: 960px)').addEventListener('change', () => { if (weeks.length) render(); });
$('only').addEventListener('change', render);
try { sns = localStorage.getItem(STORE + '-sns') || 'X'; } catch {}
if (!REF[sns]) sns = 'X';

// 入口：まず REEL のログイン（Google・メール）。そのあとハブのメンバー確認。
let started = false;
function onUser(u) {
  if (!u) { started = false; gate('<p>このページは管理用です。ログインしてください。</p><a class="btn primary" href="../../login/">ログインする</a>'); return; }
  if (!started) { started = true; load(); }
}
document.addEventListener('tri-user', (e) => onUser(e.detail));
if (window.TRI_USER !== undefined) onUser(window.TRI_USER);
