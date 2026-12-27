// 資料の md を HTML にする部品。使うのは build.mjs（普通のページ）と build-private.mjs（合言葉で開くページ）。
export const PAGES = [
  { id: 'images', t: '雨上がりの世界イメージ集', d: '絵柄、都市、トライアの町、キャラの見本の絵', g: 'キャラと絵', own: 1 },
  { id: 'worries', t: '悩みから作るキャラ', d: '東アジアの調査から考えた、子ども、学生、大人の24人の候補', g: 'キャラと絵', tab: 'chara' },
  { id: 'characters', t: '9人のくわしい設計', d: '性格、関係、見た目', g: 'キャラと絵', tab: 'chara', lock: 1 },
  { id: 'looks', t: '先に描く8人のキャラデザイン', d: '見た目のA案とB案。絵にする時の指定', g: 'キャラと絵', tab: 'chara' },
  { id: 'new-three', t: 'ジオ、メイ、ゲンの性格と話し方', d: '新しく足した3人の案', g: 'キャラと絵', tab: 'chara' },
  { id: 'reference', t: '開発の参考', d: '1〜18歳の身長と体重、ゲームの方針', g: 'キャラと絵', own: 1 },
  { id: 'world', t: '世界観の案', d: '確定したことと案', g: '世界と物語', tab: 'world', lock: 1 },
  { id: 'world-more', t: '世界を広げる案', d: '暮らし、歴史などの案', g: '世界と物語', tab: 'world', lock: 1 },
  { id: 'regions', t: '土地と文化圏', d: '9つの文化圏と、その下の県や省', g: '世界と物語', tab: 'land' },
  { id: 'living', t: '普通に住んでいる場所の場面', d: '9つの文化圏の、朝、夕方、雨上がり', g: '世界と物語', tab: 'land' },
  { id: 'planning', t: '企画に必要なもの', d: 'そろっているものと、足りないもの', g: '世界と物語', lock: 1 },
  { id: 'style-study', t: 'ブルアカを手本にした提案', d: 'ゲームの形、画面、1話目の案', g: '世界と物語', lock: 1 },
  { id: 'past', t: '過去の資料（参考）', d: '前の企画の資料の一覧', g: '世界と物語', lock: 1 },
  { id: 'trees', t: '樹木の研究', d: '現実の町の木と、トライアの木の案', g: '景色と音の研究', tab: 'trees' },
  { id: 'trees-look', t: '絵に使う樹木の見た目', d: '15種の形と季節。画像生成の文をコピーできる', g: '景色と音の研究', tab: 'trees', copy: 1 },
  { id: 'buildings', t: '建物の研究', d: '現実の建物の寸法、復興、未来の建築', g: '景色と音の研究', lock: 1 },
  { id: 'voice', t: '声の研究', d: '年齢と声の高さ、気持ちの伝わり方', g: '景色と音の研究', tab: 'voice' },
  { id: 'voice-list', t: '短い声のリスト', d: '6人の短い声、1人20個', g: '景色と音の研究', tab: 'voice' },
  { id: 'bgm', t: 'BGM聞きくらべ', d: 'メイン曲の試作と、場面で変わる音', g: '景色と音の研究', lock: 1, own: 1 },
  { id: 'bgm-notes', t: 'BGMの研究', d: '曲の方向と、切り替えのしくみ', g: '景色と音の研究', lock: 1 },
];
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function inline(s) {
  const keep = [], k = h => `\u0001${keep.push(h) - 1}\u0002`;
  s = s.replace(/\\([\\`*_{}[\]()#+\-.!|<>~$&])/g, (_, c) => k(esc(c)));
  s = s.replace(/`([^`]+)`/g, (_, c) => k(`<code>${esc(c)}</code>`));
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, a, u) => k(`<img src="${esc(u)}" alt="${esc(a)}">`));
  s = s.replace(/\[([^\]]+)\]\((?:<([^>]+)>|((?:[^()\s]|\([^()]*\))+))\)/g, (_, t, a, b) => {
    const u = a || b;
    if (!/^(https?:\/\/|\.\.\/|#)/.test(u)) throw Error('リンクの形: ' + u);
    return k(`<a href="${esc(u)}">`) + t + k('</a>');
  });
  s = esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  while (/\u0001/.test(s)) s = s.replace(/\u0001(\d+)\u0002/g, (_, i) => keep[i]);
  return s;
}
const cells = l => l.trim().replace(/^\||\|$/g, '').split(/(?<!\\)\|/).map(c => c.trim());
/** figs: 図の名前 → SVG の文字列 */
export function toHtml(md, figs = {}) {
  const L = md.replace(/\r/g, '').split('\n'), out = [], ids = {};
  const LI = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
  const list = i => {
    const [, ind, mk] = L[i].match(LI), ol = /\d/.test(mk), items = [];
    while (i < L.length) {
      const m = L[i].match(LI);
      if (m && m[1].length === ind.length && /\d/.test(m[2]) === ol && (ol || m[2] === mk)) { items.push([m[3], '']); i++; }
      else if (m && m[1].length > ind.length) { const [h, j] = list(i); items.at(-1)[1] += h; i = j; }
      else if (!L[i].trim() && L[i + 1]?.match(LI) && L[i + 1].match(LI)[1].length >= ind.length && (ol ? /^\s*\d/.test(L[i + 1]) : L[i + 1].trim()[0] === mk)) i++;
      else break;
    }
    const li = items.map(([t, sub]) => { const c = t.match(/^\[([ x])\]\s+(.*)$/); return `<li${c ? ' class="todo"' : ''}>${c ? (c[1] === 'x' ? '☑ ' : '☐ ') + inline(c[2]) : inline(t)}${sub}</li>`; }).join('');
    return [ol ? `<ol start="${parseInt(mk)}">${li}</ol>` : `<ul>${li}</ul>`, i];
  };
  for (let i = 0; i < L.length;) {
    const l = L[i]; let m;
    if (!l.trim()) { i++; continue; }
    if (l.startsWith('```')) { const b = []; i++; while (!L[i].startsWith('```')) b.push(L[i++]); i++; out.push(`<pre tabindex="0"><code>${esc(b.join('\n'))}</code></pre>`); continue; }
    if ((m = l.match(/^(#{1,4})\s+(.*)$/))) { let id = m[2].replace(/[\s*`"<>&]/g, ''); if (ids[id]++) id += ids[id]; else ids[id] = 1; out.push(`<h${m[1].length} id="${esc(id)}">${inline(m[2])}</h${m[1].length}>`); i++; continue; }
    if ((m = l.match(/^::fig (\S+)(?: \| (.*))?$/))) { if (!figs[m[1]]) throw Error('図がない: ' + m[1]); out.push(`<figure><div class="fig" tabindex="0">${figs[m[1]]}</div><figcaption>${inline(m[2] || '')}</figcaption></figure>`); i++; continue; }
    if (l.startsWith('|') && /^\|[\s:|-]+\|$/.test(L[i + 1] || '')) {
      const h = cells(l); i += 2; const b = [];
      while (L[i]?.startsWith('|')) b.push(cells(L[i++]));
      for (const r of b) if (r.length !== h.length) throw Error('表の列の数: ' + r.join('|'));
      out.push(`<table><thead><tr>${h.map(c => `<th scope="col">${inline(c)}</th>`).join('')}</tr></thead><tbody>${b.map(r => `<tr>${r.map((c, j) => `<td data-h="${esc(h[j].replace(/\*/g, ''))}">${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`); continue;
    }
    if (l.startsWith('>')) { const b = []; while (L[i]?.startsWith('>')) b.push(L[i++].replace(/^>\s?/, '')); out.push(`<blockquote>${toHtml(b.join('\n'), figs)}</blockquote>`); continue; }
    if (LI.test(l)) { const [h, j] = list(i); out.push(h); i = j; continue; }
    const p = []; while (i < L.length && L[i].trim() && !/^(#{1,4} |```|\||>|::fig )/.test(L[i]) && !(p.length && LI.test(L[i]))) p.push(L[i++]);
    if (!p.length) throw Error('読めない行: ' + l);
    out.push(`<p>${p.map(x => /\\$/.test(x) ? inline(x.slice(0, -1)) + '<br>' : inline(x)).join('\n')}</p>`);
  }
  return out.join('\n');
}
export function tabs(pg) {
  const g = pg.tab ? PAGES.filter(p => p.tab === pg.tab) : [];
  return g.length ? `<nav class="tabs" aria-label="この資料のページ">${g.map(p => p === pg ? `<b aria-current="page">${p.t}</b>` : `<a href="../${p.id}/">${p.t}${p.lock ? '（合言葉）' : ''}</a>`).join('')}</nav>` : '';
}
export const back = '<a class="back" href="../">トライアスロンの資料へ</a>';
export const head = (title, up = '../') => `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>${esc(title)}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<link rel="stylesheet" href="${up}notes.css?v=2">`;
export const docPage = (pg, md, figs) => `${head(pg.t + ' | トライアスロン')}</head><body><main class="doc">${back}${tabs(pg)}
${toHtml(md, figs)}
</main>${pg.copy ? '<script src="../copy.js?v=1"></script>' : ''}</body></html>
`;
