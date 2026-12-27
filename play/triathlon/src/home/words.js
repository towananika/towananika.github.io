// 地図の画面の言葉。[日本語, 英語]。短く、読まなくても絵で分かるように
// 1人ずつの返事は ONE、全員に共通の返事は SAY。{a}{b}＝人、{at}＝場所。数は出さない
'use strict';
const pick = (v, en, i = 0) => { const L = Array.isArray(v[0]) ? v[i % v.length] : v; return L[en ? 1 : 0]; };
export const SAY = {
  yes: ['うん、行ってくる', 'Sure, on my way'], glad: ['やった。それ、好きなんだ', 'Nice. I like that one'], hmm: ['……うん。やってみる', '...Okay. I’ll try'], slow: ['……うん', '...Mm'], rest: ['ゆっくりしてくるね', 'I’ll take it easy, then'], visit: ['{a}に会ってくる', 'I’ll go see {a}'], light: ['灯を持って、行ってくる', 'I’ll take a lamp there'],
  refuse: ['ごめん、きょうは休む', 'Sorry. I’m resting today'], alone: ['ひとりは、ちょっと。だれかとなら', 'Not alone. With someone, I would'], short: ['ひかりが、もう少しいるね', 'We need a little more light'], tomorrow: ['きょうは終わり。あしたからね', 'Done for today. From tomorrow, then'], plot: ['いつか、みんなの家を建てたいな', 'Someday I’d like to build a home for all of us'], trip: ['{a}は旅に出てるよ', '{a} is away on a trip'], free: ['じゃあ、好きにするね', 'I’ll do as I like, then']
};
const ONE = {
  sou: { yes: ['わかった。そこにする', 'Okay. I’ll pick that'], glad: ['手を動かす仕事は、いいね', 'I like using my hands'], rest: ['何を見るか、決めずに行くよ', 'I’ll go without a plan'] },
  shino: { yes: ['うん。ゆっくり行くね', 'Mm. I’ll go slowly'], glad: ['湯屋だね。行ってきます', 'The baths. See you later'], rest: ['いいね。ぼんやりしてくる', 'Lovely. I’ll go daydream'] },
  nagi: { yes: ['……あ、うん。行く', '...Oh. Yes, I’ll go'], glad: ['……灯づくり。うれしい', '...Lamps. I’m glad'], rest: ['……静かな所、好き', '...I like quiet places'] },
  ren: { yes: ['まかせて！ すぐ帰るね', 'Leave it to me! Back soon'], glad: ['行く行く！ 走っていい？', 'Yes, yes! Can I run?'], hmm: ['えー、まあ、いっか！', 'Hmm, well, why not!'], light: ['あそこ、見てみたかった！', 'I’ve wanted to see it!'], refuse: ['ごめんね、きょうは寝てる！', 'Sorry, I’m sleeping today!'] },
  kaya: { yes: ['先に行ってる', 'I’ll go on ahead'], glad: ['うん。もう向かってる', 'Mm. Already going'], rest: ['行けたら、海まで', 'Maybe as far as the sea'], refuse: ['……きょうは、行けない', '...I can’t today'] }
};
export const say = (id, k, lang) => { const v = (ONE[id] && ONE[id][k]) || SAY[k]; return v ? pick(v, lang === 'en') : ''; };
// 朝の3行
export const REPORT = {
  earn: ['みんなの仕事で、ひかりがふえた', 'Everyone’s work brought in more light'], none: ['みんな、ゆっくり休んだ', 'Everyone took it easy'], home: ['{a}が、旅から元気に帰ってきた', '{a} is back from the trip, all well'], near: ['{a}と{b}が、よく話していた', '{a} and {b} talked a lot'], two: ['みんなの家の窓に、朝の光', 'Morning light fills everyone’s home'], calm: ['町は、いつもどおり', 'The town was its usual self'],
  trip: ['{a}が、少し旅に出た', '{a} left on a short trip'], off: ['{a}は「きょうは休む」って', '{a} says, “I’m taking today off”'], tour: ['{a}の帰りが、おそかった', '{a} came home later than usual'], quiet: ['{a}は、あまり話さなかった', '{a} didn’t say much'], came: ['{at}に、人がひっこしてきた', 'Someone moved in at {at}'], lit: ['{at}の灯が、朝までともっていた', 'The lamp at {at} burned till morning'], ok: ['夜の町に、いい風がふいた', 'A good breeze ran through town last night']
};
// いま、やること。1つだけ
export const GOAL = {
  watch: ['{a}が、灯をともしに行くよ', '{a} is off to light the lamp'],
  meet: ['光っている{b}に、道を聞こう', 'Ask {b} the way'], walk: ['{b}を、坂の上へさそおう', 'Ask {b} up the hill'], work: ['{a}を、店へ送ろう', 'Send {a} to work at the shop'], see: ['{b}に会いに行こう', 'Go and see {b}'], more: ['{b}と、もう少し話そう', 'Talk with {b} a little more'],
  roof: ['みんなを、夜明けの屋根へさそおう', 'Ask everyone to the dawn roof'], save: ['眠って、ひかりを集めよう', 'Sleep, and light will gather'], house: ['みんなの家を建てよう', 'Build a home for everyone'], dark: ['こわれた土地に、灯をともそう', 'Light a lamp in the broken land'], sleep: ['眠ると、次の朝になる', 'Sleep, and morning comes'], trip: ['旅に出た人を待とう', 'Someone is on a trip. Let’s wait'],
  store: ['風の丘に、湯屋をひらこう', 'Open the bathhouse on the windy ridge'], end: ['町じゅうに、灯がともった', 'The whole town is lit!']
};
// 短い会話。場面のない日に会った時。a＝マビド、b＝ソメバ、p＝会いに行った人、q＝相手
export const TALK = {
  chat: [[['b', '塀の猫、きょうは寝てたよ', 'The cat on the wall was asleep today'], ['a', '起きるまで、見てた？', 'Did you watch till it woke up?'], ['b', 'うん。ひるまで', 'Mm. Until noon']], [['a', 'パンを1つ買うのに、三軒まわった', 'I went to three shops to buy one loaf'], ['b', 'どれにしたの', 'Which one did you pick?'], ['a', '最初の店の。一口、食べる？', 'The first one. Want a bite?']], [['b', '湯屋のお客さんがね、歌うんだよ', 'A man at the baths sings, you know'], ['a', '上手なの？', 'Is he good?'], ['b', '湯気の中だと、上手', 'In the steam, he is']], [['a', '海まで歩いたら、くつに砂が入った', 'I walked to the sea and got sand in my shoes'], ['b', 'いい日だったんだね', 'Sounds like a good day']]],
  snack: [[['a', '差し入れ、選んできた。迷ったけど', 'I brought some treats. It took me a while to pick'], ['b', 'わ、むし芋だ。みんなで分けよう', 'Oh, steamed sweet potatoes! Let’s share with everyone'], ['a', 'よかった。五つある', 'Good. There are five']]],
  fine: [[['p', '元気？', 'How are you?'], ['q', 'うん、元気。来てくれて、うれしい', 'I’m good. I’m glad you came']], [['p', 'ちょっと、すわろうか', 'Shall we sit a while?'], ['q', 'いいね。風が気持ちいい', 'Nice. The breeze feels good']]],
  heavy: [[['p', 'となり、いい？', 'Can I sit here?'], ['q', '……うん。来てくれて、よかった', '...Mm. I’m glad you came']]],
  heard: [[['p', '最近、どう？', 'How have you been?'], ['q', '……いまの仕事、ちょっと合わないかも', '...This job may not be for me'], ['p', 'やめても、だいじょうぶだよ', 'It’s okay to stop'], ['q', 'うん。あしたから、別のにする', 'Mm. I’ll do something else from tomorrow']]],
  store: [[['b', '急がない人の長いす、いちばん前に置こう', 'Let’s put the bench for unhurried people right in front'], ['a', '最初のお客は、ぼくでいい？', 'Can I be the first customer?'], ['b', 'いいよ。くつは、左右逆でもいいからね', 'Sure. Even with your shoes on the wrong feet']]]
};
export const UI = {
  home: ['みんなの家', 'Everyone’s home'],
  title: ['灯をともす町', 'The Town of Lamps'], light: ['ひかり', 'Light'], next: ['次へ', 'Next'], morning: ['おはよう', 'Good morning'], away: ['おかえり', 'Welcome back'], close: ['閉じる', 'Close'], back: ['もどる', 'Back'], again: ['はじめから', 'Start over'], sure: ['ほんとうに？ もう一度押してください', 'Sure? Tap once more'], sound: ['音', 'Sound'], buy: ['もらう', 'Get'], have: ['あるよ', 'Got it'], later: ['まだ', 'Later'], menu: ['設定', 'Settings'], shop: ['ひかりでもらえる物', 'Things light can get'],
  who: ['だれに頼む？', 'Who will you ask?'], whoGo: ['{at}へ、だれが行く？', 'Who goes to {at}?'], where: ['{a}、どうする？', 'What will {a} do?'], what: ['どの仕事？', 'Which work?'], rest: ['どこで休む？', 'Rest where?'], meet: ['だれに会う？', 'Meet whom?'],
  b: { watch: ['見守る', 'Watch'], meet: ['道を聞く', 'Ask the way'], walk: ['さそう', 'Invite'], work: ['働く', 'Work'], see: ['会いに行く', 'Go see'], more: ['会いに行く', 'Go see'], roof: ['屋根へ', 'To the roof'], house: ['家を建てる', 'Build'], dark: ['灯をともす', 'Light it'], sleep: ['眠る', 'Sleep'], store: ['湯屋をひらく', 'Open it'], ask: ['頼む', 'Ask someone'], rest: ['休む', 'Rest'], visit: ['人に会う', 'Meet'], free: ['まかせる', 'Do as you like'], land: ['田舎と町をかえる', 'Country or town'] },
  job: { shop: ['店番', 'Shop'], carry: ['荷物', 'Deliver'], make: ['灯づくり', 'Make lamps'] },
  snack: ['差し入れ', 'Treats'], snackD: ['次に会う時、分けて食べる', 'To share next time you meet'], boat: ['舟', 'Boat'], boatD: ['みんなの足が速くなる', 'Everyone travels faster'], store: ['湯屋', 'Bathhouse'], storeD: ['{b}の夢', '{b}’s dream'],
  litT: ['{at}に、灯がともった', 'A lamp now burns at {at}!'], landT: ['{at}を、どう育てる？', 'What should {at} become?'], rural: ['田舎のまま', 'Keep it country'], ruralD: ['静かで、よく休める', 'Quiet, and good for resting'], town: ['町にする', 'Make it a town'], townD: ['にぎやかで、ひかりがふえる', 'Lively, and brings more light'], landA: ['あとで変えられる', 'You can change it later'],
  homeT: ['みんなの家に、灯がともった', 'The lamp is lit in everyone’s home!'], homeA: ['次は、こわれた土地にも灯を', 'Next, bring lamps to the broken lands'], storeT: ['{b}の湯屋が、ひらいた', '{b}’s bathhouse is open!'], storeA: ['ここまで遊んでくれて、ありがとう。町はこのまま続きます', 'Thank you for playing this far. The town goes on']
};
export const t = (v, lang, o) => { let s = Array.isArray(v) ? v[lang === 'en' ? 1 : 0] : v; if (o) for (const k in o) s = s.split(`{${k}}`).join(o[k]); return s; };
