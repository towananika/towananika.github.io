// キャラの声：せりふ（1文に1つの mp3）と、体を動かす時の息。使い方は README.md
// せりふは「だれ＋文」で引く。音のない文は、だまって 0 を返す（台本の文が変わっても、こわれない）
'use strict';
const AIR = { run: 1, bike: 0.9 }; // 息の出る動き。泳ぐ・もぐる時は、だまる
export function voice(ac, out, opt) {
  const o = { dir: 'voice/', ver: 2, duck: null, ...(opt || {}) }, master = ac.createGain(), air = ac.createGain(); master.connect(out || ac.destination); air.connect(master);
  const bufs = new Map(); let list = null, table = null, on = true, cur = null, turn = 0, tired = 0, next = 0, inn = true, n = 0, way = 0;
  const get = (f, how) => fetch(`${o.dir}${f}?v=${o.ver}`).then((r) => { if (!r.ok) throw new Error(`voice ${r.status} ${f}`); return r[how](); });
  const lines = () => list || (list = get('lines.json', 'json').then((j) => (table = j)).catch((e) => { list = null; throw e; }));
  const buf = (f) => { if (!bufs.has(f)) bufs.set(f, get(f, 'arrayBuffer').then((a) => new Promise((ok, no) => { ac.decodeAudioData(a, ok, no); })).then((b) => { bufs.get(f).now = b; return b; }).catch((e) => { bufs.delete(f); throw e; })); return bufs.get(f); };
  const row = (who, text) => (table && table[who] && table[who].say && table[who].say[text]) || null;
  const drop = (f) => { if (!cur) return; const c = cur, t = ac.currentTime; cur = null; c.g.gain.cancelScheduledValues(t); c.g.gain.setTargetAtTime(0, t, f || 0.03); try { c.s.stop(t + 0.2); } catch (e) { /* もう止まっている */ } if (o.duck) o.duck(false); };
  const puff = (B, S, vol, rate) => { const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = B; s.playbackRate.value = rate; g.gain.value = vol; s.connect(g); g.connect(air); s.start(ac.currentTime, S[0], S[1]); s.onended = () => g.disconnect(); };
  return {
    lines, get on() { return on; }, get talking() { return !!cur; }, has: (who, text) => !!row(who, text),
    set(v) { on = !!v; if (!on) { turn++; drop(); } },
    // 先に読む。読めなくても、ゲームは止めない
    ahead(who, texts) { if (!on) return Promise.resolve(); return lines().then(() => Promise.all([table[who] && table[who].air ? buf(table[who].air.file) : 0, ...(texts || []).map((t) => row(who, t)).filter(Boolean).map((r) => buf(r[0]))])).then(() => {}, () => {}); },
    // 言う。返り＝長さ（秒）。声を消している時と、音のない文は 0。前のせりふは止める
    say(who, text) {
      const my = ++turn; drop(); if (!on) return 0; if (!table) { lines().then(() => { if (my === turn) this.say(who, text); }, () => {}); return 0; } const r = row(who, text); if (!r) return 0;
      const go = (b) => { if (my !== turn || !on) return; const s = ac.createBufferSource(), g = ac.createGain(), c = { s, g }; s.buffer = b; s.connect(g); g.connect(master); s.start(); cur = c; if (o.duck) o.duck(true); s.onended = () => { g.disconnect(); if (cur === c) { cur = null; if (o.duck) o.duck(false); } }; };
      const p = buf(r[0]); if (p.now) go(p.now); else p.then(go, () => {}); return r[1];
    },
    hush() { turn++; drop(); },
    // 毎回呼ぶ。速く長く動くほど、息が速く大きくなる。止まると、だんだん静まる
    move(who, b, dt, body) { // body＝heart.js の h.s。ある時は、体の息の向きが変わるたびに1回鳴らす（肩の動きと合う）。ない時は、速さから見つもる
      if (body) {
        const f = body.flow, to = f > 0.03 ? 1 : f < -0.03 ? -1 : way; if (to === way) return; way = to;
        const A = table && table[who] && table[who].air, p = A && bufs.get(A.file), k = Math.max(body.effort, body.deep ? 0.3 : 0); if (!on || !AIR[b.mode] || cur || k < 0.18 || !p || !p.now) return;
        const L = to > 0 ? A.in : A.ex; n = (n + 1 + (Math.random() < 0.4 ? 1 : 0)) % L.length; puff(p.now, L[n], 0.12 + 0.5 * k * k, Math.max(0.85, Math.min(1.1, L[n][1] * body.breath / 27))); return; // 27＝60秒 × 0.45（1息のうち、片道の長さ）
      }
      const hard = (AIR[b.mode] || 0) * Math.min(1, Math.abs(b.v || 0) / (b.mode === 'bike' ? 11 : 6)); tired += (hard - tired) * Math.min(1, dt / (hard > tired ? 14 : 9)); if ((next -= dt) > 0) return;
      const A = table && table[who] && table[who].air, p = A && bufs.get(A.file); if (!on || !AIR[b.mode] || cur || tired < 0.18 || !p || !p.now) { next = 0.3; inn = true; return; }
      const L = inn ? A.in : A.ex, beat = A.pace * (1.75 - 0.75 * tired) * (0.95 + Math.random() * 0.1); n = (n + 1 + (Math.random() < 0.4 ? 1 : 0)) % L.length; puff(p.now, L[n], 0.12 + 0.5 * tired * tired, 0.95 + 0.1 * tired); next = beat * (inn ? 0.44 : 0.56); inn = !inn;
    }
  };
}
