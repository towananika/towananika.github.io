// 最初の1軒：5人の言葉。[だれ, 日本語, 英語]。名前と町の人は仮。全員、大人
// 心配は人ごとに1つ。first＝はじめに言うこと（場所や形で変わる）、deep＝わけを聞くと出てくること、help＝だれに相談するかで変わる直し方、plain＝わけを聞かずに直す時
'use strict';
export const WHO = { sou: ['マビド', 'Mabido', '#2f6fd6'], shino: ['ソメバ', 'Someba', '#d8452b'], nagi: ['ネセマ', 'Nesema', '#0f8f86'], ren: ['ビモナ', 'Bimona', '#b26a00'], kaya: ['カピマ', 'Kapima', '#7a4bc2'] };
export const GUEST = ['旅の人', 'Traveller', '#5d6680'];
export const PLACE = { sea: ['海の見える丘', 'Hill with a sea view'], wall: ['古い壁のそば', 'By the old wall'], river: ['川のそば', 'By the river'] };
export const SHAPE = { big: ['大きな1部屋', 'One big room'], small: ['小さな家', 'A small house'], glass: ['窓の大きな家', 'A house of windows'] };
export const FIRE = [
  ['shino', 'あったかくなった。みんな、いるね', 'That’s warmer. Everyone’s here'],
  ['ren', 'さむっ！ でも、星はすごいよ', 'So cold! The stars are amazing, though'],
  ['nagi', '……朝まで、消えないといいな', '...I hope it lasts till morning'],
  ['kaya', '今夜も、外で寝るのか', 'Sleeping outside again, then'],
  ['sou', '家が、1軒あればな', 'If only we had one house']
];
export const YES = {
  sou: ['いいと思う。……たぶん、いちばんいい', 'I like it. ...Probably the best one'], shino: ['うん。ここ、好きだな', 'Mm. I like this'], nagi: ['……いいと思う。絵が、きれい', '...I like it. The drawing is pretty'], ren: ['やろうやろう！ いつから？', 'Let’s do it! When do we start?'], kaya: ['いい。もう、道を見てきた', 'Good. I already checked the path']
};
export const CARE = {
  shino: {
    first: { sea: ['海の風で、火が消えちゃう。お湯がわかせないね', 'The sea wind will put the fire out. No hot water, then'], glass: ['窓が大きいと、冬は冷えるね。お湯も冷めちゃう', 'Big windows get cold in winter. The hot water will too'] },
    deep: [['shino', '最初の夜ね、だれもしゃべらなかったでしょ', 'The first night, nobody said a word, remember?'], ['shino', 'お湯を1杯ずつ配ったら、カピマが笑ったの', 'I passed around cups of hot water, and Kapima smiled'], ['shino', 'だから、いちばん先に要るのは、お湯だと思う', 'So I think hot water is what we need first']],
    plain: ['close', ['火を、家の近くへうつす', 'Move the fire closer'], ['うん。それなら、わかせるね', 'Mm. I can boil water, then']],
    help: {
      kaya: ['hearth', [['kaya', '家のまん中に、火を置けばいい。煙の道は、石で積む', 'Put the fire in the middle. I’ll stack a chimney'], ['shino', 'まん中に、火？ みんなで囲めるね', 'In the middle? We could all sit around it'], ['kaya', '冬も、消えない', 'It won’t go out, even in winter']]],
      ren: ['stand', [['ren', '家の横に、お湯の台をつくろうよ！ 通る人も飲める！', 'Let’s build a hot-water stand outside! Anyone can stop by!'], ['shino', 'いいね。布の屋根も、かけたいな', 'Nice. I’d like a cloth roof over it'], ['ren', '最初の1杯、予約！', 'I call the first cup!']]]
    },
    lit: { hearth: ['まん中があったかい。もう、わいてるよ', 'It’s warm in the middle. The water’s ready'], stand: ['はい、最初の1杯。ビモナの予約だったね', 'Here, the first cup. Bimona’s, right?'], close: ['うん。ここなら、眠れそう', 'Mm. I could sleep here'] }
  },
  nagi: {
    first: { sea: ['……夜の海って、まっ暗だね。ううん、なんでもない', '...The sea is so dark at night. No, never mind'], river: ['……夜の川って、まっ暗だね。ううん、なんでもない', '...The river is so dark at night. No, never mind'], small: ['……小さい家だと、灯も小さいのかな', '...Does a small house mean a small lamp?'], glass: ['……窓、大きいんだ。外のまっ暗が、よく見えるね', '...Big windows. You’d see all that dark outside'] },
    deep: [['nagi', '……夜中に、目がさめるの', '...I wake up in the middle of the night'], ['nagi', '遠くに灯が1つ見えたら、また眠れる', 'If I can see one light far away, I can sleep again'], ['nagi', '見えない夜は、朝まで起きてる。……言ったの、はじめて', 'If I can’t, I stay up till dawn. ...I’ve never told anyone']],
    plain: ['shut', ['窓を、小さくする', 'Make the windows smaller'], ['……うん。ありがとう', '...Mm. Thank you']],
    help: {
      shino: ['lampwin', [['shino', '窓に、灯を1つ置こうか。毎晩、わたしがつけるよ', 'Let’s keep a lamp in the window. I’ll light it every night'], ['nagi', '……毎晩？', '...Every night?'], ['shino', 'うん。朝は弱いけど、夜は得意', 'Mm. I’m bad at mornings, but good at nights']]],
      sou: ['lantern', [['sou', '入口に、灯をつるすのはどう。帰る人にも見える', 'How about a lantern at the door? People coming home can see it'], ['nagi', '……帰ってくる人の、灯', '...A light for people coming home'], ['sou', 'うん。道に迷う人は、多いから。ぼくとか', 'Yes. Plenty of people get lost. Me, for one']]]
    },
    lit: { lampwin: ['……見える。外からも、ちゃんと見える', '...I can see it. Even from outside'], lantern: ['……帰ってきていいよ、って言ってるみたい', '...It’s like it says, come on home'], shut: ['……うん。静かだね', '...Mm. It’s quiet'] }
  },
  ren: {
    first: { wall: ['えっ、あの壁のとこ？ ……こわすの？', 'Wait, by that wall? ...Are we knocking it down?'] },
    deep: [['ren', 'あの壁ね、名前が書いてあるんだよ。いっぱい', 'That wall has names on it. So many'], ['ren', '「ここにいます」って。だれかが、見つけに来られるように', '“I’m here,” they say. So that someone could find them'], ['ren', 'だから、消したくないんだ', 'So I don’t want to erase them']],
    plain: ['avoid', ['壁をよけて、建てる', 'Build around the wall'], ['そっか。うん、それならいいよ', 'Oh. Okay, that works']],
    help: {
      nagi: ['wallin', [['nagi', '……壁ごと、家にしたら？ 名前が、雨にぬれない', '...What if the wall is part of the house? The names stay dry'], ['ren', 'それ！ 家の中から、読めるじゃん！', 'Yes! We could read them from inside!'], ['nagi', '……朝、日があたると、きれいだよ', '...They’re pretty in the morning sun']]],
      sou: ['board', [['sou', '名前を、入口の板に写そうか。字は、ていねいなんだ', 'Shall I copy the names onto a board by the door? I write neatly'], ['ren', '全部？ 100はあるよ？', 'All of them? There’s like a hundred'], ['sou', '急がないから、だいじょうぶ', 'I’m in no hurry']]]
    },
    lit: { wallin: ['見て、名前が光ってる！ ただいまー！', 'Look, the names are glowing! We’re home!'], board: ['いちばん下に、わたしたちの名前も書いたよ！', 'I added our names at the bottom!'], avoid: ['うん、いい家！ 壁も、そこにいるし', 'Nice house! And the wall’s still there'] }
  },
  kaya: {
    first: { river: ['川のそばは、地面がやわらかい。石が、たくさん要る。だれが運ぶ？', 'The ground is soft by the river. It needs lots of stone. Who’s carrying it?'], big: ['大きいな。石が、たくさん要る。だれが運ぶ？', 'That’s big. It needs lots of stone. Who’s carrying it?'], glass: ['ガラスは重い。だれが運ぶ？', 'Glass is heavy. Who’s carrying it?'] },
    deep: [['kaya', 'いつも、先に行く。早く終われば、みんな休めるから', 'I always go first. If I finish early, everyone can rest'], ['kaya', '……でも、昨日は、肩が上がらなかった', '...But yesterday I couldn’t lift my arm'], ['kaya', '言うつもり、なかったんだけど', 'I wasn’t going to say it']],
    plain: ['low', ['家を低くして、石をへらす', 'Make it lower, with less stone'], ['助かる', 'That helps']],
    help: {
      ren: ['steps', [['ren', '1列にならんで、手わたしで運ぼうよ！ 歌つきで！', 'Let’s line up and pass the stones along! With a song!'], ['kaya', '……歌は、いらない', '...No song'], ['ren', 'えー。あまった石で、道もつくろう！', 'Aww. Let’s make a path with the spare ones, too!']]],
      nagi: ['ramp', [['nagi', '……板をしいたら、すべらせて運べると思う', '...If we lay boards, I think the stones will slide'], ['kaya', 'やってみた。軽い', 'Tried it. That’s light'], ['nagi', '……1人で持つから、重いんだよ', '...It’s heavy because you carry it alone']]]
    },
    lit: { steps: ['……歌、まだ耳に残ってる', '...That song is still in my head'], ramp: ['肩、もう痛くない', 'My shoulder doesn’t hurt anymore'], low: ['天井、手がとどく。悪くない', 'I can touch the ceiling. Not bad'] }
  },
  sou: {
    first: { wall: ['壁のそばは、せまいよね。5人で、ぴったりだ', 'It’s narrow by the wall. Just right for five'], small: ['小さい家か。5人で、ぴったりだね。……ぴったりか', 'A small house. Just right for five. ...Just right, huh'], big: ['大きい1部屋か。5人が寝たら、いっぱいかな', 'One big room. With five of us asleep, it’d be full'] },
    deep: [['sou', 'ぼく、ここに来たのが、最後だったでしょう', 'I was the last one to get here, right?'], ['sou', '火のまわりが、いっぱいに見えて。しばらく、暗い所に立ってた', 'The fire looked full. I stood in the dark for a while'], ['sou', 'だから、次に来る人も、立ったままだと困るなって', 'So I’d hate for the next person to be left standing']],
    plain: ['room', ['部屋を、1つ足す', 'Add one more room'], ['うん。広いほうが、いいよね', 'Yes. Bigger is better, right?']],
    help: {
      shino: ['bench', [['shino', '外に、長いすを置こう。来た人が、まずすわれる', 'Let’s put a bench outside. Whoever comes can sit first'], ['sou', 'すわってから、考えられるね', 'Then think it over sitting down'], ['shino', 'うん。立ったまま決めると、つかれるもん', 'Mm. Deciding on your feet is tiring']]],
      kaya: ['loft', [['kaya', '屋根うらが空く。寝床が、2つ入る', 'There’s space under the roof. Two beds fit'], ['sou', 'まだ来てない人の、ふとんを？', 'Beds for people who aren’t here yet?'], ['kaya', '先に用意するのは、得意', 'I’m good at getting ready first']]]
    },
    lit: { bench: ['長いす、1人分あけておくよ', 'I’ll leave a space on the bench'], loft: ['ふとんを2つ、ほしておいた。だれか来るかな', 'I aired out two beds. I wonder who’ll come'], room: ['広いね。うん、広い', 'It’s roomy. Yes, roomy'] }
  }
};
export const FIX = { hearth: ['まん中の火', 'A hearth'], stand: ['お湯の台', 'Hot-water stand'], close: ['近くの火', 'A closer fire'], lampwin: ['窓の灯', 'A lamp in the window'], lantern: ['入口の灯', 'A lantern at the door'], shut: ['小さい窓', 'Small windows'], wallin: ['名前の壁', 'The wall of names'], board: ['名前の板', 'The board of names'], avoid: ['よけた壁', 'The wall, left alone'], steps: ['石の道', 'A stone path'], ramp: ['板の道', 'A board path'], low: ['低い屋根', 'A low roof'], bench: ['長いす', 'A bench'], loft: ['屋根うらの寝床', 'Beds in the loft'], room: ['足した部屋', 'An extra room'] };
export const GO = { sou: ['うん。右から行くか、左から行くか……右で', 'Okay. Right or left... right'], shino: ['いいよ。ゆっくり行ってくるね', 'Sure. I’ll take my time'], nagi: ['……行ってみる', '...I’ll try'], ren: ['はーい！ 走っていい？', 'Okay! Can I run?'], kaya: ['先に行ってる', 'I’ll go ahead'] };
export const TIRED = ['……行ってくる', '...I’ll go']; // わけを聞いていないカピマ
export const ALL5 = ['みんなで行こう！ 1列ね！', 'Let’s all go! One line!'];
export const FIND = {
  wood: [['引き出しに、茶わんが5つ。1つも割れてない', 'Five cups in a drawer. Not one is broken'], ['ちょうど5つ、だね', 'Exactly five, huh']],
  stone: [['石の下から、鈴が出てきた。まだ鳴るよ', 'There was a bell under the stones. It still rings'], ['いい音。入口につけよう', 'Nice sound. Let’s hang it by the door']],
  glass: [['温室に、花がさいてた。だれも植えてないのに', 'A flower was blooming in the greenhouse. No one planted it'], ['つれて帰ろう。はちなら、ある', 'Let’s bring it home. We have a pot']]
};
export const BUILD = { kaya: ['柱、立った', 'The posts are up'], ren: ['見て！ もう家っぽい！', 'Look! It’s already a house!'], nagi: ['……木のにおい、好き', '...I like the smell of wood'], sou: ['まっすぐ……だと思う', 'It’s straight... I think'], shino: ['ゆっくりで、いいからね', 'No need to hurry'] };
// 話す前の、しぐさ。心配している人は、まず動きで分かる
export const SIGN = { shino: ['火のほうを見ている', 'Looking at the fire'], nagi: ['目をそらした', 'Looked away'], ren: ['古い壁に、さわっている', 'Touching the old wall'], kaya: ['肩をおさえている', 'Holding a shoulder'], sou: ['少し、はなれて立っている', 'Standing a little apart'] };
// 1つ直すと、ほかの人がもらす一言。案は通ったまま。正解の直し方はない
export const SIDE = {
  hearth: ['ren', 'まき拾い、いそがしくなるね', 'We’ll be busy gathering firewood'], stand: ['nagi', '……人が、たくさん来るね', '...Lots of people will come'], close: ['kaya', '火の番が、要るな', 'Someone has to watch the fire'],
  lampwin: ['kaya', '油も、さがしておく', 'I’ll look for lamp oil, too'], lantern: ['ren', '虫も、集まってきそう！', 'It’ll attract bugs, too!'], shut: ['sou', '海、見えなくなるかな', 'I wonder if we’ll still see out'],
  wallin: ['kaya', 'その壁、かたむいてる。支えが要る', 'That wall leans. It needs a brace'], board: ['kaya', '板、1枚よけいに要るな', 'That’s one more board'], avoid: ['sou', '少し、せまくなるかな', 'It might get a bit tight'],
  steps: ['shino', '歌、2番もある？', 'Is there a second verse?'], ramp: ['ren', 'すべって遊べそう！', 'We could slide down it!'], low: ['sou', 'ぼく、頭をぶつけそうだ', 'I’m going to bump my head'],
  bench: ['nagi', '……猫も、すわると思う', '...The cat will sit there, too'], loft: ['ren', 'はしご、わたしがのぼる！', 'I get to climb the ladder!'], room: ['kaya', '石が、ふえたな', 'More stone, then']
};
export const FAR = [['guest', '遠くから、灯が見えました。……まだ、起きてますか', 'I saw a light from far away. ...Is anyone still up?'], ['shino', 'うん。お湯、あるよ。どうぞ', 'Mm. There’s hot water. Come in'], ['guest', '手紙を、とどける所をさがしています。……ここ、いい町ですね', 'I’m looking for a place to bring letters. ...This is a nice town'], ['ren', '町！ 聞いた？ 町だって！', 'A town! Did you hear? They said town!']];
export const NEXT = {
  post: [['手紙の置き場', 'A place for letters'], ['guest', '待っている人が、きっといます', 'I’m sure someone is waiting for these'], ['sou', '宛名の字は、ぼくが書くよ', 'I’ll write the addresses']],
  bath: [['湯屋', 'A bathhouse'], ['shino', 'あそこに湯気が上がってたら、うれしいな', 'I’d love to see steam rising over there'], ['kaya', 'もう、石を見てきた', 'I already looked at the stones']],
  park: [['木のある広場', 'A park with trees'], ['nagi', '……木の下に、すわれる所があったら', '...A place to sit under a tree would be nice'], ['shino', 'いいね。昼寝もできる', 'Nice. Good for naps, too']]
};
export const UI = {
  title: ['がれきの町の、最初の家', 'The First House'], fire: ['火に、木をくべよう', 'Feed the fire'], fireB: ['木をくべる', 'Add wood'], dawn: ['朝になった。家を1軒、建てよう', 'Morning. Let’s build one house'], place: ['どこに建てる？', 'Where will it stand?'], shape: ['どんな家にする？', 'What kind of house?'], show: ['家の案ができた', 'Here is your plan'], showB: ['みんなに見せる', 'Show everyone'], redo: ['場所からえらび直す', 'Choose again'],
  listenBack: ['ほかの人の話を聞く', 'Listen to someone else'], listen: ['だれの話を聞く？', 'Who will you listen to?'], ask: ['これで決める', 'Settle on this'], why: ['わけを聞く', 'Ask why'], whom: ['だれに相談する？', 'Who can help?'], how: ['{a}の心配', '{a}’s worry'], better: ['案がよくなった', 'The plan got better'], vote: ['これで建てて、いい？', 'Shall we build this?'], all: ['5人とも、うなずいた', 'All five nodded'], most: ['{n}人がうなずいた。{a}は、だまっていた', '{n} nodded. {a} said nothing'], build: ['建てよう', 'Let’s build'],
  wood: ['柱にする木を、だれが取りに行く？', 'Who’ll fetch wood for the posts?'], stone: ['石は、だれが取りに行く？', 'Who’ll fetch stone?'], glass: ['窓のガラスは、だれが？', 'Who’ll fetch glass for the window?'], roof: ['屋根の色は？', 'What colour roof?'], red: ['赤', 'Red'], blue: ['青', 'Blue'], grass: ['草', 'Grass'], knock: ['トントンして、手伝おう', 'Tap to help build'], knockB: ['トントン', 'Tap tap'], done: ['できた', 'It’s done'], enter: ['{a}が、最初に入る', '{a} goes in first'], light: ['灯をともす', 'Light the lamp'], lit: ['最初の家に、灯がともった', 'The first house is lit'], litA: ['今夜は、みんな屋根の下で眠る', 'Tonight, everyone sleeps under a roof'], far: ['家へ帰ろう', 'Heading home'],
  next: ['次は、何を建てよう？', 'What shall we build next?'], endT: ['次は、{a}', 'Next: {a}'], endA: ['ここまでが、最初の1軒です。続きは、いま作っています', 'That was the first house. More is on the way'], walk: ['歩いて見る', 'Walk around it'], again: ['ちがう案で、もう一度', 'Again, with a different plan'], look: ['町をながめる', 'Look at the town'], on: ['次へ', 'Next'], close: ['閉じる', 'Close'], menu: ['設定', 'Settings'], sound: ['音', 'Sound'], restart: ['はじめから', 'Start over'], sure: ['もう一度押すと、はじめから', 'Tap again to start over'], credit: ['地図の出典', 'Map data']
};
