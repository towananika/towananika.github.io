// 町の暮らしと経済の画面。地図の人のカードの「きょう」の1行と、☰の中の表。計算は life.js
// だれがいくら持っているかは、どこにも出さない（合計だけ）
(function () {
  'use strict';
  const M = window.MAP, L = window.TRI_LIFE; if (!M || !L || window.TRI_KURASHI) return;
  // 100年後の町なら、地図の人数と、始まる日の季節（9月1日から何日目か）に合わせる
  if ((M.clock.d0 || [2])[0] >= 100) { const w = M.town.work || {}, n = (w.popr || []).filter((q) => q[0] <= M.clock.d).pop(), a = n ? (n[1] + n[2]) / 2 : ((w.pop || [])[0] || [0, 290])[1]; const [, m, d] = M.clock.d0; L.setup(a, (w.moto || 140), Math.round((Date.UTC(2001 + (m < 9), m - 1, d) - Date.UTC(2001, 8, 1)) / 864e5)); }
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }, $ = (i) => document.getElementById(i);
  const WHY = { like: '好きなことなので、自分で選びました。', need: '町に足りない仕事なので、選びました。', tired: 'つかれたので、休むことにしました。', no: '仕事はありますが、つかれているので、ことわりました。', change: 'きのうとちがうことを、したくなりました。', dev: '手が空いたので、次の工事へ行きました。', mood: 'きょうは、これがしたい気分です。', sick: '体のぐあいがよくないので、休んでいます。' };
  const DO = { food: '田畑と魚とりの仕事', cook: '料理と片づけ', home: '家と水と道の手入れ', care: '手当てと世話', watch: '見回り', make: '売る物を作る仕事', job: 'たのまれた仕事', build: '町の工事', play: '遊び', learn: '勉強', study: '調べもの' };
  const ONE = { like: '好きだから', need: '町に足りないから', tired: 'つかれたから', no: '仕事をことわって', change: 'きのうとちがうことを', dev: '手が空いたから', mood: 'そういう気分で', sick: '体のぐあいで' };
  const act = (k) => (DO[k] ? DO[k] + 'をしています。' : { rest: '休んでいます。', meet: '人に会っています。', sing: '歌っています。' }[k]);
  // 住民のAIは、体がないので、言い方をかえる
  const byName = {}; for (const p of L.PEOPLE) if (!/^(moto|ame)\d/.test(p.k)) byName[p.n] = p; byName['保健の人'] = byName['手当ての人'];
  // 画面を止めないように、少しずつ計算する。着いたら f(形) をよぶ
  let wait = 0, asks = []; function get(f) { asks.push(f); if (!wait) run(); } function run() { const r = L.to(M.clock.d, 10); wait = 0; if (r.done) { for (const f of asks.splice(0)) f(r.s); } else wait = setTimeout(run, 12); }
  const day = (p, s) => { const n = s.now[p.i]; return n ? 'きょう：' + act(n[0]) + WHY[n[1]] : ''; };
  // 人のカードに、1行足す。to は、足す所
  function card(name, to) { const p = byName[name]; let e = to.querySelector('.kn'); if (!p) { if (e) e.remove(); return; } if (!e) { e = el('p', 'kn'); to.append(e); } e.textContent = ''; get((s) => { if (e.isConnected) e.textContent = day(p, s); }); }

  const box = el('dialog'); box.id = 'kb'; box.innerHTML = '<h2>町の暮らしと経済</h2><p id="kbt" role="group" aria-label="町"></p><div id="kbb"></div><p class="s">みんな、毎日、好きなこと、町に足りない物、つかれから、することを自分で選びます。ことわってもかまいません。食べ物、家、水、手当ては、だれでも同じだけ受け取れます。</p><p class="s">売る物を作る仕事と、たのまれた仕事は、だれでも1時間1すなです。手が空いた人は、次の工事へ行きます。みんなで使う物を作る仕事なので、すなは付きません。お金は合計だけを見せます。</p><button id="kbx" type="button">閉じる</button>'; document.body.append(box);
  let town = 'ame', tick = 0; const pr = (v) => (Math.round(v * 100) / 100).toFixed(2), zn = (v) => Math.round(Math.max(0, v)).toLocaleString();
  for (const k of L.TK) { const b = el('button', '', L.TOWN[k].n); b.type = 'button'; b.dataset.k = k; b.onclick = () => { town = k; draw(); }; box.querySelector('#kbt').append(b); }
  function draw() { clearTimeout(tick); for (const b of $('kbt').children) b.setAttribute('aria-pressed', b.dataset.k === town); const o = $('kbb'); if (!o.children.length) o.append(el('p', '', '数えています…')); get((s) => { if (!box.open) return; fill(o, s); tick = setTimeout(draw, 3000); }); }
  function table(head, rows) { const t = el('table'), h = el('tr'); head.forEach((x) => { const c = el('th', '', x); c.scope = 'col'; h.append(c); }); t.append(h); for (const r of rows) { const q = el('tr'); r.forEach((x, i) => { const c = el(i ? 'td' : 'th', '', x); if (!i) c.scope = 'row'; q.append(c); }); t.append(q); } return t; }
  function fill(o, s) {
    const d = s.day - 1, t = s.t[town], F = town === 'hashi' ? 1 : L.F, ps = L.PEOPLE.filter((p) => p.t === town && p.from <= d && s.now[p.i]), out = [], H = (x) => out.push(el('h2', '', x)), T = (x) => out.push(el('p', '', x)), ai = town === 'hashi';
    const c = {}; for (const p of ps) { const k = s.now[p.i][0]; c[k] = (c[k] || 0) + 1; } H('きょう、していること（' + (L.F > 1 && !ai ? '約' : '') + ps.length * F + (ai ? '体' : '人') + '）'); T(Object.entries(c).sort((a, b) => b[1] - a[1]).map(([k, n]) => L.ACT[k].n + ' ' + n * F).join('、'));
    const l = el('ul'), last = [el('h2', '', '名前のある住民'), l]; for (const p of ps) if (byName[p.n] === p) { const q = el('li'); q.append(el('b', '', p.n), document.createTextNode('　' + L.ACT[s.now[p.i][0]].n + '（' + ONE[s.now[p.i][1]] + '）')); l.append(q); }
    if (!ai) { const f = t.food / t.n, late = L.LIFE.filter((k) => t.late[k] > .2 && !(k === 'food')); H('足りない物'); const a = []; if (t.lean) a.push('食べ物（倉に' + zn(f) + '日分。次の取り入れまで、魚と野菜をふやします）'); for (const k of late) a.push(L.ACT[k].n + 'の手'); for (const x of L.GK) if (t.stock[x] < L.want(x, town, t.g) * .5 && !(L.GOODS[x].from > d)) a.push(L.GOODS[x].n); T(a.length ? a.join('、') : '大きく足りない物は、ありません。'); if (!t.lean) T('食べ物は、倉に' + zn(f) + '日分あります。'); }
    H(ai ? '売る物' : '店の品と値段'); const rows = L.GK.filter((x) => !(L.GOODS[x].from > d) && (!ai || L.GOODS[x].by === 'hashi')).map((x) => { const v = t.price[x] / L.base(x); return [L.GOODS[x].n, pr(t.price[x]) + 'すな', v > 1.04 ? '↑ ' + Math.round(v * 100 - 100) + '%高い' : v < .96 ? '↓ ' + Math.round(100 - v * 100) + '%安い' : 'ふつう', zn(t.stock[x] * L.F)]; });
    if (rows.length) out.push(table(['品', '値段', 'もととの差', '在庫'], rows), el('p', 's', 'もとの値段は「作る時間＋材料＋いたむ分」です。足りないと少し上がり、余ると少し下がります（0.8〜1.3倍まで）。')); else T('まだ、ありません。製材所ができると、板を売り始めます。');
    H('お金'); if (!ai) T('みんなの手持ちの合計　' + zn(t.wallet * L.F) + 'すな'); T((ai ? '橋本の金庫　' : '町の金庫　') + zn(t.fund * L.F) + 'すな');
    if (ai) { const b = s.bank; T(b.on ? '橋本銀行：貸している合計　' + zn(b.loan * L.F) + 'すな。利子はなく、手間賃は1回' + L.BANK.fee + 'すな。貸すのは橋本の仕事だけで、手持ちの3割までです。いつも' + L.BANK.keep * L.F + 'すなを残す決まりです' + (t.fund < L.BANK.keep - 5 ? '（まだ、ためている途中です）。' : '。') : '橋本銀行は、なか台の区役所ができたあと、あと' + (L.BANK.open - d) + '日で開く予定です。'); }
    H('町と町の売り買い'); for (const k of L.TK) if (k !== town) { const v = Math.round(L.owe(s, town, k) * L.F); T(L.TOWN[k].n + '：' + (v > 0 ? '売った分が' + v + 'すな多い' : v < 0 ? '買った分が' + -v + 'すな多い' : '差はありません')); }
    out.push(...last); const y = box.scrollTop; o.replaceChildren(...out); box.scrollTop = y;
  }
  $('kbx').onclick = () => box.close(); box.addEventListener('close', () => clearTimeout(tick));
  // 地図の人も、選んだことの場所へ歩いて行く。4秒に1人ずつ、順番に。声が届く子（skip）は動かさない
  const AT = { food: ['田', '秋の野菜'], cook: ['みんなの長い家'], home: ['直す家', '11月の家'], care: ['みんなの長い家'], watch: ['小山の見はり台', '坂の下の広場'], make: ['市場'], job: ['川の駅', 'お願いの窓口'], build: ['11月の家', '直す家'], rest: ['みんなの長い家', 'あまやどり'], play: ['坂の下の広場', '座れる階段'], learn: ['みんなの長い家'], meet: ['市場', '坂の下の広場'], sing: ['座れる階段'], study: ['小山の見はり台', '柿の木の庭'] };
  let turn = 0; const till = {}; // till：着いて、しばらくいるまで、次へ行かない
  function walk(skip) { if (!M.act || !M.people || document.hidden || M.s.mpp > 6) return; const l = M.people.map((q) => byName[q.n]).filter((p) => p && p.t === 'ame' && p.k !== skip() && !(till[p.k] > Date.now())); if (!l.length) return; const p = l[turn++ % l.length]; get((s) => { const n = s.now[p.i]; if (!n) return; const a = AT[n[0]], say = L.ACT[n[0]].n + '（' + ONE[n[1]] + '）'; const g = M.act({ k: p.k, to: a[(s.day + p.i) % a.length], say: say.length > 24 ? L.ACT[n[0]].n : say }); till[p.k] = Date.now() + ((g ? g.sec : 0) + 15) * 1000; }); }
  // 子がせりふで言う、きょうのこと
  const brief = (k) => { const p = L.PEOPLE.find((q) => q.k === k), r = p && L.to(M.clock.d, 10), n = r && r.done && r.s.now[p.i]; return n ? { food: '畑の手伝い', cook: '台所の手伝い', play: '外で遊ぶ日', learn: '勉強', meet: '人に会いに行く日', sing: '歌の練習', study: '調べもの', rest: '休む日' }[n[0]] || L.ACT[n[0]].n : ''; };
  window.TRI_KURASHI = { brief, rule: (o) => L.rule(o), stroll(skip) { setInterval(() => walk(skip), 4000); }, card, get, act, WHY, byName, open() { box.showModal(); draw(); } };
})();
