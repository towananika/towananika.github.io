/* KOR 101 韓国学入門 2027年3月版（2026-12-12、授業の物差し「全科目を95%に」の3月版の12こめ。BIO 110 と同じ形）。
   1月版・2月版がなかった科目なので、なぜ・問い・初見・書く課題と講の課題・期末30を1つの版で入れる。
   12月版から変えるもの（合格線・本文は同じ）：
   ・どの問いにも「なぜ」（w / wj）。各講に2問足して5問（q / qj。1問は「なぜ」、1問は初めて見る場面で使う問い）
   ・期末だけの初見の問いを各講2つ（lko1・lko14 は3つ）＝30（x / xj）。期末は30問
   ・ためしてみよう（tr）と見本の答え（tm）、講ごとの原典（refs）
   ・学習目標の1〜3つめの言い方を上げる（TW_EDG。2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
   ・講の課題：📜 原典（Hulbert『朝鮮史』『消えゆく朝鮮』・Griffis『隠者の国 朝鮮』・Bishop『朝鮮とその隣国』・McKenzie『朝鮮の自由のたたかい』と
     1919年の独立宣言・朝鮮戦争休戦協定（1953）・大韓民国憲法（1987）・米海兵隊の公刊戦史（1954）・世界銀行『東アジアの奇跡』（1993）・
     IMF の金融セクター評価（2020）と4条協議の報告（2025）・ハン・ガンのノーベル賞講演（2024）・Underwood『朝鮮語入門』（1914年改訂版））と
     📘 教科書（OpenStax の Introduction to Anthropology・Introduction to Sociology 3e・World History 1/2・Introduction to Political Science・
     Microbiology・Principles of Economics 3e の節と章末の問い）。書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。
     分は語数からの見積もり（教科書は約150語/分、今の文書は約130語/分、古い原典は約120語/分、章末の問いは15分）。原典と教科書は英語。
     100年以上前の西洋人の本は、その時代の見方（かたより・まちがい）もふくめて読み、今の研究とくらべる。 */
(() => {
  const ID = 'kor101', ED = '2027-03', PM = 10;
  const BK = {
    an: ['Introduction to Anthropology', 'introduction-anthropology'], soc: ['Introduction to Sociology 3e', 'introduction-sociology-3e'],
    wh1: ['World History Volume 1', 'world-history-volume-1'], wh2: ['World History Volume 2', 'world-history-volume-2'],
    ps: ['Introduction to Political Science', 'introduction-political-science'], mb: ['Microbiology', 'microbiology'], eco: ['Principles of Economics 3e', 'principles-economics-3e']
  };
  const OS = b => 'https://openstax.org/books/' + BK[b][1] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax『${BK[b][0]}』${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = { 'critical-thinking-questions': 'Critical Thinking Questions', 'check-your-understanding-questions': 'Check Your Understanding Questions',
    'application-and-reflection-questions': 'Application and Reflection Questions', 'review-questions': 'Review Questions', 'section-quiz': 'Section Quiz',
    'short-answer': 'Short Answer', 'critical-thinking': 'Critical Thinking' };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const qp = (b, ch, kind, m) => [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, RQ[0], 'tb'],
    [`OpenStax『${BK[b][0]}』第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const IA = id => 'https://archive.org/details/' + id;
  const HP = (part, partj, m, q, qj) => src(`Homer B. Hulbert, The Passing of Korea (1906), ${part}`, `ホーマー・ハルバート『消えゆく朝鮮』（1906年）${partj}（英語）`, IA('passingkorea00hulb'), m, q, qj);
  const GR = (part, partj, m, q, qj) => src(`William Elliot Griffis, Corea, the Hermit Nation (first ed. 1882; 9th ed. 1911), ${part}`, `ウィリアム・グリフィス『隠者の国 朝鮮』（初版1882年。1911年第9版）${partj}（英語）`, GB(67141), m, q, qj);
  const BI = (part, partj, m, q, qj) => src(`Isabella Bird Bishop, Korea and Her Neighbors (1897), ${part}`, `イザベラ・バード（ビショップ）『朝鮮とその隣国』（1897年）${partj}（英語）`, GB(69300), m, q, qj);
  const UW = (part, partj, m, q, qj) => src(`Horace G. Underwood, An Introduction to the Korean Spoken Language (first ed. 1890; revised ed. 1914), ${part}`, `ホレス・アンダーウッド『朝鮮語入門』（初版1890年。1914年改訂版）${partj}（英語）`, IA('introductiontoko00unde'), m, q, qj);
  const IMF25 = 'https://www.imf.org/-/media/files/publications/cr/2025/english/1korea2025001-print-pdf.pdf';
  const IMF20 = 'https://www.imf.org/-/media/files/publications/cr/2020/english/1korea2020001.pdf';
  const D = {
    lko1: {
      w: ['Sejong’s aim was to let ordinary people write their own language; spoken Korean was kept, not replaced.',
        'The 1446 book that explains the script (the Haerye) says the basic consonants copy the shape of the mouth, tongue and throat.',
        'The same book says a clever person can learn it in a morning and a slow one in ten days, so "years" is wrong.'],
      wj: ['世宗のねらいは、ふつうの人が自分のことばを書けるようにすること。話すことばの朝鮮語はそのまま残した。',
        '1446年の解説書（解例）は、基本の子音が口・舌・のどの形をうつしていると書いている。',
        '同じ本に、かしこい人は朝のうちに、ゆっくりな人でも10日で学べるとある。「何年も」はまちがい。'],
      q: [['Why did a phonetic alphabet help ordinary people more than Chinese characters did?', 'It has a small set of letters for sounds, so anyone who speaks Korean can learn to write it quickly', ['It had more letters than Chinese', 'It was only for scholars', 'It replaced spoken Korean with Chinese'], 'Chinese characters need thousands of signs learned over years; an alphabet for sounds needs only a few dozen.'],
        ['A teacher has two weeks to teach adults who cannot read. Using the lecture, what is the best plan?', 'Teach the sound letters of an alphabet like Hangul, which a slow learner can master in about ten days', ['Teach 3,000 Chinese characters first', 'Wait until they are children again', 'Teach only by speaking, never writing'], 'Sejong’s design goal was exactly this: quick literacy for people with little time.']],
      qj: [['朝鮮の時代、音をあらわすハングルが、漢字よりふつうの人を助けたのはなぜか。', '音をあらわす少ない字の組なので、朝鮮語を話す人ならだれでも早く書けるようになる', ['漢字より字が多かったから', '学者だけのものだったから', '話すことばを漢文に置きかえたから'], '漢字は何千もの字を何年もかけて覚える。音の文字なら数十で足りる。'],
        ['字の読めない大人に2週間で教える先生がいる。講の内容から、いちばんよい計画は？', 'ハングルのような音の文字を教える。ゆっくりな人でも約10日で身につく', ['まず漢字3,000字を教える', '子どもにもどるまで待つ', '話すだけで書くことは教えない'], '世宗の設計の目的はまさにこれ：時間の少ない人がすぐ読み書きできること。']],
      x: [['In 1905 Hulbert wrote that Korean histories "are almost a unit in affirming that the alphabet is drawn from the Sanscrit." The original 1446 Haerye was found in 1940. What does it say about the consonants?', 'They were modeled on the shape of the speech organs (mouth, tongue, throat) when making each sound', ['They were copied letter by letter from Sanskrit', 'They were Chinese characters cut in half', 'They were chosen by drawing lots'], 'Before 1940 writers had to guess the origin; the rediscovered book gave the designers’ own explanation.'],
        ['Hulbert calls King Sejong "but little lower than the great Phoenician" (Cadmus). What is he comparing?', 'Making a new phonetic alphabet that let many people read, as the Phoenician alphabet did', ['Building ships for trade', 'Winning a war against China', 'Writing a long poem'], 'The comparison is about inventing a simple sound-based script.'],
        ['A newspaper says, "Hangul spread to everyone right after 1446." Which is more accurate?', 'Many scholars kept using Chinese characters for centuries; Hangul became the main script much later, in modern times', ['Chinese characters vanished in 1446', 'Hangul was banned forever', 'Only kings ever used Hangul'], 'The lecture says scholars resisted; Hulbert (1906) still saw Chinese as the script of the educated.']],
      xj: [['1905年にハルバートは、朝鮮の史書は「字母がサンスクリットから来たとほぼ一致して言う」と書いた。1940年に見つかった1446年の『解例』は子音について何と言うか。', '音を出すときの口・舌・のどの形をもとにした', ['サンスクリットを1字ずつ写した', '漢字を半分に切った', 'くじで決めた'], '1940年より前は起源を推測するしかなかった。見つかった本が作った人たち自身の説明をあたえた。'],
        ['ハルバートは世宗を「偉大なフェニキア人（カドモス）より少し低いだけ」と言う。何をくらべているか。', '多くの人が読めるようになる新しい音の文字を作ったこと（フェニキア文字のように）', ['交易の船を作ったこと', '中国との戦争に勝ったこと', '長い詩を書いたこと'], '音にもとづく簡単な文字を発明したことのくらべ。'],
        ['新聞が「1446年のすぐあとにハングルは全員に広まった」と書いた。より正しいのは？', '学者は何百年も漢字を使いつづけ、ハングルが主な文字になったのはずっと後の近代', ['1446年に漢字は消えた', 'ハングルは永久に禁じられた', 'ハングルを使ったのは王だけ'], '講は学者が反対したと言う。ハルバート（1906）も漢文を学のある人の文字と見ている。']],
      f: { tr: 'Write your own name and three Korean words you know in Hangul, using a chart of the 24 basic letters. Time yourself. Then write five sentences: how long did it take, which letters were easy because of their shape, and why might an alphabet like this have frightened scholars who had spent years on Chinese characters?',
        trj: '24の基本字の表を見ながら、自分の名前と知っている朝鮮語3語をハングルで書く。時間をはかる。それから5文で書く：何分かかったか、形のおかげで覚えやすかった字はどれか、漢字に何年もかけた学者にとって、なぜこのような文字がこわかったかもしれないか。',
        tm: 'I wrote my name and 사랑 (love), 학교 (school) and 김치 (kimchi) in 25 minutes. ㅁ and ㅇ were easy: one is a closed mouth, the other an open throat. The vowels made sense once I saw the dot, line and standing person. A scholar who had spent twenty years on characters might fear losing his special place, because now a servant could write too. That fear shows that a script is about power as well as sounds.',
        tmj: '名前と、사랑（愛）・학교（学校）・김치（キムチ）を25分で書けた。ㅁ と ㅇ はかんたん：とじた口と、ひらいたのど。母音も、点・横線・立つ人とわかってから意味がわかった。20年漢字を学んだ学者は、使用人まで書けるようになると自分の特別な場所を失うとおそれたかもしれない。文字は音だけでなく力の話でもあるとわかる。',
        refs: ['Hunminjeongeum Haerye (1446)', 'Homer B. Hulbert, The History of Korea (1905)', 'Homer B. Hulbert, The Passing of Korea (1906)'] },
      ...RD(src('Homer B. Hulbert, The History of Korea, Vol. 1 (Seoul, 1905), "Modern Korea," the passage on King Se-jong’s alphabet', 'ホーマー・ハルバート『朝鮮史』第1巻（ソウル、1905年）「近代朝鮮」の世宗の字母のところ（英語）', GB(52127), 7,
        'Hulbert says Korean histories trace the alphabet to Sanskrit. What reasons does he give, and how does the 1446 Haerye (found in 1940) change the story?', 'ハルバートは、史書が字母をサンスクリットに結びつけると言う。どんな理由をあげているか。1940年に見つかった1446年の『解例』は話をどう変えるか。'),
        HP('Chapter XXIII, "Literature"', 'の第23章「文学」', 23,
          'What does Hulbert think of Chinese characters and of the native script? Find one sentence that shows his own bias, and rewrite it neutrally.', 'ハルバートは漢字と朝鮮の文字をどう見ているか。かれ自身のかたよりが出ている1文を見つけ、かたよらない文に書きなおす。'),
        tb('an', '6.1', 'The Emergence and Development of Language', '6-1-the-emergence-and-development-of-language', 24,
          'How does the section separate spoken language from writing? Where does a script like Hangul fit in that story?', 'この節は、話すことばと書くことをどう分けているか。ハングルのような文字はその話のどこに入るか。'),
        tb('wh1', '12.3', 'Border States: Sogdiana, Korea, and Japan', '12-3-border-states-sogdiana-korea-and-japan', 34,
          'How did Korea borrow from China and still keep its own path? List two examples from the section.', '朝鮮は中国から取り入れながら、どう自分の道を保ったか。節から例を2つあげる。'),
        qp('wh1', 12, 'check-your-understanding-questions', 15)),
      px: [['When was Hangul finished and when was it announced?', 'Finished in 1443, announced in 1446 as Hunminjeongeum.', 'Two dates are often mixed up.'],
        ['What does Hunminjeongeum mean?', 'The correct sounds for teaching the people.', 'The name states the purpose.'],
        ['What three shapes are the basic vowels built from?', 'A dot (heaven), a flat line (earth) and a standing line (person).', 'A small set of parts makes all vowels.'],
        ['Why did many scholars resist Hangul?', 'Chinese learning gave them status, and they saw the new script as low or un-Chinese.', 'A script can protect or break a class’s privilege.'],
        ['What day celebrates Hangul in South Korea?', 'Hangul Day, October 9.', 'The date marks the 1446 announcement.'],
        ['Why should we be careful with Hulbert’s 1905 claim about Sanskrit?', 'The Haerye, found in 1940, gives the makers’ own account: the shapes of the speech organs.', 'Check old claims against newer primary sources.']],
      pxj: [['ハングルが完成したのはいつ、発表はいつか。', '1443年に完成、1446年に訓民正音として発表。', '2つの年はよくまざる。'],
        ['訓民正音とはどういう意味か。', '民に教える正しい音。', '名前が目的をあらわす。'],
        ['基本の母音は、どの3つの形からできているか。', '点（天）、横線（地）、立つ線（人）。', '少ない部品ですべての母音を作る。'],
        ['多くの学者がハングルに反対したのはなぜか。', '漢学がかれらの地位を作っていて、新しい文字を低いもの・中国らしくないものと見たから。', '文字は身分の特権を守りも、こわしもする。'],
        ['韓国でハングルを祝う日は？', 'ハングルの日、10月9日。', '1446年の発表を記念する。'],
        ['ハルバートの1905年のサンスクリット説に注意がいるのはなぜか。', '1940年に見つかった『解例』に、作った人たち自身の説明（発音する器官の形）があるから。', '古い主張は新しい一次資料とくらべる。']]
    },
    lko2: {
      w: ['"Korea" comes from Goryeo (918–1392), the name foreign traders used; Seoul and Joseon came later.',
        'The gwageo tested classic texts to choose officials; it began in Goryeo in 958 and ended in 1894.',
        'For more than nine hundred years a test decided who rose, so exams still feel like the road to success.'],
      wj: ['「コリア」は外国の商人が使った高麗（918〜1392）の名から来た。ソウルや朝鮮はもっと後。',
        '科挙は古典のテストで役人をえらんだ。高麗の958年に始まり、1894年に終わった。',
        '900年以上テストが出世を決めたので、今も試験が成功への道に感じられる。'],
      q: [['Why did Joseon’s rulers like a written exam for choosing officials?', 'It chose men by learning in Confucian classics, which made the state look fair and loyal to Confucian ideas', ['It let the king sell posts for money', 'It chose officials by sports', 'It kept everyone from studying'], 'An exam on the classics spread the ruling ideas and gave a road to office based on merit, at least in theory.'],
        ['A tourist sees a jade-green bowl and a hall holding 80,000 carved wooden blocks. Which kingdom’s heritage is this?', 'Goryeo: celadon and the carved Buddhist canon', ['Joseon in 1900', 'Modern Seoul', 'Japan’s Edo period'], 'Both are Goryeo’s best-known achievements.']],
      qj: [['朝鮮王朝の支配者が、役人えらびに筆記試験を好んだのはなぜか。', '儒教の古典の学びで人をえらぶので、国が公平で儒教に忠実に見えたから', ['王が役職をお金で売れたから', 'スポーツで役人をえらんだから', 'だれも勉強しないようにしたから'], '古典の試験は支配の考えを広め、（たてまえでは）実力で役職に上がる道をあたえた。'],
        ['旅行者が、ひすい色の器と、8万枚以上の彫った版木をおさめる建物を見た。これはどの王朝の遺産か。', '高麗：青磁と、彫った仏典', ['1900年の朝鮮', '今のソウル', '日本の江戸時代'], 'どちらも高麗のいちばん有名な業績。']],
      x: [['Griffis (1882) says merit exams were made the rule in Joseon "from the early part of the fifteenth century." What does the lecture add?', 'The exam was already used in Goryeo; together the two kingdoms used it for more than nine hundred years', ['The exam began only in 1894', 'Goryeo had no exams at all', 'Griffis is right that it started in 1500'], 'Griffis describes Joseon’s reform; the exam itself is older (958, Goryeo).'],
        ['A classmate says, "Exams have always been the only way up in Korea." Which reply is the most careful?', 'Exams mattered for centuries, but birth, family and connections also decided who could sit them and rise', ['Yes, birth never mattered in Korea', 'No, Korea never had exams', 'Exams were only for women'], 'In practice the exam was mainly open to yangban men; history usually mixes merit and birth.']],
      xj: [['グリフィス（1882）は、朝鮮で実力の試験が「15世紀の初めから」きまりになったと書く。講はなにを足すか。', '試験は高麗ですでに使われていて、2つの王朝を合わせて900年以上つづいた', ['試験は1894年に始まった', '高麗には試験がなかった', '1500年に始まったというグリフィスが正しい'], 'グリフィスは朝鮮の改革を書いている。試験そのものはもっと古い（958年、高麗）。'],
        ['同級生が「韓国では昔から試験が上にあがる唯一の道だった」と言う。いちばん慎重な返事は？', '試験は何百年も大事だったが、だれが受けて上がれるかは、生まれ・家・つながりも決めていた', ['そう、生まれは関係なかった', 'ちがう、試験はなかった', '試験は女性だけのもの'], '実際には試験はおもに両班の男性に開かれていた。歴史はふつう、実力と生まれがまざる。']],
      f: { tr: 'Think of one exam in your own life that felt like a turning point. Write five sentences: what it tested, who could take it, what it opened or closed for you, whether it was fair, and one thing the gwageo’s nine-hundred-year history makes you notice about it.',
        trj: '自分の人生で分かれ道に感じた試験を1つ思いうかべる。5文で書く：なにをテストしたか、だれが受けられたか、なにを開き・閉じたか、公平だったか、科挙の900年の歴史を知って気づくことを1つ。',
        tm: 'My high-school entrance exam tested math, language and English. Anyone could take it, but students with cram school had an edge. It opened the school I wanted and closed a sports path I liked. It was fair in its rules but not in its starting line. Like the gwageo, it rewarded long years of memorizing, and families who could pay for time had a better chance.',
        tmj: '高校入試は数学・国語・英語をテストした。だれでも受けられたが、塾に行けた人が有利だった。行きたい学校の道を開き、好きだったスポーツの道を閉じた。ルールは公平だが、スタートラインは公平でなかった。科挙と同じく、長年の暗記がむくわれ、時間にお金を出せる家のほうがチャンスが大きかった。',
        refs: ['William Elliot Griffis, Corea, the Hermit Nation (1882)', 'OpenStax, World History Volume 1, 5.3'] },
      ...RD(GR('Chapter IX, "Korai, or United Corea"', 'の第9章「高麗、または統一された朝鮮」', 23,
        'Who founded Goryeo according to Griffis, and what role did Buddhism play? Mark one place where Griffis is guessing rather than reporting.', 'グリフィスによると高麗をたてたのはだれで、仏教はどんな役わりだったか。グリフィスが報告ではなく推測しているところに印をつける。'),
        GR('Chapter XXXVIII, "Education and Culture"', 'の第38章「教育と文化」', 27,
          'How does Griffis describe the examination system and the life of a candidate? What does he admire, and what does he criticize?', 'グリフィスは試験の制度と受験生のくらしをどう書いているか。なにをほめ、なにを批判しているか。'),
        tb('wh1', '5.3', 'Korea, Japan, and Southeast Asia', '5-3-korea-japan-and-southeast-asia', 50,
          'What did early Korean kingdoms take from China, and what did they change? Give two examples.', '初期の朝鮮の王国は中国からなにを取り入れ、なにを変えたか。例を2つ。'),
        qp('wh1', 5, 'check-your-understanding-questions', 15)),
      px: [['When did Goryeo rule?', '918 to 1392.', 'The name Korea comes from it.'],
        ['What is celadon?', 'Goryeo’s jade-green glazed pottery.', 'A famous craft of the period.'],
        ['Who founded Joseon and when?', 'A general (Yi Seong-gye) in 1392.', 'Joseon lasted about five hundred years.'],
        ['Name three Confucian values the lecture lists.', 'Respect for parents and elders, loyalty, learning.', 'These shaped the state and family.'],
        ['When did the gwageo end?', '1894.', 'It was abolished in the reforms of that year.'],
        ['How can a long exam history shape today’s culture?', 'It makes tests feel like the fair and main road to status, so families invest heavily in them.', 'Long habits become cultural expectations.']],
      pxj: [['高麗がおさめたのはいつか。', '918年から1392年。', 'コリアの名はここから。'],
        ['青磁とは？', '高麗のひすい色の焼き物。', 'この時代の有名な工芸。'],
        ['朝鮮をたてたのはだれで、いつか。', '将軍（李成桂）が1392年に。', '朝鮮は約500年つづいた。'],
        ['講があげる儒教の価値を3つ。', '親と年長者への敬意、忠誠、学び。', 'これが国と家の形を作った。'],
        ['科挙が終わったのは？', '1894年。', 'その年の改革で廃止された。'],
        ['長い試験の歴史は、今の文化をどう形づくるか。', '試験が地位への公平で主な道に感じられ、家がそこに大きく投資する。', '長い習慣は文化の期待になる。']]
    },
    lko3: {
      w: ['The 1953 agreement was an armistice, a cease-fire between armies; no peace treaty has been signed since.',
        'Around 1960 South Korea earned under 200 dollars per person a year, poorer than many countries in Africa and Latin America.',
        'Korea moved from receiving aid to joining the OECD donor group in 2010, about fifty years, which shows poor countries can catch up.'],
      wj: ['1953年の取り決めは休戦協定（軍どうしの停戦）。その後も平和条約は結ばれていない。',
        '1960年ごろ、韓国は1人あたり年200ドル未満で、アフリカやラテンアメリカの多くの国より貧しかった。',
        '韓国は援助を受ける国から、2010年に OECD の援助国グループに入った。約50年。貧しい国も追いつけることを示す。'],
      q: [['Why can a country that is still poor grow faster than a rich one, according to the idea of convergence?', 'It can copy existing technology and build up capital, so each new factory or skill adds a lot', ['Poor countries always stay poor', 'Rich countries are not allowed to grow', 'Growth depends only on weather'], 'Catch-up growth uses ideas others already invented; Korea added schooling and exports.'],
        ['Two countries both have little money. One sends almost all children to school and makes goods to sell abroad; the other does not. Using Korea’s story, which is more likely to grow fast?', 'The first: schooling and exports were key parts of Korea’s growth', ['The second, because schools cost money', 'Both the same, because only luck matters', 'Neither can ever grow'], 'The lecture names wide education and export factories.']],
      qj: [['収束（追いつき）の考えでは、まだ貧しい国が豊かな国より速く伸びられるのはなぜか。', 'すでにある技術をまね、資本をふやせるので、新しい工場や技能1つの効果が大きい', ['貧しい国はずっと貧しい', '豊かな国は伸びてはいけない', '成長は天気だけで決まる'], '追いつきの成長は、他の人がもう発明した考えを使う。韓国は学校と輸出を足した。'],
        ['どちらもお金が少ない2つの国がある。1つはほぼすべての子を学校に通わせ、外国に売る物を作る。もう1つはしない。韓国の話から、速く伸びそうなのは？', '前者：学校と輸出は韓国の成長の大事な部分だった', ['後者。学校はお金がかかるから', '同じ。運だけだから', 'どちらも伸びない'], '講は、広い教育と輸出工場をあげている。']],
      x: [['Article IV of the 1953 Armistice Agreement recommends a political conference within three months to settle the Korean question. What does today’s situation tell you about that plan?', 'The conference did not produce a peace settlement; the armistice is still the legal basis and the border remains', ['A peace treaty was signed in 1954', 'The two Koreas united in 1990', 'The armistice was never signed'], 'The 1954 Geneva conference failed, so the temporary cease-fire became long-lasting.'],
        ['The World Bank’s 1993 report called the fast growth of Korea and other East Asian economies a "miracle." What does the report mainly credit?', 'Sound basics such as high saving and investment, wide schooling and exports, along with active government policy', ['Only luck and good weather', 'Gold found in the mountains', 'Closing all trade with other countries'], 'The report explains the "miracle" with ordinary economic causes plus government action.']],
      xj: [['1953年の休戦協定の第4条は、3か月以内に政治会議を開いて朝鮮の問題を解決するよう勧める。今のようすはこの計画について何を語るか。', '会議は平和の取り決めにならず、休戦協定が今も法の土台で、境界も残っている', ['1954年に平和条約が結ばれた', '1990年に南北が統一した', '休戦協定は署名されなかった'], '1954年のジュネーブ会議は失敗し、一時の停戦が長くつづくものになった。'],
        ['世界銀行の1993年の報告は、韓国などの東アジア経済の速い成長を「奇跡」とよんだ。報告はおもに何のおかげとしているか。', '高い貯蓄と投資、広い学校教育、輸出などのしっかりした基本と、積極的な政府の政策', ['運とよい天気だけ', '山で見つかった金', '他国との貿易をすべて閉じたこと'], '報告は「奇跡」を、ふつうの経済の原因と政府の行動で説明する。']],
      f: { tr: 'Ask an older person you know (a parent, grandparent or neighbor) what they owned, ate or used at age ten, and what they have now. Write five sentences: three changes they named, one thing that got worse, and how this compares with Korea’s growth from 1960 to today.',
        trj: '知り合いの年上の人（親・祖父母・近所の人）に、10歳のころ持っていた物・食べた物・使った物と、今あるものを聞く。5文で書く：聞いた変化3つ、悪くなったこと1つ、1960年から今の韓国の成長とのくらべ。',
        tm: 'My grandmother said that at ten she had one pair of shoes, ate meat only on holidays, and walked an hour to school. Now she has a phone, a car ride to the hospital and food delivered. But she says neighbors were closer then. Her story fits Korea’s jump from under 200 dollars a person to over 30,000: life got much easier, but some bonds became looser.',
        tmj: '祖母は10歳のころ、くつは1足、肉は祝日だけ、学校まで1時間歩いたと言った。今は電話があり、病院まで車で行け、食べ物は届く。でも昔のほうが近所が近かったと言う。1人200ドル未満から3万ドル以上への韓国の飛躍に合う：くらしはずっと楽になったが、つながりは少しゆるんだ。',
        refs: ['Korean War Armistice Agreement (1953)', 'World Bank, The East Asian Miracle (1993)', 'Lynn Montross and Nicholas A. Canzona, U.S. Marine Operations in Korea, Vol. 1 (1954)'] },
      ...RD(src('Korean War Armistice Agreement (27 July 1953), Preamble, Article I and Article IV (Wikisource)', '朝鮮戦争休戦協定（1953年7月27日）の前文・第1条・第4条（ウィキソース、英語）', 'https://en.wikisource.org/wiki/Korean_Armistice_Agreement', 8,
        'What does Article I set up between the two sides? What does Article IV ask governments to do, and why does the word "armistice" matter?', '第1条は両方のあいだに何をもうけるか。第4条は政府に何を求めるか。「休戦」ということばが大事なのはなぜか。'),
        src('Lynn Montross and Nicholas A. Canzona, U.S. Marine Operations in Korea, 1950–1953, Vol. 1 (1954), Chapter I, "Korea, Doorstep of Strategy"', 'リン・モントロスとニコラス・カンゾーナ『朝鮮戦争の米海兵隊作戦』第1巻（1954年）第1章「朝鮮、戦略の入り口」（英語）', GB(65007), 45,
          'How do the authors explain why Korea’s location made it a "doorstep of strategy"? Whose point of view does this official history take?', '著者は、朝鮮の位置が「戦略の入り口」になった理由をどう説明するか。この公式の戦史はだれの立場から書かれているか。'),
        src('World Bank, The East Asian Miracle: Economic Growth and Public Policy (1993), Overview (first 13 pages)', '世界銀行『東アジアの奇跡：経済成長と政府の役割』（1993年）の概要（はじめの13ページ、英語）', 'https://documents.worldbank.org/en/publication/documents-reports/documentdetail/975081468244550798/main-report', 35,
          'What causes of fast growth does the overview name? Which of them fit the Korean story in the lecture?', '概要は速い成長のどんな原因をあげているか。そのうち講の韓国の話に合うのはどれか。'),
        tb('eco', '20.4', 'Economic Convergence', '20-4-economic-convergence', 17,
          'What are the arguments for and against convergence? Where does Korea fit?', '収束に賛成・反対の議論はなにか。韓国はどこに入るか。'),
        qp('wh2', 14, 'check-your-understanding-questions', 15)),
      px: [['When did Japanese rule over Korea end?', '1945.', 'Then the peninsula was divided.'],
        ['When did the Korean War start and stop?', 'Started 1950, fighting stopped 1953.', 'It ended with an armistice.'],
        ['What is the difference between an armistice and a peace treaty?', 'An armistice stops fighting; a peace treaty formally ends the war and settles issues.', 'Korea has only the first.'],
        ['Name three kinds of goods Korea made as it grew.', 'Wigs and clothes, then ships and cars, then chips.', 'From light to heavy to high tech.'],
        ['What happened in 2010?', 'Korea joined the OECD’s group of donor countries.', 'First to move from aid receiver to donor at that level.'],
        ['What is "the miracle on the Han River"?', 'Korea’s fast growth from poverty to wealth after the war.', 'Named after Seoul’s river.']],
      pxj: [['日本の朝鮮統治が終わったのは？', '1945年。', 'そのあと半島は分けられた。'],
        ['朝鮮戦争が始まり、止まったのは？', '1950年に始まり、1953年に戦闘が止まった。', '休戦協定で終わった。'],
        ['休戦協定と平和条約のちがいは？', '休戦は戦闘を止めるだけ。平和条約は戦争を正式に終わらせ問題を決める。', '朝鮮には前者しかない。'],
        ['成長の中で韓国が作った物を3種類。', 'かつらと服、つぎに船と車、それから半導体。', '軽い物から重い物、そして先端技術へ。'],
        ['2010年に何があったか。', 'OECD の援助国グループに入った。', 'その水準で援助を受ける国から出す国になった最初。'],
        ['「漢江の奇跡」とは？', '戦後の貧しさから豊かさへの韓国の速い成長。', 'ソウルの川の名から。']]
    },
    lko4: {
      w: ['The June 1987 protests won a new constitution with direct election of the president, still used today.',
        'The 2016–2017 candlelight protests drew millions every weekend and stayed peaceful until the court removed the president.',
        'Korea’s rights came from citizens who protested and voted for them, not simply as a gift from rulers.'],
      wj: ['1987年6月の抗議は、大統領を直接えらぶ新しい憲法をかちとり、今も使われている。',
        '2016〜2017年のろうそく集会は毎週末何百万人も集まり、裁判所が大統領をやめさせるまで平和だった。',
        '韓国の権利は、抗議し投票した市民が手に入れたもので、支配者からの贈り物ではない。'],
      q: [['Why did the 2016–2017 protests stay effective while staying peaceful?', 'Peaceful crowds kept wide public support and let legal steps (impeachment and the court) do the removing', ['Because the police were absent', 'Because only a few people came', 'Because the army took over'], 'Nonviolence kept the movement broad and pushed change through the constitution.'],
        ['A city bans all marches unless the government approves them first. Which article of Korea’s 1987 constitution would a Korean lawyer point to?', 'Article 21, which says licensing of assembly shall not be recognized', ['Article 1 about the flag', 'An article about taxes on rice', 'There is no such article'], 'Article 21 protects assembly and bans prior permission systems.']],
      qj: [['2016〜2017年の抗議が平和なまま効果を持ちつづけたのはなぜか。', '平和な群衆が広い支持を保ち、法の手つづき（弾劾と裁判所）がやめさせる役をになったから', ['警察がいなかったから', '少しの人しか来なかったから', '軍がのっとったから'], '非暴力が運動を広く保ち、憲法を通じて変化をおし進めた。'],
        ['ある市が、政府が先に許さないかぎりデモをすべて禁じた。韓国の弁護士は1987年憲法のどの条文を指すか。', '集会の許可制は認められないとする第21条', ['旗についての第1条', '米の税の条文', 'そんな条文はない'], '第21条は集会をまもり、事前の許可制を禁じる。']],
      x: [['The 1919 Proclamation of Korean Independence says it is made "in witness of the equality of all nations." How does this connect with the lecture’s idea that rights are won by citizens?', 'Ordinary people declared their own freedom under colonial rule, long before 1987, as a claim of equal rights', ['It was written by a foreign government', 'It asked for a king to rule forever', 'It was about trade prices'], 'The March First movement was a mass, peaceful claim to self-rule.'],
        ['The preamble of the 1987 constitution names the "April Nineteenth Uprising" of 1960. What does this tell you?', 'The constitution itself honors an earlier citizens’ uprising, so protest is part of the state’s founding story', ['The constitution was written in 1960', 'April 19 is a harvest festival', 'It honors a military leader'], 'In 1960 students forced out the president; the constitution claims that democratic tradition.']],
      xj: [['1919年の独立宣言は「すべての国の平等をあかしとして」出すと言う。権利は市民がかちとるという講の考えとどうつながるか。', '1987年よりずっと前、植民地支配の下でふつうの人が平等な権利として自分の自由を宣言した', ['外国政府が書いた', '王が永久におさめるよう求めた', '貿易の値段の話'], '三・一運動は、自治を求める大勢の平和な主張だった。'],
        ['1987年憲法の前文は1960年の「4・19革命（四月十九日の蜂起）」をあげる。ここから何がわかるか。', '憲法自身が以前の市民の蜂起をたたえている。抗議は国のなりたちの物語の一部', ['憲法は1960年に書かれた', '4月19日は収穫祭', '軍の指導者をたたえる'], '1960年に学生たちが大統領を退かせた。憲法はその民主の伝統を受けつぐと言う。']],
      f: { tr: 'Pick one right you use every week (speaking freely, voting, meeting friends in public, reading any news). Write five sentences: what the right lets you do, who in your country fought for it and when, what could take it away, and one small thing you can do to protect it.',
        trj: '毎週使っている権利を1つえらぶ（自由に話す・投票・人前で友だちと集まる・どんなニュースも読む）。5文で書く：その権利で何ができるか、自分の国でいつだれがそのためにたたかったか、何がそれをうばいうるか、守るために自分にできる小さなこと1つ。',
        tm: 'I chose reading any news I like. It lets me compare views and make up my own mind. In my country, journalists and students pushed for press freedom in the 1980s, and some were arrested. It could be taken away by laws that block websites or by people who stop caring. A small thing I can do is pay for one honest news source and share facts, not rumors.',
        tmj: '好きなニュースを読む権利をえらんだ。いろいろな見方をくらべ、自分で決められる。わたしの国では1980年代に記者や学生が報道の自由を求め、つかまった人もいた。サイトをふさぐ法や、人々の無関心がそれをうばいうる。わたしにできるのは、正直なニュースを1つお金を出して読み、うわさでなく事実を広めること。',
        refs: ['Proclamation of Korean Independence (1 March 1919)', 'Constitution of the Republic of Korea (1987)', 'F. A. McKenzie, Korea’s Fight for Freedom (1920)'] },
      ...RD(src('F. A. McKenzie, Korea’s Fight for Freedom (1920), Chapter XIV, "The Independence Movement" (with the 1919 Proclamation)', 'F・A・マッケンジー『朝鮮の自由のたたかい』（1920年）第14章「独立運動」（1919年の独立宣言をふくむ、英語）', GB(13368), 26,
        'Read the Proclamation. What does it demand, and how does it ask people to act? Why might a peaceful method have been chosen?', '宣言を読む。何を求め、人々にどう行動するよう求めているか。なぜ平和な方法がえらばれたのかもしれないか。'),
        src('Constitution of the Republic of Korea (1987), Preamble and Articles 1, 21 and 67 (Constitute Project)', '大韓民国憲法（1987年）の前文と第1・21・67条（Constitute Project、英語）', 'https://www.constituteproject.org/constitution/Republic_of_Korea_1987', 10,
          'Which article says where sovereignty lies? Which protects assembly? Which sets the direct election of the president? Copy one key sentence from each.', '主権がどこにあるかを言う条文は？集会をまもるのは？大統領の直接選挙を決めるのは？それぞれ大事な1文を写す。'),
        tb('ps', '5.1', 'What Is Political Participation?', '5-1-what-is-political-participation', 14,
          'What forms of participation does the section list? Which did Koreans use in 1987 and in 2016?', '節はどんな参加の形をあげるか。韓国の人々が1987年と2016年に使ったのはどれか。'),
        tb('ps', '7.4', 'Civil Rights Movements', '7-4-civil-rights-movements', 17,
          'What makes a civil rights movement succeed, according to the section? Test one point against the candlelight protests.', '節によると、市民の権利の運動がうまくいくのは何によるか。1点をろうそく集会でたしかめる。'),
        tb('wh2', '12.5', 'Resistance, Civil Rights, and Democracy', '12-5-resistance-civil-rights-and-democracy', 33,
          'Choose one movement in the section and compare its methods with Korea’s June 1987 protests.', '節の運動を1つえらび、その方法を韓国の1987年6月の抗議とくらべる。'),
        qp('ps', 5, 'review-questions', 15)),
      px: [['Who ruled South Korea for decades after the war?', 'Military leaders.', 'Growth came before freedom.'],
        ['What event set off the June 1987 protests?', 'A student died during police questioning.', 'Anger spread from students to office workers.'],
        ['Who joined the students in 1987?', 'Office workers in ties.', 'The middle class turned the tide.'],
        ['What do people hold at the 2016 protests?', 'Candles.', 'The symbol of the movement.'],
        ['Which body approved the impeachment in March 2017?', 'The Constitutional Court.', 'Removal followed the law.'],
        ['What happened on 1 March 1919?', 'Koreans read a declaration of independence and held peaceful mass protests against Japanese rule.', 'The March First movement.']],
      pxj: [['戦後の何十年、韓国をおさめたのはだれか。', '軍の指導者。', '自由より先に成長が来た。'],
        ['1987年6月の抗議のきっかけは？', '警察の取り調べ中に学生が亡くなった。', '怒りが学生から会社員に広がった。'],
        ['1987年に学生に加わったのはだれか。', 'ネクタイをした会社員。', '中間層が流れを変えた。'],
        ['2016年の集会で人々が手に持ったのは？', 'ろうそく。', '運動のしるし。'],
        ['2017年3月に弾劾を認めたのはどこか。', '憲法裁判所。', '法にしたがってやめさせた。'],
        ['1919年3月1日に何があったか。', '朝鮮の人々が独立宣言を読み、日本の支配に平和な大規模デモをした。', '三・一運動。']]
    },
    lko5: {
      w: ['Fermentation by lactic acid bacteria makes kimchi sour and keeps it from spoiling; no cooking or sugar is needed.',
        'UNESCO listed kimjang, the custom of making and sharing kimchi together, not one recipe or product.',
        'Customs change shape: buying kimchi and using kimchi refrigerators show kimchi still matters, even if fewer families make it at home.'],
      wj: ['乳酸菌による発酵がキムチをすっぱくし、くさりにくくする。煮ることも砂糖もいらない。',
        'ユネスコが登録したのはキムジャン（いっしょに漬けて分ける習慣）で、1つのレシピや商品ではない。',
        '習慣は形を変える。キムチを買う人やキムチ冷蔵庫は、家で漬ける家が減ってもキムチが大事なことを示す。'],
      q: [['Why did late-autumn kimjang make sense before refrigerators?', 'Cold weather slowed fermentation, so a big batch made in autumn could last safely through the winter when fresh vegetables were scarce', ['Because kimchi had to be eaten in one day', 'Because summer was too cold', 'Because the government ordered it'], 'Timing used the season: cabbage harvest plus cold storage.'],
        ['A new apartment building in Seoul lets residents share a big kitchen once a year to make kimchi together and give some to older neighbors living alone. Which part of the custom does this keep alive?', 'The sharing and working together that UNESCO recognized in kimjang', ['Only the recipe', 'The old style of houses', 'Nothing, since it is in an apartment'], 'Kimjang is listed as a social practice, so the shared work is the heritage.']],
      qj: [['冷蔵庫のない時代、秋の終わりのキムジャンが理にかなっていたのはなぜか。', '寒さで発酵がゆっくりになり、秋に大量に漬けたものが、生の野菜の少ない冬のあいだ安全にもったから', ['キムチは1日で食べるものだったから', '夏が寒すぎたから', '政府が命じたから'], '季節を使った時期：白菜の収穫と冷たい保存。'],
        ['ソウルの新しいマンションが、年に1度大きな台所をみんなで使ってキムチを漬け、ひとりぐらしのお年寄りに分けている。習慣のどの部分を生かしているか。', 'ユネスコがキムジャンで認めた、分け合いといっしょに働くこと', ['レシピだけ', '昔の家の形', 'マンションなので何もない'], 'キムジャンは社会の習慣として登録されたので、ともに働くことが遺産。']],
      x: [['In 1906 Hulbert wrote that kimchi’s "proximity is detected without the aid of the eye." What is he describing, and what does the line show about the writer?', 'Its strong smell from fermentation, seen through an outsider’s unfamiliar nose', ['Its bright color', 'Its high price', 'That it was invisible'], 'Old travel writers describe food through their own habits; the same smell means "home" to others.'],
        ['A food scientist says, "Kimchi, yogurt and soy sauce are cousins." What do they share?', 'All are made by microbes fermenting food', ['All are cooked for hours', 'All are frozen', 'All are from Korea'], 'Fermentation by bacteria or fungi is the common process.']],
      xj: [['1906年にハルバートは、キムチは「目を使わなくてもそばにあるとわかる」と書いた。何を言っていて、この1文は書き手について何を示すか。', '発酵の強いにおい。なれない外の人の鼻を通して見ている', ['あざやかな色', '高い値段', '見えないこと'], '昔の旅行記は自分の習慣で食べ物を書く。同じにおいが、ほかの人には「ふるさと」になる。'],
        ['食品の学者が「キムチ、ヨーグルト、しょうゆはいとこ」と言う。共通点は？', 'どれも微生物が食べ物を発酵させて作る', ['どれも何時間も煮る', 'どれも凍らせる', 'どれも韓国産'], '細菌やかびによる発酵が共通の過程。']],
      f: { tr: 'Choose one food in your family that is made in a large batch or shared at a certain season. Write five sentences: who makes it, when, how it keeps, what has changed in the last twenty years, and whether the custom or the food matters more to you.',
        trj: '家で、まとめて作ったり、ある季節に分け合ったりする食べ物を1つえらぶ。5文で書く：だれが作るか、いつか、どう保存するか、この20年で何が変わったか、自分にとって習慣と食べ物のどちらが大事か。',
        tm: 'In my family we make dumplings before New Year. My grandmother, mother and aunts fold them together, and we freeze extras for a month. Twenty years ago we made 500; now we make 150 and buy some. The taste is not the point for me. The afternoon of folding and talking is what I would miss, so the custom matters more than the food.',
        tmj: 'わが家は正月の前にぎょうざを作る。祖母・母・おばたちがいっしょに包み、あまりは1か月凍らせる。20年前は500個、今は150個で少し買う。わたしには味が大事なのではない。包みながら話す午後がなくなるとさびしいので、食べ物より習慣が大事。',
        refs: ['UNESCO, Kimjang, making and sharing kimchi (2013)', 'Homer B. Hulbert, The Passing of Korea (1906)', 'OpenStax, Microbiology, 8.4 Fermentation'] },
      ...RD(HP('Chapter I, "Where and What Korea Is, Above and Below Ground"', 'の第1章「朝鮮はどこにあり何であるか、地上と地下」', 51,
        'List the foods and crops Hulbert names. How does he describe kimchi, and which words show an outsider’s view?', 'ハルバートがあげる食べ物と作物を書き出す。キムチをどう書いているか。外の人の見方が出ていることばはどれか。'),
        tb('mb', '8.4', 'Fermentation', '8-4-fermentation', 13,
          'What do bacteria gain from fermentation, and what is left over that makes food sour? Connect it to kimchi.', '細菌は発酵で何を得て、何が残ってすっぱくなるか。キムチにつなげる。'),
        tb('an', '14.1', 'Food as a Material Artifact', '14-1-food-as-a-material-artifact', 18,
          'How can food be studied like an object that carries meaning? Use kimchi or the kimchi refrigerator as your example.', '食べ物を、意味を運ぶ物としてどう研究できるか。キムチかキムチ冷蔵庫を例にする。'),
        tb('an', '14.2', 'A Biocultural Approach to Food', '14-2-a-biocultural-approach-to-food', 20,
          'What does a "biocultural" approach add? Explain one way biology and culture meet in fermented foods.', '「生物文化的」な見方は何を足すか。発酵食品で生物と文化が出会うところを1つ説明する。'),
        qp('mb', 8, 'critical-thinking', 15)),
      px: [['Name four things kimchi can be made from.', 'Cabbage, radish, cucumber, and more (with salt, garlic, chili, fermented seafood).', 'There are hundreds of kinds.'],
        ['What is kimjang?', 'Making large amounts of kimchi together in late autumn and sharing it.', 'A shared work day.'],
        ['When did UNESCO list kimjang?', '2013.', 'As Intangible Cultural Heritage of Humanity.'],
        ['What do the bacteria in kimchi mainly make?', 'Lactic acid.', 'The acid gives sourness and protects the food.'],
        ['What special appliance did Korea invent?', 'The kimchi refrigerator.', 'It controls fermentation temperature.'],
        ['Is a custom dead when people buy instead of make? Explain.', 'Not necessarily: the meaning and sharing can continue in new forms.', 'Customs adapt.']],
      pxj: [['キムチの材料を4つ。', '白菜、大根、きゅうりなど（塩、にんにく、とうがらし、塩辛と）。', '何百種類もある。'],
        ['キムジャンとは？', '秋の終わりにみんなで大量のキムチを漬けて分けること。', 'いっしょに働く日。'],
        ['ユネスコがキムジャンを登録したのは？', '2013年。', '人類の無形文化遺産として。'],
        ['キムチの細菌がおもに作るのは？', '乳酸。', '酸がすっぱさを出し、食べ物を守る。'],
        ['韓国が発明した特別な家電は？', 'キムチ冷蔵庫。', '発酵の温度を調整する。'],
        ['作らず買うようになったら習慣は死んだのか。説明する。', 'かならずしもそうではない。意味や分け合いは新しい形でつづく。', '習慣は合わせて変わる。']]
    },
    lko6: {
      w: ['Seollal and Chuseok follow the lunar (moon) calendar, so their solar dates move each year.',
        'Since June 2023 Korea officially counts age from your birthday, the international way.',
        'Tens of millions travel home at the same time on Chuseok, so roads are extremely crowded.'],
      wj: ['ソルラルとチュソクは陰暦（月のこよみ）にしたがうので、太陽暦の日付は毎年動く。',
        '2023年6月から、韓国は公式に誕生日から年をかぞえる（世界のやり方）。',
        'チュソクには何千万人が同時にふるさとへ動くので、道はひどくこむ。'],
      q: [['Why did eating tteokguk on New Year once mean "getting a year older"?', 'Under the old count everyone added a year together at New Year, so the New Year soup marked it', ['Because the soup was only for old people', 'Because birthdays were on New Year', 'Because rice cakes contain age'], 'The custom matched the old age system in which age changed for all at once.'],
        ['A coworker born in December 2000 asks in March 2025 how old they are under Korea’s official rule. What is the answer?', '24, counted from the birthday, because the December 2025 birthday has not come yet', ['26, because everyone adds a year at New Year', '25, because the year is 2025', 'It depends on Chuseok'], 'Since June 2023 the official age is the international age.']],
      qj: [['正月にトックッを食べると「1つ年をとる」と言われたのはなぜか。', '古いかぞえ方では、正月にみんないっしょに1つ年をとったので、正月のスープがそのしるしになった', ['お年寄りだけのスープだったから', '誕生日が正月だったから', 'もちに年が入っているから'], '習慣は、全員の年がいっしょに変わる古い年のかぞえ方に合っていた。'],
        ['2000年12月生まれの同僚が、2025年3月に、韓国の公式のきまりで自分は何歳かと聞く。答えは？', '24歳。誕生日からかぞえ、2025年12月の誕生日はまだ来ていないから', ['26歳。正月にみんな1つ足すから', '25歳。2025年だから', 'チュソクによる'], '2023年6月から、公式の年は世界のかぞえ方。']],
      x: [['Griffis (1882) writes that betrothed young people "must mourn three years for parents and grandparents." Which value does this show, and what has happened to it today?', 'Filial piety toward ancestors, now kept mostly through holiday ancestral rites (charye) and much shorter mourning', ['Love of travel; it has grown', 'Fear of marriage; it is unchanged', 'Respect for kings; it is banned'], 'Confucian mourning rules were strict; today’s charye is a lighter form of the same respect.'],
        ['Many families now hold a simpler charye or skip it and travel instead. A grandparent is upset. Which view uses the lecture best?', 'Rituals are changing, but the core idea of honoring family can be kept in new forms both sides accept', ['Rituals must never change', 'Charye was never part of Korean holidays', 'Travel is banned on Chuseok'], 'Holidays are living customs; the meaning can be negotiated.']],
      xj: [['グリフィス（1882）は、婚約した若者も「親と祖父母のために3年喪に服さなければならない」と書く。どんな価値を示し、今はどうなったか。', '先祖への孝。今はおもに祝日の祭祀（チャレ）と、ずっと短い喪で保たれている', ['旅好き。ふえた', '結婚へのおそれ。変わらない', '王への敬意。禁じられた'], '儒教の喪のきまりはきびしかった。今のチャレは同じ敬意の軽い形。'],
        ['チャレを簡単にしたり、やめて旅行したりする家がふえた。祖父母はおこっている。講をいちばんよく使う見方は？', '儀式は変わっているが、家族をうやまう中心の考えは、両方が受け入れる新しい形で保てる', ['儀式は決して変えてはいけない', 'チャレは韓国の祝日の一部ではなかった', 'チュソクに旅行は禁止'], '祝日は生きた習慣。意味は話し合って決められる。']],
      f: { tr: 'Interview one family member about the biggest family holiday in your home. Write five sentences: what you eat, who travels where, one ritual for elders or ancestors, one thing that has become simpler, and what you would keep if you could keep only one part.',
        trj: '家族の1人に、家でいちばん大きな家族の祝日について聞く。5文で書く：何を食べるか、だれがどこへ行くか、年長者や先祖のための儀式1つ、簡単になったこと1つ、1つだけ残せるなら何を残すか。',
        tm: 'My father said our biggest holiday is New Year. We eat rice-cake soup and fried fish. My uncle’s family drives four hours to my grandparents. We bow to grandparents and receive pocket money. The ancestor table used to have twenty dishes; now it has eight. If I could keep one part, I would keep the bow, because it is the moment we say thank you out loud.',
        tmj: '父によると、わが家のいちばん大きな祝日は正月。もちのスープと魚のフライを食べる。おじの家族は4時間かけて祖父母の家へ行く。祖父母にお辞儀をしておこづかいをもらう。先祖の膳は前は20品、今は8品。1つ残せるならお辞儀を残す。ありがとうを形で言う時間だから。',
        refs: ['William Elliot Griffis, Corea, the Hermit Nation (1882)', 'OpenStax, Introduction to Sociology 3e, 14.1'] },
      ...RD(GR('Chapter XXXI, "Mourning and Burial"', 'の第31章「喪と葬り」', 21,
        'What signs of mourning does Griffis list (dress, tablets, years)? What does he think of them, and is his judgment fair?', 'グリフィスがあげる喪のしるし（服・位牌・年数）は何か。かれはそれをどう思い、その判断は公平か。'),
        GR('Chapter XXXII, "Out-door Life.—Characters and Employments" (the part on holidays and New Year)', 'の第32章「外のくらし――人々と仕事」（祝日と正月のところ）', 57,
          'Which holidays does Griffis describe? Compare his New Year with today’s Seollal: what stayed, what changed?', 'グリフィスはどの祝日を書いているか。かれの正月と今のソルラルをくらべる：残ったものと変わったもの。'),
        tb('an', '11.1', 'What Is Kinship?', '11-1-what-is-kinship', 8,
          'How does the section define kinship? Why do holidays like Chuseok make kinship visible?', '節は親族をどう定義するか。チュソクのような祝日が親族を目に見えるものにするのはなぜか。'),
        tb('soc', '14.1', 'What Is Marriage? What Is a Family?', '14-1-what-is-marriage-what-is-a-family', 25,
          'How do sociologists define family? Which definition fits a Korean family gathering at Chuseok?', '社会学者は家族をどう定義するか。チュソクに集まる韓国の家族に合うのはどの定義か。'),
        qp('soc', 14, 'short-answer', 15)),
      px: [['What is Seollal?', 'The Lunar New Year.', 'One of Korea’s two biggest holidays.'],
        ['What is Chuseok?', 'The autumn harvest festival under the full moon.', 'The other big holiday.'],
        ['What is charye?', 'A ceremony honoring ancestors with arranged food.', 'Done at both holidays.'],
        ['What are songpyeon?', 'Half-moon rice cakes made at Chuseok.', 'A Chuseok food.'],
        ['What do children receive after bowing on Seollal?', 'Pocket money.', 'Part of the New Year greeting.'],
        ['How long are offices usually closed for each holiday?', 'About three days.', 'Long enough for travel home.']],
      pxj: [['ソルラルとは？', '旧正月。', '韓国の2大祝日の1つ。'],
        ['チュソクとは？', '満月の下の秋の収穫祭。', 'もう1つの大きな祝日。'],
        ['チャレとは？', '料理をならべて先祖をうやまう儀式。', 'どちらの祝日にもする。'],
        ['ソンピョンとは？', 'チュソクに作る半月形のもち。', 'チュソクの食べ物。'],
        ['ソルラルにお辞儀をした子どもがもらうのは？', 'おこづかい。', '新年のあいさつの一部。'],
        ['それぞれの祝日、会社はふつう何日休むか。', '約3日。', 'ふるさとへ行けるだけの長さ。']]
    },
    lko7: {
      w: ['Chinese media named the trend Hallyu in the late 1990s, when Korean TV dramas became popular in China.',
        'In 2020 Parasite became the first film not in English to win the Oscar for Best Picture.',
        'Hallyu grew from investment, long training, online fans who translate, and stories people everywhere recognize, not luck alone.'],
      wj: ['1990年代後半、韓国ドラマが中国で人気になり、中国のメディアが「韓流」と名づけた。',
        '2020年、『パラサイト』は英語でない映画として初めてアカデミー作品賞をとった。',
        '韓流は、投資・長い練習・翻訳するネットのファン・どこでもわかる物語から育った。運だけではない。'],
      q: [['Why did the internet matter so much for Hallyu after 2010?', 'Videos and fan translations could reach the whole world instantly without TV stations deciding', ['Because TV was banned', 'Because the internet only works in Korea', 'Because music videos cannot be shared'], 'Gangnam Style’s billion views showed how platforms skip old gatekeepers.'],
        ['A small country wants its music to become popular abroad. Using Korea’s case, which plan is most likely to help?', 'Invest in training and production, welcome fan translation and sharing online, and tell stories with themes people everywhere feel', ['Ban foreign music at home only', 'Wait for luck', 'Sell only CDs inside the country'], 'The lecture names these four factors.']],
      qj: [['2010年以後、韓流にとってインターネットがそれほど大事だったのはなぜか。', '動画とファンの翻訳が、テレビ局が決めなくても、すぐに世界じゅうへ届いたから', ['テレビが禁止されたから', 'ネットは韓国でしか使えないから', 'ミュージックビデオは共有できないから'], '「江南スタイル」の10億回は、プラットフォームが昔の門番を飛びこえたことを示した。'],
        ['小さな国が自国の音楽を外国で人気にしたい。韓国の例から、いちばん助けになりそうな計画は？', '練習と制作に投資し、ネットでのファンの翻訳と共有を歓迎し、どこの人も感じるテーマの物語を作る', ['国内で外国の音楽だけ禁じる', '運を待つ', '国内でCDだけ売る'], '講はこの4つをあげている。']],
      x: [['In her 2024 Nobel lecture, Han Kang says she left Gwangju with her family in January 1980, "roughly four months before the mass killings began," and later wrote about it. What does this show about Korean culture going global?', 'Its literature also carries hard history, like the 1980 Gwangju uprising, to world readers, not only entertainment', ['Korean culture is only pop music', 'Han Kang never wrote about Korea', 'Gwangju is a K-pop group'], 'The Nobel Prize for Literature (2024) brought serious Korean writing to a world audience.'],
        ['Hulbert (1906) wrote that Western listeners call Korean music unpleasant only because "we must bring to it a trained sense." What would he say about K-pop fans today who learn Korean?', 'They are training their ears and minds to enjoy another culture’s art on its own terms', ['They are wasting time', 'Music cannot cross cultures', 'Only Koreans can enjoy Korean music'], 'Taste is learned; fans who study the language build that trained sense.']],
      xj: [['2024年のノーベル賞講演で、ハン・ガンは1980年1月に家族と光州をはなれた（「大量の殺りくが始まるおよそ4か月前」）と言い、のちにそれを書いた。韓国の文化が世界に広がることについて何を示すか。', '文学も、1980年の光州のような重い歴史を世界の読者に運ぶ。娯楽だけではない', ['韓国の文化はポップ音楽だけ', 'ハン・ガンは韓国について書かなかった', '光州はK-POPのグループ'], '2024年のノーベル文学賞は、まじめな韓国文学を世界の読者に届けた。'],
        ['ハルバート（1906）は、西洋人が朝鮮の音楽を不快と言うのは「訓練された感覚を持ってこなければならない」からだと書いた。朝鮮語を学ぶ今のK-POPファンについて、かれは何と言うだろうか。', '別の文化の芸術を、その文化のことばで楽しめるよう、耳と心を訓練している', ['時間のむだ', '音楽は文化をこえられない', '韓国人だけが韓国の音楽を楽しめる'], '好みは学ばれる。ことばを学ぶファンはその「訓練された感覚」を作っている。']],
      f: { tr: 'Choose one Korean song, drama scene or film clip and one from your own country on a similar theme. Write five sentences: what theme they share, one difference in how they tell it, what made the Korean one easy or hard to follow, and why people abroad might connect with it.',
        trj: '韓国の歌・ドラマの場面・映画の一部を1つと、自分の国の似たテーマのものを1つえらぶ。5文で書く：共通のテーマ、語り方のちがい1つ、韓国のものがわかりやすかった・わかりにくかった理由、外国の人がつながれる理由。',
        tm: 'I compared a scene from Parasite with a film from my country about a poor family. Both show how money divides people who live close together. Parasite uses a house with stairs to show rich up and poor down, while ours uses a long bus ride. Subtitles made it easy, but some jokes about Korean jobs passed me by. People abroad connect because almost every city has this gap.',
        tmj: '『パラサイト』の場面と、自分の国の貧しい家族の映画をくらべた。どちらも、近くに住む人がお金で分かれるようすを描く。パラサイトは階段のある家で上の金持ちと下の貧しい人を見せ、わたしの国の映画は長いバスの道で見せる。字幕でわかりやすかったが、韓国の仕事についての冗談はわからなかった。ほとんどの町にこの差があるから、外国の人もつながれる。',
        refs: ['Han Kang, "Light and Thread," Nobel Prize Lecture (2024)', 'Homer B. Hulbert, The Passing of Korea (1906)', 'OpenStax, Introduction to Sociology 3e, 8.3'] },
      ...RD(src('Han Kang, "Light and Thread," Nobel Prize Lecture in Literature (2024)', 'ハン・ガン「光と糸」ノーベル文学賞講演（2024年、英語訳）', 'https://www.nobelprize.org/prizes/literature/2024/han/lecture/', 32,
        'What did Han Kang find in her old box, and which two questions did she write in her diaries? How do they connect her writing to Gwangju?', 'ハン・ガンは古い箱で何を見つけ、日記にどんな2つの問いを書いていたか。それはかの女の作品と光州をどうつなぐか。'),
        HP('Chapter XXIV, "Music and Poetry"', 'の第24章「音楽と詩」', 41,
          'How does Hulbert defend Korean music to Western readers? Find one sentence that still sounds fair today and one that does not.', 'ハルバートは西洋の読者に朝鮮の音楽をどう弁護しているか。今も公平に聞こえる1文と、そうでない1文を見つける。'),
        tb('soc', '3.3', 'High, Low, Pop, Sub, Counter-culture and Cultural Change', '3-3-high-low-pop-sub-counter-culture-and-cultural-change', 13,
          'Is K-pop popular culture, subculture or both? Use the section’s terms to explain.', 'K-POP は大衆文化か、下位文化か、両方か。節のことばで説明する。'),
        tb('soc', '8.3', 'Global Implications of Media and Technology', '8-3-global-implications-of-media-and-technology', 15,
          'What does the section say about media crossing borders? Apply one idea to Hallyu.', '節は、国境をこえるメディアについて何と言うか。1つの考えを韓流にあてはめる。'),
        qp('soc', 8, 'short-answer', 15)),
      px: [['What does Hallyu mean?', 'The Korean Wave.', 'Named by Chinese media.'],
        ['Which drama became a huge hit in Japan in the early 2000s?', 'Winter Sonata.', 'A love story.'],
        ['What did "Gangnam Style" do in 2012?', 'It became the first YouTube video to pass one billion views.', 'The internet carried the wave.'],
        ['What did BTS do in 2020?', 'Reached number one on the main American singles chart.', 'A first for a Korean group.'],
        ['What was Squid Game’s record in 2021?', 'Netflix’s most-watched series at that time.', 'Streaming reached the whole world.'],
        ['What theme helps Korean stories travel?', 'Inequality and family.', 'Themes people everywhere recognize.']],
      pxj: [['韓流とは？', 'コリアン・ウェーブ（韓国の波）。', '中国のメディアの名づけ。'],
        ['2000年代初めに日本で大ヒットしたドラマは？', '『冬のソナタ』。', '恋の物語。'],
        ['2012年に「江南スタイル」は何をしたか。', 'YouTube で初めて10億回をこえた動画になった。', 'ネットが波を運んだ。'],
        ['2020年に BTS は何をしたか。', 'アメリカのおもなシングルチャートで1位。', '韓国のグループで初めて。'],
        ['2021年の『イカゲーム』の記録は？', 'そのときの Netflix でいちばん見られたシリーズ。', '配信が世界に届いた。'],
        ['韓国の物語を広めるテーマは？', '格差と家族。', 'どこの人もわかるテーマ。']]
    },
    lko8: {
      w: ['Jeong is a warm bond that grows over time between people who share life, even without strong liking.',
        'Fast nunchi means reading a room’s mood and needs quickly; it has nothing to do with speed of eating or walking.',
        'Asking age early helps choose the right speech level, so it is a politeness step, not rudeness.'],
      wj: ['情（ジョン）は、生活をともにする人のあいだに時間とともに育つあたたかいつながり。特に好きでなくてもある。',
        'ヌンチが速いとは、場の空気と必要をすばやく読むこと。食べたり歩いたりする速さとは関係ない。',
        '早く年を聞くのは、正しいことばの段をえらぶため。失礼ではなく礼儀の1歩。'],
      q: [['Why does a greeting like "Have you eaten?" survive even when food is no longer scarce?', 'Its meaning shifted from checking on food to showing care, so it still does social work', ['Because everyone is still hungry', 'Because it is a law', 'Because it asks for money'], 'Words keep their place by changing their job.'],
        ['At a meeting, your Korean manager goes quiet and looks at the clock while a colleague keeps talking. Using the lecture, what is the nunchi-wise move?', 'Notice the signal and help wrap up the topic politely', ['Start a new long topic', 'Ask loudly why the manager is quiet', 'Ignore it, because only words count'], 'Nunchi is reading unspoken cues and acting smoothly.']],
      qj: [['「ごはん食べた？」のようなあいさつが、食べ物にこまらなくなっても残るのはなぜか。', '意味が、食べ物の確認から思いやりのしるしに変わり、今も人間関係の役目をはたすから', ['今もみんなおなかがすいているから', '法律だから', 'お金をたのむことばだから'], 'ことばは役目を変えて生きのこる。'],
        ['会議で韓国人の上司がだまって時計を見ているのに、同僚が話しつづけている。講から、ヌンチのある動きは？', '合図に気づき、話をていねいにまとめるのを助ける', ['新しい長い話を始める', '上司になぜだまっているか大声で聞く', 'ことばだけが大事なので無視する'], 'ヌンチは、ことばにならない合図を読んでなめらかに動くこと。']],
      x: [['Hulbert (1906) argues that differences between "the Oriental and the Occidental are wholly superficial, the outcome of training and environment." How does this help us read words like jeong and nunchi?', 'They are learned social skills shaped by life in a group, not signs of a different human nature', ['Koreans are born with nunchi genes', 'Western people cannot feel jeong', 'The words mean nothing'], 'Cultural concepts name skills everyone can learn in a given setting.'],
        ['A study-abroad student says, "Korea is all about hierarchy; young people just obey." Which reply fits the lecture best?', 'Respect for age is strong, but many younger Koreans prefer flatter, more equal relationships, so the culture is changing', ['Yes, nothing ever changes', 'No, age never matters in Korea', 'Only foreigners care about age'], 'Avoid freezing a culture; describe both the pattern and the change.']],
      xj: [['ハルバート（1906）は、東洋と西洋のちがいは「まったく表面的で、しつけと環境の結果」だと言う。情やヌンチのようなことばを読むのにどう役立つか。', '集団の生活で形づくられる、学ばれた社会の技能であって、ちがう人間の本性のしるしではない', ['韓国人はヌンチの遺伝子を持って生まれる', '西洋の人は情を感じられない', 'このことばに意味はない'], '文化の考えは、ある環境でだれでも学べる技能に名前をつけている。'],
        ['留学生が「韓国は上下関係だけ。若い人はしたがうだけ」と言う。講にいちばん合う返事は？', '年への敬意は強いが、多くの若い韓国人はもっと平らで平等な関係を好み、文化は変わっている', ['そう、何も変わらない', 'ちがう、韓国では年は関係ない', '年を気にするのは外国人だけ'], '文化を固めて見ない。型と変化の両方を書く。']],
      f: { tr: 'For three days, notice one moment each day when someone read the mood well (or badly) without words. Write five sentences: the three moments, what signal was read or missed, and whether your own language has a word for this skill.',
        trj: '3日間、毎日1回、だれかがことばなしに空気をうまく（またはまずく）読んだ場面に気づく。5文で書く：3つの場面、読まれた（見のがされた）合図、自分のことばにこの技能を言う語があるか。',
        tm: 'Monday, my friend saw I was tired and ordered for me without asking. Tuesday, a classmate kept joking after the teacher sighed twice, and the room went cold. Wednesday, my mother noticed I did not finish dinner and asked about school later, not at the table. The signals were a face, a sigh and a full plate. My language has "reading the air," which is close to nunchi.',
        tmj: '月曜、友だちがわたしのつかれに気づき、聞かずに注文してくれた。火曜、先生が2回ため息をついたのに同級生が冗談をつづけ、教室がひえた。水曜、母はわたしが夕食を残したのに気づき、食卓ではなく後で学校のことを聞いた。合図は、顔・ため息・のこった皿。日本語には「空気を読む」があり、ヌンチに近い。',
        refs: ['Homer B. Hulbert, The Passing of Korea (1906)', 'OpenStax, Introduction to Sociology 3e, 3.1–3.2'] },
      ...RD(HP('Chapter II, "The People" (including "Characteristics")', 'の第2章「人々」（「性格」のところをふくむ）', 51,
        'What does Hulbert say about "human nature" and about Korean temperament? Mark one claim that is a stereotype and one that is a careful observation.', 'ハルバートは「人間の本性」と朝鮮の人の気質について何と言うか。決めつけの主張1つと、ていねいな観察1つに印をつける。'),
        tb('soc', '3.1', 'What Is Culture?', '3-1-what-is-culture', 23,
          'What is the difference between ethnocentrism and cultural relativism? Which one do you see in Hulbert?', '自文化中心主義と文化相対主義のちがいは？ハルバートにはどちらが見えるか。'),
        tb('soc', '3.2', 'Elements of Culture', '3-2-elements-of-culture', 27,
          'Which elements of culture (values, norms, symbols, language) do jeong and nunchi belong to? Explain.', '情とヌンチは、文化のどの要素（価値・規範・象徴・ことば）に入るか。説明する。'),
        qp('soc', 3, 'short-answer', 15)),
      px: [['Can jeong exist between people who do not especially like each other?', 'Yes; it grows from shared time and life.', 'It is a bond, not just liking.'],
        ['What does "without nunchi" mean?', 'Missing the social signals in a room.', 'The opposite of fast nunchi.'],
        ['Where does the greeting "Have you eaten?" come from?', 'Harder times when food was not certain.', 'Now it means "I care."'],
        ['Why do Koreans ask age early?', 'To know how to speak to you politely.', 'Speech levels depend on age.'],
        ['What trend among younger Koreans does the lecture mention?', 'A preference for flatter, more equal relationships.', 'Culture changes.'],
        ['Give an example of jeong from the lecture.', 'A small shop owner who gives you a little extra.', 'Everyday kindness builds the bond.']],
      pxj: [['特に好きでない人のあいだにも情はあるか。', 'ある。ともにすごした時間と生活から育つ。', '好きというより、つながり。'],
        ['「ヌンチがない」とは？', '場の社会的な合図を見のがすこと。', 'ヌンチが速いの反対。'],
        ['「ごはん食べた？」のあいさつはどこから来たか。', '食べ物が確かでなかった苦しい時代。', '今は「気にかけている」の意味。'],
        ['韓国の人が早く年を聞くのはなぜか。', 'ていねいな話し方を決めるため。', 'ことばの段は年による。'],
        ['講があげる若い韓国人の傾向は？', 'もっと平らで平等な関係を好む。', '文化は変わる。'],
        ['講の情の例を1つ。', '少しおまけしてくれる小さな店の主人。', '日々の親切がつながりを作る。']]
    },
    lko9: {
      w: ['"Ppalli ppalli" means "hurry, hurry," a phrase many Koreans use to describe their country.',
        'Some online shops promise that orders placed before midnight arrive before 7 a.m. the next morning.',
        'A balanced view sees both sides: speed brings comfort but also stress, which is why slow travel and rest are growing.'],
      wj: ['「パルリパルリ」は「はやく、はやく」。多くの韓国人が自分の国をあらわすのに使う。',
        '夜12時までに注文すれば、つぎの朝7時までに届くと約束するネットの店がある。',
        'バランスのとれた見方は両方を見る：速さは便利さとストレスの両方をもたらす。だからゆっくり旅や休みがふえている。'],
      q: [['Why did a culture of speed grow out of Korea’s fast-growth decades?', 'When the country was rebuilding from poverty, getting things done quickly felt like survival, and the habit stayed', ['Because Koreans are born fast', 'Because the government banned slowness', 'Because there was nothing to do'], 'The lecture links ppalli ppalli to history, not to nature.'],
        ['A delivery company promises 30-minute delivery. Couriers report accidents and long hours. Using the lecture, which question should a fair report ask?', 'Who pays the cost of the speed, and is the promise worth the stress and risk to workers?', ['How to make delivery even faster', 'Why customers want food', 'Whether motorbikes are blue'], 'The lecture names the costs of speed, including couriers under pressure.']],
      qj: [['速さの文化が、韓国の高度成長の時代から育ったのはなぜか。', '貧しさからの立てなおしの中で、早く仕事をすますことが生きのこりに感じられ、その習慣が残ったから', ['韓国人は生まれつき速いから', '政府がゆっくりを禁じたから', 'することがなかったから'], '講はパルリパルリを本性でなく歴史に結びつける。'],
        ['配達会社が30分配達を約束している。配達員は事故と長時間労働を訴えている。講から、公平な記事が問うべきことは？', '速さのコストをだれが払い、その約束は働く人のストレスと危険に見合うか', ['どうすればもっと速くなるか', 'なぜ客は食べ物がほしいか', 'バイクが青いか'], '講は、速さのコストとして、追いつめられた配達員をあげている。']],
      x: [['Isabella Bird Bishop wrote in 1897 that Seoul, once full of narrow muddy alleys, now had streets "with a minimum width of 55 feet" and that she "searched in vain for any remaining representative slum." What does this show?', 'Seoul has gone through fast, top-down rebuilding before; rapid change is an old pattern, not only a modern one', ['Seoul never changed until 2000', 'Bishop never visited Seoul', 'Wide streets were built only by foreigners'], 'The 1896–97 reforms rebuilt central Seoul within about a year.'],
        ['A friend says, "Fast delivery and late cafés prove Koreans never rest." Which reply is most careful?', 'Speed is common, but many young Koreans now seek slow travel, rural stays and rest weeks, so the picture is mixed', ['Yes, rest does not exist in Korea', 'No, Korea has no delivery', 'Cafés close at 6 p.m. by law'], 'Describe a trend and its counter-trend.']],
      xj: [['イザベラ・バード（ビショップ）は1897年に、せまくぬかるんだ路地だらけだったソウルに今は「最低55フィート幅」の通りがあり、「代表的なスラムをさがしたが見つからなかった」と書いた。何を示すか。', 'ソウルは前にも、上からの速い作りかえを経験していた。速い変化は今だけでなく古い型', ['ソウルは2000年まで変わらなかった', 'バードはソウルに行かなかった', '広い通りは外国人だけが作った'], '1896〜97年の改革は、約1年で中心部を作りかえた。'],
        ['友だちが「速い配達と夜おそいカフェは、韓国人が休まない証拠」と言う。いちばん慎重な返事は？', '速さはよくあるが、多くの若い韓国人はゆっくり旅・田舎ぐらし・休みの週を求めていて、全体はまざっている', ['そう、韓国に休みはない', 'ちがう、韓国に配達はない', 'カフェは法律で6時に閉まる'], '流れと、それに逆らう流れを書く。']],
      f: { tr: 'For one day, write down every time you choose the faster option (express delivery, skipping a meal, speed-watching a video). Write five sentences: how many times, what you gained, what it cost you or someone else, and one place where going slower would be better.',
        trj: '1日、速いほうをえらんだ時を全部書きとめる（速達・食事ぬき・倍速で動画）。5文で書く：何回か、何を得たか、自分やだれかにとってのコスト、ゆっくりのほうがいい場所1つ。',
        tm: 'I chose the faster option seven times: two express orders, a quick bowl of noodles at my desk, two videos at double speed, a taxi instead of the bus, and skimming an article. I gained about an hour. The cost was a stomachache, a courier rushing in the rain, and remembering nothing from the article. Next time I will read slowly, because skimming saved time but lost the point.',
        tmj: '速いほうを7回えらんだ：速達2回、机で急いで食べたラーメン、倍速の動画2本、バスでなくタクシー、記事の流し読み。約1時間うかせた。コストは腹いた、雨の中を急ぐ配達員、記事を何も覚えていないこと。つぎは記事をゆっくり読む。流し読みは時間を節約したが、中身を失った。',
        refs: ['Isabella Bird Bishop, Korea and Her Neighbors (1897)', 'OpenStax, Introduction to Sociology 3e, 8.1'] },
      ...RD(BI('Chapter II, "First Impressions of the Capital"', 'の第2章「首都の第一印象」', 38,
        'What did Bishop notice first about Seoul’s streets, gates and people? Which descriptions show a traveler’s shock rather than fact?', 'バードはソウルの通り・門・人々について、まず何に気づいたか。事実より旅人のおどろきが出ている書き方はどれか。'),
        BI('Chapter XXXVI, "Seoul in 1897"', 'の第36章「1897年のソウル」', 48,
          'What changed between her first visit and 1897, and who made the changes? Compare this speed of change with the lecture’s "ppalli ppalli."', '最初の訪問から1897年までに何が変わり、だれが変えたか。この変化の速さを講の「パルリパルリ」とくらべる。'),
        tb('soc', '8.1', 'Technology Today', '8-1-technology-today', 19,
          'What is the digital divide, and who might be left out of a fast, app-based life in Korea?', 'デジタル・デバイドとは何か。韓国のアプリ中心の速いくらしで、だれが取りのこされうるか。'),
        qp('soc', 8, 'section-quiz', 15)),
      px: [['Which messaging app do almost all Koreans use?', 'KakaoTalk.', 'Used for chats, payments and taxis.'],
        ['Where can food apps deliver in Seoul?', 'Homes, parks, even the banks of the Han River.', 'Delivery reaches almost anywhere.'],
        ['How do most people pay in Korea?', 'By card or phone; cash is rarely needed.', 'Fast, cashless payment.'],
        ['Name two costs of speed in the lecture.', 'Stress and long working hours (and pressure on couriers).', 'Speed is not free.'],
        ['Name two ways young Koreans slow down.', 'Slow travel, rural stays, short weeks of rest.', 'A counter-trend.'],
        ['Where did the culture of speed come from?', 'The fast-growth decades, when speed felt like survival.', 'History shapes habits.']],
      pxj: [['ほとんどの韓国人が使うメッセージアプリは？', 'カカオトーク。', 'チャット・支払い・タクシーに使う。'],
        ['ソウルで食べ物アプリはどこへ配達するか。', '家・公園、漢江の川べりまで。', 'ほぼどこへでも届く。'],
        ['韓国でたいていの人はどう払うか。', 'カードか電話。現金はほとんどいらない。', '速い、現金なしの支払い。'],
        ['講があげる速さのコストを2つ。', 'ストレスと長時間労働（と配達員への圧力）。', '速さはただではない。'],
        ['若い韓国人がゆっくりする方法を2つ。', 'ゆっくり旅、田舎ぐらし、短い休みの週。', '逆の流れ。'],
        ['速さの文化はどこから来たか。', '速さが生きのこりに感じられた高度成長の時代。', '歴史が習慣を作る。']]
    },
    lko10: {
      w: ['A jeonse tenant pays one large deposit and then no monthly rent.',
        'At the end of the contract, usually two years, the owner must return the whole deposit.',
        'The main risk is that the owner cannot return the deposit, so a tenant must check the owner’s debts and the home’s value first.'],
      wj: ['チョンセの借り手は、大きな保証金を1回はらい、そのあと月の家賃ははらわない。',
        '契約が終わると（ふつう2年）、持ち主は保証金を全部返さなければならない。',
        'いちばんの危険は持ち主が保証金を返せないこと。借り手は先に持ち主の借金と家の値打ちをたしかめる。'],
      q: [['Why does jeonse work well for owners when house prices and interest rates are rising, and badly when they fall?', 'Owners earn from investing the deposit and from rising prices; when prices or rates fall, they may not be able to repay new or old deposits', ['Because owners never need money', 'Because deposits disappear by law', 'Because tenants pay double rent'], 'The IMF (2020) explains that landlords rely on rising house prices and returns on the deposit.'],
        ['A tenant finds an apartment where the jeonse deposit plus the owner’s mortgage is more than the home’s price. What does the lecture suggest?', 'This is a warning sign: if the owner fails, the tenant may not get the deposit back, so look for another home or protection', ['It is a bargain, sign at once', 'It means the owner is rich', 'Deposits are always safe'], 'Jeonse fraud cases often involved homes whose debts exceeded their value.']],
      qj: [['家の値段と金利が上がっている時、チョンセが持ち主にとってうまくいき、下がるとうまくいかないのはなぜか。', '持ち主は保証金の運用と値上がりで利益を得る。値段や金利が下がると、保証金を返せなくなることがある', ['持ち主はお金がいらないから', '保証金は法律で消えるから', '借り手が2倍の家賃をはらうから'], 'IMF（2020）は、持ち主が家の値上がりと保証金の運用にたよると説明する。'],
        ['借り手が、チョンセの保証金と持ち主の住宅ローンを足すと家の値段より高い部屋を見つけた。講から言えることは？', '危険のしるし。持ち主がつまずくと保証金がもどらないかもしれないので、別の家か守りの方法をさがす', ['お買い得、すぐ契約', '持ち主が金持ちのしるし', '保証金はいつも安全'], 'チョンセ詐欺の多くは、借金が家の値打ちをこえた家だった。']],
      x: [['The IMF’s 2020 assessment says jeonse tenants give landlords about 50–70 percent of the house value. What risk does the IMF name?', 'Rollover risk: if deposits fall or contracts are not renewed, landlords may not be able to repay, which can spread to the housing market', ['That tenants pay too little rent each month', 'That houses become too cheap to build', 'There is no risk at all'], 'A large deposit is like a private loan from the tenant to the owner.'],
        ['Hulbert (1906) described the Korean house floor as "both floor and stove." What is he describing, and does it still exist?', 'Ondol floor heating; most Korean apartments still use heated floors today', ['A floor made of stoves for cooking', 'A Western fireplace', 'It vanished in 1900'], 'Apartment towers changed the shape of homes but kept the heated floor.']],
      xj: [['IMF の2020年の評価は、チョンセの借り手が家の値打ちの約50〜70%を持ち主にわたすと言う。IMF はどんな危険をあげるか。', '借りかえの危険：保証金が下がったり契約が更新されないと、持ち主が返せず、住宅市場に広がりうる', ['月の家賃が少なすぎること', '家が安すぎて建てられないこと', '危険はまったくない'], '大きな保証金は、借り手から持ち主への個人の貸し付けのようなもの。'],
        ['ハルバート（1906）は朝鮮の家の床を「床でありストーブでもある」と書いた。何のことで、今もあるか。', 'オンドルの床暖房。今の韓国のマンションのほとんどが床暖房を使う', ['料理用ストーブでできた床', '西洋の暖炉', '1900年に消えた'], '高層マンションで家の形は変わったが、あたたかい床は残った。']],
      f: { tr: 'Compare two ways to live for two years in a home worth 100 units: (a) jeonse with a 60-unit deposit and no rent, (b) monthly rent of 0.3 units with a 5-unit deposit. Assume you could earn 3 percent a year on savings. Write five sentences: which costs less, what risk each has, and which you would choose and why.',
        trj: '値打ち100の家に2年住む2つの方法をくらべる：（a）保証金60で家賃なしのチョンセ、（b）保証金5で月の家賃0.3。貯金は年3%で増やせるとする。5文で書く：どちらが安いか、それぞれの危険、自分はどちらをえらびなぜか。',
        tm: 'Jeonse: the 60 units could have earned about 3.6 units in two years, so that is my cost. Monthly rent: 0.3 × 24 = 7.2 units, plus the lost interest on 5 units (0.3), about 7.5. So jeonse is cheaper by about 3.9. But with jeonse, 60 units of my savings depend on the owner paying back. I would choose jeonse only after checking the owner’s debts and getting deposit insurance.',
        tmj: 'チョンセ：60は2年で約3.6増やせたので、それがわたしのコスト。月の家賃：0.3×24＝7.2と、保証金5の利息分0.3で約7.5。チョンセのほうが約3.9安い。でもチョンセでは、貯金60が持ち主の返済しだい。持ち主の借金をしらべ、保証金の保険に入ってからでないとチョンセはえらばない。',
        refs: ['IMF, Republic of Korea: Financial System Stability Assessment (2020)', 'IMF, Republic of Korea: 2024 Article IV Consultation (2025)', 'Homer B. Hulbert, The Passing of Korea (1906)'] },
      ...RD(src('IMF, Republic of Korea: Financial System Stability Assessment, Country Report No. 20/1 (2020), paragraph 17 on the jeonse market', 'IMF『韓国：金融システム安定性評価』国別報告 20/1（2020年）第17段落、チョンセ市場（英語）', IMF20, 8,
        'How does the IMF explain the jeonse system and how landlords profit? Which three things does it say need "continued vigilance"?', 'IMF はチョンセのしくみと持ち主のもうけ方をどう説明するか。「引きつづき注意」がいるという3つは何か。'),
        HP('Chapter XVII, "Architecture and Building"', 'の第17章「建築と建てること」', 36,
          'How was a Korean house built and heated around 1900? Which features continue in today’s apartments?', '1900年ごろの朝鮮の家はどう建てられ、どうあたためられたか。今のマンションにつづく特徴はどれか。'),
        tb('eco', '17.2', 'How Households Supply Financial Capital', '17-2-how-households-supply-financial-capital', 41,
          'What is the trade-off between return and risk? Place a jeonse deposit on that trade-off.', '収益と危険のトレードオフとは何か。チョンセの保証金をそのどこに置くか。'),
        tb('soc', '20.2', 'Urbanization', '20-2-urbanization', 15,
          'What drives urbanization, and what problems come with it? Apply one to Seoul’s apartment towers.', '都市化を進めるものと、それにともなう問題は？1つをソウルの高層マンションにあてはめる。'),
        qp('eco', 17, 'review-questions', 15)),
      px: [['What share of Korean households live in apartments?', 'More than half.', 'Much higher than in most countries.'],
        ['What is jeonse?', 'A rental where the tenant pays a large deposit instead of monthly rent.', 'Unique to Korea.'],
        ['How large is a typical deposit?', 'Often more than half of the home’s price (IMF: about 50–70 percent).', 'A large share of savings.'],
        ['How did owners traditionally profit?', 'By investing the deposit or earning interest on it (and from rising prices).', 'No monthly rent needed.'],
        ['What happened in 2022–2023?', 'A wave of jeonse fraud cases where deposits were lost.', 'The hidden risk became visible.'],
        ['How long is a usual contract?', 'Two years.', 'Then the deposit is returned or renewed.']],
      pxj: [['マンションに住む韓国の世帯の割合は？', '半分より多い。', '多くの国よりずっと高い。'],
        ['チョンセとは？', '月の家賃のかわりに大きな保証金をはらう賃貸。', '韓国ならでは。'],
        ['ふつうの保証金の大きさは？', '家の値段の半分以上のことが多い（IMF：約50〜70%）。', '貯金の大きな部分。'],
        ['持ち主は昔どうやってもうけたか。', '保証金を運用したり利息を得たりして（と値上がり）。', '月の家賃はいらない。'],
        ['2022〜2023年に何があったか。', '保証金が失われるチョンセ詐欺があいついだ。', 'かくれた危険が見えた。'],
        ['ふつうの契約の長さは？', '2年。', 'その後、保証金を返すか更新。']]
    },
    lko11: {
      w: ['The Suneung is Korea’s national college entrance exam, taken by about half a million students each November.',
        'During the English listening section, planes may not take off or land near test sites, so no noise disturbs students.',
        'Because a university name can shape jobs and even marriage, the exam feels like a turning point.'],
      wj: ['修能（スヌン）は韓国の全国大学入学試験。毎年11月に約50万人が受ける。',
        '英語の聞き取りのあいだ、試験場の近くでは飛行機が離着陸できない。音で受験生をじゃましないため。',
        '大学の名前が仕事や結婚まで左右しうるので、試験が人生の分かれ道に感じられる。'],
      q: [['Why do offices and the stock market open an hour late on Suneung day?', 'To make morning traffic lighter so that students reach test sites on time', ['To let workers take the exam', 'To celebrate a holiday', 'Because markets close in November'], 'The whole society adjusts its routine around the exam.'],
        ['A school district wants to lower exam stress. Using the lecture and the textbook, which idea attacks a root cause rather than a symptom?', 'Reduce how much one exam score and one university name decide jobs and status', ['Give students more snacks on test day', 'Make the exam start earlier', 'Ban cheering at school gates'], 'Pressure comes from high stakes; lowering the stakes reduces it.']],
      qj: [['修能の日に会社や株式市場が1時間おそく始まるのはなぜか。', '朝の道をすかせて、受験生が時間どおりに試験場に着けるように', ['会社員が試験を受けるため', '祝日を祝うため', '11月は市場が閉まるから'], '社会全体が試験に合わせて日課を変える。'],
        ['ある学区が試験のストレスを下げたい。講と教科書から、症状ではなく根の原因にとりくむ案は？', '1つの試験の点と1つの大学名が、仕事や地位を決める度合いを下げる', ['試験の日のおやつをふやす', '試験を早く始める', '校門での応援を禁じる'], '圧力は大きな利害から来る。利害を下げれば圧力も下がる。']],
      x: [['Bishop (1897) describes boys studying for ten years or more to reach the degrees "conferred at the Kwa-ga or Royal Examinations held in Seoul up to 1894." How does this connect to the Suneung?', 'Both are high-stakes exams in which years of study decide entry to a respected path', ['The Suneung began in 1894', 'The Kwa-ga was a sports event', 'There is no connection'], 'The form changed, but a long tradition of decisive exams continues.'],
        ['Hulbert (1906) describes village pupils who "drone out" the sounds of characters, each for himself, and memorise. What does a sociologist call this kind of hidden lesson, beyond the content?', 'The hidden curriculum, such as learning obedience and that memorizing is what school rewards', ['Extracurricular sports', 'Distance learning', 'Grade inflation'], 'OpenStax 16.2 explains the hidden curriculum: what schools teach without saying.']],
      xj: [['バード（1897）は、少年たちが10年以上学び、「1894年までソウルで行われた科挙」で学位をめざしたと書く。修能とどうつながるか。', 'どちらも、何年もの勉強が尊ばれる道への入口を決める、利害の大きな試験', ['修能は1894年に始まった', '科挙はスポーツ大会', 'つながりはない'], '形は変わったが、決定的な試験の長い伝統がつづく。'],
        ['ハルバート（1906）は、村の生徒がめいめいに漢字の音を「となえ」て暗記するようすを書く。内容の外にある、このような見えない教えを社会学で何とよぶか。', '隠れたカリキュラム（したがうことや、暗記が学校でほめられることを学ぶ）', ['課外スポーツ', '遠隔教育', '成績のインフレ'], 'OpenStax 16.2 は、学校がことばにせず教えるものを隠れたカリキュラムと説明する。']],
      f: { tr: 'List the three exams that mattered most in your life so far. For each, write how many hours you prepared, what it decided, and how you felt the night before. Then write five sentences: is one exam too much power, and what would a fairer system look like?',
        trj: 'これまででいちばん大事だった試験を3つあげる。それぞれ、準備した時間、何を決めたか、前の夜の気持ちを書く。それから5文：1つの試験は力が大きすぎるか、もっと公平なしくみはどんなものか。',
        tm: 'My three exams were a middle-school entrance test (about 300 hours), the high-school final exam (about 1,000 hours) and a driving test (20 hours). The first two decided my schools; the night before, I could not sleep. One exam has too much power when a single bad morning can change years. A fairer system would mix grades over time, projects and second chances. The driving test already allows retakes, and nobody thinks it is unfair.',
        tmj: '3つの試験は、中学入試（約300時間）、高校卒業試験（約1,000時間）、運転免許（20時間）。はじめの2つは学校を決め、前の夜はねむれなかった。1回のわるい朝が何年も変えうるなら、1つの試験の力は大きすぎる。もっと公平なのは、長い期間の成績・課題・やりなおしの機会をまぜるしくみ。運転免許はもうやりなおしができ、だれも不公平と思わない。',
        refs: ['Isabella Bird Bishop, Korea and Her Neighbors (1897)', 'Homer B. Hulbert, The Passing of Korea (1906)', 'OpenStax, Introduction to Sociology 3e, 16.2–16.3'] },
      ...RD(BI('Chapter XXXIII, "Education and Foreign Trade"', 'の第33章「教育と外国貿易」', 32,
        'How did boys study before 1894, and what was the goal? What changes did Bishop see after the examinations were abolished?', '1894年より前、少年はどう学び、目標は何だったか。試験がなくなったあと、バードはどんな変化を見たか。'),
        HP('Chapter XXVI, "Education"', 'の第26章「教育」', 21,
          'Describe the old village school Hulbert saw. What does he think it did well and badly?', 'ハルバートが見た昔の村の学校を説明する。何がよく、何がわるかったとかれは考えるか。'),
        tb('soc', '16.2', 'Theoretical Perspectives on Education', '16-2-theoretical-perspectives-on-education', 20,
          'Explain the functionalist and conflict views of education. Which one explains the Suneung better? Use both.', '教育の機能主義と葛藤理論の見方を説明する。修能をよりよく説明するのはどちらか。両方使う。'),
        tb('soc', '16.3', 'Issues in Education', '16-3-issues-in-education', 16,
          'Which issue in the section is closest to hagwon (private cram schools)? Explain why.', '節の問題のうち、塾（ハグォン）にいちばん近いのはどれか。理由も。'),
        qp('soc', 16, 'short-answer', 15)),
      px: [['When is the Suneung held?', 'Every November.', 'Once a year.'],
        ['About how many students take it?', 'About half a million.', 'A national event.'],
        ['Who helps late students on test day?', 'Police cars and motorbikes.', 'The state takes part.'],
        ['How do younger students support the test-takers?', 'They line up at school gates, cheer and hand out snacks.', 'A community ritual.'],
        ['What is a hagwon?', 'A private cram school, often open late into the evening.', 'Extra study after school.'],
        ['How long are planes stopped near test sites?', 'About 25 minutes, during English listening.', 'So noise does not disturb.']],
      pxj: [['修能はいつ行われるか。', '毎年11月。', '年に1回。'],
        ['約何人が受けるか。', '約50万人。', '国の行事。'],
        ['試験の日、おくれた生徒をだれが助けるか。', 'パトカーと白バイ。', '国も加わる。'],
        ['後輩は受験生をどう応援するか。', '校門にならび、声援を送り、おやつをわたす。', '地域の儀式。'],
        ['ハグォンとは？', '夜おそくまで開いていることの多い私立の塾。', '放課後の追加の勉強。'],
        ['試験場の近くで飛行機はどれくらい止まるか。', '英語の聞き取りのあいだ約25分。', '音でじゃましないため。']]
    },
    lko12: {
      w: ['In 2023 Korea’s fertility rate fell to about 0.72 children per woman, the lowest in the world; about 2.1 keeps a population steady.',
        'Honjok, the "solo tribe," means people who live and do things alone; about one in three households is one person.',
        'Surveys and the IMF point to costs such as housing, private education, long work hours and career penalties for women, not dislike of children.'],
      wj: ['2023年、韓国の出生率は女性1人あたり約0.72で世界最低。人口を保つには約2.1がいる。',
        'ホンジョク（ひとり族）は、ひとりで住み、ひとりで行動する人々。約3世帯に1つがひとり世帯。',
        '調査や IMF は、住まい・私教育・長時間労働・女性の仕事への不利などのコストをあげる。子ども嫌いではない。'],
      q: [['The IMF notes that married women’s ideal number of children has stayed around 2.1 while the actual rate fell below 1. Why does this matter for policy?', 'It shows people want children but face constraints, so lowering costs and career penalties could help', ['It shows nobody wants children', 'It proves the data are wrong', 'It means policy cannot change anything'], 'A gap between wishes and reality points to barriers, not preferences.'],
        ['A city gives every newborn a one-time gift of money, but housing and work hours stay the same. Using the lecture and IMF report, what result is most likely?', 'A small effect, because the main costs (housing, education, work-life balance) remain', ['The birth rate doubles at once', 'Everyone moves to that city forever', 'Honjok disappears'], 'The IMF names several deep costs; one payment does not change them.']],
      qj: [['IMF は、結婚した女性の理想の子どもの数は約2.1のままなのに、実際は1を下回ったと書く。政策にとってなぜ大事か。', '人は子どもを望んでいるが制約がある。コストや仕事への不利を下げれば助けになりうる', ['だれも子どもを望まない証拠', 'データがまちがいの証拠', '政策では何も変えられない'], '望みと現実の差は、好みではなく壁を指す。'],
        ['ある市が、生まれた子みなに1回お金を配るが、住まいと労働時間は変わらない。講と IMF の報告から、いちばんありそうな結果は？', '効果は小さい。おもなコスト（住まい・教育・仕事と生活の両立）が残るから', ['出生率がすぐ2倍', 'みんながその市に永住', 'ホンジョクが消える'], 'IMF はいくつもの深いコストをあげる。1回の支払いでは変わらない。']],
      x: [['The IMF’s 2025 report says that in the Seoul area a median-income family would spend about 151 percent of its income repaying a loan for a median-priced home. What does this number mean for young couples?', 'Buying a typical home there is out of reach on a typical income, which delays marriage and children', ['Homes in Seoul are cheap', 'Families save 151 percent of income', 'Loans are not needed in Seoul'], 'Spending more than 100 percent of income on a loan is impossible without other help.'],
        ['Bishop (1897) wrote that among the upper classes "absolute seclusion is the inflexible rule" for women. How does this help explain why the career cost for women is a central issue today?', 'Women moved from seclusion into school and work within about a century, but family and job rules have not fully adjusted', ['Women in Korea have always worked outside the home equally', 'Seclusion still applies by law', 'Women’s roles have never changed'], 'Rapid social change can leave institutions behind.']],
      xj: [['IMF の2025年の報告は、ソウル圏では中位の所得の家族が中位の値段の家のローン返済に所得の約151%を使うことになると言う。若い夫婦にとってこの数字は何を意味するか。', 'ふつうの所得ではふつうの家に手がとどかず、結婚や子どもがおくれる', ['ソウルの家は安い', '家族は所得の151%を貯金する', 'ソウルではローンはいらない'], '所得の100%をこえる返済は、ほかの助けなしにはできない。'],
        ['バード（1897）は、上流の女性にとって「完全な隔離がかたいきまり」だったと書いた。今、女性の仕事のコストが中心の問題である理由を考えるのに、どう役立つか。', '女性は約100年で隔離から学校と仕事へ移ったが、家族と職場のきまりはまだ追いついていない', ['韓国の女性はいつも外で平等に働いていた', '隔離は今も法律', '女性の役割は変わっていない'], '速い社会の変化は、しくみを置きざりにしうる。']],
      f: { tr: 'Interview two people of different generations: how old were they (or do they expect to be) when they married or had a first child, and what made it easier or harder? Write five sentences comparing their answers with the IMF’s list of costs.',
        trj: 'ちがう世代の2人に聞く：結婚した・はじめて子をもった年（またはそのつもりの年）と、何がそれを楽に、あるいはむずかしくしたか。5文で、答えを IMF のコストの一覧とくらべる。',
        tm: 'My aunt (58) married at 24 and had her first child at 26; her company let her stay home but she lost her promotion path. My cousin (29) says maybe at 35 or never; rent takes half her pay and her job has late nights. Both named the career cost, which the IMF lists. My cousin also named housing and work hours. The gap is that my aunt could afford a home on one salary and my cousin cannot.',
        tmj: 'おば（58歳）は24歳で結婚し26歳で第1子。会社は家にいることを許したが、昇進の道を失った。いとこ（29歳）は35歳か、もしかしたらしないと言う。家賃が給料の半分で、仕事は夜おそい。2人とも、IMF があげる仕事のコストを言った。いとこは住まいと労働時間もあげた。ちがいは、おばは1人の給料で家を持てたが、いとこはできないこと。',
        refs: ['IMF, Republic of Korea: 2024 Article IV Consultation, Annex VI (2025)', 'Isabella Bird Bishop, Korea and Her Neighbors (1897)', 'OpenStax, Introduction to Sociology 3e, 20.1'] },
      ...RD(src('IMF, Republic of Korea: 2024 Article IV Consultation, Country Report No. 25/41 (2025), Annex VI, "Addressing Korea’s Declining Labor Force"', 'IMF『韓国：2024年4条協議』国別報告 25/41（2025年）付録6「韓国の労働力の減少に取り組む」（英語）', IMF25, 34,
        'List the causes of low fertility the IMF names, and the policies it suggests. Which one do you think would help most, and why?', 'IMF があげる低い出生率の原因と、すすめる政策を書き出す。いちばん効くと思うものはどれで、なぜか。'),
        BI('Chapter XXIX, "Social Position of Women"', 'の第29章「女性の社会的地位」', 16,
          'What does Bishop say about women’s lives in 1890s Korea, and how does she explain the custom of seclusion? What has changed since then?', 'バードは1890年代の朝鮮の女性のくらしについて何と言い、隔離の習慣をどう説明しているか。それから何が変わったか。'),
        tb('soc', '20.1', 'Demography and Population', '20-1-demography-and-population', 17,
          'What are fertility rate, mortality rate and the demographic transition? Place Korea in the transition model.', '出生率・死亡率・人口転換とは何か。韓国を人口転換のモデルのどこに置くか。'),
        tb('soc', '14.2', 'Variations in Family Life', '14-2-variations-in-family-life', 22,
          'Which family forms does the section describe? Where do single-person households (honjok) fit?', '節はどんな家族の形を書いているか。ひとり世帯（ホンジョク）はどこに入るか。'),
        qp('soc', 20, 'short-answer', 15)),
      px: [['What fertility rate keeps a population steady?', 'About 2.1 children per woman.', 'The replacement level.'],
        ['What happened to the rate in 2024?', 'It rose slightly.', 'But the trend is still worrying.'],
        ['What is honbap?', 'Eating alone.', 'Restaurants offer seats for it.'],
        ['About what share of households is one person?', 'About one in three.', 'Honjok are many.'],
        ['Name four causes of low fertility in the lecture.', 'Housing prices, private education costs, long working hours, difficulty combining career and child care.', 'Costs, not dislike.'],
        ['Why do other countries watch Korea?', 'Because they are aging too and can learn from its policies and results.', 'Korea is an early case.']],
      pxj: [['人口を保つ出生率は？', '女性1人あたり約2.1。', '置きかえ水準。'],
        ['2024年に率はどうなったか。', '少し上がった。', 'でも流れはまだ心配。'],
        ['ホンバプとは？', 'ひとりで食べること。', 'そのための席がある店も。'],
        ['ひとり世帯の割合は約どれくらいか。', '約3世帯に1つ。', 'ホンジョクは多い。'],
        ['講があげる低い出生率の原因を4つ。', '家の値段、私教育の費用、長い労働時間、仕事と子育ての両立のむずかしさ。', '嫌いではなくコスト。'],
        ['ほかの国が韓国を見ているのはなぜか。', '自分たちも高齢化していて、政策と結果から学べるから。', '韓国は早い例。']]
    },
    lko13: {
      w: ['The -yo ending is the polite, friendly level used with most people you do not know well.',
        'A younger man calls an older male friend hyeong; unni and oppa are used by younger women, and hubae means a junior.',
        'Polite -yo is the safe default until the other person invites casual speech (banmal).'],
      wj: ['-요 の語尾は、よく知らない人の多くに使う、ていねいで親しみのある段。',
        '年下の男性は年上の男の友だちをヒョンとよぶ。オンニとオッパは年下の女性が使い、フベは後輩。',
        '相手がくだけた話し方（パンマル）をすすめるまでは、ていねいな -요 が安全。'],
      q: [['Why does calling an older person by their first name often feel rude in Korean?', 'Names and titles mark the relationship; using a title shows respect for age and position, and a bare name treats the person as an equal or junior', ['Because Korean names are secret', 'Because first names are illegal', 'Because older people have no names'], 'Address terms carry social rank, like speech endings.'],
        ['You start a part-time job in a Korean café. A coworker two years older says, "Just talk comfortably with me." What is the best next step?', 'You may now use casual speech with that coworker, but keep polite speech with the manager and customers', ['Use banmal with everyone, including customers', 'Keep using the formal -mnida with that coworker only', 'Stop talking to the coworker'], 'The invitation changes one relationship, not all of them.']],
      qj: [['朝鮮語で年上の人を名前でよぶと、失礼に感じられることが多いのはなぜか。', '名前と呼び名は関係を示す。呼び名は年と立場への敬意を示し、名前だけだと対等か目下としてあつかうことになる', ['韓国の名前は秘密だから', '名前で呼ぶのは違法だから', '年上の人には名前がないから'], '呼び方も、語尾と同じく社会の上下を運ぶ。'],
        ['韓国のカフェでアルバイトを始めた。2つ年上の同僚が「楽に話して」と言う。いちばんよいつぎの1歩は？', 'その同僚とはくだけた話し方でよいが、店長と客にはていねいなことばをつづける', ['客をふくめ、みんなにパンマル', 'その同僚にだけ -ㅂ니다 の改まった形をつづける', '同僚と話すのをやめる'], 'さそいが変えるのはその1つの関係で、全部ではない。']],
      x: [['Underwood (1914) writes that a learner must master the forms for inferiors, equals and superiors "if he wishes to be respected by those around him, and to avoid giving offence." How does today’s advice in the lecture compare?', 'The same idea in simpler form: learners should start with polite -yo and adjust as relationships allow', ['Today speech levels no longer exist', 'Learners should use only casual speech', 'Only foreigners use speech levels'], 'The system has simplified in daily use, but the logic of choosing a level remains.'],
        ['Griffis (1882), repeating the opinions of French missionaries, wrote that a Korean woman "has no name" and is called "the sister" or "the daughter" of someone. How should you read this?', 'As an outsider’s second-hand claim mixing a real custom (avoiding women’s personal names) with a harsh judgment; women did have names, and they used them in families', ['As exact fact about all women', 'As a joke with no basis', 'As a law passed by the king'], 'Check who is speaking, on whose evidence, and what values color the description.']],
      xj: [['アンダーウッド（1914）は、学ぶ人は目下・同等・目上への形を「まわりから尊重され、気分をそこねないために」身につけなければならないと書く。講の今の助言とくらべると？', '同じ考えを簡単にしたもの：まず -요 で始め、関係に合わせて変える', ['今はことばの段はない', 'くだけたことばだけを使う', '段を使うのは外国人だけ'], '日常では簡単になったが、段をえらぶ考え方は残る。'],
        ['グリフィス（1882）はフランス人宣教師の意見をくりかえし、朝鮮の女性は「名前がない」、だれかの「姉」や「娘」とよばれると書いた。どう読むべきか。', '外の人のまた聞きの主張で、本当の習慣（女性の名を直接よばない）ときびしい判断がまざっている。女性にも名前はあり、家では使われた', ['すべての女性についての正確な事実として', '根拠のない冗談として', '王が出した法として'], 'だれが、何を根拠に、どんな価値観で書いたかをたしかめる。']],
      f: { tr: 'Make a table of six people in your life (a parent, a teacher, a close friend, a younger cousin, a shop clerk, a boss). For each, write what you call them and how polite your speech is. Then write five sentences: which Korean speech level would fit each, and where would you be unsure?',
        trj: '身近な6人の表を作る（親・先生・親友・年下のいとこ・店員・上司）。それぞれ何とよび、どれくらいていねいに話すかを書く。それから5文：朝鮮語ならどの段が合うか、どこで迷いそうか。',
        tm: 'Parent: "Mom," casual, so banmal fits with family. Teacher: "Ms. Lee," polite, so -yo or even -mnida in class. Close friend: first name, casual, banmal. Younger cousin: first name, casual, banmal. Shop clerk: no name, polite, -yo. Boss: title plus surname, formal, -mnida in meetings and -yo in the hall. I would be unsure with a coworker who is one year older and joined later; I would ask.',
        tmj: '親：「ママ」でくだけている。家族とはパンマル。先生：「イー先生」でていねい。-요、授業では -ㅂ니다 も。親友：名前、くだけてパンマル。年下のいとこ：名前、パンマル。店員：名前なし、ていねいに -요。上司：役職と名字、会議では -ㅂ니다、ろうかでは -요。1つ年上であとから入った同僚には迷うので、聞く。',
        refs: ['Horace G. Underwood, An Introduction to the Korean Spoken Language (1914)', 'William Elliot Griffis, Corea, the Hermit Nation (1882)', 'OpenStax, Introduction to Anthropology, 6.5'] },
      ...RD(UW('Chapter XI, "Honorifics," sections 271–280', 'の第11章「敬語」第271〜280節', 9,
        'How many grades of speech does Underwood describe, and why does he say they are "absolutely essential"? Which part is still true for learners today?', 'アンダーウッドはことばの段をいくつ書いているか。なぜ「どうしても必要」と言うのか。今の学ぶ人にも当てはまるのはどこか。'),
        GR('Chapter XXVIII, "Social Life.—Woman and the Family"', 'の第28章「社会生活――女性と家族」', 44,
          'Whose opinions does Griffis repeat about women and names? Separate the custom he reports from the judgment he adds.', 'グリフィスは女性と名前について、だれの意見をくりかえしているか。報告している習慣と、足している判断を分ける。'),
        tb('an', '11.1', 'What Is Kinship?', '11-1-what-is-kinship', 8,
          'How do kinship terms like hyeong, nuna, unni and oppa extend family words to friends? Find a similar case in the section.', 'ヒョン・ヌナ・オンニ・オッパのような親族のことばは、どう友だちにまで広がるか。節から似た例をさがす。'),
        tb('an', '6.5', 'Language and Power', '6-5-language-and-power', 30,
          'How does language show and build power? Use Korean speech levels as an example.', 'ことばは力をどう示し、どう作るか。朝鮮語の段を例にする。'),
        qp('an', 11, 'critical-thinking-questions', 15)),
      px: [['What are the three forms of "go" in the lecture?', 'Gayo (polite), gamnida (formal), ga (casual).', 'The ending shows the relationship.'],
        ['What is banmal?', 'Casual speech.', 'Used with close friends and younger people.'],
        ['What is jondaetmal?', 'Polite speech.', 'The safe default.'],
        ['What does a younger woman call an older female friend?', 'Unni.', 'A family word for friends.'],
        ['What are seonbae and hubae?', 'A senior and a junior at school or work.', 'Rank by time joined.'],
        ['Where is gamnida (formal) used?', 'In news and meetings.', 'Public and official speech.']],
      pxj: [['講の「行く」の3つの形は？', 'ガヨ（ていねい）、ガムニダ（改まった）、ガ（くだけた）。', '語尾が関係を示す。'],
        ['パンマルとは？', 'くだけた話し方。', '親しい友だちや年下と使う。'],
        ['チョンデンマルとは？', 'ていねいな話し方。', '安全なはじめの形。'],
        ['年下の女性は年上の女の友だちを何とよぶか。', 'オンニ。', '友だちにも使う家族のことば。'],
        ['ソンベとフベとは？', '学校や職場の先輩と後輩。', '入った時期による上下。'],
        ['ガムニダ（改まった形）はどこで使うか。', 'ニュースや会議。', '公の、正式なことば。']]
    },
    lko14: {
      w: ['More than half of the words in a large Korean dictionary are Sino-Korean, built from Chinese characters.',
        '"Hwaiting!" comes from English "fighting" but means "You can do it!" as a cheer.',
        'Before an exam, a cheer like "hwaiting!" fits; the other words name things, not encouragement.'],
      wj: ['大きな韓国語辞書の語の半分以上は、漢字からできた漢語。',
        '「ファイティン！」は英語の fighting から来たが、「がんばれ！」という応援の意味。',
        '試験の前には「ファイティン！」のような応援が合う。ほかの語は物の名前で、はげましではない。'],
      q: [['Why do Korean, Japanese and Chinese share many related words even though Korean and Chinese are different languages?', 'All three borrowed many words from written Chinese, so terms like "school" and "university" have related forms', ['Because they are the same language', 'Because English gave them all the same words', 'Because the words were invented in 2021'], 'Shared vocabulary comes from borrowing, not from common grammar.'],
        ['A Korean friend says "I went eye shopping and got a service coffee." How would you explain this to an English speaker?', 'They went window-shopping and received a free coffee; these are Korean-made uses of English words', ['They had an eye exam and paid for coffee', 'They bought eyes and coffee', 'They worked at a coffee service'], 'Konglish words keep English forms but change their meanings.']],
      qj: [['朝鮮語と中国語はちがう言語なのに、韓国語・日本語・中国語に関連した語が多いのはなぜか。', '3つとも書きことばの中国語から多くの語を借りたので、「学校」「大学」などに関連した形がある', ['同じ言語だから', '英語がみな同じ語をあたえたから', '2021年に作られた語だから'], '共通の語は借用から来たもので、文法が共通だからではない。'],
        ['韓国人の友だちが「アイショッピングして、サービスのコーヒーをもらった」と言う。英語の話し手にどう説明するか。', 'ウィンドウショッピングをして、コーヒーをただでもらった。韓国で作られた英語の使い方', ['目の検査をしてコーヒーにお金をはらった', '目とコーヒーを買った', 'コーヒーの会社で働いた'], 'コングリッシュは英語の形を保ちつつ意味を変える。']],
      x: [['Underwood (1914) told learners that their Korean teacher "should be a good Chinese scholar; as the Chinese enters so largely into the composition of words." Which fact from the lecture supports him?', 'More than half the words in a large Korean dictionary come from Chinese characters', ['Korean has no Chinese words', 'All Korean words come from English', 'Korean is written only in Chinese characters today'], 'Sino-Korean vocabulary is still the largest layer.'],
        ['Hulbert (1906) placed Korean in a "Turanian" family with Turkish, Hungarian, Basque, Tamil and Polynesian languages. What do linguists say today?', 'That grouping has been abandoned; Korean is usually treated as a language isolate or its own small family (Koreanic), and its links with other languages are not proven', ['Hulbert was right and it is proven', 'Korean is a dialect of Chinese', 'Korean is a Romance language'], 'Old "Turanian" groups were based mainly on shared word-building, not on regular sound correspondences.'],
        ['Griffis (1882) noted that many Korean proverbs are of Chinese or Japanese origin, and called Korea "like a fish in a well." What does the first point suggest about the second?', 'Korea was less isolated than the image suggests: ideas and sayings traveled in from neighbors', ['Korea had no contact with anyone', 'Proverbs cannot travel', 'Fish cannot live in wells'], 'Borrowed proverbs are evidence of exchange, which challenges the "hermit" label.']],
      xj: [['アンダーウッド（1914）は、朝鮮語の先生は「よい漢学者であるべき。漢語が語の組み立てに大きく入っているから」と書いた。講のどの事実がかれを支えるか。', '大きな韓国語辞書の語の半分以上が漢字から来ている', ['朝鮮語に漢語はない', '朝鮮語の語はすべて英語から', '今の朝鮮語は漢字だけで書く'], '漢語は今もいちばん大きな層。'],
        ['ハルバート（1906）は朝鮮語を、トルコ語・ハンガリー語・バスク語・タミル語・ポリネシアの言語とともに「ツラン」語族に入れた。今の言語学者は何と言うか。', 'その分け方はすてられた。朝鮮語はふつう孤立した言語か、それだけの小さな語族（朝鮮語族）とされ、ほかの言語との関係は証明されていない', ['ハルバートが正しく証明ずみ', '朝鮮語は中国語の方言', '朝鮮語はロマンス語'], '古い「ツラン」の分け方は、おもに語の作り方の似かたにもとづき、規則的な音の対応にもとづいていなかった。'],
        ['グリフィス（1882）は、朝鮮のことわざの多くが中国か日本から来たと書き、朝鮮を「井戸の中の魚」とよんだ。1つめの点は2つめについて何を示すか。', '朝鮮はそのたとえほど孤立していなかった。考えやことわざが近くの国から入ってきた', ['朝鮮はだれとも交流がなかった', 'ことわざは旅しない', '魚は井戸に住めない'], '借りたことわざは交流の証拠で、「隠者」というよび名に疑問を投げる。']],
      f: { tr: 'Collect ten loanwords in your own language from another language (for example English, Chinese or Korean). For each, write the original word and whether the meaning changed. Then write five sentences: which layer of borrowing is biggest, which word changed most, and what this tells you about your language’s history.',
        trj: '自分のことばの中の外来語を10こ集める（英語・中国語・朝鮮語などから）。それぞれ元の語と、意味が変わったかを書く。それから5文：どの借用の層がいちばん大きいか、いちばん意味が変わった語はどれか、それがことばの歴史について何を語るか。',
        tm: 'I found ten: "salaryman," "mansion," "konbini" (convenience store), "television," "pan," "tempura," "arbeit," "rucksack," "beer" and "kimchi." Four come from English, two from Portuguese, two from German, one from Dutch and one from Korean. "Mansion" changed most: it means a modest apartment block, not a grand house. "Arbeit," German for work, now means a part-time job. The layers show trade with Portugal and the Netherlands, study of German science, and modern English and Korean media.',
        tmj: '10こ見つけた：サラリーマン、マンション、コンビニ、テレビ、パン、天ぷら、アルバイト、リュックサック、ビール、キムチ。英語から4つ、ポルトガル語から2つ、ドイツ語から2つ、オランダ語から1つ、朝鮮語から1つ。いちばん変わったのはマンション：大邸宅でなく、ふつうの集合住宅のこと。アルバイトはドイツ語の「仕事」から、短い時間の仕事の意味になった。層は、ポルトガルやオランダとの交易、ドイツの学問の勉強、今の英語と韓国のメディアを示す。',
        refs: ['Horace G. Underwood, An Introduction to the Korean Spoken Language (1914)', 'Homer B. Hulbert, The Passing of Korea (1906)', 'William Elliot Griffis, Corea, the Hermit Nation (1882)'] },
      ...RD(UW('"Introductory Remarks," sections 1–12', 'の「はじめに」第1〜12節', 24,
        'What advice does Underwood give a learner about teachers, Chinese words and the two scripts (Onmun and Chinese)? Which advice still works?', 'アンダーウッドは、先生・漢語・2つの文字（諺文と漢字）について、学ぶ人にどんな助言をしているか。今も使える助言はどれか。'),
        HP('Chapter XXII, "Language"', 'の第22章「ことば」', 17,
          'Which language family does Hulbert put Korean in, and on what evidence? Why do linguists no longer accept it?', 'ハルバートは朝鮮語をどの語族に入れ、何を根拠にしているか。なぜ今の言語学者は受け入れないのか。'),
        GR('Chapter XXXV, "Proverbs and Pithy Sayings"', 'の第35章「ことわざと気のきいたことば」', 9,
          'Choose three proverbs Griffis lists. Translate them into plain modern English and say whether your language has a similar one.', 'グリフィスがあげることわざを3つえらぶ。今のやさしい英語にし、自分のことばに似たものがあるか書く。'),
        tb('an', '6.3', 'Language, Community, and Culture', '6-3-language-community-and-culture', 10,
          'What is a speech community? How do Konglish words show one?', '言語共同体とは何か。コングリッシュの語はそれをどう示すか。'),
        tb('an', '6.2', 'Language and the Mind', '6-2-language-and-the-mind', 24,
          'Does the language you speak shape how you think? Use one Korean word from this course (jeong, nunchi, hwaiting) to test the idea.', '話すことばは考え方を形づくるか。この講座の朝鮮語の語（情・ヌンチ・ファイティン）を1つ使ってたしかめる。'),
        qp('an', 6, 'critical-thinking-questions', 15)),
      px: [['Give two Sino-Korean words from the lecture.', 'Hakgyo (school) and daehak (university).', 'Built from Chinese characters.'],
        ['What does haendeupon mean?', 'Mobile phone ("hand phone").', 'English words change on the way.'],
        ['What is "service" in a Korean shop?', 'A free extra.', 'A Konglish meaning.'],
        ['When did the OED add 26 Korean-origin words?', '2021.', 'Words travel both ways.'],
        ['What is mukbang?', 'A video of someone eating.', 'Added to the OED.'],
        ['What is "skinship"?', 'A Korean-made English word for close physical contact.', 'Also added to the OED.']],
      pxj: [['講の漢語を2つ。', 'ハッキョ（学校）とテハク（大学）。', '漢字からできた語。'],
        ['ヘンドゥポンとは？', '携帯電話（「ハンドフォン」）。', '英語は旅の途中で変わる。'],
        ['韓国の店の「サービス」とは？', 'ただのおまけ。', 'コングリッシュの意味。'],
        ['OED が朝鮮語由来の26語を加えたのは？', '2021年。', 'ことばは両方向に旅する。'],
        ['モッパンとは？', '人が食べるところを見せる動画。', 'OED に入った。'],
        ['「スキンシップ」とは？', '体のふれあいを言う、韓国で作られた英語。', 'これも OED に入った。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDQ(ID, ED, pick('q'), pick('qj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
  TW_EDG(ID, ED, ['Analyze how Hangul, kingdoms, war and democracy shaped modern Korea, and evaluate old sources about them', 'Compare Korean food, holidays, pop culture and ways of relating to people with your own, and explain how they are changing', 'Evaluate everyday life in Korea today (speed, housing, exams and family change) using evidence about causes and costs', null],
    ['ハングル・王朝・戦争・民主主義が今の韓国をどう形づくったかを分析し、それについての古い資料を評価できる', '韓国の食・祝日・大衆文化・人との関わり方を自分のものとくらべ、どう変わっているかを説明できる', '今の韓国の日常（速さ・住まい・試験・家族の変化）を、原因とコストの証拠を使って評価できる', null]);   // 学習目標の言い方を上げる（2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
})();

// 人物・年代を思い出すだけの問いを、中身を問う問いに（2026-12-17 ひびき「人物とか年代はそんな大事ではないことがある。内容が」）。
// 答えが人名・年のものは中身の問いに書きかえ、問いの文に年がついているだけのものは年を消す（年そのものが要点・計算の問いはそのまま）。前の版の学生には前の問い
TW_EDR('kor101', '2027-03', {
  "lko6": {
    1: ["How did Korea’s official way of counting age change?","Korea officially started counting age from your birthday.",["Everyone became two years older.","Birthdays were banned.","Age is now counted from New Year only."],"Since June 2023 Korea officially counts age from your birthday, the international way."]
  },
  "lko5": {
    1: ["What did UNESCO recognize?","The custom of making and sharing kimchi together",["One secret kimchi recipe","The world’s spiciest food","A kimchi company"],"UNESCO listed kimjang, the custom of making and sharing kimchi together, not one recipe or product."]
  },
  "lko7": {
    1: ["What did Parasite achieve?","It became the first non-English film to win Best Picture.",["It became the first YouTube video with a billion views.","It reached number one on a music chart.","It was the first Korean drama in Japan."],"In 2020 Parasite became the first film not in English to win the Oscar for Best Picture."]
  }
}, {
  "lko6": {
    1: ["韓国の公式の年の数え方は、どう変わった？","誕生日から年を数える形に、正式に切りかえた。",["みんな2歳年をとった。","誕生日が禁止された。","年はお正月にだけ数えるようになった。"],"2023年6月から、韓国は公式に誕生日から年をかぞえる（世界のやり方）。"]
  },
  "lko5": {
    1: ["韓国のキムジャンについて、ユネスコは何を認めた？","キムチをいっしょに作り、分け合う習慣",["ひとつのひみつのレシピ","世界一からい食べ物","キムチの会社"],"ユネスコが登録したのはキムジャン（いっしょに漬けて分ける習慣）で、1つのレシピや商品ではない。"]
  },
  "lko7": {
    1: ["「パラサイト」は何をなしとげた？","英語以外の映画として、はじめて作品賞をとった。",["はじめて10億回再生された YouTube 動画になった。","音楽チャートで1位になった。","日本ではじめての韓国ドラマになった。"],"2020年、『パラサイト』は英語でない映画として初めてアカデミー作品賞をとった。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('kor101', '2027-03', {
  "lko1": { q: {
    3: "It was made only for scholars and officials, who needed a secret script that ordinary farmers could not read at all",
    4: "Wait until the adults become children again, since only young children can ever learn to read a new alphabet well"
  }, x: {
    0: "They were chosen by drawing lots in front of the king, so their shapes have no link to how each sound is made",
    1: "Writing a long poem about the history of the nation that was read aloud in every village every year",
    2: "Hangul was banned forever soon after 1446, and Koreans have used only Chinese characters ever since that time, even in schools today"
  } },
  "lko2": { q: {
    1: "A large Buddhist festival held in the capital every spring",
    2: "Goryeo banned all books, so people had to study by heart.",
    3: "It chose officials by sports contests such as archery and horse riding, which showed clearly who was strongest in body",
    4: "Modern Seoul and its new museums built after the war"
  }, x: {
    0: "Goryeo had no exams at all, so the lecture shows that Joseon invented the whole system completely by itself in 1400",
    1: "No, Korea never had any exams at all, and officials were always chosen by the king's own family alone, without any test"
  } },
  "lko3": { q: {
    2: "Korea has always been a rich country, even long before the war began.",
    3: "Growth depends only on the weather and the harvest, so poor countries can grow faster only in good years"
  }, x: {
    0: "The two Koreas united peacefully in 1990 after the conference, so the plan worked exactly as it was written in the agreement",
    1: "Only luck and good weather in those years, which gave the countries very large harvests of rice to sell abroad for high prices"
  } },
  "lko4": { q: {
    0: "A brand new alphabet for writing the national language in schools",
    1: "They ended in a short war between the army and the people.",
    3: "Because the army took over the government and forced the president to leave office within a few days of the first protest",
    4: "Article 1, which describes the colors and shapes on the national flag"
  }, x: {
    0: "It was only about trade prices between countries, and it had nothing to do with the rights of ordinary people in Korea",
    1: "It honors a military leader who took power in 1960, so the constitution praises the army above the people and their protests"
  } },
  "lko5": { q: {
    1: "A large kimchi company and its secret factory recipes",
    3: "Because summer was far too cold in old Korea for any vegetables to grow, so people could only make kimchi during the short autumn months each year",
    4: "Only the recipe, which is printed on a card and given to each family"
  }, x: {
    0: "Its high price in the markets of Seoul, which only rich families could pay at that time",
    1: "All are frozen before being sold in shops"
  } },
  "lko6": { q: {
    3: "Because rice cakes contain age, and eating a bowl of them makes the body older by exactly one year",
    4: "It depends on Chuseok, because everyone's age changes on the harvest holiday each autumn"
  }, x: {
    0: "Love of travel to the family's home town during holidays; it has grown much stronger in modern times as roads and trains improved",
    1: "Rituals must never change in any way, so the families who travel are wrong and should return to the old way"
  } },
  "lko7": { q: {
    2: "Only luck mattered; no plan, money or training was involved at all.",
    3: "Because TV was banned in many countries after 2010, so people had nowhere else to watch any shows",
    4: "Wait for luck and hope that one song becomes famous by chance, without spending any money on training, production or sharing online"
  }, x: {
    0: "Gwangju is the name of a K-pop group, so the writer was simply describing a popular band from the 1980s and its fans",
    1: "They are wasting their time on music instead of studying something useful for their careers"
  } },
  "lko8": { q: {
    2: "To be rude on purpose and test your patience",
    3: "Because it is a law that every person must greet others with these exact words each day"
  }, x: {
    0: "The words mean nothing at all, so learners can safely ignore them when they study the Korean language",
    1: "Yes, nothing ever changes in Korea, so young people will always simply obey their elders without question, as they always have"
  } },
  "lko9": { q: {
    2: "Speed has no costs at all, so feeling tired is only a personal problem.",
    3: "Because Koreans are simply born fast by nature, so the culture of speed has always existed and never came from any period of history",
    4: "Why customers want their food so quickly in the first place, and which dishes are ordered most often"
  }, x: {
    0: "Bishop never actually visited Seoul at all, so her whole description must have been copied from other writers' books",
    1: "No, Korea has no fast delivery services at all, so the friend is simply wrong about the basic facts of daily life there"
  } },
  "lko10": { q: {
    0: "With nothing at all, because the home is free",
    3: "Because owners never need any money from tenants, so house prices and interest rates do not matter to them in any way at all, whether they rise or fall",
    4: "Deposits are always safe in Korea, so the tenant should sign the contract quickly before someone else comes and takes the room"
  }, x: {
    0: "There is no risk at all, because deposits are always returned in full by the government if a landlord cannot pay them back on time to the tenant",
    1: "A Western fireplace that burns wood and is no longer used in modern homes"
  } },
  "lko11": { q: {
    1: "Nothing changes for planes on that day at all; they fly as usual.",
    3: "To celebrate a national holiday that falls on the very same day every year",
    4: "Make the exam start earlier in the morning so that students can finish sooner"
  }, x: {
    0: "There is no connection between them at all, since the old exams ended long ago in 1894",
    1: "Grade inflation, in which teachers give higher marks than the students really deserve for their work"
  } },
  "lko12": { q: {
    1: "A school club where students meet after class to play sports",
    2: "That is the only reason, and money plays no part at all in it.",
    3: "It proves that the survey data are wrong and should not be used for any policy decisions at all by the government",
    4: "Honjok disappears within a year, and the birth rate quickly doubles across the whole city"
  }, x: {
    0: "Homes in Seoul are actually very cheap compared with incomes, so young couples can buy one very easily",
    1: "Seclusion still applies by law today, so women are not allowed to work outside the home in Korea, and the career cost comes only from that law"
  } },
  "lko13": { q: {
    2: "Avoid speaking to the colleague at all until they talk first.",
    3: "Because Korean names are kept secret by law, so only family members are allowed to say them out loud in public places such as offices, shops and schools",
    4: "Stop talking to the coworker altogether, since the offer was probably only a test of your manners at work"
  }, x: {
    0: "Only foreigners use speech levels today, while Koreans themselves now speak the same way to everyone they meet",
    1: "As a joke with no basis at all, since the missionaries were simply trying to make their readers laugh at Korea and never once met any Korean families or Korean women in person"
  } },
  "lko14": { q: {
    3: "Because they are really the same language, only written with different letters and sounds in each of the three countries",
    4: "They went to a store and bought a pair of eyes and a cup of coffee, which is a normal thing to buy in Korea"
  }, x: {
    0: "Korean has no Chinese words at all, so the teacher did not need to know any Chinese",
    1: "Korean is a Romance language, closely related to Spanish and Italian, as linguists proved many years ago by comparing their grammar and their oldest written records in detail",
    2: "Proverbs cannot travel between countries, so the first point actually proves Korea was isolated"
  } }
}, {
  "lko1": { q: {
    2: "その通りで、ハングルを全部覚えるには、ふつう10年くらいかかると伝える。",
    3: "漢字よりもずっと字の数が多かったので、そのぶんいろいろな音を細かく書きあらわすことができたから",
    4: "大人はもう字を覚えられないので、子どもにもどるまで待ってから、ゆっくり漢字を教える"
  }, x: {
    1: "国の歴史についての長い詩を書き、それが毎年すべての村で人びとに読み上げられたこと",
    2: "1446年に漢字はすっかり消えて、そのあとはだれもが、すぐにハングルだけを使うようになった"
  } },
  "lko2": { q: {
    1: "春に都でひらかれる、大きくてにぎやかな仏教のお祭り",
    3: "試験のかわりに、王が役職をお金で売ることができ、国の財布がゆたかになったから"
  }, x: {
    0: "高麗には試験がまったくなく、朝鮮王朝がはじめて自分で作り出したしくみだった",
    1: "そもそも昔の試験は女性だけが受けるもので、男性はみんな試験を受けずに家の仕事をそのままついでいた"
  } },
  "lko3": { q: {
    3: "貧しい国はいつまでもずっと貧しいままで、豊かな国に追いつくことは決してできない",
    4: "どちらの国も、もとのお金が少ないので、まったく伸びない"
  }, x: {
    0: "会議のあと、1990年に南北が平和に統一し、休戦協定はもう使われていない",
    1: "その年の運とよい天気だけで、たくさんの米ができて、それが外国に高い値段で売れたこと"
  } },
  "lko4": { q: {
    0: "軍が国を動かす新しい政府の形",
    1: "軍と市民のあいだの短い戦争で、すべてが終わった。",
    3: "軍が政府をのっとって、数日のうちに大統領をむりやりやめさせ、そのまま国を動かしたから",
    4: "お米や畑にかける税の重さについて書いた条文"
  }, x: {
    0: "国どうしの貿易の値段や関税についての話で、ふつうの人の権利や自由とはまったく何の関係もない",
    1: "4月19日は昔からある収穫祭の日のことで、市民の蜂起とはまったく何の関係もない"
  } },
  "lko5": { q: {
    1: "キムチを工場で作って売っている大きな会社",
    2: "はい、家で漬けなくなったので、キムチの文化はもうすっかり消えてしまったと言える。",
    3: "昔の韓国は夏が寒すぎて野菜がまったく育たなかったので、秋のみじかい時期にしかキムチを漬けられなかったから",
    4: "紙に書いてみんなに配られた、キムチの作り方のレシピの部分だけを残している"
  }, x: {
    0: "市場でのキムチの値段がとても高かったことで、外の人の目には高級品に見えた",
    1: "どれもすべて韓国の工場で作られている"
  } },
  "lko6": { q: {
    3: "昔は国じゅうのみんなの誕生日が、そのまま正月の日だと法律で決まっていて、だれもがその日に生まれたことになっていたから",
    4: "チュソクの日にみんなの年が変わるので、その日が来たかどうかによって決まる"
  }, x: {
    0: "旅を好む気持ち。道や電車がとてもよくなったので、今はもっとずっとふえている",
    1: "チュソクに旅行することは法律で禁止されているので、おこっている祖父母のほうが正しい"
  } },
  "lko7": { q: {
    2: "運だけで、お金も練習も計画も、ほかには本当に何ひとつなかった。",
    3: "多くの国でテレビが禁止されて、インターネットのほかに番組を見る方法がなかったから",
    4: "お金も練習もまったく使わずに、いつか運よく1曲が世界で有名になる日が来るのを、ただ待ちつづける"
  }, x: {
    0: "韓国の文化はポップ音楽とドラマだけで、文学はまったく世界に広がっていないということ",
    1: "ファンは時間をむだにしていて、ことばも芸術も何ひとつ身につかないと言うだろう"
  } },
  "lko8": { q: {
    0: "寒い冬の日によく食べる、とてもからいスープの名前",
    2: "あなたの給料をいくらにするかを、その日に決めるため",
    3: "国の法律で、そのあいさつを毎日かならず使うことが、とてもきびしく決められているから"
  }, x: {
    0: "これらのことばにはまったく意味がないので、朝鮮語を学ぶ人は気にしなくてよく、むしろ覚えないほうがよい",
    1: "そのとおりで、何も変わらない。若い人はこれから先もずっと、年上にだまってしたがうだけだ"
  } },
  "lko9": { q: {
    1: "配達は1か月に1回だけで、たくさんまとめてとどく",
    2: "速さには何の代償もないので、つかれてしまうのは、ただ本人だけの問題にすぎない。",
    3: "高度成長の時代には、人びとにはほかにすることが何もなかったので、ただ毎日速く動いていただけだったから",
    4: "配達のバイクが青い色をしているか、それとも赤い色をしているか、そしてそれはなぜか"
  }, x: {
    0: "バードは本当はソウルに一度も行ったことがなく、ほかの人の本からそのまま写しただけだということ",
    1: "そのとおりで、韓国の人には休みというものがまったくなく、ゆっくり旅をする人も、田舎でくらす人も一人もいない"
  } },
  "lko10": { q: {
    0: "何も払わずに、ただでずっと住むことができる",
    3: "金利が下がると、あずかった保証金は法律によってそのまま消えてしまうことになっていて、返す必要がなくなるから",
    4: "とてもお買い得の部屋なので、ほかの人にとられてしまう前に、その日のうちにすぐに契約をすませてしまう"
  }, x: {
    0: "危険はまったくない。持ち主が返せなくなっても、国がかならず全部の保証金をそのまま返してくれる",
    1: "西洋の家にある、まきをもやして部屋をあたためる暖炉で、今は使われていない"
  } },
  "lko11": { q: {
    3: "毎年その日にある国の大きな祝日を、家族やみんなでいっしょに祝うため",
    4: "試験をいつもより早い時間に始めて、そのぶんだけ早く終わるようにする"
  }, x: {
    0: "2つのあいだには、まったく何のつながりもない。科挙はもう終わったから",
    1: "遠くはなれた家からインターネットを使って先生の授業を受ける、遠隔の教育のこと"
  } },
  "lko12": { q: {
    1: "お正月に家族みんなで食べる、白くて長い餅の一種",
    2: "それだけが本当の理由で、お金や仕事はまったく関係がない。",
    3: "データがまちがっているという証拠なので、国の政策にはまったく使わないほうがよいから",
    4: "出生率がすぐに2倍になり、問題はそれだけで、すっかり完全に解決してしまう"
  }, x: {
    0: "ソウルの家はとても安いので、若い夫婦でもだれでもすぐに買うことができる",
    1: "隔離は今も法律で決まっていて、女性は家の外で働くことができないので、仕事のコストはその法律だけから来ている"
  } },
  "lko13": { q: {
    2: "はじめから相手の名前だけで、くだけて呼ぶようにして、早く親しくなる。",
    3: "韓国の名前は秘密にするもので、家族以外の人は口に出してはいけないと、昔から法律できびしく決まっているから"
  }, x: {
    0: "今はもうことばの段はなく、韓国の人はだれにでもまったく同じように話す",
    1: "王が出した法として読む。朝鮮では女性に名前をつけることが法律ではっきりと禁じられていたので、宣教師たちの話はそのまま正しい事実だ"
  } },
  "lko14": { q: {
    3: "3つはもともとまったく同じ一つの言語で、国ごとに字の形や読み方がほんの少しちがうだけだから",
    4: "お店に行って、目とコーヒーを買ったという意味で、これは韓国ではよくあるふつうの買い物"
  }, x: {
    0: "朝鮮語には漢語がまったくないので、漢学はいらない",
    1: "朝鮮語はロマンス語の仲間で、スペイン語やイタリア語と近い関係にあることが、文法と古い記録をくらべた研究で、もうはっきりと証明されている",
    2: "ことわざは国から国へ旅することがないので、朝鮮はやはり孤立していたとわかるということ"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('kor101', '2027-03', {
  "lko1": {"now":["A foreign K-pop fan learns to read Hangul in a weekend.","Sejong designed Hangul so ordinary people could read and write. Its simple logic still makes it easy to learn."],"nowj":["外国のK-POPファンが、週末でハングルを読めるようになる。","世宗は、ふつうの人が読み書きできるようハングルを作った。その簡単なしくみは今も、覚えやすさを生む。"]},
  "lko2": {"now":["Students and job seekers prepare for national exams and civil service tests.","Goryeo and Joseon chose officials through civil exams for centuries. Exams still play a big role in Korean careers."],"nowj":["学生や求職者が、国家試験や公務員試験の準備をする。","高麗や朝鮮は何世紀も科挙で官僚を選んだ。試験は今も、韓国のキャリアで大きな役割をはたす。"]},
  "lko3": {"now":["Korean companies make chips, ships and cars sold around the world.","The Miracle on the Han River turned a poor country into an industrial power. Export industries still drive the economy."],"nowj":["韓国の会社が、世界中で売られる半導体、船、車を作る。","漢江の奇跡は、貧しい国を工業の強国に変えた。輸出産業は今も、経済を動かす。"]},
  "lko4": {"now":["Citizens gather peacefully in a square holding candles to demand change.","Korea won democracy through mass protests in 1987. Peaceful public action is still part of Korean political life."],"nowj":["市民がろうそくを持って広場に平和に集まり、変化を求める。","韓国は1987年の大規模な抗議で民主主義を勝ちとった。平和な市民の行動は今も、韓国の政治の一部だ。"]},
  "lko5": {"now":["Families or neighbors still gather in late autumn to make kimchi together.","Kimjang shares work and food across the community. Making kimchi together still keeps bonds alive."],"nowj":["晩秋に、家族や近所がいっしょにキムチを漬けるため集まる。","キムジャンは、地域で仕事と食べ物を分け合う。いっしょにキムチを作ることは今も、つながりを保つ。"]},
  "lko6": {"now":["Highways fill with traffic as millions travel home for the holidays.","Seollal and Chuseok bring families together to honor ancestors. The holiday journeys still show how much family matters."],"nowj":["何百万人が帰省し、高速道路が渋滞する。","ソルラルとチュソクは、先祖をうやまうため家族を集める。帰省の旅は今も、家族がどれだけ大事かを示す。"]},
  "lko7": {"now":["A Korean drama tops streaming charts in many countries at once.","Hallyu began in Asia and spread worldwide through new media. Culture still travels fastest on new platforms."],"nowj":["韓国ドラマが、多くの国の配信ランキングで同時に1位になる。","韓流はアジアで始まり、新しいメディアで世界に広がった。文化は今も、新しいプラットフォームでいちばん速く旅する。"]},
  "lko8": {"now":["A coworker notices you're tired and quietly brings you coffee.","Jeong is the warm bond between people, and nunchi is reading the mood. Both still shape everyday Korean relationships."],"nowj":["同僚がつかれているのに気づき、そっとコーヒーを持ってくる。","情は人と人のあたたかい絆、ヌンチは場の空気を読む力。どちらも今も、韓国の毎日の人間関係を形づくる。"]},
  "lko9": {"now":["Food delivery arrives in under 30 minutes, and internet is among the world's fastest.","The \"ppalli ppalli\" culture valued speed during rapid growth. Speed is still a strength and a source of stress."],"nowj":["出前が30分以内に届き、インターネットは世界有数の速さだ。","「パルリパルリ」の文化は、急成長の中で速さを大事にした。速さは今も、強みでありストレスのもとでもある。"]},
  "lko10": {"now":["A young couple compares renting with jeonse and monthly rent.","Jeonse is a large lump-sum deposit instead of monthly rent. It is still central to how people find homes."],"nowj":["若い夫婦が、チョンセと月払いの家賃をくらべる。","チョンセは、月払いの家賃のかわりにまとまった保証金を預けるしくみ。今も、住まいを見つける方法の中心にある。"]},
  "lko11": {"now":["On exam day, flights are rerouted and offices start late so students aren't disturbed.","The Suneung shapes a student's future, so the whole country quiets down for it. The exam still reflects how much education matters."],"nowj":["試験の日、飛行機の経路が変わり、会社は出勤を遅らせて受験生をじゃましないようにする。","修能は生徒の将来を左右するので、国じゅうが静かになる。この試験は今も、教育がどれだけ大事かを映す。"]},
  "lko12": {"now":["More people eat, travel and live alone, and shops add single-serving products.","Korea's very low birth rate and rise of single households change society. Businesses and policies still adapt to living solo."],"nowj":["1人で食べ、旅し、暮らす人が増え、店が1人分の商品をふやす。","韓国のとても低い出生率と1人世帯の増加が、社会を変える。会社や政策は今も、1人暮らしに合わせている。"]},
  "lko13": {"now":["At a new job, you choose the right speech level for each coworker.","Korean sentence endings show the relationship between speaker and listener. Choosing the level is still an everyday social skill."],"nowj":["新しい職場で、同僚ごとに合ったていねいさを選ぶ。","韓国語の文末は、話し手と聞き手の関係を示す。ていねいさの段を選ぶことは今も、毎日の人づきあいの力だ。"]},
  "lko14": {"now":["Fans abroad shout \"fighting!\" at a K-pop concert.","Korean vocabulary has layers from Chinese, native and English roots. Words still travel and change meaning across languages."],"nowj":["海外のファンが、K-POPのコンサートで「ファイティン！」と叫ぶ。","韓国語の語彙には、漢語、固有語、英語の層がある。言葉は今も、言語をこえて旅し、意味を変える。"]}
});
