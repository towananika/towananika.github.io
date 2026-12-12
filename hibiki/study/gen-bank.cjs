// 問題生成の「もとの問題」を、notes/*.md の ```quiz ```test ```cloze から集めて gen-bank.json にする。
// 使い方（hibiki/ で）：node study/gen-bank.cjs   ノートを直したら作り直す（tests/gen.test.cjs が古いと失敗する）。
// 形：mc＝4択（q・a・x＝まちがい・e＝解説。「ほかの選択肢：1は…」は番号が画面とずれるので切る）／fill＝文の穴（s に ＿＿、a、x。x が空なら同じ講の穴の答え p から選ぶ）
//     tf＝○×（s・t）／pair＝言葉と意味（q・a・x＝ほかの意味・y＝ほかの言葉）／ord＝並べかえ（o）。w＝★の数（重要度）。
'use strict';
const fs = require('fs'), path = require('path');
const DIR = path.join(__dirname, 'notes');

function clean(s) {
  return String(s).replace(/\*\*(.+?)\*\*/g, '$1').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/\s+/g, ' ').trim();
}
function hash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(36);
}
function lectureOf(file) { return file.replace(/\.md$/, '').replace(/^(.*\d)t$/, '$1'); }
function courseOf(l) { return l === 'digital-final' ? 'ch' : l.replace(/-final$/, '').replace(/\d+$/, ''); }

function blocks(text, lang) {
  const out = [], L = text.split('\n');
  for (let i = 0; i < L.length; i++) {
    if (L[i].trim() !== '```' + lang) continue;
    const buf = [];
    for (i++; i < L.length && !/^```/.test(L[i].trim()); i++) buf.push(L[i]);
    out.push(buf);
  }
  return out;
}

function parseQuiz(lines) {
  const out = []; let cur = null, part = 'q', ch = -1;
  lines.forEach(l => {
    const opt = l.match(/^([1-4])[:：]\s*(.*)$/);
    if (/^Q[:：]/.test(l)) { cur = { q: l.replace(/^Q[:：]\s*/, ''), o: [], c: 0, e: '' }; out.push(cur); part = 'q'; }
    else if (!cur) return;
    else if (opt) { ch = +opt[1] - 1; cur.o[ch] = opt[2]; part = 'o'; }
    else if (/^C[:：]/.test(l)) { cur.c = +l.replace(/^C[:：]\s*/, ''); part = 'c'; }
    else if (/^E[:：]/.test(l)) { cur.e = l.replace(/^E[:：]\s*/, ''); part = 'e'; }
    else if (/^A[:：]/.test(l)) part = 'skip';
    else if (l.trim() && part === 'o') cur.o[ch] += ' ' + l.trim();
    else if (l.trim() && (part === 'q' || part === 'e')) cur[part] += ' ' + l.trim();
  });
  return out.filter(x => x.o.length === 4 && x.c >= 1 && x.c <= 4).map(x => ({
    k: 'mc', q: clean(x.q), a: clean(x.o[x.c - 1]), x: x.o.filter((_, i) => i !== x.c - 1).map(clean), e: clean(x.e).replace(/\s*ほかの選択肢[:：].*$/, '').replace(/^[1-4]は/, '正解は'), w: 2
  }));
}

function parseTest(lines) {
  const out = []; let sec = [];
  const flush = () => {
    const pairs = sec.filter(x => x.k === 'pair');
    pairs.forEach(p => { p.x = pairs.filter(o => o !== p).map(o => o.a); p.y = pairs.filter(o => o !== p).map(o => o.q); });
    out.push(...sec); sec = [];
  };
  lines.forEach(l => {
    l = l.trim(); if (!l || /^合格[:：]/.test(l)) return;
    if (/^##\s/.test(l)) { flush(); return; }
    let w = 2; const sm = l.match(/^(★{1,3})\s*/); if (sm) { w = sm[1].length; l = l.slice(sm[0].length); }
    const br = l.match(/\{\{(.+?)\}\}([。]?)/);
    if (/^[○×〇✕]/.test(l)) sec.push({ k: 'tf', s: clean(l.slice(1)), t: /^[○〇]/.test(l), w });
    else if (br) {
      const o = br[1].split('|').map(clean), tail = /\}\}[。]?$/.test(l);
      if (tail) sec.push({ k: 'mc', q: clean(l.replace(br[0], '')), a: o[0], x: o.slice(1), w });
      else sec.push({ k: 'fill', s: clean(l.replace(br[0], '＿＿' + br[2])), a: o[0], x: o.slice(1), w });
    }
    else if (/ = /.test(l)) { const p = l.split(' = '); sec.push({ k: 'pair', q: clean(p[0]), a: clean(p.slice(1).join(' = ')), w }); }
    else if (/ → /.test(l)) sec.push({ k: 'ord', o: l.split(' → ').map(clean), w });
  });
  flush();
  return out;
}

function parseCloze(lines) {
  const out = [];
  lines.forEach(l => {
    l = l.trim(); const all = [...l.matchAll(/\{\{(.+?)\}\}/g)]; if (!all.length) return;
    all.forEach((m, j) => {
      let k = -1;
      const s = l.replace(/\{\{(.+?)\}\}/g, (_, a) => (++k === j ? '＿＿' : a));
      out.push({ k: 'fill', s: clean(s), a: clean(m[1]), x: [], w: 2 });
    });
  });
  return out;
}

function build() {
  const items = [], pool = {}, names = {};
  fs.readdirSync(DIR).filter(f => /\.md$/.test(f) && f !== 'README.md').sort().forEach(f => {
    const text = fs.readFileSync(path.join(DIR, f), 'utf8'), l = lectureOf(f);
    const h1 = text.match(/^# (.+)$/m); if (h1 && !/t\.md$/.test(f)) names[l] = clean(h1[1]).slice(0, 40);
    const got = [];
    blocks(text, 'quiz').forEach(b => got.push(...parseQuiz(b)));
    blocks(text, 'test').forEach(b => got.push(...parseTest(b)));
    blocks(text, 'cloze').forEach(b => got.push(...parseCloze(b)));
    got.forEach(it => {
      it.l = l;
      it.i = l + ':' + hash(it.k + '|' + (it.q || it.s || '') + '|' + (it.a || '') + '|' + (it.o || []).join('>') + '|' + it.t);
      if (it.k === 'fill') (pool[l] = pool[l] || []).push(it.a);
      if (it.w === 2) delete it.w;
      items.push(it);
    });
  });
  const seen = new Set(), uniq = items.filter(it => !seen.has(it.i) && seen.add(it.i));
  Object.keys(pool).forEach(l => { pool[l] = [...new Set(pool[l])]; });
  const course = {}; uniq.forEach(it => { const c = courseOf(it.l); course[c] = (course[c] || 0) + 1; });
  return { v: 1, items: uniq, pool, names, course };
}

module.exports = { build, courseOf };
if (require.main === module) {
  const b = build();
  fs.writeFileSync(path.join(__dirname, 'gen-bank.json'), JSON.stringify(b));
  console.log(b.items.length + ' items', JSON.stringify(b.course));
}
