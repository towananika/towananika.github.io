// 選んだ子を育てる：くつの店の、ゆうか（26歳）。負けたレースの次の朝だけ、走りを見ていた人として、理由を一言で言う。
// 本人 2026-12-25「26歳ゆうか生成」、絵を見て「いいよ。」。役・せりふは Claude の案。声はまだない
// 外す時：index.html の <script src="yuuka.js"> を1行消す（いつもの「この前のレース：…」の文にもどる）
// せりふの決まり：理由（grow.js の why）を言いかえるだけで、ちがう事は言わない。責めない、命令しない、1着を約束しない。くつを売らない
(function () {
  'use strict';
  const SAY = { // [どちらかを、レースの回数でかわるがわる]
    hill: ['つま先が、へってるね。坂で、足が進まなかった？', 'ひもが、ゆるんでる。坂で、ふんばったんだね'],
    river: ['見てたよ。川の風で、足が進まなかったね', '髪、くしゃくしゃ。川の風、強かったもんね'],
    curve: ['くつの外がわだけ、へってる。カーブで、おそくなった？', '曲がるところで、速さが落ちてた。見えたよ'],
    speed: ['みんな、速かったね。足の速さが、もう少しほしいかな', 'くつは、まだ元気。あとは、足の速さかな'],
    long: ['終わりのほう、足が重そうだった。力が、もたなかった？', '最後まで、力がもたなかったね。手をにぎって見てた'],
    group: ['くつに、だれかの足あと。人の中で、あわてちゃった？', '人の中、走りにくそうだったね。わたしも、人ごみは苦手'],
    sleep: ['はじめから、体が重そうだった。ちゃんと、寝てる？', 'くつより先に、足を休ませてあげて。疲れてるみたい'],
    plan: ['足は、出てたよ。作戦は『%』のほうが、合うのかも', '走り方かなあ。『%』も、にあうと思うよ'] };
  const face = Object.assign(new Image(), { src: 'yuuka.webp?v=1', alt: '', width: 64, height: 64 });
  const css = document.createElement('style'); css.textContent = '#tMemo.yk{display:flex;align-items:center;gap:12px;border:0;padding:0}.yk img{flex:none;width:64px;height:64px;border-radius:50%}.yk span{font-size:15px;line-height:1.5;word-break:auto-phrase}.yk small{display:block;font-size:12.5px;color:var(--sub)}@media (max-height:480px){.yk img{width:44px;height:44px}}';
  document.head.append(css);
  // el＝理由の文の場所、why＝{ k, memo }、kind＝その町らしい場所、n＝この町で走った回数、day＝練習の何日目か
  window.LightYuuka = (el, why, kind, n, day) => {
    const L = why && day === 0 && SAY[why.k === 'road' ? kind : why.k], p = why && (/「(.+?)」/.exec(why.memo) || [])[1]; el.classList.toggle('yk', !!L); if (!L || (why.k === 'plan' && !p)) return el.classList.remove('yk');
    const s = document.createElement('span'), w = document.createElement('small'); w.textContent = 'くつの店の、ゆうか'; s.append(w, `「${L[n % 2].replace('%', p)}」`); el.replaceChildren(face, s); };
})();
