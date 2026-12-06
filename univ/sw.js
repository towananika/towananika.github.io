// とわな大学のサービスワーカー（2026-12-03 ひびき「PC・モバイル両方で使えるウェブに」）
// ホーム画面に追加でき、電波がない時も開ける。いつもはネットを先に見る（更新がすぐ届く）。ネットがない時だけ、この端末に置いた写しを出す。
// 置くのはこのサイトのファイルだけ（記録や名前は置かない）。ほかのサイト（ログイン用の Google など）には触らない
const CACHE = 'towana-univ-v152';
const CORE = ['./', './index.html', './boot.js', './learn/', './dept/', './about/', './about/philosophy/', './about/mission/', './about/values/', './about/promises/', './about/identity/', './about/calendar/', './academics/', './academics/hum/', './academics/soc/', './academics/nat/', './academics/eng/', './academics/gen/', './academics/degrees/', './academics/requirements/', './academics/soon/', './admissions/', './admissions/apply/', './life/', './life/students/', './life/tools/', './life/rules/', './news/', './style.css', './app.js', './ui.js', './sync.js', './data/en.js', './data/c-eng120.js', './data/ed/vocab-2027-01.js', './data/la.js', './data/la-ja.js', './data/c-psy101.js', './data/c-la101.js', './data/c-hum100.js', './data/c-eco101.js', './data/c-sci101.js', './data/c-his101.js', './data/c-la105.js', './data/c-lin110.js', './data/c-eco120.js', './data/c-sta110.js', './data/c-lit110.js', './data/c-eco130.js', './data/c-eco210.js', './data/c-eco210-more.js', './data/c-eco220.js', './data/c-eco220-more.js', './data/c-eco310.js', './data/c-eco310-more.js', './data/depts.js', './data/c-phi101.js', './data/c-ai101.js', './data/c-kor101.js', './data/c-kor105.js', './data/c-kor130.js', './data/c-kor215.js', './data/c-kor250.js', './data/c-kor340.js', './data/c-jpn101.js', './data/c-jpn105.js', './data/c-jpn130.js', './data/c-jpn215.js', './data/c-jpn250.js', './data/c-jpn340.js', './data/c-chn101.js', './data/c-chn105.js', './data/c-chn135.js', './data/c-chn215.js', './data/c-chn250.js', './data/c-chn340.js', './data/c-bio110.js', './data/c-soc110.js', './data/c-ant110.js', './data/en-words.js', './data/en-ipa.js', './data/en-roots.js', './data/en-random.js', './data/zh.js', './data/nen.js',
  './logo.svg', './seal.svg', './fonts/source-serif-4.woff2', './fonts/noto.css', './fonts/noto/serif-ja-125.woff2', './fonts/noto/serif-ko-126.woff2', './fonts/noto/serif-zh-127.woff2', './manifest.webmanifest', './icons/icon-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(new URL('./', self.registration.scope).pathname)) return;
  e.respondWith(fetch(req).then(res => {
    if (res.ok && res.type === 'basic') { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error()))));
});
