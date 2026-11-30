/* YUYU 管理ページ（管理者だけ）。投稿ドラフトの md をサーバー（hibiki-sync の /yuyu/*、hibiki/worker/yuyu.js）に置き、
   そこから「📋 ○월 게시 목록」と「○월 스타일화 프롬프트」を読み出して、日付ごとの作業（画像 → X → Instagram → Facebook）に並べる。
   ページは2枚: /yuyu/admin/（入口と md の登録。#doc-file がある）と /yuyu/admin/posts/（投稿管理。#posts がある）。同じこのファイルで、ある要素だけ描く。
   中身はリポジトリに置かない。画面の出しわけは見た目だけで、判定はサーバー。
   サーバーに /yuyu/ がまだ無いとき（つながらない・知らない道）は「この端末だけ」で動く: md と予約完了はこのブラウザの localStorage。 */
import '/triathlon/login/auth.js?v=0.28';
const API = 'https://hibiki-sync.jaykim-can.workers.dev/yuyu/';
const gate = document.getElementById('gate'), body = document.getElementById('admin-body');
const MSG = { forbidden: '管理者の権限がありません', too_big: 'ファイルが大きすぎます（900KBまで）', login: 'ログインし直してください', bad: '読み込めない形です', origin: 'このページからは使えません', net: 'つながりませんでした' };
const DENY = ['forbidden', 'login', 'origin'];
const $ = id => document.getElementById(id);
const err = e => MSG[e] || e || 'エラー';
const LS_MD = 'yuyu-admin-md', LS_MARKS = 'yuyu-admin-marks';
let shown = null, LOCAL = false, MD = '', MARKS = {};
let sel = null;  // 投稿管理で選んでいる日（2026-12-4 の形）

function esc(s) { return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function say(html) { gate.innerHTML = html; gate.hidden = false; body.hidden = true; }
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function lsGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } }
async function call(action, data) {
  const tk = await window.triToken();
  const r = await fetch(API + action, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: JSON.stringify(data || {}) });
  return r.json().catch(() => ({ error: 'http' + r.status }));
}
function loginView(text) {
  say(`<p>${text}</p><button type="button" class="btn" data-login>Googleでログイン</button>`);
  gate.querySelector('[data-login]').onclick = () => window.triLogin('google').catch(() => loginView('ログインできませんでした。もう一度お試しください。'));
}
const DOW = { '일': '日', '월': '月', '화': '火', '수': '水', '목': '木', '금': '金', '토': '土' };
const STAR = { '절기': '節気', '연말': '年末', '명절': '祭日' };
const STYLE = { '구아슈': 'ガッシュ（不透明水彩）', '청화': '染付（青い顔料の磁器絵）', '목탄': '木炭', '리소그래프': 'リソグラフ', '파스텔': 'パステル', '색연필': '色鉛筆', '수채': '水彩', '유화': '油絵', '연필': '鉛筆', '목판화': '木版画', '수묵': '水墨', '자수': '刺繍', '점묘': '点描', '동판화': '銅版画' };
const styleName = s => STYLE[s.replace(/\(.*$/, '').replace(/화$/, '').trim()] || STYLE[s.replace(/\(.*$/, '').trim()] || s;

/* SNS ごとの「開く」先（予約の画面） */
const SNS = [
  { k: 'x', name: 'X', open: 'https://x.com/compose/post', openText: 'X を開く' },
  { k: 'ig', name: 'Instagram', open: 'https://business.facebook.com/latest/composer', openText: 'Meta で開く' },
  { k: 'fb', name: 'Facebook', open: 'https://business.facebook.com/latest/composer', openText: 'Meta で開く' },
];

function copyBtn(text, label = 'コピー') {
  const b = el('button', 'btn small', label); b.type = 'button';
  b.onclick = async () => {
    let ok = false;
    try { await navigator.clipboard.writeText(text); ok = true; }
    catch {
      const t = el('textarea'); t.value = text; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.append(t); t.select();
      try { ok = document.execCommand('copy'); } catch { ok = false; } t.remove();
    }
    b.textContent = ok ? 'コピーしました ✓' : 'コピーできません。下の文を選んでください';
    b.classList.toggle('ghost', ok);
    setTimeout(() => { b.textContent = label; b.classList.remove('ghost'); }, 1800);
  };
  return b;
}
function quote(text, lang = 'en') { const q = el('blockquote', null, text); q.lang = lang; return q; }

async function setMark(key, on) {
  if (LOCAL) {
    if (on) MARKS[key] = Date.now(); else delete MARKS[key];
    if (!lsSet(LS_MARKS, JSON.stringify(MARKS))) return 'このブラウザに保存できません';
    return null;
  }
  const o = await call('mark', { key, on }).catch(() => ({ error: 'net' }));
  if (o.error) return err(o.error);
  MARKS = o.marks || {}; return null;
}
const hm = t => { const d = new Date(t); return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };

function step(n, title) {
  const s = el('section', 'step'); const h = el('div', 'step-h');
  h.append(el('span', 'step-n', n), el('b', null, title)); s.append(h); return s;
}

const base1 = f => f.split('/').pop();
const pad = n => String(n).padStart(2, '0');
// PC の画像フォルダ（ピクチャ\YUYU_KANNONDO\YUYU_<月>월_게시용\<MMDD>_…）
const pcDir = p => `ピクチャ\\YUYU_KANNONDO\\YUYU_${p.month}월_게시용\\ の「${pad(p.month)}${pad(p.day)}_」ではじまるフォルダ`;

// 写真をそのまま使う日の案内（プロンプト欄に出す）。md の「- 이미지:」行から読む
function photoGuide(p) {
  const lines = ['写真をそのまま投稿（画像の生成はなし）'];
  const files = p.files.map(base1);
  const many = p.image.match(/(\d+)\s*장/);
  if (many && files.length > 1) lines.push(`写真 ${files.length} 枚を、この順で1つの投稿に: ` + files.map((f, i) => `${i + 1}. ${f}`).join('  '));
  else if (/또는/.test(p.image) && files.length === 2) lines.push(`${files[0]} か ${files[1]} のどちらか1枚（前に使っていない方）。PC のフォルダでは 候補A・候補B`);
  else if (files.length) lines.push(`使う写真: ${files.join('、')}`);
  const memo = many ? '' : (p.image.match(/^📸[^(]*\(([^)]*)\)/) || [])[1];
  if (/잘라내|크롭|자르/.test(p.image)) lines.push('⚠ 投稿の前に切り取りが必要（下の md のメモ）');
  if (memo) lines.push(`md のメモ: ${memo}`);
  lines.push(`PC: ${pcDir(p)}`);
  return lines.join('\n');
}

function imageStep(p) {
  const s = step('1', p.kind === 'art' ? '画像を作る' : '画像（写真をそのまま）');
  const h = el('span', 'label', 'プロンプト'); s.append(h);
  if (p.prompt) {
    const pr = p.prompt;
    s.append(el('p', 'step-sub', `${styleName(pr.style)} · 原本 ${pr.source}${pr.note ? `（${pr.note}）` : ''}`));
    const row = el('div', 'acts');
    row.append(copyBtn(pr.text, 'プロンプトをコピー'));
    const g = el('a', 'btn ghost small', 'ChatGPT'); g.href = 'https://chatgpt.com/'; g.target = '_blank'; g.rel = 'noopener';
    const gm = el('a', 'btn ghost small', 'Gemini'); gm.href = 'https://gemini.google.com/app'; gm.target = '_blank'; gm.rel = 'noopener';
    row.append(g, gm); s.append(row);
    s.append(el('p', 'note', '原本の写真を添付してから、プロンプトを貼る'));
    const more = el('details', 'more-info'); more.append(el('summary', null, 'プロンプトの全文と注意'));
    more.append(quote(pr.text), el('p', 'note', `本文の「Rendered from our own photograph.」は消さない。原本は PC: ${pcDir(p)}` + (pr.from ? `。プロンプトは md の ${pr.from}` : '')));
    s.append(more);
  } else if (p.kind === 'art') {
    s.append(el('p', 'note', 'この日のプロンプトが md に見つかりません（「○월 스타일화 프롬프트」の節）。'));
  } else {
    const g = el('div', 'guide', photoGuide(p)); g.lang = 'ja'; s.append(g);
  }
  const det = el('details', 'more-info'); det.append(el('summary', null, 'md の画像の行'));
  det.append(el('p', 'note img', p.image));
  if (p.files.length) { const ul = el('ul', 'files'); for (const f of p.files) ul.append(el('li', null, f)); det.append(ul); }
  s.append(det);
  return s;
}

function snsStep(i, sn, text, prevText, key) {
  const on = !!MARKS[key];
  const s = step(String(i), sn.name); s.classList.toggle('booked', on);
  const row = el('div', 'acts');
  row.append(copyBtn(text));
  const a = el('a', 'btn ghost small', sn.openText); a.href = sn.open; a.target = '_blank'; a.rel = 'noopener'; row.append(a);
  const b = el('button', 'btn small book' + (on ? ' on' : ' ghost'), on ? `✓ 予約完了 ${hm(MARKS[key])}` : '予約完了にする'); b.type = 'button';
  b.setAttribute('aria-pressed', on ? 'true' : 'false');
  if (on) b.title = '押すと取り消し';
  b.onclick = async () => {
    b.disabled = true;
    const e = await setMark(key, !on);
    if (e) { b.disabled = false; b.textContent = e; return; }
    drawPosts();
  };
  row.append(b); s.append(row);
  if (text === prevText) s.append(el('p', 'note same', 'ひとつ前と同じ文'));
  else s.append(quote(text));
  return s;
}

function summary(year, posts) {
  if (!posts.length) return MD ? 'md に投稿の一覧が見つかりません' : 'まだ md が登録されていません（下で登録）';
  const done = p => SNS.every(s => MARKS[`${year}-${p.month}-${p.day}:${s.k}`]);
  const next = posts.find(p => !done(p)), n = posts.filter(done).length;
  return `${posts[0].month}月 ${posts.length}本 · 3つとも予約済み ${n}本` + (next ? ` · 次は ${next.month}/${next.day}（${DOW[next.dow] || next.dow}）` : ' · すべて予約完了');
}

function drawPosts() {
  const box = $('posts'), head = $('posts-head'), count = $('posts-count'), sum = $('hub-sum');
  const { year, month, posts } = window.YuyuPosts.parsePosts(MD);
  if (sum) sum.textContent = summary(year, posts);
  if (!box) return;
  box.replaceChildren();
  if (!posts.length) {
    // md がまだ無い（この端末モードでこのブラウザに未登録、など）ときも、カレンダーの枠と登録ボタンを出す
    head.textContent = '日付ごとの投稿'; count.textContent = '';
    const msg = el('div', 'gate need-md');
    msg.innerHTML = MD ? '<p>登録した md に「📋 ○월 게시 목록」が見つかりません。別の md を選んでください。</p>'
      : `<p><b>投稿の下書き（md）がまだこの${LOCAL ? 'ブラウザ' : 'サーバー'}にありません。</b>md を選ぶと、投稿日が並びます。</p>`;
    const pick = el('button', 'btn', '下書きの md を選ぶ'); pick.type = 'button';
    pick.onclick = () => $('doc-file').click();
    msg.append(pick);
    box.append(msg);
    return;
  }
  head.textContent = `日付ごとの投稿（${month}月 · ${posts.length}本）`;
  const now = new Date(), today = (now.getMonth() + 1) * 100 + now.getDate();
  const base = p => `${year}-${p.month}-${p.day}`;
  const doneN = p => SNS.filter(s => MARKS[`${base(p)}:${s.k}`]).length;
  const next = posts.find(p => doneN(p) < SNS.length);
  // 選んだ日: URL の #12-4 → 前に選んだ日 → 次にやる日 → 最初の日
  const fromHash = posts.find(p => location.hash === `#${p.month}-${p.day}`);
  let cur = fromHash || posts.find(p => base(p) === sel) || next || posts[0];
  sel = base(cur);
  const marks = posts.reduce((a, p) => a + doneN(p), 0), full = posts.filter(p => doneN(p) === SNS.length).length;
  count.textContent = `予約完了 ${marks} / ${posts.length * SNS.length}（3つとも済んだ日 ${full} / ${posts.length}）` + (next ? `。次は ${next.month}/${next.day}（${DOW[next.dow] || next.dow}）` : '。今月はすべて予約完了');

  // 投稿日の一覧（月に10本ほどなので、カレンダーでなく日付のボタンを並べる）。X・I・F の丸が予約の状態
  const list = el('div', 'days'); list.setAttribute('aria-label', '投稿日');
  for (const p of posts) {
    const n = doneN(p), all = n === SNS.length, isToday = p.month * 100 + p.day === today;
    const c = el('button', 'day-b' + (all ? ' done' : '') + (p === next ? ' next' : '') + (p === cur ? ' sel' : '') + (isToday ? ' today' : ''));
    c.type = 'button'; c.setAttribute('aria-pressed', p === cur ? 'true' : 'false');
    c.setAttribute('aria-label', `${p.month}/${p.day} ${p.kind === 'art' ? '絵' : '写真'} 予約 ${n}/${SNS.length}`);
    c.append(el('b', null, `${p.month}/${p.day}`), el('span', 'day-w', `${DOW[p.dow] || p.dow} · ${p.kind === 'art' ? '絵' : '写真'}`));
    const dots = el('span', 'dots'); for (const s of SNS) dots.append(el('i', MARKS[`${base(p)}:${s.k}`] ? 'on' : '', s.name[0]));
    c.append(dots);
    c.onclick = () => { sel = base(p); history.replaceState(null, '', `#${p.month}-${p.day}`); drawPosts(); $('day').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    list.append(c);
  }
  box.append(list);

  // 選んだ日の作業
  const p = cur, n = doneN(p), all = n === SNS.length, id = base(p), i = posts.indexOf(p);
  const card = el('section', 'post day' + (all ? ' done-day' : '') + (p === next ? ' next' : '')); card.id = 'day';
  const top = el('div', 'post-top');
  const prev = el('button', 'btn ghost small', '← 前の日'); prev.type = 'button'; prev.disabled = i === 0;
  const nxt = el('button', 'btn ghost small', '次の日 →'); nxt.type = 'button'; nxt.disabled = i === posts.length - 1;
  const go = (q, scroll) => { sel = base(q); history.replaceState(null, '', `#${q.month}-${q.day}`); drawPosts(); if (scroll) $('day').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  prev.onclick = () => go(posts[i - 1]); nxt.onclick = () => go(posts[i + 1]);
  top.append(el('h3', null, `${p.month}/${p.day}（${DOW[p.dow] || p.dow}）`));
  const pills = el('span', 'pills');
  pills.innerHTML = (p === next ? '<span class="pill wait">次はこれ</span>' : '') + (p.month * 100 + p.day === today ? '<span class="pill ok">今日</span>' : '')
    + `<span class="pill">${p.kind === 'art' ? '絵 · ' + esc(p.prompt ? styleName(p.prompt.style).replace(/（.*$/, '') : '') : '写真'}</span>`
    + (p.star ? `<span class="pill wait">${esc(STAR[p.star] || p.star)}</span>` : '')
    + `<span class="pill${all ? ' ok' : ''}">予約 ${n}/${SNS.length}${all ? ' ✓' : ''}</span>`;
  const nav = el('span', 'day-nav'); nav.append(prev, nxt);
  top.append(pills, nav);
  card.append(top);
  const inner = el('div', 'post-in');
  inner.append(imageStep(p));
  const texts = { x: p.same ? (p.ig || p.x) : p.x, ig: p.ig, fb: p.ig };
  let before = null;
  SNS.forEach((sn, k) => { inner.append(snsStep(k + 2, sn, texts[sn.k], before, `${id}:${sn.k}`)); before = texts[sn.k]; });
  if (all && p !== next && next) {
    const go2 = el('button', 'btn', `この日は完了。次にやる日（${next.month}/${next.day}）へ →`); go2.type = 'button'; go2.onclick = () => go(next, true);
    inner.append(go2);
  }
  card.append(inner);
  box.append(card);
}

function drawDoc(d) {
  if ($('doc-st')) {
    $('doc-st').textContent = d ? `${d.title || '投稿ドラフト'} · 更新 ${new Date(d.at).toLocaleString('ja-JP')}${LOCAL ? '（この端末）' : ''}` : 'まだ登録されていません';
    if ($('doc-full')) $('doc-full').textContent = d ? d.md : '';
    if ($('doc-view')) $('doc-view').hidden = !d;
  }
  MD = d ? d.md : '';
  drawPosts();
}
const titleOf = md => ((md.match(/^#\s+(.+)$/m) || [])[1] || '投稿ドラフト').trim().slice(0, 120);

for (const b of document.querySelectorAll('[data-copy]')) {
  const q = b.closest('.copyable').querySelector('blockquote');
  b.replaceWith(copyBtn(q.textContent));
}

if ($('doc-file')) $('doc-file').addEventListener('change', async ev => {
  const f = ev.target.files[0]; if (!f) return;
  const note = $('doc-note') || {}; note.textContent = '登録しています…';
  try {
    const md = await f.text();
    if (LOCAL) {
      const d = { md, title: titleOf(md), at: Date.now() };
      if (!lsSet(LS_MD, JSON.stringify(d))) { note.textContent = 'このブラウザに保存できませんでした'; return; }
      note.textContent = 'この端末に登録しました'; drawDoc(d); return;
    }
    const o = await call('put', { id: 'draft', md });
    if (o.error) { note.textContent = err(o.error); return; }
    note.textContent = '登録しました';
    drawDoc({ md, title: o.title, at: o.at });
  } catch { note.textContent = '登録できませんでした'; }
  finally { ev.target.value = ''; }
});

function goLocal() {
  LOCAL = true;
  try { MARKS = JSON.parse(lsGet(LS_MARKS) || '{}') || {}; } catch { MARKS = {}; }
  let d = null; try { d = JSON.parse(lsGet(LS_MD) || 'null'); } catch { d = null; }
  const m = $('mode') || {};
  m.textContent = 'この端末だけで使っています（md と予約完了はこのブラウザに保存）';
  m.title = 'サーバーの準備がまだのため。ほかの端末には出ません。';
  m.hidden = false;
  drawDoc(d && d.md ? d : null);
  gate.hidden = true; body.hidden = false;
}

async function on(u) {
  if (!u) { shown = null; loginView('管理者だけが見られるページです。ログインしてください。'); return; }
  if (shown === u.email) return;
  say('<p>確認しています…</p>');
  let o;
  try { o = await call('doc', { id: 'draft' }); } catch { o = { error: 'net' }; }
  if (o.error && DENY.includes(o.error)) {
    say(`<p>${esc(u.email)}：${esc(err(o.error))}</p><button type="button" class="btn ghost" data-logout>別のアカウントでログイン</button>`);
    const lo = gate.querySelector('[data-logout]'); if (lo) lo.onclick = () => window.triLogout && window.triLogout();
    return;
  }
  shown = u.email;
  if (o.error && o.error !== 'none') { goLocal(); return; }
  LOCAL = false; if ($('mode')) $('mode').hidden = true;
  MARKS = o.marks || {};
  drawDoc(o.error ? null : o);
  gate.hidden = true; body.hidden = false;
}
document.addEventListener('tri-user', e => on(e.detail));
if (window.TRI_USER !== undefined) on(window.TRI_USER);
