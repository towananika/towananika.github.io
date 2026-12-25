// 暮らしの確かめ：node tools/live-check.cjs <esbuild と three のある場所>。画面なしで、何日も回して数える
import { place } from '../src/place.js';
import { live, clock } from '../src/live/town.js';
import { PEOPLE } from '../src/live/people.js';
import { WHY, TALK, DID } from '../src/live/lines.js';
import { ACTS, NEEDS, DAY, options, odds, reasons, leaveAt, duties, hourOf } from '../src/live/mind.js';
let bad = 0; const ok = (v, n) => { console.log(v ? 'OK' : 'NG', n); if (!v) bad++; }, avg = (a) => a.reduce((x, y) => x + y, 0) / (a.length || 1), pc = (v) => `${(v * 100).toFixed(0)}%`;
const w = place(true), IDS = Object.keys(PEOPLE), DAYS = 28, SEEDS = [1, 2, 3, 4, 5, 6], ROUTINE = ['sleep', 'keep', 'train', 'carry', 'eat', 'water', 'sip', 'rest', 'bath', 'radio', 'meet']; // 毎日あって当たり前の事

// ---- 1. 28日 × 6通り
const all = [], sum = { sleep: [], meals: [], zero: 0, n: 0, late: [], work: 0, shifts: 0, date: { ok: 0, miss: 0 }, early: { nagi: [], ren: [], kaya: [] }, talks: 0, again: [], sure: [], later: [], near: [], nan: 0 };
for (const seed of SEEDS) {
  const T = live({ w, seed, keep: 1e5, min: 300 }), seen = new Set(), heard = {}, day = {}; let was = {};
  while (T.min < 300 + DAYS * DAY) {
    T.step(1); for (const p of T.all) { sum.n++; for (const k of NEEDS) { if (!Number.isFinite(p.need[k])) sum.nan++; if (['food', 'water', 'energy'].includes(k) && p.need[k] < 0.02) sum.zero++; } if (!Number.isFinite(p.b.x + p.b.y + p.b.z)) sum.nan++;
      const a = p.act, was0 = was[p.id]; if (a && a !== was0) { was[p.id] = a; } if (a && a.phase === 'do' && !a.seen) { a.seen = true; if (a.duty && a.duty.kind === 'work') { sum.work++; sum.late.push(T.min - a.duty.at); } if (a.duty && a.duty.kind === 'date') sum.early[p.id].push(a.duty.at - T.min); if (a.id === 'sleep') { sum.sleep.push(a.until - T.min); } }
      if (p.say && p.say !== heard[p.id]) { heard[p.id] = p.say; if (TALK.again.ren.includes(p.say.text)) sum.again.push([T.min / DAY, p.rel[p.say.to].near]); if (TALK.sure.kaya.includes(p.say.text)) sum.sure.push(T.min / DAY); if (p.id === 'nagi' && TALK.later.nagi.includes(p.say.text)) sum.later.push(T.min / DAY); } }
    for (const K of T.talks) if (!seen.has(K)) { seen.add(K); sum.talks++; } for (const d of T.dates) if (d.end && !seen.has(d.id)) { seen.add(d.id); sum.date[d.end]++; }
  }
  for (const id of IDS) sum.shifts += Array.from({ length: DAYS }, (_, d) => PEOPLE[id].work.days.includes(d % 7)).filter(Boolean).length; all.push(T); sum.near.push(...T.all.flatMap((p) => Object.values(p.rel).map((r) => r.near)));
}
const per = SEEDS.length * DAYS * IDS.length, L = all.flatMap((T, s) => T.log.map((l) => ({ ...l, s, d: Math.floor((l.min - 240) / DAY) })));
ok(!sum.nan, '数がこわれない'); ok(sum.zero / sum.n < 0.005, `おなか・のど・つかれが、からのまま続かない（${(sum.zero / sum.n * 100).toFixed(2)}%の時間）`);
{ const s = avg(sum.sleep) / 60 * sum.sleep.length / per; ok(s > 6 && s < 9.5, `眠り 1日${s.toFixed(1)}時間`); const m = L.filter((l) => ['eat', 'picnic'].includes(l.act)).length / per; ok(m > 1.5 && m < 4.5, `家か外での食事 1日${m.toFixed(1)}回（仕事中の昼ごはんは別）`); }
ok(sum.work / sum.shifts > 0.97 && sum.late.filter((v) => v > 10).length / sum.late.length < 0.03, `仕事へ行く ${pc(sum.work / sum.shifts)}、10分より遅れる ${pc(sum.late.filter((v) => v > 10).length / sum.late.length)}`);
ok(sum.date.ok > 20 && sum.date.miss / (sum.date.ok + sum.date.miss) < 0.05, `約束が守られる ${sum.date.ok}回、会えない ${sum.date.miss}回`);
ok(avg(sum.early.kaya) > avg(sum.early.nagi) + 5 && avg(sum.early.nagi) > avg(sum.early.ren), `約束に早く着く分：カヤ${avg(sum.early.kaya).toFixed(0)}、ナギ${avg(sum.early.nagi).toFixed(0)}、レン${avg(sum.early.ren).toFixed(0)}`);
{ const t = sum.talks / (SEEDS.length * DAYS); ok(t > 1.5 && t < 14, `立ち話 1日${t.toFixed(1)}回`); }

// ---- 2. いつも同じにならない。人ごとにちがう
{ const F = L.filter((l) => !ROUTINE.includes(l.act)), seq = {}; for (const l of F) (seq[`${l.s}/${l.who}/${l.d}`] = seq[`${l.s}/${l.who}/${l.d}`] || []).push(l.act + (l.spot || '')); const K = Object.keys(seq), key = (k) => seq[k].join('>'); let same = 0, over = []; for (const k of K) { const [s, i, d] = k.split('/'), n = `${s}/${i}/${+d + 1}`; if (!seq[n]) continue; if (key(k) === key(n)) same++; const A = new Set(seq[k]), B = new Set(seq[n]); over.push([...A].filter((x) => B.has(x)).length / new Set([...A, ...B]).size); }
  ok(same === 0, `となりの日と、すること・場所・順番がまったく同じ日 ${same}日`); ok(avg(over) < 0.35, `となりの日と同じ「すること＋場所」の割合 ${pc(avg(over))}`);
  const pre = {}, run = L.filter((l) => { const k = l.s + l.who, q = pre[k]; pre[k] = l; return q && q.act === l.act; }).length; ok(run / L.length < 0.02, `同じことを2回つづける ${pc(run / L.length)}`);
  const prof = (who, s, half) => { const v = {}; for (const l of F) if (l.who === who && l.s === s && l.d % 2 === half) v[l.act] = (v[l.act] || 0) + 1; return v; }, cos = (a, b) => { let d = 0, x = 0, y = 0; for (const k in ACTS) { const p = a[k] || 0, q = b[k] || 0; d += p * q; x += p * p; y += q * q; } return d / Math.sqrt(x * y || 1); };
  let hit = 0, n = 0; for (const s of SEEDS.keys()) for (const i of IDS) { const me = prof(i, s, 0), c = IDS.map((j) => [j, avg(SEEDS.map((_, q) => q).filter((q) => q !== s).map((q) => cos(me, prof(j, q, 1))))]).sort((a, b) => b[1] - a[1]); n++; if (c[0][0] === i) hit++; } ok(hit / n >= 0.94, `名前をかくしても、することの数だけで、だれかを当てられる ${hit}/${n}`);
  const c = {}; for (const l of L) { c[l.who] = c[l.who] || {}; c[l.who][l.act] = (c[l.who][l.act] || 0) + 1; } for (const i of IDS) console.log('  ', PEOPLE[i].name, Object.entries(c[i]).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}${(v / SEEDS.length / DAYS).toFixed(2)}`).join(' ')); const never = Object.keys(ACTS).filter((k) => !['asked', 'wait', 'talk'].includes(k) && !L.some((l) => l.act === k)); ok(!never.length, `一度も選ばれないこと ${never.join(' ') || 'なし'}`); }

// ---- 3. 理由が本当か：いちばんの理由をなくすと、選ばれにくくなるか
{ let n = 0, down = 0; for (const T of all) { for (let k = 0; k < 90; k++) { T.step(150); for (const p of T.all) { if (p.gone || (p.act && p.act.duty)) continue; const O = options(T, p), Q = odds(O); if (Q.length < 2) continue; const q = Q[0], why = reasons(q.o), cut = O.map((o) => (o === q.o ? { ...o, v: Math.max(0, o.v - o.parts.filter((x) => why.includes(x.why)).reduce((a, x) => a + x.v, 0) * o.mul) } : o)).filter((o) => o.v > 0.015), z = odds(cut).find((x) => x.o.id === q.o.id && x.o.spot === q.o.spot); n++; if (!z || z.p < q.p) down++; } } } ok(n > 300 && down / n > 0.97, `見せる理由（1つか2つ）をなくすと、選ばれにくくなる ${pc(down / n)}（${n}回）`); }

// ---- 4. 悩みと願いが、行動に出て、少しずつ変わる
ok(sum.later.length > 6, `ナギが、あとから届いた言葉を言えた ${sum.later.length}回`); ok(sum.again.length > 0 && sum.again.every((a) => a[1] > 0.45), `レンが同じ話をもう一度するのは、親しくなってから ${sum.again.length}回、はじめは${sum.again.length ? Math.min(...sum.again.map((a) => a[0])).toFixed(0) : '-'}日目`); ok(sum.sure.length > 0 && Math.min(...sum.sure) > 4, `カヤが「行く」と言い切る ${sum.sure.length}回、はじめは${sum.sure.length ? Math.min(...sum.sure).toFixed(0) : '-'}日目`); console.log('   親しさ（28日あと）', sum.near.map((v) => v.toFixed(2)).slice(0, 6).join(' '));

// ビモナの気持ちは30分でうすれるので、次に会いに行く理由には残らない
// ---- 4b. 性格：気持ちの残り方と、いやな事のあとの過ごし方が、人でちがう
{ const T = live({ w, seed: 3, min: 700 }), m = {}; for (const i of IDS) T.feel(T.by[i], 1, 'warm', i === 'ren' ? 'nagi' : 'ren'); T.min += 30; ok(!T.mood(T.by.nagi) && T.mood(T.by.ren) && T.mood(T.by.kaya), 'ネセマの気持ちは、おくれて来る'); T.min += 90; for (const i of IDS) m[i] = (T.mood(T.by[i]) || { m: 0 }).m; ok(m.nagi > 0.6 && m.kaya > 0.6 && m.ren < 0.05, `うれしい事の2時間あと：ネセマ${pc(m.nagi)}、ビモナ${pc(m.ren)}、カピマ${pc(m.kaya)}`);
  const up = {}, has = (T, p) => odds(options(T, p)).filter((q) => p.D.soothe.includes(q.o.id)).reduce((a, q) => a + q.p, 0); for (const T of all.slice(0, 4)) for (let k = 0; k < 60; k++) { T.step(130); for (const p of T.all) { if (p.gone || hourOf(T.min) < 480 || hourOf(T.min) > 1140) continue; const old = p.mood, u = (up[p.id] = up[p.id] || [0, 0, 0]); p.mood = null; u[0] += has(T, p); p.mood = { v: -1, at: T.min, why: 'no', to: 'ren' }; u[1] += has(T, p); u[2]++; p.mood = old; } } ok(IDS.every((i) => up[i][1] > up[i][0] * 1.15), `いやな事のあと、その人の気の晴れる事がふえる ${IDS.map((i) => `${PEOPLE[i].name}${pc(up[i][0] / up[i][2])}→${pc(up[i][1] / up[i][2])}`).join('、')}`);
  const c = {}; for (const l of L) for (const y of l.why) if (['glad', 'hurt', 'beside'].includes(y)) c[l.who + ' ' + y] = (c[l.who + ' ' + y] || 0) + 1; ok(c['nagi glad'] && c['kaya glad'] && IDS.every((i) => c[i + ' hurt']) && c['nagi beside'], `気持ちから選んだ事 ${JSON.stringify(c)}`); }

// ---- 5. 体：とばない、うまらない、ぬけない（60分の1秒ずつ、1日の昼間）
{ const T = live({ w, seed: 9, min: 300 }); let jump = 0, far = 0, wall = 0, n = 0, worst = {}, t0 = performance.now(), sink = 0; const was = {}; while (T.min < 300 + 960) { T.step(1 / 30); n++; for (const p of T.all) { const q = was[p.id], b = p.b; if (q && !p.gone && !q.gone && !p.in && !q.in) { const d = Math.hypot(b.x - q.x, b.z - q.z); far = Math.max(far, d * 30); if (d * 30 > 9) { jump++; worst[`${p.act && p.act.id}@${p.act && p.act.spot}`] = d.toFixed(2); } const g = w.P.at(b.x, b.z); if (b.mode === 'run' && b.y < g - 0.05) sink++; const z = { x: b.x, y: b.y, z: b.z }; w.P.push(z, 0.2, 1.5); if (Math.hypot(z.x - b.x, z.z - b.z) > 0.12) { wall++; const k = `壁 ${b.x.toFixed(0)},${b.z.toFixed(0)}`; worst[k] = (worst[k] || 0) + 1; } } was[p.id] = { x: b.x, z: b.z, gone: p.gone, in: p.in }; } } const ms = (performance.now() - t0) / n;
  ok(!jump, `体がとばない（いちばん速い時 ${far.toFixed(1)}m/秒）${JSON.stringify(worst).slice(0, 300)}`); ok(!sink, `地面にうまらない ${sink}`); ok(wall / n < 0.002, `かべの中を通らない ${wall}コマ/${n}`); ok(ms < 0.5, `1コマの計算 ${ms.toFixed(3)}ミリ秒（3人）`); }

// ---- 6. 頼む・まかせる・保存
{ const T = live({ w, seed: 4, min: 960 }); T.step(30); const p = T.by.nagi, t = [p.b.x + 12, p.b.z + 3]; T.sec += 1; let r = T.ask('nagi', { go: t }); ok(r.ok && r.how === 'go', '元気な時は、頼むとすぐ動く'); T.sec += 0.1; ok(T.ask('nagi', { go: t }).how === 'soon', '頼めるのは0.5秒に1回'); { const far = p.b.path.L; let d = 1e9; for (let i = 0; i < far / p.D.walk + 8; i++) { T.step(1); d = Math.min(d, Math.hypot(p.b.x - t[0], p.b.z - t[1])); } ok(d < 1, `頼んだ所へ着く（道のり${far.toFixed(0)}m、のこり${d.toFixed(1)}m）`); }
  let no = 0; for (let k = 0; k < 5; k++) { p.need.energy = 0.1; T.sec += 1; r = T.ask('nagi', { go: [p.b.x + 30 + k * 20, p.b.z] }); if (!r.ok) { no++; const before = r.act; T.sec += 1; ok(before && T.ask('nagi', { go: [p.b.x + 30 + k * 20, p.b.z] }).ok, `ことわる時は別の案（${ACTS[before].name}）を出し、もう一度頼めば行く`); } } ok(no === 3, `ことわるのは1日に3回まで ${no}回`); p.need.energy = 0.1; T.min += DAY; T.sec += 1; ok(T.ask('nagi', { go: [0, 0] }, true).ok, '進むために要ることは、ことわらない');
  T.hold('nagi'); T.put('nagi', { x: 10, y: 0, z: 20, yaw: 1, v: 3 }); T.step(5); ok(p.b.x === 10 && p.b.z === 20 && !p.act, '操作している間は、自分では動かない'); T.free('nagi'); T.step(3); ok(!!p.act, '手をはなすと、自分で決める');
  const s = JSON.parse(JSON.stringify(T.save())), U = live({ w, seed: 1 }); ok(U.load(s) && U.min === T.min && U.by.ren.yen === T.by.ren.yen, '保存して読める'); U.skip(3 * DAY); ok(U.all.every((q) => Number.isFinite(q.b.x) && q.act), '読んだあと、3日先まで進む'); for (const o of [null, {}, { v: 1 }, { v: 1, min: 5, who: {} }, { v: 1, min: 500, who: { nagi: { need: {} } } }]) if (U.load(o)) ok(false, 'こわれた記録を読まない'); ok(true, 'こわれた記録は使わない'); }

// ---- 7. 言葉：長さと、出さない言葉
{ const words = [...Object.values(WHY).flatMap((x) => Object.values(x).flat()), ...Object.values(TALK).flatMap((x) => Object.values(x).flat()), ...Object.values(DID)]; ok(words.every((t) => [...t].length <= 30), `言葉は30字まで（${words.length}個）`); const keys = ['food', 'water', 'energy', 'people', 'play', 'quiet', 'like', 'new', 'evening', 'morning', 'hot', 'want', 'friend', 'later', 'flower', 'date', 'work', 'night', 'glad', 'hurt']; ok(IDS.every((i) => keys.every((k) => WHY[i][k] && WHY[i][k].length)), '3人とも、理由の言葉がそろっている'); }
if (bad) process.exitCode = 1; console.log(bad ? `NG ${bad}件` : '暮らしは全部OK');
