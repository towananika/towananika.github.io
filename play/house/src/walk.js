// 歩く：通れる場所のます目と、道さがし
import { PLACES, groundAt } from './land.js';
import { FLOOR, wx, wz } from './house.js';
const X0 = -26, Z0 = -20, C = .14, NX = 360, NZ = 330, RAD = .19;
export class Grid {
  constructor(obst, plan, place) {
    const b = this.b = new Uint8Array(NX * NZ), P = PLACES[place];
    for (let j = 0; j < NZ; j += 1) for (let i = 0; i < NX; i += 1) { const x = X0 + i * C, z = Z0 + j * C; if (i % 4 === 0 && j % 4 === 0) { const h = groundAt(place, x, z), v = h < P.water + .5 ? 1 : 0; for (let q = 0; q < 4; q++) for (let k = 0; k < 4; k++) if (j + q < NZ && i + k < NX) b[(j + q) * NX + i + k] = v; } }
    for (const [a, c, d, e] of obst) for (let j = Math.max(0, Math.ceil((c - RAD - Z0) / C)); j <= Math.min(NZ - 1, (e + RAD - Z0) / C); j++) for (let i = Math.max(0, Math.ceil((a - RAD - X0) / C)); i <= Math.min(NX - 1, (d + RAD - X0) / C); i++) b[j * NX + i] = 1;
    this.in = [...plan.found.map(([x, n, w, d]) => [wx(x), wz(n + d), wx(x + w), wz(n)]), ...plan.deck.map(([x0, n0, x1, n1]) => [wx(x0), wz(n1), wx(x1), wz(n0)])]; this.place = place;
  }
  free(x, z) { const i = Math.round((x - X0) / C), j = Math.round((z - Z0) / C); return i > 0 && j > 0 && i < NX - 1 && j < NZ - 1 && !this.b[j * NX + i]; }
  height(x, z) { return this.in.some(r => x > r[0] - .15 && x < r[2] + .15 && z > r[1] - .15 && z < r[3] + .15) ? FLOOR : groundAt(this.place, x, z) + .02; }
  near(x, z) { const i0 = Math.round((x - X0) / C), j0 = Math.round((z - Z0) / C); for (let r = 0; r < 40; r++) { let best = null, bd = 1e9; for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) { if (Math.max(Math.abs(i), Math.abs(j)) !== r) continue; const a = i0 + i, b = j0 + j; if (a > 0 && b > 0 && a < NX - 1 && b < NZ - 1 && !this.b[b * NX + a]) { const d = i * i + j * j; if (d < bd) bd = d, best = [X0 + a * C, Z0 + b * C]; } } if (best) return best; } return null; }
  clear(a, b) { const d = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.ceil(d / (C * .5)); for (let i = 0; i <= n; i++) if (!this.free(a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n)) return false; return true; }
  path(from, to) {
    const s = this.near(...from), t = this.near(...to); if (!s || !t) return null; const id = p => Math.round((p[1] - Z0) / C) * NX + Math.round((p[0] - X0) / C), S = id(s), E = id(t);
    const D = new Float32Array(NX * NZ).fill(1e9), prev = new Int32Array(NX * NZ).fill(-1), Q = [[S]], nb = [[1, 1], [-1, 1], [NX, 1], [-NX, 1], [NX + 1, 1.414], [NX - 1, 1.414], [-NX + 1, 1.414], [-NX - 1, 1.414]]; D[S] = 0;
    for (let q = 0; q < Q.length; q++) { const L = Q[q]; if (!L) continue; for (const u of L) { if (D[u] < q - 1e-3 || D[u] >= q + 1) continue; if (u === E) { q = 1e9; break; } for (const [o, w] of nb) { const v = u + o; if (this.b[v] || (w > 1 && (this.b[u + (Math.abs(o) > 1 ? Math.sign(o) * NX : 0)]))) continue; const d = D[u] + w; if (d < D[v] - 1e-4) { D[v] = d; prev[v] = u; (Q[Math.floor(d)] ||= []).push(v); } } } }
    if (D[E] > 1e8) return null; let P = []; for (let u = E; u !== -1; u = prev[u]) P.push([X0 + (u % NX) * C, Z0 + Math.floor(u / NX) * C]); P.reverse();
    const out = [P[0]]; let i = 0; while (i < P.length - 1) { let j = P.length - 1; while (j > i + 1 && !this.clear(P[i], P[j])) j--; out.push(P[j]); i = j; } return out;
  }
}
export const pathLen = p => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
