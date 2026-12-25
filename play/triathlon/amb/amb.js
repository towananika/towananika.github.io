/* 環境の音の部品（2026-12-25）。録音はすべて CC0（README.md）
     import { ambient } from './amb/amb.js'
     const a = ambient(ac, out, { dir: 'amb/' })      ac＝AudioContext、out＝つなぐ先、dir＝このフォルダまでの道
     a.put('fire', 0, 0)                              音の出る場所（メートル）。同じ種類をいくつ置いてもよい（いちばん近い所が鳴る）
     a.put('sea', (x, z) => [岸のx, 岸のz])           海のように長い物は、聞く人の場所から、いちばん近い点を返す
     a.update({ x, z, fx, fz }, { hour, rain, wet, wind, work })   毎コマ呼んでよい（中で1秒に10回まで）。fx,fz＝向いている方向（three.js と同じ、奥が -z）
         hour 0〜24、rain・wet（雨のあとのぬれ）・wind 0〜1、work＝だれかが木を打っているか
     a.lamp()                                         家に灯がともった時の短い音楽（約7秒。その間、環境の音は少し下がる）
     a.volume(v, 秒)  a.only('sea')（1つだけ聞く。null でもどす）  a.stop(秒)
   音は、はじめて要る時に読む（最初の画面の読みこみを重くしない）。場所を置かない種類は、どこでも同じ大きさ。
   lamp() を使う画面には CREDIT を必ず出す */
export const LEN = { sea: 28, grass: 24, fire: 22, rain: 18, drip: 22, night: 16, birds: 26 };
export const KINDS = [...Object.keys(LEN), 'taps'];
export const CREDIT = 'ピアノの音：Salamander Grand Piano（Alexander Holm、CC BY 3.0）';
const NEAR = { sea: 8, fire: 2, drip: 3, taps: 6 }, FAR = { sea: 90, fire: 22, drip: 25, taps: 120 };
const step = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

/** 時刻と天気から、種類ごとの大きさ 0〜1（距離は入れない） */
export function mix({ hour = 12, rain = 0, wet = 0, wind = 0.4, work = false } = {}) {
  const h = ((hour % 24) + 24) % 24, day = step(4.5, 6.5, h) * (1 - step(17.5, 19, h)), dawn = step(4.2, 5.5, h) * (1 - step(8.5, 11, h)), night = 1 - step(4, 5.5, h) * (1 - step(18, 20, h));
  return { sea: 0.75 + 0.25 * wind, grass: (0.25 + 0.75 * wind) * (1 - 0.4 * rain), fire: 1 - 0.5 * rain, rain, drip: wet * (1 - rain), night: night * (1 - rain) * (1 - 0.4 * wind), birds: (dawn + 0.25 * day * (1 - dawn)) * (1 - rain), taps: work ? day * (1 - 0.8 * rain) : 0 };
}

export function ambient(ac, out, o = {}) {
  const dir = o.dir || '', all = ac.createGain(), duck = ac.createGain(), bed = {}, places = {}, files = {};
  all.gain.value = 0.9; all.connect(out || ac.destination); duck.connect(all);
  const pan = (to) => { if (!ac.createStereoPanner) return { node: to, set() {} }; const p = ac.createStereoPanner(); p.connect(to); return { node: p, set: (v) => p.pan.setTargetAtTime(v, ac.currentTime, 0.1) }; };
  const file = (n) => files[n] || (files[n] = fetch(`${dir}${n}.mp3`).then((r) => { if (!r.ok) throw new Error(n + ' ' + r.status); return r.arrayBuffer(); }).then((a) => new Promise((ok, no) => ac.decodeAudioData(a, ok, no))).then((buf) => {
    // 0.05秒に入れた目じるしをさがし、その0.45秒あとを中身の頭にする（mp3 の頭のすきまをよける）
    const d = buf.getChannelData(0); let p = 0, m = 0; for (let i = 0; i < buf.sampleRate * 0.25; i++) { const v = Math.abs(d[i]); if (v > m) { m = v; p = i; } }
    return { buf, zero: p / buf.sampleRate + 0.4495 };
  }).catch((e) => { files[n] = null; throw e; }));
  const quiet = (e) => { if (!quiet.t || Date.now() - quiet.t > 1e4) { quiet.t = Date.now(); console.warn('環境の音を読めませんでした', e.message); } };
  let solo = null, last = -1, next = 0, off = false, retry = {};

  // どの場所が近いか → 大きさ 0〜1、左右 -1〜1、距離
  function hear(kind, me) {
    const ps = places[kind]; if (!ps || !ps.length) return { v: 1, p: 0, d: 0 };
    let best = { v: 0, p: 0, d: 1e9 };
    for (const s of ps) {
      const [x, z] = s.at ? s.at(me.x, me.z) : [s.x, s.z], dx = x - me.x, dz = z - me.z, d = Math.hypot(dx, dz);
      const v = (s.near / Math.max(s.near, d)) * (1 - step(s.far * 0.6, s.far, d)) * s.gain; if (v <= best.v) continue;
      const fx = me.fx || 0, fz = me.fz == null ? -1 : me.fz, l = Math.hypot(fx, fz) || 1;
      best = { v, d, p: d < 0.01 ? 0 : ((dx * -fz + dz * fx) / (d * l)) * 0.8 * Math.min(1, d / s.near) };
    }
    return best;
  }
  function loop(kind, v, p) {
    let b = bed[kind];
    if (v < 0.004) { if (b && b.src && !b.end) { b.g.gain.setTargetAtTime(0, ac.currentTime, 0.5); b.src.stop(ac.currentTime + 3); b.end = 1; bed[kind] = null; } return; }
    if (!b) {
      if (retry[kind] > Date.now()) return;
      b = bed[kind] = { g: ac.createGain(), src: null, v }; b.g.gain.value = 0; b.g.connect(duck); b.pan = pan(b.g);
      file(kind).then(({ buf, zero }) => {
        if (bed[kind] !== b) return;
        const s = b.src = ac.createBufferSource(); s.buffer = buf; s.loop = true; s.loopStart = zero + 0.1; s.loopEnd = zero + 0.1 + LEN[kind];
        s.connect(b.pan.node); s.start(0, zero + 0.1 + Math.random() * (LEN[kind] - 1)); b.g.gain.setTargetAtTime(b.v, ac.currentTime, 0.6);
      }).catch((e) => { if (bed[kind] === b) bed[kind] = null; retry[kind] = Date.now() + 1e4; quiet(e); });
    }
    b.v = v; b.pan.set(p); if (b.src) b.g.gain.setTargetAtTime(v, ac.currentTime, 0.35);
  }
  // 木を打つ：3〜5回つづけて、少し休む。遠いほど、にぶく、おくれて届く
  function tap(h, v) {
    const t = ac.currentTime; if (v < 0.004) { next = 0; return; } if (!next) next = t + 0.5; if (t < next) return; next = t + 6 + Math.random() * 7;
    file('taps').then(({ buf, zero }) => {
      const g = ac.createGain(), f = ac.createBiquadFilter(), p = pan(duck), n = 3 + Math.floor(Math.random() * 3); f.type = 'lowpass'; f.frequency.value = 900 + 9000 * Math.exp(-h.d / 25); g.gain.value = v; f.connect(g); g.connect(p.node); p.set(h.p);
      let at = ac.currentTime + 0.05 + h.d / 340, s;
      for (let i = 0; i < n; i++) { const e = ac.createGain(); e.gain.value = 0.7 + 0.3 * Math.random(); s = ac.createBufferSource(); s.buffer = buf; s.playbackRate.value = 0.96 + 0.08 * Math.random(); s.connect(e); e.connect(f); s.start(at, zero + 0.7 * Math.floor(Math.random() * 6), 0.6); at += 0.5 + 0.12 * Math.random(); }
      s.onended = () => setTimeout(() => g.disconnect(), 1000);
    }).catch(quiet);
  }
  return {
    put(kind, x, z, w = {}) { const f = typeof x === 'function', c = (f ? z : w) || {}, s = { at: f ? x : null, x, z, near: c.near || NEAR[kind] || 4, far: c.far || FAR[kind] || 40, gain: c.gain == null ? 1 : c.gain }; (places[kind] || (places[kind] = [])).push(s); return () => { places[kind] = places[kind].filter((q) => q !== s); }; },
    update(me, world) {
      if (off || ac.currentTime - last < 0.1 && last >= 0) return; last = ac.currentTime; const m = mix(world);
      for (const k of KINDS) { const h = hear(k, me); let v = m[k] * h.v; if (solo) { v = solo === k ? 1 : 0; h.p = 0; } if (k === 'taps') tap(h, v); else loop(k, v, h.p); }
    },
    async lamp() { const { buf, zero } = await file('lamp'); const s = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime; g.gain.value = 0.55; s.buffer = buf; s.connect(g); g.connect(all); s.start(t, zero); duck.gain.cancelScheduledValues(t); duck.gain.setTargetAtTime(0.55, t, 0.4); duck.gain.setTargetAtTime(1, t + 5, 1.2); },
    only(k) { solo = k; last = -1; next = 0; },
    volume(v, f = 0.3) { all.gain.setTargetAtTime(v, ac.currentTime, f / 3); },
    stop(f = 1) { off = true; all.gain.setTargetAtTime(0, ac.currentTime, f / 3); setTimeout(() => { for (const k in bed) if (bed[k]) { if (bed[k].src) bed[k].src.stop(); bed[k] = null; } all.disconnect(); }, f * 1500); },
    get now() { const r = {}; for (const k in bed) if (bed[k] && bed[k].src) r[k] = +bed[k].v.toFixed(3); return r; },
  };
}
