// 3Dマップ（/triathlon-map/）の上で遊ぶ、会話、記録、ログイン。地図が出て手があいてから読まれる
// しくみは engine.js、記録は save.js。地図とは window.MAP の town、clock、mine、near だけで話す
(async () => {
  'use strict';
  const M = window.MAP, DIR = '/play/triathlon/'; if (!M || !M.mine || !M.clock || window.TRI_TALK) return; window.TRI_TALK = 1;
  const V = '1', add = (t, o) => new Promise((ok, no) => { const e = Object.assign(document.createElement(t), o); e.onload = ok; e.onerror = no; document.head.append(e); });
  try { await Promise.all([add('link', { rel: 'stylesheet', href: DIR + 'talk.css?v=' + V }), add('script', { src: DIR + 'engine.js?v=11' })]); await add('script', { src: DIR + 'save.js?v=3' }); } catch (e) { return; } // 読めない時は、地図だけで動く
  const T = window.TRI, A = window.TRI_SAVE, el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const box = el('section'); box.id = 'tk'; box.setAttribute('aria-label', '会話');
  box.innerHTML = '<div id="tkp" hidden><div id="tkh"><b id="tkw"></b><button id="tkx" type="button" aria-label="会話をたたむ">−</button></div><ol id="tkl" aria-live="polite"></ol><p id="tkj" hidden></p><div id="tkq" hidden><button id="tkok" type="button">これでたのむ</button><button id="tkwhy" type="button">理由を聞く</button><button id="tkno" type="button">やめる</button></div></div><form id="tkf"><button id="tkk" type="button" aria-label="会話を開く"><img alt=""></button><label class="vh" for="tks">あなたの言葉</label><input id="tks" type="text" maxlength="200" autocomplete="off" enterkeyhint="send" placeholder="どこに、何がほしい？"><button type="submit">話す</button></form>';
  const book = el('dialog'); book.id = 'tkb';
  book.innerHTML = '<h2>町の記録</h2><p id="tb1"></p><h2>願いの札</h2><p id="tb2"></p><h2>あなたがたのんで、できた物</h2><ol id="tb3"></ol><h2>記録の置き場</h2><p id="tb4"></p><p><a id="tbl" href="/login/?next=%2Ftriathlon-map%2F">ログイン</a></p><p class="s">会話でたのんだ物は、あなたの町にだけ建ちます。ほかの人の町は変わりません。</p><p class="s">書いた言葉は、この端末の中だけで読みます。サーバーにもAIにも送りません。返事は、作者が用意したせりふから選ばれます。</p><p class="s">前にここの近くにあった「よるの灯」は、<a href="/play/yoru/">こちら</a>です。</p><button id="tbw" type="button" class="x">たのんだ物と会話を消す</button><button id="tbx" type="button">閉じる</button>';
  const stage = document.getElementById('stage'); stage.append(box); document.body.append(book); stage.classList.add('talk');
  const $ = (i) => document.getElementById(i), face = (k) => DIR + 'img/' + k + '-face.webp';
  const mb = el('button', '', '町の記録とログイン'); mb.type = 'button'; $('mlist').prepend(mb);

  let S = A.load(), chat = S ? A.chat() : [], busy = 0, key = '';
  const BASE = () => { const q = (M.clock.d0 || [2, 9, 1]); return 1 + Math.round((Date.UTC(2000 + q[0], q[1] - 1, q[2]) - Date.UTC(2001, 3, 1)) / 864e5); }; // engine の1日目 = 1年4月1日
  const sync = () => { if (S) T.setDay(S, BASE() + M.clock.d); }, ground = () => T.ground({ ...M.town, people: M.clock.people });
  const overlay = () => { if (!S) return; const k = S.born + '|' + S.built.map((b) => b.o + b.p + b.s + (b.wait ? T.stage(S, b) : '')).join(); if (k === key) return; key = k; ground(); M.mine(T.mine(S)); };

  function line(m, quiet) {
    const li = el('li'), c = T.C[m.w];
    if (m.w === 'me' || m.w === 'day' || m.w === 'tip') { li.className = m.w; li.append(el('p', '', m.t)); }
    else if (m.w === 'help') { li.className = 'tip'; const p = el('p', '', 'つらい気持ちが続く時は、近くの人か、相談の窓口に話してください。'), a = el('a', '', '国ごとの窓口をさがす'); a.href = 'https://findahelpline.com/'; a.target = '_blank'; a.rel = 'noopener'; p.append(document.createElement('br'), a); li.append(p); }
    else { const n = el('span', 'n', c ? c.n : T.WHO[m.w] || ''); li.className = (c ? 'kid ' : '') + (m.side > 0 ? 'pro' : m.side < 0 ? 'con' : ''); if (m.side) n.append(el('i', '', m.side > 0 ? '賛成' : '反対')); li.append(n, el('p', '', m.t)); }
    if (quiet) li.style.animation = 'none'; const l = $('tkl'); l.append(li); while (l.children.length > 60) l.firstChild.remove(); l.scrollTop = 1e7;
  }
  const keep = (m) => { chat.push({ w: m.w, t: m.t, side: m.side }); chat = chat.slice(-40); };
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, fast = navigator.webdriver ? 20 : 1; let queue = [], timer = 0;
  function play(list) { queue.push(...list); busy = 1; head(); if (!timer) step(); }
  function step() { timer = 0; const m = queue.shift(); if (!m) { busy = 0; head(); return; } m.run && m.run(); line(m); timer = setTimeout(step, (calm ? 250 : Math.min(1700, 420 + m.t.length * 26)) / fast); }
  function flush() { clearTimeout(timer); timer = 0; for (const m of queue.splice(0)) { m.run && m.run(); line(m, 1); } busy = 0; }
  const opened = () => !$('tkp').hidden;
  function open(v) { $('tkp').hidden = !v; stage.classList.toggle('talking', v); if (v) { A.login(); if (!S) begin(); $('tkl').scrollTop = 1e7; } head(); }
  function begin() { const o = { w: 'tip', t: '例：「坂の途中に、座れる所がほしい」' }; S = T.newGame(); chat = []; sync(); const c = T.C[S.id], out = [{ w: 'tip', t: 'あなたの声は、' + c.n + '（' + c.age + '歳）に届きました。' }, ...c.hi2.map((t) => ({ w: S.id, t })), o]; out.forEach(keep); save(); play(out); }
  function save() { const ok = A.put(S); A.putChat(chat); if (!ok && !S.warned) { S.warned = 1; line({ w: 'tip', t: 'この端末には記録を残せません。閉じると、たのんだ物は消えます。' }); } }
  let jobs = '';
  function head() {
    const p = !!(S && S.plan); M.clock.hold(p && opened()); $('tkq').hidden = !p || busy > 0; if (!S) return;
    if ($('tkk').dataset.k !== S.id) { $('tkk').dataset.k = S.id; $('tkk').firstChild.src = face(S.id); $('tkw').textContent = T.C[S.id].n + 'と話す'; }
    const t = p ? '相談のあいだ、町の時間は止まっています' : T.works(S).sort((a, b) => b.on - a.on || a.left - b.left).slice(0, 3).map((w) => w.n + '　' + (w.on ? T.stageWord(S, w.b) + '　あと' + T.span(w.left) : '順番を待っています')).join('\n'); if (t !== jobs) { jobs = t; $('tkj').textContent = t; $('tkj').hidden = !t; }
  }
  function onMap(r) { const d = r.out.find((m) => m.up), b = r.built; if (d && (b || r.changed)) d.run = () => { overlay(); if (b) { const q = T.spot(b); M.near(q[0], q[1] - (innerWidth < 700 ? .12 * q[2] : 0), q[2], { b: -.25, f: .9 }); } }; }
  function send(text) {
    text = text.trim(); if (!text) return; if (!S) { S = T.newGame(); sync(); const c = T.C[S.id]; keep({ w: 'tip', t: 'あなたの声は、' + c.n + '（' + c.age + '歳）に届きました。' }); line(chat[0]); } flush(); ground(); sync(); open(true);
    const me = { w: 'me', t: text.slice(0, 200) }; line(me); keep(me); const r = T.hear(S, text); if (r.sos) { chat.pop(); r.out.push({ w: 'help', t: '' }); }
    r.out.forEach((m) => { if (m.w !== 'help') keep(m); }); onMap(r); save(); play(r.out);
  }
  // 地図の時計に合わせて、たのんだ仕事を進める
  let seen = '', saved = Date.now();
  function live() {
    if (!S || busy || document.hidden || S.plan) return; sync(); const b = T.doing(S)[0]; if (!b) return; head();
    if (b.d <= S.day + 1e-9) { const r = T.settle(S); r.out.forEach(keep); onMap(r); save(); if (opened()) play(r.out); else { r.out.forEach((m) => { m.run && m.run(); line(m, 1); }); $('tkk').classList.add('new'); head(); } return; }
    const g = T.works(S).map((w) => w.b.o + T.stage(S, w.b)).join(); if (g !== seen) { seen = g; overlay(); } if (Date.now() - saved > 5e3) { saved = Date.now(); A.put(S, 1); }
  }
  function swap(n) { flush(); S = n; chat = []; key = seen = ''; $('tkl').textContent = ''; sync(); overlay(); head(); }
  function account() { const u = A.user; $('tbl').hidden = !!u; $('tb4').textContent = u ? (A.state === 'ng' ? 'いまはサーバーに残せませんでした。次に話した時に、もう一度ためします。' : 'ログイン中です。ほかの端末でも、同じ続きから遊べます。') : 'この端末にだけ残ります。ログインすると、ほかの端末でも続きから遊べます。'; }
  document.addEventListener('tri-save', async () => { account(); if (A.user) { const n = await A.sync(); if (n && n.gone) { S = null; return location.reload(); } if (n) swap(n); account(); } });

  $('tkf').onsubmit = (e) => { e.preventDefault(); const v = $('tks').value; $('tks').value = ''; send(v); };
  $('tks').onfocus = () => { if (!opened()) open(true); }; $('tkk').onclick = () => { $('tkk').classList.remove('new'); open(!opened()); }; $('tkx').onclick = () => open(false);
  $('tkok').onclick = () => send('それでいいよ'); $('tkwhy').onclick = () => send('どうして？'); $('tkno').onclick = () => send('やめる');
  mb.onclick = () => {
    stage.classList.remove('menu'); A.login(); account(); const w = S && T.wishOf(S), c = S && T.C[S.id]; $('tb1').textContent = S ? 'あなたの声が届くのは、' + c.n + '（' + c.age + '歳）。' + c.one : 'まだ、だれとも話していません。下の欄に書くと、声がだれかに届きます。';
    $('tb2').textContent = w ? '「' + w.t + '」' : 'いまは、出ていません。'; const l = $('tb3'); l.textContent = ''; for (const g of S ? S.log.slice().reverse() : []) l.append(el('li', '', T.date(g.d) + '　' + g.x)); if (!l.children.length) l.append(el('li', '', 'まだ、ありません。')); $('tbw').hidden = !S; book.showModal();
  };
  $('tbx').onclick = () => book.close();
  let sure = 0; $('tbw').onclick = async () => { const b = $('tbw'); if (Date.now() - sure > 6000) { sure = Date.now(); b.textContent = 'もう一度押すと、消えます'; setTimeout(() => { b.textContent = 'たのんだ物と会話を消す'; }, 6000); return; } sure = 0; const o = S; S = null; try { await A.wipe(); location.reload(); } catch (e) { S = o; b.textContent = '消せませんでした'; } };
  document.addEventListener('visibilitychange', () => { if (document.hidden && S) { sync(); A.put(S); A.putChat(chat); } });

  if (S) { sync(); chat.forEach((m) => line(m, 1)); overlay(); head(); } else { $('tkk').firstChild.src = face(['mio', 'genta', 'sora'][new Date().getDate() % 3]); $('tkw').textContent = '雨坂のだれかと話す'; }
  account(); setInterval(live, 250);
})();
