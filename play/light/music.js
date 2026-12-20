// 光の歌（試作）2026-12-20 ひびき「クラシックと現代をあわせることはできるか」。
// 旋律はベートーヴェン「歓喜の歌」（交響曲第9番、1824年、パブリックドメイン）。和音・リズム・音色はこのページで作った。
// 3つの国の音が重なると「白」：光の子（やわらかい和音）＋赤の国（いまのビートと低音）＋緑の国（弦の分散和音）＋青の国（旋律）。
// 3つそろうと 白（合唱・鐘・シンバル）が足される。音はすべて Web Audio でその場で作る（音のファイルなし）。
// どの AudioContext でも動く（OfflineAudioContext で書き出して試せる）。画面は music.html。
(function (root) {
  'use strict';
  const BPM = 100, SPB = 60 / BPM, STEP = SPB / 4, BARS = 16, STEPS = BARS * 16;
  const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

  // 和音の形（低音・和音）。Gmaj7 や Em7 で少しいまの響きにする。
  const CH = {
    D: { bass: 38, v: [54, 57, 62, 64] }, A: { bass: 33, v: [52, 57, 61, 64] }, Bm: { bass: 35, v: [54, 59, 62, 66] },
    G: { bass: 31, v: [55, 59, 62, 66] }, Em7: { bass: 28, v: [55, 59, 62, 64] }
  };
  // 1小節＝4拍。[拍, 和音]
  const CHORDS = [
    [[0, 'D']], [[0, 'A']], [[0, 'Bm']], [[0, 'G']],
    [[0, 'D']], [[0, 'A']], [[0, 'Bm']], [[0, 'A'], [2, 'D']],
    [[0, 'Em7']], [[0, 'A']], [[0, 'Em7']], [[0, 'A']],
    [[0, 'D']], [[0, 'A']], [[0, 'Bm']], [[0, 'A'], [2, 'D']]
  ];
  // 歓喜の歌（ニ長調）[拍, 長さ, 音]
  const A1 = [[0, 1, 66], [1, 1, 66], [2, 1, 67], [3, 1, 69]], A2 = [[0, 1, 69], [1, 1, 67], [2, 1, 66], [3, 1, 64]], A3 = [[0, 1, 62], [1, 1, 62], [2, 1, 64], [3, 1, 66]];
  const END1 = [[0, 1.5, 66], [1.5, 0.5, 64], [2, 2, 64]], END2 = [[0, 1.5, 64], [1.5, 0.5, 62], [2, 2, 62]];
  const MEL = [A1, A2, A3, END1, A1, A2, A3, END2,
    [[0, 1, 64], [1, 1, 64], [2, 1, 66], [3, 1, 62]],
    [[0, 1, 64], [1, 0.5, 66], [1.5, 0.5, 67], [2, 1, 66], [3, 1, 62]],
    [[0, 1, 64], [1, 0.5, 66], [1.5, 0.5, 67], [2, 1, 66], [3, 1, 64]],
    [[0, 1, 62], [1, 1, 64], [2, 2, 57]],
    A1, A2, A3, END2];
  const LAYERS = ['base', 'red', 'green', 'blue', 'white'];
  // 物語：ひとり → 赤が来る → 緑 → 青 → 2周目で白
  const STORY = [[0, ['base']], [4, ['base', 'red']], [8, ['base', 'red', 'green']], [12, ['base', 'red', 'green', 'blue']], [16, ['base', 'red', 'green', 'blue', 'white']]];

  const chordAt = (bar, beat) => { let c = CHORDS[bar][0][1]; for (const [b, n] of CHORDS[bar]) if (beat >= b) c = n; return CH[c]; };

  function create(ctx, out) {
    const master = ctx.createGain(); master.gain.value = 0.42;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 4; comp.attack.value = 0.005; comp.release.value = 0.2;
    const lim = ctx.createDynamicsCompressor(); lim.threshold.value = -3; lim.knee.value = 0; lim.ratio.value = 20; lim.attack.value = 0.001; lim.release.value = 0.1;
    master.connect(comp); comp.connect(lim); lim.connect(out || ctx.destination);
    // 残響（その場で作るインパルス）
    const rev = ctx.createConvolver(), len = Math.floor(ctx.sampleRate * 2.8), ir = ctx.createBuffer(2, len, ctx.sampleRate);
    let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = rnd() * Math.pow(1 - i / len, 3); }
    rev.buffer = ir; const revOut = ctx.createGain(); revOut.gain.value = 0.35; rev.connect(revOut); revOut.connect(master);
    // 青の旋律のディレイ（付点8分）
    const dly = ctx.createDelay(1), fb = ctx.createGain(), dlyOut = ctx.createGain();
    dly.delayTime.value = STEP * 3; fb.gain.value = 0.32; dlyOut.gain.value = 0.28;
    dly.connect(fb); fb.connect(dly); dly.connect(dlyOut); dlyOut.connect(master);
    const noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); { const d = noise.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = rnd(); }
    const bus = {}, LV = { base: 1, red: 0.55, green: 0.55, blue: 0.7, white: 0.55 };
    for (const k of LAYERS) { const g = ctx.createGain(); g.gain.value = 0; g.connect(master); const s = ctx.createGain(); s.gain.value = k === 'white' ? 0.7 : k === 'red' ? 0.05 : 0.3; g.connect(s); s.connect(rev); bus[k] = g; }
    const on = {}; for (const k of LAYERS) on[k] = false;
    const events = []; // 画面の光るタイミング
    const ev = (layer, t, power) => { if (on[layer]) events.push({ layer, t, power }); if (events.length > 400) events.splice(0, 200); };

    function setLayers(list, t, fade) {
      t = t == null ? ctx.currentTime : t; fade = fade == null ? 0.6 : fade;
      for (const k of LAYERS) {
        const want = list.includes(k); on[k] = want; const p = bus[k].gain;
        p.cancelScheduledValues(t); p.setValueAtTime(p.value, t); p.linearRampToValueAtTime(want ? LV[k] : 0, t + fade);
      }
    }
    // 音色
    function env(g, t, a, peak, d, sus, rel, end) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.setTargetAtTime(sus, t + a, d); g.gain.setTargetAtTime(0.0001, end, rel); }
    function osc(type, f, t, end, dest, detune) { const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); if (detune) o.detune.value = detune; o.connect(dest); o.start(t); o.stop(end); return o; }
    function pad(m, t, dur, vol) { // 光の子：やわらかい和音
      const g = ctx.createGain(), f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 900; f.Q.value = 0.3;
      g.connect(f); f.connect(bus.base); env(g, t, 0.5, vol, 0.6, vol * 0.8, 0.5, t + dur);
      osc('sawtooth', mtof(m), t, t + dur + 2.5, g, -6); osc('triangle', mtof(m), t, t + dur + 2.5, g, 5);
    }
    function kick(t) { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.setValueAtTime(150, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.12); g.gain.setValueAtTime(1, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.45); o.connect(g); g.connect(bus.red); o.start(t); o.stop(t + 0.5); ev('red', t, 1); }
    function hit(t, type, vol, dur, freq, layer) {
      const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(); s.buffer = noise;
      f.type = type; f.frequency.value = freq; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
      s.connect(f); f.connect(g); g.connect(bus[layer || 'red']); s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
    }
    function snare(t) { hit(t, 'bandpass', 0.9, 0.22, 1700); const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 190; g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.1); o.connect(g); g.connect(bus.red); o.start(t); o.stop(t + 0.12); ev('red', t, 0.6); }
    function sub(m, t, dur) { // 808 の低音
      const o = ctx.createOscillator(), g = ctx.createGain(), sh = ctx.createWaveShaper(), c = new Float32Array(256);
      for (let i = 0; i < 256; i++) { const x = i / 128 - 1; c[i] = Math.tanh(2.2 * x); } sh.curve = c;
      o.frequency.setValueAtTime(mtof(m), t); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.4, t + 0.01); g.gain.setTargetAtTime(0.0001, t + dur, 0.08);
      o.connect(sh); sh.connect(g); g.connect(bus.red); o.start(t); o.stop(t + dur + 0.5);
    }
    function pluck(m, t, vol) { // 緑：弦のピチカート風
      const g = ctx.createGain(), f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 2;
      f.frequency.setValueAtTime(3200, t); f.frequency.exponentialRampToValueAtTime(500, t + 0.3);
      g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(vol, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
      g.connect(f); f.connect(bus.green); osc('sawtooth', mtof(m), t, t + 0.55, g); osc('sawtooth', mtof(m), t, t + 0.55, g, 9); ev('green', t, 0.7);
    }
    function lead(m, t, dur) { // 青：旋律（いまのシンセ）
      const g = ctx.createGain(), f = ctx.createBiquadFilter(), lfo = ctx.createOscillator(), lg = ctx.createGain(); f.type = 'lowpass'; f.frequency.value = 2600; f.Q.value = 1;
      g.connect(f); f.connect(bus.blue); f.connect(dly); env(g, t, 0.02, 0.32, 0.2, 0.22, 0.12, t + dur * 0.92);
      lfo.frequency.value = 5.5; lg.gain.value = 6; lfo.connect(lg);
      for (const [ty, dt] of [['sawtooth', -8], ['sawtooth', 8], ['square', 0]]) { const o = osc(ty, mtof(m), t, t + dur + 0.8, g, dt); lg.connect(o.detune); }
      lfo.start(t + 0.15); lfo.stop(t + dur + 0.8); ev('blue', t, 1);
    }
    function bell(m, t) { // 白：鐘
      const c = ctx.createOscillator(), mo = ctx.createOscillator(), mg = ctx.createGain(), g = ctx.createGain();
      c.frequency.value = mtof(m); mo.frequency.value = mtof(m) * 3.5; mg.gain.setValueAtTime(mtof(m) * 2, t); mg.gain.exponentialRampToValueAtTime(1, t + 1.2);
      mo.connect(mg); mg.connect(c.frequency); g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.16, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 1.8);
      c.connect(g); g.connect(bus.white); c.start(t); mo.start(t); c.stop(t + 1.9); mo.stop(t + 1.9); ev('white', t, 0.8);
    }
    function choir(m, t, dur) { // 白：合唱の「アー」
      const g = ctx.createGain(); env(g, t, 0.35, 0.1, 0.5, 0.09, 0.4, t + dur);
      for (const [fq, q, a] of [[800, 8, 1], [1150, 10, 0.6], [2900, 12, 0.25]]) { const f = ctx.createBiquadFilter(), fa = ctx.createGain(); f.type = 'bandpass'; f.frequency.value = fq; f.Q.value = q; fa.gain.value = a * 3; g.connect(f); f.connect(fa); fa.connect(bus.white); }
      osc('sawtooth', mtof(m), t, t + dur + 1.5, g, -10); osc('sawtooth', mtof(m), t, t + dur + 1.5, g, 10);
    }

    // 16分音符ひとつぶんを予約する。step は 0 から数える（何周でも）。
    function scheduleStep(step, t) {
      const s = step % 16, bar = Math.floor(step / 16) % BARS, beat = s / 4;
      // 和音が変わる所
      for (const [b, name] of CHORDS[bar]) if (b * 4 === s) {
        const c = CH[name], next = CHORDS[bar].find(([b2]) => b2 > b), dur = ((next ? next[0] : 4) - b) * SPB;
        for (const m of c.v) pad(m, t, dur, 0.085);
        if (s === 0 && bar % 4 === 0) ev('base', t, 1);
        for (const m of c.v.slice(1)) choir(m, t, dur);
      }
      const c = chordAt(bar, beat);
      // 赤：キック・スネア・ハイハット・808
      if ([0, 7, 10].includes(s)) kick(t);
      if (s === 4 || s === 12) snare(t);
      const roll = bar % 4 === 3 && s >= 12;
      if (s % 2 === 0 || roll) hit(t, 'highpass', s % 4 === 2 ? 0.28 : 0.16, roll ? 0.04 : 0.06, 7500);
      if (s === 14 && bar % 2 === 1) hit(t, 'highpass', 0.18, 0.3, 6000);
      if (s === 0 || s === 10 || (s === 8 && CHORDS[bar].length > 1)) sub(c.bass, t, (s === 0 && CHORDS[bar].length === 1 ? 10 : 6) * STEP * 0.95);
      // 緑：8分の分散和音（上の音域）
      if (s % 2 === 0) { const order = [0, 2, 1, 3, 0, 2, 1, 3]; pluck(c.v[order[s / 2]] + 12, t, s % 8 === 0 ? 0.2 : 0.13); }
      // 青：旋律
      if (api.autoMelody) for (const [b, d, m] of MEL[bar]) if (Math.round(b * 4) === s) playNote(m, t, d * SPB);
      // 白：4小節ごとにシンバル
      if (s === 0 && bar % 4 === 0) hit(t, 'highpass', 0.22, 2.2, 4500, 'white');
    }
    // 旋律の1音（自動でも、弾くモードで押したときも）
    function playNote(m, t, dur) { lead(m, t, dur); if (on.white) bell(m + 12, t); }
    const api = { scheduleStep, setLayers, playNote, autoMelody: true, on, bus, events, master };
    return api;
  }

  // 物語どおりの層（小節 → 層の一覧）
  function storyAt(bar) { let l = STORY[0][1]; for (const [b, x] of STORY) if (bar >= b) l = x; return l; }

  // 書き出し（OfflineAudioContext）。bars 小節ぶん、物語どおりに重ねる。
  async function render(bars, sampleRate) {
    bars = bars || 32; sampleRate = sampleRate || 44100;
    const OAC = root.OfflineAudioContext || root.webkitOfflineAudioContext;
    const ctx = new OAC(2, Math.ceil((bars * 16 * STEP + 3) * sampleRate), sampleRate), e = create(ctx);
    let last = '';
    for (let st = 0; st < bars * 16; st++) {
      const t = st * STEP + 0.05, bar = Math.floor(st / 16);
      if (st % 16 === 0) { const l = storyAt(bar); if (l.join() !== last) { e.setLayers(l, Math.max(0, t - 0.3), 0.3); last = l.join(); } }
      e.scheduleStep(st, t);
    }
    return ctx.startRendering();
  }

  // 弾くモードの的：ループの何ステップ目に何の音か（[step, 音, 長さ(秒)]）
  function notes() { const out = []; MEL.forEach((bar, i) => { for (const [b, d, m] of bar) out.push([i * 16 + Math.round(b * 4), m, d * SPB]); }); return out; }

  root.LightMusic = { notes, create, render, storyAt, BPM, STEP, BARS, STEPS, LAYERS, STORY, MEL, CHORDS };
})(typeof window !== 'undefined' ? window : globalThis);
