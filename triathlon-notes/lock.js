// 合言葉のページを開く。中身（../enc/*.bin）は AES-GCM の暗号文で、鍵は合言葉から PBKDF2 で作る。
{
  const page = document.currentScript.dataset.page, $ = i => document.getElementById(i), te = new TextEncoder(), K = 'triathlon-notes-key';
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), un = h => Uint8Array.from(h.match(/../g), x => parseInt(x, 16));
  const say = t => { $('s').textContent = t; };
  const store = f => { for (const s of ['sessionStorage', 'localStorage']) try { const v = f(window[s]); if (v) return v; } catch (e) {} };
  const realFetch = window.fetch.bind(window);
  const load = async n => { const r = await realFetch(`../enc/${n}`, { cache: 'no-cache' }); if (!r.ok) throw Error('net'); return r; };
  const imp = raw => crypto.subtle.importKey('raw', raw, 'AES-GCM', false, ['decrypt']);
  const open = async (key, n) => { const b = new Uint8Array(await (await load(n + '.bin')).arrayBuffer()); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12), additionalData: te.encode(n) }, key, b.subarray(12)); };
  const show = async key => {
    const { html, files } = JSON.parse(new TextDecoder().decode(await open(key, page)));
    // 中のページが使う音などは、読む時に1つずつ復号して渡す
    window.__notes = { hook() {
      window.fetch = async (u, o) => files[u] ? new Response(await open(key, files[u])) : realFetch(u, o);
      document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-src]').forEach(a => new IntersectionObserver(async (es, io) => {
        if (!es.some(e => e.isIntersecting)) return;
        io.disconnect(); // 音は大きいので、近くまで来た時に読む
        try { a.src = URL.createObjectURL(new Blob([await open(key, files[a.dataset.src])], { type: 'audio/mpeg' })); } catch (e) { a.insertAdjacentText('afterend', '音を読みこめませんでした。開き直してください。'); }
      }, { rootMargin: '400px' }).observe(a)));
    } };
    const at = location.hash; document.open(); document.write(html); document.close();
    if (at) document.getElementById(decodeURIComponent(at.slice(1)))?.scrollIntoView();
  };
  $('show').onchange = e => { $('k').type = e.target.checked ? 'text' : 'password'; };
  $('f').onsubmit = async e => {
    e.preventDefault(); const b = $('f').querySelector('button'); b.disabled = true; say('開いています');
    try {
      const pass = $('k').value.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]/g, ''), conf = await (await load('salt.json')).json();
      const base = await crypto.subtle.importKey('raw', te.encode(pass), 'PBKDF2', false, ['deriveBits']);
      const raw = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: un(conf.salt), iterations: conf.iter }, base, 256);
      const keep = $('keep').checked; await show(await imp(raw));
      try { (keep ? localStorage : sessionStorage).setItem(K, hex(raw)); } catch (e) {}
    } catch (x) { b.disabled = false; say(x.name === 'OperationError' ? '合言葉がちがいます。' : '読みこめませんでした。電波を確かめて、もう一度押してください。'); }
  };
  if (!window.crypto?.subtle) say('このブラウザでは開けません。httpsのアドレスで開いてください。');
  else { const h = store(s => s.getItem(K)); if (h) imp(un(h)).then(show).catch(x => { if (x.name === 'OperationError') store(s => s.removeItem(K)); }); }
}
