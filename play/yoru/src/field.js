// 録音の足音と、町の音（夜の虫・川・鳥・駅前）。光の駅伝の録音（すべて CC0。一覧は ../sound/README.md）を使う
//   const f = field(ac, out, { dir: 'sound/', far: '../light/run/sound/' });   ac・out は sound.js の物
//   f.step(v, { wet, side, gain })   足がついた時。v＝速さ（m/秒）、wet＝ぬれた所なら true、side＝左右 -1〜1。返り false＝まだ読めていない（その時は、前の作った音を鳴らす）
//   f.place('night', 秒, 大きさ)      まわりの音を入れかえる：'night' 夜の虫 / 'river' 川 / 'hill' 昼の鳥 / 'station' 駅前の人の声 / 'bridge' 橋。null で消える
//   f.duck(true)                     せりふの間、まわりの音を下げる
//   f.stop()                         ぜんぶ消す
'use strict';
const HEAD = 0.45, LOOP = { night: 16, river: 16, hill: 16, station: 16, bridge: 16 };
const STEP = {dry1: [0.0, 0.2273], dry2: [0.2873, 0.2242], dry3: [0.5715, 0.2285], dry4: [0.86, 0.26], dry5: [1.18, 0.2505], dry6: [1.4905, 0.26], wet1: [1.8105, 0.2085], wet2: [2.079, 0.2354], wet3: [2.3744, 0.2231], wet4: [2.6575, 0.2593], wet5: [2.9768, 0.2547], wet6: [3.2915, 0.2578]};
export function field(ac, out, o) {
  o = o || {}; const dir = o.dir || 'sound/', far = o.far || '../light/run/sound/', buf = {}, bed = ac.createGain(), feet = ac.createGain(); bed.gain.value = 1; feet.gain.value = 1; bed.connect(out); feet.connect(out); let now = null, last = -1, want = null;
  // 1つ読む。頭の目じるしの音（0.05秒）で、機械ごとの頭のすき間のちがいを合わせる。zero＝中身の始まり
  const load = (url) => buf[url] || (buf[url] = fetch(url).then((r) => { if (!r.ok) throw new Error(url + ' ' + r.status); return r.arrayBuffer(); }).then((a) => ac.decodeAudioData(a)).then((b) => { const d = b.getChannelData(0), n = b.sampleRate * 0.25; let p = 0, m = 0; for (let i = 0; i < n; i++) { const v = Math.abs(d[i]); if (v > m) { m = v; p = i; } } return { b, zero: p / b.sampleRate + HEAD }; }).catch((e) => { buf[url] = null; throw e; }));
  let S = null; load(dir + 'steps.mp3').then((x) => { S = x; }, () => { /* 読めない時は、作った音のまま */ });
  const fade = (g, v, s) => { const t = ac.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(v, t, s / 3); };
  return {
    get ready() { return !!S; }, get now() { return want; },
    step(v, q) { if (!S) return false; q = q || {}; let i = Math.random() * 5 | 0; if (i >= last) i++; last = i; const c = STEP[(q.wet ? 'wet' : 'dry') + (i + 1)], s = ac.createBufferSource(), g = ac.createGain(); s.buffer = S.b; s.playbackRate.value = 0.93 + Math.random() * 0.14; g.gain.value = (q.gain == null ? 1 : q.gain) * Math.min(1, 0.32 + Math.max(0, v || 0) * 0.1); s.connect(g);
      if (q.side && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = Math.max(-0.7, Math.min(0.7, q.side)); g.connect(p); p.connect(feet); } else g.connect(feet); s.start(ac.currentTime, S.zero + c[0], c[1]); s.onended = () => g.disconnect(); return true; },
    place(k, sec, vol) { k = LOOP[k] ? k : null; sec = sec || 2; if (k === want) { if (now && vol != null) fade(now.g, vol, sec); return; } want = k; if (now) { const a = now; now = null; fade(a.g, 0, sec); try { a.s.stop(ac.currentTime + sec * 2); } catch (e) { /* もう止まっている */ } } if (!k) return;
      load(far + 'amb-' + k + '.mp3').then((x) => { if (want !== k || now) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = x.b; s.loop = true; s.loopStart = x.zero + 0.1; s.loopEnd = x.zero + 0.1 + LOOP[k]; g.gain.value = 0; s.connect(g); g.connect(bed); s.start(ac.currentTime, x.zero + 0.1 + Math.random() * LOOP[k]); now = { s, g }; fade(g, vol == null ? 0.5 : vol, sec); }, () => { if (want === k) want = null; }); },
    duck(v) { fade(bed, v ? 0.45 : 1, v ? 0.4 : 1.5); }, stop() { this.place(null, 0.8); },
  };
}
