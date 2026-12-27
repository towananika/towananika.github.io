/* ECO 120 経済心理学 2027年3月版（2026-12-12、授業の物差し「全科目を95%に」の3月版の11こめ。BIO 110 と同じ形）。
   1月版・2月版がなかった科目なので、なぜ・問い・初見・書く課題と講の課題・期末30を1つの版で入れる。
   12月版から変えるもの（合格線・本文は同じ）：
   ・どの問いにも「なぜ」（w / wj）。各講に2問足して5問（q / qj。1問は「なぜ」、1問は初めて見る場面で使う問い）
   ・期末だけの初見の問いを各講2つ（lep1・lep14 は3つ）＝30（x / xj）。期末は30問
   ・ためしてみよう（tr）と見本の答え（tm）、講ごとの原典（refs）
   ・学習目標の1〜3つめの言い方を上げる（TW_EDG。2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
   ・講の課題：📜 原典（Kahneman と Thaler のノーベル賞講演・ノーベル財団の解説・Smith『道徳感情論』『国富論』・Hume『人間本性論』・Locke『統治二論』・
     Norton ほか「IKEA 効果」・英国下院のコンコルド答弁（1974）・Bacon『ノヴム・オルガヌム』・Laplace『確率の哲学的試論』・Darwin『人間の由来』・
     Mackay『狂気とバブル』・Le Bon『群衆心理』・Böhm-Bawerk『資本の積極理論』・Franklin『富に至る道』・英国の臓器提供法（2019）と説明書・
     MINDSPACE（英国内閣府ほか 2010）・世界幸福度報告 2019 第4章・Aristotle『ニコマコス倫理学』）と
     📘 教科書（OpenStax の Principles of Economics 3e・Psychology 2e・Organizational Behavior・Introductory Statistics 2e・Principles of Finance・
     Principles of Marketing の節と章末の問い）。書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。
     分は語数からの見積もり（教科書は約150語/分、今の文書は約130語/分、古い原典は約120語/分、章末の問いは15分）。原典と教科書は英語。
     古い原典は、その時代の見方（かたよりをふくむ）もふくめて読む。投資の売り買いはすすめない。 */
(() => {
  const ID = 'eco120', ED = '2027-03', PM = 10;
  const BK = {
    eco: ['Principles of Economics 3e', 'principles-economics-3e'], psy: ['Psychology 2e', 'psychology-2e'], ob: ['Organizational Behavior', 'organizational-behavior'],
    st: ['Introductory Statistics 2e', 'introductory-statistics-2e'], fin: ['Principles of Finance', 'principles-finance'], mk: ['Principles of Marketing', 'principles-marketing']
  };
  const OS = b => 'https://openstax.org/books/' + BK[b][1] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax『${BK[b][0]}』${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = { 'review-questions': 'Review Questions', 'critical-thinking-questions': 'Critical Thinking Questions', 'personal-application-questions': 'Personal Application Questions',
    'chapter-review-questions': 'Chapter Review Questions', 'managerial-decision-exercises': 'Managerial Decision Exercises', 'critical-thinking-case': 'Critical Thinking Case',
    'management-skills-application-exercises': 'Management Skills Application Exercises', practice: 'Practice', homework: 'Homework', problems: 'Problems',
    'critical-thinking-exercises': 'Critical Thinking Exercises', 'applied-marketing-knowledge-discussion-questions': 'Applied Marketing Knowledge: Discussion Questions' };
  const RQ = ['Answer each question in two or three sentences in your own words (or work each problem on paper) before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから（計算の問いは紙で解いてから）、章を見直す。'];
  const qp = (b, ch, kind, m) => [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, RQ[0], 'tb'],
    [`OpenStax『${BK[b][0]}』第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const IA = id => 'https://archive.org/details/' + id;
  const KAH = (part, partj, m, q, qj) => src(`Daniel Kahneman, "Maps of Bounded Rationality: A Perspective on Intuitive Judgment and Choice," Nobel Prize Lecture (2002), ${part}`,
    `ダニエル・カーネマン「限定合理性の地図：直観による判断と選択」ノーベル賞講演（2002年）${partj}（英語）`, 'https://www.nobelprize.org/uploads/2018/06/kahnemann-lecture.pdf', m, q, qj);
  const THA = (part, partj, m, q, qj) => src(`Richard H. Thaler, "From Cashews to Nudges: The Evolution of Behavioral Economics," Nobel Prize Lecture (2017), ${part}`,
    `リチャード・セイラー「カシューナッツからナッジへ：行動経済学の歩み」ノーベル賞講演（2017年）${partj}（英語）`, 'https://www.nobelprize.org/uploads/2018/01/thaler-lecture.pdf', m, q, qj);
  const TMS = (part, partj, m, q, qj) => src(`Adam Smith, The Theory of Moral Sentiments (1759; Dublin printing of 1777), ${part}`, `アダム・スミス『道徳感情論』（1759年。1777年ダブリン版）${partj}（英語）`, GB(67363), m, q, qj);
  const MS = (part, partj, m, q, qj) => src(`Paul Dolan, Michael Hallsworth, David Halpern, Dominic King and Ivo Vlaev, MINDSPACE: Influencing Behaviour through Public Policy (Cabinet Office and Institute for Government, 2010), ${part}`,
    `ポール・ドーラン、マイケル・ホールズワースほか『MINDSPACE：公共政策で行動に働きかける』（英国内閣府・政府研究所、2010年）${partj}（英語）`, 'https://www.instituteforgovernment.org.uk/sites/default/files/publications/MINDSPACE.pdf', m, q, qj);
  const RV = 'review-questions', CTQ = 'critical-thinking-questions', PAQ = 'personal-application-questions', CRQ = 'chapter-review-questions', MDE = 'managerial-decision-exercises',
    CTC = 'critical-thinking-case', MSA = 'management-skills-application-exercises', CTE = 'critical-thinking-exercises', AMK = 'applied-marketing-knowledge-discussion-questions';
  const D = {
    lep1: {
      w: ['Loss aversion means a loss feels stronger than a gain of the same size; it does not mean people never take risks.',
        'Facing a sure loss, many people gamble because the chance of losing nothing feels worth the risk of losing more.',
        'The feeling does not disappear when you learn about it, so a rule written in advance protects you when the feeling arrives.'],
      wj: ['損失回避とは、損が同じ大きさの得より強く感じられること。人がリスクをまったくとらないという意味ではない。',
        '確実な損に向き合うと、多くの人は賭けを選ぶ。何も失わずにすむかもしれないことが、もっと失う危険に見合うように感じるから。',
        '知っても気持ちは消えない。だから、気持ちが来る前に書いておいたルールが、そのときの自分を守る。'],
      q: [['Why do many investors sell a winning stock too early but hold a losing stock too long?', 'Selling the winner locks in a pleasant gain, while selling the loser would turn a paper loss into a painful, real one', ['Because losing stocks always recover', 'Because winning stocks are taxed at 100 percent', 'Because investors cannot see their gains'], 'Selling a loser means admitting the loss, and losses hurt about twice as much.'],
        ['A phone company tells customers who want to leave: "If you go, you will lose the 2,000 bonus points you have collected." Which idea from this lecture does the message use?', 'Loss aversion: losing points you already have feels worse than never having earned them', ['The gambler’s fallacy', 'The IKEA effect', 'Present bias'], 'The message frames leaving as a loss, which feels stronger than an equal gain.']],
      qj: [['多くの投資家が、上がった株は早く売りすぎ、下がった株は長く持ちすぎるのはなぜか。', '上がった株を売れば気持ちのよい得が確定し、下がった株を売れば、紙の上の損が痛い本物の損になるから', ['下がった株はいつも元にもどるから', '上がった株には100%の税がかかるから', '投資家は自分の得が見えないから'], '下がった株を売ることは損を認めること。損は約2倍いたい。'],
        ['ある携帯電話会社は、やめたいという客に「おやめになると、ためた2,000ポイントを失います」と伝えます。このメッセージが使っている、この講の考えは？', '損失回避：もう持っているポイントを失うのは、はじめからもらわないより悪く感じる', ['ギャンブラーの誤り', 'IKEA 効果', '現在バイアス'], 'やめることを「損」として見せている。損は同じ大きさの得より強く感じる。']],
      x: [['Kahneman’s lecture asks about two people. A is told her wealth went from 4 million to 3 million; B is told hers went from 1 million to 1.1 million. Who is happier today, and what does this show?', 'B is probably happier, though A is richer: we judge changes from a reference point, not total wealth', ['A is happier, because she has more money', 'They are equally happy, because both have millions', 'Neither can feel anything about money'], 'Prospect theory: gains and losses are felt relative to where we started.'],
        ['In 1777 Adam Smith wrote that "pain … is a more pungent sensation than pleasure." Which modern idea does this line come closest to?', 'Loss aversion: bad outcomes are felt more strongly than good ones of the same size', ['The law of supply and demand', 'Compound interest', 'The default effect'], 'Old observers noticed the same asymmetry that Kahneman and Tversky measured.'],
        ['A friend says: "I will set a stop rule now: if this stock falls 20 percent below what I paid, I will review my reasons in writing before deciding." Why is a rule like this useful against loss aversion?', 'It is decided calmly in advance, so the decision does not depend only on the painful feeling at the moment of loss', ['It guarantees the stock will rise again', 'It removes all risk from investing', 'It means you never have to think again'], 'Rules set before the feeling arrives help you notice it instead of being pushed by it. (This is about decisions, not advice to buy or sell.)']],
      xj: [['カーネマンの講演は2人について問います。A は資産が400万から300万になったと告げられ、B は100万から110万になったと告げられました。今日しあわせなのはどちらで、これは何を示すか。', 'A のほうがお金持ちでも、たぶん B のほうがしあわせ。人は全体の資産ではなく、出発点からの変化で判断する', ['A。お金が多いから', '同じ。2人とも何百万もあるから', 'どちらもお金について何も感じない'], 'プロスペクト理論：得と損は、出発点からくらべて感じられる。'],
        ['1777年、アダム・スミスは「痛みは…喜びよりも鋭い感覚である」と書きました。この一文にいちばん近い今の考えは？', '損失回避：わるい結果は、同じ大きさのよい結果より強く感じられる', ['需要と供給の法則', '複利', 'デフォルト効果'], '昔の観察者も、カーネマンとトヴェルスキーがはかった同じかたよりに気づいていた。'],
        ['友だちが言います。「いまルールを決めておく。この株が買った値段から20%下がったら、決める前に理由を紙に書いて見直す。」このようなルールが損失回避に役立つのはなぜか。', '落ち着いているときに前もって決めるので、損をしたときのいたい気持ちだけで決めなくてすむ', ['株がまた上がることを保証するから', '投資のリスクがすべてなくなるから', 'もう二度と考えなくてよくなるから'], '気持ちが来る前に決めたルールは、気持ちに押されるのではなく、気持ちに気づく助けになる（売り買いのすすめではない）。']],
      f: { tr: 'For one week, notice three moments when you felt a small loss more strongly than you expected: a lost coupon, a price that went up, a seat someone else took. Write each one down with what you did next. Then write five sentences: was the loss bigger in your feelings than in money or time, and what simple rule could you set in advance for next time?',
        trj: '1週間、小さな損を思ったより強く感じた場面を3つ見つける（なくしたクーポン、上がった値段、取られた席など）。それぞれ、そのあと自分がどうしたかといっしょに書く。そのうえで5文で書く：その損は、お金や時間より気持ちの中で大きかったか。次のために前もって決められるかんたんなルールは何か。',
        tm: 'On Monday I lost a 500-won discount coupon and spent ten minutes searching for it, which was worth far more than 500 won of my time. On Wednesday the price of my usual coffee rose by 300 won and I felt annoyed all morning, though I would hardly notice finding 300 won. On Friday someone took my favorite seat in the library and I left early. In all three cases the loss was much bigger in my feelings than in money. My rule for next time: if a loss is smaller than 1,000 won or ten minutes, I let it go and do not spend more time on it.',
        tmj: '月曜、500ウォンの割引クーポンをなくし、10分さがした。自分の時間の値打ちは500ウォンよりずっと大きかった。水曜、いつものコーヒーが300ウォン上がり、午前中ずっといらいらした。300ウォン拾ってもほとんど気づかないのに。金曜、図書館の好きな席をだれかに取られ、早く帰った。3つとも、損はお金より気持ちの中でずっと大きかった。次のルール：1,000ウォンか10分より小さい損なら、もう気にせず、それ以上時間を使わない。',
        refs: ['Daniel Kahneman and Amos Tversky, "Prospect Theory: An Analysis of Decision under Risk," Econometrica (1979)', 'Daniel Kahneman, Nobel Prize Lecture (2002)', 'Adam Smith, The Theory of Moral Sentiments (1759)'] },
      ...RD(KAH('Section 3, "Changes or States: Prospect Theory"', 'の第3節「変化か状態か：プロスペクト理論」', 18,
        'What does Kahneman mean by "reference dependence"? Explain his picture of two squares and Problem 5 (the two people and their broker reports) in your own words.', 'カーネマンの言う「参照点への依存」とは何か。2つの四角の図と、問題5（2人と証券会社からの報告）を自分のことばで説明する。'),
        TMS('Part I, Section III, Chapter I ("That though our sympathy with sorrow is generally a more lively sensation than our sympathy with joy…")', '第1部第3篇第1章（「悲しみへの共感は、ふつう喜びへの共感より生き生きとした感覚だが…」）', 25,
          'Smith says that "pain … is a more pungent sensation than pleasure." Find the sentence. What examples does he give, and how is his idea like loss aversion? How is it different (he is writing about sympathy for others)?', 'スミスは「痛みは…喜びよりも鋭い感覚である」と書く。その文を見つける。どんな例をあげているか。彼の考えは損失回避とどこが似ていて、どこがちがうか（彼は他人への共感について書いている）。'),
        THA('Section I, "The Kahneman and Tversky Insight: Predictable Bias"', 'の第1節「カーネマンとトヴェルスキーの洞察：予測できるかたより」', 6,
          'According to Thaler, why was Kahneman and Tversky’s idea of predictable bias so important for economics? What is the difference between random mistakes and predictable ones?', 'セイラーによれば、カーネマンとトヴェルスキーの「予測できるかたより」はなぜ経済学にとって大事だったか。でたらめなまちがいと、予測できるまちがいのちがいは何か。'),
        tb('psy', '10.4', 'Emotion', '10-4-emotion', 28, 'How does the section describe the parts of an emotion (body, thought, behavior)? Use it to explain why the pain of a loss can push us to act quickly.', '節は、感情の部分（からだ・考え・ふるまい）をどう説明しているか。それを使って、損のいたみがなぜ私たちを急いで動かすのかを説明する。'),
        qp('eco', 6, RV, 15), qp('eco', 6, CTQ, 15)),
      px: [['What is loss aversion?', 'Losses feel stronger than gains of the same size, roughly twice as strong.', 'Kahneman and Tversky measured it.'],
        ['Faced with a sure gain, what do most people choose?', 'The sure gain over a gamble.', 'They play safe with gains.'],
        ['Faced with a sure loss, what do many people choose?', 'The gamble.', 'They take risks to avoid a sure loss.'],
        ['What is a reference point?', 'The starting point from which we judge gains and losses.', 'Often what we have now or expected.'],
        ['How does loss aversion show up in investing?', 'People sell winners too early and hold losers too long.', 'Selling a loser makes the loss real.'],
        ['What does the lecture suggest doing about it?', 'Notice the feeling and set simple rules in advance.', 'Rules come before the feeling.']],
      pxj: [['損失回避とは何か。', '損は同じ大きさの得より強く、だいたい2倍強く感じられること。', 'カーネマンとトヴェルスキーがはかった。'],
        ['確実な得を前にすると、多くの人は何を選ぶか。', '賭けより確実な得。', '得については安全にいく。'],
        ['確実な損を前にすると、多くの人は何を選ぶか。', '賭け。', '確実な損をさけるためにリスクをとる。'],
        ['参照点とは何か。', '得と損を判断するときの出発点。', 'いま持っているものや、期待していたものが多い。'],
        ['損失回避は投資でどう表れるか。', '上がった株を早く売りすぎ、下がった株を長く持ちすぎる。', '下がった株を売ると損が本物になる。'],
        ['講は、それにどうするようすすめるか。', '気持ちに気づき、前もってかんたんなルールを決める。', 'ルールは気持ちより先に。']]
    },
    lep6: {
      w: ['Standard economics predicted about half the mugs would trade, because mugs were handed out at random; very few did, because owners would not let go cheaply.',
        'Owners asked roughly twice what buyers would pay; just owning the mug for minutes raised its value in their eyes.',
        'The endowment effect is valuing something more because it is yours, and it is closely linked to loss aversion: giving it up feels like a loss.'],
      wj: ['マグカップは無作為に配られたので、ふつうの経済学はほぼ半分が取引されると予想した。実際はほとんど取引されなかった。持ち主が安く手ばなさなかったから。',
        '持ち主は買い手が出す値段のおよそ2倍を求めた。数分持っただけで、持ち主の目にはマグの値打ちが上がった。',
        '保有効果とは、自分のものだから高く値ぶみすること。損失回避と深くつながっている。手ばなすことが損のように感じるから。'],
      q: [['Why did the mug experiment hand out the mugs at random?', 'So that owners and non-owners would have the same tastes on average, and any price gap could only come from owning', ['So that the store could sell more mugs', 'So that only students who liked mugs got one', 'So that the experiment would be quick'], 'Random assignment rules out the idea that mug-lovers simply ended up with the mugs.'],
        ['A shop lets you take a new sofa home "free for 30 days, return it if you do not love it." Why might this offer sell more sofas than a simple discount?', 'After weeks of owning it, giving the sofa back feels like a loss, so many people keep it', ['Because sofas are always cheaper after 30 days', 'Because people forget they have a sofa', 'Because returning furniture is illegal'], 'A free trial creates ownership first, and the endowment effect does the rest.']],
      qj: [['マグカップの実験では、なぜマグを無作為に配ったのか。', '持ち主と持っていない人の好みが平均で同じになるようにして、値段の差が「持っていること」だけから来るとわかるように', ['店がもっとマグを売れるように', 'マグ好きの学生だけがもらえるように', '実験が早く終わるように'], '無作為に配れば、「マグ好きがたまたまマグを持った」という説明をとりのぞける。'],
        ['ある店は新しいソファを「30日間ただで家に置けます。気に入らなければ返品を」と言います。この申し出が、ただの値引きより多くソファを売るかもしれないのはなぜか。', '何週間も持ったあとでは、ソファを返すことが損のように感じられ、多くの人がそのまま持つから', ['30日たつとソファはいつも安くなるから', '人はソファがあることを忘れるから', '家具を返すのは法律で禁じられているから'], 'ただのお試しは、まず「持っている」状態をつくる。あとは保有効果がはたらく。']],
      x: [['Thaler’s lecture reports median prices of about $4.25–4.75 asked by mug owners and $2.25–2.75 offered by buyers, while this lecture said about $7 and $3. What stays the same in both reports?', 'Owners asked roughly twice what buyers offered, so the endowment effect appears in both', ['Buyers always offered more than owners', 'The mugs were worth nothing', 'Only one experiment was ever run'], 'Different sessions gave different prices, but the gap between owners and buyers was the same kind.'],
        ['David Hume (1739) defined property as a relation that lets a person, but forbids anyone else, the free use of a thing. How can this help explain the endowment effect?', 'Owning changes how we see the object: it becomes connected to ourselves, so losing it feels like losing part of what is ours', ['It proves that prices never change', 'It shows that people never care about things', 'It means only laws decide value'], 'Hume saw property as a link between a person and a thing, which feeds pride and attachment.']],
      xj: [['セイラーの講演では、マグの持ち主の求めた値段の中央値は約4.25〜4.75ドル、買い手の出した値段は2.25〜2.75ドルですが、この講では約7ドルと3ドルでした。どちらの報告にも共通することは？', '持ち主は買い手の出す値段のおよそ2倍を求めた。だから保有効果はどちらにも表れている', ['買い手はいつも持ち主より高い値をつけた', 'マグには値打ちがなかった', '実験は一度しか行われなかった'], '回ごとに値段はちがっても、持ち主と買い手の差は同じ種類だった。'],
        ['デイヴィッド・ヒューム（1739年）は、所有を「ある人にはものを自由に使うことをゆるし、ほかのだれにもそれを禁じる関係」と定めました。これは保有効果の説明にどう役立つか。', '持つことで、そのものの見え方が変わる。自分とつながったものになるので、失うと自分の一部を失うように感じる', ['値段が変わらないことを証明する', '人はものを大切にしないことを示す', '値打ちを決めるのは法律だけだという意味'], 'ヒュームは所有を、人とものをつなぐ関係と見た。それが誇りや愛着を生む。']],
      f: { tr: 'Choose one thing you own but rarely use (a book, a piece of clothing, a gadget). Write down the lowest price at which you would sell it today. Then look up what the same used item actually sells for online. Write five sentences: how big is the gap, what made you set your price, and would you buy the item at your own price if you did not own it?',
        trj: '持っているけれどあまり使わないものを1つえらぶ（本・服・機械など）。今日それを売るなら、いくらより安くは売らないかを書く。次に、同じ中古品がネットで実際にいくらで売られているかを調べる。5文で書く：差はどれくらいか。何を理由に自分の値段をつけたか。もし持っていなかったら、その値段で買うか。',
        tm: 'I chose a jacket I wore twice last winter. I wrote that I would not sell it for less than 60,000 won. Used jackets of the same brand and size sell for about 25,000 won online, so my price was more than twice the market price. I set my price by remembering what I paid and the day I bought it, not by what a stranger would pay. If I did not own it, I would never pay 60,000 won for a used jacket. This is the endowment effect, so I will list it at 25,000 won this week.',
        tmj: '去年の冬に2回だけ着たジャケットをえらんだ。60,000ウォンより安くは売らないと書いた。同じブランド・サイズの中古はネットで約25,000ウォンなので、私の値段は相場の2倍以上だった。値段は、買ったときにはらった額と買った日の思い出から決めていて、知らない人がいくら払うかからではなかった。持っていなかったら、中古のジャケットに60,000ウォンは絶対に払わない。これが保有効果なので、今週25,000ウォンで出品する。',
        refs: ['Daniel Kahneman, Jack Knetsch and Richard Thaler, "Experimental Tests of the Endowment Effect and the Coase Theorem," Journal of Political Economy (1990)', 'Richard H. Thaler, Nobel Prize Lecture (2017)', 'David Hume, A Treatise of Human Nature (1739), Book II'] },
      ...RD(THA('Section V, "Mugs"', 'の第5節「マグカップ」', 7,
        'Describe the mug experiment as Thaler tells it. Why did economists expect about half the mugs to trade? What were the median prices of owners and buyers, and what happened when the same test was done with pens?', 'セイラーの語るマグカップの実験を説明する。経済学者はなぜマグの約半分が取引されると予想したか。持ち主と買い手の値段の中央値はいくらで、ペンで同じことをしたらどうなったか。'),
        src('David Hume, A Treatise of Human Nature (1739), Book II, Part I, Section X, "Of Property and Riches"', 'デイヴィッド・ヒューム『人間本性論』（1739年）第2巻第1部第10節「所有と富について」（英語）', GB(4705), 20,
          'How does Hume define property? Why does he say property produces pride? Find one sentence that helps explain why we value our own things more than the same things owned by others.', 'ヒュームは所有をどう定めるか。所有がなぜ誇りを生むと言うか。自分のものを、他人の同じものより高く見る理由の説明に役立つ文を1つ見つける。'),
        tb('mk', '3.2', 'Factors That Influence Consumer Buying Behavior', '3-2-factors-that-influence-consumer-buying-behavior', 40, 'List the groups of factors (cultural, social, personal, psychological) the section describes. Which ones could make an owner value an item more than a buyer does?', '節があげる要因のまとまり（文化・社会・個人・心理）を書き出す。持ち主が買い手より高くものを値ぶみする理由になりうるのはどれか。'),
        tb('mk', '3.3', 'The Consumer Purchasing Decision Process', '3-3-the-consumer-purchasing-decision-process', 13, 'What are the stages of the purchasing decision process? Where could a free trial or a return policy change a buyer’s decision?', '購入の決め方の段階は何か。ただのお試しや返品の決まりは、どの段階で買い手の決定を変えうるか。'),
        qp('mk', 3, CTE, 15), qp('mk', 3, AMK, 15)),
      px: [['Who published the mug experiment, and when?', 'Kahneman, Knetsch and Thaler, in 1990.', 'With university mugs.'],
        ['How were the mugs given out?', 'At random, to half the students.', 'So tastes were equal on average.'],
        ['What did standard economics predict?', 'About half the mugs would change hands.', 'Random owners should trade.'],
        ['What actually happened?', 'Very few trades.', 'Owners asked far more than buyers offered.'],
        ['What is the endowment effect?', 'Valuing something more because you own it.', 'Linked to loss aversion.'],
        ['Give one everyday example.', 'Keeping clothes you never wear, or refusing to sell a house below what it "feels" worth.', 'Giving up feels like a loss.']],
      pxj: [['マグカップの実験を発表したのはだれで、いつか。', 'カーネマン、クネッチ、セイラー。1990年。', '大学のマグを使った。'],
        ['マグはどう配られたか。', '学生の半分に無作為に。', '好みが平均で同じになるように。'],
        ['ふつうの経済学は何を予想したか。', 'マグの約半分が持ち主を変える。', '無作為な持ち主なら取引するはず。'],
        ['実際はどうなったか。', '取引はほとんどなかった。', '持ち主は買い手の出す値よりずっと高く求めた。'],
        ['保有効果とは何か。', '自分のものだから高く値ぶみすること。', '損失回避とつながる。'],
        ['日常の例を1つあげる。', '着ない服をとっておく。家を「気持ちの上の値打ち」より安く売らない。', '手ばなすことが損に感じる。']]
    },
    lep7: {
      w: ['Builders bid about 60 percent more for their own boxes ($0.78 against $0.48 in the paper), even though the boxes were the same.',
        'Other people saw the amateur origami as nearly worthless; only the builders saw value in their own clumsy work.',
        'Effort makes us care, but it can also make us overvalue our own ideas and plans just because we worked hard on them.'],
      wj: ['組み立てた人は、同じ箱なのに約60%高い値をつけた（論文では0.78ドルと0.48ドル）。',
        'ほかの人は、しろうとの折り紙をほとんど価値がないと見た。ぶかっこうな作品に値打ちを見たのは、作った本人だけだった。',
        'がんばると大切に思える。でも、がんばったというだけで、自分の考えや計画を高く見すぎることもある。'],
      q: [['Why did the IKEA effect disappear when people built something and then had to take it apart, or could not finish it?', 'The extra value comes from completing the work successfully; without a finished result, the effort brings no pride', ['Because the boxes were broken', 'Because people were paid more', 'Because the instructions were in Swedish'], 'The researchers found labor leads to love only when the labor succeeds.'],
        ['A team has spent six months building its own software tool. A free tool from outside does the job better. The team leader says, "But ours is ours." Which idea explains the leader’s feeling?', 'The IKEA effect: they value their own creation more because of the effort they put in', ['The gambler’s fallacy', 'Social proof', 'The ultimatum game'], 'Effort raises our valuation of our own work, even when a better option exists.']],
      qj: [['作ったものをこわさなければならなかったり、完成できなかったりすると、IKEA 効果が消えたのはなぜか。', '上乗せされる値打ちは、作業をうまく終えたことから来るから。できあがったものがなければ、がんばりは誇りにならない', ['箱がこわれていたから', 'もっとお金をもらったから', '説明書がスウェーデン語だったから'], '研究者は、作業がうまくいったときだけ「手間が愛着を生む」ことを見つけた。'],
        ['あるチームは6か月かけて自分たちのソフトの道具を作りました。外にある無料の道具のほうがよく仕事をします。チームのリーダーは「でも、うちのはうちのものだ」と言います。リーダーの気持ちを説明する考えは？', 'IKEA 効果：手間をかけたので、自分たちの作ったものを高く見る', ['ギャンブラーの誤り', '社会的証明', '最後通牒ゲーム'], '手間は自分の作品への値ぶみを上げる。もっとよい選択があってもそうなる。']],
      x: [['In 1689 John Locke wrote that whatever a person removes from nature and "hath mixed his labour with" becomes his property. How does this old idea connect with the IKEA effect?', 'Both link effort to ownership: putting our labor into something makes it feel more truly ours and more valuable', ['Both say that nature has no value at all', 'Both prove that furniture should be free', 'Both are about the price of land in Sweden'], 'Locke gave a moral reason; the IKEA study measured the feeling.'],
        ['The IKEA paper found the effect even among people who said they were not interested in do-it-yourself projects. What does this suggest?', 'The effect is general: it does not depend on enjoying building, only on having done the work', ['Only DIY fans value their work', 'People who dislike building never value anything', 'The study was about hobbies only'], 'A broad effect is more important for everyday choices than a hobby effect.']],
      xj: [['1689年、ジョン・ロックは、人が自然から取り出し「自分の労働をまぜた」ものはその人の所有になると書きました。この古い考えは IKEA 効果とどうつながるか。', 'どちらも手間と所有をむすびつける。労働を注いだものは、より自分のものらしく、値打ちがあるように感じる', ['どちらも自然には何の価値もないと言う', 'どちらも家具は無料であるべきだと証明する', 'どちらもスウェーデンの土地の値段の話'], 'ロックは道徳の理由を述べ、IKEA の研究はその気持ちをはかった。'],
        ['IKEA の論文は、日曜大工に興味がないと答えた人にもこの効果を見つけました。これは何を示すか。', 'この効果は広く起きる。作るのが好きかどうかではなく、自分で作業したかどうかで決まる', ['日曜大工の好きな人だけが自分の作品を高く見る', '作るのがきらいな人は何も大切にしない', '研究は趣味についてだけだった'], '広く起きる効果のほうが、趣味だけの効果より、ふだんの選択にとって大事。']],
      f: { tr: 'Make something small by hand in about 20 minutes: fold a paper crane, draw a map of your street, or cook a simple dish. Ask yourself what price you would sell it for. Then show it to one person and ask what they would pay. Write five sentences: what was the gap, why, and is there a project or idea in your life that you might be keeping only because of the work you put into it?',
        trj: '20分くらいで、手で小さなものを作る（折り鶴、自分の通りの地図、かんたんな料理など）。いくらなら売るかを自分に聞く。次に、ひとりに見せて、いくらなら払うかを聞く。5文で書く：差はどれくらいで、なぜか。自分の生活で、かけた手間のせいだけで続けている計画や考えはないか。',
        tm: 'I folded a paper crane in about fifteen minutes. I felt I would not sell it for less than 5,000 won. My sister said she would pay 500 won, and only because she is my sister. The gap was ten times, and the only reason for my high price was the effort and the small pride of finishing it. In my life, I have kept a blog for two years that almost nobody reads; I keep it partly because of all the hours I spent on it. I will ask myself whether I would start it today, not how much I have already put in.',
        tmj: '15分ほどで折り鶴を折った。5,000ウォンより安くは売りたくないと感じた。妹は500ウォンなら払う、それも姉だから、と言った。差は10倍で、私の高い値段の理由は、かけた手間と、できあがった小さな誇りだけだった。私は2年間、ほとんどだれも読まないブログを続けている。かけた時間が多いから続けている面もある。もう入れた量ではなく、今日なら始めるかを自分に聞くことにする。',
        refs: ['Michael I. Norton, Daniel Mochon and Dan Ariely, "The IKEA Effect: When Labor Leads to Love," Harvard Business School Working Paper 11-091 (2011); Journal of Consumer Psychology (2012)', 'John Locke, Second Treatise of Government (1689), Chapter V'] },
      ...RD(src('Michael I. Norton, Daniel Mochon and Dan Ariely, "The “IKEA Effect”: When Labor Leads to Love," Harvard Business School Working Paper 11-091 (2011), main text (skip the tables and references)', 'マイケル・ノートン、ダニエル・モション、ダン・アリエリー「IKEA 効果：手間が愛着を生むとき」ハーバード・ビジネススクール・ワーキングペーパー 11-091（2011年）本文（表と文献は飛ばしてよい）（英語）',
        'https://www.hbs.edu/ris/Publication%20Files/11-091.pdf', 50,
        'Describe the IKEA box experiment: what did builders and non-builders bid? What happened in the origami and Lego studies, and when did the effect disappear? Write the main finding in one sentence.', 'IKEA の箱の実験を説明する：組み立てた人と組み立てなかった人はいくらの値をつけたか。折り紙とレゴの研究で何が起き、どんなときに効果が消えたか。主な発見を1文で書く。'),
        src('John Locke, Second Treatise of Government (1689), Chapter V, "Of Property"', 'ジョン・ロック『統治二論』後編（1689年）第5章「所有について」（英語）', GB(7370), 49,
          'Find the sentence about mixing labor with what nature provides. What share of the value of most products does Locke say comes from labor? Do you agree that work creates value and ownership? Give one modern example.', '自然が与えるものに労働をまぜる、という文を見つける。ロックは、たいていの産物の値打ちのどれだけが労働から来ると言うか。労働が値打ちと所有を生むという考えに賛成か。今の例を1つあげる。'),
        tb('psy', '10.1', 'Motivation', '10-1-motivation', 18, 'What is the difference between intrinsic and extrinsic motivation? How could the pride of finishing a task (intrinsic) explain why builders value their own work?', '内発的動機づけと外発的動機づけのちがいは何か。作業を終える誇り（内発的）は、作った人が自分の作品を高く見る理由をどう説明できるか。'),
        qp('psy', 10, CTQ, 15)),
      px: [['Who described the IKEA effect, and when?', 'Michael Norton, Daniel Mochon and Dan Ariely, in 2011.', 'With IKEA boxes, origami and Legos.'],
        ['What did builders do in the box study?', 'They bid about 60 percent more for their own boxes.', 'The boxes were identical.'],
        ['How did others see the builders’ origami?', 'As nearly worthless.', 'Only builders valued it highly.'],
        ['When did the effect disappear?', 'When people destroyed their creations or could not finish them.', 'Success matters.'],
        ['What is the IKEA effect?', 'Valuing things more when we put our own effort into them.', 'Labor leads to love.'],
        ['What is a risk of the effect?', 'Overvaluing our own ideas or plans because we worked hard on them.', 'Ask if you would start it today.']],
      pxj: [['IKEA 効果を説明したのはだれで、いつか。', 'マイケル・ノートン、ダニエル・モション、ダン・アリエリー。2011年。', 'IKEA の箱・折り紙・レゴで。'],
        ['箱の研究で、組み立てた人はどうしたか。', '自分の箱に約60%高い値をつけた。', '箱は同じだった。'],
        ['ほかの人は、作った人の折り紙をどう見たか。', 'ほとんど価値がないと見た。', '高く見たのは作った人だけ。'],
        ['効果が消えたのはどんなときか。', '作ったものをこわしたり、完成できなかったりしたとき。', 'うまくいくことが大事。'],
        ['IKEA 効果とは何か。', '自分の手間をかけたものを高く値ぶみすること。', '手間が愛着を生む。'],
        ['この効果の危険は何か。', 'がんばったというだけで、自分の考えや計画を高く見すぎること。', '今日なら始めるかを聞く。']]
    },
    lep8: {
      w: ['The governments kept paying partly because so much had already been spent, not because the plane’s future looked good.',
        'A sunk cost is money already spent that cannot be recovered, whatever you decide next.',
        'Asking "starting from today, is this still worth it?" looks only at future costs and benefits, which are the only ones a choice can change.'],
      wj: ['2つの政府が払い続けたのは、飛行機の先行きがよく見えたからではなく、すでにたくさん使っていたことも理由だった。',
        '埋没費用とは、すでに使って、次にどう決めても取りもどせないお金のこと。',
        '「今日から見て、まだやる値打ちがあるか」と問えば、これからのコストと利益だけを見ることになる。選択で変えられるのはそれだけ。'],
      q: [['Why should a sunk cost not change a rational decision about the future?', 'It is gone whatever you choose, so it cannot make any future option better or worse', ['Because sunk costs are always small', 'Because the government pays them back', 'Because money spent in the past doubles in value'], 'Only costs and benefits that still depend on your choice should count.'],
        ['A student has paid for a 30,000-won concert ticket but wakes up sick on the day. The student thinks, "I must go, or I will waste 30,000 won." What is the best advice?', 'The 30,000 won is spent either way; decide by asking whether going today, while sick, is better than staying home', ['Go, because the money doubles if you use it', 'Buy a second ticket to make up for it', 'Never buy tickets again'], 'The ticket is a sunk cost; only today’s costs and benefits matter.']],
      qj: [['埋没費用が、将来についての合理的な決定を変えるべきでないのはなぜか。', 'どれを選んでも、もうもどらないお金なので、これからのどの選択をよくも悪くもできないから', ['埋没費用はいつも小さいから', '政府が返してくれるから', '過去に使ったお金は値打ちが2倍になるから'], '自分の選択でまだ変わるコストと利益だけを数えるべき。'],
        ['ある学生は30,000ウォンのコンサートのチケットを買いましたが、当日の朝、体調をくずしました。学生は「行かないと30,000ウォンがむだになる」と考えます。いちばんよい助言は？', '30,000ウォンはどちらにしても使ったもの。具合が悪いまま今日行くのが、家で休むよりよいかで決める', ['使えばお金が2倍になるので行く', '埋め合わせにもう1枚買う', 'もう二度とチケットを買わない'], 'チケット代は埋没費用。大事なのは今日のコストと利益だけ。']],
      x: [['In his statement to the House of Commons on 18 March 1974, the minister said of Concorde’s development costs: "None of these development costs will be recovered." How should this fact be used in deciding whether to continue?', 'Those costs should be set aside; the decision should compare only the future costs and benefits of continuing or stopping', ['It means the project must continue to save the money', 'It means the government should spend twice as much', 'It proves the plane was a failure from the start'], 'A minister’s own words describe a sunk cost; the right comparison is future against future.'],
        ['Thaler explains that a family who paid $100 for tickets may go to an event in a snowstorm, because staying home would mean "recognizing" the $100 as a loss. Which idea from his work explains this?', 'Mental accounting: people keep an account for the purchase and do not want to close it at a loss', ['The law of one price', 'The default effect', 'Social proof'], 'Mental accounting links the sunk cost to the pain of a loss.']],
      xj: [['1974年3月18日の英国下院での説明で、大臣はコンコルドの開発費について「これらの開発費はどれも回収されない」と言いました。続けるかどうかを決めるとき、この事実はどう使うべきか。', 'それらの費用はわきに置き、続ける場合とやめる場合の、これからのコストと利益だけをくらべる', ['お金をむだにしないために計画を続けなければならないという意味', '政府は2倍使うべきだという意味', '飛行機が最初から失敗だったことの証明'], '大臣自身のことばが埋没費用を表している。正しいくらべ方は、これから対これから。'],
        ['セイラーは、100ドルでチケットを買った家族は、吹雪でも出かけるかもしれないと説明します。家にいると、100ドルを損として「認める」ことになるからです。これを説明する彼の考えは？', 'メンタル・アカウンティング（心の会計）：人は買い物ごとに心の勘定をつくり、それを損で閉じたくない', ['一物一価の法則', 'デフォルト効果', '社会的証明'], '心の会計が、埋没費用を損のいたみとむすびつける。']],
      f: { tr: 'Think of one thing you are continuing mainly because of what you have already put in: a course, a game, a subscription, a book you dislike, a plan. Write down (1) what you have already spent (money, time, effort), and (2) the future costs and benefits if you continue or stop. Cross out list (1). Then write five sentences on what the future-only comparison tells you, and what you decide.',
        trj: 'すでに注いだもののせいで続けていることを1つ考える（講座・ゲーム・定期購読・好きでない本・計画など）。（1）すでに使ったもの（お金・時間・手間）と、（2）続ける場合とやめる場合の、これからのコストと利益を書く。（1）を線で消す。そのうえで、これからだけのくらべで何がわかり、どう決めるかを5文で書く。',
        tm: 'I have played one phone game every day for eight months and bought items worth about 40,000 won. List (1): 40,000 won and maybe 200 hours. List (2): if I continue, I get some fun but lose about 40 minutes a day and feel I must log in; if I stop, I get those 40 minutes back for reading and sleep. After crossing out list (1), the choice is clear: the future benefits of continuing are small. I kept going mostly because of the items I had bought. I deleted the game and will check in one month whether I miss it.',
        tmj: '8か月、毎日ひとつのスマホゲームをして、約40,000ウォンのアイテムを買った。（1）：40,000ウォンと、たぶん200時間。（2）：続けると少し楽しいが、1日約40分を失い、ログインしなければと感じる。やめると、その40分を読書とねむりにもどせる。（1）を消すと、答えははっきりした。続けるこれからの利益は小さい。続けていたのは、買ったアイテムのせいが大きかった。ゲームを消し、1か月後に、なくてさびしいかを確かめる。',
        refs: ['Hansard, House of Commons, "Concorde Aircraft," 18 March 1974', 'Richard H. Thaler, Nobel Prize Lecture (2017), Section III', 'Barry Staw, "Knee-Deep in the Big Muddy" (1976)'] },
      ...RD(src('Hansard (UK Parliament), House of Commons, "Concorde Aircraft," statement by the Secretary of State for Industry and the debate that followed, 18 March 1974', '英国議会の議事録（ハンサード）下院「コンコルド機」産業大臣の説明とそれに続く議論、1974年3月18日（英語）',
        'https://api.parliament.uk/historic-hansard/commons/1974/mar/18/concorde-aircraft', 28,
        'What were the estimated costs of stopping production at once and of finishing the sixteen aircraft? Find the sentence about development costs that "will be recovered." Which arguments in the debate look forward, and which look back at money already spent?', 'すぐに生産をやめる費用と、16機を完成させる費用の見積もりはいくらだったか。開発費が「回収される」かについての文を見つける。議論のうち、これからを見る意見と、すでに使ったお金をふりかえる意見はどれか。'),
        THA('Section III, "Mental Accounting"', 'の第3節「メンタル・アカウンティング」', 11,
          'What is mental accounting? How does Thaler use it to explain why sunk costs affect behavior, from theater tickets to the Vietnam War? What did Barry Staw call this pattern?', 'メンタル・アカウンティング（心の会計）とは何か。セイラーはそれを使って、劇場のチケットからベトナム戦争まで、埋没費用がふるまいに影響する理由をどう説明するか。バリー・ストーはこの型を何とよんだか。'),
        tb('ob', '6.4', 'Barriers to Effective Decision-Making', '6-4-barriers-to-effective-decision-making', 16, 'What is escalation of commitment? Which other barriers (bounded rationality, heuristics, confirmation bias) does the section describe, and which ones appear in the Concorde story?', 'コミットメントのエスカレーション（深入り）とは何か。節は、ほかにどんな障害（限定合理性・ヒューリスティック・確証バイアス）をあげ、そのうちどれがコンコルドの話に表れているか。'),
        tb('ob', '6.5', 'Improving the Quality of Decision-Making', '6-5-improving-the-quality-of-decision-making', 27, 'What methods does the section suggest for making better decisions? Pick one that could have helped the Concorde decision and explain how.', '節は、よりよい決定のためにどんな方法をすすめるか。コンコルドの決定に役立ったかもしれない方法を1つえらび、どう役立つかを説明する。'),
        qp('ob', 6, MDE, 15), qp('ob', 6, CTC, 15)),
      px: [['When did Britain and France agree to build Concorde?', 'In 1962.', 'A supersonic passenger plane.'],
        ['How many Concordes flew in regular airline service?', 'Fourteen.', 'The last flight was in 2003.'],
        ['What is a sunk cost?', 'Money already spent that cannot be recovered.', 'It should not affect future decisions.'],
        ['What is the sunk cost (Concorde) fallacy?', 'Continuing because of what has already been spent.', '"I cannot stop now."'],
        ['Give one everyday example.', 'Finishing a boring movie because you paid for the ticket.', 'Or overeating at a buffet.'],
        ['What question helps avoid it?', 'Starting from today, is this still worth it?', 'Future costs and benefits only.']],
      pxj: [['英国とフランスがコンコルドを作ると決めたのはいつか。', '1962年。', '音より速い旅客機。'],
        ['ふつうの航空路線で飛んだコンコルドは何機か。', '14機。', '最後の飛行は2003年。'],
        ['埋没費用とは何か。', 'すでに使って、取りもどせないお金。', 'これからの決定に影響させるべきでない。'],
        ['埋没費用（コンコルド）の誤りとは何か。', 'すでに使ったものを理由に続けること。', '「いまさらやめられない」。'],
        ['日常の例を1つあげる。', 'チケット代をはらったので、つまらない映画を最後まで見る。', 'ビュッフェで食べすぎるのも。'],
        ['それをさける問いは何か。', '今日から見て、まだやる値打ちがあるか。', 'これからのコストと利益だけ。']]
    },
    lep2: {
      w: ['The same facts were presented in two ways, and the way they were presented changed the choice; nothing in the numbers changed.',
        'Our quick mind reads the first digit, 9, and reacts before the slower mind notices the price is almost exactly 10.',
        'Saying the opposite version to yourself (10 percent death instead of 90 percent survival) lets you check whether your choice depends on the facts or on the words.'],
      wj: ['同じ事実が2通りに示され、示し方が選択を変えた。数字は何も変わっていない。',
        'すばやい心は最初の数字の9を読んで反応し、ゆっくりした心が「ほとんど10だ」と気づく前に決めてしまう。',
        '反対の言い方を自分に言う（生存率90%ではなく死亡率10%）と、選択が事実によるのか、ことばによるのかを確かめられる。'],
      q: [['Why do framing effects show that people are not simply weighing facts?', 'Two descriptions with exactly the same facts lead to different choices, so the wording itself must be moving the decision', ['Because people never read numbers', 'Because one of the descriptions is always false', 'Because doctors change the facts'], 'If only facts mattered, equal facts would always give equal choices.'],
        ['A gym advertises: "Join now and you will not lose your 20 percent discount" instead of "Join now and get 20 percent off." Why might the gym choose the first wording?', 'It frames the same discount as a possible loss, which feels stronger than a gain', ['Because the first discount is bigger', 'Because the law requires it', 'Because it lowers the price further'], 'Framing a gain as an avoidable loss uses loss aversion.']],
      qj: [['フレーミング効果は、人がただ事実をはかっているのではないことを、なぜ示すのか。', 'まったく同じ事実の2つの説明が、ちがう選択につながる。だから、ことばそのものが決定を動かしているはず', ['人は数字を読まないから', '片方の説明はいつもうそだから', '医者が事実を変えるから'], '事実だけが大事なら、同じ事実はいつも同じ選択になるはず。'],
        ['あるジムは「今入れば20%引きを失いません」と広告し、「今入れば20%引き」とは言いません。ジムがはじめの言い方をえらぶかもしれないのはなぜか。', '同じ値引きを、失うかもしれないものとして見せている。損は得より強く感じるから', ['はじめの値引きのほうが大きいから', '法律で決まっているから', '値段がもっと下がるから'], '得を「さけられる損」として見せると、損失回避がはたらく。']],
      x: [['In Kahneman’s "Asian disease" problem, 600 lives are at stake. Program A saves 200 people for sure; Program A’ means 400 people will die for sure. Most people choose A in the first version but the risky option in the second. What is going on?', 'A and A’ are the same outcome described as gains (saved) or losses (die), and the frame flips people from playing safe to taking risks', ['Program A’ is much worse than A', 'People did not understand the numbers at all', 'The second group was more selfish'], 'Same facts, different frame: safe with gains, risky with losses.'],
        ['A food label says "80 percent lean." Another says "20 percent fat." A careful shopper wants to decide well. What should she do first?', 'Translate both labels into the same terms (for example, both as percent fat) and then compare', ['Buy the one with the bigger number', 'Trust the label that sounds healthier', 'Avoid both products forever'], 'Reframing into one common form removes the effect of the wording.']],
      xj: [['カーネマンの「アジアの病気」問題では600人の命がかかっています。案 A は200人を確実に救い、案 A’ では400人が確実に死にます。多くの人は最初の版では A を、2つめの版では危険な案を選びます。何が起きているのか。', 'A と A’ は同じ結果を、得（救われる）か損（死ぬ）として言いかえたもので、枠組みが人を「安全に」から「賭けに」切りかえる', ['案 A’ は A よりずっと悪い', '人々は数字をまったく理解していなかった', '2つめのグループのほうが自分勝手だった'], '同じ事実でも枠組みがちがう：得なら安全に、損なら賭けに。'],
        ['ある食品のラベルには「赤身80%」、別のものには「脂肪20%」と書いてあります。よく考えて決めたい買い物客は、まず何をすべきか。', '2つのラベルを同じ言い方（たとえば両方とも脂肪の%）に直してからくらべる', ['数字の大きいほうを買う', '健康そうに聞こえるラベルを信じる', 'どちらも二度と買わない'], '共通の形に言いかえると、ことばの効き目をとりのぞける。']],
      f: { tr: 'Collect five examples of framing from ads, menus, news or messages you receive this week (for example "95% fat-free," "only 3 left," "save 20%"). For each, write the opposite frame with the same facts. Then write five sentences: which examples changed your feeling most when reframed, and why?',
        trj: '今週、広告・メニュー・ニュース・受けとったメッセージから、フレーミングの例を5つ集める（「脂肪95%カット」「残り3つ」「20%おトク」など）。それぞれについて、同じ事実で反対の枠組みを書く。そのうえで5文で書く：言いかえたとき、いちばん気持ちが変わったのはどれで、なぜか。',
        tm: '1) "95% fat-free yogurt" becomes "5% fat yogurt." 2) "Only 3 rooms left!" becomes "3 rooms still free." 3) "Save 20% today" becomes "Pay 80% of the usual price today." 4) A news headline said "1 in 10 people fail the test," which becomes "9 in 10 pass." 5) My phone plan said "Unlimited calls," which becomes "No extra charge for calls; data is limited to 5 GB." The first and fourth changed my feeling most: "5% fat" sounded less healthy, and "9 in 10 pass" made the test sound easy. In both cases the frame chose which part of the same number I would notice first.',
        tmj: '1）「脂肪95%カットのヨーグルト」→「脂肪5%のヨーグルト」。2）「残り3室！」→「まだ3室あいています」。3）「今日は20%おトク」→「今日はいつもの80%の値段」。4）ニュースの見出し「10人に1人が試験に落ちる」→「10人に9人が受かる」。5）携帯のプラン「通話し放題」→「通話は追加料金なし。データは5GBまで」。いちばん気持ちが変わったのは1と4。「脂肪5%」は健康によくなさそうに聞こえ、「10人に9人が受かる」は試験をやさしく見せた。どちらも、同じ数字のどこに先に気づくかを、枠組みが決めていた。',
        refs: ['Amos Tversky and Daniel Kahneman, "The Framing of Decisions and the Psychology of Choice," Science (1981)', 'Daniel Kahneman, Nobel Prize Lecture (2002), Sections 1–2', 'The Royal Swedish Academy of Sciences, popular information on the 2002 Prize in Economic Sciences'] },
      ...RD(KAH('Section 1, "Intuition and Accessibility," and Section 2, "Framing Effects"', 'の第1節「直観と思いうかびやすさ」と第2節「フレーミング効果」', 35,
        'What are the features of System 1 and System 2 in Kahneman’s Figure 1? Solve the bat-and-ball puzzle in Section 1 and say why the quick answer comes first. Write out the two versions of the Asian disease problem and what most people chose in each. Why does Kahneman say framing effects violate a basic rule of rational choice?', 'カーネマンの図1で、システム1とシステム2の特ちょうは何か。第1節のバットとボールのパズルを解き、すばやい答えがなぜ先にうかぶのかを言う。アジアの病気の問題の2つの版と、それぞれで多くの人が選んだものを書く。カーネマンはなぜ、フレーミング効果は合理的な選択の基本の決まりをやぶると言うのか。'),
        src('The Royal Swedish Academy of Sciences, "The 2002 Prize in Economic Sciences – Popular Information" (Kahneman and Vernon Smith)', 'スウェーデン王立科学アカデミー「2002年ノーベル経済学賞：一般向けの解説」（カーネマンとヴァーノン・スミス）（英語）',
          'https://www.nobelprize.org/prizes/economic-sciences/2002/popular-information/', 17,
          'According to the Academy, what did Kahneman discover about judgment and decision-making under uncertainty, and what did Vernon Smith add with laboratory experiments? Why did the two fit together in one prize?', 'アカデミーによれば、カーネマンは不確かなときの判断と決定について何を発見し、ヴァーノン・スミスは実験室の実験で何を加えたか。2人がなぜ1つの賞にまとまったのか。'),
        tb('ob', '6.2', 'How the Brain Processes Information to Make Decisions: Reflective and Reactive Systems', '6-2-how-the-brain-processes-information-to-make-decisions-reflective-and-reactive-systems', 5, 'What are the reflective and reactive systems? Match them to Kahneman’s System 2 and System 1.', '反省システムと反応システムとは何か。カーネマンのシステム2とシステム1に対応させる。'),
        tb('ob', '6.3', 'Programmed and Nonprogrammed Decisions', '6-3-programmed-and-nonprogrammed-decisions', 6, 'What is the difference between programmed and nonprogrammed decisions? Which kind is more open to framing, and why?', 'プログラム化された決定とされない決定のちがいは何か。フレーミングに左右されやすいのはどちらで、なぜか。'),
        tb('mk', '12.5', 'Pricing Strategies and Tactics for Existing Products', '12-5-pricing-strategies-and-tactics-for-existing-products', 8, 'What is odd-even (psychological) pricing? Explain in your own words why a price of 9.99 can work better than 10.', '端数価格（心理的価格）とは何か。9.99の値段が10よりうまくいくことがある理由を、自分のことばで説明する。'),
        tb('mk', '12.6', 'Ethical Considerations in Pricing', '12-6-ethical-considerations-in-pricing', 7, 'What is deceptive pricing? Where is the line between a fair frame and a misleading one? Give one example of each.', 'まぎらわしい価格表示とは何か。公正な枠組みと、人をあざむく枠組みの境目はどこか。それぞれの例を1つあげる。'),
        qp('mk', 12, CTE, 15), qp('ob', 6, CRQ, 15)),
      px: [['What is the framing effect?', 'The way information is presented changes our choices.', 'Same facts, different words.'],
        ['Give the surgery example.', '"90 percent survival" is chosen more often than "10 percent death," though they are the same.', 'A gain frame feels safer.'],
        ['Why does $9.99 feel cheaper than $10?', 'Our minds react quickly to the first number.', 'The difference is one cent.'],
        ['Which system reacts first to a frame?', 'The fast, automatic one (System 1).', 'The slow one checks later, if at all.'],
        ['How do shops use framing?', 'With wording like "95% fat-free" or prices ending in .99.', 'Odd-even pricing.'],
        ['What is a simple defense?', 'Say the other version to yourself and compare.', 'Reframe on purpose.']],
      pxj: [['フレーミング効果とは何か。', '情報の示し方が選択を変えること。', '同じ事実、ちがうことば。'],
        ['手術の例を言う。', '「生存率90%」のほうが「死亡率10%」より選ばれる。中身は同じ。', '得の枠組みのほうが安全に感じる。'],
        ['9.99ドルが10ドルより安く感じるのはなぜか。', 'すばやい心が最初の数字に反応するから。', '差は1セント。'],
        ['枠組みに先に反応するのはどちらのシステムか。', 'すばやく自動的なほう（システム1）。', 'ゆっくりしたほうは、あとで確かめる（確かめないことも）。'],
        ['店はフレーミングをどう使うか。', '「脂肪95%カット」のようなことばや、.99で終わる値段で。', '端数価格。'],
        ['かんたんな守り方は何か。', 'もう一方の言い方を自分に言って、くらべる。', 'わざと言いかえる。']]
    },
    lep5: {
      w: ['Anchoring means the first number we see pulls our later estimate toward it, even when that number is random.',
        'Plane crashes are vivid and easy to remember, so they feel more common than they are; this is the availability shortcut.',
        'If you know where your first number came from (a seller’s "was" price, a random figure), you can ask whether it deserves any weight.'],
      wj: ['アンカリングとは、最初に見た数字が、あとの見積もりをそちらへ引っぱること。その数字がでたらめでも起きる。',
        '飛行機事故はあざやかで思い出しやすいので、実際より多く感じる。これが思いうかびやすさ（利用可能性）の近道。',
        '最初の数字がどこから来たか（売り手の「元の値段」、でたらめな数）がわかれば、それを重く見るべきかを問える。'],
      q: [['Why can a "was $300, now $150" tag make a jacket feel like a bargain even if it was never worth $300?', 'The $300 acts as an anchor, so $150 is judged against it instead of against what the jacket is really worth', ['Because the jacket really doubled in quality', 'Because $150 is always a low price', 'Because the law sets jacket prices'], 'The first number sets the reference point for the judgment that follows.'],
        ['A salary negotiation begins. The employer says first, "We were thinking of 28 million won." You had planned to ask for 35 million. What does research on anchoring suggest about this moment?', 'The first number may pull both sides toward it, so it can help to state your own well-researched number early', ['The first number never matters', 'You should always accept the first offer', 'Anchors only work on prices in shops'], 'Anchors affect negotiations as well as shopping.']],
      qj: [['「元300ドル、いま150ドル」の札があると、もともと300ドルの値打ちがなくても、ジャケットがお買い得に感じるのはなぜか。', '300ドルがアンカーになり、150ドルはジャケットの本当の値打ちではなく、300ドルとくらべて判断されるから', ['ジャケットの質が本当に2倍になったから', '150ドルはいつも安い値段だから', 'ジャケットの値段は法律で決まるから'], '最初の数字が、そのあとの判断の参照点になる。'],
        ['給料の話し合いが始まります。会社が先に「2,800万ウォンを考えていました」と言います。あなたは3,500万を求めるつもりでした。アンカリングの研究は、この場面について何を示すか。', '最初の数字が両方をそちらへ引っぱるかもしれない。だから、よく調べた自分の数字を早めに言うのが役立つことがある', ['最初の数字はまったく関係ない', '最初の申し出はいつも受けるべき', 'アンカーは店の値段にしか効かない'], 'アンカーは買い物だけでなく、話し合いにも効く。']],
      x: [['Kahneman’s lecture describes a puzzle: "A bat and a ball cost $1.10 in total. The bat costs $1 more than the ball. How much does the ball cost?" Almost everyone first thinks "10 cents." What is the right answer, and what does the puzzle show?', '5 cents; the quick answer comes to mind easily, and many people do not stop to check it', ['10 cents, because 1.10 minus 1 is 0.10', '1 dollar, because the bat costs 1 dollar', 'It cannot be solved'], 'If the ball were 10 cents, the bat would be $1.10 and the total $1.20; the slow system has to correct the fast one.'],
        ['Francis Bacon wrote in 1620 that once the mind has adopted an opinion, it "forces everything else to add fresh support" and ignores cases against it. He told of a man who, shown pictures of sailors saved after praying, asked: "But where are the portraits of those who have perished in spite of their vows?" Which modern idea does this story illustrate?', 'Confirmation bias, and the habit of counting only the cases we can see', ['The endowment effect', 'Loss aversion', 'Present bias'], 'The drowned sailors left no portraits; we must look for the missing evidence.']],
      xj: [['カーネマンの講演はこんなパズルを紹介します。「バットとボールは合わせて1.10ドル。バットはボールより1ドル高い。ボールはいくら？」ほとんどの人はまず「10セント」と考えます。正しい答えは何で、このパズルは何を示すか。', '5セント。すばやい答えは思いうかびやすく、多くの人は止まって確かめない', ['10セント。1.10から1を引くと0.10だから', '1ドル。バットが1ドルだから', '解けない'], 'ボールが10セントならバットは1.10ドルで、合計は1.20ドル。ゆっくりしたシステムが、すばやいシステムを直さなければならない。'],
        ['フランシス・ベーコンは1620年に、心はいったん意見をもつと「ほかのすべてにその意見を支えさせ」、反対の例を無視すると書きました。祈ったあと助かった船乗りの絵を見せられた人が「では、誓ったのに死んだ人たちの絵はどこにあるのか」と聞いた話もしています。この話が表す今の考えは？', '確証バイアスと、見える例だけを数えるくせ', ['保有効果', '損失回避', '現在バイアス'], 'おぼれた船乗りの絵はない。見えない証拠をさがさなければならない。']],
      f: { tr: 'Try a small anchoring test with three friends or family members, one at a time. Ask the first two people: "Is the population of Busan more or less than 1 million? Now, what is your best guess?" Ask the other person the same with "more or less than 5 million." Write down the guesses, then look up the real number. Write five sentences on what happened and why.',
        trj: '友だちや家族3人に、ひとりずつ、小さなアンカリングの実験をする。はじめの2人には「釜山の人口は100万人より多い？少ない？では、いちばんよい予想は？」と聞く。もうひとりには同じことを「500万人より多い？少ない？」で聞く。予想を書き、本当の数を調べる。何が起き、なぜかを5文で書く。',
        tm: 'I asked my mother and my friend with the 1 million anchor; they guessed 2 million and 1.5 million. I asked my brother with the 5 million anchor; he guessed 4 million. Statistics Korea gives a little over 3.2 million for recent years. The low anchor pulled two guesses down and the high anchor pulled one guess up, even though everyone knew I had just picked the number. Three people are too few to prove anything, but the pattern matched the research. Next time I estimate a price or a number, I will first ask where my starting number came from.',
        tmj: '母と友だちには100万の数で聞いた。2人の予想は200万と150万だった。弟には500万の数で聞いた。弟の予想は400万だった。統計庁の最近の数字は320万あまり。低いアンカーは2人の予想を下に、高いアンカーは1人の予想を上に引っぱった。みんな、私が数を適当に選んだと知っていたのに。3人では何も証明できないが、型は研究と同じだった。次に値段や数を見積もるときは、まず出発の数がどこから来たかを問う。',
        refs: ['Amos Tversky and Daniel Kahneman, "Judgment under Uncertainty: Heuristics and Biases," Science (1974)', 'Daniel Kahneman, Nobel Prize Lecture (2002), Sections 4–5', 'Francis Bacon, Novum Organum (1620), Book I, aphorisms XLI–LII'] },
      ...RD(KAH('Section 4, "Attribute Substitution: A Model of Judgment by Heuristic," and Section 5, "The Accessibility of Corrective Thoughts"', 'の第4節「属性の置きかえ：ヒューリスティックによる判断のモデル」と第5節「正す考えの思いうかびやすさ」', 34,
        'What is attribute substitution? Explain the Linda problem in your own words. According to Section 5, when do people manage to correct their first, intuitive answer (for example, when the logic of sets is made easy to see)?', '属性の置きかえとは何か。リンダの問題を自分のことばで説明する。第5節によれば、人はどんなときに、最初の直観の答えを正せるか（たとえば、集合の考え方が見えやすいとき）。'),
        src('Francis Bacon, Novum Organum (1620), Book I, aphorisms XLI–LII ("the idols of the tribe")', 'フランシス・ベーコン『ノヴム・オルガヌム』（1620年）第1巻、アフォリズム41〜52（「種族のイドラ」）（英語）', GB(45988), 14,
          'What are the "idols of the tribe"? Find aphorism XLVI and the story of the votive tablets. Which modern biases from this lecture does Bacon describe, 400 years early?', '「種族のイドラ」とは何か。アフォリズム46と、奉納の絵の話を見つける。ベーコンは、この講のどの今のかたよりを、400年も前に書いているか。'),
        tb('psy', '7.3', 'Problem Solving', '7-3-problem-solving', 15, 'Define a heuristic, anchoring bias, the availability heuristic and confirmation bias as the section does. Give one example of each from your own life.', '節の言い方で、ヒューリスティック・アンカリング・バイアス・利用可能性ヒューリスティック・確証バイアスを定める。それぞれ自分の生活の例を1つあげる。'),
        qp('psy', 7, CTQ, 15), qp('psy', 7, PAQ, 15), qp('mk', 12, AMK, 15)),
      px: [['What is a mental shortcut (heuristic)?', 'A quick way of judging that usually helps but has patterns of error.', 'Fast but not always right.'],
        ['What is anchoring?', 'The first number we see pulls our later judgment toward it.', 'Even a random number.'],
        ['Give a shop example of anchoring.', '"Was $300, now $150."', 'It may never have been worth $300.'],
        ['What is the availability shortcut?', 'Events that are easy to remember feel more common.', 'Plane crashes in the news.'],
        ['What is confirmation bias?', 'Looking for information that agrees with what we already believe.', 'Bacon described it in 1620.'],
        ['Which habit helps before a big money decision?', 'Ask where your first number came from.', 'Then decide if it deserves weight.']],
      pxj: [['心の近道（ヒューリスティック）とは何か。', 'たいていは役立つが、決まった型のまちがいをもつ、すばやい判断のしかた。', '速いが、いつも正しいとはかぎらない。'],
        ['アンカリングとは何か。', '最初に見た数字が、あとの判断を引っぱること。', 'でたらめな数でも。'],
        ['店でのアンカリングの例を言う。', '「元300ドル、いま150ドル」。', 'もともと300ドルの値打ちがなかったかもしれない。'],
        ['思いうかびやすさの近道とは何か。', '思い出しやすいできごとは、多く起きるように感じる。', 'ニュースの飛行機事故。'],
        ['確証バイアスとは何か。', 'すでに信じていることに合う情報をさがすこと。', 'ベーコンが1620年に書いた。'],
        ['大きなお金の決定の前に役立つくせは？', '最初の数字がどこから来たかを問う。', 'それを重く見るべきかを決める。']]
    },
    lep13: {
      w: ['After a long run of blacks, gamblers believed red was "due," so they bet more and more on red.',
        'Each spin is independent: the wheel has no memory, so past results do not change the chance of the next one.',
        'A falling stock does not "owe" a rise; believing it must turn around soon is the same error as expecting red after many blacks.'],
      wj: ['黒が長く続いたあと、ギャンブラーは赤が「そろそろ来る」と信じ、赤にどんどん賭けた。',
        'どの回も独立している。ルーレットは前を覚えていないので、過去の結果は次の確率を変えない。',
        '下がった株が上がる「借り」はない。もうすぐ反転するはずと信じるのは、黒が続いたあとに赤を待つのと同じまちがい。'],
      q: [['Why does a long streak of blacks feel impossible, even though streaks happen often in random play?', 'Our minds expect random events to balance out quickly, so we see a long streak as a pattern that must break', ['Because streaks are against casino rules', 'Because the wheel favors red', 'Because twenty-six blacks never happened'], 'Small samples vary a lot; the "balancing" only shows up over very many spins.'],
        ['A couple has three sons and says, "Our next baby will surely be a girl." Suppose the chance of a girl is about one half for each birth. What should you tell them?', 'The chance is still about one half; the earlier births do not change the next one', ['The chance of a girl is now 100 percent', 'The chance of a girl is now zero', 'The chance depends on the day of the week'], 'Births, like spins, are (close to) independent events.']],
      qj: [['ランダムな遊びでは連続はよく起きるのに、黒が長く続くとありえないように感じるのはなぜか。', '心は、偶然のできごとがすぐにつりあうと期待するので、長い連続を、こわれるはずの型と見てしまう', ['連続はカジノの規則に反するから', 'ルーレットが赤をひいきするから', '黒の26回はじつは起きなかったから'], '少ない回数では大きくばらつく。「つりあい」は、とても多い回数でしか見えない。'],
        ['3人の息子がいる夫婦が「次の子はきっと女の子だ」と言います。どの出産でも女の子の確率がほぼ半分だとします。何と伝えるべきか。', '確率はやはりほぼ半分。前の出産は次を変えない', ['女の子の確率はいま100%', '女の子の確率はいま0', '確率は曜日で決まる'], '出産も、ルーレットの回と同じく、（ほぼ）独立したできごと。']],
      x: [['In 1814 Laplace wrote that when a number in the lottery of France "has not been drawn for a long time the crowd is eager to cover it with stakes." What error did he describe, and what did he say it rests on?', 'The gambler’s fallacy: people think past draws affect the next one, an illusion that carries them back to the "origin of events"', ['The sunk cost fallacy: people keep paying for old tickets', 'The default effect: people keep the same number', 'Loss aversion: people refuse to lose'], 'Laplace saw 200 years ago that each draw is independent.'],
        ['Laplace also tells of men who wanted a son and became anxious when many boys were born in their town that month, thinking girls were now more likely. What does this story add?', 'The same error appears outside gambling, in everyday hopes about chance events', ['Only gamblers make this error', 'Birth rates change every month by law', 'Boys and girls are born in fixed turns'], 'The fallacy is general: we expect chance to keep a balance sheet.']],
      xj: [['1814年、ラプラスは、フランスの宝くじで「長いあいだ出ていない数があると、人々はそれに賭けを重ねたがる」と書きました。彼はどんなまちがいを書き、それが何にもとづくと言ったか。', 'ギャンブラーの誤り。人は過去の抽選が次に影響すると考える。それは心を「できごとのはじまり」に引きもどす錯覚', ['埋没費用の誤り。古いくじに払い続ける', 'デフォルト効果。同じ数を選び続ける', '損失回避。損をこばむ'], 'ラプラスは200年前に、どの抽選も独立していると見ていた。'],
        ['ラプラスは、息子がほしい男たちが、その月に町で男の子がたくさん生まれると、今度は女の子が生まれやすいと思って不安になった話もしています。この話は何をつけ加えるか。', '同じまちがいは賭けごとの外でも、偶然のできごとへのふだんの願いの中に表れる', ['このまちがいをするのはギャンブラーだけ', '出生率は法律で毎月変わる', '男の子と女の子は決まった順に生まれる'], 'この誤りは広く起きる。私たちは、偶然が帳じりを合わせると期待する。']],
      f: { tr: 'Flip a coin 50 times and write H or T for each flip. Before each flip after the first ten, write which side you "feel" is coming. Then count: the longest streak, and how often your feeling was right. Write five sentences: did streaks appear more than you expected, and did your feelings beat 50 percent?',
        trj: 'コインを50回投げ、毎回、表か裏かを書く。はじめの10回のあとは、投げる前に「来そうな気がする」面を書く。数える：いちばん長い連続はいくつか、気持ちは何回当たったか。5文で書く：連続は思ったより多かったか。気持ちは50%を超えたか。',
        tm: 'My longest streak was five tails in a row, around flips 31–35, and I was sure heads was "due" after the third tail. My feeling was right 19 times out of 40, which is 47.5 percent, a little worse than guessing. Before I started I would have said a streak of five in 50 flips was very unlikely, but it is actually common. During the streak, the feeling that heads must come was strong, even though I knew the coin has no memory. Knowing the rule did not stop the feeling, but writing it down showed me it had no power to predict.',
        tmj: 'いちばん長い連続は、31〜35回めあたりの裏5回だった。裏が3回続いたあと、そろそろ表だと確信していた。気持ちが当たったのは40回中19回、47.5%で、当てずっぽうより少し悪かった。始める前なら、50回で5回の連続はめったにないと言っただろうが、じつはよくある。連続のあいだ、表が来るはずという気持ちは強かった。コインに記憶がないと知っていたのに。決まりを知っても気持ちは止まらなかったが、書いてみると、気持ちに予想する力はないとわかった。',
        refs: ['Pierre-Simon Laplace, A Philosophical Essay on Probabilities (1814; English translation by F. W. Truscott and F. L. Emory, 1902)', 'OpenStax, Introductory Statistics 2e, Chapter 3'] },
      ...RD(src('Pierre-Simon Laplace, A Philosophical Essay on Probabilities (1814; translated by F. W. Truscott and F. L. Emory, 1902), chapter "Concerning Illusions in the Estimation of Probabilities"', 'ピエール＝シモン・ラプラス『確率の哲学的試論』（1814年。トラスコットとエモリーの英訳、1902年）の章「確率の見積もりにおける錯覚について」（英語）',
        IA('philosophicaless00lapliala'), 39,
        'Find Laplace’s examples of the lottery of France and of the men who wanted sons. How does he explain the illusion? Which other illusions about chance does the chapter describe, and which still seem common today?', 'フランスの宝くじと、息子がほしい男たちの例を見つける。ラプラスはその錯覚をどう説明するか。章は、偶然についてほかにどんな錯覚を書いていて、そのうち今もよく見られるのはどれか。'),
        tb('st', '3.1', 'Terminology', '3-1-terminology', 19, 'Define an experiment, an outcome, the sample space and probability as the section does. What does the law of large numbers say, and why does it not mean that results balance out in a few tries?', '節の言い方で、実験・結果・標本空間・確率を定める。大数の法則は何を言い、それがなぜ「数回でつりあう」という意味ではないのか。'),
        tb('st', '3.2', 'Independent and Mutually Exclusive Events', '3-2-independent-and-mutually-exclusive-events', 28, 'What does it mean for two events to be independent? Show with P(A AND B) = P(A)P(B) why the chance of red after 25 blacks is the same as after none.', '2つのできごとが独立とはどういうことか。P(A かつ B) = P(A)P(B) を使い、黒25回のあとの赤の確率が、何もないときと同じである理由を示す。'),
        qp('st', 3, 'practice', 15), qp('st', 3, 'homework', 15)),
      px: [['When and where did black come up 26 times in a row?', 'On August 18, 1913, in Monte Carlo.', 'At a roulette table.'],
        ['What did gamblers start doing after about fifteen blacks?', 'Betting large amounts on red.', 'They thought red was "due."'],
        ['What is the gambler’s fallacy?', 'Believing past random results change the chance of the next one.', 'Chance does not keep score.'],
        ['What does it mean that each spin is independent?', 'One spin does not affect the next.', 'The wheel has no memory.'],
        ['Give an investing example of the same error.', 'Thinking a falling stock "must" rise soon.', 'Prices have no duty to turn.'],
        ['Who described this illusion in 1814?', 'Pierre-Simon Laplace.', 'With the lottery of France.']],
      pxj: [['黒が26回続いたのは、いつどこか。', '1913年8月18日、モンテカルロ。', 'ルーレットの台で。'],
        ['黒が約15回続いたあと、ギャンブラーは何を始めたか。', '赤に大金を賭けること。', '赤が「そろそろ来る」と思った。'],
        ['ギャンブラーの誤りとは何か。', '過去の偶然の結果が、次の確率を変えると信じること。', '偶然は帳じりを合わせない。'],
        ['どの回も独立しているとはどういうことか。', 'ある回が次の回に影響しないこと。', 'ルーレットは覚えていない。'],
        ['同じまちがいの投資の例を言う。', '下がった株が「もうすぐ上がるはず」と思うこと。', '値段に反転の義務はない。'],
        ['1814年にこの錯覚を書いたのはだれか。', 'ピエール＝シモン・ラプラス。', 'フランスの宝くじの例で。']]
    },
    lep12: {
      w: ['About 93 percent of the American students rated themselves above the middle, which cannot be true for more than half of any group.',
        'The households that traded most earned less than the market, mainly because of trading costs and too much faith in their own picks.',
        'Since frequent trading costs more and confident picks often fail, simple, diversified, low-cost plans tend to do better for most people.'],
      wj: ['アメリカの学生の約93%が、自分は真ん中より上だと答えた。どんな集団でも半分より多くがそうであることはありえない。',
        'いちばん多く売り買いした家庭は、市場全体より少なく稼いだ。おもに売り買いのコストと、自分の選びへの自信過剰のせい。',
        '売り買いが多いほどコストがかかり、自信のある選びもよく外れる。だから多くの人には、かんたんで分散した低コストの計画のほうがうまくいきやすい。'],
      q: [['Why can it not be true that about 93 percent of a group are above the middle (median) of that same group?', 'By definition, half the group is at or below the median, so at most about half can be above it', ['Because surveys are always wrong', 'Because driving cannot be measured', 'Because the middle changes every year'], 'The median splits a group in two; most people cannot be in the top half.'],
        ['A new manager plans to finish a big project in two weeks. Similar projects in the company have taken six to eight weeks. What does research on overconfidence suggest the manager should do?', 'Start from how long similar projects really took, then adjust; do not trust only the inside feeling', ['Keep the two-week plan, because confidence makes work faster', 'Promise one week to look strong', 'Ignore past projects because every project is new'], 'Looking at the record of similar cases (the outside view) corrects optimistic plans.']],
      qj: [['ある集団の約93%が、その同じ集団の真ん中（中央値）より上だということが、なぜありえないのか。', '定義から、集団の半分は中央値かそれより下にいるので、上にいられるのはせいぜい半分くらい', ['調査はいつもまちがっているから', '運転ははかれないから', '真ん中は毎年変わるから'], '中央値は集団を2つに分ける。ほとんどの人が上半分にいることはできない。'],
        ['新しいマネジャーは、大きな仕事を2週間で終える計画を立てます。会社のにた仕事は6〜8週間かかってきました。自信過剰の研究は、マネジャーがどうすべきだと示すか。', 'にた仕事が実際にかかった時間から出発して調整する。内側の感じだけを信じない', ['自信があると仕事が速くなるので、2週間の計画のままにする', '強く見せるため1週間と約束する', 'どの仕事も新しいので、過去の仕事は無視する'], 'にた例の記録（外からの見方）を見ると、楽観的な計画が直る。']],
      x: [['In 1776 Adam Smith wrote of "the over-weening conceit which the greater part of men have of their own abilities" and their "absurd presumption in their own good fortune," using the success of lotteries as proof. What modern idea is this, and what was his evidence?', 'Overconfidence and optimism: people buy lottery tickets though no lottery is fair, because they overvalue their own chance of gain', ['Loss aversion: people fear lotteries', 'The default effect: people buy tickets by habit', 'The ultimatum game: people punish lotteries'], 'Smith argued that lotteries survive only because people overrate their own luck.'],
        ['Thaler describes how National Football League teams pay a high price to trade up for an early draft pick, yet early picks often do not perform much better than later ones. What does this suggest about expert decision-makers?', 'Experts in a big business can also be overconfident about their ability to pick the best talent', ['Experts never make predictable mistakes', 'Early draft picks are always the best players', 'Football teams do not care about money'], 'Overconfidence is not only a beginner’s error; it appears in professional markets too.']],
      xj: [['1776年、アダム・スミスは「たいていの人が自分の能力についてもつ思い上がり」と「自分の幸運へのばかげた思いこみ」について書き、その証拠に宝くじがよく売れることをあげました。これは今のどんな考えで、彼の証拠は何だったか。', '自信過剰と楽観。公正な宝くじなどないのに人がくじを買うのは、自分が得をする見こみを高く見すぎるから', ['損失回避。人は宝くじをこわがる', 'デフォルト効果。人は習慣でくじを買う', '最後通牒ゲーム。人は宝くじを罰する'], 'スミスは、宝くじが続くのは人が自分の運を高く見すぎるからだと論じた。'],
        ['セイラーは、アメリカン・フットボールのプロリーグ（NFL）のチームが、ドラフトの早い指名権を得るために高い代価を払うのに、早く指名された選手は後の選手よりそれほど活躍しないことが多いと説明します。これは、専門家の決定について何を示すか。', '大きなビジネスの専門家も、いちばんよい人材を選ぶ自分の力について自信過剰になりうる', ['専門家は予測できるまちがいをしない', 'ドラフトの早い指名はいつもいちばんよい選手', 'フットボールのチームはお金を気にしない'], '自信過剰は初心者だけのまちがいではない。プロの市場にも表れる。']],
      f: { tr: 'Write down ten estimates with a range you are 90 percent sure contains the true answer: for example, the length of the Han River, the year a famous building was finished, the population of a country, the price of a common item last year. Then check each answer. Count how many true answers fell inside your ranges. Write five sentences: were you overconfident, and how would you change your ranges next time?',
        trj: '10この見積もりを、「本当の答えがこの範囲に入ると90%確か」という範囲で書く（漢江の長さ、有名な建物ができた年、ある国の人口、去年のふつうの品物の値段など）。それぞれ答えを調べる。本当の答えが範囲に入ったのはいくつかを数える。5文で書く：自信過剰だったか。次は範囲をどう変えるか。',
        tm: 'If my ranges were well calibrated, about nine of ten true answers should fall inside them. Only five did. For the length of the Han River I wrote 300–400 km, but it is about 494 km; for the year the Eiffel Tower was finished I wrote 1895–1905, but it was 1889. My ranges were too narrow because I wanted to sound precise. This is exactly the overconfidence in the lecture. Next time I will make each range about twice as wide, and I will ask, "What would make me wrong?" before I write it down.',
        tmj: '範囲の幅がちょうどよければ、10問中9問くらいの答えが入るはず。入ったのは5問だけだった。漢江の長さは300〜400kmと書いたが、本当は約494km。エッフェル塔ができた年は1895〜1905年と書いたが、1889年だった。正確そうに見せたくて、範囲がせますぎた。講の自信過剰そのものだ。次は範囲をそれぞれ約2倍に広げ、書く前に「どうなれば自分はまちがうか」と問う。',
        refs: ['Ola Svenson, "Are We All Less Risky and More Skillful than Our Fellow Drivers?" Acta Psychologica (1981)', 'Brad Barber and Terrance Odean, "Trading Is Hazardous to Your Wealth," Journal of Finance (2000)', 'Adam Smith, The Wealth of Nations (1776), Book I, Chapter X', 'Richard H. Thaler, Nobel Prize Lecture (2017), Sections VI–VII'] },
      ...RD(src('Adam Smith, The Wealth of Nations (1776), Book I, Chapter X, Part I, from "Fifthly, the wages of labour…" through the paragraphs on soldiers and sailors', 'アダム・スミス『国富論』（1776年）第1編第10章第1節、「第五に、労働の賃金は…」から兵士と船乗りの段落まで（英語）', GB(3300), 19,
        'Find the sentences about "over-weening conceit" and lotteries. Why does Smith say no lottery is ever "perfectly fair"? How does he use the same idea to explain why young people choose risky jobs such as soldier or sailor?', '「思い上がり」と宝くじについての文を見つける。スミスはなぜ、宝くじは決して「まったく公正」ではないと言うのか。同じ考えを使って、若者が兵士や船乗りのような危ない仕事を選ぶ理由をどう説明するか。'),
        src('Charles Darwin, The Descent of Man (1871), Introduction', 'チャールズ・ダーウィン『人間の由来』（1871年）序論（英語）', GB(2300), 11,
          'Find Darwin’s sentence that "ignorance more frequently begets confidence than does knowledge." In what context does he write it? How does it apply to people who are sure they will beat the market?', 'ダーウィンの「無知は知識よりもしばしば自信を生む」という文を見つける。どんな文脈で書いているか。市場に勝てると確信している人に、それはどうあてはまるか。'),
        THA('Section VI, "Finance," and Section VII, "Behavioral Firms"', 'の第6節「金融」と第7節「行動する企業」', 25,
          'What happened with 3Com and Palm in 2000, and why did it break the "law of one price"? What did Thaler and Cade Massey find about the NFL draft? Where do you see overconfidence in each story?', '2000年に3Com とパームで何が起き、なぜそれは「一物一価の法則」をやぶったのか。セイラーとケイド・マッシーは NFL のドラフトについて何を見つけたか。それぞれの話のどこに自信過剰が見えるか。'),
        tb('ob', '3.2', 'Barriers to Accurate Social Perception', '3-2-barriers-to-accurate-social-perception', 12, 'What are stereotyping and selective perception? How could they make a manager too sure about a person or a plan?', 'ステレオタイプと選択的知覚とは何か。それらはマネジャーを、人や計画についてどう自信過剰にしうるか。'),
        tb('ob', '3.3', 'Attributions: Interpreting the Causes of Behavior', '3-3-attributions-interpreting-the-causes-of-behavior', 8, 'What is the self-serving bias? How does it help explain why most people feel above average?', '自己奉仕バイアスとは何か。それは、ほとんどの人が自分を平均より上だと感じる理由をどう説明するか。'),
        qp('ob', 3, CRQ, 15), qp('ob', 3, CTC, 15)),
      px: [['Who asked students how good they were at driving, and when?', 'Ola Svenson, in 1981.', 'In the United States.'],
        ['What share rated themselves above the middle?', 'About 93 percent.', 'Only half can be.'],
        ['What is overconfidence?', 'Being more sure of our skill, knowledge or plans than the facts justify.', 'It appears almost everywhere.'],
        ['What did Barber and Odean study?', 'Tens of thousands of American households with stock accounts in the 1990s.', 'Published in 2000.'],
        ['What did they find?', 'The households that traded most earned clearly less than the market.', 'Costs and too much confidence.'],
        ['Is overconfidence all bad?', 'No; it helps people try hard things, but with money a little humility pays.', 'Simple, diversified, low-cost plans.']],
      pxj: [['学生に運転のうまさを聞いたのはだれで、いつか。', 'オラ・スヴェンソン。1981年。', 'アメリカで。'],
        ['自分は真ん中より上だと答えた割合は？', '約93%。', 'そうありえるのは半分だけ。'],
        ['自信過剰とは何か。', '自分の力・知識・計画を、事実が示すより確かだと思うこと。', 'ほとんどどこにでも表れる。'],
        ['バーバーとオディーンは何を調べたか。', '1990年代に株の口座をもつアメリカの何万もの家庭。', '2000年に発表。'],
        ['何がわかったか。', 'いちばん多く売り買いした家庭は、市場よりはっきり少なく稼いだ。', 'コストと自信過剰。'],
        ['自信過剰はすべて悪いか。', 'いいえ。むずかしいことに挑む助けになる。でもお金では少しの謙虚さが得になる。', 'かんたんで分散した低コストの計画。']]
    },
    lep4: {
      w: ['When the hidden helpers all gave the same wrong answer, many real participants went along with them at least once, though alone they would have been right.',
        'Herding is buying because others are buying; the crowd’s demand, not real value, pushes prices up.',
        'A single ally who gave the right answer broke the pressure: people no longer felt they would stand out alone.'],
      wj: ['こっそり協力する人たちがみな同じまちがった答えを言うと、本当の参加者の多くが少なくとも1回はそれに合わせた。ひとりなら正しく答えられたのに。',
        '群れ行動（ハーディング）とは、ほかの人が買うから買うこと。本当の値打ちではなく、群れの需要が値段をおし上げる。',
        '正しい答えを言う仲間がひとりいるだけで、圧力はくずれた。ひとりだけ目立つと感じなくなったから。'],
      q: [['Why is social proof ("many people do it, so it must be right") a useful shortcut but not a proof?', 'Others may know something we do not, but they may also be copying each other, so the crowd can be wrong together', ['Because crowds are always wrong', 'Because only experts count as people', 'Because numbers cannot be counted'], 'A crowd adds information only when its members judge independently.'],
        ['A new restaurant has a long line outside, and a friend says, "It must be great; let’s wait an hour." Suppose the owner hired people to stand in line on opening week. What does this lecture suggest?', 'A line is social proof, which can be created on purpose; check independent signals such as reviews by people who paid', ['Always join the longest line', 'Never eat at a popular restaurant', 'Lines prove the food is safe'], 'Social proof can be manufactured, so look for independent evidence.']],
      qj: [['社会的証明（「多くの人がしているから正しいはず」）が、役に立つ近道ではあっても証明ではないのはなぜか。', 'ほかの人は自分の知らないことを知っているかもしれないが、たがいにまねしているだけかもしれず、群れはいっしょにまちがえうるから', ['群れはいつもまちがっているから', '専門家だけが人として数えられるから', '数は数えられないから'], '群れが情報をくわえるのは、ひとりひとりが別々に判断するときだけ。'],
        ['新しいレストランの外に長い行列があり、友だちが「すごくおいしいはず。1時間待とう」と言います。店主が開店の週に、行列に並ぶ人をやとっていたとします。この講は何を示すか。', '行列は社会的証明で、わざとつくることもできる。お金をはらった人のレビューのような、別々の手がかりを確かめる', ['いつもいちばん長い行列に並ぶ', '人気の店では決して食べない', '行列は食べ物が安全な証明'], '社会的証明はつくりだせる。だから、別々の証拠をさがす。']],
      x: [['Charles Mackay (1841) tells how in Holland around 1636 a single tulip bulb, the Semper Augustus, was thought "very cheap" at 5,500 florins, and how "as this conviction spread, prices fell, and never rose again." Which ideas from this lecture does the story show?', 'Herding and social proof: prices rose because everyone was buying to resell, then crashed when confidence spread the other way', ['The endowment effect only', 'The default effect only', 'The ultimatum game'], 'Mackay’s tulip story is a classic picture of herding, though historians now think he exaggerated parts of it.'],
        ['Gustave Le Bon (1895) wrote that "the crowd is always intellectually inferior to the isolated individual," while the line experiment found that one ally reduced conformity. How could you use both ideas when your class must vote on a plan?', 'Ask everyone to write their own view first, and make it safe for one person to disagree, so independent judgments are not lost in the crowd', ['Let the loudest person decide for everyone', 'Vote only after everyone agrees aloud', 'Never let groups decide anything'], 'Independent first judgments and a visible dissenter both weaken herd pressure.']],
      xj: [['チャールズ・マッケイ（1841年）は、1636年ごろのオランダで、センペル・アウグストゥスというチューリップの球根1つが5,500フローリンでも「とても安い」と思われたこと、そして「この確信が広まると、値段は下がり、二度と上がらなかった」ことを書いています。この話が示す、この講の考えは？', '群れ行動と社会的証明。みなが転売のために買ったので値段が上がり、確信が反対向きに広がると暴落した', ['保有効果だけ', 'デフォルト効果だけ', '最後通牒ゲーム'], 'マッケイのチューリップの話は群れ行動の古典的な絵。ただし今の歴史家は、一部を大げさだと考えている。'],
        ['ギュスターヴ・ル・ボン（1895年）は「群衆は、ひとりの人よりいつも知的に劣る」と書き、線の実験では、仲間がひとりいると同調がへりました。クラスで計画について投票するとき、2つの考えをどう使えるか。', 'まず全員に自分の考えを書かせ、ひとりが反対しても安全な場にする。そうすれば、別々の判断が群れの中に消えない', ['いちばん声の大きい人に全員のことを決めさせる', '全員が声に出して賛成してから投票する', '集団には何も決めさせない'], '最初の別々の判断と、見える反対者は、どちらも群れの圧力を弱める。']],
      f: { tr: 'Watch how one choice spreads in a group this week: what people order at lunch, a song or app friends start using, a comment thread online. Note who chose first and who followed. Then write five sentences: what made people follow (information or wanting to fit in), and one moment where you followed or resisted the crowd yourself.',
        trj: '今週、ある選択が集団の中でどう広がるかを見る（昼に何を注文するか、友だちが使いはじめた歌やアプリ、ネットのコメント欄など）。だれが先に選び、だれが続いたかを書く。そのうえで5文で書く：人が続いたのは何のためか（情報か、合わせたい気持ちか）。自分が群れに続いた、または逆らった場面を1つ。',
        tm: 'At lunch on Tuesday, the first person at our table ordered the new spicy noodle dish, and four of the next five people ordered it too. When I asked, two said it looked good on the first person’s tray (information), and two said they "just went with it" (fitting in). Online, a post with many early likes kept getting more likes, while a better post with no early likes stayed unseen. I followed the crowd when I downloaded a study app everyone was using, but later found that I prefer my paper notebook. Next time I will try to decide before I see what others choose.',
        tmj: '火曜の昼、テーブルで最初の人が新しい辛い麺を注文し、次の5人のうち4人も同じものを頼んだ。聞いてみると、2人は最初の人のトレーの上でおいしそうに見えたから（情報）、2人は「なんとなく合わせた」（合わせたい気持ち）と言った。ネットでは、はじめにいいねが多くついた投稿がさらにいいねを集め、もっとよい投稿は、はじめのいいねがなくて見られないままだった。私はみんなが使っている勉強アプリを入れて群れに続いたが、あとで紙のノートのほうが好きだとわかった。次は、ほかの人の選択を見る前に決めてみる。',
        refs: ['Solomon Asch, "Opinions and Social Pressure," Scientific American (1955)', 'Charles Mackay, Extraordinary Popular Delusions and the Madness of Crowds (1841)', 'Gustave Le Bon, The Crowd: A Study of the Popular Mind (1895)'] },
      ...RD(src('Charles Mackay, Memoirs of Extraordinary Popular Delusions and the Madness of Crowds (1841), chapter "The Tulipomania"', 'チャールズ・マッケイ『狂気とバブル（異常な大衆の妄想と群衆の狂気）』（1841年）の章「チューリップ狂」（英語）', GB(24518), 27,
        'Tell the story of the tulip mania in five steps, from the arrival of the flower to the crash. Find the story of the sailor and the red herring. Which parts sound like careful history, and which sound like a good story that may be exaggerated?', 'チューリップ狂の話を、花の到来から暴落まで5つの段階で語る。船乗りと赤いニシンの話を見つける。どの部分が注意深い歴史に聞こえ、どの部分が大げさかもしれないおもしろい話に聞こえるか。'),
        src('Gustave Le Bon, The Crowd: A Study of the Popular Mind (1895; English translation 1896), Book I, Chapter I, "General Characteristics of Crowds"', 'ギュスターヴ・ル・ボン『群衆心理』（1895年。英訳1896年）第1編第1章「群衆の一般的な特ちょう」（英語）', GB(445), 26,
          'What three causes does Le Bon give for the special behavior of people in a crowd (numbers and anonymity, contagion, suggestibility)? Find his sentence about the crowd being "intellectually inferior." Which of his claims would you want to test with an experiment like the line study?', 'ル・ボンは、群衆の中の人の特別なふるまいに、どんな3つの原因をあげるか（数と匿名、感染、暗示されやすさ）。群衆は「知的に劣る」という文を見つける。彼の主張のうち、線の実験のような実験でためしたいのはどれか。'),
        tb('psy', '12.4', 'Conformity, Compliance, and Obedience', '12-4-conformity-compliance-and-obedience', 23, 'Describe Asch’s line experiment as the section does: what share of participants conformed at least once, and what reduced conformity? What is groupthink?', '節の説明で、アッシュの線の実験を述べる。少なくとも1回同調した参加者の割合は？何が同調をへらしたか。集団思考（グループシンク）とは何か。'),
        tb('ob', '6.6', 'Group Decision-Making', '6-6-group-decision-making', 7, 'What are the strengths and weaknesses of group decisions? Which techniques does the section suggest to avoid groupthink?', '集団での決定の強みと弱みは何か。節は、集団思考をさけるためにどんな方法をすすめるか。'),
        qp('psy', 12, CTQ, 15), qp('psy', 12, RV, 15)),
      px: [['What did participants compare in the 1950s experiment?', 'The lengths of lines.', 'Almost nobody gets it wrong alone.'],
        ['What did the hidden helpers do?', 'They all gave the same wrong answer.', 'Seven people in the room.'],
        ['How many participants went along at least once?', 'About three in four.', 'Group pressure is strong.'],
        ['What are the two reasons we follow others?', 'They might know something, and we do not want to stand out.', 'Information and fitting in.'],
        ['What is herding in markets?', 'Investors buying because everyone else is buying.', 'It pushes prices above real value.'],
        ['What reduced conformity?', 'One other person giving the right answer.', 'An ally breaks the pressure.']],
      pxj: [['1950年代の実験で、参加者は何をくらべたか。', '線の長さ。', 'ひとりならほとんどまちがえない。'],
        ['こっそり協力する人たちは何をしたか。', 'みな同じまちがった答えを言った。', '部屋の7人。'],
        ['少なくとも1回合わせた参加者はどれくらいか。', '約4人に3人。', '集団の圧力は強い。'],
        ['人がほかの人に続く2つの理由は？', 'ほかの人が何か知っているかもしれないこと、目立ちたくないこと。', '情報と、合わせること。'],
        ['市場の群れ行動とは何か。', 'みなが買うから買うこと。', '値段を本当の値打ちより上におし上げる。'],
        ['何が同調をへらしたか。', '正しい答えを言う人がひとりいること。', '仲間が圧力をくずす。']]
    },
    lep10: {
      w: ['If the responder says no, the proposer’s offer disappears and both players leave with nothing.',
        'Many responders turn down offers of one or two dollars out of ten, paying with their own money to punish what feels unfair.',
        'People reject free money and offer more than the minimum, so fairness must be part of what drives economic choices.'],
      wj: ['受け手がことわると、提案はなくなり、2人とも何ももらわずに終わる。',
        '多くの受け手は、10ドルのうち1〜2ドルの提案をことわる。自分のお金をはらってでも、不公平だと感じるものを罰する。',
        '人はただのお金をことわり、最低より多く提案する。だから公平さは、経済の選択を動かすものの一部のはず。'],
      q: [['Why do most proposers offer four or five dollars instead of one?', 'They expect low offers to be rejected as unfair, and many also care about being fair themselves', ['Because the rules force them to', 'Because they want to lose money', 'Because one-dollar coins do not exist'], 'Proposers predict the responder’s sense of fairness, and many share it.'],
        ['A hardware store has sold snow shovels for $15. The morning after a big snowstorm, it raises the price to $20. In Kahneman, Knetsch and Thaler’s survey, what did most people say, and what might happen to the store?', 'Most (82 percent) called it unfair, and customers may punish the store by shopping elsewhere later', ['Most called it smart business and praised the store', 'Nobody noticed the price change', 'Everyone bought two shovels'], 'People judge prices by fairness, not only by supply and demand.']],
      qj: [['多くの提案者が1ドルではなく4〜5ドルを提案するのはなぜか。', '低い提案は不公平だとことわられると予想し、また多くの人は自分も公平でいたいと思うから', ['規則でそうしなければならないから', 'お金を失いたいから', '1ドル硬貨がないから'], '提案者は受け手の公平さの感覚を予想し、多くは自分もそれをもっている。'],
        ['ある金物屋は雪かき用のシャベルを15ドルで売ってきました。大雪の翌朝、値段を20ドルに上げます。カーネマン、クネッチ、セイラーの調査で、多くの人は何と答え、店に何が起こりうるか。', '多く（82%）が不公平だと答えた。客はあとで別の店で買うことで、店を罰するかもしれない', ['多くは賢い商売だとほめた', 'だれも値上げに気づかなかった', 'みなシャベルを2本買った'], '人は値段を、需要と供給だけでなく公平さでも判断する。']],
      x: [['Adam Smith wrote in 1759 that "resentment seems to have been given us by nature for defence, and for defence only. It is the safeguard of justice." How does this help explain why responders reject unfair offers?', 'Resentment of unfair treatment is a natural defense of justice, so people are willing to pay a cost to answer it', ['It shows that resentment is always bad and should be removed', 'It proves people do not care about money', 'It means only judges should punish anyone'], 'Smith saw the urge to punish injustice as part of what holds society together.'],
        ['Smith also argued that "beneficence … is less essential to the existence of society than justice." In the ultimatum game, which matters more for keeping the deal alive: being generous or not being unfair?', 'Not being unfair: offers seen as unjust are rejected, while generosity beyond a fair share is a bonus', ['Being as generous as possible, giving away everything', 'Neither; only the rules matter', 'Being unfair, so the responder learns a lesson'], 'Justice is the minimum society needs; generosity is welcome but not required.']],
      xj: [['アダム・スミスは1759年に「憤りは、自然から身を守るために、しかも身を守るためだけに与えられたようだ。それは正義の守り手である」と書きました。これは、受け手が不公平な提案をことわる理由の説明にどう役立つか。', '不公平なあつかいへの憤りは、正義を守る自然なはたらきなので、人はコストをはらってでもそれにこたえる', ['憤りはいつも悪く、なくすべきだと示す', '人はお金を気にしないことを証明する', '罰してよいのは裁判官だけだという意味'], 'スミスは、不正を罰したい気持ちを、社会をつなぎとめるものの一部と見た。'],
        ['スミスはまた「慈恵（親切）は、正義ほど社会の存在にとって不可欠ではない」と論じました。最後通牒ゲームで、取引を成り立たせるためにより大事なのはどちらか。気前がよいことか、不公平でないことか。', '不公平でないこと。不正と見られる提案はことわられるが、公平な分より多い気前のよさはおまけ', ['できるだけ気前よく、全部わたすこと', 'どちらでもない。規則だけが大事', '受け手に教えるため、不公平にすること'], '正義は社会に要る最低限。気前のよさはありがたいが、必須ではない。']],
      f: { tr: 'Play the ultimatum game with three people, using ten pieces of candy, coins or points. You are the proposer once and the responder once with each person if possible. Write down every offer and decision. Then write five sentences: what offers were made, which were rejected, and what reasons people gave in their own words.',
        trj: 'キャンディ・硬貨・点など10こを使い、3人と最後通牒ゲームをする。できればひとりにつき1回ずつ、提案者と受け手の両方になる。提案と決定をすべて書く。そのうえで5文で書く：どんな提案が出て、どれがことわられ、人は自分のことばでどんな理由を言ったか。',
        tm: 'I played with my roommate, my cousin and a classmate, using ten coins. As proposers, all three offered me four or five coins; I accepted every time. As responder, my roommate accepted my offer of three coins, but my cousin rejected two coins and said, "It is only two coins, but it felt like you were laughing at me." My classmate said she would accept anything above zero "because free is free," but then rejected one coin anyway. Everyone explained their choices with words like fair, insult and respect, not with arithmetic. The game showed me that people price fairness, even with coins.',
        tmj: 'ルームメイト・いとこ・クラスメイトと、10枚の硬貨でやった。提案者としては、3人とも私に4枚か5枚を提案し、私は毎回受けた。私が提案者のとき、ルームメイトは3枚の提案を受けたが、いとこは2枚をことわって「たった2枚だけど、ばかにされている気がした」と言った。クラスメイトは「ただはただだから」0より多ければ何でも受けると言ったのに、1枚はやはりことわった。だれもが、計算ではなく、公平・侮辱・尊重といったことばで選択を説明した。人は硬貨でも公平さに値段をつけるのだとわかった。',
        refs: ['Werner Güth, Rolf Schmittberger and Bernd Schwarze, "An Experimental Analysis of Ultimatum Bargaining," Journal of Economic Behavior and Organization (1982)', 'Richard H. Thaler, Nobel Prize Lecture (2017), Section IV', 'Adam Smith, The Theory of Moral Sentiments (1759), Part II'] },
      ...RD(THA('Section IV, "Fairness"', 'の第4節「公平さ」', 7,
        'What did the snow shovel survey find? Describe the game Kahneman, Knetsch and Thaler designed to test whether people would punish unfair behavior, and how it relates to Güth’s ultimatum game.', '雪かきシャベルの調査で何がわかったか。カーネマン、クネッチ、セイラーが、人が不公平なふるまいを罰するかをためすために作ったゲームを説明し、ギュートの最後通牒ゲームとの関係を言う。'),
        TMS('Part II, Section II, Chapters I–II ("Comparison of those two virtues" and "Of the sense of justice, of remorse, and of the consciousness of merit")', '第2部第2篇第1〜2章（「2つの徳のくらべ」と「正義の感覚、良心のとがめ、功績の自覚について」）', 29,
          'What is the difference between justice and beneficence for Smith? Why may justice be "extorted by force" but beneficence may not? Find the sentence on resentment as a defense, and connect it to the ultimatum game.', 'スミスにとって、正義と慈恵のちがいは何か。なぜ正義は「力でしいてよい」が、慈恵はそうでないのか。身を守るものとしての憤りの文を見つけ、最後通牒ゲームとむすびつける。'),
        tb('ob', '7.3', 'Process Theories of Motivation', '7-3-process-theories-of-motivation', 63, 'Explain equity theory: how do people compare their inputs and outcomes with others, and what do they do when they feel under-rewarded? How does this match the responders’ behavior?', '公平理論を説明する：人は自分の投入と成果をほかの人とどうくらべ、報われていないと感じたらどうするか。それは受け手のふるまいとどう合うか。'),
        qp('ob', 7, CRQ, 15)),
      px: [['Who first tested the ultimatum game, and when?', 'Werner Güth and colleagues, in 1982.', 'In Germany.'],
        ['What does the proposer do?', 'Offers any part of a sum of money to the responder.', 'For example, of ten dollars.'],
        ['What happens if the responder rejects?', 'Both get nothing.', 'Rejecting costs the responder too.'],
        ['What does standard economics predict?', 'The proposer offers one dollar and the responder accepts.', 'One dollar is better than nothing.'],
        ['What do real people do?', 'Most offer four or five dollars, and many reject low offers.', 'They pay to punish unfairness.'],
        ['What does the game show?', 'Fairness is part of how people make economic choices.', 'Patterns are similar across countries, with cultural differences.']],
      pxj: [['最後通牒ゲームを最初にためしたのはだれで、いつか。', 'ヴェルナー・ギュートたち。1982年。', 'ドイツで。'],
        ['提案者は何をするか。', 'お金の一部を受け手に提案する。', 'たとえば10ドルのうちから。'],
        ['受け手がことわるとどうなるか。', '2人とも何ももらえない。', 'ことわると受け手も損をする。'],
        ['ふつうの経済学は何を予想するか。', '提案者は1ドルを提案し、受け手は受ける。', '1ドルでも0よりはよい。'],
        ['実際の人はどうするか。', '多くは4〜5ドルを提案し、多くの受け手は低い提案をことわる。', '不公平を罰するためにはらう。'],
        ['このゲームは何を示すか。', '公平さは、人が経済の選択をするしかたの一部だということ。', '国がちがっても型はにている（文化の差はある）。']]
    },
    lep3: {
      w: ['Present bias means a reward now feels much bigger than the same reward later, more than a steady patience would allow.',
        'Each new month becomes "now" when it arrives, and the present again feels more important than the future plan.',
        'Automatic savings move money before the present-minded self can spend it, so the plan does not depend on willpower each month.'],
      wj: ['現在バイアスとは、今の報酬が、同じ報酬をあとでもらうよりずっと大きく感じられること。一定の我慢強さで説明できる以上に。',
        '新しい月が来ると、その月が「今」になり、また今のほうが将来の計画より大事に感じられる。',
        '自動の積み立ては、今を大事にする自分が使う前にお金を動かすので、計画が毎月の意志の力にたよらなくてすむ。'],
      q: [['Why do people who prefer $110 in a year and a week over $100 in a year often take $100 today over $110 next week?', 'The one-week wait is the same, but a reward right now gets extra weight that a reward in a year does not', ['Because $100 is worth more than $110', 'Because banks close for a week', 'Because people forget about next week'], 'Impatience is strongest when one choice is immediate.'],
        ['A student wants to study for an exam in three weeks but keeps watching videos "just for tonight." Which plan works with present bias instead of against it?', 'Set a tiny first step for tonight, such as 15 minutes of review, and put the phone in another room before starting', ['Wait until the night before the exam, when motivation is high', 'Promise to study ten hours next weekend', 'Delete all study materials'], 'Small first steps and changes to surroundings make the good choice easy now.']],
      qj: [['1年後の100ドルより1年と1週間後の110ドルを選ぶ人が、今日の100ドルと来週の110ドルでは、しばしば100ドルを選ぶのはなぜか。', '1週間の待ちは同じだが、すぐもらえる報酬には、1年後の報酬にはない上乗せの重みがつくから', ['100ドルは110ドルより値打ちがあるから', '銀行が1週間しまるから', '人は来週のことを忘れるから'], '待てなさは、一方がすぐのときにいちばん強い。'],
        ['ある学生は3週間後の試験のために勉強したいのに、「今夜だけ」と動画を見続けてしまいます。現在バイアスに逆らうのではなく、それとうまくつきあう計画はどれか。', '今夜のごく小さな最初の一歩（15分の見直しなど）を決め、始める前にスマホを別の部屋に置く', ['やる気の出る試験の前の夜まで待つ', '来週末に10時間勉強すると約束する', '勉強の教材を全部消す'], '小さな最初の一歩とまわりの変化が、今、よい選択をしやすくする。']],
      x: [['In 1889 the economist Eugen von Böhm-Bawerk wrote that "we systematically underestimate future wants," and asked which of us has not eaten a dish "which the doctor had forbidden." His chapter also calls whole peoples "savages" and uses insulting examples. How should a careful reader use this source?', 'Take his clear description of present bias seriously, while noticing that his examples reflect the prejudice of his time and are not evidence about any people', ['Reject everything in the chapter because of the prejudice', 'Accept the insulting examples as scientific facts', 'Skip old sources completely'], 'Old sources can be useful and biased at once; read them with both eyes open.'],
        ['Benjamin Franklin’s "Father Abraham" (1758) warns that "many a little makes a mickle" and that "what maintains one vice would bring up two children." Which modern advice about present bias do these sayings support?', 'Small daily choices add up, so automatic saving and small rules matter more than rare big efforts', ['Spend everything today because the future is uncertain', 'Only large purchases matter', 'Saving is impossible for most people'], 'Franklin’s proverbs are rules set in advance, the same tool behavioral economists recommend.']],
      xj: [['1889年、経済学者オイゲン・フォン・ベーム＝バヴェルクは「私たちは将来の欲求をいつも低く見積もる」と書き、「医者に禁じられた」料理を食べたことのない人がいるだろうかと問いました。この章は、ある民族全体を「未開人」とよび、人を侮辱する例も使っています。注意深い読み手は、この原典をどう使うべきか。', '現在バイアスの明快な説明はまじめに受けとり、例はその時代のかたよりを表したもので、どんな民族についての証拠でもないことに気づく', ['かたよりがあるので、章のすべてをすてる', '侮辱的な例を科学の事実として受け入れる', '古い原典はまったく読まない'], '古い原典は、役に立つことと、かたよっていることが同時にありうる。両方を見て読む。'],
        ['ベンジャミン・フランクリンの「アブラハム老人」（1758年）は「ちりも積もれば山となる」「ひとつの悪いくせを養うお金で、子ども2人が育つ」と注意します。これらのことわざは、現在バイアスについての今のどんな助言を支えるか。', '毎日の小さな選択が積み重なるので、まれな大きながんばりより、自動の積み立てや小さなルールが大事', ['将来はわからないので今日すべて使う', '大きな買い物だけが大事', 'ほとんどの人には貯金は無理'], 'フランクリンのことわざは前もって決めるルールで、行動経済学者がすすめる道具と同じ。']],
      f: { tr: 'Pick one goal you keep postponing "until next month." Design a plan that works with present bias: (1) make the first step take less than five minutes, (2) make it automatic or put it at a fixed time, and (3) give yourself a small reward right after. Follow the plan for seven days and keep a short log. Then write five sentences on what happened.',
        trj: '「来月から」とのばし続けている目標を1つえらぶ。現在バイアスとうまくつきあう計画を立てる：（1）最初の一歩を5分未満にする、（2）自動にするか、決まった時間に置く、（3）すぐあとに小さなごほうびをあげる。7日間計画どおりにやり、短い記録をつける。何が起きたかを5文で書く。',
        tm: 'My goal was to save for a laptop, which I had postponed for six months. I set an automatic transfer of 5,000 won a day from my checking account to a separate savings account, so I did not have to decide each day. My first step took three minutes: opening the account in my banking app. My reward was a small checkmark on a paper chart on my door. After seven days I had 35,000 won saved without thinking about it, and I did not miss the money. The plan worked because the hard choice was made once, when I was calm.',
        tmj: '目標はノートパソコンのための貯金で、6か月のばしていた。毎日5,000ウォンを、ふだんの口座から別の貯金口座へ自動で移すようにしたので、毎日決めなくてよくなった。最初の一歩は3分：銀行アプリで口座をひらくこと。ごほうびは、ドアにはった紙の表の小さなチェック。7日後、考えずに35,000ウォンたまり、お金がなくてこまることもなかった。むずかしい選択を、落ち着いているときに一度だけしたので、計画はうまくいった。',
        refs: ['Eugen von Böhm-Bawerk, The Positive Theory of Capital (1889; translated by William Smart, 1891), Book V, Chapter III', 'Benjamin Franklin, "The Way to Wealth" (1758)', 'Richard H. Thaler, Nobel Prize Lecture (2017), Section II'] },
      ...RD(THA('Section II, "Understanding Cashews: The Planner and the Doer"', 'の第2節「カシューナッツを理解する：計画する自分と実行する自分」', 5,
        'Why were Thaler’s dinner guests happy when the cashews were removed? What are the "planner" and the "doer"? How does Odysseus’s mast fit the model?', 'セイラーの夕食の客は、なぜカシューナッツを下げられてよろこんだのか。「計画する自分」と「実行する自分」とは何か。オデュッセウスの帆柱はこのモデルにどうあてはまるか。'),
        src('Eugen von Böhm-Bawerk, The Positive Theory of Capital (1889; translated by William Smart, 1891), Book V, Chapter III, "Underestimate of the Future"', 'オイゲン・フォン・ベーム＝バヴェルク『資本の積極理論』（1889年。ウィリアム・スマート英訳、1891年）第5編第3章「将来の過小評価」（英語）', IA('PositiveTheoryOfCapital'), 22,
          'What causes of the "underestimate of the future" does Böhm-Bawerk give? Find his examples of the forbidden dish and the postponed task. Which examples show the prejudices of his time, and how would you rewrite one with a fair modern example?', 'ベーム＝バヴェルクは「将来の過小評価」にどんな原因をあげるか。禁じられた料理と、のばした用事の例を見つける。どの例がその時代のかたよりを表しているか。1つを、公平な今の例に書きかえるとどうなるか。'),
        src('Benjamin Franklin, "The Way to Wealth" (Preface to Poor Richard Improved, 1758)', 'ベンジャミン・フランクリン「富に至る道」（『改良版・貧しいリチャードの暦』序文、1758年）（英語）', GB(43855), 30,
          'Pick five of Poor Richard’s sayings and translate each into a modern rule against present bias (for example, "for want of a nail …"). Which of them would you actually use?', '貧しいリチャードのことわざを5つえらび、それぞれを現在バイアスに対する今のルールに言いかえる（たとえば「釘1本がないために…」）。実際に使いたいのはどれか。'),
        tb('fin', '7.1', 'Now versus Later Concepts', '7-1-now-versus-later-concepts', 3, 'Why is money today worth more than the same amount later, according to the section?', '節によれば、今日のお金が、あとの同じ額より値打ちがあるのはなぜか。'),
        tb('fin', '7.2', 'Time Value of Money (TVM) Basics', '7-2-time-value-of-money-tvm-basics', 18, 'What are present value and future value? Use them to compare $100 today with $110 in one week. Is preferring $100 today always present bias, or can it be rational?', '現在価値と将来価値とは何か。それを使って、今日の100ドルと1週間後の110ドルをくらべる。今日の100ドルを選ぶのはいつも現在バイアスか。合理的なこともあるか。'),
        qp('fin', 7, RV, 15), qp('fin', 7, 'problems', 15)),
      px: [['What is present bias?', 'Valuing rewards now much more than later ones.', 'Now feels far more important.'],
        ['Give the $100 and $110 example.', 'Many take $100 today over $110 next week, but wait for $110 when both are a year away.', 'The extra week is the same.'],
        ['Why does "next month" never come?', 'When it arrives, now feels more important again.', 'The future self never gets the job.'],
        ['How do automatic savings help?', 'They move money before we can spend it.', 'No daily willpower needed.'],
        ['How do small rewards help?', 'They make the future feel closer.', 'A reward right after the effort.'],
        ['Why make the first step tiny?', 'It lowers the cost of starting now.', 'Like one push-up.']],
      pxj: [['現在バイアスとは何か。', '今の報酬を、あとの報酬よりずっと高く見ること。', '今がずっと大事に感じる。'],
        ['100ドルと110ドルの例を言う。', '多くの人は来週の110ドルより今日の100ドルをとるが、両方1年先なら110ドルを待つ。', '1週間の差は同じ。'],
        ['「来月」がいつまでも来ないのはなぜか。', '来たときには、また今のほうが大事に感じるから。', '将来の自分には役目がまわってこない。'],
        ['自動の積み立てはどう役立つか。', '使う前にお金を動かす。', '毎日の意志の力が要らない。'],
        ['小さなごほうびはどう役立つか。', '将来を近く感じさせる。', 'がんばったすぐあとのごほうび。'],
        ['最初の一歩を小さくするのはなぜか。', '今始めるコストを下げるから。', '腕立て1回のように。']]
    },
    lep9: {
      w: ['Germany and Austria are similar in culture; the big difference was whether doing nothing on the form meant yes or no.',
        'A default is the option that happens if we make no active choice, and most people stay with it.',
        'Automatic enrollment, with the freedom to leave, raised participation from under half to well over 80 percent.'],
      wj: ['ドイツとオーストリアは文化がにている。大きなちがいは、用紙で何もしないことが「はい」か「いいえ」かだった。',
        'デフォルトとは、自分から選ばなかったときに起きる選択肢。ほとんどの人はそのままにする。',
        'やめる自由を残した自動加入で、加入率は半分未満から80%をはるかに超えるまで上がった。'],
      q: [['Why are defaults so powerful, even when changing them takes only a tick in a box?', 'Choosing takes effort, people tend to put off decisions, and a default can feel like a recommendation', ['Because changing a default is forbidden', 'Because people cannot read forms', 'Because defaults are always the best option'], 'Inertia, procrastination and implied endorsement all keep people at the default.'],
        ['A company changes its pension plan so that new workers are enrolled automatically at 3 percent of pay, but can leave at any time. Suppose many workers stay at exactly 3 percent for years. What problem does this show, and how did Save More Tomorrow address it?', 'People also stick to the default rate, so if it is too low they save too little; Save More Tomorrow commits workers in advance to raise the rate with future pay raises', ['It shows defaults do not work at all', 'It shows workers hate saving and should be forced', 'It shows 3 percent is always the right rate'], 'Defaults shape amounts as well as membership; automatic increases fix a low starting rate.']],
      qj: [['デフォルトを変えるのは、箱に印をつけるだけなのに、デフォルトがこれほど強いのはなぜか。', '選ぶには手間がかかり、人は決めるのを先のばしにしがちで、デフォルトはおすすめのように感じられるから', ['デフォルトを変えるのは禁止されているから', '人は用紙が読めないから', 'デフォルトはいつもいちばんよい選択だから'], '動かなさ、先のばし、すすめられている感じが、人をデフォルトにとどめる。'],
        ['ある会社は年金の制度を変え、新しい社員を給料の3%で自動加入させますが、いつでもやめられます。多くの社員が何年もちょうど3%のままだとします。これはどんな問題を示し、「明日はもっと貯金しよう（Save More Tomorrow）」はそれにどう取り組んだか。', '人は掛け金の率のデフォルトにもとどまるので、低すぎると貯金が少なすぎる。「明日はもっと貯金しよう」は、将来の昇給のたびに率を上げることを、前もって約束させる', ['デフォルトはまったく効かないことを示す', '社員は貯金がきらいなので強制すべきだと示す', '3%がいつも正しい率だと示す'], 'デフォルトは、入るかどうかだけでなく額も決める。自動で上げる仕組みが、低い出発の率を直す。']],
      x: [['In 2000 Sweden launched a pension plan with a default fund, but a large advertising campaign urged people to choose their own funds; two thirds did. Years later, Thaler reports, 97 percent of those choosers were still in their own portfolios and fewer than 10 percent traded in a typical year. What does this show?', 'Once made, a choice itself becomes a new default: people tend to stay with whatever they start with, active or passive', ['Advertising never changes behavior', 'Everyone in Sweden is an expert investor', 'Default funds are illegal in Sweden'], 'Thaler calls this "nudges are forever": inertia keeps the first choice in place.'],
        ['England’s Organ Donation (Deemed Consent) Act 2019 created an "opt-out" system, but it does not apply to children under 18, to people who had not lived in England for at least 12 months, or to people who lacked the capacity to understand it for a significant period. Why might a law about defaults include these exceptions?', 'A default is only fair when people could know about it and could have opted out; these groups may not have had a real chance to choose', ['Because these groups are not allowed to donate in any way', 'Because the law wants fewer donors', 'Because defaults never work for adults'], 'A good default keeps choice real, which means checking who could actually exercise it.']],
      xj: [['2000年、スウェーデンはデフォルトの基金つきの年金制度を始めましたが、大きな広告で自分で基金を選ぶよう人々にすすめ、3分の2がそうしました。セイラーの報告では、何年もたっても、そうした人の97%は自分のポートフォリオのままで、ふつうの年に売り買いしたのは10%未満でした。これは何を示すか。', '一度した選択そのものが新しいデフォルトになる。積極的でも受け身でも、人ははじめたものにとどまりがち', ['広告はふるまいを変えない', 'スウェーデンの人はみな投資の専門家', 'スウェーデンではデフォルトの基金は違法'], 'セイラーはこれを「ナッジは永遠」とよぶ。動かなさが最初の選択をそのままにする。'],
        ['イングランドの2019年臓器提供（みなし同意）法は「オプトアウト」の仕組みをつくりましたが、18歳未満の子ども、イングランドに12か月以上住んでいなかった人、かなりの期間それを理解する力がなかった人には当てはまりません。デフォルトについての法律に、なぜこうした例外があるのか。', 'デフォルトが公正なのは、人がそれを知ることができ、ことわることもできたときだけ。これらの人には、本当に選ぶ機会がなかったかもしれないから', ['これらの人はどんな形でも提供できないから', '法律は提供者をへらしたいから', 'おとなにはデフォルトが効かないから'], 'よいデフォルトは選択を本物に保つ。それには、だれが本当に選べたかを確かめる必要がある。']],
      f: { tr: 'List five defaults in your own life: settings on your phone, automatic payments, the usual route you take, the first option in an app, your standard lunch. For each, write whether you chose it actively or simply accepted it. Change one default on purpose this week to make a good choice easier. Then write five sentences on what you changed and what happened.',
        trj: '自分の生活のデフォルトを5つ書き出す（スマホの設定、自動の支払い、いつもの道、アプリの最初の選択肢、いつもの昼ごはんなど）。それぞれ、自分から選んだのか、ただ受け入れたのかを書く。今週、よい選択をしやすくするために、デフォルトを1つわざと変える。何を変え、何が起きたかを5文で書く。',
        tm: '1) My phone shows notifications for every app: I never chose this. 2) My rent is paid automatically on the 25th: I chose this. 3) I always take the bus, not the subway, because it was the first route my map app showed. 4) My music app starts with "recommended" songs: accepted. 5) I eat the same kimbap set at lunch: half chosen, half habit. I changed default 1 by turning off notifications for social media apps. In seven days my screen time fell from about five hours to about three and a half, and I did not miss any important messages. One small switch worked better than a week of trying to be strong.',
        tmj: '1）スマホはすべてのアプリの通知を出す：自分で選んでいない。2）家賃は25日に自動ではらわれる：自分で選んだ。3）いつも地下鉄ではなくバスに乗る：地図アプリが最初に出した道だったから。4）音楽アプリは「おすすめ」の曲から始まる：受け入れただけ。5）昼はいつも同じキンパのセット：半分は選択、半分は習慣。1を変え、SNSアプリの通知を切った。7日で画面を見る時間が約5時間から約3時間半にへり、大事な連絡を見のがすこともなかった。1週間がんばろうとするより、小さなスイッチ1つのほうがよく効いた。',
        refs: ['Eric J. Johnson and Daniel Goldstein, "Do Defaults Save Lives?" Science (2003)', 'Brigitte Madrian and Dennis Shea, "The Power of Suggestion," Quarterly Journal of Economics (2001)', 'Richard H. Thaler, Nobel Prize Lecture (2017), Section VIII', 'Organ Donation (Deemed Consent) Act 2019 (England)'] },
      ...RD(THA('Section VIII, "Nudging" (including "Save More Tomorrow," "Libertarian Paternalism Is Not an Oxymoron" and "When Nudges Are Forever")', 'の第8節「ナッジ」（「明日はもっと貯金しよう」「リバタリアン・パターナリズムは矛盾ではない」「ナッジが永遠になるとき」をふくむ）', 21,
        'How did automatic enrollment change participation in savings plans? How did Save More Tomorrow work, and how much did savings rates rise? What does "libertarian paternalism" mean? What happened to the Swedish investors who chose their own funds in 2000?', '自動加入は、貯金の制度への加入をどう変えたか。「明日はもっと貯金しよう」はどう働き、貯金の率はどれだけ上がったか。「リバタリアン・パターナリズム」とは何か。2000年に自分で基金を選んだスウェーデンの投資家はどうなったか。'),
        src('Organ Donation (Deemed Consent) Act 2019 (England), as enacted', '英国（イングランド）臓器提供（みなし同意）法 2019年（制定時の条文）（英語）', 'https://www.legislation.gov.uk/ukpga/2019/7/enacted', 13,
          'What does the Act change about consent to organ donation after death? Who is an "excepted adult"? Find the words that keep a person’s right to say no.', 'この法律は、死後の臓器提供への同意について何を変えるか。「例外となるおとな」とはだれか。人がことわる権利を守ることばを見つける。'),
        src('Organ Donation (Deemed Consent) Act 2019, Explanatory Notes: "Overview of the Act" and "Policy background"', '臓器提供（みなし同意）法 2019年の説明書：「法の概要」と「政策の背景」（英語）', 'https://www.legislation.gov.uk/ukpga/2019/7/notes/division/2/index.htm', 7,
          'Why does the government call this an "opt-out" system? Which groups does the change not affect? Is this a nudge in Thaler’s sense? Explain.', '政府はなぜこれを「オプトアウト」の仕組みとよぶのか。変更が当てはまらないのはどんな人か。これはセイラーの言う意味でのナッジか。説明する。'),
        MS('Executive Summary and Introduction ("Understanding why we act as we do"), pp. 7–17', 'の要約と序論（「なぜ私たちはそう行動するのか」）7〜17ページ', 40,
          'What two models of behavior change does the report contrast ("changing minds" and changing the context)? What does each letter of MINDSPACE stand for? Which of the nine effects does a default use?', '報告は、行動を変える2つのモデル（「考えを変える」と、まわりの状況を変える）をどうくらべているか。MINDSPACE の各文字は何を表すか。9つの効果のうち、デフォルトが使うのはどれか。'),
        tb('eco', '6.3', 'Behavioral Economics: An Alternative Framework for Consumer Choice', '6-3-behavioral-economics-an-alternative-framework-for-consumer-choice', 8, 'What does the section say about loss aversion, mental accounting and nudges? How does behavioral economics differ from the standard model of consumer choice?', '節は、損失回避・心の会計・ナッジについて何と言っているか。行動経済学は、消費者の選択のふつうのモデルとどうちがうか。'),
        qp('ob', 6, MSA, 15)),
      px: [['Who compared organ donation across European countries, and when?', 'Eric Johnson and Daniel Goldstein, in 2003.', 'Germany and Austria.'],
        ['About what share agreed to donate in Germany and in Austria?', 'About 12 percent in Germany; almost 100 percent in Austria.', 'Similar countries.'],
        ['What was the main difference?', 'The default on the form.', 'Tick to join, or tick to leave.'],
        ['What is a default?', 'The option that happens when we do nothing.', 'Most people stay with it.'],
        ['Why are defaults powerful?', 'Choosing takes effort, and the default can feel like a recommendation.', 'Inertia.'],
        ['What happened with automatic enrollment in savings plans?', 'Participation jumped from under half to well over 80 percent.', 'Workers could still leave.']],
      pxj: [['ヨーロッパの国々の臓器提供をくらべたのはだれで、いつか。', 'エリック・ジョンソンとダニエル・ゴールドスタイン。2003年。', 'ドイツとオーストリア。'],
        ['ドイツとオーストリアで提供に同意した割合はおよそ？', 'ドイツ約12%、オーストリアほぼ100%。', 'にた国どうし。'],
        ['主なちがいは何だったか。', '用紙のデフォルト。', '入るために印をつけるか、出るために印をつけるか。'],
        ['デフォルトとは何か。', '何もしないときに起きる選択肢。', 'ほとんどの人はそのままにする。'],
        ['デフォルトはなぜ強いか。', '選ぶには手間がかかり、デフォルトはおすすめのように感じるから。', '動かなさ。'],
        ['貯金の制度で自動加入にすると、どうなったか。', '加入率が半分未満から80%をはるかに超えるまで上がった。', '社員はやめることもできた。']]
    },
    lep11: {
      w: ['That evening, the people told to spend the money on others reported feeling happier than those told to spend it on themselves.',
        'Five dollars and twenty dollars worked about the same; how the money was used mattered more than how much it was.',
        'Buying time (skipping a chore) and shared experiences with people we like tend to raise happiness more than buying more things.'],
      wj: ['その夜、人のためにお金を使うよう言われた人は、自分のために使うよう言われた人よりしあわせだと答えた。',
        '5ドルでも20ドルでもほぼ同じだった。いくらかより、どう使ったかのほうが大事だった。',
        '時間を買うこと（家事をはぶく）や、好きな人との経験を買うことは、ものを多く買うよりしあわせを上げやすい。'],
      q: [['Why was it important that most people predicted the opposite result before the study?', 'It shows our forecasts about what makes us happy can be wrong, so we may spend money in ways that help us less than we think', ['Because the predictions changed the money', 'Because people who guessed right got more money', 'Because predictions do not matter in economics'], 'If we mispredict our own happiness, simple experiments can teach us better ways to spend.'],
        ['A worker gets a 300,000-won bonus. She can buy a new pair of shoes she does not need, or pay for a dinner with two old friends she has not seen in a year. Based on the research in this lecture, which choice is more likely to raise her happiness, and why?', 'The dinner with friends: spending on shared experiences and on others tends to raise happiness more than buying more things', ['The shoes, because things last longer than meals', 'Neither, because money never affects happiness', 'Whichever costs more'], 'Research links prosocial and experiential spending with greater well-being.']],
      qj: [['研究の前に、多くの人が反対の結果を予想していたことが大事なのはなぜか。', '何が自分をしあわせにするかについての予想はまちがいうると示すから。だから、思うほど役に立たない使い方をしているかもしれない', ['予想がお金を変えたから', '当てた人がお金を多くもらえたから', '経済学では予想は関係ないから'], '自分のしあわせを予想しまちがえるなら、かんたんな実験がよりよい使い方を教えてくれる。'],
        ['ある会社員が30万ウォンのボーナスをもらいます。要らない新しい靴を買うか、1年会っていない古い友だち2人との夕食をおごるかを選べます。この講の研究にもとづくと、しあわせを上げやすいのはどちらで、なぜか。', '友だちとの夕食。ものを多く買うより、いっしょの経験や人のためにお金を使うほうが、しあわせを上げやすい', ['靴。ものは食事より長もちするから', 'どちらでもない。お金はしあわせに関係しないから', '高いほう'], '研究は、人のための支出や経験への支出を、より大きな幸福とむすびつけている。']],
      x: [['The World Happiness Report 2019 says people are more likely to feel joy from helping when they feel free to choose whether or how to help, feel connected to the people they help, and can see how their help makes a difference. Your company plans to make every employee donate 1 percent of pay to a charity the boss chooses. What would the report suggest?', 'Let employees choose whether and where to give, connect them with the people helped, and show the results, or the gift may not raise their well-being', ['Make the donation larger so it counts more', 'Keep the plan exactly as it is', 'Hide where the money goes'], 'Freedom of choice, connection and visible impact turn giving into happiness.'],
        ['The same report notes that while experiments on giving money support a link to happiness, the largest experimental study of volunteering found no causal effect on well-being. How should you describe the evidence to a friend?', 'Evidence for spending money on others is stronger than for volunteering, though both need more large tests; one study does not settle everything', ['Volunteering has been proven useless', 'Giving money always makes everyone happy', 'Experiments cannot tell us anything about happiness'], 'Good evidence-reading reports what is strong, what is weak and what is still open.']],
      xj: [['2019年の世界幸福度報告は、人が助けることから喜びを感じやすいのは、助けるかどうかやどう助けるかを自由に選べるとき、助ける相手とつながりを感じるとき、自分の助けがどう役立ったか見えるときだと言います。あなたの会社は、社員全員の給料の1%を、上司がえらんだ慈善団体に寄付させる計画を立てています。報告は何をすすめるだろうか。', '寄付するかどうかとどこへ寄付するかを社員にえらばせ、助ける相手とつなぎ、結果を見せる。そうしないと寄付が幸福を上げないかもしれない', ['もっと多く寄付させて重みを出す', '計画をそのままにする', 'お金の行き先をかくす'], '選ぶ自由・つながり・見える効果が、与えることをしあわせに変える。'],
        ['同じ報告は、お金を与える実験はしあわせとのつながりを支えている一方で、ボランティア活動のいちばん大きな実験の研究は幸福への因果の効果を見つけなかったと書いています。友だちにこの証拠をどう説明すべきか。', '人のためにお金を使う証拠は、ボランティアの証拠より強い。ただ、どちらももっと大きな検証が要る。1つの研究ですべてが決まるわけではない', ['ボランティアは役に立たないと証明された', 'お金を与えると、いつもだれもがしあわせになる', '実験はしあわせについて何も教えられない'], 'よい証拠の読み方は、何が強く、何が弱く、何がまだわからないかを伝える。']],
      f: { tr: 'Run a small version of the Dunn experiment on yourself. On one day, spend a small amount (for example 5,000 won) on yourself; on another day, spend the same amount on someone else (a coffee for a coworker, a small gift, a donation you choose). Each evening, rate your happiness from 1 to 10 and write why. Then write five sentences comparing the two days.',
        trj: 'ダンの実験の小さな版を、自分でやってみる。ある日は少しのお金（たとえば5,000ウォン）を自分のために使い、別の日は同じ額をだれかのために使う（同僚へのコーヒー、小さな贈り物、自分で選んだ寄付など）。それぞれの夜、しあわせを1〜10でつけ、理由を書く。そのうえで2日をくらべて5文で書く。',
        tm: 'On Monday I spent 5,000 won on a fancy coffee for myself; that evening I rated my happiness 6 and could barely remember the coffee. On Wednesday I bought the same coffee for a coworker who had stayed late to help me; she was surprised and we talked for ten minutes. That evening I rated my happiness 8, mostly because of the conversation. One test proves nothing, and Wednesday may simply have been a better day. But the result matched the research, and the key was not the coffee but the connection. Next month I will try it again with a different person.',
        tmj: '月曜、自分のために5,000ウォンのちょっといいコーヒーを買った。その夜のしあわせは6で、コーヒーのことはほとんど覚えていなかった。水曜、遅くまで残って手伝ってくれた同僚に同じコーヒーを買った。彼女はおどろき、10分ほど話した。その夜のしあわせは8で、理由はおもにその会話だった。1回のためしでは何も証明できないし、水曜がたまたまよい日だったのかもしれない。でも結果は研究と合っていて、大事だったのはコーヒーではなく、つながりだった。来月、別の人ともう一度ためす。',
        refs: ['Elizabeth W. Dunn, Lara B. Aknin and Michael I. Norton, "Spending Money on Others Promotes Happiness," Science (2008)', 'Lara B. Aknin, Ashley V. Whillans, Michael I. Norton and Elizabeth W. Dunn, "Happiness and Prosocial Behavior: An Evaluation of the Evidence," World Happiness Report 2019, Chapter 4', 'Aristotle, Nicomachean Ethics, Book IV, Chapter 1'] },
      ...RD(src('Lara B. Aknin, Ashley V. Whillans, Michael I. Norton and Elizabeth W. Dunn, "Happiness and Prosocial Behavior: An Evaluation of the Evidence," World Happiness Report 2019, Chapter 4', 'ララ・エイクニン、アシュリー・ウィランズ、マイケル・ノートン、エリザベス・ダン「幸福と向社会的行動：証拠の評価」世界幸福度報告 2019年 第4章（英語）',
        'https://worldhappiness.report/ed/2019/happiness-and-prosocial-behavior-an-evaluation-of-the-evidence/', 56,
        'Which kinds of generosity does the chapter review (volunteering, donating, spending on others, helping)? Which have strong causal evidence and which do not? What did the study with toddlers and treats find? List the three conditions under which giving most raises happiness.', '章は、どんな種類の気前のよさ（ボランティア・寄付・人のための支出・手助け）を検討しているか。強い因果の証拠があるのはどれで、ないのはどれか。幼児とおやつの研究は何を見つけたか。与えることがいちばんしあわせを上げる3つの条件を書く。'),
        src('Aristotle, Nicomachean Ethics, Book IV, Chapter 1 ("Liberality"), translated by D. P. Chase', 'アリストテレス『ニコマコス倫理学』第4巻第1章（「気前のよさ」）、D. P. チェイス英訳（英語）', GB(8438), 11,
          'How does Aristotle describe the liberal (generous) person? Find what he says about giving to the right people, in the right amounts, at the right time, and with pleasure. How does this ancient view compare with the modern findings?', 'アリストテレスは、気前のよい人をどう描くか。正しい相手に、正しい量を、正しいときに、喜んで与えることについて何と言っているかを見つける。この古い見方は、今の発見とくらべてどうか。'),
        tb('psy', '12.7', 'Prosocial Behavior', '12-7-prosocial-behavior', 13, 'What are prosocial behavior and altruism? What is the empathy-altruism hypothesis? How does reciprocity fit with spending on others?', '向社会的行動と利他主義とは何か。共感-利他仮説とは何か。互恵性は、人のためにお金を使うこととどうつながるか。'),
        qp('psy', 12, PAQ, 15), qp('psy', 10, PAQ, 15)),
      px: [['Who ran the five-dollar study?', 'Elizabeth Dunn and her colleagues.', 'On a university campus.'],
        ['What were people told to do with the money?', 'Spend it on themselves, or on someone else, by five o’clock.', 'Five or twenty dollars.'],
        ['Who felt happier that evening?', 'Those who spent it on others.', 'Most had predicted the opposite.'],
        ['Did the amount matter much?', 'No, surprisingly it did not.', 'How it was used mattered more.'],
        ['How is income linked to life satisfaction?', 'More income goes with more satisfaction, but the gains get smaller as income rises.', 'Use matters a lot.'],
        ['Which uses of money tend to raise happiness?', 'Buying time and experiences with people we like.', 'More than buying things.']],
      pxj: [['5ドルの研究をしたのはだれか。', 'エリザベス・ダンたち。', '大学のキャンパスで。'],
        ['お金で何をするよう言われたか。', '5時までに、自分のために、またはだれかのために使う。', '5ドルか20ドル。'],
        ['その夜しあわせだったのはだれか。', '人のために使った人。', '多くの人は反対を予想していた。'],
        ['額は大きく関係したか。', 'いいえ、おどろくことに、あまり関係しなかった。', '使い方のほうが大事だった。'],
        ['収入は生活の満足とどうつながるか。', '収入が多いほど満足も高いが、収入が上がるほど上がり方は小さくなる。', '使い方がとても大事。'],
        ['しあわせを上げやすいお金の使い方は？', '時間を買うことと、好きな人との経験を買うこと。', 'ものを買うより。']]
    },
    lep14: {
      w: ['The airport printed a realistic fly in the urinals, giving men something to aim at.',
        'A nudge changes how a choice is presented to make the better choice easier; it does not ban options or change prices much.',
        'Designing your surroundings, such as keeping fruit in sight and snacks out of reach, makes the good choice the easy one without relying on willpower.'],
      wj: ['空港は小便器の中に本物そっくりのハエをえがき、ねらうものをつくった。',
        'ナッジは、選択の見せ方を変えて、よい選択をしやすくする。選択肢を禁じたり、値段を大きく変えたりはしない。',
        'まわりを設計すると（果物を見えるところに、おかしを手のとどかないところに）、意志の力にたよらずに、よい選択が楽な選択になる。'],
      q: [['Why did Thaler and Sunstein argue that nudges should be open and easy to refuse?', 'Because nudges can be used well or badly; being transparent and keeping choice free protects people from manipulation', ['Because hidden nudges never work', 'Because the law bans all nudges', 'Because people dislike flies'], 'Freedom to refuse is what makes a nudge "libertarian" rather than forcing.'],
        ['A school cafeteria moves water and fruit to eye level near the cash register and puts sugary drinks on a lower shelf, but still sells everything. Is this a nudge, and why?', 'Yes: it changes the presentation to make the healthier choice easier, without banning anything or changing prices', ['No, because the drinks are still sold', 'No, because all nudges must be pictures of flies', 'No, because it raises the price of fruit'], 'A nudge keeps all options open while changing what is easy and noticeable.']],
      qj: [['セイラーとサンスティーンが、ナッジは公開され、かんたんにことわれるべきだと論じたのはなぜか。', 'ナッジはよくも悪くも使えるので、すきとおっていて選ぶ自由が残っていることが、人を操作から守るから', ['かくれたナッジは決して効かないから', '法律がすべてのナッジを禁じているから', '人はハエがきらいだから'], 'ことわる自由があるからこそ、ナッジは強制でなく「リバタリアン」になる。'],
        ['ある学校の食堂は、水と果物をレジの近くの目の高さにうつし、甘い飲み物を下の棚に置きますが、すべて売り続けます。これはナッジか。なぜか。', 'はい。何も禁じず、値段も変えずに、見せ方を変えて健康によい選択をしやすくしているから', ['いいえ。飲み物はまだ売られているから', 'いいえ。ナッジはすべてハエの絵でなければならないから', 'いいえ。果物の値段を上げるから'], 'ナッジは選択肢をすべて残したまま、何が楽で目に入るかを変える。']],
      x: [['The MINDSPACE report (2010) describes a study in which the default setting on hospital ventilators was changed to give lower volumes of air, and the death rate fell by about 25 percent. Which of the nine MINDSPACE effects is this, and why does it matter for public policy?', 'Defaults: a pre-set option shapes outcomes, so choosing the default carefully can save lives without forcing anyone', ['Ego: doctors wanted to feel good', 'Messenger: patients trusted the machine', 'Incentives: hospitals were paid more'], 'Defaults are often set by convenience; setting them for people’s benefit is a powerful policy tool.'],
        ['The urinal fly is often said to have cut spills by 80 percent, but this lecture notes the figure was never carefully measured. If you wanted to test the fly in your own building, what would be the best design?', 'Put flies in some restrooms but not in similar ones, measure cleaning time in both for several weeks, and compare', ['Ask the manager whether he likes the idea', 'Put flies everywhere and assume it works', 'Read the famous number again'], 'A comparison group turns a good story into evidence.'],
        ['MINDSPACE contrasts "changing minds" (information and incentives) with changing the context in which people act. A city wants more people to pay a fine on time. Which plan uses the context approach?', 'Send a short letter saying that most people in the city pay on time, with a one-step payment link', ['Publish a long report on the law of fines', 'Double the fine for everyone', 'Hold a lecture on civic duty'], 'Norms and simplicity change behavior through context, often at low cost.']],
      xj: [['MINDSPACE の報告（2010年）は、病院の人工呼吸器のデフォルト設定を、送る空気の量が少なくなるように変えたところ、死亡率が約25%下がった研究を紹介しています。これは MINDSPACE の9つの効果のどれで、公共政策にとってなぜ大事か。', 'デフォルト。前もって決めた選択肢が結果を形づくるので、デフォルトを注意深く選べば、だれにも強制せずに命を救える', ['エゴ。医者がよい気分になりたかった', 'メッセンジャー。患者が機械を信じた', 'インセンティブ。病院がもっとお金をもらった'], 'デフォルトはよく便利さで決められる。人のためになるように決めることは、強い政策の道具になる。'],
        ['小便器のハエは、飛びちりを80%へらしたとよく言われますが、この講は、その数字はきちんとはかられていないと書きます。自分の建物でハエをためすなら、いちばんよい設計は？', 'にたトイレのうち、いくつかにだけハエを置き、何週間か両方のそうじの時間をはかってくらべる', ['マネジャーにこの考えが好きか聞く', 'すべてにハエを置き、効くと思いこむ', '有名な数字をもう一度読む'], 'くらべるグループがあると、よい話が証拠になる。'],
        ['MINDSPACE は「考えを変える」（情報とインセンティブ）と、人が行動するまわりの状況を変えることをくらべます。ある市は、もっと多くの人に罰金を期限内にはらってほしいと考えています。状況を変えるやり方を使う計画はどれか。', '市の多くの人が期限内にはらっていると書いた短い手紙を、1ステップではらえるリンクつきで送る', ['罰金の法律についての長い報告を出す', 'すべての人の罰金を2倍にする', '市民の義務についての講演を開く'], '規範とかんたんさは、状況を通してふるまいを変える。費用も低いことが多い。']],
      f: { tr: 'Design one nudge for yourself and one for a group you belong to (family, class, team). For each, write: the behavior you want, the small change in presentation, why it should work (which MINDSPACE effect), and how a person could easily refuse it. Try your personal nudge for one week and write five sentences on the result.',
        trj: '自分のためのナッジを1つ、自分の入っている集団（家族・クラス・チーム）のためのナッジを1つ設計する。それぞれについて書く：望むふるまい、見せ方の小さな変化、なぜ効くはずか（MINDSPACE のどの効果か）、人がかんたんにことわる方法。自分のナッジを1週間ためし、結果を5文で書く。',
        tm: 'Personal nudge: I want to drink more water, so I put a full water bottle on my desk every night before bed (salience and defaults); I can easily ignore it. Group nudge: our study group often ends meetings without a plan, so I added a line "next step and owner" to the top of our shared notes (salience and commitments); anyone can leave it blank. In one week I drank water from the bottle on six of seven days, compared with about two days a week before. The bottle did the work that my good intentions never did. I will keep it and test the group nudge next week.',
        tmj: '自分へのナッジ：水をもっと飲みたいので、毎晩ねる前に、いっぱいの水のボトルを机に置く（目立つことと、デフォルト）。かんたんに無視もできる。集団へのナッジ：勉強会はよく計画なしで終わるので、共有メモのいちばん上に「次の一歩と担当」という行を足した（目立つことと、約束）。だれでも空らんのままにできる。1週間で、7日のうち6日、ボトルから水を飲んだ。前は週2日くらいだった。よい決心がしなかった仕事を、ボトルがした。続けて、来週は集団のナッジをためす。',
        refs: ['Richard H. Thaler and Cass R. Sunstein, Nudge: Improving Decisions about Health, Wealth, and Happiness (2008)', 'Dolan, Hallsworth, Halpern, King and Vlaev, MINDSPACE (Cabinet Office and Institute for Government, 2010)', 'The Royal Swedish Academy of Sciences, popular science background on the 2017 Prize in Economic Sciences'] },
      ...RD(MS('"MINDSPACE: A user’s guide to what affects our behaviour," pp. 18–28', 'の「MINDSPACE：私たちのふるまいに影響するものの使い方ガイド」18〜28ページ', 45,
        'For each of the nine effects (Messenger, Incentives, Norms, Defaults, Salience, Priming, Affect, Commitments, Ego), write one sentence and one example from the report. Which example surprised you most? Which effect does the urinal fly use?', '9つの効果（メッセンジャー・インセンティブ・規範・デフォルト・目立つこと・プライミング・感情・約束・エゴ）それぞれについて、1文と報告の例を1つ書く。いちばんおどろいた例はどれか。小便器のハエはどの効果を使っているか。'),
        src('The Royal Swedish Academy of Sciences, "Easy money or a gamble?" Popular science background on the 2017 Prize in Economic Sciences (Richard H. Thaler)', 'スウェーデン王立科学アカデミー「楽なお金か、賭けか？」2017年ノーベル経済学賞の一般向け解説（リチャード・セイラー）（英語）',
          'https://www.nobelprize.org/uploads/2018/06/popular-economicsciences2017-1.pdf', 22,
          'Which three psychological traits does the Academy say Thaler built into economics (limited rationality, fairness, self-control)? Explain mental accounting in your own words, and how nudges grew out of this work.', 'アカデミーは、セイラーが経済学に取り入れた3つの心の特ちょう（限られた合理性・公平さ・自制）を何と説明しているか。心の会計を自分のことばで説明し、ナッジがこの研究からどう育ったかを言う。'),
        tb('mk', '3.4', 'Ethical Issues in Consumer Buying Behavior', '3-4-ethical-issues-in-consumer-buying-behavior', 8, 'What ethical issues in consumer buying behavior does the section describe? When could a nudge by a company cross the line into manipulation?', '節は、消費者の買い方にどんな倫理の問題をあげているか。会社のナッジは、どんなときに操作へと一線をこえうるか。'),
        tb('ob', '6.1', 'Overview of Managerial Decision-Making', '6-1-overview-of-managerial-decision-making', 11, 'What are the basic characteristics of managerial decisions? How could a manager use choice design (a nudge) instead of a rule to improve one decision at work?', '経営の決定の基本の特ちょうは何か。マネジャーは規則のかわりに選択の設計（ナッジ）を使って、職場のある決定をどうよくできるか。'),
        qp('psy', 7, RV, 15)),
      px: [['Where and when was the urinal fly introduced?', 'At Amsterdam’s Schiphol Airport, in the 1990s.', 'A manager’s small idea.'],
        ['What did staff report?', 'Floors stayed much cleaner and cleaning costs fell.', 'The 80 percent figure was never carefully measured.'],
        ['Which book made the fly famous, and when?', 'Nudge, by Richard Thaler and Cass Sunstein, in 2008.', 'Thaler won the Nobel Prize in 2017.'],
        ['What is a nudge?', 'A small change in how choices are presented that makes a better choice easier, without forbidding anything.', 'Prices barely change.'],
        ['Give two everyday nudges.', 'Fruit at eye level, reminders, good defaults.', 'All keep choice free.'],
        ['How can you nudge yourself?', 'Design your surroundings so the good choice is the easy choice.', 'Not willpower alone.']],
      pxj: [['小便器のハエが始まったのはどこで、いつか。', 'アムステルダムのスキポール空港、1990年代。', 'マネジャーの小さな思いつき。'],
        ['職員は何を報告したか。', '床がずっときれいになり、そうじの費用が下がった。', '80%という数字はきちんとはかられていない。'],
        ['ハエを有名にした本は何で、いつか。', 'リチャード・セイラーとキャス・サンスティーンの『ナッジ』、2008年。', 'セイラーは2017年にノーベル賞。'],
        ['ナッジとは何か。', '何も禁じずに、よい選択をしやすくする、選択の見せ方の小さな変化。', '値段はほとんど変わらない。'],
        ['ふだんのナッジを2つあげる。', '目の高さの果物、リマインダー、よいデフォルト。', 'どれも選ぶ自由を残す。'],
        ['自分にナッジするには？', 'よい選択が楽な選択になるようにまわりを設計する。', '意志の力だけにたよらない。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDQ(ID, ED, pick('q'), pick('qj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
  TW_EDG(ID, ED, ['Analyze how losses, ownership, effort and past costs pull our choices, and judge when to stop, keep or let go', 'Identify framing, anchors, chance errors and overconfidence in real decisions, and test a claim against independence and base rates', 'Use fairness, social proof, present bias and defaults to explain choices and design better ones', null],
    ['損・所有・手間・すでに払ったコストが選択をどう引っぱるかを分析し、やめる・続ける・手ばなすのはいつかを判断できる', '実際の決定の中のフレーミング・アンカー・偶然についての誤り・自信過剰を見分け、独立性と基準率で主張をたしかめられる', '公平さ・社会的証明・現在バイアス・デフォルトを使って選択を説明し、よりよい選択を設計できる', null]);   // 学習目標の言い方を上げる（2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
})();

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('eco120', '2027-03', {
  "lep1": { q: {
    2: "Never invest at all, so that you never have to feel any loss.",
    3: "Because losing stocks always recover in the end, so holding them longer is the safer and smarter choice for every patient investor",
    4: "Present bias: customers care much more about today's bill than about any points they might use in the future"
  }, x: {
    0: "Neither of them can feel anything about money, because happiness depends only on health and friends, not on wealth or changes in it",
    1: "Compound interest: small gains grow into very large ones when they are added up over many years",
    2: "It removes all risk from investing, because a stock that falls 20 percent will always be sold before it can fall any further"
  } },
  "lep2": { q: {
    0: "Facts themselves change over time, so old numbers stop being true.",
    1: "Because tax is already included in the $9.99 price.",
    3: "Because doctors secretly change the facts between the two versions, so people are really choosing between two different treatments",
    4: "Because the law requires gyms to describe every discount as a possible loss in their ads"
  }, x: {
    0: "Program A' is actually much worse than Program A, so people are right to choose differently, and the frame has nothing at all to do with it",
    1: "Avoid both products forever, since any company that uses numbers on its labels must be hiding something"
  } },
  "lep3": { q: {
    1: "Because calendars are often wrong about the dates of each month.",
    3: "Because banks close for a whole week every year, so people want their money before the bank shuts its doors",
    4: "Delete all study materials and videos from the phone, so that there is nothing left to study or watch tonight, and go to bed early"
  }, x: {
    0: "Skip old sources like this completely, since any book that contains prejudice cannot teach us anything useful about economics, people or how they make choices",
    1: "Only large purchases matter, because small daily spending is too small to change anything in a lifetime"
  } },
  "lep4": { q: {
    1: "Banks lending money to people who want to buy houses",
    2: "A larger group with many more members in it",
    3: "Because crowds are always wrong, so whatever many people do is almost certainly a mistake that we should always avoid",
    4: "Always join the longest line in town, because a long line is the best and clearest proof that the food is good and worth the wait"
  }, x: {
    0: "The ultimatum game: people rejected unfair offers for tulip bulbs, so the sellers had to keep lowering their prices until nobody bought them",
    1: "Never let groups decide anything at all, since crowds are always less intelligent than the people in them, and let the teacher choose the plan alone instead"
  } },
  "lep5": { q: {
    0: "Refusing to buy anything until the price falls a lot",
    3: "Because $150 is always a low price for any jacket, whatever the brand, the material or the shop that sells it",
    4: "The first number never matters, because both sides will always meet exactly in the middle in the end, whatever is said first"
  }, x: {
    0: "It cannot be solved with the numbers given in the puzzle, so any answer is just a guess",
    1: "Present bias: people pray to the gods now and then forget their vows later on"
  } },
  "lep6": { q: {
    3: "So that the experiment would be quick and simple, and the students could leave the classroom early after the mugs were handed out",
    4: "Because people simply forget that they have a new sofa after a few weeks in the house with it"
  }, x: {
    0: "The mugs were worth nothing at all, so neither report tells us anything about value or ownership",
    1: "It means that only laws decide what things are worth, so our feelings about owning something play no part in their value at all"
  } },
  "lep7": { q: {
    3: "Because the boxes were broken in the experiment, so the furniture they built was worse than the shop's ready-made version",
    4: "Social proof: many other teams in the company also use their own tools, so it must be right"
  }, x: {
    0: "Both say that nature has no value at all, and that only the money paid in the market gives objects their worth",
    1: "Only DIY fans value their own work, so the result for other people must be a mistake in the study"
  } },
  "lep8": { q: {
    3: "Because sunk costs are always very small compared with the future costs of any project",
    4: "Never buy tickets again in advance, and go to the concert today anyway, even while sick, so that the 30,000 won is not wasted"
  }, x: {
    0: "It proves that the plane was a failure from the start, so the governments should have stopped paying on the very first day",
    1: "Social proof: many other families were also driving to the game in the blizzard, so it seemed safe"
  } },
  "lep9": { q: {
    1: "A mistake on a form that must be corrected",
    3: "Because people cannot read forms very well, so most of them never notice the tick box at all on the page",
    4: "It shows that defaults do not work at all for saving, so the company should remove the automatic plan completely and let workers sign up only if they really want to, at whatever rate they choose"
  }, x: {
    0: "Advertising never changes behavior, so the active choosers were not influenced by anything at all when they made their portfolios",
    1: "Because the law wants fewer donors in the country, so it adds as many exceptions as it can in order to reduce the number of people who give organs"
  } },
  "lep10": { q: {
    1: "They give some of the money back to the proposer.",
    3: "Because the rules of the game force them to offer at least four dollars every single time they play",
    4: "Everyone bought two shovels at once, because they were afraid the price would go even higher later"
  }, x: {
    0: "It proves that people do not care about money at all when they play games in a laboratory, so the results are not real",
    1: "Neither; only the rules of the game matter, and feelings about fairness play no part in whether a deal is accepted"
  } },
  "lep11": { q: {
    3: "Because asking for the predictions first changed the amount of money given to each person, which made the whole study unfair",
    4: "Whichever choice costs more money, since a more expensive purchase always brings more happiness to the person who pays for it"
  }, x: {
    0: "Hide where the money goes from the employees, so that nobody argues about which charity the boss chose, and keep the plan exactly as it is without asking anyone",
    1: "Volunteering has already been proven useless for well-being in every study, so your friend should only give money to charity and never give time"
  } },
  "lep12": { q: {
    1: "Trading costs did not matter at all for their final returns.",
    2: "Trade as often as possible, since more trades mean more chances to win.",
    3: "Because surveys are always wrong whenever people are asked to talk about their own skills"
  }, x: {
    0: "Loss aversion: people fear lotteries and losing their money, so tickets sold well only in the years when they were very cheap to buy",
    1: "Football teams do not care about money at all, so their choices tell us nothing about any experts"
  } },
  "lep13": { q: {
    1: "Because casinos secretly change the wheel after each spin.",
    3: "Because the wheel favors red in most casinos, so long streaks of black are truly rare and should not happen",
    4: "The chance of a girl is now zero, because the family pattern of boys is already fixed"
  }, x: {
    0: "Loss aversion: people refuse to accept a loss, so they keep betting on the same numbers again and again until they win back all their money",
    1: "Only gamblers make this error, so ordinary people are safe from it in daily life"
  } },
  "lep14": { q: {
    0: "A warning sign about cleaning fines",
    1: "A big price increase on unhealthy choices, so that people cannot afford them anymore",
    2: "Rely only on willpower, and simply try harder every single day.",
    3: "Because people dislike flies and other insects, so open nudges that they can see are more pleasant for everyone who uses them",
    4: "No, because the drinks are still sold in the same store, so nothing has really changed for the customers at all, whatever the shelves look like"
  }, x: {
    0: "Ego: the doctors wanted to feel good about themselves, so they changed the form only to look more modern to their patients",
    1: "Read the famous 80 percent number again carefully and trust it, since it has been repeated so often by so many people",
    2: "Double the fine for everyone who pays late, so that fear of a much bigger bill makes all of them pay on time"
  } }
}, {
  "lep1": { q: {
    2: "損をするのがこわいなら、投資はいっさいしないで、お金を家に置いておく。",
    3: "下がった株はかならず最後にはもどるので、長く持つほうが安全で、上がった株は早く売って得を守るのがかしこいから",
    4: "現在バイアス：客は、将来使うかもしれないポイントより、今日の料金のほうをずっと気にする"
  }, x: {
    0: "A のほうがしあわせ。お金が多いほど人はかならずしあわせになり、前の年とくらべた変化は、気持ちにはまったく関係がないから",
    1: "複利：小さな得も、何年もくり返し足していくと、とても大きな得になる",
    2: "このルールがあれば、株がかならずまた上がることが保証され、もう損をすることがなくなるから"
  } },
  "lep2": { q: {
    2: "医師や専門家の言うことだけを信じて、自分では考えない。",
    3: "人は数字をまったく読まず、説明した医師がどちらの顔をしていたか、やさしそうかどうかだけを見て決めているから",
    4: "法律で、ジムはどの値引きも「失わない」という言い方で広告するように決まっているから"
  }, x: {
    0: "案 A’ は実際には案 A よりずっと悪い結果になるので、人が2つの版でちがう案を選ぶのは正しく、言い方とはまったく関係がない",
    1: "数字の大きいほうがかならずよいので、「赤身80%」のほうを何も考えずに買う"
  } },
  "lep3": { q: {
    3: "銀行は毎年1週間しまるので、人はその前にお金を手に入れておき、すぐに使えるようにしたいと考えるから",
    4: "スマホから勉強の教材も動画も全部消して、今夜は何もしないで早くねて、明日の朝から全部まとめてやる"
  }, x: {
    0: "かたよりをふくむ古い原典はまったく読まない。そういう本からは、経済や人の選び方について、役に立つことは何ひとつ学べないし、時間のむだになるから",
    1: "大きな買い物だけが大事。毎日の小さなお金は、一生で見てもあまりに小さく、暮らしを何も変えないから"
  } },
  "lep4": { q: {
    3: "人の数が多いと正確に数えることができないので、何人がそれをしているかという話は、そもそもまったく当てにならず、近道にもならないから",
    4: "行列は食べ物が安全でおいしいことのいちばん確かな証明なので、だれがならんでいても、1時間でも2時間でも待って入るべきだ"
  }, x: {
    0: "保有効果だけ。持ち主たちがチューリップの球根を手放したがらなかったので、売る人が少なくなり、値段がどんどん上がった",
    1: "集団にはけっして何も決めさせず、クラスの計画は、先生がひとりで考えて最初から最後まで決め、生徒にはあとで結果だけを知らせる"
  } },
  "lep5": { q: {
    0: "値段が十分に下がるまで、何も買わずに待つこと",
    1: "ニュースでたまたまでたらめな数を見たので、怖さを感じたから。",
    3: "150ドルという値段は、どんなブランドや材料のジャケットでも、どの国のどの店でも、いつも安い値段だと決まっているから",
    4: "最初の数字はまったく関係がない。どちらが先に言っても、最後はかならず2人の数のちょうど真ん中で決まるものだから"
  }, x: {
    1: "保有効果：自分の持っている絵を高く見る"
  } },
  "lep6": { q: {
    1: "どちらも、だいたい同じ約6ドルという値段を言った。",
    2: "セールのときに、ふだんより安い値段でものを買うこと",
    3: "実験が早く終わって、学生たちが教室から早く帰れるように、マグを配る時間をできるだけ短くし、手間をはぶくため",
    4: "何週間かたつと、人は家に新しいソファがあることを、すっかり忘れてしまい、返すことも思いつかないから"
  }, x: {
    0: "マグにはそもそも値打ちがなかったので、どちらの報告からも、値ぶみについては何もはっきり分からない",
    1: "持っても持たなくても、ものの値段はまったく変わらないということを、この法律の定義そのものがはっきり証明している"
  } },
  "lep7": { q: {
    2: "何も自分の手で作らなくなり、店で買ったものしか使わなくなる。",
    3: "実験で使った箱がこわれていて、作った家具がもともと店の完成品より悪く、使いにくかったので、だれも気に入らなかったから",
    4: "社会的証明：会社のほかの多くのチームもみな、自分たちの道具を使っているから"
  }, x: {
    0: "どちらも、自然そのものにはまったく価値がなく、市場ではらうお金だけが、ものの本当の値打ちを決めると言っている",
    1: "この研究はもともと趣味についてだけで、日曜大工をしないほかの人には、まったく当てはまらない"
  } },
  "lep8": { q: {
    0: "コンコルドの開発が、はじめの予想よりずっと安くすんだから。",
    1: "明日、仕事でかせぐ予定の新しいお金",
    2: "もっとお金を使えば、今度こそ全部を取りもどせるか？",
    3: "政府や会社があとで使ったお金を全部返してくれることになっているので、何も心配しなくてよいから",
    4: "お金をむだにしないために、具合が悪くても今日は行き、埋め合わせとして次の公演のチケットももう1枚買っておく"
  }, x: {
    1: "社会的証明：ほかの多くの家族も吹雪の中で試合に出かけていたので、自分たちも安全だと思ったから"
  } },
  "lep9": { q: {
    1: "書類のうっかりした書きまちがい",
    3: "人は用紙の小さな文字がよく読めないので、印をつける箱があることに、そもそもほとんどの人が気づかないから",
    4: "3%がいつも正しい掛け金の率だと示している。だから会社は何も変えず、今のデフォルトをそのままにしておけばよく、昇給のたびに率を上げる新しい計画などはまったく必要ない"
  }, x: {
    0: "広告は人のふるまいをまったく変えないので、自分でポートフォリオを選んだ人は、何にも影響されずに自由に決めている",
    1: "法律は臓器の提供者をできるだけへらしたいので、例外をたくさん足して、提供する人の数を、わざと少なくなるようにしているから"
  } },
  "lep10": { q: {
    3: "提案者はお金を少し失いたいと思っているので、わざと相手に多めに、4ドルか5ドルを提案するから",
    4: "多くの人は、それは賢い商売だとほめ、店の売り上げはそのあとも冬のあいだずっと上がり続けた"
  }, x: {
    0: "人は実験の遊びではお金をまったく気にしないので、ことわっても損だと少しも感じていないことを証明している",
    1: "どちらでもない。ゲームの規則だけが大事で、公平さについての気持ちは、取引にはまったく関係ない"
  } },
  "lep11": { q: {
    3: "研究の前に予想を聞いたことで、配るお金の額が人によって変わってしまい、研究全体が公平でなくなり、結果が信じられなくなったから",
    4: "値段が高いほう。お金を多く使えば使うほど、何に使ったかに関係なく、そのぶん、しあわせもかならず大きくなるから"
  }, x: {
    0: "計画はそのままにする。だれが寄付先を選んでも、どこに寄付しても寄付は寄付なので、社員の幸福への効果はまったく同じになるから",
    1: "ボランティア活動は幸福にとってまったく役に立たないと、もうはっきり証明されたので、時間を使うのはやめて、お金だけを寄付するように伝える"
  } },
  "lep12": { q: {
    2: "どの株を買うかは、自分の感覚をいちばん信じて、できるだけよく、毎日でも売り買いする。",
    3: "運転のうまさはそもそもはかることができないので、だれが真ん中より上かは決められないから"
  }, x: {
    0: "損失回避。人は宝くじでお金を失うのをこわがるので、くじがとても安く売られている年にしか、ほとんど買わない",
    1: "専門家は予測できるまちがいをけっしてしないので、これはその年たまたま運が悪かっただけだ"
  } },
  "lep13": { q: {
    1: "ルーレットでは、黒のほうが赤よりいつも多く出るようにできているから。",
    2: "毎朝、天気予報を読んでから傘を持つかどうか決めること",
    3: "長い連続はカジノの規則に反するので、そうなる前に、店の人がきっとルーレットを止めるはずだと考えるから",
    4: "確率は、赤ちゃんが生まれる曜日によって決まる"
  }, x: {
    0: "損失回避。人は損をこばむので、なくしたお金を全部取りもどすまで、同じ数に何回もくり返し賭けを続けてしまう",
    1: "出生率は国の法律によって毎月変わるので、男たちの心配はじつは正しかった"
  } },
  "lep14": { q: {
    1: "体に悪いものに、大きな値上げや重い税をかけること",
    2: "意志の力だけにたより、毎日もっと強く、自分に厳しくがんばるようにする。",
    3: "人はハエや虫がきらいなので、目に見える形のナッジのほうが、使う人みなにとって気持ちがよいから"
  }, x: {
    0: "エゴ。医者たちが自分たちをよく感じたくて、用紙を新しく見せただけで、死亡率が下がったこととはまったく関係がなかった",
    1: "有名な80%という数字を何度もよく読んで、多くの人が同じことを言っているので、そのまま信じる",
    2: "期限にはらわない人がこわがるように、来月から市に住むすべての人の罰金を、いっせいに2倍にする"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('eco120', '2027-03', {
  "lep1": {"now":["You keep a falling stock because selling would make the loss feel real.","Losing hurts about twice as much as winning the same amount feels good. Loss aversion still makes people hold losers too long."],"nowj":["下がった株を、売ると損が本物になる気がして持ち続ける。","失う痛みは、同じ額を得る喜びのおよそ2倍。損失回避は今も、人に負けた投資を長く持たせる。"]},
  "lep6": {"now":["When selling your used phone, you ask a higher price than you would pay for it.","Owning something makes us value it more, as the mug experiment showed. The endowment effect still makes buyers and sellers disagree on price."],"nowj":["使ったスマホを売るとき、自分が買うなら払う額より高い値をつける。","マグカップの実験が示したように、持っているだけで価値を高く見る。保有効果は今も、買い手と売り手の値段の考えをずらす。"]},
  "lep7": {"now":["You love the shelf you built yourself more than a better one from the store.","Effort makes us value what we made. Companies still use the IKEA effect by letting customers build or customize products."],"nowj":["自分で組み立てた棚を、お店のもっとよい棚より好きになる。","手間をかけると、自分が作ったものの価値を高く見る。会社は今も、組み立てやカスタマイズをさせてIKEA効果を使う。"]},
  "lep8": {"now":["You finish a boring movie because you already paid for the ticket.","Money already spent cannot come back, so only future costs and benefits should count. The sunk cost trap still keeps people and governments on bad paths."],"nowj":["チケット代を払ったからと、つまらない映画を最後まで見る。","使ったお金はもどらないので、これからの費用と得だけを考えるべき。サンクコストのわなは今も、人や政府を悪い道に引きとめる。"]},
  "lep2": {"now":["A store says \"90% fat-free\" instead of \"10% fat\" on the same yogurt.","The same fact framed as a gain or a loss changes our choice. Framing still shapes decisions in ads, medicine and news."],"nowj":["同じヨーグルトに、お店は「脂肪10%」でなく「90%脂肪ゼロ」と書く。","同じ事実でも、得として言うか損として言うかで選び方が変わる。フレーミングは今も、広告、医療、ニュースで決定を形づくる。"]},
  "lep5": {"now":["A menu lists a very expensive dish first, and the next dishes seem cheap.","The first number we see pulls our later guesses toward it. Anchoring still affects prices, salaries and negotiations."],"nowj":["メニューの最初にとても高い料理があり、次の料理が安く見える。","最初に見た数字が、そのあとの見積もりを引き寄せる。アンカリングは今も、値段、給料、交渉に影響する。"]},
  "lep13": {"now":["After many coin flips land heads, someone bets on tails because it \"must be due.\"","Each fair flip is independent, so past results do not change the next one. The gambler's fallacy still costs people money in games and markets."],"nowj":["コインが何回も表を出したあと、「次こそ裏のはず」と裏に賭ける人がいる。","公平なコインの1回1回は独立で、過去の結果は次を変えない。ギャンブラーの誤りは今も、ゲームや市場で人にお金を失わせる。"]},
  "lep12": {"now":["Most people in a group project think they did more than their share of the work.","People tend to rate themselves above average, which cannot be true for most. Overconfidence still leads to risky choices and unfair blame."],"nowj":["グループ課題で、多くの人が自分は人より多く働いたと思う。","人は自分を平均より上と見がちだが、大多数がそうであることはありえない。自信過剰は今も、危ない選択や不公平な責めにつながる。"]},
  "lep4": {"now":["You pick the restaurant with the longest line, assuming it must be good.","People follow the group even against their own judgment, as the line experiments showed. Social proof still drives reviews, trends and markets."],"nowj":["いちばん長い列のお店を、おいしいはずだと選ぶ。","線の実験が示したように、人は自分の判断に反してでも集団に合わせる。社会的証明は今も、レビュー、流行、市場を動かす。"]},
  "lep10": {"now":["A coworker turns down a small bonus split they feel is unfair, so both get nothing.","People reject unfair offers even when it costs them money. Fairness still matters in pay, prices and deals, not only profit."],"nowj":["同僚が、不公平だと感じたボーナスの分け方を断り、2人とも何ももらえなくなる。","人はお金を失っても、不公平な提案を断る。公平さは今も、もうけだけでなく給料、値段、取引で大事になる。"]},
  "lep3": {"now":["You plan to start saving next month, but next month you push it back again.","We weigh today much more than tomorrow, so plans for later keep slipping. Present bias still explains why automatic saving works better than willpower."],"nowj":["来月から貯金を始めようと思うが、来月になるとまた先にのばす。","人は明日より今日をずっと重く見るので、先の計画はずれ続ける。現在バイアスは今も、意志の力より自動の貯金がうまくいく理由を説明する。"]},
  "lep9": {"now":["A new job enrolls you in a pension plan unless you choose to opt out.","Most people stay with the default, as the organ donation study showed. Defaults still shape choices about savings, privacy and health."],"nowj":["新しい職場で、断らなければ自動で年金プランに入ることになる。","臓器提供の研究が示したように、多くの人は最初の設定のままにする。デフォルトは今も、貯金、プライバシー、健康の選択を形づくる。"]},
  "lep11": {"now":["You buy coffee for a friend and feel happier than when you bought yourself a treat.","Spending on others raised happiness more than spending on oneself in Dunn's study. Giving still affects well-being, even in small amounts."],"nowj":["友だちにコーヒーをおごり、自分へのごほうびを買ったときより幸せに感じる。","ダンの研究では、人のために使うほうが自分に使うより幸せが上がった。与えることは今も、少しの額でも幸福に影響する。"]},
  "lep14": {"now":["Stairs painted like piano keys get more people to skip the escalator.","A small design change can steer behavior without rules or fines, like the fly in the urinal. Nudges are still used by cities and companies."],"nowj":["ピアノの鍵盤のようにぬった階段で、エスカレーターを使わない人が増える。","トイレのハエのように、決まりや罰金なしで小さな設計の変化が行動を導ける。ナッジは今も、都市や会社で使われている。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('eco120', '2027-03', {
  "lep1": {"1":["Imagine you must choose between losing $50 for sure or a coin flip to lose $100 or nothing. What do many people choose?","The gamble",["The sure loss","To ask a friend","To win $100 for sure"],"Facing a sure loss, many people gamble because the chance of losing nothing feels worth the risk of losing more."],"2":["An investor keeps panicking every time stocks fall. What do behavioral economists advise about loss aversion?","Notice it and set simple rules in advance.",["Ignore all feelings.","Never invest at all, so that you never have to feel any loss.","Always take the gamble."],"The feeling does not disappear when you learn about it, so a rule written in advance protects you when the feeling arrives."]},
  "lep6": {"2":["You refuse to sell your old bike for a price you would never pay for it yourself. Which idea explains this?","Valuing something more just because you own it",["Getting money from your family","Buying things on sale","Giving gifts to strangers"],"The endowment effect is valuing something more because it is yours, and it is closely linked to loss aversion: giving it up feels like a loss."]},
  "lep7": {"2":["A team loves the plan it spent weeks on, even though outsiders find it weak. What is a risk of the IKEA effect here?","We may overvalue our own ideas because we worked hard on them.",["We stop caring about anything we make.","We never build anything.","We always value others’ work more."],"Effort makes us care, but it can also make us overvalue our own ideas and plans just because we worked hard on them."]},
  "lep8": {"2":["You have paid for a gym plan you no longer enjoy. Which question helps you avoid the sunk cost fallacy?","Starting from today, is this still worth it?",["How much have I already spent?","Who else has paid for this?","Can I spend even more?"],"Asking \"starting from today, is this still worth it?\" looks only at future costs and benefits, which are the only ones a choice can change."]},
  "lep2": {"1":["A shop prices a game at $9.99 instead of $10. Why does it feel cheaper?","Our minds react quickly to the first number.",["It is much cheaper.","Shops lose money on it.","Because tax is already included in the $9.99 price."],"Our quick mind reads the first digit, 9, and reacts before the slower mind notices the price is almost exactly 10."],"2":["A yogurt is labeled \"90% fat-free.\" What is a good defense against framing effects here?","Say the other version to yourself and compare.",["Never buy anything on sale.","Only trust doctors.","Choose the first option you hear."],"Saying the opposite version to yourself (10 percent death instead of 90 percent survival) lets you check whether your choice depends on the facts or on the words."]}
}, {
  "lep1": {"1":["確実に50ドル失うか、コインを投げて100ドル失うか何も失わないかを選ぶとする。多くの人は何を選ぶ？","賭け",["確実な損","友だちに聞く","確実に100ドルもらう"],"確実な損に向き合うと、多くの人は賭けを選ぶ。何も失わずにすむかもしれないことが、もっと失う危険に見合うように感じるから。"],"2":["投資家が、株が下がるたびにあわててしまう。損失回避について、行動経済学者は何を勧める？","気持ちに気づき、前もってかんたんなルールを決める。",["気持ちをすべて無視する。","損をするのがこわいなら、投資はいっさいしないで、お金を家に置いておく。","いつも賭けを選ぶ。"],"知っても気持ちは消えない。だから、気持ちが来る前に書いておいたルールが、そのときの自分を守る。"]},
  "lep6": {"2":["自分なら決して払わない値段でないと、古い自転車を売らない。これを説明する考えは？","自分のものだというだけで、より高く値ぶみすること",["家族からお金をもらうこと","セールのときに、ふだんより安い値段でものを買うこと","知らない人に贈り物をすること"],"保有効果とは、自分のものだから高く値ぶみすること。損失回避と深くつながっている。手ばなすことが損のように感じるから。"]},
  "lep7": {"2":["チームが何週間もかけた計画を気に入っているが、外の人には弱く見える。ここでのIKEA効果の危険は？","がんばったというだけで、自分の考えを高く見すぎることがある。",["作ったものを何も大切にしなくなる。","何も自分の手で作らなくなり、店で買ったものしか使わなくなる。","いつも人の作品を高く見る。"],"がんばると大切に思える。でも、がんばったというだけで、自分の考えや計画を高く見すぎることもある。"]},
  "lep8": {"2":["もう楽しくないジムの料金を払ってしまった。サンクコストの誤りをさけるのに役立つ問いは？","今日から始めるとしたら、これはまだやる価値があるか？",["もういくら使ったか？","ほかにだれが払ったか？","もっとお金を使えば、今度こそ全部を取りもどせるか？"],"「今日から見て、まだやる値打ちがあるか」と問えば、これからのコストと利益だけを見ることになる。選択で変えられるのはそれだけ。"]},
  "lep2": {"1":["お店がゲームを10ドルでなく9.99ドルにする。なぜ安く感じる？","心は最初の数字にすばやく反応するから。",["ずっと安いから。","お店が損をしているから。","税がふくまれているから。"],"すばやい心は最初の数字の9を読んで反応し、ゆっくりした心が「ほとんど10だ」と気づく前に決めてしまう。"],"2":["ヨーグルトに「脂肪90%カット」と書いてある。ここでのフレーミング効果への、よい守り方は？","もうひとつの言い方を自分に言って、くらべる。",["セールのものは買わない。","医師や専門家の言うことだけを信じて、自分では考えない。","最初に聞いた選択肢を選ぶ。"],"反対の言い方を自分に言う（生存率90%ではなく死亡率10%）と、選択が事実によるのか、ことばによるのかを確かめられる。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('eco120', '2027-03', {"lep6":{"0":["Mugs worth about six dollars are handed out at random to half a class, and students may then buy or sell. Standard economics predicts that about half will trade. If people value things more just because they own them, what should happen?","Very few mugs will change hands.",["Almost every mug will be sold.","About half will trade, because the mugs were given out at random and tastes differ.","Buyers will pay more than owners ask."],"In the 1990 experiment, owners asked far more than buyers would pay (the endowment effect), so very few trades happened."]},"lep4":{"0":["Alone, almost nobody gets a simple line-length task wrong. Then seven people in the room, secretly helping the researcher, all give the same wrong answer before you. What is likely to happen?","Many real participants will go along with the wrong answer at least once.",["Nobody will make a mistake.","The real participants will refuse to answer.","The helpers will change their minds after hearing the real participants answer correctly."],"In the classic 1950s experiment, about three in four participants went along with the group at least once, though alone they would have been right."],"2":["In the same line test, which change would most help a participant resist the group's wrong answer?","One other person giving the right answer",["A larger group with many more members in it","A harder question","Paying people more money for every answer they give"],"A single ally who gave the right answer broke the pressure: people no longer felt they would stand out alone."]},"lep10":{"4":["A hardware store has sold snow shovels for $15. The morning after a big snowstorm, it raises the price to $20. How are most customers likely to judge this, and what might it cost the store?","Most will call it unfair, and some may shop elsewhere later.",["Most will praise it as smart business, and sales will keep rising all winter.","Nobody will notice the price.","Everyone will buy two shovels."],"In Kahneman, Knetsch and Thaler's survey, 82 percent called this unfair: people judge prices by fairness, not only by supply and demand."]}}, {"lep6":{"0":["約6ドルのマグカップを、クラスの半分に無作為に配り、売り買いしてよいことにする。ふつうの経済学は、約半分が取引されると予想する。人が、持っているというだけでものを高く感じるなら、何が起きるはず？","マグカップは、ほとんど持ち主が変わらない。",["ほとんどのマグカップが売れる。","無作為に配ったし、好みは人それぞれなので、約半分が取引される。","買う人が、売る人の言う値より高く払う。"],"1990年の実験では、持ち主は買う人が払う額よりずっと高い値をつけ（保有効果）、取引はほとんど起きなかった。"]},"lep4":{"0":["ひとりなら、線の長さをくらべる簡単な問題をまちがえる人はほとんどいない。ところが、部屋の7人がこっそり研究者に協力していて、あなたの前に全員同じまちがった答えを言う。何が起きそう？","本当の参加者の多くが、少なくとも1回はまちがった答えに合わせる。",["だれもまちがえない。","本当の参加者は答えるのをこばむ。","本当の参加者が正しく答えるのを聞いて、協力する人たちのほうが考えを変える。"],"1950年代の有名な実験では、約4人に3人が少なくとも1回は集団に合わせた。ひとりなら正しく答えられたのに。"],"2":["同じ線の実験で、参加者が集団のまちがった答えに合わせずにすむのに、いちばん役立つ変化は？","ほかに1人が正しい答えを言うこと",["もっと大きな集団","もっとむずかしい問い","答えるたびに、もっと多くのお金を払うこと"],"正しい答えを言う仲間がひとりいるだけで、圧力はくずれた。ひとりだけ目立つと感じなくなったから。"]},"lep10":{"4":["ある金物屋は雪かき用のシャベルを15ドルで売ってきた。大雪の翌朝、値段を20ドルに上げる。多くの客はこれをどう見て、店は何を失うかもしれない？","多くが不公平だと感じ、あとで別の店で買う人も出る。",["多くの人は賢い商売だとほめ、店の売り上げは冬のあいだずっと上がり続ける。","だれも値上げに気づかない。","みなシャベルを2本買う。"],"カーネマン、クネッチ、セイラーの調査では82%が不公平だと答えた。人は値段を、需要と供給だけでなく公平さでも判断する。"]}});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('eco120', '2027-03', {
  "lep7": {"0":["One person builds a simple storage box. Another receives the same box already built. Each says how much they would pay for it. What would you expect?","The builder offers more, because their own effort adds value for them",["The builder offers less, because they saw how simple the box is","Both offer the same, because the two boxes are exactly alike","The other person offers more, because the box saved them work"],"Builders bid about 60 percent more for their own boxes ($0.78 against $0.48 in the paper), even though the boxes were the same."]}
}, {
  "lep7": {"0":["1人はかんたんな収納箱を自分で組み立て、もう1人は同じ箱を組み立てずみで受けとる。それぞれ、いくらなら払うかを答える。どうなると考えられる？","組み立てた人が高く答える。自分の手間の分、価値を感じるから",["組み立てた人が安く答える。箱がかんたんな作りだと知ったから","2人とも同じ額を答える。2つの箱は、まったく同じものだから","受けとった人が高く答える。組み立てる手間がはぶけたから"],"組み立てた人は、同じ箱なのに約60%高い値をつけた（論文では0.78ドルと0.48ドル）。"]}
});
