// いいね・フォローした相手が反応を返してくれたか（見た目なし。テスト tests/react-core.test.mjs）
// 2026-12-28 本人「良い子の数より、良いねバックまたは良い反応、コメント、フォローしてくれるなどアクションをくれればいい。それが優先」
// 「日本語コンテンツが多いけど、それが反応がいいからなのか」→ 相手の言語・見つけ方ごとに、反応が返る率を比べる
import { plusDays, settled, whyNums, rxCount } from './odds-core.js?v=21';

export const RX_WIN = 7;   // いいね・フォローした日から何日以内の反応を数えるか
export const LANGS = ['ja', 'en', 'ko', 'zh', 'other'];
export const VIAS = ['tag', 'rec', 'notif', 'search', 'rel'];   // タグ／おすすめ／通知／検索／ほかの人のフォロワー・返信欄
const keyOf = (a) => String(a || '').trim().replace(/^@/, '').toLowerCase();
const today0 = () => new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10);

// 相手の言語・見つけ方。記録（lg・via）がなければ、タグ・メモ・判断から見た目安。分からなければ ''
export function langOf(it) {
  if (LANGS.includes(it?.lg)) return it.lg;
  const w = String(it?.why || ''), t = String(it?.tag || '').replace(/おすすめ|等/g, '');
  if (/日本語|日本の|日本人/.test(w) || /[\u3040-\u30ff\u4e00-\u9fff]/.test(t)) return 'ja';
  if (/韓国/.test(w) || /[\uac00-\ud7af]/.test(t)) return 'ko';
  return (it?.rs || []).includes('en') || /英語|English/i.test(w) ? 'en' : '';
}
export function viaOf(it) {
  if (VIAS.includes(it?.via)) return it.via;
  const t = String(it?.tag || '');
  if ((it?.rs || []).some((k) => ['notif', 'nlike', 'ntalk', 'nshare'].includes(k)) || t === 'notif') return 'notif';
  return /おすすめ/.test(t) ? 'rec' : t ? 'tag' : '';
}
export function cleanWho(it) {
  return { ...(LANGS.includes(it.lg) ? { lg: it.lg } : {}), ...(VIAS.includes(it.via) ? { via: it.via } : {}) };
}

// 通知を読んだ期間 seen = [[いつの分から, 読んだ日], …]。from から to までを、すき間なく読んだか
// 1日ずつ入れた記録（[18日,18日]・[19日,19日]）も続きとみなす（2026-12-29）
// 読んでいない日があると「反応なし」とは言えないので、その人は率に入れない
export function covered(seen, from, to) {
  let cur = '';
  for (const [f, d] of [...(seen || [])].sort((a, b) => (a[0] < b[0] ? -1 : 1))) { if (f > (cur ? plusDays(cur, 1) : from)) break; if (d > cur) cur = d; }
  return !!cur && cur >= to;
}
export function addSeen(seen, from, day) {
  const s = (seen || []).filter(([f, d]) => !(f === from && d === day));
  return s.concat([[from, day]]).sort((a, b) => (a[1] < b[1] ? -1 : 1));
}

// 反応の種類：いいね返し／コメント（返信・引用・コメント）／拡散（リポスト・シェア）
const TALK = ['reply', 'quote', 'comment'], SHARE = ['repost', 'share'];
export function rxKinds(rx, from, to) {
  const o = { like: false, talk: false, share: false };
  for (const [d, m] of Object.entries(rx || {})) if (d >= from && d <= to && rxCount(m)) for (const k of Object.keys(m)) o[TALK.includes(k) ? 'talk' : SHARE.includes(k) ? 'share' : 'like'] = true;
  return o;
}

// 1人にまとめる：同じプロジェクト・SNS・相手の記録を1つに。items は { p, ch, date, acct, act, … }、seenOf(p, ch) は読んだ期間
export function people(items, seenOf, today = today0()) {
  const m = new Map();
  for (const x of items) { const k = `${x.p}|${x.ch}|${keyOf(x.acct)}`; if (!m.has(k)) m.set(k, []); m.get(k).push(x); }
  return [...m.values()].map((a) => {
    const g = (f) => a.map(f).find((v) => v !== undefined && v !== null && v !== '');
    const o = { p: a[0].p, ch: a[0].ch, acct: a[0].acct, follow: a.some((x) => x.act !== 'like'), lang: g(langOf) || '', via: g(viaOf) || '', tags: [...new Set(a.flatMap((x) => String(x.tag || '').replace(/#/g, '').split(/[\s/、,]+/)).filter((t) => t && !/^(等|notif|おすすめ)$/.test(t)))],
      tf: g((x) => x.tf ?? whyNums(x.why).tf) ?? null, tg: g((x) => x.tg ?? whyNums(x.why).tg) ?? null,
      fchk: a.some((x) => settled(x, today)), fb: a.some((x) => settled(x, today) && x.res.fb), rchk: false, like: false, talk: false, share: false,
      // now＝フォローを返したと分かっている（まだ率に入れる日でない人も）。back＝何か1つでも返してくれたと分かっている
      now: a.some((x) => !!x.res?.fb), back: a.some((x) => { const k = rxKinds(x.rx, x.date, plusDays(x.date, RX_WIN)); return !!(x.res?.fb || x.res?.lb || x.res?.cm || k.like || k.talk || k.share); }) };
    for (const x of a) {
      const end = plusDays(x.date, RX_WIN), man = x.act === 'like' && x.res?.by === 'owner' && settled(x, today);   // 人が結果を選んだ分は、そのまま使う
      if (!man && !(end <= today && covered(seenOf(x.p, x.ch), x.date, end))) continue;
      const k = rxKinds(x.rx, x.date, end);
      o.rchk = true; o.like ||= k.like || (man && !!x.res.lb); o.talk ||= k.talk || (man && !!x.res.cm); o.share ||= k.share;
    }
    o.any = o.rchk && (o.now || o.like || o.talk || o.share);
    // chk＝結果が出た（フォローかお知らせのどちらかを確かめた）、ret＝そのうち返してくれた
    o.chk = o.fchk || o.rchk; o.ret = o.chk && o.back;
    return o;
  });
}
export function reactStats(list) {
  const n = (f) => list.filter(f).length;
  return { n: list.length, fchk: n((x) => x.fchk), fb: n((x) => x.fb), rchk: n((x) => x.rchk), like: n((x) => x.like), talk: n((x) => x.talk), share: n((x) => x.share), any: n((x) => x.any), chk: n((x) => x.chk), ret: n((x) => x.ret), back: n((x) => x.back) };
}
// 比べる分け方：[キー, 人→分け目（配列なら全部に入れる。''は「不明」）]
export const SIZES = ['s', 'm', 'l', 'xl'];
export const sizeOf = (x) => (x.tf === null ? '' : x.tf <= 500 ? 's' : x.tf <= 2000 ? 'm' : x.tf <= 10000 ? 'l' : 'xl');
export const ratioOf = (x) => (x.tf === null || x.tg === null ? '' : x.tg > x.tf ? 'more' : 'less');
export function split(list, fn, order) {
  const m = new Map();
  for (const x of list) for (const k of [fn(x)].flat()) { if (!m.has(k)) m.set(k, []); m.get(k).push(x); }
  const at = (k) => (k === '' ? 99 : order ? order.indexOf(k) : 0);
  return [...m].map(([k, v]) => [k, reactStats(v)]).sort((a, b) => at(a[0]) - at(b[0]) || b[1].n - a[1].n);
}
