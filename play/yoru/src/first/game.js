// 最初の1軒の計算。画面なし。案（場所と形）→ 3人の心配 → 話を聞いて直す → 5人がうなずくか → 運ぶ → 建てる → 灯
// 保存は { v, step, place, shape, fix:{人:直し方}, deep:[わけを聞いた人], got:{木石ガラス:運んだ人}, roof, next }。3Dの町も、この形を読めばよい
'use strict';
import { CARE, WHO } from './story.js';
export const V = 1, ALL = Object.keys(WHO);
export const create = () => ({ v: V, step: 0, place: null, shape: null, fix: {}, deep: [], got: {}, roof: null, next: null });
// 場所で2人、形で1人が心配する。[だれ, 言うことの鍵]
const BY_PLACE = { sea: ['shino', 'nagi'], wall: ['ren', 'sou'], river: ['kaya', 'nagi'] };
const BY_SHAPE = { sea: { big: 'kaya', small: 'sou', glass: 'kaya' }, wall: { big: 'kaya', small: 'nagi', glass: 'nagi' }, river: { big: 'sou', small: 'sou', glass: 'shino' } };
export const worries = (g) => [...BY_PLACE[g.place].map((id) => [id, g.place]), [BY_SHAPE[g.place][g.shape], g.shape]];
export const left = (g) => worries(g).filter(([id]) => !g.fix[id]).map(([id]) => id);
export const mend = (g, id, helper) => { const C = CARE[id]; g.fix[id] = helper ? C.help[helper][0] : C.plain[0]; if (helper && !g.deep.includes(id)) g.deep.push(id); return g.fix[id]; };
export const nods = (g) => ALL.filter((id) => !left(g).includes(id));
export const passes = (g) => nods(g).length * 2 > ALL.length; // 半分より多くが、うなずいた時。プレイヤーは、答えを変えられない。変えられるのは案だけ
export const has = (g, f) => Object.values(g.fix).includes(f);
// 最初に家へ入る人：わけを聞いた人、直した人の順。いなければ、心配していた人
export const enter = (g) => g.deep[0] || Object.keys(g.fix)[0] || worries(g)[0][0];
// 運ぶ人の候補3人。前に行った人は、あとにまわす
export const carriers = (g, m) => { const n = { wood: 0, stone: 2, glass: 4 }[m], L = ALL.map((_, i) => ALL[(i + n) % 5]), was = Object.values(g.got); return [...L.filter((x) => !was.includes(x)), ...L.filter((x) => was.includes(x))].slice(0, 3); };
export const save = (g) => JSON.stringify(g);
export function load(s) { let d; try { d = JSON.parse(s); } catch (e) { return null; } return d && d.v === V && Number.isInteger(d.step) && d.fix && Array.isArray(d.deep) && d.got && (d.step < 3 || (BY_SHAPE[d.place] && BY_SHAPE[d.place][d.shape])) ? { ...create(), ...d } : null; }
