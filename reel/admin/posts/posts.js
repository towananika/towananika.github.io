// REEL 投稿管理。SNS（X / Instagram / Telegram）ごとに、日付順で投稿の中身と進み具合を見る。
// 投稿の文はリミテクハブの REEL 編集（Worker の /editor。メンバーだけ読める）から読む。この公開リポジトリには文を置かない。
// 文の整形・画像プロンプトはハブと同じ関数（/remitech/reel-workflow.mjs）を使う。
// 状態（企画中/準備OK/投稿済）とメモは、この端末のブラウザにだけ保存する。
import * as R from '/remitech/reel-workflow.mjs';
import { igPrompt } from './ig-prompt.js';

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
const STATUS = { plan: '企画中', ready: '準備OK', done: '投稿済' };

let weeks = [], visuals = {}, sns = 'X', plan = {};
try { plan = JSON.parse(localStorage.getItem(STORE) || '{}') || {}; } catch { plan = {}; }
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
    const [r, v] = await Promise.all([
      fetch(API, { cache: 'no-store', headers: { Authorization: 'Bearer ' + a.token } }),
      fetch('/remitech/reel-visuals.json', { cache: 'no-cache' }).then((x) => (x.ok ? x.json() : {})).catch(() => ({})),
    ]);
    if (r.status === 401 || r.status === 403) { gate('<p>リミテクハブのメンバーとして読めませんでした。ハブでログインしなおしてください。</p><a class="btn primary" href="/remitech/">リミテクハブへ</a>'); return; }
    if (!r.ok) throw new Error(r.status);
    weeks = ((await r.json()).weeks || []).slice().sort((x, y) => x.start.localeCompare(y.start));
    visuals = v || {};
  } catch (e) { gate('<p>読みこめませんでした（' + esc(e.message || 'エラー') + '）。少し待ってから開きなおしてください。</p>'); return; }
  $('gate').hidden = true; $('body').hidden = false;
  fillMonths(); render();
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
function statusOf(d, post) { return plan[key(d.date)]?.st || (post ? 'ready' : 'plan'); }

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
  let html = '', jump = '', lastWeek = '', shown = 0, ready = 0;
  const open = wide() ? ' open' : '';
  for (const d of list) {
    const post = d.posts?.[src(sns)];
    const st = statusOf(d, post);
    if (st !== 'plan') ready++;
    if (only && st !== only) continue;
    shown++;
    if (d.week.start !== lastWeek) { lastWeek = d.week.start; html += `<h2 class="week">${esc(d.week.theme || '')}<small>${esc(d.week.angle || '')}</small></h2>`; }
    const dt = new Date(d.date + 'T00:00:00Z');
    const parts = partsOf(post, d.date);
    const body = parts.length
      ? parts.map((p) => `<div class="part">${p.label ? `<i>${esc(p.label)}</i>` : ''}<p class="text">${esc(p.en)}</p>${p.ja ? `<details${open}><summary>日本語</summary><p class="text">${esc(p.ja)}</p></details>` : ''}</div>`).join('')
      : `<p class="empty">まだ文がありません。<a href="${HUB}?date=${d.date}&sns=${src(sns)}">ハブで書く</a></p>`;
    const acts = [];
    if (parts.length) {
      acts.push(`<button class="main" data-act="en" data-date="${d.date}">英文コピー</button>`);
      if (sns !== 'TG') acts.push(`<button data-act="both" data-date="${d.date}">日英コピー</button>`, `<button data-act="img" data-date="${d.date}">画像プロンプトをコピー</button>`);
    }
    if (sns !== 'TG') acts.push(`<a href="${HUB}?date=${d.date}&sns=${src(sns)}">ハブで直す</a>`);
    jump += `<a href="#d-${d.date}"${jump ? '' : ` style="--start:${(dt.getUTCDay() + 6) % 7 + 1}"`} class="j-${st}${d.date === today ? ' j-today' : ''}" title="${STATUS[st]}">${+d.date.slice(8)}<small>${WD[dt.getUTCDay()]}</small></a>`;
    html += `<article class="day${st === 'done' ? ' done' : ''}${d.date === today ? ' today' : ''}" id="d-${d.date}">
      <div class="day-h"><time datetime="${d.date}">${+d.date.slice(5, 7)}/${+d.date.slice(8)}（${WD[dt.getUTCDay()]}）</time><span class="focus">${esc(d.focus || '')}</span>
        <select class="st" data-date="${d.date}" aria-label="状態">${Object.entries(STATUS).map(([k, v]) => `<option value="${k}"${k === st ? ' selected' : ''}>${v}</option>`).join('')}</select></div>
      <div class="col-text">${body}</div>
      <div class="col-side">
        ${post && sns !== 'TG' ? `<details class="prompt"${open}><summary>画像プロンプト</summary><p class="text">${esc(promptFor(post, d.date))}</p></details>` : ''}
        <div class="acts">${acts.join('')}</div>
        <textarea data-date="${d.date}" placeholder="企画メモ（この端末に保存）" aria-label="企画メモ">${esc(plan[key(d.date)]?.memo || '')}</textarea>
      </div>
    </article>`;
  }
  $('list').innerHTML = html || '<p class="empty">この月の投稿はまだありません。</p>';
  $('jump').innerHTML = jump;
  $('count').textContent = list.length ? `準備OK・投稿済 ${ready}/${list.length}日` : '';
}

// IG は 12月IGプロンプトと同じ形（ig-prompt.js）、X はハブと同じ形
function promptFor(post, date) {
  const concept = visuals[date + '|' + src(sns)] || '';
  return sns === 'IG' ? igPrompt(R.english(post), concept) : R.imagePrompt(src(sns), post, concept);
}

function postFor(date) {
  const d = days().find((x) => x.date === date);
  return d && d.posts?.[src(sns)];
}

$('list').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-act]'); if (!b) return;
  const date = b.dataset.date, post = postFor(date); if (!post) return;
  if (b.dataset.act === 'en') copy(partsOf(post, date).map((p) => p.en).join('\n\n'), '英文をコピーしました');
  if (b.dataset.act === 'both') copy(R.copyPostText(post, date, src(sns)), '日英をコピーしました');
  if (b.dataset.act === 'img') copy(promptFor(post, date), '画像プロンプトをコピーしました');
});
$('list').addEventListener('change', (e) => {
  const t = e.target; if (!t.dataset.date) return;
  const k = key(t.dataset.date); plan[k] = plan[k] || {};
  if (t.matches('select')) { plan[k].st = t.value; savePlan(); render(); }
});
$('list').addEventListener('input', (e) => {
  const t = e.target; if (!t.matches('textarea')) return;
  const k = key(t.dataset.date); plan[k] = plan[k] || {}; plan[k].memo = t.value; savePlan();
});
document.querySelector('.tabs').addEventListener('click', (e) => {
  const b = e.target.closest('button[data-sns]'); if (!b) return;
  sns = b.dataset.sns; try { localStorage.setItem(STORE + '-sns', sns); } catch {} render();
});
$('month').addEventListener('change', render);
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
