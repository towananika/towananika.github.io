/* STA 110 統計学入門 2027年2月版（2026-12-12、授業の物差し「全科目を95%に」。形は psy101-2027-02.js と同じ）。
   1月版（sta110-2027-01.js）に足すもの（学習目標・合格線・本文は同じ）：
   ・講の課題：📜 原典（Laplace 1814・Galton 1886/1907・Yule 1903・Student 1908・Nightingale 1858・Twain・Campbell 1976・Bennett 2009・Ioannidis 2005・Our World in Data）と
     📘 教科書（OpenStax Introductory Statistics 2e、CC BY。節と章末の Practice）。書いてから答えを見る練習問題6問（計算があるので1問10分）。
     URL は 2026-12-12 に開いて題を確かめた。分は語数からの見積もり（原典は数式が多いので約100語/分）。原典と教科書は英語。
   ・期末だけの初見の問いを各講にもう1つ（lst1・lst14 は2つ）＝ 1月版とあわせて30。期末は30問。 */
(() => {
  const ID = 'sta110', ED = '2027-02', PM = 10;
  const OS = 'https://openstax.org/books/introductory-statistics-2e/pages/', LP = 'https://www.gutenberg.org/ebooks/58881';
  const tb = (n, t, slug, m, q, tj, qj) => [[`OpenStax Introductory Statistics 2e, ${n} ${t}`, OS + slug, m, q, 'tb'], [`OpenStax『Introductory Statistics 2e』${n} ${tj}（英語）`, OS + slug, m, qj, 'tb']];
  const pr = (ch, secs, m) => [[`OpenStax Introductory Statistics 2e, Ch. ${ch} Practice (the exercises for ${secs})`, OS + ch + '-practice', m, 'Do the odd-numbered exercises first; their answers are at the end of the book. Mark any you got wrong and redo them tomorrow.', 'tb'],
    [`OpenStax『Introductory Statistics 2e』第${ch}章の Practice（${secs} の練習・英語）`, OS + ch + '-practice', m, '奇数番から解く（答えは本の最後）。まちがえた問いに印をつけ、次の日にもう一度解く。', 'tb']];
  // [英の rd, 日の rd] の組をまとめる
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const D = {
    lst1: {
      ...RD([['Florence Nightingale, "Diagram of the Causes of Mortality in the Army in the East" (1858), with her notes', 'https://commons.wikimedia.org/wiki/File:Nightingale-mortality.jpg', 15, 'Read the two wedges for April 1854–March 1855 and April 1855–March 1856. What do the blue, red and black areas show, and what changed after the sanitary commission arrived in March 1855?', 'src'],
        ['フローレンス・ナイチンゲール「東方の陸軍の死因の図」（1858）と本人の注（英語）', 'https://commons.wikimedia.org/wiki/File:Nightingale-mortality.jpg', 15, '1854年4月〜1855年3月と、1855年4月〜1856年3月の2つの図を読む。青・赤・黒の面積は何を表し、1855年3月に衛生委員会が来たあと何が変わったか。', 'src']],
        tb('1.1', 'Definitions of Statistics, Probability, and Key Terms', '1-1-definitions-of-statistics-probability-and-key-terms', 23, 'What is the difference between a population and a sample, and between a parameter and a statistic?', '統計・確率・大事な語の定義', '母集団と標本、母数と統計量はそれぞれどうちがうか。'),
        tb('2.2', 'Histograms, Frequency Polygons, and Time Series Graphs', '2-2-histograms-frequency-polygons-and-time-series-graphs', 34, 'When is a time series graph the right choice? What would Nightingale\'s data look like as one?', 'ヒストグラム・度数折れ線・時系列のグラフ', '時系列のグラフが合うのはどんなときか。ナイチンゲールのデータを時系列にするとどう見えるか。'),
        pr(2, 'section 2.2', 40)),
      px: [['A hospital had 120 deaths in a month: 90 from disease, 20 from wounds, 10 from other causes. What percentage died from disease?', '90 / 120 = 0.75, so 75%.', 'A share is part divided by whole; it makes months with different totals comparable.'],
        ['Why did Nightingale show deaths per 1,000 soldiers rather than just the number of deaths?', 'The army\'s size changed from month to month; a rate per 1,000 lets months be compared fairly.', 'Counts depend on group size; rates remove that effect.'],
        ['Name the population and the sample: "A ministry checks the water in 50 of the city\'s 2,000 wells."', 'Population: all 2,000 wells. Sample: the 50 wells checked.', 'The population is everything we want to know about; the sample is what we actually measure.'],
        ['Which graph would you use to show how monthly deaths changed over two years: a pie chart or a line (time series) graph? Why?', 'A time series graph, because it shows change over time; a pie chart shows parts of one whole at one moment.', 'Choose the graph by the question you want to answer.'],
        ['In Nightingale\'s rose, the area of each wedge shows the number. If one wedge\'s radius is twice another\'s, how many times larger is its area?', 'Four times (area grows with the square of the radius).', 'Area-based charts can exaggerate differences if readers look at the radius.'],
        ['Write one sentence a minister could understand that summarises Nightingale\'s finding.', 'For example: "Most soldiers died from preventable diseases in dirty hospitals, not from battle wounds, and deaths fell after the hospitals were cleaned."', 'A good statistic leads to a clear action.']],
      pxj: [['ある病院で1か月に120人が亡くなった。病気90、けが20、そのほか10。病気で亡くなった割合は？', '90 ÷ 120 = 0.75。75%。', '割合は部分÷全体。合計のちがう月どうしをくらべられる。'],
        ['ナイチンゲールは、なぜ死者の数でなく「兵士1,000人あたり」の死者を示したのか。', '軍の人数は月ごとに変わる。1,000人あたりの率なら月どうしを公平にくらべられる。', '数は集団の大きさで変わる。率はその影響を取りのぞく。'],
        ['母集団と標本を答える：「省が、市の井戸2,000のうち50の水を調べる」。', '母集団：2,000の井戸すべて。標本：調べた50の井戸。', '母集団は知りたいもの全体、標本は実際に測るもの。'],
        ['2年間の月ごとの死者の変化を示すなら、円グラフと折れ線（時系列）のどちらを使うか。なぜか。', '時系列のグラフ。時間による変化を示すから。円グラフはある時点の全体の内わけを示す。', '答えたい問いでグラフを選ぶ。'],
        ['ナイチンゲールのバラの図は、扇形の面積で数を表す。ある扇の半径が別の扇の2倍なら、面積は何倍か。', '4倍（面積は半径の2乗で大きくなる）。', '面積で表す図は、読む人が半径を見ると差を大きく感じさせうる。'],
        ['ナイチンゲールの発見を、大臣にわかる1文にまとめる。', 'たとえば「多くの兵士は戦いのけがではなく、不潔な病院の防げる病気で亡くなり、病院をきれいにすると死者が減った」。', 'よい統計ははっきりした行動につながる。']],
      x: [['A city reports 300 traffic deaths this year and 250 last year, and says roads became more dangerous. The population grew from 1.0 million to 1.5 million. What is the best response?', 'Compare rates: 250 per 1.0 million = 25 per 100,000, and 300 per 1.5 million = 20 per 100,000, so the risk per person fell.', ['Agree, because 300 is more than 250.', 'The numbers cannot be compared at all.', 'Only the percentage of young drivers matters.'], 'Counts must be turned into rates when group sizes change, as Nightingale did.'],
        ['A news site shows a pie chart of "Monthly sales, Jan–Dec" with 12 slices. What is the main problem?', 'A pie shows parts of one whole; to show change over months a time series (line) graph is clearer.', ['Pie charts should never have more than two slices.', 'There is no problem; pies are always best.', 'The chart should use 3-D effects.'], 'Graph type should match the question: change over time needs a time axis.']],
      xj: [['ある市が、交通事故の死者が去年250人、今年300人なので道路が危なくなったと発表した。人口は100万から150万にふえた。いちばんよい答えは？', '率でくらべる。250 ÷ 100万 ＝ 10万人あたり25、300 ÷ 150万 ＝ 10万人あたり20。1人あたりの危険は下がった。', ['300は250より多いので賛成。', '数はまったくくらべられない。', '若い運転手の割合だけが大事。'], '集団の大きさが変わるときは、ナイチンゲールのように数を率に直す。'],
        ['ニュースサイトが「1〜12月の月ごとの売上」を12切れの円グラフで示した。いちばんの問題は？', '円グラフは1つの全体の内わけを示す。月ごとの変化なら時系列（折れ線）のグラフのほうがわかりやすい。', ['円グラフは2切れまでにすべき。', '問題はない。円グラフがいつもいちばん。', '立体にすべき。'], 'グラフの種類は問いに合わせる。時間の変化には時間の軸が要る。']]
    },
    lst2: {
      ...RD([['Francis Galton, "One Vote, One Value", Nature 75 (1907)', 'https://zenodo.org/records/2125755', 12, 'Why does Galton argue that a jury or committee should choose the median of the members\' proposals rather than the mean?', 'src'],
        ['フランシス・ゴルトン「1票は1つの価値」Nature 75（1907・英語）', 'https://zenodo.org/records/2125755', 12, 'ゴルトンは、陪審や委員会はメンバーの案の平均ではなく中央値をとるべきだと言う。なぜか。', 'src']],
        tb('1.3', 'Frequency, Frequency Tables, and Levels of Measurement', '1-3-frequency-frequency-tables-and-levels-of-measurement', 25, 'Why can you take a median of ranks but not a mean of colours?', '度数・度数分布表・測定の水準', '順位の中央値はとれるのに、色の平均はとれないのはなぜか。'),
        tb('2.5', 'Measures of the Center of the Data', '2-5-measures-of-the-center-of-the-data', 22, 'How do you find the median when the number of values is even?', 'データの中心の測り方', '値の数が偶数のとき、中央値はどう求めるか。'),
        tb('2.6', 'Skewness and the Mean, Median, and Mode', '2-6-skewness-and-the-mean-median-and-mode', 10, 'In a right-skewed distribution, which is larger, the mean or the median? Why?', 'ゆがみと平均・中央値・最頻値', '右にゆがんだ分布では、平均と中央値のどちらが大きいか。なぜか。'),
        pr(2, 'sections 2.5–2.6', 35)),
      px: [['Find the mean and median of 3, 5, 6, 8, 48.', 'Mean = 70 / 5 = 14. Median = 6.', 'One large value (48) pulls the mean up; the median stays in the middle.'],
        ['Find the median of 4, 9, 10, 15.', '(9 + 10) / 2 = 9.5.', 'With an even count, average the two middle values.'],
        ['A country reports "average household wealth rose 10%". Why might most households not be richer?', 'The mean can rise because the richest households gained a lot while the median stayed the same.', 'Wealth is right-skewed; the median describes a typical household better.'],
        ['Shoe shops want to know which size to stock most. Mean, median or mode?', 'The mode, the most common size.', 'For "what is most common", the mode answers directly.'],
        ['Salaries at a firm: 9 workers earn 3,000 and the owner earns 30,000. What is the mean and the median?', 'Mean = (27,000 + 30,000) / 10 = 5,700. Median = 3,000.', 'The mean is higher than 9 of the 10 salaries.'],
        ['When is the mean the better choice than the median?', 'When data are roughly symmetric without extreme values, or when the total matters (e.g. total rainfall = mean × days).', 'The mean uses every value, which is useful when there are no extremes.']],
      pxj: [['3、5、6、8、48 の平均と中央値を求める。', '平均 ＝ 70 ÷ 5 ＝ 14。中央値 ＝ 6。', '大きな1つの値（48）が平均を引き上げる。中央値は真ん中のまま。'],
        ['4、9、10、15 の中央値を求める。', '(9 ＋ 10) ÷ 2 ＝ 9.5。', '数が偶数なら、真ん中の2つの平均。'],
        ['ある国が「世帯の資産の平均が10%ふえた」と発表した。多くの世帯は豊かになっていないかもしれないのはなぜか。', 'いちばん豊かな世帯が大きくふえれば、中央値が同じでも平均は上がる。', '資産は右にゆがむので、ふつうの世帯は中央値のほうがよく表す。'],
        ['靴屋が、どのサイズをいちばん多く置くか知りたい。平均・中央値・最頻値のどれか。', '最頻値（いちばん多いサイズ）。', '「いちばん多いのは」には最頻値がそのまま答える。'],
        ['ある会社の給料：社員9人が300万、社長が3,000万。平均と中央値は？', '平均 ＝ (2,700万 ＋ 3,000万) ÷ 10 ＝ 570万。中央値 ＝ 300万。', '平均は10人のうち9人の給料より高い。'],
        ['中央値より平均のほうがよいのはどんなときか。', 'データがほぼ左右対称で極端な値がないとき、または合計が大事なとき（雨の合計 ＝ 平均 × 日数）。', '平均はすべての値を使うので、極端な値がなければ役立つ。']],
      x: [['A real-estate ad says "Average home price in this neighbourhood: 900 million won". Most homes are small apartments around 400 million, and a few are luxury houses over 5 billion. Which number should a buyer ask for?', 'The median price.', ['The mean price again.', 'The highest price.', 'The number of homes.'], 'A few very expensive homes pull the mean far above what a typical home costs; the median shows the typical price.']],
      xj: [['不動産の広告に「この地区の住宅の平均価格9億ウォン」とある。ほとんどは4億前後の小さなマンションで、50億をこえる高級住宅が少しある。買う人がたずねるべき数字は？', '価格の中央値。', ['もう一度、平均価格。', 'いちばん高い価格。', '住宅の数。'], '少しのとても高い家が平均を大きく引き上げる。ふつうの家の値段は中央値が示す。']]
    },
    lst3: {
      ...RD([['Pierre-Simon Laplace, A Philosophical Essay on Probabilities (1814; tr. 1902), Chapter XIV "Concerning Tables of Mortality, and of Mean Durations of Life"', LP, 24, 'Laplace explains the "mean duration of life". Why can the mean age at death be low even if many adults live to old age?', 'src'],
        ['ピエール＝シモン・ラプラス『確率の哲学的試論』（1814、英訳1902）第14章「死亡表と平均寿命について」（英語）', LP, 24, 'ラプラスは「平均の寿命」を説明する。多くの大人が長生きしても、亡くなった年齢の平均が低くなりうるのはなぜか。', 'src']],
        tb('2.7', 'Measures of the Spread of the Data', '2-7-measures-of-the-spread-of-the-data', 40, 'Compute a standard deviation by hand for a small data set, following the book\'s table.', 'データのちらばりの測り方', '本の表にしたがって、小さなデータの標準偏差を手で計算する。'),
        pr(2, 'section 2.7', 40)),
      px: [['Two classes both average 70 points. Class A\'s scores range from 65 to 75; class B\'s from 30 to 100. Which class needs more varied teaching, and why?', 'Class B: its spread is much larger, so students are at very different levels.', 'Same center, different spread, different needs.'],
        ['Find the range and the interquartile range (IQR) of 2, 4, 4, 5, 7, 9, 10, 12.', 'Range = 12 − 2 = 10. Q1 = 4, Q3 = 9.5 (median of 7, 9, 10, 12), so IQR = 5.5.', 'The IQR covers the middle half and ignores extremes.'],
        ['Compute the standard deviation of 2, 4, 6 (as a sample).', 'Mean 4; squared deviations 4, 0, 4; sum 8; divide by n − 1 = 2 → 4; square root → 2.', 'The SD is roughly the typical distance from the mean.'],
        ['A bus arrives on average every 10 minutes. Why does the spread matter to a commuter?', 'If waits vary from 1 to 30 minutes, you may be late even though the average is 10.', 'Decisions depend on the bad cases, not only the average.'],
        ['In 1800, mean life expectancy was about 30 years. Did most adults die at 30? Explain.', 'No: many babies died young, pulling the mean down; people who survived childhood often lived to 50–60 or more.', 'A mean with a huge spread can describe almost no one.'],
        ['Which is less affected by one extreme value: the standard deviation or the IQR?', 'The IQR.', 'The SD squares each distance, so one far value increases it a lot.']],
      pxj: [['2つのクラスの平均はどちらも70点。A は65〜75点、B は30〜100点。いろいろな教え方が必要なのはどちらで、なぜか。', 'B。ちらばりがずっと大きく、生徒の力が大きくちがうから。', '同じ中心でも、ちらばりがちがえば必要なものがちがう。'],
        ['2、4、4、5、7、9、10、12 の範囲と四分位範囲（IQR）を求める。', '範囲 ＝ 12 − 2 ＝ 10。Q1 ＝ 4、Q3 ＝ 9.5（7、9、10、12 の中央値）。IQR ＝ 5.5。', 'IQR は真ん中の半分をおおい、極端な値を無視する。'],
        ['2、4、6 の標準偏差を（標本として）計算する。', '平均4。偏差の2乗は4、0、4、合計8。n − 1 ＝ 2 でわって4。平方根で2。', '標準偏差は、平均からのふつうのへだたりのめやす。'],
        ['バスは平均10分ごとに来る。通勤する人にとって、ちらばりが大事なのはなぜか。', '待ち時間が1分から30分までばらつくなら、平均が10分でも遅刻しうる。', '決めることは平均だけでなく、悪い場合にもよる。'],
        ['1800年の平均寿命は約30歳だった。多くの大人は30歳で亡くなったのか。説明する。', 'いいえ。多くの赤ちゃんが幼くして亡くなり平均を下げた。子どものころを生きのびた人は50〜60歳以上まで生きることも多かった。', 'ちらばりがとても大きい平均は、ほとんどだれも表さないことがある。'],
        ['1つの極端な値に影響されにくいのは、標準偏差と IQR のどちらか。', 'IQR。', '標準偏差はへだたりを2乗するので、1つの遠い値で大きくふえる。']],
      x: [['Two investment funds both returned 6% per year on average over 20 years. Fund A\'s yearly returns ranged from 4% to 8%; fund B\'s from −30% to +40%. A retiree needs to withdraw money every year. Which fund fits better, and why?', 'Fund A, because its small spread means a bad year will not force selling at a big loss.', ['Fund B, because the highest return is larger.', 'Either, because the averages are equal.', 'Neither, because averages are meaningless.'], 'With equal means, the spread decides the risk for someone who cannot wait out bad years.']],
      xj: [['2つの投資信託は、20年間の平均でどちらも年6%だった。A の年ごとの成績は4〜8%、B は−30〜＋40%。毎年お金を引き出す必要がある退職者に合うのはどちらで、なぜか。', 'A。ちらばりが小さいので、悪い年に大きな損で売ることにならない。', ['B。いちばん高い成績が大きいから。', 'どちらでも。平均が同じだから。', 'どちらもだめ。平均に意味はない。'], '平均が同じなら、悪い年を待てない人にとっての危なさはちらばりで決まる。']]
    },
    lst4: {
      ...RD([['Francis Galton, "Vox Populi", Nature 75 (1907)', 'https://zenodo.org/records/1429479', 15, 'How many valid tickets did Galton use, what was the median estimate, and how far was it from the true weight? Why did he prefer the median?', 'src'],
        ['フランシス・ゴルトン「民の声」Nature 75（1907・英語）', 'https://zenodo.org/records/1429479', 15, 'ゴルトンは有効な札を何枚使い、推定の中央値はいくつで、本当の重さとどれだけちがったか。なぜ中央値を選んだか。', 'src']],
        tb('7.1', 'The Central Limit Theorem for Sample Means (Averages)', '7-1-the-central-limit-theorem-for-sample-means-averages', 19, 'What happens to the spread of sample means as the sample size grows?', '標本平均の中心極限定理', '標本が大きくなると、標本平均のちらばりはどうなるか。'),
        tb('8.1', 'A Single Population Mean using the Normal Distribution', '8-1-a-single-population-mean-using-the-normal-distribution', 34, 'What does a 95% confidence interval mean, in your own words?', '正規分布を使った母平均', '95%信頼区間とは何か、自分の言葉で。'),
        pr(7, 'section 7.1', 30)),
      px: [['Why does averaging many independent guesses cancel errors?', 'Some guess too high and some too low; when errors are independent, they partly cancel, so the average lands closer to the truth.', 'Independence is the key condition.'],
        ['Five guesses of a jar of sweets: 480, 520, 610, 390, 500. What is the mean guess? The jar has 505. How far is the mean from the truth, and how far is the worst single guess?', 'Mean = 2,500 / 5 = 500, 5 away. The worst guess (390) is 115 away.', 'The crowd\'s average beat almost every individual.'],
        ['When does the wisdom of crowds fail? Give an example.', 'When people copy each other, for example if guesses are shouted out and later guessers follow the first loud answer.', 'Shared errors do not cancel.'],
        ['If the standard deviation of single guesses is 100, roughly what is the standard deviation of the mean of 25 independent guesses?', '100 / √25 = 20.', 'The spread of a mean shrinks with the square root of the sample size.'],
        ['A team decides by first discussing, then voting. How could they use this lecture to decide better?', 'Ask each member to write an estimate privately first, then average or discuss.', 'Private estimates keep errors independent.'],
        ['Galton used the median of the guesses. Give one advantage over the mean here.', 'A few joke guesses (e.g. 10,000 lb) cannot pull the median far.', 'The median resists extreme values.']],
      pxj: [['独立した多くの推測を平均すると、なぜ誤差が打ち消されるのか。', '高すぎる人も低すぎる人もいて、誤差が独立なら一部が打ち消し合い、平均は本当の値に近づく。', '独立していることがかぎ。'],
        ['びんのあめの数の推測が5つ：480、520、610、390、500。平均は？本当は505。平均と本当の差、いちばん外れた推測の差は？', '平均 ＝ 2,500 ÷ 5 ＝ 500、差は5。いちばん外れた推測（390）は差115。', 'みんなの平均は、ほぼすべての個人より当たった。'],
        ['「みんなの知恵」が失敗するのはどんなときか。例をあげる。', '人がまねし合うとき。たとえば推測を声に出し、あとの人が最初の大きな声の答えにならう場合。', '共通の誤差は打ち消されない。'],
        ['1人の推測の標準偏差が100なら、独立した25人の推測の平均の標準偏差はだいたいいくつか。', '100 ÷ √25 ＝ 20。', '平均のちらばりは、標本の大きさの平方根で小さくなる。'],
        ['チームが、まず話し合ってから投票して決める。この講を使って、よりよく決めるには？', '先に一人ひとりが自分だけで見積もりを書き、そのあと平均するか話し合う。', '自分だけの見積もりは誤差を独立に保つ。'],
        ['ゴルトンは推測の中央値を使った。ここで平均より有利な点を1つあげる。', '冗談の推測（10,000ポンドなど）が少しあっても、中央値はあまり動かない。', '中央値は極端な値に強い。']],
      x: [['A company wants a sales forecast. Option 1: ask the most senior manager. Option 2: hold a meeting where everyone hears the manager first, then each gives a number. Option 3: ask 20 staff to write numbers privately and take the median. Based on this lecture, which is likely most accurate?', 'Option 3.', ['Option 1, because seniority means accuracy.', 'Option 2, because more people speak.', 'All three are equally accurate.'], 'Independent, private estimates combined with a robust average use the wisdom of crowds; hearing the boss first makes errors shared.']],
      xj: [['会社が売上の予測をしたい。案1：いちばん上の部長にきく。案2：会議で、全員がまず部長の考えを聞いてから数字を言う。案3：社員20人に自分だけで数字を書いてもらい、中央値をとる。この講から、いちばん当たりそうなのは？', '案3。', ['案1。上の人ほど正確だから。', '案2。話す人が多いから。', '3つとも同じくらい。'], '独立した自分だけの見積もりを、極端に強い平均でまとめると、みんなの知恵が使える。先に上司を聞くと誤差が共通になる。']]
    },
    lst5: {
      ...RD([['Laplace, A Philosophical Essay on Probabilities, Chapters II "Concerning Probability" and III "The General Principles of the Calculus of Probabilities"', LP, 45, 'Laplace defines probability as favourable cases divided by all equally possible cases. Use his rule for the probability that two independent events both happen to explain the birthday problem.', 'src'],
        ['ラプラス『確率の哲学的試論』第2章「確率について」・第3章「確率の計算の一般原理」（英語）', LP, 45, 'ラプラスは確率を「都合のよい場合 ÷ 同じくらい起こりうるすべての場合」と定める。2つの独立なできごとがともに起こる確率の原理を使って、誕生日の問題を説明する。', 'src']],
        tb('3.1', 'Terminology', '3-1-terminology', 25, 'What is a sample space and what is a complement? Give an example.', '用語', '標本空間と余事象とは何か。例をあげる。'),
        tb('3.3', 'Two Basic Rules of Probability', '3-3-two-basic-rules-of-probability', 19, 'State the multiplication rule and the addition rule.', '確率の2つの基本の法則', '乗法定理と加法定理を書く。'),
        pr(3, 'sections 3.1 and 3.3', 35)),
      px: [['What is the probability that two people have different birthdays (ignore 29 February)?', '364 / 365 ≈ 0.997.', 'The second person can have any of the other 364 days.'],
        ['What is the probability that three people all have different birthdays?', '(364/365) × (363/365) ≈ 0.992.', 'Multiply the chances for each new person to avoid all earlier birthdays.'],
        ['Use the complement: if the chance that 23 people all have different birthdays is about 0.493, what is the chance of at least one shared birthday?', '1 − 0.493 = 0.507, about 51%.', '"At least one" is easiest through its complement, "none".'],
        ['How many pairs of people are there among 23 people?', '23 × 22 / 2 = 253 pairs.', 'The number of pairs grows much faster than the number of people.'],
        ['A password has 4 digits. What is the chance a random guess is right? With 3 tries?', '1 / 10,000; with 3 different tries 3 / 10,000.', 'Equally possible cases: favourable over total.'],
        ['Why is the chance that someone shares YOUR birthday in a room of 23 much lower than the chance that ANY two share one?', 'For your birthday only 22 comparisons count; for any pair, all 253 pairs count.', 'Our intuition checks the wrong question.']],
      pxj: [['2人の誕生日がちがう確率は？（2月29日は考えない）', '364 ÷ 365 ≈ 0.997。', '2人目は、のこりの364日のどれでもよい。'],
        ['3人の誕生日がすべてちがう確率は？', '(364/365) × (363/365) ≈ 0.992。', '新しく来る人が、前の人のどの誕生日とも重ならない確率をかける。'],
        ['余事象を使う：23人の誕生日がすべてちがう確率が約0.493なら、少なくとも1組が同じ確率は？', '1 − 0.493 ＝ 0.507、約51%。', '「少なくとも1つ」は、その余事象「1つもない」から求めると楽。'],
        ['23人の中に2人の組は何組あるか。', '23 × 22 ÷ 2 ＝ 253組。', '組の数は人数よりずっと速くふえる。'],
        ['パスワードは4けたの数字。でたらめに1回で当たる確率は？3回なら？', '1 ÷ 10,000。ちがう3回なら 3 ÷ 10,000。', '同じくらい起こりうる場合：都合のよい数 ÷ 全体。'],
        ['23人の部屋で、「あなたの」誕生日と同じ人がいる確率が、「だれか2人」が同じ確率よりずっと低いのはなぜか。', 'あなたの誕生日なら比べるのは22回だけ。だれか2人なら253組すべてが数に入る。', '直感はちがう問いを考えている。']],
      x: [['A school has 40 students in a class. A teacher bets that no two students share a birthday. Based on the birthday problem, is this a good bet?', 'No: with 40 people the chance of at least one shared birthday is about 89%.', ['Yes, because 40 is much smaller than 365.', 'It is exactly a 50-50 bet.', 'Yes, because birthdays are spread evenly.'], 'The number of pairs (780) is large, so a shared birthday is very likely.']],
      xj: [['あるクラスに40人いる。先生は「誕生日が同じ2人はいない」にかけた。誕生日の問題から、よいかけか。', 'よくない。40人なら少なくとも1組が同じ確率は約89%。', ['よい。40は365よりずっと小さいから。', 'ちょうど五分五分のかけ。', 'よい。誕生日は均等にちらばるから。'], '組の数（780）が多いので、同じ誕生日がいる可能性はとても高い。']]
    },
    lst6: {
      ...RD([['Laplace, A Philosophical Essay on Probabilities, Chapters VI "Games of Chance" and XVI "Concerning Illusions in the Estimation of Probabilities"', LP, 50, 'Laplace describes people who think a number that has not come up in a lottery for a long time is "due". Why does he call this an illusion?', 'src'],
        ['ラプラス『確率の哲学的試論』第6章「運のゲーム」・第16章「確率の見積もりの錯覚について」（英語）', LP, 50, 'ラプラスは、宝くじで長く出ていない数が「そろそろ出る」と思う人を書く。なぜそれを錯覚と呼ぶか。', 'src']],
        tb('3.2', 'Independent and Mutually Exclusive Events', '3-2-independent-and-mutually-exclusive-events', 35, 'What is the difference between independent and mutually exclusive events?', '独立なできごとと排反なできごと', '独立と排反はどうちがうか。'),
        pr(3, 'section 3.2', 35)),
      px: [['A fair coin landed heads 5 times in a row. What is the probability of heads on the next flip?', '1/2.', 'Each flip is independent; the coin has no memory.'],
        ['What is the probability of 5 heads in a row before you start flipping?', '(1/2)^5 = 1/32 ≈ 3%.', 'Before the flips, the whole run is unlikely; after 5 heads, the next flip is still 1/2.'],
        ['Kerrich got 5,067 heads in 10,000 flips. What was the share of heads, and why is it close to 50%?', '50.67%; with many flips, the share settles near the true probability (law of large numbers).', 'Large samples make proportions stable.'],
        ['After 10 flips a student has 7 heads (70%). Does the law of large numbers mean tails must now "catch up"?', 'No: future flips are still 50-50; the extra 2 heads are diluted by many future flips, not cancelled.', 'The share converges by dilution, not by correction.'],
        ['A small hospital has about 15 births a day, a large one about 45. Which more often has days with over 60% boys?', 'The small hospital, because small samples vary more.', 'Small samples produce extreme proportions more often.'],
        ['Give one everyday decision where the gambler\'s fallacy could hurt you.', 'For example, thinking a stock "must rise" after falling several days, or buying lottery tickets for "overdue" numbers.', 'Past independent outcomes do not change future chances.']],
      pxj: [['公正なコインが5回続けて表だった。次に表が出る確率は？', '1/2。', '1回ずつは独立。コインは覚えていない。'],
        ['投げる前に、5回続けて表が出る確率は？', '(1/2)^5 ＝ 1/32 ≈ 3%。', '投げる前は、続くこと全体が起こりにくい。5回表のあとでも、次は1/2のまま。'],
        ['ケリッヒは1万回で表が5,067回。表の割合は？なぜ50%に近いのか。', '50.67%。回数が多いと、割合は本当の確率の近くに落ち着く（大数の法則）。', '大きな標本では割合が安定する。'],
        ['10回で表が7回（70%）。大数の法則は、裏がこれから「追いつく」という意味か。', 'いいえ。これからも五分五分。多い2回は打ち消されるのではなく、これからの多くの回にうすめられる。', '割合は修正ではなく、うすまることで近づく。'],
        ['小さな病院は1日に約15人、大きな病院は約45人生まれる。男の子が60%をこえる日が多いのはどちらか。', '小さな病院。小さな標本ほどばらつくから。', '小さな標本は、極端な割合をよく出す。'],
        ['ギャンブラーの誤りで損をしうる、ふだんの決定を1つあげる。', 'たとえば、数日下がった株は「かならず上がる」と思う、「そろそろ出る」番号の宝くじを買う。', '過去の独立な結果は、これからの確率を変えない。']],
      x: [['A basketball fan says, "Kim has missed her last four free throws, so she is due to score the next one." Kim normally makes 80% of free throws and each shot is independent. What is the best estimate of her chance on the next shot?', 'About 80%, the same as usual.', ['Higher than 80%, because she is due.', 'Lower than 80%, because she is cold.', '50%, because she either scores or misses.'], 'For independent attempts, past misses do not change the next probability (gambler\'s fallacy).']],
      xj: [['バスケットのファンが「キムはフリースローを4回続けて外した。次はそろそろ入る」と言う。キムはふだん80%入れ、1本ずつは独立。次の1本の確率のいちばんよい見積もりは？', '約80%。いつもと同じ。', ['80%より高い。そろそろ入るから。', '80%より低い。調子が悪いから。', '50%。入るか外れるかだから。'], '独立な試みでは、過去の失敗は次の確率を変えない（ギャンブラーの誤り）。']]
    },
    lst7: {
      ...RD([['Laplace, A Philosophical Essay on Probabilities, Chapter VIII (the estimate of the population of France from births)', LP, 37, 'How did Laplace estimate the population of France without a full census? What ratio did he use, and why did he care about the probability of error?', 'src'],
        ['ラプラス『確率の哲学的試論』第8章（出生からフランスの人口を見積もる・英語）', LP, 37, 'ラプラスは、全員を数えずにフランスの人口をどう見積もったか。どんな比を使い、なぜまちがいの確率を気にしたか。', 'src']],
        tb('1.2', 'Data, Sampling, and Variation in Data and Sampling', '1-2-data-sampling-and-variation-in-data-and-sampling', 48, 'Describe simple random, stratified and cluster sampling. Which kinds of sampling bias does the book warn about?', 'データ・標本抽出・ばらつき', '単純無作為・層別・集落抽出を説明する。本はどんな標本のかたよりに注意しているか。'),
        pr(1, 'section 1.2', 30)),
      px: [['Captured tanks have serial numbers 12, 25, 31, 47. Use the formula m + m/k − 1 to estimate the total.', 'm = 47, k = 4: 47 + 47/4 − 1 = 57.75, about 58 tanks.', 'The largest number plus the average gap estimates the total.'],
        ['Why is using only the largest serial number (47) as the estimate likely too low?', 'The largest tank produced was probably not captured, so the true total is usually above the largest seen.', 'The maximum of a sample underestimates the maximum of the population.'],
        ['A survey of 1,000 people found 52% support a policy. Roughly how large is the margin of error at 95%?', 'About ±3 percentage points (1/√1000 ≈ 0.03).', 'Margin of error shrinks with the square root of the sample size.'],
        ['An online poll on a sports website asks, "Should the city build a new stadium?" Why may the result be biased?', 'Visitors to a sports site are more likely to like stadiums; people choose themselves to answer.', 'Self-selected samples do not represent the population.'],
        ['To survey students about cafeteria food, why might a stratified sample (by year) be better than a simple random one?', 'It guarantees every year is represented, so small groups are not missed by chance.', 'Stratifying reduces variation between groups.'],
        ['Laplace used the ratio of population to births in sample towns. What must be true about those towns for the estimate to work?', 'They must be typical of the whole country in birth rate.', 'A sample must resemble the population on what matters.']],
      pxj: [['とらえた戦車の番号が12、25、31、47。m ＋ m/k − 1 で全体を見積もる。', 'm ＝ 47、k ＝ 4：47 ＋ 47/4 − 1 ＝ 57.75、約58台。', 'いちばん大きい番号に、平均のすきまを足して全体を見積もる。'],
        ['いちばん大きい番号（47）だけを見積もりにすると、なぜ低すぎやすいのか。', '最後に作られた戦車がとらえられたとはかぎらないので、本当の台数はふつう見た最大より多い。', '標本の最大は、母集団の最大を小さく見積もる。'],
        ['1,000人の調査で52%がある政策に賛成。95%の誤差の幅はだいたいいくつか。', '約±3ポイント（1/√1000 ≈ 0.03）。', '誤差の幅は標本の大きさの平方根で小さくなる。'],
        ['スポーツのサイトのネット投票が「市は新しい競技場を作るべきか」ときく。なぜ結果がかたよりうるのか。', 'スポーツのサイトに来る人は競技場が好きなことが多く、答える人が自分で選んでいる。', '自分で選んで答える標本は母集団を代表しない。'],
        ['学食について学生に調査するとき、なぜ学年ごとの層別抽出が単純無作為よりよいことがあるのか。', 'どの学年も必ず入るので、人数の少ない学年が偶然もれない。', '層に分けると、集団のあいだのばらつきが減る。'],
        ['ラプラスは見本の町の「人口と出生の比」を使った。見積もりがうまくいくには、町について何が必要か。', '出生率の点で、国全体の典型であること。', '標本は、大事な点で母集団に似ていなければならない。']],
      x: [['A delivery company wants to know how many scooters a rival operates. Its staff have photographed rival scooters with fleet numbers 8, 33, 50, 71 and 90 (numbered from 1 in order). What is a reasonable estimate?', 'About 107 (90 + 90/5 − 1).', ['90, the largest number seen.', '50, the median number seen.', '5, the number photographed.'], 'The German tank method: largest number plus the average gap gives a nearly unbiased estimate.']],
      xj: [['配達会社が、ライバルのスクーターの台数を知りたい。社員が写したスクーターの番号は8、33、50、71、90（1から順の番号）。妥当な見積もりは？', '約107（90 ＋ 90/5 − 1）。', ['90。見たいちばん大きい番号。', '50。見た番号の中央値。', '5。写した台数。'], 'ドイツの戦車の方法：いちばん大きい番号に平均のすきまを足すと、ほぼかたよりのない見積もりになる。']]
    },
    lst8: {
      ...RD([['Francis Galton, "Regression Towards Mediocrity in Hereditary Stature" (1886)', 'https://zenodo.org/records/1449548', 60, 'What did Galton find when he plotted children\'s heights against their parents\' heights? What does "regression towards mediocrity" mean, and why is it not a biological weakening?', 'src'],
        ['フランシス・ゴルトン「遺伝する身長の平凡への回帰」（1886・英語）', 'https://zenodo.org/records/1449548', 60, '子の身長を親の身長に対して図にすると何がわかったか。「平凡への回帰」とは何で、なぜ生物の弱まりではないのか。', 'src']],
        tb('12.2', 'Scatter Plots', '12-2-scatter-plots', 8, 'What three things should you look for in a scatter plot?', '散布図', '散布図で見るべき3つのことは何か。'),
        tb('12.3', 'The Regression Equation', '12-3-the-regression-equation', 28, 'What does the correlation coefficient r measure, and what does it not tell you?', '回帰の式', '相関係数 r は何を測り、何を教えないか。'),
        pr(12, 'sections 12.2–12.3', 35)),
      px: [['Two data sets have the same correlation, r = 0.8. Must they look the same in a scatter plot?', 'No: one may be a straight line with an outlier, another a curve; r summarises only linear strength.', 'That is Anscombe\'s lesson: always plot.'],
        ['Describe a scatter plot that has r close to 0 but a strong relationship.', 'A U-shape, e.g. mistakes vs. arousal: few at medium arousal, many at very low and very high.', 'r measures straight-line relationships only.'],
        ['One point far from the others can change r a lot. What should you do first when you find it?', 'Check whether it is an error; if real, report results with and without it.', 'Outliers must be understood, not silently removed.'],
        ['Very tall parents tend to have children shorter than themselves (but still tall). Explain with regression to the mean.', 'Extreme heights partly come from chance factors that are not passed on, so children are on average closer to the mean.', 'Whenever a measure is not perfectly correlated, extremes regress.'],
        ['A coach praises players after great games and scolds them after bad ones; scolded players improve, praised ones get worse. Is scolding better?', 'Not necessarily: after extreme games, performance tends to move back toward average anyway.', 'Regression to the mean can look like the effect of feedback.'],
        ['Why should a report show a graph and not only the mean, SD and r?', 'Different patterns (curves, clusters, outliers) can share the same summary numbers.', 'Graphs reveal shapes that numbers hide.']],
      pxj: [['2つのデータの相関がどちらも r ＝ 0.8。散布図は同じに見えるはずか。', 'いいえ。一方は外れ値のある直線、もう一方は曲線かもしれない。r は直線の強さだけをまとめる。', 'アンスコムの教え：いつも図にする。'],
        ['r が0に近いのに、強い関係がある散布図をえがく。', 'U字形。たとえば興奮とミス：中くらいで少なく、とても低い・とても高いと多い。', 'r は直線の関係だけを測る。'],
        ['ほかから遠い1点で r が大きく変わる。見つけたらまず何をするか。', 'まちがいかを確かめる。本物なら、ある場合とない場合の両方の結果を示す。', '外れ値はだまって消さず、理解する。'],
        ['とても背の高い親の子は、親より低い（でも高い）ことが多い。平均への回帰で説明する。', '極端な身長の一部は受けつがれない偶然の要因から来るので、子は平均すると平均に近づく。', '完全に相関しない量では、極端な値はいつも回帰する。'],
        ['コーチは、すばらしい試合のあとにほめ、悪い試合のあとにしかる。しかった選手はよくなり、ほめた選手は悪くなる。しかるほうがよいのか。', 'そうとはかぎらない。極端な試合のあとは、どちらにしても平均にもどりやすい。', '平均への回帰は、ほめ方・しかり方の効果のように見えることがある。'],
        ['報告に、平均・標準偏差・r だけでなく図をのせるべきなのはなぜか。', 'ちがう形（曲線・かたまり・外れ値）が同じまとめの数字を持ちうるから。', '図は、数字がかくす形を見せる。']],
      x: [['A school gives extra tutoring to the 30 students with the lowest scores on a first test. On the second test their average rises by 8 points. The principal says tutoring works. What should be checked first?', 'Whether low scorers would have improved anyway (regression to the mean), for example by comparing with similar low scorers who were not tutored.', ['Nothing; an 8-point rise proves it.', 'Whether the tutors were friendly.', 'Whether the second test was on a different day of the week.'], 'Selecting the lowest scorers guarantees some rise by regression alone; a comparison group is needed.']],
      xj: [['学校が、1回目のテストで点がいちばん低かった30人に特別な補習をした。2回目には平均が8点上がった。校長は「補習が効いた」と言う。まず確かめるべきことは？', '補習がなくても点の低い生徒は上がったか（平均への回帰）。たとえば補習を受けなかった同じくらいの生徒とくらべる。', ['何もない。8点上がったのが証拠。', '先生がやさしかったか。', '2回目のテストがちがう曜日だったか。'], 'いちばん低い人を選ぶと、回帰だけでもある程度上がる。くらべる集団が要る。']]
    },
    lst9: {
      ...RD([['G. Udny Yule, "Notes on the Theory of Association of Attributes in Statistics" (1903)', 'https://zenodo.org/records/1431599', 50, 'Yule shows that two attributes can be associated within each group but not in the combined table, or the reverse. Find his example and explain it in plain words.', 'src'],
        ['G・ウドニー・ユール「統計における属性の関連の理論についての覚え書き」（1903・英語）', 'https://zenodo.org/records/1431599', 50, 'ユールは、2つの属性が各集団の中では関連するのに、合わせた表では関連しない（またはその逆）ことを示す。その例を見つけ、ふつうの言葉で説明する。', 'src']],
        tb('3.4', 'Contingency Tables', '3-4-contingency-tables', 16, 'How do you compute a conditional probability from a contingency table?', '分割表', '分割表から条件つき確率をどう計算するか。'),
        pr(3, 'section 3.4', 35)),
      px: [['Department A admits 80 of 100 men and 18 of 20 women. Department B admits 10 of 50 men and 40 of 150 women. Compute each department\'s admission rate by sex.', 'A: men 80%, women 90%. B: men 20%, women about 27%.', 'Women have the higher rate in both departments.'],
        ['Now combine both departments. What are the overall rates for men and women?', 'Men: 90 / 150 = 60%. Women: 58 / 170 ≈ 34%.', 'Combined, men look favoured: Simpson\'s paradox.'],
        ['Explain why the combined table reverses the result.', 'Most women applied to department B, which admits few people; most men applied to A, which admits many.', 'A hidden variable (which department) changes the comparison.'],
        ['A new drug looks worse overall, but better for both mild and severe patients. What might explain this?', 'Doctors may have given the new drug mostly to severe patients, who recover less often anyway.', 'Group composition can reverse an overall comparison.'],
        ['When you see a comparison of two groups, what question should you ask to guard against Simpson\'s paradox?', 'Are the groups similar in other ways that affect the outcome, and what happens within subgroups?', 'Always look for lurking variables.'],
        ['Is the combined result "wrong"? When is it the right number to use?', 'It is a correct description of the whole; it answers "what share of all applicants got in", but not "did departments treat men and women differently".', 'Each table answers a different question.']],
      pxj: [['学科 A は男100人中80人、女20人中18人を合格させた。学科 B は男50人中10人、女150人中40人。学科ごと・男女ごとの合格率を求める。', 'A：男80%、女90%。B：男20%、女約27%。', 'どちらの学科でも女の率のほうが高い。'],
        ['2つの学科を合わせる。男女の全体の合格率は？', '男：90 ÷ 150 ＝ 60%。女：58 ÷ 170 ≈ 34%。', '合わせると男が有利に見える。シンプソンのパラドックス。'],
        ['合わせた表で結果が逆になる理由を説明する。', '女の多くは、合格者の少ない学科 B に、男の多くは合格者の多い学科 A に応募したから。', 'かくれた変数（どの学科か）がくらべ方を変える。'],
        ['新しい薬は全体では悪く見えるが、軽い患者でも重い患者でもよい。何が説明しうるか。', '医師が新しい薬をおもに重い患者に使い、重い患者はもともと治りにくいのかもしれない。', '集団の組み立てが、全体のくらべを逆にしうる。'],
        ['2つの集団のくらべを見たとき、シンプソンのパラドックスを防ぐためにきくべき問いは？', '結果に効くほかの点で集団は似ているか。小さな集団の中ではどうか。', 'いつもかくれた変数をさがす。'],
        ['合わせた結果は「まちがい」か。どんなときに使うべき数か。', '全体の正しい記述。「応募者全体の何割が入ったか」には答えるが、「学科が男女をちがってあつかったか」には答えない。', '表ごとに答える問いがちがう。']],
      x: [['Hospital X has a higher overall death rate than hospital Y. But X receives far more critically ill patients. Within both low-risk and high-risk patients, X has lower death rates. Which hospital would you choose for a serious operation?', 'Hospital X, because it does better within each risk group; its overall rate is higher only because it treats sicker patients.', ['Hospital Y, because its overall rate is lower.', 'Either; the data are contradictory.', 'Neither; death rates mean nothing.'], 'Simpson\'s paradox: compare like with like by looking within subgroups.']],
      xj: [['病院 X は全体の死亡率が病院 Y より高い。しかし X はとても重い患者をずっと多く受け入れ、軽い患者でも重い患者でも X のほうが死亡率が低い。大きな手術ならどちらを選ぶか。', 'X。どの危険度の集団の中でも成績がよく、全体の率が高いのは重い患者が多いからにすぎない。', ['Y。全体の率が低いから。', 'どちらでも。データが矛盾している。', 'どちらもだめ。死亡率に意味はない。'], 'シンプソンのパラドックス：小さな集団の中で、似たものどうしをくらべる。']]
    },
    lst10: {
      ...RD([['"Student" (W. S. Gosset), "The Probable Error of a Mean", Biometrika 6 (1908): the introduction, Section I and the worked examples in the last section', 'https://www.york.ac.uk/depts/maths/histstat/student.pdf', 50, 'Why did Gosset, who tested barley and beer at the Guinness brewery, need a method for very small samples? What problem with the usual method did he point out?', 'src'],
        ['「スチューデント」（W・S・ゴセット）「平均の確率誤差」Biometrika 6（1908）：序論・第1節と最後の節の計算例（英語）', 'https://www.york.ac.uk/depts/maths/histstat/student.pdf', 50, 'ギネスの醸造所で大麦やビールを調べていたゴセットは、なぜとても小さな標本のための方法が必要だったか。ふつうの方法のどんな問題を指摘したか。', 'src']],
        tb('9.1', 'Null and Alternative Hypotheses', '9-1-null-and-alternative-hypotheses', 9, 'Write H0 and Ha for the lady tasting tea.', '帰無仮説と対立仮説', '紅茶を味わう婦人について H0 と Ha を書く。'),
        tb('9.2', 'Outcomes and the Type I and Type II Errors', '9-2-outcomes-and-the-type-i-and-type-ii-errors', 13, 'What are Type I and Type II errors in the tea test?', '結果と第1種・第2種の誤り', '紅茶の検定での第1種・第2種の誤りとは何か。'),
        tb('9.4', 'Rare Events, the Sample, Decision and Conclusion', '9-4-rare-events-the-sample-decision-and-conclusion', 14, 'What does a p-value mean, in the book\'s words and in yours?', 'まれなできごと・標本・判断と結論', 'p 値とは何か。本の言葉と自分の言葉で。'),
        pr(9, 'sections 9.1, 9.2 and 9.4', 35)),
      px: [['In Fisher\'s test there are 70 ways to choose which 4 of 8 cups had milk first. If the lady is only guessing, what is the chance she gets all 8 right?', '1 / 70 ≈ 1.4%.', 'Only one of the 70 equally likely choices is fully correct.'],
        ['Why did Fisher say the cups must be served in random order?', 'So that no pattern or clue (e.g. the order of preparation) could help her; then only real tasting ability explains success.', 'Randomisation is what makes the probability calculation valid.'],
        ['State the null hypothesis for the tea test in words.', 'The lady cannot tell the difference; her choices are guesses.', 'The null is the "nothing special" claim we try to reject.'],
        ['A study reports p = 0.03. What does that mean? What does it not mean?', 'If the null were true, results this extreme would happen about 3% of the time. It does not mean there is a 3% chance the null is true.', 'The p-value is about data given the null, not the null given the data.'],
        ['What would be a Type II error in the tea test?', 'Concluding she cannot tell the difference when in fact she can.', 'Small tests (only 8 cups) risk missing a real ability.'],
        ['How could you make the tea test more sensitive?', 'Use more cups (e.g. 20 with 10 of each), so a real skill would be easier to detect.', 'Larger samples increase power.']],
      pxj: [['フィッシャーの検定では、8杯のうちミルクが先の4杯の選び方が70通りある。婦人がただ当てずっぽうなら、8杯すべて当たる確率は？', '1 ÷ 70 ≈ 1.4%。', '同じくらいありうる70通りのうち、すべて正しいのは1通りだけ。'],
        ['フィッシャーはなぜ、カップをでたらめな順に出すべきだと言ったのか。', '用意した順などの手がかりが助けにならないように。そうすれば、当たったことは本当に味がわかる力でしか説明できない。', 'でたらめに並べることが、確率の計算を正しくする。'],
        ['紅茶の検定の帰無仮説を言葉で書く。', '婦人はちがいがわからず、選択は当てずっぽうである。', '帰無仮説は、しりぞけようとする「特別なことはない」という主張。'],
        ['ある研究が p ＝ 0.03 と報告した。何を意味し、何を意味しないか。', '帰無仮説が正しければ、これほど極端な結果は約3%しか起こらない。帰無仮説が正しい確率が3%という意味ではない。', 'p 値は「帰無仮説のもとでのデータ」の話で、「データのもとでの帰無仮説」ではない。'],
        ['紅茶の検定で第2種の誤りとは何か。', '本当はわかるのに、「わからない」と結論すること。', '8杯という小さな検定は、本物の力を見のがしやすい。'],
        ['紅茶の検定をもっと敏感にするには？', 'カップをふやす（たとえば各10杯、合計20杯）。本物の力が見つけやすくなる。', '大きな標本で検出力が上がる。']],
      x: [['A friend claims he can tell Coke from Pepsi. You test him with 2 cups, one of each, and he names both correctly. Is this good evidence?', 'No: a pure guesser would get both right 50% of the time; you need many more cups.', ['Yes, a perfect score proves the skill.', 'Yes, because two is enough for any test.', 'No, because taste tests can never be done.'], 'Fisher\'s logic: the test must make success by guessing very unlikely before it counts as evidence.']],
      xj: [['友だちがコーラ2種類を見分けられると言う。それぞれ1杯ずつ、2杯でためすと両方当てた。よい証拠か。', 'いいえ。当てずっぽうでも50%で両方当たる。もっと多くのカップが要る。', ['はい。満点は力の証拠。', 'はい。どんな検定も2杯で十分。', 'いいえ。味の検定はできない。'], 'フィッシャーの考え：当てずっぽうで当たることがとても起こりにくい検定にしてはじめて証拠になる。']]
    },
    lst11: {
      ...RD([['Craig M. Bennett et al., "Neural Correlates of Interspecies Perspective Taking in the Post-Mortem Atlantic Salmon" (poster, 2009)', 'https://prefrontal.org/files/posters/Bennett-Salmon-2009.pdf', 12, 'What did the authors find with uncorrected statistics, and what happened after they corrected for multiple comparisons?', 'src'],
        ['クレイグ・M・ベネットほか「死んだ大西洋サケの、種をこえた視点取得の神経相関」（ポスター、2009・英語）', 'https://prefrontal.org/files/posters/Bennett-Salmon-2009.pdf', 12, '補正なしの統計で何が見つかり、多重比較の補正をすると何が起こったか。', 'src']],
        [['John P. A. Ioannidis, "Why Most Published Research Findings Are False", PLoS Medicine (2005)', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1182327/', 50, 'Which conditions make a published finding less likely to be true, according to Ioannidis? Choose three and explain them.', 'src'],
        ['ジョン・P・A・イオアニディス「なぜ発表された研究結果の多くはまちがいなのか」PLoS Medicine（2005・英語）', 'https://pmc.ncbi.nlm.nih.gov/articles/PMC1182327/', 50, 'イオアニディスによると、どんな条件で発表された結果が本当である見こみが下がるか。3つ選んで説明する。', 'src']],
        tb('9.2', 'Outcomes and the Type I and Type II Errors (reread with many tests in mind)', '9-2-outcomes-and-the-type-i-and-type-ii-errors', 13, 'If α = 0.05 is the chance of a Type I error in one test, what happens to that chance across many tests?', '結果と第1種・第2種の誤り（検定が多い場合を考えて読み直す）', 'α ＝ 0.05 が1回の検定の第1種の誤りの確率なら、検定が多いとその確率はどうなるか。'),
        pr(9, 'sections 9.2 and 9.4', 35)),
      px: [['If you run 20 independent tests at the 5% level when nothing is really going on, how many "significant" results do you expect?', 'About 1 (20 × 0.05).', 'Many tests produce some false positives by chance.'],
        ['What is the chance of at least one false positive among those 20 tests?', '1 − 0.95^20 ≈ 0.64, about 64%.', 'The family-wise error rate grows quickly with the number of tests.'],
        ['The Bonferroni correction divides 0.05 by the number of tests. What threshold would you use for 20 tests?', '0.05 / 20 = 0.0025.', 'A stricter threshold controls the chance of any false positive.'],
        ['A nutrition study tests 30 foods against 10 diseases and reports "tomatoes linked to lower asthma". Why be cautious?', '300 comparisons were made; about 15 would be "significant" by chance alone.', 'Report how many tests were done.'],
        ['What is "p-hacking"? Give an example.', 'Trying many analyses and reporting only the ones that give p < 0.05, e.g. removing some participants until the result is significant.', 'Hidden flexibility inflates false positives.'],
        ['Name one practice that protects against these problems.', 'Pre-registration: publishing the hypothesis and analysis plan before collecting data; or replication.', 'Deciding in advance removes hidden choices.']],
      pxj: [['本当は何も起きていないとき、5%の水準で独立な検定を20回すると、「有意」はいくつ出ると予想されるか。', '約1つ（20 × 0.05）。', '検定が多いと、偶然のにせの陽性が出る。'],
        ['その20回で、少なくとも1つにせの陽性が出る確率は？', '1 − 0.95^20 ≈ 0.64、約64%。', '検定の数がふえると、どれかでまちがう確率はすぐに大きくなる。'],
        ['ボンフェローニ補正は0.05を検定の数でわる。20回ならどの基準を使うか。', '0.05 ÷ 20 ＝ 0.0025。', 'きびしい基準で、どれかでにせの陽性が出る確率をおさえる。'],
        ['栄養の研究が、食べ物30種と病気10種を調べ、「トマトがぜんそくの少なさと関係」と報告した。なぜ注意すべきか。', '300回くらべている。偶然だけで約15が「有意」になる。', '何回検定したかを報告する。'],
        ['「p ハッキング」とは何か。例をあげる。', 'たくさんの分析をためし、p < 0.05 になったものだけを報告すること。たとえば有意になるまで参加者を少しずつのぞく。', 'かくれた自由が、にせの陽性をふやす。'],
        ['こうした問題を防ぐやり方を1つあげる。', '事前登録：データを集める前に仮説と分析の計画を公開する。または追試。', '前もって決めると、かくれた選択がなくなる。']],
      x: [['A company tests 40 versions of a web page against the old one and finds that version 27 raised clicks with p = 0.04. It plans to switch all pages to version 27. What should it do first?', 'Re-test version 27 on new visitors (or correct for 40 comparisons) before switching.', ['Switch immediately, since p < 0.05.', 'Test 40 more versions.', 'Report p = 0.04 as proof in an advertisement.'], 'With 40 tests, about 2 are expected to pass at 5% by chance; a fresh test or correction is needed.']],
      xj: [['会社がウェブページを40版、古い版とくらべ、27番目の版がクリックをふやした（p ＝ 0.04）。すべてのページを27番目に変えるつもりだ。まず何をすべきか。', '変える前に、新しい訪問者で27番目をもう一度ためす（または40回のくらべを補正する）。', ['p < 0.05 なのですぐ変える。', 'さらに40版ためす。', '広告で p ＝ 0.04 を証拠として出す。'], '40回ためすと、偶然だけで約2つが5%の基準を通る。新しいためしか補正が要る。']]
    },
    lst12: {
      ...RD([['Mark Twain, Chapters from My Autobiography, Chapter XX (1906–07)', 'https://www.gutenberg.org/ebooks/19987', 30, 'Twain quotes "lies, damned lies, and statistics" while describing his own writing statistics. How did his numbers mislead even himself?', 'src'],
        ['マーク・トウェイン『自伝の章』第20章（1906〜07・英語）', 'https://www.gutenberg.org/ebooks/19987', 30, 'トウェインは、自分の書く量の統計の話の中で「うそ、ひどいうそ、そして統計」を引く。自分の数字が自分自身をどう誤らせたか。', 'src']],
        tb('1.4', 'Experimental Design and Ethics', '1-4-experimental-design-and-ethics', 25, 'What are explanatory, response and lurking variables? Which ethical problems in statistics does the book describe?', '実験の計画と倫理', '説明変数・応答変数・ひそむ変数とは何か。本はどんな統計の倫理の問題を書いているか。'),
        tb('2.1', 'Stem-and-Leaf Graphs (Stemplots), Line Graphs, and Bar Graphs', '2-1-stem-and-leaf-graphs-stemplots-line-graphs-and-bar-graphs', 25, 'When is a bar graph appropriate, and where should its vertical axis start?', '幹葉図・折れ線・棒グラフ', '棒グラフが合うのはどんなときか。縦の軸はどこから始めるべきか。'),
        pr(1, 'section 1.4', 30)),
      px: [['Sales rose from 100 to 104. A chart\'s axis starts at 99. How tall does the 104 bar look compared with the 100 bar?', 'The bars show 1 and 5 units above the axis, so 104 looks 5 times as tall, although the real increase is 4%.', 'A cut axis exaggerates small changes.'],
        ['A headline says "Crime doubled!" — from 2 cases to 4 in a small town. What extra information do you need?', 'The base size and the usual year-to-year variation; with tiny counts, doubling can be chance.', 'Relative change hides small absolute numbers.'],
        ['A drug "cuts the risk of disease by 50%". The risk fell from 2 in 1,000 to 1 in 1,000. State the absolute risk reduction.', '1 in 1,000 (0.1 percentage points).', 'Relative risk sounds bigger than absolute risk.'],
        ['"9 out of 10 dentists recommend our toothpaste." What questions should you ask?', 'How many dentists were asked, how were they chosen, and what exactly was the question (e.g. "this or other brands")?', 'Small or hand-picked samples and vague questions mislead.'],
        ['A chart shows two lines with two different vertical axes, one on each side. Why can this mislead?', 'By choosing the scales, the maker can make the lines seem to move together or cross wherever they like.', 'Dual axes allow arbitrary visual correlations.'],
        ['Rewrite the misleading statement "Sales are up 300%!" (from 1 unit to 4) into an honest one.', '"Sales rose from 1 unit to 4 units."', 'Give the actual numbers when the base is small.']],
      pxj: [['売上が100から104に上がった。グラフの軸は99から始まる。104の棒は100の棒の何倍の高さに見えるか。', '軸からの高さは1と5なので、104は5倍の高さに見える。本当のふえ方は4%。', '切った軸は小さな変化を大げさにする。'],
        ['見出しに「犯罪が2倍に！」。小さな町で2件から4件。ほかにどんな情報が要るか。', 'もとの数と、ふだんの年ごとのばらつき。数がとても小さいと、2倍は偶然でありうる。', '割合の変化は、小さな実数をかくす。'],
        ['ある薬が「病気の危険を50%減らす」。危険は1,000人に2人から1,000人に1人になった。絶対的な危険の減り方を書く。', '1,000人に1人（0.1ポイント）。', '相対的な危険は、絶対的な危険より大きく聞こえる。'],
        ['「歯医者の10人に9人が、わが社の歯みがきをすすめます」。何をきくべきか。', '何人にきいたか、どう選んだか、問いは正確に何だったか（「これかほかのブランドか」など）。', '小さな、または選んだ標本とあいまいな問いは誤らせる。'],
        ['左右にちがう縦軸を持つ2本の線のグラフ。なぜ誤らせうるのか。', '目盛りを選べば、作る人は線がいっしょに動くようにも、好きな所で交わるようにも見せられる。', '2つの軸は、見た目の相関を自由に作れる。'],
        ['誤らせる「売上300%アップ！」（1個から4個）を、正直な言い方に書きかえる。', '「売上が1個から4個になった」。', 'もとが小さいときは、実際の数を示す。']],
      x: [['A political ad shows a bar chart of unemployment: 4.0% for the rival party\'s last year and 4.4% now, but the bars look like one is three times taller than the other. What is the most likely trick?', 'The vertical axis does not start at zero.', ['The data must be fake.', 'Bar charts cannot show percentages.', 'The colours are misleading.'], 'Cutting the axis turns a small difference into a large visual one.']],
      xj: [['政党の広告が失業率の棒グラフを出した。相手の党の最後の年4.0%、いま4.4%なのに、棒は一方が3倍の高さに見える。いちばんありそうなしかけは？', '縦軸が0から始まっていない。', ['データがにせもの。', '棒グラフは割合を示せない。', '色が誤らせている。'], '軸を切ると、小さな差が見た目では大きな差になる。']]
    },
    lst13: {
      ...RD([['Donald T. Campbell, "Assessing the Impact of Planned Social Change" (1976): the section "Corrupting Effect of Quantitative Indicators"', 'https://journals.sfu.ca/jmde/index.php/jmde_1/article/view/297', 22, 'State "Campbell\'s law" in your own words. Which examples does Campbell give of indicators that were corrupted once people were judged by them?', 'src'],
        ['ドナルド・T・キャンベル「計画された社会の変化の影響を評価する」（1976）「数の指標の腐敗の効果」の節（英語）', 'https://journals.sfu.ca/jmde/index.php/jmde_1/article/view/297', 22, '「キャンベルの法則」を自分の言葉で書く。人がその数で評価されるようになると指標が腐る例として、何をあげているか。', 'src']],
        tb('12.4', 'Testing the Significance of the Correlation Coefficient', '12-4-testing-the-significance-of-the-correlation-coefficient', 22, 'Why can a correlation be "significant" but too weak to be useful?', '相関係数の有意性の検定', '相関が「有意」でも、弱すぎて役に立たないことがあるのはなぜか。'),
        tb('12.5', 'Prediction', '12-5-prediction', 7, 'Why is predicting outside the range of the data (extrapolation) risky?', '予測', 'データの範囲の外を予測すること（外挿）が危ないのはなぜか。'),
        pr(12, 'sections 12.4–12.5', 40)),
      px: [['A player has 150 hits in 500 at-bats and 60 walks. Compute the batting average and a simple on-base percentage (hits + walks) / (at-bats + walks).', 'Average = 150 / 500 = .300. OBP = 210 / 560 = .375.', 'OBP counts every way of reaching base, which helps score runs.'],
        ['Why did the A\'s value on-base percentage more than other teams did?', 'It predicted runs well, but the market paid little for it, so good on-base players were cheap.', 'Find measures that predict the goal and are undervalued.'],
        ['A call centre rewards staff for short calls. What might happen to customer problems?', 'Staff may end calls quickly without solving problems, so customers call back more.', 'Campbell\'s law: measured targets get gamed.'],
        ['Suggest a better measure for the call centre.', 'Share of problems solved on the first call, checked by customer follow-up.', 'Measure the real goal, not an easy proxy.'],
        ['A school is judged only by its pass rate. Name one way the number could rise without students learning more.', 'Discouraging weak students from taking the exam, or teaching only to the test.', 'When a measure becomes a target, it can stop measuring.'],
        ['Before using data to judge people, what two questions should a manager ask?', 'Does this measure actually predict the goal? How could people raise it without improving the goal?', 'Validity and gaming both matter.']],
      pxj: [['ある選手は500打数150安打、四球60。打率と、かんたんな出塁率（安打 ＋ 四球）÷（打数 ＋ 四球）を計算する。', '打率 ＝ 150 ÷ 500 ＝ .300。出塁率 ＝ 210 ÷ 560 ＝ .375。', '出塁率は塁に出るすべての方法を数え、点につながる。'],
        ['アスレチックスは、なぜほかのチームより出塁率を重んじたのか。', '点をよく予測するのに、市場ではあまり評価されず、出塁のうまい選手が安かったから。', 'ゴールを予測し、低く見られている指標をさがす。'],
        ['コールセンターが、通話の短さで社員を評価する。お客の問題はどうなりうるか。', '社員が問題を解かずに早く電話を切り、お客がまたかけてくるようになりうる。', 'キャンベルの法則：測られる目標は、ごまかされる。'],
        ['コールセンターのよりよい指標を提案する。', '1回の電話で問題が解けた割合を、あとでお客に確かめて測る。', 'かんたんな代わりではなく、本当のゴールを測る。'],
        ['ある学校が合格率だけで評価される。生徒の学びがふえなくても数字が上がる方法を1つあげる。', '力の弱い生徒に受験させないようにする、試験に出ることだけを教える。', '指標が目標になると、測る力を失うことがある。'],
        ['データで人を評価する前に、管理職がきくべき2つの問いは？', 'この指標は本当にゴールを予測するか。ゴールをよくせずに指標を上げる方法はあるか。', '正しく測れることと、ごまかしの両方が大事。']],
      x: [['A city pays bus drivers a bonus for being on time at each stop. Soon buses are "on time" more often, but complaints rise that buses skip waiting passengers. What does this illustrate?', 'Campbell\'s law: once a number is used for rewards, people change behaviour to raise the number rather than the real goal.', ['Regression to the mean.', 'The birthday problem.', 'Simpson\'s paradox.'], 'The measure (on-time arrival) was pursued at the expense of the goal (serving passengers).']],
      xj: [['市が、各停留所に時間どおり着いたバスの運転手にボーナスを出した。すぐに「時間どおり」はふえたが、待っている客を乗せずに通りすぎるという苦情がふえた。これは何を示すか。', 'キャンベルの法則：数がほうびに使われると、人は本当のゴールではなく数を上げるように行動を変える。', ['平均への回帰。', '誕生日の問題。', 'シンプソンのパラドックス。'], '指標（時間どおりに着く）が、ゴール（客を運ぶ）をぎせいにして追われた。']]
    },
    lst14: {
      ...RD([['Max Roser, "The short history of global living conditions and why it matters that we know it", Our World in Data', 'https://ourworldindata.org/a-history-of-global-living-conditions', 36, 'Pick two of the long-run charts (poverty, child mortality, literacy, education…). What changed over 200 years, and why does Roser think people underestimate this progress?', 'src'],
        ['マックス・ローザー「世界の暮らしの短い歴史と、それを知ることが大事な理由」Our World in Data（英語）', 'https://ourworldindata.org/a-history-of-global-living-conditions', 36, '長い期間のグラフ（貧困・子どもの死亡・識字・教育など）から2つ選ぶ。200年で何が変わったか。ローザーはなぜ人がこの進歩を低く見積もると考えるか。', 'src']],
        tb('1.2', 'Data, Sampling, and Variation in Data and Sampling (reread the part on sampling bias)', '1-2-data-sampling-and-variation-in-data-and-sampling', 20, 'How do news and memory work like a biased sample of the world?', 'データ・標本抽出・ばらつき（標本のかたよりの部分を読み直す）', 'ニュースと記憶は、世界のかたよった標本のようにどう働くか。'),
        tb('2.2', 'Histograms, Frequency Polygons, and Time Series Graphs (time series part)', '2-2-histograms-frequency-polygons-and-time-series-graphs', 20, 'Draw a time series sketch of one indicator from Our World in Data and describe its trend.', 'ヒストグラム・度数折れ線・時系列のグラフ（時系列の部分）', 'Our World in Data の指標を1つ選んで時系列の図をかき、傾向を説明する。'),
        pr(2, 'the time series exercises', 30)),
      px: [['Extreme poverty fell from about 36% of the world in 1990 to about 9% around 2019. By how many percentage points, and by what percentage?', 'By about 27 percentage points, a fall of about 75% of the original share.', 'Percentage points and percent are different measures.'],
        ['Why might people in rich countries do worse than chance on Rosling\'s questions?', 'They rely on old school knowledge and dramatic news, which form a biased sample of the world.', 'Systematic bias is worse than random guessing.'],
        ['A news site reports a plane crash on the front page every time one happens. How can this distort beliefs about air travel?', 'Rare dramatic events become memorable, so people overestimate their frequency.', 'Availability bias: what is easy to recall feels common.'],
        ['Both statements can be true: "The world is much better" and "The world is still bad". Explain with child mortality.', 'Child mortality fell from about 43% in 1800 to under 5% today, yet millions of children still die each year.', 'Trend and level answer different questions.'],
        ['Before believing a claim about the world, which three facts should you check?', 'The source of the data, the trend over time (not one year), and the size (counts vs. rates).', 'Good habits guard against both pessimism and optimism bias.'],
        ['Give one reason long-run charts can hide important differences.', 'A world average can hide regions or groups that are falling behind.', 'Averages need to be broken down (recall Simpson and spread).']],
      pxj: [['極度の貧困は、世界の約36%（1990年）から約9%（2019年ごろ）に下がった。何ポイント、何パーセント下がったか。', '約27ポイント、もとの割合の約75%が減った。', 'ポイントとパーセントはちがう量。'],
        ['豊かな国の人が、ロスリングの問いで当てずっぽうより悪い点をとるのはなぜか。', '古い学校の知識や劇的なニュースにたより、それが世界のかたよった標本になっているから。', 'かたよった誤りは、でたらめよりも悪い。'],
        ['ニュースサイトが、飛行機事故があるたびに1面に出す。これは空の旅についての考えをどうゆがめうるか。', 'まれで劇的なできごとが記憶に残り、起こる回数を多く見積もる。', '利用しやすさのかたより：思い出しやすいことはよく起こるように感じる。'],
        ['「世界はずっとよくなった」と「世界はまだ悪い」は両方正しくありうる。子どもの死亡で説明する。', '子どもの死亡は1800年の約43%からいまの5%未満に下がったが、それでも毎年何百万人もの子どもが亡くなっている。', '傾向と水準は、ちがう問いに答える。'],
        ['世界についての主張を信じる前に確かめるべき3つは？', 'データの出どころ、時間による傾向（1年だけでなく）、大きさ（数か率か）。', 'よい習慣は、悲観と楽観の両方のかたよりを防ぐ。'],
        ['長い期間のグラフが、大事なちがいをかくしうる理由を1つあげる。', '世界の平均は、取り残されている地域や集団をかくしうる。', '平均は分けて見る必要がある（シンプソンとちらばりを思い出す）。']],
      x: [['A friend says, "Global life expectancy has barely changed; people lived to 70 in the past too." What is the best way to check?', 'Look at a long-run time series from a reliable source (e.g. Our World in Data), which shows about 30 years in 1800 and over 70 today.', ['Ask other friends what they think.', 'Look at one country\'s figure for one year.', 'Assume it is true because older people say so.'], 'Beliefs about trends should be checked with long-run data, not impressions.'],
        ['A report says, "The number of people in extreme poverty in a region rose from 10 million to 12 million." The region\'s population rose from 50 million to 80 million. What happened to the poverty rate?', 'It fell, from 20% to 15%.', ['It rose by 20%.', 'It stayed the same.', 'It cannot be calculated.'], 'Counts and rates can move in opposite directions when the population grows.']],
      xj: [['友だちが「世界の平均寿命はほとんど変わっていない。昔も70歳まで生きた」と言う。確かめるいちばんよい方法は？', '信頼できる出どころの長い期間の時系列（Our World in Data など）を見る。1800年は約30歳、いまは70歳以上。', ['ほかの友だちにどう思うかきく。', '1つの国の1年の数字を見る。', '年配の人がそう言うので本当だと思う。'], '傾向についての考えは、印象ではなく長い期間のデータで確かめる。'],
        ['報告に「ある地域で極度の貧困の人が1,000万人から1,200万人にふえた」とある。地域の人口は5,000万から8,000万にふえた。貧困の割合はどうなったか。', '下がった。20%から15%へ。', ['20%上がった。', '変わらない。', '計算できない。'], '人口がふえると、数と率は逆に動きうる。']]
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
TW_EDB('sta110', '2027-02', {
  "lst1": { q: {
    0: "Most soldiers died in battle, and the hospital records showed few deaths from illness at all.",
    1: "Charts were cheaper to print than long tables, and the army had very little paper left.",
    2: "Statistics is mainly about counting things exactly, while the meaning is left to politicians to decide.",
    3: "Close the school for a week straight away, then count how many students come back healthy afterwards",
    4: "They showed that most deaths happened in battle, so the army needed more soldiers and better weapons."
  }, x: {
    0: "Add more pages with every single accident listed, so that council members can see all the details",
    1: "Agree, because 300 deaths is clearly more than 250 deaths, and the number of people living in the city does not change the risk on each road.",
    2: "Pie charts should never have more than two or three slices; with twelve, it should be redrawn as a 3-D pie so each slice is visible."
  } },
  "lst2": { q: {
    1: "The value that appears most often when all the numbers are counted up together",
    4: "Only when there is one very rich person in the group who pulls both numbers up together"
  }, x: {
    0: "How many people have downloaded the app so far, and is it the most popular app in the store?"
  } },
  "lst3": { q: {
    0: "The river was deep everywhere, so the average told him nothing at all about it.",
    1: "How many values there are in the data set, counted from the smallest to the largest",
    2: "The average is too high, so it should be lowered again.",
    4: "One city must be reporting the wrong average, since equal averages always feel the same."
  }, x: {
    0: "The test had exactly the same number of questions as last time, and the time limit was also the same",
    1: "Fund B, because its best years are much higher, so over twenty years it will always give the retiree more money."
  } },
  "lst4": { q: {
    4: "The middle guess always came from the most experienced butcher at the fair, so it was the most trusted."
  }, x: {
    0: "The boss says a number first, then everyone discusses it together until the whole team agrees on one value"
  } },
  "lst5": { q: {
    1: "Most people are born in summer, so birthdays bunch together more than we expect.",
    3: "Agree that it is cheating, because winning twice in one year is impossible unless someone helped the winner"
  }, x: {
    0: "What is the stranger's full name and job, and did you two ever meet each other at school back then?",
    1: "Yes: 40 is much smaller than 365, so the chance of a shared birthday is only about 11%."
  } },
  "lst6": { q: {
    0: "A casino paid him to test whether its coins were fair before it opened.",
    3: "The 5.0 from 3 reviews, because a perfect score shows that every customer was happy",
    4: "They win almost every single bet, because the games are set up so that players can never get a winning hand."
  }, x: {
    0: "Use it in every school now, because 100 percent of the students improved, which is the best possible result"
  } },
  "lst7": { q: {
    0: "Photos of tank factories taken by spies flying over Germany",
    1: "It was about ten times larger than the reports.",
    2: "Spies and rumors are always right in the end, so statisticians should simply trust what they report.",
    3: "There are exactly 103 bikes, because the highest number seen must be the last one",
    4: "Germany hid all of its tank factories underground, so no one could count them at all."
  }, x: {
    0: "Ask a rumor website or a former employee how many customers they think the rival has"
  } },
  "lst8": { q: {
    4: "It makes the graph impossible to draw, so the summary numbers must be used instead."
  }, x: {
    0: "The link is proven for every student, so all students should study 20 hours a week",
    1: "Whether the tutors were friendly and well liked, since students always score higher with teachers they like, so a survey of the students' feelings is enough."
  } },
  "lst9": { q: {
    1: "The data were made up by the university to make the numbers look better.",
    2: "A pattern that is the same in every group must also be exactly the same when they are added together.",
    3: "Count each hospital's beds and doctors, and choose the one with the most of both",
    4: "How old they were when they first applied"
  }, x: {
    0: "The data must be fake, because a pattern cannot be different in the parts and in the whole",
    1: "Hospital Y, because its overall death rate is lower, and the overall rate is the only number that really matters for a patient."
  } },
  "lst10": { q: {
    1: "So the test would be finished faster and the tea would not get cold.",
    3: "Let him choose which cups to taste and how many, so that he feels relaxed and can show his very best skill",
    4: "So that the test can be finished faster and with fewer cups or people needed."
  }, x: {
    0: "The new ad was too short to explain the product properly, so the company should make it longer and test it again",
    1: "Yes: a perfect score of two out of two proves the skill, so no more cups are needed."
  } },
  "lst11": { q: {
    0: "A living dog that was trained to lie still",
    1: "The salmon was still able to see and react to the photos it was shown.",
    3: "Are blueberries cheap and easy to find in every season of the year, in every country?",
    4: "It was only a joke with no real lesson, but it won because scanning a dead fish is very unusual."
  }, x: {
    0: "Change the button color on every page right away, since the test already showed a clear result",
    1: "Switch all pages to version 27 at once, since p = 0.04 is below 0.05 and so proves it works."
  } },
  "lst12": { q: {
    0: "A chart with lots of bright colors so that people notice it",
    2: "Is the number large, and is it printed in a big font?",
    4: "Percentages are always more accurate than real numbers, so good reports should only ever use them."
  } },
  "lst13": { q: {
    0: "No stadium of their own, so they played away",
    2: "Scouts who watch players closely are always right about who will become a star.",
    3: "What do other big companies measure, so that we can simply copy their rules exactly?",
    4: "They wanted to play for free because they loved the game far more than they loved money."
  }, x: {
    1: "Simpson's paradox: a pattern in the combined data reverses inside each group, so the drivers only looked faster overall than they were."
  } },
  "lst14": { q: {
    0: "It roughly doubled over the last twenty years.",
    1: "He had studied apes before he became a doctor.",
    2: "The news is always correct about the world, so we only need to read more news.",
    3: "Agree, since many crashes in the news must mean flying is the most dangerous way to travel",
    4: "The world never really changes, so old knowledge is still true today."
  }, x: {
    0: "Yes, the world is getting better, so there is nothing left to worry about at all",
    1: "Ask several older friends and relatives what they remember, since people who lived long ago always know best how long people lived back then."
  } }
}, {
  "lst1": { q: {
    3: "すぐに学校を1週間休みにして、そのあとで元気にもどってきた生徒の数だけを数える",
    4: "死者のほとんどが戦いの中で出ていて、兵士をもっとふやす必要があると示したから。"
  }, x: {
    0: "すべての事故を1件ずつのせたページをもっとふやし、議員がこまかいところまで全部見られるようにする",
    1: "賛成する。死者は300人で250人より多い。人口がどれだけふえても、死者の数がふえたのだから、道路1本1本の危険は上がったとはっきり言える。",
    2: "円グラフは2〜3切れまでにすべきなので、12切れなら立体の円グラフにして、1切れずつ見やすくすればよい。"
  } },
  "lst2": { q: {
    0: "ほとんど変わらない。1人だけでは平均は動かないから。",
    1: "いちばん多く出てくる値で、全員の答えを数えて決める",
    4: "とても高い値の人がひとりいて、どちらの数もいっしょに引き上げるとき"
  }, x: {
    0: "これまでに何人がアプリを入れたか。アプリの店でいちばん人気があるか？"
  } },
  "lst3": { q: {
    0: "川がどこもとても深くて、平均では何も分からなかったから。",
    1: "データの中にある値の数を、小さい順にすべて数えたもの",
    2: "平均が高すぎるので、もう一度計算し直すべきだということ。",
    4: "平均が同じなら感じ方も同じはずなので、片方の町の数がまちがっているから。"
  }, x: {
    0: "テストの問題の数も、時間の長さも、出た範囲も、前回とまったく同じだった",
    1: "B。いちばんよい年の成績がずっと高いので、20年でかならず多くのお金がもらえる。"
  } },
  "lst4": { q: {
    4: "真ん中の答えは、市でいちばん経験のある肉屋のものだったので、いちばん信用できたから。"
  } },
  "lst5": { q: {
    1: "ほとんどの人が夏に生まれるので、誕生日は思ったより集まりやすいから。",
    3: "ずるだと賛成する。1年に2回も当たるのは、だれかが手をかさなければまずありえないから"
  }, x: {
    0: "その人の名前と仕事は何か？　小学校のころ、2人は同じクラスで会ったことがあるか？"
  } },
  "lst6": { q: {
    4: "1回1回のかけのほとんどに勝つから。お客が勝てる手は、はじめから出ないように作られている。"
  }, x: {
    0: "4人の100%がよくなったので、いちばんよい結果だと考え、すぐにすべての学校で使う"
  } },
  "lst7": { q: {
    0: "ドイツの上を飛んだスパイがとった戦車工場の写真",
    2: "最後にはスパイとうわさがいつも正しいので、統計学者はその報告をそのまま信じればよい。",
    3: "ちょうど103台。見た中でいちばん大きい番号が最後だから",
    4: "ドイツが戦車工場をすべて地下にかくしていて、だれも数えることができなかったから。"
  }, x: {
    0: "うわさのサイトや前にそこで働いていた人に、客がどれくらいいると思うか聞く"
  } },
  "lst8": { q: {
    0: "まったく同じ形の図と同じ点",
    3: "平均とばらつきをもう一度計算して、同じ数になるか確かめる",
    4: "図がかけなくなるので、まとめの数だけを使うしかなくなるから。"
  }, x: {
    0: "関係は全員について証明されたので、全員が20時間勉強すべきだ",
    1: "補習の先生がやさしく、生徒に好かれていたか。好きな先生だと点はいつも上がるので、生徒の気持ちを聞くアンケートだけで十分。"
  } },
  "lst9": { q: {
    1: "大学が数をよく見せるために、データの一部を作っていたこと。",
    2: "どのグループでも同じパターンなら、合わせたデータでもかならずまったく同じになること。",
    3: "それぞれの病院のベッドと医者の数を数えて、多い方をえらぶ",
    4: "応募したときの年れいと出身地"
  }, x: {
    0: "部分と全体でパターンが逆になることは決してないので、データはうそにちがいない",
    1: "Y。全体の死亡率がXより低い。患者にとって本当に大事なのは、重さに関係なく病院全体の率だけだから。"
  } },
  "lst10": { q: {
    1: "テストを早く終わらせて、出したお茶が冷めないようにするため。",
    3: "どのカップを何杯飲むか本人にえらばせて、落ちついていちばんよい力を出せるようにする",
    4: "テストを早く終わらせ、カップや人の数を少なくできるようにするため。"
  }, x: {
    0: "新しい広告が短すぎて、商品のよさが十分に伝わっていなかったので、もっと長くすべきだった",
    1: "はい。2杯とも当たった満点なので、見分ける力があるとはっきり言える。これ以上ためす必要はない。"
  } },
  "lst11": { q: {
    1: "死んだ魚でも、見せられた写真をまだ目で見て、人の気持ちを理解できたから。",
    3: "ブルーベリーは安くて、1年中どこの店でもかんたんに買える食べ物か？　味はおいしいか？",
    4: "教えのないただの冗談だったが、死んだ魚を機械で写したのがとてもめずらしかったから。"
  }, x: {
    0: "テストではっきり結果が出たので、すぐにすべてのページのボタンの色を同じように変え、ほかの49か所も元にもどす",
    1: "すぐにすべてのページを27番目に変える。p ＝ 0.04 は0.05より小さいので、効くと証明された。"
  } },
  "lst12": { q: {
    0: "明るい色をたくさん使って、目立つようにしたグラフ",
    2: "数は大きいか。それは目立つ大きな字でのっているか。",
    4: "パーセントは本当の数よりいつも正確なので、よい報告はパーセントだけで十分で、本当の数は要らないから。"
  } },
  "lst13": { q: {
    0: "自分たちの球場がなく、いつもよそで試合をした",
    2: "選手をよく見るスカウトの目が、いつもいちばん正しい。",
    4: "お金より野球がずっと好きで、ただでも試合に出たがった選手ばかりだったから。"
  }, x: {
    1: "平均への回帰：ボーナスのあと、たまたまよかった時間がふつうにもどり、苦情もそれでたまたまふえただけ。"
  } },
  "lst14": { q: {
    0: "極度の貧困のわりあいは、ほぼ2倍になった。",
    2: "世界の問題はもうほとんどすべて解決していて、心配することは何も残っていない。",
    3: "ニュースに多く出るので、飛行機がいちばん危ない乗りものだと賛成する",
    4: "世界はほとんど変わらないので、昔の古い知識でも今もそのまま正しいから。"
  }, x: {
    0: "そう、世界はどんどんよくなっているので、もう心配することは何もない。データを見る必要もない",
    1: "昔を知っているお年よりに何人か聞く。長く生きた人のほうが、昔の人がどれだけ長く生きたかを、どの本や表よりもいちばんよく知っているから。",
    2: "上がった。20%から25%へ。"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('sta110', '2027-02', {
  "lst1": {"now":["A health dashboard shows infection rates as a chart instead of a long table.","Nightingale's rose diagram showed that most soldiers died of preventable disease. A clear chart can still change decisions faster than pages of numbers."],"nowj":["健康のダッシュボードが、長い表でなくグラフで感染率を見せる。","ナイチンゲールのバラの図は、多くの兵士が防げる病気で死んだと示した。わかりやすい図は今も、何ページもの数字より早く決定を変えうる。"]},
  "lst2": {"now":["A report on \"average salary\" in a company makes most workers feel underpaid.","One very large value pulls the mean up, while the median stays in the middle. Reports on income and house prices still often use the median for this reason."],"nowj":["会社の「平均給料」の報告を見て、多くの社員が自分は少ないと感じる。","とても大きな値が1つあると平均は上がるが、中央値は真ん中にとどまる。収入や住宅価格の報告は今も、そのため中央値を使うことが多い。"]},
  "lst3": {"now":["A beach is \"safe on average,\" but one spot has a strong current.","An average hides the spread, and the extreme parts can be dangerous. Risk still depends on variation, not only on the mean."],"nowj":["浜辺は「平均すると安全」でも、1か所に強い流れがある。","平均はばらつきをかくし、極端な部分が危ないことがある。リスクは今も、平均だけでなくばらつきで決まる。"]},
  "lst4": {"now":["A prediction market or a crowd of online guesses estimates an election result.","Galton found the average of many guesses close to the ox's true weight. Combining many independent views can still beat single experts."],"nowj":["予測市場やネットのたくさんの予想が、選挙の結果を見積もる。","ゴルトンは、たくさんの予想の平均が牛の本当の重さに近いと見つけた。独立した多くの見方を合わせると、今も1人の専門家に勝てることがある。"]},
  "lst5": {"now":["Two people in your class of thirty share a birthday, and everyone is surprised.","With 23 people, the chance of a shared birthday is over 50% because there are many pairs. Our gut still underestimates how often coincidences happen."],"nowj":["30人のクラスで2人の誕生日が同じで、みんなおどろく。","23人いれば組み合わせが多いので、同じ誕生日の確率は50%をこえる。直感は今も、偶然の一致がどれだけ起こるかを低く見る。"]},
  "lst6": {"now":["A new player has a lucky streak in the first few games, then cools off.","Kerrich's 10,000 flips showed the share of heads settles near half only in the long run. Small samples still swing more than large ones."],"nowj":["新しい選手が最初の数試合で運よく活躍し、そのあと落ちつく。","ケリッヒの1万回のコイン投げは、表の割合は長く続けて初めて半分に近づくと示した。小さな標本は今も、大きな標本よりゆれる。"]},
  "lst7": {"now":["Analysts estimate how many phones a company sold from serial numbers found online.","The Allies estimated German tank production from serial numbers more accurately than spies. Smart estimation from samples is still used in business and research."],"nowj":["分析者が、ネットで見つけた製造番号からある会社のスマホの販売台数を見積もる。","連合国は製造番号から、スパイより正確にドイツの戦車の数を見積もった。標本からのかしこい推定は今も、仕事や研究で使われる。"]},
  "lst8": {"now":["A report gives the same average and correlation for two groups, and someone says they are the same.","Anscombe's four datasets share the same statistics but look completely different. People still need to plot data before trusting summary numbers."],"nowj":["報告で2つのグループの平均も相関も同じなので、だれかが同じだと言う。","アンスコムの4つのデータは同じ統計量なのに、見た目はまったくちがう。人は今も、要約の数字を信じる前にデータを図にする必要がある。"]},
  "lst9": {"now":["A hospital with a higher death rate turns out to treat sicker patients.","At Berkeley, the overall gap reversed inside departments because groups were mixed. Simpson's paradox still hides in comparisons that ignore a key factor."],"nowj":["死亡率が高い病院が、実はより重い患者を診ていたとわかる。","バークレーでは、グループが混ざっていたため全体の差が学部ごとには逆になった。シンプソンのパラドックスは今も、大事な要素を無視した比較にひそむ。"]},
  "lst10": {"now":["A friend claims they can tell two brands of cola apart, and you test them blind.","Fisher designed a randomized test to see if the tea claim beat chance. Blind, random tests are still the way to check such claims fairly."],"nowj":["友だちが2つのコーラのブランドを区別できると言い、目かくしで試す。","フィッシャーは、紅茶の主張が偶然以上かを見るためにくじの実験を設計した。目かくしのくじの実験は今も、主張を公平に確かめる方法だ。"]},
  "lst11": {"now":["A study tests 100 foods and reports the one that \"prevents cancer.\"","The dead salmon's brain \"lit up\" because many tests produce false hits by chance. Correcting for multiple tests is still needed to avoid fake findings."],"nowj":["研究が100の食べ物を調べ、「がんを防ぐ」1つだけを報告する。","死んだサケの脳が「反応」したのは、たくさん検定すると偶然の当たりが出るから。多重検定の補正は今も、にせの発見を防ぐために必要だ。"]},
  "lst12": {"now":["A chart in an ad starts its y-axis at 95 to make a small gain look huge.","Huff showed how graphs, samples and averages can mislead without lying outright. Reading charts critically still protects you from tricks."],"nowj":["広告のグラフが縦軸を95から始め、小さな伸びを大きく見せる。","ハフは、グラフ、標本、平均がうそをつかずに誤解させる方法を示した。グラフを批判的に読むことは今も、だましから守る。"]},
  "lst13": {"now":["A sports team or a company uses data to find undervalued players or workers.","The Oakland A's used statistics to find skills that others undervalued. Data analysis still gives an edge when others rely on gut feeling."],"nowj":["スポーツチームや会社が、データで過小評価された選手や社員を見つける。","オークランド・アスレチックスは、統計で他が見落とした力を見つけた。データ分析は今も、他が直感にたよるときに強みになる。"]},
  "lst14": {"now":["People guess that world poverty is getting worse, though data shows it has fallen.","Rosling found that many people score worse than chance on basic world facts. Checking data still corrects outdated pictures of the world."],"nowj":["世界の貧困は悪化していると多くの人が思うが、データでは減っている。","ロスリングは、多くの人が世界の基本的な事実で偶然より低い点をとると見つけた。データを確かめることは今も、古い世界のイメージを正す。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('sta110', '2027-02', {
  "lst1": {"1":["Imagine you must move busy politicians with a hospital's death records. Why did Nightingale choose a chart over tables?","Tables of numbers would not move busy politicians.",["She could not write numbers.","Charts were cheaper to print.","Charts were cheaper to print than long tables, and the army had very little paper left."],"Busy politicians would not read long tables, but a clear picture made the size of preventable deaths impossible to ignore."]},
  "lst2": {"1":["Five friends line up by height to find their median height. What is the median?","The middle value when everyone is lined up in order",["The value that appears most often when all the numbers are counted up together","The total of all values","The most expensive item"],"The median is the middle value after lining everyone up in order."],"2":["A news report on a town's incomes gives the median, not the mean. Why?","It better describes a typical person.",["It is always larger than the mean.","It is easier to fake.","It ignores most people."],"One extreme value barely moves the median, so it better describes a typical person."]},
  "lst3": {"0":["A statistician hears a river is one meter deep on average, walks across, and drowns. Why?","The average depth hid a deep channel in the middle.",["The river was deep everywhere.","The river was deep everywhere, so the average told him nothing at all about it.","The river had no water."],"The average depth was one meter, but the middle channel was three meters deep. The average hid the danger."],"2":["A bus comes every 10 minutes on average, but the standard deviation is large. What does that tell you?","Values vary a lot, so surprises are common.",["The average is too high, so it should be lowered again.","The average is always wrong.","There is only one value."],"A large standard deviation means values are often far from the mean, so surprises are common."],"4":["Mina compares two cities with the same average temperature, but one feels much harsher. Why can they feel so different?","Their temperatures can vary by very different amounts across the year.",["One city must be reporting the wrong average, since equal averages always feel the same.","Averages are always wrong.","Temperature cannot be measured."],"An average gives the center only. One city may stay mild; the other may swing between very hot and very cold."]}
}, {
  "lst1": {"1":["病院の死者の記録で、いそがしい政治家を動かさなければならないとする。ナイチンゲールが表でなく図を選んだのはなぜ？","数字の表では、いそがしい政治家は動かないから。",["数字が書けなかったから。","図のほうが印刷が安かったから。","法律で図が必要だったから。"],"いそがしい政治家は長い表を読まないが、はっきりした図なら、防げたはずの死の大きさを無視できない。"]},
  "lst2": {"1":["5人の友だちが背の順に並んで、身長の中央値を出す。中央値とは何？","全員を順にならべたときの真ん中の値",["いちばん多く出てくる値で、全員の答えを数えて決める","すべての値の合計","いちばん高い品物"],"中央値は、全員を順にならべたときの真ん中の値。"],"2":["ある町の収入のニュースが、平均でなく中央値を出す。なぜ？","ふつうの人のようすをよりよくあらわすから。",["いつも平均より大きいから。","ごまかしやすいから。","ほとんどの人を無視するから。"],"ひとつの極端な値では中央値はほとんど動かないので、ふつうの人のようすをよりよくあらわす。"]},
  "lst3": {"0":["統計学者が、川の深さは平均1メートルと聞いて歩いてわたり、おぼれる。なぜ？","平均の深さが、真ん中の深い流れをかくしていたから。",["川がどこも深かったから。","数を数えられなかったから。","川がどこもとても深くて、平均では何も分からなかったから。"],"平均の深さは1メートルだったが、真ん中の流れは3メートルあった。平均が危険をかくしていた。"],"2":["バスは平均10分ごとに来るが、標準偏差が大きい。何がわかる？","値が大きくばらつき、おどろくことがよく起きる。",["平均が高すぎるので、もう一度計算し直すべきだということ。","平均はいつもまちがい。","値がひとつしかない。"],"標準偏差が大きいと、値が平均から遠いことが多く、おどろくことがよく起きる。"],"4":["ミナが平均気温の同じ2つの町をくらべると、片方はずっときびしく感じる。なぜそんなにちがって感じうる？","1年の中で、気温のばらつき方が大きくちがうことがあるから。",["片方の町がうそをついているから。","平均はいつもまちがいだから。","平均が同じなら感じ方も同じはずなので、片方の町の数がまちがっているから。"],"平均が示すのは中心だけ。片方の町はおだやかなままで、もう片方はとても暑い日ととても寒い日をゆれ動くかもしれない。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('sta110', '2027-02', {"lst11":{"0":["Researchers put a dead salmon in a brain scanner, \"showed\" it photos and analyzed the scan with standard methods. A few spots seemed to \"light up.\" Why would anyone run such an odd test?","To show that testing thousands of points will find some \"hits\" by pure chance",["To prove that fish can read human emotions","To check whether the scanner also works well on fish and other animals that live in the sea","To study how salmon is cooked"],"The scanner tests tens of thousands of tiny points; without correcting for so many tests, some look active even in a dead fish."]}}, {"lst11":{"0":["研究者たちが、死んだサケを脳のスキャナーに入れ、写真を「見せて」、ふつうの方法で分析した。いくつかの小さな点が「光った」ように見えた。なぜ、こんな変わったテストをしたのか？","何万もの点を調べると、ただの偶然で「当たり」が出ることを見せるため",["魚が人の気持ちを読めると証明するため","スキャナーが、魚など海にすむ動物にもうまく使えるかどうかを確かめるため","サケの料理のしかたを調べるため"],"スキャナーは何万もの小さな点を調べる。たくさん調べたぶんを直さないと、死んだ魚でも動いているように見える点が出る。"]}});
