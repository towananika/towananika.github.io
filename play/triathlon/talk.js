// 3Dマップ（/triathlon-map/）の上で遊ぶ、会話、記録、ログイン。地図が出て手があいてから読まれる
// しくみは engine.js、記録は save.js。地図とは window.MAP の town、clock、mine、near だけで話す
(async () => {
  'use strict';
  const M = window.MAP, DIR = '/play/triathlon/'; if (!M || !M.mine || !M.clock || window.TRI_TALK) return; window.TRI_TALK = 1;
  const V = '14', add = (t, o) => new Promise((ok, no) => { const e = Object.assign(document.createElement(t), o); e.onload = ok; e.onerror = no; document.head.append(e); });
  try { await Promise.all([add('link', { rel: 'stylesheet', href: DIR + 'talk.css?v=' + V }), add('script', { src: DIR + 'soudan.js?v=1' }), add('script', { src: DIR + 'dekigoto.js?v=1' }), add('script', { src: DIR + 'site.js?v=6' })]); await add('script', { src: DIR + 'engine.js?v=22' }); await add('script', { src: DIR + 'save.js?v=4' }); } catch (e) { return; } // 読めない時は、地図だけで動く
  const H = window.TRI_SOUDAN, E = window.TRI_DEKIGOTO, T = window.TRI, A = window.TRI_SAVE, el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const box = el('section'); box.id = 'tk'; box.hidden = true; box.setAttribute('aria-label', '会話');
  box.innerHTML = '<div id="tkp"><div id="tkh"><b id="tkw"></b><button id="tkx" type="button" aria-label="会話を閉じる">×</button></div><div id="tkn"></div><ol id="tkl" aria-live="polite"></ol><p id="tkj" hidden></p><div id="tkq" hidden><button id="tkok" type="button">これでたのむ</button><button id="tkwhy" type="button">理由を聞く</button><button id="tkno" type="button">やめる</button></div></div><form id="tkf"><img id="tkk" alt=""><label class="vh" for="tks">あなたの言葉</label><input id="tks" type="text" maxlength="200" autocomplete="off" enterkeyhint="send" placeholder="どこに、何がほしい？"><button type="submit">話す</button></form>';
  const book = el('dialog'); book.id = 'tkb';
  book.innerHTML = '<h2>町の記録</h2><p id="tb1"></p><p><button id="tbt" type="button">話す</button></p><h2>願いの札</h2><p id="tb2"></p><h2>相談して、決まったこと</h2><ul id="tb5"></ul><h2>あなたがたのんで、できた物</h2><ol id="tb3"></ol><h2>記録の置き場</h2><p id="tb4"></p><p><a id="tbl" href="/login/?next=%2Ftriathlon-map%2F">ログイン</a></p><p class="s">会話でたのんだ物は、あなたの町にだけ建ちます。ほかの人の町は変わりません。</p><p class="s">書いた言葉は、この端末の中だけで読みます。サーバーにもAIにも送りません。返事は、作者が用意したせりふから選ばれます。</p><p class="s">前にここの近くにあった「よるの灯」は、<a href="/play/yoru/">こちら</a>です。</p><button id="tbw" type="button" class="x">たのんだ物と会話を消す</button><button id="tbx" type="button">閉じる</button>';
  const stage = document.getElementById('stage'); const mark = el('button', '', '…'); mark.id = 'tkm'; mark.type = 'button'; mark.hidden = true; stage.append(mark, box); document.body.append(book); stage.classList.add('talk');
  const $ = (i) => document.getElementById(i), face = (k) => DIR + 'img/' + k + '-face.webp';
  const mb = el('button', '', '町の記録とログイン'); mb.type = 'button'; $('mlist').prepend(mb); const kb = el('button', '', '町の暮らしと経済'); kb.type = 'button'; mb.after(kb);
  // 暮らしと経済（life.js と kurashi.js）は、地図が落ち着いてから読む。先に押された時は、その時に読む
  let kp = 0; const kurashi = () => kp || (kp = add('script', { src: DIR + 'life.js?v=5' }).then(() => add('script', { src: DIR + 'kurashi.js?v=6' })).then(() => window.TRI_KURASHI).catch(() => { kp = 0; }));
  kb.onclick = () => { stage.classList.remove('menu'); kurashi().then((k) => k && k.open()); };
  const today = (name, to) => kurashi().then((k) => k && k.card(name, to));

  // 下に会話の欄は出さない（2027-01-02 本人「下にチャットは不要。ニュースが流れるように」）。声が届く子を押した時だけ開き、閉じたら何も残らない
  // その子はランダム（本人の決定）。まだ話していない時も先に決めておき、頭の上の印で、話したいことを知らせる
  const KIDS = Object.keys(T.C), luck = KIDS[Math.floor(Math.random() * KIDS.length)], mate = () => (S ? S.id : luck), fresh = () => { const s = T.newGame(() => KIDS.indexOf(luck) / KIDS.length + .01); if (era) s.done.push(MARK); return s; };
  let S = A.load(), chat = S ? A.chat() : [], busy = 0, key = '';
  const BASE = () => { const q = (M.clock.d0 || [2, 9, 1]); return 1 + Math.round((Date.UTC(2000 + q[0], q[1] - 1, q[2]) - Date.UTC(2001, 3, 1)) / 864e5); }; // engine の1日目 = 1年4月1日
  // 100年後の町で、前の町の記録を開いた時。たのんだ物は消さない。引っこしたしるしは S.done に 'e/年' で残す（前の町で何年まで進んでいても、1回だけ）
  const era = (M.clock.d0 || [2])[0] >= 100, MARK = 'e/' + (M.clock.d0 || [2])[0], renew = () => { if (!era || !S || S.done.includes(MARK)) return false; ground(); T.moveTo(S, BASE() + M.clock.d); S.done.push(MARK); chat.push({ w: 'tip', t: '雨坂は、' + M.clock.d0[0] + '年目になりました。あなたがたのんだ物は、残っています。' }); A.put(S); A.putChat(chat); return true; };
  const sync = () => { if (S) T.setDay(S, BASE() + M.clock.d); }, 
    // 人数は、地図の札と同じ見こみ（work.popr）を使う
    crowd = () => { const w = M.town.work || {}, d = M.clock.d, e = (w.popr || []).filter((q) => q[0] <= d).pop(), a = (w.pop || []).filter((q) => q[0] <= d).pop(); return e ? { people: Math.round((e[1] + e[2]) / 2), about: e[1] + '〜' + e[2] } : { people: a ? a[1] : M.clock.people }; },
    ground = () => T.ground({ ...M.town, ...crowd(), today: (k) => window.TRI_KURASHI && window.TRI_KURASHI.brief(k), h: M.h, kawa: M.kawa, era });
  const overlay = () => { if (!S) return; const k = S.born + '|' + S.built.map((b) => b.o + b.p + (b.xy || b.s) + (b.wait ? T.stage(S, b) : '')).join(); if (k === key) return; key = k; ground(); M.mine(T.mine(S)); };

  function line(m, quiet) {
    const li = el('li'), c = T.C[m.w];
    if (m.w === 'me' || m.w === 'day' || m.w === 'tip') { li.className = m.w; li.append(el('p', '', m.t)); }
    else if (m.w === 'help') { li.className = 'tip'; const p = el('p', '', 'つらい気持ちが続く時は、近くの人か、相談の窓口に話してください。'), a = el('a', '', '国ごとの窓口をさがす'); a.href = 'https://findahelpline.com/'; a.target = '_blank'; a.rel = 'noopener'; p.append(document.createElement('br'), a); li.append(p); }
    else { const n = el('span', 'n', c ? c.n : T.WHO[m.w] || ''); li.className = (c ? 'kid ' : '') + (m.side > 0 ? 'pro' : m.side < 0 ? 'con' : ''); if (m.side) n.append(el('i', '', m.side > 0 ? '賛成' : '反対')); li.append(n, el('p', '', m.t)); }
    if (quiet) li.style.animation = 'none'; const l = $('tkl'); l.append(li); while (l.children.length > 60) l.firstChild.remove(); l.scrollTop = 1e7;
  }
  const keep = (m) => { chat.push({ w: m.w, t: m.t, side: m.side }); chat = chat.slice(-40); };
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, fast = navigator.webdriver ? 20 : 1; let queue = [], timer = 0, call = S ? '' : '…'; // call は、頭の上の印
  function play(list) { queue.push(...list); busy = 1; head(); if (!timer) step(); }
  function step() { timer = 0; const m = queue.shift(); if (!m) { busy = 0; head(); return; } m.run && m.run(); line(m); timer = setTimeout(step, (calm ? 250 : Math.min(1700, 420 + m.t.length * 26)) / fast); }
  function flush() { clearTimeout(timer); timer = 0; for (const m of queue.splice(0)) { m.run && m.run(); line(m, 1); } busy = 0; }
  const opened = () => !box.hidden;
  function open(v) { if (v) $('ta').hidden = true; box.hidden = !v; stage.classList.toggle('talking', v); if (v) { call = ''; away(); if (stage.classList.contains('carded')) $('cardx').click(); A.login(); if (!S) begin(); else talkTo(); $('tkl').scrollTop = 1e7; today(T.C[S.id].n, $('tkn')); } head(); }
  // 相談ごと（soudan.js）：印を押すと聞く。答えるまで消えず、閉じても、あとでまた聞ける
  function talkTo() {
    if (S.plan || busy) return; const a = H.after(S), q = S.ask && H.by[S.ask.id], l = (a || []).concat(q && !S.ask.on ? (S.ask.told ? q.q[S.id].slice(-2) : q.q[S.id]).map((t) => [S.id, t]) : []); if (q) { S.ask.on = S.ask.told = 1; $('tks').placeholder = 'あなたなら、どうする？'; }
    if (!l.length) { const t = E.recall(S, T.named); if (t) l.push([S.id, t]); } if (!l.length) return; const out = l.map(([w, t]) => ({ w, t })); out.forEach(keep); save(); play(out);
  }
  // いない間のまとめ：10分より長くはなれた人に、地図の下に1枚だけ。押すと、その場所へ行く。話すか、閉じると消える
  const note = el('section'); note.id = 'tr'; note.hidden = true; note.setAttribute('aria-label', 'いない間のこと'); stage.append(note);
  function home(from, at) {
    if (!at || Date.now() - at < 6e5 || S.day - from < 60) return; const k = S.id, l = E.digest({ kid: k, from, to: S.day, town: M.town, base: BASE(), mine: S.built.filter((b) => !b.wait || b.d <= S.day).map((b) => { const q = T.spot(b); return { day: b.d, n: T.named(b) + 'ができました', x: q[0], y: q[1] }; }) }); if (!l.length) return;
    const h = el('div', 'h'), i = el('img'), x = el('button', 'x', '×'), ul = el('ul'); i.src = face(k); i.alt = T.C[k].n; x.type = 'button'; x.setAttribute('aria-label', '閉じる'); x.onclick = away; h.append(i, el('p', '', E.HI[k]), x); note.replaceChildren(h, el('p', 'd', T.date(from) + ' → ' + T.date(S.day)), ul);
    for (const m of l) { const b = el('button'); b.type = 'button'; b.append(el('small', '', T.date(m.day)), el('span', '', m.n)); if (m.say) b.append(el('em', '', T.C[k].n + '「' + m.say + '」')); b.onclick = () => { const p = m.x != null ? m : (M.town.pins || []).find((q) => q.n === m.at); if (p) M.near(p.x, p.y - (innerWidth < 700 ? 40 : 0), 200, { b: -.25, f: .9 }); }; const li = el('li'); li.append(b); ul.append(li); }
    note.hidden = false; stage.classList.add('talking'); } const away = () => { if (note.hidden) return; note.hidden = true; if (!opened()) stage.classList.remove('talking'); };
  function wonder() { if (!note.hidden) return; if (opened() || call || busy) return; if (H.ready(S)) { S.ask = { id: H.next(S), at: 0 }; A.put(S, 1); } if (S.ask && Date.now() - S.ask.at > 6e4) call = '？'; else if (H.news(S)) call = '…'; }
  const rules = () => S && kurashi().then((k) => k && S && k.rule(Object.fromEntries(Object.entries(H.sim(S)).map(([a, d]) => [a, d - BASE()]))));
  function begin() { const o = { w: 'tip', t: '例：「坂の途中に、座れる所がほしい」' }; S = fresh(); S.asked = Date.now() - H.WAIT + 3e4; chat = []; sync(); ground(); const c = T.C[S.id], out = [{ w: 'tip', t: 'あなたの声は、' + c.n + '（' + c.age + '歳）に届きました。' }, ...c.hi2.map((t) => ({ w: S.id, t })), o]; out.forEach(keep); save(); play(out); }
  function save() { const ok = A.put(S); A.putChat(chat); if (!ok && !S.warned) { S.warned = 1; line({ w: 'tip', t: 'この端末には記録を残せません。閉じると、たのんだ物は消えます。' }); } }
  let jobs = '';
  function head() {
    const p = !!(S && S.plan); $('tkq').hidden = !p || busy > 0; if (!S) return;
    if ($('tkk').dataset.k !== S.id) { $('tkk').dataset.k = S.id; $('tkk').src = face(S.id); $('tkw').textContent = T.C[S.id].n + 'と話す'; }
    const t = T.works(S).sort((a, b) => b.on - a.on || a.left - b.left).slice(0, 3).map((w) => w.n + '　' + (w.on ? T.stageWord(S, w.b) + '　あと' + T.span(w.left) : '順番を待っています')).join('\n'); if (t !== jobs) { jobs = t; $('tkj').textContent = t; $('tkj').hidden = !t; }
  }
  // 作る所へ、子どもが歩いて行く（人の歩く速さ、1秒に1.4m）。できたら、少しして元の所へ
  let foot = null; const WALK = 1.4;
  function goes(b, late) { const l = M.put && T.walk(b); if (!l) return; foot = { k: S.id, b, l, t: Date.now() - (late ? 1e6 : 0), end: 0 }; stroll(); }
  function stroll() {
    if (!foot) return; if (foot.end ? Date.now() > foot.end : !S || !S.built.includes(foot.b)) { M.put(foot.k); foot = null; return; } if (!foot.b.wait && !foot.end) foot.end = Date.now() + 2e4;
    let d = (calm ? 1e6 : Date.now() - foot.t) / 1e3 * WALK, q = foot.l[0]; for (let i = 1; i < foot.l.length; i++) { const a = foot.l[i - 1], z = foot.l[i], n = Math.hypot(z[0] - a[0], z[1] - a[1]); if (d <= n) { q = [a[0] + (z[0] - a[0]) * d / n, a[1] + (z[1] - a[1]) * d / n]; break; } d -= n; q = z; } const key = q.join(); if (key !== foot.at) { foot.at = key; M.put(foot.k, q); requestAnimationFrame(stroll); }
  }
  function onMap(r) { const d = r.out.find((m) => m.up), b = r.built; if (d && (b || r.changed)) d.run = () => { overlay(); if (b) { const q = T.spot(b); M.near(q[0], q[1] - (innerWidth < 700 ? .12 * q[2] : 0), q[2], { b: -.25, f: .9 }); if (b.wait) goes(b); } }; }
  function send(text) {
    text = text.trim(); if (!text) return; if (!S) { S = fresh(); sync(); const c = T.C[S.id]; keep({ w: 'tip', t: 'あなたの声は、' + c.n + '（' + c.age + '歳）に届きました。' }); line(chat[0]); } flush(); ground(); sync(); open(true);
    const me = { w: 'me', t: text.slice(0, 200) }; line(me); keep(me); const r = T.hear(S, text); if (r.sos) { chat.pop(); r.out.push({ w: 'help', t: '' }); }
    r.out.forEach((m) => { if (m.w !== 'help') keep(m); }); if (r.ruled) { rules(); $('tks').placeholder = 'どこに、何がほしい？'; } onMap(r); save(); play(r.out);
  }
  // 地図の時計に合わせて、たのんだ仕事を進める
  let seen = '', saved = Date.now();
  function live() {
    stroll(); if (!S || busy || document.hidden) return; sync(); wonder(); const b = T.doing(S)[0]; if (!b) return; head();
    if (b.d <= S.day + 1e-9) { const r = T.settle(S); r.out.forEach(keep); onMap(r); save(); if (opened()) play(r.out); else { r.out.forEach((m) => { m.run && m.run(); line(m, 1); }); call = '！'; head(); } return; }
    const g = T.works(S).map((w) => w.b.o + T.stage(S, w.b)).join(); if (g !== seen) { seen = g; overlay(); } if (Date.now() - saved > 5e3) { saved = Date.now(); A.put(S, 1); }
  }
  function swap(n) { flush(); call = ''; if (M.clock.set && !(era && !n.done.includes(MARK))) M.clock.set(n.day - BASE(), n.at); /* ほかの端末で進んだ日から、いない間の分も進める */ if (foot) { M.put(foot.k); foot = null; } S = n; chat = []; key = seen = ''; $('tkl').textContent = ''; if (renew()) chat.forEach((m) => line(m, 1)); sync(); A.put(S, 1); overlay(); head(); }
  function account() { const u = A.user; $('tbl').hidden = !!u; $('tb4').textContent = u ? (A.state === 'ng' ? 'いまはサーバーに残せませんでした。次に話した時に、もう一度ためします。' : 'ログイン中です。ほかの端末でも、同じ続きから遊べます。') : 'この端末にだけ残ります。ログインすると、ほかの端末でも続きから遊べます。'; }
  document.addEventListener('tri-save', async () => { account(); if (A.user) { const n = await A.sync(); if (n && n.gone) { S = null; return location.reload(); } if (n) swap(n); account(); } });

  $('tkf').onsubmit = (e) => { e.preventDefault(); const v = $('tks').value; $('tks').value = ''; send(v); };
  $('tkx').onclick = () => { $('tks').blur(); if (S && S.ask && S.ask.on) { S.ask.on = 0; S.ask.at = Date.now(); } open(false); };
  // 声が届く子を地図で押すと、カードの代わりに会話が開く
  new MutationObserver(() => { if (stage.classList.contains('carded') && !opened() && $('ct').textContent === T.C[mate()].n) open(true); else if (stage.classList.contains('carded')) today($('ct').textContent, $('card').querySelector('.tx')); }).observe(stage, { attributes: true, attributeFilter: ['class'] });
  // 橋本の住民（AI3体）。地図の灯を押すと、案内の小さな欄が開く（2027-01-02 本人「はしもとの住民どこにいるの」）。声が届く子の会話とは別で、記録しない
  const ai = el('section'); ai.id = 'ta'; ai.hidden = true; ai.setAttribute('aria-label', '橋本の住民'); ai.innerHTML = '<div id="tah"><b id="taw"></b><button id="tax" type="button" aria-label="閉じる">×</button></div><div id="taw2" role="group" aria-label="話す相手"></div><p id="tat" aria-live="polite"></p><div id="taq"></div>'; stage.append(ai);
  let who = '', told = {}; const shut = () => { ai.hidden = true; if (!opened()) stage.classList.remove('talking'); };
  async function guide(k) {
    who = k; try { if (!window.TRI_HASHI) await add('script', { src: DIR + 'hashi.js?v=3' }); } catch (e) { return; } if (who !== k) return; const H = window.TRI_HASHI, c = H.C[k];
    if (opened()) open(false); if (stage.classList.contains('carded')) $('cardx').click(); $('taw').textContent = c.n + '（橋本のAI・' + c.role + '）'; ai.style.setProperty('--c', c.c); $('tat').textContent = c.hi; $('taq').textContent = ''; $('taw2').textContent = ''; for (const j in H.C) if ((era || !(H.C[j].from > M.clock.d))) { const b = el('button', '', H.C[j].n); b.type = 'button'; b.setAttribute('aria-pressed', j === k); b.style.setProperty('--c', H.C[j].c); b.onclick = () => guide(j); $('taw2').append(b); }
    for (const q in H.Q) { const b = el('button', '', H.Q[q]); b.type = 'button'; b.onclick = () => { const i = told[k + q] = (told[k + q] || 0) + 1; $('tat').textContent = H.ask(k, q, M.town, M.clock.d, (d) => T.date(BASE() + d), i - 1, era); }; $('taq').append(b); }
    ai.hidden = false; stage.classList.add('talking');
  }
  $('tax').onclick = shut; document.addEventListener('map-ai', (e) => { const k = e.detail && e.detail.k; if (!/^(tsukuru|mamoru|kurashi|naosu|shiraberu|hakobu|sodateru|tsutaeru)$/.test(k)) return; e.preventDefault(); guide(k); });
  // 頭の上の印。地図が動いた時だけ、置き直す
  const spotOf = () => { if (M.head) return M.head(mate()); const c = (M.town.chars || {})[mate()], K = 111195; return c && M.at([M.home[0] + c[0] / (K * Math.cos(M.home[1] * Math.PI / 180)), M.home[1] + c[1] / K]); };
  let drawn = -1; function pinned() { const on = call && !opened() && M.s.mpp < 3 && !stage.classList.contains('carded'); if (on) { if (M.frames !== drawn || mark.hidden) { drawn = M.frames; const p = spotOf(), ok = p && p[2] !== -1 && p[0] > 20 && p[0] < innerWidth - 20 && p[1] > 120 && p[1] < innerHeight - 40; mark.hidden = !ok; if (ok) { mark.textContent = call; mark.setAttribute('aria-label', T.C[mate()].n + (call === '？' ? 'から相談があります' : 'が話したそう')); mark.style.transform = 'translate(' + (p[0] - 22).toFixed(1) + 'px,' + (p[1] - (M.head ? 50 : 62)).toFixed(1) + 'px)'; } } requestAnimationFrame(pinned); } else { mark.hidden = true; setTimeout(pinned, 300); } }
  // 別の町へ行っていて雨坂にいない日は、話す子だけ雨坂に来てもらう
  const come = () => { if (M.put && M.here && !foot && !M.here(mate())) { const c = (M.town.chars || {})[mate()]; if (c) M.put(mate(), c); } };
  mark.onclick = () => meet();
  // その子の所へ行って、話す
  function meet() { const c = foot && foot.at ? foot.at.split(',').map(Number) : (M.town.chars || {})[mate()]; come(); if (c) M.near(c[0], c[1] - 5, 90, { b: -.25, f: .8 }); open(true); }
  $('tkok').onclick = () => send('それでいいよ'); $('tkwhy').onclick = () => send('どうして？'); $('tkno').onclick = () => send('やめる');
  mb.onclick = () => {
    stage.classList.remove('menu'); A.login(); account(); const w = S && T.wishOf(S), c = S && T.C[S.id]; $('tb1').textContent = S ? 'あなたの声が届くのは、' + c.n + '（' + c.age + '歳）。' + c.one : 'まだ、だれとも話していません。頭の上に「…」が出ている子に、あなたの声が届きます。';
    $('tb2').textContent = w ? '「' + w.t + '」' : 'いまは、出ていません。'; const u = $('tb5'); u.textContent = ''; for (const r of S ? H.rules(S).reverse() : []) u.append(el('li', '', T.date(r.d) + '　' + r.x.rule)); if (!u.children.length) u.append(el('li', '', 'まだ、ありません。頭の上に「？」が出たら、相談があります。')); const l = $('tb3'); l.textContent = ''; for (const g of S ? S.log.slice().reverse() : []) l.append(el('li', '', T.date(g.d) + '　' + g.x)); if (!l.children.length) l.append(el('li', '', 'まだ、ありません。')); $('tbw').hidden = !S; $('tbt').textContent = T.C[mate()].n + 'と話す'; book.showModal();
  };
  $('tbx').onclick = () => book.close(); $('tbt').onclick = () => { book.close(); meet(); };
  let sure = 0; $('tbw').onclick = async () => { const b = $('tbw'); if (Date.now() - sure > 6000) { sure = Date.now(); b.textContent = 'もう一度押すと、消えます'; setTimeout(() => { b.textContent = 'たのんだ物と会話を消す'; }, 6000); return; } sure = 0; const o = S; S = null; try { await A.wipe(); location.reload(); } catch (e) { S = o; b.textContent = '消せませんでした'; } };
  document.addEventListener('visibilitychange', () => { if (document.hidden && S) { sync(); A.put(S); A.putChat(chat); A.leave(); } });

  if (S) { const old = renew(), from = S.day, at = old ? 0 : S.at; sync(); home(from, at); chat.forEach((m) => line(m, 1)); if (S.ask) S.ask.on = 0; overlay(); head(); const b = T.doing(S).pop(); if (b) goes(b, 1); } else { $('tkk').src = face(luck); $('tkw').textContent = T.C[luck].n + 'と話す'; }
  setTimeout(() => kurashi().then((k) => { if (k) { rules(); k.stroll(mate); } }), 4000); // 地図が落ち着いてから
  account(); come(); setInterval(live, 250); pinned();
})();
