/* JPN 101 日本学入門 2027年3月版（2026-12-12、授業の物差し「全科目を95%に」の3月版の13こめ。BIO 110 と同じ形）。
   1月版・2月版がなかった科目なので、なぜ・問い・初見・書く課題と講の課題・期末30を1つの版で入れる。
   12月版から変えるもの（合格線・本文は同じ）：
   ・どの問いにも「なぜ」（w / wj）。各講に2問足して5問（q / qj。1問は「なぜ」、1問は初めて見る場面で使う問い）
   ・期末だけの初見の問いを各講2つ（ljp1・ljp14 は3つ）＝30（x / xj）。期末は30問
   ・ためしてみよう（tr）と見本の答え（tm）、講ごとの原典（refs）
   ・学習目標の1〜3つめの言い方を上げる（TW_EDG。2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
   ・講の課題：📜 原典（Aston『日本文学史』・Chamberlain『日本事物誌』と『日本口語便覧』・Griffis『ミカドの帝国』・Bird『日本奥地紀行』・
     Hearn『知られぬ日本の面影』・新渡戸『武士道』・岡倉『茶の本』・伊藤博文『憲法義解』英訳・日本国憲法・大江健三郎のノーベル賞講演・
     栗原（K. Kurihara）「うま味」（2015）・山内ほか「日本の過労関連疾患」（2017）・WHO と ILO の発表（2021）・総務省統計局『統計でみる日本（英語版）2025』・
     内閣府『防災白書（英語版）2025』・Unicode の絵文字 FAQ）と
     📘 教科書（OpenStax の World History 1/2・Introduction to Anthropology・Introduction to Sociology 3e・Psychology 2e・
     Organizational Behavior・Principles of Marketing の節と章末の問い）。書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。
     分は語数からの見積もり（教科書は約150語/分、今の文書は約130語/分、古い原典は約120語/分、章末の問いは15分）。原典と教科書は英語。
     100年以上前の本は、その時代の見方（かたより・まちがい）もふくめて読み、今の資料とくらべる。 */
(() => {
  const ID = 'jpn101', ED = '2027-03', PM = 10;
  const BK = {
    an: ['Introduction to Anthropology', 'introduction-anthropology'], soc: ['Introduction to Sociology 3e', 'introduction-sociology-3e'],
    wh1: ['World History Volume 1', 'world-history-volume-1'], wh2: ['World History Volume 2', 'world-history-volume-2'],
    psy: ['Psychology 2e', 'psychology-2e'], ob: ['Organizational Behavior', 'organizational-behavior'], mk: ['Principles of Marketing', 'principles-marketing']
  };
  const OS = b => 'https://openstax.org/books/' + BK[b][1] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax『${BK[b][0]}』${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = { 'critical-thinking-questions': 'Critical Thinking Questions', 'check-your-understanding-questions': 'Check Your Understanding Questions',
    'review-questions': 'Review Questions', 'section-quiz': 'Section Quiz', 'short-answer': 'Short Answer', 'critical-thinking-exercises': 'Critical Thinking Exercises' };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const qp = (b, ch, kind, m) => [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, RQ[0], 'tb'],
    [`OpenStax『${BK[b][0]}』第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const IA = id => 'https://archive.org/details/' + id;
  const AST = (part, partj, m, q, qj) => src(`W. G. Aston, A History of Japanese Literature (1899), ${part}`, `W・G・アストン『日本文学史』（1899年）${partj}（英語）`, IA('historyofjapanes00astouoft'), m, q, qj);
  const TJ = (part, partj, m, q, qj) => src(`Basil Hall Chamberlain, Things Japanese (5th ed., 1905), ${part}`, `バジル・ホール・チェンバレン『日本事物誌』（1905年第5版）${partj}（英語）`, IA('thingsjapanesebe00chamuoft'), m, q, qj);
  const GRM = (part, partj, m, q, qj) => src(`William Elliot Griffis, The Mikado’s Empire (first ed. 1876; 1895 edition), ${part}`, `ウィリアム・グリフィス『ミカドの帝国』（初版1876年。1895年版）${partj}（英語）`, IA('mikadosempire00grif'), m, q, qj);
  const HB = (part, partj, m, q, qj) => src(`Statistics Bureau of Japan, Statistical Handbook of Japan 2025, ${part}`, `総務省統計局『統計でみる日本（英語版）2025』${partj}（英語）`, 'https://www.stat.go.jp/english/data/handbook/pdf/2025all.pdf', m, q, qj);
  const D = {
    ljp1: {
      w: ['Hiragana grew from fast, cursive handwriting of whole Chinese characters; katakana came from parts of characters.',
        'Kana was linked to women at the Heian court, so writing as a woman let Tsurayuki write freely in Japanese instead of Chinese.',
        'Modern Japanese normally mixes kanji, hiragana and katakana in one sentence, so a sign with all three is ordinary.'],
      wj: ['ひらがなは漢字全体をくずして速く書いた形から、カタカナは漢字の一部から生まれた。',
        '平安の宮廷でかなは女性と結びついていたので、女のふりをすれば、紀貫之は漢文でなく日本語で自由に書けた。',
        '今の日本語はふつう、1つの文に漢字・ひらがな・カタカナをまぜる。3つある看板はふつう。'],
      q: [['Why did Japanese need sound symbols (kana) even though it already used Chinese characters?', 'Japanese grammar has many endings and particles that Chinese characters could not show easily, so sound signs filled the gap', ['Because Chinese characters were banned', 'Because Japanese had no spoken language', 'Because kana was older than kanji'], 'Chinese and Japanese grammar differ; kana writes the parts Chinese lacks.'],
        ['A modern author wants to write a diary in the voice of a different person to say things they could not say as themselves. Which Heian work used the same trick?', 'The Tosa Diary, in which Ki no Tsurayuki wrote as a woman', ['The Tale of Genji, written by an emperor', 'A Chinese law code', 'A shogun’s letter to Perry'], 'Tsurayuki borrowed a woman’s voice to write in kana.']],
      qj: [['日本語はすでに漢字を使っていたのに、なぜ音の文字（かな）が必要だったのか。', '日本語の文法には語尾や助詞が多く、漢字ではうまく書けないので、音の文字がそのすきまをうめた', ['漢字が禁止されたから', '日本語に話しことばがなかったから', 'かなが漢字より古かったから'], '中国語と日本語の文法はちがう。かなは中国語にない部分を書く。'],
        ['ある作家が、自分ではないだれかの声で日記を書き、自分としては言えないことを言いたい。同じ工夫をした平安の作品は？', '紀貫之が女として書いた『土佐日記』', ['天皇が書いた『源氏物語』', '中国の法典', 'ペリーへの将軍の手紙'], '紀貫之は、かなで書くために女の声を借りた。']],
      x: [['Aston (1899) says Tsurayuki opened the Tosa Diary by saying that diaries are commonly written by men and this is "an attempt to write a woman’s diary." What does Aston say this really meant?', 'That it was written in the Japanese language and script (kana), not in Chinese', ['That Tsurayuki was a woman', 'That the diary was about cooking', 'That women could not read'], 'The "woman’s diary" marked the choice of language and script.'],
        ['Aston compares Murasaki Shikibu with the English novelist Richardson. What kind of book does this comparison say The Tale of Genji is?', 'A realistic novel of everyday (court) life and feelings, not a fantastic adventure', ['A book of laws', 'A collection of war songs', 'A dictionary of Chinese characters'], 'Aston calls it a novel, "the prose epic of real life."'],
        ['Chamberlain (1905) writes that very few books are in hiragana alone and none in katakana alone. Which modern habit does this match?', 'Mixing Chinese characters with kana in the same text', ['Writing only in the Latin alphabet', 'Writing only in katakana', 'Using no Chinese characters at all'], 'Mixed script was already normal by 1905 and still is.']],
      xj: [['アストン（1899）は、紀貫之が『土佐日記』を「日記はふつう男が書くが、これは女の日記をこころみる」と書き始めたと言う。アストンはこれが本当は何を意味したと言うか。', '漢文ではなく、日本語とその文字（かな）で書いたということ', ['紀貫之が女性だった', '料理の日記だった', '女性は読めなかった'], '「女の日記」は、ことばと文字のえらび方のしるし。'],
        ['アストンは紫式部をイギリスの小説家リチャードソンにくらべる。このくらべは『源氏物語』をどんな本だと言っているか。', '（宮廷の）日々のくらしと気持ちを描く、写実の小説。ふしぎな冒険の話ではない', ['法律の本', '戦の歌集', '漢字の辞書'], 'アストンはそれを「現実の生活の散文の叙事詩」と言われる小説とよぶ。'],
        ['チェンバレン（1905）は、ひらがなだけの本はごく少なく、カタカナだけの本はないと書く。今のどんな習慣に合うか。', '同じ文の中で漢字とかなをまぜること', ['ローマ字だけで書くこと', 'カタカナだけで書くこと', '漢字をまったく使わないこと'], 'まぜ書きは1905年にすでにふつうで、今もそう。']],
      f: { tr: 'Write one short diary entry (five sentences) about today in the voice of someone else: a parent, a pet, a stranger on the bus. Then write three sentences: what you could say in that voice that you would not say as yourself, and why Tsurayuki might have needed the same freedom.',
        trj: '今日のことを、ほかのだれかの声で短い日記（5文）に書く：親、ペット、バスで見た知らない人など。それから3文：その声でなら言えて、自分としては言わないことは何か、紀貫之がなぜ同じ自由を必要としたのかもしれないか。',
        tm: 'As my cat: "The human left at eight and came back at seven, smelling of trains. She looked at her phone more than at me. I sat on her papers to save her. She sighed, then laughed. I allowed one scratch behind the ears." In the cat’s voice I could admit that I spend too much time on my phone. Tsurayuki, writing as a woman in kana, could show grief for his daughter that a male official writing in Chinese was not expected to show.',
        tmj: '自分のねことして：「人間は8時に出て7時に帰ってきた。電車のにおい。わたしよりスマホを見ている。紙の上にすわって助けてやった。ため息をつき、それから笑った。耳のうしろを1回かかせてやった。」ねこの声なら、スマホを見すぎだとみとめられた。紀貫之も、かなの女の声だからこそ、漢文を書く男の役人には期待されない、娘を失った悲しみを書けた。',
        refs: ['Ki no Tsurayuki, Tosa Nikki (935)', 'W. G. Aston, A History of Japanese Literature (1899)', 'Basil Hall Chamberlain, Things Japanese (1905)'] },
      ...RD(AST('Book III, Chapter III, the section on the "Tosa Nikki"', 'の第3編第3章「土佐日記」のところ', 20,
        'How does Tsurayuki begin his diary, and what does Aston say this means? Find one moment in the diary that shows feeling rather than official duty.', '紀貫之は日記をどう始め、アストンはそれが何を意味すると言うか。役目ではなく気持ちが出ている場面を1つ見つける。'),
        AST('Book III, Chapter IV, "Genji Monogatari"', 'の第3編第4章「源氏物語」', 31,
          'What does Aston praise in Murasaki Shikibu, and what does he find hard for readers? Do you agree with his comparison to Western novelists?', 'アストンは紫式部の何をほめ、読者にとって何がむずかしいと言うか。西洋の小説家とのくらべに賛成か。'),
        TJ('entry "Writing"', 'の項目「文字」', 23,
          'How does Chamberlain explain the origin of katakana and hiragana? What does he say about mixing scripts in books?', 'チェンバレンはカタカナとひらがなの起こりをどう説明するか。本の中で文字をまぜることについて何と言うか。'),
        tb('wh1', '12.3', 'Border States: Sogdiana, Korea, and Japan', '12-3-border-states-sogdiana-korea-and-japan', 34,
          'What did Heian Japan take from Tang China, and what did it make its own? Give two examples.', '平安の日本は唐から何を取り入れ、何を自分のものにしたか。例を2つ。'),
        qp('wh1', 12, 'check-your-understanding-questions', 15)),
      px: [['What are the three scripts of modern Japanese and their main jobs?', 'Kanji for meaning, hiragana for grammar, katakana for foreign words and emphasis.', 'Each script has a role.'],
        ['Where did katakana come from?', 'Small parts of Chinese characters used by monks.', 'Hiragana came from cursive writing.'],
        ['In which year did Tsurayuki write the Tosa Diary?', '935.', 'A Heian-period diary.'],
        ['In the Heian court, what script did men use for official writing?', 'Chinese.', 'Kana was linked to women.'],
        ['Who wrote The Tale of Genji?', 'Murasaki Shikibu.', 'A court woman, around the year 1000.'],
        ['Why is Genji often called one of the first novels?', 'It is a long prose story about realistic characters and their feelings.', 'Not a myth or chronicle.']],
      pxj: [['今の日本語の3つの文字と、そのおもな役目は？', '漢字は意味、ひらがなは文法、カタカナは外来語と強調。', 'それぞれに役がある。'],
        ['カタカナはどこから来たか。', '僧が使った漢字の小さな一部。', 'ひらがなはくずし書きから。'],
        ['紀貫之が『土佐日記』を書いたのは何年か。', '935年。', '平安時代の日記。'],
        ['平安の宮廷で、男は公の文書をどの文字で書いたか。', '漢文。', 'かなは女性と結びついていた。'],
        ['『源氏物語』を書いたのはだれか。', '紫式部。', '1000年ごろの宮廷の女性。'],
        ['『源氏物語』が最初の小説の1つとよばれるのはなぜか。', '写実的な人物とその気持ちを描く長い散文の物語だから。', '神話や年代記ではない。']]
    },
    ljp2: {
      w: ['During sakoku the Dutch were the only Europeans allowed to trade, and only from Dejima, a small island in Nagasaki harbor.',
        'Edo grew to over a million people in the 1700s, one of the largest cities in the world.',
        'A "closed" country still had rich culture: kabuki, woodblock prints and a large reading public.'],
      wj: ['鎖国のあいだ、貿易を許されたヨーロッパ人はオランダ人だけで、場所は長崎の出島だけだった。',
        '江戸は1700年代に人口100万人をこえ、世界でもっとも大きな町の1つになった。',
        '「閉じた」国にも豊かな文化があった：歌舞伎、浮世絵、多くの読者。'],
      q: [['Why did the Tokugawa rulers limit contact with Europeans in the 1630s?', 'They feared Christianity and foreign power would weaken their control, so they kept trade under strict watch', ['Because Europeans refused to trade', 'Because Japan had no ports', 'Because the emperor wanted war'], 'Control and stability were the goals; trade with China, Korea and Ryukyu went on.'],
        ['A historian calls Edo-period Japan "completely cut off from the world." Using the lecture, what is the best correction?', 'Trade continued with China, Korea, the Ryukyu Kingdom and the Dutch at Dejima, so "limited" fits better than "cut off"', ['Japan traded freely with every country', 'Japan had no contact even with China', 'Only the British could visit'], 'Sakoku controlled contact; it did not end it.']],
      qj: [['1630年代に徳川の支配者がヨーロッパ人との接触を制限したのはなぜか。', 'キリスト教と外国の力が支配を弱めるのをおそれ、貿易をきびしく見張ったから', ['ヨーロッパ人が貿易をことわったから', '日本に港がなかったから', '天皇が戦争をのぞんだから'], '目的は支配と安定。中国・朝鮮・琉球との貿易はつづいた。'],
        ['ある歴史家が江戸時代の日本を「世界から完全に切りはなされていた」と言う。講から、いちばんよい直し方は？', '中国・朝鮮・琉球、出島のオランダとの貿易はつづいたので、「切りはなされた」より「制限された」が合う', ['どの国とも自由に貿易した', '中国とさえ接触がなかった', 'イギリス人だけが来られた'], '鎖国は接触を管理したが、終わらせたのではない。']],
      x: [['In The Mikado’s Empire, Griffis says the events since Perry had "their sources in a number of distinct movements" and that "long before the advent of Perry" thinkers had "definite conceptions" of overthrowing the shogun and restoring the emperor. What does this suggest?', 'Perry did not create the Restoration from nothing; ideas and rivalries inside Japan had been building for a long time, and his arrival sped them up', ['Japan had no politics until 1853', 'Perry planned the Meiji Restoration himself', 'The shogun asked Perry to come'], 'An outside shock works on forces that already exist inside a country.'],
        ['The shogun’s government fell within fifteen years of Perry’s visit (1853 to 1868). Which explanation fits the lecture and Griffis best?', 'Forced opening showed the shogunate could not protect the country, and rivals used that weakness to restore the emperor', ['Perry personally removed the shogun', 'The shogun retired because of old age only', 'The Dutch took over Edo'], 'An outside shock plus inside rivals brought the Restoration.']],
      xj: [['グリフィスは『ミカドの帝国』で、ペリー以後のできごとは「いくつものちがう動き」に源があり、「ペリーの来航のずっと前から」将軍をたおし天皇の政治をもどす「はっきりした考え」を持つ思想家がいたと書く。何を示すか。', 'ペリーは維新を無から作ったのではない。日本の中の考えと対立が長く育っていて、来航がそれを早めた', ['1853年まで日本に政治はなかった', 'ペリー自身が明治維新を計画した', '将軍がペリーに来るようたのんだ'], '外からの衝撃は、国の中にすでにある力にはたらく。'],
        ['ペリーの来航から15年で（1853〜1868）将軍の政府はたおれた。講とグリフィスにいちばん合う説明は？', '力ずくの開国で幕府が国を守れないことが見え、対立する勢力がその弱さを使って天皇の政治をもどした', ['ペリーが自分で将軍をやめさせた', '将軍は年のせいだけで引退した', 'オランダ人が江戸をのっとった'], '外からの衝撃と、内の対立が維新をもたらした。']],
      f: { tr: 'Imagine your town can trade with only one foreign country for the next ten years. Write five sentences: which country you choose, what you would gain, what you would lose, what new things local people might invent because of the limit, and one way this resembles Edo Japan.',
        trj: 'あなたの町が、これから10年、外国1か国としか貿易できないと想像する。5文で書く：どの国をえらぶか、何を得るか、何を失うか、制限のせいで町の人が新しく生み出しそうなもの、江戸の日本に似ているところ1つ。',
        tm: 'I would choose Vietnam, because we already trade food and phones. We would gain cheap rice and coffee and a strong partner nearby. We would lose many medicines and games from America and Europe. Local people might invent our own apps and grow more of our own fruit. Like Edo Japan, a limit on outside goods could push us to build our own culture, as kabuki and woodblock prints grew there.',
        tmj: 'ベトナムをえらぶ。すでに食べ物と電話を取引しているから。安い米とコーヒーと、近い強い相手を得る。アメリカやヨーロッパの薬やゲームの多くを失う。町の人は自分たちのアプリを作り、果物をもっと育てるかもしれない。江戸の日本で歌舞伎や浮世絵が育ったように、外の品の制限が自分たちの文化を作る力になりうる。',
        refs: ['William Elliot Griffis, The Mikado’s Empire (1876)', 'OpenStax, World History Volume 2, 2.3'] },
      ...RD(GRM('Book I, Chapter XXV, "Christianity and Foreigners" (the part on the expulsions and Deshima)', 'の第1編第25章「キリスト教と外国人」（追放と出島のところ）', 30,
        'Why, according to Griffis, did the shoguns expel missionaries and limit trade? How fair is his account to the Japanese side?', 'グリフィスによると、将軍はなぜ宣教師を追い出し貿易を制限したか。かれの説明は日本側に公平か。'),
        GRM('Book I, Chapter XXVIII, "The Recent Revolutions in Japan" (the part on Perry and the treaties)', 'の第1編第28章「日本の最近の革命」（ペリーと条約のところ）', 27,
          'Which "distinct movements" does Griffis list as the sources of the changes after Perry? How did the treaties shake the shogun’s authority?', 'ペリー以後の変化の源として、グリフィスはどんな「ちがう動き」をあげるか。条約はなぜ将軍の権威をゆるがせたか。'),
        tb('wh2', '2.3', 'Exchange in East Asia', '2-3-exchange-in-east-asia', 47,
          'How did the Tokugawa control foreign trade, and what did Japan still import and learn? Use the section’s examples.', '徳川は外国貿易をどう管理し、日本はそれでも何を輸入し学んだか。節の例を使う。'),
        qp('wh2', 2, 'check-your-understanding-questions', 15)),
      px: [['Who ruled Japan in the Edo period?', 'The Tokugawa shoguns.', 'From 1603 to 1868.'],
        ['What does sakoku mean?', 'Closed country.', 'A name for the policy of limited contact.'],
        ['Which countries still traded with Japan?', 'China, Korea, the Ryukyu Kingdom and the Dutch.', 'Contact was limited, not ended.'],
        ['Name two forms of Edo culture.', 'Kabuki theater and woodblock prints.', 'Plus popular books.'],
        ['When did Perry arrive, and what did Japanese call his ships?', '1853; the black ships.', 'Steam-powered warships.'],
        ['What did Perry demand?', 'That Japan open its ports.', 'The opening led to treaties.']],
      pxj: [['江戸時代に日本をおさめたのは？', '徳川の将軍。', '1603年から1868年。'],
        ['鎖国とはどういう意味か。', '閉じた国。', '接触を制限する政策の名。'],
        ['日本と貿易をつづけた国は？', '中国・朝鮮・琉球王国・オランダ。', '接触は制限で、終わりではない。'],
        ['江戸の文化を2つ。', '歌舞伎と浮世絵。', '人気の本も。'],
        ['ペリーが来たのはいつで、日本人はその船を何とよんだか。', '1853年。黒船。', '蒸気で動く軍艦。'],
        ['ペリーは何を求めたか。', '港を開くこと。', '開国は条約につながった。']]
    },
    ljp3: {
      w: ['The Iwakura Mission traveled through the United States and Europe for almost two years to study how modern states worked.',
        'Japan’s first railway, between Tokyo and Yokohama, opened in 1872.',
        'Meiji leaders studied many countries and mixed ideas instead of copying one model exactly.'],
      wj: ['岩倉使節団は、近代の国がどう動くかを学ぶため、2年近くアメリカとヨーロッパを回った。',
        '日本最初の鉄道は1872年に東京と横浜のあいだに開いた。',
        '明治の指導者は、1つの手本をそのまままねず、多くの国を学んで考えを組み合わせた。'],
      q: [['Why did the Meiji leaders send so many top officials abroad at once, even though it left the government short-handed at home?', 'They needed to see modern institutions with their own eyes and to begin revising the unequal treaties, so the knowledge was worth the risk', ['Because they wanted a holiday', 'Because Japan had already finished modernizing', 'Because foreign countries forced them'], 'Leaders who had seen factories, schools and parliaments could push reforms faster.'],
        ['A new city wants modern schools, railways and a parliament within twenty years. Using the Meiji case, what is a risk the lecture warns about?', 'Fast modernization can also feed military power and lead toward empire and war', ['Modernization never has risks', 'Schools always make people poorer', 'Railways cannot be built quickly'], 'The lecture says Meiji speed amazed the world but also led toward empire and war.']],
      qj: [['明治の指導者は、国内が手うすになるのに、なぜ一度に多くの高官を外国に送ったのか。', '近代のしくみを自分の目で見て、不平等条約の見直しも始める必要があり、その知識は危険に見合ったから', ['休みがほしかったから', '日本はもう近代化を終えていたから', '外国に強制されたから'], '工場・学校・議会を見た指導者は改革を速く進められた。'],
        ['ある新しい町が、20年以内に近代の学校・鉄道・議会をほしいと考えている。明治の例から、講が注意する危険は？', '速い近代化は軍の力も育て、帝国と戦争に向かうことがある', ['近代化に危険はない', '学校はいつも人を貧しくする', '鉄道は早く作れない'], '講は、明治の速さは世界をおどろかせたが、帝国と戦争にもつながったと言う。']],
      x: [['In The Mikado’s Empire, Griffis writes that the Iwakura embassy set out "to visit the courts of the fifteen nations having treaties" with Japan and that a letter signed by the emperor was presented in Washington in March 1872. What was new about this mission?', 'For the first time Japan was represented abroad by top leaders with full powers, studying and negotiating as an equal', ['It was a trade fair for silk only', 'It was Japan’s first contact with any foreign country', 'It was sent by the shogun'], 'Griffis calls it an embassy "at once august and plenipotentiary."'],
        ['Article 1 of the 1889 Constitution says the Empire is "reigned over and governed by a line of Emperors unbroken for ages eternal." How does this differ from Japan’s constitution today?', 'Today sovereignty rests with the people, and the emperor is a symbol of the state', ['Nothing has changed', 'Japan now has no emperor', 'The shogun now rules'], 'The 1947 constitution moved sovereignty from the emperor to the people.']],
      xj: [['グリフィスは『ミカドの帝国』で、岩倉の使節団が「日本と条約を結ぶ15か国の宮廷を訪ねる」ために出発し、1872年3月にワシントンで天皇の署名した手紙をわたしたと書く。この使節団の新しさは何か。', 'はじめて、全権を持つ最高の指導者たちが外国で日本を代表し、対等に学び交渉した', ['絹だけの見本市', '日本がどの外国とも初めて接触した', '将軍が送った'], 'グリフィスはそれを「尊く、全権を持つ」使節とよぶ。'],
        ['1889年の憲法の第1条は、帝国は「万世一系の天皇がこれを統治する」と言う。今の日本の憲法とどうちがうか。', '今は主権が国民にあり、天皇は国の象徴', ['何も変わらない', '今の日本に天皇はいない', '今は将軍がおさめる'], '1947年の憲法は主権を天皇から国民へ移した。']],
      f: { tr: 'Pick one place or group you could learn from (a school abroad, a successful club, another company). Plan a two-week "mini Iwakura Mission" for yourself. Write five sentences: where you would go, three things you would study, one idea you would bring back and adapt, and one thing you would decide not to copy.',
        trj: '学べそうな場所やグループを1つえらぶ（外国の学校、うまくいっているクラブ、ほかの会社）。自分のための2週間の「ミニ岩倉使節団」を計画する。5文で書く：どこへ行くか、学ぶこと3つ、持ち帰って作りかえる考え1つ、まねしないと決めること1つ。',
        tm: 'I would spend two weeks at a public library in Helsinki. I would study how it lends tools as well as books, how staff help people without computers, and how the space stays quiet and open at once. I would bring back the idea of lending tools, adapted to my neighborhood by starting with five shared tools in our apartment office. I would not copy the very long opening hours, because we do not have enough volunteers.',
        tmj: 'ヘルシンキの公共図書館で2週間すごす。本だけでなく道具も貸すしくみ、パソコンのない人をスタッフがどう助けるか、静かさと開かれた感じを同時にどう保つかを学ぶ。道具を貸す考えを持ち帰り、うちのマンションの管理室で5つの道具を共有するところから近所に合わせて始める。とても長い開館時間はまねしない。ボランティアが足りないから。',
        refs: ['William Elliot Griffis, The Mikado’s Empire (1876)', 'Hirobumi Ito, Commentaries on the Constitution of the Empire of Japan (1889)', 'OpenStax, World History Volume 2, 9.3'] },
      ...RD(GRM('Book I, Chapter XXVIII, "The Recent Revolutions in Japan" (the part from the fall of the shogunate to the Iwakura embassy)', 'の第1編第28章「日本の最近の革命」（幕府の終わりから岩倉使節団まで）', 44,
        'List the reforms Griffis describes after 1868 in order. Which does he admire most, and where does his own Western pride show?', '1868年後にグリフィスが書く改革を順にあげる。かれがいちばんほめるのはどれで、西洋人としての自負が出ているのはどこか。'),
        src('Hirobumi Ito, Commentaries on the Constitution of the Empire of Japan (trans. Miyoji Ito, 1889; 1906 edition): the Imperial Oath, the Imperial Speech, the Preamble, and Articles 1, 4 and 29', '伊藤博文『憲法義解』英訳（伊東巳代治訳、1889年。1906年版）の告文・勅語・上諭と、第1・4・29条（英語）', IA('commentariesonco00itohuoft'), 15,
          'Where does the 1889 Constitution place sovereignty? What rights does Article 29 give, and what words limit them?', '1889年の憲法は主権をどこに置くか。第29条はどんな権利をあたえ、どのことばがそれを制限しているか。'),
        tb('wh2', '9.3', 'Colonial Empires', '9-3-colonial-empires', 46,
          'How did Meiji Japan become an imperial power? Connect its modernization to its wars with China and Russia.', '明治の日本はどのように帝国の力になったか。近代化を清・ロシアとの戦争につなげる。'),
        qp('wh2', 9, 'check-your-understanding-questions', 15)),
      px: [['What was the Meiji Restoration (1868)?', 'The return of power to the emperor and the start of rapid modernization.', 'The end of the shogunate.'],
        ['When did the Iwakura Mission set out, and how long did it travel?', '1871; almost two years.', 'Across the US and Europe.'],
        ['Who was Tsuda Umeko?', 'A six-year-old girl sent to study in America who later founded a college for women.', 'Part of the mission.'],
        ['What began in 1872 besides the railway?', 'A national school system.', 'Education spread fast.'],
        ['When did the Meiji Constitution come?', '1889.', 'Asia’s early modern constitution.'],
        ['What happened to the samurai class?', 'It was ended.', 'Old status lines were removed.']],
      pxj: [['明治維新（1868）とは？', '天皇に権力をもどし、速い近代化を始めたこと。', '幕府の終わり。'],
        ['岩倉使節団が出発したのはいつで、どれくらい旅したか。', '1871年。2年近く。', 'アメリカとヨーロッパを回った。'],
        ['津田梅子とはだれか。', 'アメリカに留学した6歳の少女で、のちに女子のための学校をつくった。', '使節団の一員。'],
        ['1872年に鉄道のほかに始まったのは？', '全国の学校制度。', '教育が速く広まった。'],
        ['明治憲法はいつか。', '1889年。', 'アジアの早い近代憲法。'],
        ['武士の身分はどうなったか。', 'なくなった。', '古い身分の線が消された。']]
    },
    ljp4: {
      w: ['The Tokaido Shinkansen began running on October 1, 1964, nine days before the Tokyo Olympics opened.',
        '"The lost decades" are the years of slow growth and falling prices after the land and stock bubble burst around 1990.',
        'Fast growth was followed by a burst bubble and slow decades, so "growth forever" is wrong.'],
      wj: ['東海道新幹線は1964年10月1日、東京オリンピックの開会の9日前に走り始めた。',
        '「失われた数十年」は、1990年ごろ土地と株のバブルがはじけたあとの、成長がおそく物価が下がった年月。',
        '速い成長のあと、バブルがはじけ、おそい年月がつづいた。「ずっと成長」はまちがい。'],
      q: [['Why did Japan want the Shinkansen to open just before the 1964 Olympics?', 'It showed the world that Japan had recovered from war and could lead in technology', ['Because athletes needed the train only', 'Because the Olympics required a train by law', 'Because there were no roads'], 'The lecture calls it a message: Japan was back.'],
        ['Suppose land and stock prices in a country rise much faster than incomes for several years, and banks lend heavily against land. Using Japan’s case, what risk should policymakers watch?', 'A bubble that can burst and leave banks and companies with bad debts and years of slow growth', ['Prices will rise forever', 'Banks will have too much safe money', 'Nothing, because land never loses value'], 'Japan’s bubble burst around 1990 and the financial system nearly collapsed.']],
      qj: [['日本が1964年のオリンピックの直前に新幹線を開きたかったのはなぜか。', '戦争から立ちなおり、技術で先頭に立てることを世界に見せるため', ['選手だけが乗るから', 'オリンピックの規則で電車が必要だから', '道路がなかったから'], '講はそれを「日本はもどってきた」というメッセージとよぶ。'],
        ['ある国で、土地と株の値段が何年も所得よりずっと速く上がり、銀行が土地を担保にたくさん貸しているとする。日本の例から、政策をつくる人が見るべき危険は？', 'はじけるバブル。銀行と会社に不良債権が残り、成長のおそい年が何年もつづく', ['値段は永久に上がる', '銀行に安全なお金が多すぎる', '土地は値下がりしないので何もない'], '日本のバブルは1990年ごろはじけ、金融のしくみはたおれかけた。']],
      x: [['The Statistical Handbook of Japan reports that national wealth rose from 5.6 times GDP at the end of 1980 to 8.0 times GDP at the end of 1990, "owing to increasing land and stock prices." What does this show?', 'Much of the late-1980s wealth was asset-price inflation, which could vanish when prices fell', ['Factories had become eight times bigger', 'Japan’s population grew eight times', 'GDP fell to zero'], 'Wealth that grows faster than output often reflects a bubble.'],
        ['The 1946 Constitution (in force 1947) says in Article 9 that the Japanese people "forever renounce war as a sovereign right of the nation." How did this connect to postwar growth?', 'Spending little on the military let the country focus resources on rebuilding industry and living standards', ['It forced Japan to spend most of its budget on weapons', 'It banned all factories', 'It had nothing to do with the economy'], 'Low defense spending is one common explanation for fast postwar growth, along with US support and high saving.']],
      xj: [['『統計でみる日本』は、国の富（国富）が1980年末にGDPの5.6倍から、1990年末に8.0倍になったのは「土地と株の値上がりによる」と書く。何を示すか。', '1980年代後半の富の多くは資産の値上がりで、値段が下がれば消えうるものだった', ['工場が8倍になった', '人口が8倍になった', 'GDPがゼロになった'], '生産より速く増える富は、バブルを映していることが多い。'],
        ['1946年の憲法（1947年施行）の第9条は、日本国民は「国権の発動たる戦争……を永久に放棄する」と言う。戦後の成長とどうつながるか。', '軍にあまりお金を使わず、産業とくらしの立てなおしに力を集められた', ['予算の大半を武器に使わされた', '工場をすべて禁じた', '経済とは関係ない'], '防衛費の少なさは、アメリカの支えや高い貯蓄とならんで、戦後の速い成長のよくある説明の1つ。']],
      f: { tr: 'Find one big event in your country (an Olympics, a World Cup, an Expo, a new bridge) that was used to send a message to the world. Write five sentences: what was built, what message it sent, who paid, what happened to the place ten years later, and whether it was worth it.',
        trj: '自分の国で、世界にメッセージを送るために使われた大きなできごとを1つさがす（オリンピック、ワールドカップ、万博、新しい橋）。5文で書く：何を作ったか、どんなメッセージか、だれが払ったか、10年後その場所はどうなったか、それだけの価値があったか。',
        tm: 'Seoul hosted the 1988 Olympics and built the Olympic Park and new subway lines. The message was that Korea was a modern, democratic country, just a year after the 1987 protests. Taxpayers and big companies paid. Ten years later the park was full of families and the subway lines carried millions, though some venues were rarely used. I think it was worth it, because the transport lasted, like the Shinkansen did for Japan.',
        tmj: 'ソウルは1988年のオリンピックで、オリンピック公園と新しい地下鉄の線を作った。メッセージは、1987年の抗議の1年後に、韓国が近代的で民主的な国になったということ。払ったのは納税者と大企業。10年後、公園は家族でいっぱいで、地下鉄は何百万人を運んだが、使われない会場もあった。新幹線が日本に残ったように交通が残ったので、価値があったと思う。',
        refs: ['Constitution of Japan (1946)', 'Statistics Bureau of Japan, Statistical Handbook of Japan 2025', 'OpenStax, World History Volume 2, 13.4'] },
      ...RD(src('The Constitution of Japan (1946, in force 1947): Preamble and Articles 1, 9, 11, 14, 25 and 26 (Constitute Project)', '日本国憲法（1946年公布、1947年施行）の前文と第1・9・11・14・25・26条（Constitute Project、英語）', 'https://www.constituteproject.org/constitution/Japan_1946', 10,
        'Where does this constitution place sovereignty? What does Article 9 renounce? Compare Article 1 with Article 1 of the 1889 Constitution.', 'この憲法は主権をどこに置くか。第9条は何を放棄するか。第1条を1889年の憲法の第1条とくらべる。'),
        HB('Chapter 3 "Economy," sections 1–3 (economic development, the bubble economy and its collapse, trends after the collapse)', 'の第3章「経済」第1〜3節（経済の発展、バブル経済とその崩壊、崩壊後の動き）', 15,
          'Describe three stages of Japan’s economy since 1945 in the handbook’s words. What caused the bubble, and what made the recovery hard?', '1945年からの日本経済の3つの段階を、ハンドブックのことばで説明する。バブルの原因は何で、立ちなおりをむずかしくしたのは何か。'),
        tb('wh2', '13.4', 'Out of the Ashes', '13-4-out-of-the-ashes', 33,
          'How did occupation reforms and the Cold War shape Japan’s recovery? Name two reforms.', '占領下の改革と冷戦は日本の回復をどう形づくったか。改革を2つあげる。'),
        tb('wh2', '15.1', 'A Global Economy', '15-1-a-global-economy', 46,
          'What role did Japan play in the global economy after 1970? What does the section say about its later slowdown?', '1970年以後、日本は世界経済でどんな役をはたしたか。のちの減速について節は何と言うか。'),
        qp('wh2', 13, 'check-your-understanding-questions', 15)),
      px: [['When did Japan surrender in the Second World War?', '1945.', 'Cities had been burned.'],
        ['What was special about the 1964 Tokyo Olympics?', 'They were the first Olympics in Asia.', 'A sign of recovery.'],
        ['How fast did the first Shinkansen run?', 'Up to 210 km/h.', 'The fastest train in the world then.'],
        ['When did Japan become the world’s second-largest economy?', 'By the late 1960s.', 'After fast growth.'],
        ['Name three Japanese companies that became famous worldwide.', 'Sony, Toyota and Nintendo.', 'Examples from the lecture.'],
        ['What burst around 1990?', 'A bubble in land and stock prices.', 'Followed by the lost decades.']],
      pxj: [['日本が第二次世界大戦で降伏したのはいつか。', '1945年。', '町は焼けていた。'],
        ['1964年の東京オリンピックの特別な点は？', 'アジアで最初のオリンピック。', '回復のしるし。'],
        ['最初の新幹線はどれくらい速かったか。', '時速210キロまで。', '当時世界一速い列車。'],
        ['日本が世界第2の経済になったのは？', '1960年代の終わりまでに。', '速い成長のあと。'],
        ['世界で有名になった日本の会社を3つ。', 'ソニー、トヨタ、任天堂。', '講の例。'],
        ['1990年ごろに何がはじけたか。', '土地と株の値段のバブル。', 'そのあと失われた数十年。']]
    },
    ljp5: {
      w: ['Ikeda found in 1908 that the taste of kombu dashi came from glutamate, and he named it umami.',
        'A classic washoku meal is "one soup, three dishes" with rice, built from seasonal ingredients.',
        'Umami ingredients such as kombu dashi give a full taste, so a cook can use less salt.'],
      wj: ['池田菊苗は1908年、昆布だしの味がグルタミン酸から来ると見つけ、うま味と名づけた。',
        '昔からの和食は、ご飯に「一汁三菜」で、季節の材料で作る。',
        '昆布だしのようなうま味の材料は味をゆたかにするので、塩を少なくできる。'],
      q: [['Why did many Western scientists doubt umami for decades, and what changed their minds?', 'Umami was hard to name in Western food traditions; around 2000 researchers found specific taste receptors for glutamate on the tongue', ['Because umami only exists in Japan', 'Because Ikeda hid his results', 'Because glutamate has no taste'], 'A basic taste needs its own receptor; finding it settled the debate.'],
        ['An Italian cook says, "We have used umami for centuries." Which foods support this claim?', 'Aged cheese such as Parmesan and ripe tomatoes, which are rich in glutamate', ['Plain white sugar', 'Pure water', 'Raw flour'], 'Kurihara’s table shows glutamate in cheese and tomatoes; umami is universal, though Ikeda named it.']],
      qj: [['多くの西洋の科学者が何十年もうま味をうたがったのはなぜか。考えを変えたのは何か。', 'うま味は西洋の食の伝統では名前をつけにくかった。2000年ごろ、舌にグルタミン酸の受容体が見つかった', ['うま味は日本にしかないから', '池田が結果をかくしたから', 'グルタミン酸に味はないから'], '基本の味には専用の受容体がいる。見つかって議論が決着した。'],
        ['イタリアの料理人が「わたしたちは何百年もうま味を使ってきた」と言う。この主張を支える食べ物は？', 'パルメザンのような熟成チーズと熟したトマト。グルタミン酸が多い', ['白い砂糖', '水', '生の小麦粉'], '栗原の表は、チーズとトマトのグルタミン酸を示す。うま味は世界じゅうにあり、名づけたのが池田。']],
      x: [['Kurihara (2015) writes that in 1913 Ikeda’s student Kodama found the umami substance of dried bonito (katsuobushi). What was it?', 'Inosinate (5′-inosinic acid)', ['Sugar', 'Salt', 'Vitamin C'], 'Glutamate (kombu) and inosinate (bonito) together give a strong synergy, which is why dashi uses both.'],
        ['Chamberlain (1905) describes a Japanese banquet with soup, raw fish, simmered dishes and rice in several courses. Which modern pattern does this match?', 'The washoku idea of soup and side dishes served with rice', ['A single plate of meat', 'Ten desserts', 'Only raw fish'], 'Soup, dishes and rice form the backbone in both.']],
      xj: [['栗原（2015）は、1913年に池田の弟子の小玉が、かつお節のうま味の物質を見つけたと書く。それは何か。', 'イノシン酸', ['砂糖', '塩', 'ビタミンC'], 'グルタミン酸（昆布）とイノシン酸（かつお）を合わせると強い相乗効果がある。だからだしは両方を使う。'],
        ['チェンバレン（1905）は、汁・刺身・煮物・ご飯がいくつかの膳で出る日本の宴を書く。今のどの形に合うか。', 'ご飯に汁とおかずをそえる和食の考え', ['肉の大皿1枚', 'デザート10品', '生の魚だけ'], 'どちらも汁・おかず・ご飯が中心。']],
      f: { tr: 'Make two cups of the same simple soup: one with only salt, one with half the salt plus an umami ingredient (kombu, dried mushroom, tomato or a little cheese). Taste both. Write five sentences: what you used, how each tasted, which you preferred, and what this suggests about cooking with less salt.',
        trj: '同じ簡単なスープを2つ作る：1つは塩だけ、もう1つは塩を半分にしてうま味の材料（昆布・干ししいたけ・トマト・少しのチーズ）を入れる。両方を味見する。5文で書く：何を使ったか、それぞれの味、どちらが好きか、塩を減らす料理について何がわかるか。',
        tm: 'I made two cups of cabbage soup. Cup A had one teaspoon of salt; cup B had half a teaspoon and a piece of kombu soaked for twenty minutes. Cup A tasted salty but thin. Cup B tasted rounder and lasted longer on the tongue, and I did not miss the salt. This suggests that umami can carry flavor, so a family could cut salt without making food boring.',
        tmj: 'キャベツのスープを2杯作った。A は塩小さじ1、B は塩小さじ半分と、20分ひたした昆布1切れ。A はしょっぱいがうすい味。B はまるく、舌に長く残り、塩が足りないと感じなかった。うま味が味を運ぶので、家庭でも料理をつまらなくせずに塩を減らせそうだ。',
        refs: ['Kikunae Ikeda, "On New Seasonings" (1909)', 'K. Kurihara, "Umami the Fifth Basic Taste" (2015)', 'Basil Hall Chamberlain, Things Japanese (1905)'] },
      ...RD(src('K. Kurihara, "Umami the Fifth Basic Taste: History of Studies on Receptor Mechanisms and Role as a Food Flavor," BioMed Research International (2015), sections 1–4', '栗原（K. Kurihara）「うま味：第5の基本味。受容のしくみの研究の歴史と食べ物の風味としての役割」BioMed Research International（2015年）第1〜4節（英語）', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4515277/', 30,
        'How did Ikeda find glutamate in kombu, and what did Kodama and later researchers add? Why did receptor studies matter for accepting umami?', '池田は昆布からどうグルタミン酸を見つけ、小玉やのちの研究者は何を足したか。うま味が受け入れられるのに受容体の研究が大事だったのはなぜか。'),
        TJ('entry "Food"', 'の項目「食べ物」', 27,
          'What does Chamberlain list in a formal Japanese meal? Which foods does he say foreigners find hard, and what does that show about taste?', 'チェンバレンは正式な日本の食事に何をあげるか。外国人がにが手だという食べ物は何で、それは味について何を示すか。'),
        tb('psy', '5.5', 'The Other Senses', '5-5-the-other-senses', 11,
          'How does the section describe taste receptors? Where does umami fit?', '節は味の受容体をどう説明しているか。うま味はどこに入るか。'),
        tb('an', '14.3', 'Food and Cultural Identity', '14-3-food-and-cultural-identity', 21,
          'How does food express identity? Use washoku and UNESCO’s 2013 listing as an example.', '食べ物はどのようにアイデンティティをあらわすか。和食と2013年のユネスコ登録を例にする。'),
        qp('an', 14, 'critical-thinking-questions', 15)),
      px: [['What does umami mean?', 'Delicious taste.', 'Ikeda’s name for it.'],
        ['What is dashi?', 'A broth, for example of kombu seaweed (and often bonito).', 'The base of many dishes.'],
        ['When did UNESCO list washoku?', '2013.', 'As Intangible Cultural Heritage.'],
        ['Name the four tastes Ikeda already knew.', 'Sweet, sour, salty and bitter.', 'Umami was the fifth.'],
        ['What did UNESCO praise in washoku?', 'Respect for nature and its role in New Year and family gatherings.', 'A social practice, not only food.'],
        ['Why use seasonal ingredients?', 'They are fresh and their natural flavors need simple cooking.', 'A key washoku idea.']],
      pxj: [['うま味とはどういう意味か。', 'おいしい味。', '池田の名づけ。'],
        ['だしとは？', '昆布（とよくかつお）などのスープのもと。', '多くの料理の土台。'],
        ['ユネスコが和食を登録したのは？', '2013年。', '無形文化遺産として。'],
        ['池田がすでに知っていた4つの味は？', '甘い・すっぱい・しょっぱい・にがい。', 'うま味は5つめ。'],
        ['ユネスコは和食の何をほめたか。', '自然を大切にすることと、正月や家族の集まりでの役目。', '食べ物だけでなく社会の習慣。'],
        ['なぜ季節の材料を使うのか。', '新しく、その味を生かすには簡単な料理でよいから。', '和食の大事な考え。']]
    },
    ljp6: {
      w: ['The sakura front is the line of cherry blossoms opening from the warm south to the cold north each spring.',
        'At Obon many families believe the spirits of ancestors return home, then send them back with fires or lanterns.',
        'Blossom dates change by place and year, so a traveler must check the sakura forecast for the place and dates.'],
      wj: ['桜前線は、毎年春に、あたたかい南から寒い北へ桜が開いていく線。',
        'お盆には先祖の霊が家に帰ると多くの家族が考え、火や灯ろうで送りかえす。',
        '開花の日は場所と年でちがうので、旅行者はその場所と日にちの桜の予想をたしかめる。'],
      q: [['Why does the short life of cherry blossoms matter so much in Japanese culture?', 'It is linked to an old feeling that beauty is deeper because it passes, so people gather to enjoy the brief moment', ['Because cherry trees are rare', 'Because blossoms are eaten', 'Because the law requires viewing'], 'The lecture links the week-long bloom to beauty in things that pass.'],
        ['A company in Tokyo wants to hold a team party in early April and asks for the best idea using the lecture. What fits?', 'Hanami: an outdoor gathering with food under the cherry trees, checked against the blossom forecast', ['A bon dance in the office', 'A New Year shrine visit', 'A summer fireworks trip in August'], 'Hanami is the spring custom; timing depends on the sakura front.']],
      qj: [['桜の命の短さが日本の文化でそれほど大事なのはなぜか。', '過ぎ去るからこそ美しいという古い感覚と結びつき、人々は短い時を楽しもうと集まるから', ['桜の木が少ないから', '花を食べるから', '法律で見なければならないから'], '講は1週間ほどの開花を、過ぎゆくものの美しさに結びつける。'],
        ['東京の会社が4月はじめにチームの会を開きたい。講から、いちばんよい案は？', '花見：桜の予想をたしかめて、桜の下で食べ物を持ちよる外の集まり', ['会社で盆おどり', '正月の初もうで', '8月の花火旅行'], '花見は春の習慣。時期は桜前線しだい。']],
      x: [['Hearn (1894) heard soft clapping and a temple drum at night in a mountain village, and his companion cried, "it is the Bon-odori, the Dance of the Festival of the Dead." What does the name tell you about the dance?', 'It is danced to welcome and comfort the spirits of the dead during Obon', ['It is a harvest race', 'It celebrates the emperor’s birthday', 'It is a dance for cherry blossoms'], 'Bon dances belong to the festival when ancestors are believed to visit.'],
        ['Chamberlain (1905) answers "an enemy" who said Japanese flowers have no scent by saying the Japanese "show a more genuine appreciation of flowers than we do." What evidence does he give?', 'Whole populations go out several times a year just to visit places famous for certain blossoms', ['Japanese flowers are larger', 'Japan exports more flowers than any country', 'Every house has a greenhouse'], 'Seasonal flower viewing was already a mass custom in his time.']],
      xj: [['ハーン（1894）は山の村で夜、やわらかな手びょうしと寺の太鼓を聞き、連れが「盆おどりだ、死者の祭りのおどりだ」と言った。この名前はおどりについて何を語るか。', 'お盆のあいだ、死者の霊をむかえ、なぐさめるためにおどる', ['収穫の競走', '天皇の誕生日を祝う', '桜のためのおどり'], '盆おどりは、先祖が訪れると考えられる祭りのもの。'],
        ['チェンバレン（1905）は、日本の花にはかおりがないと言う「敵」に、日本人は「わたしたちより本当に花を味わう」と答える。どんな証拠をあげるか。', '人々がこぞって、年に何度も、ある花で有名な場所をたずねるためだけに出かける', ['日本の花のほうが大きい', '日本はどの国より花を輸出する', 'どの家にも温室がある'], '季節の花見は、かれの時代にすでに大勢の習慣だった。']],
      f: { tr: 'Make a "season calendar" of your own year: one thing you eat, see or do in each of the four seasons that you would miss if it disappeared. Write five sentences: the four items, which one connects you with family or ancestors, and whether climate change has already shifted any of the dates.',
        trj: '自分の1年の「季節のこよみ」を作る：四季それぞれに、なくなったらさびしい食べ物・見るもの・することを1つ。5文で書く：4つのもの、家族や先祖とつながるのはどれか、気候の変化ですでに時期がずれたものはあるか。',
        tm: 'Spring: walking under the cherry trees by the river. Summer: cold noodles at my grandmother’s house. Autumn: visiting my grandfather’s grave and cutting the grass. Winter: rice-cake soup on New Year’s morning. The autumn visit connects me with my ancestors, because we bow and tell him our news. The cherry trees now bloom about a week earlier than when I was a child, so our picnic has moved from April to late March.',
        tmj: '春：川ぞいの桜の下を歩く。夏：祖母の家の冷たいめん。秋：祖父の墓参りと草かり。冬：正月の朝のもちのスープ。秋の墓参りは先祖とつながる。お辞儀して近況を話すから。桜は子どものころより1週間ほど早く咲くようになり、花見は4月から3月の終わりに移った。',
        refs: ['Lafcadio Hearn, Glimpses of Unfamiliar Japan (1894)', 'Basil Hall Chamberlain, Things Japanese (1905)', 'OpenStax, Introduction to Anthropology, 13.4'] },
      ...RD(src('Lafcadio Hearn, Glimpses of Unfamiliar Japan, Vol. 1 (1894), Chapter Six, "Bon-odori"', 'ラフカディオ・ハーン『知られぬ日本の面影』第1巻（1894年）第6章「盆おどり」（英語）', GB(8130), 40,
        'Describe the Bon dance Hearn saw: who danced, how, and in what mood. What does he believe the dance means, and how does his own feeling color the description?', 'ハーンが見た盆おどりを説明する：だれが、どのように、どんな気分でおどったか。かれはおどりが何を意味すると考え、かれ自身の気持ちは書き方をどう色づけているか。'),
        TJ('entries "Festivals" and "Flowers"', 'の項目「祭日」と「花」', 17,
          'Which holidays and flower seasons does Chamberlain list? Compare his list with today’s calendar: what remains?', 'チェンバレンはどの祝日と花の季節をあげるか。今のこよみとくらべて、何が残っているか。'),
        tb('an', '13.4', 'Rituals of Transition and Conformity', '13-4-rituals-of-transition-and-conformity', 18,
          'Is Obon a ritual of transition, of conformity, or both? Use the section’s terms.', 'お盆は移行の儀礼か、同調の儀礼か、両方か。節のことばを使う。'),
        tb('soc', '15.1', 'The Sociological Approach to Religion', '15-1-the-sociological-approach-to-religion', 18,
          'Many Japanese visit shrines and temples but say they are "not religious." How can the section’s definition of religion help explain this?', '多くの日本人は神社や寺に行くが「宗教はない」と言う。節の宗教の定義でこれをどう説明できるか。'),
        qp('an', 13, 'critical-thinking-questions', 15)),
      px: [['What is hanami?', 'Flower viewing under cherry trees with friends, coworkers and food.', 'A spring custom.'],
        ['How long do the blossoms usually last?', 'About a week.', 'Short life, deep feeling.'],
        ['What do families do at Obon?', 'Travel home, visit graves, join bon dances, send spirits back with fires or lanterns.', 'A summer festival of ancestors.'],
        ['What is hatsumode?', 'The first shrine visit of the New Year.', 'Millions go in the first three days.'],
        ['Which is Japan’s biggest holiday?', 'New Year.', 'Special foods and a shrine visit.'],
        ['Who announces the sakura front?', 'The weather agency and news.', 'A national forecast.']],
      pxj: [['花見とは？', '友だちや同僚と食べ物を持って、桜の下で花を見ること。', '春の習慣。'],
        ['花はふつうどれくらいもつか。', '約1週間。', '短い命、深い気持ち。'],
        ['お盆に家族は何をするか。', 'ふるさとへ帰り、墓参りをし、盆おどりに加わり、火や灯ろうで霊を送る。', '夏の先祖の祭り。'],
        ['初もうでとは？', '新年はじめての神社参り。', '最初の3日で何百万人も。'],
        ['日本でいちばん大きな祝日は？', '正月。', '特別な料理と神社参り。'],
        ['桜前線を知らせるのは？', '気象の役所とニュース。', '全国の予想。']]
    },
    ljp7: {
      w: ['Tezuka’s team saved money by using fewer drawings per second and repeating scenes, which shaped the anime style.',
        'Pokémon, with games, cards, shows and films, became the highest-earning media franchise in the world.',
        'Manga tells stories about sports, work, history and love for readers of every age, not only children.'],
      wj: ['手塚のチームは1秒の絵の数を減らし場面をくり返して節約し、それがアニメの型になった。',
        'ポケモンは、ゲーム・カード・番組・映画で、世界でいちばん稼いだメディアのシリーズになった。',
        '漫画は、スポーツ・仕事・歴史・恋をあらゆる年の読者に描く。子どもだけのものではない。'],
      q: [['Why did a money-saving method (fewer drawings) end up helping Japanese animation?', 'It made weekly TV anime possible and created a distinctive style that focused on strong images, faces and stories', ['Because viewers hate smooth movement', 'Because it was required by law', 'Because it made films longer'], 'Limits can create a style; the weekly series reached huge audiences.'],
        ['A small game studio wants its character to become as big as Pokémon. Using the lecture, which strategy is closest to how Pokémon grew?', 'Spread one world across games, cards, TV shows and films so fans meet it in many places', ['Sell only one game and stop', 'Keep the characters secret', 'Release only in one city'], 'Pokémon became a media mix across many products.']],
      qj: [['お金を節約する方法（絵を減らす）が、なぜ日本のアニメを助けることになったのか。', '毎週のテレビアニメを可能にし、強い絵・顔・物語に力を入れる独特の型を生んだから', ['見る人はなめらかな動きがきらいだから', '法律で決まっていたから', '映画を長くしたから'], '制限が型を生むことがある。毎週の番組は大勢に届いた。'],
        ['小さなゲーム会社が、自分のキャラクターをポケモンのように大きくしたい。講から、ポケモンの育ち方にいちばん近い戦略は？', '1つの世界をゲーム・カード・番組・映画に広げ、ファンがいろいろな場所で出会えるようにする', ['ゲームを1本だけ売ってやめる', 'キャラクターをかくす', '1つの町だけで出す'], 'ポケモンは多くの商品にまたがるメディアミックスになった。']],
      x: [['In The Book of Tea (1906), Okakura wrote that the Westerner "was wont to regard Japan as barbarous while she indulged in the gentle arts of peace: he calls her civilised since she began to commit wholesale slaughter on Manchurian battlefields." What is his point?', 'The West judged Japan by military power, not by its arts, and he wanted the world to value its culture of peace', ['Japan should stop all art', 'War is the best measure of civilization', 'Tea was invented in Manchuria'], 'Okakura used the tea ceremony to explain Japan through culture, an early form of "soft power."'],
        ['In his 1994 Nobel lecture, Oe Kenzaburo said that as a boy in wartime he was fascinated by two foreign books, The Adventures of Huckleberry Finn and The Wonderful Adventures of Nils. What does this show about culture crossing borders?', 'Stories travel both ways; foreign books shaped a Japanese writer, just as anime and manga now shape young people abroad', ['Japanese writers read only Japanese books', 'Children cannot understand foreign stories', 'Culture can move only from Japan outward'], 'Cultural exchange is two-way.']],
      xj: [['岡倉は『茶の本』（1906）で、西洋人は「日本がおだやかな平和の芸術にふけっていたあいだは野蛮と見なし、満州の戦場で大量の殺りくを始めてから文明国とよぶ」と書いた。かれの言いたいことは？', '西洋は日本を芸術でなく軍の力で判断した。かれは世界に平和の文化を見てほしかった', ['日本は芸術をやめるべき', '戦争は文明のいちばんの物差し', '茶は満州で生まれた'], '岡倉は茶の湯で日本を文化から説明した。「ソフトパワー」の早い形。'],
        ['大江健三郎は1994年のノーベル賞講演で、戦時中の少年時代、『ハックルベリー・フィンの冒険』と『ニルスのふしぎな旅』の2冊に夢中だったと話した。文化が国境をこえることについて何を示すか。', '物語は両方向に旅する。外国の本が日本の作家を育てたように、今はアニメや漫画が外国の若者を育てる', ['日本の作家は日本の本しか読まない', '子どもは外国の物語がわからない', '文化は日本から外へだけ動く'], '文化の交流は両方向。']],
      f: { tr: 'Choose one anime, manga or game that people outside Japan love. Write five sentences: what it is about, one thing that feels clearly Japanese, one theme anyone can share, how it reached fans abroad (TV, streaming, cards, fans translating), and whether you think its "Japaneseness" helps or hides.',
        trj: '日本の外で愛されているアニメ・漫画・ゲームを1つえらぶ。5文で書く：何の話か、はっきり日本らしいところ1つ、だれでも共有できるテーマ1つ、外国のファンにどう届いたか（テレビ・配信・カード・ファンの翻訳）、その「日本らしさ」は助けになっているか、かくれているか。',
        tm: 'Spirited Away is about a girl who must work in a bathhouse for spirits to save her parents. The bathhouse, the river god and the shoes left at the door feel clearly Japanese. The theme of growing up by working hard and keeping your name is shared everywhere. It reached fans through cinemas, the 2003 Oscar and later streaming. Its Japaneseness helps: the strange details make people curious, and the feelings make them stay.',
        tmj: '『千と千尋の神隠し』は、両親を救うため神々の湯屋で働く少女の話。湯屋、川の神、戸口でぬぐくつは、はっきり日本らしい。がんばって働いて成長し、自分の名前を守るというテーマはどこでも通じる。映画館、2003年のアカデミー賞、そのあと配信でファンに届いた。日本らしさは助けになっている。ふしぎなところが好奇心をよび、気持ちが人をつなぎとめる。',
        refs: ['Kakuzo Okakura, The Book of Tea (1906)', 'Kenzaburo Oe, "Japan, the Ambiguous, and Myself," Nobel Lecture (1994)', 'OpenStax, Introduction to Sociology 3e, 3.3 and 8.3'] },
      ...RD(src('Kakuzo Okakura, The Book of Tea (1906), Chapter I, "The Cup of Humanity"', '岡倉覚三（天心）『茶の本』（1906年）第1章「人情の碗」（英語）', GB(769), 20,
        'How does Okakura define "Teaism," and how does he use it to answer Western views of Japan? Find his sentence about the "Art of Life."', '岡倉は「茶道（ティーイズム）」をどう定義し、それを使って西洋の日本の見方にどう答えるか。「生の術」についての文を見つける。'),
        src('Kenzaburo Oe, "Japan, the Ambiguous, and Myself," Nobel Lecture (1994)', '大江健三郎「あいまいな日本の私」ノーベル賞講演（1994年、英語）', 'https://www.nobelprize.org/prizes/literature/1994/oe/lecture/', 35,
          'How does Oe contrast his title with Kawabata’s 1968 lecture? What does he mean by Japan’s "ambiguity," and how does it relate to how Japan is seen abroad?', '大江は自分の題を1968年の川端の講演とどうくらべるか。日本の「あいまいさ」とは何で、それは日本が外からどう見られるかとどう関わるか。'),
        tb('soc', '3.3', 'High, Low, Pop, Sub, Counter-culture and Cultural Change', '3-3-high-low-pop-sub-counter-culture-and-cultural-change', 13,
          'Is anime pop culture, a subculture, or both? Use the section’s terms with one example.', 'アニメは大衆文化か、下位文化か、両方か。節のことばと例1つで説明する。'),
        tb('soc', '8.3', 'Global Implications of Media and Technology', '8-3-global-implications-of-media-and-technology', 15,
          'What does the section say about cultural imperialism and global media? Does Japan’s anime export fit or challenge that idea?', '節は文化帝国主義と世界のメディアについて何と言うか。日本のアニメの輸出はその考えに合うか、それとも反するか。'),
        tb('soc', '3.4', 'Theoretical Perspectives on Culture', '3-4-theoretical-perspectives-on-culture', 9,
          'How would a functionalist and a conflict theorist each explain anime’s global success?', '機能主義と葛藤理論は、アニメの世界での成功をそれぞれどう説明するか。'),
        qp('soc', 8, 'short-answer', 15)),
      px: [['Who brought Astro Boy to TV, and when?', 'Osamu Tezuka, in 1963.', 'A weekly anime series.'],
        ['Which direction is manga read?', 'From right to left.', 'Opposite to most English comics.'],
        ['When did Pokémon first appear?', '1996.', 'As a game about collecting creatures.'],
        ['Which film won the Oscar for best animated feature in 2003?', 'Spirited Away, by Hayao Miyazaki.', 'Top-earning film in Japan for almost twenty years.'],
        ['Why do many fans abroad learn Japanese?', 'Because of anime and games.', 'Culture leads to language.'],
        ['Name two Japanese words used in many languages.', 'Manga and anime.', 'Words travel with culture.']],
      pxj: [['鉄腕アトムをテレビに出したのはだれで、いつか。', '手塚治虫、1963年。', '毎週のアニメ。'],
        ['漫画はどの向きに読むか。', '右から左。', '多くの英語のコミックの逆。'],
        ['ポケモンが最初に出たのは？', '1996年。', '生きものを集めるゲームとして。'],
        ['2003年にアカデミー長編アニメ賞をとった映画は？', '宮崎駿の『千と千尋の神隠し』。', '20年近く日本の興行収入1位。'],
        ['外国の多くのファンが日本語を学ぶのはなぜか。', 'アニメとゲームのため。', '文化がことばへ導く。'],
        ['多くの言語で使われる日本語を2つ。', '漫画とアニメ。', 'ことばは文化と旅する。']]
    },
    ljp8: {
      w: ['Japanese fans stayed after World Cup matches to collect trash in the stands, even after a loss.',
        'Omotenashi is hospitality that meets a guest’s needs before they ask.',
        '"That may be a little difficult" is often a soft, polite way of saying no.'],
      wj: ['日本のファンは、負けた試合のあとでも、ワールドカップの観客席に残ってごみを集めた。',
        'おもてなしは、たのまれる前に客の必要にこたえるもてなし。',
        '「それは少しむずかしいかもしれません」は、ていねいにやわらかく「いいえ」と言う言い方であることが多い。'],
      q: [['Why does cleaning up after a match feel normal to many Japanese fans?', 'Children clean their own classrooms at school, so leaving a place cleaner than you found it is a value learned early', ['Because stadiums have no staff', 'Because fans are paid', 'Because it is a FIFA rule'], 'A habit from school becomes a social norm.'],
        ['You email a Japanese partner company a proposal. They reply, "We will consider it carefully," and then say nothing for weeks. Using the lecture, what is the most likely reading?', 'They may be saying no politely through tatemae, so ask gently or prepare another plan', ['They have already agreed', 'They did not receive the email', 'They want you to raise the price'], 'Indirect refusals protect harmony; reading the air means noticing them.']],
      qj: [['試合のあとの掃除が、多くの日本のファンにとってふつうに感じられるのはなぜか。', '子どもは学校で自分の教室を掃除するので、来た時よりきれいにして帰ることを小さいころから学ぶから', ['競技場に職員がいないから', 'ファンにお金が出るから', 'FIFA の規則だから'], '学校の習慣が社会の規範になる。'],
        ['日本の取引先に提案をメールした。「慎重に検討いたします」と返事があり、何週間も連絡がない。講から、いちばんありそうな読みは？', '建前でていねいに断っているのかもしれない。やんわり聞くか、別の案を用意する', ['もう賛成している', 'メールが届いていない', '値段を上げてほしい'], '遠回しな断りは和を守る。空気を読むとは、それに気づくこと。']],
      x: [['Nitobe (1900) wrote: "In America, when you make a gift, you sing its praises to the recipient; in Japan we depreciate or slander it." How does he explain the Japanese habit?', 'The giver humbles the gift to honor the receiver: the receiver deserves more than any gift could be', ['Japanese gifts are always poor', 'Japanese people dislike giving', 'It is a way to ask for money back'], 'Nitobe reads the habit as politeness that puts the other person first, not as lying.'],
        ['Nitobe says politeness should be "a graceful expression of sympathy," not just good manners for show. Which modern behavior from the lecture fits his ideal best?', 'Omotenashi that notices and meets a guest’s needs out of care', ['Bowing while ignoring the guest’s problem', 'Following rules only when watched', 'Saying yes to every request to avoid conflict'], 'For Nitobe, true politeness flows from regard for others’ feelings.']],
      xj: [['新渡戸（1900）は「アメリカでは贈り物をするとき相手にほめるが、日本ではけなしたり悪く言ったりする」と書いた。かれはこの日本の習慣をどう説明するか。', '贈る人は品をへりくだらせて受ける人を立てる。相手はどんな品よりもっと値打ちがあるという意味', ['日本の贈り物はいつも安い', '日本人は贈るのがきらい', 'お金を返してもらう方法'], '新渡戸は、これを相手を先に立てる礼として読み、うそとは見ない。'],
        ['新渡戸は、礼は見せるための作法ではなく「思いやりの優美な表現」であるべきだと言う。講の今の行動で、かれの理想にいちばん合うのは？', '思いやりから客の必要に気づいてこたえるおもてなし', ['客のこまりごとを無視してお辞儀する', '見られている時だけ規則を守る', 'もめないよう何にでも「はい」と言う'], '新渡戸にとって、本当の礼は人の気持ちへの心づかいから出る。']],
      f: { tr: 'For one day, notice each time you say something polite that is not exactly what you think (tatemae), and each time you say exactly what you think (honne). Write five sentences: how many of each, one tatemae that protected someone’s feelings, one that caused confusion, and when honesty would have been kinder.',
        trj: '1日、本心とちがうていねいなこと（建前）を言った時と、思ったままを言った時（本音）に気づく。5文で書く：それぞれ何回か、人の気持ちを守った建前1つ、誤解をよんだ建前1つ、正直なほうがやさしかった場面。',
        tm: 'I counted seven tatemae and four honne. When a friend showed me a haircut I did not like, I said "It suits the season," which protected her feelings. When my teammate asked if I could take extra work, I said "I will try," and he thought I agreed, which caused confusion. Honesty would have been kinder there: "I can’t this week, but next week yes." Tatemae helps with small things, but on plans, clear words save trouble.',
        tmj: '建前が7回、本音が4回だった。友だちに気に入らない髪型を見せられ「季節に合っているね」と言い、気持ちを守った。チームの人に追加の仕事を聞かれ「やってみます」と言ったら、引き受けたと思われ誤解になった。そこでは「今週は無理、来週ならできる」と正直なほうがやさしかった。小さなことには建前が役立つが、予定ではっきり言うと問題が減る。',
        refs: ['Inazo Nitobe, Bushido: The Soul of Japan (1900)', 'OpenStax, Introduction to Sociology 3e, 3.2', 'OpenStax, Psychology 2e, 12.4'] },
      ...RD(src('Inazo Nitobe, Bushido: The Soul of Japan (1900; 10th revised ed. 1905), Chapters VI "Politeness" and VII "Veracity or Truthfulness"', '新渡戸稲造『武士道』（1900年。1905年第10版）第6章「礼」と第7章「誠」（英語）', GB(12096), 39,
        'What is Nitobe’s difference between true politeness and empty manners? What does he say about telling a falsehood to be polite: does he defend it or criticize it, and why?', '新渡戸は、本当の礼と中身のない作法をどう区別するか。礼のためにうそをつくことについて、弁護しているか批判しているか、それはなぜか。'),
        tb('soc', '3.2', 'Elements of Culture', '3-2-elements-of-culture', 27,
          'Which elements of culture (values, norms, sanctions, symbols) explain the stadium clean-up? Name the norm and its sanctions.', 'スタジアムの掃除を説明する文化の要素（価値・規範・制裁・象徴）はどれか。規範と制裁をあげる。'),
        tb('psy', '12.4', 'Conformity, Compliance, and Obedience', '12-4-conformity-compliance-and-obedience', 23,
          'How do the Asch studies relate to "reading the air"? When is going along with the group helpful, and when harmful?', 'アッシュの実験は「空気を読む」とどう関わるか。集団に合わせるのが役に立つのはいつで、害になるのはいつか。'),
        qp('soc', 3, 'short-answer', 15)),
      px: [['What did the Japanese team leave in its locker room?', 'A spotless room and a thank-you note.', 'Players did it too.'],
        ['What does kuuki o yomu mean?', 'Reading the air: sensing what others feel without words.', 'Like Korean nunchi.'],
        ['What is tatemae?', 'The polite public face.', 'Contrasted with honne.'],
        ['What is honne?', 'One’s true feelings, often kept for close friends.', 'The private side.'],
        ['Where do children learn to clean?', 'At school, cleaning their own classrooms.', 'A habit from childhood.'],
        ['What concern do some young people raise about these habits?', 'They bring pressure to hide feelings.', 'Harmony has costs.']],
      pxj: [['日本代表はロッカールームに何を残したか。', 'ぴかぴかの部屋と、ありがとうの手紙。', '選手もした。'],
        ['「空気を読む」とは？', 'ことばなしに人の気持ちを感じとること。', '韓国のヌンチに似る。'],
        ['建前とは？', 'ていねいな表の顔。', '本音と対になる。'],
        ['本音とは？', '本当の気持ち。親しい友だちにだけ見せることが多い。', '内の側。'],
        ['子どもはどこで掃除を学ぶか。', '学校で自分の教室を掃除して。', '子どものころからの習慣。'],
        ['これらの習慣について、若い人があげる心配は？', '気持ちをかくす圧力になること。', '和にはコストもある。']]
    },
    ljp9: {
      w: ['In November 2017 a Tsukuba Express train left 20 seconds early, and the company formally apologized.',
        'Stations hand out delay certificates so passengers can show their school or company that the train was late.',
        'A delay certificate from the station is the practical step; a train cannot be made faster on request.'],
      wj: ['2017年11月、つくばエクスプレスの電車が20秒早く出発し、会社は正式に謝った。',
        '駅は遅延証明書を配り、乗客は学校や会社に電車がおくれたことを見せられる。',
        '現実的なのは駅で遅延証明書をもらうこと。たのんでも電車は速くならない。'],
      q: [['Why do railway staff in Japan point at signals and call them out loud?', 'Pointing and calling makes workers pay full attention, and studies suggest it cuts errors', ['To greet passengers', 'Because signals are hard to see at night only', 'Because it is a dance tradition'], 'Using hand, eye and voice together reduces slips.'],
        ['A city wants its buses to be as punctual as Japan’s trains. Using the lecture, which plan addresses both precision and its cost?', 'Use careful routines like pointing and calling and publish delays openly, while making sure strict schedules do not push drivers into unsafe pressure', ['Fine drivers for every second late', 'Remove all timetables', 'Hide delays from the public'], 'The lecture admires precision but notes how strict schedules can be.']],
      qj: [['日本の鉄道の職員が信号を指さして声に出すのはなぜか。', '指差呼称で注意が集中し、研究ではまちがいが減るとされるから', ['乗客にあいさつするため', '夜だけ信号が見えにくいから', 'おどりの伝統だから'], '手・目・声をいっしょに使うと、うっかりが減る。'],
        ['ある市が、バスを日本の電車のように時間どおりにしたい。講から、正確さとそのコストの両方を考えた案は？', '指差呼称のようなていねいな手順を使い、おくれを公開する。同時に、きびしい時刻表が運転手を危険な圧力に追いこまないようにする', ['1秒おくれるごとに罰金', '時刻表をなくす', 'おくれを市民にかくす'], '講は正確さをほめつつ、時刻表のきびしさにもふれる。']],
      x: [['Isabella Bird (1878) rode Japan’s first railway and noted that the ticket clerks were Chinese and "the guards and engine-drivers... are English," with only the other officials Japanese. What does this show about the famous punctual railway?', 'Japan first imported the technology and staff, then trained its own people and made the system its own', ['Japan never used foreign help', 'The railway was run by China', 'Trains in 1878 were always late'], 'Like the Meiji reforms, railways began by borrowing and ended by adapting.'],
        ['Chamberlain (1905) explains that the Tokyo–Kyoto trunk line followed the Tokaido along the coast because the mountain route was too difficult, and it opened in 1889. Which modern line follows the same corridor?', 'The Tokaido Shinkansen (1964)', ['The Tsukuba Express', 'A line to Hokkaido', 'The Tokyo subway'], 'The old highway, the 1889 railway and the 1964 bullet train share one corridor.']],
      xj: [['イザベラ・バード（1878）は日本最初の鉄道に乗り、切符係は中国人、「車掌と機関士は……イギリス人」で、日本人はほかの職員だけだったと書いた。時間に正確で有名な鉄道について何を示すか。', '日本はまず技術と人を輸入し、それから自分の人を育ててしくみを自分のものにした', ['日本は外国の助けを使わなかった', '鉄道は中国が動かした', '1878年の電車はいつもおくれた'], '明治の改革と同じく、鉄道は借りることから始まり、作りかえることに至った。'],
        ['チェンバレン（1905）は、東京と京都をつなぐ幹線は山の道がむずかしすぎたので海ぞいの東海道を通り、1889年に開いたと説明する。今のどの線が同じ道すじを通るか。', '東海道新幹線（1964年）', ['つくばエクスプレス', '北海道への線', '東京の地下鉄'], '昔の街道、1889年の鉄道、1964年の新幹線は1つの道すじを共有する。']],
      f: { tr: 'For one week, record every bus or train you take: scheduled time, actual time, and how you felt. Write five sentences: the average delay, the longest delay, what caused it if you know, how much one minute of delay mattered to you, and whether you would trade a little speed for a calmer system.',
        trj: '1週間、乗ったバスや電車を全部記録する：予定の時刻、実際の時刻、気持ち。5文で書く：平均のおくれ、いちばん長いおくれ、わかれば原因、1分のおくれが自分にどれくらい大事か、少しの速さとひきかえに、ゆったりしたしくみをえらぶか。',
        tm: 'I took twelve trips. The average delay was 2.5 minutes, and the longest was 11 minutes, when a bus waited for a wheelchair ramp. One minute mattered only when I had a tight transfer; most days I did not notice. The 11-minute wait annoyed me at first, but it was for a good reason. I would trade a little speed for a system where drivers can take time to help people.',
        tmj: '12回乗った。平均のおくれは2.5分、いちばん長いのは11分で、バスが車いすのスロープを待った時。1分が大事なのは乗りかえがぎりぎりの時だけで、ふだんは気づかない。11分は最初いらいらしたが、よい理由だった。運転手が人を助ける時間をとれるしくみのためなら、少しの速さはゆずる。',
        refs: ['Isabella L. Bird, Unbeaten Tracks in Japan (1880)', 'Basil Hall Chamberlain, Things Japanese (1905)', 'William Elliot Griffis, The Mikado’s Empire (1876)'] },
      ...RD(src('Isabella L. Bird, Unbeaten Tracks in Japan (1880), Letter III (Yedo and Tôkiyô, the Yokohama railroad)', 'イザベラ・バード『日本奥地紀行』（1880年）第3信（江戸と東京、横浜の鉄道）（英語）', GB(2184), 15,
          'How did the 1878 railway work: stations, tickets, classes, staff? Which details still describe Japanese trains, and which have changed?', '1878年の鉄道はどう動いていたか（駅・切符・等級・職員）。今の日本の電車にもあてはまる点と、変わった点は？'),
        GRM('Book II, Chapter II, "A Ride on the Tokaido"', 'の第2編第2章「東海道の旅」', 33,
          'How did Griffis travel the Tokaido before the railway, and how long did it take? What did he see along the road?', '鉄道の前、グリフィスは東海道をどう旅し、どれくらいかかったか。道でなにを見たか。'),
        TJ('entry "Railways"', 'の項目「鉄道」', 8,
          'Why did the trunk line follow the Tokaido, and how fast did the network grow by 1903? What reasons besides business does Chamberlain mention?', 'なぜ幹線は東海道を通り、1903年までに鉄道網はどれだけ伸びたか。チェンバレンは商売のほかにどんな理由をあげるか。'),
        tb('ob', '15.5', 'Corporate Cultures', '15-5-corporate-cultures', 7,
          'What is a corporate culture? How could a culture of punctuality be built and kept in a railway company?', '企業文化とは何か。時間を守る文化は、鉄道会社でどう作られ、保たれうるか。'),
        tb('soc', '8.1', 'Technology Today', '8-1-technology-today', 19,
          'How does the section describe the way technology spreads? Apply it to Japan’s railways from 1872 to the Shinkansen.', '節は技術の広がり方をどう説明しているか。1872年から新幹線までの日本の鉄道にあてはめる。'),
        qp('soc', 8, 'section-quiz', 15)),
      px: [['How long is the Shinkansen’s average delay often?', 'About a minute or less, even counting storms.', 'Remarkable precision.'],
        ['How many Shinkansen trains run a day?', 'Hundreds.', 'High frequency and precision together.'],
        ['What did some Tokyo stations once use staff for in the rush hour?', 'To push passengers in so the doors could close.', 'Extreme crowding.'],
        ['What is a delay certificate?', 'A paper from the station showing your train was late.', 'For school or work.'],
        ['When and where did Japan’s first railway open?', '1872, between Tokyo and Yokohama.', 'Built with English engineers.'],
        ['What does the 20-second apology show?', 'How strict and precise schedules are in Japan.', 'Admired but also demanding.']],
      pxj: [['新幹線の平均のおくれは、よくどれくらいか。', '嵐をふくめても約1分以下。', 'おどろくべき正確さ。'],
        ['新幹線は1日に何本走るか。', '何百本も。', '本数と正確さの両方。'],
        ['ラッシュの時、東京の駅はかつて職員を何に使ったか。', '乗客をおしこんでドアを閉めるため。', 'ひどい混雑。'],
        ['遅延証明書とは？', '電車がおくれたことを示す駅の紙。', '学校や会社のため。'],
        ['日本最初の鉄道はいつどこに開いたか。', '1872年、東京と横浜のあいだ。', 'イギリス人技師と作った。'],
        ['20秒の謝罪は何を示すか。', '日本の時刻表がどれほどきびしく正確か。', 'ほめられるが、きびしくもある。']]
    },
    ljp10: {
      w: ['At a konbini you can pay bills and some taxes, withdraw cash, send packages and print documents, not only shop.',
        'After earthquakes and storms konbini are often among the first places to reopen, and many have agreements to supply food and water.',
        'Konbini are open late, usually 24 hours, and have print machines, so they are the natural place to print at night.'],
      wj: ['コンビニでは買い物だけでなく、料金や一部の税の支払い、現金の引き出し、荷物の発送、書類の印刷ができる。',
        '地震や台風のあと、コンビニは早く店を開ける場所の1つで、多くは食べ物と水をとどける約束を結んでいる。',
        'コンビニはおそくまで、たいてい24時間開いていて印刷機もあるので、夜の印刷にはいちばん自然な場所。'],
      q: [['Why does it make sense for local governments to sign disaster agreements with convenience store chains?', 'Konbini have stores everywhere, delivery trucks and stock systems, so they can bring food and water quickly where people live', ['Because konbini are owned by the army', 'Because konbini never close in any disaster', 'Because they sell building materials'], 'Their network works like small infrastructure.'],
        ['Suppose your town is losing its post office and bank branch. Using the konbini example, what could keep these services nearby?', 'Let a local shop offer bill payment, cash withdrawal and parcel services as part of daily retail', ['Close all services and use only cars', 'Build a new bank in every street', 'Ban online services'], 'Japan’s konbini combine many small public services in one shop.']],
      qj: [['自治体がコンビニのチェーンと災害の約束を結ぶのはなぜ理にかなうか。', 'コンビニはどこにでも店があり、配送のトラックと在庫のしくみを持つので、人の住む場所に食べ物と水を早くとどけられる', ['コンビニは軍のものだから', 'どんな災害でも閉まらないから', '建築の材料を売るから'], 'その網の目は小さなインフラのように働く。'],
        ['あなたの町から郵便局と銀行の支店がなくなるとする。コンビニの例から、こうしたサービスを近くに残すには？', '地元の店が、ふだんの販売の一部として支払い・現金の引き出し・荷物のサービスをする', ['すべてのサービスを閉じて車だけにする', 'どの通りにも新しい銀行を建てる', 'ネットのサービスを禁じる'], '日本のコンビニは多くの小さな公共サービスを1つの店にまとめる。']],
      x: [['The lecture says Japan has more than 55,000 convenience stores, but the Statistical Handbook of Japan counts 22,714 "convenience stores, primarily for sale of food and beverages (corporations only)" in 2021. What best explains the gap?', 'The two numbers use different definitions: the handbook counts only one narrow business category of corporations, while industry counts include all chain stores', ['One of the numbers must be a lie', 'Half the stores closed in one year', 'The handbook counts only Tokyo'], 'Always check what a statistic counts before comparing numbers.'],
        ['Japan’s 2025 White Paper on Disaster Management says affected people can apply for a Disaster Affected Certificate online and receive it at convenience stores using their My Number Card. What does this show?', 'Konbini are treated as part of public infrastructure, even in disaster relief', ['Konbini replace hospitals', 'Certificates are sold as snacks', 'Only the national government can print documents'], 'Print machines in konbini connect to government services.']],
      xj: [['講は日本に5万5千以上のコンビニがあると言うが、『統計でみる日本』は2021年の「おもに飲食料品を売るコンビニエンスストア（法人のみ）」を22,714と数える。差をいちばんよく説明するのは？', '2つの数は定義がちがう。統計は法人のせまい1つの業種だけを数え、業界の数はチェーンの店をすべてふくむ', ['どちらかがうそ', '1年で半分の店が閉じた', '統計は東京だけ'], '数字をくらべる前に、その統計が何を数えているかをたしかめる。'],
        ['日本の『防災白書 2025』は、被災した人がオンラインで罹災証明書を申しこみ、マイナンバーカードでコンビニで受けとれると書く。何を示すか。', 'コンビニは災害の支援でも、公共のインフラの一部としてあつかわれている', ['コンビニが病院にかわる', '証明書がおかしとして売られる', '書類を印刷できるのは国だけ'], 'コンビニの印刷機は行政サービスとつながっている。']],
      f: { tr: 'Visit (or look up online) one convenience store near you and list every service it offers besides selling goods. Write five sentences: how many services, which one you use most, which one surprised you, what would happen to your area if the store closed, and one service you wish it had.',
        trj: '近くのコンビニを1つたずねて（またはネットでしらべて）、物を売るほかのサービスを全部書き出す。5文で書く：サービスの数、いちばん使うもの、おどろいたもの、店が閉まったら地域はどうなるか、あったらいいサービス1つ。',
        tm: 'My corner store offers nine services: cash machine, parcel sending and pickup, bill payment, printing and copying, transit card top-up, phone charging, concert tickets, lottery and a delivery locker. I use the parcel pickup most. The lottery surprised me. If it closed, older neighbors would have to take a bus to pay bills, and we would lose the only place open at night. I wish it had a small pharmacy counter.',
        tmj: '近所の店には9つのサービスがある：ATM、荷物の発送と受けとり、料金の支払い、印刷とコピー、交通カードのチャージ、電話の充電、コンサートの切符、宝くじ、宅配ロッカー。いちばん使うのは荷物の受けとり。宝くじにおどろいた。閉まったら、お年寄りはバスで支払いに行かなければならず、夜開いている唯一の場所もなくなる。小さな薬の窓口があったらいい。',
        refs: ['Lafcadio Hearn, Glimpses of Unfamiliar Japan (1894)', 'Statistics Bureau of Japan, Statistical Handbook of Japan 2025', 'Cabinet Office, White Paper on Disaster Management 2025'] },
      ...RD(src('Lafcadio Hearn, Glimpses of Unfamiliar Japan, Vol. 1 (1894), Chapter One, "My First Day in the Orient," sections 1–8', 'ラフカディオ・ハーン『知られぬ日本の面影』第1巻（1894年）第1章「東洋の第一日」第1〜8節（英語）', GB(8130), 44,
        'How does Hearn describe the small shops of Yokohama, their fronts, signs and owners? What role did these shops play in a street, and what plays that role today?', 'ハーンは横浜の小さな店（店先・看板・主人）をどう書いているか。そうした店は通りでどんな役目をはたし、今はなにがその役目をしているか。'),
        HB('Chapter 10, section on retail trade and "Convenience Stores"', 'の第10章、小売業と「コンビニエンスストア」のところ', 5,
          'How many convenience stores does the handbook count, under what definition, and how many people work in them? Compare with the lecture’s number.', 'ハンドブックはどんな定義でいくつのコンビニを数え、何人が働いているか。講の数とくらべる。'),
        src('Cabinet Office, White Paper on Disaster Management in Japan 2025, Section 2-1 (Basic Disaster Management Plan) and the part on the Disaster Relief Cloud System', '内閣府『防災白書（英語版）2025』第2部2-1（防災基本計画）と、被災者支援クラウドのところ（英語）', 'https://www.bousai.go.jp/en/documentation/white_paper/pdf/2025/R7_hakusho_english.pdf', 8,
          'What are "designated public corporations," and what must they prepare? How do convenience stores appear in the disaster relief system?', '「指定公共機関」とは何で、何を準備しなければならないか。災害の支援のしくみに、コンビニはどう出てくるか。'),
        tb('mk', '18.2', 'Major Types of Retailers', '18-2-major-types-of-retailers', 19,
          'Where does a convenience store fit among the types of retailers? What makes Japan’s konbini different?', 'コンビニは小売業の種類のどこに入るか。日本のコンビニはどこがちがうか。'),
        tb('mk', '18.4', 'Recent Trends in Retailing', '18-4-recent-trends-in-retailing', 8,
          'Which trends in the section (self-checkout, technology, labor) match the changes in Japanese konbini?', '節の流れ（セルフレジ・技術・働く人）のうち、日本のコンビニの変化に合うのはどれか。'),
        tb('mk', '18.1', 'Retailing and the Role of Retailers in the Distribution Channel', '18-1-retailing-and-the-role-of-retailers-in-the-distribution-channel', 14,
          'What jobs do retailers do in the distribution channel? Which of them does a konbini do especially well?', '小売業は流通の中でどんな役目をするか。コンビニが特にうまくしている役目はどれか。'),
        qp('mk', 18, 'critical-thinking-exercises', 15)),
      px: [['What does konbini mean?', 'A convenience store.', 'From English, shortened.'],
        ['When did the first 7-Eleven in Japan open?', '1974, in Tokyo.', 'Japanese firms later made the model their own.'],
        ['Name three foods konbini are known for.', 'Rice balls, bento meals and coffee.', 'Fresh food is central.'],
        ['What 2016 novel is set in a convenience store?', 'Convenience Store Woman.', 'About a woman who feels at home there.'],
        ['What has pushed stores to try self-checkout and shorter hours?', 'Worker shortages.', 'Linked to population aging.'],
        ['Give two non-shopping services at a konbini.', 'Paying bills and sending packages (also printing, cash, tickets).', 'A small town hall and post office.']],
      pxj: [['コンビニとはどういう意味か。', 'コンビニエンスストア。', '英語を短くしたもの。'],
        ['日本で最初のセブン-イレブンが開いたのは？', '1974年、東京。', 'のちに日本の会社がこの形を自分のものにした。'],
        ['コンビニで知られる食べ物を3つ。', 'おにぎり、弁当、コーヒー。', '新しい食べ物が中心。'],
        ['コンビニが舞台の2016年の小説は？', '『コンビニ人間』。', 'そこでいちばん落ち着く女性の話。'],
        ['店がセルフレジや短い営業時間をためすきっかけは？', '働く人の不足。', '高齢化とつながる。'],
        ['コンビニの買い物以外のサービスを2つ。', '料金の支払いと荷物の発送（印刷・現金・切符も）。', '小さな役所と郵便局。']]
    },
    ljp11: {
      w: ['Karoshi means death from overwork, usually from heart attack, stroke or suicide linked to extreme hours.',
        'A 2019 law set legal limits on overtime with penalties for the first time.',
        'Long hours carry real health risks, and attitudes toward work are changing in Japan.'],
      wj: ['過労死は、ひどい長時間労働による、心臓発作・脳卒中・自殺などの死のこと。',
        '2019年の法律が、はじめて罰則つきで残業に法的な上限を設けた。',
        '長時間労働には本当の健康の危険があり、日本の仕事への考え方も変わってきている。'],
      q: [['Why did lifetime employment encourage very long working hours?', 'Workers stayed in one company for life, so loyalty, long hours and evenings with coworkers became the way to show commitment and be promoted', ['Because the law demanded twelve-hour days', 'Because workers were paid only for weekends', 'Because companies had no offices'], 'Security was traded for loyalty and time.'],
        ['A manager says, "My team works 60 hours a week, but they are young, so it is fine." Using the WHO and ILO findings, what is the best reply?', 'Working 55 or more hours a week raises the risk of stroke and heart disease, and the harm builds up over years, so age does not make it safe', ['Young people cannot get sick from work', 'Only physical jobs are risky', '60 hours is the legal minimum'], 'The WHO/ILO study links 55+ hours with higher stroke and heart disease deaths later in life.']],
      qj: [['日本の終身雇用が、とても長い労働時間を生んだのはなぜか。', '1つの会社に一生いるので、忠誠・長時間・同僚との夜のつきあいが、やる気を見せて昇進する方法になったから', ['法律が1日12時間を求めたから', '週末だけ給料が出たから', '会社に事務所がなかったから'], '安定とひきかえに、忠誠と時間をさし出した。'],
        ['あるマネージャーが「うちのチームは週60時間働くけど、若いから大丈夫」と言う。WHO と ILO の結果から、いちばんよい返事は？', '週55時間以上働くと脳卒中や心臓病の危険が上がり、害は何年もかけてたまるので、若さで安全にはならない', ['若い人は仕事で病気にならない', '体を使う仕事だけが危ない', '60時間は法律の最低'], 'WHO と ILO の研究は、週55時間以上を、のちの脳卒中と心臓病の死に結びつける。']],
      x: [['Yamauchi and colleagues (2017) report that in 2014, 30.0 percent of men in Japan worked 49 hours or more a week, more than in Western developed countries, and that the same year Japan passed the "Act on Promotion of Preventive Measures against Karoshi." What did that act mainly do?', 'It made preventing overwork deaths a national task: research, awareness (every November), counseling and support', ['It banned all overtime at once', 'It closed companies with long hours', 'It paid workers to retire at 40'], 'The 2014 act built a national framework; the 2019 law added hard limits with penalties.'],
        ['WHO and ILO estimated that long working hours led to 745,000 deaths from stroke and heart disease worldwide in 2016. What does this tell you about karoshi?', 'Overwork deaths are not only a Japanese problem; Japan gave the world a word for a global risk', ['Only Japan has overwork deaths', 'Long hours prevent heart disease', 'The number is falling to zero'], 'The Japanese word named something many countries face.']],
      xj: [['山内ほか（2017）は、2014年に日本の男性の30.0%が週49時間以上働き、西洋の先進国より多かったこと、同じ年に日本が「過労死等防止対策推進法」をつくったことを書く。この法律はおもに何をしたか。', '過労死を防ぐことを国の仕事にした：研究・啓発（毎年11月）・相談・支援', ['すぐに残業をすべて禁じた', '長時間の会社を閉じた', '40歳で退職する人にお金を出した'], '2014年の法律は国のわく組みを作り、2019年の法律が罰則つきのはっきりした上限を足した。'],
        ['WHO と ILO は、2016年に世界で長時間労働が脳卒中と心臓病による745,000人の死につながったと見積もった。過労死について何がわかるか。', '働きすぎの死は日本だけの問題ではない。日本は世界の危険に名前をあたえた', ['日本にだけ過労死がある', '長時間労働は心臓病を防ぐ', '数はゼロに向かっている'], '日本のことばが、多くの国がかかえる問題に名前をつけた。']],
      f: { tr: 'Track your own working or studying hours (including commuting and messages after hours) for five days. Write five sentences: your total, the longest day, what you gave up that week (sleep, exercise, friends), whether anyone expected those hours or you chose them, and one rule you will set for next week.',
        trj: '5日間、自分の仕事か勉強の時間（通勤と時間外のメッセージをふくむ）を記録する。5文で書く：合計、いちばん長い日、その週にあきらめたもの（ねむり・運動・友だち）、その時間はだれかに期待されたのか自分でえらんだのか、来週のルール1つ。',
        tm: 'My total was 52 hours over five days, including 7 hours of commuting and about 3 hours answering work messages at night. The longest day was Thursday, 13 hours, before a deadline. I gave up two gym sessions and slept under six hours twice. No one ordered the late messages, but I felt I should reply fast to look reliable. Next week I will turn off work notifications after 9 p.m. and tell my team why.',
        tmj: '5日で合計52時間。通勤7時間と、夜の仕事のメッセージへの返信約3時間をふくむ。いちばん長いのは木曜で、しめきり前の13時間。ジムを2回休み、6時間未満のねむりが2回あった。夜のメッセージはだれも命じていないが、たよれると見せたくて早く返した。来週は夜9時以後は仕事の通知を切り、チームに理由を伝える。',
        refs: ['T. Yamauchi and others, "Overwork-related disorders in Japan," Industrial Health (2017)', 'WHO and ILO, joint news release on long working hours (2021)', 'OpenStax, Psychology 2e, 14.3'] },
      ...RD(src('T. Yamauchi and others, "Overwork-related disorders in Japan: recent trends and development of a national policy to promote preventive measures," Industrial Health 55 (2017)', '山内（T. Yamauchi）ほか「日本の過労関連疾患：近年の傾向と予防策を進める国の政策づくり」Industrial Health 55巻（2017年、英語）', 'https://www.jstage.jst.go.jp/article/indhealth/55/3/55_2016-0198/_article', 33,
        'How have claims and compensation for overwork-related disease changed since 1988? What does the 2014 Act require, and what do the authors say still needs watching?', '1988年から、過労関連の病気の請求と補償はどう変わったか。2014年の法律は何を求め、著者はまだ何を見守る必要があると言うか。'),
        src('World Health Organization and International Labour Organization, "Long working hours increasing deaths from heart disease and stroke" (joint news release, 17 May 2021)', '世界保健機関と国際労働機関「長時間労働が心臓病と脳卒中の死をふやしている」（共同発表、2021年5月17日、英語）', 'https://www.who.int/news/item/17-05-2021-long-working-hours-increasing-deaths-from-heart-disease-and-stroke-who-ilo', 10,
          'How many deaths do WHO and ILO link to long hours, and at what weekly hours does the risk rise? Which groups are most affected?', 'WHO と ILO は何人の死を長時間労働に結びつけ、週何時間から危険が上がるとしているか。いちばん影響を受けるのはどんな人たちか。'),
        tb('psy', '14.3', 'Stress and Illness', '14-3-stress-and-illness', 40,
          'How does chronic stress damage the heart and immune system? Connect two mechanisms to karoshi.', '慢性のストレスは心臓と免疫をどうそこなうか。2つのしくみを過労死につなげる。'),
        tb('ob', '18.2', 'Organizational Influences on Stress', '18-2-organizational-influences-on-stress', 32,
          'Which features of an organization (workload, role conflict, culture) cause stress? Which ones fit Japan’s old lifetime-employment model?', '組織のどんな特徴（仕事量・役割の葛藤・文化）がストレスを生むか。日本の昔の終身雇用の形に合うのはどれか。'),
        qp('psy', 14, 'review-questions', 15)),
      px: [['What did lifetime employment mean?', 'Joining a company after school and staying until retirement.', 'Common in the fast-growth years.'],
        ['What did workers give in return for job security?', 'Great loyalty, long hours and evenings out with coworkers.', 'The other side of the deal.'],
        ['What case in 2015 pushed the government to act?', 'A young advertising worker took her own life after months of heavy overtime.', 'A widely reported case.'],
        ['Name three ways work in Japan is changing.', 'More job changes, more remote work after 2020, open talk about work-life balance.', 'Old habits are fading.'],
        ['What new feature did the 2019 law add?', 'Penalties for breaking overtime limits.', 'For the first time.'],
        ['Why did "karoshi" enter English dictionaries?', 'The problem became known worldwide and needed a name.', 'Words travel with issues.']],
      pxj: [['終身雇用とはどういう意味か。', '学校を出て会社に入り、定年までいること。', '高度成長期にふつうだった。'],
        ['仕事の安定とひきかえに働く人は何をさし出したか。', '強い忠誠、長時間、同僚との夜のつきあい。', '約束のもう一方。'],
        ['2015年に政府を動かした事件は？', '若い広告会社の社員が、何か月もの重い残業のあと自ら命を絶った。', '大きく報じられた。'],
        ['日本の仕事の変化を3つ。', '転職がふえ、2020年以後在宅勤務がふえ、仕事と生活の両立を話すようになった。', '古い習慣はうすれている。'],
        ['2019年の法律が新しく足したのは？', '残業の上限を破った時の罰則。', 'はじめて。'],
        ['「過労死」が英語の辞書に入ったのはなぜか。', '問題が世界で知られ、名前が必要になったから。', 'ことばは問題とともに旅する。']]
    },
    ljp12: {
      w: ['About 29 percent of people in Japan are 65 or older (29.3 percent in 2024).',
        'Akiya are empty homes; a 2023 survey counted about nine million.',
        'Some towns offer rural akiya at very low prices to people who will move in and repair them.'],
      wj: ['日本で65歳以上の人は約29%（2024年は29.3%）。',
        '空き家はだれも住んでいない家。2023年の調査で約900万戸。',
        '住んで直してくれる人に、地方の空き家をとても安くゆずる町がある。'],
      q: [['Why can a country with crowded cities also have millions of empty houses?', 'Young people move to big cities while rural populations age and shrink, so homes empty out where people leave', ['Because new houses are illegal', 'Because cities have no apartments', 'Because people live in two houses at once'], 'Location matters: crowding and emptiness happen in different places.'],
        ['A rural town has many akiya and few children. Using the lecture, which plan combines more than one solution?', 'Offer cheap houses to young families, welcome foreign workers, use care robots and let older people keep working', ['Tear down all homes and leave', 'Ban people from moving to cities', 'Wait for the birth rate to fix itself'], 'Japan is trying several solutions at once.']],
      qj: [['大都市が混んでいる日本に、何百万もの空き家もあるのはなぜか。', '若い人が大都市へ移り、地方の人口は年をとって減るので、人が出ていく場所で家が空くから', ['新しい家が違法だから', '町にマンションがないから', '人が同時に2つの家に住むから'], '場所が大事。混雑と空き家は別の場所で起きる。'],
        ['ある町に空き家が多く、子どもが少ない。講から、いくつもの解決を組み合わせた案は？', '若い家族に安い家を出し、外国の働き手をむかえ、介護ロボットを使い、お年寄りが働きつづけられるようにする', ['家をすべてこわして出ていく', '都会への引っこしを禁じる', '出生率が自然にもどるのを待つ'], '日本はいくつもの解決を同時にためしている。']],
      x: [['The Statistical Handbook of Japan 2025 says that in 2023 vacant dwellings rose to 9 million, a vacancy rate of 13.8 percent, "the highest-ever ratio." About what share of homes is that?', 'About one in seven', ['About one in two', 'About one in fifty', 'Almost none'], '13.8 percent is close to 1/7 (14.3 percent).'],
        ['The handbook reports that Japan’s natural population change (births minus deaths) turned negative in 2005 for the first time since 1899, apart from wartime years without data. What does this mean for the future even if birth rates rise a little?', 'The population will keep shrinking for decades, because deaths in a large older group exceed births', ['The population will double soon', 'Deaths will stop', 'Nothing will change'], 'Population momentum means a turn takes a long time.']],
      xj: [['『統計でみる日本 2025』は、2023年に空き家が900万戸、空き家率13.8%で「過去最高」になったと書く。家のおよそどれくらいの割合か。', '約7戸に1戸', ['約2戸に1戸', '約50戸に1戸', 'ほとんどない'], '13.8%は1/7（14.3%）に近い。'],
        ['ハンドブックは、日本の自然増減（出生から死亡を引いた数）が、データのない戦時の年をのぞき、1899年以来はじめて2005年にマイナスになったと書く。出生率が少し上がっても、将来にとってどういう意味か。', '人口は何十年も減りつづける。大きな高齢の世代の死亡が出生を上回るから', ['人口はすぐ2倍になる', '死亡が止まる', '何も変わらない'], '人口の勢い（モメンタム）のため、向きを変えるには長くかかる。']],
      f: { tr: 'Look at the population of your town or district now and twenty years ago (a city website or national statistics). Write five sentences: the two numbers, the share of people 65 and over if you can find it, one sign of aging you see on the street, and one idea from Japan that could help your area.',
        trj: '自分の町や区の今と20年前の人口を見る（市のサイトや国の統計）。5文で書く：2つの数、わかれば65歳以上の割合、町で見える高齢化のしるし1つ、自分の地域の役に立ちそうな日本の考え1つ。',
        tm: 'My district had 412,000 people in 2005 and 371,000 now. The share aged 65 and over rose from about 10 percent to 22 percent. On the street I see more pharmacies and fewer toy shops, and the school near me merged with another. One idea from Japan is to offer empty houses cheaply to young families who repair them. Our district has old row houses near the market that could be used that way.',
        tmj: 'わたしの区は2005年に41万2千人、今は37万1千人。65歳以上の割合は約10%から22%に上がった。町では薬局がふえ、おもちゃ屋がへり、近くの学校はほかの学校と合わさった。日本の考えで役立ちそうなのは、直してくれる若い家族に空き家を安くゆずること。市場の近くの古い長屋がそう使えそうだ。',
        refs: ['Statistics Bureau of Japan, Statistical Handbook of Japan 2025', 'Statistics Bureau of Japan, 2023 Housing and Land Survey', 'OpenStax, Introduction to Sociology 3e, 13.1 and 20.1'] },
      ...RD(HB('Chapter 2 "Population," sections 3–4 (declining birth rate and aging; births and deaths), and Chapter 14, section 3 (vacant dwellings)', 'の第2章「人口」第3〜4節（少子高齢化、出生と死亡）と第14章第3節（空き家）', 15,
        'What share of people are 65 and over, and what is the 2070 projection? When did natural population change turn negative? How many dwellings are vacant, and what is the rate?', '65歳以上の割合と、2070年の見通しは？自然増減がマイナスになったのはいつか。空き家の数と率は？'),
        tb('soc', '13.1', 'Who Are the Elderly? Aging in Society', '13-1-who-are-the-elderly-aging-in-society', 29,
          'How does the section describe aging societies? Where does Japan stand compared with other countries?', '節は高齢化する社会をどう説明しているか。日本はほかの国とくらべてどこにいるか。'),
        tb('soc', '13.3', 'Challenges Facing the Elderly', '13-3-challenges-facing-the-elderly', 17,
          'Which challenges in the section (poverty, isolation, care) might grow in rural Japan with many akiya?', '節の課題（貧困・孤立・介護）のうち、空き家の多い日本の地方で大きくなりそうなのはどれか。'),
        tb('soc', '20.1', 'Demography and Population', '20-1-demography-and-population', 17,
          'Explain the demographic transition. At which stage is Japan, and what comes next?', '人口転換を説明する。日本はどの段階にいて、つぎは何か。'),
        tb('an', '11.2', 'Defining Family and Household', '11-2-defining-family-and-household', 18,
          'How does the section separate family from household? Use one-person households and empty houses in Japan as examples.', '節は家族と世帯をどう分けるか。日本のひとり世帯と空き家を例にする。'),
        qp('soc', 13, 'short-answer', 15)),
      px: [['How many babies were born in Japan in 2023?', 'About 730,000, the fewest since records began in 1899.', 'A record low.'],
        ['What share of houses are akiya?', 'About one in seven.', 'About nine million homes.'],
        ['Name four ways Japan is responding to aging.', 'Care robots, older people working longer, more foreign workers, support for families with children.', 'Many solutions at once.'],
        ['Why are rural towns emptying?', 'People age and young people move to big cities.', 'Two forces together.'],
        ['What positive side of aging does the lecture mention?', 'People live long and healthy lives; many villages have people over 100.', 'Not only problems.'],
        ['Which countries are watching Japan closely?', 'Korea and China, which are aging even faster.', 'Japan is an early case.']],
      pxj: [['2023年に日本で生まれた赤ちゃんの数は？', '約73万人。1899年に記録が始まってから最少。', '過去最低。'],
        ['空き家は家のどれくらいの割合か。', '約7戸に1戸。', '約900万戸。'],
        ['日本の高齢化への対応を4つ。', '介護ロボット、お年寄りが長く働く、外国の働き手をふやす、子のいる家族の支援。', '多くの解決を同時に。'],
        ['地方の町が空いていくのはなぜか。', '人が年をとり、若い人が大都市へ移るから。', '2つの力がいっしょに。'],
        ['講があげる高齢化のよい面は？', '人が長く健康に生き、100歳をこえる人のいる村も多い。', '問題だけではない。'],
        ['日本を注意深く見ている国は？', 'もっと速く高齢化する韓国と中国。', '日本は早い例。']]
    },
    ljp13: {
      w: ['Teineigo is plain politeness made with the -desu and -masu endings, as in "ikimasu."',
        'You never add -san to your own name; you say your name plainly when you introduce yourself.',
        'The -masu form plus -san with names is polite enough for daily life and work while you learn more keigo.'],
      wj: ['丁寧語は「です・ます」の終わり方で作る、ふつうのていねいさ（例：「行きます」）。',
        '自分の名前には「さん」をつけない。自己紹介では名前をそのまま言う。',
        '「ます」の形と名前に「さん」なら、敬語をもっと学ぶあいだも、毎日のくらしと仕事にはじゅうぶんていねい。'],
      q: [['Why does a shop clerk use a raising (sonkeigo) word for what you do but a lowering (kenjougo) word for what they do?', 'Keigo shows respect by raising the customer and humbling oneself, so the two sides use different verbs for the same action', ['Because clerks speak a different dialect', 'Because customers must speak kenjougo', 'Because the words mean different actions'], 'Chamberlain’s first rule: honorific forms for the other person, humble forms for oneself.'],
        ['Your new manager in Japan is Ms. Sato. At a meeting with a client from another company, how should you refer to your own manager?', 'Without -san (just "Sato"), because in front of outsiders you humble your own group', ['Sato-sama, to show extra respect', 'Sato-chan, to sound friendly', 'Sato-kun, because she is senior'], 'With outsiders, your company counts as "your side," so you do not raise its members.']],
      qj: [['店員が、客のすることには尊敬語を、自分のすることには謙譲語を使うのはなぜか。', '敬語は相手を上げ、自分を下げて敬意を示すので、同じ行動でも両方で別の動詞を使うから', ['店員は別の方言を話すから', '客は謙譲語を話さなければならないから', '別の行動を意味するから'], 'チェンバレンの第1のきまり：相手には尊敬の形、自分にはへりくだる形。'],
        ['日本での新しい上司は佐藤さん。ほかの会社のお客との会議で、自分の上司をどうよぶか。', '「さん」をつけず「佐藤」とよぶ。外の人の前では自分の側をへりくだらせるから', ['もっと敬意を示して佐藤さま', '親しげに佐藤ちゃん', '先輩なので佐藤くん'], '外の人に対しては自分の会社が「自分の側」なので、その人を上げない。']],
      x: [['Chamberlain (1898) wrote: "No language in the world is more saturated with honorific idioms than Japanese." He also noted that honorifics "have a tendency to lose their original signification, and to sink into mere marks of a courteous style." Which everyday example fits the second point?', 'Phrases like "go-kurō-sama" and "o-machidō-sama," where -sama no longer names a person but just makes the phrase polite', ['Using -san only for the emperor', 'Speaking in Chinese at court', 'Calling a child -sama'], 'Chamberlain lists these "curious honorific idioms" with sama added to a feeling.'],
        ['Chamberlain’s second rule says honorifics are used about a third person only if that person is superior to the listener (or present). Which modern practice follows the same logic?', 'Not using -san for your own boss when talking to an outside client', ['Adding -san to your own name', 'Using banmal with customers', 'Using -chan for teachers'], 'Whom you raise depends on who is listening, not only on rank.']],
      xj: [['チェンバレン（1898）は「日本語ほど敬語の言いまわしがしみこんだ言語は世界にない」と書き、また敬語は「もとの意味を失い、ただのていねいな言い方のしるしになっていく」と言った。2つめの点に合う日常の例は？', '「ご苦労さま」「お待ちどうさま」のように、「さま」が人をさすのではなく、言い方をていねいにするだけの言葉', ['天皇にだけ「さん」を使う', '宮廷で中国語を話す', '子どもを「さま」とよぶ'], 'チェンバレンは「さま」が気持ちにつく「ふしぎな敬語の言いまわし」をあげている。'],
        ['チェンバレンの第2のきまりは、第三者に敬語を使うのは、その人が聞き手より上の時（かその場にいる時）だけ、と言う。今のどの習慣が同じ考えにしたがうか。', '外のお客と話す時、自分の上司に「さん」をつけないこと', ['自分の名前に「さん」をつける', 'お客にため口を使う', '先生に「ちゃん」を使う'], 'だれを上げるかは、身分だけでなく、だれが聞いているかで決まる。']],
      f: { tr: 'Write the same request three ways in your own language or in Japanese if you can: to a close friend, to a teacher, and to a stranger whose help you need. Then write five sentences: which words changed, which stayed, which version felt most natural, and what Chamberlain’s four rules would say about your choices.',
        trj: '同じおねがいを3通りに書く（自分のことばで、できれば日本語で）：親しい友だち、先生、助けがほしい知らない人に。それから5文：どの語が変わり、どれが残ったか、いちばん自然だったのはどれか、チェンバレンの4つのきまりはあなたのえらび方について何と言うか。',
        tm: 'Friend: "Hey, can you lend me your notes?" Teacher: "Excuse me, could I possibly borrow your lecture notes?" Stranger: "I’m sorry to bother you, but would you mind showing me the way?" The verbs and openings changed most; "notes" and "you" stayed. The friend version felt most natural. By Chamberlain’s first rule, I raised the other person and lowered myself more as distance grew; by his third rule, the gradations showed how much respect I meant.',
        tmj: '友だち：「ねえ、ノート貸して」。先生：「すみません、講義のノートをお借りしてもよろしいでしょうか」。知らない人：「おそれいりますが、道を教えていただけませんか」。いちばん変わったのは動詞と出だしで、「ノート」は残った。いちばん自然なのは友だちへの言い方。チェンバレンの第1のきまりのとおり、遠い相手ほど相手を上げ自分を下げ、第3のきまりのとおり、段の差で敬意の大きさを示した。',
        refs: ['Basil Hall Chamberlain, A Handbook of Colloquial Japanese (1898)', 'OpenStax, Introduction to Anthropology, 6.4 and 6.5'] },
      ...RD(src('Basil Hall Chamberlain, A Handbook of Colloquial Japanese (3rd ed., 1898), Chapter XI, "Honorifics," sections 392–406', 'バジル・ホール・チェンバレン『日本口語便覧』（1898年第3版）第11章「敬語」第392〜406節（英語）', IA('handbookofcolloq00chamuoft'), 20,
        'What are Chamberlain’s four rules for using honorifics? Give one example for each, and say which rule still guides Japanese speakers today.', 'チェンバレンの敬語の4つのきまりは何か。それぞれ例を1つあげ、今の日本語の話し手を今も導いているきまりはどれか言う。'),
        tb('an', '6.5', 'Language and Power', '6-5-language-and-power', 30,
          'How do honorific systems show and build social hierarchy? Compare Japanese keigo with Korean speech levels.', '敬語のしくみは、社会の上下をどう示し、どう作るか。日本語の敬語を朝鮮語の段とくらべる。'),
        tb('an', '6.4', 'Performativity and Ritual', '6-4-performativity-and-ritual', 13,
          'How can greetings such as "irasshaimase" be seen as performance or ritual rather than information?', '「いらっしゃいませ」のようなあいさつは、情報ではなく演じることや儀礼として、どう見られるか。'),
        tb('soc', '3.1', 'What Is Culture?', '3-1-what-is-culture', 23,
          'Using the section, explain why keigo is "learned" culture. How would someone raised abroad acquire it?', '節を使い、敬語が「学ばれる」文化だと説明する。外国で育った人はどう身につけるか。'),
        qp('soc', 3, 'section-quiz', 15)),
      px: [['What does sonkeigo do?', 'Raises the other person (respectful words for their actions).', 'Example: irasshaimase.'],
        ['What does kenjougo do?', 'Lowers yourself (humble words for your own actions).', 'Example: mairimasu.'],
        ['Which name ending do customers often receive?', '-sama.', 'More respectful than -san.'],
        ['Who may be called -kun?', 'Boys and juniors.', 'And -chan for children or close friends.'],
        ['What are senpai and kouhai?', 'A senior and a junior at school or work.', 'Like Korean seonbae and hubae.'],
        ['What is aizuchi?', 'Short listener words like "hai" and "sou desu ne" showing you are following.', 'Part of polite listening.']],
      pxj: [['尊敬語は何をするか。', '相手を上げる（相手の行動に敬意のことば）。', '例：いらっしゃいませ。'],
        ['謙譲語は何をするか。', '自分を下げる（自分の行動にへりくだることば）。', '例：参ります。'],
        ['客がよく受ける名前の終わりは？', '「さま」。', '「さん」より敬意が高い。'],
        ['「くん」でよばれるのはだれか。', '男の子や後輩。', '子どもや親友には「ちゃん」。'],
        ['先輩と後輩とは？', '学校や職場の上の人と下の人。', '韓国のソンベとフベに似る。'],
        ['あいづちとは？', '「はい」「そうですね」のような、聞いていると示す短いことば。', 'ていねいな聞き方の一部。']]
    },
    ljp14: {
      w: ['Emoji means "picture character," from e (picture) and moji (character); it is not related to "emotion."',
        'Wasei eigo means English-like words made in Japan, such as salaryman.',
        'In Japan a "mansion" (manshon) is an ordinary apartment building, not a grand house.'],
      wj: ['絵文字は「絵の文字」（絵＋文字）。英語の emotion とは関係ない。',
        '和製英語は、サラリーマンのように日本で作られた英語のような語。',
        '日本の「マンション」はふつうの集合住宅で、大邸宅ではない。'],
      q: [['Why do many people wrongly think "emoji" comes from "emotion"?', 'The two words look and sound alike, and emoji often show feelings, so people guess a connection that the history does not support', ['Because the Unicode FAQ says so', 'Because Kurita named it after an English word', 'Because emoji were first made in America'], 'A false etymology: similar sound, different origin.'],
        ['A Japanese coworker invites you to "a viking" for lunch. Using what you learned about wasei eigo, what is the best way to find out what they mean?', 'Ask them, because wasei eigo can mean something unexpected (here, an all-you-can-eat buffet)', ['Assume they mean Scandinavian history', 'Refuse, because it sounds dangerous', 'Look it up in an English dictionary only'], 'Japanese-made English often cannot be guessed from English.']],
      qj: [['多くの人が「emoji」は「emotion」から来たとまちがえるのはなぜか。', '2つの語は見た目も音も似ていて、絵文字はよく気持ちをあらわすので、歴史が支えないつながりを推測するから', ['Unicode の FAQ がそう言うから', '栗田が英語から名づけたから', '絵文字はアメリカで最初に作られたから'], 'まちがった語源：音は似ているが起源はちがう。'],
        ['日本の同僚が昼に「バイキング」にさそう。和製英語について学んだことから、意味をたしかめるいちばんよい方法は？', '本人に聞く。和製英語は思いがけない意味のことがある（ここでは食べ放題のビュッフェ）', ['北欧の歴史のことだと思いこむ', 'あぶなそうなのでことわる', '英語の辞書だけでしらべる'], '和製英語は英語から推測できないことが多い。']],
      x: [['Chamberlain (1905) noted that Japanese turned to Chinese for terms for new things such as "telegram," "bicycle," "photograph" and "democracy," "much as we ourselves have recourse to Latin and Greek." What has changed since then?', 'Many newer words are now borrowed from English and written in katakana instead of being built from Chinese characters', ['Japanese stopped borrowing words', 'All Chinese-based words were removed', 'Japanese now builds new words from Latin'], 'Around 1900 new ideas got kanji words (電報, 写真); today many new words are katakana loans.'],
        ['Chamberlain also wrote that Japanese "owns no kindred" apart from the language of the Luchu (Ryukyu) Islands, and that its classification "remains doubtful." In 1906 Homer Hulbert instead put Korean into a broad "Turanian" family with Turkish, Hungarian and Tamil. Which approach do linguists today find sounder?', 'Chamberlain’s caution: the wide "Turanian" family was later rejected, and the origins of Japanese and Korean are still debated', ['Hulbert’s, because it is proven', 'Neither; both languages are Chinese dialects', 'Both; Japanese and Korean are proven to be related to English'], 'Saying "we don’t know" is sometimes the most scholarly answer.'],
        ['The Unicode FAQ explains that emoji were "originally associated with mobile phone usage in Japan, but are now popular worldwide," and that Unicode uses "emoji" as the plural because of the word’s Japanese origin. What does this show about words traveling?', 'A Japanese word and invention spread worldwide through technology standards, and even its grammar in English reflects its origin', ['Emoji are used only in Japan', 'The word emoji is English', 'Unicode banned the word emoji'], 'Words travel out of Japanese as well as in.']],
      xj: [['チェンバレン（1905）は、日本語は「電報」「自転車」「写真」「民主主義」のような新しいものの語を中国語にたよって作る、「わたしたちがラテン語とギリシャ語にたよるのと同じ」だと書いた。それから何が変わったか。', '新しい語の多くは、今は漢字で作るかわりに英語から借りてカタカナで書く', ['日本語は語を借りるのをやめた', '漢語はすべて消された', '今はラテン語から新しい語を作る'], '1900年ごろ新しい考えは漢語（電報・写真）になったが、今は多くがカタカナの外来語。'],
        ['チェンバレンは、日本語には琉球のことばのほかに「親せきがない」、分類は「はっきりしない」とも書いた。1906年にハルバートは逆に、朝鮮語をトルコ語・ハンガリー語・タミル語などとともに広い「ツラン語族」に入れた。今の言語学者がより確かと見るのはどちらのやり方か。', 'チェンバレンの慎重さ。広い「ツラン語族」はのちにすてられ、日本語と朝鮮語の起源は今も議論されている', ['ハルバートのほう。証明ずみだから', 'どちらでもない。どちらも中国語の方言', '両方。日本語と朝鮮語は英語と親せきだと証明ずみ'], '「わからない」と言うのが、いちばん学問らしい答えのこともある。'],
        ['Unicode の FAQ は、絵文字は「もとは日本の携帯電話の利用と結びついていたが、今は世界じゅうで人気」で、語が日本語から来たので複数形も emoji にしていると説明する。ことばの旅について何を示すか。', '日本の語と発明が技術の標準を通じて世界に広まり、英語での文法までその起源を映している', ['絵文字は日本でだけ使われる', 'emoji は英語の語', 'Unicode は emoji という語を禁じた'], 'ことばは日本語に入るだけでなく、出てもいく。']],
      f: { tr: 'Collect ten words in your language that came from Japanese, or ten Japanese words that came from English. For each, write the meaning in the original language and the meaning after it traveled. Then write five sentences: which word changed most, which kept its meaning, and what the list says about what each culture borrowed.',
        trj: '自分のことばに日本語から入った語を10こ、または日本語に英語から入った語を10こ集める。それぞれ、元のことばでの意味と、旅のあとの意味を書く。それから5文：いちばん変わった語、意味を保った語、そのリストはそれぞれの文化が何を借りたかについて何を語るか。',
        tm: 'Japanese from English: salaryman (office worker), mansion (apartment), konbini (convenience store), pasokon (PC), baiku (motorbike), sumaho (smartphone), terebi (television), viking (buffet), handoru (steering wheel), naitā (night game). "Viking" changed most: from Norse sea raiders to a buffet. "Pasokon" kept its meaning but was shortened. The list shows Japan borrowed words for modern work, homes, machines and leisure, and often shortened them to four syllables.',
        tmj: '英語から日本語へ：サラリーマン（会社員）、マンション（集合住宅）、コンビニ、パソコン、バイク、スマホ、バイキング（ビュッフェ）、ハンドル（車の）、ナイター（夜の試合）、テレビ。いちばん変わったのはバイキング：北欧の海の民から食べ放題へ。パソコンは意味を保ったが短くなった。日本は、近代の仕事・住まい・機械・遊びの語を借り、よく4音に短くしたとわかる。',
        refs: ['Basil Hall Chamberlain, Things Japanese (1905)', 'Unicode Consortium, FAQ: Emoji and Pictographs', 'OpenStax, Introduction to Anthropology, 6.2 and 6.3'] },
      ...RD(TJ('entry "Language"', 'の項目「ことば」', 10,
        'What does Chamberlain say about the family of Japanese, its relation to Korean, and its borrowing from Chinese? Which of his claims still hold today?', 'チェンバレンは、日本語の語族、朝鮮語との関係、中国語からの借用について何と言うか。今も通る主張はどれか。'),
        src('Unicode Consortium, "FAQ: Emoji & Pictographs" (the questions on what emoji are, their plural, and how they differ from emoticons)', 'Unicode コンソーシアム「FAQ：絵文字と絵記号」（絵文字とは何か、複数形、エモーティコンとのちがいの問い、英語）', 'https://www.unicode.org/faq/emoji_dingbats.html', 12,
          'Where does the word emoji come from, and how do emoji differ from emoticons? Which facts in the lecture does the FAQ confirm?', '絵文字という語はどこから来て、絵文字はエモーティコンとどうちがうか。講のどの事実を FAQ がたしかめているか。'),
        tb('an', '6.3', 'Language, Community, and Culture', '6-3-language-community-and-culture', 10,
          'What is a speech community? How do wasei eigo words mark one?', '言語共同体とは何か。和製英語はそれをどうしるすか。'),
        tb('an', '6.2', 'Language and the Mind', '6-2-language-and-the-mind', 24,
          'Can borrowed words change how people think? Test the idea with one word (kaizen, emoji or omotenashi) that entered English.', '借りた語は人の考え方を変えうるか。英語に入った語（カイゼン・絵文字・おもてなし）を1つ使ってたしかめる。'),
        tb('an', '6.1', 'The Emergence and Development of Language', '6-1-the-emergence-and-development-of-language', 24,
          'How do languages change over time? Use katakana loanwords as an example of change you can watch.', 'ことばは時とともにどう変わるか。カタカナの外来語を、目に見える変化の例にする。'),
        qp('an', 6, 'critical-thinking-questions', 15)),
      px: [['What is pasokon?', 'A personal computer.', 'A shortened loanword.'],
        ['Name four Japanese words now used in English.', 'Tsunami, karaoke, sushi, kaizen (also umami, emoji).', 'Words travel out too.'],
        ['Who designed the first popular emoji set, and when?', 'Shigetaka Kurita, in 1999.', 'For a mobile internet service.'],
        ['How many pictures were in Kurita’s set, and how big?', '176 pictures, 12 by 12 pixels.', 'Small and simple.'],
        ['What did MoMA do in 2016?', 'Added Kurita’s original emoji set to its collection.', 'Design history.'],
        ['What is a salaryman?', 'A white-collar office worker.', 'A wasei eigo word.']],
      pxj: [['パソコンとは？', 'パーソナルコンピューター。', '短くした外来語。'],
        ['英語で使われる日本語を4つ。', 'ツナミ、カラオケ、スシ、カイゼン（うま味、絵文字も）。', 'ことばは外にも旅する。'],
        ['最初に広まった絵文字の組をデザインしたのはだれで、いつか。', '栗田穣崇、1999年。', '携帯のインターネットのため。'],
        ['栗田の組には何個の絵があり、大きさは？', '176個、12×12ピクセル。', '小さく簡単。'],
        ['2016年に MoMA は何をしたか。', '栗田の元の絵文字の組を収蔵品に加えた。', 'デザインの歴史。'],
        ['サラリーマンとは？', 'ホワイトカラーの会社員。', '和製英語。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDQ(ID, ED, pick('q'), pick('qj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
  TW_EDG(ID, ED, ['Analyze how writing, isolation, the Meiji reforms and postwar growth shaped modern Japan, and evaluate old sources about them', 'Compare Japanese food, seasons and festivals, pop culture and social customs with your own, and explain how they are changing', 'Evaluate everyday life in Japan today (trains, convenience stores, work and an aging society) using evidence about causes and costs', null],
    ['文字・鎖国・明治の改革・戦後の成長が今の日本をどう形づくったかを分析し、それについての古い資料を評価できる', '日本の食・季節と祭り・大衆文化・社会の習慣を自分のものとくらべ、どう変わっているかを説明できる', '今の日本の日常（電車・コンビニ・仕事・高齢化する社会）を、原因とコストの証拠を使って評価できる', null]);   // 学習目標の言い方を上げる（2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
})();

// 人物・年代を思い出すだけの問いを、中身を問う問いに（2026-12-17 ひびき「人物とか年代はそんな大事ではないことがある。内容が」）。
// 答えが人名・年のものは中身の問いに書きかえ、問いの文に年がついているだけのものは年を消す（年そのものが要点・計算の問いはそのまま）。前の版の学生には前の問い
TW_EDR('jpn101', '2027-03', {
  "ljp3": {
    1: ["What opened between Tokyo and Yokohama?","Japan’s first railway",["The first airport","A bridge to Korea","A university for women"],"Japan’s first railway, between Tokyo and Yokohama, opened in 1872."]
  },
  "ljp9": {
    0: ["What did the railway apologize for?","A train leaving 20 seconds early",["A train arriving a day late","A train with no seats","A strike"],"In November 2017 a Tsukuba Express train left 20 seconds early, and the company formally apologized."]
  }
}, {
  "ljp3": {
    1: ["明治の初めの1872年、東京と横浜のあいだに何が開いた？","日本で最初の鉄道",["最初の空港","韓国への橋","女性のための大学"],"日本最初の鉄道は1872年に東京と横浜のあいだに開いた。"]
  },
  "ljp9": {
    0: ["つくばエクスプレスの会社は、2017年に何について謝った？","電車が20秒早く出発したこと",["電車が1日遅れて着いたこと","席のない電車","ストライキ"],"2017年11月、つくばエクスプレスの電車が20秒早く出発し、会社は正式に謝った。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('jpn101', '2027-03', {
  "ljp1": { q: {
    0: "Korean letters, which traders brought to Japan and slowly reshaped into new signs",
    3: "Because kana was older than kanji, and the court simply wanted to go back to the first writing that Japan had ever used before"
  }, x: {
    0: "That women at the court were not allowed to read, so the diary had to be read aloud to them",
    1: "A collection of court laws and rules about rank, written to guide officials in their daily duties"
  } },
  "ljp2": { q: {
    3: "Because Japan had no deep ports for big foreign ships, so trade with Europe was simply too hard to keep going",
    4: "Only British ships could visit, so the word \"closed\" fits better, since every other nation was turned away at the coast"
  }, x: {
    0: "The shogun himself had secretly asked Perry to come, hoping that American warships would help him crush the rebel lords who wanted to bring the emperor back",
    1: "The Dutch traders at Dejima quietly took over the city of Edo, and the emperor came back only after they chose to sail away home"
  } },
  "ljp3": { q: {
    0: "A school in Edo where young samurai learned Western languages and the sword together",
    2: "Send no one abroad, and build every idea at home from scratch.",
    3: "Because the leaders wanted a long holiday abroad after the hard years of civil war, and the trip let them rest far away from all of their tiring duties",
    4: "Fast modernization never has real risks, as long as the town builds everything in the right order"
  }, x: {
    0: "It was sent by the shogun, who wanted to buy foreign warships and new guns so that he could win back his power from the emperor",
    1: "Nothing has changed: the emperor still holds all power, and the people only advise him"
  } },
  "ljp4": { q: {
    1: "Ten long years of war with nearby countries after 1990",
    2: "Japan never grew at all, and stayed poor from 1945 until now.",
    3: "Because Tokyo had no roads at all, so visitors to the Games could not travel any other way",
    4: "Prices will rise forever, so the bank should lend even more, because land can never lose its value"
  }, x: {
    0: "GDP fell all the way to zero, while the number of factories in Japan grew about eight times over",
    1: "It banned all factories that might ever make weapons, which closed most of the country's heavy industry for many years"
  } },
  "ljp5": { q: {
    0: "Sushi, which he first made by putting raw fish on rice",
    3: "Because Ikeda hid his results for many years and never let any scientist outside of Japan test his work or read about what he had found",
    4: "Raw flour and plain water, which are used in almost every kind of Italian pasta dough"
  }, x: {
    0: "Plain sea salt from the fish",
    1: "Ten sweet desserts served one after another in a long row"
  } },
  "ljp6": { q: {
    0: "A new fast train line that runs from the south to the north",
    2: "The snow report for August in the high mountain areas",
    3: "Because cherry blossoms are eaten at every meal in spring, so a short season means a short supply of a favorite food",
    4: "A New Year shrine visit together, held indoors on a quiet winter morning, with prayers for a good year"
  }, x: {
    0: "It is a harvest race where young men run through the rice fields at night",
    1: "Japanese flowers are much larger and have a far stronger and sweeter smell than any of those grown in Europe"
  } },
  "ljp7": { q: {
    0: "Stopped drawing faces and showed only the backs of people",
    3: "Because it made each film much longer, so theaters could charge a lot more money for every single ticket they sold to fans",
    4: "Release the game only in one small city, and keep it away from cards, TV shows and films"
  }, x: {
    0: "Japan should stop all art and put its full effort into the army, because that is the only thing the world respects",
    1: "Culture can move only from Japan outward to other countries, and foreign books have never shaped any Japanese writers or artists at all"
  } },
  "ljp8": { q: {
    0: "Left the stadium right away to catch trains",
    1: "A sports rule about bowing to the other team after a match",
    3: "Because fans are paid by the stadium for every bag of trash they pick up, so cleaning is really a small part-time job",
    4: "They have already agreed, and now they are only waiting for the signed contract to come by mail"
  }, x: {
    0: "Japanese gifts are always poor in quality, so the giver honestly warns the receiver not to expect much"
  } },
  "ljp9": { q: {
    2: "Nothing can be done, so just accept being late without any proof.",
    3: "To greet the passengers in a warm and friendly way as each train slowly comes into the station",
    4: "Remove all timetables from the city, so the drivers feel no pressure at all and the buses simply come and go whenever they are ready to leave the depot"
  }, x: {
    0: "The railway was run by China for many long years, and Japan only bought it back from them much later on"
  } },
  "ljp10": { q: {
    0: "See a doctor there and get medicine for a cold",
    1: "They become small schools for the children nearby.",
    3: "Because convenience stores sell wood, steel and other building materials, so towns can rebuild their homes straight from the shelves",
    4: "Ban all online services, so that people have to use the last post office in the nearest big city"
  }, x: {
    0: "The handbook counts only the stores in Tokyo, while the industry groups count every single store across the whole country, and also many stores in other countries abroad"
  } },
  "ljp11": { q: {
    2: "The law requires it, so every worker must stay until midnight daily.",
    3: "Because workers were paid only on weekends, so they stayed very late on weekdays to finish all of their tasks before payday finally came around each week",
    4: "Only physical jobs carry any real risk, so office work of 60 hours a week is safe at any age, as long as people sit down and take short breaks"
  }, x: {
    0: "It banned all overtime at once across the country and closed down any company where people were found working late at night",
    1: "The number of overwork deaths is falling to zero, so long hours are no longer a danger anywhere"
  } },
  "ljp12": { q: {
    3: "Because building new houses is illegal in Japan, so old houses stay empty while people wait for permission to build",
    4: "Tear down all of the empty homes, leave the town completely, and move every family that still lives there to the nearest big city"
  }, x: {
    1: "Deaths will soon stop rising, so the population will start to grow again within just a few years from now"
  } },
  "ljp13": { q: {
    3: "Because customers must always speak kenjougo to the shop staff, so the staff simply answer back in a different style of speech",
    4: "Sato-chan, to sound friendly and show the client how close and relaxed your team really is"
  }, x: {
    0: "Calling a small child -sama at home, to teach the child from an early age to respect all the older people in the family",
    1: "Using -chan for your teachers to show that you feel very close to them"
  } },
  "ljp14": { q: {
    3: "Because the official Unicode FAQ says so very clearly, and most people read that FAQ carefully before they start to use emoji on their phones",
    4: "Refuse, because \"Viking\" sounds dangerous, and you should never accept an invitation you do not understand"
  }, x: {
    0: "Japanese stopped borrowing words from other languages, and now builds every new word only from old native Japanese roots",
    1: "Hulbert's, because it is now fully proven by many studies that Korean, Turkish, Hungarian and Tamil all come from one shared parent language",
    2: "The word emoji is really an English word, and Japan only borrowed it back from American phone makers much later on, after they made it popular"
  } }
}, {
  "ljp1": { q: {
    0: "朝鮮から商人が持ちこんだハングルを、少しずつ形を変えて作った文字",
    3: "漢字は役所でしか使ってはいけないと法律で決まり、ふつうの人々はかわりの文字をどうしても作らなければならなかったから"
  }, x: {
    0: "本当は女の人が自分で書いた日記で、紀貫之はそれを書き写しただけだということ",
    1: "宮廷の役人のための法律や身分のきまりを集めた本で、毎日の仕事の手引きとして書かれたもの"
  } },
  "ljp2": { q: {
    3: "日本には大きな外国の船が入れる深い港がなく、ヨーロッパとの貿易をつづけることができなかったから",
    4: "どの国とも自由に貿易していたので、「切りはなされた」はまちがいで、「とても開かれていた」と言うほうがずっと正しい"
  }, x: {
    0: "ペリー自身が明治維新を前もって計画し、日本の思想家たちはただそれにしたがって動いただけだということ",
    1: "将軍は年をとったことだけを理由に自分から引退し、開国やほかの勢力とはまったく関係なく政府がおわった"
  } },
  "ljp3": { q: {
    0: "将軍の政府と天皇の側が国の中でたたかった、短いけれど大きな戦争のこと",
    2: "だれも外国へ送らず、すべての考えを国の中だけで一から作りあげる。",
    3: "長い戦争のあとで指導者たちがみな休みをほしがり、仕事からはなれて外国でゆっくりと体を休めたかったから",
    4: "近代化には危険はなく、正しい順番で作れば、何ひとつ心配はいらない"
  }, x: {
    0: "将軍が送ったもので、天皇から力をとりもどすために外国の船と銃を買うのが目的だった"
  } },
  "ljp4": { q: {
    1: "1990年ごろに始まった、となりの国との長い10年の戦争",
    4: "値段は永久に上がりつづけるので、銀行はもっと貸せばよく、土地が値打ちを失うことはない"
  }, x: {
    0: "工場の数が8倍になり、ものを作る国の力が本当にそれだけ大きく育ったということを示している",
    1: "経済とはまったく関係がなく、戦争をしないという約束はお金とは別の話だった"
  } },
  "ljp5": { q: {
    0: "生の魚をご飯にのせる、すしの作り方",
    2: "砂糖をもっとたくさん入れて、あまみでかくす。",
    3: "池田が結果を何十年もかくし、日本の外の科学者が調べたり読んだりすることを、けっしてゆるさなかったから",
    4: "ほとんどのパスタの生地に使う、生の小麦粉とただの水と、ほんの少しの塩"
  }, x: {
    1: "生の魚だけを、たくさんの皿に分けて出す形"
  } },
  "ljp6": { q: {
    0: "南と北の町が天気をきそう戦い",
    3: "春の食事ではいつも桜の花を食べるので、花の季節が短いと好きな食べ物がすぐになくなってしまうから",
    4: "夏の盆おどりを会社の中で開き、チームのみんなでいっしょに楽しくおどる"
  }, x: {
    0: "秋の取り入れのあと、村の若者が夜の田の中を走ってきそう競走",
    1: "どの家にも大きな温室があり、一年じゅう花をそだてて、通る人にいつも見せている"
  } },
  "ljp7": { q: {
    0: "顔をかくのをやめて、人の後ろすがただけを見せるようにした",
    2: "その通り。漫画は小さな子どもだけが読むもので、大人はまったく読まない。",
    3: "1本の映画をずっと長くできたので、映画館が切符をもっと高い値段で売れるようになったから",
    4: "1つの小さな町だけで売り、カードや番組や映画には広げないで、ゲームだけを大事に守りつづける"
  }, x: {
    0: "茶は満州で生まれたので、日本の茶の文化は本当はすべて外国から来たものだということ",
    1: "文化は日本から外へだけ動き、外国の本が日本の作家をそだてたことは、これまで一度もなかったということ"
  } },
  "ljp8": { q: {
    1: "細くて長い、寒い冬に食べる温かいめんの一種",
    3: "スタジアムがごみの袋ひとつごとにファンにお金をはらうので、掃除は小さなアルバイトのようなものだから",
    4: "もう提案に賛成していて、あとは契約書が郵便でとどくのをしずかに待っているだけ"
  }, x: {
    0: "日本人は贈り物をするのがとてもきらいで、本当は相手に何もあげたくないのだと、正直に口に出して言っている"
  } },
  "ljp9": { q: {
    3: "昔からつづくおどりの伝統で、駅で待っているお客を楽しませるためだから",
    4: "時刻表をすべてなくして、運転手が何の圧力もまったく感じないようにし、バスはそれぞれ準備ができたときにいつでも好きに出発する"
  }, x: {
    0: "鉄道は長いあいだ中国が動かし、日本はずっとあとになってそれを買いもどしただけだ"
  } },
  "ljp10": { q: {
    0: "医者にみてもらい、かぜの薬をもらうこと",
    1: "店を1年間すっかり閉めて、だれも中に入れない。",
    3: "コンビニは木や鉄などの建築の材料をたくさん売っているので、町の人が店のたなから自分の家をすぐに建てなおすことができるから",
    4: "ネットのサービスをすべて禁じて、人々がいちばん近い大きな町の郵便局まで行くようにする"
  }, x: {
    0: "どちらかの数がうそで、本当はどちらかの団体が自分に都合よく、数をわざと大きく、または小さく書いている",
    1: "コンビニが病院にかわり、災害のあとはけがの手当てや薬の処方までするようになる"
  } },
  "ljp11": { q: {
    2: "法律がそれを求めていて、すべての働く人は真夜中までいなければならない。",
    3: "給料が週末にだけ出たので、平日は給料日までに自分の仕事をすべて終わらせようと、毎日おそくまで残ったから",
    4: "60時間は法律で決まった最低の時間なので、それより少なく働くことは、本当はどの会社でもゆるされていない"
  }, x: {
    0: "長時間はたらく会社をすべて閉じさせ、残業を国じゅうでいっぺんに禁止した",
    1: "過労死は日本にだけあり、ほかの国ではまったく一度も見られないということ"
  } },
  "ljp12": { q: {
    3: "日本では新しい家を建てることが法律で禁じられていて、人々は許可を待つあいだ古い家を空けているから",
    4: "都会への引っこしを法律で禁じて、若い人がみんな町を出られないようにし、そのかわりに町の外へ行くことも許可がいるようにする"
  }, x: {
    1: "死亡はすぐに止まるので、人口はほんの数年でまた元のように増えはじめる"
  } },
  "ljp13": { q: {
    0: "英語から来た、カタカナで書く外来語",
    3: "2つの動詞はそれぞれまったく別の行動を意味していて、同じ動きをさしているのではないから",
    4: "親しさとチームの仲のよさを相手に見せるために、わざと「佐藤ちゃん」と明るくよぶ"
  }, x: {
    0: "宮廷で中国語を話し、ふつうの日本語よりもずっとていねいに、またえらそうに聞こえるようにするという古い習慣",
    1: "大事なお客にため口を使い、親しさをはっきり見せること"
  } },
  "ljp14": { q: {
    3: "栗田が英語の emotion から名前をつけたのだと、自分で本や新聞の記事の中ではっきりと何度も書いているから",
    4: "あぶなそうな名前なので、意味をまったく聞かずに、すぐにていねいにことわって一人で食べる"
  }, x: {
    0: "漢字で作った語はすべて国の命令で消され、今はもうまったく使われていない",
    1: "ハルバートのほう。広い「ツラン語族」は今では世界の多くの研究によってしっかりと証明され、だれもうたがっていないから",
    2: "emoji はもとは英語の語で、日本はあとからアメリカの電話の会社からそれを借りただけだ"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('jpn101', '2027-03', {
  "ljp1": {"now":["People switch writing styles between formal emails and casual chats with friends.","Ki no Tsurayuki wrote his diary in kana as a woman to write more freely. Choosing a script or style still changes what you can say."],"nowj":["人が、かたいメールと友だちとの気軽なチャットで書き方を使い分ける。","紀貫之は、もっと自由に書くため女性のふりをしてかなで日記を書いた。文字や文体の選び方は今も、言えることを変える。"]},
  "ljp2": {"now":["A country opens its borders to more tourists and foreign workers, and debates follow.","Japan's long closure ended when Perry's black ships arrived. Deciding how open to be is still a national question."],"nowj":["国が観光客や外国人労働者にもっと国境を開き、議論が起こる。","日本の長い鎖国は、ペリーの黒船で終わった。どれだけ開くかを決めることは今も、国の問いだ。"]},
  "ljp3": {"now":["A company sends staff abroad to study how other firms work.","The Iwakura Mission spent two years studying Western countries to modernize Japan. Learning from others still speeds up change."],"nowj":["会社が、ほかの会社のやり方を学ぶため社員を海外に送る。","岩倉使節団は、日本の近代化のため2年かけて欧米を視察した。他から学ぶことは今も、変化を速める。"]},
  "ljp4": {"now":["High-speed trains connect cities across Asia and Europe.","The 1964 Shinkansen showed postwar Japan's recovery and set a model for fast rail. Infrastructure still signals a country's ambitions."],"nowj":["高速鉄道が、アジアやヨーロッパの都市を結ぶ。","1964年の新幹線は戦後日本の復興を示し、高速鉄道の手本になった。インフラは今も、国の志を示す。"]},
  "ljp5": {"now":["Chefs worldwide use \"umami\" to describe a rich, savory taste.","Ikeda identified umami from kombu broth in 1908. A taste once unnamed is still part of global cooking."],"nowj":["世界中の料理人が、こくのある味を「うま味」と呼ぶ。","池田菊苗は1908年に昆布だしからうま味を見つけた。名前のなかった味は今も、世界の料理の一部だ。"]},
  "ljp6": {"now":["Weather apps forecast when cherry blossoms will bloom in each city.","The sakura front and Obon homecoming show how seasons shape Japanese life. Seasonal events still organize the year."],"nowj":["天気アプリが、各地の桜の開花を予報する。","桜前線とお盆の帰省は、季節が日本の暮らしを形づくることを示す。季節の行事は今も、1年を組み立てる。"]},
  "ljp7": {"now":["A Japanese game or anime franchise is loved by children around the world.","Tezuka's Astro Boy set the style and business of TV anime. Anime and games are still major cultural exports."],"nowj":["日本のゲームやアニメのシリーズが、世界中の子どもに愛される。","手塚治虫の鉄腕アトムは、テレビアニメの作り方と商売の形を決めた。アニメとゲームは今も、大きな文化の輸出品だ。"]},
  "ljp8": {"now":["Fans at a concert stay to pick up trash before leaving.","Japanese fans clean stadiums because tidying shared spaces is taught from school. Shared habits still show up in public places."],"nowj":["コンサートのファンが、帰る前にごみを拾う。","日本のファンが会場を掃除するのは、学校から共有の場の片づけを習うから。共通の習慣は今も、公共の場に現れる。"]},
  "ljp9": {"now":["A delayed train gives passengers an official note for work or school.","A train company apologized for leaving 20 seconds early. Punctuality is still a deep expectation."],"nowj":["遅れた電車が、乗客に仕事や学校向けの遅延証明を出す。","鉄道会社は、20秒早く出発したことを謝った。時間を守ることは今も、深い期待だ。"]},
  "ljp10": {"now":["During a disaster, convenience stores stay open to provide water and supplies.","Konbini serve as infrastructure for payments, mail and emergencies. They are still part of how cities run."],"nowj":["災害のとき、コンビニが開き続けて水や物資を届ける。","コンビニは、支払い、郵便、非常時のインフラとして働く。今も、都市が回るしくみの一部だ。"]},
  "ljp11": {"now":["Companies introduce limits on overtime and \"work-style reform.\"","Karoshi showed the deadly cost of extreme work hours. Work-life balance is still a policy priority."],"nowj":["会社が残業の上限や「働き方改革」を始める。","過労死は、極端な長時間労働の命にかかわる代償を示した。仕事と生活のつり合いは今も、政策の優先事項だ。"]},
  "ljp12": {"now":["A town offers cheap houses to attract young families from cities.","Japan's aging and shrinking population left millions of homes empty. Towns still try new ways to bring people back."],"nowj":["町が、都会の若い家族を呼ぶため安い家を提供する。","日本の高齢化と人口減少で、何百万もの家が空き家になった。町は今も、人を呼びもどす新しい方法を試す。"]},
  "ljp13": {"now":["A new employee learns when to use \"-san\" and polite forms at work.","Keigo shows respect and relationships through grammar. Choosing the right level is still an everyday skill."],"nowj":["新入社員が、職場で「さん」とていねいな形をいつ使うかを覚える。","敬語は、文法で敬意と関係を示す。正しい段を選ぶことは今も、毎日の力だ。"]},
  "ljp14": {"now":["People around the world use \"emoji\" in their messages.","Japanese borrows and reshapes English words, and also exports words like emoji. Words still travel both ways between languages."],"nowj":["世界中の人が、メッセージで「絵文字」を使う。","日本語は英語の語を借りて作りかえ、絵文字のような語を輸出もする。言葉は今も、言語の間を両方向に旅する。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('jpn101', '2027-03', {"ljp7":{"0":["Drawing many new pictures for every second of a weekly TV cartoon costs too much for a small studio. Which way of saving money would most change how the show looks?","Use fewer drawings per second and reuse scenes.",["Pay the artists less money each week.","Show the cartoon on fewer channels across the country.","Use cheaper paper."],"Tezuka's team did this for Astro Boy in 1963, and the limited, reused animation shaped the anime style for decades."]}}, {"ljp7":{"0":["毎週のテレビアニメで、1秒ごとに新しい絵をたくさんかくのは、小さなスタジオには高すぎる。お金を節約するやり方で、番組の見た目をいちばん変えるのは？","1秒あたりの絵の数を減らし、場面をくり返し使う。",["絵をかく人の給料を毎週へらす。","全国の、もっと少ないテレビのチャンネルだけで流す。","安い紙を使う。"],"手塚のチームは1963年の『鉄腕アトム』でこうした。絵の少ない、くり返しのアニメが、何十年もアニメの型になった。"]}});
// 国や社会の統計・議員の数を覚えるだけの問いを、考える問いに（2026-12-27 本人がカードで「統計と議員の数を直す」）。数字は「なぜ」に回す
TW_EDR('jpn101', '2027-03', {
  "ljp12": {"0":["In Japan, the share of older people keeps growing even though the number of older people does not explain it all. What else makes the share rise?","Fewer babies are born, so there are fewer young people",["More houses stand empty, so there are fewer young people","More robots are used in care, so older people are counted twice","More people live in cities, so older people move abroad"],"About 29 percent of people in Japan are 65 or older. A share depends on both parts: people live longer, and fewer children are born."]}
}, {
  "ljp12": {"0":["日本では、65歳以上の人の割合が上がり続けている。長生きする人がふえたことのほかに、割合を上げているものは？","生まれる子どもがへり、若い人の数が少なくなったこと",["空き家がふえて、若い人の住む家が少なくなったこと","介護ロボットがふえて、お年寄りが働かなくなったこと","都市に住む人がふえて、お年寄りが外国へ移ったこと"],"日本では約29%の人が65歳以上。割合は、上と下の両方で決まる。長生きする人がふえ、生まれる子どもがへると、割合は上がる。"]}
});
