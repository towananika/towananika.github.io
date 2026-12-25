// いっしょに歩く人の意志（動かしていない人）。1人に1つ。見える物・聞こえる物だけで決め、物理へ渡す入力を返す。画面なし・node でも動く
// const m = mind('kaya', { seed, saved }); const i = m.step(dt, sense) → { x, z, hold, dash, act, say, look, feel }
// sense = { me: { x, y, z, yaw, v, mode, air }, lead: 動かされている人 { x, y, z, yaw, v } か null, near: [{ id, x, y, z }], things: [{ kind: 'sea' | 'sign' | 'bench' | 'lamp' | 'view', x, y, z }], path: [[x, z], …] 通れる点, hour: 0〜24 }。ない物は省いてよい
// say は鍵：'look:sea' など。文は MATE（下）から m.line(鍵) で取る
'use strict';
const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), D = (a, b) => Math.hypot(a.x - b.x, a.z - b.z), wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
export const FAR = 14, LOST = 24, STILL = 4; // m：これより遠いと追いかける、とても遠い／秒：手をはなして、自分で動き出すまで（プレイヤー側で使う）
// gap＝いっしょに歩く時の間（m。負は前）、side＝横、slow＝気づくまでの秒、like＝気になる物、ahead＝先に行く長さ、go＝先に行きたい気持ち
export const HABIT = {
  nagi: { gap: 2.6, side: -0.9, slow: 1.5, ahead: 0, like: { sea: 1, bench: 0.6, view: 0.6, lamp: 0.5, sign: 0.15 }, stay: 7, think: 1.2 },
  ren: { gap: 1.2, side: 1.6, slow: 0.2, ahead: 4, go: 0.42, like: { sign: 1, view: 0.7, lamp: 0.6, sea: 0.4, bench: 0.1 }, stay: 3.2, think: 0.4 },
  kaya: { gap: 1.4, side: 1.2, slow: 0.5, ahead: 9, go: 1, like: { view: 0.6, sea: 0.5, lamp: 0.5, bench: 0.3, sign: 0.3 }, stay: 4.5, think: 0.7 }
};
export const MATE = {
  nagi: { 'look:sea': ['……海、光ってる'], 'look:bench': ['ここ、座れそう'], 'look:view': ['遠くまで見える'], 'look:lamp': ['……さっき、何か光った'], 'look:sign': ['何か、書いてある'], back: ['……あ、行きすぎた'], tired: ['ちょっと、休みたい'], ok: ['……なんか、こっちが気になった'], chase: ['待って'] },
  ren: { 'look:sea': ['海だ！'], 'look:bench': ['ベンチ、発見'], 'look:view': ['いい眺め！'], 'look:lamp': ['あれ、何だろ'], 'look:sign': ['なになに……？'], off: ['ちょっと、あっち見てくる！'], tired: ['足、重いかも'], ok: ['よし、あっち！'], chase: ['おーい、置いてかないで'] },
  kaya: { 'look:sea': ['海、見えるね'], 'look:bench': ['ここで、座って待ってるね'], 'look:view': ['きれい。こっち来て'], 'look:lamp': ['あそこ、光ってる'], 'look:sign': ['お知らせだ'], front: ['あ、また先に来ちゃった'], tired: ['少し、休もう'], ok: ['あっち、行ってみよう'], chase: ['いま行く'] }
};
export function mind(id, o = {}) {
  const H = HABIT[id] || HABIT.nagi, S = { seed: (o.seed || 1) >>> 0, tire: 0, seen: [], no: 0, day: 0, n: 0 }; if (o.saved && o.saved.v === 1) for (const k of ['tire', 'no']) if (Number.isFinite(o.saved[k])) S[k] = clamp(o.saved[k], 0, k === 'no' ? 3 : 1);
  const rand = () => { let t = (S.seed = (S.seed + 0x6d2b79f5) >>> 0); t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  let act = { id: 'with', t: 0 }, way = 1, time = 0, stuck = 0, best = 1e9, dodge = 0, still = 0, ask = null, last = null, askT = -9, slowT = null, say = null, chase = false, turnAt = 0, offT = -99; const speak = (k) => { if (MATE[id] && MATE[id][k] && (say == null)) say = k; }, go = (a) => { act = { t: 0, ...a }; best = 1e9; stuck = 0; };
  // 点へ向かう。道の点があれば、行き先に近づく点を通る
  function to(me, p, top, sense, out) { const d = D(me, p); let q = p; if (d > 12 && sense.path && sense.path.length) { let m = null; for (const [x, z] of sense.path) { const a = { x, z }, u = D(me, a); if (u < 3 || u > 16) continue; const v = u + D(a, p) * 1.15; if (!m || v < m.v) m = { a, v }; } if (m && D(m.a, p) < d - 1) q = m.a; }
    if (d < best - 0.15) { best = d; stuck = 0; } else stuck += out.dt; if (stuck > 1.2 && dodge <= 0) { dodge = 0.7; way = rand() < 0.5 ? 1 : -1; stuck = 0; best = d + 1; } let a = Math.atan2(q.x - me.x, q.z - me.z); if (dodge > 0) { dodge -= out.dt; a += 1.1 * way; out.hold = dodge > 0.45; }
    for (const n of sense.near || []) { const b = wrap(Math.atan2(n.x - me.x, n.z - me.z) - a); if (D(me, n) < 1.3 && Math.abs(b) < 0.8) a -= Math.sign(b || 1) * 0.9; } const k = clamp((d - 0.4) / 2.2, 0, 1) * top; out.x = Math.sin(a) * k; out.z = Math.cos(a) * k; return d; }
  // 次にすること。点を付けて、くじで選ぶ（town.js と同じ考え方）
  function pick(sense) { const me = sense.me, L = sense.lead, C = [{ id: 'with', v: 0.5 }], calm = !L || L.v < 0.6; if (S.tire > 0.7) C.push({ id: 'rest', v: 0.6 * S.tire }); if (calm && still > 3) C.push({ id: 'idle', v: 0.25 });
    for (const x of sense.things || []) { const d = D(me, x), key = `${x.kind}${Math.round(x.x / 6)},${Math.round(x.z / 6)}`; if (d > 14 || S.seen.includes(key)) continue; const far = L ? D(L, x) : 0; if (far > 13) continue; const v = (H.like[x.kind] || 0) * (calm ? 1.15 : 0.7) * (1 - d / 22); if (v > 0.12) C.push({ id: 'look', x, key, v }); }
    if (L && H.ahead && L.v > 0.8) C.push({ id: 'ahead', v: H.go }); const m = Math.max(...C.map((c) => c.v)), B = C.filter((c) => c.v > m * 0.5), s = B.reduce((a, c) => a + c.v ** 2, 0); let r = rand() * s; for (const c of B) if ((r -= c.v ** 2) <= 0) return c; return B[B.length - 1]; }
  const beside = (L, gap, side) => { const s = Math.sin(L.yaw), c = Math.cos(L.yaw); return { x: L.x - s * gap + c * side, z: L.z - c * gap - s * side }; };

  function step(dt, sense) {
    const me = sense.me, L = sense.lead, out = { x: 0, z: 0, hold: false, dash: false, act: 'stand', say: null, look: null, feel: { squint: 0, knit: 0, brow: 0, sad: 0, smile: 0, shrug: 0, tire: clamp((S.tire - 0.5) * 2, 0, 1) }, dt }; time += dt; act.t += dt; still = L && L.v > 0.6 ? 0 : still + dt; S.tire = clamp(S.tire + (me.v > 3 ? dt / 420 : me.v > 0.5 ? dt / 2400 : -dt / 150), 0, 1);
    const eye = (p, h) => { out.look = [p.x, (p.y == null ? me.y : p.y) + (h == null ? 1.45 : h), p.z]; }, d = L ? D(me, L) : 0;
    if (ask) { if (ask.t == null) ask.t = time; const el = time - ask.t, k = ask.kind; // 頼まれたこと：0.5秒より前に動き出す
      if (k === 'wait') { out.act = 'wait'; if (el > 20) ask = null; } else { const p = k === 'come' ? L : ask.at; if (!p) ask = null; else { const e = to(me, p, 1, sense, out); out.act = 'go'; eye(p, 1.2); if (e < (k === 'come' ? 1.9 : 1.1) || el > 40) { ask = null; speak('ok'); go({ id: 'idle', until: 2.5 }); } } } }
    else if (L && (d > FAR || (chase && d > 5))) { if (!chase && d > LOST * 0.8) speak('chase'); chase = true; act = { id: 'with', t: 0 }; to(me, L, 1, sense, out); out.dash = d > LOST; out.act = 'chase'; eye(L); }
    else { chase = false; const A = act;
      if (A.id === 'with') { if (L) { const p = beside(L, H.gap, H.side), e = D(me, p); if (e > 1.1 || L.v > 0.6) to(me, p, clamp(L.v / 5.4 + e * 0.12, 0.25, 1), sense, out); else eye(L); out.act = 'with'; // リツァムは、長くとなりにいると、少しはなれる
          if (id === 'ren' && still > 6 && d < 3.6 && time - offT > 25) { const a = rand() * 6.283; go({ id: 'off', at: { x: me.x + Math.sin(a) * 5, z: me.z + Math.cos(a) * 5 } }); speak('off'); offT = time; } else if (A.t > 1.6 + H.think) { const n = pick(sense); if (n.id === 'look') { S.seen.push(n.key); if (S.seen.length > 24) S.seen.shift(); } go(n); } } else if (A.t > 2 + H.think) { const n = pick(sense); if (n.id === 'look') S.seen.push(n.key); go(n); } }
      else if (A.id === 'look') { const x = A.x, near = D(me, x); if (A.t < H.slow && L) { to(me, beside(L, H.gap, H.side), clamp(L.v / 5.4 + 0.2, 0, 1), sense, out); out.act = 'with'; if (id === 'nagi') A.pass = true; } // ミヴォンは、少し行きすぎてから気づく
        else { if (!A.on) { A.on = act.t; if (A.pass && L && L.v > 0.6) speak('back'); else speak('look:' + x.kind); } eye(x, x.kind === 'sea' || x.kind === 'view' ? 0.4 : 0.8); const reach = x.kind === 'sign' ? 1.4 : x.kind === 'bench' ? 0.8 : 99; if (near > reach && A.t < 9) { to(me, x, 0.45, sense, out); out.act = 'go'; } else { out.act = x.kind === 'bench' ? 'sit' : 'look'; out.yaw = Math.atan2(x.x - me.x, x.z - me.z); out.feel.smile = 0.3; } if (A.t > A.on + H.stay + (reach < 99 ? 4 : 0) || (L && d > FAR * 0.85)) go({ id: 'with' }); } }
      else if (A.id === 'ahead') { if (!L) go({ id: 'with' }); else { if (!A.wait) { if (L.v > 0.6) turnAt = L.yaw; const p = { x: L.x + Math.sin(turnAt) * H.ahead + Math.cos(turnAt) * 1, z: L.z + Math.cos(turnAt) * H.ahead - Math.sin(turnAt) * 1 }; const e = to(me, p, 1, sense, out); out.act = 'ahead'; out.dash = L.v > 3; const f = (me.x - L.x) * Math.sin(turnAt) + (me.z - L.z) * Math.cos(turnAt); if (f > H.ahead * 0.8 || e < 1 || A.t > 10) { A.wait = A.t; if (rand() < 0.35) speak('front'); } } else { out.act = 'wait'; eye(L); out.yaw = Math.atan2(L.x - me.x, L.z - me.z); out.feel.smile = d < 5 ? 0.5 : 0.15; if (d < 3.2 || A.t > A.wait + 8 || (L.v > 0.6 && (me.x - L.x) * Math.sin(L.yaw) + (me.z - L.z) * Math.cos(L.yaw) < 0)) go({ id: 'with' }); } } }
      else if (A.id === 'off') { const e = to(me, A.at, 0.45, sense, out); out.act = 'go'; if (e < 0.8 || A.t > 5) go({ id: 'idle', until: 5 }); }
      else if (A.id === 'rest') { if (!A.on) { A.on = 1; speak('tired'); } out.act = 'rest'; out.feel.tire = Math.max(out.feel.tire, 0.5); if (S.tire < 0.45 || (L && d > FAR * 0.7)) go({ id: 'with' }); }
      else { out.act = 'idle'; if (L && Math.sin(time * 0.7) > 0.2) eye(L); if (A.t > (A.until || 5) || (L && L.v > 0.6 && d > 4)) go({ id: 'with' }); } }
    out.say = say; say = null; delete out.dt; return out;
  }
  // 頼む：{ kind: 'go' | 'wait' | 'come', at: { x, z }, must }。返り { ok, how }。つかれている時だけ、1日3回までことわり、休む案を先に出す。もう一度頼めば行く
  function asked(c) { if (time - askT < 0.5) return { ok: false, how: 'soon' }; askT = time; const same = last && last.kind === c.kind && (c.kind !== 'go' || Math.hypot(last.at.x - c.at.x, last.at.z - c.at.z) < 6); if (!c.must && c.kind !== 'wait' && !same && S.no < 3 && S.tire > 0.85) { S.no++; last = c; ask = null; go({ id: 'rest' }); return { ok: false, how: 'other', act: 'rest' }; } last = null; ask = { ...c }; best = 1e9; stuck = 0; return { ok: true, how: c.kind }; }
  return { id, step, ask: asked, stop: () => { ask = null; }, dawn: () => { S.no = 0; S.tire = 0; }, save: () => ({ v: 1, tire: +S.tire.toFixed(3), no: S.no }), line: (k) => { const a = MATE[id][k]; return a ? a[Math.floor(rand() * a.length)] : ''; }, get act() { return ask ? ask.kind : act.id; } };
}
