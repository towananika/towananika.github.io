// 投稿分析の計算（見た目なし）。2026-12-18 remitech「Aで。」（X だけ自動で集める）
// 元の数は ../../../post_stats.json（tools/post_stats.py が毎日 07:17・19:17 KST に入れる）。
// 点数の重みは採用済みのアルゴリズム基準（X 公開コード xai-org/x-algorithm 2026：いいね0.5・返信5・引用5。
// リポスト・保存は公開の重みが見つからないので仮に1）。比べるのは投稿から48時間の数（48時間より古い投稿はおすすめから外れる）。
// 画像は分析しない（2026-12-17 remitech「イメージはむずいので、投稿するテキストで改善すべきところを分析」）。画像の気づきは制作担当へのメモだけ。

export const WEIGHTS = { r: 5, q: 5, rp: 1, b: 1, l: 0.5 };
export const MIN_N = 4;          // 特徴の片方の本数がこれ未満なら「まだ少ない」
export const DIFF = 1.3;         // 中央値がこれ倍以上ちがえば「差あり」

export const score = (m) => m ? Math.round((Object.entries(WEIGHTS).reduce((s, [k, w]) => s + (m[k] || 0) * w, 0)) * 10) / 10 : 0;
export const eng = (m) => m ? (m.l || 0) + (m.r || 0) + (m.rp || 0) + (m.q || 0) : 0;

// 比べる数：48時間の数があればそれ、なければ今の数（まだ48時間たっていない＝young）
export function metric(p) {
  if (p.h48) return { m: p.h48, young: false, late: !!p.h48.late };
  return { m: p.now || null, young: true, late: false };
}

export function median(a) {
  const s = a.filter((x) => Number.isFinite(x)).sort((x, y) => x - y);
  if (!s.length) return 0;
  const i = s.length >> 1;
  return s.length % 2 ? s[i] : (s[i - 1] + s[i]) / 2;
}

const URL_RE = /https?:\/\/\S+/g;
const TAG_RE = /(^|\s)[#$][\p{L}\p{N}_]+/gu;
const EMOJI_RE = /\p{Extended_Pictographic}/gu;
// 返信・保存・共有を誘う言葉（英語・日本語・韓国語）
const CTA_RE = /\b(reply|comment|tell (me|us)|share|tag (a|your)|which (one|do)|(do|would|will|did|have) you|what('s| is| do| would) your|drop (a|your)|let (me|us) know|save (this|it)|vote)\b|コメント|教えて|どっち|どれ|シェア|保存して|댓글|알려|공유|저장/i;

export function bodyOf(text) {
  return String(text || '').replace(URL_RE, ' ').replace(TAG_RE, ' ').replace(/\s+/g, ' ').trim();
}

// 1つの投稿の文の特徴（[グループ, 値]）。値の名前は画面で言葉にする
export function features(p) {
  const t = String(p.text || '');
  const body = bodyOf(t);
  const len = [...body].length;
  const tags = (t.match(TAG_RE) || []).length;
  const emo = (t.match(EMOJI_RE) || []).length;
  const hour = +(String(p.at || '').slice(11, 13) || 0);
  const md = p.media || {};
  const first = t.split('\n')[0];
  const series = first.includes('|') ? first.split('|')[0].replace(EMOJI_RE, '').replace(/\uFE0F/g, '').trim() : '';
  return [
    ['kind', md.video ? 'video' : md.photo ? 'photo' : 'text'],
    ['ask', /[?？]/.test(body) ? 'yes' : 'no'],
    ['cta', CTA_RE.test(body) ? 'yes' : 'no'],
    ['len', len < 80 ? 'short' : len <= 160 ? 'mid' : 'long'],
    ['tags', tags <= 1 ? '0-1' : tags === 2 ? '2' : '3+'],
    ['emoji', emo <= 1 ? '0-1' : emo <= 3 ? '2-3' : '4+'],
    ['link', /https?:\/\//.test(t) ? 'yes' : 'no'],
    ['time', hour >= 5 && hour < 11 ? 'am' : hour >= 11 && hour < 17 ? 'noon' : hour >= 17 && hour < 23 ? 'pm' : 'night'],
    ['series', series ? series.slice(0, 30) : '-'],
  ];
}

// アカウントと期間で絞る（新しい順）
export function select(data, ch, days, nowMs = Date.now()) {
  const from = days ? nowMs / 1000 - days * 86400 : 0;
  return Object.values((data && data.posts) || {})
    .filter((p) => p.ch === ch && (p.ts || 0) >= from)
    .sort((a, b) => b.ts - a.ts);
}

// 1行ずつの形（点・表示・反応率・特徴）
export function rows(posts) {
  return posts.map((p) => {
    const { m, young, late } = metric(p);
    const v = m ? m.v || 0 : 0;
    return { p, m, young, late, score: score(m), views: v, rate: v ? eng(m) / v : 0, feats: features(p) };
  });
}

// 特徴ごとの比べ（48時間たった投稿だけ）
export function compare(rs) {
  const done = rs.filter((r) => !r.young && r.m);
  const all = median(done.map((r) => r.score));
  const groups = {};
  for (const r of done) for (const [g, v] of r.feats) ((groups[g] ||= {})[v] ||= []).push(r);
  const out = [];
  for (const [g, vals] of Object.entries(groups)) {
    for (const [v, list] of Object.entries(vals)) {
      const med = median(list.map((r) => r.score));
      out.push({ g, v, n: list.length, med, views: median(list.map((r) => r.views)), ratio: all ? med / all : (med ? Infinity : 1), rest: done.length - list.length });
    }
  }
  out.sort((a, b) => a.g.localeCompare(b.g) || b.n - a.n);
  return { n: done.length, med: all, items: out };
}

// 差がはっきりした特徴（両方の本数が MIN_N 以上）。2つしかない値のグループ（あり/なし など）は片方だけ出す
export function findings(cmp) {
  const byG = {};
  for (const it of cmp.items) (byG[it.g] ||= []).push(it);
  const out = [];
  for (const [g, list] of Object.entries(byG)) {
    if (g === 'series') continue;  // シリーズは表で見る（文の直し方ではない）
    const ok = list.filter((x) => x.n >= MIN_N && x.rest >= MIN_N);
    if (list.length === 2 && ok.length === 2) {
      const [a, b] = ok[0].med >= ok[1].med ? ok : [ok[1], ok[0]];
      const r = b.med ? a.med / b.med : (a.med ? Infinity : 1);
      if (r >= DIFF) out.push({ g, better: a.v, worse: b.v, ratio: r, n: [a.n, b.n] });
      continue;
    }
    for (const x of ok) {
      if (x.ratio >= DIFF) out.push({ g, better: x.v, worse: null, ratio: x.ratio, n: [x.n, x.rest] });
      else if (x.ratio && x.ratio <= 1 / DIFF) out.push({ g, better: null, worse: x.v, ratio: 1 / x.ratio, n: [x.n, x.rest] });
    }
  }
  return out.sort((a, b) => b.ratio - a.ratio);
}

// 上位・下位（48時間たったもの）
export function topBottom(rs, k = 3) {
  const done = rs.filter((r) => !r.young && r.m).sort((a, b) => b.score - a.score || b.views - a.views);
  return { top: done.slice(0, k), bottom: done.length > k ? done.slice(-k).reverse() : [] };
}

const md = (at) => `${+String(at).slice(5, 7)}/${+String(at).slice(8, 10)}`;
const oneLine = (t, n = 90) => { const s = String(t || '').replace(/\s+/g, ' ').trim(); return [...s].length > n ? [...s].slice(0, n).join('') + '…' : s; };
const nums = (r) => `点${r.score}・表示${r.views}・♡${r.m.l || 0}・返信${r.m.r || 0}・RP${r.m.rp || 0}・引用${r.m.q || 0}・保存${r.m.b || 0}`;

// AI が下書きを作るときに読む形（チャット・Claude にそのまま貼れる）。labels(g,v) は特徴の言葉
export function draftBrief({ name, days, rs, cmp, finds, checklist, labels }) {
  const { top, bottom } = topBottom(rs, 5);
  const L = [];
  L.push(`【投稿分析 ${name}（X）直近${days || '全'}日・48時間たった投稿 ${cmp.n}本・点の中央値 ${cmp.med}】`);
  L.push('点＝返信×5＋引用×5＋リポスト×1＋保存×1＋いいね×0.5（投稿から48時間の数）');
  L.push('', '■ 反応がよかった投稿（手本）');
  top.forEach((r) => L.push(`- ${md(r.p.at)} ${nums(r)}\n  ${oneLine(r.p.text, 200)}`));
  if (bottom.length) { L.push('', '■ 反応が低かった投稿'); bottom.forEach((r) => L.push(`- ${md(r.p.at)} ${nums(r)}\n  ${oneLine(r.p.text, 200)}`)); }
  L.push('', '■ 文の特徴で分かったこと');
  if (finds.length) finds.forEach((f) => L.push(`- ${labels(f.g, f.better, f.worse)}（${f.ratio === Infinity ? '大きな差' : f.ratio.toFixed(1) + '倍'}、${f.n[0]}本と${f.n[1]}本）`));
  else L.push(`- まだはっきりした差はない（特徴ごとに${MIN_N}本以上たまると出る）`);
  L.push('', '■ 書くときの点検表（採用済みのアルゴリズム基準）');
  checklist.forEach((c) => L.push('- ' + c));
  L.push('', '■ お願い', '上の手本と点検表に合わせて、次の投稿文を2〜3案。各案に「どの点検項目を満たすか」と予想の点を一言。NACHAのトークン・コインの話やタグ（#Memecoin #Pionex など）は入れない。公開前に人が確認する。');
  return L.join('\n');
}

// 制作担当へのメモ（画像は分析しない。反応のよい・低い投稿の画像を並べるだけ）
export function designMemo({ name, rs, from, to }) {
  const inRange = rs.filter((r) => r.p.img && (!from || r.p.at.slice(0, 10) >= from) && (!to || r.p.at.slice(0, 10) <= to));
  const { top, bottom } = topBottom(inRange, 3);
  const L = [`【制作メモ ${name} X ${from ? md(from) : ''}〜${to ? md(to) : ''}】`];
  if (!top.length) { L.push('この期間に48時間たった画像・動画の投稿がありません。'); return { text: L.join('\n'), top, bottom }; }
  L.push('反応がよかった画像・動画:');
  top.forEach((r) => L.push(`・${md(r.p.at)} 点${r.score}・表示${r.views} ${r.p.url}`));
  if (bottom.length) { L.push('反応が低かった画像・動画:'); bottom.forEach((r) => L.push(`・${md(r.p.at)} 点${r.score}・表示${r.views} ${r.p.url}`)); }
  L.push('（数は投稿から48時間。文や時間帯の影響もあるので、画像だけの評価ではありません）');
  return { text: L.join('\n'), top, bottom };
}
