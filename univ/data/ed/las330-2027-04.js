/* LAS 330 リスクと不確実性 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜320 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを18、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。各講1つ、1・5・8・11講は2つ。合わせて18。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las330u1・las330u14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm）と講ごとの文献（refs）。学習目標はもう「区別する・比べる・分析する・選ぶ」なので変えない（TW_EDG なし）
   ・講の課題：📜 原典（ナイト『リスク、不確実性、利潤』（1921年）第7・8章・パスカルとフェルマーの往復書簡（1654年、スミス『数学の原典集』1929年の英訳）・
     ホイヘンス『さいころ遊びの計算について』（1657年）のアーバスノット英訳『偶然の法則について』（1738年第4版）・デフォー『企画論』（1697年）の「保険について」「賭けについて」・
     グラント『死亡表の自然的および政治的観察』（1662年）第2・3章・スピーゲルハルター「小さいが命にかかわる」（Plus 誌）・
     エイトンほか「テロ、恐ろしいリスク、自転車の事故」（2019年、Judgment and Decision Making）・米国気象局の「降水確率」の説明・
     ヴェン『偶然の論理』（1888年第3版）第6・9章・スリーマイル島事故の大統領委員会の報告『変わる必要』（1979年）の概観と所見・
     国会の東京電力福島原子力発電所事故調査委員会の報告書の要約（2012年、英語版）・IAEA の女川原子力発電所の調査団の報告（2012年）・
     ド・モアブル『偶然の理論』の正規分布の部分（1738年、スミスの原典集）・米連邦準備制度の歴史の「1987年の株価暴落」・
     マーコウィッツのノーベル賞講演（1990年）・米国行政管理予算局の通達 A-4（2003年）・米環境保護庁の「死亡リスクの価値」・
     ストーンほか「エールフランス447便の残骸の捜索」（2014年、Statistical Science）・ベイズ「偶然の理論の一問題を解く試み」（1763年、プライスの手紙と付録）・
     英国政府科学局『フューチャーズ・ツールキット』（2024年版）・ケリー「情報の速さの新しい解釈」（1956年、ベル研究所技術誌））と
     📘 教科書（OpenStax の Principles of Management 2.3・Contemporary Mathematics 7.7・7.8・Introductory Statistics 2e 4.1〜4.3・4.6・
     Introductory Business Statistics 2e 3.4・4.3・4.4・6.3・Principles of Finance 14.1・15.3・16.2・18.1・20.1・20.2・
     Introduction to Behavioral Neuroscience 13.3・Fundamentals of Nursing 15.3・Chemistry 2e 21.4・Principles of Economics 3e 12.4 の節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書と一般向けの記事は約150語/分、
     古い原典・報告・論文は約120語/分、数式の多い頁はもっと遅く、章末の問いのページは10分）。原典・教科書は英語。
     ほかの科目で読む所はさける（ハレーの生命表は SCI 101・LAS 210・LAS 255、デフォー『企画論』の「共済の会について」と「年金の役所」は LAS 255、
     ロジャース委員会の報告とファインマンの付録は LAS 135・LAS 260、ラプラス『確率の哲学的試論』は STA 110 など、
     Introductory Statistics 2e 3.1〜3.5・6.1・6.2、Contemporary Mathematics 7.5・7.9・7.11、Principles of Economics 3e 16.1・16.2、
     Principles of Finance 15.1・15.2、Organizational Behavior 6.x（＝Principles of Management 2.x の同じ文）は ECO 101・ECO 120・ECO 130・LAS 110・LAS 255・LAS 310 など）。
     有料・正規の写しが見つからないもの、自動の取得を止めているもの（エルズバーグ1961・スロヴィック1987・ギゲレンツァー2004・ギゲレンツァーほか2005・
     リーズン2000（BMJ）・マンデルブロ1963・ワック1985・ペロー『ノーマル・アクシデント』・英国安全衛生庁 R2P2・米運輸省の VSL の指針）は文献だけにした。
     昔の本は、その時代の見方（デフォーの生命保険への疑い、ド・モアブルの「もとの設計」への信頼）もふくめて読み、今の考えとくらべる。 */
(() => {
  const ID = 'las330', ED = '2027-04', PM = 10;
  const BK = {
    pm: ['OpenStax Principles of Management', 'https://openstax.org/books/principles-management/pages/'],
    cm: ['OpenStax Contemporary Mathematics', 'https://openstax.org/books/contemporary-mathematics/pages/'],
    st: ['OpenStax Introductory Statistics 2e', 'https://openstax.org/books/introductory-statistics-2e/pages/'],
    bs: ['OpenStax Introductory Business Statistics 2e', 'https://openstax.org/books/introductory-business-statistics-2e/pages/'],
    pf: ['OpenStax Principles of Finance', 'https://openstax.org/books/principles-finance/pages/'],
    bn: ['OpenStax Introduction to Behavioral Neuroscience', 'https://openstax.org/books/introduction-behavioral-neuroscience/pages/'],
    nu: ['OpenStax Fundamentals of Nursing', 'https://openstax.org/books/fundamentals-nursing/pages/'],
    ch: ['OpenStax Chemistry 2e', 'https://openstax.org/books/chemistry-2e/pages/'],
    ec: ['OpenStax Principles of Economics 3e', 'https://openstax.org/books/principles-economics-3e/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { pr: 'Practice', rq: 'Review Questions', mc: 'Multiple Choice', ex: 'Exercises', cr: 'Chapter Review', hw: 'Homework', pb: 'Problems' };
  const QS = { pr: 'practice', rq: 'review-questions', mc: 'multiple-choice', ex: 'exercises', cr: 'chapter-review', hw: 'homework', pb: 'problems' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 10, q, qj);
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const KN = 'https://archive.org/details/riskuncertaintyp00knig', KNR = 'F. H. Knight, Risk, Uncertainty and Profit (1921)', KNJ = 'F・H・ナイト『リスク、不確実性、利潤』（1921年）';
  const SB = 'https://archive.org/details/sourcebookinmath00smit', SBR = 'D. E. Smith (ed.), A Source Book in Mathematics (1929)', SBJ = 'D・E・スミス編『数学の原典集』（1929年）';
  const AR = 'https://archive.org/details/oflawsofchanceor00hamjiala', ARR = 'J. Arbuthnot (tr.), Of the Laws of Chance, 4th ed. revised by J. Ham (1738)', ARJ = 'J・アーバスノット訳『偶然の法則について』（第4版、1738年）';
  const DF = 'https://www.gutenberg.org/ebooks/4087', DFR = 'D. Defoe, An Essay upon Projects (1697)', DFJ = 'D・デフォー『企画論』（1697年）';
  const VN = 'https://archive.org/details/logicchanceanes00venngoog', VNR = 'J. Venn, The Logic of Chance, 3rd ed. (1888)', VNJ = 'J・ヴェン『偶然の論理』（第3版、1888年）';
  const A4 = 'https://obamawhitehouse.archives.gov/omb/circulars_a004_a-4/', A4R = 'US Office of Management and Budget, Circular A-4: Regulatory Analysis (2003)', A4J = '米国行政管理予算局の通達 A-4「規制の分析」（2003年）';
  const D = {
    las330u1: {
      w: [null,
        'Ellsberg offered people urn A with a known 50–50 mix and urn B with an unknown mix. Most chose A whether they bet on red or on black, which no single belief about urn B can explain. They were not misjudging the odds; they disliked not knowing them.',
        'Probability and data work well when the odds can be measured; when they cannot, the tools change to humility, scenarios and choices that survive many futures. Asking which situation you face decides which tools you pick up first.',
        'Insurers can price risks whose frequencies are known, so there is no special reward for bearing them. A business decision that is new and unique cannot be grouped with others and measured, and the entrepreneur who bears that true uncertainty earns profit, or loss.',
        null],
      wj: [null,
        'エルズバーグは、赤と黒が半々とわかっているつぼAと、まぜ方のわからないつぼBを出した。多くの人は、赤に賭けても黒に賭けてもAを選んだ。これはつぼBについてのどんな1つの考えでも説明できない。確率を見まちがえたのではなく、確率がわからないことをきらったのである。',
        '確率とデータは、見こみを測れるときによく働く。測れないときは、道具が、けんきょさ・シナリオ・多くの未来でもちこたえる選択に変わる。どちらに直面しているかを問うことで、最初にどの道具を手にとるかが決まる。',
        '保険会社は、起こる割合がわかっている危険には値段をつけられるので、それを引き受けることに特別なほうびはない。新しく一度きりの事業の決定は、ほかとまとめて測ることができない。その本当の不確実性を引き受ける起業家が、利益（または損失）を得る。',
        null],
      r: {
        0: ['A company must choose between two projects. For project A, records of hundreds of similar projects show that about 1 in 20 fail. Project B uses a technology that no one has ever tried. Which reading best fits Knight’s distinction?',
          'A involves risk, because the chance can be measured from many similar cases; B involves uncertainty, because there is no group of cases to measure it from',
          ['Both involve only uncertainty, because no one can know the future', 'A involves uncertainty, because failure is still possible', 'B involves risk, because the managers can still guess a number'],
          'For Knight, the line is not whether the outcome is known but whether the probability can be measured. Project A can be grouped with many similar cases (a statistical probability). Project B is unique, so any number would be only an estimate: true uncertainty.'],
        4: ['Mina can bet on a coin she has tossed 1,000 times, which landed heads about half the time, or on a stranger’s coin she has never seen tossed. She picks her own coin whether the bet is on heads or on tails. Which idea best describes her choice?',
          'Ambiguity aversion: she dislikes not knowing the odds',
          ['The gambler’s fallacy: she expects a run to reverse', 'Overconfidence: she thinks she controls the toss', 'She believes the stranger’s coin always lands on heads'],
          'If she believed the stranger’s coin favoured tails, she should prefer it when betting on tails, and the reverse for heads. Choosing her own coin both times fits no single belief about the stranger’s coin. It is the same pattern as Ellsberg’s urns: known odds are preferred to unknown ones.']
      },
      rj: {
        0: ['会社が2つの事業のどちらかを選ぶ。事業Aは、似た事業数百件の記録から、約20件に1件が失敗するとわかっている。事業Bは、だれも試したことのない技術を使う。ナイトの区別にいちばん合う読み方は？',
          'Aはリスク（たくさんの似た例から確率を測れる）。Bは不確実性（測るための例のまとまりがない）',
          ['どちらも不確実性だけ。だれも未来を知らないから', 'Aは不確実性。まだ失敗がありうるから', 'Bはリスク。経営者がそれでも数を当て推量できるから'],
          'ナイトにとって線を引くのは、結果がわかるかではなく、確率を測れるかどうか。事業Aは多くの似た例とまとめられる（統計の確率）。事業Bは一度きりなので、どんな数も見つもりにすぎない。それが本当の不確実性。'],
        4: ['ミナは、1000回投げて約半分が表だった自分のコインか、投げるのを一度も見たことのない他人のコインに賭けられる。表に賭けるときも裏に賭けるときも、自分のコインを選ぶ。この選び方をいちばんよくあらわす考えは？',
          'あいまいさ回避。確率がわからないことをきらう',
          ['ギャンブラーの誤り。連続がもうすぐ逆になると思う', '自信過剰。投げ方を自分で決められると思う', '他人のコインはいつも表が出ると信じている'],
          'もし他人のコインは裏が出やすいと思うなら、裏に賭けるときはそちらを選ぶはずで、表なら逆になる。どちらでも自分のコインを選ぶのは、他人のコインについてのどんな1つの考えとも合わない。エルズバーグのつぼと同じ形で、わかっている確率がわからない確率より好まれる。']
      },
      x: [['In Risk, Uncertainty and Profit (1921), chapter VII, why does the bursting of champagne bottles not bring real uncertainty into the champagne business?',
          'A practically constant and known share of bottles burst, so the loss becomes a fixed cost passed on to the consumer',
          ['Champagne bottles never burst in a well-run cellar', 'The government repays producers for every broken bottle', 'Each producer bets on which single bottle will burst'],
          'Knight borrows the example from von Mangoldt. Because the proportion that burst is known and stable, the loss is like the cost of labour or materials. Even a small producer can reach the same steadiness by joining an organization of many producers, which is the principle of insurance.'],
        ['Which three types of probability situation does Knight separate in chapter VII?',
          'A priori probability, statistical probability, and estimates',
          ['Past, present and future probability', 'Low, medium and high probability', 'Personal, national and global probability'],
          'A priori probability comes from completely alike cases, as with dice. Statistical probability comes from counting many cases that are only roughly alike. Estimates have no valid basis for grouping cases at all, and Knight says this third type, true uncertainty, has been neglected in economics.'],
        ['According to Knight, why can measurable uncertainty be removed from business while true uncertainty cannot?',
          'A measurable risk can be turned into near certainty by grouping many cases, but unique business judgments cannot be grouped and measured',
          ['Measurable risks are always small and true uncertainty is always large', 'Governments forbid insurance against business losses', 'True uncertainty disappears whenever a firm grows large'],
          'Knight writes that a probability that can be measured "can be reduced to complete certainty by grouping cases", for example through insurance. The higher form of uncertainty cannot be measured, so it cannot be removed; it gives enterprise its character and explains the entrepreneur’s profit.']],
      xj: [['『リスク、不確実性、利潤』（1921年）第7章で、シャンパンのびんが割れることが、シャンパンの商売に本当の不確実性を持ちこまないのはなぜ？',
          '割れるびんの割合がほぼ一定でわかっているので、損失は消費者にまわされる決まった費用になるから',
          ['よく管理された酒蔵ではびんは決して割れないから', '国が割れたびんを1本ずつ生産者につぐなうから', '生産者はどの1本が割れるかに賭けるから'],
          'ナイトはこの例をフォン・マンゴルトから借りている。割れる割合が知られていて安定しているので、損失は人件費や材料費と同じようなもの。小さな生産者でも、多くの生産者の集まりに入れば同じ安定が得られる。これが保険の原理。'],
        ['ナイトは第7章で、確率の場面をどんな3つの型に分ける？',
          '先験的な確率、統計の確率、見つもり',
          ['過去・現在・未来の確率', '低い・中くらい・高い確率', '個人・国・世界の確率'],
          '先験的な確率は、さいころのように完全に同じ例から出る。統計の確率は、だいたい似ているだけの多くの例を数えて出す。見つもりには、例をまとめる正しい土台がまったくない。ナイトは、この3つめの型、本当の不確実性が経済学で見落とされてきたと言う。'],
        ['ナイトによると、測れる不確実性は商売から取りのぞけるのに、本当の不確実性は取りのぞけないのはなぜ？',
          '測れる危険は多くの例をまとめればほぼ確実にできるが、一度きりの商売の判断はまとめて測れないから',
          ['測れる危険はいつも小さく、本当の不確実性はいつも大きいから', '国が商売の損失への保険を禁じているから', '会社が大きくなれば本当の不確実性は消えるから'],
          'ナイトは、測れる確率は「例をまとめることで完全な確実さにまで減らせる」と書く（たとえば保険で）。もっと高い形の不確実性は測れないので取りのぞけない。それが企業というものの性格をつくり、起業家の利潤を説明する。']],
      f: { tm: 'Example: "I would choose urn A, and I think most people would. Both urns might give me red with a 50 percent chance, but with urn A I know it and with urn B I only hope it. Knight would call A a risk and B an uncertainty. My choice is not irrational, but I should notice it: in real life the same feeling can make me avoid every new project, even when the unknown option is not worse. The first question I will ask is whether I can measure the odds or only estimate them."',
        tmj: '例：「わたしはつぼAを選ぶ。多くの人もそうだと思う。どちらのつぼも赤が出る見こみは50%かもしれないが、Aではそれを知っていて、Bではそう願っているだけ。ナイトならAをリスク、Bを不確実性と呼ぶ。この選び方はおかしくはないが、気づいておくべきだ。現実では同じ気持ちのせいで、わからない方が悪いとはかぎらないときでも、新しいことをすべてさけてしまうことがある。まず、確率を測れるのか、見つもるしかないのかを問うことにする。」',
        refs: ['D. Ellsberg (1961), Risk, Ambiguity, and the Savage Axioms, Quarterly Journal of Economics 75(4), 643–669', 'J. M. Keynes (1921), A Treatise on Probability, Macmillan', 'C. Camerer and M. Weber (1992), Recent developments in modeling preferences: Uncertainty and ambiguity, Journal of Risk and Uncertainty 5(4), 325–370'] },
      ...RD(src(KNR + ', Chapter VII "The Meaning of Risk and Uncertainty" (pp. 197–232)', KNJ + '第7章「リスクと不確実性の意味」（197〜232ページ）', KN, 104,
          'Find Knight’s champagne example and his three types of probability situation. Then write one decision from your own life for each type. Which of your decisions are really "estimates"?',
          'ナイトのシャンパンの例と、確率の場面の3つの型をさがそう。そのあと、自分の生活の決定を型ごとに1つずつ書こう。自分の決定のうち、本当は「見つもり」なのはどれか。'),
        tb('pm', '2.3', 'Programmed and Nonprogrammed Decisions', '2-3-programmed-and-nonprogrammed-decisions', 6,
          'Match programmed and nonprogrammed decisions with Knight’s risk and uncertainty. Why do new situations need judgment rather than rules?',
          '決まった手順の決定と、手順のない決定を、ナイトのリスクと不確実性に結びつけよう。新しい場面に決まりでなく判断が要るのはなぜか。'),
        tb('cm', '7.7', 'What Are the Odds?', '7-7-what-are-the-odds', 16,
          'Practise turning probabilities into odds and back. What are the odds of drawing red from Ellsberg’s urn A?',
          '確率をオッズに直し、また確率にもどす練習をしよう。エルズバーグのつぼAから赤を引くオッズは？')),
      px: [['State Knight’s distinction between risk and uncertainty.', 'Risk: the probability can be measured. Uncertainty: it cannot, so only estimates are possible.', 'Measurable or not.'],
        ['Name Knight’s three types of probability situation.', 'A priori, statistical, and estimates.', 'Dice, tables, judgment.'],
        ['Why does a known breakage rate not create uncertainty for a producer?', 'It is stable and known, so it becomes a fixed cost.', 'Champagne bottles.'],
        ['What did Ellsberg’s urns show?', 'People prefer known odds to unknown odds, even inconsistently.', 'Ambiguity aversion.'],
        ['How, according to Knight, can measurable risk be removed?', 'By grouping many cases, as insurance does.', 'Consolidation.'],
        ['What does Knight say entrepreneurs are paid for?', 'Bearing true, unmeasurable uncertainty.', 'Profit.']],
      pxj: [['ナイトのリスクと不確実性の区別を述べる。', 'リスクは確率を測れる。不確実性は測れず、見つもりしかできない。', '測れるかどうか。'],
        ['ナイトの確率の場面の3つの型を挙げる。', '先験的、統計、見つもり。', 'さいころ、表、判断。'],
        ['わかっている割れる割合が、生産者に不確実性を生まないのはなぜ？', '安定して知られているので、決まった費用になるから。', 'シャンパンのびん。'],
        ['エルズバーグのつぼは何を示した？', '人は、つじつまが合わなくても、わからない確率よりわかっている確率を好む。', 'あいまいさ回避。'],
        ['ナイトによると、測れる危険はどうやって取りのぞける？', '保険のように、多くの例をまとめることで。', 'まとめる。'],
        ['ナイトは、起業家は何への報酬を受けると言う？', '測れない本当の不確実性を引き受けること。', '利潤。']]
    },
    las330u2: {
      w: ['Pacioli divided the stake by points already won, as if the past decided the money. But the stake belongs to whoever would win the rest of the game, so the fair share depends on the possible futures from now on, not on how the score was reached.',
        'A needs 1 more win and B needs 2, so at most two more rounds settle it. Of the four equally likely continuations AA, AB, BA and BB, only BB gives B the match. A wins in three of four, so the fair split is 3 to 1.',
        null,
        'Pascal and Fermat imagined the game continuing to the end, wrote down every equally likely way it could go, and gave each player the share of futures in which they win. Pascal also found a shortcut that works backward from the end, round by round.',
        'Before 1654, gamblers could only argue about what was fair. Counting equally likely futures turned the unknown into something that could be calculated, and within a century the same reasoning priced insurance and annuities and was used in astronomy and law.'],
      wj: ['パチョーリは、すでにとった点数で賭け金を分けた。まるで過去がお金を決めるかのように。しかし賭け金は、残りのゲームに勝つ人のもの。だから公平な取り分は、点数がどうたまったかではなく、今からのありうる未来で決まる。',
        'Aはあと1勝、Bはあと2勝が要るので、多くてもあと2回で決まる。同じくらい起こりやすい4つの続き方 AA・AB・BA・BB のうち、Bが勝つのは BB だけ。Aは4つのうち3つで勝つので、公平な分け方は3対1。',
        null,
        'パスカルとフェルマーは、ゲームを最後まで続けると考え、同じくらい起こりやすい続き方をすべて書き出し、それぞれの人に勝つ未来の割合だけ取り分をあたえた。パスカルは、終わりから1回ずつさかのぼる近道も見つけた。',
        '1654年より前は、何が公平かを言い争うことしかできなかった。同じくらい起こりやすい未来を数えることで、わからないことが計算できるものになった。100年のうちに、同じ考えが保険や年金の値段を決め、天文学や法律でも使われた。'],
      r: {
        2: ['Suppose two players stake 32 coins each on a game to 3 points. It stops when A has 2 points and B has none. Following Pascal’s method in his letter of 1654, how many of the 64 coins should A take?',
          '56 coins',
          ['64 coins, because A is far ahead', '48 coins, as if the score were 2 to 1', '43 coins, two-thirds of the stake as Pacioli would give'],
          'Work backward. If A wins the next point, A takes all 64. If A loses, the score is 2 to 1, which Pascal shows is worth 48 to A. A is sure of 48 either way, and the other 16 is equally likely to go to either player, so A takes 48 + 8 = 56.']
      },
      rj: {
        2: ['2人が32枚ずつ賭けて、3点先にとった方が勝つゲームをする。Aが2点、Bが0点のところで止まった。1654年の手紙のパスカルの方法にしたがうと、64枚のうちAは何枚とるべき？',
          '56枚',
          ['64枚。Aが大きくリードしているから', '48枚。2対1のときと同じように', '43枚。パチョーリのように賭け金の3分の2'],
          '終わりからさかのぼる。Aが次の1点をとれば64枚全部。負ければ2対1になり、パスカルはそれがAに48枚の値打ちだと示す。どちらでも48枚は確かで、残り16枚はどちらに行くかが半々なので、Aは48＋8＝56枚。']
      },
      x: [['In his letter to Fermat of 29 July 1654, how did Pascal divide 64 pistoles when, in a game to 3 points, the first player had 2 points and the other 1?',
          '48 to the first player and 16 to the other: 32 is certain for the first, and the other 32 is split in half',
          ['32 to each, because nobody has won yet', '64 to the first, because he is ahead', '43 and 21, in proportion to the points already won'],
          'If the first player wins the next throw, he has all 64; if he loses, it is 2 to 2 and each takes back 32. So he says: "I am sure of 32 pistoles", and the uncertain 32 is divided equally. Pascal’s reasoning looks only at what can still happen.'],
        ['In the letters of 1654, what division did Fermat give for three players when the first needs 1 point and each of the others needs 2?',
          '17, 5 and 5 (out of 27)',
          ['1, 2 and 2, by points still needed', '9, 9 and 9, because nobody has won', '2, 1 and 1, by points already won'],
          'Fermat imagined the game extended by enough throws (three throws, 27 equally likely outcomes) and counted those in which each player would win first. The first player wins in 17 and each of the others in 5. Huygens’ Proposition IX reaches the same answer by working backward.']],
      xj: [['1654年7月29日のフェルマーへの手紙で、3点先取のゲームで1人めが2点、もう1人が1点のとき、パスカルは64ピストルをどう分けた？',
          '1人めに48、もう1人に16。32は1人めに確かで、残りの32を半分ずつ',
          ['まだだれも勝っていないので32ずつ', 'リードしているので1人めに64', 'すでにとった点数に比べて43と21'],
          '1人めが次に勝てば64全部、負ければ2対2になってそれぞれ32を取りもどす。だから彼は「32ピストルは確かにわたしのもの」と言い、確かでない32を半分に分ける。パスカルの考えは、これから起こりうることだけを見る。'],
        ['1654年の手紙で、1人めがあと1点、ほかの2人があと2点ずつ要る3人のゲームについて、フェルマーはどんな分け方を出した？',
          '17・5・5（27のうち）',
          ['まだ要る点数に合わせて1・2・2', 'だれも勝っていないので9・9・9', 'とった点数に合わせて2・1・1'],
          'フェルマーは、十分な回数（3回、同じくらい起こりやすい27とおり）まで続くと考え、それぞれが先に勝つ場合を数えた。1人めは17、ほかの2人は5ずつ。ホイヘンスの命題9は、さかのぼる方法で同じ答えに着く。']],
      f: { tm: 'Example: "A has 2 wins and B has 1, and 3 wins take the pot. Pacioli would split 2 to 1, by the past. I look forward instead. If A wins the next round, A takes everything. If B wins, it is 2 to 2 and they should split evenly. So A is sure of half the pot and has an even chance of the other half: A should take three-quarters and B one-quarter, 3 to 1. Pascal used the same reasoning with 64 pistoles: 48 and 16. The lesson for my own decisions is that sunk effort does not decide what something is worth now; the possible futures do."',
        tmj: '例：「Aが2勝、Bが1勝で、3勝で賭け金をとる。パチョーリなら過去で2対1に分ける。わたしは先を見る。Aが次に勝てばAが全部とる。Bが勝てば2対2で半分ずつ分けるべき。だからAは賭け金の半分は確かで、残り半分は半々の見こみ。Aは4分の3、Bは4分の1、つまり3対1。パスカルも64ピストルで同じ考え方をした（48と16）。自分の決定への教訓は、すでに使った努力ではなく、ありうる未来が今の値打ちを決めるということ。」',
        refs: ['I. Hacking (2006), The Emergence of Probability, 2nd ed., Cambridge University Press', 'K. Devlin (2008), The Unfinished Game: Pascal, Fermat, and the Seventeenth-Century Letter that Made the World Modern, Basic Books', 'A. Hald (1990), A History of Probability and Statistics and Their Applications before 1750, Wiley'] },
      ...RD(src(SBR + ', "Fermat and Pascal on Probability", tr. V. Sanford, pp. 546–565 (the tables may be skimmed)', SBJ + 'の「確率についてのフェルマーとパスカル」（V・サンフォード訳、546〜565ページ。数の表は流し読みでよい）', SB, 60,
          'Follow Pascal’s letter of 29 July 1654: how does he divide 64 pistoles at 2 to 1, at 2 to 0 and at 1 to 0? Then read Fermat’s reply on three players. What do both men agree is the fair principle?',
          '1654年7月29日のパスカルの手紙をたどろう。2対1、2対0、1対0のとき、64ピストルをどう分けるか。そのあと、3人についてのフェルマーの返事を読もう。2人が公平な原理だと合意するのは何か。'),
        src(ARR + ', its translation of Huygens, De ratiociniis in ludo aleae (1657): Propositions I–IX', ARJ + 'のうち、ホイヘンス『さいころ遊びの計算について』（1657年）の命題1〜9', AR, 25,
          'Proposition I says an equal chance of a or b is worth half their sum. Use it to check Pascal’s 48 pistoles. How does Proposition IX handle three players?',
          '命題1は、aかbが半々で手に入るなら、その見こみはaとbの和の半分の値打ちだと言う。これでパスカルの48ピストルを確かめよう。命題9は3人をどうあつかうか。'),
        tb('st', '4.1', 'Probability Distribution Function (PDF) for a Discrete Random Variable', '4-1-probability-distribution-function-pdf-for-a-discrete-random-variable', 4,
          'Write the probability distribution of A’s winnings in the game at 2 to 1. Do the probabilities add up to 1?',
          '2対1のゲームでのAの取り分の確率分布を書こう。確率の合計は1になるか。'),
        tb('st', '4.2', 'Mean or Expected Value and Standard Deviation', '4-2-mean-or-expected-value-and-standard-deviation', 19,
          'Compute the expected value of A’s winnings with the formula in this section. Why is a fair split the same as the expected value?',
          'この節の式で、Aの取り分の期待値を計算しよう。公平な分け方が期待値と同じになるのはなぜか。'),
        qp('st', 4, 'pr', 'Do the practice problems on expected value, then explain one of them in words to someone who has never studied probability.', '期待値の練習問題をとき、そのうち1つを、確率を学んだことのない人にことばで説明しよう。')),
      px: [['Why was Pacioli’s split wrong?', 'It looked at past points, not possible futures.', 'Backward vs forward.'],
        ['A needs 1 win, B needs 2. Fair split?', '3 to 1 for A.', 'AA, AB, BA, BB.'],
        ['In Pascal’s letter, A leads 2 to 1 in a game to 3 with 64 at stake. A’s share?', '48.', '32 sure + half of 32.'],
        ['What does Huygens’ Proposition I say?', 'An equal chance of a or b is worth (a + b) / 2.', 'Half the sum.'],
        ['What split did Fermat give for three players needing 1, 2 and 2?', '17, 5 and 5.', 'Out of 27.'],
        ['What general lesson do the letters teach about deciding?', 'Value a position by its possible futures and their chances.', 'Look forward.']],
      pxj: [['パチョーリの分け方がまちがいだったのはなぜ？', '過去の点数を見て、ありうる未来を見なかったから。', 'うしろか前か。'],
        ['Aはあと1勝、Bはあと2勝。公平な分け方は？', 'Aが3対1。', 'AA、AB、BA、BB。'],
        ['パスカルの手紙で、3点先取、64を賭けて、Aが2対1でリード。Aの取り分は？', '48。', '確かな32＋32の半分。'],
        ['ホイヘンスの命題1は何と言う？', 'aかbが半々なら、その値打ちは（a＋b）÷2。', '和の半分。'],
        ['あと1・2・2点が要る3人に、フェルマーはどう分けた？', '17・5・5。', '27のうち。'],
        ['手紙は、決め方について一般にどんな教訓をあたえる？', '立場の値打ちを、ありうる未来とその見こみではかる。', '前を見る。']]
    },
    las330u3: {
      w: ['One family cannot predict whether its house will burn, but a thousand families together have a fairly steady number of fires each year. If each pays a small, certain amount into a common fund, the few who suffer a large loss can be helped, and nobody faces ruin alone.',
        null,
        'Pooling turns many independent uncertainties into a predictable total. When one event hits everyone at once, such as a huge earthquake or a pandemic, the losses arrive together and the fund can run dry, which is why governments often stand behind disaster insurance.',
        'In a gye, members contribute regularly and take turns receiving the whole pool, or draw on it for weddings and funerals. It is pooling based on trust between people who know each other, long before insurance companies existed.',
        'If people who know they are at higher risk join more eagerly, the fund pays out more than the average suggests, prices rise, lower-risk members leave, and the pool can collapse. Pooling works only when members share what they know honestly or when the pool can classify risks.'],
      wj: ['1つの家族には家が焼けるかどうかを予想できないが、1000の家族を合わせると、1年の火事の数はかなり一定になる。それぞれが小さく確かな額を共通の基金に入れれば、大きな損失を受けた少数を助けられ、だれも一人で破滅に向き合わなくてすむ。',
        null,
        'リスクを出しあうことは、たくさんの独立した不確実を、予想できる合計に変える。巨大地震やパンデミックのように1つのできごとが全員を同時に打つと、損失がいっしょに来て基金が底をつく。だから国が災害保険の後ろ盾になることが多い。',
        '契（ケ）では、会員が定期的にお金を出し、順番に全額を受け取ったり、結婚式や葬式に使ったりする。保険会社ができるずっと前からある、知り合いどうしの信頼にもとづくリスクの分かち合い。',
        '自分の危険が高いと知っている人ほど進んで入ると、基金は平均から見こむより多く払うことになり、値段が上がり、危険の低い人がぬけ、集まりがこわれることがある。出しあう仕組みは、会員が知っていることを正直に出すか、集まりが危険を分類できるときにだけ働く。'],
      r: {
        1: ['A village has 1,000 households. Each year a house has about a 1-in-1,000 chance of burning down, and rebuilding costs 50 million won. Which arrangement best uses risk pooling?',
          'Every household pays about 50,000 won a year into a common fund that rebuilds any house that burns',
          ['Every household saves 50 million won on its own, just in case', 'The richest family promises to pay for every fire in the village', 'Only households that have already had a fire pay into the fund'],
          'The expected number of fires is about one a year, so the expected loss is about 50 million won, or 50,000 won per household. By each paying that small, certain amount, the village turns an unpredictable ruinous loss into a predictable small cost. Saving alone would require everyone to hold the full amount.']
      },
      rj: {
        1: ['ある村に1000世帯がある。1年に家が焼ける見こみは1軒あたり約1000分の1で、建てなおすのに5000万ウォンかかる。リスクを出しあう考えをいちばんよく使った仕組みは？',
          '全世帯が年に約5万ウォンを共通の基金に入れ、焼けた家はどれでもそこから建てなおす',
          ['全世帯が念のため5000万ウォンをそれぞれためておく', 'いちばん豊かな家族が村のすべての火事をはらうと約束する', 'すでに火事にあった世帯だけが基金にお金を入れる'],
          '火事の数の期待値は年に約1件なので、損失の期待値は約5000万ウォン、1世帯あたり5万ウォン。それぞれがその小さく確かな額をはらうことで、村は予想できない破滅的な損失を、予想できる小さな費用に変える。一人でためるなら、全員が全額を持っていなければならない。']
      },
      x: [['In An Essay upon Projects (1697), "Of Assurances", how did Daniel Defoe answer those who called a premium of 40 shillings to insure £100 from Jamaica to London "preposterous and unequal"?',
          'The insurer puts out no stock and runs only one risk, while the merchant runs many risks and may pay several premiums on one trading voyage',
          ['He agreed, and asked the king to ban marine insurance', 'He said ships from Jamaica were never lost at sea', 'He said the premium should equal the full £100'],
          'Defoe lists his "heads": the insurer is "out no stock"; it is "but one risk the insurer runs", while the merchant risks debts, markets and agents; and three or four premiums on a voyage can make the insurer clear more than the merchant. He even says he once paid £100 in premiums on a voyage that earned him less than £50.'],
        ['In chapter VIII of Risk, Uncertainty and Profit, why does Knight say insurance against sickness and accident is much harder than life insurance?',
          'Its cases cannot be objectively described and classified, so it can develop only in a limited way and policies cost much more than they should',
          ['Sickness and accidents are too rare to insure', 'The law forbids companies to pay for accidents', 'Life insurance has no statistics, while sickness insurance has perfect tables'],
          'Life insurance can classify people objectively, so its rates rest on good statistics. For sickness and accident, Knight writes, "an objective description and classification of cases is impossible", and companies raise premiums to cover generous and uncertain claims. Pooling depends on being able to group like cases.']],
      xj: [['『企画論』（1697年）の「保険について」で、ジャマイカからロンドンまでの100ポンドを40シリングで保険することを「ばかげていて不公平」と言う人たちに、デフォーはどう答えた？',
          '保険をかける側は元手を出さず、1つの危険だけを負う。商人は多くの危険を負い、1回の航海でいくつも保険料をはらうこともある',
          ['同意し、王に船の保険を禁じるよう求めた', 'ジャマイカからの船は海で失われたことがないと言った', '保険料は100ポンド全部と同じにするべきだと言った'],
          'デフォーは「項目」を挙げる。保険をかける側は「元手を出していない」、保険をかける側が負うのは「1つの危険だけ」で、商人は貸し倒れ・市場・代理人の危険を負う。そして航海1回で3〜4回の保険料をはらえば、保険をかける側が商人より多くもうけることもある。彼自身、50ポンドももうからなかった航海で100ポンドの保険料をはらったことがあると言う。'],
        ['『リスク、不確実性、利潤』第8章で、ナイトが、病気とけがの保険は生命保険よりずっとむずかしいと言うのはなぜ？',
          '例を客観的に記述し分類できないので、かぎられた形でしか育たず、保険料が本来よりずっと高くなるから',
          ['病気やけがはめずらしすぎて保険にできないから', '法律が会社にけがの支払いを禁じているから', '生命保険には統計がなく、病気の保険には完全な表があるから'],
          '生命保険は人を客観的に分類できるので、料率がよい統計にもとづく。病気とけがについては「例の客観的な記述と分類は不可能」とナイトは書き、会社は気前よく不確かな請求に備えて保険料を上げる。出しあう仕組みは、似た例をまとめられるかどうかにかかっている。']],
      f: { tm: 'Example: "A fire is rare for one house but almost certain somewhere in a large town each year. Pooling uses this: if 1,000 households each pay a small amount close to the expected loss, the fund can rebuild the one or two houses that burn. The danger does not disappear; it changes from a rare, ruinous loss for one family into a small, certain cost for everyone. Defoe saw merchants do this by sharing the hazard of a ship. It fails when everyone is hit at once, or when people hide how risky they are, so it needs independent losses and honesty."',
        tmj: '例：「火事は1軒にとってはめったにないが、大きな町のどこかでは毎年ほぼ確実に起きる。出しあう仕組みはこれを使う。1000世帯がそれぞれ損失の期待値に近い小さな額をはらえば、焼けた1〜2軒を基金で建てなおせる。危険は消えない。1つの家族のめったにない破滅的な損失が、全員の小さく確かな費用に変わる。デフォーは、商人が船の危険を分けあう姿を見ていた。全員が同時に打たれるときや、自分の危険をかくす人がいるときは失敗する。だから独立した損失と正直さが要る。」',
        refs: ['P. L. Bernstein (1996), Against the Gods: The Remarkable Story of Risk, Wiley', 'K. J. Arrow (1963), Uncertainty and the Welfare Economics of Medical Care, American Economic Review 53(5), 941–973', 'F. J. A. Bouman (1995), Rotating and accumulating savings and credit associations: A development perspective, World Development 23(3), 371–384'] },
      ...RD(src(KNR + ', Chapter VIII "Structures and Methods for Meeting Uncertainty" (pp. 233–263)', KNJ + '第8章「不確実性に向き合う仕組みと方法」（233〜263ページ）', KN, 90,
          'Find Knight’s two fundamental methods, "consolidation" and "specialization". Why does life insurance work so well, fire insurance less well and sickness insurance badly? What does he say about classifying risks in his footnote on life insurance?',
          'ナイトの2つの基本の方法「まとめること」と「専門にすること」をさがそう。生命保険がよく働き、火災保険はそれほどでもなく、病気の保険はうまくいかないのはなぜか。生命保険についての注で、危険の分類について何と言っているか。'),
        src(DFR + ', "Of Assurances"', DFJ + 'の「保険について」', DF, 7,
          'How did marine insurance begin, according to Defoe? What two kinds of fire insurance does he describe, and why does he "not admire" life insurance?',
          'デフォーによると、船の保険はどう始まったか。どんな2種類の火災保険をえがき、なぜ生命保険を「感心しない」と言うのか。'),
        tb('pf', '20.1', 'The Importance of Risk Management', '20-1-the-importance-of-risk-management', 9,
          'How does a firm decide which risks to keep, which to reduce and which to transfer? Which of these is pooling?',
          '会社は、どの危険を自分で持ち、どれを減らし、どれを移すかをどう決めるか。そのうち出しあう仕組みはどれか。'),
        qp('pf', 20, 'rq', 'Answer the review questions, then name one risk in your own life that you keep, one you reduce and one you transfer.', '章末の問いに答え、自分の生活で、持つ危険・減らす危険・移す危険を1つずつ挙げよう。')),
      px: [['State the basic logic of risk pooling.', 'Many pay a small certain amount so the few with large losses are helped.', 'Many small, few large.'],
        ['When does pooling fail?', 'When losses strike everyone at once.', 'Earthquake.'],
        ['What are Knight’s two fundamental methods of dealing with uncertainty?', 'Consolidation (grouping cases) and specialization.', 'Grouping and selecting.'],
        ['Why is sickness insurance harder than life insurance, according to Knight?', 'Its cases cannot be objectively classified.', 'Description.'],
        ['What premium did Defoe’s critics complain of?', '40 shillings to insure £100 from Jamaica to London.', 'Too small.'],
        ['Why does pooling need honesty?', 'Higher-risk people may join more eagerly.', 'Who joins.']],
      pxj: [['リスクを出しあうことの基本の論理を述べる。', '多くの人が小さく確かな額をはらい、大きな損失の少数を助ける。', '多く小さく、少なく大きく。'],
        ['出しあう仕組みが失敗するのはいつ？', '損失が全員を同時に打つとき。', '地震。'],
        ['不確実性に向き合うナイトの2つの基本の方法は？', 'まとめること（例をまとめる）と専門にすること。', 'まとめる・えらぶ。'],
        ['ナイトによると、病気の保険が生命保険よりむずかしいのはなぜ？', '例を客観的に分類できないから。', '記述。'],
        ['デフォーの批判者が文句を言った保険料は？', 'ジャマイカからロンドンまで100ポンドに40シリング。', '小さすぎる。'],
        ['出しあう仕組みに正直さが要るのはなぜ？', '危険の高い人ほど進んで入るかもしれないから。', 'だれが入るか。']]
    },
    las330u4: {
      w: ['A micromort is a one-in-a-million chance of death. Turning small risks into whole numbers lets very different activities, such as an anaesthetic, a car journey or a parachute jump, be compared on one scale.',
        'UK data give roughly one micromort for about 400 kilometres in a car. The number is a rough average over all drivers and roads, but it turns "is driving dangerous?" into "how far is one micromort?", which can be set beside other activities.',
        'Fear and headlines do not show how big a danger is. One common unit lets you compare a marathon, an operation and a commute and notice when your worry does not match the data, so you can spend your risk where it matters to you.',
        null,
        'A micromort figure is an average over a population. Your own risk depends on skill, age, health and conditions, so the numbers are ballpark figures for comparing, not exact predictions for one person.'],
      wj: ['マイクロモートは、100万分の1の死の見こみ。小さな危険を整数に直すと、麻酔・車での移動・パラシュートのように大きくちがう活動を、1つの物差しでくらべられる。',
        '英国のデータでは、車で約400キロ走るとおよそ1マイクロモート。すべての運転手と道の大まかな平均だが、「運転は危ないか？」が「1マイクロモートは何キロか？」に変わり、ほかの活動とならべられる。',
        'こわさや見出しは、危険の大きさを示さない。共通の単位が1つあれば、マラソン・手術・通勤をくらべ、心配がデータと合わないときに気づける。そうして、自分にとって大事なところに危険を使える。',
        null,
        'マイクロモートの数は、人の集まりの平均。自分の危険は、技術・年齢・健康・条件で変わる。だから数は、くらべるための目安で、1人へのぴったりの予言ではない。'],
      r: {
        3: ['Suppose you start riding a motorcycle 30 kilometres a day. Using the lecture’s rough UK figures (about 1 micromort per 10 kilometres by motorcycle, and a background of about 1 micromort a day from non-natural causes), what does this do to your daily risk?',
          'It adds about 3 micromorts a day, making your total about four times the background',
          ['It adds about 0.3 micromorts, a small fraction of the background', 'It adds about 30 micromorts, thirty times the background', 'It adds nothing, because the risk is chosen freely'],
          'Thirty kilometres at about one micromort per ten kilometres is about three micromorts. Added to the background of about one, the total is about four a day. The daily background of about one micromort comes from dividing deaths from external causes by the population and the days in a year.']
      },
      rj: {
        3: ['毎日30キロ、オートバイに乗りはじめたとする。講義の英国の大まかな数（オートバイで約10キロに1マイクロモート、事故などの外の原因による背景の危険は1日約1マイクロモート）を使うと、1日の危険はどうなる？',
          '1日に約3マイクロモート増え、合計は背景の危険のおよそ4倍になる',
          ['約0.3マイクロモート増え、背景のほんの一部', '約30マイクロモート増え、背景の30倍', '自分で選ぶ危険なので、何も増えない'],
          '30キロで、10キロに約1マイクロモートなら約3マイクロモート。背景の約1に足すと、合計は1日約4。背景の1日約1マイクロモートは、外の原因による死者数を人口と1年の日数でわって出す。']
      },
      x: [['In Natural and Political Observations (1662), why did John Graunt set down how many people had died of each of the "formidable and notorious" diseases?',
          'So that people who lived in great fear of them could compare those numbers with the total burials and better understand the hazard they were in',
          ['To prove that the plague had disappeared from London', 'To help doctors charge higher fees for rare diseases', 'To show that the bills of mortality were useless'],
          'Graunt wrote that "many persons live in great fear and apprehension of some of the more formidable and notorious diseases", so he gave the counts so that "those persons may the better understand the hazard they are in". It is the same idea as the micromort: compare fears with numbers.'],
        ['In "Small but lethal", how does David Spiegelhalter contrast acute risks, such as a scuba dive, with chronic risks, such as smoking, using a lottery with a million tickets?',
          'With an acute risk you throw the ticket away if you survive; with a chronic risk the tickets keep accumulating',
          ['Acute risks give more tickets than chronic risks', 'Chronic risks are drawn only once in a lifetime', 'Both kinds of ticket are thrown away at the end of each day'],
          'Each micromort is like a ticket in a lottery you do not want to win. After a dive or a journey you survive, you start the next day "with a clean slate". With smoking and a poor diet, the tickets are not thrown away, so the chance of "winning" keeps rising.']],
      xj: [['『死亡表の自然的および政治的観察』（1662年）で、グラントが「おそろしく名高い」病気ごとに死んだ人の数を書きとめたのはなぜ？',
          'それらをひどくおそれて暮らす人が、その数を埋葬の総数とくらべ、自分の危険をよりよく理解できるように',
          ['ペストがロンドンから消えたことを証明するため', 'めずらしい病気で医者が高い料金をとれるようにするため', '死亡表が役に立たないことを示すため'],
          'グラントは「多くの人が、より恐ろしく名高い病気をひどくおそれ心配して暮らしている」と書き、その数をあげて「その人たちが自分の危険をよりよく理解できるように」した。マイクロモートと同じ考えで、おそれを数とくらべる。'],
        ['「小さいが命にかかわる」で、デイヴィッド・スピーゲルハルターは、スキューバダイビングのような急な危険と、喫煙のような長くつづく危険を、100万枚のくじでどうくらべる？',
          '急な危険では生きのびればくじを捨てられるが、長くつづく危険ではくじがたまっていく',
          ['急な危険の方が長くつづく危険より多くのくじをもらう', '長くつづく危険のくじは一生に一度だけ引かれる', 'どちらのくじも毎日の終わりに捨てられる'],
          '1マイクロモートは、当たってほしくないくじ1枚のようなもの。もぐったり移動したりして生きのびれば、次の日は「まっさらで」始まる。喫煙や悪い食事ではくじが捨てられず、「当たる」見こみが上がりつづける。']],
      f: { tm: 'Example: "Using rough UK averages, one skydiving jump is about 8 to 10 micromorts, while driving 1,000 kilometres is about 2 or 3 (one micromort per roughly 400 kilometres). So one jump is probably more dangerous than the long drive, though not by a huge factor. I could not tell before, because both felt either thrilling or ordinary. These are averages; a tired driver at night or an untrained jumper would change them. The unit helps me ask how much risk I am spending and whether the activity is worth it to me."',
        tmj: '例：「英国の大まかな平均では、スカイダイビング1回は約8〜10マイクロモート、車で1000キロは約2〜3（約400キロで1）。だから1回のジャンプは長い運転よりたぶん危ないが、何十倍もちがうわけではない。前はわからなかった。どちらも、わくわくするか、ふつうか、としか感じなかったから。これは平均で、夜につかれた運転手や訓練の足りないジャンパーなら変わる。この単位で、どれだけの危険を使っていて、その活動にそれだけの値打ちがあるかを問える。」',
        refs: ['R. A. Howard (1980), On making life and death decisions, in R. C. Schwing and W. A. Albers (eds.), Societal Risk Assessment, Plenum, 89–113', 'M. Blastland and D. Spiegelhalter (2013), The Norm Chronicles: Stories and Numbers About Danger, Profile Books', 'D. Spiegelhalter (2012), Using speed of ageing and "microlives" to communicate the effects of lifetime habits and environment, BMJ 345, e8223'] },
      ...RD(src('J. Graunt, Natural and Political Observations … upon the Bills of Mortality (1662), Chapter II "General Observations upon the Casualties" and Chapter III "Of Particular Casualties"', 'J・グラント『死亡表の自然的および政治的観察』（1662年）第2章「死因についての一般の観察」と第3章「個々の死因について」', 'https://archive.org/details/2356015R.nlm.nih.gov', 45,
          'Find the table of "notorious diseases" and the table of casualties. Which deaths were rarer than Londoners feared? Which causes "bear a constant proportion" to all burials, and which vary ten times from year to year?',
          '「名高い病気」の表と、事故などの死因の表をさがそう。ロンドンの人がおそれたよりめずらしかった死はどれか。埋葬全体に「一定の割合をたもつ」原因はどれで、年によって10倍も変わるのはどれか。'),
        src('D. Spiegelhalter, "Small but lethal", Plus Magazine (University of Cambridge)', 'D・スピーゲルハルター「小さいが命にかかわる」（ケンブリッジ大学の Plus 誌）', 'https://plus.maths.org/content/os/issue55/features/risk/index', 8,
          'How does he get "about one micromort a day" from deaths by external causes? Why does a micromort need a unit of exposure, such as distance, event or episode?',
          '外の原因による死から「1日約1マイクロモート」をどう出しているか。マイクロモートに、距離・できごと・1回ごとのような「さらされる量」の単位が要るのはなぜか。'),
        tb('bs', '4.4', 'Poisson Distribution', '4-4-poisson-distribution', 23,
          'Deaths from rare accidents are often modelled as a Poisson count. If a town expects 2 such deaths a month, what is the chance of a month with none?',
          'めずらしい事故による死は、ポアソン分布の数としてあつかわれることが多い。ある町でそうした死が月に2件と見こまれるとき、0件の月になる見こみは？'),
        qp('bs', 4, 'pr', 'Do the practice problems on the Poisson distribution, then write one sentence on why rare events still happen somewhere every day.', 'ポアソン分布の練習問題をとき、めずらしいできごとでもどこかでは毎日起きるのはなぜかを1文で書こう。')),
      px: [['What is a micromort?', 'A one-in-a-million chance of death.', 'Howard’s unit.'],
        ['About how many micromorts a day does an average person in England and Wales face from external causes?', 'About one.', '18,000 / (54 million × 365).'],
        ['How many micromorts is a 1-in-100,000 risk?', '10.', 'Divide a million.'],
        ['Why did Graunt print the numbers dying of feared diseases?', 'So people could compare their fear with the actual hazard.', 'Fear vs numbers.'],
        ['Why does a micromort need a unit of exposure?', 'Different activities are measured per distance, per event or per episode.', 'Per what?'],
        ['How do chronic risks differ from acute ones in Spiegelhalter’s lottery image?', 'Chronic risk tickets accumulate instead of being thrown away.', 'Smoking.']],
      pxj: [['マイクロモートとは？', '100万分の1の死の見こみ。', 'ハワードの単位。'],
        ['イングランドとウェールズの平均的な人は、外の原因から1日に約何マイクロモートを負う？', '約1。', '1万8000÷（5400万×365）。'],
        ['10万分の1の危険は何マイクロモート？', '10。', '100万でわる。'],
        ['グラントがおそれられた病気の死者数を書いたのはなぜ？', '人がおそれを本当の危険とくらべられるように。', 'おそれと数。'],
        ['マイクロモートに、さらされる量の単位が要るのはなぜ？', '活動によって、距離ごと・できごとごと・1回ごとではかるから。', '何あたり？'],
        ['スピーゲルハルターのくじの図で、長くつづく危険は急な危険とどうちがう？', '長くつづく危険のくじは捨てられずにたまる。', '喫煙。']]
    },
    las330u5: {
      w: [null,
        'Many Americans avoided flying after September 11, 2001 and drove instead, and driving is far more dangerous per kilometre. Gigerenzer’s traffic data suggested roughly 1,500 extra road deaths in the following year, about half as many as died in the attacks.',
        'Avoiding one risk always means taking another. Asking what you will do instead, and whether that is safer, brings the hidden alternative into view, which fear alone tends to hide.',
        'Risks we choose and know well, such as driving, smoking or overeating, feel controllable and ordinary, so they seem smaller than their death tolls. Dread and novelty make other risks feel larger than they are.',
        null],
      wj: [null,
        '2001年9月11日のあと、多くのアメリカ人が飛行機をさけて車で移動した。車は1キロあたりずっと危ない。ギゲレンツァーの交通データは、次の1年で道路の死者が約1500人多かったことを示した。テロで亡くなった人の約半分にあたる。',
        '1つの危険をさけることは、いつも別の危険をとることになる。「代わりに何をするか、それはもっと安全か」と問うと、こわさがかくしがちな、見えないもう1つの道が見えてくる。',
        '運転・喫煙・食べすぎのように、自分で選びよく知っている危険は、思いどおりにでき、ありふれていると感じるので、死者の数より小さく見える。おそろしさと新しさは、ほかの危険を実際より大きく感じさせる。',
        null],
      r: {
        0: ['A city survey finds that residents rate a new chemical plant, whose emissions are invisible and whose effects might appear years later, as far more dangerous than cycling on busy roads, although cycling kills more people in that city each year. Which pair of Slovic’s factors best explains the gap?',
          'Dread and the unknown: the plant feels uncontrollable, new and delayed',
          ['Price and convenience: the plant costs more than a bicycle', 'Age and height: older residents are shorter', 'Expected deaths: residents counted the deaths carefully'],
          'Slovic found two main factors in ordinary people’s risk judgments. Dread covers risks that feel uncontrollable, catastrophic and involuntary; the unknown covers risks that are new, invisible or delayed. The plant scores high on both, cycling on neither, so the plant feels worse than the death counts suggest.'],
        4: ['A national safety agency must rank three hazards to decide where to spend its budget. Which method matches how the experts in Slovic’s studies mostly ranked risks?',
          'Rank the hazards by the expected number of deaths each causes',
          ['Rank them by how much dread the public feels', 'Rank them by how new each hazard is', 'Rank them by how often each appears in the news'],
          'Slovic found that experts’ rankings followed expected annual deaths, while lay rankings also reflected dread and the unknown. Neither view is simply right: deaths matter most for saving lives, but dread can reflect real values such as fairness, control and the scale of disaster.']
      },
      rj: {
        0: ['ある市の調べで、住民は、排出が目に見えず影響が何年もあとに出るかもしれない新しい化学工場を、交通の多い道での自転車より、ずっと危ないと評価した。その市では自転車の方が毎年多くの人が亡くなっているのに。この差をいちばんよく説明するスロヴィックの2つの因子は？',
          'おそろしさと未知。工場は思いどおりにならず、新しく、影響がおくれて出ると感じられる',
          ['値段と便利さ。工場は自転車より高い', '年齢と身長。年上の住民の方が背が低い', '死者数の期待値。住民は死者を注意深く数えた'],
          'スロヴィックは、ふつうの人の危険の判断に2つの主な因子を見つけた。おそろしさは、思いどおりにならず、大災害になり、自分で選べない危険。未知は、新しく、目に見えず、おくれて出る危険。工場は両方が高く、自転車はどちらも低いので、工場の方が死者数より悪く感じられる。'],
        4: ['国の安全の役所が、予算をどこに使うかを決めるため、3つの危険に順位をつけなければならない。スロヴィックの研究の専門家たちの主な順位のつけ方に合うのは？',
          'それぞれの危険が生む死者数の期待値で順位をつける',
          ['人々が感じるおそろしさで順位をつける', 'それぞれの危険がどれだけ新しいかで順位をつける', 'ニュースに出る回数で順位をつける'],
          'スロヴィックは、専門家の順位は1年の死者数の期待値にしたがい、ふつうの人の順位にはおそろしさと未知も入ると見つけた。どちらかが単純に正しいわけではない。命を救うには死者数がいちばん大事だが、おそろしさは、公平さ・自分で決められること・災害の大きさのような本当の価値を映すこともある。']
      },
      x: [['According to Ayton, Murray and Hampton (2019), what happened in London after the bomb attacks on public transport of 7 July 2005?',
          'Underground travel fell, cycling rose, and there were about 214 extra bicyclist road casualties (a 15.4% increase) over the next six months',
          ['Car accidents rose by about 1,500 over the next year', 'Cycling fell because people stayed at home', 'Travel patterns did not change at all'],
          'The authors found reduced Underground travel and more cycling, and estimated 214 additional bicyclist casualties in six months. They found no detectable rise in car accidents. Fear moved people into a riskier mode of travel, but the mode depended on what the city made available.'],
        ['In the same paper, what happened in Spain after the Madrid train bombings of 11 March 2004?',
          'People avoided the trains, but there was no increase in car travel or in fatal road accidents',
          ['Road deaths rose by about 1,500, as in the United States', 'Air travel stopped completely for a year', 'Bicycle casualties doubled in Madrid'],
          'Spaniards, like Americans, avoided the attacked mode of travel, but they did not switch to driving in a way that raised road deaths. The authors conclude that understanding the secondary effects of terrorism requires looking at the "environmental variables" that let fear turn into dangerous behaviour.']],
      xj: [['エイトン、マレー、ハンプトン（2019年）によると、2005年7月7日のロンドンの公共交通への爆弾テロのあと、何が起きた？',
          '地下鉄の利用がへり、自転車がふえ、次の6か月で自転車の道路での死傷者が約214人多かった（15.4%増）',
          ['次の1年で車の事故が約1500件ふえた', '人々が家にいたので自転車がへった', '移動のしかたはまったく変わらなかった'],
          '著者たちは、地下鉄の利用がへって自転車がふえたことを見つけ、6か月で自転車の死傷者が214人多いと見つもった。車の事故の増加は見つからなかった。おそれが人をより危ない移動に動かしたが、どの移動になるかは、その町に何があるかで決まった。'],
        ['同じ論文で、2004年3月11日のマドリードの列車爆破のあと、スペインでは何が起きた？',
          '人々は列車をさけたが、車の移動も道路の死亡事故もふえなかった',
          ['アメリカと同じく、道路の死者が約1500人ふえた', '飛行機の利用が1年間完全に止まった', 'マドリードで自転車の死傷者が2倍になった'],
          'スペインの人々も、アメリカの人々と同じく、ねらわれた乗り物をさけた。しかし道路の死者をふやすような車への乗りかえはしなかった。著者たちは、テロの二次的な影響を理解するには、おそれを危ない行動に変える「環境の条件」を見る必要があると結論する。']],
      f: { tm: 'Example: "Flying felt dangerous after September 11, so many people drove instead. But driving long distances is much more dangerous per kilometre than flying, and Gigerenzer estimated roughly 1,500 extra road deaths in the following year. The fear was understandable: the attacks were catastrophic, uncontrollable and shown again and again on television, which is exactly Slovic’s dread. London in 2005 is a useful comparison: people switched to bicycles and cycling casualties rose. My question for a frightening choice is: what will I do instead, and is it really safer?"',
        tmj: '例：「9月11日のあと飛行機がこわく感じられ、多くの人が代わりに車で移動した。しかし長い距離の運転は、1キロあたり飛行機よりずっと危ない。ギゲレンツァーは次の1年で道路の死者が約1500人多かったと見つもった。おそれはわかる。テロは大災害で、思いどおりにならず、テレビで何度も流された。まさにスロヴィックのおそろしさ。2005年のロンドンはよい比較になる。人々は自転車に乗りかえ、自転車の死傷者がふえた。こわい選択のときの自分の問いは、『代わりに何をするか、それは本当にもっと安全か』。」',
        refs: ['P. Slovic (1987), Perception of risk, Science 236(4799), 280–285', 'G. Gigerenzer (2004), Dread risk, September 11, and fatal traffic accidents, Psychological Science 15(4), 286–287', 'W. Gaissmaier and G. Gigerenzer (2012), 9/11, Act II: A fine-grained analysis of regional variations in traffic fatalities in the aftermath of the terrorist attacks, Psychological Science 23(12), 1449–1454'] },
      ...RD(src('P. Ayton, S. Murray and J. A. Hampton (2019), "Terrorism, dread risk and bicycle accidents", Judgment and Decision Making 14(3), 280–287 (to the references)', 'P・エイトン、S・マレー、J・A・ハンプトン「テロ、恐ろしいリスク、自転車の事故」（2019年、Judgment and Decision Making 14巻3号。参考文献の前まで）', 'https://journal.sjdm.org/18/181012/jdm181012.pdf', 45,
          'How did Su and colleagues and then Gaissmaier and Gigerenzer test the American "dread risk" claim? What did the authors find in London, and why do they think Madrid and London differed from the United States?',
          'スーたち、そしてガイスマイヤーとギゲレンツァーは、アメリカの「おそろしいリスク」の主張をどうためしたか。著者たちはロンドンで何を見つけ、マドリードとロンドンがアメリカとちがったのはなぜだと考えるか。'),
        tb('bn', '13.3', 'What Is the Contribution of Brain Structures in Emotional States?', '13-3-what-is-the-contribution-of-brain-structures-in-emotional-states', 39,
          'What does the amygdala do in fear? Use the section to explain why a vivid, sudden catastrophe can grab attention more than a slow, familiar danger.',
          'おそれのとき、扁桃体は何をするか。この節を使って、あざやかで突然の大災害が、ゆっくりした身近な危険より注意を引くのはなぜかを説明しよう。'),
        qp('bn', 13, 'mc', 'Answer the multiple-choice questions on emotion, then write one sentence linking a question to dread risk.', '感情についての選択問題に答え、そのうち1問をおそろしいリスクに結びつける文を1つ書こう。')),
      px: [['Name Slovic’s two main factors in lay risk judgments.', 'Dread and the unknown.', 'Feeling and novelty.'],
        ['How did experts mostly rank risks?', 'By expected deaths.', 'Counting.'],
        ['What happened on US roads after September 11?', 'Roughly 1,500 extra deaths in a year from extra driving.', 'Gigerenzer.'],
        ['What happened to cycling casualties in London after July 2005?', 'About 214 extra in six months (15.4%).', 'Ayton et al.'],
        ['Why did Madrid show no extra road deaths?', 'People avoided trains but did not switch to driving.', 'Environment.'],
        ['What question does the lecture recommend when fear drives a choice?', 'What will I do instead, and is it safer?', 'The other road.']],
      pxj: [['ふつうの人の危険の判断で、スロヴィックの2つの主な因子は？', 'おそろしさと未知。', '気持ちと新しさ。'],
        ['専門家はおもにどう順位をつけた？', '死者数の期待値で。', '数える。'],
        ['9月11日のあと、アメリカの道路で何が起きた？', 'ふえた運転で、1年に約1500人多く亡くなった。', 'ギゲレンツァー。'],
        ['2005年7月のあと、ロンドンの自転車の死傷者はどうなった？', '6か月で約214人多かった（15.4%）。', 'エイトンたち。'],
        ['マドリードで道路の死者がふえなかったのはなぜ？', '列車はさけたが、車に乗りかえなかったから。', '環境。'],
        ['おそれが選択を動かすとき、講義が勧める問いは？', '代わりに何をするか、それはもっと安全か。', 'もう1つの道。']]
    },
    las330u6: {
      w: ['The forecast means that on days with conditions like tomorrow’s, it rains on about 3 out of 10. The 30 percent belongs to a class of similar days, not to the hours of tomorrow or to the share of the region.',
        'One forecast cannot be right or wrong in percentage terms, since it either rains or not. Over many forecasts, though, you can check whether it rained on about 30 percent of the days labelled 30 percent: that is calibration.',
        'Weather forecasters make a forecast every day and find out within hours or a day whether it rained. That fast, clear feedback lets them correct their sense of what 30 percent means, which experts in slower fields rarely get.',
        null,
        'A 30 percent forecast says it will not rain on most such days, but it will on some. Rain on one of them is what the forecast allowed for; only if it rains on far more than 30 percent of such days is the forecaster poorly calibrated.'],
      wj: ['この予報は、明日のような条件の日には、10日のうち約3日雨がふるという意味。30%は似た日の集まりについての数で、明日の時間の割合や地域の広さの割合ではない。',
        '1回の予報は、雨がふるかふらないかなので、%としては当たりも外れもない。しかし多くの予報では、「30%」とした日のうち約30%で雨がふったかを確かめられる。これが較正（キャリブレーション）。',
        '天気予報の人は毎日予報し、数時間から1日で雨がふったかがわかる。その速くはっきりした答え合わせで、30%が何を意味するかの感覚を直せる。答えの出るのがおそい分野の専門家には、めったにないこと。',
        null,
        '30%の予報は、そうした日の多くでは雨がふらないが、いくらかではふると言っている。そのうち1日にふるのは予報の想定のうち。そうした日の30%よりずっと多く雨がふるときだけ、予報する人の較正が悪いと言える。'],
      r: {
        3: ['A forecaster in Tokyo says the precipitation probability for this afternoon is 40 percent. Which reading matches the definition used by the Japan Meteorological Agency?',
          'Over many afternoons given this forecast, about 4 in 10 have at least 1 millimetre of rain in the area',
          ['It will rain for 40 percent of the afternoon', 'Rain will fall on 40 percent of the area', 'Four out of ten forecasters expect rain'],
          'The Japan Meteorological Agency defines precipitation probability as the chance of at least 1 millimetre of rain in a given area and time period. The US National Weather Service uses a similar idea: at least 0.01 inch at the forecast point. Neither means a share of time or area.']
      },
      rj: {
        3: ['東京の予報士が、今日の午後の降水確率は40%だと言う。気象庁が使う定義に合う読み方は？',
          'この予報が出た多くの午後のうち、約10回に4回は、その地域で1ミリ以上の雨がふる',
          ['午後の40%の時間、雨がふる', '地域の40%に雨がふる', '予報士10人のうち4人が雨を予想している'],
          '気象庁は降水確率を、決まった地域と時間に1ミリ以上の雨がふる見こみと定める。米国気象局も、予報地点で0.01インチ以上という似た考えを使う。どちらも、時間や広さの割合ではない。']
      },
      x: [['In The Logic of Chance (chapter IX), what difficulty does John Venn raise with John Smith, a consumptive Englishman deciding whether to go to Madeira?',
          'He belongs to several classes, Englishmen and consumptive people, whose statistics point in opposite directions, so it is unclear which series to use',
          ['Madeira kept no statistics on visitors at all', 'Consumptive people never travelled in Venn’s time', 'Every class gives the same answer, so the choice is easy'],
          'Venn imagines that most Englishmen are harmed by living in Madeira while most consumptive people are helped. Both tables apply to Smith and pull opposite ways. In practice, Venn says, we would choose the class closest to the cause, the state of his lungs, but the example shows that a probability for one person depends on the class you put him in.'],
        ['In chapter VI of The Logic of Chance, why does Venn say that a half-belief that a tossed penny will show heads must be "wrong" in any single toss?',
          'Heads either comes or not: if it does, we expected it too little; if not, too much, so partial belief can be justified only over a long series',
          ['Pennies are always biased towards tails', 'Belief should always be total or nothing', 'Venn thought coins could land on their edge'],
          'Venn notes there is "no third alternative" in a single toss, so a half-belief can never match the outcome. What it can match is the proportion of heads in a long run of tosses. The same is true of a 30 percent rain forecast: it is checked across many days, not one.']],
      xj: [['『偶然の論理』第9章で、マデイラ島に行くか迷っている肺病のイギリス人ジョン・スミスについて、ジョン・ヴェンはどんなむずかしさを挙げる？',
          '彼はイギリス人と肺病の人という複数の集まりに入り、その統計が反対の方向を指すので、どの系列を使えばよいかがはっきりしない',
          ['マデイラ島には旅行者の統計がまったくなかった', 'ヴェンの時代、肺病の人は旅をしなかった', 'どの集まりも同じ答えなので、選ぶのはかんたん'],
          'ヴェンは、イギリス人の多くはマデイラに住むと害を受けるが、肺病の人の多くは助けられると考えてみる。両方の表がスミスにあてはまり、反対に引っぱる。現実には、原因に近い集まり、肺の状態を選ぶだろうとヴェンは言うが、この例は、1人の確率がその人をどの集まりに入れるかで決まることを示す。'],
        ['『偶然の論理』第6章で、ヴェンが、投げた1円玉が表になると半分信じることは、1回ごとには必ず「まちがい」だと言うのはなぜ？',
          '表は出るか出ないかなので、出れば期待が少なすぎ、出なければ多すぎた。部分的な信念は長い系列でしか正当化できないから',
          ['硬貨はいつも裏に偏っているから', '信念はいつも全部か無かであるべきだから', 'ヴェンは硬貨がふちで立つと考えたから'],
          'ヴェンは、1回の投げには「3つめの道はない」と言う。だから半分の信念は結果と決して合わない。合わせられるのは、長く投げたときの表の割合。30%の雨の予報も同じで、1日ではなく多くの日で確かめる。']],
      f: { tm: 'Example: "The intended meaning is that on days like tomorrow, it rains on about 3 out of 10. It does not mean rain for 30 percent of the time or over 30 percent of the area, and it is not a vote of forecasters. In Japan it is the chance of at least 1 millimetre of rain in the area. The forecast cannot be judged on one day, as Venn showed with a single coin toss; it is judged across many days. So the right answer is the one with a clear reference class, and the habit to keep is to ask: 30 percent of what?"',
        tmj: '例：「意図された意味は、明日のような日には10日のうち約3日雨がふるということ。30%の時間ふるとか、地域の30%でふるという意味ではなく、予報士の投票でもない。日本では、その地域に1ミリ以上の雨がふる見こみ。ヴェンが1回のコイン投げで示したように、予報は1日では判断できず、多くの日で判断する。だから正しいのは、はっきりした比べる集まりのある答え。もちつづける習慣は『何の30%か』と問うこと。」',
        refs: ['G. Gigerenzer, R. Hertwig, E. van den Broek, B. Fasolo and K. V. Katsikopoulos (2005), "A 30% chance of rain tomorrow": How does the public understand probabilistic weather forecasts?, Risk Analysis 25(3), 623–629', 'G. W. Brier (1950), Verification of forecasts expressed in terms of probability, Monthly Weather Review 78(1), 1–3', 'A. H. Murphy and R. L. Winkler (1984), Probability forecasting in meteorology, Journal of the American Statistical Association 79(387), 489–500'] },
      ...RD(src('US National Weather Service (Peachtree City office), "Probability of Precipitation"', '米国気象局（ピーチツリーシティ予報所）「降水確率」', 'https://www.weather.gov/ffc/pop', 3,
          'What exactly does "40 percent" mean in the sample forecast? Which two common misreadings does the page name?',
          '見本の予報の「40%」は正確には何を意味するか。ページはどんな2つのよくある読みちがいを挙げているか。'),
        src(VNR + ', Chapter VI "Measurement of Belief", §§19–28', VNJ + '第6章「信念の測り方」19〜28節', VN, 33,
          'Why does Venn say partial belief in a single event cannot be checked by that event? How does he extend the justification to "cases which cannot be repeated"?',
          '1回のできごとへの部分的な信念は、そのできごとでは確かめられないとヴェンが言うのはなぜか。「くりかえせない場合」に、正当化をどう広げるか。'),
        src(VNR + ', Chapter IX "Induction", §§12–29 (referring an individual to a class; the life-insurance example)', VNJ + '第9章「帰納」12〜29節（1人をどの集まりに入れるか。生命保険の例）', VN, 47,
          'Follow the John Smith example. What is the "mild form" of the difficulty and what is the "serious form"? What does Venn say an insurance office does about it?',
          'ジョン・スミスの例をたどろう。このむずかしさの「おだやかな形」と「重い形」は何か。保険の会社はこれにどう対処するとヴェンは言うか。'),
        tb('cm', '7.8', 'The Addition Rule for Probability', '7-8-the-addition-rule-for-probability', 23,
          'If the chance of rain is 30 percent in the morning and 40 percent in the afternoon, why can you not simply add them for "rain at some time today"? What else do you need to know?',
          '午前の雨が30%、午後が40%のとき、「今日のどこかで雨」を出すのに単純に足せないのはなぜか。ほかに何を知る必要があるか。'),
        qp('cm', 7, 'cr', 'Do the chapter review on probability, then mark which answers depend on choosing the right reference class.', '確率の章のまとめの問題をとき、正しい比べる集まりを選ぶことにかかっている答えにしるしをつけよう。')),
      px: [['What does "30% chance of rain" mean in the intended sense?', 'On days like this, it rains on about 3 in 10.', 'Days, not hours.'],
        ['How does the US National Weather Service define PoP?', 'The chance of at least 0.01 inch of rain at the forecast point.', 'A point.'],
        ['How do you judge a probability forecaster?', 'By calibration across many forecasts.', 'Many days.'],
        ['Why are weather forecasters well calibrated?', 'Many forecasts with fast, clear feedback.', 'Feedback.'],
        ['What is the reference-class problem in Venn’s John Smith example?', 'He belongs to classes with conflicting statistics.', 'Englishman or consumptive?'],
        ['Why can a single coin toss not justify a half-belief?', 'The result is all or nothing; only a long series can match a proportion.', 'No third alternative.']],
      pxj: [['意図された意味で「降水確率30%」とは？', 'こうした日には、10日に約3日雨がふる。', '時間でなく日。'],
        ['米国気象局は降水確率をどう定める？', '予報地点で0.01インチ以上の雨がふる見こみ。', '地点。'],
        ['確率の予報をする人をどう評価する？', '多くの予報での較正で。', '多くの日。'],
        ['天気予報の人の較正がよいのはなぜ？', '多くの予報と、速くはっきりした答え合わせ。', '答え合わせ。'],
        ['ヴェンのジョン・スミスの例で、比べる集まりの問題とは？', '統計が食いちがう複数の集まりに入ること。', 'イギリス人か肺病か。'],
        ['1回のコイン投げで半分の信念を正当化できないのはなぜ？', '結果は全部か無かで、割合に合うのは長い系列だけだから。', '3つめの道はない。']]
    },
    las330u7: {
      w: ['Each layer of defence, such as rules, training, equipment, supervision or emergency response, has weaknesses that open and close over time. Usually the next layer blocks what one layer misses. An accident happens when holes in several layers line up at the same moment and a hazard passes straight through.',
        'Latent conditions are weaknesses built in earlier, by designers, managers or regulators, that lie quiet until an everyday mistake meets them. Because they are hidden and far from the accident, blaming only the last person leaves them in place to set the next trap.',
        'The Sewol had been modified to add cabins, carried far more cargo than allowed with less ballast, was not stopped by inspections, and its passengers were told to stay put while the rescue was slow and confused. No single hole explains the 304 deaths; many layers failed together.',
        null,
        'Aviation added layers, such as checklists and the open, non-punitive reporting of near-misses, so that holes are found and closed before they line up. The model is not only a way to explain disasters; it shows where to add defences.'],
      wj: ['決まり・訓練・設備・監督・緊急時の対応といった守りの層には、時とともに開いたり閉じたりする弱点がある。ふつうは1つの層がのがしたものを次の層が止める。いくつもの層の穴が同時にならび、危険がまっすぐ通りぬけたとき、事故が起きる。',
        '潜在的な条件とは、設計者・管理者・規制する人がまえもってつくりこんだ弱点で、日常のまちがいと出会うまでだまってひそんでいる。かくれていて事故から遠いので、最後の人だけを責めると、それが残って次のわなをしかける。',
        'セウォル号は客室をふやす改造をされ、許されたよりずっと多くの荷を、少ないバラスト水で積み、検査でも止められなかった。乗客はその場にいるよう言われ、救助はおそく混乱した。304人の死を1つの穴では説明できない。多くの層がいっしょに失敗した。',
        null,
        '航空は、チェックリストや、罰しないで「ヒヤリハット」を報告する仕組みのような層を足し、穴がならぶ前に見つけてふさぐようにした。このモデルは災害を説明するだけでなく、どこに守りを足すかを示す。'],
      r: {
        3: ['A nurse gives a patient the wrong dose. Two drug packages look almost identical, the pharmacy changed suppliers without telling the ward, and the ward was short of staff that night. In Reason’s terms, which of these is the active failure?',
          'The nurse giving the wrong dose',
          ['The two packages that look almost identical', 'The change of supplier without warning', 'The shortage of staff that night'],
          'An active failure is the unsafe act of a person at the front line, whose effect is felt at once. The look-alike packaging, the unannounced change and the staffing are latent conditions set up earlier by others. Fixing only the nurse would leave all three holes open.']
      },
      rj: {
        3: ['看護師が患者にまちがった量の薬をあたえた。2つの薬の包みはほとんど同じに見え、薬局は病棟に知らせずに仕入れ先を変え、その夜の病棟は人手が足りなかった。リーズンのことばで、このうち「目に見える失敗」はどれ？',
          '看護師がまちがった量をあたえたこと',
          ['ほとんど同じに見える2つの包み', '知らせのない仕入れ先の変更', 'その夜の人手不足'],
          '目に見える失敗とは、現場の人の危ない行為で、その結果はすぐにあらわれる。そっくりな包み、知らせのない変更、人の配置は、ほかの人がまえもってつくった潜在的な条件。看護師だけを直しても、3つの穴はあいたまま。']
      },
      x: [['According to the President’s Commission on the Accident at Three Mile Island (1979), what had a senior engineer of Babcock & Wilcox warned about 13 months before the accident?',
          'That in an earlier, similar incident operators had mistakenly turned off the emergency cooling system, and that clear instructions must be passed on to operators; no new instructions resulted',
          ['That the plant’s control room was too small for visitors', 'That the reactor should be shut down permanently at once', 'That the local population should be evacuated in advance'],
          'The Commission uses this memorandum to show a lack of "closure": safety issues were raised and studied but not carried through, and the lessons did not reach the operators who needed them. It is a latent condition in Reason’s sense, a hole that waited for the accident.'],
        ['Why did the Kemeny Commission say that calling the accident "operator error" did not speak to its fundamental causes?',
          'The operators’ confusion came from deficient training, confusing procedures, lessons from earlier incidents that were never passed on and a control room poorly designed for emergencies',
          ['The operators were not present when the accident began', 'The Commission found that no mistakes at all were made', 'The accident was caused only by an earthquake'],
          'The Commission agreed that keeping the emergency cooling on would have limited the accident, but it traced the mistakes to training, procedures, the failure to learn from earlier incidents and the control room. It also criticised a "mindset" that nuclear power was already safe enough.']],
      xj: [['スリーマイル島事故についての大統領委員会（1979年）によると、事故の13か月前に、バブコック・アンド・ウィルコックス社の上級技術者は何を警告していた？',
          '前の似たできごとで運転員がまちがって緊急の冷却を止めたこと、そして運転員にはっきりした指示を伝えなければならないこと。新しい指示は出なかった',
          ['制御室が見学者にはせますぎること', '原子炉をすぐに永久に止めるべきこと', '地元の人を前もって避難させるべきこと'],
          '委員会はこのメモで「しめくくり」の欠如を示す。安全の問題が出されて調べられても最後までやりとげられず、教訓がそれを必要とする運転員にとどかなかった。リーズンのいう潜在的な条件で、事故を待っていた穴。'],
        ['ケメニー委員会が、事故を「運転員のまちがい」と呼ぶだけでは根本の原因に答えていないと言ったのはなぜ？',
          '運転員の混乱は、不十分な訓練、わかりにくい手順、前のできごとの教訓が伝えられなかったこと、緊急時に向かない制御室から生まれたから',
          ['事故が始まったとき運転員はいなかったから', '委員会はまちがいが1つもなかったと見つけたから', '事故は地震だけで起きたから'],
          '委員会は、緊急の冷却を止めなければ事故は小さくすんだと認めたが、まちがいの元を、訓練・手順・前のできごとから学ばなかったこと・制御室にたどった。原子力はもう十分安全だという「思いこみ」も批判した。']],
      f: { tm: 'Example: "A big accident usually needs several small failures at once. At Three Mile Island a valve stuck open, the control panel did not show it clearly, operators trained for normal running turned off emergency cooling, and a warning written 13 months earlier had never reached them. Each failure alone would have been caught by another layer; together they lined up. That is Reason’s Swiss cheese model. So after an accident I would ask not only who made the last mistake, but which hidden conditions, such as training, design and the way warnings travel, set the trap."',
        tmj: '例：「大きな事故には、ふつう小さな失敗がいくつも同時に要る。スリーマイル島では、弁が開いたまま動かず、制御盤はそれをはっきり示さず、ふだんの運転に向けて訓練された運転員は緊急の冷却を止め、13か月前に書かれた警告はとどいていなかった。1つだけなら別の層がつかまえたはずの失敗が、いっしょにならんだ。これがリーズンのスイスチーズ・モデル。だから事故のあとは、だれが最後にまちがえたかだけでなく、訓練・設計・警告の伝わり方のような、どのかくれた条件がわなをしかけたかを問う。」',
        refs: ['J. Reason (1990), Human Error, Cambridge University Press', 'J. Reason (2000), Human error: models and management, BMJ 320(7237), 768–770', 'C. Perrow (1984), Normal Accidents: Living with High-Risk Technologies, Basic Books'] },
      ...RD(src('Report of the President’s Commission on the Accident at Three Mile Island, The Need for Change: The Legacy of TMI (1979), "Overview" (pp. 7–25)', 'スリーマイル島事故についての大統領委員会の報告『変わる必要：TMIののこしたもの』（1979年）の「概観」（7〜25ページ）', 'https://archive.org/details/needforchangeleg00unitrich', 71,
          'List every layer that failed: equipment, training, procedures, the control room, the utility, the regulator. Which were "people-related"? What does the Commission mean by "mindset"?',
          '失敗したすべての層を書き出そう。設備・訓練・手順・制御室・電力会社・規制する役所。どれが「人にかかわる」問題か。委員会のいう「思いこみ」とは何か。'),
        src('The Need for Change (1979), "Commission Findings", A "Assessment of Significant Events" (pp. 27–33)', '『変わる必要』（1979年）の「委員会の所見」A「重要なできごとの評価」（27〜33ページ）', 'https://archive.org/details/needforchangeleg00unitrich', 18,
          'Put the significant events in order. At which points could one working layer have stopped the accident?',
          '重要なできごとを順にならべよう。どこで1つの層がはたらいていれば、事故を止められたか。'),
        tb('nu', '15.3', 'Quality Improvement in Nursing', '15-3-quality-improvement-in-nursing', 19,
          'How do hospitals investigate sentinel events and find root causes? Which steps look for latent conditions rather than someone to blame?',
          '病院は重大なできごとをどう調べ、根本の原因をさがすか。どの手順が、責める人ではなく潜在的な条件をさがしているか。'),
        qp('nu', 15, 'rq', 'Answer the review questions, then describe one near-miss from school, work or home and the layers that stopped it.', '章末の問いに答え、学校・職場・家での「ヒヤリハット」を1つと、それを止めた層を書こう。')),
      px: [['When does an accident happen in the Swiss cheese model?', 'When holes in several layers line up.', 'Slices.'],
        ['What is a latent condition?', 'A hidden weakness built in earlier by design, management or regulation.', 'Hidden.'],
        ['What is an active failure?', 'An unsafe act at the front line with immediate effect.', 'Last person.'],
        ['What warning reached no operators before Three Mile Island?', 'A B&W engineer’s memo, 13 months earlier, about turning off emergency cooling.', 'Lack of closure.'],
        ['What did the Kemeny Commission call the most serious mindset?', 'Believing nuclear power was already sufficiently safe.', 'Mindset.'],
        ['How has aviation used the model?', 'By adding layers such as checklists and open near-miss reporting.', 'More slices.']],
      pxj: [['スイスチーズ・モデルで、事故はいつ起きる？', 'いくつもの層の穴がならんだとき。', '切り身。'],
        ['潜在的な条件とは？', '設計・管理・規制がまえもってつくりこんだ、かくれた弱点。', 'かくれる。'],
        ['目に見える失敗とは？', '現場での危ない行為で、すぐに結果が出るもの。', '最後の人。'],
        ['スリーマイル島の前、運転員にとどかなかった警告は？', 'B&Wの技術者の13か月前のメモ。緊急の冷却を止めることについて。', 'しめくくりの欠如。'],
        ['ケメニー委員会がいちばん重いと言った思いこみは？', '原子力はもう十分安全だと信じること。', '思いこみ。'],
        ['航空はこのモデルをどう使った？', 'チェックリストや開かれたヒヤリハット報告のような層を足した。', '切り身をふやす。']]
    },
    las330u8: {
      w: [null,
        'When Onagawa was planned, an executive of Tohoku Electric, Yanosuke Hirai, insisted on a high site because of historical tsunami records, although others thought it excessive. The plant stood about 14.8 metres above the sea, and the 2011 tsunami there was about 13 metres.',
        'Perrow argued that in systems that are complex and tightly coupled, small failures can interact in ways no designer foresaw and spread too fast to stop. Such accidents are "normal" in the sense that the system’s structure makes them, sooner or later, to be expected.',
        null,
        'Onagawa came through the earthquake and tsunami and shut down safely. Because the plant was undamaged and on high ground, hundreds of local residents whose homes had been destroyed sheltered inside it for months.'],
      wj: [null,
        '女川の計画のとき、東北電力の平井弥之助は、昔の津波の記録を理由に、高い敷地を強く求めた。ほかの人はやりすぎだと考えた。発電所は海から約14.8メートルの高さにあり、2011年の津波はそこで約13メートルだった。',
        'ペローは、複雑でかたくつながった仕組みでは、小さな失敗が、設計者のだれも予想しない形でからみあい、止められないほど速く広がると論じた。そうした事故は、仕組みのつくりそのものが、いつかは起こすという意味で「ふつう」である。',
        null,
        '女川は地震と津波を乗りこえ、安全に止まった。発電所はこわれず高い場所にあったので、家を失った地元の人数百人が、何か月もその中に身を寄せた。'],
      r: {
        0: ['A coastal factory’s flood wall was designed for the largest flood in 60 years of local records. Geologists then find sand layers far inland showing a much larger flood about 1,100 years ago. Which lesson from Fukushima Daiichi best applies?',
          'Take the old evidence seriously and prepare for the rare, high-consequence flood, not only for the recorded range',
          ['Ignore it, because 1,100 years ago is too long to matter', 'Lower the wall, because the recorded floods were small', 'Wait until a large flood happens before deciding'],
          'Fukushima Daiichi’s tsunami defences were designed for about 5.7 metres, while deposits from the Jogan tsunami of 869 showed that far larger waves had flooded inland on the same coast. A short instrumental record can miss the rare events that matter most when the consequence is catastrophic.'],
        3: ['Suppose engineers at a new seaside plant say: "In a century of tide-gauge records the highest tsunami here was 3 metres, so a 5-metre wall is plenty." Which point from this lecture best challenges them?',
          'Deposits from the Jogan tsunami of 869 showed floods far inland on the same coast, far beyond any modern record',
          ['Tsunamis never strike the same coast twice', 'Tide gauges always exaggerate wave heights', 'Perrow showed that sea walls never work'],
          'Geologists had found that the Jogan tsunami flooded far inland in the very region of Fukushima. A century of gauges is a short sample from a fat-tailed hazard. When Onagawa was planned, its designers also looked at the Jogan and Keicho tsunamis, whose heights were unknown, and chose a large margin.']
      },
      rj: {
        0: ['海ぞいの工場の洪水の壁は、地元の60年の記録でいちばん大きい洪水に合わせてつくられた。その後、地質学者が、約1100年前にずっと大きな洪水があったことを示す砂の層を内陸で見つけた。福島第一から学ぶいちばん合う教訓は？',
          '古い証拠を真剣に受けとめ、記録の範囲だけでなく、めったにないが重大な洪水に備える',
          ['1100年前は昔すぎるので無視する', '記録の洪水は小さかったので壁を低くする', '大きな洪水が起きてから決める'],
          '福島第一の津波への備えは約5.7メートル向けだったが、869年の貞観津波の堆積物は、同じ海岸でずっと大きな波が内陸まで来たことを示していた。短い計器の記録は、結果が大災害になるときにいちばん大事な、めったにないできごとを見のがすことがある。'],
        3: ['新しい海ぞいの発電所の技術者が「100年の潮位計の記録で、ここの最大の津波は3メートルだった。だから5メートルの壁で十分」と言うとする。この講義のどの点が、いちばんよく反論になる？',
          '869年の貞観津波の堆積物は、同じ海岸で、今のどの記録もこえて内陸まで水が来たことを示していた',
          ['津波は同じ海岸を二度おそわない', '潮位計はいつも波の高さを大げさに示す', 'ペローは防潮堤が決して役に立たないと示した'],
          '地質学者は、貞観津波が福島のまさにその地域で内陸深くまで来たことを見つけていた。100年の潮位計は、尾の太い危険からの短い見本にすぎない。女川の計画では、高さのわからない貞観と慶長の津波も考え、大きなゆとりをとった。']
      },
      x: [['What did the National Diet of Japan’s Fukushima Nuclear Accident Independent Investigation Commission (2012) conclude about whether the accident was a natural disaster?',
          'It was "a profoundly manmade disaster" that could and should have been foreseen and prevented, and its effects mitigated by a better response',
          ['It was purely a natural disaster that no one could have foreseen', 'It was caused by a single operator’s mistake on the day', 'It was caused by sabotage from outside Japan'],
          'The chairman wrote that the accident "cannot be regarded as a natural disaster", and the Commission found that its direct causes were all foreseeable before 11 March 2011. It blamed collusion between the government, the regulators and the operator, and a "mindset" of obedience and reluctance to question authority.'],
        ['According to the IAEA mission to Onagawa (2012), what tsunami height had been estimated when Onagawa Unit 1 was planned, and what site level was chosen?',
          'About 3 metres was estimated from past records, but the site was set at 14.8 metres, with a margin for old tsunamis such as Jogan (869) and Keicho (1611)',
          ['About 14 metres was estimated and the site was set at 15 metres exactly', 'No estimate was made and the site was set at sea level', 'About 13 metres was estimated and the site was set at 13 metres'],
          'The report says the estimated tsunami height for Unit 1 was "around only 3m", yet the company planned a ground level of 14.8 metres "including the margin". After the earthquake the land sank about 1 metre, leaving about 13.8 metres against a tsunami of about 13 metres.']],
      xj: [['国会の東京電力福島原子力発電所事故調査委員会（2012年）は、事故が自然災害かどうかについて何と結論した？',
          '「あきらかに人がつくった災害」で、予想でき、防げたはずであり、よりよい対応で被害を小さくできた',
          ['だれも予想できなかった、まったくの自然災害', 'その日の1人の運転員のまちがいで起きた', '国の外からの破壊工作で起きた'],
          '委員長は、事故は「自然災害とはみなせない」と書き、委員会は直接の原因はすべて2011年3月11日より前に予想できたと結論した。政府・規制する役所・電力会社のなれあいと、従順さと権威に疑問をもたない「思いこみ」を責めた。'],
        ['IAEA の女川への調査団（2012年）によると、女川1号機の計画のとき、津波の高さはどれくらいと見つもられ、敷地の高さはいくつに決められた？',
          '過去の記録から約3メートルと見つもられたが、貞観（869年）や慶長（1611年）のような昔の津波へのゆとりをとって、敷地は14.8メートルにされた',
          ['約14メートルと見つもられ、敷地はちょうど15メートルにされた', '見つもりはなく、敷地は海面の高さにされた', '約13メートルと見つもられ、敷地は13メートルにされた'],
          '報告は、1号機の想定の津波は「わずか約3m」だったのに、会社は「ゆとりをふくめて」14.8メートルの地盤を計画したと書く。地震で土地が約1メートルしずみ、約13メートルの津波に対して約13.8メートルが残った。']],
      f: { tm: 'Example: "Fukushima Daiichi’s defences were designed for about 5.7 metres, and warnings about larger tsunamis, including evidence from the Jogan tsunami of 869 and the operator’s own estimate of about 15.7 metres, were not acted on. The Diet commission called it a manmade disaster. Onagawa, on the same coast, had been planned when only about 3 metres was expected, yet its ground was set at 14.8 metres because Yanosuke Hirai and others took old tsunamis seriously. The difference was not the wave but the respect given to rare events and to dissenting voices."',
        tmj: '例：「福島第一の備えは約5.7メートル向けで、869年の貞観津波の証拠や、電力会社自身の約15.7メートルという見つもりをふくむ、もっと大きな津波への警告は生かされなかった。国会の委員会はこれを人がつくった災害と呼んだ。同じ海岸の女川は、約3メートルしか想定されなかったときに計画されたのに、平井弥之助たちが昔の津波を真剣に受けとめ、地盤を14.8メートルにした。ちがったのは波ではなく、めったにないできごとと、反対の声へのうけとめ方だった。」',
        refs: ['C. Perrow (1984), Normal Accidents: Living with High-Risk Technologies, Basic Books', 'J. M. Acton and M. Hibbs (2012), Why Fukushima Was Preventable, Carnegie Endowment for International Peace', 'International Atomic Energy Agency (2015), The Fukushima Daiichi Accident: Report by the Director General'] },
      ...RD(src('The National Diet of Japan Fukushima Nuclear Accident Independent Investigation Commission (2012), The Official Report: Executive Summary, "Message from the Chairman", "Overview" and "Conclusions" (pp. 9–20, to the Recommendations)', '国会の東京電力福島原子力発電所事故調査委員会『報告書』の英語の要約（2012年）の「委員長のことば」「概観」「結論」（9〜20ページ。提言の前まで）', 'https://www.csn.es/documents/10182/136297/Resumen%20ejecutivo', 52,
          'What does the Commission mean by "manmade" and by "regulatory capture"? Find what the regulators and TEPCO knew from 2006 about a total loss of power, and what they did with it.',
          '委員会のいう「人がつくった」と「規制のとりこ」とは何か。2006年から規制する役所と東京電力が、電源をすべて失うことについて何を知っていて、それをどうしたかをさがそう。'),
        src('International Atomic Energy Agency (2012), IAEA Mission to Onagawa Nuclear Power Station … following the Great East Japan Earthquake and Tsunami, section 1.1 "Background" and section 5.10 "Walk-downs of the Tsunami wall" (pp. 10–11, 44–46)', '国際原子力機関『東日本大震災のあとの女川原子力発電所への IAEA 調査団の報告』（2012年）の 1.1節「背景」と 5.10節「防潮の壁の歩いての点検」（10〜11、44〜46ページ）', 'https://iaea.org/sites/default/files/iaeamissiononagawa.pdf', 11,
          'How high was the tsunami expected to be when Unit 1 was planned, and how high was the site built? What happened to the ground level in the earthquake?',
          '1号機の計画のとき、津波はどれくらいと予想され、敷地はどれくらいの高さにつくられたか。地震で地盤の高さはどうなったか。'),
        tb('ch', '21.4', 'Transmutation and Nuclear Energy', '21-4-transmutation-and-nuclear-energy', 37,
          'Why do reactors need cooling even after they shut down? Use the section’s account of Three Mile Island, Chernobyl and Fukushima to explain what losing cooling means.',
          '原子炉が止まったあとも冷やす必要があるのはなぜか。この節のスリーマイル島・チェルノブイリ・福島の説明を使って、冷却を失うことが何を意味するかを説明しよう。'),
        qp('ch', 21, 'ex', 'Do the exercises on nuclear energy and reactor safety, then pick one and explain it to a friend in plain words.', '原子力と原子炉の安全についての練習問題をとき、1つを選んで友だちにやさしいことばで説明しよう。')),
      px: [['For about what tsunami height were Fukushima Daiichi’s defences designed?', 'About 5.7 metres.', 'Far below 2011.'],
        ['How high was Onagawa’s site, and why?', 'About 14.8 metres, because historical tsunamis were taken seriously.', 'Hirai.'],
        ['What did the Jogan tsunami of 869 show?', 'A tsunami had flooded far inland in the same region.', 'Old sand.'],
        ['What did the Diet’s commission call the accident?', 'A profoundly manmade disaster.', 'Made in Japan.'],
        ['What did NISA tell operators about a station blackout?', 'They need not consider it because the probability was small.', 'Small probability.'],
        ['What did Perrow argue?', 'Complex, tightly coupled systems will sometimes fail in unexpected ways.', 'Normal accidents.']],
      pxj: [['福島第一の津波への備えは、だいたい何メートル向けだった？', '約5.7メートル。', '2011年よりずっと下。'],
        ['女川の敷地の高さはどれくらいで、なぜ？', '約14.8メートル。昔の津波を真剣に受けとめたから。', '平井。'],
        ['869年の貞観津波は何を示した？', '同じ地域で津波が内陸深くまで来たこと。', '古い砂。'],
        ['国会の委員会は事故を何と呼んだ？', 'あきらかに人がつくった災害。', '日本製。'],
        ['原子力安全・保安院は、全電源の喪失について事業者に何と言った？', '見こみが小さいので考えなくてよい。', '小さな確率。'],
        ['ペローは何を論じた？', '複雑でかたくつながった仕組みは、ときに予想外の形で失敗する。', 'ノーマル・アクシデント。']]
    },
    las330u9: {
      w: ['In a fat-tailed distribution, extreme values are rare but far more common than a bell curve predicts, and one extreme event can outweigh all the ordinary ones together. Mandelbrot found this in cotton prices; it also appears in floods, pandemics and city sizes.',
        null,
        'When one extreme event can dominate the total, the average says little about the danger. Planning needs buffers for the worst plausible case, so the useful question becomes how bad it could get, not only what usually happens.',
        'Height comes from many small, roughly independent influences, and no adult is ten times taller than average. Such sums of small effects pile up around the mean and make extremes vanish quickly, which is the bell-curve shape de Moivre first described.',
        'A few best-sellers sell more copies than thousands of other books together, so total sales are dominated by extremes. Heights, die rolls and a city’s daily temperature stay within narrow ranges and fit thin-tailed models.'],
      wj: ['尾の太い分布では、極端な値はめったにないが、つりがね形の曲線の予想よりずっと多く起き、1つの極端なできごとが、ふつうのできごと全部を合わせたより大きくなることがある。マンデルブロは綿花の値段でこれを見つけた。洪水・パンデミック・都市の大きさにもあらわれる。',
        null,
        '1つの極端なできごとが合計を左右するときは、平均は危険についてほとんど何も言わない。計画には、ありうる最悪の場合へのゆとりが要る。だから役に立つ問いは、ふつう何が起きるかだけでなく、どこまで悪くなりうるか。',
        '身長は、たくさんの小さくほぼ独立した影響から決まり、平均の10倍の背の大人はいない。小さな効果の和は平均のまわりに集まり、極端な値はすぐに消える。これはド・モアブルが初めてえがいた、つりがね形。',
        '数冊のベストセラーが、ほかの何千冊を合わせたより多く売れるので、売上の合計は極端な値に左右される。身長・さいころの目・1つの町の毎日の気温はせまい範囲にとどまり、尾の細いモデルに合う。'],
      r: {
        1: ['A risk manager fits a bell curve to twenty years of ordinary daily stock-market moves and concludes that a one-day fall of more than 20 percent is practically impossible. Which event most directly contradicts her model?',
          'Black Monday, 19 October 1987, when the Dow Jones index fell 22.6 percent in one day',
          ['The steady rise of the market in the first half of 1987', 'An ordinary trading day with a 1 percent move', 'A year in which the market rose about 10 percent'],
          'Under a normal model fitted to typical days, a fall of 22.6 percent would be so unlikely that it should never happen, yet it did, and New Zealand’s market fell 60 percent. Market returns have fat tails, so a model tuned to ordinary days badly underestimates crashes.']
      },
      rj: {
        1: ['リスク管理の担当者が、20年分のふつうの日の株価の動きにつりがね形の曲線をあてはめ、1日で20%より大きく下がることは実際上ありえないと結論する。このモデルにいちばん直接に反するできごとは？',
          '1987年10月19日のブラックマンデー。ダウ・ジョーンズ指数が1日で22.6%下がった',
          ['1987年前半の市場の着実な上昇', '1%動いたふつうの取引日', '市場が約10%上がった年'],
          'ふつうの日に合わせた正規分布のモデルでは、22.6%の下落は決して起きないほどありえないはずなのに、起きた。ニュージーランドの市場は60%下がった。株の収益は尾が太いので、ふつうの日に合わせたモデルは暴落をひどく小さく見つもる。']
      },
      x: [['According to the Federal Reserve History essay "Stock Market Crash of 1987", which popular new product accelerated the crash as initial losses led to further rounds of selling?',
          'Portfolio insurance, which made extensive use of options and derivatives',
          ['Government savings bonds sold to small savers', 'Credit cards offered by department stores', 'Fixed-rate home mortgages'],
          'Portfolio insurance was meant to protect investors by selling as prices fell. When many used it at once, selling triggered more selling, a hidden link that made the fall far larger than independent moves would. After the crash, exchanges added pauses ("circuit breakers") for rapid sell-offs.'],
        ['In de Moivre’s 1733 approximation (Doctrine of Chances, 1738), for 3,600 tosses of a fair coin, what is the probability that heads appear neither more than 1,830 nor fewer than 1,770 times?',
          'About 0.68 (de Moivre gives 0.682688)',
          ['About 0.50', 'About 0.95', 'About 0.999'],
          'For 3,600 tosses the expected number is 1,800 and de Moivre’s unit of spread is half the square root of 3,600, which is 30. Staying within one such unit either side has probability about 0.68: the bell curve. It describes sums of many small independent chances, which is exactly what fat-tailed risks are not.']],
      xj: [['米連邦準備制度の歴史の記事「1987年の株価暴落」によると、はじめの損失がさらなる売りを呼び、暴落を速めた、人気の新しい商品は何？',
          'オプションや派生商品を多く使った「ポートフォリオ・インシュアランス」',
          ['小さな預金者に売られた国債', 'デパートの出すクレジットカード', '固定金利の住宅ローン'],
          'ポートフォリオ・インシュアランスは、値段が下がると売ることで投資家を守るはずだった。多くの人が同時に使うと、売りがさらに売りを呼んだ。かくれたつながりが、独立した動きよりずっと大きな下落にした。暴落のあと、取引所は急な売りのときに取引を止める仕組み（サーキットブレーカー）を加えた。'],
        ['ド・モアブルの1733年の近似（『偶然の理論』1738年）で、公平なコインを3600回投げたとき、表が1830回より多くなく1770回より少なくない見こみは？',
          '約0.68（ド・モアブルは0.682688とする）',
          ['約0.50', '約0.95', '約0.999'],
          '3600回なら期待値は1800で、ド・モアブルのばらつきの単位は3600の平方根の半分、つまり30。その単位の両側1つ分にとどまる見こみは約0.68。これがつりがね形の曲線。たくさんの小さな独立した偶然の和をえがくもので、尾の太い危険はまさにそうではない。']],
      f: { tm: 'Example: "The models assumed daily price changes follow a bell curve, the shape de Moivre found for sums of many small independent chances. Fitted to ordinary days, such a model says a fall of 22.6 percent should essentially never happen. But market moves have fat tails, as Mandelbrot had shown, and in 1987 investors were linked: portfolio insurance sold as prices fell, so selling caused more selling around the world. The models were not wrong about ordinary days; they were wrong about the days that matter most. I should ask how bad it could get and keep a buffer."',
        tmj: '例：「モデルは、毎日の値動きがつりがね形の曲線にしたがうと考えていた。ド・モアブルが、たくさんの小さな独立した偶然の和について見つけた形。ふつうの日に合わせると、そうしたモデルは22.6%の下落は実際には決して起きないと言う。しかしマンデルブロが示したように値動きの尾は太く、1987年の投資家はつながっていた。ポートフォリオ・インシュアランスは値下がりで売り、売りが世界中でさらに売りを呼んだ。モデルはふつうの日についてはまちがっていなかったが、いちばん大事な日についてまちがっていた。どこまで悪くなりうるかを問い、ゆとりをもつべきだ。」',
        refs: ['B. Mandelbrot (1963), The variation of certain speculative prices, Journal of Business 36(4), 394–419', 'N. N. Taleb (2007), The Black Swan: The Impact of the Highly Improbable, Random House', 'Presidential Task Force on Market Mechanisms (1988), Report (the Brady Report), US Government Printing Office'] },
      ...RD(src('D. Bernhardt and M. Eckblad, "Stock Market Crash of 1987", Federal Reserve History', 'D・バーンハートと M・エックブラッド「1987年の株価暴落」（米連邦準備制度の歴史）', 'https://www.federalreservehistory.org/essays/stock-market-crash-of-1987', 12,
          'List the causes the essay gives. Which of them made investors move together instead of independently? What reforms followed?',
          '記事が挙げる原因を書き出そう。そのうち、投資家を独立にではなくいっしょに動かしたのはどれか。どんな改革がつづいたか。'),
        src(SBR + ', "De Moivre on the Law of Normal Probability", ed. H. M. Walker, pp. 566–575', SBJ + 'の「正規分布の法則についてのド・モアブル」（H・M・ウォーカー編、566〜575ページ）', SB, 35,
          'Skim the algebra and find the worked example of 3,600 tosses. What does de Moivre conclude about "Chance" and "Order" in his final remarks? Would he expect a 22.6 percent day?',
          '式は流し読みして、3600回投げる例をさがそう。最後の考察で、ド・モアブルは「偶然」と「秩序」について何と結論するか。彼なら22.6%下がる日を予想しただろうか。'),
        tb('st', '4.3', 'Binomial Distribution', '4-3-binomial-distribution', 18,
          'Compute the mean and standard deviation for 3,600 fair coin tosses with the formulas here. Do you get de Moivre’s 1,800 and 30?',
          'ここの式で、公平なコイン3600回の平均と標準偏差を計算しよう。ド・モアブルの1800と30になるか。'),
        tb('bs', '6.3', 'Estimating the Binomial with the Normal Distribution', '6-3-estimating-the-binomial-with-the-normal-distribution', 9,
          'When does the normal curve approximate a binomial well? Which conditions fail for stock-market crashes?',
          '正規分布が二項分布をうまく近似するのはどんなときか。株の暴落では、どの条件が成り立たないか。'),
        tb('st', '4.6', 'Poisson Distribution', '4-6-poisson-distribution', 13,
          'If large market crashes were independent Poisson events at a low rate, how would they be spread over time? Why might real crashes cluster instead?',
          '大きな暴落が、低い割合の独立したポアソンのできごとなら、時間の中にどう散らばるか。実際の暴落が、なぜかたまって起きるのかを考えよう。'),
        qp('bs', 6, 'pr', 'Do the practice problems on the normal distribution, then mark one quantity in the news that you think is fat-tailed.', '正規分布の練習問題をとき、ニュースから尾が太いと思う量を1つ挙げよう。'),
        qp('st', 4, 'hw', 'Do four of the homework problems on discrete distributions. For one of them, say what would change if the cases were not independent.', '離散分布の宿題を4問とこう。そのうち1問について、場合どうしが独立でなかったら何が変わるかを書こう。', 15)),
      px: [['What is a fat-tailed distribution?', 'One where extremes are far more common than a bell curve predicts.', 'Mandelbrot.'],
        ['How much did the Dow Jones fall on 19 October 1987?', '22.6 percent in one day.', 'Black Monday.'],
        ['Which product sped up the 1987 crash?', 'Portfolio insurance.', 'Selling as prices fall.'],
        ['For 3,600 coin tosses, what did de Moivre find for 1,770 to 1,830 heads?', 'About 0.68.', 'One unit of 30.'],
        ['Why do heights fit a bell curve?', 'They come from many small influences, so extremes are rare.', 'No giants.'],
        ['In fat-tailed worlds, which question matters more?', '"How bad could it get?"', 'Not the average.']],
      pxj: [['尾の太い分布とは？', '極端な値が、つりがね形の予想よりずっと多く起きる分布。', 'マンデルブロ。'],
        ['1987年10月19日にダウ・ジョーンズはどれだけ下がった？', '1日で22.6%。', 'ブラックマンデー。'],
        ['1987年の暴落を速めた商品は？', 'ポートフォリオ・インシュアランス。', '下がると売る。'],
        ['3600回のコイン投げで、表が1770〜1830回になる見こみをド・モアブルはいくつとした？', '約0.68。', '30の単位1つ分。'],
        ['身長がつりがね形に合うのはなぜ？', '多くの小さな影響から決まり、極端な値がめったにないから。', '巨人はいない。'],
        ['尾の太い世界でもっと大事な問いは？', '「どこまで悪くなりうるか」。', '平均ではない。']]
    },
    las330u10: {
      w: ['Markowitz showed that the risk of a portfolio depends not only on the risk of each asset but on how the assets move together. Combining assets whose ups and downs are not tightly linked makes the total steadier than any single part.',
        'Assets that usually moved separately were all linked to the same housing loans and the same frightened investors. When the shock came, their correlations jumped and they fell together, so diversification failed exactly when it was most needed.',
        'Industrial parks in one region made a large share of the world’s hard disk drives and parts. When floods covered them, production everywhere was hit at once and drive prices roughly doubled: efficiency had created a shared, concentrated risk.',
        null,
        'Many car makers had diversified their own suppliers on paper, but those suppliers depended on chips from the same Renesas factory. One fire or earthquake there was a common cause that hit them all, so the baskets fell together.'],
      wj: ['マーコウィッツは、組み合わせ全体の危険が、1つ1つの資産の危険だけでなく、資産どうしがどういっしょに動くかで決まることを示した。上がり下がりがかたくつながっていない資産を組み合わせると、全体はどの1つよりも安定する。',
        'ふだん別々に動いていた資産が、みな同じ住宅ローンと同じおびえた投資家につながっていた。ショックが来ると相関がはね上がり、いっしょに下がった。分散は、いちばん必要なときにこそ失敗した。',
        '1つの地域の工業団地が、世界のハードディスクと部品の大きな割合をつくっていた。洪水がそこをおおうと、あらゆる所の生産が同時に打たれ、ディスクの値段はおよそ2倍になった。効率化が、共通で集中した危険をつくっていた。',
        null,
        '多くの自動車会社は、書類の上では仕入れ先を分散していたが、その仕入れ先がルネサスの同じ工場の半導体にたよっていた。そこでの1回の火事や地震が全部を打つ共通の原因になり、かごがいっしょに落ちた。'],
      r: {
        3: ['Your savings are split between shares of two companies. One sells umbrellas and the other sells sunscreen, so their profits tend to move in opposite directions with the weather. Compared with putting everything into one of them, what does this split do?',
          'It makes the total steadier, because the two returns are negatively correlated',
          ['It doubles the risk, because two companies can fail instead of one', 'It has no effect, because only each company’s own risk matters', 'It guarantees a profit every year'],
          'Correlation measures how strongly two things move together. With negative correlation, a bad year for one tends to be a good year for the other, so losses are partly offset and the total varies less. It does not remove all risk: both could still fall for a shared reason, such as a recession.']
      },
      rj: {
        3: ['貯金を2つの会社の株に分けている。1つはかさを売り、もう1つは日焼け止めを売るので、利益は天気によって反対に動きやすい。全部を片方に入れるのとくらべて、この分け方は何をする？',
          '2つの収益が負の相関なので、全体が安定する',
          ['会社が1つでなく2つつぶれうるので、危険が2倍になる', '大事なのはそれぞれの会社の危険だけなので、効果はない', '毎年かならず利益が出る'],
          '相関は、2つのものがどれだけいっしょに動くかをはかる。負の相関なら、一方の悪い年は他方のよい年になりやすく、損失が一部うち消しあって、全体のゆれが小さくなる。すべての危険が消えるわけではない。景気後退のような共通の理由で両方下がることもある。']
      },
      x: [['In his Nobel lecture (1990), what does Markowitz say an investor who knew future returns with certainty would do?',
          'Invest in only one security, the one with the highest return; diversification makes sense only because of uncertainty',
          ['Spread money equally over every security in the market', 'Keep all the money in cash', 'Buy the securities with the lowest returns'],
          'Markowitz writes that such an investor would never prefer a diversified portfolio, yet diversification is "a common and reasonable investment practice". Why? "To reduce uncertainty!" Portfolio theory exists because the future is unknown.'],
        ['In the same lecture, what did Markowitz take as the measure of a portfolio’s risk, and why did it fit?',
          'The variance (or standard deviation) of its return, which for a weighted sum involves all the covariances between securities',
          ['The price of the single most expensive stock held', 'The number of different securities in the portfolio', 'The average return of the portfolio'],
          'He wanted to choose investments by two criteria, expected return and risk. The variance of a weighted sum of returns depends on every covariance term, so it captures how assets move together. That is why correlation, not just the number of assets, decides how much diversification helps.']],
      xj: [['ノーベル賞の講演（1990年）で、マーコウィッツは、将来の収益を確実に知っている投資家は何をすると言う？',
          '収益がいちばん高い1つの銘柄だけに投資する。分散が意味をもつのは不確実性があるからだけ',
          ['市場のすべての銘柄に同じ額ずつ分ける', 'お金を全部現金で持つ', '収益のいちばん低い銘柄を買う'],
          'マーコウィッツは、そうした投資家は決して分散した組み合わせを好まないのに、分散は「よくある、筋の通った投資のやり方」だと書く。なぜか。「不確実性を減らすため！」組み合わせの理論は、未来がわからないからこそある。'],
        ['同じ講演で、マーコウィッツは組み合わせの危険の物差しとして何をとり、なぜそれが合っていた？',
          '収益の分散（または標準偏差）。重みつきの和の分散には、銘柄どうしの共分散がすべて入るから',
          ['持っているいちばん高い株1つの値段', '組み合わせの中の銘柄の数', '組み合わせの平均の収益'],
          '彼は、期待される収益と危険の2つの基準で投資を選びたかった。収益の重みつきの和の分散は、共分散の項すべてで決まるので、資産どうしのいっしょの動きをとらえる。だから分散投資がどれだけ役立つかを決めるのは、資産の数だけでなく相関。']],
      f: { tm: 'Example: "One region’s floods hit everyone because production had been concentrated there for efficiency: many companies, and their suppliers, depended on the same industrial parks for hard disk drives and parts. Their risks looked separate but shared one cause, so they were highly correlated in a disaster. Markowitz showed that what matters is how the parts move together, not just how many there are. The same lesson applies to my own plans: two jobs in the same industry, or savings in two banks that hold the same loans, are not real diversification. I would ask whether my baskets could fall together."',
        tmj: '例：「1つの地域の洪水がみんなを打ったのは、効率のために生産がそこに集まっていたから。多くの会社とその仕入れ先が、ハードディスクと部品で同じ工業団地にたよっていた。危険は別々に見えたが原因が1つで、災害のときには相関がとても高かった。マーコウィッツは、大事なのは部分の数ではなく、いっしょにどう動くかだと示した。同じ教訓は自分の計画にもあてはまる。同じ業界の2つの仕事や、同じローンを持つ2つの銀行への貯金は、本当の分散ではない。自分のかごがいっしょに落ちないかを問う。」',
        refs: ['H. Markowitz (1952), Portfolio Selection, Journal of Finance 7(1), 77–91', 'Y. Sheffi (2005), The Resilient Enterprise: Overcoming Vulnerability for Competitive Advantage, MIT Press', 'M. Haraguchi and U. Lall (2015), Flood risks and impacts: A case study of Thailand’s floods in 2011 and research questions for supply chain decision making, International Journal of Disaster Risk Reduction 14, 256–272'] },
      ...RD(src('H. M. Markowitz, "Foundations of Portfolio Theory", Nobel Lecture, 7 December 1990', 'H・M・マーコウィッツ「組み合わせの理論の基礎」（ノーベル賞講演、1990年12月7日）', 'https://www.nobelprize.org/uploads/2018/06/markowitz-lecture.pdf', 41,
          'Why does uncertainty make diversification reasonable? What did Markowitz learn from L. J. Savage about "probability beliefs"? What is the efficient frontier?',
          '不確実性があると分散が筋の通ったものになるのはなぜか。マーコウィッツは L・J・サヴェッジから「確率の信念」について何を学んだか。効率的フロンティアとは何か。'),
        tb('pf', '14.1', 'Correlation Analysis', '14-1-correlation-analysis', 19,
          'What do correlation coefficients of +1, 0 and −1 mean? Give an example of two things in your life with each kind of correlation.',
          '相関係数 +1・0・−1 はそれぞれ何を意味するか。自分の生活で、それぞれの相関をもつ2つのものの例を挙げよう。'),
        tb('pf', '15.3', 'The Capital Asset Pricing Model (CAPM)', '15-3-the-capital-asset-pricing-model-capm', 13,
          'What is the difference between risk that can be diversified away and market risk that cannot? Which kind hit investors in 2008?',
          '分散で消せる危険と、消せない市場の危険のちがいは何か。2008年に投資家を打ったのはどちらか。'),
        qp('pf', 14, 'rq', 'Answer the review questions on correlation, then explain why correlation can change in a crisis.', '相関についての章末の問いに答え、危機のときに相関が変わりうるのはなぜかを説明しよう。'),
        qp('pf', 14, 'pb', 'Solve two of the problems on correlation and portfolio risk, and show each step of the arithmetic.', '相関と組み合わせのリスクの問題を2問とき、計算の1つずつの段階を書こう。', 15)),
      px: [['What did Markowitz show in 1952?', 'Combining assets that do not move together makes the total steadier.', 'Correlation.'],
        ['What would an investor who knew the future do, according to Markowitz?', 'Buy only the one security with the highest return.', 'No need to diversify.'],
        ['What did Markowitz use to measure portfolio risk?', 'The variance of return.', 'Covariances.'],
        ['Why did diversification fail in 2008?', 'Assets shared hidden links and fell together.', 'Housing loans.'],
        ['What did the 2011 Thailand floods show?', 'Concentrated production creates shared risk.', 'Hard drives.'],
        ['Which risk cannot be diversified away?', 'Market (systematic) risk.', 'Everyone together.']],
      pxj: [['マーコウィッツは1952年に何を示した？', 'いっしょに動かない資産を組み合わせると、全体が安定する。', '相関。'],
        ['マーコウィッツによると、未来を知っている投資家は何をする？', '収益がいちばん高い1つの銘柄だけを買う。', '分散は要らない。'],
        ['マーコウィッツは組み合わせの危険を何ではかった？', '収益の分散。', '共分散。'],
        ['2008年に分散が失敗したのはなぜ？', '資産がかくれたつながりをもち、いっしょに下がったから。', '住宅ローン。'],
        ['2011年のタイの洪水は何を示した？', '集中した生産は、共通の危険を生む。', 'ハードディスク。'],
        ['分散で消せない危険は？', '市場全体の（システマティックな）危険。', 'みんないっしょ。']]
    },
    las330u11: {
      w: [null,
        'Measures that reduce one danger often create another. A drug that prevents one disease may cause side effects; moving people away from one hazard exposes them to the stress and disruption of moving. Counting only the targeted risk hides the risk you create.',
        'Radiation itself is linked to very few deaths, but more than 2,000 people in Fukushima Prefecture died of causes related to the disaster and evacuation, many of them elderly people moved from hospitals and care homes. The protective action carried large risks of its own.',
        null,
        'Every safety budget is limited, so choices are made whether or not anyone compares them. Refusing to put options on a common scale does not avoid the choice; it only makes it hidden and inconsistent, saving fewer lives for the same money.'],
      wj: [null,
        '1つの危険を減らす手立ては、よく別の危険を生む。ある病気を防ぐ薬が副作用を起こしたり、ある危険から人を遠ざけると、うつることのストレスや混乱にさらしたりする。ねらった危険だけを数えると、自分がつくる危険がかくれる。',
        '放射線そのものとむすびつく死はとても少ないが、福島県では2000人をこえる人が、災害と避難にかかわる原因で亡くなった。その多くは病院や施設から移されたお年寄り。守るための行動に、それ自身の大きな危険があった。',
        null,
        '安全の予算はかぎられているので、だれかがくらべてもくらべなくても選択はされる。選択肢を共通の物差しにならべるのをこばんでも、選択はさけられない。かくれた、ちぐはぐな選択になり、同じお金で救える命が少なくなるだけ。'],
      r: {
        0: ['A city can spend 10 million dollars on a pedestrian crossing that is expected to prevent 2 deaths over its life. Using a value of a statistical life of about 13 million dollars, what does benefit–cost analysis say about the crossing?',
          'Its expected benefit, about 26 million dollars, is larger than its cost, so it passes the test',
          ['It fails, because any cost above zero is too much for safety', 'It can be judged only after a particular person has been saved', 'It passes only if each life saved is worth exactly 10 million dollars'],
          'Two expected deaths prevented at about 13 million dollars each give about 26 million dollars of benefit, more than the 10 million cost. The value of a statistical life is not anyone’s price; it summarises what people together would pay for small reductions in risk, so that options can be compared consistently.'],
        3: ['If the annual risk of death of each of 2 million people is reduced by 1 in a million, how many statistical lives is that, and does it tell us who is saved?',
          'Two statistical lives; it does not identify any particular person',
          ['Two million lives; every person is saved', 'Half a statistical life; it means the oldest people', 'Two lives; they are the two people with the highest risk'],
          'Circular A-4 uses exactly this example: 2 million people × 1/1,000,000 = 2 statistical lives. The term refers to the sum of small risk reductions across a population. It has no application to an identifiable individual, which is why the phrase "value of a life" can mislead.']
      },
      rj: {
        0: ['ある市が、一生のうちに2人の死を防ぐと見こまれる横断歩道に1000万ドルを使える。統計的生命価値を約1300万ドルとすると、費用便益分析はこの横断歩道について何と言う？',
          '期待される便益は約2600万ドルで費用より大きいので、基準を満たす',
          ['安全には0より大きい費用はすべて多すぎるので、満たさない', 'だれか特定の人が救われてからでないと判断できない', '救われる命1つがちょうど1000万ドルのときだけ満たす'],
          '防がれる死2人×約1300万ドルで便益は約2600万ドル、費用の1000万ドルより大きい。統計的生命価値はだれかの値段ではない。小さな危険の低下に人々が合わせてはらう額をまとめたもので、選択肢を一貫してくらべるためのもの。'],
        3: ['200万人それぞれの1年の死の危険が100万分の1ずつ下がるとき、それは統計的に何人の命で、だれが救われるかを教える？',
          '統計的に2人の命。特定のだれかを示すものではない',
          ['200万人の命。全員が救われる', '統計的に0.5人の命。いちばん年上の人たちのこと', '2人の命。いちばん危険の高い2人のこと'],
          '通達 A-4 はまさにこの例を使う。200万人×100万分の1＝統計的に2人。このことばは、人の集まり全体での小さな危険の低下の合計をさす。特定できる個人にはあてはまらない。だから「命の価値」という言い方は誤解をまねく。']
      },
      x: [['Why does the US government’s Circular A-4 (2003) say that the phrase "value of a life" can be misleading?',
          'It suggests, wrongly, that the analysis puts a value on individual lives, when it measures only willingness to pay for small reductions in the risk of premature death',
          ['Because lives in different states have different legal values', 'Because only courts may put a value on a life', 'Because the value is always set at zero for older people'],
          'A-4 asks agencies to "make clear" that the terms refer to "willingness to pay for reductions in only small risks of premature death" and "do not suggest that any individual’s life can be expressed in monetary terms". Their sole purpose is to describe the likely benefits of a rule.'],
        ['According to the US Environmental Protection Agency’s page on mortality risk valuation, what central estimate of the value of a statistical life does it recommend?',
          '7.4 million dollars in 2006 dollars, updated to the year of the analysis, whatever the age or income of the people affected',
          ['1 million dollars, fixed forever', '74 million dollars for children only', 'A different value for each person, based on their income'],
          'The EPA recommends one central value for all its benefit analyses, updated for the year, until its guidance is revised. The page also notes that most environmental laws do not require benefit–cost analysis and some prohibit it, so the number informs decisions rather than making them.']],
      xj: [['米国政府の通達 A-4（2003年）が、「命の価値」という言い方は誤解をまねくと言うのはなぜ？',
          '分析が個人の命に値段をつけるとまちがって思わせるが、実際にはかるのは、早い死の小さな危険を減らすことへのはらう気持ちだけだから',
          ['州によって命の法律上の価値がちがうから', '命の値段をつけてよいのは裁判所だけだから', 'お年寄りの値打ちはいつも0とされるから'],
          'A-4 は、これらのことばが「早い死の小さな危険だけを減らすことへのはらう気持ち」をさし、「どの個人の命もお金であらわせるとは言っていない」ことを「はっきりさせる」よう求める。その唯一の目的は、規則の見こまれる便益をよりよく説明すること。'],
        ['米環境保護庁の「死亡リスクの価値」のページによると、統計的生命価値の中心の見つもりとして何を勧めている？',
          '2006年のドルで740万ドル。分析の年に合わせて直し、影響を受ける人の年齢や収入にかかわらず使う',
          ['ずっと変わらない100万ドル', '子どもだけに7400万ドル', '収入にもとづく、人ごとにちがう値'],
          '環境保護庁は、指針が改められるまで、すべての便益の分析に1つの中心の値を、年に合わせて直して使うよう勧める。ページは、ほとんどの環境の法律は費用便益分析を求めず、禁じるものもあるとも書く。数は決定を助けるもので、決定そのものではない。']],
      f: { tm: 'Example: "Governments cannot make roads perfectly safe, so they compare options with a value of a statistical life, which is not anyone’s price but what people together would pay to reduce small risks of death. A barrier that costs 2 million dollars and is expected to save one statistical life is worth building at about 13 million dollars per life. Circular A-4 also asks agencies to count countervailing risks: Fukushima’s evacuation saved people from radiation but cost many elderly lives through disruption. Ignoring trade-offs does not avoid choices; it only hides them."',
        tmj: '例：「国は道路を完全に安全にはできないので、統計的生命価値で選択肢をくらべる。それはだれかの値段ではなく、死の小さな危険を減らすために人々が合わせてはらう額。200万ドルかかり、統計的に1人の命を救うと見こまれる防護さくは、1人約1300万ドルなら作る値打ちがある。通達 A-4 は、反対向きの危険も数えるよう求める。福島の避難は人を放射線から守ったが、混乱で多くのお年寄りの命が失われた。トレードオフを無視しても選択はさけられず、かくれるだけ。」',
        refs: ['T. C. Schelling (1968), The life you save may be your own, in S. B. Chase (ed.), Problems in Public Expenditure Analysis, Brookings Institution, 127–162', 'W. K. Viscusi (2018), Pricing Lives: Guideposts for a Safer Society, Princeton University Press', 'J. D. Graham and J. B. Wiener (eds.) (1995), Risk vs. Risk: Tradeoffs in Protecting Health and the Environment, Harvard University Press'] },
      ...RD(src(A4R + ', "Developing Benefit and Cost Estimates", sections 1–8 (from "Some General Considerations" to "Monetizing Health and Safety Benefits and Costs")', A4J + 'の「便益と費用の見つもりをつくる」1〜8節（「一般の考え方」から「健康と安全の便益と費用をお金であらわす」まで）', A4, 58,
          'What is the difference between revealed and stated preferences? Find the definition of a statistical life and the advice on "ancillary benefits and countervailing risks". Why does A-4 refuse an age adjustment?',
          '表にあらわれた好みと、述べられた好みのちがいは何か。統計的な命の定義と、「付随する便益と反対向きの危険」についての助言をさがそう。A-4 が年齢による調整をことわるのはなぜか。'),
        src('US Environmental Protection Agency, "Mortality Risk Valuation"', '米環境保護庁「死亡リスクの価値」', 'https://www.epa.gov/environmental-economics/mortality-risk-valuation', 10,
          'Why does the EPA prefer to speak of the "value of mortality risk"? Which laws require benefit–cost analysis and which forbid it?',
          '環境保護庁が「死亡リスクの価値」という言い方を好むのはなぜか。費用便益分析を求める法律と禁じる法律はどれか。'),
        tb('ec', '12.4', 'The Benefits and Costs of U.S. Environmental Laws', '12-4-the-benefits-and-costs-of-u-s-environmental-laws', 10,
          'How does the section compare the benefits and costs of the Clean Air Act? What would be lost if no one counted them?',
          'この節は、大気浄化法の便益と費用をどうくらべているか。だれも数えなかったら何が失われるか。'),
        tb('pf', '16.2', 'Net Present Value (NPV) Method', '16-2-net-present-value-npv-method', 12,
          'A safety measure costs money now and saves lives over many years. How does discounting change its value? Compare with A-4’s 3 and 7 percent rates.',
          '安全の手立ては今お金がかかり、何年にもわたって命を救う。割引はその値打ちをどう変えるか。A-4 の3%と7%の率とくらべよう。'),
        qp('pf', 16, 'rq', 'Answer the review questions on net present value, then set up one safety choice of your own as a benefit–cost comparison.', '正味現在価値についての章末の問いに答え、自分の安全の選択を1つ、費用と便益のくらべとして書いてみよう。')),
      px: [['What is the value of a statistical life?', 'What people together would pay to prevent one expected death, from small risk reductions.', 'Not a price of a person.'],
        ['2 million people each get a 1-in-a-million risk cut. How many statistical lives?', 'Two.', 'Multiply.'],
        ['Why is "value of a life" misleading, according to A-4?', 'It suggests valuing individual lives, not small risk reductions.', 'Identifiable person.'],
        ['What central VSL does the EPA recommend?', '7.4 million dollars (2006), updated.', 'EPA.'],
        ['What is a risk–risk trade-off?', 'Reducing one risk raises another.', 'Countervailing risk.'],
        ['What does refusing to compare safety options lead to?', 'Hidden and inconsistent choices.', 'Choices still happen.']],
      pxj: [['統計的生命価値とは？', '小さな危険の低下から出す、死1人ぶんの期待を防ぐために人々が合わせてはらう額。', '人の値段ではない。'],
        ['200万人それぞれの危険が100万分の1下がる。統計的に何人？', '2人。', 'かける。'],
        ['A-4 によると「命の価値」が誤解をまねくのはなぜ？', '小さな危険の低下でなく、個人の命に値段をつけると思わせるから。', '特定できる人。'],
        ['環境保護庁が勧める中心の値は？', '740万ドル（2006年）を年に合わせて直す。', '環境保護庁。'],
        ['危険と危険のトレードオフとは？', '1つの危険を減らすと別の危険が上がること。', '反対向きの危険。'],
        ['安全の選択肢をくらべるのをこばむと、どうなる？', 'かくれた、ちぐはぐな選択になる。', '選択は起きる。']]
    },
    las330u12: {
      w: ['The prior is where you start: your best estimate before the new evidence, based on what you already know. Bayesian updating then adjusts it according to how likely the evidence is under each possibility.',
        'The Metron team combined the last known position, the drift of debris and the chance that each earlier search had missed the wreck, for example because the beacons had failed. The resulting map pointed to areas earlier searches had wrongly treated as cleared, and the wreck was found within about a week.',
        'A search that finds nothing lowers the chance that the object is in the searched area only as much as the search was likely to detect it. A poor search leaves the probability high. So "we looked and found nothing" is evidence to weigh, not proof.',
        null,
        'Craven did not know where the Scorpion was, so he asked experts to bet on different scenarios of what had happened. Combining their judgments gave a prior map, which he updated as areas were searched without success; the wreck was found close to the predicted spot.'],
      wj: ['事前の確率は出発点。新しい証拠の前の、すでに知っていることにもとづくいちばんよい見つもり。ベイズの更新は、それぞれの可能性のもとで証拠がどれだけ起こりやすいかに合わせて、これを直す。',
        'メトロン社のチームは、最後にわかっていた位置、残骸の流れ、そして前のそれぞれの捜索が残骸を見のがした見こみ（たとえば発信器がこわれていた場合）を合わせた。できた地図は、前の捜索がまちがって「済み」としていた所を指し、残骸は約1週間で見つかった。',
        '何も見つからなかった捜索が、さがした所にある見こみを下げるのは、その捜索が見つけられたはずの度合いだけ。よくない捜索なら見こみは高いまま。だから「さがしたが見つからなかった」は、重みをはかる証拠で、証明ではない。',
        null,
        'クレイブンはスコーピオンの場所を知らなかったので、何が起きたかのシナリオに専門家たちに賭けてもらった。その判断を合わせて事前の地図をつくり、さがして見つからなかった所に合わせて直した。残骸は予想した場所の近くで見つかった。'],
      r: {
        3: ['A doctor thinks there is a 10 percent chance that a patient has a disease. A test comes back positive, and a positive result is much more common in people with the disease than in people without it. In Bayesian terms, what is her updated estimate after combining the 10 percent with the test?',
          'The posterior: higher than 10 percent, by an amount that depends on how much more likely a positive is with the disease than without',
          ['The prior, which must stay at 10 percent', 'The evidence itself, which makes the disease certain', 'The test’s error rate, which replaces her earlier belief'],
          'The 10 percent is the prior. The test result is evidence, weighed by how likely it is under each possibility. Combining the two gives the posterior. A positive test raises the estimate, but if the disease is rare and false positives are common, the posterior can still be well below 50 percent.']
      },
      rj: {
        3: ['医師は、患者がある病気である見こみを10%と考える。検査が陽性で、陽性はその病気の人の方が、そうでない人よりずっと多く出る。ベイズのことばで、10%と検査を合わせたあとの、直した見つもりは何？',
          '事後の確率。10%より高く、どれだけ高いかは、陽性が病気のある人でない人よりどれだけ出やすいかで決まる',
          ['事前の確率。10%のままでなければならない', '証拠そのもの。病気は確実になる', '検査のまちがいの割合。前の考えにとってかわる'],
          '10%は事前の確率。検査の結果は証拠で、それぞれの可能性のもとでの起こりやすさで重みをつける。2つを合わせると事後の確率になる。陽性は見つもりを上げるが、病気がめずらしく、まちがった陽性が多いと、事後の確率は50%よりずっと低いこともある。']
      },
      x: [['In "Search for the Wreckage of Air France Flight AF 447" (Stone and others, 2014), how did the Metron team treat the earlier passive acoustic search for the recorders’ underwater beacons?',
          'They judged it ineffective with probability 0.7, allowing that the beacons may have failed, so the area it covered was not ruled out',
          ['They treated it as perfect, so the area it covered was ruled out completely', 'They ignored all earlier searches and started from a blank map', 'They assumed the beacons were still working in 2011'],
          'The team made a "subjective estimate" that the acoustic search was ineffective with probability 0.7 and effective with probability 0.3. This kept probability in areas already searched by the beacon detectors. The posterior map guided the 2011 search, and the wreckage was found after about one week of undersea search.'],
        ['In his appendix to Bayes’s essay (1763), Richard Price imagines a die of unknown construction that has turned the same side in every one of a million trials. What does he say we still cannot conclude?',
          'That it would never turn any other side',
          ['That it is more likely than not to turn that side again', 'That the die has at least one side of that sort', 'Anything at all, because a million trials teach nothing'],
          'Price explains that each repetition raises the probability that the die is disposed to turn that side, but "it should not, however, be imagined that any number of such experiments can give sufficient reason for thinking that it would never turn any other side". Evidence moves beliefs; it does not make them certain.']],
      xj: [['「エールフランス447便の残骸の捜索」（ストーンほか、2014年）で、メトロン社のチームは、記録装置の水中発信器を聞きとる前の捜索をどうあつかった？',
          '発信器がこわれていたかもしれないとして、0.7の確率で効き目がなかったと判断し、その範囲を除外しなかった',
          ['完全だったとして、その範囲を完全に除外した', '前の捜索をすべて無視し、白紙の地図から始めた', '2011年にも発信器はまだ動いていると考えた'],
          'チームは、音の捜索は0.7の確率で効き目がなく、0.3の確率で効き目があったという「主観的な見つもり」をした。これで、発信器の捜索がすでにすんだ所にも見こみが残った。事後の地図が2011年の捜索を導き、残骸は海の底の捜索約1週間で見つかった。'],
        ['ベイズの論文（1763年）への付録で、リチャード・プライスは、つくりのわからないさいころが100万回すべて同じ面を出したと考える。それでもまだ何は結論できないと言う？',
          'ほかの面を決して出さないということ',
          ['その面がまた出る見こみの方が高いということ', 'さいころにその種類の面が少なくとも1つあるということ', '何も。100万回は何も教えないから'],
          'プライスは、くりかえすごとに、さいころがその面を出しやすいという見こみは上がると説明するが、「どれだけの数のそうした実験も、ほかの面を決して出さないと考える十分な理由をあたえるとは思ってはならない」と書く。証拠は信念を動かすが、確実にはしない。']],
      f: { tm: 'Example: "Earlier searches had treated some areas as cleared. The Metron team started with a prior from the last known position and the drift of debris, then asked how likely each search would have been to find the wreck if it were there. They even allowed a 70 percent chance that the beacon search had failed because the beacons themselves had failed. The posterior map put high probability in areas that had been searched badly or not at all, and the wreck was found within about a week. The lesson is Bayes’s: update by how good the looking was."',
        tmj: '例：「前の捜索は、いくつかの所を『済み』としていた。メトロン社のチームは、最後にわかっていた位置と残骸の流れから事前の確率をつくり、それぞれの捜索が、もしそこにあれば見つけられた見こみを問うた。発信器そのものがこわれていたために発信器の捜索が失敗した見こみを70%とまで考えた。事後の地図は、うまくさがされなかったか、まださがされていない所に高い見こみをおき、残骸は約1週間で見つかった。教訓はベイズのもの。さがし方のよさに合わせて考えを直す。」',
        refs: ['L. D. Stone (1975), Theory of Optimal Search, Academic Press', 'S. B. McGrayne (2011), The Theory That Would Not Die, Yale University Press', 'S. M. Stigler (1986), The History of Statistics: The Measurement of Uncertainty before 1900, Harvard University Press'] },
      ...RD(src('L. D. Stone, C. M. Keller, T. M. Kratzke and J. P. Strumpfer (2014), "Search for the Wreckage of Air France Flight AF 447", Statistical Science 29(1), 69–80 (arXiv version, to the references)', 'L・D・ストーンほか「エールフランス447便の残骸の捜索」（2014年、Statistical Science 29巻1号。arXiv の版、参考文献の前まで）', 'https://arxiv.org/abs/1405.4720', 46,
          'List the pieces of evidence the team combined: the prior, the surface search, the drift, the acoustic search and the sonar searches. Which earlier assumption did they change, and why did that matter?',
          'チームが合わせた証拠を書き出そう。事前の確率、海面の捜索、流れ、音の捜索、ソナーの捜索。前のどの仮定を変え、それはなぜ大事だったか。'),
        src('T. Bayes, "An Essay towards Solving a Problem in the Doctrine of Chances", communicated by R. Price, Philosophical Transactions 53 (1763): Price’s covering letter and the Appendix', 'T・ベイズ「偶然の理論の一問題を解く試み」（R・プライスによる紹介、Philosophical Transactions 53巻、1763年）のプライスの手紙と付録', 'https://archive.org/details/jstor-105741', 45,
          'What problem did Bayes set out to solve, according to Price? Follow Price’s examples of the unknown die and of a person seeing the sun rise for the first time. Why does he say the reasoning is needed for "all our reasonings concerning past facts"?',
          'プライスによると、ベイズはどんな問題を解こうとしたか。正体のわからないさいころと、初めて日の出を見る人というプライスの例をたどろう。なぜこの考え方が「過去のできごとについてのすべての推論」に要ると言うのか。'),
        tb('bs', '3.4', 'Contingency Tables and Probability Trees', '3-4-contingency-tables-and-probability-trees', 26,
          'Draw a probability tree for the doctor’s test: disease or not, then positive or negative. Use it to compute the posterior chance of disease after a positive result.',
          '医師の検査について確率の木をかこう。病気かどうか、そのあと陽性か陰性か。これを使って、陽性のあとの病気の事後の確率を計算しよう。'),
        qp('bs', 3, 'pr', 'Do the practice problems on probability trees, then make up one search or test problem of your own and solve it with a tree.', '確率の木の練習問題をとき、自分で捜索か検査の問題を1つつくって、木で解こう。')),
      px: [['What is the prior?', 'Your best estimate before the new evidence.', 'Start.'],
        ['What is the posterior?', 'Your updated belief after combining prior and evidence.', 'After.'],
        ['How did Metron treat the earlier beacon search?', 'As ineffective with probability 0.7.', 'Beacons may have failed.'],
        ['How long did the guided 2011 undersea search take?', 'About one week.', 'Fast.'],
        ['What does "we looked and found nothing" mean in Bayesian search?', 'Lower the probability only by how good the search was.', 'Not proof.'],
        ['What can a million identical throws not prove, according to Price?', 'That the die will never turn another side.', 'Evidence vs certainty.']],
      pxj: [['事前の確率とは？', '新しい証拠の前のいちばんよい見つもり。', '出発。'],
        ['事後の確率とは？', '事前の確率と証拠を合わせたあとの、直した考え。', 'あと。'],
        ['メトロン社は前の発信器の捜索をどうあつかった？', '0.7の確率で効き目がなかったとした。', '発信器がこわれたかも。'],
        ['導かれた2011年の海の底の捜索はどれくらいかかった？', '約1週間。', '速い。'],
        ['ベイズの捜索で「さがしたが見つからなかった」とは？', '捜索のよさの分だけ見こみを下げる。', '証明ではない。'],
        ['プライスによると、100万回同じ面が出ても証明できないことは？', 'ほかの面を決して出さないこと。', '証拠と確実さ。']]
    },
    las330u13: {
      w: ['Instead of betting on one forecast, planners build several plausible stories about the future from the forces that are both important and uncertain. Testing a plan in each shows where it breaks and which actions make sense in many futures.',
        'A plan that is best if one forecast is right can fail badly if another future arrives. Robust decision making looks for options that perform acceptably across many possible futures, accepting a little less in the best case to avoid disaster in the worst.',
        null,
        'No scenario is expected to come true exactly; parts of several may. Their job is to stretch thinking, expose hidden assumptions and help people recognise early warning signs, not to predict.',
        'No one can predict the job market in ten years. Imagining several different futures and investing in skills that are useful in all of them, such as writing, numbers and learning new tools, is a no-regret strategy for a career.'],
      wj: ['1つの予測に賭けるのではなく、大事でしかも不確かな力から、ありうる未来の物語をいくつかつくる。それぞれで計画をためすと、どこでこわれるか、どの行動が多くの未来で意味をもつかがわかる。',
        '1つの予測が当たればいちばんよい計画も、別の未来が来ればひどく失敗しうる。頑健な意思決定は、多くのありうる未来でまずまずの結果を出す選択肢をさがす。いちばんよい場合で少しゆずり、いちばん悪い場合の大災害をさける。',
        null,
        'どのシナリオも、そのとおりになるとは考えない。いくつかの一部が起きるかもしれない。役目は、考えを広げ、かくれた前提をあらわにし、早めの警告のしるしに気づけるようにすること。予言ではない。',
        '10年後の仕事の市場はだれにも予想できない。いくつかのちがう未来を思いえがき、書く力・数・新しい道具を学ぶ力のように、そのどれでも役に立つ力に投資するのは、進路の「後悔のない」やり方。'],
      r: {
        2: ['A town on a river is unsure whether floods will grow a little or a lot this century. Which first step best fits the idea of a no-regret action?',
          'Improving its flood early-warning system, which helps whichever future arrives',
          ['Building the largest possible wall at once, whatever it costs', 'Moving the whole town to higher ground immediately', 'Doing nothing until scientists agree on one forecast'],
          'A no-regret action is worth doing whatever happens. Early warning saves lives in a mild future and in a severe one. Large, irreversible steps may be right later, but planners prefer to keep options open, for example a wall designed so that it can be raised.']
      },
      rj: {
        2: ['川ぞいの町は、今世紀の洪水が少しふえるのか大きくふえるのかわからない。「後悔のない行動」の考えにいちばん合う最初の一歩は？',
          '洪水の早期警報の仕組みをよくする。どの未来が来ても役に立つ',
          ['費用にかまわず、すぐにできるかぎり大きな壁をつくる', '町全体をすぐに高台へうつす', '科学者が1つの予測で合意するまで何もしない'],
          '後悔のない行動とは、何が起きてもする値打ちのある行動。早期警報は、おだやかな未来でもきびしい未来でも命を救う。大きく取り消せない一歩はあとで正しくなるかもしれないが、計画する人は、たとえばあとで高くできる壁のように、選択肢を開いたままにしておくことを好む。']
      },
      x: [['According to the UK Government Office for Science’s Futures Toolkit, are scenarios predictions?',
          'No; they are neither good nor bad, right nor wrong, but challenging images of different possible futures in which policies can be tested',
          ['Yes; each scenario is the government’s official forecast', 'Yes; but only the most likely scenario is published', 'No; they are financial reports of past spending'],
          'The Toolkit says "scenarios are not predictions; they are neither good nor bad, wrong nor right". They use uncertainty "in a positive way", should look at least five years ahead (usually 10–20), and are often built with a 2x2 matrix of two critical uncertainties from Driver Mapping.'],
        ['When scientific uncertainty is very large, what does Circular A-4 (2003) say a regulatory analysis may have to do?',
          'Present discrete alternative scenarios without assessing the relative likelihood of each quantitatively',
          ['Choose the single most convenient estimate and report only that', 'Stop all analysis until certainty is reached', 'Assume that the uncertainty does not matter'],
          'A-4 normally asks for probability distributions of benefits and costs, but admits that where studies diverge strongly, analysts may only be able to set out scenarios. It also notes that when uncertainty matters and costs are irreversible, waiting to gather information can itself be a sensible option.']],
      xj: [['英国政府科学局の『フューチャーズ・ツールキット』によると、シナリオは予言？',
          'いいえ。よい悪い、正しいまちがいではなく、政策をためせる、ありうるさまざまな未来の、考えさせる姿',
          ['はい。それぞれのシナリオは政府の公式の予測', 'はい。ただし、いちばんありそうなシナリオだけが公表される', 'いいえ。過去の支出のお金の報告'],
          'ツールキットは「シナリオは予言ではない。よくも悪くもなく、まちがいでも正しくもない」と言う。不確実性を「前向きに」使い、少なくとも5年先（ふつうは10〜20年）を見て、多くは、ドライバー・マッピングで出た2つの決定的な不確実さの2×2の表でつくる。'],
        ['科学の不確実さがとても大きいとき、通達 A-4（2003年）は、規制の分析が何をしなければならないこともあると言う？',
          'それぞれの起こりやすさを数で評価しないまま、いくつかの別々のシナリオを示す',
          ['いちばん都合のよい見つもりを1つ選び、それだけを報告する', '確実になるまで分析を全部止める', '不確実さは問題でないとみなす'],
          'A-4 はふつう便益と費用の確率分布を求めるが、研究の結果が大きく分かれるときは、シナリオを示すことしかできない場合もあると認める。不確実さが大事で費用が取り消せないときは、情報を集めるために待つこと自体が筋の通った選択肢になりうるとも書く。']],
      f: { tm: 'Example: "You cannot plan for one predicted future when the probabilities are unknown, so you plan for several. In the early 1970s Shell’s planners wrote scenarios that included a sudden jump in oil prices; when it came in 1973, managers had already thought it through. The Futures Toolkit gives a method: list drivers, pick the two most important and uncertain ones, build four worlds on a 2x2 matrix, and test your plans in each. Then choose actions that work in all of them, such as early warning or flexible designs, and keep options open where you can."',
        tmj: '例：「確率がわからないときは、予測した1つの未来には計画できない。だからいくつかの未来に計画する。1970年代のはじめ、シェルの計画担当は、石油の値段が急にはね上がる場合をふくむシナリオを書いた。1973年にそれが来たとき、経営者はもう考えをすませていた。フューチャーズ・ツールキットは方法をあたえる。動かす力を書き出し、いちばん大事でいちばん不確かな2つを選び、2×2の表で4つの世界をつくり、それぞれで計画をためす。そして早期警報や変えられる設計のように、どれでも働く行動を選び、できるところでは選択肢を開いておく。」',
        refs: ['P. Wack (1985), Scenarios: Uncharted Waters Ahead, Harvard Business Review 63(5), 73–89', 'R. J. Lempert, S. W. Popper and S. C. Bankes (2003), Shaping the Next One Hundred Years: New Methods for Quantitative, Long-Term Policy Analysis, RAND', 'P. Schwartz (1991), The Art of the Long View, Doubleday'] },
      ...RD(src('UK Government Office for Science, The Futures Toolkit (2024 edition): "What is Futures Thinking?", "Futures and policy", "Driver Mapping", "Scenarios", "Visioning", "Futures Wheels" and "Policy Stress-testing"', '英国政府科学局『フューチャーズ・ツールキット』（2024年版）の「未来の考え方とは」「未来と政策」「ドライバー・マッピング」「シナリオ」「ビジョンづくり」「フューチャーズ・ホイール」「政策のストレステスト」', 'https://www.gov.uk/government/publications/futures-toolkit-for-policy-makers-and-analysts/the-futures-toolkit-html', 47,
          'Follow the steps from driver mapping to a 2x2 scenario matrix and then to stress-testing a policy. Choose a question about your own future and sketch the four worlds.',
          'ドライバー・マッピングから2×2のシナリオの表、そして政策のストレステストまでの手順をたどろう。自分の将来についての問いを1つ選び、4つの世界をスケッチしよう。'),
        src(A4R + ', "Treatment of Uncertainty"', A4J + 'の「不確実性のあつかい」', A4, 27,
          'What does A-4 ask analysts to do when probabilities can be estimated, and what when they cannot? When can delaying a decision to gather information be worth its cost?',
          '確率を見つもれるとき、A-4 は分析する人に何を求め、見つもれないときは何を求めるか。情報を集めるために決定をおくらせることが、その費用に見合うのはどんなときか。'),
        tb('pf', '18.1', 'The Importance of Forecasting', '18-1-the-importance-of-forecasting', 11,
          'Why do firms still forecast when forecasts are often wrong? How could scenarios be added to a single forecast?',
          '予測はよく外れるのに、会社がそれでも予測するのはなぜか。1つの予測にシナリオをどう足せるか。'),
        tb('pf', '20.2', 'Commodity Price Risk', '20-2-commodity-price-risk', 6,
          'How can a firm protect itself against a sudden change in the price of oil or another commodity? Which tools here would have helped in 1973?',
          '会社は、石油などの値段の急な変化から自分をどう守れるか。ここのどの道具が1973年に役立っただろうか。'),
        qp('pf', 18, 'rq', 'Answer the review questions on forecasting, then rewrite one of them as a question with three scenarios.', '予測についての章末の問いに答え、そのうち1つを3つのシナリオのある問いに書きかえよう。')),
      px: [['What is scenario planning?', 'Building several plausible futures and testing plans in each.', 'Not one forecast.'],
        ['Are scenarios predictions, according to the Futures Toolkit?', 'No; they are neither right nor wrong.', 'Images of futures.'],
        ['How far ahead should scenarios look, according to the Toolkit?', 'At least five years, usually 10–20.', 'Distance.'],
        ['What is a no-regret action?', 'One worth doing whatever happens.', 'Early warning.'],
        ['What is robust decision making?', 'Choosing options that work acceptably across many futures.', 'RAND.'],
        ['What may A-4 accept when uncertainty is very large?', 'Discrete scenarios without quantified likelihoods.', 'No probabilities.']],
      pxj: [['シナリオ・プランニングとは？', 'ありうる未来をいくつかつくり、それぞれで計画をためすこと。', '1つの予測ではない。'],
        ['ツールキットによると、シナリオは予言？', 'いいえ。正しくもまちがいでもない。', '未来の姿。'],
        ['ツールキットでは、シナリオはどれくらい先を見る？', '少なくとも5年、ふつうは10〜20年。', '距離。'],
        ['後悔のない行動とは？', '何が起きてもする値打ちのある行動。', '早期警報。'],
        ['頑健な意思決定とは？', '多くの未来でまずまず働く選択肢を選ぶこと。', 'ランド研究所。'],
        ['不確実さがとても大きいとき、A-4 は何を認める？', '起こりやすさを数であらわさない、別々のシナリオ。', '確率なし。']]
    },
    las330u14: {
      w: ['Expected value averages over many rounds, but you must survive to play them. Betting everything means one loss ends the game, and with enough rounds a loss is almost certain, so you are almost sure to end with nothing despite the positive average.',
        'For an even-money bet that wins with probability p, Kelly’s fraction is p − (1 − p). With p = 0.6 that is 0.6 − 0.4 = 0.2, so betting 20 percent of your money each time gives the fastest long-run growth.',
        null,
        'An ordinary loss leaves you able to keep playing, so later wins can make up for it and averages can work. Ruin ends the sequence: there are no more rounds, so no positive expectation afterwards can help.',
        'Growth depends on the average of the logarithm of wealth, which punishes big losses more than it rewards big wins. Above about twice the Kelly fraction, the losses outweigh the gains in the long run and wealth tends to shrink even though each bet is favourable.'],
      wj: ['期待値は多くの回で平均するが、その回をするには生きのこっていなければならない。全部を賭けると1回の負けでゲームが終わり、回数が多ければ負けはほぼ確実なので、平均はプラスでも、ほぼ確実に何も残らない。',
        '確率 p で勝つ、勝てば賭け金と同じ額がもらえる賭けでは、ケリーの割合は p −（1 − p）。p ＝ 0.6 なら 0.6 − 0.4 ＝ 0.2。だから毎回もち金の20%を賭けると、長い目でいちばん速くふえる。',
        null,
        'ふつうの損失なら、まだつづけられるので、あとの勝ちでとりもどせ、平均が働く。破滅は流れを終わらせる。もう回がないので、そのあとのプラスの見こみは何の助けにもならない。',
        'ふえ方は、もち金の対数の平均で決まる。対数は、大きな勝ちをほめるより大きな負けを強く罰する。ケリーの割合の約2倍をこえると、1回1回は有利でも、長い目では負けが勝ちを上回り、もち金はへっていく。'],
      r: {
        2: ['A small shop owner can put all her savings into one deal with a 90 percent chance of doubling them and a 10 percent chance of losing everything, and she could not borrow to start again afterwards. Which idea best explains why she might wisely refuse, even though the expected value is positive?',
          'Ruin: a total loss would end her ability to keep going, and no later opportunity could make up for it',
          ['Diversification: she should open more shops of the same kind', 'Calibration: her forecast of 90 percent is too accurate', 'The value of a statistical life: the deal is too cheap'],
          'The deal’s expected value is positive, but the 10 percent outcome is unrecoverable. Ruin is not just a large loss; it removes all future rounds in which averages could work for her. Staying in the game comes first, so she might take a smaller share of the deal or refuse it.']
      },
      rj: {
        2: ['小さな店の主人が、90%で貯金が2倍になり10%で全部を失う1つの取引に、貯金を全部入れられる。失えば、やりなおすためにお金を借りることもできない。期待値はプラスなのに、かしこくことわるかもしれない理由をいちばんよく説明する考えは？',
          '破滅。全部を失えばつづける力がなくなり、あとのどんな機会でもうめあわせられない',
          ['分散。同じ種類の店をもっと開くべき', '較正。90%という予想が正確すぎる', '統計的生命価値。取引が安すぎる'],
          'この取引の期待値はプラスだが、10%の結果はとりかえしがつかない。破滅はただの大きな損失ではなく、平均が働くはずのこれからの回をすべてうばう。ゲームにとどまることが先なので、取引の一部だけにするか、ことわるかもしれない。']
      },
      x: [['In "A New Interpretation of Information Rate" (1956), what does John Kelly say about a gambler who bets his entire capital on every bet?',
          'It maximizes the expected value of his capital, yet over many bets he would probably be broke, and certainly broke if he continued indefinitely',
          ['It is the fastest way to grow his capital in the long run', 'It guarantees that he never loses money', 'It makes his capital grow at exactly the rate of transmission'],
          'Kelly notes that betting everything "would maximize the expected value of his capital", but "this would be little comfort", since for large numbers of bets he would probably be broke, and "with probability one" if he went on forever. He then lets the gambler bet only a fraction of his capital.'],
        ['In his conclusion, what does Kelly say his gambler maximizes at every bet?',
          'The expected value of the logarithm of his capital',
          ['The expected value of his capital', 'The chance of winning the next single bet', 'The size of the largest possible win'],
          'Kelly writes that his gambler "follows an essentially different criterion from the classical gambler": at every bet he maximizes the expected value of the logarithm of his capital. That criterion gives the fastest long-run growth and avoids the near-certain ruin of betting everything.'],
        ['In The Logic of Chance (chapter VI), what does Venn suggest about occasional large losses compared with frequent small losses of the same total?',
          'On average, occasional large losses cause more pain than frequent small ones, although the money lost in the long run may be the same',
          ['They cause exactly the same pain, because the totals are equal', 'Large losses are always forgotten more quickly', 'Small losses are worse, because they happen more often'],
          'Discussing gambling and the Petersburg problem, Venn argues that money and feeling are not proportional: a big loss hurts more than its share of the money. He adds that where losses are easily replaced, the balance might go the other way. Fear of ruin is one reason people refuse bets with a good average.']],
      xj: [['「情報の速さの新しい解釈」（1956年）で、ジョン・ケリーは、毎回もち金を全部賭けるギャンブラーについて何と言う？',
          'もち金の期待値は最大になるが、多く賭ければたぶん破産し、いつまでもつづければ確実に破産する',
          ['長い目でもち金をふやすいちばん速い方法', 'お金を決して失わないことを保証する', 'もち金をちょうど伝送の速さでふやす'],
          'ケリーは、全部を賭けると「もち金の期待値は最大になる」が、「それはほとんどなぐさめにならない」と書く。賭ける回数が多ければたぶん破産し、永遠につづければ「確率1で」破産するから。そこで、もち金の一部だけを賭けさせる。'],
        ['もち金の一部だけを賭ける方法を考えたケリーは、論文の結論で、賭ける人が毎回何を最大にすると言う？',
          'もち金の対数の期待値',
          ['もち金の期待値', '次の1回に勝つ見こみ', 'ありうるいちばん大きな勝ちの額'],
          'ケリーは、彼のギャンブラーは「昔ながらのギャンブラーとは根本からちがう基準にしたがう」と書く。毎回、もち金の対数の期待値を最大にする。この基準が長い目でいちばん速くふやし、全部を賭けるときのほぼ確実な破滅をさける。'],
        ['『偶然の論理』第6章で、ヴェンは、同じ合計の、ときどきの大きな損失と、しばしばの小さな損失について何を示す？',
          '平均すると、ときどきの大きな損失の方が、しばしばの小さな損失より大きな痛みを生む。長い目で失うお金は同じでも',
          ['合計が同じなので、痛みもちょうど同じ', '大きな損失の方がいつも早くわすれられる', '小さな損失の方がよく起きるので悪い'],
          '賭けとペテルブルクの問題を論じて、ヴェンは、お金と気持ちは比例しないと言う。大きな損失は、お金の割合以上に痛い。損失がかんたんにうめあわせられる所では、逆になるかもしれないとも言う。破滅へのおそれは、平均のよい賭けを人がことわる理由の1つ。']],
      f: { tm: 'Example: "No. With a coin that wins 60 percent of the time at even money, betting everything each round maximises the expected value, but the first tails wipes me out, and over many rounds that is almost certain. Kelly showed in 1956 that betting a fixed fraction, here 20 percent, makes wealth grow fastest in the long run, because what matters is the average of the logarithm of wealth. Betting more than about twice that makes long-run growth negative. The rule for life is the same: avoid ruin first, then take favourable risks in sizes I can survive."',
        tmj: '例：「いいえ。60%で勝ち、勝てば同じ額がもらえるコインで、毎回全部を賭けると期待値は最大になるが、最初の裏で全部を失い、多くの回ではそれはほぼ確実。ケリーは1956年に、決まった割合（ここでは20%）を賭けると、長い目でいちばん速くふえると示した。大事なのは、もち金の対数の平均だから。その約2倍をこえて賭けると、長い目でのふえ方はマイナスになる。生き方の決まりも同じ。まず破滅をさけ、そのあと、生きのこれる大きさで有利な危険をとる。」',
        refs: ['E. O. Thorp (1962), Beat the Dealer, Random House', 'W. Poundstone (2005), Fortune’s Formula: The Untold Story of the Scientific Betting System That Beat the Casinos and Wall Street, Hill and Wang', 'D. Bernoulli (1738; tr. 1954), Exposition of a new theory on the measurement of risk, Econometrica 22(1), 23–36'] },
      ...RD(src('J. L. Kelly, Jr. (1956), "A New Interpretation of Information Rate", Bell System Technical Journal 35(4), 917–926', 'J・L・ケリー「情報の速さの新しい解釈」（1956年、ベル研究所技術誌35巻4号、917〜926ページ）', 'https://archive.org/details/bstj35-4-917', 30,
          'Follow the "gambler with a private wire". Why would betting everything make him broke with probability one? What fraction does Kelly find, and how is the growth rate related to Shannon’s rate of transmission?',
          '「専用の電信線をもつギャンブラー」をたどろう。全部を賭けると、なぜ確率1で破産するのか。ケリーはどんな割合を見つけ、ふえる速さはシャノンの伝送の速さとどう関係するか。'),
        src(VNR + ', Chapter VI, §§29–31 (the Petersburg problem and the measurement of emotions)', VNJ + '第6章29〜31節（ペテルブルクの問題と、感情の測り方）', VN, 13,
          'Why does Venn think the "emotions" of gain and loss cannot be measured like belief? What does he say about large and small losses?',
          '得と損の「感情」は信念のように測れないとヴェンが考えるのはなぜか。大きな損失と小さな損失について何と言うか。'),
        src(ARR + ', "The Preface"', ARJ + 'の「まえがき」', AR, 15,
          'Why does Arbuthnot hope his book will persuade "a raw Squire" to keep his money in his pocket? What does he say about "all the Politicks in the World"?',
          'アーバスノットが、この本で「うぶな地主」にお金をポケットにしまっておくよう説けたらと願うのはなぜか。「世界のすべての政治」について何と言うか。'),
        src(DFR + ', "Of Wagering"', DFJ + 'の「賭けについて」', DF, 8,
          'How much was wagered on the second siege of Limerick, according to Defoe? How did office-keepers and their partners make sure they always won?',
          'デフォーによると、リムリックの2度めの包囲にどれだけのお金が賭けられたか。賭けの事務所の主とその仲間は、どうやっていつも勝つようにしたか。'),
        tb('bs', '4.3', 'Geometric Distribution', '4-3-geometric-distribution', 28,
          'If you bet everything on a 60 percent coin each round, the number of rounds until your first loss is geometric. What is the chance of surviving 10 rounds? 20 rounds?',
          '60%のコインに毎回全部を賭けると、はじめて負けるまでの回数は幾何分布になる。10回生きのこる見こみは？ 20回は？'),
        qp('bs', 4, 'hw', 'Do three of the homework problems on the geometric and binomial distributions, then turn one into a question about betting a fixed fraction.', '幾何分布と二項分布の宿題を3問とき、そのうち1問を、決まった割合を賭ける問いに書きかえよう。', 15)),
      px: [['Why is betting everything on a favourable bet dangerous?', 'One loss ends the game, and over many rounds a loss is almost certain.', 'Ruin.'],
        ['What fraction does Kelly’s rule give for a 60% coin at even money?', '20 percent.', '0.6 − 0.4.'],
        ['What does Kelly’s gambler maximize?', 'The expected logarithm of capital.', 'Not the expected capital.'],
        ['What happens above about twice the Kelly fraction?', 'Long-run growth becomes negative.', 'Too much.'],
        ['What is ruin?', 'A loss you cannot recover from.', 'No more rounds.'],
        ['What is the course’s single rule?', 'First, make sure you can stay in the game.', 'Survive.']],
      pxj: [['有利な賭けに全部を賭けるのが危ないのはなぜ？', '1回の負けでゲームが終わり、多くの回では負けはほぼ確実だから。', '破滅。'],
        ['同じ額がもらえる60%のコインで、ケリーの決まりの割合は？', '20%。', '0.6 − 0.4。'],
        ['ケリーのギャンブラーは何を最大にする？', 'もち金の対数の期待値。', 'もち金の期待値ではない。'],
        ['ケリーの割合の約2倍をこえるとどうなる？', '長い目でのふえ方がマイナスになる。', '多すぎ。'],
        ['破滅とは？', 'とりかえしのつかない損失。', 'もう回がない。'],
        ['この科目のただ1つの決まりは？', 'まず、ゲームにとどまれるようにする。', '生きのこる。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las330', '2027-04', {
  "las330u1": { q: {
    0: "A involves uncertainty, because failure is still possible in any single case, while B involves risk, because the new technology has been carefully tested in the laboratory first",
    1: "People enjoy not knowing the odds, so they always choose the urn with the unknown mix of balls",
    2: "Never decide anything quickly, and always wait until the full facts are known"
  }, x: {
    0: "Champagne bottles never burst in a well-run cellar, so the only real uncertainty comes from the weather of each year's harvest",
    2: "Governments forbid insurance against business losses, so business people must carry every kind of risk themselves, whether it can be measured or not"
  } },
  "las330u2": { q: {
    0: "Points that are already won cannot be counted fairly, because each point is worth a different amount",
    1: "2 to 1 in favor of A, by points",
    3: "Asked a judge to decide the split, based on which player had played more fairly up to that point",
    4: "It made gambling illegal everywhere, so people stopped thinking about the future at all"
  }, x: {
    0: "64 to the first player, because he is ahead in the game, and nothing at all to the other player who is behind"
  } },
  "las330u3": { q: {
    0: "Everyone avoids all risks completely, so no one ever has to pay for anyone else's losses",
    2: "When many people join the pool at once, so there is too much money in it",
    3: "A life table that shows how long the people in each village are expected to live on average",
    4: "Everyone pays the same amount anyway, so it does not matter who joins the pool"
  }, x: {
    0: "He agreed with them and said that the premium should equal the full £100, so that insurers would never lose money on any ship that sailed from Jamaica",
    1: "Sickness and accidents are far too rare to insure at all, so no company could ever collect enough premiums from enough people to pay for them properly"
  } },
  "las330u4": { q: {
    0: "A small bacteria that causes disease in one person out of a million",
    2: "Replacing doctors when patients choose their treatment in hospital",
    4: "They measure money, not risk, so they tell you only how much an activity costs to do"
  }, x: {
    0: "To show that the bills of mortality were useless and that no one should read them, since all the numbers in them were made up by the parish clerks",
    1: "Chronic risks are drawn only once in a whole lifetime, so a lifetime of smoking is safer than one single scuba dive"
  } },
  "las330u5": { q: {
    1: "Road deaths fell sharply, because people stayed at home and did not travel at all",
    2: "Who is to blame for making me afraid in the first place?",
    3: "Terrorism and other rare, frightening events in the news"
  }, x: {
    0: "Travel patterns did not change at all, and the number of cyclists and underground riders on the roads stayed exactly the same as before the attacks",
    1: "Bicycle casualties doubled in Madrid, because everyone moved from the trains to bikes at once"
  } },
  "las330u6": { q: {
    2: "They use no data at all and rely only on their own feelings",
    3: "Four out of ten forecasters in the office expect rain to fall this afternoon somewhere in the Tokyo area"
  }, x: {
    0: "Madeira kept no statistics on its visitors at all, so there was simply no number for him to use in making his decision, whatever class he belonged to",
    1: "Pennies are always biased towards tails, so a belief of one half in heads is always too high in every single toss, however many times we throw"
  } },
  "las330u7": { q: {
    1: "Weather conditions on the day of an accident, such as wind and heavy rain",
    2: "Nothing could be learned from it, because it was only bad luck on that one day.",
    4: "By removing pilots from the cockpit and letting computers fly the plane"
  }, x: {
    0: "That the plant’s control room was far too small for the many visitors who came to see it each week, and that a much larger room with more windows should be built at once for the school groups",
    1: "The accident was caused only by an earthquake that no one could have predicted, so neither the operators nor the company nor the designers of the plant were in any way to blame for it."
  } },
  "las330u8": { q: {
    0: "Wait until a large flood actually happens before deciding to spend any money on higher walls or on moving the plant",
    1: "It was built underground, deep below the coast, where the water of the tsunami could not reach it",
    2: "Tsunamis never happen near nuclear plants, so the plants are always safe.",
    3: "Perrow showed that sea walls never work at all, so it does not matter how high or how strong the new wall is built"
  }, x: {
    0: "It was caused by sabotage from outside Japan, so neither the company nor the regulators could have foreseen it, prevented it or reduced its effects",
    1: "No estimate was made at all, and the site was set at sea level to save money, because no tsunami had ever been recorded on that part of the coast before then"
  } },
  "las330u9": { q: {
    0: "One with no extreme values at all, where every result is close to average",
    2: "\"Who is to blame?\" rather than \"what can we do about it now?\"",
    3: "Heights have fat tails, so some adults are many times taller than the average"
  }, x: {
    0: "Fixed-rate home mortgages sold to many families who could not repay them",
    1: "About 0.50, the same as one toss of the coin"
  } },
  "las330u10": { q: {
    0: "Prices of all assets always rise together in the long run, whatever they are",
    1: "Nobody owned any assets in 2008, so there was nothing left to diversify",
    2: "Floods never affect industry, because factories are always built on high ground",
    4: "It closed every car factory in Japan by order of the government"
  }, x: {
    0: "Keep all the money in cash, since knowing the future with certainty makes investing in any security completely pointless",
    1: "The average return of the portfolio, because the highest average return always means the lowest risk for the investor who holds it"
  } },
  "las330u11": { q: {
    2: "No one was evacuated at all, so there were no deaths of any kind from the disaster or after it"
  }, x: {
    0: "Because only courts may put a value on a life, and government analysts are forbidden by law to do so in any regulation, whatever the size of the risk that is being studied",
    1: "1 million dollars, fixed forever and never updated, and used only for adults of working age with average incomes in the country"
  } },
  "las330u12": { q: {
    0: "The final answer after all the evidence is in",
    2: "Searching is useless, so the area should be given up at once",
    3: "The prior, which must stay at 10 percent whatever the test shows, because a single test can never change a doctor's first estimate at all",
    4: "He searched randomly in the ocean, area by area, until something was finally found"
  }, x: {
    0: "They assumed that the beacons were still working perfectly in 2011, so they ruled out that whole area completely from the new search map"
  } },
  "las330u13": { q: {
    0: "Ignoring the future and planning only for what is happening today in the market",
    3: "Yes; only the first scenario is true, and all the others are wrong",
    4: "Avoid learning new skills, because the job market cannot be predicted at all anyway"
  }, x: {
    0: "No; they are financial reports of past government spending, used only to check how much money each department used in the previous year.",
    1: "Assume that the uncertainty does not matter at all and report only one single number as the final answer"
  } },
  "las330u14": { q: {
    0: "Coins are never fair, so you will always lose in the end",
    2: "The value of a statistical life: the deal is too cheap for someone of her age and income level to accept",
    3: "Ruin is always small, so it does not really matter at all in the very end."
  }, x: {
    0: "It guarantees that he never loses money, because his expected value is always the highest possible, so in the long run he must end up very rich",
    2: "Large losses are always forgotten more quickly, so they cause less pain than many small ones, even when the total lost is much larger"
  } }
}, {
  "las330u1": { q: {
    0: "Aは不確実性。まだ失敗がありうるから。Bはリスク。新しい技術は研究室で前もってよく試されていて、失敗の確率がわかっているから",
    1: "人は知らないことを楽しむので、いつも中身のわからないつぼのほうを、確率がわかっていても選ぶ",
    2: "決して急いで決めず、すべての事実がそろうまでずっと待つ"
  }, x: {
    0: "生産者がどの1本が割れるかに毎回賭けるので、割れることそのものが商売の大きな不確実性になり、もうけの元になるから",
    2: "国が商売の損失への保険を法律で禁じているので、どんな危険も商売をする人が自分で負わなければならず、取りのぞく方法がないから"
  } },
  "las330u2": { q: {
    1: "点の数で、Aが有利な2対1",
    3: "すでに取った点の数だけで分け、これから先のゲームの道すじは考えに入れなかった",
    4: "賭けをすべて違法にして、人が未来のことを考えないようにさせた"
  }, x: {
    0: "リードしているので1人めに64ピストルを全部。もう1人には何もわたさない"
  } },
  "las330u3": { q: {
    0: "損失を会員にかくし、だれが被害を受けたかを知らせないようにする",
    2: "多くの人が一度に加わって、出しあうお金が多すぎるとき",
    3: "村の人がそれぞれ何歳まで生きるかを、年ごとに数で示した生命表",
    4: "どうせ全員が同じ額をはらうので、正直でなくてもだれも損をしないから"
  }, x: {
    0: "その人たちに同意し、王に船の保険をすべて禁じるよう求めた。保険は商人をなまけさせ、船やつみ荷を大事にしなくさせるだけだから",
    1: "法律が保険会社にけがや病気の支払いを禁じているので、病気とけがの保険はどの会社も売ることができないから"
  } },
  "las330u4": { q: {
    0: "病気を起こす小さな細菌の一種",
    4: "すべての人にとって正確な数なので、だれにでもそのまま当てはまるから"
  }, x: {
    0: "死亡表がまったく役に立たないことを示し、教区の書記たちが数をでっち上げていたことを、みんなに明らかにするため",
    1: "どちらのくじも毎日の終わりにかならず捨てられるので、急な危険も長くつづく危険もまったく同じだ"
  } },
  "las330u5": { q: {
    0: "値段と便利さ。工場は自転車より高く、毎日使うものではないので、人は危険を大きく感じる",
    1: "人が旅行を完全にやめたので、道路の死者は大きくへっていった",
    3: "テロのようにめったに起きない、おそろしい危険"
  }, x: {
    0: "人々がこわがって家にいて出かけなくなったので、自転車も地下鉄もへり、道路での死傷者は前の年より少なくなった"
  } },
  "las330u6": { q: {
    2: "データを使わず、自分の感じだけで予報するので、まちがいが少ないから",
    3: "地域の40%の場所に雨がふり、残りの60%の場所には、午後のあいだまったくふらないということ"
  }, x: {
    0: "ヴェンの時代、肺病の人はそもそも遠くへ旅をしなかったので、マデイラ島に行った人の数の記録が、どこにもまったく残っていなかったこと",
    1: "硬貨はいつも裏のほうに偏っているので、表が出ると半分信じることは、どの1回でもかならず高すぎることになり、まちがいになるから"
  } },
  "las330u7": { q: {
    1: "事故が起きたその日の、風の強さや雨の量、気温などの天気の条件",
    2: "何も学べない。その日はたまたま運が悪かっただけで、だれのせいでもないから",
    4: "飛ぶ便の数を大きく減らして、事故の起きる回数をそのぶん少なくしていった"
  }, x: {
    0: "制御室が毎週訪れる多くの見学者にはせますぎるので、学校の見学のために、もっと大きくて窓の多い部屋をすぐに建てるべきで、案内係もふやすべきだということ",
    1: "事故は予想できない大きな地震だけで起きたので、運転員にも会社にも設計した人にも、国の役所にも、だれにもまったく責任はなかったから"
  } },
  "las330u8": { q: {
    0: "お金をかける前に、大きな洪水が本当に起きるのを待って、そのあとでゆっくり決めればよい",
    1: "海岸の地下深くに建てたので、津波の水がそこまでまったくとどかなかったから",
    2: "原子力は完全に安全で、事故はまったく起きないということ",
    3: "津波は同じ海岸を二度おそわないので、記録のある3メートルより大きい波の心配は、もうしなくてよい"
  }, x: {
    0: "国の外からの破壊工作で起きたので、会社も国も予想できず、ふせぐことも被害を小さくすることもできなかった",
    1: "津波の高さの見つもりはまったくされず、その海岸では津波の記録がなかったので、お金を節約するために敷地は海面と同じ高さにされ、ゆとりはとられなかった"
  } },
  "las330u9": { q: {
    0: "極端な値がまったくなく、どの値も平均の近くにきれいに集まる分布",
    1: "1%だけ動いた、ふつうの取引日。ほとんどの日はこのくらいしか動かないので、モデルとよく合う",
    2: "「平均はいくつ？」だけを問えば、それでもう十分だと言える",
    3: "身長は毎日大きく変わるので、いつも平均の近くにもどっていくから"
  }, x: {
    0: "返せない多くの家族に銀行が売った、固定金利で30年の長い期間の住宅ローン",
    1: "約0.50で、コインを1回だけ投げるのと同じ見こみ"
  } },
  "las330u10": { q: {
    0: "危険は決して減らせず、どう組み合わせても同じだということ",
    1: "資産どうしの相関が負になり、どれもたがいに反対の方向に動いたから",
    4: "政府の命令で、日本のすべての自動車工場を一度に閉じたから"
  }, x: {
    0: "お金を全部現金で持つ。未来が確実にわかれば、どの銘柄に投資しても意味がまったくないから",
    1: "組み合わせの平均の収益。平均が高ければ高いほど、危険はかならず小さくなると考えたからだった"
  } },
  "las330u11": { q: {
    2: "だれも避難しなかったので、災害とその後の暮らしによる死はまったくなかった"
  }, x: {
    0: "州によって命の法律上の価値がそれぞれちがうので、国の分析では全国で使える1つの数を決めることが、どうしてもできないからだと言う",
    1: "子どもだけに7400万ドル。大人には価値をつけず、年齢と収入に合わせて、人ごとにそれぞれ数を変える"
  } },
  "las330u12": { q: {
    0: "すべての証拠を見たあとの最後の答え",
    1: "偶然、近くを通った漁船の網に残骸がかかっているのが見つかった",
    2: "さがすのはむだなので、すぐにやめるべきだと教える",
    3: "証拠そのもの。陽性が出たので、病気はもう確実になり、確率はそのまま100%になって、それ以上は変わらない",
    4: "衛星写真を使って、海の上の空から残骸をさがすことから始めた"
  }, x: {
    0: "前の捜索は完全で、発信器もこわれていなかったとして、その範囲を新しい地図から完全に除外して、そこは二度とさがさなかった"
  } },
  "las330u13": { q: {
    0: "未来のことは無視して、今起きていることだけを見て、一つの計画を立てること",
    3: "いいえ。シナリオはお金の報告書で、過去の支出をまとめただけのものだから"
  }, x: {
    0: "いいえ。各省が前の年に使った支出をまとめた、お金の報告書にすぎず、ありうる未来とはまったく関係がない"
  } },
  "las330u14": { q: {
    0: "勝ちすぎて、相手がもう遊んでくれなくなるからだ。",
    2: "統計的生命価値。取引の値段が安すぎて、彼女の年齢と収入にはまったく合わないから",
    3: "破滅はいつも小さく、次の回ですぐにとりもどせるからだと言える"
  }, x: {
    0: "期待値がいちばん高いので、お金を決して失わないことを保証し、長くつづければかならず金持ちになる",
    2: "小さな損失の方がよく起きるので、合計が同じでも、いつも大きな損失より悪く、心の痛みもずっと大きくなることを示す"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las330', '2027-04', {
  "las330u1": {"now":["A business plans for a new technology whose odds of success no one can know.","Knight separated measurable risk from unmeasurable uncertainty. Different tools are still needed for each."],"nowj":["会社が、成功の確率をだれも知らない新しい技術に備えて計画する。","ナイトは、測れるリスクと測れない不確実性を分けた。それぞれに今も、ちがう道具が要る。"]},
  "las330u2": {"now":["Players split prize money fairly when a tournament is canceled midway.","Pascal and Fermat solved the problem of points and founded probability. Expected value still guides fair splits."],"nowj":["大会が途中で中止になり、選手が賞金を公平に分ける。","パスカルとフェルマーは得点の問題を解き、確率論を始めた。期待値は今も、公平な分け方を導く。"]},
  "las330u3": {"now":["You pay a small insurance premium to avoid a ruinous loss.","Pooling makes unpredictable individual risks predictable for a group. Insurance still works by sharing risk."],"nowj":["破滅的な損失を避けるため、少しの保険料を払う。","まとめることで、予測できない個人のリスクが集団では予測できるようになる。保険は今も、リスクを分け合うことで働く。"]},
  "las330u4": {"now":["A news story compares the risk of flying with driving.","Micromorts measure risk as a one-in-a-million chance of death. Common units still make risks easier to compare."],"nowj":["ニュースが、飛行機と車のリスクをくらべる。","マイクロモートは、リスクを100万分の1の死の確率ではかる。共通の単位は今も、リスクをくらべやすくする。"]},
  "las330u5": {"now":["People fear plane crashes more than car accidents.","Slovic found dread and unfamiliarity raise perceived risk. Feelings still shape risk judgments."],"nowj":["人は、車の事故より飛行機の墜落をこわがる。","スロヴィックは、恐ろしさとなじみのなさが感じるリスクを上げると見つけた。気持ちは今も、リスクの判断を形づくる。"]},
  "las330u6": {"now":["You see \"30% chance of rain\" and aren't sure whether to bring an umbrella.","Probability forecasts mean rain on 30 of 100 days like this. Understanding them still helps daily decisions."],"nowj":["「降水確率30%」を見て、かさを持つか迷う。","確率の予報は、同じような100日のうち30日に雨が降るという意味だ。それを理解することは今も、毎日の判断を助ける。"]},
  "las330u7": {"now":["A hospital adds a second check after a medication error.","Reason's Swiss cheese model says accidents happen when holes line up. Multiple layers of defense still prevent disasters."],"nowj":["薬のまちがいのあと、病院がもう1つの確認を加える。","リーズンのスイスチーズ・モデルは、穴がそろうと事故が起きると言う。何重もの守りは今も、災害を防ぐ。"]},
  "las330u8": {"now":["Engineers design a seawall higher than the minimum rule requires.","Onagawa survived the 2011 tsunami because someone insisted on a higher site. Planning beyond \"expected\" still saves lives."],"nowj":["技術者が、最低の決まりより高い防潮堤を設計する。","女川は、だれかがより高い敷地にこだわったので2011年の津波を生きのびた。「想定」をこえて備えることは今も、命を救う。"]},
  "las330u9": {"now":["A rare market crash wipes out years of gains.","Fat-tailed distributions make extreme events more likely than the bell curve suggests. Averages still hide such tails."],"nowj":["まれな市場の暴落が、何年分のもうけを消す。","太い尾の分布は、極端な出来事をベル曲線の予想より起こりやすくする。平均は今も、そうした尾をかくす。"]},
  "las330u10": {"now":["An investor spreads money across many assets, but they all fall together in a crisis.","Markowitz showed diversification reduces risk, but only if assets aren't correlated. Correlations still rise in crises."],"nowj":["投資家が多くの資産にお金を分けたが、危機ではすべていっしょに下がる。","マーコウィッツは分散がリスクを減らすと示したが、資産が連動しないときに限る。危機では今も、相関が高まる。"]},
  "las330u11": {"now":["A city decides how much to spend on road safety versus other needs.","Governments use a value of a statistical life to compare safety measures. Avoiding one risk can still raise another."],"nowj":["市が、道路の安全と他の必要にいくら使うかを決める。","政府は、安全対策をくらべるために統計的生命価値を使う。1つのリスクを避けると今も、別のリスクが上がることがある。"]},
  "las330u12": {"now":["Search teams use probability maps to find a lost plane at sea.","Bayesian search updates beliefs as areas are checked. Updating with evidence still finds what's lost."],"nowj":["捜索隊が、確率の地図を使って海で行方不明の飛行機をさがす。","ベイズ捜索は、調べた場所に応じて考えを更新する。証拠で更新することは今も、失われたものを見つける。"]},
  "las330u13": {"now":["A company prepares plans for several possible futures, not one forecast.","Shell's scenario planning helped it handle the 1970s oil shocks. Scenarios still prepare us for uncertainty."],"nowj":["会社が、1つの予測でなく、いくつかの可能な未来に備える計画を作る。","シェルのシナリオ・プランニングは、1970年代の石油危機への対応を助けた。シナリオは今も、不確実性に備えさせる。"]},
  "las330u14": {"now":["An investor never bets so much that one loss could wipe them out.","The Kelly criterion and ruin avoidance show survival comes first. Avoiding ruin is still the top rule."],"nowj":["投資家が、1回の損で全部失うほどは賭けない。","ケリー基準と破滅の回避は、生き残ることが先だと示す。破滅をさけることは今も、いちばんの決まりだ。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las330', '2027-04', {
  "las330u3": {"0":["A group of 10,000 drivers each pay a small fee, and the few who crash get help. What is the basic logic of risk pooling?","Many pay a small certain amount so the few with large losses can be helped",["Everyone avoids all risks completely, so no one ever has to pay for anyone else's losses","One rich person pays for everything","Losses are hidden from members"],"One family cannot predict whether its house will burn, but a thousand families together have a fairly steady number of fires each year. If each pays a small, certain amount into a common fund, the few who suffer a large loss can be helped, and nobody faces ruin alone."],"2":["After a huge earthquake, a town's insurer gets claims from almost everyone at once. When does pooling fail?","When everyone suffers at once, such as in a huge earthquake",["When losses are independent","When many people join the pool at once, so there is too much money in it","When members pay regularly"],"Pooling turns many independent uncertainties into a predictable total. When one event hits everyone at once, such as a huge earthquake or a pandemic, the losses arrive together and the fund can run dry, which is why governments often stand behind disaster insurance."]}
}, {
  "las330u3": {"0":["1万人の運転手がそれぞれ少しずつ払い、事故にあった少数の人が助けを受ける。リスクをプールする基本の考えは？","多くの人が小さく確かな額を払い、大きな損失の少数を助ける",["みんながすべての危険をさける","一人の金持ちが全部払う","損失を会員にかくし、だれが被害を受けたかを知らせないようにする"],"1つの家族には家が焼けるかどうかを予想できないが、1000の家族を合わせると、1年の火事の数はかなり一定になる。それぞれが小さく確かな額を共通の基金に入れれば、大きな損失を受けた少数を助けられ、だれも一人で破滅に向き合わなくてすむ。"],"2":["大地震のあと、ある町の保険会社に、ほとんど全員から一度に請求が来る。プールがうまくいかないのはどんなとき？","巨大地震のように、みんなが同時に被害を受けるとき",["損失が独立しているとき","多くの人が一度に加わって、出しあうお金が多すぎるとき","会員が定期的に払うとき"],"リスクを出しあうことは、たくさんの独立した不確実を、予想できる合計に変える。巨大地震やパンデミックのように1つのできごとが全員を同時に打つと、損失がいっしょに来て基金が底をつく。だから国が災害保険の後ろ盾になることが多い。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las330', '2027-04', {"las330u1":{"1":["Urn A has 50 red and 50 black balls. Urn B has 100 balls, red and black, in an unknown mix. Most people prefer to bet on A whether the bet is on red or on black. What does this show?","People dislike unknown odds, even when no single belief about B can justify the choice",["People think urn B surely has fewer red balls and also fewer black balls than urn A, which is perfectly logical","People choose at random","People enjoy not knowing the odds"],"Daniel Ellsberg (1961) showed this ambiguity aversion. If you thought B had fewer reds, you should prefer B when betting on black; choosing A both times shows a dislike of not knowing."]},"las330u5":{"x":{"0":["After bombings on London's Underground in July 2005, many people avoided the trains, and the city had bicycles and bike lanes readily available. Following the idea that fear can push people into riskier choices, what would you predict on the roads?","More cycling and more cyclists injured in road accidents",["Fewer road injuries, because frightened people stay at home and stop traveling for many months","No change in how anyone traveled","More plane crashes"],"Ayton, Murray and Hampton (2019) estimated about 214 extra bicyclist casualties, a 15.4 percent increase, over six months, with no detectable rise in car accidents."],"1":["After the 2001 attacks in the US, many people avoided flying and drove instead, and road deaths rose. After the 2004 Madrid train bombings, Spaniards avoided trains, but did not switch to long car trips. What would you expect for road deaths in Spain?","No clear increase, because people did not move into the riskier mode",["A large increase just like in the US, because fear of terror always raises road deaths in every country","Air travel stopped for a year","Bicycle deaths doubled"],"Ayton, Murray and Hampton (2019) found no rise in car travel or fatal road accidents in Spain. Whether fear becomes dangerous behavior depends on the \"environmental variables\": what alternatives exist."]}},"las330u7":{"x":{"0":["Thirteen months before a nuclear accident, a senior engineer warned in a memo that operators at a similar plant had wrongly turned off emergency cooling, and that clear instructions must reach operators. No new instructions were issued, and the same mistake happened in the accident. In the Swiss cheese model, what was this?","A latent condition: a known hole in the defenses that was never closed",["An active failure by the engineer who wrote the memo, since writing a warning is what caused the accident","Pure bad luck that nobody could have seen","A strong defense that worked"],"The President's Commission on Three Mile Island (1979) used this Babcock & Wilcox memo to show a lack of \"closure\": safety issues were raised but not carried through to the operators."]}},"las330u8":{"x":{"1":["When a coastal nuclear plant was planned in the 1960s, past records suggested tsunamis of only about 3 meters. But old chronicles described huge tsunamis in 869 and 1611. The site was set at 14.8 meters. In 2011 the land sank about 1 meter, and a tsunami of about 13 meters arrived. What happened, and why?","The site stayed just above the water, because the design took the rare old tsunamis seriously",["The plant was flooded, because 14.8 meters had always been far too low for any real tsunami on that coast","The tsunami never reached the coast","The plant had already closed"],"The IAEA mission to Onagawa (2012) reported the 3-meter estimate and the 14.8-meter site \"including the margin\". After sinking, about 13.8 meters remained against about 13 meters of water."]}},"las330u11":{"x":{"1":["A government agency uses one value of a statistical life for every analysis, whatever the age or income of the people affected. What is a main reason for using one value rather than a value based on each person's income?","So that risks to poorer people are not counted as worth less than risks to richer people",["Because every person's life has been measured exactly and found to be worth precisely the same amount of money","Because income data are secret","Because it makes the math impossible"],"The US EPA recommends a central value of 7.4 million dollars in 2006 dollars, updated to the year of the analysis. It also notes that the number informs decisions rather than making them."]}},"las330u13":{"x":{"1":["Studies of a new risk disagree so strongly that analysts cannot honestly say which outcome is more likely. What should a careful regulatory analysis do?","Lay out several distinct scenarios without pretending to know their exact probabilities",["Pick the single estimate that best supports the decision already made, and report only that number","Stop all analysis until certainty arrives","Assume the uncertainty does not matter"],"The US government's Circular A-4 (2003) says analysts may have to present discrete alternative scenarios when uncertainty is very large, and that waiting for information can be sensible when costs are irreversible."]}}}, {"las330u1":{"1":["つぼAには赤50個と黒50個。つぼBには赤と黒が合わせて100個あるが、まぜ方はわからない。多くの人は、赤に賭けるときも黒に賭けるときもAを選ぶ。これは何を示す？","人は確率がわからないことをきらう。筋が通らなくても",["Bには赤も黒もAより少ないと考えているので、まったく筋が通っている","人はでたらめに選ぶ","人は確率がわからないのを楽しむ"],"ダニエル・エルズバーグ（1961年）が、このあいまいさをさける傾向を示した。Bに赤が少ないと思うなら、黒に賭けるときはBを選ぶはず。両方でAを選ぶのは、知らないことがきらいだから。"]},"las330u5":{"x":{"0":["2005年7月のロンドンの地下鉄の爆弾テロのあと、多くの人は電車をさけ、町には自転車と自転車の道がすぐ使えた。おそれが人をより危ない選び方に押すという考えから、道路で何が起きると予想できる？","自転車がふえ、道路の事故でけがをする自転車の人がふえる",["こわがった人は何か月も家にいて出かけないので、道路のけがはへる","だれの移動も変わらない","飛行機の事故がふえる"],"エイトン、マレー、ハンプトン（2019年）は、次の6か月で自転車の死傷者が約214人（15.4%）多いと見つもり、車の事故の増加は見つけなかった。"],"1":["2001年のアメリカのテロのあと、多くの人は飛行機をさけて車で移動し、道路の死者がふえた。2004年のマドリードの列車爆破のあと、スペインの人は列車をさけたが、長い車の移動には乗りかえなかった。スペインの道路の死者はどうなると考えられる？","はっきりはふえない。危ない移動に乗りかえなかったから",["テロへのおそれはどの国でもいつも道路の死者をふやすので、アメリカと同じく大きくふえる","飛行機が1年止まる","自転車の死者が2倍になる"],"エイトン、マレー、ハンプトン（2019年）は、スペインで車の移動も道路の死亡事故もふえなかったと見つけた。おそれが危ない行動になるかは「環境の条件」、つまりどんな代わりがあるかで決まる。"]}},"las330u7":{"x":{"0":["原子力の事故の13か月前、上級技術者はメモで、似た発電所の運転員がまちがって緊急の冷却を止めたこと、運転員にはっきりした指示がとどかなければならないことを警告した。新しい指示は出ず、事故で同じまちがいが起きた。スイスチーズのモデルで、これは何？","潜在的な条件：知られていたのに、ふさがれなかった守りの穴",["メモを書いた技術者の目に見える失敗。警告を書いたことが事故を起こしたから","だれにも見えなかったただの不運","うまく働いた強い守り"],"スリーマイル島事故の大統領委員会（1979年）は、バブコック・アンド・ウィルコックス社のこのメモで「しめくくり」の欠如を示した。安全の問題が出されても、運転員までとどかなかった。"]}},"las330u8":{"x":{"1":["1960年代に海辺の原子力発電所を計画したとき、過去の記録からは約3メートルの津波しか考えられなかった。だが古い記録は869年と1611年の大きな津波を伝えていた。敷地は14.8メートルにされた。2011年、土地が約1メートルしずみ、約13メートルの津波が来た。何が起き、なぜ？","まれな昔の津波を本気で考えた設計だったので、敷地は水のすぐ上に残った",["14.8メートルは本当の津波にはいつも低すぎたので、発電所は水につかった","津波は海岸にとどかなかった","発電所はもう閉じていた"],"IAEA の女川への調査団（2012年）は、約3メートルの想定と、「ゆとりをふくめた」14.8メートルの敷地を報告した。しずんだあと約13.8メートルが残り、約13メートルの水に対してもちこたえた。"]}},"las330u11":{"x":{"1":["ある政府の機関は、影響を受ける人の年齢や収入にかかわらず、すべての分析に1つの統計的生命価値を使う。人ごとの収入にもとづく値でなく、1つの値を使うおもな理由は？","貧しい人への危険が、豊かな人への危険より軽く数えられないように",["一人一人の命が正確にはかられ、ぴったり同じ金額だとわかったから","収入のデータが秘密だから","計算ができなくなるから"],"米環境保護庁は、2006年のドルで740万ドルの中心の値を、分析の年に合わせて直して使うよう勧める。数は決定を助けるもので、決定そのものではないとも書く。"]}},"las330u13":{"x":{"1":["新しい危険についての研究の結果が大きく分かれ、分析する人は、どの結果のほうが起こりやすいか正直には言えない。注意深い規制の分析は、何をすべき？","正確な確率を知っているふりをせず、いくつかの別々のシナリオを示す",["もう決めた決定をいちばん支える見つもりを1つ選び、その数だけを報告する","確実になるまで分析を止める","不確実さは問題でないとみなす"],"アメリカ政府の通達 A-4（2003年）は、不確実さがとても大きいときは別々のシナリオを示すしかないこともあり、費用が取り消せないときは情報を待つことも筋が通りうると書く。"]}}});

/* 2026-12-21 ひびき「なにが２番目かはそれほど大事なのか」：手順・決まり・見方の番号や順番を覚えているかだけを聞く問いを、場面で使って考える問いに書きかえる（tools/learn.js ③順番。中身・答えの考えはそのまま） */
TW_EDR('las330', '2027-04', {"las330u1":{"2":["Ana must decide whether to open a café in a neighborhood where no one has opened one before. Following this course, what should she ask first?","Whether she faces risk, with odds she can measure, or real uncertainty",["Which option is the safest one, so that she can simply take it","Which expert to trust, so that she can follow the expert's advice","How long to wait until all the facts are known before deciding"],"Probability and data work well when the odds can be measured; when they cannot, the tools change to humility, scenarios and choices that survive many futures. A café in a new neighborhood has no past data to measure, so it is closer to uncertainty."]}}, {"las330u1":{"2":["アナは、これまでだれもカフェを開いたことがない町で、カフェを開くかどうか決めなければならない。この科目に沿うと、まず何を問う？","見こみを測れるリスクか、それとも本当の不確実性か",["いちばん安全な選択はどれか。それをそのまま選ぶため","どの専門家を信じるか。その人の助言に従うため","すべての事実がそろうまで、どれだけ待つか"],"確率とデータは、見こみを測れるときによく働く。測れないときは、道具が、けんきょさ・シナリオ・多くの未来でもちこたえる選択に変わる。前例のない町のカフェは測れるデータがないので、不確実性に近い。"]}});
