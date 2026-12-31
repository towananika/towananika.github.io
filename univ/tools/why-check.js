#!/usr/bin/env node
/* 選択肢ごとの理由（data/why/<科目>.js）が、いまの問い（すべての版）のまちがいの選択肢と合っているかを見る（2026-12-31）。
   使い方：node tools/why-check.js   理由のない選択肢・使われていない理由・長すぎる理由（80字〜）・正解をそのまま書いた理由を出す */
const fs = require('fs'), path = require('path'), vm = require('vm'), ROOT = path.join(__dirname, '..');
const c = vm.createContext({ console }); c.window = c; c.self = c;
const run = s => vm.runInContext(fs.readFileSync(path.join(ROOT, s), 'utf8'), c, { filename: s });
[...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="(data\/[^"]+)"/g)].forEach(m => run(m[1]));
const ids = fs.readdirSync(path.join(ROOT, 'data/why')).map(f => f.replace('.js', '')); let ng = 0;
ids.forEach(id => {
  run(`data/why/${id}.js`); const W = c.TW_WHY[id], used = new Set(); let n = 0;
  [c.LA_JA, ...Object.values((c.TW_ED || {})[id] || {}).map(v => v.ja || {})].forEach(J => Object.keys(J).filter(u => u.replace(/u\d+$/, '') === id).forEach(u => [...(J[u].q || []), ...(J[u].fx || [])].forEach(q => q[2].forEach(b => {
    const k = u + '|' + b, w = (W[u] || {})[b]; if (used.has(k)) return; used.add(k); n++;
    const e = !w ? '理由がない' : w.length > 80 ? '長い' : w.includes(q[1]) ? '正解が入っている' : ''; if (e) { ng++; console.log(id, u, e, b); }
  }))));
  Object.keys(W).forEach(u => Object.keys(W[u]).forEach(b => { if (!used.has(u + '|' + b)) { ng++; console.log(id, u, '使われていない', b); } }));
  console.log(`${id} 選択肢 ${n}・理由 ${Object.values(W).reduce((a, o) => a + Object.keys(o).length, 0)}`);
});
process.exit(ng ? 1 : 0);
