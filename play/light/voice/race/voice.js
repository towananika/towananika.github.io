/* 光の駅伝：走る子の声と息（リナ・ユナ・ココ・ソラ、2026-12-24 本人「声開発も」）。声は仮の案（A/B の返事待ち）。
   音は 1人1本の mp3（rina.mp3 …）と lines.json { 子: { 鍵: [始まり, 長さ, せりふ] } }。聞くページ：index.html、作り方と決まり：play/CLAUDE.md
     LightVoice.load('rina')              先に読む。Promise。声のない子（ほかの4人）は null が返る
     const c = LightVoice.create(ac, out, 'rina', { busy: () => call.busy })   1回のレースに1つ。busy が true の間（実況が話す間）は、せりふを言わない
     c.breath(inn, hard, at)   息を1つ。inn＝吸う、hard 0〜1、at＝時刻（なければ今）。view.js の onBreath からそのまま呼べる。せりふの間は、だまる
     c.say('go')               go 抜いた・back 抜かれた・last 最後の直線・pre レース前。言えば長さ（秒）、言わなければ 0
     c.goal(won, wait)         ゴールのあと：荒い息がだんだん静かになり、wait 秒（なければ 6.5）で勝ち／負けのせりふ。{ at, dur, key, text } を返す
     c.rest(at)                ゴールのあとの息だけ。実況と合わせる時は、これを呼び、call.turn が true になったら c.say('win' か 'lose') を1回（息は、せりふの間だけ引っこむ）
     c.talking                 せりふを言っている間だけ true（息の間は false）。LightCall.create の hold に渡す
     c.stop(秒)                消す
   走る間のせりふは、画面に文字を出さない（本人「走るときチャットのようなことは不要」）。 */
(function (root) {
  'use strict';
  const VER = 1, GAP = 7, HERE = (typeof document !== 'undefined' && document.currentScript && document.currentScript.src || 'voice.js').replace(/voice\.js.*$/, ''); // GAP＝走る間のせりふどうしの休み（秒）
  const tab = {}, wait = {}; let list = null;
  const get = (f, how) => fetch(HERE + f + '?v=' + VER).then((r) => { if (!r.ok) throw new Error('voice ' + r.status); return r[how](); });
  const ctx = () => { const C = root.OfflineAudioContext || root.webkitOfflineAudioContext; try { return new C(1, 1, 24000); } catch (e) { return new C(1, 1, 44100); } };
  const lines = () => list || (list = get('lines.json', 'json').catch((e) => { list = null; throw e; }));
  function load(who) {
    return wait[who] || (wait[who] = lines().then((L) => L[who] ? get(who + '.mp3', 'arrayBuffer').then((a) => new Promise((ok, no) => { ctx().decodeAudioData(a, ok, no); })).then((buf) => (tab[who] = { buf, L: L[who] })) : null).catch((e) => { delete wait[who]; throw e; }));
  }
  const last = {}; // 前に言った番号。つづけて同じことを言わない
  function create(ac, out, who, opt) {
    const o = opt || {}, master = ac.createGain(), air = ac.createGain(); master.connect(out || ac.destination); air.connect(master);
    let cur = [], talk = [-1, -1], calm = null, prev = -99, dead = false, n = 0; if (!tab[who]) load(who).catch(() => {});
    function put(k, at, vol, rate, to) {
      const T = tab[who], [b, d] = T.L[k], s = ac.createBufferSource(), g = ac.createGain(), v = { s, g }; s.buffer = T.buf; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g); g.connect(to); s.start(at, b, d);
      cur.push(v); s.onended = () => { g.disconnect(); cur = cur.filter((x) => x !== v); }; return { d: d / rate, g };
    }
    const pick = (sc) => { const K = Object.keys(tab[who].L).filter((k) => k.replace(/\d+$/, '') === sc); if (!K.length) return null; const id = who + sc, i = last[id] == null ? Math.floor(Math.random() * K.length) : (last[id] + 1) % K.length; last[id] = i; return K[i]; };
    const relax = (t) => { const v = put('rec', t, 1, 1, air); calm = { g: v.g.gain, end: t + v.d }; return calm.end; }; // ゴールのあとの息。この間は breath() はだまる
    const duck = (a, d) => { if (!calm || a >= calm.end) return; const g = calm.g; g.setTargetAtTime(0, Math.max(0, a - 0.25), 0.07); g.setTargetAtTime(0.8, a + d - 0.05, 0.18); }; // せりふの間は、息を引っこめる
    const free = (t) => t >= talk[1] || t < talk[0] - 0.15;
    return {
      master, get ready() { return !!tab[who]; }, get talking() { const t = ac.currentTime; return t >= talk[0] && t < talk[1]; },
      breath(inn, hard, at) {
        const t = Math.max(ac.currentTime, at || 0); if (dead || !tab[who] || !free(t) || (calm && t < calm.end)) return 0; const h = Math.max(0, Math.min(1, hard == null ? 0.6 : hard)); if (h < 0.1) return 0;
        n++; return put((inn ? 'in' : 'ex') + (1 + (n * 5 + (Math.random() < 0.5 ? 1 : 0)) % 4), t, 0.25 + 1.05 * h, 0.94 + 0.14 * h + Math.random() * 0.05, air).d;
      },
      say(sc, at, key) {
        const t = Math.max(ac.currentTime + 0.01, at || 0), run = sc === 'go' || sc === 'back' || sc === 'last'; if (dead || !tab[who]) return 0; if (!key && ((run && t - prev < GAP) || (sc !== 'pre' && o.busy && o.busy()))) return 0;
        const k = key || pick(sc); if (!k) return 0; const { d } = put(k, t, 1, 1, master); talk = [t, t + d]; duck(t, d); if (run) prev = t; return d;
      },
      goal(won, w, at, key) {
        if (dead || !tab[who]) return null; const t = Math.max(ac.currentTime + 0.01, at || 0), k = key || pick(won ? 'win' : 'lose'), e = relax(t), a = t + (w == null ? 6.5 : w), d = put(k, a, 1, 1, master).d;
        talk = [a, a + d]; duck(a, d); return { at: a, dur: d, key: k, text: tab[who].L[k][2], end: Math.max(a + d, e) };
      },
      rest(at) { if (dead || !tab[who]) return 0; const t = Math.max(ac.currentTime + 0.01, at || 0); return relax(t); },
      stop(f) { if (dead) return; dead = true; const t = ac.currentTime, e = f || 0.2; master.gain.setTargetAtTime(0, t, e / 3); cur.forEach((v) => { try { v.s.stop(t + e * 1.5); } catch (x) {} }); setTimeout(() => master.disconnect(), e * 1500 + 200); }
    };
  }
  root.LightVoice = { load, lines, create, WHO: ['rina', 'yuna', 'koko', 'sora'] };
})(window);
