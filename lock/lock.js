// 内側のページを開く。ページの中身は AES-256-GCM の暗号文（<サイト>/enc/*.bin）で、サーバー（hibiki/worker/notes.js の /notes/site）が、
// 共通ログインの札と、そのプロジェクトの役割（会員管理）を確かめた人にだけ、段階に合う鍵を渡す。鍵は端末に残さない。
{
  const me = document.currentScript, { site, n } = me.dataset, te = new TextEncoder(), real = window.fetch.bind(window);
  const API = 'https://hibiki-sync.jaykim-can.workers.dev/notes/site', un = h => Uint8Array.from(h.match(/../g), x => parseInt(x, 16));
  const account = import('/triathlon-notes/account.js?v=2');
  const load = async f => { const r = await real(`/${site}/enc/${f}.bin`, { cache: 'no-cache' }); if (!r.ok) throw Error(r.status); return new Uint8Array(await r.arrayBuffer()); };
  const first = load(n); first.catch(() => {}); // 暗号文なので、鍵を待つ間に先に取ってよい
  const open = async (key, f, b) => { b ||= await load(f); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12), additionalData: te.encode(f) }, key, b.subarray(12)); };
  const say = (h, t) => { document.querySelector('h1').textContent = h; document.getElementById('s').textContent = t; };
  const show = (key, { html, files }) => {
    // ページが読むデータ（json など）は、読む時に復号して渡す
    const at = Object.fromEntries(Object.entries(files).map(([f, x]) => [new URL(f, location.href.split(/[?#]/)[0]).pathname, x]));
    window.fetch = async (u, o) => { const p = new URL(u instanceof Request ? u.url : u, location.href), x = p.origin === location.origin && at[p.pathname]; return x ? new Response(await open(key, x)) : real(u, o); };
    const hash = location.hash; document.open(); document.write(html); document.close();
    if (hash) addEventListener('load', () => document.getElementById(decodeURIComponent(hash.slice(1)))?.scrollIntoView(), { once: true });
  };
  (async () => {
    if (!window.crypto?.subtle) return say('ページを開けません', '新しいブラウザーで開いてください。');
    try {
      const a = await account, user = await a.user();
      if (!user) {
        say('ログインが要ります', 'このページは、決まった人だけが見られます。ログインしてください。');
        const b = document.createElement('button'); b.type = 'button'; b.textContent = 'ログインする'; b.onclick = a.login; document.querySelector('main').append(b); return;
      }
      const r = await real(API, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + await a.token() }, body: JSON.stringify({ site }) }), o = await r.json();
      if (o.error && o.error !== 'forbidden') throw Error(o.error);
      for (const h of Object.values(o.keys || {})) {
        const key = await crypto.subtle.importKey('raw', un(h), 'AES-GCM', false, ['decrypt']);
        let t; try { t = await open(key, n, await first); } catch (e) { if (e.name === 'OperationError') continue; throw e; }
        return show(key, JSON.parse(new TextDecoder().decode(t)));
      }
      say('ページが見つかりません', 'アドレスがちがうか、このアカウントでは見られないページです。');
    } catch (e) { say('読みこめませんでした', '電波を確かめて、開き直してください。'); }
  })();
}
