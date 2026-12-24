/* 光の駅伝の実況と解説：道ばたの2人が、声だけで話す。文字は出さない（2026-12-24 本人「開設者とか必要かな」→声だけ・大事な所だけに「いいよ」、「実況と解説を追加できる？」）。
   実況＝駅前の店の人（女の人、call-a）。起きたことを言う。解説＝店の常連（男の人、call-why）。なぜそうなったかを短く返す。最後の直線は実況だけ。
   せりふは mp3 に1本でならび、json に { 鍵: [始まり, 長さ, せりふ] } がある（解説の鍵は、読んだあと頭に w- が付く）。作り方と決まり：play/CLAUDE.md、聞くページ：call.html
     LightCall.load()                先に読んでおく（指でさわる前でもよい）。Promise
     const c = LightCall.create(ac, out)   1回のレースに1つ。読めていない間は、だまっている
     c.under         曲をここへつなぐと、話す間だけ曲が下がる（LightBgm.create(ac, c.under)）
     c.step(o, course)   pack.js の o と道を、1コマに1回（時間をとばす間は呼ばない。とばしたあとは o.skip = { t, from, to } を入れておく）。いつ何を言うかは中で決める
     c.stop(秒)      終わり。1秒以上なら、話しかけの話と、その返事は最後まで言う。短ければ、すぐ消す
   いつ何を言うかは LightCall.brain（音なし・node でも動く。試し：node play/tools/call-sim.js） */
(function (root) {
  'use strict';
  const VER = 3, pick = (a) => a[Math.floor(Math.random() * a.length)];
  const R = { first: 0.9, lead: 6.5, gap: 3.5, calm: 6, long: 8.5, final: 95, half: 400, max: 9, foe: 2, at: 4, solo: 2, back: 0.3, over: 1.4 }; // はじめの一言・先頭の話の時刻、話のあいだの休み（大事な話・ふつうの話）、だまりすぎの目安（秒）、最後の直線（残りm）、「残り400」、直線までの回数、相手の先頭・場所の話・解説だけの話の上限、実況から解説までの間、時間をとばす間にかかってよい長さ（秒）
  let prev = new Set(); // 前のレースで言ったこと。場所・先頭・風の話は、つづけて同じことを言わない

  // 解説：[鍵, 言ってよい時]。a＝話の子、z＝{ u: 進み0〜1, m: 走る人の力の残りのまん中, id: 場所 }。どれも pack.js の数字で本当の時だけ
  const less = (a, z) => a.tank < z.m - 0.04, more = (a, z) => a.tank > z.m + 0.02, half = (z) => z.u > 0.5;
  const front = [['late-1', (a, z) => a.plan === 'late' && half(z)], ['late-2', (a, z) => a.plan === 'late' && half(z) && more(a, z)], ['follow-1', (a, z) => a.plan === 'follow' && half(z)], ['tired-1', less], ['lead-1', (a, z) => a.plan === 'lead' && !half(z)], ['lead-2', (a, z) => z.id !== 'tunnel'], ['save-2', more], ['good-1', (a, z) => a.w[3] === z.id]];
  const WHY = { start: ['open-1', 'open-2', 'open-3'].map((k) => [k, () => true]), lead: front, front, foe: [['strong-1', more], ['tired-1', less], ['tired-2', (a, z) => a.tank < z.m], ['good-1', (a, z) => a.w[3] === z.id]], left: ['left-1', 'left-2'].map((k) => [k, () => true]), up: [['save-1', more], ['good-1', (a, z) => a.w[3] === z.id]], wind: [['wind-2', () => true], ['wind-1', () => true]] };

  // len(鍵)＝長さ（秒）。step(o, course, now) が { k: 鍵, cut: 前の話を切るか, re: つづけて言う解説の鍵 } か null を返す。now は音の時計
  function brain(len) {
    const said = new Set(); let hist = [], free = 0, n = 0, lead = null, early = null, leadT = 0, told = null, part = -1, partT = 0, foe = 0, at = 0, solo = 0, fin = null, two = false, wind = Math.random() < 0.65, goalT = 0, last = false, near = false, skip = null, back = false;
    const fresh = (k) => !said.has(k) && !prev.has(k), any = (a) => { a = a.filter(len); const b = a.filter((k) => !prev.has(k)); return pick(b.length ? b : a); }, three = (h, m) => any(Array.from({ length: m }, (_, i) => h + (i + 1)));
    const say = (k, now, cut, re) => { said.add(k); if (re) said.add(re); free = now + len(k) + (re ? R.back + len(re) : 0); return { k, cut: !!cut, re: re || null }; };
    // 実況 k に返す解説を1つえらぶ。room 秒に入らなければ、返さない
    const reply = (k, a, z, room) => { const [h, q] = k.split('-'), id = q.replace(/\d$/, ''), two = (g) => [[g + '-1', () => true], [g + '-2', () => true]], set = h === 'at' ? two(id) : k === 'skip-hill' ? two('climb') : k === 'skip-down' ? two('fall') : WHY[(h === 'front' || h === 'skip') && id === 'blue' ? 'foe' : h === 'skip' ? (id === a.id ? 'front' : '') : h] || []; const c = set.filter(([w, ok]) => { w = 'w-' + w; return len(w) && fresh(w) && ok(a, z) && room > len(k) + R.back + len(w) + 0.35; }); return c.length && (h === 'start' || h === 'left' || Math.random() < 0.8) ? 'w-' + pick(c)[0] : null; };
    function step(o, course, now) {
      const T = o.t, top = o.order[0], L = course.L, N = o.A.length, v = Math.max(4, top.v); if (T <= 0 || last) return null;
      const name = top.team ? 'blue' : top.id; // 相手の子は、画面と同じ「青いチーム」と呼ぶ
      if (o.n && !goalT) { goalT = now; return say(top.team ? any(['goal-blue', 'goal-blue2']) : 'goal-' + top.id, now, true); }
      const us = o.A.slice(0, 4);
      if (goalT) { if (now < free + 0.7 || us.some((a) => !a.fin)) return null; last = true; prev = said; const b = us.slice().sort((a, c) => a.place - c.place)[0], w = top.team === 0 ? [us.some((m) => m !== top && (top.behind[m.k] || 0) > 20) && 'won-wind', top.plan === 'lead' && early === top.id && 'won-lead', top.plan === 'follow' && 'won-follow', top.plan === 'late' && 'won-late'] : [b.fin - top.fin < 0.7 && 'lost-close', 'lost-1', 'lost-2'], c = w.filter(Boolean).map((k) => 'w-' + k).filter(len), d = c.filter(fresh);
        return say(three(top.team === 0 ? 'win-' : 'lose-', 2), now, false, c.length && pick((d.length ? d : c).slice(0, 2))); }
      if (o.skip && o.skip !== skip) { skip = o.skip; back = true; hist = []; lead = null; } // 時間をとばして、いま画面にもどった
      if (top.id !== lead) { leadT = lead ? T : T - 9; lead = top.id; }
      const x = Math.min(top.x, L - 1), p = course.iOf(x), kind = course.sub[p]; if (p !== part) { part = p; partT = T; }
      if (!hist.length || T - hist[hist.length - 1].T > 0.5) { hist.push({ T, rk: us.map((a) => a.rk), b: us.map((a) => Object.assign({}, a.behind)) }); if (hist.length > 9) hist.shift(); }
      if (!early && top.x > 90) early = top.id;
      const left = L - top.x, eta = left / v, fits = (k, s) => s > len(k) + 0.35, tk = o.A.map((a) => a.tank).sort((a, b) => a - b), z = { u: top.x / L, m: (tk[N / 2 - 1] + tk[N / 2]) / 2, id: course.kindAt(x) };
      if (left < R.final) { // 最後の直線：4人のうち、いちばん前の子のことを1回。様子が変わったら、もう1回。ならんだら、もう1回だけ
        if (now < free + 0.25) return null;
        const b = us.slice().sort((a, c) => a.rk - c.rk)[0], k = (b.rk === 1 ? 'top-' : top.x - b.x < 6 ? 'chase-' : 'hold-') + b.id;
        if (!fin) { fin = k; return fits(k, eta) ? say(k, now) : null; }
        const q = o.order[1]; if (!near && left < 30 && top.x - q.x < 0.5 && top.team !== q.team && fits('close-1', eta)) { near = true; return say('close-1', now); }
        if (!two && left < 55 && now > free + 0.9 && k !== fin && fits(k, eta)) { two = true; return say(k, now); }
        return null;
      }
      if (!n) { if (T < R.first) return null; n++; const k = three('start-', 3); return say(k, now, false, reply(k, top, z, 99)); }
      // 話してよい残りの秒数：画面に出ている区間の終わりまで（とばす間に少しかかってよい）。「残り400」と、最後の直線の前は、あけておく
      const E = ((course.show || [[0, 9999]]).find(([a, b]) => x >= a - 9 && x < b) || [0, 0])[1]; if (!E) return null; let room = E < L ? (E - x) / v + R.over : (left - R.final) / v; if (left > R.half && left - R.half < 110) room = Math.min(room, (left - R.half) / v);
      if (back) { // とばしたあとの一言：先頭が変わっていれば、いまの先頭。ほかは、坂をこえたこと・いまいる場所
        if (now < free + 0.2) return null; back = false; const h = course.sub[course.iOf(skip.to) - 1], hill = (h === 'hill' || h === 'down') && 'skip-' + h, here = any(['at-' + kind, 'at-' + kind + '2']), c = [lead !== told && 'skip-' + name, hill, here, 'skip-1', 'skip-2'].filter((k) => k && len(k) && !said.has(k) && fits(k, room)), k = c.find((k) => !prev.has(k)) || c[0];
        if (k) { if (k === 'skip-' + name) told = lead; if (k[0] === 'a') at++; n++; return say(k, now, false, reply(k, top, z, room)); } }
      if (left <= R.half && left > R.half - 25 && ![...said].some((k) => k.startsWith('left-'))) { if (now < free + 0.15) return null; const k = three('left-', 2); return say(k, now, false, reply(k, top, z, room)); }
      if (T < R.lead || now < free + R.gap) return null;
      const rest = now - free, long = rest > R.long ? 1 : 0, ok = (k) => long ? !said.has(k) : fresh(k); // だまりすぎた時は、前のレースと同じ話でも言い、上限もゆるめる
      if (n >= R.max + long * 3) return null;
      const C = [], add = (w, k) => { if (len(k) && fits(k, room) && (w > 6 || rest > R.calm)) C.push([w, k]); };
      const steady = T - leadT > 0.8, old = hist[0], span = T - old.T;
      if (steady && lead !== told) { const own = top.team === 0, k = own ? (!told && x < 120 && ok('lead-' + lead) ? 'lead-' : 'front-') + lead : any(['front-blue', 'front-blue2'].filter(ok)); if (k && !said.has(k) && (own || foe < R.foe + long)) add(own ? 10 : 7, k); }
      if (span > 3) us.forEach((a, i) => {
        if (a.rk > 1 && a.rk <= N / 2 && old.rk[i] - a.rk >= 2 && !said.has('up-' + a.id)) add(8, 'up-' + a.id);
        if (wind && ![...said].some((k) => k.startsWith('wind-')) && ok('wind-' + a.id) && us.some((m, j) => j !== i && (m.behind[i] || 0) - (old.b[j][i] || 0) > span * 0.75 && m.x < a.x && a.x - m.x < 3.6)) add(5, 'wind-' + a.id);
      });
      const ak = 'at-' + kind, pk = any([ak, ak + '2'].filter(ok)), lastPart = part === course.N - 1; if (pk && at < R.at + long && ![...said].some((k) => k.startsWith(ak)) && T - partT > 0.6 && T - partT < (long ? 99 : 11) && (lastPart || fits(pk, ((part + 1) * course.PART - x) / v))) add(lastPart ? 6.5 : 3, pk);
      if (solo < R.solo + long) { // 解説だけの話：しずかな区間で
        const w = (k, c) => { if (c) add(k[2] === 'k' || k[2] === 'u' ? 4 : 2, k); }, ks = us.slice().sort((a, b) => b.tank - a.tank), hi = ks[0], lo = ks[3], new_ = (k) => ok(k) && ![...said].some((q) => q.slice(0, 6) === k.slice(0, 6));
        if (z.u > 0.3) { w('w-keep-' + hi.id, new_('w-keep-') && hi.plan !== 'lead' && hi.rk > 1 && hi.tank > z.m + 0.03 && ok('w-keep-' + hi.id)); w('w-used-' + lo.id, z.u > 0.42 && new_('w-used-') && less(lo, z) && (lo.id !== 'rina' || lo.s.gu >= 50) && ok('w-used-' + lo.id)); w('w-near-1', top.x - o.order[N / 2 - 1].x < 5 && ok('w-near-1')); w('w-team-1', us.every((a) => a.rk <= N * 2 / 3) && ok('w-team-1')); w('w-spread-1', top.x - o.order[N - 1].x > 28 && ok('w-spread-1')); }
      }
      if (!C.length) return null; const k = C.sort((a, b) => b[0] - a[0])[0][1]; n++;
      if (/^(lead|front)-/.test(k)) { told = lead; if (top.team) foe++; } if (k === pk) at++; if (k[0] === 'w' && k[1] === '-') { solo++; return say(k, now); }
      return say(k, now, false, reply(k, k.startsWith('up-') || k.startsWith('wind-') ? us.find((a) => k.endsWith(a.id)) : top, z, room));
    }
    return { step, said };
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

  function create(ac, out) {
    const to = out || ac.destination, master = ac.createGain(), under = ac.createGain(); master.gain.value = 1; master.connect(to); under.connect(to);
    const B = brain((k) => tab && tab[k] ? tab[k][1] : 0); let cur = [], dead = false; if (!tab) load().catch(() => {});
    const quiet = (t, d) => { under.gain.cancelScheduledValues(t); under.gain.setTargetAtTime(0.5, t, 0.07); under.gain.setTargetAtTime(1, t + d, 0.35); };
    function hush(f) { const t = ac.currentTime; cur.forEach((v) => { v.g.gain.setTargetAtTime(0, t, f / 3); try { v.s.stop(t + f * 1.5); } catch (e) {} }); cur = []; }
    function voice(k, t) { const [b, d, , buf] = tab[k], s = ac.createBufferSource(), g = ac.createGain(), v = { k, s, g, t }; s.buffer = buf; s.connect(g); g.connect(master); s.start(t, b, d); cur.push(v); s.onended = () => { g.disconnect(); cur = cur.filter((x) => x !== v); }; return d; }
    function play(k, cut, re) { if (cut) hush(0.08); const t = ac.currentTime + (cut ? 0.06 : 0.02); let d = voice(k, t); if (re) d += R.back + voice(re, t + d + R.back); quiet(t, d); }
    return {
      master, under, say: (k) => { if (tab && tab[k]) play(k, true); }, get now() { const v = cur.filter((x) => x.t <= ac.currentTime).pop(); return v ? v.k : null; }, get busy() { return cur.length > 0; }, get said() { return [...B.said]; },
      step(o, course) { if (dead || !tab || ac.state !== 'running') return; const q = B.step(o, course, ac.currentTime); if (q && tab[q.k]) play(q.k, q.cut, q.re); },
      stop(f) { if (dead) return; dead = true; if (!(f >= 1)) hush(f || 0.3); setTimeout(() => { master.disconnect(); under.disconnect(); }, 14000); }
    };
  }
  root.LightCall = { load, create, brain, R };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightCall;
})(typeof window !== 'undefined' ? window : globalThis);
