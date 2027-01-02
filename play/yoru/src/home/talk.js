// 出会いから、みんなの家に灯がともるまでの会話。日本語と英語。恋愛はなく、町の仲間の話。{a}＝始める人（マビド）、{b}＝最初に出会う人（ソメバ）。ほかの3人は id で書く
// wait＝その行の前にあける秒、act＝その行と同時に起きる事（top 坂の上、sun 日が出る、light 窓に灯、out 家の外へ）
'use strict';
export const CAST = { a: { id: 'sou', ja: 'マビド', en: 'Mabido' }, b: { id: 'shino', ja: 'ソメバ', en: 'Someba' } };
const L = (who, text, en, o) => ({ who, text, en, ...o });

export const SCENE = {
  meet: [
    L('a', 'すみません。海へは、どっちの道ですか', 'Excuse me. Which way is the sea?'),
    L('b', 'どっちでも着くよ。右は早い、左は長い', 'Either way. Right is quick, left is long.'),
    L('a', 'どっちが、いいんでしょう', 'Which one is better?'),
    L('b', '急いでる？', 'Are you in a hurry?'),
    L('a', '……いえ。ぜんぜん', '...No. Not at all.'),
    L('b', 'じゃあ、左。とちゅうの塀に、猫がいる', 'Left, then. There’s a cat on the wall.'),
    L('a', 'その荷物、持ちましょうか', 'Can I carry that for you?'),
    L('b', 'ううん、あとちょっと。坂の上まで', 'I’m fine, almost there. Just up the hill.'),
    L('a', '……あの坂の上が、あとちょっと？', '...The top of that hill is “almost there”?'),
    L('b', 'ゆっくり行けば着くよ。わたし、{b}', 'Go slow and you get there. I’m {b}.')
  ],
  walk: [
    L('a', '{b}、どこへ行こう。案が四つある', '{b}, where shall we go? I have four ideas.'),
    L('b', '四つも。いちばん下のは、なに？', 'Four! What’s the last one on the list?'),
    L('a', '坂の上。何もないから、最後にした', 'The hilltop. Nothing’s there, so I put it last.'),
    L('b', 'そこがいい。何もない所、好きなんだ', 'That one. I like places with nothing there.'),
    L('b', '前にね、くつを左右逆にはいた人が来てさ', 'Once a man came in with his shoes on the wrong feet.'),
    L('b', 'それで、帰りに……あれ、何だっけ', 'And when he left... wait, how did it go?'),
    L('a', 'いま、いちばんいい所だったのに', 'You stopped at the best part.'),
    L('b', '思い出したら、続き話すね', 'I’ll tell you the rest when I remember.'),
    L('b', 'ここに、小さな湯屋をひらきたいんだ', 'I want to open a little bathhouse here.', { act: 'top' }),
    L('a', 'じゃあ、長いすが要るね。急がない人の', 'You’ll need a bench, then. For people in no hurry.')
  ],
  tired: {
    open: [
      L('a', 'さっき、塀の上に猫がいたよ。二匹', 'The cat was on the wall. Two of them, today.'),
      L('b', '……うん', '...Mm.', { wait: 3 }),
      L('a', 'くつの人の続き、思い出した？', 'Did you remember the rest of the shoe story?'),
      L('b', '……また、こんどね', '...Some other time.', { wait: 4 })
    ],
    pick: { ask: ['「だいじょうぶ？」と聞く', 'Ask, “Are you okay?”'], stay: ['だまって、となりを歩く', 'Walk beside her in silence'], miss: ['ここで帰る', 'Head home here'] },
    ask: [
      L('a', 'だいじょうぶ？', 'Are you okay?'),
      L('b', 'だいじょうぶ。……って、すぐ言っちゃうな', 'I’m okay. ...I always say that too fast.', { wait: 2 }),
      L('b', '荷物の仕事、みんな速くてさ。合わせてた', 'Everyone carries so fast. I’ve been keeping up.'),
      L('a', 'うん', 'Mm-hm.'),
      L('b', 'あした、湯屋の番にもどるって言ってくる', 'Tomorrow I’ll tell them I’m going back to the baths.'),
      L('a', 'わかった。きょうは、長いほうの道で帰ろう', 'Okay. Let’s take the long way home today.')
    ],
    stay: [
      L('b', '……きょう、歩くのゆっくりだね', '...You’re walking slowly today.', { wait: 6 }),
      L('a', 'うん。このくらいが、好きなんだ', 'Yeah. I like it at this pace.'),
      L('b', '荷物の仕事、みんな速くてさ。合わせてた', 'Everyone carries so fast. I’ve been keeping up.', { wait: 2 }),
      L('a', 'うん', 'Mm-hm.'),
      L('b', 'あした、湯屋の番にもどるって言ってくる', 'Tomorrow I’ll tell them I’m going back to the baths.'),
      L('b', '……猫、二匹いたの？', '...Wait, there were two cats?')
    ],
    miss: [L('a', 'じゃあ、またあした', 'See you tomorrow, then.'), L('b', '……うん。またね', '...Mm. See you.', { wait: 3 })]
  },
  roof: [
    L('a', '海のほうから、明るくなってきた', 'It’s getting light, over the sea.'),
    L('b', 'ほんとだ。……ゆっくり来るんだね', 'So it is. ...It takes its time.'),
    L('ren', '間に合った！ みんな、連れてきたよ！', 'We made it! I brought everyone!'),
    L('a', '言いたいことが三つあって、一つにした', 'I had three things to say. I picked one.'),
    L('b', 'うん。待ってるから、急がなくていいよ', 'Mm. I’m listening. No rush.'),
    L('a', 'みんなの家を建てたい。だれでも、帰ってこられる家', 'I want to build a home for all of us. One anyone can come back to.'),
    L('nagi', '……すみに、静かな部屋があると、うれしい', '...I’d be glad of a quiet room in the corner.', { wait: 4 }),
    L('kaya', '木を運ぶ道なら、もう見てきた', 'I’ve already found a way to bring the timber.'),
    L('b', '湯屋はひらくよ。歩くのもおそいまま。それでもいい？', 'I’m still opening my bathhouse. I’ll still be slow. Is that all right?'),
    L('a', 'うん。みんな、そのままがいい', 'Yes. I like us all just as we are.'),
    L('b', 'じゃあ、決まり。この町で暮らそう', 'Then it’s settled. Let’s live in this town.', { act: 'sun' }),
    L('a', '……いま？　一晩、考えなくていいの', '...Just now? You don’t need a night to think?'),
    L('b', '一晩なら、もう明けたよ', 'The night’s already over.')
  ],
  lamp: [
    L('b', '暗くなってきたね。灯、つけてみる？', 'It’s getting dark. Shall we try the lamp?'),
    L('a', 'みんなでつけよう。ゆっくり', 'Let’s all light it together. Slowly.'),
    L('nagi', '……ともった', '...It’s lit.', { act: 'light', wait: 2 }),
    L('ren', 'ねえ、外からも見てみたい！', 'Hey, I want to see it from outside too!', { act: 'out' }),
    L('kaya', 'あそこだ。遠くからでも、すぐ分かる', 'There it is. You can tell from far away.'),
    L('b', 'あ、思い出した。くつの人の続き', 'Oh, I remember! The rest of the shoe story.', { wait: 2 }),
    L('b', '直したら歩きにくいって、また逆にして帰ったの', 'He fixed them, hated it, and switched them back.'),
    L('a', '……それは、待ったかいがあった', '...That was worth the wait.'),
    L('b', 'でしょ。じゃあ、みんな、うちに帰ろう', 'Right? Come on, everyone, let’s go home.')
  ]
};
// みんなの家の3つ。a＝マビド、b＝その話の相手（窓はソメバ、庭はネセマ、1階はビモナ。world.js の HOME の with）
export const HOME = {
  open: [L('a', '案を書いてきたけど、見ないで決めるよ', 'I wrote a list, but I’ll choose without it.')],
  window: {
    say: {
      a: { sea: L('a', '海がいい。朝、起きるのが楽しみになる', 'The sea. I’d look forward to mornings.'), town: L('a', '町の灯がいい。だれか起きてると、安心する', 'The town lights. It’s nice when someone’s up.') },
      b: { sea: L('shino', '海がいいな。ずっと見てられる', 'The sea. I could watch it forever.') }
    },
    same: L('shino', 'おんなじだ。もう決まったね', 'Same as me. That was easy.'),
    you: { sea: L('shino', '町の灯にしよう。海は、坂の上で見るよ', 'Town lights it is. I’ll see the sea from the hill.') }
  },
  garden: {
    say: {
      a: { flower: L('a', '花がいい。名前を、一つずつおぼえたい', 'Flowers. I’d learn their names one by one.'), food: L('a', '食べられる物がいい。形が変でも、おいしい', 'Something to eat. Funny shapes still taste good.') },
      b: { flower: L('nagi', '……花が、いい。夜にさくのも、あるから', '...Flowers. Some of them bloom at night.') }
    },
    same: L('nagi', '……うれしい。水やり、わたしもする', '...I’m glad. I’ll help water them.'),
    you: { flower: L('nagi', '……うん、食べられる物で。きゅうりも、花がさく', '...Okay, something to eat. Cucumbers bloom too.') },
    me: { food: L('a', '花にしよう。夜にさくところ、みんなで見たくなった', 'Flowers, then. Now I want us all to see them bloom at night.') }
  },
  front: {
    say: {
      a: { shop: L('a', '小さな店がいい。古い本を、ならべたい', 'A small shop. I’d put out old books.'), bench: L('a', '長いすがいい。だれでも、すわれるように', 'A bench. So anyone can sit.') },
      b: { shop: L('ren', '店がいい！ 町のみんなが、遊びに来るよ！', 'A shop! Then the whole town will drop by!') }
    },
    same: L('ren', 'やった！ 看板は、わたしが描くね！', 'Yes! I’ll paint the sign!'),
    both: L('ren', '両方にしよう！ 店の前に、長いす！', 'Let’s do both! A bench in front of the shop!')
  }
};
export const NO = [
  [L('b', 'きょうは、昼寝の日にするね。またあした', 'Today’s a nap day. See you tomorrow.'), L('a', 'うん。よく寝てね', 'Okay. Sleep well.')],
  [L('b', 'きょうは、湯屋の友だちとごはんなんだ', 'I’m having dinner with friends from the baths.'), L('a', 'いいね。楽しんできて', 'Nice. Have fun.')],
  [L('b', 'きょうは、一人で歩きたい日なんだ', 'I feel like walking alone today.'), L('a', 'わかった。いってらっしゃい', 'Got it. Enjoy your walk.')]
];
export const THINK = [L('b', 'みんなの家のこと、もう少し考えてもいい？', 'About a home for everyone... can I think a little more?'), L('a', 'うん。あしたでも、そのあとでも', 'Sure. Tomorrow, or any day after.')];
const name = (l, c) => ({ ...l, text: l.text.replace(/\{([ab])\}/g, (_, k) => c[k].ja), en: l.en.replace(/\{([ab])\}/g, (_, k) => c[k].en) });
export function scene(k, o = {}) { const S = SCENE[k]; return (Array.isArray(S) ? S : o.pick ? S[o.pick] : S.open).map((l) => name(l, o.cast || CAST)); }
export function choose(k, mine, theirs, how, cast = CAST) { const H = HOME[k], end = how === 'you' ? H.you[theirs] : how === 'me' ? H.me[mine] : H[how]; return [H.say.a[mine], H.say.b[theirs], end].map((l) => name(l, cast)); }
