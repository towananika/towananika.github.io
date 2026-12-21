/* LAS 101 教養学入門 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版の1こめ。3月版（BIO 110 など）と同じ形）。
   1月版で問いは各講5問になっている。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・どの問いにも「なぜ」（w / wj。5問ぶん）。覚えるだけの問いを3つ、初めて見る場面で使う問いに書きかえる（r / rj。TW_EDR。前の版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（lsa1・lsa14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm。「ためしてみよう」はいまのまま）と講ごとの原典（refs）
   ・講の課題：📜 原典（アダム・スミス『国富論』・ハクスリー『科学と教養』・ユーカーズ『コーヒーのすべて』・ノーベル経済学賞2019の解説・
     ラングロワとセニョボス『歴史学研究入門』・ザイドリッツ『日本の色刷り版画の歴史』・フレッチャー『木版画』・キャロル『シルヴィーとブルーノ 完結編』・
     ホワイトヘッド『科学と近代世界』・メイヒュー『ロンドンの労働とロンドンの貧民』・ギボン『ローマ帝国衰亡史』・プロコピオス『戦史』・
     ランドスケープ・パフォーマンスの清渓川の報告・ハワード『明日の田園都市』・ダーウィン『人間の由来』・スペンサー「音楽の起源とはたらき」・
     ミル『論理学体系』・ハクスリー『進化と倫理』・スペンサー『生物学原理』・ワイズバーグほか（2008）・カーネマンのノーベル賞講演（2002）・
     ノーベル化学賞と物理学賞2024の解説・ニューマン『大学の理念』・ベーコン『学問の進歩』）と
     📘 教科書（OpenStax の Introduction to Philosophy・Introduction to Anthropology・Psychology 2e・Introductory Statistics 2e・World History 1と2・
     Astronomy 2e・Principles of Economics 3e・Introduction to Sociology 3e・Biology 2e・Chemistry 2e の節と章末の問い）。書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、今の文書は約130語/分、古い原典は約120語/分、章末の問いは15分）。原典と教科書は英語。
     100年以上前の本は、その時代の見方もふくめて読み、今の研究とくらべる（この講座の「出どころを確かめる」練習にもなる）。 */
(() => {
  const ID = 'las101', ED = '2027-04', PM = 10;
  const BK = { phil: ['Introduction to Philosophy', 'introduction-philosophy'], anth: ['Introduction to Anthropology', 'introduction-anthropology'],
    psy: ['Psychology 2e', 'psychology-2e'], stat: ['Introductory Statistics 2e', 'introductory-statistics-2e'], wh1: ['World History Volume 1', 'world-history-volume-1'],
    wh2: ['World History Volume 2', 'world-history-volume-2'], astro: ['Astronomy 2e', 'astronomy-2e'], econ: ['Principles of Economics 3e', 'principles-economics-3e'],
    soc: ['Introduction to Sociology 3e', 'introduction-sociology-3e'], bio: ['Biology 2e', 'biology-2e'], chem: ['Chemistry 2e', 'chemistry-2e'] };
  const OS = b => 'https://openstax.org/books/' + BK[b][1] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax『${BK[b][0]}』${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = { 'review-questions': 'Review Questions', 'critical-thinking-questions': 'Critical Thinking Questions', 'check-your-understanding-questions': 'Check Your Understanding Questions',
    'section-quiz': 'Section Quiz', 'short-answer': 'Short Answer', 'practice': 'Practice' };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const qp = (b, ch, kind, m) => [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, RQ[0], 'tb'],
    [`OpenStax『${BK[b][0]}』第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const NB = p => 'https://www.nobelprize.org/' + p;
  const D = {
    lsa1: {
      w: ['They were the seven arts every student began with: the three arts of language (grammar, rhetoric, logic) and the four of number (arithmetic, geometry, music, astronomy).',
        'Research needed people who went deep into one question, so new fields built their own departments, journals and methods.',
        'A traffic death has causes in roads, human behavior and rules at the same time, so no single field can fix it alone.',
        '"Liberal" comes from the Latin for "free": these were the skills of a free citizen, not of a slave or a hired worker.',
        null],
      wj: ['どの学生もはじめに学ぶ7つの技で、ことばの3つ（文法・修辞・論理）と数の4つ（算術・幾何・音楽・天文学）。',
        '研究には1つの問いを深く掘る人が要ったので、新しい分野が自分の学科・学術誌・方法を作った。',
        '交通事故の死には、道路・人の行動・決まりの原因が同時にある。だから1つの分野だけでは直せない。',
        '「リベラル」はラテン語の「自由」から。奴隷や雇われ人ではなく、自由な市民の技という意味だった。',
        null],
      r: { 4: ['A new university wants its professors to do research, not only to teach. Which historical model is it following?', 'The University of Berlin (1810), which joined teaching with research', ['The medieval arts faculty, which taught only the seven arts', 'The London coffeehouses, which charged a penny', 'Newton’s natural philosophy, which had no departments'],
        'Berlin’s idea, teaching plus research, is what pushed universities toward specialist departments.'] },
      rj: { 4: ['ある新しい大学が、先生に教えるだけでなく研究もしてほしいと考えています。どの歴史上の形にならっている？', 'ベルリン大学（1810年）。教えることと研究を結びつけた', ['中世の学芸学部。7つの自由学芸だけを教えた', 'ロンドンのコーヒーハウス。入るのに1ペニー', 'ニュートンの自然哲学。学科がなかった'],
        '教えること＋研究というベルリンの考えが、大学を専門の学科へと押し進めた。'] },
      x: [['Adam Smith wrote in 1776 that at Oxford "the greater part of the public professors have, for these many years, given up altogether even the pretence of teaching." Which cause does Smith give?', 'Their pay did not depend on their teaching, and the professors who judged each other let each other neglect their duty', ['Students refused to attend any lectures', 'The king banned teaching at Oxford', 'There were too few books in the library'],
        'Smith is an economist even here: he looks at incentives, who pays and who checks the teacher.'],
        ['In 1880 T. H. Huxley argued that "an exclusively scientific training will bring about a mental twist as surely as an exclusively literary training." Which idea in this lecture is closest to his?', 'Depth in one field needs breadth across others, which is the reason for liberal studies', ['Science is the only real knowledge', 'Students should study only literature', 'Universities should have no departments at all'],
        'Huxley defends science in education, but he also warns that any single training narrows the mind.'],
        ['Smith says ancient Greek philosophy had three branches: physics (natural philosophy), ethics (moral philosophy) and logic. A classmate says, "So Newton was a philosopher, not a scientist." What is the best answer?', 'In Newton’s time physics was a branch of philosophy; the word "scientist" and separate science departments came later', ['The classmate is right; Newton did no experiments', 'Newton was a scientist because he worked in a physics department', 'The question has no answer, because words never change'],
        'The names of fields are historical; reading an old text with today’s labels can mislead.']],
      xj: [['アダム・スミスは1776年に、オックスフォードでは「公の教授の大部分が、もう何年も、教えるふりさえすっかりやめている」と書いた。スミスがあげる原因は？', '給料が教えることに左右されず、たがいを評価する教授どうしが、義務をおこたるのを許し合ったから', ['学生がどの講義にも出なかったから', '王がオックスフォードで教えるのを禁じたから', '図書館の本が少なすぎたから'],
        'スミスはここでも経済学者で、だれが払い、だれが先生を確かめるかという動機（インセンティブ）を見る。'],
        ['1880年にハクスリーは「科学だけの訓練は、文学だけの訓練と同じく、心をゆがませる」と論じた。この講のどの考えにいちばん近い？', '1つの分野の深さには、ほかの分野の広さが要る。それが教養学のわけ', ['本当の知識は科学だけ', '学生は文学だけを学ぶべき', '大学に学科はまったく要らない'],
        'ハクスリーは教育での科学を弁護するが、どんな訓練も1つだけでは心をせまくすると注意もしている。'],
        ['スミスは、古代ギリシアの哲学には3つの枝、物理（自然哲学）・倫理（道徳哲学）・論理があったと書く。友だちが「じゃあニュートンは科学者ではなく哲学者だ」と言います。いちばんよい答えは？', 'ニュートンの時代、物理は哲学の枝だった。「科学者」ということばと科学の学科はあとからできた', ['友だちが正しい。ニュートンは実験をしなかった', 'ニュートンは物理学科で働いたので科学者', '答えはない。ことばは決して変わらないから'],
        '分野の名前は歴史の中で変わる。古い文章を今のラベルで読むとまちがえることがある。']],
      f: { tm: 'Problem: fine dust (air pollution) in Seoul in spring. Departments: atmospheric science (where the dust comes from and how it moves), medicine (what it does to lungs and hearts) and economics or law (who pays to cut it, and how rules across borders can work). They must talk because the science says where the dust comes from, medicine says how much harm is acceptable, and the rules decide what actually changes.',
        tmj: '問題：春のソウルの微細粉じん（大気汚染）。学科：大気科学（粉じんがどこから来て、どう動くか）、医学（肺と心臓に何をするか）、経済学か法学（へらす費用をだれが払うか、国をこえる決まりをどう作るか）。話し合う必要があるのは、科学が出どころを示し、医学がどこまでの害なら許せるかを示し、決まりが実際に何を変えるかを決めるから。',
        refs: ['Adam Smith, The Wealth of Nations (1776), Book V, Chapter 1, Part 3, Article 2', 'T. H. Huxley, "Science and Culture" (1880)', 'Wilhelm von Humboldt’s plan for the University of Berlin (1810)'] },
      ...RD(src('Adam Smith, The Wealth of Nations (1776), Book V, Chapter 1, Part 3, Article 2, "Of the Expense of the Institutions for the Education of Youth", from the start to the paragraph on public schools and universities', 'アダム・スミス『国富論』（1776年）第5編第1章第3節第2項「若者の教育のための施設の費用」の、はじめから、公立学校と大学についての段落まで（英語）', GB(3300), 47,
          'Why, according to Smith, do teachers work harder when their pay depends on students? What does he say about Oxford? How does he describe the old division of philosophy into three branches, and how universities changed it?', 'スミスによると、給料が学生に左右されると先生がよく働くのはなぜか。オックスフォードについて何と言うか。哲学の古い3つの枝分けと、大学がそれをどう変えたかを、どう書いているか。'),
        src('T. H. Huxley, "Science and Culture" (1880), in Science and Culture and Other Essays, the title essay', 'T・H・ハクスリー「科学と教養」（1880年）、『科学と教養ほか』の表題の講演（英語）', GB(52344), 48,
          'What two convictions does Huxley state? Whom is he arguing against? Find his sentence about a "mental twist" and explain why it matters for liberal studies.', 'ハクスリーがのべる2つの確信は何か。だれに反論しているか。「心のゆがみ」の文を見つけ、それが教養学にとってなぜ大事かを説明する。'),
        tb('phil', '1.1', 'What Is Philosophy?', '1-1-what-is-philosophy', 27,
          'How does this section describe philosophy’s relation to the sciences that grew out of it? List three fields that were once part of philosophy.', 'この節は、哲学と、そこから育った科学との関係をどう書いているか。かつて哲学の一部だった分野を3つあげる。')),
      px: [['Name the four faculties of the first European universities and the order in which students met them.', 'Arts first (the seven liberal arts), then one of theology, law or medicine.', 'Arts was the common start for everyone.'],
        ['What did the University of Berlin (1810) change, and why did that lead to departments?', 'It joined teaching with research; research needs specialists, so fields built their own departments and journals.', 'Research drives specialization.'],
        ['Give Smith’s explanation for lazy professors in one sentence, using the word "incentive".', 'When pay does not depend on teaching and colleagues judge each other, there is little incentive to teach well.', 'An economic reading of a university.'],
        ['What does Huxley mean by a "mental twist", and what is his cure?', 'A narrow mind formed by only one kind of training; the cure is a broad education that includes science and literature.', 'Breadth protects against narrowness.'],
        ['Why did economics separate from moral philosophy, using Adam Smith as an example?', 'Smith was a professor of moral philosophy; as economics grew its own methods and research, it became a field of its own.', 'Fields split as their methods grow.'],
        ['A friend says liberal studies means "knowing a little about everything". Correct this in two sentences.', 'Liberal studies means using several fields on purpose to understand real problems. It works best with depth in at least one field.', 'Not shallow breadth, but connected depth.']],
      pxj: [['最初のヨーロッパの大学の4つの学部と、学生が学ぶ順番をあげる。', 'まず学芸（7つの自由学芸）、そのあと神学・法学・医学のどれか1つ。', '学芸はみんなに共通の出発点。'],
        ['ベルリン大学（1810年）は何を変え、それがなぜ学科につながったか。', '教えることと研究を結びつけた。研究には専門家が要るので、分野ごとに学科と学術誌を作った。', '研究が専門化を進める。'],
        ['怠けた教授についてのスミスの説明を、「インセンティブ（動機）」ということばを使って1文で。', '給料が教えることに左右されず、同僚どうしで評価すると、よく教える動機がほとんどない。', '大学を経済学で読む。'],
        ['ハクスリーの言う「心のゆがみ」とは何で、その治し方は何か。', '1種類の訓練だけで作られたせまい心。治し方は、科学も文学もふくむ広い教育。', '広さがせまさを防ぐ。'],
        ['経済学が道徳哲学から分かれたのはなぜか。アダム・スミスを例に。', 'スミスは道徳哲学の教授だった。経済学が自分の方法と研究を育てるにつれて、1つの分野になった。', '方法が育つと分野は分かれる。'],
        ['友だちが「教養学は何でも少しずつ知ること」と言う。2文で直す。', '教養学は、本物の問題を分かるために、いくつもの分野をわざと使うこと。少なくとも1つの分野の深さがあるとき、いちばんうまくいく。', '浅い広さではなく、つながった深さ。']]
    },
    lsa2: {
      w: ['The social sciences study people and groups and ask why they act as they do; nature is for the natural sciences and meaning for the humanities.',
        'Caffeine fits the adenosine receptors without switching them on, so the "sleepy" signal cannot get through.',
        'The question is about why a group of people chooses one place over another: a question about behavior, so it belongs to the social sciences.',
        'The humanities study meaning: what poems, pictures, rituals and experiences mean to people.',
        'Merchants met at Edward Lloyd’s coffeehouse to share shipping news, and the insurers who gathered there grew into Lloyd’s of London.'],
      wj: ['社会科学は人と集団を調べ、なぜそう行動するかを問う。自然は自然科学、意味は人文学。',
        'カフェインはアデノシン受容体にはまるがスイッチは入れないので、「眠い」合図が通らない。',
        '人の集団がなぜある場所を選ぶかという、行動についての問い。だから社会科学。',
        '人文学は意味を調べる。詩・絵・儀式・経験が人にとって何を意味するか。',
        '商人たちはエドワード・ロイドのコーヒーハウスで船のニュースを交わし、そこに集まった保険業者がロイズ・オブ・ロンドンになった。'],
      x: [['Ukers’s history quotes a 1600s rhyme calling London coffeehouses "penny universities". Which family of knowledge is best placed to explain why that name stuck?', 'The social sciences and history: they ask how people used a place and why it mattered to them', ['Chemistry, because coffee contains caffeine', 'Engineering, because coffee pots were large', 'Astronomy, because people met at night'],
        'The name is about what people did there (talk, read news, learn), which is a question about behavior and meaning.'],
        ['In December 1675 King Charles II issued a proclamation to close London’s coffeehouses, then withdrew it within weeks. Which two fields would you need to explain both the order and the retreat?', 'Political history (why the king feared talk against him) and economics or sociology (how many people and how much trade depended on coffeehouses)', ['Only chemistry', 'Only engineering', 'Only the study of music'],
        'An order and its failure have political causes and social or economic ones; one field sees only half.']],
      xj: [['ユーカーズの歴史の本は、1600年代のロンドンのコーヒーハウスを「1ペニーの大学」と呼ぶ詩を引く。その呼び名が広まったわけを説明するのに、いちばん向いている知識のなかまは？', '社会科学と歴史。人がその場所をどう使い、なぜ大事だったかを問うから', ['化学。コーヒーにはカフェインがあるから', '工学。コーヒーのポットが大きかったから', '天文学。人は夜に集まったから'],
        '呼び名は、人がそこで何をしたか（話す・ニュースを読む・学ぶ）についてのこと。行動と意味の問い。'],
        ['1675年12月、チャールズ2世はロンドンのコーヒーハウスを閉じる布告を出し、数週間のうちに取り下げた。命令と取り下げの両方を説明するのに要る2つの分野は？', '政治の歴史（王がなぜ自分への批判の話をおそれたか）と、経済学か社会学（どれだけの人と商売がコーヒーハウスにたよっていたか）', ['化学だけ', '工学だけ', '音楽の研究だけ'],
        '命令とその失敗には、政治の原因と、社会・経済の原因がある。1つの分野では半分しか見えない。']],
      f: { tm: 'My object: a smartphone. Natural sciences: how does the lithium battery store energy, and why does it lose capacity over time? Social sciences: why do people in Korea replace phones about every three years? Humanities: what does it mean to us that our photos and messages, our memories, now live in a phone? Engineering: how can a phone be built so that its battery is easy to replace?',
        tmj: '選んだもの：スマートフォン。自然科学：リチウム電池はどうエネルギーをためるのか、なぜだんだん容量がへるのか。社会科学：韓国の人はなぜ約3年ごとに買いかえるのか。人文学：写真やメッセージ、つまり思い出が電話の中にあることは、私たちにとって何を意味するか。工学：電池をかんたんにかえられる電話をどう作るか。',
        refs: ['William H. Ukers, All About Coffee (1922), Chapter X, "The Coffee Houses of Old London"', 'OpenStax World History Volume 2, 7.2 The Exchange of Ideas in the Public Sphere', 'OpenStax Psychology 2e, 4.5 Substance Use and Abuse (caffeine as a stimulant)'] },
      ...RD(src('William H. Ukers, All About Coffee (1922), Chapter X, "The Coffee Houses of Old London", from the beginning through the first coffee house and Pasqua Rosee’s handbill', 'ウィリアム・H・ユーカーズ『コーヒーのすべて』（1922年）第10章「昔のロンドンのコーヒーハウス」の、はじめから、最初のコーヒーハウスとパスカ・ロゼのちらしまで（英語）', GB(28500), 26,
          'When and where, according to John Aubrey as quoted by Ukers, did the first London coffee house open? What did the first handbill claim coffee could do? Which of these claims would a chemist today test, and how?', 'ユーカーズが引くジョン・オーブリーによると、ロンドン最初のコーヒーハウスはいつ、どこで開いたか。最初のちらしは、コーヒーが何をすると言ったか。そのうち、今の化学者ならどれを、どう確かめるか。'),
        src('Ukers, All About Coffee, Chapter X, the passages on the 1675 proclamation against coffee houses, the "penny universities" and Lloyd’s coffee house', 'ユーカーズ『コーヒーのすべて』第10章の、1675年のコーヒーハウス禁止の布告、「1ペニーの大学」、ロイドのコーヒーハウスのところ（英語）', GB(28500), 13,
          'Why was the 1675 proclamation recalled within weeks, and who argued against it? Why were coffeehouses called "penny universities"? What did Edward Lloyd prepare for his customers, and what grew out of it?', '1675年の布告が数週間で取り消されたのはなぜで、だれが反対したか。コーヒーハウスが「1ペニーの大学」と呼ばれたのはなぜか。エドワード・ロイドは客のために何を用意し、そこから何が育ったか。'),
        tb('wh2', '7.2', 'The Exchange of Ideas in the Public Sphere', '7-2-the-exchange-of-ideas-in-the-public-sphere', 17,
          'What is the "public sphere"? Which places does the section name besides coffeehouses, including one in Korea?', '「公共圏」とは何か。この節は、コーヒーハウスのほかにどんな場所をあげているか（韓国の場所を1つふくむ）。'),
        tb('anth', '1.5', 'Holism, Anthropology’s Distinctive Approach', '1-5-holism-anthropologys-distinctive-approach', 13,
          'What does "holism" mean in anthropology? How is it like looking at one cup of coffee through four lenses?', '人類学の「ホーリズム（全体論）」とは何か。1杯のコーヒーを4つの目で見ることと、どこが似ているか。'),
        tb('psy', '4.5', 'Substance Use and Abuse', '4-5-substance-use-and-abuse', 24,
          'Where does caffeine appear in this section, and in which group of drugs? What does the section say about tolerance and withdrawal?', 'この節でカフェインはどこに、どの薬のなかまとして出てくるか。耐性と離脱について何と言うか。'),
        tb('econ', '3.1', 'Demand, Supply, and Equilibrium in Markets for Goods and Services', '3-1-demand-supply-and-equilibrium-in-markets-for-goods-and-services', 16,
          'Use demand and supply to explain why a bad harvest in Brazil can raise coffee prices in Seoul.', '需要と供給を使って、ブラジルの不作がソウルのコーヒーの値段を上げうるわけを説明する。'),
        qp('anth', 1, 'critical-thinking-questions', 15)),
      px: [['Name the four families of knowledge and the question each asks.', 'Natural sciences: how nature works; social sciences: why people and groups act as they do; humanities: what works and experiences mean; engineering: how to build something that works.', 'The map of the whole course.'],
        ['Write one question about rice for each of the four families.', 'Natural: how does a rice plant use water? Social: why do Koreans eat less rice than in 1980? Humanities: what does rice mean in harvest festivals? Engineering: how can a rice cooker save power?', 'Same object, four questions.'],
        ['How does caffeine keep you awake? Use the word "receptor".', 'It sits in the brain’s adenosine receptors and blocks the signal that makes us sleepy.', 'A natural-science answer.'],
        ['Why did coffeehouses matter for news and business in 1600s London?', 'Merchants met there to share news cheaply, and some, like Lloyd’s, grew into lasting institutions such as insurance markets.', 'A historical answer.'],
        ['What is "holism" in anthropology, and how does it connect to this lecture?', 'Studying a culture as a whole, linking economy, beliefs, family and environment; the lecture does the same with one cup of coffee.', 'Many lenses, one object.'],
        ['Why is no single family’s answer "the whole truth" about coffee?', 'Each family asks a different question and sees a different part; the full picture needs them together.', 'The core idea of the lecture.']],
      pxj: [['知識の4つのなかまと、それぞれの問いをあげる。', '自然科学：自然はどう動くか。社会科学：人と集団はなぜそう行動するか。人文学：作品や経験は何を意味するか。工学：うまく動くものをどう作るか。', 'この講座全体の地図。'],
        ['米について、4つのなかまの問いを1つずつ書く。', '自然：稲は水をどう使うか。社会：韓国人は1980年より米を食べなくなったのはなぜか。人文：収穫の祭りで米は何を意味するか。工学：炊飯器の電気をどうへらすか。', '同じものに4つの問い。'],
        ['カフェインはどうやって目をさまさせるか。「受容体」ということばを使って。', '脳のアデノシン受容体にすわり、眠くさせる合図をふさぐ。', '自然科学の答え。'],
        ['1600年代のロンドンで、コーヒーハウスがニュースと商売にとって大事だったのはなぜか。', '商人が安くニュースを交わす場所で、ロイズのように保険市場など長く続くしくみに育ったものもあった。', '歴史の答え。'],
        ['人類学の「ホーリズム」とは何で、この講とどうつながるか。', '文化を全体として、経済・信仰・家族・環境を結びつけて調べること。この講は1杯のコーヒーで同じことをする。', '1つのものに多くの目。'],
        ['コーヒーについて、1つのなかまの答えが「真実のすべて」にならないのはなぜか。', 'なかまごとに問いがちがい、見える部分がちがうから。全体の絵には、合わせることが要る。', 'この講の中心の考え。']]
    },
    lsa3: {
      w: ['A lottery cannot favor anyone, so on average the two groups start alike; then the treatment is the main difference left.',
        'Many pupils could not yet read the language of the books, so only those already strongest could use them.',
        'You cannot hand out wars by lottery, so historians must compare cases and records instead.',
        'Worms make children ill and keep them home; cheap pills removed the worms, so fewer days were missed.',
        'The workers chose to join, so the most motivated may have joined; their extra effort, not the training, may explain the result.'],
      wj: ['くじはだれもひいきできないので、平均すると2つの組は同じ状態で始まる。すると、残るおもなちがいは処置だけになる。',
        '多くの生徒は本のことばをまだ読めなかったので、使えたのはもともと強い生徒だけだった。',
        '戦争はくじで配れない。だから歴史家は、事例と記録をくらべる。',
        '寄生虫は子どもを病気にして家にいさせる。安い薬で虫を取ると、休む日がへった。',
        '働く人が自分で参加を選んだので、やる気の高い人が集まったかもしれない。結果は研修ではなく、その人たちの努力のせいかもしれない。'],
      x: [['A news story says: "Deworming pills raised children’s test scores in Kenya." The Nobel committee’s scientific background (2019) says the two early health interventions "reduced school absenteeism, but did not improve test scores." What is the most careful reading?', 'In those early studies, being at school more did not by itself raise test scores; the news story claims more than the evidence shows', ['The news story is right, because absence and scores always move together', 'Deworming had no effect at all', 'The committee must be wrong, because it is not a newspaper'],
        'Two different outcomes, attendance and learning, can move differently; a claim must match the outcome that was measured.'],
        ['In one Kenyan experiment, teachers got bonuses tied to students’ scores. Scores rose on the bonus exams but not on unrelated exams. What does this show?', 'Teachers taught to the test; to know if learning improved, you need a measure the teachers could not aim at', ['Bonuses always improve learning', 'The unrelated exams were broken', 'Random experiments cannot study teachers'],
        'A measure that becomes a target can stop measuring what you care about; a second, untargeted test reveals it.']],
      xj: [['あるニュースが「ケニアで虫下しの薬が子どものテストの点を上げた」と言います。ノーベル委員会の科学的な解説（2019年）は、初期の2つの健康の取り組みは「欠席をへらしたが、テストの点は上げなかった」と書きます。いちばん慎重な読み方は？', 'その初期の研究では、学校に多くいることだけでは点は上がらなかった。ニュースは証拠よりも多くを言っている', ['ニュースが正しい。欠席と点はいつもいっしょに動くから', '虫下しにはまったく効果がなかった', '委員会がまちがい。新聞ではないから'],
        '出席と学びという2つのちがう結果は、別々に動きうる。主張は、測った結果に合っていなければならない。'],
        ['ケニアのある実験では、先生に生徒の点に結びついたボーナスを出した。ボーナスの試験では点が上がったが、関係のない試験では上がらなかった。これは何を示す？', '先生が試験に向けて教えた。学びが良くなったかを知るには、先生がねらえない物差しが要る', ['ボーナスはいつも学びを良くする', '関係のない試験がこわれていた', 'くじの実験では先生は調べられない'],
        '目標になった物差しは、本当に知りたいことを測らなくなることがある。ねらわれていない2つめの試験でそれが分かる。']],
      f: { tm: 'My habit: studying with music. For two weeks, I flip a coin each evening: heads, I study 30 minutes with music; tails, without. After each session I take the same kind of 10-question self-test on what I studied and write down my score. The coin decides, so tired days and easy topics should fall on both sides by chance. Limits: I know which condition I am in, and two weeks is short, so I will treat the result as a hint, not a proof.',
        tmj: '習慣：音楽をかけて勉強すること。2週間、毎晩コインを投げる。表なら音楽ありで30分、裏ならなしで30分。終わるたびに、勉強したことについて同じ形の10問の自己テストをして、点を書く。コインが決めるので、つかれた日やかんたんな内容は、偶然で両方に分かれるはず。限界：どちらの条件か自分で分かっているし、2週間は短い。だから結果はヒントで、証明ではない。',
        refs: ['The Royal Swedish Academy of Sciences, "Research to help the world’s poor" (popular science background, 2019)', 'The Royal Swedish Academy of Sciences, "Understanding Development and Poverty Alleviation" (scientific background, 2019)', 'Paul Glewwe, Michael Kremer and Sylvie Moulin, "Many Children Left Behind? Textbooks and Test Scores in Kenya", American Economic Journal: Applied Economics (2009)'] },
      ...RD(src('The Royal Swedish Academy of Sciences, "Research to help the world’s poor", popular science background for the 2019 Prize in Economic Sciences', 'スウェーデン王立科学アカデミー「世界の貧しい人を助ける研究」、2019年ノーベル経済学賞の一般向け解説（英語）', NB('prizes/economic-sciences/2019/popular-information/'), 23,
          'Why, according to the text, can you not simply compare schools that have more textbooks with schools that have fewer? What did targeted help for weak pupils do? What is "external validity"?', 'この文章によると、教科書の多い学校と少ない学校をただくらべてはいけないのはなぜか。弱い生徒にしぼった手助けは何をしたか。「外的妥当性」とは何か。'),
        src('The Royal Swedish Academy of Sciences, "Understanding Development and Poverty Alleviation", scientific background for the 2019 Prize in Economic Sciences, Section 1 and the start of Section 2 (to "Matching teaching better to student-learning levels")', 'スウェーデン王立科学アカデミー「開発と貧困削減を理解する」、2019年ノーベル経済学賞の科学的な解説の第1節と、第2節のはじめ（「生徒の学びの水準に教え方を合わせる」まで）（英語）', NB('uploads/2019/10/advanced-economicsciencesprize2019.pdf'), 22,
          'List the five early Kenyan experiments and one result of each. Which result surprised you most, and why? Where does the text mention James Lind (1747)?', 'ケニアの初期の5つの実験と、それぞれの結果を1つずつあげる。いちばんおどろいた結果はどれで、なぜか。ジェイムズ・リンド（1747年）はどこに出てくるか。'),
        src('The same scientific background, Section 3, "External Validity"', '同じ科学的な解説の第3節「外的妥当性」（英語）', NB('uploads/2019/10/advanced-economicsciencesprize2019.pdf'), 9,
          'Why might a result from Kenyan schools fail in Indian schools? What ways does the text give to test whether a result travels?', 'ケニアの学校での結果が、インドの学校ではうまくいかないことがあるのはなぜか。結果がほかの場所でも通じるかを確かめる方法として、何をあげているか。'),
        tb('psy', '2.2', 'Approaches to Research', '2-2-approaches-to-research', 25,
          'How do case studies, naturalistic observation, surveys and archival research differ from an experiment? What can only an experiment show?', '事例研究・自然観察・調査・記録の研究は、実験とどうちがうか。実験だけが示せるのは何か。'),
        tb('stat', '1.4', 'Experimental Design and Ethics', '1-4-experimental-design-and-ethics', 18,
          'Define explanatory variable, response variable, placebo and blinding. Why does random assignment matter, and what ethical rules limit experiments?', '説明変数・応答変数・プラセボ・盲検を説明する。無作為の割り当てはなぜ大事で、実験をしばる倫理の決まりは何か。'),
        qp('stat', 1, 'practice', 15)),
      px: [['Explain random assignment in two sentences, and say why it makes groups comparable.', 'People are put into groups by chance, like a lottery. Chance balances other differences on average, so the treatment is the main difference.', 'The key idea of the lecture.'],
        ['What did free textbooks do to average test scores in Kenya, and why?', 'They did not raise average scores; they helped mainly the strongest pupils, because many others could not yet read the books’ language.', 'Good intentions are not evidence.'],
        ['Give one question that cannot be studied by random experiment, and say why.', 'Whether growing up in a religious family changes adult health: you cannot assign people to families by lottery.', 'Limits of experiments.'],
        ['A gym says its members are healthier than non-members. Name the problem and one better design.', 'Self-selection: healthy people may join gyms. Better: randomly offer free memberships to some people and compare.', 'Who chose matters.'],
        ['What is external validity? Give an example where it could fail.', 'Whether a result holds in other places or groups; a school program that worked in rural Kenya might fail in a big city in India.', 'Results do not always travel.'],
        ['Design a fair two-week test of whether a morning walk improves your focus.', 'Flip a coin each morning to decide walk or no walk; then rate focus at 10 a.m. on the same scale and compare the two sets of days.', 'Use chance to decide, and measure the same way.']],
      pxj: [['無作為の割り当てを2文で説明し、なぜ組がくらべられるようになるかを言う。', '人をくじのように偶然で組に分ける。偶然が平均でほかのちがいをならすので、処置がおもなちがいになる。', 'この講のかなめ。'],
        ['ケニアで無料の教科書は平均点に何をしたか。なぜか。', '平均点は上がらなかった。助けたのはおもにいちばん強い生徒。ほかの多くは本のことばをまだ読めなかったから。', '善意は証拠ではない。'],
        ['くじの実験では調べられない問いを1つあげ、理由を言う。', '信仰のある家で育つと大人の健康が変わるか。人をくじで家族に割り当てられないから。', '実験の限界。'],
        ['あるジムが、会員は会員でない人より健康だと言う。問題の名前と、よりよい調べ方を1つ。', '自己選択：健康な人がジムに入るのかもしれない。よりよい方法：無料の会員権をくじで一部の人に配り、くらべる。', 'だれが選んだかが大事。'],
        ['外的妥当性とは何か。うまくいかない例を1つ。', '結果がほかの場所や人でも成り立つか。ケニアの農村で効いた学校の取り組みが、インドの大都市では効かないかもしれない。', '結果はいつも運べるとはかぎらない。'],
        ['朝の散歩で集中力が上がるかを、2週間で公平に確かめる計画を書く。', '毎朝コインで散歩するかしないかを決め、午前10時に同じ物差しで集中を点数にし、2つの日のまとまりをくらべる。', '偶然で決め、同じやり方で測る。']]
    },
    lsa4: {
      w: ['Historians cannot rerun the past, so they collect sources, ask who made each and why, and test them against each other.',
        'Two independent kinds of record, a red sky in Japan and dark spots on the Sun in China, point to the same cause, a giant solar storm.',
        'It is a long series of real measurements in one place with a standard gauge, which lets scientists see slow changes in the monsoon.',
        'Teika described a red light in the northern sky that appeared night after night and frightened him.',
        'A storm as big as that one could knock out satellites and power grids today, so planners need to know how often they come.'],
      wj: ['歴史家は過去をやり直せない。だから史料を集め、だれがなぜ作ったかを問い、たがいにくらべて確かめる。',
        '日本の赤い空と中国の太陽の黒点という、独立した2種類の記録が、同じ原因、巨大な太陽の嵐を指している。',
        '同じ場所で標準の雨量計を使った、長く続く本物の測定なので、モンスーンのゆっくりした変化が見える。',
        '定家は、北の空に赤い光が毎晩のようにあらわれ、おそろしかったと書いた。',
        '同じくらい大きな嵐が来れば、今は人工衛星や送電網がこわれうる。だから計画する人は、どれくらいの間かくで来るかを知る必要がある。'],
      x: [['Langlois and Seignobos (1898) warn: "if two statements present the same details in the same order, they must be derived from a common observation." Two chronicles describe the 1204 lights in exactly the same words. How should a historian count them?', 'Probably as one observation copied twice, not as two independent witnesses', ['As two strong witnesses, because they agree perfectly', 'As false, because chronicles always lie', 'As proof that the Sun was quiet'],
        'Perfect agreement can mean copying; independent observers almost never use the same details in the same order.'],
        ['The same authors say an agreement is "only conclusive when the agreeing statements represent observations which are independent of each other." Why is the match between Teika’s diary and Chinese sunspot records strong evidence?', 'Different observers in different countries recorded different things (lights in the sky, spots on the Sun) without copying each other', ['Because Teika was a famous poet', 'Because both were written in Chinese characters', 'Because old records are always accurate'],
        'Independence is what turns agreement into evidence.']],
      xj: [['ラングロワとセニョボス（1898年）は「2つの記述が同じ細部を同じ順番で示すなら、それは共通の1つの観察から来たにちがいない」と注意する。2つの年代記が1204年の光をまったく同じことばで書いている。歴史家はどう数えるべき？', 'たぶん2回写された1つの観察として。独立した2人の証人としてではない', ['ぴったり合うので、2人の強い証人として', '年代記はいつもうそなので、まちがいとして', '太陽が静かだった証拠として'],
        '完全な一致は写しを意味することがある。独立した観察者が同じ細部を同じ順番で書くことは、ほとんどない。'],
        ['同じ著者は、一致が「決め手になるのは、一致する記述がたがいに独立した観察であるときだけ」と書く。定家の日記と中国の黒点の記録の一致が強い証拠なのはなぜ？', 'ちがう国のちがう観察者が、たがいに写さずに、ちがうもの（空の光と太陽の黒点）を記録したから', ['定家が有名な歌人だったから', 'どちらも漢字で書かれていたから', '古い記録はいつも正確だから'],
        '独立していることが、一致を証拠に変える。']],
      f: { tm: 'A future researcher could use my phone’s photo library. The dates and places attached to each photo would show where I lived and traveled, and the photos of meals would show what students in Seoul ate in the 2020s. But the record is biased: I photograph special days, not ordinary ones, and I deleted the bad photos. A careful researcher would compare it with other sources, such as receipts or official statistics.',
        tmj: '未来の研究者は、私のスマホの写真を使えるかもしれない。写真についた日時と場所から、どこに住み、どこへ行ったかが分かり、食事の写真から2020年代のソウルの学生が何を食べたかが分かる。でも記録にはかたよりがある。ふつうの日ではなく特別な日をとり、失敗した写真は消した。慎重な研究者は、レシートや公の統計など、ほかの史料とくらべるだろう。',
        refs: ['Charles V. Langlois and Charles Seignobos, Introduction to the Study of History (1898), Book II', 'Fujiwara no Teika, Meigetsuki (diary, entries of February 1204)', 'Ryuho Kataoka and others, "Historical space weather monitoring of prolonged aurora activities in Japan and in China", Space Weather (2017)'] },
      ...RD(src('Charles V. Langlois and Charles Seignobos, Introduction to the Study of History (1898), Book II, Chapter I, "General Conditions of Historical Knowledge"', 'ラングロワとセニョボス『歴史学研究入門』（1898年）第2編第1章「歴史の知識の一般的な条件」（英語）', GB(29637), 14,
          'Why, according to the authors, is history not "a science of direct observation"? What is the difference between external and internal criticism?', '著者によると、歴史が「直接の観察の科学」でないのはなぜか。外的批判と内的批判のちがいは何か。'),
        src('Langlois and Seignobos, Book II, Chapter VIII, "The Determination of Particular Facts"', 'ラングロワとセニョボス、第2編第8章「個々の事実を確かめる」（英語）', GB(29637), 37,
          'Why is a single statement never more than probable? When does agreement between statements count as proof? What should a historian do when science and history conflict?', '1つの記述だけでは、たしからしい以上にならないのはなぜか。記述どうしの一致が証明になるのはいつか。科学と歴史がぶつかったら、歴史家はどうすべきか。'),
        tb('wh1', '1.2', 'Primary Sources', '1-2-primary-sources', 35,
          'What makes a source "primary"? List three kinds of primary source the section names, and one weakness of each.', '史料が「一次」であるのはどんなときか。この節があげる一次史料を3種類と、それぞれの弱点を1つあげる。'),
        tb('astro', '15.4', 'Space Weather', '15-4-space-weather', 20,
          'What happened in the Carrington event of 1859 and in Quebec in 1989? Why do solar storms threaten satellites and power grids?', '1859年のキャリントン・イベントと1989年のケベックで何が起きたか。太陽の嵐が人工衛星や送電網をおびやかすのはなぜか。'),
        qp('wh1', 1, 'check-your-understanding-questions', 15)),
      px: [['State the historian’s basic method in three steps.', 'Find sources; ask who made each one, when and why; compare sources against each other.', 'The method the lecture borrows.'],
        ['What did Fujiwara no Teika record in February 1204, and in which document?', 'A red light in the northern sky, night after night, in his diary, the Meigetsuki.', 'An old word turned into data.'],
        ['Why did researchers add Chinese sunspot records to Teika’s diary?', 'Independent records of dark spots on the Sun in the same weeks supported the idea of a giant solar storm.', 'Two independent sources agree.'],
        ['What is the cheugugi record, and why do climate scientists value it?', 'Rain measured with a standard gauge in Seoul from 1777 for more than 130 years; one of the oldest rain series in the world.', 'Long series show slow change.'],
        ['Name two reasons to doubt a source, using Langlois and Seignobos.', 'The author had an interest in distorting the fact; the author was not well placed to observe it.', 'Internal criticism.'],
        ['Your grandmother’s diary says a typhoon hit her town in 1959. How could you check it?', 'Compare with independent records: newspapers from that week, weather service data, or other people’s letters from the same town.', 'Look for independent agreement.']],
      pxj: [['歴史家の基本の方法を3つの手順で言う。', '史料を見つける。それぞれをだれが、いつ、なぜ作ったかを問う。史料どうしをくらべる。', 'この講が借りる方法。'],
        ['藤原定家は1204年2月に何を、どの文書に書いたか。', '北の空の赤い光が毎晩のように出たことを、日記『明月記』に。', '古いことばがデータになる。'],
        ['研究者が定家の日記に中国の黒点の記録を合わせたのはなぜか。', '同じ週の太陽の黒点という独立した記録が、巨大な太陽の嵐という考えを支えたから。', '独立した2つの史料が一致する。'],
        ['測雨器の記録とは何で、気候の科学者がなぜ大事にするか。', 'ソウルで1777年から130年以上、標準の雨量計で測った雨の記録。世界でいちばん古い雨の記録の1つ。', '長い記録がゆっくりした変化を見せる。'],
        ['ラングロワとセニョボスを使って、史料を疑う理由を2つあげる。', '書き手に事実をゆがめる利害があった。書き手が観察によい位置にいなかった。', '内的批判。'],
        ['祖母の日記に、1959年に台風が町をおそったとある。どう確かめるか。', '独立した記録とくらべる。その週の新聞、気象台のデータ、同じ町の人の手紙など。', '独立した一致をさがす。']]
    },
    lsa5: {
      w: ['The humanities study meaning, and meaning is shown by reading a work closely and backing each reading with evidence from the work and its time.',
        'A cheap new pigment and the woodblock method, which prints the same blocks many times, together made a big, low-priced edition possible.',
        'A reading must be supported by what is in the picture and by its history; a reading with no support is a guess, not an interpretation.',
        'Reception is the later life of a work: how other people, places and times saw it, copied it and used it.',
        'A French composer used the print on the cover of his score, which shows the image had reached and moved European artists.'],
      wj: ['人文学は意味を調べる。意味は、作品をていねいに読み、それぞれの読みを作品とその時代の証拠で支えることで示す。',
        '安い新しい顔料と、同じ版木で何度も刷れる木版のやり方が合わさって、大きく安い刷りが可能になった。',
        '読みは、絵の中にあるものと、その歴史で支えられていなければならない。支えのない読みは解釈ではなく当て推量。',
        '受容は作品ののちの人生。ほかの人・場所・時代がそれをどう見て、写し、使ったか。',
        'フランスの作曲家が楽譜の表紙にこの版画を使った。絵がヨーロッパの芸術家にとどき、心を動かした証拠。'],
      x: [['Woldemar von Seidlitz’s history (English edition 1910) says the Thirty-six Views of Fuji appeared "until 1829", after a print of 1823. This lecture says the wave was made around 1831. What is the most careful response?', 'Note the disagreement, treat the 1910 date as an older estimate, and check newer research and how each date was worked out', ['Trust the older book, because it is closer to Hokusai’s time', 'Trust the lecture, because it is newer, without checking', 'Decide that the date of a print can never be known'],
        'Older is not always closer to the truth, and newer is not true just because it is new; ask what evidence each date rests on.'],
        ['Seidlitz writes that the set called Thirty-six Views "gradually increased to forty-six sheets". A friend says the title proves there are exactly 36 prints. What does this show about reading a title?', 'A title is a claim made when a work was sold; the actual set can change, so check the objects, not only the name', ['The friend is right; titles never change', 'Seidlitz must be counting copies, not designs', 'Numbers in titles are always symbolic'],
        'Close reading includes reading the record of what was actually published, not only the label.']],
      xj: [['ザイドリッツの歴史（英語版1910年）は、『富嶽三十六景』が1823年の版画のあと「1829年まで」に出たと書く。この講は、波の版画は1831年ごろと言う。いちばん慎重な答えは？', 'くいちがいを書きとめ、1910年の年代を古い見積もりとしてあつかい、新しい研究とそれぞれの年がどう決められたかを確かめる', ['北斎の時代に近いので、古い本を信じる', '新しいので、確かめずに講を信じる', '版画の年はけっして分からないと決める'],
        '古いからといって真実に近いとはかぎらず、新しいからといって正しいともかぎらない。それぞれの年代がどんな証拠によるかを問う。'],
        ['ザイドリッツは、三十六景とよばれる組が「しだいに46枚にふえた」と書く。友だちは、題名が36枚ちょうどだと証明していると言う。これは題名の読み方について何を示す？', '題名は作品が売られたときの主張。実際の組は変わりうるので、名前だけでなく物そのものを確かめる', ['友だちが正しい。題名は変わらない', 'ザイドリッツは図がらではなく刷りの数を数えたにちがいない', '題名の数はいつも象徴'],
        'ていねいに読むことには、ラベルだけでなく、実際に出版されたものの記録を読むこともふくまれる。']],
      f: { tm: 'I chose the song "Arirang". Detail: the singer keeps saying the beloved who leaves "will get sore feet before ten ri", which sounds like both a curse and a wish that the person will come back. Fact about its time: the 1926 silent film Arirang, made under Japanese rule, made this version famous as a song of loss. Together they support my reading that it is a song of longing mixed with protest, not only a love song.',
        tmj: '選んだのは「アリラン」。細部：去っていく人は「十里も行けずに足が痛む」とくり返し歌われ、のろいにも、もどってきてほしいという願いにも聞こえる。時代の事実：日本の支配のもとで作られた1926年の無声映画『アリラン』が、この形を喪失の歌として有名にした。この2つで、ただの恋の歌ではなく、抵抗のまじったあこがれの歌だという私の読みが支えられる。',
        refs: ['Woldemar von Seidlitz, A History of Japanese Colour-Prints (English edition 1910), Chapter VIII, "Hokusai"', 'F. Morley Fletcher, Wood-Block Printing (1916), Chapters I–II', 'OpenStax World History Volume 2, 2.3 Exchange in East Asia'] },
      ...RD(src('Woldemar von Seidlitz, A History of Japanese Colour-Prints (English edition 1910), Chapter VIII, "Hokusai"', 'ヴォルデマール・フォン・ザイドリッツ『日本の色刷り版画の歴史』（英語版1910年）第8章「北斎」（英語）', GB(79936), 45,
          'How many names and styles did Hokusai use, and how many sketches is he said to have made? In which colors was the Thirty-six Views printed? Copy Hokusai’s own words about what he hoped to understand by the ages of 80, 90 and 100. Which of Seidlitz’s dates would you check against newer research?', '北斎はいくつの名前と画風を使い、いくつのスケッチを残したとされるか。三十六景は何色で刷られたか。80歳・90歳・100歳までに何を分かりたいと北斎が書いたかを写す。ザイドリッツの年代のうち、新しい研究と照らし合わせたいのはどれか。'),
        src('F. Morley Fletcher, Wood-Block Printing (1916), Chapter I (origins and uses) and Chapter II (how a set of blocks is printed)', 'F・モーリー・フレッチャー『木版画』（1916年）第1章（はじまりと使い道）と第2章（版木の組で刷るやり方）（英語）', GB(20195), 19,
          'How is a colour print made from a set of blocks? Why does this method make many identical copies cheap once the blocks are cut?', '版木の組から色刷りをどう作るか。版木をいったん彫れば、同じ刷りをたくさん安く作れるのはなぜか。'),
        tb('anth', '16.1', 'Anthropology of the Arts', '16-1-anthropology-of-the-arts', 24,
          'How do anthropologists define art, and why do they study the context and use of a work, not only its beauty?', '人類学者は芸術をどう定義するか。作品の美しさだけでなく、背景と使われ方を調べるのはなぜか。'),
        tb('wh2', '2.3', 'Exchange in East Asia, the opening part on Japan (to "China’s Dynastic Exchanges")', '2-3-exchange-in-east-asia', 15,
          'How did the Tokugawa shogunate control foreign trade, and which Europeans could still trade at Nagasaki? How could that trade bring a new pigment to Japan?', '徳川幕府は外国との貿易をどう管理し、長崎でまだ貿易できたヨーロッパ人はだれか。その貿易は、どうやって新しい顔料を日本にもたらしえたか。')),
      px: [['Name the three layers of interpretation used in the lecture.', 'Close reading of the work, its context (when, how and for whom it was made), and its reception (what later viewers did with it).', 'Work, time, later life.'],
        ['Give two details from close reading of the Great Wave.', 'A huge wave curling like a claw, three boats with rowers bent low, and a tiny Mount Fuji in the distance.', 'Close reading starts with what is there.'],
        ['What does Prussian blue tell us about the print’s context?', 'A synthetic pigment had recently become cheap in Japan through trade, which let the publisher print many bright copies.', 'Materials carry history.'],
        ['Why do some scholars think a Japanese viewer sees the boats pushing into the wave?', 'Japanese is read from right to left, so the eye may meet the boats first and follow them into the wave.', 'Reading habits shape seeing.'],
        ['What makes an interpretation better than another?', 'It fits more of the details and the context, and it can answer details that seem to go against it.', 'Not "anything goes".'],
        ['Write one interpretation of a famous photo you know, with one detail and one fact that support it.', 'Example: the 1968 "Earthrise" photo from Apollo 8 shows the planet small and alone (detail); it came during the Cold War (fact), so it reads as a call for unity.', 'The method in miniature.']],
      pxj: [['この講で使う解釈の3つの層をあげる。', '作品をていねいに読む、背景（いつ、どう、だれのために作られたか）、受容（のちの人がそれで何をしたか）。', '作品・時代・のちの人生。'],
        ['波の版画をていねいに読んで、細部を2つあげる。', 'つめのように巻く大波、身をかがめてこぐ3そうの舟、遠くの小さな富士山。', 'ていねいに読むことは、そこにあるものから始まる。'],
        ['プルシアンブルーは、この版画の背景について何を教えるか。', '合成の顔料が貿易で日本で安くなっていたので、版元が明るい刷りをたくさん作れた。', '材料が歴史を運ぶ。'],
        ['日本の見る人には舟が波につっこんでいくように見える、と考える学者がいるのはなぜか。', '日本語は右から左へ読むので、目がまず舟に出会い、舟を追って波へ進むかもしれないから。', '読む習慣が見え方を形づくる。'],
        ['ある解釈が別の解釈よりよいのは、どんなときか。', 'より多くの細部と背景に合い、反するように見える細部にも答えられるとき。', '「何でもあり」ではない。'],
        ['知っている有名な写真を1つ解釈し、支える細部と事実を1つずつ書く。', '例：1968年のアポロ8号の「地球の出」の写真は、小さく孤独な星を写している（細部）。冷戦のさなかだった（事実）。だから団結へのよびかけと読める。', 'この方法の小さな見本。']]
    },
    lsa6: {
      w: ['A model keeps the parts that matter for a purpose and drops the rest, which is why it is simpler than reality and still useful.',
        'Beck kept the order of stations and the connections between lines, and dropped true distances and the real twists of the tracks.',
        'The subway map is built for choosing trains, not for walking; for distance you need a model that keeps distance, such as a street map.',
        'Every model leaves something out, so none is exactly right; what matters is whether it helps with the question you have.',
        'A model can be good for one question and bad for another, so judge it by whether what it drops matters for your question.'],
      wj: ['モデルは、目的にとって大事な部分を残し、ほかを落とす。だから現実より単純でも役に立つ。',
        'ベックは駅の順番と路線のつながりを残し、本当の距離と線路の実際の曲がりを落とした。',
        '地下鉄の路線図は、電車を選ぶために作られていて、歩くためではない。距離には、距離を残すモデル、たとえば街の地図が要る。',
        'どのモデルも何かを落とすので、ぴったり正しいものはない。大事なのは、自分の問いに役立つかどうか。',
        'モデルは、ある問いにはよく、別の問いには悪いことがある。落としたものが自分の問いにとって大事かで判断する。'],
      x: [['In Lewis Carroll’s Sylvie and Bruno Concluded (1893), Mein Herr’s country makes a map "on the scale of a mile to the mile". The farmers object, so "we now use the country itself, as its own map". What is Carroll’s joke about models?', 'A model with nothing dropped is as big as reality and useless; a map is useful because it leaves things out', ['Maps should always be as detailed as possible', 'Farmers do not like science', 'Large maps are more accurate, so they are better'],
        'The joke works because usefulness comes from simplifying, the same point Box made about all models.'],
        ['Whitehead (1925) warned against "the accidental error of mistaking the abstract for the concrete", which he called the fallacy of misplaced concreteness. A shop designs every product for the "average customer" in its data and is surprised that no real customer is happy. Which error is this?', 'Misplaced concreteness: treating an abstraction, the average, as if it were a real person', ['Random assignment', 'Close reading', 'External criticism of a document'],
        'An average is a useful model of many people, but no single person is the average.']],
      xj: [['ルイス・キャロル『シルヴィーとブルーノ 完結編』（1893年）で、マイン・ヘルの国は「1マイルを1マイルで表す」地図を作る。農民が反対したので、「今は国そのものを、それ自身の地図として使っている」。モデルについてのキャロルの冗談は？', '何も落とさないモデルは現実と同じ大きさで役に立たない。地図は何かを落とすから役に立つ', ['地図はいつもできるだけくわしくすべき', '農民は科学がきらい', '大きい地図はより正確なので、よりよい'],
        'この冗談がおもしろいのは、役立つことが単純にすることから来るから。ボックスがすべてのモデルについて言ったのと同じ点。'],
        ['ホワイトヘッド（1925年）は「抽象的なものを具体的なものとまちがえる、たまたまの誤り」に注意し、それを「置きちがえられた具体性の誤り」と呼んだ。ある店がデータの「平均的な客」に合わせてすべての商品を作り、本物の客がだれも満足しないのでおどろく。これはどの誤り？', '置きちがえられた具体性：平均という抽象を、本物の人のようにあつかった', ['無作為の割り当て', 'ていねいな読み', '文書の外的批判'],
        '平均は多くの人の役に立つモデルだが、平均そのものの人は1人もいない。']],
      f: { tm: 'My model: the weather app’s icon for tomorrow, a sun behind a cloud with "30%". It drops where in the city the rain will fall, the exact hour, and how heavy it will be. For deciding whether to carry an umbrella on my commute, that is mostly fine. For planning an outdoor event at 3 p.m. in one park, it drops exactly what I need, so I should look at the hourly radar instead.',
        tmj: 'モデル：天気アプリの明日のアイコン、雲の後ろの太陽と「30%」。落としているのは、市内のどこに雨がふるか、正確な時間、強さ。通学でかさを持つかを決めるには、だいたいこれでよい。でも1つの公園での午後3時の屋外の行事を計画するには、まさに要るものを落としている。だから1時間ごとの雨雲レーダーを見るべき。',
        refs: ['Lewis Carroll, Sylvie and Bruno Concluded (1893), Chapter XI, "The Man in the Moon"', 'Alfred North Whitehead, Science and the Modern World (1925), Chapter III, "The Century of Genius"', 'George E. P. Box, "Robustness in the Strategy of Scientific Model Building" (1979)'] },
      ...RD(src('Lewis Carroll, Sylvie and Bruno Concluded (1893), Chapter XI, "The Man in the Moon"', 'ルイス・キャロル『シルヴィーとブルーノ 完結編』（1893年）第11章「月の男」（英語）', GB(48795), 18,
          'Follow Mein Herr’s map scales from six inches to the mile up to a mile to the mile. Why did the biggest map fail? What does the country do instead?', 'マイン・ヘルの地図の縮尺を、1マイルを6インチから1マイルを1マイルまでたどる。いちばん大きな地図はなぜだめだったか。国はかわりに何をするか。'),
        src('Alfred North Whitehead, Science and the Modern World (1925), Chapter III, "The Century of Genius"', 'アルフレッド・ノース・ホワイトヘッド『科学と近代世界』（1925年）第3章「天才の世紀」（英語）', GB(68611), 57,
          'What does Whitehead mean by the "fallacy of misplaced concreteness"? Which ideas of seventeenth-century science does he say were abstractions that later thinkers took as the whole of reality?', 'ホワイトヘッドの言う「置きちがえられた具体性の誤り」とは何か。17世紀の科学のどんな考えが抽象だったのに、のちの人が現実のすべてとして受け取った、と彼は言うか。'),
        tb('econ', '1.3', 'How Economists Use Theories and Models to Understand Economic Issues', '1-3-how-economists-use-theories-and-models-to-understand-economic-issues', 7,
          'What is the circular flow diagram, and what does it leave out? Why does the section compare an economic model to an architect’s model of a building?', '循環のフロー図とは何で、何を落としているか。この節が経済のモデルを、建築家の建物の模型にたとえるのはなぜか。'),
        qp('econ', 1, 'review-questions', 15), qp('econ', 1, 'critical-thinking-questions', 15)),
      px: [['Define a model in one sentence and give an example from daily life.', 'A simplified picture of something real that keeps what matters for a purpose; for example, a bus route map.', 'Simplified for a purpose.'],
        ['What did Harry Beck change in 1933, and what did the change cost?', 'He drew lines straight at right angles or 45 degrees with evenly spaced stations; the cost was that distances became wrong.', 'Clarity traded for accuracy.'],
        ['Explain "all models are wrong, but some are useful" with the subway map.', 'The map is wrong about distance but useful for choosing trains and transfers.', 'Wrong and useful at once.'],
        ['Name three questions to ask about any model.', 'What did it keep? What did it drop? Does what it dropped matter for my question?', 'The lecture’s test.'],
        ['Why might a rider take a slower route because of the map?', 'Riders choose by how routes look on the map, and the map hides true distances and walking links.', 'Models change behavior.'],
        ['A school ranks students only by test scores. What does this model drop, and when does that matter?', 'It drops creativity, effort and growth; this matters when deciding who will do well in a job or a research project.', 'Judge by purpose.']],
      pxj: [['モデルを1文で定義し、毎日の例を1つ。', '目的にとって大事なものを残した、本物の単純な絵。たとえばバスの路線図。', '目的のために単純にする。'],
        ['ハリー・ベックは1933年に何を変え、その代わりに何を失ったか。', '線を直角か45度のまっすぐにし、駅を同じ間かくにならべた。失ったのは正しい距離。', 'わかりやすさと正確さの取りかえ。'],
        ['「すべてのモデルはまちがっているが、役に立つものもある」を路線図で説明する。', '路線図は距離ではまちがっているが、電車と乗りかえを選ぶには役に立つ。', 'まちがいで、役に立つ。'],
        ['どんなモデルにも問うべき3つの問いをあげる。', '何を残したか。何を落としたか。落としたものは自分の問いにとって大事か。', 'この講の確かめ方。'],
        ['路線図のせいで、乗客が遅い道を選ぶことがあるのはなぜか。', '乗客は地図の見た目で道を選び、地図は本当の距離と歩いて行けるつながりをかくすから。', 'モデルが行動を変える。'],
        ['ある学校が、生徒をテストの点だけで順位づけする。このモデルは何を落とし、それはいつ大事になるか。', '創造性・努力・伸びを落とす。だれが仕事や研究でうまくやるかを決めるときに大事になる。', '目的で判断する。']]
    },
    lsa7: {
      w: ['Quantitative research counts and measures many cases, so it can say how common something is and how things change together.',
        'Ordinary volunteers wrote about their own days and observers recorded small details of everyday life that surveys usually miss.',
        'The survey already says how many; the open question now is why, and interviews let workers explain their reasons in their own words.',
        'Qualitative research listens and watches closely, so it shows meanings and processes: what something means to people and how it happens.',
        'Combining a large survey (numbers) with a smaller set of interviews (stories) is what researchers call mixed methods.'],
      wj: ['量的研究は多くの例を数えて測るので、何かがどれくらいよくあるか、物事がどういっしょに変わるかを言える。',
        'ふつうのボランティアが自分の日々を書き、観察者が、調査がふつう見のがす毎日の小さな細部を記録した。',
        '調査はもう「何人」を示している。いま開いている問いは「なぜ」で、聞きとりなら働く人が自分のことばで理由を話せる。',
        '質的研究はよく聞き、よく見るので、意味と過程を示す。人にとって何を意味し、どう起こるか。',
        '大きな調査（数）と小さな聞きとり（話）を合わせることを、研究者は混合研究法と呼ぶ。'],
      x: [['Henry Mayhew (1851) estimated that London had about 30,000 costermongers (street sellers of fruit, vegetables and fish), while the 1841 census listed only 2,045 "hawkers, hucksters, and pedlars". What is the best lesson?', 'A count depends on its categories and on who gets counted; official numbers can miss whole groups, and close observation can show what was missed', ['The census is always right, so Mayhew must be wrong', 'Mayhew’s number proves that counting is useless', 'Street sellers did not exist before 1851'],
        'Numbers are only as good as the categories behind them; qualitative knowledge of the street showed the census categories were too narrow.'],
        ['Mayhew interviewed an eight-year-old watercress seller who asked, about the parks, "where are they?" What can this kind of evidence show that his count of 30,000 cannot?', 'What street life meant to one child, in her own words: work, cold, no play; but not how many children lived like her', ['The exact number of child sellers in London', 'That every child in London sold watercress', 'Nothing, because one person is not evidence'],
        'One voice shows meaning and process; numbers show how common. Each needs the other.']],
      xj: [['ヘンリー・メイヒュー（1851年）は、ロンドンには約3万人の呼び売り商人（果物・野菜・魚を売る人）がいると見積もった。1841年の国勢調査は「行商人・小商人・物売り」を2,045人としか数えていない。いちばんよい教訓は？', '数は分類と、だれを数えるかで決まる。公の数がまるごと1つの集団を見のがすことがあり、近くで見る観察が見のがしを示せる', ['国勢調査はいつも正しいので、メイヒューがまちがい', 'メイヒューの数は、数えることが役に立たない証明', '1851年より前に呼び売りはいなかった'],
        '数は、その後ろの分類と同じだけしかよくない。通りを質的に知っていたので、国勢調査の分類がせますぎると分かった。'],
        ['メイヒューは、8歳のクレソン売りの少女に話を聞いた。少女は公園について「それ、どこにあるの？」とたずねた。この種の証拠が示せて、3万人という数が示せないのは何？', '通りの暮らしが1人の子どもにとって何を意味したかを、本人のことばで（仕事・寒さ・遊びがないこと）。ただし、同じような子どもが何人いたかは示せない', ['ロンドンの子どもの物売りの正確な数', 'ロンドンの子どもはみなクレソンを売っていた', '何も示せない。1人は証拠ではないから'],
        '1人の声は意味と過程を示し、数はどれくらいよくあるかを示す。どちらも相手を必要とする。']],
      f: { tm: 'For one week I wrote three lines each night about my phone use. The diary showed why: I picked up the phone most when I was bored on the bus or avoiding a hard assignment. Then I counted: from my screen-time records, I averaged 4 hours 10 minutes a day, and 62 pickups, with the most on Wednesday, the day of my hardest class. The numbers showed how much; the diary showed why. Together they suggest a plan: keep the phone in my bag during homework, not just "use it less".',
        tmj: '1週間、毎晩スマホの使い方を3行書いた。日記からは理由が分かった。バスでたいくつなときと、むずかしい課題をさけたいときに、いちばん手に取っていた。次に数えた。使用時間の記録では、1日平均4時間10分、手に取ったのは62回で、いちばん多いのは、いちばん大変な授業のある水曜。数は「どれだけ」を、日記は「なぜ」を示した。合わせると、ただ「へらす」のではなく、宿題の間はスマホをかばんに入れる、という計画になる。',
        refs: ['Henry Mayhew, London Labour and the London Poor, Vol. 1 (1851)', 'Tom Harrisson, Charles Madge and Humphrey Jennings, the Mass-Observation project (from 1937)', 'OpenStax Introduction to Sociology 3e, 2.2 Research Methods'] },
      ...RD(src('Henry Mayhew, London Labour and the London Poor, Vol. 1 (1851), "Of the Number of Costermongers and Other Street-Folk"', 'ヘンリー・メイヒュー『ロンドンの労働とロンドンの貧民』第1巻（1851年）「呼び売り商人とほかの通りの人の数について」（英語）', GB(55998), 16,
          'How did Mayhew arrive at about 30,000? Which sources did he combine, and why did he reject the census figure?', 'メイヒューはどうやって約3万人にたどりついたか。どんな情報を合わせ、なぜ国勢調査の数をしりぞけたか。'),
        src('Mayhew, London Labour and the London Poor, Vol. 1, "Watercress Girl"', 'メイヒュー『ロンドンの労働とロンドンの貧民』第1巻「クレソン売りの少女」（英語）', GB(55998), 19,
          'How did Mayhew first try to talk with the girl, and why did he change? List three facts about her day. What does Mayhew add as his own comment, and how can you tell it apart from her words?', 'メイヒューははじめ少女とどう話そうとし、なぜ変えたか。少女の1日について事実を3つ。メイヒューは自分の感想として何を足しているか。少女のことばとどう見分けるか。'),
        tb('soc', '2.2', 'Research Methods', '2-2-research-methods', 37,
          'Compare surveys, field research, experiments and secondary data analysis: what does each do well and badly? Where does participant observation fit?', '調査・フィールド研究・実験・二次データの分析をくらべる。それぞれの得意と苦手は何か。参与観察はどこに入るか。'),
        tb('anth', '2.5', 'Quantitative and Qualitative Analysis', '2-5-quantitative-and-qualitative-analysis', 6,
          'How do anthropologists combine quantitative data (such as survey results) with qualitative data (such as observations)? Why does the section call a map a model?', '人類学者は、量のデータ（調査の結果など）と質のデータ（観察など）をどう合わせるか。この節が地図をモデルと呼ぶのはなぜか。'),
        qp('soc', 2, 'section-quiz', 15), qp('anth', 2, 'critical-thinking-questions', 15)),
      px: [['Contrast quantitative and qualitative research in two sentences.', 'Quantitative research counts many cases to show how common something is. Qualitative research listens and watches to show what it means and how it happens.', 'How many versus why and how.'],
        ['What was Mass-Observation, and why did it start in 1937?', 'A project where volunteers wrote diaries and observers recorded daily life, because its founders felt newspapers and politicians did not know how ordinary people lived.', 'Listening to ordinary lives.'],
        ['Give one question that needs numbers and one that needs interviews about the same topic.', 'How many students in Korea work part-time (numbers); why students choose night shifts over day jobs (interviews).', 'Same topic, two questions.'],
        ['What are mixed methods? Give a small example.', 'Using both numbers and stories in one study; a survey of 500 students, then 20 interviews with some of them.', 'Each covers the other’s gap.'],
        ['Why can a single moving story mislead?', 'It may be unusual; without numbers we cannot tell whether it is common.', 'Stories need counting.'],
        ['Why can a big table of numbers mislead?', 'It can show that something is rising but not why, and its categories may miss groups.', 'Numbers need stories.']],
      pxj: [['量的研究と質的研究を2文でくらべる。', '量的研究は多くの例を数えて、どれくらいよくあるかを示す。質的研究はよく聞き、よく見て、何を意味し、どう起こるかを示す。', '「何人」と「なぜ・どう」。'],
        ['マス・オブザベーションとは何で、なぜ1937年に始まったか。', 'ボランティアが日記を書き、観察者が毎日の暮らしを記録した計画。新聞や政治家がふつうの人の暮らしを知らない、と始めた人たちが感じたから。', 'ふつうの暮らしに耳をかたむける。'],
        ['同じテーマについて、数が要る問いと聞きとりが要る問いを1つずつ。', '韓国でアルバイトをする学生は何人か（数）。学生が昼の仕事より夜の仕事を選ぶのはなぜか（聞きとり）。', '同じテーマに2つの問い。'],
        ['混合研究法とは何か。小さな例を1つ。', '1つの研究で数と話の両方を使うこと。学生500人の調査のあと、その一部の20人に聞きとりをする。', 'たがいのすき間をうめる。'],
        ['心を動かす1つの話が、まちがいのもとになりうるのはなぜか。', 'めずらしい例かもしれない。数がなければ、よくあることか分からない。', '話には数が要る。'],
        ['大きな数の表が、まちがいのもとになりうるのはなぜか。', 'ふえていることは示せても、なぜかは示せない。分類がある集団を見のがすこともある。', '数には話が要る。']]
    },
    lsa8: {
      w: ['Each field is trained to see certain kinds of cause: politics, money, war, climate or disease; so each finds its own explanation.',
        'Natural scientists added new kinds of data: ice cores and tree rings for climate, and ancient DNA that proves the plague really spread.',
        'Many causes likely worked together, and the real task is to weigh them and see how they connect.',
        null,
        'Emperors mixed in cheaper metals to pay for armies and costs, so each coin held less silver and prices rose.'],
      wj: ['分野ごとに、見えるように訓練された原因の種類がある。政治・お金・戦争・気候・病気。だからそれぞれが自分の説明を見つける。',
        '自然科学者は新しい種類のデータを足した。気候には氷床コアと年輪、疫病が本当に広がった証拠には古いDNA。',
        'おそらく多くの原因がいっしょにはたらいた。本当の仕事は、それらを比べて重みをつけ、どうつながるかを見ること。',
        null,
        '皇帝は軍隊などの費用をはらうため安い金属をまぜたので、1枚の硬貨の銀がへり、物の値段が上がった。'],
      r: { 3: ['A classmate says: "Demandt found 210 explanations for the fall of Rome, so historians know nothing about why it fell." What is the best reply?', 'A long list is a starting point; the work is to judge which causes mattered most and how they connect', ['The classmate is right; history cannot know anything', 'Pick the explanation with the most famous author', 'Keep only the newest explanation, because it is newest'],
        'Many proposed causes come from many fields looking at one event; weighing and connecting them is how knowledge grows.'] },
      rj: { 3: ['友だちが「デマントはローマ滅亡の説明を210も見つけた。だから歴史家は、なぜほろびたか何も分かっていない」と言います。いちばんよい答えは？', '長いリストは出発点。仕事は、どの原因がいちばん大事で、どうつながるかを判断すること', ['友だちが正しい。歴史には何も分からない', 'いちばん有名な著者の説明を選ぶ', 'いちばん新しい説明だけを残す。新しいから'],
        '多くの原因の案は、1つの出来事を多くの分野が見ることから出てくる。比べてつなぐことで知識は育つ。'] },
      x: [['Edward Gibbon (1781) wrote that the decline of Rome was "the natural and inevitable effect of immoderate greatness" and that "instead of inquiring why the Roman empire was destroyed, we should rather be surprised that it had subsisted so long." How does this change the question?', 'It asks why the empire lasted so long, and points to its very size as a cause of its weakness', ['It proves that Rome never fell', 'It says only one emperor caused the fall', 'It says climate was the only cause'],
        'Turning a question around ("why did it last?") is a useful move in any field; Gibbon also proposes overextension as a cause.'],
        ['This lecture dates the great plague to 541. The Gutenberg edition of Procopius puts "[542 A.D.]" beside his account, and Procopius says the disease "started from the Egyptians who dwell in Pelusium". What is the most likely explanation?', 'The plague began in Egypt in 541 and reached Constantinople in 542; the two dates mark different places, and the bracketed date was added by the editor', ['One of the dates must be a lie', 'Procopius invented the plague', 'Plagues cannot be dated at all'],
        'Before calling dates a contradiction, ask what each date marks and who wrote it.']],
      xj: [['エドワード・ギボン（1781年）は、ローマの衰退は「度をこえた大きさの、自然でさけられない結果」であり、「ローマ帝国がなぜほろぼされたかを問うより、むしろあれほど長く続いたことにおどろくべきだ」と書いた。これは問いをどう変える？', '帝国がなぜそんなに長く続いたかを問い、その大きさそのものを弱さの原因として指している', ['ローマがほろびなかったことを証明する', '1人の皇帝だけが滅亡の原因だと言う', '気候だけが原因だと言う'],
        '問いを逆にする（「なぜ続いた？」）のは、どの分野でも役に立つ手。ギボンは広がりすぎを原因として出している。'],
        ['この講は大疫病を541年とする。グーテンベルク版のプロコピオスは記述の横に「[542 A.D.]」とつけ、プロコピオスは病気が「ペルシウムに住むエジプト人から始まった」と書く。いちばんありそうな説明は？', '疫病は541年にエジプトで始まり、542年にコンスタンティノープルにとどいた。2つの年はちがう場所を指し、かっこの年は編集者が足した', ['どちらかの年はうそにちがいない', 'プロコピオスが疫病を作り話にした', '疫病の年はまったく決められない'],
        '年がくいちがうと言う前に、それぞれの年が何を指し、だれが書いたかを問う。']],
      f: { tm: 'Event: a popular café chain in my city closed half its shops in one year. Economics: rents rose and a cheaper rival opened nearby (most important, because costs and prices decide survival). Psychology: young customers moved to cafés that look good in photos (second). Management studies: the chain expanded too fast without training staff (third, but it made the other two hurt more). The causes connect: fast growth left the chain weak just when rents and tastes changed.',
        tmj: '出来事：私の町の人気カフェのチェーンが、1年で店の半分を閉じた。経済学：家賃が上がり、近くに安いライバルができた（いちばん大事。費用と値段が生き残りを決めるから）。心理学：若い客が写真うけするカフェに移った（2番め）。経営学：店員を育てないまま急に広げすぎた（3番め。でもほかの2つの痛みを大きくした）。原因はつながっている。急な拡大で弱っていたちょうどそのときに、家賃と好みが変わった。',
        refs: ['Edward Gibbon, The History of the Decline and Fall of the Roman Empire (1776–1789), "General Observations on the Fall of the Roman Empire in the West"', 'Procopius, History of the Wars, Book II, Chapters XXII–XXIII (the plague)', 'Alexander Demandt, Der Fall Roms (1984)', 'Kyle Harper, The Fate of Rome: Climate, Disease, and the End of an Empire (2017)'] },
      ...RD(src('Edward Gibbon, The History of the Decline and Fall of the Roman Empire, "General Observations on the Fall of the Roman Empire in the West" (end of Chapter XXXVIII)', 'エドワード・ギボン『ローマ帝国衰亡史』「西ローマ帝国の滅亡についての一般的な考察」（第38章の終わり）（英語）', GB(733), 36,
          'List the causes Gibbon gives (size, the army, the move of the capital, religion and the barbarians). Which would historians today accept, and which would they question? What does he say about whether Europe could fall the same way?', 'ギボンがあげる原因（大きさ・軍隊・都の移動・宗教・蛮族）を書き出す。今の歴史家なら、どれを受け入れ、どれを疑うか。ヨーロッパが同じようにほろびうるかについて、彼は何と言うか。'),
        src('Procopius, History of the Wars, Book II (The Persian War), Chapters XXII–XXIII (the plague of the 540s), translated by H. B. Dewing', 'プロコピオス『戦史』第2巻（ペルシア戦争）第22〜23章（540年代の疫病）、H・B・デューイング訳（英語）', GB(16764), 26,
          'Where did the plague start, according to Procopius, and how long did it last in Byzantium? How many people died each day at its height? Why does Procopius refuse to give a cause?', 'プロコピオスによると、疫病はどこで始まり、ビザンティウムでどれくらい続いたか。いちばんひどいとき、1日に何人死んだか。プロコピオスが原因を言おうとしないのはなぜか。'),
        tb('wh1', '1.3', 'Causation and Interpretation in History', '1-3-causation-and-interpretation-in-history', 21,
          'How do historians decide which causes mattered most? Why do their interpretations change over time? Give the section’s example from the 1960s and 1970s.', '歴史家は、どの原因がいちばん大事だったかをどう決めるか。解釈が時代とともに変わるのはなぜか。この節の1960〜70年代の例をあげる。'),
        tb('wh1', '13.1', 'The Post-Roman West in the Early Middle Ages', '13-1-the-post-roman-west-in-the-early-middle-ages', 46,
          'What happened in the West after 476? Find two pieces of evidence for continuity and two for collapse.', '476年のあと西方で何が起きたか。続いたことの証拠を2つ、くずれたことの証拠を2つ見つける。')),
      px: [['Why do different fields give different explanations for the fall of Rome?', 'Each field looks for the kinds of causes it knows how to see: politics, money, war, climate or disease.', 'Lenses shape findings.'],
        ['Give the economic historians’ evidence in one sentence.', 'The silver in the denarius fell from nearly pure to only a few percent, and prices rose.', 'Money as evidence.'],
        ['What did natural scientists add to the debate?', 'Ice cores and tree rings showing a colder, less stable climate, and ancient DNA proving that pandemics really happened.', 'New kinds of evidence.'],
        ['What did Procopius report about deaths at the height of the plague in Byzantium?', 'Five thousand a day, then ten thousand and more.', 'A witness with numbers.'],
        ['Why is "several causes worked together" not a weak answer?', 'Because the work then is to weigh which mattered most and how they connect, which is harder and more honest than choosing one.', 'Weighing is the task.'],
        ['Rank three causes for the fall of Rome and explain your top choice.', 'For example: 1. civil wars and weak government, 2. disease and climate, 3. border pressure; first, because weak government made every other shock harder to survive.', 'Practice judging.']],
      pxj: [['ローマ滅亡について、分野によって説明がちがうのはなぜか。', '分野ごとに、見えるように訓練された原因の種類（政治・お金・戦争・気候・病気）をさがすから。', 'レンズが発見を形づくる。'],
        ['経済史家の証拠を1文で。', 'デナリウス銀貨の銀は、ほぼ純銀からわずか数％までへり、物の値段が上がった。', '証拠としてのお金。'],
        ['自然科学者は議論に何を足したか。', 'より寒く不安定な気候を示す氷床コアと年輪、疫病が本当にあったことを証明する古いDNA。', '新しい種類の証拠。'],
        ['ビザンティウムの疫病のいちばんひどいときの死者について、プロコピオスは何と書いたか。', '1日に5千人、そのあと1万人、さらにそれ以上。', '数を持つ証人。'],
        ['「いくつもの原因がいっしょにはたらいた」が弱い答えではないのはなぜか。', 'そのあと、どれがいちばん大事で、どうつながるかを比べる仕事が来るから。1つを選ぶより、むずかしく正直。', '比べることが仕事。'],
        ['ローマ滅亡の原因を3つ順位づけし、1位の理由を書く。', '例：1. 内乱と弱い政府、2. 病気と気候、3. 国境の圧力。1位は、弱い政府がほかのどの打撃も乗りこえにくくしたから。', '判断の練習。']]
    },
    lsa9: {
      w: ['The stream is almost dry outside the rainy season, so the city pumps in water every day to keep it flowing.',
        'Measurements showed the air along the stream was several degrees cooler on hot days than on nearby streets.',
        'A road-to-park change affects building, nature, money and the people who work there, so each of those groups sees costs and benefits the others miss.',
        'Many drivers switched to buses and the subway, so traffic adjusted instead of collapsing as feared.',
        'Sociologists study who gains and who loses in a society, and the small shops and street vendors who were moved away paid a large share of the cost.'],
      wj: ['この川は雨の季節のほかはほとんど水がないので、市が毎日水をポンプで入れて流している。',
        '測ると、暑い日には、川ぞいの空気が近くの通りより数度すずしかった。',
        '道路を公園にかえると、建物・自然・お金・そこで働く人に影響する。どの集団にも、ほかの集団が見のがす費用と利益が見える。',
        '多くの運転手がバスと地下鉄に切りかえたので、交通はおそれたような大混乱ではなく、調整された。',
        '社会学は、社会のなかでだれが得をし、だれが損をするかを調べる。移された小さな店と露店商が、費用の大きな部分をはらった。'],
      x: [['Ebenezer Howard (1898) proposed that a new town should own its land, so that the rise in land value created by the whole community returns to the community as "rate-rent". The Landscape Architecture Foundation reports that land within 50 meters of Cheonggyecheon rose 30–50% in price. What question would Howard ask?', 'Who captures the gain: private landowners, or the public who paid for the project, and what happens to tenants who face higher rents?', ['How deep the stream is', 'Whether the bridges are made of stone', 'How many fish species returned'],
        'A rise in land value is a benefit for owners and a cost for renters; who keeps it is a question of economics, law and fairness.'],
        ['The case study above comes from the Landscape Architecture Foundation’s "Landscape Performance Series", which collects measured benefits of landscape projects. What should a careful reader keep in mind?', 'The publisher exists to show the value of landscape design, so check what the report leaves out, such as displaced vendors, and compare it with independent studies', ['Nothing, because the numbers are measured', 'Reject it completely, because every organization is biased', 'Trust it only if it agrees with the lecture'],
        'Asking who wrote a source and why is the historian’s method; it applies to today’s reports too, without throwing them away.']],
      xj: [['エベネザー・ハワード（1898年）は、新しい町が自分の土地を持ち、町全体が生んだ地価の上がりが「レイト・レント」として町に返る仕組みを考えた。ランドスケープ・アーキテクチャー財団は、清渓川から50メートル以内の地価が30〜50%上がったと報告する。ハワードならどんな問いを出す？', 'その得をだれが取るのか。民間の地主か、事業の費用をはらった市民か。家賃が上がる借り手はどうなるのか', ['川の深さはどれくらいか', '橋は石でできているか', '魚の種類はいくつもどったか'],
        '地価の上がりは、持ち主には利益、借り手には費用。だれが手にするかは、経済学・法学・公平さの問い。'],
        ['上の報告は、ランドスケープ・アーキテクチャー財団の「ランドスケープ・パフォーマンス・シリーズ」のもので、景観の事業の測った利益を集めている。慎重な読み手は何を心にとめるべき？', '出した団体は景観設計の価値を示すためにあるので、移された露店商など報告が落としているものを確かめ、独立した研究とくらべる', ['何もない。数字は測ったものだから', 'すべての団体はかたよっているので、まるごとしりぞける', '講と合っているときだけ信じる'],
        'だれがなぜ書いたかを問うのは歴史家の方法で、今日の報告にも使える。報告を捨てずに。']],
      f: { tm: 'Change: a big apartment complex was built where an old market stood in my neighborhood. Gained: young families who could buy the new apartments, and nearby cafés with more customers. Lost: the older market vendors, who could not pay the new rents and moved away. Mixed: older residents, who got a cleaner street but lost a place to meet. The city’s statistics show more residents, but only talking to the vendors shows what was lost.',
        tmj: '変化：近所の古い市場のあった所に、大きなマンション群ができた。得をした人：新しいマンションを買えた若い家族と、客がふえた近くのカフェ。損をした人：新しい家賃をはらえず移った、市場の年配の店主たち。両方：前からの住民。通りはきれいになったが、会う場所を失った。市の統計は住民がふえたことを示すが、失ったものは店主に話を聞いてはじめて分かる。',
        refs: ['Landscape Architecture Foundation, Landscape Performance Series, "Cheonggyecheon Stream Restoration Project"', 'Ebenezer Howard, Garden Cities of To-morrow (1902; first published as To-morrow, 1898)', 'OpenStax Introduction to Sociology 3e, 20.2 Urbanization'] },
      ...RD(src('Landscape Architecture Foundation, Landscape Performance Series, "Cheonggyecheon Stream Restoration Project" (case study brief)', 'ランドスケープ・アーキテクチャー財団「ランドスケープ・パフォーマンス・シリーズ」の「清渓川復元事業」（事例の報告）（英語）', 'https://www.landscapeperformance.org/case-study-briefs/cheonggyecheon-stream-restoration', 14,
          'List the environmental, social and economic benefits the brief reports, with their numbers. How cool was the stream compared with which road? What problems for disabled users does the brief admit, and what was done?', 'この報告があげる環境・社会・経済の利益を、数字といっしょに書き出す。川は、どの道とくらべて何度すずしかったか。障害のある人にとっての問題として何を認め、何がされたか。'),
        src('Ebenezer Howard, Garden Cities of To-morrow (1902), Chapter I, "The Town-Country Magnet", and Chapter II, "The Revenue of Garden City"', 'エベネザー・ハワード『明日の田園都市』（1902年）第1章「町と田舎の磁石」と第2章「田園都市の収入」（英語）', GB(46134), 41,
          'What are Howard’s three "magnets", and what does each offer and lack? How does his town raise its revenue, and why does he think rising land values should go to the community?', 'ハワードの3つの「磁石」とは何で、それぞれ何があり、何が足りないか。彼の町はどうやって収入を得るか。地価の上がりを町のものにすべきだと考えるのはなぜか。'),
        tb('soc', '20.2', 'Urbanization', '20-2-urbanization', 15,
          'What is gentrification, and who gains and loses from it? How does the section explain the growth of suburbs?', 'ジェントリフィケーションとは何で、だれが得をし、だれが損をするか。この節は郊外の広がりをどう説明するか。'),
        tb('soc', '20.3', 'The Environment and Society', '20-3-the-environment-and-society', 30,
          'What is environmental racism? Give one example from the section of who bears environmental costs.', '環境人種差別とは何か。環境の費用をだれが負うかについて、この節の例を1つ。'),
        qp('soc', 20, 'short-answer', 15)),
      px: [['Give three facts about the Cheonggyecheon project: when the highway came down, when the stream opened and how long it is.', 'Demolition began in 2003, the stream opened in 2005, and it is about 5.8 km long.', 'Basic facts first.'],
        ['Name two benefits and two costs of the project, from different fields.', 'Benefits: cooler air (environmental science), higher land prices for owners (economics). Costs: daily pumping of water (engineering), displaced small shops and vendors (sociology).', 'Each field sees different things.'],
        ['Why did traffic not collapse after the highway was removed?', 'Some drivers switched to buses and the subway, and the city added bus lines and discouraged car use in the center.', 'People adapt.'],
        ['Why do historians criticize the project?', 'The old stone bridges were rebuilt in new places, which changed their historical meaning.', 'Heritage is another lens.'],
        ['What does "Is it a success?" depend on, according to the lecture?', 'On whose question you ask: engineers, residents, vendors, historians and the city answer differently.', 'Success is plural.'],
        ['List five groups a city should consult before turning a road into a park.', 'Engineers, environmental scientists, economists, nearby shop owners and residents (including disabled users).', 'Ask before building.']],
      pxj: [['清渓川の事業について事実を3つ：高速道路はいつ取りこわされ、川はいつ開き、長さはどれくらいか。', '取りこわしは2003年に始まり、川は2005年に開き、長さは約5.8km。', 'まず基本の事実。'],
        ['ちがう分野から、利益を2つと費用を2つあげる。', '利益：すずしい空気（環境科学）、持ち主にとって地価が上がった（経済学）。費用：毎日の水のくみ上げ（工学）、移された小さな店と露店商（社会学）。', '分野ごとに見えるものがちがう。'],
        ['高速道路を取りこわしても、交通が大混乱にならなかったのはなぜか。', '一部の運転手がバスと地下鉄に切りかえ、市がバス路線を足し、都心での車の利用をへらしたから。', '人は合わせる。'],
        ['歴史家がこの事業を批判するのはなぜか。', '古い石の橋が新しい場所に建てなおされ、歴史的な意味が変わったから。', '文化財というもう1つの目。'],
        ['この講によると、「成功か？」の答えは何によるか。', 'だれの問いを聞くかによる。技術者・住民・露店商・歴史家・市で答えがちがう。', '成功は1つではない。'],
        ['道路を公園にかえる前に、市が話を聞くべき集団を5つあげる。', '技術者、環境の科学者、経済学者、近くの店主、住民（障害のある人をふくむ）。', '作る前に聞く。']]
    },
    lsa10: {
      w: ['Music appeared in every society studied, often for the same jobs: soothing babies, dancing, healing and love.',
        'Dopamine was released at the best moments of a favorite song and also just before them, while listeners were waiting for the peak.',
        'Hearing a song again makes it familiar, and we tend to like what is familiar, a finding from psychology.',
        'Listeners could tell a lullaby from a dance song even in a language they did not know, which suggests song forms are shared across cultures.',
        'Before recordings, music existed only when someone performed it nearby, so people heard far fewer songs.'],
      wj: ['調べたどの社会にも音楽があり、よく同じ仕事に使われていた。赤ちゃんをあやす、おどる、いやす、恋。',
        'ドーパミンは、好きな曲のいちばんよいところと、その少し前、山場を待っている間にも出ていた。',
        '曲をくり返し聞くとなじみになり、人はなじみのものを好きになりやすい。心理学の発見。',
        '知らないことばの歌でも、子守歌とおどりの歌を聞き分けられた。歌の形が文化をこえて共通だということを示す。',
        '録音の前は、だれかが近くで演奏するときしか音楽はなかったので、聞く曲はずっと少なかった。'],
      x: [['In The Descent of Man, Darwin concluded that "musical notes and rhythm were first acquired ... for the sake of charming the opposite sex"; Spencer (1857, 1890) held that music grew from the cadences of emotional speech of all kinds. Which evidence would best help decide between them?', 'What songs are used for across many societies: if songs serve babies, healing and dance as well as love, a love-only origin is weakened', ['Which of the two men was more famous', 'Whether people like music today', 'How much a concert ticket costs'],
        'A claim about origins can be tested against what music does everywhere; Mehr’s study of 315 societies is that kind of evidence.'],
        ['In Spencer’s 1890 reply he says Darwin gave "no reason why the effects of the feelings at large should be ignored, and the effects of one particular feeling alone recognized". What kind of criticism is this?', 'Darwin picked one cause out of many without showing why the others do not count', ['Darwin’s facts were all false', 'Darwin wrote too much', 'Music cannot be studied by science'],
        'Choosing one cause needs evidence against the rivals; this is the same weighing of causes as in the lecture on Rome.']],
      xj: [['ダーウィンは『人間の由来』で「音の高さとリズムは…はじめ異性をひきつけるために身についた」と結論した。スペンサー（1857年・1890年）は、音楽はあらゆる感情のこもった話し声の抑揚から育ったと考えた。2人のどちらが正しいかを決めるのにいちばん役立つ証拠は？', '多くの社会で歌が何に使われているか。歌が恋だけでなく赤ちゃん・いやし・おどりにも使われるなら、恋だけが起源という説は弱まる', ['2人のうちどちらが有名だったか', '今の人が音楽を好きかどうか', 'コンサートの切符がいくらか'],
        '起源についての主張は、どこでも音楽が何をしているかで確かめられる。315の社会を調べたメアの研究はその種の証拠。'],
        ['1890年の反論でスペンサーは、ダーウィンは「感情全体の影響を無視し、1つの特別な感情の影響だけを認める理由を何も示していない」と書く。これはどんな批判？', 'ダーウィンは多くの原因から1つを選んだが、ほかが数に入らないわけを示していない', ['ダーウィンの事実はすべてまちがい', 'ダーウィンは書きすぎた', '音楽は科学では調べられない'],
        '1つの原因を選ぶには、ほかの候補に反する証拠が要る。ローマの講と同じ、原因の重みづけ。']],
      f: { tm: 'My song: "Spring Day" by BTS. Biology: like other songs about missing someone, its slow tempo and rising chorus may work like a lullaby, calming and bonding listeners. Psychology: I liked it more after many listens, and the chorus I wait for gives me chills, which fits the dopamine-before-the-peak finding. History: I can replay it on my phone any time; before the phonograph (1877) a song could only be heard when someone performed it nearby.',
        tmj: '選んだ曲：BTS「Spring Day」。生物学：会いたい人を思う歌として、ゆっくりした速さと上がっていくサビが子守歌のようにはたらき、聞く人を落ち着かせ、つなげるのかもしれない。心理学：何度も聞いたあとのほうが好きになり、待っているサビでぞくっとする。山場の前のドーパミンの発見に合う。歴史：私はスマホでいつでもくり返し聞ける。蓄音機（1877年）の前は、だれかが近くで演奏するときしか歌は聞けなかった。',
        refs: ['Charles Darwin, The Descent of Man (1871; 2nd ed. 1874), Chapter XIX, "Voice and Musical Powers"', 'Herbert Spencer, "The Origin and Function of Music" (1857) and its Postscript (1890)', 'Samuel A. Mehr and others, "Universality and diversity in human song", Science (2019)'] },
      ...RD(src('Charles Darwin, The Descent of Man (2nd ed. 1874), Chapter XIX, the section "Voice and Musical Powers"', 'チャールズ・ダーウィン『人間の由来』（第2版1874年）第19章の「声と音楽の力」の節（英語）', GB(2300), 29,
          'Which animals does Darwin use as evidence that music is old? What is his conclusion about the origin of music, and whose opposite view does he mention?', 'ダーウィンは、音楽が古いことの証拠としてどんな動物を使うか。音楽の起源について何と結論し、だれの反対の考えにふれているか。'),
        src('Herbert Spencer, "The Origin and Function of Music" (1857), in Essays: Scientific, Political, and Speculative, Vol. II: the opening section, and the Postscript (1890) up to the reply to Edmund Gurney', 'ハーバート・スペンサー「音楽の起源とはたらき」（1857年）、『科学・政治・思弁の論集』第2巻：はじめの節と、1890年の追記のうちエドマンド・ガーニーへの反論の前まで（英語）', GB(53395), 40,
          'What is Spencer’s law linking feeling to muscular action and voice? In the Postscript, which objections does he raise against Darwin?', '感情と筋肉の動きと声を結ぶスペンサーの法則とは何か。追記で、ダーウィンにどんな反論をするか。'),
        tb('anth', '16.2', 'Anthropology of Music', '16-2-anthropology-of-music', 17,
          'What is ethnomusicology? How do anthropologists study what music does in a society, not only how it sounds?', '民族音楽学とは何か。人類学者は、音楽の聞こえ方だけでなく、社会の中で音楽が何をするかをどう調べるか。'),
        qp('anth', 16, 'critical-thinking-questions', 15)),
      px: [['What did the study of 315 societies find, and why does it matter for "why do people love music?"', 'Music was in every society, often for the same jobs; that suggests music is part of human nature, not a local invention.', 'Biology and anthropology’s answer.'],
        ['Explain the 2011 dopamine finding in two sentences.', 'Brain scans showed dopamine released at the peak moments of a favorite song. It was also released in the seconds before, while people waited for the peak.', 'Neuroscience’s answer.'],
        ['Why does a song often "grow on us"?', 'We tend to like what is familiar, so repeated hearing raises liking.', 'Psychology’s answer.'],
        ['How did Edison’s phonograph (1877) change how much music people heard?', 'Before it, music was only live; afterwards recordings let people hear far more songs.', 'History’s answer.'],
        ['Match each field to the "why" it answers: biology, neuroscience, history.', 'Biology: why humans have music at all. Neuroscience: how it feels good in the brain. History: how our access to music changed.', 'Different whys.'],
        ['Write a one-paragraph answer to "Why do people love music?" that uses three fields.', 'Music is universal, suggesting it is part of human nature (anthropology); it triggers reward and anticipation in the brain (neuroscience); and familiarity makes us like songs more (psychology).', 'Synthesis in miniature.']],
      pxj: [['315の社会の研究は何を見つけ、「人はなぜ音楽が好きか」にとってなぜ大事か。', 'どの社会にも音楽があり、よく同じ仕事に使われていた。音楽が土地ごとの発明ではなく、人の本性の一部だと示す。', '生物学と人類学の答え。'],
        ['2011年のドーパミンの発見を2文で説明する。', '脳の画像で、好きな曲の山場にドーパミンが出ていた。山場を待つ数秒前にも出ていた。', '神経科学の答え。'],
        ['曲がだんだん好きになるのはなぜか。', '人はなじみのものを好きになりやすいので、くり返し聞くと好きになる。', '心理学の答え。'],
        ['エジソンの蓄音機（1877年）は、人が聞く音楽の量をどう変えたか。', 'それまで音楽は生演奏だけだった。そのあと録音で、ずっと多くの曲を聞けるようになった。', '歴史の答え。'],
        ['分野と、それが答える「なぜ」を結ぶ：生物学・神経科学・歴史。', '生物学：人にそもそもなぜ音楽があるか。神経科学：脳の中でどう気持ちよくなるか。歴史：音楽への近づき方がどう変わったか。', 'ちがう「なぜ」。'],
        ['「人はなぜ音楽が好きか」に、3つの分野を使って1段落で答える。', '音楽はどこにもあり、人の本性の一部らしい（人類学）。脳のごほうびと期待を動かす（神経科学）。なじみが曲をもっと好きにさせる（心理学）。', '小さなまとめ。']]
    },
    lsa11: {
      w: ['Reductionism explains a whole by its smallest parts, for example illness by molecules.',
        'Anderson argued that new properties appear at each level of size and complexity, so you cannot read them off from the level below.',
        'The jam is a pattern of the whole traffic, not of any car; it can even move backward while every car moves forward.',
        null,
        'Each level, from molecules to societies, has its own properties and laws, so each science studies a different level of the same world.'],
      wj: ['還元主義は、全体をいちばん小さな部分で説明する。たとえば病気を分子で。',
        'アンダーソンは、大きさと複雑さの段階ごとに新しい性質があらわれるので、下の段階から読み取ることはできないと論じた。',
        '渋滞は車の流れ全体の型で、どの1台の性質でもない。どの車も前に進むのに、渋滞は後ろへ動くことさえある。',
        null,
        '分子から社会まで、段階ごとに自分の性質と法則がある。だから科学はそれぞれ、同じ世界のちがう段階を調べる。'],
      r: { 3: ['A student says: "Once physics is complete, we will not need economics." Which idea answers this best?', 'At each new level, new properties appear, so each level needs its own science, as in Anderson’s "More Is Different"', ['Physics is already complete', 'Economics is older than physics, so it wins', 'Bigger things are always simpler than small ones'],
        'Prices and traffic jams are emergent: they cannot be read off from particles, so higher levels need their own laws.'] },
      rj: { 3: ['ある学生が「物理学が完成したら、経済学は要らなくなる」と言います。いちばんよい答えは？', '新しい段階ごとに新しい性質があらわれるので、段階ごとに自分の科学が要る。アンダーソンの「多は異なり」', ['物理学はもう完成している', '経済学は物理学より古いので勝つ', '大きなものは小さなものよりいつも単純'],
        '値段や渋滞は創発する性質で、粒子からは読み取れない。だから上の段階には自分の法則が要る。'] },
      x: [['John Stuart Mill (1843) wrote: "Not a trace of the properties of hydrogen or of oxygen is observable in those of their compound, water." How is Mill’s point like Anderson’s "More Is Different" (1972)?', 'Both say that when parts combine, new properties can appear that none of the parts has', ['Both say water is not real', 'Both say chemistry is useless', 'Both say only the smallest parts matter'],
        'The idea of emergence is older than its name; Mill called such laws "heteropathic".'],
        ['Mill says the way forces simply add up "explains why mechanics is a deductive or demonstrative science, and chemistry not." Why could chemists of his time not deduce the properties of a compound from its parts?', 'Combining substances produces new properties that do not simply add up, so they had to be found by experiment', ['Chemists did not know any mathematics', 'Compounds have no properties', 'Mechanics was not yet invented'],
        'Where effects add, you can calculate; where new properties emerge, you must observe the new level.']],
      xj: [['ジョン・スチュアート・ミル（1843年）は「水という化合物の性質には、水素の性質も酸素の性質も、あとかたもない」と書いた。ミルの論点は、アンダーソンの「多は異なり」（1972年）とどこが似ている？', 'どちらも、部分が合わさると、どの部分にもない新しい性質があらわれうると言う', ['どちらも水は本物でないと言う', 'どちらも化学は役に立たないと言う', 'どちらもいちばん小さな部分だけが大事と言う'],
        '創発という考えは、その名前より古い。ミルはこうした法則を「異質的（ヘテロパシック）」と呼んだ。'],
        ['ミルは、力が単純に足し算されることが「力学が演繹の、証明の科学であり、化学がそうでない理由を説明する」と言う。当時の化学者が、化合物の性質を部分から導けなかったのはなぜ？', '物質を合わせると、単純に足し算されない新しい性質が生まれるので、実験で見つけるしかなかったから', ['化学者は数学を知らなかったから', '化合物には性質がないから', '力学がまだ発明されていなかったから'],
        '効果が足し算されるところでは計算できる。新しい性質が生まれるところでは、新しい段階を観察しなければならない。']],
      f: { tm: 'Something that only exists in a group: the "silence rule" in my study group, where nobody talks for the first 25 minutes. No one decided it; it grew because when one person started talking, others frowned, and new members copied what they saw. If you ask any single member why the rule exists, they cannot explain it, because it lives in how we react to each other, not inside anyone’s head.',
        tmj: 'グループの中にだけあるもの：私の勉強会の「だまるルール」。はじめの25分はだれも話さない。だれかが決めたわけではない。1人が話しだすとほかの人が顔をしかめ、新しい人は見たことをまねして、ルールが育った。1人ひとりになぜこのルールがあるのかを聞いても説明できない。ルールはだれかの頭の中ではなく、たがいの反応のしかたの中にあるから。',
        refs: ['John Stuart Mill, A System of Logic (1843), Book III, Chapter VI, "Of the Composition of Causes"', 'P. W. Anderson, "More Is Different", Science (1972)', 'OpenStax Biology 2e, 1.2 Themes and Concepts of Biology (levels of organization)'] },
      ...RD(src('John Stuart Mill, A System of Logic (1843), Book III, Chapter VI, "Of the Composition of Causes"', 'ジョン・スチュアート・ミル『論理学体系』（1843年）第3編第6章「原因の合成について」（英語）', GB(27942), 26,
          'What is the "composition of causes", and where does it hold? Copy Mill’s examples from chemistry. Why does he think living bodies still obey the laws of chemistry and mechanics?', '「原因の合成」とは何で、どこで成り立つか。化学からのミルの例を写す。生き物の体が、それでも化学と力学の法則にしたがうと考えるのはなぜか。'),
        tb('bio', '1.2', 'Themes and Concepts of Biology', '1-2-themes-and-concepts-of-biology', 20,
          'List the levels of biological organization from atom to biosphere. At which level does life first appear, and why is that an example of emergence?', '原子から生物圏まで、生物の体制の段階をならべる。生命がはじめてあらわれるのはどの段階か。それがなぜ創発の例か。'),
        tb('psy', '3.2', 'Cells of the Nervous System', '3-2-cells-of-the-nervous-system', 17,
          'What does a single neuron do? Why can no single neuron feel sad, even though sadness depends on neurons?', '1つのニューロンは何をするか。悲しみはニューロンによるのに、1つのニューロンが悲しく感じることはできないのはなぜか。'),
        tb('chem', '1.2', 'Phases and Classification of Matter', '1-2-phases-and-classification-of-matter', 23,
          'How are compounds different from mixtures? Use one example to show a compound with properties unlike its elements.', '化合物は混合物とどうちがうか。元素とはちがう性質を持つ化合物の例を1つあげて示す。'),
        qp('bio', 1, 'review-questions', 15)),
      px: [['Define reductionism and give one success it has had.', 'Explaining things by their smallest parts; much of modern medicine explains illness by molecules.', 'It works brilliantly, up to a point.'],
        ['What is an emergent property? Give two examples from the lecture.', 'A property of a whole that its parts do not have; wetness of water, and a traffic jam moving backward.', 'The key term.'],
        ['How can a traffic jam move backward while every car moves forward?', 'The jam is a wave in the pattern of spacing; as front cars leave and new cars brake behind, the slow zone shifts backward.', 'A pattern is not a car.'],
        ['Why does each level need its own science, even though it rests on the level below?', 'New properties and laws appear at each level, so they must be studied at that level.', 'More is different.'],
        ['A friend says sociology is "weak chemistry". Correct this in two sentences.', 'Sociology and chemistry study different levels of one world, each with its own laws. Sociology is not a weaker version; it studies properties chemistry cannot see.', 'Levels, not ranks.'],
        ['Find one emergent property in your school or workplace and explain it.', 'Example: a class’s "mood" on exam day; no single student has it, but it arises from how everyone reacts to each other.', 'Spot emergence around you.']],
      pxj: [['還元主義を定義し、うまくいった例を1つあげる。', 'いちばん小さな部分でものごとを説明すること。今の医学の多くは病気を分子で説明する。', 'ある所まではみごとに効く。'],
        ['創発する性質とは何か。講から例を2つ。', '全体が持ち、部分が持たない性質。水のぬれ、後ろへ動く渋滞。', 'かなめのことば。'],
        ['どの車も前に進むのに、渋滞が後ろへ動けるのはなぜか。', '渋滞は車の間かくの型の波。前の車が出ていき、後ろの新しい車がブレーキをかけるので、のろい区間が後ろへずれる。', '型は車ではない。'],
        ['下の段階の上にあるのに、段階ごとに自分の科学が要るのはなぜか。', '段階ごとに新しい性質と法則があらわれるので、その段階で調べるしかないから。', '多は異なり。'],
        ['友だちが社会学は「弱い化学」だと言う。2文で直す。', '社会学と化学は、1つの世界のちがう段階を調べ、それぞれ自分の法則を持つ。社会学は弱い版ではなく、化学には見えない性質を調べる。', '段階であって、順位ではない。'],
        ['学校か職場で創発する性質を1つ見つけ、説明する。', '例：試験の日のクラスの「空気」。どの生徒も持っていないが、みんなのたがいの反応から生まれる。', '身のまわりの創発を見つける。']]
    },
    lsa12: {
      w: ['Social Darwinism took a biological phrase, "survival of the fittest", and turned it into a moral rule that the powerful deserved to win.',
        'Adding brain words that explained nothing made weak explanations feel more satisfying to people who were not experts.',
        'The ad uses the prestige of neuroscience in place of a study; impressive words do not count as evidence.',
        'The Court found that the law forcing sterilization on disabled people from 1948 to 1996 broke the constitution.',
        'The step from "animals compete" to "it is right that people compete without help" moves from a fact to a value, which facts alone cannot justify.'],
      wj: ['社会ダーウィニズムは「適者生存」という生物学のことばを、力のある者が勝つのは当然という道徳の決まりに変えた。',
        '何も説明しない脳のことばを足すと、専門家でない人には、弱い説明がより満足できるものに感じられた。',
        'この広告は研究のかわりに神経科学の権威を使っている。すごそうなことばは証拠にならない。',
        '最高裁は、1948年から1996年まで障害のある人に不妊手術を強いた法律が、憲法に反すると判断した。',
        '「動物は競争する」から「人が助けなしに競争するのは正しい」へは、事実から価値への一歩で、事実だけではそれを正当化できない。'],
      x: [['Weisberg and others (2008) tested naïve adults, students in a neuroscience course, and neuroscience experts. A student says, "I took a neuroscience class, so irrelevant brain words can’t fool me." What did the study find?', 'Both non-expert groups, including the neuroscience students, rated bad explanations with irrelevant neuroscience as more satisfying; only the experts did not', ['The students were never fooled', 'Everyone, including experts, was fooled equally', 'Brain words made good explanations seem worse'],
        'One course is not expertise; prestige can still leak into judgment.'],
        ['T. H. Huxley, known as "Darwin’s bulldog", said in 1893: "the ethical progress of society depends, not on imitating the cosmic process, still less in running away from it, but in combating it." How does this answer social Darwinism?', 'Even Darwin’s defender held that ethics should resist the struggle in nature, not copy it; evolution does not tell us what is right', ['Huxley agreed that the strong should win', 'Huxley rejected evolution', 'Huxley said ethics is part of physics'],
        'A strong scientist of evolution drew the same line as this lecture: facts about nature are not rules for society.']],
      xj: [['ワイズバーグら（2008年）は、ふつうの大人、神経科学の授業をとっている学生、神経科学の専門家を調べた。ある学生が「神経科学の授業をとったから、関係ない脳のことばにはだまされない」と言います。研究は何を見つけた？', '専門家でない2つの組、神経科学の学生もふくめて、関係ない神経科学の入った悪い説明をより満足できると評価した。そうしなかったのは専門家だけ', ['学生はまったくだまされなかった', '専門家もふくめ、みな同じだけだまされた', '脳のことばはよい説明を悪く見せた'],
        '授業1つは専門知識ではない。権威はそれでも判断にもれこむ。'],
        ['「ダーウィンのブルドッグ」と呼ばれたT・H・ハクスリーは1893年に「社会の倫理の進歩は、宇宙の過程をまねることでも、ましてそこからにげることでもなく、それとたたかうことにかかっている」と言った。これは社会ダーウィニズムにどう答える？', 'ダーウィンの弁護者でさえ、倫理は自然の生存競争をまねるのではなく、それにさからうべきだと考えた。進化は何が正しいかを教えない', ['ハクスリーは強い者が勝つべきだと賛成した', 'ハクスリーは進化を否定した', 'ハクスリーは倫理は物理学の一部だと言った'],
        '進化を強く支持した科学者が、この講と同じ線を引いた。自然についての事実は、社会の決まりではない。']],
      f: { tm: 'The post: a skin cream ad that says "clinically proven DNA repair technology". What I would need: the name of the study, who paid for it, how many people took part, whether there was a comparison group using a plain cream, and what was measured (photos judged by whom?). Without these, "clinically proven" and "DNA" are impressive words, not evidence.',
        tmj: '投稿：「臨床で証明されたDNA修復技術」と言うスキンクリームの広告。信じるのに要るもの：研究の名前、だれがお金を出したか、何人が参加したか、ふつうのクリームを使う比べる組があったか、何を測ったか（写真ならだれが判断したか）。これらがなければ、「臨床で証明」も「DNA」もすごそうなことばで、証拠ではない。',
        refs: ['Deena Skolnick Weisberg, Frank C. Keil, Joshua Goodstein, Elizabeth Rawson and Jeremy R. Gray, "The Seductive Allure of Neuroscience Explanations", Journal of Cognitive Neuroscience (2008)', 'T. H. Huxley, "Evolution and Ethics" (Romanes Lecture, 1893)', 'Herbert Spencer, The Principles of Biology, Vol. 1 (1864), §§164–165'] },
      ...RD(src('T. H. Huxley, "Evolution and Ethics" (the Romanes Lecture, 1893), from "Modern thought is making a fresh start" to the end', 'T・H・ハクスリー「進化と倫理」（ロマネス講演、1893年）の「現代の思想は新しく出発しようとしている」から終わりまで（英語）', GB(2940), 18,
          'What does Huxley mean by the "cosmic process", and why does he think ethics must combat it? Why does he call the phrase "survival of the fittest" misleading?', 'ハクスリーの言う「宇宙の過程」とは何か。倫理がそれとたたかわなければならないと考えるのはなぜか。「適者生存」ということばがまぎらわしいと言うのはなぜか。'),
        src('Herbert Spencer, The Principles of Biology, Vol. 1 (1864), §§164–165, where the phrase "survival of the fittest" appears', 'ハーバート・スペンサー『生物学原理』第1巻（1864年）第164〜165節、「適者生存」ということばが出てくるところ（英語）', GB(54612), 7,
          'How does Spencer connect "survival of the fittest" to Darwin’s "natural selection"? Is this passage about biology or about morals?', 'スペンサーは「適者生存」をダーウィンの「自然選択」とどう結びつけるか。この部分は生物学についてか、道徳についてか。'),
        src('Deena Skolnick Weisberg and others, "The Seductive Allure of Neuroscience Explanations", Journal of Cognitive Neuroscience (2008), the whole article', 'D・S・ワイズバーグほか「神経科学の説明の魅惑」『Journal of Cognitive Neuroscience』（2008年）、論文全体（英語）', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2778755/', 47,
          'What were the four kinds of explanation in the 2 × 2 design? Who were the three groups of subjects? Why did the authors check that the neuroscience information was irrelevant?', '2×2の設計の4種類の説明は何か。参加者の3つの組はだれか。著者が、神経科学の情報が関係ないことを確かめたのはなぜか。'),
        tb('phil', '2.4', 'Gathering Information, Evaluating Sources, and Understanding Evidence', '2-4-gathering-information-evaluating-sources-and-understanding-evidence', 10,
          'What are the four moves for fact-checking? Apply them to one science claim in an ad.', '事実を確かめる4つの動きは何か。広告の科学の主張1つに使ってみる。'),
        tb('psy', '2.1', 'Why Is Research Important?', '2-1-why-is-research-important', 20,
          'How does scientific research differ from intuition and common sense? How can research guide personal decisions?', '科学の研究は直感や常識とどうちがうか。研究は個人の決定をどう導けるか。'),
        qp('psy', 2, 'critical-thinking-questions', 15)),
      px: [['What was social Darwinism, and what was wrong with it?', 'The idea that the rich and powerful were "fitter", so helping the poor went against nature; it used biology to justify a moral claim that evolution does not make.', 'Biology misused as morals.'],
        ['Who coined "survival of the fittest", and how did others misuse it?', 'Herbert Spencer; others turned it into social Darwinism and used it to defend inequality and eugenics.', 'A phrase that traveled badly.'],
        ['Summarize Weisberg’s 2008 finding in one sentence.', 'Irrelevant neuroscience words made bad explanations of psychology seem more satisfying to non-experts.', 'Prestige leaks across fields.'],
        ['State the three warnings from the lecture.', 'A fact from science does not by itself tell us what we ought to do; a borrowed idea must be tested in its new home; impressive words are not evidence.', 'The three traps.'],
        ['Give an example of borrowing from another field that worked, and say why it worked.', 'Using random experiments from medicine in economics; the method was tested and fit the new questions.', 'Borrowing tested in its new home.'],
        ['A post says "Your brain is wired for success, so quit your job today." Which warnings apply?', 'Impressive words are not evidence, and a fact about the brain does not tell you what you ought to do.', 'Two traps at once.']],
      pxj: [['社会ダーウィニズムとは何で、どこがまちがっていたか。', '金持ちや力のある者は「より適している」ので、貧しい人を助けるのは自然に反するという考え。生物学を使って、進化が言っていない道徳の主張を正当化した。', '道徳としての生物学の悪用。'],
        ['「適者生存」ということばを作ったのはだれで、ほかの人はそれをどう悪用したか。', 'ハーバート・スペンサー。ほかの人がそれを社会ダーウィニズムにして、不平等と優生学を弁護するのに使った。', 'うまく旅しなかったことば。'],
        ['ワイズバーグの2008年の発見を1文でまとめる。', '関係のない神経科学のことばが、専門家でない人にとって心理学の悪い説明をより満足できるものにした。', '権威は分野をこえてもれる。'],
        ['この講の3つの注意をあげる。', '科学の事実だけでは、何をすべきかは分からない。借りた考えは新しい場所で確かめる。すごそうなことばは証拠ではない。', '3つのわな。'],
        ['ほかの分野から借りてうまくいった例を1つあげ、なぜうまくいったかを言う。', '医学のくじの実験を経済学で使った。方法が確かめられ、新しい問いに合ったから。', '新しい場所で確かめた借り物。'],
        ['ある投稿が「あなたの脳は成功するようにできている。だから今日仕事をやめよう」と言う。どの注意が当てはまるか。', 'すごそうなことばは証拠ではない。脳についての事実は、何をすべきかを教えない。', '2つのわなが同時に。']]
    },
    lsa13: {
      w: ['Their experiments showed that real people decide in ways economic models of the time did not predict, for example by fearing losses more than they value equal gains.',
        'It reads a protein’s chain of amino acids and predicts the 3D shape the chain folds into.',
        'Each winner carried deep tools from one field into another; breadth without depth has nothing to carry.',
        'People feel a loss more strongly than a gain of the same size, which models of purely rational choice did not expect.',
        'An outsider brings methods the field does not have and asks questions that insiders stopped asking.'],
      wj: ['2人の実験は、本物の人が当時の経済のモデルの予想とはちがうやり方で決めることを示した。たとえば同じ大きさの得より損をおそれる。',
        'たんぱく質のアミノ酸の鎖を読み、その鎖が折りたたまれる立体の形を予測する。',
        'どの受賞者も、1つの分野の深い道具を別の分野へ運んだ。深さのない広さには、運ぶものがない。',
        '人は同じ大きさの得より損を強く感じる。完全に合理的な選択のモデルは、それを予想しなかった。',
        '外から来た人は、その分野にない方法を持ちこみ、内の人が問うのをやめた問いを問う。'],
      x: [['In his Nobel lecture (2002), Kahneman says the value function is "steeper for losses than for gains by a factor of about 2–2.5". On a fair coin flip where you could lose 10,000 won, about how much would most people need to be offered to win before they accept?', 'About 20,000 to 25,000 won', ['Just over 10,000 won', 'About 5,000 won', 'Any amount, because the coin is fair'],
        'If a loss hurts about twice as much as an equal gain pleases, the gain must be about twice as large to balance it.'],
        ['Before 2018, the best predictions in the CASP competition reached about 40% accuracy on its measure; AlphaFold reached almost 60%. Why does a shared, blind competition like CASP help outsiders change a field?', 'Everyone is judged on the same unknown structures, so a new method from outside can be compared fairly with the insiders’ methods', ['It lets the most famous lab choose the winner', 'It means only biologists may enter', 'It proves AI is always better than people'],
        'A common, fair test lets evidence, not reputation, decide which tool works.']],
      xj: [['カーネマンはノーベル賞講演（2002年）で、価値の関数は「損の側が得の側より約2〜2.5倍急」だと言う。公平なコイン投げで1万ウォン失うかもしれないとき、多くの人が受け入れるには、勝てばいくらもらえる必要がある？', '約2万〜2万5千ウォン', ['1万ウォンを少しこえる額', '約5千ウォン', 'コインは公平なので、いくらでも'],
        '損が同じ大きさの得の約2倍いたいなら、つりあうには得が約2倍大きくなければならない。'],
        ['2018年より前、CASPという競技で最もよい予測は、その物差しで約40%の正確さだった。AlphaFold はほぼ60%に達した。CASPのような、答えをかくした共通の競技が、外の人が分野を変えるのを助けるのはなぜ？', 'だれもが同じ未知の構造で評価されるので、外から来た新しい方法を、内の人の方法と公平にくらべられる', ['いちばん有名な研究室が勝者を選べる', '生物学者しか参加できない', 'AIがいつも人よりよいと証明する'],
        '共通で公平なテストがあると、評判ではなく証拠が、どの道具が効くかを決める。']],
      f: { tm: 'A tool from a field I know well: the "A/B test" from web marketing, where visitors are randomly shown version A or B of a page. It could help my university library: randomly send half the students the old overdue reminder and half a new, friendlier one, and compare how many books come back on time.',
        tmj: 'よく知っている分野の道具：ウェブのマーケティングの「A/Bテスト」。訪問者に、ページのA版かB版をくじで見せる。これは大学の図書館に役立ちそう。学生の半分には前の返却催促を、もう半分には新しい親しみやすい催促を、くじで送り、期限どおりに返された本の数をくらべる。',
        refs: ['Daniel Kahneman, "Maps of Bounded Rationality: A Perspective on Intuitive Judgment and Choice", Nobel Prize Lecture (2002)', 'The Royal Swedish Academy of Sciences, popular information on the Nobel Prize in Chemistry 2024 and in Physics 2024', 'J. J. Hopfield, "Neural networks and physical systems with emergent collective computational abilities", PNAS (1982)'] },
      ...RD(src('Daniel Kahneman, "Maps of Bounded Rationality: A Perspective on Intuitive Judgment and Choice", Nobel Prize Lecture (2002): the opening and Section 1, "Intuition and Accessibility", and Section 3, "Changes or States: Prospect Theory"', 'ダニエル・カーネマン「限定合理性の地図：直観による判断と選択」ノーベル賞講演（2002年）：はじめと第1節「直観と思いうかびやすさ」、第3節「変化か状態か：プロスペクト理論」（英語）', NB('uploads/2018/06/kahnemann-lecture.pdf'), 42,
          'Whose joint work does Kahneman say the prize was for? What did their first joint article find about expert researchers? List the four features of the value function in prospect theory.', 'カーネマンは、賞はだれとの共同の仕事に対するものだと言うか。2人の最初の共著論文は、専門の研究者について何を見つけたか。プロスペクト理論の価値の関数の4つの特徴をあげる。'),
        src('The Royal Swedish Academy of Sciences, popular information on the Nobel Prize in Chemistry 2024 (Hassabis, Jumper and Baker)', 'スウェーデン王立科学アカデミー、2024年ノーベル化学賞の一般向け解説（ハサビス・ジャンパー・ベイカー）（英語）', NB('prizes/chemistry/2024/popular-information/'), 25,
          'What is the "prediction problem" for proteins, and what is CASP? How did Hassabis’s work on the game Go lead to AlphaFold? What did David Baker do differently?', 'たんぱく質の「予測問題」とは何で、CASPとは何か。ハサビスの囲碁の仕事は、どうAlphaFoldにつながったか。デイヴィッド・ベイカーは何をちがうやり方でしたか。'),
        src('The Royal Swedish Academy of Sciences, popular information on the Nobel Prize in Physics 2024 (Hopfield and Hinton)', 'スウェーデン王立科学アカデミー、2024年ノーベル物理学賞の一般向け解説（ホップフィールドとヒントン）（英語）', NB('prizes/physics/2024/popular-information/'), 23,
          'Which idea from the physics of magnetic materials did Hopfield use? Why is a prize for machine learning a prize in physics?', 'ホップフィールドは磁性体の物理のどんな考えを使ったか。機械学習への賞が、物理学の賞なのはなぜか。'),
        tb('psy', '7.3', 'Problem Solving', '7-3-problem-solving', 15,
          'What is the difference between an algorithm and a heuristic? What is functional fixedness, and how can an outsider help overcome it?', 'アルゴリズムとヒューリスティックのちがいは何か。機能的固着とは何で、外から来た人はそれを乗りこえるのをどう助けられるか。'),
        qp('psy', 7, 'review-questions', 15)),
      px: [['Why did a psychologist win the Nobel Prize in economics?', 'Kahneman, with Tversky, showed by experiments that people do not decide the way economic models assumed, which created behavioral economics.', 'A border crossing.'],
        ['What is loss aversion? Give an everyday example.', 'Losses hurt more than equal gains please; many people refuse a fair bet to win or lose the same amount.', 'Prospect theory’s key feature.'],
        ['What problem did AlphaFold help solve, and how long had biologists worked on it?', 'Predicting a protein’s 3D shape from its amino acid sequence; about fifty years.', 'AI meets chemistry and biology.'],
        ['Which fields mix in the ideas behind neural networks that won the 2024 physics prize?', 'Physics, psychology (brain-inspired learning) and computer science.', 'Three fields in one tool.'],
        ['Why does depth in one field matter for crossing borders?', 'You need solid tools and methods to carry across; without depth you bring only vague ideas.', 'Depth gives you something to carry.'],
        ['Name a problem in your own field and one outside field whose tools might help.', 'Example: low attendance in evening classes; behavioral economics could test small nudges such as reminder texts.', 'Practice the move.']],
      pxj: [['心理学者がノーベル経済学賞をとったのはなぜか。', 'カーネマンはトヴェルスキーと、人が経済のモデルの想定どおりには決めないことを実験で示し、行動経済学を生んだから。', '境界こえ。'],
        ['損失回避とは何か。毎日の例を1つ。', '同じ大きさの得のうれしさより、損のいたさのほうが強い。同じ額を勝つか負ける公平な賭けを、多くの人がことわる。', 'プロスペクト理論のかなめ。'],
        ['AlphaFoldはどんな問題を解くのを助けたか。生物学者はどれくらいそれに取り組んでいたか。', 'アミノ酸の並びから、たんぱく質の立体の形を予測すること。約50年。', 'AIが化学と生物学に出会う。'],
        ['2024年の物理学賞をとったニューラルネットワークの考えには、どの分野がまざっているか。', '物理学、心理学（脳にヒントを得た学習）、計算機科学。', '1つの道具に3つの分野。'],
        ['境界をこえるのに、1つの分野の深さが大事なのはなぜか。', '運ぶためのしっかりした道具と方法が要るから。深さがないと、ぼんやりした考えしか運べない。', '深さが運ぶものをくれる。'],
        ['自分の分野の問題と、役立ちそうなほかの分野の道具を1つずつあげる。', '例：夜間の授業の出席が少ない。行動経済学なら、知らせのメッセージなど小さな後押しをためせる。', 'その動きを練習する。']]
    },
    lsa14: {
      w: ['The vertical bar is depth: one field you know well, with its methods and its evidence.',
        'After choosing a question, you list the fields that could help, before collecting any evidence.',
        'A conflict between fields shows where the question is still open, so hiding it would hide the most interesting part.',
        'The horizontal bar is breadth: enough knowledge of other fields to talk with their experts and borrow their tools.',
        'The third step is to write what each field would actually measure or read, such as rent data, surveys, old census tables or interviews.'],
      wj: ['たての棒は深さ。方法と証拠ごとよく知っている1つの分野。',
        '問いを選んだあと、証拠を集める前に、役立ちそうな分野を書き出す。',
        '分野どうしのぶつかりは、問いがまだ開いているところを示す。かくすと、いちばんおもしろいところをかくすことになる。',
        '横の棒は広さ。ほかの分野の専門家と話し、道具を借りられるだけの知識。',
        '3つめの手順は、それぞれの分野が実際に何を測り、何を読むかを書くこと。家賃のデータ、調査、古い国勢調査の表、聞きとりなど。'],
      x: [['Francis Bacon (1605) wrote that "the distributions and partitions of knowledge are not like several lines that meet in one angle, and so touch but in a point, but are like branches of a tree that meet in a stem". How does this image support the T shape?', 'The fields grow from a shared trunk, so going deep in one branch still connects you to the others through what they share', ['Each field is a separate line that never meets the others', 'Only the trunk matters, so no one should specialize', 'Bacon thought there was only one science'],
        'Bacon’s tree gives a reason why depth and breadth can go together: the branches share a stem.'],
        ['John Henry Newman (1852) held that "all Knowledge is a whole and the separate Sciences parts of one". A student studies why young adults in Seoul live with their parents using only economics, saying "the other fields are separate subjects". What would Newman say?', 'Each science shows only a part; studied alone it gives a one-sided picture, so the others must be brought in', ['Economics alone is enough, because it uses numbers', 'The question cannot be studied at a university', 'Only philosophy can answer it'],
        'Newman’s whole-and-parts view is an old version of the reason for liberal studies.'],
        ['Using the four steps, economists find that high rents explain much of why young adults live with parents, but sociologists find that family norms also matter, and the two do not fully agree. What should the fourth step do?', 'Say where the fields agree, where they conflict, and what is still unknown, for example how rents and norms interact', ['Choose the field with bigger numbers and drop the other', 'Hide the conflict so the answer looks clean', 'Start again with a different question'],
        'The fourth step is honest synthesis, including the conflicts.']],
      xj: [['フランシス・ベーコン（1605年）は「知識の区分けと仕切りは、1つの角で出会って1点でしかふれ合わない何本かの線のようではなく、1つの幹で出会う木の枝のようだ」と書いた。この像は T 字型をどう支える？', '分野は共通の幹から育つので、1本の枝を深く進んでも、共有するものを通してほかの枝とつながっている', ['分野はそれぞれ、ほかと決して出会わない線', '幹だけが大事なので、だれも専門をもつべきでない', 'ベーコンは科学は1つしかないと考えた'],
        'ベーコンの木は、深さと広さがいっしょに成り立つわけを与える。枝は幹を共有する。'],
        ['ジョン・ヘンリー・ニューマン（1852年）は「すべての知識は1つの全体で、個々の学問はその部分」と考えた。ある学生が、ソウルの若い大人がなぜ親と住むかを、経済学だけで調べ、「ほかの分野は別の科目だから」と言う。ニューマンなら何と言う？', 'どの学問も一部しか示さない。1つだけで学ぶとかたよった絵になるので、ほかの学問を入れなければならない', ['数を使うので、経済学だけで十分', 'その問いは大学では調べられない', '哲学だけが答えられる'],
        'ニューマンの全体と部分の見方は、教養学の理由の古い形。'],
        ['4つの手順を使うと、経済学者は高い家賃が、若い大人が親と住む理由の多くを説明すると見つけ、社会学者は家族の規範も大事だと見つける。2つは完全には合わない。4つめの手順は何をすべき？', '分野が合うところ、ぶつかるところ、まだ分からないところを言う。たとえば家賃と規範がどうからみ合うか', ['数の大きい分野を選び、もう一方を捨てる', '答えがきれいに見えるよう、ぶつかりをかくす', 'ちがう問いでやり直す'],
        '4つめの手順は、ぶつかりもふくめた正直なまとめ。']],
      f: { tm: 'Question: why do so many university students in Korea take a leave of absence? Fields: economics (tuition, part-time work and the job market), sociology (military service and family expectations), psychology (burnout and uncertainty about the major), and education (how flexible the university’s rules are). What each would measure or read: tuition and wage data; national survey data on reasons for leave; interviews with students on leave; and a comparison of leave rules across universities.',
        tmj: '問い：韓国では、なぜこんなに多くの大学生が休学するのか。分野：経済学（学費・アルバイト・就職の市場）、社会学（兵役と家族の期待）、心理学（燃えつきと専攻への迷い）、教育学（大学の決まりがどれだけ柔軟か）。それぞれが測るもの・読むもの：学費と賃金のデータ、休学の理由についての全国調査、休学中の学生への聞きとり、大学ごとの休学の決まりのくらべ。',
        refs: ['John Henry Newman, The Idea of a University (1852), Discourse V, "Knowledge Its Own End"', 'Francis Bacon, The Advancement of Learning (1605), Book II', 'OpenStax Introduction to Philosophy, 2.3 Developing Good Habits of Mind'] },
      ...RD(src('John Henry Newman, The Idea of a University (1852), Discourse V, "Knowledge Its Own End"', 'ジョン・ヘンリー・ニューマン『大学の理念』（1852年）第5講「それ自体が目的である知識」（英語）', GB(24526), 63,
          'How does Newman connect "all Knowledge is a whole" to what a university should teach? What does he mean by "liberal knowledge"? Copy the sentence that begins "Liberal Education makes not the Christian" and say what he thinks a liberal education does and does not do.', 'ニューマンは「すべての知識は1つの全体」を、大学が教えるべきこととどう結びつけるか。「自由な知識」とは何か。「自由な教育が作るのはキリスト者ではなく」で始まる文を写し、自由な教育が何をし、何をしないと考えているかを言う。'),
        src('Francis Bacon, The Advancement of Learning (1605), Book II, from "In philosophy the contemplations of man" through the division of natural philosophy into physic and metaphysic', 'フランシス・ベーコン『学問の進歩』（1605年）第2巻の「哲学において人の考察は」から、自然哲学を自然学と形而上学に分けるところまで（英語）', GB(5500), 23,
          'How does Bacon divide philosophy into three knowledges? Why does he want a "primitive or summary philosophy" before the branches divide?', 'ベーコンは哲学をどう3つの知識に分けるか。枝が分かれる前に「第一の、まとめの哲学」をほしがるのはなぜか。'),
        tb('phil', '2.3', 'Developing Good Habits of Mind', '2-3-developing-good-habits-of-mind', 11,
          'What are epistemic humility and the Dunning–Kruger effect? Which three strategies does the section give for thinking more objectively, and how do they help when fields disagree?', '知的な謙虚さとダニング＝クルーガー効果とは何か。より客観的に考えるために、この節はどんな3つの方法をあげるか。分野の意見が合わないとき、それはどう役立つか。'),
        qp('phil', 2, 'review-questions', 15)),
      px: [['Draw the T in words: what do the two bars stand for?', 'Vertical bar: depth in one field. Horizontal bar: breadth across other fields, enough to talk with their experts.', 'The picture of the course.'],
        ['List the four steps of the method.', 'Choose a question; list fields that could help; write what each would measure or read; put the answers together, showing agreements, conflicts and unknowns.', 'The method to keep.'],
        ['Why should you not hide conflicts between fields?', 'Conflicts show where the question is still open and are often the most interesting part.', 'Honesty and interest.'],
        ['Why did the T shape become popular in business and design?', 'Teams need people who are deep in one area but can work with other specialists.', 'Where the term came from.'],
        ['Apply step 2 to the question "Why is Seoul’s birth rate so low?"', 'Economics (housing and jobs), sociology (marriage and gender norms), psychology (stress and life plans), history (how families changed since the 1980s).', 'List the fields.'],
        ['Write your own T: name your vertical bar and two fields for your horizontal bar, with one reason each.', 'Example: vertical, economics; horizontal, psychology (to understand real choices) and history (to see how institutions formed).', 'Plan your own learning.']],
      pxj: [['T をことばでかく：2本の棒はそれぞれ何を表すか。', 'たての棒：1つの分野の深さ。横の棒：ほかの分野の広さ。その専門家と話せるくらい。', 'この講座の絵。'],
        ['この方法の4つの手順をあげる。', '問いを選ぶ。役立ちそうな分野を書き出す。それぞれが何を測り、読むかを書く。答えを合わせ、合うところ・ぶつかるところ・分からないところを示す。', '持ち帰る方法。'],
        ['分野どうしのぶつかりをかくしてはいけないのはなぜか。', 'ぶつかりは問いがまだ開いているところを示し、たいていいちばんおもしろいから。', '正直さとおもしろさ。'],
        ['T 字型がビジネスやデザインで広まったのはなぜか。', 'チームには、1つの分野に深く、ほかの専門家とも働ける人が要るから。', 'ことばの出どころ。'],
        ['「ソウルの出生率はなぜこんなに低いのか」に、手順2を使う。', '経済学（住まいと仕事）、社会学（結婚とジェンダーの規範）、心理学（ストレスと人生の計画）、歴史（1980年代から家族がどう変わったか）。', '分野を書き出す。'],
        ['自分の T を書く：たての棒と、横の棒の2つの分野を、それぞれ理由1つとともに。', '例：たて＝経済学。横＝心理学（本物の選び方を分かるため）と歴史（制度がどうできたかを見るため）。', '自分の学びを計画する。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las101', '2027-04', {
  "lsa1": { q: {
    0: "Theology, law, medicine, Latin, Greek and Hebrew, which every student had to master first",
    1: "Books became too expensive to share, so each field needed its own building, library and separate budget",
    3: "Open to every religion and every belief, so that no student could be turned away for their faith"
  }, x: {
    0: "The king banned teaching at Oxford after a quarrel with the church, so the professors had no legal right to give lectures at all",
    1: "Science is the only real knowledge, so literary training should be dropped from universities entirely",
    2: "The classmate is right; Newton did no experiments of his own, so he was only a philosopher who wrote about ideas and never tested them"
  } },
  "lsa2": { q: {
    1: "It cools the brain down so that the nerve cells can fire much faster than usual"
  }, x: {
    0: "Astronomy, because people met there at night to watch the stars and discuss the movements of the planets",
    1: "Only chemistry, since the order and the retreat both depended on what was actually in the coffee and how it affected the drinkers' minds and bodies"
  } },
  "lsa3": { q: {
    0: "It makes the experiment cheaper and faster, because nobody has to choose who goes into which group",
    4: "The training was free, so the workers did not value it enough"
  }, x: {
    0: "Deworming had no effect at all on anything, so the children's health and attendance were exactly the same as before the programs started",
    1: "Bonuses always improve learning, so the unrelated exams must have been badly written and should be thrown out"
  } },
  "lsa4": { q: {
    2: "It was written by a famous poet of the court, so its words are beautiful and worth keeping",
    3: "A bright comet with two long tails crossing the sky",
    4: "Such storms cause most of the earthquakes around the world"
  }, x: {
    1: "Because Teika was a famous poet whose diary has always been trusted by scholars, so anything he wrote down must be accurate in every single detail"
  } },
  "lsa5": { q: {
    0: "Counting votes and surveying large groups of people to find the most popular opinion",
    1: "Paper was free in Edo, given out every month by the shogun to every printer in the city"
  }, x: {
    0: "Decide that the date of a print can never be known, since experts disagree, and stop asking the question altogether in your own writing",
    1: "Numbers in titles are always symbolic and never tell us how many works there are, so counting the prints is pointless"
  } },
  "lsa6": { q: {
    0: "A photograph that shows every single detail of a real thing exactly as it really is",
    1: "The colors of the lines, which were all printed in black",
    2: "Never walk in a city, and always take the subway, since the map shows the fastest way",
    4: "It is useless because it is not exact, so the forecasters should stop using it and wait for a perfect model"
  }, x: {
    0: "Farmers do not like science, so they will always refuse any new map, however good and useful it is for the country",
    1: "Close reading: the shop read its own data far too carefully and lost sight of the customers"
  } },
  "lsa7": { q: {
    0: "Builds machines and tools for scientists in other fields to use",
    1: "Only the king's advisers were asked about their opinions of daily life in Britain"
  }, x: {
    0: "Street sellers did not exist before 1851, so Mayhew must have invented his much larger number just to make his book more exciting for his readers",
    1: "That every child in London sold watercress, and that all of those children lived in exactly the same way as she did every day"
  } },
  "lsa8": { q: {
    0: "There are no written records from Rome at all, so scholars can only guess",
    1: "Photographs of Rome taken by early travelers, which show the empty city",
    2: "Rome never really fell at all, so the whole question is based on a simple mistake",
    3: "Pick the explanation with the most famous author, since famous historians are usually right about big questions"
  }, x: {
    0: "It proves that Rome never fell at all, and that the empire simply changed its name and its capital city",
    1: "Procopius invented the whole plague story to make the emperor look bad, so neither of the two dates should be trusted at all by careful historians today"
  } },
  "lsa9": { q: {
    0: "Because the water flows uphill through the middle of the city",
    1: "The highway that replaced the stream became much faster for drivers",
    2: "Only the tourists who might visit the new park on weekends and public holidays",
    3: "Traffic deaths doubled in the first year after the highway was gone"
  }, x: {
    0: "How deep the stream is in the dry season, and how many fish now live in the water along the restored part of the stream in the city center",
    1: "Nothing at all, because the numbers in the report were measured by trained experts, so they must be complete, fair and correct in every way, whoever paid for the report"
  } },
  "lsa10": { q: {
    0: "Only half of them had music, and the rest used drums only for war",
    1: "Only during the silence after a song had completely finished playing out",
    3: "They could not tell any of the songs apart, since they did not know the language"
  }, x: {
    0: "Whether people like music today, and which songs are the most popular on streaming services and radio stations in many different countries around the world",
    1: "Darwin wrote far too much about music, so readers could not follow his argument"
  } },
  "lsa11": { q: {
    1: "Physics is useless for explaining anything at the higher levels",
    2: "The weight of one car, which is the same wherever it is being driven",
    3: "Physics is already complete, so the student is right that economics will soon be replaced entirely by physics and its laws"
  }, x: {
    0: "Both say that water is not really real, and that only its smallest parts truly exist in nature",
    1: "Compounds have no properties of their own at all, so there was simply nothing to deduce from the parts in the first place"
  } },
  "lsa12": { q: {
    0: "A government program to help the poor by giving them free land, tools and seeds to start farming",
    1: "People ignore science words completely when they judge whether an explanation is good or bad",
    3: "Darwin's theory was wrong and should be removed from school books",
    4: "Models drop details, so the animal example is far too simple to use"
  }, x: {
    0: "The students were never fooled at all, because taking one class in neuroscience is enough to protect anyone from irrelevant brain words in any explanation they read",
    1: "Huxley rejected evolution completely in this lecture, so his words show that Darwin's theory was wrong from the very start and should be abandoned"
  } },
  "lsa13": { q: {
    1: "Builds subway maps and bus maps for large cities all around the world",
    4: "Outsiders never make mistakes, because they have no old habits to unlearn"
  }, x: {
    1: "It means that only biologists may enter, so the competition protects the field from outsiders and their untested new methods from other sciences"
  } },
  "lsa14": { q: {
    2: "Give up on the question entirely, because two conflicting fields cannot both be right",
    3: "Depth in one field, the deeper the better, without any other subject"
  }, x: {
    0: "Bacon thought there was only one science, so all the branches of the tree are really the same branch seen from different sides",
    1: "Only philosophy can answer this kind of question, so economics should not be used for it at all, and the student should start again",
    2: "Start again with a different question that only one field can answer, so that there is no conflict left to explain at the end"
  } }
}, {
  "lsa1": { q: {
    0: "神学・法学・医学・ラテン語・ギリシャ語・ヘブライ語の6つ",
    3: "どの宗教の人にも開かれていて、先生なしで自由に、好きなだけ学べること"
  }, x: {
    0: "国王が教会とけんかしてオックスフォードでの授業を禁じたので、教授たちには講義をする権利がそもそもなかったから",
    1: "本当の知識は科学だけなので、文学の訓練は大学からなくしてしまうべきだ",
    2: "ニュートンはケンブリッジの物理学科でずっと働いていたので、哲学者ではなく、今と同じ意味の科学者だった"
  } },
  "lsa2": { q: {
    1: "脳を冷やして、神経の細胞を速くはたらかせる",
    4: "イギリスの中央銀行であるイングランド銀行"
  }, x: {
    0: "天文学。人々は夜にそこに集まり、星や惑星の動きについて話し合ったから",
    1: "化学だけ。命令も取り下げも、コーヒーに何がふくまれ、それが飲む人の心と体にどう働いたか、どれだけ人をおこらせたかで決まったから"
  } },
  "lsa3": { q: {
    0: "だれをどちらのグループに入れるか考えなくてよいので、実験が安く、早く終わるから",
    1: "すべての生徒の点が大きく伸び、とくにいちばんできない生徒が多く助かった",
    4: "研修が無料だったので、社員がそれをあまり大事に思わず、まじめに受けなかったから"
  }, x: {
    0: "虫下しにはまったく何の効果もなかった。子どもの健康も学校への出席も、取り組みを始める前とまったく同じままだった",
    1: "関係のない試験のほうがこわれていたか、問題の作り方が悪かったので、その結果は捨ててよい"
  } },
  "lsa4": { q: {
    2: "王宮の有名な詩人が書いたもので、ことばが美しく、残す価値があるから",
    3: "昼の空が暗くなった、めずらしい皆既日食",
    4: "国の祝日の日付が、その嵐がくる間隔で決まっているから"
  }, x: {
    0: "その年は太陽が静かだった証拠として、2つとも数に入れずにのぞいてしまう",
    1: "定家が有名な歌人で、その日記はずっと信じられてきたので、書いたことはすべてくわしく正しいはずだから"
  } },
  "lsa5": { q: {
    0: "票を数えて、いちばん多くの人がえらんだ意見を正しいとすること",
    1: "江戸では将軍が紙をただで配っていたので、紙代がかからなかったから",
    3: "作者が作品を作るときに使った、筆や紙や絵の具などの道具",
    4: "パリのエッフェル塔の壁に、大きく描かれて、みんなに見えるように飾られた"
  }, x: {
    0: "講のほうが新しいので、何も確かめずにそのまま講の年を信じて、古い本に書かれた年はまちがいとして、自分のノートから全部消してしまう",
    1: "題名の数字はいつもただの象徴にすぎず、実際に何枚あるかとは関係がないので、組を数える意味はない"
  } },
  "lsa6": { q: {
    0: "本物のすべての細かいところを、そのまま正確にうつした1枚の写真",
    1: "線の色と、すべての駅の名前",
    2: "町ではけっして歩かず、路線図にあるとおり、いつも地下鉄に乗る",
    3: "複雑なモデルほど正しく、単純なモデルはかならずまちがう",
    4: "雲を1つ1つ見ないので正確でなく、まったく役に立たないので、もう使うべきではない"
  }, x: {
    0: "農民はもともと科学がきらいなので、どんなによい地図でも、どんなに役に立っても、かならず反対するということ",
    1: "ていねいな読み：店がデータを細かく読みすぎて、本物の客が見えなくなった"
  } },
  "lsa7": { q: {
    0: "ほかの分野の科学者が実験に使う、機械や道具を作ること",
    1: "王の側近と大臣だけに、国のふつうの人々の暮らしについての意見を聞いた",
    4: "精読（クロース・リーディング）の研究"
  }, x: {
    0: "1851年より前にはロンドンに呼び売りはいなかったので、メイヒューは本をおもしろくするために、大きな数を作り話で出した",
    1: "ロンドンで物売りをしていた子どもの正確な人数と、その子たちが1日にそれぞれいくらかせいでいたかという、町の地区ごと、年ごとのくわしい数字の表"
  } },
  "lsa8": { q: {
    0: "ローマの記録がまったく残っていないので、みな想像で書くしかないから",
    1: "昔の旅人がカメラでとった、ほろびたローマの町の古い写真",
    2: "本当の原因はたった1つだけで、それを今までまだだれも見つけられていないので、研究を続けるしかない",
    3: "いちばん有名な著者の説明を選ぶ。有名な歴史家のほうが、大きな問いではたいてい正しいから"
  }, x: {
    0: "気候の変化だけが、ローマがほろびたただ1つの本当の原因だったと、ここではっきり言っている",
    1: "2つの年のどちらかはうそにちがいないので、新しいほうの年だけを信じて、もう一方の年は、本からも自分のノートからもすぐに消してしまう"
  } },
  "lsa9": { q: {
    0: "川の水が、町の中で低いほうではなく、上り坂のほうへ流れているから",
    1: "漢江から魚がいなくなり、川がにごった",
    2: "市長と、市役所で働く人たちだけに聞けば、それで十分だ",
    3: "都心が何年も閉ざされ、車がまったく通れなくなってしまった"
  }, x: {
    0: "橋は石でできているか、それとも鉄でできているか、川の上に何本あり、それぞれの橋は何メートルの長さがあるか",
    1: "この講の内容と合っているときだけその報告を信じ、講と合わないところはまちがいとして、はじめから読まずにとばしてしまう"
  } },
  "lsa10": { q: {
    0: "音楽があったのは半分の社会だけで、残りは戦いのための太鼓だけだった",
    1: "曲がすっかり終わったあとの、しんと静かな時だけ",
    3: "言語を知らなかったので、どの歌もまったく見分けられなかった"
  }, x: {
    0: "今の人が音楽を好きかどうかと、いちばん人気のある歌が、どの国のどの歌手のもので、1年にどれだけの回数聞かれているか",
    1: "ダーウィンは音楽についてあまりに長く書きすぎて、読む人がその議論についていけなかった"
  } },
  "lsa11": { q: {
    0: "科学を使わずに、ものごとを感覚だけで説明すること",
    2: "道路の上を走っている車1台の重さと、その車の長さ",
    3: "物理学はもう完成しているので、学生の言うとおり、経済学はもうすぐ、すべて物理学とその法則に置きかえられる"
  }, x: {
    0: "どちらも、水は本物ではなく、いちばん小さな部分だけが、自然の中で本当にあるのだと言う",
    1: "化合物にはそもそも自分の性質がまったくないので、部分から導くものが、最初から何ひとつなかったから"
  } },
  "lsa12": { q: {
    0: "新しい薬を、たくさんの人をくじで2つに分けて、安全にためして確かめるための科学の方法",
    1: "専門家のほうが、神経科学のことばに、ほかのどの人よりもっとかんたんにだまされた",
    3: "優生学を、もう一度すべての学校できちんと必修として教えるべきだ",
    4: "モデルは細部を落とすので、動物の例は単純すぎる"
  }, x: {
    0: "神経科学の学生はまったくだまされなかった。神経科学の授業を1つとれば、関係のない脳のことばには、だれでももうけっしてだまされなくなる",
    1: "ハクスリーはこの講演で進化をまったく認めず、ダーウィンの理論がはじめからまちがいで、もう捨てるべきだと考えていた"
  } },
  "lsa13": { q: {
    1: "経済の教科書を自動で書き、その中のまちがいを直す",
    4: "外の人はまちがえることがなく、どんな問いにもいつも正しい答えを出すから"
  }, x: {
    1: "CASP には生物学者しか参加できないので、外の人の新しくてためされていない方法から、分野を守ることができる"
  } },
  "lsa14": { q: {
    2: "2つの分野の答えがぶつかるなら、その問いはあきらめて、べつの問いを選ぶ",
    3: "学校にいた年数と、それまでにとった単位の合計の数",
    4: "2つの分野の答えを、だいたい同じになるように合わせる"
  }, x: {
    0: "ベーコンは科学は1つしかないと考えたので、枝はすべて同じ1本の枝を、ちがう向きから見たものにすぎない",
    1: "この問いに答えられるのは哲学だけなので、経済学を使うのはもうやめて、はじめからやり直すべきだと言う",
    2: "2つの分野のぶつかりが出てしまったので、1つの分野だけで答えられる、べつのもっと小さな問いではじめからやり直す"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las101', '2027-04', {
  "lsa1": {"now":["A student picks a major but takes classes in other departments too.","Old universities began with a shared arts course before law, medicine or theology. Universities still mix a broad base with one deep field."],"nowj":["学生が専攻を決めつつ、ほかの学部の授業もとる。","昔の大学は、法学・医学・神学の前にみんなが学ぶ教養の課程から始まった。大学は今も、広い土台と1つの深い分野を組み合わせる。"]},
  "lsa2": {"now":["A news story about a new café chain could be covered by a scientist, an economist and an artist.","Natural sciences, social sciences, humanities and formal sciences ask different questions about the same thing. One topic still looks richer through several lenses."],"nowj":["新しいカフェチェーンのニュースを、科学者、経済学者、芸術家がそれぞれ取りあげられる。","自然科学、社会科学、人文学、形式科学は同じものに別の問いを向ける。1つのテーマは今も、いくつもの目で見るほど豊かになる。"]},
  "lsa3": {"now":["An app company shows a new button to half its users at random to see if it works.","Random assignment makes the groups alike, so the difference comes from the change. Lottery-style experiments still give the strongest evidence of cause."],"nowj":["アプリの会社が、新しいボタンをくじで半分の利用者にだけ見せて効果を確かめる。","くじで分けるとグループが似るので、ちがいは変化から来たとわかる。くじの実験は今も、原因を示すいちばん強い証拠になる。"]},
  "lsa4": {"now":["Researchers use old ship logs and diaries to rebuild past weather and storms.","When you cannot experiment on the past, you read records critically and compare them. The historian's method still helps science fill in missing data."],"nowj":["研究者が昔の船の日誌や日記から、過去の天気や嵐を組み立てなおす。","過去に実験できないときは、記録を批判的に読み、くらべる。歴史家の方法は今も、科学が足りないデータを埋める助けになる。"]},
  "lsa5": {"now":["Two friends argue about what the ending of a film really means.","The humanities read a work closely and support each reading with evidence from it. A good interpretation still points to details, not just feelings."],"nowj":["2人の友だちが、映画の結末の本当の意味について言い合う。","人文学は作品をじっくり読み、作品の中の証拠で読みを支える。よい解釈は今も、気持ちだけでなく細部を指し示す。"]},
  "lsa6": {"now":["A weather app shows a simple map with icons, not every detail of the sky.","Models keep what matters and drop the rest, so all are wrong but some are useful. People still need to know what a model leaves out."],"nowj":["天気アプリは空のすべてではなく、アイコンのある簡単な地図を見せる。","モデルは大事なところを残し、ほかを捨てるので、どれもまちがいだが役に立つものもある。人は今も、モデルが何を捨てたかを知る必要がある。"]},
  "lsa7": {"now":["A company reads survey numbers and then interviews a few customers to learn why.","Counting shows how common something is; listening shows what it means to people. Good research still often combines both."],"nowj":["会社がアンケートの数字を読み、そのあと数人の客に話を聞いて理由を知る。","数えればどれくらい多いかがわかり、聞けば人にとっての意味がわかる。よい研究は今も、両方を組み合わせることが多い。"]},
  "lsa8": {"now":["After a team loses, fans and experts give many different reasons.","Rome's fall had 210 proposed causes, showing big events rarely have one cause. People still need to weigh several causes instead of picking one."],"nowj":["チームが負けたあと、ファンも専門家も、さまざまな理由をあげる。","ローマの滅亡には210もの原因が出され、大きな出来事に1つの原因はめったにないと示した。人は今も、1つを選ぶより複数の原因をはかる必要がある。"]},
  "lsa9": {"now":["A city plans to tear down an old road and asks engineers, ecologists and residents for views.","Cheonggyecheon was judged by traffic, nature, history and money, and each lens saw something different. City projects still need many fields to be judged well."],"nowj":["市が古い道路を取りこわす計画を立て、技術者、生態学者、住民に意見を聞く。","清渓川は交通、自然、歴史、お金の目で判断され、それぞれ別のものが見えた。都市の計画は今も、よく判断するには多くの分野が要る。"]},
  "lsa10": {"now":["People across the world sing at weddings, games and lullabies.","Every known society makes music, often for dance, healing, love and babies. Shared uses of music still show common human needs."],"nowj":["世界中の人が、結婚式、試合、子守歌で歌う。","知られているすべての社会に音楽があり、踊り、治療、恋、赤ちゃんのために使われる。音楽の共通の使い方は今も、人に共通の必要を示す。"]},
  "lsa11": {"now":["A traffic jam forms even though no single driver wants it.","Some properties appear only when many parts interact, like wetness from many water molecules. Emergence still means you cannot explain everything by the smallest parts."],"nowj":["だれ1人望んでいないのに、渋滞ができる。","多くの水の分子から生まれる「ぬれ」のように、部分が多く関わって初めて出る性質がある。創発は今も、すべてを最小の部分で説明できないことを意味する。"]},
  "lsa12": {"now":["Someone uses a biology idea to argue that poor people deserve their fate.","Social Darwinism misused evolution to justify harm. Borrowing from another field still needs care about whether the idea really fits."],"nowj":["だれかが生物学の考えを使って、貧しい人はそうなって当然だと言う。","社会ダーウィニズムは進化論を悪用して害を正当化した。他の分野から借りるときは今も、本当に当てはまるかに気をつける必要がある。"]},
  "lsa13": {"now":["A medical breakthrough comes from a team of doctors, computer scientists and engineers.","Many big discoveries, like Kahneman's Nobel, came from crossing field borders. Mixed teams still find answers one field alone misses."],"nowj":["医療の大発見が、医師、計算機科学者、技術者のチームから生まれる。","カーネマンのノーベル賞のように、大発見の多くは分野の境をこえて生まれた。混ざったチームは今も、1つの分野だけでは見のがす答えを見つける。"]},
  "lsa14": {"now":["A job ad asks for deep skill in one area plus the ability to work with other teams.","T-shaped learning means one deep field and a broad sense of others. Employers and teams still value both depth and breadth."],"nowj":["求人が、1つの分野の深い力と、ほかのチームと協力する力を求める。","T字型の学びは、1つの深い分野と他の分野への広い感覚のこと。雇い主やチームは今も、深さと広さの両方を大事にする。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las101', '2027-04', {
  "lsa2": {"0":["A student wonders why people in a crowd often fail to help a stranger in trouble. Which big question is this?","Why do people and groups act as they do?",["How does nature work?","What does a poem mean?","How can we build a machine that works?"],"The social sciences study people and groups and ask why they act as they do; nature is for the natural sciences and meaning for the humanities."],"3":["A reader asks what a 1,000-year-old poem meant to the people who first heard it. Which big question is this?","What do human works and experiences mean?",["How does nature work?","Why do groups act as they do?","How can we build something that works?"],"The humanities study meaning: what poems, pictures, rituals and experiences mean to people."]},
  "lsa3": {"0":["A school gives a new reading program to classes picked by a coin toss, not by the principal. Why does this make the test strong?","Chance makes the groups alike in other ways, on average, so the treatment is the main difference",["It makes the experiment cheaper and faster, because nobody has to choose who goes into which group","It guarantees the treatment will work","It lets the researcher choose the best people for each group"],"A lottery cannot favor anyone, so on average the two groups start alike; then the treatment is the main difference left."]},
  "lsa4": {"0":["Imagine you find two letters that describe the same battle very differently. What is the historian's basic method here?","Find sources, ask who wrote them and why, and compare them",["Run experiments with two random groups","Build machines to test ideas","Ask people only what they feel today"],"Historians cannot rerun the past, so they collect sources, ask who made each and why, and test them against each other."]}
}, {
  "lsa2": {"0":["ある学生が、群衆の中ではなぜ人が困っている他人を助けないことが多いのかを考える。これはどの大きな問い？","人や集団はなぜそう行動するのか",["自然はどう動くのか","その詩は何を意味するのか","うまく動く機械をどう作るか"],"社会科学は人と集団を調べ、なぜそう行動するかを問う。自然は自然科学、意味は人文学。"],"3":["ある読者が、千年前の詩が最初に聞いた人びとにとって何を意味したかを問う。これはどの大きな問い？","人の作品や経験は何を意味するか？",["自然はどう動くか？","集団はなぜそう行動するか？","うまく動くものをどう作るか？"],"人文学は意味を調べる。詩・絵・儀式・経験が人にとって何を意味するか。"]},
  "lsa3": {"0":["ある学校が新しい読書プログラムを、校長が選ぶのでなくコイン投げで選んだクラスに与える。これでなぜ実験が強くなる？","偶然のおかげでほかの点では平均してそっくりになり、処置がおもなちがいになるから",["だれをどちらのグループに入れるか考えなくてよいので、実験が安く、早く終わるから","処置が必ず効くようになるから","研究者が各グループに最適な人を選べるから"],"くじはだれもひいきできないので、平均すると2つの組は同じ状態で始まる。すると、残るおもなちがいは処置だけになる。"]},
  "lsa4": {"0":["同じ戦いをまったくちがうように書く2通の手紙を見つけたとする。ここでの歴史家の基本の方法は？","史料を見つけ、だれがなぜ書いたかを問い、くらべる",["くじで分けた2つのグループで実験する","機械を作って考えをためす","今の気持ちだけを人に聞く"],"歴史家は過去をやり直せない。だから史料を集め、だれがなぜ作ったかを問い、たがいにくらべて確かめる。"]}
});

/* 2026-12-19 ひびき「教養学入門のコンテンツを強化」（4月版に足す。まだ出ていない版で、先に選んだ学生だけが学んでいる）：
   ・本文：14講とも 1講＝約10分の量（英語200〜240語・日本語550〜650字）に足りなかったので、各講の終わりに深める段落を1つ（TW_EDA）。
     7つの自由学芸とのつながり（第1・5・6・10・12・14講）、史料批判（第4講）、実験の公平さ（第3講）、数字の3つの問い（第7講）、くらべる相手（第8・9講）、創発の実験（第11講）、翻訳（第13講）。
   ・科目のレポート（第14講、LA_FMT.pp / ppj）：本当の問いを3つ以上の分野で見る。見本3段階。点にならない */
TW_EDA('las101', '2027-04', {"lsa1": ["The big split came", "The seven arts have not vanished. Grammar, logic and rhetoric still shape every good essay: grammar makes a sentence clear, logic makes an argument hold, and rhetoric makes it persuade. The other four were all about number: number itself, number in space (geometry), number in time (music) and number in space and time (astronomy)."], "lsa2": "The four families are a map, not walls. Medicine joins natural science with care for people, and psychology sits between the natural and the social sciences. With a new question, ask which family it belongs to first, and which others it also touches.", "lsa3": "Experiments also raise questions of fairness: is it right to give a helpful pill to only half the children? In the Kenya deworming study, schools joined the program over several years, so every school got the pills in the end; the lottery only decided who got them first.", "lsa4": "Reading records also means asking what they leave out. Teika was a court poet, not an astronomer, and he wrote down what frightened him. Rain gauges stood where officials worked, not everywhere. Historians call this source criticism: before using a record as data, ask who made it, why, and what it could not see.", "lsa5": "Rhetoric, one of the seven liberal arts, began as the study of how words move an audience. Interpretation is its other side: noticing how a work tries to move you. You use it daily, reading a friend’s message or an ad: look closely, learn the context, and ask how others read it.", "lsa6": ["Economists, climate scientists", "Beck’s map is also a lesson in geometry. It keeps the order of the stations and where lines meet, but throws away distance and direction. Mathematicians call the study of shape that keeps only such connections topology. Choosing what to keep is the first decision in any model."], "lsa7": "Before you trust any number, ask three questions. Who was counted, and who was left out? How was the question worded? Compared with what? A survey asking \"Do you feel lonely?\" and one asking \"On how many days last week did you feel lonely?\" can give very different answers about the same people.", "lsa8": "One test for any explanation comes from the East. The Eastern Roman Empire faced many of the same problems, yet it lasted almost a thousand more years, until 1453. A good account of the West’s fall must also explain why the East survived.", "lsa9": "A fair judgment also needs a comparison. Compared with what? The old elevated road was aging and needed costly repairs, so the real choice was not \"stream or nothing\" but \"stream or a rebuilt highway\". Asking \"compared with what?\" helps in every field.", "lsa10": ["Each field answers a different", "Music was one of the seven liberal arts because of number: an old story says Pythagoras noticed that strings with simple length ratios, such as 2 to 1 or 3 to 2, sound good together."], "lsa11": ["So each level needs", "Emergence can be watched. In a 2008 experiment in Japan, 22 cars drove around a circular track; with no accident and no narrow point, a jam soon appeared and moved backward. Still, \"the whole is more than its parts\" is not an explanation by itself; good research shows how the pattern comes from the parts."], "lsa12": "Logic, one of the seven liberal arts, gives the first warning a name. In 1739 the philosopher David Hume noticed that writers slide from what \"is\" to what \"ought\" to be without giving a reason. Catching that slide is one of the most useful skills in any field.", "lsa13": "Crossing a border also takes translation. Kahneman and Tversky published their main theory in 1979 in Econometrica, a leading economics journal, using the economists’ own language of choices and probabilities. An idea from outside is heard best when it speaks the language of the field it hopes to change.", "lsa14": ["This course gave you", "The T is an old idea. Medieval students also built breadth first, with the seven liberal arts, before going deep in law, medicine or theology. A rule for today: deepen one bar, and each term take one small step sideways, such as one course from another family."]}, {"lsa1": ["大きく分かれたのは", "7つの自由学芸は消えていません。文法・論理・修辞は、今も文章の土台です。文法は文をはっきりさせ、論理は主張を支え、修辞は人を動かします。残りの4つは、どれも数の学びでした。数そのもの（算術）、空間の数（幾何）、時間の数（音楽）、空間と時間の数（天文学）です。"], "lsa2": "4つのなかまは地図で、壁ではありません。医学は自然科学と人へのケアを合わせ、心理学は自然科学と社会科学のあいだにあります。新しい問いに出会ったら、まずどのなかまの問いかを考え、ほかにどのなかまにふれるかも考えましょう。", "lsa3": "実験には、公平さの問いもあります。役に立つ薬を、半分の子どもにだけ配ってよいのでしょうか。ケニアの虫下しの研究では、学校が何年かに分けて順に加わり、最後にはどの学校も薬を受けとりました。くじが決めたのは、だれが先に受けとるかだけだったのです。", "lsa4": "記録を読むことは、記録が何を書いていないかを問うことでもあります。定家は宮廷の歌人で、天文学者ではなく、自分がこわかったことを書きました。雨量計は役人のいる所に置かれ、どこにでもあったわけではありません。歴史家はこれを史料批判と呼びます。記録をデータとして使う前に、だれが、なぜ作り、何が見えなかったのかを問うのです。", "lsa5": "7つの自由学芸のひとつ修辞学は、ことばが聞き手をどう動かすかの学びとして始まりました。解釈はその裏側で、作品が自分をどう動かそうとしているかに気づく力です。友だちのメッセージや広告を読む時も、毎日使っています。よく見る、背景を知る、ほかの人がどう読んだかを問う、の3つです。", "lsa6": ["経済学者・気候の研究者", "ベックの地図は、幾何学の授業でもあります。駅の順番と、線がどこで交わるかは残し、距離と向きは捨てています。このようなつながりだけを残して形を調べる数学を、トポロジー（位相幾何学）と呼びます。何を残すかを選ぶことが、どのモデルでも最初の決定です。"], "lsa7": "数字を信じる前に、3つ問いましょう。だれが数えられ、だれがもれたか。問いはどんなことばだったか。何とくらべているか。「孤独を感じますか」と聞く調査と、「先週、孤独を感じたのは何日でしたか」と聞く調査では、同じ人たちについて、まったくちがう答えが出ることがあります。", "lsa8": "どの説明にも使える確かめ方が、東にあります。東ローマ帝国も同じような問題の多くにぶつかりましたが、それからさらに千年近く、1453年まで続きました。西が滅びた理由をうまく説明するなら、東がなぜ生き残ったかも説明できなければなりません。", "lsa9": "公平に判断するには、くらべる相手も必要です。何とくらべるのか。古い高架道路は古くなり、高い修理代がかかるところでした。だから本当の選択は「川か、何もしないか」ではなく、「川か、道路を作り直すか」でした。「何とくらべて？」と問うことは、どの分野でも役に立ちます。", "lsa10": ["分野ごとに、ちがう「なぜ」", "音楽が7つの自由学芸に入っていたのは、数のためです。古い話では、ピタゴラスが、長さが2対1や3対2のようなかんたんな比になる弦は、いっしょに鳴らすと美しく聞こえることに気づいたといいます。"], "lsa11": ["だから、どの段階にも", "創発は目で見られます。2008年の日本の実験で、22台の車が円いコースを走りました。事故も細い所もないのに、すぐ渋滞が生まれ、後ろへ動きました。ただ「全体は部分の和以上」と言うだけでは説明になりません。よい研究は、形が部分からどう生まれるかを示します。"], "lsa12": "7つの自由学芸のひとつ論理学は、1つめの注意に名前をつけています。1739年、哲学者デイヴィッド・ヒュームは、書き手が「である」から「べきである」へ、理由なしにすべりこむことに気づきました。", "lsa13": "境をこえるには翻訳もいります。2人は理論を、経済学の一流誌に経済学者のことばで発表しました。外からの考えは、相手の分野のことばで話すとよく届きます。", "lsa14": ["この科目は、地図と", "T字は、古い考えの新しい形です。中世の学生も、まず7つの自由学芸で広さを作り、そのあと法学・医学・神学で深く進みました。今の実用的なきまりはこうです。ふだんは1本のたての棒を深め、学期ごとに1歩だけ横へ出る。ほかのなかまの科目を1つ、または本を1冊。"]});
TW_EDF('las101', '2027-04', { lsa14: { pp: {"q": "Choose one real question you care about, from the news, your city, your work or your life. In 200–400 words, look at it through at least three fields from this course. For each field, say what question it asks and what kind of evidence it would use (an experiment, records, interpretation, a model, counting or listening), and what exactly it would measure or read. Then say where the fields agree, where they conflict, and what is still unknown. End with one question that only a team from different fields could answer, and name one trap from this course you will avoid.", "n": [200, 400], "ck": ["A real, narrow question, not a broad topic such as \"the environment\"", "At least three fields, each with its own question", "The kind of evidence for each field, and what it would measure or read", "At least one agreement, one conflict and one thing still unknown", "Ends with a cross-field team question and one named trap (a value taken from a fact, borrowed prestige, reducing everything to one level, or a model used beyond what it kept)"], "a": [["A: clear and connected", "My question: why are so many convenience-store lunch boxes in my neighborhood thrown away unsold, and what would cut the waste? Economics asks how stores decide how many to order. Its evidence is counting: daily sales and waste records from a few stores, before and after a change such as an evening discount. Psychology asks why shoppers skip a box near its time limit. It would run an experiment: put one of two labels on boxes at random, \"best before 9 p.m.\" or \"good to eat today\", and count which sells more. The humanities ask how the idea of \"fresh\" is built; they would read old ads and store rules. Engineering asks whether an ordering model could predict demand better. The fields agree that the waste comes from many small choices, not one villain. They conflict on the fix: economists expect discounts to work, but psychologists warn that discounts may teach shoppers to wait for the evening. Still unknown: how much of the \"waste\" is later eaten by staff or given away. Team question: which mix of label wording and discount time cuts waste most without lowering store income? Trap to avoid: taking a value from a fact. Even if waste is cheap for the store, that does not decide whether it is right.", "A real, narrow question; four fields, each with its own question and evidence; one agreement, one conflict and one unknown; a team question; a named trap."], ["B: correct but thin", "Food waste is a big problem. Economics says stores order too much. Psychology says people want fresh food. History says people used to waste less. All the fields agree that we should waste less, so the government should make a law.", "Three fields are named, but there is no evidence for any of them, no conflict and no unknown, and it jumps from facts to a law without a reason."], ["C: not yet", "Liberal studies is important because problems are complex. We need many fields and T-shaped people. I want to learn more fields in the future.", "It describes the course instead of using it on a real question."]]}, ppj: {"q": "ニュース・自分の町・仕事・暮らしから、気になる本当の問いを1つ選ぶ。500〜1000字で、この科目の分野を3つ以上使って見る。分野ごとに、どんな問いを立て、どんな証拠（実験・記録・解釈・モデル・数える・聞く）を使い、具体的に何を測るか読むかを書く。次に、分野どうしがどこで一致し、どこでぶつかり、何がまだ分からないかを書く。最後に、ちがう分野のチームでしか答えられない問いを1つ書き、この科目のわなを1つあげて、さけると書く。", "n": [500, 1000], "ck": ["「環境」のような広い話題でなく、本当の、しぼった問いになっている", "分野が3つ以上あり、それぞれ自分の問いを持っている", "分野ごとの証拠の種類と、何を測るか読むかを書いている", "一致を1つ、ぶつかりを1つ、まだ分からないことを1つ示している", "分野をこえたチームの問いで終わり、わなを1つ名前で示している（事実から価値を引き出す・借りた権威・すべてを1つの段階にへらす・モデルを残したもの以上に使う）"], "a": [["A：はっきりして、つながっている", "問い：近所のコンビニの弁当は、なぜ多くが売れ残って捨てられるのか。どうすればへらせるか。経済学は、店がいくつ仕入れるかをどう決めるかを問う。証拠は数えること。いくつかの店の毎日の売り上げと廃棄の記録を、夜の値引きのような変化の前と後でくらべる。心理学は、客がなぜ時間ぎりぎりの弁当をさけるかを問う。実験をする。2つのラベル「夜9時までにお早めに」と「今日中ならおいしく食べられます」を弁当にくじではり、どちらが多く売れるか数える。人文学は「新鮮」という考えがどう作られたかを問い、昔の広告や店のきまりを読む。工学は、仕入れのモデルで売れる数をもっとよく予測できるかを問う。分野が一致するのは、廃棄は1人の悪者でなく、たくさんの小さな選択から生まれるという点。ぶつかるのは直し方で、経済学者は値引きが効くと考えるが、心理学者は、値引きは客に夜まで待つくせをつけるかもしれないと注意する。まだ分からないのは、「廃棄」のうち、あとで店員が食べたり、だれかにあげたりする分がどれだけあるか。チームの問い：店の収入を下げずに廃棄をいちばんへらす、ラベルのことばと値引きの時間の組み合わせはどれか。さけるわな：事実から価値を引き出すこと。廃棄が店にとって安くても、それが正しいかどうかは決まらない。", "本当の、しぼった問い。4つの分野それぞれに問いと証拠がある。一致・ぶつかり・まだ分からないことが1つずつ。チームの問いと、名前のあるわな。"], ["B：正しいが、うすい", "食品ロスは大きな問題だ。経済学は店が仕入れすぎだと言う。心理学は人が新鮮な食べ物をほしがると言う。歴史は昔の人はむだが少なかったと言う。どの分野も、むだをへらすべきだという点で一致するので、政府は法律を作るべきだ。", "分野は3つあるが、どれにも証拠がなく、ぶつかりも、まだ分からないこともない。事実から、理由なしに法律へとんでいる。"], ["C：まだ", "問題は複雑なので、教養学は大切だ。いろいろな分野とT字型の人が必要だ。これからもっと多くの分野を学びたい。", "本当の問いに使わず、科目の説明になっている。"]]} } });

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las101', '2027-04', {"lsa3":{"1":["A charity plans to give free textbooks to every pupil in rural schools where many children cannot yet read the language the books are written in. What is the most likely result?","Average scores barely rise; mainly the strongest readers benefit",["All pupils improve greatly, and the weakest pupils gain the most of all","Scores fall for everyone","Absence drops by a quarter"],"In Kremer's randomized study in Kenya, textbooks helped mainly students who were already strongest, because many others could not yet read the books."],"3":["Children in one region often miss school because intestinal worms make them ill. Which cheap step would most likely raise attendance?","Giving children deworming pills",["Giving out free textbooks","Paying teachers more","Shortening the school day so that sick children can rest at home in the afternoon"],"In the Kenya deworming study, removing the cause of illness cut school absence by about a quarter."]},"lsa7":{"0":["A city wants to know what share of its residents feel lonely and how this changes with age. Which kind of research fits best?","Quantitative research: a survey that counts and measures many people",["Living with one family for a year","Interpreting a poem about loneliness","Interviewing three friends at length about how loneliness feels in their daily lives"],"\"What share\" and \"how it changes with age\" are questions about how common something is, which counting many people answers."]},"lsa10":{"0":["Researchers looked at songs from 315 societies and found music in every one, often used to soothe babies, dance, heal and court. What does this most strongly suggest?","Music is likely part of human nature, not one culture's invention.",["Music was invented in Europe and spread.","All music sounds the same, so nobody can tell songs from different cultures apart.","Only rich countries sing."],"If music appears everywhere and for similar jobs, biology as well as culture is likely involved."]},"lsa12":{"1":["An app ad says: \"Brain scans show our app activates your frontal lobe, so it builds focus.\" The brain words add no real evidence. Why might many people still find the claim convincing?","Words from a respected science can make a weak explanation feel stronger.",["Brain scans always prove that a product works.","Experts are fooled by brain words more easily than anyone else who reads the ad.","People ignore science words."],"In Weisberg's 2008 study, adding irrelevant neuroscience words made bad explanations seem more satisfying to non-experts: prestige from one field leaked into another."]}}, {"lsa3":{"1":["ある慈善団体が、農村の学校の全生徒に無料の教科書を配る計画を立てる。でも多くの子どもは、本のことばをまだ読めない。いちばんありそうな結果は？","平均の点はほとんど上がらず、助かるのはおもによく読める生徒",["すべての生徒の点が大きく伸び、とくにいちばんできない生徒がいちばん助かる","全員の点が下がる","欠席が4分の1へる"],"ケニアでのクレーマーたちのくじ分けの研究では、教科書が助けたのはおもにもともと強い生徒だった。多くの生徒は本をまだ読めなかったから。"],"3":["ある地方では、おなかの寄生虫で子どもが病気になり、学校をよく休む。出席をいちばんふやしそうな安い手は？","子どもに虫下しの薬を配る",["教科書を無料で配る","先生の給料を上げる","病気の子どもが午後は家で休めるように、学校の1日を短くする"],"ケニアの虫下しの研究では、病気の原因をとりのぞくと、欠席が約4分の1へった。"]},"lsa7":{"0":["ある市が、さびしいと感じる住民がどれくらいいて、年れいでどう変わるかを知りたい。いちばん合う研究は？","量的研究：多くの人を数えて測るアンケート",["ひとつの家族と1年暮らす","さびしさの詩の意味を解釈する","3人の友だちに、毎日の暮らしでさびしさがどう感じられるかを、時間をかけて聞く"],"「どれくらい」「年れいでどう変わるか」は、何がどれくらいよくあるかの問いなので、多くの人を数えると答えられる。"]},"lsa10":{"0":["研究者たちが315の社会の歌を調べると、どの社会にも音楽があり、赤ちゃんをあやす、おどる、いやす、恋をするのによく使われていた。これがいちばん強く示すことは？","音楽は、ある文化の発明というより、人間の性質の一部らしい。",["音楽はヨーロッパで生まれて広まった。","どの音楽も同じに聞こえるので、ちがう文化の歌を聞き分けることはできない。","歌うのはゆたかな国だけ。"],"音楽がどこにでもあり、同じような役目に使われるなら、文化だけでなく生物としての人間も関わっているらしい。"]},"lsa12":{"1":["アプリの広告に「脳の画像で、このアプリが前頭葉を働かせると分かった。だから集中力がつく」とある。脳のことばは何の証拠も足していない。それでも多くの人が納得しやすいのはなぜ？","尊敬される科学のことばがあると、弱い説明でも強く感じられるから。",["脳の画像は、商品が効くことをいつも証明するから。","広告を読むほかのだれよりも、専門家のほうが脳のことばにだまされやすいから。","人は科学のことばを無視するから。"],"ワイズバーグの2008年の研究では、関係のない神経科学のことばを足すと、専門家でない人には悪い説明がより納得できるものに見えた。ある分野の権威が、別の分野にもれ出る。"]}});
/* 2026-12-21 ひびき「なにが２番目かはそれほど大事なのか」（「4つの手順の2つめは？」を見て）・「覚えてないと答えられないものは良いものではない」：手順の順番や研究の中身を覚えているかだけを聞く問いを、場面で使って考える問いに書きかえる（研究・順番・呼び名は「なぜ」へ） */
TW_EDR('las101', '2027-04', {
  lsa10: { 1: ["Mina's heart starts to race a few seconds before the chorus of her favorite song begins. What does the lecture's dopamine finding suggest is happening?", "Her brain is releasing dopamine as it waits for a peak it expects", ["Her brain is calming down, since dopamine comes after a song ends", "Her body is reacting to the loud sound, not to the song she likes", "Her brain is releasing dopamine because the song is new and surprising"], "In the study, dopamine was released at the peak moments of a favorite song and also in the seconds before them, while listeners waited for a peak they knew was coming. Expecting a reward can itself release dopamine."] },
  lsa7: { 4: ["A city surveys 2,000 people about loneliness and then interviews 30 of them at length. What does the second step add that the survey alone cannot?", "What loneliness means to people and how it happens in their lives", ["A more exact count of how many residents feel lonely in the city", "Proof of what causes loneliness, as a random experiment would give", "A check that the survey questions were translated correctly"], "This design is called mixed methods: the survey counts how common something is, and the interviews show what it means and how it happens. Together they cover each other's blind spots."] },
  lsa14: {
    1: ["Jun wants to know why so many young people in his city feel lonely. Before measuring anything, he lists psychology, sociology and urban planning. What does listing the fields help him avoid?", "Missing a cause that his favorite field would not see", ["Having to choose a question that he truly cares about", "Collecting too much data from a single big survey", "Disagreeing later with the experts in psychology"], "Listing the fields that could help keeps you from seeing a question only through the one lens you already know. Each field notices different causes: psychology the feelings, sociology the ties between people, urban planning the places where people can meet."],
    4: ["For his loneliness question, Jun writes: psychology would measure feelings with a loneliness scale, sociology would count how often people meet friends, and urban planning would map parks and cafés. Why write this down before looking for answers?", "It makes clear what evidence each field needs, so their answers can be compared later", ["It shows which of the three fields is right before the data have been collected", "It lets him skip the fields whose methods are too hard for a beginner to use", "It joins the three fields into one shared method, so a single study is enough"], "Writing what each field would measure or read turns a vague question into concrete evidence. Because each field's evidence is named in advance, the answers can be laid side by side at the end, to see where they agree, where they conflict and what is still missing."] }
}, {
  lsa10: { 1: ["ミナは、好きな曲のサビが始まる数秒前から胸がどきどきする。この講のドーパミンの研究から考えると、何が起きている？", "来ると分かっている山場を待ちながら、脳がドーパミンを出している", ["曲が終わったあとに出るドーパミンで、脳が落ちつこうとしている", "体が大きな音に反応していて、好きな曲かどうかとは関係がない", "その曲が新しくて意外なので、脳がドーパミンを出している"], "研究では、ドーパミンは好きな曲のいちばんよいところと、その数秒前、来ると分かっている山場を待つ間にも出ていた。ごほうびを待つこと自体が、ドーパミンを出すことがある。"] },
  lsa7: { 4: ["ある市が、さびしさについて2,000人にアンケートをし、そのうち30人に長いインタビューをした。2つめの調査は、アンケートだけでは分からない何を足す？", "さびしさが人にとって何を意味し、暮らしの中でどう起きるか", ["さびしいと感じる住民の数を、もっと正確に数えた結果", "くじの実験のように、何がさびしさの原因かを示す証拠", "アンケートの質問がきちんと訳されていたかどうかの確認"], "この組み合わせを混合研究法とよぶ。アンケートはそれがどれだけ多いかを数え、インタビューはそれが何を意味し、どう起きるかを見せる。2つで、たがいの見えないところをおぎなう。"] },
  lsa14: {
    1: ["ジュンは、自分の町の若い人がなぜさびしいと感じるのかを知りたい。何かを測る前に、心理学・社会学・都市計画をあげた。こうして分野をあげておくと、何をさけられる？", "自分の好きな分野からは見えない原因を見のがすこと", ["自分が本当に気になる問いを選ばなければならないこと", "1つの大きなアンケートから多すぎるデータを集めること", "あとで心理学の専門家と意見がくいちがうこと"], "役立ちそうな分野をあげておくと、知っている1つの見方だけで問いを見ることをふせげる。心理学は気持ち、社会学は人のつながり、都市計画は人が会える場所というように、分野ごとに見える原因がちがう。"],
    4: ["ジュンは、さびしさの問いについて「心理学はさびしさの尺度で気持ちを測る。社会学は友だちと会う回数を数える。都市計画は公園やカフェを地図にする」と書いた。答えをさがす前に、これを書くのはなぜ？", "分野ごとにどんな証拠が要るかがはっきりし、あとで答えをくらべられるから", ["データを集める前に、3つのうちどの分野が正しいかが分かるから", "方法がむずかしすぎる分野を、はじめからとばせるようになるから", "3つの分野を1つの同じ方法にまとめて、1回の調査ですませられるから"], "それぞれの分野が何を測り、何を読むかを書くと、ぼんやりした問いが具体的な証拠になる。先に決めておくので、最後に答えをならべて、合うところ・ぶつかるところ・まだ足りないところを見られる。"] }
});

/* 2026-12-21 ひびき「教養学入門の講座を改善してほしい」：まちがいの選択肢を、中身を知らなくても消せるもの（ありえない話・まちがいにだけ「必ず・だけ」・1つだけ長い）から、ありがちな思いちがいに書きかえる。問い・答え・なぜはそのまま */
TW_EDB('las101', '2027-04', {"lsa1":{"q":{"0":["Grammar, rhetoric, logic, arithmetic, geometry, law and medicine","Theology, law, medicine, philosophy, history, music and astronomy","Grammar, rhetoric, poetry, history, ethics, arithmetic and physics"],"1":["Universities had more students, so they split them into smaller groups by subject","Governments paid each department to train workers for one kind of job","Printed textbooks made each subject easy to teach apart from the others"],"2":["Engineers should lead the work, since safer roads matter most, and the other fields can follow later.","The city should simply copy the traffic laws of the country with the fewest deaths.","Each department should study its own part and report separately to the city."],"3":["Generous and open-minded: learning that welcomes many points of view","Free from the church: subjects that could be taught without religion","Freely chosen: subjects a student could pick instead of required ones"],"4":["The University of Bologna (1088), which was run by its students","Oxford's colleges, where tutors taught small groups of students in weekly meetings","The medieval arts faculty, which taught the seven liberal arts"]},"x":{"0":["Students arrived too poorly prepared in Latin and Greek to follow lectures, so professors stopped trying","The church controlled what could be taught, so professors avoided subjects that might cause trouble with the bishops and the king of England","Professors were paid so little that they had to take second jobs outside the university to live"],"1":["Science should come first, and literature can be added later for those who have time","Knowing a little about many fields is better than going deep in one of them, as a training of the mind","Literary training is safer than science, because it teaches students how to think"],"2":["The classmate is right: Newton wrote about ideas, so he belongs with philosophers, not scientists","Newton was a scientist, because what makes someone a scientist is doing experiments, whatever the era","Newton was both, because in his time universities already had separate departments for natural science and for philosophy"]}},"lsa2":{"q":{"0":["How does the human brain process what we see?","What makes some actions right and others wrong?","How can we design a safer public space?"],"1":["It adds energy, since coffee is high in calories that the brain burns","It raises melatonin, the hormone that tells the body it is daytime","It fills the adenosine receptors so they send a stronger \"awake\" signal"],"2":["The humanities","The natural sciences","The applied sciences"],"3":["Why do people and groups act as they do?","How does the natural world work and change?","How can we build something that works well?"],"4":["The central bank, the Bank of England","The newspaper The Times of London","The trading house East India Company"]},"x":{"0":["Economics: the price of one penny shows the coffeehouses were a cheap business model","Chemistry and medicine: they explain how caffeine made people in the coffeehouses more alert and talkative","Linguistics: it studies how the word \"university\" came to mean a place of learning"],"1":["Chemistry and medicine (what coffee does to the body and mind) and law (whether a king could legally close a private shop owned by one of his subjects)","Religious history (why the church disliked coffee) and engineering (how many coffeehouses London's streets could hold)","Literature (the poems that praised coffee) and geography (where the coffee beans were grown and how they were shipped)"]}},"lsa3":{"q":{"0":["A coin toss puts more classes in the program, so the result is based on more students","Chance makes sure the program goes to the classes that need it most, so its effect on reading is larger and easier to see","A coin toss is fair to the classes, so no teacher can complain that the choice was unjust"],"1":["Scores rise most for the weakest readers, who had no books before","Scores rise a little, with weak and strong readers gaining equally","Attendance rises sharply, because pupils are proud to own books"],"2":["Wars are too rare to give enough numbers for a test","Economic data from wartime are usually kept secret","Historians study the past, so they do not use numbers"],"3":["Giving out free textbooks","Paying teachers a bigger bonus","Building schools closer to homes"],"4":["The training was too short to change how the workers worked","The workers learned new skills, which cannot be measured by output","The results came too soon for the training to have had an effect"]},"x":{"0":["The news story is fair: children who attend school more learn more, so the pills must have raised their test scores too, even if the first studies missed it","The pills helped health but not schooling, so the programs failed and the money should have gone elsewhere","The committee's report is about a different set of studies, so it cannot tell us anything about the Kenyan story"],"1":["The bonuses worked: higher scores on the bonus exams show that the students learned more","The unrelated exams were harder than the bonus exams, so a real gain in learning on them was too small to see in the scores","Teachers worked harder for money, which shows that pay is the best way to improve schools"]}},"lsa4":{"q":{"0":["Choose the letter from the more important person and trust it","Average the two stories to find the middle version","Trust the letter written later, since it had more facts"],"1":["Together they dated the diary to the right year","Together they showed a large volcano had erupted","Together they showed the comet Teika saw was real"],"2":["It is one of the oldest records of daily temperature in Asia","It shows that the monsoon rains stayed the same for 500 years","It recorded each typhoon that reached Korea over those centuries"],"3":["A bright comet passing across the sky for weeks","A dark spot on the Sun, seen through the clouds","A total eclipse of the Sun over Kyoto at noon"],"4":["Such a storm could change the weather for many years","Such a storm could make the Earth's ozone layer vanish","Such a storm could cause large earthquakes on Earth"]},"x":{"0":["As two witnesses whose exact agreement, word for word, makes the event more certain","As two separate witnesses, but each worth less because they are short","As evidence against the event, since copied words suggest a made-up story"],"1":["Teika was a careful court poet, and a respected writer's diary is reliable evidence on its own for the events it reports","Both records were written in Chinese characters, so scholars could compare their words directly with each other","The two records describe the very same thing, a red light seen in the night sky over the capital, in almost the same words and in the same order"]}},"lsa5":{"q":{"0":["Experiment: testing ideas about works by comparing randomly chosen groups","Appreciation: describing honestly how a work makes you feel, without needing proof","Surveying: asking many people which works they like and counting them"],"1":["Hokusai was already famous, so many people paid him in advance for each print","Edo shops sold prints as tourist souvenirs, so the government lowered taxes on them","Blue paint from Japanese plants was cheap, and each print was colored by hand quickly"],"2":["An interpretation must match what most viewers feel","An interpretation must first be approved by experts","An interpretation must be about the artist's own life"],"3":["How the artist first planned the work","What the first buyer paid for the work","How well the work has been kept safe"],"4":["Van Gogh copied the wave in one of his oil paintings","The British Museum bought it before it was sold in Japan","It was printed on French stamps for a Paris world's fair"]},"x":{"0":["Trust the older book, because writers closer to Hokusai's time had better access to the real dates and to the people who knew him","Trust the lecture without checking, because newer sources usually fix the mistakes found in older books","Split the difference and write in your notes that the wave was made about halfway between the two dates given"],"1":["The friend is right: a title is set by the artist, so the set must have exactly the number of prints that its title names","Seidlitz must be counting later copies, since a famous set's title would not be kept if it were wrong","A title shows how many prints were planned, so the extra ten must have been made by other artists"]}},"lsa6":{"q":{"0":["A smaller copy of something real that keeps each part, just at a smaller size","A theory that has been proven true by many experiments, so it can be trusted","An ideal example of something, showing how that thing should be rather than how it really is"],"1":["The station names and the transfer points","The river Thames and the street names","The colors that told the different lines apart on the map"],"2":["Take the train, because stations that look far apart usually are far apart","Trust the subway map, because official maps are drawn to the right scale","Count the stations between them, since stations are evenly spaced"],"3":["All models are useful, but some are wrong","All models are simple, so none are useful","The best model is the one with most detail"],"4":["It is useless, because a model that ignores single clouds cannot be accurate for rain","It is right, because a model that forecasts the rain well must describe the weather correctly in fine detail","Add single clouds to the model before using it, because more detail makes it more accurate"]},"x":{"0":["Farmers distrust new science, so even a very good map is useless unless the local people are willing to accept it","The bigger a map, the more accurate it is, so Mein Herr's map was the best one ever made","Using the country as its own map shows that the real thing is the best model of itself"],"1":["Random assignment: the shop chose its customers by chance instead of by need","Reductionism: the shop tried to explain its customers by their very smallest parts, one feature at a time","Emergence: the customers as a group behaved differently from each single one"]}},"lsa7":{"q":{"0":["Qualitative research: long interviews with a few lonely residents","Fieldwork: living with several families for a year to watch them","An experiment: making some residents lonely and comparing them"],"1":["It asked a large random sample the same questions to measure opinions","It ran experiments on how people behave when they are being watched","Famous writers described London life in novels based on their own visits"],"2":["A larger survey with the same question","An experiment that raises some workers' pay for a month","A comparison with the national quit rate"],"3":["How common something is in a population","What causes what, by comparing randomly chosen groups","How strongly two numbers move together"]},"x":{"0":["The census was taken by officials with clear rules, so its number is more reliable and Mayhew probably overstated the count of street sellers in London","Mayhew's number is larger and came from walking the streets, so it must be the true one, and official counts should be dropped","The number of street sellers must have grown about fifteen times in the ten years between 1841 and 1851, as London grew fast"],"1":["How many children in London sold watercress, since one clear case can stand for the others like her","Why London's parks were closed to poor children in 1851, since she says she has not seen one","Whether Mayhew's count of 30,000 was correct, by checking it against what one young seller says about her work and her customers"]}},"lsa8":{"q":{"0":["The written records disagree, so each historian trusts a different one","New evidence keeps coming, so older explanations are soon replaced","Rome was so large that each region fell for a separate reason"],"1":["Coins and pottery dug up from the ruins of old Roman towns","Satellite images showing old Roman farms that later turned into desert","Lead measured in Roman bones, proving lead pipes caused the fall"],"2":["One main cause, invasion by outside peoples, explains most of the fall","Climate change and plague caused the fall, and the other causes were minor","The question cannot be answered, since each field gives a different cause"],"3":["The classmate is right: when experts give 210 answers, none of them can be trusted","Pick the explanation that most historians agree on, because on big questions the majority is usually right","Keep the newest explanation, because newer research has more data than older work"],"4":["It fell from nearly pure to about half silver","It stayed nearly pure, but the coins got smaller","It rose, as new silver mines opened in Spain"]},"x":{"0":["It says Rome was destroyed by outside enemies, so the question of inner causes can now be dropped","It says the fall was natural and certain, so historians should stop looking for its causes","It asks why Rome grew so large, and treats its size as the reason for its strength"],"1":["The editor knew better than the lecture: the true year of the plague is 542, so the lecture's date of 541 should be corrected in the notes","Procopius wrote many years later and misremembered the year, so both dates are guesses and the year of the plague is unknown","There were two separate plagues, one in 541 and another in 542, and the lecture and the editor are each describing a different outbreak of the disease in a different city"]}},"lsa9":{"q":{"0":["It was dug in a new place, away from the old stream","Its water is cleaned with chemicals before it reaches the city","Its fish were brought in from other rivers by the city"],"1":["The air along the stream became much more humid and sticky in summer","The number of cars in the whole city fell by half within a year","Rain stopped flooding the nearby streets during the summer monsoon"],"2":["Engineers and environmental scientists, since a park is a technical project","Economists and the city budget office, since the main question is the cost","The citizens of the whole city, by a vote on whether to build the park"],"3":["It collapsed for years, and the city had to build a new road nearby","It got worse at first, then improved once a tunnel replaced the road","It moved to the side streets, which became twice as crowded as before"],"4":["Economists","Urban planners","Historians"]},"x":{"0":["Whether the restored stream increased the number of visitors enough to pay back the full cost of tearing down the highway and building the park","Whether the rise in land prices proves that the project was a success for the people who live in central Seoul","How to design the streets around the stream so that land near the water keeps rising in value year after year"],"1":["Its numbers were measured by trained experts, so they can be used as they are, as long as the report clearly lists where each of its numbers came from","A group that promotes landscape design is biased, so its report should be set aside and the case judged from news stories instead","The series collects many projects, so this case is likely typical, and the same benefits can be expected when other cities around the world remove their downtown highways"]}},"lsa10":{"q":{"0":["Music likely spread from one early culture to the other cultures.","Music is likely used mostly for love, as Darwin first thought.","Music is likely similar everywhere, so songs sound alike worldwide."],"2":["Anthropology: songs help people bond in groups","Neuroscience: louder songs release more dopamine","Music theory: repeated songs are simpler to play"],"3":["They could tell songs apart when they knew the language, but not otherwise","They mostly judged the songs by the singer's voice, not by their purpose","They could tell a love song from a sad song, but not a lullaby from a dance song"],"4":["Before radio, most people were not allowed to attend concerts","Before 1877, songs were written down but rarely performed","Before cities, people lived too far apart to sing together"]},"x":{"0":["Which of the two men had more training in music, since an expert's view of music deserves more weight in a scientific debate like this one","Whether birds sing mainly to attract mates, since animal song shows where human music came from, as Darwin argued","How emotional today's most popular love songs are, since modern music charts show what people mainly use music for"],"1":["Darwin's facts about birds and animals were wrong, so his theory fails","Darwin used too few examples, so his theory needs more data from more societies to be tested","Darwin explained music by feelings, but music is really about mathematics"]}},"lsa11":{"q":{"0":["Explaining things by how the whole behaves","Making a theory simpler by removing parts","Explaining things by their purpose or goal"],"1":["Bigger systems follow the same laws as small ones, just more of them","The more parts a system has, the harder it is to predict","Each science should use its own methods instead of physics"],"2":["The speed of one car, set by its engine and its driver","The total weight of the cars on a bridge, found by adding them up","The shape of a car, which comes from its designer's plan"],"3":["Physics will explain economics in the end, but economics is still a useful shortcut until physics is finally finished","Economics studies people, and people have free will, so the laws of physics do not apply to them","Physics and economics use the same mathematics, so they are really one science at two sizes"],"4":["Sociology studies the same things as chemistry, using simpler tools","Chemistry explains the parts, and sociology adds up those parts","They study two separate worlds, one natural and one human"]},"x":{"0":["Both say a compound is just the sum of its parts, so water can be read from hydrogen and oxygen","Both say chemistry will in time be reduced to physics, once the parts are understood","Both say water is hard to study, because its parts are too small to observe directly"],"1":["Chemists lacked good instruments, so they could not yet measure the parts precisely enough to add them up","Chemistry was a young science, so its laws had not yet been written in the language of mathematics","The parts of a compound change each time it is made, so no single rule can predict what comes out"]}},"lsa12":{"q":{"0":["Darwin's own view that people, like animals, change slowly over many generations","The idea that helping the weak makes a society stronger, as nature shows in groups","A plan to improve health by teaching poor families about food and clean water"],"1":["Brain scans are direct proof, so the claim is well supported by evidence.","Experts in other fields are fooled by brain words more than ordinary people.","People trust ads more when they mention a body part they know well."],"2":["Models drop details that matter","Science facts do not set values","Correlation is not causation"],"3":["The forced-sterilization law was legal then, but victims could get money","Eugenics laws were a matter for parliament, not for the courts to judge","The time limit for victims to sue had passed, so no damages were owed"],"4":["Models drop details, so the animal example is too simple to use","Impressive science words are not the same thing as evidence","Animals and people differ, so biology cannot teach us about people"]},"x":{"0":["The neuroscience students were protected by their class, rating bad explanations with brain words lower than the naïve adults did, very much like the experts","The experts were fooled as much as the other two groups, which shows that knowing a field gives no protection from its words","Brain words made good and bad explanations look equally satisfying to the naïve adults, but did not change the ratings given by the neuroscience students"],"1":["Huxley agreed that society advances through struggle, so he supported the idea that the strong should lead without helping the weak and the poor","Huxley said people should run away from nature and live apart from it, so evolution has no place in thinking about society","Huxley showed that evolution was false, so social Darwinism fails because the science it is built on is wrong"]}},"lsa13":{"q":{"0":["People decide well when they have enough information","Markets correct people's choice mistakes over time","People decide mostly by habit and rarely by price"],"1":["Designs new proteins and makes them in the laboratory","Reads the DNA of a cell and finds where each gene is","Measures how fast each protein works inside the cells of the human body"],"2":["Knowing a little about many fields rather than one","Starting fresh with no training, so old habits do not block you","Working in a large team that is led by a famous expert"],"3":["Gains please more than equal losses hurt","People mostly choose the cheapest option","People value money more the more they have"],"4":["Outsiders make fewer mistakes, because they have no habits to unlearn","Outsiders have more money, because they are not tied to one department","Insiders already know the answers, so they stop doing new research"]},"x":{"0":["About 10,000 to 12,500 won","About 30,000 to 40,000 won","About 12,000 to 15,000 won"],"1":["Famous labs judge the entries, so a new method can win once the leading scientists in the field have come to trust its results","Entrants may choose which structures they predict, so outsiders can pick the easy proteins they already know best and skip the hard ones","The answers are published before the contest, so anyone can check their method against them in advance"]}},"lsa14":{"q":{"0":["Breadth across fields","Years of formal study","Rank in one's career"],"2":["Pick the field with stronger evidence and set the other answer aside","Average the two answers so the final result is balanced and fair","Wait until the two fields agree before saying anything about the question, so that you do not spread a mistake"],"3":["Depth: knowing one's own field better than anyone else in the class does","Breadth: being an expert in two or three fields at once","Teamwork: the skill of leading people from other fields"]},"x":{"0":["The fields are separate lines meeting at one point, so going deep in one keeps you far from the others","The trunk is what matters, so students should study the shared trunk and not go deep into a single branch of knowledge too early","Each branch grows from the trunk, so going deep in one branch gives you the other branches without studying them"],"1":["Economics is the right field for housing, so one well-chosen science gives a complete enough answer here","The other fields matter, but each should study the question on its own and publish separately","Philosophy unites the sciences, so the student should leave economics and study philosophy instead"],"2":["Choose the field with the larger effect in the data and report its answer as the main conclusion of the study","Average the two fields' findings so that the final answer gives exactly equal weight to high rents and to the family norms","Go back to the first step and narrow the question until the economists and sociologists fully agree"]}}}, {"lsa1":{"q":{"0":["文法・修辞・論理・算術・幾何・法学・医学","神学・法学・医学・哲学・歴史・音楽・天文学","文法・修辞・詩・歴史・倫理・算術・物理"],"1":["学生がふえたので、大学が学生を科目ごとの小さな組に分けたから","国が、1つの仕事の働き手を育てるために、学科ごとにお金を出したから","印刷された教科書で、科目ごとに別々に教えやすくなったから"],"2":["安全な道路がいちばん大事なので、工学者が先に進め、ほかの分野はあとでよい。","死者がいちばん少ない国の交通の法律を、そのまま写せばよい。","学科ごとに自分の部分を調べ、市に別々に報告すればよい。"],"3":["心が広い：いろいろな見方を受け入れる学び","教会から自由：宗教の決まりにしばられずに教えられる科目","自由に選べる：必修のかわりに学生が選べる科目"],"4":["ボローニャ大学（1088年）。学生が大学を運営した","オックスフォードのコレッジ。教師が少人数の学生を毎週の面談で教えた","中世の学芸学部。7つの自由学芸を学生に教えた"]},"x":{"0":["学生のラテン語とギリシャ語の力が足りず、講義についてこられないので、教授たちが教えるのをあきらめたから","教会が教える中身を決めていたので、教授は問題になりそうな科目を教えるのをさけたから","給料がとても少なく、生活のために大学の外で別の仕事をしなければならなかったから"],"1":["科学を先に学び、時間のある人があとで文学を足せばよい","心をきたえるには、1つを深く学ぶより、多くの分野を少しずつ知るほうがよい","文学の訓練のほうが安全だ。考え方を教えてくれるから"],"2":["同級生が正しい。ニュートンは考えについて書いたので、今で言えば科学者ではなく哲学者のほうに入る","ニュートンは科学者だ。どの時代でも、実験をしていれば、その人は科学者と呼ばれるから","どちらでもある。ニュートンの時代、大学にはもう科学の学科が別にあったから"]}},"lsa2":{"q":{"0":["脳は見たものをどう処理するか","どんな行いが正しく、どれが悪いのか","安全な場所をどう設計できるか"],"1":["カロリーが高く、脳がそれを燃やして元気になる","体に「昼だ」と伝えるホルモン、メラトニンを増やす","アデノシン受容体にとりついて「起きろ」の合図を強める"],"2":["人文学","自然科学","応用科学"],"3":["人や集団はなぜそう行動するのか？","自然の世界はどう動き、どう変わるか？","うまく働くものを、どうすれば作れるか？"],"4":["中央銀行のイングランド銀行","新聞のタイムズ・オブ・ロンドン","貿易会社のイギリス東インド会社"]},"x":{"0":["経済学。1ペニーという値段から、安い商売のしくみだと分かるから","化学と医学。カフェインで人がさえて話し好きになったしくみを説明するから","言語学。「大学」ということばが学びの場の意味になったわけを調べるから"],"1":["化学と医学（コーヒーが人の体と心に何をするか）と、法学（王が国民の持つ個人の店を、法のうえで閉めることが、本当にできたのか）","宗教の歴史（教会がなぜコーヒーをきらったのか）と、工学（ロンドンの通りにいくつの店が入れたか）","文学（コーヒーをたたえた当時の詩や歌）と、地理学（コーヒー豆が遠い国のどこで育ち、どう運ばれてきたのか）"]}},"lsa3":{"q":{"0":["くじだと多くのクラスが入るので、より多くの生徒にもとづく結果になるから","偶然によって、プログラムがいちばん必要なクラスに届くので、読む力への効果がより大きく、見やすく出るから","くじは公平なので、どの先生も選び方が不公平だと文句を言えないから"],"1":["もともと本がなかった、いちばん読めない生徒の点が最も上がる","点は少し上がり、読める生徒も読めない生徒も同じくらい伸びる","自分の本を持てるのがうれしくて、出席がはっきり増える"],"2":["戦争は少なすぎて、ためすのに足りる数がないから","戦争中の経済の数字は、ふつう秘密にされるから","歴史家は過去を調べるので、数字は使わないから"],"3":["ただで教科書を配る","先生にボーナスを出す","家の近くに学校を建てる"],"4":["研修の時間が短すぎて、社員の働き方は変えられないはずだから","社員が身につけた新しい技は、仕事の量では測ることができないから","結果の出るのが早すぎて、研修が効いたとはまだ考えにくいから"]},"x":{"0":["ニュースはおおむね正しい。学校に多く来る子はよく学ぶので、はじめの研究で見のがしただけで、薬のおかげで点も上がったはずだ","薬は健康には効いたが学校には効かなかったので、事業は失敗で、お金はほかに使うべきだった","委員会の報告は別の研究についてのものなので、このケニアのニュースについては何も言えない"],"1":["ボーナスは効いた。ボーナスの試験の点が上がったのは、生徒が前よりも多くを学んだたしかなしるしだから","ほかの試験のほうがむずかしかったので、学びの本当の伸びが小さすぎて、その点には見えなかったから","先生はお金のためにがんばった。学校をよくするいちばんの方法は給料だと分かる"]}},"lsa4":{"q":{"0":["地位のより高い人の手紙を選んで、それを信じる","2つの話の間をとって、まん中の版をつくる","あとで書かれた手紙を信じる。事実が多く集まっているから"],"1":["合わせると、日記の正しい年が分かったから","合わせると、大きな火山の噴火が分かったから","合わせると、定家の見たほうき星が本物と分かったから"],"2":["アジアでもっとも古い、毎日の気温の記録のひとつだから","梅雨の雨が500年間ずっと同じだったと示すから","その数百年に朝鮮に来た台風を1つずつ記録したから"],"3":["何週間も空を横切る明るいほうき星","雲ごしに見えた、太陽の上の黒い点","京の都で昼に起きた、太陽の皆既日食"],"4":["そうした嵐は、何年もの間、天気を変えうるから","そうした嵐はオゾン層を消してしまいうるから","そうした嵐は地球に大きな地震を起こしうるから"]},"x":{"0":["2人の証人として。ことばまでぴったり一致するので、できごとがより確かになる","別々の2人の証人として。ただし短いので、それぞれの重みは小さい","できごとへの反証として。写したことばは作り話を思わせるから"],"1":["定家は注意深い宮廷の歌人で、尊敬される書き手の日記は、それ1つで出来事の確かな証拠になるから","どちらの記録も漢字で書かれていたので、学者がことばをそのまま、たがいにくらべることができたから","2つの記録が、空に見えた赤い光という同じものを、ほとんど同じことばと順番で書いているから"]}},"lsa5":{"q":{"0":["実験：作品についての考えを、くじで分けたグループでためす","鑑賞：作品から自分が感じたことを、証拠なしで書きあらわす","調査：多くの人にどの作品が好きかを聞いて、その数を数える"],"1":["北斎がすでに有名で、多くの人が刷る前にお金をはらっていたから","江戸の店が浮世絵をみやげとして売り、幕府が税を下げたから","日本の草からとる青がもとから安く、1枚ずつ手ではやく色をぬれたから"],"2":["解釈は、多くの見る人が感じることに合わなければならない","解釈は、まず専門家にみとめられなければならない","解釈は、作者自身の人生についてでなければならない"],"3":["作者がはじめにその作品をどう計画し、どう作ったか","最初に買った人が、その作品にいくらはらったか","その作品が、どれだけよい状態で守られてきたか"],"4":["ゴッホが、その波をそのまま自分の油絵に写した","日本で売られる前に、大英博物館がそれを買った","パリ万博のときに、フランスの切手に刷られた"]},"x":{"0":["古い本のほうを信じる。年代は古い本が正しい。北斎の時代に近い書き手のほうが、本当の年を知る手がかりをより多く持っていたから","確かめずに講のほうを信じる。新しい資料は、古い本に見つかったまちがいをたいていもう直しているから","間をとって、波は2つの年のちょうどまん中のころに作られたと、自分のノートやレポートに書いておく"],"1":["友だちが正しい。題名は作者が決めるので、組には題名どおりの数の版画があるはずだ","ザイドリッツはのちの写しを数えたのだろう。まちがった題名なら、有名な組でそのまま残るはずがない","題名は計画した数を示すので、あとでふえた10枚は、ほかの絵師が作ったにちがいない"]}},"lsa6":{"q":{"0":["本物を小さく写したもので、部分は残らず入れ、大きさを小さくしたもの","多くの実験で正しいと証明された考えで、そのまま信じてよいもの","ものごとの理想の見本で、今の姿よりも、あるべき姿を示したもの"],"1":["駅の名前と、のりかえの駅","テムズ川と、通りの名前","線どうしを見分けるための色"],"2":["電車に乗る。遠く見える駅は、たいてい本当に遠いから","路線図を信じる。公式の地図は正しい縮尺でかかれているから","間の駅の数を数える。駅は同じ間かくで並んでいるから"],"3":["すべてのモデルは役に立つ。でもまちがっているものもある","すべてのモデルは単純すぎるので、どれも役に立たない","いちばんよいモデルは、細かいところがいちばん多いもの"],"4":["役に立たない。雲を1つ1つ見ないモデルが雨について正確なはずがないから","正しい。雨がよく当たるモデルは、天気の細かいところまでそのまま正しくえがいているはずだから","使う前に、雲を1つ1つモデルに入れる。細かくするほど正確になるから"]},"x":{"0":["農家は新しい科学を信じないので、どんなによい地図も、人々が受け入れなければ役に立たないということ","地図は大きいほど正確なので、マインヘルの地図はいちばんすぐれた地図だった","国そのものを地図に使うのは、本物がいちばんよいモデルだということを示す"],"1":["無作為の割りつけ：店がお客を、必要でなくくじで選んでしまった","還元主義：店がお客を、いちばん小さい部分で説明しようとした","創発：お客の集団としてのふるまいが、1人1人のお客のふるまいとはちがっていた"]}},"lsa7":{"q":{"0":["質的研究：さびしい住民数人への長いインタビュー","現地調査：数家族と1年くらし、そのようすを見る","実験：一部の住民をさびしくさせて、ほかとくらべる"],"1":["多くの人をくじで選び、同じ質問で意見を数として測った","見られているとき人がどうふるまうかを、実験でためした","有名な作家が、自分で歩いて見たロンドンの暮らしを小説にえがいた"],"2":["同じ質問の、もっと大きなアンケート","一部の社員の給料を上げてみる実験","国全体の離職の割合とのくらべ"],"3":["ある集団の中で、それがどれだけ多いか","くじで分けた組をくらべて、何が何を起こすか","2つの数がどれだけいっしょに動くか"]},"x":{"0":["国勢調査ははっきりした決まりで役人がとったので、その数のほうが確かで、メイヒューは物売りの数を多く見つもりすぎたのだろう","メイヒューの数のほうが大きく、通りで集めたものなので本当の数にちがいなく、公の数はやめるべきだ","1841年から1851年の10年で、ロンドンが大きくなるにつれ、通りの物売りが約15倍にふえたにちがいない"],"1":["ロンドンで何人の子どもがクレソンを売っていたか。1つのはっきりした例が、同じような子どもたち全体を代わりに示し、数のかわりになるから","1851年のロンドンで、なぜロンドンの公園がまずしい子どもたちには閉ざされていたのか。その子が、公園を一度も見たことがないと自分で話しているから","メイヒューの3万という数が正しかったかどうか。1人の幼い売り子が自分の仕事について話す中身で確かめられるから"]}},"lsa8":{"q":{"0":["記録どうしが合わず、歴史家ごとにちがう記録を信じるから","新しい証拠が出つづけ、古い説明がすぐに置きかえられるから","ローマは大きすぎて、地方ごとに別々の理由で滅びたから"],"1":["ローマの町のあとから掘り出した、硬貨と焼き物","昔のローマの畑が砂漠になったことを示す衛星写真","ローマ人の骨の鉛。鉛の水道管が滅亡の原因だと証明した"],"2":["外からの民族の侵入という1つのおもな原因で、ローマの滅亡のほとんどが説明できる","気候の変化と疫病が滅亡を起こし、ほかの原因はどれも小さなものだった","分野ごとにちがう原因をあげるので、この問いにはそもそも答えが出せない"],"3":["同級生が正しい。専門家が210もの答えを出すなら、どれも信じられない","いちばん多くの歴史家が賛成する説明を選ぶ。大きな問いでは、多数派の意見がたいてい正しいから","いちばん新しい説明を残す。新しい研究は古いものよりデータが多いから"],"4":["ほぼ純銀から、半分くらいにまで減った","ほぼ純銀のままだが、硬貨が小さくなった","スペインに新しい銀山ができて、ふえた"]},"x":{"0":["ローマは外の敵にほろぼされたのだから、帝国の内側の原因を問う必要はもうないと言っている","滅亡は自然でさけられなかったので、歴史家は原因さがしをやめるべきだと言う","ローマがなぜそれほど大きくなったかを問い、その大きさを強さのわけとしている"],"1":["編集者のほうが講より正しい。疫病が起きた本当の年は542年なので、この講の541年という年は、ノートでもすぐに直さなければならない","プロコピオスはずっとあとになってから書き、年を覚えちがえたので、どちらの年も推測にすぎず、疫病の年は分からない","疫病は2回あった。541年のものと542年のものがあり、この講と編集者は、それぞれ別の疫病のことを書いていると考えられる"]}},"lsa9":{"q":{"0":["もとの川とはちがう場所に、新しく掘って作った川だから","町にとどく前に、水を薬品できれいにしてから流しているから","そこにいる魚は、市がほかの川から運んできて放したものだから"],"1":["夏の川ぞいの空気が、むしむしするようになった","1年で市全体の車の数が半分にへった","大雨で近くの道が水につからなくなった"],"2":["工学者と環境科学者。公園は技術の事業だから","経済学者と市の予算の部署。いちばんの問いは費用だから","市全体の市民に、公園を作るかどうかを投票で聞く"],"3":["何年もまひし、市は近くに新しい道路を作らなければならなかった","はじめは悪くなり、道路のかわりのトンネルができてよくなった","横の道に移り、そこが前の2倍こみあうようになった"],"4":["経済学者","都市計画家","歴史学者"]},"x":{"0":["川を元にもどしたことで来る人が十分にふえ、高速道路をこわして公園を作った費用を、ぜんぶ取りもどせたかどうか","土地の値上がりは、ソウルの中心に住む人々にとって、この事業が成功したしるしなのかどうか","川の近くの土地の値が毎年上がりつづけるよう、まわりの通りをどう設計すればよいか"],"1":["数字は訓練を受けた専門家が測ったものなので、それぞれの数字の出どころが書いてあれば、そのまま使ってよい","景観設計をすすめる団体はかたよっているので、その報告はわきにおいて、かわりに新聞などの記事で判断する","シリーズは多くの事業を集めているので、この例はふつうの例らしく、ほかの市が高速道路をなくしても、同じ利益がそのまま見こめる"]}},"lsa10":{"q":{"0":["音楽は、ある古い文化から、ほかの文化へと広まったらしい。","音楽は、ダーウィンが考えたように、おもに恋のために使われるらしい。","音楽はどこでも似ていて、世界中の歌は同じように聞こえるらしい。"],"2":["人類学：いっしょに歌うと、人は集団としてまとまりやすい","脳科学：大きな音の歌ほどドーパミンが出る","音楽理論：くり返す歌のほうが演奏しやすい"],"3":["ことばの分かる歌は見分けられたが、知らない言語ではむりだった","歌の目的ではなく、おもに歌い手の声のよさで判断した","恋の歌と悲しい歌は分けられたが、子守歌とおどりの歌はむりだった"],"4":["ラジオの前は、多くの人が演奏会に入れなかったから","楽譜には書かれても、演奏されることが少なかったから","人がはなれて住み、いっしょに歌うことが少なかったから"]},"x":{"0":["2人のどちらが音楽をよく学んでいたか。こうした議論では、音楽にくわしい人の見方のほうを、より重く見るべきだから","鳥がおもに相手を引きつけるために歌うかどうか。ダーウィンの言うように、動物の歌が人の音楽の起源を示すと、今も考えられているから","今いちばん人気のある恋の歌が、どれだけ感情的か。今のヒットチャートが、人が何のために音楽を使うかを示すから"],"1":["鳥や動物についてのダーウィンの事実がまちがっていたので、説はなりたたない","ダーウィンのあげた例が少なすぎたので、説をためすには、もっと多くの社会からのデータが要る","ダーウィンは音楽を感情で説明したが、音楽とは本当は数の比のことだ"]}},"lsa11":{"q":{"0":["ものごとを、全体のふるまいで説明すること","部分をけずって、理論を単純にすること","ものごとを、その目的やねらいで説明すること"],"1":["大きな系も、小さな系と同じ法則にしたがう","部分が多い系ほど、先を読むのがむずかしい","科学ごとに、物理学ではなく自分の方法を使うべき"],"2":["1台の車の速さ。エンジンと運転手で決まる","橋の上の車の重さの合計。1台ずつの重さを足せば出る","1台の車の形。設計した人の計画から生まれる"],"3":["最後には物理学が経済学を説明するが、物理学が完成するまでのあいだは、経済学もまだ便利な近道として役に立つ","経済学は人を調べ、人には自由な意志があるので、物理学の法則は、人間のすることにはあてはまらない","物理学と経済学は同じ数学を使っているので、本当は大きさのちがう、ひとつながりの科学だ"],"4":["社会学は化学と同じものを、より簡単な道具で調べている","化学が部分を説明し、社会学はその部分を足し合わせる","自然の世界と人の世界という、別々の2つの世界を調べている"]},"x":{"0":["どちらも、化合物は部分の合計なので、水の性質は水素と酸素から読みとれると言う","どちらも、部分がよく分かれば、化学はやがて物理学に置きかえられると言う","どちらも、水の部分は小さすぎて直接見えないので、水は調べにくいと言う"],"1":["当時の化学者にはよい道具がなく、部分を足し合わせられるほど正確には、まだ1つ1つを測れなかったから","化学はまだ若い学問だったので、その法則がまだ数学のことばで書きあらわされていなかったから","化合物の部分は作るたびに変わってしまうので、何ができるかを1つの決まりで予測できないから"]}},"lsa12":{"q":{"0":["人も動物のように、何世代もかけてゆっくり変わるという、ダーウィン自身の考え","弱い者を助けると社会が強くなるという考え。動物の群れの自然がそれを示すという","まずしい家族に食べ物ときれいな水のことを教えて、健康をよくしようという計画"],"1":["脳の画像は直接の証拠なので、その主張は証拠でよく支えられているから。","ほかの分野の専門家は、ふつうの人より脳のことばにだまされやすいから。","よく知っている体の部分の名前が出ると、人は広告をより信じるから。"],"2":["モデルは大事な細部を落とす","科学の事実は、価値を決めない","いっしょに動いても原因とは限らない"],"3":["強制不妊手術の法律は当時は合法だが、被害者はお金を受けとれる","優生の法律は国会が決めることで、裁判所が判断することではない","被害者がうったえられる期間がすぎたので、つぐないは要らない"],"4":["モデルは細部を落とすので、動物の例は単純すぎる","すごそうな科学のことばは、証拠と同じではない","動物と人はちがうので、生物学は人について教えられない"]},"x":{"0":["神経科学の学生は、授業を受けていたおかげで守られ、ふつうの大人よりも悪い説明を低く評価し、ほとんど専門家とかわらない結果になった","専門家もほかの2つの組と同じくらいだまされた。その分野をよく知っていても、その分野のことばからは守られないことを示している","脳のことばが入ると、ふつうの大人にはよい説明も悪い説明も同じくらい満足に見えたが、学生の評価は変わらなかった"],"1":["ハクスリーは社会が生存競争によって進むことを認めたので、強い者が弱い者を助けずに先に立つという考えを支持した","ハクスリーは、人は自然から逃げ出して、はなれて暮らすべきだと言ったので、社会を考えるのに、進化の考えが入る場所は、もうどこにもない","ハクスリーは進化がまちがいだと示したので、社会ダーウィニズムという考えは、土台にある科学がまちがっているからなりたたない"]}},"lsa13":{"q":{"0":["人は情報が十分にあれば、よい決め方をする","市場は、人の選びまちがいを時間とともに直す","人はおもに習慣で決め、値段ではあまり決めない"],"1":["新しいたんぱく質を設計し、実験室でつくり出す","細胞のDNAを読み、それぞれの遺伝子の場所を見つける","体の中で、たんぱく質がどれだけ速く働くかを測る"],"2":["1つの分野より、多くの分野を少しずつ知っている時","訓練を受けずに一から始め、古い習慣や決まりにじゃまされない時","有名な専門家がひきいる、大きなチームの中で働く時"],"3":["同じ額なら、失う痛みより得るうれしさのほうが大きい","人はたいてい、いちばん値段の安いものを選んで買う","人はお金を多く持つほど、お金を大事にする"],"4":["外から来た人はまちがいが少ない。捨てるべき古い習慣がないから","外から来た人は研究のお金が多い。1つの学科にしばられないから","中の人はもう答えを知っているので、新しい研究をやめてしまうから"]},"x":{"0":["約1万〜1万2500ウォン","約3万〜4万ウォン","約1万2千〜1万5千ウォン"],"1":["有名な研究室が応募を判定するので、分野のトップの科学者たちが信じるようになれば、新しい方法も勝てる","出る人がどの構造を予測するかを選べるので、外の人は自分がよく知るやさしいものを選べる","答えがコンテストの前に公開されるので、だれでも前もって自分の方法を確かめられる"]}},"lsa14":{"q":{"0":["多くの分野の広さ","学校で学んだ年数","仕事での地位の高さ"],"2":["証拠のより強いほうの分野を選び、もう一方の分野の答えはひとまずわきにおいておく","2つの答えの平均をとり、最後の結果がかたよらないようにする","2つの分野の意見が合うまで、その問いについては何も言わずに待つ"],"3":["深さ：自分の分野をだれよりもよく知ること","広さ：2つか3つの分野で同時に専門家になること","協力：ほかの分野の人たちをまとめて率いる力"]},"x":{"0":["分野は1つの点で出会う別々の線なので、1つを深く進むほど、ほかの分野からは遠くなる","大事なのは幹のほうなので、学生は共通の幹をよく学び、1本の枝を深く進むべきではない","枝はどれも同じ幹から育つので、1本の枝を深く学べば、ほかの枝のことも、学ばずに自然と身についてくる"],"1":["住まいの問いには経済学が合っているので、よく選んだ1つの学問で、ここでは十分な答えになる","ほかの学問も大事だが、それぞれの学問がべつべつに、自分でこの問いを調べ、それぞれ別々に発表すればそれでよい","学問を1つにまとめるのは哲学なので、学生は経済学をやめて、かわりに哲学を学ぶべきだ"],"2":["データでより大きな効果を出したほうの分野を選び、その答えを研究のおもな結論として書く","2つの分野の結果の平均をとって、最後の答えでは家賃と規範を同じ重さであつかう","いちばん最初の段階にもどって、経済学者と社会学者の意見がすっかり合うまで問いをせまく、小さくしぼりこむ"]}}});

/* 2026-12-21 ひびき「他の書籍や講座、類似の科目を調べ、その内容で、結構だいじなことを教育学入門で学べるようにしたい」：
   分野をこえる研究の定番の教科書（レプコとショスタク『Interdisciplinary Research: Process and Theory』・レプコほか『Introduction to Interdisciplinary Studies』）と
   アメリカの大学の入門科目（INDS 2000 など）の中心は、ぶつかる答えのあいだに「共通の土台」をつくって1つのより広い説明にする「統合」。この講座は
   「答えを合わせ、どこがぶつかるかを言う」までで、どう合わせるかがなかった。第14講の、大事でない文（T字のことばの広まり・中世の学生・まとめの1文）を、
   共通の土台づくり（ことばを定義しなおす）に入れかえ、T字の横の棒を覚えているかだけの問いを、共通の土台を使う問いに書きかえる（本文の量は同じくらい） */
TW_EDT('las101', '2027-04', { lsa14: [
  [' The term became popular in business and design, where teams need people who are both.', ''],
  ['The T is an old idea. Medieval students also built breadth first, with the seven liberal arts, before going deep in law, medicine or theology.', 'When answers conflict, look for common ground. Economics says rents are too high; sociology says living with family is normal. Redefine a shared word: if "cost" covers not only money but also the comfort and duties of family life, the two answers join into one fuller explanation.'],
  [' This course gave you a map, the main kinds of evidence, and the traps.', '']
] }, { lsa14: [
  ['このことばは、両方を持つ人がチームに必要なビジネスやデザインの世界で広まりました。', ''],
  ['T字は、古い考えの新しい形です。中世の学生も、まず7つの自由学芸で広さを作り、そのあと法学・医学・神学で深く進みました。', '答えがぶつかったら、共通の土台をさがします。経済学は「家賃が高いから」、社会学は「家族と住むのがふつうだから」と言います。「費用」ということばを、お金だけでなく家族と住む安心や務めまでふくめて定義しなおすと、2つの答えは1つのより広い説明につながります。'],
  ['この科目は、地図と、おもな証拠の種類と、わなをわたしました。', '']
] });
TW_EDF('las101', '2027-04', { lsa14: { k: ['depth', 'breadth', 'common ground'], kj: ['深さ', '広さ', '共通の土台'] } });
TW_EDR('las101', '2027-04', { lsa14: { 3: ["Two fields study why young adults in Seoul live with their parents. Economists say \"rents are too high\"; sociologists say \"living with family is the norm\". What would create common ground between them?", "Redefine \"cost\" to include both money and the comfort and duties of family life", ["Pick the economists' answer, since its numbers are more exact and easier to test", "Report the two answers side by side and leave them as separate findings", "Drop the question, since two fields that conflict cannot both be right"], "Creating common ground means changing how a shared concept is understood so that conflicting insights can fit together. Redefining \"cost\" lets rent and family norms become parts of one explanation. Textbooks of interdisciplinary research (Repko and Szostak) treat this as the central move of integration."] } },
  { lsa14: { 3: ["ソウルの若い大人がなぜ親と住むのかを、2つの分野が調べる。経済学者は「家賃が高いから」、社会学者は「家族と住むのがふつうだから」と言う。2つのあいだに共通の土台をつくるのは？", "「費用」を、お金と、家族と住む安心や務めの両方をふくむように定義しなおす", ["数字がより正確でためしやすいので、経済学者の答えのほうを選ぶ", "2つの答えを横にならべて書き、つながない別々の結果として残す", "ぶつかる2つの分野は両方正しくはありえないので、問いをやめる"], "共通の土台づくりとは、分野が共有することばの意味を変えて、ぶつかる見方がいっしょに入るようにすること。「費用」を定義しなおすと、家賃と家族の考え方が1つの説明の部分になる。分野をこえる研究の教科書（レプコとショスタク）は、これを統合の中心の動きとする。"] } });
/* 同じく：定番の教科書が入門で最初に教える「分野の見方（問い・証拠・前提）」のうち、この講座には前提がなかった。第2講の豆知識の1文（カゴンジョクという名前）を、
   分野の前提の1文に入れかえ、ロイズになった店の名前を覚えているかだけの問いを、前提を使って考える問いに書きかえる */
TW_EDT('las101', '2027-04', { lsa2: [['An anthropologist sees the café as a place with its own rules: in Korea, students who study for hours in cafés even have a name, "cagongjok".', 'Each field also starts from assumptions: economists often assume people choose what pays off for them, while sociologists assume people follow the norms around them.']] },
  { lsa2: [['人類学者には、独自のきまりを持つ場所としてのカフェが見えます。韓国では、カフェで何時間も勉強する学生に「カゴンジョク」という名前まであります。', '分野はそれぞれ、前提からも出発します。経済学者は、人はおおむね自分の得になるように選ぶと考え、社会学者は、人はまわりのきまりにしたがうと考えます。']] });
TW_EDR('las101', '2027-04', { lsa2: { 4: ["An economist and a sociologist both study why students in Seoul study in cafés. The economist looks at prices and time saved; the sociologist looks at what friends and classmates do. What best explains the difference?", "Each field starts from its own assumptions about why people act", ["One of them must be using the wrong data for this question", "The economist studies cafés, while the sociologist studies people", "Sociology is newer, so it has fewer ways to measure prices"], "Every discipline has a perspective: the questions it asks, the evidence it trusts and the assumptions it starts from. Economists often assume people choose what pays off for them; sociologists assume people are shaped by the norms around them. Knowing these assumptions helps you see why fields give different answers."] } },
  { lsa2: { 4: ["経済学者と社会学者が、ソウルの学生がなぜカフェで勉強するのかを調べる。経済学者は値段と節約できる時間を、社会学者は友だちやクラスメートがすることを見る。このちがいをいちばんよく説明するのは？", "分野ごとに、人がなぜ行動するかについての前提がちがうから", ["どちらかが、この問いにまちがったデータを使っているから", "経済学者はカフェを、社会学者は人を調べているから", "社会学のほうが新しく、値段を測る方法が少ないから"], "どの分野にも見方がある。問う問い、信じる証拠、出発する前提。経済学者は人がおおむね得になるように選ぶと考え、社会学者は人がまわりのきまりに形づくられると考える。前提を知ると、分野ごとに答えがちがうわけが見える。"] } });
