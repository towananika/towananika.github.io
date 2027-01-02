// 台本 → { だれ: [文, …] }。使い方：node list.mjs <nagi.js> <ren.js> <player.js> …（出てくる全員の文を集める）
// who のない文は、その台本の主人公のひとり言。hint・end は画面の文なので、声にしない
import { pathToFileURL } from 'node:url'; import { resolve } from 'node:path';
const out = {}, NOT = new Set(['partner', 'hint', 'end']);
const add = (w, t) => { const L = out[w] || (out[w] = []); if (!L.includes(t)) L.push(t); };
const walk = (v, me) => { if (typeof v === 'string') add(me, v); else if (Array.isArray(v)) v.forEach((x) => walk(x, me)); else if (v && typeof v.text === 'string') add(v.who || me, v.text); else if (v) for (const n in v) if (!NOT.has(n)) walk(v[n], me); };
for (const f of process.argv.slice(2)) { const M = await import(pathToFileURL(resolve(f)).href); for (const k in M) if (k === 'player') for (const w in M[k]) walk(M[k][w], w); else walk(M[k], k); }
console.log(JSON.stringify(out));
