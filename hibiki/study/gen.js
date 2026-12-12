// 問題生成（2026-12-12）。gen-bank.json のもとの問題から、毎回ちがう形で出す。
// ① 形を変える（正解が増えるほど。下の stage）：同じ問題でも 4択・○×（わざと違う答えを入れた文も）・「この中に正解はない」・書いて答える・逆向き（意味→言葉）などに変え、
//    前回と同じ形は避ける。選択肢は毎回まぜ、数字の答えはまちがいの数字を毎回作り直す。計算の型（CALC）は数字そのものを毎回変える。
// ③ まちがえた問題は 1日 → 3日 → 7日 で、形を変えてもう一度出す（7日後に正解で「覚えた」）。
// 記録は hibiki-study-gen-v1（sync.js が端末どうしでそろえる）：it＝問題ごと（n 出た回数・ok 正解数・box 再出題の段・due・lf 前の形・lt）、log＝出したセットと答え。
// 確信度ボタンは今回は入れない（入れるなら answer() の ok を「正解かつ自信あり」にするだけ）。
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.StudyGen = factory();
}(typeof window === 'undefined' ? globalThis : window, function () {
  'use strict';
  var DAY = 864e5, STEPS = [1, 3, 7], KEY = 'hibiki-study-gen-v1', LOGMAX = 300;
  var NAME = { money: '貨幣金融論', macro: '上級マクロ', ch: 'デジタル経済', tradition: '伝統社会', religion: '世界の宗教', open: '開かれた社会',
    ecopsy: '経済心理学', 'korea-power': '韓国学', 'fun-science': '楽しさの科学', 'loved-play': '愛される遊び', 'human-understanding': '人間理解学' };
  function course(l) { return l === 'digital-final' ? 'ch' : String(l).replace(/-final$/, '').replace(/\d+$/, ''); }
  function shuffle(a, rnd) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pickN(a, n, rnd) { return shuffle(a, rnd).slice(0, n); }
  function dayStart(now) { var d = new Date(now); d.setHours(0, 0, 0, 0); return d.getTime(); }
  function norm(s) { return String(s).normalize('NFKC').toLowerCase().replace(/[\s、。・,.()（）「」『』〜~\-ー]/g, '').replace(/罠/g, 'わな'); }

  // 数字の答え：単位はそのまま、まちがいの数字を毎回作り直す
  var NUM = /^([^\d]*?)(\d[\d,]*(?:\.\d+)?)([^\d]*)$/;
  function fmt(x) { x = Math.round(x * 100) / 100; return x >= 1000 ? x.toLocaleString('en-US') : String(x); }
  function near(v, rnd) {
    var c = [v * 2, v / 2, v * 10, v / 10, v + 1, v - 1, v * 1.5, v * 4, v / 4, v + 5, v - 5].map(function (x) { return Math.round(x * 100) / 100; })
      .filter(function (x) { return x > 0 && x !== v; });
    var seen = {}, out = [];
    shuffle(c, rnd).forEach(function (x) { var s = fmt(x); if (!seen[s] && s !== fmt(v)) { seen[s] = 1; out.push(x); } });
    return out.slice(0, 3);
  }
  function numeric(it) { return it.k === 'mc' && NUM.test(it.a) && it.x.every(function (x) { return /\d/.test(x); }); }

  // 計算の型：数字を毎回変えて、答えを計算しなおす
  var CALC = [
    { i: 'calc:m-r', l: 'money9', f: function (rnd) { var r = [2, 4, 5, 10, 20, 25][Math.floor(rnd() * 6)];
      return { q: '銀行が預金の ' + r + '% を残し、残りをすべて貸すとき、通貨乗数（m ＝ 1 ÷ 残す割合）は？', a: 100 / r, u: '倍', e: 'm ＝ 1 ÷ ' + r / 100 + ' ＝ ' + fmt(100 / r) + '。残す割合が小さいほど、お金は何倍にもふえる。' }; } },
    { i: 'calc:M-mB', l: 'money9', f: function (rnd) { var m = [2, 4, 5, 8, 10][Math.floor(rnd() * 5)], B = [5, 10, 20, 30, 50][Math.floor(rnd() * 5)];
      return { q: 'お金のもと（本源通貨）B が ' + B + '兆ウォン、通貨乗数 m が ' + m + ' のとき、世の中のお金 M は？', a: m * B, u: '兆ウォン', e: 'M ＝ m × B ＝ ' + m + ' × ' + B + ' ＝ ' + m * B + '兆ウォン。' }; } },
    { i: 'calc:bond', l: 'money12', f: function (rnd) { var c = [50, 100, 200][Math.floor(rnd() * 3)], r = [2, 4, 5, 10, 20][Math.floor(rnd() * 5)];
      return { q: '毎年 ' + c + 'ウォンの利息がずっともらえる債券。世の中の金利が ' + r + '% のとき、債券の値段は？', a: c * 100 / r, u: 'ウォン', e: '債券の値段 ＝ 毎年の利息 ÷ 金利 ＝ ' + c + ' ÷ ' + r / 100 + ' ＝ ' + fmt(c * 100 / r) + 'ウォン。金利が上がると値段は下がる。' }; } },
    { i: 'calc:mult', l: 'money13', f: function (rnd) { var b = [0.5, 0.6, 0.75, 0.8, 0.9][Math.floor(rnd() * 5)], g = [1, 2, 3, 4][Math.floor(rnd() * 4)];
      var k = Math.round(1 / (1 - b) * 100) / 100;
      return { q: '限界消費性向が ' + b + ' のとき、政府の支出を ' + g + '兆ウォン増やすと、国民所得はいくら増える？', a: Math.round(g * k * 100) / 100, u: '兆ウォン', e: '乗数 ＝ 1 ÷ (1 − ' + b + ') ＝ ' + fmt(k) + '。' + g + ' × ' + fmt(k) + ' ＝ ' + fmt(g * k) + '兆ウォン。' }; } }
  ];
  CALC.forEach(function (c) { c.k = 'calc'; });

  // この問題で使える形
  function forms(it, ctx) {
    if (it.k === 'calc') return ['4択', '書く'];
    if (it.k === 'mc') return numeric(it) ? ['4択', '○×', 'ない'] : ['4択', '○×', 'ない'];
    if (it.k === 'fill') return it.a.length <= 14 ? ['選ぶ', '○×', '書く'] : ['選ぶ', '○×'];
    if (it.k === 'tf') return ctx && sibs(it, ctx).length >= 2 ? ['○×', 'どれ'] : ['○×'];
    if (it.k === 'pair') return it.x.length >= 2 ? ['意味', '言葉', '○×'] : ['○×'];
    if (it.k === 'ord') return ['次', '前', '○×'];
    return ['4択'];
  }
  function sibs(it, ctx) { return (ctx.items || []).filter(function (o) { return o.k === 'tf' && o.l === it.l && o.t !== it.t; }); }
  var LABEL = { '4択': '4択', '○×': '○か×か', 'ない': '正解がないこともある', '選ぶ': '穴うめ', '書く': '書いて答える', 'どれ': 'どれ？',
    '意味': '意味をえらぶ', '言葉': '言葉をえらぶ', '次': '並び', '前': '並び' };

  // 1問を作る。返す形：{ id, l, f, tag, q, show（問いの下の文）, ch（選択肢）, ok（正解の番号）| write（書く答え）, a（正しい答えの文）, rev（ふり返り用の文）, e }
  // 段階（2026-12-12 本人「最初は同じ問題を何回も出して覚えさせる。少しずつ違うものに」）：正解の数で決める。
  // 0＝覚える（正解0〜1回）：もとの形だけ・選択肢の順番だけ変える・計算の数字も同じ／1＝少し変える（2〜3回）：もとの形か○×／2＝いろいろ（4回〜）：全部の形、前回の形はさける
  function stage(r) { var ok = r ? r.ok || 0 : 0; return ok < 2 ? 0 : ok < 4 ? 1 : 2; }
  function seeded(s) { var h = 2166136261; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return function () { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; return (h % 1e6) / 1e6; }; }
  function make(it, ctx, rnd, last, stg) {
    var fs = forms(it, ctx), cand;
    if (stg === 0) cand = fs.slice(0, 1);
    else if (stg === 1) { cand = fs.slice(0, 1).concat(fs.indexOf('○×') > 0 ? ['○×'] : []); if (cand.length > 1) cand = cand.filter(function (f) { return f !== last; }); }
    else cand = fs.length > 1 ? fs.filter(function (f) { return f !== last; }) : fs;
    var f = cand[Math.floor(rnd() * cand.length)], Q = { id: it.i, l: it.l, f: f, tag: LABEL[f] || f, e: it.e || '', stage: stg == null ? 2 : stg };
    function choose(right, wrongs, n) { var all = shuffle([right].concat(pickN(wrongs, (n || 4) - 1, rnd)), rnd); Q.ch = all; Q.ok = all.indexOf(right); }
    function tf(statement, truth, a) { Q.show = statement; Q.ch = ['○', '×']; Q.ok = truth ? 0 : 1; Q.a = a; }
    function wrongsOf(x) { var w = x.x && x.x.length ? x.x.slice() : (ctx.pool && ctx.pool[x.l] || []).filter(function (p) { return p !== x.a; }); return w; }
    if (it.k === 'calc') {
      var c = it.f(stg === 0 ? seeded(it.i) : rnd), right = fmt(c.a) + c.u; Q.q = c.q; Q.e = c.e; Q.a = right;
      if (f === '書く') { Q.write = fmt(c.a); Q.unit = c.u; Q.num = true; }
      else choose(right, near(c.a, rnd).map(function (x) { return fmt(x) + c.u; }));
      Q.rev = c.q + ' → ' + right; return Q;
    }
    if (it.k === 'mc') {
      var ws = it.x.slice();
      if (numeric(it)) { var m = it.a.match(NUM), v = +m[2].replace(/,/g, ''); ws = near(v, rnd).map(function (x) { return m[1] + fmt(x) + m[3]; }); if (ws.length < 3) ws = it.x.slice(); }
      Q.q = it.q; Q.a = it.a;
      if (f === '○×') { var t = rnd() < 0.5; tf('答え：「' + (t ? it.a : pickN(it.x, 1, rnd)[0]) + '」', t, it.a); }
      else if (f === 'ない') {
        var gone = rnd() < 0.35, NONE = 'この中に正解はない';
        var shown = gone ? pickN(it.x, 3, rnd) : shuffle([it.a].concat(pickN(ws, 2, rnd)), rnd);
        Q.ch = shown.concat([NONE]); Q.ok = gone ? 3 : shown.indexOf(it.a);
      } else choose(it.a, ws);
      Q.rev = it.q + ' → ' + it.a; return Q;
    }
    if (it.k === 'fill') {
      var w = wrongsOf(it); Q.a = it.a; Q.rev = it.s.replace('＿＿', '【' + it.a + '】');
      if (f === '○×' && w.length) { var tt = rnd() < 0.5; Q.q = 'この文は正しい？'; tf(it.s.replace('＿＿', '【' + (tt ? it.a : pickN(w, 1, rnd)[0]) + '】'), tt, it.s.replace('＿＿', '【' + it.a + '】')); }
      else if (f === '書く') { Q.q = '＿＿に入る言葉を書く'; Q.show = it.s; Q.write = it.a; }
      else { Q.q = '＿＿に入るのは？'; Q.show = it.s; Q.f = '選ぶ'; Q.tag = LABEL['選ぶ']; choose(it.a, w.length >= 3 ? w : w.concat(['（なし）']).slice(0, 3)); }
      return Q;
    }
    if (it.k === 'tf') {
      Q.a = (it.t ? '○ ' : '× ') + it.s;
      if (f === 'どれ') {
        var others = pickN(sibs(it, ctx), Math.min(3, sibs(it, ctx).length), rnd).map(function (o) { return o.s; });
        Q.q = it.t ? '正しい文はどれ？（ほかはまちがい）' : 'まちがっている文はどれ？（ほかは正しい）';
        Q.ch = shuffle([it.s].concat(others), rnd); Q.ok = Q.ch.indexOf(it.s); Q.a = it.s;
      } else { Q.q = 'この文は正しい？'; tf(it.s, it.t, Q.a); }
      return Q;
    }
    if (it.k === 'pair') {
      Q.a = it.q + ' ＝ ' + it.a;
      if (f === '意味') { Q.q = '「' + it.q + '」の意味は？'; choose(it.a, it.x); }
      else if (f === '言葉') { Q.q = 'この意味の言葉は？'; Q.show = it.a; choose(it.q, it.y); }
      else { var tp = rnd() < 0.5; Q.q = 'この組み合わせは正しい？'; tf(it.q + ' ＝ ' + (tp ? it.a : pickN(it.x, 1, rnd)[0]), tp, Q.a); }
      return Q;
    }
    if (it.k === 'ord') {
      var o = it.o; Q.a = o.join(' → ');
      if (f === '○×') {
        var p = pickN(o.map(function (_, i) { return i; }), 2, rnd), tt2 = p[0] < p[1];
        Q.q = '順番として正しい？'; tf('「' + o[p[0]] + '」が先、「' + o[p[1]] + '」があと', tt2, Q.a);
      } else {
        var nx = f === '次', at = nx ? Math.floor(rnd() * (o.length - 1)) : 1 + Math.floor(rnd() * (o.length - 1));
        Q.q = nx ? '「' + o[at] + '」のすぐ次に来るのは？' : '「' + o[at] + '」のすぐ前に来るのは？';
        choose(o[nx ? at + 1 : at - 1], o.filter(function (_, i) { return i !== at && i !== (nx ? at + 1 : at - 1); }), Math.min(4, o.length - 1));
      }
      return Q;
    }
    return Q;
  }

  // ③ まちがいの再出題：まちがい → 1日後。期限のあとに正解 → 3日後 → 7日後 → 正解で「覚えた」（box 0）
  function answer(rec, ok, now, form) {
    var r = rec ? Object.assign({}, rec) : { n: 0, ok: 0, box: 0, due: 0 };
    r.n++; if (ok) r.ok++; r.lt = now; r.lf = form; r.last = ok ? 1 : 0;
    if (!ok) { r.box = 1; r.due = dayStart(now) + STEPS[0] * DAY; }
    else if (r.box > 0 && now >= r.due) { if (r.box >= STEPS.length) { r.box = 0; r.due = 0; } else { r.due = dayStart(now) + STEPS[r.box] * DAY; r.box++; } }
    return r;
  }
  function isDue(r, now) { return !!r && r.box > 0 && r.due <= now; }

  // セットを作る：期限の来たまちがいを先に、残りは「まだ出ていない・苦手な講・★の多い」問題を重くしてまぜる（1講から3問まで）
  function pickSet(bank, st, scope, n, now, rnd, weak) {
    var it = (st && st.it) || {}, inScope = function (x) { return scope === 'all' || course(x.l) === scope; };
    var pool = bank.items.concat(CALC).filter(inScope), due = [], rest = [];
    pool.forEach(function (x) { (isDue(it[x.i], now) ? due : rest).push(x); });
    var out = shuffle(due, rnd).slice(0, n), per = {};
    out.forEach(function (x) { per[x.l] = (per[x.l] || 0) + 1; });
    var wts = rest.map(function (x) {
      var r = it[x.i], w = x.w || 2;
      if (!r) w *= 1.6; else if (r.box > 0) w *= 0.15; else if (stage(r) === 0) w *= 2.5; else w *= r.last ? 0.5 : 1.2;
      if (weak && weak[x.l]) w *= 2;
      if (x.k === 'calc') w *= 1.5;
      return w;
    });
    while (out.length < n && rest.length) {
      var sum = wts.reduce(function (a, b) { return a + b; }, 0), r0 = rnd() * sum, k = 0;
      while (k < wts.length - 1 && (r0 -= wts[k]) > 0) k++;
      var x = rest.splice(k, 1)[0]; wts.splice(k, 1);
      if ((per[x.l] || 0) >= 3 && rest.length > n) continue;
      per[x.l] = (per[x.l] || 0) + 1; out.push(x);
    }
    return { due: due.length, items: shuffle(out, rnd) };
  }

  // 理解度：講ごとの正解率と、再出題中の数
  function stats(bank, st, scope) {
    var it = (st && st.it) || {}, by = {};
    bank.items.concat(CALC).forEach(function (x) {
      if (scope !== 'all' && course(x.l) !== scope) return;
      var r = it[x.i], b = by[x.l] = by[x.l] || { l: x.l, total: 0, seen: 0, n: 0, ok: 0, review: 0 };
      b.total++; if (r) { b.seen++; b.n += r.n; b.ok += r.ok; if (r.box > 0) b.review++; }
    });
    return Object.keys(by).map(function (k) { return by[k]; });
  }
  function dueCount(bank, st, scope, now) {
    var it = (st && st.it) || {}, c = 0;
    bank.items.concat(CALC).forEach(function (x) { if ((scope === 'all' || course(x.l) === scope) && isDue(it[x.i], now)) c++; });
    return c;
  }
  function record(st, set, scope, now) {
    st = st || { v: 1, it: {}, log: [] }; st.it = st.it || {}; st.log = st.log || [];
    set = set.filter(function (q) { return !q.rep; });
    set.forEach(function (q) { st.it[q.id] = answer(st.it[q.id], !!q.right, now, q.f); });
    st.log.push({ t: now, s: scope, r: set.map(function (q) { return [q.id, q.f, q.right ? 1 : 0]; }) });
    if (st.log.length > LOGMAX) st.log = st.log.slice(-LOGMAX);
    return st;
  }
  function check(Q, typed) { return Q.num ? Math.abs(parseFloat(String(typed).normalize('NFKC').replace(/,/g, '')) - parseFloat(Q.write)) < 0.01 : norm(typed) === norm(Q.write); }

  return { KEY: KEY, DAY: DAY, STEPS: STEPS, NAME: NAME, CALC: CALC, course: course, forms: forms, make: make, answer: answer, isDue: isDue,
    pickSet: pickSet, stage: stage, stats: stats, dueCount: dueCount, record: record, check: check, shuffle: shuffle, near: near, fmt: fmt };
}));
