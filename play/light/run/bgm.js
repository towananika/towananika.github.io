/* 光の駅伝のレースの曲「ショパン×電子音」（♩=92、ドラムは184。2026-12-24 本人「クラシックを現代で昔の天才たちが作ったらって感じで」→4曲からえらんだ。旋律は新しく書いたもの）。
   場所ごとの部品が bgm-chopin.mp3 に1本でならんでいて、次の半小節の頭で部品を切りかえる。コースの順番が毎回ちがっても曲がつながる。
     LightBgm.load()                 先に読んでおく（指でさわる前でもよい）。Promise
     const m = LightBgm.create(ac, out)   読みこみ中（m.ready が false）に start・go・place しても、読めた時にその場面から鳴りだす
     LightBgm.load('power')・LightBgm.create(ac, out, 'power')   迫力の版（2026-12-24 本人「もっと迫力あり、スピード感がほしいかも」。♩=100、大太鼓・低い金管・低い電子音を足した。部品の並びは同じ）。書かなければ、もとの版
     m.start(t)    構え（位置について）。長引いたら、静かにくり返す
     m.go(t)       合図。t ちょうどに走り出しの一打が鳴る
     m.place(k)    'town' 'river' 'bridge' 'curve' 'hill' 'final'。次の半小節の頭（最大1.4秒後）で変わる。go のすぐあとは走り出しの2小節（5.2秒）が終わってから
     m.goal()      1着。次の半拍（最大0.4秒後）でゴールの曲へ。鳴り終わったら止まる
     m.stop(秒)    だんだん消して終わる
     m.master.gain で大きさを変える。作り方と試し：play/CLAUDE.md、聞くページ：bgm.html */
(function (root) {
  'use strict';
  const HEAD = 0.45, LEAD = 0.05, TAIL = 2.5;   // HEAD＝目じるしの音から曲の頭まで
  const SEC = { intro: [0, 2], town: [3, 6], river: [10, 6], bridge: [17, 6], curve: [24, 6], hill: [31, 6], final: [38, 9], goal: [48, 3] };
  const LOOP = { final: 1 };   // くり返すときに戻る小節（直線は頭の盛り上げをとばす）
  const DIR = (document.currentScript && document.currentScript.src || 'bgm.js').replace(/bgm\.js.*$/, '');
  const SONG = { chopin: { file: 'bgm-chopin.mp3', bar: 240 / 92 }, power: { file: 'bgm-power.mp3', bar: 240 / 100 } };   // それぞれに buf（音）・zero（曲の頭の秒）・wait（読みこみ）が入る

  function load(name) {
    const S = SONG[name] || SONG.chopin;
    return S.wait || (S.wait = fetch(DIR + S.file).then((r) => { if (!r.ok) throw new Error('bgm ' + r.status); return r.arrayBuffer(); })
      .then((a) => new Promise((ok, no) => { const C = root.OfflineAudioContext || root.webkitOfflineAudioContext; new C(2, 1, 44100).decodeAudioData(a, ok, no); }))
      .then((b) => { const d = b.getChannelData(0); let p = 0, m = 0; for (let i = 0; i < b.sampleRate * 0.25; i++) { const v = Math.abs(d[i]); if (v > m) { m = v; p = i; } } S.zero = p / b.sampleRate + HEAD - 0.0005; S.buf = b; return b; })
      .catch((e) => { S.wait = null; throw e; }));
  }

  function create(ac, out, name) {
    const S = SONG[name] || SONG.chopin, BAR = S.bar, BEAT = BAR / 4;
    const master = ac.createGain(); master.gain.value = 0.5; master.connect(out || ac.destination);
    let on = [], cur = null, base = 0, hold = 0, timer = 0, dead = false, late = null;   // base＝小節をかぞえる始まり、hold＝これより前には場所を変えない
    // 部品 k の from 小節目から、時刻 t に小節の頭が来るように鳴らす
    function play(k, t, from) {
      const [b, n] = SEC[k], s = ac.createBufferSource(), g = ac.createGain(), at = Math.max(t - LEAD, ac.currentTime), late = at - (t - LEAD);
      s.buffer = S.buf; s.connect(g); g.connect(master); g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(1, at + (from ? LEAD : 0.004));
      const end = t + (n - from) * BAR; s.start(at, S.zero + (b + from) * BAR - LEAD + late); g.gain.setValueAtTime(1, end + TAIL - 0.6); g.gain.linearRampToValueAtTime(0, end + TAIL); s.stop(end + TAIL);
      const v = { k, t, end, s, g }; on.push(v); s.onended = () => { on = on.filter((x) => x !== v); g.disconnect(); }; return v;
    }
    // 時刻 t で前の部品を消す（まだ鳴っていないものは取り消す）
    function cut(t, f) {
      on.forEach((v) => {
        if (v.t >= t - 0.001) { v.s.stop(); v.g.gain.cancelScheduledValues(0); v.g.gain.value = 0; return; }
        if (v.end <= t + 0.01) return;   // 自分の終わりなら、余韻はそのまま
        v.g.gain.cancelScheduledValues(t); v.g.gain.setValueAtTime(1, t); v.g.gain.setTargetAtTime(0, t, f / 3); v.s.stop(t + f * 2);
      });
    }
    function to(k, t, f, from) { cut(t, f); cur = play(k, t, from || 0); }
    function tick() { if (cur && cur.k !== 'goal' && ac.currentTime > cur.end - 1.2) cur = play(cur.k, cur.end, LOOP[cur.k] || 0); }
    const next = (u) => { const t = ac.currentTime + 0.08, n = Math.ceil((t - base) / u - 1e-6); return base + n * u; };
    // 読みこみが間に合わなかった時：いまの場面を覚えておき、読めたらそこから鳴らす
    function wish(k) { if (dead) return; if (!late) { late = {}; load(name).then(() => { const w = late.k; late = null; if (dead || w === 'goal') return; if (w === 'intro') return M.start(); base = ac.currentTime + 0.1; hold = 0; to(w, base, 0.2); timer = setInterval(tick, 200); }, () => {}); } if (late.k !== 'goal') late.k = k; }
    const M = {
      master, get ready() { return !!S.buf; }, get now() { return cur && cur.k; },
      start(t) { if (!S.buf) wish('intro'); if (!S.buf || dead) return false; base = t || ac.currentTime + 0.1; hold = 0; to('intro', base, 0.2); clearInterval(timer); timer = setInterval(tick, 200); return true; },
      go(t) { if (!S.buf) wish('town'); if (!S.buf || dead) return false; base = Math.max(t || 0, ac.currentTime + 0.02); hold = base + 2 * BAR; to('town', base, 0.25); if (!timer) timer = setInterval(tick, 200); return true; },
      place(k) { if (!S.buf && SEC[k]) wish(k); if (!cur || dead || !SEC[k] || cur.k === 'goal') return 0; if (cur.k === k) return cur.t; const t = Math.max(next(BAR / 2), hold); to(k, t, 0.5); return t; },
      goal() { if (!S.buf) wish('goal'); if (!cur || dead || cur.k === 'goal') return 0; const t = next(BEAT / 2); to('goal', t, 0.3); return t; },
      stop(f) { if (dead) return; dead = true; clearInterval(timer); f = f || 1.2; const t = ac.currentTime; master.gain.setTargetAtTime(0, t, f / 4); on.forEach((v) => { try { v.s.stop(t + f * 1.3); } catch (e) {} }); setTimeout(() => master.disconnect(), f * 1300 + 300); },
    };
    if (!S.buf) load(name).catch(() => {});
    return M;
  }
  root.LightBgm = { load, create, BAR: SONG.chopin.bar, BEAT: SONG.chopin.bar / 4, PLACES: ['town', 'river', 'bridge', 'curve', 'hill', 'final'] };
})(typeof window !== 'undefined' ? window : globalThis);
