/* LAS 105 創造技法入門 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101 の4月版と同じ形）。
   1月版で問いは各講5問になっている。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・どの問いにも「なぜ」（w / wj。5問ぶん）。覚えるだけの問いを9つ、初めて見る場面で使う問いに書きかえる（r / rj。TW_EDR。前の版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las105u1・las105u14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm。「ためしてみよう」の素材くじはいまのまま）と講ごとの文献（refs）
   ・講の課題：📜 原典（ウィリアム・ジェイムズ「人間のエネルギー」「偉人とその環境」『心理学原理』第4章「習慣」・フランクリン『自伝』・
     デューイ『思考の方法』・トロロープ『自伝』・レオナルド・ダ・ヴィンチの手記・ポアンカレ「数学における発明」・ライト『ギャズビー』・
     ポー「構成の原理」・ベーコン『ノヴム・オルガヌム』・スマイルズ『自助論』・ダーウィン『自伝』・マルサス『人口論』・
     ナイチンゲール『看護覚え書』・ライト兄弟の手記・ミル『自由論』・ソロー「歩く」）と
     📘 教科書（OpenStax の Entrepreneurship・Psychology 2e・Organizational Behavior・College Success の節と章末の問い）。書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、古い原典は約120語/分、章末の問いは15分）。原典と教科書は英語。
     100年以上前の本は、その時代の見方もふくめて読み、今の研究とくらべる。研究の文献（refs）は Crossref で著者・年・誌名を確かめた。 */
(() => {
  const ID = 'las105', ED = '2027-04', PM = 10;
  const BK = { ent: ['Entrepreneurship', 'entrepreneurship'], psy: ['Psychology 2e', 'psychology-2e'], ob: ['Organizational Behavior', 'organizational-behavior'],
    cs: ['College Success', 'college-success'] };
  const OS = b => 'https://openstax.org/books/' + BK[b][1] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax『${BK[b][0]}』${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = { 'review-questions': 'Review Questions', 'critical-thinking-questions': 'Critical Thinking Questions', 'personal-application-questions': 'Personal Application Questions',
    'discussion-questions': 'Discussion Questions', 'case-questions': 'Case Questions', 'chapter-review-questions': 'Chapter Review Questions',
    'critical-thinking-case': 'Critical Thinking Case', 'managerial-decision-exercises': 'Managerial Decision Exercises', 'rethinking': 'Rethinking' };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const qp = (b, ch, kind, m) => [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, RQ[0], 'tb'],
    [`OpenStax『${BK[b][0]}』第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const D = {
    las105u1: {
      w: ['Bandura broke the goal into steps so small that each one could be done: from watching through a window to holding the snake.',
        'A success you achieve yourself is proof you can trust; praise or stories about others do not show that you can do it.',
        'In PISA 2018 many high-scoring systems reported more fear of failure than the OECD average, so high scores do not bring confidence by themselves.',
        null,
        'Belief follows action: one small finished task is the first rung of guided mastery, while waiting or reading does not build it.'],
      wj: ['バンデューラは目標を、1つずつできるほど小さな段階に分けた。窓ごしに見ることから、ヘビを持つことまで。',
        '自分で達成した成功は、信じられる証拠になる。ほめことばや他人の話は、自分にできることを示さない。',
        'PISA 2018 では、点数の高い多くの国・地域の生徒が OECD 平均より失敗をこわがっていた。高い点数だけでは自信は来ない。',
        null,
        '信念は行動のあとについてくる。やり終えた小さな課題1つが導かれた習熟の1段め。待つことや読むことでは育たない。'],
      r: { 3: ['A student finishes three small drawings this week and then says, "Maybe I can make a poster after all." Which idea from Bandura names this change?', 'Self-efficacy: the belief that you can do it, grown from small successes', ['Design fixation: copying an example', 'The creative cliff illusion: expecting ideas to run out', 'Problem finding: exploring a task before solving it'],
        'The belief changed after small finished tasks, which is how Bandura said self-efficacy grows.'] },
      rj: { 3: ['ある学生が今週、小さな絵を3枚かき終えて「やっぱりポスターも作れるかも」と言いました。この変化を表すバンデューラの考えは？', '自己効力感：できるという信念。小さな成功から育つ', ['デザインの固着：お手本をまねること', '創造性のがけの錯覚：アイデアが尽きると思うこと', '問題発見：解く前に課題をさぐること'],
        '小さな課題をやり終えたあとに信念が変わった。バンデューラの言う自己効力感の育ち方そのもの。'] },
      x: [['William James wrote in 1907 that "we are making use of only a small part of our possible mental and physical resources," and called the problem "the habit of inferiority to our full self." Which idea in this lecture is closest to his?', '"I am not creative" can be a habit of belief, not a fixed limit', ['Creativity is fixed at birth', 'Only geniuses have hidden reserves', 'Rest always works better than effort'],
        'James, like Bandura later, treats the limit as a habit that action can change.'],
        ['In his Autobiography, Benjamin Franklin decided not to attempt all thirteen virtues at once, "but to fix it on one of them at a time." Which method from this lecture does his plan resemble?', 'Guided mastery: master one small step, then move to the next', ['Random entry: pick an unrelated word', 'The Braintrust: candid notes with no power', 'Parallel prototyping: several designs at once'],
        'Franklin, like Bandura, made the whole task possible by doing one manageable part at a time.'],
        ['Mina has not drawn since primary school and wants to make a comic. Which plan follows guided mastery?', 'Copy one panel this week, draw one original panel next week, then a four-panel strip', ['Start a 40-page comic today', 'Wait until she feels talented', 'Only watch videos of professional artists for a month'],
        'Each step is small enough to finish, and each finished step builds the belief needed for the next.']],
      xj: [['ウィリアム・ジェイムズは1907年に「私たちは、心と体の使えるはずの力のほんの一部しか使っていない」と書き、問題を「本来の自分より下にいる習慣」と呼んだ。この講でいちばん近い考えは？', '「自分は創造的じゃない」は、決まった限界ではなく、信じこみの習慣でありうる', ['創造性は生まれつき決まっている', '天才だけがかくれた力をもつ', '休むほうがいつも努力よりよい'],
        'ジェイムズも、のちのバンデューラと同じく、限界を行動で変えられる習慣として見ている。'],
        ['フランクリンは『自伝』で、13の徳をいっぺんにではなく「1つずつ」身につけると決めた。この講のどの方法に似ている？', '導かれた習熟：小さな段階を1つ身につけてから、次へ進む', ['ランダム・エントリー：関係のない語を選ぶ', 'ブレイントラスト：強制する力のない率直な意見', '並行の試作：いくつものデザインを同時に'],
        'フランクリンもバンデューラも、全体を、できる大きさの部分に分けて1つずつ進めた。'],
        ['ミナさんは小学生のころから絵をかいていません。まんがを作りたいと思っています。導かれた習熟にそった計画は？', '今週は1コマを写し、来週は自分の1コマをかき、そのあと4コマまんがにする', ['今日から40ページのまんがを始める', '才能があると感じるまで待つ', '1か月、プロの動画だけを見る'],
        'どの段階もやり終えられる小ささで、やり終えた段階が次に要る自信を育てる。']],
      f: { tm: 'Thing I avoid: drawing. Material from the draw: a paper cup. Step 1: draw the paper cup in two minutes, any quality. Step 2: draw it again from above and from below. Step 3: give three cups faces and make them characters. Step 4: a four-panel comic in which the cup is thrown away and comes back as a flower pot. After step 2 I noticed that I stopped saying "I can’t draw" and started saying "I can’t draw hands yet."',
        tmj: 'さけてきたこと：絵をかくこと。素材くじ：紙コップ。段階1：紙コップを2分でかく（うまさは問わない）。段階2：上から、下からもかく。段階3：3つのコップに顔をつけてキャラクターにする。段階4：捨てられたコップが植木ばちになって帰ってくる4コマまんが。段階2のあと、「絵がかけない」ではなく「手はまだかけない」と言うようになっていた。',
        refs: ['A. Bandura, "Self-efficacy: Toward a unifying theory of behavioral change," Psychological Review 84 (1977), 191–215', 'T. Kelley and D. Kelley, Creative Confidence (2013)', 'OECD, PISA 2018 Results, Volume III: What School Life Means for Students’ Lives (2019)', 'William James, "The Energies of Men" (1907)'] },
      ...RD(src('William James, "The Energies of Men" (1907), the whole essay', 'ウィリアム・ジェイムズ「人間のエネルギー」（1907年）全文（英語）', 'https://psychclassics.yorku.ca/James/energies.htm', 62,
        'James says we usually stop at the "first effective layer" of fatigue, before our "second wind." Write one area of your life where you may stop at the first layer of "I am not good at this," and one small step past it.',
        'ジェイムズは、私たちはふつう「セカンド・ウィンド」の前、疲れの「最初の層」でやめると言う。自分が「これは苦手」の最初の層でやめていそうなことを1つと、その先へ進む小さな一歩を1つ書く。'),
        src('Benjamin Franklin, Autobiography, the plan for "arriving at moral perfection": the thirteen virtues, the little book, and the "speckled ax"', 'ベンジャミン・フランクリン『自伝』の「道徳的な完全さに達する」計画：13の徳、小さな手帳、「まだらの斧」の話（英語）', GB(20203), 23,
          'Why did Franklin fix on one virtue at a time and mark his faults daily in a little book? Compare his plan with Bandura’s guided mastery: write one thing that is the same and one that is different.',
          'フランクリンはなぜ徳を1つずつにしぼり、小さな手帳に毎日まちがいを記したのか。バンデューラの導かれた習熟とくらべ、同じ点と違う点を1つずつ書く。'),
        tb('psy', '6.4', 'Observational Learning (Modeling)', '6-4-observational-learning-modeling', 13,
          'The section explains Bandura’s modeling. How is learning by watching a model different from guided mastery, where you do the small steps yourself?',
          'この節はバンデューラのモデリングを説明している。手本を見て学ぶことは、小さな段階を自分でやる導かれた習熟とどう違うか。'),
        tb('psy', '11.4', 'Learning Approaches', '11-4-learning-approaches', 14,
          'Find how the section defines self-efficacy and locus of control. Which one fits a student who says "I am not creative," and why?',
          '節が自己効力感と統制の所在をどう定義しているか見つける。「自分は創造的じゃない」と言う学生には、どちらが当てはまるか。理由も。'),
        qp('psy', 6, 'review-questions', 15)),
      px: [['Describe Bandura’s guided mastery for a snake phobia in four steps.', 'Watch the snake through a window; stand at the open door; touch the glass, then touch the snake with a glove; finally hold it. Each step is small enough to succeed.', 'Small steps you do yourself.'],
        ['Define self-efficacy and say where it comes from most strongly.', 'The belief that you can do a particular thing; it grows most from small successes you achieve yourself.', 'Bandura’s main finding.'],
        ['Why might a high-scoring student still fear failure? Use PISA 2018.', 'Scores measure performance on tests, not belief; in PISA 2018 several high-scoring systems reported more fear of failure than the OECD average.', 'Scores and confidence are different things.'],
        ['What did the survey of 175 d.school graduates find they used most, years later?', 'Creative confidence, and a new comfort with risk and failure.', 'Kelley’s creative confidence.'],
        ['Design a four-step guided-mastery ladder for a student who is afraid to speak in English class.', 'Example: read one sentence aloud alone; say it to one friend; ask the teacher one short question after class; answer one question in class.', 'Each rung must be finishable.'],
        ['Write one tiny creative task you can finish in 10 minutes today, and say why its size matters.', 'Example: design three new names for my study group in 10 minutes. It is small enough to finish, and a finished task is the evidence that builds self-efficacy.', 'Finished beats perfect.']],
      pxj: [['ヘビこわがりへのバンデューラの導かれた習熟を、4つの段階で説明する。', '窓ごしにヘビを見る。開いた戸口に立つ。ガラスにさわり、手ぶくろでヘビにさわる。最後にヘビを持つ。どの段階も成功できる小ささ。', '自分でやる小さな段階。'],
        ['自己効力感を定義し、何からいちばん強く育つかを言う。', 'ある特定のことができるという信念。自分で達成する小さな成功からいちばん育つ。', 'バンデューラの中心の発見。'],
        ['点数の高い生徒が、それでも失敗をこわがるのはなぜか。PISA 2018 を使って。', '点数はテストの出来を測るが、信念は測らない。PISA 2018 では、点数の高いいくつもの国・地域が OECD 平均より失敗をこわがっていた。', '点数と自信は別のもの。'],
        ['d.school の卒業生175人の調査で、何年もあとにいちばん使っていたものは？', '創造的な自信と、危険や失敗への新しい慣れ。', 'ケリーの創造的な自信。'],
        ['英語の授業で話すのがこわい学生のために、4段の導かれた習熟のはしごを作る。', '例：1人で1文を声に出して読む。友だち1人に言う。授業のあと先生に短い質問を1つする。授業中に1問答える。', 'どの段もやり終えられること。'],
        ['今日10分でやり終えられる小さな創造的な課題を1つ書き、その小ささが大事な理由を言う。', '例：勉強会の新しい名前を10分で3つ考える。やり終えられる小ささで、やり終えた課題が自己効力感を育てる証拠になる。', '完ぺきより、やり終えること。']]
    },
    las105u2: {
      w: ['The mirrors did not change the speed at all; they changed the goal, from a faster ride to a pleasant wait.',
        'The students who handled the objects and changed their plan made work judged more original, and more of them later worked as successful artists.',
        '"Faster" leads only to motors; "a pleasant wait" leads to mirrors, music or a window, so each wording opens a different set of ideas.',
        'Getzels and Csikszentmihalyi gave the name problem finding to the time spent exploring and shaping a task before solving it.',
        'The other options still aim at less waiting; only "make the wait enjoyable" changes the goal and opens a new field of ideas.'],
      wj: ['鏡はエレベーターの速さを少しも変えていない。目標を、速く乗ることから、気持ちよく待つことに変えた。',
        '物を手に取り、とちゅうで計画を変えた学生の作品のほうが独創的とされ、のちに画家として成功している人も多かった。',
        '「速く」はモーターにしかつながらない。「気持ちよい待ち時間」は鏡・音楽・窓につながる。言い方ごとに別のアイデアが開く。',
        'ゲッツェルスとチクセントミハイは、解く前に課題をさぐり形づくる時間を「問題発見」と名づけた。',
        'ほかの選択肢はどれも待ち時間を減らす方向のまま。「待つこと自体を楽しく」だけが目標を変え、新しいアイデアの場を開く。'],
      x: [['In How We Think (1910), John Dewey lists five steps of thinking: a felt difficulty, its location and definition, the suggestion of a possible solution, reasoning about it, and further observation or experiment. Which step does "How might we...?" mainly train?', 'The second: locating and defining the difficulty', ['The fifth: testing by experiment', 'The third: the first suggestion that comes', 'None, because Dewey says thinking has no steps'],
        'Rewriting the goal is work on how the difficulty is defined, which comes before any solution.'],
        ['A city says, "Young people do not use the public library." Which restatement opens the most different ideas?', 'How might we bring the library’s books and quiet space to where young people already spend time?', ['How might we put more posters on the library?', 'How might we buy more books?', 'How might we open the library one hour longer?'],
        'It changes the goal from bringing people to the building to bringing the library’s value to the people.']],
      xj: [['ジョン・デューイは『思考の方法』（1910年）で、考えることの5つの段階をあげた：感じられた困難、その場所をつきとめて定義すること、ありうる解決の思いつき、それについての推論、さらなる観察や実験。「どうすれば私たちは…？」がおもにきたえるのはどの段階？', '2つめ：困難の場所をつきとめ、定義すること', ['5つめ：実験でためすこと', '3つめ：最初に来る思いつき', 'どれでもない。デューイは考えることに段階はないと言う'],
        '目標を言い直すのは、困難をどう定義するかの仕事で、どんな解決よりも前に来る。'],
        ['ある市が「若い人が図書館を使わない」と言っています。いちばん別のアイデアが開く言い直しは？', 'どうすれば、図書館の本と静かな場所を、若い人がもういる場所へ届けられるか？', ['どうすれば、図書館にポスターをもっと貼れるか？', 'どうすれば、本をもっと買えるか？', 'どうすれば、開館を1時間のばせるか？'],
        '人を建物へ連れてくることから、図書館のよさを人へ届けることへ、目標が変わっている。']],
      f: { tm: 'My goal: "Study English every day." Version 1: How might we make English part of things I already do every day (my bus ride, my cooking videos)? Version 2: How might we make missing a day feel like letting a friend down? Version 3: How might we make my progress visible in one minute a day? From the draw, a mirror inspired version 4: How might we make English talk back to me, like a mirror? That led to recording myself for 30 seconds each night and listening the next morning.',
        tmj: '目標：「毎日英語を勉強する」。言い直し1：どうすれば英語を、毎日もうしていること（バスの時間、料理の動画）の一部にできるか。2：どうすれば1日休むことが、友だちをがっかりさせることのように感じられるか。3：どうすれば1日1分で進み具合が見えるか。素材くじの「鏡」から4つめ：どうすれば英語が鏡のように自分に返ってくるか。そこから、毎晩30秒の録音をして、翌朝聞く方法が出た。',
        refs: ['J. W. Getzels and M. Csikszentmihalyi, The Creative Vision: A Longitudinal Study of Problem Finding in Art (1976)', 'John Dewey, How We Think (1910), Chapters VI–VII', 'OpenStax Entrepreneurship, 6.1 Problem Solving to Find Entrepreneurial Solutions'] },
      ...RD(src('John Dewey, How We Think (1910), Chapter VI, "The Analysis of a Complete Act of Thought," and Chapter VII, "Systematic Inference: Induction and Deduction"', 'ジョン・デューイ『思考の方法』（1910年）第6章「1つの完全な思考の分析」と第7章「組織だった推論：帰納と演繹」（英語）', GB(37423), 78,
        'Dewey writes that "where sufficient pains to locate the difficulty are not taken, suggestions for its resolution must be more or less random." Pick one of his three student cases (the clock, the pole on the ferryboat, the bubbles on the tumblers) and write how the difficulty was located before the answer came.',
        'デューイは「困難の場所をつきとめる手間を十分にかけないと、解決の思いつきは多かれ少なかれでたらめになる」と書く。3つの学生の例（時計、フェリーの棒、コップの泡）から1つ選び、答えの前に困難の場所がどうつきとめられたかを書く。'),
        tb('ent', '6.1', 'Problem Solving to Find Entrepreneurial Solutions', '6-1-problem-solving-to-find-entrepreneurial-solutions', 32,
          'Find one example in the section where a business began by seeing a problem differently. Rewrite that problem as two different "How might we...?" questions.',
          '節の中から、問題をちがう見方で見たことから始まった事業の例を1つ見つける。その問題を、2通りの「どうすれば私たちは…？」に書き直す。'),
        qp('ent', 6, 'case-questions', 15)),
      px: [['Retell the elevator story in three sentences and name the goal before and after.', 'Tenants complained the elevator was slow; engineers proposed a faster motor; someone asked whether the problem was the boring wait, and mirrors were installed. Goal before: a faster ride. Goal after: a pleasant wait.', 'Same building, new goal.'],
        ['What did Getzels and Csikszentmihalyi observe, and what did they find?', '31 art students drawing from a table of objects; those who explored the objects and changed their plan made work judged more original, and more were later successful artists.', 'Problem finding.'],
        ['Rewrite "How might we make students study more?" in three different ways.', 'Examples: How might we make studying feel like play? How might we make study fit into five spare minutes? How might we let students teach each other?', 'Change the goal, not only the means.'],
        ['Why can five minutes on the goal save five weeks?', 'Because the goal decides which ideas you search for; a wrong goal makes all later work aim at the wrong target.', 'Direction before speed.'],
        ['Dewey’s five steps: list them and mark the one this lecture adds time to.', 'Felt difficulty; location and definition; suggestion; reasoning; observation or experiment. This lecture adds time to the second.', 'Dewey 1910.'],
        ['Take a complaint you heard this week and write the complaint, the literal goal, and a "How might we" that changes the goal.', 'Example: "The cafeteria line is too long." Literal goal: serve faster. New goal: How might we make lunch reachable without a line, for example pre-ordering?', 'Look under the complaint.']],
      pxj: [['エレベーターの話を3文で言い直し、前と後の目標をあげる。', '入居者がエレベーターがおそいと不満を言った。技術者は速いモーターを提案した。だれかが、問題は退屈な待ち時間ではと問い、鏡がつけられた。前の目標：速く乗る。後の目標：気持ちよく待つ。', '同じ建物、新しい目標。'],
        ['ゲッツェルスとチクセントミハイは何を観察し、何を見つけたか。', '机の上の物から絵をかく美術学生31人。物をさぐり、計画を変えた学生の作品のほうが独創的とされ、のちに成功した画家も多かった。', '問題発見。'],
        ['「どうすれば学生がもっと勉強するか？」を3通りに言い直す。', '例：どうすれば勉強が遊びのように感じられるか。どうすれば5分のすき間に勉強が入るか。どうすれば学生どうしで教え合えるか。', '手段だけでなく、目標を変える。'],
        ['目標に5分かけると、5週間を節約できるのはなぜか。', '目標が、どのアイデアを探すかを決めるから。目標がまちがっていると、そのあとの仕事がすべてちがう的をねらう。', '速さより向き。'],
        ['デューイの5つの段階をあげ、この講が時間をかける段階に印をつける。', '感じられた困難・場所をつきとめて定義・思いつき・推論・観察や実験。この講は2つめに時間をかける。', 'デューイ1910年。'],
        ['今週聞いた不満を1つとり、不満、文字どおりの目標、目標を変える「どうすれば」を書く。', '例：「食堂の列が長すぎる」。文字どおりの目標：早く出す。新しい目標：どうすれば列なしで昼ごはんを受けとれるか（たとえば事前の注文）。', '不満の下を見る。']]
    },
    las105u3: {
      w: ['People expected to run dry, yet when they kept going they produced more ideas than they predicted: the drop is imagined, not real.',
        'The later ideas were rated as creative as or more creative than the earlier ones, so stopping early throws away good ideas.',
        'The quota decides in advance how far you will go, so the hard moment no longer feels like the end.',
        'The first ideas are the ones already close at hand; that is why they come easily and why they are rarely new.',
        'Feeling empty is the sign you have left the familiar ideas, which is exactly where newer ideas start, so the quota says keep going.'],
      wj: ['人はすぐ尽きると予想したが、続けると予想より多くのアイデアを出した。落ちこみは思いこみで、本当ではない。',
        'あとのアイデアは、はじめのものと同じか、それ以上に創造的とされた。早くやめると、よいアイデアを捨てることになる。',
        'ノルマは、どこまで行くかを前もって決める。だから重い瞬間が終わりのように感じられなくなる。',
        'はじめのアイデアは、すでに手近にあるもの。だから楽に出てくるし、新しいことはめったにない。',
        'からっぽの感じは、なじみのアイデアを出た合図で、そこから新しいアイデアが始まる。だからノルマどおり続ける。'],
      x: [['In 1880 William James credited the economist W. S. Jevons with showing that "the genius of discovery depends altogether on the number of these random notions and guesses." Which tool in this lecture puts Jevons’s point into practice?', 'An idea quota, such as 20 ideas in 12 minutes', ['Stopping at the first good idea', 'Judging each idea before writing the next', 'Waiting for a single flash of genius'],
        'If discovery depends on the number of guesses, a quota is a way to make enough of them.'],
        ['The novelist Anthony Trollope wrote with his watch in front of him and required of himself "250 words every quarter of an hour." What does his habit share with an idea quota?', 'A fixed target carries the writer past moments when it feels hard to continue', ['It guarantees every word is good', 'It means he never revised anything', 'It shows that writing needs no effort'],
        'Like a quota, Trollope’s target removed the question "should I stop now?" from each hard moment.']],
      xj: [['ウィリアム・ジェイムズは1880年に、「発見の才は、ひとえに、思いつきや推測の数による」ことを示したのは経済学者ジェヴォンズの功績だと書いた。この講のどの道具が、ジェヴォンズの考えを実行に移している？', '12分で20個のような、アイデアのノルマ', ['最初のよいアイデアでやめる', '次を書く前に1つずつ判断する', 'ひらめきの一瞬を待つ'],
        '発見が推測の数によるなら、ノルマはその数をそろえる方法になる。'],
        ['小説家アンソニー・トロロープは、時計を前に置いて書き、自分に「15分ごとに250語」を課した。この習慣とアイデアのノルマに共通するのは？', '決まった目標が、続けるのが重い瞬間をこえさせる', ['どの語もよいことが保証される', '一度も書き直さなかった', '書くことに努力は要らない'],
        'ノルマと同じく、トロロープの目標は、重い瞬間ごとの「もうやめようか」という問いを消した。']],
      f: { tm: 'Goal: "How might we make our apartment stairwell less gloomy?" Quota: 20 ideas in 12 minutes. Ideas 1–8 came fast (lights, paint, plants, posters...). At idea 9 I felt empty, so I borrowed the raincoat from the draw: 9. bright yellow handrail covers like raincoats; 10. a "lost umbrella" shelf; 11. rain-sound speaker. Then the cat: 12. a neighbours’ pet photo wall; 13. paw-print stickers that count the floors. The train timetable gave 14. a board showing when each floor’s recycling is collected. I reached 20; my favourites were 13 and 14, both after the hard moment.',
        tmj: '目標：「どうすれば私たちのアパートの階段を明るくできるか」。ノルマ：12分で20個。1〜8は速く出た（照明・ペンキ・植物・ポスター…）。9で空っぽに感じたので、素材くじのレインコートを借りた：9. レインコートのような真っ黄色の手すりカバー。10. 「忘れたかさ」のたな。11. 雨の音のスピーカー。次にネコ：12. 住人のペット写真のかべ。13. 階を数える足あとシール。時刻表から：14. 階ごとのごみの日を示す板。20個まで行き、いちばん気に入ったのは13と14。どちらも重い瞬間のあとだった。',
        refs: ['B. J. Lucas and L. F. Nordgren, "People underestimate the value of persistence for creative performance," Journal of Personality and Social Psychology (2015)', 'B. J. Lucas and L. F. Nordgren, "The creative cliff illusion," Proceedings of the National Academy of Sciences (2020)', 'Anthony Trollope, An Autobiography (1883), Chapter XV', 'William James, "Great Men and Their Environment" (1880)'] },
      ...RD(src('Anthony Trollope, An Autobiography (1883), Chapter XV, from the beginning through his writing routine', 'アンソニー・トロロープ『自伝』（1883年）第15章、はじめから書く習慣のところまで（英語）', GB(5978), 43,
        'Trollope required "250 words every quarter of an hour" and began each day by rereading the day before. Which part of his routine works like an idea quota, and which part works like the later "choosing" phase?',
        'トロロープは「15分ごとに250語」を課し、毎日まず前日の分を読み直した。習慣のどの部分がアイデアのノルマのように働き、どの部分があとの「選ぶ」段階のように働くか。'),
        src('William James, "Great Men and Their Environment" (1880), in The Will to Believe (1897), the conclusion, from "To conclude" to the end (with the "seething caldron of ideas")', 'ウィリアム・ジェイムズ「偉人とその環境」（1880年、『信ずる意志』所収）の結び、「To conclude」から終わりまで（「煮えたぎる思想の大がま」をふくむ）（英語）', GB(26659), 30,
          'James writes that the first requisite is "to be fertile in hypotheses," and the next is to throw them away when experience says no. How do these two rules match the two phases of this course (generating, then choosing)?',
          'ジェイムズは、第一に要るのは「仮説が豊かなこと」、次は経験が否と言えばそれを捨てることだと言う。この2つは、この科目の2つの段階（出す、選ぶ）とどう対応するか。'),
        tb('psy', '7.4', 'What Are Intelligence and Creativity?', '7-4-what-are-intelligence-and-creativity', 12,
          'Find how the section defines divergent thinking. Does an idea quota train divergent or convergent thinking? Give one reason.',
          '節が拡散的思考をどう定義しているか見つける。アイデアのノルマがきたえるのは拡散的思考か、収束的思考か。理由を1つ。'),
        qp('psy', 7, 'critical-thinking-questions', 15),
        qp('psy', 7, 'personal-application-questions', 15)),
      px: [['State the creative cliff illusion in one sentence and the evidence for it.', 'We believe our ideas will soon run out, but when people kept going they produced more ideas than predicted, and later ideas were as creative or more (Lucas and Nordgren).', 'Prediction versus result.'],
        ['Why does generating ideas feel harder after a while?', 'The easy, familiar ideas run out, and searching further feels hard; we misread that difficulty as being finished.', 'Hard is not empty.'],
        ['Write an idea quota for a 10-minute session and explain why the number comes first.', 'Example: 15 ideas in 10 minutes. Deciding the number first stops the feeling of difficulty from deciding when to quit.', 'Decide before you feel.'],
        ['What changed for people who were told about the illusion?', 'They kept working longer.', 'Knowing the trap helps.'],
        ['Compare Trollope’s 250 words and an idea quota: one similarity, one difference.', 'Similar: a fixed target carries you past hard moments. Different: Trollope wanted finished prose; a quota allows rough ideas to be judged later.', 'Quantity first, quality later.'],
        ['Do a 5-minute quota of 10 uses for a paper clip and mark where it felt hard.', 'Any list of 10, with a mark after about idea 5–7; the ideas after the mark are often the less obvious ones.', 'Notice the hard moment.']],
      pxj: [['創造性のがけの錯覚を1文で言い、その証拠をあげる。', 'アイデアはすぐ尽きると思いこむが、続けた人は予想より多くのアイデアを出し、あとのアイデアも同じかそれ以上に創造的だった（ルーカスとノードグレン）。', '予想と結果。'],
        ['しばらくするとアイデアを出すのが重く感じるのはなぜか。', '楽でなじみのアイデアが尽き、もっと遠くを探すのが重く感じる。その重さを、終わりの合図と読みまちがえる。', '重いはからっぽではない。'],
        ['10分のアイデアのノルマを書き、数を先に決める理由を説明する。', '例：10分で15個。数を先に決めると、重い感じがやめる時を決めなくなる。', '感じる前に決める。'],
        ['錯覚について教えられた人は、何が変わったか。', 'より長く作業を続けた。', 'わなを知ると助かる。'],
        ['トロロープの250語とアイデアのノルマをくらべる：似た点1つ、ちがう点1つ。', '似た点：決まった目標が重い瞬間をこえさせる。ちがう点：トロロープは仕上がった文を求めた。ノルマは、あらいアイデアをあとで判断してよい。', 'まず量、質はあとで。'],
        ['5分で、クリップの使い道10個のノルマをやり、重くなったところに印をつける。', 'どんな10個でもよい。5〜7個めあたりに印がつき、印のあとのアイデアのほうが、あまり当たり前でないことが多い。', '重い瞬間に気づく。']]
    },
    las105u4: {
      w: ['De Bono’s random entry takes a word chosen by chance, not by fit, and forces a link to the problem.',
        'A new starting point wakes different memories, and having to use the material blocks the first familiar answer.',
        'Strange links often look silly at first; judging too early kills them before one of them turns useful.',
        null,
        'You cannot connect "umbrella" to the goal until you know what an umbrella is like; its features are the bridges.'],
      wj: ['デ・ボノのランダム・エントリーは、合うかではなく偶然で選んだ語をとり、問題とむりやりつなぐ。',
        '新しい出発点は別の記憶を呼び起こし、素材を使わなければならないことが、なじみの最初の答えをふさぐ。',
        'ふしぎなつながりは、はじめはばかげて見える。早く判断すると、使えるものが出る前につぶしてしまう。',
        null,
        'かさがどんなものか分かるまで、かさを目標につなげられない。特徴がかけ橋になる。'],
      r: { 3: ['A team is stuck on ideas for a school festival. Their teacher opens a dictionary at a random page, points to "lighthouse," and says, "Use this." Which technique is the teacher using?', 'Random entry, described by Edward de Bono', ['SCAMPER, arranged by Bob Eberle', 'Guided mastery, studied by Albert Bandura', 'The Braintrust, run at Pixar'],
        'A word chosen at random and forced onto the problem is de Bono’s random entry.'] },
      rj: { 3: ['あるチームが学園祭のアイデアにつまっています。先生が辞書を適当なページで開き、「灯台」を指して「これを使って」と言いました。先生が使っている技法は？', 'エドワード・デ・ボノが述べたランダム・エントリー', ['ボブ・エバールがまとめた SCAMPER', 'アルバート・バンデューラが研究した導かれた習熟', 'ピクサーのブレイントラスト'],
        '偶然選んだ語を問題にむりやり当てはめるのが、デ・ボノのランダム・エントリー。'] },
      x: [['Leonardo da Vinci advised a painter who must "devise some scene" to look at "a wall spotted with stains," where one may see landscapes, battles and strange faces. How is his device like random entry?', 'An unplanned starting point gives the mind new material to connect to the goal', ['It copies a famous painting exactly', 'It removes the goal entirely', 'It works only for people born with talent'],
        'The stains, like a random word, are not chosen to fit the task; the mind makes the connection.'],
        ['Your goal is to help people drink more water at work. Your random word is "lighthouse." Which idea comes from random entry?', 'A bottle cap that glows softly once an hour, like a lighthouse signal, as a reminder to drink', ['Buy larger bottles for everyone', 'Put up a poster about health', 'Ask people whether they drink enough'],
        'It takes one feature of a lighthouse, a regular light signal, and forces it onto the goal; the others come from the usual road.']],
      xj: [['レオナルド・ダ・ヴィンチは、「場面を考え出さねばならない」画家に、「しみのついた壁」を見るようすすめた。そこには風景や戦いや奇妙な顔が見えてくる。この工夫はランダム・エントリーとどう似ている？', '計画していない出発点が、目標につなぐ新しい材料を心に与える', ['有名な絵をそのまま写す', '目標をすっかり消す', '才能を持って生まれた人にしか効かない'],
        'しみもランダムな語と同じく、課題に合わせて選ばれていない。つながりを作るのは心のほう。'],
        ['目標は、職場で人が水をもっと飲むようにすること。ランダムな語は「灯台」。ランダム・エントリーから出たアイデアは？', '灯台の合図のように1時間に1回やさしく光るボトルのふたで、飲む合図にする', ['みんなに大きなボトルを買う', '健康のポスターを貼る', '十分に飲んでいるか聞く'],
        '灯台の特徴（決まった光の合図）を1つとり、目標に当てはめている。ほかは、いつもの道から出たもの。']],
      f: { tm: 'Goal: help first-year students make friends. Umbrella (opens when needed, shared by two): on rainy days, a "share an umbrella" board pairs students walking to the same station. Vending machine (always there, one small choice, a coin): a "question machine" box in the lounge that gives one conversation card for each token. Lighthouse (fixed place, a light that says "here"): a lamp on the club table; when it is on, anyone may sit down and join. My favourite is the lamp. Sketch: a round table, one desk lamp, a small sign "Lamp on = come in."',
        tmj: '目標：1年生が友だちを作るのを助ける。かさ（要るときに開く、2人で使う）：雨の日に、同じ駅まで歩く学生を組む「相合いがさ」の板。自動販売機（いつもある、小さな選択、コイン）：ラウンジの「質問マシン」。コイン代わりの札1枚で、会話のカードが1枚出る。灯台（決まった場所、「ここだよ」と知らせる光）：サークルの机の上のランプ。ついているときは、だれでもすわって加われる。いちばん気に入ったのはランプ。スケッチ：丸い机、電気スタンド1つ、「ランプがついていたら、どうぞ」の小さな札。',
        refs: ['Edward de Bono, Lateral Thinking: Creativity Step by Step (1970)', 'Leonardo da Vinci, Notebooks, §508, "A way of developing and arousing the mind to various inventions" (trans. J. P. Richter, 1888)', 'OpenStax Entrepreneurship, 4.1 Tools for Creativity and Innovation'] },
      ...RD(src('The Notebooks of Leonardo da Vinci (trans. J. P. Richter, 1888), precepts for the painter, §§484–511, including §508 on the stained wall', '『レオナルド・ダ・ヴィンチの手記』（リヒター訳、1888年）画家への教え §484〜511（§508「しみのついた壁」をふくむ）（英語）', GB(5000), 33,
        'Leonardo calls the stained wall "a new device for study which, although it may seem but trivial and almost ludicrous, is nevertheless extremely useful in arousing the mind to various inventions." Try it: look at one stained or cracked surface for three minutes and list what it suggests for this week’s goal.',
        'レオナルドはしみのついた壁を「つまらない、ほとんどばかげて見えるかもしれないが、いろいろな発明へ心をかき立てるのにきわめて役立つ、新しい勉強の工夫」と呼ぶ。やってみる：しみやひびのある面を3分見て、今週の目標への思いつきを書き出す。'),
        tb('ent', '4.1', 'Tools for Creativity and Innovation', '4-1-tools-for-creativity-and-innovation', 14,
          'The section lists several tools for creativity. Choose one that is not in this course and compare it with random entry: where does each one start the search?',
          '節は創造のための道具をいくつかあげている。この科目にないものを1つ選び、ランダム・エントリーとくらべる：それぞれ、探し始める場所はどこか。'),
        tb('ent', '4.2', 'Creativity, Innovation, and Invention: How They Differ', '4-2-creativity-innovation-and-invention-how-they-differ', 36,
          'How does the section tell creativity, innovation and invention apart? Classify one idea from your random-entry practice as one of the three, and explain.',
          '節は創造性・イノベーション・発明をどう区別しているか。自分のランダム・エントリーの練習から出たアイデアを1つ、3つのどれかに分け、説明する。'),
        qp('ent', 4, 'review-questions', 15),
        qp('ent', 4, 'discussion-questions', 15)),
      px: [['Explain random entry in three steps.', 'Pick an unrelated word at random; list its features; force each feature onto the goal.', 'Word, features, force.'],
        ['Why do most people’s ideas for a study app sound alike?', 'Thinking follows well-worn roads, so reminders, points and badges, the familiar answers, come first for everyone.', 'Well-worn roads.'],
        ['Give two psychological reasons random entry can work.', 'A new starting point activates different memories; the material acts as a constraint that blocks the first familiar answer.', 'New start, blocked shortcut.'],
        ['Goal: make the morning commute pleasant. Word: garden. Write three features and three ideas.', 'Features: grows slowly, changes with seasons, needs care. Ideas: a playlist that "grows" one song a day; a seasonal route change; caring for a small plant at the office desk you reach.', 'Any honest forcing counts.'],
        ['What is Leonardo’s stained-wall device, and how does it resemble random entry?', 'Looking at random stains to see scenes and figures; like random entry, an unchosen starting point gives the mind material to connect.', '§508.'],
        ['Why is the rule "do not judge until you have tried several" needed?', 'Forced links look silly at first; judging early kills them before the useful one appears.', 'Delay judgment.']],
      pxj: [['ランダム・エントリーを3つの手順で説明する。', '関係のない語を偶然に選ぶ。その特徴を書き出す。特徴を1つずつ目標にむりやり当てはめる。', '語・特徴・当てはめ。'],
        ['勉強アプリのアイデアが、たいていの人で似てしまうのはなぜか。', '考えはふみならされた道をたどるので、通知・ポイント・バッジのようななじみの答えが、だれにでも先に来る。', 'ふみならされた道。'],
        ['ランダム・エントリーが効く心理学の理由を2つあげる。', '新しい出発点が別の記憶を呼び起こす。素材が制約として働き、なじみの最初の答えをふさぐ。', '新しい出発、ふさがれた近道。'],
        ['目標：朝の通勤を気持ちよくする。語：庭。特徴を3つとアイデアを3つ書く。', '特徴：ゆっくり育つ、季節で変わる、世話が要る。アイデア：1日1曲ずつ「育つ」プレイリスト。季節で道を変える。着いた机で小さな植物を世話する。', '正直に当てはめれば、どれでもよい。'],
        ['レオナルドのしみの壁の工夫とは何か。ランダム・エントリーとどう似ているか。', 'でたらめなしみを見て、場面や人物を見つけること。ランダム・エントリーと同じく、選んでいない出発点が、つなぐ材料を心に与える。', '§508。'],
        ['「いくつかためすまで判断しない」という決まりが要るのはなぜか。', 'むりやりのつながりは、はじめはばかげて見える。早く判断すると、使えるものが出る前につぶしてしまう。', '判断を待つ。']]
    },
    las105u5: {
      w: ['Remotely related articles led most often to the most novel ideas; completely unrelated ones gave too little to hold on to.',
        'Too near repeats what you know and too far gives nothing to carry across, so the middle distance works best.',
        'Drawing three keeps the surprise of chance, and dropping the farthest removes the material that has no bridge.',
        'On the platform, very distant sources gave no clear advantage; ideas grew best from somewhat close sources improved over many rounds.',
        '"Quantum field" has no feature you can carry to late buses, so the rule drops it and keeps the two that have a bridge.'],
      wj: ['いちばん新しいアイデアは、遠い関係の記事からいちばん多く出た。まったく関係のない記事は、つかむところが少なすぎた。',
        '近すぎると知っていることのくり返し、遠すぎると運べるものがない。だから中くらいの遠さがいちばんよい。',
        '3つ引くと偶然のおどろきが残り、いちばん遠いものを捨てると、かけ橋のない素材がなくなる。',
        'その場では、とても遠い出どころにはっきりした有利さはなく、アイデアは少し近い出どころから、何度も直されて育った。',
        '「量子場」には遅いバスへ運べる特徴がない。だから決まりどおりそれを捨て、かけ橋のある2つを残す。'],
      x: [['Henri Poincaré wrote in 1908 that the most fertile combinations are often "formed of elements drawn from domains which are far apart," but that bringing together "objects as disparate as possible" would mostly be "entirely sterile." Which idea in this lecture agrees with him?', 'The inverted U: remote material works, but completely unrelated material usually does not', ['The farther the material, the better the idea', 'Only material from your own field is useful', 'Distance between ideas does not matter'],
        'Poincaré already saw both sides of the inverted U: far is fertile, but as far as possible is usually sterile.'],
        ['Your goal is to help a small bakery sell out by closing time. You draw "a recipe," "a museum ticket," "the moon" and "a fire drill." The moon gives you nothing to hold. Which plan follows this course’s draw rule?', 'Drop the moon and build ideas from two of the other materials, such as a ticket-like stamp card and a closing-time "drill" bell', ['Use only the moon, because it is the strangest', 'Drop all four and think about bread directly', 'Use all four at once in one idea'],
        'The rule keeps chance but drops the material with no bridge, then works with the rest.']],
      xj: [['アンリ・ポアンカレは1908年に、いちばん実りのある組み合わせは、しばしば「遠くはなれた領域からとった要素でできている」が、「できるだけかけはなれたもの」を組み合わせても、たいていは「まったく実らない」と書いた。この講で彼と合う考えは？', '逆U字：遠い素材は効くが、まったく関係のない素材はたいてい効かない', ['素材が遠いほど、アイデアはよくなる', '自分の分野の素材だけが役に立つ', 'アイデアどうしの遠さは関係ない'],
        'ポアンカレは逆U字の両側をもう見ていた。遠いものは実り多いが、できるだけ遠いものはたいてい実らない。'],
        ['目標は、小さなパン屋が閉店までに売り切れるようにすること。引いた素材は「レシピ」「美術館の入場券」「月」「避難訓練」。月からはつかむものが出てきません。この科目の引き方の決まりにそった計画は？', '月を捨て、残りから2つ使ってアイデアを作る。たとえば入場券のようなスタンプカードと、閉店前の「訓練」のベル', ['いちばん変わっているので月だけを使う', '4つとも捨てて、パンのことを直接考える', '4つ全部を1つのアイデアに同時に使う'],
        '決まりは偶然を残しつつ、かけ橋のない素材を捨て、残りで作る。']],
      f: { tm: 'Goal: help a neighbourhood bakery sell out by closing time. I drew a recipe, a museum ticket, the moon and a fire drill. I dropped the moon: nothing I could carry over came to mind. Museum ticket (entry, a stamp, a special exhibition): a weekly "exhibition" of one new bread, with a ticket-style stamp card; five stamps give a free loaf. Fire drill (a bell, everyone moves at once, practised at a fixed time): a "6 p.m. drill" bell; for ten minutes, the bread left is half price, and regulars learn to come at six.',
        tmj: '目標：近所のパン屋が閉店までに売り切れるようにする。引いたのはレシピ・美術館の入場券・月・避難訓練。月を捨てた：運べるものが思いつかなかった。入場券（入る、スタンプ、特別展）：週に1つ新しいパンの「特別展」をし、入場券ふうのスタンプカード。5つで1斤無料。避難訓練（ベル、みんな一度に動く、決まった時間に練習）：「夜6時の訓練」のベル。10分間、残ったパンが半額になり、常連さんは6時に来るようになる。',
        refs: ['K. Wang and J. V. Nickerson, "A Wikipedia-based method to support creative idea generation: The role of stimulus relatedness," Journal of Management Information Systems 36 (2019)', 'J. Chan, S. P. Dow and C. D. Schunn, "Do the best design ideas (really) come from conceptually distant sources of inspiration?" Design Studies 36 (2015)', 'Henri Poincaré, "Mathematical Creation," in Science and Method (1908)'] },
      ...RD(src('Henri Poincaré, "Mathematical Creation," from Science and Method (1908), in The Foundations of Science (trans. G. B. Halsted, 1913), the whole chapter', 'アンリ・ポアンカレ「数学における発明」（『科学と方法』1908年。ハルステッド訳『科学の基礎』1913年所収）の章全体（英語）', GB(39713), 39,
        'Poincaré tells of long conscious work, a rest, a sudden idea (stepping onto an omnibus), and checking afterwards. List these stages from his story, then copy the sentence where he says the most fruitful combinations come from domains "far apart" but not "as disparate as possible."',
        'ポアンカレは、長い意識的な取り組み、休み、ふいの思いつき（乗合馬車のステップに足をかけたとき）、あとの確かめを語る。話から段階をあげ、いちばん実り多い組み合わせは「遠くはなれた」領域から来るが「できるだけかけはなれた」ものではない、という文を書き写す。'),
        tb('ent', '6.2', 'Creative Problem-Solving Process', '6-2-creative-problem-solving-process', 20,
          'In which stage of the section’s creative problem-solving process would the rule "draw three, drop the farthest" belong? Explain in two sentences.',
          '節の創造的な問題解決の過程で、「3つ引き、いちばん遠いものを捨てる」はどの段階に入るか。2文で説明する。'),
        tb('ent', '4.3', 'Developing Ideas, Innovations, and Inventions', '4-3-developing-ideas-innovations-and-inventions', 33,
          'Find one example in the section of an idea built by combining elements from different fields. Was the distance between the fields near, medium or far?',
          '節の中から、別々の分野の要素を組み合わせてできたアイデアの例を1つ見つける。分野どうしの遠さは、近い・中くらい・遠いのどれか。'),
        qp('ent', 4, 'case-questions', 15),
        qp('psy', 7, 'review-questions', 15)),
      px: [['What did Wang and Nickerson give participants, and which articles led to the most novel ideas?', 'A creative task with a short Wikipedia article: closely related, remotely related or unrelated. Remotely related articles led most often to the most novel ideas.', 'Remote, not unrelated.'],
        ['Draw the inverted U for material distance and label three zones.', 'Horizontal: distance from the problem; vertical: value of ideas. Near: repeats what you know. Middle: best. Far: nothing to hold.', 'A hill shape.'],
        ['State the draw rule and the reason for each part.', 'Draw three (keeps chance); drop the one too far to connect (removes the no-bridge case); use two (enough difference to combine); if all are close, draw again (avoid repetition).', 'Each part has a job.'],
        ['What did Chan, Dow and Schunn find on the online innovation platform?', 'Very distant sources gave no clear advantage; ideas often grew best from somewhat close sources and improved over many rounds.', 'Real-world data.'],
        ['According to Poincaré, what makes a combination fertile, and what makes it sterile?', 'Fertile: elements from domains far apart that reveal an unsuspected kinship. Sterile: objects brought together only because they are as disparate as possible.', 'Kinship, not mere difference.'],
        ['Goal: reduce food waste at home. Materials: a library, a volcano, black holes. Apply the draw rule.', 'Drop black holes if nothing carries over. Library (borrow and return, a catalogue): a fridge "catalogue" on the door listing what must be eaten first. Volcano (pressure builds, then erupts): a "pressure day" each week when all leftovers must be used.', 'Drop one, use two.']],
      pxj: [['ワンとニッカーソンは参加者に何をわたし、どの記事からいちばん新しいアイデアが出たか。', '創造の課題と短いウィキペディアの記事（近い関係・遠い関係・関係なし）。遠い関係の記事から、いちばん新しいアイデアがいちばん多く出た。', '関係なしではなく、遠い関係。'],
        ['素材の遠さの逆U字をかき、3つの区間に名前をつける。', '横：問題からの遠さ。たて：アイデアの値うち。近い：知っていることのくり返し。中くらい：いちばんよい。遠い：つかむものがない。', '山の形。'],
        ['引き方の決まりを言い、それぞれの部分の理由を言う。', '3つ引く（偶然を残す）。つなげないほど遠い1つを捨てる（かけ橋のない場合を消す）。2つ使う（組み合わせるのに十分なちがい）。3つとも近ければ引き直す（くり返しをさける）。', 'どの部分にも役目がある。'],
        ['チャン・ダウ・シュンは、オンラインのアイデアの場で何を見つけたか。', 'とても遠い出どころに、はっきりした有利さはなかった。アイデアは少し近い出どころから育ち、何度も直されてよくなった。', '実際の場のデータ。'],
        ['ポアンカレによれば、何が組み合わせを実り多くし、何が実らなくするか。', '実り多い：遠い領域の要素で、思いがけない親せき関係を明かすもの。実らない：できるだけかけはなれているというだけで集めたもの。', 'ちがいだけでなく、親せき関係。'],
        ['目標：家の食品ロスを減らす。素材：図書館・火山・ブラックホール。引き方の決まりを使う。', '運べるものがなければブラックホールを捨てる。図書館（借りて返す、目録）：先に食べるものを書いた冷蔵庫の「目録」をとびらに。火山（圧力がたまり、ふき出す）：週に1回、残り物を全部使う「ふき出しの日」。', '1つ捨て、2つ使う。']]
    },
    las105u6: {
      w: ['Perec wrote about 300 pages without e, the most common letter in French, and made the missing letter part of a story about disappearance.',
        'Across 145 studies the pattern was an inverted U: some constraint helped most, too little or too much helped less.',
        'Materials, time, form and forbidden are four kinds of limit you can set on purpose for any project.',
        null,
        'Feeling trapped means you are past the top of the inverted U, so remove one constraint, not all of them.'],
      wj: ['ペレックはフランス語でいちばん多い文字 e を使わずに約300ページを書き、消えた文字を「消えたもの」の物語の一部にした。',
        '145の研究で、形は逆U字だった。ほどほどの制約がいちばん役立ち、少なすぎても多すぎても役立ちにくかった。',
        '材料・時間・形・禁止は、どんな仕事にもわざと置ける4種類の制限。',
        null,
        '閉じこめられた感じは、逆U字の山をこえたしるし。だから全部ではなく、1つだけ外す。'],
      r: { 3: ['A teacher tells the class, "Write a one-page story without using the word said." A student complains that rules kill creativity. Which group of writers would most strongly disagree with the student?', 'Oulipo, who held that rules can produce writing that freedom never would', ['Pixar’s Braintrust, who forced directors to make changes', 'Getzels and Csikszentmihalyi’s art students, who copied a famous painting', 'The d.school graduates, who studied snake fears'],
        'Oulipo was founded on the idea that a constraint pushes writers toward work they would not find with full freedom.'] },
      rj: { 3: ['先生がクラスに「saidを使わずに1ページの物語を書きなさい」と言いました。ある学生が、決まりは創造性を殺すと不満を言います。この学生にいちばん強く反対しそうな作家の集まりは？', 'ウリポ。決まりは、自由からは決して出ない文章を生むと考えた', ['ピクサーのブレイントラスト。監督に変更を強制した', 'ゲッツェルスとチクセントミハイの美術学生。有名な絵を写した', 'd.school の卒業生。ヘビのこわさを研究した'],
        'ウリポは、制約が、まったく自由なときには見つからない作品へ作家をおし出す、という考えから始まった。'] },
      x: [['Ernest Vincent Wright’s novel Gadsby (1939) was written, he says, "with the E type-bar of the typewriter tied down," so that no e could slip in. Which of the four constraint types is this?', 'Forbidden: a letter you may not use', ['Time: a first version in 30 minutes', 'Materials: only paper and tape', 'Form: exactly three sentences'],
        'Banning a letter is a "forbidden" constraint, the same kind as Perec’s.'],
        ['Edgar Allan Poe wrote in 1846 that before choosing the subject of "The Raven," he fixed its length at "about one hundred lines" and decided on a one-word refrain. Which constraint type did he set first?', 'Form: a fixed length and a fixed refrain', ['Forbidden: no rhyme allowed', 'Materials: only paper and ink', 'Time: one hour to finish'],
        'Length and refrain are rules about the shape of the work, chosen before the content.']],
      xj: [['アーネスト・ヴィンセント・ライトの小説『ギャズビー』（1939年）は、彼によれば「タイプライターの E のキーをしばりつけて」書かれ、e が1つもまぎれこまないようにした。4種類の制約のどれ？', '禁止：使ってはいけない文字', ['時間：最初の版を30分で', '材料：紙とテープだけ', '形：ちょうど3文'],
        '文字を禁じるのは「禁止」の制約で、ペレックと同じ種類。'],
        ['エドガー・アラン・ポーは1846年に、「大鴉」の主題を選ぶ前に、長さを「約100行」と決め、1語のくり返し句を決めたと書いた。彼が最初に置いた制約の種類は？', '形：決まった長さと決まったくり返し句', ['禁止：韻をふんではいけない', '材料：紙とインクだけ', '時間：1時間で仕上げる'],
        '長さとくり返し句は作品の形についての決まりで、中身より先に選ばれた。']],
      f: { tm: 'Constraint from the draw: only words of one syllable. I wrote a birthday message for my sister: "You are the best part of my week. You laugh when I fall, then help me up. Stay this kind and this loud. Love, me." Without the rule I would have written my usual long "I wish you happiness and health." The rule took away my ready-made phrases, and the message sounds like me.',
        tmj: '素材くじの制約：1音節の語だけ（英語で）。妹への誕生日のメッセージを書いた：「You are the best part of my week. You laugh when I fall, then help me up. Stay this kind and this loud. Love, me.」決まりがなければ、いつもの長い「幸せと健康をいのります」を書いていた。決まりが決まり文句をとりあげ、メッセージが自分らしくなった。',
        refs: ['Georges Perec, La Disparition (1969)', 'O. A. Acar, M. Tarakci and D. van Knippenberg, "Creativity and innovation under constraints: A cross-disciplinary integrative review," Journal of Management 45 (2019)', 'Ernest Vincent Wright, Gadsby (1939)', 'Edgar Allan Poe, "The Philosophy of Composition" (1846)'] },
      ...RD(src('Ernest Vincent Wright, Gadsby (1939), the Introduction and Chapters I–II', 'アーネスト・ヴィンセント・ライト『ギャズビー』（1939年）序文と第1〜2章（英語）', GB(47342), 62,
        'In the Introduction Wright says words like "said" were impossible. Find two places in the first chapters where the rule forced him into an unusual word or sentence. Did the constraint make the writing better, worse, or just different?',
        'ライトは序文で、said のような語は使えなかったと言う。はじめの章で、決まりのせいでふつうでない語や文になったところを2つ見つける。制約で文章はよくなったか、悪くなったか、ただちがうものになったか。'),
        src('Edgar Allan Poe, "The Philosophy of Composition" (1846), the whole essay', 'エドガー・アラン・ポー「構成の原理」（1846年）全文（英語）', GB(55749), 38,
          'Poe claims he built "The Raven" step by step, starting from the effect. List three constraints he set before writing, and name the constraint type of each (materials, time, form, forbidden).',
          'ポーは「大鴉」を、ねらう効果から一歩ずつ組み立てたと言う。書く前に置いた制約を3つあげ、それぞれの種類（材料・時間・形・禁止）を言う。'),
        tb('cs', '3.4', 'How to Manage Time', '3-4-how-to-manage-time', 18,
          'Which method in the section uses a time limit as a helpful constraint? Use it once on this week’s creative task and note what changed.',
          '節のどの方法が、時間の制限を役立つ制約として使っているか。今週の創造の課題に1回使い、何が変わったかを書く。'),
        qp('ent', 6, 'review-questions', 15)),
      px: [['What was Oulipo, and what was its main idea?', 'A club of French writers and mathematicians founded in Paris in 1960; rules can produce writing that freedom never would.', 'Workshop of potential literature.'],
        ['Why is La Disparition more than a trick?', 'The missing letter becomes part of a story about something that has disappeared.', 'Form and meaning together.'],
        ['Describe the inverted U that Acar and colleagues found.', 'Too few constraints: people take the easiest path. Too many: they feel trapped. A moderate amount often helps creativity most.', '145 studies.'],
        ['Give one example of each constraint type for "design a poster for a school club."', 'Materials: only black marker and one colour. Time: first version in 20 minutes. Form: one picture and five words. Forbidden: no photos.', 'Four types.'],
        ['When do you add a constraint, and when do you remove one?', 'Add one when you feel stuck or bored; remove one when you feel trapped.', 'Move along the U.'],
        ['Compare Wright’s and Poe’s constraints: type and purpose.', 'Wright: forbidden (no letter e), chosen as a challenge. Poe: form (length about 100 lines, a refrain), chosen to control the effect on the reader.', 'Same tool, different aims.']],
      pxj: [['ウリポとは何で、中心の考えは何か。', '1960年にパリでできた、フランスの作家と数学者の会。決まりは、自由からは決して出ない文章を生む。', '潜在的文学工房。'],
        ['『消失』が、ただの曲芸でないのはなぜか。', '消えた文字が、何かが消えた物語の一部になっているから。', '形と意味がいっしょ。'],
        ['アジャルたちが見つけた逆U字を説明する。', '制約が少なすぎると楽な道をとる。多すぎると閉じこめられた感じになる。ほどほどの量が、いちばん創造性を助けることが多い。', '145の研究。'],
        ['「サークルのポスターを作る」で、4種類の制約の例を1つずつあげる。', '材料：黒ペンと1色だけ。時間：最初の版を20分で。形：絵1つと5語。禁止：写真なし。', '4つの種類。'],
        ['制約を足すのはいつで、外すのはいつか。', '行きづまったり退屈したりしたら1つ足す。閉じこめられた感じなら1つ外す。', 'U の上を動く。'],
        ['ライトとポーの制約をくらべる：種類とねらい。', 'ライト：禁止（e を使わない）。挑戦として選んだ。ポー：形（約100行、くり返し句）。読み手への効果を決めるために選んだ。', '同じ道具、ちがうねらい。']]
    },
    las105u7: {
      w: ['Jansson and Smith showed that an example pulls new designs toward its own features, often without the designer noticing.',
        'Even a warning did not stop the copying, which shows that fixation works below conscious choice.',
        'Ideas you make first stay in your mind, so the examples you see later have something to compete with.',
        'The researchers built in the straw and the mouthpiece as poor choices, so copying them showed fixation clearly.',
        'Listing what the examples share makes their hidden pull visible, and dropping one shared feature breaks it on purpose.'],
      wj: ['ジャンソンとスミスは、お手本が、新しいデザインを自分の特徴のほうへ引きよせることを示した。デザイナーが気づかないことも多い。',
        '注意されてもまねは止まらなかった。固着は、意識して選ぶよりも下のところで働く。',
        '先に出した自分のアイデアは頭に残るので、あとで見るお手本と張り合えるものができる。',
        '研究者はストローと飲み口をわざと悪い選択として入れた。だからそれをまねたことで固着がはっきり見えた。',
        'お手本の共通点を書き出すと、かくれた引力が見え、共通の特徴を1つわざと外すと、それが断ち切れる。'],
      x: [['Francis Bacon wrote in 1620 that "the human understanding, when any proposition has been once laid down ... forces everything else to add fresh support and confirmation." Which effect in this lecture is most like what Bacon describes?', 'Design fixation: a first example pulls later ideas toward itself', ['The creative cliff illusion: ideas seem to run out', 'Self-efficacy: belief grows from small wins', 'Random entry: an unrelated word starts the search'],
        'In both, something adopted first bends everything that comes after it.'],
        ['A team designing a new umbrella first studies the best-selling umbrella, then makes ten sketches. All ten have a curved handle and a round canopy. Following this lecture, what should the team do next?', 'List what the sketches share, then design one umbrella without a curved handle or without a round canopy', ['Pick the best of the ten sketches', 'Study the best-seller again more carefully', 'Stop, because the best-seller is already right'],
        'The shared features are the trace of fixation; deliberately dropping one is the third defence.']],
      xj: [['フランシス・ベーコンは1620年に「人間の知性は、ひとたびある命題を受け入れると…ほかのすべてに、新しい支えと確認を加えさせる」と書いた。この講で、ベーコンの言うことにいちばん近い現象は？', 'デザインの固着：最初のお手本が、あとのアイデアを自分へ引きよせる', ['創造性のがけの錯覚：アイデアが尽きるように見える', '自己効力感：小さな成功から信念が育つ', 'ランダム・エントリー：関係のない語から探し始める'],
        'どちらも、先に受け入れたものが、あとに来るものをすべて曲げる。'],
        ['新しいかさをデザインするチームが、まずいちばん売れているかさを調べ、それから10枚スケッチしました。10枚とも、曲がった持ち手と丸い布です。この講にしたがうと、チームが次にすることは？', 'スケッチの共通点を書き出し、曲がった持ち手か丸い布のないかさを1つデザインする', ['10枚からいちばんよいものを選ぶ', '売れ筋のかさをもっとよく調べる', '売れ筋がもう正しいので、やめる'],
        '共通の特徴は固着のあと。1つをわざと外すのが3つめの守り。']],
      f: { tm: 'Object: my notebook. My own ideas first (10 minutes): pages that can be torn out and re-ordered, a pocket for receipts, a dot grid. Then five notebooks online: all were rectangles of paper pages bound on one side. Dropped feature from the draw: no paper. Result: a thin whiteboard card the size of a phone; I take a photo of each page before wiping it. It cannot replace a notebook for everything, but for daily to-do lists it is better, and I would not have reached it by looking at notebooks first.',
        tmj: '対象：自分のノート。まず自分のアイデア（10分）：切りとって並べかえられるページ、レシート用のポケット、点の方眼。それからネットでノートを5冊見た：どれも、紙のページを片側でとじた長方形。素材くじで外す特徴：紙なし。結果：スマホくらいの大きさのうすいホワイトボードのカード。消す前に写真をとる。何にでもノートの代わりにはならないが、毎日のやることリストにはこのほうがよい。先にノートを見ていたら、ここには来なかった。',
        refs: ['D. G. Jansson and S. M. Smith, "Design fixation," Design Studies 12 (1991), 3–11', 'Francis Bacon, Novum Organum (1620), Book I, aphorisms XXXVIII–LXVIII ("the idols")', 'OpenStax Organizational Behavior, 6.4 Barriers to Effective Decision-Making'] },
      ...RD(src('Francis Bacon, Novum Organum (1620), Book I, aphorisms XXXVIII–LXVIII, on the four kinds of "idols"', 'フランシス・ベーコン『ノヴム・オルガヌム』（1620年）第1巻、アフォリズム38〜68「イドラ」（英語）', GB(45988), 47,
        'Bacon names four idols: of the Tribe, the Den, the Market and the Theatre. For each, write one modern example that could fix a designer on the first idea.',
        'ベーコンは4つのイドラをあげる：種族・洞窟（ほら穴）・市場・劇場。それぞれについて、デザイナーを最初のアイデアに固着させうる今の例を1つずつ書く。'),
        tb('ob', '6.4', 'Barriers to Effective Decision-Making', '6-4-barriers-to-effective-decision-making', 16,
          'Which barrier in the section is closest to design fixation? Explain how "own ideas before examples" would weaken it.',
          '節の障害のうち、デザインの固着にいちばん近いのはどれか。「お手本の前に自分のアイデア」がそれをどう弱めるか説明する。'),
        tb('ob', '6.5', 'Improving the Quality of Decision-Making', '6-5-improving-the-quality-of-decision-making', 27,
          'Pick one method in the section for improving decisions and say how it could reduce fixation on a single example.',
          '節の、決め方をよくする方法から1つ選び、それが1つのお手本への固着をどう減らせるか言う。'),
        qp('ob', 6, 'chapter-review-questions', 15),
        qp('ob', 6, 'managerial-decision-exercises', 15)),
      px: [['Describe Jansson and Smith’s experiment and its result.', 'Designers made products such as a spill-proof cup; some first saw an example with a straw and mouthpiece built in as poor choices. Those who saw it copied its features much more often, even when told they were problems.', 'Design fixation.'],
        ['Why can a model-answer habit make fixation stronger?', 'If you learned by studying the correct answer first, your first move is to look for the model, which narrows the field before you start.', 'Good for exams, risky for creating.'],
        ['List the three defences against fixation.', 'Own ideas before examples; many different examples, not one; list what they share and design without one shared feature.', 'Own, many, drop one.'],
        ['Why look at many examples instead of one?', 'So no single example becomes the center that pulls all ideas toward it.', 'Spread the pull.'],
        ['What does Bacon say the understanding does once it adopts a proposition, and how is that like fixation?', 'It forces everything else to add support and confirmation; like fixation, the first thing adopted bends what follows.', 'Aphorism XLVI.'],
        ['Design a better school chair: write three own ideas, then two features most chairs share, and drop one.', 'Example: own ideas: a chair that rocks slightly, a hook for bags, a fold-out shelf. Shared features: four legs, a back. Dropped: four legs; a one-leg stool on a wide base that lets students move a little while sitting.', 'Own ideas first.']],
      pxj: [['ジャンソンとスミスの実験と結果を説明する。', 'デザイナーがこぼれないカップなどを考えた。一部の人は先に、ストローと飲み口がわざと悪い選択として入ったお手本を見た。見た人は、問題だと言われても、その特徴をずっと多くまねた。', 'デザインの固着。'],
        ['模範解答の習慣が固着を強めるのはなぜか。', '正しい答えを先に学んで身につけると、最初の動きがお手本さがしになり、始める前に考える場がせまくなる。', '試験にはよく、創ることにはあぶない。'],
        ['固着への3つの守りをあげる。', 'お手本の前に自分のアイデア。1つでなく、ちがうお手本をたくさん。共通点を書き、共通の特徴を1つ外してデザインする。', '自分・たくさん・1つ外す。'],
        ['お手本を1つでなくたくさん見るのはなぜか。', 'どれか1つが中心になって、すべてのアイデアを引きよせないように。', '引力を分ける。'],
        ['ベーコンは、知性が命題を受け入れると何をすると言うか。それは固着とどう似ているか。', 'ほかのすべてに支えと確認を加えさせる。固着と同じく、先に受け入れたものが、あとのものを曲げる。', 'アフォリズム46。'],
        ['よりよい学校のいすをデザインする：自分のアイデア3つ、多くのいすの共通点2つを書き、1つを外す。', '例：自分のアイデア：少しゆれるいす、かばんのフック、出し入れできるたな。共通点：4本の脚、背もたれ。外す：4本の脚。広い台の1本脚のいすで、すわったまま少し動ける。', '自分のアイデアを先に。']]
    },
    las105u8: {
      w: ['E asks what you could remove; taking something away is often the simplest new idea.',
        'The film kept the seaweed apart from the rice until the moment of opening, so it stayed crisp: a rearrangement.',
        'A vague "any ideas?" gives the mind nothing to do, while each letter is a specific move it can carry out.',
        null,
        'Folding flat changes the chair’s shape so it can hang on a wall, which is mainly the modify move.'],
      wj: ['E は何を取りのぞけるかを問う。何かを取るのは、いちばん簡単な新しいアイデアであることが多い。',
        'フィルムがのりを開けるまでごはんからはなしておくので、のりがパリッとしたまま。並べかえの動き。',
        'ばくぜんとした「何かアイデアは？」は、心にすることを与えない。文字の1つ1つは、心が実際にできる具体的な動き。',
        null,
        '平らにたたむのは、かべにかけられるよう、いすの形を変えること。おもに「修正」の動き。'],
      r: { 3: ['A café owner takes the shop’s best seller and asks: "What could we remove? Who else could use it? What if we reversed the order?" Which tool, arranged by Bob Eberle in 1971, is the owner using?', 'SCAMPER', ['Random entry', 'The draw rule', 'The idea walk'],
        'Eliminate, put to another use and reverse are three of SCAMPER’s seven questions.'] },
      rj: { 3: ['カフェの店主が店のいちばんの売れ筋をとり、「何を取りのぞける？ ほかにだれが使える？ 順番を逆にしたら？」と問います。店主が使っている、1971年にボブ・エバールがまとめた道具は？', 'SCAMPER', ['ランダム・エントリー', '引き方の決まり', 'アイデア散歩'],
        '取りのぞく・ほかの使い道・逆にするは、SCAMPER の7つの質問のうちの3つ。'] },
      x: [['Samuel Smiles (1859) tells how James Watt, given a model of Newcomen’s steam engine to repair, studied heat and condensation and went on to build his own condensing engine. Which idea in this lecture does Watt’s story best illustrate?', 'Most new things are old things changed in typical ways', ['New things are made from nothing by sudden genius', 'Repairs never lead to inventions', 'Checklists replace the need for study'],
        'Watt started from an existing machine and changed it, after long study; Smiles stresses his industry, not a flash from nowhere.'],
        ['A school-bag maker asks, "Who else could use our bag, and where?" Which SCAMPER question is this?', 'P: put to another use', ['S: substitute', 'E: eliminate', 'C: combine'],
        'Finding new users and places for an existing thing is the "put to another use" move.']],
      xj: [['サミュエル・スマイルズ（1859年）は、ニューコメンの蒸気機関の模型の修理を任されたジェイムズ・ワットが、熱と凝結を学び、やがて自分の凝縮式の機関を作った話を書いている。この講のどの考えを、ワットの話はいちばんよく表している？', '新しいもののほとんどは、古いものを決まった方法で変えたもの', ['新しいものは、ひらめきで無から作られる', '修理が発明につながることはない', 'チェックリストがあれば勉強は要らない'],
        'ワットはある機械から出発し、長い勉強のあとでそれを変えた。スマイルズがたたえるのは、どこからともなく来るひらめきではなく、勤勉。'],
        ['かばんの会社が「ほかにだれが、どこでこのかばんを使える？」と問います。SCAMPER のどの質問？', 'P：ほかの使い道', ['S：置きかえ', 'E：取りのぞき', 'C：組み合わせ'],
        'いまあるものの新しい使い手や場所をさがすのは「ほかの使い道」の動き。']],
      f: { tm: 'Object: my water bottle. S: a body made of rice husk instead of plastic. C (from the draw, a calendar): seven marks for the days of the week, so I can see if I finished today’s bottle. A: borrow the squeeze valve of a cycling bottle so I can drink while walking. M: a half-size version that fits a jacket pocket. P: freeze it and use it as a cold pack on hot days. E: remove the screw lid and use a sliding cover. R: carry it upside down so the lid never leaks onto my books. Best: the calendar marks, because they also help the habit.',
        tmj: '対象：自分の水筒。S：プラスチックの代わりにもみがらの本体。C（素材くじのカレンダー）：曜日の印を7つつけ、今日の分を飲みきったか見える。A：自転車用ボトルの押して出す口を借り、歩きながら飲める。M：上着のポケットに入る半分の大きさ。P：こおらせて、暑い日の保冷剤にする。E：ねじのふたを外し、スライドのふたに。R：さかさまに持ち歩き、ふたがもれて本をぬらさないように。いちばんはカレンダーの印。習慣づくりにも役立つから。',
        refs: ['Bob Eberle, SCAMPER: Games for Imagination Development (1971)', 'Samuel Smiles, Self-Help (1859), Chapter II, "Leaders of Industry—Inventors and Producers"', 'OpenStax Entrepreneurship, 1.1 Entrepreneurship Today'] },
      ...RD(src('Samuel Smiles, Self-Help (1859), Chapter II, "Leaders of Industry—Inventors and Producers," the whole chapter (Watt, Arkwright, Peel, Heathcoat, Jacquard and others)', 'サミュエル・スマイルズ『自助論』（1859年）第2章「産業の指導者たち：発明家と生産者」全体（ワット・アークライト・ピール・ヒースコート・ジャカールほか）（英語）', GB(935), 106,
        'Choose two inventors from the chapter and say which SCAMPER move each invention mostly used. Smiles credits patient industry more than genius: given this course, do you agree? Give one reason.',
        '章から発明家を2人選び、それぞれの発明がおもにどの SCAMPER の動きを使ったか言う。スマイルズは才能より、ねばり強い勤勉をたたえる。この科目をふまえて、賛成か。理由を1つ。'),
        tb('ent', '1.1', 'Entrepreneurship Today', '1-1-entrepreneurship-today', 36,
          'Find one business in the section that grew by changing an existing product or service rather than inventing a new one. Which SCAMPER letter fits it best?',
          '節の中から、新しく発明するのではなく、いまある商品やサービスを変えて育った事業を1つ見つける。いちばん合う SCAMPER の文字は？')),
      px: [['Write the seven SCAMPER questions.', 'Substitute: what instead? Combine: join with what? Adapt: what is like this, what can I borrow? Modify: bigger, smaller, other shape? Put to another use: who else, where? Eliminate: what can I remove? Reverse or rearrange: opposite order, upside down?', 'S-C-A-M-P-E-R.'],
        ['Which moves made the convenience-store rice ball?', 'Combine (rice, filling, seaweed), modify (a size for one hand), rearrange (a film that keeps the seaweed apart until opening).', 'Ordinary steps, together.'],
        ['Why do concrete checklists help more than "be creative"?', 'They replace a vague question with specific moves the mind can actually perform; training reviews favour concrete techniques practised on realistic problems.', 'Moves, not wishes.'],
        ['What is the danger of SCAMPER, and how do you avoid it?', 'Mechanical use, filling in seven boxes; treat the letters as doors to open quickly and keep the promising ones.', 'Doors, not a form.'],
        ['According to Smiles, how did Watt’s condensing engine begin?', 'With repairing a model of Newcomen’s engine at the University of Glasgow, after which he studied heat, evaporation and condensation.', 'An old thing changed.'],
        ['Run SCAMPER on a pencil: one idea per letter.', 'Example: S: graphite in a recycled-paper body. C: pencil plus ruler. A: borrow a lipstick twist. M: triangular for grip. P: a plant marker. E: no eraser, a cleaner top. R: lead at both ends.', 'Speed over polish.']],
      pxj: [['SCAMPER の7つの質問を書く。', '置きかえ：代わりに何？ 組み合わせ：何とつなぐ？ 応用：にたものは何、何を借りる？ 修正：大きく・小さく・別の形？ ほかの使い道：ほかにだれ、どこで？ 取りのぞき：何を取れる？ 逆・並べかえ：逆の順、さかさまは？', 'S-C-A-M-P-E-R。'],
        ['コンビニのおにぎりを作ったのは、どの動きか。', '組み合わせ（ごはん・具・のり）、修正（片手の大きさ）、並べかえ（開けるまでのりをはなしておくフィルム）。', 'ふつうの手順が、合わさる。'],
        ['具体的なチェックリストが「創造的になろう」より役立つのはなぜか。', 'ばくぜんとした問いを、心が実際にできる具体的な動きに変えるから。訓練の研究のまとめも、本物に近い問題で練習する具体的な技法をよしとしている。', '願いでなく、動き。'],
        ['SCAMPER の危なさは何で、どうさけるか。', '7つのらんをうめるだけの機械的な使い方。文字を、すばやく開けるドアとして使い、見こみのあるものを残す。', '書式でなく、ドア。'],
        ['スマイルズによると、ワットの凝縮式の機関はどう始まったか。', 'グラスゴー大学のニューコメンの機関の模型を修理することから。そのあと熱・蒸発・凝結を学んだ。', '古いものを変える。'],
        ['えんぴつに SCAMPER を使う：文字ごとにアイデアを1つ。', '例：S：再生紙のじくに黒鉛。C：えんぴつと定規。A：口紅のくり出しを借りる。M：持ちやすい三角形。P：植木の名札。E：消しゴムなし、すっきりした頭。R：両はしにしん。', '仕上げより速さ。']]
    },
    las105u9: {
      w: ['Like the small groups of soldiers, many weak rays from different directions add up to full strength only at the tumor.',
        'The knowledge was already there; the hint only told people to make the connection.',
        'Removing the topic lets you see that a medical problem can share its structure with problems in war, cities or nature.',
        null,
        'Stripping the topic (stadium, fans) leaves the structure "too much flow arrives at one narrow point," which you can find elsewhere.'],
      wj: ['兵の小さな部隊のように、別々の方向からの弱い放射線がたくさん、はれもののところでだけ全部の強さになる。',
        '知識はもうあった。ヒントは、つなげるよう言っただけ。',
        '話題を外すと、医学の問題が、戦い・都市・自然の問題と同じ組み立てをもつことが見える。',
        null,
        '話題（競技場・ファン）を外すと「1つのせまい所に流れが多すぎる」という組み立てが残り、それをほかの場所でさがせる。'],
      r: { 3: ['A teacher gives the tumor problem to a class of 30 without any story or hint. Based on Gick and Holyoak’s results, about how many students would you expect to solve it?', 'About 3', ['About 27', 'About 15', 'None'],
        'Only about one in ten solved it on their own, so about 3 out of 30.'] },
      rj: { 3: ['先生が30人のクラスに、物語もヒントもなしで、はれものの問題を出します。ジックとホリオークの結果からすると、解けるのは何人くらいと見こめる？', '約3人', ['約27人', '約15人', '0人'],
        '自分だけで解けたのは約10人に1人。だから30人なら約3人。'] },
      x: [['Charles Darwin wrote that in October 1838 he "happened to read for amusement ‘Malthus on Population’" and, being well prepared to appreciate the struggle for existence, at once saw that favourable variations would tend to be preserved. What made Malthus useful to him?', 'A pattern from a distant field, human population, matched the abstract problem he was working on in nature', ['Malthus had already described natural selection in plants', 'A teacher gave Darwin the book as a hint to the answer', 'Malthus wrote only about animals and plants'],
        'Malthus wrote about human population; Darwin carried its structure, more births than can survive, over to species.'],
        ['Your problem: a hospital emergency room is crowded at night. Which question follows the analogy technique?', 'Where else does "too many arrivals at one point at certain times" get solved, for example at airports or restaurants?', ['How have other emergency rooms in this city solved it?', 'How can we build a bigger emergency room?', 'Who is to blame for the crowding?'],
        'The technique first makes the problem abstract and then searches distant fields, not the same field.']],
      xj: [['チャールズ・ダーウィンは、1838年10月に「楽しみのためにたまたまマルサスの『人口論』を読み」、生存競争を理解する準備ができていたので、すぐに、有利な変異は残りやすいと気づいたと書いた。マルサスが彼の役に立ったのはなぜ？', '遠い分野（人の人口）の型が、自然の中で彼が取り組んでいた抽象的な問題に合ったから', ['マルサスが、植物の自然選択をもう書いていたから', '先生が答えのヒントとして本をわたしたから', 'マルサスは動物と植物のことだけを書いたから'],
        'マルサスは人の人口について書いた。ダーウィンは、その組み立て（生き残れるより多く生まれる）を種へ運んだ。'],
        ['問題：病院の救急外来が夜にこみ合う。たとえの技法にそった問いは？', '「ある時間に1つの所へ到着が多すぎる」が、ほかのどこで解かれているか。たとえば空港やレストランでは？', ['この市のほかの救急外来はどう解いたか？', 'どうすればもっと大きな救急外来を建てられるか？', 'こみ合うのはだれのせいか？'],
        'この技法は、まず問題を抽象的にし、同じ分野ではなく遠い分野をさがす。']],
      f: { tm: 'Problem: in our shared flat, dishes pile up and no one feels responsible. Abstract version: a shared task with no clear owner keeps being postponed. Ant colony (no boss; each ant reacts to a simple signal): a magnet on the rack; whoever adds the fifth dish flips it and washes. Football team (fixed positions): each person owns one day of the week. Kitchen at rush hour ("clean as you go," each cook clears their station before the next order): wash your own dish within ten minutes. We tried the kitchen rule first because it is the simplest.',
        tmj: '問題：シェアハウスで皿がたまり、だれも自分の責任と思わない。抽象的に言うと：持ち主のはっきりしない共有の仕事が、あと回しにされ続ける。アリの巣（親分なし、アリは単純な合図に反応する）：水切りかごのマグネット。5枚めの皿を置いた人がそれを返して洗う。サッカーチーム（決まったポジション）：曜日ごとに担当を決める。いそがしい時間の台所（「使ったら片づける」、料理人は次の注文の前に自分の場所を片づける）：自分の皿は10分以内に洗う。いちばん簡単なので、まず台所の決まりをためした。',
        refs: ['M. L. Gick and K. J. Holyoak, "Analogical problem solving," Cognitive Psychology 12 (1980), 306–355', 'Charles Darwin, Autobiography (written 1876, published 1887)', 'T. R. Malthus, An Essay on the Principle of Population (1798), Chapters 1–2'] },
      ...RD(src('Charles Darwin, Autobiography, the pages on how he reached the theory of natural selection (1837–1838) and his "golden rule" about contrary facts', 'チャールズ・ダーウィン『自伝』の、自然選択の考えにたどりついたいきさつ（1837〜1838年）と、反対の事実についての「黄金律」のページ（英語）', GB(2010), 17,
        'Darwin read Malthus "for amusement." What had he already prepared that made the connection possible? Then explain his "golden rule" about facts that opposed his results, and why it matters for any idea borrowed from another field.',
        'ダーウィンはマルサスを「楽しみのために」読んだ。つながりを可能にした、すでにそなえていたものは何か。次に、自分の結果に反する事実についての「黄金律」を説明し、ほかの分野から借りたアイデアにそれが大事な理由を言う。'),
        src('T. R. Malthus, An Essay on the Principle of Population (1798), Chapters 1–2', 'T・R・マルサス『人口論』（1798年）第1〜2章（英語）', GB(4239), 40,
          'Malthus says population, when unchecked, increases in a "geometrical ratio" and food only in an "arithmetical ratio." State his argument in two sentences in abstract terms, without people or food, so that it could fit another field. Where else could the same structure appear?',
          'マルサスは、人口はおさえがなければ「等比級数」でふえ、食べ物は「等差級数」でしかふえないと言う。人や食べ物を使わずに、ほかの分野にも合うよう、議論を抽象的に2文で言う。同じ組み立ては、ほかのどこに現れうるか。'),
        tb('psy', '7.3', 'Problem Solving', '7-3-problem-solving', 15,
          'The section describes problem-solving strategies and obstacles such as mental set and functional fixedness. Which obstacle best explains why most people did not use the fortress story without a hint?',
          '節は問題解決の方法と、構えや機能的固着などの障害を説明している。ヒントがないと、ほとんどの人が城の話を使わなかったのは、どの障害でいちばんよく説明できるか。'),
        tb('ent', '1.3', 'The Entrepreneurial Mindset', '1-3-the-entrepreneurial-mindset', 14,
          'Find one habit of mind in the section that would help someone borrow solutions from distant fields, and give an example.',
          '節の中から、遠い分野から解決を借りるのに役立つ心の習慣を1つ見つけ、例をあげる。'),
        qp('ob', 6, 'critical-thinking-case', 15),
        qp('ent', 1, 'review-questions', 15)),
      px: [['State the tumor problem and its solution.', 'A strong ray destroys the tumor but also the healthy tissue it passes; a weak ray is safe but useless. Send many weak rays from different directions so they meet at the tumor.', 'The fortress story.'],
        ['Give the three success rates and what changed between them.', 'Alone: about 1 in 10. After reading the story: about 3 in 10. With a hint that the story might help: about 3 in 4.', 'The hint mattered most.'],
        ['Why must analogy be a deliberate step, not a hope?', 'Even when people knew a matching story, most did not connect it until told to; the connection does not happen by itself.', 'Knowledge is not use.'],
        ['Write the two moves of the analogy technique.', 'Describe the problem in abstract terms without its topic; ask where else that abstract problem appears and how it was solved there.', 'Abstract, then search.'],
        ['How did Darwin use Malthus? Name the source field and the target field.', 'Source: human population (more born than can survive). Target: species in nature, leading to the idea that favourable variations are preserved.', 'Distant field, same structure.'],
        ['Problem: students forget to return library books. Write an abstract version and two distant fields where it is solved.', 'Abstract: borrowed things are not returned on time. Fields: shared bikes (a deposit returned on docking), restaurants (a buzzer that reminds when the table is due).', 'Remove the topic.']],
      pxj: [['はれものの問題と、その解き方を言う。', '強い放射線ははれものをこわすが、通り道の健康な組織もこわす。弱い放射線は安全だが効かない。別々の方向から弱い放射線をたくさん当て、はれもので重なるようにする。', '城の話。'],
        ['3つの成功率と、そのあいだで何が変わったかを言う。', '自分だけ：約10人に1人。物語を読んだあと：約10人に3人。物語が役立つかもというヒントつき：約4人に3人。', 'ヒントがいちばん効いた。'],
        ['たとえが、願いでなく、わざと取る手順でなければならないのはなぜか。', '合う物語を知っていても、ほとんどの人は言われるまでつなげなかった。つながりはひとりでには起こらない。', '知っていることと使うことは別。'],
        ['たとえの技法の2つの動きを書く。', '話題を外して、問題を抽象的に言う。その抽象的な問題がほかのどこに現れ、どう解かれたかを問う。', '抽象化して、さがす。'],
        ['ダーウィンはマルサスをどう使ったか。出どころの分野と行き先の分野を言う。', '出どころ：人の人口（生き残れるより多く生まれる）。行き先：自然の中の種。有利な変異が残るという考えへ。', '遠い分野、同じ組み立て。'],
        ['問題：学生が図書館の本を返し忘れる。抽象的な形と、それが解かれている遠い分野を2つ書く。', '抽象：借りたものが期限どおりに返らない。分野：シェアサイクル（もどすと返る保証金）、レストラン（席の時間を知らせるブザー）。', '話題を外す。']]
    },
    las105u10: {
      w: ['Dietz left the machine almost unchanged and redesigned the experience: painted rooms and a story the staff tell.',
        'Empathy comes first because you cannot design well for people whose fears and needs you have not seen.',
        'A story about the last time shows what really happened, while "Would you like...?" invites polite guesses.',
        'The noisy tunnel frightened children so much that they could not lie still, so many had to be sedated.',
        'Watching real students carry their bags shows where they struggle; the other options start from the maker, not the user.'],
      wj: ['ディーツは機械をほとんど変えず、体験を作りかえた。色をぬった部屋と、スタッフが語る物語。',
        '共感が先なのは、こわさや必要を見ていない人のために、よいデザインはできないから。',
        '「最後に…したとき」の話は、本当に起きたことを示す。「…はほしいですか」は、えんりょした推測をまねく。',
        'うるさいトンネルがこわくて、子どもはじっとしていられなかった。だから多くの子に鎮静が必要だった。',
        '本物の学生がかばんを運ぶのを見ると、どこで困っているかが分かる。ほかの選択肢は使う人ではなく、作る側から始めている。'],
      x: [['Florence Nightingale wrote in Notes on Nursing (1859) that it is "rarely the loudness of the noise" that hurts a sick person, and that "to any but an old nurse, or an old patient," the suffering caused by seeing the same walls day after day would be "quite inconceivable." What does she say makes such needs visible?', 'Long experience close to the patient, a view that outsiders lack', ['Louder alarms in hospitals', 'The opinions of architects', 'Reading reports without seeing patients'],
        'She says only someone who has lived beside the patient sees these needs, which is the point of the empathy stage.'],
        ['A team designing a better bus stop asks people, "Would you like a bus stop with a screen?" Almost everyone says yes. What would this lecture suggest instead?', 'Ask "Tell me about the last time you waited at this stop," and watch people waiting', ['Build the screen, because people said yes', 'Ask more people the same question', 'Ask engineers which screen is cheapest'],
        'Opinions about a proposed thing are polite guesses; stories and observation show the real need.']],
      xj: [['フローレンス・ナイチンゲールは『看護覚え書』（1859年）に、病人を苦しめるのは「音の大きさであることはめったにない」と書き、毎日同じかべを見ることからくる苦しみは「年をとった看護師か、年をとった患者でなければ、まったく想像できない」と書いた。こうした必要を見えるようにするのは何だと彼女は言う？', '患者のそばでの長い経験。外の人にはない見方', ['病院のもっと大きな警報', '建築家の意見', '患者を見ずに報告書を読むこと'],
        '患者のそばで暮らした人だけがこれらの必要を見る、と彼女は言う。それが共感の段階の要点。'],
        ['よりよいバス停をデザインするチームが「画面つきのバス停はほしいですか」と聞くと、ほとんどの人が「はい」と答えました。この講は、代わりに何をすすめる？', '「このバス停で最後に待ったときのことを話してください」と聞き、待っている人を観察する', ['みんなが「はい」と言ったので画面を作る', 'もっと多くの人に同じ質問をする', 'どの画面がいちばん安いか技術者に聞く'],
        '提案されたものへの意見は、えんりょした推測。話と観察が本当の必要を示す。']],
      f: { tm: 'Observation, 10 minutes at the university printer: three people sighed when it asked for a login code, and one student had written the code on a hand. Interview: "Tell me about the last time you printed something." Answer: printing slides five minutes before class, a queue, and not knowing whether the job had gone through. Need: certainty that the print is coming. Idea, with the train conductor from the draw: a "conductor" screen that announces the next three print jobs by name and expected time, like station announcements.',
        tmj: '観察：大学のプリンターで10分。ログインのコードを求められると3人がため息をついた。1人はコードを手に書いていた。インタビュー：「最後に何かを印刷したときのことを話して」。答え：授業の5分前にスライドを印刷、列、送れたかどうか分からない。必要：印刷が来るという確かさ。素材くじの車掌から：駅の案内のように、次の3つの印刷を名前と予定時刻で知らせる「車掌」画面。',
        refs: ['Doug Dietz’s account of the GE Adventure Series, in T. Kelley and D. Kelley, Creative Confidence (2013)', 'Florence Nightingale, Notes on Nursing: What It Is, and What It Is Not (1859), Chapters IV–V', 'OpenStax Entrepreneurship, 6.3 Design Thinking'] },
      ...RD(src('Florence Nightingale, Notes on Nursing: What It Is, and What It Is Not (1859), Chapter IV, "Noise," and Chapter V, "Variety"', 'フローレンス・ナイチンゲール『看護覚え書』（1859年）第4章「音」と第5章「変化」（英語）', GB(12439), 54,
        'List three needs of patients that Nightingale noticed in these chapters that a hospital designer focused on machines might miss. Which could you find out by observation, and which by a "last time" interview?',
        'この2章でナイチンゲールが気づいた、機械に目を向けた病院の設計者が見落としそうな患者の必要を3つあげる。観察で分かりそうなのはどれで、「最後に…したとき」のインタビューで分かりそうなのはどれか。'),
        tb('ent', '6.3', 'Design Thinking', '6-3-design-thinking', 13,
          'Write the stages of design thinking as the section gives them, and mark where Dietz’s hospital visits belong.',
          '節があげるデザイン思考の段階を書き、ディーツの病院訪問がどこに入るか印をつける。'),
        tb('ob', '19.5', 'Design Thinking', '19-5-design-thinking', 6,
          'Compare this short account of design thinking with Entrepreneurship 6.3. Write one point both share and one that only one of them stresses.',
          'このデザイン思考の短い説明を、Entrepreneurship の6.3とくらべる。両方に共通する点を1つ、片方だけが強調する点を1つ書く。'),
        qp('ent', 6, 'discussion-questions', 15),
        qp('ob', 19, 'chapter-review-questions', 15),
        qp('ob', 19, 'critical-thinking-case', 15)),
      px: [['What did Dietz see on his hospital visit, and what did he learn about sedation?', 'A young girl walking toward his MRI in tears; many children had to be sedated just to stay still for a scan.', 'The person inside the machine.'],
        ['In the Adventure Series, what changed and what stayed the same?', 'The rooms and the story changed (pirate ships, jungles, a canoe the child must keep still); the machine itself barely changed.', 'Experience, not hardware.'],
        ['Define empathy in design and contrast it with the exam habit.', 'Understanding the people you design for before generating ideas; the exam habit solves the problem as given, without asking whose problem it is.', 'People before ideas.'],
        ['Name two clues to note when observing.', 'Where people hesitate or sigh, and where they invent their own fix.', 'Workarounds reveal needs.'],
        ['Rewrite as "last time" questions: "Would you use a study app?" and "Do you like the cafeteria?"', '"Tell me about the last time you studied on your phone." "Tell me about the last time you ate in the cafeteria."', 'Stories, not opinions.'],
        ['Give one need Nightingale saw and explain how an outsider might miss it.', 'Example: patients suffer from noise that creates expectation, such as whispering outside the door, more than from loud building work; an outsider would measure loudness and miss it.', 'Chapter IV.']],
      pxj: [['ディーツは病院で何を見て、鎮静について何を知ったか。', '自分のMRIへ泣きながら歩いていく小さな女の子。多くの子どもが、検査のあいだじっとしているためだけに鎮静を受けていた。', '機械の中の人。'],
        ['アドベンチャー・シリーズで、何が変わり、何が変わらなかったか。', '部屋と物語が変わった（海賊船・ジャングル・子どもがじっとしていなければならないカヌー）。機械そのものはほとんど変わらなかった。', '機械ではなく体験。'],
        ['デザインの共感を定義し、試験の習慣とくらべる。', 'アイデアを出す前に、デザインする相手の人を理解すること。試験の習慣は、だれの問題かを問わず、出された問題をそのまま解く。', 'アイデアより先に人。'],
        ['観察するとき書きとめる手がかりを2つあげる。', '人がためらったり、ため息をついたりするところ。自分で工夫をこしらえているところ。', '工夫が必要を見せる。'],
        ['「最後に…したとき」の質問に書き直す：「勉強アプリを使いますか」「食堂は好きですか」', '「最後にスマホで勉強したときのことを話して」「最後に食堂で食べたときのことを話して」', '意見でなく、話。'],
        ['ナイチンゲールが見た必要を1つあげ、外の人が見落としうる理由を説明する。', '例：患者は、大きな工事の音より、戸の外のひそひそ話のような、何かを待たせる音に苦しむ。外の人は音の大きさを測り、それを見落とす。', '第4章。']]
    },
    las105u11: {
      w: ['The children put the marshmallow on early, saw what fell and rebuilt many times while there was still time.',
        'Making several designs before feedback led to ads that experts rated better, that got more clicks, and to more confident designers.',
        'Small, early, cheap failures do not feel like judgments, so the fear of failure shrinks.',
        null,
        'The adults’ plan put the weight on at the end, when there was no time left to learn from the collapse.'],
      wj: ['子どもたちはマシュマロを早くのせ、何がたおれるかを見て、時間のあるうちに何度も作り直した。',
        '意見をもらう前にいくつものデザインを作ると、専門家の評価が高く、クリックも多い広告になり、デザイナーの自信も高まった。',
        '小さく、早く、安い失敗は判決のように感じられないので、失敗へのこわさが小さくなる。',
        null,
        '大人の計画は重さを最後にのせたので、たおれても、そこから学ぶ時間が残っていなかった。'],
      r: { 3: ['A club runs the marshmallow challenge at its first meeting. Using the standard rules, how long should the timer be set for?', '18 minutes', ['5 minutes', '1 hour', '1 day'],
        'The standard challenge gives 18 minutes: short enough that spending it on one perfect plan is costly.'] },
      rj: { 3: ['あるサークルが最初の集まりでマシュマロ・チャレンジをします。ふつうのルールなら、タイマーを何分にする？', '18分', ['5分', '1時間', '1日'],
        'ふつうのチャレンジは18分。1つの完ぺきな計画に使うと高くつくくらい短い。'] },
      x: [['The Wright brothers wrote that, distrusting the published tables, they built two testing machines and made "measurements on a great number of different-shaped surfaces," then tabulated nearly 50 of them. Which practice from this lecture does this most resemble?', 'Testing many versions early and cheaply before committing to one design', ['Planning one perfect design and building it once', 'Copying the best-known design exactly', 'Waiting to test until the final machine is built'],
        'Like parallel prototyping, many cheap tests taught them what one big build could not.'],
        ['Orville Wright wrote that on December 17, 1903, "the first flight lasted only 12 seconds." What does this suggest about first versions?', 'A short, imperfect first version still gives real information to build on', ['A first version should not be shown until it is perfect', 'Short flights prove the idea failed', 'Only the final version teaches anything'],
        'The first flight was tiny, but it was real, and later flights that day went further.']],
      xj: [['ライト兄弟は、発表されていた表を信じられず、試験の機械を2台作り、「さまざまな形の面をたくさん」測って、そのうち約50の結果を表にしたと書いた。この講のどのやり方にいちばん似ている？', '1つのデザインに決める前に、たくさんの版を早く安くためす', ['完ぺきなデザインを1つ計画し、1回だけ作る', 'いちばん有名なデザインをそのまま写す', '最後の機械ができるまでためさない'],
        '並行の試作と同じく、安いためしをたくさんすることで、1回の大きな製作では分からないことを学んだ。'],
        ['オーヴィル・ライトは、1903年12月17日の「最初の飛行はたった12秒だった」と書いた。最初の版について、これは何を示している？', '短く不完全な最初の版でも、次につなげる本物の情報をくれる', ['最初の版は完ぺきになるまで見せてはいけない', '短い飛行は、考えが失敗した証拠', '最後の版しか何も教えてくれない'],
        '最初の飛行は小さかったが本物で、その日のあとの飛行はもっと遠くまで行った。']],
      f: { tm: 'Idea: a better way for my study group to share tasks. Prototype 1 (sticky notes): a paper board with three columns, "to do / doing / done," stuck on the café table and tested in one session. Prototype 2 (cardboard): a small spinning wheel that picks who presents first. Prototype 3 (my voice): a two-minute voice message every Sunday summarising who does what. After one week the board worked, the wheel was fun but slow, and nobody listened to the voice message. Next version: the board, photographed and posted to our chat.',
        tmj: 'アイデア：勉強会で仕事を分けるよりよい方法。試作1（ふせん）：「やること／やっている／終わった」の3列の紙の板をカフェの机にはり、1回の会でためした。試作2（段ボール）：だれが最初に発表するかを決める小さなルーレット。試作3（自分の声）：毎週日曜、だれが何をするかをまとめた2分の音声メッセージ。1週間後：板はうまくいき、ルーレットは楽しいがおそく、音声はだれも聞かなかった。次の版：板の写真をグループのチャットにのせる。',
        refs: ['S. P. Dow and others, "Parallel prototyping leads to better design results, more divergence, and increased self-efficacy," ACM Transactions on Computer-Human Interaction 17 (2010)', 'Orville and Wilbur Wright, The Early History of the Airplane (essays collected in 1922)', 'OpenStax Entrepreneurship, 6.4 Lean Processes'] },
      ...RD(src('Orville and Wilbur Wright, "The Wright Brothers’ Aeroplane" and Orville Wright’s "How We Made the First Flight," in The Early History of the Airplane, both essays whole', 'オーヴィルとウィルバー・ライト「ライト兄弟の飛行機」と、オーヴィル・ライト「最初の飛行をどうやったか」の2編全体（『飛行機のはじまりの歴史』所収）（英語）', GB(25420), 74,
        'List three ways the brothers’ work was like the children’s tower building (many cheap tests, early failures, learning before the final machine). Then find the passage where their long arguments ended with "each having been converted to the other’s side": what does it show about feedback between partners?',
        '兄弟の仕事が子どもたちの塔づくりと似ている点を3つあげる（安いためしをたくさん、早い失敗、最後の機械の前に学ぶ）。次に、長い議論が「おたがいに相手の側に改宗していた」で終わるところを見つける。仲間どうしの意見のやりとりについて、何を示しているか。'),
        tb('ent', '6.4', 'Lean Processes', '6-4-lean-processes', 14,
          'Find how the section describes a minimum viable product. How is it like a rough prototype from this lecture, and how is it different?',
          '節が「実用最小限の製品（MVP）」をどう説明しているか見つける。この講のあらい試作とどう似て、どうちがうか。'),
        qp('ent', 7, 'case-questions', 15)),
      px: [['Describe the rules of the marshmallow challenge.', 'In 18 minutes, build the tallest free-standing tower from 20 sticks of dry spaghetti, a meter of tape, a meter of string and one marshmallow that must sit on top.', 'Peter Skillman, Tom Wujec.'],
        ['Why did business-school graduates do worse than kindergarten graduates?', 'They planned one right design and put the marshmallow on at the last minute, when the tower often collapsed; the children built, tested and rebuilt many times.', 'Plan once versus test often.'],
        ['Describe Dow and colleagues’ study and its three results.', 'People designed web ads either one at a time with feedback or several in parallel before feedback. The parallel group’s ads were rated better, got more clicks, and the designers felt more confident.', 'Parallel prototyping.'],
        ['Why does prototyping reduce the fear of failure?', 'It makes failures small, early and cheap, so each one is information, not a judgment.', 'Cheap, fast, early.'],
        ['What did the Wright brothers do when the published tables seemed wrong?', 'They built two testing machines, measured a great number of differently shaped surfaces, and tabulated nearly 50 at many angles.', 'Their own tests.'],
        ['Plan three rough prototypes for a better class notice board, each with a different material and under 20 minutes.', 'Example: a paper mock-up with sticky notes; a phone photo board in the class chat; a spoken one-minute notice at the start of class.', 'Different materials, small time.']],
      pxj: [['マシュマロ・チャレンジのルールを説明する。', '18分で、かわいたスパゲッティ20本、テープ1メートル、ひも1メートル、てっぺんにのせるマシュマロ1つで、自立するいちばん高い塔を作る。', 'ピーター・スキルマン、トム・ウージェック。'],
        ['ビジネススクールの卒業生が幼稚園の卒園児に負けたのはなぜか。', '正しいデザインを1つ計画し、マシュマロを最後にのせたので、塔がたおれることが多かった。子どもは作って、ためして、何度も作り直した。', '1回の計画か、何度もためすか。'],
        ['ダウたちの研究と3つの結果を説明する。', 'ウェブ広告を、1つずつ意見をもらって直すか、意見の前にいくつも並行して作るかでデザインした。並行の組の広告は評価が高く、クリックが多く、デザイナーは自信を高めた。', '並行の試作。'],
        ['試作が失敗へのこわさを減らすのはなぜか。', '失敗を小さく、早く、安くするので、1つ1つが判決ではなく情報になる。', '安く、速く、早く。'],
        ['発表されていた表がおかしいと思ったとき、ライト兄弟は何をしたか。', '試験の機械を2台作り、いろいろな形の面をたくさん測り、約50をいろいろな角度で表にした。', '自分たちのためし。'],
        ['よりよいクラスのけいじ板のあらい試作を3つ計画する。それぞれ材料をかえ、20分以内で。', '例：ふせんの紙の模型。クラスのチャットの写真の板。授業のはじめに1分の口頭のお知らせ。', 'ちがう材料、短い時間。']]
    },
    las105u12: {
      w: ['Notes on the film, not the person, kept the meeting safe, and having no power to force changes left the director free to decide.',
        'Defending turns feedback into an argument; writing everything down keeps the listener talking and the maker learning.',
        'Feedback about the task and the next step tells you what to do; comments about you as a person do not.',
        null,
        'The comment names one thing to keep, one gap and one possibility, and all three are about the poster, not the person.'],
      wj: ['人ではなく映画への意見が会を安全にし、変更を強制する力がないことが、監督に決める自由を残した。',
        '言い返すと、意見がけんかになる。全部書きとめると、聞き手は話し続け、作り手は学び続ける。',
        '課題と次の一歩についての意見は、何をすればよいかを教える。人としてのあなたについての意見はそうではない。',
        null,
        'この意見は、残すもの・足りないもの・ありうる形を1つずつ言い、3つともポスターについてで、人についてではない。'],
      r: { 3: ['A first-year student shows a short film to classmates and is upset that it "looks bad." What would Ed Catmull of Pixar most likely say?', 'All of Pixar’s films were bad at first; candid feedback is how they became good', ['Only start a film when you are sure it will be good', 'Good films are perfect from the first draft', 'Hide unfinished work until it is ready'],
        'Catmull wrote that every Pixar film started out bad and that the Braintrust’s candid notes made them good.'] },
      rj: { 3: ['1年生が短い映画をクラスメートに見せ、「ひどく見える」と落ちこんでいます。ピクサーのエド・キャットムルなら何と言いそう？', 'ピクサーの映画も最初はみんなひどかった。率直な意見で、よくなっていった', ['よくなると確信できるまで映画を始めない', 'よい映画は最初の下書きから完ぺき', 'できあがるまで、作りかけは見せない'],
        'キャットムルは、ピクサーのどの映画も最初はひどく、ブレイントラストの率直な意見でよくなったと書いた。'] },
      x: [['Benjamin Franklin’s Junto, a club for mutual improvement founded in 1727, prohibited "all expressions of positiveness in opinions, or direct contradiction," under small fines. Which practice in this lecture has a similar purpose?', '"I like, I wish, what if," which keeps comments open and about the work', ['Letting the strongest speaker decide', 'Giving grades without comments', 'Telling the maker they lack talent'],
        'Both lower defensiveness so that people keep listening and improving.'],
        ['John Stuart Mill wrote in On Liberty (1859): "He who knows only his own side of the case, knows little of that." How does this support asking for feedback?', 'Other people’s views show weak points you cannot see from your own side', ['You should never change your mind', 'Only experts’ opinions are worth hearing', 'Feedback is useful only when it agrees with you'],
        'Feedback gives you the other side of your own work, which Mill says you need to understand even your own side.']],
      xj: [['ベンジャミン・フランクリンが1727年に作った、たがいに高め合う会「ジャントー」では、「意見を断定するあらゆる言い方と、まっこうからの反対」を、少しの罰金つきで禁じた。この講で、目的が似ているやり方は？', '「好き・こうだったら・もしも」。意見を開いたまま、作品についてにする', ['いちばん強い人が決める', 'コメントなしで点だけつける', '作り手に才能がないと言う'],
        'どちらも身がまえを減らし、人が聞き続け、よくなり続けるようにする。'],
        ['ジョン・スチュアート・ミルは『自由論』（1859年）で「自分の側の言い分しか知らない人は、それさえほとんど知らない」と書いた。これは意見をもらうことを、どう支えている？', 'ほかの人の見方は、自分の側からは見えない弱いところを示す', ['決して考えを変えてはいけない', '専門家の意見だけが聞くに値する', '意見は自分と同じときだけ役に立つ'],
        '意見は自分の作品の「反対側」をくれる。ミルによれば、自分の側を分かるためにもそれが要る。']],
      f: { tm: 'Prototype: the study-group task board. Friend A: I like the three columns; I wish the names were bigger; what if finished tasks turned green? Friend B: I like that it sits on the table; I wish it were in our chat too; what if it showed deadlines? I only said thank you and wrote everything down. Next version, with the game controller from the draw: each finished task earns a "level up" sticker, names are larger, deadlines are written in red, and a photo goes to the chat every Sunday.',
        tmj: '試作：勉強会の仕事の板。友だちA：3列なのが好き。名前がもっと大きかったら。終わった仕事が緑になったら？ 友だちB：机の上にあるのが好き。チャットにもあったら。しめきりが見えたら？ 私は「ありがとう」とだけ言い、全部書きとめた。素材くじのゲームのコントローラーを使った次の版：終わった仕事ごとに「レベルアップ」シール、名前を大きく、しめきりを赤で、毎週日曜に写真をチャットへ。',
        refs: ['Ed Catmull with Amy Wallace, Creativity, Inc. (2014)', 'J. Hattie and H. Timperley, "The power of feedback," Review of Educational Research 77 (2007), 81–112', 'Benjamin Franklin, Autobiography, on the Junto', 'John Stuart Mill, On Liberty (1859), Chapter II'] },
      ...RD(src('Benjamin Franklin, Autobiography, from the founding of the Junto to the subscription library', 'ベンジャミン・フランクリン『自伝』の、ジャントーを作ったところから会員制図書館まで（英語）', GB(20203), 42,
        'Franklin’s Junto met weekly with rules against "positiveness" and "direct contradiction." Which of its rules or habits would you borrow for a feedback session today, and why?',
        'フランクリンのジャントーは毎週集まり、「断定」と「まっこうからの反対」を禁じる決まりがあった。今日の意見の会に、どの決まりや習慣を借りたいか。理由も。'),
        src('John Stuart Mill, On Liberty (1859), Chapter II, the passage on knowing "only his own side of the case"', 'ジョン・スチュアート・ミル『自由論』（1859年）第2章、「自分の側の言い分しか知らない」についてのところ（英語）', GB(34901), 19,
          'Mill says Cicero studied his adversary’s case as hard as his own. How could you do that with a design you love? Write one "other side" question to ask a listener.',
          'ミルは、キケロが相手の言い分を自分のもの以上に学んだと言う。自分の好きなデザインで、それをどうやれるか。聞き手にたずねる「反対側」の質問を1つ書く。'),
        tb('ent', '7.4', 'Protecting Your Idea and Polishing the Pitch through Feedback', '7-4-protecting-your-idea-and-polishing-the-pitch-through-feedback', 16,
          'Which suggestion in the section matches "I like, I wish, what if," and which adds something new?',
          '節の助言のうち、「好き・こうだったら・もしも」と合うものはどれで、新しいことを足しているものはどれか。'),
        tb('ob', '8.3', 'Feedback', '8-3-feedback', 2,
          'Compare the section’s description of useful feedback with Hattie and Timperley’s three questions: where am I going, how am I doing, where to next?',
          '節の、役立つ意見の説明を、ハッティとティンパーリーの3つの問い（どこへ向かうか、いまどうか、次はどこか）とくらべる。'),
        qp('ent', 7, 'review-questions', 15),
        qp('ent', 7, 'discussion-questions', 15),
        qp('ob', 8, 'chapter-review-questions', 15)),
      px: [['What was Pixar’s Braintrust, and what were its two rules?', 'A small group of experienced storytellers who watched unfinished films and spoke candidly; notes were about the film, not the person, and the group had no authority to force changes.', 'Candour plus freedom.'],
        ['Explain "I like, I wish, what if," including the maker’s role.', 'The listener says one thing they like, one they wish were different, and one possibility; the maker says only thank you and writes everything down.', 'Listen, do not defend.'],
        ['Which three questions does useful feedback answer, according to Hattie and Timperley, and which kind of comment helps least?', 'Where am I going? How am I doing? Where to next? Comments about the person help far less than comments on the task.', 'Task, not self.'],
        ['Why is asking for feedback hard for many students, and what lowers the cost?', 'Showing unfinished work can feel like showing weakness; a fixed, kind format and the maker’s right to decide make it safer.', 'Structure makes it safe.'],
        ['What did Franklin’s Junto ban, and why might that help?', 'Expressions of positiveness and direct contradiction; it kept debates an inquiry after truth rather than a fight to win.', 'Inquiry, not victory.'],
        ['Turn "Your slides are boring" into the format.', 'I like the clear title slide; I wish each slide had one picture; what if the last slide asked the audience a question?', 'Like, wish, what if.']],
      pxj: [['ピクサーのブレイントラストとは何で、2つの決まりは何か。', '経験のある語り手の小さな集まりで、作りかけの映画を見て率直に話した。意見は人ではなく映画について。会には変更を強制する力がなかった。', '率直さと自由。'],
        ['「好き・こうだったら・もしも」を、作り手の役目もふくめて説明する。', '聞き手は、好きなところ1つ、こうだったらと思うところ1つ、ありうる形1つを言う。作り手は「ありがとう」とだけ言い、全部書きとめる。', '聞く。言い返さない。'],
        ['ハッティとティンパーリーによれば、役立つ意見が答える3つの問いは何で、いちばん役立たない意見はどんな種類か。', 'どこへ向かうか。いまどうか。次はどこか。人についての意見は、課題についての意見よりずっと役立たない。', '自分でなく課題。'],
        ['多くの学生にとって意見をたのむのがむずかしいのはなぜか。何がその負担を下げるか。', '作りかけを見せるのは弱さを見せるように感じる。決まったやさしい形と、作り手が決める権利が、安全にする。', '形が安全を作る。'],
        ['フランクリンのジャントーは何を禁じ、それはなぜ役立ちうるか。', '断定の言い方と、まっこうからの反対。議論を、勝つための争いではなく、真実をさがす問いにした。', '勝ち負けでなく、問い。'],
        ['「スライドが退屈」を、この形に直す。', 'はっきりした表紙のスライドが好き。各スライドに絵が1つあったら。最後のスライドで聞き手に質問したら？', '好き・こうだったら・もしも。']]
    },
    las105u13: {
      w: ['In Oppezzo and Schwartz’s tests, walking raised the number of creative ideas for most people, by about 60 percent on average.',
        'Walking loosens the generation of ideas but did not help, and could slightly hurt, tasks with one correct answer.',
        'Movement suits the opening phases and a desk suits the closing phases, so each kind of thinking gets the setting that helps it.',
        null,
        'Checking a budget has one right answer, the kind of task walking did not help, so sit at a desk.'],
      wj: ['オペッツォとシュワルツの実験では、歩くとほとんどの人で創造的なアイデアの数がふえ、平均で約60%ふえた。',
        '歩くことはアイデアを出すことをほぐすが、正解が1つの課題には役立たず、少しじゃまになることもあった。',
        '動くことは開く段階に、机は閉じる段階に合う。それぞれの考え方に、助けになる場所をあてる。',
        null,
        '家計の計算の確認は答えが1つで、歩くことが役立たなかった種類の課題。だから机にすわる。'],
      r: { 3: ['A skeptic says, "Walking only helps because you see new things outdoors." Which detail of the Stanford experiment answers this?', 'Walkers on a treadmill faced a blank wall and still produced more ideas', ['Walkers were shown art on a screen', 'Walkers went through a park with many trees', 'Walkers listened to other people talking'],
        'With nothing new to see, the boost cannot come from new sights; the walking itself made the difference.'] },
      rj: { 3: ['うたがう人が「歩くと役立つのは、外で新しいものが見えるからにすぎない」と言います。スタンフォードの実験のどの点が、これに答えている？', 'ルームランナーで歩く人は何もないかべに向かっていたが、それでもアイデアがふえた', ['歩く人は画面で絵を見せられた', '歩く人は木の多い公園を通った', '歩く人はほかの人の話を聞いていた'],
        '新しく見えるものがないので、ふえた理由は新しい景色ではない。歩くことそのものが差を生んだ。'] },
      x: [['Henry David Thoreau wrote in "Walking" (1862) that he could not keep his health and spirits unless he spent "four hours a day at least" sauntering through woods and fields. Before copying his habit in an exam week, which caution from this lecture applies?', 'Walking helps generate ideas but not single-answer work, so it should not replace study at a desk', ['Walking improves every kind of thinking equally', 'Only walking in woods has any effect', 'Thoreau showed that walking raises exam scores'],
        'The research supports walking for opening phases, not for the precise, single-answer work an exam needs.'],
        ['Henri Poincaré said a key idea came to him "at the moment when I put my foot on the step" of an omnibus during a trip, and that on his return home he "verified the result at my leisure." How does his story fit this lecture’s division of labour?', 'The idea opened while he was moving, and the checking came later, sitting at home', ['He checked the proof while walking', 'He never checked the idea', 'He had the idea at his desk and checked it on the bus'],
        'Moving opened the idea; careful verification came afterwards in a calm setting.']],
      xj: [['ヘンリー・デイヴィッド・ソローは「歩く」（1862年）で、森や野を「少なくとも1日4時間」ぶらぶら歩かなければ、健康と元気をたもてないと書いた。試験の週に彼の習慣をまねる前に、この講のどの注意が当てはまる？', '歩くことはアイデアを出すのに役立つが、正解が1つの仕事には役立たない。だから机での勉強の代わりにはしない', ['歩くと、どんな考えも同じようによくなる', '森を歩くことだけに効果がある', 'ソローは、歩くと試験の点が上がると示した'],
        '研究が支えるのは開く段階で歩くことで、試験に要る正確な、正解1つの仕事ではない。'],
        ['アンリ・ポアンカレは、旅のとちゅう乗合馬車の「ステップに足をかけたしゅんかん」に大事な考えが来て、家に帰ってから「ゆっくりと結果を確かめた」と言った。この話は、この講の役割分担とどう合う？', '動いているあいだに考えが開き、確かめるのはあとで家にすわってした', ['歩きながら証明を確かめた', '考えを一度も確かめなかった', '机で思いつき、馬車で確かめた'],
        '動くことが考えを開き、ていねいな確かめはあとで落ち着いた場所でした。']],
      f: { tm: 'Goal written on my phone: How might we make our club’s weekly meeting shorter but more useful? Materials taken: a traffic light and a library. Walk: 15 minutes along the river path, recording by voice without judging. Ideas: green, yellow and red cards that members raise for "on track / need help / blocked"; a three-minute "returns desk" at the start where everyone hands back last week’s tasks; a quiet "reading room" rule for the first five minutes. Back at my desk I sorted nine voice notes and kept the cards and the returns desk.',
        tmj: 'スマホに書いた目標：どうすれば、サークルの毎週の集まりを短く、でももっと役立つものにできるか。持っていった素材：信号と図書館。散歩：川ぞいの道を15分、判断せずに声で録音。アイデア：「順調／助けがほしい／止まっている」を示す緑・黄・赤のカード。はじめの3分は、先週の仕事を返す「返却カウンター」。最初の5分は静かな「閲覧室」の決まり。机にもどって9つの音声メモを整理し、カードと返却カウンターを残した。',
        refs: ['M. Oppezzo and D. L. Schwartz, "Give your ideas some legs: The positive effect of walking on creative thinking," Journal of Experimental Psychology: Learning, Memory, and Cognition 40 (2014), 1142–1152', 'Henry David Thoreau, "Walking" (1862)', 'Henri Poincaré, "Mathematical Creation" (1908)'] },
      ...RD(src('Henry David Thoreau, "Walking" (1862), the whole essay', 'ヘンリー・デイヴィッド・ソロー「歩く」（1862年）全文（英語）', GB(1022), 101,
        'Thoreau derives "saunter" from people going "à la Sainte Terre," to the Holy Land. What does sauntering mean for him, and how is it different from walking for exercise? Copy one sentence that supports the idea walk and one claim that goes far beyond what the research shows.',
        'ソローは「saunter（ぶらぶら歩く）」を、「聖地へ（à la Sainte Terre）」行く人びとから説明する。彼にとってぶらぶら歩くとは何で、運動のための歩きとどうちがうか。アイデア散歩を支える文を1つと、研究が示すことをはるかにこえた主張を1つ書き写す。'),
        tb('ob', '18.4', 'Coping with Work related Stress', '18-4-coping-with-work-related-stress', 12,
          'Which ways of coping in the section involve physical activity or a change of place? How could one idea walk a week serve both stress and creativity?',
          '節の対処法のうち、体を動かすことや場所を変えることをふくむのはどれか。週1回のアイデア散歩が、ストレスと創造性の両方に役立つにはどうするか。')),
      px: [['Describe Oppezzo and Schwartz’s experiment and its main result.', 'People listed new uses for everyday objects while sitting and while walking on a treadmill facing a blank wall; walking raised creative ideas for most, by about 60 percent on average.', 'Stanford, 2014.'],
        ['Why did the treadmill face a blank wall?', 'So that there was nothing new to see; any gain had to come from walking itself.', 'Remove the other cause.'],
        ['For which task did walking not help, and what does that suggest?', 'A test with a single correct answer; walking loosens idea generation rather than sharpening precise reasoning.', 'Open versus close.'],
        ['Write the steps of the idea walk.', 'Write the goal and two materials on your phone; walk 10 to 20 minutes; record ideas by voice without judging; sit down afterwards and sort them.', 'Walk, record, sort.'],
        ['How does Poincaré’s omnibus story fit "walk to open, sit to close"?', 'The idea came as he stepped onto the omnibus during a trip; he verified it later at home.', 'Moving, then checking.'],
        ['Plan a week: two tasks to do walking and two at a desk.', 'Walking: restating a goal; generating ideas for a project. Desk: checking a budget; choosing and polishing the best idea.', 'Match the task to the setting.']],
      pxj: [['オペッツォとシュワルツの実験と、おもな結果を説明する。', '何もないかべに向かったルームランナーで歩いているときと、すわっているときに、ふだんの物の新しい使い道をあげた。歩くと、ほとんどの人で創造的なアイデアがふえ、平均で約60%ふえた。', 'スタンフォード、2014年。'],
        ['ルームランナーが何もないかべに向いていたのはなぜか。', '新しく見えるものをなくし、ふえた分は歩くことそのものから来るとするため。', 'ほかの原因を消す。'],
        ['歩くことが役立たなかったのはどんな課題で、それは何を示すか。', '正解が1つのテスト。歩くことは、正確な推論をとぎすますより、アイデアを出すことをほぐす。', '開くか、閉じるか。'],
        ['アイデア散歩の手順を書く。', '目標と素材2つをスマホに書く。10〜20分歩く。判断せずに声で録音する。あとですわって整理する。', '歩く・録る・整理する。'],
        ['ポアンカレの乗合馬車の話は「歩いて開き、すわって閉じる」とどう合うか。', '旅のとちゅう馬車に乗ろうとしたとき考えが来て、あとで家で確かめた。', '動いて、確かめる。'],
        ['1週間の計画：歩いてする仕事2つと、机でする仕事2つ。', '歩く：目標の言い直し、課題のアイデア出し。机：家計の確認、いちばんよいアイデアを選んで仕上げる。', '仕事に場所を合わせる。']]
    },
    las105u14: {
      w: ['In Lally’s study the average was about 66 days, and the range ran from 18 to well over 200 days.',
        'A stable cue, the same time or place, and a simple action let the behavior become automatic.',
        'When rough versions are simply what you do on Tuesdays, a bad idea is one turn of the routine, not a verdict on you.',
        null,
        'A fixed day, time and place is a stable cue and "20 ideas" is simple; the other plans have no stable cue.'],
      wj: ['ラリーの研究では平均が約66日で、はばは18日から200日をゆうにこえるまであった。',
        '同じ時間や場所という安定したきっかけと、単純な行動が、ふるまいを自動にした。',
        'あらい版を作るのが毎週火曜にすることにすぎなくなると、悪いアイデアは自分への判決ではなく、習慣の1回分になる。',
        null,
        '決まった曜日・時間・場所は安定したきっかけで、「20個」は単純。ほかの計画には安定したきっかけがない。'],
      r: { 3: ['Mina has run a Tuesday idea routine for five weeks and misses one week because of exams. Based on Lally’s study, what is the best next step?', 'Simply restart next Tuesday; one missed session did not ruin habit building', ['Start counting from zero and expect 66 more days', 'Give up, because the habit is broken', 'Run the routine twice as long to make up for it'],
        'Lally found that missing a single day did not ruin the process, so restart at the usual cue.'] },
      rj: { 3: ['ミナさんは5週間、火曜日のアイデアの習慣を続けてきましたが、試験で1週休みました。ラリーの研究からすると、いちばんよい次の一歩は？', '次の火曜にただ再開する。1回休んでも習慣づくりはだめにならなかった', ['0から数え直し、あと66日かかると考える', '習慣がこわれたのであきらめる', '取りもどすため、2倍の長さでやる'],
        'ラリーは、1日休んでも過程はだめにならないと見つけた。いつものきっかけで再開する。'] },
      x: [['William James, drawing on Alexander Bain, wrote in 1890: "Never suffer an exception to occur till the new habit is securely rooted in your life." How does Lally’s 2010 finding qualify James’s maxim?', 'Missing a single day did not ruin habit formation, so one exception does less harm than James feared', ['Lally found that one exception resets a habit completely', 'Lally showed that habits never form', 'James and Lally say exactly the same thing'],
        'Research can test old advice: James stressed no exceptions, and Lally found that one missed day did not undo progress.'],
        ['James also advised: "Seize the very first possible opportunity to act on every resolution you make." Applied to this last lecture, what does this suggest?', 'Run your routine card once this week, not "some day"', ['Wait until the course is over to begin', 'Plan the routine for months before trying it', 'Make a resolution but keep it private and unused'],
        'James says a resolution changes you only when it produces action, so the first run should come soon.'],
        ['A student’s creative routine has seven steps and takes three hours; after two weeks it has stopped. Which change does this lecture suggest?', 'Make it small: keep two or three steps, tied to a fixed time and place', ['Add more steps to make it serious', 'Wait for a free month to start again', 'Switch to a different technique every day'],
        'Habits formed when the action was simple and tied to a stable cue.']],
      xj: [['ウィリアム・ジェイムズは1890年に、アレクサンダー・ベインにならって「新しい習慣が生活にしっかり根づくまでは、例外を1つも起こさせるな」と書いた。ラリーの2010年の発見は、ジェイムズの格言をどう修正する？', '1日休んでも習慣づくりはだめにならなかった。だから1回の例外は、ジェイムズがおそれたほど害がない', ['ラリーは、1回の例外で習慣がすっかり元にもどると見つけた', 'ラリーは、習慣は決してできないと示した', 'ジェイムズとラリーはまったく同じことを言っている'],
        '研究は昔の助言をためせる。ジェイムズは例外なしを強調し、ラリーは1日休んでも進みは消えないと見つけた。'],
        ['ジェイムズはまた「決心したことは、行動できる最初の機会をのがさず行動せよ」とすすめた。この最後の講にあてはめると？', '自分の習慣カードを、「いつか」ではなく今週1回やってみる', ['科目が終わるまで始めない', 'ためす前に何か月も計画する', '決心だけして、だれにも言わず使わない'],
        'ジェイムズは、決心が人を変えるのは行動を生んだときだと言う。だから最初の1回は早く。'],
        ['ある学生の創造の習慣は7つの手順で3時間かかり、2週間で止まりました。この講がすすめる変え方は？', '小さくする：手順を2〜3つにし、決まった時間と場所に結びつける', ['本気になるよう手順をふやす', 'ひまな1か月を待って再開する', '毎日ちがう技法に変える'],
        '習慣は、行動が単純で、安定したきっかけに結びついたときにできた。']],
      f: { tm: 'Routine card. When and where: Tuesday right after lunch, at the library’s window desk (stable cue). 1. Restate this week’s goal as "How might we...?" three ways (5 min). 2. Draw three materials and drop the farthest (2 min). 3. Twenty ideas in 12 minutes. 4. One rough prototype in 20 minutes. 5. Show one person and ask for "I like, I wish, what if." First run: goal "How might we make my commute useful?" Materials: a map and a teacher I remember (I dropped the song I dislike). Best idea: a voice note for each bus stop, recorded in my old English teacher’s style, one sentence to repeat until the next stop.',
        tmj: '習慣カード。いつ・どこで：火曜の昼ごはんのすぐあと、図書館の窓ぎわの机（安定したきっかけ）。1. 今週の目標を「どうすれば…？」で3通りに（5分）。2. 素材を3つ引き、いちばん遠いものを捨てる（2分）。3. 12分で20個。4. あらい試作を20分で1つ。5. 1人に見せ、「好き・こうだったら・もしも」をたのむ。1回め：目標「どうすれば通学を役立つ時間にできるか」。素材：地図と、おぼえている先生（きらいな歌は捨てた）。いちばんのアイデア：バス停ごとの音声メモ。昔の英語の先生の言い方をまねて録音し、次のバス停まで1文をくり返す。',
        refs: ['P. Lally, C. H. M. van Jaarsveld, H. W. W. Potts and J. Wardle, "How are habits formed: Modelling habit formation in the real world," European Journal of Social Psychology 40 (2010), 998–1009', 'William James, The Principles of Psychology (1890), Chapter IV, "Habit"', 'OpenStax College Success, 3.3 Procrastination: The Enemy Within'] },
      ...RD(src('William James, The Principles of Psychology (1890), Chapter IV, "Habit," the whole chapter', 'ウィリアム・ジェイムズ『心理学原理』（1890年）第4章「習慣」全体（英語）', 'https://psychclassics.yorku.ca/James/Principles/prin4.htm', 86,
        'James gives maxims for forming habits (the first two from Alexander Bain): launch with as strong an initiative as possible; never suffer an exception; seize the first opportunity to act; keep the faculty of effort alive with a little "gratuitous exercise" every day. Which does modern research (Lally 2010) support, and which does it soften?',
        'ジェイムズは習慣をつくる格言をあげる（はじめの2つはアレクサンダー・ベインから）：できるだけ強く始める。例外を起こさせない。行動の最初の機会をのがさない。毎日少しの「むだな練習」で努力の力を生かしておく。今の研究（ラリー2010年）が支えるのはどれで、やわらげるのはどれか。'),
        tb('ob', '4.4', 'Behavioral Self-Management', '4-4-behavioral-self-management', 9,
          'Which steps of behavioral self-management in the section could you apply to your routine card? Write them next to your routine.',
          '節の行動の自己管理の手順のうち、自分の習慣カードに使えるのはどれか。習慣のとなりに書く。'),
        tb('cs', '3.3', 'Procrastination: The Enemy Within', '3-3-procrastination-the-enemy-within', 10,
          'Which cause of procrastination in the section most threatens a creative routine, and which step of your routine reduces it?',
          '節のあと回しの原因のうち、創造の習慣をいちばんおびやかすのはどれか。自分の習慣のどの手順がそれを減らすか。'),
        qp('cs', 3, 'rethinking', 15)),
      px: [['Describe Lally and colleagues’ study and its main numbers.', '96 people tried to build a daily habit; on average it took about 66 days to feel automatic, with a range from 18 to over 200 days.', 'University College London, 2010.'],
        ['What two conditions helped habits form?', 'Tying the action to a stable cue (same time or place) and keeping it simple.', 'Cue and simplicity.'],
        ['Write the five-step routine suggested in this course.', 'Restate the goal as "How might we...?"; draw three materials and drop the farthest; write 20 ideas, own ideas before examples; make three rough prototypes; get "I like, I wish, what if."', 'Lectures 2, 4–5, 3 and 7, 11, 12.'],
        ['Why does a routine protect against the fear of failure?', 'When making rough versions is simply what you do every week, a bad idea is one turn of the routine, not a judgment on you.', 'Routine lowers the stakes.'],
        ['Compare James’s "never suffer an exception" with Lally’s finding.', 'James warned that each lapse undoes much progress; Lally found that missing a single day did not ruin habit formation.', 'Old advice, new evidence.'],
        ['Write your own routine card: cue (time and place), three to five steps, and the first run date.', 'Example: Thursday 8 p.m., my desk; restate goal, draw materials, 15 ideas, one sketch; first run this Thursday.', 'Small, fixed, soon.']],
      pxj: [['ラリーたちの研究と、おもな数を説明する。', '96人が毎日の習慣をつくろうとした。自動に感じるまで平均約66日、はばは18日から200日以上。', 'ユニバーシティ・カレッジ・ロンドン、2010年。'],
        ['習慣ができるのを助けた2つの条件は？', '行動を安定したきっかけ（同じ時間や場所）に結びつけること、単純にしておくこと。', 'きっかけと単純さ。'],
        ['この科目がすすめる5つの手順の習慣を書く。', '目標を「どうすれば…？」で言い直す。素材を3つ引き、いちばん遠いものを捨てる。お手本の前に自分で20個。あらい試作を3つ。「好き・こうだったら・もしも」をもらう。', '第2講、4〜5講、3と7講、11講、12講。'],
        ['習慣が失敗へのこわさを防ぐのはなぜか。', 'あらい版を作るのが毎週することにすぎなくなると、悪いアイデアは自分への判決ではなく、習慣の1回分になる。', '習慣が、かかっているものを小さくする。'],
        ['ジェイムズの「例外を起こさせるな」とラリーの発見をくらべる。', 'ジェイムズは、1回の失敗が多くの進みをくずすと警告した。ラリーは、1日休んでも習慣づくりはだめにならないと見つけた。', '古い助言、新しい証拠。'],
        ['自分の習慣カードを書く：きっかけ（時間と場所）、3〜5つの手順、1回めの日。', '例：木曜夜8時、自分の机。目標の言い直し、素材くじ、15個、スケッチ1枚。1回めは今週の木曜。', '小さく、決まった形で、すぐに。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las105', '2027-04', {
  "las105u1": { q: {
    0: "Being told again and again to be brave until the fear of trying a new thing goes away",
    2: "Fear of failure was not measured in those countries, so nothing at all could be compared with the average"
  }, x: {
    0: "Creativity is fixed at birth, so only a few people can ever hope to make anything truly new",
    2: "Start a forty-page comic today and keep drawing every night until the whole story is finished at once"
  } },
  "las105u2": { q: {
    0: "Nothing at all about the goal; the elevators simply became faster",
    1: "Those who worked fastest and started drawing right away without changing anything",
    2: "It is required by the rules of most companies and schools"
  }, x: {
    1: "How might we buy more books and make the library building bigger, so that more young people come in?"
  } },
  "las105u3": { q: {
    0: "Being afraid of heights or of other things that feel dangerous when you start a project",
    2: "It is faster to quit early and start again later with a completely fresh mind",
    4: "Ask someone else to finish the list for you, because your own ideas have clearly run out by now"
  }, x: {
    1: "It guarantees that every single word is good, so the writer never has to go back and edit anything"
  } },
  "las105u4": { q: {
    0: "Entering a room at random and writing down the first object that you happen to see there",
    1: "It removes the goal, so the mind is free to think about anything it likes",
    2: "Use only sensible materials that clearly fit the problem from the very first try"
  }, x: {
    0: "It removes the goal entirely, so the painter does not have to think about any problem at all",
    1: "Put up a large poster about health in the kitchen that lists all the reasons to drink more water"
  } },
  "las105u5": { q: {
    1: "The nearer the better: materials from your own field always work best for new ideas",
    2: "Draw one card and never change it, even if it gives you nothing to work with at all",
    3: "Only from the very first post, which is never changed or improved after"
  }, x: {
    0: "Distance between ideas does not matter at all, since any two things can be joined equally well",
    1: "Use the moon alone because it is the strangest of the four materials, and build the whole store idea around it without the others"
  } },
  "las105u6": { q: {
    1: "Constraints have no effect on creativity, whether there are many or few of them"
  } },
  "las105u7": { q: {
    0: "Fixing a broken design by copying the parts of an example that work well",
    1: "They designed faster and avoided the problems",
    2: "Never make your own ideas; copy the best example closely",
    4: "Stop making ideas and pick the example that looks the most popular with customers"
  }, x: {
    1: "Pick the best of the ten sketches, add a brighter color to it, and send it to the factory as the final design"
  } },
  "las105u8": { q: {
    0: "Explain the idea to a friend first",
    1: "Changed the price and the color of the plastic wrapper",
    2: "They remove the need to think, because the list gives every answer straight away"
  }, x: {
    1: "C: combine two things"
  } },
  "las105u9": { q: {
    0: "Operate immediately and remove the tumor with one strong ray",
    2: "Give up the original goal and choose a different problem that is easier to solve",
    4: "Stadiums need better food and more seats for the people who come to watch games"
  }, x: {
    0: "Malthus wrote only about animals and plants, so his book simply repeated what Darwin had already seen in nature",
    1: "Who is to blame for the crowding at the station, and how can we make those people arrive at a different time of the day?"
  } },
  "las105u10": { q: {
    0: "Nothing at all; they only made the machine cheaper to buy",
    1: "Agreeing with every user and building exactly what each person says they want",
    2: "It is much shorter and easier to write down in a notebook",
    4: "Copy the best-selling bag on the market and change only its color and logo"
  }, x: {
    0: "Louder alarms in hospitals and more new machines in every patient room",
    1: "Ask many more people the same question, so that the yes answer becomes more certain"
  } },
  "las105u11": { q: {
    0: "They worked alone in silence and planned every part carefully for a long time first",
    1: "Feedback was harmful, so the people who made only a single design did better in the end",
    2: "It removes all failure completely, so the final design is always perfect",
    4: "Never, because they did not use a marshmallow at all in the end"
  }, x: {
    0: "Copying the best-known design exactly and changing nothing at all in it, step by step"
  } },
  "las105u12": { q: {
    0: "No one may speak in the room at all; everyone votes in secret on each scene of the film instead",
    2: "Praise for being smart and talented as a person, so that you feel good",
    3: "Hide unfinished work until it is ready, because people judge a film by its first version",
    4: "It is fine, I guess. Maybe just make it a little more colorful or something like that, if you want."
  }, x: {
    0: "Giving grades without any comments, so that no one in the group ever feels judged",
    1: "You should never change your mind once you have chosen a side in an argument"
  } },
  "las105u13": { q: {
    0: "It had no effect on ideas at all, only on mood and on energy",
    2: "Walk only when you feel tired or sleepy, and sit down for every other part of the work",
    3: "Walkers were shown changing pictures of art and nature on a large screen in front",
    4: "Go for an idea walk outside, since movement helps every kind of task"
  }, x: {
    0: "Only walking in the woods has any effect at all, so he should walk four hours in a forest before each exam",
    1: "He never checked the idea at all, because ideas that come while moving are always right"
  } },
  "las105u14": { q: {
    1: "Never missing a single day, even when you are sick or away",
    2: "It hides your ideas from other people, so no one is ever able to judge them",
    3: "Give up, because the habit is now broken and will have to be started again from zero"
  }, x: {
    0: "Lally showed that new habits never form at all, so James's advice was simply wrong from the very start",
    2: "Add more steps and more hours to make the habit feel serious and important"
  } }
}, {
  "las105u1": { q: {
    4: "勇気がわくまで待ち、自信がついてから大きな作品にとりかかる"
  }, x: {
    0: "天才だけがかくれた大きな力をもっていて、ふつうの人の力は生まれたときにもう決まっている",
    2: "才能があると感じられるようになるまで待ち、それから長いまんがを一気にかく"
  } },
  "las105u2": { q: {
    0: "ビルの階の数と、エレベーターが上がる速さそのもの",
    1: "すぐに描き始め、最後まで計画を変えなかった学生",
    2: "ていねいに聞こえるので、相手が反対しにくくなるから"
  }, x: {
    1: "どうすれば、図書館の本をもっとたくさん買い、建物そのものをもっと大きくできるか？"
  } },
  "las105u3": { q: {
    0: "高いところや人前がこわくて、新しいことを始められないこと",
    2: "早めにやめておけば、あとで新しい気持ちでやり直せるから",
    4: "ほかの人に続きをたのむ。自分のアイデアはもうすっかりなくなっているから"
  }, x: {
    0: "ひらめきの一瞬が来るまで、何もせずに待つこと",
    1: "どちらも一度も書き直さず、最初の形のままで終えた"
  } },
  "las105u4": { q: {
    0: "でたらめに部屋に入り、そこで最初に目に入ったものを書きとめること",
    1: "目標をいったんなくして、何を考えてもよいことにするから",
    2: "最初から筋の通った、問題にぴったり合う素材だけを選んで使う"
  }, x: {
    0: "目標をすっかり消して、何も考えずにただかべを見ていられるようにする",
    1: "水を飲む大切さを書いた健康のポスターを、台所と会議室の両方のかべに大きく貼る"
  } },
  "las105u5": { q: {
    1: "遠ければ遠いほどよく、まったく関係のない素材がいつもいちばん役に立つ",
    2: "1つ引いたら、そこから何も出てこなくても変えない"
  }, x: {
    0: "自分の分野の素材だけが役に立ち、遠い分野の素材はどれもまったく使えない",
    1: "いちばん変わっているので月だけを使い、ほかの素材はすべて捨てて、月を中心にした大きなアイデアを1つだけ作る"
  } },
  "las105u6": { q: {
    0: "物語も登場人物も一つもない",
    1: "制約には、多くても少なくても、効果がまったくない"
  } },
  "las105u7": { q: {
    0: "こわれた設計を、お手本のよく動く部分を写して、ていねいに一つずつ直していくこと",
    4: "先生に模範解答をきいて、それをできるだけそのまま写して出す"
  }, x: {
    1: "売れ筋のかさをもっとくわしく調べて、いちばん売れている形にもっと近づけていくこと"
  } },
  "las105u8": { q: {
    0: "予算を広げる：何を足せる？",
    1: "具をなくして、ごはんとのりだけのおにぎりにした",
    2: "リストが答えをすべて教えてくれるので、自分では何も考えなくてよくなるから"
  }, x: {
    0: "修理が発明につながることはなく、新しいものはひらめきから生まれる"
  } },
  "las105u9": { q: {
    0: "すぐに手術して、強い放射線を1本だけまっすぐ当てる",
    1: "物語をすべてとりのぞき、問題だけを長く見せること",
    2: "まったく同じ話題の、同じ問題だけを探して読む"
  }, x: {
    0: "先生が答えのヒントとして、自然と動物についての本を前もって一冊わたしてくれていたから",
    1: "こみ合うのはいったいだれのせいか。その人たちが来ないようにするには、どんな新しいきまりを作ればよいか？"
  } },
  "las105u10": { q: {
    0: "機械の値段と、検査にかかる時間の長さだけ",
    1: "問題を悲しく思い、相手の気持ちにじっと同情しつづけること",
    2: "話が短くなるので、ノートにまとめるのがずっと楽になるから",
    4: "まずかばんの色と形を決めて、それから生徒に気に入ったかどうか意見をきく"
  }, x: {
    0: "病院の建物を設計する、有名な建築家たちの意見",
    1: "もっと多くの人に同じ質問をして、「はい」と答える人の数が本当に多いのかをしっかり確かめる"
  } },
  "las105u11": { q: {
    0: "長い時間をかけて計画を立て、最後に一度だけ正確につくったから",
    1: "意見は害になり、1つの案だけをていねいにつくった人のほうが、よい広告になった",
    4: "いちばん最初の1分、計画の前"
  } },
  "las105u12": { q: {
    0: "ほめ言葉だけを言うことにする。監督はそこで出たすべての意見に、必ずそのまま従う",
    1: "何も言わず、すぐに部屋を出ていって一人で考える",
    2: "言葉の説明が何もない、点数とAやBの文字だけが書かれた成績",
    3: "よい映画は最初の下書きから完ぺきなので、ひどく見えるなら最初から作り直すべきだ",
    4: "まあ、いいんじゃない。もう少しだけ色を明るくしたらどうかな。ほかは特に何もないよ。"
  }, x: {
    0: "いちばん強い人が最後にひとりで決め、ほかの人はみんなそれに黙って従う",
    1: "一度決めたら、ほかの人が何と言っても決して考えを変えてはいけない"
  } },
  "las105u13": { q: {
    2: "生む段階でも選ぶ段階でも、いつも歩きながら仕事をずっとつづけるのがよい",
    3: "歩く人は、前にある大きな画面で、森や町のきれいな景色の映像をずっと見せられていた",
    4: "まず外へ散歩に出かけて、素材を3つ引いてから、その問題を解く"
  }, x: {
    0: "森を歩くことだけに効果があるので、試験の週には机にすわらず、毎日森の中を何時間もゆっくり歩いて勉強するべきだ",
    1: "歩きながら、その場で証明をすべて確かめ、家ではもう何もしなかった"
  } },
  "las105u14": { q: {
    1: "1日も休まず、どんな日でも必ず同じ時間に長く続けること",
    2: "何もつくらなくてよくなるので、気持ちがすっかり楽になるから",
    3: "習慣がこわれてしまったので、いったんあきらめて、最初から計画を立て直す",
    4: "ひらめいた時だけ、そのとき好きな場所で自由に創造的になる"
  }, x: {
    0: "ラリーは、新しい習慣は人には決してできないと示したので、ジェイムズの格言ははじめからまちがいだった",
    1: "科目がすべて終わるまで待ち、それから時間のあるときに始める",
    2: "毎日ちがう技法に変えて、あきないように手順をもっとたくさん増やす"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las105', '2027-04', {
  "las105u1": {"now":["Someone who says \"I'm not creative\" tries a small design task and surprises themselves.","Bandura found guided small successes built confidence, even for fears. Creative self-belief can still grow through practice."],"nowj":["「自分は創造的じゃない」と言う人が、小さなデザインの課題を試して自分でおどろく。","バンデューラは、手引きされた小さな成功が自信を育てると見つけた。創造への自信は今も、練習で育つ。"]},
  "las105u2": {"now":["Instead of \"build a faster app,\" a team rewrites the goal as \"make waiting feel shorter.\"","In the slow elevator story, mirrors solved the real complaint. Restating the goal still opens new solutions."],"nowj":["チームが「速いアプリを作る」を「待ち時間を短く感じさせる」に書きかえる。","遅いエレベーターの話では、鏡が本当の不満を解決した。目標を言い直すことは今も、新しい解決を開く。"]},
  "las105u3": {"now":["In a brainstorm, the team stops after ten minutes, thinking they're out of ideas.","Lucas and Nordgren found people underestimate how many ideas still come with persistence. Pushing a bit longer still yields better ideas."],"nowj":["ブレインストーミングで、アイデアが尽きたと思い10分でやめる。","ルーカスとノードグレンは、続ければまだアイデアが出ることを人が低く見積もると見つけた。もう少し粘ることは今も、よりよいアイデアを生む。"]},
  "las105u4": {"now":["A designer picks a random word like \"umbrella\" to spark ideas for a new app.","De Bono's random input links the goal with an unrelated material. Forced connections still break mental ruts."],"nowj":["デザイナーが「かさ」のようなでたらめな言葉を選び、新しいアプリのアイデアを出す。","デ・ボノのランダム入力は、目標と関係のない素材を結びつける。むりに結ぶことは今も、考えのくせを破る。"]},
  "las105u5": {"now":["For a café menu idea, you borrow from a bakery rather than from a car factory.","Ideas from moderately distant fields helped most in studies. The best inspiration is still neither too close nor too far."],"nowj":["カフェのメニュー案で、自動車工場でなくパン屋からヒントを借りる。","研究では、ほどよく遠い分野からのアイデアがいちばん役立った。いちばんのひらめきは今も、近すぎず遠すぎない所から来る。"]},
  "las105u6": {"now":["A poet writes a poem using only words from a single newspaper page.","Oulipo used constraints, like writing without \"e,\" to spark creativity. Limits still push people to new solutions."],"nowj":["詩人が、新聞1ページの言葉だけで詩を書く。","ウリポは「e」を使わないなどの制約で創造性を引き出した。制限は今も、人を新しい解決に押しやる。"]},
  "las105u7": {"now":["Designers shown a sample logo end up making logos too similar to it.","Jansson and Smith found examples cause design fixation. Hiding examples at first still helps original thinking."],"nowj":["見本のロゴを見せられたデザイナーが、それに似すぎたロゴを作る。","ジャンソンとスミスは、見本がデザインの固着を起こすと見つけた。最初は見本をかくすことは今も、独自の発想を助ける。"]},
  "las105u8": {"now":["A company makes a smaller version of its product for a new market.","SCAMPER questions like substitute, combine and adapt transform old ideas. These prompts are still used in product design."],"nowj":["会社が、新しい市場向けに製品の小さい版を作る。","「代える・組み合わせる・合わせる」などのSCAMPERの問いは、古いアイデアを変形する。これらの問いは今も、製品の設計で使われる。"]},
  "las105u9": {"now":["Engineers design a building cooling system inspired by termite mounds.","Gick and Holyoak found people solve problems by borrowing from distant analogies when hinted. Biomimicry still borrows answers from nature."],"nowj":["技術者が、シロアリの塚を手本に建物の冷房を設計する。","ジックとホリオークは、ヒントがあれば遠いたとえから答えを借りて問題を解けると見つけた。生物模倣は今も、自然から答えを借りる。"]},
  "las105u10": {"now":["A dentist's office redesigns its waiting room to calm nervous children.","Dietz turned scary MRI machines into adventures by seeing them through a child's eyes. Empathy for users still drives better design."],"nowj":["歯医者が、こわがる子どもを落ち着かせるため待合室を作りかえる。","ディーツは子どもの目で見て、こわいMRIを冒険に変えた。使う人への共感は今も、よりよい設計を生む。"]},
  "las105u11": {"now":["A startup builds a quick prototype instead of planning for months.","Kids beat business students in the marshmallow challenge by testing early. Rapid prototyping still finds problems sooner."],"nowj":["スタートアップが、何か月も計画するかわりにすぐ試作品を作る。","マシュマロ・チャレンジでは、早く試した子どもがビジネスの学生に勝った。すばやい試作は今も、問題を早く見つける。"]},
  "las105u12": {"now":["A classmate gives feedback starting with what they like and then a \"what if.\"","Pixar's films all started bad and improved through honest, kind feedback. Structured feedback still helps ideas grow."],"nowj":["同級生が、好きな点から始めて「もしも」と意見をくれる。","ピクサーの映画はどれも最初はだめで、正直でやさしい意見でよくなった。型のある意見は今も、アイデアを育てる。"]},
  "las105u13": {"now":["Two coworkers hold a walking meeting to solve a problem.","Oppezzo and Schwartz found walking increased creative ideas. A short walk is still a simple tool for thinking."],"nowj":["2人の同僚が、問題を解くため歩きながら打ち合わせをする。","オペッツォとシュワルツは、歩くと創造的なアイデアが増えると見つけた。短い散歩は今も、考えるための簡単な道具だ。"]},
  "las105u14": {"now":["You set a weekly time to try one creative technique on a real problem.","Techniques fade unless they become habits. A personal creative routine still turns knowledge into skill."],"nowj":["毎週の時間を決めて、本当の問題に発想の技を1つ試す。","技は習慣にならないと消えていく。自分の発想の型は今も、知識を力に変える。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las105', '2027-04', {
  "las105u1": {"1":["A student is afraid of speaking in class. According to Bandura, what would build their self-efficacy most?","Small successes you achieve yourself",["Praise from others","High test scores","Reading about famous people"],"A success you achieve yourself is proof you can trust; praise or stories about others do not show that you can do it."]},
  "las105u2": {"2":["A team's goal is \"make the bus stop better.\" Why might they rewrite it as \"How might we make waiting feel shorter?\"","Each version opens a different set of ideas",["It makes the goal sound polite","It removes the need for ideas","It is required by the rules of most companies and schools"],"\"Faster\" leads only to motors; \"a pleasant wait\" leads to mirrors, music or a window, so each wording opens a different set of ideas."]}
}, {
  "las105u1": {"1":["授業で話すのがこわい学生がいる。バンデューラによると、その自己効力感をいちばん育てるのは？","自分で達成した小さな成功",["ほかの人からのほめ言葉","テストの高い点","有名な人の本を読むこと"],"自分で達成した成功は、信じられる証拠になる。ほめことばや他人の話は、自分にできることを示さない。"]},
  "las105u2": {"2":["あるチームの目標は「バス停をよくする」。それを「どうすれば待ち時間を短く感じさせられるか？」に書きかえるのはなぜ？","言い方ごとに、ちがうアイデアのまとまりが開くから",["ていねいに聞こえるので、相手が反対しにくくなるから","アイデアが要らなくなるから","法律で決まっているから"],"「速く」はモーターにしかつながらない。「気持ちよい待ち時間」は鏡・音楽・窓につながる。言い方ごとに別のアイデアが開く。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las105', '2027-04', {"las105u2":{"3":["Two art students get the same table of objects to draw. One starts at once. The other spends a long time handling the objects, trying arrangements and even changing plan midway. What is the second student doing, and why might it help?","Problem finding: shaping the task first leaves room for new ideas",["Wasting time, since the best artists start at once","Copying, because they study the objects longer than anyone else before they draw","Being a perfectionist"],"Getzels and Csikszentmihalyi found that students who explored and reshaped the task made work judged more original."]},"las105u5":{"3":["On an online idea platform, people build on each other's posts. If creative distance follows an inverted U, which sources are most likely to help an idea grow?","Somewhat close sources, improved over many rounds",["Only completely unrelated sources","Only the very first post, which is never changed or improved after it is shared","Sources picked by a computer"],"Chan, Dow and Schunn found that very distant sources gave no clear advantage; ideas grew best from somewhat close sources improved over many rounds."]},"las105u7":{"1":["Designers are shown an example cup with a straw and are told clearly that the straw is a poor feature. If design fixation works below conscious choice, what will many of them do?","Still copy the straw more often than people who saw no example",["Never copy it, because they were warned","Stop designing","Design faster and avoid every problem they were warned about in the example"],"In Jansson and Smith's 1991 study, even a warning did not stop the copying."]},"las105u12":{"2":["A teacher can write only one comment on a student's essay. Which comment is most likely to help the student improve?","\"Your second point needs evidence; add one example.\"",["\"You are so smart and talented.\"","\"B+\" with no words","\"You are a careless person who never checks anything, so this result is no surprise.\""],"Feedback on the task and the next step tells you what to do; comments about you as a person do not (Hattie and Timperley 2007)."]},"las105u14":{"0":["You start running before dinner every day. After three weeks it still feels like effort, and you missed one day. What does habit research suggest?","Keep going; it often takes about two months or more, and one miss does not ruin it.",["Give up, because habits form in exactly 21 days.","Start again from zero, since one missed day erases all progress and the count must begin again.","Habits never become automatic."],"In Lally's study of 96 people, a habit took about 66 days on average to feel automatic, from 18 to over 200 days, and one missed day did not ruin it."]}}, {"las105u2":{"3":["2人の美術の学生が、同じ机の上のものを絵にする。1人はすぐかき始める。もう1人は長い時間ものを手にとり、ならべ方をためし、とちゅうで計画まで変える。2人めは何をしていて、なぜそれが役立ちうる？","問題発見：先に課題を形づくると、新しい考えの入る余地ができる",["時間のむだ。いちばんすぐれた画家はみな、すぐにかき始めるものだから","まねている。かく前に、だれよりも長くものを見ているから","完ぺき主義"],"ゲッツェルスとチクセントミハイは、課題をさぐって形を変えた学生の作品のほうが、独創的だと評価されると見つけた。"]},"las105u5":{"3":["オンラインのアイデア募集の場で、人々がたがいの投稿の上に考えを重ねる。遠さと創造性が逆U字の関係なら、アイデアを育てやすいのはどんな素材？","ある程度近い素材を、何回も直していくこと",["まったく関係ない素材だけ","最初の投稿だけで、出したあとは一度も直したりよくしたりしないもの","コンピューターが選んだ素材"],"チャン、ダウ、シュンは、とても遠い素材にははっきりした有利さがなく、少し近い素材を何度も直すとよく育つと見つけた。"]},"las105u7":{"1":["設計する人に、ストローのついたカップのお手本を見せ、ストローはよくない特徴だとはっきり伝える。固着が意識して選ぶよりも下で働くなら、多くの人はどうする？","それでも、お手本を見なかった人よりストローをまねる",["注意されたので、一度もまねない","設計をやめる","注意されたお手本の問題をすべてさけて、より速く設計する"],"ジャンソンとスミスの1991年の研究では、注意してもまねは止まらなかった。"]},"las105u12":{"2":["先生は生徒の作文に、1つだけコメントを書ける。生徒がよくなるのにいちばん役立ちそうなのは？","「2つめの点に根拠が要る。例を1つ足そう。」",["「あなたはかしこくて才能がある。」","何も書かず「B+」だけ","「あなたは何も確かめない、いいかげんな人なので、この結果も当然だ。」"],"課題と次の一歩についての意見は、何をすればよいかを教える。人としてのあなたへの意見はそうではない（ハッティとティンパーレイ、2007年）。"]},"las105u14":{"0":["毎日、夕食の前に走ることにした。3週間たっても努力がいると感じ、1日休んでしまった。習慣の研究からは何が言える？","続ける。2か月以上かかることも多く、1日休んでもこわれない。",["習慣はちょうど21日でできるはずなので、もうあきらめる。","1日でも休むとそれまでの分がすべて消えるので、0から数え直す。","習慣は自動にならない。"],"ラリーたちの96人の研究では、習慣が自動に感じられるまで平均約66日、18日から200日以上までの幅があり、1日休んでもこわれなかった。"]}});

/* 2026-12-21 ひびき「なにが２番目かはそれほど大事なのか」：手順・決まり・見方の番号や順番を覚えているかだけを聞く問いを、場面で使って考える問いに書きかえる（tools/learn.js ③順番。中身・答えの考えはそのまま） */
TW_EDR('las105', '2027-04', {"las105u7":{"2":["A design student is about to search online for examples of chairs before starting her own chair project. Following the lecture, what should she do first to avoid fixation?","Sketch her own ideas before looking at any examples",["Pick one perfect chair and study it in detail","Copy the best chair she finds as closely as she can","Look at as many chairs as possible before sketching"],"Ideas you make first stay in your mind, so the examples you see later have something to compete with. Looking at many examples first is exactly what causes fixation."],"4":["After looking at ten phone designs, Ken notices they all have a rectangle shape, a glass front and a camera in a corner. What should he do next to escape their pull?","List what they share, then design a phone without one of those features",["Choose the most popular design and improve it a little bit","Stop sketching and wait until a new idea comes to him by itself","Ask a teacher which of the ten designs is the right model to follow"],"Listing what the examples share makes their hidden pull visible, and dropping one shared feature breaks it on purpose."]},"las105u9":{"2":["A hospital team wants to cut waiting times in its emergency room and plans to look for ideas in other fields. What should they do first so that useful analogies can appear?","Describe the problem in abstract terms, without the hospital topic",["Search for other hospitals that already solved the same problem","Ask an expert in emergency medicine to give them the answer","Choose an easier problem from another field and solve that instead"],"Removing the topic (for example, \"many arrivals must be sorted fast with few servers\") lets you see that the problem shares its structure with airports, call centers or traffic."]}}, {"las105u7":{"2":["デザインの学生が、自分のいすの課題を始める前に、ネットでいすのお手本を探そうとしている。固着をふせぐには、先に何をする？","お手本を見る前に、自分のアイデアをスケッチしておく",["完ぺきないすを1つ選び、それをくわしく調べる","見つけたいちばんよいいすを、できるだけそのまま写す","スケッチする前に、できるだけ多くのいすを見ておく"],"先に出した自分のアイデアは頭に残るので、あとで見るお手本と張り合えるものができる。先にたくさんのお手本を見ることこそ、固着を生む。"],"4":["ケンは10個のスマホのデザインを見て、どれも四角い形・ガラスの前面・角のカメラをもつと気づいた。その引力からぬけ出すには、次に何をする？","共通点をあげ、そのうち1つをわざと持たないスマホを考える",["いちばん人気のデザインを選び、それを少しだけよくする","スケッチをやめ、新しいアイデアが自然に来るまで待つ","10個のうちどれが正しいお手本か、先生に聞いてそれに従う"],"お手本の共通点を書き出すと、かくれた引力が見え、共通の特徴を1つわざと外すと、それが断ち切れる。"]},"las105u9":{"2":["ある病院のチームが救急外来の待ち時間をへらしたくて、ほかの分野からアイデアを探すつもりだ。役立つアナロジーが見つかるように、まず何をする？","病院という話題を外し、問題を抽象的に言いかえる",["同じ問題をもう解いた、ほかの病院を探す","救急医療の専門家に、答えを教えてもらう","ほかの分野のもっとやさしい問題を選んで解く"],"話題を外す（たとえば「少ない窓口で、多くの来る人をすばやく分ける」）と、空港やコールセンターや交通と同じ組み立てをもつことが見える。"]}});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('las105', '2027-04', {
  "las105u9": {"3":["Students read how an army split up to take a fortress. Then they got the tumor problem, which has the same kind of answer. Most did not use the story until someone hinted at it. Why?","They knew the story but did not notice that the two problems have the same structure",["They had already forgotten the story by the time they started on the second problem","They noticed the link at once but thought that using the story would be unfair","They noticed the link but thought that an army could never help with medicine"],"With a one-line hint, about three in four solved it, so the knowledge was there. An army and rays look different, so you have to look for the shared structure on purpose."]}
}, {
  "las105u9": {"3":["学生は、軍が分かれて進み城をとる物語を読んだ。次に、同じ形の答えをもつ腫瘍の問題を出された。多くの人は、ヒントを言われるまで物語を使わなかった。なぜ？","物語は知っていたが、2つの問題の形が同じだと気づかなかったから",["次の問題を始めたときには、読んだ物語をもう忘れていたから","つながりにはすぐ気づいたが、使うのはずるいと思ったから","つながりには気づいたが、軍の話は医学に合わないと思ったから"],"ひとことのヒントで約4人に3人が解けたので、知識はもうあった。軍と放射線は見た目がちがう。だから、同じ形をわざと探す一歩が要る。"]}
});
