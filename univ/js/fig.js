/* 講の絵（2027-01-02）：data/fig/<科目>.js の絵に、言葉と線を重ねて出す。TW_FIG_H(講の id, 日本語か) → { b: {小見出し: [[行, html], …]}, m: {節: html} } */
(() => {
  const BASE = new URL('../img/psy/', document.currentScript.src).href;
  const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const html = (f, k) => `<figure class="fig"><div class="figb"><img src="${BASE}${f.f}.webp" width="${f.w}" height="${f.h}" loading="lazy" decoding="async" alt="${e(f.alt[k])}">${(f.l || []).length ? `<svg viewBox="0 0 ${f.w} ${f.h}" aria-hidden="true">${f.l.map(a => { const [x, y, X, Y] = a.map((v, i) => Math.round(v * (i % 2 ? f.h : f.w) / 100)); return `<path d="M${x} ${y}L${X} ${Y}"/><circle cx="${X}" cy="${Y}" r="7"/>`; }).join('')}</svg>` : ''}${(f.t || []).map(a => `<span class="figt${a[6] ? ' ' + a[6] : ''}" style="left:${a[0]}%;top:${a[1]}%">${e(a[2 + k])}${a[4 + k] ? `<small>${e(a[4 + k])}</small>` : ''}</span>`).join('')}</div><figcaption>${e(f.cap[k])} <small>${k ? 'Picture made with AI (Gemini)' : '絵はAI（Gemini）で作成'}</small></figcaption></figure>`;
  window.TW_FIG_H = (id, ja) => {
    const m = /^(\w+?)u(\d+)$/.exec(id), L = m && ((window.TW_FIG || {})[m[1]] || {})[m[2]]; if (!L) return null;
    const o = { b: {}, m: {} }, k = ja ? 0 : 1;
    L.forEach(f => { const [w, i, n] = f.at; if (w === 'b') (o.b[i] = o.b[i] || []).push([n || 0, html(f, k)]); else o.m[i] = (o.m[i] || '') + html(f, k); });
    return o;
  };
})();
