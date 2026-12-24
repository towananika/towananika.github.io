// フォローしてくれる見込みの計算（見た目なし。テスト tests/follow-odds.test.mjs）
// 2026-12-17 remitech「それらで私達の活動でフォローになってくれる確率を計算、予測ができれば、よりフォローしてくれる効率を高められるはず」
// 「フォローしたとき、どういう判断でフォローしたかを記録する。また、その判断がのちに合ってか、みればいい」
//
// 判断（rs）= フォローしたときの理由のチェック。数（tf 相手のフォロワー・tg 相手のフォロー・age 投稿から何時間）があれば、
// フォロワー＜フォロー・小さめ・投稿が新しい はその数から決める。「同じ相手に2回以上」は記録から自動。
// 返す率は約3%（arXiv 2403.15856）と小さいので、少ない数では はっきりしない。そこで
//   ・全体の率は 3% を30人分まぜて始める（PRIOR）
//   ・判断ごとの率は 全体の率を20人分まぜて ならす（SHRINK）
//   ・幅は Wilson の90%区間、確かめた相手が20人より少ない判断は「まだ分からない」
//   ・見込みは 全体の率に、付いている判断の効き（ならした率と、全員を同じようにならした率の対数オッズの差）を0.7倍して足す（判断どうしが重なる分を割り引く）

// 短い札（sja）は 2〜4字（2026-12-17 remitech カードで「短い言葉(2〜4字)」を選択）。元の言葉は ja、詳細と札の上に出る
export const REASONS = [
  { k: 'notif', ja: '通知から（いいね・返信・フォローをくれた人）', ko: '알림에서(좋아요·답글·팔로우를 준 사람)', sja: '通知', sko: '알림' },
  // 通知の反応の種類（2026-12-17 remitech「通知でこちらに反応した相手は活動的とみなし、見込みのスコアを上げる」「これらすべてはフォローになってくれることのための作業である」）
  // どれかが付くと「通知」と「活発」も付く。見込みはフォローを返す見込みのまま
  { k: 'nlike', ja: '通知：いいね・保存をくれた', ko: '알림: 좋아요·저장을 준', sja: '♡くれた', sko: '♡받음' },
  { k: 'ntalk', ja: '通知：返信・コメント・メンション・引用をくれた', ko: '알림: 답글·댓글·멘션·인용을 준', sja: '声かけ', sko: '말 걸기' },
  { k: 'nshare', ja: '通知：リポスト・シェアをくれた', ko: '알림: 리포스트·공유를 준', sja: '拡散', sko: '확산' },
  { k: 'mutual', ja: '相互フォロー文化（#artmoots・繋がりたい系・プロフに follow back）', ko: '맞팔 문화(#artmoots·연결 태그·프로필에 follow back)', sja: '相互', sko: '맞팔' },
  { k: 'ratio', ja: 'フォロワー＜フォロー（よくフォローする人）', ko: '팔로워<팔로우(팔로우를 많이 하는 사람)', sja: '返し型', sko: '맞팔형', num: true },
  { k: 'small', ja: '小さめ（フォロワー1万以下）', ko: '작은 계정(팔로워 1만 이하)', sja: '1万以下', sko: '1만 이하', num: true },
  { k: 'fresh', ja: '投稿が新しい（48時間以内）', ko: '게시물이 새것(48시간 이내)', sja: '新着', sko: '새 글', num: true },
  { k: 'similar', ja: '似た作風・ジャンル', ko: '비슷한 작풍·장르', sja: '似た絵', sko: '비슷한 그림' },
  { k: 'en', ja: '英語で発信', ko: '영어로 발신', sja: '英語', sko: '영어' },
  { k: 'active', ja: '最近よく投稿している', ko: '최근 자주 게시', sja: '活発', sko: '활발' },
  { k: 'multi', ja: '同じ相手に2回以上（前後7日。記録から自動）', ko: '같은 상대에 2회 이상(앞뒤 7일. 기록에서 자동)', sja: '2回以上', sko: '2회 이상', auto: true },
];
export const OTHER = {
  'act:both': { ja: '先にいいね＋フォロー', ko: '먼저 좋아요+팔로우' },
  'act:follow': { ja: 'フォローだけ', ko: '팔로우만' },
  'act:like': { ja: 'いいねだけ', ko: '좋아요만' },
  'ch:X': { ja: 'X', ko: 'X' },
  'ch:IG': { ja: 'Instagram', ko: 'Instagram' },
};
export const SMALL = 10000, FRESH_H = 48, MULTI_DAYS = 7;
export const PRIOR = { p: 0.03, n: 30 }, SHRINK = 20, MIN_N = 20, DAMP = 0.7, Z = 1.645;
// 答えが集まる前の「最初の効き」（何倍返しやすいと見るか）。答えが20人ほど集まると実際の数に置きかわる（SHRINK と同じ重み）
// こちらに反応してくれた相手は、もうこちらを知っているので返しやすい（似た相手で返す率約3倍 Mosleh ら PNAS 2021、
// X の重み いいね0.5・返信/引用5 xai-org/x-algorithm 2026）。重なる分は DAMP で割り引くので、通知だけ×1.6、＋いいね×1.9、＋拡散×2.2、＋声かけ×2.4 くらいから始まる
export const LIFT = { notif: 2, nlike: 1.25, nshare: 1.5, ntalk: 1.75 };
export const NOTIF_KINDS = ['nlike', 'ntalk', 'nshare'];
const RK = new Set(REASONS.map((r) => r.k));

const keyOf = (a) => String(a || '').trim().replace(/^@/, '').toLowerCase();
const num = (v) => (typeof v === 'number' && Number.isFinite(v) ? v : null);
const clamp = (p) => Math.min(0.999, Math.max(0.001, p));
const logit = (p) => Math.log(clamp(p) / (1 - clamp(p)));
const dayMs = (d) => Date.parse(d + 'T00:00:00Z');

// 記録にしまうときの形（like-log.js の cleanItem から使う）
// 相手の種類（2026-12-23 本人「アカウントで個人とビジネスをわけるのは不要？」→「採用」）：person＝1人の人（作家・ファンなど。絵の依頼を受けていても個人）、biz＝会社・店・団体・メディア・公式。分からなければ入れない
export const KINDS = ['person', 'biz'];
export const kindOf = (it) => (KINDS.includes(it?.kd) ? it.kd : '');
export function cleanJudge(it) {
  const o = {};
  if (kindOf(it)) o.kd = it.kd;
  if (Array.isArray(it.rs)) { const rs = [...new Set(it.rs.map(String))].filter((k) => RK.has(k) && k !== 'multi'); if (rs.length) o.rs = rs; }
  for (const k of ['tf', 'tg']) { const v = it[k] === '' || it[k] === null || it[k] === undefined ? null : Math.round(+it[k]); if (v !== null && Number.isFinite(v) && v >= 0) o[k] = v; }
  const a = it.age === '' || it.age === null || it.age === undefined ? null : Math.round(+it.age * 10) / 10;
  if (a !== null && Number.isFinite(a) && a >= 0 && a <= 100000) o.age = a;
  // est＝記録したときの見込み（%）。あとで実際と比べて、見込みが当たっているかを見る
  const e = it.est === '' || it.est === null || it.est === undefined ? null : Math.round(+it.est * 100) / 100;
  if (e !== null && Number.isFinite(e) && e >= 0 && e <= 100) o.est = e;
  return o;
}

// Wilson の区間（k/n、z=1.645 で90%）
export function wilson(k, n, z = Z) {
  if (!n) return [0, 1];
  const p = k / n, z2 = z * z, d = 1 + z2 / n, c = (p + z2 / (2 * n)) / d, h = (z * Math.sqrt((p * (1 - p)) / n + z2 / (4 * n * n))) / d;
  return [Math.max(0, c - h), Math.min(1, c + h)];
}

// 同じ相手の記録の日付（プロジェクト・SNSごと）。all は いいねも含めた全部の記録 { p, ch, acct, date }
export function histIndex(all) {
  const m = new Map();
  for (const x of all || []) { const k = `${x.p}|${x.ch}|${keyOf(x.acct)}`; if (!m.has(k)) m.set(k, []); m.get(k).push(x.date); }
  return m;
}

// 1人の相手の判断（Set）。数があれば数で決め、なければチェックのまま
// メモ（why）に書いた数も使う（数の欄ができる前の記録は「フォロワー180・フォロー32」とメモにだけある。2026-12-17）
export function whyNums(why) {
  const s = String(why || '');
  const g = (re) => { const m = s.match(re); if (!m) return null; const v = parseFloat(m[1].replace(/,/g, '')) * (m[2] === '万' || m[2] === '만' ? 10000 : /k/i.test(m[2] || '') ? 1000 : 1); return Number.isFinite(v) ? Math.round(v) : null; };
  return { tf: g(/(?:フォロワー|팔로워)\s*([\d.,]+)\s*(万|만|k|K)?/), tg: g(/(?:フォロー|팔로우)\s*([\d.,]+)\s*(万|만|k|K)?/) };
}
export function features(it, hist) {
  const f = new Set((Array.isArray(it.rs) ? it.rs : []).filter((k) => RK.has(k)));
  let tf = num(it.tf), tg = num(it.tg); const age = num(it.age);
  if ((tf === null || tg === null) && it.why) { const w = whyNums(it.why); if (tf === null) tf = w.tf; if (tg === null) tg = w.tg; }
  if (tf !== null && tg !== null) { f.delete('ratio'); if (tf < tg) f.add('ratio'); }
  if (tf !== null) { f.delete('small'); if (tf <= SMALL) f.add('small'); }
  if (age !== null) { f.delete('fresh'); if (age <= FRESH_H) f.add('fresh'); }
  if (NOTIF_KINDS.some((k) => f.has(k))) { f.add('notif'); f.add('active'); }
  f.delete('multi');
  if (hist && it.p && it.date) {
    const t = dayMs(it.date), ds = hist.get(`${it.p}|${it.ch}|${keyOf(it.acct)}`) || [];
    // _new＝まだ記録していない相手（見込みを先に見るとき）。その分を1回足す
    if (ds.filter((d) => Math.abs(dayMs(d) - t) <= MULTI_DAYS * 864e5).length + (it._new ? 1 : 0) >= 2) f.add('multi');
  }
  return f;
}
const allFeats = (it, hist) => { const f = features(it, hist); if (it.act) f.add('act:' + it.act); if (it.ch) f.add('ch:' + it.ch); return f; };

// 判定：few（まだ分からない）・good（効いている）・bad（逆効果）・up（良さそう）・down（よくなさそう）・same（差は小さい）
export function verdict(w, o) {
  if (w.n < MIN_N) return 'few';
  if (o.n >= MIN_N) {
    const [wl, wh] = wilson(w.k, w.n), [ol, oh] = wilson(o.k, o.n);
    if (wl > oh) return 'good';
    if (wh < ol) return 'bad';
  }
  const lift = w.est / Math.max(o.n ? o.est : w.est, 1e-9);
  return lift >= 1.3 ? 'up' : lift <= 0.77 ? 'down' : 'same';
}

// items: フォローした相手（{ p, ch, acct, act, date, res, rs, tf, tg, age }）、all: いいねも含めた全部（同じ相手の回数用）
export function model(items, all) {
  const hist = histIndex(all || items);
  const rowsIn = (items || []).map((x) => ({ x, f: allFeats(x, hist) }));
  const chk = rowsIn.filter((r) => settled(r.x));
  const fb = chk.filter((r) => r.x.res.fb).length;
  const p0 = (fb + PRIOR.p * PRIOR.n) / (chk.length + PRIOR.n);
  const est = (k, n, lift = 1) => (k + SHRINK * Math.min(0.9, p0 * lift)) / (n + SHRINK);
  const stat = (list, lift) => { const k = list.filter((r) => r.x.res.fb).length, n = list.length; return { k, n, est: est(k, n, lift), ci: wilson(k, n) }; };
  const rows = new Map();
  for (const key of [...REASONS.map((r) => r.k), ...Object.keys(OTHER)]) {
    const w = stat(chk.filter((r) => r.f.has(key)), LIFT[key] || 1), o = stat(chk.filter((r) => !r.f.has(key)));
    const used = rowsIn.filter((r) => r.f.has(key)).length;
    rows.set(key, { key, used, ...w, without: o, verdict: verdict(w, o) });
  }
  // 効きは「全員を同じようにならした率」との差で見る（全員に付いている判断は効き0になる）
  return { p0, pAll: est(fb, chk.length), n: chk.length, fb, total: rowsIn.length, rows, hist, trust: trustSet(items || []) };
}

// 見込み（0〜1）と確かさ。it は記録と同じ形（まだ保存していない相手でもよい）
export function predict(m, it) {
  const f = it instanceof Set ? it : allFeats(it, m.hist);
  let z = logit(m.p0);
  const used = [];
  // 答えがまだない判断も、最初の効き（LIFT）があれば足す
  for (const k of f) { const r = m.rows.get(k); if (!r || (!r.n && !LIFT[k])) continue; z += DAMP * (logit(r.est) - logit(m.pAll)); used.push(r); }
  const p = 1 / (1 + Math.exp(-z));
  const minN = Math.min(m.n, ...used.filter((r) => !r.key.startsWith('ch:')).map((r) => r.n));
  return { p, pct: fmtPct(p), sure: minN < MIN_N ? 'low' : minN < 60 ? 'mid' : 'high', used: used.map((r) => r.key), n: minN };
}

// 数字は0.01%単位（2026-12-17 remitech「数字としては０．０１％単位まで、信頼度も０．０１から１００まで」）
export const fmtPct = (p) => (p === null || p === undefined ? null : Math.round(p * 10000) / 100);
// 画面に出すときは丸める（2026-12-17 remitech「ウェブ表示ではその細かいのは見えないから大丈夫かな」）：10%未満は0.1%、それ以上は1%単位。点は整数
export const showPct = (v) => (v === null || v === undefined ? '' : v < 10 ? Math.round(v * 10) / 10 : Math.round(v));
export const showScore = (v) => Math.round(v || 0);

// ---- 予測の信頼度（2026-12-17 remitech「予測システムの信頼度を導入。」） ----
// 予測は2つ：model＝記録したときの見込み（est、この計算）、ai＝見込みがない古い記録のAIの予測（pred）。答え＝14日以内（いいねだけは7日）に返したか（res.fb）
export const SRC = { model: (x) => (typeof x.est === 'number' ? x.est : null), ai: (x) => (typeof x.est !== 'number' && typeof x.pred === 'number' ? x.pred : null) };
export const TRUST_HIGH_N = 60;
const LVN = { low: 0, mid: 1, high: 2 }, LVS = ['low', 'mid', 'high'];
export const minLevel = (...ls) => LVS[Math.min(...ls.filter(Boolean).map((l) => LVN[l]))];
// list の答えが出た相手で、予想（見込みの合計）と実際、見分けの強さ（ブライア・スキル：全員に同じ率を言うより当たっているか）を出す
export function trustOf(list, get = SRC.model) {
  const e = (list || []).filter((x) => settled(x) && get(x) !== null);
  const n = e.length;
  if (!n) return { n: 0, exp: 0, act: 0, avg: null, rate: null, lo: 0, hi: 1, calib: null, skill: null, level: 'low', why: 'none', score: 0.01 };
  const ps = e.map((x) => Math.min(Math.max(get(x) / 100, 0), 1)), ys = e.map((x) => (x.res.fb ? 1 : 0));
  const exp = ps.reduce((a, b) => a + b, 0), act = ys.reduce((a, b) => a + b, 0), avg = exp / n, rate = act / n;
  const [lo, hi] = wilson(act, n);
  const calib = avg < lo ? 'under' : avg > hi ? 'over' : 'ok';
  const brier = ps.reduce((a, p, i) => a + (p - ys[i]) ** 2, 0) / n, b0 = rate * (1 - rate);
  const skill = b0 > 0 ? 1 - brier / b0 : null;
  let level, why;
  if (n < MIN_N) { level = 'low'; why = 'few'; }
  else if (calib !== 'ok') { level = 'low'; why = calib; }
  else if (n >= TRUST_HIGH_N && skill !== null && skill > 0.02) { level = 'high'; why = 'good'; }
  else { level = 'mid'; why = n < TRUST_HIGH_N ? 'some' : 'flat'; }
  const t = { n, exp, act, avg, rate, lo, hi, calib, brier, skill, level, why };
  return { ...t, score: trustScore(t) };
}
export function trustSet(items) {
  const out = {};
  for (const [k, g] of Object.entries(SRC)) {
    const ok = (items || []).filter((x) => x && g(x) !== null);
    out[k] = { all: trustOf(ok, g), X: trustOf(ok.filter((x) => x.ch !== 'IG'), g), IG: trustOf(ok.filter((x) => x.ch === 'IG'), g) };
  }
  return out;
}
// 1人の予測の信頼度：その予測のしくみの信頼度（全体・SNS別）と、使った判断の答えの数（predict の sure）のいちばん低いもの
export function rowTrust(m, x, T = m && m.trust) {
  const src = SRC.model(x) !== null ? 'model' : SRC.ai(x) !== null ? 'ai' : null;
  if (!src || !T) return null;
  const sys = T[src][x.ch === 'IG' ? 'IG' : 'X'];
  const sure = src === 'model' && m ? predict(m, x).sure : null;
  // 全体より高くはしない（全体が「低」なら1人も「低」）
  const sureScore = src === 'model' && m ? Math.max(0.01, Math.round(Math.min(predict(m, x).n / TRUST_HIGH_N, 1) * 10000) / 100) : null;
  const score = Math.min(sys.score, T[src].all.score, ...(sureScore === null ? [] : [sureScore]));
  return { level: minLevel(sys.level, T[src].all.level, sure), src, sys: LVN[T[src].all.level] < LVN[sys.level] ? T[src].all : sys, sure, score, level5: level5(score, TRUST_CUTS) };
}

// ---- 言葉の5段階（2026-12-17 remitech「数字でやって、見込みも信頼度も言葉の５段階はどうだろう」）。計算は数字、一覧は言葉、数字は詳細で ----
export const LV5 = ['vlow', 'low', 'mid', 'high', 'vhigh'];
export const level5 = (v, cuts) => LV5[cuts.filter((c) => v >= c).length];
// 見込み（%）の区切り：見知らぬ相手が返すのは約3%（arXiv 2403.15856）を土台に、3・6・12・25%
export const ODDS_CUTS = [3, 6, 12, 25];
// 信頼度（0.01〜100.00点）の区切り：20点ごと
export const TRUST_CUTS = [20, 40, 60, 80];
// 信頼度の点：答えの人数（60人で満点）×（予想と実際の近さ 6割＋返す人の見分け 4割）
export function trustScore(t) {
  if (!t || !t.n) return 0.01;
  const size = Math.min(t.n / TRUST_HIGH_N, 1);
  const calib = 1 - Math.min(Math.abs(t.avg - t.rate) / Math.max(t.rate, t.avg, 0.01), 1);
  const sk = t.skill === null ? 0.5 : Math.min(Math.max(0.5 + t.skill * 5, 0), 1);
  return Math.max(0.01, Math.round(10000 * size * (0.6 * calib + 0.4 * sk)) / 100);
}

// ---- 答え合わせをまとめて（2026-12-17 remitech「答え合わせの時点が必要かも。毎回ふぉろーしてくれたかなって確認するのは大変だから。でも、フォローリストで確認できるのなら、それはいいかも」） ----
// 2段階で見る（2026-12-23 remitech「折衷案にする。BOTかもしれないフォローには、フォローはしておくが、メモとって。７日後フォロー無けれど優先削除対象」「フォローした日から７日後ね」）
//   UNF_DAYS＝7日：フォローした日から7日後に、返していなければ解除する（解除の判断）
//   FOLLOW_DAYS＝14日：返し率の答え合わせはここで確定（同じ日の「フォローした14日後に確認する」。解除したあとの相手も見る）
// いいねだけの相手は7日のまま（like-log.js の CHECK_DAYS）
export const UNF_DAYS = 7, FOLLOW_DAYS = 14;
export const plusDays = (d, n) => { const t = new Date(d + 'T00:00:00Z'); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };
const today0 = () => new Date(Date.now() + 9 * 36e5).toISOString().slice(0, 10);
// フォローした相手（act follow/both の記録 it、date はフォローした日）がいまどこか
//   'wait' まだ／'day7' 7日の確認／'unf' 返さない→解除／'held' 7日で反応あり→続ける／'final' 14日の答え合わせ／'back' 返した／'react' 返さないが反応あり
export function folStage(it, today = today0(), date = it.date) {
  if (it.res) return it.res.fb ? 'back' : it.res.lb ? 'react' : 'unf';
  if (date <= plusDays(today, -FOLLOW_DAYS)) return 'final';
  if (it.w7) return it.w7.react ? 'held' : 'unf';
  return date <= plusDays(today, -UNF_DAYS) ? 'day7' : 'wait';
}
export const needCheck = (it, today, date) => ['day7', 'final'].includes(folStage(it, today, date));
// 確かめた結果（back：true＝返した、'react'＝反応だけ、false＝どちらもない）を、記録の形にする
//   返した → res（14日前に分かった分は early に14日の日付。率にはその日から数える。先に「返した」だけ数えると率が高く出るため）
//   返していない → 14日前なら w7（7日の確認）、14日からは res（確定）
export function dayResult(it, back, today = today0(), date = it.date) {
  const end = plusDays(date, FOLLOW_DAYS), early = end > today;
  if (back === true) return { res: { fb: true, lb: false, ...(early ? { early: end } : {}) } };
  if (!early) return { res: { fb: false, lb: back === 'react' || !!it.w7?.react } };
  if (back !== 'react' && date > plusDays(today, -UNF_DAYS)) return null;   // 7日たつ前に「返さない」は決めない
  return { w7: back === 'react' ? { react: true } : {} };
}
// 率に数えてよい答えか（early は14日の日が来てから）
export const settled = (x, today = today0()) => !!x?.res && !(x.res.early && x.res.early > today);
// BOTかもしれない相手（フォロー管理の記録 e）：フォローは続けて、フォローした日から7日後に相手のフォローがまだあるかを見る。なければ優先して解除
//   'wait' まだ／'due' 7日たった／'cut' フォローがない→優先解除／'kept' フォローがある（または反応あり）→続ける／null 対象外（以前からの相手・点検ずみ・解除しない印・解除済み）
// 最優先解除（2026-12-23 本人「長期的にフォローしていたが、フォローバックなかったものを最優先解除と指定する」）：top＝解除する予定の日
// null＝印なし・もう外した・解除しない相手・返してくれた相手、'wait'＝予定の日の前、'now'＝解除する
export function topStage(e, today = today0()) {
  if (!e || !e.top || e.state === 'gone' || e.keep || e.mutual === true || e.fy?.ok) return null;
  return today < e.top ? 'wait' : 'now';
}
export function botStage(e, today = today0()) {
  if (!e || e.bot !== true || e.from === 'old' || e.keep || e.state === 'gone') return null;
  if (e.fy) return e.state === 'cand' ? 'cut' : 'kept';
  if (e.last || !e.since) return null;
  return e.since <= plusDays(today, -UNF_DAYS) ? 'due' : 'wait';
}
// IG でフォローバックした相手のスコア（2026-12-24 本人「全員基本フォローバックする。時間をおいて、彼らの活動を確認し、運営するアカウントにいい影響になるかをスコアリング。
// 活動がないとか、悪い影響になるアカウントは解除候補にいれ、７日間、改善が見当たらないとき、解除とする」）。SCORE_FROM からの相手に使う
//   フォローバック → SCORE_DAYS 日後に採点 → SCORE_OK 点以上は続ける（180日後にまた採点）／未満は解除候補 → GRACE_DAYS 日後にもう一度採点 → まだ未満なら解除
export const SCORE_FROM = '2026-12-24', SCORE_DAYS = 7, GRACE_DAYS = 7, SCORE_OK = 40;
// v：{ date 採点の日, lastPost いちばん新しい投稿の日, posts 投稿数, changed 投稿数が前回と違う, priv 非公開で投稿が見えない, reacted 最近60日にこちらへ反応, rel 雰囲気（true/false/null）, bot, ex 交換目的, mutual こちらをフォローしているか }
export function scoreOf(v) {
  const ago = (n) => !!v.lastPost && v.lastPost >= plusDays(v.date, -n);
  const act = Math.max(ago(7) ? 40 : ago(30) ? 30 : ago(60) ? 15 : 0, v.changed ? 30 : 0, v.priv && !v.lastPost && v.posts > 0 ? 30 : 0);
  const parts = { act, react: v.reacted ? 40 : 0, vibe: v.rel === true ? 20 : v.rel === false ? 0 : 10, bad: (v.bot ? -30 : 0) + (v.ex ? -30 : 0) + (v.mutual === false ? -20 : 0) };
  return { pt: Math.max(0, Math.min(100, parts.act + parts.react + parts.vibe + parts.bad)), parts };
}
// 採点の結果で次にどうするか：'keep' 続ける／'low' 解除候補に入れる（ここから GRACE_DAYS 日）／'wait' 解除候補のまま（まだ日が来ていない）／'cut' 改善なし→解除
export function scoreNext(pt, lowAt, date) {
  if (pt >= SCORE_OK) return 'keep';
  if (!lowAt) return 'low';
  return date < plusDays(lowAt, GRACE_DAYS) ? 'wait' : 'cut';
}
// 確認の日が来た相手（list）を、そのアカウントのフォロワー一覧（followers）と、こちらへの反応があった相手（reacted）に照らす
// back: true＝フォロワーにいる、'react'＝いないが反応あり、false＝どちらもない
const kOf = (a) => String(a || '').trim().replace(/^@/, '').toLowerCase();
export function matchDue(list, o = {}) {
  const F = new Set((o.followers || []).map(kOf)), R = new Set((o.reacted || []).map(kOf));
  return (list || []).map((x) => ({ ...x, back: F.has(kOf(x.acct)) ? true : R.has(kOf(x.acct)) ? 'react' : false }));
}
// フォロワー一覧が途中までしか読めていないと「返していない」と誤る。一覧の人数がアカウントのフォロワー数の98%未満なら止める
export const FOLLOWERS_MIN_RATIO = 0.98;
export const followersComplete = (n, total) => typeof total === 'number' && total > 0 && n >= total * FOLLOWERS_MIN_RATIO;
