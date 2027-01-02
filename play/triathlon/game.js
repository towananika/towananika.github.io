// 画面。しくみは engine.js、地図は map.js、記録は save.js
(() => {
  'use strict';
  const $ = (i) => document.getElementById(i), T = window.TRI, A = window.TRI_SAVE, M = window.TRI_MAP;
  const AWAY = 4 * 60e3; // これより長くはなれたら「おかえり」
  let S = null, chat = [], busy = 0, on = false, roam = false;
  // 速さ：ゆっくり、ふつう、はやい、止める。この端末が覚える
  let speed = T.NORMAL; try { const v = localStorage.getItem('tri-speed'); if (T.SPEED[v] || v === 'stop') speed = v; } catch (e) {} const rate = () => T.SPEED[speed] || Infinity; T.setClock(speed === 'slow');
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
  const HOLD = { plan: '相談のあいだ、時間は止まっています', free: '進んでいる仕事がないので、時間は止まっています。下に作りたい物を書くか、「時間を進める」を押すと動きます' };
  function head() {
    $('date').textContent = T.stamp(S.day); $('ppl').textContent = T.people(S) + '人'; const p = !!S.plan, h = T.held(S, roam); $('quick').hidden = busy > 0 && p; for (const i of ['ok', 'whyb', 'stop']) $(i).hidden = !p || busy > 0;
    $('pace').hidden = p; $('go').hidden = p || busy > 0 || h !== 'free'; for (const b of $('pace').children) b.setAttribute('aria-pressed', b.value === speed); $('hold').textContent = speed === 'stop' ? '「止める」を押したので、時間は止まっています' : HOLD[h] || (rest > Date.now() ? T.date(S.day).replace(/^\d+年 |1日$/g, '') + 'になりました' : ''); $('hold').hidden = !$('hold').textContent; board();
  }
  // 町のいま：進んでいる仕事、次にできる物、願いの札、さいきんの出来事。文字だけなので軽い
  let shown = '', shownW = [];
  function board() {
    const ws = T.works(S).sort((a, b) => b.on - a.on || a.left - b.left), nx = ws.find((w) => w.on), wi = T.wishOf(S), k = ws.map((w) => w.n + w.on + T.span(w.left) + Math.round(w.f * 50)).join() + (wi ? wi.id : '') + S.log.length + (S.log.length && S.log[S.log.length - 1].d); if (k === shown) { today(); return; } shown = k; shownW = ws.slice(0, 4);
    const u = $('works'); u.textContent = ''; $('now').hidden = false;
    for (const w of ws.slice(0, 4)) { const li = el('li', w.on ? '' : 'next'), bar = el('i'); bar.style.setProperty('--f', Math.round(w.f * 100) + '%'); li.append(el('b', '', w.n), el('span', '', w.on ? T.stageWord(S, w.b) + '　あと' + T.span(w.left) : '順番を待っています'), bar); u.append(li); }
    if (ws.length) { const ax = el('li', 'axis'); ax.append(el('span', '', ''), el('em', '', '今日'), el('span', '', '')); u.append(ax); } today();
    if (ws.length > 4) u.append(el('li', 'more', 'ほかに' + (ws.length - 4) + 'つ')); 
    const dl = $('facts'); dl.textContent = ''; const row = (c, t, x) => { const p = el('p', c); p.append(el('b', '', t), el('span', '', x)); dl.append(p); };
    if (nx) row(ws.length > 1 ? 'past' : '', '次にできる', T.stamp(nx.b.d).replace(/^\d+年 /, '') + '　' + T.named(nx.b)); if (wi) row('', '願いの札', wi.t); S.log.slice(-3).reverse().forEach((g, n) => row(n ? 'past' : '', n ? '' : 'さいきん', T.date(g.d).replace(/^\d+年 /, '') + '　' + g.x));
  }
  // 帯の場所と、今日の線。文字を作り直さず、場所の数字だけ変える
  const day = (d) => T.date(d).replace(/^\d+年 /, '');
  function today() {
    if (!shownW.length) return; const g = T.chart(S, shownW), u = $('works'), pc = (v) => (v * 100).toFixed(1) + '%', ax = u.querySelector('.axis'); u.style.setProperty('--now', pc(g.now));
    g.rows.forEach((r, n) => { const s = u.children[n].lastChild.style; s.setProperty('--a', pc(r[0])); s.setProperty('--w', pc(Math.max(.02, r[1] - r[0]))); });
    ax.firstChild.textContent = g.now > .3 ? day(g.from) : ''; ax.lastChild.textContent = g.now < .7 ? day(g.to) : '';
  }
  // 町の時計を、いまに合わせる
  // 月が変わる所では、3秒だけ休んでから進む
  let rest = 0; const REST = 3000;
  const tick = () => {
    const n = Date.now(); let d = Math.min(T.passed(S, n, rate()), T.REST); S.at = n; if (busy || n < rest) return;
    const e = T.monthEnd(S.day); T.advance(S, Math.min(d, e - S.day), roam); if (S.day > e - 1e-6) rest = n + REST;
  };
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, slow = navigator.webdriver ? 20 : 1;
  // 返事を、読める速さで1つずつ出す。もう一度送ると、残りは全部すぐ出る
  let queue = [], timer = 0;
  function play(list, done) { queue.push(...list.map((m) => [m]), [null, done]); busy = 1; head(); if (!timer) step(); }
  function step() { timer = 0; const q = queue.shift(); if (!q) { busy = 0; head(); $('log').scrollTop = 1e7; return; } if (!q[0]) { q[1] && q[1](); return step(); } q[0].run && q[0].run(); line(q[0]); timer = setTimeout(step, (calm ? 250 : Math.min(1700, 420 + q[0].t.length * 26)) / slow); }
  function flush() { clearTimeout(timer); timer = 0; while (queue.length) { const q = queue.shift(); if (!q[0]) q[1] && q[1](); else { q[0].run && q[0].run(); line(q[0], 1); } } busy = 0; head(); }

  function send(text) {
    text = text.trim(); if (!text || !S) return; flush();
    const me = { w: 'me', t: text.slice(0, 200) }; line(me); keep(me);
    tick(); const r = T.hear(S, text); if (r.sos) { chat.pop(); r.out.push({ w: 'help', t: '' }); }
    r.out.forEach((m) => { if (m.w !== 'help') keep(m); });
    if (T.doing(S).length) roam = false; onMap(r);
    if (!A.put(S) && !S.warned) { S.warned = 1; r.out.push({ w: 'tip', t: 'この端末には記録を残せません。閉じると、町は消えます。' }); } A.putChat(chat);
    play(r.out);
  }

  // その知らせが出た時に、地図の町も変わる
  function onMap(r) { const d = r.out.find((m) => m.up), b = r.built; if (d && (b || r.changed)) { const town = T.town(S); d.run = () => { M.town(town); if (b) M.look(...T.spot(b)); }; } }
  const swap = (n) => { roam = false; seen.clear(); flush(); S = n; chat = []; $('log').textContent = ''; open(false); };
  // 見ている間の時計。できあがったら知らせる。ほかの端末で先に進んでいたら、そちらを採る。相談の途中では、終わるまで待つ
  let wait = false, seen = new Map();
  // 土台、柱、屋根。段が進んだら、地図の形をかえて知らせる
  function grow() { let any = false; for (const w of T.works(S)) { const b = w.b, k = b.o + b.p + b.s + (b.from || ''), g = T.stage(S, b), was = seen.get(k); if (was === g) continue; seen.set(k, g); any = true; if (was != null && g > was && T.sized(b)) { const m = { w: 'day', t: T.stageText(S, b) }; keep(m); line(m); } } if (any) M.town(T.town(S)); }
  function pace(v) { tick(); speed = v; T.setClock(v === 'slow'); try { localStorage.setItem('tri-speed', v); } catch (e) {} shown = ''; A.put(S); head(); }
  // 止まっている時に、先へ進める
  function press() { tick(); roam = !T.doing(S).length; S.at = Date.now(); A.put(S); head(); }
  let asked = 0;
  async function live() {
    if (!on || busy || wait || document.hidden) return; const end = T.atEnd(S); tick(); head(); grow(); const b = T.doing(S)[0], fin = b && b.d <= S.day + 1e-9, sea = !end && T.atEnd(S); if (S.plan || !(fin || sea)) return;
    wait = true; try {
      const s = S; if (A.user && Date.now() - asked > 60e3) { asked = Date.now(); const n = await A.sync(); if (n && n.gone) return location.reload(); if (n) return swap(n); } if (busy || S.plan || s !== S) return;
      const r = fin ? T.settle(S) : { out: [], built: null, changed: true }; if (sea) r.out.push(T.seasonSay(S)); if (!roam && !T.doing(S).length && !r.out.some((m) => m.wish)) r.out.push({ w: 'ai', t: 'みんなの手があいています。次に作る物を、教えてください。' });
      r.out.forEach(keep); onMap(r); A.put(S); A.putChat(chat); play(r.out);
    } finally { wait = false; }
  }
  setInterval(live, 200);

  // 3Dの町は、会話が出てから読む。30秒見ていなければ消して、もどったら読みなおす。それまでは絵のまま
  const idle = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 2000 }) : (f) => setTimeout(f, 200);
  let gone3d = 0, wait3d = 0;
  function later3d(ms) { clearTimeout(wait3d); if (M.fail) return; wait3d = setTimeout(() => idle(() => { if (on && !document.hidden) M.load($('map'), (ok) => { if (ok) { $('still').hidden = true; $('wait').hidden = true; } else { $('wait').hidden = false; $('wait').textContent = 'この端末では、立体の地図が出せません。会話はそのまま遊べます'; } }); }), ms); }
  document.addEventListener('visibilitychange', () => { clearTimeout(gone3d); if (!on) return; if (document.hidden) { gone3d = setTimeout(() => { M.drop(); $('still').hidden = false; }, 30000); tick(); A.put(S); A.putChat(chat); } else if (!M.ready) later3d(300); });
  for (const b of document.querySelectorAll('input[name=ql]')) { b.checked = b.value === M.choice; b.onchange = () => M.quality(b.value); }

  function open(fresh) {
    on = true; T.sync(S); $('title').hidden = true; $('game').hidden = false; $('kid').src = 'img/' + S.id + '.webp'; $('kid').alt = T.C[S.id].n; head(); M.town(T.town(S));
later3d(1200);
    if (fresh) {
      const c = T.C[S.id], out = [{ w: 'tip', t: 'あなたの声は、' + c.n + '（' + c.age + '歳）に届きました。' }, ...c.hi.map((t) => ({ w: S.id, t })), { w: 'tip', t: '例：「坂の途中に、座れる所がほしい」' }];
      out.forEach(keep); A.put(S); A.putChat(chat); play(out);
    } else {
      chat.forEach((m) => line(m, 1)); const n = Date.now(), gone = n - (S.at || n), days = T.passed(S, n, rate());
      if (!chat.length || gone > AWAY) { const r = T.back(S, days); S.at = n; r.out.forEach(keep); onMap(r); A.put(S); A.putChat(chat); play(r.out); } else tick();
    }
    // 開いた時は、いつも「はやい」から。前に選んだ速さは、はなれていた間の分を数える時だけ使う
    speed = T.NORMAL; T.setClock(false); try { localStorage.removeItem('tri-speed'); } catch (e) {} shown = ''; head();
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
  document.addEventListener('tri-save', async () => { account(); if (A.user) { const n = await A.sync(); if (n && n.gone) { if (on) return location.reload(); } else if (n && on) swap(n); account(); } });

  $('start').onclick = start;
  $('form').onsubmit = (e) => { e.preventDefault(); const v = $('say').value; $('say').value = ''; send(v); };
  $('ok').onclick = () => send('それでいいよ'); $('whyb').onclick = () => send('どうして？'); $('stop').onclick = () => send('やめる'); $('go').onclick = press; for (const b of $('pace').children) b.onclick = () => pace(b.value); $('hour').textContent = '開いた時は「はやい」で始まります。「ゆっくり」にすると、時刻も見えます。「作業10時間」は、1人で働くと10時間かかる仕事のことです。相談の時、進んでいる仕事がない時は、時間が止まります。はなれている間に進むのは、多くて' + T.REST + '日です。何日来なくても、悪いことは起きません。';
  $('menu').onclick = () => {
    const c = T.C[S.id], w = T.wishOf(S); $('bk').textContent = T.stamp(S.day) + '、' + T.people(S) + '人。あなたの声が届くのは、' + c.n + '（' + c.age + '歳）。' + c.one;
    $('bw').textContent = w ? '「' + w.t + '」' : 'いまは、出ていません。'; const l = $('bl'); l.textContent = ''; for (const g of S.log.slice().reverse()) { const li = el('li'); li.append(el('span', '', T.date(g.d)), el('b', '', g.x)); l.append(li); } if (!S.log.length) l.append(el('li', '', 'まだ、ありません。'));
    account(); $('book').showModal();
  };
  $('bx').onclick = () => $('book').close();
  let sure = 0; $('wipe').onclick = async () => { const b = $('wipe'); if (Date.now() - sure > 6000) { sure = Date.now(); b.textContent = 'もう一度押すと、町が消えます'; setTimeout(() => { b.textContent = 'はじめからにする'; }, 6000); return; } sure = 0; on = false; try { await A.wipe(); location.reload(); } catch (e) { on = true; b.textContent = '消せませんでした'; } };
  account();
  // 地図のファイルは、はじめの画面で手があいた時に、ブラウザの置き場へだけ入れておく（メモリーは使わない。通信をおさえる設定の時はしない）
  addEventListener('load', () => { if (!(navigator.connection && navigator.connection.saveData)) setTimeout(() => { const l = el('link'); l.rel = 'prefetch'; l.href = M.src; document.head.append(l); }, 1200); });
})();
