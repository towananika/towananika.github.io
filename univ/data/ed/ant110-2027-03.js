/* ANT 110 文化人類学入門 2027年3月版（2026-12-12、授業の物差し「全科目を95%に」の3月版の3つめ。BIO 110・SOC 110 と同じ形）。
   1月版・2月版がなかった科目なので、なぜ・問い・初見・書く課題（1月版の中身）と講の課題・期末30（2月版の中身）を1つの版で入れる。
   12月版から変えるもの（学習目標・合格線・本文（物語）は同じ。目標はもう「使う・あてはめる」をふくむので言いかえない）：
   ・どの問いにも「なぜ」（w / wj）。各講に2問足して5問（q / qj。1問は「なぜ」を問う問い、1問は初めて見る場面で使う問い）
   ・期末だけの初見の問いを各講2つ（lan1・lan14 は3つ）＝30（x / xj。練習には出ない）。期末は30問
   ・ためしてみよう（tr）と見本の答え（tm）、講ごとの原典（refs）
   ・講の課題：📜 原典（Malinowski『西太平洋の遠洋航海者』1922・Montaigne「食人種について」「習慣について」・Tylor『原始文化』1871 と『人類学』1881・
     Herodotus『歴史』・Sumner『フォークウェイズ』1906・Shakespeare『ハムレット』・レビ記11章・WHO 家庭の空気汚染・Morgan『古代社会』1877・
     Xiao ら 2022（モソの母方のおじ）・岡倉天心『茶の本』1906・1911年版ブリタニカ「タータン」・Suchman 1985（ゼロックス研究所の報告）・Nielsen Norman Group の現場調査・
     WHO の安全で尊厳のある埋葬の手引き 2014・Tiffany ら 2017・Henrich ら 2010・Mead『サモアの思春期』1928）と
     📘 教科書（OpenStax の Introduction to Anthropology と Introduction to Sociology 3e。どれも CC BY。節と章末の問い）。書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて題を確かめた（PMC の論文は Europe PMC で題を確かめた）。分は語数からの見積もり（教科書は約150語/分、
     今の論文は約130語/分、古い原典は約120語/分、昔の活字の原典は約100語/分、章末の問いは15分）。原典と教科書は英語。 */
(() => {
  const ID = 'ant110', ED = '2027-03', PM = 10;
  const BK = {
    ant: ['Introduction to Anthropology', '『Introduction to Anthropology』', 'introduction-anthropology'],
    soc: ['Introduction to Sociology 3e', '『Introduction to Sociology 3e』', 'introduction-sociology-3e']
  };
  const OS = b => 'https://openstax.org/books/' + BK[b][2] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax${BK[b][1]} ${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = { 'critical-thinking-questions': 'Critical Thinking Questions', 'short-answer': 'Short Answer', 'section-quiz': 'Section Quiz' };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const qp = (b, ch, kind, m) => [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, RQ[0], 'tb'],
    [`OpenStax${BK[b][1]} 第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const PMC = n => 'https://pmc.ncbi.nlm.nih.gov/articles/PMC' + n + '/';
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const CT = 'critical-thinking-questions';
  const D = {
    lan1: {
      w: ['Malinowski lived in the village, learned the language and joined daily life: the method called participant observation.',
        'The kula built lasting partnerships between islands, and holding a famous valuable, even for a while, brought respect.',
        'Joining in first lets you see what a custom does for the group before you decide it is a waste.'],
      wj: ['マリノフスキーは村に住み、ことばを学び、毎日の暮らしに加わった。参与観察と呼ばれる方法。',
        'クラは島と島のあいだに長く続く相手の関係を作り、有名な宝を、しばらくでも持つことが尊敬をもたらした。',
        'まず加わってみると、むだだと決める前に、その習わしが集団に何をしているかが見える。'],
      q: [['Why could Malinowski see a logic in the kula that visitors from outside missed?', 'He lived alongside people for a long time and saw how the exchanges built partnerships and respect', ['He read about it in a book before he arrived', 'He paid people to explain it in one day', 'He only watched the canoes from a ship'], 'Long participant observation reveals meanings that a short visit cannot.'],
        ['A company sends Mina to study why workers in its overseas factory ignore a new safety rule. Which plan follows Malinowski’s method best?', 'Spend weeks working alongside the workers, learning their words for the job and watching what really happens', ['Send a one-page survey by email', 'Read the factory’s rule book at headquarters', 'Ask only the managers in a single meeting'], 'Participant observation means joining daily life to see what people actually do and why.']],
      qj: [['外から来た人には見えなかったクラの理屈が、マリノフスキーに見えたのはなぜ？', '長いあいだ人々とともに暮らし、交換が相手の関係と尊敬を作るようすを見たから', ['着く前に本で読んだから', '1日でお金を払って説明してもらったから', '船からカヌーをながめただけだから'], '長い参与観察は、短い訪問では見えない意味を明らかにする。'],
        ['ある会社がミナに、海外の工場の働き手が新しい安全の決まりを守らない理由を調べさせます。マリノフスキーの方法にいちばん合う計画は？', '何週間も働き手といっしょに働き、仕事のことばを学び、本当に起きていることを見る', ['1ページのアンケートをメールで送る', '本社で工場の決まりの本を読む', '1回の会議で管理職にだけたずねる'], '参与観察とは、毎日の暮らしに加わり、人が実際に何を、なぜするかを見ること。']],
      x: [['An app designer wants to understand how older people in a rural town use their phones. Which plan is closest to participant observation?', 'Live in the town for a while, join daily activities and watch how people use their phones in real situations', ['Send a quick online poll', 'Test the app only in the office', 'Read reviews of the app'], 'Being there over time shows what people do, not only what they say.'],
        ['Visitors call a local festival "a waste of money". An anthropologist who has lived there says it keeps villages connected. What does this show?', 'A custom that looks pointless from outside can have a clear purpose from inside', ['Visitors are always right', 'Festivals never have a purpose', 'Anthropologists only study festivals'], 'The kula lesson: the logic of a practice often shows only from inside.'],
        ['Why did Malinowski learn the local language instead of using an interpreter?', 'To understand people’s own words and meanings directly, and to take part in daily talk', ['Because interpreters were illegal', 'To write a dictionary for tourists', 'Because nobody else spoke to him'], 'Language opens the insider’s meanings that translation can lose.']],
      xj: [['アプリのデザイナーが、田舎の町のお年よりがスマートフォンをどう使っているか知りたいと思っています。参与観察にいちばん近い計画は？', 'しばらく町に住み、毎日の活動に加わり、本当の場面で人がスマートフォンをどう使うかを見る', ['短いネットのアンケートを送る', '事務所の中でだけアプリをためす', 'アプリの口コミを読む'], 'そこに長くいると、人が言うことだけでなく、することが見える。'],
        ['観光客は地元のお祭りを「お金のむだ」と言います。そこに住んだ人類学者は、お祭りが村どうしをつないでいると言います。これは何を示す？', '外からはむだに見える習わしも、内からははっきりした目的をもちうる', ['観光客がいつも正しい', 'お祭りに目的はない', '人類学者はお祭りしか調べない'], 'クラの教え：習わしの理屈は、内からしか見えないことが多い。'],
        ['マリノフスキーが、通訳を使わずに土地のことばを学んだのはなぜ？', '人々自身のことばと意味を直接わかり、毎日の会話に加わるため', ['通訳が禁止されていたから', '観光客のための辞書を作るため', 'ほかにだれも話しかけなかったから'], 'ことばは、訳すと失われがちな内側の意味へのとびら。']],
      f: { tr: 'Choose a group you belong to (a club, a workplace, a family). Write three sentences as if you were an anthropologist new to it: one custom that would puzzle an outsider, what it looks like from outside, and what it does for the group from inside.',
        trj: '自分が入っているグループを1つ選ぶ（クラブ、職場、家族）。そこに初めて来た人類学者のつもりで3文書く：外の人がふしぎに思う習わしを1つ、それが外からどう見えるか、内から見ると集団に何をしているか。',
        tm: 'In my team at work, everyone brings a small snack back from every trip, even a one-day trip. From outside it looks like a waste of money and a strange duty. From inside it keeps everyone connected, shows that people thought of the team while away, and gives a reason to chat with coworkers you rarely talk to.',
        tmj: '職場のチームでは、日帰りの旅でも、みんな小さなお菓子を買ってくる。外からはお金のむだで、ふしぎな義務に見える。内から見ると、みんなをつなぎ、はなれていてもチームを思っていたことを示し、ふだん話さない人と話すきっかけにもなっている。',
        refs: ['Bronisław Malinowski, Argonauts of the Western Pacific (1922)', 'Annette B. Weiner, Women of Value, Men of Renown: New Perspectives in Trobriand Exchange (1976)'] },
      ...RD(src('Bronisław Malinowski, Argonauts of the Western Pacific (1922), Introduction "The Subject, Method and Scope of this Inquiry", sections I–V', 'ブロニスワフ・マリノフスキー『西太平洋の遠洋航海者』（1922年）序論「この調査の主題・方法・範囲」1〜5節（英語）', GB(55822), 35,
          'List Malinowski’s main rules for fieldwork. Which one would be hardest for you, and why?', 'マリノフスキーのフィールドワークのおもな決まりを書き出す。自分にとっていちばん難しいのはどれで、なぜか。'),
        src('Bronisław Malinowski, Argonauts of the Western Pacific (1922), Chapter III "The Essentials of the Kula", section I', 'マリノフスキー『西太平洋の遠洋航海者』3章「クラの要点」1節（英語）', GB(55822), 20,
          'Describe the two kinds of valuables and the directions they travel. Why does nobody keep them for long?', '2種類の宝と、それが回る向きを説明する。なぜだれも長く持たないのか。'),
        tb('ant', '1.1', 'The Study of Humanity, or "Anthropology Is Vast"', '1-1-the-study-of-humanity-or-anthropology-is-vast', 20, 'What makes anthropology different from other fields that study people? Give two examples from the section.', '人を調べるほかの分野と、人類学は何がちがうか。節から例を2つあげる。'),
        tb('ant', '2.3', 'Ethnography and Ethnology', '2-3-ethnography-and-ethnology', 9, 'Explain the difference between ethnography and ethnology. Which one is Argonauts?', 'エスノグラフィー（民族誌）とエスノロジー（民族学）のちがいを説明する。『西太平洋の遠洋航海者』はどちらか。'),
        tb('ant', '2.4', 'Participant Observation and Interviewing', '2-4-participant-observation-and-interviewing', 11, 'What are the strengths and limits of participant observation? How do interviews add to it?', '参与観察の強みと限界は何か。インタビューはそれに何を足すか。'),
        qp('ant', 2, CT, 15)),
      px: [['Define participant observation in your own words.', 'A research method in which the researcher lives with a community, joins its daily life and observes from the inside over a long time.', 'Malinowski made it the heart of anthropology.'],
        ['What was the kula?', 'A ring of ceremonial exchange across many islands near New Guinea, with red shell necklaces moving one way and white shell armbands the other.', 'People sailed long distances to give and receive them.'],
        ['Why did Malinowski stay so long in the Trobriand Islands?', 'The First World War made it hard for him to go home, and he used the time to live in the villages for about two years.', 'An accident of history shaped a method.'],
        ['Give one strength and one limit of participant observation.', 'Strength: it shows what people actually do and why. Limit: it takes a long time, and the researcher’s presence may change what happens.', 'Every method has blind spots.'],
        ['What does "the logic of a custom" mean in this lecture?', 'The reasons and effects that make a practice sensible to the people who do it, even if it looks strange from outside.', 'The kula built partnerships and respect.'],
        ['Plan a one-week participant observation of a place you know (a café, a gym, a market). Write three steps.', 'For example: go at the same time every day; join in as a customer and write notes on who talks to whom; ask two regulars to explain one habit you noticed.', 'Regular presence, notes and questions are the basics.']],
      pxj: [['参与観察を自分のことばで定義する。', '研究者が地域の人々と暮らし、毎日の暮らしに加わり、長いあいだ内側から見る調べ方。', 'マリノフスキーがそれを人類学の中心にした。'],
        ['クラとは何だったか。', 'ニューギニアの近くの多くの島をめぐる儀礼の交換の輪。赤い貝の首かざりは一方へ、白い貝のうでわは反対へ回る。', '人々はそれをあたえ、受けとるために遠くまで航海した。'],
        ['マリノフスキーが、トロブリアンド諸島に長くとどまったのはなぜか。', '第一次世界大戦で国に帰りにくくなり、その時間を使って約2年、村で暮らしたから。', '歴史の偶然が、方法を形づくった。'],
        ['参与観察の強みと限界を1つずつあげる。', '強み：人が実際に何を、なぜするかがわかる。限界：長い時間がかかり、研究者がいることで起きることが変わるかもしれない。', 'どの方法にも死角がある。'],
        ['この講での「習わしの理屈」とは何か。', '外からはふしぎに見えても、それをする人にとって意味のある理由と効果。', 'クラは相手の関係と尊敬を作った。'],
        ['よく知っている場所（カフェ、ジム、市場）で1週間の参与観察を計画する。3つの手順を書く。', 'たとえば：毎日同じ時間に行く。客として加わり、だれがだれと話すかをメモする。気づいた習慣を1つ、常連の2人に説明してもらう。', '決まって通うこと、メモ、質問が基本。']]
    },
    lan2: {
      w: ['Nacirema is "American" spelled backward; Miner described ordinary American habits as if they were exotic rituals.',
        'Miner’s joke showed that our own habits can look strange when described from outside.',
        'Many of the friend’s own customs would look just as odd if described from outside, so judging by unfamiliarity is unfair.'],
      wj: ['ナシレマは「アメリカン」を逆から書いたもの。マイナーは、ふつうのアメリカの習慣を、めずらしい儀式のように書いた。',
        'マイナーの冗談は、自分たちの習慣も外から描くとふしぎに見えることを示した。',
        '友だち自身の習わしも外から描けば同じくらいふしぎに見える。だから、見なれないことで判断するのは不公平。'],
      q: [['Why did readers find the Nacirema strange before they discovered who they were?', 'The customs were described in unfamiliar words, so ordinary habits looked like exotic rituals', ['The Nacirema really lived in the Amazon', 'Miner invented customs nobody has', 'Brushing teeth is dangerous'], 'Strangeness often comes from how something is described, not from the practice itself.'],
        ['A travel video calls a Korean bathhouse "a mysterious ritual where strangers scrub each other in silence". How would Miner want you to respond?', 'Notice that a familiar practice can sound exotic when described from outside, and look for what it means to the people who do it', ['Agree that it must be a secret ritual', 'Stop going to bathhouses', 'Report the video for lying about Korea'], 'Making the familiar strange helps us see how descriptions shape judgments.']],
      qj: [['読者が、ナシレマがだれかに気づく前に、ふしぎに感じたのはなぜ？', '習わしが見なれないことばで描かれたので、ふつうの習慣がめずらしい儀式に見えたから', ['ナシレマは本当にアマゾンに住んでいたから', 'マイナーはだれもしない習わしを作り出したから', '歯みがきは危ないから'], 'ふしぎさは、習わしそのものよりも、描き方から生まれることが多い。'],
        ['旅の動画が、韓国の銭湯を「知らない人どうしが無言でこすり合うなぞの儀式」と呼んでいます。マイナーなら、どう受けとってほしいと思う？', 'なじみのある習わしも外から描くとめずらしく聞こえることに気づき、する人にとっての意味をさがす', ['秘密の儀式にちがいないと賛成する', '銭湯に行くのをやめる', '韓国についてうそを言ったと動画を通報する'], 'なじみのものをふしぎに見ると、描き方が判断を形づくることが見えてくる。']],
      x: [['Which description best follows Miner’s idea of "making the familiar strange"?', 'Describing a morning coffee habit as a daily ritual in which people line up to receive a bitter dark potion from a priest at a counter', ['Describing coffee only by its price', 'Saying coffee is normal and needs no study', 'Listing coffee brands in order of sales'], 'Seeing your own habit from outside reveals the culture in it.'],
        ['Montaigne wrote that people call "barbarism" whatever is not their own custom. Which idea from the lecture does this match?', 'Our own habits look normal only because we grew up with them', ['Every culture is the same', 'Customs never change', 'Only distant peoples have rituals'], 'Montaigne made Miner’s point four centuries earlier.']],
      xj: [['マイナーの「なじみのものをふしぎにする」考えに、いちばん合う描き方は？', '朝のコーヒーの習慣を、人々が列にならび、カウンターの神官から苦い黒い薬を受けとる毎日の儀式として描く', ['コーヒーを値段だけで説明する', 'コーヒーはふつうで調べる必要はないと言う', '売れた順にコーヒーの銘柄をならべる'], '自分の習慣を外から見ると、その中の文化が見える。'],
        ['モンテーニュは、人は自分の習わしでないものを「野蛮」と呼ぶと書きました。講のどの考えと合う？', '自分たちの習慣がふつうに見えるのは、それとともに育ったからにすぎない', ['どの文化も同じ', '習わしはけっして変わらない', '遠くの人々にだけ儀式がある'], 'モンテーニュは、マイナーと同じことを400年前に言った。']],
      f: { tr: 'Write a short "Nacirema" description of one of your own daily habits (for example riding the subway, using a phone or eating at a convenience store). Use three sentences of outsider language, then one sentence that reveals what it really is.',
        trj: '自分の毎日の習慣を1つ、「ナシレマ」ふうに短く描く（地下鉄に乗る、スマートフォンを使う、コンビニで食べるなど）。外の人のことばで3文、最後の1文で本当は何かを明かす。',
        tm: 'Each morning the people of the city enter long metal tubes under the ground and stand pressed together in silence, each staring at a small glowing tablet. No one speaks, and anyone who talks loudly is punished with cold looks. When the tube stops at a sacred station, they rush out without looking at one another. This is the rush-hour subway in Seoul.',
        tmj: '毎朝、都市の人々は地下の長い金属の筒に入り、だまって体をおしつけ合い、それぞれ小さな光る板を見つめる。だれも話さず、大きな声で話す者は冷たい視線で罰せられる。筒が聖なる駅に止まると、たがいを見ずにかけ出していく。これはソウルのラッシュアワーの地下鉄。',
        refs: ['Horace Miner, "Body Ritual among the Nacirema", American Anthropologist 58(3) (1956)', 'Michel de Montaigne, "Of Cannibals" (1580)'] },
      ...RD(src('Michel de Montaigne, Essays (1580; trans. Charles Cotton), "Of Cannibals", first half', 'ミシェル・ド・モンテーニュ『エセー』（1580年、コットン訳）「食人種について」前半（英語）', GB(3600), 25,
          'Find the sentence where Montaigne says that each man calls barbarism whatever is not his own practice. How is his essay like Miner’s article?', 'モンテーニュが、人は自分の習わしでないものを野蛮と呼ぶと書く文を見つける。この随筆はマイナーの論文とどこが似ているか。'),
        src('Edward B. Tylor, Primitive Culture, Volume 1 (1871), Chapter I "The Science of Culture", first half', 'エドワード・B・タイラー『原始文化』1巻（1871年）1章「文化の学」前半（英語）', GB(70458), 35,
          'Copy Tylor’s famous definition of culture. Which parts of it still fit how anthropologists use the word, and which parts sound old-fashioned today?', 'タイラーの有名な文化の定義を写す。今の人類学者の使い方に合う部分と、今では古く聞こえる部分はどれか。'),
        tb('ant', '1.3', 'Overcoming Ethnocentrism', '1-3-overcoming-ethnocentrism', 8, 'What is ethnocentrism? Give one example from your own experience.', '自文化中心主義とは何か。自分の経験から例を1つあげる。'),
        tb('ant', '3.1', 'The Homeyness of Culture', '3-1-the-homeyness-of-culture', 7, 'Why does culture feel "homey", natural and invisible to the people inside it?', '文化が内にいる人にとって「わが家のよう」で、自然で、見えないのはなぜか。'),
        tb('ant', '3.2', 'The Winkiness of Culture', '3-2-the-winkiness-of-culture', 9, 'Explain the difference between a twitch and a wink. What does this teach about studying customs?', 'まばたきとウインクのちがいを説明する。それは習わしを調べることについて何を教えるか。'),
        qp('ant', 3, CT, 15)),
      px: [['Who are the Nacirema?', 'Americans: "Nacirema" is "American" spelled backward, in Horace Miner’s 1956 article.', 'The shrine is a bathroom, the holy-mouth-man a dentist.'],
        ['What are the two goals of anthropology that Miner’s article shows?', 'To make the strange familiar, and to make the familiar strange.', 'Both help us judge fairly.'],
        ['Give Tylor’s definition of culture in your own words.', 'The whole of knowledge, beliefs, art, morals, law, customs and other habits people learn as members of a society.', 'Culture is learned, not inborn.'],
        ['What is ethnocentrism?', 'Judging other cultures by the standards of your own and assuming your own ways are normal or best.', 'Miner’s joke works against it.'],
        ['Why does our own culture feel invisible to us?', 'We learned it as children and use it every day, so it feels natural rather than like a set of choices.', 'Like water to a fish.'],
        ['Rewrite one sentence from a travel guide that makes another culture sound exotic, so that it describes the practice fairly.', 'For example, change "a strange ritual of eating raw fish" to "a popular meal of fresh raw fish, valued for its freshness and skill".', 'Fair description avoids loaded words.']],
      pxj: [['ナシレマとはだれか。', 'アメリカ人。ホレス・マイナーの1956年の論文で「ナシレマ」は「アメリカン」を逆から書いたもの。', '祭壇は洗面所、聖なる口の男は歯医者。'],
        ['マイナーの論文が示す、人類学の2つの目標は何か。', 'ふしぎなものをなじみのものにすること、なじみのものをふしぎにすること。', 'どちらも公平な判断を助ける。'],
        ['タイラーの文化の定義を自分のことばで書く。', '人が社会の一員として学ぶ、知識・信仰・芸術・道徳・法・習わしなどのすべて。', '文化は学ぶもので、生まれつきではない。'],
        ['自文化中心主義とは何か。', 'ほかの文化を自分の文化の物差しで判断し、自分のやり方をふつう・いちばんだと思いこむこと。', 'マイナーの冗談はそれに逆らう。'],
        ['自分の文化が自分に見えないのはなぜか。', '子どものころに学び、毎日使うので、選んだものではなく自然なものに感じるから。', '魚にとっての水のように。'],
        ['ほかの文化をめずらしく聞こえさせる旅行ガイドの文を1つ、公平な説明に書きかえる。', 'たとえば「生の魚を食べる奇妙な儀式」を「新鮮さと技を大事にする、人気の生の魚の料理」に変える。', '公平な説明は、色のついたことばをさける。']]
    },
    lan3: {
      w: ['Each people felt that its own funeral custom was right and the other’s was terrible.',
        'Cultural relativism means understanding a practice within its own setting before judging it; it does not mean anything goes.',
        'Learning why people do something first makes any later judgment fair and informed.'],
      wj: ['どちらの人々も、自分たちの葬りの習わしが正しく、相手のものはおそろしいと感じた。',
        '文化相対主義とは、判断する前に、習わしをその場の中で理解すること。何でもよいという意味ではない。',
        'まず人がそれをする理由を学ぶと、あとの判断が公平で、知ったうえのものになる。'],
      q: [['Why did Herodotus conclude that "custom is king of all"?', 'Both peoples were so sure of their own funeral custom that no money could make them swap', ['Because Darius made a law about funerals', 'Because Greeks and Callatians had the same custom', 'Because kings decide all customs'], 'The story shows how deeply people trust their own customs.'],
        ['Jun’s company plans to open a branch abroad, and a manager says, "Their custom of long lunch breaks is lazy; we will ban it." What would an anthropologist suggest first?', 'Learn what the long lunch does there, such as family meals or the heat of midday, before deciding on any rule', ['Ban it at once, since the company’s way is best', 'Copy every local custom without thinking', 'Never open the branch'], 'Relativism asks for understanding first; a decision can come after.']],
      qj: [['ヘロドトスが「習わしはすべての王」と結論したのはなぜ？', 'どちらの人々も自分の葬りの習わしを強く信じていて、どんなお金でも取りかえようとしなかったから', ['ダレイオスが葬りの法律を作ったから', 'ギリシア人とカラティア人の習わしが同じだったから', '王がすべての習わしを決めるから'], 'この話は、人が自分の習わしをどれほど深く信じているかを示す。'],
        ['ジュンの会社は外国に支店を出す予定で、部長が「あの国の長い昼休みの習わしはなまけだ。禁止する」と言います。人類学者がまずすすめることは？', '決まりを決める前に、その国で長い昼休みが何をしているか（家族との食事、昼の暑さなど）を学ぶ', ['会社のやり方がいちばんなので、すぐ禁止する', '考えずに地元の習わしを全部まねる', '支店を出さない'], '相対主義は、まず理解を求める。決めるのはそのあとでよい。']],
      x: [['Which statement best describes cultural relativism?', 'Try to understand a practice in its own setting before judging it, while still being able to judge harmful practices', ['Every practice is equally good, so no judgment is ever possible', 'Your own culture is the standard for all others', 'Only scientists may study culture'], 'Relativism is a method of understanding, not a rule that forbids judgment.'],
        ['A student says, "Cultural relativism means we can never criticize anything." What is the best reply?', 'It means understanding first so that any judgment is fair, not refusing to judge at all', ['That is correct; judging is always wrong', 'Relativism means judging everything by your own culture', 'Relativism applies only to food'], 'The lecture: relativism does not mean that anything goes.']],
      xj: [['文化相対主義をいちばんよく表す文は？', '判断する前に習わしをその場の中で理解しようとする。それでも害のある習わしは判断できる', ['どの習わしも同じくらいよいので、判断はけっしてできない', '自分の文化がほかのすべての物差し', '文化を調べてよいのは科学者だけ'], '相対主義は理解の方法で、判断を禁じる決まりではない。'],
        ['ある学生が「文化相対主義とは、何もけっして批判できないということだ」と言います。いちばんよい返事は？', '判断をこばむことではなく、まず理解して、判断を公平にすること', ['そのとおり。判断はいつもまちがい', '相対主義とは、すべてを自分の文化で判断すること', '相対主義は食べ物にだけ当てはまる'], '講のことば：相対主義は「何でもよい」という意味ではない。']],
      f: { tr: 'Think of a custom from another culture that you once found strange or wrong. Write three sentences: your first reaction, what you later learned about why people do it, and whether your judgment changed.',
        trj: 'ほかの文化の習わしで、ふしぎ・まちがいだと思ったものを1つ思い出す。3文書く：最初の反応、あとで知った人々がそれをする理由、判断が変わったかどうか。',
        tm: 'When I first saw people in another country eat with their right hand, I thought it was unclean. Later I learned that they wash carefully before meals and feel that touching food lets them judge its heat and texture, while the left hand is kept for other tasks. My judgment changed: it is a careful custom with its own rules of cleanliness.',
        tmj: 'ほかの国で人が右手で食べるのを初めて見たとき、不潔だと思った。あとで、食事の前にていねいに手をあらい、食べ物にふれると熱さや手ざわりがわかると感じ、左手はほかの用にとっておくと知った。判断は変わった。それは独自の清潔の決まりをもつ、ていねいな習わしだった。',
        refs: ['Herodotus, Histories, Book III, 38 (5th century BCE)', 'William Graham Sumner, Folkways (1906), §15 on ethnocentrism'] },
      ...RD(src('Herodotus, The History (trans. G. C. Macaulay), Book III, §38 (Darius, the Greeks and the Callatians) and Book II, §35 (Egyptian customs)', 'ヘロドトス『歴史』（マコーリー訳）3巻38節（ダレイオスとギリシア人とカラティア人）と2巻35節（エジプトの習わし）（英語）', GB(2707), 10,
          'In Book II, Herodotus lists Egyptian customs that are the "opposite" of Greek ones. Is he judging, describing, or both? Find one example of each.', '2巻でヘロドトスは、ギリシアと「逆」のエジプトの習わしを書き出す。彼は判断しているのか、描いているのか、両方か。それぞれの例を1つ見つける。'),
        src('William Graham Sumner, Folkways (1906), §§13–20 (the we-group and others-group; ethnocentrism)', 'ウィリアム・グレアム・サムナー『フォークウェイズ』（1906年）13〜20節（われわれの集団と彼らの集団、自文化中心主義）（英語）', GB(24253), 15,
          'Sumner was the first to use the word ethnocentrism. Write his definition in your own words and give one modern example.', 'サムナーは自文化中心主義ということばを最初に使った。彼の定義を自分のことばで書き、今の例を1つあげる。'),
        src('Michel de Montaigne, Essays (trans. Charles Cotton), "Of Custom, and That We Should Not Easily Change a Law Received", first half', 'モンテーニュ『エセー』（コットン訳）「習慣について、また受けつがれた法をたやすく変えるべきでないこと」前半（英語）', GB(3600), 30,
          'Montaigne lists many customs from around the world. What does he say custom does to our judgment? Do you agree?', 'モンテーニュは世界の多くの習わしを書き出す。習慣は人の判断に何をすると言うか。賛成するか。'),
        tb('ant', '1.5', 'Holism, Anthropology’s Distinctive Approach', '1-5-holism-anthropologys-distinctive-approach', 13, 'What is holism? How would a holistic view change how you study a funeral custom?', '全体論（ホーリズム）とは何か。全体論の見方で、葬りの習わしの調べ方はどう変わるか。'),
        tb('ant', '1.6', 'Cross-Cultural Comparison and Cultural Relativism', '1-6-cross-cultural-comparison-and-cultural-relativism', 8, 'How does the section separate cultural relativism from moral relativism?', '節は、文化相対主義と道徳の相対主義をどう分けるか。'),
        qp('ant', 1, CT, 15)),
      px: [['Retell the story of Darius, the Greeks and the Callatians in three sentences.', 'Darius asked Greeks what it would take to eat their dead fathers; they were horrified. He asked Callatians, who ate their dead, what it would take to burn them; they were horrified too. Herodotus concluded that each people thinks its own customs best.', 'A story about ethnocentrism 2,500 years old.'],
        ['Define ethnocentrism and cultural relativism.', 'Ethnocentrism: judging other cultures by your own standards. Cultural relativism: understanding a practice in its own setting before judging.', 'They are opposites.'],
        ['Does relativism mean that anything goes? Explain.', 'No. It means understanding first, so that judgment is fair; harmful practices can still be judged.', 'Understanding is not the same as approving.'],
        ['Who first used the word ethnocentrism?', 'William Graham Sumner, in Folkways (1906).', 'He linked it to in-groups and out-groups.'],
        ['Give an example of ethnocentrism in news or advertising.', 'For example, a headline that calls another country’s food "weird" only because it is unfamiliar to the writer.', 'Look for loaded words.'],
        ['Write two questions you would ask before judging an unfamiliar custom.', 'What does this practice mean to the people who do it? What need or history does it answer to?', 'Questions of meaning and function come first.']],
      pxj: [['ダレイオスとギリシア人とカラティア人の話を3文で語り直す。', 'ダレイオスは、死んだ父を食べるには何が要るかとギリシア人に聞き、彼らはおびえた。死者を食べるカラティア人に、焼くには何が要るかと聞くと、彼らもおびえた。ヘロドトスは、どの民も自分の習わしをいちばんと思うと結論した。', '2500年前の自文化中心主義の話。'],
        ['自文化中心主義と文化相対主義を定義する。', '自文化中心主義：ほかの文化を自分の物差しで判断すること。文化相対主義：判断する前に、習わしをその場の中で理解すること。', '2つは反対。'],
        ['相対主義は「何でもよい」という意味か。説明する。', 'いいえ。まず理解して、判断を公平にするという意味。害のある習わしは、それでも判断できる。', '理解することは、認めることと同じではない。'],
        ['自文化中心主義ということばを最初に使ったのはだれか。', 'ウィリアム・グレアム・サムナー。『フォークウェイズ』（1906年）で。', '彼はそれを内集団と外集団に結びつけた。'],
        ['ニュースや広告での自文化中心主義の例をあげる。', 'たとえば、書き手になじみがないというだけで、ほかの国の食べ物を「変」と呼ぶ見出し。', '色のついたことばをさがす。'],
        ['見なれない習わしを判断する前にたずねたい問いを2つ書く。', 'この習わしは、する人にとってどんな意味があるか。どんな必要や歴史にこたえているか。', '意味とはたらきの問いが先。']]
    },
    lan4: {
      w: ['The Tiv elders approved: marrying a brother’s widow quickly was the right way to care for her and her children.',
        'The emic view is the insider’s point of view: how people inside a culture see and explain things.',
        'Asking the friends how they see the drama shows the insider meanings they bring, instead of assuming they misread it.'],
      wj: ['ティブの長老たちは賛成した。兄弟の未亡人と早く結婚するのは、彼女と子どもたちを世話する正しいやり方だった。',
        'イーミックな見方とは内側の見方。文化の内にいる人が物事をどう見て、どう説明するか。',
        '友だちにドラマをどう見たかたずねると、読みちがえたと決めつけずに、彼らがもちこむ内側の意味がわかる。'],
      q: [['Why did the elders decide that the ghost must be a sign sent by a witch?', 'In their world, the dead do not walk as ghosts, so they explained the event with ideas their culture already had', ['They had never heard any story before', 'Bohannan told them to', 'They thought ghosts were real but boring'], 'People interpret a story through the categories of their own culture.'],
        ['Sora’s class reads a famous novel, and an exchange student from another country says the hero is selfish, not brave. What is the best response from an anthropological view?', 'Ask what in the student’s own culture leads to that reading; it may reveal a meaning the class did not see', ['Tell the student the correct answer', 'Say that the student did not read carefully', 'Avoid discussing it at all'], 'Meaning is also in the people who hear a story; different readings are data.']],
      qj: [['長老たちが、亡霊は魔女が送ったしるしにちがいないと決めたのはなぜ？', '彼らの世界では死者は亡霊として歩かないので、自分たちの文化にすでにある考えでできごとを説明したから', ['それまでどんな話も聞いたことがなかったから', 'ボハナンにそう言われたから', '亡霊は本当にいるが、つまらないと思ったから'], '人は、自分の文化の区分を通して物語を読む。'],
        ['ソラのクラスで有名な小説を読むと、外国からの留学生が「主人公は勇敢ではなく自分勝手だ」と言います。人類学の見方からいちばんよい受けとり方は？', '留学生の文化の何がその読み方につながるかをたずねる。クラスが見なかった意味が見えるかもしれない', ['正しい答えを教える', 'ちゃんと読まなかったと言う', 'その話題をさける'], '意味は、物語を聞く人の中にもある。ちがう読み方はデータになる。']],
      x: [['A global company shows the same advertisement in five countries, and audiences in one country find it rude. What does Bohannan’s story suggest the company should do?', 'Study how people in each place understand the images and words before using them', ['Assume the audience is wrong', 'Use the advertisement everywhere without change', 'Stop advertising forever'], 'A message is understood through each audience’s own culture.'],
        ['Which of these is an emic description?', 'A Tiv elder explaining that Hamlet’s uncle did the right thing by marrying the widow quickly', ['A statistic about how many people read Hamlet', 'A map showing where Nigeria is', 'An outsider’s list of English kings'], 'Emic means the insider’s own view and explanation.']],
      xj: [['世界的な会社が、同じ広告を5つの国で流すと、1つの国の人は失礼だと感じました。ボハナンの話から、会社は何をすべき？', '使う前に、それぞれの場所の人が絵とことばをどう受けとるかを調べる', ['見る人がまちがっていると考える', 'そのまま全部の国で使う', '広告を永久にやめる'], 'メッセージは、それぞれの受け手自身の文化を通して受けとられる。'],
        ['イーミックな説明にあたるのは？', 'ハムレットのおじは未亡人と早く結婚して正しいことをした、と説明するティブの長老', ['『ハムレット』を読んだ人の数の統計', 'ナイジェリアの場所を示す地図', '外の人によるイングランドの王の一覧'], 'イーミックとは、内側の人自身の見方と説明。']],
      f: { tr: 'Choose a story, film or song that you love. Ask one person from a different generation or country what they think it is about. Write three sentences: your reading, their reading, and what in their background might explain the difference.',
        trj: '大好きな物語・映画・歌を1つ選ぶ。世代か国のちがう人に、何についての作品だと思うかたずねる。3文書く：自分の読み方、相手の読み方、ちがいを説明しそうな相手の背景。',
        tm: 'I think the film is about a young woman bravely leaving her family to follow her dream. My grandmother thought it was about a daughter who abandons her duties to her parents. She grew up when daughters were expected to care for parents, so the same choice looks selfish to her, not brave.',
        tmj: 'わたしは、その映画を、若い女性が夢を追って勇気を出して家を出る話だと思う。祖母は、親への務めを捨てる娘の話だと思った。祖母は、娘が親の世話をするものとされた時代に育ったので、同じ選択が勇敢ではなく自分勝手に見える。',
        refs: ['Laura Bohannan, "Shakespeare in the Bush", Natural History (1966)', 'Kenneth L. Pike, Language in Relation to a Unified Theory of the Structure of Human Behavior (1954), on emic and etic'] },
      ...RD(src('William Shakespeare, Hamlet (c. 1600), Act I, Scenes 2 and 5', 'ウィリアム・シェイクスピア『ハムレット』（1600年ごろ）1幕2場と5場（英語）', GB(1524), 30,
          'Read the scene where Claudius explains his quick marriage, and the scene with the ghost. How would the Tiv elders interpret each one, according to the lecture?', 'クローディアスが早い結婚を説明する場面と、亡霊の場面を読む。講によると、ティブの長老はそれぞれをどう解釈するか。'),
        tb('ant', '1.7', 'Reaching for an Insider’s Point of View', '1-7-reaching-for-an-insiders-point-of-view', 13, 'Explain emic and etic perspectives with one example of each.', 'イーミックとエティックの見方を、それぞれ例をつけて説明する。'),
        tb('ant', '6.3', 'Language, Community, and Culture', '6-3-language-community-and-culture', 10, 'How can the same words carry different meanings in different communities? Give an example.', '同じことばが、ちがう共同体でちがう意味をもちうるのはなぜか。例をあげる。'),
        tb('ant', '6.4', 'Performativity and Ritual', '6-4-performativity-and-ritual', 13, 'What is a performative utterance? How is telling a story to elders a kind of performance?', '行為遂行的な発話とは何か。長老に物語を語ることは、どんな意味で一種の上演か。'),
        tb('ant', '3.5', 'Modes of Cultural Analysis', '3-5-modes-of-cultural-analysis', 18, 'Which mode of cultural analysis would best explain the Tiv reading of Hamlet? Why?', 'ティブの『ハムレット』の読み方を説明するのに、どの文化分析の方法がいちばん合うか。なぜか。'),
        qp('ant', 6, CT, 15)),
      px: [['Why did Bohannan choose Hamlet, and what happened?', 'She thought its meaning was universal, but the Tiv elders reinterpreted it through their own ideas of marriage, ghosts and witchcraft.', 'Meaning depended on the listeners.'],
        ['Define emic and etic.', 'Emic: the insider’s point of view. Etic: an outsider’s analytical point of view, often used to compare cultures.', 'Both are useful; they answer different questions.'],
        ['Why did the elders approve of the quick marriage?', 'In their society, a man should marry his brother’s widow so that she and her children are cared for.', 'A custom that made sense in their setting.'],
        ['What does "meaning is also in the people who hear it" mean?', 'People understand a story through their own culture, so the same story can mean different things to different audiences.', 'Interpretation is cultural.'],
        ['Give an example of a word, gesture or symbol that means different things in two cultures.', 'For example, the color white is linked with weddings in some places and with mourning in others.', 'Symbols are cultural.'],
        ['How could a teacher use Bohannan’s lesson in a class with students from many countries?', 'Invite each student to share how their culture reads a text, and treat the differences as discoveries, not errors.', 'Diverse readings enrich understanding.']],
      pxj: [['ボハナンはなぜ『ハムレット』を選び、何が起きたか。', '意味は世界共通だと思ったが、ティブの長老たちは、自分たちの結婚・亡霊・魔術の考えで読みかえた。', '意味は聞き手しだいだった。'],
        ['イーミックとエティックを定義する。', 'イーミック：内側の人の見方。エティック：外の人の分析の見方で、文化をくらべるのによく使う。', 'どちらも役立ち、ちがう問いに答える。'],
        ['長老たちが早い結婚に賛成したのはなぜか。', '彼らの社会では、未亡人と子どもが世話されるように、男は兄弟の未亡人と結婚すべきだから。', 'その場では筋の通った習わし。'],
        ['「意味は聞く人の中にもある」とはどういうことか。', '人は自分の文化を通して物語をわかるので、同じ物語でも受け手によって意味が変わる。', '解釈は文化による。'],
        ['2つの文化でちがう意味をもつことば・身ぶり・しるしの例をあげる。', 'たとえば白い色は、結婚式と結びつく場所もあれば、喪と結びつく場所もある。', 'しるしは文化による。'],
        ['多くの国から生徒が来るクラスで、先生はボハナンの教えをどう使えるか。', 'それぞれの生徒に、自分の文化での読み方を話してもらい、ちがいをまちがいではなく発見としてあつかう。', 'さまざまな読み方が理解をゆたかにする。']]
    },
    lan5: {
      w: ['Comparing many societies, Mauss found the same three duties again and again: to give, to receive and to give back.',
        'Giving away wealth at a potlatch brought honor and rank, and created bonds that other families would later return.',
        'A gift creates a pull to give something back, and that back-and-forth builds the relationship.'],
      wj: ['多くの社会をくらべて、モースは同じ3つの義務をくり返し見つけた。あたえる、受けとる、お返しする。',
        'ポトラッチで富を配ると名誉と地位が得られ、ほかの家族がのちにお返しする結びつきができた。',
        '贈り物はお返しをしたい気持ちを生み、そのやりとりが関係を作る。'],
      q: [['Why is refusing a gift often taken as an insult?', 'Accepting a gift accepts a relationship; refusing it rejects the bond the giver offered', ['Gifts are always expensive', 'Refusing a gift is against the law everywhere', 'The giver wants the object back'], 'In Mauss’s view a gift is a social bond, not only an object.'],
        ['In Kai’s office, one coworker always pays for everyone’s coffee and never lets anyone pay him back. After a few months the others feel uneasy around him. What does Mauss’s idea explain?', 'A gift that can never be returned leaves people in debt and makes the relationship unequal and uncomfortable', ['People dislike free coffee', 'Coffee is a bad gift in every culture', 'The coworker is breaking a written company rule'], 'The duty to give back is part of the gift; blocking it creates imbalance.']],
      qj: [['贈り物をことわると、しばしば失礼だと受けとられるのはなぜ？', '贈り物を受けとることは関係を受け入れること。ことわるのは、相手が差し出した結びつきをこばむことになるから', ['贈り物はいつも高いから', '贈り物をことわるのはどこでも法律違反だから', 'あげた人が物を返してほしいから'], 'モースの見方では、贈り物は物だけでなく、社会の結びつき。'],
        ['カイの職場で、ある同僚はいつもみんなのコーヒー代を払い、だれにもお返しをさせません。数か月すると、ほかの人は彼のそばで落ちつかなくなりました。モースの考えで説明できることは？', 'けっしてお返しできない贈り物は人を借りがある状態にし、関係を不平等で居心地の悪いものにする', ['人はただのコーヒーがきらい', 'コーヒーはどの文化でも悪い贈り物', '同僚が会社の書かれた決まりを破っている'], 'お返しの義務は贈り物の一部。それをふさぐと、かたよりが生まれる。']],
      x: [['At Korean weddings, guests give money and the family records each amount in a notebook. What does this practice show, in Mauss’s terms?', 'Gifts create a duty to give back later, and the notebook keeps track of the relationships', ['Weddings are only about money', 'The family plans to sell the notebook', 'Guests give money because it is required by law'], 'Recording gifts makes the duty to return visible.'],
        ['Why did the Canadian ban on potlatches (1885–1951) fail to end them?', 'The potlatch carried deep social meaning, rank and bonds, so people kept it alive in secret', ['It was too expensive to enforce', 'Nobody had ever held one', 'The ban applied only to blankets'], 'A practice that builds relationships and status is hard to erase by law.']],
      xj: [['韓国の結婚式では、客がお金をわたし、家族はそれぞれの金額をノートに書きとめます。モースの用語で、この習わしは何を示す？', '贈り物はのちにお返しする義務を生み、ノートはその関係を記録している', ['結婚式はお金だけの問題', '家族はノートを売るつもり', '法律で決まっているので客はお金をわたす'], '贈り物を書きとめると、お返しの義務が目に見える。'],
        ['カナダのポトラッチの禁止（1885〜1951年）が、ポトラッチを終わらせられなかったのはなぜ？', 'ポトラッチには深い社会の意味・地位・結びつきがあったので、人々は秘密に続けたから', ['取りしまりにお金がかかりすぎたから', 'だれも開いたことがなかったから', '禁止は毛布にだけ当てはまったから'], '関係と地位を作る習わしは、法律ではなかなか消せない。']],
      f: { tr: 'List the gifts you gave and received in the last month, including small ones like snacks, help or a shared meal. Write three sentences: which gift made you feel you should give back, one gift you returned and how, and what these exchanges say about your relationships.',
        trj: 'この1か月であげた・もらった贈り物を書き出す（おやつ、手伝い、いっしょの食事のような小さなものもふくめる）。3文書く：お返しをしなければと感じた贈り物、お返しした贈り物とそのやり方、そのやりとりが自分の関係について何を語るか。',
        tm: 'When my neighbor gave me a box of tangerines from her hometown, I felt I should give something back soon. A week later I brought her some cookies I had baked, and we ended up talking for half an hour. These small exchanges show that we have moved from strangers to neighbors who trust each other.',
        tmj: '近所の人が地元のみかんを1箱くれたとき、早くお返しをしなければと感じた。1週間後、焼いたクッキーを持っていくと、30分も話しこんだ。この小さなやりとりは、知らない人どうしから、信頼し合う近所の人になったことを示している。',
        refs: ['Marcel Mauss, The Gift (Essai sur le don, 1925)', 'Franz Boas, The Social Organization and the Secret Societies of the Kwakiutl Indians (1897)'] },
      ...RD(src('Bronisław Malinowski, Argonauts of the Western Pacific (1922), Chapter VI, section VI "List of Gifts, Payments, and Commercial Transactions", types 1–4', 'マリノフスキー『西太平洋の遠洋航海者』（1922年）6章6節「贈り物・支払い・商取引の一覧」の1〜4（英語）', GB(55822), 30,
          'Malinowski sorts exchanges from "pure gift" to trade. Mauss later used this list. Which types involve a duty to give back, and which do not?', 'マリノフスキーは交換を「純粋な贈り物」から取引までならべる。モースはのちにこの一覧を使った。お返しの義務があるのはどの種類で、ないのはどれか。'),
        tb('ant', '7.1', 'Economies: Two Ways to Study Them', '7-1-economies-two-ways-to-study-them', 6, 'What are the two ways of studying economies? Where does gift exchange fit?', '経済を調べる2つの方法は何か。贈り物の交換はどこに入るか。'),
        tb('ant', '7.6', 'Exchange, Value, and Consumption', '7-6-exchange-value-and-consumption', 19, 'Explain reciprocity and redistribution with one example of each. Which one is the potlatch closer to?', '互酬と再分配を、それぞれ例をつけて説明する。ポトラッチはどちらに近いか。'),
        tb('ant', '13.4', 'Rituals of Transition and Conformity', '13-4-rituals-of-transition-and-conformity', 18, 'How can a feast like the potlatch work as a ritual that marks a change in status?', 'ポトラッチのような祝宴が、地位の変化をしるす儀礼としてはたらくのはなぜか。'),
        qp('ant', 7, CT, 15), qp('ant', 13, CT, 15)),
      px: [['Name Mauss’s three duties of the gift.', 'To give, to receive and to give back.', 'From The Gift (1925).'],
        ['What was a potlatch, and what did a family gain from it?', 'A great feast on the Pacific Northwest coast where a family gave away goods such as blankets and copper plates; it gained honor, rank and bonds.', 'Other families later returned the honor.'],
        ['Why did the Canadian government ban potlatches, and for how long?', 'Officials saw them as wasteful; the ban lasted from 1885 to 1951.', 'People kept them alive in secret.'],
        ['Give two everyday examples of Mauss’s idea from your own culture.', 'For example, wedding money recorded in a notebook, and bringing a box of sweets to coworkers after a trip.', 'Gifts build and measure relationships.'],
        ['What is reciprocity?', 'The exchange of goods or favors between people, with an expectation of giving back over time.', 'A key term in economic anthropology.'],
        ['Explain why a "free" gift is rarely free, in two sentences.', 'A gift creates a bond and a duty to give back. Even when no price is named, the receiver feels a social debt.', 'That pull is what builds relationships.']],
      pxj: [['モースの贈り物の3つの義務をあげる。', 'あたえる、受けとる、お返しする。', '『贈与論』（1925年）から。'],
        ['ポトラッチとは何で、家族はそれで何を得たか。', '北アメリカの太平洋岸北西部の大きな祝宴で、家族が毛布や銅板などを配った。名誉と地位と結びつきを得た。', 'ほかの家族がのちに名誉を返した。'],
        ['カナダ政府はなぜポトラッチを禁止し、それはどれくらい続いたか。', '役人はむだだと見た。禁止は1885年から1951年まで続いた。', '人々は秘密に続けた。'],
        ['自分の文化から、モースの考えの毎日の例を2つあげる。', 'たとえば、ノートに書きとめる結婚式のお祝い金と、旅のあとに同僚へ持っていくお菓子。', '贈り物は関係を作り、はかる。'],
        ['互酬とは何か。', '人と人のあいだの物やお世話のやりとりで、時間をかけてお返しすることが期待されるもの。', '経済人類学のかぎのことば。'],
        ['「ただ」の贈り物がほとんどただでない理由を2文で説明する。', '贈り物は結びつきとお返しの義務を生む。値段がつかなくても、受けとった人は社会的な借りを感じる。', 'その引っぱる力が関係を作る。']]
    },
    lan6: {
      w: ['Oxen pulled the plows, cows gave milk, and dung became free fuel and fertilizer, so a living animal was worth more than its meat.',
        'Many scholars stress that the cow’s sacred meaning is real and important in its own right, not just a cover for practical reasons.',
        'A food custom can carry meaning and practical wisdom at the same time, so it is worth asking about both.'],
      wj: ['雄牛はすきを引き、雌牛は乳を出し、ふんはただの燃料と肥料になった。だから生きた牛は、その肉より価値があった。',
        '多くの学者は、牛の聖なる意味はそれ自体で本物で大事であり、実用の理由をかくすものではないと強調する。',
        '食べ物の習わしは、意味と実用の知恵を同時にもちうる。だから両方をたずねる価値がある。'],
      q: [['Why might a strong rule against killing cattle help farm families survive a hard year?', 'A family that ate its cow might be unable to plow the next year, so the rule protected the means of future farming', ['Cattle meat was poisonous', 'The rule made cows grow faster', 'Farm families had no other food at all'], 'Harris asked what a custom does in its environment over the long run.'],
        ['In a dry region, people traditionally avoid raising and eating an animal that needs a lot of water. A visitor calls the rule "pure superstition". Which approach would Harris take?', 'Ask what the rule does in that environment, such as saving scarce water, and also learn what it means to people', ['Agree that it is only superstition', 'Tell people to start eating the animal at once', 'Ignore the environment and study only the words of the rule'], 'Harris’s cultural ecology looks at the environment; a full answer also includes meaning.']],
      qj: [['牛を殺すことを強く禁じる決まりが、農家が苦しい年を生きのびるのに役立ちうるのはなぜ？', '牛を食べた家族は次の年にたがやせなくなるかもしれないので、決まりがこれからの農業の手段を守ったから', ['牛の肉には毒があったから', '決まりで牛が速く育ったから', '農家にはほかに食べ物がまったくなかったから'], 'ハリスは、習わしが長い目でその環境で何をしているかをたずねた。'],
        ['かわいた地方で、人々は昔から、たくさんの水が要る動物を育てて食べるのをさけています。旅行者は「ただの迷信だ」と言います。ハリスならどう考える？', 'その環境で決まりが何をしているか（少ない水を守るなど）をたずね、人々にとっての意味も学ぶ', ['ただの迷信だと賛成する', 'すぐにその動物を食べるよう言う', '環境を無視して決まりのことばだけを調べる'], 'ハリスの文化生態学は環境を見る。十分な答えには意味もふくまれる。']],
      x: [['Many Koreans eat seaweed soup on birthdays, a dish that mothers traditionally eat after giving birth. Which question looks at both sides of this custom?', 'What does it mean to people, such as honoring mothers, and what practical use did it have, such as nutrition after childbirth?', ['How much does seaweed cost?', 'Who first sold seaweed in stores?', 'Is seaweed soup popular abroad?'], 'The lecture’s lesson: food customs often carry both meaning and practical wisdom.'],
        ['What criticism of Harris do many scholars make?', 'He paid too little attention to the real sacred meaning that people give the cow', ['He studied only cities', 'He said cows should be eaten', 'He never visited India'], 'A practical explanation can miss what a custom means to the people who keep it.']],
      xj: [['多くの韓国人は誕生日にわかめスープを食べます。これは昔から母親が出産のあとに食べる料理です。この習わしの両面を見る問いは？', '人々にとってどんな意味があるか（母をうやまうなど）、どんな実用があったか（出産後の栄養など）', ['わかめはいくらか', 'だれが最初に店でわかめを売ったか', 'わかめスープは外国で人気か'], '講の教え：食べ物の習わしは、意味と実用の知恵の両方をもつことが多い。'],
        ['多くの学者がハリスにする批判は？', '人々が牛にあたえる本物の聖なる意味に、注意をはらわなさすぎた', ['都市しか調べなかった', '牛を食べるべきだと言った', 'インドに行ったことがなかった'], '実用の説明は、その習わしを守る人にとっての意味を見落とすことがある。']],
      f: { tr: 'Choose a food rule or custom you know well (a holiday dish, a food you avoid, a rule about eating together). Write three sentences: what it means to people, one practical effect it may have or had, and which explanation feels stronger to you and why.',
        trj: 'よく知っている食べ物の決まりか習わしを1つ選ぶ（行事の料理、さける食べ物、いっしょに食べる決まり）。3文書く：人々にとっての意味、それがもつ（もった）実用の効果を1つ、どちらの説明が強く感じられるかとその理由。',
        tm: 'On New Year’s Day my family eats rice-cake soup, which means growing one year older and starting the year clean and bright. A practical effect is that the rice cakes keep well in winter and make a warm, filling meal when many relatives gather. For me the meaning feels stronger, because we would never replace it with another filling dish, even if it were cheaper.',
        tmj: '正月にわが家はトック（もちのスープ）を食べる。1つ年をとり、きれいで明るく年を始めるという意味がある。実用の効果は、もちが冬に日持ちし、親せきが集まるときに温かくおなかにたまる食事になること。わたしには意味のほうが強く感じられる。もっと安くても、ほかのおなかにたまる料理には代えないから。',
        refs: ['Marvin Harris, "The Cultural Ecology of India’s Sacred Cattle", Current Anthropology 7(1) (1966)', 'Mary Douglas, Purity and Danger (1966)'] },
      ...RD(src('The Bible (King James Version), Leviticus, Chapter 11 (Wikisource)', '聖書（欽定訳）レビ記11章（ウィキソース。英語）', 'https://en.wikisource.org/wiki/Bible_(King_James)/Leviticus', 10,
          'Read the rules about which animals may be eaten. Write one practical explanation and one meaning-based explanation that someone might give. Which seems more convincing to you?', 'どの動物を食べてよいかの決まりを読む。考えられる実用の説明と、意味からの説明を1つずつ書く。どちらが説得力があると思うか。'),
        src('World Health Organization, "Household air pollution" (fact sheet)', '世界保健機関「家庭の空気汚染」（ファクトシート。英語）', 'https://www.who.int/news-room/fact-sheets/detail/household-air-pollution-and-health', 10,
          'The fact sheet lists dung among household fuels. What health costs come with burning it? How does this add to Harris’s idea of dung as "free" fuel?', 'ファクトシートは、家庭の燃料の中にふんをあげている。それを燃やすと健康にどんな代償があるか。これは、ふんを「ただの」燃料とするハリスの考えに何を足すか。'),
        tb('ant', '14.2', 'A Biocultural Approach to Food', '14-2-a-biocultural-approach-to-food', 20, 'What does "biocultural" mean? Give one food custom that has both a biological and a cultural side.', '「生物文化的」とは何か。生物の面と文化の面の両方をもつ食べ物の習わしを1つあげる。'),
        tb('ant', '14.3', 'Food and Cultural Identity', '14-3-food-and-cultural-identity', 21, 'How do food rules mark who belongs to a group? Give an example from the section and one from your life.', '食べ物の決まりは、だれが集団に属するかをどうしるすか。節の例と自分の例を1つずつ。'),
        tb('ant', '18.3', 'Symbolism and Meaning of Animals', '18-3-symbolism-and-meaning-of-animals', 16, 'Why do some animals become sacred or forbidden in a culture? Use the section’s examples.', 'ある文化で、動物が聖なるものや禁じられたものになるのはなぜか。節の例を使う。'),
        qp('ant', 14, CT, 15), qp('ant', 18, CT, 15)),
      px: [['Give Harris’s three practical reasons why cattle were worth more alive.', 'Oxen pulled plows; cows gave milk; dung was free fuel and fertilizer.', 'A living cow kept giving.'],
        ['What does cultural ecology ask about a custom?', 'What the custom does in a particular environment, especially how it helps people survive there.', 'Harris’s approach.'],
        ['What do many critics of Harris stress?', 'That the cow’s sacred meaning is real and important in its own right.', 'Meaning is not only a cover for practical reasons.'],
        ['Name one cost of burning dung for cooking that a full picture should include.', 'Smoke indoors harms health, especially for women and children who cook and stay near the fire.', 'Practical benefits can come with costs.'],
        ['What does "biocultural" mean in the study of food?', 'Looking at food through both biology (nutrition, environment) and culture (meaning, identity).', 'Food rules usually have both sides.'],
        ['Write two questions you would ask about any food taboo.', 'What does it mean to the people who keep it? What does it do in their environment and economy?', 'Ask about both meaning and function.']],
      pxj: [['牛が生きているほうが価値があった、ハリスの3つの実用の理由をあげる。', '雄牛はすきを引いた。雌牛は乳を出した。ふんはただの燃料と肥料になった。', '生きた牛は与え続けた。'],
        ['文化生態学は習わしについて何をたずねるか。', 'ある環境でその習わしが何をしているか。特に、そこで人が生きのびるのをどう助けているか。', 'ハリスの方法。'],
        ['ハリスを批判する多くの人は何を強調するか。', '牛の聖なる意味は、それ自体で本物で大事だということ。', '意味は、実用の理由をかくすものだけではない。'],
        ['料理にふんを燃やすことの代償で、全体の絵にふくめるべきものを1つあげる。', '家の中のけむりは健康を害する。特に料理をして火の近くにいる女性と子どもに。', '実用の利点には代償がともなうことがある。'],
        ['食べ物の研究での「生物文化的」とは何か。', '食べ物を、生物（栄養・環境）と文化（意味・アイデンティティ）の両方から見ること。', '食べ物の決まりはたいてい両面をもつ。'],
        ['どんな食べ物のタブーにもたずねたい問いを2つ書く。', 'それを守る人にとってどんな意味があるか。その環境と経済の中で何をしているか。', '意味とはたらきの両方をたずねる。']]
    },
    lan7: {
      w: ['In a walking marriage the man lives in his mother’s household and visits his partner at night, walking home in the morning.',
        'Children are raised in their mother’s household, so her brothers are the main male figures in their lives.',
        'Families have been organized in many ways; the married couple under one roof is only one of them.'],
      wj: ['通い婚では、男性は母の家に住み、夜に相手をたずね、朝に歩いて帰る。',
        '子どもは母の家で育つので、母の兄弟が子どもの人生のおもな男性になる。',
        '家族はさまざまに組み立てられてきた。夫婦が1つ屋根の下に住むのは、その1つにすぎない。'],
      q: [['Why do household membership and property pass through women in Mosuo families?', 'The system is matrilineal: kinship is traced through the mother’s line, so children belong to their mother’s household', ['A law requires all families in China to do this', 'Men are not allowed to own anything anywhere', 'It is a new rule made for tourists'], 'Matrilineal descent decides group membership and inheritance through mothers.'],
        ['A housing form in Kai’s city has boxes only for "husband", "wife" and "children". A Mosuo family that moved to the city cannot fill it in correctly. What does this show?', 'Rules built on one family model can leave out real families organized in other ways', ['The Mosuo family must be lying', 'Forms never matter', 'Only one kind of family is legal'], 'Kinship varies, and institutions that assume one form can exclude others.']],
      qj: [['モソの家族で、家の一員であることと財産が女性を通して伝わるのはなぜ？', '母系制で、親族は母の筋でたどるので、子どもは母の家に属するから', ['中国のすべての家族にそうさせる法律があるから', '男性はどこでも何も持てないから', '観光客のために作った新しい決まりだから'], '母系の出自は、集団の一員であることと相続を、母を通して決める。'],
        ['カイの市の住まいの書類には「夫」「妻」「子ども」の欄しかありません。都市に引っこしてきたモソの家族は、正しく書けません。これは何を示す？', '1つの家族の形にもとづいた決まりは、ほかの形で組み立てられた本当の家族をのけ者にしうる', ['モソの家族はうそをついているにちがいない', '書類はまったく関係ない', '1種類の家族だけが合法'], '親族はさまざま。1つの形を前提にした制度は、ほかの形をしめ出しうる。']],
      x: [['Which of these is a matrilineal rule?', 'A child inherits land from the mother’s family and belongs to the mother’s clan', ['A child takes the father’s surname and inherits from him', 'Property is divided equally by a court', 'Only the oldest son inherits'], 'Matrilineal means tracing descent and inheritance through the mother’s line.'],
        ['Media often call the Mosuo a "kingdom of women". What caution does the lecture give?', 'The image is often exaggerated, and Mosuo life is changing quickly with tourism and modern work', ['The Mosuo do not exist', 'Women have no role among the Mosuo', 'The image is perfectly accurate'], 'Good anthropology avoids exotic stereotypes and notices change.']],
      xj: [['母系の決まりにあたるのは？', '子どもは母の家族から土地を受けつぎ、母の一族に属する', ['子どもは父の名字を名のり、父から受けつぐ', '財産は裁判所が等しく分ける', '長男だけが受けつぐ'], '母系とは、出自と相続を母の筋でたどること。'],
        ['メディアはモソをよく「女の王国」と呼びます。講はどんな注意をする？', 'そのイメージはおおげさなことが多く、モソの暮らしは観光と今の仕事で急に変わっている', ['モソは存在しない', 'モソでは女性に役割がない', 'そのイメージは完全に正確'], 'よい人類学は、めずらしがる決めつけをさけ、変化に気づく。']],
      f: { tr: 'Draw a simple kinship chart of your family with at least three generations. Write three sentences: who lived in your household while you grew up, who besides your parents helped raise you, and one way your family differs from the "standard" model.',
        trj: '3世代以上の家族の親族図をかんたんにかく。3文書く：育つあいだ同じ家に住んでいたのはだれか、親のほかに育ててくれたのはだれか、自分の家族が「ふつう」の形とちがう点を1つ。',
        tm: 'While I grew up, my household had my parents, my younger brother and my grandmother on my mother’s side. Besides my parents, my grandmother and my mother’s younger sister, who lived nearby, raised me on weekdays while my parents worked. Our family differs from the standard model because my mother’s side, not my father’s, was the center of daily life.',
        tmj: '育つあいだ、家には両親と弟と母方の祖母がいた。親のほかに、祖母と近くに住む母の妹が、両親が働く平日にわたしを育ててくれた。ふつうの形とちがうのは、父方ではなく母方が毎日の暮らしの中心だったこと。',
        refs: ['Cai Hua, A Society without Fathers or Husbands: The Na of China (2001)', 'Lewis Henry Morgan, Ancient Society (1877)'] },
      ...RD(src('Lewis Henry Morgan, Ancient Society (1877), Part III, Chapter I "The Ancient Family", first half', 'ルイス・ヘンリー・モーガン『古代社会』（1877年）3部1章「古代の家族」前半（英語）', GB(45950), 25,
          'Morgan arranged family forms in a ladder from "savagery" to "civilization". Which part of his work is still useful (the careful study of kinship terms), and which part do anthropologists now reject?', 'モーガンは家族の形を「野蛮」から「文明」へのはしごにならべた。今も役立つ部分（親族名称のていねいな研究）と、今の人類学者がしりぞける部分はどれか。'),
        src('E. Xiao, J. Jin, Z. Hong and J. Zhang, "The Relationship Between Children and Their Maternal Uncles: A Unique Parenting Mode in Mosuo Culture", Frontiers in Psychology (2022), Introduction and Discussion', 'シャオら「子どもと母方のおじの関係：モソ文化の独特な子育て」（2022年）序論と考察（英語）', PMC(9164126), 25,
          'What did the study find about Mosuo children’s attachment to their maternal uncles compared with Han children? What does this add to the lecture?', 'モソの子どもの母方のおじへの愛着について、漢族の子どもとくらべて何がわかったか。これは講に何を足すか。'),
        tb('ant', '11.1', 'What Is Kinship?', '11-1-what-is-kinship', 8, 'Why do anthropologists say kinship is cultural, not only biological?', '人類学者が、親族は生物だけでなく文化だと言うのはなぜか。'),
        tb('ant', '11.2', 'Defining Family and Household', '11-2-defining-family-and-household', 18, 'What is the difference between a family and a household? Describe a Mosuo household with these terms.', '家族と世帯のちがいは何か。この用語でモソの世帯を説明する。'),
        tb('ant', '11.3', 'Reckoning Kinship across Cultures', '11-3-reckoning-kinship-across-cultures', 16, 'Explain matrilineal, patrilineal and bilateral descent with an example of each.', '母系・父系・双系の出自を、それぞれ例をつけて説明する。'),
        tb('ant', '11.4', 'Marriage and Families across Cultures', '11-4-marriage-and-families-across-cultures', 27, 'List three forms of marriage described in the section. Where does the walking marriage fit?', '節にある結婚の形を3つあげる。通い婚はどこに入るか。'),
        qp('ant', 11, CT, 15)),
      px: [['What is a walking marriage?', 'A Mosuo arrangement in which a man visits his partner at night and returns to his mother’s household in the morning; the couple does not live together.', 'Children stay with their mother’s household.'],
        ['Define matrilineal descent.', 'Tracing kinship, group membership and inheritance through the mother’s line.', 'Mosuo property passes down through women.'],
        ['Who are the main male figures for Mosuo children?', 'Their mother’s brothers, who live in the same household.', 'Fathers live in their own mothers’ households.'],
        ['What is the difference between a family and a household?', 'A family is a group linked by kinship; a household is a group that lives together and shares daily life, which may or may not be a family.', 'Mosuo households are built around the mother’s line.'],
        ['Why is "the natural family" a misleading idea?', 'Humans have organized kinship in many ways, so no single form is natural to all people.', 'The married couple under one roof is one form among many.'],
        ['Name two changes affecting Mosuo life today.', 'Tourism around Lugu Lake and young people moving to cities for modern work.', 'Cultures change; images in the media often lag behind.']],
      pxj: [['通い婚とは何か。', 'モソのしくみで、男性は夜に相手をたずね、朝に母の家に帰る。夫婦はいっしょに住まない。', '子どもは母の家にとどまる。'],
        ['母系の出自を定義する。', '親族・集団の一員であること・相続を、母の筋でたどること。', 'モソの財産は女性を通して伝わる。'],
        ['モソの子どもにとっての、おもな男性はだれか。', '同じ家に住む母の兄弟。', '父は自分の母の家に住んでいる。'],
        ['家族と世帯のちがいは何か。', '家族は親族でつながった集団。世帯はいっしょに住み毎日の暮らしを分け合う集団で、家族であることもないこともある。', 'モソの世帯は母の筋を中心に作られる。'],
        ['「自然な家族」という考えが誤解をまねくのはなぜか。', '人は親族をさまざまに組み立ててきたので、すべての人に自然な1つの形はない。', '夫婦が1つ屋根の下に住むのは多くの形の1つ。'],
        ['今のモソの暮らしに影響している変化を2つあげる。', '瀘沽湖（ルグ湖）のまわりの観光と、今の仕事のために都市へ移る若者。', '文化は変わる。メディアのイメージは追いつかないことが多い。']]
    },
    lan8: {
      w: ['In Hall’s zones, the personal zone, up to about 1.2 meters, is the distance for friends.',
        'In polychronic cultures relationships come before the clock, so a meeting starts when everyone has arrived.',
        'The partner company may follow a polychronic style of time, so lateness there may not mean disrespect.'],
      wj: ['ホールの区分では、約1.2メートルまでの個人の距離が友だちとの距離。',
        'ポリクロニックな文化では、関係が時計より先なので、会議はみんながそろったときに始まる。',
        '相手の会社はポリクロニックな時間の使い方かもしれないので、そこではおくれが失礼を意味しないかもしれない。'],
      q: [['Why can someone feel pushed or ignored even when nobody says a word?', 'Distance itself sends a message, and a distance that is wrong for your culture feels like a statement', ['Because people always speak too quietly', 'Because space has no meaning at all', 'Because only words carry messages'], 'Hall’s point: space and time are a silent language.'],
        ['Jun leads a video meeting with partners from two countries. One group logs in early and wants to start exactly on time; the other joins later after greeting colleagues. Which plan fits Hall’s ideas best?', 'Agree openly on the start time and keep a short social time at the beginning, so both styles are respected', ['Remove anyone who joins late', 'Never set a start time', 'Tell the early group that they are rude'], 'Naming the silent rules and making room for both reduces misunderstanding.']],
      qj: [['だれも何も言わないのに、おされている・無視されていると感じることがあるのはなぜ？', '距離そのものがメッセージを送り、自分の文化に合わない距離は、何かを言われたように感じるから', ['人はいつも小さすぎる声で話すから', '空間にはまったく意味がないから', 'メッセージを運ぶのはことばだけだから'], 'ホールの要点：空間と時間は声なきことば。'],
        ['ジュンは2つの国の相手とのビデオ会議を進めます。一方は早く入って時間ちょうどに始めたいと思い、もう一方は同僚にあいさつしてからおくれて入ります。ホールの考えにいちばん合う計画は？', '始まりの時間をはっきり決め、はじめに短い雑談の時間をとって、両方のやり方を大事にする', ['おくれて入る人を外す', '始まりの時間をけっして決めない', '早いグループに失礼だと言う'], '声なき決まりをことばにし、両方の場所を作ると誤解がへる。']],
      x: [['A salesperson keeps stepping closer, and the customer keeps stepping back, until they have crossed the whole shop. What is most likely happening?', 'They have different expectations of personal distance, so each step sends an unintended message', ['The customer wants to leave without buying', 'The salesperson is trying to block the door', 'Both are playing a game'], 'Mismatched spatial norms create silent misunderstanding.'],
        ['Which describes a monochronic way of working?', 'Keeping to a fixed schedule, doing one task at a time, and seeing lateness as rude', ['Handling many tasks at once and letting meetings start when everyone arrives', 'Never using a calendar', 'Putting relationships before every deadline'], 'Monochronic time treats the schedule as the main structure.']],
      xj: [['店員が近づき、客が下がり、それをくり返して店のはしからはしまで動いてしまいました。いちばんありそうなことは？', '個人の距離への期待がちがうので、一歩ずつが思わぬメッセージを送っている', ['客は何も買わずに出たい', '店員がドアをふさごうとしている', '2人は遊んでいる'], '空間の規範が合わないと、声なき誤解が生まれる。'],
        ['モノクロニックな働き方を表すのは？', '決まった予定を守り、1度に1つの仕事をし、おくれは失礼と見る', ['同時に多くの仕事をし、みんながそろったら会議を始める', 'カレンダーをけっして使わない', 'どの締め切りよりも関係を先にする'], 'モノクロニックな時間は、予定をおもな骨組みとしてあつかう。']],
      f: { tr: 'For one day, notice distance and time around you. Write three sentences: how close people stood in one place you visited, one moment when someone was early or late and how others reacted, and whether your own style is more monochronic or polychronic.',
        trj: '1日、まわりの距離と時間に気をつける。3文書く：行った場所で人がどれくらい近くに立っていたか、だれかが早かったりおくれたりした場面とまわりの反応、自分のやり方はモノクロニックとポリクロニックのどちらに近いか。',
        tm: 'In the elevator at work, people stood about half a meter apart and stared at the floor numbers to avoid eye contact. A colleague came to our meeting five minutes late, and my manager pointedly looked at the clock while others joked to ease the moment. My own style is mostly monochronic at work, but with family I am polychronic: dinner starts when everyone has arrived.',
        tmj: '職場のエレベーターでは、人は50センチほどはなれて立ち、目が合わないよう階の数字を見つめていた。同僚が会議に5分おくれて来ると、部長はわざと時計を見て、ほかの人は冗談で場をやわらげた。わたしは職場ではほぼモノクロニックだが、家族とはポリクロニック。夕食はみんながそろったら始まる。',
        refs: ['Edward T. Hall, The Silent Language (1959)', 'Edward T. Hall, The Hidden Dimension (1966)'] },
      ...RD(src('Benjamin Franklin, Autobiography (written 1771–1790), the part on the thirteen virtues, from "It was about this time I conceived the bold and arduous project" to the end of his struggle with Order, including his daily "scheme of employment"', 'ベンジャミン・フランクリン『自伝』（1771〜1790年に書かれた）13の徳の部分。「このころ、わたしは大胆でむずかしい計画を思いついた」から、「秩序」に苦しむところまで。一日の「時間の割りふり表」をふくむ（英語）', GB(20203), 23,
          'Franklin wanted "every part of my business" to "have its allotted time." Is his daily scheme monochronic or polychronic in Hall’s terms? Find one place where real life (people, visitors) broke his schedule, and say what that shows.',
          'フランクリンは「仕事のどの部分にも、わりあてた時間を」と望んだ。かれの一日の表は、ホールのことばでモノクロニックかポリクロニックか。現実の暮らし（人や客）が予定をくずした所を1つ見つけ、それが何を示すかを書く。'),
        tb('soc', '3.1', 'What Is Culture?', '3-1-what-is-culture', 23, 'The section discusses personal space and nonverbal behavior. Give two examples of how they differ across cultures.', '節は、個人の空間と、ことば以外のふるまいをあつかう。文化によってちがう例を2つあげる。'),
        tb('soc', '3.2', 'Elements of Culture', '3-2-elements-of-culture', 27, 'How are rules about time and space part of a culture’s norms? Give one example of each.', '時間と空間についての決まりは、文化の規範のどんな一部か。それぞれ例を1つ。'),
        tb('ant', '3.3', 'The Elements of Culture', '3-3-the-elements-of-culture', 21, 'Which elements of culture in the section help explain why lateness can mean different things in different places?', '節の文化の要素のうち、おくれが場所によってちがう意味をもつ理由を説明するのに役立つのはどれか。'),
        tb('ant', '6.1', 'The Emergence and Development of Language', '6-1-the-emergence-and-development-of-language', 24, 'Besides words, what other systems do humans use to communicate? Connect one of them to Hall’s silent language.', 'ことばのほかに、人はどんなしくみで伝え合うか。その1つをホールの声なきことばと結びつける。'),
        qp('soc', 3, 'short-answer', 10), qp('soc', 3, 'section-quiz', 10)),
      px: [['Name Hall’s four distance zones in order.', 'Intimate (closer than about 45 cm), personal (up to about 1.2 m), social, and public.', 'Based on his research on Americans.'],
        ['Explain monochronic and polychronic time.', 'Monochronic: one thing at a time, fixed schedules, lateness is rude. Polychronic: many things at once, relationships come before the clock.', 'Neither is better.'],
        ['Why did Hall call these patterns a "silent language"?', 'They send messages without words, and people rarely notice them until someone breaks them.', 'Many misunderstandings come from them.'],
        ['Give one workplace misunderstanding that could come from different time styles.', 'For example, a manager reads a partner’s late start as disrespect, while the partner sees chatting first as building trust.', 'Each side follows a different silent rule.'],
        ['How does personal distance change with the relationship in your own culture?', 'For example, friends stand close and may touch arms, while people stand farther from a new boss.', 'Distance marks relationships.'],
        ['Write one rule you could suggest for an international team to avoid time misunderstandings.', 'For example: "Meetings start on time, but the first five minutes are for greetings and small talk."', 'Making silent rules explicit helps.']],
      pxj: [['ホールの4つの距離の区分を順にあげる。', '親密な距離（約45センチより近い）、個人の距離（約1.2メートルまで）、社会の距離、公の距離。', 'アメリカ人についての研究にもとづく。'],
        ['モノクロニックとポリクロニックな時間を説明する。', 'モノクロニック：1度に1つ、決まった予定、おくれは失礼。ポリクロニック：同時に多くのこと、関係が時計より先。', 'どちらがよいわけでもない。'],
        ['ホールが、これらのパターンを「声なきことば」と呼んだのはなぜか。', 'ことばなしにメッセージを送り、だれかが破るまで人はめったに気づかないから。', '多くの誤解はここから生まれる。'],
        ['時間の使い方のちがいから生まれうる職場の誤解を1つあげる。', 'たとえば、部長は相手のおそい始まりを失礼と読み、相手は先に雑談することを信頼づくりと見ている。', 'それぞれがちがう声なき決まりにしたがっている。'],
        ['自分の文化で、個人の距離は関係によってどう変わるか。', 'たとえば、友だちとは近くに立ち、うでにふれることもあるが、新しい上司からははなれて立つ。', '距離は関係をしるす。'],
        ['国際的なチームに、時間の誤解をさけるためにすすめたい決まりを1つ書く。', 'たとえば「会議は時間どおりに始めるが、最初の5分はあいさつと雑談の時間」。', '声なき決まりをはっきりさせると助かる。']]
    },
    lan9: {
      w: ['Older men made and owned the stone axes, and women and children had to borrow them, which reminded everyone who held authority.',
        'Sharp warned that a new technology also changes relationships and authority, not only work.',
        'An app that lets workers skip their manager changes who depends on whom, so its effect on relationships needs thought before launch.'],
      wj: ['石の斧は年長の男性が作り、持っていた。女性と子どもは借りなければならず、それがだれに権威があるかをみんなに思い出させた。',
        'シャープは、新しい技術は仕事だけでなく、関係と権威も変えると警告した。',
        '部長を通さずにすませられるアプリは、だれがだれにたよるかを変える。だから出す前に、関係への影響を考える必要がある。'],
      q: [['Why did steel axes, though better tools, leave many Yir Yoront people confused about their place?', 'The old stories and rules about who owned axes no longer matched daily life once anyone could get one', ['Steel axes were too heavy to use', 'The missionaries took the axes back', 'People forgot how to cut wood'], 'When a tool that carried authority becomes common, the order built around it breaks.'],
        ['A village receives free smartphones for every teenager. Within a year, elders who used to be the main source of news and advice are asked much less. Which lesson from Sharp applies?', 'A new technology can shift authority and change who depends on whom', ['Phones have no effect on relationships', 'Elders never had any authority', 'The village should ban all tools'], 'Like the steel axes, phones changed the paths along which knowledge and respect flowed.']],
      qj: [['鉄の斧はよりよい道具なのに、多くのイル・ヨロントの人が自分の立場にとまどったのはなぜ？', 'だれでも斧を手に入れられるようになり、だれが斧を持つかについての昔の話と決まりが、毎日の暮らしに合わなくなったから', ['鉄の斧が重すぎて使えなかったから', '宣教師が斧を取りもどしたから', '人々が木の切り方を忘れたから'], '権威をになっていた道具がありふれると、そのまわりの秩序がこわれる。'],
        ['ある村で、10代の全員に無料のスマートフォンがくばられました。1年のうちに、それまでニュースと助言のおもな源だった長老たちは、あまりたずねられなくなりました。シャープのどの教えが当てはまる？', '新しい技術は権威を動かし、だれがだれにたよるかを変えうる', ['電話は関係に何の影響もない', '長老にはもともと権威がなかった', '村はすべての道具を禁止すべき'], '鉄の斧と同じく、電話は知識と尊敬が流れる道すじを変えた。']],
      x: [['A company introduces an AI tool that lets junior staff draft reports without help from senior staff. Which question would Sharp most want the company to ask?', 'How will this change mentoring, authority and relationships between junior and senior staff?', ['How fast can the tool type?', 'Which color should the tool’s icon be?', 'How many reports can be printed per day?'], 'Sharp’s lesson: ask what a tool does to relationships, not only to work.'],
        ['Why did the Yir Yoront trade festivals fade after steel axes arrived?', 'People no longer needed the long trade trips for stone, so the gatherings around them lost their purpose', ['A law banned the festivals', 'The festivals moved to the city', 'Steel axes made people dislike music'], 'A technology can remove the occasions that held social life together.']],
      xj: [['ある会社が、若手が先輩の助けなしに報告書の下書きを作れる AI の道具を入れます。シャープなら、会社にいちばん何を問ってほしい？', 'これは、若手と先輩の指導・権威・関係をどう変えるか', ['道具はどれだけ速く打てるか', '道具のアイコンは何色がよいか', '1日に報告書を何枚印刷できるか'], 'シャープの教え：道具が仕事だけでなく、関係に何をするかを問う。'],
        ['鉄の斧が来たあと、イル・ヨロントの交易の祭りがすたれたのはなぜ？', '石を求める長い交易の旅が要らなくなり、そのまわりの集まりが目的を失ったから', ['法律が祭りを禁止したから', '祭りが都市に移ったから', '鉄の斧で人々が音楽をきらいになったから'], '技術は、社会の暮らしをまとめていた機会をなくすことがある。']],
      f: { tr: 'Choose a technology that entered your family or workplace in the last ten years (a group chat, a delivery app, a smart speaker). Write three sentences: what work it made easier, how it changed who depends on whom, and one relationship it strengthened or weakened.',
        trj: 'この10年で家族か職場に入った技術を1つ選ぶ（グループチャット、配達アプリ、スマートスピーカー）。3文書く：どんな仕事が楽になったか、だれがだれにたよるかをどう変えたか、強めた・弱めた関係を1つ。',
        tm: 'Our family group chat made it easy to share news and plan visits without phone calls. My grandmother used to be the one everyone called to learn family news, but now the news goes straight to everyone at once. It strengthened contact between cousins, but weakened my grandmother’s role as the center of the family.',
        tmj: '家族のグループチャットで、電話をしなくてもニュースを分け合い、会う計画を立てやすくなった。前は、家族のニュースを知りたいときみんなが祖母に電話していたが、今はニュースが一度に全員にとどく。いとこどうしの連絡は強まったが、家族の中心としての祖母の役割は弱まった。',
        refs: ['Lauriston Sharp, "Steel Axes for Stone-Age Australians", Human Organization 11(2) (1952)', 'Edward B. Tylor, Anthropology (1881)'] },
      ...RD(src('Edward B. Tylor, Anthropology: An Introduction to the Study of Man and Civilization (1881), Chapter VIII "Arts of Life", first half', 'エドワード・B・タイラー『人類学：人と文明の研究への入門』（1881年）8章「暮らしのわざ」前半（英語）', GB(71233), 25,
          'Tylor presents the move from stone to metal tools as a ladder of progress. What does Sharp’s study add that Tylor leaves out?', 'タイラーは、石から金属の道具への移りかわりを進歩のはしごとして示す。シャープの研究は、タイラーが書いていない何を足すか。'),
        tb('ant', '7.7', 'Industrialism and Postmodernity', '7-7-industrialism-and-postmodernity', 32, 'How did industrial technology change work and family life? Give one example from the section.', '工業の技術は仕事と家族の暮らしをどう変えたか。節から例を1つ。'),
        tb('ant', '19.2', 'Colonization and Anthropology', '19-2-colonization-and-anthropology', 19, 'How did missionaries and colonial officials change Indigenous societies? Where does the steel axe story fit?', '宣教師と植民地の役人は先住民の社会をどう変えたか。鉄の斧の話はどこに入るか。'),
        tb('ant', '20.1', 'Our Challenging World Today', '20-1-our-challenging-world-today', 14, 'Pick one challenge in the section. How could a new technology help with it, and what relationships might it change?', '節の課題を1つ選ぶ。新しい技術はそれにどう役立ち、どんな関係を変えうるか。'),
        qp('ant', 19, CT, 15)),
      px: [['Who owned the stone axes among the Yir Yoront, and why did it matter?', 'Older men; others had to borrow them, which marked who held authority.', 'The tool carried social order.'],
        ['What happened when missionaries handed out steel axes?', 'Women and young men no longer needed older men; trade routes and festivals faded; old stories no longer matched life.', 'Sharp described it in 1952.'],
        ['State Sharp’s main warning in one sentence.', 'A technology is never only a tool: it changes who depends on whom.', 'Planners should ask about relationships.'],
        ['How did Tylor’s view of tools differ from Sharp’s?', 'Tylor saw a ladder of progress from stone to metal; Sharp showed the social costs of a sudden change.', 'Better tools are not always better for a society.'],
        ['Give one modern example of a technology changing authority in a family or workplace.', 'For example, children teaching parents how to use apps, which reverses who teaches whom.', 'Authority can flow in new directions.'],
        ['List two questions to ask before introducing a new tool in a group.', 'Who will depend on whom after it arrives? Which gatherings or roles might disappear?', 'Sharp’s questions, applied today.']],
      pxj: [['イル・ヨロントで石の斧を持っていたのはだれで、なぜそれが大事だったか。', '年長の男性。ほかの人は借りねばならず、それがだれに権威があるかをしるした。', '道具が社会の秩序をになっていた。'],
        ['宣教師が鉄の斧をくばると何が起きたか。', '女性と若い男性は年長の男性にたよらなくなり、交易の道と祭りがすたれ、昔の話が暮らしに合わなくなった。', 'シャープが1952年に描いた。'],
        ['シャープのおもな警告を1文で書く。', '技術はけっしてただの道具ではない。だれがだれにたよるかを変える。', '計画する人は関係についてたずねるべき。'],
        ['タイラーの道具の見方は、シャープとどうちがったか。', 'タイラーは石から金属への進歩のはしごを見た。シャープは急な変化の社会的な代償を示した。', 'よりよい道具が、社会にとっていつもよいとはかぎらない。'],
        ['技術が家族か職場の権威を変えた、今の例を1つあげる。', 'たとえば、子どもが親にアプリの使い方を教え、だれがだれに教えるかが逆になる。', '権威は新しい向きに流れうる。'],
        ['グループに新しい道具を入れる前にたずねたい問いを2つあげる。', '来たあと、だれがだれにたよるか。どの集まりや役割が消えるかもしれないか。', 'シャープの問いを今に当てはめる。']]
    },
    lan10: {
      w: ['In Hong Kong, students turned the restaurants into study rooms and stayed for hours.',
        'Watson called the process of giving global things local meanings localization.',
        'Using a global chain as a study room is a local use given to a global brand: localization.'],
      wj: ['香港では、学生がレストランを勉強部屋にして、何時間もいた。',
        'ワトソンは、世界的なものに地元の意味をあたえる動きをローカル化と呼んだ。',
        '世界的なチェーンを勉強部屋に使うのは、世界的なブランドにあたえた地元の使い方。ローカル化。'],
      q: [['Why did a restaurant that meant "fast food" in America often become a "slow" place in East Asia?', 'Customers used it in their own ways, for meeting friends, studying and family celebrations, giving it local meanings', ['The kitchens in Asia were slower', 'The company ordered all branches to slow down', 'Nobody in East Asia liked hamburgers'], 'Watson’s finding: people reshape global brands to fit local life.'],
        ['A global pizza chain opens in Seoul, adds sweet potato and bulgogi toppings, and families start using it for children’s birthday parties. Which idea does this show?', 'Localization: a global brand takes on local tastes and local uses', ['Proof that every culture is becoming the same', 'A self-fulfilling prophecy', 'The iron cage of bureaucracy'], 'Local tastes and customs change the brand as it settles in.']],
      qj: [['アメリカでは「ファストフード」を意味した店が、東アジアではしばしば「ゆっくりした」場所になったのはなぜ？', '客が、友だちと会う・勉強する・家族で祝うなど自分たちのやり方で使い、地元の意味をあたえたから', ['アジアの台所のほうがおそかったから', '会社が全部の店にゆっくりするよう命じたから', '東アジアではだれもハンバーガーが好きでなかったから'], 'ワトソンの発見：人は世界的なブランドを地元の暮らしに合わせて作りかえる。'],
        ['世界的なピザのチェーンがソウルに開き、さつまいもとプルコギのトッピングを足し、家族が子どもの誕生会に使いはじめました。これはどの考えを示す？', 'ローカル化。世界的なブランドが地元の好みと使い方を取りこむ', ['どの文化も同じになっている証拠', '自己成就予言', '官僚制の鉄のおり'], '地元の好みと習わしが、根づくブランドを変える。']],
      x: [['Many people feared that global brands would make every culture the same. What did Watson’s team find instead?', 'People took in global brands and gave them local meanings, so the brand changed too', ['Every country used McDonald’s in exactly the same way', 'Global brands failed everywhere in Asia', 'Local cultures disappeared completely'], 'Customers changed the brand as much as the brand changed them.'],
        ['Tea traveled from China and Japan to Britain, where it became an afternoon ritual with milk and sugar. Which concept fits this best?', 'Localization: a global good given local forms and meanings', ['Ethnocentrism', 'Participant observation', 'Matrilineal descent'], 'Localization works in every direction, not only from West to East.']],
      xj: [['多くの人は、世界的なブランドがすべての文化を同じにすると恐れました。ワトソンのチームは代わりに何を見つけた？', '人々は世界的なブランドを取り入れて地元の意味をあたえ、ブランドも変わった', ['どの国もマクドナルドをまったく同じに使った', '世界的なブランドはアジアのどこでも失敗した', '地元の文化は完全に消えた'], '客は、ブランドが客を変えたのと同じくらいブランドを変えた。'],
        ['お茶は中国と日本からイギリスへ伝わり、ミルクと砂糖を入れる午後の習わしになりました。いちばん合う考えは？', 'ローカル化。世界的な品物に地元の形と意味があたえられた', ['自文化中心主義', '参与観察', '母系の出自'], 'ローカル化は西から東へだけでなく、どの向きにも起きる。']],
      f: { tr: 'Pick a global brand you use (a coffee chain, an app, a fast-food restaurant). Write three sentences: how people in your city use it differently from its home country, one local product or custom it adopted, and whether it changed your local culture or your culture changed it more.',
        trj: '使っている世界的なブランドを1つ選ぶ（カフェのチェーン、アプリ、ファストフード店）。3文書く：自分の都市の人が元の国とどうちがう使い方をしているか、取り入れた地元の商品か習わしを1つ、地元の文化を変えたのか、文化がそれをより大きく変えたのか。',
        tm: 'In Seoul, people use a global coffee chain as a quiet office for studying and working for hours, not just as a place to grab a drink. It sells local drinks such as sweet-potato lattes and seasonal rice-cake desserts. I think our culture changed the chain more: it became a "study café" that fits our exam culture, more than it changed how we live.',
        tmj: 'ソウルでは、世界的なカフェのチェーンを、飲み物を買う場所というより、何時間も勉強や仕事をする静かな事務所として使う。さつまいもラテや季節のおもちのデザートのような地元の品も売っている。わたしは、わたしたちの文化のほうがチェーンをより大きく変えたと思う。暮らしを変えたというより、受験の文化に合う「勉強カフェ」になった。',
        refs: ['James L. Watson, ed., Golden Arches East: McDonald’s in East Asia (1997)', 'Kakuzō Okakura, The Book of Tea (1906)'] },
      ...RD(src('Kakuzō Okakura, The Book of Tea (1906), Chapter I "The Cup of Humanity"', '岡倉覚三（天心）『茶の本』（1906年）1章「人間のための茶わん」（英語の原文）', GB(769), 20,
          'Okakura writes about how tea moved between East and West. Find one sentence about the two sides misunderstanding each other, and one example of tea taking on new local forms.', '岡倉は、お茶が東と西のあいだをどう動いたかを書く。たがいに誤解し合うことについての文を1つ、お茶が地元の新しい形をとった例を1つ見つける。'),
        tb('ant', '14.4', 'The Globalization of Food', '14-4-the-globalization-of-food', 12, 'Does the globalization of food make diets the same everywhere? Use one example from the section.', '食べ物のグローバル化で、どこでも食事が同じになるか。節の例を1つ使う。'),
        tb('ant', '10.2', 'Early Global Movements and Cultural Hybridity', '10-2-early-global-movements-and-cultural-hybridity', 31, 'What is cultural hybridity? How is it related to Watson’s localization?', '文化の混成（ハイブリディティ）とは何か。ワトソンのローカル化とどう関係するか。'),
        tb('ant', '15.8', 'Digital Media, New Socialities', '15-8-digital-media-new-socialities', 18, 'Give one example of a global app that people use differently in different places.', '場所によってちがう使い方をされる世界的なアプリの例を1つあげる。'),
        qp('ant', 10, CT, 15), qp('ant', 15, CT, 15)),
      px: [['What did Watson’s team study, and when?', 'McDonald’s in Beijing, Hong Kong, Taipei, Seoul and Tokyo in the 1990s; the book Golden Arches East came out in 1997.', 'A comparative study across five cities.'],
        ['Define localization in your own words.', 'The process by which people take in global things and give them local meanings and uses.', 'Watson’s key term.'],
        ['Give two examples of localization from the lecture.', 'Hong Kong students using McDonald’s as a study room; McDonald’s in Beijing as a place for family celebrations.', 'The same brand, different meanings.'],
        ['How did McDonald’s change a custom in Hong Kong?', 'It helped make children’s birthday parties popular, which had not been a big custom before.', 'Influence goes both ways.'],
        ['Why is "globalization makes everything the same" too simple?', 'People reinterpret global products, so the results are often new local blends rather than copies.', 'Hybridity is common.'],
        ['Find one local menu item or use of a global brand in your country and explain it.', 'For example, a burger chain selling a bulgogi burger, made to fit local taste.', 'Menus show localization clearly.']],
      pxj: [['ワトソンのチームは、いつ、何を調べたか。', '1990年代に、北京・香港・台北・ソウル・東京のマクドナルドを。本『ゴールデン・アーチズ・イースト』は1997年に出た。', '5つの都市をくらべる研究。'],
        ['ローカル化を自分のことばで定義する。', '人が世界的なものを取り入れ、地元の意味と使い方をあたえる動き。', 'ワトソンのかぎのことば。'],
        ['講からローカル化の例を2つあげる。', '香港の学生がマクドナルドを勉強部屋に使った。北京のマクドナルドが家族のお祝いの場所になった。', '同じブランド、ちがう意味。'],
        ['マクドナルドは香港の習わしをどう変えたか。', 'それまで大きな習わしではなかった子どもの誕生会を広めるのに役立った。', '影響は両方向。'],
        ['「グローバル化ですべてが同じになる」が単純すぎるのはなぜか。', '人は世界的な品を読みかえるので、結果はコピーではなく、新しい地元のまぜ合わせになることが多い。', '混成はよくある。'],
        ['自分の国で、世界的なブランドの地元のメニューか使い方を1つ見つけて説明する。', 'たとえば、ハンバーガーのチェーンが地元の好みに合わせたプルコギバーガーを売る。', 'メニューにローカル化がよく表れる。']]
    },
    lan11: {
      w: ['The kecak grew from older trance rituals but took its present form in the 1930s, partly as a performance for visitors.',
        'Every tradition was new once, so a recent origin does not make a tradition fake.',
        'Every tradition was new once; what matters is who created it, why, and how people make it their own.'],
      wj: ['ケチャは昔のトランスの儀礼から育ったが、今の形になったのは1930年代で、見物客のための上演という面もあった。',
        'どの伝統もかつては新しかった。だから、始まりが新しくても、伝統がにせものになるわけではない。',
        'どの伝統もかつては新しかった。大事なのは、だれが、なぜ作り、人がどう自分のものにするか。'],
      q: [['Why do anthropologists say that an invented tradition is not the same as a fake one?', 'All traditions were created at some point; what matters is how people use and value them now', ['Because invented traditions are always ancient', 'Because only governments can invent traditions', 'Because people never care about new traditions'], 'The origin is a historical question; the meaning to people today is real.'],
        ['A city creates a "traditional lantern festival" to attract tourists. Twenty years later, local families say it is the highlight of their year. What would an anthropologist conclude?', 'The tradition was invented recently, but people have made it their own, so it is a real part of local culture', ['It is fake and should be stopped', 'It must secretly be a thousand years old', 'Tourists are the only ones who matter'], 'An invented tradition becomes real through the meaning people give it.']],
      qj: [['人類学者が、作られた伝統はにせものと同じではないと言うのはなぜ？', 'どの伝統もいつかは作られた。大事なのは、人が今それをどう使い、どう大事にしているか', ['作られた伝統はいつも古いから', '伝統を作れるのは政府だけだから', '人は新しい伝統をけっして気にしないから'], '始まりは歴史の問い。今の人にとっての意味は本物。'],
        ['ある市が、観光客をよぶために「伝統のちょうちん祭り」を作りました。20年後、地元の家族は1年でいちばんの楽しみだと言います。人類学者の結論は？', '伝統は最近作られたが、人々が自分のものにしたので、地元の文化の本物の一部', ['にせものなのでやめるべき', 'じつは千年前のものにちがいない', '大事なのは観光客だけ'], '作られた伝統は、人があたえる意味によって本物になる。']],
      x: [['Which question would Hobsbawm and Ranger most want you to ask about a ceremony that is called "a thousand years old"?', 'Who created this form of it, when, and for what purpose?', ['How many photos have been taken of it?', 'Is it more beautiful than other ceremonies?', 'How much do tickets cost?'], 'The invention-of-tradition approach asks about origins and purposes.'],
        ['A Korean school adds a "traditional" ceremony to its graduation that began only in 2015. Which response follows the lecture?', 'Treat it as a real, new tradition, and ask who started it and why it matters to people', ['Cancel it because it is not ancient', 'Pretend it is centuries old', 'Ignore what students feel about it'], 'Every tradition was new once; meaning matters more than age.']],
      xj: [['「千年の歴史」と呼ばれる儀式について、ホブズボームとレンジャーがいちばんたずねてほしい問いは？', 'この形を、だれが、いつ、何のために作ったか', ['写真が何枚とられたか', 'ほかの儀式より美しいか', 'チケットはいくらか'], '伝統の創造の見方は、始まりと目的をたずねる。'],
        ['韓国のある学校が、2015年に始まったばかりの「伝統の」儀式を卒業式に入れています。講にしたがう受けとめ方は？', '本物の新しい伝統としてあつかい、だれが始め、なぜ人にとって大事かをたずねる', ['古くないので中止する', '何百年も前からあるふりをする', '生徒の気持ちを無視する'], 'どの伝統もかつては新しかった。年の古さより意味が大事。']],
      f: { tr: 'Choose a tradition you take part in (a holiday food, a school ceremony, a family ritual). Write three sentences: how old people think it is, what you can find out about when it took its present form, and why people value it today.',
        trj: '自分が加わっている伝統を1つ選ぶ（行事の食べ物、学校の儀式、家族の習わし）。3文書く：人はそれをどれくらい古いと思っているか、今の形になった時期についてわかること、今の人がなぜ大事にするか。',
        tm: 'Many people think that giving chocolate on Valentine’s Day in Korea is an old custom. In fact it spread in the 1980s and 1990s with help from confectionery companies, and "White Day" in March, first created by Japanese sweet makers in 1978, was added so that people would buy sweets in return. People still value it because it gives a light, shared way to show feelings, even though everyone knows it was promoted by companies.',
        tmj: '韓国のバレンタインデーにチョコレートをあげるのは、古い習わしだと思う人が多い。実際には1980〜90年代に菓子の会社の後おしで広まり、3月の「ホワイトデー」は、1978年に日本の菓子の業界が作り、お返しのお菓子を買ってもらうために加わった。会社が広めたとみんな知っていても、気持ちを軽く伝え合える方法として、今も大事にされている。',
        refs: ['Eric Hobsbawm and Terence Ranger, eds., The Invention of Tradition (1983)', 'Michel Picard, Bali: Cultural Tourism and Touristic Culture (1996)'] },
      ...RD(src('Encyclopaedia Britannica, 11th edition (1911), "Tartan" (Wikisource)', '『ブリタニカ百科事典』第11版（1911年）「タータン」（ウィキソース。英語）', 'https://en.wikisource.org/wiki/1911_Encyclop%C3%A6dia_Britannica/Tartan', 10,
          'The 1911 article presents tartans as signs of clans. Which of its claims about age would you want to check, and what kind of evidence would settle them?', '1911年の記事は、タータンを一族のしるしとして示す。その古さについての主張のうち、確かめたいのはどれで、どんな証拠があれば決着するか。'),
        src('Edward B. Tylor, Primitive Culture, Volume 1 (1871), Chapter III "Survival in Culture", first part', 'エドワード・B・タイラー『原始文化』1巻（1871年）3章「文化の中の残存」はじめの部分（英語）', GB(70458), 25,
          'Tylor’s "survivals" are customs that continue after their original purpose is gone. How is a survival different from an invented tradition? Give one example of each.', 'タイラーの「残存」とは、もとの目的がなくなったあとも続く習わし。残存と作られた伝統はどうちがうか。それぞれ例を1つ。'),
        tb('ant', '16.1', 'Anthropology of the Arts', '16-1-anthropology-of-the-arts', 24, 'How do anthropologists study dance and performance? Use the section to describe what you would look for in the kecak.', '人類学者は、おどりと上演をどう調べるか。節を使って、ケチャで何を見るかを書く。'),
        tb('ant', '16.4', 'Anthropology, Representation, and Performance', '16-4-anthropology-representation-and-performance', 14, 'Who has the right to represent a culture on stage? Use the kecak as an example.', '舞台で文化を表す権利はだれにあるか。ケチャを例に使う。'),
        tb('ant', '3.6', 'The Paradoxes of Culture', '3-6-the-paradoxes-of-culture', 27, 'Culture is both stable and changing. How do invented traditions show this paradox?', '文化は安定していて、変わってもいる。作られた伝統は、この矛盾をどう示すか。'),
        qp('ant', 16, CT, 15)),
      px: [['What did Hobsbawm and Ranger’s book argue?', 'Many traditions that seem ancient were created or shaped fairly recently, often for a purpose such as national identity.', 'The Invention of Tradition (1983).'],
        ['When did the Balinese kecak take its present form, and how?', 'In the 1930s, when Balinese dancers worked with the painter Walter Spies to create a performance, partly for visitors.', 'It grew from older trance rituals.'],
        ['Does "invented" mean "fake"? Explain.', 'No. Every tradition was new once; what matters is who made it, why, and how people make it their own.', 'The kecak is now a proud part of Balinese culture.'],
        ['What is a survival in Tylor’s sense?', 'A custom that continues after its original purpose has disappeared.', 'Different from an invented tradition.'],
        ['Give an example of a tradition shaped by business or tourism.', 'For example, a "traditional" festival created by a city to attract visitors, or a holiday promoted by companies.', 'Purposes can be commercial.'],
        ['List three questions to investigate the history of any tradition.', 'Who started this form of it? When did it take its present shape? Why do people value it now?', 'Origins, timing and present meaning.']],
      pxj: [['ホブズボームとレンジャーの本は何を論じたか。', '古く見える多くの伝統は、わりあい最近、国のアイデンティティなどの目的で作られたり形づくられたりした。', '『創られた伝統』（1983年）。'],
        ['バリのケチャは、いつ、どうやって今の形になったか。', '1930年代に、バリのおどり手が画家ヴァルター・シュピースと上演を作ったとき。見物客のためという面もあった。', '昔のトランスの儀礼から育った。'],
        ['「作られた」は「にせもの」という意味か。説明する。', 'いいえ。どの伝統もかつては新しかった。大事なのは、だれが、なぜ作り、人がどう自分のものにするか。', 'ケチャは今、バリの文化のほこりある一部。'],
        ['タイラーの意味での「残存」とは何か。', 'もとの目的がなくなったあとも続く習わし。', '作られた伝統とはちがう。'],
        ['商売や観光が形づくった伝統の例をあげる。', 'たとえば、観光客をよぶために市が作った「伝統の」祭りや、会社が広めた記念日。', '目的が商売のこともある。'],
        ['どんな伝統の歴史でも調べるための問いを3つあげる。', 'この形をだれが始めたか。いつ今の形になったか。なぜ今の人がそれを大事にするか。', '始まり・時期・今の意味。']]
    },
    lan12: {
      w: ['Suchman filmed pairs of people, including scientists, trying and often failing to make two-sided copies with the new machine.',
        'The machine assumed that users follow a fixed plan step by step, but people act on what they see in the moment.',
        'Watching real people in real situations shows the guesses and small mistakes that a design has to handle.'],
      wj: ['サッチマンは、科学者をふくむ2人組が、新しい機械で両面コピーをとろうとして、何度も失敗するようすを撮影した。',
        '機械は、使う人が決まった計画に一歩ずつしたがうと考えていたが、人はその場で見たことにもとづいて動く。',
        '本当の場面で本当の人を見ると、デザインが受け止めるべき推測と小さなまちがいが見える。'],
      q: [['Why did the copier’s step-by-step help often make things worse?', 'It could not see what users were actually doing, so its instructions did not match their real, moment-by-moment actions', ['The machine was out of paper', 'The users could not read', 'The help was written in another language'], 'Help built on an imagined plan fails when real action departs from that plan.'],
        ['A hospital buys a new medication app, but nurses keep writing notes on paper instead. Managers say the nurses are "resisting change". What would Suchman suggest?', 'Watch nurses during real shifts to see what the paper notes do that the app does not', ['Take away all paper at once', 'Fire the nurses who use paper', 'Ask only the app company why'], 'Situated observation reveals the work a design misses.']],
      qj: [['コピー機の一歩ずつの手助けが、しばしば事態を悪くしたのはなぜ？', '使う人が実際に何をしているか見えないので、その場その場の本当の動きと指示が合わなかったから', ['機械の紙が切れていたから', '使う人が字を読めなかったから', '手助けが別の言語で書かれていたから'], '想像した計画にもとづく手助けは、本当の動きが計画からはずれると役に立たない。'],
        ['ある病院が新しい薬のアプリを買いましたが、看護師は紙にメモを書き続けます。管理職は看護師が「変化に抵抗している」と言います。サッチマンならどうすすめる？', '本当の勤務中の看護師を見て、紙のメモがアプリにはできない何をしているかを知る', ['すぐに紙を全部取り上げる', '紙を使う看護師をやめさせる', 'アプリの会社にだけ理由を聞く'], 'その場での観察は、デザインが見落とした仕事を明らかにする。']],
      x: [['Which statement best describes the idea of situated action?', 'People’s actions are shaped by the situation as it unfolds, not only by a plan in their heads', ['People always follow a fixed plan exactly', 'Machines understand people better than people do', 'Plans are useless and should never be made'], 'Suchman’s point is that plans are resources, while action responds to the moment.'],
        ['A team tests a new website only by asking its own engineers whether it is easy to use. What is the main problem, in Suchman’s terms?', 'The engineers know the plan behind the design, so they cannot show how real users act without that plan', ['Engineers are never honest', 'Websites cannot be tested', 'The test takes too long'], 'Real users act in situations the designers did not imagine.']],
      xj: [['「状況に埋めこまれた行為」の考えをいちばんよく表す文は？', '人の行動は、頭の中の計画だけでなく、くり広げられる状況によって形づくられる', ['人はいつも決まった計画にそのまましたがう', '機械は人より人をよくわかる', '計画はむだで、けっして立てるべきでない'], 'サッチマンの要点：計画は手がかりで、行動はその場にこたえる。'],
        ['あるチームが、新しいウェブサイトを、自分たちの技術者に使いやすいかたずねるだけでためします。サッチマンの用語で、おもな問題は？', '技術者はデザインの裏の計画を知っているので、その計画を知らない本当の使い手のふるまいを示せない', ['技術者はけっして正直でない', 'ウェブサイトはためせない', 'ためすのに時間がかかりすぎる'], '本当の使い手は、デザインした人が想像しなかった状況で動く。']],
      f: { tr: 'Watch a family member or friend use a machine or app they find annoying (a ticket machine, a TV remote, a banking app) for five minutes without helping. Write three sentences: what they tried to do, one moment where they got lost, and one design change that would help.',
        trj: '家族か友だちが、使いにくいと感じている機械かアプリ（券売機、テレビのリモコン、銀行のアプリ）を使うのを、手を出さずに5分見る。3文書く：何をしようとしたか、とまどった場面を1つ、役立つデザインの変更を1つ。',
        tm: 'My father tried to send money to my aunt with his banking app. He got lost when the app asked for a "security card number" on a screen that looked like an error message, and he pressed the back button three times. A clear sentence such as "Now enter the 4-digit number from your security card" with a picture of the card would help.',
        tmj: '父は銀行のアプリで、おばにお金を送ろうとした。エラーのように見える画面で「セキュリティカードの番号」を求められてとまどい、もどるボタンを3回おした。「次に、セキュリティカードの4けたの番号を入れてください」というはっきりした文と、カードの絵があれば助けになる。',
        refs: ['Lucy A. Suchman, Plans and Situated Actions: The Problem of Human-Machine Communication (1987)', 'Lucy Suchman, Human-Machine Reconfigurations: Plans and Situated Actions, 2nd ed. (2007)'] },
      ...RD(src('Lucy A. Suchman, Plans and Situated Actions: The Problem of Human-Machine Communication (Xerox PARC report ISL-6, 1985), Preface and Chapter 1 "Introduction"', 'ルーシー・サッチマン『プランと状況に埋めこまれた行為』（ゼロックス・パロアルト研究所の報告 ISL-6、1985年）序文と1章「はじめに」（英語）', 'https://bitsavers.trailing-edge.com/pdf/xerox/parc/techReports/ISL-6_Plans_and_Situated_Actions.pdf', 20,
          'In her own words, what is the problem Suchman sets out to study? Quote one sentence that states it.', 'サッチマンが調べようとする問題は何か。それを述べる文を1つ引用する。'),
        src('Lucy A. Suchman, Plans and Situated Actions (1985 report), Chapter 6 "The Case and Methods"', 'サッチマン『プランと状況に埋めこまれた行為』（1985年の報告）6章「事例と方法」（英語）', 'https://bitsavers.trailing-edge.com/pdf/xerox/parc/techReports/ISL-6_Plans_and_Situated_Actions.pdf', 30,
          'How did Suchman record and analyze people using the copier? Why did she use pairs of users instead of one person at a time?', 'サッチマンは、人がコピー機を使うようすをどう記録し、分析したか。1人ずつでなく2人組にしたのはなぜか。'),
        src('Nielsen Norman Group, "Field Studies"', 'Nielsen Norman Group「フィールド調査」（英語）', 'https://www.nngroup.com/articles/field-studies/', 15,
          'List the kinds of field studies the article describes. Which one is closest to Suchman’s copier study?', '記事があげるフィールド調査の種類を書き出す。サッチマンのコピー機の研究にいちばん近いのはどれか。'),
        tb('ant', '2.5', 'Quantitative and Qualitative Analysis', '2-5-quantitative-and-qualitative-analysis', 6, 'Is Suchman’s video study qualitative or quantitative? What can each kind of analysis show that the other cannot?', 'サッチマンのビデオの研究は質的か量的か。それぞれの分析は、もう一方にできない何を示せるか。'),
        tb('ant', '20.3', 'What Anthropologists Can Do', '20-3-what-anthropologists-can-do', 21, 'List three careers for anthropologists outside universities. Where does design research fit?', '大学の外での人類学者の仕事を3つあげる。デザインの研究はどこに入るか。'),
        qp('ant', 20, CT, 15)),
      px: [['What did Suchman study at Xerox in the 1980s?', 'How people actually used a new copier with an "expert help system", by filming pairs of users.', 'Many, including scientists, got lost.'],
        ['What wrong assumption did the copier’s design make?', 'That users follow a fixed plan step by step.', 'Real users act on what they see in the moment.'],
        ['Define situated action.', 'Action shaped by the concrete situation as it unfolds, not only by a plan in the head.', 'From Suchman’s 1987 book.'],
        ['What field did Suchman’s work help start?', 'Studying how people really use technology, now called user research or design research.', 'Many tech companies hire anthropologists.'],
        ['Why are users’ "mistakes" useful data for designers?', 'They show where the design does not match how people really think and act.', 'A mistake points to a design problem, not only a user problem.'],
        ['Plan a small study of how people use a ticket machine at a station.', 'For example, watch for an hour at a busy time, note where people pause or ask for help, and ask three users what confused them.', 'Observe first, then ask.']],
      pxj: [['サッチマンは1980年代にゼロックスで何を調べたか。', '「専門家の手助けのしくみ」をもつ新しいコピー機を、人が実際にどう使うかを、2人組の使い手を撮影して調べた。', '科学者をふくむ多くの人がとまどった。'],
        ['コピー機のデザインは、どんなまちがった前提をおいていたか。', '使う人は決まった計画に一歩ずつしたがう、という前提。', '本当の使い手は、その場で見たことにもとづいて動く。'],
        ['状況に埋めこまれた行為を定義する。', '頭の中の計画だけでなく、くり広げられる具体的な状況によって形づくられる行動。', 'サッチマンの1987年の本から。'],
        ['サッチマンの仕事は、どんな分野を始めるのを助けたか。', '人が本当に技術をどう使うかを調べる分野。今はユーザーリサーチやデザインリサーチと呼ばれる。', '多くの技術の会社が人類学者をやとう。'],
        ['使い手の「まちがい」が、デザインする人にとって役立つデータなのはなぜか。', 'デザインが、人が本当に考え動くやり方と合わないところを示すから。', 'まちがいは使い手の問題だけでなく、デザインの問題を指す。'],
        ['駅の券売機を人がどう使うかの小さな研究を計画する。', 'たとえば、混む時間に1時間見て、人が止まったり助けを求めたりする場所をメモし、3人の使い手に何がわかりにくかったかたずねる。', 'まず見て、それからたずねる。']]
    },
    lan13: {
      w: ['Families washed, touched and dressed the body, and at that stage the body carried a lot of virus.',
        'Under safe and dignified burials, families could watch, pray and include leaders and rituals in safe ways, so trust grew.',
        'Learning what matters to people lets a health rule fit their values, which builds the trust that makes the rule work.'],
      wj: ['家族は遺体をあらい、ふれ、服を着せた。その段階の遺体には、多くのウイルスがあった。',
        '安全で尊厳のある埋葬では、家族が見守り、祈り、指導者や儀礼を安全な形でふくめられたので、信頼が育った。',
        '人にとって何が大事かを学ぶと、健康の決まりを人の価値に合わせられる。それが決まりをはたらかせる信頼を作る。'],
      q: [['Why did quick burials in plastic bags make the epidemic harder to stop?', 'Families felt their dead were dishonored, so some hid sick relatives or held secret burials, and the virus kept spreading', ['Plastic bags spread the virus', 'The teams buried bodies too slowly', 'Nobody attended funerals at that time'], 'A rule that ignores what people value can push behavior out of sight.'],
        ['During a new outbreak, a health team plans to ban all traditional mourning gatherings. What does the Ebola experience suggest instead?', 'Work with community and religious leaders to keep the most important rituals in safe forms', ['Ban the gatherings and punish anyone who mourns', 'Do nothing and let families decide alone', 'Move all funerals to another country'], 'Safe and dignified burials kept protection and respect together.']],
      qj: [['ビニール袋に入れてすぐに葬ることが、流行を止めにくくしたのはなぜ？', '家族は死者がはずかしめられたと感じ、病気の家族をかくしたり、秘密に葬ったりし、ウイルスが広がり続けたから', ['ビニール袋がウイルスを広げたから', 'チームが葬るのがおそすぎたから', 'そのころはだれも葬式に来なかったから'], '人が大事にするものを無視した決まりは、ふるまいを見えないところへおしやることがある。'],
        ['新しい流行のさなか、保健のチームが、昔からの喪の集まりを全部禁止しようとしています。エボラの経験は、代わりに何をすすめる？', '地域と宗教の指導者と協力し、いちばん大事な儀礼を安全な形で残す', ['集まりを禁止し、喪に服す人を罰する', '何もせず、家族だけに決めさせる', 'すべての葬式を外国に移す'], '安全で尊厳のある埋葬は、守ることと敬うことを両立させた。']],
      x: [['Which measure best combines safety and respect, as safe and dignified burials did?', 'Trained teams handle the body with protective gear while the family watches and prays at a safe distance', ['Bodies are taken away at night without telling the family', 'Families wash the body as usual with no protection', 'Funerals are banned completely'], 'Protection and dignity can be designed together.'],
        ['What does the Ebola case teach about medicine and culture?', 'Medicine works better when it respects culture instead of fighting it', ['Culture never affects health', 'Doctors should ignore local customs', 'Only vaccines matter in an epidemic'], 'Trust grew when the response respected funerals.']],
      xj: [['安全で尊厳のある埋葬のように、安全と敬意をいちばんよく両立させる方法は？', '訓練を受けたチームが防護具をつけて遺体をあつかい、家族は安全な距離から見守り祈る', ['家族に知らせず夜に遺体を運び去る', '家族がいつものように防護なしで遺体をあらう', '葬式を完全に禁止する'], '守ることと尊厳は、いっしょにデザインできる。'],
        ['エボラのできごとは、医療と文化について何を教える？', '医療は、文化とたたかうより文化を尊重するほうがうまくいく', ['文化は健康にけっして影響しない', '医師は地元の習わしを無視すべき', '流行で大事なのはワクチンだけ'], '対応が葬式を尊重したとき、信頼が育った。']],
      f: { tr: 'Think of a health rule you were asked to follow (during COVID-19, at a hospital or at school). Write three sentences: what the rule asked, what it conflicted with in your life or culture, and how it could have been designed with more respect.',
        trj: '守るように言われた健康の決まりを1つ思い出す（新型コロナのとき、病院で、学校で）。3文書く：決まりが求めたこと、それが自分の暮らしや文化の何とぶつかったか、もっと敬意をもってどうデザインできたか。',
        tm: 'During COVID-19, my grandfather’s funeral was limited to ten people, and we could not hold the usual three-day mourning. It conflicted with our custom of relatives and friends coming to bow and share a meal. A livestreamed ceremony, an outdoor space and a later memorial for everyone would have kept people safe while honoring him.',
        tmj: '新型コロナのとき、祖父の葬式は10人までに限られ、いつもの3日間の弔いができなかった。それは、親せきや友人が来ておじぎをし、食事を分け合う習わしとぶつかった。ネットでの中継、外の場所、あとでみんなで集まる追悼の会があれば、安全を守りながら祖父をうやまえただろう。',
        refs: ['World Health Organization, How to conduct safe and dignified burial of a patient who has died from suspected or confirmed Ebola virus disease (2014)', 'Paul Richards, Ebola: How a People’s Science Helped End an Epidemic (2016)'] },
      ...RD(src('World Health Organization, "Field situation: How to conduct safe and dignified burial of a patient who has died from suspected or confirmed Ebola virus disease" (2014)', '世界保健機関「現場で：エボラが疑われる・確定した患者の、安全で尊厳のある埋葬の進め方」（2014年。英語）', 'https://iris.who.int/handle/10665/137379', 20,
          'Find the steps that involve the family and religious leaders. Why do you think the protocol includes them, when a faster burial would be possible?', '家族と宗教の指導者がかかわる手順を見つける。もっと速く葬ることもできるのに、手引きが彼らをふくめるのはなぜだと思うか。'),
        src('Amanda Tiffany and others, "Estimating the number of secondary Ebola cases resulting from an unsafe burial and risk factors for transmission during the West Africa Ebola epidemic", PLoS Neglected Tropical Diseases (2017)', 'アマンダ・ティファニーら「西アフリカのエボラの流行で、安全でない埋葬から生まれた二次感染の数と、感染の危険因子の推定」（2017年。英語）', PMC(5480832), 25,
          'What did the study estimate about cases that followed an unsafe burial? Which behaviors at funerals raised the risk most?', '研究は、安全でない埋葬のあとの感染について何を推定したか。葬式でのどのふるまいが、いちばん危険を高めたか。'),
        tb('ant', '17.1', 'What Is Medical Anthropology?', '17-1-what-is-medical-anthropology', 14, 'What questions does medical anthropology ask that biomedicine alone may not?', '医療人類学は、生物医学だけではたずねないかもしれない、どんな問いをたずねるか。'),
        tb('ant', '17.4', 'Applied Medical Anthropology', '17-4-applied-medical-anthropology', 30, 'Give two examples from the section of anthropologists helping health programs. What did each one change?', '人類学者が健康のとりくみを助けた例を、節から2つあげる。それぞれ何を変えたか。'),
        qp('ant', 17, CT, 15), qp('soc', 19, 'short-answer', 10), qp('soc', 19, 'section-quiz', 10)),
      px: [['How many people were infected and how many died in the 2014–2016 West Africa Ebola epidemic?', 'About 28,000 infected and more than 11,000 deaths, in Guinea, Liberia and Sierra Leone.', 'The largest Ebola epidemic in history.'],
        ['Why were funerals a major path of infection?', 'Family members washed, touched and dressed the body, which carried a lot of virus.', 'Care for the dead was also a risk.'],
        ['What went wrong with the first burial approach?', 'Bodies were taken away in bags and buried quickly without the family, which felt like a second death; some people hid the sick or buried in secret.', 'Distrust spread with the virus.'],
        ['What did safe and dignified burials change?', 'Trained teams still prevented infection, but families could watch, pray and include religious leaders and key rituals safely.', 'WHO introduced them in late 2014.'],
        ['What is medical anthropology?', 'The study of how culture shapes health, illness and healing.', 'It helps health programs fit people’s lives.'],
        ['Suggest one way to make a public health rule more acceptable in your community.', 'For example, design it together with respected local leaders and explain how it protects what people value.', 'Respect builds trust.']],
      pxj: [['2014〜2016年の西アフリカのエボラの流行で、何人が感染し、何人が亡くなったか。', 'ギニア・リベリア・シエラレオネで、約2万8000人が感染し、1万1000人以上が亡くなった。', '歴史上最大のエボラの流行。'],
        ['葬式がおもな感染の道だったのはなぜか。', '家族が遺体をあらい、ふれ、服を着せた。遺体には多くのウイルスがあった。', '死者を世話することが危険でもあった。'],
        ['最初の埋葬のやり方の何がうまくいかなかったか。', '遺体を袋に入れて運び、家族ぬきですぐ葬った。それは2度目の死のように感じられ、病人をかくしたり秘密に葬ったりする人が出た。', '不信がウイルスとともに広がった。'],
        ['安全で尊厳のある埋葬は何を変えたか。', '訓練を受けたチームが感染を防ぎつつ、家族が見守り、祈り、宗教の指導者と大事な儀礼を安全にふくめられるようにした。', 'WHO が2014年の終わりに取り入れた。'],
        ['医療人類学とは何か。', '文化が、健康・病気・いやしをどう形づくるかを調べる学問。', '健康のとりくみを人の暮らしに合わせる助けになる。'],
        ['自分の地域で、公衆衛生の決まりを受け入れられやすくする方法を1つ提案する。', 'たとえば、尊敬される地元の指導者といっしょに作り、人が大事にするものをどう守るかを説明する。', '敬意が信頼を作る。']]
    },
    lan14: {
      w: ['WEIRD stands for Western, Educated, Industrialized, Rich and Democratic.',
        'Some groups, such as San foragers in southern Africa, were barely fooled by the line illusion, so even seeing may depend on where you grow up.',
        'Before believing a claim about "all humans", ask which people were studied and from how many cultures.'],
      wj: ['WEIRD は、西洋の・教育を受けた・工業化した・ゆたかな・民主的な、の頭文字。',
        '南部アフリカのサンの狩猟採集民のように、線の錯視にほとんどだまされない集団もあった。見ることさえ、育つ場所によるかもしれない。',
        '「すべての人」についての主張を信じる前に、どんな人を、いくつの文化で調べたかをたずねる。'],
      q: [['Why is it a problem that about 96 percent of people in psychology studies came from Western industrialized countries?', 'WEIRD people are often unusual, so findings from them may not hold for most of humanity', ['Western people refuse to take part in studies', 'Studies outside the West are illegal', 'Western countries hold most of the world’s population'], 'A sample from 12 percent of humanity cannot stand for all of it, especially when that 12 percent is unusual.'],
        ['A health app is designed after testing only with university students in one rich city, and it will be sold in many countries. What should the designers do first?', 'Test it with people of different ages, incomes and cultures before claiming it works for everyone', ['Launch it everywhere at once', 'Test it again with the same students', 'Remove all instructions from the app'], 'The WEIRD lesson applies to products as well as science.']],
      qj: [['心理学の研究に参加した人の約96%が西洋の工業国から来ていたことが問題なのはなぜ？', 'WEIRD な人はめずらしいことが多いので、その人たちからの発見が、人類の多くに当てはまらないかもしれないから', ['西洋の人は研究への参加をことわるから', '西洋の外での研究は違法だから', '西洋の国に世界の人口の大半がいるから'], '人類の12%からのサンプルは、全体を代表できない。その12%がめずらしいならなおさら。'],
        ['ある健康アプリが、1つのゆたかな都市の大学生だけでためして作られ、多くの国で売られる予定です。デザインした人がまずすべきことは？', 'すべての人に役立つと言う前に、年齢・収入・文化のちがう人でためす', ['すぐに全部の国で売り出す', '同じ学生でもう一度ためす', 'アプリの説明を全部消す'], 'WEIRD の教えは、科学だけでなく製品にも当てはまる。']],
      x: [['A study of 300 American college students finds that people prefer to choose for themselves. Which headline is most accurate?', '"American students in one study preferred to choose for themselves"', ['"Science proves all humans want to choose for themselves"', '"Humans everywhere hate making choices"', '"Choice is the same in every culture"'], 'Report who was studied; do not stretch one sample to all humanity.'],
        ['One idea is that people who grow up surrounded by straight lines and right-angled buildings see the arrow illusion more strongly. What does this idea suggest?', 'The environment people grow up in can train how their eyes read lines and angles', ['Eyes are identical in every person', 'Buildings cause poor eyesight', 'The illusion is the same for everyone'], 'The lecture’s point: even how we see may be shaped by where we grow up.'],
        ['Which research plan follows the lecture’s final lesson?', 'Compare many cultures, including small and rarely studied communities, before making claims about all humans', ['Study only the easiest group to reach', 'Use only online surveys in one language', 'Assume your own culture is typical'], 'Ask "which humans?" and include the ones not usually asked.']],
      xj: [['アメリカの大学生300人の研究で、人は自分で選ぶほうを好むとわかりました。いちばん正確な見出しは？', '「ある研究で、アメリカの学生は自分で選ぶほうを好んだ」', ['「すべての人は自分で選びたいと科学が証明」', '「どこの人も選ぶのがきらい」', '「選ぶことはどの文化でも同じ」'], 'だれを調べたかを伝える。1つのサンプルを全人類に広げない。'],
        ['まっすぐな線と直角の建物に囲まれて育った人は、矢印の錯視を強く見る、という考えがあります。この考えは何を示す？', '育つ環境が、目が線と角を読むやり方をきたえうる', ['目はすべての人で同じ', '建物が視力を悪くする', '錯視はだれにとっても同じ'], '講の要点：見ることさえ、育つ場所に形づくられるかもしれない。'],
        ['講の最後の教えにしたがう研究の計画は？', 'すべての人について主張する前に、小さく、あまり調べられない共同体もふくめて、多くの文化をくらべる', ['いちばん近づきやすい集団だけを調べる', '1つの言語のネット調査だけを使う', '自分の文化がふつうだと考える'], '「どの人間か」とたずね、ふだんたずねられない人もふくめる。']],
      f: { tr: 'Find a news headline that claims something about "people" or "humans" based on a study. Write three sentences: who was actually studied, how many cultures or countries were included, and a more accurate headline.',
        trj: '研究をもとに「人」や「人間」について何かを主張するニュースの見出しを1つ見つける。3文書く：実際にだれを調べたか、いくつの文化や国がふくまれたか、より正確な見出し。',
        tm: 'The headline said, "Humans are happiest at age 25." The study actually surveyed about 2,000 adults in two European countries using an online questionnaire. A more accurate headline would be, "Online survey in two European countries finds adults in their mid-twenties report the highest happiness."',
        tmj: '見出しは「人は25歳でいちばん幸せ」だった。研究は実際には、ヨーロッパの2つの国の大人約2000人に、ネットのアンケートでたずねたものだった。より正確な見出しは「ヨーロッパ2か国のネット調査で、20代なかばの大人がいちばん幸せと答えた」。',
        refs: ['Joseph Henrich, Steven J. Heine and Ara Norenzayan, "The weirdest people in the world?", Behavioral and Brain Sciences 33 (2010)', 'Marshall H. Segall, Donald T. Campbell and Melville J. Herskovits, The Influence of Culture on Visual Perception (1966)'] },
      ...RD(src('Joseph Henrich, Steven J. Heine and Ara Norenzayan, "The weirdest people in the world?", Behavioral and Brain Sciences 33 (2010), target article, sections 1–3', 'ジョセフ・ヘンリック、スティーヴン・ハイン、アラ・ノレンザヤン「世界でいちばん WEIRD な人々？」（2010年）本論の1〜3節（英語）', 'https://www2.psych.ubc.ca/~henrich/pdfs/WeirdPeople.pdf', 45,
          'Summarize the paper’s main argument in three sentences. Which comparison (industrialized vs small-scale societies, Western vs non-Western, American vs other Western) surprised you most?', '論文のおもな主張を3文でまとめる。どのくらべ（工業社会と小さな社会、西洋と西洋以外、アメリカとほかの西洋）にいちばんおどろいたか。'),
        src('Margaret Mead, Coming of Age in Samoa (1928), Chapter I "Introduction"', 'マーガレット・ミード『サモアの思春期』（1928年）1章「はじめに」（英語）', GB(74750), 27,
          'Mead asked whether the troubles of adolescence are universal or shaped by culture. How is her question like the WEIRD problem? What later criticism of her fieldwork should a careful reader keep in mind?', 'ミードは、思春期の悩みは世界共通か、文化に形づくられるかをたずねた。その問いは WEIRD の問題とどこが似ているか。注意深い読み手が心にとめるべき、彼女のフィールドワークへののちの批判は何か。'),
        tb('ant', '1.4', 'Western Bias in Our Assumptions about Humanity', '1-4-western-bias-in-our-assumptions-about-humanity', 16, 'Give two examples from the section of Western assumptions that turned out not to be universal.', '節から、世界共通ではなかった西洋の思いこみの例を2つあげる。'),
        tb('ant', '20.2', 'Why Anthropology Matters', '20-2-why-anthropology-matters', 12, 'After this course, which reason for studying anthropology matters most to you? Explain with one lecture.', 'この授業を終えて、人類学を学ぶ理由のうち、自分にいちばん大事なのはどれか。講を1つ使って説明する。')),
      px: [['What does WEIRD stand for, and who coined the term?', 'Western, Educated, Industrialized, Rich and Democratic; Henrich, Heine and Norenzayan in 2010.', 'They studied who takes part in psychology research.'],
        ['What share of psychology participants came from Western industrialized countries, and what share of the world lives there?', 'About 96 percent of participants, from places with about 12 percent of the world’s population.', 'Many were American university students.'],
        ['What did studies of the arrow line illusion show?', 'Most Americans saw one line as clearly longer, while some groups, such as San foragers, were barely fooled.', 'Perception may depend on where you grow up.'],
        ['Why are WEIRD people "often unusual"?', 'On many measures, from fairness to visual perception, they sit at the far end of the human range.', 'So they are a poor sample for "all humans".'],
        ['What question did Mead ask in Coming of Age in Samoa?', 'Whether the stress of adolescence is universal or shaped by culture.', 'Her fieldwork was later criticized, but the question remains important.'],
        ['Rewrite the claim "humans prefer X" into a careful form.', 'For example: "In studies of adults from these countries, most participants preferred X; we do not yet know about other cultures."', 'Name the sample and admit the limits.']],
      pxj: [['WEIRD は何の頭文字で、だれが名づけたか。', '西洋の・教育を受けた・工業化した・ゆたかな・民主的な。2010年にヘンリック、ハイン、ノレンザヤンが名づけた。', '心理学の研究にだれが参加しているかを調べた。'],
        ['心理学の参加者の何%が西洋の工業国から来ていて、そこには世界の何%の人が住んでいるか。', '参加者の約96%が、世界の人口の約12%の場所から来ていた。', '多くはアメリカの大学生。'],
        ['矢印の線の錯視の研究は何を示したか。', '多くのアメリカ人は一方の線がはっきり長く見えたが、サンの狩猟採集民のように、ほとんどだまされない集団もあった。', '知覚は育つ場所によるかもしれない。'],
        ['WEIRD な人が「めずらしいことが多い」のはなぜか。', '公平さから見え方まで、多くの物差しで、人類のはばのはしのほうにいるから。', 'だから「すべての人」のサンプルとしては向かない。'],
        ['ミードは『サモアの思春期』でどんな問いをたずねたか。', '思春期の苦しさは世界共通か、文化に形づくられるか。', '彼女のフィールドワークはのちに批判されたが、問いは今も大事。'],
        ['「人は X を好む」という主張を、ていねいな形に書きかえる。', 'たとえば「これらの国の大人の研究では、多くの参加者が X を好んだ。ほかの文化についてはまだわからない」。', 'サンプルを名ざし、限界をみとめる。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map);
  TW_EDW(ID, ED, pick('w'), pick('wj'));
  TW_EDQ(ID, ED, pick('q'), pick('qj'));
  TW_EDX(ID, ED, pick('x'), pick('xj'));
  TW_EDS(ID, ED, { finN: 30 });
})();

// 人物・年代を思い出すだけの問いを、中身を問う問いに（2026-12-17 ひびき「人物とか年代はそんな大事ではないことがある。内容が」）。
// 答えが人名・年のものは中身の問いに書きかえ、問いの文に年がついているだけのものは年を消す（年そのものが要点・計算の問いはそのまま）。前の版の学生には前の問い
TW_EDR('ant110', '2027-03', {
  "lan11": {
    0: ["What does the history of the kecak show about traditions?","Some are newer than they look, shaped partly for visitors",["Real traditions never change from their very first form","Any dance shown to tourists is fake and has no value for the people of a place","Traditions are always invented by foreign governments"],"The kecak grew from older trance rituals but took its present form in the 1930s, partly for visitors: a newer tradition that still matters."]
  }
}, {
  "lan11": {
    0: ["ケチャの歴史は、伝統について何を示す？","見た目より新しく、見物客向けに形を変えたものもある",["本物の伝統は、最初の形から一度も変わらずに続く","観光客に見せる踊りは、どれもにせもので値打ちがない","伝統は、いつも外国の政府が作り出して広めたものだ"],"ケチャは昔の儀礼から育ったが、今の形は1930年代にでき、見物客のための面もある。新しくても大事な伝統だ。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('ant110', '2027-03', {
  "lan1": { q: {
    0: "Armchair study: reading old travel books and letters at home, without ever visiting the people described",
    2: "Assume they are lazy and simply ask the manager to ban chatting before all meetings.",
    3: "He only watched the canoes from a passing ship, so he could see the whole pattern of trade from a distance",
    4: "Send a short one-page survey by email to the head office, and ask managers there to guess why workers ignore the rule"
  }, x: {
    0: "Read online reviews of the app written by older people, and count how many stars each review gives it overall",
    1: "Visitors are always right, because they can see a custom without being blinded by local habits and feelings",
    2: "Because nobody else on the island would speak to him, and no interpreter was willing to travel that far"
  } },
  "lan2": { q: {
    2: "Korean customs are simply wrong, and the friend's customs are the normal ones.",
    3: "Brushing teeth is actually dangerous, and Miner wanted to warn readers about the hidden harm of it",
    4: "Stop going to bathhouses altogether, since a strange-looking custom must have something wrong with it, and choose clean hotel baths instead"
  }, x: {
    0: "Describing coffee only by its price and the name of its brand, and then listing which shops sell it most cheaply in each part of the city",
    1: "Customs never change, so every people is right to call others barbarian"
  } },
  "lan3": { q: {
    0: "That burning the dead was best, and that eating them was the custom of all peoples",
    1: "Copying every custom you see, and saying that each one is equally good",
    2: "Leave the country at once and avoid all of its food.",
    3: "Because kings decide all customs in every country, and the Persian king ordered both peoples to keep theirs",
    4: "Never open the branch at all, because a company should only work in countries whose customs match its own exactly"
  }, x: {
    0: "Only scientists may study culture, and ordinary people should accept every practice they see without asking any questions about it"
  } },
  "lan4": { q: {
    1: "The view of a judge or an expert who stands outside and decides what is true",
    2: "Assume the drama is bad, or that the friends did not watch it carefully.",
    3: "Bohannan told them to say so, because she secretly wanted to test whether they would follow a stranger's advice about stories",
    4: "Avoid discussing it at all, since a different reading only causes conflict in class and wastes everyone's time"
  }, x: {
    0: "Stop advertising in every country forever, since people will always misunderstand ads",
    1: "A map showing exactly where Nigeria and the Tiv lands are, drawn by a British colonial office"
  } },
  "lan5": { q: {
    2: "No feeling at all, since a gift is free and asks for nothing.",
    3: "Gifts are always very expensive, so refusing one politely saves the giver a lot of money",
    4: "People simply dislike free coffee, because they think it tastes worse than the coffee they buy for themselves"
  }, x: {
    0: "Weddings are only about money, and the notebook is used to pay taxes on all the gifts later on",
    1: "Nobody had ever held one before the ban began, so there was nothing to end in the first place"
  } },
  "lan6": { q: {
    0: "The government owned them all and did not allow sales.",
    2: "Ban the custom right away, since superstitions only ever cause harm to people.",
    3: "Cattle meat was poisonous in that region, so the rule simply kept people from eating something that would make them ill",
    4: "Agree that it is only superstition, and advise the people to start raising the animals as soon as they possibly can"
  }, x: {
    0: "How much does seaweed cost at the local market, where can the cheapest seaweed be bought, and how long can it be stored at home?",
    1: "He studied only big cities and never visited a single farm or village in India himself"
  } },
  "lan7": { q: {
    0: "Alone in a small apartment in the city, far from both families",
    2: "Say that families do not matter at all, since many people can live happily alone.",
    3: "It is a new rule made only for tourists, so that visitors can see something unusual when they come to visit the beautiful lake",
    4: "Forms never matter, because families can always explain themselves to officials in person"
  }, x: {
    1: "The Mosuo do not really exist as a people; they were invented by travel writers who wanted to sell books"
  } },
  "lan8": { q: {
    2: "Decide they are rude people who do not respect her at all, and end the deal right away.",
    3: "Because only words carry real messages, so the feeling must come from something the person simply imagined",
    4: "Never set a start time at all, so that everyone can arrive whenever they like and nobody ever feels rushed"
  }, x: {
    0: "Both of them are playing a friendly game to see who can move across the whole shop the fastest without stopping"
  } },
  "lan9": { q: {
    2: "Ban all apps at work, since new technology always harms the workplace.",
    3: "People forgot how to cut wood with axes, because the new steel ones were far too heavy for them to lift and use",
    4: "Elders never had any authority there, so nothing has really changed"
  }, x: {
    0: "How fast can the tool type, and how many messages can it send to staff each hour of the day?",
    1: "A government law banned the festivals, and the police stopped every gathering by force and arrested the leaders"
  } },
  "lan10": { q: {
    3: "The kitchens in Asia were slower, because the cooks there never learned the fast methods that were used in America at the time"
  }, x: {
    1: "Ethnocentrism: judging tea only by British standards and tastes"
  } },
  "lan11": { q: {
    2: "Traditions cannot be studied, because they are only feelings that people have inside.",
    3: "Because invented traditions are always very ancient, so they can never really be fake ones at all",
    4: "It is fake and should be stopped, because tourists and money were the only reason it was started in the first place"
  }, x: {
    1: "Pretend it is centuries old, so that students and parents will take it much more seriously"
  } },
  "lan12": { q: {
    2: "Write much longer instructions and add many more warning messages.",
    3: "The users could not read the screen, because the letters on it were far too small for most people to see clearly at all",
    4: "Take away all the paper at once, so the nurses have no choice but to use the new app"
  }, x: {
    0: "People always follow a fixed plan exactly, step by step, whatever happens around them at the time",
    1: "The test takes too long, so the team should simply launch the website now and fix any problems later on"
  } },
  "lan13": { q: {
    0: "The food served at funerals was unsafe and was often spoiled by the heat.",
    2: "Only send posters with the new rule printed in very large letters.",
    3: "The plastic bags spread the virus to the burial teams, who then carried it into every village they visited during the outbreak",
    4: "Move all funerals to another country, far away from the outbreak, until it has completely ended"
  }, x: {
    0: "Funerals are banned completely until the outbreak ends, and no family member may come anywhere near the body",
    1: "Culture never affects health at all, so doctors should simply ignore it"
  } },
  "lan14": { q: {
    1: "Only university students can see lines clearly and correctly in tests.",
    2: "How famous the journal is, and who paid for the study.",
    4: "Launch it everywhere at once, and then fix any problems later on if many users start to complain about it"
  }, x: {
    1: "Buildings cause poor eyesight in people who live in big cities all their lives long",
    2: "Assume your own culture is typical of everyone, and then study only the students at your own university in large numbers"
  } }
}, {
  "lan1": { q: {
    0: "机の上の研究：その社会に行かず、家で昔の旅行記や手紙だけを読んで考えること",
    2: "意味がないとはっきり言い、上司にたのんで会議の前の雑談をすべて禁止してもらう。",
    3: "島に着く前に、ヨーロッパの本でクラについてくわしく読み、答えをもう知っていたから",
    4: "本社の部屋で工場の決まりの本を読み、どこが守られていないかを、行かずに紙の上だけで調べる"
  }, x: {
    0: "アプリの口コミを読み、お年よりがつけた星の数を数えて、どこがわかりにくいかを町に行かずに考える",
    1: "お祭りに目的はなく、外から来た観光客のほうがいつも正しく見ている",
    2: "島では通訳を使うことが法律で禁止されていて、どうしても自分で学ぶしかなかったから"
  } },
  "lan2": { q: {
    2: "外国の友だちがいつも正しく、韓国の習慣のほうがおかしい。",
    3: "歯みがきは本当はとても危ないので、マイナーはそれを読者に強く、はっきり知らせたかったから",
    4: "なぞの儀式に見えるので、銭湯に行くのはもうやめて、もっとふつうのホテルのおふろを使うようにする"
  }, x: {
    0: "コーヒーを値段とブランドの名前だけで説明し、町のどの店がいちばん安く売っているかを、くわしい一覧の表にする",
    1: "どの文化もまったく同じなので、世界には野蛮な習わしというものは一つもない"
  } },
  "lan3": { q: {
    0: "火葬がいちばんよく、どこの国の人もそうするべきだということ",
    1: "どんな習慣も、何も考えずにすべてよいと言い、そのまままねること",
    3: "どの国でも王がすべての習わしを決めていて、ペルシャの王が両方の人々に今のまま続けるよう命じたから",
    4: "支店を出さない。自分たちと習わしがまったく同じ国だけで仕事をすれば、問題は何ひとつ起きないから"
  } },
  "lan4": { q: {
    1: "外から正しいかどうかを決める、裁判官や専門家の見方",
    2: "ドラマが悪いか、友だちがちゃんと最後まで見ていなかったのだと考える。",
    3: "ボハナンにそう言うようにたのまれていたので、長老たちは彼女の言うとおりに、そのまま答えただけだったから",
    4: "その話題をさけ、クラスの多くの人と同じ読み方をするように、留学生にていねいに、やさしくすすめる"
  }, x: {
    0: "広告を永久にやめて、これからはどの国にも何も流さないようにして、お金をためる",
    1: "イギリスの役所がかいた、ナイジェリアとティブの人々の土地の場所を示す正確な地図"
  } },
  "lan5": { q: {
    2: "何も感じない。贈り物はただなので気にしない",
    3: "贈り物はいつもとても高いので、ことわると、相手がせっかく使った大事なお金をむだにしてしまうことになるから",
    4: "人はただのコーヒーがきらいで、自分のお金で買ったコーヒーのほうがずっとおいしいと感じるから"
  }, x: {
    0: "結婚式はお金だけの問題で、ノートはあとで税金を払うために書いておく",
    1: "禁止が始まる前には、だれも一度もポトラッチを開いたことがなく、終わらせるものがはじめからなかったから"
  } },
  "lan6": { q: {
    2: "友だちに賛成していっしょに笑い、それ以上は何も聞かない。",
    3: "その地方の牛の肉には毒があったので、決まりは人が食べて病気になるのを、ただふせいでいただけだったから",
    4: "ただの迷信だと旅行者に賛成し、その動物をすぐに育てはじめるよう、村の人々に強く何度もすすめる"
  }, x: {
    0: "わかめは市場でいくらか。いちばん安いわかめはどこで買えて、家でどれくらい長く保存できるのか。",
    1: "大きな都市しか調べず、牛のいる農村には一度も行かなかったこと"
  } },
  "lan7": { q: {
    0: "妻の親の家で、子どもとずっといっしょに暮らす",
    2: "家族はどうでもいいと言い、そんな話し合いはむだなのでやめるようにすすめる。",
    4: "書類はまったく関係ない。家族はいつでも役所の窓口に行って、口で事情を説明すればすむことだから"
  }, x: {
    1: "モソは本当は存在せず、旅行作家が本をたくさん売るために、あとから作った話にすぎない"
  } },
  "lan8": { q: {
    2: "すぐに取引をやめて、時間をきちんと守るほかの会社を、新しくさがすことにする。",
    3: "空間にはまったく意味がないので、その気持ちは本人がかってに思いこんでいるだけにすぎないから",
    4: "おくれて入る人をチームから外し、時間をきちんと守る人だけで会議を進めるようにして、雑談はなくす"
  }, x: {
    0: "2人は遊んでいて、先に店のはしまで行ったほうが勝ちになる、というゲームをしている"
  } },
  "lan9": { q: {
    2: "承認の速さだけをはかり、ほかのことはまったく気にしないでおく。",
    3: "宣教師がしばらくして鉄の斧をすべて取りもどしたので、人々はまた石の斧を一から作らなければならなくなり、こまったから",
    4: "電話は人と人の関係や長老の立場に、何の影響もあたえないということ"
  }, x: {
    1: "祭りが大きな都市に移り、そこで毎年もっとにぎやかに開かれるようになったから"
  } },
  "lan10": { q: {
    2: "コーヒーには人に勉強させる力があり、飲むとだれでもよく集中できるからだ。",
    3: "アジアの台所のほうがおそく、料理人がアメリカの速いやり方を最後までちゃんと学ばなかったからだ",
    4: "自己成就予言。人々が人気になると信じたので、本当に人気になった"
  }, x: {
    0: "地元の文化は完全に消えて、どの国の町もまったく同じになり、ブランドも変わらなかった",
    1: "参与観察。お茶をいっしょに飲んで、その場でくわしく調べた"
  } },
  "lan11": { q: {
    1: "すべてうそなので、だれもがすぐにやめるべきだ。",
    2: "伝統は研究できない。人の心の中にあるただの気持ちにすぎないからだ。気にしなくてよい",
    3: "作られた伝統はいつもとても古いので、にせものになることは決してない、と言えるからだ",
    4: "大事なのは観光客だけで、地元の家族の楽しみは文化とはまったく関係がないということ"
  }, x: {
    0: "チケットはいくらで、一度に何人まで入れるか",
    1: "古くないので、本物の伝統ではないとして、すぐに卒業式から中止し、なかったことにする"
  } },
  "lan12": { q: {
    0: "研究室で論文を書いている、有名な科学者たちのようす",
    2: "説明書をもっと長くし、注意の文をたくさん足しておくこと。",
    3: "機械の紙がいつも切れていて、どんな指示を出しても、そもそもコピーがとれなかったからだ。",
    4: "すぐに紙を全部取り上げて、看護師が新しいアプリしか使えないようにしてしまうこと"
  }, x: {
    0: "機械は人より人をよくわかるので、計画どおりに人を動かせるということ。人は計画にしたがう",
    1: "ウェブサイトはそもそもためせないので、すぐに公開して、問題はあとで見つかったときに直せばよいこと"
  } },
  "lan13": { q: {
    0: "多くの人が、とむらいのために飛行機で遠くの町から行き来したからだ。",
    1: "とむらいが全国で法律によってすべて禁止された。",
    2: "新しい決まりを大きな字で書いたポスターだけを、町じゅうに送る。",
    3: "チームが葬るのがおそすぎて、遺体が何日も家に置かれたままになり、そこからウイルスがどんどん広がりつづけたから",
    4: "流行が終わるまで、すべての葬式を遠い外国に移して、そこでまとめて行う"
  }, x: {
    0: "流行が終わるまで、葬式を完全に禁止し、家族はだれも遺体に近づけないようにすること",
    1: "流行の中で本当に大事なのは、ワクチンと薬だけだということ"
  } },
  "lan14": { q: {
    1: "大学の学生だけが、線の長さを正しく、まちがえずに見ることができる。",
    3: "西洋の外で心理学の研究をすることは、どの国でも法律ではっきり禁止されていて、ほかの国ではまったくできなかったから",
    4: "アプリの説明を全部消して、どこの国でもすぐに同じものを売りはじめる"
  }, x: {
    1: "目と見え方は、どこで育っても、すべての人でまったく同じ",
    2: "自分の文化がふつうだと考え、自分の大学の学生だけを、なるべくたくさん集めて、ていねいに長く調べる"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('ant110', '2027-03', {
  "lan1": {"now":["Friends exchange gifts and favors in a long chain, not to profit but to stay close.","Malinowski found the kula ring was about relationships, not goods. Living with people still reveals meanings outsiders miss."],"nowj":["友だちどうしが、もうけでなく仲を保つために贈り物や頼みごとを長くやりとりする。","マリノフスキーは、クラは物でなく関係のためのものだと見つけた。人とともに暮らすことは今も、外の人が見落とす意味を明らかにする。"]},
  "lan2": {"now":["You read a description of your own daily routine written as if by a foreigner, and it looks strange.","Miner's Nacirema were Americans, seen through an outsider's eyes. Looking at your own culture as strange still reveals hidden habits."],"nowj":["自分の毎日の習慣を、外国人が書いたように説明した文を読み、変に見える。","マイナーのナシレマ族はアメリカ人を外から見たものだった。自分の文化を変なものとして見ると、今もかくれた習慣が見える。"]},
  "lan3": {"now":["A tourist laughs at a local food custom, and locals feel hurt.","Darius showed each people thinks its own customs are best. Cultural relativism still asks us to understand before judging."],"nowj":["旅行者が地元の食べ物の習慣を笑い、地元の人が傷つく。","ダレイオスは、どの民族も自分の習慣がいちばんと思うことを示した。文化相対主義は今も、裁く前に理解するよう求める。"]},
  "lan4": {"now":["A Hollywood movie is reinterpreted by audiences abroad in a way the makers never meant.","The Tiv elders retold Hamlet by their own rules about family and spirits. Stories are still understood through the listener's culture."],"nowj":["ハリウッド映画が海外の観客に、作り手が思いもしなかった形で解釈される。","ティヴの長老たちは、家族や霊についての自分たちの決まりでハムレットを語りなおした。物語は今も、聞き手の文化を通して理解される。"]},
  "lan5": {"now":["After a friend gives you a birthday gift, you feel you must give one back.","Mauss showed gifts create obligations that bind people together. Exchanging gifts still builds and tests relationships."],"nowj":["友だちに誕生日プレゼントをもらうと、お返しをしなければと思う。","モースは、贈り物が人を結びつける義務を生むと示した。贈り物のやりとりは今も、関係を作り、試す。"]},
  "lan6": {"now":["A food rule in one culture looks irrational to visitors from another.","Harris argued that India's cow rules had practical benefits for farmers. Customs that look strange can still make sense in their setting."],"nowj":["ある文化の食べ物の決まりが、ほかの文化から来た人には不合理に見える。","ハリスは、インドの牛の決まりは農家に実際の利点があると論じた。奇妙に見える習慣も今も、その環境では筋が通ることがある。"]},
  "lan7": {"now":["Families today take many forms: single parents, step-families, couples living apart.","The Mosuo organize families around the mother's household, with visiting partners. Family structures still vary widely across cultures."],"nowj":["いまの家族は、ひとり親、再婚家族、離れて暮らす夫婦など多くの形がある。","モソ人は母の家を中心に家族を組み、パートナーは通ってくる。家族の形は今も、文化によって大きくちがう。"]},
  "lan8": {"now":["In an international team, some see a five-minute delay as late and others don't.","Hall showed cultures use time and personal space differently. Misunderstandings in global work still often come from these silent rules."],"nowj":["国際チームで、5分の遅れを遅刻と見る人もいれば、そう見ない人もいる。","ホールは、文化によって時間と距離の使い方がちがうと示した。国際的な仕事の誤解は今も、この言葉にならない決まりから生まれることが多い。"]},
  "lan9": {"now":["A new app changes who has power in a workplace, not just how work is done.","Steel axes broke the Yir Yoront's links between elders, trade and status. New tools can still reshape social relations in unplanned ways."],"nowj":["新しいアプリが、仕事のやり方だけでなく職場のだれが力を持つかを変える。","鉄の斧は、イル・ヨロントの長老、交易、地位のつながりをこわした。新しい道具は今も、計画しない形で人間関係を作りかえうる。"]},
  "lan10": {"now":["A global chain in Seoul adds local menu items and becomes a teen hangout.","Watson found people in East Asia used McDonald's in their own local ways. Global brands are still reshaped by local culture."],"nowj":["ソウルのグローバルチェーンが、地元のメニューを加え、10代のたまり場になる。","ワトソンは、東アジアの人がマクドナルドを自分たちのやり方で使うと見つけた。世界的なブランドも今も、地元の文化で作りかえられる。"]},
  "lan11": {"now":["A \"traditional\" holiday custom turns out to have started only a few decades ago.","Hobsbawm showed many traditions were invented recently to build identity. Groups still create traditions to feel old and united."],"nowj":["「伝統的な」祝日の習慣が、実はほんの数十年前に始まったとわかる。","ホブズボームは、多くの伝統が一体感のために最近作られたと示した。集団は今も、古さとまとまりを感じるために伝統を作る。"]},
  "lan12": {"now":["A company watches real customers use its app and discovers unexpected problems.","Suchman showed people used the copier in ways designers never planned. Observing real users is still a key step in design."],"nowj":["会社が実際の客がアプリを使うのを見て、思わぬ問題を見つける。","サッチマンは、人が設計者の想定しない形でコピー機を使うと示した。実際の使い手を観察することは今も、設計の大事な段階だ。"]},
  "lan13": {"now":["Health workers adjust a vaccine campaign to fit local beliefs and leaders.","During Ebola, burials that respected local customs were safer and better accepted. Public health still works better with cultural understanding."],"nowj":["保健の担当者が、地元の信仰や指導者に合わせてワクチン運動を調整する。","エボラのとき、地元の習慣を尊重した埋葬はより安全で受け入れられた。公衆衛生は今も、文化の理解があるとうまくいく。"]},
  "lan14": {"now":["A study on \"human nature\" uses only university students from one country.","Henrich found most psychology studies used WEIRD people, who are unusual worldwide. Research still needs diverse samples to describe humanity."],"nowj":["「人間の本性」についての研究が、1つの国の大学生だけを調べる。","ヘンリックは、心理学の研究の多くが世界では特殊なWEIRDな人々を使っていると見つけた。研究は今も、人類を語るには多様な標本が必要だ。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('ant110', '2027-03', {"lan2":{"1":["An article describes a people whose homes have a shrine full of magic potions, where each morning they put hog hairs and powders into their mouths. Readers then realize it describes Americans brushing their teeth. What is the point?","Our own habits can look strange when described from outside.",["Dentists are dangerous.","Americans have no real culture of their own, so only faraway peoples are worth studying.","Brushing teeth is a religion."],"Miner's \"Nacirema\" joke shows that anthropology makes the familiar strange as well as the strange familiar."]},"lan10":{"1":["In 1990s Beijing, a meal at McDonald's became a special treat and a place for family celebrations, unlike in the United States. Which idea fits this best?","Localization: people give global things local meanings",["Colonization by a foreign power","Isolation from the world","Fast food making every culture in the world exactly the same"],"Watson's team found that global brands arrive everywhere, but people take them in and give them local meanings."],"x":{"0":["A global coffee chain opens in a city where people traditionally meet for long talks over tea. Based on the studies of McDonald's in East Asia, what is most likely?","Locals fit it into their own habits, and the chain changes too.",["Every branch is used exactly as in the US.","The chain fails at once.","The tea culture disappears completely, and soon every café in the city looks and works the same."],"Watson's team found customers changed the brand as much as the brand changed them."]}},"lan14":{"1":["Most people see two equal lines as different lengths because of the arrows at their ends, but some groups, such as San foragers, are barely fooled. What does this suggest about studies done mostly on American students?","Even basic seeing may vary, so their results may not fit all people.",["San foragers simply have better eyes, so the result says nothing about culture.","The lines really differ.","Everyone sees them alike."],"About 96 percent of psychology participants came from WEIRD societies; if even an illusion varies, results from them cannot be assumed to be universal."]}}, {"lan2":{"1":["ある論文が、家に魔法の薬でいっぱいの祭壇があり、毎朝そこでブタの毛のたばと粉を口に入れる人々をえがく。読み手は、それが歯をみがくアメリカ人のことだと気づく。言いたいことは？","自分の習慣も、外から書くと奇妙に見える。",["歯医者は危ない。","アメリカ人には自分の文化がないので、遠くの人々だけが研究する価値がある。","歯みがきは宗教だ。"],"マイナーの「ナシレマ」の冗談は、人類学が見なれたものを奇妙に見せる学問でもあることを示す。"]},"lan10":{"1":["1990年代の北京では、アメリカとちがい、マクドナルドの食事が特別なごちそうで、家族のお祝いの場所になった。いちばん合う考えは？","ローカル化：世界的なものに地元の意味をあたえる",["外国の力による植民地化","世界からの孤立","ファストフードが世界のすべての文化をまったく同じにすること"],"ワトソンのチームは、世界的なブランドはどこにでも来るが、人はそれを取り入れて地元の意味をあたえると見つけた。"],"x":{"0":["人々が昔からお茶を飲みながら長く話す町に、世界的なコーヒーのチェーン店ができる。東アジアのマクドナルドの研究から考えると、いちばんありそうなのは？","地元の人が自分たちの習慣に合わせて使い、店のほうも変わる。",["どの店もアメリカとまったく同じに使われる。","店はすぐにつぶれる。","お茶の文化は完全に消え、やがて町のどのカフェも同じ見た目と使われ方になる。"],"ワトソンのチームは、客がブランドを変えるのは、ブランドが客を変えるのと同じくらいだと見つけた。"]}},"lan14":{"1":["多くの人は、はしの矢じるしのせいで、同じ長さの2本の線をちがう長さに見る。でも、サンの狩猟採集民のように、ほとんどだまされない集団もある。おもにアメリカの学生で行われる研究について、何が言える？","見え方さえ人によってちがうので、その結果がすべての人に合うとはかぎらない。",["サンの人々はもともと目がよいだけで、この結果は、育った文化とはまったく関係がない。","線は本当に長さがちがう。","だれでも同じに見える。"],"心理学の参加者の約96%は WEIRD な社会の人だった。錯覚さえちがうなら、その結果をすべての人にあてはめることはできない。"]}});
