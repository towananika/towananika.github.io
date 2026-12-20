// ひかりのこ（/play/light/）の中身。画面なし・node でも動く（play/tools/light-sim.js で試す）。
// 2026-12-20 ひびき「世界一のブランド価値を持つものを作ってみたい」→「ゲーム」「２Dのみ」「世界観を深めよう」
//   →「まずは私が楽しめるものを作ろう」。芯＝「ちがう光をまぜると白」、顔＝光の子（カードで決定）。
// 好きな形（メモリ game-taste）：育てる → 見て応援する。世界はトライアスロン（赤・緑・青の国、9人、眠り灯）。
// 1日＝ ①3つ育てる ②仲間の光の子を2人えらぶ ③光あわせ（自動で戦い、タイミングよく押して応援）。
// 赤・緑・青のいちばん少ない色ぶん×色のそろい方だけ「白い光」が強い → 自分の子と仲間の色をまぜて、かたよりを埋めるのが作戦。
// 10日目は眠り灯。ふつうの光はほとんど吸われ、白い光でだけしずめられる（倒さない。しずまると仲間になる）。
(function (root) {
  'use strict';
  const ACTS = [
    { id: 'run', name: '走る', em: '🏃', d: [3, 0, 0], say: 'からだがポカポカする！' },
    { id: 'lift', name: '重いものを運ぶ', em: '📦', d: [3, 0, 1], say: 'ぼく、力持ちになったかも' },
    { id: 'forest', name: '森を歩く', em: '🌳', d: [0, 3, 0], say: '葉っぱの音、すき' },
    { id: 'help', name: 'だれかを手伝う', em: '🤝', d: [1, 3, 0], say: 'ありがとうって言われた' },
    { id: 'book', name: '本を読む', em: '📖', d: [0, 0, 3], say: 'しらないことが、まだいっぱい' },
    { id: 'stars', name: '星を見る', em: '🌌', d: [0, 1, 3], say: '遠くの光も、ぼくと同じ光かな' },
    { id: 'rest', name: 'ゆっくり休む', em: '🛏️', d: [1, 1, 1], say: 'やすむのも、だいじ' }
  ];
  // 9人（トライアスロンの3年生。色と口ぐせは triathlon-handoff-2026-12-02.md）。仲間になるのは、その人の光の子
  const FRIENDS = [
    { id: 'akari', name: 'アカリ', c: 0, line: '考えるより先に、一発いこ！' },
    { id: 'shion', name: 'シオン', c: 0, line: '礼を欠いた勝ちに、意味はありません' },
    { id: 'tsubasa', name: 'ツバサ', c: 0, line: '……うん、やってみる' },
    { id: 'shizuku', name: 'シズク', c: 1, line: '……見てて' },
    { id: 'kai', name: 'カイ', c: 1, line: '……別に。気にしてない' },
    { id: 'minato', name: 'ミナト', c: 1, line: 'ねえねえ、こっちに道あったよ！' },
    { id: 'riku', name: 'リク', c: 2, line: '首席の俺に任せとけって' },
    { id: 'rui', name: 'ルイ', c: 2, line: '僕も、まだ知らないことばかりだよ' },
    { id: 'seira', name: 'セイラ', c: 2, line: '大丈夫、ゆっくりでいいよ' }
  ];
  const BOSS_DAY = 10;
  const P = { hit: 0.3, white: 3.2, gaugeAuto: 9, gaugeCheer: 26, cheerMul: 1.6, guardMul: 0.45, bossHit: 0.08, bossMul: 1.3, bossAtk: 1.2, hp0: 90, hpD: 50, atk0: 6, atkD: 2 };

  function rng(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  function newGame(name, seed) {
    return { v: 1, name: (name || 'ひかりのこ').slice(0, 12), day: 1, rgb: [5, 5, 5], seed: (seed >>> 0) || 1, wins: 0, calmed: 0, season: 1, log: [], friends: [] };
  }
  // その日に出る4つ（日と seed で決まる。開き直しても同じ）
  function offers(g) {
    const r = rng(g.seed * 31 + g.day * 977 + g.season * 7), a = ACTS.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a.slice(0, 4);
  }
  function grow(g, ids) {
    const said = [];
    for (const id of ids.slice(0, 3)) { const a = ACTS.find((x) => x.id === id); if (!a) continue; for (let k = 0; k < 3; k++) g.rgb[k] += a.d[k]; said.push(a.say); }
    return said;
  }
  function friendRgb(f, day, season) {
    const d = day + (season - 1) * BOSS_DAY, main = 6 + 2.3 * d, sub = 2 + 0.6 * d, o = [sub, sub, sub];
    o[f.c] = main; return o.map((x) => Math.round(x));
  }
  const total = (c) => c[0] + c[1] + c[2];
  const stage = (c) => { const t = total(c); return t >= 150 ? 3 : t >= 70 ? 2 : 1; };   // 1 光の粒・2 光の子・3 灯の子
  const STAGE = ['', '光の粒', '光の子', '灯（ともしび）の子'];

  function isBoss(g) { return g.day % BOSS_DAY === 0; }
  function battleStart(g, friendIds) {
    const team = [{ id: 'me', name: g.name, rgb: g.rgb.slice() }];
    for (const id of friendIds.slice(0, 2)) { const f = FRIENDS.find((x) => x.id === id); if (f) team.push({ id: f.id, name: f.name + 'の子', rgb: friendRgb(f, g.day, g.season), line: f.line }); }
    const sum = [0, 1, 2].map((k) => team.reduce((s, t) => s + t.rgb[k], 0));
    const d = g.day + (g.season - 1) * BOSS_DAY, boss = isBoss(g);
    let hp = P.hp0 + P.hpD * d, atk = P.atk0 + P.atkD * d;
    if (boss) { hp *= P.bossMul; atk *= P.bossAtk; }
    const glow = Math.round(45 + total(sum) * 0.45);
    const lo = Math.min(...sum), bal = lo / (total(sum) / 3);   // bal＝色のそろい方（1がぴったり白）
    return { team, sum, bal, white: Math.round(P.white * lo * bal), boss, foe: { name: boss ? '眠り灯' : '影', hp: Math.round(hp), max: Math.round(hp), atk: Math.round(atk) }, glow, glowMax: glow, gauge: 0, turn: 0, over: false, won: false };
  }
  // 1手すすめる。順番は 自分・仲間1・仲間2・敵 のくり返し。cheered＝その手で応援（敵の手なら守る）が決まったか
  function step(b, cheered) {
    if (b.over) return null;
    const who = b.turn % 4; b.turn++;
    let ev;
    if (who === 3) {
      const dmg = Math.round(b.foe.atk * (cheered ? P.guardMul : 1));
      b.glow = Math.max(0, b.glow - dmg); ev = { kind: 'foe', dmg, guard: !!cheered };
    } else if (b.gauge >= 100) {
      b.gauge = 0; const dmg = b.white; b.foe.hp = Math.max(0, b.foe.hp - dmg); ev = { kind: 'white', who, dmg };
    } else {
      const t = b.team[who] || b.team[0];
      let dmg = total(t.rgb) * P.hit * (cheered ? P.cheerMul : 1);
      if (b.boss) dmg *= P.bossHit;
      dmg = Math.max(1, Math.round(dmg)); b.foe.hp = Math.max(0, b.foe.hp - dmg);
      b.gauge = Math.min(100, b.gauge + P.gaugeAuto + (cheered ? P.gaugeCheer : 0));
      ev = { kind: 'hit', who, dmg, cheer: !!cheered };
    }
    if (b.foe.hp <= 0) { b.over = true; b.won = true; } else if (b.glow <= 0) { b.over = true; b.won = false; }
    return ev;
  }
  // 戦いのあと。勝ったら次の日へ（負けても次の日へ進むが、ほうびの +1 はない）。10日目に勝つと眠り灯がしずまり、次の季節
  function finish(g, b, friendIds) {
    const rec = { day: g.day, season: g.season, won: b.won, foe: b.foe.name, friends: friendIds.slice(0, 2) };
    g.log.push(rec); if (g.log.length > 60) g.log.shift();
    if (b.won) { g.wins++; for (let k = 0; k < 3; k++) g.rgb[k] += 1; }
    let calmed = false;
    if (b.boss && b.won) { g.calmed++; calmed = true; g.season++; g.day = 1; }
    else g.day++;
    if (b.boss && !b.won) g.day--;   // 眠り灯に負けたら、もう一度10日目（育ててから挑みなおす）
    return { calmed };
  }
  const API = { ACTS, FRIENDS, BOSS_DAY, P, STAGE, rng, newGame, offers, grow, friendRgb, total, stage, isBoss, battleStart, step, finish };
  if (typeof module !== 'undefined' && module.exports) module.exports = API; else root.Light = API;
})(this);
