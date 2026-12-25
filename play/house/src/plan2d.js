// 平面図（SVG）。3D と同じ plans.js から描く。上が北
import { Kit } from './house.js';
import * as F from './furniture.js';
import { rng } from './tex.js';
class Flat extends Kit {
  constructor() { super({}); this.s = []; }
  add() {} ball() {}
  M() { return { clone: () => this.M(), multiply: () => this.M() }; }
  r(x, n, w, d, y, o) { if (o.rx || o.rz) return; const [a, b] = this.p(x - w / 2, n - d / 2), [c, e] = this.p(x + w / 2, n + d / 2); this.s.push({ y, k: 'r', a: Math.min(a, c), b: Math.max(b, e), w: Math.abs(c - a), d: Math.abs(e - b), q: o.r ? .06 : .02 }); }
  box(x, n, w, d, h, y0, mat, color, o = {}) { if (y0 + h < 2.3 && w * d > .02 && Math.max(w, d) > .2) this.r(x, n, w, d, y0 + h, o); if (o.solid) this.solid(x - w / 2, n - d / 2, x + w / 2, n + d / 2); }
  cyl(x, n, r0, r1, h, y0, mat, color, o = {}) { const r = Math.max(r0, r1); if (!o.rx && !o.rz && y0 + h < 1.3 && r > .07) { const [a, b] = this.p(x, n); this.s.push({ y: y0 + h, k: 'c', a, b, r }); } }
}
const f = v => +v.toFixed(3);
export function drawPlan(P, { labels = true, thumb = false } = {}) {
  const [bx, bn, bw, bd] = P.box, m = thumb ? .5 : .9, dk = P.deck.map(d => d[1]), top = bn + bd + m, X0 = Math.min(bx, ...P.deck.map(d => d[0])) - m, W = Math.max(bx + bw, ...P.deck.map(d => d[2])) + m - X0, N0 = Math.min(bn, ...dk) - m, H = top - N0, Y = n => top - n; let o = '';
  for (const [a, b, c, d] of P.deck) { o += `<rect class="dk" x="${a}" y="${Y(d)}" width="${f(c - a)}" height="${f(d - b)}"/>`; if (!thumb) for (let n = b + .15; n < d; n += .15) o += `<path class="dl" d="M${a} ${f(Y(n))}H${c}"/>`; }
  for (const [x, n, w, d, wet] of P.floors) o += `<rect class="${wet ? 'wt' : 'fl'}" x="${x}" y="${f(Y(n + d))}" width="${w}" height="${d}"/>`;
  if (!thumb) { const K = new Flat(); P.furnish(K, F, { cl: '#fff', r: rng(11), S: {} }); K.s.sort((a, b) => a.y - b.y); let sn = 0; for (const q of [...K.s, { y: 9, k: 'x' }]) { if (!sn && q.y > .06) { sn = 1; o += '<path class="sn" d=""/>'; } if (q.k !== 'x') o += q.k === 'r' ? `<rect class="fu" x="${f(q.a)}" y="${f(Y(q.b))}" width="${f(q.w)}" height="${f(q.d)}" rx="${q.q}"/>` : `<circle class="fu" cx="${f(q.a)}" cy="${f(Y(q.b))}" r="${f(q.r)}"/>`; } }
  o += '<path class="rt" d=""/>';
  const wall = (w, t, side) => { const [x0, n0, x1, n1] = w.p, L = Math.hypot(x1 - x0, n1 - n0), ux = (x1 - x0) / L, un = (n1 - n0) / L, at = (s, k = 0) => `${f(x0 + ux * s + un * k)} ${f(Y(n0 + un * s - ux * k))}`; let s = 0; const seg = (a, b) => { if (b - a > .01) o += `<path class="wl" stroke-width="${t}" d="M${at(a)}L${at(b)}"/>`; };
    for (const q of [...(w.o || [])].sort((a, b) => a.a - b.a)) { seg(s - (s ? 0 : t / 2), q.a); s = q.b; if (q.t === 'win' || q.t === 'slide') { o += `<path class="gb" stroke-width="${t}" d="M${at(q.a)}L${at(q.b)}"/><path class="gl" d="M${at(q.a, -.03)}L${at(q.t === 'slide' ? (q.a + q.b) / 2 + .1 : q.b, -.03)}M${at(q.t === 'slide' ? (q.a + q.b) / 2 - .1 : q.a, .03)}L${at(q.b, .03)}"/>`; } else if (!thumb && q.door) { const S = q.door, D = q.b - q.a, a = S > 0 ? q.b : q.a - D, k = .09 * (q.side || 1); o += `<path class="dr" d="M${at(a, k)}L${at(a + D, k)}"/>`; } } seg(s, L + t / 2); };
  P.inn.forEach(w => wall(w, .1)); P.ext.forEach(w => wall(w, .18));
  if (labels && !thumb) for (const [t, x, n, a] of P.rooms) o += `<g class="rm" data-room="${t}"><text x="${x}" y="${f(Y(n))}">${t}</text><text class="ar" x="${x}" y="${f(Y(n) + (thumb ? 0 : Math.min(.4, .28 * W / 9.3)))}">${a}㎡</text></g>`;
  if (!thumb) { const x = X0 + W - .5; o += `<g class="nt"><path d="M${f(x)} .28v.62M${f(x - .13)} .46L${f(x)} .26L${f(x + .13)} .46"/><text x="${f(x)}" y="1.16">北</text></g><g class="nt"><path d="M${f(X0 + .3)} ${f(H - .22)}h2M${f(X0 + .3)} ${f(H - .3)}v.16M${f(X0 + 2.3)} ${f(H - .3)}v.16"/><text x="${f(X0 + 2.62)}" y="${f(H - .15)}">2 m</text></g><g class="me" visibility="hidden"><path d="M0 0L-.42 -.8A.9 .9 0 0 1 .42 -.8Z"/><circle r=".15"/></g>`; }
  return { svg: `<svg style="--fs:${f(Math.min(.47, .33 * W / 9.3))}px" viewBox="${f(X0)} 0 ${f(W)} ${f(H)}" role="img" aria-label="${P.name}の平面図">${o}</svg>`, Y };
}
