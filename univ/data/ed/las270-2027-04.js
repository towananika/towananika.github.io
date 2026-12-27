/* LAS 270 創造性の科学 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜260 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを16、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。各講1つ、8講と13講は2つ。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las270u1・las270u14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm）と講ごとの文献（refs）。学習目標はもう「説明する・分析する・くらべる・使う」なので変えない（TW_EDG なし）
   ・講の課題：📜 原典（ヤング『独創的な作品についての推測』（1759年）・米国特許法第101条と第103条・ゴルトン『人間の能力とその発達の研究』（1883年）の
     「心理測定の実験」と「意識の控えの間」・サイード＝メトワリほか（2020年、制限時間と教示のメタ分析）・ケーラー『類人猿の知恵試験』（英訳1925年）・
     ウォーラス『思考の技術』（1926年）第4章・アジャールほか（2019年、制約と創造性）・野口米次郎『日本の詩の心』（1914年）の発句の章・
     デシ、コーストナー、ライアン（2001年、外からのごほうびと内からの動機づけ）・リウほか（2018年、創造的な仕事の「波」）・
     ダイアーとマーティン『エジソン：その生涯と発明』（1910年）第24章・トリプレット（1898年、ペースメーカーと競争）・
     ド・メストラルの米国特許第2,717,437号（1955年）・レイノルズ『絵画論』第2講と第6講・米国最高裁判決 Reckendorfer v. Faber（1875年）・
     MIT ニュースの20号館の記事（1998年）・バーンスタインとターバン（2018年、オープンなオフィス）・オグバーンとトマス「発明は避けられないか」（1922年）・
     ダーウィンとウォレスのリンネ協会の論文（1858年）・伊勢神宮と式年遷宮の説明（観光庁の多言語の解説文・伊勢志摩観光の英語ページ）・
     ジャイルズ『中国画史入門』（1918年）の謝赫の六法・ミューラーほか（2012年、創造性への偏見）・マキャヴェリ『君主論』第6章・
     イプセン『民衆の敵』第4〜5幕・コイヴィストとグラッシーニ（2023年、人と AI の発散的思考）・ドーシとハウザー（2024年、生成 AI と物語の多様性））と
     📘 教科書（OpenStax の College Success 第7章・Psychology 2e 第4章・Principles of Marketing 第10章・Organizational Behavior 第7・9・10・15章・
     Biology 2e 第32章・Concepts of Biology 第11章・Introduction to Anthropology 第13章・Workplace Software and Skills 第15章の節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、
     ページ・劇は約140〜150語/分、古い原典・論文は約120語/分、法律と判決は約100語/分、章末の問いのページは10分）。原典・教科書は英語。
     ほかの科目で読む所はさける（ポアンカレ「数学における発明」・ライト『ギャズビー』・ジェイムズ「偉人とその環境」・
     Entrepreneurship 第4章・Organizational Behavior 19.5 は LAS 105、Psychology 2e 7.3・7.4・10.1 は LA 110・LAS 105・LAS 125 ほか、
     カント『判断力批判』第46〜50節は PHI 230、岡倉『茶の本』は ANT 110・JPN 101・PHI 230、World History 1 の5.3は KOR 101）。
     論文が有料のもの（ギルフォード1950・カウフマンとベゲット2009・ダンカー1945・グラックスバーグ1962・アマビール1985・サイモントン1997・
     ディールとストローベ1987・ウッツィほか2013・サクセニアン1994・ウェストビーとドーソン1995・スコットほか2004）は文献だけにした。
     米国 CDC の名目集団法の資料と Springer・王立協会のサイトは機械の読み取りを止めるので使わない（バーンスタインとターバンはハーバードの保管庫の写し）。
     昔の本は、その時代の見方（ヤングの「天才」観、ゴルトンの時代の心理学、ケーラーの動物観）もふくめて読み、今の研究とくらべる。 */
(() => {
  const ID = 'las270', ED = '2027-04', PM = 10;
  const BK = {
    su: ['OpenStax College Success', 'https://openstax.org/books/college-success/pages/'],
    ps: ['OpenStax Psychology 2e', 'https://openstax.org/books/psychology-2e/pages/'],
    mk: ['OpenStax Principles of Marketing', 'https://openstax.org/books/principles-marketing/pages/'],
    ob: ['OpenStax Organizational Behavior', 'https://openstax.org/books/organizational-behavior/pages/'],
    bi: ['OpenStax Biology 2e', 'https://openstax.org/books/biology-2e/pages/'],
    cb: ['OpenStax Concepts of Biology', 'https://openstax.org/books/concepts-biology/pages/'],
    an: ['OpenStax Introduction to Anthropology', 'https://openstax.org/books/introduction-anthropology/pages/'],
    ws: ['OpenStax Workplace Software and Skills', 'https://openstax.org/books/workplace-software-skills/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { rt: 'Rethinking', cr: 'Chapter Review Questions', ma: 'Management Skills Application Exercises',
    ad: 'Applied Marketing Knowledge: Discussion Questions', ce: 'Critical Thinking Exercises', ct: 'Critical Thinking Questions',
    pa: 'Personal Application Questions', rq: 'Review Questions' };
  const QS = { rt: 'rethinking', cr: 'chapter-review-questions', ma: 'management-skills-application-exercises',
    ad: 'applied-marketing-knowledge-discussion-questions', ce: 'critical-thinking-exercises', ct: 'critical-thinking-questions',
    pa: 'personal-application-questions', rq: 'review-questions' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 10, q, qj);
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const D = {
    las270u1: {
      w: ['Researchers use two tests together. "New" rules out copies and the familiar; "useful" (or, in the arts, meaningful) rules out random noise. US patent law uses the same pair: under 35 U.S.C. §101 a patent goes to whoever invents "any new and useful" process, machine or composition. Price and fame are not part of the definition.',
        null,
        'Before models like this, "creativity" often meant only the work of famous geniuses. By naming mini-c, little-c and Pro-c, Kaufman and Beghetto showed that ordinary people create at their own level, and that every Big-C career grows out of these smaller levels. That makes creativity something people can study and practise.',
        'A skilful copy can be useful, for example for learning or decoration, but it fails the "new" test. In 1759 the poet Edward Young put it this way: an original "grows, it is not made", while imitations are "a sort of Manufacture" built from materials not the author’s own.',
        'Big-C is the level of work that changes a whole field and is still remembered generations later, like Darwin’s theory or Bach’s music. It can only be judged long afterwards, which is one reason researchers added the everyday levels to the model.'],
      wj: ['研究者は二つの物差しを合わせて使う。「新しい」は写しやおなじみのものを外し、「役に立つ」（芸術なら意味がある）はでたらめを外す。米国の特許法も同じ組み合わせを使う：35 U.S.C. 第101条は「新しくて役に立つ」方法・機械・組成物を発明した人に特許をあたえる。値段や有名さは定義に入らない。',
        null,
        'このようなモデルの前、「創造性」はしばしば有名な天才の仕事だけを指した。ミニc・リトルc・プロcに名前をつけることで、カウフマンとベゲットは、ふつうの人もその人の段階で創り、すべてのビッグCの道のりはこの小さな段階から育つことを示した。だから創造性は、学び、練習できるものになる。',
        'うまい写しは、学ぶためや飾りとして役に立つことはあるが、「新しい」の物差しに合わない。1759年、詩人エドワード・ヤングはこう書いた：独創的な作品は「育つもので、作られるものではない」。いっぽう模倣は、自分のものでない材料から組み立てる「一種の製造品」だ。',
        'ビッグCは、分野全体を変え、何世代もあとまで覚えられる仕事の段階。ダーウィンの理論やバッハの音楽のように。ずっとあとでしか判断できないことも、研究者がモデルに日々の段階を加えた理由の一つ。'],
      r: {
        1: ['Imagine that your shared kitchen keeps running out of clean cups, so you set up a simple sign-out board with magnets, and the problem stops. Nobody outside your flat will ever hear of it. In the Four C model, what kind of creativity is this?',
          'Little-c: everyday creativity that is new and useful in ordinary life',
          ['Big-C, because it solved a problem completely', 'Pro-c, because it involved planning', 'Not creativity at all, because it is not famous'],
          'The solution is new to the situation and useful to the people who share it, so it meets the standard definition. It is not personal learning only (mini-c), not professional work (Pro-c) and not field-changing (Big-C). Little-c is where most human creativity happens.']
      },
      rj: {
        1: ['共同の台所でいつもきれいなカップが足りなくなるので、あなたが磁石で使う人を書く簡単な板をつくり、問題が止まったとする。部屋の外の人がそれを知ることはない。4つのCのモデルでは、これはどの創造性？',
          'リトルc：ふだんの暮らしの中で新しく役に立つ、日々の創造性',
          ['問題を完全に解いたので、ビッグC', '計画をふくむので、プロc', '有名でないので、創造性ではない'],
          'この工夫はその場にとって新しく、使う人たちに役立つので、標準の定義に合う。自分だけの学び（ミニc）でも、仕事の専門家の仕事（プロc）でも、分野を変えるもの（ビッグC）でもない。人の創造性の多くはリトルcで起きる。']
      },
      x: [['According to Edward Young (1759), how does an original work differ from an imitation?',
          'An original grows from the author’s own genius like a plant; an imitation is manufactured from materials not the author’s own',
          ['An original is always longer than an imitation', 'An original must be written in Latin', 'An imitation is better because it follows the ancients'],
          'Young calls an original "of a vegetable nature": it "rises spontaneously from the vital root of Genius". He asks, "Born Originals, how comes it to pass that we die Copies?", blaming the habit of imitating other authors.'],
        ['Which two words does US patent law (35 U.S.C. §101) use to describe an invention that may be patented?',
          'New and useful',
          ['Famous and expensive', 'Beautiful and rare', 'Old and reliable'],
          'Section 101 grants a patent to whoever "invents or discovers any new and useful process, machine, manufacture, or composition of matter". The law and creativity research use almost the same two tests.'],
        ['What extra test does 35 U.S.C. §103 add before an invention can be patented?',
          'It must not have been obvious to a person having ordinary skill in the field',
          ['It must be sold in at least ten countries', 'It must be made by a university', 'It must be cheaper than older products'],
          'Section 103 refuses a patent if the differences from earlier work would have been obvious to a person with ordinary skill in the art. This is close to what creativity researchers mean by originality: not just new, but not the next obvious step.']],
      xj: [['エドワード・ヤング（1759年）によると、独創的な作品は模倣とどうちがう？',
          '独創的な作品は植物のように作者自身の才から育つ。模倣は自分のものでない材料から作られる',
          ['独創的な作品はいつも模倣より長い', '独創的な作品はラテン語で書かなければならない', '模倣は古代にしたがうのでよりよい'],
          'ヤングは独創的な作品を「植物の性質」をもつとよぶ。それは「天才の生きた根から自然に伸びる」。彼は「生まれたときは独創的なのに、なぜ写しとして死ぬのか」と問い、ほかの作者をまねる習慣を責める。'],
        ['米国の特許法（35 U.S.C. 第101条）は、特許をとれる発明をどの二つの言葉で表す？',
          '新しくて役に立つ',
          ['有名で高い', '美しくてめずらしい', '古くて信頼できる'],
          '第101条は「新しくて役に立つ方法・機械・製造物・組成物」を発明または発見した人に特許をあたえる。法律と創造性の研究は、ほとんど同じ二つの物差しを使う。'],
        ['特許をとる前に、35 U.S.C. 第103条はどんな物差しを加える？',
          'その分野のふつうの腕前の人にとって、明らかなものであってはならない',
          ['少なくとも10か国で売られていなければならない', '大学が作ったものでなければならない', '古い製品より安くなければならない'],
          '第103条は、前の仕事とのちがいが、その技術のふつうの腕前の人に明らかだったなら、特許をこばむ。これは創造性の研究の独創性に近い：ただ新しいだけでなく、次の当たり前の一歩ではないこと。']],
      f: { tm: 'Example: "My little-c act this month: my housemates kept forgetting whose turn it was to take out the rubbish, so I made a magnet on the fridge that moves along a row of our names. It is new for our flat and it works, so it meets both tests, new and useful. It will never be famous, and it does not need to be."',
        tmj: '例：「今月の私のリトルc：同居人がゴミ出しの番を忘れてばかりなので、冷蔵庫にみんなの名前をならべ、その上を動く磁石をつくった。私たちの部屋では新しく、うまく働くので、新しい・役に立つの二つに合う。有名にはならないし、なる必要もない。」',
        refs: ['J. P. Guilford (1950), Creativity, American Psychologist 5(9)', 'M. A. Runco and G. J. Jaeger (2012), The Standard Definition of Creativity, Creativity Research Journal 24(1)', 'J. C. Kaufman and R. A. Beghetto (2009), Beyond Big and Little: The Four C Model of Creativity, Review of General Psychology 13(1)'] },
      ...RD(src('Edward Young, Conjectures on Original Composition (1759), from the beginning through the advice "Know thyself" and "Reverence thyself"', 'エドワード・ヤング『独創的な作品についての推測』（1759年）のはじめから、「汝自身を知れ」「汝自身を敬え」の助言まで', 'https://en.wikisource.org/wiki/Conjectures_on_Original_Composition_(1759,_1st_edition)', 62,
          'Copy Young’s image of an original as a plant. What are his "two kinds" of imitation? Why does he think we are "born Originals" but "die Copies"? Do you agree that originality comes from inside the author?',
          'ヤングの、独創的な作品を植物にたとえる所を書きうつす。彼の言う二つの「模倣」とは？ なぜ人は「生まれたときは独創的」なのに「写しとして死ぬ」と考える？ 独創性は作者の内から来るという考えに賛成する？'),
        src('United States Code, Title 35, §101 "Inventions patentable"', '米国法典 第35編 第101条「特許をとれる発明」', 'https://www.law.cornell.edu/uscode/text/35/101', 3,
          'Copy the one sentence of §101. Which words match the standard definition of creativity?',
          '第101条の一文を書きうつす。どの言葉が創造性の標準の定義に合う？'),
        src('United States Code, Title 35, §103 "Conditions for patentability; non-obvious subject matter"', '米国法典 第35編 第103条「特許の条件：明らかでないこと」', 'https://www.law.cornell.edu/uscode/text/35/103', 3,
          'Who is the imagined judge of "obvious"? How is this test like originality in creativity research?',
          '「明らか」かどうかを決める想定の人はだれ？ この物差しは創造性の研究の独創性とどう似ている？'),
        tb('su', '7.2', 'Creative Thinking', '7-2-creative-thinking', 22,
          'How does the section define creative thinking? Which exercises does it suggest, and which would fit your own life?',
          'この節は創造的な考え方をどう定義する？ どんな練習をすすめ、どれが自分の暮らしに合う？')),
      px: [['What two tests does the standard definition use?', 'New and useful (or meaningful).', 'Two words.'],
        ['What is mini-c creativity?', 'A personal discovery that is new to the person, such as a child’s first block bridge.', 'New to me.'],
        ['What is Pro-c creativity?', 'Creative work of skilled professionals, such as a designer or engineer.', 'Experts.'],
        ['What did Edward Young mean by "we die Copies"?', 'People are born different but lose their originality by imitating others.', 'Born Originals.'],
        ['What does US patent law add beyond "new and useful"?', 'The invention must not be obvious to a person of ordinary skill.', 'Section 103.'],
        ['Write a short paragraph: describe one little-c act of yours and show how it is new and useful.', 'Example: "I made a magnet rota for rubbish duty: new for our flat, and it works."', 'Both tests.']],
      pxj: [['標準の定義は、どの二つの物差しを使う？', '新しいこと、役に立つ（または意味がある）こと。', '二つの言葉。'],
        ['ミニcの創造性とは？', 'その人にとって新しい自分だけの発見。子どもの最初の積み木の橋など。', '自分にとって新しい。'],
        ['プロcの創造性とは？', 'デザイナーや技術者など、腕のある専門家の創造的な仕事。', '専門家。'],
        ['エドワード・ヤングの「写しとして死ぬ」とは？', '人はちがって生まれるのに、他人をまねて独創性を失うということ。', '生まれは独創的。'],
        ['米国の特許法は「新しくて役に立つ」に何を加える？', 'ふつうの腕前の人に明らかでないこと。', '第103条。'],
        ['短い段落で書く：自分のリトルcを一つえがき、どう新しく役に立つかを示す。', '例：「ゴミ出しの当番の磁石をつくった：私たちの部屋では新しく、うまく働く。」', '二つの物差し。']]
    },
    las270u2: {
      w: ['Convergent thinking moves toward the single best answer, as in most test questions. Divergent thinking moves outward to many possible answers. Guilford argued in 1950 that intelligence tests measured only the first, so creativity research needed new tasks such as the unusual uses test.',
        'Originality is scored by comparing answers across people: an answer that few others gave is original. That is different from fluency (how many ideas) and flexibility (how many kinds of ideas).',
        'The first answers to come to mind are the most familiar ones, shared by many people. Researchers call the later rise in originality the "serial order effect". A 2020 meta-analysis found that longer time limits raised originality scores but not fluency or flexibility, which fits this pattern.',
        null,
        'A long list of ideas is only raw material. Creative work also needs convergent steps: choosing the promising ideas, testing them and developing them. Divergent thinking is a useful first step because you cannot choose a great idea if you only ever produce one.'],
      wj: ['収束的思考は、多くのテストの問いのように、ただ一つの最良の答えへ向かう。発散的思考は、多くのありうる答えへ外に広がる。ギルフォードは1950年に、知能テストは前者しか測っていないので、創造性の研究には「変わった使い道テスト」のような新しい課題が要ると論じた。',
        '独創性は、人々の答えをくらべて点をつける：ほかの人がほとんど出さなかった答えが独創的。いくつ考えたか（流暢性）や、何種類考えたか（柔軟性）とはちがう。',
        '最初に浮かぶ答えはいちばんおなじみで、多くの人が同じものを出す。研究者は、あとほど独創性が上がることを「順番の効果」とよぶ。2020年のメタ分析は、長い制限時間は独創性の点を上げたが、流暢性や柔軟性は上げなかったと見つけた。これはこのパターンに合う。',
        null,
        'アイデアの長いリストは材料にすぎない。創造的な仕事には収束の段階も要る：見こみのあるアイデアをえらび、試し、育てること。発散的思考が役に立つ最初の一歩なのは、アイデアを一つしか出さないなら、すばらしいものをえらべないから。'],
      r: {
        3: ['Your answers in a two-minute unusual uses test for a brick are: build a wall, build a house, build a garden path, build a barbecue, a doorstop, and a weight for exercise. How would a researcher score your flexibility?',
          'Low to moderate: six ideas but only three categories (building, holding things in place, exercise)',
          ['Very high, because there are six ideas', 'Very high, because a brick is hard to use', 'It cannot be scored, because the list has no drawings'],
          'Flexibility counts the different categories, not the number of ideas. Four of the six answers are in the same category, building. Fluency here is six; flexibility is only three. A more flexible list would jump to other categories, such as art, music, cooking or science.']
      },
      rj: {
        3: ['2分間のレンガの変わった使い道テストで、あなたの答えは：塀をつくる、家をつくる、庭の小道をつくる、バーベキュー台をつくる、ドアストッパー、運動のおもり。研究者はあなたの柔軟性をどう点をつける？',
          '低めから中くらい：アイデアは6つだが、種類は三つ（建てる・物をおさえる・運動）だけ',
          ['アイデアが6つあるので、とても高い', 'レンガは使いにくいので、とても高い', 'リストに絵がないので、点をつけられない'],
          '柔軟性は、アイデアの数ではなく、ちがう種類の数を数える。6つのうち4つは「建てる」という同じ種類。ここで流暢性は6、柔軟性は3だけ。もっと柔軟なリストなら、芸術・音楽・料理・科学など、ほかの種類へとぶ。']
      },
      x: [['In Francis Galton’s experiment (1883) with 75 words gone over four times, what surprised him?',
          'Many of his associations repeated exactly, so his mind seemed to travel in "very deep ruts"',
          ['He could not form any associations at all', 'Every association was completely different each time', 'His associations all came from the previous week'],
          'Galton recorded 505 associations, of which only 289 were different, and about a quarter of the words gave the same association in all four trials. He concluded that "the roadways of our minds are worn into very deep ruts", which is why original ideas take effort.'],
        ['According to the meta-analysis by Said-Metwaly and colleagues (2020), what did longer time limits improve in divergent thinking tasks?',
          'Originality scores, with no significant difference in fluency or flexibility',
          ['Only the number of ideas', 'Nothing at all', 'Only the speed of the first answer'],
          'Across 12 studies, long time limits raised originality. The authors connect this to the serial order effect: common answers come first, and more original ones appear as people keep going.']],
      xj: [['フランシス・ゴルトンの実験（1883年）で、75の言葉を4回くり返したとき、彼は何におどろいた？',
          '多くの連想がまったく同じにくり返され、心が「とても深いわだち」を通っているように見えたこと',
          ['連想がまったくできなかった', '連想が毎回すべてちがった', '連想はみな前の週から来ていた'],
          'ゴルトンは505の連想を記録したが、ちがうものは289だけで、約4分の1の言葉は4回とも同じ連想を生んだ。彼は「私たちの心の道はとても深いわだちになっている」とまとめた。だから独創的なアイデアには努力が要る。'],
        ['サイード＝メトワリたちのメタ分析（2020年）によると、発散的思考の課題で長い制限時間は何を高めた？',
          '独創性の点。流暢性と柔軟性には意味のあるちがいはなかった',
          ['アイデアの数だけ', '何も高めなかった', '最初の答えの速さだけ'],
          '12の研究で、長い制限時間は独創性を上げた。著者たちはこれを順番の効果に結びつける：よくある答えが先に来て、つづけるほど独創的な答えが出てくる。']],
      f: { tm: 'Example: "Paper clip, 3 minutes: hold papers, bookmark, reset a phone, hang a picture, clean a keyboard, zip pull, fishing hook, tiny sculpture, lock pick (only my own lock!), a sundial pointer, a necklace link, a plant support, a musical note on a glass, a hook for a curtain test... My circled ideas after the first ten were the sculpture, the sundial and the glass music. They came later, as the serial order effect predicts."',
        tmj: '例：「クリップ、3分：紙をとめる、しおり、電話のリセット、絵をかける、キーボードのそうじ、ファスナーの引き手、つり針、小さな彫刻、鍵あけ（自分の鍵だけ！）、日時計の針、ネックレスの輪、植物の支え、グラスで音を出す、カーテンの試しのフック…。最初の10個のあとで丸をつけたのは、彫刻・日時計・グラスの音楽。順番の効果のとおり、あとから来た。」',
        refs: ['J. P. Guilford (1967), The Nature of Human Intelligence, McGraw-Hill', 'E. P. Torrance (1974), Torrance Tests of Creative Thinking, Scholastic Testing Service', 'K. H. Kim (2011), The Creativity Crisis: The Decrease in Creative Thinking Scores on the Torrance Tests of Creative Thinking, Creativity Research Journal 23(4)'] },
      ...RD(src('Francis Galton, Inquiries into Human Faculty and Its Development (1883), "Psychometric Experiments"', 'フランシス・ゴルトン『人間の能力とその発達の研究』（1883年）の「心理測定の実験」', GB(11562), 43,
          'How did Galton run his experiment on himself? Copy his sentence about the "very deep ruts". What share of his associations came from boyhood? What does this suggest about where original ideas must come from?',
          'ゴルトンは自分にどう実験をした？「とても深いわだち」の文を書きうつす。連想のどれだけが少年時代から来ていた？ 独創的なアイデアがどこから来なければならないかについて、これは何を示す？'),
        src('S. Said-Metwaly, B. Fernández-Castilla, E. Kyndt and W. Van den Noortgate, "Testing Conditions and Creative Performance: Meta-Analyses of the Impact of Time Limits and Instructions" (author version; Psychology of Aesthetics, Creativity, and the Arts, 2020), the abstract, the introduction and the discussion', 'S・サイード＝メトワリほか「テストの条件と創造的な成績：制限時間と教示の影響のメタ分析」（著者版、2020年）の要旨・はじめに・考察', 'https://repository.uantwerpen.be/docman/irua/882e84/163063.pdf', 38,
          'What is the difference between fluency, flexibility and originality? What did longer time limits and "be creative" instructions change? How do the authors explain the serial order effect?',
          '流暢性・柔軟性・独創性のちがいは？ 長い制限時間と「創造的に」という教示は何を変えた？ 著者たちは順番の効果をどう説明する？'),
        tb('su', '7.1', 'What Thinking Means', '7-1-what-thinking-means', 4,
          'What kinds of thinking does the section name? Which of them is closest to divergent thinking, and which to convergent thinking?',
          'この節はどんな種類の考え方をあげる？ どれが発散的思考に、どれが収束的思考に近い？'),
        qp('su', 7, 'rt', 'Answer the chapter’s self-check, then note which kind of thinking you use least and plan one way to practise it.', '章の自己チェックに答え、いちばん使わない考え方を書き、それを練習する方法を一つ決める。'),
        tb('su', '7.4', 'Critical Thinking', '7-4-critical-thinking', 12,
          'How does the section define critical thinking? After you have generated many ideas, which of its steps would you use to judge them?',
          'この節は批判的思考をどう定める？ たくさんの考えを出したあと、それらを判断するのにどの手順を使う？')),
      px: [['What is divergent thinking?', 'Producing many different possible answers.', 'Outward.'],
        ['What is fluency in the unusual uses test?', 'The number of ideas.', 'Count them.'],
        ['What is the serial order effect?', 'More original answers tend to come later in a list.', 'Later is rarer.'],
        ['What did Galton find about his own associations?', 'Many repeated exactly; the mind travels in deep ruts.', '505 vs 289.'],
        ['Why is divergent thinking not enough?', 'Ideas must also be selected and developed.', 'Choose and build.'],
        ['Write a short paragraph: list uses for a spoon for 3 minutes, then report your fluency, flexibility and the position of your most original idea.', 'Example: "14 ideas, 5 categories; my most original, a tiny catapult, was number 12."', 'Count and sort.']],
      pxj: [['発散的思考とは？', '多くのちがうありうる答えを出すこと。', '外へ。'],
        ['変わった使い道テストの流暢性とは？', 'アイデアの数。', '数える。'],
        ['順番の効果とは？', 'より独創的な答えはリストのあとのほうに出やすい。', 'あとほどめずらしい。'],
        ['ゴルトンは自分の連想について何を見つけた？', '多くがそのままくり返された。心は深いわだちを通る。', '505と289。'],
        ['発散的思考だけでは足りないのはなぜ？', 'アイデアをえらび、育てることも要るから。', 'えらぶ・育てる。'],
        ['短い段落で書く：スプーンの使い道を3分あげ、流暢性・柔軟性と、いちばん独創的なアイデアの順番を報告する。', '例：「14個、5種類。いちばん独創的な小さな投石機は12番目だった。」', '数えて分ける。']]
    },
    las270u3: {
      w: ['The box stops being a container and becomes a shelf: empty it, pin it to the wall with a tack, and stand the candle in it. All the parts were on the table from the start; the difficulty is seeing one of them in a new role.',
        'Duncker named the effect in 1945. Once an object has a known function, that function tends to "fix" how we see it. Wolfgang Köhler had noticed something similar with chimpanzees on Tenerife: a box with another ape lying on it was treated as a seat, not as a tool, until the ape got off.',
        'With the tacks outside, the box is no longer "full of tacks", so its role as a container is weaker and its shape as a possible shelf is easier to see. A small change in how the materials are presented changed how many people solved the problem.',
        'Most people look at the box and see "the thing that holds the tacks". That label hides its other properties: it is flat, light, stiff and can be pinned. The failure is not a lack of intelligence but a lack of re-description.',
        null],
      wj: ['箱は入れ物であることをやめ、棚になる：空にし、画びょうで壁にとめ、ろうそくを中に立てる。部品はみな最初から机の上にあった。むずかしいのは、その一つを新しい役で見ること。',
        'ドゥンカーは1945年にこの効果に名をつけた。物の決まった働きを知ると、その働きが物の見え方を「固定」しがちになる。ヴォルフガング・ケーラーはテネリフェ島のチンパンジーで似たことに気づいていた：別のサルが上に寝ている箱は、そのサルがおりるまで、道具ではなく座る所としてあつかわれた。',
        '画びょうが外にあると、箱はもう「画びょうでいっぱい」ではないので、入れ物としての役が弱まり、棚になりうる形が見えやすくなる。材料の見せ方を少し変えただけで、解ける人の数が変わった。',
        '多くの人は箱を見て「画びょうを入れる物」と見る。そのラベルが、ほかの性質をかくす：平らで、軽く、かたく、画びょうでとめられる。失敗は頭のよさが足りないのではなく、言いかえが足りないこと。',
        null],
      r: {
        4: ['Suppose a camping group needs a way to keep a phone dry in the rain, and the only objects available are a plastic bottle, a sock, a tent peg and a roll of tape. Which approach is most likely to break functional fixedness?',
          'Describe each object by its parts and materials (for example, "a clear waterproof tube with a screw cap") and ask what else each could do',
          ['List each object’s normal use and reject anything that does not match it', 'Wait until someone buys a waterproof phone case', 'Ask only the person who knows the most about phones'],
          'Re-describing an object by its parts and materials loosens the link between the object and its usual name and function. "A plastic bottle" is for drinks; "a clear waterproof tube with a cap" can hold a phone. This generic-parts approach is one of the most reliable ways to see new uses.']
      },
      rj: {
        4: ['キャンプの一行が、雨の中で電話をぬらさない方法を必要としていて、使える物はペットボトル・くつ下・テントのくい・テープだけだとする。機能的固着をやぶるのにいちばん役立ちそうなのは？',
          'それぞれの物を部品と材料で言いかえ（たとえば「ねじぶたのある、すきとおった水を通さない筒」）、ほかに何ができるかを問う',
          ['それぞれのふつうの使い道を書き、それに合わないものはすべて捨てる', 'だれかが防水の電話ケースを買うまで待つ', '電話にいちばんくわしい人だけに聞く'],
          '物を部品と材料で言いかえると、物とそのふつうの名前・働きの結びつきがゆるむ。「ペットボトル」は飲み物用だが、「ふたのある、すきとおった水を通さない筒」なら電話を入れられる。この「部品で言いかえる」方法は、新しい使い道を見るもっとも確かな方法の一つ。']
      },
      x: [['In Köhler’s experiments (published in English in 1925), how did the chimpanzee Sultan finally join two short sticks into one long one?',
          'After an hour of failed attempts, he joined them while playing with them, then at once used the longer stick to reach the fruit',
          ['A keeper showed him how to do it many times', 'He broke a branch from a tree instead', 'He never managed to join them'],
          'Köhler reports that the joining first happened in play, without looking at the goal, and that Sultan then immediately used and repeated it, rejoining the sticks whenever they slipped apart. The solution came after a period away from direct effort.'],
        ['In Köhler’s Chapter VI, why did the chimpanzee Chica not use a box as a tool while another ape, Tercera, was lying on it?',
          'While Tercera lay on it, the box was seen as a seat, not as an implement',
          ['The box was too heavy for any chimpanzee', 'Chica did not want the fruit', 'Köhler had forbidden her to touch it'],
          'Köhler writes that only when the box was freed of Tercera was it "recognized as an implement". The same object looked different depending on its current role, an early observation of what Duncker later called functional fixedness.']],
      xj: [['ケーラーの実験（英訳1925年）で、チンパンジーのスルタンは最後にどうやって短い棒2本を1本の長い棒にした？',
          '1時間うまくいかなかったあと、棒で遊んでいるうちにつなぎ、すぐに長い棒で果物をとった',
          ['飼育係が何度もやり方を見せた', 'かわりに木の枝を折った', 'つなぐことはできなかった'],
          'ケーラーは、つなぐことは最初、目標を見ずに遊びの中で起き、スルタンはすぐにそれを使い、くり返し、棒がはずれるたびにつなぎなおしたと報告する。答えは、直接の努力からはなれた間のあとに来た。'],
        ['ケーラーの第6章で、別のサルのテルセラが上に寝ているあいだ、チカが箱を道具に使わなかったのはなぜ？',
          'テルセラが寝ているあいだ、箱は道具ではなく座る所として見えていたから',
          ['箱はどのチンパンジーにも重すぎた', 'チカは果物をほしくなかった', 'ケーラーがさわることを禁じた'],
          'ケーラーは、箱がテルセラからはなれたときにはじめて「道具として認められた」と書く。同じ物が、いまの役によってちがって見えた。のちにドゥンカーが機能的固着とよんだものの早い観察。']],
      f: { tm: 'Example: "Object: my mug. Parts and materials: a heavy ceramic cylinder, open at the top, with a curved handle and a flat glazed bottom. New uses: (1) a paperweight that keeps notes in place by the window; (2) a cutter: press the rim into dough to make round biscuits; (3) the handle as a hook to hang a key ring on a nail. None of these came to mind while I called it ‘a mug’."',
        tmj: '例：「物：私のマグカップ。部品と材料：上があいた重い陶器の筒で、曲がった取っ手と、つるつるの平らな底がある。新しい使い道：(1) 窓ぎわでメモをおさえる文鎮、(2) ふちを生地におしつけて丸いビスケットをぬく型、(3) 取っ手をくぎにかけ、鍵の輪をつるすフック。『マグカップ』とよんでいるあいだは、どれも浮かばなかった。」',
        refs: ['K. Duncker (1945), On Problem-Solving, Psychological Monographs 58(5)', 'S. Glucksberg and R. W. Weisberg (1966), Verbal Behavior and Problem Solving: Some Effects of Labeling in a Functional Fixedness Problem, Journal of Experimental Psychology 71(5)', 'T. McCaffrey (2012), Innovation Relies on the Obscure: A Key to Overcoming the Classic Problem of Functional Fixedness, Psychological Science 23(3)'] },
      ...RD(src('Wolfgang Köhler, The Mentality of Apes (trans. Ella Winter, 1925), pp. 125–131 (Sultan joins two sticks) and Chapter VI "Detours with Intermediate Objectives"', 'ヴォルフガング・ケーラー『類人猿の知恵試験』（英訳1925年）の125〜131ページ（スルタンが2本の棒をつなぐ）と第6章「途中の目標を通る回り道」', 'https://archive.org/details/in.ernet.dli.2015.187610', 55,
          'Describe Sultan’s "good errors" and how the solution finally appeared. Copy Köhler’s sentence about the box that is a "seat" rather than an implement. Which of these observations fit Duncker’s idea of functional fixedness, and which fit insight?',
          'スルタンの「よい誤り」と、答えが最後にどう現れたかをえがく。箱が道具ではなく「座る所」だというケーラーの文を書きうつす。どの観察がドゥンカーの機能的固着に合い、どれがひらめきに合う？'),
        tb('mk', '10.1', 'New Products from a Customer’s Perspective', '10-1-new-products-from-a-customers-perspective', 16,
          'What kinds of "new" products does the section describe? Find one that is mainly an old object used in a new way, and explain what had to be seen differently.',
          'この節はどんな種類の「新しい」製品をえがく？ おもに古い物を新しい使い方にしたものを一つ見つけ、何をちがって見る必要があったか説明する。'),
        qp('mk', 10, 'ce', 'Answer two critical thinking exercises, then list three new uses for one product you own by describing it only by its parts and materials.', '批判的に考える練習を二つ答え、持っている製品を一つ、部品と材料だけで言いかえて、新しい使い道を三つあげる。'),
        src('Wolfgang Köhler, The Mentality of Apes (English trans. 1925), Chapter VII "Chance and Imitation", pp. 185–200', 'ヴォルフガング・ケーラー『類人猿の知恵試験』（英訳1925年）第7章「偶然とまね」185〜200ページ', 'https://archive.org/details/in.ernet.dli.2015.187610', 42,
          'What objection does Köhler answer in this chapter? How does he tell a "genuine" solution from one put together by chance? Copy his description of the "smooth, continuous course" of a genuine solution.',
          'ケーラーはこの章でどんな反論に答える？ 「本当の」解決と、偶然に組み合わさった解決を、どう見分ける？ 本当の解決の「なめらかで切れ目のない流れ」についての記述を書きうつす。')),
      px: [['What is the solution to the candle problem?', 'Empty the box, pin it to the wall as a shelf, and stand the candle in it.', 'Box as shelf.'],
        ['What is functional fixedness?', 'Difficulty seeing other uses for an object once we know its usual purpose.', 'Fixed by function.'],
        ['Why did placing the tacks outside the box help?', 'The box no longer looked like a container, so it was easier to see as a shelf.', 'Empty box.'],
        ['How did Sultan first join the two sticks?', 'While playing with them, after an hour of failed attempts.', 'In play.'],
        ['Name one way to break functional fixedness.', 'Describe objects by their parts and materials instead of their names.', 'Generic parts.'],
        ['Write a short paragraph: describe one object by its parts and materials and list three new uses.', 'Example: "A mug is a heavy ceramic cylinder with a handle: a paperweight, a biscuit cutter, a key hook."', 'Re-describe.']],
      pxj: [['ろうそく問題の答えは？', '箱を空にし、棚として壁にとめ、ろうそくを中に立てる。', '箱を棚に。'],
        ['機能的固着とは？', '物のふつうの目的を知ると、ほかの使い道が見えにくくなること。', '働きに固定。'],
        ['画びょうを箱の外に置くと、なぜ助けになった？', '箱が入れ物に見えなくなり、棚として見やすくなったから。', '空の箱。'],
        ['スルタンは最初どうやって2本の棒をつないだ？', '1時間うまくいかなかったあと、遊んでいるうちに。', '遊びの中で。'],
        ['機能的固着をやぶる方法を一つあげる。', '物を名前ではなく部品と材料で言いかえる。', '部品で。'],
        ['短い段落で書く：物を一つ部品と材料で言いかえ、新しい使い道を三つあげる。', '例：「マグカップは取っ手のある重い陶器の筒：文鎮、ビスケットの型、鍵のフック。」', '言いかえる。']]
    },
    las270u4: {
      w: ['Wallas took the first three stages from the physicist Hermann Helmholtz, who said that after investigating a problem "in all directions", happy ideas came to him unexpectedly, never at his working table, and "particularly readily during the slow ascent of wooded hills on a sunny day". Wallas added Verification as the fourth stage.',
        'During incubation we do not work on the problem on purpose. Galton imagined a "presence-chamber" of full consciousness with an "antechamber" of related ideas just outside it; work in the background may bring the right idea forward. The stages are a simplification, but reviews find that breaks often help.',
        'Mind-wandering during an undemanding task seems to let loosely related ideas meet. People who rested quietly or did a demanding task did not gain as much, so the type of break mattered, not just the time away.',
        'Illumination is not proof. Wallas insists on a fourth stage, Verification, in which the idea is tested and worked out; Poincaré himself checked his result at leisure after the bus trip. A feeling of certainty can be wrong.',
        null],
      wj: ['ウォーラスは最初の三つの段階を物理学者ヘルムホルツからとった。ヘルムホルツは、問題を「あらゆる方向から」調べたあと、よい考えは思いがけず来て、仕事の机では決して来ず、「晴れた日に木の多い丘をゆっくり登っているときに特によく」来たと言った。ウォーラスは四つめの段階に検証を加えた。',
        'あたためのあいだ、私たちは問題にわざと取り組まない。ゴルトンは、意識がはっきりした「謁見の間」と、そのすぐ外の関係する考えの「控えの間」を思いえがいた。うしろでの働きが、合う考えを前に運ぶのかもしれない。段階は単純化だが、まとめの研究は、休みがしばしば役立つと見つけている。',
        '頭を使わない作業のあいだの心のさまよいは、ゆるく関係する考えを出会わせるらしい。静かに休んだ人や、むずかしい作業をした人は、それほど伸びなかった。だから大事なのは、はなれた時間だけでなく、休みの種類だった。',
        'ひらめきは証明ではない。ウォーラスは、考えを試し、仕上げる四つめの段階、検証を強く求める。ポアンカレ自身も、バスのあと、ゆっくり結果を確かめた。確かだという感じはまちがうことがある。',
        null],
      r: {
        4: ['Imagine you have three tasks this afternoon: adding up receipts, memorising the dates for a history quiz, and finding a name for a new student club that you have been thinking about all week. You can take a 20-minute walk at some point. For which task is stepping away most likely to help?',
          'Finding the club name, because it needs a new idea and you have already prepared',
          ['Adding up the receipts, because arithmetic needs rest', 'Memorising dates, because walking stores facts', 'None of them, because breaks never help thinking'],
          'Reviews of incubation studies find that breaks help most with problems that need new ideas and that the person has already worked on. Simple calculation or memorising one known answer gains little, because there is no stuck idea to loosen.']
      },
      rj: {
        4: ['今日の午後、三つの仕事があるとする：レシートを足す、歴史の小テストのために年号を覚える、一週間考えてきた新しい学生サークルの名前を見つける。どこかで20分散歩できる。はなれることがいちばん役立ちそうなのはどの仕事？',
          'サークルの名前さがし。新しいアイデアが要り、もう準備してあるから',
          ['レシートの足し算。計算には休みが要るから', '年号の暗記。歩くと事実がたまるから', 'どれでもない。休みは考えに決して役立たないから'],
          'あたための研究のまとめは、休みがいちばん役立つのは、新しいアイデアが要り、その人がすでに取り組んだ問題だと見つけている。簡単な計算や、決まった答えを一つ覚えることは、ほどくべき行きづまりがないので、あまり伸びない。']
      },
      x: [['According to Graham Wallas (1926), from whom did he take the first three stages of thought, and what did that person say about where ideas came?',
          'From Hermann Helmholtz, who said ideas came after full investigation, not at his desk, but often while slowly climbing wooded hills on a sunny day',
          ['From Charles Darwin, who said ideas came only in his laboratory', 'From Thomas Edison, who said ideas came from working nonstop', 'From Plato, who said ideas came from the gods during sleep'],
          'Helmholtz spoke at his seventieth-birthday celebration. Wallas named the three phases Preparation, Incubation and Illumination, and added Verification, which Helmholtz had not mentioned.'],
        ['In "Antechamber of Consciousness" (1883), how does Francis Galton picture the mind?',
          'As a presence-chamber where a few ideas are in full consciousness, and an antechamber of related ideas just beyond it',
          ['As an empty room that fills only when we read', 'As a library where every idea has a fixed shelf', 'As a machine that never stops counting'],
          'Galton thought that good thinking needs "a large attendance in the antechamber" of ideas that are germane to the topic. Preparation fills the antechamber; incubation may let the right idea be called forward.']],
      xj: [['グレアム・ウォーラス（1926年）は、考えの最初の三つの段階をだれからとり、その人は考えがどこで来ると言った？',
          'ヘルマン・ヘルムホルツから。考えは十分調べたあと、机ではなく、晴れた日に木の多い丘をゆっくり登っているときによく来たと言った',
          ['チャールズ・ダーウィンから。考えは実験室でだけ来たと言った', 'トマス・エジソンから。考えは休まず働くことから来たと言った', 'プラトンから。考えはねむっているあいだに神々から来ると言った'],
          'ヘルムホルツは70歳の誕生日の祝いで話した。ウォーラスは三つの段階を準備・あたため・ひらめきと名づけ、ヘルムホルツが言わなかった検証を加えた。'],
        ['「意識の控えの間」（1883年）で、フランシス・ゴルトンは心をどう思いえがく？',
          'いくつかの考えがはっきり意識される謁見の間と、そのすぐ外の関係する考えが集まる控えの間として',
          ['本を読むときだけいっぱいになる空の部屋として', 'どの考えにも決まった棚がある図書館として', '決して数えるのをやめない機械として'],
          'ゴルトンは、よく考えるには、話題に関係する考えが「控えの間にたくさん集まっている」ことが要ると考えた。準備は控えの間をみたし、あたためは合う考えをよび出させるのかもしれない。']],
      f: { tm: 'Example: "I was stuck on the opening line of my essay for 40 minutes. I wrote the problem on a card (‘how to begin with something the reader already feels’), then washed the dishes for 15 minutes without looking at it. Halfway through, the image of a crowded morning train came to me as an opening. Back at my desk I checked it against my argument and kept it, with small changes."',
        tmj: '例：「作文の最初の一行で40分つまっていた。問題をカードに書き（『読む人がもう感じていることから始めるには』）、見ないで15分皿を洗った。とちゅうで、こんだ朝の電車の場面が書き出しとして浮かんだ。机にもどって主張と合うか確かめ、少し直して使った。」',
        refs: ['U. N. Sio and T. C. Ormerod (2009), Does Incubation Enhance Problem Solving? A Meta-Analytic Review, Psychological Bulletin 135(1)', 'B. Baird and others (2012), Inspired by Distraction: Mind Wandering Facilitates Creative Incubation, Psychological Science 23(10)', 'H. Poincaré (1908), Science et méthode, Flammarion'] },
      ...RD(src('Graham Wallas, The Art of Thought (1926), Chapter IV "Stages of Control"', 'グレアム・ウォーラス『思考の技術』（1926年）第4章「コントロールの段階」', 'https://archive.org/details/theartofthought', 68,
          'Copy Helmholtz’s description of where his ideas came. Define each of Wallas’s four stages in your own words. Which stages can we control on purpose, according to Wallas, and how?',
          'ヘルムホルツの、考えがどこで来たかの説明を書きうつす。ウォーラスの四つの段階を自分の言葉で定義する。ウォーラスによると、どの段階をわざとコントロールでき、どうやって？'),
        src('Francis Galton, Inquiries into Human Faculty and Its Development (1883), "Antechamber of Consciousness"', 'フランシス・ゴルトン『人間の能力とその発達の研究』（1883年）の「意識の控えの間」', GB(11562), 10,
          'Copy Galton’s image of the presence-chamber and the antechamber. What three things does he say good thinking depends on?',
          'ゴルトンの謁見の間と控えの間のたとえを書きうつす。よい考えは何によると言う？ 三つあげる。'),
        tb('ps', '4.1', 'What Is Consciousness?', '4-1-what-is-consciousness', 14,
          'How does the section describe levels of awareness? Where might incubation happen in this picture?',
          'この節は気づきの段階をどうえがく？ この見方で、あたためはどこで起きうる？'),
        qp('ps', 4, 'ct', 'Answer two critical thinking questions, then design a one-week test of whether short walks help you with a stuck problem.', '批判的に考える問いを二つ答え、短い散歩が行きづまった問題に役立つかを確かめる一週間の試し方を考える。')),
      px: [['What are Wallas’s four stages?', 'Preparation, incubation, illumination, verification.', 'P-I-I-V.'],
        ['What did Helmholtz say about where ideas came?', 'Not at his desk, but often while slowly climbing wooded hills on a sunny day.', 'A walk.'],
        ['What kind of break helped in the 2012 experiment?', 'An easy, boring task that let the mind wander.', 'Wander.'],
        ['What is Galton’s antechamber?', 'A place of related ideas just beyond full consciousness.', 'Next room.'],
        ['Why is verification needed?', 'A sudden idea can feel certain but still be wrong.', 'Check.'],
        ['Write a short paragraph: describe a time an idea came after a break, and what preparation came before it.', 'Example: "After 40 minutes stuck, a dish-washing break brought my essay opening."', 'Prepare, then step away.']],
      pxj: [['ウォーラスの四つの段階は？', '準備・あたため・ひらめき・検証。', '準・あ・ひ・検。'],
        ['ヘルムホルツは考えがどこで来ると言った？', '机ではなく、晴れた日に木の多い丘をゆっくり登っているときによく。', '散歩。'],
        ['2012年の実験で、どんな休みが役立った？', '心がさまようような、簡単でたいくつな作業。', 'さまよう。'],
        ['ゴルトンの控えの間とは？', 'はっきりした意識のすぐ外にある、関係する考えの場所。', 'となりの部屋。'],
        ['検証が要るのはなぜ？', '急な考えは確かに感じても、まちがっていることがあるから。', '確かめる。'],
        ['短い段落で書く：休みのあとに考えが来たときと、その前の準備をえがく。', '例：「40分つまったあと、皿洗いの休みで作文の書き出しが来た。」', '準備して、はなれる。']]
    },
    las270u5: {
      w: ['Dr. Seuss won his publisher’s 50-dollar bet by writing Green Eggs and Ham with only 50 different words. The tight word limit forced repetition and rhythm, which became the book’s charm.',
        'A rule closes the most obvious route and forces a search for others. Acar, Tarakci and van Knippenberg (2019) describe a cognitive route (constraints push people to recombine what they have in new ways) and a motivational route (a moderate limit frames the task as a challenge).',
        null,
        'With no limits, the first ideas that come are the most familiar ones, and nothing pushes us past them. Too many options can also feel overwhelming, so people fall back on what they already know.',
        'The haiku, or hokku, has 17 sounds in lines of 5, 7 and 5. The poet Yone Noguchi (1914) called hokku "the tiniest poems of the world" and argued that their power comes from suggestion: the reader feels a mood in the space left by the few words.'],
      wj: ['ドクター・スースは、たった50のちがう言葉で『緑の卵とハム』を書き、出版社との50ドルのかけに勝った。きびしい言葉の制限がくり返しとリズムを生み、それが本の魅力になった。',
        '決まりは、いちばん当たり前の道をふさぎ、ほかの道をさがさせる。アジャール、タラクチ、ファン・クニッペンベルフ（2019年）は、考え方の道（制約は、あるものを新しく組みかえるよう人をうながす）と、やる気の道（ほどよい制限は課題を挑戦に見せる）をえがく。',
        null,
        '制限がないと、最初に浮かぶのはいちばんおなじみの考えで、その先へおす力がない。選択肢が多すぎると圧倒され、人はすでに知っているものにもどる。',
        '俳句（発句）は5・7・5の17音。詩人の野口米次郎（1914年）は発句を「世界でいちばん小さな詩」とよび、その力は暗示から来ると論じた：読む人は、少ない言葉が残した余白に気分を感じる。'],
      r: {
        2: ['Suppose a teacher sets a poster project and can choose among three versions: (A) "Make any poster you like", (B) "Use only three colours, one image and no more than ten words", or (C) a list of 25 detailed rules about fonts, sizes, positions and wording. Based on the inverted-U pattern, which version is most likely to produce the most creative posters?',
          'Version B, a moderate number of constraints',
          ['Version A, because total freedom always helps', 'Version C, because more rules always help', 'All three equally, because constraints have no effect'],
          'Reviews describe an inverted U: too few constraints let people fall back on the familiar, and too many remove the room to explore and harm the feeling of control. A few clear limits block the easy path while leaving space to search.']
      },
      rj: {
        2: ['先生がポスターの課題を出し、三つの形からえらべるとする：(A)「好きなポスターをつくる」、(B)「色は三つ、絵は一つ、言葉は十語まで」、(C) 字体・大きさ・位置・言葉について25の細かい決まり。逆U字のパターンによると、いちばん創造的なポスターが出そうなのはどれ？',
          'B。ほどよい数の制約',
          ['A。完全な自由はいつも役立つから', 'C。決まりは多いほどいつも役立つから', '三つとも同じ。制約には効果がないから'],
          'まとめの研究は逆U字をえがく：制約が少なすぎると人はおなじみのものにもどり、多すぎるとさがす余地がなくなり、自分で決めている感じもそこなう。少しのはっきりした制限が、楽な道をふさぎながら、さがす余地を残す。']
      },
      x: [['Acar, Tarakci and van Knippenberg (2019) sort constraints into three clusters. Which set is correct?',
          'Input constraints (limited resources), process constraints (rules about the steps) and output constraints (requirements for the result)',
          ['Easy, medium and hard constraints', 'Legal, moral and religious constraints', 'Past, present and future constraints'],
          'Input constraints are missing time, money, people or materials; process constraints fix the steps, such as brainstorming rules; output constraints say what the result must or must not contain or achieve. The authors argue that each works through different routes.'],
        ['How does Yone Noguchi (1914) explain the power of the 17-syllable hokku?',
          'By suggestion: a few words evoke a mood that the reader completes',
          ['By telling a complete story in detail', 'By using as many rare words as possible', 'By following Western rules of rhyme'],
          'Noguchi calls hokku "the tiniest poems of the world" and says their aim is the evocation of mood. The strict form leaves space, and the reader’s imagination fills it.']],
      xj: [['アジャール、タラクチ、ファン・クニッペンベルフ（2019年）は制約を三つのまとまりに分ける。正しいのはどれ？',
          '入力の制約（資源が限られる）、過程の制約（手順の決まり）、出力の制約（結果への求め）',
          ['やさしい・ふつう・むずかしい制約', '法・道徳・宗教の制約', '過去・現在・未来の制約'],
          '入力の制約は、時間・お金・人・材料が足りないこと。過程の制約は、ブレインストーミングの決まりのように手順を決める。出力の制約は、結果が何をふくむ（ふくまない）か、何を達成するかを決める。著者たちは、それぞれがちがう道を通ってはたらくと論じる。'],
        ['野口米次郎（1914年）は、17音の発句の力をどう説明する？',
          '暗示によって：少しの言葉が気分をよび起こし、読む人がそれを完成させる',
          ['一つの物語をくわしく語りきることで', 'めずらしい言葉をできるだけ多く使うことで', '西洋の韻の決まりにしたがうことで'],
          '野口は発句を「世界でいちばん小さな詩」とよび、そのねらいは気分をよび起こすことだと言う。きびしい形が余白を残し、読む人の想像がそれをうめる。']],
      f: { tm: 'Example: "My 3-line message using no word longer than 5 letters: ‘Rain all day. / Made tea, sat by the door. / Wish you were here, old pal.’ The limit made me drop ‘wonderful’ and ‘afternoon’, so I had to show the mood with small, plain words. It sounds warmer than my usual long messages."',
        tmj: '例：「5文字より長い言葉を使わない3行の便り：『Rain all day. / Made tea, sat by the door. / Wish you were here, old pal.』制限のせいで wonderful や afternoon を使えず、小さく簡単な言葉で気分を見せるしかなかった。いつもの長い便りより、あたたかく聞こえる。」',
        refs: ['C. M. Haught-Tromp (2017), The Green Eggs and Ham Hypothesis: How Constraints Facilitate Creativity, Psychology of Aesthetics, Creativity, and the Arts 11(1)', 'P. D. Stokes (2006), Creativity from Constraints: The Psychology of Breakthrough, Springer', 'O. A. Acar, M. Tarakci and D. van Knippenberg (2019), Creativity and Innovation Under Constraints: A Cross-Disciplinary Integrative Review, Journal of Management 45(1)'] },
      ...RD(src('O. A. Acar, M. Tarakci and D. van Knippenberg, "Creativity and Innovation Under Constraints: A Cross-Disciplinary Integrative Review" (accepted version; Journal of Management, 2019), from the abstract through "Underlying Mechanisms" and "The Effect of Constraints on Creativity and Innovation"', 'O・A・アジャール、M・タラクチ、D・ファン・クニッペンベルフ「制約のもとの創造性とイノベーション」（受理版、2019年）の要旨から「しくみ」と「制約の創造性への効果」まで', 'https://openaccess.city.ac.uk/id/eprint/20459/', 48,
          'Define input, process and output constraints with one example each from your own life. Through which routes can constraints help, and when do they start to hurt? Copy one sentence that supports the inverted U.',
          '入力・過程・出力の制約を、自分の暮らしの例を一つずつつけて定義する。制約はどの道を通って助け、いつ害になりはじめる？ 逆U字を支える文を一つ書きうつす。'),
        src('Yone Noguchi, The Spirit of Japanese Poetry (1914), Chapter II "The Japanese Hokku Poetry"', '野口米次郎『日本の詩の心』（1914年、英語）第2章「日本の発句」', 'https://archive.org/details/spiritofjapanese00noguuoft', 42,
          'What does Noguchi mean by "the tiniest poems of the world"? How can a strict 17-syllable form produce feeling rather than limit it? Choose one hokku he quotes and explain what is left unsaid.',
          '野口の言う「世界でいちばん小さな詩」とは？ きびしい17音の形は、どうやって気持ちをしばらずに生み出せる？ 彼が引く発句を一つえらび、何が言われずに残されているか説明する。'),
        tb('mk', '10.2', 'Stages of the New Product Development Process', '10-2-stages-of-the-new-product-development-process', 14,
          'Which stages set limits on a new product, such as budget, screening or technical tests? How could a team use those limits to push ideas further instead of only cutting them?',
          '予算・ふるい分け・技術の試験など、どの段階が新製品に制限をかける？ チームは、その制限を、アイデアをけずるだけでなく先へおすのにどう使える？')),
      px: [['How many different words did Dr. Seuss use in Green Eggs and Ham?', '50.', 'A bet.'],
        ['Why can constraints help creativity?', 'They block the most familiar path and push us to search further.', 'Close the easy road.'],
        ['What shape does the effect of constraints follow?', 'An inverted U: moderate constraints help most.', 'Not too few, not too many.'],
        ['What are input constraints?', 'Limits on resources such as time, money, people or materials.', 'What goes in.'],
        ['What did Noguchi call hokku?', '"The tiniest poems of the world."', '17 sounds.'],
        ['Write a short paragraph: add one rule to a task you are stuck on and describe what changed.', 'Example: "Limiting my slides to one picture each forced me to find the single strongest image."', 'One rule.']],
      pxj: [['ドクター・スースは『緑の卵とハム』でいくつのちがう言葉を使った？', '50。', 'かけ。'],
        ['制約が創造性を助けうるのはなぜ？', 'いちばんおなじみの道をふさぎ、先をさがさせるから。', '楽な道をとじる。'],
        ['制約の効果はどんな形になる？', '逆U字：ほどよい制約がいちばん役立つ。', '少なすぎず、多すぎず。'],
        ['入力の制約とは？', '時間・お金・人・材料などの資源の制限。', '入るもの。'],
        ['野口は発句を何とよんだ？', '「世界でいちばん小さな詩」。', '17音。'],
        ['短い段落で書く：つまっている課題に決まりを一つ加え、何が変わったかをえがく。', '例：「スライドを一枚に絵一つと決めたら、いちばん強い一枚をさがすことになった。」', '決まりを一つ。']]
    },
    las270u6: {
      w: ['Glucksberg’s money group was slower on the hard version of the candle problem, where the solution needed a new view of the box, but faster on the easy version, where the tacks were outside the box and the answer was obvious. The incentive narrowed attention, which helps with routine work and hurts with work that needs a wider view.',
        'Only a few minutes of ranking outside reasons, such as money, fame and pleasing teachers, were enough. Expert judges rated the second poems of that group as less creative than those of writers who had ranked inner reasons, such as enjoying the play of words.',
        'Teresa Amabile’s principle says that interest, enjoyment and the challenge of the work itself are the motivation most linked to creativity. It does not say rewards are always harmful; it says the main reason for working matters.',
        'Money helped only on the easy version, where the tacks lay outside the box, so the answer was obvious and speed was all that mattered. A reward that narrows attention is useful when the path is already clear, and harmful when you must first see the problem in a new way.',
        null],
      wj: ['グラックスバーグのお金の組は、箱を新しく見る必要があるむずかしいろうそく問題ではおそかったが、画びょうが箱の外にあって答えが明らかなやさしい形では速かった。ごほうびは注意をせまくし、決まった仕事には役立ち、広い見方が要る仕事には害になる。',
        'お金・名声・先生を喜ばせることなど、外の理由を数分ならべかえるだけで十分だった。専門家は、その組の2つめの詩を、言葉の遊びを楽しむことなど内の理由をならべた書き手の詩より、創造的でないと判断した。',
        'テレサ・アマビールの原則は、仕事そのものへの興味・楽しさ・挑戦が、もっとも創造性に結びつく動機だと言う。ごほうびがいつも害だとは言わず、働くおもな理由が大事だと言う。',
        'お金が役立ったのは、画びょうが箱の外にあるやさしい形だけで、答えが明らかで速さだけが大事だった。注意をせまくするごほうびは、道がもう明らかなときには役立ち、まず問題を新しく見なければならないときには害になる。',
        null],
      r: {
        4: ['Suppose you lead a small design team. Which plan is most likely to support the team’s creativity on a new and difficult project?',
          'Explain why the project matters, give the team freedom in how to work, and afterwards recognise the best ideas with specific feedback',
          ['Promise a cash bonus for every idea, paid only if it is approved, and remind the team of it daily', 'Tell the team they will be ranked against each other each Friday', 'Give no information about the goal so that people stay surprised'],
          'Rewards and pressure that become the main focus pull attention away from the problem; ranking and daily reminders make the reward controlling. Meaning, autonomy and informative recognition support intrinsic motivation, which is the motivation most linked to creative work.']
      },
      rj: {
        4: ['あなたが小さなデザインのチームをひきいているとする。新しくむずかしい計画で、チームの創造性をいちばん支えそうなのはどれ？',
          '計画がなぜ大事かを説明し、働き方の自由をあたえ、あとでいちばんよいアイデアを具体的な返しで認める',
          ['アイデアごとに、通ったときだけはらうお金のボーナスを約束し、毎日それを思い出させる', '毎週金曜にたがいに順位をつけると言う', '人々がおどろきつづけるよう、目標について何も知らせない'],
          'ごほうびや圧力がおもな関心になると、注意が問題からはなれる。順位づけや毎日の念おしは、ごほうびをしめつけるものにする。意味・自分で決める自由・知らせるための認めることは、内からの動機を支え、それが創造的な仕事にもっとも結びつく。']
      },
      x: [['According to Deci, Koestner and Ryan (2001), which kind of reward usually increased intrinsic motivation in the experiments they reviewed?',
          'Verbal rewards, such as positive feedback, unless given in a controlling style',
          ['Expected tangible rewards for finishing a task', 'Rewards for every task attempted', 'Performance-contingent prizes that only some people win'],
          'Tangible rewards that people expected undermined free-choice motivation, and the effect was stronger for children than for college students. Positive feedback tended to raise interest because it tells people about their competence without taking control.'],
        ['According to the same review, which commonly used reward arrangement was the most damaging to intrinsic motivation?',
          'Performance-contingent rewards in which not everyone receives the maximum reward',
          ['Unexpected rewards given after the task', 'Positive comments from a friend', 'Free time with no reward'],
          'When a reward depends on performance and most people do not get the top prize, the reward feels controlling and also signals failure. The authors note that this arrangement, common in schools and workplaces, had the strongest undermining effect.']],
      xj: [['デシ、コーストナー、ライアン（2001年）によると、まとめた実験で、内からの動機をふつう高めたのはどの種類のごほうび？',
          'ほめる言葉など言葉のごほうび（しめつける言い方でなければ）',
          ['課題を終えると予告された物のごほうび', 'ためしたすべての課題へのごほうび', '一部の人だけがもらえる、成績しだいの賞'],
          '人が予告された物のごほうびは、自由な時間の動機を下げ、その効果は大学生より子どもで強かった。ほめる返しは、自分の力について知らせ、しめつけないので、興味を上げがちだった。'],
        ['同じまとめによると、よく使われるごほうびのしくみで、内からの動機をいちばんそこなったのはどれ？',
          '成績しだいで、全員は最高のごほうびをもらえないしくみ',
          ['課題のあとの予告なしのごほうび', '友だちからのよいコメント', 'ごほうびなしの自由時間'],
          'ごほうびが成績しだいで、多くの人が最高の賞をもらえないと、ごほうびはしめつけに感じられ、失敗の合図にもなる。著者たちは、学校や職場でよく使われるこのしくみが、いちばん強くそこなったと書く。']],
      f: { tm: 'Example: "I enjoy drawing small maps of imaginary towns because I like deciding where the river goes and then seeing what the streets have to do around it. It feels like a puzzle that I set for myself. Before my next creative task, a report at work, I will remind myself of that feeling: the fun is in finding how the pieces must fit, not in the grade."',
        tmj: '例：「空想の町の小さな地図をかくのが楽しいのは、川をどこに流すか決め、そのまわりで道がどうなるかを見るのが好きだから。自分で出すパズルのようだ。次の創造的な課題（仕事の報告書）の前に、その気持ちを思い出す：楽しさは、部品がどう合うかを見つけることにあり、点数にはない。」',
        refs: ['S. Glucksberg (1962), The Influence of Strength of Drive on Functional Fixedness and Perceptual Recognition, Journal of Experimental Psychology 63(1)', 'T. M. Amabile (1985), Motivation and Creativity: Effects of Motivational Orientation on Creative Writers, Journal of Personality and Social Psychology 48(2)', 'E. L. Deci, R. Koestner and R. M. Ryan (1999), A Meta-Analytic Review of Experiments Examining the Effects of Extrinsic Rewards on Intrinsic Motivation, Psychological Bulletin 125(6)'] },
      ...RD(src('E. L. Deci, R. Koestner and R. M. Ryan, "Extrinsic Rewards and Intrinsic Motivation in Education: Reconsidered Once Again", Review of Educational Research 71(1) (2001), pp. 1–13 (through "Summary and Conclusions")', 'E・L・デシ、R・コーストナー、R・M・ライアン「教育における外からのごほうびと内からの動機づけ：もう一度考えなおす」（2001年）の1〜13ページ（「まとめと結論」まで）', 'https://www.selfdeterminationtheory.org/SDT/documents/2001_DeciKoestnerRyan.pdf', 62,
          'What does cognitive evaluation theory predict about rewards? List which reward types undermined and which enhanced intrinsic motivation. What do the authors recommend for teachers?',
          '認知的評価理論は、ごほうびについて何を予測する？ どの種類のごほうびが内からの動機を下げ、どれが上げたかをならべる。著者たちは先生に何をすすめる？'),
        tb('ob', '7.1', 'Motivation: Direction and Intensity', '7-1-motivation-direction-and-intensity', 11,
          'How does the section define motivation? Where do intrinsic and extrinsic motivation fit in its model?',
          'この節は動機づけをどう定義する？ そのモデルで、内からと外からの動機はどこに入る？'),
        tb('ob', '7.4', 'Recent Research on Motivation Theories', '7-4-recent-research-on-motivation-theories', 9,
          'Which recent findings fit Amabile’s intrinsic motivation principle? Which seem to challenge it?',
          'どの新しい発見がアマビールの内からの動機の原則に合う？ どれが疑問を投げる？'),
        qp('ob', 7, 'cr', 'Answer three chapter review questions, then redesign one reward you have received so that it informs rather than controls.', '章のふり返りの問いを三つ答え、もらったことのあるごほうびを一つ、しめつけでなく知らせるものに作りかえる。')),
      px: [['What did Glucksberg find in 1962?', 'Money slowed people on the creative version but sped them up on the easy version.', 'Two versions.'],
        ['What lowered creativity in Amabile’s 1985 study?', 'A few minutes of thinking about outside reasons like money and fame.', 'Outside reasons.'],
        ['What is the intrinsic motivation principle?', 'People are most creative when moved by interest and enjoyment in the work itself.', 'Inside.'],
        ['Which reward usually increased intrinsic motivation in the meta-analysis?', 'Positive verbal feedback, unless controlling.', 'Words.'],
        ['Why are performance-contingent prizes risky?', 'They feel controlling and signal failure to those who do not win.', 'Most lose.'],
        ['Write a short paragraph: describe the inner reason you enjoy one thing you make.', 'Example: "I like map-drawing because it is a puzzle I set for myself."', 'Why I do it.']],
      pxj: [['グラックスバーグは1962年に何を見つけた？', 'お金は創造的な形では人をおそくし、やさしい形では速くした。', '二つの形。'],
        ['アマビールの1985年の研究で、創造性を下げたのは？', 'お金や名声など外の理由を数分考えること。', '外の理由。'],
        ['内からの動機の原則とは？', '人は仕事そのものへの興味と楽しさで動くとき、もっとも創造的になる。', '内から。'],
        ['メタ分析で、内からの動機をふつう上げたごほうびは？', 'ほめる言葉（しめつけでなければ）。', '言葉。'],
        ['成績しだいの賞があぶないのはなぜ？', 'しめつけに感じられ、もらえない人には失敗の合図になるから。', '多くは負ける。'],
        ['短い段落で書く：自分がつくる物の一つについて、楽しむ内の理由をえがく。', '例：「地図をかくのは、自分に出すパズルだから好きだ。」', 'なぜするか。']]
    },
    las270u7: {
      w: ['Simonton’s rule says that across a creator’s career, the share of works that become hits stays roughly constant. Hits are rare for everyone; what varies is how many attempts a person makes.',
        'In productive years, creators make more works, so at the same hit rate more of those works become hits. Their best years are busy years, not years with a better aim.',
        null,
        'Edison’s 1,093 US patents, like Bach’s more than 1,000 works, show the scale of attempts behind a famous name. His biographers describe a "try everything" method: for the lamp filament alone, his notebooks record about sixteen hundred resistance tests of ores, minerals and earths.',
        'Because hit rates are similar, the people with the most hits also made the most works that went nowhere. Failure is not a sign that someone is not creative; it is a normal part of producing enough work for some of it to succeed.'],
      wj: ['サイモントンの決まりは、作り手の一生をとおして、作品のうちヒットになる割合はおよそ同じだと言う。ヒットはだれにとってもめずらしい。ちがうのは、どれだけ試すか。',
        '生産的な年には、作り手はより多くの作品をつくるので、同じヒットの割合でも、ヒットになる作品が多くなる。いちばんよい年は忙しい年で、ねらいがよくなった年ではない。',
        null,
        'エジソンの1,093の米国特許は、バッハの1000をこえる作品のように、有名な名前のうしろにある試みの量を示す。伝記の著者は「何でも試す」方法をえがく：電球のフィラメントだけで、ノートには鉱石・鉱物・土の抵抗の試験が約1600回記録されている。',
        'ヒットの割合が似ているので、ヒットがいちばん多い人は、どこにも行かなかった作品もいちばん多くつくった。失敗は創造的でないしるしではなく、その一部が成功するほど十分つくることのふつうの一部。'],
      r: {
        2: ['Imagine you want to get better at writing short opening lines for stories in the next month. Based on the pottery story and the equal-odds research, which plan is best?',
          'Write several opening lines every day, get quick feedback, and keep the best ones',
          ['Spend the month reading theory, then write one perfect opening line at the end', 'Write only when you feel inspired, to avoid bad lines', 'Copy famous opening lines until you no longer need to write your own'],
          'In the pottery story, the quantity group made the best pots because every pot was practice and feedback. Research on careers points the same way: more attempts produce more hits. Many quick tries with feedback beat one carefully theorised attempt.']
      },
      rj: {
        2: ['これから1か月で、物語の短い書き出しの一行をうまく書けるようになりたいとする。陶器の話と同じ確率の研究によると、いちばんよい計画はどれ？',
          '毎日いくつも書き出しを書き、すぐに返しをもらい、いちばんよいものを残す',
          ['1か月理論を読み、最後に完ぺきな一行を一つ書く', '悪い行をさけるため、ひらめいたときだけ書く', '自分で書かなくてよくなるまで有名な書き出しを写す'],
          '陶器の話で、量の組がいちばんよいつぼをつくったのは、一つ一つが練習と返しになったから。一生の仕事の研究も同じ方向を指す：試みが多いほどヒットも多い。返しのある多くの速い試みは、よく考えた一回の試みに勝つ。']
      },
      x: [['Liu and colleagues (2018) studied the careers of artists, film directors and scientists. What did they find about "hot streaks"?',
          'Most people had at least one burst of high-impact work, usually only one, starting at a random point and not explained by producing more works',
          ['Hot streaks always happened at the very start of a career', 'Only a few famous people ever had a hot streak', 'Hot streaks happened only because people worked more hours'],
          'Using 3,480 artists, 6,233 directors and 20,040 scientists, the authors found that hot streaks are common, usually occur once, can begin at any point in a career and are not tied to a detectable rise in productivity. This adds a twist to the equal-odds rule: impact sometimes clusters in time.'],
        ['According to Dyer and Martin (1910), what example shows the "try everything" spirit of Edison’s method in his early lamp work?',
          'About sixteen hundred resistance tests of different ores, minerals and earths, filling over fifty notebook pages',
          ['A single test of copper wire', 'A survey of what customers wanted', 'Buying a finished filament from Germany'],
          'Edison searched widely before narrowing down, and recorded every trial in notebooks. Later the metal filament was set aside in favour of carbon; most of the sixteen hundred tests were dead ends, but they were part of finding the path.']],
      xj: [['リウたち（2018年）は、芸術家・映画監督・科学者の一生の仕事を調べた。「波（ホットストリーク）」について何を見つけた？',
          '多くの人は大きな影響のある仕事の波を少なくとも一度もち、ふつうは一度だけで、でたらめな時点で始まり、作品をふやしたことでは説明できなかった',
          ['波はいつも仕事の一生のいちばん最初に起きた', 'ごく少しの有名な人だけが波をもった', '波は長く働いたことだけで起きた'],
          '3,480人の芸術家、6,233人の監督、20,040人の科学者を使い、著者たちは、波はよくあり、ふつう一度起き、一生のどの時点でも始まりうり、目に見える生産量のふえとは結びつかないと見つけた。これは同じ確率の決まりにひねりを加える：影響は時に時間の中でかたまる。'],
        ['ダイアーとマーティン（1910年）によると、初期の電球の仕事で、エジソンの方法の「何でも試す」心を示す例はどれ？',
          'ちがう鉱石・鉱物・土の抵抗の試験を約1600回行い、ノート50ページ以上をうめた',
          ['銅線の一回だけの試験', '客が何をほしいかの調査', 'ドイツから完成したフィラメントを買った'],
          'エジソンは、しぼる前に広くさがし、試みをすべてノートに記録した。のちに金属のフィラメントは炭素にかえられた。1600回の試験のほとんどは行き止まりだったが、道を見つける一部だった。']],
      f: { tm: 'Example: "I made 10 quick titles for my club’s spring event in 15 minutes: ‘Spring Swap’, ‘Bring One, Take One’, ‘Second Spring’, ‘The Great Swap’... The best was number 8, ‘Second Spring’, which plays on the second life of old things. Numbers 1 to 4 were the obvious ones I would have used if I had stopped at one."',
        tmj: '例：「サークルの春の行事の題を15分で10こつくった：『春の交換会』『一つ持って一つもらう』『二度目の春』『大交換会』…。いちばんよかったのは8番目の『二度目の春』で、古い物の二度目の命にかけている。1〜4番は、一つで止めていたら使っていた当たり前のものだった。」',
        refs: ['D. K. Simonton (1997), Creative Productivity: A Predictive and Explanatory Model of Career Trajectories and Landmarks, Psychological Review 104(1)', 'D. Bayles and T. Orland (1993), Art and Fear: Observations on the Perils (and Rewards) of Artmaking, Capra Press', 'L. Liu and others (2018), Hot Streaks in Artistic, Cultural, and Scientific Careers, Nature 559'] },
      ...RD(src('L. Liu, Y. Wang, R. Sinatra, C. L. Giles, C. Song and D. Wang, "Hot Streaks in Artistic, Cultural, and Scientific Careers" (arXiv version of the 2018 Nature article), the main text with Figures 1–3', 'L・リウほか「芸術・文化・科学の仕事の一生における波」（2018年のネイチャー論文の arXiv 版）の本文と図1〜3', 'https://arxiv.org/abs/1712.01804', 42,
          'What three datasets did the authors use, and how did they measure impact in each? How long does a typical hot streak last in each field? How does their finding fit, or not fit, Simonton’s equal-odds rule?',
          '著者たちはどの三つのデータを使い、それぞれで影響をどう測った？ ふつうの波はそれぞれの分野でどれだけつづく？ この発見は、サイモントンの同じ確率の決まりにどう合い、どう合わない？'),
        src('Frank Lewis Dyer and Thomas Commerford Martin, Edison: His Life and Inventions (1910), Chapter XXIV "Edison’s Method in Inventing"', 'F・L・ダイアーと T・C・マーティン『エジソン：その生涯と発明』（1910年）第24章「エジソンの発明の方法」', GB(820), 62,
          'How did Edison record his experiments? Give two examples of the "try everything" method. What do the authors say about failed experiments? Which parts of his method could you use in your own work?',
          'エジソンは実験をどう記録した？「何でも試す」方法の例を二つあげる。著者たちは失敗した実験について何と言う？ 彼の方法のどこを自分の仕事に使える？'),
        tb('mk', '10.4', 'Factors Contributing to the Success or Failure of New Products', '10-4-factors-contributing-to-the-success-or-failure-of-new-products', 14,
          'What share of new products fail, according to the section, and why? How does a high failure rate change the way a company should plan new products?',
          'この節によると、新製品のどれだけが失敗し、なぜ？ 高い失敗の割合は、会社の新製品の計画の仕方をどう変えるべき？')),
      px: [['What is the equal-odds rule?', 'The chance of any single work becoming a hit stays about the same across a career.', 'Same odds.'],
        ['Why do creators have more hits in some years?', 'They produce more works in those years.', 'More tries.'],
        ['How many US patents did Edison hold?', '1,093.', 'Over a thousand.'],
        ['What is a hot streak, according to Liu and colleagues?', 'A burst of high-impact work, usually once in a career, starting at a random point.', 'A cluster.'],
        ['What is the lesson of the pottery story?', 'Making many attempts and learning from them produces better work.', 'Quantity.'],
        ['Write a short paragraph: make 10 quick versions of one small thing and report which try was best.', 'Example: "Of 10 titles, number 8 was best; the first four were the obvious ones."', 'Count the tries.']],
      pxj: [['同じ確率の決まりとは？', '一つの作品がヒットになる確率は、一生をとおしておよそ同じ。', '同じ確率。'],
        ['作り手にヒットが多い年があるのはなぜ？', 'その年に作品を多くつくるから。', '多く試す。'],
        ['エジソンは米国特許をいくつもっていた？', '1,093。', '千をこえる。'],
        ['リウたちによると、波とは？', '大きな影響のある仕事のかたまりで、ふつう一生に一度、でたらめな時点で始まる。', 'かたまり。'],
        ['陶器の話の教訓は？', '多く試し、そこから学ぶと、よりよい作品になる。', '量。'],
        ['短い段落で書く：小さなものを速く10通りつくり、どの試みがいちばんよかったか報告する。', '例：「10この題のうち8番目がいちばんよく、最初の4つは当たり前のものだった。」', '試みを数える。']]
    },
    las270u8: {
      w: ['In 1958, Taylor, Berry and Block compared real brainstorming groups of four with "nominal groups": four people working alone whose ideas were pooled afterwards. The nominal groups produced about twice as many ideas.',
        'In a talking group, only one person can speak at a time. While others wait, they forget ideas, hold back ideas that no longer fit the conversation, or simply stop generating. Diehl and Stroebe (1987) found that this blocking explained most of the loss.',
        null,
        'Alex Osborn’s rules from the 1950s were: no criticism, welcome wild ideas, go for quantity, and combine and improve ideas. The aim of banning criticism was to reduce fear of judgement, but the rules did not remove production blocking.',
        null],
      wj: ['1958年、テイラー、ベリー、ブロックは、4人の本物のブレインストーミングの組と、「名目の組」（一人ずつ考え、あとでアイデアを合わせる4人）をくらべた。名目の組は約2倍のアイデアを出した。',
        '話す組では、一度に話せるのは一人だけ。ほかの人は待つあいだにアイデアを忘れたり、会話に合わなくなったアイデアをひっこめたり、考えるのをやめたりする。ディールとストローベ（1987年）は、この「ふさがり」が損失の大部分を説明すると見つけた。',
        null,
        '1950年代のアレックス・オズボーンの決まりは：批判しない、とっぴなアイデアを歓迎する、量をめざす、アイデアを組み合わせて良くする。批判をなくすねらいは、評価されるおそれをへらすことだったが、この決まりは「ふさがり」をなくさなかった。',
        null],
      r: {
        2: ['Suppose you lead a 45-minute meeting of six people to find ways to reduce food waste in your dormitory. How could you use brainwriting?',
          'Ask everyone to write ideas silently for the first few minutes, then share them in turn and build on them together',
          ['Let the most senior person speak first so others can follow', 'Have everyone call out ideas at the same time without notes', 'Skip idea generation and vote on the first suggestion'],
          'Writing first lets everyone generate at the same time, so no one waits for a turn and quiet members are heard. The group discussion afterwards keeps the strength of groups: combining, improving and choosing ideas.'],
        4: ['Imagine a class project where five students share one grade and nobody’s individual work is visible. The final report is weaker than any one of them could write alone. Which group effect is the most likely cause, and what is one fix?',
          'Social loafing; make each person’s contribution visible, for example by naming who wrote each section',
          ['Social facilitation; ask everyone to work in a crowded room', 'Functional fixedness; give everyone more rules', 'Production blocking; let only one person write everything'],
          'When individual effort cannot be identified and the result is shared, each person tends to try a little less. Making contributions identifiable and meaningful reduces loafing. Triplett’s 1898 study shows the other side: the visible presence of a co-worker or competitor can raise effort.']
      },
      rj: {
        2: ['寮の食べ物のむだをへらす方法を見つけるため、6人で45分の会議をひきいるとする。ブレインライティングをどう使える？',
          'はじめの数分、全員にだまってアイデアを書いてもらい、それから順番に出し、みんなでつなげて育てる',
          ['ほかの人がしたがえるよう、いちばん上の人に最初に話させる', 'メモなしで全員にいっせいにアイデアをさけばせる', 'アイデア出しをとばし、最初の案に投票する'],
          '先に書くと、全員が同時に考えられるので、順番を待つ人がおらず、静かな人の声も入る。そのあとの話し合いは、組み合わせ・良くし・えらぶという、グループの強みを残す。'],
        4: ['5人の学生が一つの成績を分け合い、一人ひとりの仕事が見えない授業の課題を考える。最後の報告書は、だれか一人で書くよりも弱い。いちばんありそうな原因となるグループの効果と、その直し方は？',
          '社会的手抜き。だれがどの節を書いたか名前をつけるなど、一人ひとりの貢献を見えるようにする',
          ['社会的促進。全員をこんだ部屋で働かせる', '機能的固着。全員に決まりを多くあたえる', '生産のふさがり。一人だけにすべて書かせる'],
          '一人ひとりの努力が見分けられず、結果が分け合われると、各人が少しずつ手をぬきがちになる。貢献を見分けられ、意味のあるものにすると、手抜きはへる。トリプレットの1898年の研究は反対の面を示す：いっしょに働く人や競争相手が目に見えると、努力が上がることがある。']
      },
      x: [['In Norman Triplett’s 1898 experiment with children turning fishing reels, what did he find?',
          'Many children turned the reel faster when competing side by side than when alone, though some were overstimulated and slowed down',
          ['All children were slower when another child was present', 'No child was affected at all by competition', 'Children turned faster only when paid'],
          'Of 40 children, 20 were stimulated to faster times in competition, 10 were "overstimulated" in a way that hindered their movement, and 10 were little affected. Triplett concluded that the presence of another competitor can "liberate latent energy". This is the opposite of social loafing, and shows that group effects depend on the situation.'],
        ['Before his laboratory study, what evidence from cycling did Triplett examine?',
          'Official racing records showing that paced races and races against a competitor were faster than unpaced races against time',
          ['Interviews with factory managers about wages', 'Brain scans of racing cyclists', 'Surveys of spectators’ favourite riders'],
          'Triplett compared records from paced and unpaced races and noted that cyclists themselves valued a pacemaker at 20 to 30 seconds a mile. He then built a laboratory task to test whether the presence of others, not just better riders, explained the difference.']],
      xj: [['ノーマン・トリプレットの1898年の、子どもがつりのリールを回す実験で、何がわかった？',
          '多くの子は、一人のときよりとなりで競うときに速く回したが、一部は興奮しすぎておそくなった',
          ['ほかの子がいると、すべての子がおそくなった', 'どの子も競争にまったく影響されなかった', '子どもはお金をもらったときだけ速く回した'],
          '40人のうち、20人は競争で速くなり、10人は動きをさまたげるほど「興奮しすぎ」、10人はあまり影響されなかった。トリプレットは、ほかの競争相手がいると「かくれた力を引き出す」とまとめた。これは社会的手抜きの反対で、グループの効果は場面によることを示す。'],
        ['実験室の研究の前に、トリプレットは自転車競技のどんな証拠を調べた？',
          '先導役のいるレースや相手と競うレースが、先導役なしで時間と競うレースより速いことを示す公式の記録',
          ['工場の管理者への賃金の聞きとり', 'レース中の選手の脳の画像', '観客のすきな選手の調査'],
          'トリプレットは先導役のあるレースとないレースの記録をくらべ、選手自身も先導役の価値を1マイルあたり20〜30秒と見ていると書いた。そのうえで、よい選手がいるからだけでなく、他人がいること自体がちがいを生むかを確かめる実験室の課題をつくった。']],
      f: { tm: 'Example: "In our seminar group of five, I asked everyone to write five ideas for our presentation topic silently for five minutes before speaking. We got 23 different ideas, including two from members who usually stay quiet. In open discussion last week we had only about eight, and most came from two people."',
        tmj: '例：「5人のゼミの組で、話す前に5分、発表の題のアイデアをだまって5つずつ書いてもらった。23のちがうアイデアが出て、ふだん静かな人のものも二つあった。先週、ふつうに話し合ったときは約8つで、そのほとんどは2人から出た。」',
        refs: ['D. W. Taylor, P. C. Berry and C. H. Block (1958), Does Group Participation When Using Brainstorming Facilitate or Inhibit Creative Thinking?, Administrative Science Quarterly 3(1)', 'M. Diehl and W. Stroebe (1987), Productivity Loss in Brainstorming Groups: Toward the Solution of a Riddle, Journal of Personality and Social Psychology 53(3)', 'B. Latané, K. Williams and S. Harkins (1979), Many Hands Make Light the Work: The Causes and Consequences of Social Loafing, Journal of Personality and Social Psychology 37(6)'] },
      ...RD(src('Norman Triplett, "The Dynamogenic Factors in Pacemaking and Competition", American Journal of Psychology 9 (1898), the opening pages and the laboratory study through the "Concluding Statement" (Classics in the History of Psychology)', 'ノーマン・トリプレット「ペースメーカーと競争で力を生むもの」（1898年）のはじめと、実験室の研究から「結びの言葉」まで', 'https://psychclassics.yorku.ca/Triplett/', 50,
          'What did Triplett notice in cycling records? Describe his apparatus and his design with 40 children. How did he classify the children’s reactions? How does his finding fit, or contrast with, brainstorming research?',
          'トリプレットは自転車競技の記録で何に気づいた？ 装置と、40人の子どもの実験の組み方をえがく。子どもの反応をどう分けた？ この発見は、ブレインストーミングの研究とどう合い、どう対照的？'),
        tb('ob', '9.1', 'Work Groups: Basic Considerations', '9-1-work-groups-basic-considerations', 11,
          'How does the section define a group, and why do people join groups? Which of these reasons could help or hurt idea generation?',
          'この節はグループをどう定義し、人はなぜグループに入る？ その理由のどれがアイデア出しを助け、どれが害しうる？'),
        tb('ob', '9.3', 'Managing Effective Work Groups', '9-3-managing-effective-work-groups', 7,
          'Which practices does the section recommend for effective groups? Which would reduce production blocking or social loafing?',
          'この節は、よいグループのためにどんなやり方をすすめる？ どれが生産のふさがりや社会的手抜きをへらす？'),
        tb('ob', '10.1', 'Teamwork in the Workplace', '10-1-teamwork-in-the-workplace', 8,
          'How is a team different from a group in this section? When would you choose a team, and when would you let people work alone first?',
          'この節で、チームはグループとどうちがう？ いつチームをえらび、いつまず一人で働かせる？'),
        qp('ob', 9, 'cr', 'Answer three chapter review questions, then design a 30-minute idea session that uses both silent writing and group discussion.', '章のふり返りの問いを三つ答え、だまって書く時間と話し合いの両方を使う30分のアイデアの会を設計する。'),
        qp('ob', 10, 'cr', 'Answer three chapter review questions, then write one rule for your next group meeting that would reduce both social loafing and blocking.', '章のふり返りの問いを三つ答え、次のグループの会で社会的手抜きと発言のさまたげの両方をへらす決まりを一つ書く。')),
      px: [['What did the 1958 Yale study find?', 'People working alone and pooling ideas produced about twice as many ideas as real groups.', 'Nominal groups.'],
        ['What is production blocking?', 'Only one person can speak at a time, so others lose ideas while waiting.', 'Waiting turns.'],
        ['What is brainwriting?', 'Writing ideas alone first, then sharing and developing them as a group.', 'Write, then talk.'],
        ['What is social loafing?', 'In a group, each person tries a little less.', 'Hidden effort.'],
        ['What did Triplett find?', 'Many children worked faster when competing beside another child.', 'Reels.'],
        ['Write a short paragraph: compare the ideas from a silent-writing start with those from an open discussion you have taken part in.', 'Example: "Silent writing gave 23 ideas from five people; open talk gave eight, mostly from two."', 'Count and compare.']],
      pxj: [['1958年のイェール大学の研究は何を見つけた？', '一人で考えて合わせた人たちは、本物のグループの約2倍のアイデアを出した。', '名目の組。'],
        ['生産のふさがりとは？', '一度に一人しか話せないので、ほかの人は待つあいだにアイデアを失う。', '順番待ち。'],
        ['ブレインライティングとは？', 'まず一人でアイデアを書き、それからグループで出し合い育てる。', '書いてから話す。'],
        ['社会的手抜きとは？', 'グループの中で、各人が少しずつ手をぬくこと。', '見えない努力。'],
        ['トリプレットは何を見つけた？', '多くの子どもは、となりの子と競うと速く働いた。', 'リール。'],
        ['短い段落で書く：だまって書くことから始めたときと、参加したふつうの話し合いのアイデアをくらべる。', '例：「だまって書くと5人で23、ふつうに話すと8で、ほとんど2人から。」', '数えてくらべる。']]
    },
    las270u9: {
      w: ['After a walk with his dog, George de Mestral looked at the burrs stuck to his clothes and the dog’s fur, saw tiny hooks under the microscope, and connected them to a different problem: how to fasten things. His 1955 US patent 2,717,437 describes a fabric whose raised loops of artificial thread are cut so that their ends become hooks.',
        null,
        'Uzzi and colleagues found that the most-cited papers were mostly built on conventional combinations of earlier work, with a small injection of unusual combinations. Pure novelty and pure familiarity were both less likely to have high impact.',
        'The hooks were the key detail: each burr carried hundreds of them, which catch on loops of hair or fabric. Seeing the mechanism, not just the annoyance, turned a nuisance into an idea.',
        'Remote associations need a wide stock of ideas to combine. In 1769 the painter Joshua Reynolds told art students that invention "is little more than a new combination of those images which have been previously gathered and deposited in the memory", and that "he who has laid up no materials can produce no combinations".'],
      wj: ['犬と散歩したあと、ジョルジュ・ド・メストラルは服や犬の毛についたひっつき虫を見て、顕微鏡で小さなかぎを見つけ、それを別の問題、物をとめる方法に結びつけた。1955年の米国特許第2,717,437号は、人工の糸の立ったわが切られ、その先がかぎになる布をえがく。',
        null,
        'ウッツィたちは、いちばん引用された論文の多くは、前の仕事のおなじみの組み合わせを土台にし、そこに少しだけ変わった組み合わせを入れたものだと見つけた。新しさだけのものも、おなじみだけのものも、大きな影響をもちにくかった。',
        'かぎが大事な細部だった：一つのひっつき虫には何百ものかぎがあり、毛や布のわに引っかかる。いやなことだけでなく、しくみを見たことが、やっかいものをアイデアに変えた。',
        '遠い連想には、組み合わせる考えの広いたくわえが要る。1769年、画家ジョシュア・レイノルズは美術の学生に、発明は「前に集めて記憶にたくわえた像の新しい組み合わせにすぎない」、そして「材料をたくわえていない人は、組み合わせを生めない」と語った。'],
      r: {
        1: ['Suppose a hospital nurse who also loves Formula 1 racing notices how fast a pit crew changes four tyres, and proposes that the hospital study pit-stop teamwork to speed up the handover of patients between surgery and intensive care. What kind of thinking is this?',
          'A remote association: linking ideas from two distant fields to solve a problem',
          ['Functional fixedness, because a pit stop has only one use', 'Convergent thinking, because there is only one correct answer', 'Copying, because racing teams already work in hospitals'],
          'A remote association joins ideas that are far apart, here motor racing and patient care. Such links are only possible when one person, or a team, holds knowledge from both fields, which is why reading and meeting outside your field helps.']
      },
      rj: {
        1: ['F1レースが大好きな病院の看護師が、ピットのチームが4本のタイヤをどれほど速くかえるかに気づき、手術室から集中治療室への患者の引きつぎを速めるため、ピットのチームワークを病院で研究しようと提案したとする。これはどんな考え方？',
          '遠い連想：遠い二つの分野の考えを結びつけて問題を解く',
          ['機能的固着。ピットには一つの使い道しかないから', '収束的思考。正しい答えは一つだけだから', '写し。レースのチームはもう病院で働いているから'],
          '遠い連想は、はなれた考えをつなぐ。ここではカーレースと患者の世話。こうしたつながりは、一人か一つのチームが両方の分野の知識をもつときだけできる。だから、自分の分野の外を読み、外の人と会うことが役立つ。']
      },
      x: [['In Reckendorfer v. Faber (1875), why did the US Supreme Court reject a patent for a pencil with a rubber eraser attached?',
          'Joining the two produced no new result: each part did the same job as it did alone, so it was only an aggregation, not an inventive combination',
          ['Pencils could not be patented at all', 'The eraser was made in another country', 'The inventor had died before the case'],
          'The Court said a patentable combination "must produce a different force or effect, or result" from that of its separate parts. Here the lead wrote as before and the rubber erased as before. The case shows that combining ideas is creative only when the union creates something new.'],
        ['What did de Mestral’s 1955 patent describe as the way to make the hooks?',
          'Weaving raised loops of artificial thread and then cutting the loops so that the cut ends form hooks',
          ['Gluing real burrs onto cotton cloth', 'Pressing metal hooks into leather', 'Growing plants on a fabric base'],
          'The patent, titled "Velvet type fabric and method of producing same", turned the burr’s principle into an industrial process with synthetic thread. The natural model gave the idea; the engineering made it usable.']],
      xj: [['Reckendorfer 対 Faber（1875年）で、米国最高裁が消しゴムつきの鉛筆の特許をみとめなかったのはなぜ？',
          '二つを合わせても新しい結果がなく、それぞれの部品は一つのときと同じ仕事をするので、組み合わせの発明ではなく、ただの寄せ集めだったから',
          ['鉛筆はそもそも特許にできなかったから', '消しゴムが外国でつくられたから', '発明者が裁判の前に死んだから'],
          '裁判所は、特許になる組み合わせは、ばらばらの部品とは「ちがう力・効果・結果を生まなければならない」と言った。ここで芯は前と同じに書き、ゴムは前と同じに消した。この判決は、考えの組み合わせは、合わせることで新しいものが生まれるときだけ創造的だと示す。'],
        ['ド・メストラルの1955年の特許は、かぎのつくり方をどうえがいた？',
          '人工の糸で立ったわを織り、そのわを切って、切り口がかぎになるようにする',
          ['本物のひっつき虫を木綿の布にはる', '金属のかぎを革におしこむ', '布の上で植物を育てる'],
          '「ビロードのような布とその製法」という題の特許は、ひっつき虫の原理を合成の糸で工業のやり方に変えた。自然の手本がアイデアをあたえ、工学がそれを使えるものにした。']],
      f: { tm: 'Example: "Problem: my phone charger cable keeps falling behind the desk. Random object: a binder clip. Way 1: clip the binder clip to the desk edge and thread the cable through its metal handles, so the plug stays on top. Way 2: use two clips as small feet to raise the laptop and leave a gap for the cable. The first one works; I have used it for a week."',
        tmj: '例：「問題：電話の充電の線がいつも机のうしろに落ちる。部屋の物：ダブルクリップ。方法1：クリップを机のはしにはさみ、金具の取っ手に線を通すと、プラグが上に残る。方法2：クリップ二つをノートパソコンの小さな足にし、線のすきまをつくる。一つめはうまくいき、一週間使っている。」',
        refs: ['S. A. Mednick (1962), The Associative Basis of the Creative Process, Psychological Review 69(3)', 'B. Uzzi, S. Mukherjee, M. Stringer and B. Jones (2013), Atypical Combinations and Scientific Impact, Science 342(6157)', 'A. Koestler (1964), The Act of Creation, Hutchinson'] },
      ...RD(src('George de Mestral, US Patent 2,717,437, "Velvet Type Fabric and Method of Producing Same" (filed 1952, granted 1955)', 'ジョルジュ・ド・メストラル 米国特許第2,717,437号「ビロードのような布とその製法」（1952年出願、1955年登録）', 'https://patents.google.com/patent/US2717437A/en', 14,
          'What does the patent say is the object of the invention? How are the hooks made? Which details come from nature, and which from engineering?',
          '特許は発明の目的を何と言う？ かぎはどうつくられる？ どの細部が自然から、どれが工学から来た？'),
        src('Joshua Reynolds, Seven Discourses on Art, Discourse II (delivered 11 December 1769)', 'ジョシュア・レイノルズ『絵画論（七つの講演）』第2講（1769年12月11日）', GB(2176), 37,
          'Copy Reynolds’s sentence about invention as "a new combination". What stages of study does he recommend to students, and why does he warn against relying on "genius" alone?',
          '発明を「新しい組み合わせ」とするレイノルズの文を書きうつす。彼は学生にどんな学びの段階をすすめ、なぜ「天才」だけにたよることをいましめる？'),
        src('Reckendorfer v. Faber, 92 U.S. 347 (1875), the opinion of the Court', 'Reckendorfer 対 Faber 事件（米国最高裁、1875年）の法廷意見', 'https://www.law.cornell.edu/supremecourt/text/92/347', 35,
          'What did the patent claim? Copy the Court’s test for a patentable combination. Give one example of your own of an "aggregation" and one of a true combination.',
          '特許は何を求めた？ 特許になる組み合わせについての裁判所の物差しを書きうつす。「寄せ集め」と本当の組み合わせの例を、自分で一つずつあげる。'),
        tb('bi', '32.2', 'Pollination and Fertilization, the parts "Development of Fruit and Fruit Types" and "Fruit and Seed Dispersal"', '32-2-pollination-and-fertilization', 6,
          'What are the main ways seeds are dispersed? Which fruits use hooks, and what other dispersal tricks could inspire a design?',
          '種がまかれるおもな方法は？ どの実がかぎを使い、ほかのどんな工夫がデザインのヒントになりうる？'),
        tb('bi', 'Chapter 32', 'Critical Thinking Questions', '32-critical-thinking-questions', 10,
          'Answer two critical thinking questions, then describe one plant structure that could inspire a new product, and say what problem it would solve.',
          '批判的思考の問いを二つ答え、新しい製品のヒントになりうる植物のつくりを一つえがき、それがどんな問題を解くかを言う。')),
      px: [['How was Velcro invented?', 'By connecting the tiny hooks of plant burrs to the problem of fastening.', 'Burrs.'],
        ['What are remote associations?', 'Combining ideas that are far apart.', 'Far links.'],
        ['What did Reynolds say invention is?', 'A new combination of images gathered in memory.', '1769.'],
        ['Why was the pencil-and-eraser patent rejected?', 'The parts produced no new result together; it was only an aggregation.', 'No new effect.'],
        ['What did the 2013 study of papers find?', 'High-impact papers mostly used conventional work plus a small unusual combination.', 'Mostly familiar.'],
        ['Write a short paragraph: pick a problem and a random object and describe two ways the object could help.', 'Example: "A binder clip can hold my charger cable at the desk edge."', 'Random link.']],
      pxj: [['ベルクロ（面ファスナー）はどう発明された？', 'ひっつき虫の小さなかぎを、物をとめる問題に結びつけて。', 'ひっつき虫。'],
        ['遠い連想とは？', 'はなれた考えを組み合わせること。', '遠いつながり。'],
        ['レイノルズは発明を何と言った？', '記憶に集めた像の新しい組み合わせ。', '1769年。'],
        ['鉛筆と消しゴムの特許がみとめられなかったのはなぜ？', '部品を合わせても新しい結果がなく、寄せ集めにすぎなかったから。', '新しい効果なし。'],
        ['2013年の論文の研究は何を見つけた？', '影響の大きい論文の多くは、おなじみの仕事に少しの変わった組み合わせを加えていた。', 'ほとんどおなじみ。'],
        ['短い段落で書く：問題と部屋の物を一つずつえらび、その物が役立つ方法を二つえがく。', '例：「ダブルクリップで充電の線を机のはしにとめられる。」', 'でたらめのつながり。']]
    },
    las270u10: {
      w: ['Building 20 was a cheap wooden structure from 1943, expected to last only "for the duration of [the war] and six months thereafter". Because it was temporary, residents could knock holes in walls and reshape rooms, and because space was plentiful, many unrelated groups lived side by side, from radar engineers to linguists.',
        'AnnaLee Saxenian compared Silicon Valley with Boston’s Route 128. In Silicon Valley, engineers changed jobs often and shared knowledge across companies in an open culture, while Route 128 firms were more closed and self-contained. The open network adapted faster.',
        'Ethan Bernstein and Stephen Turban measured interaction with wearable sensors and email records before and after two companies removed walls and cubicles. Face-to-face interaction fell by about 70 percent, while email and messaging rose: people withdrew from colleagues they could now see all the time.',
        'It was built in 1943 to house the Radiation Laboratory, which developed microwave radar in the Second World War. When the Rad Lab closed in 1945, the building stayed, and its cheap space became home to many small, risky projects.',
        null],
      wj: ['20号館は1943年の安い木造の建物で、「戦争のあいだとその後6か月」だけもつはずだった。仮の建物だったので、住む人はかべに穴をあけ、部屋を作りかえられた。場所がたくさんあったので、レーダーの技術者から言語学者まで、関係のない多くのグループがとなり合ってくらした。',
        'アナリー・サクセニアンは、シリコンバレーとボストンの国道128号線ぞいをくらべた。シリコンバレーでは、技術者はよく仕事をかえ、開かれた文化の中で会社をこえて知識を分け合った。128号線の会社は、より閉じて自分の中で完結していた。開かれたつながりのほうが速く変化に合わせられた。',
        'イーサン・バーンスタインとスティーブン・ターバンは、二つの会社がかべや仕切りをとりはらう前と後で、身につけるセンサーとメールの記録でやりとりを測った。顔を合わせたやりとりは約70％へり、メールとメッセージはふえた：人はいつも見える同僚から身を引いた。',
        '1943年に、第二次世界大戦でマイクロ波レーダーを開発した放射線研究所のために建てられた。1945年に研究所が閉じても建物は残り、安い場所が多くの小さく危ない計画の家になった。',
        null],
      r: {
        4: ['Imagine your team of 30 is moving to a new floor, and the manager wants more creative collaboration. Which design best fits the research in this lecture?',
          'Shared areas and routes where people from different groups cross paths, plus quiet rooms people can book for focused work',
          ['One big open hall with no walls or private spaces at all', 'Closed private offices for everyone with separate entrances', 'Seating arranged so that each team never sees the others'],
          'Building 20 shows the value of unplanned meetings across fields, and Bernstein and Turban show that removing all boundaries can make people withdraw. Creative places need both chances to meet and places to think alone.']
      },
      rj: {
        4: ['30人のチームが新しい階に引っこし、管理者はもっと創造的な協力をのぞんでいるとする。この講の研究にいちばん合う設計はどれ？',
          'ちがうグループの人の道が交わる共有の場所と通り道に加え、集中して働くために予約できる静かな部屋',
          ['かべも個人の場所もまったくない一つの大きな広間', '全員に入口の別々な閉じた個室', '各チームがほかのチームを決して見ないような席の配置'],
          '20号館は、分野をこえた予定にない出会いの価値を示し、バーンスタインとターバンは、境をすべてとると人が身を引くことを示す。創造的な場所には、出会う機会と一人で考える場所の両方が要る。']
      },
      x: [['According to MIT speakers in 1998, what simple habit in Building 20 helped people learn about each other’s work?',
          'Because labs were cramped, people propped their doors open, so anyone walking the corridors could see what was going on inside',
          ['Every lab posted weekly reports on a central board', 'Researchers were rotated to a new room each month', 'Meetings were held only in the director’s office'],
          'Walter Morrow recalled that "as you wandered down the corridors, you saw what was going on in the rooms" and "learned of many wondrous things in addition to your own work". Visibility created chance encounters.'],
        ['In Bernstein and Turban’s study (2018), how was face-to-face interaction measured?',
          'With wearable "sociometric badges" that recorded who was near whom and talking, plus email and messaging records',
          ['With employees’ diaries written at home', 'With video cameras in every room', 'By asking managers to estimate it once a year'],
          'Sensors avoided the problem that people misremember how often they talk. Comparing the same people before and after the redesign showed a fall of about 70 percent in face-to-face interaction.']],
      xj: [['1998年の MIT の話し手によると、20号館のどんな簡単な習慣が、たがいの仕事を知る助けになった？',
          '研究室がせまいので、人々はドアをあけたままにし、廊下を歩くだれもが中で何が起きているか見られた',
          ['どの研究室も毎週の報告を中央の板にはった', '研究者を毎月新しい部屋に回した', '会議は所長の部屋だけで開いた'],
          'ウォルター・モローは「廊下をぶらつくと、部屋で何が起きているか見えた」「自分の仕事のほかにも多くのおどろくべきことを知った」とふり返った。見えることが偶然の出会いを生んだ。'],
        ['バーンスタインとターバンの研究（2018年）で、顔を合わせたやりとりはどう測られた？',
          'だれがだれの近くにいて話しているかを記録する、身につける「ソシオメトリック・バッジ」と、メールとメッセージの記録で',
          ['社員が家で書いた日記で', 'どの部屋にもあるビデオカメラで', '年に一度、管理者に見当をつけてもらって'],
          'センサーは、人がどれだけ話したかを思いちがえる問題をさけた。同じ人を作りかえの前と後でくらべると、顔を合わせたやりとりは約70％へっていた。']],
      f: { tm: 'Example: "In my week I mostly meet people from my own course. The exceptions are the Saturday volunteer kitchen and the climbing gym. This week I will ask the nursing student I chat with at the gym what problem in her placement annoys her most, and tell her one from my engineering project. We might see something from outside."',
        tmj: '例：「一週間で、私はほとんど同じ学科の人とだけ会う。例外は土曜のボランティアの台所とクライミングのジム。今週、ジムで話す看護の学生に、実習でいちばん困っている問題を聞き、私の工学の課題の問題を一つ話す。外から何か見えるかもしれない。」',
        refs: ['A. Saxenian (1994), Regional Advantage: Culture and Competition in Silicon Valley and Route 128, Harvard University Press', 'S. Brand (1994), How Buildings Learn: What Happens After They’re Built, Viking', 'E. S. Bernstein and S. Turban (2018), The Impact of the "Open" Workspace on Human Collaboration, Philosophical Transactions of the Royal Society B 373(1753)'] },
      ...RD(src('MIT News, "MIT’s Building 20: The Magical Incubator" (24 March 1998)', 'MIT ニュース「MIT の20号館：魔法のふ卵器」（1998年3月24日）', 'https://news.mit.edu/1998/bldg20', 4,
          'Which groups and clubs lived in Building 20 over its 55 years? What was to replace it?',
          '55年のあいだに、どんなグループやクラブが20号館にいた？ 何がそのあとに建つ予定だった？'),
        src('MIT News, "Building 20 is remembered at day-long celebration" (MIT Tech Talk, 1 April 1998)', 'MIT ニュース「一日の祝いで20号館をふり返る」（MIT テックトーク、1998年4月1日）', 'https://news.mit.edu/1998/b20main-0401', 7,
          'List three features of the building that speakers said encouraged creativity. Copy Lettvin’s phrase about a "malleable space". Which research began there?',
          '話し手が創造性をうながしたと言う建物の特徴を三つあげる。レトヴィンの「形を変えられる場所」の言葉を書きうつす。どんな研究がそこで始まった？'),
        src('E. S. Bernstein and S. Turban, "The Impact of the ‘Open’ Workspace on Human Collaboration", Philosophical Transactions of the Royal Society B 373 (2018), the whole article (Harvard DASH copy)', 'E・S・バーンスタインと S・ターバン「『開かれた』職場が人の協力にあたえる影響」（2018年、ハーバードの保管庫の写し）の全文', 'https://dash.harvard.edu/entities/publication/890a4d8f-e65b-4c5e-a9d9-884fb1526fab', 44,
          'What did the companies hope the redesign would do? How did the authors measure interaction? What happened to face-to-face, email and messaging contact, and how do the authors explain it?',
          '会社は作りかえで何をのぞんだ？ 著者たちはやりとりをどう測った？ 顔を合わせた・メール・メッセージのやりとりはどうなり、著者たちはそれをどう説明する？'),
        tb('ob', '15.3', 'Organizational Designs and Structures', '15-3-organizational-designs-and-structures', 21,
          'Which organizational designs does the section describe? Which design would most resemble Building 20, and what would be its weaknesses?',
          'この節はどんな組織の設計をえがく？ どの設計がいちばん20号館に似ていて、その弱みは何？'),
        qp('ob', 15, 'cr', 'Answer three chapter review questions, then sketch a floor plan for a small creative team with both meeting places and quiet places.', '章のふり返りの問いを三つ答え、出会う場所と静かな場所の両方がある小さな創造的なチームの間取りをかく。')),
      px: [['Why was Building 20 so creative?', 'People could change it freely and different fields kept bumping into each other.', 'Malleable and mixed.'],
        ['What was Building 20 built for?', 'Wartime radar research at the Radiation Laboratory, and it was meant to be temporary.', '1943.'],
        ['What did Saxenian find about Silicon Valley?', 'Its open culture of sharing knowledge across companies helped it pull ahead of Route 128.', 'Open networks.'],
        ['What happened to face-to-face interaction in the open-plan offices?', 'It fell by about 70 percent, while email rose.', 'Withdrawal.'],
        ['What do creative places need?', 'Both chances to meet and spaces to think alone.', 'Both.'],
        ['Write a short paragraph: name where in your week you meet people outside your usual group, and plan one such meeting.', 'Example: "At the climbing gym I will swap a problem with a nursing student."', 'Cross paths.']],
      pxj: [['20号館はなぜそれほど創造的だった？', '自由に作りかえられ、ちがう分野の人がいつも出会ったから。', '変えられて、まざる。'],
        ['20号館は何のために建てられた？', '放射線研究所の戦時のレーダー研究のため。仮の建物だった。', '1943年。'],
        ['サクセニアンはシリコンバレーについて何を見つけた？', '会社をこえて知識を分け合う開かれた文化が、128号線より先へ進ませた。', '開かれたつながり。'],
        ['広いオフィスで、顔を合わせたやりとりはどうなった？', '約70％へり、メールがふえた。', '身を引く。'],
        ['創造的な場所には何が要る？', '出会う機会と一人で考える場所の両方。', '両方。'],
        ['短い段落で書く：一週間のどこでいつものグループの外の人に会うかを書き、そうした出会いを一つ計画する。', '例：「クライミングのジムで看護の学生と問題を交換する。」', '道を交える。']]
    },
    las270u11: {
      w: ['In 1922 William Ogburn and Dorothy Thomas listed 148 cases in which the same invention or discovery was made independently by two or more people, from mathematics and astronomy to medicine and practical mechanics. Examples include calculus (Newton and Leibniz), oxygen (Scheele and Priestley) and the telephone (Gray and Bell).',
        null,
        'Ogburn and Thomas argued that invention depends on two factors, mental ability and the existing state of culture. "Given the boat and the steam engine," they asked, "is not the steamboat inevitable?" Creative people still matter, but they work with what their whole society has gathered, so creativity looks less like a lonely genius and more like a conversation across society.',
        'Charles Lyell and Joseph Hooker wrote that Darwin and Wallace had, "independently and unknown to one another, conceived the same very ingenious theory". Extracts from Darwin’s unpublished work and Wallace’s essay from Ternate were read together at the Linnean Society on 1 July 1858, with neither author present.',
        'Every invention is built from earlier ones, its "constituent elements" in Ogburn and Thomas’s words. A smartphone needs the transistor (1947), integrated circuits, small powerful batteries, touch screens and mobile networks. In 1900 none of these existed, so the idea was not yet within reach, however clever the inventor.'],
      wj: ['1922年、ウィリアム・オグバーンとドロシー・トーマスは、同じ発明や発見が二人以上の人によってそれぞれ別に生まれた例を148あげた。数学や天文学から医学や実用の機械まである。例は微積分（ニュートンとライプニッツ）、酸素（シェーレとプリーストリー）、電話（グレイとベル）。',
        null,
        'オグバーンとトーマスは、発明は二つの要因、心の能力とその時の文化のありさまによると論じた。「船と蒸気機関があれば、蒸気船は避けられないのではないか」と二人は問う。創造的な人はやはり大事だが、社会全体が集めたものを使って働く。だから創造性は、ひとりの天才より、社会をこえた会話のように見えてくる。',
        'チャールズ・ライエルとジョゼフ・フッカーは、ダーウィンとウォレスが「たがいに知らずに、それぞれ同じとても巧みな理論を考えた」と書いた。ダーウィンの未発表の仕事の抜き書きと、テルナテ島からのウォレスの論文が、1858年7月1日にリンネ学会で、どちらの著者もいないまま一緒に読まれた。',
        'どの発明も前の発明からつくられる。オグバーンとトーマスの言葉では「構成要素」。スマートフォンには、トランジスタ（1947年）、集積回路、小さく強い電池、タッチ画面、携帯の通信網が要る。1900年にはどれもなかったので、発明者がどれほど賢くても、その考えはまだ手のとどく所になかった。'],
      r: {
        1: ['Imagine a student in 1985 who designs an app that lets friends share photos instantly from wherever they are. The idea is good, but no one can build it until the late 2000s. Which idea best explains the delay?',
          'The adjacent possible: an invention becomes reachable only when the parts it needs, such as camera phones, mobile internet and app stores, already exist one step away',
          ['Functional fixedness: people could not imagine new uses for cameras', 'Social loafing: engineers worked less hard in the 1980s', 'Multiple discovery: someone else had already patented the app'],
          'The adjacent possible is the set of next steps that existing knowledge and tools make possible. Ideas that lie two or three steps away have to wait, however good they are. This is also why the same invention so often appears in several places at once: when the pieces arrive, many people can take the step.']
      },
      rj: {
        1: ['1985年のある学生が、友だちがどこにいてもすぐに写真を分け合えるアプリを考えたとする。考えはよいが、2000年代の終わりまでだれもつくれない。おくれをいちばんよく説明する考えはどれ？',
          '隣接可能性：発明は、カメラつきの電話、携帯のインターネット、アプリの店のような要る部品が、一歩先にもうあるときだけ手がとどく',
          ['機能的固着：人はカメラの新しい使い道を思いえがけなかった', '社会的手抜き：1980年代の技術者はあまり働かなかった', '同時発見：ほかのだれかがもうそのアプリの特許をとっていた'],
          '隣接可能性とは、いまある知識と道具が可能にする次の一歩の集まり。二歩、三歩先にある考えは、どれほどよくても待たなければならない。部品がそろうと多くの人がその一歩をふめるので、同じ発明がよく何か所かで同時に生まれる。']
      },
      x: [['How many cases of independent multiple invention and discovery did Ogburn and Thomas list in the appendix of their 1922 article?',
          '148, drawn from mathematics, astronomy, chemistry, physics, medicine, biology, psychology and practical mechanics',
          ['Only 3, all in physics', 'About 12, all from the twentieth century', 'More than 10,000, taken from patent offices'],
          'The authors added that the list could be extended by further research, and that many patent applications are refused because the invention is already patented, more evidence that the same idea often arrives twice.'],
        ['Why did Lyell and Hooker say in their 1858 letter that both Darwin and Wallace "may both fairly claim the merit of being original thinkers"?',
          'Because each had reached the same theory independently, without knowing of the other’s work',
          ['Because they had written the papers together', 'Because Wallace had copied Darwin’s notebooks', 'Because the Linnean Society required two authors for every paper'],
          'The letter presents the papers "in the order of their dates": Darwin’s sketch, copied in 1844, his 1857 letter to Asa Gray, and Wallace’s 1858 essay. Being second to reach an idea does not make a thinker less original.']],
      xj: [['オグバーンとトーマスは1922年の論文の付録で、それぞれ別に生まれた同時の発明と発見を何例あげた？',
          '148例。数学、天文学、化学、物理学、医学、生物学、心理学、実用の機械から',
          ['3例だけで、すべて物理学', '約12例で、すべて20世紀のもの', '特許庁からとった1万例より多く'],
          '著者たちは、もっと調べれば表はのばせること、そして発明がもう特許になっているので多くの特許の申しこみがことわられることもつけ加えた。同じ考えがよく二度あらわれる、もう一つの証拠だ。'],
        ['1858年の手紙で、ライエルとフッカーが、ダーウィンとウォレスは二人とも「独創的な思想家だという功績を正当に主張できる」と言ったのはなぜ？',
          'それぞれが、相手の仕事を知らずに、別々に同じ理論にたどりついたから',
          ['二人が論文を一緒に書いたから', 'ウォレスがダーウィンのノートを写したから', 'リンネ学会がどの論文にも二人の著者をもとめたから'],
          '手紙は論文を「日付の順に」示す：1844年に写されたダーウィンの下書き、1857年のエイサ・グレイへの手紙、1858年のウォレスの論文。考えに二番目にたどりついても、独創的でなくなるわけではない。']],
      f: { tm: 'Example: "Invention: my electric kettle. It needed (1) electricity wired into homes, (2) a heating element made of an alloy that does not burn out quickly, and (3) a thermostat that switches off when the water boils. Without home wiring, the other two would not matter, so the kettle had to wait for the electric grid."',
        tmj: '例：「発明：うちの電気ケトル。要ったのは (1) 家に引かれた電気、(2) すぐに焼き切れない合金でできた熱をつくる部品、(3) お湯がわくと切れるサーモスタット。家の配線がなければほかの二つは意味がないので、ケトルは電気の網を待たなければならなかった。」',
        refs: ['R. K. Merton (1961), Singletons and Multiples in Scientific Discovery, Proceedings of the American Philosophical Society 105(5)', 'S. Kauffman (2000), Investigations, Oxford University Press', 'S. Johnson (2010), Where Good Ideas Come From, Riverhead Books'] },
      ...RD(src('W. F. Ogburn and D. Thomas, "Are Inventions Inevitable? A Note on Social Evolution", Political Science Quarterly 37(1) (1922), the whole article with its appendix (JSTOR Early Journal Content)', 'W・F・オグバーンと D・トーマス「発明は避けられないか：社会の進化についての覚え書き」（1922年）の全文と付録（JSTOR の初期の雑誌の公開版）', 'https://archive.org/details/jstor-2142320', 55,
          'What two factors do the authors say make an invention? Copy their question about the steamboat. Choose three cases from the appendix and note how far apart in time the inventors were.',
          '著者たちは、発明をつくる二つの要因を何と言う？ 蒸気船についての問いを書きうつす。付録から三つの例をえらび、発明者たちが時間でどれほどはなれていたかを書く。'),
        src('C. Darwin and A. R. Wallace, "On the Tendency of Species to form Varieties" (read at the Linnean Society, 1 July 1858): the letter of Lyell and Hooker, part II (Darwin’s letter to Asa Gray) and part III (Wallace’s essay) (Darwin Online)', 'C・ダーウィンと A・R・ウォレス「種が変種をつくる傾向について」（1858年7月1日リンネ学会で朗読）：ライエルとフッカーの手紙、第II部（ダーウィンからエイサ・グレイへの手紙）、第III部（ウォレスの論文）（ダーウィン・オンライン）', 'http://darwin-online.org.uk/converted/published/1858_species_F350.html', 55,
          'How do Lyell and Hooker explain why the papers are presented together? Compare one sentence from Darwin’s part with one from Wallace’s that make the same point in different words.',
          'ライエルとフッカーは、論文を一緒に出すわけをどう説明する？ ダーウィンの部分とウォレスの部分から、同じことをちがう言葉で言う文を一つずつえらんでくらべる。'),
        tb('cb', '11.1', 'Discovering How Populations Change', '11-1-discovering-how-populations-change', 24,
          'How does the section describe the work of Darwin and Wallace? What evidence did each collect, and where?',
          'この節は、ダーウィンとウォレスの仕事をどうえがく？ それぞれ、どこで、どんな証拠を集めた？')),
      px: [['What is multiple discovery?', 'The same idea or invention found independently by different people.', 'Twice.'],
        ['Give one famous example of multiple discovery.', 'Calculus by Newton and Leibniz, or natural selection by Darwin and Wallace.', 'Famous pairs.'],
        ['What two factors make an invention, according to Ogburn and Thomas?', 'Mental ability and the existing state of culture.', 'Mind and culture.'],
        ['What is the adjacent possible?', 'The next steps made possible by existing knowledge and tools.', 'One step away.'],
        ['How did Darwin and Wallace’s theory become public?', 'Their separate papers were read together at the Linnean Society in 1858.', '1 July 1858.'],
        ['Write a short paragraph: name an invention you use and three earlier inventions it needed.', 'Example: "My kettle needed home wiring, a heating alloy and a thermostat."', 'Parts first.']],
      pxj: [['同時発見とは？', '同じ考えや発明が、ちがう人によってそれぞれ別に見つかること。', '二度。'],
        ['有名な同時発見の例を一つあげる。', 'ニュートンとライプニッツの微積分、またはダーウィンとウォレスの自然選択。', '有名な二人組。'],
        ['オグバーンとトーマスによると、発明をつくる二つの要因は？', '心の能力と、その時の文化のありさま。', '心と文化。'],
        ['隣接可能性とは？', 'いまある知識と道具が可能にする次の一歩。', '一歩先。'],
        ['ダーウィンとウォレスの理論はどう公になった？', '別々の論文が、1858年にリンネ学会で一緒に読まれた。', '1858年7月1日。'],
        ['短い段落で書く：使っている発明を一つと、それに要った前の発明を三つあげる。', '例：「ケトルには家の配線、熱をつくる合金、サーモスタットが要った。」', '部品が先。']]
    },
    las270u12: {
      w: ['Every 20 years the main sanctuaries of Ise Jingu’s Inner and Outer Shrines, and 14 related shrines, are rebuilt in the same form next to the old ones. The custom goes back to 690, and the 62nd rebuilding took place in 2013. The old buildings are taken down only after the deities are moved, and old cypress is reused, for example in the large torii before Uji Bridge.',
        'Researchers such as Weihua Niu and Robert Sternberg note that Western definitions of creativity tend to stress novelty and breaking with the past, while traditional East Asian views more often stress renewing, reinterpreting and perfecting what has been handed down. These are broad tendencies of traditions, not rules about every person.',
        null,
        'Chinese painters and calligraphers learned by copying. The sixth of Xie He’s Six Canons of painting (around 500) was "copying of classical masterpieces". A later writer, quoted by Herbert Giles, warned that "true copying consists in studying the thought, not the lines": several painters studied the same master, "but each after his own particular fashion".',
        'In 1774 Joshua Reynolds told students that "even genius, at least what generally is so called, is the child of imitation", and that a painter who never borrows "will be obliged to imitate himself". Great works often stand on tradition and break with it at the same time, so each view alone misses half the story.'],
      wj: ['20年ごとに、伊勢神宮の内宮と外宮の正殿と14の関係する宮が、古いもののとなりに同じ形で建てなおされる。このならわしは690年にさかのぼり、62回目の建てなおしは2013年に行われた。古い建物は神を移したあとでだけ取りこわされ、古いヒノキは、たとえば宇治橋の前の大きな鳥居に使いなおされる。',
        'ニウ・ウェイホアやロバート・スタンバーグのような研究者は、西洋の創造性の定義は新しさと過去を破ることを強める傾向があり、東アジアの伝統的な見方は、受けつがれたものを新しくし、読みなおし、みがくことをより強めると指摘する。これは伝統の大きな傾向で、一人ひとりについての決まりではない。',
        null,
        '中国の画家と書家は写して学んだ。謝赫の「六法」（500年ごろ）の六つめは「古典の名作を写すこと」だった。ハーバート・ジャイルズが引く後の書き手は「本当の写しとは、線ではなく、絵の考えを学ぶことだ」と注意した：何人もの画家が同じ師を学んだが「それぞれ自分のやり方で」学んだ。',
        '1774年、ジョシュア・レイノルズは学生に「天才でさえ、少なくともふつうそうよばれるものは、まねの子だ」と言い、借りない画家は「自分をまねるしかなくなる」と言った。偉大な作品は、伝統の上に立ちながら同時にそれを破ることが多い。だから、どちらの見方も一つだけでは話の半分を見落とす。'],
      r: {
        2: ['Suppose a young poet writes about a lonely night in a modern city and deliberately borrows one well-known line from a thousand-year-old poem about autumn loneliness, so that readers hear the old poem behind the new scene. Which practice is this closest to?',
          'Honkadori: borrowing a line from a famous older poem and giving it a new meaning in a new setting',
          ['Plagiarism, because any borrowed line is theft', 'Exact copying, because nothing new is added', 'Shikinen Sengu, because it rebuilds a poem every 20 years'],
          'Honkadori works only because readers know the older poem: the new poem gains depth from the echo, and the change of setting creates the new meaning. Reynolds made a similar point: borrowing that is fitted into your own work "with no seam or joining appearing" is invention, not mere theft.']
      },
      rj: {
        2: ['若い詩人が、いまの町のさびしい夜について書き、秋のさびしさをうたった千年前の有名な歌の一節をわざと借り、読む人が新しい場面のうしろに古い歌を聞くようにしたとする。これはどのやり方にいちばん近い？',
          '本歌取り：有名な古い歌の一節を借り、新しい場面で新しい意味をあたえる',
          ['盗作。借りた一節はどれもぬすみだから', 'そっくり写すこと。新しいものが何も加わらないから', '式年遷宮。20年ごとに歌を建てなおすから'],
          '本歌取りは、読む人が古い歌を知っているからこそ働く：新しい歌はこだまから深みを得て、場面のちがいが新しい意味をつくる。レイノルズも似たことを言った：自分の作品に「つなぎ目が見えないように」はめこんだ借りものは、ただのぬすみではなく発明だ。']
      },
      x: [['According to Herbert Giles, what were the six canons of painting set out by Xie He?',
          'Rhythmic vitality, anatomical structure, conformity with nature, suitability of colouring, artistic composition, and copying of classical masterpieces',
          ['Speed, size, price, fame, novelty and rebellion', 'Using only black ink, never copying, and painting only from dreams', 'Six rules for building shrines every 20 years'],
          'The list joins qualities we might call creative, like rhythmic vitality, with the study of earlier masters. In this tradition, copying is not the opposite of creativity but one of its foundations.'],
        ['What does the Japan Tourism Agency text on Ise Jingu say the 20-year rebuilding helps to make sure of, besides keeping the buildings fresh?',
          'That many ancient techniques of shrine building continue to be handed on from generation to generation',
          ['That the shrine can change its shape each time', 'That no wood is ever reused', 'That tourists can enter the inner sanctuary'],
          'Because each generation of carpenters actually builds the shrine, the skill lives in people, not only in documents. Repetition here is a way of keeping creative knowledge alive.']],
      xj: [['ハーバート・ジャイルズによると、謝赫がしめした絵の六法とは何？',
          '気韻生動（リズムのある生気）、骨法（骨組み）、自然に合うこと、ふさわしい色、構図、古典の名作を写すこと',
          ['速さ、大きさ、値段、名声、新しさ、反抗', '黒い墨だけを使い、決して写さず、夢だけから描くこと', '20年ごとに神社を建てる六つの決まり'],
          'この表は、リズムのある生気のような、創造的とよびそうな質と、前の師の学びを一つにする。この伝統では、写すことは創造性の反対ではなく、その土台の一つだ。'],
        ['観光庁の伊勢神宮の文は、20年ごとの建てなおしが、建物を新しく保つほかに何を確かにすると言う？',
          '神社を建てる多くの古い技が、世代から世代へ受けつがれつづけること',
          ['神社が毎回形を変えられること', '木が決して使いなおされないこと', '観光客が奥の正殿に入れること'],
          'どの世代の大工も実際に神社を建てるので、技は書きものだけでなく人の中に生きる。ここでくり返しは、創造の知識を生かしつづける方法だ。']],
      f: { tm: 'Example: "Tradition: my family’s New Year soup. Its heart is eating together and wishing each other a good year. Renewal: my sister no longer eats meat, so this year we will make a mushroom broth, and each person will add one topping that stands for a wish and say it aloud. The bowl changes; the heart stays."',
        tmj: '例：「伝統：うちのお正月のスープ。その心は、一緒に食べて、たがいによい年をねがうこと。新しくするやり方：姉はもう肉を食べないので、今年はきのこのだしにし、一人ひとりがねがいを表す具を一つ加えて声に出して言う。おわんは変わり、心は残る。」',
        refs: ['W. Niu and R. J. Sternberg (2002), Contemporary Studies on the Concept of Creativity: the East and the West, Journal of Creative Behavior 36(4)', 'T. I. Lubart (1999), Creativity Across Cultures, in R. J. Sternberg (ed.), Handbook of Creativity, Cambridge University Press', 'H. A. Giles (1918), An Introduction to the History of Chinese Pictorial Art, 2nd ed. (archive.org copy)'] },
      ...RD(src('Japan Tourism Agency multilingual text database, "Ise Jingu (long version)" (Mie, 2018)', '観光庁 多言語解説文データベース「伊勢神宮（詳細版）」（三重、2018年）', 'https://www.mlit.go.jp/tagengo-db/en/H30-00745.html', 5,
          'When did the Shikinen Sengu begin, and what happens to the old buildings and their wood? What does the text say the custom keeps alive?',
          '式年遷宮はいつ始まり、古い建物とその木はどうなる？ この文は、このならわしが何を生かしつづけると言う？'),
        src('Ise-Shima Tourism, "What exactly is the Shikinen Sengu?"', '伊勢志摩観光「式年遷宮とは何か」', 'https://www.iseshima-kanko.jp/en/highlights/sengu_eg', 5,
          'Over how many years do the ceremonies run? What part do local residents and supporters play?',
          '儀式は何年にわたって行われる？ 地元の人や支える人はどんな役目をもつ？'),
        src('H. A. Giles, An Introduction to the History of Chinese Pictorial Art (2nd ed., 1918), pp. 27–30 on Xie He and his Six Canons', 'H・A・ジャイルズ『中国絵画史入門』（第2版、1918年）27〜30ページ、謝赫と六法', 'https://archive.org/details/introductiontohi00gileiala', 10,
          'Copy the Six Canons. What two methods of copying, lin and mu, does Giles describe? Copy the sentence about "true copying".',
          '六法を書きうつす。ジャイルズがえがく二つの写し方、臨と摹は何？「本当の写し」についての文を書きうつす。'),
        src('Joshua Reynolds, Seven Discourses on Art, Discourse VI (delivered 10 December 1774), on imitation', 'ジョシュア・レイノルズ『絵画論（七つの講演）』第6講（1774年12月10日）、まねについて', GB(2176), 61,
          'What two opposite opinions about imitation does Reynolds reject? Copy "Nothing can come of nothing" and the sentence calling genius "the child of imitation". When does borrowing become plagiarism, in his view?',
          'レイノルズは、まねについてのどんな二つの反対の意見をしりぞける？「無からは何も生まれない」と、天才を「まねの子」とよぶ文を書きうつす。彼の考えでは、借りることはいつ盗作になる？'),
        tb('an', '13.1', 'What Is Religion?', '13-1-what-is-religion', 35,
          'How does the section define ritual? Using its ideas, explain why a community might rebuild a shrine in exactly the same form.',
          'この節は儀礼をどう定める？ その考えを使い、共同体が神社をまったく同じ形で建てなおすわけを説明する。')),
      px: [['What is Shikinen Sengu?', 'Rebuilding Ise Jingu’s main shrines in the same form every 20 years.', '690 to 2013.'],
        ['What view of creativity is common in East Asian traditions?', 'Skilled renewal and reinterpretation of what has been handed down.', 'Renewal.'],
        ['What is honkadori?', 'Borrowing a line from a famous older poem and giving it a new meaning.', 'An echo.'],
        ['What is "true copying", according to the writer quoted by Giles?', 'Studying the thought, not the lines, of a picture.', 'Thought.'],
        ['What did Reynolds call genius?', 'The child of imitation.', '1774.'],
        ['Write a short paragraph: choose a tradition you know and describe how to renew it while keeping its heart.', 'Example: "We keep the New Year soup but change the broth and add wishes."', 'Heart stays.']],
      pxj: [['式年遷宮とは？', '伊勢神宮のおもな宮を、20年ごとに同じ形で建てなおすこと。', '690年から2013年。'],
        ['東アジアの伝統でよく見られる創造性の見方は？', '受けつがれたものを、うまく新しくし、読みなおすこと。', '新しくする。'],
        ['本歌取りとは？', '有名な古い歌の一節を借り、新しい意味をあたえること。', 'こだま。'],
        ['ジャイルズが引く書き手によると「本当の写し」とは？', '線ではなく、絵の考えを学ぶこと。', '考え。'],
        ['レイノルズは天才を何とよんだ？', 'まねの子。', '1774年。'],
        ['短い段落で書く：知っている伝統を一つえらび、心を残しながら新しくする方法をえがく。', '例：「お正月のスープは残し、だしを変えてねがいを加える。」', '心は残る。']]
    },
    las270u13: {
      w: ['Jennifer Mueller, Shimul Melwani and Jack Goncalo ran two experiments. In the first, 73 participants were randomly assigned to feel uncertain (they were told extra pay would be decided by a random lottery) or not. On an implicit association test, the uncertain group linked creativity more than practicality with words like "vomit", "poison" and "agony", even though they said openly that they valued creativity.',
        null,
        null,
        'The authors explain that "the more novel an idea, the more uncertainty can exist about whether an idea is practical, useful, error free, and reliably reproduced". A creative idea has no track record, so endorsing it can mean risk, failure and social rejection.',
        'Familiar ideas are easier to judge and feel safe, and the people who did well under the old way often resist. In 1513 Machiavelli wrote that "there is nothing more difficult to take in hand, more perilous to conduct, or more uncertain in its success, than to take the lead in the introduction of a new order of things", because the innovator has as enemies all who did well under the old order and only "lukewarm defenders" in those who may do well under the new.'],
      wj: ['ジェニファー・ミューラー、シムル・メルワニ、ジャック・ゴンカロは二つの実験をした。一つめでは、73人の参加者を、不確かに感じる組（追加の謝礼がでたらめのくじで決まると言われた）とそうでない組に、くじでふり分けた。潜在連合テストで、不確かな組は、口では創造性を大事にすると言いながら、「嘔吐」「毒」「苦しみ」のような言葉を、実用性より創造性に結びつけた。',
        null,
        null,
        '著者たちは「考えが新しいほど、それが実用的か、役立つか、まちがいがないか、たしかにくり返せるかについての不確かさが大きくなりうる」と説明する。創造的な考えには実績がないので、それを支持することは、危なさ、失敗、まわりからの拒絶を意味しうる。',
        'なじみのある考えは判断しやすく安全に感じられ、古いやり方でうまくいっていた人はよく反対する。1513年、マキャヴェッリは「新しい秩序を先頭に立って取り入れることほど、手をつけるのがむずかしく、進めるのが危なく、成功が不確かなものはない」と書いた。改革する人には、古い秩序でうまくいっていた人すべてが敵になり、新しい秩序でうまくいくかもしれない人は「生ぬるい味方」にすぎないからだ。'],
      r: {
        1: ['Imagine a teacher who says that creativity is the most important goal of school, yet praises students who are neat and agreeable and is often annoyed by one student who keeps asking "why must we do it this way?". What does the 1995 study by Westby and Dawson suggest about this teacher?',
          'Like many teachers in the study, they may value creativity in words while disliking the traits, such as questioning rules and independence, that often come with it',
          ['The teacher has proved that the questioning student is not creative', 'The teacher must be unusual, since teachers in the study liked creative traits most', 'Asking questions has nothing to do with creativity'],
          'Westby and Dawson found that the traits teachers listed for their favourite students were mostly the opposite of creative traits, while their least favourite students showed more of them. Knowing this pattern helps teachers and students notice when "creative" quietly means "pleasant and obedient".'],
        2: ['Your club must choose between two fundraisers: a bake sale like last year, or a new "repair café" where members fix neighbours’ broken things for donations. Most members say the repair café is interesting but feel uneasy about it. What is the fairest way to decide?',
          'Separate the uneasy feeling from how useful the idea could be, list what is actually unknown, and run a small one-day trial before deciding',
          ['Choose the bake sale, because the uneasy feeling proves the new idea is bad', 'Choose whichever idea the loudest member prefers', 'Reject both ideas until there is no uncertainty at all'],
          'Mueller and colleagues showed that uncertainty can make people react against creative ideas without noticing. Naming the feeling, then testing small, turns a vague worry into information, so the idea is judged on evidence rather than discomfort.']
      },
      rj: {
        1: ['先生が、創造性は学校のいちばん大事な目標だと言いながら、きちんとして素直な生徒をほめ、「どうしてこのやり方でないといけないの？」と聞きつづける生徒によくいらだつとする。ウェストビーとドーソンの1995年の研究は、この先生について何を示す？',
          '研究の多くの先生と同じように、口では創造性を大事にしながら、決まりを問うことや独立心のような、創造性によくともなう特徴をきらっているのかもしれない',
          ['先生は、問う生徒が創造的でないことを証明した', '研究の先生は創造的な特徴をいちばん好んだので、この先生はめずらしいにちがいない', '問うことは創造性と関係がない'],
          'ウェストビーとドーソンは、先生が好きな生徒にあげた特徴は、ほとんど創造的な特徴の反対で、いちばん好きでない生徒のほうが創造的な特徴を多く示すことを見つけた。この型を知ると、先生も生徒も「創造的」がこっそり「感じがよく従順」を意味するときに気づける。'],
        2: ['クラブが二つの資金集めからえらばなければならない：去年と同じお菓子の販売か、会員が近所の人のこわれた物を寄付と引きかえに直す新しい「リペア・カフェ」か。多くの会員は、リペア・カフェはおもしろいと言いながら、落ちつかなく感じている。いちばん公平な決め方は？',
          '落ちつかない気持ちを、考えがどれほど役立ちうるかと分け、本当にわからないことを書き出し、決める前に一日だけ小さくためす',
          ['お菓子の販売をえらぶ。落ちつかない気持ちが、新しい考えが悪い証拠だから', 'いちばん声の大きい会員が好む考えをえらぶ', '不確かさがまったくなくなるまで、どちらもしりぞける'],
          'ミューラーたちは、不確かさが、気づかないうちに人を創造的な考えに反発させることを示した。気持ちに名前をつけ、小さくためすと、ぼんやりした心配が情報に変わり、考えは不快さでなく証拠で判断される。']
      },
      x: [['In Mueller and colleagues’ second experiment, what idea did participants evaluate, and what happened to those made less tolerant of uncertainty?',
          'A running shoe with nanotechnology that adjusts fabric thickness to cool the foot and reduce blisters; they showed the bias against creativity and were worse at recognizing the idea as creative',
          ['A new phone app; they rated it more creative than everyone else', 'A painting by a famous artist; they refused to look at it', 'A cheaper bus ticket; they rated it as dangerous'],
          'A separate group had rated the shoe as highly creative, novel and practical. That people under uncertainty saw it as less creative shows that the bias does not only reduce liking for new ideas; it can stop people from even recognizing them.'],
        ['In Act IV of Ibsen’s An Enemy of the People (1882), why does the town meeting declare Dr Stockmann "an enemy of the people"?',
          'He insists that the town’s Baths are polluted and then attacks "the compact majority" that refuses to hear an unwelcome truth',
          ['He has stolen money from the Baths', 'He has refused to treat patients', 'He wants to build a second, competing spa'],
          'Stockmann’s discovery threatens the town’s income, so the meeting turns against the messenger. The play shows how a group can punish a new and uncomfortable idea even when it is true, the same dynamic the lecture traces in schools and organizations.']],
      xj: [['ミューラーたちの二つめの実験で、参加者はどんな考えを評価し、不確かさにたえにくくされた人には何が起きた？',
          '足を冷やし、まめをへらすために布の厚さを変えるナノ技術のランニングシューズ。彼らは創造性への偏見を示し、その考えを創造的だと見分けるのが下手になった',
          ['新しい電話のアプリ。ほかのだれよりも創造的だと評価した', '有名な画家の絵。見ることをこばんだ', 'もっと安いバスの切符。危ないと評価した'],
          '別の組は、このくつをとても創造的で、新しく、実用的だと評価していた。不確かさの中の人がそれをより創造的でないと見たことは、偏見が新しい考えへの好みをへらすだけでなく、それを見分けることさえさまたげうると示す。'],
        ['イプセン『民衆の敵』（1882年）の第4幕で、町の集会がストックマン医師を「民衆の敵」とするのはなぜ？',
          '町の温泉がよごれていると言いはり、さらに、つごうの悪い真実を聞こうとしない「かたまった多数派」を攻めるから',
          ['温泉のお金をぬすんだから', '患者をみるのをこばんだから', '競争する二つめの温泉をつくりたいから'],
          'ストックマンの発見は町の収入をおびやかすので、集会は知らせた人に向かう。この劇は、新しく不快な考えが本当でも、集団がそれを罰しうることを示す。この講が学校や組織にたどるのと同じ動きだ。']],
      f: { tm: 'Example: "Idea I rejected quickly: my friend’s suggestion that our study group meet at 7 a.m. instead of 9 p.m. It felt wrong, mostly because none of us are morning people. Small test: two morning meetings next week, then we compare how many pages we covered and how tired we felt with two evening meetings. If mornings lose, we drop it with evidence."',
        tmj: '例：「すぐにしりぞけた考え：勉強会を夜9時でなく朝7時にしようという友だちの提案。ちがうと感じたのは、ほとんど、だれも朝が得意でないからだった。小さなためし方：来週、朝の会を2回し、夜の会2回と、進んだページの数とつかれ方をくらべる。朝が負けたら、証拠をもってやめる。」',
        refs: ['E. L. Westby and V. L. Dawson (1995), Creativity: Asset or Burden in the Classroom?, Creativity Research Journal 8(1)', 'J. S. Mueller, S. Melwani and J. A. Goncalo (2012), The Bias Against Creativity: Why People Desire but Reject Creative Ideas, Psychological Science 23(1)', 'B. M. Staw (1995), Why No One Really Wants Creativity, in C. M. Ford and D. A. Gioia (eds), Creative Action in Organizations, Sage'] },
      ...RD(src('J. S. Mueller, S. Melwani and J. A. Goncalo, "The Bias Against Creativity: Why People Desire but Reject Creative Ideas" (2012), the whole article (Cornell eCommons copy)', 'J・S・ミューラー、S・メルワニ、J・A・ゴンカロ「創造性への偏見：人はなぜ創造的な考えをのぞみながらしりぞけるのか」（2012年）の全文（コーネル大学の保管庫の写し）', 'https://ecommons.cornell.edu/items/7c4941a2-c741-4201-93ee-538739cf33fa', 32,
          'What paradox does the article try to explain? How was uncertainty created in each experiment? Why did the authors use an implicit test as well as asking people directly?',
          'この論文はどんな矛盾を説明しようとする？ それぞれの実験で、不確かさはどうつくられた？ 著者たちはなぜ、直接聞くだけでなく潜在的なテストも使った？'),
        src('Niccolò Machiavelli, The Prince (1513, trans. W. K. Marriott), Chapter VI', 'ニッコロ・マキャヴェッリ『君主論』（1513年、W・K・マリオット英訳）第6章', GB(1232), 10,
          'Copy the sentence about introducing "a new order of things". Why, according to Machiavelli, are the innovator’s friends only lukewarm?',
          '「新しい秩序」を取り入れることについての文を書きうつす。マキャヴェッリによると、改革する人の味方はなぜ生ぬるいだけなのか？'),
        src('Henrik Ibsen, An Enemy of the People (1882, trans. R. Farquharson Sharp), Acts IV and V', 'ヘンリック・イプセン『民衆の敵』（1882年、R・ファーカーソン・シャープ英訳）第4幕と第5幕', GB(2446), 88,
          'How do the chairman and the newspaper men keep Stockmann from talking about the Baths? Copy his line about "the compact majority". In Act V, what does Stockmann decide to do, and what does he mean by "the strongest man in the world"? Is he a creative truth-teller, a difficult person, or both?',
          '議長と新聞の人たちは、ストックマンが温泉について話すのをどうふせぐ？「かたまった多数派」についての彼のせりふを書きうつす。第5幕で、ストックマンは何をすると決め、「世界でいちばん強い人」とはどういう意味か？ 彼は創造的に真実を言う人か、むずかしい人か、それとも両方か？'),
        tb('mk', '10.5', 'Stages in the Consumer Adoption Process for New Products', '10-5-stages-in-the-consumer-adoption-process-for-new-products', 11,
          'What are the stages of adoption and the adopter groups? Which group would you be in for a new idea at school or work, and why?',
          '受け入れの段階と、受け入れる人の組は何？ 学校や職場の新しい考えについて、あなたはどの組に入り、それはなぜ？'),
        qp('mk', 10, 'ad', 'Answer two discussion questions, then describe one new idea you once resisted and what finally changed your mind.', '話し合いの問いを二つ答え、かつて反対した新しい考えを一つと、最後に考えを変えたものをえがく。')),
      px: [['What did the 2012 study find?', 'Under uncertainty, people show a hidden bias against creative ideas.', 'Hidden.'],
        ['How did the researchers make people feel uncertain in the first experiment?', 'They told them extra pay would be decided by a random lottery.', 'A lottery.'],
        ['Why do creative ideas cause uncertainty?', 'They are new, so no one can be sure they will work.', 'No track record.'],
        ['What did Machiavelli say about introducing a new order of things?', 'Nothing is more difficult, perilous or uncertain, because its enemies are strong and its friends lukewarm.', '1513.'],
        ['How can you judge a new idea more fairly?', 'Separate the uneasy feeling from its usefulness and test it small.', 'Feeling vs use.'],
        ['Write a short paragraph: recall an idea you rejected quickly and describe a small test of it.', 'Example: "We will try two morning meetings and compare."', 'Test small.']],
      pxj: [['2012年の研究は何を見つけた？', '不確かさの中で、人は創造的な考えへのかくれた偏見を示す。', 'かくれている。'],
        ['一つめの実験で、研究者はどうやって人を不確かに感じさせた？', '追加の謝礼がでたらめのくじで決まると伝えた。', 'くじ。'],
        ['創造的な考えはなぜ不確かさを生む？', '新しいので、うまくいくとだれもたしかに言えないから。', '実績なし。'],
        ['マキャヴェッリは新しい秩序を取り入れることについて何と言った？', 'これほどむずかしく、危なく、不確かなものはない。敵は強く、味方は生ぬるいから。', '1513年。'],
        ['新しい考えをもっと公平に判断するには？', '落ちつかない気持ちを役立ちぐあいと分け、小さくためす。', '気持ちと役立ち。'],
        ['短い段落で書く：すぐにしりぞけた考えを思い出し、それを小さくためす方法をえがく。', '例：「朝の会を2回ためしてくらべる。」', '小さくためす。']]
    },
    las270u14: {
      w: ['Ginamarie Scott, Lyle Leritz and Michael Mumford reviewed 70 studies of creativity training. Well-designed programs reliably improved creative performance, so creativity is not a fixed gift but a set of skills that can grow.',
        'Mika Koivisto and Simone Grassini compared 256 people with three chatbots (ChatGPT-3, ChatGPT-4 and Copy.ai) on unusual uses for a rope, a box, a pencil and a candle. On average the chatbots scored higher, but the single best ideas mostly came from people: a chatbot reached the top score in only a few cases.',
        null,
        'The most effective programs in the 2004 review taught concrete thinking skills, such as finding and defining the real problem, combining concepts and judging ideas, and gave realistic practice with them, rather than only encouraging people to relax or express themselves.',
        'Anil Doshi and Oliver Hauser asked 293 writers to write an eight-sentence story alone, with one AI idea, or with up to five. With five ideas, stories were rated 8.1% more novel overall; among the least creative writers the gain was 10.7%, while the most creative writers barely changed.'],
      wj: ['ジナマリー・スコット、ライル・レリッツ、マイケル・マンフォードは、創造性の訓練の研究70件をまとめた。よく設計されたプログラムは、創造的な成果をたしかに高めた。だから創造性は決まった才能ではなく、のびる技の集まりだ。',
        'ミカ・コイヴィストとシモーネ・グラッシーニは、256人と三つのチャットボット（ChatGPT-3、ChatGPT-4、Copy.ai）を、ロープ、箱、えんぴつ、ろうそくのめずらしい使い道でくらべた。平均ではチャットボットのほうが高かったが、いちばんよい考えはほとんど人から出た：チャットボットが一番になったのは数回だけだった。',
        null,
        '2004年のまとめでいちばん効いたプログラムは、本当の問題を見つけて定めること、考えを組み合わせること、考えを判断することのような具体的な考える技を教え、現実に近い練習をさせた。ただ気を楽にしたり自分を表したりするようにすすめるだけではなかった。',
        'アニル・ドシとオリバー・ハウザーは、293人の書き手に、8文の物語を、一人で、AIの考え一つと、五つまでとともに書いてもらった。五つの考えがあると、物語は全体で8.1％新しいと評価された。いちばん創造的でない書き手では10.7％のびたが、いちばん創造的な書き手はほとんど変わらなかった。'],
      r: {
        2: ['Your class team asks the same popular AI tool for slogan ideas, and you learn that every other team in the class is using the same tool for the same task. What risk does the 2024 writing study point to, and what is the best response?',
          'The slogans may end up similar to everyone else’s; use the AI ideas only as a starting point, then push each one in your own direction and add ideas the AI did not give',
          ['There is no risk, because AI ideas are always more original than human ones', 'The slogans will be worse, so the team should ban AI completely', 'The only risk is that the tool will be slow on the day'],
          'Doshi and Hauser found that AI-assisted stories were more similar to each other than stories written alone: writers anchored on the ideas they were shown. Each writer may gain, while the group as a whole loses variety. Treating AI output as raw material, not the answer, keeps both benefits.']
      },
      rj: {
        2: ['クラスのチームが、同じ人気のAIの道具に標語の案を聞き、クラスのほかのどのチームも同じ課題に同じ道具を使っていると知ったとする。2024年の書く研究はどんな危なさを指し、いちばんよい対し方は？',
          '標語がほかのみんなのものと似てしまうかもしれない。AIの案は出発点にだけ使い、それぞれを自分の方向へおし進め、AIが出さなかった案も加える',
          ['危なさはない。AIの案はいつも人の案より独創的だから', '標語は悪くなるので、チームはAIを完全に禁じるべき', 'ただ一つの危なさは、その日に道具がおそいこと'],
          'ドシとハウザーは、AIの助けで書いた物語は、一人で書いた物語より、たがいに似ていることを見つけた：書き手は見せられた案に引きずられた。一人ひとりは得をしても、集団全体では多様さを失う。AIの出力を答えでなく材料としてあつかうと、両方のよさを保てる。']
      },
      x: [['In Koivisto and Grassini’s 2023 study, which four everyday objects did humans and chatbots find unusual uses for?',
          'A rope, a box, a pencil and a candle',
          ['A brick, a paper clip, a shoe and a cup', 'A chair, a phone, a key and a spoon', 'A tyre, a book, a sock and a bottle'],
          'Using the same four objects for everyone let the authors compare responses directly, scored both by human raters and by a computer measure of how far an idea is from the object in meaning.'],
        ['In the 2023 study, what phrase did the chatbots use much more often than the 256 human participants?',
          '"DIY" (do it yourself), which the chatbots used 14 times in total and the humans only twice',
          ['"Thank you"', '"I don’t know"', '"Once upon a time"'],
          'The authors had to edit such expressions to compare fairly. Small habits like this show that chatbots also fall into patterns, one reason their ideas can become similar.'],
        ['According to Doshi and Hauser, how did access to five AI ideas affect the novelty of stories by the least creative writers?',
          'It raised their novelty by about 10.7%, more than the gain for writers overall',
          ['It lowered their novelty by half', 'It had no effect at all', 'It made their stories the most novel of all writers'],
          'AI ideas acted like a ladder for writers who started lower, while the most creative writers gained little. That makes AI a possible equalizer for individuals, alongside the risk of sameness for the group.']],
      xj: [['コイヴィストとグラッシーニの2023年の研究で、人とチャットボットは、どの四つの身近な物のめずらしい使い道を考えた？',
          'ロープ、箱、えんぴつ、ろうそく',
          ['レンガ、クリップ、くつ、コップ', 'いす、電話、かぎ、スプーン', 'タイヤ、本、くつした、びん'],
          'みんなに同じ四つの物を使うことで、著者たちは答えをそのままくらべられた。点は、人の評価者と、考えが物から意味でどれほどはなれているかを測るコンピュータの物差しの両方でつけた。'],
        ['2023年の研究で、チャットボットが256人の参加者よりずっと多く使った言葉は？',
          '「DIY」（自分でつくる）。チャットボットは合わせて14回、人は2回だけ使った',
          ['「ありがとう」', '「わかりません」', '「むかしむかし」'],
          '著者たちは、公平にくらべるため、こうした言い方を直さなければならなかった。このような小さなくせは、チャットボットも型にはまることを示し、その案が似てしまうわけの一つになる。'],
        ['ドシとハウザーによると、五つのAIの案があることは、いちばん創造的でない書き手の物語の新しさにどう影響した？',
          '新しさを約10.7％上げ、書き手全体の上がり方より大きかった',
          ['新しさを半分に下げた', 'まったく影響がなかった', '彼らの物語を、全員の中でいちばん新しくした'],
          'AIの案は、低いところから始めた書き手のはしごのように働き、いちばん創造的な書き手はあまり得をしなかった。これでAIは、集団が同じになる危なさとならんで、一人ひとりの差を小さくするものにもなりうる。']],
      f: { tm: 'Example: "Skill: separating idea generation from judging. Task: my team must plan a cheaper end-of-term party. On Monday I will set a timer for ten minutes and write every idea without judging, aiming for twenty. On Tuesday I will judge them with two questions: is it new for us, and does it fit the budget? I will note which idea came from the second half of the list."',
        tmj: '例：「技：考えを出すことと判断することを分ける。課題：チームで、もっと安い学期末のパーティーを計画する。月曜に10分のタイマーをかけ、判断せずにすべての考えを書き、20こをめざす。火曜に二つの問いで判断する：自分たちにとって新しいか、予算に合うか。どの考えがリストの後半から出たかを書いておく。」',
        refs: ['G. Scott, L. E. Leritz and M. D. Mumford (2004), The Effectiveness of Creativity Training: A Quantitative Review, Creativity Research Journal 16(4)', 'M. Koivisto and S. Grassini (2023), Best Humans Still Outperform Artificial Intelligence in a Creative Divergent Thinking Task, Scientific Reports 13', 'A. R. Doshi and O. P. Hauser (2024), Generative AI Enhances Individual Creativity but Reduces the Collective Diversity of Novel Content, Science Advances 10(28)'] },
      ...RD(src('M. Koivisto and S. Grassini, "Best humans still outperform artificial intelligence in a creative divergent thinking task", Scientific Reports 13 (2023), the whole article', 'M・コイヴィストと S・グラッシーニ「創造的な発散思考の課題で、いちばんの人間はまだ人工知能に勝る」（2023年）の全文', 'https://www.nature.com/articles/s41598-023-40858-3', 48,
          'How were the ideas scored? In which cases did a chatbot reach the top score? What do the authors say may change "after half year"?',
          '考えはどう採点された？ どの場合にチャットボットが一番になった？ 著者たちは「半年後」に何が変わるかもしれないと言う？'),
        src('A. R. Doshi and O. P. Hauser, "Generative AI enhances individual creativity but reduces the collective diversity of novel content" (2024), main text (arXiv version)', 'A・R・ドシと O・P・ハウザー「生成AIは一人ひとりの創造性を高めるが、新しい内容の集団の多様さをへらす」（2024年）本文（arXiv 版）', 'https://arxiv.org/abs/2312.00506', 40,
          'What were the three conditions? Which writers gained most and least? How did the authors measure how similar the stories were, and what did they find?',
          '三つの条件は何だった？ どの書き手がいちばん得をし、どの書き手がいちばん得をしなかった？ 著者たちは物語がどれほど似ているかをどう測り、何を見つけた？'),
        tb('ws', '15.7', 'New Developments: The Role of Artificial Intelligence', '15-7-new-developments-the-role-of-artificial-intelligence', 6,
          'What uses of AI in workplace software does the section describe? Which one could help your own creative work, and where would you keep the judging for yourself?',
          'この節は、職場のソフトでのAIのどんな使い方をえがく？ どれが自分の創造的な仕事に役立ち、どこで判断を自分の手に残す？'),
        tb('su', '7.5', 'Problem-Solving', '7-5-problem-solving', 5,
          'What steps of problem-solving does the section list? Which step did the best creativity training programs stress most?',
          'この節は問題解決のどんな手順をあげる？ いちばんよい創造性の訓練は、どの手順をいちばん強めた？'),
        tb('su', '7.6', 'Metacognition', '7-6-metacognition', 14,
          'What is metacognition? Plan how you will check your own progress as you practice one creative skill over the next month.',
          'メタ認知とは？ これから一か月、創造の技を一つ練習するあいだ、自分の進みぐあいをどう確かめるか計画する。')),
      px: [['What did the 2004 review of 70 studies find?', 'Well-designed creativity training improves creative performance.', 'Trainable.'],
        ['What did the 2023 AI study find on the unusual uses test?', 'AI scored higher on average, but the best ideas mostly came from people.', 'Average vs best.'],
        ['What was the downside in the 2024 AI writing study?', 'AI-assisted stories became more similar to each other.', 'Sameness.'],
        ['Which writers gained most from AI ideas?', 'Writers who were less creative to begin with.', 'A ladder.'],
        ['What did the best training programs teach?', 'Concrete skills such as defining the problem, combining ideas and judging them.', 'Skills.'],
        ['Write a short paragraph: pick one skill from this course and plan how you will practice it on a real task this week.', 'Example: "I will write twenty party ideas without judging, then judge them the next day."', 'Practice.']],
      pxj: [['70件の研究の2004年のまとめは何を見つけた？', 'よく設計された創造性の訓練は、創造的な成果を高める。', '訓練できる。'],
        ['2023年のAIの研究は、めずらしい使い道のテストで何を見つけた？', '平均ではAIが高かったが、いちばんよい考えはほとんど人から出た。', '平均といちばん。'],
        ['2024年のAIと書く研究での、悪い点は？', 'AIの助けで書いた物語が、たがいに似てきた。', '同じになる。'],
        ['AIの案からいちばん得をしたのはどの書き手？', 'もともと創造性が低めだった書き手。', 'はしご。'],
        ['いちばんよい訓練は何を教えた？', '問題を定める、考えを組み合わせる、判断するなどの具体的な技。', '技。'],
        ['短い段落で書く：この科目から技を一つえらび、今週の本当の課題でどう練習するか計画する。', '例：「パーティーの案を判断せずに20こ書き、次の日に判断する。」', '練習。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las270', '2027-04', {
  "las270u1": { q: {
    3: "It is too old and too famous to count as new work",
    4: "Everyday creativity at home, such as cooking a new dish from leftovers in the fridge"
  }, x: {
    0: "An original must be written in Latin and follow the rules of the ancient poets, while an imitation may use any modern language",
    2: "It must be made and tested by a university laboratory before anyone can apply for it"
  } },
  "las270u2": { q: {
    1: "How quickly you answer compared with others in the room",
    2: "Always first, before any others",
    3: "Very high, because there are six ideas, and flexibility counts only the total number of answers given in the time",
    4: "It produces too few ideas to be useful in real life"
  }, x: {
    0: "He could not form any associations at all, because his mind went blank each time he read one of the words",
    1: "Nothing at all; the scores stayed exactly the same whatever the time limit was set to"
  } },
  "las270u3": { q: {
    0: "Hold the candle by hand against the wall until the wax drips and sticks it there",
    1: "Fixing broken objects so that they work exactly the way they did before they broke",
    3: "They have no matches to light the candle with at all",
    4: "Wait until someone buys a waterproof phone case at a shop in town, because objects can only ever be used for the purposes that they were made for"
  }, x: {
    0: "He never managed to join them by himself, so after the first hour of failed attempts Köhler had to hand him a longer stick that was already joined",
    1: "Chica did not want the fruit that day, because she had already eaten enough"
  } },
  "las270u4": { q: {
    0: "Dream, sleep, wake, eat, and then start again the next day",
    1: "Checking the final answer carefully to make sure that it is correct",
    2: "No break at all, working straight through the task"
  }, x: {
    0: "From Plato, who said ideas came from the gods during sleep, and that a thinker should simply stay in bed and wait until the gods sent down the answer in a dream",
    1: "As a machine that never stops counting, adding each new idea to a list that grows longer every day of a person’s life"
  } },
  "las270u5": { q: {
    1: "They make tasks easier, so people finish faster and feel less tired",
    3: "It blocks every path, so the mind cannot move in any direction at all",
    4: "50, with no set pattern at all"
  }, x: {
    0: "Easy, medium and hard constraints, sorted by how long each one takes to learn, how many people can manage it, and how much it costs the team in money",
    1: "By following Western rules of rhyme closely in every single line of the poem"
  } },
  "las270u6": { q: {
    0: "Money had no effect at all on either version of the problem, so people solved both at the same speed",
    1: "Working with experts who told them the right answer before they began the task",
    2: "Only famous people are creative, because fame gives them confidence and money to try"
  }, x: {
    1: "Free time with no reward of any kind, given to everyone equally at the end of the task"
  } },
  "las270u7": { q: {
    0: "Famous people never fail, because every work they make becomes a hit from the start"
  }, x: {
    0: "Only a few famous people ever had a hot streak, and theirs always came at the very start of their careers, when they were youngest and had produced the fewest works",
    1: "A single test of copper wire, after which Edison chose copper at once because it was the cheapest metal he could buy"
  } },
  "las270u8": { q: {
    0: "Both produced the same number of ideas, but the groups felt happier at the end",
    1: "Banning criticism so that every idea is accepted without any comment from others",
    2: "Skip idea generation and vote on the first suggestion, so that the meeting can finish quickly without any arguments",
    4: "Functional fixedness; give everyone more rules about how to use the report template and the shared software"
  }, x: {
    0: "Children turned faster only when they were paid a few cents for each turn, and competition alone had no effect on any of them at all",
    1: "Brain scans of racing cyclists taken before and after each race, showing which parts of the brain worked hardest when they rode against others"
  } },
  "las270u9": { q: {
    0: "By a computer program that designed new kinds of fasteners for jackets",
    2: "Impact was random, and it had nothing to do with which ideas were combined in each paper",
    4: "Avoid new people and read only within your own narrow field of study"
  }, x: {
    0: "Pencils could not be patented at all under the law of the time, because they were far too common and cheap to count as inventions of any kind in the eyes of the court",
    1: "Growing small plants on a fabric base and then drying them so that their seeds harden into tiny hooks"
  } },
  "las270u10": { q: {
    0: "It had no hallways, so everyone had to walk through each other’s rooms all day long",
    1: "It had no engineers of its own, so its companies hired all of them from abroad",
    2: "Nothing changed in how often the people talked",
    3: "A music school for the children of the city’s many factory workers and clerks",
    4: "One big open hall with no walls or private spaces at all, so that everyone can see and hear everyone else all day long while they work"
  }, x: {
    0: "Meetings were held only in the director’s office, where the head of each lab reported its progress once a month to everyone else in the building",
    1: "With video cameras in every room that recorded faces all day, which the researchers then watched and counted by hand"
  } },
  "las270u11": { q: {
    0: "Copying another person's idea and then saying that it is your own work",
    1: "Social loafing: engineers worked less hard in the 1980s and 1990s because they were in large teams, so nobody felt personally responsible for finishing the app or even starting it",
    4: "Nobody wanted to talk to people far away"
  }, x: {
    0: "Only 3, all in physics, because the other fields such as medicine and biology had no inventions that were worth counting at that time"
  } },
  "las270u12": { q: {
    0: "A festival with fireworks held at Ise Shrine every summer for visitors",
    2: "Exact copying, because nothing new is added when a line is taken word for word from an older poem",
    3: "By using only computers and never looking at any older works by masters",
    4: "They are exactly the same, so the choice between them does not matter at all"
  }, x: {
    0: "Six rules for building shrines every 20 years, written down so that the carpenters would follow them exactly each time, from cutting the wood to raising the roof",
    1: "That no wood from the old buildings is ever reused anywhere else in Japan, so that the old shrine is fully destroyed each time"
  } },
  "las270u13": { q: {
    0: "Creative ideas are always bad, so people are right to reject them quickly",
    1: "Asking questions has nothing to do with creativity, so the study says nothing about this teacher, and the student should simply learn to follow the rules like the other students do",
    2: "Choose whichever idea the loudest member prefers, because a strong voice usually shows the strongest commitment to the club, and arguing about feelings only wastes the meeting’s time",
    3: "They are copies of old ideas, so people know they fail"
  }, x: {
    0: "A cheaper bus ticket for students; they rated it as dangerous and refused to discuss it any further, but they still recognized it as creative and liked it just as much as the other participants did",
    1: "He has refused to treat patients who cannot pay him, and the town says that he cares only about money and not about the health of the people"
  } },
  "las270u14": { q: {
    0: "Creativity cannot be changed by any training at all, whatever its design",
    1: "AI could not do the test at all, because it does not understand objects",
    2: "The only risk is that the tool will be slow or offline on the day of the competition, so the team should prepare all of its slogans a whole week early and not worry about anything else",
    3: "Copying AI answers word for word and memorizing them carefully for later tests and exams",
    4: "Nobody gained anything at all from the AI ideas"
  }, x: {
    1: "\"Thank you\" and \"please\", which the chatbots used in almost every single answer that they gave",
    2: "It had no effect at all on novelty, but it made their stories much shorter and plainer"
  } }
}, {
  "las270u1": { q: {
    0: "値段が高く、作るのに長い時間と多くのお金がかかったこと",
    1: "ビッグC：家の中の問題を解いたので、歴史に残る大きな創造性になる",
    3: "もとの絵が古すぎて、もう価値がないから"
  }, x: {
    0: "独創的な作品はいつも模倣より長く、ページ数が多いほど、より独創的だとみなされ、短い作品はみな模倣とされる"
  } },
  "las270u2": { q: {
    1: "ほかの人より、どれだけ速く答えを書けるかということ。速いほど点が高い",
    2: "いつも最初の、いちばん上のところ",
    3: "アイデアが6つあるので、とても高い。柔軟性は、時間内に出した答えの数だけで決まるから",
    4: "知能と同じもので、テストの点数が同じだから"
  }, x: {
    0: "連想が毎回すべてちがい、同じ言葉から同じ考えが出ることは一度もなく、心がいつも新しい道を通っているように見えたこと",
    1: "アイデアの数だけがふえ、独創性の点には何の変化もなかった"
  } },
  "las270u3": { q: {
    0: "ろうそくを手で持ち、ろうがたれて壁にくっつくまでずっと待つ",
    1: "こわれた物を直して、もととまったく同じように使えるようにすること",
    3: "マッチがなく、ろうそくに火をつけられないから",
    4: "電話にいちばんくわしい人だけに聞き、その人が言う使い方だけをためす。物はそれぞれ作られた目的にしか使えないので、ほかの使い道は考えなくてよいから"
  }, x: {
    0: "かわりに近くの木の枝を折り、それを長い棒として使ってさくの外の果物をとった。2本の棒はつながなかった",
    1: "チカは果物をほしくなかったので、箱を動かして使う理由が何もなかったから"
  } },
  "las270u4": { q: {
    1: "最後の答えを、まちがいがないかもう一度よく確かめること",
    2: "コーヒーを飲んで、しっかり目をさますこと"
  }, x: {
    0: "チャールズ・ダーウィンから。考えは実験室で、机に向かって何時間も長く働いているときにだけ来て、外を歩いているときには決して来ないと言った",
    1: "決して数えるのをやめない機械として。新しい考えを毎日リストに足していき、リストは一生のあいだ長くなりつづける"
  } },
  "las270u5": { q: {
    1: "課題をやさしくするので、早く終わり、あまりつかれないから",
    3: "すべての道をふさぐので、心がどこにも動けなくなってしまうから"
  }, x: {
    0: "法・道徳・宗教の制約。それぞれ国、家、寺が人にかけるもので、どれも創造性をいつも強くおさえてしまう",
    1: "西洋の韻の決まりにしたがい、行の終わりの言葉の音を、すべてきれいにそろえることで"
  } },
  "las270u6": { q: {
    0: "お金はいつも人を速くし、どちらの版でもまったく同じだけよく効いた",
    1: "専門家といっしょに、同じ部屋のその場で働いたこと",
    3: "一度もなく、どの場合もお金はいつも人を遅くした"
  }, x: {
    0: "ためしたすべての課題への、形のあるお金や品物のごほうびと、成績の表",
    1: "ごほうびなしの自由時間を、全員に同じだけあたえるしくみ"
  } },
  "las270u7": { q: {
    0: "だれでも才能は同じで、生まれたときの差はまったくない"
  }, x: {
    0: "波は長く働いたことだけで起きた。作品をたくさん作った人ほど、波が何度も来て、年をとるほど大きくなったので、ふやすことがいちばんの説明になった",
    1: "銅線の一回だけの試験。いちばん安い金属だったので、ほかのものはためさずにすぐに選んだ"
  } },
  "las270u8": { q: {
    0: "どちらも同じ数だったが、グループのほうがずっと楽しく、満足していた",
    1: "批判を禁じて、どんな考えにもほかの人が何も言わないようにする決まりのこと",
    2: "アイデア出しをとばし、最初に出た案にすぐ全員で手をあげて投票し、会議をできるだけ早く終わらせて解散する",
    4: "社会的促進。全員をこんだ部屋に集め、時間を決めていっしょに働かせ、だれが書いたかは見せない"
  }, x: {
    0: "どの子も競争にまったく影響されず、一人でもとなりに人がいても、いつも同じ速さでリールを回しつづけた",
    1: "観客のすきな選手についての調査と、どの選手がいちばん多くの人に応援されたかを、レースごとに数えた記録"
  } },
  "las270u9": { q: {
    0: "化学の研究室での偶然で、薬がこぼれて布がくっついた",
    2: "影響はでたらめで、論文が何と何を組み合わせたかとは、まったく関係がないことがわかった",
    4: "新しい人をさけ、自分の分野の本だけをくり返し読む"
  }, x: {
    0: "発明者が裁判の前に死んだので、特許をもつ人がいなくなり、家族もだれも権利を主張できなかったから。鉛筆と消しゴムの組み合わせそのものとは関係がない",
    1: "布の上で小さな植物をたくさん育て、そのたねをかわかしてかたい小さなかぎにする"
  } },
  "las270u10": { q: {
    0: "ろうかがなく、人がほかの部屋を通りぬけるしかなかったから",
    1: "転職を法律で禁じていて、人が一つの会社に一生いるしかなかったから",
    3: "町の工場で働く人たちの子どものために建てた音楽学校",
    4: "全員に入口の別々な閉じた個室をあたえ、ほかのグループの人に一日じゅう会わずに、ひとりで働けるようにする"
  }, x: {
    0: "会議は所長の部屋だけで開き、そこで毎月それぞれの研究室の長が、建物の全員に進み具合をまとめて報告した",
    1: "社員が家で書いた日記で、その日にだれと何分話したかを、毎晩自分で思い出して書いてもらい、研究者がそれを手で数えて表にした"
  } },
  "las270u11": { q: {
    0: "1人がたくさんのことを、一度にまとめて発見すること",
    1: "社会的手抜き：1980年代の技術者は大きなチームの中であまり働かなかったので、だれも自分の責任と感じず、アプリを作り終えなかった"
  }, x: {
    0: "3例だけで、すべて物理学。ほかの分野には同時の発明や発見はひとつもなかった"
  } },
  "las270u12": { q: {
    0: "伊勢神宮で毎年夏に開かれる、花火と踊りのある大きな祭り",
    3: "人の作品をまったく見ず、自分だけで自由に好きなように書く",
    4: "まったく同じもので、どちらを選んでもかまわないし、作品も何も変わらない"
  }, x: {
    0: "20年ごとに神社を建てる六つの決まりで、大工が木を切るところから屋根を上げるまで、毎回その通りにしたがうためのもの",
    1: "神社が毎回形を変えられ、新しい様式や材料を自由にためすことができること"
  } },
  "las270u13": { q: {
    0: "創造的なアイデアはいつも悪いので、人がさけるのは当然だった",
    1: "問うことは創造性と関係がないので、この研究はこの先生について何も言っておらず、生徒はほかの生徒と同じように、ただ先生の決まりにだまってしたがえばよい",
    2: "いちばん声の大きい会員が好む考えをえらぶ。声の大きさが、クラブへのいちばん強い思いを示すし、気持ちについて話し合うのは会議の時間のむだだから",
    3: "いつも高すぎて、実行するためのお金がまったくたりないから"
  }, x: {
    0: "有名な画家の古い絵。不確かさにたえにくくされた人は、絵を見ることをこばんだが、それでもほかの人と同じくらい創造的だと答え、偏見はまったく見せなかった",
    1: "温泉のお金をぬすみ、町の人に知られないようにずっとかくしていたことが、集会でみんなの前でわかってしまったから"
  } },
  "las270u14": { q: {
    0: "創造性は生まれつきで、どんな訓練でもまったく変えられない",
    1: "AIはテストができず、どんな物の使い道の答えも一つも出せないまま終わった",
    2: "ただ一つの危なさは、その日に道具がおそいか止まること。だから一週間前に標語をすべて作っておけば、ほかには何も心配しなくてよく、AIの案もそのまま使ってよい",
    3: "AIの答えをそのまま写し、次のテストのためにまるごと全部覚えておくこと"
  }, x: {
    1: "「ありがとう」。チャットボットはほとんど毎回の答えでこの言葉を使い、人は一度も使わなかった"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las270', '2027-04', {
  "las270u1": {"now":["A new app design is called creative because it is both original and useful.","Researchers define creativity as new and useful together. Both parts still matter in judging ideas."],"nowj":["新しいアプリのデザインが、独自で役に立つので創造的と言われる。","研究者は創造性を、新しくて役に立つことと定義する。アイデアを判断するとき今も、両方が大事だ。"]},
  "las270u2": {"now":["A job interview asks you to list unusual uses for a paper clip.","Guilford's divergent thinking tests measure how many varied ideas you produce. Such tasks are still used in tests and training."],"nowj":["就職の面接で、クリップのめずらしい使い道を並べるよう言われる。","ギルフォードの拡散的思考のテストは、どれだけ多様なアイデアを出すかをはかる。こうした課題は今も、テストや訓練で使われる。"]},
  "las270u3": {"now":["You use a phone case as a stand because you see it beyond its usual role.","Duncker's candle problem showed functional fixedness blocks solutions. Seeing objects in new ways still unlocks ideas."],"nowj":["スマホケースを、ふだんの役割をこえて見てスタンドに使う。","ダンカーのろうそく問題は、機能的固着が解決をはばむと示した。物を新しい目で見ることは今も、アイデアを開く。"]},
  "las270u4": {"now":["A solution comes to you in the shower after you stop working on a problem.","Poincaré's insight came while stepping onto a bus. Incubation still helps creative breakthroughs."],"nowj":["問題から離れたあと、シャワー中に解決策を思いつく。","ポアンカレのひらめきは、バスに乗る瞬間に来た。あたためる時間は今も、創造の突破口を助ける。"]},
  "las270u5": {"now":["A designer creates a strong logo using only two colors.","Dr. Seuss wrote a classic with only 50 words. Constraints still spark creativity."],"nowj":["デザイナーが、2色だけで力強いロゴを作る。","ドクター・スースは50語だけで名作を書いた。制約は今も、創造性を引き出す。"]},
  "las270u6": {"now":["A company offers big bonuses for new ideas, but ideas get less creative.","Glucksberg found rewards can hurt performance on creative tasks. Intrinsic motivation still drives the best ideas."],"nowj":["会社が新しいアイデアに大きなボーナスを出すが、アイデアの創造性が下がる。","グラックスバーグは、ごほうびが創造的な課題の成績を下げうると見つけた。内からのやる気は今も、最高のアイデアを生む。"]},
  "las270u7": {"now":["A photographer takes hundreds of shots to get one great picture.","Bach and Edison produced huge amounts, and their best came from quantity. Volume still raises the chance of a hit."],"nowj":["写真家が、1枚の名作のために何百枚も撮る。","バッハとエジソンは大量に作り、最高の作品は量から生まれた。量は今も、当たりの確率を上げる。"]},
  "las270u8": {"now":["Team members write ideas alone first, then share them.","Brainstorming in groups often produces fewer ideas than individuals working alone. Brainwriting still beats talking all at once."],"nowj":["チームのメンバーが、まず1人でアイデアを書き、それから共有する。","集団のブレインストーミングは、1人ずつ考えるより少ないアイデアしか出さないことが多い。書いて出すやり方は今も、いっせいに話すより勝る。"]},
  "las270u9": {"now":["Engineers design a waterproof surface inspired by lotus leaves.","De Mestral invented Velcro after studying burrs. Nature still inspires inventions."],"nowj":["技術者が、ハスの葉をヒントに水をはじく表面を設計する。","デ・メストラルは、ひっつき虫を調べてマジックテープを発明した。自然は今も、発明のヒントになる。"]},
  "las270u10": {"now":["A company designs an open office so teams from different areas meet by chance.","MIT's Building 20 mixed fields and sparked many inventions. Chance encounters still fuel innovation."],"nowj":["会社が、ちがう部署のチームが偶然出会えるよう開かれた職場を作る。","MITのビルディング20は分野を混ぜ、多くの発明を生んだ。偶然の出会いは今も、イノベーションを生む。"]},
  "las270u11": {"now":["Two companies release similar products at about the same time.","Bell and Gray filed for the telephone on the same day. When the pieces are ready, multiple discovery still happens."],"nowj":["2つの会社が、ほぼ同時に似た製品を出す。","ベルとグレイは、同じ日に電話の書類を出した。部品がそろうと、同時の発見は今も起こる。"]},
  "las270u12": {"now":["Master craftspeople pass on skills by rebuilding things with apprentices.","Ise Shrine is rebuilt every 20 years, keeping craft knowledge alive. Practice still preserves skill better than documents."],"nowj":["名人の職人が、弟子とともに作りなおすことで技を伝える。","伊勢神宮は20年ごとに建てなおされ、技の知恵を生かし続ける。実践は今も、文書より技をよく残す。"]},
  "las270u13": {"now":["A manager says they want new ideas but rejects the most unusual one.","Mueller found people hold a hidden bias against creativity when uncertain. Being open to new ideas still takes effort."],"nowj":["上司が新しいアイデアがほしいと言いながら、いちばん変わった案を退ける。","ミューラーは、不確かなとき人が創造性へのかくれた偏見を持つと見つけた。新しいアイデアに心を開くことは今も、努力が要る。"]},
  "las270u14": {"now":["A student uses AI to generate many rough ideas, then refines the best one.","Creativity can be trained, and AI can help with variety. Human judgment still decides what is good."],"nowj":["学生がAIで多くの荒いアイデアを出し、いちばんよいものを練り上げる。","創造性は育てられ、AIは多様さを助けられる。何がよいかは今も、人の判断が決める。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las270', '2027-04', {
  "las270u1": {"2":["A grandmother invents a new way to fold dumplings for her family. Why does the Four C model matter?","It shows creativity is not only for geniuses",["It proves only experts are creative","It ranks countries by creativity","It shows creativity cannot be learned"],"Before models like this, \"creativity\" often meant only the work of famous geniuses. By naming mini-c, little-c and Pro-c, Kaufman and Beghetto showed that ordinary people create at their own level, and that every Big-C career grows out of these smaller levels. That makes creativity something people can study and practise."],"3":["An art student paints a perfect copy of a famous painting. Why is the copy not creative, by the standard definition?","It may be skillful, but it is not new",["It is not useful","It is too old and too famous to count as new work","It was not sold"],"A skilful copy can be useful, for example for learning or decoration, but it fails the \"new\" test. In 1759 the poet Edward Young put it this way: an original \"grows, it is not made\", while imitations are \"a sort of Manufacture\" built from materials not the author’s own."]},
  "las270u2": {"2":["Mina lists uses for a brick for ten minutes. Where in her list do original ideas tend to appear?","Later, after the obvious ones",["Always first, before any others","Only in the middle","They never appear"],"The first answers to come to mind are the most familiar ones, shared by many people. Researchers call the later rise in originality the \"serial order effect\". A 2020 meta-analysis found that longer time limits raised originality scores but not fluency or flexibility, which fits this pattern."],"4":["A team brainstorms 200 ideas but never picks or builds any of them. Why is divergent thinking not the whole of creativity?","Good ideas must also be selected and developed",["It produces too few ideas to be useful in real life","It only works for children","It is the same as intelligence"],"A long list of ideas is only raw material. Creative work also needs convergent steps: choosing the promising ideas, testing them and developing them. Divergent thinking is a useful first step because you cannot choose a great idea if you only ever produce one."]},
  "las270u3": {"1":["Mina needs a hammer and never thinks of using her heavy shoe. What is functional fixedness?","Difficulty seeing other uses for an object once we know its usual purpose",["Fixing broken objects so that they work exactly the way they did before they broke","A rule for using tools safely","Thinking very creatively"],"Duncker named the effect in 1945. Once an object has a known function, that function tends to \"fix\" how we see it. Wolfgang Köhler had noticed something similar with chimpanzees on Tenerife: a box with another ape lying on it was treated as a seat, not as a tool, until the ape got off."]}
}, {
  "las270u1": {"2":["おばあさんが、家族のためにぎょうざの新しい包み方を考え出す。4つのCのモデルが大事なのはなぜ？","創造性が天才だけのものではないと示すから",["専門家だけが創造的だと証明するから","国を創造性で順位づけるから","創造性は学べないと示すから"],"このようなモデルの前、「創造性」はしばしば有名な天才の仕事だけを指した。ミニc・リトルc・プロcに名前をつけることで、カウフマンとベゲットは、ふつうの人もその人の段階で創り、すべてのビッグCの道のりはこの小さな段階から育つことを示した。だから創造性は、学び、練習できるものになる。"],"3":["美術の学生が、有名な絵を完ぺきに写してかく。標準の定義で、その写しが創造的でないのはなぜ？","うまくても、新しくないから",["役に立たないから","もとの絵が古すぎて、もう価値がないから","売れなかったから"],"うまい写しは、学ぶためや飾りとして役に立つことはあるが、「新しい」の物差しに合わない。1759年、詩人エドワード・ヤングはこう書いた：独創的な作品は「育つもので、作られるものではない」。いっぽう模倣は、自分のものでない材料から組み立てる「一種の製造品」だ。"]},
  "las270u2": {"2":["ミナがレンガの使い道を10分間並べる。独創的なアイデアは、リストのどこに出やすい？","ありきたりの答えのあと、後のほう",["いつも最初の、いちばん上のところ","真ん中だけ","出てこない"],"最初に浮かぶ答えはいちばんおなじみで、多くの人が同じものを出す。研究者は、あとほど独創性が上がることを「順番の効果」とよぶ。2020年のメタ分析は、長い制限時間は独創性の点を上げたが、流暢性や柔軟性は上げなかったと見つけた。これはこのパターンに合う。"],"4":["チームが200のアイデアを出すが、1つも選ばず形にもしない。拡散的思考が創造性のすべてでないのはなぜ？","よいアイデアは選んで育てる必要もあるから",["アイデアが少なすぎるから","子どもにしか使えないから","知能と同じもので、テストの点数が同じだから"],"アイデアの長いリストは材料にすぎない。創造的な仕事には収束の段階も要る：見こみのあるアイデアをえらび、試し、育てること。発散的思考が役に立つ最初の一歩なのは、アイデアを一つしか出さないなら、すばらしいものをえらべないから。"]},
  "las270u3": {"1":["ミナはかなづちがほしいのに、重い靴を使うことを思いつかない。機能的固着とは？","ふつうの目的を知ると、物のほかの使い道が見えにくくなること",["こわれた物を直して、もととまったく同じように使えるようにすること","道具を安全に使う決まり","とても創造的に考えること"],"ドゥンカーは1945年にこの効果に名をつけた。物の決まった働きを知ると、その働きが物の見え方を「固定」しがちになる。ヴォルフガング・ケーラーはテネリフェ島のチンパンジーで似たことに気づいていた：別のサルが上に寝ている箱は、そのサルがおりるまで、道具ではなく座る所としてあつかわれた。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las270', '2027-04', {"las270u2":{"x":{"1":["In idea-generating tasks, people usually give common answers first and more unusual ones later. If you give people more time, which score would you expect to rise most?","Originality, because the unusual ideas come late",["Only the speed of the first answer, because people are less rushed when the time is longer","Nothing at all","Only the number of common ideas"],"Said-Metwaly and colleagues' 2020 meta-analysis of 12 studies found longer time limits raised originality, with no significant difference in fluency or flexibility. This fits the serial order effect."]}},"las270u4":{"x":{"0":["A scientist says his best ideas never came at his desk, but after he had studied a problem thoroughly and then went for a slow walk in the hills on a sunny day. Which stages of creative thought does this describe?","Preparation, then incubation, then illumination",["Only verification, because he checked his ideas carefully again and again while walking in the hills","Only luck","Copying, then selling"],"Graham Wallas (1926) took these three stages from Hermann Helmholtz's 70th-birthday speech and added a fourth, verification."]}},"las270u6":{"1":["Writers write a poem, then spend a few minutes ranking reasons for writing. One group ranks outside reasons, such as money and fame; another ranks inner ones, such as enjoying words. Then they write a second poem. Following the intrinsic motivation principle, what would you predict?","The outside-reasons group's second poems are judged less creative",["The outside-reasons group writes better poems, because thinking about money and fame makes people try much harder","No difference","Both groups improve equally"],"Teresa Amabile's 1985 experiment found this: just a few minutes of thinking about outside reasons lowered judged creativity."],"x":{"0":["A teacher wants to keep children's natural interest in drawing. Which kind of reward is least likely to undermine it?","Sincere, specific praise that tells them what they did well, not used to control them",["A sticker promised in advance for every drawing they finish, given each time they hand one in","Money for each finished picture","A prize only for the best drawing in class"],"Deci, Koestner and Ryan (2001) found that verbal rewards like positive feedback usually raised intrinsic motivation, unless given in a controlling style, while expected tangible rewards undermined it, especially for children."],"1":["A school ranks students on a creative project, and only the top three get a prize. Most students do not win. Why might this arrangement hurt their interest the most?","The reward feels controlling and, for most students, also signals failure",["Because prizes are always too small to matter to anyone, whatever they are","Because the students did not know about the prize","Because the top three get bored"],"Deci, Koestner and Ryan (2001) found that performance-contingent rewards in which not everyone gets the maximum reward were the most damaging to intrinsic motivation."]}},"las270u8":{"0":["Researchers compare groups of four brainstorming together with four people who each work alone and then pool their ideas. In the group, only one person can speak at a time, and people may hold back ideas for fear of judgment. Which would you expect to produce more ideas?","The four working alone, then pooled",["The real group, because hearing others always sparks many more ideas than anyone could think of alone","Both the same","Neither would produce ideas"],"In 1958, Taylor, Berry and Block at Yale found these \"nominal groups\" produced about twice as many ideas as real brainstorming groups."],"x":{"0":["Children turn fishing reels as fast as they can, sometimes alone and sometimes side by side with another child. Half get faster with a competitor, a quarter get too excited and slow down, and a quarter barely change. What does this suggest about the effect of others on performance?","Others' presence often helps, but the effect depends on the person and situation",["Other people always make everyone slower, because they are distracting in every kind of task that exists","Others never matter","Only money matters"],"Norman Triplett's 1898 experiment with 40 children found this pattern. It is the opposite of social loafing and shows that group effects depend on the situation."]}},"las270u9":{"2":["Researchers sort scientific papers by how they combine earlier work: completely conventional, conventional with a small unusual combination, or mostly strange combinations. Following the idea that creativity needs both new and understandable, which would you expect to be cited most?","Mostly conventional work with a small unusual combination",["Mostly strange combinations, because the newest and most unusual ideas are always the ones that get noticed","Completely conventional work","All the same"],"Uzzi and colleagues' 2013 study of about 18 million papers found exactly this. Too familiar is boring; too strange is hard to understand."]},"las270u10":{"x":{"0":["A cramped old research building has small labs, and people often prop their doors open to get air. Many later say they learned about others' work there by chance. Why might open doors have mattered?","Anyone walking the corridors could see other projects, which led to chance encounters and ideas",["Open doors kept the building cool, and a cooler building is the only thing that makes people more creative","Open doors let managers watch everyone","They made the labs quieter"],"MIT speakers in 1998 recalled Building 20 this way: \"as you wandered down the corridors, you saw what was going on in the rooms.\""]}},"las270u11":{"x":{"0":["Historians list 148 cases where two or more people made the same invention or discovery independently, across mathematics, medicine, physics and other fields. What does this suggest?","Once the needed knowledge, tools and problems exist, an invention is in a sense ready to happen",["That inventors often copy each other in secret, so all of these cases must really be cases of theft and lies","That only lone geniuses invent","That such cases are extremely rare"],"Ogburn and Thomas listed 148 cases in 1922 and noted the list could be extended. Many patent applications are refused because the same idea is already patented."]}},"las270u12":{"x":{"0":["A classical Chinese list of six canons for painting includes rhythmic vitality, structure, fidelity to nature, color, composition, and copying classical masterpieces. What does including copying suggest about creativity in that tradition?","Copying earlier masters is a foundation of creativity, not its opposite",["That painters in that tradition were not creative at all, because real creativity means never learning from anyone","That only copying mattered","That color was forbidden"],"Xie He set out the six canons; Herbert Giles translated them. Like the rebuilding of Ise Shrine every 20 years, this view places mastery of the past inside creativity."]}},"las270u13":{"0":["In an experiment, people randomly made to feel uncertain still say they value creativity. But on a test of automatic word associations, they link creative ideas with words like \"poison\" and \"agony\". What does this suggest?","Under uncertainty, people can hold a hidden bias against creative ideas",["That everyone always chooses creative ideas when they are given a free choice between new and old ones","That creative ideas really are harmful","That uncertainty makes people more creative"],"Mueller, Melwani and Goncalo (2012) found this implicit bias. It helps explain why organizations that say they want creativity often reject creative ideas."],"x":{"0":["Experts rate a new running shoe as highly creative and practical. People who have just been made to feel uncertain then judge the same shoe. Following the hidden bias against creativity, what would you predict?","They rate it as less creative and are worse at recognizing it as creative at all",["They rate it as more creative than the experts did, because uncertainty makes people open to new things","They rate it the same","They refuse to look at it"],"In Mueller and colleagues' second experiment (2012), the shoe used nanotechnology to adjust fabric thickness to cool the foot. The bias did not only reduce liking for new ideas; it stopped people from recognizing them."]}},"las270u14":{"0":["A review of 70 studies looks at creativity training programs that teach concrete skills, such as finding the real problem, combining ideas and judging them, with realistic practice. If creativity were a fixed gift, what would the review find?","Little or no improvement; finding real gains instead shows creativity can be trained",["Large gains in every program, because any training at all makes people creative even if it is badly designed","Gains only for children","Losses in creativity"],"Scott, Leritz and Mumford (2004) found that well-designed training improves creative performance, with moderate to large effects. Creativity is a set of skills that can grow."],"1":["Chatbots and 256 people listed unusual uses for everyday objects. Chatbots produce fluent, typical-but-varied answers quickly; a few people have truly rare ideas. What pattern of scores would you expect?","Chatbots higher on average, but the very best ideas mostly from people",["Every person scores higher than every chatbot, because machines cannot think of anything new at all","Exactly the same scores","Chatbots cannot answer"],"Koivisto and Grassini (2023) compared 256 people with ChatGPT-3, ChatGPT-4 and Copy.ai: the chatbots scored higher on average, but a chatbot reached the top score in only a few cases."],"4":["Writers write a short story with or without five AI-generated ideas to start from. The AI ideas are decent but rarely brilliant. Which writers would you expect to gain the most?","Writers who were less creative to begin with",["The most creative writers, because they know best how to use any tool they are given","Nobody","Only professional novelists"],"Doshi and Hauser (2024) found stories with five AI ideas were rated 8.1% more novel overall and 10.7% among the least creative writers, while the most creative barely changed. But the AI-assisted stories were more similar to each other."],"x":{"0":["To compare humans and chatbots fairly on unusual uses, researchers gave everyone the same four everyday objects: a rope, a box, a pencil and a candle. Why use the same objects for everyone?","So differences in scores come from who answered, not from some objects being easier",["Because these four objects were the only ones that the chatbots had ever seen in their training data","To make the test shorter","Because humans asked for them"],"Koivisto and Grassini (2023) scored answers by human raters and by a computer measure of semantic distance. Holding the task fixed is a basic control."],"1":["In a study, chatbots used the phrase \"DIY\" 14 times in their answers about unusual uses, while 256 humans used it only twice. What does a habit like this suggest about AI ideas?","Chatbots fall into repeated patterns, which can make their ideas similar to each other",["That chatbots are much more practical and creative than any human could ever hope to be","That humans dislike building things","That the test was unfair to humans"],"Koivisto and Grassini (2023) had to edit such expressions to compare fairly. Repeated patterns are one reason AI-assisted work can become more alike."]}}}, {"las270u2":{"x":{"1":["アイデアを出す課題では、人はふつう、よくある答えを先に、めずらしい答えをあとに出す。時間を長くすると、どの点がいちばん上がりそう？","独創性。めずらしい考えはあとから来るから",["時間が長いとあせらないので、最初の答えの速さだけ","まったく何も上がらない","よくある考えの数だけ"],"サイード＝メトワリたちの2020年のメタ分析（12の研究）では、長い制限時間は独創性を上げ、流暢性と柔軟性には意味のあるちがいはなかった。順番の効果に合う。"]}},"las270u4":{"x":{"0":["ある科学者は、いちばんよい考えは机では来ず、問題をしっかり調べたあと、晴れた日に丘をゆっくり歩いているときに来たと言う。これは創造的な考えのどの段階をあらわす？","準備、それからあたため、それからひらめき",["丘を歩きながら何度もていねいに考えを確かめたので、検証だけ","運だけ","写して、売る"],"グレアム・ウォーラス（1926年）は、この三つの段階をヘルマン・ヘルムホルツの70歳の祝いの話からとり、四つめの検証を足した。"]}},"las270u6":{"1":["書き手が詩を書き、書く理由を数分ならべかえる。一つの組はお金や名声のような外の理由を、もう一つの組は言葉を楽しむような内の理由をならべる。それから2つめの詩を書く。内からの動機の原則から、何が予想できる？","外の理由の組の2つめの詩は、創造的でないと判断される",["お金や名声を考えると人はずっとがんばるので、外の理由の組のほうがよい詩を書く","ちがいはない","二つの組とも同じだけよくなる"],"テレサ・アマビールの1985年の実験でそうなった。外の理由を数分考えるだけで、創造性の評価が下がった。"],"x":{"0":["先生は、子どもが絵をかくことへのもともとの興味を守りたい。どんなごほうびが、いちばんそこないにくい？","何がよかったかを具体的に伝える、しめつけないほめ言葉",["かき終えるたびにわたすと前もって約束した、1まいごとのシール","1まいごとのお金","クラスでいちばんの絵だけの賞"],"デシ、コーストナー、ライアン（2001年）は、ほめる返しのような言葉のごほうびは、しめつける言い方でなければふつう内からの動機を上げ、予告された物のごほうびは、とくに子どもで下げると見つけた。"],"1":["学校が創造的な課題で生徒に順位をつけ、上の3人だけが賞をもらう。ほとんどの生徒はもらえない。なぜこのしくみは興味をいちばんそこないうる？","ごほうびがしめつけに感じられ、多くの生徒には失敗の合図にもなるから",["賞はどんなものでも、いつも小さすぎて、だれにとっても意味がないから","生徒が賞を知らなかったから","上の3人があきるから"],"デシ、コーストナー、ライアン（2001年）は、成績しだいで全員は最高のごほうびをもらえないしくみが、内からの動機をいちばんそこなうと見つけた。"]}},"las270u8":{"0":["研究者が、いっしょにブレインストーミングする4人の組と、一人ずつ考えてあとでアイデアを合わせる4人をくらべる。組では一度に一人しか話せず、評価がこわくてアイデアをひかえる人もいる。どちらが多くのアイデアを出しそう？","一人ずつ考えてあとで合わせた4人",["ほかの人の話を聞くと、いつも一人では思いつけないほど多くのアイデアが出るので、本物の組","どちらも同じ","どちらもアイデアを出さない"],"1958年、イェール大学のテイラー、ベリー、ブロックは、この「名目の組」が本物のブレインストーミングの組の約2倍のアイデアを出すと見つけた。"],"x":{"0":["子どもがつりのリールをできるだけ速く回す。一人のときと、ほかの子ととなり合うときがある。半分は相手がいると速くなり、4分の1は興奮しすぎておそくなり、4分の1はほとんど変わらない。これは、ほかの人が成果にあたえる影響について何を示す？","ほかの人がいるとよく助けになるが、効果は人と場面による",["ほかの人は気が散るので、どんな種類の作業でも、いつもみんなをおそくする","ほかの人はまったく関係ない","お金だけが関係する"],"ノーマン・トリプレットの1898年の40人の子どもの実験でこうなった。社会的手抜きの反対で、グループの効果は場面によることを示す。"]}},"las270u9":{"2":["研究者が、科学の論文を、前の研究の組み合わせ方で分ける：まったくおなじみ、おなじみに少しめずらしい組み合わせ、ほとんど奇妙な組み合わせ。創造性には新しさと分かりやすさの両方が要るという考えで、どれがいちばん引用されそう？","ほとんどおなじみで、少しめずらしい組み合わせを加えたもの",["いちばん新しくめずらしい考えがいつも注目されるので、ほとんど奇妙な組み合わせ","まったくおなじみのもの","みな同じ"],"ウッツィたちの2013年の約1800万本の論文の研究がそうなった。おなじみすぎるとたいくつ、奇妙すぎると分かりにくい。"]},"las270u10":{"x":{"0":["せまい古い研究の建物は研究室が小さく、人はよく空気のためにドアをあけたままにした。のちに多くの人が、そこで偶然ほかの人の仕事を知ったと言う。ドアがあいていたことが、なぜ大事だったのかもしれない？","廊下を歩くだれもがほかの計画を見られ、偶然の出会いと考えが生まれたから",["ドアをあけると建物がすずしくなり、すずしい建物だけが人をもっと創造的にするから","管理職がみんなを見張れたから","研究室が静かになったから"],"1998年の MIT の話し手は、20号館をこうふり返った：「廊下をぶらつくと、部屋で何が起きているか見えた」。"]}},"las270u11":{"x":{"0":["歴史家は、二人以上が別々に同じ発明や発見をした例を、数学・医学・物理学などから148例あげる。これは何を示す？","必要な知識・道具・問題がそろうと、発明はある意味で起きる準備ができている",["発明者はよくひそかにまねし合うので、これらの例は本当はすべて盗みだということ","ひとりの天才だけが発明するということ","そうした例はとてもめずらしいということ"],"オグバーンとトーマスは1922年に148例をあげ、表はのばせると書いた。同じ考えがもう特許になっているので、ことわられる特許の申しこみも多い。"]}},"las270u12":{"x":{"0":["中国の古典の絵の六つのきまりには、リズムのある生気・骨組み・自然に合うこと・色・構図・古典の名作を写すことがある。写すことが入っているのは、その伝統の創造性について何を示す？","前の師を写すことは、創造性の反対ではなく、その土台の一つ",["本当の創造性とはだれからも学ばないことなので、その伝統の画家は少しも創造的でなかった","写すことだけが大事だった","色が禁じられていた"],"謝赫が六法をしめし、ハーバート・ジャイルズが訳した。伊勢神宮の20年ごとの建てかえのように、この見方は、過去の技をきわめることを創造性の中に置く。"]}},"las270u13":{"0":["実験で、くじで不確かに感じるようにされた人は、口では創造性を大事にすると言う。だが自動的な言葉の結びつきのテストでは、創造的な考えを「毒」「苦しみ」のような言葉と結びつける。これは何を示す？","不確かなとき、人は創造的な考えへのかくれた偏見をもちうる",["新しいものと古いものから自由に選べるとき、だれでもいつも創造的な考えを選ぶということ","創造的な考えは本当に害があるということ","不確かさは人をもっと創造的にするということ"],"ミューラー、メルワニ、ゴンカロ（2012年）がこのかくれた偏見を見つけた。創造性がほしいと言う組織が、創造的な考えをよくことわるわけを説明する助けになる。"],"x":{"0":["専門家は、新しいランニングシューズをとても創造的で実用的だと評価する。そのあと、不確かに感じるようにされたばかりの人が同じくつを判断する。創造性へのかくれた偏見から、何が予想できる？","創造的でないと評価し、そもそも創造的だと見分けるのが下手になる",["不確かさは人を新しいものに開くので、専門家より創造的だと評価する","同じに評価する","見ることをこばむ"],"ミューラーたちの二つめの実験（2012年）では、くつは足を冷やすため布の厚さを変えるナノ技術を使っていた。偏見は新しい考えへの好みをへらすだけでなく、見分けることもさまたげた。"]}},"las270u14":{"0":["70の研究のまとめが、本当の問題を見つける・考えを組み合わせる・判断するなどの具体的な技を、現実に近い練習で教える創造性の訓練を調べる。もし創造性が決まった才能なら、まとめは何を見つける？","ほとんどのびない。本当にのびたことは、創造性が訓練できることを示す",["どんな訓練でも、たとえ設計が悪くても人は創造的になるので、すべてのプログラムで大きくのびる","子どもだけのびる","創造性が下がる"],"スコット、レリッツ、マンフォード（2004年）は、よく設計された訓練が創造的な成果を中くらいから大きく高めると見つけた。創造性はのびる技の集まりだ。"],"1":["チャットボットと256人が、身近な物のめずらしい使い道をあげた。チャットボットは、すらすらとよくあるけれど幅のある答えを速く出す。少しの人は本当にめずらしい考えをもつ。点はどうなりそう？","平均ではチャットボットが高いが、いちばんよい考えはほとんど人から",["機械は何も新しいことを思いつけないので、すべての人がすべてのチャットボットより高い","まったく同じ点","チャットボットは答えられない"],"コイヴィストとグラッシーニ（2023年）は、256人と ChatGPT-3・ChatGPT-4・Copy.ai をくらべた。平均ではチャットボットが高かったが、一番になったのは数回だけだった。"],"4":["書き手が、AIが出した五つの考えありかなしで短い物語を書く。AIの考えはそこそこよいが、すばらしいことはめったにない。いちばん得をしそうなのはどの書き手？","もともと創造性が低めだった書き手",["どんな道具でもいちばん上手に使えるので、いちばん創造的な書き手","だれも得をしない","プロの小説家だけ"],"ドシとハウザー（2024年）では、五つのAIの考えがあると物語は全体で8.1％、いちばん創造的でない書き手では10.7％新しいと評価され、いちばん創造的な書き手はほとんど変わらなかった。ただし、AIの助けを使った物語はたがいに似ていた。"],"x":{"0":["めずらしい使い道で人とチャットボットを公平にくらべるため、研究者はみんなに同じ四つの身近な物をあたえた：ロープ、箱、えんぴつ、ろうそく。なぜみんなに同じ物を使った？","点のちがいが、物のやさしさではなく、だれが答えたかから来るように",["チャットボットが学習のデータで見たことのある物が、この四つだけだったから","テストを短くするため","人がたのんだから"],"コイヴィストとグラッシーニ（2023年）は、人の評価者と、意味のはなれ具合をはかるコンピュータの物差しで点をつけた。課題をそろえるのは、基本の対照。"],"1":["ある研究で、めずらしい使い道の答えに、チャットボットは「DIY」を14回使い、256人の人は2回だけ使った。このようなくせは、AIの考えについて何を示す？","チャットボットは型にはまり、考えが似てしまうことがある",["チャットボットは、どんな人間よりもずっと実用的で創造的だということ","人は物をつくるのがきらいだということ","テストが人に不公平だったということ"],"コイヴィストとグラッシーニ（2023年）は、公平にくらべるためこうした言い方を直さなければならなかった。くり返しの型は、AIの助けを使った作品が似てくるわけの一つ。"]}}});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('las270', '2027-04', {
  "las270u7": {"3":["A student hears that Edison held over a thousand patents and says, \"He was a genius, so nearly all his ideas worked.\" What does Simonton's research suggest?","He tried a great many ideas, and most never became famous",["He had few ideas, but he chose only the ones sure to work","His success rate rose each year, until every idea worked","He avoided failure by leaving difficult problems to others"],"Edison held 1,093 US patents, and most were rarely used. The chance that one work becomes a hit stays about the same, so people with many hits usually also have many misses."]}
}, {
  "las270u7": {"3":["エジソンが1000をこえる特許をもっていたと聞いて、学生が「天才だから、ほとんどのアイデアが成功したんだ」と言う。サイモントンの研究からは、何が言える？","とても多くを試し、そのほとんどは有名にならなかった",["数は少なかったが、成功が確かなものだけを選んでいた","成功する割合が年ごとに上がり、最後は全部が成功した","むずかしい問題を人にまかせて、失敗をさけていた"],"エジソンの米国の特許は1,093件で、ほとんどはめったに使われなかった。1つの作品が当たる確率はほぼ同じなので、当たりの多い人は、ふつう、はずれも多い。"]}
});
