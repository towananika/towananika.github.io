// 光のリレーの試し：node play/tools/relay-sim.js [回数]
// 人のかわりに押す4つの手で走らせ、長さ・勝ちやすさ・せり合いが帯に入るかを見る（外れたら終了コード1）。
// わかるのは難しさと長さだけ。気持ちいいかは、人が遊ばないとわからない。
'use strict';
const R = require('../light/relay/relay.js');
const N = +process.argv[2] || 400;
// sd＝はなす瞬間のばらつき（秒）、bias＝平均のずれ、slip＝大きく外す割合、late＝押し始めの遅れ
const HAND = {
  idle: null,
  first: { sd: 0.17, bias: 0.04, slip: 0.12 },
  normal: { sd: 0.095, bias: 0.02, slip: 0.05 },
  expert: { sd: 0.035, bias: 0.01, slip: 0 }
};
function play(style, seed) {
  const h = HAND[style], b = R.create(seed * 7 + 3); let s = seed * 9973 + 17;
  const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  const nrm = () => Math.sqrt(-2 * Math.log(rnd() || 1e-9)) * Math.cos(2 * Math.PI * rnd());
  let aim = null, lead = 0, lastLap = 0;
  while (!b.end && b.rt < 400) {
    if (h) {
      if (b.phase === 'near' && !b.held) { b.press(); aim = b.T + h.bias + nrm() * h.sd + (rnd() < h.slip ? (rnd() < 0.5 ? -0.35 : 0.3) : 0); }
      if (b.phase === 'touch' && b.held && b.fresh && b.fillT >= aim) b.release();
      if (b.phase === 'run' && b.held) b.release();
    }
    b.step(1 / 60);
    if (!lastLap && b.me.d > R.P.laps - 1) lastLap = b.rank();
  }
  const near = Math.min(...b.foes.map((f) => Math.abs(f.d - b.me.d)));
  return { place: b.place, rt: b.rt, near, lastLap, ov: b.ev.filter((e) => e.k === 'rank' && e.to < e.from).length, white: b.white, got: b.got };
}
let ok = true;
const need = (c, t) => { if (!c) { ok = false; console.log('  × ' + t); } };
const out = {};
for (const k of Object.keys(HAND)) {
  const a = Array.from({ length: N }, (_, i) => play(k, i + 1)), avg = (f) => a.reduce((t, x) => t + f(x), 0) / N;
  const o = out[k] = { win: avg((x) => x.place === 1), pod: avg((x) => x.place <= 2), rt: avg((x) => x.rt), close: avg((x) => x.near < 0.08), turn: avg((x) => x.place < x.lastLap), ov: avg((x) => x.ov), white: avg((x) => x.white), hit: avg((x) => (x.got.perfect + x.got.good) / 12) };
  console.log(`${k}\t1位 ${Math.round(o.win * 100)}%\t2位まで ${Math.round(o.pod * 100)}%\t${Math.round(o.rt)}秒\tうまい交代 ${Math.round(o.hit * 100)}%\t最後の周が白 ${Math.round(o.white * 100)}%\t最後の周で抜く ${Math.round(o.turn * 100)}%\tせった終わり ${Math.round(o.close * 100)}%\t抜いた ${o.ov.toFixed(1)}回`);
}
need(out.idle.win <= 0.03, '押さなくても勝てる');
need(out.first.win >= 0.08 && out.first.win <= 0.4, 'はじめての人の勝ちが 8〜40% の外');
need(out.normal.win >= 0.45 && out.normal.win <= 0.8, 'ふつうの勝ちが 45〜80% の外');
need(out.expert.win >= 0.93, '上手でも負ける');
need(out.normal.rt >= 75 && out.normal.rt <= 115, '1回の長さが 75〜115秒 の外');
need(out.normal.turn >= 0.15, '最後の周で抜くことが少なすぎる');
need(out.normal.ov >= 2, '抜くことが少なすぎる');
const zlib = require('zlib'), fs = require('fs'), path = require('path'), dir = path.join(__dirname, '../light');
const files = ['relay/index.html', 'relay/relay.js', 'music.js'].filter((f) => fs.existsSync(path.join(dir, f)));
const gz = files.reduce((t, f) => t + zlib.gzipSync(fs.readFileSync(path.join(dir, f)), { level: 9 }).length, 0) / 1024;
console.log(`はじめに読む量 ${gz.toFixed(1)}KB（圧縮）`); need(gz <= 30, '30KB をこえた');
console.log(ok ? '合格' : '不合格'); process.exit(ok ? 0 : 1);
