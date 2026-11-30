/* YUYU 管理ページ（管理者だけ）。投稿ドラフトの md をサーバー（hibiki-sync の /yuyu/*、hibiki/worker/yuyu.js）に置き、
   そこから「📋 ○월 게시 목록」を読み出して投稿管理に出す。中身はリポジトリに置かない。画面の出しわけは見た目だけで、判定はサーバー。 */
import '/triathlon/login/auth.js?v=0.28';
const API = 'https://hibiki-sync.jaykim-can.workers.dev/yuyu/';
const gate = document.getElementById('gate'), body = document.getElementById('admin-body');
const MSG = { forbidden: '管理者の権限がありません', too_big: 'ファイルが大きすぎます（900KBまで）', login: 'ログインし直してください', bad: '読み込めない形です', origin: 'このページからは使えません' };
const err = e => MSG[e] || e || 'エラー';
let shown = null;

function esc(s) { return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function say(html) { gate.innerHTML = html; gate.hidden = false; body.hidden = true; }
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

function copyBtn(text) {
  const b = document.createElement('button'); b.type = 'button'; b.className = 'btn ghost small'; b.textContent = 'コピー';
  b.onclick = async () => {
    try { await navigator.clipboard.writeText(text); b.textContent = 'コピーしました'; }
    catch { b.textContent = '選んでコピーしてください'; }
    setTimeout(() => { b.textContent = 'コピー'; }, 1600);
  };
  return b;
}
function textBlock(label, text) {
  const wrap = document.createElement('div'); wrap.className = 'copy';
  const top = document.createElement('div'); top.className = 'copy-top';
  const l = document.createElement('span'); l.className = 'label'; l.textContent = label;
  top.append(l, copyBtn(text));
  const q = document.createElement('blockquote'); q.lang = 'en'; q.textContent = text;
  wrap.append(top, q); return wrap;
}

const SNS = [['x', 'X'], ['ig', 'Instagram'], ['fb', 'Facebook']];
let MD = '', MARKS = {};

function drawPosts() {
  const box = document.getElementById('posts'), head = document.getElementById('posts-head');
  box.replaceChildren();
  const { year, month, posts } = window.YuyuPosts.parsePosts(MD);
  if (!posts.length) { head.textContent = '投稿管理'; box.innerHTML = '<p class="note">登録した md に「📋 ○월 게시 목록」が見つかりません。</p>'; document.getElementById('posts-count').textContent = ''; return; }
  head.textContent = `投稿管理（${month}月 · ${posts.length}本）`;
  const now = new Date(); const today = (now.getMonth() + 1) * 100 + now.getDate();
  let full = 0;
  for (const p of posts) {
    const base = `${year}-${p.month}-${p.day}`, n = SNS.filter(([k]) => MARKS[`${base}:${k}`]).length, all = n === SNS.length; if (all) full++;
    const isToday = p.month * 100 + p.day === today;
    const card = document.createElement('article'); card.className = 'post' + (all ? ' done' : '') + (isToday ? ' today' : '');
    const top = document.createElement('div'); top.className = 'post-top';
    const h = document.createElement('h3'); h.textContent = `${p.month}/${p.day}（${DOW[p.dow] || p.dow}）`;
    const pills = document.createElement('span'); pills.className = 'pills';
    pills.innerHTML = `<span class="pill">${p.kind === 'art' ? '絵' : '写真'}</span>` + (p.star ? `<span class="pill wait">${esc(STAR[p.star] || p.star)}</span>` : '') + (isToday ? '<span class="pill ok">今日</span>' : '') + `<span class="pill${all ? ' ok' : ''}">予約 ${n}/${SNS.length}</span>`;
    top.append(h, pills);
    const res = document.createElement('div'); res.className = 'resv'; res.setAttribute('aria-label', `${p.month}/${p.day} の予約`);
    for (const [k, name] of SNS) {
      const key = `${base}:${k}`, on = !!MARKS[key];
      const b = document.createElement('button'); b.type = 'button'; b.className = 'btn small' + (on ? '' : ' ghost');
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.textContent = on ? `${name} 予約済み` : `${name} 予約した`;
      if (on) b.title = '予約: ' + new Date(MARKS[key]).toLocaleString('ja-JP') + '（押すと取り消し）';
      b.onclick = async () => {
        b.disabled = true;
        const o = await call('mark', { key, on: !on }).catch(() => ({ error: 'net' }));
        if (o.error) { b.disabled = false; b.textContent = err(o.error); return; }
        MARKS = o.marks; drawPosts();
      };
      res.append(b);
    }
    const img = document.createElement('p'); img.className = 'note img'; img.textContent = p.image;
    const files = document.createElement('ul'); files.className = 'files';
    for (const f of p.files) { const li = document.createElement('li'); li.textContent = f; files.append(li); }
    card.append(top, res, img, files);
    if (p.same) card.append(textBlock('X · Instagram · Facebook（同じ文）', p.ig || p.x));
    else { card.append(textBlock('X', p.x)); card.append(textBlock('Instagram · Facebook', p.ig)); }
    box.append(card);
  }
  document.getElementById('posts-count').textContent = `3つとも予約済み ${full} / ${posts.length}本。予約ボタンはサーバーに残るので、どの端末からでも同じ状態が見えます。`;
}

function drawDoc(d) {
  document.getElementById('doc-st').textContent = d ? `${d.title} · 更新 ${new Date(d.at).toLocaleString('ja-JP')}` : 'まだ登録されていません';
  document.getElementById('doc-full').textContent = d ? d.md : '';
  document.getElementById('doc-view').hidden = !d;
  MD = d ? d.md : '';
  if (d) drawPosts(); else { document.getElementById('posts-head').textContent = '投稿管理'; document.getElementById('posts').innerHTML = '<p class="note">下の「下書きを登録」で md を選ぶと、ここに出ます。</p>'; document.getElementById('posts-count').textContent = ''; }
}

document.getElementById('doc-file').addEventListener('change', async ev => {
  const f = ev.target.files[0]; if (!f) return;
  const note = document.getElementById('doc-note'); note.textContent = '登録しています…';
  try {
    const md = await f.text();
    const o = await call('put', { id: 'draft', md });
    if (o.error) { note.textContent = err(o.error); return; }
    note.textContent = '登録しました';
    drawDoc({ md, title: o.title, at: o.at });
  } catch { note.textContent = '登録できませんでした'; }
  finally { ev.target.value = ''; }
});

async function on(u) {
  if (!u) { shown = null; loginView('管理者だけが見られるページです。ログインしてください。'); return; }
  if (shown === u.email) return;
  say('<p>確認しています…</p>');
  try {
    const o = await call('doc', { id: 'draft' });
    if (o.error && o.error !== 'none') {
      say(`<p>${esc(u.email)}：${esc(err(o.error))}</p><button type="button" class="btn ghost" data-logout>別のアカウントでログイン</button>`);
      const lo = gate.querySelector('[data-logout]'); if (lo) lo.onclick = () => window.triLogout && window.triLogout();
      return;
    }
    shown = u.email;
    MARKS = o.marks || {};
    drawDoc(o.error ? null : o);
    gate.hidden = true; body.hidden = false;
  } catch { say('<p>サーバーにつながりませんでした。時間をおいて開き直してください。</p>'); }
}
document.addEventListener('tri-user', e => on(e.detail));
if (window.TRI_USER !== undefined) on(window.TRI_USER);
