// 資料のうち、サーバー（hibiki/worker/notes.js）がオーナーだと確かめた人にだけ出す部分。中身（../enc/*.bin）は AES-GCM の暗号文。
// data-page="list" は入口（続きの一覧）。ほかはページ1枚。オーナーでない人には、ページがない時と同じ表示にする。
// サーバーが使えない時の予備：アドレスの最後に #key を付けると、合言葉で開ける。
{
  const me = document.currentScript, page = me.dataset.page, root = new URL('.', me.src).href, te = new TextEncoder(), K = 'triathlon-notes-key';
  const API = 'https://hibiki-sync.jaykim-can.workers.dev/notes/';
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), un = h => Uint8Array.from(h.match(/../g), x => parseInt(x, 16));
  const realFetch = window.fetch.bind(window), account = import(root + 'account.js');
  const load = async n => { const r = await realFetch(`${root}enc/${n}`, { cache: 'no-cache' }); if (!r.ok) throw Error('net'); return r; };
  const imp = h => crypto.subtle.importKey('raw', un(h), 'AES-GCM', false, ['decrypt']);
  const open = async (key, n) => { const b = new Uint8Array(await (await load(n + '.bin')).arrayBuffer()); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12), additionalData: te.encode(n) }, key, b.subarray(12)); };
  const ask = async (path, body = {}) => (await realFetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + await (await account).token() }, body: JSON.stringify(body) })).json();
  const forget = () => { for (const s of ['sessionStorage', 'localStorage']) try { window[s].removeItem(K); } catch (e) {} };
  const kept = () => { for (const s of ['sessionStorage', 'localStorage']) try { const v = window[s].getItem(K); if (/^[0-9a-f]{64}$/.test(v)) return v; } catch (e) {} };

  const show = async h => {
    const key = await imp(h), text = new TextDecoder().decode(await open(key, page));
    if (page === 'list') { document.getElementById('more').innerHTML = text; return; }
    const { html, files } = JSON.parse(text);
    // 中のページが使う音や動画は、読む時に1つずつ復号して渡す
    window.__notes = { hook() {
      window.fetch = async (u, o) => files[u] ? new Response(await open(key, files[u])) : realFetch(u, o);
      const fill = async a => {
        try { a.src = URL.createObjectURL(new Blob([await open(key, files[a.dataset.src])], { type: a.matches('video') ? 'video/mp4' : 'audio/mpeg' })); return true; }
        catch (e) { a.insertAdjacentText('afterend', '読みこめませんでした。開き直してください。'); }
      };
      document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-src]').forEach(a => {
        if (a.matches('video')) { // 動画は重いので、押した時だけ読む
          const b = document.createElement('button'); b.type = 'button'; b.textContent = '動画を読みこんで見る'; a.controls = false;
          b.onclick = async () => { b.disabled = true; b.textContent = '読みこんでいます'; if (await fill(a)) { a.controls = true; a.play().catch(() => {}); } b.remove(); };
          a.after(b); return;
        }
        new IntersectionObserver(async (es, io) => { // 音は、近くまで来た時に読む
          if (es.some(e => e.isIntersecting)) { io.disconnect(); fill(a); }
        }, { rootMargin: '400px' }).observe(a);
      }));
    } };
    const at = location.hash; document.open(); document.write(html); document.close();
    (await account).mount();
    if (at) document.getElementById(decodeURIComponent(at.slice(1)))?.scrollIntoView();
  };

  const say = t => { const s = document.getElementById('s'); if (s) s.textContent = t; };
  const none = () => { if (page !== 'list') { document.querySelector('h1').textContent = 'ページが見つかりません'; say('アドレスがまちがっているか、なくなったページです。'); } };
  // 合言葉の欄。オーナーの最初の1回（鍵がまだサーバーにない時）と、予備の時だけ出す
  const form = why => {
    if (page === 'list') { document.getElementById('more').innerHTML = `<p>${why}<a href="world/">ここで合言葉を入れてください。</a></p>`; return; }
    document.querySelector('h1').textContent = '合言葉を入れてください'; say(why);
    const f = document.createElement('form');
    f.innerHTML = '<label for="k">合言葉</label><input id="k" type="password" autocomplete="current-password" autocapitalize="off" spellcheck="false" required><label class="c"><input id="see" type="checkbox"> 文字を見せる</label><button>開く</button>';
    document.querySelector('main').append(f);
    const k = f.querySelector('#k'), b = f.querySelector('button'); f.querySelector('#see').onchange = e => { k.type = e.target.checked ? 'text' : 'password'; };
    f.onsubmit = async e => {
      e.preventDefault(); b.disabled = true; say('開いています');
      try {
        const pass = k.value.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]/g, ''), conf = await (await load('salt.json')).json();
        const base = await crypto.subtle.importKey('raw', te.encode(pass), 'PBKDF2', false, ['deriveBits']);
        const h = hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: un(conf.salt), iterations: conf.iter }, base, 256));
        await show(h);
        // 本当に開けた鍵だけを、オーナーの分としてサーバーに置く（オーナーでなければサーバーが断る）
        try { if (await (await account).user() && (await ask('put', { key: h })).ok) sessionStorage.setItem(K, h); } catch (e) {}
      } catch (x) { b.disabled = false; say(x.name === 'OperationError' ? '合言葉がちがいます。' : '読みこめませんでした。電波を確かめて、もう一度押してください。'); }
    };
  };

  (async () => {
    if (!window.crypto?.subtle) return none();
    if (location.hash === '#key' && page !== 'list') return form('');
    let h = kept(), shown = false;
    if (h) try { await show(h); shown = true; } catch (e) { if (e.name === 'OperationError') forget(); }
    try {
      // 前に開けた端末でも、今もオーナーとしてログインしているかを毎回確かめる
      const o = await (await account).user() ? await ask('key') : { error: 'login' };
      if (o.key) {
        if (!shown || o.key !== h) try { if (!shown) await show(o.key); sessionStorage.setItem(K, o.key); } catch (e) { if (e.name !== 'OperationError') throw e; form('合言葉が変わりました。新しい合言葉を1回だけ入れてください。'); }
      } else if (o.error === 'none') {
        if (shown) await ask('put', { key: h }); else form('オーナーとしてログインできています。最初の1回だけ合言葉が要ります。次からは、ログインだけで開きます。');
      } else if (o.error === 'login' || o.error === 'forbidden') { forget(); if (shown) location.reload(); else none(); }
      else if (!shown) none();
    } catch (e) { if (!shown) none(); }
  })();
}
