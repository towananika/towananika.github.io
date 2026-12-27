// 資料の md を HTML にする部品。使うのは build.mjs。
// ページの一覧と文章は、このリポジトリに置かない（共有フォルダの admin/pages.json と private/pages.json）。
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
export function tabs(pg, all = []) {
  const g = pg.tab ? all.filter(p => p.tab === pg.tab) : [];
  return g.length > 1 ? `<nav class="tabs" aria-label="この資料のページ">${g.map(p => p === pg ? `<b aria-current="page">${p.t}</b>` : `<a href="../${p.id}/">${p.t}</a>`).join('')}</nav>` : '';
}
export const back = '<a class="back" href="../">トライアスロンの資料へ</a>';
export const head = (title, up = '../') => `<!DOCTYPE html>
<html lang="ja"><head><meta charset="utf-8"><title>${esc(title)}</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<link rel="stylesheet" href="${up}notes.css?v=4">`;
export const account = '<div data-tri-account></div>', accountJs = up => `<script type="module" src="${up}account.js?v=2"></script>`;
export const list = pages => [...new Set(pages.map(p => p.g))].map(g => `<section><h2>${g}</h2><ul>${pages.filter(p => p.g === g).map(p => `<li><a href="${p.id}/">${p.t}</a><br><span class="d">${p.d}</span></li>`).join('')}</ul></section>`).join('\n');
export const docPage = (pg, md, figs, all) => `${head(pg.t + ' | トライアスロン')}</head><body><main class="doc">${account}${back}${tabs(pg, all)}
${toHtml(md, figs)}
</main>${accountJs('../')}${pg.copy ? '<script src="../copy.js?v=1"></script>' : ''}</body></html>
`;
