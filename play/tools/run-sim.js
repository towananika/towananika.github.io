// 光の駅伝の試し：node play/tools/run-sim.js [回数]。人のかわりに応援する手で走らせ、勝ちやすさ・長さ・せり合いを見る（外れたら終了コード1）。
'use strict';
const R = require('../light/run/run.js'), P = R.P, N = +process.argv[2] || 400;
// every＝何拍ごとに押すか、sd＝拍からのずれ（秒）、miss＝押しそこね
const HAND = { idle: null, slow: { every: 2, sd: 0.1, miss: 0.2 }, normal: { every: 1, sd: 0.085, miss: 0.12 }, mash: { every: 0.45, sd: 0.05, miss: 0 }, good: { every: 1, sd: 0.04, miss: 0.02 } };
function play(k, seed) {
  const h = HAND[k], b = R.create(seed * 13 + 5); let s = seed * 9973 + 1, next = h ? 2 : 1e9, ov = 0, half = 0; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647, nrm = () => Math.sqrt(-2 * Math.log(rnd() || 1e-9)) * Math.cos(6.283 * rnd());
  let at = h ? next * R.BEAT + nrm() * h.sd : 1e9, rt = 0;
  while (!b.end && rt < 200) { rt += 1 / 60; if (rt >= at) { if (rnd() > h.miss) b.tap(rt / R.BEAT); next += h.every; at = next * R.BEAT + nrm() * h.sd; } b.step(1 / 60); if (!half && b.me > 264) half = b.me - b.foe; }
  return { win: b.win, rt, gap: b.me - b.foe, half, ov: b.ev.filter((e) => e.k === 'over' || e.k === 'under').length };
}
let ok = true; const out = {}, need = (c, t) => { if (!c) { ok = false; console.log('  × ' + t); } };
for (const k in HAND) { const a = Array.from({ length: N }, (_, i) => play(k, i + 1)), avg = (f) => a.reduce((t, x) => t + f(x), 0) / N, o = out[k] = { win: avg((x) => +x.win), rt: avg((x) => x.rt), close: avg((x) => +(Math.abs(x.gap) < 4)), turn: avg((x) => +(x.half < 0 && x.win)), gap: avg((x) => x.gap), ov: avg((x) => x.ov) };
  console.log(`${k}\t勝ち ${Math.round(o.win * 100)}%\t${o.rt.toFixed(0)}秒\t4m以内の終わり ${Math.round(o.close * 100)}%\t最後の36mで逆転 ${Math.round(o.turn * 100)}%\t入れかわり ${o.ov.toFixed(1)}回\t差 ${o.gap.toFixed(1)}m`); }
need(out.idle.win <= 0.03, '応援しなくても勝てる'); need(out.slow.win <= 0.35, '少しの応援で勝ちすぎ'); need(out.normal.win >= 0.45 && out.normal.win <= 0.8, 'ふつうの勝ちが 45〜80% の外'); need(out.good.win >= 0.85, '上手な応援でも負ける'); need(out.mash.win <= out.good.win + 0.03, '連打のほうが強い'); need(out.normal.close >= 0.4, 'せった終わりが少ない'); need(out.normal.ov >= 1, '入れかわりが少ない'); need(out.normal.turn >= 0.15, '最後の逆転が少ない'); need(out.normal.rt > 50 && out.normal.rt < 75, '長さが 50〜75秒 の外');
const zlib = require('zlib'), fs = require('fs'), path = require('path'), dir = path.join(__dirname, '../light'), gz = ['run/index.html', 'run/run.js', 'run/fig.js', 'music.js'].filter((f) => fs.existsSync(path.join(dir, f))).reduce((t, f) => t + zlib.gzipSync(fs.readFileSync(path.join(dir, f)), { level: 9 }).length, 0) / 1024;
console.log(`はじめに読む量 ${gz.toFixed(1)}KB（圧縮）`); need(gz <= 40, '40KB をこえた'); console.log(ok ? '合格' : '不合格'); process.exit(ok ? 0 : 1);
