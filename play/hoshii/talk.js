// ---- 5 気持ちに気づく：言葉としぐさがちがう所を押す ----
'use strict';
// part = 動いて見える所。say のうらの気持ちに気づくと、3つ目の言葉がえらべる
const FOLK = [
  {who: '船をなおす人', c: '#4f8fa3', hair: 0, turns: [
    {say: '雨、やまないですね。船を出すのは、明日でいいんです。', part: 'hand', see: 'カップを、強くにぎっている。', plain: [['明日は晴れますよ。', '……そうですね。明日。'], ['大きい船ですか？', '小さいですよ。2人のれば、いっぱいです。']], deep: ['本当は、今日出したかった？', '……わかりますか。今日、迎えに行く約束でした。']},
    {say: 'まあ、向こうも気にしていないと思います。', part: 'eyes', see: '海の向こうの灯を、何度も見ている。', plain: [['それなら、よかった。', 'ええ。よかったです。'], ['連絡はしました？', 'いえ。電話のない所なので。']], deep: ['あの灯の所に、いるんですね。', 'はい。毎晩、私に見えるように、つけてくれるんです。']},
    {say: 'もう帰ります。おそいので。', part: 'foot', see: '足は、海のほうを向いたまま。', plain: [['気をつけて。', 'ありがとう。では。'], ['かさ、ありますか？', '近いので。大丈夫です。']], deep: ['こっちも、灯をつけませんか。', '……いいですね。手伝ってくれますか。']}],
    end: ['その人は、雨の中を帰っていった。', '向こうの灯が、1回だけ、ゆれた気がした。', 'ふたりで灯をつけると、向こうの灯が、2回またたいた。']},
  {who: 'パンを焼く人', c: '#d08a4e', hair: 1, turns: [
    {say: '店ですか？ 順調ですよ。', part: 'bag', see: '袋のパンが、ひとつも減っていない。', plain: [['それはよかった。', 'ええ。おかげさまで。'], ['何時からですか？', '朝の6時です。早いんですよ。']], deep: ['今日は、だれも来なかった？', '……はい。ひとりも。雨のせいにしようと思ってました。']},
    {say: '味には、自信があるんです。', part: 'hand', see: '手の粉を、ずっとはらっている。', plain: [['すごいですね。', 'いえ、そんな。'], ['おすすめは？', '塩のパンです。いちばん地味なやつ。']], deep: ['自信があるのに、こわい？', 'こわいです。好きな物だから、よけいに。']},
    {say: 'これは、捨てて帰ります。', part: 'eyes', see: '袋を、ちらちら見ている。', plain: [['もったいないですね。', '……そうですね。'], ['手伝いましょうか。', 'いえ。自分でやります。']], deep: ['1つ、いま食べていいですか。', '……どうぞ。まだ少し、あたたかいです。']}],
    end: ['袋を持って、その人は帰っていった。', '次の朝、店の灯は、少しおそくついた。', '次の朝、店の前に、2人ならんでいた。']},
  {who: '家を設計する人', c: '#8b7fae', hair: 2, turns: [
    {say: 'この町、出ることにしました。', part: 'foot', see: 'つま先で、地面に線をひいている。', plain: [['どこへ行くんですか？', 'まだ、決めてません。'], ['さびしくなりますね。', '……そう言ってくれるんですね。']], deep: ['それ、家の間取りですか。', '見ないでください。……ええ、家です。']},
    {say: 'だれも住まない家ですよ。', part: 'bag', see: '図面が何枚も、はみ出している。', plain: [['そうなんですか。', 'そうなんです。'], ['見てみたいです。', '完成したら。……しませんけど。']], deep: ['何枚も、書き直してますね。', '窓の向きが決まらなくて。海が見えるほうが、いいかなって。']},
    {say: 'ひとりには、広すぎるでしょう。', part: 'eyes', see: 'こちらを見て、すぐに目をそらした。', plain: [['少し、せまくしたら？', 'そうですね。そうします。'], ['広いのはいいですよ。', 'そうじの時、こまりますよ。']], deep: ['ふたりなら、ちょうどいいですね。', '……そうですね。窓は、海にします。']}],
    end: ['その人は、図面をしまって、立ち上がった。', '町を出る日は、少しだけ先になった。', '町を出る話は、それきり出なかった。']},
];
let folkN = rnd(3);
GAMES.talk = {
  nm: '気持ちに気づく', desc: '雨やどりの人の、言わない本音', hint: '言葉とちがう「動き」を見つけて、押す', time: 0,
  make(api) {
    const F = FOLK[folkN++ % 3]; let i = 0, T = 0, saw = false, deep = 0, state = 'ask', done = false, ring = null, lamp = 0, line = F.turns[0].say;
    const part = {hand: [200, 268, 34], eyes: [200, 160, 34], bag: [292, 292, 38], foot: [204, 352, 40]};
    const show = () => { const t = F.turns[i], b = t.plain.map(p => ({s: p[0], f: () => reply(p[1], 0)})); if (saw) b.unshift({s: t.deep[0], see: true, f: () => reply(t.deep[1], 1)}); api.talk(line, b); };
    const reply = (s, d) => { deep += d; d ? A.chord(3 + deep) : A.note(0, .06, .3); state = 'ans'; line = s; api.talk(s, [{s: i < 2 ? '……' : '見おくる', f: next}]); };
    const next = () => { if (++i > 2) { done = true; return; } saw = false; state = 'ask'; line = F.turns[i].say; show(); };
    show();
    return {
      F, get part() { return F.turns[Math.min(i, 2)].part; }, pos: part,
      down(x, y) { if (state !== 'ask' || saw) return; const p = part[F.turns[i].part]; if (Math.hypot(x - p[0], y - p[1]) < p[2]) { saw = true; ring = {x: p[0], y: p[1], t: 0}; line = F.turns[i].see; A.note(6, .1, .8); show(); } else { ring = {x, y, t: 0, no: 1}; A.note(-3, .04, .15); } return true; },
      tick(d) { T += d; lamp += (deep / 3 - lamp) * d * 1.5; if (ring && (ring.t += d) > .8) ring = null; return done; },
      draw(g) {
        const m = state === 'ask' && !saw ? F.turns[Math.min(i, 2)].part : '', w = Math.sin(T * 7);
        D.sky(g, '#30505c', '#7e9c9c', 300); g.fillStyle = '#41707a'; g.fillRect(0, 214, W, 80); for (let k = 0; k < 5; k++) D.line(g, '#5f8d93', 2, (k * 90 + T * 6) % 440 - 30, 228 + k * 12, (k * 90 + T * 6) % 440, 228 + k * 12);
        D.poly(g, '#33565f', 0, 214, 60, 196, 130, 206, 170, 214); D.glow(g, 70, 200, 26 + 5 * Math.sin(T * 2), .9); D.dot(g, C.lamp, 70, 200, 2.6);
        for (let k = 0; k < 46; k++) { const x = (k * 71) % 430 - 10, y = (k * 137 + T * 420) % 330; D.line(g, '#b9d2d033', 1.4, x, y, x - 4, y + 17); }
        g.fillStyle = '#5b6d66'; g.fillRect(0, 290, W, 360); g.fillStyle = '#6f827a'; g.fillRect(0, 290, W, 5); // 床
        D.poly(g, '#263f47', 0, 0, W, 0, W, 74, 0, 92); g.fillStyle = '#1b3038'; g.fillRect(28, 80, 12, 260); g.fillRect(360, 76, 12, 264); D.line(g, '#1b3038', 2, 316, 78, 316, 100); D.glow(g, 316, 112, 120, .35 + lamp * .65); D.rr(g, C.lamp, 308, 100, 16, 21, 5);
        g.fillStyle = '#8a6547'; g.fillRect(96, 282, 250, 12); g.fillStyle = '#6a4a34'; g.fillRect(110, 294, 9, 56); g.fillRect(324, 294, 9, 56);
        // 袋
        const bw = m === 'bag' ? Math.sin(T * 3) * 3 : 0; if (F.hair === 1) for (let k = 0; k < 3; k++) D.rr(g, '#d99d57', 276 + k * 11, 246 - (k % 2) * 5 + bw, 10, 30, 5); if (F.hair === 2) for (let k = 0; k < 4; k++) { D.rr(g, '#f3efe2', 273 + k * 10, 236 - (k % 3) * 6 + bw * (k % 2 ? 1 : -1), 8, 44, 2); } D.poly(g, '#b58d5f', 268, 256, 318, 256, 313, 283, 273, 283); D.line(g, '#8b6843', 3, 280, 256, 284, 246, 302, 246, 306, 256);
        // すわった大人（正面から少しななめ）
        const x = 200, f = m === 'foot' ? w * 9 : 0, br = Math.sin(T * 1.6) * 1.2;
        D.line(g, '#263c45', 17, x - 12, 276, x - 26, 300, x - 22, 344); D.line(g, '#2e4852', 17, x + 12, 276, x + 24, 300, x + 18, 344); D.line(g, '#1b2529', 11, x - 23, 351, x - 33, 353); D.line(g, '#1b2529', 11, x + 18, 351, x + 28 + f, 353 - Math.abs(f) * .3);
        if (F.hair === 2 && i === 0) D.line(g, '#dfe7dd', 2, x + 40, 362, x + 66, 362, x + 66, 372, x + 48, 372);
        D.poly(g, F.c, x - 31, 206 + br, x - 16, 196 + br, x + 16, 196 + br, x + 31, 206 + br, x + 23, 282, x - 23, 282); D.rr(g, '#dcb08c', x - 6.5, 180 + br, 13, 21, 5);
        const hx = m === 'hand' ? w * 2.4 : 0, dk = hex(F.c, '#000000', .18); D.line(g, dk, 13, x - 27, 212 + br, x - 33, 246, x - 10 + hx, 266); D.line(g, dk, 13, x + 27, 212 + br, x + 33, 246, x + 10 - hx, 266);
        if (F.hair !== 1) { D.rr(g, C.paper, x - 8, 252, 16, 18, 3); D.line(g, '#ffffff55', 2, x - 2, 246, x + 1 + w, 236); } D.dot(g, '#dcb08c', x - 9 + hx, 267, 6.5); D.dot(g, '#dcb08c', x + 9 - hx, 267, 6.5); if (F.hair === 1 && m === 'hand') for (let k = 0; k < 4; k++) D.dot(g, '#fff', x - 14 + k * 9 + w * 3, 276 + (T * 22 + k * 7) % 18, 1.3);
        const lk = m === 'eyes' ? (Math.sin(T * 2.1) > -.1 ? (F.hair ? (F.hair === 1 ? 5 : 0) : -5) : 0) : 0, away = F.hair === 2 && m === 'eyes' && Math.sin(T * 2.1) > -.1 ? -5 : lk, hy = 163 + br, hd = '#2b2a2e';
        if (F.hair === 2) D.rr(g, hd, x - 20 + away * .3, hy - 20, 40, 47, 15); g.fillStyle = '#e6bd9a'; g.beginPath(); g.ellipse(x + away * .5, hy, 15.5, 20, 0, 0, 7); g.fill();
        g.fillStyle = F.hair === 1 ? '#5a4032' : hd; g.beginPath(); g.ellipse(x + away * .3, hy - 12, 18, 12, 0, Math.PI, 0); g.quadraticCurveTo(x + 9 + away * .3, hy - 11, x + 2 + away * .3, hy - 12); g.quadraticCurveTo(x - 9 + away * .3, hy - 5, x - 18 + away * .3, hy - 3); g.fill(); if (F.hair === 1) D.dot(g, '#5a4032', x + away * .2, hy - 27, 7);
        const ex = x + away, bl = T % 3.4 < .13; for (const e of [-6, 6]) bl ? D.line(g, hd, 1.6, ex + e - 2.5, hy, ex + e + 2.5, hy) : (D.dot(g, hd, ex + e + away * .15, hy, 2.1), D.line(g, hd, 1.3, ex + e - 3.4, hy - 5.5, ex + e + 3, hy - 5.8)); D.line(g, '#a9674f', 1.6, ex - 3.4, hy + 10, ex, hy + 10 + deep * .8, ex + 3.4, hy + 10);
        if (ring) { g.globalAlpha = 1 - ring.t / .8; g.strokeStyle = ring.no ? '#c9d6d3' : C.lamp; g.lineWidth = ring.no ? 1.5 : 4; g.beginPath(); g.arc(ring.x, ring.y, ring.no ? 10 + ring.t * 12 : 20 + ring.t * 30, 0, 7); g.stroke(); g.globalAlpha = 1; }
      },
      score: () => ({v: deep, s: F.end[deep === 3 ? 2 : deep ? 1 : 0], m: F.who + '。気づいた本音 ' + deep + ' / 3'}),
    };
  },
};
