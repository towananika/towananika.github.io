// 台本 → { だれ: [文, …] }。使い方：node list.mjs <主人公の id> <台本.js> [player.js …]
// who のない文は、主人公のひとり言。hint・end は画面の文なので、声にしない
import { pathToFileURL } from 'node:url'; import { resolve } from 'node:path';
const [, , hero, ...files] = process.argv, out = {}, NOT = new Set(['partner', 'hint', 'end']);
const add = (w, t) => { const L = out[w] || (out[w] = []); if (!L.includes(t)) L.push(t); };
const walk = (v, k) => { if (NOT.has(k)) return; if (typeof v === 'string') add(hero, v); else if (Array.isArray(v)) v.forEach((x) => walk(x)); else if (v && typeof v.text === 'string') add(v.who || hero, v.text); else if (v) for (const n in v) walk(v[n], n); };
for (const f of files) { const M = await import(pathToFileURL(resolve(f)).href); walk(M[hero] || (M.player && M.player[hero])); }
console.log(JSON.stringify(out));
