/* トライアスロンの曲を鳴らす部品（2026-12-25）。
     import { music } from './music/music.js'
     const m = music(ac, out, { dir: 'music/' })   ac＝AudioContext、out＝つなぐ先（なければ ac.destination）、dir＝このフォルダまでの道
     m.load()            先に読んでおく（約2MB）。Promise
     m.play(at, 秒)      at 秒めから鳴らす。終わりまで行くと、切れ目なく頭へもどる。もう鳴っていれば、そこへ移る
     m.stop(秒)          小さくして止める
     m.volume(v, 秒)     大きさ 0〜1（はじめは 0.5）。声や大事な音の間だけ下げる時にも使う
     m.now               いま何秒めか（止まっていれば null）
   曲を使う画面には CREDIT を必ず出す。場面の区切りは PARTS */
export const LEN = 60 / 132 * 4 * 70;   // 70小節、127.27秒
export const CREDIT = 'ピアノの音：Salamander Grand Piano（Alexander Holm、CC BY 3.0）';
export const PARTS = [['はじまり', 0], ['泳ぐ', 4], ['こぐ', 12], ['ため', 20], ['走る', 24], ['息つぎ', 40], ['重なる', 48], ['頭へもどる', 66]].map(([name, bar]) => ({ name, bar, at: bar * 4 * 60 / 132 }));
const LEAD = 0.1;   // くり返しの区切りを頭から0.1秒ずらす（終わりの余韻が頭に重ねてある所でつなぐ）

export function music(ac, out, o = {}) {
  const url = (o.dir || '') + (o.file || 'main.mp3'), bus = ac.createGain(); bus.gain.value = 0.5; bus.connect(out || ac.destination);
  let wait = null, buf = null, zero = 0, cur = null, want = 0;
  const load = () => wait || (wait = fetch(url).then((r) => { if (!r.ok) throw new Error(url + ' ' + r.status); return r.arrayBuffer(); }).then((a) => new Promise((ok, no) => ac.decodeAudioData(a, ok, no))).then((b) => {
    // mp3 は頭に短いすきまがつく。0.05秒に入れた目じるしの音をさがし、その0.45秒あとを曲の頭にする
    const d = b.getChannelData(0); let p = 0, m = 0; for (let i = 0; i < b.sampleRate * 0.25; i++) { const v = Math.abs(d[i]); if (v > m) { m = v; p = i; } }
    zero = p / b.sampleRate + 0.45 - 0.0005; buf = b;
  }).catch((e) => { wait = null; throw e; }));
  const end = (c, f) => { const t = ac.currentTime; c.g.gain.cancelScheduledValues(t); c.g.gain.setTargetAtTime(0, t, f / 3); c.s.stop(t + f * 2); };
  return {
    load,
    async play(at = 0, f = 0.05) {
      const id = ++want; await load(); if (id !== want) return;
      if (cur) end(cur, 0.15);
      const s = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime + 0.02; at = Math.max(0, at) % LEN;
      s.buffer = buf; s.loop = true; s.loopStart = zero + LEAD; s.loopEnd = zero + LEAD + LEN; s.connect(g); g.connect(bus);
      g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + f); s.start(t, zero + at); cur = { s, g, t, at };
    },
    stop(f = 0.8) { want++; if (cur) { end(cur, f); cur = null; } },
    volume(v, f = 0.3) { bus.gain.setTargetAtTime(v, ac.currentTime, f / 3); },
    get now() { return cur ? (cur.at + Math.max(0, ac.currentTime - cur.t)) % LEN : null; },
  };
}
