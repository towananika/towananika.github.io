// 入口・進行・記録。記録はこの端末の中だけ（localStorage play-hoshii-v1）
'use strict';
const KEY = 'play-hoshii-v1', ORDER = ['town', 'talk', 'roof', 'spread', 'have'], $ = s => document.querySelector(s);
// どちらで遊ぶと合いそうか（案）と、いまの端末
const FIT = {town: 'PC', talk: 'スマホ', roof: 'スマホ', spread: 'PC', have: 'スマホ'}, DEV = matchMedia('(pointer:coarse)').matches ? 'sp' : 'pc';
let S = {}; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
const rec = id => S[id] = S[id] || {n: 0, again: 0, no: 0, quit: [], best: 0}, save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };
const cv = $('#cv'), g = cv.getContext('2d'); let cur = null, id = '', left = 0, el = 0, begun = false, over = false, last = 0, raf = 0;
const stage = $('#st');
function fit() { const w = innerWidth, h = innerHeight, k = Math.min(w / W, h / H); stage.style.cssText = `width:${W * k}px;height:${H * k}px;left:${(w - W * k) / 2}px;top:${(h - H * k) / 2}px`; const r = Math.min(2, devicePixelRatio || 1); cv.width = W * k * r; cv.height = H * k * r; g.setTransform(k * r, 0, 0, k * r, 0, 0); }
addEventListener('resize', () => cur && fit());
const api = {
  talk(line, bs) { const t = $('#talk'); t.hidden = false; t.textContent = ''; const p = document.createElement('p'); p.textContent = line; t.append(p); for (const b of bs) { const e = document.createElement('button'); e.textContent = b.s; if (b.see) e.className = 'see'; e.onclick = b.f; t.append(e); } },
  ask(line, opts, f) { api.talk(line, opts.map((s, i) => ({s, f: () => { $('#talk').hidden = true; f(i); }}))); },
};
function start(k) {
  A.start(); id = k; const G = GAMES[k]; $('#home').hidden = true; $('#play').hidden = false; $('#end').hidden = true; $('#talk').hidden = true; $('#top').hidden = false;
  left = G.time; el = 0; begun = false; over = false; $('#bar').style.visibility = G.time ? '' : 'hidden'; $('#bar i').style.transform = ''; $('#hint').textContent = G.hint; cur = G.make(api); fit(); last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
}
function step(d) {
  if (!cur || over) return; if (GAMES[id].time && !begun) return;
  const asking = GAMES[id].time && !$('#talk').hidden; if (!asking) el += d; if (el > 6) $('#hint').textContent = '';
  const fin = cur.tick(d); if (GAMES[id].time && !asking) { left -= d; $('#bar i').style.transform = 'scaleX(' + Math.max(0, left / GAMES[id].time) + ')'; } if (fin || (GAMES[id].time && left <= 0)) finish();
}
function loop(t) { const d = Math.min(.034, (t - last) / 1000); last = t; step(d); if (cur) { cur.draw(g); raf = requestAnimationFrame(loop); } }
function finish() {
  over = true; const r = rec(id), s = cur.score(), pb = r.n && s.v > r.best; r.n++; r[DEV] = (r[DEV] || 0) + 1; r.best = Math.max(r.best, s.v); r.open = 1; save(); A.chord(5); $('#talk').hidden = true; $('#top').hidden = true; $('#hint').textContent = '';
  const e = $('#end'); e.innerHTML = '<div class="r"></div><div class="s"></div><h2>もう一回やりたい？</h2><div class="row"><button class="btn" id="yes">もう一回</button><button class="btn q" id="no">もういい</button></div>';
  e.querySelector('.r').textContent = s.s; e.querySelector('.s').textContent = [s.m, pb ? 'いままでで一番' : ''].filter(Boolean).join('　'); 
  // 遊んでいた指がそのまま押さないように、少し待つ
  const ok = performance.now() + 500; e.hidden = false;
  $('#yes').onclick = () => { if (performance.now() < ok) return; r.again++; r.open = 0; save(); start(id); }; $('#no').onclick = () => { if (performance.now() < ok) return; r.no++; r.open = 0; save(); home(); };
}
function home() { cur = null; cancelAnimationFrame(raf); $('#play').hidden = true; $('#home').hidden = false; list(); scrollTo(0, 0); }
$('#quit').onclick = () => { if (begun || !GAMES[id].time) { rec(id).quit.push(Math.round(el)); save(); } home(); };
$('#snd').onclick = e => { A.on = !A.on; e.target.textContent = A.on ? '音あり' : '音なし'; e.target.setAttribute('aria-pressed', A.on); A.start(); };
const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
cv.addEventListener('pointerdown', e => { if (!cur || over) return; e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch (x) {} if (cur.down(...at(e))) begun = true; });
cv.addEventListener('pointermove', e => { if (cur && !over && cur.move) cur.move(...at(e)); });
for (const k of ['pointerup', 'pointercancel']) cv.addEventListener(k, e => { if (cur && cur.up) cur.up(...at(e)); });
addEventListener('keydown', e => { if (cur && !over && id === 'roof' && (e.code === 'Space' || e.code === 'ArrowUp')) { e.preventDefault(); if (!e.repeat) { cur.down(); begun = true; } } });
addEventListener('keyup', e => { if (cur && cur.up && id === 'roof') cur.up(); });

// 小さな絵は、本物の遊びの画面から
const crop = {town: [60, 175, 280, 210], talk: [90, 125, 240, 180], roof: [40, 215, 280, 210], spread: [60, 300, 280, 210], have: [30, 158, 272, 204]};
function thumb(k, c) {
  const o = document.createElement('canvas'); o.width = W; o.height = H; const q = o.getContext('2d'), on = A.on; A.on = false; const n = folkN, m = GAMES[k].make({talk() {}, ask() {}}); folkN = n;
  if (k === 'town') for (let i = 0; i < 26; i++) { m.down(80 + rnd(240), 200 + rnd(155)); for (let j = 0; j < 40; j++) m.tick(.03); } if (k === 'have') { [[0, 5], [1, 5], [0, 4], [1, 4], [0, 3], [1, 3], [0, 2], [1, 2], [0, 1], [1, 1]].forEach(([a, b], i) => m.B[i < 4 ? i : i + 1] = {k: a, lv: b, t: 1}); }
  if (k === 'spread') { for (const i of [0, 1, 2, 4]) { m.L[i].on = true; m.L[i].lit = 1; } } if (k === 'roof') for (let j = 0; j < 58; j++) { if (j === 50) m.down(); m.tick(.03); } if (k === 'talk') m.tick(.5);
  m.draw(q); c.width = 224; c.height = 168; c.getContext('2d').drawImage(o, ...crop[k], 0, 0, 224, 168); A.on = on;
}
const thumbs = {};
function list() {
  const L = $('#list'); L.textContent = '';
  for (const k of ORDER) { const b = document.createElement('button'), r = S[k]; b.className = 'g'; if (!thumbs[k]) { thumbs[k] = document.createElement('canvas'); thumb(k, thumbs[k]); } const d = document.createElement('div'); d.innerHTML = '<b></b><span></span><em></em>'; d.children[0].textContent = GAMES[k].nm; d.children[1].textContent = GAMES[k].desc; d.children[2].textContent = FIT[k] + '向き' + (r && r.n ? '　' + r.n + '回遊んだ' : ''); b.append(thumbs[k], d); b.onclick = () => start(k); L.append(b); }
  const done = ORDER.filter(k => S[k] && (S[k].n || S[k].quit.length)), box = $('#log'); box.hidden = !done.length; if (!done.length) return;
  const rank = [...done].sort((a, b) => S[b].again - S[a].again || S[b].n - S[a].n), first = rank[0], tie = rank.filter(k => S[k].again === S[first].again).length > 1;
  box.innerHTML = '<h2>あなたの記録</h2><p></p><table><thead><tr><th>遊び</th><th>もう一回</th><th>もういい</th><th>途中</th><th>スマホ/PC</th></tr></thead><tbody></tbody></table><button class="btn q" id="cp">記録をコピー</button>';
  box.querySelector('p').textContent = done.length < 5 ? 'あと' + (5 - done.length) + 'つ遊ぶと、くらべられます。' : !S[first].again ? 'まだ「もう一回」がありません。5つとも、ほしい物とちがうのかもしれません。' : tie ? '「もう一回」が、同じ数でならんでいます。' : '一番「もう一回」を押したのは「' + GAMES[first].nm + '」です。';
  for (const k of rank) { const r = S[k], tr = document.createElement('tr'); for (const s of [GAMES[k].nm, r.again, r.no, r.quit.length ? r.quit.slice(-3).join('・') + '秒' : '―', (r.sp || 0) + '/' + (r.pc || 0)]) { const td = document.createElement('td'); td.textContent = s; tr.append(td); } box.querySelector('tbody').append(tr); }
  $('#cp').onclick = async e => { const t = rank.map(k => `${GAMES[k].nm}：もう一回${S[k].again}、もういい${S[k].no}、途中${S[k].quit.length ? S[k].quit.join('・') + '秒' : 'なし'}、スマホ${S[k].sp || 0}回・PC${S[k].pc || 0}回`).join('\n'); let ok = false; try { await navigator.clipboard.writeText(t); ok = true; } catch (x) { const a = document.createElement('textarea'); a.value = t; document.body.append(a); a.select(); ok = document.execCommand('copy'); a.remove(); } e.target.textContent = ok ? 'コピーしました' : 'コピーできませんでした'; };
}
window.__H = {start, step, get cur() { return cur; }, get left() { return left; }, get over() { return over; }, begin() { begun = true; }, draw() { cur && cur.draw(g); }};
list();
