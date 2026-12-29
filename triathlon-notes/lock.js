// 資料のページを開く。中身（enc/*.bin）は AES-GCM の暗号文で、サーバー（hibiki/worker/notes.js）が段階を確かめた人にだけ鍵を渡す。
// 鍵は段階ごとにちがう。関係者には、同じアドレスで、関係者用の版（s-- で始まる暗号文）が開く。開けない時は、どのページも「見つかりません」と出す。
// サーバーが使えない時の予備（オーナー）：アドレスの最後に #key を付けると、合言葉で開ける。
{
  const me = document.currentScript, page = me.dataset.page, root = new URL('.', me.src).href, te = new TextEncoder();
  const API = 'https://hibiki-sync.jaykim-can.workers.dev/notes/';
  const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join(''), un = h => Uint8Array.from(h.match(/../g), x => parseInt(x, 16));
  const realFetch = window.fetch.bind(window), account = import(root + 'account.js?v=2');
  // 名前が中身で決まる絵（a か s と20けた）は、端末に取ってある暗号文をそのまま使う。ほかは、変わっていないか毎回たずねる
  const load = async n => {
    const u = `${root}enc/${n}`; let r = null;
    if (/^[ash][0-9a-f]{20}\.bin$/.test(n)) { r = await realFetch(u, { cache: 'force-cache' }); if (!r.ok) r = await realFetch(u, { cache: 'reload' }); }
    r ||= await realFetch(u, { cache: 'no-cache' }); if (!r.ok) throw Error(r.status); return r;
  };
  // ページの暗号文は、鍵を待つ間に先に取る（暗号文なので、だれが取っても読めない）
  const ahead = {}, bytes = n => ahead[n] || load(n + '.bin').then(r => r.arrayBuffer()), early = n => { (ahead[n] ||= load(n + '.bin').then(r => r.arrayBuffer())).catch(() => { delete ahead[n]; }); };
  const imp = h => crypto.subtle.importKey('raw', un(h), 'AES-GCM', false, ['decrypt']);
  const open = async (key, n) => { const b = new Uint8Array(await bytes(n)); return crypto.subtle.decrypt({ name: 'AES-GCM', iv: b.subarray(0, 12), additionalData: te.encode(n) }, key, b.subarray(12)); };
  const tryOpen = async (h, n) => { // 鍵が合わないか、その暗号文がなければ null
    if (!h) return null; const key = await imp(h); try { return { key, buf: await open(key, n) }; } catch (e) { if (e.name === 'OperationError' || e.message === '404') return null; throw e; }
  };
  const ask = async (path, body = {}, t) => (await realFetch(API + path, { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + (t || await (await account).token()) }, body: JSON.stringify(body) })).json();
  // 共通ログインが端末に置いている札を、ログインの部品が動き出す前に読む。{ t: 札（期限が近ければ空）} か null（ログインなし）。
  // これは早く始めるためだけで、札が本物か、どの段階かは、いつもサーバーが確かめる。ログアウトすると札は消える
  const stored = () => new Promise(done => {
    setTimeout(done, 400, null);
    try {
      const q = indexedDB.open('firebaseLocalStorageDb');
      q.onupgradeneeded = () => q.transaction.abort(); // まだ入れ物がない時は、作らない
      q.onerror = q.onblocked = e => { e.preventDefault?.(); done(null); };
      q.onsuccess = () => {
        const d = q.result; if (!d.objectStoreNames.contains('firebaseLocalStorage')) { d.close(); return done(null); }
        const g = d.transaction('firebaseLocalStorage').objectStore('firebaseLocalStorage').getAll();
        g.onerror = () => { d.close(); done(null); };
        g.onsuccess = () => { d.close(); const u = g.result.filter(x => /^firebase:authUser:/.test(x.fbase_key)), k = u.length === 1 && u[0].value?.stsTokenManager; done(k ? { t: k.expirationTime > Date.now() + 60000 ? k.accessToken : '' } : null); };
      };
    } catch (e) { done(null); }
  });
  // 前の版が端末に残した鍵を消す。今は、鍵を端末に残さない
  for (const s of ['sessionStorage', 'localStorage']) try { window[s].removeItem('triathlon-notes-key'); } catch (e) {}

  const TYPE = { mp3: 'audio/mpeg', mp4: 'video/mp4', png: 'image/png', webp: 'image/webp', gif: 'image/gif' };
  const typeOf = (b, f) => { const h = new Uint8Array(b, 0, Math.min(12, b.byteLength)); return h[0] === 82 && h[8] === 87 && h[9] === 69 ? 'image/webp' : TYPE[f.split('#')[0].split('.').pop()] || 'image/jpeg'; }; // 絵は軽い WebP に変えてあることがある
  const show = async ({ key, buf }, keys) => {
    const { html, files } = JSON.parse(new TextDecoder().decode(buf)), urls = {}, byName = { a: keys.admin && await imp(keys.admin), s: keys.member && await imp(keys.member) };
    const part = f => open(byName[files[f][0]] || key, files[f]); // 名前が a で始まる絵は管理者の鍵、s は関係者の鍵で開く
    const url = f => urls[f] ||= part(f).then(b => URL.createObjectURL(new Blob([b], { type: typeOf(b, f) }))).catch(e => { delete urls[f]; throw e; });
    // 中のページが使う絵、音、動画は、近くまで来た時に1つずつ復号して渡す
    window.__notes = { hook() {
      window.fetch = async (u, o) => files[u] ? new Response(await part(u)) : realFetch(u, o);
      const fill = async a => {
        const f = a.dataset.src;
        try { const u = await url(f); if (a.dataset.src === f) a.src = u; return true; }
        catch (e) { if (!a.matches('img')) a.insertAdjacentText('afterend', '読みこめませんでした。開き直してください。'); }
      };
      // 絵がまだない時は高さが0で、切りぬきの外に出ることがあるので、入れている箱のほうを見張る
      const wait = new Map(), near = new IntersectionObserver(es => { for (const e of es) if (e.isIntersecting) { near.unobserve(e.target); wait.get(e.target)?.forEach(fill); wait.delete(e.target); } }, { rootMargin: '600px' });
      const take = a => {
        if (!files[a.dataset.src]) return;
        if (a.matches('video')) { // 動画は重いので、押した時だけ読む
          const b = document.createElement('button'); b.type = 'button'; b.textContent = '動画を読みこんで見る'; a.controls = false;
          b.onclick = async () => { b.disabled = true; b.textContent = '読みこんでいます'; if (await fill(a)) { a.controls = true; a.play().catch(() => {}); } b.remove(); };
          a.after(b); return;
        }
        const box = a.parentElement; if (!box) return; // まだページに入っていない
        if (wait.has(box)) wait.get(box).add(a); else wait.set(box, new Set([a]));
        near.unobserve(box); near.observe(box);
      };
      new MutationObserver(ms => { for (const m of ms) if (m.type === 'attributes') take(m.target); else for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.matches('[data-src]')) take(n); n.querySelectorAll('[data-src]').forEach(take); } })
        .observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['data-src'] });
    } };
    const at = location.hash; document.open(); document.write(html); document.close();
    account.then(a => a.mount()).catch(() => {});
    if (at) document.getElementById(decodeURIComponent(at.slice(1)))?.scrollIntoView();
    // 一覧の場所（#more）があるページには、オーナーの時だけ続きの一覧を足す
    { const more = document.getElementById('more'), l = more && await tryOpen(keys.owner, 'list'); if (l) more.innerHTML = new TextDecoder().decode(l.buf); }
  };

  const say = (t, h) => { document.querySelector('h1').textContent = h; document.getElementById('s').textContent = t; };
  const none = async user => {
    if (user) return say('アドレスがちがうか、このアカウントでは見られないページです。', 'ページが見つかりません');
    say('このページは、決まった人だけが見られます。ログインしてください。', 'ログインが要ります');
    const b = document.createElement('button'); b.type = 'button'; b.textContent = 'ログインする'; b.onclick = (await account).login; document.querySelector('main').append(b);
  };
  // オーナーの鍵から、管理者と関係者の鍵を取り出す
  const both = async h => { const k = await tryOpen(h, 'k'); return k ? { owner: h, admin: hex(k.buf), member: hex((await tryOpen(h, 'k2')).buf) } : null; };
  const start = async keys => { for (const [h, n] of keys.admin || keys.owner ? [[keys.admin, page], [keys.owner, page]] : [[keys.member, 's--' + page]]) { const o = await tryOpen(h, n); if (o) { await show(o, keys); return true; } } return false; };
  // 合言葉の欄の結果だけを、保安の記録に知らせる。入れた言葉は送らない
  const tell = r => { realFetch(API.replace('notes/', 'watch/form'), { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ r }) }).catch(() => {}); };
  // 合言葉の欄。オーナーの最初の1回（鍵がまだサーバーにない時）と、予備の時だけ出す
  const form = why => {
    say(why, '合言葉を入れてください');
    const f = document.createElement('form');
    f.innerHTML = '<label for="k">合言葉</label><input id="k" type="password" autocomplete="current-password" autocapitalize="off" spellcheck="false" required><label class="c"><input id="see" type="checkbox"> 文字を見せる</label><button>開く</button>';
    document.querySelector('main').append(f);
    const k = f.querySelector('#k'), b = f.querySelector('button'), msg = t => { document.getElementById('s').textContent = t; }; f.querySelector('#see').onchange = e => { k.type = e.target.checked ? 'text' : 'password'; };
    f.onsubmit = async e => {
      e.preventDefault(); b.disabled = true; msg('開いています');
      try {
        const pass = k.value.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]/g, ''), conf = await (await load('salt.json')).json();
        const base = await crypto.subtle.importKey('raw', te.encode(pass), 'PBKDF2', false, ['deriveBits']);
        const h = hex(await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: un(conf.salt), iterations: conf.iter }, base, 256)), keys = await both(h);
        if (!keys) for (let i = 0; i < (conf.q || 0); i++) { const k = await tryOpen(h, 'q' + i), o = k && await tryOpen(hex(k.buf), 't--' + page); if (o) { tell('box'); return await show(o, {}); } }
        if (!keys) { tell('miss'); b.disabled = false; return msg('合言葉がちがいます。'); }
        await start(keys); await give(keys, {}).catch(() => {});
      } catch (x) { b.disabled = false; msg('読みこめませんでした。電波を確かめて、もう一度押してください。'); }
    };
  };
  // 本当に開けた鍵を、サーバーに置く（オーナーでなければサーバーが断る）
  const give = async (keys, had) => { if (await (await account).user()) for (const n of ['owner', 'admin', 'member']) if (keys[n] !== had[n]) await ask('put', { key: keys[n], for: n }); };

  (async () => {
    if (!window.crypto?.subtle) return say('このブラウザーでは開けません。新しいブラウザーで開いてください。', 'ページを開けません');
    if (location.hash === '#key') return form('');
    let user;
    try {
      const st = await stored();
      if (st) early(page);
      if (st?.t) { // 札が生きていれば、ログインの部品を待たずに、サーバーに確かめてもらう
        const o = await ask('keys', {}, st.t).catch(() => null);
        if (o?.level === 'owner' && /^(home|dept--.*)$/.test(page)) early('list');
        if (o?.level && (o.level !== 'owner' || o.keys.owner && o.keys.admin && o.keys.member) && await start(o.keys)) {
          if (o.level === 'owner') both(o.keys.owner).then(k => k && give(k, o.keys)).catch(() => {}); // 鍵を作り直したあとは、ここで新しい鍵が置かれる
          return;
        }
      }
      user = await (await account).user(); if (!user) return none();
      const o = await ask('keys');
      if (o.level === 'owner') {
        const keys = await both(o.keys.owner);
        if (!keys) return form(o.keys.owner ? '合言葉が変わりました。新しい合言葉を1回だけ入れてください。' : 'オーナーとしてログインできています。最初の1回だけ合言葉が要ります。次からは、ログインだけで開きます。');
        await start(keys); return await give(keys, o.keys).catch(() => {});
      }
      if (o.level && await start(o.keys)) return;
      if (o.level || o.error === 'forbidden') return none(user);
      throw Error('server');
    } catch (e) { if (document.querySelector('main.lock')) say('電波を確かめて、開き直してください。', '読みこめませんでした'); }
  })();
}
