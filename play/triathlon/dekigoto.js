// 小さな出来事、思い出話、いない間のまとめ（2027-01-02 本人「ゲームとして改善」の2〜4つ目。中身は案）
// せりふは本人「Geminiなど外部も使って」でGeminiに案を出させ、合わない物を直すか外した。数や点で仲の良さを見せない
(function (root) {
  'use strict';
  // m と d：その出来事の日。name：まとめに出す短い言葉
  const EV = [
    { k: 'hana', m: 4, d: 8, n: '畑に、最初の花が咲きました', at: '秋の野菜', mio: '風が吹くたび、葉っぱがカサカサって。何か言いたそうな音だったよ。', genta: 'おっ、つぼみだ！ って言った次の朝に、咲いてた！', sora: '泥のついた指でさわるのは、もったいなくて。つい、横でしゃがんでた。' },
    { k: 'niji', m: 6, d: 24, n: '大雨のあとに、虹が出ました', at: '小山の見はり台', mio: 'どしゃぶりの音がいなくなって、軒下から、ポタン、て一つぶずつ落ちてた。', genta: 'でっかい虹だった！ 何色あるか数えた！ いち、に、さん……で、消えた！', sora: '靴下はまだぬれてたけど、空だけ先に、アイロンをかけたみたいだった。' },
    { k: 'hoshi', m: 8, d: 12, n: '夜に、星がたくさん流れました', at: '小山の見はり台', mio: '願いごと、言おうとしたのに、のどがキュッて鳴っただけだった。', genta: '流れ星だ！ どこに落ちたか、おれはだいたい……わからない！', sora: 'まばたきしたら、終わってた。ぼくの手伝いも、あれくらい早いといいな。' },
    { k: 'neko', m: 9, d: 20, n: 'ねこが、屋根で昼寝をしていました', at: '直す家', mio: 'あの丸い背中、屋根の上でも、ずり落ちないんだ。……まねして、寝てみたい。', genta: 'おーい、落ちるぞ！ ……って言ったら、にらまれた！', sora: 'ぼくの昼寝の予定、あの子に先をこされた。かわら1枚ぶん、ゆずっておく。' },
    { k: 'ine', m: 10, d: 22, n: '稲かりが終わりました', at: '田', mio: '鎌のザクッて音、もう聞こえない。田んぼが広くて、自分の声が小さくなる。', genta: '腰がバキバキだ！ でも、束はきっちり結べた！ たぶん、ほどけない！', sora: '手のひらに、稲のあとが残ったよ。今夜は、これを数えながら寝られそう。' },
    { k: 'ichi', m: 11, d: 16, n: '大きな市の日でした', at: '市場', mio: '「はい、まいど！」って、市場の人の声なら、いくらでも出るのに。', genta: 'かごが重くて、腕がプルプルだ！ でも、まだ半分も回ってなかった！', sora: '値札の字、ぼくが書いたんだ。大根のとなりで、少し笑ってる気がする。' },
    { k: 'yuki', m: 12, d: 18, n: '初雪がふりました', at: '坂の下の広場', mio: '屋根の音が消えて、遠くのくしゃみまで聞こえた。……ちょっとだけ、好き。', genta: '靴の裏が、キュッて鳴った！ 雪の道って、こういう音なのか！', sora: '湯のみの湯気が、まっすぐ上がってた。ぼくも、早歩きをやめてみたよ。' },
    { k: 'kenka', m: 1, d: 25, n: '小さい子が2人、けんかして、仲直りしました', at: '坂の下の広場', mio: '怒ってた声と、いま笑ってる声。同じ口から出るから、ふしぎ。', genta: 'けんかの理由は、知ってるぞ！ えーと、赤いビー玉だ！ ……たぶん！', sora: '泣いたあとに鼻をすする音って、雨上がりの水たまりに、少し似てるね。' },
    { k: 'tegami', m: 2, d: 14, n: '遠くの町から、手紙が届きました', at: '市場', mio: '封を切る、ビリッて音。だれかが遠くで息を吸ったみたいで、どきっとした。', genta: '字がかすれて、読めない！ ……って言ったら、おばあさんが読んでくれた！', sora: '手紙のはしが、少し折れてた。急いで来たんだな、って思うことにする。' },
    { k: 'tanjo', m: 3, d: 9, n: '小さい子の誕生日でした', at: 'みんなの長い家', mio: '「おめでとう」って、いろんな人の声で練習したのに。自分のだと、かすれた。', genta: 'ろうそく、おれが消しそうになった！ 息が大きいんだ！ あぶなかった！', sora: 'つつみのひも、二重に結んじゃってね。開けるのに、いちばん時間がかかった。' },
  ];
  // 前にたのんでできた物の、思い出話。{o} は物の名前
  const MEMO = {
    mio: ['{o}、前を通るたびに、トントンって小さくたたいてる。いい音がするから。', '市場の人の声で「りっぱな{o}だ」って言ったら、おばあさんが笑ってくれた。', '雨の日、{o}のにおいが濃くなるの、すき。……あ、言っちゃった。', '{o}ができてから、帰ってくる人の足音が、少し変わった気がする。'],
    genta: ['{o}、毎日見てるぞ！ どこがすごいか、説明もできる！ ……半分くらい！', '風が吹くと、{o}がギシッて鳴るだろ。あれ、おれには合図に聞こえる！', '{o}のすぐ横、いい場所だろ！ おれが見つけたって、みんなに言ってる！', '{o}、前より少し、日に焼けてる。……おれもだ！'],
    sora: ['{o}を見ると、少し肩の力が抜けるんだ。本当だよ。', 'きのう、{o}のほこりを払っておいたよ。だれにもたのまれてないけどね。', '帰り道、{o}に「ただいま」って言ってみた。返事はなかったけど、笑えた。', '{o}、もう前からあったみたいな顔をしてる。ぼくも、早くそうなりたいな。'],
  };
  const HI = { mio: 'あ。……おかえり、って言っていいのかな、声にも。', genta: '声！ 帰ってきたな！', sora: 'おかえりなさい。席は、あけてあります。声だけど。' };
  const DAY = 864e5, t0 = Date.UTC(2001, 3, 1), on = (day) => new Date(t0 + (Math.floor(day) - 1) * DAY); // engine の1日目 = 1年4月1日
  // from より後、to までに起きた出来事。新しい順。少しずつちがうように、その年にない出来事もある
  function events(from, to, max) { const out = [], y = on(to).getUTCFullYear(); for (let i = y; i >= y - 2 && out.length < (max || 3); i--) for (const e of EV.slice().sort((a, b) => b.m * 31 + b.d - a.m * 31 - a.d)) { const day = Math.round((Date.UTC(i, e.m - 1, e.d + (i * 7 + e.m) % 9 - 4) - t0) / DAY) + 1; if (day > to || day <= from || (i * 3 + e.m) % 5 === 0) continue; out.push({ day, e }); } return out.sort((a, b) => b.day - a.day).slice(0, max || 3); }
  // 公式の町で、その間にできた物（地図の仕事の表から）。まだ先の物は入れない
  function official(t, from, to, base) {
    const l = []; let s = 0; for (const w of t.work ? [t.work, ...(t.work.more || [])] : []) { for (const m of w.make || []) if (m.x != null && m.f) l.push({ day: base + s + m.b, n: m.f, x: m.x, y: m.y, h: m.h }); s += w.end || 0; }
    for (const m of t.hw || []) if (m.f) l.push({ day: base + m.b, n: m.f, x: m.x, y: m.y, h: m.h }); for (const m of t.y15 || []) if (!/[？?]/.test(m.n)) l.push({ day: base + m.b, n: m.t + 'の「' + m.n + '」が終わりました', x: m.x, y: m.y, h: m.h });
    return l.filter((m) => m.x != null && m.day > from && m.day <= to).sort((a, b) => b.h - a.h);
  }
  // いない間のまとめ：3つまで。自分がたのんだ物、町の大きな工事、小さな出来事の順に1つずつ。足りなければ、ほかから足す
  // mine：[{ day, n, x, y }]
  function digest(o) {
    const mine = o.mine.filter((m) => m.day > o.from && m.day <= o.to).sort((a, b) => b.day - a.day), off = official(o.town, o.from, o.to, o.base), ev = events(Math.max(o.from, o.to - 700), o.to, 3).map((v) => ({ day: v.day, n: v.e.n, at: v.e.at, say: v.e[o.kid], k: v.e.k }));
    const out = [mine[0], off[0], ev[0]].filter(Boolean); for (const m of [mine[1], off[1], ev[1], ev[2]]) if (m && out.length < 3) out.push(m); return out.sort((a, b) => a.day - b.day);
  }
  // 話を始めた時に、1つだけ。前に言ったことは続けない。S.recall は、この端末の中だけ
  function recall(S, named, now) {
    const r = S.recall || (S.recall = { at: 0, k: '', n: 0 }); now = now || Date.now(); if (now - r.at < 6e5) return null; const ev = events(S.day - 45, S.day, 1)[0], own = S.built.filter((b) => !b.wait && S.day - b.d > 20);
    if (ev && ev.e.k !== r.k) { r.k = ev.e.k; r.at = now; r.n++; return ev.e[S.id]; } if (!own.length) return null; r.at = now; const i = r.n++; return MEMO[S.id][i % 4].replace('{o}', named(own[(i * 7 + 3) % own.length]));
  }
  const api = { EV, MEMO, HI, events, official, digest, recall }; if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.TRI_DEKIGOTO = api;
})(typeof window !== 'undefined' ? window : globalThis);
