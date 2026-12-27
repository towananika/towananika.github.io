/* LAS 150 メディア論入門 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜135 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数・学習目標は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを11、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las150u1・las150u14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm）と講ごとの文献（refs）
   ・講の課題：📜 原典（ヘンリー・アダムズ『ヘンリー・アダムズの教育』第25章・ソロー『ウォールデン』「音」・プラトン『パイドロス』の終わり・
     オースティン『ノーサンガー・アビー』第5章・ワーズワース『抒情歌謡集』序文（1800年）・ウェルズ『宇宙戦争』第1部第16章・
     バーネイズ『プロパガンダ』第1〜2章・リップマン『自由とニュース』と『世論』第21・23・24章・シンクレア『真鍮の札』第43章・
     『ニューヨーク・サン』の月のでっちあげ記事（1835年）・ホームズ「ステレオスコープとステレオグラフ」（1859年）・
     スウィフト『エグザミナー』1710年11月9日号・ウェルギリウス『アエネーイス』第4巻の「うわさ」・デフォー『ペスト』・
     クーリー『社会組織』第6〜10章・合衆国最高裁マッキンタイア事件判決（1995年）・モンテーニュ「書物について」・
     研究と統計（ヴォスギら2018年の MIT の紹介・ナイハンら2023年 Nature・英国統計局の犯罪の感じ方2016年・ピュー研究所・
     ロイター研究所デジタルニュース報告2024））と 📘 教科書（OpenStax の Introduction to Sociology 3e 第8章・Introduction to Political Science
     第3・4・12章・American Government 3e 第6・8章・Psychology 2e・College Success・Writing Guide・Principles of Marketing・
     Introductory Statistics 2e の節と章末の問い）。書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、報告・論文・判決は約140語/分、古い原典は約120語/分、
     章末の問いのページは10〜15分、短い問いのページは5分）。原典・教科書は英語。
     ほかの科目で読む原典はさける（『パイドロス』は LAS 140 と別の所、リップマン『世論』は LAS 135 と別の章、『ウォールデン』は LAS 130 と別の章）。
     昔の本は、その時代の見方（ワーズワースの「野蛮な無気力」、シンクレアの激しい言い方など）もふくめて読み、今の研究とくらべる。 */
(() => {
  const ID = 'las150', ED = '2027-04', PM = 10;
  const BK = {
    so: ['OpenStax Introduction to Sociology 3e', 'https://openstax.org/books/introduction-sociology-3e/pages/'],
    po: ['OpenStax Introduction to Political Science', 'https://openstax.org/books/introduction-political-science/pages/'],
    ag: ['OpenStax American Government 3e', 'https://openstax.org/books/american-government-3e/pages/'],
    ps: ['OpenStax Psychology 2e', 'https://openstax.org/books/psychology-2e/pages/'],
    cs: ['OpenStax College Success', 'https://openstax.org/books/college-success/pages/'],
    wg: ['OpenStax Writing Guide with Handbook', 'https://openstax.org/books/writing-guide/pages/'],
    mk: ['OpenStax Principles of Marketing', 'https://openstax.org/books/principles-marketing/pages/'],
    st: ['OpenStax Introductory Statistics 2e', 'https://openstax.org/books/introductory-statistics-2e/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { rq: 'Review Questions', ct: 'Critical Thinking Questions', sq: 'Section Quiz', sa: 'Short Answer' };
  const QS = { rq: 'review-questions', ct: 'critical-thinking-questions', sq: 'section-quiz', sa: 'short-answer' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 10, q, qj);
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const RI = 'https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2024/';
  const D = {
    las150u1: {
      w: ['McLuhan looked past the content to the change in daily life: when people work, whom they meet and how fast things move. The light bulb, which carries no content at all, is his clearest proof.',
        'A medium with no content still changed life, creating night work, night sport and night cities. So the effect cannot come from content; it comes from the medium itself.',
        null,
        'For McLuhan each medium extends a human ability. Print lets the eye do what memory and the ear once did, so the book extends the eye, as the wheel extends the foot.',
        'The railway carried much the same goods as before, only faster. What it changed was where people could live and how fast business moved, and that change, not the cargo, is its "message".'],
      wj: ['マクルーハンは中身ではなく、暮らしの変化を見た。いつ働くか、だれと会うか、物事がどれだけ速く動くか。中身をまったく運ばない電球が、いちばんはっきりした証拠。',
        '中身のないメディアでも暮らしを変え、夜の仕事・夜のスポーツ・夜の街を生んだ。だから効果は中身からではなく、メディアそのものから来る。',
        null,
        'マクルーハンは、メディアはそれぞれ人の力をのばすと考えた。印刷は、かつて記憶と耳がしていたことを目にさせるので、本は目をのばす。車輪が足をのばすのと同じ。',
        '鉄道が運んだのは前とほぼ同じ荷物で、ただ速くなった。変えたのは、人が住める場所と商売の速さで、荷物ではなくこの変化こそが鉄道の「メッセージ」。'],
      r: {
        2: ['Your city opens a new subway line. Which question follows McLuhan’s approach?', 'How will the line change where people live, work and meet, whatever ads it carries?', ['Which ads will be shown inside the trains?', 'What color are the new seats?', 'How long is the tunnel in meters?'],
          'McLuhan asks what a medium does to how people live, not what it carries. A new line changes where people can live and how fast they move, like his railway example.']
      },
      rj: {
        2: ['あなたの町に地下鉄の新しい路線ができる。マクルーハンの見方にそった問いは？', 'どんな広告をのせるかに関係なく、この路線は人が住む・働く・会う場所をどう変えるか？', ['電車の中にどんな広告が出るか？', '新しい座席は何色か？', 'トンネルは何メートルか？'],
          'マクルーハンが問うのは、メディアが運ぶものではなく、メディアが暮らしをどう変えるか。新しい路線は住める場所と動く速さを変える。かれの鉄道の例と同じ。']
      },
      x: [['In The Education of Henry Adams (chapter XXV), Adams stands among the giant dynamos at the Paris Exposition of 1900. How does he say he began to feel about them?', 'As a moral force, much as the early Christians felt the Cross', ['As a boring display of coal and wire', 'As a danger that should be banned at once', 'As toys built to amuse children'],
        'For Adams the dynamo became "a symbol of infinity", a force that shaped a whole age. Like McLuhan later, he looked at what a new technology does to people, not at anything it carries.'],
        ['In Walden ("Sounds"), Thoreau describes a change the railroad brought to his village. Which one?', 'Farmers set their clocks by the trains, and people became more punctual', ['The village stopped trading with Boston', 'The trains carried only newspapers', 'Nobody in the village noticed the trains'],
          'Thoreau: "the farmers set their clocks by them, and thus one well conducted institution regulates a whole country." The medium changed time itself, whatever the cars carried.'],
        ['A school bans phones during the whole day, and teachers notice students talk much more at lunch. What would a McLuhan-style analysis focus on?', 'How the presence of phones changes how people spend time together, whatever apps they use', ['Which apps the students liked best', 'Whether the phones were expensive', 'Which company made most of the phones'],
          'The change at lunch does not depend on any single message or app. It comes from the medium being present or absent, which is exactly McLuhan’s point.']],
      xj: [['『ヘンリー・アダムズの教育』第25章で、アダムズは1900年のパリ万博の巨大なダイナモの間に立つ。かれはダイナモをどう感じはじめたと書いている？', '初期のキリスト教徒が十字架を感じたように、道徳的な力として', ['石炭と電線のたいくつな展示として', 'すぐに禁止すべき危険として', '子どもを楽しませるおもちゃとして'],
        'アダムズにとってダイナモは「無限の象徴」で、一つの時代をつくる力だった。のちのマクルーハンのように、新しい技術が運ぶものではなく、人に何をするかを見ている。'],
        ['『ウォールデン』の「音」で、ソローは鉄道が村にもたらした変化を書く。どれ？', '農家が列車で時計を合わせ、人が時間に正確になった', ['村がボストンと商いをやめた', '列車は新聞だけを運んだ', '村のだれも列車に気づかなかった'],
          'ソロー：「農家は列車で時計を合わせる。こうして一つのよく運営された仕組みが国全体を整える」。車両が何を運ぶかに関係なく、メディアが時間そのものを変えた。'],
        ['ある学校が一日中スマホを禁止すると、昼休みに生徒がずっと多く話すようになったと先生たちが気づく。マクルーハン流の分析が注目するのは？', 'どのアプリを使うかに関係なく、スマホがあることが人の過ごし方をどう変えるか', ['生徒がいちばん好きなアプリはどれか', 'スマホが高かったかどうか', 'どの会社のスマホが多かったか'],
          '昼休みの変化は、どのメッセージやアプリにもよらない。メディアがあるかないかから来る。これがマクルーハンの言いたいこと。']],
      f: { tm: 'Example: "I no longer agree on an exact meeting place with friends in advance. We say "around Gangnam at six" and fix the spot by message on the way. Before phones, people had to choose the place beforehand and wait there. This habit comes from the phone itself, not from any one app or message."',
        tmj: '例：「友だちと待ち合わせの場所を前もって決めなくなった。「6時ごろ江南あたり」とだけ言い、向かいながらメッセージで場所を決める。電話の前は、先に場所を決めてそこで待つしかなかった。この習慣は、どのアプリやメッセージでもなく、電話そのものから来ている。」',
        refs: ['M. McLuhan (1964), Understanding Media: The Extensions of Man, Chapter 1 "The Medium Is the Message"', 'H. Adams (1918), The Education of Henry Adams, Chapter XXV', 'H. D. Thoreau (1854), Walden, "Sounds"'] },
      ...RD(src('H. Adams (1918), The Education of Henry Adams, Chapter XXV "The Dynamo and the Virgin (1900)"', 'H・アダムズ『ヘンリー・アダムズの教育』（1918年）第25章「ダイナモと聖母（1900年）」', GB(2044), 33,
        'Adams says the dynamo became for him "a symbol of infinity". Write two things the dynamo changed or stood for that have nothing to do with any message it carried, and compare them with McLuhan’s light bulb.',
        'アダムズにとってダイナモは「無限の象徴」になった。ダイナモが運ぶ中身とは関係なく、変えたもの・表したものを2つ書き、マクルーハンの電球とくらべる。'),
        src('H. D. Thoreau (1854), Walden, Chapter 4 "Sounds"', 'H・D・ソロー『ウォールデン』（1854年）第4章「音」', GB(205), 47,
          'List what the railroad changed in Concord: time, speed, trade, even how fast people talk. Which of these changes would still happen if the trains ran with empty cars?',
          '鉄道がコンコードで変えたもの（時間・速さ・商い・話す速さまで）をならべる。列車が空の車両で走ったとしても起きる変化はどれ？'),
        tb('so', '8.1', 'Technology Today', '8-1-technology-today', 19,
          'Note the section’s definition of technology and the idea of the digital divide. Which change described here is a change of medium rather than of content?',
          '技術の定義とデジタル・デバイドの考えをメモする。ここに出てくる変化のうち、中身ではなくメディアの変化はどれ？'),
        tb('po', '12.2', 'Types of Media and the Changing Media Landscape', '12-2-types-of-media-and-the-changing-media-landscape', 18,
          'List the types of media in this section in the order they appeared. For each, write one thing it changed in daily life, apart from what it reported.',
          'この節のメディアの種類を、生まれた順にならべる。それぞれについて、伝えた中身とは別に、暮らしで変えたことを1つ書く。')),
      px: [['In one sentence, what did McLuhan mean by "the medium is the message"?', 'A new medium changes how people live and work, whatever content it carries.', 'Not the content.'],
        ['Why is the electric light a good test case for McLuhan’s idea?', 'It carries no content at all, yet it created night work, night sport and night cities, so its effect must come from the medium itself.', 'No content.'],
        ['Name two human abilities and the media McLuhan said extend them.', 'The wheel extends the foot; the book extends the eye (and the phone extends the voice and memory).', 'Body.'],
        ['Thoreau says farmers set their clocks by the trains. Explain in two sentences how this supports McLuhan.', 'The railroad changed how a whole region kept time, whatever goods it carried. The change came from the medium, regular and fast trains, not from any message.', 'Time.'],
        ['Give one fair criticism of McLuhan.', 'Many of his claims are vague and hard to test, so scholars still argue about how far they hold.', 'Testing.'],
        ['Choose a medium you use, such as a messaging app or a smartwatch. Write one change it made in your life that does not depend on any particular message.', 'For example: with a smartwatch I check messages without taking out my phone, so I glance away from people more often, but for shorter moments.', 'Habit.']],
      pxj: [['「メディアはメッセージ」でマクルーハンが言いたかったことを1文で。', '新しいメディアは、どんな中身を運ぶかに関係なく、人の暮らしと働き方を変える。', '中身ではない。'],
        ['電球がマクルーハンの考えのよい試金石になるのはなぜ？', '中身をまったく運ばないのに、夜の仕事・夜のスポーツ・夜の街を生んだので、効果はメディアそのものから来ているはずだから。', '中身なし。'],
        ['マクルーハンが「のばす」と言った人の力と、そのメディアを2組。', '車輪は足をのばし、本は目をのばす（電話は声と記憶をのばす）。', '体。'],
        ['ソローは、農家が列車で時計を合わせると書く。これがマクルーハンを支える理由を2文で。', '鉄道は、何を運ぶかに関係なく、地域全体の時間の守り方を変えた。変化はメッセージではなく、規則正しく速い列車というメディアから来た。', '時間。'],
        ['マクルーハンへの正当な批判を1つ。', '主張の多くがあいまいで確かめにくく、どこまで当てはまるか今も議論がある。', '検証。'],
        ['自分の使うメディア（メッセージアプリ・スマートウォッチなど）を1つえらぶ。特定のメッセージによらない、暮らしの変化を1つ書く。', '例：スマートウォッチでスマホを出さずにメッセージを見るので、人から目をそらす回数はふえたが、一回は短くなった。', '習慣。']]
    },
    las150u2: {
      w: ['The king, Thamus, says writing gives "the show of wisdom without the reality": people will trust written marks instead of memory and will seem to know what they do not.',
        'A moral panic is fear that grows faster than the evidence, as with novels in the 1700s and comics in the 1950s. Calling something a moral panic does not mean every worry about it is wrong.',
        'Asking for evidence avoids two mistakes at once: believing every alarm and dismissing every worry. Some concerns, such as screens and sleep, do have support.',
        'Plato used writing to record a warning against writing. The warning survives only because the new medium kept it, a neat irony that shows the fear was only part of the story.',
        'Studies link screens in bedrooms, especially late at night, with shorter and worse sleep. That worry has good support, unlike claims that phones cause crime or that novels destroy real life.'],
      wj: ['王タモスは、書くことは「本物でない知恵の見かけ」をあたえると言う。人は記憶でなく書かれた印にたより、知らないことを知っているように見えるようになる。',
        'モラル・パニックは、証拠より速くふくらむ恐れ。1700年代の小説や1950年代のマンガがそうだった。モラル・パニックと呼んでも、それについての心配がすべてまちがいという意味ではない。',
        '証拠をたずねれば、二つのまちがいを同時にさけられる。どの警告も信じることと、どの心配も退けること。画面と睡眠のように、支えのある心配もある。',
        'プラトンは、書くことへの警告を書いて残した。警告が今に残るのは新しいメディアが保ったからで、皮肉なことに、恐れは話の一部にすぎなかったとわかる。',
        '寝室の画面、とくに夜おそくの画面は、睡眠を短く浅くすることが研究で示されている。電話が犯罪を生む・小説が現実をこわすといった主張とちがい、この心配には十分な支えがある。'],
      x: [['In his 1800 Preface to Lyrical Ballads, Wordsworth blames a public "craving for extraordinary incident" partly on two causes. Which?', 'Great national events and the crowding of people into cities, fed hourly by fast news', ['Schools that teach too much poetry', 'Shakespeare and Milton being too long to read', 'Readers who are lazy by nature'],
        'He writes that the "encreasing accumulation of men in cities" produces a craving that "the rapid communication of intelligence hourly gratifies". It is an early complaint that fast news changes the mind, made without data.'],
        ['In Northanger Abbey (chapter 5), what does the narrator say about a young lady who lays down her book saying "Oh! it is only a novel!"?', 'That novels display "the greatest powers of the mind", so her shame is misplaced', ['That she should read only sermons', 'That novels make young women lose touch with real life', 'That novels should be kept out of schools'],
          'Austen answers the novel-panic from inside a novel: the medium being attacked, she says, shows genius, wit and "the most thorough knowledge of human nature".']],
      xj: [['1800年の『抒情歌謡集』序文で、ワーズワースは人びとの「並はずれた出来事への渇き」の原因の一部を2つあげる。どれ？', '国の大事件と、都市への人の集中。それを速いニュースが毎時間みたす', ['詩を教えすぎる学校', 'シェイクスピアとミルトンが長すぎること', '生まれつきなまけ者の読者'],
        'かれは「都市にますます人が集まる」ことが渇きを生み、それを「知らせの速い伝わり」が毎時間みたすと書く。速いニュースが心を変えるという早い時期の苦情で、データはない。'],
        ['『ノーサンガー・アビー』第5章で、「あら、ただの小説よ」と本を置く若い女性について、語り手は何と言う？', '小説は「心の最高の力」を示すのだから、はずかしがるのはまちがい', ['説教の本だけを読むべきだ', '小説は若い女性に現実を見失わせる', '小説は学校から遠ざけるべきだ'],
          'オースティンは小説の中から小説へのパニックに答える。攻撃されているメディアこそ、才能と機知と「人間性のもっとも深い知識」を示すと言う。']],
      f: { tm: 'Example: "Headline: "AI chatbots are making students unable to think." The article quotes two teachers and one survey of 300 students about how often they use chatbots. It gives no measure of thinking before and after. So the evidence shows use, not harm. I would want a study that compares students’ work with and without chatbots."',
        tmj: '例：「見出し「AIチャットボットで学生が考えられなくなる」。記事は先生2人の話と、学生300人にチャットボットをどれだけ使うかを聞いた調査を出している。前と後の考える力は測っていない。だから証拠が示すのは使っていることで、害ではない。チャットボットを使った学生と使わない学生の課題をくらべる研究がほしい。」',
        refs: ['Plato, Phaedrus 274b–279c (B. Jowett translation)', 'S. Cohen (1972), Folk Devils and Moral Panics', 'W. Wordsworth (1800), Preface to Lyrical Ballads; J. Austen (1817), Northanger Abbey, Chapter 5'] },
      ...RD(src('Plato, Phaedrus, from 274b to the end: the story of Theuth and Thamus and what follows (B. Jowett translation)', 'プラトン『パイドロス』274b から終わりまで：テウトとタモスの話とそのあと（ジョウェット英訳）', GB(1636), 20,
        'Socrates says written words "preserve a solemn silence" when you ask them a question. Which of his complaints about writing would you also make about a search engine or a chatbot, and which no longer fits?',
        'ソクラテスは、書かれたことばは質問されても「おごそかにだまっている」と言う。書くことへのかれの不満のうち、検索エンジンやチャットボットにも言えるものと、もう当てはまらないものはどれ？'),
        src('J. Austen (1817), Northanger Abbey, Chapter 5', 'J・オースティン『ノーサンガー・アビー』（1817年）第5章', GB(121), 11,
          'Find the narrator’s defence of novels. What does she say critics and readers do to novels, and what does she claim novels contain?',
          '語り手の小説の弁護をさがす。批評家と読者が小説にどんなことをしていると言い、小説には何があると言っている？'),
        src('W. Wordsworth (1800), Preface to Lyrical Ballads, second edition', 'W・ワーズワース『抒情歌謡集』第2版の序文（1800年）', GB(8905), 54,
          'Find the passage on "a craving for extraordinary incident". What causes does Wordsworth name, and what evidence does he give? Rewrite his worry as a claim that could be tested today.',
          '「並はずれた出来事への渇き」の所をさがす。ワーズワースはどんな原因をあげ、どんな証拠を出している？ かれの心配を、今なら確かめられる主張に書きかえる。'),
        tb('ps', '6.4', 'Observational Learning (Modeling)', '6-4-observational-learning-modeling', 13,
          'Read how Bandura’s Bobo doll study is described and what the section says about violent media. What kind of evidence is a lab study like this, and what can it not show about real life?',
          'バンデューラのボボ人形の実験と、暴力的なメディアについての説明を読む。このような実験室の研究はどんな証拠で、現実の暮らしについて何を示せない？'),
        tb('so', '8.4', 'Theoretical Perspectives on Media and Technology', '8-4-theoretical-perspectives-on-media-and-technology', 18,
          'Note the three perspectives (functionalist, conflict, symbolic interactionist). Which one would best explain a moral panic, and why?',
          '3つの見方（機能主義・対立・象徴的相互作用）をメモする。モラル・パニックをいちばんよく説明するのはどれで、なぜ？')),
      px: [['What did the king in Phaedrus fear writing would do?', 'Make people forgetful, because they would trust written marks instead of their own memory, and make them seem wise without being wise.', 'Memory.'],
        ['Define a moral panic in one sentence.', 'Public fear about something new (a medium, a group, a habit) that grows faster than the evidence of harm.', 'Fear and evidence.'],
        ['Give three media that were once feared, with the fear about each.', 'Novels in the 1700s (losing touch with real life); comic books in the 1950s (causing crime); television, video games or smartphones (harming the young).', 'History.'],
        ['What did later research find about Wertham’s evidence, and why does it matter?', 'He handled his evidence badly: checks of his notes found cases changed or overstated to fit his claim. Strong policy (the comics code) was built on weak evidence.', 'Evidence.'],
        ['Which worry about screens has good support, and what is one sensible change because of it?', 'Screens in bedrooms disturbing sleep; for example, charge the phone outside the bedroom at night.', 'Sleep.'],
        ['A newspaper says a new game "rewires children’s brains". Write three questions to ask before believing it.', 'What exactly was measured? Compared with which group or activity? How large was the effect, and has anyone repeated the result?', 'Measure, compare, size.']],
      pxj: [['『パイドロス』の王は、書くことが何をすると恐れた？', '人は自分の記憶でなく書かれた印にたよるので忘れっぽくなり、本当にかしこくないのにかしこく見えるようになる。', '記憶。'],
        ['モラル・パニックを1文で定義する。', '新しいもの（メディア・集団・習慣）への世の中の恐れが、害の証拠より速くふくらむこと。', '恐れと証拠。'],
        ['かつて恐れられたメディアを3つ、それぞれの恐れといっしょに。', '1700年代の小説（現実を見失う）、1950年代のマンガ（犯罪を生む）、テレビ・ゲーム・スマホ（若者に害）。', '歴史。'],
        ['ワーサムの証拠について後の研究は何を見つけ、なぜそれが大事？', '証拠のあつかいが悪かった。メモを調べると、主張に合うよう事例が変えられたり大げさにされたりしていた。弱い証拠の上に強い政策（マンガの規約）が作られた。', '証拠。'],
        ['画面についての心配で支えがあるのはどれ？ それにもとづく、理にかなった変更を1つ。', '寝室の画面が睡眠をさまたげること。例：夜はスマホを寝室の外で充電する。', '睡眠。'],
        ['新聞が、新しいゲームは「子どもの脳を作りかえる」と書く。信じる前にたずねる問いを3つ。', '何を測った？ どの集団・どの活動とくらべた？ 効果はどれくらいの大きさで、ほかの人がくりかえして確かめた？', '測る・くらべる・大きさ。']]
    },
    las150u3: {
      w: ['A ratings survey that night found only a small share of radio households listening; most were tuned to a popular comedy show. The legend grew mainly from newspaper stories the next morning.',
        'Newspapers were losing advertising money to radio, so a story that made radio look dangerous served their interests. When one medium reports on a rival, ask who gains from the story.',
        null,
        'The panic story seemed to show media injecting ideas straight into a passive audience, the "hypodermic needle". When the story itself turned out exaggerated, so did the proof for the model.',
        'Lazarsfeld’s team found that few voters changed their vote because of radio or newspapers. Most kept their earlier leanings, and influence often passed through people they knew.'],
      wj: ['その夜の聴取率調査では、番組を聞いていたのはラジオのある家のごく一部で、多くは人気のお笑い番組を聞いていた。伝説はおもに、翌朝の新聞記事から育った。',
        '新聞はラジオに広告のお金をうばわれていたので、ラジオをこわく見せる話は新聞の得になった。あるメディアがライバルについて伝えるときは、だれが得をするかを問う。',
        null,
        'パニックの話は、メディアが受け身の聴衆に考えを直接注射するという「皮下注射針」を示すように見えた。話そのものが大げさだとわかると、このモデルの証拠も大げさだった。',
        'ラザースフェルドたちは、ラジオや新聞のせいで投票先を変えた人は少ないと見つけた。多くは前からの傾きを保ち、影響は知り合いを通して伝わることが多かった。'],
      r: {
        2: ['Mina’s aunt starts sorting her recycling after a TV program about plastic. Which explanation best fits the two-step flow?', 'Mina’s cousin, who follows environmental news closely, talked about the program at dinner and convinced her', ['The program injected the idea directly into everyone who watched', 'The city government ordered her to recycle that week', 'She changed without anyone, or any media, being involved'],
          'In the two-step flow, ideas move from media to opinion leaders, and from them to friends and family. A trusted person often carries the message the last step.']
      },
      rj: {
        2: ['ミナのおばが、プラスチックについてのテレビ番組のあと、ごみの分別を始める。2段階の流れにいちばん合う説明は？', '環境のニュースをよく追っているミナのいとこが、夕食で番組の話をして、おばを説得した', ['番組が、見た人全員に考えを直接注射した', '市役所がその週に分別を命じた', 'だれもメディアも関わらずに変わった'],
          '2段階の流れでは、考えはメディアからオピニオン・リーダーへ、そこから友だちや家族へ進む。最後の一歩を運ぶのは、信頼される人であることが多い。']
      },
      x: [['In The War of the Worlds (Book I, chapter XIV, "In London"), why could most Londoners read the alarming Sunday-paper telegrams "without any personal tremors"?', 'They felt personally secure, and startling news in the papers had become a matter of course', ['The papers were printed in French', 'The telegrams were proved false the same morning', 'The government had banned all Sunday papers'],
        'Wells imagines the opposite of the hypodermic needle: readers used to sensational papers shrug off even true alarming news. He even mocks an account that said "all London was electrified": plenty of Londoners did not hear of the Martians until Monday morning.'],
        ['In Propaganda (1928), Edward Bernays writes about the "invisible government" of people who shape public opinion. What is his attitude to it?', 'He treats it as a necessary part of democratic society, not as something to abolish', ['He wants it banned by law', 'He says it does not exist', 'He says only governments may use it'],
          'Bernays writes that "the conscious and intelligent manipulation of the organized habits and opinions of the masses is an important element in democratic society". Read him as a strong claim from a man who sold this service.']],
      xj: [['『宇宙戦争』第1部第14章「ロンドンで」で、多くのロンドン市民が日曜新聞のおそろしい電報を「少しも身ぶるいせずに」読めたのはなぜ？', '自分は安全だと感じていて、新聞のおどろくようなニュースは当たり前になっていたから', ['新聞がフランス語で印刷されていたから', '電報がその朝のうちにうそだとわかったから', '政府が日曜新聞をすべて禁止していたから'],
        'ウェルズは皮下注射針の反対を描く。刺激的な新聞に慣れた読者は、本当のおそろしいニュースでも気にとめない。「ロンドンじゅうが電気にうたれた」と書いた記録をからかい、月曜の朝まで火星人のことを知らなかった市民がたくさんいたと書く。'],
        ['『プロパガンダ』（1928年）で、エドワード・バーネイズは世論を形づくる人びとの「見えない政府」について書く。かれの態度は？', '民主的な社会に必要な一部とみなし、なくすべきものとは考えない', ['法律で禁止したい', 'そんなものはないと言う', '政府だけが使ってよいと言う'],
          'バーネイズは「大衆の組織された習慣と意見を、意識的に知的にあやつることは、民主的な社会の大事な要素だ」と書く。このサービスを売っていた人の強い主張として読む。']],
      f: { tm: 'Example: "I started to believe that coffee in the afternoon hurts my sleep. I had seen articles about it before and ignored them. What changed my mind was my sister, who stopped drinking it after lunch and told me she slept better. The media gave the idea; a person I trust made it count. That is the two-step flow."',
        tmj: '例：「午後のコーヒーは睡眠に悪いと思うようになった。前にも記事は見ていたが、気にしなかった。考えを変えたのは姉で、昼すぎに飲むのをやめたらよく眠れると教えてくれた。考えを出したのはメディア、それを効かせたのは信頼する人。これが2段階の流れ。」',
        refs: ['H. Cantril (1940), The Invasion from Mars: A Study in the Psychology of Panic', 'P. F. Lazarsfeld, B. Berelson and H. Gaudet (1944), The People’s Choice', 'E. Katz and P. F. Lazarsfeld (1955), Personal Influence'] },
      ...RD(src('H. G. Wells (1898), The War of the Worlds, Book I, Chapter XIV "In London"', 'H・G・ウェルズ『宇宙戦争』（1898年）第1部第14章「ロンドンで」', GB(36), 31,
        'Trace how the news reaches London: the first telegram, the Sunday papers, the evening news, the first fleeing. At each step, who believed it, and why did so many not react?',
        'ニュースがロンドンに届く道すじをたどる：最初の電報、日曜新聞、夕方の知らせ、最初ににげ出す人。それぞれの段階で、だれが信じ、なぜ多くの人は反応しなかった？'),
        src('E. L. Bernays (1928), Propaganda, Chapters I "Organizing Chaos" and II "The New Propaganda"', 'E・L・バーネイズ『プロパガンダ』（1928年）第1章「混乱を組織する」・第2章「新しいプロパガンダ」', GB(78634), 35,
          'Bernays believes a few people can "mold the mind of the masses". Compare his view with the Erie County finding that few people changed their vote because of media. Where does he overstate, and where might he be right?',
          'バーネイズは、少数の人が「大衆の心を形づくれる」と考える。メディアのせいで投票先を変えた人は少ないというエリー郡の結果とくらべる。かれはどこで言いすぎで、どこでは正しいかもしれない？'),
        tb('ag', '6.1', 'The Nature of Public Opinion', '6-1-the-nature-of-public-opinion', 30,
          'Find how the section explains political socialization through family, school, peers and media. Which agents in your own life work like opinion leaders?',
          '家族・学校・仲間・メディアによる政治的社会化の説明をさがす。自分の暮らしで、オピニオン・リーダーのように働いているのはだれ？'),
        tb('ps', '12.3', 'Attitudes and Persuasion', '12-3-attitudes-and-persuasion', 20,
          'Note the elaboration likelihood model, with its central and peripheral routes. Which route does an opinion leader you trust usually use with you?',
          '精緻化見込みモデル（中心ルートと周辺ルート）をメモする。あなたが信頼するオピニオン・リーダーは、ふだんどちらのルートであなたに働きかける？')),
      px: [['When did the War of the Worlds broadcast air, and how was it told?', 'On 30 October 1938 on CBS radio, as a series of news bulletins about Martians landing in New Jersey.', 'Halloween eve.'],
        ['What evidence suggests the 1938 panic was exaggerated?', 'A ratings survey that night found only a small share of radio households listening; most were tuned to a comedy show.', 'Ratings.'],
        ['What is the hypodermic needle model, and why is it too simple?', 'The idea that media inject ideas straight into passive audiences. It ignores that people choose, talk with others and resist.', 'Passive?'],
        ['Describe the two-step flow in two sentences.', 'Ideas often go from media to opinion leaders, who follow the news closely. The leaders then pass them on to friends and family, who trust them.', 'Two steps.'],
        ['What did the 1940 Erie County study find about vote changes?', 'Few people changed their vote because of radio or newspapers; personal influence mattered more.', 'Few.'],
        ['A company wants students to try a new study app. Using the two-step flow, design one step of its campaign.', 'For example: give the app first to class representatives and study-group leaders and ask for honest reviews, because classmates trust them more than ads.', 'Leaders first.']],
      pxj: [['『宇宙戦争』の放送はいつで、どんな形で語られた？', '1938年10月30日、CBS ラジオで、火星人がニュージャージーに着陸したというニュース速報の連続として。', 'ハロウィーンの前夜。'],
        ['1938年のパニックが大げさだったと示す証拠は？', 'その夜の聴取率調査で、番組を聞いていたのはラジオのある家のごく一部で、多くはお笑い番組を聞いていた。', '聴取率。'],
        ['皮下注射針モデルとは何で、なぜ単純すぎる？', 'メディアが受け身の聴衆に考えを直接注射するという見方。人がえらび、ほかの人と話し、さからうことを見落としている。', '受け身？'],
        ['2段階の流れを2文で説明する。', '考えはまず、ニュースをよく追うオピニオン・リーダーに届くことが多い。リーダーがそれを、かれらを信頼する友だちや家族に伝える。', '2段階。'],
        ['1940年のエリー郡の研究は、投票先の変更について何を見つけた？', 'ラジオや新聞のせいで投票先を変えた人は少なく、人からの影響のほうが大きかった。', '少ない。'],
        ['ある会社が、学生に新しい勉強アプリを使ってほしい。2段階の流れを使って、キャンペーンの一歩を考える。', '例：まずクラス委員や勉強会のリーダーにアプリをわたし、正直な感想をたのむ。同級生は広告よりかれらを信頼するから。', 'まずリーダー。']]
    },
    las150u4: {
      w: ['Undecided voters’ ranking of issues matched how much space the media gave each issue. The media did not tell them what to think, but they did shape what seemed important.',
        null,
        'Agenda setting works through repetition and prominence. Asking whether you chose the issue or simply saw it every day separates your own judgment from the ranking of your feed.',
        'Cohen’s 1963 line, that the press is "stunningly successful in telling them what to think about", became the idea that McCombs and Shaw tested in 1968.',
        'Once the media make an issue seem important, people use it as the yardstick for leaders. A leader judged mainly on prices one year may be judged on security the next.'],
      wj: ['まだ決めていない有権者の争点の順位は、メディアがそれぞれの争点にさいた量と合っていた。メディアは何を考えるかは決めなかったが、何が大事に見えるかは形づくった。',
        null,
        '議題設定は、くりかえしと目立つ位置で働く。自分でえらんだ争点か、毎日見たから大事に思えるのかを問うと、自分の判断とフィードの並べ方を分けられる。',
        'コーエンの1963年のことば、報道は「何について考えるかを伝えることには、おどろくほど成功している」が、マコームズとショーが1968年に確かめた考えになった。',
        'メディアがある争点を大事に見せると、人はそれをものさしにして指導者を判断する。ある年は物価で判断された指導者が、次の年は安全で判断されることもある。'],
      r: {
        1: ['A newspaper reports only true facts, but for a month it puts crime on the front page every day and housing costs on page 12. Which effect is most likely?', 'Readers come to rank crime as a bigger problem than housing, though no lie was told', ['Readers ignore the front page completely', 'Readers decide that housing is the most important issue', 'There is no effect, because all the facts were true'],
          'Agenda setting needs no false information: choosing what comes first and what is left out is enough to shape which problems people think are important.']
      },
      rj: {
        1: ['ある新聞は本当のことだけを伝えるが、1か月のあいだ毎日、犯罪を1面に、住まいの費用を12面にのせる。いちばん起きそうな効果は？', 'うそは一つもないのに、読者は住まいより犯罪を大きな問題だと順位づけるようになる', ['読者は1面をまったく見なくなる', '読者は住まいがいちばん大事な争点だと決める', '事実はすべて本当なので効果はない'],
          '議題設定にうそは要らない。何を先に出し、何をはぶくかをえらぶだけで、人がどの問題を大事と思うかが形づくられる。']
      },
      x: [['In "Liberty and the News" (1920), Walter Lippmann writes that there can be no liberty for a community which lacks what?', 'The information by which to detect lies', ['A national newspaper owned by the state', 'Enough advertising to pay every reporter', 'Laws that punish criticism of the government'],
        'Lippmann argues that freedom of opinion means little if people cannot check the facts. The important thing, he says, is to make opinion "increasingly responsible to the facts".'],
        ['In "Journalism and the Higher Law" (1920), Lippmann attacks news people who make something "a higher law than truth". What?', 'Their own beliefs about what the public should think', ['The orders of their advertisers only', 'The rules of grammar', 'The laws passed by Congress'],
          'He writes that those who "make of their own beliefs a higher law than truth" attack "the foundations of our constitutional system". Choosing what the public may know is a form of agenda setting.']],
      xj: [['『自由とニュース』（1920年）で、ウォルター・リップマンは、何を欠く社会には自由がありえないと書く？', 'うそを見ぬくための情報', ['国がもつ全国紙', '記者全員に給料をはらえるだけの広告', '政府への批判を罰する法律'],
        'リップマンは、事実を確かめられなければ意見の自由はほとんど意味がないと言う。大事なのは、意見を「ますます事実に責任をもつもの」にすることだという。'],
        ['「ジャーナリズムと高次の法」（1920年）で、リップマンは、何かを「真実より高い法」にするニュースの送り手を批判する。何を？', '人びとが何を考えるべきかについての、自分の信念', ['広告主の命令だけ', '文法の決まり', '議会が作った法律'],
          'かれは、「自分の信念を真実より高い法にする」人は「憲法の仕組みの土台」をこわしていると書く。人びとが何を知ってよいかをえらぶことは、議題設定の一つの形。']],
      f: { tm: 'Example: "My feed today: (1) a celebrity’s wedding, (2) a viral video of a car crash, (3) a new phone release. Missing: the rise in youth unemployment, which a government report showed this week. It is slow and has no single picture, so it never reaches the top, yet it affects more people my age than any of the three."',
        tmj: '例：「今日のフィード：①芸能人の結婚、②話題の車の事故の動画、③新しいスマホの発売。ないもの：今週、政府の報告で出た若者の失業の増加。ゆっくりで、一枚の写真にならないので上に来ないが、三つのどれより、わたしと同じ年の人に関わる。」',
        refs: ['B. C. Cohen (1963), The Press and Foreign Policy', 'M. McCombs and D. Shaw (1972), "The Agenda-Setting Function of Mass Media", Public Opinion Quarterly 36(2), 176–187', 'S. Iyengar and D. R. Kinder (1987), News That Matters'] },
      ...RD(src('W. Lippmann (1920), Liberty and the News, the essay "Liberty and the News"', 'W・リップマン『自由とニュース』（1920年）の論文「自由とニュース」', GB(77035), 42,
        'Find what Lippmann says should be done to make news more trustworthy, for example about the sources of news and the training of reporters. Which of his ideas would help most against agenda setting by a few big platforms today?',
        'ニュースをもっと信頼できるものにするために、リップマンが何をすべきと言っているかをさがす（ニュースの出どころ、記者の訓練など）。今、少数の大きなプラットフォームによる議題設定に対していちばん役立つのはどれ？'),
        src('W. Lippmann (1920), Liberty and the News, the essay "Journalism and the Higher Law"', 'W・リップマン『自由とニュース』（1920年）の論文「ジャーナリズムと高次の法」', GB(77035), 17,
          'Lippmann quotes Justice Holmes that truth is "the only ground upon which men’s wishes safely can be carried out". Explain why he thinks editors who put their beliefs above truth attack a democracy itself.',
          'リップマンは、真実は「人の望みを安全に実現できるただ一つの土台」というホームズ判事のことばを引く。信念を真実より上におく編集者が、民主主義そのものをこわすとかれが考える理由を説明する。'),
        tb('ag', '8.4', 'The Impact of the Media', '8-4-the-impact-of-the-media', 27,
          'Find agenda setting, framing and priming in this section. Write one example of each from this week’s news.',
          'この節の議題設定・フレーミング・プライミングをさがす。今週のニュースから、それぞれの例を1つずつ書く。'),
        tb('po', '12.3', 'How Do Media and Elections Interact?', '12-3-how-do-media-and-elections-interact', 18,
          'Note what "horse-race" coverage is. How does it set an agenda: what does it make voters think about, and what does it push out?',
          '「競馬型」の報道とは何かをメモする。それはどう議題を設定する？ 有権者に何を考えさせ、何を押し出す？'),
        qp('ag', 8, 'rq', 'Answer the review questions, then mark the ones that are about agenda setting, framing or priming.', '章末の問いに答え、議題設定・フレーミング・プライミングに関わる問いに印をつける。')),
      px: [['State Cohen’s 1963 idea in your own words.', 'The press is not very good at telling people what to think, but very good at telling them what to think about.', 'About.'],
        ['What did McCombs and Shaw measure in Chapel Hill, and what did they find?', 'They asked undecided voters which issues mattered most and measured the media space for each issue; the two rankings matched almost perfectly.', 'Two rankings.'],
        ['How does agenda setting mostly work?', 'Through repetition and prominence: the top story, the front page, the trending list.', 'Where and how often.'],
        ['Explain priming with an example.', 'After weeks of news about prices, people judge the president mainly by how prices are handled, rather than by other issues.', 'Yardstick.'],
        ['Why can reporting that is entirely true still shape a country’s priorities?', 'Because choosing what to put first and what to leave out decides which problems seem important, even if every fact is true.', 'Selection.'],
        ['Plan a one-week check of your own agenda. What will you record?', 'Each day, the top three topics in my feed and the three issues I think matter most; at the end, I compare the two lists to see whether my priorities follow the feed.', 'Two lists.']],
      pxj: [['コーエンの1963年の考えを自分のことばで。', '報道は、人に何を考えるかを伝えるのはあまりうまくないが、何について考えるかを伝えるのはとてもうまい。', 'について。'],
        ['マコームズとショーはチャペルヒルで何を測り、何を見つけた？', 'まだ決めていない有権者にどの争点が大事かをたずね、メディアがそれぞれの争点にさいた量を測った。二つの順位はほぼぴったり合った。', '二つの順位。'],
        ['議題設定はおもにどう働く？', 'くりかえしと目立つ位置で。トップ記事・1面・トレンドの一覧。', 'どこに・何回。'],
        ['プライミングを例で説明する。', '物価のニュースが何週間も続くと、人はほかの争点より、物価をどうあつかったかで大統領を判断する。', 'ものさし。'],
        ['すべて本当の報道でも、国の優先順位を形づくれるのはなぜ？', '何を先に出し何をはぶくかをえらぶと、どの事実も本当でも、どの問題が大事に見えるかが決まるから。', 'えらぶこと。'],
        ['自分の議題を1週間しらべる計画を立てる。何を記録する？', '毎日、フィードの上位3つの話題と、自分が大事だと思う3つの争点。最後に二つのリストをくらべ、自分の優先順位がフィードにしたがっているかを見る。', '二つのリスト。']]
    },
    las150u5: {
      w: ['White’s editor kept every wire story for a week: he used about one in ten, and some reasons were personal, such as "I don’t care for this kind of story". News is a selection, not a mirror.',
        null,
        'News values favour events that are negative, sudden, near and personal. A slow, steady improvement has none of these, so it rarely makes the headlines even when it matters a lot.',
        'White used the word "gatekeeper" because the editor stood at a gate: what he let through became news, and what he rejected never existed for his readers.',
        'Today platform rankings and millions of sharers also decide what passes the gate. The questions stay the same: what passed, what was left outside, and by whose choice?'],
      wj: ['ホワイトの編集者は1週間、通信社の記事をすべて取っておいた。使ったのは約10本に1本で、「この種の話は好きじゃない」のような個人的な理由もあった。ニュースは鏡ではなく、えらばれたもの。',
        null,
        'ニュース価値は、悪い・突然・近い・個人の話の出来事を好む。ゆっくり着実なよい変化にはどれもないので、とても大事でも見出しにならない。',
        'ホワイトが「ゲートキーパー」と呼んだのは、編集者が門に立っていたから。通したものはニュースになり、はねたものは読者にとって存在しなかった。',
        '今は、プラットフォームの並べ方と、何百万人もの共有も門を通るものを決める。問いは同じ：何が通り、何が外に残り、だれがえらんだのか？'],
      r: {
        1: ['Suppose three things happen on the same day: a famous singer is hurt in a sudden car crash in your city, a factory abroad has an ordinary day, and child deaths worldwide keep falling slowly. Which will most likely lead the news?', 'The singer’s crash, because it is negative, sudden, near and about a famous person', ['The ordinary day at the factory abroad', 'The slow fall in child deaths', 'All three will get equal space'],
          'Galtung and Ruge’s news values predict that negative, unexpected, nearby events about famous people pass the gate most easily.']
      },
      rj: {
        1: ['同じ日に三つのことが起きたとする：有名な歌手があなたの町で突然の車の事故でけがをする、外国の工場でふつうの一日が過ぎる、世界の子どもの死亡がゆっくり減り続ける。いちばんニュースのトップになりそうなのは？', '歌手の事故。悪い・突然・近い・有名な人の話だから', ['外国の工場のふつうの一日', '子どもの死亡がゆっくり減ること', '三つとも同じ量であつかわれる'],
          'ガルトゥングとルーゲのニュース価値によれば、悪くて思いがけない、近くの、有名な人の出来事がいちばん門を通りやすい。']
      },
      x: [['In Public Opinion (chapter XXIV), Lippmann compares the press to what?', 'The beam of a searchlight that moves restlessly about, bringing one episode and then another out of darkness', ['A mirror that reflects the whole world', 'A library that keeps every fact', 'A judge who decides what is true'],
        'He adds that people "cannot govern society by episodes, incidents, and eruptions". The press lights up a few events; steady knowledge has to come from other institutions.'],
        ['Lippmann writes that "news and truth are not the same thing". What does he say is the function of news?', 'To signalize an event', ['To bring every hidden fact to light', 'To tell readers what they should believe', 'To replace schools and libraries'],
          'His contrast: "The function of news is to signalize an event, the function of truth is to bring to light the hidden facts". News points at something; the full picture needs more work.']],
      xj: [['『世論』第24章で、リップマンは報道を何にたとえる？', '落ち着きなく動き、一つのできごと、また一つと、やみから光の中に出すサーチライトの光', ['世界全体をうつす鏡', 'すべての事実を保管する図書館', '何が本当かを決める裁判官'],
        'かれは、人は「エピソードや事件や噴出だけで社会を治めることはできない」と続ける。報道が照らすのはいくつかの出来事だけで、ふだんの知識はほかの仕組みから来なければならない。'],
        ['リップマンは「ニュースと真実は同じものではない」と書く。かれの言うニュースの役目は？', '出来事を知らせること', ['かくれた事実をすべて明るみに出すこと', '読者が何を信じるべきかを伝えること', '学校や図書館に代わること'],
          'かれのくらべ方：「ニュースの役目は出来事を知らせること、真実の役目はかくれた事実を明るみに出すこと」。ニュースは何かを指さすだけで、全体の姿にはもっと仕事が要る。']],
      f: { tm: 'Example: "Today’s top story: a fire at a famous department store in Seoul injured twelve people. Negative: yes, there were injuries. Sudden: yes, it happened this morning. Near: yes, it is my city. Famous: the store is well known. Personal: the article opens with one shop worker’s escape. It fits all five values, so it is no surprise that it leads."',
        tmj: '例：「今日のトップ：ソウルの有名なデパートで火事があり、12人がけがをした。悪い：はい、けが人がいる。突然：はい、今朝起きた。近い：はい、わたしの町。有名：よく知られた店。個人：記事は一人の店員がにげた話から始まる。5つすべてに合うので、トップになるのはおどろくことではない。」',
        refs: ['D. White (1950), "The Gate Keeper: A Case Study in the Selection of News", Journalism Quarterly 27(4), 383–390', 'J. Galtung and M. Ruge (1965), "The Structure of Foreign News", Journal of Peace Research 2(1), 64–90', 'W. Lippmann (1922), Public Opinion, Chapters XXIII–XXIV'] },
      ...RD(src('W. Lippmann (1922), Public Opinion, Chapter XXIII "The Nature of News"', 'W・リップマン『世論』（1922年）第23章「ニュースの性質」', GB(6456), 43,
        'Lippmann says news is not a mirror of social conditions but "the report of an aspect that has obtruded itself". Find one of his examples and explain why a slow problem gets little news until something happens.',
        'リップマンは、ニュースは社会の状態の鏡ではなく「表に出てきた一面の報告」だと言う。かれの例を1つさがし、ゆっくりした問題は何かが起きるまでほとんどニュースにならない理由を説明する。'),
        src('W. Lippmann (1922), Public Opinion, Chapter XXIV "News, Truth, and a Conclusion"', 'W・リップマン『世論』（1922年）第24章「ニュース・真実・結論」', GB(6456), 16,
          'Find the "searchlight" passage. What does Lippmann think must exist besides the press for a society to know itself?',
          '「サーチライト」の所をさがす。社会が自分を知るために、報道のほかに何がなければならないとリップマンは考えている？'),
        tb('ag', '8.1', 'What Is the Media?', '8-1-what-is-the-media', 26,
          'Note the functions of the media named in this section, such as informing, entertaining and acting as a watchdog. Which function depends most on gatekeeping, and why?',
          'この節のメディアの役目（知らせる・楽しませる・番犬になるなど）をメモする。ゲートキーピングにいちばんたよるのはどの役目で、なぜ？'),
        tb('po', '12.1', 'The Media as a Political Institution: Why Does It Matter?', '12-1-the-media-as-a-political-institution-why-does-it-matter', 21,
          'Find what the section says about gatekeeping and the watchdog role. Who are the gatekeepers of the news you saw today?',
          'ゲートキーピングと番犬の役目についての説明をさがす。今日あなたが見たニュースのゲートキーパーはだれ？')),
      px: [['What did White ask "Mr. Gates" to do, and what did he find?', 'Keep every wire story for a week and note why he rejected each; he used about one in ten, sometimes for personal reasons.', 'One in ten.'],
        ['List the five news values from the lecture.', 'Negative, unexpected, close to the audience, about famous people or nations, and easy to tell as a story about individuals.', 'Five.'],
        ['Why does "if it bleeds, it leads" fit news values?', 'Violent events are negative, sudden and personal, so they pass the gate easily and go to the top.', 'Bleeds.'],
        ['Why do falling child deaths rarely make headlines?', 'The change is slow, steady and positive, so it fits few news values even though it is important.', 'Slow.'],
        ['Who shares the gatekeeping role today?', 'Editors, platform rankings and the millions of users who share.', 'Three.'],
        ['Write a short, accurate headline that could help a slow, positive trend pass the gate.', 'For example: "Your child is half as likely to die before five as you were: what changed?" It makes the trend personal and surprising without exaggerating.', 'Personal, surprising, true.']],
      pxj: [['ホワイトは「ゲイツ氏」に何をたのみ、何を見つけた？', '1週間、通信社の記事をすべて取っておき、はねた理由を書くこと。使ったのは約10本に1本で、個人的な理由もあった。', '10本に1本。'],
        ['講義の5つのニュース価値をならべる。', '悪い、思いがけない、受け手に近い、有名な人や国の話、個人の物語として語りやすい。', '5つ。'],
        ['「血が流れればトップ」がニュース価値に合うのはなぜ？', '暴力の出来事は悪く、突然で、個人の話なので、門を通りやすく上に来る。', '血。'],
        ['子どもの死亡が減ることが見出しになりにくいのはなぜ？', '変化がゆっくりで着実でよいことなので、大事でもニュース価値にほとんど合わないから。', 'ゆっくり。'],
        ['今、ゲートキーパーの役目をだれが分けもっている？', '編集者、プラットフォームの並べ方、共有する何百万人もの利用者。', '三つ。'],
        ['ゆっくりしたよい変化が門を通るのを助ける、正確で短い見出しを書く。', '例：「あなたの子が5歳までに亡くなる確率は、あなたの時の半分：何が変わった？」 大げさにせず、自分ごとでおどろきのある形にする。', '自分ごと・おどろき・本当。']]
    },
    las150u6: {
      w: [null,
        'Heavy viewers more often gave answers closer to the TV world than to real statistics, and more often agreed that most people cannot be trusted. Gerbner called this the mean world syndrome.',
        'The link could run both ways: TV may make people fearful, but fearful people may also stay home and watch more TV. A correlation alone cannot tell which comes first.',
        'Counting violence year after year showed that the TV world had far more crime than viewers’ real lives. That gap is what cultivation research then compared with viewers’ beliefs.',
        'Later studies found the effects real but small and mixed with other causes. A small effect over years of heavy viewing can still matter, but it is not mind control.'],
      wj: [null,
        'テレビをよく見る人は、本当の統計よりテレビの世界に近い答えをすることが多く、「たいていの人は信用できない」に賛成することも多かった。ガーブナーはこれを「意地悪な世界症候群」と呼んだ。',
        'つながりは両方向にありうる。テレビが人をこわがらせるのかもしれないが、こわがりの人が家にいてテレビをたくさん見るのかもしれない。相関だけでは、どちらが先かわからない。',
        '暴力を毎年数えると、テレビの世界には見る人の現実の暮らしよりずっと多くの犯罪があった。培養の研究は、このずれを見る人の思いこみとくらべた。',
        'のちの研究で、効果は本物だが小さく、ほかの原因とも混ざっているとわかった。何年もたくさん見ることの小さな効果は大事でありうるが、心をあやつるものではない。'],
      r: {
        0: ['A man has watched crime dramas for three hours every night for twenty years. Crime in his city has fallen, yet he says it is more dangerous than ever. Which idea best explains this?', 'Cultivation: long, repeated exposure to the same kind of stories slowly shaped his picture of the world', ['Agenda setting by one news story he saw last week', 'The two-step flow from a friend', 'A filter bubble made by his search engine'],
          'Gerbner’s cultivation is about the steady diet over years, not one story. The world on the screen slowly becomes the world in the head.']
      },
      rj: {
        0: ['ある男性は20年間、毎晩3時間、犯罪ドラマを見てきた。町の犯罪は減ったのに、今までになく危ないと言う。いちばんよく説明する考えは？', '培養：同じ種類の話に長くくりかえし触れることで、世界の見え方が少しずつ形づくられた', ['先週見た一つのニュースによる議題設定', '友だちからの2段階の流れ', '検索エンジンが作ったフィルターバブル'],
          'ガーブナーの培養は、一つの話ではなく、何年も続く「ふだんの食事」の話。画面の中の世界が、少しずつ頭の中の世界になる。']
      },
      x: [['In the Office for National Statistics report on public perceptions of crime in England and Wales (year ending March 2016), how did views of crime in the whole country compare with views of crime in the local area?', 'Most adults thought crime in the country had gone up, while views of their own area matched reality more closely', ['People thought their own area was far more dangerous than the country', 'Views of the country matched the statistics exactly', 'Nobody was asked about the country as a whole'],
        '60% of adults said crime in the country had gone up, but only 29% of non-victims said so about their local area. What people know only through media drifts further from reality than what they see for themselves.'],
        ['In Social Organization (1909), chapter X, what does Charles Cooley say the action of the new communication is, "essentially"?', 'Stimulating, so that in some of its phases it may be injurious', ['Calming, so that it lowers stress', 'Harmless in every way', 'Too slow to affect anyone'],
          'Cooley worried about "superficiality and strain": a wider flow of messages asks more of the mind. It is a 1909 version of today’s question about the steady diet of our feeds.']],
      xj: [['英国統計局のイングランドとウェールズの犯罪の感じ方の報告（2016年3月までの1年）で、国全体の犯罪の見方と、自分の地域の見方はどうちがった？', '多くの大人は国全体の犯罪がふえたと考えたが、自分の地域の見方のほうが現実に近かった', ['自分の地域のほうが国全体よりずっと危ないと考えた', '国全体の見方は統計とぴったり合っていた', '国全体についてはだれもたずねられなかった'],
        '大人の60%が国全体の犯罪はふえたと答えたが、被害にあっていない人で自分の地域についてそう答えたのは29%だけ。メディアを通してしか知らないことは、自分で見ることより現実からずれやすい。'],
        ['『社会組織』（1909年）第10章で、チャールズ・クーリーは新しいコミュニケーションの働きは「本質的に」何だと言う？', '刺激的で、ある面では害にもなりうる', ['落ち着かせるもので、ストレスを下げる', 'どの面でも害がない', 'おそすぎてだれにも影響しない'],
          'クーリーは「浅さと緊張」を心配した。メッセージの流れが広がると、心により多くを求める。フィードという「ふだんの食事」についての今の問いの、1909年版。']],
      f: { tm: 'Example: "In two minutes I saw 14 posts. Six made the world look dangerous (a stabbing, a fire, two scam warnings, a war video, a disease scare), two made it look safe or better (a rescue, a new park), and six were neutral (food, sports). If my feed is like this every day for years, cultivation suggests I may come to overestimate danger."',
        tmj: '例：「2分で14件の投稿を見た。世界を危なく見せるもの6件（刺傷事件・火事・詐欺の注意2件・戦争の動画・病気の不安）、安全かよくなっていると見せるもの2件（救助・新しい公園）、どちらでもないもの6件（食べ物・スポーツ）。何年も毎日こうなら、培養の考えでは、わたしは危険を大きく見つもるようになるかもしれない。」',
        refs: ['G. Gerbner and L. Gross (1976), "Living with Television: The Violence Profile", Journal of Communication 26(2), 172–199', 'Office for National Statistics, Public perceptions of crime in England and Wales: year ending March 2016', 'Pew Research Center (2024), "Crime in the U.S.: Key questions answered"'] },
      ...RD(src('Office for National Statistics, Public perceptions of crime in England and Wales: year ending March 2016', '英国統計局「イングランドとウェールズの犯罪の感じ方：2016年3月までの1年」', 'https://www.ons.gov.uk/peoplepopulationandcommunity/crimeandjustice/articles/publicperceptionsofcrimeinenglandandwales/yearendingmarch2016', 25,
        'Compare what people believed about crime in the whole country and in their local area. Which belief matched the statistics better, and what does this suggest about where beliefs about the whole country come from?',
        '国全体と自分の地域について、人びとが犯罪をどう思っていたかをくらべる。統計に近かったのはどちらで、国全体についての思いこみがどこから来るかについて何がわかる？'),
        src('Pew Research Center (2024), "Crime in the U.S.: Key questions answered"', 'ピュー研究所（2024年）「アメリカの犯罪：大事な問いへの答え」', 'https://www.pewresearch.org/short-reads/2024/04/24/what-the-data-says-about-crime-in-the-us/', 11,
          'Find the long-term change in the violent crime rate and the Gallup finding about what Americans believe. Write the gap in one sentence that uses both numbers.',
          '暴力犯罪の率の長い期間の変化と、アメリカ人が何を信じているかについてのギャラップの結果をさがす。両方の数字を使って、ずれを1文で書く。'),
        src('C. H. Cooley (1909), Social Organization, Chapter X "Modern Communication: Superficiality and Strain"', 'C・H・クーリー『社会組織』（1909年）第10章「現代のコミュニケーション：浅さと緊張」', GB(72636), 12,
          'Cooley thinks the new communication is "essentially stimulating". Which of his worries would you apply to years of scrolling, and which seem dated?',
          'クーリーは、新しいコミュニケーションは「本質的に刺激的」だと考える。かれの心配のうち、何年ものスクロールに当てはめたいものと、古く見えるものはどれ？'),
        tb('so', '8.2', 'Media and Technology in Society', '8-2-media-and-technology-in-society', 28,
          'Find what the section says about violence in media and video games. What would a cultivation researcher want to measure next?',
          'メディアやゲームの暴力についての説明をさがす。培養の研究者なら、次に何を測りたい？'),
        tb('ps', '2.3', 'Analyzing Findings', '2-3-analyzing-findings', 38,
          'Note why correlation does not prove causation. Apply it to the finding that heavy TV viewers are more fearful: write two possible directions of cause and one other factor that could explain both.',
          '相関が因果を証明しない理由をメモする。テレビをよく見る人ほどこわがりだという結果に当てはめ、原因の向きを2通りと、両方を説明しうるほかの要因を1つ書く。'),
        qp('so', 8, 'sq', 'Answer the section quiz, then mark the questions about media effects.', '節の小テストに答え、メディアの効果についての問いに印をつける。')),
      px: [['What is cultivation, in one sentence?', 'Long, repeated exposure to the same kinds of stories slowly shapes our sense of what the real world is like.', 'Farming.'],
        ['What two things did Gerbner’s team compare?', 'The amount of violence on prime-time TV with real life, and heavy viewers’ beliefs about the real world with those of light viewers.', 'Screen and survey.'],
        ['What is the mean world syndrome?', 'Heavy viewers believing the world is more dangerous, and people less trustworthy, than it really is.', 'Mean.'],
        ['Give one cause-and-effect problem with cultivation findings.', 'Fearful people may stay home and watch more TV, so fear could cause viewing rather than viewing causing fear.', 'Direction.'],
        ['What puzzle about crime surveys does cultivation help explain?', 'In many countries crime fell for years while most people told surveys it was rising.', 'Surveys.'],
        ['Design a small two-week study of whether your feed cultivates fear. What will you measure and compare?', 'Each day, count dangerous and safe posts and rate my own worry about crime; then compare days with more dangerous posts with days with fewer, noting other causes such as real events nearby.', 'Count and compare.']],
      pxj: [['培養を1文で。', '同じ種類の話に長くくりかえし触れると、現実の世界がどんなものかという感じが少しずつ形づくられる。', '畑。'],
        ['ガーブナーたちがくらべた二つのことは？', 'ゴールデンタイムのテレビの暴力の量と現実、そしてテレビをよく見る人とあまり見ない人の、現実の世界についての思いこみ。', '画面と調査。'],
        ['意地悪な世界症候群とは？', 'テレビをよく見る人が、世界は本当より危なく、人は本当より信用できないと思うこと。', '意地悪。'],
        ['培養の結果の、原因と結果の問題を1つ。', 'こわがりの人が家にいてテレビをたくさん見るのかもしれず、見ることがこわさを生むのではなく、こわさが見ることを生んでいるかもしれない。', '向き。'],
        ['培養は、犯罪についての調査のどんななぞを説明する助けになる？', '多くの国で犯罪は何年も減ったのに、たいていの人は調査で「ふえている」と答えた。', '調査。'],
        ['自分のフィードが恐れを育てているかを2週間しらべる小さな研究を考える。何を測り、何をくらべる？', '毎日、危ない投稿と安全な投稿を数え、犯罪への自分の心配を点数にする。危ない投稿が多い日と少ない日をくらべ、近所の本当の出来事などほかの原因もメモする。', '数えてくらべる。']]
    },
    las150u7: {
      w: ['At one cent, the paper cost readers less than it cost to make. Day’s real customers were advertisers, who paid more as the number of readers grew.',
        'Simon’s point is that information uses up attention. The more information there is, the scarcer attention becomes, and whatever is scarce becomes valuable.',
        'In the attention economy a free service is paid for with your time, which is sold to advertisers. Asking what is being sold shows the business model behind the screen.',
        'The Sun printed invented reports of lunar forests and winged "man-bats", credited to a famous astronomer, and sales soared. Grabbing attention paid, whether or not the story was true.',
        'The advertising model made news cheap enough for ordinary workers, not only for the rich. The same model also creates a pull toward whatever grabs attention.'],
      wj: ['1セントでは、新聞は作るのにかかる費用より安く読者に売られていた。デイの本当の客は広告主で、読者がふえるほど多くはらった。',
        'サイモンが言いたいのは、情報は注意を使いつくすということ。情報が多いほど注意は足りなくなり、足りないものは価値をもつ。',
        '注意の経済では、無料のサービスはあなたの時間ではらわれ、その時間が広告主に売られる。何が売られているかを問うと、画面のうらの商売の形が見える。',
        '『サン』は、有名な天文学者の名で、月の森や羽のある「コウモリ人間」のつくり話をのせ、売り上げは急にのびた。本当かどうかに関係なく、注意を引けばもうかった。',
        '広告のしくみのおかげで、ニュースはお金持ちだけでなく、ふつうの働く人にも買える安さになった。同じしくみが、注意を引くものへ引っぱる力も生む。'],
      x: [['In the 1835 Moon Hoax articles, what did the writers "scientifically denominate" the winged creatures they claimed to have seen?', 'Vespertilio-homo, or man-bat', ['Selenites, or moon-men', 'Lunar unicorns', 'Martians'],
        'A Latin name and confident technical detail made pure invention look like science. Fake stories often borrow the look of the most trusted kind of source.'],
        ['In The Brass Check (1919), chapter XLIII, how does Upton Sinclair describe the reading matter of big newspapers and popular magazines?', 'As bait to bring the public to the hook of competitive advertising', ['As the main product that readers pay for in full', 'As a free public service paid for by the government', 'As neutral facts with no business purpose'],
          'Sinclair writes that such a paper "is a device for submitting competitive advertising to the public". His tone is angry and his examples need checking, but the business logic is the one Day used in 1833.']],
      xj: [['1835年の月のでっちあげ記事で、書き手は自分たちが見たという羽のある生きものを「学問的に」何と名づけた？', 'ウェスペルティリオ・ホモ、つまりコウモリ人間', ['セレナイト、つまり月の人', '月のユニコーン', '火星人'],
        'ラテン語の名前と自信のある細かい説明で、まったくのつくり話が学問のように見えた。にせの話は、いちばん信頼される種類の情報源の見た目を借りることが多い。'],
        ['『真鍮の札』（1919年）第43章で、アプトン・シンクレアは大新聞や人気雑誌の記事をどう表す？', '人びとを、競いあう広告の釣り針に引きよせるえさとして', ['読者が全額はらう本当の商品として', '政府がはらう無料の公共サービスとして', '商売の目的のない中立な事実として'],
          'シンクレアは、そうした新聞は「競いあう広告を人びとに差し出す装置」だと書く。口調ははげしく、例は確かめる必要があるが、商売の理屈は1833年のデイと同じ。']],
      f: { tm: 'Example: "KakaoTalk is free for me. Businesses pay for the ads, gift sales and business messages shown inside the app. What they get is my attention for a few seconds many times a day, and information about what I click helps aim those ads. So I am not only the user: my attention is part of what is sold."',
        tmj: '例：「カカオトークはわたしには無料。お金をはらうのは、アプリの中に出る広告・ギフトの販売・企業のメッセージの会社。かれらが得るのは、一日に何度も数秒ずつのわたしの注意で、わたしが何をクリックするかの情報が広告のねらいに使われる。つまり、わたしは使う人であるだけでなく、わたしの注意も売られるものの一部。」',
        refs: ['H. A. Simon (1971), "Designing Organizations for an Information-Rich World", in M. Greenberger (ed.), Computers, Communications, and the Public Interest', 'R. A. Locke (1835), the "Great Astronomical Discoveries" articles in The Sun (New York), reprinted 1859 as The Moon Hoax', 'T. Wu (2016), The Attention Merchants'] },
      ...RD(src('R. A. Locke (1835; reprint 1859), The Moon Hoax: the pages on the "man-bats" and the comments of other newspapers at the end', 'R・A・ロック『月のでっちあげ』（1835年、1859年の再版）：「コウモリ人間」の所と、終わりのほかの新聞の反応', GB(62779), 32,
        'Find three tricks that made the invented report believable, such as a famous name, technical detail or a respected journal. Then read the other papers’ comments: how did copying spread the hoax?',
        'つくり話を信じさせた工夫を3つさがす（有名な名前・技術的な細かさ・権威ある雑誌など）。次にほかの新聞の反応を読む。写しあうことで、でっちあげはどう広がった？'),
        src('W. Lippmann (1922), Public Opinion, Chapter XXI "The Buying Public"', 'W・リップマン『世論』（1922年）第21章「買う公衆」', GB(6456), 24,
          'Lippmann notes that the newspaper is regularly "sold below cost". Who, then, pays the difference, and which readers does that payer want? What follows for the news?',
          'リップマンは、新聞はいつも「原価より安く売られる」と書く。では差額をはらうのはだれで、その人はどんな読者をほしがる？ ニュースにとって何がおきる？'),
        src('U. Sinclair (1919), The Brass Check, Chapter XLIII "The Owner and His Advertisers"', 'U・シンクレア『真鍮の札』（1919年）第43章「持ち主と広告主」', GB(64657), 24,
          'Sinclair calls the reading matter "bait to bring the public to the hook". Find one concrete example he gives and decide whether his claim is supported or only asserted. Compare with a free app today.',
          'シンクレアは記事を「人びとを釣り針に引きよせるえさ」と呼ぶ。かれのあげる具体的な例を1つさがし、主張が裏づけられているか、言いきっているだけかを判断する。今の無料アプリとくらべる。'),
        tb('ag', '8.2', 'The Evolution of the Media', '8-2-the-evolution-of-the-media', 33,
          'Find the penny press and yellow journalism in this section. What did cheap newspapers change about who read the news, and what kind of story did they reward?',
          'この節のペニー・プレスとイエロー・ジャーナリズムをさがす。安い新聞は、だれがニュースを読むかをどう変え、どんな話がもうかるようにした？')),
      px: [['How much did The Sun cost in 1833, and how did it make money?', 'One cent; it sold readers’ attention to advertisers, charging more as circulation grew.', 'Ads.'],
        ['What was the Great Moon Hoax?', 'A series in The Sun in 1835 claiming that a famous astronomer had seen forests, unicorn-like animals and winged human-like creatures on the Moon; it was invented, and sales soared.', '1835.'],
        ['State Herbert Simon’s 1971 point in one sentence.', 'A wealth of information creates a poverty of attention.', 'Scarce.'],
        ['Lippmann says newspapers are sold below cost. What follows for whose interests the paper serves?', 'Advertisers pay the difference, so the paper is drawn to serve the readers advertisers want to reach, not readers in general.', 'Who pays.'],
        ['Name one good effect and one risk of the advertising model.', 'Good: it made news cheap for ordinary people. Risk: it pulls content toward whatever grabs attention, true or not.', 'Both sides.'],
        ['Write one rule for yourself for a free app you use, based on the attention economy.', 'For example: turn off every notification except messages from people, and open the video app only after finishing a study block.', 'Protect attention.']],
      pxj: [['1833年の『サン』はいくらで、どうやってもうけた？', '1セント。読者の注意を広告主に売り、部数がふえるほど高い広告料をとった。', '広告。'],
        ['月の大でっちあげとは？', '1835年に『サン』がのせた連載で、有名な天文学者が月に森やユニコーンのような動物、羽のある人のような生きものを見たというもの。つくり話で、売り上げは急にのびた。', '1835年。'],
        ['ハーバート・サイモンの1971年の主張を1文で。', '情報の豊かさは、注意のまずしさを生む。', '足りない。'],
        ['リップマンは、新聞は原価より安く売られると言う。新聞がだれの利益に役立つかについて、何がわかる？', '差額は広告主がはらうので、新聞は読者全体ではなく、広告主がとどきたい読者に役立つ方向へ引っぱられる。', 'だれがはらう。'],
        ['広告のしくみのよい効果と危険を1つずつ。', 'よい点：ふつうの人がニュースを安く読めるようになった。危険：本当かどうかに関係なく、注意を引くものへ中身が引っぱられる。', '両面。'],
        ['注意の経済をもとに、使っている無料アプリについて自分のルールを1つ書く。', '例：人からのメッセージ以外の通知はすべて切り、動画アプリは勉強の一区切りが終わってから開く。', '注意を守る。']]
    },
    las150u8: {
      w: ['After Yezhov fell from favour and was executed in 1940, retouchers removed him from the canal photo, leaving only water. Editing photos to rewrite history is far older than computers.',
        'The editors wanted a horizontal photo to fit a tall cover, so they moved one pyramid closer. Even a design choice changes what a photo claims to show, which is why readers were angry.',
        'Where a video was first posted, and whether other angles exist, are hard to fake all at once. Likes, shares and sharp picture quality say nothing about whether the scene really happened.',
        'Around 2017, machine learning made it cheap to swap faces and voices in video, and the word "deepfake" spread from that time.',
        'Photos were edited by Stalin’s retouchers and by magazine editors long before AI. What changed is that faking is now fast, cheap and open to anyone.'],
      wj: ['エジョフが失脚し1940年に処刑されると、修整係が運河の写真からかれを消し、水だけが残った。歴史を書きかえるための写真の加工は、コンピューターよりずっと古い。',
        '編集者は横長の写真を縦長の表紙に入れたくて、ピラミッドを一つ近づけた。デザインのための選択でも、写真が示すと主張するものは変わる。だから読者はおこった。',
        '動画が最初にどこに投稿されたか、ほかの角度の映像があるかは、まとめてごまかすのがむずかしい。いいねや共有の数、画質のよさは、その場面が本当にあったかどうかを何も語らない。',
        '2017年ごろ、機械学習で動画の顔や声を安く入れかえられるようになり、「ディープフェイク」ということばもそのころから広まった。',
        'AIよりずっと前から、スターリンの修整係や雑誌の編集者が写真を加工していた。変わったのは、にせものが速く安く、だれにでも作れるようになったこと。'],
      x: [['In "The Stereoscope and the Stereograph" (1859), Oliver Wendell Holmes declares that "form is henceforth divorced from" what?', 'Matter', ['Color', 'Truth', 'Light'],
        'Holmes saw that photography lets the image of a thing travel without the thing: "form is cheap and transportable". Once images travel apart from objects, they can also be changed apart from them.'],
        ['A photo shows a beach packed with people during a heat-wave warning. A wide shot taken at the same time from another angle shows most of the beach almost empty. Which lesson from this lecture fits best?', 'A photo is a choice of angle and crop, so look for other angles before concluding', ['The first photo must be a deepfake', 'Wide shots are always fake', 'Photos of crowds can never be trusted at all'],
          'Nothing needs to be edited for a photo to mislead: where to point the camera and what to crop already select. Checking other angles is the simplest test.']],
      xj: [['「ステレオスコープとステレオグラフ」（1859年）で、オリヴァー・ウェンデル・ホームズは「形は今後、何から切りはなされる」と宣言する？', '物質', ['色', '真実', '光'],
        'ホームズは、写真によってものの像がもの自体なしに旅できると見た。「形は安く、運べる」。像がものから離れて旅するなら、ものと離れて変えることもできる。'],
        ['熱波の注意報のさなか、海水浴場が人でぎっしりの写真がある。同じ時刻に別の角度からとった広い写真では、浜の多くがほとんど空いている。この講のどの教えがいちばん合う？', '写真は角度と切りとりの選択なので、結論の前にほかの角度をさがす', ['最初の写真はディープフェイクにちがいない', '広い写真はいつもにせもの', '人ごみの写真はまったく信用できない'],
          '写真が人をまどわすのに、加工は要らない。どこにカメラを向け、どこを切りとるかがすでに選択になる。ほかの角度を見るのがいちばん簡単な確かめ方。']],
      f: { tm: 'Example: "The image: a huge wave hitting a lighthouse, shared as "today in Busan". A reverse image search found the same photo on a photographer’s page from 2019, taken in France. So the picture is real, but the caption is false. The first post had the date and place; the shares dropped them."',
        tmj: '例：「画像：大きな波が灯台にぶつかる写真で、「今日の釜山」として共有されていた。画像の逆検索をすると、2019年に写真家のページにのった、フランスでとった同じ写真が見つかった。写真は本物だが、説明がうそ。最初の投稿には日付と場所があり、共有されるうちに消えた。」',
        refs: ['D. King (1997), The Commissar Vanishes: The Falsification of Photographs and Art in Stalin’s Russia', 'O. W. Holmes (1859), "The Stereoscope and the Stereograph", The Atlantic Monthly 3(20)', 'H. Farid (2009), "Image forgery detection", IEEE Signal Processing Magazine 26(2), 16–25'] },
      ...RD(src('O. W. Holmes (1859), "The Stereoscope and the Stereograph", The Atlantic Monthly, June 1859', 'O・W・ホームズ「ステレオスコープとステレオグラフ」（『アトランティック・マンスリー』1859年6月号）', GB(11751), 65,
        'Holmes is thrilled that "form is henceforth divorced from matter". List two hopes and one risk that follow from images travelling without their objects, then add one risk he could not see in 1859.',
        'ホームズは「形は今後、物質から切りはなされる」ことに夢中になっている。像がものなしに旅することから出てくる希望を2つと危険を1つならべ、1859年のかれには見えなかった危険を1つ足す。'),
        tb('wg', '17.1', 'Reading Images', '17-1-reading-images', 28,
          'Use the section’s way of reading an image: who made it, for whom, what is included and what is left out. Apply it to one news photo from today.',
          'この節の画像の読み方（だれが作ったか・だれに向けてか・何が入り何がはぶかれているか）を使い、今日のニュース写真を1枚読む。'),
        tb('cs', '7.7', 'Information Literacy', '7-7-information-literacy', 19,
          'Note the questions the section suggests for judging a source. Turn them into a five-step check you could do on a viral photo in under two minutes.',
          '情報源を判断するためにこの節がすすめる問いをメモする。話題の写真に2分以内でできる5段階の確かめ方にまとめる。')),
      px: [['What happened to the Stalin canal photo after Yezhov was executed?', 'He was retouched out; in the later version only water remains where he stood.', 'Vanished.'],
        ['What did National Geographic do in 1982, and why?', 'It digitally moved one of the Giza pyramids closer so that a horizontal photo would fit the tall cover.', 'Cover.'],
        ['Why does the lecture say "a photo has always been a choice"?', 'The photographer chooses where to point the camera, when to press and what to crop, so every photo selects.', 'Three choices.'],
        ['What changed with deepfakes, and what did not?', 'The cost and speed of faking changed; the kind of problem, images that mislead, did not.', 'Cost and speed.'],
        ['List four questions to ask about a striking image.', 'Who took it? When? Where was it first posted? Does the same scene appear from another angle?', 'Who, when, where, angle.'],
        ['Holmes wrote that "form is cheap and transportable". Explain how this helps explain both the good and the bad of images online.', 'Images travel everywhere at almost no cost, so we can see places we will never visit; but an image can also travel away from its place, date and context, or be changed on the way.', 'Travel.']],
      pxj: [['エジョフが処刑されたあと、スターリンの運河の写真はどうなった？', '修整で消され、あとの版ではかれの立っていた所に水だけが残った。', '消えた。'],
        ['1982年にナショナル・ジオグラフィックは何をし、なぜ？', '横長の写真を縦長の表紙に入れるため、ギザのピラミッドの一つをデジタルで近づけた。', '表紙。'],
        ['講義が「写真はいつも選択だった」と言うのはなぜ？', 'どこにカメラを向け、いつシャッターをおし、どこを切りとるかを写真家がえらぶので、どの写真もえらんでいる。', '三つの選択。'],
        ['ディープフェイクで変わったことと、変わらないことは？', 'にせものを作る費用と速さは変わった。まどわす画像という問題の種類は変わらない。', '費用と速さ。'],
        ['目を引く画像についてたずねる問いを4つ。', 'だれがとった？ いつ？ 最初にどこに投稿された？ 同じ場面をほかの角度から写したものはある？', 'だれ・いつ・どこ・角度。'],
        ['ホームズは「形は安く、運べる」と書いた。これがネットの画像のよい面と悪い面の両方を説明する助けになることを説明する。', '画像はほとんど費用なしにどこへでも旅するので、行けない場所も見られる。でも、もとの場所・日付・文脈から離れて旅したり、とちゅうで変えられたりもする。', '旅する。']]
    },
    las150u9: {
      w: ['Across about 126,000 stories, false news spread farther, faster, deeper and more broadly than true news in every category, and most strongly in politics.',
        null,
        'The urge to share often comes from novelty and surprise, the same features that made false stories spread. Pausing to check turns that feeling into a signal instead of a command.',
        'True stories took about six times as long as false ones to reach 1,500 people, and false stories were about 70 percent more likely to be retweeted.',
        'Replies to false stories showed more surprise and disgust, while replies to true stories showed more sadness, anticipation and trust. False stories feel new.'],
      wj: ['約12万6千の話を調べると、うそのニュースはどの分野でも本当のニュースより遠く・速く・深く・広く広がり、とくに政治で強かった。',
        null,
        '共有したくなる気持ちは、新しさとおどろきから来ることが多い。それはうその話を広げた特徴と同じ。一度止まって確かめると、その気持ちは命令ではなく合図になる。',
        '本当の話が1,500人に届くのに、うその話の約6倍の時間がかかった。うその話はリツイートされる見込みが約70%高かった。',
        'うその話への返信にはおどろきと嫌悪が多く、本当の話への返信には悲しみ・期待・信頼が多かった。うその話は新しく感じられる。'],
      r: {
        1: ['A research team removes every bot account from a large set of shared news stories and runs the analysis again. If the 2018 MIT finding holds, what will they see?', 'False news still spreads faster than true news, because people, not bots, drive the difference', ['False news stops spreading altogether', 'True news now spreads faster than false news', 'No news spreads, because bots did all the sharing'],
          'Vosoughi, Roy and Aral found that bots spread true and false news at similar rates. Removing them left the gap in place, so the difference came from human choices.']
      },
      rj: {
        1: ['ある研究チームが、共有されたニュースの大きなデータからボットのアカウントをすべてのぞき、分析をやりなおす。2018年の MIT の結果が正しければ、何が見える？', 'うそのニュースはやはり本当のニュースより速く広がる。差を生むのはボットではなく人だから', ['うそのニュースはまったく広がらなくなる', '今度は本当のニュースのほうが速く広がる', 'ボットが共有をすべてしていたので、何も広がらない'],
          'ヴォスギ、ロイ、アラルは、ボットが本当とうそのニュースを同じくらいの割合で広げると見つけた。ボットをのぞいても差は残ったので、差は人の選択から来た。']
      },
      x: [['In The Examiner of 9 November 1710, Jonathan Swift writes about political lying. What does he say about how falsehood and truth travel?', 'Falsehood flies, and truth comes limping after it, so that when people are undeceived it is too late', ['Truth always arrives first if it is important', 'Lies travel only by word of mouth, never in print', 'Both travel at exactly the same speed'],
        'Swift adds that "if a lie be believed only for an hour, it has done its work". Three centuries later, Vosoughi and colleagues measured the same pattern on Twitter.'],
        ['In A Journal of the Plague Year (1722), what does Defoe’s narrator say frightened Londoners of 1665 were more addicted to than ever before or since?', 'Prophecies, astrological conjurations, dreams and old wives’ tales', ['Reading the official death figures carefully', 'Staying calm and checking every rumour', 'Leaving the city at once'],
          'Fear and a hunger for news made people easy customers for almanacs and quacks. Uncertain times are when false stories find their most eager audiences.']],
      xj: [['1710年11月9日の『エグザミナー』で、ジョナサン・スウィフトは政治のうそについて書く。うそと真実の伝わり方について何と言う？', 'うそは飛び、真実は足を引きずってあとから来る。だから人の誤解がとけるころには手おくれ', ['大事なことなら真実がいつも先に着く', 'うそは口づてだけで伝わり、印刷では伝わらない', 'どちらもまったく同じ速さで伝わる'],
        'スウィフトは「うそが1時間信じられれば、それで役目は終わる」と続ける。300年後、ヴォスギたちはツイッターで同じ形を測った。'],
        ['『ペスト』（1722年）で、デフォーの語り手は、1665年のおびえたロンドンの人びとが、前にも後にもないほど何にのめりこんだと言う？', '予言・占星術・夢・おばあさんの昔話', ['公式の死者の数をていねいに読むこと', '落ち着いて、うわさを一つずつ確かめること', 'すぐに町を出ること'],
          '恐れとニュースへの飢えで、人びとは暦やにせ医者のよい客になった。先の見えない時こそ、うその話はいちばん熱心な聞き手を見つける。']],
      f: { tm: 'Example: "A post said a famous actor had died in an accident. I felt the urge to send it to my group chat. I waited and searched: no news site reported it, and the actor’s agency had denied it an hour earlier. I did not share it. The minute cost me nothing and kept a false story from spreading through me."',
        tmj: '例：「有名な俳優が事故で亡くなったという投稿を見た。グループチャットに送りたくなった。1分待って調べると、どのニュースサイトも伝えておらず、1時間前に事務所が否定していた。共有しなかった。1分は何も損をせず、うその話がわたしを通って広がるのを止めた。」',
        refs: ['S. Vosoughi, D. Roy and S. Aral (2018), "The spread of true and false news online", Science 359(6380), 1146–1151', 'J. Swift (1710), The Examiner, 2–9 November 1710', 'D. Defoe (1722), A Journal of the Plague Year'] },
      ...RD(src('J. Swift (1710), The Examiner, 2–9 November 1710, on political lying (The Prose Works of Jonathan Swift, Volume IX)', 'J・スウィフト『エグザミナー』1710年11月2〜9日号「政治のうそ」（『スウィフト散文集』第9巻）', GB(13169), 14,
        'Find Swift’s line "Falsehood flies, and Truth comes limping after it". In your own words, explain why a correction that comes later rarely undoes a lie.',
        'スウィフトの「うそは飛び、真実は足を引きずってあとから来る」をさがす。あとから来る訂正がうそをほとんど消せない理由を、自分のことばで説明する。'),
        src('Virgil, Aeneid, Book IV, the passage on Fame (Rumour), J. Dryden translation', 'ウェルギリウス『アエネーイス』第4巻「うわさ（ファーマ）」の所（ドライデン英訳）', GB(228), 4,
          'Fame "from small beginnings grows" and "mingles truth with lies". List her features as Virgil describes them, and mark which ones match how a false story spreads online.',
          'うわさは「小さな始まりから育ち」、「真実にうそをまぜる」。ウェルギリウスの描くうわさの特徴をならべ、ネットでうその話が広がるようすに合うものに印をつける。'),
        src('D. Defoe (1722), A Journal of the Plague Year, the pages on prophecies, almanacs and quacks', 'D・デフォー『ペスト』（1722年）予言・暦・にせ医者の所', GB(376), 38,
          'List what frightened Londoners believed and bought in 1665. Which of these has a modern twin online, and what made people easy to fool?',
          '1665年のおびえたロンドンの人びとが信じ、買ったものをならべる。ネットに今のふたごがあるのはどれで、何が人をだまされやすくした？'),
        src('P. Dizikes (2018), "Study: On Twitter, false news travels faster than true stories", MIT News', 'P・ディジクス「研究：ツイッターでは、うそのニュースが本当より速く伝わる」（MIT ニュース、2018年）', 'https://news.mit.edu/2018/study-twitter-false-news-travels-faster-true-stories-0308', 10,
          'Find how the researchers decided which stories were true or false, and what they think explains the difference. What would you still want to know before trusting the result fully?',
          '研究者が話の本当・うそをどう決めたか、差を何が説明すると考えているかをさがす。結果を完全に信じる前に、ほかに何を知りたい？'),
        tb('po', '12.4', 'The Internet and Social Media', '12-4-the-internet-and-social-media', 18,
          'Note what the section says about misinformation and how it spreads. Which point supports the habit of pausing before sharing?',
          'まちがった情報とその広がり方についての説明をメモする。共有の前に止まる習慣を支えるのはどの点？'),
        tb('ps', '12.4', 'Conformity, Compliance, and Obedience', '12-4-conformity-compliance-and-obedience', 23,
          'Read Asch’s conformity study. How might seeing many people share a story push you to share it too?',
          'アッシュの同調の実験を読む。多くの人がある話を共有しているのを見ると、自分も共有したくなるのはなぜ？')),
      px: [['What did Vosoughi, Roy and Aral study, and how large was the data?', 'How about 126,000 stories spread on Twitter from 2006 to 2017, shared by about three million people.', 'Size.'],
        ['How did they decide which stories were true or false?', 'They used the judgments of six independent fact-checking organizations.', 'Six.'],
        ['Give two numbers that show how much faster falsehood spread.', 'False stories were about 70 percent more likely to be retweeted; true stories took about six times as long to reach 1,500 people.', '70 and 6.'],
        ['Why were bots not the main cause?', 'Bots spread true and false news at similar rates; removing them left the pattern, so people made the difference.', 'Remove.'],
        ['What feature of false stories seems to drive sharing?', 'Novelty: they are more surprising, and sharing something new makes the sharer look informed.', 'New.'],
        ['Write a one-minute checklist to use before sharing a surprising claim.', '1) Who is the original source? 2) Do two reliable outlets report it? 3) Is the date current? 4) Is there a fact-check? If any answer is no, do not share yet.', 'Four checks.']],
      pxj: [['ヴォスギ、ロイ、アラルは何を調べ、データはどれくらい大きかった？', '2006〜2017年にツイッターで約300万人が共有した、約12万6千の話がどう広がったか。', '大きさ。'],
        ['話が本当かうそかを、どう決めた？', '6つの独立したファクトチェック団体の判定を使った。', '6つ。'],
        ['うそがどれだけ速く広がったかを示す数字を2つ。', 'うその話はリツイートされる見込みが約70%高く、本当の話は1,500人に届くのに約6倍かかった。', '70と6。'],
        ['ボットがおもな原因でなかったのはなぜ？', 'ボットは本当とうそのニュースを同じくらい広げ、のぞいても形は残ったので、差を生んだのは人。', 'のぞく。'],
        ['うその話のどんな特徴が共有を引きおこすようだ？', '新しさ。よりおどろきがあり、新しいことを共有すると、事情にくわしく見える。', '新しい。'],
        ['おどろくような主張を共有する前に使う、1分のチェックリストを書く。', '①もとの情報源はだれ？ ②信頼できる二つのメディアが伝えている？ ③日付は今？ ④ファクトチェックはある？ 一つでも「いいえ」なら、まだ共有しない。', '4つの確かめ。']]
    },
    las150u10: {
      w: ['Pariser’s worry was invisible personalization: each person sees a different feed and cannot see what was filtered out, so they may think their view is everyone’s view.',
        'Bakshy, Messing and Adamic found that ranking cut exposure to the other side somewhat, but users’ own clicks cut it more. The bubble is partly built by our own choices.',
        null,
        'Pariser’s 2011 book spread the term widely. Research since then has tested how strong the effect really is, and found it weaker than the warning for most people.',
        'Changing feeds for three months, for example to time order, changed what people saw but had little measurable effect on their political attitudes. Attitudes have deeper roots than one feed.'],
      wj: ['パリサーの心配は、見えない個人化だった。人はそれぞれちがうフィードを見て、何がのぞかれたかが見えないので、自分の見方がみんなの見方だと思いこむかもしれない。',
        'バクシー、メッシング、アダミックは、並べ方が反対側の情報に触れる量をいくらか減らすが、利用者自身のクリックのほうがもっと減らすと見つけた。泡の一部は自分の選択が作る。',
        null,
        'パリサーの2011年の本で、このことばは広まった。その後の研究は効果の強さを確かめ、多くの人にとっては警告より弱いとわかった。',
        'フィードを3か月変える（時間順にするなど）と、見るものは変わったが、政治的な態度にはほとんど測れるほどの効果がなかった。態度は一つのフィードより深い根をもつ。'],
      r: {
        2: ['Your friend says, "The algorithm has trapped me in a bubble, so there is nothing I can do." Based on the research, which reply is best?', 'Your own choices matter too: deliberately follow a few good sources that disagree with you', ['Agree, since only the algorithm decides what you see', 'Delete every app forever, because no other step helps', 'Read only sources you already agree with, to stay calm'],
          'The 2015 Facebook study found that users’ own clicking narrowed exposure more than the ranking did, so a deliberate choice of sources is a real lever.']
      },
      rj: {
        2: ['友だちが「アルゴリズムに泡の中に閉じこめられたから、できることはない」と言う。研究にもとづくと、いちばんよい返事は？', '自分の選択も大事。考えのちがうよい情報源をいくつか、わざとフォローしよう', ['賛成する。見るものを決めるのはアルゴリズムだけだから', 'アプリをすべて永久に消す。ほかの手は役に立たないから', '落ち着いていられるよう、賛成できる情報源だけを読む'],
          '2015年のフェイスブックの研究では、並べ方より利用者自身のクリックのほうが触れる範囲をせまくした。だから、情報源をわざとえらぶことは本当に効く手。']
      },
      x: [['In the 2023 Nature study by Nyhan and colleagues, what share of content did the median Facebook user get from like-minded sources?', 'About half (50.4%), compared with about 15% from cross-cutting sources', ['Almost all of it, about 95%', 'Almost none, about 5%', 'Exactly the same share as from cross-cutting sources'],
        'Like-minded exposure was common but not total. And when the researchers cut it by about a third for 23,377 users during the 2020 election, attitudes barely moved.'],
        ['In Social Organization (1909), chapter IX, Cooley says the new communication makes it easier for someone with a special bent, such as for entomology, to do what?', 'Get away from a given environment and find support among like-minded people far away', ['Stay only with the neighbours they were born among', 'Avoid all journals, letters and meetings', 'Give up the interest because nobody shares it'],
          'Cooley saw the bright side of what we now call bubbles: like-minded people can find each other. The same ease of choosing also lets people avoid those who disagree.']],
      xj: [['ナイハンたちの2023年の Nature の研究で、フェイスブックの真ん中の利用者は、中身のどれくらいを同じ考えの情報源から受けとっていた？', '約半分（50.4%）。考えのちがう情報源からは約15%', ['ほとんどすべて、約95%', 'ほとんどゼロ、約5%', '考えのちがう情報源とまったく同じ割合'],
        '同じ考えの情報に触れることは多いが、すべてではない。研究者が2020年の選挙の間に23,377人についてそれを約3分の1減らしても、態度はほとんど動かなかった。'],
        ['『社会組織』（1909年）第9章で、クーリーは、新しいコミュニケーションのおかげで、昆虫学などの特別な好みをもつ人が何をしやすくなると言う？', '身のまわりの環境からはなれ、遠くの同じ好みの人に支えを見つける', ['生まれた近所の人とだけいる', '雑誌・手紙・集まりをすべてさける', 'だれも同じ好みでないのであきらめる'],
          'クーリーは、今なら「泡」と呼ぶもののよい面を見た。同じ好みの人がたがいを見つけられる。同じえらびやすさで、考えのちがう人をさけることもできる。']],
      f: { tm: 'Example: "I usually read a centre-left paper. This week I followed a careful centre-right economics writer and read their piece on rent control. I still disagree with the conclusion, but the piece showed data on falling rental supply that I had never seen. The next time I argue about housing, I need to answer that point."',
        tmj: '例：「ふだんは中道左派の新聞を読む。今週は、ていねいな中道右派の経済の書き手をフォローし、家賃規制についての記事を読んだ。結論にはまだ反対だが、賃貸の供給が減っているデータは、初めて見た。次に住まいについて議論するときは、その点に答えなければならない。」',
        refs: ['E. Pariser (2011), The Filter Bubble: What the Internet Is Hiding from You', 'E. Bakshy, S. Messing and L. Adamic (2015), "Exposure to ideologically diverse news and opinion on Facebook", Science 348(6239), 1130–1132', 'B. Nyhan et al. (2023), "Like-minded sources on Facebook are prevalent but not polarizing", Nature 620, 137–144'] },
      ...RD(src('B. Nyhan et al. (2023), "Like-minded sources on Facebook are prevalent but not polarizing", Nature 620, 137–144 (open access)', 'B・ナイハンほか「フェイスブックで同じ考えの情報源は多いが、分断は深めない」（Nature、2023年、だれでも読める）', 'https://www.nature.com/articles/s41586-023-06297-w', 51,
        'Find (1) how much content came from like-minded sources, (2) what the experiment changed, and (3) what did and did not change as a result. Then write one limit of the study that the authors mention or that you can see.',
        '①同じ考えの情報源からの中身はどれくらいか、②実験で何を変えたか、③その結果、何が変わり何が変わらなかったかをさがす。著者のあげる、または自分で気づく研究の限界を1つ書く。'),
        src('C. H. Cooley (1909), Social Organization, Chapter IX "Modern Communication: Individuality"', 'C・H・クーリー『社会組織』（1909年）第9章「現代のコミュニケーション：個性」', GB(72636), 14,
          'Cooley says the new communication helps a person find "a congenial tradition" far away. Write one good and one bad version of this on today’s platforms.',
          'クーリーは、新しいコミュニケーションで遠くの「気の合う伝統」を見つけられると言う。今のプラットフォームでの、よい形と悪い形を1つずつ書く。'),
        tb('mk', '16.2', 'Social Media and Mobile Marketing', '16-2-social-media-and-mobile-marketing', 28,
          'Note how platforms let marketers target content to particular users. Which of these tools also shape the news people see?',
          'プラットフォームが特定の利用者にねらって中身を届けるしくみをメモする。そのうち、人が見るニュースも形づくる道具はどれ？'),
        tb('mk', '16.4', 'Ethical Issues in Digital Marketing and Social Media', '16-4-ethical-issues-in-digital-marketing-and-social-media', 6,
          'List the ethical issues named in this section. Which one connects most closely to filter bubbles, and why?',
          'この節の倫理の問題をならべる。フィルターバブルにいちばん近いのはどれで、なぜ？'),
        qp('po', 12, 'rq', 'Answer the review questions on the media, then mark the ones about the internet and social media.', '章末の問いに答え、ネットとソーシャルメディアに関わる問いに印をつける。')),
      px: [['Define a filter bubble.', 'A personalized feed that shows mostly views you already hold, without your knowing what was filtered out.', 'Invisible.'],
        ['How is an echo chamber different from a filter bubble?', 'It is a group where the same opinions bounce back and grow louder; it is about the people around you, not only the ranking.', 'Group.'],
        ['What did the 2015 Facebook study find?', 'Ranking reduced exposure to the other side somewhat, but users’ own clicking choices reduced it more.', 'Ranking and choice.'],
        ['Who does live in strong echo chambers, according to several studies?', 'A small, very political minority; most people’s news diet is more varied than the bubble image suggests.', 'Minority.'],
        ['What did the 2023 feed experiments change, and what did they not change?', 'They changed what users saw, for example time order instead of ranking, but had little measurable effect on political attitudes.', 'See and think.'],
        ['Design your own one-month plan against bubbles.', 'Follow two careful sources from the other side, read one long piece from each every week, and once a week write the strongest point of the view I disagree with.', 'Sources, reading, best case.']],
      pxj: [['フィルターバブルを定義する。', '何がのぞかれたか自分ではわからないまま、すでにもっている見方ばかりを見せる、個人向けのフィード。', '見えない。'],
        ['エコーチェンバーはフィルターバブルとどうちがう？', '同じ意見がはね返って大きくなる集団のこと。並べ方だけでなく、まわりの人の話。', '集団。'],
        ['2015年のフェイスブックの研究は何を見つけた？', '並べ方は反対側の情報に触れる量をいくらか減らしたが、利用者自身のクリックの選択のほうがもっと減らした。', '並べ方と選択。'],
        ['いくつかの研究によると、強いエコーチェンバーにいるのはだれ？', 'とても政治的な少数の人。多くの人のニュースの取り方は、泡のイメージより多様。', '少数。'],
        ['2023年のフィードの実験は、何を変え、何を変えなかった？', '利用者が見るもの（並べ方ではなく時間順など）は変えたが、政治的な態度にはほとんど測れるほどの効果がなかった。', '見る・考える。'],
        ['泡に対抗する1か月の自分の計画を考える。', '反対側のていねいな情報源を2つフォローし、毎週それぞれの長い記事を1本読み、週に1度、反対する見方のいちばん強い点を書く。', '情報源・読む・いちばん強い形。']]
    },
    las150u11: {
      w: [null,
        'Studies of the rule found little lasting drop in malicious comments, and in 2012 the Constitutional Court struck it down because it limited free expression without clear benefit.',
        'Tanaka and Yamaguchi found that only around 0.5 percent of internet users had ever joined a firestorm, and a few wrote much of it. Counting voices shows whether "everyone" is really angry.',
        'Without a face, we miss the small signals of hurt that usually stop us. Suler also listed anonymity, delayed replies and the feeling that the screen is a separate world.',
        'To check real names, websites had to collect and store identity data, and large leaks followed. A rule meant to protect people created a new risk for them.'],
      wj: [null,
        'この決まりの研究では、悪意のあるコメントが長く減ることはほとんどなく、2012年に憲法裁判所は、はっきりした利点なしに表現の自由をせばめるとして違憲とした。',
        '田中と山口は、炎上に加わったことがあるのはネット利用者の約0.5%だけで、少数の人が書きこみの多くを書いたと見つけた。声の数を数えると、本当に「みんな」がおこっているかがわかる。',
        '顔が見えないと、ふだん自分を止める相手の小さな傷つきのしるしが見えない。スーラーは、匿名・すぐでない返事・画面が別の世界のように感じられることもあげた。',
        '本名を確かめるため、サイトは身元の情報を集めて保管しなければならず、大きな流出が続いた。人を守るはずの決まりが、新しい危険を生んだ。'],
      r: {
        0: ['A quiet student who never speaks in seminar writes a long, honest post about their depression on an anonymous forum and receives kind replies. Which idea from the lecture best describes this?', 'Online disinhibition, in its benign form', ['A moral panic about forums', 'Agenda setting by the forum’s ranking', 'Cultivation by years of forum reading'],
          'Suler’s disinhibition effect has two sides: people may be crueler online, but they may also share real problems they would hide face to face, and find support.']
      },
      rj: {
        0: ['ゼミで一度も話さない静かな学生が、匿名の掲示板に自分のうつについて長く正直に書き、やさしい返事をもらう。講義のどの考えがいちばん合う？', 'ネットで抑えがきかなくなる効果の、よい形', ['掲示板についてのモラル・パニック', '掲示板の並べ方による議題設定', '何年も掲示板を読んだことによる培養'],
          'スーラーの効果には二つの面がある。ネットではよりひどくなることもあるが、顔を合わせてはかくす本当の悩みを打ち明け、支えを見つけることもある。']
      },
      x: [['In McIntyre v. Ohio Elections Commission (1995), the US Supreme Court protected Margaret McIntyre’s unsigned leaflets about a school tax. What did the opinion of the Court call anonymity?', 'A shield from the tyranny of the majority', ['A crime that always harms voters', 'A privilege only for newspapers', 'A modern invention of the internet'],
        'The Court recalled a long tradition of anonymous writing, even the Federalist Papers. It also admitted that "the right to remain anonymous may be abused when it shields fraudulent conduct"; the task is to weigh both.'],
        ['A news site wants fewer cruel comments. Given Korea’s experience with its real-name rule, which option looks weakest?', 'Require every commenter to register a national ID number with the site', ['Hide comments with many reports until a moderator checks them', 'Show a short reminder of the rules before posting', 'Let users mute accounts that harass them'],
          'Korea’s rule showed little lasting effect on malicious comments and led to leaks of personal data. The other options act on behaviour directly and collect no identity data.']],
      xj: [['マッキンタイア対オハイオ州選挙委員会事件（1995年）で、合衆国最高裁は、学校の税についてのマーガレット・マッキンタイアの名前のないビラを守った。法廷意見は匿名を何と呼んだ？', '多数派の専制から身を守る盾', ['いつも有権者を傷つける犯罪', '新聞だけの特権', 'ネットが生んだ新しい発明'],
        '最高裁は、『ザ・フェデラリスト』までふくむ匿名の文章の長い伝統をあげた。同時に「匿名でいる権利は、詐欺的な行いをかくすときに乱用されうる」とも認めた。両方をはかりにかけることが仕事。'],
        ['あるニュースサイトが、ひどいコメントを減らしたい。韓国の実名の決まりの経験からすると、いちばん弱い案は？', 'コメントする人全員に、住民登録番号をサイトに登録させる', ['通報の多いコメントを、管理者が確かめるまでかくす', '投稿の前に決まりの短い注意を出す', 'いやがらせをするアカウントを利用者がミュートできるようにする'],
          '韓国の決まりは悪意のあるコメントを長くは減らさず、個人情報の流出を生んだ。ほかの案は行動に直接働きかけ、身元の情報を集めない。']],
      f: { tm: 'Example: "A post about a café’s price rise had 312 angry comments. I scrolled through the first 100: they came from 37 different accounts, and 5 accounts wrote 41 of them. So the "storm" was mostly a few loud voices, as Tanaka and Yamaguchi found."',
        tmj: '例：「カフェの値上げの投稿に、おこったコメントが312件あった。最初の100件を見ると、ちがうアカウントは37で、そのうち5つのアカウントが41件を書いていた。つまり「嵐」の多くは少数の大きな声で、田中と山口が見つけたとおりだった。」',
        refs: ['J. Suler (2004), "The Online Disinhibition Effect", CyberPsychology & Behavior 7(3), 321–326', 'McIntyre v. Ohio Elections Commission, 514 U.S. 334 (1995)', 'T. Tanaka and S. Yamaguchi (2016), Netto Enjō no Kenkyū (Research on Online Firestorms)'] },
      ...RD(src('McIntyre v. Ohio Elections Commission, 514 U.S. 334 (1995): the syllabus and the opinion of the Court (Justice Stevens)', '合衆国最高裁マッキンタイア対オハイオ州選挙委員会事件判決（1995年）：要旨と法廷意見（スティーヴンス判事）', 'https://www.law.cornell.edu/supremecourt/text/514/334', 41,
        'List the reasons the Court gives for protecting anonymous leaflets, and the risk of anonymity it admits. Would the same reasons apply to anonymous comments on a news site? Where would you draw the line?',
        '最高裁が名前のないビラを守る理由と、匿名について認める危険をならべる。同じ理由はニュースサイトの匿名コメントにも当てはまる？ あなたならどこに線を引く？'),
        tb('ps', '12.6', 'Aggression', '12-6-aggression', 13,
          'Find what the section says about cyberbullying. Which of Suler’s causes of disinhibition can you see in its examples?',
          'ネットいじめについての説明をさがす。その例に、スーラーのあげた原因のどれが見える？'),
        tb('ps', '12.2', 'Self-presentation', '12-2-self-presentation', 12,
          'Note how people manage the impression they make on others. What changes in self-presentation when you post under your real name rather than a nickname?',
          '人が他人にあたえる印象をどう調整するかをメモする。ニックネームでなく本名で投稿すると、自分の見せ方の何が変わる？'),
        tb('po', '4.3', 'The Right to Privacy, Self-Determination, and the Freedom of Ideas', '4-3-the-right-to-privacy-self-determination-and-the-freedom-of-ideas', 31,
          'Find how the section links privacy and the freedom of ideas. Use it to judge Korea’s real-name rule: what did it cost in privacy, and what did it gain?',
          'この節がプライバシーと考えの自由をどう結びつけているかをさがす。それを使って韓国の実名の決まりを判断する：プライバシーで何をうしない、何を得た？'),
        tb('wg', '8.1', 'Information and Critical Thinking', '8-1-information-and-critical-thinking', 9,
          'Note the steps for thinking critically about information. Apply them to an online firestorm: what would you check before joining?',
          '情報について批判的に考える手順をメモする。ネットの炎上に当てはめる：加わる前に何を確かめる？')),
      px: [['What is the online disinhibition effect?', 'People say and do things online that they would not say or do face to face.', 'Less holding back.'],
        ['List three causes that Suler named.', 'Anonymity, not seeing the other person’s face, and replies that are not immediate (also: the screen feels like a separate world).', 'Three of four.'],
        ['Give one benign and one toxic example of disinhibition.', 'Benign: a shy person shares a problem and finds support. Toxic: cruel comments under a news story.', 'Two sides.'],
        ['What did Korea’s real-name rule require, and what happened to it?', 'From 2007, large websites had to confirm users’ real identities before comments; it showed little lasting effect, created data-leak risks, and was ruled unconstitutional in 2012.', '2007 to 2012.'],
        ['What did Tanaka and Yamaguchi’s surveys suggest about firestorms?', 'Only around 0.5 percent of internet users had ever joined one, and a very small number wrote a large share of the posts.', 'Few voices.'],
        ['Design one rule for an online class forum that reduces cruelty without requiring real names.', 'For example: new accounts can post only after one day; any member can hide a reply until a moderator reviews it; a short reminder of the rules appears before posting.', 'Behaviour, not identity.']],
      pxj: [['ネットで抑えがきかなくなる効果とは？', '顔を合わせては言わない・しないことを、ネットでは言ったりしたりする。', '抑えが弱まる。'],
        ['スーラーのあげた原因を3つ。', '匿名、相手の顔が見えない、返事がすぐでない（画面が別の世界のように感じられる、も）。', '4つのうち3つ。'],
        ['よい形とひどい形の例を1つずつ。', 'よい形：内気な人が悩みを打ち明けて支えを見つける。ひどい形：ニュースの下のひどいコメント。', '二つの面。'],
        ['韓国の実名の決まりは何を求め、どうなった？', '2007年から大きなサイトはコメントの前に本人確認をしなければならなかった。長く続く効果はほとんどなく、情報流出の危険を生み、2012年に違憲とされた。', '2007〜2012年。'],
        ['田中と山口の調査は、炎上について何を示した？', '炎上に加わったことがあるのはネット利用者の約0.5%だけで、ごく少数が書きこみの大きな部分を書いた。', '少ない声。'],
        ['本名を求めずにひどさを減らす、オンラインの授業の掲示板の決まりを1つ考える。', '例：新しいアカウントは1日たってから投稿できる。メンバーはだれでも、管理者が見るまで返事をかくせる。投稿の前に決まりの短い注意が出る。', '身元でなく行動。']]
    },
    las150u12: {
      w: ['Anderson argued that a nation is "imagined" because members will never meet most of the others, yet picture them sharing the same words and stories, largely through print in a common language.',
        'Reading the morning paper was private, yet each reader knew that millions of strangers were doing the same thing at the same time. That shared ritual made the nation feel real.',
        null,
        'In 1963 about 81 percent of households watched the same year-end show at the same moment. Shared broadcasts gave a country common stories, songs and jokes.',
        'Fans of a K-pop group or learners of a language form communities across borders, imagined through shared media just as nations once were.'],
      wj: ['アンダーソンは、国は「想像された」ものだと論じた。メンバーは他のほとんどの人に会うことはないのに、同じことばと物語を分けもっていると思いえがく。それをおもに支えたのが、共通の言語の印刷物。',
        '朝の新聞を読むのは一人だが、読む人はみな、何百万人もの見知らぬ人が同時に同じことをしていると知っていた。この共通の儀式が、国を本物に感じさせた。',
        null,
        '1963年には約81%の家が、同じ年末の番組を同じ時に見た。共通の放送は、国に共通の物語・歌・冗談をあたえた。',
        'K-pop グループのファンや、ある言語を学ぶ人は、国境をこえた共同体を作る。かつての国と同じように、共通のメディアを通して想像される。'],
      r: {
        2: ['Your country once had one TV show that almost everyone watched on New Year’s Eve. Now each family watches different videos at different times. What worry do some scholars raise?', 'With fewer shared stories, the country may find it harder to talk to itself', ['Everyone will soon watch exactly the same program', 'Newspapers will become too popular', 'People will have too few videos to choose from'],
          'Anderson’s imagined community rests on shared media moments. When those moments break apart, some fear a country loses common reference points for public debate.']
      },
      rj: {
        2: ['あなたの国には、かつて大みそかにほとんど全員が見るテレビ番組が一つあった。今はそれぞれの家が、ちがう動画をちがう時に見る。一部の学者はどんな心配をする？', '共通の物語が減ると、国が自分自身と話しあうのがむずかしくなるかもしれない', ['もうすぐ全員がまったく同じ番組を見るようになる', '新聞が人気になりすぎる', 'えらべる動画が少なすぎるようになる'],
          'アンダーソンの想像の共同体は、共通のメディアの瞬間に支えられる。その瞬間がばらばらになると、国が公の議論の共通の手がかりをうしなうと心配する人もいる。']
      },
      x: [['In Social Organization (1909), Charles Cooley describes a man at the breakfast table with his newspaper. What does Cooley say the man holds before his face?', 'A sort of screen on which is inscribed a world-wide gossip', ['A prayer book for the morning', 'A mirror of his own village', 'A map of the railway lines'],
        'Cooley calls much of the paper "organized gossip": the talk once held over the back fence, now printed for a whole nation. Compare Hegel’s "morning prayer" and today’s phone at breakfast.'],
        ['According to Cooley (chapter VIII), what does communication make possible in politics?', 'Public opinion, which, when organized, is democracy', ['A king who needs no advisers', 'The end of all disagreement', 'Rule by a few experts without the public'],
          'Cooley adds that there can be "no popular mind upon questions of the day, over wide areas" unless people are promptly informed by telegraph, newspaper and fast mail. Shared media make a national public possible.']],
      xj: [['『社会組織』（1909年）で、チャールズ・クーリーは朝食のテーブルで新聞を読む男を描く。クーリーは、男が顔の前に何をかかげていると言う？', '世界じゅうのうわさ話が書かれた、一種のスクリーン', ['朝の祈りの本', '自分の村をうつす鏡', '鉄道の路線の地図'],
        'クーリーは新聞の多くを「組織されたうわさ話」と呼ぶ。かつて裏庭のへごしにしていた話が、国全体のために印刷されたもの。ヘーゲルの「朝の祈り」や、今の朝食のスマホとくらべる。'],
        ['クーリー（第8章）によると、コミュニケーションは政治で何を可能にする？', '世論。それが組織されると民主主義になる', ['相談役のいらない王', 'すべての意見のちがいの終わり', '人びとぬきの少数の専門家による支配'],
          'クーリーは、電信・新聞・速い郵便ですぐに知らされなければ「広い地域で、その日の問題についての人びとの心」はありえないと続ける。共通のメディアが、国全体の公衆を可能にする。']],
      f: { tm: 'Example: "My parents’ whole generation remembers watching the 2002 World Cup together. For my age, the closest things are a few K-pop songs and one survival show, but I watched even those in clips on my phone, at different times from my friends. We share some references, but not one shared moment."',
        tmj: '例：「親の世代はみな、2002年のワールドカップをいっしょに見たことをおぼえている。わたしの年でいちばん近いのは、いくつかの K-pop の歌と一つのオーディション番組だが、それもスマホの切りぬきで、友だちとはちがう時に見た。共通の話題はいくつかあるが、共通の瞬間は一つもない。」',
        refs: ['B. Anderson (1983), Imagined Communities: Reflections on the Origin and Spread of Nationalism', 'C. H. Cooley (1909), Social Organization, Part II "Communication"', 'D. Dayan and E. Katz (1992), Media Events: The Live Broadcasting of History'] },
      ...RD(src('C. H. Cooley (1909), Social Organization, Chapters VI "The Significance of Communication" and VII "The Growth of Communication"', 'C・H・クーリー『社会組織』（1909年）第6章「コミュニケーションの意味」・第7章「コミュニケーションの成長」', GB(72636), 40,
        'Cooley traces how communication grew from speech to writing, print and the telegraph. Mark where each step widened the group a person could feel part of, and compare with Anderson’s "imagined community".',
        'クーリーは、コミュニケーションが話しことばから文字・印刷・電信へ育つ道をたどる。それぞれの段階で、人が自分も一員だと感じられる集団が広がった所に印をつけ、アンダーソンの「想像の共同体」とくらべる。'),
        src('C. H. Cooley (1909), Social Organization, Chapter VIII "Modern Communication: Enlargement and Animation"', 'C・H・クーリー『社会組織』（1909年）第8章「現代のコミュニケーション：広がりと活気」', GB(72636), 23,
          'Find the "screen" at the breakfast table and the phrase "organized gossip". What does Cooley praise and what does he criticize in the daily newspaper? Write a 2020s version of his breakfast scene.',
          '朝食のテーブルの「スクリーン」と「組織されたうわさ話」をさがす。クーリーは日刊新聞の何をほめ、何を批判している？ かれの朝食の場面の2020年代版を書く。'),
        tb('so', '8.3', 'Global Implications of Media and Technology', '8-3-global-implications-of-media-and-technology', 15,
          'Note what the section says about globalization and the "global village". Which communities across borders do you belong to through media?',
          'グローバル化と「地球村」についての説明をメモする。あなたがメディアを通して入っている、国境をこえた共同体は？'),
        tb('po', '3.4', 'Nationalism, Communism, Fascism, and Authoritarianism', '3-4-nationalism-communism-fascism-and-authoritarianism', 21,
          'Read the part on nationalism. Which of its elements depend on shared media, such as a common language, symbols or stories?',
          'ナショナリズムの所を読む。その要素のうち、共通の言語・しるし・物語など、共通のメディアにたよるのはどれ？'),
        tb('so', 'Chapter 8', 'Introduction', '8-introduction', 4,
          'Read the chapter opening about stars, fans and social media. What makes a fanbase feel like a community, and is it an "imagined community" in Anderson’s sense?',
          'スターとファンとソーシャルメディアについての章のはじめを読む。ファンの集まりを共同体のように感じさせるものは何で、それはアンダーソンの言う「想像の共同体」？')),
      px: [['Why did Anderson call nations "imagined communities"?', 'Members never meet most other members, yet imagine them sharing the same words and stories.', 'Strangers.'],
        ['What role did print play in Anderson’s account?', 'Books and newspapers in local languages let readers imagine thousands of others reading the same words on the same day.', 'Same day.'],
        ['Explain Hegel’s comparison in your own words.', 'Reading the morning paper is done alone, like a prayer, yet together with millions of strangers doing the same thing.', 'Ritual.'],
        ['What does Kōhaku’s 1963 rating show?', 'About 81 percent watched the same show at the same moment: broadcasting made the national ritual even more shared.', '81.'],
        ['Give one worry and one hope about fragmented media.', 'Worry: with fewer shared stories, a country finds it harder to talk to itself. Hope: new communities form around shared interests across borders.', 'Both.'],
        ['Plan one small "shared moment" for your class or club using media.', 'For example: everyone reads the same short article each Monday and brings one question, and we discuss it for ten minutes on Friday.', 'Same thing, same time.']],
      pxj: [['アンダーソンが国を「想像の共同体」と呼んだのはなぜ？', 'メンバーは他のほとんどの人に会わないのに、同じことばと物語を分けもっていると想像するから。', '見知らぬ人。'],
        ['アンダーソンの説明で、印刷はどんな役をはたした？', 'その土地の言語の本や新聞で、読者は何千人もの人が同じ日に同じことばを読んでいると想像できた。', '同じ日。'],
        ['ヘーゲルのたとえを自分のことばで説明する。', '朝の新聞は祈りのように一人で読むが、同じことをする何百万人もの見知らぬ人といっしょでもある。', '儀式。'],
        ['紅白の1963年の視聴率は何を示す？', '約81%が同じ番組を同じ時に見た。放送で、国の儀式がいっそう共通のものになった。', '81。'],
        ['ばらばらのメディアについての心配と希望を1つずつ。', '心配：共通の物語が減ると、国が自分自身と話しあうのがむずかしくなる。希望：国境をこえて共通の関心のまわりに新しい共同体ができる。', '両方。'],
        ['メディアを使って、クラスやサークルの小さな「共通の瞬間」を1つ計画する。', '例：毎週月曜に全員が同じ短い記事を読んで問いを1つ持ちより、金曜に10分話しあう。', '同じもの・同じ時。']]
    },
    las150u13: {
      w: ['The Digital News Report asks people in dozens of countries how they get news and whether they trust most news most of the time, so countries can be compared year by year.',
        'Around 2017 to 2020 only about one in five Koreans said they trusted most news, last or near last among about 40 countries. By 2024 the figure had risen to 31%, still near the bottom.',
        'On a portal the outlet’s name is small and stories from many papers sit side by side, so trust attaches to no one, and outlets chase clicks with sensational headlines.',
        'Finland usually leads; in 2024, 69% of Finns said they trusted most news, first of 47 markets. Its public broadcaster, Yle, is widely seen as trustworthy and important.',
        null],
      wj: ['デジタルニュース報告は、何十もの国の人に、ニュースをどう得るか、たいていのニュースをたいていの時に信頼するかをたずねる。だから国どうしを毎年くらべられる。',
        '2017〜2020年ごろ、たいていのニュースを信頼すると答えた韓国人は約5人に1人で、約40か国の中で最下位か、その近くだった。2024年には31%に上がったが、まだ下のほう。',
        'ポータルでは報道機関の名前が小さく、多くの新聞の記事がならぶので、信頼がどこにも結びつかない。報道機関はクリックを求めて刺激的な見出しで競う。',
        'ふつうはフィンランドが先頭。2024年、たいていのニュースを信頼すると答えたフィンランド人は69%で、47の市場で1位。公共放送 Yle は、信頼できて大事だと広く見られている。',
        null],
      r: {
        4: ['Suppose you run a small online news outlet and readers say they do not trust you. Based on the lecture, which plan is most likely to earn trust over time?', 'Publish clear corrections, name your sources and label opinion pieces separately from news', ['Use louder headlines to win more readers first', 'Publish more opinion pieces and fewer reports', 'Quietly delete stories that contain mistakes'],
          'Trust grows from visible honesty: correcting errors openly, showing where facts come from and keeping news apart from opinion.']
      },
      rj: {
        4: ['あなたが小さなネットのニュースサイトを運営していて、読者に信頼できないと言われたとする。講義によると、時間をかけて信頼を得る見込みがいちばん高い計画は？', 'はっきりした訂正を出し、情報源を名前で示し、意見の記事をニュースと分けて表示する', ['まず読者をふやすため、見出しをもっと大きくする', '報道を減らし、意見の記事をふやす', 'まちがいのある記事をこっそり消す'],
          '信頼は見える正直さから育つ。まちがいを公に正し、事実の出どころを示し、ニュースと意見を分ける。']
      },
      x: [['In the Reuters Institute Digital News Report 2024, about what share of people in South Korea said they trust most news most of the time, compared with Finland?', 'About 31% in South Korea, compared with 69% in Finland', ['About 69% in South Korea, compared with 31% in Finland', 'About the same, near 50%, in both', 'Under 5% in both countries'],
        'Finland ranked first of 47 markets and Korea joint 38th; the average across markets was 40%. Korea’s figure has risen from about one in five a few years earlier, but the gap remains large.'],
        ['In the same 2024 report, where did Japan stand on overall trust in news?', 'Near the middle: 43%, joint 15th of 47 markets', ['First of 47 markets', 'Last of 47 markets', 'It was not included in the report'],
          'The report notes that Japan’s overall trust stayed stable while the scores of individual news brands fell by 2 to 6 points. Overall trust and trust in particular brands can move differently.']],
      xj: [['ロイター研究所デジタルニュース報告2024で、たいていのニュースをたいていの時に信頼すると答えた人は、韓国でどれくらい、フィンランドとくらべて？', '韓国は約31%、フィンランドは69%', ['韓国は約69%、フィンランドは31%', 'どちらも約50%でほぼ同じ', 'どちらも5%未満'],
        'フィンランドは47の市場で1位、韓国は38位タイで、市場全体の平均は40%。韓国の数字は数年前の約5人に1人から上がったが、差はまだ大きい。'],
        ['同じ2024年の報告で、日本のニュース全体への信頼はどのあたり？', '真ん中あたり：43%、47の市場で15位タイ', ['47の市場で1位', '47の市場で最下位', '報告にふくまれていない'],
          '報告によると、日本の全体の信頼は変わらなかったが、それぞれの報道ブランドの点は2〜6ポイント下がった。全体の信頼と、特定のブランドへの信頼は、ちがう動きをすることがある。']],
      f: { tm: 'Example: "The last story I read was about the subway fare rise. I found it in the Naver news tab, and at first I could not remember the outlet. When I checked, it was Yonhap, a news agency, and three other papers had almost the same text. From now on I will look at the outlet’s name before reading, not after."',
        tmj: '例：「最後に読んだのは地下鉄の運賃の値上げの記事。ネイバーのニュースのタブで見つけ、はじめは報道機関を思い出せなかった。確かめると通信社の聯合ニュースで、ほかの3紙もほとんど同じ文だった。これからは、読んだあとではなく、読む前に報道機関の名前を見る。」',
        refs: ['N. Newman et al. (2024), Reuters Institute Digital News Report 2024', 'Society of Professional Journalists (2014), SPJ Code of Ethics', 'W. Lippmann (1920), Liberty and the News'] },
      ...RD(src('N. Newman et al. (2024), Reuters Institute Digital News Report 2024, Executive Summary', 'N・ニューマンほか『ロイター研究所デジタルニュース報告2024』要約', RI + 'dnr-executive-summary', 75,
        'Find the overall level of trust across markets, the highest and lowest countries, and what the report says about people who avoid the news. Which finding fits your own country best?',
        '市場全体の信頼の水準、いちばん高い国と低い国、ニュースをさける人についての報告をさがす。自分の国にいちばん当てはまる結果はどれ？'),
        src('Reuters Institute (2024), Digital News Report: South Korea', 'ロイター研究所（2024年）デジタルニュース報告：韓国', RI + 'south-korea', 6,
          'Find Korea’s trust score and rank, and what the page says about portals and YouTube. Which fact best explains low trust, in your view?',
          '韓国の信頼の点数と順位、ポータルと YouTube についての説明をさがす。あなたの考えでは、低い信頼をいちばんよく説明するのはどの事実？'),
        src('Reuters Institute (2024), Digital News Report: Finland', 'ロイター研究所（2024年）デジタルニュース報告：フィンランド', RI + 'finland', 6,
          'Find Finland’s trust score and what the page says about Yle, the public broadcaster. What could another country copy, and what cannot be copied?',
          'フィンランドの信頼の点数と、公共放送 Yle についての説明をさがす。ほかの国がまねできることと、まねできないことは？'),
        src('Reuters Institute (2024), Digital News Report: Japan', 'ロイター研究所（2024年）デジタルニュース報告：日本', RI + 'japan', 6,
          'Find Japan’s trust score and how trust in news brands changed. Why might overall trust stay stable while brand scores fall?',
          '日本の信頼の点数と、報道ブランドへの信頼の変化をさがす。ブランドの点が下がっても全体の信頼が変わらないのはなぜだろう？'),
        tb('po', '12.5', 'Declining Global Trust in the Media', '12-5-declining-global-trust-in-the-media', 10,
          'Note the reasons the section gives for falling trust in media. Which are about the media’s own behaviour, and which are about society?',
          'メディアへの信頼が下がる理由をメモする。メディア自身のふるまいの理由と、社会の側の理由に分ける。'),
        qp('ag', 8, 'ct', 'Answer one critical thinking question in a short paragraph, using trust in news as your example.', '批判的に考える問いを1つえらび、ニュースへの信頼を例にして短い段落で答える。', 5)),
      px: [['What does the Digital News Report’s trust question ask?', 'Whether people trust most news most of the time.', 'Most, most.'],
        ['Give the 2024 trust figures for Finland, Japan and South Korea.', 'Finland 69% (1st of 47), Japan 43% (joint 15th), South Korea 31% (joint 38th).', 'Three numbers.'],
        ['Name three reasons researchers give for low trust.', 'Strong political division, reading news through portals rather than going to outlets, and doubts about how independent and well funded public broadcasters are.', 'Three.'],
        ['Why can low trust harm a whole society, not just media companies?', 'When people trust no news, rumours fill the space and shared facts for public debate become harder to find.', 'Rumours.'],
        ['List three practices that help news earn trust.', 'Clear corrections, clear sources, and separating news from opinion.', 'Three.'],
        ['Design a personal "trust check" you could run on any news outlet in five minutes.', 'Look for a corrections page, check whether stories name their sources, see whether opinion is labelled, and compare one story with another outlet’s version.', 'Corrections, sources, labels, compare.']],
      pxj: [['デジタルニュース報告の信頼の問いは何をたずねる？', 'たいていのニュースをたいていの時に信頼するか。', 'たいてい・たいてい。'],
        ['フィンランド・日本・韓国の2024年の信頼の数字を。', 'フィンランド69%（47の1位）、日本43%（15位タイ）、韓国31%（38位タイ）。', '三つの数字。'],
        ['研究者があげる、信頼が低い理由を3つ。', '政治の強い分断、報道機関に直接行かずポータルでニュースを読むこと、公共放送の独立とお金への疑い。', '3つ。'],
        ['信頼が低いと、メディアの会社だけでなく社会全体が困るのはなぜ？', 'どのニュースも信頼されないと、うわさがすきまをうめ、公の議論のための共通の事実が見つけにくくなる。', 'うわさ。'],
        ['ニュースが信頼を得るのを助けるやり方を3つ。', 'はっきりした訂正、はっきりした情報源、ニュースと意見を分けること。', '3つ。'],
        ['どの報道機関にも5分でできる、自分の「信頼チェック」を考える。', '訂正のページをさがす、記事が情報源を名前で示しているか見る、意見に表示があるか見る、一つの記事をほかの報道機関の記事とくらべる。', '訂正・情報源・表示・くらべる。']]
    },
    las150u14: {
      w: ['Katz, Blumler and Gurevitch turned the old question around: instead of asking what media do to people, they asked what people do with media to meet needs such as information, relaxation, identity and connection.',
        'Across more than 350,000 adolescents, technology use explained at most about 0.4 percent of the differences in well-being, a link about as large as that of eating potatoes regularly.',
        null,
        'In the same data, wearing glasses had a larger negative link with well-being than technology use. Comparing effect sizes with everyday things makes "very small" concrete.',
        'Being bullied and getting too little sleep were linked with well-being far more strongly than technology use, so they deserve more attention than screen-time totals.'],
      wj: ['カッツ、ブラムラー、グレヴィッチは古い問いを逆にした。メディアが人に何をするかではなく、人が情報・くつろぎ・自分らしさ・つながりなどの必要をみたすため、メディアで何をするかを問うた。',
        '35万人をこえる若者のデータで、技術を使うことが説明したのは幸福のちがいの最大約0.4%で、ジャガイモをよく食べることと同じくらいのつながりだった。',
        null,
        '同じデータで、めがねをかけることのほうが、技術を使うことより幸福との負のつながりが大きかった。効果の大きさを身近なものとくらべると、「とても小さい」が具体的になる。',
        'いじめられることと睡眠が足りないことは、技術を使うことよりずっと強く幸福とつながっていた。だから、画面の時間の合計より注意を向ける価値がある。'],
      r: {
        2: ['Your parents worry that you spend four hours a day on your phone. Which question best fits this lecture’s advice?', 'What am I using each hour for, and is it working for me?', ['How can I stop using all media forever?', 'Which phone has the biggest screen?', 'How many apps exist in the store?'],
          'Orben and Przybylski found total use only weakly linked to well-being; what you do, when and how much matters more. Uses and gratifications asks what need each use meets.']
      },
      rj: {
        2: ['親が、あなたが一日4時間スマホを使うことを心配している。この講のすすめにいちばん合う問いは？', 'それぞれの1時間を何に使っていて、それはうまくいっている？', ['どうすればすべてのメディアを永久にやめられる？', 'いちばん画面の大きいスマホはどれ？', 'ストアにはいくつアプリがある？'],
          'オーベンとプシビルスキは、使う時間の合計と幸福のつながりは弱いと見つけた。何を、いつ、どれだけするかのほうが大事。利用と満足の考えは、それぞれの使い方がどんな必要をみたすかを問う。']
      },
      x: [['In "Of Books", what does Montaigne say he seeks in the reading of books?', 'Only to please himself by an honest diversion, or to learn to know himself and to live and die well', ['To become famous as a scholar', 'To memorize every difficult passage', 'To prove that the ancients were wrong'],
        'Montaigne is an early "active audience": he reads for his own needs. Uses and gratifications research rests on the same idea, that people choose media for what they want from them.'],
        ['What does Montaigne say he does when he meets difficulties in his reading?', 'He does not bite his nails over them; after a try or two he gives them up', ['He reads the passage a hundred times', 'He asks a teacher every time', 'He throws the book away for good'],
          'He says that for his "impatient understanding" persistence only makes a passage "more obscure". You may disagree, but he is clear about what he uses books for, which is the point of this lecture.'],
        ['A study of 10,000 teenagers finds a correlation of r = −0.05 between hours on social media and life satisfaction. Which conclusion is most reasonable?', 'There is a very small negative link, which by itself does not show that social media causes lower satisfaction', ['Social media is the main cause of unhappiness in teenagers', 'There is a strong positive link', 'Because the sample is large, the effect must be large'],
          'With r = −0.05, use explains only about 0.25 percent of the variation (r² = 0.0025). A large sample makes a small effect easy to detect, not large.']],
      xj: [['「書物について」で、モンテーニュは本を読むことに何を求めると言う？', 'まっとうな気晴らしで自分を楽しませることだけ、または自分を知り、よく生きよく死ぬことを学ぶこと', ['学者として有名になること', 'むずかしい所をすべて暗記すること', '古代の人がまちがっていたと証明すること'],
        'モンテーニュは早い時期の「能動的な受け手」で、自分の必要のために読む。利用と満足の研究も同じ考え、人は自分がほしいもののためにメディアをえらぶ、にもとづく。'],
        ['読んでいてむずかしい所に出会ったとき、モンテーニュはどうすると言う？', 'つめをかむほど悩まない。一、二度ためしたらやめる', ['その所を百回読む', '毎回先生にたずねる', '本をすっかり捨てる'],
          'かれは、自分の「せっかちな理解力」には、ねばってもかえって「わかりにくくなる」と言う。賛成しなくてもよいが、本を何に使うかがはっきりしていて、それがこの講のポイント。'],
        ['1万人の10代の調査で、ソーシャルメディアの時間と生活の満足度の相関が r = −0.05 だった。いちばん筋の通る結論は？', 'ごく小さい負のつながりがあり、それだけではソーシャルメディアが満足度を下げる原因だとは示せない', ['ソーシャルメディアが10代の不幸のおもな原因', '強い正のつながりがある', 'サンプルが大きいので、効果も大きいはず'],
          'r = −0.05 なら、使う時間が説明するのはばらつきの約0.25%（r² = 0.0025）だけ。サンプルが大きいと小さな効果が見つけやすくなるが、大きくはならない。']],
      f: { tm: 'Example: "1) KakaoTalk, about 1.5 hours a day: connection with friends and family. Working, though late-night group chats cut my sleep. 2) YouTube, about 2 hours: relaxation and learning. Half working: lectures help, but autoplay turns 10 minutes into an hour. 3) Instagram, about 1 hour: identity and keeping up with friends. Not working well: I often feel worse afterwards. Change: turn off autoplay, and keep Instagram to 20 minutes after dinner."',
        tmj: '例：「①カカオトーク、一日約1.5時間：友だちや家族とのつながり。うまくいっているが、夜おそくのグループチャットで睡眠がけずられる。②YouTube、約2時間：くつろぎと学び。半分うまくいっている：講義は役立つが、自動再生で10分が1時間になる。③インスタグラム、約1時間：自分らしさと友だちの近況。あまりうまくいっていない：見たあと気分が悪くなることが多い。変えること：自動再生を切り、インスタグラムは夕食後の20分にする。」',
        refs: ['E. Katz, J. Blumler and M. Gurevitch (1973), "Uses and Gratifications Research", Public Opinion Quarterly 37(4), 509–523', 'A. Orben and A. Przybylski (2019), "The association between adolescent well-being and digital technology use", Nature Human Behaviour 3(2), 173–182', 'M. de Montaigne (1580), Essays II.10 "Of Books" (C. Cotton translation)'] },
      ...RD(src('M. de Montaigne, Essays, Book II, Chapter 10 "Of Books" (C. Cotton translation)', 'M・ド・モンテーニュ『エセー』第2巻第10章「書物について」（コットン英訳）', GB(3600), 50,
        'Montaigne says what he wants from books and what he skips. Write his "uses and gratifications" in three lines, then write yours for your phone in three lines.',
        'モンテーニュは、本に何を求め、何をとばすかを語る。かれの「利用と満足」を3行で書き、次に自分のスマホについての「利用と満足」を3行で書く。'),
        tb('st', '12.2', 'Scatter Plots', '12-2-scatter-plots', 4,
          'Look at how a scatter plot shows a weak and a strong relationship. Sketch what a link that explains 0.4 percent of the variation would look like.',
          '散布図で弱いつながりと強いつながりがどう見えるかを見る。ばらつきの0.4%を説明するつながりがどう見えるか、図をかく。'),
        tb('st', '12.3', 'The Regression Equation', '12-3-the-regression-equation', 21,
          'Find the correlation coefficient r and the coefficient of determination r². If r² = 0.004, what share of the differences in well-being is left to other causes?',
          '相関係数 r と決定係数 r² をさがす。r² = 0.004 なら、幸福のちがいのどれだけがほかの原因に残る？'),
        tb('st', '12.4', 'Testing the Significance of the Correlation Coefficient', '12-4-testing-the-significance-of-the-correlation-coefficient', 16,
          'Note how the test of r depends on sample size. Explain why "statistically significant" is not the same as "important" in screen-time studies with huge samples.',
          'r の検定がサンプルの大きさにどうよるかをメモする。サンプルがとても大きい画面の時間の研究で、「統計的に有意」が「大事」と同じでない理由を説明する。'),
        tb('ps', '4.2', 'Sleep and Why We Sleep', '4-2-sleep-and-why-we-sleep', 8,
          'Note why sleep matters for mood and learning. Since sleep mattered far more than technology use in Orben and Przybylski’s data, which phone habit would you change first?',
          '睡眠が気分と学びにとってなぜ大事かをメモする。オーベンとプシビルスキのデータで睡眠は技術を使うことよりずっと大事だったので、まず変えたいスマホの習慣は？'),
        qp('so', 8, 'sa', 'Answer two of the short-answer questions in writing, choosing ones about how you yourself use media.', '自分のメディアの使い方に関わる短答の問いを2つえらび、書いて答える。')),
      px: [['What question did the uses and gratifications approach ask?', 'What do people do with media to meet their needs?', 'Turn it around.'],
        ['Name four needs people use media for.', 'Information, relaxation, identity and connection with others.', 'Four.'],
        ['How large was the link that Orben and Przybylski found?', 'Negative but very small: technology use explained at most about 0.4 percent of the differences in well-being.', '0.4.'],
        ['Why compare the effect with potatoes and glasses?', 'To make "very small" concrete: eating potatoes showed a similar-sized link, and wearing glasses a larger negative one.', 'Everyday things.'],
        ['Give an example showing that what you do matters more than total hours.', 'Scrolling late at night is different from video-calling a grandparent, even if the minutes are the same.', 'Same hours, different use.'],
        ['Write a one-week media diet plan with one goal and one rule for each of two apps.', 'For example: YouTube, goal learning, rule: lectures only before 9 p.m. with autoplay off. KakaoTalk, goal connection, rule: mute group chats after 11 p.m.', 'Goal and rule.']],
      pxj: [['利用と満足の考えは、どんな問いを立てた？', '人は自分の必要をみたすため、メディアで何をするか？', '逆にする。'],
        ['人がメディアを使う必要を4つ。', '情報、くつろぎ、自分らしさ、人とのつながり。', '4つ。'],
        ['オーベンとプシビルスキが見つけたつながりはどれくらいの大きさ？', '負だがとても小さい。技術を使うことが説明したのは、幸福のちがいの最大約0.4%。', '0.4。'],
        ['効果をジャガイモやめがねとくらべるのはなぜ？', '「とても小さい」を具体的にするため。ジャガイモを食べることは同じくらいのつながりで、めがねはより大きな負のつながりだった。', '身近なもの。'],
        ['合計時間より何をするかが大事だと示す例を1つ。', '夜おそくのスクロールと、祖父母とのビデオ通話は、同じ分数でもちがう。', '同じ時間、ちがう使い方。'],
        ['二つのアプリについて、それぞれ目的とルールを1つずつ決めた、1週間のメディアの食事の計画を書く。', '例：YouTube、目的は学び、ルールは夜9時までは講義だけで自動再生は切る。カカオトーク、目的はつながり、ルールは夜11時すぎはグループチャットを通知オフ。', '目的とルール。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las150', '2027-04', {
  "las150u4": {
    3: ["What does \"the press tells people what to think about\" mean?","News may not change views, but it sets which issues seem important",["The news decides exactly what each reader believes about every issue","Readers ignore which topics the news covers and choose their own","Only opinion columns, not news stories, can affect what people think"],"This is agenda setting: later, voters’ top issues were found to match how much the media covered them."]
  },
  "las150u8": {
    3: ["According to the lecture, what is new about deepfakes compared with older fakes?","The cost and speed of making them, not the kind of trick",["For the first time, pictures can be made to lie at all","Anyone who looks closely at the picture can spot them very easily","They can be made only as still photos, not as videos"],"Fakes are old (like the Moon Hoax); deepfakes changed how cheap and fast they are, not what kind of thing they are."]
  },
  "las150u10": {
    3: ["What is the worry behind the \"filter bubble\"?","Personalized feeds may show people only views they already hold",["Search engines may stop working when too many people use them","People may see so many views that they cannot decide anything","News sites may charge readers much more to see opinions they disagree with"],"Pariser argued that personalization would hide other views without people knowing; later studies found people’s own clicks mattered more."]
  }
}, {
  "las150u4": {
    3: ["「新聞は、人に何について考えるかを教える」とはどういう意味？","意見は変えなくても、どの問題が大事に見えるかを決める",["読む人一人ひとりが何を信じるかを、そのまま決める","読む人は、ニュースがどの話題をあつかうかを気にしない","ニュースではなく、意見のらんだけが人の考えに影響する"],"これが議題設定：のちに、有権者が大事と思う問題の順位は、メディアの取り上げ方とほぼ一致するとわかった。"]
  },
  "las150u8": {
    3: ["この講によると、ディープフェイクが昔のにせものと比べて新しいのは？","トリックの種類ではなく、作る費用と速さ",["画像が、はじめてうそをつけるようになったこと","よく見れば、だれでもかんたんに見ぬけること","動画ではなく、写真でしか作れないこと"],"にせものは昔からある（月のでっちあげ記事など）。変わったのは種類ではなく、安さと速さ。"]
  },
  "las150u10": {
    3: ["「フィルターバブル」の心配とは？","自分向けに選ばれた画面で、もう持っている意見ばかり見ること",["使う人が多すぎて、検索エンジンが重くなり、まったく動かなくなること","いろいろな意見を見すぎて、何も決められなくなること","反対の意見を読むのに、ずっと高いお金がかかること"],"パリサーは、自分向けの選びわけが、知らないうちにほかの意見をかくすと考えた。のちの研究では本人のクリックのほうが大きかった。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las150', '2027-04', {
  "las150u1": { q: {
    0: "Media always tell the truth, so the message of any medium can be trusted without checking it",
    1: "It made books much cheaper to print, so many more people could buy and read them at night",
    2: "What color are the new seats, and will the stations play music for the passengers who wait on the platform?",
    4: "Nothing important, because people kept living exactly as they had before"
  }, x: {
    0: "As toys built to amuse children and visitors who came to the fair",
    1: "The trains carried only newspapers and letters, so village life did not change in any way at all",
    2: "Whether the phones were expensive, and which brands were most popular among the students before the ban was introduced"
  } },
  "las150u2": { q: {
    0: "Make books far too expensive for ordinary people to buy and read at home",
    1: "A fear about something that is always correct, because the public usually knows best"
  }, x: {
    0: "Readers who are lazy by nature, and schools that teach far too little poetry to the young",
    1: "That she should read only sermons and serious history, because novels are a waste of a young mind"
  } },
  "las150u3": { q: {
    0: "It never aired at all, and the whole story was invented by newspapers",
    2: "The city government ordered her and all of her neighbors to recycle that week, with a fine for anyone who did not follow the new rules",
    3: "Agenda setting, in which media decide which topics people talk about but not what they think about them"
  }, x: {
    0: "The papers were printed in French that Sunday, so most readers in London could not understand the telegrams at all",
    1: "He wants it banned by law at once, because it is a danger to every free and democratic society in the world"
  } },
  "las150u4": { q: {
    0: "Voters ignored the news completely and ranked the issues in their own very different order",
    1: "Readers stop looking at the front page completely and turn straight to page 12 to read about housing costs each day",
    4: "Paying for news in advance through a monthly subscription to a printed newspaper"
  } },
  "las150u5": { q: {
    0: "Readers chose all the stories by voting each morning on a list sent from the paper",
    1: "The slow fall in child deaths around the world, because it affects the most people over the longest time",
    4: "Only advertisers, who decide which stories appear on each page"
  }, x: {
    0: "A library that keeps every single fact in order on its shelves so that readers can find anything they want at any time"
  } },
  "las150u6": { q: {
    0: "The two-step flow from a friend who told him that crime was rising, even though the friend had no facts to back it up",
    2: "TV has no violence at all in most of its programs"
  }, x: {
    0: "Nobody was asked about the country as a whole, so the report only described what people thought about their own streets",
    1: "Harmless in every way, so it can never hurt anyone who uses it"
  } },
  "las150u7": { q: {
    3: "A radio drama about Martians landing in New Jersey that frightened some listeners"
  } },
  "las150u8": { q: {
    0: "He took the photo himself and later gave it to the museum",
    2: "Share it with friends at once to ask them whether it looks real",
    4: "Cameras now refuse to lie, so every photo can be fully trusted"
  }, x: {
    1: "Wide shots are always fake, so the crowded close-up is the only photo that shows the truth about the beach"
  } },
  "las150u9": { q: {
    0: "It was shared only by automated bots and almost never by real human users",
    1: "False news stops spreading altogether, because only bots were sharing it before they were removed from the data",
    2: "Ask a bot account to share it for you so that it reaches more people"
  }, x: {
    0: "Both travel at exactly the same speed, so in the end the truth always catches up before any real harm is done",
    1: "Leaving the city at once for the countryside, without telling anyone"
  } },
  "las150u10": { q: {
    0: "A news site with no articles at all, only advertisements that follow you around from page to page as you read",
    1: "Nobody shared political news at all, so the ranking had nothing to filter in the first place",
    2: "Agree with them, since only the algorithm decides what you see and nothing you do can change it",
    4: "Users quit the platforms after a few weeks because they disliked the new feeds"
  }, x: {
    1: "Avoid all journals, letters and meetings, and study insects alone at home without any help"
  } },
  "las150u11": { q: {
    1: "It was never actually introduced in Korea, only discussed in parliament"
  } },
  "las150u12": { q: {
    0: "Fictional countries that appear in novels and films but do not exist in the real world",
    2: "Newspapers will become far too popular again and take over from video sites",
    4: "Only national newspapers, which bring a whole country together around one table each morning"
  }, x: {
    0: "A map of the railway lines he will take to work that morning"
  } },
  "las150u13": { q: {
    0: "The price of newspapers in each country and how often people buy one each week",
    2: "Portals do not show any news at all, only shopping pages, games and weather reports",
    4: "Quietly delete stories that contain mistakes so that readers never notice them, and publish more opinion pieces"
  } },
  "las150u14": { q: {
    1: "There was no data on teenagers at all in their study, so they could not say anything about well-being or technology",
    4: "How fast they can type on a phone keyboard"
  }, x: {
    0: "To become famous as a scholar and to be able to quote as many books as possible in every conversation",
    1: "He asks a teacher every time and does not move on until he understands each word",
    2: "There is a strong positive link, so the more time teens spend on social media, the happier they clearly become each year"
  } }
}, {
  "las150u1": { q: {
    0: "どんなメッセージも短くすべきで、長い中身はメディアにのせると正しく伝わらなくなるということ",
    1: "電気の工場が本を安く刷れるようにして、夜に読む人がふえたから",
    2: "新しい座席は何色で、駅のホームでは待っている人のためにどんな音楽を流すのか、そして広告はいくらか？",
    4: "町の建物の色と、駅のまわりの道の名前"
  }, x: {
    0: "すぐに禁止しなければならない、とても危険でこわい機械として",
    1: "列車は新聞と手紙だけを運び、村の暮らしは何も変わらなかった",
    2: "禁止される前の生徒たちのスマホがどれくらい高いもので、どの会社のものがいちばん人気だったか"
  } },
  "las150u2": { q: {
    1: "世の中のおそれのうち、いつも証拠どおりに正しいもののこと"
  }, x: {
    0: "学校が詩を教えすぎていて、若い人たちがもう詩に飽きてしまったこと",
    1: "小説は若い心をだめにするので、まじめな説教の本だけを読むべきだ"
  } },
  "las150u3": { q: {
    0: "政府がそのあとすぐにラジオの放送をすべて禁じ、番組は二度と流れなかった",
    2: "市役所がその週に、すべての家にごみの分別を命じ、守らない家には罰金をかけると決めたから",
    3: "議題設定：メディアは何について考えるかを決めるが、どう考えるかは決めないという見方"
  }, x: {
    0: "その日の新聞がフランス語で印刷されていたので、ほとんどのロンドン市民には電報の中身がまったく読めなかったから",
    1: "民主主義にとって危険なので、法律ですぐに禁止して、なくしてしまいたい"
  } },
  "las150u4": { q: {
    0: "有権者はニュースをすっかり無視していて、大事な問題の順位はメディアとまったくちがっていた",
    1: "読者は1面をまったく見なくなり、毎日まっすぐ12面を開いて住まいの費用の記事だけを読むようになる",
    2: "その記事の長さは何文字で、写真は何枚ついていて、だれが書いたか？",
    4: "同じ記事を何度もくり返して読ませ、その内容をすっかり覚えさせること"
  }, x: {
    1: "新聞の記事の文法と、正しいことばの使い方の決まり"
  } },
  "las150u5": { q: {
    0: "読者が毎朝、新聞社から送られた一覧から投票して、のせる記事をすべて選んだ",
    1: "外国の工場のふつうの一日。毎日の働く人の暮らしだから",
    2: "政府がその数字をずっと秘密にしていて、記者もだれも知らないから",
    4: "国の政府だけが、すべてのニュースをひとりで決めている"
  }, x: {
    0: "世界全体のできごとを、ひとつ残らず、すべてそのままの大きさでうつしだす、大きくて正確な鏡"
  } },
  "las150u6": { q: {
    0: "友だちからの2段階の流れ：犯罪がふえたと友だちが話し、その話を信じたことによるもの",
    1: "テレビを見る人のあいだで広がる、目や頭の病気",
    2: "テレビの番組には、暴力の場面がほとんどまったく出てこないから"
  }, x: {
    0: "国全体の見方は統計とぴったり合っていたが、自分の地域についてはみんなが危ないと思っていた"
  } },
  "las150u7": { q: {
    2: "このアプリのロゴは、どうしてこんなに青い色なのか？",
    3: "月面着陸のときにとられたとされる、にせの写真が世界中に出回った事件",
    4: "新聞から広告がすっかりなくなり、中身がよくなった"
  }, x: {
    0: "マルティアヌス、つまり火星から来た羽のある人"
  } },
  "las150u8": { q: {
    2: "動画は作りかえられないので、そのまま信じて広める"
  }, x: {
    1: "広い写真はいつもにせものなので、人がぎっしりの写真だけを信じる"
  } },
  "las150u9": { q: {
    0: "うそのニュースはボットだけが共有し、人はほとんど共有しなかった",
    1: "うそのニュースはまったく広がらなくなる。それまでうそを広めていたのは、ボットだけだったから",
    2: "自分ではなく、ボットのアカウントに代わりに広めてもらう"
  }, x: {
    0: "うそも真実もまったく同じ速さで伝わるので、最後にはいつも真実が追いついて、害が出る前にうそを止める"
  } },
  "las150u10": { q: {
    0: "広告に使われる、きれいなシャボン玉のような丸い画面の飾りで、ページの上をふわふわとただよっているもの",
    1: "原因は会社の順位づけだけで、本人がどの記事をクリックするかはまったく関係がなかった",
    4: "多くの利用者がサービスをやめて、すぐに別のアプリへ移っていった"
  }, x: {
    0: "ほとんどゼロ。考えのちがう情報源からは約5%だけだった",
    1: "生まれた近所の人たちとだけいっしょにいて、遠くの人とは話さないこと"
  } },
  "las150u11": { q: {
    1: "大きな効果があったので、すぐに世界のすべての国が取り入れた"
  } },
  "las150u12": { q: {
    0: "小説や映画やアニメの中だけに出てくる、本当にはどこにもない、作られた架空の国のこと",
    1: "当時の新聞は、教会が印刷して毎朝の礼拝で配っていたものだったから",
    2: "新聞がまた人気になりすぎて、動画のサイトやアプリがすっかりなくなってしまう",
    4: "国ごとの全国紙と、そこに毎朝のる同じニュースを読む人たちの集まりだけ"
  }, x: {
    0: "毎朝の祈りのために使う、小さくて黒い表紙の古い本"
  } },
  "las150u13": { q: {
    0: "それぞれの国での、紙の新聞1部の値段と、人が1週間に買う回数",
    1: "約40か国の中で、全体のいちばん上の1位",
    2: "ポータルはいつも政府が運営していて、読者が記事を自由に選ぶことができないから",
    3: "韓国と日本と中国",
    4: "ニュースの報道をへらして、そのぶん意見の記事をふやし、まちがいがあればだまってすぐに消す"
  }, x: {
    1: "47の市場の中で、いちばん上の1位で、信頼は80%"
  } },
  "las150u14": { q: {
    1: "10代についてのデータがまったく集められていなかったので、技術と幸せの関係については、何も言うことができなかった",
    4: "自分の部屋のかべやカーテンが、どんな色をしているか"
  }, x: {
    0: "学者として有名になり、人との会話の中で、できるだけたくさんの本のことばを引用できるようになること",
    1: "わかるまで、その所を百回でもくり返し読みつづける",
    2: "強い正のつながりがあり、ソーシャルメディアの時間がふえればふえるほど、満足度もはっきりと上がっていく"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las150', '2027-04', {
  "las150u1": {"now":["Short-video apps change how long people can focus, whatever the videos say.","McLuhan argued the form of a medium matters more than its content. Each new platform still reshapes habits beyond its messages."],"nowj":["短い動画のアプリが、内容に関係なく人の集中できる長さを変える。","マクルーハンは、メディアの形は中身より大事だと論じた。新しいプラットフォームは今も、伝える内容をこえて習慣を作りかえる。"]},
  "las150u2": {"now":["Parents worry that smartphones will ruin their children's minds.","Socrates feared writing would weaken memory, and every new medium has faced similar fears. Panic about new media still repeats a familiar pattern."],"nowj":["親が、スマホで子どもの頭がだめになると心配する。","ソクラテスは書くことが記憶を弱めると心配し、新しいメディアはいつも同じ不安にあってきた。新しいメディアへの不安は今も、おなじみのパターンをくり返す。"]},
  "las150u3": {"now":["A story says a viral hoax caused mass panic, but evidence is thin.","The War of the Worlds panic was mostly exaggerated by newspapers. Claims about media's huge effects still need checking."],"nowj":["ネットのデマが大混乱を起こしたという話があるが、証拠はとぼしい。","「宇宙戦争」のパニックは、主に新聞が大げさに書いたものだった。メディアの大きな影響という主張は今も、確かめる必要がある。"]},
  "las150u4": {"now":["After a week of news about one issue, people rank it as the country's top problem.","Agenda-setting shows media shape what we think about, not what we think. Trending lists still steer public attention."],"nowj":["1つの問題のニュースが1週間続くと、人はそれを国のいちばんの問題とする。","議題設定は、メディアが何を考えるかより何について考えるかを形づくると示す。トレンドの一覧は今も、世の中の注目を動かす。"]},
  "las150u5": {"now":["An app's algorithm picks which headlines appear at the top of your feed.","White's gatekeeper study showed editors choose what becomes news. Algorithms are still gatekeepers, just harder to see."],"nowj":["アプリのアルゴリズムが、フィードのいちばん上に出る見出しを選ぶ。","ホワイトの門番研究は、編集者が何をニュースにするかを選ぶと示した。アルゴリズムは今も門番で、ただ見えにくいだけだ。"]},
  "las150u6": {"now":["Someone who watches lots of crime shows believes their town is dangerous.","Gerbner found heavy TV viewers saw the world as meaner than it is. Repeated images still shape our sense of risk."],"nowj":["犯罪ドラマをよく見る人が、自分の町は危ないと思いこむ。","ガーブナーは、テレビをよく見る人ほど世界を実際よりこわいと見ると見つけた。くり返し見る映像は今も、危険の感じ方を形づくる。"]},
  "las150u7": {"now":["A clickbait headline makes a wild claim to attract views.","The penny press used the Moon Hoax to sell papers. Cheap media still relies on sensational stories for attention."],"nowj":["クリックを誘う見出しが、とっぴな主張で閲覧を集める。","1セント新聞は「月の人」のデマで新聞を売った。安いメディアは今も、注目を集めるのに刺激的な話にたよる。"]},
  "las150u8": {"now":["An AI-generated image of a news event spreads before anyone checks it.","Photos have been edited for almost as long as they have existed. Images still need source checks before we trust them."],"nowj":["ニュースの出来事のAI画像が、だれかが確かめる前に広まる。","写真は、生まれてからほとんどずっと編集されてきた。画像は今も、信じる前に出どころを確かめる必要がある。"]},
  "las150u9": {"now":["A false rumor gets more shares than the correction that follows.","Vosoughi found false news spread faster and farther than true news. Novelty and emotion still give falsehoods an edge."],"nowj":["うそのうわさが、あとから出た訂正よりも多くシェアされる。","ヴォソウギは、うそのニュースが本当のニュースより速く遠くまで広がると見つけた。目新しさと感情は今も、うそを有利にする。"]},
  "las150u10": {"now":["Your feed shows mostly people who agree with you.","Pariser warned of filter bubbles, though research finds them weaker than feared. What we choose to follow still narrows our view."],"nowj":["フィードには、自分と同じ意見の人ばかりが出てくる。","パリサーはフィルターバブルを警告したが、研究ではおそれたほど強くないとされる。何をフォローするかは今も、視野をせまくする。"]},
  "las150u11": {"now":["An anonymous comment thread turns into a pile-on against one person.","Suler's online disinhibition effect explains why people say harsher things online. Anonymity still lowers restraint."],"nowj":["匿名のコメント欄が、1人への集中攻撃に変わる。","スーラーのオンライン脱抑制効果は、人がネットでよりきついことを言う理由を説明する。匿名性は今も、ブレーキをゆるめる。"]},
  "las150u12": {"now":["Millions watch the same national team match and feel united.","Anderson said shared media let strangers imagine a nation together. Shared broadcasts still build that feeling."],"nowj":["何百万人が同じ代表チームの試合を見て、一体感を覚える。","アンダーソンは、共通のメディアが見知らぬ人どうしに国をいっしょに想像させると言った。共通の放送は今も、その感覚を作る。"]},
  "las150u13": {"now":["A survey shows trust in news is low in your country.","The Reuters Institute tracks trust in news across countries each year. Low trust still makes people turn to other, less reliable sources."],"nowj":["調査で、自分の国のニュースへの信頼が低いとわかる。","ロイター研究所は、国ごとのニュースへの信頼を毎年調べる。信頼が低いと今も、人はもっとあやしい情報源に向かう。"]},
  "las150u14": {"now":["You open a video app to relax, not to learn anything.","Uses and gratifications research asks what people do with media. Our needs still explain which media we pick."],"nowj":["何かを学ぶためでなく、くつろぐために動画アプリを開く。","利用と満足の研究は、人がメディアで何をするかを問う。人の必要は今も、どのメディアを選ぶかを説明する。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las150', '2027-04', {
  "las150u1": {"4":["A family moves from the city to a village, and the father rides the train to work each day. What did the railway change, in McLuhan's view?","Where people could live and how fast business moved",["Only the kind of cargo carried","Nothing important, because people kept living exactly as they had before","The color of cities"],"The railway carried much the same goods as before, only faster. What it changed was where people could live and how fast business moved, and that change, not the cargo, is its \"message\"."]},
  "las150u2": {"1":["After one news story, a town's parents panic about a new video game before any study exists. What is a moral panic?","Public fear about something that grows faster than the evidence",["A careful scientific study of media","A fear about something that is always correct, because the public usually knows best","A rule that bans all new media"],"A moral panic is fear that grows faster than the evidence, as with novels in the 1700s and comics in the 1950s. Calling something a moral panic does not mean every worry about it is wrong."],"4":["A parent wants to act on the best-supported worry about screens. Which worry about screens does the lecture say has good support?","Screens in bedrooms disturbing sleep",["Phones causing crime","Reading novels destroying real life","Comics making children violent"],"Studies link screens in bedrooms, especially late at night, with shorter and worse sleep. That worry has good support, unlike claims that phones cause crime or that novels destroy real life."]}
}, {
  "las150u1": {"4":["家族が町から村へ引っ越し、父は毎日汽車で仕事に通う。マクルーハンの見方では、鉄道は何を変えた？","人が住める場所と、商売の速さ",["運ぶ荷物の種類だけ","大事なことは何も","町の建物の色と、駅のまわりの道の名前"],"鉄道が運んだのは前とほぼ同じ荷物で、ただ速くなった。変えたのは、人が住める場所と商売の速さで、荷物ではなくこの変化こそが鉄道の「メッセージ」。"]},
  "las150u2": {"1":["1つのニュースのあと、研究がまだないのに、ある町の親たちが新しいゲームにパニックになる。モラル・パニックとは何？","何かについての世の中のおそれが、証拠より速くふくらむこと",["メディアのていねいな科学的研究","世の中のおそれのうち、いつも証拠どおりに正しいもののこと","新しいメディアをすべて禁じる決まり"],"モラル・パニックは、証拠より速くふくらむ恐れ。1700年代の小説や1950年代のマンガがそうだった。モラル・パニックと呼んでも、それについての心配がすべてまちがいという意味ではない。"],"4":["親が、画面についていちばん根拠のある心配に手を打ちたい。講が、根拠がしっかりしていると言う画面の心配はどれ？","寝室の画面がねむりをさまたげること",["スマホが犯罪を生むこと","小説が現実の暮らしをこわすこと","まんがが子どもを乱暴にすること"],"寝室の画面、とくに夜おそくの画面は、睡眠を短く浅くすることが研究で示されている。電話が犯罪を生む・小説が現実をこわすといった主張とちがい、この心配には十分な支えがある。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las150', '2027-04', {"las150u1":{"3":["McLuhan said each medium extends a human ability, as the wheel extends the foot. Print lets the eye do what memory and the ear once did. Which ability does the book extend?","The eye",["The foot","The voice","The hand"],"For McLuhan, print shifted knowledge from listening and memory to seeing, so the book extends the eye."]},"las150u3":{"4":["In the 1940 US election, researchers followed voters for months. If influence often flows from media to opinion leaders and then to friends, what would they find about voters changing their minds because of radio or newspapers?","Few changed their vote because of the media directly.",["Almost everyone changed, since radio reached every home.","About half changed.","Nobody voted that year."],"Lazarsfeld's Erie County study found few vote changes from media; influence often passed through people voters knew (the two-step flow)."]},"las150u5":{"3":["For a week, a newspaper editor keeps every wire story he receives and notes why he rejects each one. What makes him a \"gatekeeper\"?","What he lets through becomes news; what he rejects never reaches readers.",["He checks every fact before printing.","He is a local leader whose opinions on the news his friends and neighbors follow.","He spreads moral panic."],"David Manning White called \"Mr. Gates\" a gatekeeper because he stood at a gate between events and readers."]},"las150u6":{"x":{"0":["In a 2016 survey in England and Wales, 60 percent of adults said crime in the country had gone up, but only 29 percent of non-victims said so about their own area. What best explains the gap?","People know the country mostly through media, but see their own area for themselves.",["Crime really rose only in other places.","Local areas are always more dangerous than the country as a whole, so people underrate them.","Nobody understood the question."],"What people know only through media drifts further from reality than what they see themselves, as cultivation research suggests."]}},"las150u9":{"0":["Researchers followed about 126,000 stories on Twitter, sorted true and false by fact-checkers. If false news tends to be more novel and surprising, how would you expect it to spread?","Farther and faster than true news",["More slowly than true news, since people check before sharing","Only through automated bots, almost never through real people","Exactly like true news"],"The MIT study found false news spread farther, faster, deeper and more broadly in every category, most of all in politics."]},"las150u10":{"1":["On Facebook, the feed's ranking reduced exposure to the other political side somewhat. Users' own clicks reduced it more. Who mostly builds the \"bubble\"?","Users themselves, through what they choose to click",["Only the company, since users have no choice at all about what they read","Nobody, since people see only the other side","Journalists"],"Bakshy, Messing and Adamic (2015) found that ranking cut exposure somewhat, but users' own choices cut it more."],"4":["For three months, researchers changed what thousands of users saw in their feeds, for example to time order. If political attitudes have deeper roots than one feed, what would you expect?","What people saw changed, but their attitudes changed little.",["Their attitudes changed completely.","Most users quit the platform within a few weeks and moved to other apps.","Nothing people saw changed."],"The 2023 experiments changed what people saw, but had little measurable effect on political attitudes."],"x":{"0":["A 2023 study found the median Facebook user got about half of their content from like-minded sources and about 15 percent from cross-cutting ones. Cutting like-minded content by a third barely moved attitudes. What is the fairest summary?","Like-minded exposure is common but not total, and reducing it is not a quick fix.",["Users see almost only their own side, so the bubble is complete and nothing can reach them.","Users see both sides equally.","Feeds decide every attitude, so changing the feed is enough to change politics."],"In Nyhan and colleagues' study (23,377 users during the 2020 election), exposure was lopsided but not total, and cutting it did little."]}},"las150u11":{"x":{"0":["A woman hands out unsigned leaflets opposing a school tax. A state fines her for not putting her name on them. Why might a court protect her anonymity?","Anonymity can shield people with unpopular views from the majority.",["Anonymity always harms voters, so the court must punish her.","Only newspapers may write without names, since they are checked by editors.","The internet invented anonymity."],"In McIntyre v. Ohio (1995) the US Supreme Court called anonymity \"a shield from the tyranny of the majority\", while admitting it can be abused."]}},"las150u12":{"x":{"1":["Before the telegraph and fast mail, people in distant regions learned of events weeks apart. Why does Cooley think shared, fast communication matters for democracy?","It lets a whole nation form a public opinion on the questions of the day.",["It lets a king rule without advisers.","It ends all disagreement, so voting is no longer needed in a modern nation.","It lets a few experts rule."],"Cooley wrote that there can be \"no popular mind upon questions of the day, over wide areas\" without prompt news; organized public opinion is democracy."]}},"las150u13":{"x":{"0":["In 2024, about 31 percent of people in South Korea said they trust most news most of the time, against 69 percent in Finland. Which reason does the lecture give that would help explain Korea's lower figure?","Strong political division makes each side see the other side's media as biased.",["Koreans read no news at all.","Finland has more newspapers than people, so trust there is always higher everywhere.","The survey was in English only."],"In the Reuters Digital News Report 2024, Finland ranked first of 47 markets and Korea joint 38th; researchers point to political division among other reasons."],"1":["In the same 2024 report, Japan's overall trust in news stayed stable at 43 percent, while trust in individual news brands fell by 2 to 6 points. What does this show?","Overall trust and trust in particular brands can move differently.",["The report must contain an error.","Japanese people trust no news.","Brand scores always rise when overall trust is stable, so the numbers cannot both be right."],"People can keep a general trust in news while judging particular brands more harshly."]}}}, {"las150u1":{"3":["マクルーハンは、車輪が足をのばすように、メディアはそれぞれ人の力をのばすと言った。印刷は、かつて記憶と耳がしていたことを目にさせる。本がのばすのはどの力？","目",["足","声","手"],"マクルーハンにとって、印刷は知ることを、聞くことと記憶から見ることへ移した。だから本は目をのばす。"]},"las150u3":{"4":["1940年のアメリカの選挙で、研究者は有権者を何か月も追った。影響がメディアから意見のリーダーへ、そこから友だちへと流れることが多いなら、ラジオや新聞のせいで考えを変えた有権者について、何が分かりそう？","メディアから直接、投票先を変えた人は少ない。",["ラジオはどの家にもとどいたので、ほとんど全員が変えた。","約半分が変えた。","その年はだれも投票しなかった。"],"ラザースフェルドたちのエリー郡の研究では、メディアで変えた人は少なく、影響は知り合いを通して伝わることが多かった（2段階の流れ）。"]},"las150u5":{"3":["新聞の編集者が1週間、通信社から届いたすべての記事をとっておき、はねたものには理由を書く。この人が「ゲートキーパー（門番）」なのはなぜ？","通したものはニュースになり、はねたものは読者に届かないから。",["のせる前にすべての事実を確かめるから。","友だちや近所の人がニュースの意見にしたがう、町のリーダーだから。","モラル・パニックを広めるから。"],"ホワイトは「ミスター・ゲイツ」を、できごとと読者のあいだの門に立つ門番と呼んだ。"]},"las150u6":{"x":{"0":["2016年のイングランドとウェールズの調査で、大人の60％は国全体の犯罪がふえたと答えたが、被害にあっていない人で自分の地域についてそう答えたのは29％だけだった。この差をいちばんよく説明するのは？","国全体はおもにメディアで知り、自分の地域は自分の目で見ているから。",["犯罪はほかの場所でだけ本当にふえたから。","地域はいつも国全体より危ないので、人は自分の地域を低く見がちだから。","だれも問いが分からなかったから。"],"メディアを通してしか知らないことは、自分で見ることより現実からずれやすい。培養理論の研究もそれを示す。"]}},"las150u9":{"0":["研究者が、ツイッターの約12万6千の話を、ファクトチェックで本当とうそに分けて追った。うそのニュースのほうが新しくておどろきやすいなら、どう広がると予想する？","本当のニュースより遠く、速く",["人はシェアする前に確かめるので、本当のニュースよりゆっくり","自動のボットだけで広がり、本物の人はほとんど広めない","本当のニュースとまったく同じ"],"MIT の研究では、うそのニュースはどの分野でも本当のニュースより遠く・速く・深く・広く広がり、政治でいちばん強かった。"]},"las150u10":{"1":["フェイスブックで、フィードの並べ方は反対の政治の側に触れる量をいくらか減らした。利用者自身のクリックはもっと減らした。「泡」をおもに作っているのはだれ？","何をクリックするかを選ぶ利用者自身",["会社だけ。利用者は何を読むかをまったく選べないから","だれでもない。人は反対の側だけを見るから","記者"],"バクシー、メッシング、アダミック（2015年）は、並べ方も減らすが、利用者自身の選択のほうがもっと減らすと見つけた。"],"4":["研究者が3か月、何千人もの利用者のフィードに出るものを、時間順にするなどして変えた。政治の態度が1つのフィードより深い根をもつなら、何が予想される？","見るものは変わるが、態度はあまり変わらない。",["態度がすっかり変わる。","多くの利用者が数週間でサービスをやめ、別のアプリへ移る。","見るものは何も変わらない。"],"2023年の実験では、見るものは変わったが、政治の態度にはほとんど測れるほどの効果がなかった。"],"x":{"0":["2023年の研究で、フェイスブックの真ん中の利用者は、中身の約半分を同じ考えの情報源から、約15％を考えのちがう情報源から受けとっていた。同じ考えの中身を3分の1へらしても、態度はほとんど動かなかった。いちばん公平なまとめは？","同じ考えにふれることは多いがすべてではなく、へらしてもすぐの解決にはならない。",["利用者はほぼ自分の側だけを見ていて、泡は完全だ。","利用者は両方の側を同じだけ見る。","フィードがすべての態度を決めるので、フィードを変えさえすれば国の政治が変わる。"],"ナイハンたちの研究（2020年の選挙中の23,377人）では、かたよってはいるが完全ではなく、へらしても効果は小さかった。"]}},"las150u11":{"x":{"0":["ある女性が、学校の税に反対する名前のないビラを配る。州は名前を書かなかったとして罰金を科す。裁判所が彼女の匿名を守るかもしれないのはなぜ？","匿名は、少数の意見をもつ人を多数派から守る盾になりうるから。",["匿名はいつも有権者を傷つけるので、裁判所は彼女を罰するはずだ。","編集者が確かめるので、名前なしで書けるのは新聞だけ。","匿名はネットが生んだ。"],"マッキンタイア対オハイオ州（1995年）で、合衆国最高裁は匿名を「多数派の専制から身を守る盾」と呼び、同時に乱用されうることも認めた。"]}},"las150u12":{"x":{"1":["電信や速い郵便ができる前は、遠い地方の人は何週間もちがってできごとを知った。クーリーが、共通の速いコミュニケーションが民主主義に大事だと考えるのはなぜ？","国全体が、その日の問題について世論を作れるようになるから。",["王が相談役なしで治められるから。","すべての意見のちがいが終わり、もう投票がいらなくなるから。","少数の専門家が治められるから。"],"クーリーは、すぐに知らされなければ「広い地域で、その日の問題についての人びとの心」はありえないと書いた。組織された世論が民主主義になる。"]}},"las150u13":{"x":{"0":["2024年、たいていのニュースをたいてい信頼すると答えた人は、韓国で約31％、フィンランドで69％だった。韓国の低さを説明するのに、講があげる理由はどれ？","政治の分かれが強く、それぞれの側が相手の側のメディアをかたよっていると見るから。",["韓国の人はニュースをまったく読まないから。","フィンランドには人より多くの新聞があるので、ニュースへの信頼がどこでもいつも高いから。","調査が英語だけだったから。"],"ロイターのデジタルニュース報告2024では、フィンランドが47の市場で1位、韓国は38位タイ。研究者は、理由の1つに政治の分かれをあげる。"],"1":["同じ2024年の報告で、日本のニュース全体への信頼は43％で変わらなかったが、それぞれの報道ブランドへの信頼は2〜6ポイント下がった。これは何を示す？","全体の信頼と、特定のブランドへの信頼は、ちがう動きをすることがある。",["報告にまちがいがあるにちがいない。","日本の人はどのニュースも信頼しない。","全体の信頼が変わらなければブランドの点はいつも上がるので、両方の数は正しくありえない。"],"人は、ニュース全体への信頼を保ちながら、特定のブランドをきびしく見ることがある。"]}}});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('las150', '2027-04', {
  "las150u9": {"3":["A false story appears online at 9:00, and a correct report comes out at noon. Based on the Twitter study, what should the reporters expect?","The false story may stay ahead, because true stories spread more slowly",["The report will soon pass it, because people prefer to share the truth","Both will stop spreading, because a correction ends a false story","The false story will fade once the automatic accounts are removed"],"True stories took about six times as long as false ones to reach 1,500 people, and false stories were about 70 percent more likely to be retweeted. So it matters to check before sharing."]},
  "las150u12": {"3":["Most homes in a country watch the same New Year show at the same moment. Why might this tie people together more than watching it on different days?","Each viewer knows that countless others are sharing the moment",["The picture is clearer when many homes watch it together","People remember more facts when they cannot stop the show","The TV station can check that every home agrees with it"],"Anderson saw reading the morning paper as a ceremony shared with strangers. Broadcasting made this stronger: in 1963 Japan's Kōhaku song show reached a peak rating of about 81 percent."]}
}, {
  "las150u9": {"3":["朝9時にうその話がネットに出て、正しい記事は昼に出た。ツイッターでのニュースの広がり方の研究から、記者は何を覚悟すべき？","本当の話は広がるのがおそいので、うその話が先を行き続けうる",["人は本当の話を広めたがるので、正しい記事がすぐに追いこす","訂正が出ればうその話は終わるので、どちらも広がらなくなる","自動のアカウントを消せば、うその話はしぜんに消えていく"],"本当の話が1,500人に届くのに、うその話の約6倍の時間がかかった。うその話はリツイートされる見込みも約70%高かった。だから、広める前に確かめることが大事。"]},
  "las150u12": {"3":["国のほとんどの家が、同じ年末の番組を同じ時に見る。別々の日に見るより、人々を強くつなぐと考えられるのはなぜ？","大勢が今同じものを見ていると、一人ひとりが知っているから",["たくさんの家がいっしょに見ると、映像がきれいになるから","番組を止められないほうが、内容をたくさん覚えられるから","どの家も番組に賛成しているかを、テレビ局が確かめられるから"],"アンダーソンは、朝の新聞を読むことを、見知らぬ人と行う儀式と見た。放送はそれを強めた。1963年の紅白歌合戦は、最高視聴率が約81%だった。"]}
});
