/* PSY 101 心理学入門を、物語のある14講に（2026-12-05 ひびき「教養学科に力を入れたい」「関連に心理学科」。各講は有名な研究か身近な話から始める）。
   教養学科（la）の psy101 に講を足して並べ直す。心理学科（psy）は同じ科目を共有する（data/depts.js）。
   本文はすべてオリジナル（AI と一緒に書いた）。広く教えられている研究を、やさしい英語で。数字は丸めてある。日本語版は LA_JA に足す（h＝つかみ）。 */
(() => {
  const la = (window.LANG_PACKS || {}).la; if (!la) return;
  let sj = null; la.levels.forEach(l => l.subjects.forEach(x => { if (x.id === 'psy101') sj = x; }));
  if (!sj) return;
  const SRC = 'Original text written for Genrai Academy (AI-assisted), based on widely taught research in psychology. Numbers are rounded.';
  const U = (id, title, titleT, icon, hook, text, qs) => ({ id, title, titleT, icon, kind: 'read', hook, text, src: SRC, gloss: [], qs: qs.map(([q, a, bad, star]) => ({ q, a, bad, star: star || 3 })) });
  const NEW = [
    U('lps4', '鉄の棒が頭を通った男', 'The man with an iron rod in his head', '🧩',
      'How did a man survive an iron rod through his head?',
      'In 1848, a railroad worker named Phineas Gage was using an iron rod to pack explosives into rock. The powder blew up, and the rod shot through his cheek and out of the top of his head. Amazingly, he lived and could talk within minutes. But his doctor wrote that he changed: the polite, careful man became rude and made poor plans. His friends said he was "no longer Gage." The rod had damaged the front of his brain, the frontal lobe, which helps us plan and control ourselves. Later research found that Gage partly recovered and worked for years as a coach driver. His story taught two lessons that still guide psychology: different parts of the brain do different jobs, and the brain can also adapt.',
      [['What happened to Gage after the accident?', 'His personality and planning changed.', ['He could no longer talk.', 'He forgot his whole life.', 'Nothing changed at all.']],
       ['What does the frontal lobe help us do?', 'Plan and control ourselves', ['See colors', 'Digest food', 'Hear music']],
       ['What are the two lessons of his story?', 'Brain parts have different jobs, and the brain can adapt.', ['The brain is not important.', 'Accidents always make people kinder.', 'Every brain part does the same job.']]]),
    U('lps5', 'あのドレスは何色？', 'The dress: blue or white?', '👗',
      'Why did the internet fight about the color of one dress?',
      'In 2015, a photo of a dress spread around the world. Some people saw it as white and gold. Others were sure it was blue and black. Friends argued, and even scientists joined in. The real dress was blue and black. So why did so many people see it differently? Our eyes do not simply record color. The brain guesses how the light is falling and then "corrects" for it. If your brain decided the dress was in blue shadow, it removed the blue and you saw white. If it decided the dress was in warm yellow light, you saw blue. This shows that perception is not a copy of the world. It is the brain’s best guess, built from the senses and from experience.',
      [['What color was the real dress?', 'Blue and black', ['White and gold', 'Green and gold', 'All white']],
       ['Why did people see different colors?', 'Their brains guessed the light differently.', ['Some phones were broken.', 'Some people were color-blind.', 'The photo changed every hour.']],
       ['What is the main idea about perception?', 'It is the brain’s best guess, not a copy.', ['It is a perfect copy of the world.', 'It only depends on the eyes.', 'It is the same for everyone.']]]),
    U('lps6', '見えないゴリラ', 'The invisible gorilla', '🦍',
      'Could you miss a gorilla walking right in front of you?',
      'In a famous 1999 study, people watched a short video of students passing basketballs. Their task was to count the passes made by the team in white. In the middle of the video, a person in a gorilla suit walked into the game, stopped, beat their chest, and walked away. About half of the viewers never saw the gorilla. When they watched again, many could not believe it. Psychologists call this inattentional blindness: when our attention is busy with one task, we can miss things that are right in front of us. Attention works like a spotlight, not a floodlight. This has real costs. A driver talking on the phone can look straight at a person crossing the street and still not see them.',
      [['What were viewers asked to do?', 'Count the passes of the team in white', ['Find the gorilla', 'Count the players', 'Watch the black team']],
       ['About how many viewers missed the gorilla?', 'About half', ['Almost nobody', 'Only one person', 'Everyone']],
       ['Why is the study important for drivers?', 'A busy mind can miss what the eyes are looking at.', ['Gorillas often cross roads.', 'Phones make eyes stronger.', 'Drivers see everything clearly.']]]),
    U('lps7', '「激突」と「接触」', '"Smashed" or "hit"?', '🚗',
      'Can one word change what you remember?',
      'In 1974, psychologist Elizabeth Loftus showed people films of car accidents. Then she asked one question with different verbs. Some people were asked, "How fast were the cars going when they hit each other?" Others heard "smashed into each other." The "smashed" group guessed higher speeds. A week later, more of them also remembered seeing broken glass. There was no broken glass in the film. One word had changed the memory itself. Many later studies showed the same thing: memories are rebuilt each time we recall them, and questions, pictures, and other people’s stories can slip into them. This matters in courts. Many people later freed by DNA evidence had been convicted mainly because an honest eyewitness was sure, and wrong.',
      [['What changed between the two groups?', 'One verb in the question', ['The film they watched', 'The time of day', 'The color of the cars']],
       ['What did more of the "smashed" group remember?', 'Broken glass that was not in the film', ['A second car', 'A police officer', 'Nothing at all']],
       ['Why does this matter in courts?', 'Honest eyewitnesses can be sure and still wrong.', ['Witnesses always lie.', 'Films are not allowed in court.', 'DNA is never used.']]]),
    U('lps8', 'パブロフの犬', 'Pavlov’s dogs', '🔔',
      'Why does your mouth water when you hear a familiar sound?',
      'Ivan Pavlov was a Russian scientist who studied digestion, and he won a Nobel Prize for it in 1904. While working with dogs, he noticed something strange. The dogs began to produce saliva before any food arrived, as soon as they heard the assistant who usually fed them. Pavlov tested this by making a sound, such as a buzzer or a metronome, just before giving food. After a while, the sound alone made the dogs’ mouths water. This is called classical conditioning: we learn to connect two things that happen together. It happens to people every day. The sound of a message can make your heart jump, and the smell of a hospital can make you nervous. Advertisers use it too, by pairing products with happy music and smiling faces.',
      [['What was Pavlov first studying?', 'Digestion', ['Memory', 'Sleep', 'Music']],
       ['What is classical conditioning?', 'Learning to connect two things that happen together', ['Learning by reading books', 'Forgetting old habits', 'Training muscles']],
       ['Which is an everyday example of classical conditioning?', 'A message sound making your heart jump', ['Running faster after sleep', 'Reading a map', 'Learning a new word']]]),
    U('lps9', 'やわらかいお母さん', 'The soft mother', '🐒',
      'Do babies love us for food, or for comfort?',
      'In the 1950s, many experts believed that babies love their mothers mainly because mothers give them food. Psychologist Harry Harlow tested this with baby monkeys. He gave them two fake "mothers." One was made of wire and held a bottle of milk. The other was covered in soft cloth but gave no food. The babies drank from the wire mother, but they spent most of their time holding the soft one, and ran to it when they were scared. Comfort, not only food, built the bond. Later researchers called this bond attachment and showed how much it matters for children. Today, many people see Harlow’s experiments as cruel, and they helped lead to stricter rules for animal research.',
      [['What did the wire mother give?', 'Milk', ['Comfort', 'Warm cloth', 'Nothing']],
       ['Where did the babies spend most of their time?', 'Holding the soft cloth mother', ['With the wire mother', 'Alone in a corner', 'With other monkeys']],
       ['What did the study show about the bond?', 'Comfort, not only food, builds it.', ['Food is the only thing that matters.', 'Babies do not need mothers.', 'Wire is better than cloth.']]]),
    U('lps10', '世界共通の表情', 'Faces around the world', '😮',
      'Would a person who had never seen a photo understand your smile?',
      'In the 1960s, psychologist Paul Ekman traveled to a remote area of Papua New Guinea. The Fore people there had almost no contact with outsiders, movies, or magazines. Ekman told them short stories, such as "a friend has come, and you are happy," and asked them to choose the matching face from photos. They often chose the same faces as people in the United States. Ekman argued that a few basic emotions, such as happiness, sadness, fear, anger, surprise and disgust, have faces that are shared by all humans. Later research added an important point: culture shapes when and how strongly people show their feelings. In some places, it is polite to hide anger at work. The feeling is universal; the rules for showing it are not.',
      [['Why did Ekman go to Papua New Guinea?', 'To test people who had little contact with outside media', ['To study animals', 'To learn a new language', 'To make a movie']],
       ['What did he argue?', 'A few basic emotions have faces shared by all humans.', ['Every culture has different faces for every feeling.', 'Emotions cannot be seen.', 'Only adults show emotions.']],
       ['What did later research add?', 'Culture shapes when and how strongly we show feelings.', ['Faces are never shared.', 'Anger does not exist in some places.', 'Movies create emotions.']]]),
    U('lps11', '線の長さと多数派', 'The length of a line', '📏',
      'Would you give a wrong answer just because everyone else did?',
      'In the 1950s, Solomon Asch invited students to a "vision test." Each person looked at one line and chose which of three other lines matched it. The answer was easy. But only one person in the room was a real participant; the others were actors who sometimes all gave the same wrong answer on purpose. About three out of four real participants went along with the group at least once, even though the right answer was clear. Overall, they followed the wrong answer about a third of the time. Then Asch changed one thing: one actor gave the right answer. With just one ally, conformity dropped sharply. The lesson works both ways. Groups are powerful, and one honest voice can make it easier for others to speak.',
      [['Who were the other people in the room?', 'Actors who sometimes gave wrong answers on purpose', ['Other real participants', 'Teachers', 'Doctors']],
       ['About how many participants followed the group at least once?', 'About three out of four', ['Nobody', 'One in a hundred', 'Exactly half']],
       ['What happened when one actor gave the right answer?', 'Conformity dropped sharply.', ['Everyone left the room.', 'Conformity went up.', 'Nothing changed.']]]),
    U('lps12', '命令にしたがう心', 'Just following orders', '⚡',
      'How far would ordinary people go when told to hurt someone?',
      'In 1961, psychologist Stanley Milgram asked a question after World War II: how could ordinary people take part in terrible acts? In his study, volunteers were told to give electric shocks to a "learner" in another room whenever he made a mistake, raising the level each time. The learner was an actor and the shocks were not real, but the volunteers did not know that. They heard him cry out. Many wanted to stop, but a calm man in a lab coat said, "The experiment requires that you continue." In one well-known version, about two out of three volunteers went all the way to the highest level. The study showed the power of situations and authority. It also caused real stress for volunteers, and it changed the ethics rules for research.',
      [['Were the shocks real?', 'No, the learner was an actor.', ['Yes, they were very strong.', 'Only some of them.', 'Nobody knows.']],
       ['In one version, how many volunteers went to the highest level?', 'About two out of three', ['Almost nobody', 'One in ten', 'All of them']],
       ['What did the study show?', 'Situations and authority can be very powerful.', ['People always refuse bad orders.', 'Only bad people obey.', 'Shocks help learning.']]]),
    U('lps13', '性格はどこまで変わる？', 'Can your personality change?', '🎭',
      'Are you the same person you were ten years ago?',
      'Psychologists often describe personality with five broad traits, called the Big Five: openness to new ideas, conscientiousness (being careful and organized), extraversion (enjoying people and activity), agreeableness (being kind and cooperative), and neuroticism (how easily you feel worried or upset). Each trait is a scale, not a box; most people are somewhere in the middle. Studies that follow people for many years find that personality is fairly stable, but it does change. On average, people become more conscientious and agreeable, and less anxious, as they grow older. Life roles help: a new job or a relationship can slowly shape us. And in some studies, people who wanted to change a trait and practiced small new behaviors did change a little.',
      [['What is the Big Five?', 'Five broad traits that describe personality', ['Five types of jobs', 'Five kinds of memory', 'Five basic emotions']],
       ['How do personality psychologists describe traits?', 'Each trait is a scale, and most people are in the middle.', ['Everyone fits in one box.', 'Traits never change.', 'Only one trait matters.']],
       ['How does personality change with age, on average?', 'People become more conscientious and agreeable, and less anxious.', ['People become more anxious.', 'It never changes at all.', 'It changes completely every year.']]]),
    U('lps14', 'ストレスは敵か味方か', 'Is stress your enemy?', '🌊',
      'Can a little stress actually help you?',
      'More than a hundred years ago, researchers Yerkes and Dodson found that animals learned best with a medium amount of pressure, not too little and not too much. Many later studies point to a similar idea in people: a little stress can sharpen focus before a test or a game, but too much makes thinking harder. How we see stress also seems to matter. In some experiments, students who were told that a racing heart helps the body prepare for a challenge did better on tests than students who were not told this. Long-lasting stress is different. When it continues for months, it can harm sleep, health and mood. Then the best step is not to push harder, but to rest, talk to someone, and get help when needed. Asking for help is a skill, not a weakness.',
      [['What did Yerkes and Dodson find?', 'A medium amount of pressure was best for learning.', ['No pressure is always best.', 'More pressure is always better.', 'Pressure has no effect.']],
       ['What helped some students in the experiments?', 'Seeing a racing heart as the body preparing for a challenge', ['Drinking more coffee', 'Studying all night', 'Ignoring the test']],
       ['What do health experts advise about long-lasting stress?', 'Rest, talk to someone, and get help when needed.', ['Push harder until it ends.', 'It is always good for you.', 'Never tell anyone about it.']]])
  ];
  const have = Object.fromEntries(sj.units.map(u => [u.id, u]));
  const hooks = { lps1: 'Do we really use only ten percent of our brains?', lps2: 'Why do we forget where we put our keys?', lps3: 'Why do we keep doing things that nobody pays us for?' };
  Object.entries(hooks).forEach(([id, h]) => { if (have[id]) have[id].hook = h; });
  NEW.forEach(u => { if (!have[u.id]) have[u.id] = u; });
  const ORDER = ['lps1', 'lps4', 'lps5', 'lps6', 'lps2', 'lps7', 'lps8', 'lps9', 'lps3', 'lps10', 'lps11', 'lps12', 'lps13', 'lps14'];
  sj.units = ORDER.map(id => have[id]).filter(Boolean);
  sj.goals = [
    ['Explain how psychology tests ideas and why perception is the brain’s best guess', ['lps1', 'lps4', 'lps5', 'lps6'], ['c']],
    ['Explain how we remember, learn connections and form bonds', ['lps2', 'lps7', 'lps8', 'lps9'], ['c']],
    ['Explain what moves us: motivation, emotion, groups and authority', ['lps3', 'lps10', 'lps11', 'lps12'], ['c']],
    ['Describe personality and how to handle stress', ['lps13', 'lps14'], ['c']]
  ];
  sj.desc = 'なぜ半分の人がゴリラを見落としたのか。たった一語で記憶が変わるのはなぜか。鉄の棒が頭を通った男、あのドレスの色、パブロフの犬まで、有名な研究の物語で心のしくみを学ぶ14講。';
  sj.descT = 'Why did half the viewers miss a gorilla? How can one word change a memory? From the man with an iron rod in his head to the dress and Pavlov’s dogs: 14 lectures on how the mind works, each told through a famous study.';

  // 日本語版（教養の「Class language」で日本語を選んだ人に）
  const J = window.LA_JA = window.LA_JA || {};
  const jq = a => a.map(([q, x, b]) => [q, x, b]);
  Object.assign(J.lps1 || {}, { h: '人は本当に脳の10%しか使っていないのか？' });
  Object.assign(J.lps2 || {}, { h: 'かぎをどこに置いたか、なぜ忘れるのか？' });
  Object.assign(J.lps3 || {}, { h: 'だれにもお金をもらわないのに、なぜ続けてしまうのか？' });
  Object.assign(J, {
    lps4: { h: '鉄の棒が頭を通っても、なぜ生きられたのか？', x: '1848年、鉄道の作業員フィニアス・ゲージは、鉄の棒で岩に火薬をつめていました。火薬が爆発し、棒はほおから入って頭の上へ突きぬけました。おどろいたことに、彼は生きのび、数分後には話すこともできました。しかし医者は、彼が変わってしまったと書いています。ていねいで慎重だった人が、乱暴になり、うまく計画を立てられなくなったのです。友人たちは「もうゲージではない」と言いました。棒は脳の前の部分、計画や自分をおさえる働きを助ける前頭葉を傷つけていました。のちの研究で、ゲージはある程度回復し、何年も馬車の御者として働いたこともわかりました。彼の話は、今も心理学の道しるべになる2つのことを教えてくれます。脳の場所によって仕事がちがうこと、そして脳は変わっていけることです。',
      q: jq([['1848年の事故で鉄の棒が頭をつらぬいたフィニアス・ゲージは、そのあとどうなった？', '性格や計画する力が変わった。', ['話せなくなった。', '人生をすべて忘れた。', '何も変わらなかった。']], ['前頭葉は何を助ける？', '計画を立て、自分をおさえること', ['色を見ること', '食べ物を消化すること', '音楽を聞くこと']], ['鉄の棒が頭をつらぬいても生きのびたフィニアス・ゲージの話が、脳について教える2つのことは？', '脳の場所で仕事がちがい、脳は変わっていける。', ['脳は大切ではない。', '事故で人はいつもやさしくなる。', '脳のどの場所も同じ仕事をする。']]]) },
    lps5: { h: 'たった1枚のドレスの色で、なぜ世界中がもめたのか？', x: '2015年、1枚のドレスの写真が世界中に広まりました。白と金に見える人もいれば、青と黒だと言いはる人もいました。友だち同士が言い合い、科学者まで加わりました。本物のドレスは青と黒でした。では、なぜこんなに多くの人がちがって見えたのでしょう。目は色をそのまま記録するのではありません。脳は光がどう当たっているかを推測し、それに合わせて色を「補正」します。ドレスが青い影の中にあると脳が決めれば、青を差し引いて白に見えます。あたたかい黄色の光の中にあると決めれば、青に見えます。つまり知覚は、世界のコピーではありません。感覚と経験から組み立てた、脳のいちばんの推測なのです。',
      q: jq([['2015年にネットで「何色に見えるか」が分かれたドレスは、本当は何色だった？', '青と黒', ['白と金', '緑と金', 'まっ白']], ['2015年にネットで話題になったドレスの写真が、人によってちがう色に見えたのはなぜ？', '脳が光の当たり方をちがって推測したから。', ['こわれたスマホがあったから。', '色が見分けられない人がいたから。', '写真が1時間ごとに変わったから。']], ['同じドレスの写真がちがう色に見えることは、ものを見るしくみについて何を教える？', '知覚はコピーではなく、脳のいちばんの推測だ。', ['知覚は世界の完全なコピーだ。', '知覚は目だけで決まる。', '知覚はだれでも同じだ。']]]) },
    lps6: { h: '目の前を歩くゴリラを見落とすことがあるだろうか？', x: '1999年の有名な研究で、人々はバスケットボールをパスし合う学生たちの短い動画を見ました。課題は、白いシャツのチームのパスの回数を数えることでした。動画の途中で、ゴリラの着ぐるみを着た人がゲームの中に入ってきて、立ち止まり、胸をたたいて去っていきました。見た人のおよそ半分は、ゴリラにまったく気づきませんでした。もう一度見ると、多くの人が信じられないという顔をしました。心理学ではこれを「非注意性盲目」と呼びます。注意がひとつの課題でいっぱいだと、目の前のものでも見落とすのです。注意は部屋全体を照らす明かりではなく、スポットライトのようなものです。これは現実にも影響します。電話で話しながら運転する人は、道をわたる人をまっすぐ見ていても、気づかないことがあります。',
      q: jq([['バスケットボールの動画の中をゴリラの着ぐるみが通る実験で、見る人は何をするように言われた？', '白いチームのパスの回数を数える', ['ゴリラを見つける', '選手の数を数える', '黒いチームを見る']], ['バスケットボールのパスを数える実験で、画面を通るゴリラの着ぐるみに気づかなかったのはどれくらいの人？', 'およそ半分', ['ほとんどいない', 'たった1人', '全員']], ['目の前を通るゴリラの着ぐるみに気づかなかった実験が、車を運転する人にとって大事なのはなぜ？', '頭がいっぱいだと、見ているものにも気づかないことがあるから。', ['ゴリラがよく道をわたるから。', '電話で目がよくなるから。', '運転手は何でもはっきり見えるから。']]]) },
    lps7: { h: 'たったひとつの言葉で、記憶は変わるのか？', x: '1974年、心理学者エリザベス・ロフタスは、人々に車の事故の映像を見せました。そして、動詞だけを変えた質問をしました。ある人たちには「車がぶつかった時、どれくらいの速さでしたか」とたずね、別の人たちには「激突した時」とたずねました。「激突」と聞いたグループは、より速い速度を答えました。1週間後には、そのグループの多くの人が、割れたガラスを見たと答えました。映像にガラスの破片はありませんでした。ひとつの言葉が、記憶そのものを変えたのです。その後の多くの研究も同じことを示しました。記憶は思い出すたびに組み立て直され、質問や写真、ほかの人の話が入りこむことがあります。これは裁判で大切です。のちに DNA の証拠で無実がわかった人の多くは、正直な目撃者が確信をもって、しかしまちがえていたことで有罪になっていました。',
      q: jq([['車の事故の映像を見せて速さをたずねたロフタスの実験で、2つのグループのちがいは何だった？', '質問の動詞ひとつ', ['見た映像', '時間帯', '車の色']], ['車の事故の映像のあと「激突」ということばで質問された人の多くは、1週間後に何を覚えていた？', '映像になかった割れたガラス', ['2台目の車', '警察官', '何もない']], ['質問のことばで目撃者の記憶が変わるというロフタスの発見が、裁判で大切なのはなぜ？', '正直な目撃者でも、確信をもってまちがえることがあるから。', ['目撃者はいつもうそをつくから。', '裁判で映像は使えないから。', 'DNA は使われないから。']]]) },
    lps8: { h: '聞きなれた音で、なぜつばが出るのか？', x: 'イワン・パブロフは消化を研究したロシアの科学者で、1904年にノーベル賞を受けました。犬を使って研究していた時、彼はふしぎなことに気づきました。犬たちは、えさが来る前から、いつもえさをくれる助手の足音を聞いただけで、つばを出しはじめたのです。パブロフは、ブザーやメトロノームなどの音を鳴らしてからえさをあげることをくり返して、これを確かめました。しばらくすると、音だけで犬のつばが出るようになりました。これを古典的条件づけといいます。いっしょに起きる2つのことを、結びつけて学ぶのです。人にも毎日起きています。メッセージの通知音で胸がどきっとしたり、病院のにおいで不安になったりします。広告もこれを使い、商品を楽しい音楽や笑顔といっしょに見せます。',
      q: jq([['パブロフがもともと研究していたのは？', '消化', ['記憶', '睡眠', '音楽']], ['古典的条件づけとは？', 'いっしょに起きる2つのことを結びつけて学ぶこと', ['本を読んで学ぶこと', '古い習慣を忘れること', '筋肉をきたえること']], ['古典的条件づけの、身近な例は？', '通知音で胸がどきっとすること', ['よく寝ると速く走れること', '地図を読むこと', '新しい単語を覚えること']]]) },
    lps9: { h: '赤ちゃんが親を愛するのは、食べ物のため？ ぬくもりのため？', x: '1950年代、多くの専門家は、赤ちゃんが母親を愛するのはおもに食べ物をもらえるからだと考えていました。心理学者ハリー・ハーロウは、これを子ザルで確かめました。子ザルに2つの作りものの「母親」を与えたのです。ひとつは針金でできていて、ミルクのびんがついていました。もうひとつはやわらかい布でおおわれていましたが、食べ物は出ませんでした。子ザルは針金の母親からミルクを飲みましたが、ほとんどの時間はやわらかい母親にしがみついていて、こわい時もそちらへかけよりました。きずなを作ったのは、食べ物だけでなく、ぬくもりだったのです。のちの研究者はこのきずなを「愛着」と呼び、子どもにとってどれほど大切かを示しました。今では、ハーロウの実験は残酷だったと考える人が多く、動物実験のきびしい決まりができるきっかけのひとつになりました。',
      q: jq([['ハーロウの子ザルの実験で、針金でできた母親の人形は何をくれた？', 'ミルク', ['ぬくもり', 'あたたかい布', '何もない']], ['針金の母親と布の母親の人形をくらべたハーロウの実験で、子ザルはほとんどの時間をどうすごした？', 'やわらかい布の母親にしがみついて', ['針金の母親のところ', 'ひとりで部屋のすみ', 'ほかのサルといっしょ']], ['針金と布の母親の人形を使ったハーロウの子ザルの実験は、親子のきずなについて何を示した？', '食べ物だけでなく、ぬくもりがきずなを作る。', ['食べ物だけが大切だ。', '赤ちゃんに母親はいらない。', '布より針金のほうがよい。']]]) },
    lps10: { h: '写真を見たことがない人にも、あなたの笑顔は通じるだろうか？', x: '1960年代、心理学者ポール・エクマンは、パプアニューギニアの奥地へ行きました。そこに住むフォレの人々は、外の人や映画、雑誌とほとんどふれたことがありませんでした。エクマンは「友だちが来て、あなたはうれしい」のような短い話をして、写真の中から合う表情を選んでもらいました。すると、アメリカの人と同じ表情を選ぶことが多かったのです。エクマンは、喜び・悲しみ・おそれ・怒り・おどろき・嫌悪など、いくつかの基本的な感情の表情は、すべての人間に共通していると考えました。のちの研究は大事な点をつけ加えました。いつ、どれくらい強く気持ちを表すかは、文化が形づくるということです。職場で怒りをかくすのが礼儀だという場所もあります。気持ちは世界共通でも、見せ方のルールはちがうのです。',
      q: jq([['表情の研究をしたエクマンが、パプアニューギニアへ行ったのはなぜ？', '外のメディアとほとんどふれていない人で確かめるため', ['動物を研究するため', '新しい言語を学ぶため', '映画をとるため']], ['世界の人の表情を調べたポール・エクマンは、感情の表情について何を主張した？', 'いくつかの基本的な感情の表情は、すべての人間に共通している。', ['どの文化も、どの気持ちにもちがう表情がある。', '感情は目に見えない。', '大人だけが感情を表す。']], ['「基本的な感情の表情は世界共通」というエクマンの考えに、のちの研究は何をつけ加えた？', 'いつ、どれくらい強く気持ちを表すかは、文化が形づくる。', ['表情は決して共通しない。', '怒りがない場所もある。', '映画が感情を作る。']]]) },
    lps11: { h: 'みんながそう言うだけで、まちがった答えを言ってしまうだろうか？', x: '1950年代、ソロモン・アッシュは学生を「視力のテスト」に招きました。1本の線を見て、ほかの3本のうちどれが同じ長さかを選ぶのです。答えはかんたんでした。しかし部屋の中で本当の参加者は1人だけで、ほかは役者でした。役者たちは、ときどきわざと全員で同じまちがった答えを言いました。本当の参加者のおよそ4人に3人が、正しい答えがはっきりしているのに、少なくとも1回は集団に合わせました。全体では、およそ3回に1回、まちがった答えにしたがいました。そこでアッシュは、ひとつだけ変えました。役者の1人が正しい答えを言うようにしたのです。味方が1人いるだけで、同調は大きく減りました。この教えは両方向に働きます。集団の力は強い。そして、ひとりの正直な声が、ほかの人を話しやすくするのです。',
      q: jq([['線の長さをくらべるアッシュの実験で、部屋にいたほかの「参加者」は、本当はだれだった？', 'ときどきわざとまちがえる役者', ['ほかの本当の参加者', '先生', '医者']], ['アッシュの線の実験で、まちがった多数派の答えに少なくとも1回合わせたのは、どれくらいの参加者？', 'およそ4人に3人', ['だれもいない', '100人に1人', 'ちょうど半分']], ['みんながまちがった答えを言うアッシュの線の実験で、1人だけ正しい答えを言う人がいると、どうなった？', '同調が大きく減った。', ['全員が部屋を出た。', '同調がふえた。', '何も変わらなかった。']]]) },
    lps12: { h: 'ふつうの人は、命令されたらどこまで人を傷つけるのか？', x: '1961年、心理学者スタンレー・ミルグラムは、第二次世界大戦のあとにある問いを立てました。ふつうの人が、どうしてひどい行いに加わってしまうのか。彼の研究では、参加者は、別の部屋にいる「学習者」がまちがえるたびに電気ショックを与え、そのたびに強くするよう言われました。学習者は役者で、ショックは本物ではありませんでしたが、参加者はそれを知りませんでした。学習者のさけび声が聞こえました。やめたいと思う人は多かったのですが、白衣を着た落ちついた男性が「実験のために、続けてください」と言いました。よく知られた条件では、およそ3人に2人の参加者が、いちばん強いレベルまで進みました。この研究は、状況と権威の力の大きさを示しました。同時に、参加者に本当のストレスを与えたため、研究の倫理の決まりを変えることにもなりました。',
      q: jq([['命令にしたがう心を調べたミルグラムの実験で、電気ショックは本物だった？', 'いいえ、学習者は役者だった。', ['はい、とても強かった。', '一部だけ本物だった。', 'だれにもわからない。']], ['ミルグラムの電気ショックの実験で、命令にしたがっていちばん強いレベルまで進んだのは、どれくらいの人？', 'およそ3人に2人', ['ほとんどいない', '10人に1人', '全員']], ['人が命令にどこまでしたがうかを調べたミルグラムの実験は、何を示した？', '状況と権威は、とても強い力をもちうる。', ['人はいつも悪い命令をことわる。', '悪い人だけが命令にしたがう。', 'ショックは学習を助ける。']]]) },
    lps13: { h: 'あなたは10年前と同じ人だろうか？', x: '心理学者は、性格をよく5つの大きな特性で表します。「ビッグファイブ」と呼ばれ、新しい考えへの開放性、誠実性（ていねいで計画的なこと）、外向性（人や活動を楽しむこと）、協調性（やさしく協力的なこと）、神経症傾向（どれくらい心配したり動揺したりしやすいか）です。どの特性も箱ではなく目もりで、多くの人はまん中あたりにいます。同じ人を何年も追いかけた研究によると、性格はかなり安定していますが、変わりもします。平均すると、人は年をとるにつれて、より誠実で協調的になり、不安は少なくなります。人生の役割も手伝います。新しい仕事や人との関係が、ゆっくりわたしたちを形づくるのです。また、ある研究では、特性を変えたいと思って小さな新しい行動を練習した人は、少し変わりました。',
      q: jq([['ビッグファイブとは？', '性格を表す5つの大きな特性', ['5つの仕事の種類', '5つの記憶の種類', '5つの基本的な感情']], ['性格心理学では、特性をどう説明する？', 'どの特性も目もりで、多くの人はまん中あたりにいる。', ['だれもがひとつの箱に入る。', '特性は決して変わらない。', 'ひとつの特性だけが大切だ。']], ['平均すると、年とともに性格はどう変わる？', 'より誠実で協調的になり、不安は少なくなる。', ['より不安になる。', 'まったく変わらない。', '毎年すっかり変わる。']]]) },
    lps14: { h: '少しのストレスは、じつは味方になる？', x: '100年以上前、研究者のヤーキーズとドッドソンは、動物はプレッシャーが少なすぎても多すぎてもだめで、ほどほどの時にいちばんよく学ぶことを見つけました。その後の多くの研究も、人について似た考えを示しています。少しのストレスは試験や試合の前に集中を高めますが、多すぎると考えるのがむずかしくなります。ストレスをどう見るかも大切なようです。いくつかの実験では、「心臓がどきどきするのは、体が挑戦の準備をしているしるしだ」と教えられた学生のほうが、そう教えられなかった学生よりテストの成績がよくなりました。長く続くストレスは別です。何か月も続くと、睡眠や健康や気分をそこないます。その時いちばんよいのは、もっとがんばることではなく、休み、だれかに話し、必要なら助けを求めることです。助けを求めるのは弱さではなく、ひとつの力です。',
      q: jq([['ヤーキーズとドッドソンは何を見つけた？', 'ほどほどのプレッシャーの時に、いちばんよく学ぶ。', ['プレッシャーがない時がいつもいちばんよい。', 'プレッシャーは多いほどよい。', 'プレッシャーは関係ない。']], ['試験の前に緊張した学生を助けたのは、どきどきする体をどう考えることだった？', 'どきどきを体が挑戦の準備をしているしるしと見ること', ['コーヒーをたくさん飲むこと', '一晩中勉強すること', 'テストを気にしないこと']], ['長く続くストレスについて、健康の専門家がすすめることは？', '休み、だれかに話し、必要なら助けを求める。', ['終わるまでもっとがんばる。', 'いつも体によい。', 'だれにも話さない。']]]) }
  });
  Object.assign(window.LA_JA_G = window.LA_JA_G || {}, {
    'Explain how psychology tests ideas about the mind': '心理学が心についての考えをどう確かめるか説明できる',
    'Explain why perception and attention are the brain’s best guess': '知覚と注意が「脳のいちばんの推測」である理由を説明できる',
    'Explain how memory works and how it changes': '記憶のしくみと、記憶がどう変わるかを説明できる',
    'Explain how we learn connections and form bonds': '結びつきを学ぶしくみと、きずなのでき方を説明できる',
    'Explain motivation and emotion': 'やる気と感情を説明できる',
    'Explain how groups and authority influence people': '集団と権威が人にどう影響するか説明できる',
    'Describe personality and how to handle stress': '性格と、ストレスとのつきあい方を説明できる'
  });
})();
// 能力基準（2026-12-05 ひびき「学習目標を達成すれば、3時間もしなくても授業としては良い」）：目標を3〜5つのはっきりした形に。目標ごとに3〜4講、各講の問いがその目標の確かめ
Object.assign(window.LA_JA_G = window.LA_JA_G || {}, {
  'Explain how psychology tests ideas and why perception is the brain’s best guess': '心理学が考えをどう確かめるか、知覚がなぜ脳の推測なのかを説明できる',
  'Explain how we remember, learn connections and form bonds': '記憶・結びつきの学習・きずなのしくみを説明できる',
  'Explain what moves us: motivation, emotion, groups and authority': 'やる気・感情・集団・権威が人をどう動かすか説明できる'
});
