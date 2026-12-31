// 投稿管理の画像（全プロジェクト共通。2026-12-09 remitech「やりやすいのでやっていいよ」）
// デザイナーがその日の投稿画像を投稿管理（/remitech/plan/）に入れる → 予約する人（Claude もブラウザだけで）がそこから取って
// Typefully・Slack に貼る。PC の操作や GitHub の一時ブランチを使わないため。公開リポジトリには画像を置かない（KV だけ）。
// 権限は投稿管理（/posts）と同じ：読める人は見る・取る、書ける人は入れる・消す。
//   POST /posts-img { op:'list', project, name:'x-2026-12' } → { items: { '2026-12-15': { at, by, size, type, w, h, file } } }
//   POST /posts-img?project=nacha&sns=x&date=2026-12-15&file=15-4.png&w=1920&h=1080（本文は画像そのもの）→ 入れる・入れかえる
//   POST /posts-img { op:'delete', project, sns, date } → 消す
//   POST /posts-img { op:'link', project, sns, date } → { url }（1時間だけ使えるリンク。ログインなし・どのサイトからも取れる）
//   GET  /posts-img?project=nacha&sns=x&date=2026-12-15（Authorization つき）→ 画像そのもの
//   GET  /posts-img?t=<リンクの合言葉>                                     → 画像そのもの（Access-Control-Allow-Origin: *）
// 置き場は KV（1件 25MB まで）。原寸のまま、1枚 15MB まで。鍵は pimg:<project>:<sns>-<YYYY-MM>:<YYYY-MM-DD>
const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX = 15_000_000;
const LINK_SEC = 3600;
const UP_SEC = 900;
const okSns = (s) => typeof s === 'string' && /^[a-z]{1,8}$/.test(s);
const okDate = (d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d);
const keyOf = (p, sns, date) => `pimg:${p}:${sns}-${date.slice(0, 7)}:${date}`;

// ---- 1日に何枚も（候補1〜20。2026-12-29 remitech「投稿するイメージまでアップして見せる」）----
// 一覧は軽い画像、押したら原寸。前からある「1日1枚」（n なし）の画像は 0 番として扱う（2026-12-29 remitech「複数のイメージをアップできるように」「一つまたは複数枚を選択」「それは確定イメージである」）。
//   POST /posts-img?…&date=2027-01-01&n=2&file=1-2.png&w=&h=（本文は原寸）→ 入れる・入れかえる（つぎに軽い画像も送ると一覧に出る）
//   POST /posts-img?…&n=2&th=1&size=<原寸のバイト数>&w=&h=&file=（本文は軽い画像。400KB まで）
//   POST /posts-img { op:'pick', project, sns, date, n, tent } → 投稿する1枚を選ぶ（n:0 で取り消し。tent:true は仮の採用＝あとで選び直す印）
//   POST /posts-img { op:'pick', …, ns:[3,1], tent } → 何枚でも選ぶ。並びが投稿の順。[] は「どれも選ばない」。0 は1日1枚の画像
//   POST /posts-img { op:'pick', …, ns, tent, bad:[2] } → bad はバツ（使わない画像の印。消さない。2026-12-30 remitech）。書かなければ前のまま。list は bads { 日付: [n…] }
//   GET  /posts-img?…&n=2（原寸）、&n=2&th=1（軽い画像）
//   op:'list' は cands { 日付: { n: 説明 } } と picks { 日付: 1枚目の n }、sels { 日付: [n…] }（選んだ全部、投稿の順）、tents { 日付: true }（仮の採用）も返す。n なしの link・GET は、選んだ1枚 → 1日1枚の画像 の順にさがす
//   POST /posts-img { op:'uplink', project, sns, month, hash } → { sec }（書ける人だけ。15分だけの「入れる専用」の合言葉を認める。合言葉は送る側が作り、ここには SHA-256 だけ渡す＝画面から合言葉を取り出さない。2026-12-29 remitech「PC使わず、ブラウザで完結できるように」）
//   POST /posts-img?u=<合言葉>&project=&sns=&date=&n=（本文は画像）→ その月の、まだない番号に入れるだけ。見る・選ぶ・消す・入れかえるはできない
// 原寸は自動では消さない（2026-12-29 remitech「投稿してから１ヶ月は保管するように」）。画面が、入れる時に画素が同じ WebP（約3分の2）にしてから送る。
//   POST /posts-img?…&n=&pack=1&at=<いまの原寸の at>（本文は画素が同じ WebP）→ もうある原寸を軽い形に置きかえる（書ける人だけ。画面が元と同じか確かめてから送る。前の期限も外れる）
//   POST /posts-img { op:'store', project } → { bytes, cap, limit, near, olds:[{sns,date,n,size}], keeps:[…] }（使っている量と、30日より前の日の「選ばなかった画像」olds、まだ強い圧縮をしていない「選んだ画像」keeps。消すのは人が押したときだけ）
// 合計が CAP に近づいたら新しい画像を断る（507 full）。原寸と軽い画像の出し入れは imgStore だけを通る
// 鍵は 原寸 pimg:…:<日付>:<n>、軽い画像 pimgs:…:<日付>:<n>、選んだ印 pimgp:…:<日付>
const THUMB_MAX = 400_000;
const LIMIT = 1_000_000_000;   // KV の無料枠（アカウント全体）
const CAP = 800_000_000;
const NEAR = 600_000_000;   // ここから画面に「残りが少ない」を出す（R2 には移さない。2026-12-29 remitech「まずはR2なしで」）
const SMALL_AVG = 60_000;
// 画像の置き場（KV）。出し入れはここだけを通る
const imgStore = (kv) => ({
  get: (key) => kv.getWithMetadata(key, 'arrayBuffer'),
  meta: async (key) => { const v = await kv.getWithMetadata(key, 'stream'); if (!v || !v.value) return null; try { await v.value.cancel(); } catch {} return v.metadata || {}; },
  put: (key, buf, metadata) => { touched(key); return kv.put(key, buf, { metadata }); },
  del: (key) => { touched(key); return kv.delete(key); },
  list: (prefix) => listAll(kv, prefix),
});
// 予約管理に出す、日ごとの画像の状態（op:'states'。2026-12-30 remitech「予約管理と投稿管理を連動する」「全部罰になったらイメージ必要、確定されたらGO」）。
// ok＝確定、tmp＝仮か未選択、no＝全部バツ（画像が1枚もない日は出さない）。KV の一覧は無料枠で1日1000回なので30分おぼえる。
// 書いた直後の一覧は1分ほど古いことがあるので、最後に書いてから90秒はおぼえない
const STATES = new Map(), WROTE = new Map();
const touched = (key) => { const p = String(key).split(':')[1]; STATES.delete(p); WROTE.set(p, Date.now()); };
async function dayStates(kv, p) {
  const hit = STATES.get(p); if (hit && hit.kv === kv && Date.now() - hit.at < 1800_000) return hit.days;
  const at = Date.now(), st = imgStore(kv), [full, small, picked] = await Promise.all(['pimg', 'pimgs', 'pimgp'].map((k) => st.list(`${k}:${p}:`)));
  const have = {}, days = {}, add = (k, n) => { const m = /^([a-z]{1,8}-\d{4}-\d{2}):(\d{4}-\d{2}-\d{2})(?::(\d+))?$/.exec(k); if (m && (n === undefined || !m[3])) ((have[m[1]] ||= {})[m[2]] ||= []).push(n === undefined ? +(m[3] || 0) : n); };
  for (const [k] of full) add(k, 0);
  for (const [k] of small) add(k);
  const pick = Object.fromEntries(picked);
  for (const [name, ds] of Object.entries(have)) for (const [d, ns] of Object.entries(ds)) {
    const m = pick[`${name}:${d}`], bad = (m && m.bad) || [], sel = (m ? m.ns || (m.n ? [m.n] : []) : ns.includes(0) ? [0] : []).filter((n) => ns.includes(n) && !bad.includes(n));
    (days[name] ||= {})[d] = !ns.some((n) => !bad.includes(n)) ? 'no' : sel.length && !(m && m.tent) ? 'ok' : 'tmp';
  }
  if (at - (WROTE.get(p) || 0) > 90_000) STATES.set(p, { kv, at, days });
  return days;
}
// 使っている量（動画の一時置き場もふくむ）。KV の一覧は無料枠で1日1000回なので30分おぼえる
let USED = null;
async function usedBytes(kv, projects, fresh) {
  if (!fresh && USED && USED.kv === kv && Date.now() - USED.at < 1800_000) return USED.bytes;
  const st = imgStore(kv), [full, small, vids] = await Promise.all([st.list('pimg:'), st.list('pimgs:'), Promise.all(projects.map((p) => vMeta(kv, p)))]);
  const sum = (a, f) => a.reduce((t, x) => t + (f(x) || 0), 0);
  USED = { kv, at: Date.now(), bytes: sum(full, (x) => x[1].size) + sum(small, (x) => x[1].tb || SMALL_AVG) + sum(vids, (m) => m && m.size) };
  return USED.bytes;
}
const NMAX = 20;
const numN = (x) => (x === null || x === undefined ? null : /^(\d|1\d|20)$/.test(String(x)) ? +x : NaN);
// 中身が WebP なら名前も .webp に（一覧の file は、入れた時の名前のまま）
const realName = (m) => { const f = String(m.file || 'image.png'); return m.type === 'image/webp' ? f.replace(/\.png$/i, '').replace(/(\.webp)?$/i, '.webp') : f; };
// 選んだ番号の並び。鍵がなければ null（まだ選んでいない）。中身は "3,1"、どれも選ばないは "-"
const readPick = (t) => (t ? String(t).split(',').filter((x) => /^\d+$/.test(x)).map(Number) : null);
const smallKey = (p, sns, date, n) => keyOf(p, sns, date).replace(/^pimg:/, 'pimgs:') + ':' + n;
const pickKey = (p, sns, date) => keyOf(p, sns, date).replace(/^pimg:/, 'pimgp:');
const fullKey = (p, sns, date, n) => keyOf(p, sns, date) + (n ? ':' + n : '');
// n なしで聞かれたとき、どれを出すか（選んだ1枚目 → 1日1枚の画像。どれも選ばないなら null）
async function pickedKey(kv, p, sns, date, n) {
  if (n !== null) return fullKey(p, sns, date, n);
  const ns = readPick(await kv.get(pickKey(p, sns, date)));
  return ns ? (ns.length ? fullKey(p, sns, date, ns[0]) : null) : fullKey(p, sns, date, 0);
}
async function listAll(kv, prefix) {
  const out = []; let cursor;
  do { const page = await kv.list({ prefix, cursor }); out.push(...page.keys); cursor = page.list_complete ? null : page.cursor; } while (cursor);
  return out.map((k) => [k.name.slice(prefix.length), k.metadata || {}]);
}

export { listAll, keyOf, fullKey, smallKey, pickKey, readPick };   // 共有リンク（posts-shares.mjs）も同じ鍵で読む

// ---- 動画の一時置き場（2026-12-09 remitech「動画一つを一時に保管するもの」）----
// プロジェクトごとに動画1本だけ。新しく入れると前のは消える。3日で自動で消える（KV の期限）。
// デザイナーが入れる → Claude がブラウザだけで TikTok などのアップロード画面に入れる（PC の操作をしないため）。
//   POST /posts-img?project=nacha&slot=video&file=a.mp4&w=1080&h=1920&dur=21.5（本文は動画そのもの）→ 入れる・入れかえる
//   POST /posts-img { op:'vinfo', project } → { item: { at, by, size, type, file, w, h, dur } | null, write }
//   POST /posts-img { op:'vlink', project } → { url }（1時間だけ使えるリンク。ログインなし・どのサイトからも取れる）
//   POST /posts-img { op:'vdel', project } → 消す
//   GET  /posts-img?v=<リンクの合言葉> → 動画そのもの（Access-Control-Allow-Origin: *）
// KV は1件 25MB までなので、20MB ずつに分けて置く。鍵は pvid:<project>（中身の説明）と pvid:<project>:<id>:<番号>
const VTYPES = ['video/mp4', 'video/quicktime', 'video/webm'];
const VMAX = 95_000_000;
const VCHUNK = 20_000_000;
const VTTL = 3 * 86400;
const vMetaKey = (p) => `pvid:${p}`;
const vPartKey = (p, id, i) => `pvid:${p}:${id}:${i}`;
const hex = (n) => [...crypto.getRandomValues(new Uint8Array(n))].map((x) => x.toString(16).padStart(2, '0')).join('');
async function vMeta(kv, p) { const t = await kv.get(vMetaKey(p)); if (!t) return null; try { return JSON.parse(typeof t === 'string' ? t : new TextDecoder().decode(t)); } catch { return null; } }
// 本文を少しずつ読み、20MB たまるごとに KV へ（全部をメモリに持たない）
async function vStore(kv, p, id, body) {
  const reader = body.getReader();
  let parts = [], n = 0, idx = 0, total = 0;
  const flush = async (final) => {
    while (n >= VCHUNK || (final && n > 0)) {
      const take = Math.min(VCHUNK, n), out = new Uint8Array(take);
      let o = 0;
      while (o < take) {
        const x = parts[0], need = take - o;
        if (x.byteLength <= need) { out.set(x, o); o += x.byteLength; parts.shift(); }
        else { out.set(x.subarray(0, need), o); parts[0] = x.subarray(need); o += need; }
      }
      n -= take;
      await kv.put(vPartKey(p, id, idx++), out, { expirationTtl: VTTL });
    }
  };
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > VMAX) { try { await reader.cancel(); } catch {} for (let i = 0; i < idx; i++) await kv.delete(vPartKey(p, id, i)); return null; }
    parts.push(value); n += value.byteLength;
    if (n >= VCHUNK) await flush(false);
  }
  await flush(true);
  return { chunks: idx, size: total };
}
async function vDrop(kv, p, m) { if (m && m.id) for (let i = 0; i < (m.chunks || 0); i++) await kv.delete(vPartKey(p, m.id, i)); }

// who = { id, canRead(p), canWrite(p) } | null。status は who が無いときの 401/403
export async function postsImages(kv, who, status, request, origin, respond, cors, projects) {
  const send = (body, st = 200) => respond(body, st, origin, { 'Cache-Control': 'no-store' });
  const url = new URL(request.url);
  if (!kv) return send({ error: 'none' }, 503);
  const st = imgStore(kv);

  // 1時間リンク（ログインなし）。Typefully・Slack のページの中から取れるように、どこからでも読める
  if (request.method === 'GET' && url.searchParams.has('t')) {
    const t = url.searchParams.get('t') || '';
    const open = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' };
    if (!/^[0-9a-f]{48}$/.test(t)) return new Response('bad', { status: 400, headers: open });
    const k = await kv.get('pimgl:' + t);
    const v = k ? await st.get(k) : null;
    if (!v || !v.value) return new Response('not-found', { status: 404, headers: open });
    const m = v.metadata || {};
    return new Response(v.value, { status: 200, headers: Object.assign({ 'Content-Type': m.type || 'image/png', 'Content-Disposition': `inline; filename="${realName(m).replace(/[^\w.-]/g, '_')}"` }, open) });
  }

  // 動画の1時間リンク（ログインなし）
  if (request.method === 'GET' && url.searchParams.has('v')) {
    const t = url.searchParams.get('v') || '';
    const open = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' };
    if (!/^[0-9a-f]{48}$/.test(t)) return new Response('bad', { status: 400, headers: open });
    const p = await kv.get('pvidl:' + t);
    const m = p ? await vMeta(kv, p) : null;
    if (!m || !m.id || !m.chunks) return new Response('not-found', { status: 404, headers: open });
    let i = 0;
    const stream = new ReadableStream({
      async pull(ctrl) {
        if (i >= m.chunks) { ctrl.close(); return; }
        const b = await kv.get(vPartKey(p, m.id, i++), 'arrayBuffer');
        if (!b) { ctrl.error(new Error('gone')); return; }
        ctrl.enqueue(new Uint8Array(b));
      },
    });
    return new Response(stream, { status: 200, headers: Object.assign({ 'Content-Type': m.type || 'video/mp4', 'Content-Length': String(m.size || 0), 'Content-Disposition': `inline; filename="${String(m.file || 'video.mp4').replace(/[^\w.-]/g, '_')}"` }, open) });
  }

  // 入れる専用の合言葉（ログインなし）。決まった月の、まだない候補の番号だけ
  const up = url.searchParams.get('u');
  if (up !== null) {
    const q = url.searchParams, ct = (request.headers.get('Content-Type') || '').split(';')[0].trim();
    if (request.method !== 'POST' || !TYPES.includes(ct) || !/^[0-9a-f]{48}$/.test(up)) return send({ error: 'bad-key' }, 400);
    const date = q.get('date'), n = numN(q.get('n'));
    if (!okDate(date) || !n) return send({ error: 'bad-key' }, 400);
    const hash = [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(up)))].map((x) => x.toString(16).padStart(2, '0')).join('');
    if ((await kv.get('pimgu:' + hash)) !== `${q.get('project')}:${q.get('sns')}-${date.slice(0, 7)}`) return send({ error: 'login' }, 401);
    if (await st.meta(smallKey(q.get('project'), q.get('sns'), date, n))) return send({ error: 'exists' }, 409);
    who = { id: 'uplink', canRead: () => false, canWrite: (p) => p === q.get('project') };
  }

  if (!who) return send({ error: status === 401 ? 'login' : 'member' }, status);
  const isProj = (p) => typeof p === 'string' && projects.includes(p);

  if (request.method === 'GET') {
    const p = url.searchParams.get('project'), sns = url.searchParams.get('sns'), date = url.searchParams.get('date');
    if (!isProj(p) || !okSns(sns) || !okDate(date)) return send({ error: 'bad-key' }, 400);
    if (!who.canRead(p)) return send({ error: 'member' }, 403);
    const n = numN(url.searchParams.get('n')), th = url.searchParams.has('th');
    if (Number.isNaN(n) || (th && !n)) return send({ error: 'bad-key' }, 400);
    const key = th ? smallKey(p, sns, date, n) : await pickedKey(kv, p, sns, date, n);
    const v = key ? await st.get(key) : null;
    if (!v || !v.value) return send({ error: 'not-found' }, 404);
    return new Response(v.value, { status: 200, headers: Object.assign({ 'Content-Type': (v.metadata && (th ? v.metadata.thType : v.metadata.type)) || 'image/png', 'Cache-Control': 'private, no-store' }, cors(origin)) });
  }
  if (request.method !== 'POST') return send({ error: 'method' }, 405);

  const ct = (request.headers.get('Content-Type') || '').split(';')[0].trim();
  if (VTYPES.includes(ct)) {   // 動画そのものを送ってきたとき（一時置き場）
    const q = url.searchParams, p = q.get('project');
    if (!isProj(p) || q.get('slot') !== 'video') return send({ error: 'bad-key' }, 400);
    if (!who.canWrite(p)) return send({ error: 'admin' }, 403);
    if (+(request.headers.get('Content-Length') || 0) > VMAX) return send({ error: 'too-large' }, 413);
    if (!request.body) return send({ error: 'empty' }, 400);
    const id = hex(8), got = await vStore(kv, p, id, request.body);
    if (!got) return send({ error: 'too-large' }, 413);
    if (!got.size) return send({ error: 'empty' }, 400);
    const num = (x) => { const n = parseInt(x, 10); return n > 0 && n < 100000 ? n : 0; };
    const dur = Math.round((parseFloat(q.get('dur')) || 0) * 10) / 10;
    const old = await vMeta(kv, p);
    const meta = { id, chunks: got.chunks, at: new Date().toISOString(), by: String(who.id).slice(0, 40), size: got.size, type: ct, w: num(q.get('w')), h: num(q.get('h')), dur: dur > 0 && dur < 36000 ? dur : 0, file: String(q.get('file') || '').slice(0, 80) };
    await kv.put(vMetaKey(p), JSON.stringify(meta), { expirationTtl: VTTL });
    if (old && old.id !== id) await vDrop(kv, p, old);
    const { id: _i, chunks: _c, ...item } = meta;
    return send({ ok: true, item });
  }
  if (TYPES.includes(ct)) {   // 画像そのものを送ってきたとき
    const q = url.searchParams, p = q.get('project'), sns = q.get('sns'), date = q.get('date');
    if (!isProj(p) || !okSns(sns) || !okDate(date)) return send({ error: 'bad-key' }, 400);
    if (!who.canWrite(p)) return send({ error: 'admin' }, 403);
    const n = numN(q.get('n')), th = q.has('th'), pack = q.has('pack') && up === null;
    if (Number.isNaN(n) || (n === 0 && !pack) || (th && (!n || pack))) return send({ error: 'bad-key' }, 400);
    const MAXB = th ? THUMB_MAX : MAX;
    if (+(request.headers.get('Content-Length') || 0) > MAXB) return send({ error: 'too-large' }, 413);
    const buf = await request.arrayBuffer();
    if (!buf.byteLength || buf.byteLength > MAXB) return send({ error: 'too-large' }, 413);
    if (pack) {   // もうある原寸を、画素が同じ軽い形に置きかえる（大きくなるもの・途中で入れかわったものは断る）
      const key = fullKey(p, sns, date, n), old = await st.meta(key);
      const seen = n ? ((await st.meta(smallKey(p, sns, date, n))) || {}).at : old && old.at;   // 一覧に出ている at（候補は軽い画像のほう）
      if (!old) return send({ error: 'not-found' }, 404);
      // pack=2 は強い圧縮（見た目はほぼ同じだが元には戻せない）。投稿から30日たった画像だけ。画面で人が押したときに送る
      const strong = q.get('pack') === '2'; if (strong && date > new Date(Date.now() - 30 * 86400_000).toISOString().slice(0, 10)) return send({ error: 'too-new' }, 409);
      const isWebp = ct === 'image/webp' && new TextDecoder('latin1').decode(buf.slice(8, 12)) === 'WEBP', vp8l = isWebp && ct === 'image/webp' && new TextDecoder('latin1').decode(buf.slice(8, 4096)).includes('VP8L');
      if (!(strong ? isWebp && !old.strong : vp8l && old.type === 'image/png') || !seen || q.get('at') !== seen || buf.byteLength >= old.size) return send({ error: 'conflict' }, 409);
      const meta = { ...old, size: buf.byteLength, type: ct, was: old.was || old.size, ...(strong ? { strong: true } : {}) };
      await st.put(key, buf, meta);
      if (n) { const k2 = smallKey(p, sns, date, n), sm = await st.get(k2); if (sm && sm.value) { const { until, ...m2 } = sm.metadata || {}; await st.put(k2, sm.value, { ...m2, size: meta.size, type: ct, tb: sm.value.byteLength, ...(strong ? { strong: true } : {}) }); } }
      if (USED) USED.bytes += meta.size - old.size;
      return send({ ok: true, date, n: n || 0, item: meta });
    }
    if (await usedBytes(kv, projects) + buf.byteLength > CAP) return send({ error: 'full' }, 507);
    const num = (x, max = 100000) => { const v = parseInt(x, 10); return v > 0 && v < max ? v : 0; };
    const meta = { at: new Date().toISOString(), by: String(who.id).slice(0, 40), size: buf.byteLength, type: ct, w: num(q.get('w')), h: num(q.get('h')), file: String(q.get('file') || '').slice(0, 80) };
    if (th) {
      Object.assign(meta, { size: num(q.get('size'), MAX + 1), type: TYPES.includes(q.get('type')) ? q.get('type') : 'image/png', thType: ct, tb: buf.byteLength });
      await st.put(smallKey(p, sns, date, n), buf, meta); if (USED) USED.bytes += buf.byteLength;
      return send({ ok: true, date, n, item: meta });
    }
    await st.put(fullKey(p, sns, date, n), buf, meta); if (USED) USED.bytes += buf.byteLength;
    return send({ ok: true, date, item: meta });
  }

  const raw = await request.text();
  if (raw.length > 2000) return send({ error: 'too-large' }, 413);
  let b; try { b = JSON.parse(raw); } catch { return send({ error: 'bad-json' }, 400); }
  if (!b || !isProj(b.project)) return send({ error: 'project' }, 400);
  const p = b.project;
  if (!who.canRead(p)) return send({ error: 'member' }, 403);
  if (b.op === 'vinfo' || b.op === 'vlink' || b.op === 'vdel') {
    const m = await vMeta(kv, p);
    if (b.op === 'vinfo') {
      if (!m) return send({ item: null, write: who.canWrite(p) });
      const { id: _i, chunks: _c, ...item } = m;
      return send({ item, write: who.canWrite(p), until: new Date(Date.parse(m.at) + VTTL * 1000).toISOString() });
    }
    if (b.op === 'vdel') {
      if (!who.canWrite(p)) return send({ error: 'admin' }, 403);
      if (m) { await kv.delete(vMetaKey(p)); await vDrop(kv, p, m); }
      return send({ ok: true });
    }
    if (!m) return send({ error: 'not-found' }, 404);
    const t = hex(24);
    await kv.put('pvidl:' + t, p, { expirationTtl: LINK_SEC });
    return send({ url: url.origin + '/posts-img?v=' + t, sec: LINK_SEC, file: m.file || '', size: m.size, type: m.type });
  }
  if (b.op === 'list') {
    const name = typeof b.name === 'string' ? b.name : '';
    if (!/^[a-z]{1,8}-\d{4}-\d{2}$/.test(name)) return send({ error: 'bad-name' }, 400);
    const items = {}, cands = {}, picks = {}, sels = {}, tents = {}, bads = {}, tail = `:${p}:${name}:`;
    const [full, small, picked] = await Promise.all(['pimg', 'pimgs', 'pimgp'].map((k) => st.list(k + tail)));
    for (const [k, m] of full) if (okDate(k)) items[k] = m;
    for (const [k, m] of small) (cands[k.slice(0, 10)] ||= {})[k.slice(11)] = m;
    for (const [k, m] of picked) { sels[k] = m.ns || (m.n ? [m.n] : []); if (sels[k].length) picks[k] = sels[k][0]; if (m.tent) tents[k] = true; if (m.bad && m.bad.length) bads[k] = m.bad; }
    let near; if (who.canWrite(p)) { const u = await usedBytes(kv, projects); if (u > NEAR) near = { bytes: u, cap: CAP }; }
    return send({ items, cands, picks, sels, tents, bads, write: who.canWrite(p), near });
  }
  if (b.op === 'states') return send({ days: await dayStates(kv, p) });
  if (b.op === 'store') {
    if (!who.canWrite(p)) return send({ error: 'admin' }, 403);
    const cut = new Date(Date.now() - 30 * 86400_000).toISOString().slice(0, 10), split = (k) => { const m = /^([a-z]{1,8})-\d{4}-\d{2}:(\d{4}-\d{2}-\d{2})(?::(\d+))?$/.exec(k); return m && { sns: m[1], date: m[2], n: +(m[3] || 0) }; };
    const [bytes, full, picked] = await Promise.all([usedBytes(kv, projects, true), st.list(`pimg:${p}:`), listAll(kv, `pimgp:${p}:`)]);
    const sel = Object.fromEntries(picked.map(([k, m]) => [k, m.ns || (m.n ? [m.n] : [])]));
    // 何も選んでいない日は、どれを投稿したか分からないので出さない
    const old = full.map(([k, m]) => ({ ...split(k), size: m.size || 0, w: m.w, h: m.h, at: m.at, file: m.file, type: m.type, strong: m.strong })).filter((x) => x.date && x.date <= cut), pk = (x) => sel[`${x.sns}-${x.date.slice(0, 7)}:${x.date}`];
    const olds = old.filter((x) => { const s = pk(x); return s && s.length && !s.includes(x.n); }), keeps = old.filter((x) => { const s = pk(x); return !x.strong && x.type !== 'image/gif' && (s ? s.includes(x.n) : x.n === 0); });
    return send({ bytes, cap: CAP, limit: LIMIT, near: bytes > NEAR, olds, keeps });
  }
  if (b.op === 'uplink') {
    if (!who.canWrite(p)) return send({ error: 'admin' }, 403);
    if (!okSns(b.sns) || !/^\d{4}-\d{2}$/.test(String(b.month)) || !/^[0-9a-f]{64}$/.test(String(b.hash))) return send({ error: 'bad-key' }, 400);
    await kv.put('pimgu:' + b.hash, `${p}:${b.sns}-${b.month}`, { expirationTtl: UP_SEC });
    return send({ ok: true, sec: UP_SEC });
  }
  if (!okSns(b.sns) || !okDate(b.date)) return send({ error: 'bad-key' }, 400);
  const n = numN(b.n || null);
  if (Number.isNaN(n)) return send({ error: 'bad-key' }, 400);
  if (b.op === 'pick') {
    if (!who.canWrite(p)) return send({ error: 'admin' }, 403);
    touched(pickKey(p, b.sns, b.date));
    if (b.ns === undefined && !n) { await kv.delete(pickKey(p, b.sns, b.date)); return send({ ok: true, n: 0 }); }
    const ns = b.ns === undefined ? [n] : b.ns;
    if (!Array.isArray(ns) || ns.length > NMAX + 1 || new Set(ns).size !== ns.length || !ns.every((x) => Number.isInteger(x) && x >= 0 && x <= NMAX)) return send({ error: 'bad-key' }, 400);
    if (b.bad !== undefined && (!Array.isArray(b.bad) || b.bad.length > NMAX + 1 || new Set(b.bad).size !== b.bad.length || !b.bad.every((x) => Number.isInteger(x) && x >= 0 && x <= NMAX))) return send({ error: 'bad-key' }, 400);
    const have = await Promise.all(ns.map((x) => st.meta(x ? smallKey(p, b.sns, b.date, x) : keyOf(p, b.sns, b.date))));
    if (have.some((x) => !x)) return send({ error: 'not-found' }, 404);
    const tent = b.tent === true && ns.length > 0;
    const was = b.bad === undefined ? ((await kv.getWithMetadata(pickKey(p, b.sns, b.date))) || {}).metadata : null;
    const bad = (b.bad || (was && was.bad) || []).filter((x) => !ns.includes(x));   // 選んだ画像はバツにしない
    await kv.put(pickKey(p, b.sns, b.date), ns.join(',') || '-', { metadata: { ns, ...(tent ? { tent: true } : {}), ...(bad.length ? { bad } : {}) } });
    return send({ ok: true, n: ns.length ? ns[0] : 0, ns, tent, bad });
  }
  if (b.op === 'link') {
    const key = await pickedKey(kv, p, b.sns, b.date, n);
    const meta = key ? await st.meta(key) : null;
    if (!meta) return send({ error: 'not-found' }, 404);
    const t = [...crypto.getRandomValues(new Uint8Array(24))].map((x) => x.toString(16).padStart(2, '0')).join('');
    await kv.put('pimgl:' + t, key, { expirationTtl: LINK_SEC });
    return send({ url: url.origin + '/posts-img?t=' + t, sec: LINK_SEC, file: meta.file ? realName(meta) : '', type: meta.type });
  }
  if (b.op === 'delete') {
    if (!who.canWrite(p)) return send({ error: 'admin' }, 403);
    await st.del(fullKey(p, b.sns, b.date, n));
    if (n) await st.del(smallKey(p, b.sns, b.date, n));
    USED = null;
    const old = await kv.getWithMetadata(pickKey(p, b.sns, b.date)), ns = readPick(old && old.value);
    const om = (old && old.metadata) || {}, bad = (om.bad || []).filter((x) => x !== (n || 0));
    if (ns && (ns.includes(n || 0) || bad.length !== (om.bad || []).length)) {   // 消した番号を、選んだ中とバツから外す（ほかは残す）
      const left = ns.filter((x) => x !== (n || 0));
      if (left.length || bad.length) await kv.put(pickKey(p, b.sns, b.date), left.join(',') || '-', { metadata: { ns: left, ...(om.tent && left.length ? { tent: true } : {}), ...(bad.length ? { bad } : {}) } });
      else await kv.delete(pickKey(p, b.sns, b.date));
    }
    return send({ ok: true });
  }
  return send({ error: 'op' }, 400);
}
