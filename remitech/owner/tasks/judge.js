// 記録の「判断」の欄と見込みの表示（いいね記録・フォロー記録で共通。like-log.js の renderLogSection から呼ぶ）
// 2026-12-17 remitech「フォローしたとき、どういう判断でフォローしたかを記録する。また、その判断がのちに合ってか、みればいい」
// 「いいね記録で、もっと見やすく…ユーザー名といいねした判断の根拠、フォローしてくれる予想の確率くらいかな」
// 「手作業でもできるように作ってはおく」（ふだんは AI が入れる）
import { tr } from '/remitech/owner/owner-nav.js?v=15';
import { REASONS, SMALL, FRESH_H, predict as oddsPredict, features, fmtPct } from './odds-core.js?v=1';

const CHECK_DAYS = 7;
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const md = (d) => +d.slice(5, 7) + '/' + +d.slice(8);
const kstDay = (ms = Date.now()) => new Date(ms + 9 * 36e5).toISOString().slice(0, 10);
export const numsOf = (o) => { const n = (v) => (v === '' || v === null || v === undefined || Number.isNaN(+v) ? undefined : +v); return { tf: n(o.tf), tg: n(o.tg), age: n(o.age) }; };
const RL = (r) => tr(r.ja, r.ko), RS = (r) => tr(r.sja, r.sko);
const SURE = () => ({ low: tr('まだ少ない（目安）', '아직 적음(참고)'), mid: tr('ふつう', '보통'), high: tr('高い', '높음') });
const nk = (n) => (n >= 10000 ? (Math.round(n / 1000) / 10) + tr('万', '만') : n.toLocaleString('ja-JP'));
export function makeJudge({ mode, getModel }) {
  const isFol = mode === 'follow', curModel = getModel;
  return {
  fields(cur) {
    const has = new Set(cur.rs || []), v = (k) => (typeof cur[k] === 'number' ? cur[k] : '');
    return `<fieldset class="judge"><legend>${isFol ? tr('判断：なぜフォローしたか', '판단: 왜 팔로우했나') : tr('判断：なぜいいねしたか', '판단: 왜 좋아요했나')}<small>${tr('あてはまるものを全部。あとで判断ごとに答え合わせ', '해당하는 것을 모두. 나중에 판단별로 확인')}</small></legend>` +
      `<div class="jchk">${REASONS.filter((r) => !r.auto).map((r) => `<label class="jc"><input type="checkbox" name="rs" value="${r.k}"${has.has(r.k) ? ' checked' : ''}><span>${esc(RL(r))}</span></label>`).join('')}</div>` +
      `<div class="row"><label>${tr('相手のフォロワー数', '상대 팔로워 수')}<input type="number" name="tf" min="0" inputmode="numeric" value="${v('tf')}" placeholder="1200"></label>` +
      `<label>${tr('相手のフォロー数', '상대 팔로우 수')}<input type="number" name="tg" min="0" inputmode="numeric" value="${v('tg')}" placeholder="1500"></label>` +
      `<label>${tr('投稿から何時間', '게시 후 몇 시간')}<input type="number" name="age" min="0" step="0.5" inputmode="decimal" value="${v('age')}" placeholder="20"></label></div>` +
      `<p class="jnote">${tr(`数を入れると「フォロワー＜フォロー」「1万以下」「${FRESH_H}h以内」は数から自動でチェックします。`, `숫자를 넣으면 "팔로워<팔로우" "1만 이하" "${FRESH_H}h 이내"는 숫자로 자동 체크합니다.`)}</p>` +
      `<output class="odds" data-odds></output></fieldset>`;
  },
  read(form) {
    const rs = [...form.querySelectorAll('input[name="rs"]:checked')].map((x) => x.value);
    const o = { rs, tf: form.tf.value, tg: form.tg.value, age: form.age.value };
    if (form.dataset.form === 'add') { const r = this.odds(form, o); if (r) o.est = r.pct; }
    return o;
  },
  reset(form) {
    form.querySelectorAll('input[name="rs"]').forEach((c) => { c.checked = false; });
    for (const n of ['tf', 'tg', 'age']) if (form[n]) form[n].value = '';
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
    out.innerHTML = `<span class="ob">${tr('フォローしてくれる見込み', '팔로우해 줄 예상')} <b>${r.pct}%</b></span>` +
      `<span class="os">${tr(`全体の平均 ${fmtPct(m.p0)}%・確かさ ${SURE()[r.sure]}（答えが出た相手 ${m.n}人）`, `전체 평균 ${fmtPct(m.p0)}%・확실성 ${SURE()[r.sure]}(결과가 나온 상대 ${m.n}명)`)}</span>`;
  },
  chips(it, o = {}) {
    const m = curModel(), f = features(it, m?.hist);
    const hit = REASONS.filter((r) => f.has(r.k)), max = o.max || hit.length;
    const rs = hit.slice(0, max).map((r) => `<span class="rsn" title="${esc(RL(r))}">${esc(RS(r))}</span>`).join('') +
      (hit.length > max ? `<span class="rsn more" title="${esc(hit.slice(max).map(RL).join(' / '))}">+${hit.length - max}</span>` : '');
    const nums = o.nums !== false && typeof it.tf === 'number' ? `<span class="nm" title="${tr('相手のフォロワー / フォロー', '상대 팔로워 / 팔로우')}">${tr('フォロワー', '팔로워')}${nk(it.tf)}${typeof it.tg === 'number' ? '・' + tr('フォロー', '팔로우') + nk(it.tg) : ''}</span>` : '';
    const est = typeof it.est === 'number' ? `<span class="est" title="${tr('記録したときの、フォローしてくれる見込み', '기록할 때의 팔로우해 줄 예상')}">${tr('見込み', '예상')} ${it.est}%</span>` : '';
    return { tags: rs + nums, est };
  },
  // 回の見出し：予想（見込みの合計＝何人返してくれそうか）と実際
  roundStat(its) {
    const e = its.filter((x) => typeof x.est === 'number');
    if (!e.length) return '';
    const done = e.filter((x) => x.res), sum = (l) => (Math.round(l.reduce((a, x) => a + x.est, 0)) / 100).toFixed(1);
    return done.length
      ? ` · ${tr(`予想 ${sum(done)}人 → 実際 ${done.filter((x) => x.res.fb).length}人`, `예상 ${sum(done)}명 → 실제 ${done.filter((x) => x.res.fb).length}명`)}`
      : ` · ${tr(`予想 ${sum(e)}人が返す`, `예상 ${sum(e)}명이 맞팔`)}`;
  },
  result: !isFol ? null : (it, cur, canCheck) => {
    const base = `data-p="${esc(it.p)}" data-d="${esc(it.date)}" data-a="${esc(it.acct)}"`;
    const from = md(kstDay(Date.parse(it.date + 'T00:00:00+09:00') + CHECK_DAYS * 864e5));
    return `<span class="rb${canCheck || cur ? '' : ' early'}" role="group" aria-label="${tr('実際（フォローしてくれたか）', '실제(팔로우해 줬는지)')}"${canCheck ? '' : ` title="${tr(`${from}から確認`, `${from}부터 확인`)}"`}>` +
      `<button type="button" class="rbb ok" data-fr="fb" ${base} aria-label="${tr('返した', '맞팔함')}" aria-pressed="${cur === 'fb'}"><span class="tl">${tr('返した', '맞팔함')}</span><span class="ts" aria-hidden="true">✓</span></button>` +
      `<button type="button" class="rbb re" data-fr="react" ${base} aria-label="${tr('反応あり', '반응 있음')}" aria-pressed="${cur === 'lb'}" title="${tr('フォローは返さないが、いいね・返信・リポストをくれた（フォロー維持）', '맞팔은 없지만 좋아요·답글·리포스트를 줬다(팔로우 유지)')}"><span class="tl">${tr('反応あり', '반응 있음')}</span><span class="ts" aria-hidden="true">♡</span></button>` +
      `<button type="button" class="rbb no" data-fr="none" ${base} aria-label="${tr('なし', '없음')}" aria-pressed="${cur === 'none'}"><span class="tl">${tr('なし', '없음')}</span><span class="ts" aria-hidden="true">−</span></button></span>`;
  },
  };
}
