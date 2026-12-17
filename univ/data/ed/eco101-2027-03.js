/* ECO 101 経済学入門 2027年3月版（2026-12-12、授業の物差し「全科目を95%に」の3月版の8つめ。BIO 110 と同じ形）。
   1月版・2月版がなかった科目なので、なぜ・問い・初見・書く課題と講の課題・期末30を1つの版で入れる。
   12月版から変えるもの（合格線・本文は同じ）：
   ・どの問いにも「なぜ」（w / wj）。各講に2問足して5問（q / qj。1問は「なぜ」、1問は初めて見る場面で使う問い）
   ・期末だけの初見の問いを各講2つ（lec1・lec14 は3つ）＝30（x / xj）。期末は30問
   ・ためしてみよう（tr）と見本の答え（tm）、講ごとの原典（refs）
   ・学習目標の2〜4つめの言い方を上げる（TW_EDG。2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
   ・講の課題：📜 原典（Bastiat「見えるものと見えないもの」と「ろうそく屋の請願」・Henderson『需要と供給』・Smith『国富論』・Ricardo『経済学と課税の原理』・
     Akerlof の自伝（ノーベル財団）・Snow『コレラの伝わり方』・Aristotle『政治学』・Ostrom のノーベル講演・Furness『石のお金の島』・Franklin の遺言の追加書・
     White『フランスの不換紙幣インフレ』・Keynes『平和の経済的帰結』・Roosevelt の最初の炉辺談話・連邦準備制度の歴史・Kuznets の1934年報告とノーベル講演・
     世界銀行『東アジアの奇跡』）と 📘 教科書（OpenStax Principles of Economics 3e の節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、
     今の文書は約130語/分、古い原典は約120語/分、章末の問いは15分）。原典と教科書は英語。投資の売り買いはすすめない。 */
(() => {
  const ID = 'eco101', ED = '2027-03', PM = 10;
  const OS = 'https://openstax.org/books/principles-economics-3e/pages/';
  const tb = (n, t, slug, m, q, qj) => [[`OpenStax Principles of Economics 3e, ${n} ${t}`, OS + slug, m, q, 'tb'],
    [`OpenStax『Principles of Economics 3e』${n} ${t}（英語）`, OS + slug, m, qj, 'tb']];
  const QN = { 'review-questions': 'Review Questions', 'critical-thinking-questions': 'Critical Thinking Questions', problems: 'Problems' };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const qp = (ch, kind, m) => [[`OpenStax Principles of Economics 3e, Ch. ${ch} ${QN[kind]}`, OS + ch + '-' + kind, m, RQ[0], 'tb'],
    [`OpenStax『Principles of Economics 3e』第${ch}章の ${QN[kind]}（英語）`, OS + ch + '-' + kind, m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const RV = 'review-questions', CTQ = 'critical-thinking-questions', PR = 'problems';
  const WN = (part, partj, m, q, qj) => src(`Adam Smith, The Wealth of Nations (1776), ${part}`, `アダム・スミス『国富論』（1776年）${partj}（英語）`, GB(3300), m, q, qj);
  const BA = (part, partj, m, q, qj) => src(`Frédéric Bastiat, "That Which Is Seen, and That Which Is Not Seen" (1850), in Essays on Political Economy, ${part}`, `バスティア「見えるものと見えないもの」（1850年、『経済学論集』所収）${partj}（英語）`, GB(15962), m, q, qj);
  const D = {
    lec1: {
      w: ['Opportunity cost is the value of the best option you give up, which is often not money at all but time or another chance.',
        'Because time, money and resources are limited while wants are not, choosing one thing always means not choosing something else.',
        'Leaving a job to study costs the tuition you pay plus the salary you no longer earn; the lost salary is easy to forget because you never see it.'],
      wj: ['機会費用とは、あきらめたいちばんよい選択肢の値打ちのこと。お金でなく、時間やほかのチャンスであることも多い。',
        '時間・お金・資源にはかぎりがあり、ほしいものにはかぎりがないので、何かを選べば、いつもほかの何かを選ばないことになる。',
        '仕事をやめて学ぶコストは、はらう授業料と、もうかせげない給料。目に見えないので、失う給料は忘れやすい。'],
      q: [['Why do economists say that a "free" concert ticket still has a cost?', 'Going uses time you could have spent on your next best option, such as working or studying', ['Because all tickets secretly charge a fee', 'Because economists dislike concerts', 'Because free things are always low quality'], 'The cost is the best alternative given up, not only money.'],
        ['Suppose you can work a Saturday shift for 80,000 won or go to a friend’s free picnic. You choose the picnic. What is the opportunity cost of the picnic?', 'The 80,000 won you could have earned, plus anything else the shift would have given you', ['Nothing, because the picnic is free', 'Only the cost of the bus ticket', 'The price of the food your friend bought'], 'Free activities still cost what you give up.']],
      qj: [['経済学者が、「無料」のコンサートの券にもコストがあると言うのはなぜ？', '行けば、働くことや勉強など、次によい選択肢に使えた時間を使うから', ['どの券もこっそり手数料をとるから', '経済学者はコンサートがきらいだから', '無料のものはいつも質が低いから'], 'コストは、お金だけでなく、あきらめたいちばんよい選択肢。'],
        ['土曜日に8万ウォンのアルバイトをするか、友だちの無料のピクニックに行くかを選べるとします。ピクニックを選びました。ピクニックの機会費用は？', 'かせげたはずの8万ウォンと、そのアルバイトで得られたほかのもの', ['ピクニックは無料なのでゼロ', 'バスの切符代だけ', '友だちが買った食べ物の値段'], '無料の活動にも、あきらめたもののコストがある。']],
      x: [['Bastiat tells of a boy who breaks a shop window. People say it is good for the glass-maker, who gets work. What does Bastiat say is "not seen"?', 'The shoes or book the shopkeeper would have bought with that money, which now never get made', ['That the glass was very cheap', 'That the boy had paid for the window in advance', 'That broken windows make a town richer'], 'Opportunity cost is what you do not see: the use the money would have had.'],
        ['A government spends a large sum on a stadium and says, "Look at all the jobs we created." Using opportunity cost, what is the best question to ask?', 'What else could that money have done, such as schools or lower taxes, and which option creates more value?', ['How tall the stadium will be', 'Whether the workers like football', 'Nothing, because any spending is good'], 'Every choice has hidden alternatives.'],
        ['A student says, "I have three hours. Studying for one more test point costs me nothing because I am not paying money." What is wrong with this?', 'The three hours could be used for sleep, work or other subjects, so they have an opportunity cost', ['Nothing, time is always free', 'Studying always costs money', 'Tests have no value'], 'Time is a scarce resource too.']],
      xj: [['バスティアは、少年が店の窓を割る話をします。人々は、仕事が入るガラス屋にはよいことだと言います。バスティアが言う「見えないもの」は？', '店の主人がそのお金で買ったはずのくつや本で、それはもう作られない', ['ガラスがとても安かったこと', '少年が前もって窓の代金をはらっていたこと', '割れた窓は町を豊かにすること'], '機会費用は見えないもの：そのお金が使われたはずの使い道。'],
        ['政府が大きなお金でスタジアムを建て、「こんなに仕事を生んだ」と言います。機会費用を使うと、いちばんよい問いは？', 'そのお金で、学校や税を下げることなど、ほかに何ができたか。どれがいちばん値打ちを生むか', ['スタジアムがどれだけ高いか', '働く人がサッカーを好きか', 'どんな支出もよいので、問いはない'], 'どの選択にも見えない選択肢がある。'],
        ['ある学生が「3時間ある。テストの1点のために勉強しても、お金をはらわないのでコストはゼロ」と言います。どこがまちがい？', 'その3時間は、ねること・働くこと・ほかの科目に使えるので、機会費用がある', ['まちがいはない。時間はいつも無料', '勉強にはいつもお金がかかる', 'テストには値打ちがない'], '時間もかぎりある資源。']],
      f: { tr: 'Choose one real decision you made this week (for example, how you spent an evening or some money). List the options you had, name the best option you gave up, and estimate its value in time or money. Then write three sentences: was it a good choice once you count the opportunity cost?',
        trj: '今週じっさいにした決定を1つ選ぶ（たとえば、ある夜の使い方やお金の使い方）。あった選択肢をあげ、あきらめたいちばんよい選択肢を書き、その値打ちを時間かお金で見積もる。そのうえで3文で書く：機会費用をふくめると、よい選択だったか。',
        tm: 'On Wednesday evening I chose between watching videos for three hours, studying for my statistics quiz, and working an extra shift at the café for about 30,000 won. I watched videos. The best option I gave up was probably studying, because the quiz counts toward my grade and one evening of review could raise my score noticeably; the shift was second. Counting the opportunity cost, the choice was not great: three hours of videos felt free, but it cost me a better grade and the chance to earn money. Next time I will decide how much rest I really need, perhaps one hour, and use the rest for the option with the higher value.',
        tmj: '水曜の夜、3時間動画を見るか、統計の小テストの勉強をするか、カフェで約3万ウォンのアルバイトをするかを選んだ。わたしは動画を見た。あきらめたいちばんよい選択肢は、たぶん勉強。小テストは成績に入り、ひと晩の復習で点がはっきり上がりそうだったから。アルバイトが2番め。機会費用をふくめると、よい選択とは言えない。3時間の動画は無料に感じたが、よりよい成績とお金をかせぐチャンスをはらった。次は、ほんとうに要る休みを決め（たとえば1時間）、残りを値打ちの高い選択肢に使う。',
        refs: ['Frédéric Bastiat, "That Which Is Seen, and That Which Is Not Seen" (1850)', 'Lionel Robbins, An Essay on the Nature and Significance of Economic Science (1932)', 'OpenStax, Principles of Economics 3e, Chapters 1–2'] },
      ...RD(BA('the Introduction and sections I "The Broken Window" and II "The Disbanding of Troops"', 'の「はじめに」と1「割れた窓」・2「軍隊の解散」', 20,
          'What is "seen" and what is "not seen" when the window is broken? Write the shopkeeper’s six francs as an opportunity cost. Do you agree with Bastiat about the soldiers?', '窓が割れたとき、何が「見え」、何が「見えない」か。店の主人の6フランを機会費用として書く。兵士についてのバスティアの考えに賛成か。'),
        tb('1.1', 'What Is Economics, and Why Is It Important?', '1-1-what-is-economics-and-why-is-it-important', 17, 'How does the section define scarcity and the division of labor? Why does it say economics is about choices, not only money?', '節は希少性と分業をどう定義するか。経済学はお金だけでなく選択の学問だと言うのはなぜか。'),
        tb('2.1', 'How Individuals Make Choices Based on Their Budget Constraint', '2-1-how-individuals-make-choices-based-on-their-budget-constraint', 22, 'Draw Alphonso’s budget constraint in words. What are sunk costs, and why should they not change your next choice?', 'アルフォンソの予算制約をことばで描く。埋没費用とは何か。なぜ次の選択を変えるべきでないのか。'),
        qp(1, RV, 15), qp(1, CTQ, 15), qp(2, CTQ, 15)),
      px: [['Define scarcity.', 'Wants are unlimited but time, money and resources are limited.', 'The starting point of economics.'],
        ['Define opportunity cost.', 'The value of the best option given up when you choose.', 'Not only the money price.'],
        ['What is the opportunity cost of a free afternoon nap?', 'Whatever else you would have done with that time, such as work or study.', 'Time always has a use.'],
        ['What is a sunk cost?', 'A cost already paid that cannot be recovered, so it should not affect the next choice.', 'Look forward, not back.'],
        ['What is the "not seen" in Bastiat’s broken window?', 'The goods the owner would have bought with the money spent on repair.', 'The hidden alternative.'],
        ['Does opportunity cost tell you what to choose?', 'No. It shows the full price of each option so you can decide well.', 'A tool, not an answer.']],
      pxj: [['希少性を定義する。', 'ほしいものはかぎりがないが、時間・お金・資源にはかぎりがある。', '経済学の出発点。'],
        ['機会費用を定義する。', '選ぶときにあきらめる、いちばんよい選択肢の値打ち。', 'お金の値段だけではない。'],
        ['無料の昼寝の機会費用は何か。', 'その時間でほかにしたはずのこと。働く・勉強するなど。', '時間にはいつも使い道がある。'],
        ['埋没費用とは何か。', 'もうはらって取りもどせないコスト。次の選択に影響させるべきでない。', '前を見る。うしろでなく。'],
        ['バスティアの割れた窓の「見えないもの」は何か。', '修理に使ったお金で、主人が買ったはずの品物。', 'かくれた選択肢。'],
        ['機会費用は、何を選ぶべきかを教えるか。', 'いいえ。それぞれの選択肢のほんとうの値段を見せ、よく決められるようにする。', '答えでなく道具。']]
    },
    lec2: {
      w: ['In summer farmers harvest many strawberries, so supply is large and sellers lower prices to sell them all.',
        'When the price rises, some buyers choose to buy less or switch to something else, so the quantity demanded falls.',
        'A rising price tells buyers to save the good and tells sellers to make more, so prices carry information about what is scarce.'],
      wj: ['夏は農家がたくさんのイチゴをとるので、供給が多く、売り手は全部売るために値段を下げる。',
        '値段が上がると、買う量をへらしたり、ほかのものに切りかえたりする買い手がいるので、需要される量はへる。',
        '値段が上がると、買い手にはたいせつに使え、売り手にはもっと作れと伝わる。値段は、何が足りないかの情報を運ぶ。'],
      q: [['Why does the market price tend to move toward the point where supply and demand meet?', 'If the price is too high, unsold goods pile up and sellers cut prices; if it is too low, shortages appear and prices rise', ['Because the government always sets it there', 'Because buyers and sellers sign a contract every morning', 'Because prices never change'], 'Surpluses push prices down and shortages push them up.'],
        ['A bad frost destroys half of this year’s coffee harvest in Brazil, while people want as much coffee as before. What will most likely happen to coffee prices?', 'They will rise, because supply falls while demand stays the same', ['They will fall, because there is less coffee', 'They will stay exactly the same', 'Coffee will become free'], 'A supply shift moves the price.']],
      qj: [['市場の値段が、供給と需要がまじわる点へ動きやすいのはなぜ？', '値段が高すぎると売れ残りがたまって売り手が値下げし、低すぎると品不足が起きて値段が上がるから', ['政府がいつもそこに決めるから', '買い手と売り手が毎朝契約をむすぶから', '値段はけっして変わらないから'], '売れ残りは値段を下げ、品不足は上げる。'],
        ['ひどい霜でブラジルの今年のコーヒーの収穫が半分だめになりました。人々は前と同じだけコーヒーをほしがっています。コーヒーの値段はどうなりそう？', '上がる。需要は同じままで供給がへるから', ['コーヒーがへったので下がる', 'まったく同じまま', 'コーヒーは無料になる'], '供給の変化が値段を動かす。']],
      x: [['Adam Smith wrote that when less of a good comes to market than people want, competition among buyers raises the "market price" above its usual "natural price." Which modern case fits this idea?', 'Concert tickets for a famous band reselling far above face value because many fans compete for few seats', ['A shop lowering prices at the end of the day', 'A free sample in a supermarket', 'A product that nobody wants'], 'Competition among buyers for a scarce good raises the price.'],
        ['After a new study says blueberries are healthy, many more people want to buy them, but farms cannot grow more this year. What happens first?', 'Demand rises, so the price of blueberries goes up', ['Supply rises, so the price falls', 'Nothing, because health studies do not affect markets', 'Farmers must give blueberries away'], 'A demand shift with fixed supply raises the price.']],
      xj: [['アダム・スミスは、人々のほしい量より少ない品物しか市場に来ないと、買い手どうしの競争が「市場価格」をふだんの「自然価格」より上げると書きました。今のどの例に当てはまる？', '人気バンドのコンサート券が、少ない席を多くのファンが争うので、定価よりずっと高く転売される', ['店が1日の終わりに値下げする', 'スーパーの無料の試食', 'だれもほしがらない品物'], '足りない品物を買い手が争うと、値段が上がる。'],
        ['新しい研究がブルーベリーは体によいと言い、ずっと多くの人が買いたがります。でも農場は今年もっと作れません。まず何が起きる？', '需要がふえるので、ブルーベリーの値段が上がる', ['供給がふえるので値段が下がる', '健康の研究は市場に影響しないので何も起きない', '農家はブルーベリーをただで配らなければならない'], '供給が決まっているとき、需要がふえると値段が上がる。']],
      f: { tr: 'Pick one product whose price changed recently (for example, eggs, cabbage, concert tickets or flights). Find or remember the price before and after. Explain the change in four or five sentences using supply and demand: which side moved, why, and what the new price tells buyers and sellers.',
        trj: '最近値段が変わった品物を1つ選ぶ（たとえば、卵・白菜・コンサートの券・航空券）。前とあとの値段を調べるか思い出す。その変化を、供給と需要を使って4〜5文で説明する：どちらの側が動いたか、なぜか、新しい値段が買い手と売り手に何を伝えるか。',
        tm: 'In autumn the price of napa cabbage at my local market rose from about 3,000 won to almost 7,000 won a head. The main cause was on the supply side: a hot, rainy summer damaged the crop, so fewer cabbages reached the market. Demand did not fall, and it even rose because many families make kimchi in November. With less supply and steady or higher demand, buyers competed for fewer cabbages and the price climbed. The high price told buyers to use cabbage carefully or switch to other vegetables, and it told farmers and importers that growing or bringing in more cabbage would now pay well.',
        tmj: '秋、近所の市場の白菜は1玉約3,000ウォンから7,000ウォン近くに上がった。おもな原因は供給の側で、暑く雨の多い夏が作物をいため、市場に来る白菜がへった。需要はへらず、11月にキムチを作る家が多いので、むしろふえた。供給がへり、需要が同じか多いので、買い手は少ない白菜を争い、値段が上がった。高い値段は、買い手には白菜を大事に使うかほかの野菜に切りかえるよう伝え、農家や輸入する人には、もっと作ったり運んだりすればもうかると伝えた。',
        refs: ['Hubert D. Henderson, Supply and Demand (1922), Chapter II', 'Adam Smith, The Wealth of Nations (1776), Book I, Chapter VII', 'Alfred Marshall, Principles of Economics (1890), Book V', 'OpenStax, Principles of Economics 3e, Chapter 3'] },
      ...RD(src('Hubert D. Henderson, Supply and Demand (1922), Chapter II "The General Laws of Supply and Demand"', 'ヘンダーソン『需要と供給』（1922年）2章「需要と供給の一般法則」（英語）', GB(10612), 45,
          'What three laws does Henderson state at the start of the chapter? Explain in your own words what he means by an "increase in demand" and why the phrase can be confusing.', 'ヘンダーソンは章のはじめにどんな3つの法則をあげるか。「需要の増加」が何を意味し、なぜその言い方がまぎらわしいのかを自分のことばで説明する。'),
        WN('Book I, Chapter VII "Of the Natural and Market Price of Commodities"', '第1編7章「商品の自然価格と市場価格について」', 31,
          'What is the difference between the natural price and the market price? What happens to the market price when supply falls short of "effectual demand," and why does it move back?', '自然価格と市場価格のちがいは何か。供給が「有効需要」に足りないとき、市場価格はどうなり、なぜもどっていくのか。'),
        tb('3.1', 'Demand, Supply, and Equilibrium in Markets for Goods and Services', '3-1-demand-supply-and-equilibrium-in-markets-for-goods-and-services', 16, 'What is the difference between demand and quantity demanded? Find the equilibrium in the gasoline example and explain surplus and shortage.', '需要と需要量のちがいは何か。ガソリンの例で均衡を見つけ、売れ残りと品不足を説明する。'),
        tb('3.2', 'Shifts in Demand and Supply for Goods and Services', '3-2-shifts-in-demand-and-supply-for-goods-and-services', 30, 'List the factors that shift demand and those that shift supply. Which factor explains summer strawberries?', '需要を動かす要因と、供給を動かす要因をあげる。夏のイチゴを説明するのはどの要因か。'),
        qp(3, RV, 15)),
      px: [['Define demand.', 'How much people want to buy at each price.', 'A whole schedule, not one number.'],
        ['Define supply.', 'How much sellers want to sell at each price.', 'Also a schedule.'],
        ['What is equilibrium?', 'The price where quantity demanded equals quantity supplied.', 'Where the two curves meet.'],
        ['What happens when the price is above equilibrium?', 'A surplus appears, so sellers cut prices.', 'Unsold goods push the price down.'],
        ['What happens when the price is below equilibrium?', 'A shortage appears, so the price rises.', 'Buyers compete for the goods.'],
        ['Name two things that shift supply.', 'Weather and the cost of inputs (also technology and taxes).', 'They change how much sellers offer at every price.']],
      pxj: [['需要を定義する。', 'それぞれの値段で、人々が買いたい量。', '1つの数でなく表全体。'],
        ['供給を定義する。', 'それぞれの値段で、売り手が売りたい量。', 'これも表。'],
        ['均衡とは何か。', '需要量と供給量が等しくなる値段。', '2本の曲線がまじわる点。'],
        ['値段が均衡より高いと何が起きるか。', '売れ残りが出るので、売り手が値下げする。', '売れ残りが値段を下げる。'],
        ['値段が均衡より低いと何が起きるか。', '品不足が出るので、値段が上がる。', '買い手が品物を争う。'],
        ['供給を動かすものを2つあげる。', '天気と材料のコスト（ほかに技術や税）。', 'どの値段でも売り手が出す量を変える。']]
    },
    lec3: {
      w: ['Paying for dead rats made rats valuable, so some people bred rats to earn the reward, the opposite of what the city wanted.',
        'When people are judged only by a number, they find the cheapest way to raise the number, even if it does not serve the real goal.',
        'A tax raises the price that buyers pay, so they buy less of the taxed drink and more of other things.'],
      wj: ['死んだネズミにお金をはらうと、ネズミに値打ちが生まれ、ほうびのためにネズミを育てる人が出た。市の望みと正反対。',
        '人が数だけで判断されると、ほんとうの目的に役立たなくても、その数をいちばん安く上げる道を見つける。',
        '税は買い手のはらう値段を上げるので、税のかかった飲み物を買う量がへり、ほかのものを多く買う。'],
      q: [['Why did Adam Smith think that teachers paid a fixed salary, whatever they did, might teach worse?', 'If their income did not depend on effort, their personal interest was to do as little as the authorities allowed', ['Because salaries were always too high', 'Because students in his time did not want to learn', 'Because teaching was forbidden by law'], 'Incentives shape effort, even for professors.'],
        ['A call center rewards workers only for the number of calls they finish per hour. What is the most likely unwanted result?', 'Workers rush or end calls early, so customers’ problems are not really solved', ['Customers become happier every time', 'Workers take longer calls', 'Nothing changes'], 'When a number becomes a target, people chase the number.']],
      qj: [['アダム・スミスが、何をしても同じ給料の先生は教え方が悪くなるかもしれないと考えたのはなぜ？', '収入が努力によらないなら、上の人が許すかぎり少なくするのが自分の得だから', ['給料がいつも高すぎたから', '当時の学生は学びたがらなかったから', '教えることが法律で禁じられていたから'], 'インセンティブは、教授の努力さえ形づくる。'],
        ['あるコールセンターは、1時間に終えた電話の数だけで社員をほめます。いちばん起きそうな困ったことは？', '社員が急いだり早く電話を切ったりして、客の問題がほんとうには解決しない', ['客がいつも前より満足する', '社員が長い電話をする', '何も変わらない'], '数が目標になると、人は数を追う。']],
      x: [['Bastiat argued that a tariff on foreign iron helps the iron-maker, which is seen, while what is not seen is also real. What is not seen?', 'The higher price every iron buyer pays, and the other goods they can no longer afford', ['The iron-maker’s new jobs', 'The tariff money the government collects', 'That foreign iron is always bad'], 'Incentives and costs spread to people you do not see.'],
        ['After Mexico introduced a tax on sugary drinks in 2014, sales of those drinks fell while sales of untaxed drinks such as water rose. What does this show?', 'People respond to changes in prices by switching what they buy', ['Taxes never change behavior', 'People stopped drinking anything', 'Water became more expensive'], 'A price incentive works through substitution.']],
      xj: [['バスティアは、外国の鉄への関税は鉄を作る人を助け、それは見えるが、見えないものも本物だと論じました。見えないものは？', '鉄を買うすべての人がはらう高い値段と、そのせいで買えなくなるほかの品物', ['鉄を作る人の新しい仕事', '政府が集める関税のお金', '外国の鉄はいつも悪いこと'], 'インセンティブとコストは、見えない人にも広がる。'],
        ['メキシコが2014年に砂糖入り飲料に税をかけたあと、その飲み物の売り上げがへり、水など税のない飲み物の売り上げがふえました。これは何を示す？', '人は値段の変化に反応し、買うものを切りかえる', ['税はけっして行動を変えない', '人々は何も飲まなくなった', '水が高くなった'], '値段のインセンティブは、切りかえを通してはたらく。']],
      f: { tr: 'Design an incentive to reach a goal at your school, workplace or home (for example, less food waste, more reading, or fewer late arrivals). Describe the reward or cost, predict how people will really respond, name one way people might "game" it, and change the design to prevent that. Write six to eight sentences.',
        trj: '学校・職場・家で、ある目的のためのインセンティブを考える（たとえば、食べ残しをへらす、本を多く読む、遅刻をへらす）。ほうびかコストを説明し、人がほんとうにどう反応するかを予想し、うまく「ずる」をする方法を1つあげ、それをふせぐように設計を変える。6〜8文で書く。',
        tm: 'My goal is to get my younger brother to read more. My first idea is to pay him 1,000 won for every book he finishes. He would probably start reading, but he might choose the thinnest picture books or say he finished a book he only skimmed. That is the rat problem: he would chase the number of books instead of the real goal, which is enjoying and understanding reading. To fix this, I would reward time spent reading together and a short chat about the story, not the count of books. I could also let him choose a new book as the prize, so the reward itself supports reading. Finally, I would check after a month whether he reads on his own without the reward, because that is the true sign of success.',
        tmj: '目的は、弟にもっと本を読ませること。最初の案は、1冊読み終えるごとに1,000ウォンはらうこと。弟はたぶん読みはじめるが、いちばんうすい絵本を選んだり、ざっと見ただけの本を読んだと言ったりするかもしれない。これはネズミの問題で、ほんとうの目的（読むのを楽しみ、わかること）でなく、本の数を追う。直すには、本の数でなく、いっしょに読む時間と、話についての短いおしゃべりにほうびを出す。ほうびに新しい本を選べるようにすれば、ほうびそのものが読書を助ける。最後に、1か月後、ほうびなしでも自分で読むかを確かめる。それがほんとうの成功のしるしだから。',
        refs: ['Adam Smith, The Wealth of Nations (1776), Book V, Chapter I, Part III, Article II', 'Frédéric Bastiat, "That Which Is Seen, and That Which Is Not Seen" (1850), "Restrictions"', 'Charles Goodhart, "Problems of Monetary Management: The U.K. Experience" (1975)', 'OpenStax, Principles of Economics 3e, Chapters 3, 6 and 12'] },
      ...RD(WN('Book V, Chapter I, Part III, Article II "Of the Expense of the Institutions for the Education of Youth," from the beginning to just after the passage on the professors of Oxford', '第5編1章3節2項「青年の教育のための施設の経費について」のはじめから、オックスフォードの教授の話の少しあとまで', 20,
          'How were teachers paid, and why does Smith think that mattered for their effort? What did he say about Oxford? Is there a modern version of this problem?', '先生はどのように給料をもらい、スミスはそれが努力にどう関わると考えたか。オックスフォードについて何と言ったか。今の時代に同じ問題はあるか。'),
        BA('section VII "Restrictions"', 'の7「制限」', 14,
          'Who gains from the tariff, and who loses? Why are the losers harder to see?', '関税で得をするのはだれで、損をするのはだれか。損をする人が見えにくいのはなぜか。'),
        tb('3.4', 'Price Ceilings and Price Floors', '3-4-price-ceilings-and-price-floors', 11, 'How can a rent limit meant to help renters lead to fewer apartments? Explain it as an incentive problem.', '借りる人を助けるための家賃の上限が、なぜアパートをへらすことがあるのか。インセンティブの問題として説明する。'),
        tb('6.3', 'Behavioral Economics: An Alternative Framework for Consumer Choice', '6-3-behavioral-economics-an-alternative-framework-for-consumer-choice', 8, 'Which findings in behavioral economics show that people do not always respond to incentives the way simple models predict?', '行動経済学のどんな発見が、人がいつも単純なモデルどおりにインセンティブに反応するわけではないと示すか。'),
        tb('12.3', 'Market-Oriented Environmental Tools', '12-3-market-oriented-environmental-tools', 15, 'How does a pollution charge work as an incentive? Compare it with a sugary-drink tax.', '汚染への課金は、どのようにインセンティブとしてはたらくか。砂糖入り飲料への税とくらべる。'),
        qp(6, CTQ, 15), qp(12, CTQ, 15)),
      px: [['Define an incentive.', 'Anything that changes the costs or benefits of a choice.', 'People respond to incentives.'],
        ['What went wrong with the rat reward?', 'People raised rats to collect the money.', 'The incentive backfired.'],
        ['State the idea behind "when a number becomes a target."', 'People chase the number instead of the real goal.', 'Often called Goodhart’s law.'],
        ['How does a tax on sugary drinks change behavior?', 'It raises their price, so people buy fewer and switch to other drinks.', 'A price incentive.'],
        ['Give one example of a reward that brings customers back.', 'A free coffee after ten visits.', 'A loyalty card.'],
        ['What question starts good incentive design?', 'What will people actually do, not what we hope they will do?', 'Predict real responses.']],
      pxj: [['インセンティブを定義する。', '選択のコストや得を変えるもの何でも。', '人はインセンティブに反応する。'],
        ['ネズミのほうびで何がうまくいかなかったか。', 'お金をもらうためにネズミを育てる人が出た。', 'インセンティブが裏目に出た。'],
        ['「数が目標になると」の考えを言う。', '人は、ほんとうの目的でなく数を追う。', 'グッドハートの法則とよばれる。'],
        ['砂糖入り飲料への税は行動をどう変えるか。', '値段を上げるので、買う量がへり、ほかの飲み物に切りかえる。', '値段のインセンティブ。'],
        ['客をまた来させるほうびの例を1つあげる。', '10回来たらコーヒー1杯無料。', 'ポイントカード。'],
        ['よいインセンティブの設計は、どんな問いから始めるか。', '人はほんとうに何をするか。こうしてほしいという望みでなく。', 'ほんとうの反応を予想する。']]
    },
    lec4: {
      w: ['Working alone, a person must learn and switch between all eighteen steps, so Smith thought one worker could hardly make twenty pins a day, perhaps not one.',
        'The division of labor splits a job into small tasks done by different people, so each person repeats one task.',
        'Smith gave three reasons: each worker grows more skilled, no time is lost switching tasks, and focused workers invent better tools and machines.'],
      wj: ['ひとりで働くと、18の作業すべてを覚えて切りかえなければならないので、スミスは、1人では1日20本もほとんど作れず、1本も作れないかもしれないと考えた。',
        '分業は、仕事を小さな作業に分け、ちがう人が受けもつこと。それぞれが1つの作業をくり返す。',
        'スミスは3つの理由をあげた：ひとりひとりがうまくなる、作業の切りかえで時間を失わない、1つに集中する人がよい道具や機械を考え出す。'],
      q: [['Why did Smith say that the division of labor is limited by the extent of the market?', 'If few people buy a product, there is not enough work to keep a worker busy at one small task all day', ['Because markets forbid specialization', 'Because big markets always have fewer workers', 'Because trade makes workers less skilled'], 'Specialization pays only when many buyers exist.'],
        ['A small bakery with two workers wants to make more bread. One kneads very fast, the other shapes loaves very neatly. What advice follows from Smith?', 'Let each worker focus on the task they do best instead of both doing every step', ['Both should do every step to stay flexible', 'Hire a third worker to watch them', 'Close the bakery on weekends'], 'Specialize to raise output.']],
      qj: [['スミスが、分業は市場の広さにかぎられると言ったのはなぜ？', '品物を買う人が少なければ、1人が1日じゅう1つの小さな作業だけをするほどの仕事がないから', ['市場が専門化を禁じるから', '大きな市場にはいつも働き手が少ないから', '取引で働き手のうでが落ちるから'], '専門化は、買い手が多いときにだけ割に合う。'],
        ['2人で働く小さなパン屋が、もっとパンを作りたいと思っています。1人は生地をこねるのがとても速く、もう1人は形を作るのがとてもきれいです。スミスから出てくるアドバイスは？', '2人ともすべての作業をするのでなく、それぞれがいちばん得意な作業に集中する', ['どちらもすべての作業をして柔軟にする', '2人を見はる3人めをやとう', '週末は店をしめる'], '専門化して生産をふやす。']],
      x: [['Smith wrote that a country carpenter far from towns must also be a joiner, a wheelwright and a plough-maker, while in a big city these are separate trades. Why?', 'In a small, remote market there is not enough demand for each trade alone, so one person must do many jobs', ['Country carpenters were more skilled', 'Cities ban carpenters from making ploughs', 'Villages have no wood'], 'The extent of the market limits specialization.'],
        ['A smartphone uses parts designed in one country, made in several others, and assembled in another. How does this connect to the pin factory?', 'It is the division of labor on a global scale: each place specializes in a few steps, and trade links them', ['It shows specialization no longer happens', 'It means each country makes the whole phone alone', 'It proves pins are still important'], 'Specialization plus trade, from a factory to the world.']],
      xj: [['スミスは、町から遠い田舎の大工は、指物師や車輪作りやすき作りもしなければならず、大きな町ではそれらは別の職業だと書きました。なぜ？', '小さく遠い市場では、それぞれの仕事だけで食べていける需要がないので、1人が多くの仕事をするから', ['田舎の大工のほうがうでがよかったから', '町では大工がすきを作るのを禁じるから', '村には木がないから'], '市場の広さが専門化をかぎる。'],
        ['スマートフォンは、ある国で設計され、いくつかの国で部品が作られ、また別の国で組み立てられます。これはピン工場とどうつながる？', '世界の規模の分業。それぞれの場所がいくつかの作業に専門化し、貿易がそれをつなぐ', ['専門化はもう起きていないことを示す', 'どの国も1台まるごと作ることを意味する', 'ピンが今も大事だという証拠'], '工場から世界まで、専門化と取引。']],
      f: { tr: 'Choose a task you do often, such as cooking a meal for several people, cleaning a room with friends, or preparing a group presentation. Split it into at least five steps and plan how two to four people would divide them. Then explain in four to six sentences how much faster it would be, using Smith’s three reasons, and one cost of dividing the work.',
        trj: 'よくする作業を1つ選ぶ（何人分かの料理、友だちとの部屋のそうじ、グループ発表の準備など）。5つ以上の手順に分け、2〜4人でどう分けるかを計画する。そのうえで4〜6文で、スミスの3つの理由を使ってどれだけ速くなるか、そして分けることのコストを1つ説明する。',
        tm: 'For our group presentation I split the work into six steps: research, outline, writing the script, making slides, checking sources and rehearsing. With four people, Jiwon researches and checks sources, I write the outline and script, Minjun makes slides, and Sora leads rehearsal and timing. First, each person gets faster at their own task: Minjun already knows the slide software well. Second, we save time because nobody switches between reading articles and designing slides. Third, focusing helps people find better tools, like Sora’s timer app for rehearsal. I think we can finish in about two days instead of four. One cost is that each of us understands only part of the topic, so we should meet at the end and explain our parts to each other.',
        tmj: 'グループ発表の作業を6つに分けた：調べもの、骨組み、台本、スライド、出典の確認、練習。4人で、ジウォンが調べものと出典の確認、わたしが骨組みと台本、ミンジュンがスライド、ソラが練習と時間を受けもつ。まず、それぞれが自分の作業で速くなる。ミンジュンはもうスライドのソフトにくわしい。2つめに、だれも記事を読むこととスライド作りを行き来しないので時間がうかぶ。3つめに、集中するとよい道具も見つかる。ソラは練習用のタイマーアプリを見つけた。4日でなく2日ほどで終われそうだ。コストは、それぞれがテーマの一部しかわからないこと。だから最後に集まって、自分の部分をたがいに説明しあう。',
        refs: ['Adam Smith, The Wealth of Nations (1776), Book I, Chapters I–III', 'Leonard Read, "I, Pencil" (1958)', 'OpenStax, Principles of Economics 3e, Chapters 20 and 33'] },
      ...RD(WN('Book I, Chapters I–III: "Of the Division of Labour," "Of the Principle Which Gives Occasion to the Division of Labour," "That the Division of Labour Is Limited by the Extent of the Market"', '第1編1〜3章「分業について」「分業を生む原理について」「分業は市場の広さにかぎられる」', 58,
          'Find Smith’s numbers for the pin factory and his three reasons. Where does he say the division of labor comes from? Why can a Highland village not support a specialist nail-maker?', 'ピン工場についてのスミスの数と3つの理由を見つける。分業はどこから生まれると言うか。高地の村で、くぎ作りの専門家が暮らせないのはなぜか。'),
        tb('20.2', 'Labor Productivity and Economic Growth', '20-2-labor-productivity-and-economic-growth', 18, 'Define labor productivity. How does specialization raise it, and why does productivity matter for wages?', '労働生産性を定義する。専門化はそれをどう上げ、なぜ生産性が賃金にとって大事なのか。'),
        tb('33.3', 'Intra-Industry Trade between Similar Economies', '33-3-intra-industry-trade-between-similar-economies', 11, 'What are economies of scale, and how do they connect to Smith’s point about the extent of the market?', '規模の経済とは何か。それは市場の広さについてのスミスの考えとどうつながるか。'),
        qp(20, RV, 15), qp(33, CTQ, 15)),
      px: [['How many pins could ten workers make a day in Smith’s factory?', 'About 48,000.', 'Roughly 4,800 each.'],
        ['How many steps did Smith count in pin-making?', 'About eighteen.', 'Each done by different hands.'],
        ['Name Smith’s three reasons the division of labor raises output.', 'More skill, no time lost switching, and invention of better machines.', 'From Chapter I.'],
        ['What limits the division of labor?', 'The extent of the market.', 'Small markets cannot support specialists.'],
        ['What does specialization require to work?', 'Trade, so people can get what they do not make.', 'We specialize, then trade.'],
        ['In which year was The Wealth of Nations published?', '1776.', 'The same year as the US Declaration of Independence.']],
      pxj: [['スミスの工場で、10人は1日に何本のピンを作れたか。', '約4万8千本。', '1人あたり約4,800本。'],
        ['スミスはピン作りの作業をいくつと数えたか。', '約18。', 'それぞれちがう人が行う。'],
        ['分業が生産をふやすスミスの3つの理由をあげる。', 'うでが上がる、切りかえの時間を失わない、よい機械を考え出す。', '1章から。'],
        ['分業をかぎるものは何か。', '市場の広さ。', '小さな市場では専門家は暮らせない。'],
        ['専門化がうまくいくには何が要るか。', '取引。自分で作らないものを手に入れるために。', '専門化し、それから交換する。'],
        ['『国富論』は何年に出たか。', '1776年。', 'アメリカ独立宣言と同じ年。']]
    },
    lec5: {
      w: ['Comparative advantage asks who gives up the least to make something, not who is best at it in absolute terms.',
        'Portugal is much better at wine but only a little better at cloth, so wine is where its advantage is greatest and its sacrifice smallest.',
        'An hour of the doctor’s typing costs an hour of seeing patients, which is worth far more than the time her assistant needs to type.'],
      wj: ['比較優位は、何かを作るときにあきらめるものがいちばん少ないのはだれかを問う。絶対的にいちばん上手なのはだれか、ではない。',
        'ポルトガルはワインはずっと上手で、布は少しだけ上手なので、いちばん得意で犠牲の少ないのはワイン。',
        '医者が1時間タイプすると、1時間の診察をあきらめることになり、それは助手がタイプにかける時間よりずっと値打ちがある。'],
      q: [['Why do both countries gain in Ricardo’s example, even though England is worse at making both goods?', 'Each country makes the good it gives up least to produce, so together they make more, and trade lets both share the larger total', ['Because England pays Portugal a tax', 'Because Portugal stops making anything', 'Because trade creates goods out of nothing'], 'Specializing by comparative advantage raises total output.'],
        ['Mina can bake 10 cakes or sew 5 shirts in a day. Joon can bake 6 cakes or sew 4 shirts. Who should sew shirts, if they trade?', 'Joon, because a shirt costs him only 1.5 cakes, while it costs Mina 2 cakes', ['Mina, because she sews more shirts per day', 'Nobody should sew shirts', 'Both should do everything themselves'], 'Compare opportunity costs, not totals.']],
      qj: [['リカードの例で、イギリスはどちらの品物も下手なのに、両方の国が得をするのはなぜ？', 'それぞれの国が、作るときにあきらめるものがいちばん少ない品物を作るので、全体でより多く作れ、貿易で大きくなった合計を分けられるから', ['イギリスがポルトガルに税をはらうから', 'ポルトガルが何も作らなくなるから', '貿易は無から品物を生むから'], '比較優位で専門化すると、全体の生産がふえる。'],
        ['ミナは1日にケーキ10個か、シャツ5枚を作れます。ジュンはケーキ6個か、シャツ4枚です。交換するなら、シャツはだれが作るべき？', 'ジュン。シャツ1枚のコストは、ジュンはケーキ1.5個、ミナはケーキ2個だから', ['ミナ。1日に作れるシャツが多いから', 'だれもシャツを作るべきでない', '2人とも全部自分で作るべき'], '合計でなく機会費用をくらべる。']],
      x: [['In Ricardo’s numbers, Portugal needs 80 workers for its wine and 90 for its cloth; England needs 120 for wine and 100 for cloth. What does a unit of cloth cost Portugal in wine?', 'About 1.1 units of wine (90/80), more than the 0.83 units of wine it costs England (100/120), so England should make cloth', ['Nothing, because Portugal is better at everything', 'Exactly 2 units of wine', 'The same as it costs England'], 'Opportunity costs decide who should specialize.'],
        ['In Bastiat’s satire, candle-makers ask the government to block out the sun because it is "unfair" foreign competition. What point is he making?', 'Protecting a producer from cheaper supply makes everyone else poorer; free light, like cheap imports, is a gain', ['The sun should be taxed', 'Candles are better than sunlight', 'Trade is always harmful'], 'A reductio of protectionism.']],
      xj: [['リカードの数では、ポルトガルはワインに80人、布に90人が要り、イギリスはワインに120人、布に100人が要ります。ポルトガルにとって布1単位のコストは、ワインでいくつ？', 'ワイン約1.1単位（90÷80）。イギリスの約0.83単位（100÷120）より多いので、布はイギリスが作るべき', ['ゼロ。ポルトガルはすべてが上手だから', 'ちょうどワイン2単位', 'イギリスと同じ'], '機会費用が、だれが専門化すべきかを決める。'],
        ['バスティアの風刺では、ろうそく屋が、太陽は「不公平な」外国の競争相手だから、政府に太陽をさえぎってほしいとたのみます。彼の言いたいことは？', '安い供給から生産者を守ると、ほかのみなが貧しくなる。ただの光は、安い輸入品と同じく得である', ['太陽に税をかけるべき', 'ろうそくは日光よりよい', '貿易はいつも害がある'], '保護主義をばかばかしさで示す。']],
      f: { tr: 'Pick two people you know (or two countries) and two tasks. Make up realistic numbers for how much each can do in an hour. Compute the opportunity costs, decide who should specialize in what, and show with numbers that both can be better off after trading. Add one sentence on a real cost of trade, such as people who lose jobs.',
        trj: '知っている2人（または2つの国）と、2つの作業を選ぶ。それぞれが1時間でどれだけできるか、ありそうな数を作る。機会費用を計算し、だれが何に専門化すべきかを決め、交換すれば両方が得をすることを数で示す。仕事を失う人など、貿易のほんとうのコストを1文足す。',
        tm: 'My mother can cook 4 dishes or fold 20 shirts in an hour; I can cook 1 dish or fold 10 shirts. My mother is better at both. But one dish costs her 5 shirts of folding, while it costs me 10 shirts, so she has the comparative advantage in cooking; one folded shirt costs me only 0.1 dishes against her 0.2, so I should fold. If we each spend two hours on both tasks half-and-half, we get 5 dishes and 30 shirts. If she cooks for two hours and I fold for two hours, we get 8 dishes and 20 shirts; with one more hour of my folding we would have 8 dishes and 30 shirts, more of both than before. The real cost is that I never get better at cooking, so it is worth letting me practice sometimes.',
        tmj: '母は1時間で料理4品か、シャツ20枚をたためる。わたしは料理1品か、シャツ10枚。母はどちらも上手。でも、料理1品のコストは母がシャツ5枚、わたしはシャツ10枚なので、料理の比較優位は母にある。シャツ1枚のコストは、わたしは料理0.1品、母は0.2品なので、わたしがたたむべき。2人がそれぞれ2時間を両方に半分ずつ使うと、料理5品とシャツ30枚。母が2時間料理し、わたしが2時間たたむと、料理8品とシャツ20枚。わたしがもう1時間たためば料理8品とシャツ30枚で、前より両方多い。ほんとうのコストは、わたしの料理がうまくならないこと。だから、ときどき練習させてもらう価値がある。',
        refs: ['David Ricardo, On the Principles of Political Economy and Taxation (1817), Chapter VI "On Foreign Trade" (Chapter VII in the 3rd edition)', 'Frédéric Bastiat, "Petition of the Candlemakers" (1845)', 'Paul Krugman, "Ricardo’s Difficult Idea" (1996)', 'OpenStax, Principles of Economics 3e, Chapters 33–34'] },
      ...RD(src('David Ricardo, On the Principles of Political Economy and Taxation (1817), Chapter VI "On Foreign Trade," from the beginning through the example of England and Portugal', 'リカード『経済学と課税の原理』（1817年）6章「外国貿易について」のはじめから、イギリスとポルトガルの例まで（英語）', GB(33310), 25,
          'Copy Ricardo’s four numbers into a table. Why would Portugal import cloth it could make with fewer workers? What does he say keeps capital from moving freely between countries?', 'リカードの4つの数を表に写す。ポルトガルが、自分の国ならより少ない人で作れる布を輸入するのはなぜか。資本が国のあいだを自由に動かない理由を、彼は何と言うか。'),
        src('Frédéric Bastiat, Sophisms of the Protectionists (1845), "Petition from the Manufacturers of Candles, Wax-Lights, Lamps…"', 'バスティア『保護主義のソフィズム』（1845年）「ろうそく・ろう灯・ランプ…の製造業者からの請願」（英語）', GB(20161), 14,
          'What do the candle-makers ask for, and which arguments sound like real requests for protection today? Explain the joke in one sentence.', 'ろうそく屋は何をたのむか。今のほんとうの保護の要求に似ている理由はどれか。この冗談を1文で説明する。'),
        tb('33.1', 'Absolute and Comparative Advantage', '33-1-absolute-and-comparative-advantage', 17, 'Use the oil and corn example to explain absolute and comparative advantage. Which country should specialize in what?', '石油ととうもろこしの例で、絶対優位と比較優位を説明する。どの国が何に専門化すべきか。'),
        tb('33.2', 'What Happens When a Country Has an Absolute Advantage in All Goods', '33-2-what-happens-when-a-country-has-an-absolute-advantage-in-all-goods', 16, 'Work through the shoes and refrigerators example. Show how both countries gain from trade.', 'くつと冷蔵庫の例を順にたどる。両方の国が貿易で得をすることを示す。'),
        qp(33, RV, 15), qp(33, PR, 15)),
      px: [['Define comparative advantage.', 'Being able to produce something at a lower opportunity cost than others.', 'Not the same as being best.'],
        ['Define absolute advantage.', 'Being able to produce more of something with the same resources.', 'Being the most productive.'],
        ['Who first explained comparative advantage with wine and cloth?', 'David Ricardo, in 1817.', 'England and Portugal.'],
        ['In Ricardo’s example, what should England make?', 'Cloth.', 'Its disadvantage is smallest there.'],
        ['Why should the doctor not type her own letters?', 'Her time is worth more seeing patients.', 'The opportunity cost of typing is high for her.'],
        ['Can trade hurt some people even if a country gains?', 'Yes. Workers in industries facing imports can lose jobs.', 'Gains overall, but not for everyone.']],
      pxj: [['比較優位を定義する。', 'ほかよりも低い機会費用で何かを作れること。', 'いちばん上手と同じではない。'],
        ['絶対優位を定義する。', '同じ資源で、より多く作れること。', 'いちばん生産性が高いこと。'],
        ['ワインと布で最初に比較優位を説明したのはだれか。', '1817年のデヴィッド・リカード。', 'イギリスとポルトガル。'],
        ['リカードの例で、イギリスは何を作るべきか。', '布。', 'そこで不利がいちばん小さい。'],
        ['医者が自分で手紙をタイプすべきでないのはなぜか。', '診察に使う時間のほうが値打ちがある。', 'タイプの機会費用が高い。'],
        ['国全体が得をしても、貿易で損をする人はいるか。', 'いる。輸入品と競う産業の働き手は仕事を失うことがある。', '全体では得だが、全員ではない。']]
    },
    lec11: {
      w: ['In Akerlof’s paper, a "lemon" is a used car with hidden problems that the buyer cannot see before buying.',
        'Buyers who cannot tell good cars from bad will pay only an average price, so owners of good cars find the offer too low and keep them.',
        'Asymmetric information means one side of a deal knows much more than the other, like a seller who knows the car’s history.'],
      wj: ['アカロフの論文で「レモン」とは、買う前には見えない問題をかかえた中古車のこと。',
        'よい車と悪い車を見分けられない買い手は、平均の値段しかはらわないので、よい車の持ち主には安すぎ、手放さない。',
        '情報の非対称とは、取引の一方が他方よりずっと多くを知っていること。車の過去を知る売り手のように。'],
      q: [['Why do warranties help solve the lemons problem?', 'A seller who offers to pay for repairs shows confidence that the car is good, which a lemon seller could not afford', ['Because warranties make all cars new', 'Because buyers never read them', 'Because they hide information from buyers'], 'A costly promise signals quality.'],
        ['You want to buy a used laptop online from a stranger. Which step best reduces the information problem?', 'Buy through a platform with seller ratings and a return period, and ask for photos of the serial number and battery health', ['Pay the highest price, since expensive means good', 'Never ask any questions, to be polite', 'Choose the seller with no reviews'], 'Reviews, inspection and returns shrink the information gap.']],
      qj: [['保証が、レモンの問題を解決する助けになるのはなぜ？', '修理代をはらうと申し出る売り手は、車がよいという自信を示す。レモンの売り手にはそれができないから', ['保証がすべての車を新品にするから', '買い手は保証をけっして読まないから', '買い手から情報をかくすから'], 'コストのかかる約束は、質のしるしになる。'],
        ['見知らぬ人から中古のノートパソコンをネットで買いたいとします。情報の問題をいちばんへらすのは？', '売り手の評価と返品の期間があるサイトを通して買い、製造番号とバッテリーの状態の写真をたのむ', ['高いものはよいので、いちばん高い値段をはらう', '失礼なので何も聞かない', '評価がない売り手を選ぶ'], '評価・点検・返品が情報の差をちぢめる。']],
      x: [['Akerlof wrote that his "Market for Lemons" paper was rejected two or three times by editors who thought its point was too trivial. Why might a simple idea still deserve a Nobel Prize?', 'A simple model can explain many real markets, such as insurance, credit and hiring, where hidden information changes everything', ['Because the editors were paid to reject it', 'Because Nobel Prizes go only to long papers', 'Because the paper was about fruit'], 'Simple ideas can have wide reach.'],
        ['Health insurers worry that people who know they are sick are more eager to buy insurance. Which lemons idea does this match?', 'Adverse selection: the side with hidden information chooses in a way that hurts the other side', ['Comparative advantage', 'Division of labor', 'Compound interest'], 'Asymmetric information also shapes insurance.']],
      xj: [['アカロフは、「レモンの市場」の論文が、話が単純すぎると考えた編集者に2〜3回ことわられたと書きました。単純な考えがそれでもノーベル賞に値するのはなぜ？', '単純なモデルが、保険・貸し借り・採用など、かくれた情報がすべてを変える多くの市場を説明できるから', ['編集者がことわるようにお金をもらっていたから', 'ノーベル賞は長い論文にしか出ないから', '論文が果物についてだったから'], '単純な考えは広く届く。'],
        ['医療保険の会社は、自分が病気だと知っている人ほど保険に入りたがることを心配します。これはレモンのどの考えに当てはまる？', '逆選択：かくれた情報をもつ側が、相手に損になるように選ぶこと', ['比較優位', '分業', '複利'], '情報の非対称は保険も形づくる。']],
      f: { tr: 'Think of a market where you once worried about quality you could not see (a used phone, a room to rent, a tutor, a restaurant). Describe what the seller knew that you did not, how that could push good sellers out, and three tools that helped or could help you, such as reviews or guarantees. Write five to seven sentences.',
        trj: '見えない質が心配になった市場を1つ思い出す（中古のスマホ、借りる部屋、家庭教師、レストランなど）。売り手が知っていてあなたが知らなかったこと、それがどうしてよい売り手を追い出しうるか、そして評価や保証など助けになった（なりうる）道具を3つ書く。5〜7文で。',
        tm: 'Last year I looked for a room to rent near my university. The landlord knew things I could not see during a ten-minute visit: whether the heating worked in winter, whether neighbors were noisy, and whether mold appeared in the rainy season. Because students cannot check this, we all offer about the same rent, so owners of really good rooms may prefer to rent through friends instead of open listings, and the rooms left online get worse on average. Three tools helped me. First, I read reviews from former tenants on a student forum. Second, I visited again at night and asked to see the bathroom ceiling. Third, I chose a landlord who agreed to a written promise to fix heating within a week. These tools made the hidden information visible, which is exactly what Akerlof’s idea predicts.',
        tmj: '去年、大学の近くで部屋をさがした。大家さんは、10分の見学ではわからないことを知っていた。冬に暖房がきくか、となりがうるさいか、梅雨にかびが出るか。学生はこれを確かめられないので、みな同じくらいの家賃を出す。だから、ほんとうによい部屋の持ち主は、公開の広告でなく知り合いに貸したがり、ネットに残る部屋は平均して悪くなりうる。3つの道具が助けになった。1つめ、学生の掲示板で前の住人の評価を読んだ。2つめ、夜にもう一度行き、浴室の天井を見せてもらった。3つめ、暖房を1週間以内に直すと書面で約束した大家さんを選んだ。どれも、かくれた情報を見えるようにする道具で、アカロフの考えが予想するとおりだ。',
        refs: ['George A. Akerlof, "The Market for ‘Lemons’: Quality Uncertainty and the Market Mechanism," Quarterly Journal of Economics 84 (1970)', 'George A. Akerlof, Biographical (Nobel Prize, 2001)', 'Michael Spence, "Job Market Signaling" (1973)', 'OpenStax, Principles of Economics 3e, Chapter 16'] },
      ...RD(src('George A. Akerlof, Biographical (written for the Nobel Prize, 2001), NobelPrize.org', 'ジョージ・アカロフの自伝（2001年のノーベル賞のために書いたもの、NobelPrize.org、英語）', 'https://www.nobelprize.org/prizes/economic-sciences/2001/akerlof/biographical/', 50,
          'How did Akerlof come to write "The Market for Lemons," and how did editors first react? What does his story suggest about simple ideas in research?', 'アカロフはどのように「レモンの市場」を書くことになり、編集者ははじめどう反応したか。彼の話は、研究での単純な考えについて何を示すか。'),
        tb('16.1', 'The Problem of Imperfect Information and Asymmetric Information', '16-1-the-problem-of-imperfect-information-and-asymmetric-information', 24, 'Explain the used-car example in the section. List the ways markets reduce imperfect information, and give one example of each.', '節の中古車の例を説明する。市場が不完全な情報をへらすやり方をあげ、それぞれ例を1つずつ書く。'),
        tb('16.2', 'Insurance and Imperfect Information', '16-2-insurance-and-imperfect-information', 36, 'Define moral hazard and adverse selection. How do deductibles and copayments help with each?', 'モラルハザードと逆選択を定義する。免責額や自己負担は、それぞれにどう役立つか。'),
        qp(16, RV, 15), qp(16, CTQ, 15)),
      px: [['What is a "lemon" in Akerlof’s paper?', 'A used car with hidden defects.', 'Only the seller knows.'],
        ['Define asymmetric information.', 'One side of a deal knows much more than the other.', 'The core of the lemons problem.'],
        ['Why do good cars leave the market?', 'Buyers pay only an average price, which is too low for good cars.', 'Then quality falls further.'],
        ['Name three tools that fix the problem.', 'Warranties, inspections and reviews (also trusted brands).', 'They make hidden quality visible.'],
        ['Define adverse selection.', 'The side with hidden information selects in a way that hurts the other side.', 'For example, sicker people buying more insurance.'],
        ['When did Akerlof share the Nobel Prize?', 'In 2001.', 'With Michael Spence and Joseph Stiglitz.']],
      pxj: [['アカロフの論文の「レモン」とは何か。', 'かくれた欠陥のある中古車。', '売り手だけが知っている。'],
        ['情報の非対称を定義する。', '取引の一方が他方よりずっと多くを知っていること。', 'レモンの問題の中心。'],
        ['よい車が市場から消えるのはなぜか。', '買い手は平均の値段しか出さず、よい車には安すぎるから。', 'すると質がさらに下がる。'],
        ['問題を直す道具を3つあげる。', '保証・点検・評価（ほかに信頼されるブランド）。', 'かくれた質を見えるようにする。'],
        ['逆選択を定義する。', 'かくれた情報をもつ側が、相手に損になるように選ぶこと。', 'たとえば病気の人ほど保険に入る。'],
        ['アカロフがノーベル賞を分けあったのはいつか。', '2001年。', 'マイケル・スペンス、ジョセフ・スティグリッツと。']]
    },
    lec9: {
      w: ['For years the growing city sent its sewage straight into the Thames, and the hot summer of 1858 made the smell unbearable.',
        'An externality is a cost or benefit that falls on people who are not part of the deal, so the price leaves it out.',
        'The government paid the engineer Joseph Bazalgette to build a huge system of sewers that carried waste away from the city.'],
      wj: ['何年も、大きくなる町は下水をそのままテムズ川に流し、1858年の暑い夏、においががまんできないほどになった。',
        '外部性とは、取引に加わっていない人にかかるコストや得のこと。値段にはそれが入らない。',
        '政府は技師ジョゼフ・バザルジェットにお金をはらい、汚水を町から運び出す大きな下水道を作らせた。'],
      q: [['Why does a market with a negative externality produce too much of the polluting good?', 'Producers and buyers do not pay the full cost, because part of it falls on others, so the price is too low', ['Because polluters are always paid by the government', 'Because buyers enjoy pollution', 'Because the market price includes every cost'], 'Uncounted costs make the good look cheaper than it is.'],
        ['A late-night karaoke bar is next to an apartment building, and residents cannot sleep. Which policy uses the idea of this lecture?', 'Make the bar bear the cost, for example with soundproofing rules or a fee that rises with noise after midnight', ['Ignore it, since the bar’s customers are happy', 'Ask residents to pay the bar to sing more', 'Close every bar in the country'], 'Put the cost on whoever causes it.']],
      qj: [['負の外部性がある市場が、汚す品物を作りすぎるのはなぜ？', '作る人と買う人がコスト全部をはらわず、一部がほかの人にかかるので、値段が安すぎるから', ['汚す人はいつも政府からお金をもらうから', '買い手が汚染を楽しむから', '市場の値段はすべてのコストをふくむから'], '数えられないコストのせいで、品物が実際より安く見える。'],
        ['夜おそくまで開くカラオケ店がマンションのとなりにあり、住む人がねむれません。この講の考えを使う政策は？', '店にコストを負わせる。たとえば防音のきまりや、夜12時をすぎると音に応じて上がる料金', ['店の客は楽しいので放っておく', '住む人が店にお金をはらってもっと歌ってもらう', '国じゅうの店をすべてしめる'], 'コストを、生む人に負わせる。']],
      x: [['John Snow compared Londoners who got water from a company drawing it from the Thames in the city with those served by a company that had moved its intake upstream. What did he find, and how is it an externality?', 'Cholera deaths were far higher among customers of the company using sewage-polluted city water; the waste others dumped harmed people who never agreed to it', ['Both groups had exactly the same death rate', 'Water companies caused cholera on purpose', 'Only people who dumped sewage got sick'], 'Pollution imposed costs on third parties.'],
        ['Adam Smith argued that some public works, like roads, bridges and harbors, may be paid for by tolls or public funds because private buyers alone may not pay for them. Which kind of project does a city sewer system resemble?', 'A public work whose benefits reach almost everyone, so it is hard to sell to each person separately', ['A luxury that only rich people use', 'A private good sold in shops', 'A product no one benefits from'], 'Some goods need public provision or rules.']],
      xj: [['ジョン・スノウは、町なかのテムズ川から水をとる会社の客と、取水口を上流に移した会社の客をくらべました。何がわかり、それはどう外部性なのか？', '下水でよごれた町の水を使う会社の客で、コレラの死亡がずっと多かった。ほかの人が流した汚水が、同意していない人を害した', ['2つのグループの死亡率はまったく同じだった', '水の会社がわざとコレラを起こした', '下水を流した人だけが病気になった'], '汚染が第三者にコストを負わせた。'],
        ['アダム・スミスは、道路・橋・港などの公共事業は、個人の買い手だけでははらわないかもしれないので、通行料や公のお金でまかなうことがあると論じました。町の下水道はどんな事業に似ている？', '得がほとんど全員に届くので、1人ずつに売るのがむずかしい公共事業', ['お金持ちだけが使うぜいたく品', '店で売る私的な品物', 'だれも得をしない品物'], '公が用意したり、きまりを作ったりする必要のある品物がある。']],
      f: { tr: 'Find one externality near you, negative or positive (noise, smoke, a beautiful garden, vaccination). Describe who causes it, who bears it, and why the price leaves it out. Then compare two fixes, such as a rule, a tax or fee, or a public project, and say which you would choose and why. Write six to eight sentences.',
        trj: '身近な外部性を1つ見つける。負でも正でもよい（騒音、けむり、きれいな庭、予防接種など）。だれが生み、だれが負い、なぜ値段にふくまれないかを書く。そのうえで、きまり・税や料金・公共事業など、2つの直し方をくらべ、どちらを選ぶか、なぜかを書く。6〜8文で。',
        tm: 'On my street, a restaurant grills meat on an outdoor charcoal grill every evening. The smoke drifts into nearby apartments, so residents who never eat there breathe it and must close their windows. The restaurant’s prices include charcoal, meat and wages, but not the cost to neighbors’ health and comfort, so it produces more smoke than it would if it paid that cost. One fix is a rule that requires a smoke filter on the grill. Another is a fee based on measured smoke, which would let the restaurant choose the cheapest way to cut it. I would choose the filter rule first, because measuring smoke every day is hard and a filter works right away; if the rule proved too strict for small shops, the city could help pay for filters, much as London used public money to build Bazalgette’s sewers.',
        tmj: 'わたしの通りでは、ある食堂が毎晩、外の炭火で肉を焼く。けむりが近くのマンションに流れ、そこで食べない住人もすって、窓をしめなければならない。食堂の値段には炭・肉・給料は入るが、となりの人の健康と快適さのコストは入らないので、そのコストをはらう場合より多くのけむりを出す。1つの直し方は、焼き台にけむりのフィルターをつけるきまり。もう1つは、けむりの量に応じた料金で、食堂はいちばん安いへらし方を選べる。わたしは、まずフィルターのきまりを選ぶ。毎日けむりをはかるのはむずかしく、フィルターはすぐ効くから。小さな店にきびしすぎるなら、ロンドンがバザルジェットの下水道に公のお金を使ったように、市がフィルター代を助けることもできる。',
        refs: ['John Snow, On the Mode of Communication of Cholera (2nd ed., 1855)', 'Adam Smith, The Wealth of Nations (1776), Book V, Chapter I, Part III, Article I', 'Arthur C. Pigou, The Economics of Welfare (1920)', 'Stephen Halliday, The Great Stink of London (1999)', 'OpenStax, Principles of Economics 3e, Chapters 12–13'] },
      ...RD(src('John Snow, On the Mode of Communication of Cholera (2nd ed., 1855), pages 68–80: the new water supply of the Lambeth Company and the comparison of the two water companies', 'ジョン・スノウ『コレラの伝わり方について』（第2版、1855年）68〜80ページ：ランベス社の新しい水と、2つの水道会社のくらべ（英語）', 'https://archive.org/details/b28985266', 30,
          'Where did each company take its water, and what changed in 1852? Why does Snow call the situation an experiment "on the grandest scale"? Who paid the cost of the sewage in the river?', 'それぞれの会社はどこから水をとり、1852年に何が変わったか。スノウがこの状況を「最大の規模の」実験とよぶのはなぜか。川の汚水のコストをはらったのはだれか。'),
        WN('Book V, Chapter I, Part III, Article I "Of the Public Works and Institutions for Facilitating the Commerce of the Society," the first part on roads, bridges, canals and harbors', '第5編1章3節1項「社会の商業を助ける公共事業と施設について」の、道路・橋・運河・港のはじめの部分', 41,
          'Who does Smith think should pay for a road or a bridge, and why does he like tolls? When might a public work be badly managed?', 'スミスは、道路や橋の代金はだれがはらうべきだと考え、なぜ通行料を好むのか。公共事業がうまく管理されないのはどんなときか。'),
        tb('12.1', 'The Economics of Pollution', '12-1-the-economics-of-pollution', 11, 'Use the section’s refrigerator example to explain how a negative externality changes the supply curve. Who is the "third party"?', '節の冷蔵庫の例を使って、負の外部性が供給曲線をどう変えるかを説明する。「第三者」はだれか。'),
        tb('12.2', 'Command-and-Control Regulation', '12-2-command-and-control-regulation', 3, 'What is command-and-control regulation, and what are its weaknesses?', '直接規制とは何か。その弱点は何か。'),
        tb('13.3', 'Public Goods', '13-3-public-goods', 16, 'Define nonexcludable and nonrival. Why is a sewer system close to a public good, and what is the free-rider problem?', '排除できない・競合しないを定義する。下水道が公共財に近いのはなぜか。ただ乗りの問題とは何か。'),
        qp(12, RV, 15), qp(13, RV, 15)),
      px: [['What was the Great Stink?', 'The terrible smell of the Thames in the hot summer of 1858.', 'Caused by sewage in the river.'],
        ['Define an externality.', 'A cost or benefit that falls on people outside the deal.', 'Left out of the market price.'],
        ['Give an example of a positive externality.', 'A vaccination, which also protects others (or a neighbor’s garden).', 'Benefits spill over.'],
        ['Why is there too much pollution in an unregulated market?', 'Polluters do not pay the full cost.', 'The price is too low.'],
        ['Who built London’s new sewers?', 'The engineer Joseph Bazalgette, paid by the government.', 'A public project.'],
        ['Name two kinds of policy to fix a negative externality.', 'Rules (regulation) and taxes or fees (market-oriented tools).', 'Also public projects.']],
      pxj: [['大悪臭とは何か。', '1858年の暑い夏のテムズ川のひどいにおい。', '川の下水が原因。'],
        ['外部性を定義する。', '取引の外の人にかかるコストや得。', '市場の値段に入らない。'],
        ['正の外部性の例をあげる。', 'ほかの人も守る予防接種（となりの庭も）。', '得があふれ出る。'],
        ['規制のない市場で汚染が多すぎるのはなぜか。', '汚す人がコスト全部をはらわないから。', '値段が安すぎる。'],
        ['ロンドンの新しい下水道を作ったのはだれか。', '政府がお金をはらった技師ジョゼフ・バザルジェット。', '公共事業。'],
        ['負の外部性を直す政策を2種類あげる。', 'きまり（規制）と、税や料金（市場を使う道具）。', 'ほかに公共事業。']]
    },
    lec10: {
      w: ['Each farmer gets the whole gain from one more cow, while the cost of less grass is split among everyone, so adding cows looks worthwhile to each.',
        'Ostrom studied real villages and found that people can manage a shared resource well when they make clear rules together, watch each other and punish fairly.',
        'A commons is a resource that many people can use and that gets used up, like fish in shared waters.'],
      wj: ['牛を1頭ふやす得は、それぞれの農家がまるごともらい、草がへるコストはみなで分けるので、どの農家にも牛をふやすのが得に見える。',
        'オストロムは実際の村を調べ、人々がいっしょに明確なきまりを作り、たがいに見守り、公平に罰するとき、共有の資源をうまく管理できることを見つけた。',
        'コモンズ（共有地）とは、多くの人が使え、使うとへる資源のこと。共有の海の魚のように。'],
      q: [['Why did Ostrom find that small, graduated punishments work better than harsh ones at first?', 'A small first penalty warns people without destroying trust, and penalties rise only for those who keep breaking the rules', ['Because harsh punishments are illegal everywhere', 'Because people never break rules', 'Because small punishments cost the most'], 'Graduated sanctions keep cooperation alive.'],
        ['Residents of a shared house keep leaving dirty dishes in the kitchen. Using Ostrom’s design principles, what should they do?', 'Agree together on clear rules, take turns checking the kitchen, and use small fines that grow for repeat offenders', ['Wait for the landlord to clean forever', 'Sell the kitchen to one resident', 'Let everyone do as they like'], 'Self-made rules, monitoring and graduated sanctions.']],
      qj: [['オストロムが、はじめはきびしい罰より小さく段階的な罰のほうがうまくいくと見つけたのはなぜ？', '小さな最初の罰は信頼をこわさずに注意をうながし、くり返しきまりをやぶる人にだけ罰が重くなるから', ['きびしい罰はどこでも法律で禁じられているから', '人はけっしてきまりをやぶらないから', '小さな罰がいちばんお金がかかるから'], '段階的な罰が協力を生かしつづける。'],
        ['シェアハウスの住人が、台所に汚れた皿を置きっぱなしにしつづけます。オストロムの設計原理を使うと、どうすべき？', 'みなで明確なきまりを決め、交代で台所を見て、くり返す人ほど重くなる小さな罰金を使う', ['大家さんがずっとそうじするのを待つ', '台所を住人の1人に売る', 'みなの好きにさせる'], '自分たちで作るきまり、見守り、段階的な罰。']],
      x: [['Aristotle wrote that "what is common to many is taken least care of." How does this connect to Hardin’s tragedy of the commons?', 'Both say that when a resource belongs to everyone, each person has weak reasons to look after it', ['Aristotle said shared things are always cared for best', 'Hardin disagreed with every ancient writer', 'Both were talking only about money'], 'An old observation, a modern name.'],
        ['A coastal town’s fishers agree that each boat may fish only on certain days, elect members to watch the harbor, and settle disputes at a monthly meeting. Which researcher’s findings does this match?', 'Elinor Ostrom’s: communities can manage commons with their own rules, monitoring and conflict-resolution', ['Adam Smith’s pin factory', 'Akerlof’s market for lemons', 'Keynes’s paradox of thrift'], 'Local self-governance of a commons.']],
      xj: [['アリストテレスは「多くの人に共通のものは、いちばん世話をされない」と書きました。これはハーディンの共有地の悲劇とどうつながる？', 'どちらも、資源がみなのものだと、ひとりひとりが世話をする理由が弱くなると言う', ['アリストテレスは共有のものがいちばん大事にされると言った', 'ハーディンはすべての古代の書き手に反対した', 'どちらもお金の話だけをしていた'], '古い観察に、今の名前。'],
        ['ある海辺の町の漁師たちは、どの船も決まった日にだけ漁をし、港を見張る人を選び、月1回の集まりで争いを解決すると決めました。これはだれの発見に当てはまる？', 'エリノア・オストロム：共同体は、自分たちのきまり・見守り・争いの解決で共有地を管理できる', ['アダム・スミスのピン工場', 'アカロフのレモンの市場', 'ケインズの節約のパラドックス'], '共有地を地元で自分たちが治める。']],
      f: { tr: 'Choose a shared resource you use (a club room, a group chat, a park, a shared fridge, Wi-Fi). Describe how it could suffer a tragedy of the commons. Then write a short set of rules using at least four of Ostrom’s design principles, and explain in two sentences why people would follow them.',
        trj: '自分が使う共有の資源を1つ選ぶ（部室、グループチャット、公園、共有の冷蔵庫、Wi-Fi など）。共有地の悲劇がどう起きうるかを書く。そのうえで、オストロムの設計原理を4つ以上使った短いきまりを書き、人がなぜそれを守るかを2文で説明する。',
        tm: 'Our club shares one fridge, and it is always full of old food because each person gains from storing things but nobody pays the cost of cleaning. Rules: (1) Clear boundaries: only members may use it, and each item needs a name and date. (2) Rules fit local conditions: one shelf per three members, because the fridge is small. (3) Members who use it decide the rules at the first meeting of each term. (4) Monitoring: two members take turns each week to check dates. (5) Graduated sanctions: first an unlabeled item gets a sticker, the second time it is removed, and a third time the member cleans the fridge. (6) Disputes go to a quick vote in the group chat. People will follow these rules because they helped write them and because the checking is shared fairly, so nobody feels they are cleaning up for others.',
        tmj: '部の冷蔵庫は1台を共有していて、いつも古い食べ物でいっぱいだ。ものをしまう得はひとりひとりにあるが、そうじのコストはだれもはらわないからだ。きまり：(1) はっきりした境界：使えるのは部員だけ、品物には名前と日付を書く。(2) 地元の事情に合うきまり：冷蔵庫が小さいので3人に1段。(3) 使う部員が、毎学期はじめの集まりできまりを決める。(4) 見守り：毎週2人が交代で日付を確かめる。(5) 段階的な罰：名前のない品物は1回めはシール、2回めは取り出し、3回めはその部員が冷蔵庫をそうじ。(6) 争いはグループチャットですぐ投票。人がこのきまりを守るのは、自分たちで作ったからで、見守りも公平に分けるので、だれもほかの人の後始末をしていると感じないからだ。',
        refs: ['Aristotle, Politics, Book II, Chapters III–V', 'Garrett Hardin, "The Tragedy of the Commons," Science 162 (1968)', 'Elinor Ostrom, Governing the Commons (1990)', 'Elinor Ostrom, "Beyond Markets and States," Nobel Prize Lecture (2009)', 'OpenStax, Principles of Economics 3e, Chapters 12–13'] },
      ...RD(src('Aristotle, Politics, trans. William Ellis, Book II, Chapters III–V (on what is held in common and on property)', 'アリストテレス『政治学』（エリス訳）第2巻3〜5章（共有のものと財産について、英語）', GB(6762), 29,
          'Find the sentence about what "is common to many." Why does Aristotle prefer property to be private but its use to be shared? Would Ostrom agree?', '「多くの人に共通のもの」についての文を見つける。アリストテレスが、財産は私有にしつつ使うことは分かちあうのがよいと考えるのはなぜか。オストロムは賛成するだろうか。'),
        src('Elinor Ostrom, "Beyond Markets and States: Polycentric Governance of Complex Economic Systems," Nobel Prize Lecture (8 December 2009), sections 4 and 6', 'エリノア・オストロム「市場と国家をこえて」ノーベル賞講演（2009年12月8日）4節と6節（英語）', 'https://www.nobelprize.org/uploads/2018/06/ostrom_lecture.pdf', 33,
          'List Ostrom’s design principles in your own words. Which one do you think matters most for a fishing village, and why? What did field studies show that simple models missed?', 'オストロムの設計原理を自分のことばであげる。漁村にとってどれがいちばん大事だと思うか、なぜか。現地の調査は、単純なモデルが見落としたどんなことを示したか。'),
        tb('12.5', 'International Environmental Issues', '12-5-international-environmental-issues', 4, 'Why are global problems such as climate change hard to solve as commons? What makes international agreements difficult?', '気候変動のような地球の問題を、共有地として解くのがむずかしいのはなぜか。国どうしの合意をむずかしくするものは何か。'),
        tb('13.3', 'Public Goods', '13-3-public-goods', 16, 'How is a common resource different from a public good? Use the terms rival and excludable.', '共有の資源は公共財とどうちがうか。競合と排除のことばを使う。'),
        qp(13, CTQ, 15), qp(12, CTQ, 15)),
      px: [['Who named the tragedy of the commons, and when?', 'Garrett Hardin, in 1968.', 'An ecologist.'],
        ['Why does each farmer add cows?', 'The gain is theirs, but the cost is shared.', 'Private gain, shared cost.'],
        ['Give two examples of commons.', 'Fish in shared waters and a shared forest (or a shared kitchen).', 'Rival but hard to exclude.'],
        ['What did Ostrom find?', 'Communities can manage commons with their own clear rules, monitoring and fair sanctions.', 'Not only governments or private owners.'],
        ['Name three of Ostrom’s design principles.', 'Clear boundaries, monitoring, graduated sanctions (also local rule-making and conflict resolution).', 'From her Nobel lecture.'],
        ['When did Ostrom win the Nobel Prize?', 'In 2009, as the first woman to win it in economics.', 'Shared with Oliver Williamson.']],
      pxj: [['共有地の悲劇と名づけたのはだれで、いつか。', '1968年のギャレット・ハーディン。', '生態学者。'],
        ['どの農家も牛をふやすのはなぜか。', '得は自分のもので、コストはみなで分けるから。', '自分の得、みなのコスト。'],
        ['共有地の例を2つあげる。', '共有の海の魚と共有の森（共有の台所も）。', '競合するが、排除しにくい。'],
        ['オストロムは何を見つけたか。', '共同体は、自分たちの明確なきまり・見守り・公平な罰で共有地を管理できる。', '政府や私有だけではない。'],
        ['オストロムの設計原理を3つあげる。', 'はっきりした境界・見守り・段階的な罰（ほかに地元でのきまり作りと争いの解決）。', 'ノーベル講演から。'],
        ['オストロムがノーベル賞をとったのはいつか。', '2009年。経済学で初めての女性。', 'オリバー・ウィリアムソンと分けあった。']]
    },
    lec6: {
      w: ['Each stone had to be cut on a distant island and brought home by a dangerous canoe or raft trip, so it was rare and costly to replace.',
        'The big stones were too heavy to move, so the islanders simply remembered who owned each stone now, like a shared record.',
        'Even a stone nobody could see kept its value because everyone agreed it existed, which shows money rests on shared trust.'],
      wj: ['どの石も遠い島で切り出し、危ないカヌーやいかだの旅で運ばなければならなかったので、めずらしく、かわりを作るのが大変だった。',
        '大きな石は重すぎて動かせないので、島の人はただ、今だれがその石の持ち主かを覚えていた。みなで共有する記録のように。',
        'だれも見られない石も、みなが存在をみとめたので値打ちを保った。お金は共有する信頼の上に立つことを示す。'],
      q: [['Why did people invent money instead of always bartering goods directly?', 'Barter needs a "double coincidence of wants," and money lets anyone trade with anyone by using one thing everyone accepts', ['Because goods could not be counted', 'Because kings forbade barter everywhere', 'Because money is tastier than food'], 'Money solves the problem of matching wants.'],
        ['In a prison camp, people start using packs of cigarettes to price and trade goods, even those who do not smoke. What does this show?', 'Anything widely accepted can work as money, because its value rests on people agreeing to take it', ['Only governments can create money', 'Cigarettes are the best possible money', 'Non-smokers do not understand trade'], 'Money is defined by its functions, not its material.']],
      qj: [['人々が、いつも品物どうしを直接交換するのでなく、お金を発明したのはなぜ？', '物々交換には「ほしいものの二重の一致」が要るが、お金はみなが受けとる1つのものを使うので、だれとでも取引できるから', ['品物を数えられなかったから', '王がどこでも物々交換を禁じたから', 'お金は食べ物よりおいしいから'], 'お金は、ほしいものを合わせる問題を解く。'],
        ['ある収容所で、たばこを吸わない人もふくめ、人々がたばこの箱で品物の値段をつけ、取引しはじめます。これは何を示す？', '広く受けとられるものなら何でもお金になれる。その値打ちは、人々が受けとることに合意していることにあるから', ['お金を作れるのは政府だけ', 'たばこはいちばんよいお金', 'たばこを吸わない人は取引がわからない'], 'お金は材料でなく、はたらきで決まる。']],
      x: [['William Furness reported that German officials once fined Yap chiefs by painting black crosses on their most valuable stones, and the chiefs then repaired the roads to have the crosses removed. What does this story show?', 'The stones’ value lay in what people agreed about ownership, so a mark changing the agreed claim worked as a fine even though no stone moved', ['The paint made the stones heavier', 'The Germans wanted the stones for buildings', 'Stone money had no value at all'], 'Money as record and agreement.'],
        ['Adam Smith wrote that in one Scottish village, workmen carried nails instead of money to the baker’s shop or the alehouse. Which function of money do the nails serve?', 'A medium of exchange, accepted in trade for other goods', ['A tax paid to the king', 'A building material only', 'A way to avoid trade'], 'Many goods have served as money.']],
      xj: [['ウィリアム・ファーネスは、ドイツの役人がヤップの首長たちに罰として、いちばん値打ちのある石に黒い十字を描き、首長たちが道を直すと十字を消したと書いています。この話は何を示す？', '石の値打ちは、だれのものかについての人々の合意にあったので、石を動かさなくても、合意された権利を変える印が罰としてはたらいた', ['ペンキで石が重くなった', 'ドイツ人は建物のために石がほしかった', '石のお金には値打ちがまったくなかった'], '記録と合意としてのお金。'],
        ['アダム・スミスは、スコットランドのある村では、職人がお金のかわりにくぎをパン屋や酒場に持っていったと書きました。くぎはお金のどのはたらきをしている？', '交換の手段。ほかの品物との取引で受けとられる', ['王にはらう税', '建てる材料だけ', '取引をさけるやり方'], '多くの品物がお金の役をしてきた。']],
      f: { tr: 'Imagine your class decides to create its own money for one month (for example, for borrowing books or trading snacks). Write a plan of six to eight sentences: what the money is, how people know who owns what, how much of it exists, how you keep people’s trust, and what could make it fail. Use the four functions of money.',
        trj: 'クラスで1か月だけ自分たちのお金を作るとする（本の貸し借りやおやつの交換のためなど）。6〜8文で計画を書く：お金は何か、だれが何を持っているかをどう知るか、どれだけあるか、信頼をどう保つか、何で失敗しうるか。お金の4つのはたらきを使う。',
        tm: 'Our class money is called "leaves," and like Yap’s stones it is mainly a record: a shared spreadsheet that the class treasurer updates, and everyone can see it. Each student starts with 20 leaves, and only the class can vote to create more, so nobody can print money for themselves. Leaves work as a medium of exchange because people accept them when lending books or trading snacks, and as a unit of account because we price everything in leaves, for example one comic for two leaves a week. They are a store of value only if prices stay stable, so we promise not to add more than five percent new leaves during the month. Trust comes from the open record and from two people checking every change. The plan could fail if someone hacks the spreadsheet, if the treasurer cheats, or if the class votes to create too many leaves and prices rise, just like inflation in a real country.',
        tmj: 'クラスのお金は「リーフ」とよび、ヤップの石と同じくおもに記録だ。会計係が更新し、だれでも見られる共有の表計算。ひとりひとり20リーフから始め、ふやすのはクラスの投票だけなので、だれも自分のためにお金を刷れない。本の貸し借りやおやつの交換で受けとられるので交換の手段になり、すべての値段をリーフでつけるので計算の単位にもなる（たとえば漫画1冊を1週間2リーフ）。値段が安定してはじめて価値の保存になるので、1か月で新しいリーフを5%より多くふやさないと約束する。信頼は、公開の記録と、すべての変更を2人が確かめることから生まれる。表計算がのっとられたり、会計係がずるをしたり、クラスの投票でリーフをふやしすぎて値段が上がったりすれば失敗する。本物の国のインフレと同じだ。',
        refs: ['William Henry Furness III, The Island of Stone Money: Uap of the Carolines (1910), Chapter VII', 'Adam Smith, The Wealth of Nations (1776), Book I, Chapter IV', 'Milton Friedman, "The Island of Stone Money" (1991)', 'R. A. Radford, "The Economic Organisation of a P.O.W. Camp" (1945)', 'OpenStax, Principles of Economics 3e, Chapter 27'] },
      ...RD(src('William Henry Furness III, The Island of Stone Money: Uap of the Carolines (1910), Chapter VII "Money and Currency"', 'ファーネス『石のお金の島：カロリン諸島のヤップ』（1910年）7章「お金と通貨」（英語）', 'https://archive.org/details/islandstonemone01furngoog', 24,
          'How were fei made and brought to Yap? Retell the story of the stone at the bottom of the sea and the story of the painted crosses. Furness writes as an American visitor in 1910: where do you notice his outsider’s view?', 'フェイはどのように作られ、ヤップへ運ばれたか。海の底の石の話と、描かれた十字の話を語りなおす。ファーネスは1910年のアメリカ人の訪問者として書いている。外から見る目を感じるのはどこか。'),
        WN('Book I, Chapter IV "Of the Origin and Use of Money"', '第1編4章「お金の起源と使い方について」', 22,
          'Why does Smith say every prudent person would keep some commodity that others will accept? List the things he says served as money. Why did metals win?', 'スミスは、なぜかしこい人はほかの人が受けとる品物をいくらか持っておくと言うのか。お金の役をしたと彼があげるものを書き出す。なぜ金属が勝ったのか。'),
        tb('27.1', 'Defining Money by Its Functions', '27-1-defining-money-by-its-functions', 8, 'Name and explain the four functions of money. Which ones did Yap’s stones serve?', 'お金の4つのはたらきをあげて説明する。ヤップの石はどれをはたしたか。'),
        tb('27.2', 'Measuring Money: Currency, M1, and M2', '27-2-measuring-money-currency-m1-and-m2', 9, 'What is the difference between M1 and M2? Why is most money today just numbers in bank records?', 'M1 と M2 のちがいは何か。今のお金のほとんどが銀行の記録の数にすぎないのはなぜか。'),
        tb('27.3', 'The Role of Banks', '27-3-the-role-of-banks', 23, 'How do banks act as intermediaries? Compare a bank’s record of who owns what with Yap’s shared memory of stone owners.', '銀行はどのように仲立ちをするか。だれが何を持つかの銀行の記録を、ヤップの石の持ち主についての共有の記憶とくらべる。'),
        qp(27, RV, 15), qp(27, CTQ, 15)),
      px: [['What were Yap’s large stone coins called?', 'Fei (also rai).', 'Some taller than a person.'],
        ['Why were they valuable?', 'They came from far away by a dangerous voyage.', 'Rare and costly to replace.'],
        ['What happened when a big stone changed owners?', 'It usually stayed in place; people remembered the new owner.', 'Money as a shared record.'],
        ['Name the four functions of money.', 'Medium of exchange, unit of account, store of value, standard of deferred payment.', 'From the textbook.'],
        ['What is a double coincidence of wants?', 'In barter, each side must want what the other has.', 'Money removes this need.'],
        ['What do a banknote and a sunken stone have in common?', 'Both work because people trust and agree on their value.', 'Money is trust.']],
      pxj: [['ヤップの大きな石のお金は何とよばれたか。', 'フェイ（ライとも）。', '人より背の高いものもある。'],
        ['なぜ値打ちがあったか。', '危ない航海で遠くから運ばれたから。', 'めずらしく、かわりを作りにくい。'],
        ['大きな石の持ち主が変わるとどうなったか。', 'ふつうはその場にあり、人々が新しい持ち主を覚えた。', '共有の記録としてのお金。'],
        ['お金の4つのはたらきをあげる。', '交換の手段・計算の単位・価値の保存・あとではらう基準。', '教科書から。'],
        ['ほしいものの二重の一致とは何か。', '物々交換では、それぞれが相手の持つものをほしがっていなければならないこと。', 'お金がこの必要をなくす。'],
        ['お札と海にしずんだ石の共通点は何か。', 'どちらも、人々がその値打ちを信じ、合意しているからはたらく。', 'お金は信頼。']]
    },
    lec8: {
      w: ['Franklin required the money to be lent to young workers starting their trades and the interest added back, with part usable after 100 years and the rest after 200.',
        'Compound interest means you earn interest on your original money and also on the interest added before, so growth speeds up over time.',
        'By the rule of 72, divide 72 by the yearly rate: 72 ÷ 6 = 12, so money doubles in about 12 years at 6 percent.'],
      wj: ['フランクリンは、そのお金を仕事を始める若い職人に貸し、利子をもどし入れつづけ、一部は100年後、残りは200年後に使えるようにした。',
        '複利とは、元のお金だけでなく、前に足された利子にも利子がつくこと。だから時がたつほど増え方が速くなる。',
        '72の法則：72を年の利率でわる。72÷6＝12なので、6%なら約12年で2倍になる。'],
      q: [['Why does compound interest make the same habit (saving or borrowing) so much more powerful over long periods?', 'Each year’s interest is added to the base, so the amount that earns interest keeps growing, and the gap widens faster and faster', ['Because banks double every balance each year', 'Because interest is paid only once', 'Because time has no effect on money'], 'Exponential growth: small rates, long time.'],
        ['A student has a 1,000,000-won credit card balance at 18 percent a year and pays nothing. Using the rule of 72, about how long until the balance doubles?', 'About 4 years (72 ÷ 18 = 4)', ['About 18 years', 'About 72 years', 'It never grows if you do not use the card'], 'Compounding works the same way for debt.']],
      qj: [['複利のせいで、同じ習慣（貯金や借金）が、長い期間でずっと強い力をもつのはなぜ？', '毎年の利子がもとに足されるので、利子のつく額がふえつづけ、差がどんどん速く広がるから', ['銀行が毎年残高を2倍にするから', '利子は1回しかはらわれないから', '時間はお金に何の影響もないから'], '指数の増え方：小さな利率と長い時間。'],
        ['ある学生には年18%のクレジットカードの残高が100万ウォンあり、何もはらっていません。72の法則で、残高が2倍になるのは約何年後？', '約4年（72÷18＝4）', ['約18年', '約72年', 'カードを使わなければふえない'], '複利は借金にも同じようにはたらく。']],
      x: [['Franklin’s codicil predicted that his 1,000 pounds would grow to over 130,000 pounds in 100 years and about 4,061,000 pounds in 200 years at 5 percent. Why is the second hundred years so much larger than the first?', 'Compounding works on the much bigger base built up in the first century, so the same rate adds far more money', ['Because the interest rate rose to 50 percent', 'Because Franklin added more money later', 'Because the second century was longer'], 'The base matters as much as the rate.'],
        ['Two friends each save 100,000 won a month at the same rate. One starts at 25 and stops at 35; the other starts at 35 and saves until 65. Why can the first friend end with a similar or larger amount?', 'The early savings have many more years to compound', ['Because younger people get special interest rates', 'Because saving after 35 is not allowed', 'Because money saved later disappears'], 'Time is the strongest ingredient in compounding.']],
      xj: [['フランクリンの遺言の追加書は、5%で、1,000ポンドが100年で13万ポンドより多く、200年で約406万1千ポンドになると見こみました。2つめの100年が、はじめの100年よりずっと大きいのはなぜ？', '複利が、はじめの100年でたまったずっと大きなもとにはたらくので、同じ利率でもはるかに多くのお金を足すから', ['利率が50%に上がったから', 'フランクリンがあとでお金を足したから', '2つめの100年のほうが長かったから'], '利率と同じくらい、もとの大きさが大事。'],
        ['2人の友だちが同じ利率で毎月10万ウォンずつためます。1人は25歳から35歳まで、もう1人は35歳から65歳までためます。はじめの友だちが同じくらいか多い額になりうるのはなぜ？', '早くためたお金は、複利がはたらく年数がずっと長いから', ['若い人には特別な利率があるから', '35歳をすぎると貯金が許されないから', 'あとでためたお金は消えるから'], '複利でいちばん強い材料は時間。']],
      f: { tr: 'Make a simple table (by hand or in a spreadsheet) for 100,000 won growing at 5 percent a year for 30 years, once with simple interest and once with compound interest. Mark the year when the compound amount doubles and compare it with the rule of 72. Then write three sentences about what this means for saving and for debt. Do not name any specific product to buy.',
        trj: '10万ウォンが年5%で30年ふえる表を作る（手書きか表計算で）。単利と複利の両方で。複利の額が2倍になる年に印をつけ、72の法則とくらべる。そのうえで、貯金と借金にとってこれが何を意味するかを3文で書く。買うべき商品の名前はあげない。',
        tm: 'With simple interest, 100,000 won earns 5,000 won every year, so after 30 years it is 250,000 won. With compound interest, it is 105,000 after one year, about 162,900 after ten years, about 265,300 after twenty, and about 432,200 after thirty. The compound amount first passes 200,000 won in year 15 (about 207,900), close to the rule of 72’s estimate of 72 ÷ 5 = 14.4 years. For saving, this means starting early matters more than saving a large amount later, because the last ten years add more than the first twenty. For debt, the same math runs against you, so an unpaid balance at a high rate can double in a few years, which is why paying it down quickly is usually the first step.',
        tmj: '単利では、10万ウォンに毎年5,000ウォンがつき、30年後は25万ウォン。複利では、1年後10万5千、10年後約16万2,900、20年後約26万5,300、30年後約43万2,200。複利の額がはじめて20万ウォンをこえるのは15年め（約20万7,900）で、72の法則の見積もり72÷5＝14.4年に近い。貯金にとっては、あとで大きくためるより、早く始めることが大事だということ。最後の10年が、はじめの20年より多くを足すから。借金では同じ計算が逆にはたらき、高い利率の残高は数年で2倍になりうる。だから、まず早く返すことがたいてい第一歩になる。',
        refs: ['Benjamin Franklin, Codicil to his Last Will and Testament (1789)', 'Adam Smith, The Wealth of Nations (1776), Book II, Chapter IV', 'Luca Pacioli, Summa de arithmetica (1494), the rule of 72', 'OpenStax, Principles of Economics 3e, Chapter 17'] },
      ...RD(src('Benjamin Franklin, Codicil to his Last Will and Testament (1789), in The Complete Works in Philosophy, Politics and Morals of the late Dr. Benjamin Franklin, Vol. 1 (1806)', 'ベンジャミン・フランクリン「遺言の追加書」（1789年）『フランクリン全集』第1巻（1806年）所収（英語）', GB(48136), 22,
          'To whom could the money be lent, at what interest, and on what conditions? What did Franklin hope the cities would do with the money after 100 and 200 years? Check his math with the rule of 72.', 'お金はだれに、何%の利子で、どんな条件で貸せたか。フランクリンは、100年後と200年後に町がそのお金で何をすることを望んだか。72の法則で彼の計算を確かめる。'),
        WN('Book II, Chapter IV "Of Stock Lent at Interest"', '第2編4章「利子つきで貸される資本について」', 30,
          'Why does Smith say borrowed money is really a claim on goods and labor? What does he think about laws that forbid interest, and why?', 'スミスは、借りたお金はほんとうは品物と労働への権利だと言うのはなぜか。利子を禁じる法律について、どう考え、なぜか。'),
        tb('17.2', 'How Households Supply Financial Capital', '17-2-how-households-supply-financial-capital', 41, 'Use the section to explain compound interest and the trade-off between risk and return. Why is there no investment that is high-return, low-risk and easy to sell all at once?', '節を使って、複利と、リスクとリターンのかね合いを説明する。高いリターン・低いリスク・すぐ売れる、を一度にみたす投資がないのはなぜか。'),
        tb('17.3', 'How to Accumulate Personal Wealth', '17-3-how-to-accumulate-personal-wealth', 15, 'What does the section say is the most reliable way to build wealth over time? Why is it skeptical of trying to pick "winners"?', '節は、時間をかけて資産を作るいちばん確かなやり方を何と言うか。「勝ちそうなもの」を選ぼうとすることに、なぜ慎重なのか。'),
        qp(17, RV, 15)),
      px: [['What did Franklin leave to Boston and Philadelphia?', '1,000 pounds each.', 'In his will of 1790 (codicil of 1789).'],
        ['Define compound interest.', 'Interest earned on your money and on interest already earned.', 'Interest on interest.'],
        ['State the rule of 72.', 'Divide 72 by the yearly rate to estimate the years needed to double.', 'An approximation.'],
        ['At 8 percent, about how long does money take to double?', 'About 9 years.', '72 ÷ 8 = 9.'],
        ['Why can credit card debt grow quickly?', 'High interest compounds on the unpaid balance.', 'Compounding works for debt too.'],
        ['What is the trade-off between risk and return?', 'Investments with higher expected returns usually carry higher risk.', 'There is no free lunch.']],
      pxj: [['フランクリンはボストンとフィラデルフィアに何を残したか。', 'それぞれ1,000ポンド。', '1790年の遺言（1789年の追加書）で。'],
        ['複利を定義する。', 'お金と、すでにもらった利子の両方につく利子。', '利子に利子。'],
        ['72の法則を言う。', '72を年の利率でわると、2倍になるまでのおよその年数。', '近似。'],
        ['8%なら、お金はおよそ何年で2倍になるか。', '約9年。', '72÷8＝9。'],
        ['クレジットカードの借金が速くふえるのはなぜか。', '高い利子が、はらっていない残高に複利でつくから。', '複利は借金にもはたらく。'],
        ['リスクとリターンのかね合いとは何か。', '見こまれるリターンが高い投資ほど、たいていリスクも高い。', 'ただの昼食はない。']]
    },
    lec7: {
      w: ['Inflation is a general rise in prices, which means each unit of money buys less.',
        'Zimbabwe’s government printed ever more money to pay its bills while the country produced fewer goods, so too much money chased too few goods.',
        'When prices double in a day, money held overnight loses half its value, so people spent wages at once on anything that would keep its value.'],
      wj: ['インフレとは、ものの値段が全体として上がること。お金1単位で買える量がへる。',
        'ジンバブエの政府は、支払いのためにお金をどんどん刷り、国の生産はへったので、多すぎるお金が少なすぎる品物を追いかけた。',
        '値段が1日で2倍になると、ひと晩持ったお金は値打ちが半分になるので、人々は給料をすぐ、値打ちの残るものに使った。'],
      q: [['Why do many central banks aim for low, steady inflation of about 2 percent rather than zero or a high rate?', 'Low, predictable inflation keeps money trustworthy for planning while leaving some room to avoid falling prices, which can hurt the economy', ['Because 2 percent is required by every constitution', 'Because high inflation makes everyone richer', 'Because prices can never fall'], 'Stability and trust are the goal.'],
        ['Your grandmother saved 10,000,000 won in cash under a mattress ten years ago. Prices have risen 30 percent since then. What has happened to her savings?', 'The number is the same, but it buys about a quarter less than before, because inflation reduced its real value', ['They are worth 30 percent more', 'Nothing, cash always keeps its value', 'They are worth exactly zero'], 'Nominal versus real value.']],
      qj: [['多くの中央銀行が、ゼロや高い率でなく、約2%の低く安定したインフレをめざすのはなぜ？', '低く予想しやすいインフレは、計画のためにお金を信頼できるものにしつつ、経済を傷つけうる値下がりをさける余地も残すから', ['2%がどの国の憲法でも決まっているから', '高いインフレはみなを豊かにするから', '値段はけっして下がらないから'], '目的は安定と信頼。'],
        ['おばあさんが10年前、1,000万ウォンを現金でふとんの下にためました。それ以来、物価は30%上がりました。貯金はどうなった？', '数は同じだが、インフレで実質の値打ちがへり、前より約4分の1少なくしか買えない', ['30%値打ちが上がった', '何も起きない。現金はいつも値打ちを保つ', '値打ちがちょうどゼロになった'], '名目と実質の値打ち。']],
      x: [['In 1919 Keynes wrote that "by a continuing process of inflation, governments can confiscate, secretly and unobserved, an important part of the wealth of their citizens." What does he mean?', 'Inflation quietly shifts wealth from people holding money and savings to the issuer of money, without any visible tax', ['Inflation makes every citizen richer', 'Governments openly vote to take savings', 'Inflation affects only foreign countries'], 'Inflation as a hidden tax.'],
        ['Andrew Dickson White describes how revolutionary France issued paper assignats, then new mandats promised to be "as good as gold," which also lost value fast. What lesson does this teach?', 'A new name or promise cannot restore trust if the government keeps printing more money than the economy can support', ['Paper money always works if it has a new name', 'Gold is never used as money', 'Prices in France stayed the same'], 'Trust breaks quickly and returns slowly.']],
      xj: [['1919年、ケインズは「インフレを続けることで、政府は、ひそかに気づかれずに、市民の富の大事な一部を取り上げることができる」と書きました。どういう意味？', 'インフレは、目に見える税なしに、お金や貯金を持つ人から、お金を出す側へ、静かに富を移す', ['インフレはどの市民も豊かにする', '政府は公然と投票で貯金をとる', 'インフレは外国にしか影響しない'], 'かくれた税としてのインフレ。'],
        ['アンドリュー・ディクソン・ホワイトは、革命期のフランスが紙のアッシニアを出し、次に「金と同じくらい確か」と約束した新しいマンダを出したが、それもすぐ値打ちを失ったことを描きます。どんな教訓？', '政府が経済にささえられる以上のお金を刷りつづけるなら、新しい名前や約束では信頼はもどらない', ['新しい名前なら紙のお金はいつもうまくいく', '金がお金として使われることはない', 'フランスの物価は変わらなかった'], '信頼はすぐこわれ、ゆっくりもどる。']],
      f: { tr: 'Ask an older relative or neighbor (or use a news source) what three everyday things cost about 20 years ago: for example a bowl of noodles, a bus fare and a cup of coffee. Compare with prices today, compute each percentage rise, and write five sentences: what happened to the value of money, who was hurt or helped, and how wages may have changed too.',
        trj: '年上の家族や近所の人に（またはニュースで）、約20年前の身近な3つの値段を聞く。たとえばラーメン1杯、バス代、コーヒー1杯。今の値段とくらべ、それぞれ何%上がったか計算し、5文で書く：お金の値打ちに何が起きたか、だれが損をし、だれが得をしたか、給料も変わったかもしれないこと。',
        tm: 'My grandfather remembers that around 2005 a bowl of jjajangmyeon cost about 3,500 won, a city bus fare about 900 won, and a cup of coffee at a café about 3,000 won. Today they cost about 7,500 won, 1,500 won and 4,500 won, rises of roughly 114 percent, 67 percent and 50 percent. So each 1,000-won note buys much less than it did, which is what inflation means. People who kept cash or fixed savings without enough interest were hurt, while people who had borrowed at fixed rates gained a little, because they repay with money worth less. Wages also rose over these years, so for many workers the real change is smaller than the price numbers alone suggest, but not for everyone.',
        tmj: '祖父によると、2005年ごろ、ジャジャン麺1杯は約3,500ウォン、市内バスは約900ウォン、カフェのコーヒーは約3,000ウォンだった。今はそれぞれ約7,500ウォン、1,500ウォン、4,500ウォンで、およそ114%・67%・50%の値上がり。1,000ウォン札1枚で買える量がずっとへった。それがインフレの意味だ。現金や利子の少ない決まった貯金を持っていた人は損をし、決まった利率で借りていた人は、値打ちのへったお金で返すので少し得をした。この間に給料も上がったので、多くの働く人にとって実質の変化は値段の数字だけより小さいが、全員がそうではない。',
        refs: ['Andrew Dickson White, Fiat Money Inflation in France (1896; Gutenberg edition 1912)', 'John Maynard Keynes, The Economic Consequences of the Peace (1919), Chapter VI', 'Steve H. Hanke and Alex K. F. Kwok, "On the Measurement of Zimbabwe’s Hyperinflation," Cato Journal 29 (2009)', 'OpenStax, Principles of Economics 3e, Chapters 22 and 32'] },
      ...RD(src('Andrew Dickson White, Fiat Money Inflation in France: How It Came, What It Brought, and How It Ended, the last part of the essay, from the decision to issue the mandats to the end', 'ホワイト『フランスの不換紙幣インフレ』の終わりの部分、マンダを出すと決めたところから最後まで（英語）', GB(6949), 33,
          'Why were the mandats called "as good as gold," and what happened to them? What did people who refused paper money face? What lessons does White draw at the end?', 'マンダはなぜ「金と同じくらい確か」とよばれ、どうなったか。紙のお金を受けとらない人は何にあったか。ホワイトは最後にどんな教訓を引き出すか。'),
        src('John Maynard Keynes, The Economic Consequences of the Peace (1919), Chapter VI, the pages on Europe’s currencies, from "Lenin is said to have declared…" for about five pages', 'ケインズ『平和の経済的帰結』（1919年）6章のヨーロッパの通貨についてのページ、「レーニンは…と言ったそうだ」から約5ページ（英語）', GB(15776), 14,
          'Why does Keynes say inflation is unfair? Which groups lose and which gain? Why does he say inflation "engages all the hidden forces of economic law on the side of destruction"?', 'ケインズは、インフレがなぜ不公平だと言うのか。どのグループが損をし、どれが得をするか。インフレは「経済法則のかくれた力をすべて破壊の側につける」となぜ言うのか。'),
        tb('22.1', 'Tracking Inflation', '22-1-tracking-inflation', 16, 'How is inflation measured with a basket of goods? Compute the inflation rate from the section’s example.', 'インフレは品物のかごでどうはかるか。節の例からインフレ率を計算する。'),
        tb('22.4', 'The Confusion Over Inflation', '22-4-the-confusion-over-inflation', 20, 'Which costs of inflation does the section describe? Who gains and who loses from unexpected inflation?', '節はインフレのどんなコストを説明するか。予想外のインフレで、だれが得をし、だれが損をするか。'),
        tb('32.4', 'Causes of Inflation in Various Countries and Regions', '32-4-causes-of-inflation-in-various-countries-and-regions', 4, 'What usually causes very high inflation in a country? Connect it to Zimbabwe.', 'ある国でとても高いインフレを起こすのは、たいてい何か。ジンバブエとつなげる。'),
        qp(22, RV, 15), qp(22, CTQ, 15)),
      px: [['Define inflation.', 'A general rise in prices.', 'Money buys less.'],
        ['Define hyperinflation.', 'Extremely fast inflation, often over 50 percent a month.', 'Zimbabwe in 2008.'],
        ['What caused Zimbabwe’s hyperinflation?', 'Printing money to pay bills while producing fewer goods.', 'Too much money, too few goods.'],
        ['What did Zimbabwe finally do?', 'Stopped using its own currency and used foreign money like the US dollar.', 'In 2009.'],
        ['What inflation do many central banks aim for?', 'About 2 percent a year.', 'Low and steady.'],
        ['Who is hurt by unexpected inflation?', 'Savers holding cash and lenders at fixed rates.', 'Borrowers at fixed rates may gain.']],
      pxj: [['インフレを定義する。', 'ものの値段が全体として上がること。', 'お金で買える量がへる。'],
        ['ハイパーインフレを定義する。', 'とても速いインフレ。月に50%をこえることが多い。', '2008年のジンバブエ。'],
        ['ジンバブエのハイパーインフレの原因は何か。', '生産がへるなかで、支払いのためにお金を刷ったこと。', 'お金が多すぎ、品物が少なすぎる。'],
        ['ジンバブエは最後にどうしたか。', '自分の通貨をやめ、アメリカドルなど外国のお金を使った。', '2009年。'],
        ['多くの中央銀行はどれくらいのインフレをめざすか。', '年に約2%。', '低く安定して。'],
        ['予想外のインフレで損をするのはだれか。', '現金でためる人と、決まった利率で貸す人。', '決まった利率で借りる人は得をすることもある。']]
    },
    lec12: {
      w: ['After the 1929 crash, banks failed and factories closed, and at the worst about one American worker in four had no job.',
        'Keynes pointed out that one person’s spending is another person’s income, so when everyone cuts spending, everyone’s income falls.',
        'In a deep slump, Keynes argued, government spending on projects like roads can replace missing private demand and restart the economy.'],
      wj: ['1929年の暴落のあと、銀行はつぶれ工場はしまり、いちばん悪いときアメリカの働き手の約4人に1人が仕事を失った。',
        'ケインズは、ある人の支出はほかの人の収入だと指摘した。だから、みなが支出をへらすと、みなの収入がへる。',
        '深い不況では、道路などへの政府の支出が、足りなくなった民間の需要のかわりになり、経済を動かしなおせるとケインズは論じた。'],
      q: [['Why can saving, which is wise for one family, shrink the whole economy if everyone does it at once?', 'If everyone spends less at the same time, businesses sell less, cut jobs and wages, and incomes fall, so total saving may not even rise', ['Because banks refuse to take deposits', 'Because saving is illegal in a recession', 'Because families never save'], 'The paradox of thrift.'],
        ['During a sudden recession, a city government is deciding whether to cut its budget or keep paying for a planned subway extension. Using Keynes’s idea, which choice supports the economy?', 'Keep building, because the spending pays workers and suppliers, who then spend their incomes in turn', ['Cut everything at once to save money', 'Stop paying all city workers', 'Close the subway to reduce costs'], 'Public spending can fill a gap in demand.']],
      qj: [['1つの家族にとってはかしこい貯金が、みながいっせいにすると経済全体をちぢめうるのはなぜ？', 'みなが同時に支出をへらすと、会社の売り上げがへり、仕事と給料が切られ、収入がへるので、全体の貯金さえふえないことがあるから', ['銀行が預金を受けとらないから', '不況では貯金が禁じられるから', '家族はけっして貯金しないから'], '節約のパラドックス。'],
        ['急な不況のなか、市が予算をへらすか、計画中の地下鉄の延長にお金を出しつづけるかを決めています。ケインズの考えでは、経済を支えるのはどちら？', '建てつづける。その支出が働く人や業者にはらわれ、その人たちがまた収入を使うから', ['お金をためるため、すべてをいっせいにへらす', '市の職員全員の給料をとめる', 'コストをへらすため地下鉄をしめる'], '公の支出が、需要の穴をうめうる。']],
      x: [['In March 1933, President Roosevelt used a radio talk to explain the bank holiday and to say it was safer to keep money in a reopened bank than under the mattress. Why did confidence matter so much?', 'Banks lend out most deposits, so if everyone withdraws at once even sound banks fail; restoring trust stops the panic', ['Because banks keep all deposits as cash in a vault', 'Because radio talks print new money', 'Because confidence has nothing to do with banks'], 'Bank runs are about expectations.'],
        ['Bastiat compared two brothers: Mondor, who spends lavishly, and Aristus, who saves and invests. He argued that saving is not bad for others because saved money is still spent on something. How would Keynes answer for a deep depression?', 'In a slump, saved money may sit idle instead of being invested, so total spending and income fall', ['Keynes agreed that saving never matters', 'Keynes said everyone should stop working', 'Keynes thought Mondor was a bank'], 'The debate between classical and Keynesian views.']],
      xj: [['1933年3月、ルーズベルト大統領はラジオで、銀行の休業を説明し、ふとんの下より再開した銀行にお金を置くほうが安全だと話しました。信頼がそれほど大事だったのはなぜ？', '銀行は預金の大部分を貸し出すので、みながいっせいに引き出せば健全な銀行もつぶれる。信頼をとりもどせばパニックがとまる', ['銀行はすべての預金を金庫に現金で置くから', 'ラジオの話が新しいお金を刷るから', '信頼は銀行と関係ないから'], '取りつけさわぎは予想の問題。'],
        ['バスティアは2人の兄弟をくらべました。ぜいたくに使うモンドールと、ためて投資するアリストゥスです。ためたお金も何かに使われるので、貯金はほかの人に悪くないと論じました。深い不況について、ケインズならどう答える？', '不況では、ためたお金が投資されずに眠ることがあるので、全体の支出と収入がへる', ['ケインズは、貯金はまったく関係ないと賛成した', 'ケインズは、みな働くのをやめるべきだと言った', 'ケインズはモンドールを銀行だと思った'], '古典派とケインズ派の議論。']],
      f: { tr: 'Write a short dialogue (8–10 lines) between Bastiat and Keynes about a family that decides to save more during a recession. Each must give a reason with an example, and the dialogue should end with one point they could both accept. Then write two sentences saying which argument you find stronger today and why.',
        trj: '不況のなかで、ある家族がもっと貯金すると決めたことについて、バスティアとケインズの短い対話（8〜10行）を書く。それぞれが例つきで理由を言い、最後に2人とも受け入れられる点を1つで終える。そのうえで、今どちらの議論がより強いと思うか、なぜかを2文で書く。',
        tm: 'Bastiat: The family is wise. Money saved goes to the bank, which lends it to a builder, so it is still spent on tools and wages. Keynes: In good times, yes. But in 1932 builders did not want to borrow, because nobody was buying houses. Bastiat: Then lower interest rates will tempt them. Keynes: Rates were already low, and fear was high. When the family stops eating out, the restaurant fires a cook, and the cook stops buying shoes. Bastiat: So you would have the family waste its money? Keynes: Not at all. The family can save; the government should spend on useful work until private demand returns. Bastiat: Then make sure the work is truly useful, or it is a broken window paid with taxes. Keynes: Agreed: useful projects, chosen carefully. I find Keynes stronger for a deep slump, because fear can keep saved money idle, but Bastiat’s warning still matters when governments choose what to build.',
        tmj: 'バスティア：その家族はかしこい。ためたお金は銀行に行き、銀行が建てる人に貸すので、道具や給料にちゃんと使われる。ケインズ：景気のよいときはそうだ。でも1932年、建てる人は借りたがらなかった。だれも家を買わなかったから。バスティア：では利子を下げれば借りたくなる。ケインズ：利子はもう低く、不安は大きかった。家族が外食をやめれば、店は料理人を解雇し、料理人はくつを買わなくなる。バスティア：では家族にお金をむだ使いさせるのか。ケインズ：まったくちがう。家族はためてよい。民間の需要がもどるまで、政府が役に立つ仕事にお金を使うべきだ。バスティア：ではその仕事がほんとうに役立つか確かめよ。でなければ税でまかなう割れた窓だ。ケインズ：賛成だ。よく選んだ役に立つ事業を。深い不況ではケインズのほうが強いと思う。不安のせいで、ためたお金が眠りうるからだ。でも、政府が何を作るか選ぶときには、バスティアの注意も今なお大事だ。',
        refs: ['Franklin D. Roosevelt, Fireside Chat on Banking (12 March 1933)', 'Frédéric Bastiat, "That Which Is Seen, and That Which Is Not Seen" (1850), "Frugality and Luxury"', 'John Maynard Keynes, The General Theory of Employment, Interest and Money (1936)', 'Federal Reserve History, "The Great Depression"', 'OpenStax, Principles of Economics 3e, Chapters 24, 25 and 30'] },
      ...RD(src('Franklin D. Roosevelt, Fireside Chat on Banking (12 March 1933), The American Presidency Project', 'フランクリン・ルーズベルト「銀行についての炉辺談話」（1933年3月12日、The American Presidency Project、英語）', 'https://www.presidency.ucsb.edu/documents/fireside-chat-1', 15,
          'How does Roosevelt explain what a bank does with your deposit? Why did sound banks also get into trouble? What does he ask listeners to do, and why?', 'ルーズベルトは、銀行が預金をどう使うかをどう説明するか。健全な銀行まで困ったのはなぜか。聞く人に何をたのみ、なぜか。'),
        BA('section XI "Frugality and Luxury"', 'の11「節約とぜいたく」', 17,
          'What do Mondor and Aristus each do with their money? Why does Bastiat think Aristus’s saving still gives work to others? Where would Keynes disagree?', 'モンドールとアリストゥスは、それぞれお金をどう使うか。アリストゥスの貯金もほかの人に仕事を生むとバスティアが考えるのはなぜか。ケインズはどこで反対するだろうか。'),
        src('Federal Reserve History, "The Great Depression"', '連邦準備制度の歴史「大恐慌」（英語）', 'https://www.federalreservehistory.org/essays/great-depression', 14,
          'Which mistakes by the central bank does the essay describe? How did bank failures make the depression worse?', 'このエッセイは、中央銀行のどんなまちがいを説明するか。銀行の破たんは、どのように恐慌をひどくしたか。'),
        tb('24.6', 'Keynes’ Law and Say’s Law in the AD/AS Model', '24-6-keynes-law-and-says-law-in-the-ad-as-model', 7, 'State Say’s law and Keynes’ law. Which fits a deep recession better, and why?', 'セイの法則とケインズの法則を言う。深い不況によく合うのはどちらか、なぜか。'),
        tb('25.1', 'Aggregate Demand in Keynesian Analysis', '25-1-aggregate-demand-in-keynesian-analysis', 11, 'What are the parts of aggregate demand? Why do Keynesians focus on demand in the short run?', '総需要の部分は何か。ケインズ派が短い期間では需要に注目するのはなぜか。'),
        tb('30.4', 'Using Fiscal Policy to Fight Recession, Unemployment, and Inflation', '30-4-using-fiscal-policy-to-fight-recession-unemployment-and-inflation', 12, 'What is expansionary fiscal policy? Give one example of spending and one of taxes.', '拡張的な財政政策とは何か。支出の例と税の例を1つずつあげる。'),
        qp(25, RV, 15), qp(30, CTQ, 15)),
      px: [['When did the New York stock market crash?', 'In October 1929.', 'The start of the Great Depression.'],
        ['About what share of US workers lost their jobs at the worst?', 'About one in four.', 'Around 25 percent unemployment.'],
        ['State Keynes’s key point about spending.', 'One person’s spending is another person’s income.', 'Spending cuts spread.'],
        ['What is the paradox of thrift?', 'If everyone saves more at once, total income can fall.', 'Good for one, bad for all.'],
        ['What did Keynes recommend in a deep slump?', 'More government spending to restart demand.', 'For example, roads and bridges.'],
        ['What is a bank run?', 'Many depositors withdrawing at once out of fear, which can sink even sound banks.', 'Common in the early 1930s.']],
      pxj: [['ニューヨークの株式市場が暴落したのはいつか。', '1929年10月。', '大恐慌の始まり。'],
        ['いちばん悪いとき、アメリカの働き手のどれくらいが仕事を失ったか。', '約4人に1人。', '失業率約25%。'],
        ['支出についてのケインズの大事な指摘を言う。', 'ある人の支出はほかの人の収入。', '支出の切りつめは広がる。'],
        ['節約のパラドックスとは何か。', 'みながいっせいにもっとためると、全体の収入がへりうる。', '1人にはよく、全体には悪い。'],
        ['深い不況で、ケインズは何をすすめたか。', '需要を動かしなおすための、政府の支出の増加。', 'たとえば道路や橋。'],
        ['取りつけさわぎとは何か。', '不安から多くの預金者がいっせいに引き出し、健全な銀行もしずめうること。', '1930年代はじめによくあった。']]
    },
    lec13: {
      w: ['GDP adds up the market value of all final goods and services produced in a country in a year.',
        'Kuznets, who helped build national income accounts, warned that a nation’s welfare can scarcely be inferred from a measure of national income.',
        'Unpaid work like cooking for your family has no market price, so it is left out of GDP even though it creates real value.'],
      wj: ['GDP は、1年に国の中で作られた最終的な品物とサービスの市場の値打ちをすべて足したもの。',
        '国民所得の計算を作るのを助けたクズネッツは、国の豊かさは国民所得の数字からはほとんど推しはかれないと注意した。',
        '家族のための料理のような無償の仕事には市場の値段がないので、ほんとうの値打ちを生んでも GDP には入らない。'],
      q: [['Why can an oil spill raise GDP while making a country worse off?', 'The money spent on cleanup is counted as production, but the damage to the sea and to fishing has no market price and is not subtracted', ['Because oil spills create new oil', 'Because GDP subtracts all harms twice', 'Because cleanup is unpaid'], 'GDP counts activity, not well-being.'],
        ['Two countries have the same GDP per person. In one, people work 60 hours a week and the air is polluted; in the other, people work 40 hours and the air is clean. What should a careful comparison say?', 'Living standards are likely higher in the second country, because GDP leaves out leisure and the environment', ['They are exactly equally well off', 'The first is better off because people work more', 'GDP already includes leisure and clean air'], 'Use GDP with other measures.']],
      qj: [['原油の流出が GDP を上げつつ、国を悪くしうるのはなぜ？', '後始末に使うお金は生産として数えられるが、海や漁業への害には市場の値段がなく、引かれないから', ['原油の流出が新しい石油を生むから', 'GDP はすべての害を2回引くから', '後始末は無償だから'], 'GDP は豊かさでなく活動を数える。'],
        ['1人あたり GDP が同じ2つの国があります。片方では週60時間働き、空気がよごれています。もう片方では週40時間働き、空気がきれいです。注意深いくらべ方は？', '2つめの国のほうが暮らしの水準はたぶん高い。GDP は余暇と環境を入れないから', ['まったく同じくらい豊か', '多く働くので1つめのほうが豊か', 'GDP はもう余暇ときれいな空気をふくむ'], 'GDP をほかの物差しといっしょに使う。']],
      x: [['In his 1934 report to the US Senate, Kuznets wrote that "the welfare of a nation can, therefore, scarcely be inferred from a measurement of national income." Which missing piece did he point to?', 'How income is distributed among people, along with the effort and unpleasantness that earning it requires', ['The weight of all goods produced', 'The number of banks in the country', 'The color of the national flag'], 'An average can hide who gains.'],
        ['In his 1971 Nobel lecture, Kuznets described "modern economic growth" by six characteristics, such as rapid growth of product per person and big shifts from farming to industry and services. Why might measuring growth need more than one number?', 'Growth changes the structure of jobs, cities and ways of life, which a single total cannot show', ['Because growth never changes anything', 'Because only farms count in GDP', 'Because one number is always enough'], 'Growth is a transformation, not only a total.']],
      xj: [['1934年のアメリカ上院への報告で、クズネッツは「それゆえ、国の豊かさは、国民所得の測定からはほとんど推しはかれない」と書きました。彼は何が足りないと指摘した？', '所得が人々にどう分かれているか、そしてそれをかせぐのに要る努力やつらさ', ['作られた品物すべての重さ', '国の銀行の数', '国旗の色'], '平均は、だれが得るかをかくしうる。'],
        ['1971年のノーベル講演で、クズネッツは「近代経済成長」を、1人あたり生産の速い伸びや、農業から工業・サービスへの大きな移りかわりなど、6つの特徴でえがきました。成長をはかるのに1つの数では足りないかもしれないのはなぜ？', '成長は、仕事・町・暮らし方のしくみを変え、1つの合計ではそれを見せられないから', ['成長はけっして何も変えないから', 'GDP では農場しか数えないから', '1つの数でいつも十分だから'], '成長は合計だけでなく、変化。']],
      f: { tr: 'Design a "better life" dashboard for your city with five indicators, including GDP or income per person and at least three things GDP leaves out (for example, commuting time, air quality, unpaid care, life expectancy, free time). For each, say where you would find the data and why it matters. Then write two sentences on one risk of your own dashboard.',
        trj: '自分の町の「よりよい暮らし」のダッシュボードを、5つの指標で考える。GDP か1人あたり所得と、GDP が入れないもの3つ以上をふくめる（通勤時間・空気の質・無償のケア・平均寿命・自由な時間など）。それぞれ、データをどこで見つけるか、なぜ大事かを書く。そのうえで、自分のダッシュボードの危うさを1つ、2文で書く。',
        tm: 'My dashboard for Seoul has five indicators. (1) Income per person, from the national statistics office, because money still buys housing, food and health care. (2) Average commuting time, from the city’s transport survey, because two hours on the subway every day is time taken from family and rest. (3) Days with fine-dust warnings, from the air-quality service, because clean air affects health for everyone. (4) Hours of unpaid care per week, from the time-use survey, because cooking and caring for parents create value that GDP ignores and often fall unequally on women. (5) Healthy life expectancy, from health statistics, as a final measure of how well people actually live. One risk is that once these numbers become targets, officials may chase them, for example by moving air monitors rather than cleaning the air, so the dashboard needs independent checks.',
        tmj: 'ソウルのダッシュボードは5つの指標。(1) 1人あたり所得（国の統計の役所から）。お金は今も住まい・食べ物・医療を買うから。(2) 平均の通勤時間（市の交通の調査から）。毎日地下鉄で2時間は、家族や休みからうばわれる時間だから。(3) 微小粒子の警報の日数（空気の質の情報から）。きれいな空気はみなの健康に関わるから。(4) 週あたりの無償のケアの時間（生活時間の調査から）。料理や親の世話は GDP が見ない値打ちを生み、女性にかたよりやすいから。(5) 健康寿命（健康の統計から）。人がほんとうにどれだけよく生きているかの最後の物差しとして。危うさは、これらの数が目標になると、役人がそれを追うかもしれないこと。たとえば空気をきれいにするのでなく、測る機械を動かすなど。だからダッシュボードには、外からの確かめが要る。',
        refs: ['Simon Kuznets, National Income, 1929–1932, Senate Document No. 124 (1934)', 'Simon Kuznets, "Modern Economic Growth: Findings and Reflections," Nobel Prize Lecture (1971)', 'Joseph Stiglitz, Amartya Sen and Jean-Paul Fitoussi, Report by the Commission on the Measurement of Economic Performance and Social Progress (2009)', 'OpenStax, Principles of Economics 3e, Chapter 19'] },
      ...RD(src('Simon Kuznets, National Income, 1929–1932, US Senate Document No. 124 (1934), pages 5–7, section 4 "Uses and Abuses of National Income Measurements" (FRASER, Federal Reserve Bank of St. Louis)', 'クズネッツ『国民所得 1929〜1932』（アメリカ上院文書124号、1934年）5〜7ページ、4節「国民所得の測定の使い方とまちがった使い方」（セントルイス連邦準備銀行 FRASER、英語）', 'https://fraser.stlouisfed.org/title/national-income-1929-1932-971', 10,
          'Why does Kuznets warn against reading welfare from national income? Which two missing pieces does he name? Copy his key sentence.', 'クズネッツは、なぜ国民所得から豊かさを読むことに注意をうながすのか。足りないものとして何を2つあげるか。大事な1文を写す。'),
        src('Simon Kuznets, "Modern Economic Growth: Findings and Reflections," Nobel Prize Lecture (11 December 1971), NobelPrize.org', 'クズネッツ「近代経済成長：発見と考察」ノーベル賞講演（1971年12月11日、NobelPrize.org、英語）', 'https://www.nobelprize.org/prizes/economic-sciences/1971/kuznets/lecture/', 50,
          'List the six characteristics of modern economic growth in your own words. Which one surprised you? What problems of growth does Kuznets admit?', '近代経済成長の6つの特徴を自分のことばであげる。どれにおどろいたか。クズネッツは成長のどんな問題をみとめているか。'),
        tb('19.1', 'Measuring the Size of the Economy: Gross Domestic Product', '19-1-measuring-the-size-of-the-economy-gross-domestic-product', 24, 'Explain the demand side and the production side of GDP. Why are intermediate goods not counted twice?', 'GDP の需要の側と生産の側を説明する。中間財が2回数えられないのはなぜか。'),
        tb('19.5', 'How Well GDP Measures the Well-Being of Society', '19-5-how-well-gdp-measures-the-well-being-of-society', 11, 'List what GDP leaves out. Does the section think GDP is still useful? Why?', 'GDP が入れないものをあげる。節は、GDP はそれでも役に立つと考えるか。なぜか。'),
        qp(19, RV, 15), qp(19, CTQ, 15)),
      px: [['Define GDP.', 'The total market value of final goods and services produced in a country in a year.', 'A measure of production.'],
        ['Who helped develop national income accounting in the 1930s?', 'Simon Kuznets.', 'To measure the Great Depression.'],
        ['Name three things GDP leaves out.', 'Unpaid work, leisure and environmental damage (also inequality).', 'Kuznets warned about this.'],
        ['Why does an oil spill raise GDP?', 'Cleanup spending is counted, but the damage is not subtracted.', 'Activity is not well-being.'],
        ['What has Bhutan made a national goal?', 'Gross national happiness.', 'A broader measure.'],
        ['Is GDP useless?', 'No. It helps compare years and countries and spot recessions.', 'A tool, not the whole picture.']],
      pxj: [['GDP を定義する。', '1年に国の中で作られた最終的な品物とサービスの市場の値打ちの合計。', '生産の物差し。'],
        ['1930年代に国民所得の計算を作るのを助けたのはだれか。', 'サイモン・クズネッツ。', '大恐慌をはかるため。'],
        ['GDP が入れないものを3つあげる。', '無償の仕事・余暇・環境の害（ほかに不平等）。', 'クズネッツが注意した。'],
        ['原油の流出が GDP を上げるのはなぜか。', '後始末の支出は数えられるが、害は引かれないから。', '活動は豊かさではない。'],
        ['ブータンは何を国の目標にしたか。', '国民総幸福。', 'より広い物差し。'],
        ['GDP は役に立たないか。', 'いいえ。年や国をくらべ、不況に気づくのに役立つ。', '全体像でなく道具。']]
    },
    lec14: {
      w: ['In the early 1960s, South Korea and Ghana had roughly similar income per person, which is why economists often compare them.',
        'Education gave Korean workers skills that raised what each hour of work could produce, a key source of growth.',
        'Institutions are the rules, governments and markets that let people keep what they earn and plan ahead, which encourages saving, investing and learning.'],
      wj: ['1960年代のはじめ、韓国とガーナの1人あたり所得はほぼ同じくらいだった。だから経済学者はよく2つをくらべる。',
        '教育は韓国の働き手にうでを与え、1時間の仕事で作れるものをふやした。成長の大事な源。',
        '制度とは、人がかせいだものを持ちつづけ、先の計画を立てられるようにするきまり・政府・市場のこと。それが貯金・投資・学ぶことをうながす。'],
      q: [['Why does a high rate of saving and investment help a poor country grow?', 'Saving pays for factories, roads and machines, which raise how much each worker can produce', ['Because saved money is burned', 'Because investment lowers productivity', 'Because growth needs less capital'], 'Physical capital raises labor productivity.'],
        ['A small country asks you for one first step to raise living standards over the next 30 years, with limited money. Based on this lecture, which choice is strongest?', 'Invest in basic education for all children, since skills raise productivity for decades', ['Print more money to pay everyone', 'Stop all trade with other countries', 'Spend everything on a single giant monument'], 'Human capital is a long-run engine of growth.']],
      qj: [['高い貯金と投資の率が、まずしい国の成長を助けるのはなぜ？', '貯金が工場・道路・機械の代金になり、ひとりひとりの働き手が作れる量をふやすから', ['ためたお金は燃やされるから', '投資は生産性を下げるから', '成長には資本が少ないほうがよいから'], '物の資本が労働生産性を上げる。'],
        ['ある小さな国が、かぎられたお金で、これから30年の暮らしの水準を上げる最初の一歩を1つ聞いてきました。この講から、いちばん強い選び方は？', 'すべての子どもへの基礎の教育に投資する。うでは何十年も生産性を上げるから', ['みなにはらうためにお金を刷る', 'ほかの国との取引をすべてやめる', 'すべてを1つの巨大な記念碑に使う'], '人の資本は、長い成長のエンジン。']],
      x: [['A World Bank report in 1993 called the fast growth of eight East Asian economies, including Korea, a "miracle," but stressed fundamentals such as high saving, broad education and exports. Why did it stress fundamentals rather than luck?', 'Because the same basic ingredients, capital, skills and competition in world markets, appeared across many of the fast-growing economies', ['Because the economies were all oil exporters', 'Because miracles cannot be studied', 'Because growth came only from foreign aid'], 'Patterns across cases point to causes.'],
        ['Adam Smith opened The Wealth of Nations by saying a nation’s wealth depends on the skill, dexterity and judgment of its labor and on the share of people doing useful work. How does this fit the Korea and Ghana story?', 'Korea raised skills through education and moved many people into productive industries, just the sources of wealth Smith named', ['Smith said wealth comes only from gold', 'Korea grew by reducing work', 'Smith never wrote about nations'], 'From Smith to modern growth economics.'],
        ['Since the 2000s, Ghana has also grown in many years, and some fast growers have slowed. What does this suggest about "recipes" for growth?', 'There is no single recipe: countries grow when several conditions come together, and paths can change over time', ['Only Korea can ever grow', 'Growth always stops after ten years', 'History shows growth is pure luck'], 'Avoid simple stories about nations.']],
      xj: [['1993年の世界銀行の報告は、韓国をふくむ東アジアの8つの経済の速い成長を「奇跡」とよびつつ、高い貯金・広い教育・輸出などの基礎を強調しました。運でなく基礎を強調したのはなぜ？', '同じ基本の材料、つまり資本・うで・世界の市場での競争が、速く育った多くの経済に見られたから', ['どの経済も石油の輸出国だったから', '奇跡は研究できないから', '成長は外国の援助だけから来たから'], '多くの例に共通する形が原因を指す。'],
        ['アダム・スミスは『国富論』を、国の富は働く人のうで・器用さ・判断と、役に立つ仕事をする人の割合によると述べて始めました。これは韓国とガーナの話にどう合う？', '韓国は教育でうでを上げ、多くの人を生産的な産業に移した。まさにスミスがあげた富の源', ['スミスは富は金だけから来ると言った', '韓国は仕事をへらして成長した', 'スミスは国について書かなかった'], 'スミスから今の成長の経済学へ。'],
        ['2000年代から、ガーナも多くの年で成長し、速く育った国の中にはおそくなった国もあります。これは成長の「レシピ」について何を示す？', 'ただ1つのレシピはない。いくつかの条件がそろうと国は育ち、道すじは時とともに変わりうる', ['韓国以外はけっして成長できない', '成長はいつも10年でとまる', '歴史は成長がただの運だと示す'], '国についての単純な話をさける。']],
      f: { tr: 'Choose two countries that had similar incomes 50–60 years ago but different paths since (for example, Korea and Ghana, or two others you are curious about). Using at least three sources of growth from this lecture, write a short comparison of 8–10 sentences. Include at least one number from a reliable source and one reason to be careful about simple explanations.',
        trj: '50〜60年前は所得が近かったが、その後ちがう道をたどった2つの国を選ぶ（韓国とガーナ、または気になるほかの2国）。この講の成長の源を3つ以上使い、8〜10文の短いくらべを書く。信頼できる資料からの数を少なくとも1つと、単純な説明に注意すべき理由を1つふくめる。',
        tm: 'In the early 1960s, South Korea and Ghana had roughly similar income per person, but their paths split. First, Korea invested heavily in education: primary school became nearly universal and later most young people finished high school, which raised the productivity of each worker. Second, Korea kept saving and investment high, building factories, ports and highways. Third, its firms were pushed to export, so they had to meet world standards and learn quickly, as the World Bank’s 1993 report stressed for the East Asian economies. Ghana faced political instability for long periods, and investment was lower and more uneven. Today, according to World Bank data, Korea’s income per person is many times Ghana’s. Still, we should be careful: Korea’s growth also came with long working hours and limited political freedom for decades, and Ghana has grown strongly in some recent years. Geography, history and luck matter too, so no single factor explains the gap.',
        tmj: '1960年代のはじめ、韓国とガーナの1人あたり所得はほぼ同じだったが、道は分かれた。1つめ、韓国は教育に大きく投資した。小学校はほぼ全員が行くようになり、のちには若者の多くが高校を終え、ひとりひとりの生産性が上がった。2つめ、韓国は貯金と投資を高く保ち、工場・港・高速道路を作った。3つめ、会社は輸出をうながされ、世界の水準に合わせて速く学ばなければならなかった。1993年の世界銀行の報告が東アジアについて強調したとおりだ。ガーナは長いあいだ政治の不安定に直面し、投資は少なく、むらがあった。今、世界銀行のデータでは、韓国の1人あたり所得はガーナの何倍にもなる。それでも注意が要る。韓国の成長には、何十年もの長い労働時間とかぎられた政治の自由もともない、ガーナも最近のいくつかの年には力強く育った。地理・歴史・運も関わるので、1つの要因で差は説明できない。',
        refs: ['Adam Smith, The Wealth of Nations (1776), "Introduction and Plan of the Work"', 'World Bank, The East Asian Miracle: Economic Growth and Public Policy (1993)', 'Daron Acemoglu and James A. Robinson, Why Nations Fail (2012)', 'Robert E. Lucas Jr., "Making a Miracle," Econometrica 61 (1993)', 'OpenStax, Principles of Economics 3e, Chapters 20 and 32'] },
      ...RD(WN('"Introduction and Plan of the Work"', 'の「序論と本書の構想」', 9,
          'On what two things does Smith say the wealth of a nation depends? Which one does he think matters more, and why?', 'スミスは、国の富は何と何によると言うか。どちらがより大事だと考え、なぜか。'),
        src('World Bank, The East Asian Miracle: Economic Growth and Public Policy (1993), the Overview "The Making of a Miracle," the first 13 pages', '世界銀行『東アジアの奇跡：経済成長と公共政策』（1993年）の概観「奇跡のつくり方」のはじめの13ページ（英語）', 'https://documents.worldbank.org/en/publication/documents-reports/documentdetail/975081468244550798/main-report', 35,
          'Which eight economies does the report study, and what did they share? Which fundamentals does it name? What does it say about the role of government?', '報告はどの8つの経済を調べ、それらに何が共通していたか。どんな基礎をあげるか。政府の役割について何と言うか。'),
        tb('20.1', 'The Relatively Recent Arrival of Economic Growth', '20-1-the-relatively-recent-arrival-of-economic-growth', 13, 'When did sustained economic growth begin? How do small differences in growth rates become huge over decades?', '続く経済成長はいつ始まったか。成長率の小さな差が、何十年でなぜ大きな差になるのか。'),
        tb('20.3', 'Components of Economic Growth', '20-3-components-of-economic-growth', 17, 'Define physical capital, human capital and technology. Which did Korea build most, in your view?', '物の資本・人の資本・技術を定義する。あなたの考えでは、韓国がいちばん築いたのはどれか。'),
        tb('32.2', 'Improving Countries’ Standards of Living', '32-2-improving-countries-standards-of-living', 18, 'Which policies does the section suggest for low-income countries? What role do institutions play?', '節は、所得の低い国にどんな政策をすすめるか。制度はどんな役割をはたすか。'),
        qp(20, CTQ, 15), qp(32, RV, 15)),
      px: [['What was similar about Korea and Ghana in the early 1960s?', 'Their income per person.', 'Both were poor and newly independent.'],
        ['Name three sources of Korea’s growth.', 'Education, high saving and investment, and exporting to the world.', 'Plus institutions.'],
        ['Define human capital.', 'The skills and knowledge of workers.', 'Raised by education and training.'],
        ['Define institutions.', 'Rules, governments and markets that let people keep what they earn and plan ahead.', 'They shape incentives.'],
        ['Why do small growth-rate differences matter?', 'They compound over decades into large gaps.', 'Like compound interest.'],
        ['Who asked "why some nations grow rich" in 1776?', 'Adam Smith.', 'The question of The Wealth of Nations.']],
      pxj: [['1960年代はじめの韓国とガーナで、似ていたのは何か。', '1人あたり所得。', 'どちらもまずしく、独立したばかりだった。'],
        ['韓国の成長の源を3つあげる。', '教育・高い貯金と投資・世界への輸出。', 'ほかに制度。'],
        ['人の資本を定義する。', '働く人のうでと知識。', '教育と訓練で上がる。'],
        ['制度を定義する。', 'かせいだものを持ちつづけ、先の計画を立てられるようにするきまり・政府・市場。', 'インセンティブを形づくる。'],
        ['成長率の小さな差が大事なのはなぜか。', '何十年も複利のように重なって、大きな差になるから。', '複利と同じ。'],
        ['1776年に「なぜ豊かになる国があるのか」と問うたのはだれか。', 'アダム・スミス。', '『国富論』の問い。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDQ(ID, ED, pick('q'), pick('qj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
  TW_EDG(ID, ED, [null, 'Analyze when markets work and when they fail, from trade and missing information to costs to others and shared resources, and judge which fix fits a real case', 'Calculate compound growth with the rule of 72 and explain how money, interest, inflation and recessions affect people', 'Use GDP and other measures to compare economies and evaluate why some countries grow faster'],
    [null, '市場がうまくいくときと失敗するとき（貿易・情報の不足・ほかの人へのコスト・共有の資源）を分析し、実際の例に合う直し方を判断できる', '72の法則で複利の増え方を計算し、お金・利子・インフレ・不況が人々にどう影響するかを説明できる', 'GDP とほかの物差しを使って経済をくらべ、なぜ速く成長する国があるのかを評価できる']);   // 学習目標の言い方を上げる（2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
})();

// 人物・年代を思い出すだけの問いを、中身を問う問いに（2026-12-17 ひびき「人物とか年代はそんな大事ではないことがある。内容が」）。
// 答えが人名・年のものは中身の問いに書きかえ、問いの文に年がついているだけのものは年を消す（年そのものが要点・計算の問いはそのまま）。前の版の学生には前の問い
TW_EDR('eco101', '2027-03', {
  "lec10": {
    x: {
      1: ["A coastal town’s fishers agree that each boat may fish only on certain days, elect members to watch the harbor, and settle disputes at a monthly meeting. Which idea does this match?","Users of a shared resource can manage it with their own rules and monitors",["Splitting work into small, specialized steps greatly raises output per worker","If sellers know more than buyers, good products can be driven out","If everyone tries to save more at once, total income can fall"],"The fishers set their own rules, chose monitors and settle disputes themselves: Elinor Ostrom found that communities can manage commons this way."]
    }
  },
  "lec7": {
    1: ["What caused Zimbabwe’s hyperinflation?","Printing more money while producing fewer goods",["Producing too much food","Using the US dollar","Saving too much money"],"Zimbabwe’s government printed ever more money to pay its bills while the country produced fewer goods, so too much money chased too few goods."]
  },
  "lec14": {
    0: ["Before their paths split, what was similar about South Korea and Ghana?","Their income per person",["Their weather","Their language","Their size"],"In the early 1960s, South Korea and Ghana had roughly similar income per person, which is why economists often compare them."]
  }
}, {
  "lec10": {
    x: {
      1: ["ある海辺の町の漁師たちは、どの船も決まった日にだけ漁をし、港を見張る人を選び、月1回の集まりで争いを解決すると決めました。これはどの考えに当てはまる？","共有の資源を使う人どうしが、自分たちのきまりと見守りで管理できる",["仕事を細かい手順に分けると、1人あたりの生産が大きくふえる","売り手が買い手より多く知ると、よい品が市場から追い出される","みなが一度にもっと貯金しようとすると、かえって全体の所得がへってしまう"],"漁師たちは自分でルールを作り、見張りを選び、争いを解決している。オストロムは、共同体がこうして共有地を管理できると示した。"]
    }
  },
  "lec7": {
    1: ["ジンバブエのハイパーインフレの原因は？","作るものが減っているのに、お金をどんどん刷ったこと",["食べ物を作りすぎたこと","アメリカ・ドルを使ったこと","お金を貯めすぎたこと"],"ジンバブエの政府は、支払いのためにお金をどんどん刷り、国の生産はへったので、多すぎるお金が少なすぎる品物を追いかけた。"]
  },
  "lec14": {
    0: ["歩みが分かれる前、韓国とガーナで同じくらいだったものは？","1人あたりの所得",["天気","言葉","国の大きさ"],"1960年代のはじめ、韓国とガーナの1人あたり所得はほぼ同じくらいだった。だから経済学者はよく2つをくらべる。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('eco101', '2027-03', {
  "lec1": { q: {
    2: "Only the books and supplies you buy for the course",
    3: "Because the ticket was paid for by someone else, and economists count every gift as a loss to society",
    4: "Only the bus ticket to the park and back, since that is the only money that actually leaves your pocket"
  }, x: {
    0: "That the glass was very cheap, so the shopkeeper lost almost nothing and the town gained a new job",
    1: "How many seats the stadium will have, since a bigger stadium always creates more jobs and more value for the city",
    2: "Nothing is wrong: time is free for students, so only money spent on books or classes counts as a real cost"
  } },
  "lec2": { q: {
    3: "Because the government always sets the price at exactly that point by law, and any seller who charges more or less is punished with a fine"
  }, x: {
    0: "A bakery that sells yesterday's bread at half price in the evening, because the shop is about to close for the night"
  } },
  "lec3": { q: {
    3: "Because salaries were always so high in those days that teachers no longer needed to work hard at all in order to live well",
    4: "Nothing changes, because workers will keep helping customers in exactly the same way as before"
  }, x: {
    0: "The iron-maker's new jobs and the higher wages that his workers can now take home each week",
    1: "Water became more expensive, so people had to drink it instead"
  } },
  "lec4": { q: {
    0: "As many pins as a whole factory of ten workers",
    1: "Closing small workshops so that one big factory makes everything",
    2: "The pins became larger and easier to hold, so each one took less time.",
    3: "Because markets forbid workers from specializing unless the government first gives each trade its own special license",
    4: "Close the bakery on weekends so both bakers can rest and work faster on weekdays"
  }, x: {
    0: "Villages have no good wood nearby, so one carpenter must travel far away and learn every other trade on the way there",
    1: "It proves that pins are still the most important product in world trade today, just as they were in Smith's time"
  } },
  "lec5": { q: {
    3: "Because England pays Portugal a yearly tax for all of its wine, and that tax money is what makes both countries richer in the end",
    4: "Mina, because she can make more of both goods, so she should do all the work"
  }, x: {
    0: "Exactly 2 units of wine, because Portugal needs fewer workers for both goods, so cloth is also cheap for Portugal to make itself",
    1: "The sun should be taxed like any other foreign seller, so that the candle makers can compete with it on fair terms"
  } },
  "lec6": { q: {
    1: "It was broken into pieces and shared among the new owner's family.",
    3: "Because goods could not be counted or weighed in those days, so a ruler had to decide the value of every single trade by law",
    4: "Only governments can create money, so the camp leaders must have secretly ordered everyone to use cigarettes"
  }, x: {
    0: "Stone money had no real value at all, so the officials used paint only because they could not take anything else of worth from the island chiefs",
    1: "A store of value, kept for many years to protect wealth"
  } },
  "lec7": { q: {
    1: "Switching to the US dollar too early, before people trusted it",
    2: "Money was given away free by the government every single morning.",
    3: "Because prices can never fall in a modern economy anyway, so a small rise of about 2 percent each year simply matches what would happen without any central bank at all",
    4: "They are worth exactly zero now, because cash kept at home loses all of its value after ten years and can no longer be used in shops"
  }, x: {
    0: "Inflation makes every citizen richer over time, because their incomes and their savings both rise together as prices rise",
    1: "Gold is never used as money anywhere, so promising that paper is as good as gold can never build trust with anyone at all"
  } },
  "lec8": { q: {
    0: "It could never be used and had to stay locked in a city safe forever after.",
    1: "Money that never grows, kept safely in a locked box at home for many years",
    3: "Because interest is paid only once at the very start, and after that the money just stays the same size forever, however long you wait"
  }, x: {
    0: "Because the second century was longer, and the bank raised the interest rate sharply after the first hundred years"
  } },
  "lec9": { q: {
    0: "Too many flowers blooming along the river in summer",
    1: "A kind of bank account that is kept outside the country",
    3: "Because buyers enjoy pollution, so producers make more of it to meet their demand for dirty air and dirty water",
    4: "Close every bar in the whole country at 9 pm sharp, so that no one anywhere is ever kept awake by any noise again"
  }, x: {
    0: "Only the people who dumped sewage into the river got sick, so the deaths were a fair cost that fell on exactly those who caused the problem in the first place",
    1: "A private good sold in shops to each family that wants it and is willing to pay the full price for it"
  } },
  "lec10": { q: {
    1: "People never follow rules they make, so only outside officials can protect a forest.",
    3: "Because people never break rules in small villages, so harsh punishments are simply not needed there at any point in time at all",
    4: "Let everyone do exactly as they like, because rules always create conflict and bad feelings between people sharing a house"
  }, x: {
    0: "Both were talking only about money, and about how the prices of cattle rose sharply in ancient Greece"
  } },
  "lec11": { q: {
    3: "Because buyers never read warranties carefully, so sellers can promise anything at all without any real cost to themselves",
    4: "Choose the seller with no reviews at all, since new sellers usually offer the lowest prices online and have nothing to hide"
  }, x: {
    0: "Because the paper was about fruit, and the Nobel committee that year mainly wanted to reward research on farming and the food supply",
    1: "Division of labor: each side does only the task it is best at, so that both sides gain from trade"
  } },
  "lec12": { q: {
    1: "Markets always fix themselves quickly on their own.",
    3: "Because families never save enough on their own, so when they all try to save at once, the banks run out of room to hold their deposits",
    4: "Stop paying all city workers until the recession ends, so that the city can save its money for better times"
  }, x: {
    0: "Because radio talks could print new money, and the President promised on the air to give free cash to every single listener",
    1: "Keynes would agree completely, because saved money is always spent by someone else at once, even in a slump"
  } },
  "lec13": { q: {
    0: "The happiness and health of all the people living in a country in one year",
    3: "Because cleanup work is unpaid, so it does not count at all, while the spilled oil is still sold later and adds to the country's production",
    4: "They are exactly equally well off, since GDP is the full and complete measure of how well people live in a country"
  }, x: {
    0: "The color of the national flag and the other symbols that show how proud the citizens are of their country",
    1: "Because only farms count in GDP, so the factories and services must be measured with a second number"
  } },
  "lec14": { q: {
    2: "Old buildings such as banks and courts that a country keeps from its distant past",
    3: "Because saved money is taken out of use, which lowers prices so that poor families can buy more",
    4: "Print more money to pay everyone, so families can spend more and the economy grows at once"
  }, x: {
    0: "Because miracles cannot be studied scientifically, so the report had to talk about something else that could be measured with numbers instead",
    1: "Korea grew by reducing work and paying people to stay at home, which is the exact opposite of the sources of wealth that Smith named",
    2: "Only Korea can ever grow so fast, because its success came from a special culture that no other country can copy"
  } }
}, {
  "lec1": { q: {
    0: "銀行からお金を借りたときにはらう利子のコスト",
    2: "教科書と文房具を買うお金だけ",
    3: "だれかが券代をはらっているので、経済学者はどんな贈り物も社会の損として数えるから",
    4: "公園までの往復のバスの切符代だけ。実際に財布から出ていくお金はそれだけだから"
  }, x: {
    1: "スタジアムに何席あるか。大きいスタジアムほど、いつも町により多くの仕事と値打ちを生むから",
    2: "まちがいはない。学生の時間はただなので、本や授業にはらうお金だけが本当のコストになる"
  } },
  "lec2": { q: {
    3: "政府がいつも法律でちょうどその点に値段を決め、それより高く、または安く売る売り手は、罰金を受けることになっているから"
  }, x: {
    0: "閉店前のパン屋が、売れ残りそうな昨日のパンを、夕方になると半額にして、店の前にずらりとならべる"
  } },
  "lec3": { q: {
    2: "値段が上がっても人は気づかないので、買う量は変わらない。",
    3: "給料がいつも高すぎて、先生はまったくがんばらなくても、十分に楽に暮らせたから",
    4: "何も変わらない。社員はこれまでとまったく同じように、ていねいに客を助け続けるから"
  }, x: {
    0: "鉄を作る人の新しい仕事と、そこで働く人が毎週もらえるようになった高い給料",
    1: "水の値段が上がったので、しかたなく水を飲んだ"
  } },
  "lec4": { q: {
    0: "10人の工場とちょうど同じくらいの、1日に何万本ものピン",
    1: "小さな作業場をすべて閉じて、大きな工場1つで何もかも全部を作ること",
    2: "ピンが大きく持ちやすくなり、1本を作るのにかかる時間がそのぶん短くなったから。",
    3: "政府がそれぞれの職業にまず特別な許可を出さないかぎり、市場が働く人の専門化をかたく禁じているから",
    4: "2人がしっかり休めるように週末は店をしめ、平日にもっと速く働けるようにする"
  }, x: {
    0: "村の近くにはよい木がないので、1人の大工が遠くまで行き、そのとちゅうでほかのすべての仕事を覚えてくるから",
    1: "ピンが今もスミスの時代と同じく、世界の貿易でいちばん大事な品物だという、はっきりした証拠"
  } },
  "lec5": { q: {
    3: "貿易をすると品物が何もないところから新しく生まれるので、どちらの国も作る量を少しもふやさなくても、前よりもっと多くを手に入れられるから",
    4: "ミナ。ケーキもシャツもジュンより多く作れるので、ミナが2人分を全部作るべきだから"
  }, x: {
    0: "ちょうどワイン2単位。ポルトガルはどちらの品物もイギリスより少ない人数で作れるので、布もポルトガルが自分で作るべき",
    1: "太陽にもほかの外国の売り手と同じように税をかけ、ろうそく屋が公平な条件で競争できるようにするべき"
  } },
  "lec6": { q: {
    0: "金や銀がまぜてあり、とかせばとても高く売れたから。",
    1: "石はくだかれて小さくされ、新しい持ち主の家族みんなで分けられた。",
    3: "そのころは品物を数えたり重さをはかったりできなかったので、王が1つひとつの取引の値打ちを、法でこまかく決める必要があったから",
    4: "お金を作れるのは政府だけなので、収容所の役人がこっそり、たばこをお金として使うようにみなに命じていたにちがいない"
  }, x: {
    0: "石のお金にはそもそも本当の値打ちがなかったので、役人は首長たちからほかに何もとれず、しかたなくペンキで目立つ印をつけただけだった",
    1: "王にはらう税。毎年決まった数のくぎを役所に納める"
  } },
  "lec7": { q: {
    1: "国民がお金を使わずに、たくさん貯めすぎてしまったこと",
    2: "店が明日から永遠に閉まるといううわさが、町じゅうに広がったから。",
    3: "今の経済では値段はけっして下がらないので、毎年少し上がるのは、中央銀行が何もしなくてもどうせ起こることに、ただ合わせているだけだから",
    4: "物価が上がったので、貯金の値打ちもいっしょに30%上がり、前よりずっと多く買えるようになった"
  }, x: {
    0: "政府は、選挙のあとで国会の投票によって、だれにでも見える形で、公然と市民の貯金の一部をとることができる",
    1: "フランスの物価はそのあいだ変わらなかったので、新しいお札のほうが古いお札よりもずっと信頼された"
  } },
  "lec8": { q: {
    0: "お金をそのまま銀行にあげ、町のためにすぐに自由に使わせること。",
    1: "決してふえず、何年たっても毎年ずっと同じ額のままのお金",
    3: "銀行が毎年、預けた人の残高をそのまま2倍にすると、はじめから約束していて、そのとおりにしたから"
  }, x: {
    0: "はじめの100年が終わったあとで、利率が5%から50%に上がることが、遺言でははじめからはっきり決まっていたから"
  } },
  "lec9": { q: {
    0: "国会議事堂で起きた大きな火事の、黒いけむり",
    1: "国境で輸入する品物にかけて、国に払う税",
    3: "買い手が汚染を楽しんでいるので、作る人はその需要に合わせて、もっと汚れた品物を作ることになるから",
    4: "国じゅうのすべての店を夜9時にしめ、どこに住むだれも、もう二度と音で起こされないようにする"
  }, x: {
    0: "水の会社がわざとコレラを起こし、町なかの客だけを病気にしていたことが分かった。これは外部性ではなく、ただの犯罪である",
    1: "店で1人ずつに売り、ほしい人だけが自分でお金をはらう、ふつうの私的な品物"
  } },
  "lec10": { q: {
    0: "政府がすべての農家に、毎年かならず牛をふやすよう命じるから。",
    1: "森や川を守れるのは政府だけで、地元の人が自分たちで作る決まりは役に立たない。",
    3: "小さな村の人たちはけっしてきまりをやぶらないので、きびしい罰はそもそもどの時点でも必要ないから",
    4: "きまりを作るといつも住人どうしのけんかといやな気持ちを生むので、みなの好きにさせておく"
  } },
  "lec11": { q: {
    3: "買い手は保証の中身をほとんど読まないので、売り手はどんなことを約束しても、自分は何も損をしないから",
    4: "何か聞くと失礼になるので、写真だけを見て、いちばん安い値段をつけた売り手から、何も聞かずにすぐに買う"
  }, x: {
    0: "論文が果物についてで、その年のノーベル賞の委員会が、とくに農業と食べ物の研究をほめたかったから",
    1: "分業：それぞれが自分のいちばん得意な作業だけを受けもつこと"
  } },
  "lec12": { q: {
    1: "貯金はどんなときでも経済全体に悪いものだ。",
    3: "銀行が一度にたくさんの預金を受けとることができず、あふれたお金がだれにも使われずに、そのまま経済の外へ消えてしまうから",
    4: "不況が終わるまで市の職員全員の給料をとめ、市のお金をよい時のためにしっかりためておく"
  }, x: {
    0: "信頼は銀行のしくみとはまったく関係がなく、大統領の話は、ただ国民の気分を落ち着かせて眠らせるためだけのものだったから",
    1: "ケインズは完全に賛成する。ためたお金は、いつもすぐにほかのだれかが使ってくれるから"
  } },
  "lec13": { q: {
    0: "ある国に1年間住んでいる人の数をすべて足した合計",
    1: "国民の幸せを、正確に1つの数で測ることができる。",
    3: "後始末の仕事は無償なので数えられず、流れた油があとで売られた分だけ、国の生産として足されるから",
    4: "GDP が同じなので、働く時間や空気にかかわらず、まったく同じくらい豊かだと言える"
  }, x: {
    0: "国旗の色や、国民がどれだけ自分の国をほこりに思っているかという気持ち",
    1: "1つの数でいつも十分だから。足りないのは、その数をくわしく計算するための時間だけ"
  } },
  "lec14": { q: {
    2: "国が昔からずっと大切に残している、銀行や裁判所や役所などの、石でできた古くて大きな建物",
    3: "投資をふやすと生産性はむしろ下がるが、貯金で物価が下がり、みなが多く買えるから",
    4: "みなにはらうためにお金をたくさん刷り、家族がすぐにもっと使えるようにする"
  }, x: {
    0: "奇跡は科学的に研究できないので、報告書はかわりに、数で測れるほかのものについて書くしかなかったから",
    1: "韓国は仕事をへらし、人を家にいさせてお金をはらって成長した。スミスがあげた富の源とは正反対",
    2: "成長はどの国でもいつもちょうど10年でとまるので、レシピをどう変えても、結果は同じでむだだ"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('eco101', '2027-03', {
  "lec1": {"now":["You spend Saturday working a part-time shift instead of studying for an exam.","The real cost is what you gave up, such as study time. Every choice still has an opportunity cost, as economists have said for centuries."],"nowj":["土曜日に、試験勉強ではなくアルバイトに出る。","本当の費用は、あきらめたもの、たとえば勉強の時間。どの選択にも、何世紀も前から言われるとおり機会費用がある。"]},
  "lec2": {"now":["Concert tickets resell at several times the price, and strawberries get cheaper in summer.","Prices still move with how much people want and how much is available, the same forces Marshall drew as two curves."],"nowj":["コンサートのチケットが何倍にも転売され、いちごは夏に安くなる。","値段は今も、人がどれだけ欲しいかとどれだけあるかで動く。マーシャルが2本の曲線でえがいたのと同じ力。"]},
  "lec3": {"now":["A delivery app gives a bonus for orders during rain, and more riders go out.","Changing costs and rewards changes what people do. Incentives still shape behavior, sometimes in ways no one planned."],"nowj":["配達アプリが雨の日の注文にボーナスを出すと、配達員が増える。","費用とごほうびが変わると、人の行動が変わる。インセンティブは今も、だれも計画しない形でもふるまいを形づくる。"]},
  "lec4": {"now":["A smartphone is made with parts from dozens of countries, each specializing in one task.","Smith's pin factory showed dividing work raises output. Global supply chains still apply the same idea."],"nowj":["スマホは何十もの国の部品で作られ、それぞれが1つの仕事に特化している。","スミスのピン工場は、仕事を分けると生産が増えると示した。世界のサプライチェーンも同じ考え。"]},
  "lec5": {"now":["A skilled doctor still pays someone else to clean the house.","Even if you can do both, focusing on what you do relatively best pays off. Ricardo's comparative advantage still explains trade."],"nowj":["腕のいい医者でも、家のそうじは人にたのむ。","両方できても、相対的にいちばん得意なことに集中すると得になる。リカードの比較優位は今も貿易を説明する。"]},
  "lec11": {"now":["You hesitate to buy a used phone online because you cannot check its battery.","When sellers know more than buyers, trust breaks down, as Akerlof showed. Warranties and reviews still exist to fix this."],"nowj":["バッテリーを確かめられないので、ネットで中古のスマホを買うのをためらう。","売り手が買い手より多くを知ると、アカロフが示したように信頼がくずれる。保証やレビューは今もそれを直すためにある。"]},
  "lec9": {"now":["A factory upstream dumps waste, and a town downstream pays for cleaning the water.","Costs that fall on others are externalities. London needed a crisis to act; pollution rules today address the same problem."],"nowj":["上流の工場が廃水を流し、下流の町が水をきれいにする費用を払う。","ほかの人にかかる費用は外部性。ロンドンは危機がきて動いた。今の汚染のきまりも同じ問題に取り組む。"]},
  "lec10": {"now":["Shared bikes in a city get broken because no one feels they own them.","Shared resources can be overused, but Ostrom showed local rules can manage them. Community rules still help shared spaces."],"nowj":["街のシェア自転車が、だれも自分のものと感じないのでこわされる。","共有の資源は使われすぎうるが、オストロムは地域のきまりで管理できると示した。地域のきまりは今も共有の場を助ける。"]},
  "lec6": {"now":["You pay with a phone app, and no physical money changes hands.","Yap's stones worked because people agreed on who owned them. Digital money still depends on that shared record and trust."],"nowj":["スマホのアプリで払い、目に見えるお金は動かない。","ヤップの石は、だれのものかにみんなが合意していたから使えた。デジタルのお金も、今も共有の記録と信頼にたよる。"]},
  "lec8": {"now":["A small monthly saving in a retirement account grows over decades.","Franklin's gift showed the power of compounding over long periods. Time still does much of the work in saving."],"nowj":["毎月少しずつの年金の積み立てが、何十年もかけて増える。","フランクリンの贈り物は、長い期間の複利の力を示した。貯蓄では、今も時間が多くの仕事をする。"]},
  "lec7": {"now":["Prices at the grocery store rise faster than your wages during an inflation spike.","Zimbabwe showed what happens when money is printed faster than goods are produced. The same link drives inflation today."],"nowj":["物価の急な上昇で、スーパーの値段が給料より速く上がる。","ジンバブエは、品物の生産より速くお金を刷ると何が起こるかを示した。同じつながりが今のインフレも動かす。"]},
  "lec12": {"now":["In a recession, governments send relief payments and invest in projects to create jobs.","Keynes argued that government spending can fill a gap in demand. Stimulus packages still follow that idea."],"nowj":["不況のとき、政府は給付金を配り、仕事を生む事業に投資する。","ケインズは、政府の支出が需要のすきまをうめられると論じた。景気対策は今もその考えに従う。"]},
  "lec13": {"now":["A country's GDP grows, but people feel more stressed and the air gets dirtier.","Kuznets warned GDP does not measure well-being. Countries still add measures of health, environment and happiness."],"nowj":["国のGDPは伸びるのに、人はストレスを感じ、空気は汚れる。","クズネッツは、GDPは幸せをはからないと警告した。国は今も健康・環境・幸福のものさしを足している。"]},
  "lec14": {"now":["Two neighboring countries start out equally poor but end up very differently decades later.","Korea and Ghana show how institutions, education and policy shape growth. These choices still decide which economies grow."],"nowj":["となりあう2つの国が、同じように貧しく始まったのに、何十年後に大きくちがう。","韓国とガーナは、制度・教育・政策が成長を形づくることを示す。これらの選択が今も、どの経済が伸びるかを決める。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('eco101', '2027-03', {
  "lec1": {"0":["Mina studies on Saturday instead of working a paid shift. What best describes the pay she gives up?","The best thing you give up when you choose",["The price printed on an item","Money you find by chance","The cost of a bank loan"],"Opportunity cost is the value of the best option you give up, which is often not money at all but time or another chance."],"2":["Suppose you leave your job to study full time for a year. What is the full cost?","Tuition plus the salary you no longer earn",["Only the tuition","Only the books and supplies you buy for the course","Nothing, if you enjoy it"],"Leaving a job to study costs the tuition you pay plus the salary you no longer earn; the lost salary is easy to forget because you never see it."]},
  "lec2": {"1":["A café raises the price of its latte. What usually happens to how much people buy?","People buy less.",["People buy more.","Nothing changes.","Sellers buy it."],"When the price rises, some buyers choose to buy less or switch to something else, so the quantity demanded falls."]},
  "lec3": {"1":["A school pays teachers bonuses for higher test scores. What can happen when a number becomes a target like this?","People chase the number instead of the goal.",["The goal is always reached.","Numbers stop mattering.","People ignore it."],"When people are judged only by a number, they find the cheapest way to raise the number, even if it does not serve the real goal."],"2":["A city adds a tax on sugary drinks. How does the tax work as an incentive?","It raises the cost, so people buy fewer.",["It makes drinks taste better.","It gives drinks away free.","It hides the price."],"A tax raises the price that buyers pay, so they buy less of the taxed drink and more of other things."]}
}, {
  "lec1": {"0":["ミナは土曜日、給料の出るアルバイトのかわりに勉強する。あきらめた給料をいちばんよく表すのは？","選ぶ時にあきらめる、いちばんよいもの",["品物にのっている値段","たまたま見つけたお金","銀行からお金を借りたときにはらう利子のコスト"],"機会費用とは、あきらめたいちばんよい選択肢の値打ちのこと。お金でなく、時間やほかのチャンスであることも多い。"],"2":["仕事をやめて1年間、勉強に専念するとする。本当のコストは？","授業料と、もうかせげない給料",["授業料だけ","教科書と文房具を買うお金だけ","楽しければゼロ"],"仕事をやめて学ぶコストは、はらう授業料と、もうかせげない給料。目に見えないので、失う給料は忘れやすい。"]},
  "lec2": {"1":["カフェがラテの値段を上げる。人が買う量はふつうどうなる？","人が買う量を減らす。",["人が多く買う。","何も変わらない。","売り手が買う。"],"値段が上がると、買う量をへらしたり、ほかのものに切りかえたりする買い手がいるので、需要される量はへる。"]},
  "lec3": {"1":["学校が、テストの点が上がった先生にボーナスを出す。このように数字が目標になると何が起こりうる？","本当の目的ではなく、数字を追いかける。",["目的はいつも達成される。","数字がどうでもよくなる。","みんな無視する。"],"人が数だけで判断されると、ほんとうの目的に役立たなくても、その数をいちばん安く上げる道を見つける。"],"2":["市が甘い飲み物に税をかける。この税はインセンティブとしてどう働く？","コストが上がるので、人は買う量を減らす。",["飲み物がおいしくなる。","飲み物がただになる。","値段が上がっても人は気づかないので、買う量は変わらない。"],"税は買い手のはらう値段を上げるので、税のかかった飲み物を買う量がへり、ほかのものを多く買う。"]}
});
