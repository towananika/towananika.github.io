// 白の試作（/play/light/core/）の中身。画面なし・node でも動く（play/tools/core-sim.js で試す）。
// 2026-12-20 ひびき「おすすめで」→ 企画書（/play/light/plan/）の「本質」だけを遊べる形にした試作。
// 本質：ちがう色の仲間と、相手の予告を読んで答え、3色をつないで「白」にする。
// 遊び方：相手の頭の上に予告（7つ）が出る → 輪が的に重なる瞬間に、答える子の顔を押す → 白ゲージ3で白。
// 迷いどころ3つ（企画書「核を深くする」）：
//   1 ぴったりを狙うか（早め＝いいね+1、重なった瞬間＝ぴったり+2、遅れ＝空ぶり）
//   2 いちばん合う子をいま使うか（答えた子は約5秒ひと息。合わない子で答えると効き目は半分）
//   3 白をいつ使うか（相手の「ためる」にぶつけると2倍でくずせる）
// 決まり：開けた場所・相手はしずめる（倒さない）・負けても何も失わない。数字は3つ（光・白ゲージ・腕→試作では腕なし）。
(function (root) {
  'use strict';
  const KINDS = {
    strike: { em: '✊', name: '強打' },
    charge: { em: '➡️', name: '突進' },
    shell: { em: '🛡️', name: '殻' },
    fly: { em: '🪽', name: '空へ' },
    split: { em: '✳️', name: '分かれる' },
    drain: { em: '🌀', name: '吸う' },
    gather: { em: '⏳', name: 'ためる' }
  };
  // c: 0 赤 1 緑 2 青。best＝いちばんよく答えられる予告
  const ALLIES = [
    { id: 'rina', name: 'リナ', c: 0, best: 'shell', weapon: '拳' },
    { id: 'haru', name: 'ハル', c: 0, best: 'charge', weapon: '剣' },
    { id: 'yuna', name: 'ユナ', c: 0, best: 'strike', weapon: '盾と槍' },
    { id: 'mio', name: 'ミオ', c: 1, best: 'fly', weapon: '弓' },
    { id: 'coco', name: 'ココ', c: 1, best: 'split', weapon: '投げる' },
    { id: 'sora', name: 'ソラ', c: 2, best: 'drain', weapon: '鈴の杖' }
  ];
  const FOES = [
    { id: 'aseri', name: '焦りの影', c: 0, week: 1, hp: 216, atk: 0.47, fav: ['strike', 'charge'], place: '夕方の広場', say: 'がんばりすぎて休めない人から、こぼれた影' },
    { id: 'awase', name: '合わせすぎの影', c: 1, week: 2, hp: 221, atk: 0.5, fav: ['fly', 'split'], place: '川原', say: '本音を飲みこむ人から、こぼれた影' },
    { id: 'hie', name: 'ひとりの冷えの影', c: 2, week: 3, hp: 251, atk: 0.66, fav: ['shell', 'drain'], place: '夜の屋上', say: 'ひとりで閉じこもる人から、こぼれた影' },
    { id: 'mado', name: '窓の影', c: 3, week: 4, hp: 222, atk: 0.51, fav: ['strike', 'charge', 'shell', 'fly', 'split', 'drain'], place: '学校の中庭', say: '影が集まった、眠り灯のかけら', boss: true }
  ];
  // 数字（core-sim.js で合わせた。相手ごとの hp・atk は「上手が約90秒・ふつうが約8割勝つ」に合わせた 2026-12-20）
  const P = {
    dt: 0.05, T: 2.4, perfect: 0.13, early: 0.75, rest: 4.5, gap: 1.6, gap2: 0.9, twoAt: 0.7, twoP: 0.45,
    auto: 0.25, whiteMul: 3, whiteT: 8, whiteHit: 5, breakHit: 50, shellMul: 0.3,
    hitFull: 4.5, hitPerfect: 6, hitHalf: 2,
    strike: 14, charge: 8, split: 6.5, drainHeal: 4.5, drainHit: 5, shellT: 6, flyT: 5, gatherT: 3.6, gatherHit: 35,
    gatherAt: 0.4, gatherEvery: 22, favP: 0.65, limit: 180, hp: 100
  };

  function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }

  function newBattle(foeId, teamIds, seed) {
    const f = FOES.find((x) => x.id === foeId) || FOES[0];
    const atk = f.atk || 1;
    const team = teamIds.slice(0, 3).map((id) => { const a = ALLIES.find((x) => x.id === id); return { id: a.id, name: a.name, c: a.c, best: a.best, hp: P.hp, rest: 0 }; });
    return {
      v: 1, t: 0, foe: { id: f.id, name: f.name, hp: f.hp, max: f.hp, atk, shellT: 0, flyT: 0, boss: !!f.boss, fav: f.fav },
      team, rings: [], gauge: 0, whiteT: 0, nextAt: 1.2, gatherNext: -1, gathers: 0,
      st: { intents: 0, read: 0, perfect: 0, half: 0, white: 0, broke: 0 },
      ev: [], over: null, seed: (seed >>> 0) || 1, r: null, n: 0
    };
  }
  function R(b) { if (!b.r) b.r = rng(b.seed + b.n * 7919); b.n++; return b.r(); }
  function canWhite(b) {
    if (b.gauge < 3 || b.over) return false;
    const cs = new Set(b.team.filter((a) => a.hp > 0).map((a) => a.c));
    return cs.has(0) && cs.has(1) && cs.has(2);
  }
  function hasRGB(teamIds) { const cs = new Set(teamIds.map((id) => (ALLIES.find((a) => a.id === id) || {}).c)); return cs.has(0) && cs.has(1) && cs.has(2); }
  function alive(b) { return b.team.filter((a) => a.hp > 0); }
  function say(b, k, x) { b.en = (b.en || 0) + 1; b.ev.push(Object.assign({ k, t: b.t, i: b.en }, x || {})); if (b.ev.length > 40) b.ev.shift(); }

  function pickKind(b) {
    const fav = b.foe.fav, all = ['strike', 'charge', 'shell', 'fly', 'split', 'drain'];
    if (R(b) < P.favP) return fav[Math.floor(R(b) * fav.length)];
    return all[Math.floor(R(b) * all.length)];
  }
  function spawn(b) {
    const ratio = b.foe.hp / b.foe.max;
    if (b.gatherNext < 0 && ratio <= P.gatherAt) b.gatherNext = b.t;
    if (b.gatherNext >= 0 && b.t >= b.gatherNext && !b.rings.some((r) => r.kind === 'gather')) {
      b.rings.push({ kind: 'gather', t0: b.t, T: P.gatherT, slot: 2 });
      b.gatherNext = b.t + P.gatherEvery; b.gathers++; b.st.intents++;
      say(b, 'gather');
      b.nextAt = b.t + P.gatherT + P.gap; return;
    }
    const two = ratio <= P.twoAt && R(b) < P.twoP;
    b.rings.push({ kind: pickKind(b), t0: b.t, T: P.T, slot: 0 }); b.st.intents++;
    if (two) { b.rings.push({ kind: pickKind(b), t0: b.t + P.gap2, T: P.T, slot: 1 }); b.st.intents++; }
    b.nextAt = b.t + P.T + (two ? P.gap2 : 0) + P.gap;
  }
  function hurtFoe(b, n) {
    if (n <= 0) return;
    b.foe.hp = Math.max(0, b.foe.hp - n);
    if (b.foe.hp <= 0 && !b.over) { b.over = 'win'; say(b, 'win'); }
  }
  function hurtAlly(b, a, n) {
    if (!a || a.hp <= 0) return;
    a.hp = Math.max(0, a.hp - n);
    if (a.hp <= 0) say(b, 'down', { id: a.id });
    if (!alive(b).length && !b.over) { b.over = 'lose'; say(b, 'lose'); }
  }
  // 予告の結果。m＝1 答えなし、0.5 合わない子で答えた、0 合う子で答えた
  function land(b, kind, m) {
    if (m <= 0) return;
    m *= b.foe.atk || 1;
    const al = alive(b);
    const one = al[Math.floor(R(b) * al.length)];
    if (kind === 'strike') hurtAlly(b, one, P.strike * m);
    else if (kind === 'charge') al.forEach((a) => hurtAlly(b, a, P.charge * m));
    else if (kind === 'shell') b.foe.shellT = Math.max(b.foe.shellT, P.shellT * m);
    else if (kind === 'fly') b.foe.flyT = Math.max(b.foe.flyT, P.flyT * m);
    else if (kind === 'split') al.forEach((a) => hurtAlly(b, a, P.split * m));
    else if (kind === 'drain') { b.foe.hp = Math.min(b.foe.max, b.foe.hp + P.drainHeal * m); hurtAlly(b, one, P.drainHit * m); }
    else if (kind === 'gather') al.forEach((a) => hurtAlly(b, a, P.gatherHit * m));
  }
  // いま押せる輪（的に近い順）と、押した時の判定
  function target(b) {
    let best = null;
    for (const r of b.rings) {
      const left = r.t0 + r.T - b.t;
      if (left > P.early || left < -P.perfect) continue;
      if (!best || left < best.left) best = { r, left };
    }
    return best;
  }
  function press(b, idx) {
    if (b.over) return { ok: false, why: 'over' };
    const a = b.team[idx];
    if (!a || a.hp <= 0) return { ok: false, why: 'down' };
    if (a.rest > 0) return { ok: false, why: 'rest' };
    const tg = target(b);
    if (!tg) { say(b, 'early', { id: a.id }); return { ok: false, why: 'early' }; }
    const r = tg.r, perfect = Math.abs(tg.left) <= P.perfect;
    const match = a.best === r.kind;
    b.rings.splice(b.rings.indexOf(r), 1);
    a.rest = P.rest;
    let gain = 0;
    if (r.kind === 'gather') { land(b, 'gather', 0.5); b.st.half++; say(b, 'half', { id: a.id, kind: r.kind }); return { ok: true, q: 'half', kind: r.kind }; }
    if (match) { gain = perfect ? 2 : 1; hurtFoe(b, perfect ? P.hitPerfect : P.hitFull); b.st.read++; if (perfect) b.st.perfect++; }
    else { gain = perfect ? 1 : 0; land(b, r.kind, 0.5); hurtFoe(b, P.hitHalf); b.st.half++; }
    b.gauge = Math.min(3, b.gauge + gain);
    const q = match ? (perfect ? 'perfect' : 'good') : 'half';
    say(b, q, { id: a.id, kind: r.kind, gain });
    return { ok: true, q, kind: r.kind, gain };
  }
  function white(b) {
    if (!canWhite(b)) return { ok: false };
    b.gauge = 0; b.whiteT = P.whiteT; b.st.white++;
    b.foe.shellT = 0; b.foe.flyT = 0;
    const g = b.rings.find((r) => r.kind === 'gather');
    if (g) { b.rings.splice(b.rings.indexOf(g), 1); b.st.broke++; b.st.read++; hurtFoe(b, P.breakHit); say(b, 'break'); return { ok: true, broke: true }; }
    hurtFoe(b, P.whiteHit); say(b, 'white');
    return { ok: true, broke: false };
  }
  function step(b, dt) {
    if (b.over) return;
    dt = dt || P.dt;
    b.t += dt;
    for (const a of b.team) if (a.rest > 0) a.rest = Math.max(0, a.rest - dt);
    if (b.whiteT > 0) b.whiteT = Math.max(0, b.whiteT - dt);
    if (b.foe.shellT > 0) b.foe.shellT = Math.max(0, b.foe.shellT - dt);
    if (b.foe.flyT > 0) b.foe.flyT = Math.max(0, b.foe.flyT - dt);
    // 自動の攻め（ひと息中・休んでいる子は攻めない）
    if (b.foe.flyT <= 0) {
      const n = b.team.filter((a) => a.hp > 0 && a.rest <= 0).length;
      let d = n * P.auto * dt * (b.whiteT > 0 ? P.whiteMul : 1);
      if (b.foe.shellT > 0 && b.whiteT <= 0) d *= P.shellMul;
      hurtFoe(b, d);
    }
    if (b.over) return;
    // 答えられなかった輪
    for (const r of b.rings.slice()) {
      if (b.t > r.t0 + r.T + P.perfect) { b.rings.splice(b.rings.indexOf(r), 1); land(b, r.kind, 1); say(b, 'miss', { kind: r.kind }); if (b.over) return; }
    }
    if (!b.rings.length && b.t >= b.nextAt) spawn(b);
    if (b.t >= P.limit && !b.over) { b.over = 'lose'; say(b, 'time'); }
  }
  function result(b) {
    const s = b.st;
    return { win: b.over === 'win', time: Math.round(b.t), read: s.read, intents: s.intents, perfect: s.perfect, white: s.white, broke: s.broke };
  }

  const api = { KINDS, ALLIES, FOES, P, rng, newBattle, step, press, white, canWhite, hasRGB, target, result };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LightCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
