// 投稿管理の共有リンク（2026-12-30 remitech「投稿管理は関係者以上から。共有リンクを作って」）
//
// - 1つのリンク＝1つのプロジェクト。ログインなし・見るだけ（書く口はない）。作る・止めるのはオーナーだけ
// - 作り方・期限・取り消しは問い合わせの共有リンク（inquiries.mjs）と同じ。置き場は Durable Object の board:postshares
// - 出すのは、投稿日・時刻・文・リプの文・選んだ画像（仮もふくむ）だけ。メモ・画像プロンプト・選ばなかった案・Drive のリンク・書いた人・画像のファイル名は出さない（sharedDoc・sharedImgs）
//   知らない欄は出さない（出す欄を1つずつ書く）。文書に新しい欄を足しても、ここに書くまで共有には出ない
import { makeShare, shareView } from "./inquiries.mjs";
import { listAll, keyOf, fullKey, smallKey, pickKey, readPick } from "./posts-images.js";

export function makePostShare(b, hash, projects, now = Date.now()) {
  if (!b || !projects.includes(b.project)) return { error: "project" };
  const made = makeShare(b, hash, now);
  return made.error ? made : { share: { ...made.share, project: b.project } };
}
export const postShareView = (v, now = Date.now()) => ({ ...shareView(v, now), project: v.project });

const str = (s, n) => (typeof s === "string" ? s.slice(0, n) : "");
export function sharedDoc(d) {
  return {
    sns: str(d.sns, 8), month: str(d.month, 7),
    days: (Array.isArray(d.days) ? d.days : []).map((x) => ({
      date: str(x.date, 5), theme: str(x.theme, 300), reply: str(x.reply, 5000),
      slots: (Array.isArray(x.slots) ? x.slots : []).map((s) => ({ time: str(s.time, 5), label: str(s.label, 60), en: str(s.en, 10000), ja: str(s.ja, 10000), ko: str(s.ko, 10000), reply: str(s.reply, 5000) })),
    })),
  };
}
const DATE = /^\d{4}-\d{2}-\d{2}$/;
// { 日付: { ns:[番号…（投稿の順）], tent, at } }。選んでいない日は、1日1枚の画像（番号 0）があればそれ
export async function sharedImgs(kv, p, name) {
  const [full, picked] = await Promise.all([listAll(kv, `pimg:${p}:${name}:`), listAll(kv, `pimgp:${p}:${name}:`)]);
  const at = new Map(full.map(([k, m]) => [k, m.at || ""])), out = {}, seen = new Set();
  const key = (d, n) => (n ? d + ":" + n : d);
  for (const [d, m] of picked) {
    if (!DATE.test(d)) continue;
    seen.add(d);
    const ns = (m.ns || (m.n ? [m.n] : [])).filter((n) => at.has(key(d, n)));
    if (ns.length) out[d] = { ns, tent: !!m.tent, at: at.get(key(d, ns[0])) };
  }
  for (const [k, t] of at) if (DATE.test(k) && !seen.has(k)) out[k] = { ns: [0], tent: false, at: t };
  return out;
}
// 画像そのもの。いま選んである番号でなければ null（番号を書きかえて、ほかの案を見ることはできない）
export async function sharedImg(kv, p, sns, date, n, th) {
  const ns = readPick(await kv.get(pickKey(p, sns, date)));
  if (!(ns || [0]).includes(n)) return null;
  const small = th && n > 0, v = await kv.getWithMetadata(small ? smallKey(p, sns, date, n) : n ? fullKey(p, sns, date, n) : keyOf(p, sns, date), "arrayBuffer");
  if (!v || !v.value) return null;
  const m = v.metadata || {};
  return { body: v.value, type: (small ? m.thType : m.type) || "image/png" };
}
