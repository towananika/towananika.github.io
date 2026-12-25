/* 光の駅伝の実況と解説：道ばたの2人が、声だけで話す。文字は出さない（2026-12-24 本人「開設者とか必要かな」→声だけ・大事な所だけに「いいよ」、「実況と解説を追加できる？」）。
   個人戦：1人ずつ、名前で呼ぶ。人数は8人でも9人でもよい（9人目は sumi。人数を言うせりふは作らない）（2026-12-25 本人「チームではなく個人戦にする。ベンチマークはやはりウマ娘」。トキ・メイ・カノ・ニコ・スミは仮の名前）。実況＝駅前の店の人（女の人、call-a）。起きたことを言う。解説＝店の常連（男の人、call-why）。なぜそうなったかを短く返す。最後の200mは、短い実況をつづける。
   せりふは mp3 に1本でならび、json に { 鍵: [始まり, 長さ, せりふ] } がある（解説の鍵は、読んだあと頭に w- が付く）。作り方と決まり：play/CLAUDE.md、聞くページ：call.html
     LightCall.load()                先に読んでおく（指でさわる前でもよい）。Promise
     const c = LightCall.create(ac, out, { hold: () => voice.talking })   1回のレースに1つ。読めていない間は、だまっている。hold（なくてもよい）が true の間は、走る子の声（../voice/race/voice.js）が終わるまで待つ。号砲・最後の200mで先頭が変わった時・1着とその子の話は待たない
     c.under         曲をここへつなぐと、話す間だけ曲が下がる（LightBgm.create(ac, c.under)）
     c.step(o, course)   pack.js の o と道を、1コマに1回（時間をとばす間は呼ばない。とばしたあとは o.skip = { t, from, to } を入れておく）。いつ何を言うかは中で決める
     c.done          終わりの話まで言ったか
     c.turn          ゴールのあと、応援した子がひとこと言ってよい時（1着なら勝った子の話のあと、ほかは着順とねぎらいのあと）
     c.stop(秒)      終わり。1秒以上なら、話しかけの話と、その返事は最後まで言う。短ければ、すぐ消す
   いつ何を言うかは LightCall.brain（音なし・node でも動く。試し：node play/tools/call-sim.js） */
(function (root) {
  'use strict';
  const VER = 7, pick = (a) => a[Math.floor(Math.random() * a.length)];
  // はじめの一声・先頭の話の時刻、話のあいだの休み（大事な話・ふつうの話）、残り400からのふつうの休み、だまりすぎの目安（秒）、最後の直線（残りm）、残り400までの話の数、場所の話・解説だけの話の上限、人が替わる時の間、時間をとばす間にかかってよい長さ（秒）
  // 声の高さと間は、競馬の実況を測った研究（Trouvain & Barry 2000：終わりへ向けて高く、間は短く、話す速さは上げない）に合わせる
  const R = { first: 0.25, lead: 5.5, gap: 4.4, calm: 8.8, late: 5.8, long: 9, last: 125, max: 5, at: 3, solo: 2, back: 0.3, over: 1.4 };
  let prev = new Set(); // 前のレースで言ったこと。場所・先頭・風の話は、つづけて同じことを言わない

  // 解説：[鍵, 言ってよい時]。a＝話の子、z＝{ u: 進み0〜1, m: 走る人の力の残りのまん中, id: 場所 }。どれも pack.js の数字で本当の時だけ
  const less = (a, z) => a.tank < z.m - 0.04, more = (a, z) => a.tank > z.m + 0.02, half = (z) => z.u > 0.5;
  const front = [['late-1', (a, z) => a.plan === 'late' && half(z)], ['late-2', (a, z) => a.plan === 'late' && half(z) && more(a, z)], ['follow-1', (a, z) => a.plan === 'follow' && half(z)], ['tired-1', less], ['lead-1', (a, z) => a.plan === 'lead' && !half(z)], ['lead-2', (a, z) => z.id !== 'tunnel'], ['save-2', more], ['good-1', (a, z) => a.w[3] === z.id], ['strong-1', more], ['tired-2', (a, z) => a.tank < z.m]];
  const all = (...k) => k.map((q) => [q, () => true]);
  const WHY = { open: all('open-1', 'open-2', 'open-3'), lead: front, front, left: all('left-1', 'left-2'), up: [['save-1', more], ['good-1', (a, z) => a.w[3] === z.id]], draft: all('wind-1', 'draft-1'), hop: all('hop-1', 'hop-2') };
  const GAPS = [[0, 1.5], [3, 4], [5, 6.5], [8, 9], [10, 12.5], [15, 18]]; // 差の言い方と、その上の境目（m）

  const keep = (a, z) => a.plan !== 'lead' && a.rk > 1 && a.tank > z.m + 0.02, used = (a, z) => less(a, z) && (a.id !== 'rina' || a.s.gu >= 50);
  // len(鍵)＝長さ（秒）。step(o, course, now) が { k: 鍵, cut: 前の話を切るか, re: つづけて言う鍵の配列 } か null を返す。now は音の時計。hold＝走る子が話している。o.fav＝応援する子（o.A の番号。なくてもよい）
  const pause = (k) => /^(rk|pl)-/.test(k) ? 0 : k.startsWith('n-') ? 0.05 : R.back;
  function brain(len) {
    const said = new Set(); let hist = [], free = 0, n = 0, lead = null, early = null, leadT = 0, told = null, part = -1, partT = 0, at = 0, solo = 0, gaps = 0, kept = null, keptRk = 9, paid = false, marks = 0, draft = Math.random() < 0.65, roll = Math.random() < 0.75, ease = Math.random() < 0.6, goalT = 0, sung = 0, won1 = false, pre = null, skip = null, back = false, todo = [], finLead = null, saveHop = -1; const hopped = new Set();
    const has = (h) => [...said].some((k) => k.startsWith(h)), fresh = (k) => !said.has(k) && !prev.has(k), any = (a) => { a = a.filter(len); const b = a.filter((k) => !prev.has(k)); return pick(b.length ? b : a); }, three = (h, m) => any(Array.from({ length: m }, (_, i) => h + (i + 1)));
    const span = (k, re) => len(k) + (re || []).reduce((s, q) => s + pause(q) + len(q), 0);
    const say = (k, now, cut, re) => { re = (re || []).filter(Boolean); [k, ...re].forEach((q) => said.add(q)); free = now + span(k, re); return { k, cut: !!cut, re }; };
    // 実況 k に返す解説を1つえらぶ。room 秒に入らなければ、返さない。a＝話の子。前に「力を残してる」と言った子が前へ出たら、必ずそのことを返す
    const reply = (k, a, z, room, sure) => { const [h, q] = k.split('-'), id = q.replace(/\d$/, ''), two = (g) => all(g + '-1', g + '-2'), can = (w) => len(w) && room > len(k) + R.back + len(w) + 0.35;
      if (a.id === kept && a.rk < keptRk && !paid && id === a.id && h !== 'me') { const w = any(['w-told-1', 'w-told-2']); if (can(w)) { paid = true; return w; } }
      let set = ease && !has('w-breath-') && (id === 'tunnel' || /^skip-\d/.test(k)) ? all('breath-1', 'breath-2') : h === 'at' ? two(id) : k === 'skip-hill' ? two('climb') : k === 'skip-down' ? two('fall') : WHY[h === 'skip' ? (id === a.id ? 'front' : '') : h] || []; if (!told && z.u < 0.1 && (h === 'lead' || h === 'front')) set = set.concat(WHY.open);
      const c = set.filter(([w, ok]) => { w = 'w-' + w; return fresh(w) && ok(a, z) && can(w); }); return c.length && (sure || Math.random() < (z.u < 0.7 ? 0.4 : 0.8)) ? 'w-' + pick(c)[0] : null; };
    function step(o, course, now, hold) {
      const T = o.t, top = o.order[0], sec = o.order[1], L = course.L, N = o.A.length, v = Math.max(4, top.v); if (sung === 3) return null;
      if (T <= 0) { if (pre === null) pre = now; if (n || pre < 0 || now - pre < 0.3) return null; pre = -1; return hold ? null : say(three('pre-', 2), now); } // ならんだ所で一言。号砲まで、だまる
      const us = o.A, name = top.id, fav = us[o.fav];
      if (o.n && !goalT) { goalT = now; return say('goal-' + name, now, true); }
      if (goalT) { // 着いたあと：勝った子のこと → なぜ勝てたか。応援した子が2着より後なら、その子の着順とねぎらい。いなければ、みんなへ
        if (now < free + 0.5) return null; const w8 = (c) => { c = c.filter(Boolean).map((k) => 'w-' + k).filter(len); const d = c.filter(fresh); return c.length && pick((d.length ? d : c).slice(0, 2)); }, ease2 = Math.random() < 0.45 && any(['after-1', 'after-2', 'w-after-1']);
        if (!sung) { if (!sec.fin && now < goalT + 5) return null; sung = 1; won1 = fav === top; return say('won-' + name, now, false, [w8([sec.fin && sec.fin - top.fin < 0.7 && 'lost-close', name === kept && 'won-told', top.plan === 'lead' && early === name && 'won-lead', top.plan === 'follow' && 'won-follow', top.plan === 'late' && 'won-late'])]); }
        if (hold || (fav && fav !== top ? !fav.fin : us.some((a) => !a.fin))) return null; sung = 3; prev = said;
        return fav && fav !== top ? say('n-' + fav.id, now, false, ['pl-' + fav.place, three('lose-', 2), w8(['lost-1', 'lost-2'])]) : say(three('end-', 2), now, false, [ease2]); }
      if (o.skip && o.skip !== skip) { skip = o.skip; back = true; hist = []; lead = null; todo = []; } // 時間をとばして、いま画面にもどった
      if (top.id !== lead) { leadT = lead ? T : T - 9; lead = top.id; }
      const x = Math.min(top.x, L - 1), p = course.iOf(x), kind = course.sub[p]; if (p !== part) { part = p; partT = T; }
      if (!hist.length || T - hist[hist.length - 1].T > 0.5) { hist.push({ T, rk: us.map((a) => a.rk), top, sec, gap: top.x - sec.x }); if (hist.length > 9) hist.shift(); }
      if (!early && top.x > 90) early = top.id;
      const left = L - top.x, gap = top.x - sec.x, eta = left / v, fits = (k, s) => s > len(k) + 0.35, tk = o.A.map((a) => a.tank).sort((a, b) => a - b), z = { u: top.x / L, m: (tk[(N - 1) >> 1] + tk[N >> 1]) / 2, id: course.kindAt(x) };
      if (!n) { if (T < R.first) return null; n++; return say(three('start-', 3), now); }
      if (hold && !(marks && finLead && lead !== finLead)) return null; // 走る子の声が終わるまで待つ
      // 話してよい残りの秒数：画面に出ている区間の終わりまで（とばす間に少しかかってよい）。「残り400」「残り200」「最後の直線」の前は、あけておく
      const E = ((course.show || [[0, 9999]]).find(([a, b]) => x >= a - 9 && x < b) || [0, 0])[1]; if (!E) return null; let room = E < L ? (E - x) / v + R.over : (left - R.last) / v; for (const m of [400, 200]) if (left > m && left - m < 110) room = Math.min(room, (left - m) / v);
      // 道いっぱいの水たまり：先頭の子がとんだ瞬間に言う（最後の200mの前に1つ、あとに1つまで）。選んだ1つ（saveHop。ないこともある）の前は、口をあけておく
      const H = course.hops || []; if (saveHop < 0) saveHop = Math.floor(Math.random() * 5); const wi = H.findIndex((h) => x < h.s + h.len + 4), wet = H[wi]; if (wet && x < wet.s && wi === saveHop) room = Math.min(room, (wet.s - x) / v + 0.25);
      if (wet && x > wet.s + 0.3 && top.leap && hopped.size < (marks ? 2 : 1) && !hopped.has(wi) && now >= free + 0.1 && (!finLead || lead === finLead)) { const k = three('hop-', 3); if (!said.has(k) && len(k) && fits(k, room) && (left > R.last || left / v > len(k) + 0.6)) { hopped.add(wi); if (!marks) n++; return say(k, now, false, [marks ? null : reply(k, top, z, room)]); } }
      // 2番手と差。すぐうしろなら「すぐうしろに」、はなれていれば「2番手は」と差
      const ASK = { second: () => { const k = (gap < 4 ? 'next-' : 'sec-') + sec.id; return gap > 0.4 && sec.x - o.order[2].x > 0.4 && !said.has(k) ? k : null; }, far: () => { const g = GAPS.find(([, m]) => gap < m); return g && gaps < 2 ? 'gap-' + g[0] : null; }, stay: () => said.has('stay-' + name) ? null : 'stay-' + name };
      if (left < 200 && !marks) marks = 1;
      if (marks) return finish(); // ここから最後の200m
      if (back) { // とばしたあとの一言：先頭が変わっていれば、いまの先頭。ほかは、坂をこえたこと・いまいる場所
        if (now < free + 0.2) return null; back = false; const h = course.sub[course.iOf(skip.to) - 1], hill = (h === 'hill' || h === 'down') && 'skip-' + h, here = any(['at-' + kind, 'at-' + kind + '2']), c = [lead !== told && 'skip-' + name, hill, here, 'skip-1', 'skip-2'].filter((k) => k && len(k) && !said.has(k) && fits(k, room)), k = c.find((k) => !prev.has(k)) || c[0];
        if (k) { const re = reply(k, top, z, room); const same = k !== 'skip-' + name && lead === told; told = k === 'skip-' + name ? lead : told; if (k[0] === 'a') at++; n++; if (!re && Math.random() < 0.45) todo = same ? [Math.random() < 0.6 ? 'stay' : 'second'] : ['second', 'far']; return say(k, now, false, [re]); } }
      if (left <= 400 && left > 375 && !has('left-')) { if (now < free + 0.15) return null; const k = three('left-', 2); todo = []; return say(k, now, false, [reply(k, top, z, room, true)]); }
      while (todo.length) { if (now < free + 0.15) return null; const k = ASK[todo.shift()](); if (k && len(k) && fits(k, room)) { if (k[0] === 'g') gaps++; else if (k[0] === 'n') todo = []; return say(k, now, false, [k[0] === 'n' || k[0] === 's' && k[1] === 'e' ? reply(k, sec, z, room) : null]); } }
      const rest = now - free, long = rest > R.long ? 1 : 0, ok = (k) => long ? !said.has(k) : fresh(k); // だまりすぎた時は、前のレースと同じ話でも言い、上限もゆるめる
      if (T < R.lead || now < free + (n === 1 ? 2.6 : left > 400 ? R.gap : 3.6) || (left > 400 && n >= R.max + long * 3)) return null;
      const C = [], add = (w, k, re) => { if (len(k) && fits(k, room) && (w > 6 || rest > (left > 400 ? R.calm : R.late))) C.push([w, k, re]); };
      const steady = T - leadT > 0.8, old = hist[0], dt = T - old.T;
      if (steady && lead !== told) { const k = (!told && x < 120 && ok('lead-' + lead) ? 'lead-' : 'front-') + lead; if (!said.has(k)) add(10, k); }
      if (dt > 3) us.forEach((a, i) => {
        if (a.rk > 1 && a.rk <= N / 2 && old.rk[i] - a.rk >= 2 && !said.has('up-' + a.id)) add(8, 'up-' + a.id);
        if (draft && !has('draft-') && a.rk > 1 && a.slip > 0.5 && Math.min(...us.filter((q) => q.rk < a.rk).map((q) => q.x - a.x)) < 2.5) add(a === fav ? 5.5 : 4, 'draft-' + a.id);
      });
      // 「とどくかね？」→ 力の残りをくらべて返す
      if (left < 345 && gap > 1.5 && gap < 8 && !has('ask-') && Math.abs(sec.tank - top.tank) > 0.03) { const k = three('ask-', 2), w = any(sec.tank > top.tank ? ['w-yes-1', 'w-yes-2'] : ['w-no-1', 'w-no-2']); if (len(w) && room > len(k) + R.back + len(w) + 0.35) add(7.5, k, [w]); }
      const ak = 'at-' + kind, pk = any([ak, ak + '2'].filter(ok)); if (pk && at < R.at + long && !has(ak) && T - partT > 0.6 && T - partT < (long ? 99 : 11) && fits(pk, ((part + 1) * course.PART - x) / v)) add(3, pk);
      if ((kind === 'river' || kind === 'bridge') && ok('air-1')) { add(2.5, 'air-1'); if (ok('w-' + kind + '-1')) add(3.2, 'w-' + kind + '-1'); }
      // 前から順に、4人の名前を読む（1レースに1回まで）。応援する子がいれば、その子のいまの順位も
      if (roll && left < 400 && !has('roll-') && [0, 1, 2, 3].every((i) => o.order[i].x - o.order[i + 1].x > 0.7)) { const ns = o.order.slice(0, 4).map((a) => 'n-' + a.id); if (room > span('roll-1', ns) + 0.35) add(7.3, 'roll-1', ns); }
      const near = (a) => { const i = o.order.indexOf(a), q = o.order[i + 1]; return o.order[i - 1].x - a.x > 0.5 && (!q || a.x - q.x > 0.5); }, me = (fav && fav !== top && !said.has('me-' + fav.id) ? [fav] : us.filter((a) => a.rk > 2 && !has('me-') && ok('me-' + a.id))).filter((a) => a.rk > 1 && near(a)); if (z.u > 0.2 && me.length) { const good = (a) => z.u > 0.3 && (keep(a, z) || used(a, z)), a = me.find(good) || pick(me), rk = 'rk-' + a.rk, ks = ['w-keep-' + a.id, 'w-used-' + a.id].filter((w, i) => len(w) && !said.has(w) && z.u > 0.3 && (i ? used(a, z) : keep(a, z)) && room > len('me-' + a.id) + len(rk) + R.back + len(w) + 0.35); add(a === fav ? 6.5 : ks.length ? 5 : 3.5, 'me-' + a.id, [rk, ks[0]]); }
      if (solo < R.solo + long) { // 解説だけの話：しずかな区間で
        const w = (g, k, c) => { if (c && ok(k)) add(g, k); }, ks = us.slice().sort((a, b) => b.tank - a.tank), hi = ks.find((a) => keep(a, z)), lo = ks[N - 1];
        if (z.u > 0.3) { if (hi) w(left < 400 ? 7.2 : 5, 'w-keep-' + hi.id, !has('w-keep-')); w(4, 'w-used-' + lo.id, !has('w-used-') && z.u > 0.42 && used(lo, z)); w(2, 'w-near-1', top.x - o.order[(N >> 1) - 1].x < 5); w(2, 'w-spread-1', top.x - o.order[N - 1].x > 28); if (ease && !has('w-breath-') && left > 420) w(4.5, three('w-breath-', 2), true); }
      }
      if (!C.length) return null; const [, k, extra] = C.sort((a, b) => b[0] - a[0])[0]; n++;
      if (k === pk) at++; if (k[0] === 'w' && k[1] === '-') { solo++; if (k.startsWith('w-keep-')) { kept = k.slice(7); keptRk = o.A.find((a) => a.id === kept).rk; } return say(k, now); }
      if (extra) { const w = extra[1]; if (w && w.startsWith('w-keep-')) { kept = w.slice(7); keptRk = o.A.find((a) => a.id === kept).rk; } return say(k, now, false, extra); }
      const re = reply(k, k.startsWith('up-') || k.startsWith('draft-') ? us.find((a) => k.endsWith(a.id)) : top, z, room);
      if (/^(lead|front)-/.test(k)) { told = lead; if (!re && (left < 400 || Math.random() < 0.4)) todo = ['second', 'far']; }
      return say(k, now, false, [re]);

      // 最後の200m：短い声を、終わりへ向けて間をつめながら。どれも、その瞬間に本当のことだけ。1つのことは1回
      function finish() {
        if (now < free + (left > R.last ? 0.6 : left > 60 ? 0.4 : 0.22)) return null; const go = (k, re) => { finLead = finLead || lead; if (k === 'p1-' + name) finLead = lead; const a = o.A.find((a) => a.id === kept), w = any(['w-told-1', 'w-told-2']); if (a && !paid && a.rk < keptRk && /^(p1|p2|pass)-/.test(k) && k.endsWith('-' + kept) && marks === 2 && (left - R.last) / v > len(k) + R.back + len(w) + 0.35) { paid = true; re = [w]; } return say(k, now, false, re); }, can = (k) => k && len(k) && !said.has(k) && fits(k, eta);
        if (marks === 1 && !hold) { marks = 2; const k = three('two-', 2); if (left > 178 && can(k)) return go(k); }
        if (marks === 2 && left < R.last && !hold) { marks = 3; const k = three('last-', 2); if (left > 106 && can(k)) return go(k); }
        if (!hold && left < 101 && left > 92 && can('m100-1')) return go('m100-1'); if (!hold && left < 51 && left > 43 && can('m50-1')) return go('m50-1');
        const q = hist.length > 3 ? hist[hist.length - 4] : null, same = q && q.top === top && q.sec === sec, wait = marks === 2 && (left - R.last) / v, fit = (k) => can(k) && (!wait || fits(k, wait));
        const c = [];
        if (finLead && lead !== finLead && T - leadT > 5) finLead = lead; // 言いそびれた
        if (finLead && lead !== finLead) { if (T - leadT < 0.25) return null; if (fit('pass-' + name)) { finLead = lead; said.add('p1-' + name); return go('pass-' + name); } }
        if (hold) return null;
        if (left < 60 && gap < 0.7) c.push('close-1', 'close-2');
        c.push('p1-' + name); if (gap > 8) c.push('run-' + name);
        if (same && q.gap - gap > 0.45 && gap > 0.8 && gap < 8) c.push('gain-' + sec.id);
        if (gap > 0.5 && gap < 8 && sec.x - o.order[2].x > 0.5) c.push('p2-' + sec.id);
        if (marks === 3) [fav, o.order[2]].forEach((a) => { if (a && a !== top && a !== sec && !has('chase-' + a.id)) { const h = top.x - a.x < 8 ? 'chase-' : 'hold-'; if (h === 'chase-' ? [...said].filter((k) => k.startsWith(h)).length < 2 : !has(h)) c.push(h + a.id); } }); // 同じ言い方を、くり返しすぎない
        if (left < 45 && T - leadT > 6 && gap > 0.8) c.push('still-' + name); if (left < 90 && gap > 1.5) c.push('go-' + name); if (left < 110 && !has('cheer-')) c.push(three('cheer-', 2));
        const k = c.find(fit); return k ? go(k) : null;
      }
    }
    return { step, said, get done() { return sung === 3; }, get turn() { return sung === 3 || (sung === 1 && won1); } };
  }

  // ---- 音
  let tab = null, wait = null;
  const HERE = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src || 'call.js').replace(/call\.js.*$/, '');
  function read() {
    const get = (f, how) => fetch(HERE + f + '?v=' + VER).then((r) => { if (!r.ok) throw new Error('call ' + r.status); return r[how](); });
    const ctx = () => { const C = root.OfflineAudioContext || root.webkitOfflineAudioContext; try { return new C(1, 1, 24000); } catch (e) { return new C(1, 1, 44100); } };
    const one = (f) => Promise.all([get(f + '.mp3', 'arrayBuffer').then((a) => new Promise((ok, no) => { ctx().decodeAudioData(a, ok, no); })), get(f + '.json', 'json')]);
    return Promise.all([one('call-a'), one('call-why')]).then(([[A, a], [B, b]]) => { const tab = {}; for (const k in a) tab[k] = [...a[k], A]; for (const k in b) tab['w-' + k] = [...b[k], B]; return tab; }); // 鍵 → [始まり, 長さ, せりふ, 音]
  }
  function load() { return wait || (wait = read().then((d) => (tab = d)).catch((e) => { wait = null; throw e; })); }

  function create(ac, out, opt) {
    const hold = (opt && opt.hold) || (() => false);
    const to = out || ac.destination, master = ac.createGain(), under = ac.createGain(); master.gain.value = 1; master.connect(to); under.connect(to);
    const B = brain((k) => tab && tab[k] ? tab[k][1] : 0); let cur = [], dead = false; if (!tab) load().catch(() => {});
    const quiet = (t, d) => { under.gain.cancelScheduledValues(t); under.gain.setTargetAtTime(0.5, t, 0.07); under.gain.setTargetAtTime(1, t + d, 0.35); };
    function hush(f) { const t = ac.currentTime; cur.forEach((v) => { v.g.gain.setTargetAtTime(0, t, f / 3); try { v.s.stop(t + f * 1.5); } catch (e) {} }); cur = []; }
    function voice(k, t) { const [b, d, , buf] = tab[k], s = ac.createBufferSource(), g = ac.createGain(), v = { k, s, g, t }; s.buffer = buf; s.connect(g); g.connect(master); s.start(t, b, d); cur.push(v); s.onended = () => { g.disconnect(); cur = cur.filter((x) => x !== v); }; return d; }
    function play(k, cut, re) { if (cut) hush(0.08); const t = ac.currentTime + (cut ? 0.06 : 0.02); let d = voice(k, t); for (const q of re || []) if (tab[q]) { d += pause(q); d += voice(q, t + d); } quiet(t, d); }
    return {
      master, under, say: (k) => { if (tab && tab[k]) play(k, true); }, get now() { const v = cur.filter((x) => x.t <= ac.currentTime).pop(); return v ? v.k : null; }, get busy() { return cur.length > 0; }, get said() { return [...B.said]; }, get done() { return B.done; }, get turn() { return !cur.length && B.turn; }, // done＝終わりの話まで言った
      step(o, course) { if (dead || !tab || ac.state !== 'running') return; const q = B.step(o, course, ac.currentTime, hold()); if (q && tab[q.k]) play(q.k, q.cut, q.re); },
      stop(f) { if (dead) return; dead = true; if (!(f >= 1)) hush(f || 0.3); setTimeout(() => { master.disconnect(); under.disconnect(); }, 14000); }
    };
  }
  root.LightCall = { load, create, brain, pause, R };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightCall;
})(typeof window !== 'undefined' ? window : globalThis);
