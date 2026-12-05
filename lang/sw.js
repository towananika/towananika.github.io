// とわなアカデミーは /univ/ へ移った（2026-12-05）。/lang/ に残っていた古いサービスワーカーを片づけるためだけのファイル。
// 古い写し（towana-vNN）だけを消す。/univ/ の写し（towana-univ-…）と、端末の記録（localStorage）には触らない
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => /^towana-v\d+$/.test(k)).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
    .then(() => self.clients.matchAll({ type: 'window' }))
    .then(cs => Promise.all(cs.map(c => { const u = new URL(c.url); return c.navigate('/univ/' + u.pathname.replace(/^\/lang\/?/, '') + u.search + u.hash).catch(() => {}); })))
    .then(() => self.registration.unregister()));
});
