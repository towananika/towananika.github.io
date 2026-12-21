/* SCI 101 科学方法論入門 2027年2月版（2026-12-12、授業の物差し「全科目を95%に」。形は his101-2027-02.js と同じ）。
   1月版（sci101-2027-01.js）に足すもの（学習目標・合格線・本文は同じ）：
   ・講の課題：📜 原典（Huxley「科学的な探究の方法」・Lind『壊血病論』・Galileo『星界の報告』と Kepler『屈折光学』序文・Snow『コレラの伝わり方』・
     Fleming の1929年の論文とノーベル賞講演・Hill 1965・Literary Digest の失敗の現代版（AAPOR 2016年の世論調査の評価）と Pew の調査方法・
     NASA の火星探査機の事故報告・Halley『彗星天文学概要』（1705）・Peirce「信念の固め方」「確率の理論」・Feynman「カーゴ・カルト・サイエンス」・
     Holmes「産褥熱の伝染性」・Lister「外科の消毒の原理」・Pasteur・Marshall のノーベル賞講演・OPERA の論文と CERN の発表・IPCC の不確かさの書き方の手引き）と
     📘 教科書（OpenStax の Biology 2e・Microbiology・Psychology 2e・Introductory Statistics 2e・College Physics 2e・Astronomy 2e。どれも CC BY。節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて題を確かめた。分は語数からの見積もり（教科書は約150語/分、古い原典は約120語/分、昔の活字の原典は約100語/分、
     章末の問いは10〜15分、練習問題のページは30分）。原典と教科書は英語。
   ・期末だけの初見の問いを各講にもう1つ（lsc1・lsc3 は2つ）＝ 1月版とあわせて30。期末は30問。
   考える問いは1月版ですでに100%なので、問いの書きかえ（TW_EDR）はしない。 */
(() => {
  const ID = 'sci101', ED = '2027-02', PM = 10;
  const BK = {
    bio: ['Biology 2e', '『Biology 2e』', 'biology-2e'],
    mic: ['Microbiology', '『Microbiology』', 'microbiology'],
    psy: ['Psychology 2e', '『Psychology 2e』', 'psychology-2e'],
    sta: ['Introductory Statistics 2e', '『Introductory Statistics 2e』', 'introductory-statistics-2e'],
    phy: ['College Physics 2e', '『College Physics 2e』', 'college-physics-2e'],
    ast: ['Astronomy 2e', '『Astronomy 2e』', 'astronomy-2e']
  };
  const OS = b => 'https://openstax.org/books/' + BK[b][2] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax${BK[b][1]} ${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = {
    'review-questions': 'Review Questions', 'critical-thinking-questions': 'Critical Thinking Questions', 'thought-questions': 'Thought Questions',
    'short-answer': 'Short Answer', 'critical-thinking': 'Critical Thinking', 'practice': 'Practice', 'homework': 'Homework',
    'problems-exercises': 'Problems & Exercises', 'conceptual-questions': 'Conceptual Questions',
    'personal-application-questions': 'Personal Application Questions'
  };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const PQ = ['Choose at least six problems, solve them on paper, then check the answers at the end of the book.', '少なくとも6問をえらんで紙にとき、本の終わりの答えで確かめる。'];
  const qp = (b, ch, kind, m) => { const P = ['practice', 'homework', 'problems-exercises'].includes(kind) ? PQ : RQ;
    return [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, P[0], 'tb'],
      [`OpenStax${BK[b][1]} 第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, P[1], 'tb']]; };
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const PSM = 'https://en.wikisource.org/wiki/Popular_Science_Monthly/Volume_12/';
  const D = {
    lsc1: {
      ...RD(src('Thomas Henry Huxley, "The Method by which the Causes of the Present and Past Conditions of Organic Nature are to be Discovered" (lecture to working men, 1863), the first part, to the end of the discussion of hypotheses', 'トマス・ヘンリー・ハクスリー「生物の今と昔のありさまの原因を見つける方法」（働く人への講演、1863）前半、仮説の話の終わりまで（英語）', GB(2923), 31,
        'Huxley uses sour apples and a stolen teapot to show how everyone reasons scientifically. Retell one of his examples and name each step: observation, general rule, hypothesis, test.', 'ハクスリーは、すっぱいリンゴとぬすまれたティーポットで、だれもが科学のように考えていると示す。例の1つを言い直し、観察・一般のきまり・仮説・ためし、のそれぞれの段階を書く。'),
        tb('bio', '1.1', 'The Science of Biology', '1-1-the-science-of-biology', 32, 'What is the difference between inductive and deductive reasoning? Write one example of each.', '帰納と演繹のちがいは何か。それぞれの例を1つずつ書く。'),
        tb('mic', '3.1', 'Spontaneous Generation', '3-1-spontaneous-generation', 9, 'How did Redi\'s and Pasteur\'s experiments each use a control to test spontaneous generation?', 'レディとパスツールの実験は、自然発生説をためすのに、それぞれ対照をどう使ったか。'),
        qp('bio', 1, 'critical-thinking-questions', 15), qp('bio', 1, 'review-questions', 15), qp('mic', 3, 'short-answer', 10)),
      px: [['Turn this into a testable hypothesis: "Coffee is bad for studying."', 'For example: "Students who drink one cup of coffee before a 30-minute test score lower than similar students who drink water."', 'A testable hypothesis names what is measured and what is compared.'],
        ['In Redi\'s experiment, why did he cover some jars of meat and leave others open?', 'The open jars were the control: if maggots appeared only where flies could reach the meat, they came from flies, not from the meat itself.', 'A control shows what happens without the factor being tested.'],
        ['Huxley says a hypothesis is only as good as its testing. Why is "the moon is made of green cheese" weaker than "the moon is made of rock like the Earth"?', 'The second is based on observations and fits other knowledge; the first is a random guess with nothing supporting it.', 'Hypotheses are not all equal: their value depends on evidence and testing.'],
        ['A plant test finds no difference between more light and less light. Is the experiment a failure?', 'No: a clear negative result is useful information, as long as the test was fair and large enough to detect a difference.', 'Rejecting a hypothesis is part of learning, not a failure of science.'],
        ['Name two things, other than light, that must be kept the same in a fair plant test, and say why.', 'For example, the amount of water and the type of soil; if they differ, any difference in growth could come from them instead of the light.', 'Controlled variables protect the comparison.'],
        ['Write a fair test you could run at home in one week, with your hypothesis, the one variable you change, and what you measure.', 'For example: "Bread stays fresh longer in the fridge." Change: fridge or shelf. Keep the same: bread type, bag, slice size. Measure: day mold first appears.', 'Designing your own test is the best way to understand the method.']],
      pxj: [['「コーヒーは勉強に悪い」を、ためせる仮説に直す。', 'たとえば「30分のテストの前にコーヒーを1杯飲む学生は、水を飲む似た学生より点が低い」。', 'ためせる仮説は、何を測り、何とくらべるかを言う。'],
        ['レディの実験では、なぜ肉のびんの一部にふたをし、ほかは開けておいたのか。', '開けたびんが対照になる。ハエがとどく所だけにウジが出れば、ウジは肉そのものからではなく、ハエから来たとわかる。', '対照は、ためしている要因がないときに何が起きるかを示す。'],
        ['ハクスリーは、仮説の値打ちはためし方で決まると言う。「月はチーズでできている」が「月は地球のような岩でできている」より弱いのはなぜか。', 'あとのほうは観察にもとづき、ほかの知識とも合う。前のほうは何の支えもない思いつき。', '仮説はみな同じではない。値打ちは証拠とためしで決まる。'],
        ['植物の実験で、光が多くても少なくても差が出なかった。この実験は失敗か。', '失敗ではない。ためし方が公平で、差を見つけられるだけの大きさがあれば、はっきりした「差がない」も役に立つ情報。', '仮説を退けることも学びの一部で、科学の失敗ではない。'],
        ['公平な植物の実験で、光のほかに同じにしなければならないものを2つあげ、理由を書く。', 'たとえば水の量と土の種類。ちがうと、育ち方の差が光ではなくそれらから来たかもしれない。', 'そろえる条件が、くらべることを守る。'],
        ['家で1週間でできる公平な実験を書く。仮説、変える1つの条件、測るものを入れる。', 'たとえば「パンは冷蔵庫のほうが長くもつ」。変える：冷蔵庫かたなか。そろえる：パンの種類、ふくろ、切る大きさ。測る：カビが初めて出る日。', '自分で実験を組み立てるのが、方法をわかるいちばんの近道。']],
      x: [['A student writes the hypothesis "Plants grow better when I talk to them kindly." Which change makes it testable?', 'Define "better" as height after four weeks, and compare plants that hear speech with identical plants that do not.', ['Ask the plants how they feel.', 'Talk to all the plants and see whether they grow.', 'Keep the hypothesis vague so it cannot fail.'], 'A testable hypothesis needs a measurable result and a comparison group.'],
        ['You come home to find the window open, a muddy footprint on the floor and your bicycle gone. In the spirit of Huxley\'s teapot example, which reasoning is best?', 'Someone probably came in and took it; this is a hypothesis drawn from experience, which you would still check against new evidence.', ['The bicycle left by itself.', 'No conclusion at all is possible without a confession.', 'It was certainly the neighbor, so no more checking is needed.'], 'Everyday reasoning moves from observations to the most likely cause, but stays open to testing.']],
      xj: [['学生が「やさしく話しかけると、植物はよく育つ」という仮説を書いた。ためせるようにするには、どう変えればよいか。', '「よく」を4週間後の高さと決め、話しかけられる植物と、そうでない同じ植物をくらべる。', ['植物にどう感じるかきく。', 'すべての植物に話しかけて、育つかどうか見る。', '失敗しないように、仮説をあいまいなままにする。'], 'ためせる仮説には、測れる結果と、くらべるグループが要る。'],
        ['家に帰ると、まどが開いていて、床にどろの足あとがあり、自転車がない。ハクスリーのティーポットの例のように考えると、いちばんよい推論は？', 'だれかが入って持っていったのだろう。これは経験から出した仮説で、新しい証拠でたしかめ続ける。', ['自転車がひとりで出ていった。', '自白がなければ、何の結論も出せない。', 'となりの人にちがいないので、もうたしかめなくてよい。'], 'ふだんの推論も、観察からいちばんありそうな原因へ進む。でも、ためすことには開いておく。']]
    },
    lsc4: {
      ...RD(src('James Lind, A Treatise of the Scurvy (1753), Part II, Chapter I, "Of the causes of the scurvy", pages 91–102', 'ジェームズ・リンド『壊血病論』（1753）第2部 第1章「壊血病の原因について」91〜102ページ（英語）', 'https://archive.org/details/treatisescurvyt00lind', 25,
          'Even after his trial, what did Lind think was the main cause of scurvy? How does he argue against "bad ship air" as the cause?', '実験のあとも、リンドは壊血病のおもな原因を何だと考えていたか。「船の悪い空気」が原因だという説に、どう反論しているか。'),
        tb('sta', '1.4', 'Experimental Design and Ethics', '1-4-experimental-design-and-ethics', 18, 'What are the treatment, the response variable and the lurking variables in an experiment? Why do experimenters use random assignment and blinding?', '実験の処置・反応の変数・ひそんだ変数とは何か。実験をする人が、無作為のわりあてと目かくしを使うのはなぜか。'),
        qp('sta', 1, 'practice', 30),
        tb('sta', '1.5', 'Data Collection Experiment', '1-5-data-collection-experiment', 15, 'Do this activity with real data from people around you. What did you learn about how data are collected?', 'まわりの人の本当のデータで、この活動をする。データの集め方について、何がわかったか。')),
      px: [['Name three things Lind kept the same for all twelve sailors, and explain why each mattered.', 'They were on the same ship, in the same part of it, eating the same basic diet; otherwise differences in recovery could have come from those factors.', 'Keeping other conditions equal is what made the comparison fair.'],
        ['Lind\'s trial had only two sailors per treatment. What is the risk of such a small trial?', 'Chance can make one treatment look better or worse; one unusual sailor can change the result. Larger groups make chance less important.', 'Small samples give noisy results.'],
        ['Lind chose which sailors got which treatment himself. How could that bias the trial, and how do modern trials avoid it?', 'He might, even without meaning to, give the fruit to the healthier or sicker men; modern trials assign treatments at random.', 'Random assignment removes the experimenter\'s choice from the comparison.'],
        ['Lind showed that citrus worked, but still thought moist air was the main cause. What does this tell us about fair tests?', 'A fair test can show what works without explaining why; the explanation (vitamin C) had to be found later.', 'Knowing that and knowing why are different steps.'],
        ['The British navy took about forty more years to give sailors citrus regularly. Give two reasons why good evidence can be slow to change practice.', 'For example, cost and supply of fruit, doubts about a small trial, competing theories, and the habits of those in charge.', 'Evidence alone does not change institutions.'],
        ['Design a fair test of whether a new phone app helps people sleep. Include groups, what you measure, and one way to reduce bias.', 'For example: randomly assign volunteers to the app or to a similar app without the sleep feature; measure hours slept with a tracker for two weeks; keep users unaware of which version they have.', 'Random groups, a clear measure and blinding are the core of a fair test.']],
      pxj: [['リンドが12人の水夫で同じにした条件を3つあげ、それぞれがなぜ大事だったか説明する。', '同じ船の、同じ場所で、同じふだんの食事。そうしないと、治り方の差がそれらから来たかもしれない。', 'ほかの条件をそろえたことが、くらべ方を公平にした。'],
        ['リンドの実験は、1つの治療に水夫が2人だけだった。こんなに小さい実験の危険は何か。', 'ぐうぜんで、ある治療がよく見えたり悪く見えたりする。1人の変わった水夫が結果を変えることもある。グループが大きいと、ぐうぜんの影響は小さくなる。', '小さな標本は、ゆれの大きい結果を出す。'],
        ['リンドは、どの水夫にどの治療をするかを自分で決めた。それはどう実験をかたよらせうるか。今の実験はどうさけるか。', 'そのつもりがなくても、くだものを元気な人か弱った人にあげてしまうかもしれない。今の実験は、治療を無作為にわりあてる。', '無作為のわりあては、くらべ方から実験する人のえらび方を取りのぞく。'],
        ['リンドはかんきつが効くと示したのに、おもな原因はしめった空気だと考え続けた。公平な実験について、これは何を教えるか。', '公平な実験は、何が効くかは示せても、なぜかは説明しないことがある。説明（ビタミンC）は、あとで見つける必要があった。', '「効く」とわかることと「なぜか」がわかることは、べつの段階。'],
        ['イギリス海軍がかんきつをいつも配るまでに、さらに40年ほどかかった。よい証拠が実際を変えるのにおそくなる理由を2つあげる。', 'たとえば、くだものの費用と手に入れにくさ、小さな実験へのうたがい、ほかの説、上に立つ人のならわし。', '証拠だけでは、組織は変わらない。'],
        ['新しいスマホのアプリが眠りを助けるか、公平な実験を組み立てる。グループ、測るもの、かたよりをへらす方法を1つ入れる。', 'たとえば、ボランティアを、そのアプリと、眠りの機能のない似たアプリに無作為に分ける。2週間、記録計で眠った時間を測る。どちらを使っているか本人にわからないようにする。', '無作為のグループ、はっきりした測り方、目かくしが、公平な実験の中心。']],
      x: [['After his famous trial, Lind still believed that moist air was the main cause of scurvy. What does this best show?', 'A fair test can show what works without showing why; the explanation needs separate testing.', ['His trial must have been unfair.', 'Citrus fruit did not really work.', 'Scientists never hold wrong ideas.'], 'Lind\'s comparison was sound, but his theory of the cause was wrong; results and explanations are tested separately.']],
      xj: [['有名な実験のあとも、リンドは、しめった空気が壊血病のおもな原因だと信じていた。これがいちばんよく示すのは？', '公平な実験は、何が効くかを示しても、なぜかは示さないことがある。説明はべつにためす必要がある。', ['彼の実験は公平ではなかったにちがいない。', 'かんきつは本当は効かなかった。', '科学者がまちがった考えを持つことはない。'], 'リンドのくらべ方は確かだったが、原因の説明はまちがっていた。結果と説明は、べつべつにためす。']]
    },
    lsc5: {
      ...RD(src('Galileo Galilei, The Sidereal Messenger (1610; translated by Edward Stafford Carlos, 1880), from "On the 7th day of January" to the entry for 15 January, and from "These are my observations upon the four Medicean planets" to the end of the section', 'ガリレオ・ガリレイ『星界の報告』（1610、カーロス英訳1880）「1月7日に」から1月15日の記録まで、そして「これが4つのメディチ星についての観察である」から節の終わりまで（英語）', GB(46036), 18,
          'How did Galileo go from "three little stars near Jupiter" to "moons going around Jupiter"? Which observations ruled out ordinary background stars?', 'ガリレオは、「木星の近くの3つの小さな星」から「木星をまわる月」へ、どうやって考えを進めたか。ふつうの背景の星ではないとわかったのは、どの観察からか。'),
        tb('ast', '2.4', 'The Birth of Modern Astronomy', '2-4-the-birth-of-modern-astronomy', 23, 'What did Galileo see with the telescope, and how did each discovery challenge the old Earth-centered view?', 'ガリレオは望遠鏡で何を見たか。それぞれの発見は、地球を中心とする古い見方にどう挑んだか。'),
        tb('ast', '2.2', 'Ancient Astronomy', '2-2-ancient-astronomy', 25, 'How did Ptolemy\'s model explain the motions of the planets? Why did it last so long?', 'プトレマイオスのモデルは、惑星の動きをどう説明したか。なぜそれほど長く続いたのか。'),
        qp('ast', 2, 'review-questions', 15), qp('ast', 2, 'thought-questions', 15)),
      px: [['Why did Galileo record Jupiter\'s "stars" night after night instead of drawing a conclusion after the first night?', 'One night could not show motion; only a pattern over many nights showed they moved with Jupiter and changed sides around it.', 'Repeated observation turns a curiosity into evidence.'],
        ['Why were Jupiter\'s moons evidence against the idea that everything goes around the Earth?', 'They showed at least some bodies go around something other than the Earth.', 'One clear counterexample can break a general claim.'],
        ['Ptolemy\'s model predicted planet positions quite well. Why is a model that predicts well not necessarily true?', 'Different models can fit the same data; a model can be a useful calculating tool while its picture of reality is wrong.', 'Fitting data is necessary but not enough.'],
        ['A new tool lets us see what nobody could see before. Give one modern example and what it changed.', 'For example, the microscope revealed microbes; the Hubble telescope showed distant galaxies; DNA sequencing revealed relationships between species.', 'New instruments often open whole new fields.'],
        ['Some scholars refused to look through Galileo\'s telescope. What is wrong with rejecting evidence without examining it?', 'It decides the answer before looking, so no evidence could ever change the belief.', 'Scientific attitude means being willing to look.'],
        ['Galileo named the moons after the Medici family, who could support him. Does this affect whether his observations were true?', 'No: who he flattered does not change what can be seen; others with telescopes could check the moons.', 'Motives matter for judging honesty, but observations are judged by checking them.']],
      pxj: [['ガリレオが、最初の夜に結論を出さず、木星の「星」を毎晩記録したのはなぜか。', '一晩では動きがわからない。何晩ものパターンで初めて、それらが木星といっしょに動き、木星のまわりで左右を入れかえるとわかった。', 'くり返しの観察が、ふしぎを証拠に変える。'],
        ['木星の月が、すべてが地球のまわりをまわるという考えへの反証になったのはなぜか。', '少なくともいくつかの天体が、地球ではないもののまわりをまわっていると示したから。', 'はっきりした反例が1つあれば、一般の主張はくずれる。'],
        ['プトレマイオスのモデルは、惑星の位置をかなりよく予測した。よく予測するモデルが、本当とはかぎらないのはなぜか。', 'ちがうモデルが同じデータに合うことがある。計算の道具としては役に立っても、えがく世界の姿がまちがっていることがある。', 'データに合うことは必要だが、それだけではたりない。'],
        ['新しい道具で、だれも見られなかったものが見えるようになる。今の例を1つあげ、何を変えたか書く。', 'たとえば、顕微鏡は微生物を見せた。ハッブル望遠鏡は遠い銀河を見せた。DNA の読み取りは、種どうしの関係を明らかにした。', '新しい道具は、まるごと新しい分野を開くことが多い。'],
        ['ガリレオの望遠鏡をのぞくことをこばんだ学者もいた。調べずに証拠を退けることの何がまちがいか。', '見る前に答えを決めているので、どんな証拠でも考えが変わらなくなる。', '科学の態度とは、見ようとすること。'],
        ['ガリレオは、自分を支えてくれるメディチ家の名前を月につけた。これは、彼の観察が本当かどうかに影響するか。', '影響しない。だれにおせじを言ったかで、見えるものは変わらない。望遠鏡を持つほかの人が月をたしかめられた。', '動機は正直さを判断するときには大事だが、観察はたしかめることで判断する。']],
      x: [['An amateur astronomer sees a faint dot near a planet one night and announces a new moon. Following Galileo\'s method, what should come first?', 'Observe it over several nights to see whether it moves along with the planet and around it.', ['Name the moon right away before anyone else does.', 'Decide it is a star because the old charts do not show it.', 'Ask a famous astronomer to approve it without looking.'], 'Galileo concluded he had found moons only after their positions changed around Jupiter night after night.']],
      xj: [['アマチュアの天文家が、ある夜、惑星の近くにかすかな点を見て、新しい月だと発表する。ガリレオの方法にしたがうと、まず何をすべきか。', '何晩か観察し、それが惑星といっしょに、そのまわりを動くかどうかを見る。', ['ほかの人より先に、すぐ月に名前をつける。', '昔の星図にないので、星だと決める。', '見ないまま、有名な天文学者にみとめてもらう。'], 'ガリレオは、毎晩その位置が木星のまわりで変わるのを見て、ようやく月だと結論した。']]
    },
    lsc6: {
      ...RD(src('John Snow, On the Mode of Communication of Cholera (2nd edition, 1855), the account of the Broad Street outbreak, from "The most terrible outbreak of cholera which ever occurred in this kingdom" to the end of Table I (pages 38–54)', 'ジョン・スノウ『コレラの伝わり方について』（第2版、1855）ブロード・ストリートの大流行の記録、「この国で起きた最もおそろしいコレラの流行」から表Iの終わりまで（38〜54ページ）（英語）', 'https://archive.org/details/b28985266', 30,
          'List the "exceptions" Snow checked: the workhouse, the brewery and the widow in Hampstead. How does each one strengthen the water explanation?', 'スノウが調べた「例外」をあげる：救貧院、ビール工場、ハムステッドの未亡人。それぞれが、水の説明をどう強めるか。'),
        tb('mic', '1.1', 'What Our Ancestors Knew', '1-1-what-our-ancestors-knew', 21, 'What did people believe about the causes of disease before germ theory, and what changed their minds?', '病原体の考えが出る前、人々は病気の原因をどう考えていたか。何が考えを変えたか。'),
        tb('mic', '24.3', 'Bacterial Infections of the Gastrointestinal Tract, the part on cholera', '24-3-bacterial-infections-of-the-gastrointestinal-tract', 6, 'How is cholera spread, and why does clean water stop it?', 'コレラはどのように広がるか。きれいな水があると、なぜ止まるのか。'),
        tb('psy', '2.2', 'Approaches to Research', '2-2-approaches-to-research', 25, 'What are case studies, naturalistic observation, surveys and archival research? Which of these did Snow use?', '事例研究、自然な観察、調査、記録の研究とは何か。スノウはこのうちどれを使ったか。'),
        qp('mic', 1, 'critical-thinking', 10), qp('mic', 1, 'short-answer', 10)),
      px: [['Why was walking from house to house better than asking experts what caused cholera?', 'It collected direct evidence about where each victim got water, instead of repeating the popular theory of bad air.', 'Data from the field can test what "everyone knows".'],
        ['The brewery workers mostly stayed well. Why does this support the water idea and not the air idea?', 'They breathed the same neighborhood air but drank beer and water from the brewery\'s own well, not the pump.', 'A group that shares one factor but not another helps separate causes.'],
        ['Deaths fell after the pump handle was removed, but the outbreak was already falling. Why should we be careful about claiming the handle removal ended it?', 'Many people had already fled or died, so deaths might have fallen anyway; the timing alone does not prove the cause.', 'Before-and-after comparisons can be misleading when other things are changing.'],
        ['What is the difference between Snow\'s map study and Lind\'s trial as kinds of evidence?', 'Lind changed the treatment himself (an experiment); Snow observed what had already happened (an observational study).', 'Experiments can test causes more directly; observation is often the only ethical or possible option.'],
        ['Snow could not see the cholera germ. How could he still be confident about the water?', 'The pattern of cases, the exceptions, and the earlier comparison of water companies all pointed the same way.', 'Several independent lines of evidence can support a cause before its mechanism is known.'],
        ['Suggest how a modern health team could use Snow\'s method for food poisoning after a wedding.', 'List what each guest ate, compare sick and well guests for each food, and look for the food eaten by most sick and few well guests.', 'Comparing exposures among the sick and the well is still the core of outbreak investigation.']],
      pxj: [['コレラの原因を専門家にきくより、家を1けんずつ歩いたほうがよかったのはなぜか。', 'よく知られた「悪い空気」の説をくり返すのではなく、それぞれの亡くなった人がどこの水を飲んでいたか、直接の証拠を集めたから。', '現場のデータは、「みんなが知っていること」をためせる。'],
        ['ビール工場で働く人は、ほとんど病気にならなかった。これが空気ではなく水の考えを支えるのはなぜか。', '同じ町の空気をすっていたが、ビールと工場自身の井戸の水を飲み、ポンプの水は飲まなかったから。', '1つの要因は同じで、べつの要因がちがうグループは、原因を分ける助けになる。'],
        ['ポンプの取っ手を外したあと死者はへったが、流行はすでにへり始めていた。取っ手を外したことで流行が終わったと言うのに、なぜ注意が要るのか。', '多くの人がすでににげたり亡くなったりしていたので、どちらにしてもへったかもしれない。時期だけでは原因の証明にならない。', 'ほかのことも変わっているとき、前とあとのくらべはまちがいやすい。'],
        ['スノウの地図の研究と、リンドの実験は、証拠の種類としてどうちがうか。', 'リンドは自分で治療を変えた（実験）。スノウは、すでに起きたことを観察した（観察研究）。', '実験は原因をより直接ためせる。観察は、倫理的にもできることとしても、ただ1つの方法であることが多い。'],
        ['スノウはコレラの病原体を見られなかった。それでも水について自信を持てたのはなぜか。', '患者の分布、例外、前に行った水道会社のくらべが、みな同じ方向を指していたから。', 'いくつものべつべつの証拠があれば、しくみがわかる前でも原因を支えられる。'],
        ['結婚式のあとの食中毒に、今の保健のチームがスノウの方法をどう使えるか書く。', 'それぞれの客が何を食べたかをあげ、食べ物ごとに病気の人と元気な人をくらべ、病気の人の多くが食べて元気な人はあまり食べなかったものをさがす。', '病気の人と元気な人で、ふれたものをくらべるのが、今も流行調査の中心。']],
      x: [['In Snow\'s Broad Street study, a widow living far away in Hampstead died of cholera, though no one else there fell ill. Why was this case so useful to him?', 'She had water from the Broad Street pump carried to her, so her case linked the disease to the water, not to the neighborhood air.', ['It showed cholera spreads through the air over long distances.', 'It showed that only older people get cholera.', 'It had nothing to do with the pump.'], 'A distant case with the same water but different air separates the two explanations.']],
      xj: [['スノウのブロード・ストリートの研究で、遠いハムステッドに住む未亡人がコレラで亡くなったが、そこではほかにだれも病気にならなかった。この例が彼にとってとても役に立ったのはなぜか。', '彼女はブロード・ストリートのポンプの水を運ばせていた。だからこの例は、病気を町の空気ではなく水と結びつけた。', ['コレラが空気で遠くまで広がると示した。', 'お年よりだけがコレラになると示した。', 'ポンプとは関係がなかった。'], '水は同じで空気がちがう遠くの例は、2つの説明を分ける。']]
    },
    lsc7: {
      ...RD(src('Alexander Fleming, "On the antibacterial action of cultures of a penicillium, with special reference to their use in the isolation of B. influenzae", British Journal of Experimental Pathology 10 (1929)', 'アレクサンダー・フレミング「アオカビの培養液の抗菌作用について」『British Journal of Experimental Pathology』10号（1929）（英語）', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC2048009/', 30,
          'What exactly did Fleming observe on the plate, and what did he test next? What use for penicillin does he suggest in this paper, besides medicine?', 'フレミングは培地の上で正確には何を見て、次に何をためしたか。この論文では、薬のほかに、ペニシリンのどんな使い道を書いているか。'),
        src('Alexander Fleming, "Penicillin", Nobel Lecture (11 December 1945)', 'アレクサンダー・フレミング「ペニシリン」ノーベル賞講演（1945年12月11日）（英語）', 'https://www.nobelprize.org/prizes/medicine/1945/fleming/lecture/', 20,
          'How does Fleming describe the role of chance in his discovery? What warning does he give at the end about using penicillin?', 'フレミングは、発見の中のぐうぜんの役わりをどう語るか。終わりに、ペニシリンの使い方についてどんな警告をしているか。'),
        tb('mic', '14.1', 'History of Chemotherapy and Antimicrobial Discovery', '14-1-history-of-chemotherapy-and-antimicrobial-discovery', 11, 'Who else, besides Fleming, was needed to turn penicillin into a medicine, and what did they do?', 'ペニシリンを薬にするには、フレミングのほかにだれが必要で、何をしたか。'),
        tb('mic', '14.5', 'Drug Resistance', '14-5-drug-resistance', 20, 'How does antibiotic resistance evolve? Name two habits that speed it up.', '抗生物質への耐性は、どう進化するか。それを速める習慣を2つあげる。'),
        qp('mic', 14, 'critical-thinking', 15), qp('mic', 14, 'short-answer', 10)),
      px: [['Fleming\'s dish was "spoiled" by mold. What did he do differently from someone who throws it away?', 'He noticed the clear ring, asked why it was there, and tested the mold\'s juice on other bacteria.', 'Chance helps only a mind ready to ask questions.'],
        ['Why did about ten years pass between Fleming\'s discovery and penicillin as a medicine?', 'It was hard to purify and keep stable in large amounts; it took Florey, Chain and their team to develop methods and test it on animals and people.', 'Discovery and development are different kinds of work.'],
        ['In his Nobel lecture, Fleming warned that taking too little penicillin could cause trouble. What did he mean?', 'Doses too small to kill all the bacteria can let the tougher ones survive and multiply, making resistant germs.', 'Misuse can turn a medicine\'s strength into a weakness.'],
        ['Give one everyday habit today that helps antibiotic resistance spread, and a better habit.', 'Stopping antibiotics early or taking them for a cold (a virus); better: take them only when prescribed for bacteria, and finish the course as directed.', 'Personal choices add up to public effects.'],
        ['Why do science stories often credit one person when many contributed?', 'Single heroes make simple, memorable stories, and prizes and media focus on individuals.', 'Science is usually teamwork across years.'],
        ['Write what a "prepared mind" would have noted in a lab notebook on the day of the discovery.', 'For example: date; dish number; what was grown; the mold\'s position; the clear zone around it; the room temperature; a question: "Does the mold make something that kills bacteria?"', 'Careful records turn a surprise into a testable question.']],
      pxj: [['フレミングの皿は、カビで「だめ」になっていた。すてる人とちがって、彼は何をしたか。', 'すきとおった輪に気づき、なぜそこにあるのかと問い、カビの汁をほかの細菌でためした。', 'ぐうぜんは、問いを持つ用意のある心だけを助ける。'],
        ['フレミングの発見から、ペニシリンが薬になるまで、なぜ10年ほどかかったのか。', 'たくさんの量を純粋にし、安定させるのがむずかしかった。フローリーとチェーンのチームが方法を作り、動物と人でためす必要があった。', '発見と開発は、ちがう種類の仕事。'],
        ['フレミングはノーベル賞講演で、ペニシリンを少なすぎる量で使うと困ったことになると警告した。どういう意味か。', '細菌を全部ころせない少ない量だと、強いものが生きのこってふえ、耐性のある菌ができる。', 'まちがった使い方は、薬の強みを弱みに変える。'],
        ['今の毎日の習慣で、抗生物質への耐性を広げるものを1つと、よりよい習慣をあげる。', '早く飲むのをやめる、かぜ（ウイルス）で飲む。よりよい：細菌の病気で出されたときだけ飲み、言われたとおり最後まで飲む。', '一人ひとりのえらび方が、社会全体の結果になる。'],
        ['多くの人が関わったのに、科学の話がよく1人の手がらにするのはなぜか。', '1人のヒーローは、かんたんでおぼえやすい話になり、賞やメディアも個人に注目するから。', '科学はたいてい、何年にもわたるチームの仕事。'],
        ['発見の日に、「用意のある心」なら実験ノートに何を書いたか書く。', 'たとえば：日付、皿の番号、育てたもの、カビの位置、そのまわりのすきとおった部分、部屋の温度、問い「カビは細菌をころすものを作るのか」。', 'ていねいな記録が、おどろきをためせる問いに変える。']],
      x: [['Fleming\'s 1929 paper found penicillin hard to purify and unstable, and he used it mainly in the lab. A decade later, Florey and Chain made it into a medicine. What lesson fits best?', 'Discovery and development are different steps; turning a finding into a treatment needed other people\'s skills.', ['Fleming\'s discovery was not important.', 'Only the first discoverer deserves any credit.', 'Medicines are always ready the day they are discovered.'], 'Science often moves forward as one team builds on another\'s finding.']],
      xj: [['フレミングの1929年の論文は、ペニシリンを純粋にしにくく不安定だとし、おもに実験室で使った。10年後、フローリーとチェーンがそれを薬にした。いちばん合う教訓は？', '発見と開発はちがう段階。発見を治療に変えるには、ほかの人の力が必要だった。', ['フレミングの発見は大事ではなかった。', '最初に発見した人だけが手がらにあたいする。', '薬は、見つかったその日にいつも使える。'], '科学はよく、あるチームの発見の上に、べつのチームが積み上げて進む。']]
    },
    lsc8: {
      ...RD(src('Austin Bradford Hill, "The Environment and Disease: Association or Causation?", Proceedings of the Royal Society of Medicine 58 (1965)', 'オースティン・ブラッドフォード・ヒル「環境と病気：関連か因果か」『Proceedings of the Royal Society of Medicine』58号（1965）（英語）', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1898525/', 30,
          'List Hill\'s nine "viewpoints" for judging whether an association is causal. Which three do you find most convincing, and why does he say none is a strict rule?', '関連が因果かどうかを判断するための、ヒルの9つの「見方」をあげる。いちばん説得力があると思う3つはどれか。どれも厳しいきまりではない、と言うのはなぜか。'),
        src('Tyler Vigen, Spurious Correlations', 'タイラー・ヴィゲン「にせの相関」（英語）', 'https://www.tylervigen.com/spurious-correlations', 5,
          'Pick one chart. Why do the two lines move together, if not because one causes the other?', 'グラフを1つえらぶ。一方がもう一方の原因でないなら、2本の線がいっしょに動くのはなぜか。'),
        tb('psy', '2.3', 'Analyzing Findings', '2-3-analyzing-findings', 38, 'What is a correlation coefficient? Explain the third-variable problem and illusory correlation with one example each.', '相関係数とは何か。第三の変数の問題と、見かけの相関を、それぞれ例を1つ使って説明する。'),
        tb('sta', '12.4', 'Testing the Significance of the Correlation Coefficient', '12-4-testing-the-significance-of-the-correlation-coefficient', 16, 'What does it mean for a correlation to be "significant"? Does a significant correlation show cause?', '相関が「有意」とはどういう意味か。有意な相関は、原因を示すか。'),
        tb('sta', '12.2', 'Scatter Plots', '12-2-scatter-plots', 5, 'Sketch a scatter plot with a strong negative relationship and one with no relationship. What would each look like?', '強い負の関係の散布図と、関係のない散布図をえがく。それぞれどう見えるか。'),
        qp('psy', 2, 'critical-thinking-questions', 15)),
      px: [['Ice cream sales and drowning both rise in summer. Name the confounding factor and explain how it creates the link.', 'Hot weather: it makes people buy ice cream and also makes more people swim, so both rise together without one causing the other.', 'A third factor can drive two others at once.'],
        ['Hill\'s viewpoint "temporality" says the cause must come before the effect. Give an example where the order is unclear.', 'For example, people who are depressed may exercise less, or exercising less may lead to depression; we must know which came first.', 'Reverse causation is a common trap.'],
        ['What is a "dose-response" (biological gradient), and why does it strengthen a causal claim?', 'More of the cause leads to more of the effect, like more cigarettes per day giving higher lung cancer risk; this pattern is harder to explain by chance or bias.', 'A graded relationship is a strong sign of cause.'],
        ['A study finds that students who sit at the front get higher grades. Suggest two explanations other than "sitting at the front causes high grades".', 'Motivated students choose the front seats; or teachers pay more attention to students they already see as strong.', 'Always look for selection and confounding before cause.'],
        ['How could you test whether sitting at the front really causes higher grades?', 'Randomly assign seats for a term and compare grades between front and back groups.', 'Random assignment breaks the link between the choice and the person\'s traits.'],
        ['Why did Hill say we sometimes must act before proof is complete?', 'Waiting for perfect evidence can cost lives; when the evidence is strong and the action is cheap, acting is reasonable.', 'Decisions balance the strength of evidence against the cost of waiting.']],
      pxj: [['アイスの売り上げとおぼれる事故は、どちらも夏にふえる。交絡因子の名前をあげ、それがどうつながりを作るか説明する。', '暑い天気。アイスを買わせ、泳ぐ人もふやすので、どちらも原因でないのにいっしょにふえる。', '第三の要因が、2つのものを同時に動かすことがある。'],
        ['ヒルの「時間の順序」の見方は、原因は結果より前に来ると言う。順序がはっきりしない例をあげる。', 'たとえば、気分が落ちこむ人は運動しなくなるのか、運動しないと気分が落ちこむのか。どちらが先かを知る必要がある。', '逆の因果は、よくあるわな。'],
        ['「量と反応の関係」とは何か。それが因果の主張を強めるのはなぜか。', '原因が多いほど結果も多い。たとえば、1日のたばこの本数が多いほど肺がんの危険が高い。このパターンは、ぐうぜんやかたよりでは説明しにくい。', '段階のある関係は、原因の強いしるし。'],
        ['前の席にすわる学生の成績が高い、という研究がある。「前にすわると成績が上がる」以外の説明を2つあげる。', 'やる気のある学生が前をえらぶ。または先生が、もともとできると思う学生に多く目を向ける。', '原因と考える前に、えらばれ方と交絡を必ずさがす。'],
        ['前にすわることが本当に成績を上げるのか、どうやってためせるか。', '1学期のあいだ席を無作為に決め、前と後ろのグループの成績をくらべる。', '無作為のわりあては、えらび方と本人の特徴のつながりを切る。'],
        ['ヒルが、証明が完全になる前に行動しなければならないこともある、と言ったのはなぜか。', '完全な証拠を待つと、命が失われることがある。証拠が強く、行動のコストが小さいなら、行動するのは筋が通る。', '決めることは、証拠の強さと、待つことのコストをはかりにかける。']],
      x: [['A study finds that people who carry lighters get lung cancer more often. Which evidence would most strongly show that lighters are not the cause?', 'Among people who carry lighters but have never smoked, lung cancer is not more common.', ['People with lighters are often older.', 'Lighters are sold in many shops.', 'The study was large.'], 'Comparing within non-smokers removes the confounder (smoking) and tests the lighter link directly.']],
      xj: [['ライターを持ち歩く人は、肺がんになることが多い、という研究がある。ライターが原因ではないことを、いちばん強く示す証拠は？', 'ライターを持ち歩くが、一度もたばこをすったことのない人では、肺がんは多くない。', ['ライターを持つ人は年上のことが多い。', 'ライターは多くの店で売っている。', '研究が大きかった。'], 'たばこをすわない人の中でくらべると、交絡因子（喫煙）が取りのぞかれ、ライターとのつながりを直接ためせる。']]
    },
    lsc9: {
      ...RD(src('American Association for Public Opinion Research (AAPOR), An Evaluation of 2016 Election Polls in the United States (2017), the Executive Summary', 'アメリカ世論調査学会（AAPOR）『2016年のアメリカの選挙世論調査の評価』（2017）、要約（英語）', 'https://aapor.org/wp-content/uploads/2022/11/AAPOR-2016-Election-Polling-Report.pdf', 13,
          'What were the main reasons some 2016 state polls missed? Which one is most like the Literary Digest\'s mistake in 1936?', '2016年に、いくつかの州の世論調査が外れたおもな理由は何か。1936年の Literary Digest のまちがいにいちばん似ているのはどれか。'),
        src('Pew Research Center, "U.S. Survey Methodology"', 'ピュー・リサーチ・センター「アメリカの調査の方法」（英語）', 'https://www.pewresearch.org/our-methods/u-s-surveys/u-s-survey-methodology/', 8,
          'How does Pew choose the people it surveys? Why does it use random sampling and weighting instead of letting anyone answer?', 'ピューは、調査する人をどうえらぶか。だれでも答えられるようにせず、無作為の抽出と重みづけを使うのはなぜか。'),
        tb('sta', '1.2', 'Data, Sampling, and Variation in Data and Sampling', '1-2-data-sampling-and-variation-in-data-and-sampling', 39, 'Describe simple random, stratified, cluster, systematic and convenience sampling. Which can give a biased sample?', '単純無作為・層別・集落・系統・便宜の抽出を説明する。かたよった標本になりうるのはどれか。'),
        tb('sta', '1.6', 'Sampling Experiment', '1-6-sampling-experiment', 15, 'Do this activity. How did the different sampling methods change your results?', 'この活動をする。ちがう抽出の方法で、結果はどう変わったか。'),
        qp('sta', 1, 'homework', 30)),
      px: [['Gallup asked far fewer people than the Literary Digest and was closer. Explain how that is possible.', 'Who is asked matters more than how many; Gallup\'s smaller sample was chosen to resemble the voters, while the Digest\'s huge sample was tilted toward the rich.', 'A big biased sample is worse than a small fair one.'],
        ['What is "non-response bias"? How did it affect the Literary Digest poll?', 'When the people who answer differ from those who do not; Landon supporters were more eager to mail back ballots.', 'Who chooses to answer can bias a survey even if the list was good.'],
        ['A news site runs a poll: "Click to vote." Why can\'t it tell us what the whole country thinks?', 'Only visitors who choose to click take part; they are a self-selected group, not a random sample.', 'Self-selected samples measure the volunteers, not the population.'],
        ['What does a margin of error of ±3 points mean, and what does it not cover?', 'About 95 out of 100 such samples would land within 3 points of the true value; it does not cover bias from who answered or how questions were worded.', 'Margin of error measures chance, not bias.'],
        ['A university surveys students by email at 3 a.m. and gets few replies. Suggest two ways to get a better sample.', 'Randomly select students from the full list, contact them at reasonable times through several channels, and follow up with those who did not answer.', 'Good samples need a full list, random choice and effort to reach everyone.'],
        ['Polls in 2016 under-represented voters without college degrees. How can "weighting" correct this, and what is its limit?', 'Give more weight to answers from under-represented groups so the sample matches the population; it fails if the people reached differ from those not reached in other ways.', 'Weighting fixes known gaps, not unknown ones.']],
      pxj: [['ギャラップは Literary Digest よりずっと少ない人にきいたのに、結果はより近かった。そんなことができるわけを説明する。', 'だれにきくかが、何人にきくかより大事。ギャラップの小さな標本は有権者に似るようにえらばれたが、Digest の大きな標本はお金持ちにかたよっていた。', '大きくかたよった標本は、小さく公平な標本より悪い。'],
        ['「無回答のかたより」とは何か。Literary Digest の調査にどう影響したか。', '答える人と答えない人がちがうこと。ランドン支持者のほうが、熱心に投票用紙を送り返した。', 'リストがよくても、だれが答えるかで調査はかたよる。'],
        ['ニュースのサイトが「クリックして投票」の調査をする。それで国全体の考えがわからないのはなぜか。', 'クリックするとえらんだ人だけが参加する。自分でえらんだグループで、無作為の標本ではない。', '自分から集まった標本がわかるのは、集まった人のことで、全体ではない。'],
        ['±3ポイントの誤差の幅とは何か。何はふくまないか。', 'こうした標本100回のうち約95回は、本当の値から3ポイント以内に入る。だれが答えたかや、問いの言い方からのかたよりはふくまない。', '誤差の幅はぐうぜんを測るもので、かたよりではない。'],
        ['大学が、夜中の3時にメールで学生に調査をして、答えが少なかった。よりよい標本を得る方法を2つあげる。', '全員のリストから無作為にえらび、ふつうの時間に、いくつもの方法で連絡し、答えなかった人にもう一度たのむ。', 'よい標本には、全体のリスト、無作為のえらび方、全員に届く努力が要る。'],
        ['2016年の世論調査では、大学を出ていない有権者が少なすぎた。「重みづけ」でどう直せるか。その限りは何か。', '少ないグループの答えを重くして、標本を全体に合わせる。とどいた人ととどかなかった人が、ほかの点でもちがうと、うまくいかない。', '重みづけは、わかっている穴を直すが、わからない穴は直せない。']],
      x: [['A poll weights its sample by age and sex but not by education. People with university degrees answered much more often. Why could the poll still miss?', 'If education is linked to how people vote, the sample over-represents one side, much like the Literary Digest\'s richer respondents.', ['Weighting by age and sex fixes every bias.', 'A larger sample would remove the problem automatically.', 'Education never affects opinions.'], 'Weighting only fixes the gaps it is told about; an unweighted factor linked to the answer can still bias the result.']],
      xj: [['ある世論調査は、年齢と性別で重みづけをしたが、学歴ではしなかった。大学を出た人のほうがずっとよく答えた。それでも調査が外れうるのはなぜか。', '学歴が投票と関係していれば、標本は一方を多くふくむ。Literary Digest のお金持ちの回答者と同じ。', ['年齢と性別の重みづけで、すべてのかたよりが直る。', '標本を大きくすれば、問題は自動で消える。', '学歴は考えにけっして影響しない。'], '重みづけが直すのは、指示された穴だけ。答えと関係する要因が重みづけされていなければ、結果はかたよりうる。']]
    },
    lsc10: {
      ...RD(src('NASA, Mars Climate Orbiter Mishap Investigation Board, Phase I Report (10 November 1999), the Executive Summary and sections 1–2', 'NASA 火星気候探査機の事故調査委員会『第1段階報告書』（1999年11月10日）要約と1〜2節（英語）', 'https://llis.nasa.gov/llis_lib/pdf/1009464main1_0641-mr.pdf', 21,
          'What was the "root cause" of the loss, and what other factors let the error go unnoticed for months? List two.', '探査機を失った「根本原因」は何か。何か月も誤りが気づかれなかった、ほかの要因を2つあげる。'),
        tb('phy', '1.2', 'Physical Quantities and Units', '1-2-physical-quantities-and-units', 28, 'What are SI units? Show how to convert a quantity from one unit to another with a conversion factor.', 'SI 単位とは何か。換算の係数を使って、ある量をべつの単位に直す方法を示す。'),
        tb('phy', '1.3', 'Accuracy, Precision, and Significant Figures', '1-3-accuracy-precision-and-significant-figures', 21, 'What is the difference between accuracy and precision? Give an example of a measurement that is precise but not accurate.', '正確さと精密さのちがいは何か。精密だが正確でない測定の例をあげる。'),
        qp('phy', 1, 'problems-exercises', 30)),
      px: [['One pound-force is about 4.45 newtons. If software reports "10" meaning pound-force seconds, but the other team reads it as newton seconds, by what factor is the push underestimated?', 'By about 4.45 times: 10 lbf·s is about 44.5 N·s, but it was read as 10 N·s.', 'A missing unit turns a correct number into a wrong one.'],
        ['Why did small errors in the Mars Climate Orbiter add up instead of showing up at once?', 'Each small engine firing was slightly miscalculated, and the errors built up over months of travel.', 'Small repeated errors can grow into large ones.'],
        ['Give an example from daily life where a missing or wrong unit could cause harm.', 'For example, medicine doses (mg or mL), oven temperatures (°C or °F), or distances (km or miles).', 'Units matter outside science too.'],
        ['A scale always shows 2 kg more than the true weight, but gives the same reading each time. Is it accurate, precise, both or neither?', 'Precise (consistent) but not accurate (it is off from the true value).', 'Consistency and correctness are different properties.'],
        ['The report blamed the process, not only one person. Why is that a better approach?', 'Anyone can make a mistake; a good process (checks, reviews, clear rules) catches mistakes before they cause harm.', 'Blaming individuals does not prevent the next error; fixing systems does.'],
        ['Write a one-line rule for a team project that would have prevented the orbiter loss.', 'For example: "Every number passed between teams must carry its unit, and the receiving team must check it."', 'Simple rules, followed every time, prevent costly mistakes.']],
      pxj: [['1ポンド重はおよそ4.45ニュートン。ソフトが「10」をポンド重・秒の意味で出したのに、もう一方のチームがニュートン・秒と読んだら、おす力は何倍小さく見つもられるか。', 'およそ4.45倍。10 lbf·s はおよそ44.5 N·s なのに、10 N·s と読まれた。', '単位がないと、正しい数字がまちがった数字になる。'],
        ['火星気候探査機の小さな誤りが、すぐに出ないで積み重なったのはなぜか。', 'エンジンを小さくふかすたびに、少しずつ計算がずれ、何か月もの旅のあいだにたまった。', '小さな誤りもくり返せば、大きな誤りになる。'],
        ['単位がない、またはまちがっていて、害が出うる毎日の例をあげる。', 'たとえば、薬の量（mg か mL か）、オーブンの温度（℃か°Fか）、きょり（km かマイルか）。', '単位は科学の外でも大事。'],
        ['はかりが、いつも本当の重さより2kg多く、でも毎回同じ数を出す。正確か、精密か、両方か、どちらでもないか。', '精密（いつも同じ）だが、正確ではない（本当の値からずれている）。', 'いつも同じことと、正しいことは、ちがう性質。'],
        ['報告書は、1人ではなくしくみを責めた。そのほうがよいのはなぜか。', 'だれでもまちがえる。よいしくみ（確認、見直し、はっきりしたきまり）なら、害になる前にまちがいをつかまえられる。', '個人を責めても次の誤りはふせげない。しくみを直せばふせげる。'],
        ['探査機の事故をふせげた、チームのきまりを1行で書く。', 'たとえば「チームのあいだでわたす数字には、いつも単位をつけ、受け取る側がたしかめる」。', '毎回守る単純なきまりが、高くつくまちがいをふせぐ。']],
      x: [['Two research teams share a spreadsheet of "engine push" values without stating units. Which step, recommended by the Mars Climate Orbiter report, would most likely have caught the error?', 'Agreeing on units in a written interface document and checking the data together across teams', ['Using a faster computer', 'Asking each team to work more independently', 'Adding more decimal places to the numbers'], 'The loss came from a units mismatch between teams; clear interface rules and cross-checks catch it.']],
      xj: [['2つの研究チームが、単位を書かずに「エンジンのおす力」の表を分け合っている。火星気候探査機の報告書がすすめる、誤りをいちばんつかまえやすい手順は？', 'チームのあいだの取り決めの文書で単位を決め、データをいっしょにたしかめる', ['もっと速いコンピューターを使う', 'それぞれのチームがもっとばらばらに働く', '数字の小数のけたをふやす'], '事故は、チームのあいだの単位のくいちがいから起きた。はっきりした取り決めとたがいの確認でつかまえられる。']]
    },
    lsc11: {
      ...RD(src('Edmond Halley, A Synopsis of the Astronomy of Comets (London, 1705; English edition), the part after the table of comets: his argument that the comets of 1531, 1607 and 1682 were one comet, and his prediction of its return', 'エドモンド・ハレー『彗星天文学概要』（ロンドン、1705、英語版）彗星の表のあと：1531年・1607年・1682年の彗星が1つだという議論と、もどってくる予言（英語）', 'https://archive.org/details/synopsisofastron00hall', 20,
          'Find the sentence where Halley dares "to foretell" the comet\'s return. Why does he allow that the period may not be exactly the same each time?', 'ハレーが彗星がもどると「あえて予言する」文を見つける。周期が毎回ぴったり同じでなくてもよい、と言うのはなぜか。'),
        tb('ast', '3.1', 'The Laws of Planetary Motion', '3-1-the-laws-of-planetary-motion', 20, 'State Kepler\'s three laws in your own words. Which one lets us link a comet\'s period to the size of its orbit?', 'ケプラーの3つの法則を自分のことばで言う。彗星の周期と軌道の大きさを結びつけるのはどれか。'),
        tb('ast', '3.2', 'Newton\'s Great Synthesis', '3-2-newtons-great-synthesis', 15, 'How did Newton\'s laws explain Kepler\'s laws? Why was this called a "synthesis"?', 'ニュートンの法則は、ケプラーの法則をどう説明したか。なぜ「統合」と呼ばれたのか。'),
        tb('ast', '13.3', 'The "Long-Haired" Comets', '13-3-the-long-haired-comets', 25, 'What is a comet made of, and why does it grow a tail near the Sun?', '彗星は何でできているか。太陽に近づくと尾がのびるのはなぜか。'),
        qp('ast', 3, 'review-questions', 15), qp('ast', 3, 'thought-questions', 15),
        qp('ast', 13, 'review-questions', 15), qp('ast', 13, 'thought-questions', 15)),
      px: [['Why was Halley\'s prediction a stronger test of Newton\'s theory than explaining past comets?', 'Explaining the past can be adjusted after the fact; a prediction made in advance could clearly fail.', 'Risky predictions are the strongest tests.'],
        ['The comet returned a little later than a simple 76-year count suggested. How did scientists explain this without rejecting the theory?', 'Jupiter and Saturn\'s gravity pulled on the comet and delayed it; the same theory predicted the delay.', 'A good theory can explain small differences with the same laws.'],
        ['Halley died before 1758. Why could his prediction still count as a success for science?', 'The test depended on what the comet did, not on whether Halley saw it; anyone could check.', 'Scientific claims belong to the public record.'],
        ['Give an example of a modern prediction that tested a theory.', 'For example, Einstein\'s prediction that starlight bends near the Sun (tested in 1919), or the detection of gravitational waves in 2015.', 'Confirmed risky predictions build confidence in theories.'],
        ['An astrologer says, "Something important will happen to you this year." Why is this not a scientific prediction?', 'It is too vague to fail; almost anything can be counted as "important".', 'A scientific prediction says clearly what would count as wrong.'],
        ['Halley\'s comet will return around 2061. Write what we could test then.', 'For example: the date it is closest to the Sun, its brightness, and the make-up of its gas and dust, compared with predictions and with 1986 measurements.', 'Each return is another chance to test our knowledge.']],
      pxj: [['過去の彗星を説明することより、ハレーの予言のほうが、ニュートンの理論の強いテストになったのはなぜか。', '過去の説明は、あとから合わせられる。前もって出した予言は、はっきり外れることがありえた。', '外れる危険のある予言が、いちばん強いテスト。'],
        ['彗星は、76年の単純な計算より少しおくれてもどった。理論を退けずに、科学者はどう説明したか。', '木星と土星の重力が彗星を引っぱっておくらせた。同じ理論が、そのおくれも予測した。', 'よい理論は、小さなずれも同じ法則で説明できる。'],
        ['ハレーは1758年より前に亡くなった。それでも予言が科学の成功と言えるのはなぜか。', 'テストは、ハレーが見たかではなく、彗星がどうしたかで決まる。だれでもたしかめられた。', '科学の主張は、みんなが見られる記録に属する。'],
        ['理論をためした、今の予言の例をあげる。', 'たとえば、星の光が太陽の近くで曲がるというアインシュタインの予言（1919年にためされた）、2015年の重力波の観測。', 'たしかめられた危険な予言が、理論への信頼をつくる。'],
        ['占い師が「今年、あなたに大事なことが起きる」と言う。これが科学の予言でないのはなぜか。', 'あいまいすぎて外れようがない。ほとんど何でも「大事」に数えられる。', '科学の予言は、何がまちがいになるかをはっきり言う。'],
        ['ハレー彗星は2061年ごろにもどる。そのとき、何をためせるか書く。', 'たとえば、太陽にいちばん近づく日、明るさ、ガスやちりのなかみを、予測や1986年の測定とくらべる。', 'もどってくるたびに、知識をためす新しい機会になる。']],
      x: [['A new model predicts that a certain star will brighten sharply next March. March comes and the star does not change. What does Halley\'s story suggest?', 'The model has failed a real test and must be revised or rejected.', ['The prediction should be quietly moved to another month.', 'The model is proven, because it made a prediction.', 'Failed predictions do not matter in science.'], 'A prediction counts because it could fail; when it fails, the model must change.']],
      xj: [['新しいモデルが、ある星が来年の3月に急に明るくなると予言する。3月が来ても、星は変わらない。ハレーの話は何を示すか。', 'モデルは本当のテストに落ちたので、直すか退ける必要がある。', ['予言をこっそりべつの月に動かせばよい。', '予言をしたのだから、モデルは証明された。', '外れた予言は、科学では関係ない。'], '予言は外れうるからこそ意味がある。外れたら、モデルを変える。']]
    },
    lsc2: {
      ...RD(src('Charles Sanders Peirce, "The Fixation of Belief", Popular Science Monthly 12 (November 1877)', 'チャールズ・サンダース・パース「信念の固め方」『Popular Science Monthly』12巻（1877年11月）（英語）', PSM + 'November_1877/Illustrations_of_the_Logic_of_Science_I', 45,
          'Peirce describes four ways of settling beliefs: tenacity, authority, the a priori method and science. Summarize each. Why does he say only the method of science can correct itself?', 'パースは、信念を決める4つのやり方をあげる：固執、権威、先験的な方法、科学。それぞれをまとめる。なぜ科学の方法だけが自分を直せると言うのか。'),
        src('Johannes Kepler, the preface to his Dioptrics (1611), the first part, in The Sidereal Messenger of Galileo Galilei (translated by E. S. Carlos, 1880)', 'ヨハネス・ケプラー『屈折光学』（1611）序文の前半（ガリレオ『星界の報告』カーロス英訳1880所収）（英語）', GB(46036), 20,
          'How did Kepler respond to Galileo\'s claims? What did he do to check them, and why did that matter to doubters?', 'ケプラーは、ガリレオの主張にどうこたえたか。たしかめるために何をし、それはうたがう人にとってなぜ大事だったか。'),
        src('Richard Feynman, "Cargo Cult Science" (Caltech commencement address, 1974)', 'リチャード・ファインマン「カーゴ・カルト・サイエンス」（カリフォルニア工科大学の卒業式の講演、1974）（英語）', 'https://calteches.library.caltech.edu/51/2/CargoCult.htm', 26,
          'What does Feynman mean by "the first principle is that you must not fool yourself"? Retell his story about the rat-running experiments.', '「第一の原則は、自分をだまさないこと」とはどういう意味か。ネズミの迷路の実験の話を言い直す。'),
        tb('psy', '2.1', 'Why Is Research Important?', '2-1-why-is-research-important', 20, 'How does peer review work, and why is replication needed even after a study is published?', '査読はどう行われるか。論文が出たあとも、追試が必要なのはなぜか。'),
        qp('psy', 2, 'review-questions', 15), qp('psy', 2, 'personal-application-questions', 10)),
      px: [['What can peer review catch, and what can it miss?', 'It can catch unclear methods, wrong analyses and overstated claims; it usually cannot detect fraud or errors in raw data that reviewers never see.', 'Peer review is a filter, not a guarantee.'],
        ['Why does a failed replication not always mean the first study was wrong?', 'The second study might differ in people, setting or method, or might itself be too small; more replications are needed to judge.', 'Evidence builds up from several studies, not one.'],
        ['Feynman says scientists should report everything that might make their result doubtful. Why?', 'Others can only judge a result fairly if they know its weak points; hiding them fools both others and yourself.', 'Honesty about limits is part of the method.'],
        ['Peirce\'s "method of authority" settles belief by what leaders say. Give a modern example and its weakness.', 'For example, believing a claim only because a famous person said it; it cannot correct itself if the leader is wrong.', 'Authority can be a shortcut, but not a final test.'],
        ['What is "preregistration", and how does it make research more trustworthy?', 'Researchers publish their plan and analysis before collecting data, so they cannot change the question after seeing the results.', 'Deciding in advance prevents fooling yourself with the data.'],
        ['Kepler checked Galileo\'s moons with his own telescope. Why was this more convincing than Galileo repeating his claim more loudly?', 'An independent observer with different equipment reduces the chance of error or bias by one person.', 'Independent checks are the heart of science.']],
      pxj: [['査読は何をつかまえられ、何を見のがしうるか。', 'わかりにくい方法、まちがった分析、言いすぎた主張はつかまえられる。でも、不正や、査読する人が見ないもとのデータの誤りは、ふつう見つけられない。', '査読はふるいで、保証ではない。'],
        ['追試がうまくいかなくても、最初の研究がまちがっていたとはかぎらないのはなぜか。', '2つめの研究は、人・場所・方法がちがったり、それ自身が小さすぎたりするかもしれない。判断にはもっと追試が要る。', '証拠は、1つでなく、いくつもの研究から積み上がる。'],
        ['ファインマンは、科学者は結果をうたがわしくするかもしれないことを全部書くべきだと言う。なぜか。', '弱いところを知っていて初めて、ほかの人は結果を公平に判断できる。かくせば、人も自分もだます。', '限界について正直であることも、方法の一部。'],
        ['パースの「権威の方法」は、上に立つ人の言うことで信念を決める。今の例をあげ、弱点を書く。', 'たとえば、有名な人が言ったからというだけで主張を信じる。その人がまちがっていても、自分で直せない。', '権威は近道になるが、最後のテストではない。'],
        ['「事前登録」とは何か。それはどう研究を信頼できるものにするか。', 'データを集める前に、計画と分析の方法を公開する。結果を見たあとで問いを変えられなくなる。', '前もって決めると、データで自分をだますことをふせげる。'],
        ['ケプラーは、自分の望遠鏡でガリレオの月をたしかめた。ガリレオが大きな声で主張をくり返すより説得力があったのはなぜか。', 'ちがう道具を持つべつの観察者なら、1人の誤りやかたよりの可能性がへる。', 'べつの人によるたしかめが、科学の中心。']],
      x: [['When Galileo announced Jupiter\'s moons, some scholars would not even look through his telescope. Kepler obtained a telescope and checked for himself. Which value of science does Kepler\'s action show?', 'Claims are tested by independent observation, not accepted or rejected by authority.', ['Famous scientists should always be believed.', 'New claims should be rejected until they are old.', 'Only the discoverer can check a discovery.'], 'Independent confirmation is what turns one person\'s claim into shared knowledge.']],
      xj: [['ガリレオが木星の月を発表したとき、望遠鏡をのぞこうともしない学者がいた。ケプラーは望遠鏡を手に入れ、自分でたしかめた。ケプラーの行動が示す科学の価値は？', '主張は、権威で受け入れたり退けたりせず、べつの人の観察でためす。', ['有名な科学者はいつも信じるべき。', '新しい主張は、古くなるまで退けるべき。', '発見をたしかめられるのは発見した人だけ。'], 'べつの人によるたしかめが、1人の主張をみんなの知識に変える。']]
    },
    lsc12: {
      ...RD(src('Oliver Wendell Holmes, "The Contagiousness of Puerperal Fever" (1843, reprinted 1855), in Medical Essays 1842–1882: the opening pages and the closing conclusions', 'オリバー・ウェンデル・ホームズ「産褥熱の伝染性」（1843、1855再版）『医学論集』所収：はじめの数ページと、終わりの結論（英語）', GB(2700), 30,
          'What kind of evidence did Holmes collect? Read his numbered conclusions at the end: which of them would hospitals still follow today?', 'ホームズは、どんな証拠を集めたか。終わりの番号つきの結論を読む。今の病院も守っているのはどれか。'),
        src('Joseph Lister, "On the Antiseptic Principle of the Practice of Surgery" (1867), in The Harvard Classics, Volume 38', 'ジョゼフ・リスター「外科の消毒の原理について」（1867）『ハーバード・クラシックス』38巻所収（英語）', GB(5694), 36,
          'How did Lister use Pasteur\'s work to explain wound infection? What results does he report after using carbolic acid?', 'リスターは、パスツールの研究を使って、傷の感染をどう説明したか。石炭酸を使ったあと、どんな結果を報告しているか。'),
        tb('mic', '3.2', 'Foundations of Modern Cell Theory', '3-2-foundations-of-modern-cell-theory', 21, 'How did Semmelweis, Snow, Lister and Koch each help build germ theory?', 'ゼンメルワイス、スノウ、リスター、コッホは、それぞれ病原体の考えをどう作り上げる助けをしたか。'),
        tb('mic', '13.1', 'Controlling Microbial Growth', '13-1-controlling-microbial-growth', 21, 'What is the difference between sterilization, disinfection and antisepsis? Give an example of each.', '滅菌・消毒・殺菌（生きた組織の消毒）のちがいは何か。それぞれの例をあげる。'),
        qp('mic', 3, 'critical-thinking', 15)),
      px: [['Semmelweis\'s clinic had about one death in ten; the midwives\' clinic far fewer. Why was comparing the two clinics a powerful natural experiment?', 'The clinics were in the same hospital and took women in turns, so the main difference was who attended them, which pointed to the doctors.', 'Nature sometimes sets up a comparison for us.'],
        ['Why were many doctors offended by Semmelweis\'s idea?', 'It said they themselves, educated gentlemen, were carrying death to their patients; it hurt their pride and challenged accepted theories.', 'Evidence that threatens identity meets strong resistance.'],
        ['Semmelweis could not explain how the "particles" caused disease. Why did that weaken his case at the time?', 'Without a mechanism, critics could treat the pattern as coincidence; germ theory came later.', 'A known mechanism makes a causal claim easier to accept.'],
        ['Holmes reached a similar conclusion in Boston in 1843. What does it suggest when two people reach the same idea independently?', 'The pattern was real and could be seen by anyone who looked carefully at the cases.', 'Independent discovery strengthens a claim.'],
        ['Lister reported fewer deaths after using carbolic acid. What would make his evidence stronger by today\'s standards?', 'A comparison with patients treated without antisepsis at the same time, chosen at random, with clear counts of outcomes.', 'Before-and-after reports are weaker than controlled comparisons.'],
        ['Hand-washing still is not always done in hospitals today. Suggest one way to improve it that does not depend only on telling people.', 'For example, put sanitizer at every bed, give feedback on hand-washing rates, or make washing part of checklists.', 'Changing behavior often needs changing the environment, not only knowledge.']],
      pxj: [['ゼンメルワイスの病棟では、およそ10人に1人が亡くなり、助産師の病棟ではずっと少なかった。2つの病棟をくらべることが、なぜ強い自然の実験になったのか。', '病棟は同じ病院にあり、女性を交代で受け入れていた。だからおもなちがいはだれがみたかで、それが医者を指した。', '自然が、くらべる場を作ってくれることがある。'],
        ['多くの医者が、ゼンメルワイスの考えにおこったのはなぜか。', '学のある紳士である自分たちが、患者に死を運んでいると言われたから。ほこりがきずつき、受け入れられた説にもさからった。', '自分のあり方をおびやかす証拠には、強い反発が起きる。'],
        ['ゼンメルワイスは、「つぶ」がどう病気を起こすか説明できなかった。それが、当時なぜ彼の主張を弱めたのか。', 'しくみがないと、批判する人はパターンをぐうぜんとみなせた。病原体の考えはあとから来た。', 'しくみがわかっていると、因果の主張は受け入れられやすい。'],
        ['ホームズは1843年にボストンで、似た結論に達した。2人がべつべつに同じ考えに達したことは何を示すか。', 'パターンは本当にあり、ていねいに例を見ればだれでも見られた。', 'べつべつの発見は、主張を強める。'],
        ['リスターは、石炭酸を使ったあと死者がへったと報告した。今の基準で、彼の証拠を強くするには何が要るか。', '同じ時期に、消毒をしないでみた患者とくらべ、無作為にえらび、結果をはっきり数えること。', '前とあとの報告は、条件をそろえたくらべより弱い。'],
        ['今でも病院で手洗いがいつもされているわけではない。人に言うだけにたよらない、よくする方法を1つあげる。', 'たとえば、すべてのベッドに消毒液を置く、手洗いの率を知らせる、チェックリストに入れる。', '行動を変えるには、知識だけでなく、まわりの環境を変えることが要ることが多い。']],
      x: [['In 1843 Holmes advised that a doctor whose patients kept getting puerperal fever should stop delivering babies for a while and change his clothes. Why was this good advice even before germs were known?', 'The pattern of cases following particular doctors showed something was being carried by them, so breaking the chain made sense without knowing the cause.', ['It was not good advice, because the cause was unknown.', 'Doctors needed rest only because they were tired.', 'Changing clothes was only a matter of fashion.'], 'Acting on a strong pattern can save lives before the mechanism is found.']],
      xj: [['1843年、ホームズは、患者がくり返し産褥熱になる医者は、しばらくお産をやめ、服をかえるべきだとすすめた。病原体がわかる前でも、これがよい助言だったのはなぜか。', '特定の医者のあとに例が続くパターンは、何かが医者によって運ばれていることを示した。だから原因を知らなくても、流れを切るのは筋が通っていた。', ['原因がわからないので、よい助言ではなかった。', '医者はつかれていただけなので休みが要った。', '服をかえるのは、おしゃれの問題だった。'], '強いパターンにもとづいて行動すれば、しくみが見つかる前でも命を救える。']]
    },
    lsc13: {
      ...RD(src('Barry J. Marshall, "Helicobacter Connections", Nobel Lecture (8 December 2005): the Introduction and Background, and the sections from "Drinking Helicobacter: the attempt to fulfill Koch\'s postulates" to "Synthesis"', 'バリー・マーシャル「ヘリコバクターのつながり」ノーベル賞講演（2005年12月8日）：はじめにと背景、そして「ヘリコバクターを飲む：コッホの原則を満たすこころみ」から「まとめ」まで（英語）', 'https://www.nobelprize.org/uploads/2018/06/marshall-lecture.pdf', 25,
          'Why did Marshall decide to drink the bacteria? What happened to him, and what did it prove and not prove?', 'マーシャルはなぜ菌を飲むことにしたのか。何が起き、それは何を証明し、何を証明しなかったか。'),
        src('Louis Pasteur, "On the Extension of the Germ Theory to the Etiology of Certain Common Diseases" (1880; translated by H. C. Ernst), in The Harvard Classics, Volume 38', 'ルイ・パスツール「病原体の考えをいくつかのよくある病気の原因に広げることについて」（1880、エルンスト英訳）『ハーバード・クラシックス』38巻所収（英語）', GB(5694), 38,
          'How does Pasteur link particular microbes to particular diseases such as boils? What kind of evidence does he use?', 'パスツールは、特定の微生物を、おできのような特定の病気とどう結びつけるか。どんな種類の証拠を使うか。'),
        tb('mic', '15.1', 'Characteristics of Infectious Disease', '15-1-characteristics-of-infectious-disease', 21, 'What are Koch\'s postulates, and what is the "molecular" version? Why can\'t they always be fulfilled?', 'コッホの原則とは何か。「分子の」原則とは何か。いつも満たせるとはかぎらないのはなぜか。'),
        tb('mic', '24.3', 'Bacterial Infections of the Gastrointestinal Tract, the part on peptic ulcers and Helicobacter pylori', '24-3-bacterial-infections-of-the-gastrointestinal-tract', 6, 'How does H. pylori survive in the stomach, and how are ulcers treated today?', 'ピロリ菌は胃の中でどう生きのびるか。今、かいようはどう治療されるか。'),
        qp('mic', 15, 'critical-thinking', 15), qp('mic', 15, 'short-answer', 10)),
      px: [['Why did doctors believe bacteria could not live in the stomach?', 'The stomach is very acidic, and earlier observations of bacteria there had been dismissed as contamination.', 'A reasonable assumption can block observation for decades.'],
        ['Marshall became sick with gastritis, not a full ulcer. Why was the self-experiment still useful?', 'It showed the bacterium could cause stomach inflammation in a healthy person, the first step toward an ulcer.', 'Partial evidence can still move a debate forward.'],
        ['What evidence finally convinced most doctors?', 'Controlled trials showed that killing the bacteria with antibiotics cured ulcers and stopped them coming back.', 'When removing the cause removes the disease, the causal case is strong.'],
        ['Is drinking a pathogen to test your idea ethical? Give one argument each way.', 'For: he consented, knew the risk, and had a treatment. Against: it was risky, and one person\'s result is weak evidence.', 'Self-experimentation raises real ethical questions.'],
        ['Many people carry H. pylori but never get ulcers. Does this disprove that it causes ulcers?', 'No: a cause can raise the risk without causing disease in everyone; other factors like genes and drugs also matter.', 'Most causes in medicine are risk factors, not guarantees.'],
        ['Name another case where a disease once blamed on personality or lifestyle was found to have a biological cause.', 'For example, tuberculosis was once linked to a "romantic" temperament; certain cancers are now linked to viruses such as HPV.', 'Explanations based on character can hide real causes.']],
      pxj: [['医者たちが、細菌は胃の中では生きられないと信じたのはなぜか。', '胃はとても強い酸性で、前に見つかった細菌は、まざりこんだものとして片づけられていたから。', 'もっともな思いこみが、何十年も観察をさまたげることがある。'],
        ['マーシャルは、かいようまではいかず、胃炎になった。それでも自分での実験が役に立ったのはなぜか。', '健康な人でも、その菌が胃の炎症を起こせることを示したから。それはかいようへの最初の一歩。', '一部の証拠でも、議論を前に進められる。'],
        ['最後に多くの医者を納得させた証拠は何か。', '条件をそろえた試験で、抗生物質で菌を取りのぞくと、かいようが治り、もどってこないとわかったこと。', '原因を取りのぞくと病気が消えるなら、因果の主張は強い。'],
        ['自分の考えをためすために病原体を飲むのは、倫理的か。それぞれの側の理由を1つずつあげる。', 'よい：本人が同意し、危険を知り、治療法もあった。よくない：危険で、1人の結果は弱い証拠。', '自分での実験は、本当の倫理の問いを生む。'],
        ['ピロリ菌を持っていても、かいようにならない人は多い。これは、菌がかいようの原因だということを否定するか。', '否定しない。原因は、全員に病気を起こさなくても、危険を高めることがある。遺伝子や薬のようなほかの要因も関わる。', '医学の原因の多くは、保証ではなく危険を高めるもの。'],
        ['かつて性格や暮らし方のせいにされた病気に、生物の原因が見つかった、べつの例をあげる。', 'たとえば、結核はかつて「ロマンチックな」性格と結びつけられた。いくつかのがんは、今では HPV のようなウイルスと結びつけられている。', '性格にもとづく説明は、本当の原因をかくすことがある。']],
      x: [['Marshall drank H. pylori and soon developed stomach inflammation. Why was this not enough, by itself, to prove that the bacteria cause ulcers?', 'It was one person, and he developed gastritis, not an ulcer; larger controlled studies, such as curing ulcers with antibiotics, were still needed.', ['Because self-experiments are always fake.', 'Because the bacteria were already known to cause ulcers.', 'Because one case is always enough proof.'], 'A single case can support an idea, but strong causal evidence needs larger, controlled studies.']],
      xj: [['マーシャルはピロリ菌を飲み、すぐに胃の炎症を起こした。それだけでは、菌がかいようの原因だと証明するのにたりなかったのはなぜか。', '1人だけで、なったのはかいようではなく胃炎だったから。抗生物質でかいようが治るといった、もっと大きな、条件をそろえた研究がまだ必要だった。', ['自分での実験はいつもうそだから。', '菌がかいようを起こすことは、もう知られていたから。', '1つの例でいつも証明には十分だから。'], '1つの例は考えを支えられるが、強い因果の証拠には、大きく条件をそろえた研究が要る。']]
    },
    lsc14: {
      ...RD(src('OPERA Collaboration, "Measurement of the neutrino velocity with the OPERA detector in the CNGS beam" (arXiv:1109.4897): the abstract of version 1 (September 2011), then the abstract, Introduction and Conclusions of the corrected version 4 (July 2012)', 'OPERA 共同研究「CNGS ビームでの OPERA 検出器によるニュートリノの速さの測定」（arXiv:1109.4897）：第1版（2011年9月）の要旨、そして直した第4版（2012年7月）の要旨・はじめに・結論（英語）', 'https://arxiv.org/abs/1109.4897', 20,
          'Compare the two abstracts. What number changed, and how does the 2012 version describe the result? What did the team say in 2011 about how others should treat the anomaly?', '2つの要旨をくらべる。どの数字が変わり、2012年の版は結果をどう書いているか。2011年に、チームはこの異常をほかの人がどうあつかうべきだと言ったか。'),
        src('CERN, "OPERA experiment reports anomaly in flight time of neutrinos from CERN to Gran Sasso" (press release, 23 September 2011, with the update of 8 June 2012)', 'CERN「OPERA 実験が、CERN からグラン・サッソへのニュートリノの飛ぶ時間の異常を報告」（2011年9月23日の発表と2012年6月8日の追記）（英語）', 'https://home.cern/opera-experiment-reports-anomaly-in-flight-time-of-neutrinos-from-cern-to-gran-sasso/', 8,
          'What did CERN ask other physicists to do in 2011? What did the four experiments find in 2012?', '2011年、CERN はほかの物理学者に何をするようたのんだか。2012年、4つの実験は何を見つけたか。'),
        tb('phy', '1.1', 'Physics: An Introduction', '1-1-physics-an-introduction', 27, 'What is the difference between a model, a theory and a law in science? Why can a law still be tested?', '科学のモデル・理論・法則のちがいは何か。法則でも、まだためすことができるのはなぜか。'),
        tb('phy', '1.4', 'Approximation', '1-4-approximation', 9, 'How can a quick order-of-magnitude estimate warn you that a result is probably wrong?', 'ざっとしたけたの見積もりは、結果がたぶんまちがっていることを、どう知らせてくれるか。'),
        tb('ast', '1.3', 'The Laws of Nature', '1-3-the-laws-of-nature', 3, 'Why do scientists assume that the same laws of nature apply everywhere?', '科学者は、なぜ同じ自然の法則がどこでもなり立つと考えるのか。'),
        qp('phy', 1, 'conceptual-questions', 15)),
      px: [['The OPERA team found neutrinos arriving about 60 billionths of a second early over 730 km. Why did they not simply announce that Einstein was wrong?', 'The result contradicted a huge body of evidence, so a hidden error was more likely; they asked others to help find it.', 'Extraordinary claims need extraordinary evidence.'],
        ['What does it mean that the corrected result was "compatible with the speed of light"?', 'The measured difference was smaller than its uncertainty, so it was consistent with no difference at all.', 'A result is judged together with its error bars.'],
        ['Other experiments (ICARUS, Borexino, LVD) measured the same thing. Why was this important?', 'Independent measurements with different equipment could confirm or rule out the anomaly; they found no faster-than-light effect.', 'Replication settles what one team cannot.'],
        ['A loose cable caused the error. Name two habits that help catch such problems.', 'Checking every instrument independently, and measuring the same thing in a different way (for example, a different timing system).', 'Cross-checks find errors that one method hides.'],
        ['How should a newspaper have reported the 2011 result?', 'As a surprising measurement that the team itself doubted and was asking others to check, not as "Einstein proved wrong".', 'Reporting uncertainty honestly protects public trust.'],
        ['Is it bad for science that a famous team made an error? Explain.', 'No: the error was found by open checking, which shows the system working; hiding it would have been bad.', 'Science is trustworthy because it corrects errors, not because it never makes them.']],
      pxj: [['OPERA のチームは、730km で、ニュートリノが約600億分の1秒早く着くのを見つけた。アインシュタインがまちがっていたと、すぐに発表しなかったのはなぜか。', 'その結果は、とても多くの証拠にさからっていたので、かくれた誤りのほうがありそうだった。チームは、ほかの人に見つけるのを手伝ってもらった。', 'とんでもない主張には、とびきり強い証拠が要る。'],
        ['直した結果が「光の速さと合う」とはどういう意味か。', '測ったちがいが、その不確かさより小さかった。だから、まったくちがいがないこととも合う。', '結果は、誤差の幅といっしょに判断する。'],
        ['ほかの実験（ICARUS・Borexino・LVD）も同じものを測った。それが大事だったのはなぜか。', 'ちがう道具でのべつべつの測定で、異常をたしかめるか否定できた。光より速い効果は見つからなかった。', '追試が、1つのチームではできないことを決着させる。'],
        ['ゆるんだケーブルが誤りの原因だった。こうした問題をつかまえる習慣を2つあげる。', 'すべての装置をべつべつに点検する。同じものをちがう方法（たとえばべつの時計のしくみ）で測る。', 'たがいのたしかめで、1つの方法ではかくれる誤りが見つかる。'],
        ['新聞は、2011年の結果をどう伝えるべきだったか。', '「アインシュタインがまちがっていた」ではなく、チーム自身がうたがい、ほかの人にたしかめをたのんでいる、おどろきの測定として。', '不確かさを正直に伝えることが、社会の信頼を守る。'],
        ['有名なチームがまちがえたのは、科学にとって悪いことか。説明する。', '悪くない。まちがいは開かれたたしかめで見つかった。それはしくみがはたらいている証拠。かくしていたら悪かった。', '科学が信頼できるのは、まちがえないからではなく、まちがいを直すから。']],
      x: [['The corrected OPERA paper reports the neutrino speed difference as (2.7 ± 3.1 (stat.) +3.4/−3.3 (sys.)) × 10⁻⁶ of the speed of light. How should this be read?', 'The difference is smaller than its uncertainty, so the result is consistent with neutrinos moving at the speed of light.', ['Neutrinos are proven to be faster than light.', 'Neutrinos are proven to be slower than light.', 'The measurement has no uncertainty.'], 'When the uncertainty is larger than the measured difference, the data cannot show any difference.']],
      xj: [['直した OPERA の論文は、ニュートリノの速さのちがいを、光の速さの (2.7 ± 3.1（統計）+3.4/−3.3（系統）) × 10⁻⁶ と書いている。どう読むべきか。', 'ちがいがその不確かさより小さいので、ニュートリノが光の速さで動くことと合っている。', ['ニュートリノは光より速いと証明された。', 'ニュートリノは光よりおそいと証明された。', 'この測定には不確かさがない。'], '不確かさが測ったちがいより大きいとき、データはちがいがあると示せない。']]
    },
    lsc3: {
      ...RD(src('Charles Sanders Peirce, "The Doctrine of Chances", Popular Science Monthly 12 (March 1878)', 'チャールズ・サンダース・パース「確率の理論」『Popular Science Monthly』12巻（1878年3月）（英語）', PSM + 'March_1878/Illustrations_of_the_Logic_of_Science_III', 45,
          'Peirce says probability is about the long run of many cases, not about one single case. Explain this with his own example of drawing cards, in your own words.', 'パースは、確率は1つの場合ではなく、たくさんの場合の長い目での話だと言う。彼のカードを引く例を使って、自分のことばで説明する。'),
        src('IPCC, Guidance Note for Lead Authors of the IPCC Fifth Assessment Report on Consistent Treatment of Uncertainties (2010)', 'IPCC『第5次評価報告書の執筆者のための、不確かさの一貫したあつかいの手引き』（2010）（英語）', 'https://www.ipcc.ch/site/assets/uploads/2017/08/AR5_Uncertainty_Guidance_Note.pdf', 23,
          'What do "likely", "very likely" and "virtually certain" mean as numbers? How does "confidence" differ from "likelihood"?', '「可能性が高い」「可能性がとても高い」「ほぼ確実」は、数でいうとどういう意味か。「確信度」は「可能性」とどうちがうか。'),
        tb('sta', '8.3', 'A Population Proportion', '8-3-a-population-proportion', 24, 'How is a confidence interval for a proportion built? What does "95% confidence" mean?', '割合の信頼区間はどう作るか。「95%の信頼」とはどういう意味か。'),
        tb('ast', '1.2', 'The Nature of Science', '1-2-the-nature-of-science', 7, 'Why does the section say scientific ideas are never proved in the way mathematics is?', 'この節は、なぜ科学の考えは数学のようには証明されないと言うのか。'),
        qp('sta', 8, 'practice', 30)),
      px: [['A forecast says 30% chance of rain on ten different days. How many rainy days would you expect if the forecaster is good?', 'About three.', 'A probability is checked over many cases, not by one day.'],
        ['Explain the difference between "uncertain" and "unknown" with an example.', 'Uncertain: a medicine helps about 2 in 3 patients, so we know the chance; unknown: a new drug never tested, so we have no estimate.', 'Uncertainty can be measured; ignorance cannot.'],
        ['The IPCC says something is "very likely" (90–100%). Why is this more useful than saying "maybe" or "proved"?', 'It gives a clear, comparable strength of evidence, so readers can weigh decisions.', 'Calibrated words communicate uncertainty precisely.'],
        ['A survey finds 52% support with a margin of error of ±4 points. Can we say that a majority supports the plan?', 'No: the true value could be between 48% and 56%, so it may be below half.', 'Look at the whole interval, not only the middle number.'],
        ['Why do careful scientists rarely say "proved"? Which ideas are so well supported that doubt is no longer reasonable?', 'New evidence could always change a conclusion; ideas like the Earth orbiting the Sun or germs causing infections have overwhelming support.', 'Strength of evidence comes in degrees.'],
        ['Write a sentence a doctor could say to explain a 1-in-50 risk of a side effect in a clear, honest way.', 'For example: "If 50 people like you take this medicine, about one will have this side effect, and 49 will not."', 'Natural frequencies are easier to understand than percentages.']],
      pxj: [['予報が、べつべつの10日に「雨の確率30%」と言った。予報する人が上手なら、雨の日は何日くらいと思えばよいか。', 'およそ3日。', '確率は、1日ではなく、たくさんの場合でたしかめる。'],
        ['「不確か」と「わからない」のちがいを、例で説明する。', '不確か：薬が患者のおよそ3人に2人に効く。確率はわかっている。わからない：一度もためしたことのない新しい薬。見つもりがない。', '不確かさは測れるが、知らないことは測れない。'],
        ['IPCC は、あることを「可能性がとても高い」（90〜100%）と言う。「たぶん」や「証明された」と言うより役に立つのはなぜか。', '証拠の強さが、はっきりくらべられる形でわかるので、読む人が判断をはかれる。', 'ととのえたことばが、不確かさを正確に伝える。'],
        ['調査で、支持が52%、誤差の幅±4ポイントだった。過半数が計画を支持していると言えるか。', '言えない。本当の値は48%から56%のあいだかもしれず、半分より下のこともある。', '真ん中の数だけでなく、幅全体を見る。'],
        ['注意深い科学者が、めったに「証明された」と言わないのはなぜか。うたがうのがもう筋が通らないほど強く支えられた考えはどれか。', '新しい証拠で、結論が変わることがいつもありうるから。地球が太陽をまわること、病原体が感染を起こすことなどは、圧倒的に支えられている。', '証拠の強さには、程度がある。'],
        ['副作用の危険が50人に1人であることを、医者がわかりやすく正直に伝える文を書く。', 'たとえば「あなたのような人50人がこの薬を飲むと、およそ1人にこの副作用が出て、49人には出ません」。', '人数で言うほうが、パーセントよりわかりやすい。']],
      x: [['An IPCC report says that an outcome is "likely". According to the IPCC\'s guidance on uncertainty, what does "likely" mean?', 'A probability of 66–100%', ['Certain, 100%', 'About 50%, as likely as not', 'Less than 33%'], 'The IPCC uses calibrated terms: "likely" means 66–100%, "very likely" 90–100%.'],
        ['Two small studies of a new drug find effects of +5% and −1%, each with a margin of error of ±4 points. What is the best summary?', 'The evidence is still uncertain; larger studies are needed before a firm conclusion.', ['The drug clearly works.', 'The drug clearly does harm.', 'The studies cancel out, so the drug has exactly zero effect.'], 'Both intervals include zero and overlap; the honest answer is that we do not know yet.']],
      xj: [['IPCC の報告書が、ある結果を「可能性が高い」と書いている。IPCC の不確かさの手引きによると、「可能性が高い」とはどういう意味か。', '確率66〜100%', ['確実、100%', 'およそ50%、五分五分', '33%より小さい'], 'IPCC はととのえたことばを使う。「可能性が高い」は66〜100%、「可能性がとても高い」は90〜100%。'],
        ['新しい薬の2つの小さな研究が、+5%と−1%の効果を見つけた。どちらも誤差の幅は±4ポイント。いちばんよいまとめは？', '証拠はまだ不確か。はっきりした結論の前に、もっと大きな研究が要る。', ['薬ははっきり効く。', '薬ははっきり害がある。', '2つの研究が打ち消し合うので、薬の効果はちょうどゼロ。'], 'どちらの幅もゼロをふくみ、重なっている。正直な答えは「まだわからない」。']]
    }
  };
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }; });
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  TW_EDF(ID, ED, map);
  TW_EDX(ID, ED, pick('x'), pick('xj'));
  TW_EDS(ID, ED, { finN: 30 });
})();

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('sci101', '2027-02', {
  "lsc1": { q: {
    1: "It is too short and too simple, so a scientist could not write a long enough report about it afterward.",
    4: "\"Plants grow better for kind people than for rude people, because plants can sense how humans feel toward them.\""
  }, x: {
    0: "They used fertilizer on only half of the plants, so the test is too small to tell anything about plant height at all",
    1: "Ask the plants how they feel each day, and record which ones seem happiest, since happy plants are the ones that grow better.",
    2: "The bicycle must have left by itself, because there is no proof that anyone came in, and science only accepts what has been seen directly."
  } },
  "lsc2": { q: {
    0: "Reviewing your own work again to check it for spelling mistakes",
    2: "Nothing changed, because scientists decided the failures were bad luck.",
    4: "It replaces peer review, so studies can be published faster without anyone else checking the methods first."
  }, x: {
    0: "Psychology is not a science, so its findings should not be tested again by anyone",
    1: "Only the discoverer can check a discovery, since other people do not have the same skill or the same instruments."
  } },
  "lsc3": { q: {
    1: "\"Who said it, and how famous are they?\"",
    3: "Yes, the forecast was simply wrong, because 20 percent means it was not supposed to rain at all today",
    4: "Science only deals in proof, so every idea in science is either completely proven or false."
  }, x: {
    0: "Doctors should always promise results, so a treatment that might not work is not worth trying at all"
  } },
  "lsc4": { q: {
    0: "To save money on food and space during the long voyage",
    1: "A cup of cider every day with meals",
    2: "Lind's test was wrong, and citrus fruit never really helped sailors.",
    3: "Ask the students which vitamin drink tastes best, and give that one to everyone, since students will drink more of it",
    4: "The navy paid for it, so the results were printed in many newspapers and everyone trusted them."
  }, x: {
    0: "Hospitals never change their methods, so the study must have been wrong about how well hand-washing works",
    1: "His trial must have been unfair, because a good scientist would always know the cause of what he found."
  } },
  "lsc5": { q: {
    0: "A second small Sun shining behind the planet",
    1: "They proved the Moon is flat, so the old maps of the sky were all wrong.",
    4: "He forgot what he saw on the first night, so he had to look again and again in order to draw it."
  }, x: {
    0: "Cameras are always wrong in deep water, so the old belief is still correct"
  } },
  "lsc6": { q: {
    2: "They all became sick first, which showed the beer was the cause.",
    3: "Blame the hot weather, since hot days at summer festivals often make many people feel sick",
    4: "She never drank any water at all, which proved that the bad air had traveled far."
  }, x: {
    0: "What color the building is painted and how old it is, since old paint and dark colors are known to cause headaches in students of every age",
    1: "It had nothing to do with the pump at all; her death showed that the bad air could travel all the way from Soho to a distant neighborhood."
  } },
  "lsc7": { q: {
    0: "A broken glass dish with mold growing on it",
    2: "Preparation is not needed, because lucky people always find things.",
    3: "Assume it was magic or a mistake, and throw the dough away to start again",
    4: "He kept it secret for the rest of his life, so no one else was ever able to study it at all."
  }, x: {
    0: "The second student is simply luckier, and luck is the only thing that ever decides who makes discoveries",
    1: "Fleming's discovery was not important at all, because Florey and Chain later found penicillin entirely on their own."
  } },
  "lsc8": { q: {
    0: "There was no link at all between storks and births.",
    2: "Numbers never lie, so a link in the data always shows a real cause.",
    3: "The color of the library books, which makes some people nervous",
    4: "Count more storks in more countries, so the total number becomes large enough to trust."
  }, x: {
    0: "Books are heavy, so children who carry more books around get stronger and can sit and study for longer hours each day",
    1: "The study was very large, with many thousands of people, so its result cannot be wrong."
  } },
  "lsc9": { q: {
    1: "It asked only children, who could not vote and did not read the magazine at all.",
    3: "The survey is too short, so students cannot explain their full feelings about the food.",
    4: "He guessed randomly and was lucky, since a smaller sample is always less accurate."
  }, x: {
    0: "How many votes were there, since 500,000 votes is surely enough?",
    1: "Education never affects opinions, so the poll can only miss if the weighting by age and sex was calculated incorrectly by the team."
  } },
  "lsc10": { q: {
    1: "A large dust storm on Mars hit it just as it arrived.",
    3: "The oven is broken, because 350 degrees is a normal baking temperature everywhere in the world",
    4: "Errors never happen with good modern tools, so the number is simply exact as written."
  }, x: {
    1: "Using a faster computer to process all of the data, so that mistakes in the numbers simply cannot happen"
  } },
  "lsc11": { q: {
    0: "They were three different planets passing near the Earth.",
    2: "It proved comets move randomly, so they could never be predicted.",
    4: "It showed that comets move at random, so Newton's laws do not apply to them."
  }, x: {
    0: "As proven, because the economist is famous and has explained every past crash so well and in such detail"
  } },
  "lsc12": { q: {
    0: "Both clinics had almost no deaths, so there was nothing much to compare.",
    2: "Chlorine was too expensive for most hospitals to buy at the time.",
    3: "Blame the patients for not washing well, and ask them to keep their own rooms much cleaner from now on",
    4: "One clinic had almost no patients at all, so its numbers were too small to matter for anything much."
  }, x: {
    0: "Hide the evidence until the teachers are ready to hear it, so that nobody becomes upset or angry about it at all",
    1: "Changing clothes was only a matter of fashion in those days, but patients felt calmer and safer when their doctor looked clean and neat, so they recovered faster."
  } },
  "lsc13": { q: {
    0: "Bacteria passed between people at meals",
    1: "By accident at dinner, when he mixed up two glasses of water on the table",
    2: "Ulcers cannot be cured, so doctors should simply stop trying.",
    3: "Throw the printer away and buy a new one right away, since the cheap paper has probably ruined it already",
    4: "He did not get sick at all, so the experiment showed nothing useful to anyone."
  }, x: {
    0: "Experts will never change their minds, however many new studies agree with it",
    1: "Because one case is always enough proof in medicine, so the only problem was that he did not publish his result quickly enough for others to read."
  } },
  "lsc14": { q: {
    1: "They kept the result secret until they were sure that it was right.",
    2: "A new law of physics that lets light slow down underground",
    3: "Change the numbers to match the law, since well-tested laws are never wrong and your data must have a mistake somewhere",
    4: "Because scientists dislike surprises and want results to stay the same as the ones they already know."
  }, x: {
    0: "Buy many to be safe, since a company would never make such a claim if it were not true, and the price may rise",
    1: "The measurement has no uncertainty at all, so the numbers clearly show that neutrinos move faster than the speed of light."
  } }
}, {
  "lsc1": { q: {
    0: "土や水や鉢の大きさなど、ためせることすべてを一度に"
  }, x: {
    0: "肥料を半分の植物にしか使わなかったので、テストが小さすぎて、高さについては何も言えない",
    1: "植物に毎日どう感じるかたずね、いちばん幸せそうなものを記録する。幸せな植物ほどよく育つはずだから。",
    2: "だれかが入ったところをだれも見ていないので、自転車がひとりで出ていったと考える。科学は直接見たことしか認めないから。"
  } },
  "lsc2": { q: {
    0: "同じ論文を2つの学術誌に出して、多くの人に読んでもらうこと",
    2: "科学者たちは失敗をただの運の悪さと考え、何も変えなかった。",
    4: "ほかの人の審査がいらなくなり、方法を確かめなくても研究を早く出せるから。"
  }, x: {
    0: "心理学は科学ではないので、くり返して確かめる意味もない",
    1: "有名な科学者の言うことは、自分で確かめなくてもいつも信じるべきだということ。"
  } },
  "lsc3": { q: {
    1: "「それは完全に証明されたか、それともまだされていないか？」",
    3: "そう、予報はまちがいだった。雨の確率20%というのは、今日は雨がまったく降らないという意味だったから",
    4: "科学はすべてを完全に証明するので、科学の考えは正しいかまちがいかのどちらかしかない。"
  }, x: {
    0: "確率は何も知らないのと同じなので、約束できない治療はためす意味がない"
  } },
  "lsc4": { q: {
    0: "長い航海のあいだ、食費と場所を節約するため",
    1: "毎日、食事のときに酢を少しずつ",
    2: "海軍は結果を聞いた次の日に、すぐに全部の船でやり方を変えた。",
    3: "どの飲料がいちばんおいしいか生徒に聞き、それを全員に飲ませてようすを見る",
    4: "海軍がお金を出したので、結果がたくさんの新聞にのり、みなが信じたから。"
  }, x: {
    0: "証拠はそれほど大事ではない。病院は昔からのやり方のほうを信じ続けるべきだ",
    1: "かんきつは本当は効かず、船員が治ったのは、たまたま船のしめった空気からはなれて、かわいた所に移ったからだった。"
  } },
  "lsc5": { q: {
    0: "木星のうしろに光る2つめの太陽",
    1: "月が平らだと証明し、昔の星の地図がまちがいだと分かったから。",
    4: "最初の夜に見たものを忘れてしまい、絵にかくために何度も何度も見直したから。"
  }, x: {
    0: "深い海ではカメラはいつもまちがうので、昔からの考えのほうがやはり正しい",
    1: "昔の星図にのっていないので、新しい星だと決め、すぐに名前をつけて発表する。"
  } },
  "lsc6": { q: {
    0: "汚れた井戸の水",
    2: "全員が最初に病気になり、ビールが原因だと分かったから。",
    3: "お祭りの日の暑さのせいにする。暑い日には、食べたものに関係なく、多くの人がよく体調をくずすから",
    4: "水を一度も飲まなかったので、悪い空気が遠くまで来たと分かったから。"
  }, x: {
    0: "生徒がその先生を好きかどうか。好きでなければストレスで頭痛になるから",
    1: "ポンプとはまったく関係がなかった。彼女の死は、悪い空気がソーホーから遠いハムステッドの町まで、ずっと流れていけることを示していた。"
  } },
  "lsc7": { q: {
    0: "われたガラスの皿と、そこからこぼれた赤い薬",
    3: "ただのまちがいだと考え、その生地をすてて、もう一度作り直す",
    4: "フレミングが一生その発見を秘密にして、だれにも何も話さなかったから。"
  }, x: {
    0: "2人目の方が生まれつき運がよく、科学の発見はいつも、その人がどれだけ運がよいかだけでほとんど決まってしまうから",
    1: "フレミングの発見は大事ではなく、ペニシリンはフローリーたちが自分で見つけた。"
  } },
  "lsc8": { q: {
    4: "もっと多くの国でコウノトリを数え、合計を信じられるほど十分に大きくする。"
  }, x: {
    0: "本は重いので、たくさんの本を運ぶ子どもは体が強くなり、毎日そのぶん長い時間すわって勉強できる",
    1: "研究がとても大きく、何千人もの人を調べたので、結果はけっしてまちがえようがない。"
  } },
  "lsc9": { q: {
    1: "投票できない子どもたちだけに、雑誌のうしろのページの中でたずねたから。",
    3: "調査の問いが短すぎて、学生が学食の食べ物への気持ちを全部はくわしく書けない",
    4: "でたらめに当てて運がよかっただけ。標本は小さいほど、いつも不正確だから。"
  }, x: {
    0: "何票あったか？50万票も集まれば、それだけでもう十分に信じられるから",
    1: "学歴は人の考えにけっして影響しないので、外れるのは、年齢と性別の重みづけの計算をチームがまちがえたときだけである。"
  } },
  "lsc10": { q: {
    1: "火星に着いたちょうどそのとき、大きな砂の嵐にあった。",
    2: "宇宙では地球の単位は関係ないので、チームどうしで数だけそろえればよい。",
    3: "オーブンがこわれている。350度は世界のどこの国でも、ふつうの焼く温度だから",
    4: "誤差を書くのはただのかざりで、数をていねいに、くわしく見せるためにすぎない。"
  }, x: {
    0: "メモを無視して、その子にいつもあたえている量をあたえる",
    1: "表の数字の小数のけたをふやし、もっと細かく正確な数にしてから、そのままわたす"
  } },
  "lsc11": { q: {
    0: "3つのちがう惑星が、それぞれ地球の近くを通った。",
    2: "彗星の研究がこれで全部終わり、もう何も調べることがなくなったから。",
    4: "彗星がでたらめに動くと示し、法則が彗星には使えないと分かったから。"
  }, x: {
    0: "過去の暴落をすべてみごとに説明できるので、その理論は確かに正しい"
  } },
  "lsc12": { q: {
    3: "患者が体をよく洗わないせいにして、これからは自分の部屋をもっときれいにするようにたのむ",
    4: "2つの診療所はちがう国にあり、気候や食べ物や水が大きくちがったから。"
  }, x: {
    0: "先生たちが受け入れる気持ちになるまで、集めた証拠はだれにも見せずにかくしておく",
    1: "服をかえるのはそのころのおしゃれの問題で、医者がきれいでさっぱりして見えると、患者が安心して落ち着き、そのぶん少し早く治っただけだった。"
  } },
  "lsc13": { q: {
    0: "食事のときにほかの人からうつる、ふつうの細菌",
    1: "夕食中に、うっかりテーブルの水のコップをとりちがえて",
    2: "かいようは薬では治らないので、医者はもうあきらめるべきだ。",
    3: "安い紙でもうこわれてしまったにちがいないので、プリンターをすてて新しいものを買う",
    4: "マーシャルがまったく病気にならず、その実験からは何も役に立つことが分からなかったから。"
  }, x: {
    1: "自分の体での実験はいつもうそになるので、どんな結果が出ても信じてはいけないし、あとからほかの大きな研究で確かめる意味も、そもそもまったくないから。"
  } },
  "lsc14": { q: {
    1: "まちがいがないか自分たちで分かるまで、結果をかくした。",
    2: "ジュネーブの上を通った、スイスの大きな雷の嵐",
    3: "よく確かめられた法則はけっしてまちがわないので、だれにも見せずに、法則に合うように数を変える",
    4: "おどろく結果はいつもうそなので、ていねいに確かめる前に、すぐにすててしまうべきだから。"
  }, x: {
    0: "うそならこんなことは言わないはずなので、値上がりする前に、念のためにたくさん買っておく",
    1: "この測定には不確かさがまったくないので、ニュートリノは光より速く動くと、はっきり言える。"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('sci101', '2027-02', {
  "lsc1": {"now":["You notice your plant grows faster by the window and wonder whether light or warmth causes it.","A testable guess and a fair comparison are still the core of science, whether in a lab or on a windowsill."],"nowj":["窓のそばの植物がよく育つことに気づき、光か温かさのどちらが原因か考える。","試せる予想と公平なくらべが、実験室でも窓べでも、今も科学の中心。"]},
  "lsc4": {"now":["A new medicine is tested by comparing patients who get it with those who do not.","Lind compared groups of sailors to find what cured scurvy. Controlled trials still decide which treatments work."],"nowj":["新しい薬は、飲んだ患者と飲まない患者をくらべて試される。","リンドは船乗りのグループをくらべて、壊血病を治すものを見つけた。対照のある試験が今もどの治療が効くかを決める。"]},
  "lsc5": {"now":["New space telescope images surprise astronomers and change old theories.","Galileo showed that better tools reveal evidence that can overturn ideas. Science still advances when we look more closely."],"nowj":["宇宙望遠鏡の新しい画像が天文学者をおどろかせ、古い理論を変える。","ガリレオは、よりよい道具が考えをくつがえす証拠を見せると示した。科学は今も、よく見ることで進む。"]},
  "lsc6": {"now":["Health officials map COVID cases to find where an outbreak started.","Snow mapped cholera deaths to find the pump. Mapping cases is still a basic tool of public health."],"nowj":["保健の担当者が、コロナの患者を地図にして、広がりの始まりをさがす。","スノーはコレラの死者を地図にして井戸を見つけた。患者の地図は、今も公衆衛生の基本の道具。"]},
  "lsc7": {"now":["A researcher notices an odd result and follows it instead of throwing the sample away.","Fleming's chance finding became penicillin because he looked closer. Curiosity about surprises still drives discoveries."],"nowj":["研究者がおかしな結果に気づき、試料を捨てずに追いかける。","フレミングの偶然の発見は、よく見たからペニシリンになった。おどろきへの好奇心が今も発見を動かす。"]},
  "lsc8": {"now":["A chart shows countries that eat more chocolate win more Nobel Prizes.","Like storks and babies, two numbers can move together without one causing the other. That warning still applies."],"nowj":["チョコレートをよく食べる国ほどノーベル賞が多いというグラフ。","コウノトリと赤ちゃんと同じく、2つの数は一方が原因でなくても一緒に動きうる。その警告は今も当てはまる。"]},
  "lsc9": {"now":["An online poll with a million votes predicts a winner who then loses.","Size does not fix a biased sample, as the 1936 poll showed. Who answers still matters more than how many."],"nowj":["100万票のネット投票が勝者を予想したが、その人は負ける。","1936年の調査が示したように、数が多くても偏ったサンプルは直らない。何人かより、だれが答えるかが今も大事。"]},
  "lsc10": {"now":["A recipe from another country uses cups, and your dish fails because you used grams.","The Mars probe was lost to a unit mix-up. Checking units is still a simple way to avoid costly mistakes."],"nowj":["外国のレシピはカップで書かれ、グラムで作ったら失敗する。","火星の探査機は単位の取りちがえで失われた。単位を確かめることは、今も高くつくまちがいを防ぐ簡単な方法。"]},
  "lsc11": {"now":["Astronomers predict the exact date of a future eclipse decades ahead.","Halley used laws of motion to predict a comet's return. Successful predictions are still a strong test of a theory."],"nowj":["天文学者は何十年も先の日食の日を正確に予想する。","ハレーは運動の法則で彗星の再来を予言した。予想が当たることは、今も理論の強い試し。"]},
  "lsc2": {"now":["A surprising study makes headlines, but other labs cannot repeat its result.","Peer review and replication catch errors, as they always have. A result counts more once others find it too."],"nowj":["おどろきの研究がニュースになるが、ほかの研究室は同じ結果を出せない。","査読と再現は、昔からまちがいを見つけてきた。結果は、ほかの人も見つけてはじめて重くなる。"]},
  "lsc12": {"now":["Hospitals remind staff and visitors to clean their hands before touching patients.","Semmelweis saw that handwashing saved lives, though doctors rejected him. Hand hygiene is still a key infection rule."],"nowj":["病院は職員や面会の人に、患者にふれる前に手をきれいにするよう呼びかける。","ゼンメルワイスは手洗いが命を救うと見たが、医者たちは受け入れなかった。手の衛生は今も感染を防ぐ大事なきまり。"]},
  "lsc13": {"now":["A doctor treats your stomach ulcer with antibiotics instead of telling you to avoid stress.","Marshall and Warren proved bacteria cause most ulcers. Evidence can still overturn what everyone believes."],"nowj":["医者が、胃かいようをストレスのせいにせず、抗生物質で治す。","マーシャルとウォレンは、多くのかいようが細菌で起こると証明した。証拠は今も、みんなの思いこみをくつがえしうる。"]},
  "lsc14": {"now":["A company announces a breakthrough battery, but experts ask to see independent tests.","The faster-than-light result came from a loose cable. Extraordinary claims still need extraordinary checking."],"nowj":["会社が画期的な電池を発表するが、専門家は独立した試験を見せてほしいと言う。","光より速い結果は、ゆるんだケーブルが原因だった。とんでもない主張には、今もとびきりの確かめが要る。"]},
  "lsc3": {"now":["A weather app says 70 percent chance of rain, and you decide whether to carry an umbrella.","Science speaks in degrees of evidence, not certainty. Using probabilities still helps us make everyday decisions."],"nowj":["天気アプリが雨の確率70％と言い、かさを持つか決める。","科学は確かさではなく、証拠の強さで語る。確率を使うことは、今も毎日の決定を助ける。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('sci101', '2027-02', {
  "lsc1": {"1":["A classmate proposes that plants grow faster when they feel happy. Why is this a poor hypothesis?","We cannot measure a plant’s happiness, so it cannot be tested.",["Plants are always happy.","It is too short and too simple, so a scientist could not write a long enough report about it afterward.","Scientists do not study plants."],"A hypothesis must be testable; we have no way to measure a plant’s happiness."],"2":["Your experiment shows that music does not help plants grow, so your hypothesis is rejected. What is true of this result in science?","It is also useful.",["It is a waste of time.","It means the scientist failed.","It must be hidden."],"A rejected hypothesis removes a wrong answer and points the search in a better direction."]},
  "lsc4": {"0":["Imagine testing a new sports drink on three groups of runners. Why should all groups train in the same place with the same food, as Lind did?","So the groups were alike except for one thing",["To save money on food and space during the long voyage","Because the ship was small","So they could become friends"],"Keeping the place and basic food the same made the six groups alike in everything except the added treatment."],"4":["A small school tests three study methods on different classes at the same time. Why can a small test like Lind's still be useful?","It compared several treatments fairly at the same time, so the difference stood out.",["Small tests are always correct.","He tested only one sailor.","The navy paid for it, so the results were printed in many newspapers and everyone trusted them."],"Fair comparison matters more than size alone. Side by side, the citrus group’s fast recovery was clear."]},
  "lsc6": {"4":["Suppose one cholera victim lived far from Broad Street but had its pump water brought to her. Why would she be important evidence?","She was outside the area of \"bad air\" but still died, which pointed to the water.",["She lived next to the pump.","She never drank any water at all, which proved that the bad air had traveled far.","She worked at the brewery."],"If bad air caused cholera, someone far away should be safe. Her death after drinking that water supported Snow’s idea."]}
}, {
  "lsc1": {"1":["同級生が、植物は幸せだと速く育つという仮説を出す。これがよくない仮説なのはなぜ？","植物の幸せは測れず、確かめられないから。",["植物はいつも幸せだから。","短すぎるから。","科学者は植物を研究しないから。"],"仮説は確かめられなければならない。植物の幸せを測る方法はない。"],"2":["実験で、音楽は植物の成長を助けないとわかり、仮説が否定された。科学で、この結果について正しいのは？","それも役に立つ。",["時間のむだ。","科学者が失敗したということ。","かくさなければならない。"],"否定された仮説は、まちがった答えを1つ消し、さがす方向をよりよくする。"]},
  "lsc4": {"0":["新しいスポーツドリンクを3つのランナーのグループで試すとする。リンドのように、全グループを同じ場所・同じ食事で練習させるべきなのはなぜ？","グループを1つのこと以外はそろえるため",["長い航海のあいだ、食費と場所を節約するため","船がせまかったから","友だちになれるように"],"場所と基本の食事を同じにすると、6組は足したもの以外はそろう。"],"4":["小さな学校が、3つの勉強法を別々のクラスで同時に試す。リンドのような小さな試験でも役立つのはなぜ？","いくつもの治療を同時に公平にくらべたので、ちがいがはっきりしたから。",["小さな実験はいつも正しいから。","船乗り1人だけをためしたから。","海軍がお金を出したので、結果がたくさんの新聞にのり、みなが信じたから。"],"大きさだけより、公平なくらべが大事。ならべてみると、かんきつ類の組の早い回復がはっきりした。"]},
  "lsc6": {"4":["あるコレラの犠牲者が、ブロード街から遠くに住んでいたが、そのポンプの水を運ばせていたとする。彼女が大事な証拠になるのはなぜ？","「悪い空気」の場所の外にいたのに亡くなり、水を指していたから。",["ポンプのとなりに住んでいたから。","水を一度も飲まなかったので、悪い空気が遠くまで来たと分かったから。","ビール工場で働いていたから。"],"悪い空気が原因なら、遠くの人は安全なはず。その水を飲んで亡くなったことは、スノウの考えを支えた。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('sci101', '2027-02', {"lsc14":{"0":["A team times particles sent 730 kilometers through the ground and finds they seem to arrive about sixty billionths of a second sooner than light would. If this were true, which well-tested idea would it break?","That nothing travels faster than light",["That light is the same color everywhere","That heavy things always fall faster than light things when there is no air around them","That rock blocks every particle"],"Arriving before light would break Einstein's rule that nothing travels faster than light, so the claim needed very strong checking."],"1":["A lab gets a shocking result that would overturn a famous law of physics. Which response best fits how science checks a result?","Share the data and ask others to help find a mistake.",["Keep it secret until the team is completely sure that it is right.","Announce a revolution right away.","Delete the data to avoid confusion."],"The 2011 neutrino team shared its data and invited checks; that is how the error in the measurement was later found."]}}, {"lsc14":{"0":["チームが、地面の中を730キロ送った粒の時間をはかると、光より約600億分の1秒早く着いたように見えた。これが本当なら、よく確かめられたどの考えがくずれる？","光より速く進むものはない、という考え",["光はどこでも同じ色だ、という考え","空気のない所では、重いものはいつも軽いものより速く落ちる、という考え","岩はどんな粒も止める、という考え"],"光より早く着くなら、何も光より速くは進まないというアインシュタインの決まりがくずれる。だから、とても強い確かめが要った。"],"1":["ある研究室が、有名な物理の法則をくつがえすような、おどろく結果を得た。科学が結果を確かめるやり方にいちばん合うのは？","データを公開し、ほかの人にまちがい探しをたのむ。",["まちがいがないとすっかり分かるまで、チームの中だけで結果をかくしておく。","すぐに革命だと発表する。","混乱しないようデータを消す。"],"2011年のニュートリノのチームはデータを公開して確かめをたのんだ。そうして、のちに測定のまちがいが見つかった。"]}});
