/* 学習BGM と校歌の音（2026-12-23 ひびき「学校の歌と学習ページのBGMほしいな。」）。
   学習ページ（/univ/learn/）の上の帯と、講を読む画面の細い行に「♪」を置く。押すと4曲から選べる。
   音は univ/audio/*.mp3（自作。作り方と権利は audio/README.md）。はじめは鳴らない。勝手に鳴らさない。
   読み上げ・ほかの音が鳴っている間は止まり、終わると戻る。設定はこの端末だけ（localStorage towana-bgm）。
   ミュージックの「校歌・BGM」（js/music.js）も、ここの player を使う。 */
(() => {
  const KEY = 'towana-bgm', ROOT = new URL('../audio/', document.currentScript.src).href, V = '?v=1';
  const TRACKS = [
    { id: 'library', name: '図書館', use: '集中', desc: 'やわらかいピアノ。読む時・解く時に。' },
    { id: 'morning', name: '朝の講堂', use: '始める時', desc: 'ピアノと弦。一日の学びの始まりに。' },
    { id: 'night', name: '夜の自習室', use: '夜の復習', desc: 'エレピと小さなビート。落ち着いて続けたい時に。' },
    { id: 'courtyard', name: '中庭', use: 'ひと休み', desc: 'ギターとフルート。休憩の時に。' }
  ];
  const W = {
    en: { 'BGM': 'Background music', '止める': 'Stop', '音量': 'Volume', '図書館': 'Library', '朝の講堂': 'Morning hall', '夜の自習室': 'Night study room', '中庭': 'Courtyard', '集中': 'Focus', '始める時': 'Getting started', '夜の復習': 'Evening review', 'ひと休み': 'Break',
      '歌のない曲だけです。静かなほうが読みやすい人は、止めたままで大丈夫です。': 'No singing in any track. If you read better in silence, leave it off.', '音を読み込めませんでした': 'Could not load the music' },
    ko: { 'BGM': '배경 음악', '止める': '끄기', '音量': '음량', '図書館': '도서관', '朝の講堂': '아침 강당', '夜の自習室': '밤의 자습실', '中庭': '안뜰', '集中': '집중', '始める時': '시작할 때', '夜の復習': '밤 복습', 'ひと休み': '쉬는 시간',
      '歌のない曲だけです。静かなほうが読みやすい人は、止めたままで大丈夫です。': '노래가 없는 곡뿐입니다. 조용한 쪽이 읽기 편하면 꺼 두어도 됩니다.', '音を読み込めませんでした': '음악을 불러오지 못했습니다' },
    zh: { 'BGM': '背景音乐', '止める': '停止', '音量': '音量', '図書館': '图书馆', '朝の講堂': '清晨讲堂', '夜の自習室': '夜晚自习室', '中庭': '庭院', '集中': '专注', '始める時': '开始学习', '夜の復習': '晚间复习', 'ひと休み': '休息',
      '歌のない曲だけです。静かなほうが読みやすい人は、止めたままで大丈夫です。': '全部没有人声。如果安静时更容易阅读，不开也没关系。', '音を読み込めませんでした': '无法加载音乐' }
  };
  const t = s => { const l = (document.documentElement.lang || 'ja').slice(0, 2); return (W[l] && W[l][s]) || s; };
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const put = () => { try { localStorage.setItem(KEY, JSON.stringify({ id: cfg.id, vol: cfg.vol })); } catch (e) { /* なし */ } };
  const cfg = Object.assign({ id: 'library', vol: 50 }, read());
  if (!TRACKS.some(x => x.id === cfg.id)) cfg.id = 'library';

  let au = null, want = false, held = false, err = false, fadeT = 0, watch = 0;
  const subs = new Set(), tell = () => subs.forEach(f => { try { f(); } catch (e) { /* なし */ } });
  const level = () => Math.pow(cfg.vol / 100, 1.5);   // 耳の感じ方に合わせる
  function fade(to, ms, done) {
    clearInterval(fadeT); const from = au.volume, t0 = Date.now();
    fadeT = setInterval(() => { const k = Math.min(1, (Date.now() - t0) / ms); au.volume = Math.max(0, Math.min(1, from + (to - from) * k)); if (k === 1) { clearInterval(fadeT); if (done) done(); } }, 40);
  }
  function make() {
    if (au) return;
    au = new Audio(); au.loop = true; au.preload = 'none'; au.dataset.bgm = '1';
    au.addEventListener('error', () => { if (!want) return; want = false; err = true; tell(); });
    // イヤホンのボタンや電話で止まった時も、画面の表示を合わせる
    au.addEventListener('pause', () => { if (want && !held && au.paused && !au.ended) { want = false; tell(); } });
  }
  function start(id) {
    make(); err = false; if (id) cfg.id = id; put();
    const src = ROOT + 'bgm-' + cfg.id + '.mp3' + V;
    if (au.src !== src) { held = true; au.pause(); au.src = src; }
    want = true; held = false; au.volume = 0; clearInterval(watch); watch = setInterval(tick, 300);
    au.play().then(() => fade(level(), 1200)).catch(e => { if (e && e.name === 'AbortError') return; want = false; err = true; tell(); });
    tell();
  }
  function stop() { want = false; held = false; clearInterval(watch); if (au) fade(0, 400, () => au.pause()); tell(); }
  function vol(v) { cfg.vol = v; put(); if (au && want) { clearInterval(fadeT); au.volume = level(); } }
  // 読み上げ・ほかの音（音声の問題・校歌・効果のある録音）の間は止める
  const others = new Set();
  const busy = () => { for (const a of others) if (a.paused || a.ended) others.delete(a); return others.size > 0 || !!(window.speechSynthesis && speechSynthesis.speaking); };
  let quietAt = 0;
  function tick() {
    if (!want) return;
    if (busy()) { quietAt = Date.now(); if (!held) { held = true; clearInterval(fadeT); au.pause(); } }
    else if (held && Date.now() - quietAt > 900) { held = false; au.volume = 0; au.play().then(() => fade(level(), 900)).catch(() => { want = false; tell(); }); }
  }
  const P0 = HTMLMediaElement.prototype.play;   // new Audio() は画面の中にないので、play を通して気づく
  HTMLMediaElement.prototype.play = function () { const r = P0.apply(this, arguments); if (this !== au) { others.add(this); tick(); } return r; };

  /* 画面 */
  const css = `.bgmb{flex:none;min-width:44px;min-height:44px;border:0;border-radius:12px;background:none;color:var(--muted);font:inherit;font-size:20px;line-height:1;cursor:pointer}
    .bgmb.on{color:var(--sea);background:var(--tint)} .bgmb:focus-visible,.bgmp button:focus-visible{outline:2px solid var(--sea);outline-offset:2px}
    .bgmp{position:fixed;z-index:60;width:min(320px,calc(100vw - 24px));padding:14px;border:1px solid var(--line);border-radius:14px;background:var(--card);color:var(--ink);box-shadow:0 10px 30px rgba(0,0,0,.18);font-size:15px;line-height:1.5}
    .bgmp h2{margin:0 0 8px;font-size:15px} .bgmp .tr{display:flex;width:100%;align-items:center;gap:10px;min-height:46px;padding:6px 10px;border:0;border-radius:10px;background:none;color:inherit;font:inherit;text-align:left;cursor:pointer}
    .bgmp .tr i{flex:none;width:20px;font-style:normal;text-align:center;color:var(--sea)} .bgmp .tr b{flex:1;font-weight:600} .bgmp .tr span{font-size:13px;color:var(--muted)}
    .bgmp .tr[aria-pressed=true]{background:var(--tint)} .bgmp label{display:flex;align-items:center;gap:10px;margin:10px 2px 6px;font-size:14px} .bgmp input{flex:1;min-width:0;min-height:32px;accent-color:var(--sea)}
    .bgmp p{margin:6px 2px 0;font-size:13px;color:var(--muted)} .bgmp p.er{color:var(--ink)}`;
  let pop = null, from = null;
  const isOn = () => want;
  function close(back) { if (!pop) return; pop.remove(); pop = null; document.querySelectorAll('.bgmb').forEach(b => b.setAttribute('aria-expanded', 'false')); if (back && from && from.isConnected) from.focus(); }
  function drawPop() {
    if (!pop) return;
    pop.querySelectorAll('.tr').forEach(b => { const on = want && b.dataset.id === cfg.id; b.setAttribute('aria-pressed', String(on)); b.querySelector('i').textContent = on ? '■' : '▶'; });
    const e = pop.querySelector('.er'); e.hidden = !err;
  }
  function open(btn) {
    if (pop) { close(); return; }
    from = btn; pop = document.createElement('div'); pop.className = 'bgmp'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', t('BGM'));
    // iPhone は画面から音量を変えられない（本体のボタンだけ）ので、音量の行は変えられる時だけ出す
    const probe = new Audio(); probe.volume = .5; const canVol = probe.volume === .5;
    pop.innerHTML = `<h2>${t('BGM')}</h2>${TRACKS.map(x => `<button type="button" class="tr" data-id="${x.id}"><i aria-hidden="true"></i><b>${t(x.name)}</b><span>${t(x.use)}</span></button>`).join('')}
      ${canVol ? `<label>${t('音量')}<input type="range" min="5" max="100" step="5" value="${cfg.vol}"></label>` : ''}<p class="er" role="alert" hidden>${t('音を読み込めませんでした')}</p><p>${t('歌のない曲だけです。静かなほうが読みやすい人は、止めたままで大丈夫です。')}</p>`;
    document.body.appendChild(pop);
    const r = btn.getBoundingClientRect(), w = pop.offsetWidth; pop.style.top = Math.min(r.bottom + 6, Math.max(8, innerHeight - pop.offsetHeight - 8)) + 'px'; pop.style.left = Math.max(12, Math.min(document.documentElement.clientWidth - w - 12, r.right - w)) + 'px';
    btn.setAttribute('aria-expanded', 'true');
    pop.querySelectorAll('.tr').forEach(b => { b.onclick = () => { if (want && cfg.id === b.dataset.id) stop(); else start(b.dataset.id); }; });
    const s = pop.querySelector('input'); if (s) s.oninput = () => vol(+s.value);
    drawPop(); pop.querySelector('.tr[data-id="' + cfg.id + '"]').focus({ preventScroll: true });
  }
  function button() {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'bgmb'; b.textContent = '♪'; b.title = t('BGM'); b.setAttribute('aria-label', t('BGM')); b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false');
    b.classList.toggle('on', want); b.onclick = e => { e.stopPropagation(); open(b); }; return b;
  }
  function place() {
    document.querySelectorAll('.bgmb').forEach(b => { if (b.title !== t('BGM')) { b.title = t('BGM'); b.setAttribute('aria-label', t('BGM')); } });   // 画面の言語が決まったあとに合わせる
    const top = document.querySelector('header.top'), who = document.getElementById('who');
    if (top && !top.querySelector('.bgmb')) top.insertBefore(button(), who && who.parentNode === top ? who : null);
    const bar = document.querySelector('.play.reading .bar'); if (bar && !bar.querySelector('.bgmb')) { const b = button(), aa = bar.querySelector('.rdaa'); bar.insertBefore(b, aa); }
    if (pop && from && !from.isConnected) close();
  }
  if (window.TW_PAGE === 'learn') {
    const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
    subs.add(() => { document.querySelectorAll('.bgmb').forEach(b => b.classList.toggle('on', want)); drawPop(); });
    document.addEventListener('pointerdown', e => { if (pop && !pop.contains(e.target) && !e.target.closest('.bgmb')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(true); });
    addEventListener('hashchange', () => close());
    const app = document.getElementById('app'); if (app) new MutationObserver(place).observe(app, { childList: true, subtree: true }); place();
  }
  window.TW_BGM = { TRACKS, ROOT, V, start, stop, vol, isOn, cfg, on: f => { subs.add(f); return () => subs.delete(f); }, failed: () => err };
})();
