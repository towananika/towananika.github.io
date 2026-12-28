/* HUM 100 人間学入門：正解の長さの順位を散らす（2026-12-28、仮想の受験者で試した結果から。まず1科目の試し。METHOD.md「正解の長さの順位を散らす」）。
   opts-2027-01.js で「いちばん長いのを選ぶ」はふさいだが、いちばん短いちがう答えだけを長くしたので、「2番目に長いのを選ぶ」と6割ほど当たるようになっていた。
   ちがう答えを3つとも書きなおし、正解が1〜4番目のどの長さにも同じくらい来るようにした。あわせて、読まずに外せるちがう答えを、ありそうな思いちがいに替えた。
   問い・答え・なぜは変えない。12月版も変えない（TW_EDB は data/ed/edq.js）。opts-2027-01.js のあとに読む */
TW_EDB('hum100', '2027-01', {
  lhx1: { q: {
    0: ['Face down on the desk', 'In a pocket or bag', 'In their hand'],
    1: ['The light of the screen made the questions hard to read.', 'They kept picking it up, so they had less time to work.', 'Having it near made them relax and rush the questions.'],
    2: ['If people feel fine, their attention is not affected.', 'They noticed the effect but did not dare to say so.', 'People who are used to phones can focus better with one near.']
  } },
  lhx2: { q: {
    0: ['He slept for about 11 days for a school project.', 'He slept only four hours a night for a month.', 'He lived at night and slept by day for 11 days.'],
    1: ['Going to bed early to make up for the sleep lost the night before', 'Lying awake at night worrying about the next day', 'Putting off homework until late at night'],
    2: ['Sleep until noon on weekends to make up for it.', 'Read e-books in bed instead of watching videos.', 'Keep the late nights but get up later.']
  } },
  lhx3: { q: {
    0: ['A large study of walking and disease', 'An activity guideline from the World Health Organization', 'A training rule for Olympic athletes'],
    1: ['She is right; in the study, the gains began above 10,000 steps.', 'Speed matters, so 4,400 slow steps bring no gain.', 'The gains keep growing at the same rate past 10,000.'],
    2: ['Unless she reaches 10,000, extra steps change nothing.', 'Walking 3,000 or 10,000 steps has about the same effect.', 'She has to run, because walking has little effect.']
  } },
  lhx4: { q: {
    0: ['System 2 thinks for too long and throws away the correct answer from System 1.', 'The wording is hard, so people misread the total price of the two things.', 'More people than we expect never learned to subtract.'],
    1: ['Fast and automatic, but often wrong', 'Slow, but always switched on', 'Fast, and good with faces'],
    2: ['Trust the first feeling and leave it to System 1.', 'Look at how many likes and comments it has.', 'Send it to friends and see how they react.']
  } },
  lhx5: { q: {
    0: ['Remember things from before the surgery', 'Get better at drawing with practice', 'Speak in full sentences'],
    1: ['Information that we search for many times stays in our memory longer.', 'We believe that the first result of a search is the correct one.', 'We spend so long searching that we have less time to study.'],
    2: ['Bookmark the word each time she looks it up.', 'Look it up in a different dictionary every day.', 'Find a faster way to get the meaning.']
  } },
  lhx6: { q: {
    0: ['By sending replies written by a real therapist', 'By learning feelings from earlier chats', 'By looking answers up in medical books'],
    1: ['His secretary believed that a real person was hidden inside the machine and answering her.', 'ELIZA guessed a problem that his secretary had never told anyone.', 'His secretary refused to talk with a machine about herself.'],
    2: ['If its replies sound natural, it must understand you as a person does.', 'A machine feels nothing, so talking to it cannot make you feel better.', 'If you keep sharing your feelings, it will slowly grow a mind.']
  } },
  lhx7: { q: {
    0: ['In 2018, at the same time as the United Kingdom', 'In 2011, after the great earthquake in the northeast', 'In 2025, the year of the Osaka Expo'],
    1: ['The state of living by yourself, far away from your family and close friends', 'The number of hours in a day that you spend without talking to anyone', 'Having fewer friends to call in trouble than the average person has'],
    2: ['No, because he lives with three people and sees them every day.', 'No, because he has chosen not to tell them about himself.', 'Yes, because people who live without their family are lonely.']
  } },
  lhx8: { q: {
    0: ['By counting the people in villages and army units in many countries', 'By asking people how many friends they have', 'By recording how many people we talk to in a day'],
    1: ['About half, since online friends are just as close', 'About 150, the most people we can be close to', 'None, since people never help someone they have not met'],
    2: ["Give a like to her followers' posts every single day.", 'Write honestly about her worries to all 2,000 followers.', 'Cut her followers to 150 so that all of them become close.']
  } },
  lhx9: { q: {
    0: ['A friendship with the other group', 'A set of rules for the contests', 'A water pipe'],
    1: ['Meals that the two groups ate together', 'Contests with prizes for the winners', 'Talks to get to know each other'],
    2: ['Let the whole school vote on which class has the better plan.', 'Have them eat lunch in the same room each day.', 'Keep the classes apart for some time.']
  } },
  lhx10: { q: {
    0: ['She took her old photos again, one by one, to look more natural.', 'She took down the photos that companies had paid for.', 'She changed the settings to hide her number of likes.'],
    1: ['To make it easier to find likes that were bought', 'To make people look at each post for longer', 'To get more people to post their photos'],
    2: ['Spending so long on the screen that she loses hours of sleep', 'Having more than 150 friends, too many to keep up with', 'Seeing only opinions that are close to her own']
  } },
  lhx11: { q: {
    0: ['People with big, strong bodies were the ones who often lived longest.', 'In great pain, people stopped thinking about meaning.', 'Those who did not help others were often the strongest.'],
    1: ['When our suffering will come to an end', 'The situation that we are placed in', 'How the people around us behave'],
    2: ['Keep the exam out of his mind until the bad feeling is gone.', 'Tell himself again and again that he will pass next time.', 'Wait, and decide nothing until his situation changes.']
  } },
  lhx12: { q: {
    0: ['The same people always answer in the same way, so it takes fewer people and less money.', 'People of 80 can tell you exactly what happened when they were young.', 'The longer a study goes on, the fewer people drop out of it.'],
    1: ['Success at work when young', 'Blood pressure and cholesterol', 'Grades at school'],
    2: ['Work now, and see his friends after he retires.', 'Have a health check every year instead.', 'Work even more to save money for old age.']
  } },
  lhx13: { q: {
    0: ['An American professor who ran a large survey of dying patients', 'A British doctor who helped people who had lost family', 'A Japanese novelist who got over a serious illness'],
    1: ['Not having had more success at work', 'Not leaving money to their children', 'Not traveling while they were young'],
    2: ['Regret is a feeling, and science cannot study feelings.', 'It was sold as a book, so she was paid for writing it.', 'The people she talked with are no longer alive.']
  } },
  lhx14: { q: {
    0: ['As a contest: if one of the reasons is right, the other one must be wrong', 'As mere opinions, because human choices leave no evidence', 'As the same answer, because both are talking about workers'],
    1: ['Economics', 'Political science', 'History'],
    2: ['Follow the advice of the teacher who knows the most about it.', 'Work out the future income and take the higher one.', 'Go with the feeling that drew her to it first.']
  } }
}, {
  lhx1: { q: {
    0: ['机の上に伏せて', 'ポケットの中', '手の中'],
    1: ['画面の光がずっと目に入り、問題の文字が読みにくくなったから。', '伏せたスマホを何度も手に取り、解く時間がへったから。', 'スマホが近くにあると安心して、問題を急いで解いてしまうから。'],
    2: ['本人が気にならないと言うなら、注意は少しもとられていない。', '注意をとられたと気づいていたが、研究者に言えなかった。', 'スマホに慣れた人は、近くにあるほうが集中しやすくなることがある。']
  } },
  lhx2: { q: {
    0: ['学校の研究として、11日間ねむり続けた。', '1日4時間だけねむる生活を続けた。', '昼と夜をぎゃくにして、11日間くらした。'],
    1: ['夜ふかしをした次の日に、ねむりを取りもどそうとして早くねること', 'ねむれない夜に、明日のことが心配になって、ますます目がさめること', 'しめ切りの前の日まで勉強をのばし、あわてて夜おそくまでやりつづけること'],
    2: ['週末に昼までねて、足りない分を取りもどす。', 'ふとんの中で、動画のかわりに電子書籍を読む。', '夜中の2時まで見て、朝おそく起きる。']
  } },
  lhx3: { q: {
    0: ['1日に歩く量と病気を調べた大きな研究', '世界保健機関が発表した運動のめやす', '東京オリンピックの選手の練習の決まり'],
    1: ['そのとおり。研究でも、1万歩をこえた人から得が始まっている。', '歩く数より速さが大事で、ゆっくりの4,400歩には得がない。', '歩くほど、1万歩をこえても、同じだけ得がふえていく。'],
    2: ['1万歩にとどかないなら、少しふやしても変わらない。', '3000歩も1万歩も、健康への効果はほとんど同じだ。', '歩くのではなく、走らないと効果は出ない。']
  } },
  lhx4: { q: {
    0: ['システム2がゆっくり考えすぎて、システム1の正しい答えを消してしまうから。', '問題の文がむずかしく、バットとボールの合計の値段を読みまちがえやすいから。', '足し算と引き算を習っていない人が、思ったより多いから。'],
    1: ['速くて自動的だが、まちがえやすい', '遅いが、休まずいつも動く', '速くて、顔や危険に強い'],
    2: ['最初に感じたことを信じ、システム1にまかせる。', '「いいね」やコメントの多さを見て決める。', '友だちに送って、本当かどうか反応を見る。']
  } },
  lhx5: { q: {
    0: ['手術の前の古いことを思い出すこと', '鏡を見ながら星をかく練習で上達すること', 'ことばを正しく話すこと'],
    1: ['何度も検索した情報ほど、長く頭の中に残るようになること。', '検索で最初に出てきた情報を、正しいと信じてしまうこと。', '検索に時間を使いすぎて、勉強の時間がへること。'],
    2: ['検索した単語を、毎回ブックマークに入れる。', '意味が出るまでの時間を、もっと短くする。', '同じ単語を、ちがう辞書でも毎日調べる。']
  } },
  lhx6: { q: {
    0: ['本物のカウンセラーの返事を送って', '前の会話から気持ちを学習して', '医学の本から探して'],
    1: ['秘書が、ELIZA の中に本物の人がいると信じていたから。', 'ELIZA が、秘書の悩みを言い当てたから。', '秘書が、機械と話すのをいやがったから。'],
    2: ['返事が自然なら、中で人と同じように理解していると考えていいよ。', '機械は何も感じないから、話しても気が楽になることはないはずだよ。', '気持ちを伝えつづければ、チャットボットにも心が育っていくよ。']
  } },
  lhx7: { q: {
    0: ['2018年、イギリスと同じ時に作った', '2011年、東日本大震災のすぐあと', '2025年、大阪万博の年'],
    1: ['家族や友だちとはなれて、ひとりきりで暮らしている状態', '一日のうちで、だれとも話さずにすごしている時間の長さ', '困ったときに連絡できる友だちの数が、平均より少ないこと'],
    2: ['いいえ。毎日いっしょに暮らす人が3人もいて、ひとりではないから。', 'いいえ。本当の自分を話していないのは、タロウ自身の選んだことだから。', 'はい。家族ではない人と暮らす人は孤独だから。']
  } },
  lhx8: { q: {
    0: ['いろいろな国の村や軍隊の人数を数え、その平均を出して', 'SNS の利用者に、友だちの数をたずねて', '人が1日に話す相手の数を記録して'],
    1: ['半分ほど。ネットの友だちも同じくらい親しい', '約150人。親しくできる人数の上限まで', '0人。会ったことのない人は助けない'],
    2: ['フォロワーの投稿に、毎日かかさず「いいね」を返していく。', '自分の悩みを、2000人みんなに向けて正直に書いてみる。', 'フォロワーを150人までへらして、みんなと親しくなる。']
  } },
  lhx9: { q: {
    0: ['もう1つのグループとの友情', '賞品をかけた試合の決まり', '水をひく設備'],
    1: ['同じ食堂でいっしょに食べる食事', '賞品をかけたグループどうしの試合', '相手をよく知るための話し合い'],
    2: ['どちらの企画がよいかを、投票で決める。', '昼ごはんを同じ教室で食べさせる。', 'しばらく、クラスを分けて会わせない。']
  } },
  lhx10: { q: {
    0: ['もっと自然に見えるように、前の写真を1枚ずつとり直してのせた。', '会社からたのまれた広告の写真を、あとから消した。', '「いいね」の数が見えないように設定を変えた。'],
    1: ['買われた「いいね」を見つけやすくするため', '1つの投稿をもっと長く見てもらうため', 'もっと多くの人に投稿してもらうため'],
    2: ['画面を見ている時間が長くなり、ねむる時間がへってしまうこと', '友だちの数が150人をこえて、つきあいきれないこと', '自分と似た意見ばかりが目に入ること']
  } },
  lhx11: { q: {
    0: ['体が大きくて力の強い人ほど、長く生きのびることが多い。', 'つらい状況では、人は意味を考えなくなる。', 'まわりを助けない人のほうが、強いことが多い。'],
    1: ['苦しみがいつ終わるか', 'まわりの人のふるまい方', '自分が置かれる状況そのもの'],
    2: ['つらい気持ちが消えるまで、テストのことを考えない。', '次はきっと受かると、自分に何度も言い聞かせる。', '状況が変わるまで、何も決めずに待つ。']
  } },
  lhx12: { q: {
    0: ['同じ人なら答え方のくせが変わらず、短い研究よりずっと少ない人数と費用ですむから。', '80歳の人に聞けば、若いころのことが正確に分かるから。', '長く続けるほど、途中でやめる人がへっていくから。'],
    1: ['血圧とコレステロール', '若いころの仕事の成功', '学校の成績'],
    2: ['今は働いて、友だちとは年をとってから会う。', 'かわりに、健康診断を毎年受けるようにする。', 'もっと働いて、老後のお金をためておく。']
  } },
  lhx13: { q: {
    0: ['死を前にした患者を大きな調査で調べたアメリカの学者', '家族をなくした人の相談にのってきたイギリスの医師', '重い病気から回復した日本の小説家'],
    1: ['仕事でもっと大きな成功をしなかったこと', '子どもや孫のためにお金を残さなかったこと', '若いころ旅行しなかったこと'],
    2: ['後悔という気持ちは、科学では調べられないから。', '本として売られ、お金をもらって書いたものだから。', '話をした人たちが、もう生きていなくて聞けないから。']
  } },
  lhx14: { q: {
    0: ['勝負のようなもの。どちらかの理由が正しければ、もう一方はまちがい', 'ただの意見。人の選択には、証拠になるものが残らないから', '同じ答え。どちらも、働く人のことを話しているのだから'],
    1: ['経済学', '政治学', '歴史学'],
    2: ['いちばんくわしい先生の意見に、そのまま合わせる。', '将来のお金を計算して、多いほうに決める。', '最初にひかれた気持ちに、すなおに従う。']
  } }
});
