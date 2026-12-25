// 筋肉の数字を、ゲームの中の人につなぐ（2026-12-25 本人「筋肉の動きで各キャラの表情を一括表現できる」）。hero.js の set が毎コマ使う
// actor(h, id) → { play(名前), hurt(), body(feel, look), step(dt, F, o) }。F＝alive.js の気持ちの量、o＝{ smile, joy, body 心臓と息（heart.js の s）, t }
// 続いている気持ち（F）は、下の表で筋肉に直す。ひとつの出来事は play で起こす。両方ある時は、筋肉ごとに強いほうを使う
import { NO, SIZE, blank } from './list.js';
import { attach } from './skin.js';
import { drive } from './drive.js';
import { WORD } from './who.js';
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), EYES = new Set(['frontM', 'frontL', 'corr', 'proc', 'palp', 'orb', 'shut']);
const FEEL = { knit: WORD.knit, brow: WORD.brow, sad: WORD.sad, squint: { palp: 0.95, corr: 0.35, orb: 0.35 }, tire: { frontM: 0.25, shut: 0.12, part: 0.45 } };

export function actor(h, id) {
  const f = attach(h); if (!f) return null; const d = drive(id), W = d.W, X = blank(); let was = false;
  const add = (a, g) => { for (const k in a) { const n = NO[k], v = a[k] * g * (EYES.has(k) ? W.eyes : W.gain) * ((W.mul && W.mul[k]) ?? 1), s = (W.side && W.side[k]) || [1, 1]; X.L[n] = Math.max(X.L[n], cl(v * s[0])); X.R[n] = Math.max(X.R[n], cl(v * s[1])); } }, raw = (k, v) => { const n = NO[k]; X.L[n] = Math.max(X.L[n], v); X.R[n] = Math.max(X.R[n], v); };
  return { d, f, play: d.play, hurt: d.hurt,
    // 首と肩の分。look＝もともと見る向き（なければ null）。強く息をする時は、肩も上がる
    body(feel, look, b) { const p = d.pose(look || [0, 0]), n = Math.abs(p.at[0] - (look ? look[0] : 0)) + Math.abs(p.at[1] - (look ? look[1] : 0)); return { look: look || n > 0.02 ? p.at : null, feel: { ...feel, shrug: Math.max((feel && feel.shrug) || 0, p.feel.shrug, b ? 0.45 * b.shoulder : 0), tire: Math.max((feel && feel.tire) || 0, p.feel.tire) } }; },
    step(dt, F, o) { if (o.joy && !was) d.play('joy'); was = !!o.joy; d.step(Math.min(dt, 0.1)); for (let i = 0; i < SIZE; i++) { X.L[i] = d.A.L[i]; X.R[i] = d.A.R[i]; }
      add(WORD.smile, o.smile * (1 - 0.8 * F.sad)); for (const k in FEEL) if (F[k] > 0.01) add(FEEL[k], F[k]);
      const b = o.body; if (b) { raw('part', 0.75 * b.mouth); raw('jaw', 0.30 * b.mouth); raw('blush', 0.8 * b.flush); }
      f.follow(X, { t: o.t }); } };
}
