// 画面。しくみは engine.js、地図は map.js、記録は save.js
(() => {
  'use strict';
  const $ = (i) => document.getElementById(i), T = window.TRI, A = window.TRI_SAVE, M = window.TRI_MAP;
  let S = null, chat = [], busy = 0, on = false;
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };

  function line(m, quiet) {
    const li = el('li'), c = T.C[m.w];
    if (m.w === 'me') { li.className = 'me'; li.append(el('p', '', m.t)); }
    else if (m.w === 'day') { li.className = 'day'; li.append(el('p', '', m.t)); }
    else if (m.w === 'tip') { li.className = 'tip'; li.append(el('p', '', m.t)); }
    else if (m.w === 'help') { li.className = 'help'; const p = el('p', '', 'つらい気持ちが続く時は、近くの人か、相談の窓口に話してください。'), a = el('a', '', '国ごとの窓口をさがす'); a.href = 'https://findahelpline.com/'; a.target = '_blank'; a.rel = 'noopener'; p.append(document.createElement('br'), a); li.append(p); }
    else {
      const n = el('span', 'n', c ? c.n : T.WHO[m.w] || ''); li.className = (c ? 'kid ' : '') + (m.w === 'fuda' ? 'fuda ' : '') + (m.side > 0 ? 'pro' : m.side < 0 ? 'con' : '');
      if (m.side) n.append(el('i', '', m.side > 0 ? '賛成' : '反対'));
      if (c) { const i = el('img'); i.src = 'img/' + m.w + '-face.webp'; i.alt = ''; li.append(i); }
      li.append(n, el('p', '', m.t));
    }
    if (quiet) li.style.animation = 'none';
    $('log').append(li); while ($('log').children.length > 80) $('log').firstChild.remove(); $('log').scrollTop = 1e7;
    if (c && !quiet) { const k = $('kid'); k.classList.remove('nod'); void k.offsetWidth; k.classList.add('nod'); }
  }
  const keep = (m) => { chat.push({ w: m.w, t: m.t, side: m.side }); chat = chat.slice(-40); };
  function head() { $('date').textContent = T.date(S.day); $('ppl').textContent = T.people(S) + '人'; $('quick').hidden = !S.plan || busy > 0; }
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, slow = navigator.webdriver ? 20 : 1;
  // 返事を、読める速さで1つずつ出す。もう一度送ると、残りは全部すぐ出る
  let queue = [], timer = 0;
  function play(list, done) { queue.push(...list.map((m) => [m]), [null, done]); busy = 1; head(); if (!timer) step(); }
  function step() { timer = 0; const q = queue.shift(); if (!q) { busy = 0; head(); $('log').scrollTop = 1e7; return; } if (!q[0]) { q[1] && q[1](); return step(); } q[0].run && q[0].run(); line(q[0]); timer = setTimeout(step, (calm ? 250 : Math.min(1700, 420 + q[0].t.length * 26)) / slow); }
  function flush() { clearTimeout(timer); timer = 0; while (queue.length) { const q = queue.shift(); if (!q[0]) q[1] && q[1](); else { q[0].run && q[0].run(); line(q[0], 1); } } busy = 0; head(); }

  function send(text) {
    text = text.trim(); if (!text || !S) return; flush();
    const me = { w: 'me', t: text.slice(0, 200) }; line(me); keep(me);
    const r = T.hear(S, text); if (r.sos) { chat.pop(); r.out.push({ w: 'help', t: '' }); }
    r.out.forEach((m) => { if (m.w !== 'help') keep(m); });
    // 「できた」の前、日付が出た時に、地図の町も変わる
    const d = r.out.find((m) => m.w === 'day'), b = r.built; if (d && (b || r.changed)) { const town = T.town(S); d.run = () => { M.town(town); if (b) M.look(...T.spot(b)); }; }
    if (!A.put(S) && !S.warned) { S.warned = 1; r.out.push({ w: 'tip', t: 'この端末には記録を残せません。閉じると、町は消えます。' }); } A.putChat(chat);
    play(r.out);
  }

  function open(fresh) {
    on = true; $('title').hidden = true; $('game').hidden = false; $('kid').src = 'img/' + S.id + '.webp'; $('kid').alt = T.C[S.id].n; head(); M.town(T.town(S));
    if (!M.ready && !M.fail) M.load($('frame'), (ok) => { if (ok) { $('frame').classList.add('on'); $('still').hidden = true; $('wait').hidden = true; } else { $('wait').textContent = 'この端末では、立体の地図が出せません。会話はそのまま遊べます'; } });
    if (fresh) {
      const c = T.C[S.id], out = [{ w: 'tip', t: 'あなたの声は、' + c.n + '（' + c.age + '歳）に届きました。' }, ...c.hi.map((t) => ({ w: S.id, t })), { w: 'tip', t: '例：「坂の途中に、座れる所がほしい」' }];
      out.forEach(keep); A.put(S); A.putChat(chat); play(out);
    } else { chat.forEach((m) => line(m, 1)); if (!chat.length) { const m = { w: S.id, t: { mio: 'あ。……おかえり、って言っていいのかな、声にも。', genta: '声！ 帰ってきたな！', sora: 'おかえりなさい。席は、あけてあります。声だけど。' }[S.id] }; keep(m); play([m]); } head(); }
    if (matchMedia('(hover:hover)').matches) $('say').focus({ preventScroll: true });
  }
  function start() { if (on) return; S = A.load(); const fresh = !S; if (fresh) { S = T.newGame(); chat = []; } else chat = A.chat(); open(fresh); }

  // はじめの画面。前の続きがあれば、そう言う
  function account() {
    const u = A.user, has = !!A.load();
    if (!on) {
      if (u) { $('login').hidden = true; $('start').className = 'go'; $('start').textContent = has ? '続きから' : '始める'; $('who').textContent = 'とわなにかログイン中'; }
      else { $('login').hidden = false; $('start').className = has ? 'go' : 'alt'; $('login').className = has ? 'alt' : 'go'; $('start').textContent = has ? '続きから' : 'ログインしないで始める'; $('login').textContent = has ? 'ログインする' : 'ログインして始める'; $('who').textContent = ''; }
    }
    $('blogin').hidden = !!u;
    $('bs').textContent = u ? (A.state === 'ng' ? 'いまはサーバーに残せませんでした。次に話した時に、もう一度ためします。' : 'ログイン中です。ほかの端末でも、同じ町の続きから遊べます。') : '町の記録は、この端末にだけ残ります。ログインすると、ほかの端末でも続きから遊べます。';
  }
  document.addEventListener('tri-save', async () => { account(); if (A.user) { const n = await A.sync(); if (n && n.gone) { if (on) return location.reload(); } else if (n && on) { flush(); S = n; chat = []; $('log').textContent = ''; open(false); } account(); } });

  $('start').onclick = start;
  $('form').onsubmit = (e) => { e.preventDefault(); const v = $('say').value; $('say').value = ''; send(v); };
  $('ok').onclick = () => send('それでいいよ'); $('whyb').onclick = () => send('どうして？'); $('stop').onclick = () => send('やめる');
  $('menu').onclick = () => {
    const c = T.C[S.id], w = T.wishOf(S); $('bk').textContent = T.date(S.day) + '、' + T.people(S) + '人。あなたの声が届くのは、' + c.n + '（' + c.age + '歳）。' + c.one;
    $('bw').textContent = w ? '「' + w.t + '」' : 'いまは、出ていません。'; const l = $('bl'); l.textContent = ''; for (const g of S.log.slice().reverse()) { const li = el('li'); li.append(el('span', '', T.date(g.d)), el('b', '', g.x)); l.append(li); } if (!S.log.length) l.append(el('li', '', 'まだ、ありません。'));
    account(); $('book').showModal();
  };
  $('bx').onclick = () => $('book').close();
  let sure = 0; $('wipe').onclick = async () => { const b = $('wipe'); if (Date.now() - sure > 6000) { sure = Date.now(); b.textContent = 'もう一度押すと、町が消えます'; setTimeout(() => { b.textContent = 'はじめからにする'; }, 6000); return; } sure = 0; try { await A.wipe(); location.reload(); } catch (e) { b.textContent = '消せませんでした'; } };
  account();
})();
