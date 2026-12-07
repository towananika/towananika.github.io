// REEL の予約画像（その日に SNS で予約した画像）を、メンバーだけ見られるように置く（2026-12-07 remitech）。
// 公開リポジトリには画像を置かない。投稿管理（/reel/admin/posts/）から入れて・見る。
//   GET  /reel-img                      → { items: { "X|2026-12-07": { at, size, type }, ... } }
//   GET  /reel-img?pf=X&date=2026-12-07 → 画像そのもの
//   POST /reel-img?pf=X&date=2026-12-07（本文は画像そのもの、Content-Type は画像の形式）で入れる・入れかえる
//   POST /reel-img { op:'delete', pf, date }（JSON）で消す
// 置き場は HubDO のストレージ。画質を落とさないよう原寸のまま置く（2026-12-07 remitech）。1枚 7.5MB まで（ストレージの1件の上限 8MB の内側）。
const PFS = ['X', 'IG'];
const TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX = 7_500_000;
const IDX = 'reel:imgidx';
const dateOK = (d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d);
const keyOf = (pf, date) => `reel:img:${pf}:${date}`;

export async function reelImages(hub, request, origin, respond, cors) {
  const send = (body, status = 200) => respond(body, status, origin, { 'Cache-Control': 'no-store' });
  const session = await hub.session(request);
  if (!session) return send({ error: 'member-required' }, 401);
  if (!(session.user.member || hub.isAdmin(session.user.id))) return send({ error: 'member-required' }, 403);
  const storage = hub.ctx.storage;
  const url = new URL(request.url);
  if (request.method === 'GET') {
    const pf = url.searchParams.get('pf'), date = url.searchParams.get('date');
    if (!pf && !date) return send({ items: (await storage.get(IDX)) || {} });
    if (!PFS.includes(pf) || !dateOK(date)) return send({ error: 'bad-key' }, 400);
    const v = await storage.get(keyOf(pf, date));
    if (!v) return send({ error: 'not-found' }, 404);
    return new Response(v.bytes, { status: 200, headers: Object.assign({ 'Content-Type': v.type, 'Cache-Control': 'private, no-store' }, cors(origin)) });
  }
  if (request.method !== 'POST') return send({ error: 'method' }, 405);
  if (origin && !['https://towananika.github.io', 'http://localhost:8899', 'http://127.0.0.1:8899'].includes(origin)) return send({ error: 'origin' }, 403);
  const ct = (request.headers.get('Content-Type') || '').split(';')[0].trim();
  if (TYPES.includes(ct)) {  // 画像そのものを送ってきたとき
    const pf = url.searchParams.get('pf'), date = url.searchParams.get('date');
    if (!PFS.includes(pf) || !dateOK(date)) return send({ error: 'bad-key' }, 400);
    if (+(request.headers.get('Content-Length') || 0) > MAX) return send({ error: 'too-large' }, 413);
    const buf = await request.arrayBuffer();
    if (!buf.byteLength || buf.byteLength > MAX) return send({ error: 'too-large' }, 413);
    return store(hub, session, pf, date, ct, buf, send);
  }
  const raw = await request.text();
  if (raw.length > 4000) return send({ error: 'too-large' }, 413);
  let b; try { b = JSON.parse(raw); } catch { return send({ error: 'bad-json' }, 400); }
  if (!b || !PFS.includes(b.pf) || !dateOK(b.date)) return send({ error: 'bad-key' }, 400);
  const k = b.pf + '|' + b.date;
  if (b.op === 'delete') {
    await storage.transaction(async (tx) => {
      await tx.delete(keyOf(b.pf, b.date));
      const idx = (await tx.get(IDX)) || {}; delete idx[k]; await tx.put(IDX, idx);
    });
    hub.broadcast('reel-img');
    return send({ ok: true });
  }
  return send({ error: 'bad-op' }, 400);
}
async function store(hub, session, pf, date, type, buf, send) {
  const k = pf + '|' + date, meta = { at: new Date().toISOString(), by: session.user.id, size: buf.byteLength, type };
  await hub.ctx.storage.transaction(async (tx) => {
    await tx.put(keyOf(pf, date), { ...meta, bytes: buf });
    const idx = (await tx.get(IDX)) || {}; idx[k] = { at: meta.at, size: meta.size, type }; await tx.put(IDX, idx);
  });
  hub.broadcast('reel-img');
  return send({ ok: true, item: { key: k, at: meta.at, size: meta.size, type } });
}
