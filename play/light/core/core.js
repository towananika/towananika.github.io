// 白の試作 第2版（/play/light/core/）の中身。画面なし・node でも動く（play/tools/core-sim.js で試す）。
// 2026-12-20 ひびき「ゲームのこの仕方はブル赤ではないようだ」→ 戦い方をブルーアーカイブ型（しくみだけ）に作り直した。
//   仲間3人は自分で前に進んで戦う。プレイヤーは、たまっていくコストでスキルカードを押す。腕の見せどころは「いつ」と「どこに」。
// 企画の本質はそのまま：ちがう色の仲間と、相手の予告を読んで答え、3色をつないで「白」にする。
//   予告＝ボスの大技だけ（地面の円＝強打、⏳＝ためる）。3色のスキルを続けて使うと白（ためるを止められるのは白だけ）。
// 前の版（顔を押して予告に答える）は v1/ に残してある。数字の決め方は play/tools/core-sim.js。
// 決まり：開けた場所・隠れない・相手はしずめる（倒さない）・負けても何も失わない。
// 2026-12-20 ひびき「オートチェスで戦略的な移動、判断などできればいいな」→ 並び（3×3の盤）を足した。
//   戦いの前と、ボスの波の前に、3人を盤に置く。列（前・中・後ろ）で届く・ねらわれるが変わり、段（上・中・下）の散らし方で強打に入る人数が変わる。
//   3人はその並びのまま進む（いちばん前の列の子が届くまで）。代わりに「ココの玉で強打の構えを止める」をやめた（強打の答えは並びかユナの盾）。
(function (root) {
  'use strict';
  // 野原は横 x（右へ進む）・たて y 0〜20。1u ≒ 歩幅くらい
  // skill.aim：'foe'＝相手1人をねらう / 'area'＝地面の1点（円の中に効く）
  const ALLIES = [
    { id: 'rina', name: 'リナ', c: 0, weapon: '拳', range: 7, dps: 7, hp: 150,
      ex: { name: 'まっすぐの一撃', cost: 3, aim: 'foe', em: '✊', what: '相手1人に大きく効く' } },
    { id: 'haru', name: 'ハル', c: 0, weapon: '剣', range: 8, dps: 6, hp: 140,
      ex: { name: '横なぎ', cost: 3, aim: 'area', r: 10, em: '🗡️', what: '円の中の相手みんなに効く' } },
    { id: 'yuna', name: 'ユナ', c: 0, weapon: '盾と槍', range: 9, dps: 5, hp: 170,
      ex: { name: '盾の壁', cost: 2, aim: 'area', r: 11, em: '🛡️', what: '円の中の仲間を6秒まもる（強打も止める）' } },
    { id: 'mio', name: 'ミオ', c: 1, weapon: '弓', range: 30, dps: 5, hp: 100,
      ex: { name: 'ねらい撃ち', cost: 3, aim: 'foe', em: '🏹', what: '遠くの相手1人にいちばん大きく効く' } },
    { id: 'coco', name: 'ココ', c: 1, weapon: '投げる', range: 20, dps: 4, hp: 110,
      ex: { name: 'まぶしい玉', cost: 2, aim: 'area', r: 9, em: '✳️', what: '円の中の相手を3秒止める' } },
    { id: 'sora', name: 'ソラ', c: 2, weapon: '鈴の杖', range: 22, dps: 3, hp: 110,
      ex: { name: 'やすらぎの鈴', cost: 2, aim: 'area', r: 14, em: '🔔', what: '円の中の仲間を回復' } }
  ];
  // 1週目の4つの相手（企画書 #foes）。それぞれ3つの波（小さな影→小さな影→ボス）
  const FOES = [
    { id: 'aseri', name: '焦りの影', c: 0, week: 1, place: '夕方の広場', say: 'がんばりすぎて休めない人から、こぼれた影', hp: 820, atk: 1, slamEvery: 9, small: 3 },
    { id: 'awase', name: '合わせすぎの影', c: 1, week: 2, place: '川原', say: '本音を飲みこむ人から、こぼれた影', hp: 860, atk: 1, slamEvery: 10, small: 4 },
    { id: 'hie', name: 'ひとりの冷えの影', c: 2, week: 3, place: '夜の屋上', say: 'ひとりで閉じこもる人から、こぼれた影', hp: 900, atk: 0.97, slamEvery: 9, small: 3 },
    { id: 'mado', name: '窓の影', c: 3, week: 4, place: '学校の中庭', say: '影が集まった、眠り灯のかけら', hp: 960, atk: 0.93, slamEvery: 9, small: 4, boss: true }
  ];
  // 盤：列 col 0＝前・1＝中・2＝後ろ（前から何u下がるか）、段 row 0＝上・1＝中・2＝下（野原のたて y）
  const COLX = [0, -7, -14], ROWY = [3, 10, 17];
  const P = {
    dt: 0.05, limit: 180,
    cost0: 3, costMax: 10, costRate: 0.55, // 1秒に0.55（約1.8秒で1つ）
    exMul: 1,
    rinaHit: 70, haruHit: 45, mioHit: 95, cocoHit: 15, stunT: 3, guardT: 6, heal: 45,
    allySpeed: 6, foeSpeed: 3, bossSpeed: 2,
    smallHp: 70, smallDps: 3.2, smallRange: 8, shooterRange: 24, shooterDps: 2.4,
    bossDps: 4.5, bossRange: 14,
    slamWind: 2.6, slamR: 10, slamHit: 55,
    gatherAt: 0.5, gatherEvery: 26, gatherWind: 7, gatherHit: 85,
    chainT: 6, whiteT: 10, whiteMul: 2.5, whiteHit: 40, breakHit: 160
  };

  function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  function R(b) { if (!b.r) b.r = rng(b.seed); return b.r(); }
  function hasRGB(teamIds) { const cs = new Set(teamIds.map((id) => (ALLIES.find((a) => a.id === id) || {}).c)); return cs.has(0) && cs.has(1) && cs.has(2); }
  function say(b, k, x) { b.en = (b.en || 0) + 1; b.ev.push(Object.assign({ k, t: b.t, i: b.en }, x || {})); if (b.ev.length > 60) b.ev.shift(); }
  const d2 = (a, x, y) => Math.hypot(a.x - x, (a.y - y) * 1.2);

  // はじめの並び（何も置かないとき）：届く距離の短い順に前から、みんな中の段（＝固まる。強打に全員入る）
  function autoPlace(teamIds) {
    const order = teamIds.map((id, i) => ({ i, r: (ALLIES.find((x) => x.id === id) || {}).range || 0 })).sort((p, q) => p.r - q.r);
    const out = []; order.forEach((o, k) => { out[o.i] = { col: Math.min(2, k), row: 1 }; });
    return out;
  }
  function okPlace(pl, n) {
    if (!Array.isArray(pl) || pl.length < n) return false;
    const seen = new Set();
    for (let i = 0; i < n; i++) { const q = pl[i]; if (!q || !(q.col >= 0 && q.col <= 2 && q.row >= 0 && q.row <= 2)) return false; const k = (q.col | 0) * 3 + (q.row | 0); if (seen.has(k)) return false; seen.add(k); }
    return true;
  }
  function setPlace(b, pl) {
    if (!okPlace(pl, b.team.length)) pl = autoPlace(b.team.map((a) => a.id));
    b.team.forEach((a, i) => { a.col = pl[i].col | 0; a.row = pl[i].row | 0; a.x = b.ax + COLX[a.col]; a.y = ROWY[a.row]; });
  }
  function newBattle(foeId, teamIds, seed, place) {
    const f = FOES.find((x) => x.id === foeId) || FOES[0];
    const team = teamIds.slice(0, 3).map((id) => {
      const a = ALLIES.find((x) => x.id === id);
      return { id: a.id, name: a.name, c: a.c, x: 0, y: 10, col: 0, row: 1, hp: a.hp, max: a.hp, range: a.range, dps: a.dps, ex: a.ex, guard: 0, flash: 0 };
    });
    const b = {
      v: 3, t: 0, def: f, foeId: f.id, team, foes: [], wave: 0, cost: P.cost0, ax: 14, phase: null,
      chain: [], whiteT: 0, slamNext: 0, gatherNext: -1,
      st: { ex: 0, white: 0, broke: 0, slams: 0, slamOK: 0, gathers: 0 },
      ev: [], over: null, seed: (seed >>> 0) || 1, r: null, fx: [], pops: []
    };
    setPlace(b, place);
    nextWave(b);
    return b;
  }
  // 並びの見立て（画面の助言用）：強打の円にいちばん多く入る人数、前の列が戦う間合いで届かない子
  function placeInfo(teamIds, pl) {
    const m = teamIds.map((id, i) => ({ id, a: ALLIES.find((x) => x.id === id), x: COLX[pl[i].col], y: ROWY[pl[i].row], col: pl[i].col }));
    let slamMax = 0;
    for (const p of m) slamMax = Math.max(slamMax, m.filter((q) => d2(q, p.x, p.y) <= P.slamR).length);
    const fc = Math.min(...m.map((q) => q.col)), stop = Math.min(...m.filter((q) => q.col === fc).map((q) => q.a.range));
    const noReach = m.filter((q) => q.a.range < stop + (COLX[fc] - q.x)).map((q) => q.id);
    const front = m.filter((q) => q.col === fc).map((q) => q.id);
    return { slamMax, noReach, front };
  }
  // ボスの波の前の並べ直し（b.phase==='place' のあいだ時間は止まる）
  function place(b, pl) {
    if (b.phase !== 'place') return false;
    setPlace(b, pl);
    b.phase = null; nextWave(b);
    return true;
  }
  function front(b) { const al = alive(b); return al.length ? Math.max(...al.map((a) => a.x)) : 0; }
  function alive(b) { return b.team.filter((a) => a.hp > 0); }
  function foesAlive(b) { return b.foes.filter((e) => e.hp > 0); }
  function nextWave(b) {
    b.wave++;
    const f = b.def, x0 = front(b) + 34;
    const n = b.wave === 3 ? 2 : f.small + (b.wave === 2 ? 1 : 0);
    for (let i = 0; i < n; i++) {
      const shooter = (i % 3 === 2);
      b.foes.push({ kind: shooter ? 'shooter' : 'small', x: x0 + R(b) * 10 + (shooter ? 8 : 0), y: 3 + R(b) * 14, hp: P.smallHp, max: P.smallHp,
        dps: (shooter ? P.shooterDps : P.smallDps) * f.atk, range: shooter ? P.shooterRange : P.smallRange, speed: P.foeSpeed, stun: 0, c: f.c });
    }
    if (b.wave === 3) {
      b.foes.push({ kind: 'boss', x: x0 + 12, y: 10, hp: f.hp, max: f.hp, dps: P.bossDps * f.atk, range: P.bossRange, speed: P.bossSpeed, stun: 0, c: f.c, wind: null });
      b.slamNext = b.t + 5;
    }
    say(b, 'wave', { n: b.wave });
  }
  function boss(b) { return b.foes.find((e) => e.kind === 'boss' && e.hp > 0) || null; }
  function nearestFoe(b, x, y) { let best = null, bd = 1e9; for (const e of foesAlive(b)) { const d = d2(e, x, y); if (d < bd) { bd = d; best = e; } } return best; }
  // 見せ方のため（画面だけが使う。数字・光）：大きな一撃は b.pops、ふだんの攻めは e.got にためる
  function hurtFoe(b, e, n, big) {
    if (!e || e.hp <= 0 || n <= 0) return;
    n = Math.min(n, e.hp);
    e.hp = Math.max(0, e.hp - n);
    if (big) { b.pops.push({ x: e.x, y: e.y, n, big, t: b.t, foe: true }); if (b.pops.length > 30) b.pops.shift(); } else e.got = (e.got || 0) + n;
    if (e.hp <= 0) { say(b, 'calm', { kind: e.kind }); if (e.kind === 'boss' && !b.over) { b.over = 'win'; say(b, 'win'); } }
  }
  function hurtAlly(b, a, n) {
    if (!a || a.hp <= 0 || n <= 0) return;
    if (a.guard > 0) n *= 0.15;
    a.hp = Math.max(0, a.hp - n); a.flash = 0.2; a.got = (a.got || 0) + n;
    if (a.hp <= 0) say(b, 'down', { id: a.id });
    if (!alive(b).length && !b.over) { b.over = 'lose'; say(b, 'lose'); }
  }
  function canEx(b, idx) { const a = b.team[idx]; return !!a && a.hp > 0 && !b.over && b.cost >= a.ex.cost; }
  // スキルを使う。x,y＝ねらった地面（'foe' のときは一番近い相手に吸いつく）
  function ex(b, idx, x, y) {
    if (!canEx(b, idx)) return { ok: false };
    const a = b.team[idx], k = a.ex;
    b.cost -= k.cost; b.st.ex++;
    const mul = b.whiteT > 0 ? 1.3 : 1;
    let tgt = null;
    if (a.id === 'rina' || a.id === 'mio') {
      tgt = nearestFoe(b, x, y); if (!tgt) { b.cost += k.cost; b.st.ex--; return { ok: false }; }
      x = tgt.x; y = tgt.y;
      hurtFoe(b, tgt, (a.id === 'rina' ? P.rinaHit : P.mioHit) * mul, a.id);
    } else if (a.id === 'haru') {
      for (const e of foesAlive(b)) if (d2(e, x, y) <= k.r) hurtFoe(b, e, P.haruHit * mul, a.id);
    } else if (a.id === 'coco') {
      for (const e of foesAlive(b)) if (d2(e, x, y) <= k.r) { hurtFoe(b, e, P.cocoHit * mul, a.id); e.stun = Math.max(e.stun, P.stunT); }
    } else if (a.id === 'yuna') {
      for (const m of alive(b)) if (d2(m, x, y) <= k.r) m.guard = P.guardT;
    } else if (a.id === 'sora') {
      for (const m of alive(b)) if (d2(m, x, y) <= k.r) m.hp = Math.min(m.max, m.hp + P.heal);
    }
    b.fx.push({ k: a.id, x, y, r: k.r || 4, t: b.t, c: a.c });
    if (b.fx.length > 12) b.fx.shift();
    say(b, 'ex', { id: a.id, x, y });
    // 3色の連携：chainT 秒のうちに赤・緑・青のスキル → 白
    b.chain = b.chain.filter((q) => b.t - q.t <= P.chainT && q.c !== a.c);
    b.chain.push({ c: a.c, t: b.t });
    if (b.chain.length >= 3) { b.chain = []; white(b); }
    return { ok: true, x, y };
  }
  function white(b) {
    b.whiteT = P.whiteT; b.st.white++;
    const bo = boss(b);
    if (bo && bo.wind && bo.wind.k === 'gather') { bo.wind = null; b.st.broke++; hurtFoe(b, bo, P.breakHit, 'white'); say(b, 'break'); }
    else { for (const e of foesAlive(b)) hurtFoe(b, e, P.whiteHit, 'white'); say(b, 'white'); }
  }
  function chainState(b) { return b.chain.filter((q) => b.t - q.t <= P.chainT).map((q) => q.c); }

  function step(b, dt) {
    if (b.over || b.phase) return;
    dt = dt || P.dt;
    b.t += dt;
    b.cost = Math.min(P.costMax, b.cost + P.costRate * dt);
    if (b.whiteT > 0) b.whiteT = Math.max(0, b.whiteT - dt);
    const al = alive(b), fa = foesAlive(b);
    // 仲間：並びのまま進む。いちばん前の列の子がみな相手に届いたら止まり、届く子はみな自動で攻める
    const near = (a) => { let tg = null, bd = 1e9; for (const e of fa) { const d = Math.abs(e.x - a.x); if (d < bd) { bd = d; tg = e; } } return tg; };
    const fc = al.length ? Math.min(...al.map((a) => a.col)) : 0;
    const go = !fa.length || al.some((a) => a.col === fc && !(near(a) && near(a).x - a.x <= a.range));
    if (go) b.ax += P.allySpeed * dt;
    for (const a of al) {
      if (a.guard > 0) a.guard = Math.max(0, a.guard - dt);
      if (a.flash > 0) a.flash -= dt;
      a.x = b.ax + COLX[a.col]; a.mv = go;
      const tg = near(a);
      if (tg && tg.x - a.x <= a.range) { a.tg = tg; hurtFoe(b, tg, a.dps * dt * (b.whiteT > 0 ? P.whiteMul : 1)); } else a.tg = null;
    }
    if (b.over) return;
    // 相手
    const bo = boss(b);
    for (const e of foesAlive(b)) {
      if (e.stun > 0) { e.stun = Math.max(0, e.stun - dt); continue; }
      if (e.wind) continue; // 大技の構え中は動かない
      let tg = null, bd = 1e9;
      for (const a of alive(b)) { const d = d2(a, e.x, e.y); if (d < bd) { bd = d; tg = a; } }
      if (!tg) break;
      if (bd > e.range) { e.x -= e.speed * dt; e.y += Math.sign(tg.y - e.y) * Math.min(Math.abs(tg.y - e.y), e.speed * 0.4 * dt); e.tg = null; }
      else { e.tg = tg; hurtAlly(b, tg, e.dps * dt); }
      if (b.over) return;
    }
    // ボスの大技（予告）：強打＝地面の円、ためる＝⏳
    if (bo && !b.over) {
      if (b.gatherNext < 0 && bo.hp / bo.max <= P.gatherAt) b.gatherNext = b.t;
      if (bo.wind) {
        bo.wind.left -= dt;
        if (bo.wind.left <= 0) {
          const w = bo.wind; bo.wind = null;
          if (w.k === 'slam') {
            let hitAny = false, guarded = true;
            for (const a of alive(b)) if (d2(a, w.x, w.y) <= P.slamR) { hitAny = true; if (a.guard <= 0) guarded = false; hurtAlly(b, a, P.slamHit * b.def.atk); }
            if (!hitAny || guarded) { b.st.slamOK++; say(b, 'slamSafe'); } else say(b, 'slamHit');
          } else { for (const a of alive(b)) hurtAlly(b, a, P.gatherHit * b.def.atk); say(b, 'gatherHit'); }
          if (b.over) return;
        }
      } else if (bo.stun <= 0 && Math.abs(bo.x - front(b)) < 24) {
        if (b.gatherNext >= 0 && b.t >= b.gatherNext) {
          bo.wind = { k: 'gather', left: P.gatherWind, T: P.gatherWind }; b.gatherNext = b.t + P.gatherEvery; b.st.gathers++; say(b, 'gather');
        } else if (b.t >= b.slamNext) {
          // いちばん仲間が多く入る所をねらう
          let best = null, bn = -1;
          for (const a of alive(b)) { const n = alive(b).filter((m) => d2(m, a.x, a.y) <= P.slamR).length; if (n > bn) { bn = n; best = a; } }
          bo.wind = { k: 'slam', left: P.slamWind, T: P.slamWind, x: best.x, y: best.y }; b.slamNext = b.t + P.slamWind + b.def.slamEvery * (0.8 + R(b) * 0.4); b.st.slams++; say(b, 'slam');
        }
      }
    }
    if (!foesAlive(b).length && b.wave < 3) { if (b.wave === 2) { b.phase = 'place'; say(b, 'place'); } else nextWave(b); }
    if (b.t >= P.limit && !b.over) { b.over = 'lose'; say(b, 'time'); }
  }
  function result(b) {
    const s = b.st;
    return { win: b.over === 'win', time: Math.round(b.t), ex: s.ex, white: s.white, broke: s.broke, gathers: s.gathers, slams: s.slams, slamOK: s.slamOK };
  }

  const api = { ALLIES, FOES, P, COLX, ROWY, autoPlace, okPlace, place, placeInfo, rng, newBattle, step, ex, canEx, white, chainState, hasRGB, result, boss, alive, foesAlive, nearestFoe, front, d2 };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.LightCore = api;
})(typeof window !== 'undefined' ? window : globalThis);
