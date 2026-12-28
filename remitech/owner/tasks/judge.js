// 記録の「判断」の欄と見込みの表示（いいね記録・フォロー記録で共通。like-log.js の renderLogSection から呼ぶ）
// 2026-12-17 remitech「フォローしたとき、どういう判断でフォローしたかを記録する。また、その判断がのちに合ってか、みればいい」
// 「いいね記録で、もっと見やすく…ユーザー名といいねした判断の根拠、フォローしてくれる予想の確率くらいかな」
// 「手作業でもできるように作ってはおく」（ふだんは AI が入れる）
import { tr } from '/remitech/owner/owner-nav.js?v=16';
import { LANGS, VIAS, langOf, viaOf } from './react-core.js?v=1';
import { UNF_DAYS, FOLLOW_DAYS, plusDays, settled, KINDS, kindOf, REASONS, SMALL, FRESH_H, predict as oddsPredict, features, fmtPct, rowTrust, MIN_N, TRUST_HIGH_N, whyNums, level5, ODDS_CUTS, TRUST_CUTS, showPct, showScore } from './odds-core.js?v=20';

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = (d) => +d.slice(5, 7) + '/' + +d.slice(8);
const kstDay = (ms = Date.now()) => new Date(ms + 9 * 36e5).toISOString().slice(0, 10);
export const numsOf = (o) => { const n = (v) => (v === '' || v === null || v === undefined || Number.isNaN(+v) ? undefined : +v); return { tf: n(o.tf), tg: n(o.tg), age: n(o.age) }; };
const RL = (r) => tr(r.ja, r.ko), RS = (r) => tr(r.sja, r.sko);
// 相手の種類（個人・ビジネス）
export const KL = () => ({ person: tr('個人', '개인'), biz: tr('ビジネス', '비즈니스'), '': tr('未記入', '미입력') });
// 相手の言語・見つけ方（2026-12-28 本人「日本語コンテンツが多いけど、それが反応がいいからなのか」。分け方は react-core.js）
export const WHO = () => ({
  lg: { ja: tr('日本語', '일본어'), en: tr('英語', '영어'), ko: tr('韓国語', '한국어'), zh: tr('中国語', '중국어'), other: tr('ほかの言語', '그 외 언어') },
  via: { tag: tr('タグ', '태그'), rec: tr('おすすめ', '추천'), notif: tr('通知', '알림'), search: tr('検索', '검색'), rel: tr('ほかの人のフォロワー・返信欄', '다른 사람의 팔로워·답글란') },
});
const RXN = () => ({ like: tr('いいね', '좋아요'), repost: tr('リポスト', '리포스트'), reply: tr('返信', '답글'), quote: tr('引用', '인용'), comment: tr('コメント', '댓글'), share: tr('シェア・メンション', '공유·멘션') });
const SURE = () => ({ low: tr('まだ少ない（目安）', '아직 적음(참고)'), mid: tr('ふつう', '보통'), high: tr('高い', '높음') });
const nk = (n) => (n >= 10000 ? (Math.round(n / 1000) / 10) + tr('万', '만') : n.toLocaleString('ja-JP'));
// 信頼度の言葉（2026-12-17 remitech「予測システムの信頼度を導入。」）
export const TL = () => ({ high: tr('高', '높음'), mid: tr('中', '중간'), low: tr('低', '낮음') });
export const trustWhy = (t) => ({
  none: tr('答え合わせがまだ0人', '결과 확인이 아직 0명'),
  few: tr(`答え合わせ ${t.n}人（${MIN_N}人から判断）`, `결과 확인 ${t.n}명(${MIN_N}명부터 판단)`),
  over: tr(`見込みが高すぎる（予想 ${t.exp?.toFixed(1)}人 → 実際 ${t.act}人）`, `예상이 너무 높음(예상 ${t.exp?.toFixed(1)}명 → 실제 ${t.act}명)`),
  under: tr(`見込みが低すぎる（予想 ${t.exp?.toFixed(1)}人 → 実際 ${t.act}人）`, `예상이 너무 낮음(예상 ${t.exp?.toFixed(1)}명 → 실제 ${t.act}명)`),
  some: tr(`予想と実際は合っている（${TRUST_HIGH_N}人で「高」を判断）`, `예상과 실제는 맞음(${TRUST_HIGH_N}명에서 "높음" 판단)`),
  flat: tr('合計は合っているが、返す人の見分けはまだ弱い', '합계는 맞지만 맞팔할 사람 구분은 아직 약함'),
  good: tr('合計も、返す人の見分けも当たっている', '합계도 맞팔할 사람 구분도 맞음'),
}[t.why]);
// 言葉の5段階（2026-12-17 remitech「数字でやって、見込みも信頼度も言葉の５段階はどうだろう」→カードで「言葉だけ(数字は詳細)」）。計算は数字、一覧は言葉、数字は詳細と乗せた札
export const W5 = () => ({ vlow: tr('とても低い', '매우 낮음'), low: tr('低い', '낮음'), mid: tr('ふつう', '보통'), high: tr('高い', '높음'), vhigh: tr('とても高い', '매우 높음') });
// 信頼度の印：t は { score }（0〜100点、20点ごと）
export const trustBadge = (t, title) => { const sc = t && typeof t.score === 'number' ? t.score : 0, lv = level5(sc, TRUST_CUTS); return `<span class="tb t5-${lv}" title="${esc((title ? title + '　' : '') + tr(`（${showScore(sc)}点）`, `(${showScore(sc)}점)`))}">${W5()[lv]}</span>`; };
// 見込みの言葉：3・6・12・25%で区切る
export const oddsWord = (v, title) => { const lv = level5(v, ODDS_CUTS); return `<span class="w5 o-${lv}" title="${esc((title ? title + ' ' : '') + showPct(+v) + '%')}">${W5()[lv]}</span>`; };
export function makeJudge({ mode, getModel, getTrust }) {
  const isFol = mode === 'follow', curModel = getModel;
  return {
  // 行を押すと開く詳細（2026-12-17 remitech「フォロー記録で、日付は詳細でひょうじすればよい」）：日時・判断（元の言葉）・数・タグ・メモ・見込みと信頼度
  detail(it, slot) {
    const m = curModel(), f = features(it, m?.hist), yd = (d) => d.slice(2).replace(/-/g, '/');
    const at = (iso) => { const t = Date.parse(iso); if (!t) return ''; const k = new Date(t + 9 * 36e5).toISOString(); return yd(k.slice(0, 10)) + ' ' + k.slice(11, 16); };
    const times = [it.lt ? tr('いいね ', '좋아요 ') + at(it.lt) : '', it.ft ? tr('フォロー ', '팔로우 ') + at(it.ft) : ''].filter(Boolean).join('　') ||
      `${yd(it.date)}${slot ? ' ' + esc(slot) : ''} <small>${tr('（回の時刻。この相手の時刻は記録なし）', '(회차 시각. 이 상대의 시각은 기록 없음)')}</small>`;
    const w = whyNums(it.why), tf = typeof it.tf === 'number' ? it.tf : w.tf, tg = typeof it.tg === 'number' ? it.tg : w.tg;
    const nums = tf !== null && tf !== undefined ? `${tr('フォロワー', '팔로워')} ${tf.toLocaleString('ja-JP')}${tg !== null && tg !== undefined ? '・' + tr('フォロー', '팔로우') + ' ' + tg.toLocaleString('ja-JP') : ''}` : '';
    const rs = REASONS.filter((r) => f.has(r.k)).map(RL).join(' / ');
    const pred = typeof it.est === 'number' ? `${showPct(it.est)}%` : typeof it.pred === 'number' ? `${showPct(it.pred)}%（${tr('AIの予測', 'AI 예측')}）` : '';
    const row = (k, v) => (v ? `<div><dt>${k}</dt><dd>${v}</dd></div>` : '');
    const guess = `<small>${tr('（目安）', '(추정)')}</small>`, rx = Object.entries(it.rx || {}).sort().map(([d, m]) => `${md(d)} ${Object.entries(m).map(([k, n]) => esc(RXN()[k] || k) + n).join('・')}`).join(' / ');
    return `<dl class="cdet" hidden>${row(tr('日時', '일시'), times)}${row(tr('判断', '판단'), esc(rs))}${row(tr('相手の種類', '상대 종류'), kindOf(it) ? esc(KL()[kindOf(it)]) : '')}${row(tr('相手の数', '상대 수'), esc(nums))}${row(tr('タグ', '태그'), esc(it.tag ? (String(it.tag).startsWith('#') ? it.tag : '#' + it.tag) : ''))}${row(tr('言語', '언어'), langOf(it) ? esc(WHO().lg[langOf(it)]) + (it.lg ? '' : guess) : '')}${row(tr('見つけ方', '찾은 방법'), viaOf(it) ? esc(WHO().via[viaOf(it)]) + (it.via ? '' : guess) : '')}${row(tr('こちらへの反応', '우리에게 준 반응'), rx)}${row(tr('メモ', '메모'), esc([it.bot ? tr('BOTかも', 'BOT일 수도') : '', it.why || ''].filter(Boolean).join('・')))}${row(tr('7日の確認', '7일 확인'), it.w7 ? `${it.w7.at ? at(it.w7.at) + ' ' : ''}${it.w7.react ? tr('返さないが反応あり', '맞팔은 없지만 반응 있음') : tr('返していない', '맞팔 안 함')}` : '')}${row(tr('見込み', '예상'), pred ? esc(pred) : '')}${row(tr('信頼度', '신뢰도'), pred ? esc(this.trustText(it).replace(/　?（\d+点）$/, '')) : '')}</dl>`;
  },
  trustText(it) { const b = this.trust(it); const m = b.match(/title="([^"]*)"/); return m ? m[1].replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&') : ''; },
  // 1人の信頼度の5段階（見込みを一覧に出すかどうかに使う）
  trust5(it) { const m = curModel(), T = getTrust ? getTrust() : m?.trust; const r = m && T ? rowTrust(m, it, T) : null; return r ? r.level5 : null; },
  // 1人の予測の信頼度の印（見込みの横）
  trust(it) {
    const m = curModel(), T = getTrust ? getTrust() : m?.trust;
    const r = m && T ? rowTrust(m, it, T) : null;
    if (!r) return '';
    const sure = r.sure ? tr({ low: '使った判断の答えはまだ少ない', mid: '使った判断の答えはふつう', high: '使った判断の答えは多い' }[r.sure], { low: '사용한 판단의 결과는 아직 적음', mid: '사용한 판단의 결과는 보통', high: '사용한 판단의 결과는 많음' }[r.sure]) : '';
    const t = `${showScore(r.score)}${tr('点', '점')}：${r.src === 'ai' ? tr('AIの予測', 'AI 예측') : tr('見込み', '예상')}（${it.ch === 'IG' ? 'Instagram' : 'X'}）は${trustWhy(r.sys)}${sure ? '。' + sure : ''}`;
    return trustBadge(r, t);
  },
  fields(cur) {
    const has = new Set(cur.rs || []), v = (k) => (typeof cur[k] === 'number' ? cur[k] : '');
    return `<fieldset class="judge"><legend>${isFol ? tr('判断：なぜフォローしたか', '판단: 왜 팔로우했나') : tr('判断：なぜいいねしたか', '판단: 왜 좋아요했나')}<small>${tr('あてはまるものを全部。あとで判断ごとに答え合わせ', '해당하는 것을 모두. 나중에 판단별로 확인')}</small></legend>` +
      `<div class="jchk">${REASONS.filter((r) => !r.auto).map((r) => `<label class="jc"><input type="checkbox" name="rs" value="${r.k}"${has.has(r.k) ? ' checked' : ''}><span>${esc(RL(r))}</span></label>`).join('')}</div>` +
      `<div class="row"><label>${tr('相手のフォロワー数', '상대 팔로워 수')}<input type="number" name="tf" min="0" inputmode="numeric" value="${v('tf')}" placeholder="1200"></label>` +
      `<label>${tr('相手のフォロー数', '상대 팔로우 수')}<input type="number" name="tg" min="0" inputmode="numeric" value="${v('tg')}" placeholder="1500"></label>` +
      `<label>${tr('投稿から何時間', '게시 후 몇 시간')}<input type="number" name="age" min="0" step="0.5" inputmode="decimal" value="${v('age')}" placeholder="20"></label></div>` +
      `<div class="row">${[['lg', tr('相手の言語', '상대 언어'), LANGS], ['via', tr('見つけ方', '찾은 방법'), VIAS]].map(([k, t, ks]) => `<label>${t}<select name="${k}"><option value="">${tr('未記入', '미입력')}</option>${ks.map((v) => `<option value="${v}"${cur[k] === v ? ' selected' : ''}>${esc(WHO()[k][v])}</option>`).join('')}</select></label>`).join('')}</div>` +
      `<p class="jnote">${tr(`数を入れると「フォロワー＜フォロー」「1万以下」「${FRESH_H}h以内」は数から自動でチェックします。`, `숫자를 넣으면 "팔로워<팔로우" "1만 이하" "${FRESH_H}h 이내"는 숫자로 자동 체크합니다.`)}</p>` +
      (isFol ? `<div class="jchk"><label class="jc"><input type="checkbox" name="bot"${cur.bot ? ' checked' : ''}><span>${tr(`BOTかも（${FOLLOW_DAYS}日後に返していなければ優先して解除）`, `BOT일 수도(${FOLLOW_DAYS}일 후 맞팔 없으면 우선 언팔로우)`)}</span></label></div>` : '') +
      (isFol ? `<div class="row"><label title="${tr('個人＝1人の人（作家・ファンなど）、ビジネス＝会社・店・団体・メディア・公式', '개인=한 사람(작가·팬 등), 비즈니스=회사·가게·단체·미디어·공식')}">${tr('相手の種類', '상대 종류')}<select name="kd">${['', ...KINDS].map((k) => `<option value="${k}"${k === kindOf(cur) ? ' selected' : ''}>${esc(KL()[k])}</option>`).join('')}</select></label></div>` : '') +
      `<output class="odds" data-odds></output></fieldset>`;
  },
  read(form) {
    const rs = [...form.querySelectorAll('input[name="rs"]:checked')].map((x) => x.value);
    const o = { rs, tf: form.tf.value, tg: form.tg.value, age: form.age.value, lg: form.lg.value, via: form.via.value };
    if (form.bot) o.bot = form.bot.checked;
    if (form.kd) o.kd = form.kd.value;
    if (form.dataset.form === 'add') { const r = this.odds(form, o); if (r) o.est = r.pct; }
    return o;
  },
  reset(form) {
    form.querySelectorAll('input[name="rs"]').forEach((c) => { c.checked = false; });
    for (const n of ['tf', 'tg', 'age', 'lg', 'via']) if (form[n]) form[n].value = '';
    if (form.bot) form.bot.checked = false;
    if (form.kd) form.kd.value = '';
    this.live(form);
  },
  odds(form, o) {
    const m = curModel(); if (!m) return null;
    const isAdd = form.dataset.form === 'add', rnd = form.closest('.rnd');
    const p = isAdd ? form.p.value : form.dataset.p;
    const ch = isAdd ? form.ch.value : rnd?.querySelector('[data-act="add-to-round"]')?.dataset.ch || 'X';
    const acct = isAdd ? (form.acct.value.split(/[\s,、]+/).filter(Boolean)[0] || '') : form.acct.value;
    return oddsPredict(m, { ...numsOf(o), rs: o.rs, p, ch, act: form.act.value, acct, date: isAdd ? form.date.value : form.dataset.d, _new: isAdd });
  },
  live(form) {
    if (!form || !form.querySelector('[data-odds]')) return;
    const v = (n) => (form[n] && form[n].value !== '' && !Number.isNaN(+form[n].value) ? +form[n].value : null);
    const tf = v('tf'), tg = v('tg'), age = v('age');
    const set = (k, on) => {
      const c = form.querySelector(`input[name="rs"][value="${k}"]`); if (!c) return;
      if (on !== null) c.checked = on;
      c.disabled = on !== null;
      c.closest('.jc').classList.toggle('auto', on !== null);
      c.closest('.jc').title = on !== null ? tr('数から自動', '숫자로 자동') : '';
    };
    set('ratio', tf !== null && tg !== null ? tf < tg : null);
    set('small', tf !== null ? tf <= SMALL : null);
    set('fresh', age !== null ? age <= FRESH_H : null);
    const out = form.querySelector('[data-odds]'), m = curModel();
    if (!m) { out.innerHTML = ''; return; }
    const o = { rs: [...form.querySelectorAll('input[name="rs"]:checked')].map((x) => x.value), tf, tg, age };
    const r = this.odds(form, o);
    out.innerHTML = `<span class="ob">${tr('フォローしてくれる見込み', '팔로우해 줄 예상')} <b>${showPct(r.pct)}%</b></span>` +
      `<span class="os">${tr(`全体の平均 ${showPct(fmtPct(m.p0))}%・確かさ ${SURE()[r.sure]}（答えが出た相手 ${m.n}人）`, `전체 평균 ${showPct(fmtPct(m.p0))}%・확실성 ${SURE()[r.sure]}(결과가 나온 상대 ${m.n}명)`)}</span>`;
  },
  chips(it, o = {}) {
    const m = curModel(), f = features(it, m?.hist);
    const hit = REASONS.filter((r) => f.has(r.k)), max = o.max || hit.length;
    const bot = it.bot ? `<span class="rsn" title="${tr(`BOTかもしれない：${FOLLOW_DAYS}日後に返していなければ優先して解除`, `BOT일 수도: ${FOLLOW_DAYS}일 후 맞팔 없으면 우선 언팔로우`)}">${tr('BOTかも', 'BOT?')}</span>` : '';
    const k = kindOf(it), kd = k ? `<span class="rsn" title="${tr('相手の種類', '상대 종류')}">${esc(KL()[k])}</span>` : '';
    const rs = bot + kd + hit.slice(0, max).map((r) => `<span class="rsn" title="${esc(RL(r))}">${esc(RS(r))}</span>`).join('') +
      (hit.length > max ? `<span class="rsn more" title="${esc(hit.slice(max).map(RL).join(' / '))}">+${hit.length - max}</span>` : '');
    const nums = o.nums !== false && typeof it.tf === 'number' ? `<span class="nm" title="${tr('相手のフォロワー / フォロー', '상대 팔로워 / 팔로우')}">${tr('フォロワー', '팔로워')}${nk(it.tf)}${typeof it.tg === 'number' ? '・' + tr('フォロー', '팔로우') + nk(it.tg) : ''}</span>` : '';
    const est = typeof it.est === 'number' ? `<span class="est" title="${tr('記録したときの、フォローしてくれる見込み', '기록할 때의 팔로우해 줄 예상')}">${tr('見込み', '예상')} ${it.est}%</span>${this.trust(it)}` : '';
    return { tags: rs + nums, est };
  },
  // 回の見出し：予想（見込みの合計＝何人返してくれそうか）と実際
  roundStat(its) {
    const e = its.filter((x) => typeof x.est === 'number');
    if (!e.length) return '';
    const done = e.filter((x) => settled(x)), sum = (l) => (Math.round(l.reduce((a, x) => a + x.est, 0)) / 100).toFixed(1);
    return done.length
      ? ` · ${tr(`予想 ${sum(done)}人 → 実際 ${done.filter((x) => x.res.fb).length}人`, `예상 ${sum(done)}명 → 실제 ${done.filter((x) => x.res.fb).length}명`)}`
      : ` · ${tr(`予想 ${sum(e)}人が返す`, `예상 ${sum(e)}명이 맞팔`)}`;
  },
  // 実際はドロップダウン（2026-12-17 remitech「実際のところはドロップダウンにしてちぢめる」）。未確認・返した・反応あり・なし
  result: !isFol ? null : (it, cur, canCheck) => {
    const from = md(plusDays(it.date, it.w7 ? FOLLOW_DAYS : UNF_DAYS));
    // 7日の確認がすんだ相手は、その結果を出す（14日の答えの日は乗せた札に）
    const w7 = it.w7 ? (it.w7.react ? tr('7日:反応', '7일:반응') : tr('7日なし', '7일 없음')) : '';
    const v = cur === 'lb' ? 'react' : cur || '';
    const o = [['', canCheck ? tr('未確認', '미확인') : w7 || tr(`${from}〜`, `${from}~`)], ['fb', '✓ ' + tr('返した', '맞팔함')], ['react', '♡ ' + tr('反応あり', '반응 있음')], ['none', '− ' + tr('なし', '없음')]];
    return `<select class="rsel v-${v || 'un'}" data-frs data-p="${esc(it.p)}" data-d="${esc(it.date)}" data-a="${esc(it.acct)}" data-v="${v}" aria-label="${tr('実際（フォローしてくれたか）', '실제(팔로우해 줬는지)')}" title="${canCheck ? tr('反応あり＝フォローは返さないが、いいね・返信・リポストをくれた（フォロー維持）', '반응 있음 = 맞팔은 없지만 좋아요·답글·리포스트를 줬다(팔로우 유지)') : tr(`${from}から確認`, `${from}부터 확인`)}">` +
      o.map(([k, l]) => `<option value="${k}"${k === v ? ' selected' : ''}>${esc(l)}</option>`).join('') + '</select>';
  },
  };
}
