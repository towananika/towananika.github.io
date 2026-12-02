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
  // 画面の文字：言語を選んだあとはその言語で（ui.js）。海図（言語えらび）と「日本語で表示」の時だけ日本語
  const UI = window.LANG_UI || {};
  const uiLang = () => { if (view === 'chart' || S.uiJa) return 'ja'; const pk = (window.LANG_PACKS || {})[S.lang]; return (pk && pk.ui) || 'ja'; };
  function t(s, ...a) { const d = UI[uiLang()]; let r = (d && d[s]) || s; a.forEach((v, i) => { r = r.split('{' + i + '}').join(v); }); return r; }
  const nm = (x, f = 'title') => (uiLang() !== 'ja' && x[f + 'T']) || x[f];
  const pname = p => (uiLang() !== 'ja' && p.self) || p.name;
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* 保存できなくても遊べる */ }
    if (window.langSync) window.langSync.push(S);   // ログイン中はクラウドにも（sync.js）
  }
  // ログインした時：この端末の記録とクラウドの記録を合わせる。数は多いほう、復習の状態は新しいほう
  window.LANG_STATE = {
    merge(r) {
      if (r && typeof r === 'object') {
        const max = (a, b) => { const o = Object.assign({}, a || {}); Object.entries(b || {}).forEach(([k, v]) => { if (typeof v === 'number' && !(o[k] >= v)) o[k] = v; }); return o; };
        S.xp = Math.max(S.xp || 0, r.xp || 0);
        ['lxp', 'units', 'best', 'rush', 'grade'].forEach(k => { S[k] = max(S[k], r[k]); });
        const it = Object.assign({}, S.items);
        Object.entries(r.items || {}).forEach(([k, v]) => { const a = it[k]; if (!a || (v.last || '') > (a.last || '') || ((v.last || '') === (a.last || '') && (v.box || 0) > (a.box || 0))) it[k] = v; });
        S.items = it;
        S.days = [...new Set([...(S.days || []), ...(r.days || [])])].sort().slice(-400);
        if (r.openLv) S.openLv = Object.assign({}, r.openLv, S.openLv);
        try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* なし */ }
        if (!R) (view === 'chart' ? chart() : home());
      }
      return S;
    }
  };

  const fmt = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const today = () => fmt(new Date());
  const shiftDay = (s, n) => { const [y, m, d] = s.split('-').map(Number); return fmt(new Date(y, m - 1, d + n)); };
  function streak() {
    const set = new Set(S.days); let d = today(); if (!set.has(d)) d = shiftDay(d, -1);
    let n = 0; while (set.has(d)) { n++; d = shiftDay(d, -1); } return n;
  }
  const level = xp => { let n = 1; while (xp >= 25 * n * (n + 1)) n++; return n; };
  const lvStart = n => 25 * (n - 1) * n;
  const title = lv => t(TITLES[Math.min(TITLES.length - 1, Math.floor((lv - 1) / 2))]);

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
  // 声に出して言う：ブラウザの音声認識（Chrome・Safari など）。ない端末では出さない
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const canMic = () => !!SR;
  function matchScore(target, said) {
    const zh = pack().sep === '';
    const toks = x => zh ? Array.from(String(x).replace(/[\s，。！？、,.!?]/g, '')) : String(x).toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean);
    const a = toks(target), b = toks(said); if (!a.length) return 0;
    const pool = b.slice(); let hit = 0;
    a.forEach(w => { const i = pool.indexOf(w); if (i >= 0) { hit++; pool.splice(i, 1); } });
    return hit / a.length;
  }
  function speak(text, o = {}) {
    if (!text) return;
    const v = hasSynth && voiceFor(pack().tts);
    if (!v) { if (o.onend) o.onend(); return; }
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.voice = v; u.lang = v.lang; u.rate = 0.9 * (S.slow ? 0.75 : 1); u.pitch = o.pitch || 1;   // 🐢 ゆっくり
      if (o.onend) { u.onend = o.onend; u.onerror = o.onend; }
      setTimeout(() => speechSynthesis.speak(u), 60);
    } catch (e) { if (o.onend) o.onend(); }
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
    if (p.levels) {
      // A1・A2 は「絵 ↔ 語」、B1 からは「英語の説明 ↔ 語」（2026-12-02 ひびき）
      const stage = {}; p.levels.forEach(l => l.subjects.forEach(sj => (sj.units || []).forEach(u => { stage[u.id] = l.cefr; })));
      allUnits(p).forEach(u => {
        const picStage = stage[u.id] === 'A1' || stage[u.id] === 'A2';
        if (u.kind === 'vocab') {
          u.words.forEach(([w, m, star, img, def]) => out.push({ k: p.id + '|w|' + w, kind: 'w', unit: u.id, w, m, star, img, def, say: w, picStage }));
          (u.sentences || []).forEach(s => out.push(Object.assign({ k: p.id + '|s|' + s.s, kind: 's', unit: u.id, say: s.s }, s)));
        } else if (u.kind === 'spell') {
          u.words.forEach(([w, m, star, ...bad]) => out.push({ k: p.id + '|p|' + w, kind: 'p', unit: u.id, w, m, star, bad, say: w }));
        } else if (u.kind === 'story') {
          // ストーリー：会話の語（説明つき）と内容の問い
          u.gloss.forEach(([w, m, star, def]) => out.push({ k: p.id + '|w|' + w, kind: 'w', unit: u.id, w, m, star, def, say: w, picStage: false }));
          u.qs.forEach(c => out.push({ k: p.id + '|c|' + c.q, kind: 'c', unit: u.id, q: c.q, a: c.a, bad: c.bad, star: c.star, say: c.a }));
        } else if (u.kind === 'read') {
          // 読み物：本文の語（説明つき）は語として、内容の問いは 'c' として（'c' は本文といっしょの時だけ出す）
          u.gloss.forEach(([w, m, star, def]) => out.push({ k: p.id + '|w|' + w, kind: 'w', unit: u.id, w, m, star, def, say: w, picStage: false }));
          u.qs.forEach(c => out.push({ k: p.id + '|c|' + c.q, kind: 'c', unit: u.id, q: c.q, a: c.a, bad: c.bad, star: c.star, say: c.a }));
        } else if (u.kind === 'roots') {
          u.list.forEach(([w, m, ex, star, en]) => out.push({ k: p.id + '|g|' + w, kind: 'g', unit: u.id, w, m, ex, star, en, say: ex }));
        } else if (u.kind === 'build') {
          u.list.forEach(([w, parts, gloss, m, star, glossEn, def]) => out.push({ k: p.id + '|d|' + w, kind: 'd', unit: u.id, w, parts, gloss, m, star, glossEn, def, say: w }));
        }
      });
      // 文の中のつづりまちがい探し（つづりの島でまぜる）
      out.filter(it => it.kind === 's').slice().forEach(s => out.push({ k: p.id + '|e|' + s.s, kind: 'e', unit: '_err', s: s.s, m: s.m, star: s.star }));
      // 英語の説明がある語は、まずそれを例のヒントにも使う（つづりの島）
      const defs = {}; out.forEach(it => { if (it.kind === 'w' && it.def) defs[it.w.toLowerCase()] = it.def; });
      out.forEach(it => { if (it.kind === 'p') it.def = defs[it.w.toLowerCase()]; });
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
    if (it.kind === 'c') return choice(it, 'read', t('本文の内容は？'), it.q, '', it.a, it.bad, { passage: true });
    if (it.kind === 'l') {
      if (hard || Math.random() < 0.5) return choice(it, 'lhear', t('この音のつづりは？'), it.m, '', it.w, distract(it, 'w', 3, ['l']), { say: it.say, sayBtn: true });
      return choice(it, 'letter', t('このつづりの音が入っている語は？'), it.w, '', it.exOld, distract(it, 'exOld', 3, ['l']), { say: it.say, bigPrompt: true });
    }
    if (it.kind === 'r') {
      const ty = hard ? 'conv' : pick(canSpeakNow() ? ['conv', 'conv', 'hear', 'read'] : ['conv', 'conv', 'pick', 'read']);
      if (ty === 'conv') return tilesQ(it, t('つづりを矯正する'), it.old, it.m + ' · ' + t('新しいつづりを組み立てる'));
      if (ty === 'read') return choice(it, 'read', t('新つづりを読む'), it.w, t('どの語？'), it.old, distract(it, 'old', 3, ['r']), { say: it.say, bigPrompt: true });
      const wrong = wrongNew(it, p);
      if (ty === 'hear') return choice(it, 'listen', t('聞いて新つづりを選ぶ'), '🔊', it.m, it.w, wrong, { say: it.say, auto: true });
      return choice(it, 'pick', t('正しい新つづりは？'), it.old, it.m, it.w, wrong);
    }
    const H = { hint: it.m };
    if (it.kind === 'g') {
      if (it.en) {
        if (hard || Math.random() < 0.5) return choice(it, 'grev', t('この意味の部品は？'), it.en, 'example: ' + it.ex, it.w, distract(it, 'w', 3, ['g']), H);
        return choice(it, 'gmean', t('部品の意味は？'), it.w, 'example: ' + it.ex, it.en, distract(it, 'en', 3, ['g']), H);
      }
      if (hard || Math.random() < 0.5) return choice(it, 'grev', t('この意味の部品は？'), it.m, '', it.w, distract(it, 'w', 3, ['g']));
      return choice(it, 'gmean', t('部品の意味は？'), it.w, '', it.m, distract(it, 'm', 3, ['g']));
    }
    if (it.kind === 'd') {
      const defF = it.def ? 'def' : 'm';
      if (hard || Math.random() < 0.5) {
        const others = [...new Set(itemsOf(p).filter(x => x.kind === 'd' && x !== it).flatMap(x => x.parts))].filter(x => !it.parts.includes(x));
        return Object.assign({ it, type: 'tiles', label: t('部品で組み立てる'), prompt: it[defF], sub: it.glossEn || it.gloss, answer: it.parts.join(''), need: it.parts.length, chips: shuffle(it.parts.concat(shuffle(others).slice(0, 2))), say: it.w }, it.def ? H : {});
      }
      return choice(it, 'guess', t('分けて意味を当てる'), it.parts.join(' · '), it.glossEn || it.gloss, it[defF], distract(it, defF, 3, ['d']), Object.assign({ say: it.w, sayBtn: true }, it.def ? H : {}));
    }
    if (it.kind === 'w') {
      const box = stat(it).box, voice = canSpeakNow();
      if (it.img || it.def) {
        // その言語で理解する：はじめは絵 → 語、慣れたら英語の説明 → 語、語 → 説明
        const early = it.img && (it.picStage || (it.picStage === undefined && box < 2 && !hard));
        const ty = early ? pick(voice ? ['pic', 'pic', 'hearpic', box >= 2 && 'listen'].filter(Boolean) : ['pic'])
          : !it.def ? pick(voice ? ['pic', 'listen'] : ['pic'])
          : pick(['def', 'def', box >= 2 && 'wdef', voice && 'listen'].filter(Boolean));
        const imgs = () => distract(it, 'img', 3).filter(Boolean);
        if (ty === 'pic') return choice(it, 'pic', t('絵に合う語は？'), it.img, '', it.w, distract(it, 'w', 3), Object.assign({ say: it.say, bigPrompt: true }, H));
        if (ty === 'hearpic') return choice(it, 'hearpic', t('聞いて絵をえらぶ'), '🔊', '', it.img, imgs(), Object.assign({ say: it.say, auto: true, bigOpts: true }, H));
        if (ty === 'wdef') return choice(it, 'wdef', t('この語の説明は？'), it.w, '', it.def, distract(it, 'def', 3).filter(Boolean), Object.assign({ say: it.say, sayBtn: true }, H));
        if (ty === 'listen') return choice(it, 'listen', t('聞いてえらぶ'), '🔊', '', it.w, distract(it, 'w', 3), Object.assign({ say: it.say, auto: true }, H));
        return choice(it, 'def', t('説明に合う語は？'), it.def, it.img || '', it.w, distract(it, 'w', 3), H);
      }
      // 中国語など：絵・説明がまだない語は、音・ピンイン・漢字で（翻訳はヒントだけ）
      if (it.py) {
        const ty = pick(voice ? ['listen', 'listen', 'py', 'hz'] : ['py', 'hz']);
        if (ty === 'listen') return choice(it, 'listen', t('聞いてえらぶ'), '🔊', '', it.w, distract(it, 'w', 3), Object.assign({ say: it.say, auto: true }, H));
        if (ty === 'py') return choice(it, 'py', t('ピンインに合う字は？'), it.py, '', it.w, distract(it, 'w', 3), Object.assign({ say: it.say, sayBtn: true }, H));
        return choice(it, 'hz', t('この字の読みは？'), it.w, '', it.py, distract(it, 'py', 3), Object.assign({ say: it.say, bigPrompt: true }, H));
      }
      return choice(it, 'rev', t('{0}をえらぶ', pname(p)), it.m, '', it.w, distract(it, 'w', 3));
    }
    if (it.kind === 's') {
      // 一度見た文は、ときどき声に出して言う（話す練習）
      if (!hard && canMic() && !(R && R.noSpeak) && stat(it).box >= 1 && Math.random() < 0.3)
        return { it, type: 'speak', label: t('声に出して言う'), prompt: disp(p, it.s), say: it.say, sayBtn: true, hint: it.m, answer: it.s };
      const words = it.s.split(' '), voice = canSpeakNow();
      if (hard || (Math.random() < 0.5 && words.length <= 9)) {
        // 聞いてならべる（声がない端末だけ日本語を出す）
        return Object.assign({ it, type: 'order', label: voice ? t('聞いてならべる') : t('ならべかえ'), prompt: voice ? '🔊' : it.m, answer: words.join(' '), chips: shuffle(words), say: it.say }, voice ? { auto: true, listenPrompt: true, hint: it.m } : {});
      }
      const blanked = disp(p, words.map(w => w.replace(/[.,!?！？。]+$/, '') === it.blank ? w.replace(it.blank, '＿＿＿') : w).join(' '));
      return choice(it, 'fill', t('穴うめ'), blanked, '', it.blank, it.opts.filter(o => o !== it.blank), { say: it.say, hint: it.m });
    }
    if (it.kind === 'p') {
      const voice = canSpeakNow(), pr = voice ? '🔊' : (it.def || it.m), sub = voice ? (it.def || '') : '';
      const X = voice ? { auto: true, listenPrompt: true, hint: it.m } : (it.def ? H : {});
      if (p.tiles !== false && (hard || Math.random() < 0.34)) return Object.assign(tilesQ(it, t('つづりを組み立てる'), pr, sub || t('文字を順にタップ')), X);
      return choice(it, 'spell', t(p.spellQ || '正しいつづりは？'), pr, sub, it.w, badOf(it), Object.assign({ say: it.say }, X));
    }
    // kind 'e': 文の中のつづりまちがいを見つける
    const words = it.s.split(' ');
    const cand = words.map((w, i) => /^[A-Za-z]{5,}/.test(w) ? i : -1).filter(i => i >= 0);
    const i = pick(cand.length ? cand : [0]);
    const core = words[i].match(/^[A-Za-z]+/)[0], tail = words[i].slice(core.length);
    const sp = itemsOf(p).find(x => x.kind === 'p' && x.w === core.toLowerCase());
    const wrong = pick(sp ? badOf(sp) : misspell(core.toLowerCase()));
    const shown = words.slice(); shown[i] = (core[0] === core[0].toUpperCase() ? wrong[0].toUpperCase() + wrong.slice(1) : wrong) + tail;
    return { it, type: 'find', label: t('まちがいを見つける'), prompt: 'Find the misspelled word.', sub: t('つづりがおかしい語をタップ'), words: shown, answer: i, fix: core, say: it.s, hint: it.m };
  }

  /* ---------- ラウンド ---------- */
  let R = null, timer = null;
  // カリキュラム：levels（CEFR）→ subjects（科目・単位）→ units（島）。古い形のパックは1段階にまとめて見せる
  function curriculum(p) {
    if (p.levels) return p.levels;
    return legacyGroups(p).map(g => ({ id: g.key, title: g.title, subjects: [{ id: g.key, title: g.title, credits: 0, units: g.list.map(u => Object.assign(u, { kind: u.kind || g.key })) }] }));
  }
  function allUnits(p) { return (p.levels || curriculum(p)).flatMap(l => l.subjects.flatMap(sj => sj.units || [])); }
  const groups = p => curriculum(p).map(l => ({ key: l.id, title: l.title, list: l.subjects.flatMap(sj => sj.units || []) }));
  const legacyGroups = p => p.reform
    ? [{ key: 'letters', title: t('文字と音'), list: p.letters }, { key: 'units', title: t('矯正して覚えることば'), list: p.units }]
    : [{ key: 'units', title: t('単語と表現'), list: p.units }].concat(p.spell ? [{ key: 'spell', title: t(p.spellTitle || 'スペル矯正'), list: p.spell }] : [])
      .concat(p.roots ? [{ key: 'roots', title: t(p.rootsTitle || '語根'), list: p.roots.concat(p.build || []) }] : []);
  const unitById = id => { for (const g of groups(pack())) { const u = g.list.find(x => x.id === id); if (u) return { u, g }; } return null; };
  const PASS = 0.8;   // 単位の合格ライン（80%）
  const passed = (pid, u) => (S.units[pid + '|' + u.id] || 0) >= 2;
  function subjectOf(p, u) { for (const l of curriculum(p)) for (const sj of l.subjects) if ((sj.units || []).includes(u)) return sj; return null; }
  function unitOpen(u) {
    const sj = subjectOf(pack(), u), list = sj ? sj.units : [u], i = list.indexOf(u);
    return i <= 0 || (S.units[S.lang + '|' + list[i - 1].id] || 0) > 0;
  }
  const subjectDone = (p, sj) => !!sj.units && sj.units.every(u => passed(p.id, u));
  // 間隔をあけた復習（ライトナー方式）：正解するたびに次の復習までの日数がのびる。まちがえたら今日もう一度
  const GAP = [0, 1, 2, 4, 7, 15, 30];
  const isDue = it => { const st = S.items[it.k]; return !!(st && st.last && shiftDay(st.last, GAP[Math.min(st.box, GAP.length - 1)]) <= today()); };
  function reviewList() {
    return itemsOf(pack()).filter(it => it.kind !== 'c' && isDue(it))
      .sort((a, b) => b.star - a.star || stat(a).box - stat(b).box || stat(b).w - stat(a).w);
  }

  function startUnit(id) {
    const { u, g } = unitById(id), all = itemsOf(pack());
    const pool = all.filter(it => it.unit === id);
    let qs;
    if (u.kind === 'story') {
      // 3回まわす（聞くだけ → 読みながら → まねして言う）→ 英語で内容の問い → 会話の語を3つ
      qs = pool.filter(it => it.kind === 'c').map(it => Object.assign(makeQ(it), { passage: null, storyQ: true })).concat(shuffle(weightedPick(pool.filter(it => it.kind === 'w'), 3)).map(it => makeQ(it)));
      return begin({ mode: 'unit', unit: u, qs, story: u, pass: 1 });
    }
    if (u.kind === 'read') {
      // 先に本文を読む → 英語で内容の問い → 本文の語を3つ
      qs = pool.filter(it => it.kind === 'c').map(it => makeQ(it)).concat(shuffle(weightedPick(pool.filter(it => it.kind === 'w'), 3)).map(it => makeQ(it)));
      return begin({ mode: 'unit', unit: u, qs, passage: u });
    }
    if (u.kind === 'spell' && pack().find !== false) {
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
    // はじめて会う語は、問題の前に「見て・聞いて・知る」カードで紹介してから（2026-12-02 ひびき）
    const fresh = pool.filter(it => !S.items[it.k] && ['w', 'p', 'g', 'd', 'r', 'l'].includes(it.kind)).slice(0, 8);
    begin({ mode: 'unit', unit: u, qs, intro: fresh.length ? fresh : null });
  }
  // 段階の認定テスト（飛び級）：その段階の全部の島から15問。80% 以上で段階の単位をまとめて認定
  function startTest(levelId) {
    const lv = curriculum(pack()).find(l => l.id === levelId);
    const ids = new Set(lv.subjects.flatMap(sj => (sj.units || []).map(u => u.id)));
    const pool = itemsOf(pack()).filter(it => ids.has(it.unit));
    if (!pool.length) return;
    const qs = shuffle(weightedPick(pool, 15)).map(it => makeQ(it, Math.random() < 0.4));
    begin({ mode: 'test', level: lv, qs });
  }
  // 英語力テスト：A1 から 4問ずつ。3問以上で次の段階へ、2問以下ならそこで終わり、その学期から始める
  const PLACE_N = 4;
  // 学年：1学期・2学期で1学年（S1・S2＝1年、S3・S4＝2年…）。入学テストで決め、学年の科目がそろうと進級
  const yearOf = l => Math.ceil(+String(l.id).replace(/\D/g, '') / 2) || 1;
  const gradeOf = p => (S.grade || {})[p.id] || 0;
  function grantBelow(p, year) {   // 入学より前の学年は既修得として単位を認定
    curriculum(p).filter(l => yearOf(l) < year).forEach(l => l.subjects.forEach(sj => (sj.units || []).forEach(u => {
      const k = p.id + '|' + u.id; S.units[k] = Math.max(S.units[k] || 0, 2); S.best = S.best || {}; S.best[k] = Math.max(S.best[k] || 0, 80);
    })));
  }
  function enroll(p, year) {
    S.grade = S.grade || {}; S.grade[p.id] = year; grantBelow(p, year);
    const first = curriculum(p).find(l => yearOf(l) === year); S.openLv = S.openLv || {}; if (first) S.openLv[p.id] = first.id;
  }
  function maybePromote(p) {   // 学年の（開講中の）科目がすべて合格なら進級
    const g = gradeOf(p); if (!g || g >= 4) return 0;
    const sjs = curriculum(p).filter(l => yearOf(l) === g).flatMap(l => l.subjects.filter(sj => !sj.soon));
    if (!sjs.length || !sjs.every(sj => subjectDone(p, sj))) return 0;
    S.grade[p.id] = g + 1; return g + 1;
  }
  function placeStages(p) { return curriculum(p).filter(l => l.cefr && l.subjects.some(sj => sj.units)); }
  function startPlace() {
    const p = pack(), its = itemsOf(p), qs = [];
    placeStages(p).forEach((l, si) => {
      const ids = new Set(l.subjects.flatMap(sj => (sj.units || []).map(u => u.id)));
      const pool = its.filter(it => ids.has(it.unit) && (it.kind === 'w' || it.kind === 's'));
      shuffle(pool).slice(0, PLACE_N).forEach(it => { const q = makeQ(it, false); delete q.hint; q.stage = si; qs.push(q); });
    });
    if (qs.length) begin({ mode: 'place', qs });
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
  // 本文：説明のある語はタップで英語の説明（日本語はその下に小さく、押した時だけ）
  function glossHtml(text, gloss) {
    const g = {}; gloss.forEach(([w]) => { g[w.toLowerCase()] = 1; });
    // 語のすぐ後ろの句読点は語といっしょに（行の頭に「.」だけが落ちないように）
    return String(text).split(/([A-Za-z][A-Za-z'-]*[.,!?;:]*)/).map(t => {
      const m = t.match(/^([A-Za-z][A-Za-z'-]*)([.,!?;:]*)$/);
      if (!m || !g[m[1].toLowerCase()]) return esc(t);
      const b = `<button class="gw" data-g="${esc(m[1].toLowerCase())}">${esc(m[1])}</button>`;
      return m[2] ? `<span class="nw">${b}${esc(m[2])}</span>` : b;
    }).join('');
  }
  function passageHtml(u) {
    if (u.lines) return u.lines.map(([w, x]) => `<p><b>${esc(castOf(w).name)}:</b> ${glossHtml(x, u.gloss)}</p>`).join('');
    return glossHtml(u.text, u.gloss);
  }
  function bindGloss(u, box) {
    const g = {}; u.gloss.forEach(([w, m, , def]) => { g[w.toLowerCase()] = [def, m]; });
    app.querySelectorAll('.gw').forEach(b => b.onclick = () => {
      const [def, m] = g[b.dataset.g]; app.querySelectorAll('.gw.on').forEach(x => x.classList.remove('on')); b.classList.add('on');
      box.innerHTML = `<b>${esc(b.textContent)}</b> — ${esc(def)} <button class="hintb" type="button" id="gjp">日本語</button><span class="jp" hidden>${esc(m)}</span>`; box.hidden = false;
      document.getElementById('gjp').onclick = e => { e.target.nextElementSibling.hidden = false; e.target.remove(); };
    });
  }
  /* ---------- ストーリー（声つきの会話。1回目は聞くだけ、2回目は読みながら、3回目はまねして言う） ---------- */
  const castOf = id => ((pack().cast || {})[id]) || { e: '🙂', name: id, pitch: 1 };
  let playTok = 0;
  function playLines(from) {
    const tok = ++playTok, u = R.story;
    const step = i => {
      if (tok !== playTok || !R || R.story !== u) return;
      app.querySelectorAll('.pl').forEach(el => el.classList.toggle('on', +el.dataset.i === i));
      if (i >= u.lines.length) return;
      const el = app.querySelector(`.pl[data-i="${i}"]`); if (el) el.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      const [w, x] = u.lines[i];
      speak(x, { pitch: castOf(w).pitch, onend: () => setTimeout(() => step(i + 1), 350) });
    };
    step(from || 0);
  }
  function storyScreen() {
    focus(true);
    const u = R.story, voice = canSpeakNow();
    if (!voice && R.pass === 1) R.pass = 2;   // 声がない端末は聞くだけの回をとばす
    const pass = R.pass, PASS_L = { 1: t('1回目：聞くだけ（字は見ないで）'), 2: t('2回目：読みながら聞く（線の語はタップ）'), 3: t('3回目：まねして言う（シャドーイング）') };
    app.innerHTML = `
      <section class="play story">
        <div class="bar"><button class="quit" id="quit" aria-label="${t('やめる')}">✕</button><b class="rt">${esc(nm(u))}</b>
          ${voice ? `<button class="say ${S.slow ? 'on' : ''}" id="slow" aria-pressed="${S.slow ? 'true' : 'false'}" aria-label="${t('ゆっくり')}">🐢</button>` : ''}</div>
        <p class="qlabel">${PASS_L[pass]}</p>
        <ol class="strip">${u.lines.map(([w, x], i) => { const c = castOf(w); return `<li class="pl ${c.side || ''}" data-i="${i}"><span class="av" aria-hidden="true">${esc(c.e)}</span>
          <div class="bub"><small>${esc(c.name)}</small><p>${pass === 1 ? '<span class="dots">• • •</span>' : glossHtml(x, u.gloss)}</p>
          ${pass >= 2 && voice ? `<button class="say small" data-line="${i}" aria-label="${t('読み上げ')}">🔊</button>` : ''}${pass === 3 && canMic() ? `<button class="say small" data-mic="${i}" aria-label="${t('🎤 話す')}">🎤</button><span class="sc" id="sc${i}"></span>` : ''}</div></li>`; }).join('')}</ol>
        ${u.next ? `<p class="cliff">${pass === 3 ? esc(nm(u, 'next')) : ''}</p>` : ''}
        <p class="gloss" id="gloss" hidden></p>
        <div class="cta"><div class="row">${voice ? `<button class="go ghost" id="playAll">▶ ${t('もう一度聞く')}</button>` : ''}<button class="go" id="snext">${pass < 3 ? t('つぎへ') : t('問題へ')}</button></div></div>
      </section>`;
    document.getElementById('quit').onclick = () => { playTok++; try { speechSynthesis.cancel(); } catch (e) { /* なし */ } home(); };
    const sl = document.getElementById('slow'); if (sl) sl.onclick = () => { S.slow = !S.slow; save(); sl.classList.toggle('on', !!S.slow); sl.setAttribute('aria-pressed', S.slow ? 'true' : 'false'); };
    const pa = document.getElementById('playAll'); if (pa) pa.onclick = () => playLines(0);
    app.querySelectorAll('[data-line]').forEach(b => b.onclick = () => { playTok++; const [w, x] = u.lines[+b.dataset.line]; speak(x, { pitch: castOf(w).pitch }); });
    app.querySelectorAll('[data-mic]').forEach(b => b.onclick = () => {
      const i = +b.dataset.mic, out = document.getElementById('sc' + i); let rec; try { rec = new SR(); } catch (e) { return; }
      rec.lang = pack().tts; rec.maxAlternatives = 3; out.textContent = '…';
      rec.onresult = e => { const alts = Array.from(e.results[0] || []).map(a => a.transcript); const sc = alts.length ? Math.max(...alts.map(a => matchScore(u.lines[i][1], a))) : 0; out.textContent = sc >= 0.7 ? '✓' : '△'; out.className = 'sc ' + (sc >= 0.7 ? 'ok' : 'ng'); };
      rec.onerror = () => { out.textContent = ''; }; try { rec.start(); } catch (e) { out.textContent = ''; }
    });
    bindGloss(u, document.getElementById('gloss'));
    document.getElementById('snext').onclick = () => { playTok++; try { speechSynthesis.cancel(); } catch (e) { /* なし */ } if (pass < 3) { R.pass = pass + 1; storyScreen(); } else { R.storyDone = true; showQ(); } };
    window.scrollTo(0, 0);
    if (voice && pass < 3) setTimeout(() => playLines(0), 400);
  }
  function readScreen() {
    focus(true);
    const u = R.passage;
    app.innerHTML = `
      <section class="play reading">
        <div class="bar"><button class="quit" id="quit" aria-label="${t('やめる')}">✕</button><b class="rt">${esc(nm(u))}</b>${canSpeakNow() ? `<button class="say" id="sayAll" aria-label="${t('読み上げ')}">🔊</button>` : '<span></span>'}</div>
        <p class="qlabel">${t('まず読む。線のある語をタップすると英語の説明が出ます')}</p>
        <article class="psg-text">${passageHtml(u)}</article>
        <p class="gloss" id="gloss" hidden></p>
        <div class="cta"><button class="go big" id="toQ">${t('読んだ → 問題へ（{0}問）', R.qs.length)}</button></div>
      </section>`;
    bindGloss(u, document.getElementById('gloss'));
    document.getElementById('quit').onclick = home;
    const sa = document.getElementById('sayAll'); if (sa) sa.onclick = () => speak(u.text);
    document.getElementById('toQ').onclick = () => { R.readDone = true; showQ(); };
    window.scrollTo(0, 0);
  }
  // 紹介カード：絵・語・音・英語の説明・例文。日本語はボタンを押した時だけ
  function exampleOf(it) {
    const w = (it.w || '').toLowerCase(); if (!w) return '';
    const s = itemsOf(pack()).find(x => x.kind === 's' && x.unit === it.unit && (' ' + x.s.toLowerCase().replace(/[.,!?。！？]/g, ' ') + ' ').includes(' ' + w + ' '));
    return s ? disp(pack(), s.s) : '';
  }
  function introCard(it) {
    const ex = exampleOf(it);
    if (it.kind === 'w') return `${it.img ? `<p class="ibig">${esc(it.img)}</p>` : ''}<p class="iword">${esc(it.w)}</p>${it.py ? `<p class="ipy">${esc(it.py)}</p>` : ''}
      ${it.def && !it.picStage ? `<p class="idef">${esc(it.def)}</p>` : ''}${ex ? `<p class="iex">“${esc(ex)}”</p>` : ''}`;
    if (it.kind === 'p') return `<p class="iword">${esc(it.w)}</p>${it.def ? `<p class="idef">${esc(it.def)}</p>` : ''}${it.bad && it.bad[0] ? `<p class="ibad">${t('よくある間違い')}：<s>${esc(it.bad[0])}</s></p>` : ''}`;
    if (it.kind === 'g') return `<p class="iword">${esc(it.w)}</p><p class="idef">${esc(it.en || '')}</p><p class="iex">${t('例：')}${esc(it.ex)}</p>`;
    if (it.kind === 'd') return `<p class="iword">${esc(it.w)}</p><p class="ipy">${esc(it.parts.join(' + '))}（${esc(it.glossEn || it.gloss)}）</p>${it.def ? `<p class="idef">${esc(it.def)}</p>` : ''}`;
    if (it.kind === 'r') return `<p class="ipy">${esc(it.old)}</p><p class="iword newsp">${esc(it.w)}</p>`;
    if (it.kind === 'l') return `<p class="iword letter">${esc(it.w)}</p><p class="idef">${esc(it.m)}</p><p class="iex">${esc(it.ex)}</p>`;
    return '';
  }
  function introScreen() {
    focus(true);
    const list = R.intro, i = R.introI || 0, it = list[i], last = i === list.length - 1;
    const jp = it.kind === 'l' ? '' : it.m;
    app.innerHTML = `
      <section class="play intro">
        <div class="bar"><button class="quit" id="quit" aria-label="${t('やめる')}">✕</button>
          <div class="lamps">${list.map((_, k) => `<span class="lamp ${k < i ? 'lit' : ''} ${k === i ? 'now' : ''}"></span>`).join('')}</div><span class="combo">${t('新しいことば')}</span></div>
        <div class="qcard icard">
          <p class="qlabel">${t('まず覚える')} · ${i + 1} / ${list.length}${jp ? `<button class="hintb" id="hintb" type="button">${t('ヒント')}</button>` : ''}</p>
          ${introCard(it)}
          ${canSpeakNow() && it.say ? `<p><button class="say huge" id="isay" aria-label="${t('読み上げ')}">🔊</button></p>` : ''}
          <p class="hinttext" id="hinttext" hidden></p>
        </div>
        <div class="cta"><button class="go big" id="inext">${last ? t('問題へ') : t('つぎへ')}</button></div>
      </section>`;
    if (canSpeakNow() && it.say) setTimeout(() => speak(it.say), 250);
    const sb = document.getElementById('isay'); if (sb) sb.onclick = () => speak(it.say);
    const hb = document.getElementById('hintb'); if (hb) hb.onclick = () => { hb.disabled = true; const h = document.getElementById('hinttext'); h.textContent = '日本語：' + jp; h.hidden = false; };
    document.getElementById('quit').onclick = home;
    document.getElementById('inext').onclick = () => { if (last) { R.introDone = true; showQ(); } else { R.introI = i + 1; introScreen(); } };
    window.scrollTo(0, 0);
  }
  function showQ() {
    if (R.intro && !R.introDone) return introScreen();
    if (R.passage && !R.readDone) return readScreen();
    if (R.story && !R.storyDone) return storyScreen();
    focus(true);
    const q = R.qs[R.i]; R.t0 = Date.now(); R.done = false; R.built = []; R.sure = false; R.hinted = false;
    const lamps = R.qs.map((_, i) => `<span class="lamp ${R.marks[i] || ''} ${i === R.i ? 'now' : ''}"></span>`).join('');
    let body = '';
    if (q.opts) {
      body = `<div class="opts ${q.opts.some(o => o.length > 22) ? 'one' : ''} ${q.bigOpts ? 'emo' : ''}">${q.opts.map((o, i) => `<button class="opt" data-i="${i}"><span class="key">${i + 1}</span><span class="otext">${esc(o)}</span></button>`).join('')}</div>`;
    } else if (q.chips) {
      body = `<div class="built ${q.type}" id="built" aria-live="polite"></div>
        <div class="chips ${q.type}" id="chips">${q.chips.map((c, i) => `<button class="chip" data-c="${i}">${esc(c)}</button>`).join('')}</div>
        <button class="go" id="check" disabled>${t('こたえる')}</button>`;
    } else if (q.type === 'speak') {
      body = `<p class="heard" id="heard" aria-live="polite"></p><button class="go big" id="mic">${t('🎤 話す')}</button><button class="back skipsp" id="skipSpeak">${t('今は話せない')}</button>`;
    } else if (q.type === 'find') {
      body = `<p class="sent">${q.words.map((w, i) => `<button class="word" data-w="${i}">${esc(w)}</button>`).join(' ')}</p>`;
    }
    const sayHere = canSpeakNow() && (q.sayBtn || q.type === 'tiles');
    const promptHtml = (q.type === 'listen' || q.type === 'hearpic' || q.listenPrompt)
      ? `<button class="say huge" data-say aria-label="${t('もう一度聞く')}">🔊</button>`
      : `${esc(q.prompt)}${sayHere ? ` <button class="say" data-say aria-label="${t('読み上げ')}">🔊</button>` : ''}`;
    app.innerHTML = `
      <section class="play ${q.boss ? 'is-boss' : ''}">
        <div class="bar">
          <button class="quit" id="quit" aria-label="${t('やめる')}">✕</button>
          <div class="lamps" aria-label="${t('{0} / {1} 問目', R.i + 1, R.qs.length)}">${lamps}</div>
          <span class="combo ${R.combo >= 3 ? 'hot' : ''}">${R.combo >= 3 ? t('連鎖 ×{0}', mult(R.combo)) : t('{0} 連続', R.combo)}</span>
        </div>
        <div class="qcard">
          <p class="qlabel">${q.boss ? `<b>${t('灯台の問い')}</b> ${t('XP 2倍')} · ` : ''}${q.label}<span class="imp" title="${t('大事さ')}">${stars(q.it.star)}</span>${q.hint ? `<button class="hintb" id="hintb" type="button">${t('ヒント')}</button>` : ''}</p>
          <p class="prompt ${q.bigPrompt ? 'huge' : ''} ${q.type === 'listen' ? 'big' : ''} ${q.prompt.length > 28 ? 'long' : ''}">${promptHtml}</p>
          ${q.sub ? `<p class="sub">${esc(q.sub)}</p>` : ''}
          ${q.storyQ ? `<details class="psg"><summary>${t('会話を見る')}</summary><div class="psg-text">${passageHtml(R.story)}</div><p class="gloss" id="gloss" hidden></p></details>` : ''}
          ${q.passage ? `<details class="psg"><summary>${t('本文を見る')}</summary><div class="psg-text">${passageHtml(R.passage)}</div><p class="gloss" id="gloss" hidden></p></details>` : ''}
          <p class="hinttext" id="hinttext" hidden></p>
          <div class="answer">${body}</div>
        </div>
        <div class="sheet" id="sheet" hidden></div>
      </section>`;
    if (q.passage) bindGloss(R.passage, document.getElementById('gloss'));
    if (q.storyQ) bindGloss(R.story, document.getElementById('gloss'));
    if (q.auto) setTimeout(() => speak(q.say), 250);
    const hb = document.getElementById('hintb');
    if (hb) hb.onclick = () => { if (R.done) return; R.hinted = true; hb.disabled = true; const t = document.getElementById('hinttext'); t.textContent = '日本語：' + q.hint; t.hidden = false; };
    app.querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(q.say));
    const quit = document.getElementById('quit');
    quit.onclick = () => {
      if (R.i === 0 || R.sure) return home();
      R.sure = true; quit.classList.add('sure'); quit.textContent = t('やめる？');
    };
    app.querySelectorAll('.opt').forEach(b => b.onclick = () => answer(q.opts[+b.dataset.i] === q.answer, b));
    app.querySelectorAll('.word').forEach(b => b.onclick = () => answer(+b.dataset.w === q.answer, b));
    if (q.type === 'speak') {
      const mic = document.getElementById('mic'), heard = document.getElementById('heard');
      const fallback = () => { R.noSpeak = true; R.qs[R.i] = makeQ(q.it); showQ(); };   // このラウンドは話す問題をやめる
      document.getElementById('skipSpeak').onclick = fallback;
      mic.onclick = () => {
        if (R.done) return;
        let rec; try { rec = new SR(); } catch (e) { return fallback(); }
        rec.lang = pack().tts; rec.interimResults = false; rec.maxAlternatives = 3;
        mic.disabled = true; heard.textContent = t('聞き取り中…');
        const miss = () => { if (!R || R.done) return; mic.disabled = false; heard.textContent = t('聞き取れませんでした。もう一度どうぞ'); };
        rec.onresult = e => {
          const alts = Array.from(e.results[0] || []).map(a => a.transcript);
          if (!alts.length) return miss();
          const sc = Math.max(...alts.map(a => matchScore(q.answer, a)));
          heard.textContent = t('聞こえた：') + alts[0];
          answer(sc >= 0.7, mic);
        };
        rec.onerror = e => { if (e && (e.error === 'not-allowed' || e.error === 'service-not-allowed')) return fallback(); miss(); };
        rec.onend = () => { if (R && !R.done && heard.textContent === t('聞き取り中…')) miss(); };
        try { rec.start(); } catch (e) { miss(); }
      };
    }
    if (q.chips) {
      const built = document.getElementById('built'), check = document.getElementById('check');
      const joiner = q.type === 'tiles' ? '' : ' ';
      const need = q.need || q.chips.length;
      const sync = () => {
        built.innerHTML = R.built.map((ci, k) => `<button class="chip in" data-k="${k}">${esc(q.chips[ci])}</button>`).join('') || `<span class="hint">${t('ここに並ぶ')}</span>`;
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
    const jp = `<small class="jp">${esc(it.m || '')}</small>`;
    if (it.kind === 'w') return `${it.img ? `<span class="dimg">${esc(it.img)}</span> ` : ''}<b>${esc(it.w)}</b>${it.py ? ` <small>${esc(it.py)}</small>` : ''}${it.def ? ` — ${esc(it.def)}` : ''} ${jp}`;
    if (it.kind === 'p') return `<b>${esc(it.w)}</b>${it.def ? ` — ${esc(it.def)}` : ''} ${jp}`;
    if (it.kind === 's') return `<b>${esc(disp(p, it.s))}</b><br>${jp}`;
    if (it.kind === 'g') return `<b class="letter">${esc(it.w)}</b> = ${esc(it.en || it.m)} <small>（e.g. ${esc(it.ex)}）</small> ${it.en ? jp : ''}`;
    if (it.kind === 'd') return `<b>${esc(it.w)}</b> = ${esc(it.parts.join(' + '))}（${esc(it.glossEn || it.gloss)}）<br>${esc(it.def || it.m)} ${it.def ? jp : ''}`;
    if (it.kind === 'c') return `${esc(it.q)}<br><b>${esc(it.a)}</b>`;
    if (it.kind === 'l') return `<b class="letter">${esc(it.w)}</b> = ${esc(it.m)}　<small>${t('例：')}${esc(it.ex)}</small>`;
    if (it.kind === 'r') return `${esc(it.old)} → <b class="newsp">${esc(it.w)}</b><br><small>${esc(it.m)}</small>`;
    return `<b>${esc(q.words[q.answer])}</b> → <b>${esc(q.fix)}</b><br>${esc(it.s)}`;
  }

  function answer(ok, btn) {
    if (R.done) return; R.done = true;
    const q = R.qs[R.i], secs = (Date.now() - R.t0) / 1000;
    if (R.mode !== 'place') record(q.it, ok);   // 力テストは習っていない語も出るので、復習には入れない
    let gain = 0, fast = false;
    if (ok) {
      R.ok++; R.combo++; R.maxCombo = Math.max(R.maxCombo, R.combo);
      fast = !R.hinted && secs < (q.chips ? 9 : 4);
      gain = Math.round((q.boss ? 20 : 10) * mult(R.combo) * (R.hinted ? 0.5 : 1)) + (fast ? 3 : 0);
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
      <p class="verdict">${ok ? (R.combo >= 5 ? t('灯りが連なる！') : t(pick(['正解！', 'いいね！', 'ともった！']))) : t('おしい。正しくは')}
        ${ok ? `<span class="gain">+${gain} XP${fast ? ' · ' + t('はやい！') : ''}</span>` : ''}</p>
      <p class="detail">${detailOf(q)}${canSpeakNow() && q.say ? ` <button class="say small" id="sayAns" aria-label="${t('読み上げ')}">🔊</button>` : ''}</p>
      <button class="go" id="next">${R.i + 1 < R.qs.length ? t('つぎへ') : t('けっかを見る')}</button>`;
    sheet.hidden = false;
    const sa = document.getElementById('sayAns'); if (sa) sa.onclick = () => speak(q.say);
    if (!ok && !['s', 'e', 'c'].includes(q.it.kind)) speak(q.say);
    const nx = document.getElementById('next'); nx.focus({ preventScroll: true }); nx.onclick = next;
  }
  function next() {
    R.i++;
    if (R.mode === 'place' && R.i % PLACE_N === 0 && R.marks.slice(R.i - PLACE_N, R.i).filter(m => m === 'lit').length < PLACE_N - 1) { R.qs = R.qs.slice(0, R.i); return finish(); }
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
    if (it.kind === 'c') return it.q + ' → ' + it.a;
    if (it.kind === 'e') return q.fix + '（' + it.s + '）';
    if (it.kind === 'r') return it.old + ' → ' + it.w;
    if (it.kind === 'l') return it.w + ' = ' + it.m;
    if (it.kind === 'g') return it.w + ' = ' + (it.en || it.m);
    if (it.def) return (it.img ? it.img + ' ' : '') + it.w + ' — ' + it.def;
    return it.w + (it.py ? ' ' + it.py : '') + ' = ' + it.m;
  }

  const TIPS = [
    ['思い出す練習', '答えを見る前に自分で思い出すと、読み返すより記憶に残ります（テスト効果：Roediger & Karpicke 2006）。'],
    ['間をあけて復習', '同じ日にくり返すより、1日・2日・4日…と間をあけたほうが長く残ります（Cepeda ほか 2006）。復習の日はこのページが決めます。'],
    ['まぜて練習', 'ちがう島の語や問題の形をまぜると、区別する力がつきます（交互練習：Rohrer & Taylor 2007）。'],
    ['すぐ答え合わせ', 'まちがえたらすぐ正しい形を見ると、まちがいが固まりません（フィードバック：Hattie & Timperley 2007）。'],
    ['よく使う語から', 'よく出る語から覚えると、少ない語で多くの文が読めます（Nation 2001）。★が多い語ほど先に出ます。'],
    ['声に出す', '聞いたら 🔊 のあとにまねして言うと、話す力にもつながります（アウトプット仮説：Swain 1985）。']
  ];
  const tipHtml = () => { const [h, d] = pick(TIPS); return `<p class="tip"><b>${t('なぜ効く？')} ${t(h)}</b>${t(d)}</p>`; };
  function finish() {
    const acc = R.ok / R.qs.length, perfect = R.ok === R.qs.length;
    if (perfect) R.xp += 20;
    addXp(R.xp);
    let star = 0;
    const p0 = pack(), semOf = u => curriculum(p0).find(l => l.subjects.some(sj => (sj.units || []).includes(u)));
    const semDone = l => !!l && l.subjects.every(sj => sj.soon || subjectDone(p0, sj));
    const sem = R.mode === 'test' ? R.level : R.mode === 'unit' ? semOf(R.unit) : null, wasDone = semDone(sem);
    if (R.mode === 'unit') {
      // 80% 以上で合格（★2）。90% 以上は★3。合格していないと単位にならない
      star = acc >= 0.9 ? 3 : acc >= PASS ? 2 : 1;
      const k = S.lang + '|' + R.unit.id; S.units[k] = Math.max(S.units[k] || 0, star);
      S.best = S.best || {}; S.best[k] = Math.max(S.best[k] || 0, Math.round(acc * 100));
    }
    if (R.mode === 'test') {
      star = acc >= PASS ? 2 : 0;
      if (star) R.level.subjects.forEach(sj => (sj.units || []).forEach(u => { const k = S.lang + '|' + u.id; S.units[k] = Math.max(S.units[k] || 0, 2); S.best = S.best || {}; S.best[k] = Math.max(S.best[k] || 0, Math.round(acc * 100)); }));
    }
    let placed = null, place = [];
    if (R.mode === 'place') {
      const st = placeStages(pack());
      place = st.map((l, si) => { const m = R.marks.filter((_, i) => R.qs[i].stage === si); return { l, ok: m.filter(x => x === 'lit').length, n: m.length }; }).filter(x => x.n);
      // 入学テスト：A1〜B2 を判定。A2 以上なら2年生、B2 以上なら3年生から（2026-12-02 ひびき）
      const passedL = []; for (const x of place) { if (x.ok >= PLACE_N - 1) passedL.push(x.l.cefr); else break; }
      placed = { top: passedL[passedL.length - 1] || '', year: passedL.includes('B2') ? 3 : passedL.includes('A2') ? 2 : 1 };
      enroll(pack(), placed.year);
      R.miss = [];
    }
    const graduated = sem && sem.life && !wasDone && semDone(sem) ? sem : null;
    const promoted = R.mode === 'unit' || R.mode === 'test' ? maybePromote(pack()) : 0;
    const bonus = questBonus();
    save();
    const lv = level(lxpOf(S.lang)), up = lv > R.lv0;
    if (up) sfx.up();
    const mode = R.mode, unit = R.unit;
    app.innerHTML = `
      <section class="result">
        ${promoted ? `<p class="levelup">${t('{0}年生に進級！', promoted)}</p>` : ''}
        ${graduated ? `<p class="levelup">${t('🎓 {0} 修了！ もう「{1}」レベルです', esc(graduated.cefr), esc(nm(graduated, 'life')))}</p>` : ''}
        ${up ? `<p class="levelup">${t('レベルアップ！ Lv {0}「{1}」', lv, title(lv))}</p>` : ''}
        <h2>${mode === 'unit' ? esc(nm(unit)) : mode === 'test' ? t('{0} 認定テスト', esc(R.level.cefr || nm(R.level))) : mode === 'place' ? t('{0}力テスト', esc(pname(pack()))) : t('復習')}</h2>
        ${placed ? `<p class="pass ok">${placed.top ? t('{0} まで合格', esc(placed.top)) + ' · ' : ''}${t('{0}年生', placed.year)}</p>
          <p class="can">${placed.year > 1 ? t('{0}年生から始めます。それより前の学年の単位は認定しました。', placed.year) : placed.top ? t('{0}年生から始めます。それより前の学年の単位は認定しました。', 1).split('。')[0] + '。' : t('A1 にまだ届いていません。1年生から始めます。')}</p>
          ${place.filter(x => x.ok >= PLACE_N - 1 && x.l.life).slice(-1).map(x => `<p class="can">${t('{0} ＝「{1}」力はもうあります。', esc(x.l.cefr), esc(nm(x.l, 'life')))}</p>`).join('')}
          <table class="tr">${place.map(x => `<tr class="${x.ok >= PLACE_N - 1 ? 'got' : ''}"><th>${esc(x.l.cefr)}</th><td>${x.ok} / ${x.n}</td><td>${x.ok >= PLACE_N - 1 ? '✓' : ''}</td></tr>`).join('')}</table>
          <p class="can">${t('語彙と文で見た目安です。')}</p>` : ''}
        ${mode === 'unit' || mode === 'test' ? `<p class="pass ${star >= 2 ? 'ok' : ''}">${star >= 2 ? (mode === 'test' ? t('合格！ この段階の単位をすべて認定') : t('合格（80% 以上）')) : t('80% で合格。もう一回！')}</p>` : ''}
        <div class="lamps big">${R.marks.map(m => `<span class="lamp ${m}"></span>`).join('')}</div>
        ${mode === 'unit' ? `<p class="stars">${stars(star)}</p>` : ''}
        <dl class="nums">
          <div><dt>XP</dt><dd>+${R.xp}${bonus ? ` <small>${t('＋宝箱 {0}', bonus)}</small>` : ''}</dd></div>
          <div><dt>${t('正解')}</dt><dd>${R.ok} / ${R.qs.length}</dd></div>
          <div><dt>${t('最長連鎖')}</dt><dd>${R.maxCombo}</dd></div>
        </dl>
        ${perfect ? `<p class="note">${t('全部ともった！ ボーナス +20 XP')}</p>` : ''}
        ${tipHtml()}
        ${R.miss.length ? `<h3>${t('復習に入れたもの')}</h3><ul class="miss">${R.miss.sort((a, b) => b.it.star - a.it.star).map(q => `<li><span class="imp">${stars(q.it.star)}</span>${esc(missText(q))}</li>`).join('')}</ul>` : ''}
        <div class="row">
          <button class="go ghost" id="home">${t('ホームへ')}</button>
          <button class="go" id="again">${mode === 'unit' || mode === 'test' ? t('もう一回') : (reviewList().length ? t('つづけて復習') : t('ホームへ'))}</button>
        </div>
      </section>`;
    document.getElementById('home').onclick = home;
    const lvl = R.level;
    if (mode === 'place') { const a = document.getElementById('again'); a.textContent = t('この学期へ'); a.onclick = home; }
    else document.getElementById('again').onclick = () => mode === 'unit' ? startUnit(unit.id) : mode === 'test' ? startTest(lvl.id) : (reviewList().length ? startReview() : home());
    R = null;
    window.scrollTo(0, 0);
  }

  /* ---------- 60秒ラッシュ（○×） ---------- */
  function rushCard() {
    const p = pack(), it = pick(R.pool), truth = Math.random() < 0.5;
    if (it.kind === 'r') return { it, top: it.old, bottom: truth ? it.w : pick(wrongNew(it, p)), truth, show: it.old + ' → ' + it.w };
    if (it.kind === 'l') return { it, top: it.w, bottom: truth ? it.exOld : distract(it, 'exOld', 1, ['l'])[0], truth, show: it.w + ' = ' + it.ex };
    if (it.kind === 'p') return { it, top: truth || Math.random() < 0.5 ? it.w : pick(badOf(it)), bottom: t('正しいつづり？'), truth: truth || false, show: it.w, fix: true };
    if (it.kind === 'g' && it.en) return { it, top: it.w, bottom: truth ? it.en : distract(it, 'en', 1, ['g'])[0], truth, show: it.w + ' = ' + it.en };
    if (it.kind === 'd' && it.def) return { it, top: it.w, bottom: truth ? it.def : distract(it, 'def', 1, ['d'])[0], truth, show: it.w + ' — ' + it.def };
    if (it.kind === 'w' && (it.img || it.def)) {
      const f = it.img && Math.random() < 0.5 ? 'img' : (it.def ? 'def' : 'img');
      return { it, top: it.w, bottom: truth ? it[f] : distract(it, f, 1)[0], truth, show: (it.img || '') + ' ' + it.w + (it.def ? ' — ' + it.def : '') };
    }
    if (it.kind === 'w' && it.py) return { it, top: it.w, bottom: truth ? it.py : distract(it, 'py', 1)[0], truth, show: it.w + ' ' + it.py };
    return { it, top: it.w + (it.py ? '  ' + it.py : ''), bottom: truth ? it.m : distract(it, 'm', 1, [it.kind])[0], truth, show: it.w + ' = ' + it.m };
  }
  function startRush() {
    focus(true);
    const pool = itemsOf(pack()).filter(it => ['w', 'p', 'r', 'l', 'g', 'd'].includes(it.kind));
    R = { mode: 'rush', end: Date.now() + RUSH_SEC * 1000, score: 0, combo: 0, maxCombo: 0, pool, lv0: level(lxpOf(S.lang)), miss: 0 };
    app.innerHTML = `
      <section class="play rush">
        <div class="bar">
          <button class="quit" id="quit" aria-label="${t('やめる')}">✕</button>
          <div class="clock"><span id="clockbar"></span></div>
          <span class="combo" id="rscore">0</span>
        </div>
        <div class="qcard">
          <p class="qlabel">${t('60秒ラッシュ')} · ${t('合っていれば ○')}<span class="imp">${t('まちがえると −3秒')}</span></p>
          <p class="prompt" id="rw"></p>
          <p class="sub big" id="rm"></p>
          <div class="opts tf">
            <button class="opt" id="yes"><span class="key">←</span>${t('○ 合ってる')}</button>
            <button class="opt" id="no"><span class="key">→</span>${t('× ちがう')}</button>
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
        ${up ? `<p class="levelup">${t('レベルアップ！ Lv {0}「{1}」', lv, title(lv))}</p>` : ''}
        <h2>${t('60秒ラッシュ')}</h2>
        <p class="bignum">${R.score}<small>${t(' 点')}</small></p>
        <p class="note">${isBest ? t('自己ベスト更新！') : t('ベスト {0} 点', best)}</p>
        <dl class="nums">
          <div><dt>XP</dt><dd>+${xp}${bonus ? ` <small>${t('＋宝箱 {0}', bonus)}</small>` : ''}</dd></div>
          <div><dt>${t('最長連鎖')}</dt><dd>${R.maxCombo}</dd></div>
          <div><dt>${t('ミス')}</dt><dd>${R.miss}</dd></div>
        </dl>
        <div class="row"><button class="go ghost" id="home">${t('ホームへ')}</button><button class="go" id="again">${t('もう一回')}</button></div>
      </section>`;
    document.getElementById('home').onclick = home;
    document.getElementById('again').onclick = startRush;
    R = null;
  }

  /* ---------- ホーム ---------- */
  // いま進める段階：前に開いていた段階 → パックのおすすめ（英語は B2）→ 単位が残っている最初の段階
  const lvName = l => nm(l) + (l.cefr ? ' · ' + l.cefr : l.track ? ' · ' + t(l.track) : '');
  const soonLine = sjs => sjs.length ? `<p class="soon">${t('準備中：')}${sjs.map(sj => esc(nm(sj)) + (sj.credits ? `（${sj.credits}）` : '')).join(t('・'))}</p>` : '';
  function curLevel(p) {
    const lv = curriculum(p), want = (S.openLv || {})[p.id] || p.start;
    return lv.find(l => l.id === want) || lv.find(l => l.subjects.some(sj => sj.units && !subjectDone(p, sj))) || lv[0];
  }
  function nextUnit(p) {
    const lv = curLevel(p);
    for (const sj of lv.subjects) for (const u of sj.units || []) if (unitOpen(u) && !passed(p.id, u)) return u;
    for (const g of groups(p)) for (const u of g.list) if (unitOpen(u) && (S.units[p.id + '|' + u.id] || 0) < 3) return u;
    return groups(p)[0].list[0];
  }
  const credits = (p, l) => l.subjects.reduce((a, sj) => [a[0] + (subjectDone(p, sj) ? sj.credits : 0), a[1] + sj.credits], [0, 0]);
  function grade(p, sj) {
    if (!sj.units) return '—';
    const b = sj.units.map(u => ((S.best || {})[p.id + '|' + u.id]) || 0);
    if (b.some(x => x < PASS * 100)) return '—';
    const avg = b.reduce((a, x) => a + x, 0) / b.length;
    return avg >= 95 ? 'S' : avg >= 90 ? 'A' : 'B';
  }
  function transcript() {
    focus(false);
    const p = pack(), lvls = curriculum(p);
    const all = lvls.reduce((a, l) => { const c = credits(p, l); return [a[0] + c[0], a[1] + c[1]]; }, [0, 0]), need = p.grad || all[1];
    const now = lvls.reduce((a, l) => a + l.subjects.reduce((b, sj) => b + (sj.soon ? 0 : sj.credits), 0), 0);
    app.innerHTML = `
      <section class="home">
        <div class="where"><button class="back" id="back" aria-label="${t('もどる')}">←</button><b class="tt">${t('{0} 成績表', esc(pname(p)))}</b></div>
        <p class="total">${t('取得単位 <b>{0}</b> / 卒業 {1}', all[0], need)}</p>
        <div class="xpbar"><span style="width:${Math.min(100, Math.round(all[0] / need * 100))}%"></span></div>
        <p class="can">${t('開講 {0} 単位（1学期 18 × 8）のうち {1} で卒業。いま取れる科目は {2} 単位分、のこりは準備中です。', all[1], need, now)}</p>
        ${lvls.map(l => { const c = credits(p, l); return `<h2 class="group">${esc(lvName(l))} <span class="cr">${t('{0}/{1} 単位', c[0], c[1])}</span></h2>
          ${l.life ? `<p class="life">${t('🎓 修了すると：')}<b>${esc(nm(l, 'life'))}</b></p>` : ''}
          ${l.can ? `<p class="can">${t('できること：')}${esc(nm(l, 'can'))}</p>` : ''}
          <table class="tr">${l.subjects.map(sj => `<tr class="${subjectDone(p, sj) ? 'got' : ''}"><th>${esc(nm(sj))}${sj.soon ? ` <small>${t('準備中')}</small>` : ''}</th><td>${t('{0} 単位', sj.credits)}</td><td class="gr">${sj.soon ? '' : grade(p, sj)}</td><td>${subjectDone(p, sj) ? '✓' : ''}</td></tr>`).join('')}</table>`; }).join('')}
        <p class="foot">${t('島を 80% 以上で合格すると、その科目の島がそろった時に単位がとれます。成績は島ごとの最高点の平均（S 95%〜、A 90%〜、B 80%〜）。')}</p>
      </section>`;
    document.getElementById('back').onclick = home;
    window.scrollTo(0, 0);
  }
  function home() {
    clearInterval(timer); R = null; view = 'home'; focus(false); paintHead();
    const p = pack(), xp = lxpOf(p.id), lv = level(xp), isle = isleOf(p), a = lvStart(lv), b = lvStart(lv + 1), q = quest();
    const rv = reviewList(), rv3 = rv.filter(it => it.star === 3).length;
    const qv = { xp: q.xp, combo: q.combo, rush: q.rush };
    const qdone = QUESTS.filter(x => qv[x.id] >= x.goal).length;
    const nu = nextUnit(p), cl = curLevel(p), g = p.levels ? gradeOf(p) : 0;
    let n = 0;
    const unitCard = (u, list) => {
      n++;
      const open = unitOpen(u), got = S.units[S.lang + '|' + u.id] || 0;
      return `<li><button class="unit ${got ? 'done' : ''} ${u === nu ? 'next' : ''}" data-u="${u.id}" ${open ? '' : 'disabled'}>
        <span class="uicon ${/^[\w\-À-ɏ]+$/.test(u.icon) ? 'txt' + (u.icon.length > 3 ? ' long' : '') : ''}" aria-hidden="true">${open ? esc(u.icon) : '🔒'}</span>
        <span class="utext"><span class="uno">${t('島 {0}', n)}</span><span class="uname">${esc(nm(u))}</span></span>
        <span class="ustars" aria-label="${t('星 {0}', got)}">${stars(got)}</span></button></li>`;
    };
    app.innerHTML = `
      <section class="home">
        <div class="where">
          <button class="back" id="toChart" aria-label="${t('海図へもどる')}">⚓</button>
          <span class="imark sm" style="--h:${isle.hue}" aria-hidden="true">${esc(isle.mark)}</span>
          <div class="wlv">
            <p><b>${esc(pname(p))}</b>${p.unofficial ? `<small class="unoff">${t('非公式')}</small>` : ''} <small>Lv ${lv} ${title(lv)}</small></p>
            <div class="xpbar"><span style="width:${Math.round((xp - a) / (b - a) * 100)}%"></span></div>
          </div>
          ${p.levels ? `<button class="back tr-b" id="toTr">${t('成績表')}</button>` : ''}
        </div>
        <div class="modes">
          <button class="mode ${rv.length ? 'due' : ''}" id="review" ${rv.length ? '' : 'disabled'}><b>${t('復習')}</b><span>${rv.length ? `${t('今日 {0}問', rv.length)}${rv3 ? ` · ★★★ ${rv3}` : ''}` : t('今日の分はなし')}</span></button>
          <button class="mode" id="rush"><b>${t('60秒ラッシュ')}</b><span>${t('ベスト {0} 点', S.rush[S.lang] || 0)}</span></button>
        </div>
        <details class="quests"><summary>${t('今日のクエスト')} <span class="qdots">${QUESTS.map(x => qv[x.id] >= x.goal ? '●' : '○').join('')}</span> <span class="tag">${q.bonus ? t('宝箱 受けとり済み') : `${qdone}/3 · ${t('宝箱 +30')}`}</span></summary>
          <ul>${QUESTS.map(x => { const v = Math.min(x.goal, qv[x.id]); return `<li class="${v >= x.goal ? 'ok' : ''}"><span class="chk">${v >= x.goal ? '✓' : ''}</span>${t(x.text)}<span class="cnt">${v}/${x.goal}</span></li>`; }).join('')}</ul>
        </details>
        ${p.unofficial ? `<p class="unoff-note">${t('このコースは非公式です。自分たちで作った「規則的な英語のつづり」の実験で、実際の英語のつづりではありません。')}</p>` : ''}
        ${p.reform ? `<details class="rules"><summary>${t('{0}の決まり（同じ音はいつも同じつづり）', esc(pname(p)))}</summary><p>${esc(nm(p, 'about'))}</p>
          <table>${p.rules.map(([l, d]) => `<tr><th>${esc(l)}</th><td>${esc(d)}</td></tr>`).join('')}</table></details>` : ''}
        ${p.promise ? `<p class="promise">${esc(nm(p, 'promise'))}</p>` : ''}
        ${p.levels && !g ? `<div class="enroll"><p>${t('まず入学テストで、どの学年から始めるかを決めましょう。')}</p>
          <button class="mode testb" id="place"><b>${t('入学テスト（約4分）')}</b><span>${t('A1〜B2 を判定。A2 以上なら2年生、B2 以上なら3年生から始められます')}</span></button>
          <button class="go ghost" id="year1">${t('1年生から始める')}</button></div>` : ''}
        ${g ? `<p class="can">${t('あなたは{0}年生。{0}年生の科目がおすすめですが、どの学年の科目も受けられます。', g)}</p>` : ''}
        ${curriculum(p).map(l => { const c = credits(p, l); const open = l === cl; const rec = g && yearOf(l) === g; return `<details class="level ${rec ? 'rec' : ''}" data-lv="${esc(l.id)}" ${open ? 'open' : ''}>
          <summary><b>${esc(lvName(l))}</b>${rec ? `<span class="goal">${t('おすすめ')}</span>` : ''}${l.goal ? `<span class="goal">${t('🎯 目標')}</span>` : l.extra ? `<span class="extra">${t('上の道')}</span>` : ''}${c[1] ? `<span class="cr">${t('{0}/{1} 単位', c[0], c[1])}</span>` : ''}</summary>
          ${l.life ? `<p class="life">${t('🎓 修了すると：')}<b>${esc(nm(l, 'life'))}</b></p>` : ''}
          ${l.goal ? `<p class="can">${t('ここが実用のゴール。英語で働けるなら、困ることはまずありません。')}</p>` : l.extra ? `<p class="can">${t('B2 の先、もっと学びたい人のための上の道です。')}</p>` : ''}
          ${l.can ? `<p class="can">${t('できること：')}${esc(nm(l, 'can'))}</p>` : ''}
          ${l.subjects.filter(sj => !sj.soon).map(sj => `<h3 class="subj">${esc(nm(sj))}${sj.credits ? ` <span class="cr ${subjectDone(p, sj) ? 'got' : ''}">${t('{0} 単位', sj.credits)}${subjectDone(p, sj) ? ' ✓' : ''}</span>` : ''}</h3>
            <ul class="units">${sj.units.map(u => unitCard(u)).join('')}</ul>`).join('')}
          ${soonLine(l.subjects.filter(sj => sj.soon))}
          ${c[1] && l.subjects.some(sj => sj.units) ? `<button class="mode testb" data-test="${esc(l.id)}"><b>${t('{0} 認定テスト', esc(l.cefr || l.id))}</b><span>${t('15問・80% で合格すると、この学期の科目の単位をまとめて認定（飛び級）')}</span></button>` : ''}
        </details>`; }).join('')}
        ${hasSynth && !canSpeakNow() ? `<p class="foot">${t('この端末には{0}の読み上げ音声が入っていないので、聞く問題はお休みしています。端末の設定（テキスト読み上げ）で音声を足すと出るようになります。', t(p.tts.startsWith('zh') ? '中国語' : '英語'))}</p>` : ''}
        ${g ? `<p class="foot"><button class="back" id="replace">${t('入学テストを受け直す')}</button></p>` : ''}
        <p class="foot">${t('1ラウンド10問・約3分。最後の1問は XP 2倍。正解した語も、1日・2日・4日…と間をあけて復習に戻ってきます。')}</p>
        <div class="cta"><button class="go big" id="go">▶ ${p.levels && !g ? t('入学テスト（約4分）') : rv.length >= 5 ? t('復習 {0}問', Math.min(rv.length, ROUND)) : t('つづき：') + esc(nm(nu))}</button></div>
      </section>`;
    app.querySelectorAll('.unit').forEach(b => b.onclick = () => startUnit(b.dataset.u));
    document.getElementById('toChart').onclick = chart;
    const tb = document.getElementById('toTr'); if (tb) tb.onclick = transcript;
    const pb = document.getElementById('place'); if (pb) pb.onclick = startPlace;
    const y1 = document.getElementById('year1'); if (y1) y1.onclick = () => { enroll(p, 1); save(); home(); };
    const rp = document.getElementById('replace'); if (rp) rp.onclick = startPlace;
    app.querySelectorAll('[data-test]').forEach(b => b.onclick = () => startTest(b.dataset.test));
    app.querySelectorAll('details.level').forEach(d => d.addEventListener('toggle', () => { if (d.open) { S.openLv = S.openLv || {}; S.openLv[p.id] = d.dataset.lv; save(); } }));
    document.getElementById('review').onclick = startReview;
    document.getElementById('rush').onclick = startRush;
    document.getElementById('go').onclick = () => p.levels && !g ? startPlace() : rv.length >= 5 ? startReview() : startUnit(nu.id);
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
  /* ---------- ログイン（sync.js）：だれでも。ログインしなくても遊べる ---------- */
  function acctHtml() {
    const ls = window.langSync, st = ls ? ls.state : { status: 'off' };
    if (!ls) return `<div class="acct"><p class="small">ログインは読み込み中か、使えません。記録はこの端末に残ります。</p></div>`;
    if (st.user) return `<div class="acct in"><p><b>${esc(st.user.name || 'ログイン中')}</b> ${st.status === 'loading' ? '· 記録を読み込み中…' : st.status === 'error' ? '· クラウドに保存できませんでした（この端末には残っています）' : '· 記録はクラウドにも保存中。別の端末でも続きから'}</p>
      <button class="back" id="logout">ログアウト</button></div>`;
    return `<div class="acct"><p><b>ログイン</b>すると、記録をクラウドにも保存して、別の端末でも続きから遊べます。しなくても遊べます。</p>
      <button class="go" id="gLogin">Google でログイン</button>
      <details class="mail"><summary>メールでログイン・登録</summary>
        <input id="mMail" type="email" autocomplete="email" placeholder="メールアドレス">
        <input id="mPass" type="password" autocomplete="current-password" placeholder="パスワード（6文字以上）">
        <div class="row"><button class="go ghost" id="mIn">ログイン</button><button class="go ghost" id="mUp">新しく登録</button></div>
        <button class="back" id="mReset">パスワードを忘れた</button>
      </details>
      <p class="small" id="acctMsg" aria-live="polite"></p>
      <p class="small">クラウドに置くのは学習の記録だけです。名前やメールアドレスは保存しません。</p></div>`;
  }
  function bindAcct() {
    const ls = window.langSync; if (!ls) return;
    const $ = id => document.getElementById(id), msg = s => { const m = $('acctMsg'); if (m) m.textContent = s; };
    const ERR = { 'auth/invalid-email': 'メールアドレスの形を確かめてください。', 'auth/missing-password': 'パスワードを入れてください。', 'auth/weak-password': 'パスワードは6文字以上にしてください。', 'auth/email-already-in-use': 'このメールはもう登録されています。「ログイン」を押してください。', 'auth/invalid-credential': 'メールかパスワードがちがいます。', 'auth/too-many-requests': 'しばらく待ってからもう一度どうぞ。', 'auth/unauthorized-domain': 'このページはまだログインに登録されていません。' };
    const run = f => async () => { msg(''); try { await f(); } catch (e) { msg(ERR[e && e.code] || 'ログインできませんでした。もう一度お試しください。'); } };
    const mail = () => ($('mMail').value || '').trim(), pass = () => $('mPass').value || '';
    if ($('logout')) $('logout').onclick = run(() => ls.logout());
    if ($('gLogin')) $('gLogin').onclick = run(() => ls.google());
    if ($('mIn')) $('mIn').onclick = run(() => ls.mailLogin(mail(), pass()));
    if ($('mUp')) $('mUp').onclick = run(() => ls.mailSignup(mail(), pass()));
    if ($('mReset')) $('mReset').onclick = run(async () => { await ls.mailReset(mail()); msg('パスワードを決め直すメールを送りました。'); });
  }
  document.addEventListener('lang-user', () => { if (view === 'chart' && !R) { const a = app.querySelector('.acct'); if (a) { a.outerHTML = acctHtml(); bindAcct(); } } });
  function chart() {
    clearInterval(timer); R = null; view = 'chart'; focus(false); paintHead();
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
        <p class="promise"><b>2年で、ゼロから B2 へ。</b>英語で考えて、自分で学び続けられる力を。</p>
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
        ${acctHtml()}
      </section>`;
    app.querySelectorAll('[data-l]').forEach(el => el.onclick = () => sail(el.dataset.l));
    bindAcct();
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

  function paintHead() {
    const here = document.querySelector('.top .here'); if (here) here.textContent = t('言語学習');
    const L = uiLang(); document.documentElement.lang = L === 'zh' ? 'zh-CN' : L;
    const jb = document.getElementById('jaui'), pk = pack();
    if (jb) { jb.hidden = view === 'chart' || !pk || !pk.ui; jb.textContent = S.uiJa ? (pk && pk.ui === 'zh' ? '中' : 'A') : 'あ'; jb.setAttribute('aria-pressed', S.uiJa ? 'true' : 'false'); jb.setAttribute('aria-label', t('日本語で表示')); }
    paintSound();
  }
  const jb = document.getElementById('jaui');
  if (jb) jb.onclick = () => { S.uiJa = !S.uiJa; save(); home(); };
  const snd = document.getElementById('sound');
  const paintSound = () => { snd.textContent = S.sound ? '🔔' : '🔕'; snd.setAttribute('aria-label', S.sound ? t('効果音オン') : t('効果音オフ')); };
  snd.onclick = () => { S.sound = !S.sound; save(); paintSound(); };
  paintSound();
  chart();
})();
