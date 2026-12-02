/* とわな・言語学習 — タップだけで遊べる、3分のことば旅。
   記録はこのブラウザの localStorage（towana-lang-v1）だけ。サーバーなし。
   パックは data/*.js。ふつうの言語（units に words/sentences、spell にスペル矯正）と、
   新しい言語（reform: true。letters に文字と音、units に [ふつう, 新つづり, 意味, ★]）の2種類。 */
(() => {
  'use strict';
  const PACKS = window.LANG_PACKS || {};
  const KEY = 'towana-lang-v1';
  const ROUND = 10;          // 1ラウンドの問題数（ボス1問を含む）
  const RUSH_SEC = 60;
  const TITLES = ['見習い', '灯りの旅人', 'ことば拾い', '港の通訳', '灯台守', '海図の読み手', 'ことばの船長', '灯りの賢者'];
  const app = document.getElementById('app');

  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const stars = n => '★'.repeat(n) + '☆'.repeat(3 - n);
  const graphemes = s => Array.from(String(s).normalize('NFC').matchAll(/\P{M}\p{M}*/gu), m => m[0]);

  /* ---------- 記録 ---------- */
  function load() { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } }
  const S = Object.assign({ lang: Object.keys(PACKS)[0], xp: 0, days: [], units: {}, items: {}, rush: {}, quest: null, sound: true }, load());
  if (!PACKS[S.lang]) S.lang = Object.keys(PACKS)[0];
  if (!S.lxp) S.lxp = S.xp ? { [S.lang]: S.xp } : {};   // 言語ごとの XP（島のレベル）。全体の S.xp は船長のレベル
  const lxpOf = id => S.lxp[id] || 0;
  let view = 'chart';
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 保存できなくても遊べる */ } }

  const fmt = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const today = () => fmt(new Date());
  const shiftDay = (s, n) => { const [y, m, d] = s.split('-').map(Number); return fmt(new Date(y, m - 1, d + n)); };
  function streak() {
    const set = new Set(S.days); let d = today(); if (!set.has(d)) d = shiftDay(d, -1);
    let n = 0; while (set.has(d)) { n++; d = shiftDay(d, -1); } return n;
  }
  const level = xp => { let n = 1; while (xp >= 25 * n * (n + 1)) n++; return n; };
  const lvStart = n => 25 * (n - 1) * n;
  const title = lv => TITLES[Math.min(TITLES.length - 1, Math.floor((lv - 1) / 2))];

  const QUESTS = [
    { id: 'xp', text: 'XP を 60 ためる', goal: 60 },
    { id: 'combo', text: '5問つづけて正解', goal: 5 },
    { id: 'rush', text: '60秒ラッシュを1回', goal: 1 }
  ];
  function quest() {
    if (!S.quest || S.quest.date !== today()) S.quest = { date: today(), xp: 0, combo: 0, rush: 0, bonus: false };
    return S.quest;
  }

  /* ---------- 音 ---------- */
  let ac = null;
  function tone(freqs, dur) {
    if (!S.sound) return;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      const t = ac.currentTime; dur = dur || 0.09;
      freqs.forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain(), s = t + i * dur;
        o.type = 'triangle'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, s); g.gain.exponentialRampToValueAtTime(0.14, s + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, s + dur);
        o.connect(g).connect(ac.destination); o.start(s); o.stop(s + dur + 0.02);
      });
    } catch (e) { /* 音なしで続ける */ }
  }
  const sfx = {
    good: c => tone(c >= 5 ? [660, 880, 1175] : [660, 880]),
    bad: () => tone([247, 196], 0.12),
    up: () => tone([523, 659, 784, 1047], 0.11)
  };
  // 読み上げ：その言語の声を端末から選ぶ。合う声がない端末では音声の問題を出さない
  //（声を指定しないと、韓国語や日本語の声が英語・中国語を読んでしまう端末がある）
  const hasSynth = 'speechSynthesis' in window;
  let voices = [];
  function loadVoices() { try { voices = speechSynthesis.getVoices() || []; } catch (e) { voices = []; } }
  const vlang = v => String(v.lang || '').toLowerCase().replace('_', '-');
  const vcache = {};
  function voiceFor(lang) {
    if (!voices.length) return null;
    if (vcache[lang] && voices.includes(vcache[lang])) return vcache[lang];
    const L = lang.toLowerCase(), base = L.split('-')[0];
    const good = v => /google|microsoft|natural|premium|enhanced|siri/i.test(v.name);
    let list;
    if (base === 'zh') {
      // 普通話（中国）を先に。広東語（zh-HK・yue）は使わない
      const rank = v => { const l = vlang(v); return l === 'zh-cn' || l.startsWith('cmn') || l.startsWith('zh-hans') ? 0 : l === 'zh-tw' || l === 'zh' ? 1 : 9; };
      list = voices.filter(v => rank(v) < 9).sort((x, y) => rank(x) - rank(y) || good(y) - good(x));
    } else {
      list = voices.filter(v => vlang(v) === L).sort((x, y) => good(y) - good(x))
        .concat(voices.filter(v => vlang(v).startsWith(base + '-') && vlang(v) !== L));
    }
    return (vcache[lang] = list[0] || null);
  }
  const canSpeakNow = () => hasSynth && !!voiceFor(pack().tts);
  function speak(text) {
    if (!text) return;
    const v = hasSynth && voiceFor(pack().tts);
    if (!v) return;
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = v; u.lang = v.lang; u.rate = 0.9;
      setTimeout(() => speechSynthesis.speak(u), 60);
    } catch (e) { /* 読み上げなしで続ける */ }
  }
  if (hasSynth) {
    loadVoices();
    try { speechSynthesis.addEventListener('voiceschanged', () => { loadVoices(); if (!R) (view === 'chart' ? chart() : home()); }); } catch (e) { /* 古いブラウザ */ }
  }
  const buzz = ms => { try { if (navigator.vibrate) navigator.vibrate(ms); } catch (e) { /* なし */ } };

  /* ---------- 問題のもと ---------- */
  const pack = () => PACKS[S.lang];
  const disp = (p, s) => p.sep === '' ? s.replace(/ /g, '') : s;   // 中国語の文はスペースを消して見せる
  function itemsOf(p) {
    if (p._items) return p._items;
    const out = [];
    if (p.reform) {
      p.letters.forEach(u => u.list.forEach(([w, m, ex, say, star]) => out.push({ k: p.id + '|l|' + w, kind: 'l', unit: u.id, w, m, ex, exOld: ex.split(' → ')[0], say, star })));
      p.units.forEach(u => u.words.forEach(([old, w, m, star, say, orig]) => out.push({ k: p.id + '|r|' + old, kind: 'r', unit: u.id, old, w, m, star, say: say || old, orig: orig || old })));
      return (p._items = out);
    }
    p.units.forEach(u => {
      u.words.forEach(([w, m, star, py]) => out.push({ k: p.id + '|w|' + w, kind: 'w', unit: u.id, w, m, star, py, say: w }));
      u.sentences.forEach(s => out.push(Object.assign({ k: p.id + '|s|' + s.s, kind: 's', unit: u.id, say: disp(p, s.s) }, s)));
    });
    (p.spell || []).forEach(u => u.words.forEach(([w, m, star, ...bad]) =>
      out.push({ k: p.id + '|p|' + w, kind: 'p', unit: u.id, w, m, star, bad, say: p.spellSayHead ? m.split(' ')[0] : w })));
    (p.roots || []).forEach(u => u.list.forEach(([w, m, ex, star]) => out.push({ k: p.id + '|g|' + w, kind: 'g', unit: u.id, w, m, ex, star, say: ex.split(/[（ ]/)[0] })));
    (p.build || []).forEach(u => u.list.forEach(([w, parts, gloss, m, star]) => out.push({ k: p.id + '|d|' + w, kind: 'd', unit: u.id, w, parts, gloss, m, star, say: w })));
    if (p.find !== false) p.units.forEach(u => u.sentences.forEach(s => out.push({ k: p.id + '|e|' + s.s, kind: 'e', unit: '_err', s: s.s, m: s.m, star: s.star })));
    return (p._items = out);
  }
  const stat = it => S.items[it.k] || { r: 0, w: 0, box: 0 };
  const weight = it => { const st = stat(it); return it.star * (1 + 2 * st.w) / (1 + st.box) + (st.r + st.w ? 0 : 1.5); };
  function weightedPick(list, n) {
    const pool = list.slice(), out = [];
    while (out.length < n && pool.length) {
      const total = pool.reduce((a, it) => a + weight(it), 0); let r = Math.random() * total, i = 0;
      for (; i < pool.length - 1; i++) { r -= weight(pool[i]); if (r <= 0) break; }
      out.push(pool.splice(i, 1)[0]);
    }
    return out;
  }

  // ふつうの英語：つづりの間違いを作る（データに書いていない語用）
  function misspell(w) {
    const out = new Set(), v = 'aeiou', tries = [
      () => { const i = 1 + Math.floor(Math.random() * (w.length - 3)); return w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2); },
      () => { const m = w.match(/(.)\1/); return m ? w.replace(m[0], m[1]) : null; },
      () => { const cs = [...w].map((c, i) => (!v.includes(c) && i > 0 && i < w.length - 1 && w[i + 1] !== c && w[i - 1] !== c) ? i : -1).filter(i => i > 0); if (!cs.length) return null; const i = pick(cs); return w.slice(0, i) + w[i] + w.slice(i); },
      () => { const vs = [...w].map((c, i) => v.includes(c) && i > 0 ? i : -1).filter(i => i > 0); if (!vs.length) return null; const i = pick(vs); const sw = { a: 'e', e: 'a', i: 'e', o: 'u', u: 'o' }[w[i]]; return w.slice(0, i) + sw + w.slice(i + 1); },
      () => w.includes('ie') ? w.replace('ie', 'ei') : w.includes('ei') ? w.replace('ei', 'ie') : null
    ];
    for (let k = 0; k < 40 && out.size < 3; k++) { const x = pick(tries)(); if (x && x !== w && x.length > 2) out.add(x); }
    return [...out];
  }
  const badOf = it => (it.bad && it.bad.length ? it.bad : misspell(it.w));

  // 新しい言語：つづりを「音のかたまり」に分ける（th・ee などは1枚のタイル）
  const TM = /[\u0304\u0301\u030C\u0300]/g;
  const TONES = ['\u0304', '\u0301', '\u030C', '\u0300'];
  const baseOf = g => g.normalize('NFD').replace(TM, '').normalize('NFC');
  function tokens(word, p) {
    const gs = graphemes(word).filter(g => g !== ' '), out = [];
    const ch = (p.chunks || []).slice().sort((a, b) => b.length - a.length);
    for (let i = 0; i < gs.length;) {
      const c = ch.find(c => gs.slice(i, i + c.length).join('') === c);
      if (c) { out.push(c); i += c.length; } else out.push(gs[i++]);
    }
    return out;
  }
  function altsOf(tok, p) {
    const tm = (tok.normalize('NFD').match(TM) || [''])[0], base = baseOf(tok), out = [];
    if (p.tones && tm) TONES.filter(t => t !== tm).forEach(t => out.push((base + t).normalize('NFC')));
    (p.swap || []).forEach(gr => { if (gr.includes(base)) gr.filter(x => x !== base).forEach(x => out.push((x[0] + tm + x.slice(1)).normalize('NFC'))); });
    return out;
  }
  // 「おしい」つづり：1か所だけ、まちがえやすいつづりに入れかえる
  function nearMiss(word, p, n) {
    const cands = new Set(), toks = tokens(word, p);
    toks.forEach((t, i) => altsOf(t, p).forEach(a => { const c = toks.slice(); c[i] = a; cands.add(c.join('')); }));
    (p.swap || []).forEach(gr => gr.forEach(m => { if (m.length > 1 && word.includes(m)) gr.filter(x => x !== m).forEach(x => cands.add(word.replace(m, x))); }));
    cands.delete(word);
    return shuffle([...cands]).slice(0, n);
  }

  function distract(it, field, n, kinds) {
    const all = itemsOf(pack()).filter(x => (kinds || ['w']).includes(x.kind) && x[field] !== it[field]);
    const same = shuffle(all.filter(x => x.unit === it.unit)), other = shuffle(all.filter(x => x.unit !== it.unit));
    const seen = new Set([it[field]]), out = [];
    for (const x of same.concat(other)) { if (!seen.has(x[field])) { seen.add(x[field]); out.push(x[field]); } if (out.length >= n) break; }
    return out;
  }
  const choice = (it, type, label, prompt, sub, answer, wrongs, extra) =>
    Object.assign({ it, type, label, prompt, sub, answer, opts: shuffle([answer].concat([...new Set(wrongs)].filter(x => x !== answer).slice(0, 3))) }, extra || {});

  function tilesQ(it, label, prompt, sub) {
    const p = pack(), toks = p.reform ? tokens(it.w, p) : graphemes(it.w).filter(g => g !== ' ');
    const decoys = [];
    for (let k = 0; k < 30 && decoys.length < 2; k++) { const a = altsOf(pick(toks), p); if (a.length) { const d = pick(a); if (!decoys.includes(d)) decoys.push(d); } }
    if (!decoys.length) decoys.push(...shuffle([...'aeioulrnst'].filter(c => !toks.includes(c))).slice(0, 2));
    return { it, type: 'tiles', label, prompt, sub, answer: toks.join(''), need: toks.length, chips: shuffle(toks.concat(decoys)), say: it.say };
  }
  // 新しい言語の「おしい」選択肢：まず元のつづり（昔のくせ）、つぎに1か所ちがい
  function wrongNew(it, p) {
    const w = [];
    if (it.orig && it.orig !== it.w) w.push(it.orig);
    w.push(...nearMiss(it.w, p, 4));
    if (w.length < 3) w.push(...distract(it, 'w', 3, ['r']));
    return w.slice(0, 3);
  }

  function makeQ(it, hard) {
    const p = pack();
    if (it.kind === 'l') {
      if (hard || Math.random() < 0.5) return choice(it, 'lhear', 'この音のつづりは？', it.m, '', it.w, distract(it, 'w', 3, ['l']), { say: it.say, sayBtn: true });
      return choice(it, 'letter', 'このつづりの音が入っている語は？', it.w, '', it.exOld, distract(it, 'exOld', 3, ['l']), { say: it.say, bigPrompt: true });
    }
    if (it.kind === 'r') {
      const t = hard ? 'conv' : pick(canSpeakNow() ? ['conv', 'conv', 'hear', 'read'] : ['conv', 'conv', 'pick', 'read']);
      if (t === 'conv') return tilesQ(it, 'つづりを矯正する', it.old, it.m + ' · 新しいつづりを組み立てる');
      if (t === 'read') return choice(it, 'read', '新つづりを読む', it.w, 'どの語？', it.old, distract(it, 'old', 3, ['r']), { say: it.say, bigPrompt: true });
      const wrong = wrongNew(it, p);
      if (t === 'hear') return choice(it, 'listen', '聞いて新つづりを選ぶ', '🔊', it.m, it.w, wrong, { say: it.say, auto: true });
      return choice(it, 'pick', '正しい新つづりは？', it.old, it.m, it.w, wrong);
    }
    if (it.kind === 'g') {
      if (hard || Math.random() < 0.5) return choice(it, 'grev', 'この意味の部品は？', it.m, '', it.w, distract(it, 'w', 3, ['g']));
      return choice(it, 'gmean', '部品の意味は？', it.w, '', it.m, distract(it, 'm', 3, ['g']));
    }
    if (it.kind === 'd') {
      if (hard || Math.random() < 0.5) {
        const others = [...new Set(itemsOf(p).filter(x => x.kind === 'd' && x !== it).flatMap(x => x.parts))].filter(x => !it.parts.includes(x));
        return { it, type: 'tiles', label: '部品で組み立てる', prompt: it.m, sub: it.gloss, answer: it.parts.join(''), need: it.parts.length, chips: shuffle(it.parts.concat(shuffle(others).slice(0, 2))), say: it.w };
      }
      return choice(it, 'guess', '分けて意味を当てる', it.parts.join(' · '), it.gloss, it.m, distract(it, 'm', 3, ['d']), { say: it.w, sayBtn: true });
    }
    if (it.kind === 'w') {
      const t = hard ? pick(['rev', 'listen']) : pick(canSpeakNow() ? ['mean', 'mean', 'rev', 'rev', 'listen'] : ['mean', 'rev']);
      if (t === 'mean') return choice(it, 'mean', '意味をえらぶ', it.w, it.py || '', it.m, distract(it, 'm', 3), { say: it.say, sayBtn: true });
      if (t === 'listen' && canSpeakNow()) return choice(it, 'listen', '聞いてえらぶ', '🔊', 'もう一度聞くときは 🔊 を押す', it.w, distract(it, 'w', 3), { say: it.say, auto: true });
      return choice(it, 'rev', p.name + 'をえらぶ', it.m, '', it.w, distract(it, 'w', 3));
    }
    if (it.kind === 's') {
      const words = it.s.split(' ');
      if (hard || (Math.random() < 0.5 && words.length <= 9)) return { it, type: 'order', label: 'ならべかえ', prompt: it.m, answer: words.join(' '), chips: shuffle(words), say: it.say };
      const blanked = disp(p, words.map(w => w.replace(/[.,!?！？。]+$/, '') === it.blank ? w.replace(it.blank, '＿＿＿') : w).join(' '));
      return choice(it, 'fill', '穴うめ', blanked, it.m, it.blank, it.opts.filter(o => o !== it.blank), { say: it.say });
    }
    if (it.kind === 'p') {
      if (p.tiles !== false && (hard || Math.random() < 0.34)) return tilesQ(it, 'つづりを組み立てる', it.m, '文字を順にタップ');
      return choice(it, 'spell', p.spellQ || '正しいつづりは？', it.m, '', it.w, badOf(it), { say: it.say });
    }
    // kind 'e': 文の中のつづりまちがいを見つける
    const words = it.s.split(' ');
    const cand = words.map((w, i) => /^[A-Za-z]{5,}/.test(w) ? i : -1).filter(i => i >= 0);
    const i = pick(cand.length ? cand : [0]);
    const core = words[i].match(/^[A-Za-z]+/)[0], tail = words[i].slice(core.length);
    const sp = itemsOf(p).find(x => x.kind === 'p' && x.w === core.toLowerCase());
    const wrong = pick(sp ? badOf(sp) : misspell(core.toLowerCase()));
    const shown = words.slice(); shown[i] = (core[0] === core[0].toUpperCase() ? wrong[0].toUpperCase() + wrong.slice(1) : wrong) + tail;
    return { it, type: 'find', label: 'まちがいを見つける', prompt: it.m, sub: 'つづりがおかしい語をタップ', words: shown, answer: i, fix: core, say: it.s };
  }

  /* ---------- ラウンド ---------- */
  let R = null, timer = null;
  const groups = p => p.reform
    ? [{ key: 'letters', title: '文字と音', list: p.letters }, { key: 'units', title: '矯正して覚えることば', list: p.units }]
    : [{ key: 'units', title: '単語と表現', list: p.units }].concat(p.spell ? [{ key: 'spell', title: p.spellTitle || 'スペル矯正', list: p.spell }] : [])
      .concat(p.roots ? [{ key: 'roots', title: p.rootsTitle || '語根', list: p.roots.concat(p.build || []) }] : []);
  const unitById = id => { for (const g of groups(pack())) { const u = g.list.find(x => x.id === id); if (u) return { u, g }; } return null; };
  function unitOpen(u, list) { const i = list.indexOf(u); return i <= 0 || (S.units[S.lang + '|' + list[i - 1].id] || 0) > 0; }
  // 間隔をあけた復習（ライトナー方式）：正解するたびに次の復習までの日数がのびる。まちがえたら今日もう一度
  const GAP = [0, 1, 2, 4, 7, 15, 30];
  const isDue = it => { const st = S.items[it.k]; return !!(st && st.last && shiftDay(st.last, GAP[Math.min(st.box, GAP.length - 1)]) <= today()); };
  function reviewList() {
    return itemsOf(pack()).filter(isDue)
      .sort((a, b) => b.star - a.star || stat(a).box - stat(b).box || stat(b).w - stat(a).w);
  }

  function startUnit(id) {
    const { u, g } = unitById(id), all = itemsOf(pack());
    const pool = all.filter(it => it.unit === id);
    let qs;
    if (g.key === 'spell' && pack().find !== false) {
      qs = weightedPick(pool, ROUND - 3).map(it => makeQ(it)).concat(weightedPick(all.filter(it => it.kind === 'e'), 2).map(it => makeQ(it)));
    } else {
      // 1つの島が10語より少なくても10問にする（2回目は別の形で出る）
      // まぜる練習：ほかの島で復習の日が来た語を2つまぜる
      const mixIn = reviewList().filter(it => it.unit !== id && it.kind !== 'e').slice(0, 2);
      const picked = weightedPick(pool, ROUND - 1 - mixIn.length).concat(mixIn);
      while (picked.length < ROUND - 1) picked.push(pick(pool));
      qs = picked.map(it => makeQ(it));
    }
    qs = shuffle(qs);
    // 最後はボス：この島の仲間でまちがえた★★★、なければこの島のいちばん大事な語を難しい形で
    const kinds = new Set(pool.map(it => it.kind));
    const weak = reviewList().filter(it => kinds.has(it.kind));
    const boss = weak[0] || weightedPick(pool.filter(it => it.star === 3), 1)[0] || pick(pool);
    qs.push(Object.assign(makeQ(boss, true), { boss: true }));
    begin({ mode: 'unit', unit: u, qs });
  }
  function startReview() {
    const list = reviewList().slice(0, ROUND);
    if (!list.length) return;
    begin({ mode: 'review', qs: list.map(it => makeQ(it)) });
  }
  function begin(r) {
    R = Object.assign({ i: 0, ok: 0, combo: 0, maxCombo: 0, xp: 0, miss: [], marks: [], lv0: level(lxpOf(S.lang)) }, r);
    showQ();
  }
  const mult = c => c >= 8 ? 3 : c >= 5 ? 2 : c >= 3 ? 1.5 : 1;

  const focus = on => document.body.classList.toggle('focus', on);
  function showQ() {
    focus(true);
    const q = R.qs[R.i]; R.t0 = Date.now(); R.done = false; R.built = []; R.sure = false;
    const lamps = R.qs.map((_, i) => `<span class="lamp ${R.marks[i] || ''} ${i === R.i ? 'now' : ''}"></span>`).join('');
    let body = '';
    if (q.opts) {
      body = `<div class="opts ${q.opts.some(o => o.length > 22) ? 'one' : ''}">${q.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="key">${i + 1}</span><span class="otext">${esc(o)}</span></button>`).join('')}</div>`;
    } else if (q.chips) {
      body = `<div class="built ${q.type}" id="built" aria-live="polite"></div>
        <div class="chips ${q.type}" id="chips">${q.chips.map((c, i) => `<button class="chip" data-c="${i}">${esc(c)}</button>`).join('')}</div>
        <button class="go" id="check" disabled>こたえる</button>`;
    } else if (q.type === 'find') {
      body = `<p class="sent">${q.words.map((w, i) => `<button class="word" data-w="${i}">${esc(w)}</button>`).join(' ')}</p>`;
    }
    const sayHere = canSpeakNow() && (q.sayBtn || q.type === 'tiles');
    const promptHtml = q.type === 'listen'
      ? `<button class="say huge" data-say aria-label="もう一度聞く">🔊</button>`
      : `${esc(q.prompt)}${sayHere ? ' <button class="say" data-say aria-label="読み上げ">🔊</button>' : ''}`;
    app.innerHTML = `
      <section class="play ${q.boss ? 'is-boss' : ''}">
        <div class="bar">
          <button class="quit" id="quit" aria-label="やめる">✕</button>
          <div class="lamps" aria-label="${R.i + 1} / ${R.qs.length} 問目">${lamps}</div>
          <span class="combo ${R.combo >= 3 ? 'hot' : ''}">${R.combo >= 3 ? '連鎖 ×' + mult(R.combo) : R.combo + ' 連続'}</span>
        </div>
        <div class="qcard">
          <p class="qlabel">${q.boss ? '<b>灯台の問い</b> XP 2倍 · ' : ''}${q.label}<span class="imp" title="大事さ">${stars(q.it.star)}</span></p>
          <p class="prompt ${q.bigPrompt ? 'huge' : ''} ${q.type === 'listen' ? 'big' : ''} ${q.prompt.length > 28 ? 'long' : ''}">${promptHtml}</p>
          ${q.sub ? `<p class="sub">${esc(q.sub)}</p>` : ''}
          <div class="answer">${body}</div>
        </div>
        <div class="sheet" id="sheet" hidden></div>
      </section>`;
    if (q.auto) setTimeout(() => speak(q.say), 250);
    app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(q.say));
    const quit = document.getElementById('quit');
    quit.onclick = () => {
      if (R.i === 0 || R.sure) return home();
      R.sure = true; quit.classList.add('sure'); quit.textContent = 'やめる？';
    };
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(q.opts[+b.dataset.i] === q.answer, b));
    app.querySelectorAll('.word').forEach(b => b.onclick = () => answer(+b.dataset.w === q.answer, b));
    if (q.chips) {
      const built = document.getElementById('built'), check = document.getElementById('check');
      const joiner = q.type === 'tiles' ? '' : ' ';
      const need = q.need || q.chips.length;
      const sync = () => {
        built.innerHTML = R.built.map((ci, k) => `<button class="chip in" data-k="${k}">${esc(q.chips[ci])}</button>`).join('') || '<span class="hint">ここに並ぶ</span>';
        app.querySelectorAll('#chips .chip').forEach(b => b.disabled = R.built.includes(+b.dataset.c));
        built.querySelectorAll('.chip').forEach(b => b.onclick = () => { if (R.done) return; R.built.splice(+b.dataset.k, 1); sync(); });
        check.disabled = R.built.length !== need;
      };
      app.querySelectorAll('#chips .chip').forEach(b => b.onclick = () => { if (R.done || R.built.length >= need) return; R.built.push(+b.dataset.c); sync(); });
      check.onclick = () => answer(R.built.map(ci => q.chips[ci]).join(joiner) === q.answer, check);
      sync();
    }
  }

  function record(it, ok) {
    const st = Object.assign({ r: 0, w: 0, box: 0 }, S.items[it.k]);
    if (ok) { st.r++; st.box = Math.min(5, st.box + 1); } else { st.w++; st.box = 0; }
    st.last = today(); S.items[it.k] = st;
  }

  function detailOf(q) {
    const it = q.it, p = pack();
    if (it.kind === 'w') return `<b>${esc(it.w)}</b>${it.py ? ` <small>${esc(it.py)}</small>` : ''} = ${esc(it.m)}`;
    if (it.kind === 'p') return `<b>${esc(it.w)}</b> = ${esc(it.m)}`;
    if (it.kind === 's') return `<b>${esc(disp(p, it.s))}</b><br>${esc(it.m)}`;
    if (it.kind === 'g') return `<b class="letter">${esc(it.w)}</b> = ${esc(it.m)}<br><small>例：${esc(it.ex)}</small>`;
    if (it.kind === 'd') return `<b>${esc(it.w)}</b> = ${esc(it.parts.join(' + '))}（${esc(it.gloss)}）<br>${esc(it.m)}`;
    if (it.kind === 'l') return `<b class="letter">${esc(it.w)}</b> = ${esc(it.m)}　<small>例：${esc(it.ex)}</small>`;
    if (it.kind === 'r') return `${esc(it.old)} → <b class="newsp">${esc(it.w)}</b><br><small>${esc(it.m)}</small>`;
    return `<b>${esc(q.words[q.answer])}</b> → <b>${esc(q.fix)}</b><br>${esc(it.s)}`;
  }

  function answer(ok, btn) {
    if (R.done) return; R.done = true;
    const q = R.qs[R.i], secs = (Date.now() - R.t0) / 1000;
    record(q.it, ok);
    let gain = 0, fast = false;
    if (ok) {
      R.ok++; R.combo++; R.maxCombo = Math.max(R.maxCombo, R.combo);
      fast = secs < (q.chips ? 9 : 4);
      gain = Math.round((q.boss ? 20 : 10) * mult(R.combo)) + (fast ? 3 : 0);
      R.xp += gain; R.marks[R.i] = 'lit'; sfx.good(R.combo); buzz(15);
    } else {
      R.combo = 0; R.marks[R.i] = 'out'; R.miss.push(q); sfx.bad(); buzz([40, 40, 40]);
    }
    const q0 = quest(); q0.combo = Math.max(q0.combo, R.combo);
    app.querySelectorAll('.opt').forEach(b => { const v = q.opts[+b.dataset.i]; if (v === q.answer) b.classList.add('right'); else if (b === btn) b.classList.add('wrong'); b.disabled = true; });
    app.querySelectorAll('.word').forEach(b => { if (+b.dataset.w === q.answer) b.classList.add('right'); else if (b === btn) b.classList.add('wrong'); b.disabled = true; });
    if (q.chips) { document.getElementById('built').classList.add(ok ? 'right' : 'wrong'); app.querySelectorAll('.chip').forEach(b => b.disabled = true); document.getElementById('check').hidden = true; }

    const sheet = document.getElementById('sheet');
    sheet.className = 'sheet ' + (ok ? 'ok' : 'ng');
    sheet.innerHTML = `
      <p class="verdict">${ok ? (R.combo >= 5 ? '灯りが連なる！' : pick(['正解！', 'いいね！', 'ともった！'])) : 'おしい。正しくは'}
        ${ok ? `<span class="gain">+${gain} XP${fast ? ' · はやい！' : ''}</span>` : ''}</p>
      <p class="detail">${detailOf(q)}${canSpeakNow() && q.say ? ` <button class="say small" id="sayAns" aria-label="読み上げ">🔊</button>` : ''}</p>
      <button class="go" id="next">${R.i + 1 < R.qs.length ? 'つぎへ' : 'けっかを見る'}</button>`;
    sheet.hidden = false;
    const sa = document.getElementById('sayAns'); if (sa) sa.onclick = () => speak(q.say);
    if (!ok && q.it.kind !== 's' && q.it.kind !== 'e') speak(q.say);
    const nx = document.getElementById('next'); nx.focus({ preventScroll: true }); nx.onclick = next;
  }
  function next() {
    R.i++;
    if (R.i < R.qs.length) showQ(); else finish();
  }

  function addXp(n) {
    S.xp += n; S.lxp[S.lang] = lxpOf(S.lang) + n; const q = quest(); q.xp += n;
    if (!S.days.includes(today())) S.days.push(today());
    if (S.days.length > 400) S.days = S.days.slice(-400);
  }
  function questBonus() {
    const q = quest();
    if (!q.bonus && q.xp >= 60 && q.combo >= 5 && q.rush >= 1) { q.bonus = true; S.xp += 30; S.lxp[S.lang] = lxpOf(S.lang) + 30; return 30; }
    return 0;
  }
  function missText(q) {
    const it = q.it, p = pack();
    if (it.kind === 's') return disp(p, it.s);
    if (it.kind === 'e') return q.fix + '（' + it.s + '）';
    if (it.kind === 'r') return it.old + ' → ' + it.w;
    if (it.kind === 'l') return it.w + ' = ' + it.m;
    return it.w + ' = ' + it.m;
  }

  const TIPS = [
    ['思い出す練習', '答えを見る前に自分で思い出すと、読み返すより記憶に残ります（テスト効果：Roediger & Karpicke 2006）。'],
    ['間をあけて復習', '同じ日にくり返すより、1日・2日・4日…と間をあけたほうが長く残ります（Cepeda ほか 2006）。復習の日はこのページが決めます。'],
    ['まぜて練習', 'ちがう島の語や問題の形をまぜると、区別する力がつきます（交互練習：Rohrer & Taylor 2007）。'],
    ['すぐ答え合わせ', 'まちがえたらすぐ正しい形を見ると、まちがいが固まりません（フィードバック：Hattie & Timperley 2007）。'],
    ['よく使う語から', 'よく出る語から覚えると、少ない語で多くの文が読めます（Nation 2001）。★が多い語ほど先に出ます。'],
    ['声に出す', '聞いたら 🔊 のあとにまねして言うと、話す力にもつながります（アウトプット仮説：Swain 1985）。']
  ];
  const tipHtml = () => { const [t, d] = pick(TIPS); return `<p class="tip"><b>なぜ効く？ ${t}</b>${d}</p>`; };
  function finish() {
    const acc = R.ok / R.qs.length, perfect = R.ok === R.qs.length;
    if (perfect) R.xp += 20;
    addXp(R.xp);
    let star = 0;
    if (R.mode === 'unit') {
      star = acc >= 0.9 ? 3 : acc >= 0.7 ? 2 : 1;
      const k = S.lang + '|' + R.unit.id; S.units[k] = Math.max(S.units[k] || 0, star);
    }
    const bonus = questBonus();
    save();
    const lv = level(lxpOf(S.lang)), up = lv > R.lv0;
    if (up) sfx.up();
    const mode = R.mode, unit = R.unit;
    app.innerHTML = `
      <section class="result">
        ${up ? `<p class="levelup">レベルアップ！ Lv ${lv}「${title(lv)}」</p>` : ''}
        <h2>${mode === 'unit' ? esc(unit.title) : '復習'}</h2>
        <div class="lamps big">${R.marks.map(m => `<span class="lamp ${m}"></span>`).join('')}</div>
        ${mode === 'unit' ? `<p class="stars">${stars(star)}</p>` : ''}
        <dl class="nums">
          <div><dt>XP</dt><dd>+${R.xp}${bonus ? ` <small>＋宝箱 ${bonus}</small>` : ''}</dd></div>
          <div><dt>正解</dt><dd>${R.ok} / ${R.qs.length}</dd></div>
          <div><dt>最長連鎖</dt><dd>${R.maxCombo}</dd></div>
        </dl>
        ${perfect ? '<p class="note">全部ともった！ ボーナス +20 XP</p>' : ''}
        ${tipHtml()}
        ${R.miss.length ? `<h3>復習に入れたもの</h3><ul class="miss">${R.miss.sort((a, b) => b.it.star - a.it.star).map(q => `<li><span class="imp">${stars(q.it.star)}</span>${esc(missText(q))}</li>`).join('')}</ul>` : ''}
        <div class="row">
          <button class="go ghost" id="home">ホームへ</button>
          <button class="go" id="again">${mode === 'unit' ? 'もう一回' : (reviewList().length ? 'つづけて復習' : 'ホームへ')}</button>
        </div>
      </section>`;
    document.getElementById('home').onclick = home;
    document.getElementById('again').onclick = () => mode === 'unit' ? startUnit(unit.id) : (reviewList().length ? startReview() : home());
    R = null;
    window.scrollTo(0, 0);
  }

  /* ---------- 60秒ラッシュ（○×） ---------- */
  function rushCard() {
    const p = pack(), it = pick(R.pool), truth = Math.random() < 0.5;
    if (it.kind === 'r') return { it, top: it.old, bottom: truth ? it.w : pick(wrongNew(it, p)), truth, show: it.old + ' → ' + it.w };
    if (it.kind === 'l') return { it, top: it.w, bottom: truth ? it.exOld : distract(it, 'exOld', 1, ['l'])[0], truth, show: it.w + ' = ' + it.ex };
    if (it.kind === 'p') return { it, top: truth || Math.random() < 0.5 ? it.w : pick(badOf(it)), bottom: it.m, truth: truth || false, show: it.w + ' = ' + it.m, fix: true };
    return { it, top: it.w + (it.py ? '  ' + it.py : ''), bottom: truth ? it.m : distract(it, 'm', 1, [it.kind])[0], truth, show: it.w + ' = ' + it.m };
  }
  function startRush() {
    focus(true);
    const pool = itemsOf(pack()).filter(it => ['w', 'p', 'r', 'l', 'g', 'd'].includes(it.kind));
    R = { mode: 'rush', end: Date.now() + RUSH_SEC * 1000, score: 0, combo: 0, maxCombo: 0, pool, lv0: level(lxpOf(S.lang)), miss: 0 };
    app.innerHTML = `
      <section class="play rush">
        <div class="bar">
          <button class="quit" id="quit" aria-label="やめる">✕</button>
          <div class="clock"><span id="clockbar"></span></div>
          <span class="combo" id="rscore">0</span>
        </div>
        <div class="qcard">
          <p class="qlabel">60秒ラッシュ · 合っていれば ○<span class="imp">まちがえると −3秒</span></p>
          <p class="prompt" id="rw"></p>
          <p class="sub big" id="rm"></p>
          <div class="opts tf">
            <button class="opt" id="yes"><span class="key">←</span>○ 合ってる</button>
            <button class="opt" id="no"><span class="key">→</span>× ちがう</button>
          </div>
        </div>
        <p class="flash" id="flash" aria-live="polite"></p>
      </section>`;
    document.getElementById('quit').onclick = () => { clearInterval(timer); home(); };
    document.getElementById('yes').onclick = () => rushAnswer(true);
    document.getElementById('no').onclick = () => rushAnswer(false);
    rushNext();
    timer = setInterval(rushTick, 100);
  }
  function rushNext() {
    let c; for (let k = 0; k < 5; k++) { c = rushCard(); if (c.bottom) break; }
    if (c.fix) c.truth = c.top === c.it.w;
    R.cur = c;
    document.getElementById('rw').textContent = c.top;
    document.getElementById('rm').textContent = c.bottom;
  }
  function rushAnswer(said) {
    if (!R || R.mode !== 'rush') return;
    const ok = said === R.cur.truth, fl = document.getElementById('flash');
    if (ok) { R.score++; R.combo++; R.maxCombo = Math.max(R.maxCombo, R.combo); sfx.good(R.combo); fl.textContent = '○'; fl.className = 'flash ok'; }
    else { R.combo = 0; R.miss++; R.end -= 3000; sfx.bad(); buzz(40); fl.textContent = '× ' + R.cur.show; fl.className = 'flash ng'; record(R.cur.it, false); }
    document.getElementById('rscore').textContent = R.score;
    rushNext();
  }
  function rushTick() {
    const left = Math.max(0, R.end - Date.now());
    const b = document.getElementById('clockbar'); if (b) b.style.width = (left / (RUSH_SEC * 1000) * 100) + '%';
    if (left <= 0) rushEnd();
  }
  function rushEnd() {
    clearInterval(timer);
    const best = S.rush[S.lang] || 0, isBest = R.score > best;
    if (isBest) S.rush[S.lang] = R.score;
    const xp = R.score * 3; addXp(xp); quest().rush++; quest().combo = Math.max(quest().combo, R.maxCombo);
    const bonus = questBonus(); save();
    const lv = level(lxpOf(S.lang)), up = lv > R.lv0; if (up) sfx.up();
    app.innerHTML = `
      <section class="result">
        ${up ? `<p class="levelup">レベルアップ！ Lv ${lv}「${title(lv)}」</p>` : ''}
        <h2>60秒ラッシュ</h2>
        <p class="bignum">${R.score}<small> 点</small></p>
        <p class="note">${isBest ? '自己ベスト更新！' : `ベスト ${best} 点`}</p>
        <dl class="nums">
          <div><dt>XP</dt><dd>+${xp}${bonus ? ` <small>＋宝箱 ${bonus}</small>` : ''}</dd></div>
          <div><dt>最長連鎖</dt><dd>${R.maxCombo}</dd></div>
          <div><dt>ミス</dt><dd>${R.miss}</dd></div>
        </dl>
        <div class="row"><button class="go ghost" id="home">ホームへ</button><button class="go" id="again">もう一回</button></div>
      </section>`;
    document.getElementById('home').onclick = home;
    document.getElementById('again').onclick = startRush;
    R = null;
  }

  /* ---------- ホーム ---------- */
  function nextUnit(p) {
    for (const g of groups(p)) for (const u of g.list) if (unitOpen(u, g.list) && (S.units[p.id + '|' + u.id] || 0) < 3) return u;
    return groups(p)[0].list[0];
  }
  function home() {
    clearInterval(timer); R = null; view = 'home'; focus(false);
    const p = pack(), xp = lxpOf(p.id), lv = level(xp), isle = isleOf(p), a = lvStart(lv), b = lvStart(lv + 1), q = quest();
    const rv = reviewList(), rv3 = rv.filter(it => it.star === 3).length;
    const qv = { xp: q.xp, combo: q.combo, rush: q.rush };
    const qdone = QUESTS.filter(x => qv[x.id] >= x.goal).length;
    const nu = nextUnit(p);
    let n = 0;
    const unitCard = (u, list) => {
      n++;
      const open = unitOpen(u, list), got = S.units[S.lang + '|' + u.id] || 0;
      return `<li><button class="unit ${got ? 'done' : ''} ${u === nu ? 'next' : ''}" data-u="${u.id}" ${open ? '' : 'disabled'}>
        <span class="uicon ${/^[\wÀ-ɏ]+$/.test(u.icon) ? 'txt' : ''}" aria-hidden="true">${open ? esc(u.icon) : '🔒'}</span>
        <span class="utext"><span class="uno">島 ${n}</span><span class="uname">${esc(u.title)}</span></span>
        <span class="ustars" aria-label="星 ${got}">${stars(got)}</span></button></li>`;
    };
    app.innerHTML = `
      <section class="home">
        <div class="where">
          <button class="back" id="toChart" aria-label="海図へもどる">⚓</button>
          <span class="imark sm" style="--h:${isle.hue}" aria-hidden="true">${esc(isle.mark)}</span>
          <div class="wlv">
            <p><b>${esc(p.name)}</b>${p.unofficial ? '<small class="unoff">非公式</small>' : ''} <small>Lv ${lv} ${title(lv)}</small></p>
            <div class="xpbar"><span style="width:${Math.round((xp - a) / (b - a) * 100)}%"></span></div>
          </div>
        </div>
        <div class="modes">
          <button class="mode ${rv.length ? 'due' : ''}" id="review" ${rv.length ? '' : 'disabled'}><b>復習</b><span>${rv.length ? `今日 ${rv.length}問${rv3 ? ` · ★★★ ${rv3}` : ''}` : '今日の分はなし'}</span></button>
          <button class="mode" id="rush"><b>60秒ラッシュ</b><span>ベスト ${S.rush[S.lang] || 0} 点</span></button>
        </div>
        <details class="quests"><summary>今日のクエスト <span class="qdots">${QUESTS.map(x => qv[x.id] >= x.goal ? '●' : '○').join('')}</span> <span class="tag">${q.bonus ? '宝箱 受けとり済み' : `${qdone}/3 · 宝箱 +30`}</span></summary>
          <ul>${QUESTS.map(x => { const v = Math.min(x.goal, qv[x.id]); return `<li class="${v >= x.goal ? 'ok' : ''}"><span class="chk">${v >= x.goal ? '✓' : ''}</span>${x.text}<span class="cnt">${v}/${x.goal}</span></li>`; }).join('')}</ul>
        </details>
        ${p.unofficial ? '<p class="unoff-note">このコースは非公式です。自分たちで作った「規則的な英語のつづり」の実験で、実際の英語のつづりではありません。</p>' : ''}
        ${p.reform ? `<details class="rules"><summary>${esc(p.name)}の決まり（同じ音はいつも同じつづり）</summary><p>${esc(p.about)}</p>
          <table>${p.rules.map(([l, d]) => `<tr><th>${esc(l)}</th><td>${esc(d)}</td></tr>`).join('')}</table></details>` : ''}
        ${groups(p).map(g => `<h2 class="group">${esc(g.title)}</h2><ul class="units">${g.list.map(u => unitCard(u, g.list)).join('')}</ul>`).join('')}
        ${hasSynth && !canSpeakNow() ? `<p class="foot">この端末には${esc(p.tts.startsWith('zh') ? '中国語' : '英語')}の読み上げ音声が入っていないので、聞く問題はお休みしています。端末の設定（テキスト読み上げ）で音声を足すと出るようになります。</p>` : ''}
        <p class="foot">1ラウンド10問・約3分。最後の1問は XP 2倍。正解した語も、1日・2日・4日…と間をあけて復習に戻ってきます。</p>
        <div class="cta"><button class="go big" id="go">▶ ${rv.length >= 5 ? `復習 ${Math.min(rv.length, ROUND)}問` : `つづき：${esc(nu.title)}`}</button></div>
      </section>`;
    app.querySelectorAll('.unit').forEach(b => b.onclick = () => startUnit(b.dataset.u));
    document.getElementById('toChart').onclick = chart;
    document.getElementById('review').onclick = startReview;
    document.getElementById('rush').onclick = startRush;
    document.getElementById('go').onclick = () => rv.length >= 5 ? startReview() : startUnit(nu.id);
    save();
  }


  /* ---------- 海図（言語えらび） ---------- */
  const ISLES = {
    zh: { title: '紅灯の島', mark: '中', x: 28, y: 34, hue: '#c8553d' },
    en: { title: '霧笛の島', mark: 'A', x: 68, y: 64, hue: '#3d7cc8' },
    nen: { title: 'まぼろしの島', mark: '新', x: 72, y: 18, hue: '#8a7bd1' }
  };
  function isleOf(p) {
    const i = Object.keys(PACKS).indexOf(p.id);
    return ISLES[p.id] || { title: p.name + 'の島', mark: p.name[0], x: 22 + (i * 31) % 56, y: 28 + (i * 29) % 46, hue: '#4f8a6b' };
  }
  function packStats(p) {
    const list = groups(p).flatMap(g => g.list);
    const got = list.reduce((a, u) => a + (S.units[p.id + '|' + u.id] || 0), 0);
    const learned = itemsOf(p).filter(it => (S.items[it.k] || {}).box >= 2).length;
    return { got, max: list.length * 3, learned, total: itemsOf(p).length };
  }
  const BOAT = '<svg viewBox="0 0 40 32" width="40" height="32"><path d="M4 22h32l-5 7H9z" fill="#7a4a2a"/><path d="M19 3v18" stroke="#7a4a2a" stroke-width="2"/><path d="M20 4l12 15H20z" fill="#fffdf8"/><path d="M18 7L9 19h9z" fill="#f2b544"/></svg>';
  function chart() {
    clearInterval(timer); R = null; view = 'chart'; focus(false);
    const packs = Object.values(PACKS), cap = level(S.xp), a = lvStart(cap), b = lvStart(cap + 1), st = streak();
    const cur = isleOf(pack());
    const route = packs.filter(p => !p.unofficial).map((p, i) => { const is = isleOf(p); return (i ? 'L' : 'M') + (is.x * 3.6) + ' ' + (is.y * 3); }).join(' ');
    app.innerHTML = `
      <section class="chart">
        <div class="stat">
          <div class="streak ${S.days.includes(today()) ? 'lit' : ''}"><span class="lantern" aria-hidden="true"></span><b>${st}</b><small>日つづけて</small></div>
          <div class="lv">
            <p><b>船長 Lv ${cap}</b> ${title(cap)} <small>${S.xp} XP</small></p>
            <div class="xpbar"><span style="width:${Math.round((S.xp - a) / (b - a) * 100)}%"></span></div>
            <p class="small">すべての島の XP の合計</p>
          </div>
        </div>
        <h1 class="chart-h">ことばの海図</h1>
        <p class="chart-sub">行きたい島をタップ。</p>
        <div class="sea" id="sea">
          <svg class="waves" viewBox="0 0 360 300" preserveAspectRatio="none" aria-hidden="true">
            <defs><pattern id="wv" width="48" height="26" patternUnits="userSpaceOnUse"><path d="M0 13 q12 -7 24 0 t24 0" fill="none" stroke="currentColor" stroke-width="1.3"/></pattern></defs>
            <rect class="wvrect" x="-48" y="0" width="456" height="300" fill="url(#wv)"/>
            <path d="${route}" class="route" fill="none"/>
          </svg>
          <span class="compass" aria-hidden="true">N<i></i></span>
          ${packs.map(p => {
            const is = isleOf(p), s2 = packStats(p), lv = level(lxpOf(p.id));
            return `<button class="isle ${p.unofficial ? 'fog' : ''} ${p.id === S.lang ? 'here' : ''}" data-l="${p.id}" style="left:${is.x}%;top:${is.y}%;--h:${is.hue}" aria-label="${esc(p.name)}（${esc(is.title)}）Lv ${lv}">
              <span class="land"><span class="imark">${esc(is.mark)}</span>${s2.got ? '<span class="beacon"></span>' : ''}</span>
              <span class="iname">${esc(p.name)}${p.unofficial ? '<small class="unoff">非公式</small>' : ''}</span>
              <span class="imeta">Lv ${lv} · ★${s2.got}/${s2.max}</span>
            </button>`;
          }).join('')}
          <span class="boat" id="boat" style="left:${cur.x}%;top:${cur.y}%" aria-hidden="true">${BOAT}</span>
        </div>
      </section>`;
    app.querySelectorAll('[data-l]').forEach(el => el.onclick = () => sail(el.dataset.l));
    save();
  }
  function sail(id) {
    const boat = document.getElementById('boat'), is = isleOf(PACKS[id]), same = id === S.lang;
    S.lang = id; save();
    let still = false; try { still = matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { /* なし */ }
    if (!boat || still || same) { home(); window.scrollTo(0, 0); return; }
    boat.classList.add('go'); boat.style.left = is.x + '%'; boat.style.top = is.y + '%';
    tone([392, 523, 659], 0.12);
    setTimeout(() => { home(); window.scrollTo(0, 0); }, 800);
  }

  /* ---------- キーボード ---------- */
  document.addEventListener('keydown', e => {
    if (!R || e.metaKey || e.ctrlKey || e.altKey) return;
    if (R.mode === 'rush') { if (e.key === 'ArrowLeft' || e.key === 'o') rushAnswer(true); if (e.key === 'ArrowRight' || e.key === 'x') rushAnswer(false); return; }
    if (R.done && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); next(); return; }
    const k = +e.key; if (!R.done && k >= 1 && k <= 4) { const b = app.querySelector(`.opt[data-i="${k - 1}"]`); if (b) b.click(); }
  });

  const snd = document.getElementById('sound');
  const paintSound = () => { snd.textContent = S.sound ? '🔔' : '🔕'; snd.setAttribute('aria-label', S.sound ? '効果音オン' : '効果音オフ'); };
  snd.onclick = () => { S.sound = !S.sound; save(); paintSound(); };
  paintSound();
  chart();
})();
