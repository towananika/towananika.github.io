// 9人で1曲。song/0.mp3〜8.mp3（番号は Lamp.RING の順）を同じ拍で回しつづけ、紙がはまっている子の音だけ聞かせる。
// 音のファイルの頭には目印の「カチ」が1つあり、そこから 0.45 秒後が1拍め（mp3 は頭がずれるので、目印で合わせる）。作り方は play/tools/lamp/song.mjs
window.LampSong = (() => {
  const N = 9, LEN = 1570880 / 48000, HEAD = 0.45, STEP = Math.PI * 2 / N, URL_ = (i) => new URL('song/' + i + '.mp3?v=1', document.baseURI).href;
  const mark = (b) => { const x = b.getChannelData(0), n = Math.min(x.length, b.sampleRate * 0.2 | 0); let k = 0, m = 0; for (let i = 0; i < n; i++) { const v = Math.abs(x[i]); if (v > m) { m = v; k = i; } } return k / b.sampleRate; };
  function create(ac, out) {
    const bus = ac.createGain(); bus.gain.value = 1; bus.connect(out); const t0 = ac.currentTime + 0.1, on = new Array(N).fill(false);
    const ch = on.map((_, i) => { const g = ac.createGain(), p = ac.createStereoPanner ? ac.createStereoPanner() : null; g.gain.value = 0; if (p) { g.connect(p); p.connect(bus); } else g.connect(bus); return { g, p, src: null }; });
    const go = (g, v, s) => { const t = ac.currentTime; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(v, t, s); };
    async function load(i, again) {
      try {
        const r = await fetch(URL_(i)); if (!r.ok) throw new Error(r.status); const raw = await r.arrayBuffer(), b = await new Promise((ok, no) => { const q = ac.decodeAudioData(raw, ok, no); if (q && q.catch) q.catch(no); });
        const s = ac.createBufferSource(), a = mark(b) + HEAD, at = ac.currentTime + 0.06; s.buffer = b; s.loop = true; s.loopStart = a; s.loopEnd = a + LEN; s.connect(ch[i].g); s.start(at, a + ((((at - t0) % LEN) + LEN) % LEN)); ch[i].src = s;
      } catch (e) { if (!again) setTimeout(() => load(i, true), 1500); }
    }
    // はめる順に、2つずつ読む
    let q = 0; const more = async () => { while (q < N) await load(q++); }; more(); more();
    return {
      part(i, v) { on[i] = !!v; go(ch[i].g, v ? 1 : 0, v ? 0.35 : 0.12); },
      clear() { on.fill(false); ch.forEach((c) => go(c.g, 0, 0.3)); },
      master(v) { go(bus, v, 0.08); },
      // 音は、その子の絵がある向きから聞こえる。絵がまざって白くなる時は、音もまん中へ集まる
      turn(rot, cam, blur) { const w = 0.6 / (1 + (blur || 0) * 0.5); ch.forEach((c, i) => { if (c.p) c.p.pan.value = Math.sin(rot - (i + 0.5) * STEP - cam) * w; }); },
      get state() { return { on: on.slice(), ready: ch.map((c) => !!c.src), gain: ch.map((c) => c.g.gain.value), pan: ch.map((c) => c.p ? c.p.pan.value : 0) }; },
    };
  }
  return { create, LEN };
})();
