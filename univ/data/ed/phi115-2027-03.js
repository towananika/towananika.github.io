/* PHI 115 正義論入門 2027年3月版（2026-12-12、授業の物差し「全科目を95%に」の3月版の5つめ。BIO 110 と同じ形）。
   1月版・2月版がなかった科目なので、なぜ・問い・初見・書く課題と講の課題・期末30を1つの版で入れる。
   12月版から変えるもの（学習目標・合格線・本文は同じ。目標はもう半分が「くらべる・あてはめる」なので言いかえない）：
   ・どの問いにも「なぜ」（w / wj）。各講に2問足して5問（q / qj。1問は「なぜ」、1問は初めて見る場面で使う問い）
   ・期末だけの初見の問いを各講2つ（lju1・lju14 は3つ）＝30（x / xj）。期末は30問
   ・ためしてみよう（tr）と見本の答え（tm）、講ごとの原典（refs）
   ・講の課題：📜 原典（Hume・Bentham・Mill・Smith・Aristotle・Locke・Hobbes・Rousseau・Paine・Herodotus・Kant・論語・Plato・Burke・
     WHO・イスタンブール宣言・Bonnefon ら 2016・オランダ最高裁の Urgenda 判決）と
     📘 教科書（OpenStax の Introduction to Philosophy・Business Ethics・Principles of Microeconomics 3e。CC BY。節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり
     （教科書は約150語/分、今の文書は約130語/分、古い原典は約120語/分、章末の問いは15分）。原典と教科書は英語。 */
(() => {
  const ID = 'phi115', ED = '2027-03', PM = 10;
  const BK = {
    phil: ['Introduction to Philosophy', '『Introduction to Philosophy』', 'introduction-philosophy'],
    be: ['Business Ethics', '『Business Ethics』', 'business-ethics'],
    mic: ['Principles of Microeconomics 3e', '『Principles of Microeconomics 3e』', 'principles-microeconomics-3e']
  };
  const OS = b => 'https://openstax.org/books/' + BK[b][2] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax${BK[b][1]} ${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = { 'review-questions': 'Review Questions', 'assessment-questions': 'Assessment Questions', 'self-check-questions': 'Self-Check Questions',
    'critical-thinking-questions': 'Critical Thinking Questions' };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const qp = (b, ch, kind, m) => [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, RQ[0], 'tb'],
    [`OpenStax${BK[b][1]} 第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const RV = 'review-questions', AQ = 'assessment-questions';
  const BENTHAM = 'https://www.earlymoderntexts.com/assets/pdfs/bentham1780.pdf';
  const D = {
    lju1: {
      w: ['Consequentialism judges an action by its results: it is right if it produces the best outcome.',
        'Guidelines used a lottery when patients were truly equal, because no other feature gave a fair reason to choose.',
        'If one patient can recover and the other will very likely die anyway, giving the ventilator to the first saves a life.'],
      wj: ['結果主義は、行為を結果で判断する。いちばん良い結果を生むなら正しい。',
        '患者が本当に同じときは、選ぶための公平な理由がほかにないので、指針はくじを使った。',
        '1人は回復でき、もう1人はどのみちほぼ助からないなら、前者に使えば命が1つ救われる。'],
      q: [['Why did many guidelines forbid choosing patients by wealth or fame?', 'Those features say nothing about who can be saved and would treat people as unequal in worth', ['Rich people never need ventilators', 'Famous people refuse treatment', 'Hospitals cannot know who is rich'], 'Fair triage uses medical facts, not social status.'],
        ['A flood leaves a town with clean water for 300 people but 500 need it. Which plan follows the triage guidelines in this lecture?', 'Give priority to those whose lives depend on it most, and use a lottery among people with equal need', ['Sell the water to the highest bidders', 'Give it to the mayor’s family first', 'Give it only to people who arrived first'], 'Save the most lives, then use equal chances.']],
      qj: [['多くの指針が、お金や有名さで患者を選ぶことを禁じたのはなぜ？', 'それはだれが救えるかと関係がなく、人の価値に差をつけることになるから', ['お金もちは人工呼吸器がいらないから', '有名な人は治療をことわるから', '病院はだれがお金もちかわからないから'], '公平なトリアージは、社会の地位ではなく医学の事実を使う。'],
        ['洪水で、町に300人分のきれいな水しかないのに、500人が必要としています。この講のトリアージの指針に合う計画は？', '命がいちばんかかっている人を先にし、必要が同じ人のあいだではくじを使う', ['いちばん高く払う人に売る', '町長の家族に先にあげる', '先に来た人にだけあげる'], 'まず命を多く救い、次に同じチャンスを。']],
      x: [['Hume argued that justice matters only when goods are scarce. How does the ventilator case fit his idea?', 'Because there were not enough machines for everyone, rules about who gets one became necessary', ['Ventilators were plentiful, so no rules were needed', 'Justice has nothing to do with scarcity', 'Hume said doctors should decide by wealth'], 'Scarcity is what makes questions of justice urgent.'],
        ['Critics asked whether counting "life-years" is fair. Which group might it count for less?', 'Older patients, who have fewer expected years left', ['Younger patients', 'Doctors', 'Patients who arrived first'], 'Life-years favor the young.'],
        ['Why does the lecture say triage "forces societies to say out loud what they value"?', 'Rules about who is saved first reveal which things a society counts as fair reasons', ['Because doctors must give speeches', 'Because triage is secret', 'Because it is decided by voting on television'], 'A choice rule is a statement of values.']],
      xj: [['ヒュームは、正義が大事になるのはものが足りないときだけだと論じました。人工呼吸器の場面はこの考えにどう合う？', '全員分の機械がなかったので、だれが使うかの決まりが必要になった', ['人工呼吸器はたくさんあったので決まりはいらなかった', '正義は足りなさと関係ない', 'ヒュームは医者がお金で決めるべきだと言った'], '足りなさが、正義の問いを急ぎのものにする。'],
        ['批判する人は、「残りの生存年数」で数えることは公平かとたずねました。その数え方で、低く数えられうるのはどの人たち？', '残りの年数が少ないお年よりの患者', ['若い患者', '医者', '先に来た患者'], '生存年数は若い人に有利。'],
        ['トリアージは「社会に、何を大事にするかを声に出させる」と講が言うのはなぜ？', 'だれを先に救うかの決まりが、社会が何を公平な理由と考えるかを明らかにするから', ['医者が演説しなければならないから', 'トリアージはひみつだから', 'テレビの投票で決めるから'], '選び方の決まりは、価値のあらわれ。']],
      f: { tr: 'Write a four-rule triage policy for a school that has 20 flu vaccines but 60 students who want one. For each rule, name the value it expresses (saving lives, need, equality, desert).',
        trj: '学校にインフルエンザのワクチンが20本しかなく、ほしい生徒が60人いる。4つの決まりからなるトリアージの方針を書く。それぞれの決まりが表す価値（命を救う・必要・平等・功績）を書く。',
        tm: '1. Students with asthma or other conditions that make flu dangerous come first (saving lives). 2. Next, students who live with a baby or an elderly person (need, protecting others). 3. Grades, wealth and popularity do not count (equality of worth). 4. If more students qualify than vaccines remain, choose by lottery (equal chance).',
        tmj: '1. ぜんそくなど、インフルエンザが危ない病気のある生徒を先にする（命を救う）。2. 次に、赤ちゃんやお年よりと暮らす生徒（必要、ほかの人を守る）。3. 成績・お金・人気は数えない（価値の平等）。4. 残りのワクチンより当てはまる生徒が多ければ、くじで選ぶ（同じチャンス）。',
        refs: ['David Hume, An Enquiry Concerning the Principles of Morals (1751), Section III "Of Justice"', 'World Health Organization, "Coronavirus disease (COVID-19): Ethics, resource allocation and priority setting" (2020)', 'Ezekiel J. Emanuel and others, "Fair Allocation of Scarce Medical Resources in the Time of Covid-19", New England Journal of Medicine (2020)'] },
      ...RD(src('World Health Organization, "Coronavirus disease (COVID-19): Ethics, resource allocation and priority setting" (questions and answers, 2020)', '世界保健機関「新型コロナ：倫理・資源の配分・優先順位」（質問と答え、2020年、英語）', 'https://who.int/news-room/questions-and-answers/item/coronavirus-disease-covid-19-ethics-resource-allocation-and-priority-setting', 12,
          'Which ethical principles does WHO name for priority setting? Which of them is consequentialist and which is not?', 'WHO は優先順位を決めるためにどんな倫理の原則をあげるか。どれが結果主義で、どれがちがうか。'),
        src('David Hume, An Enquiry Concerning the Principles of Morals (1751), Section III "Of Justice", Part I', 'デイヴィッド・ヒューム『道徳原理の研究』（1751年）3節「正義について」第1部（英語）', GB(4320), 25,
          'Hume imagines a world of perfect abundance and a shipwreck. What does he say happens to justice in each? Connect it to the ventilator night.', 'ヒュームは、すべてがあまるほどある世界と、難破船を思いえがく。それぞれで正義はどうなると言うか。人工呼吸器の夜と結びつける。'),
        tb('phil', '9.1', 'Requirements of a Normative Moral Theory', '9-1-requirements-of-a-normative-moral-theory', 4, 'What must a moral theory be able to do, according to the section?', '節によると、道徳の理論は何ができなければならないか。'),
        tb('phil', '9.2', 'Consequentialism', '9-2-consequentialism', 20, 'Explain the difference between act and rule consequentialism. Which one fits hospital triage guidelines better?', '行為の結果主義と規則の結果主義のちがいを説明する。病院のトリアージの指針に合うのはどちらか。'),
        tb('be', '9.4', 'Ethical Issues in the Provision of Health Care', '9-4-ethical-issues-in-the-provision-of-health-care', 32, 'Which issue of fairness in health care in the section is closest to the ventilator case? Explain.', '節の、医療の公平さの問題のうち、人工呼吸器の場面にいちばん近いのはどれか。説明する。'),
        qp('phil', 9, RV, 15)),
      px: [['What is consequentialism?', 'The view that an action is right if it produces the best results.', 'Utilitarianism is its best-known form.'],
        ['What did Italy’s intensive-care doctors advise in March 2020?', 'When resources are extremely short, it may be necessary to give priority to patients with a greater chance of survival and more years of life ahead.', 'Many countries wrote similar guidelines.'],
        ['List four common triage rules from the lecture.', 'Save the most lives; if chances are similar, prefer more life-years; do not decide by wealth, fame or arrival; if truly equal, use a lottery.', 'They mix results and equality.'],
        ['Give two objections critics raised.', 'Counting life-years may count older people for less; health workers infected at work might deserve priority.', 'Results are not the only value.'],
        ['According to Hume, why does justice exist?', 'Because goods are scarce and people are not perfectly generous; in total abundance or total desperation, rules of justice lose their use.', 'Scarcity makes justice necessary.'],
        ['Why might a lottery be fair when patients are equal?', 'It gives each an equal chance and avoids choosing by irrelevant features.', 'Equal claims, equal chances.']],
      pxj: [['結果主義とは何か。', '行為が正しいのは、いちばん良い結果を生むときだという考え。', '功利主義がいちばん有名な形。'],
        ['2020年3月、イタリアの集中治療の医師たちは何を勧めたか。', '資源がひどく足りないときは、助かる見こみが高く、残りの年数が長い患者を先にすることが必要かもしれない、と。', '多くの国が似た指針を作った。'],
        ['講から、よくあるトリアージの決まりを4つあげる。', '命を多く救う。見こみが同じなら生存年数が多い方。お金・有名さ・来た順で決めない。本当に同じならくじ。', '結果と平等をまぜている。'],
        ['批判する人が出した反論を2つ。', '生存年数で数えると、お年よりを低く数えうる。仕事で感染した医療者は先にされるべきかもしれない。', '結果だけが価値ではない。'],
        ['ヒュームによると、正義はなぜあるのか。', 'ものが足りず、人が完全に気前よくはないから。すべてがあまる世界や、まったく絶望的な場面では、正義の決まりは役に立たなくなる。', '足りなさが正義を必要にする。'],
        ['患者が同じとき、くじが公平になりうるのはなぜか。', 'それぞれに同じチャンスをあたえ、関係のない特ちょうで選ぶことをさけるから。', '同じ言い分には、同じチャンス。']]
    },
    lju2: {
      w: ['Utilitarianism says the right action is the one that produces the greatest total happiness, with everyone counting equally.',
        'Bentham asked not whether animals can reason or talk, but whether they can suffer; since they can, their pain counts.',
        'Adding up happiness can hide that one person’s great loss is not cancelled by others’ small gains: the separateness of persons.'],
      wj: ['功利主義は、だれもを同じに数えて、幸せの合計がいちばん大きくなる行為が正しいと言う。',
        'ベンサムは、動物が考えたり話したりできるかではなく、苦しめるかを問うた。苦しめるのだから、その痛みも数に入る。',
        '幸せを足し合わせると、ひとりの大きな損がほかの人の小さな得で帳消しにならないこと（人格の別個性）が見えなくなりうる。'],
      q: [['Why was Bentham’s idea a powerful tool for reform in his time?', 'Counting everyone’s happiness equally challenged laws that served only the powerful, and supported ending cruel punishments', ['It said kings’ pleasures count most', 'It ignored the suffering of the poor', 'It forbade any change to the law'], 'Equal counting made old privileges look unjustified.'],
        ['A factory could raise everyone’s pay a little by making one worker do dangerous unpaid overtime. A strict happiness calculation favors it. Which objection from the lecture applies?', 'The separateness of persons: one worker’s harm is not cancelled by small gains to others', ['The calculation is too small', 'Happiness cannot be measured at all, so nothing matters', 'Workers do not feel pain'], 'Persons are not interchangeable containers of happiness.']],
      qj: [['ベンサムの考えが、当時の改革の強い道具になったのはなぜ？', 'だれもの幸せを同じに数えることが、強い者だけに役立つ法律に問いを投げ、残酷な刑罰をやめることを支えたから', ['王の楽しみがいちばん大事だと言ったから', 'まずしい人の苦しみを無視したから', '法律を変えることを禁じたから'], '同じに数えることで、古い特権は正しく見えなくなった。'],
        ['ある工場は、1人の働き手に危険な無給の残業をさせれば、全員の給料を少し上げられます。厳密な幸せの計算はそれを選びます。講のどの反論があてはまる？', '人格の別個性：1人の害は、ほかの人の小さな得で帳消しにならない', ['計算が小さすぎる', '幸せはまったくはかれないので、何も大事でない', '働き手は痛みを感じない'], '人は、幸せを入れかえられる入れ物ではない。']],
      x: [['Bentham’s felicific calculus measures pleasure by intensity, length, certainty and the number of people affected. Which choice would it rank higher?', 'A modest benefit that is certain and reaches many people for years, over an intense but brief pleasure for one person', ['Whatever the king prefers', 'Any choice that follows tradition', 'A pleasure that is very uncertain'], 'More people, longer and more certain benefits score higher.'],
        ['Why did Bentham want his body preserved as an "auto-icon"?', 'He asked for it in his will, in keeping with his view that bodies could still be useful after death, and it now sits at University College London', ['It was a punishment', 'The university bought it at an auction', 'He wanted to be king'], 'His will asked for his body to be preserved and displayed.']],
      xj: [['ベンサムの快楽計算は、楽しみを強さ・長さ・確かさ・影響を受ける人数ではかります。どちらを高く順位づける？', 'ひとりの強いが短い楽しみより、確かで、多くの人に何年もとどく、ほどほどの利益', ['王が好むものなら何でも', '伝統に従う選択なら何でも', 'とても不確かな楽しみ'], '人が多く、長く、確かな利益ほど点が高い。'],
        ['ベンサムが、自分の体を「オート・アイコン」として残したかったのはなぜ？', '体は死んだあとも役に立ちうるという考えに沿って遺言でたのみ、今はユニバーシティ・カレッジ・ロンドンにすわっている', ['罰だった', '大学がオークションで買った', '王になりたかった'], 'かれは遺言で、体を残して見せるようたのんだ。']],
      f: { tr: 'Use Bentham’s factors (intensity, duration, certainty, how many people) to compare two plans for a free Saturday in your town: a big one-day festival or a small weekly library program for a year. Then write one sentence on what the calculation leaves out.',
        trj: 'ベンサムの要素（強さ・長さ・確かさ・人数）を使い、町の土曜日の2つの計画をくらべる：1日だけの大きなお祭りか、1年間の毎週の小さな図書館の会か。次に、計算が取りこぼすものを1文で書く。',
        tm: 'The festival gives intense pleasure to many people, but only for one day and with the risk of rain. The library program gives milder pleasure to fewer people, but every week for a year and with near certainty, and it may build skills. Adding these up, the library program probably wins. What the calculation leaves out is meaning: a festival may hold a community together in a way that is hard to measure as pleasure.',
        tmj: 'お祭りは多くの人に強い楽しみをあたえるが、1日だけで、雨の危険もある。図書館の会は、少ない人にほどほどの楽しみだが、1年間毎週、ほぼ確かで、力も育つかもしれない。足し合わせると、たぶん図書館の会が勝つ。計算が取りこぼすのは意味で、お祭りは、楽しみとしてははかりにくい形で地域をまとめるかもしれない。',
        refs: ['Jeremy Bentham, An Introduction to the Principles of Morals and Legislation (1789), Chapters 1, 4 and 17', 'Peter Singer, Animal Liberation (1975)'] },
      ...RD(src('Jeremy Bentham, An Introduction to the Principles of Morals and Legislation (1789), Chapter 1 "The Principle of Utility" (Jonathan Bennett’s modernized version)', 'ジェレミー・ベンサム『道徳と立法の原理序説』（1789年）1章「功利の原理」（ジョナサン・ベネットの現代語版、英語）', BENTHAM, 20,
          'How does Bentham define the principle of utility? Find his reply to someone who says it is dangerous.', 'ベンサムは功利の原理をどう定義するか。それが危ないと言う人への、かれの答えを見つける。'),
        src('Jeremy Bentham, Principles of Morals and Legislation, Chapter 4 "Measuring Pleasure and Pain", and the passage in Chapter 17 ending "Can they suffer?"', 'ベンサム『道徳と立法の原理序説』4章「快と苦をはかる」と、17章の「かれらは苦しめるか」で終わるところ（英語）', BENTHAM, 13,
          'List Bentham’s factors for measuring pleasure. Why does he say the question about animals is not "Can they reason?"', 'ベンサムが快をはかる要素を書き出す。動物についての問いが「考えられるか」ではない、とかれが言うのはなぜか。'),
        tb('be', '2.4', 'Utilitarianism: The Greatest Good for the Greatest Number', '2-4-utilitarianism-the-greatest-good-for-the-greatest-number', 18, 'Give one business example of utilitarian reasoning from the section and one weakness of it.', '節から、功利主義の考え方の仕事での例を1つと、その弱点を1つあげる。'),
        tb('be', '8.5', 'Animal Rights and the Implications for Business', '8-5-animal-rights-and-the-implications-for-business', 19, 'How does Bentham’s view of animal suffering appear in today’s debates in the section?', 'ベンサムの動物の苦しみについての考えは、節の今の議論にどう表れているか。'),
        tb('phil', '8.4', 'Well-Being', '8-4-well-being', 21, 'Compare hedonism with one other theory of well-being in the section. Which one does Bentham hold?', '快楽説と、節にある幸福についてのほかの理論を1つくらべる。ベンサムはどちらか。'),
        qp('be', 2, AQ, 15)),
      px: [['State the principle of utility.', 'The right action is the one that produces the greatest happiness for the greatest number, counting everyone’s happiness equally.', 'Bentham’s founding idea.'],
        ['What is the felicific calculus?', 'Bentham’s method of measuring pleasure and pain by intensity, duration, certainty, nearness and the number of people affected, among other factors.', 'An early attempt to measure welfare.'],
        ['Name two reforms Bentham supported.', 'For example: ending cruel punishments and widening voting rights.', 'Utilitarianism began as a reform movement.'],
        ['What did Bentham say about animals?', 'Their suffering matters because they can feel pain; the question is "Can they suffer?"', 'This inspired later animal-welfare thinkers.'],
        ['What is the "separateness of persons" objection?', 'Adding up happiness treats people as interchangeable; one person’s pain is not cancelled out by someone else’s pleasure.', 'A key criticism of utilitarianism.'],
        ['Where is Bentham’s auto-icon today?', 'In a glass case at University College London.', 'His skeleton wears his clothes and a wax head.']],
      pxj: [['功利の原理を書く。', 'だれの幸せも同じに数え、最大多数の最大幸福を生む行為が正しい。', 'ベンサムの出発点の考え。'],
        ['快楽計算とは何か。', '強さ・長さ・確かさ・近さ・影響を受ける人数などで、快と苦をはかるベンサムの方法。', '幸福をはかろうとした初期のこころみ。'],
        ['ベンサムが支持した改革を2つ。', 'たとえば、残酷な刑罰をやめること、選挙権を広げること。', '功利主義は改革の運動として始まった。'],
        ['ベンサムは動物について何と言ったか。', '痛みを感じられるので、その苦しみも大事だ。問いは「かれらは苦しめるか」だ。', 'のちの動物福祉の考えに影響した。'],
        ['「人格の別個性」の反論とは何か。', '幸せを足し合わせると、人を入れかえ可能なものとしてあつかう。ひとりの痛みは、ほかの人の楽しみで帳消しにならない。', '功利主義への大事な批判。'],
        ['ベンサムのオート・アイコンは今どこにあるか。', 'ユニバーシティ・カレッジ・ロンドンのガラスのケースの中。', '骨格がかれの服と、ろうの頭をつけている。']]
    },
    lju3: {
      w: ['Mill’s harm principle says society may limit a person’s freedom only to prevent harm to others.',
        'Mill said pleasures differ in quality, not only quantity: higher pleasures of the mind, friendship and art are better.',
        'The spicy-food law limits a choice whose harm falls only on the person who makes it, so the harm principle rejects it.'],
      wj: ['ミルの危害原理は、社会が人の自由を制限してよいのは、ほかの人への害をふせぐときだけだと言う。',
        'ミルは、楽しみには量だけでなく質のちがいがあり、心・友情・芸術の高い楽しみの方が良いと言った。',
        '辛いものの法律は、害が選んだ本人にだけおよぶ選択を制限するので、危害原理はそれをみとめない。'],
      q: [['Why did Mill’s depression shape his version of utilitarianism?', 'Poetry helped him recover in a way no calculation had, so he came to value feelings and higher pleasures, not just amounts of pleasure', ['It made him reject happiness entirely', 'It made him believe only bodily pleasures matter', 'It made him give up philosophy'], 'His own life showed him that quality of pleasure matters.'],
        ['A city wants to ban skateboarding in a park because skaters might hurt themselves, though they never hit anyone else. What would Mill say?', 'The ban is not justified by the harm principle, because the risk falls on the skaters themselves; advice and warnings are allowed', ['The ban is justified because it makes skaters safer', 'Mill would ban all sports', 'The harm principle only covers adults’ speech'], 'Society may warn and persuade, but not force people for their own good.']],
      qj: [['ミルのうつが、かれの功利主義の形を決めたのはなぜ？', 'どんな計算にもできなかった形で詩が回復を助けたので、楽しみの量だけでなく、気持ちと高い楽しみを大事にするようになったから', ['幸せを完全にすてたから', '体の楽しみだけが大事だと信じたから', '哲学をやめたから'], 'かれ自身の人生が、楽しみの質が大事だと教えた。'],
        ['ある市が、スケートボードをする人が自分でけがをするかもしれないからと、公園でのスケートボードを禁止したいと思っています。ほかの人にぶつかったことはありません。ミルなら？', '危険はスケートボードをする本人にかかるので、危害原理では禁止は正しくない。助言や注意はよい', ['スケートボードをする人を安全にするので、禁止は正しい', 'ミルはすべてのスポーツを禁止する', '危害原理は大人の発言だけをあつかう'], '社会は注意したり説得したりできるが、本人のためと言って強制はできない。']],
      x: [['Mill wrote that it is better to be "Socrates dissatisfied than a fool satisfied". How does he say we know this?', 'Ask people who have experienced both kinds of pleasure; they almost always prefer the higher', ['By counting how long each pleasure lasts', 'By asking only philosophers who never tried lower pleasures', 'By a government vote'], 'Competent judges who know both decide.'],
        ['A law requires drivers to wear seatbelts. Some say it breaks the harm principle. What is one reply that stays within Mill’s idea?', 'Unbelted drivers can harm others (for example, by being thrown into passengers) and raise costs for everyone, so there is a harm to others', ['Mill said all laws are good', 'Seatbelts are a higher pleasure', 'The harm principle does not apply to cars'], 'Defenders look for harm to others, not only to the driver.']],
      xj: [['ミルは「満足した愚か者より、不満足なソクラテスであるほうがよい」と書きました。それがどうしてわかると言う？', '両方の楽しみを知っている人にたずねる。かれらはほとんどいつも高い方を選ぶ', ['それぞれの楽しみが続く長さを数える', '低い楽しみをしたことのない哲学者だけにたずねる', '政府の投票で'], '両方を知る、判断できる人が決める。'],
        ['シートベルトを義務づける法律は、危害原理にそむくと言う人がいます。ミルの考えの中にとどまる答えを1つ。', 'シートベルトをしない運転手はほかの人を害しうるし（たとえば同乗者に投げ出される）、みんなの費用も上げるので、他人への害がある', ['ミルは、すべての法律は良いと言った', 'シートベルトは高い楽しみだ', '危害原理は車にあてはまらない'], '支持する人は、運転手本人だけでなく、ほかの人への害をさがす。']],
      f: { tr: 'Choose one rule at your school or workplace that limits what people may do. In four sentences, test it with Mill’s harm principle: whom does the behavior harm, is the harm to others or only to oneself, would Mill accept the rule, and do you agree?',
        trj: '学校や職場で、人ができることを制限する決まりを1つ選ぶ。4文で、ミルの危害原理でためす：その行いはだれを害するか、害はほかの人へか本人だけか、ミルはその決まりをみとめるか、あなたは賛成か。',
        tm: 'My workplace bans eating at desks. The behavior mostly affects the eater, but crumbs attract insects and smells can bother coworkers, so there is some harm to others. Mill might accept a narrow rule about strong-smelling food, but not a total ban based only on keeping people healthy. I agree with a narrower rule, because the main reason should be others’ comfort, not controlling adults’ lunch habits.',
        tmj: 'わたしの職場は、机で食べることを禁じている。その行いはおもに食べる本人にかかわるが、食べかすは虫を呼び、においは同僚をこまらせうるので、ほかの人への害も少しある。ミルは、においの強い食べ物についての狭い決まりならみとめても、健康のためだけの全面禁止はみとめないだろう。おもな理由は大人の昼食の習慣を管理することではなく、ほかの人の快適さであるべきなので、わたしはもっと狭い決まりに賛成だ。',
        refs: ['John Stuart Mill, Utilitarianism (1861), Chapter II', 'John Stuart Mill, On Liberty (1859), Chapter I', 'John Stuart Mill, Autobiography (1873), Chapter V'] },
      ...RD(src('John Stuart Mill, Utilitarianism (1861), Chapter II "What Utilitarianism Is", from the start through the passage on Socrates and the pig', 'ジョン・スチュアート・ミル『功利主義』（1861年）2章「功利主義とは何か」はじめから、ソクラテスと豚のところまで（英語）', GB(11224), 16,
          'How does Mill answer the charge that utilitarianism is "a doctrine worthy only of swine"?', '功利主義は「豚にしかふさわしくない教え」だという非難に、ミルはどう答えるか。'),
        src('John Stuart Mill, On Liberty (1859), Chapter I "Introductory", from "The object of this Essay is to assert one very simple principle" to the end', 'ミル『自由論』（1859年）1章「序論」の「この論文の目的は、ひとつのとても単純な原理を主張することだ」から終わりまで（英語）', GB(34901), 18,
          'Copy the harm principle in Mill’s own words. Which people does Mill say it does not apply to? Do you agree?', 'ミル自身のことばで危害原理を書き写す。ミルはそれがだれにはあてはまらないと言うか。賛成か。'),
        src('John Stuart Mill, Autobiography (1873), Chapter V "A Crisis in My Mental History", up to and including his discovery of Wordsworth', 'ミル『自伝』（1873年）5章「わたしの心の歴史の危機」ワーズワースに出会うところまで（英語）', GB(10378), 33,
          'What question did Mill ask himself that started his crisis? How did Wordsworth help?', 'ミルが自分にたずね、危機の始まりになった問いは何か。ワーズワースはどう助けたか。'),
        tb('phil', '11.4', 'Political Ideologies', '11-4-political-ideologies', 25, 'Where does Mill’s harm principle fit among the ideologies in the section? Explain with one feature of liberalism.', 'ミルの危害原理は、節のイデオロギーのどこに入るか。自由主義の特ちょうを1つ使って説明する。'),
        qp('phil', 8, RV, 15)),
      px: [['State Mill’s harm principle.', 'Society may limit a person’s freedom only to prevent harm to others, not to make them better or happier against their will.', 'From On Liberty (1859).'],
        ['How did Mill change Bentham’s theory?', 'He argued that pleasures differ in quality, not only quantity, and that higher pleasures are better.', 'Bentham counted only amounts.'],
        ['What are "higher pleasures"?', 'Pleasures of the mind, friendship and art.', 'Lower pleasures are bodily ones.'],
        ['How do we know which pleasure is higher, according to Mill?', 'By asking people who have experienced both; they almost always prefer the higher.', 'Competent judges.'],
        ['What happened to Mill at age twenty, and what helped?', 'He fell into a deep depression; poetry, especially Wordsworth’s nature poems, helped him recover.', 'Feelings that no calculation had taught him.'],
        ['Give one law Mill would accept and one he would reject.', 'Accept: a ban on drunk driving (harm to others). Reject: a ban on adults eating unhealthy food (harm only to oneself).', 'The line is harm to others.']],
      pxj: [['ミルの危害原理を書く。', '社会が人の自由を制限してよいのは、ほかの人への害をふせぐときだけで、本人の意に反して良くしたり幸せにしたりするためではない。', '『自由論』（1859年）から。'],
        ['ミルはベンサムの理論をどう変えたか。', '楽しみには量だけでなく質のちがいがあり、高い楽しみの方が良いと論じた。', 'ベンサムは量だけを数えた。'],
        ['「高い楽しみ」とは何か。', '心・友情・芸術の楽しみ。', '低い楽しみは体の楽しみ。'],
        ['ミルによると、どちらの楽しみが高いかは、どうやってわかるか。', '両方を味わった人にたずねる。ほとんどいつも高い方を選ぶ。', '判断できる人。'],
        ['20さいのミルに何が起き、何が助けになったか。', '深いうつになり、詩、とくにワーズワースの自然の詩が回復を助けた。', 'どんな計算も教えなかった気持ち。'],
        ['ミルがみとめる法律と、みとめない法律を1つずつ。', 'みとめる：飲酒運転の禁止（他人への害）。みとめない：大人が体に悪いものを食べることの禁止（本人だけへの害）。', '境目は他人への害。']]
    },
    lju4: {
      w: ['Free-market defenders say high prices signal producers to make more and send goods to those who value them most.',
        'From March 9, 2020, Korea sold each person two masks a week at a set price, on a weekday set by the last digit of their birth year.',
        'An egalitarian view says basic goods in an emergency should be shared fairly, not by ability to pay.'],
      wj: ['自由な市場を守る人は、高い値段が、作る人にもっと作らせ、いちばん値うちを感じる人にものを届ける合図になると言う。',
        '2020年3月9日から、韓国はひとり週2枚のマスクを決まった値段で、生まれ年の下1けたで決まる曜日に売った。',
        '平等主義は、非常時の基本的なものは、払える額ではなく公平に分けるべきだと言う。'],
      q: [['Why do critics say that in an emergency "willingness to pay mostly measures wealth, not need"?', 'A rich person can pay more for a mask they barely need than a poor person can pay for one they badly need', ['Poor people never need masks', 'Prices always fall in emergencies', 'Rich people cannot buy masks'], 'Ability to pay and need come apart when incomes differ.'],
        ['After an earthquake, a store raises the price of bottled water from 1,000 to 10,000 won. Which pair of views from the lecture disagree, and how?', 'A market view says the high price draws in more water and stops hoarding; an egalitarian view says basic needs in a crisis should be shared fairly, not by wealth', ['Both views say the price should stay the same', 'Both say water should be free forever', 'Neither view applies to water'], 'The same price raises questions of welfare, freedom and fairness.']],
      qj: [['非常時には「払おうとする額は、必要よりもおもにお金もちかどうかをはかる」と、批判する人が言うのはなぜ？', 'お金もちは、ほとんどいらないマスクにも、まずしい人がどうしても要るマスクに払えるより多く払えるから', ['まずしい人はマスクがいらないから', '非常時は値段がいつも下がるから', 'お金もちはマスクを買えないから'], '収入にちがいがあると、払える額と必要は一致しない。'],
        ['地震のあと、ある店がペットボトルの水を1000ウォンから1万ウォンに上げました。講のどの2つの考えが、どう対立する？', '市場の考えは、高い値段がもっと水を集め、買いだめを止めると言う。平等主義は、危機での基本的な必要はお金ではなく公平に分けるべきだと言う', ['どちらも値段は同じままにすべきと言う', 'どちらも水は永遠にただにすべきと言う', 'どちらも水にはあてはまらない'], '同じ値段が、幸福・自由・公平の問いを生む。']],
      x: [['Adam Smith defended corn dealers who raised prices in years of scarcity. What was his main reason?', 'Higher prices spread the scarce supply over the whole year and prevent people from using it up too fast and facing famine later', ['Dealers deserve to be rich', 'Prices have no effect on behavior', 'The king set the price'], 'Smith saw the price rise as rationing over time.'],
        ['Which concern in the lecture is about character rather than welfare or freedom?', 'Making money from others’ fear seems greedy, and a society may want to discourage it', ['High prices signal factories', 'Free agreements must not be stopped', 'Basic goods should be shared equally'], 'Virtue asks what an action shows about the person.']],
      xj: [['アダム・スミスは、不作の年に値段を上げた穀物商人を弁護しました。おもな理由は？', '高い値段が、足りない穀物を1年全体に行きわたらせ、早く使いすぎてあとで飢えるのをふせぐから', ['商人はお金もちになるべきだから', '値段は行いに影響しないから', '王が値段を決めたから'], 'スミスは値上がりを、時間にわたる配給と見た。'],
        ['講の心配のうち、幸福や自由ではなく、人柄についてのものはどれ？', '人のおそれでお金をもうけるのは欲ばりに見え、社会はそれを止めたいと思うかもしれない', ['高い値段は工場への合図', '自由な合意は止めてはならない', '基本的なものは平等に分けるべき'], '徳の考えは、行いがその人について何を示すかを問う。']],
      f: { tr: 'Design a fair rule for selling a scarce good in an emergency (for example, test kits). In four sentences, state the rule, then explain how a market defender, an egalitarian and a virtue thinker would each judge it.',
        trj: '非常時に足りないもの（たとえば検査キット）を売る公平な決まりを作る。4文で、決まりを書き、市場を守る人・平等主義の人・徳を考える人がそれぞれどう判断するかを説明する。',
        tm: 'Rule: each person may buy two kits a week at a fixed price, and anyone with symptoms or a high-risk family member gets priority. A market defender would worry that the fixed price gives makers less reason to produce more, unless the government pays them extra. An egalitarian would welcome the equal limit and the priority for need. A virtue thinker would approve that the rule discourages profiting from fear and encourages sharing.',
        tmj: '決まり：ひとり週2つまで決まった値段で買え、症状のある人や危険の高い家族のいる人を先にする。市場を守る人は、政府が上乗せを払わないかぎり、決まった値段では作る人がもっと作る理由が減ると心配するだろう。平等主義の人は、同じ上限と、必要への優先を歓迎するだろう。徳を考える人は、決まりがおそれでのもうけを止め、分け合うことをうながす点をみとめるだろう。',
        refs: ['Adam Smith, The Wealth of Nations (1776), Book IV, Chapter V, "Digression concerning the Corn Trade and Corn Laws"', 'Aristotle, Politics, Book I, Chapters 9–10', 'Michael J. Sandel, Justice: What’s the Right Thing to Do? (2009), Chapter 1'] },
      ...RD(src('Adam Smith, The Wealth of Nations (1776), Book IV, Chapter V, "Digression concerning the Corn Trade and Corn Laws", from the start up to "The ancient policy of Europe"', 'アダム・スミス『国富論』（1776年）第4編5章「穀物の取引と穀物法についての余談」はじめから「ヨーロッパの昔の政策は」の前まで（英語）', GB(3300), 18,
          'Why does Smith say the corn dealer’s interest and the people’s interest are the same in a year of scarcity? Do you find this convincing for masks?', '不作の年に、穀物商人の利益と人々の利益が同じだとスミスが言うのはなぜか。マスクについて、それは説得力があるか。'),
        src('Aristotle, Politics, Book I, Chapters 9–10, on natural and unnatural ways of getting wealth (Jowett translation)', 'アリストテレス『政治学』第1巻9〜10章 自然な富の得方と、自然でない得方（ジョウエット訳、英語）', GB(6762), 15,
          'What kind of money-making does Aristotle criticize, and why? Would he approve of reselling masks at ten times the price?', 'アリストテレスはどんなもうけ方を批判し、なぜか。マスクを10倍で転売することをみとめるだろうか。'),
        tb('mic', '3.4', 'Price Ceilings and Price Floors', '3-4-price-ceilings-and-price-floors', 11, 'Japan banned mask resale above the purchase price. Using the section, what side effects can a price ceiling have?', '日本は、買った値段より高いマスクの転売を禁じた。節を使うと、価格の上限にはどんな副作用がありうるか。'),
        tb('be', '1.2', 'Ethics and Profitability', '1-2-ethics-and-profitability', 22, 'Can a business be both profitable and ethical in a shortage? Use one argument from the section.', '品不足のとき、会社はもうけながら倫理的でいられるか。節の主張を1つ使う。'),
        qp('mic', 3, 'self-check-questions', 15), qp('mic', 3, 'critical-thinking-questions', 15)),
      px: [['How did Japan respond to mask reselling in March 2020?', 'It banned reselling masks above the purchase price.', 'A legal limit on profit from resale.'],
        ['How did Korea share masks from March 9, 2020?', 'Two masks per person per week at 1,500 won each at pharmacies, on a weekday set by the last digit of the birth year.', 'A public rationing system.'],
        ['Give the free-market argument for high prices in a shortage.', 'High prices signal producers to make more and direct goods to those who value them most.', 'Prices carry information.'],
        ['Give the libertarian argument.', 'Sellers and buyers who agree freely should not be stopped.', 'A rights argument, not a welfare one.'],
        ['Give the egalitarian argument.', 'In an emergency, willingness to pay mostly measures wealth, so basic goods should be shared fairly.', 'Need over ability to pay.'],
        ['Name the three questions the mask case raises.', 'Welfare, freedom and virtue.', 'The structure of the whole course.']],
      pxj: [['2020年3月、日本はマスクの転売にどう対応したか。', '買った値段より高い転売を禁止した。', '転売のもうけへの法の上限。'],
        ['2020年3月9日から、韓国はマスクをどう分けたか。', '薬局で、ひとり週2枚、1枚1500ウォンで、生まれ年の下1けたで決まる曜日に。', '公的な配給のしくみ。'],
        ['品不足のときの高い値段について、自由な市場の主張を書く。', '高い値段は、作る人にもっと作らせ、いちばん値うちを感じる人にものを届ける合図になる。', '値段は情報を運ぶ。'],
        ['リバタリアンの主張を書く。', '自由に合意した売り手と買い手を止めてはならない。', '幸福ではなく権利の主張。'],
        ['平等主義の主張を書く。', '非常時には、払おうとする額はおもにお金もちかどうかをはかるので、基本的なものは公平に分けるべきだ。', '払える額より必要を。'],
        ['マスクの場面が生む3つの問いをあげる。', '幸福・自由・徳。', '科目全体の骨組み。']]
    },
    lju5: {
      w: ['Libertarianism, as Nozick defended it, holds that people own themselves, their talents and the fruits of their free exchanges.',
        'Nozick’s point: if the starting distribution was just and every step was a free exchange, the result cannot be unjust.',
        'Critics reply that markets rely on laws, schools and roads paid for by everyone, so earnings are not purely one’s own.'],
      wj: ['ノージックが守ったリバタリアニズムは、人は自分自身と、才能と、自由な交換の実りをもつと考える。',
        'ノージックの点：出発点の分け方が正しく、どの一歩も自由な交換なら、結果が不正義になるはずがない。',
        '批判する人は、市場はみんなが払う法律・学校・道路にたよっているので、かせぎは完全に自分だけのものではないと答える。'],
      q: [['Why does Nozick compare taxing earnings to forced labor?', 'If you own yourself and your work, taking part of your earnings is like making you work some hours for others without your consent', ['Because taxes are always too high', 'Because forced labor is legal', 'Because stars do not pay taxes'], 'Self-ownership turns taxation into a question about owning one’s labor.'],
        ['A popular game streamer earns millions from viewers’ voluntary donations. A friend says, "No one was forced, so it is just." Which reply would a critic of Nozick give?', 'The streamer’s success also depends on public internet, laws and education, so society may fairly ask for a share', ['Viewers were forced to donate', 'Donations are illegal', 'Streamers have no talent'], 'Critics point to the shared background that makes markets possible.']],
      qj: [['ノージックが、かせぎへの課税を強制労働にたとえるのはなぜ？', '自分と自分の仕事をもつなら、かせぎの一部をとることは、同意なしに何時間かほかの人のために働かせるようなものだから', ['税はいつも高すぎるから', '強制労働は合法だから', 'スターは税を払わないから'], '自己所有が、課税を「自分の労働をもつこと」の問題にする。'],
        ['人気のゲーム配信者が、見る人の自由な投げ銭で何百万もかせいでいます。友だちが「だれも強制されていないから正しい」と言います。ノージックを批判する人なら？', '配信者の成功は、公共のインターネット・法律・教育にもよっているので、社会が分け前を求めるのは公平でありうる', ['見る人は投げ銭を強制された', '投げ銭は違法だ', '配信者には才能がない'], '批判する人は、市場を可能にするみんなの土台を指さす。']],
      x: [['Locke wrote that every man "has a property in his own person". How does Nozick build on this?', 'He uses self-ownership to argue that people own their talents and what they earn by free exchange', ['He rejects it completely', 'He says the state owns everyone', 'He applies it only to land'], 'Locke’s self-ownership is the root of libertarianism.'],
        ['Korea and Japan tax top incomes at 45 percent before local tax. Which theory would most question this rate?', 'Libertarianism, because it treats taxing earnings as close to forced labor', ['Utilitarianism, which always rejects taxes', 'Luck egalitarianism, which wants no taxes', 'Care ethics, which forbids money'], 'Libertarians are the strongest critics of redistribution.']],
      xj: [['ロックは、人はだれでも「自分自身の身体に所有権をもつ」と書きました。ノージックはこれをどう使う？', '自己所有から、人は才能と、自由な交換でかせいだものをもつと論じる', ['まったくみとめない', '国がみんなをもつと言う', '土地にだけあてはめる'], 'ロックの自己所有が、リバタリアニズムの根。'],
        ['韓国と日本は、地方税の前で、いちばん高い所得に45%を課します。この税率にいちばん問いを投げる理論は？', 'リバタリアニズム。かせぎへの課税を強制労働に近いと見るから', ['いつも税をみとめない功利主義', '税をなくしたい運の平等主義', 'お金を禁じるケアの倫理'], 'リバタリアンは、再分配のいちばん強い批判者。']],
      f: { tr: 'Write a short exchange (four lines) between Nozick and a critic about a famous athlete’s giant contract. Each side should give its strongest reason once and answer the other once.',
        trj: '有名な選手の大型契約について、ノージックと批判する人の短いやりとり（4行）を書く。それぞれが一番強い理由を1回出し、相手に1回答える。',
        tm: 'Nozick: Every fan chose to pay to watch him, so the contract came from free exchanges and is just. Critic: His fame rests on public stadiums, broadcast rules and the schools that trained him, so society may claim a share. Nozick: Those things were paid for by taxes already; taking more of his pay means forcing him to work for others. Critic: Without shared rules there would be no market at all, so deciding the tax is part of setting fair rules, not stealing.',
        tmj: 'ノージック：ファンはみんな、自分で選んで見るために払った。だから契約は自由な交換から生まれ、正しい。批判する人：かれの名声は、公共の球場、放送の決まり、かれを育てた学校の上にあるので、社会は分け前を求めてよい。ノージック：それらはもう税で払われている。もっとかれの給料をとるのは、ほかの人のために働かせることだ。批判する人：共通の決まりがなければ、市場そのものがない。だから税を決めることは、ぬすみではなく、公平な決まりを作ることの一部だ。',
        refs: ['Robert Nozick, Anarchy, State, and Utopia (1974), Chapter 7', 'John Locke, Second Treatise of Government (1689), Chapter V "Of Property"'] },
      ...RD(src('John Locke, Second Treatise of Government (1689), Chapter V "Of Property" (sections 25–51)', 'ジョン・ロック『統治二論』後編（1689年）5章「所有について」（25〜51節、英語）', GB(7370), 49,
          'How does Locke say a person comes to own something? What limits does he put on how much one may take?', 'ロックは、人がどうやって何かのもちぬしになると言うか。どれだけとってよいかに、どんな限りをつけるか。'),
        tb('be', '8.4', 'Income Inequalities', '8-4-income-inequalities', 18, 'Which causes of income inequality does the section name? Which ones would Nozick call unjust, and which just?', '節は、所得の不平等のどんな原因をあげるか。ノージックが不正義と呼ぶもの、正しいと呼ぶものはどれか。'),
        tb('be', '6.2', 'What Constitutes a Fair Wage?', '6-2-what-constitutes-a-fair-wage', 23, 'What makes a wage "fair" in the section? Apply one idea to a superstar’s contract.', '節では、何が賃金を「公正」にするか。考えを1つ、スター選手の契約にあてはめる。'),
        qp('be', 8, AQ, 15)),
      px: [['What did Shohei Ohtani sign in December 2023?', 'A ten-year contract with the Los Angeles Dodgers worth 700 million dollars.', 'Reported then as the largest in sports history.'],
        ['Summarize Nozick’s basketball example.', 'Start from a just distribution; fans freely pay extra to watch a star; the star becomes rich; since every step was free, the result is just.', 'From Anarchy, State, and Utopia (1974).'],
        ['What does libertarianism hold?', 'People own themselves, their talents and the fruits of their work and free exchanges.', 'Self-ownership is the core.'],
        ['Why does Nozick compare taxation to forced labor?', 'Taking part of earnings is like making a person work some hours for others.', 'A striking conclusion.'],
        ['Give a common criticism of Nozick.', 'Markets depend on laws, schools and roads paid for by everyone, and self-ownership does not settle what we owe each other.', 'The shared background of markets.'],
        ['Where does the idea of self-ownership come from?', 'From Locke, who wrote that everyone has a property in his own person.', 'Second Treatise, Chapter V.']],
      pxj: [['2023年12月、大谷翔平は何に署名したか。', 'ロサンゼルス・ドジャースとの10年7億ドルの契約。', '当時、スポーツの歴史で最大と報じられた。'],
        ['ノージックのバスケットボールの例をまとめる。', '正しい分け方から始める。ファンが自由にスターを見るために上乗せを払う。スターはお金もちになる。どの一歩も自由なので、結果は正しい。', '『アナーキー・国家・ユートピア』（1974年）から。'],
        ['リバタリアニズムは何を考えるか。', '人は自分自身と、才能と、仕事と自由な交換の実りをもつ。', '自己所有が中心。'],
        ['ノージックが課税を強制労働にたとえるのはなぜか。', 'かせぎの一部をとることは、何時間かほかの人のために働かせるようなものだから。', '強い結論。'],
        ['ノージックへのよくある批判を書く。', '市場はみんなが払う法律・学校・道路にたよっており、自己所有だけでは、たがいに何をおうかは決まらない。', '市場の共通の土台。'],
        ['自己所有の考えはどこから来たか。', 'だれもが自分の身体に所有権をもつと書いたロックから。', '『統治二論』後編5章。']]
    },
    lju6: {
      w: ['The consent objection: if only the poor sell kidneys, poverty may pressure them, so the choice may not be truly free.',
        'Since 1988, Iran has allowed living donors to be paid for a kidney, through patient associations with government payment rules.',
        'The libertarian argument is about rights over one’s own body, not about counting lives saved.'],
      wj: ['同意の反論：まずしい人だけが腎臓を売るなら、まずしさが圧力になり、選択は本当に自由ではないかもしれない。',
        '1988年からイランは、患者の会と政府の支払いの決まりを通して、生きている提供者が腎臓に対価を受けとることをみとめている。',
        'リバタリアンの主張は、救える命を数えることではなく、自分の体への権利についてのもの。'],
      q: [['Why do some people call organ markets "corrupting", even if every seller agrees?', 'Treating body parts as things to buy may spoil their meaning and the dignity of persons, apart from whether anyone is harmed', ['Because organs cannot be moved', 'Because doctors are paid', 'Because markets always lower prices'], 'The corruption objection is about what a good becomes when sold.'],
        ['A country offers 30 million won to anyone who donates a kidney. Studies show most sellers are deeply in debt. Which objection is strongest here?', 'The consent objection: debt may pressure people into a choice they would not freely make', ['The utilitarian objection that too many lives are saved', 'The libertarian objection that adults may choose', 'No objection applies'], 'Free consent is doubtful when poverty drives the choice.']],
      qj: [['売る人がみんな同意していても、臓器の市場を「堕落させる」と言う人がいるのはなぜ？', '体の一部を買えるものとしてあつかうと、だれかが害されるかとは別に、その意味と人の尊厳がそこなわれうるから', ['臓器は動かせないから', '医者がお金をもらうから', '市場はいつも値段を下げるから'], '堕落の反論は、売られるとそのものが何になるか、についての反論。'],
        ['ある国が、腎臓を提供した人に3000万ウォンを出します。調査では、売る人の多くは大きな借金をかかえています。ここでいちばん強い反論は？', '同意の反論：借金が、自由にはしない選択へ人をおしやるかもしれない', ['救われる命が多すぎるという功利主義の反論', '大人は選べるというリバタリアンの反論', 'どの反論もあてはまらない'], 'まずしさが選択を動かすとき、自由な同意はあやしくなる。']],
      x: [['Mill said a contract to sell oneself into slavery should not be enforced, even if freely made. Why does this matter for kidney sales?', 'It shows that even a defender of liberty can limit agreements that destroy a person’s future freedom', ['Mill supported all organ sales', 'Mill said slavery is a higher pleasure', 'It has nothing to do with bodies'], 'Mill’s own limit on liberty is often cited in organ debates.'],
        ['The WHO principles say the body and its parts should not be bought or sold. Which value does this mainly express?', 'Human dignity and protection of the poor from exploitation', ['Maximum total happiness at any cost', 'Pure freedom of contract', 'Lower hospital costs'], 'International rules lean on dignity and anti-exploitation.']],
      xj: [['ミルは、自分を奴隷として売る契約は、自由に結ばれても守らせるべきでないと言いました。これが腎臓の売買にとって大事なのはなぜ？', '自由を守る人でさえ、人の将来の自由をこわす合意は制限できると示すから', ['ミルはすべての臓器売買を支持した', 'ミルは奴隷になることを高い楽しみと言った', '体とは関係ない'], 'ミル自身の、自由への限りは、臓器の議論でよく引かれる。'],
        ['WHO の原則は、体とその一部は売り買いされるべきでないと言います。これがおもに表す価値は？', '人間の尊厳と、まずしい人を搾取から守ること', ['どんな代償でも幸せの合計を最大に', '完全な契約の自由', '病院の費用を下げること'], '国際的な決まりは、尊厳と搾取をふせぐことにたよる。']],
      f: { tr: 'Write a four-sentence policy proposal on kidney donation for your country. Say whether you allow payment, add one safeguard for consent, and explain which objection your safeguard answers.',
        trj: '自分の国の腎臓の提供について、4文の政策の提案を書く。対価をみとめるかどうか、同意を守る仕組みを1つ、その仕組みがどの反論に答えるかを説明する。',
        tm: 'I propose allowing a fixed, government-paid reward for living kidney donation, never a private price. To protect consent, donors must wait six months after counseling, show no debt pressure, and receive lifelong free health checks. This answers the consent objection, because poverty-driven, rushed decisions are screened out. It partly answers the corruption objection too, since no one can bid for organs and the reward is the same for everyone.',
        tmj: '生きている人の腎臓の提供に、民間の値段ではなく、政府が払う決まった謝礼をみとめることを提案する。同意を守るため、提供する人はカウンセリングのあと6か月待ち、借金の圧力がないことを示し、一生無料の健康診断を受ける。まずしさに追われた急な決定がふるい落とされるので、これは同意の反論に答える。だれも臓器にせり値をつけられず、謝礼はみな同じなので、堕落の反論にも一部答える。',
        refs: ['World Health Organization, Guiding Principles on Human Cell, Tissue and Organ Transplantation (WHA63.22, 2010)', 'The Declaration of Istanbul on Organ Trafficking and Transplant Tourism (2008, updated 2018)', 'Debra Satz, Why Some Things Should Not Be for Sale (2010)', 'John Stuart Mill, On Liberty (1859), Chapter V'] },
      ...RD(src('World Health Assembly, Resolution WHA63.22 "Human organ and tissue transplantation" (2010)', '世界保健総会 決議 WHA63.22「人の臓器と組織の移植」（2010年、英語）', 'https://apps.who.int/gb/ebwha/pdf_files/WHA63/A63_R22-en.pdf', 6,
          'What does the resolution urge member states to do? Which word in it expresses the idea that organs should not be sold?', '決議は、加盟国に何をするよう求めるか。臓器を売るべきでないという考えを表すのはどのことばか。'),
        src('The Declaration of Istanbul on Organ Trafficking and Transplant Tourism', '臓器取引と移植ツーリズムについてのイスタンブール宣言（英語）', 'https://www.declarationofistanbul.org/the-declaration', 15,
          'How does the Declaration define transplant commercialism? Which principle protects poor donors most directly?', '宣言は、移植の商業主義をどう定義するか。まずしい提供者をいちばん直接に守る原則はどれか。'),
        src('John Stuart Mill, On Liberty (1859), Chapter V, the passage on selling oneself as a slave', 'ミル『自由論』（1859年）5章 自分を奴隷として売ることについてのところ（英語）', GB(34901), 5,
          'Why does Mill say freedom does not include the freedom to give up freedom? Apply his reasoning to kidney sales: does it fit or not?', 'ミルはなぜ、自由には自由をすてる自由はふくまれないと言うか。その理屈を腎臓の売買にあてはめる。合うか、合わないか。'),
        tb('phil', '10.1', 'The Challenge of Bioethics', '10-1-the-challenge-of-bioethics', 53, 'Which principles of bioethics in the section apply to organ sales? Use two to argue one side.', '節の生命倫理の原則のうち、臓器の売買にあてはまるのはどれか。2つ使って、一方の側の主張をする。'),
        qp('phil', 10, RV, 15), qp('be', 9, AQ, 15)),
      px: [['What do most countries and the WHO say about buying organs?', 'Most countries ban it, and the WHO says the body and its parts should not be bought or sold.', 'International consensus against markets.'],
        ['What is unusual about Iran’s kidney system?', 'Since 1988 it has allowed paid living donation, run by patient associations with government payment rules.', 'Reports suggest its waiting list largely disappeared within a decade.'],
        ['Give the utilitarian argument for paid donation.', 'It saves lives that would otherwise be lost while waiting.', 'Counting lives saved.'],
        ['Give the libertarian argument.', 'Adults should be free to decide what to do with their own bodies.', 'Rights over oneself.'],
        ['Explain the two kinds of objections.', 'Consent: poverty may pressure the poor into selling. Corruption: some goods lose meaning or dignity when sold.', 'Studies found many Iranian sellers were poor and some regretted it.'],
        ['What does Debra Satz call some markets?', 'Noxious markets.', 'Markets that harm the vulnerable or undermine equal standing.']],
      pxj: [['多くの国と WHO は、臓器を買うことについて何と言うか。', '多くの国は禁止し、WHO は体とその一部は売り買いされるべきでないと言う。', '市場に反対する国際的な合意。'],
        ['イランの腎臓のしくみの、めずらしい点は何か。', '1988年から、患者の会と政府の支払いの決まりで、対価のある生体の提供をみとめている。', '10年ほどで待機の列がほぼなくなったと報じられた。'],
        ['対価のある提供への、功利主義の主張を書く。', '待つあいだに失われる命を救う。', '救われる命を数える。'],
        ['リバタリアンの主張を書く。', '大人は自分の体をどうするか自由に決めてよい。', '自分への権利。'],
        ['2種類の反論を説明する。', '同意：まずしさが、まずしい人を売ることへおしやるかもしれない。堕落：売られると意味や尊厳を失うものがある。', 'イランの売り手の多くはまずしく、悔やむ人もいたと調査は見つけた。'],
        ['デブラ・サッツは、ある種の市場を何と呼ぶか。', '有害な市場（ノクシャス・マーケット）。', '弱い人を害したり、対等な立場をくずしたりする市場。']]
    },
    lju7: {
      w: ['The veil of ignorance means choosing society’s basic rules without knowing what position you will have in it.',
        'Rawls’s difference principle allows inequalities only if they benefit the least advantaged members of society.',
        'Most groups in Frohlich and Oppenheimer’s experiments chose the highest average income with a guaranteed minimum for everyone.'],
      wj: ['無知のヴェールとは、自分がどの位置になるかを知らないまま、社会の基本の決まりを選ぶこと。',
        'ロールズの格差原理は、もっとも恵まれない人の利益になるときだけ、不平等をみとめる。',
        'フローリックとオッペンハイマーの実験では、ほとんどのグループが、全員に最低限を保障したうえで平均の収入を最も高くすることを選んだ。'],
      q: [['Why does the veil of ignorance make the chosen rules fair?', 'No one can design rules to favor their own position, because no one knows what that position will be', ['Because only experts choose', 'Because everyone is rich behind the veil', 'Because the rules are chosen by lottery'], 'Impartiality comes from not knowing who you will be.'],
        ['A school must choose a rule for sharing the best classrooms before classes are assigned. No teacher knows which class they will get. Which outcome would Rawls predict?', 'Teachers would choose rules that protect the class that would be worst off, such as a fair rotation', ['Each teacher would grab the best room for themselves', 'They would choose by seniority only', 'They would refuse to choose'], 'Not knowing your place leads to protecting the worst-off.']],
      qj: [['無知のヴェールで選ばれた決まりが公平になるのはなぜ？', '自分の位置がわからないので、だれも自分に有利な決まりを作れないから', ['専門家だけが選ぶから', 'ヴェールの向こうではみんなお金もちだから', '決まりをくじで選ぶから'], '自分がだれになるか知らないことから、かたよりのなさが生まれる。'],
        ['ある学校が、クラスの割りあての前に、いちばん良い教室の分け方を決めます。どの教師も、自分がどのクラスをもつか知りません。ロールズが予想する結果は？', 'いちばん不利になるクラスを守る決まり、たとえば公平な交代制を選ぶ', ['教師はそれぞれ一番良い部屋をとる', '年功だけで決める', '選ぶことをことわる'], '自分の位置を知らないと、いちばん不利な人を守るようになる。']],
      x: [['Hobbes described life without government as "solitary, poor, nasty, brutish, and short". How is Rawls’s original position different from Hobbes’s state of nature?', 'Rawls’s is an imagined fair choice situation for testing principles, not a description of war of all against all', ['They are exactly the same', 'Rawls believed people really lived behind a veil', 'Hobbes invented the veil of ignorance'], 'Both imagine a starting point, for different purposes.'],
        ['What did the experiments by Frohlich and Oppenheimer suggest about Rawls’s difference principle?', 'Real groups often preferred a high average with a guaranteed floor, not maximizing the worst-off position', ['Everyone chose Rawls’s rule exactly', 'No group could choose any rule', 'Groups chose complete equality'], 'Empirical tests can challenge a philosopher’s prediction.']],
      xj: [['ホッブズは、政府のない生活を「孤独で、まずしく、いやで、残酷で、短い」と書きました。ロールズの原初状態は、ホッブズの自然状態とどうちがう？', 'ロールズのものは、原理をためすための、想像上の公平な選択の場で、万人の万人に対する戦いの記述ではない', ['まったく同じ', 'ロールズは人が本当にヴェールの向こうに住んでいたと信じた', 'ホッブズが無知のヴェールを発明した'], 'どちらも出発点を想像するが、目的がちがう。'],
        ['フローリックとオッペンハイマーの実験は、ロールズの格差原理について何を示した？', '実際のグループは、いちばん不利な位置を最大にするより、最低限を保障した高い平均を好むことが多かった', ['全員がロールズの決まりそのものを選んだ', 'どのグループも決まりを選べなかった', 'グループは完全な平等を選んだ'], '実験は、哲学者の予想に問いを投げうる。']],
      f: { tr: 'Imagine choosing your country’s rule for university tuition from behind the veil of ignorance. Write four sentences: the rule you would choose, why it protects you if you turn out poor, what it costs if you turn out rich, and whether you think Rawls would agree.',
        trj: '無知のヴェールの向こうから、自分の国の大学の学費の決まりを選ぶと想像する。4文書く：選ぶ決まり、まずしい側になったときにそれがどう守るか、お金もちの側になったときに何を払うか、ロールズが賛成すると思うか。',
        tm: 'I would choose free tuition for students from low-income families, paid for by a small extra tax on high incomes. If I turn out poor, I can still study, which keeps fair equality of opportunity. If I turn out rich, I pay a little more tax but still live comfortably. I think Rawls would agree, because the inequality that remains benefits the least advantaged and keeps positions open to all.',
        tmj: 'わたしは、所得の低い家の学生の学費を無料にし、高い所得への少しの上乗せの税で払う決まりを選ぶ。まずしい側になっても学べるので、公正な機会の平等が保たれる。お金もちの側になれば少し多く税を払うが、それでも楽に暮らせる。残る不平等がもっとも恵まれない人の利益になり、地位をみんなに開いておくので、ロールズは賛成すると思う。',
        refs: ['John Rawls, A Theory of Justice (1971)', 'Thomas Hobbes, Leviathan (1651), Chapter XIII', 'Jean-Jacques Rousseau, Discourse on the Origin of Inequality (1755), Second Part', 'Norman Frohlich and Joe A. Oppenheimer, Choosing Justice: An Experimental Approach to Ethical Theory (1992)'] },
      ...RD(src('Thomas Hobbes, Leviathan (1651), Chapter XIII "Of the Natural Condition of Mankind"', 'トマス・ホッブズ『リヴァイアサン』（1651年）13章「人類の自然状態について」（英語）', GB(3207), 16,
          'Why does Hobbes think people without government would fight? Is a veil of ignorance a better starting point for thinking about justice? Why?', 'ホッブズは、政府のない人々がなぜ争うと考えるか。正義を考える出発点として、無知のヴェールの方が良いか。なぜか。'),
        src('Jean-Jacques Rousseau, Discourse on the Origin of Inequality (1755), the first third of the Second Part, from "The first man, who, after enclosing a piece of ground"', 'ジャン＝ジャック・ルソー『人間不平等起源論』（1755年）第2部の最初の3分の1、「土地に囲いをして」から（英語）', GB(11136), 40,
          'According to Rousseau, how did inequality begin? Would people behind Rawls’s veil accept the rules Rousseau describes?', 'ルソーによると、不平等はどう始まったか。ロールズのヴェールの向こうの人々は、ルソーの書く決まりを受け入れるだろうか。'),
        tb('be', '2.6', 'A Theory of Justice', '2-6-a-theory-of-justice', 15, 'Explain Rawls’s two principles in your own words, as the section presents them.', '節が示すロールズの2つの原理を、自分のことばで説明する。'),
        tb('phil', '11.3', 'Political Legitimacy and Duty', '11-3-political-legitimacy-and-duty', 24, 'How does social contract theory explain why we should obey laws? Where does Rawls fit?', '社会契約論は、なぜ法律に従うべきかをどう説明するか。ロールズはどこに入るか。'),
        qp('phil', 11, RV, 15)),
      px: [['When did Rawls publish A Theory of Justice?', 'In 1971.', 'One of the most influential books of the twentieth century.'],
        ['What is the original position?', 'An imagined situation in which people choose society’s basic rules from behind a veil of ignorance.', 'A thought experiment, not history.'],
        ['What do people not know behind the veil?', 'Whether they will be rich or poor, talented or not, male or female, healthy or sick, or which religion they will follow.', 'So no one can favor themselves.'],
        ['State Rawls’s two principles.', 'Equal basic liberties for all; inequalities only with fair equality of opportunity and only if they benefit the least advantaged (the difference principle).', 'Liberty first, then fair distribution.'],
        ['What did Frohlich and Oppenheimer find?', 'Most groups chose the highest average income with a guaranteed minimum for everyone, not Rawls’s rule.', 'Experiments from the 1980s and 1990s.'],
        ['How did Rousseau explain the start of inequality?', 'The first person who enclosed land and said "This is mine" and found people simple enough to believe him founded civil society and its inequalities.', 'Discourse on Inequality, Second Part.']],
      pxj: [['ロールズが『正義論』を出したのはいつか。', '1971年。', '20世紀でもっとも影響の大きい本の1つ。'],
        ['原初状態とは何か。', '人々が無知のヴェールの向こうから、社会の基本の決まりを選ぶ、想像の場。', '歴史ではなく思考実験。'],
        ['ヴェールの向こうで、人は何を知らないか。', 'お金もちかまずしいか、才能があるかないか、男か女か、健康か病気か、どの宗教を信じるか。', 'だからだれも自分を有利にできない。'],
        ['ロールズの2つの原理を書く。', 'みんなに平等な基本的自由。不平等は、公正な機会の平等があり、もっとも恵まれない人の利益になるときだけ（格差原理）。', 'まず自由、次に公正な分け方。'],
        ['フローリックとオッペンハイマーは何を見つけたか。', 'ほとんどのグループは、ロールズの決まりではなく、全員に最低限を保障して平均の収入をいちばん高くすることを選んだ。', '1980〜90年代の実験。'],
        ['ルソーは、不平等の始まりをどう説明したか。', '最初に土地を囲って「これはわたしのものだ」と言い、それを信じるほど素朴な人々を見つけた人が、市民社会とその不平等を始めた。', '『人間不平等起源論』第2部。']]
    },
    lju8: {
      w: ['Luck egalitarianism says inequalities from people’s choices can be fair, but those from brute luck, like birth, should be reduced.',
        'Rawls called the family you are born into morally arbitrary because you did nothing to deserve it.',
        'The libertarian view is that parents who earned wealth fairly have the right to give it to their children.'],
      wj: ['運の平等主義は、選択から来る不平等は公正でありうるが、生まれのような、むき出しの運から来るものはへらすべきだと言う。',
        'ロールズは、どの家に生まれるかを道徳的には偶然と呼んだ。自分が何かをしてそれに値したわけではないから。',
        'リバタリアンは、親が正しくかせいだ富なら、子にあたえる権利があると考える。'],
      q: [['Why would a luck egalitarian treat a gambling loss differently from a loss caused by a childhood illness?', 'The gambler chose the risk, while the sick child did not, so only the illness is brute luck that should be offset', ['Both are exactly the same kind of luck', 'Gamblers deserve more help', 'Illness is a choice'], 'The line between option luck and brute luck is the heart of the view.'],
        ['Two children apply for the same scholarship. One had private tutors since age five; the other worked part-time to support family. Which view would most support giving the second child extra weight?', 'Luck egalitarianism, because the difference in preparation comes mostly from birth, not choice', ['Libertarianism, because tutors were bought freely', 'Pure desert based only on test scores', 'No view would consider this'], 'Correcting for the luck of birth supports adjusting for background.']],
      qj: [['運の平等主義の人が、賭けで失ったものと、子どものときの病気で失ったものをちがうようにあつかうのはなぜ？', '賭ける人は危険を選んだが、病気の子は選んでいないので、病気だけが埋め合わせるべきむき出しの運だから', ['どちらもまったく同じ種類の運だから', '賭ける人はもっと助けを受けるべきだから', '病気は選択だから'], '選んだ運と、むき出しの運の線引きが、この考えの中心。'],
        ['2人の子が同じ奨学金に申しこみます。1人は5さいから家庭教師がつき、もう1人は家族を支えるためにアルバイトをしてきました。2人めに重みを足すことをいちばん支えるのは？', '準備のちがいはおもに選択ではなく生まれから来るので、運の平等主義', ['家庭教師は自由に買われたので、リバタリアニズム', 'テストの点だけによる純粋な功績', 'どの考えもこれを考えない'], '生まれの運を正すことは、背景に合わせた調整を支える。']],
      x: [['Paine proposed in 1797 that every young person receive a sum at age 21, paid from a tax on inheritances. What was his reason?', 'Land was once the common property of all, so those who inherit it owe the rest a share as compensation', ['He wanted to abolish all property', 'He thought young people were lazy', 'He wanted to reward only the rich'], 'Agrarian Justice links inheritance to a common inheritance of the earth.'],
        ['Sweden abolished its inheritance tax in 2004. Which practical worry about high inheritance taxes does this example connect to?', 'High taxes can push wealth abroad or into hiding, so they may raise little', ['Inheritance taxes are unconstitutional everywhere', 'Nobody leaves inheritances in Sweden', 'Taxes always raise more when higher'], 'The lecture mentions avoidance as a practical concern.']],
      xj: [['ペインは1797年、21さいになるすべての若者に、相続への税から一定のお金をわたすことを提案しました。理由は？', '土地はもともとみんなの共有だったので、それを相続する人は、ほかの人に埋め合わせとして分け前をおうから', ['すべての財産をなくしたかったから', '若者はなまけていると思ったから', 'お金もちだけに報いたかったから'], '『土地の正義』は、相続を、地球というみんなの遺産と結びつける。'],
        ['スウェーデンは2004年に相続税をなくしました。この例は、高い相続税についてのどんな実際の心配につながる？', '高い税は富を海外やかくれた所におしやり、あまり集まらないかもしれない', ['相続税はどこでも憲法違反だ', 'スウェーデンではだれも遺産をのこさない', '税は高いほどいつも多く集まる'], '講は、税のがれを実際の心配としてあげる。']],
      f: { tr: 'Propose an inheritance rule in four sentences: how much tax (if any), what happens to the money, one way it respects parents’ wishes, and one way it reduces the luck of birth.',
        trj: '相続の決まりを4文で提案する：税をどれだけかけるか（かけないか）、集めたお金をどうするか、親の願いを尊重する点を1つ、生まれの運をへらす点を1つ。',
        tm: 'Inheritances up to a generous amount, enough for a family home, are tax-free, and amounts above that are taxed at 30 percent. The revenue goes into a fund that gives every 20-year-old a starting grant for education, housing or a business. Parents can still leave their home and personal savings to their children without loss. At the same time, very large fortunes help every young person start life with something, so the luck of birth matters a little less.',
        tmj: '家族の家1軒分くらいの十分な額までの相続は非課税にし、それをこえる分に30%を課す。税収は、20さいのだれにでも、教育・住まい・起業のための出発のお金をわたす基金に入れる。親は、家と個人の貯金を、損なく子にのこせる。同時に、とても大きな財産が若者みんなの出発を助けるので、生まれの運の重みが少し小さくなる。',
        refs: ['Thomas Paine, Agrarian Justice (1797)', 'John Stuart Mill, Principles of Political Economy (1848), Book II, Chapter II', 'John Rawls, A Theory of Justice (1971), section 17', 'Ronald Dworkin, "What Is Equality? Part 2: Equality of Resources", Philosophy & Public Affairs (1981)'] },
      ...RD(src('Thomas Paine, Agrarian Justice (1797), the pamphlet itself, from "To preserve the benefits of what is called civilized life" (skip the editor’s introduction)', 'トマス・ペイン『土地の正義』（1797年）本文、「文明の暮らしと呼ばれるものの利益を保ち」から（編者の序はとばす、英語）', GB(31270), 50,
          'What does Paine propose to pay every person at 21 and at 50, and where does the money come from? Is his reason closer to Rawls or to Locke?', 'ペインは、21さいと50さいのすべての人に何を払うと提案し、お金はどこから来るか。かれの理由はロールズとロック、どちらに近いか。'),
        src('John Stuart Mill, Principles of Political Economy (1848), Book II, the section "Property in land different from property in Movables" (on bequest and inheritance)', 'ミル『経済学原理』（1848年）第2編「土地の所有は動産の所有とちがう」の節（遺贈と相続について、英語）', GB(30107), 9,
          'Mill separates the right of bequest from the right of inheritance. Explain the difference and why he limits one.', 'ミルは遺贈の権利と相続の権利を分ける。そのちがいと、なぜ一方を制限するのかを説明する。'),
        tb('mic', '15.4', 'Income Inequality: Measurement and Causes', '15-4-income-inequality-measurement-and-causes', 18, 'How is inequality measured in the section? Which causes are about luck and which about choices?', '節では、不平等をどうはかるか。どの原因が運についてで、どれが選択についてか。'),
        tb('mic', '15.5', 'Government Policies to Reduce Income Inequality', '15-5-government-policies-to-reduce-income-inequality', 15, 'What does the section say about inheritance or estate taxes? What trade-off does it describe?', '節は、相続税や遺産税について何と言うか。どんな取りかえを書いているか。'),
        qp('mic', 15, 'critical-thinking-questions', 15), qp('mic', 15, RV, 15)),
      px: [['How much inheritance tax did Samsung chairman Lee Kun-hee’s family announce in 2020?', 'About 12 trillion won, the largest in Korean history, paid in installments over five years.', 'Korea’s top rate is 50 percent.'],
        ['What are the top inheritance tax rates in Korea and Japan?', 'Korea 50 percent; Japan 55 percent.', 'Sweden abolished its tax in 2004.'],
        ['Explain "morally arbitrary".', 'Something you did nothing to deserve, like the family you are born into or your natural talents.', 'Rawls’s term.'],
        ['What is luck egalitarianism?', 'The view that inequalities from choices can be fair, but those from brute luck should be reduced.', 'It supports inheritance taxes.'],
        ['Give two arguments against high inheritance taxes.', 'Parents who earned wealth fairly may give it to their children; high taxes can push wealth abroad or into hiding.', 'Rights and practical worries.'],
        ['What did Paine propose in Agrarian Justice?', 'A national fund, paid from inheritances, giving every person a sum at 21 and a yearly pension from 50.', 'An early basic capital idea.']],
      pxj: [['2020年、サムスンの李健熙会長の家族は、どれだけの相続税を発表したか。', '約12兆ウォン。韓国の歴史で最大で、5年の分割で払う。', '韓国の最高税率は50%。'],
        ['韓国と日本の相続税の最高税率は。', '韓国50%、日本55%。', 'スウェーデンは2004年に税をなくした。'],
        ['「道徳的には偶然」を説明する。', '生まれる家や生まれつきの才能のように、自分が何かをして値したのではないもの。', 'ロールズのことば。'],
        ['運の平等主義とは何か。', '選択から来る不平等は公正でありうるが、むき出しの運から来るものはへらすべきだという考え。', '相続税を支える。'],
        ['高い相続税への反対の主張を2つ。', '正しくかせいだ親は子に富をあたえてよい。高い税は富を海外やかくれた所におしやりうる。', '権利と、実際の心配。'],
        ['ペインは『土地の正義』で何を提案したか。', '相続から集める国の基金で、すべての人に21さいで一定のお金を、50さいから毎年の年金をわたすこと。', '初期の「基礎資本」の考え。']]
    },
    lju9: {
      w: ['In justice debates, desert means getting what you have earned by effort or merit.',
        'A lottery gives everyone who qualifies an equal chance, which respects equality when claims are hard to rank.',
        'Korea’s cheongyak points reward need and long effort: years without a home, dependents and years of saving.'],
      wj: ['正義の議論で、功績（デザート）とは、努力や実力で自分がかせいだものを得ること。',
        'くじは、条件を満たすだれにでも同じチャンスをあたえ、言い分の順位がつけにくいときに平等を尊重する。',
        '韓国の請約の加点制は、必要と長い努力、つまり家のない年数、養う家族、貯めた年数に報いる。'],
      q: [['Why might a weighted lottery, like the old Dutch medical-school system, be fairer than pure grades?', 'Small grade differences may not show who will be a better doctor, so giving better students more tickets but no guarantee respects both merit and equal chance', ['Because grades are always wrong', 'Because doctors do not need knowledge', 'Because lotteries are cheaper to run'], 'It mixes desert with equal chance when fine distinctions are unreliable.'],
        ['A popular concert has 1,000 tickets and 50,000 fans. The organizer is choosing between first-come-first-served online and a lottery among registered fans. Which reason best supports the lottery?', 'Online speed rewards fast internet and bots rather than any real claim, so an equal chance is fairer', ['Lotteries always make more money', 'Fans prefer waiting in line', 'First-come rewards loyalty perfectly'], 'When no one has a stronger claim, equal chance is fair.']],
      qj: [['オランダの医学部の昔のしくみのような、重みつきのくじが、成績だけより公平になりうるのはなぜ？', '成績の小さな差では、だれが良い医者になるかわからないので、成績の良い人に多くのくじをあたえつつ保証はしないことで、実力と同じチャンスの両方を尊重するから', ['成績はいつもまちがっているから', '医者に知識はいらないから', 'くじの方が安く行えるから'], '細かい差があてにならないとき、功績と同じチャンスをまぜる。'],
        ['人気のコンサートのチケットが1000枚、ファンが5万人います。主催者は、ネットの先着順か、登録したファンのくじかを選んでいます。くじをいちばん支える理由は？', 'ネットの速さは、本当の言い分ではなく、速い回線やボットに報いるので、同じチャンスの方が公平', ['くじはいつももうかるから', 'ファンは列に並ぶのが好きだから', '先着順は忠誠に完全に報いるから'], 'だれも強い言い分をもたないとき、同じチャンスが公平。']],
      x: [['Aristotle wrote that choosing officials by lot is democratic and by election is oligarchic. What does this show about lotteries?', 'Lotteries were seen as a way to give every citizen an equal share in ruling', ['Lotteries were only for games', 'Elections were thought more equal', 'Athens never used lotteries'], 'In ancient Athens, lot expressed political equality.'],
        ['In Herodotus, Otanes praises rule by the many, where officials are chosen by lot and held to account. What fear does this answer?', 'That one ruler, or a few, would abuse power without being checked', ['That people would get bored', 'That there would be too many officials', 'That lotteries are too slow'], 'Lot and accountability guard against the abuse of power.']],
      xj: [['アリストテレスは、役人をくじで選ぶのは民主的で、選挙で選ぶのは寡頭的だと書きました。これはくじについて何を示す？', 'くじは、すべての市民に治めることへの同じ分け前をあたえる方法と見られていた', ['くじは遊びのためだけだった', '選挙の方が平等だと考えられた', 'アテネはくじを使わなかった'], '古代アテネで、くじは政治の平等を表した。'],
        ['ヘロドトスの中で、オタネスは、役人がくじで選ばれ責任を問われる、多くの人による支配をほめます。これはどんなおそれに答えている？', 'ひとりや少数の支配者が、止められずに権力を悪用すること', ['人々がたいくつすること', '役人が多すぎること', 'くじがおそすぎること'], 'くじと責任の問いは、権力の悪用をふせぐ。']],
      f: { tr: 'Design a rule for giving out 10 places in a popular free class with 100 applicants. Combine points and a lottery, and write four sentences on what each part rewards and why you mixed them.',
        trj: '人気の無料講座の10の席を、申しこんだ100人に分ける決まりを作る。点数とくじを組み合わせ、それぞれが何に報いるか、なぜまぜたかを4文で書く。',
        tm: 'Five places go to the applicants with the most points, given for need (no other chance to learn this skill) and effort (finishing the free online pre-course). The other five go by lottery among everyone who finished the pre-course. Points reward need and effort, which are real differences between applicants. The lottery gives everyone who made a basic effort an equal chance, because small differences in points are not a strong enough reason to exclude people.',
        tmj: '5席は、必要（この技能を学ぶほかの機会がない）と努力（無料のオンライン予習講座を終えた）でつけた点のいちばん高い人に。残りの5席は、予習講座を終えた全員のくじで。点数は、申しこんだ人のあいだの本当のちがいである必要と努力に報いる。くじは、基本の努力をした人みんなに同じチャンスをあたえる。点の小さな差は、人を外す理由として強くないから。',
        refs: ['Aristotle, Politics, Book VI, Chapter II, and Book IV', 'Herodotus, Histories, Book III, 80–82', 'Barry Schwartz, "Top Colleges Should Select Randomly From a Pool of \'Good Enough\'", The Chronicle of Higher Education (2005)'] },
      ...RD(src('Herodotus, Histories, Book III, 80–83, the debate of Otanes, Megabyzus and Darius on the best form of rule (Macaulay translation)', 'ヘロドトス『歴史』第3巻80〜83 オタネス・メガビュゾス・ダレイオスの、いちばん良い支配の形についての議論（マコーレー訳、英語）', GB(2707), 11,
          'Summarize each speaker’s view in one sentence. Which one mentions choosing by lot, and why?', 'それぞれの話し手の考えを1文でまとめる。くじで選ぶことにふれるのはだれで、なぜか。'),
        src('Aristotle, Politics, Book VI, Chapter II, on the features of democracy (Jowett translation)', 'アリストテレス『政治学』第6巻2章 民主制の特ちょう（ジョウエット訳、英語）', GB(6762), 7,
          'Which offices does Aristotle say a democracy fills by lot? Why does he connect lot with equality?', 'アリストテレスは、民主制ではどの役職をくじで決めると言うか。なぜくじを平等と結びつけるか。'),
        tb('be', '2.1', 'The Concept of Ethical Business in Ancient Athens', '2-1-the-concept-of-ethical-business-in-ancient-athens', 25, 'How did Athenians think about fairness and the common good? Connect one idea to choosing by lot.', 'アテネの人々は、公平さとみんなの利益をどう考えたか。考えを1つ、くじで選ぶことと結びつける。'),
        tb('phil', '11.2', 'Forms of Government', '11-2-forms-of-government', 19, 'Compare democracy with one other form in the section. Where would a lottery for offices fit?', '民主制と、節のほかの形を1つくらべる。役職のくじはどこに入るか。'),
        tb('be', '3.2', 'Weighing Stakeholder Claims', '3-2-weighing-stakeholder-claims', 18, 'How does the section suggest weighing competing claims? When would a lottery be a reasonable last step?', '節は、ぶつかる言い分をどう重みづけするよう勧めるか。くじが最後の手として理にかなうのはどんなときか。'),
        qp('phil', 4, RV, 15)),
      px: [['How does Korea’s cheongyak system give out new apartments?', 'Partly by points (years without a home, dependents, years of saving, up to 84 points) and partly by lottery.', 'A mix of desert and equal chance.'],
        ['What does "desert" mean in justice debates?', 'Getting what you have earned by effort or merit.', 'Points systems reward it.'],
        ['What value does a lottery express?', 'Giving everyone who qualifies an equal chance, when claims are hard to rank.', 'Equality of chance.'],
        ['How did Dutch medical schools use lotteries?', 'From the 1970s until 2017, many places were filled by a weighted lottery: higher grades gave more tickets but no guarantee.', 'Merit plus chance.'],
        ['What did Barry Schwartz propose?', 'That top universities choose randomly among all applicants who are clearly good enough.', 'To reduce stress and the advantage of expensive preparation.'],
        ['Give one criticism of lotteries.', 'They ignore real differences in effort and ability, and can feel unfair to those who lose.', 'Desert pushes back.']],
      pxj: [['韓国の請約は、新しいアパートをどう分けるか。', '一部は点数（家のない年数・養う家族・貯めた年数、最大84点）、一部はくじで。', '功績と同じチャンスのまぜ合わせ。'],
        ['正義の議論で「功績」とは何か。', '努力や実力で自分がかせいだものを得ること。', '点数制はそれに報いる。'],
        ['くじはどんな価値を表すか。', '言い分の順位がつけにくいとき、条件を満たすだれにでも同じチャンスをあたえること。', 'チャンスの平等。'],
        ['オランダの医学部は、くじをどう使ったか。', '1970年代から2017年まで、多くの席を重みつきのくじで決めた。成績が良いほどくじは多いが、保証はない。', '実力とチャンス。'],
        ['バリー・シュワルツは何を提案したか。', '名門大学は、十分に力のある申しこみ者みんなの中から、くじで選ぶべきだ。', 'ストレスと、高い準備の有利さをへらすため。'],
        ['くじへの批判を1つ。', '努力や力の本当のちがいを無視し、外れた人には不公平に感じられうる。', '功績からの反論。']]
    },
    lju10: {
      w: ['For Aristotle, telos is the purpose or end of something, and deciding who deserves it starts from that purpose.',
        'Officials kept Markus Rehm out because they were not sure whether his carbon-fiber prosthesis gave him an advantage.',
        'Following Aristotle, we first ask what the sport is for and which excellence it honors.'],
      wj: ['アリストテレスにとってテロスとは、ものごとの目的で、だれがそれに値するかは、その目的から考え始める。',
        '役員がマルクス・レームを外したのは、カーボンの義足が有利かどうか確信がもてなかったから。',
        'アリストテレスにならうと、まず、その競技は何のためにあり、どんなすぐれた力をたたえるのかを問う。'],
      q: [['Why did Aristotle say the best flutes should go to the best flute players, not the richest or noblest?', 'Because flutes exist to be played well, so giving them to the best players fits their purpose', ['Because good players pay more', 'Because rich people dislike music', 'Because flutes are cheap'], 'Distribution follows the purpose of the good.'],
        ['A chess tournament must decide whether a player may use a computer that reads moves aloud because the player is blind. Using telos, what question settles it?', 'Whether chess honors strategic thinking, which the device does not do for the player, or seeing the board, which is not the point', ['Which choice makes the most money', 'Which player is most famous', 'Whether the device is expensive'], 'Ask what excellence the game is meant to honor.']],
      qj: [['アリストテレスが、いちばん良い笛は、いちばんお金もちや身分の高い人ではなく、いちばん上手な笛ふきに、と言ったのはなぜ？', '笛は上手にふかれるためにあるので、いちばん上手な人にあたえることがその目的に合うから', ['上手な人は多く払うから', 'お金もちは音楽がきらいだから', '笛は安いから'], '分け方は、そのものの目的に従う。'],
        ['チェスの大会で、目の見えない選手が、手を読み上げるコンピュータを使ってよいかを決めなければなりません。テロスを使うと、何を問えば決まる？', 'チェスがたたえるのは、その機械が選手のかわりにはしない戦略の考えか、それとも要点ではない盤を見ることか', ['どの選択がいちばんもうかるか', 'どの選手がいちばん有名か', 'その機械は高いか'], 'その競技がどんなすぐれた力をたたえるためのものかを問う。']],
      x: [['In 2008, the Court of Arbitration for Sport let Oscar Pistorius try for the Olympics. On what grounds?', 'There was not enough evidence that his prostheses gave him an advantage', ['It proved his legs were slower', 'It said the Olympics must include everyone', 'It said running has no purpose'], 'The burden of proof decided the case.'],
        ['Aristotle says justice in distribution means giving equal things to equals and unequal things to unequals. What is the hard part in the Rehm case?', 'Deciding which differences between athletes are relevant to the sport’s purpose', ['Measuring the length of the jump', 'Counting how many athletes there are', 'Finding a stadium'], 'Relevance depends on purpose.']],
      xj: [['2008年、スポーツ仲裁裁判所は、オスカー・ピストリウスがオリンピックをめざすことをみとめました。理由は？', '義足が有利だという証拠が十分でなかったから', ['かれの足がおそいと証明されたから', 'オリンピックはだれでも入れるべきだと言ったから', '走ることに目的はないと言ったから'], '証明の責任が、この件を決めた。'],
        ['アリストテレスは、分ける正義とは、等しい人に等しいものを、等しくない人に等しくないものをあたえることだと言います。レームの場合、むずかしいのは何？', '選手のちがいのうち、どれがその競技の目的に関係するかを決めること', ['跳んだ長さをはかること', '選手が何人いるかを数えること', '競技場を見つけること'], 'どれが関係するかは、目的による。']],
      f: { tr: 'Choose a competition you know (a sport, a quiz show, a music contest). In four sentences, state its telos, name one tool or body difference that could raise a fairness question, and decide whether it should be allowed, using the telos.',
        trj: '知っている競技を1つ選ぶ（スポーツ、クイズ番組、音楽のコンクール）。4文で、そのテロスを書き、公平さの問題を生みうる道具や体のちがいを1つあげ、テロスを使って、みとめるべきかを決める。',
        tm: 'The telos of a marathon is to honor human endurance over a long distance. Running shoes with special carbon plates raise a fairness question, because they make runners more efficient. I would allow them only if every runner can get equivalent shoes, since the race still tests endurance when the tool is equal for all. If only a few could buy them, the race would partly reward wealth, not endurance, which goes against its purpose.',
        tmj: 'マラソンのテロスは、長い距離での人間の持久力をたたえること。特別なカーボンの板の入ったシューズは、走りを効率的にするので、公平さの問題を生む。道具がみんなに同じなら、レースはまだ持久力をためすので、すべての走者が同じようなシューズを手に入れられるときだけ、みとめる。少しの人しか買えないなら、レースは一部で持久力ではなくお金に報いることになり、目的に反する。',
        refs: ['Aristotle, Politics, Book III, Chapter XII', 'Aristotle, Nicomachean Ethics, Book I, Chapter VII and Book V, Chapters I–III', 'Court of Arbitration for Sport, Arbitration CAS 2008/A/1480 Pistorius v. IAAF (16 May 2008)'] },
      ...RD(src('Aristotle, Politics, Book III, Chapter XII, on who should get the best flutes (Jowett translation)', 'アリストテレス『政治学』第3巻12章 いちばん良い笛はだれに（ジョウエット訳、英語）', GB(6762), 6,
          'Restate Aristotle’s flute argument in your own words. Does it work for prosthetic legs in sport?', 'アリストテレスの笛の議論を、自分のことばで言いなおす。スポーツの義足にもあてはまるか。'),
        src('Aristotle, Nicomachean Ethics, Book I, Chapter VII (the function of a human being) and Book V, Chapters I–III (justice and distribution)', 'アリストテレス『ニコマコス倫理学』第1巻7章（人間のはたらき）と第5巻1〜3章（正義と分配）（英語）', GB(8438), 18,
          'What is the "function" argument? How does Book V say goods should be shared "according to merit"?', '「はたらき」の議論とは何か。第5巻は、ものを「値うちに応じて」どう分けるべきだと言うか。'),
        tb('be', '8.2', 'Accommodating Different Abilities and Faiths', '8-2-accommodating-different-abilities-and-faiths', 12, 'What counts as a reasonable accommodation in the section? Apply the idea to an athlete with a prosthesis.', '節では、何が合理的な配慮にあたるか。その考えを、義足の選手にあてはめる。'),
        tb('phil', '9.4', 'Virtue Ethics', '9-4-virtue-ethics', 26, 'How does virtue ethics use the idea of purpose (telos)? Give one example from the section.', '徳倫理は、目的（テロス）の考えをどう使うか。節から例を1つ。'),
        tb('be', '2.3', 'Comparing the Virtue Ethics of East and West', '2-3-comparing-the-virtue-ethics-of-east-and-west', 13, 'Compare Aristotle’s virtue ethics with Confucian ethics in one paragraph.', 'アリストテレスの徳倫理と、儒教の倫理を1段落でくらべる。'),
        tb('phil', '4.2', 'Classical Philosophy', '4-2-classical-philosophy', 37, 'Summarize Aristotle’s view of the good life from the section. How does it connect to his idea of telos?', '節から、アリストテレスの良い生き方の考えをまとめる。テロスの考えとどうつながるか。'),
        qp('be', 3, AQ, 15)),
      px: [['What did Markus Rehm achieve in 2014?', 'He won the German national long-jump championship against able-bodied athletes with 8.24 meters.', 'He lost his lower right leg in a wakeboarding accident.'],
        ['Why was he not selected for the European Championships?', 'Officials were not sure whether his carbon-fiber prosthesis gave him an advantage.', 'Before 2016 he had to prove it did not; a study could not settle it.'],
        ['What did CAS decide about Pistorius in 2008?', 'It allowed him to try for the Olympics, saying there was not enough evidence of an advantage.', 'A question of burden of proof.'],
        ['What is telos?', 'The purpose or end of something.', 'Aristotle’s key idea for justice.'],
        ['State Aristotle’s flute example.', 'The best flutes should go to the best flute players, because that is what flutes are for.', 'Purpose guides distribution.'],
        ['What question does the lecture say we must answer first about the long jump?', 'What is the sport for: honoring natural human ability, or skilled use of the body however it is built?', 'Purpose shapes fairness.']],
      pxj: [['2014年、マルクス・レームは何をなしとげたか。', '健常の選手を相手に、8メートル24でドイツの走り幅跳びの選手権に勝った。', '10代のとき、ウェイクボードの事故で右足のひざ下を失った。'],
        ['かれがヨーロッパ選手権に選ばれなかったのはなぜか。', '役員が、カーボンの義足が有利かどうか確信をもてなかったから。', '2016年の前には有利でないことを証明する必要があり、研究では決まらなかった。'],
        ['2008年、スポーツ仲裁裁判所はピストリウスについて何を決めたか。', '有利だという証拠が十分でないとして、オリンピックをめざすことをみとめた。', '証明の責任の問題。'],
        ['テロスとは何か。', 'ものごとの目的。', '正義についてのアリストテレスのかなめの考え。'],
        ['アリストテレスの笛の例を書く。', 'いちばん良い笛は、いちばん上手な笛ふきにあたえるべきだ。笛はそのためにあるから。', '目的が分け方を導く。'],
        ['走り幅跳びについて、まず答えるべきだと講が言う問いは何か。', 'その競技は何のためか：生まれつきの人間の力をたたえるのか、どんな体であれ体をうまく使う力をたたえるのか。', '目的が公平さを形づくる。']]
    },
    lju11: {
      w: ['Deontology says morality rests on duties and rules, not only on results.',
        'The German court held that killing innocent passengers to save others treats them as mere objects, violating human dignity.',
        'Kant’s principle of humanity forbids using any person merely as a means, even to save more people.'],
      wj: ['義務論は、道徳は結果だけでなく、義務と決まりにもとづくと言う。',
        'ドイツの裁判所は、ほかの人を救うために罪のない乗客を殺すことは、乗客を単なる物としてあつかい、人間の尊厳に反すると考えた。',
        'カントの人間性の原理は、もっと多くの人を救うためでも、人を単なる手段として使うことを禁じる。'],
      q: [['Why did about 87 percent of viewers vote "not guilty" for the pilot in the 2016 TV drama, even though the court had struck down the law?', 'Many people reason about results and saving more lives, while the court reasoned from human dignity, a duty-based view', ['The viewers had not seen the drama', 'The law required a not-guilty verdict', 'The pilot was a famous actor'], 'Public intuition and constitutional reasoning can follow different theories.'],
        ['A hospital could save five patients by taking the organs of one healthy visitor without consent. Why does almost everyone reject this, even utilitarians who accept the plane case?', 'It uses the visitor merely as a means, and allowing it would destroy trust in hospitals', ['Because five is not more than one', 'Because organs cannot be transplanted', 'Because the visitor is famous'], 'Kant’s principle, and rule-based thinking about trust, both reject it.']],
      qj: [['裁判所が法律を無効にしていたのに、2016年のテレビドラマで約87%の視聴者がパイロットに「無罪」と投票したのはなぜ？', '多くの人は結果ともっと多くの命を救うことで考えるが、裁判所は義務にもとづく考えである人間の尊厳から考えたから', ['視聴者はドラマを見ていなかったから', '法律が無罪を求めていたから', 'パイロットは有名な俳優だったから'], '人々の直感と憲法の理屈は、ちがう理論に従うことがある。'],
        ['ある病院は、健康な見舞い客1人から同意なしに臓器をとれば、患者5人を救えます。飛行機の場合をみとめる功利主義者もふくめ、ほぼだれもがこれを退けるのはなぜ？', '見舞い客を単なる手段として使い、ゆるせば病院への信頼がこわれるから', ['5は1より多くないから', '臓器は移植できないから', '見舞い客が有名だから'], 'カントの原理も、信頼についての規則の考えも、これを退ける。']],
      x: [['What is the first article of Germany’s Basic Law, on which the court relied?', 'Human dignity shall be inviolable', ['Freedom of the press', 'The right to own property', 'The duty to serve in the military'], 'Dignity comes first in the German constitution.'],
        ['Kant wrote that things have a price but persons have dignity. What follows for the shoot-down case?', 'Persons cannot be traded for a larger number, because dignity has no equivalent', ['Persons can be traded if the price is right', 'Only famous persons have dignity', 'Dignity applies only on the ground'], 'Dignity is beyond price and exchange.']],
      xj: [['裁判所がよりどころにした、ドイツの基本法の第1条は何？', '人間の尊厳は不可侵である', ['報道の自由', '財産をもつ権利', '軍に仕える義務'], '尊厳がドイツの憲法の最初に来る。'],
        ['カントは、物には値段があり、人には尊厳があると書きました。撃ち落としの場合に何が言える？', '尊厳にはかわりがないので、人は多くの数と取りかえられない', ['値段が合えば人は取りかえられる', '有名な人だけが尊厳をもつ', '尊厳は地上の人だけにある'], '尊厳は、値段と交換の外にある。']],
      f: { tr: 'Write a short court-style opinion (five sentences) on whether a state may shoot down a hijacked plane. Give the strongest argument from each side, then your decision and its main reason.',
        trj: '国がハイジャック機を撃ち落としてよいかについて、短い判決のような意見（5文）を書く。両方の側のいちばん強い主張を出し、自分の決定とおもな理由を書く。',
        tm: 'The question is whether a law may allow the military to shoot down a hijacked passenger plane to save people on the ground. Those for the law argue that the passengers will die anyway and that thousands more lives can be saved. Those against argue that the state would be deciding to kill innocent people, treating them as means, which violates their dignity. I decide that the law may not allow it in advance, because a state that may plan to kill innocent citizens loses the trust its authority depends on. Individual officers who act in an extreme emergency should still be judged with mercy.',
        tmj: '問いは、地上の人を救うために、ハイジャックされた旅客機を軍が撃ち落とすことを、法律でみとめてよいかである。法律に賛成する側は、乗客はどのみち死ぬし、何千もの命を余分に救えると主張する。反対する側は、国が罪のない人を殺すことを決め、かれらを手段としてあつかうことになり、尊厳に反すると主張する。国が罪のない市民を殺すことを前もって計画できるなら、その権威の土台である信頼を失うので、法律で前もってみとめてはならないと決める。ただし、極度の非常時に行動した個々の軍人は、情けをもって判断されるべきだ。',
        refs: ['Immanuel Kant, Groundwork of the Metaphysics of Morals (1785), First and Second Sections', 'Federal Constitutional Court of Germany, Judgment of 15 February 2006, 1 BvR 357/05 (Aviation Security Act)', 'John Stuart Mill, Utilitarianism (1861), Chapter V'] },
      ...RD(src('Immanuel Kant, Fundamental Principles of the Metaphysic of Morals (Groundwork, 1785), First Section, the opening pages on the good will (Abbott translation)', 'イマヌエル・カント『人倫の形而上学の基礎づけ』（1785年）第1章 はじめの善意志のところ（アボット訳、英語）', GB(5682), 12,
          'Why does Kant say a good will is good "in itself", not because of what it achieves?', 'カントはなぜ、善い意志は、なしとげることのためでなく「それ自体で」善いと言うか。'),
        src('Immanuel Kant, Fundamental Principles of the Metaphysic of Morals, Second Section, from "There is therefore but one categorical imperative" to the kingdom of ends', 'カント『人倫の形而上学の基礎づけ』第2章「それゆえ定言命法はただ1つしかない」から、目的の国まで（英語）', GB(5682), 40,
          'Copy Kant’s formula of humanity. Then apply it to the shoot-down law: who is being used merely as a means?', 'カントの人間性の定式を書き写す。それを撃ち落としの法律にあてはめる：だれが単なる手段として使われているか。'),
        src('John Stuart Mill, Utilitarianism (1861), Chapter V "Of the Connexion between Justice and Utility", the opening part on the kinds of injustice', 'ミル『功利主義』（1861年）5章「正義と功利のつながり」はじめの、不正義の種類のところ（英語）', GB(11224), 15,
          'How does Mill try to explain justice through utility? Would his view support the shoot-down law?', 'ミルは正義を功利でどう説明しようとするか。かれの考えは撃ち落としの法律を支えるだろうか。'),
        tb('be', '2.5', 'Deontology: Ethics as Duty', '2-5-deontology-ethics-as-duty', 14, 'Explain the categorical imperative as the section presents it, with one business example.', '節が示す定言命法を、仕事の例を1つ使って説明する。'),
        tb('phil', '9.3', 'Deontology', '9-3-deontology', 18, 'What is the difference between perfect and imperfect duties? Which kind is at stake in the plane case?', '完全義務と不完全義務のちがいは何か。飛行機の場合に問われているのはどちらか。'),
        qp('be', 6, AQ, 15)),
      px: [['What did Germany’s Aviation Security Act of 2005 allow?', 'The military, as a last resort, to shoot down a passenger plane that hijackers planned to use as a weapon.', 'Passed after the September 11 attacks.'],
        ['What did the Federal Constitutional Court decide on February 15, 2006?', 'It struck that part down, because killing innocent passengers to save others treats them as mere objects and violates human dignity.', 'Article 1 of the Basic Law.'],
        ['What is deontology?', 'The view that morality rests on duties and rules, not only on results.', 'Kant is its best-known defender.'],
        ['State Kant’s principle of humanity.', 'Always treat humanity, in yourself and others, as an end in itself, never merely as a means.', 'From the Groundwork, Second Section.'],
        ['How would a utilitarian answer the court?', 'If the passengers will die anyway and thousands on the ground can be saved, shooting is the lesser evil.', 'Results first.'],
        ['What happened with the 2016 TV drama?', 'Viewers voted on a pilot who shot down a hijacked plane; about 87 percent voted not guilty.', 'Law and public opinion differed.']],
      pxj: [['2005年のドイツの航空安全法は何をみとめたか。', 'ハイジャック犯が武器として使おうとする旅客機を、最後の手段として軍が撃ち落とすこと。', '9・11のあとにできた。'],
        ['2006年2月15日、連邦憲法裁判所は何を決めたか。', 'その部分を無効にした。ほかの人を救うために罪のない乗客を殺すことは、乗客を単なる物としてあつかい、人間の尊厳に反するから。', '基本法の第1条。'],
        ['義務論とは何か。', '道徳は結果だけでなく、義務と決まりにもとづくという考え。', 'カントがいちばん有名な支持者。'],
        ['カントの人間性の原理を書く。', '自分と他人の人間性を、いつも目的それ自体としてあつかい、決して単なる手段としてあつかわない。', '『基礎づけ』第2章から。'],
        ['功利主義者は裁判所にどう答えるか。', '乗客がどのみち死に、地上の何千人を救えるなら、撃つ方がまだ小さな悪だ。', '結果が先。'],
        ['2016年のテレビドラマで何が起きたか。', 'ハイジャック機を撃ち落としたパイロットについて視聴者が投票し、約87%が無罪とした。', '法と世論がちがった。']]
    },
    lju12: {
      w: ['Saving more lives rather than fewer was one of the few preferences shared almost everywhere in the game.',
        'The German commission ruled out choosing victims by age or sex, because every person has equal dignity whatever their features.',
        'What people prefer is a fact about them; whether a rule is right needs a reason that can be defended to everyone affected.'],
      wj: ['少ない命より多い命を助けることは、ゲームでほぼどこでも同じだった数少ない好みの1つ。',
        'ドイツの委員会は、年齢や性別で犠牲者を選ぶことを禁じた。特徴がどうであれ、だれもが同じ尊厳をもつから。',
        '人が何を好むかはその人たちについての事実。決まりが正しいかには、影響を受けるすべての人に説明できる理由がいる。'],
      q: [['Why did many people in surveys approve of cars that sacrifice their passenger to save more pedestrians, yet say they would not buy one?', 'They judged the rule good for everyone in general, but wanted their own family protected when they ride', ['They did not understand the questions', 'Such cars are cheaper', 'They wanted cars that never stop'], 'This is a social dilemma: what is best for all is not what each person chooses for themselves.'],
        ['A delivery robot on a crowded sidewalk must swerve either toward one adult or toward two children. A company proposes to program it to always hit the person who looks oldest. Which principle from this lecture rejects that rule?', 'In unavoidable accidents, machines must not choose victims by personal features such as age', ['Always follow the most popular answer in an online game', 'Always protect the robot’s owner first', 'Always protect property before people'], 'The German commission’s rule forbids choosing by age or sex.']],
      qj: [['調査で多くの人が、多くの歩行者を救うために乗客を犠牲にする車をよいとしながら、自分では買わないと答えたのはなぜ？', '決まりとしては全員にとってよいと考えたが、自分が乗るときは自分の家族を守ってほしかったから', ['問いがわからなかったから', 'そのような車は安いから', '決して止まらない車がほしかったから'], 'これは社会的ジレンマ。全員にいちばんよいことが、一人ひとりが自分のために選ぶこととちがう。'],
        ['混んだ歩道で、配達ロボットが、大人1人か子ども2人のどちらかの方へよけなければなりません。ある会社は「いつもいちばん年上に見える人にぶつかる」ようにしようと言います。この講のどの原則がその決まりを退ける？', '避けられない事故で、機械は年齢のような個人の特徴で犠牲者を選んではならない', ['ネットのゲームでいちばん多かった答えにいつもしたがう', 'いつもロボットの持ち主を先に守る', 'いつも人より物を先に守る'], 'ドイツの委員会の決まりは、年齢や性別で選ぶことを禁じる。']],
      x: [['A city council says: "Most residents told us they prefer self-driving buses that protect children first, so that will be our rule." What is the main weakness of this argument?', 'It moves straight from what people prefer to what is right, without a reason that respects everyone’s equal worth', ['Councils may never ask residents anything', 'Children never ride buses', 'Buses cannot be self-driving'], 'Describing preferences is not the same as justifying a rule.'],
        ['Bonnefon and colleagues warned that forcing all self-driving cars to be utilitarian might cost lives overall. Why?', 'If people refuse to buy such cars, fewer safer cars reach the road, and more people die in ordinary crashes', ['Utilitarian cars drive faster', 'Utilitarian cars cannot see pedestrians', 'The law would ban all cars'], 'A rule that people reject can lower adoption of a safer technology.']],
      xj: [['市議会が言います。「住民の多くが、子どもを先に守る自動運転バスを好むと答えたので、それを決まりにする」。この主張のいちばんの弱点は？', '人が好むことから、すべての人の同じ価値を重んじる理由なしに、すぐに何が正しいかへ進んでいる', ['議会は住民に何もたずねてはならない', '子どもはバスに乗らない', 'バスは自動運転にできない'], '好みを記述することは、決まりを正当化することと同じではない。'],
        ['ボヌフォンらは、すべての自動運転車を功利主義的にするよう強制すると、全体では命が失われうると警告しました。なぜ？', '人がそういう車を買わなければ、より安全な車が道に増えず、ふつうの事故でより多くの人が死ぬから', ['功利主義の車は速く走るから', '功利主義の車は歩行者が見えないから', '法律がすべての車を禁止するから'], '人がいやがる決まりは、より安全な技術が広まるのをおくらせうる。']],
      f: { tr: 'Write three rules for how a self-driving car should act in an unavoidable crash. For each rule, say whether it comes from counting results, from equal dignity, or from both, and name one person who might object.',
        trj: '避けられない事故で自動運転車がどう動くべきかについて、3つの決まりを書く。それぞれの決まりが、結果を数えることから来るか、同じ尊厳から来るか、両方かを書き、反対しそうな人を1人あげる。',
        tm: '1. Protect human life before animals and property (both: it saves what matters most, and every person has dignity). A pet owner might object when a dog is the only one in danger. 2. When all choices harm people, choose the path expected to injure the fewest (results). A passenger might object if the car steers so that the passenger is hurt. 3. Never choose victims by age, sex, wealth or health (equal dignity). Some Moral Machine players who wanted to spare children first would object.',
        tmj: '1. 動物や物より人の命を先に守る（両方：いちばん大事なものを救い、だれもが尊厳をもつ）。犬だけが危ないとき、飼い主は反対するかもしれない。2. どの道でも人がけがをするなら、けがをする人がいちばん少ないと見こまれる道を選ぶ（結果）。車が乗客の方を傷つけるようにかじを切るなら、乗客は反対するかもしれない。3. 年齢・性別・お金・健康で犠牲者を決して選ばない（同じ尊厳）。子どもを先に救いたいモラル・マシンのプレイヤーの一部は反対するだろう。',
        refs: ['Edmond Awad and others, "The Moral Machine experiment", Nature 563 (2018)', 'Jean-François Bonnefon, Azim Shariff and Iyad Rahwan, "The social dilemma of autonomous vehicles", Science 352 (2016)', 'Ethics Commission on Automated and Connected Driving (Germany), Report, June 2017, rules 7 and 9'] },
      ...RD(src('Jean-François Bonnefon, Azim Shariff and Iyad Rahwan, "The social dilemma of autonomous vehicles" (2016, arXiv version)', 'ボヌフォン、シャリフ、ラーワン「自動運転車の社会的ジレンマ」（2016年、arXiv 版、英語）', 'https://arxiv.org/abs/1510.03346', 28,
          'What did people say about utilitarian cars in general, and what did they say about buying one? Why do the authors call this a social dilemma?', '人々は功利主義的な車一般について何と言い、自分で買うことについては何と言ったか。著者たちがこれを社会的ジレンマとよぶのはなぜか。'),
        tb('phil', '8.1', 'The Fact-Value Distinction', '8-1-the-fact-value-distinction', 15, 'Explain the difference between a fact and a value. Is "most players spared the young" a fact or a value claim?', '事実と価値のちがいを説明する。「多くのプレイヤーが若い人を助けた」は事実の主張か、価値の主張か。'),
        tb('be', '10.4', 'Robotics, Artificial Intelligence, and the Workplace of the Future', '10-4-robotics-artificial-intelligence-and-the-workplace-of-the-future', 14, 'Which ethical questions about AI does the section raise? Which one is closest to the self-driving car problem?', '節は AI についてどんな倫理の問いをあげるか。自動運転車の問題にいちばん近いのはどれか。'),
        tb('phil', '10.3', 'Business Ethics and Emerging Technology', '10-3-business-ethics-and-emerging-technology', 21, 'Who should be responsible when an automated system causes harm: the maker, the owner, or the programmer? Use the section.', '自動のしくみが害を生んだとき、責任をもつべきはだれか（作った会社・持ち主・プログラマー）。節を使う。'),
        qp('be', 10, AQ, 15),
        qp('be', 1, AQ, 15)),
      px: [['What was the Moral Machine?', 'An online game launched at MIT in 2016 in which players chose whom a self-driving car with failed brakes should hit.', 'About 40 million decisions from 233 countries and territories were published in Nature in 2018.'],
        ['Name three preferences that were nearly universal in the Moral Machine.', 'Spare humans over animals, spare more lives rather than fewer, and spare the young over the old.', 'Their strength differed by culture.'],
        ['How did the East Asian cluster differ?', 'The preference for sparing the young over the old was weaker than in Western countries.', 'Culture shapes how strong a moral preference is.'],
        ['What did Germany’s 2017 ethics commission rule about unavoidable accidents?', 'Cars must not choose victims by personal features such as age or sex.', 'It chose equal dignity over majority taste.'],
        ['What is the difference between describing and deciding?', 'Describing says what people prefer; deciding says what is right and must give reasons.', 'A survey alone cannot settle a moral question.'],
        ['What social dilemma did Bonnefon and colleagues find?', 'People approved of cars that sacrifice passengers to save more people, but preferred to buy cars that protect their own passengers.', 'Each person’s choice differs from what is best for all.']],
      pxj: [['モラル・マシンとは何か。', 'ブレーキがこわれた自動運転車がだれにぶつかるべきかをプレイヤーが選ぶ、2016年に MIT が始めたネットのゲーム。', '233の国と地域から約4000万の判断が集まり、2018年に Nature に出た。'],
        ['モラル・マシンでほぼどこでも同じだった好みを3つ書く。', '動物より人を助ける、少ない命より多い命を助ける、お年よりより若い人を助ける。', 'その強さは文化でちがった。'],
        ['東アジアのまとまりはどうちがったか。', 'お年よりより若い人を助ける好みが、西洋の国より弱かった。', '文化が道徳の好みの強さを形づくる。'],
        ['ドイツの2017年の倫理委員会は、避けられない事故について何を決めたか。', '車は年齢や性別のような個人の特徴で犠牲者を選んではならない。', '多数の好みより同じ尊厳を選んだ。'],
        ['記述することと決めることのちがいは何か。', '記述は人が何を好むかを言う。決めることは何が正しいかを言い、理由を出さなければならない。', '調査だけでは道徳の問いは決まらない。'],
        ['ボヌフォンらはどんな社会的ジレンマを見つけたか。', '人々は、より多くの人を救うために乗客を犠牲にする車をよいとしたが、自分で買うなら乗客を守る車を選んだ。', '一人ひとりの選択が、全員にいちばんよいこととちがう。']]
    },
    lju13: {
      w: ['The ethics of care puts close relationships and the work of caring at the center of moral life.',
        'Confucius said that in his land uprightness means that father and son cover for each other, because family loyalty is part of being upright.',
        'An impartial view counts every person equally, so it gives no extra weight to one’s own family.'],
      wj: ['ケアの倫理は、親しい関係と、思いやって世話をすることを、道徳の生活の中心におく。',
        '孔子は、自分の国では父と子がおたがいのためにかくすことが正直だと言った。家族への忠実さが正直の一部だから。',
        '公平な（不偏的な）考えは、だれをも同じに数えるので、自分の家族に特別な重さを与えない。'],
      q: [['Why do Korea and Japan treat a relative who hides a criminal family member more mildly than a stranger who does the same?', 'The law accepts that asking people to betray close family is too much to demand', ['Relatives are never guilty of anything', 'Strangers commit more crimes', 'Family members cannot be found by police'], 'The law leaves room for the special duties of family.'],
        ['Your older sister, who is a nurse, confesses to you that she took small amounts of medicine from her hospital. A coworker is being blamed for it. Which answer best combines care for your sister with fairness to the stranger?', 'Urge your sister to tell the hospital herself and support her while she does, so the coworker is not punished for her act', ['Say nothing, because family always comes first', 'Post her confession online at once', 'Ask the coworker to take the blame'], 'Care for those close to you does not cancel duties to an innocent stranger.']],
      qj: [['韓国や日本が、犯罪をおかした家族をかくした親族を、同じことをした他人よりゆるくあつかうのはなぜ？', '親しい家族を裏切ることを人に求めるのは、求めすぎだと法がみとめるから', ['親族は何の罪もおかさないから', '他人の方が犯罪が多いから', '家族は警察に見つからないから'], '法は家族の特別な義務のための余地を残す。'],
        ['看護師の姉が、病院の薬を少しずつ持ち出したとあなたに打ち明けました。同僚がそのことで責められています。姉への思いやりと、知らない人への公平さを、いちばんうまく合わせる答えは？', '姉に自分で病院に話すようにすすめ、話すあいだ支える。同僚が姉の行為で罰せられないようにする', ['家族がいつも先なので何も言わない', '姉の打ち明けた話をすぐネットにのせる', '同僚に罪をかぶってもらう'], '近い人への思いやりは、罪のない他人への義務を消さない。']],
      x: [['In Plato’s Euthyphro, a son is on his way to prosecute his own father for a killing. How is this case like the sheep story, and how is it different?', 'Both ask whether duty to justice outweighs duty to a father; Confucius favored covering for the father, while Euthyphro favored prosecuting him', ['Both stories end with the father being executed', 'In both, the son is a judge', 'Neither story involves a crime'], 'Two ancient traditions faced the same question and leaned in opposite directions.'],
        ['In Mencius’s story, Shun lets his father be arrested but then gives up the throne and flees with him. What does this choice try to protect?', 'Both the law, which Shun does not block as king, and his duty as a son, which he keeps as a private person', ['Only the law, because Shun punishes his father himself', 'Only his power as king', 'Neither, because Shun does nothing'], 'Shun separates his public role from his private relationship.']],
      xj: [['プラトンの『エウテュプロン』では、息子が、人を死なせた自分の父をうったえに行くところです。この場面は羊の話とどこが同じで、どこがちがう？', 'どちらも正義への義務が父への義務にまさるかを問う。孔子は父のためにかくす方をとり、エウテュプロンは父をうったえる方をとった', ['どちらの話も父が死刑になって終わる', 'どちらも息子が裁判官', 'どちらの話にも罪は出てこない'], '2つの古代の伝統が同じ問いに向き合い、反対の方向にかたむいた。'],
        ['孟子の話で、舜は父が捕まるのを止めませんが、そのあと王の位をすてて父と逃げます。この選択は何を守ろうとしている？', '王として止めなかった法と、ひとりの人として守った子の義務の両方', ['舜が自分で父を罰するので、法だけ', '王としての力だけ', '舜は何もしないので、どちらも守らない'], '舜は公の役割と私の関係を分けている。']],
      f: { tr: 'Your best friend tells you they cheated on a scholarship exam, and another student lost the scholarship because of it. Write a short paragraph from each view: an impartial view, a Confucian view, and the ethics of care. Then say what you would do.',
        trj: 'いちばんの友だちが、奨学金の試験でカンニングしたとあなたに話した。そのせいで別の学生が奨学金をのがした。公平な（不偏的な）考え、儒家の考え、ケアの倫理のそれぞれから短い段落を書き、そのうえで自分ならどうするかを書く。',
        tm: 'Impartial view: the other student counts as much as my friend, and the scholarship went to the wrong person, so the truth should come out. Confucian view: loyalty to a close friend matters, but a good friend corrects a friend’s fault rather than hiding it forever, so I should first urge my friend to fix it. Ethics of care: I should keep caring for my friend while also caring about the harmed student, whose needs are real even if I do not know them. I would give my friend a few days to tell the school, offer to go with them, and tell the school myself only if they refuse.',
        tmj: '公平な考え：もう1人の学生も友だちと同じだけ数えられ、奨学金はまちがった人に行ったので、本当のことが明らかにされるべきだ。儒家の考え：親しい友への忠実さは大事だが、よい友は友のあやまちをずっとかくすのでなく正すので、まず友に直すようにすすめるべきだ。ケアの倫理：友を思いやりつづけながら、害を受けた学生のことも思いやるべきだ。知らない人でも、その必要は本物だ。わたしなら友に学校に話すための数日をあげ、いっしょに行くと申し出て、友がことわるときだけ自分で学校に話す。',
        refs: ['Confucius, Analects, Book XIII, 18 (trans. James Legge)', 'Mencius, Book VII, Part A, 35 (the story of Shun and his father)', 'Plato, Euthyphro (trans. Benjamin Jowett)', 'Carol Gilligan, In a Different Voice (1982)', 'Criminal Act of the Republic of Korea, Article 151; Penal Code of Japan, Article 105; Criminal Procedure Law of the People’s Republic of China (2012), Article 188'] },
      ...RD(src('Confucius, The Analects, Book XIII (Legge translation), including the Duke of She and the stolen sheep', '孔子『論語』第13篇（子路篇、レッグの英訳）。葉公と羊を盗んだ父の話をふくむ（英語）', GB(3330), 16,
          'Find the sheep passage. Then find two other sayings in this book about how a ruler or official should act. Do they fit the same idea of uprightness?', '羊の段を見つける。そのうえで、この篇から、君主や役人がどう行動すべきかについての言葉を2つ見つける。同じ正直さの考えに合うか。'),
        src('Plato, Euthyphro (Jowett translation), the dialogue from its opening to Euthyphro’s first definition of piety (skip the translator’s introduction)', 'プラトン『エウテュプロン』（ジャウエットの英訳）。対話の始めから、エウテュプロンの最初の「敬虔」の定義まで（訳者の序文はとばす、英語）', GB(1642), 15,
          'Why is Euthyphro prosecuting his own father, and why are his family angry? Whose side would Confucius take?', 'エウテュプロンはなぜ自分の父をうったえるのか。家族はなぜ怒っているのか。孔子ならどちらの側に立つか。'),
        tb('phil', '9.6', 'Feminist Theories of Ethics', '9-6-feminist-theories-of-ethics', 13, 'What does the ethics of care criticize in impartial theories? Give one example from the section.', 'ケアの倫理は、公平な理論の何を批判するか。節から例を1つあげる。'),
        tb('be', '2.2', 'Ethical Advice for Nobles and Civil Servants in Ancient China', '2-2-ethical-advice-for-nobles-and-civil-servants-in-ancient-china', 17, 'What do ren and li mean? How do they shape the duties of an official toward family and state?', '仁と礼は何を意味するか。それは役人の、家族と国への義務をどう形づくるか。'),
        tb('be', '7.1', 'Loyalty to the Company', '7-1-loyalty-to-the-company', 24, 'When should loyalty to a group give way to telling the truth? Compare a company with a family.', '集団への忠実さが、本当のことを言うことにゆずるべきなのはいつか。会社と家族をくらべる。'),
        qp('be', 7, AQ, 15),
        qp('be', 5, AQ, 15)),
      px: [['What did the lord boast about in the Analects?', 'That in his land people were so upright that a son testified against his father who had stolen a sheep.', 'Analects Book XIII.'],
        ['How did Confucius reply?', 'In his land, a father covers for his son and a son covers for his father, and uprightness lies in this.', 'Family loyalty is part of uprightness.'],
        ['What did Mencius imagine Shun would do if his father killed a man?', 'Not stop the arrest, but give up the throne and flee with his father on his back.', 'He separates public role and private duty.'],
        ['What do impartial theories say about family?', 'Everyone counts equally, so family members get no extra weight in moral reasoning.', 'Utilitarianism and Kantian ethics are impartial.'],
        ['What is the ethics of care?', 'A view, developed by Carol Gilligan and others, that puts close relationships and caring at the center of moral life.', 'A different tradition from impartial theories.'],
        ['How do Korea, Japan and China treat relatives of criminals?', 'Korea does not punish relatives who hide a family member; Japan may waive punishment; China does not force close relatives to testify in court.', 'Modern law keeps room for family duty.']],
      pxj: [['『論語』で、領主は何を自慢したか。', '自分の国の人はとても正直で、羊を盗んだ父のことを息子が証言したということ。', '『論語』第13篇。'],
        ['孔子はどう答えたか。', '自分の国では、父は子のためにかくし、子は父のためにかくす。正直はその中にある。', '家族への忠実さが正直の一部。'],
        ['孟子は、父が人を殺したら舜はどうすると考えたか。', '捕まえるのを止めず、王の位をすてて父を背負って逃げる。', '公の役割と私の義務を分ける。'],
        ['公平な（不偏的な）理論は家族について何と言うか。', 'だれもが同じに数えられるので、道徳の考えで家族に特別な重さはない。', '功利主義とカントの倫理は公平な理論。'],
        ['ケアの倫理とは何か。', 'キャロル・ギリガンらが育てた、親しい関係と思いやりを道徳の生活の中心におく考え。', '公平な理論とはちがう伝統。'],
        ['韓国・日本・中国は、犯罪者の親族をどうあつかうか。', '韓国は家族をかくした親族を罰しない。日本は刑を免除できる。中国は近い親族に法廷での証言を強制しない。', '現代の法も家族の義務の余地を残す。']]
    },
    lju14: {
      w: ['Intergenerational justice asks what is fair between generations, including people who are not yet born.',
        'The Korean court found the law unconstitutional because it set no targets for 2031 to 2049, leaving later generations without protection.',
        'Rawls’s just savings principle asks each generation to pass on fair institutions and enough resources, as it would want from earlier ones.'],
      wj: ['世代間の正義は、まだ生まれていない人をふくむ、世代と世代のあいだで何が公平かを問う。',
        '韓国の憲法裁判所は、法律が2031〜2049年の目標を定めず、あとの世代を守らないままにしたので、憲法に合わないとした。',
        'ロールズの正義にかなう貯蓄の原理は、それぞれの世代に、前の世代から受けたいと思うように、公正な制度と十分な資源を引きつぐよう求める。'],
      q: [['Why did the German court in 2021 say the climate law was partly unconstitutional?', 'It pushed too much of the burden of cutting emissions onto young people and future generations', ['It cut emissions too fast for factories', 'It was written in the wrong language', 'It gave children the right to vote'], 'Delaying cuts now forces much harder cuts on later lives.'],
        ['A town plans to pay for a new stadium by borrowing money that will be repaid over 60 years, mostly by people who are children now or not yet born. Which question from this lecture fits best?', 'Is it fair to place most of the cost on people who cannot yet vote on the plan?', ['Is the stadium painted a nice color?', 'Do adults like sports more than children?', 'Should only the mayor decide?'], 'This is intergenerational justice: future people bear costs they did not choose.']],
      qj: [['2021年にドイツの憲法裁判所が、気候の法律の一部を憲法に合わないとしたのはなぜ？', '排出をへらす負担を、若い人と将来の世代におしつけすぎていたから', ['工場にとって排出をへらすのが速すぎたから', 'まちがった言語で書かれていたから', '子どもに選挙権を与えたから'], '今へらすのをおくらせると、あとの人生にずっときびしい削減をおしつける。'],
        ['ある町が、新しい競技場を、60年かけて返すお金を借りて建てようとしています。返すのはおもに今の子どもや、まだ生まれていない人です。この講の問いでいちばん合うのは？', 'その計画にまだ投票できない人に、費用の大部分をおわせるのは公平か', ['競技場はきれいな色にぬられているか', '大人は子どもよりスポーツが好きか', '市長だけが決めるべきか'], 'これは世代間の正義。将来の人が、自分で選ばなかった費用をおう。']],
      x: [['Burke called society "a partnership not only between those who are living, but between those who are living, those who are dead, and those who are to be born." How does this support the climate rulings?', 'If society is a partnership across generations, the living may not use it up as if they were its only members', ['It shows that only the dead have rights', 'It means each generation should start from nothing', 'Burke wanted courts to stop all factories'], 'A cross-generation partnership gives future people a stake.'],
        ['In the Urgenda case, the Dutch government argued that emission targets belong to politics, not courts. How did the Supreme Court answer?', 'Courts may not choose the exact policy, but they must protect rights, so they can order the state to meet a minimum duty', ['Courts should write every climate law', 'Politics has no role in climate policy', 'The court agreed and refused to decide'], 'The court set a floor of 25 percent and left the means to the government.'],
        ['Some philosophers say we cannot know what future people will want. What reply does Rawls’s principle give?', 'Whatever they want, they will need fair institutions and a livable world, so we should pass those on', ['We should ask future people to vote now', 'We owe them nothing because they do not exist', 'We should save money but not care about nature'], 'Basic goods are useful for almost any life plan.']],
      xj: [['バークは社会を「生きている者のあいだだけでなく、生きている者、死んだ者、これから生まれる者のあいだの協同」とよびました。これは気候の判決をどう支える？', '社会が世代をこえた協同なら、生きている者は自分たちだけがその一員であるかのように使いきってはならない', ['死んだ者だけが権利をもつと示す', 'それぞれの世代は何もないところから始めるべきだという意味', 'バークは裁判所にすべての工場を止めてほしかった'], '世代をこえた協同は、将来の人にも取り分を与える。'],
        ['Urgenda の裁判で、オランダ政府は、排出の目標は裁判所でなく政治が決めることだと主張しました。最高裁はどう答えた？', '裁判所は細かい政策を選べないが、権利を守らなければならないので、国に最低限の義務を果たすよう命じられる', ['裁判所がすべての気候の法律を書くべき', '気候の政策に政治の役割はない', '裁判所は同意して判断をことわった'], '裁判所は25%という下限を決め、方法は政府にまかせた。'],
        ['将来の人が何を望むかはわからない、と言う哲学者もいます。ロールズの原理はどう答える？', '何を望むにせよ、公正な制度と住める世界が必要なので、それを引きつぐべきだ', ['将来の人に今投票してもらうべきだ', '存在しないので何も負っていない', 'お金はためるが自然は気にしなくてよい'], '基本的な財は、ほとんどどんな人生の計画にも役立つ。']],
      f: { tr: 'Imagine a council that speaks for people who will be born in 2100. Write a one-page letter from that council to today’s government. Make two requests and give a reason for each, using Rawls, Burke or one of the court rulings.',
        trj: '2100年に生まれる人の代わりに話す会議があると想像する。その会議から今の政府への手紙を1ページ書く。2つのお願いをし、それぞれにロールズ・バーク・判決のどれかを使った理由をつける。',
        tm: 'To the government of today: We cannot vote or protest, so we write through this council. First, we ask you to set emission targets for every year until you reach net zero, not only for the next few years. Korea’s Constitutional Court found in 2024 that leaving 2031 to 2049 empty pushes the hardest cuts onto us. Second, we ask you to keep the institutions that let people fix mistakes: free elections, independent courts and public data. Rawls’s just savings principle asks each generation to pass on fair institutions, as you would have wanted from those before you. Burke called society a partnership with those to be born; we are your partners. With hope, the council for 2100.',
        tmj: '今の政府へ。わたしたちは投票も抗議もできないので、この会議を通して書きます。第一に、数年先までだけでなく、実質ゼロになるまでの毎年の排出目標を決めてください。韓国の憲法裁判所は2024年に、2031〜2049年を空白にすると、いちばんきびしい削減がわたしたちにおしつけられるとしました。第二に、人がまちがいを直せる制度を守ってください。自由な選挙・独立した裁判所・公開されたデータです。ロールズの正義にかなう貯蓄の原理は、それぞれの世代に、自分が前の世代から受けたかったように、公正な制度を引きつぐよう求めます。バークは社会を、これから生まれる者との協同とよびました。わたしたちはあなたたちの協同者です。希望をこめて、2100年のための会議より。',
        refs: ['Supreme Court of the Netherlands, State of the Netherlands v. Urgenda Foundation, 20 December 2019, ECLI:NL:HR:2019:2007', 'Federal Constitutional Court of Germany, Order of 24 March 2021, 1 BvR 2656/18 and others (Climate Change Act)', 'Constitutional Court of Korea, Decision of 29 August 2024, 2020Hun-Ma389 and others (Carbon Neutrality Act)', 'John Rawls, A Theory of Justice (1971), section 44 "The Problem of Justice between Generations"', 'Edmund Burke, Reflections on the Revolution in France (1790)'] },
      ...RD(src('Supreme Court of the Netherlands, The State of the Netherlands v. Urgenda Foundation, judgment of 20 December 2019 (English translation), section 1 (summary) and section 8 (the political domain)', 'オランダ最高裁判所「オランダ国 対 Urgenda 財団」2019年12月20日判決（英訳）。1節（まとめ）と8節（政治の領域）（英語）', 'https://www.urgenda.nl/wp-content/uploads/ENG-Dutch-Supreme-Court-Urgenda-v-Netherlands-20-12-2019.pdf', 36,
          'Which rights did the court rely on, and why 25 percent? How did it answer the claim that courts should leave this to politics?', '裁判所はどの権利によったか。なぜ25%なのか。裁判所は政治にまかせるべきだという主張にどう答えたか。'),
        src('Edmund Burke, Reflections on the Revolution in France (1790), the passage "Society is indeed a contract … a partnership … between those who are living, those who are dead, and those who are to be born" (Works, vol. 3)', 'エドマンド・バーク『フランス革命の省察』（1790年）。「社会はたしかに契約である……生きている者、死んだ者、これから生まれる者のあいだの協同」の段（著作集3巻、英語）', GB(15679), 3,
          'What kind of contract does Burke say society is? Would he agree with the courts or with governments that delay?', 'バークは社会をどんな契約だと言うか。裁判所と、先のばしする政府のどちらに賛成しそうか。'),
        tb('phil', '10.2', 'Environmental Ethics', '10-2-environmental-ethics', 18, 'What duties to future generations does the section describe? Which view would support the Korean ruling?', '節は将来の世代へのどんな義務をえがくか。韓国の判決を支えるのはどの考えか。'),
        tb('be', '4.2', 'Sustainability: Business and the Environment', '4-2-sustainability-business-and-the-environment', 44, 'What does sustainability mean in the section? Name one business practice that shifts costs onto future people.', '節で持続可能性は何を意味するか。費用を将来の人に回す会社のやり方を1つあげる。'),
        qp('be', 4, AQ, 15),
        qp('mic', 12, 'critical-thinking-questions', 15)),
      px: [['What did the Dutch Supreme Court order in the Urgenda case?', 'That the government cut greenhouse gas emissions by at least 25 percent from 1990 levels by the end of 2020.', 'Decided on December 20, 2019, to protect the rights to life and family life.'],
        ['Why did Germany’s court rule against the climate law in 2021?', 'It pushed too much of the burden of cutting emissions onto young people and future generations.', 'Part of the law was unconstitutional.'],
        ['What was special about Korea’s ruling in August 2024?', 'It was the first top court in Asia to rule this way; the law lacked targets for 2031 to 2049.', 'Many plaintiffs were children and young people.'],
        ['What is intergenerational justice?', 'Fairness between people of different generations, including people not yet born.', 'Future people cannot vote, protest or bargain.'],
        ['What is Rawls’s just savings principle?', 'Each generation should pass on fair institutions and enough resources, as it would want from earlier generations.', 'A Theory of Justice, section 44.'],
        ['Give two objections to duties toward future generations.', 'We cannot know what future people will want, and we should care more about those alive today.', 'The lecture names both.']],
      pxj: [['Urgenda の裁判で、オランダの最高裁は何を命じたか。', '政府に、2020年末までに温室効果ガスの排出を1990年より少なくとも25%へらすこと。', '2019年12月20日、生命と家族生活の権利を守るため。'],
        ['2021年にドイツの裁判所が気候の法律に反対の判断をしたのはなぜか。', '排出をへらす負担を、若い人と将来の世代におしつけすぎていたから。', '法律の一部が憲法に合わないとされた。'],
        ['2024年8月の韓国の判決の何が特別だったか。', 'アジアのいちばん上の裁判所で初めてこう判断した。法律に2031〜2049年の目標がなかった。', 'うったえた人の多くは子どもと若者。'],
        ['世代間の正義とは何か。', 'まだ生まれていない人をふくむ、ちがう世代の人のあいだの公平さ。', '将来の人は投票も抗議も交渉もできない。'],
        ['ロールズの正義にかなう貯蓄の原理とは何か。', 'それぞれの世代は、前の世代から受けたいと思うように、公正な制度と十分な資源を引きつぐべきだ。', '『正義論』44節。'],
        ['将来の世代への義務への反論を2つ書く。', '将来の人が何を望むかはわからない。今生きている人をもっと大事にすべきだ。', '講は両方をあげる。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDQ(ID, ED, pick('q'), pick('qj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 人物・年代を思い出すだけの問いを、中身を問う問いに（2026-12-17 ひびき「人物とか年代はそんな大事ではないことがある。内容が」）。
// 答えが人名・年のものは中身の問いに書きかえ、問いの文に年がついているだけのものは年を消す（年そのものが要点・計算の問いはそのまま）。前の版の学生には前の問い
TW_EDR('phi115', '2027-03', {
  "lju14": {
    1: ["What did South Korea’s Constitutional Court decide?","The climate law was partly unconstitutional because it lacked targets for 2031–2049.",["Climate change does not exist.","Children may not bring cases to court.","All factories must close immediately."],"The Korean court found the law unconstitutional because it set no targets for 2031 to 2049, leaving later generations without protection."]
  }
}, {
  "lju14": {
    1: ["韓国の憲法裁判所は何を決めた？","2031〜2049年の目標がないので、気候の法律は一部憲法に反する。",["気候変動は存在しない。","子どもは裁判を起こせない。","すべての工場をすぐに閉める。"],"韓国の憲法裁判所は、法律が2031〜2049年の目標を定めず、あとの世代を守らないままにしたので、憲法に合わないとした。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('phi115', '2027-03', {
  "lju1": { q: {
    3: "Famous and wealthy people usually refuse hospital treatment, so including them in the rules would only waste the time of busy doctors",
    4: "Give the clean water first to the mayor's family and to town officials, so that they can stay healthy and keep running the town for everyone"
  }, x: {
    0: "Justice has nothing to do with scarcity, because rules about fairness apply in exactly the same way whether there are many machines or few",
    1: "Doctors and nurses who work long shifts in the hospital wards",
    2: "Because triage is always kept secret from the public, so societies only learn about it when a scandal appears in the news"
  } },
  "lju2": { q: {
    2: "Utilitarians never care about numbers, so the city should simply count how many people agree before it acts at all.",
    3: "It forbade any change to the law at all, so it protected the old system from people who wanted reform and kept the powerful in their places",
    4: "Workers do not really feel pain the way managers do, so their harm should count less in the happiness calculation"
  }, x: {
    0: "Whatever the king prefers on that day, since the ruler's own pleasure counts more than that of ordinary people in Bentham's calculation",
    1: "It was a punishment ordered by the court after his death, because his views on prisons and religion had made many powerful people in London very angry"
  } },
  "lju3": { q: {
    1: "He rejected happiness completely and put duty in its place.",
    3: "It made him give up philosophy for several years, and when he returned he simply repeated Bentham's ideas without changing anything in them at all",
    4: "Mill would ban all sports in public parks, because any activity that might lead to an injury harms society as a whole and must be stopped"
  }, x: {
    1: "Mill said that all laws are good, because the government always knows better than each driver what is best for that driver's own safety on the road"
  } },
  "lju4": { q: {
    0: "High prices are always illegal in a shortage, so the government must step in and fix every price at the level it had before the crisis.",
    1: "Free masks were given to tourists only, while citizens had to buy them online",
    3: "Poor people never need masks as much as rich people, so letting the market decide who gets them is always the fairest way",
    4: "Neither view applies to water at all, because water is a natural resource and nobody can own it, so the shop's new price simply has no meaning in this case and no one disagrees"
  }, x: {
    0: "The king set the price of grain each year, so the dealers were only following orders from the palace and could not be blamed for it",
    1: "High prices send a signal to factories that they should make more goods for the market"
  } },
  "lju5": { q: {
    1: "Fans should be forced by law to pay more to watch their favorite player in action.",
    2: "Talents do not really exist at all, since every skill is learned only by practice in school.",
    3: "Because forced labor is legal in many countries, so taxes are simply one more form of it that governments are allowed to use whenever they wish",
    4: "Donations to streamers are illegal in most countries, so the money should be taken away and returned to every viewer who sent it"
  }, x: {
    0: "He rejects it completely, because he thinks a person's body belongs to the community and the state",
    1: "Care ethics, which forbids the use of money in any close or caring relationship"
  } },
  "lju6": { q: {
    0: "Kidneys cannot be transplanted safely between people who are not close relatives.",
    3: "Because doctors are paid for the operation, which turns the whole hospital into a business that cares about money more than about the patients",
    4: "No objection applies here, because every seller signs a form and the money is very large"
  }, x: {
    0: "Mill supported all organ sales, so the slave case shows that any free agreement about the body should always be enforced",
    1: "Lower hospital costs and shorter waiting times for patients"
  } },
  "lju7": { q: {
    0: "A rule that forbids education beyond primary school, so that nobody can know too much",
    2: "No rules at all, letting each person keep whatever they earn by themselves",
    3: "Because only experts are allowed to choose the rules, and they always know which rules are best for everyone in society",
    4: "They would refuse to choose any rule at all and ask the principal to decide everything for them instead"
  }, x: {
    0: "They are exactly the same idea, since both describe how real people actually lived long ago before any government existed",
    1: "No group could choose any rule at all, because the members never agreed on anything during the experiment"
  } },
  "lju8": { q: {
    0: "The view that everyone should gamble regularly, so that luck alone decides how much each person ends up owning",
    3: "Illness is really a choice, since children could avoid getting sick if they were careful, so both losses should be treated the same",
    4: "No view would consider this at all, because test scores are the only fair measure of what a student deserves"
  }, x: {
    0: "He wanted to abolish all property, so the payment was only a first step toward taking away everyone's land"
  } },
  "lju9": { q: {
    2: "Wealth and high income, so that people who pay more get the best homes",
    3: "Because grades are always wrong about students, so it is better to ignore them completely and let pure chance decide everything about who becomes a doctor in the country",
    4: "Fans really prefer waiting in long lines, so a lottery gives them more time to enjoy the excitement before the concert"
  }, x: {
    0: "Athens never actually used lotteries for any public office, so this was only a theory",
    1: "That people would get bored with politics and stop voting in elections"
  } },
  "lju10": { q: {
    1: "He was too old to compete under the official age rules of those events.",
    2: "Which country is the richest and can pay for the best training?",
    3: "Because flutes are very cheap to make, so it does not matter much who receives them in the end",
    4: "Which player is the most famous, how many fans they have online, and whether the tournament will sell many more tickets if that player is allowed to take part"
  }, x: {
    0: "It proved that his legs were slower than those of the runners without prostheses",
    1: "Finding a stadium that is large enough for both kinds of athletes to compete in on the same day"
  } },
  "lju11": { q: {
    0: "The scientific study of dinosaurs and other animals that lived long ago",
    1: "The law was far too expensive for the army, so the court decided it could never be paid for by the state.",
    3: "The pilot was played by a famous actor, so viewers voted for the actor they liked instead of thinking carefully about the case",
    4: "Because the visitor is famous, and the hospital would lose a lot of money if the news came out"
  }, x: {
    1: "Only famous persons have dignity, so ordinary passengers may be traded for others"
  } },
  "lju12": { q: {
    2: "The majority is always wrong, so the rule should be the opposite of what it prefers.",
    3: "Such cars are much cheaper to buy than others, so people expected that they would buy one later anyway when prices fell",
    4: "Always protect property before people, since damaged cars and buildings cost more to repair"
  }, x: {
    0: "Children never ride buses on their own in this city, so the rule will not actually change anything in practice for anyone",
    1: "The new law would ban all cars from city streets at once, so nobody could drive anywhere at all and traffic would simply stop"
  } },
  "lju13": { q: {
    1: "He said that sheep cannot really be stolen, because animals belong to everyone in the village.",
    3: "Strangers commit more crimes than relatives, so the law treats them more harshly in general",
    4: "Post her confession online at once, so that everyone knows the whole truth and the hospital has to act quickly against her"
  }, x: {
    0: "In both stories the son is a judge who must decide the case in court, so they show that judges should never hear cases about their own family members",
    1: "Only his power as king, which he wanted to keep by running away before anyone could take it from him by force"
  } },
  "lju14": { q: {
    0: "Justice decided by grandparents for the whole family, in line with old customs",
    1: "Climate change does not exist, so the government's climate law should be removed completely.",
    3: "It gave children the right to vote in national elections, which the constitution does not allow",
    4: "Should only the mayor decide, without asking the city council or the residents?"
  }, x: {
    0: "It shows that only the dead have rights, so the living must always follow the wishes of their ancestors in every decision",
    1: "Courts should write every climate law themselves, because politicians cannot be trusted to protect anyone's rights at all",
    2: "We should ask future people to vote now, by using surveys of today's children about what they will want later"
  } }
}, {
  "lju1": { q: {
    3: "有名な人やお金もちは、ふつう病院の治療をことわるので、決まりに入れても医者の時間をむだにするだけだから",
    4: "町を動かし続けてもらうために、まず町長の家族と役所の人たちに先にきれいな水をあげて、のこりをみんなで分ける"
  }, x: {
    1: "病院で毎日はたらいている医者や看護師",
    2: "トリアージはいつも人に知らせずに行われるので、ニュースで問題になったときにだけ社会がそれを知ることになるから"
  } },
  "lju2": { q: {
    2: "1万人が少し幸せになるだけでは、幸せの合計が少なすぎて、ひとりを追い出すほどの得にならない。",
    3: "法律をどんなふうにでも変えることを禁じたので、改革をのぞむ人たちから古いしくみを守り、強い者をそのままの地位にとどめたから"
  }, x: {
    0: "とても不確かだけれど、もし起これば強くて長く続くかもしれない、ひとりだけのための楽しみ",
    1: "刑務所や宗教についての考えでロンドンのえらい人たちをとても強くおこらせたので、死んだあとに裁判所が罰としてそう命じた"
  } },
  "lju3": { q: {
    3: "うつのせいで何年も哲学をやめてしまい、もどってきたときには、ベンサムの考えを何も変えずにそのままくり返しただけだったから",
    4: "ミルは、けがにつながるかもしれないものは社会全体への害なので、公園でのスケートボードもふくめて、すべてのスポーツを禁止する"
  }, x: {
    1: "シートベルトは高い楽しみの一つなので、ミルの考えでは、国がすべての人にそれを味わわせるよう法律で義務づけることは正しいことだから"
  } },
  "lju4": { q: {
    0: "品不足のときの高い値段はいつも法律違反なので、国がすぐに入って、すべての値段を前の水準にもどさなければならない。",
    3: "非常時には値段がいつも下がっていくので、お金もちもまずしい人も、同じように必要なだけマスクを買えるようになるから",
    4: "水は自然のものでだれのものでもないので、市場の考えも平等主義も、どちらもペットボトルの水にはまったくあてはまらず、2つが対立することもない"
  }, x: {
    0: "その年の穀物の値段は王が決めていたので、商人は宮殿の命令にしたがっただけで、責められるべきではなかったから",
    1: "高い値段は、工場にもっとたくさんの品物を作るように知らせる、市場の合図になるということ"
  } },
  "lju5": { q: {
    1: "ファンには法律で、好きな選手を見るためにもっと払わせるべきだ。",
    2: "才能というものはそもそもなく、どんな力も学校での毎日のくり返しの練習だけで身につくものだから。",
    3: "強制労働は多くの国で合法とされているので、税はその一つの形にすぎず、政府は好きなときにいつでもそれを使ってよいと考えるから",
    4: "投げ銭はほとんどの国で違法なので、そのお金はとりあげて、送ってくれた見る人一人ひとりに返さなければならない"
  }, x: {
    0: "まったくみとめず、人の体は自分のものではなく、共同体や国のものだと論じる",
    1: "親しい関係やケアの場面でお金を使うことを禁じる、ケアの倫理"
  } },
  "lju6": { q: {
    0: "腎臓は、親せきどうしでなければ安全に移植できないということ。",
    3: "臓器は一度とり出すとほかの人の体に動かすことができないので、市場で売り買いしても、だれのためにもならないから",
    4: "売る人はみんな書類に名前を書いているので、どの反論もここにはあてはまらない"
  }, x: {
    0: "体とはまったく関係がなく、奴隷の話は昔の仕事の決まりについてだけのこと"
  } },
  "lju7": { q: {
    0: "小学校より上の教育を禁じて、だれも知りすぎないようにする決まり",
    1: "不平等は、どんなものでもいつもすべて禁止されなければならない。",
    2: "決まりを何も作らず、かせいだものはすべて自分のものにする",
    3: "専門家だけが決まりを選んでよいことになっていて、かれらはいつも何が正しいかを知っているから",
    4: "だれがどのクラスをもつかは、年功だけで決め、長くいる先生から順によい教室をとる"
  }, x: {
    0: "まったく同じもので、どちらも政府ができる前の大昔に、人がじっさいにどう暮らしていたかをくわしく書いたもの",
    1: "実際のグループは、最低限の保障も平均もまったく気にせず、全員がまったく同じ額をもらう完全な平等を選んだ"
  } },
  "lju8": { q: {
    0: "平等というものはいつも不運な人のためだけにあるので、運のよい人はそれを気にしなくてよいという考え",
    1: "どの家族も、じつはまったく同じだけのものをもっているから",
    3: "病気も、子どもが気をつけていればふせげたので、じつは選択であり、どちらの損もまったく同じにあつかうべきだから"
  }, x: {
    0: "若者はなまけていると思ったので、お金をわたして働くようにはげまし、町と国全体をもっと元気にしたかったから",
    1: "相続税は、どの国でも憲法に反するとされているので、集めることがまったくできない"
  } },
  "lju9": { q: {
    2: "お金をたくさんもっていることや、毎年の高い収入と貯金",
    3: "医者には知識がまったくいらないので、成績を見る意味はなく、くじで選んでもだれが医者になってもじつは同じことだから。どの学生も能力はまったく同じで、ちがいはないから",
    4: "くじにすると主催者はいつもたくさんもうかるので、ファンのことを考えなくても、その方がよい方法になるから"
  }, x: {
    0: "くじは、市民がお祭りの日に楽しむための遊びとしてだけ使われていたものだった",
    1: "役人の数が多くなりすぎて、町のお金がまったくたりなくなること"
  } },
  "lju10": { q: {
    2: "どの国がいちばん豊かで、よい練習や道具にたくさんお金をかけられるか？",
    3: "笛は安く作れるので、だれがもらっても大したちがいはなく、上手な人にあげても問題ないから",
    4: "その機械がどれくらい高いものか、そして大会のお金で、同じ機械をほかの選手全員にも買ってあげられるかどうか"
  }, x: {
    1: "両方の選手が同じ日にいっしょに使える、とても大きな競技場を見つけること"
  } },
  "lju11": { q: {
    0: "大昔の地球にいた恐竜や、ほかの古い生きものについての研究",
    1: "軍には撃ち落とすための飛行機が一機もなかったので、その法律を守ることが、そもそもできなかったから。",
    2: "「行為の結果だけが大事で、より多くの人を救えるなら、どんなことをしてもよい」",
    3: "法律そのものが、こういう場合のパイロットは無罪にするよう、はっきりと文章で求めていたので、視聴者はそれにしたがっただけだから",
    4: "その見舞い客がとても有名な人で、ニュースになると病院の評判が悪くなるから"
  }, x: {
    0: "報道と表現の自由を守ること",
    1: "有名な人だけが尊厳をもつので、ふつうの乗客は取りかえられる"
  } },
  "lju12": { q: {
    2: "好みは文化によってちがわないので、どの国でも同じ答えになるとは限らないから。",
    3: "そのような車はほかの車よりずっと安いので、値段がもっと下がってからあとで買えばよいと考えたから"
  }, x: {
    0: "子どもはひとりでバスに乗ることがないので、その決まりは実際にはまったく何も変えず、意味がない",
    1: "功利主義の車はほかの車よりずっと速く走るので、事故がそのぶんふえて、より多くの人が死ぬことになるから"
  } },
  "lju13": { q: {
    1: "羊はもともと村みんなのものなので、だれにも盗むことはできないと言った。",
    3: "他人のほうが家族よりも犯罪をすることが多いので、法はかれらをきびしくするから",
    4: "同僚にそのまま罪をかぶってもらい、姉のことはだれにも話さずに、自分の家族だけをしっかり守る"
  }, x: {
    0: "どちらの話でも息子が裁判官の役をしていて、裁判官は自分の家族がかかわる裁判を担当してはいけない、ということだけを示している",
    1: "王としての力と地位だけで、だれかにうばわれる前に逃げて守ろうとした"
  } },
  "lju14": { q: {
    1: "気候変動はそもそも存在しないので、国の気候の法律はすべてなくすべきだ。",
    2: "まだ投票できない人や生まれていない人のことは、すべて無視する",
    4: "市長だけが、議会や住民の意見を聞かずに、ひとりですべて決めるべきか"
  }, x: {
    0: "死んだ者だけが権利をもっているので、生きている者はいつも祖先の願いにしたがうべきだ、ということを示す",
    1: "気候の政策に政治の役割はまったくなく、すべての目標と細かい政策を、裁判所だけが決めなければならない、と答えた",
    2: "将来の人はまだこの世に存在しないので、わたしたちはかれらに何ひとつ負っていない"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('phi115', '2027-03', {
  "lju1": {"now":["Hospitals set rules for who gets a scarce organ or ICU bed first.","Utilitarian thinking asks how to save the most lives with limited resources. Triage rules still face this hard question."],"nowj":["病院が、足りない臓器や集中治療室のベッドをだれに先に回すかの決まりを作る。","功利主義は、限られた資源でいちばん多くの命を救う方法を問う。トリアージの決まりは今も、このむずかしい問いに向き合う。"]},
  "lju2": {"now":["A city decides on a policy by adding up costs and benefits for everyone affected.","Bentham said the right act brings the greatest happiness for the greatest number. Cost-benefit analysis still follows his idea."],"nowj":["市が、影響を受ける全員の費用と便益を足して政策を決める。","ベンサムは、最大多数の最大幸福をもたらす行いが正しいと言った。費用便益分析は今も、彼の考えに従う。"]},
  "lju3": {"now":["You choose a hard book over an easy video because it feels more worthwhile.","Mill said some pleasures are higher than others. Debates about quality versus quantity of happiness still continue."],"nowj":["かんたんな動画より、むずかしい本のほうが価値があると感じて選ぶ。","ミルは、より高い快楽があると言った。幸せの質と量をめぐる議論は今も続く。"]},
  "lju4": {"now":["During a shortage, sellers raise prices sharply and people call it unfair.","Price gouging pits market efficiency against fairness in a crisis. Governments still debate whether to cap prices in emergencies."],"nowj":["品不足のとき、売り手が値段を大きく上げ、人々が不公平だと言う。","便乗値上げは、危機のときの市場の効率と公平さを対立させる。政府は今も、非常時に値段の上限を決めるかを議論する。"]},
  "lju5": {"now":["Fans argue whether a superstar's huge salary is deserved.","Nozick argued free exchanges can justify big inequalities. Whether such pay is fair is still debated."],"nowj":["スター選手の巨額の給料がふさわしいか、ファンが議論する。","ノージックは、自由な交換は大きな不平等を正当化しうると論じた。そうした報酬が公平かは今も議論される。"]},
  "lju6": {"now":["A country debates whether to pay organ donors to shorten waiting lists.","Selling kidneys could save lives but may exploit the poor. Some things are still kept out of markets for moral reasons."],"nowj":["国が、待機を減らすため臓器提供者にお金を払うかを議論する。","腎臓の売買は命を救いうるが、貧しい人を搾取するかもしれない。今も、道徳の理由で市場から外されるものがある。"]},
  "lju7": {"now":["A team designs rules for a game before knowing which side they'll play.","Rawls asked us to choose rules behind a veil of ignorance about our own place. Fair rules are still those you'd accept from any position."],"nowj":["チームが、どちらの側でプレーするか知る前にゲームの決まりを作る。","ロールズは、自分の立場を知らない無知のヴェールの後ろで決まりを選べと言った。公平な決まりは今も、どの立場からでも受け入れられるものだ。"]},
  "lju8": {"now":["People debate whether large inheritances should be taxed more heavily.","Some see the luck of birth as unearned and argue for taxing it. Inheritance tax still divides views on fairness."],"nowj":["大きな相続にもっと税をかけるべきか、人々が議論する。","生まれの運は自分で得たものでないとして、課税を主張する人がいる。相続税は今も、公平についての見方を分ける。"]},
  "lju9": {"now":["A popular apartment uses both a points system and a lottery for applicants.","Lotteries treat equal claims fairly when goods are scarce. Mixing merit and chance is still a way to share scarce things."],"nowj":["人気のマンションが、応募者に点数制とくじの両方を使う。","くじは、品物が足りないとき対等な権利を公平に扱う。実績と運を混ぜることは今も、足りないものを分ける方法だ。"]},
  "lju10": {"now":["Sports bodies debate which prosthetics or body traits are fair in competition.","Rehm's case asks what the purpose of a sport is. Fair rules still depend on what an activity is meant to reward."],"nowj":["スポーツ団体が、どの義足や体の特徴が競技で公平かを議論する。","レームの例は、スポーツの目的が何かを問う。公平な決まりは今も、その活動が何をたたえるためのものかで決まる。"]},
  "lju11": {"now":["Officials plan what to do if a drone threatens a crowded stadium.","Germany's court ruled the state cannot kill innocents to save others. Limits on sacrificing some for many are still debated."],"nowj":["ドローンが満員のスタジアムを脅かした場合の対応を、担当者が計画する。","ドイツの裁判所は、他の人を救うために国が無実の人を殺すことはできないとした。多くのために一部を犠牲にする限界は今も議論される。"]},
  "lju12": {"now":["Car makers program how self-driving cars respond in unavoidable crashes.","The Moral Machine found people disagree across cultures on whom cars should protect. Moral choices are still being written into code."],"nowj":["自動車会社が、さけられない事故で自動運転車がどう反応するかをプログラムする。","モラル・マシンは、車がだれを守るべきかで文化ごとに考えが分かれると見つけた。道徳の選択は今も、プログラムに書きこまれている。"]},
  "lju13": {"now":["A whistleblower must choose between loyalty to family or company and telling the truth.","Confucius valued family loyalty over reporting a father's theft. Conflicts between loyalty and justice still arise."],"nowj":["内部告発者が、家族や会社への忠誠と真実を言うことのどちらかを選ばなければならない。","孔子は、父の盗みを訴えるより家族への忠誠を重んじた。忠誠と正義の対立は今も起こる。"]},
  "lju14": {"now":["Young people sue governments over climate policy that affects their future.","The Urgenda ruling held a state responsible for protecting future generations. Justice for people not yet born is still a growing legal question."],"nowj":["若者が、自分たちの将来に関わる気候政策で政府を訴える。","ウルヘンダ判決は、国に将来の世代を守る責任があるとした。まだ生まれていない人への正義は今も、広がる法の問いだ。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('phi115', '2027-03', {
  "lju1": {"1":["A hospital has one ventilator and two patients with exactly the same chance of survival. Many triage guidelines said the fairest way to choose is…","A lottery",["Wealth","Fame","Who complains loudest"],"Guidelines used a lottery when patients were truly equal, because no other feature gave a fair reason to choose."],"3":["A famous singer asks to get the last ventilator ahead of others. Why did many guidelines forbid choosing patients by wealth or fame?","Those features say nothing about who can be saved and would treat people as unequal in worth",["Rich people never need ventilators","Famous and wealthy people usually refuse hospital treatment, so including them in the rules would only waste the time of busy doctors","Hospitals cannot know who is rich"],"Fair triage uses medical facts, not social status."]},
  "lju2": {"1":["A farmer says animals' pain does not count because they cannot reason or speak. What did Bentham argue about animals?","Their suffering matters because they can feel pain.",["They have no moral importance at all.","Only animals that can speak matter.","Animals should be allowed to vote."],"Bentham asked not whether animals can reason or talk, but whether they can suffer; since they can, their pain counts."]},
  "lju3": {"0":["A city wants to ban adults from eating unhealthy food in their own homes. What does Mill's harm principle say?","Society may limit a person’s freedom only to prevent harm to others.",["Society may limit freedom whenever it makes people happier.","People must never harm themselves.","Only the government may decide what is harmful."],"Mill’s harm principle says society may limit a person’s freedom only to prevent harm to others."]}
}, {
  "lju1": {"1":["病院に人工呼吸器が1台、助かる見こみがまったく同じ患者が2人。多くのトリアージの指針は、いちばん公平な選び方は…","くじ",["お金","有名さ","いちばん大きな声で文句を言う人"],"患者が本当に同じときは、選ぶための公平な理由がほかにないので、指針はくじを使った。"],"3":["有名な歌手が、最後の人工呼吸器をほかの人より先にほしいと言う。多くの指針が、富や名声で患者を選ぶのを禁じたのはなぜ？","それはだれが救えるかと関係がなく、人の価値に差をつけることになるから",["お金もちは人工呼吸器がいらないから","有名な人やお金もちは、ふつう病院の治療をことわるので、決まりに入れても医者の時間をむだにするだけだから","病院はだれがお金もちかわからないから"],"公平なトリアージは、社会の地位ではなく医学の事実を使う。"]},
  "lju2": {"1":["農家が、動物は考えも話もできないから、その痛みは数に入らないと言う。ベンサムは動物について何を論じた？","痛みを感じるのだから、その苦しみも大事だ。",["道徳的にはまったく大事でない。","話せる動物だけが大事だ。","動物にも選挙権を与えるべきだ。"],"ベンサムは、動物が考えたり話したりできるかではなく、苦しめるかを問うた。苦しめるのだから、その痛みも数に入る。"]},
  "lju3": {"0":["ある市が、大人が自分の家で体に悪い食べ物を食べるのを禁じたい。ミルの危害原理は何と言う？","社会が人の自由を制限してよいのは、ほかの人への害をふせぐ時だけだ。",["人をより幸せにするなら、いつでも自由を制限してよい。","人は決して自分を害してはならない。","何が害かは政府だけが決める。"],"ミルの危害原理は、社会が人の自由を制限してよいのは、ほかの人への害をふせぐときだけだと言う。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('phi115', '2027-03', {"lju7":{"2":["Groups choose a rule for sharing income without knowing their own future position. Rawls predicted they would make the worst-off as well off as possible. If real people care about both a safety net and rewards for effort, which rule would they likely pick?","The highest average income with a guaranteed minimum for everyone",["Complete equality of income","No rules at all, so each person keeps everything they earn by their own work","Exactly Rawls's rule"],"Most groups in Frohlich and Oppenheimer's experiments chose a high average with a guaranteed floor."],"x":{"1":["A philosopher predicts what people would choose behind a veil of ignorance. In experiments, real groups behind a similar veil often chose a different rule. What does this show?","Experiments can test a philosopher's prediction about what people would choose.",["Experiments prove the whole theory of justice is wrong, so it should not be studied.","Philosophers never make predictions.","The groups were confused."],"Rawls's claim about what people would choose is a prediction, so it can be checked; the result challenges the prediction, not every part of the theory."]}}}, {"lju7":{"2":["グループが、自分の将来の立場を知らないまま、収入を分ける決まりを選ぶ。ロールズは、いちばん不利な人をできるだけよくする決まりを選ぶと予想した。人が、安全のための下支えと、がんばりへのごほうびの両方を大事にするなら、どの決まりを選びそう？","全員に最低限を保障したうえで、平均の収入をいちばん高くする",["収入を完全に同じにする","決まりを何も作らず、自分でかせいだものはすべて自分のものにする","ロールズの決まりそのもの"],"フローリックとオッペンハイマーの実験では、ほとんどのグループが、最低限を保障した高い平均を選んだ。"],"x":{"1":["ある哲学者が、無知のヴェールの向こうで人が何を選ぶかを予想する。実験で、似たヴェールの向こうの実際のグループは、ちがう決まりを選ぶことが多かった。これは何を示す？","人が何を選ぶかという哲学者の予想は、実験で確かめられる。",["実験で正義の理論のすべてがまちがいだと証明されたので、もう学ぶ必要はない。","哲学者は予想をしない。","グループが混乱していた。"],"人が何を選ぶかというロールズの主張は予想なので、確かめられる。結果が問うのはその予想で、理論のすべてではない。"]}}});
