/* 光の駅伝の、レースの曲のほかの音：場面の曲・効果音・町の音（2026-12-24 本人「音楽、BGMなどサウンドもいろいろ作ってね」）。レースの曲は bgm.js、声は call.js。
     LightSound.load(['se', 'amb-river', 'song-win'])   先に読んでおく。書かなければ効果音だけ。Promise
     const s = LightSound.create(ac, out, under)   under＝声が話す間だけ小さくなる線（LightCall の c.under）。曲と町の音はここを通す。なければ out
     s.song(k, 秒)    場面の曲を入れかえる。'title-morning' 'title-night' 'prep' 'rest' 'walk'（町を歩く）'wear'（着がえ）（くり返す）、'win' 'home' 'wish'（願いが叶う。18.5秒めに全員の音へひらく）（1回で終わる）。null で消える
     s.amb(k, 秒)     町の音を入れかえる。'station' 'river' 'bridge' 'hill'（坂の昼）'night'（坂の夜）'tunnel'。null で消える
     s.crowd(v, 秒)   沿道の応援の大きさ 0〜1（町の音に重ねる）
     s.se(k, {gain, pan, rate, at})   効果音。at は ac の時刻
     s.step(wet, gain, pan)   足音。6通りから、同じものが続かないようにえらぶ
     s.stop(秒)       ぜんぶ消して終わる
   効果音：tap ok back choose map（画面）/ ready1 ready2 set go（合図）/ pass1〜3（追いぬき）spurt heart（最後の直線）slow（ゆっくりになる時）goal cheer cheer_far（ゴール）/ first placed home best（結果）/ lamp1〜6（灯がつく。順に高くなる）/ br_in1〜3 br_out1〜3（息）
   大きさの目安：song 0.5・amb 0.5・crowd 0.35。声と重なる時に聞きとれるかを計算で確かめた値。作り方と録音の一覧：sound/README.md、聞くページ：sound.html */
(function (root) {
  'use strict';
  const HEAD = 0.45, DIR = (document.currentScript && document.currentScript.src || 'sound.js').replace(/sound\.js.*$/, 'sound/');   // HEAD＝目じるしの音から中身まで
  const F = {}; let table = null;
  const get = (f, as) => fetch(DIR + f).then((r) => { if (!r.ok) throw new Error(f + ' ' + r.status); return r[as](); });
  const tab = () => table || (table = get('table.json', 'json').catch((e) => { table = null; throw e; }));
  // 1つのファイルを読む。頭の目じるしの音をさがして、中身の始まり（zero）を決める
  function one(f) {
    const x = F[f] || (F[f] = {});
    return x.wait || (x.wait = Promise.all([tab(), get(f + '.mp3', 'arrayBuffer').then((a) => new Promise((ok, no) => { const C = root.OfflineAudioContext || root.webkitOfflineAudioContext; new C(2, 1, 44100).decodeAudioData(a, ok, no); }))])
      .then(([t, b]) => { const d = b.getChannelData(0); let p = 0, m = 0; for (let i = 0; i < b.sampleRate * 0.25; i++) { const v = Math.abs(d[i]); if (v > m) { m = v; p = i; } } x.zero = p / b.sampleRate + HEAD - 0.0005; x.t = t; x.buf = b; return x; })
      .catch((e) => { x.wait = null; throw e; }));
  }
  const load = (L) => Promise.all((L || ['se']).map(one));

  function create(ac, out, under) {
    const to = out || ac.destination, vol = (v, d) => { const g = ac.createGain(); g.gain.value = v; g.connect(d); return g; };
    const bus = { song: vol(0.5, under || to), amb: vol(0.5, under || to), crowd: vol(0, under || to), se: vol(0.8, to) };
    const on = { song: null, amb: null, crowd: null }; let dead = false, last = -1;
    const off = (v, f) => { const t = ac.currentTime; v.g.gain.cancelScheduledValues(t); v.g.gain.setTargetAtTime(0, t, f / 3); try { v.s.stop(t + f * 2); } catch (e) {} };
    // 長い音（曲・町の音）。読みこみ中に次へ変わったら、前のは鳴らさない
    function long(line, kind, k, f) {
      const was = on[line]; if (dead || (was && was.k === k)) return; f = f || 1;
      if (was && was.s) off(was, f);
      if (!k) { on[line] = null; return; }
      const v = on[line] = { k, s: null, g: null };
      one(kind + '-' + k).then((x) => {
        if (dead || on[line] !== v) return;
        const [len, loop] = [].concat(x.t[kind][k], 1), t = ac.currentTime + 0.02; v.s = ac.createBufferSource(); v.g = vol(0, bus[line]); v.s.buffer = x.buf; v.s.connect(v.g);
        if (loop) { v.s.loop = true; v.s.loopStart = x.zero + 0.1; v.s.loopEnd = x.zero + 0.1 + len; } else v.s.onended = () => { if (on[line] === v) on[line] = null; };
        const a = kind === 'amb' || was ? f : 0.03; v.g.gain.setValueAtTime(0, t); v.g.gain.linearRampToValueAtTime(1, t + a); v.s.start(t, x.zero + (kind === 'amb' ? Math.random() * len : 0)); if (!loop) v.s.stop(t + len + 0.2);
      }, () => { if (on[line] === v) on[line] = null; });
    }
    const M = {
      bus, get now() { return { song: on.song && on.song.k, amb: on.amb && on.amb.k }; },
      song(k, f) { long('song', 'song', k, f); }, amb(k, f) { long('amb', 'amb', k, f || 1.5); },
      crowd(v, f) { if (dead) return; if (v > 0) long('crowd', 'amb', 'cheer', 0.3); bus.crowd.gain.setTargetAtTime(v, ac.currentTime, (f || 1) / 3); },
      se(k, o) {
        const x = F.se; if (dead) return false; if (!x || !x.buf) { load(); return false; }
        const c = x.t.se[k]; if (!c) return false; o = o || {};
        const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = x.buf; g.gain.value = o.gain === undefined ? 1 : o.gain; if (o.rate) s.playbackRate.value = o.rate; s.connect(g);
        if (o.pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, o.pan)); g.connect(p); p.connect(bus.se); } else g.connect(bus.se);
        s.start(Math.max(o.at || 0, ac.currentTime), x.zero + c[0], c[1]); s.onended = () => g.disconnect(); return true;
      },
      step(wet, gain, pan) { let i = Math.random() * 5 | 0; if (i >= last) i++; last = i; return M.se((wet ? 'wet' : 'dry') + (i + 1), { gain, pan, rate: 0.95 + Math.random() * 0.1 }); },
      stop(f) { if (dead) return; f = f || 0.8; ['song', 'amb', 'crowd'].forEach((l) => { if (on[l] && on[l].s) off(on[l], f); on[l] = null; }); dead = true; setTimeout(() => Object.values(bus).forEach((b) => b.disconnect()), f * 2000 + 4000); },
    };
    return M;
  }
  root.LightSound = { load, create };
})(typeof window !== 'undefined' ? window : globalThis);
