#!/usr/bin/env node
/* 用語のふりがな（data/yomi/psy.js）が、いまの心理学概論Ⅰ・Ⅱの文（すべての版）と合っているかを見る（2027-01-01）。
   使い方：node tools/yomi-check.js   形のまちがい・どこにも出てこない語・語の途中だけに当たっている所・太字と見出し語（：の前）で読みのない語を出す */
const fs = require('fs'), path = require('path'), vm = require('vm'), ROOT = path.join(__dirname, '..'), IDS = ['psy105', 'psy115'];
const c = vm.createContext({ console }); c.window = c; c.self = c;
const run = s => vm.runInContext(fs.readFileSync(path.join(ROOT, s), 'utf8'), c, { filename: s });
[...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').matchAll(/<script src="(data\/[^"]+)"/g)].forEach(m => run(m[1]));
IDS.forEach(i => run(`data/why/${i}.js`)); run('data/yomi/psy.js');
const ws = c.TW_YOMI_D.psy.trim().split(/・\s*/).map(x => x.trim().split(' ')), D = new Map(ws), out = new Set(), key = new Set();
const walk = o => { if (typeof o === 'string') { if (/[ぁ-ん一-龥]/.test(o)) out.add(o); } else if (o && typeof o === 'object') for (const k in o) { if (/[ぁ-ん一-龥]/.test(k)) out.add(k); if (k === 'kj') [].concat(o[k]).forEach(x => key.add(x)); walk(o[k]); } };
const mine = o => Object.keys(o || {}).forEach(k => { if (IDS.includes(k.replace(/u\d+$/, ''))) walk(o[k]); });
mine(c.LA_JA); mine(c.LA_FMT); walk(c.TW_WHY); IDS.forEach(i => Object.values((c.TW_ED || {})[i] || {}).forEach(v => { walk(v.ja); walk(v.fmt); }));
Object.values(c.LANG_PACKS).forEach(p => (p.levels || []).forEach(l => (l.subjects || []).forEach(s => { if (IDS.includes(s.id)) { walk(s.units.map(u => u.title)); (s.goals || []).forEach(g => walk((c.LA_JA_G || {})[g[0]] || '')); } })));
const t = [...out].join('\n'), re = new RegExp([...D.keys()].sort((a, b) => b.length - a.length).join('|'), 'g');
[...t.matchAll(/(?:^|\n)[-・>]?\s*([^\n：。、]{2,16})：/g)].forEach(m => key.add(m[1]));
const bad = ws.filter(w => w.length !== 2 || !/^[ぁ-んー]+$/.test(w[1])), dup = ws.length - D.size, un = [...D.keys()].filter(k => !t.includes(k));
const part = new Set(), no = new Set();
[...new Set(t.match(/[一-龥々]+/g))].forEach(r => { const s = r.replace(re, '□'); if (s !== r && s.replace(/□/g, '')) part.add(r + '→' + s); });
key.forEach(k => (String(k).replace(re, '□').match(/[一-龥々]{2,}/g) || []).forEach(x => no.add(x)));
console.log(`語 ${D.size}　形のまちがい ${bad.length}　重なり ${dup}　出てこない語 ${un.length} ${un.join('・')}`);
console.log(`途中だけに当たる ${part.size}：${[...part].join('・')}`); console.log(`見出し語・太字で読みなし ${no.size}：${[...no].join('・')}`);
process.exitCode = bad.length || dup || un.length ? 1 : 0;
