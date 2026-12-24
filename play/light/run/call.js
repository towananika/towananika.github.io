/* 光の駅伝の実況：駅前の店の人が、道ばたから声だけで話す（2026-12-24 本人「開設者とか必要かな」→声だけ・大事な所だけ、に「いいよ」）。文字は出さない。
   せりふは call-a.mp3 に1本でならび、call-a.json に { 鍵: [始まり, 長さ, せりふ] } がある。作り方と決まり：play/CLAUDE.md、聞くページ：call.html
     LightCall.load()                先に読んでおく（指でさわる前でもよい）。Promise
     const c = LightCall.create(ac, out)   1回のレースに1つ。読めていない間は、だまっている
     c.under         曲をここへつなぐと、話す間だけ曲が下がる（LightBgm.create(ac, c.under)）
     c.step(o, course)   pack.js の o と道を、1コマに1回。いつ何を言うかは中で決める
     c.stop(秒)      終わり。1秒以上なら、話しかけの1本は最後まで言う。短ければ、すぐ消す
   いつ何を言うかは LightCall.brain（音なし・node でも動く。試し：node play/tools/call-sim.js） */
(function (root) {
  'use strict';
  const VOICE = 'a', OWN = ['coco', 'sora', 'yuna', 'rina'], pick = (a) => a[Math.floor(Math.random() * a.length)];
  const R = { first: 0.9, lead: 6.5, gap: 2.6, calm: 4.5, long: 8, final: 58, max: 7, foe: 2, at: 2 }; // はじめの一言・先頭の話の時刻、話のあいだの休み（大事な話・ふつうの話）、だまりすぎの目安（秒）、最後の直線（残りm）、直線までの本数、相手の先頭・場所の話の上限（本数は道420mの時。長さに合わせて変わる）
  let prev = new Set(); // 前のレースで言ったこと。場所・先頭・風の話は、つづけて同じことを言わない

  // len(鍵)＝長さ（秒）。step(o, course, now) が { k: 鍵, cut: 前の話を切るか } か null を返す。now は音の時計
  function brain(len) {
    const said = new Set(), hist = []; let free = 0, n = 0, lead = null, leadT = 0, told = null, part = -1, partT = 0, foe = 0, at = 0, fin = false, wind = Math.random() < 0.65, goalT = 0, last = false, near = false;
    const fresh = (k) => !said.has(k) && !prev.has(k), any = (h, m) => { const a = Array.from({ length: m }, (_, i) => h + (i + 1)), b = a.filter((k) => !prev.has(k)); return pick(b.length ? b : a); };
    const say = (k, now, cut) => { said.add(k); free = now + len(k); return { k, cut: !!cut }; };
    function step(o, course, now) {
      const T = o.t, top = o.order[0], L = course.L || 420, far = L / 420; if (T <= 0 || last) return null;
      if (o.n && !goalT) { goalT = now; return say('goal-' + top.id, now, true); }
      const us = o.A.slice(0, 4);
      if (goalT) { if (now < free + 0.7 || us.some((a) => !a.fin)) return null; last = true; prev = said; return say(any(top.team === 0 ? 'win-' : 'lose-', 2), now); }
      if (top.id !== lead) { lead = top.id; leadT = T; }
      const p = course.iOf(Math.min(top.x, L - 1)); if (p !== part) { part = p; partT = T; }
      if (!hist.length || T - hist[hist.length - 1].T > 0.5) { hist.push({ T, rk: us.map((a) => a.rk), b: us.map((a) => Object.assign({}, a.behind)) }); if (hist.length > 9) hist.shift(); }
      const left = L - top.x, eta = left / Math.max(4, top.v), fits = (k, s) => s > len(k) + 0.35;
      if (left < R.final) { // 最後の直線：4人のうち、いちばん前の子のことを1回だけ。ならんだら、もう1回だけ
        if (now < free + 0.25) return null;
        if (!fin) { fin = true; const b = us.slice().sort((a, c) => a.rk - c.rk)[0], k = (b.rk === 1 ? 'top-' : top.x - b.x < 6 ? 'chase-' : 'hold-') + b.id; return fits(k, eta) ? say(k, now) : null; }
        const q = o.order[1]; if (!near && left < 30 && top.x - q.x < 0.5 && top.team !== q.team && fits('close-1', eta)) { near = true; return say('close-1', now); }
        return null;
      }
      if (!n) { if (T < R.first) return null; n++; return say(any('start-', 3), now); }
      if (T < R.lead || n >= Math.round(R.max * far) || now < free + R.gap) return null;
      const rest = now - free, long = rest > R.long ? 1 : 0, ok = (k) => long ? !said.has(k) : fresh(k); // だまりすぎた時は、前のレースと同じ話でも言う
      const room = (left - R.final) / Math.max(4, top.v), C = [], add = (v, k) => { if (len(k) && fits(k, room) && (v > 6 || rest > R.calm)) C.push([v, k]); };
      const steady = T - leadT > 0.8, old = hist[0], span = T - old.T;
      if (steady && lead !== told) { const own = top.team === 0; if (!told) { if (own) { if (ok('lead-' + lead)) add(9, 'lead-' + lead); } else if (foe < Math.round(R.foe * far) + long && ok('front-' + lead)) add(6.5, 'front-' + lead); } else if (own ? !said.has('front-' + lead) : foe < Math.round(R.foe * far) + long && ok('front-' + lead)) add(own ? 10 : 7, 'front-' + lead); }
      if (span > 3) us.forEach((a, i) => {
        if (a.rk > 1 && a.rk <= 6 && old.rk[i] - a.rk >= 3 && !said.has('up-' + a.id)) add(8, 'up-' + a.id);
        if (wind && ![...said].some((k) => k.startsWith('wind-')) && ok('wind-' + a.id) && us.some((m, j) => j !== i && (m.behind[i] || 0) - (old.b[j][i] || 0) > span * 0.75 && m.x < a.x && a.x - m.x < 3.6)) add(5, 'wind-' + a.id);
      });
      const pk = 'at-' + course.parts[part]; if (at < Math.round(R.at * far) + long && T - partT > 0.6 && T - partT < 5 + long * 3 && ok(pk)) add(3, pk);
      if (!C.length) return null; const k = C.sort((a, b) => b[0] - a[0])[0][1]; n++;
      if (/^(lead|front)-/.test(k)) { told = lead; if (top.team) foe++; } if (k === pk) at++;
      return say(k, now);
    }
    return { step, said };
  }

  // ---- 音
  let buf = null, tab = null, wait = null;
  const HERE = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src || 'call.js').replace(/call\.js.*$/, '');
  function read(v) {
    const get = (f, how) => fetch(HERE + f).then((r) => { if (!r.ok) throw new Error('call ' + r.status); return r[how](); });
    const ctx = () => { const C = root.OfflineAudioContext || root.webkitOfflineAudioContext; try { return new C(1, 1, 24000); } catch (e) { return new C(1, 1, 44100); } };
    return Promise.all([get(`call-${v}.mp3`, 'arrayBuffer').then((a) => new Promise((ok, no) => { ctx().decodeAudioData(a, ok, no); })), get(`call-${v}.json`, 'json')]).then(([b, t]) => ({ buf: b, tab: t }));
  }
  function load() { return wait || (wait = read(VOICE).then((d) => { buf = d.buf; tab = d.tab; return d; }).catch((e) => { wait = null; throw e; })); }

  function create(ac, out, own) { // own＝read('b') などの、ほかの声（聞くページだけ）
    let dat = own || null; const D = () => dat || (buf ? (dat = { buf, tab }) : null);
    const to = out || ac.destination, master = ac.createGain(), under = ac.createGain(); master.gain.value = 1; master.connect(to); under.connect(to);
    const B = brain((k) => { const d = D(); return d && d.tab[k] ? d.tab[k][1] : 0; }); let cur = null, dead = false; if (!D()) load().catch(() => {});
    const quiet = (t, d) => { under.gain.cancelScheduledValues(t); under.gain.setTargetAtTime(0.5, t, 0.07); under.gain.setTargetAtTime(1, t + d, 0.35); };
    function hush(f) { if (!cur) return; const t = ac.currentTime; cur.g.gain.setTargetAtTime(0, t, f / 3); try { cur.s.stop(t + f * 1.5); } catch (e) {} cur = null; }
    function play(k, cut) {
      if (cut) hush(0.08); const { buf: B0, tab: T0 } = D(), [b, d] = T0[k], s = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime + (cut ? 0.06 : 0.02); s.buffer = B0; s.connect(g); g.connect(master); s.start(t, b, d); quiet(t, d);
      const v = { k, s, g }; cur = v; s.onended = () => { g.disconnect(); if (cur === v) cur = null; };
    }
    return {
      master, under, say: (k) => play(k, true), get now() { return cur && cur.k; }, get said() { return [...B.said]; },
      step(o, course) { if (dead || !D() || ac.state !== 'running') return; const q = B.step(o, course, ac.currentTime); if (q && D().tab[q.k]) play(q.k, q.cut); },
      stop(f) { if (dead) return; dead = true; if (!(f >= 1)) hush(f || 0.3); setTimeout(() => { master.disconnect(); under.disconnect(); }, 9000); }
    };
  }
  root.LightCall = { load, read, create, brain, R, OWN };
  if (typeof module !== 'undefined' && module.exports) module.exports = root.LightCall;
})(typeof window !== 'undefined' ? window : globalThis);
