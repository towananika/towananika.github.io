/* YUYU 管理ページ（管理者だけ）。サーバーは使わない（2026-11-30 指定）。
   投稿の中身はサイトに入っている md（admin/data/YYYY-MM.md → tools/build.py が posts-data.js の window.YUYU_MDS に入れる）。
   そこから「📋 ○월 게시 목록」と「○월 스타일화 프롬프트」を読み出して、日付ごとの作業（画像 → X → Meta）に並べる。
   投稿の追加・編集・削除はこのブラウザ（localStorage）に残し、「md を書き出す」でテンプレートの形の md にして渡す。
   ページは3枚（/yuyu/admin/、posts/、accounts/）。同じこのファイルで、ページにある要素だけ描く。
   ログインは見た目のためだけ。中身は公開リポジトリにあるので、公開してよいことだけを入れる。 */
import '/triathlon/login/auth.js?v=0.28';
const gate = document.getElementById('gate'), body = document.getElementById('admin-body');
const $ = id => document.getElementById(id);
const LS_MD = 'yuyu-admin-md', LS_MARKS = 'yuyu-admin-marks';
const BOOK = (() => { try { return (lsGet('remitech-chore-api') || 'https://remitech-chores.jaykim-can.workers.dev/chores').replace(/\/chores.*$/, '/book'); } catch { return 'https://remitech-chores.jaykim-can.workers.dev/book'; } })();
const SITE = (window.YUYU_MDS || []).slice(-1)[0] || null;   // サイトに入っている md（いちばん新しい月）
// サイトの md の版（中身から作る印）。編集を始めたときの版と違えば、サイトの方が新しい
const ver = t => { let h = 0; for (let i = 0; i < t.length; i++) h = (h * 31 + t.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };
const SITE_V = SITE ? `${SITE.name}:${ver(SITE.md)}` : '';
let shown = null, MD = '', MARKS = {}, EDITED = null;  // EDITED: このブラウザで編集した md（{ md, at, base }）
let sel = null;  // 投稿管理で選んでいる日（2026-12-4 の形）
let editing = null;  // 編集中の投稿（'new' か 2026-12-4 の形）
let askDel = false;

function esc(s) { return String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }
function say(html) { gate.innerHTML = html; gate.hidden = false; body.hidden = true; }
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function btn(text, cls, onclick) { const b = el('button', cls || 'btn small', text); b.type = 'button'; if (onclick) b.onclick = onclick; return b; }
function lsGet(k) { try { return localStorage.getItem(k); } catch { return null; } }
function lsSet(k, v) { try { localStorage.setItem(k, v); return true; } catch { return false; } }
function lsDel(k) { try { localStorage.removeItem(k); } catch { /* なにもしない */ } }
function loginView(text) {
  say(`<p>${text}</p><button type="button" class="btn" data-login>Googleでログイン</button>`);
  gate.querySelector('[data-login]').onclick = () => window.triLogin('google').catch(() => loginView('ログインできませんでした。もう一度お試しください。'));
}
const DOW = { '일': '日', '월': '月', '화': '火', '수': '水', '목': '木', '금': '金', '토': '土' };
const STYLE = { '편집': '写真の編集', '생성': '新しく作る', '구아슈': 'ガッシュ（不透明水彩）', '청화': '染付（青い顔料の磁器絵）', '목탄': '木炭', '리소그래프': 'リソグラフ', '파스텔': 'パステル', '색연필': '色鉛筆', '수채': '水彩', '유화': '油絵', '연필': '鉛筆', '목판화': '木版画', '수묵': '水墨', '자수': '刺繍', '점묘': '点描', '동판화': '銅版画' };
const styleName = s => STYLE[s.replace(/\(.*$/, '').replace(/화$/, '').trim()] || STYLE[s.replace(/\(.*$/, '').trim()] || s;

/* 予約の単位。Instagram と Facebook は Meta で同時に予約するので1つ（2026-11-30 指定）。
   サーバーの印は前と同じく x・ig・fb ごと（Meta の「予約完了」で ig と fb の両方を付ける） */
const SNS = [
  { k: 'x', name: 'X', dot: 'X', keys: ['x'] },
  { k: 'meta', name: 'Instagram · Facebook', dot: 'M', keys: ['ig', 'fb'] },
];
const isOn = (id, sn) => sn.keys.every(k => MARKS[`${id}:${k}`]);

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
  if (on) MARKS[key] = Date.now(); else delete MARKS[key];
  if (!lsSet(LS_MARKS, JSON.stringify(MARKS))) return 'このブラウザに保存できません';
  return null;
}
function padDate(id) {
  const [y, m, d] = id.split('-');
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}
function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
async function syncBookMark(id, sn, on) {
  const tk = window.triToken ? await window.triToken().catch(() => null) : null;
  if (!tk) return;
  const date = padDate(id), pfs = sn.k === 'x' ? ['X'] : ['IG', 'FB'];
  const post = body => fetch(BOOK, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + tk }, body: JSON.stringify(body) }).catch(() => null);
  await Promise.all([
    ...pfs.map(pf => post({ kind: 's', key: `yuyu|${date}|${pf}|09:00`, value: { scheduled: on, reply: false, replyAt: '', status: '', skip: false } })),
    post({ kind: 'm', key: `ok|yuyu|${date}|${pfs[0]}|09:00`, value: on ? `owner:${todayIso()}` : '' })
  ]);
}
async function pullBookMarks() {
  try {
    const { book: bk } = await (await import('/remitech/owner/book-read.js?v=1')).readBook();
    if (!bk) return;
    const slots = (bk && bk.slots) || {};
    const { year, posts } = window.YuyuPosts.parsePosts(MD);
    let changed = false;
    for (const p of posts) {
      const id = `${year}-${p.month}-${p.day}`, date = padDate(id);
      const sx = slots[`yuyu|${date}|X|09:00`];
      if (sx) {
        const on = !!(sx.scheduled || sx.posted);
        if (on && !MARKS[`${id}:x`]) { MARKS[`${id}:x`] = Date.now(); changed = true; }
        else if (!on && MARKS[`${id}:x`]) { delete MARKS[`${id}:x`]; changed = true; }
      }
      const sig = slots[`yuyu|${date}|IG|09:00`], sfb = slots[`yuyu|${date}|FB|09:00`];
      if (sig || sfb) {
        const on = !!(sig && (sig.scheduled || sig.posted) && sfb && (sfb.scheduled || sfb.posted));
        for (const k of ['ig', 'fb']) {
          if (on && !MARKS[`${id}:${k}`]) { MARKS[`${id}:${k}`] = Date.now(); changed = true; }
          else if (!on && MARKS[`${id}:${k}`]) { delete MARKS[`${id}:${k}`]; changed = true; }
        }
      }
    }
    if (changed) { lsSet(LS_MARKS, JSON.stringify(MARKS)); drawPosts(); }
  } catch { /* オフライン時はローカルのまま */ }
}
const hm = t => { const d = new Date(t); return `${d.getMonth() + 1}/${d.getDate()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };

function step(n, title) {
  const s = el('section', 'step'); const h = el('div', 'step-h');
  h.append(el('span', 'step-n', n), el('b', null, title)); s.append(h); return s;
}

// 予約の時刻（md は韓国時間）。カンボジアは2時間前
const hhmm = t => { const m = String(t || '09:00').match(/^(\d{1,2}):(\d{2})$/) || [0, 9, '00']; return [+m[1], m[2]]; };
const kst = p => { const [h, m] = hhmm(p.time); return `${h}:${m}`; };
const base1 = f => f.split('/').pop();
const pad = n => String(n).padStart(2, '0');
// PC の画像フォルダ（ピクチャ\YUYU_KANNONDO\YUYU_<月>월_게시용\<MMDD>_…）
const pcDir = p => `ピクチャ\\YUYU_KANNONDO\\YUYU_${p.month}월_게시용\\ の「${pad(p.month)}${pad(p.day)}_」ではじまるフォルダ`;

// 画像の作業（md の「- 이미지:」行とプロンプトから）。task は1行の見出し、main は見える行、more は「詳しく」の中
function imageWork(p) {
  const files = p.files.map(base1), pr = p.prompt;
  const many = p.image.match(/(\d+)\s*장/), or = /또는/.test(p.image) && files.length === 2;
  const crop = /잘라내|크롭|자르|切り取/.test(p.image);
  const used = (p.image.match(/(\d{1,2}\/\d{1,2})에\s*안\s*쓴/) || [])[1];
  const memo = many ? '' : (p.image.match(/^📸[^(]*\(([^)]*)\)/) || [])[1];
  let task, main = [], more = [], steps = [];
  const person = pr && /사람/.test(pr.note);
  // 切り取りは AI にさせない（写真が変わってしまう）。Windows のフォトで手で正方形にする
  const SQ = 'Windows の「フォト」で開く →「画像の編集」→ トリミング → 縦横比「正方形」';
  if (p.kind === 'art') {
    task = pr && pr.source === '-' ? '画像を新しく作る' : `絵にする（${pr ? styleName(pr.style).replace(/（.*$/, '') : '画風は md'}）`;
    if (pr && (!pr.source || pr.source === '-')) steps.push('1. ChatGPT か Gemini に下のプロンプトを貼る（写真は添付しない）', '2. できた画像に車・人・文字が無いか、正方形か確かめる');
    else if (pr) steps.push(`1. 原本 ${pr.source} を ${SQ}${person ? '。人が入らない位置に枠を動かす' : ''} → 保存`, '2. 切り取った画像を添付して、下のプロンプトを貼る', '3. できた絵が元の写真と同じ構図か確かめる');
    more.push('本文の「Rendered from our own photograph.」は消さない');
  } else if (crop) {
    task = '写真を切り取る（AI は使わない）';
    const done = files.find(f => /_square\.(jpe?g|png)$/i.test(f));
    if (done) steps.push(`切り取り済みの ${done} をそのまま使う（正方形 1080 × 1080）`, `自分で切るときは: ${files[0]} を ${SQ} → ${memo ? memo.replace(/^.*—\s*/, '') : '不要なものが入らない位置'} → 保存`);
    else steps.push(`1. ${files[0] || '写真'} を ${SQ}`, `2. ${memo ? memo.replace(/^.*—\s*/, '') : '不要なものが入らないように切り取る'}（枠を動かす）→ 保存`);
  } else if (pr) {
    task = '写真を編集する';
    const input = files.find(f => /_input\.(jpe?g|png)$/i.test(f));
    steps.push(`1. ${input || files[0] || '原本'} を添付する${input ? '（投稿の形に切り取ってある）' : ''}`, '2. 下のプロンプトを貼る', '3. できた画像で、消すもの以外が変わっていないか確かめる');
    more.push('できた画像で、ほかのところが変わっていないか確かめる');
  } else if (many && files.length > 1) {
    task = `写真 ${files.length} 枚をこの順で`;
    main.push(files.map((f, i) => `${i + 1}. ${f}`).join('\n'));
  } else if (or) {
    task = '2枚から1枚を選ぶ';
    main.push(`${files[0]} か ${files[1]}`, used ? `${used} に投稿していない方（PC では 候補A・候補B）` : '前に使っていない方（PC では 候補A・候補B）');
  } else {
    task = '写真をそのまま';
    if (files.length) main.push(`写真: ${files.join('、')}`);
  }
  if (person) main.push('⚠ 原本に人が写っている。切り取りで外してから絵にする');
  if (pr) more.unshift('原本の写真を添付してから、プロンプトを貼る。仕上がりは正方形 1080 × 1080');
  more.push(`PC: ${pcDir(p)}`);
  if (memo) more.push(`md のメモ: ${memo}`);
  if (pr && pr.from) more.push(`プロンプトは md の ${pr.from}`);
  more.push(`md の画像の行: ${p.image}`);
  return { task, main, more, steps };
}

function head2(n, title, sub) {
  const s = el('section', 'step'); const h = el('div', 'step-h');
  h.append(el('span', 'step-n', n), el('b', null, title));
  if (sub) h.append(el('span', 'step-sub', sub));
  s.append(h); return [s, h];
}

function imageStep(p) {
  const w = imageWork(p);
  const [s] = head2('1', '画像', w.task);
  if (w.steps.length) s.append(el('div', 'work steps', w.steps.join('\n')));
  if (p.prompt) {
    const row = el('div', 'acts');
    const cp = copyBtn(p.prompt.text, '📋 プロンプトをコピー'); cp.className = 'btn copy-prompt'; row.append(cp);
    s.append(row);
    const q = quote(p.prompt.text); q.className = 'prompt'; s.append(q);
  } else if (p.kind === 'art') s.append(el('p', 'note', 'この日のプロンプトが md にありません'));
  if (w.main.length) { const m = el('div', 'work', w.main.join('\n')); s.append(m); }
  s.append(el('div', 'note work-more', `PC: ${pcDir(p)}`));
  return s;
}

function snsStep(i, sn, text, prevText, id) {
  const on = isOn(id, sn);
  const [s, h] = head2(on ? '✓' : String(i), sn.name); s.classList.toggle('booked', on);
  // 済んだかどうかは、見出しの横の大きな札でひと目で分かるように（色と文字の両方）
  h.append(el('span', 'state' + (on ? ' ok' : ''), on ? '✓ 予約済み' : 'まだ予約していない'));
  const row = el('div', 'acts');
  const cp = copyBtn(text, '文をコピー'); if (on) cp.classList.add('ghost'); row.append(cp);
  const b = el('button', on ? 'link-b book on' : 'btn ghost book', on ? `${hm(MARKS[`${id}:${sn.keys[0]}`])} に記録 · 取り消す` : '予約したら押す ✓'); b.type = 'button';
  b.setAttribute('aria-pressed', on ? 'true' : 'false');
  b.onclick = async () => {
    b.disabled = true;
    for (const k of sn.keys) {
      const e = await setMark(`${id}:${k}`, !on);
      if (e) { b.disabled = false; b.textContent = e; return; }
    }
    await syncBookMark(id, sn, !on);
    drawPosts();
  };
  row.append(b); s.append(row);
  if (text === prevText) s.append(el('p', 'note same', 'X と同じ文'));
  else s.append(quote(text));
  return s;
}

function summary(year, posts) {
  if (!posts.length) return '投稿がまだありません';
  const done = p => SNS.every(s => isOn(`${year}-${p.month}-${p.day}`, s));
  const next = posts.find(p => !done(p)), n = posts.filter(done).length;
  return `${posts[0].month}月 ${posts.length}本 · 予約済み ${n}/${posts.length}本` + (next ? ` · 次は ${next.month}/${next.day}（${DOW[next.dow] || next.dow}）${kst(next)}` : ' · すべて予約完了');
}

function drawPosts() {
  const box = $('posts'), head = $('posts-head'), count = $('posts-count'), sum = $('hub-sum');
  const { year, month, posts } = window.YuyuPosts.parsePosts(MD);
  if (sum) sum.textContent = summary(year, posts);
  if (!box) return;
  box.replaceChildren();
  if (!posts.length) {
    head.textContent = '日付ごとの投稿'; count.textContent = '';
    if (editing) { box.append(editor(null)); return; }
    const msg = el('div', 'gate need-md');
    msg.innerHTML = MD ? '<p>md に「📋 ○월 게시 목록」が見つかりません。</p>' : '<p><b>投稿がまだありません。</b>「＋ 投稿を追加」か、テンプレートを読み込んでください。</p>';
    const row = el('div', 'acts');
    row.append(btn('＋ 投稿を追加', 'btn', () => { editing = 'new'; drawPosts(); }), btn('md を読み込む', 'btn ghost', () => $('doc-file').click()));
    msg.append(row); box.append(msg);
    return;
  }
  head.textContent = `${month}月の投稿（${posts.length}本）`;
  const now = new Date(), today = (now.getMonth() + 1) * 100 + now.getDate();
  const base = p => `${year}-${p.month}-${p.day}`;
  const doneN = p => SNS.filter(s => isOn(base(p), s)).length;
  const next = posts.find(p => doneN(p) < SNS.length);
  // 選んだ日: URL の #12-4 → 前に選んだ日 → 次にやる日 → 最初の日
  const fromHash = posts.find(p => location.hash === `#${p.month}-${p.day}`);
  let cur = fromHash || posts.find(p => base(p) === sel) || next || posts[0];
  sel = base(cur);
  count.textContent = summary(year, posts).replace(/^\d+月 \d+本 · /, '');

  // 投稿日の一覧（月に10本ほどなので、カレンダーでなく日付のボタンを並べる）。X・I・F の丸が予約の状態
  const list = el('div', 'days'); list.setAttribute('aria-label', '投稿日');
  for (const p of posts) {
    const n = doneN(p), all = n === SNS.length, isToday = p.month * 100 + p.day === today;
    const c = el('button', 'day-b' + (all ? ' done' : '') + (p === next ? ' next' : '') + (p === cur ? ' sel' : '') + (isToday ? ' today' : ''));
    c.type = 'button'; c.setAttribute('aria-pressed', p === cur ? 'true' : 'false');
    c.setAttribute('aria-label', `${p.month}/${p.day}${isToday ? '（今日）' : ''} ${all ? '予約済み' : SNS.map(s => `${s.name} ${isOn(base(p), s) ? '予約済み' : 'まだ'}`).join('、')}${p === next ? '、次にやる日' : ''}`);
    const wk = el('span', 'day-w', DOW[p.dow] || p.dow);
    if (p === next) wk.append(el('span', 'day-tag', '次'));
    const top = el('span', 'day-top'); top.append(el('b', null, `${p.month}/${p.day}`), wk);
    c.append(top);
    // 状態は色だけでなく文字で: 全部済みは「✓ 済」、途中は「X✓ M」、次にやる日は「次」
    if (all) c.append(el('span', 'day-st ok', '✓ 予約済'));
    else {
      const dots = el('span', 'dots'); for (const s of SNS) { const o = isOn(base(p), s); dots.append(el('i', o ? 'on' : '', s.dot + (o ? '✓' : ''))); }
      c.append(dots);
    }
    c.onclick = () => { editing = null; askDel = false; sel = base(p); history.replaceState(null, '', `#${p.month}-${p.day}`); drawPosts(); $('day').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
    list.append(c);
  }
  box.append(list);
  if (editing) { box.append(editor(editing === 'new' ? null : cur)); return; }

  // 選んだ日の作業
  const p = cur, n = doneN(p), all = n === SNS.length, id = base(p), i = posts.indexOf(p);
  const card = el('section', 'post day' + (all ? ' done-day' : '') + (p === next ? ' next' : '')); card.id = 'day';
  const go = (q, scroll) => { sel = base(q); history.replaceState(null, '', `#${q.month}-${q.day}`); drawPosts(); if (scroll) $('day').scrollIntoView({ behavior: 'smooth', block: 'start' }); };
  const top = el('div', 'post-top');
  const t = el('div', 'day-title');
  t.append(el('h3', null, `${p.month}/${p.day}（${DOW[p.dow] || p.dow}）`), el('span', 'day-time', `${kst(p)} 予約`));
  if (all) t.append(el('span', 'pill ok', '✓ すべて予約済み'));
  else if (p === next) t.append(el('span', 'pill wait', '次にやる日'));
  top.append(t);
  card.append(top);
  if (all) card.append(el('p', 'done-banner', '✓ この日は X・Instagram・Facebook とも予約済み。やることはありません'));
  const inner = el('div', 'post-in');
  inner.append(imageStep(p));
  const texts = { x: p.same ? (p.ig || p.x) : p.x, meta: p.ig };
  let before = null;
  SNS.forEach((sn, k) => { inner.append(snsStep(k + 2, sn, texts[sn.k], before, id)); before = texts[sn.k]; });
  const ed = el('div', 'edit-row');
  if (!askDel) ed.append(btn('この投稿を編集', 'link-b', () => { editing = id; askDel = false; drawPosts(); }), btn('削除', 'link-b danger', () => { askDel = true; drawPosts(); }));
  else ed.append(el('span', 'note', `${p.month}/${p.day} の投稿を消しますか？`), btn('削除する', 'btn small danger', () => { askDel = false; removePost(p); }), btn('やめる', 'btn ghost small', () => { askDel = false; drawPosts(); }));
  card.append(inner);
  // 前の日・次の日。この日が済んだら、次にやる日へのボタンを大きく出す
  const nav = el('nav', 'day-nav'); nav.setAttribute('aria-label', '前の日・次の日');
  const prev = posts[i - 1], nxt = posts[i + 1];
  const lab = q => `${q.month}/${q.day}（${DOW[q.dow] || q.dow}）`;
  nav.append(prev ? btn(`← ${lab(prev)}`, 'btn ghost', () => go(prev, true)) : el('span'));
  if (all && next && next !== p) nav.append(btn(`次にやる日 ${lab(next)} →`, 'btn', () => go(next, true)));
  else nav.append(nxt ? btn(`${lab(nxt)} →`, 'btn ghost', () => go(nxt, true)) : el('span'));
  card.append(nav, ed);
  box.append(card);
}

/* ---------- 投稿の追加・編集・削除（このブラウザに残す） ---------- */
const FOOT = '\n\nMay your day be a peaceful one.\n#yuyukannondo';
const data = () => window.YuyuPosts.parsePosts(MD);
const ymOf = d => d.month ? { y: d.year, m: +d.month } : (() => { const t = new Date(); t.setMonth(t.getMonth() + 1); return { y: t.getFullYear(), m: t.getMonth() + 1 }; })();
function save(d, note) {
  const { y, m } = ymOf(d);
  const md = window.YuyuPosts.toMd({ year: y, month: m, posts: d.posts });
  EDITED = { md, at: Date.now(), base: SITE_V };
  if (!lsSet(LS_MD, JSON.stringify(EDITED))) { if ($('doc-note')) $('doc-note').textContent = 'このブラウザに保存できませんでした'; }
  else if ($('doc-note')) $('doc-note').textContent = note || '';
  MD = md; drawDoc();
}
function removePost(p) {
  const d = data();
  d.posts = d.posts.filter(q => !(q.month === p.month && q.day === p.day));
  sel = null; history.replaceState(null, '', location.pathname);
  save(d, `${p.month}/${p.day} を削除しました（このブラウザ）`);
}
function field(label, input, hint) {
  const w = el('label', 'field'); w.append(el('span', 'label', label), input);
  if (hint) w.append(el('small', 'note', hint));
  return w;
}
function editor(p) {
  const d = data(), { y, m } = ymOf(d), isNew = !p;
  const last = new Date(y, m, 0).getDate(), mm = String(m).padStart(2, '0');
  // 新しい投稿の日: 最後の投稿の次の火・金（無ければ1日）
  let day = 1;
  if (isNew && d.posts.length) {
    day = d.posts[d.posts.length - 1].day + 1;
    while (day < last && ![2, 5].includes(new Date(y, m - 1, day).getDay())) day++;
    day = Math.min(day, last);
  }
  const src = p || { month: m, day, head: 'X · IG · FB', time: '09:00', image: '📸', kind: 'photo', x: FOOT.trim(), ig: FOOT.trim(), same: false, prompt: null };
  const f = el('form', 'post editor'); f.noValidate = true;
  f.append(el('h3', null, isNew ? '投稿を追加' : `${src.month}/${src.day} を編集`));
  const date = el('input'); date.type = 'date'; date.required = true;
  date.min = `${y}-${mm}-01`; date.max = `${y}-${mm}-${last}`; date.value = `${y}-${mm}-${String(src.day).padStart(2, '0')}`;
  const kind = el('select'); kind.innerHTML = '<option value="photo">写真（そのまま・編集）</option><option value="art">絵（写真から生成）</option>'; kind.value = src.kind || 'photo';
  const img = el('input'); img.type = 'text'; img.value = String(src.image || '').replace(/^[📸🎨]\s*/u, '');
  img.placeholder = '例: 6771 (연못 — 왼쪽 위 차량은 잘라내기) → `사진원본_20260724/DSC06771.JPG`';
  const time = el('input'); time.type = 'time'; time.value = /^\d{2}:\d{2}$/.test(src.time || '') ? src.time : '09:00';
  const star = el('input'); star.type = 'text'; star.value = src.star || ''; star.placeholder = '例: 절기、연말（無ければ空）';
  const ta = (v, rows) => { const t = el('textarea'); t.rows = rows || 5; t.value = v || ''; t.lang = 'en'; return t; };
  const tx = ta(src.same ? '' : src.x), tig = ta(src.same ? (src.ig || src.x) : src.ig);
  const same = el('input'); same.type = 'checkbox'; same.checked = !!src.same;
  const sameL = el('label', 'check'); sameL.append(same, document.createTextNode(' X も Meta と同じ文にする'));
  const pr = src.prompt || {};
  const style = el('input'); style.type = 'text'; style.value = pr.style || ''; style.placeholder = '例: 구아슈、수채、목탄';
  const source = el('input'); source.type = 'text'; source.value = pr.source && pr.source !== '-' ? pr.source : ''; source.placeholder = '原本のファイル名（例: DSC06774.JPG）';
  const pnote = el('input'); pnote.type = 'text'; pnote.value = pr.note || ''; pnote.placeholder = 'メモ（例: 흰 꽃）';
  const ptext = ta(pr.text, 6);
  const xWrap = field('X の文', tx);
  const artBox = el('fieldset', 'art-box'); artBox.append(el('legend', null, 'プロンプト'), field('画風', style), field('原本', source), field('メモ', pnote), field('プロンプト', ptext, '英語。最後に「Output: one square image, 1:1, 1080 × 1080 pixels」を入れると、X と Instagram にそのまま載せられる。'));
  const sync = () => { xWrap.hidden = same.checked; artBox.firstChild.textContent = kind.value === 'art' ? '絵のプロンプト' : '写真を編集するプロンプト（切り取りなど。無ければ空）'; };
  same.onchange = sync; kind.onchange = sync; sync();
  const msg = el('p', 'note err', ''); msg.setAttribute('role', 'alert');
  f.append(field('投稿日', date, `${m}月の中で。曜日は自動`), field('予約の時刻（韓国時間）', time, 'ふだんは 9:00（カンボジア 7:00）'), field('画像', kind), field('画像のメモ・ファイル名', img, 'ファイル名は ` で囲むと、案内に出ます'),
    field('印（任意）', star), xWrap, sameL, field('Instagram・Facebook の文', tig), artBox, msg);
  const row = el('div', 'acts');
  row.append(btn(isNew ? '追加する' : '保存する', 'btn'), btn('やめる', 'btn ghost', () => { editing = null; drawPosts(); }));
  row.firstChild.type = 'submit';
  f.append(row);
  f.onsubmit = ev => {
    ev.preventDefault();
    const v = date.value.match(/^(\d{4})-(\d{2})-(\d{2})$/);
    if (!v || +v[1] !== y || +v[2] !== m) { msg.textContent = `${m}月の日付を選んでください`; return; }
    const nd = +v[3];
    if (d.posts.some(q => q.day === nd && (isNew || q.day !== src.day))) { msg.textContent = `${m}/${nd} にはもう投稿があります`; return; }
    const meta = tig.value.trim(), xt = same.checked ? '' : tx.value.trim();
    if (!meta || (!same.checked && !xt)) { msg.textContent = '文を入れてください'; return; }
    if (kind.value === 'art' && !ptext.value.trim()) { msg.textContent = '絵の日はプロンプトを入れてください'; return; }
    const head = 'X · IG · FB' + (star.value.trim() ? ' ★' + star.value.trim().replace(/^★/, '') : '');
    const np = { month: m, day: nd, head, time: /^\d{2}:\d{2}$/.test(time.value) ? time.value : '09:00', image: (kind.value === 'art' ? '🎨 ' : '📸 ') + img.value.trim(), kind: kind.value, x: xt, ig: meta, same: same.checked,
      prompt: kind.value === 'art' || ptext.value.trim() ? { style: style.value.trim(), source: source.value.trim(), note: pnote.value.trim(), text: ptext.value.trim() } : null };
    d.posts = d.posts.filter(q => isNew || q.day !== src.day).concat(np);
    editing = null; sel = `${y}-${m}-${nd}`; history.replaceState(null, '', `#${m}-${nd}`);
    save(d, `${m}/${nd} を${isNew ? '追加' : '保存'}しました（このブラウザ）。サイトに入れるには「md を書き出す」`);
  };
  return f;
}

function download(name, text) {
  const a = el('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/markdown;charset=utf-8' })); a.download = name;
  document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
function drawTools() {
  const t = $('md-tools'); if (!t) return;
  for (const b of t.querySelectorAll('[data-gen]')) b.remove();
  const add = (b) => { b.dataset.gen = '1'; t.append(b); };
  const d = data(), { y, m } = ymOf(d), name = `${y}-${String(m).padStart(2, '0')}`;
  const plus = btn('＋ 投稿を追加', 'btn small', () => { editing = 'new'; askDel = false; drawPosts(); $('posts').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  plus.dataset.gen = '1'; t.prepend(plus);
  if (MD) add(btn('md を書き出す', 'btn ghost small', () => download(`yuyu-${name}.md`, MD)));
  if (MD) { const c = copyBtn(MD, 'md をコピー'); c.className = 'btn ghost small'; add(c); }
  const nx = new Date(y, m, 1), nn = `${nx.getFullYear()}-${String(nx.getMonth() + 1).padStart(2, '0')}`;
  add(btn(`テンプレート（${nx.getMonth() + 1}月）`, 'btn ghost small', () => download(`yuyu-${nn}.md`, window.YuyuPosts.template(nx.getFullYear(), nx.getMonth() + 1))));
  if (EDITED && SITE) add(btn('編集をやめてサイトの md に戻す', 'btn ghost small danger', () => {
    lsDel(LS_MD); EDITED = null; MD = SITE.md; editing = null; if ($('doc-note')) $('doc-note').textContent = 'サイトの md に戻しました'; drawDoc();
  }));
}

function drawUnsaved() {
  const u = $('unsaved'); if (!u) return;
  u.hidden = !EDITED; u.replaceChildren();
  if (!EDITED) return;
  const d = data(), { y, m } = ymOf(d), name = `${y}-${String(m).padStart(2, '0')}`;
  const t = el('p'); t.append(el('b', null, 'まだ書き出していない変更があります。'), document.createTextNode(` このブラウザだけに保存中（${hm(EDITED.at)}）。別の端末やブラウザのデータ削除で消えます。「md を書き出す」で保存して Claude に渡すと、サイトに入ります。`));
  const row = el('div', 'acts');
  const c = copyBtn(MD, 'md をコピー'); c.className = 'btn ghost';
  row.append(btn('md を書き出す', 'btn', () => download(`yuyu-${name}.md`, MD)), c);
  u.append(t, row);
}
function drawDoc() {
  drawUnsaved();
  const st = $('doc-st');
  if (st) st.textContent = EDITED
    ? `このブラウザで編集中（${new Date(EDITED.at).toLocaleString('ja-JP')}）。まだサイトには入っていません`
    : SITE ? `サイトに入っている md（${SITE.name}）` : 'サイトに md がまだありません';
  drawTools();
  drawPosts();
}

for (const b of document.querySelectorAll('[data-copy]')) {
  const q = b.closest('.copyable').querySelector('blockquote');
  b.replaceWith(copyBtn(q.textContent));
}

if ($('doc-file')) $('doc-file').addEventListener('change', async ev => {
  const f = ev.target.files[0]; if (!f) return;
  try {
    const md = await f.text(), d = window.YuyuPosts.parsePosts(md);
    if (!d.posts.length) { $('doc-note').textContent = '「## 📋 ○월 게시 목록」が見つかりません（テンプレートの形で）'; return; }
    // 月の下書きを読み込んでも、残すのは投稿の部分だけ
    editing = null; sel = null; history.replaceState(null, '', location.pathname);
    save(d, `${d.month}月 ${d.posts.length}本を読み込みました（このブラウザ）`);
  } catch { $('doc-note').textContent = '読み込めませんでした'; }
  finally { ev.target.value = ''; }
});

function start() {
  try { MARKS = JSON.parse(lsGet(LS_MARKS) || '{}') || {}; } catch { MARKS = {}; }
  try { EDITED = JSON.parse(lsGet(LS_MD) || 'null'); } catch { EDITED = null; }
  // 前のしくみで登録した月の下書き全文が残っていたら、投稿の部分だけにする
  if (EDITED && EDITED.md && !/^# YUYU KANNONDO 게시물/m.test(EDITED.md)) {
    const d = window.YuyuPosts.parsePosts(EDITED.md);
    // サイトに同じ月が入っていれば、そちらを使う（古い下書きは捨てる）
    if (!d.posts.length || (SITE && SITE.name === `${d.year}-${String(d.month).padStart(2, '0')}`)) { lsDel(LS_MD); EDITED = null; }
    else { EDITED = { md: window.YuyuPosts.toMd(d), at: EDITED.at || Date.now(), base: '' }; lsSet(LS_MD, JSON.stringify(EDITED)); }
  }
  if (!(EDITED && EDITED.md)) EDITED = null;
  // サイトの md が新しくなっていたら、サイトの方を使う（このブラウザの編集は控えに移す）
  let moved = false;
  if (EDITED && SITE && EDITED.base !== SITE_V) { lsSet(LS_MD + '-old', JSON.stringify(EDITED)); lsDel(LS_MD); EDITED = null; moved = true; }
  MD = EDITED ? EDITED.md : SITE ? SITE.md : '';
  if ($('mode')) $('mode').hidden = true;
  drawDoc();
  pullBookMarks();
  if (moved && $('doc-note')) $('doc-note').textContent = 'サイトの md が新しくなったので、そちらを表示しています（このブラウザでの前の編集は控えに残しました）';
  gate.hidden = true; body.hidden = false;
}

function on(u) {
  if (!u) { shown = null; loginView('管理者だけが見られるページです。ログインしてください。'); return; }
  if (shown === u.email) return;
  shown = u.email;
  start();
}
addEventListener('keydown', e => {
  if (!shown || editing || e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
  const { year, posts } = data(), i = posts.findIndex(p => `${year}-${p.month}-${p.day}` === sel);
  const q = posts[i + (e.key === 'ArrowRight' ? 1 : -1)]; if (i < 0 || !q) return;
  sel = `${year}-${q.month}-${q.day}`; history.replaceState(null, '', `#${q.month}-${q.day}`); drawPosts();
});
addEventListener('hashchange', () => { if (shown) { editing = null; sel = null; drawPosts(); } });
document.addEventListener('tri-user', e => on(e.detail));
if (window.TRI_USER !== undefined) on(window.TRI_USER);
