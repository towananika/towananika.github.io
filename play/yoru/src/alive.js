// 生きている感じ：視線・まばたき・息・小さな表情の動きを、1人ずつ計算する（2026-12-25 本人「ちゃんと生きているキャラって感覚」「感覚追加。キャラが感じる触覚など」）
// feel＝体が感じた時の反応の量（0〜1）。ゲームの側が値を入れる：squint 目を細める（まぶしい・風）、knit まゆを寄せる、brow まゆを上げる（おどろき）、sad まゆの内がわを上げて口の角を下げる、smile、shrug 肩をすくめる（寒い・冷たい水）、tire 息が上がる
const TAU = Math.PI * 2, mix = (a, b, k) => a + (b - a) * k, cl = (x, a, b) => Math.max(a, Math.min(b, x)), ss = (x) => { x = cl(x, 0, 1); return x * x * (3 - 2 * x); };
// 人ごとの性質：look 視線を動かす間（秒）、wide 視線の広さ、blink まばたきの間（秒）、smile ふだんの口もと、breath 1分の息の数、late 気持ちが顔に出るまでの遅れ（秒）
const KIND = { nagi: { look: 2.8, wide: 0.8, blink: 3.6, smile: 0.12, breath: 13, late: 0.9 }, ren: { look: 1.7, wide: 1.15, blink: 2.7, smile: 0.3, breath: 17, late: 0.12 }, kaya: { look: 3.4, wide: 0.65, blink: 4.4, smile: 0.05, breath: 12, late: 0.4 } }, BASE = { look: 2.2, wide: 1, blink: 3.2, smile: 0.15, breath: 15, late: 0.3 };
export const FEEL = ['squint', 'knit', 'brow', 'sad', 'smile', 'shrug', 'tire'];
export function alive(id, seed) {
  const K = { ...BASE, ...KIND[id] }; let r = (seed || 7) * 7919 % 2147483647; const rnd = () => (r = r * 16807 % 2147483647) / 2147483647;
  const S = { x: 0, y: 0, hx: 0, hy: 0, blink: 0, breath: 0, wake: 0, f: Object.fromEntries(FEEL.map((k) => [k, 0])) }; let tx = 0, ty = 0, next = 1, bl = 1.5, bt = -1, two = 0, ph = 0, mood = 0, moodT = 0, moodN = 4;
  // at＝見る先（体の正面から見た角度。[横, 縦] ラジアン）。はぶくと、自分で見まわす。moving＝走っている時は、前を見る
  // body＝心臓と息の計算（heart.js の s）。ある時は、息をそちらに合わせる（ここの息と二重にしない）
  S.step = (dt, feel, at, moving = 0, body = null) => { feel = feel || {};
    if ((next -= dt) < 0) { const home = rnd() < 0.45, w = K.wide * (1 - 0.8 * moving); tx = home ? 0 : (rnd() - 0.5) * 1.0 * w; ty = home ? 0 : (rnd() - 0.55) * 0.35 * w; next = K.look * (0.35 + 1.3 * rnd()); if (Math.abs(tx - S.x) > 0.3 && rnd() < 0.6 && bt < 0) bt = 0; } // 大きく目を動かす時は、まばたきが重なりやすい
    const gx = at ? at[0] : tx, gy = at ? at[1] : ty, e = 1 - Math.exp(-dt / 0.035), h = 1 - Math.exp(-dt / 0.32); S.x += (gx - S.x) * e; S.y += (gy - S.y) * e; S.hx += (gx * 0.55 - S.hx) * h; S.hy += (gy * 0.5 - S.hy) * h; // 目が先、頭はあとから
    if (bt < 0 && (bl -= dt) < 0) { bt = 0; two = rnd() < 0.18 ? 1 : 0; bl = K.blink * (0.4 + 1.2 * rnd()); }
    if (bt >= 0) { bt += dt; S.blink = bt < 0.07 ? ss(bt / 0.07) : bt < 0.10 ? 1 : 1 - ss((bt - 0.10) / 0.15); if (bt > 0.27) { S.blink = 0; bt = two ? -0 : -1; if (two) { two = 0; bt = 0; } } }
    if ((moodN -= dt) < 0) { moodT = rnd() < 0.5 ? 0 : 0.35 + 0.5 * rnd(); moodN = 3 + 4 * rnd(); } mood += (moodT - mood) * (1 - Math.exp(-dt / 0.7));
    for (const k of FEEL) { const tau = k === 'squint' || k === 'shrug' ? 0.12 : k === 'smile' || k === 'sad' ? K.late : 0.3; S.f[k] += ((feel[k] || 0) - S.f[k]) * (1 - Math.exp(-dt / tau)); }
    ph = (ph + dt * mix(K.breath, 38, S.f.tire) / 60) % 1; const u = ph < 0.4 ? ss(ph / 0.4) : 1 - ss((ph - 0.4) / 0.5); S.breath = body ? body.swell : (u - 0.45) * mix(1, 1.8, S.f.tire); S.wake += dt;
    S.smile = cl(K.smile + 0.35 * mood + S.f.smile * 0.75 - S.f.sad * 0.5, 0, 1); return S; };
  return S; }
