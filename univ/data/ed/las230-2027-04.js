/* LAS 230 都市学入門 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜220 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを14、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las230u1・las230u14 は3つ）＝30（x / xj）。期末は30問
   ・学習目標の1つめと3つめの言い方を上げる（TW_EDG。2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
   ・見本の答え（tm）と講ごとの文献（refs）
   ・講の課題：📜 原典（マーシャル『経済学原理』第4編第10・11章（1895年の第3版）・国連「世界都市化予測2018」の要点・
     ウェーバー『19世紀の都市の成長』（1899年）第4・8・9章・ソロー『ウォールデン』「経済」の汽車賃の所・米国国勢調査局の通勤時間（2021年）・
     リットマン「生まれる交通と誘発される移動」・ヴィックリー「効率のよい混雑課金の原則」（1992年）・ロンドン交通局の混雑課金の第6年次報告（2008年）・
     リットマン「駐車の義務づけが住まいの値段にあたえる影響」・ルーク・ハワード『ロンドンの気候』（1833年）・米国環境保護庁「ヒートアイランドとは」・
     ITDP の BRT 基準の問答集と『BRT 計画の手引き』第16章・リース『スラムとのたたかい』（1902年）第1・4・6・11・12章・
     国土交通省「日本の都市の土地利用計画制度」・エンゲルス『住宅問題』（1872年）第1部と第2部第3節・国連ハビタット『スラムという課題』（2003年）の序・
     米国国勢調査局「郡の半分以上が2010年より小さくなった」（2021年）・ゴールドスミス「見すてられた村」（1770年）・
     オルムステッドとヴォー「セントラル・パークの改良の計画」（1858年）・モレノら「15分都市の紹介」（2021年））と
     📘 教科書（OpenStax の Principles of Economics 3e・College Algebra 2e・College Physics 2e・American Government 3e・Introduction to Political Science と
     LibreTexts の Introduction to Human Geography 3e（Gaves）第11・12章の節と章末の問い）。書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、報告・ページ・論文は約140語/分、古い原典と詩は約120語/分、
     章末の問いのページは10分、短い問いのページは5分）。原典・教科書は英語（国土交通省の冊子も英語版）。
     ほかの科目で読む原典はさける（リース『向こう半分の人々の暮らし』とエンゲルス『イギリスにおける労働者階級の状態』は SOC 110、
     ハワード『明日の田園都市』は LAS 101、『ウォールデン』は LAS 130・150 と別の所、スノーのコレラの地図は SCI 101）。
     昔の本は、その時代の見方（リースの移民についての言い方、エンゲルスの「解決は一つだけ」など）もふくめて読み、今の研究とくらべる。 */
(() => {
  const ID = 'las230', ED = '2027-04', PM = 10;
  const BK = {
    ec: ['OpenStax Principles of Economics 3e', 'https://openstax.org/books/principles-economics-3e/pages/'],
    al: ['OpenStax College Algebra 2e', 'https://openstax.org/books/college-algebra-2e/pages/'],
    ph: ['OpenStax College Physics 2e', 'https://openstax.org/books/college-physics-2e/pages/'],
    ag: ['OpenStax American Government 3e', 'https://openstax.org/books/american-government-3e/pages/'],
    po: ['OpenStax Introduction to Political Science', 'https://openstax.org/books/introduction-political-science/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { rq: 'Review Questions', ct: 'Critical Thinking Questions', pr: 'Problems' };
  const QS = { rq: 'review-questions', ct: 'critical-thinking-questions', pr: 'problems' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 10, q, qj);
  const LT = 'https://socialsci.libretexts.org/Bookshelves/Geography_(Human)/Introduction_to_Human_Geography%3A_A_Disciplinary_Approach_3e_(Gaves)/';
  const LP = { '11.01': '11%3A_Urban_Geography/11.01%3A_Defining_Cities', '11.02': '11%3A_Urban_Geography/11.02%3A_Birth_of_Cities',
    '11.03': '11%3A_Urban_Geography/11.03%3A_Urban_Morphology', '11.04': '11%3A_Urban_Geography/11.04%3A_City_Life',
    '11.05': '11%3A_Urban_Geography/11.05%3A_Cityas_Place', '11.06': '11%3A_Urban_Geography/11.06%3A_Sound_of_the_City',
    '12.04': '12%3A_Economic_Geography/12.04%3A_New_Page' };
  const lt = (n, t, m, q, qj) => [[`LibreTexts, Introduction to Human Geography: A Disciplinary Approach 3e (Gaves), ${n} ${t}`, LT + LP[n.slice(0, 5)], m, q, 'tb'],
    [`LibreTexts『人文地理学入門』第3版（Gaves）${n}「${t}」（英語）`, LT + LP[n.slice(0, 5)], m, qj, 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const MAR = 'https://archive.org/details/principlesofecon01marsrich';
  const WUP = 'https://population.un.org/wup/assets/WUP2018-Highlights.pdf';
  const WEB = 'https://archive.org/details/growthofcitiesin00webe';
  const WEBR = 'A. F. Weber (1899), The Growth of Cities in the Nineteenth Century: A Study in Statistics';
  const TFL = 'https://content.tfl.gov.uk/central-london-congestion-charging-impacts-monitoring-sixth-annual-report.pdf';
  const RIIS = GB(28228);
  const RIISR = 'J. A. Riis (1902), The Battle with the Slum';
  const ENG = 'https://www.marxists.org/archive/marx/works/1872/housing-question/';
  const D = {
    las230u1: {
      w: ['The United Nations estimates that the urban share of the world passed one half around 2007. It was about 30 percent in 1950, so the change took less than sixty years.',
        null,
        'Marshall meant that where one trade gathers, skills and new ideas pass from person to person almost without effort. Children and newcomers pick them up just by being around the work.',
        'The UN projects that about 68 percent of people will live in urban areas by 2050, roughly two thirds. Most of the growth will come in Asia and Africa.',
        'Many people want the same scarce land, so rent rises, and many trips and engines in one place create traffic and pollution. The other answers describe benefits of cities, not costs.'],
      wj: ['国連の推計では、世界の都市の割合が半分をこえたのは2007年ごろ。1950年は約30％だったので、60年たらずで変わった。',
        null,
        'マーシャルが言いたかったのは、一つの仕事が集まる所では、技やアイデアが人から人へほとんど自然に伝わるということ。子どもや新しく来た人も、仕事のそばにいるだけで身につける。',
        '国連は、2050年には約68％、ほぼ3分の2の人が都市に住むと予測する。ふえる分の多くはアジアとアフリカ。',
        'たくさんの人が同じ少ない土地をほしがるので家賃が上がり、一か所に移動とエンジンが集まるので渋滞と汚れた空気が生まれる。ほかの選択肢は都市の利点で、コストではない。'],
      r: {
        1: ['A game company can rent a cheap office in a small town or a costly one in a city full of other game studios. Which reason best supports paying more for the city?', 'Being near many skilled workers, partners and new ideas can raise the firm’s productivity by more than the extra rent',
          ['City offices are always cheaper in the long run', 'A city has fewer competitors to worry about', 'Small towns cannot have internet connections'],
          'This is agglomeration: being close to many people and firms gives a bigger choice of workers, nearby partners and ideas that spread. The firm pays more rent because closeness can be worth more than it costs.']
      },
      rj: {
        1: ['ゲーム会社が、小さな町の安い事務所か、ほかのゲーム会社が集まる都市の高い事務所かを選ぶ。都市に高い家賃をはらう理由として、いちばんよいのは？', '腕のよい人・取引先・新しいアイデアが近くにあり、会社の生産性が家賃の差より大きく上がりうるから',
          ['都市の事務所は長い目で見ればいつも安いから', '都市のほうが競争相手が少ないから', '小さな町ではインターネットがつながらないから'],
          'これが集積。たくさんの人と会社の近くにいると、働く人を選びやすく、取引先が近く、アイデアが広がる。近さが家賃より値打ちがあるから、高い家賃をはらう。']
      },
      x: [['In Book IV, chapter X of his Principles of Economics, what does Alfred Marshall say can happen to a district that depends chiefly on one industry?', 'It is liable to extreme depression if demand for its product falls or its raw material fails',
          ['It is protected from depressions because its workers are so skilled', 'It always grows faster than towns with many industries', 'It no longer needs local shops'],
          'Marshall writes that such a district "is liable to extreme depression". Large towns with several distinct industries avoid much of this, because when one industry fails for a time, the others support it indirectly.'],
        ['A small city depends almost entirely on one car factory. Using Marshall’s reasoning about localized industries, which plan would make it least fragile?', 'Help several different industries grow there, so a slump in one does not sink the whole town',
          ['Make the factory bigger so that it employs everyone', 'Keep other industries out so that workers stay at the factory', 'Lower rents for the factory only'],
          'Marshall notes that in towns where "several distinct industries are strongly developed", a failing industry is supported by the others, and shopkeepers can keep helping its workers. Variety is a city’s insurance.'],
        ['According to the UN’s World Urbanization Prospects 2018 highlights, which three countries are expected to account for about 35 percent of the growth in the world’s urban population from 2018 to 2050?', 'India, China and Nigeria',
          ['Japan, Korea and Germany', 'The United States, Brazil and Russia', 'Egypt, Mexico and France'],
          'The report projects that India will add about 416 million urban dwellers, China 255 million and Nigeria 189 million. Urban growth is now concentrated in Asia and Africa, not in the already urban countries.']],
      xj: [['マーシャルは『経済学原理』第4編第10章で、おもに一つの産業にたよる地域に何が起こりうると言っている？', 'その品物の需要が落ちたり、原料がとだえたりすると、ひどい不況になりやすい',
          ['働く人の腕がよいので、不況から守られている', 'いろいろな産業のある町より、いつも速く育つ', 'もう地元の店はいらなくなる'],
          'マーシャルは、そういう地域は「ひどい不況におちいりやすい」と書く。いくつもの別の産業が育った大きな町では、一つがしばらくだめになっても、ほかが間接にささえるので、これをかなりさけられる。'],
        ['小さな市の仕事が、ほとんど一つの自動車工場にたよっている。特定の土地に集まる産業についてのマーシャルの考えで、いちばんもろくなくなる計画は？', 'いくつかのちがう産業を育て、一つが落ちこんでも町全体がしずまないようにする',
          ['工場を大きくして、全員をやとえるようにする', '働く人が工場にとどまるよう、ほかの産業を入れない', '工場の家賃だけを下げる'],
          'マーシャルは「いくつもの別の産業が強く育った」町では、だめになった産業をほかの産業がささえ、店もその働き手を助けつづけられると書く。種類の多さは、都市の保険。'],
        ['国連「世界都市化予測2018」の要点によると、2018〜2050年の世界の都市人口の増加の約35％をしめると見られる3か国は？', 'インド・中国・ナイジェリア',
          ['日本・韓国・ドイツ', 'アメリカ・ブラジル・ロシア', 'エジプト・メキシコ・フランス'],
          '報告は、インドで約4億1600万人、中国で2億5500万人、ナイジェリアで1億8900万人、都市に住む人がふえると見る。都市の成長の中心は、もう都市化した国ではなく、アジアとアフリカ。']],
      f: { tm: 'Example: "1. Choosing among many jobs: my sister changed design studios twice in one year without moving house. 2. Learning from others: at a weekend meetup I picked up a useful spreadsheet trick from a stranger. 3. Variety: within one subway ride I can find food from ten countries. In a village, the first and third would be hard, because there are too few employers and customers nearby. The second needs people with the same interest, and only a big place has enough of them."',
        tmj: '例：「1. 仕事を選べる：姉は1年に2回デザイン事務所を変えたが、引っこさずにすんだ。2. 人から学べる：週末の集まりで、知らない人から表計算の便利なやり方を教わった。3. 種類が多い：地下鉄に一回乗るだけで、10か国の料理が食べられる。村では1と3はむずかしい。近くに雇い主も客も少なすぎるから。2には同じことに興味のある人がいるが、それだけの人がいるのは大きな町だけ。」',
        refs: ['A. Marshall (1890), Principles of Economics, Book IV, ch. X', 'United Nations, Department of Economic and Social Affairs (2019), World Urbanization Prospects: The 2018 Revision', 'E. Glaeser (2011), Triumph of the City'] },
      ...RD(src('A. Marshall, Principles of Economics (3rd ed., 1895), Book IV, chapter X, on industries concentrated in particular localities', 'A・マーシャル『経済学原理』（1895年の第3版）第4編第10章（特定の土地に集まる産業）', MAR, 38,
          'Find the passage where the secrets of a trade are "in the air". List the advantages Marshall gives for localized industries (skill, subsidiary trades, specialized machinery, a market for skill), then copy his warning about a district that depends on one industry.',
          '仕事の秘密が「空気の中にある」という所をさがす。特定の土地に集まる産業の利点としてマーシャルがあげるもの（技・関連の仕事・特別な機械・技の市場）を書き出し、一つの産業にたよる地域についての注意を書きうつす。'),
        src('United Nations (2019), World Urbanization Prospects 2018: Highlights, key facts and the sections on urban and rural populations', '国連「世界都市化予測2018：要点」（2019年）の主な事実と、都市と農村の人口の節', WUP, 45,
          'Write down the urban share in 1950, 2018 and 2050, the five largest cities and the regions where future urban growth will happen. Which fact surprised you most, and why?',
          '1950年・2018年・2050年の都市の割合、大きい5つの都市、これから都市がふえる地域を書き出す。いちばんおどろいた事実はどれ？ それはなぜ？'),
        tb('ec', '13.1', 'Investments in Innovation', '13-1-investments-in-innovation', 18,
          'Read how the benefits of a new idea "spill over" to firms that did not pay for it. Use this to explain why innovative firms cluster in the same cities.',
          '新しいアイデアの利益が、お金をはらっていない会社にまで「こぼれる」ことを読む。それを使って、新しいことをする会社が同じ都市に集まる理由を説明する。'),
        lt('11.01', 'Defining Cities', 8, 'Note how the book defines a city and an urban area. Why do countries count "urban" differently, and how does that affect the UN numbers?', 'この本が都市と都市地域をどう定めるかメモする。国によって「都市」の数え方がちがうのはなぜ？ それは国連の数字にどう影響する？'),
        lt('11.02', 'Birth of Cities', 25, 'Read how the first cities grew out of farming surpluses. Which of Marshall’s advantages of closeness were already present in the first cities?', '最初の都市が、農業のあまりから生まれたことを読む。マーシャルのあげる近さの利点のうち、最初の都市にもうあったものはどれ？')),
      px: [['What share of the world’s people lived in urban areas in 1950 and 2018, and what share is projected for 2050?', 'About 30, 55 and 68 percent.', 'Three numbers.'],
        ['Name three sources of agglomeration benefits.', 'A large market of workers and jobs, nearby suppliers and customers, and ideas that spread between people.', 'Workers, suppliers, ideas.'],
        ['Why did Marshall think children in an industrial district learn the trade "unconsciously"?', 'Because skills and ideas are all around them; they see and hear the work every day.', 'Everyday contact.'],
        ['What disadvantage of a localized industry does Marshall describe in iron districts, and what remedy does he see?', 'When the work suits only strong men, there are few jobs for women and children, so family earnings are low. The remedy is supplementary industries, such as textiles, nearby.', 'One kind of work.'],
        ['Innovation creates "positive externalities" (OpenStax 13.1). What does that mean in a city?', 'Other people and firms benefit from a new idea without paying for it, for example when workers carry knowledge to other firms nearby.', 'Spillovers.'],
        ['Write a short paragraph: is your own city worth its costs to you? Name one benefit and one cost of closeness.', 'Example: "Mostly yes. I can choose among many part-time jobs within 30 minutes. But rent takes almost half of what I earn, so I live with two roommates."', 'One benefit, one cost.']],
      pxj: [['1950年と2018年に都市に住んでいた人の割合は？ 2050年の予測は？', '約30％、55％、68％。', '数字3つ。'],
        ['集積の利点の出どころを3つあげる。', '働く人と仕事の大きな市場、近くの取引先と客、人から人へ広がるアイデア。', '人・取引先・アイデア。'],
        ['マーシャルは、工業地域の子どもが仕事を「知らないうちに」覚えると考えた。なぜ？', '技とアイデアがまわりにあふれ、毎日仕事を見たり聞いたりするから。', '毎日のふれあい。'],
        ['マーシャルが鉄の地域で見た、集まる産業の欠点は？ 直し方は？', '力の強い男性むきの仕事ばかりだと、女性や子どもの仕事が少なく、家族の稼ぎが低い。直し方は、近くに織物のような補う産業を育てること。', '一種類の仕事。'],
        ['新しいことは「よい外部性」を生む（OpenStax 13.1）。都市ではどういうこと？', 'お金をはらっていない人や会社も、新しいアイデアの得をする。たとえば働く人が、近くの別の会社に知識をもっていく。', 'こぼれる利益。'],
        ['短い段落で書く：自分の町は、自分にとってコストにみあう？ 近さの利点を1つ、コストを1つ。', '例：「だいたいみあう。30分以内でいろいろなアルバイトを選べる。でも家賃が稼ぎの半分近くなので、二人とルームシェアしている。」', '利点1つ、コスト1つ。']]
    },
    las230u2: {
      w: ['Things that come from people interacting grow faster than population. When a city doubles, total wages and patents rise by about 115 percent, so they are called superlinear.',
        'Roads and cables are shared, so a bigger city uses them more intensively. Doubling the population needs only about 85 percent more, about 15 percent less per person.',
        'Scaling multiplies everything that comes from interaction, including crime and disease, not only wages and ideas. So policy should strengthen the good effects and limit the bad, rather than simply making cities bigger or smaller.',
        null,
        'Bigger animals have slower hearts and longer lives, so their pace slows. Bigger cities have a faster pace: more interaction, faster walking and more new ideas per person.'],
      wj: ['人のふれあいから生まれるものは、人口より速くふえる。都市が2倍になると、賃金の合計と特許は約115％ふえるので、「比例より大きい」と言われる。',
        '道や電線はみんなで使うので、大きな都市ほど使い方がむだなくなる。人口が2倍でも約85％ふえるだけで、一人あたりは約15％少なくてすむ。',
        'スケーリングは、ふれあいから生まれるすべてを大きくする。賃金やアイデアだけでなく、犯罪や病気も。だから政策は、都市をただ大きく・小さくするのでなく、よい面をのばし悪い面をおさえる。',
        null,
        '大きい動物ほど心臓がゆっくりで長生きなので、テンポはおそくなる。大きい都市ほどテンポは速い。ふれあいが多く、歩くのが速く、一人あたりの新しいアイデアも多い。'],
      r: {
        3: ['A city of 1 million people has total wages of 30 billion dollars. If urban scaling holds, about what total wages would a similar city of 2 million have?', 'About 64.5 billion dollars, about 115 percent more',
          ['Exactly 60 billion dollars', 'About 30 billion dollars', 'About 51 billion dollars'],
          'Doubling population raises totals that come from interaction by about 115 percent: 30 × 2.15 ≈ 64.5. Exactly 60 would mean no gain per person, and 51 uses the 85 percent rule for roads, not wages.']
      },
      rj: {
        3: ['人口100万人の都市の賃金の合計が300億ドル。都市のスケーリングが当てはまるなら、よく似た200万人の都市の賃金の合計はおよそいくら？', '約645億ドル。約115％多い',
          ['ちょうど600億ドル', '約300億ドル', '約510億ドル'],
          '人口が2倍になると、ふれあいから生まれる合計は約115％ふえる。300×2.15≒645。ちょうど600なら一人あたりはふえない。510は道の85％の決まりで、賃金のものではない。']
      },
      x: [['In chapter VIII of The Growth of Cities in the Nineteenth Century (1899), how does Adna Weber argue that concentration raises the average person’s wealth?', 'In agglomerations total production grows faster than population, so production divided by population rises',
          ['Cities take wealth from the countryside, which becomes poorer', 'City people simply work longer hours than farmers', 'All prices are lower in cities'],
          'Weber writes that the average share "must naturally increase when the dividend increases faster than the divisor, as it does in the case of agglomerations". It is the idea of superlinear scaling, more than a century before the 2007 study.'],
        ['Weber notes that a worker usually spends 12 to 15 percent of income on lodging, but in some German cities rent took 25 to 33 percent of an unskilled worker’s wage. What did he say must follow?', 'Either rent eats into other necessary spending, or several families crowd together in narrow quarters',
          ['Workers would save more than in the country', 'Landlords would soon lower rents by themselves', 'Nothing, because higher city wages always cover rent'],
          'Weber writes that "either the expenditure for rent will encroach upon the other necessary expenses, or else several families must live together in narrow quarters." Higher city wages can be eaten up by rent, a cost that totals of wages do not show.']],
      xj: [['アドナ・ウェーバーは『19世紀の都市の成長』（1899年）第8章で、人が集まると平均の人の豊かさが上がる理由をどう説明している？', '集まった所では生産の合計が人口より速くふえるので、生産を人口でわった値が上がる',
          ['都市が農村から富をとるので、農村が貧しくなる', '都市の人は農家より長く働くだけ', '都市ではすべての値段が安い'],
          'ウェーバーは、平均の取り分は「わられる数がわる数より速くふえるとき、当然ふえる。集まった所ではそうなる」と書く。2007年の研究より100年以上前の、比例より大きいスケーリングの考え。'],
        ['ウェーバーによると、働く人はふつう収入の12〜15％を住まいに使うが、ドイツのいくつかの都市では家賃が未熟練の働き手の賃金の25〜33％になった。そのとき何が起こるしかないと言った？', '家賃がほかの必要な出費を食うか、いくつもの家族がせまい所に一緒に住むか',
          ['働く人は農村より多く貯金できる', '大家がすぐに自分から家賃を下げる', '何も起きない。都市の高い賃金がいつも家賃をまかなうから'],
          'ウェーバーは「家賃がほかの必要な出費に食いこむか、いくつもの家族がせまい所に一緒に住むしかない」と書く。都市の高い賃金も家賃に食われうる。賃金の合計だけでは見えないコスト。']],
      f: { tm: 'Example: "At a busy subway exit at 6 p.m., 50 meters took me 31 seconds, moving with the crowd. On a quiet lane near my home it took 42 seconds. I walked about a third faster in the busy place, which fits the finding that people walk faster in bigger, busier places. One limit: I was in a hurry at the station, so my own mood may explain part of the difference. I should repeat it on a day when I am not late."',
        tmj: '例：「夕方6時の混んだ地下鉄の出口で、50メートルに31秒かかった。人の流れに合わせて歩いた。家の近くの静かな道では42秒。混んだ所では3割ほど速く歩いた。大きくにぎやかな所ほど人は速く歩くという話に合う。ただし、駅ではいそいでいたので、自分の気分も理由かもしれない。いそいでいない日にもう一度はかりたい。」',
        refs: ['L. Bettencourt, J. Lobo, D. Helbing, C. Kühnert and G. West (2007), Growth, innovation, scaling, and the pace of life in cities, PNAS 104(17)', 'G. West (2017), Scale', WEBR + ', ch. VIII'] },
      ...RD(src('A. F. Weber (1899), The Growth of Cities in the Nineteenth Century, chapter VIII "General Effects of the Concentration of Population", part I (economic effects)', 'A・F・ウェーバー『19世紀の都市の成長』（1899年）第8章「人口が集まることの全体の影響」の第1部（経済への影響）', WEB, 42,
          'Find Weber’s comparison of city and country wages, prices and rents, and his argument that production per person rises in agglomerations. Which part matches urban scaling, and which part warns about a cost that scaling totals hide?',
          '都市と農村の賃金・値段・家賃をくらべる所と、集まった所では一人あたりの生産が上がるという主張をさがす。どこが都市のスケーリングに合い、どこがスケーリングの合計にかくれるコストを注意している？'),
        src('A. Marshall, Principles of Economics (3rd ed., 1895), Book IV, chapter XI "Production on a Large Scale"', 'A・マーシャル『経済学原理』（1895年の第3版）第4編第11章「大きな規模での生産」', MAR, 43,
          'List the economies of large-scale production Marshall describes (machinery, buying and selling, skill, management). Which of them also apply to a large city as a whole, and which only to a large firm?',
          'マーシャルのあげる大きな規模の生産の得（機械・売り買い・技・経営）を書き出す。そのうち、大きな都市全体にも当てはまるのはどれ？ 大きな会社だけのものは？'),
        tb('al', '5.2', 'Power Functions and Polynomial Functions', '5-2-power-functions-and-polynomial-functions', 25,
          'Read the part on identifying power functions and its examples. Then write the scaling rule as Y = c·N^b and explain what b above 1 and b below 1 mean for a city that doubles.',
          'べき関数の見分け方の所と例を読む。次に、スケーリングの決まりを Y = c·N^b の形で書き、b が1より大きいときと小さいときに、2倍になる都市で何を意味するか説明する。'),
        tb('ec', '4.1', 'Demand and Supply at Work in Labor Markets', '4-1-demand-and-supply-at-work-in-labor-markets', 30,
          'Read how wages are set by demand and supply for labor. Use it to explain why wages can be higher in a big city where workers are more productive.',
          '賃金が働き手の需要と供給で決まることを読む。それを使って、働く人の生産性が高い大きな都市で賃金が高くなりうる理由を説明する。'),
        qp('ec', 13, 'ct', 'Answer one question about spillovers in a short paragraph.', 'こぼれる利益についての問いを1つえらび、短い段落で答える。', 5)),
      px: [['If a city doubles in population, by about how much do total wages and patents rise?', 'About 115 percent.', 'More than double.'],
        ['If a city doubles, about how much more road length does it need?', 'About 85 percent more, so about 15 percent less per person.', 'Less than double.'],
        ['In Y = c·N^b, is b above or below 1 for wages, and for roads?', 'Above 1 for wages (superlinear) and below 1 for roads (sublinear).', 'Above and below.'],
        ['Name one bad thing that also grows faster than population in bigger cities, and explain why.', 'Crime, or the spread of some infectious diseases, because they also come from people interacting.', 'Interaction.'],
        ['Name two economies of large-scale production from Marshall.', 'For example, specialized machinery, and cheaper buying and selling in bulk; also better use of skill and management.', 'Machines, buying.'],
        ['Why did Weber argue that city growth also helps the countryside?', 'Cities give farmers a convenient and profitable market; in England, farm areas near London and the industrial towns came through a long farm depression best.', 'A market for farms.']],
      pxj: [['都市の人口が2倍になると、賃金の合計と特許はおよそどれだけふえる？', '約115％。', '2倍より多い。'],
        ['都市が2倍になると、道の長さはおよそどれだけ多く必要？', '約85％多く。一人あたりでは約15％少ない。', '2倍より少ない。'],
        ['Y = c·N^b で、賃金の b は1より大きい？ 小さい？ 道は？', '賃金は1より大きい（比例より大きい）、道は1より小さい（比例より小さい）。', '上と下。'],
        ['大きな都市で、人口より速くふえる悪いことを1つあげ、理由を言う。', '犯罪や、いくつかの感染症の広がり。これも人のふれあいから生まれるから。', 'ふれあい。'],
        ['マーシャルのあげる、大きな規模の生産の得を2つ。', 'たとえば特別な機械と、まとめての安い売り買い。技と経営をうまく使えることも。', '機械・仕入れ。'],
        ['ウェーバーは、都市の成長が農村も助けると言った。なぜ？', '都市は農家に便利でもうかる市場をあたえる。イギリスでは、ロンドンや工業の町に近い農業地域が、長い農業の不況をいちばんよく乗りこえた。', '農家の市場。']]
    },
    las230u3: {
      w: ['Marchetti noticed that across many countries and eras people spend about an hour a day traveling. The time budget stays steady even when transport changes completely.',
        'If people keep their hour of travel, faster transport lets them reach farther in the same time. So they move farther out, and the city spreads instead of people gaining free time.',
        'Where people can afford to live depends on housing prices, and whether that place works for them depends on how long the trip to work takes. Change either one and you change the answer to the same question.',
        null,
        'In OECD comparisons around 2016, South Korea had the longest average daily commute among member countries, about an hour, and many workers in the capital region traveled much longer.'],
      wj: ['マルケッティは、多くの国と時代で、人が1日に約1時間移動していることに気づいた。乗り物がすっかり変わっても、時間の予算は変わらない。',
        '移動の1時間をそのままにすると、速い乗り物で同じ時間にもっと遠くまで行ける。だから人はより遠くに住み、自由な時間がふえるのではなく、都市が広がる。',
        'どこに住めるかは家の値段で決まり、そこが暮らしに合うかは通勤の時間で決まる。どちらかを変えれば、同じ問いの答えが変わる。',
        null,
        '2016年ごろの OECD のくらべでは、加盟国の中で韓国の1日の平均の通勤がいちばん長く、約1時間。首都圏では、もっと長く移動する人も多い。'],
      r: {
        3: ['Suppose a new rail line doubles the average commuting speed in a region, and people keep their travel time at about an hour a day. What does Marchetti’s idea predict over the following decades?', 'People will live farther away, so the area within commuting reach grows',
          ['Everyone will travel only 30 minutes a day', 'The city will become smaller and denser', 'Nobody will change where they live'],
          'If the time budget stays fixed and speed doubles, the same hour reaches twice as far, and the area within reach grows about four times. History shows that people use that reach to live farther out, not to travel less.']
      },
      rj: {
        3: ['新しい鉄道で、ある地域の通勤の平均の速さが2倍になり、人は移動を1日約1時間のままにするとする。マルケッティの考えでは、その後の何十年かに何が起こる？', '人がより遠くに住み、通勤できる範囲が広がる',
          ['みんな1日30分しか移動しなくなる', '都市は小さく、ぎっしりになる', 'だれも住む所を変えない'],
          '時間の予算が同じで速さが2倍なら、同じ1時間で2倍遠くまで行け、とどく広さは約4倍になる。歴史では、人はその範囲を、移動をへらすためでなく、遠くに住むために使ってきた。']
      },
      x: [['In chapter IX of The Growth of Cities (1899), Weber says that few workingmen can afford to spend more than half an hour going to work. With streetcars running at about nine miles an hour, what follows?', 'They must live within three or four miles of the factory, so faster rapid transit is needed before they can live in the suburbs',
          ['They can easily live in suburbs twenty miles away', 'They should all buy horses instead', 'Factories should all move to the city center'],
          'Weber reasons that at under ten miles an hour, half an hour reaches only three or four miles, while the suburbs lie at least seven miles out. It is a time-budget argument, close to Marchetti’s, made almost a century earlier.'],
        ['In Walden, Thoreau says the swiftest traveller is the one who goes on foot. The thirty-mile trip to Fitchburg costs ninety cents, almost a day’s wages. What is his reasoning?', 'By the time you have earned the fare by working, the walker has already arrived',
          ['Trains in his day were slower than walking', 'Walking is always healthier, whatever the distance', 'He had no money and was not allowed to ride'],
          'Thoreau counts the time spent working for the fare as part of the trip. Transport planners do something similar when they turn the money cost of a trip into time and add it to the travel time.']],
      xj: [['ウェーバーは『19世紀の都市の成長』（1899年）第9章で、通勤に30分より多く使える働き手は少ないと言う。路面電車が時速約9マイルなら、どうなる？', '工場から3〜4マイル以内に住むしかない。郊外に住むには、もっと速い交通がいる',
          ['20マイル先の郊外にも楽に住める', 'みんな代わりに馬を買うべきだ', '工場はみな都心に移るべきだ'],
          'ウェーバーは、時速10マイルより遅いと30分で3〜4マイルしか行けないが、郊外は中心から少なくとも7マイル先だと考える。マルケッティに近い「時間の予算」の考えを、ほぼ100年前にしている。'],
        ['ソローは『ウォールデン』で、いちばん速い旅人は歩いて行く人だと言う。フィッチバーグまでの30マイルの汽車賃は90セントで、ほぼ1日分の賃金。その理由は？', '汽車賃を働いて稼ぐあいだに、歩く人はもう着いているから',
          ['当時の汽車は歩くよりおそかったから', '距離に関係なく、歩くほうがいつも体によいから', 'お金がなく、乗ることを許されなかったから'],
          'ソローは、汽車賃のために働く時間も旅の一部に数える。交通の計画でも、移動のお金を時間になおして、移動時間に足すことがある。']],
      f: { tm: 'Example: "Monday: home to the bus stop 6 minutes, bus 24, waiting for the transfer 5, subway 18, walk 4. That is 57 minutes one way and 1 hour 54 minutes both ways, plus 20 minutes to the supermarket: about 2 hours 15 minutes in all, more than twice Marchetti’s hour. The longest part is the bus in traffic. If I lived near the subway line I could save about 40 minutes a day, but rent there is higher. That is exactly the trade between transport and housing."',
        tmj: '例：「月曜日：家からバス停6分、バス24分、乗りかえの待ち5分、地下鉄18分、歩き4分。片道57分、往復1時間54分。スーパーへの20分を足すと、全部で約2時間15分。マルケッティの1時間の2倍以上。いちばん長いのは渋滞の中のバス。地下鉄の近くに住めば1日に約40分へらせるが、そこは家賃が高い。これがまさに交通と住まいの取り引き。」',
        refs: ['C. Marchetti (1994), Anthropological invariants in travel behavior, Technological Forecasting and Social Change 47(1)', WEBR + ', ch. IX', 'U.S. Census Bureau (2021), Travel Time to Work in the United States: 2019'] },
      ...RD(src('A. F. Weber (1899), The Growth of Cities in the Nineteenth Century, chapter IX "Tendencies and Remedies"', 'A・F・ウェーバー『19世紀の都市の成長』（1899年）第9章「傾向と対策」', WEB, 56,
          'Find Weber’s argument about how far a worker can live from the factory at streetcar speed, and his four goals for relieving crowded cities. Which of his remedies came true in your country, and which did not?',
          '路面電車の速さで、働く人が工場からどこまではなれて住めるかという議論と、混んだ都市を楽にする4つの目標をさがす。そのうち、自分の国で実現したのはどれ？ しなかったのは？'),
        src('H. D. Thoreau (1854), Walden, chapter "Economy", the passage on the railroad fare to Fitchburg', 'H・D・ソロー『ウォールデン』（1854年）「経済」の章の、フィッチバーグへの汽車賃の所', GB(205), 5,
          'Find the passage "the swiftest traveller is he that goes afoot". Redo Thoreau’s calculation for a trip you take, using today’s fare and an hourly wage you know.',
          '「いちばん速い旅人は歩いて行く人だ」の所をさがす。自分のする移動で、今の運賃と自分の知っている時給を使って、ソローの計算をやりなおす。'),
        src('U.S. Census Bureau (2021), "Census Bureau Estimates Show Average One-Way Travel Time to Work Rises to All-Time High"', '米国国勢調査局「片道の通勤時間の平均が過去最高に」（2021年）', 'https://www.census.gov/newsroom/press-releases/2021/one-way-travel-time-to-work-rises.html', 5,
          'Note the average one-way commute in 2006 and 2019, the share of very long commutes and the commute time of bus riders. Double the 2019 average: how close is it to Marchetti’s hour?',
          '2006年と2019年の片道の通勤の平均、とても長い通勤の割合、バスで通う人の時間をメモする。2019年の平均を2倍すると、マルケッティの1時間にどれくらい近い？'),
        lt('11.03', 'Urban Morphology', 13, 'Read how the shapes of cities are described, from grids to models of rings and sectors. Which model fits the way transport lines shaped your own city?', '都市の形の説明（碁盤の目から、輪や扇の形のモデルまで）を読む。自分の町が交通の線でできた形に、いちばん合うモデルはどれ？'),
        lt('11.04', 'City Life, sections "Neighborhoods" to "Redlining"', 10, 'Read the parts on neighborhoods, suburbanization, the FHA and redlining. How did housing loans, and not only transport, decide where people could live?', '近所・郊外化・連邦住宅局・レッドライニングの所を読む。交通だけでなく住宅のローンが、人の住める所をどう決めた？')),
      px: [['What is Marchetti’s constant?', 'People spend about an hour a day traveling, across many countries and eras.', 'One hour.'],
        ['If speed rises and the travel-time budget stays the same, what changes?', 'The distance people travel, so cities spread wider.', 'Distance.'],
        ['How far can you go in 30 minutes walking at 5 km/h, and by train at 40 km/h?', 'About 2.5 km on foot and about 20 km by train.', 'Speed × time.'],
        ['What was the average one-way commute in the United States in 2019, and for people who went by bus?', '27.6 minutes overall, and 46.6 minutes for bus riders.', 'Census 2021.'],
        ['What four goals did Weber think fundamental for relieving crowded cities?', 'A shorter working day, associations to help workers own suburban homes, cheap transit and rapid transit.', 'Four.'],
        ['Explain in two sentences why transport and housing are "two sides of one question".', 'Both decide where people can afford to live within a reasonable trip of work. Cheaper homes far away only help if the trip is short enough.', 'Where to live.']],
      pxj: [['マルケッティの定数とは？', '多くの国と時代で、人は1日に約1時間移動するということ。', '1時間。'],
        ['速さが上がり、移動の時間の予算が同じなら、何が変わる？', '移動する距離。だから都市が広がる。', '距離。'],
        ['時速5kmで歩くと30分でどこまで行ける？ 時速40kmの電車なら？', '歩くと約2.5km、電車なら約20km。', '速さ×時間。'],
        ['2019年のアメリカの片道の通勤の平均は？ バスで通う人は？', '全体で27.6分、バスで通う人は46.6分。', '国勢調査局2021年。'],
        ['ウェーバーが、混んだ都市を楽にするのに大事だと考えた4つの目標は？', '短い労働時間、働く人が郊外の家をもつのを助ける組合、安い交通、速い交通。', '4つ。'],
        ['交通と住まいが「一つの問いの両面」である理由を2文で説明する。', 'どちらも、職場までほどよい時間で行ける所に住めるかを決める。遠くの安い家は、通勤が十分短いときにしか助けにならない。', 'どこに住むか。']]
    },
    las230u4: {
      w: ['Houston widened the Katy Freeway in 2008 at a cost of about 2.8 billion dollars. By 2014, rush-hour travel times on parts of it were 30 to 55 percent longer than in 2011, as traffic grew to fill the new space.',
        'A faster road lowers the time cost of driving, so people drive more: new trips, new routes, rush-hour trips and homes farther away. Traffic grows until delays again discourage more trips.',
        'Duranton and Turner compared US metropolitan areas and found that vehicle travel rose roughly in proportion to new lane-kilometers. More roads produced proportionally more driving.',
        null,
        'The law also works in reverse: when road space shrinks, some people change their times, routes or modes, or skip trips. Part of the traffic disappears instead of all moving to the next street.'],
      wj: ['ヒューストンは2008年、約28億ドルをかけてケイティ高速道路を広げた。2014年には、ところによってラッシュの時間が2011年より30〜55％長くなった。交通がふえて新しい場所をうめたから。',
        '速い道は車で行く時間のコストを下げるので、人はもっと車を使う。新しい移動、新しい道、ラッシュ時の移動、遠くの家。おくれがまた移動を思いとどまらせるまで、交通はふえる。',
        'デュラントンとターナーはアメリカの都市圏をくらべ、車の走る量が新しい車線の長さにほぼ比例してふえたことを見つけた。道をふやすと、そのぶん運転がふえた。',
        null,
        'この法則は逆にもはたらく。道がせまくなると、時間・道・乗り物を変えたり、移動をやめたりする人がいる。交通の一部は、すべてとなりの道に移るのではなく、消える。'],
      r: {
        3: ['A city adds two lanes to a crowded bridge. Traffic flows well for the first year, but three years later the jam is back. Which explanation best fits the research in this lecture?', 'The faster bridge attracted new, longer and rush-hour trips until it was crowded again',
          ['The new lanes were built too narrow', 'Fewer people lived in the region', 'Drivers forgot that the new lanes existed'],
          'This is induced demand. The faster bridge lowered the time cost of crossing, so people shifted routes and times, took new trips and moved farther out. Duranton and Turner found that vehicle travel rises roughly one for one with new lanes.']
      },
      rj: {
        3: ['ある市が、混んだ橋に車線を2本足した。1年目は流れがよかったが、3年後には渋滞がもどった。この講の研究にいちばん合う説明は？', '速くなった橋が、新しい移動・長い移動・ラッシュ時の移動をひきよせ、また混んだ',
          ['新しい車線がせますぎた', 'その地域に住む人がへった', '運転する人が新しい車線のことを忘れた'],
          'これが誘発需要。速い橋はわたる時間のコストを下げたので、人は道や時間を変え、新しい移動をし、遠くに引っこした。デュラントンとターナーは、車の走る量が新しい車線にほぼ一対一でふえることを見つけた。']
      },
      x: [['In "Generated Traffic and Induced Travel", Todd Litman says that urban traffic often behaves less like a liquid and more like what?', 'A gas that expands to fill the available space',
          ['A solid that cannot move at all', 'A river that always flows downhill', 'A train that keeps to a timetable'],
          'Litman writes that engineers often treat traffic as a liquid that must flow through the network, but that urban traffic "often behaves more like a gas that expands to fill available space". Added capacity attracts trips that were waiting.'],
        ['A study of a widened road counts every new trip on it as a full benefit to drivers. Why does Litman say this overstates the benefits?', 'The added trips are the ones people value least, those they would give up first if costs rose',
          ['All new trips are made by trucks', 'Drivers never take new trips on wider roads', 'New trips always reduce pollution'],
          'Litman says generated traffic "provides relatively small user benefits because it consists of vehicle travel that consumers are most willing to forego when their costs increase". It also adds costs to others, such as crashes and emissions.']],
      xj: [['トッド・リットマンは「生まれる交通と誘発される移動」で、都市の交通は液体より、何に近いふるまいをすることが多いと言う？', 'あいた場所いっぱいに広がる気体',
          ['まったく動かない固体', 'いつも低い方へ流れる川', '時刻表どおりに走る列車'],
          'リットマンは、技術者は交通を道路網を流れる液体のようにあつかいがちだが、都市の交通は「あいた場所いっぱいに広がる気体のようにふるまうことが多い」と書く。ふやした道は、待っていた移動をひきよせる。'],
        ['広げた道の評価で、そこでの新しい移動をすべて、運転する人のまるごとの得として数えた。リットマンはなぜ、これでは得を大きく見すぎると言う？', 'ふえた移動は、人がいちばん大事にしていない移動で、コストが上がれば最初にやめるものだから',
          ['新しい移動はすべてトラックだから', '広い道でも新しい移動はまったく生まれないから', '新しい移動はいつも汚れた空気をへらすから'],
          'リットマンは、生まれる交通は「コストが上がると利用者がいちばんやめたがる車の移動なので、利用者の得は比較的小さい」と書く。そのうえ、事故や排ガスのようなほかの人へのコストもふえる。']],
      f: { tm: 'Example: "If the bus to the big library were 10 minutes faster, I would go every Saturday instead of once a month, so about three extra round trips a month. If many people are like me, a faster route fills with new users. On a road that would mean more cars and new crowding, which is induced demand. On a bus line, extra riders are good news, as long as the bus does not get stuck in the same traffic, which is why bus lanes matter."',
        tmj: '例：「大きな図書館へのバスが10分速ければ、月1回でなく毎週土曜に行く。月に3往復ふえる。私のような人が多ければ、速い道には新しい利用者が集まる。道路なら車がふえてまた混む。これが誘発需要。バス路線なら、乗る人がふえるのはよい知らせ。ただし、バスが同じ渋滞につかまらなければ。だからバス専用の車線が大事。」',
        refs: ['G. Duranton and M. Turner (2011), The Fundamental Law of Road Congestion: Evidence from US Cities, American Economic Review 101(6)', 'A. Downs (1992), Stuck in Traffic', 'T. Litman, Generated Traffic and Induced Travel: Implications for Transport Planning (Victoria Transport Policy Institute)'] },
      ...RD(src('T. Litman, "Generated Traffic and Induced Travel: Implications for Transport Planning" (Victoria Transport Policy Institute), from the Introduction to the Conclusions', 'T・リットマン「生まれる交通と誘発される移動：交通計画への意味」（ビクトリア交通政策研究所）の序から結論まで', 'https://www.vtpi.org/gentraf.pdf', 68,
          'Note the difference between "generated traffic" and "induced travel", the "triple convergence", and the short-run and long-run elasticities the report collects. Then explain why a cost-benefit study that ignores generated traffic will favor building roads.',
          '「生まれる交通」と「誘発される移動」のちがい、「三重の集まり」、報告が集めた短い期間と長い期間の弾力性をメモする。次に、生まれる交通を無視した費用と便益の評価が、なぜ道路づくりに有利にかたよるのか説明する。'),
        tb('ec', '5.1', 'Price Elasticity of Demand and Price Elasticity of Supply', '5-1-price-elasticity-of-demand-and-price-elasticity-of-supply', 14,
          'Read how elasticity measures the response to a change in price. Treat travel time as the "price" of driving: is the demand for driving elastic in the long run, according to Litman’s numbers?',
          '弾力性が、値段の変化への反応をはかることを読む。移動の時間を運転の「値段」と考えると、リットマンの数字では、運転の需要は長い期間で弾力的？'),
        lt('11.04', 'City Life, sections "Interstate Highway System" to "Suburban Disfunction"', 8, 'Read how highways reshaped American cities and suburbs. Which effects were intended, and which were not?', '高速道路がアメリカの都市と郊外をどう作りかえたか読む。ねらった影響はどれ？ ねらっていなかった影響は？'),
        qp('ec', 5, 'rq', 'Answer the review questions in writing first, then check your answers against chapter 5.', 'まず章末の確認問題に書いて答え、次に第5章で答えを確かめる。')),
      px: [['What is the difference between diverted traffic and induced travel?', 'Diverted traffic shifts its time, route or destination; induced travel is new vehicle travel, such as new or longer trips or shifts from other modes.', 'Moved or new.'],
        ['What is the "fundamental law of road congestion"?', 'Vehicle travel rises roughly one for one with new lane-kilometers.', 'Duranton and Turner.'],
        ['If the long-run elasticity of vehicle travel with respect to road space is 0.8 and road space rises 10 percent, about how much does driving rise?', 'About 8 percent.', 'Multiply.'],
        ['Name three ways people respond when a road becomes faster.', 'They change routes, travel at rush hour instead of earlier, take new trips, or move farther out (any three).', 'Route, time, trips, home.'],
        ['Why can closing or narrowing a road make some traffic disappear?', 'Some people change their time, route or mode, combine trips or skip trips.', 'In reverse.'],
        ['A city has money for one project: widen a highway, or run buses every 5 minutes along it in their own lane. Write a short argument for one, using induced demand.', 'Example: "Run the buses. Wider lanes would fill again within a few years, but frequent buses in their own lane move more people in the same space and give drivers a real alternative."', 'Fill again.']],
      pxj: [['移った交通と誘発される移動のちがいは？', '移った交通は、時間・道・行き先を変えたもの。誘発される移動は、新しい移動や長い移動、ほかの乗り物からの乗りかえのような、新しい車の移動。', '移ったか、新しいか。'],
        ['「道路の混雑の基本法則」とは？', '車の走る量が、新しい車線の長さにほぼ一対一でふえること。', 'デュラントンとターナー。'],
        ['道路の量に対する車の走る量の長い期間の弾力性が0.8で、道路が10％ふえると、運転はおよそどれだけふえる？', '約8％。', 'かけ算。'],
        ['道が速くなったとき、人の反応を3つあげる。', '道を変える、早い時間からラッシュ時に移す、新しい移動をする、遠くに引っこす（どれか3つ）。', '道・時間・移動・家。'],
        ['道を閉じたりせまくしたりすると、交通の一部が消えることがあるのはなぜ？', '時間・道・乗り物を変えたり、移動をまとめたり、やめたりする人がいるから。', '逆向き。'],
        ['市のお金で一つだけできる：高速道路を広げるか、その道に専用車線をつくって5分おきにバスを走らせるか。誘発需要を使って、どちらかを選ぶ短い主張を書く。', '例：「バスを走らせる。広げた車線は数年でまたうまるが、専用車線の多いバスは同じ場所でより多くの人を運び、運転する人に本当の代わりをあたえる。」', 'またうまる。']]
    },
    las230u5: {
      w: ['Singapore began charging cars to enter its central area during the morning peak in 1975, and in 1998 it replaced paper licenses with electronic road pricing whose prices change by place and time.',
        'During the seven-month trial in 2006, traffic across the boundary fell by about 20 percent and queues shrank visibly. Voters approved the charge after seeing the results, not because their values had changed.',
        'A charge does not ban anyone. It makes people ask whether each trip is worth the price at that time, so flexible trips move to other times, other modes or shared rides, leaving space for trips that matter most.',
        'A road at rush hour is scarce: each extra car slows everyone else. When using it is free, each driver ignores the delay imposed on others, so too many people use it at the same time.',
        null],
      wj: ['シンガポールは1975年、朝のラッシュに中心部へ入る車にお金をとりはじめた。1998年には紙の許可証をやめ、場所と時間で値段が変わる電子の道路課金にした。',
        '2006年の7か月のためしの間、境をこえる交通は約20％へり、渋滞の列がはっきり短くなった。投票で課金がみとめられたのは、考え方が変わったからではなく、結果を見たから。',
        '課金はだれも禁止しない。その時間にその移動がお金にみあうかを考えさせるので、ずらせる移動はほかの時間・ほかの乗り物・相乗りに移り、いちばん大事な移動のために道があく。',
        'ラッシュ時の道は少ない資源で、車が1台ふえるたびにみんながおそくなる。ただで使えると、運転する人はほかの人にあたえるおくれを考えないので、同じ時間に使う人が多すぎる。',
        null],
      r: {
        4: ['Your city plans a peak-hour charge for driving downtown, and polls show that 60 percent of residents oppose it. Based on Stockholm’s experience, which plan is most reasonable?', 'Run a trial so that people can see the results, then let them decide in a vote',
          ['Drop the idea, because most people oppose it now', 'Make the charge permanent at once, with no trial and no vote', 'Charge only at night, when the roads are empty'],
          'In Stockholm most residents opposed the charge before the 2006 trial. After seven months of shorter queues, voters approved it. People judged by the results they had seen. A night charge would not touch the congestion at all.']
      },
      rj: {
        4: ['自分の市が、都心に車で入るラッシュ時の課金を計画しているが、世論調査では住民の60％が反対。ストックホルムの経験から、いちばん筋のよい計画は？', 'ためしに行って結果を見てもらい、そのあと投票で決めてもらう',
          ['今は多くの人が反対なので、やめる', 'ためしも投票もなしに、すぐ続けて行う', '道がすいている夜だけお金をとる'],
          'ストックホルムでは、2006年のためしの前は住民の多くが反対だった。7か月、渋滞の列が短くなるのを見て、投票でみとめた。人は見た結果で判断した。夜の課金では渋滞にまったく効かない。']
      },
      x: [['A city charges 10 dollars to drive downtown from 8:00 to 9:00 a.m. and nothing just before or just after. According to Vickrey’s "Principles of Efficient Congestion Pricing", what side effect is likely?', 'Small rush peaks just before 8:00 and just after 9:00, because the charge jumps instead of changing smoothly',
          ['Traffic will vanish for the whole day', 'Nobody will change the time they leave home', 'Buses will become slower than walking'],
          'Vickrey writes that charges should vary smoothly over time; if they jump, there is "a likelihood of creating mini-peaks just before a scheduled increase or just after a scheduled decrease". It is easier to get 12 drivers to shift by 10 minutes than one driver by two hours.'],
        ['In Vickrey’s example, a car passes a choke point at 7:10 a.m., and the queue there lasts until 10:00. The car itself waits only 5 minutes. Why should its charge still be high?', 'It keeps one more car in the queue for the rest of the peak, causing almost three vehicle-hours of delay to others',
          ['Because it waited 5 minutes', 'Because early drivers deserve to be punished', 'Because the road is free after 10:00'],
          'Vickrey says efficient charges reflect the marginal social cost of a trip, its effect on others. That car keeps one extra car in the queue from 7:10 to 10:00, or 2.83 vehicle-hours of delay, though its own delay was only 5 minutes.']],
      xj: [['ある市が、朝8時から9時まで都心に車で入るのに10ドルとり、その直前と直後は0にした。ヴィックリー「効率のよい混雑課金の原則」によると、どんな副作用が起こりそう？', '8時の直前と9時の直後に小さなラッシュができる。課金がなめらかに変わらず、とびはねるから',
          ['一日じゅう交通が消える', 'だれも家を出る時間を変えない', 'バスが歩くよりおそくなる'],
          'ヴィックリーは、課金は時間とともになめらかに変えるべきだと書く。とびはねると「値上げの直前や値下げの直後に、小さなピークができやすい」。12人に10分ずつずらしてもらうほうが、1人に2時間ずらしてもらうよりやさしい。'],
        ['ヴィックリーの例：朝7時10分に車が混む地点を通る。そこの列は10時まで続く。この車自身は5分待っただけ。それでも課金を高くすべきなのはなぜ？', 'ラッシュの残りのあいだ列に車を1台ふやし、ほかの人に合わせて約3台時間のおくれをあたえるから',
          ['5分待ったから', '早く出る人は罰を受けるべきだから', '10時からあとは道がただだから'],
          'ヴィックリーは、効率のよい課金は、移動の限界の社会的費用、つまりほかの人への影響を映すべきだと言う。その車は7時10分から10時まで列に1台多くいさせ、2.83台時間のおくれを生む。自分のおくれは5分だけでも。']],
      f: { tm: 'Example: "I usually go to the gym at 6:30 p.m., when the bus is packed and takes 25 minutes. This week I went at 8:30 p.m.: the bus took 15 minutes and I had a seat. I saved about 20 minutes a round trip, but I ate dinner later. My trip was flexible; my mother’s trip to work is not. A price at the busy time would move trips like mine first and leave room for trips like hers, which is exactly what congestion pricing is meant to do."',
        tmj: '例：「ふだんは夕方6時半にジムへ行く。バスはぎゅうぎゅうで25分かかる。今週は夜8時半に行った。バスは15分で、すわれた。1往復で約20分うかせたが、夕ごはんはおそくなった。私の移動はずらせるが、母の通勤はずらせない。混む時間に値段がつけば、まず私のような移動が動き、母のような移動のために場所があく。混雑課金がねらうのはまさにこれ。」',
        refs: ['W. Vickrey (1963), Pricing in Urban and Suburban Transport, American Economic Review 53(2)', 'J. Eliasson (2008), Lessons from the Stockholm congestion charging trial, Transport Policy 15(6)', 'Transport for London (2008), Central London Congestion Charging: Impacts Monitoring, Sixth Annual Report'] },
      ...RD(src('W. Vickrey (1992), "Principles of Efficient Congestion Pricing", as posted by the Victoria Transport Policy Institute', 'W・ヴィックリー「効率のよい混雑課金の原則」（1992年、ビクトリア交通政策研究所の掲載）', 'https://www.vtpi.org/vickrey.htm', 25,
          'List Vickrey’s principles. Explain in your own words why charges should vary smoothly over time, and why a car’s charge should depend on the delay it causes to others, not on its own delay.',
          'ヴィックリーの原則を書き出す。課金が時間となめらかに変わるべき理由と、車の課金が自分のおくれでなくほかの人にあたえるおくれで決まるべき理由を、自分のことばで説明する。'),
        src('Transport for London (2008), Central London Congestion Charging: Impacts Monitoring, Sixth Annual Report, Overview', 'ロンドン交通局「ロンドン中心部の混雑課金：影響の調べ 第6年次報告」（2008年）の概要', TFL, 20,
          'Note the four aims of the charge, the daily charge in 2003 and 2005, and how much traffic entering the western extension fell in 2007. Which results matched TfL’s expectations, and which did not?',
          '課金の4つのねらい、2003年と2005年の1日の課金、2007年に西の拡大区域に入る交通がどれだけへったかをメモする。交通局の見こみに合った結果はどれ？ 合わなかったのは？'),
        tb('ec', '3.5', 'Demand, Supply, and Efficiency', '3-5-demand-supply-and-efficiency', 14,
          'Read about consumer surplus, producer surplus and deadweight loss. Explain why a free but crowded road is not "efficient" in this sense.',
          '消費者余剰・生産者余剰・死荷重を読む。ただで混んだ道が、この意味で「効率的」でない理由を説明する。'),
        tb('ec', '5.3', 'Elasticity and Pricing', '5-3-elasticity-and-pricing', 27,
          'Read how elasticity decides who changes behavior when a price rises. Which trips have elastic demand for rush-hour road space, and which do not?',
          '値段が上がったとき、だれが行動を変えるかを弾力性が決めることを読む。ラッシュ時の道への需要が弾力的な移動はどれ？ そうでない移動は？')),
      px: [['Which city first charged cars to enter its center at peak times, and when?', 'Singapore, in 1975.', '1975.'],
        ['By about how much did traffic across Stockholm’s charging boundary fall during the 2006 trial?', 'About 20 percent.', 'One fifth.'],
        ['What did Transport for London report for traffic entering the western extension zone in 2007?', 'It was down by 14 percent, within TfL’s expected range of 13 to 17 percent.', '14.'],
        ['Why does Vickrey say a charge should be based on the delay a car causes to others?', 'Because that is the true cost of the trip to everyone else; charging by a driver’s own delay would give the wrong incentives.', 'Marginal social cost.'],
        ['Give two ways a city can make a congestion charge fairer.', 'Spend the money on buses and trains so that people have real alternatives, and give discounts to groups such as people living in the zone (London gave residents a 90 percent discount).', 'Revenue and discounts.'],
        ['Write a short paragraph on why public opinion about a congestion charge often changes after it starts.', 'Example: "Before, people imagine the cost and doubt the benefit. Afterwards they see shorter queues and faster buses every day, so the benefit becomes real, as in Stockholm."', 'Seeing results.']],
      pxj: [['ラッシュ時に中心部へ入る車に、最初にお金をとった都市は？ いつ？', 'シンガポール。1975年。', '1975。'],
        ['2006年のためしの間、ストックホルムの課金の境をこえる交通はおよそどれだけへった？', '約20％。', '5分の1。'],
        ['ロンドン交通局は、2007年に西の拡大区域に入る交通をどう報告した？', '14％へった。交通局の見こみの13〜17％の範囲。', '14。'],
        ['ヴィックリーが、課金を車がほかの人にあたえるおくれで決めるべきだと言うのはなぜ？', 'それがその移動のほかの人へのほんとうのコストだから。自分のおくれで課金すると、まちがった動機をあたえる。', '限界の社会的費用。'],
        ['混雑課金をより公平にする方法を2つ。', '集めたお金をバスや電車に使い、本当の代わりを用意する。区域に住む人などに割引をする（ロンドンは住民に90％割引）。', 'お金の使い道と割引。'],
        ['混雑課金への世論が、始めたあとでよく変わるのはなぜか、短い段落で書く。', '例：「始める前は、人はコストを思いうかべ、効き目をうたがう。始めたあとは、短い渋滞と速いバスを毎日見るので、効き目が本物になる。ストックホルムのように。」', '結果を見る。']]
    },
    las230u6: {
      w: ['Shoup collected studies of congested downtown areas and found that on average about 30 percent of the cars in traffic were cruising for parking. Cheap curb spaces fill up, so drivers circle the block.',
        null,
        'Since 1962, most people who register a car in Japan must prove that they have an off-street place to keep it, and overnight parking on public streets is largely forbidden. Car owners, not the street, carry the cost.',
        'Most cars are driven only an hour or so a day, so they spend about 95 percent of their lives parked and need a space at both ends of every trip.',
        'Each required space takes land or a costly garage, which raises the cost of every home built and spreads buildings apart. Households pay for the parking even if they own no car.'],
      wj: ['シャウプは混んだ都心の調査を集め、走っている車の平均約30％が駐車場所をさがしてまわっていることを見つけた。安い道ばたの駐車場所はすぐうまるので、車は同じ所をまわる。',
        null,
        '日本では1962年から、車を登録するほとんどの人が、道路の外に車をおく場所があることを示さなければならず、公道に夜とめることもほぼ禁止。コストは道ではなく、車の持ち主がはらう。',
        'たいていの車は1日に1時間ほどしか走らないので、一生の約95％はとまっていて、どの移動の両はしにも場所がいる。',
        '決められた1台分ごとに土地か高い車庫がいるので、建てる家のコストが上がり、建物どうしがはなれる。車をもたない家族も、駐車場の分をはらう。'],
      r: {
        1: ['A downtown block has 20 free curb spaces that are always full, and drivers circle the block looking for one. Which change follows Donald Shoup’s advice?', 'Price the spaces so that one or two stay free, and spend the money on that street',
          ['Keep parking free and add a sign asking drivers to be patient', 'Ban parking on the block forever', 'Require nearby shops to build more garages'],
          'Shoup argues that the right price keeps about one or two spaces free on each block, so drivers stop circling. Spending the money on the street itself, such as sidewalks and trees, wins support from the people who live and shop there.']
      },
      rj: {
        1: ['都心の一区画に、ただの道ばたの駐車場所が20あり、いつも満車。車は場所をさがして区画をまわっている。ドナルド・シャウプの助言にそった変え方は？', '1〜2台分があくように値段をつけ、そのお金をその通りに使う',
          ['ただのままにして、「お待ちください」の看板を足す', 'その区画の駐車を永久に禁止する', '近くの店に、もっと車庫を建てさせる'],
          'シャウプは、正しい値段は区画ごとに1〜2台分があく値段で、そうすれば車はまわらなくなると言う。お金を歩道や木などその通りに使えば、そこに住み、買い物をする人の支持も得られる。']
      },
      x: [['According to Litman’s report on parking requirements and housing affordability, what happens when a city eliminates minimum parking requirements?', 'Parking is still built, but in amounts based on demand, and it is often rented separately from homes',
          ['All parking disappears from the city', 'Developers must build twice as much parking', 'Owning a car becomes illegal'],
          'Litman writes that "eliminating parking minimums does not eliminate parking supply; it simply allows developers to provide parking based on market demands". It tends to lead to unbundling, so households pay only for the spaces they need.'],
        ['An apartment building includes the cost of a parking space in every household’s rent, though a third of the households have no car. Which reform does Litman recommend, and why?', 'Unbundle parking: rent spaces separately, so that households without cars stop paying for them',
          ['Make every household buy a car', 'Raise everyone’s rent to build more spaces', 'Ban cars from the building'],
          'When parking is rented separately from building space, households pay only for the spaces they use. Litman estimates that parking reforms can cut the cost of basic, lower-priced housing by 10 to 20 percent.']],
      xj: [['駐車の義務づけと住まいの値段についてのリットマンの報告によると、市が駐車場の最低の数の決まりをなくすと、どうなる？', '駐車場はやはり作られるが、需要に合った数になり、家とは別に貸されることが多くなる',
          ['市から駐車場がすべて消える', '開発する人は2倍の駐車場を作らなければならない', '車をもつことが違法になる'],
          'リットマンは「最低の数の決まりをなくしても、駐車場がなくなるわけではない。市場の需要に合わせて作れるようになるだけだ」と書く。駐車場を別にする方向に進み、家族は必要な分だけはらう。'],
        ['あるマンションでは、どの家族の家賃にも駐車場1台分の費用が入っているが、3分の1の家族は車をもっていない。リットマンがすすめる改革は？ その理由は？', '駐車場を別にする。場所を別に貸せば、車のない家族はその分をはらわなくてすむ',
          ['すべての家族に車を買わせる', 'みんなの家賃を上げて、駐車場をふやす', '建物から車をしめ出す'],
          '駐車場を建物と別に貸すと、家族は使う分だけはらう。リットマンは、駐車の改革で、安めの基本的な住まいのコストを10〜20％下げられると見る。']],
      f: { tm: 'Example: "On a 20-meter-wide street near my home: two car lanes of about 3.5 m and one parking lane of 2.5 m, so 9.5 m for cars; sidewalks of 3 m on each side and a 1.5 m bike lane, so 7.5 m for people; 3 m of trees and poles. About half of the street moves or stores cars. In ten minutes I counted 40 people walking and 25 cars, so each person had much less space than each car."',
        tmj: '例：「家の近くの幅20メートルの通り：車の車線が約3.5mを2本と、駐車の列が2.5mで、車に9.5m。両側の歩道が3mずつと自転車道1.5mで、人に7.5m。木や柱に3m。通りの約半分が、車を走らせるか、おくためにある。10分で歩く人を40人、車を25台数えたので、一人あたりの広さは車1台よりずっとせまかった。」',
        refs: ['D. Shoup (2005), The High Cost of Free Parking', 'D. Shoup, ed. (2018), Parking and the City', 'T. Litman, Parking Requirement Impacts on Housing Affordability (Victoria Transport Policy Institute)'] },
      ...RD(src('T. Litman, "Parking Requirement Impacts on Housing Affordability: The Costs of Residential Parking Mandates and Benefits of Reforms" (Victoria Transport Policy Institute)', 'T・リットマン「駐車の義務づけが住まいの値段にあたえる影響：住宅の駐車の義務のコストと改革の利点」（ビクトリア交通政策研究所）', 'https://www.vtpi.org/park-hou.pdf', 73,
          'Note how much a parking space costs to provide, what share of rent it can add, and what "unbundling" means. Then find the report’s list of reforms and choose the one you would try first in your city, with a reason.',
          '駐車場1台分を用意するコスト、家賃のどれだけをしめうるか、「別にする（アンバンドル）」の意味をメモする。次に報告の改革のリストから、自分の町でまずためすものを1つ選び、理由を書く。'),
        tb('ec', '5.4', 'Elasticity in Areas Other Than Price', '5-4-elasticity-in-areas-other-than-price', 14,
          'Read about income elasticity and cross-price elasticity. If parking near home costs more, how might the demand for owning a car and for public transit change?',
          '所得の弾力性と交差の弾力性を読む。家の近くの駐車が高くなると、車をもつことと公共交通への需要はどう変わりそう？'),
        qp('ec', 5, 'pr', 'Work the problems in writing, then check them with the formulas in chapter 5.', '章末の計算問題を書いてとき、第5章の式で確かめる。')),
      px: [['What share of its life does a typical car spend parked?', 'About 95 percent.', 'Almost all.'],
        ['In the studies Shoup collected, about what share of downtown traffic was cruising for parking?', 'About 30 percent on average.', 'Almost a third.'],
        ['What is the "right price" for curb parking in Shoup’s view?', 'The lowest price that keeps about one or two spaces free on each block.', 'One or two free.'],
        ['What does Japan’s 1962 law require of most people who register a car?', 'Proof of an off-street place to keep it.', 'Proof of a space.'],
        ['What is unbundled parking?', 'Parking rented or sold separately from the home, so households pay only for the spaces they use.', 'Separate.'],
        ['Your town requires two parking spaces for every new apartment. Write two sentences on who pays for this rule.', 'Example: "Every renter pays through higher rent, even those without a car. Fewer homes fit on each lot, so housing becomes scarcer and more expensive."', 'Rent and land.']],
      pxj: [['ふつうの車は、一生のどれだけをとまってすごす？', '約95％。', 'ほとんど全部。'],
        ['シャウプが集めた調査では、都心の交通のおよそどれだけが駐車場所をさがしてまわっていた？', '平均約30％。', 'ほぼ3分の1。'],
        ['シャウプの考える道ばたの駐車の「正しい値段」とは？', '区画ごとに1〜2台分があく、いちばん低い値段。', '1〜2台あく。'],
        ['日本の1962年の法律は、車を登録するほとんどの人に何をもとめる？', '道路の外に車をおく場所があることを示すこと。', '場所の証明。'],
        ['駐車場を「別にする（アンバンドル）」とは？', '駐車場を家と別に貸したり売ったりして、家族が使う分だけはらうようにすること。', '別々。'],
        ['自分の町では、新しい住戸ごとに駐車場2台分が義務。この決まりの費用をだれがはらうか、2文で書く。', '例：「車のない人もふくめ、借りる人みんなが高い家賃ではらう。一つの土地に建てられる家がへるので、住まいが少なく高くなる。」', '家賃と土地。']]
    },
    las230u7: {
      w: ['Cities are usually warmer than the land around them, and the difference is largest on calm, clear nights, when heat stored in asphalt and concrete leaks out.',
        null,
        'Trees shade surfaces and cool the air by evaporation, and light-colored roofs reflect sunlight instead of absorbing it. Parking lots and black roofs absorb more heat.',
        'Asphalt and concrete are dark and dense, so they absorb a lot of sunlight and store it. After dark they release that heat slowly, keeping city air warm through the night.',
        'In the 2003 European heat wave tens of thousands died, many of them elderly people alone in hot city apartments, who could not cool down and had no one checking on them.'],
      wj: ['都市はふつうまわりの土地より暖かく、その差は、風のない晴れた夜にいちばん大きい。アスファルトやコンクリートにためた熱が出てくるから。',
        null,
        '木は日かげを作り、水を蒸発させて空気を冷やす。明るい色の屋根は日光を吸わずにはね返す。駐車場や黒い屋根はもっと熱を吸う。',
        'アスファルトやコンクリートは色がこく、つまっているので、日光をたくさん吸ってたくわえる。暗くなるとその熱をゆっくり出すので、都市の空気は夜じゅう暖かい。',
        '2003年のヨーロッパの熱波では何万人もがなくなり、その多くは暑い都市のアパートにひとりで住むお年寄りだった。体を冷やせず、見に来る人もいなかった。'],
      r: {
        1: ['A city’s weather station warmed about 3 degrees in a century, while less urban stations nearby warmed about 1.5. If the less urban warming shows the regional climate trend, about how much of the city’s warming came from the city itself?', 'About 1.5 degrees',
          ['About 3 degrees', 'About 4.5 degrees', 'None of it'],
          'Subtract the regional trend from the city’s total: 3 − 1.5 = 1.5 degrees. This is the reasoning behind comparing Tokyo with less urban stations: part of the warming is global climate change, and part is the city itself.']
      },
      rj: {
        1: ['ある都市の気象台は100年で約3度暖かくなり、近くの都市化の少ない観測所は約1.5度。都市化の少ない所の上がり方を地域の気候の傾向とみなすと、都市の上がり方のうち、都市そのものによる分はおよそ何度？', '約1.5度',
          ['約3度', '約4.5度', '0度'],
          '都市の全体から地域の傾向を引く。3−1.5＝1.5度。東京を都市化の少ない観測所とくらべるのも、この考え。上がった分の一部は地球の気候の変化、一部は都市そのもの。']
      },
      x: [['In The Climate of London (1833), Luke Howard compared thermometers in the city and in the country over many years. What did he conclude?', 'London was warmer than the country, on average by about 1.6 °F, because of an artificial warmth from its structure, crowded population and fires',
          ['London was colder than the country because of its smoke', 'There was no difference between city and country', 'London was warmer only because it lay farther south'],
          'Howard found London "always warmer than the country", by an average of 1.579 °F in his series, and wrote that city temperature "partakes too much of an artificial warmth, induced by its structure, by a crowded population, and the consumption of great quantities of fuel in fires". It is one of the first descriptions of an urban heat island.'],
        ['The EPA’s page on heat islands says that electricity demand for air conditioning rises by about 1 to 9 percent for each 2 °F increase in temperature. Why can this make a heat island worse?', 'More air conditioning pushes more waste heat outdoors and burns more fuel, warming the city further',
          ['Air conditioners cool the outdoor air as well', 'Electricity use has no link to outdoor heat', 'Higher demand always lowers electricity prices'],
          'Air conditioners move heat from inside to outside, and the power behind them adds emissions, so a hotter city uses more cooling, which adds more heat: a loop. Trees and light roofs break the loop because they cool without using energy.']],
      xj: [['ルーク・ハワードは『ロンドンの気候』（1833年）で、都市と田舎の温度計を何年もくらべた。結論は？', 'ロンドンは田舎より平均約1.6°F（カ氏）暖かい。建物のつくり・混みあった人口・火による「人工の暖かさ」のため',
          ['ロンドンはけむりのせいで田舎より寒い', '都市と田舎に差はない', 'ロンドンが暖かいのは南にあるからだけ'],
          'ハワードは、ロンドンが「いつも田舎より暖かい」こと、その平均の差が1.579°F であることを見つけ、都市の温度は「建物のつくり、混みあった人口、火で大量の燃料を使うことによる人工の暖かさをふくみすぎている」と書いた。ヒートアイランドのいちばん早い記録の一つ。'],
        ['米国環境保護庁のヒートアイランドのページには、気温が2°F上がるごとに冷房の電気の需要が約1〜9％ふえるとある。これでヒートアイランドがひどくなりうるのはなぜ？', '冷房がふえると、外に出す熱がふえ、燃料も多く使うので、都市がさらに暖まるから',
          ['冷房は外の空気も冷やすから', '電気の使用は外の暑さと関係がないから', '需要がふえると電気代はいつも下がるから'],
          '冷房は熱を中から外へ移し、そのための発電は排出もふやす。暑い都市ほど冷房を使い、それがさらに熱を足す。ぐるぐる回り。木や明るい屋根は、エネルギーを使わずに冷やすので、この回りを断ち切る。']],
      f: { tm: 'Example: "At 2 p.m. in August I stood for five minutes on the asphalt of a parking lot, then five minutes under a big zelkova tree 20 meters away. The asphalt felt hot through my shoes and the air seemed to shimmer; under the tree the air felt clearly cooler and there was a little breeze. My phone’s weather app gave one number for the whole area, so it could not show this difference. With a thermometer I would measure both spots at noon and again at 10 p.m., when the asphalt gives back its heat."',
        tmj: '例：「8月の午後2時、駐車場のアスファルトの上に5分立ち、次に20メートルはなれた大きなケヤキの下に5分立った。アスファルトはくつの上からも熱く、空気がゆらいで見えた。木の下ははっきりすずしく、少し風があった。スマホの天気アプリはこのあたり全体で一つの数字なので、この差は見えない。温度計があれば、正午と、アスファルトが熱を返す夜10時に、両方の場所ではかりたい。」',
        refs: ['L. Howard (1833), The Climate of London, 2nd ed., vol. 1', 'T. Oke (1982), The energetic basis of the urban heat island, Quarterly Journal of the Royal Meteorological Society 108(455)', 'E. Klinenberg (2002), Heat Wave: A Social Autopsy of Disaster in Chicago'] },
      ...RD(src('L. Howard (1833), The Climate of London, 2nd ed., vol. 1, the Introduction’s section on temperature', 'L・ハワード『ロンドンの気候』（1833年の第2版）第1巻、序の温度の所', 'https://archive.org/details/b29350529_0001', 42,
          'Find where Howard compares London with the country year by year, and his sentence about an "artificial warmth". Which three causes does he give, and which of them still apply to cities today?',
          'ハワードがロンドンと田舎を年ごとにくらべる所と、「人工の暖かさ」の文をさがす。あげている3つの原因は？ そのうち今の都市にも当てはまるのはどれ？'),
        src('U.S. Environmental Protection Agency, "What Are Heat Islands?"', '米国環境保護庁「ヒートアイランドとは」', 'https://www.epa.gov/heatislands/what-are-heat-islands', 13,
          'Note how much warmer US urban areas are than outlying areas by day and by night, why, and the effects on energy, health and water. Which effect matters most in your city?',
          'アメリカの都市が、まわりより昼と夜にどれだけ暖かいか、その理由、エネルギー・健康・水への影響をメモする。自分の町でいちばん大事な影響はどれ？'),
        tb('ph', '14.2', 'Temperature Change and Heat Capacity', '14-2-temperature-change-and-heat-capacity', 19,
          'Read about specific heat. Why do water and wet soil warm more slowly than asphalt and stone under the same sun?',
          '比熱を読む。同じ日ざしの下で、水やしめった土がアスファルトや石よりゆっくり暖まるのはなぜ？'),
        tb('ph', '14.7', 'Radiation', '14-7-radiation', 21,
          'Read how dark and light surfaces absorb and emit radiation. Use it to explain why a white roof stays cooler than a black one in the sun.',
          '暗い面と明るい面が、放射をどう吸い、どう出すかを読む。それを使って、日なたで白い屋根が黒い屋根よりすずしい理由を説明する。')),
      px: [['What is the urban heat island, and when is it strongest?', 'Cities being warmer than the land around them; it is strongest on calm, clear nights.', 'Night.'],
        ['Name four causes of the urban heat island.', 'Dark surfaces that store heat, buildings that trap heat and block wind, waste heat from engines and air conditioners, and too few trees and too little soil to cool by evaporation.', 'Surfaces, buildings, waste heat, plants.'],
        ['According to the EPA, how much warmer are US urban areas than outlying areas, by day and by night?', 'About 1–7 °F by day and about 2–5 °F by night.', 'Two ranges.'],
        ['What did Howard mean by an "artificial warmth"?', 'Heat produced by the city itself, through its structure, its crowded population and the fuel burned in fires, not by the climate.', 'Made by the city.'],
        ['Why does a white roof stay cooler than a black roof in the sun?', 'It reflects more sunlight and absorbs less, so less energy turns into heat.', 'Reflect.'],
        ['Your city has money to cool one hot neighborhood. Write two sentences choosing where and how.', 'Example: "Choose the poorest area with the fewest trees, where many elderly people live alone. Plant street trees and help owners paint roofs white, because these cool right away and need no electricity."', 'Who is most at risk?']],
      pxj: [['ヒートアイランドとは？ いちばん強いのはいつ？', '都市がまわりの土地より暖かいこと。風のない晴れた夜にいちばん強い。', '夜。'],
        ['ヒートアイランドの原因を4つあげる。', '熱をためる暗い面、熱をとじこめ風をさえぎる建物、エンジンや冷房の出す熱、蒸発で冷やす木と土が少ないこと。', '面・建物・出す熱・植物。'],
        ['環境保護庁によると、アメリカの都市はまわりより昼と夜にどれだけ暖かい？', '昼は約1〜7°F、夜は約2〜5°F。', '二つのはば。'],
        ['ハワードの言う「人工の暖かさ」とは？', '気候ではなく、都市そのもの（建物のつくり・混みあった人口・火で燃やす燃料）が生む熱。', '都市が作る。'],
        ['日なたで白い屋根が黒い屋根よりすずしいのはなぜ？', '日光を多くはね返して少なく吸うので、熱にかわるエネルギーが少ないから。', 'はね返す。'],
        ['市に、暑い地域を一つ冷やすお金がある。どこを、どう冷やすか2文で書く。', '例：「木がいちばん少なく、ひとりで住むお年寄りの多い、いちばん貧しい地域を選ぶ。電気がいらずすぐ効くので、街路樹を植え、屋根を白くぬるのを助ける。」', 'いちばん危ないのはだれ？']]
    },
    las230u8: {
      w: ['Bus rapid transit gives buses their own lanes, stations where people pay before boarding and fast, level boarding, so buses can move people almost like a subway at a fraction of the cost.',
        'In July 2004 Seoul added median bus lanes on major roads, reorganized routes into color-coded trunk and local lines, and introduced a transit card with free or cheap transfers between buses and subways.',
        'Both cities succeeded by giving buses their own space and planning the network as a whole: lanes, stations, routes, fares and transfers together, not one line at a time.',
        'Subways cost a great deal and can take decades to build. Curitiba could build bus lanes and stations quickly and cheaply and still move many people fast.',
        null],
      wj: ['バス高速輸送（BRT）は、バスに専用の車線、乗る前にはらう駅、速くて段差のない乗り降りをあたえる。だからバスが、地下鉄に近い運び方を、ずっと安くできる。',
        'ソウルは2004年7月、大きな道の中央にバス車線を作り、路線を色分けした幹線と支線に組みなおし、バスと地下鉄の乗りかえがただか安くなる交通カードを入れた。',
        '二つの都市は、バスに専用の場所をあたえ、網全体を設計して成功した。車線・駅・路線・運賃・乗りかえをまとめて考え、1本ずつではなかった。',
        '地下鉄はとても高く、作るのに何十年もかかることがある。クリチバは、バスの車線と駅を速く安く作り、それでもたくさんの人を速く運べた。',
        null],
      r: {
        4: ['A city pays its bus companies by the number of passengers they carry, so buses race each other to the same busy stops and skip quiet areas. Which reform, like Seoul’s in 2004, best fixes this?', 'Pay companies for providing good, reliable service on planned routes',
          ['Let even more companies compete on the same streets', 'Pay drivers a bonus for each passenger they grab', 'Remove bus stops from the busy streets'],
          'When income depends on grabbing passengers, buses compete dangerously and neglect quiet routes. Seoul changed how companies were paid, so that they earned money by providing good service rather than by competing for passengers on the same streets.']
      },
      rj: {
        4: ['ある市はバス会社に、運んだ客の数でお金をはらう。バスは同じ混んだ停留所へきそって走り、すいた地域をとばす。2004年のソウルのような、これをいちばんよく直す改革は？', '計画した路線でよい、たよれるサービスをしたことに、会社へお金をはらう',
          ['同じ通りできそう会社をもっとふやす', '客をとった運転手にボーナスをはらう', '混んだ通りから停留所をなくす'],
          '収入が客の取りあいで決まると、バスは危なくきそい、すいた路線をほうっておく。ソウルは会社へのはらい方を変え、同じ通りで客をきそうのでなく、よいサービスでお金を得るようにした。']
      },
      x: [['The BRT Planning Guide describes informal minibus drivers whose income depends directly on how many passengers they pick up, a "battle for the cent". Which behavior does it say follows?', 'Racing, cutting off rivals, stopping anywhere to grab customers and waiting until full before leaving',
          ['Keeping strictly to a timetable', 'Leaving every stop on time even when empty', 'Driving slowly to save fuel'],
          'The guide says drivers have an incentive to drive as fast as possible, cut off other vehicles, stop at random places and wait at the start of the route until the vehicle fills. The service becomes dangerous and unpredictable, which is why BRT projects change how operators are paid.'],
        ['Buses on a route are scheduled every 6 minutes, so a passenger who arrives at random should wait about 3 minutes. Passengers actually wait 4.5 minutes on average. In Transport for London’s measure, what is the excess waiting time?', '1.5 minutes',
          ['4.5 minutes', '6 minutes', '3 minutes'],
          'TfL defines excess waiting time as the extra time passengers wait at stops above what they would wait if the service ran exactly as scheduled: 4.5 − 3 = 1.5 minutes. It measures reliability the way passengers feel it.']],
      xj: [['『BRT 計画の手引き』は、乗せた客の数で収入が直接決まる非公式のミニバスの運転手を書き、それを「1セントの取りあい」とよぶ。そこから何が起こると言う？', 'スピードを出し、ほかの車の前に割りこみ、どこでもとまって客をとり、満員になるまで出発しない',
          ['時刻表をきちんと守る', 'からでも、どの停留所も時間どおりに出る', '燃料をへらすためゆっくり走る'],
          '手引きは、運転手にはできるだけ速く走り、ほかの車に割りこみ、好きな所でとまり、路線の始まりで満員まで待つ動機があると言う。サービスは危なく、予想できなくなる。だから BRT の計画では、事業者へのはらい方を変える。'],
        ['ある路線のバスは6分おきの予定なので、ばらばらに来る客はおよそ3分待つはず。実際の待ち時間は平均4.5分。ロンドン交通局のはかり方で、「よぶんな待ち時間」は？', '1.5分',
          ['4.5分', '6分', '3分'],
          '交通局は、よぶんな待ち時間を「予定どおりに走っていれば待つ時間より、停留所で多く待つ時間」と定める。4.5−3＝1.5分。乗る人が感じるとおりに、たよれるかどうかをはかる。']],
      f: { tm: 'Example: "I rode route 7 for 30 minutes and noted each delay. The bus lost about 4 minutes at two traffic lights, 3 minutes at one stop where 15 people tapped their cards one by one at the front door, and 2 minutes stuck behind cars turning right. In its own lane it moved fast. Fixes in BRT terms: signal priority at the two lights, boarding at all doors with card readers at the stop, and extending the bus lane past the turning cars."',
        tmj: '例：「7番のバスに30分乗り、おくれをメモした。二つの信号で約4分、15人が前のドアで一人ずつカードをかざした停留所で3分、右折する車のうしろで2分。専用の車線では速かった。BRT の考えでの直し方：二つの信号でバスを優先、停留所にカードの読み取り機をおいてすべてのドアから乗る、右折の車の先までバス車線をのばす。」',
        refs: ['ITDP (2024), The BRT Standard', 'L. Wright and W. Hook, eds. (2007), Bus Rapid Transit Planning Guide, 3rd ed.', 'R. Cervero (1998), The Transit Metropolis'] },
      ...RD(src('Transport for London (2008), Central London Congestion Charging: Impacts Monitoring, Sixth Annual Report, chapter 5, sections 5.1–5.7 (bus passengers, speeds and reliability)', 'ロンドン交通局「混雑課金：影響の調べ 第6年次報告」（2008年）第5章5.1〜5.7節（バスの客・速さ・たよれるか）', TFL, 27,
          'Note how bus passengers, bus speeds and "excess waiting time" changed. Bus speeds fell even though traffic fell: what reasons does the report give, and what does that teach about reading before-and-after numbers?',
          'バスの客・バスの速さ・「よぶんな待ち時間」がどう変わったかメモする。交通がへったのにバスはおそくなった。報告はどんな理由をあげている？ それは、前と後の数字の読み方について何を教える？'),
        src('ITDP, "BRT Frequently Asked Questions" (The BRT Standard)', 'ITDP「BRT についてよくある質問」（BRT 基準）', 'https://www.itdp.org/library/standards-and-guides/the-bus-rapid-transit-standard/brt-frequently-asked-questions/', 40,
          'Write down the five "BRT Basics" and how each one saves time. Then use them to score a bus line you know, from 0 to 5.',
          '5つの「BRT の基本」と、それぞれがどう時間を節約するかを書き出す。次に、それを使って自分の知っているバス路線に0〜5点をつける。'),
        src('ITDP, The Online BRT Planning Guide, chapter 16 "Informal Transit Transition to BRT", opening sections', 'ITDP『オンライン BRT 計画の手引き』第16章「非公式の交通から BRT へ」のはじめの節', 'https://brtguide.itdp.org/branch/master/guide/informal-transit-transition-to-brt/', 10,
          'List the benefits and problems of informal minibus services and explain the "battle for the cent". How did Seoul’s 2004 change in paying bus companies address a similar problem?',
          '非公式のミニバスの利点と問題を書き出し、「1セントの取りあい」を説明する。2004年にソウルがバス会社へのはらい方を変えたことは、似た問題にどう答えた？'),
        tb('po', '1.2', 'Public Policy, Public Interest, and Power', '1-2-public-policy-public-interest-and-power', 19,
          'Read how public policy is made and who holds power over it. Why did Seoul’s bus reform cause anger in its first weeks, and what helped it survive?',
          '公共の政策がどう作られ、だれがそれに力をもつかを読む。ソウルのバス改革がはじめの何週間か怒りをよんだのはなぜ？ 何が改革を生きのこらせた？')),
      px: [['What are the five "BRT Basics" in the BRT Standard?', 'Dedicated right-of-way, busway alignment, off-board fare collection, intersection treatments and platform-level boarding.', 'Five.'],
        ['Why does paying before boarding speed up buses?', 'People do not queue at the driver to pay, so they board quickly through all doors and the bus spends less time at each stop.', 'Time at stops.'],
        ['What is "excess waiting time"?', 'The extra time passengers wait above what they would wait if buses ran exactly to schedule.', 'Reliability.'],
        ['Name two problems of informal minibus services described in the BRT Planning Guide.', 'For example: too many vehicles on main roads at peak and too few off-peak or in quiet areas; no timetable; competing at the curb; drivers without insurance or licenses (any two).', 'Too many, too few.'],
        ['Which four changes did Seoul make in July 2004?', 'Median bus lanes, color-coded trunk and local routes, a transit card with free or cheap transfers, and paying companies for good service.', 'Lanes, routes, card, pay.'],
        ['A growing city has money for 10 km of subway or 60 km of BRT. Write a short paragraph choosing one.', 'Example: "BRT, if the city can give buses their own lanes. It can serve six times the length now and be upgraded later, while the subway would take a decade. But a very busy central corridor may still need a subway one day."', 'Cost and time.']],
      pxj: [['BRT 基準の5つの「BRT の基本」は？', '専用の車線、車線をおく位置、乗る前の運賃の支はらい、交差点での工夫、段差のない乗り降り。', '5つ。'],
        ['乗る前にはらうと、バスが速くなるのはなぜ？', '運転手の前にならんではらわないので、すべてのドアから速く乗れ、停留所にいる時間が短くなるから。', '停留所の時間。'],
        ['「よぶんな待ち時間」とは？', 'バスが予定どおりに走っていれば待つ時間より、客が多く待つ時間。', 'たよれるか。'],
        ['『BRT 計画の手引き』にある、非公式のミニバスの問題を2つあげる。', 'たとえば：ラッシュの大通りに車が多すぎ、それ以外の時間やすいた地域に少なすぎる。時刻表がない。道ばたで客をきそう。保険や免許のない運転手（どれか2つ）。', '多すぎ・少なすぎ。'],
        ['ソウルが2004年7月に行った4つの変化は？', '道の中央のバス車線、色分けした幹線と支線、乗りかえがただか安い交通カード、よいサービスに会社へはらうこと。', '車線・路線・カード・はらい方。'],
        ['育っている都市に、地下鉄10kmか BRT 60km のお金がある。どちらかを選ぶ短い段落を書く。', '例：「バスに専用の車線をあたえられるなら BRT。今すぐ6倍の長さを走らせ、あとで良くできる。地下鉄は10年かかる。ただし、とても混む中心の道には、いつか地下鉄がいるかもしれない。」', 'お金と時間。']]
    },
    las230u9: {
      w: ['Pruitt-Igoe’s 33 eleven-story buildings were completed in the mid-1950s. Within about fifteen years they were half empty, broken and dangerous, and demolition began in 1972.',
        'Today about two thirds of Korean homes are apartments, which is why the French geographer Valérie Gelézeau called Korea a "Republic of Apartments".',
        'The building shapes were similar; what differed was who lived there, who paid for upkeep and how the places were run. Korean complexes had middle-class owners, good management and services nearby, and Pruitt-Igoe had none of these.',
        'Le Corbusier imagined replacing crowded old streets with tall towers standing in open parks, with light, air and green space between them. Many postwar public housing projects copied this model.',
        null],
      wj: ['プルーイット・アイゴーの11階建て33棟は、1950年代の半ばにできた。15年ほどで半分があき、こわれて危なくなり、1972年に取りこわしが始まった。',
        '今、韓国の住まいの約3分の2がアパート（マンション）。だからフランスの地理学者ヴァレリー・ジェレゾーは、韓国を「アパート共和国」とよんだ。',
        '建物の形は似ていた。ちがったのは、だれが住み、だれが手入れのお金をはらい、どう運営したか。韓国の団地には中流の持ち主・よい管理・近くのサービスがあり、プルーイット・アイゴーにはどれもなかった。',
        'ル・コルビュジエは、混んだ古い通りを、ひらけた公園に立つ高い塔に置きかえることを考えた。塔のあいだには光・空気・緑がある。戦後の多くの公営住宅がこの形をまねた。',
        null],
      r: {
        4: ['A city plans new high-rise public housing. Based on the contrast between Pruitt-Igoe and Korean apartment complexes, which plan is most likely to succeed?', 'Mix incomes, fund maintenance and management, and include shops, schools and safe grounds',
          ['House only the poorest families and spend little on upkeep', 'Make the towers taller than Pruitt-Igoe', 'Build far from jobs to keep the land cheap'],
          'Pruitt-Igoe housed only the poorest residents as jobs left, with too little money for upkeep. Korean complexes worked because of middle-class owners, good management, maintenance and nearby services. The plan copies what worked, not the height.']
      },
      rj: {
        4: ['ある市が、新しい高層の公営住宅を計画している。プルーイット・アイゴーと韓国の団地のちがいから、いちばんうまくいきそうな計画は？', 'いろいろな収入の人をまぜ、手入れと管理のお金を用意し、店・学校・安全な敷地をつける',
          ['いちばん貧しい家族だけを住ませ、手入れにはほとんどお金をかけない', 'プルーイット・アイゴーより塔を高くする', '土地を安くするため、仕事から遠い所に建てる'],
          'プルーイット・アイゴーは、仕事が去るなかで最も貧しい人だけを住ませ、手入れのお金が足りなかった。韓国の団地は、中流の持ち主・よい管理・手入れ・近くのサービスでうまくいった。まねるのはうまくいった点で、高さではない。']
      },
      x: [['In The Battle with the Slum (1902), Riis visits tenements built on the "improved plan of 1879, with air shafts and all that", which had already decayed. What does he blame?', 'The lessee made few repairs and cared only about collecting the rent',
          ['The air shafts let in too much light', 'The buildings stood too far from the city', 'The tenants had too much space'],
          'Riis writes that the buildings "had made a fair start" but "the promise had not been kept": the lessee "had not taken the trouble to make many or recent repairs", and for the agent it was "simply a question of the rent". A better plan alone did not save them; upkeep and management mattered, as at Pruitt-Igoe.'],
        ['Near the end of chapter IV, Riis writes that reformers are "at last in a fair way to make the slum unprofitable". Why does he think that is the key?', 'The slum lasts as long as it pays its owners; when laws and public opinion make it unprofitable, it will go',
          ['Slum dwellers will then buy their own houses', 'Profit from housing is always wrong', 'The city will then own every tenement'],
          'Riis says that making the slum unprofitable "is the only way to make it go". It is an economic argument: rules about light, air and crowding change which buildings pay, so builders stop putting up double-deckers.']],
      xj: [['リースは『スラムとのたたかい』（1902年）で、「1879年の改良した設計、空気の通り道つき」で建てたのに、もういたんだ長屋をたずねる。何のせいだと言う？', '借りて貸していた人がほとんど修理せず、家賃をとることしか考えなかった',
          ['空気の通り道から光が入りすぎた', '建物が町から遠すぎた', '住む人の場所が広すぎた'],
          'リースは、建物は「よいスタートを切った」が「約束は守られなかった」と書く。借り主は「修理をほとんどしなかった」し、管理人にとっては「ただ家賃の問題」だった。よい設計だけでは守れず、手入れと管理が大事だった。プルーイット・アイゴーと同じ。'],
        ['第4章の終わりで、リースは改革する人たちが「ついにスラムをもうからなくする道にある」と書く。それがなぜかぎだと考えた？', 'スラムは持ち主にもうけがあるかぎり続く。法律と世論でもうからなくなれば、なくなる',
          ['そうすればスラムの住人が自分の家を買えるから', '住まいでもうけることはいつも悪いから', 'そうすれば市がすべての長屋をもつから'],
          'リースは、スラムをもうからなくすることが「なくす唯一の道」だと言う。お金の議論：光・空気・混みぐあいの決まりが、どんな建物がもうかるかを変えるので、建てる人は二重の長屋を建てなくなる。']],
      f: { tm: 'Example: "My building has 120 households. A management office hired by the owners’ association employs two cleaners and a guard, paid from a monthly maintenance fee that every household pays. There is also a long-term repair fund for the roof and the elevators. Nobody would clean the stairs or fix the elevator for free, so the fee and the office are what keep the building working. Pruitt-Igoe failed partly because rents from only the poorest families could not pay for this kind of care."',
        tmj: '例：「私の住む建物は120世帯。持ち主の組合がやとう管理事務所が、そうじの人2人と警備の人1人をおき、すべての世帯がはらう毎月の管理費でまかなう。屋根やエレベーターのための長期の修繕の積み立てもある。階段のそうじもエレベーターの修理も、ただではだれもしない。だから管理費と事務所が建物を動かしている。プルーイット・アイゴーが失敗したのは、いちばん貧しい家族の家賃だけでは、こうした手入れをまかなえなかったことも理由。」',
        refs: [RIISR + ', chs. IV and XI', 'V. Gelézeau (2007), Apateu gonghwaguk [Republic of Apartments]', 'K. Bristol (1991), The Pruitt-Igoe Myth, Journal of Architectural Education 44(3)'] },
      ...RD(src('J. A. Riis (1902), The Battle with the Slum, chapter IV "The Blight of the Double-Decker"', 'J・A・リース『スラムとのたたかい』（1902年）第4章「二重の長屋の害」', RIIS, 68,
          'Note how Riis describes the double-decker tenement, the crowding figures he gives, and the tenements built on the "improved plan of 1879". What did better design fail to fix, and why? Read his remarks about immigrant groups as views of his time.',
          'リースが二重の長屋をどう書くか、あげる混みぐあいの数字、「1879年の改良した設計」の長屋をメモする。よい設計で直らなかったのは何で、なぜ？ 移民についての言い方は、その時代の見方として読む。'),
        src('J. A. Riis (1902), The Battle with the Slum, chapter XI "Letting in the Light"', 'J・A・リース『スラムとのたたかい』（1902年）第11章「光を入れる」', RIIS, 71,
          'Follow the story of Mulberry Bend Park, the Small Parks law and the playgrounds of the Gilder law. Why does Riis call every park, playground and bath-house "a nail in the coffin of the slum"? Who might have lost their homes when the old houses were torn down?',
          'マルベリー・ベンド公園、小公園法、ギルダー法の遊び場の話を追う。リースが、公園・遊び場・浴場のどれもが「スラムのひつぎの釘」だと言うのはなぜ？ 古い家が取りこわされたとき、家を失ったのはだれだろう？'),
        lt('11.04', 'City Life, sections "Urban Renewal" and "Capital Flight"', 6, 'Read how urban renewal cleared neighborhoods and how money and jobs left central cities. How do these two parts help explain what happened to Pruitt-Igoe?', '都市の再開発が近所をどう取りこわし、お金と仕事がどう都心から去ったかを読む。この二つは、プルーイット・アイゴーに起きたことをどう説明する？')),
      px: [['What did Le Corbusier’s "Radiant City" imagine?', 'Tall towers standing in open parks, replacing crowded old streets.', 'Towers in parks.'],
        ['How many buildings did Pruitt-Igoe have, and when did demolition begin?', '33 eleven-story buildings; demolition began in 1972.', '33, 1972.'],
        ['About what share of Korean homes are apartments?', 'About two thirds.', 'Republic of Apartments.'],
        ['Name three differences between Pruitt-Igoe and successful Korean complexes.', 'Who lived there (only the poorest, or middle-class owners), money for upkeep and management (too little, or enough), and services nearby (few, or shops, schools and safe grounds).', 'People, money, services.'],
        ['What was the double-decker tenement Riis attacked, and why was it a problem?', 'A tall tenement on a narrow 25-foot lot, with many families on each floor and only a narrow air shaft for light; it packed people in at extreme densities.', 'Twenty-five-foot lot.'],
        ['Write two sentences: does the Pruitt-Igoe story prove that high-rise housing fails?', 'Example: "No. Korean towers of a similar shape succeeded, so the failure came mostly from who lived there, how upkeep was funded and how the place was run."', 'Compare cases.']],
      pxj: [['ル・コルビュジエの「輝く都市」は何を思いえがいた？', '混んだ古い通りに代わって、ひらけた公園に立つ高い塔。', '公園の中の塔。'],
        ['プルーイット・アイゴーは何棟あった？ 取りこわしはいつ始まった？', '11階建てが33棟。1972年に取りこわしが始まった。', '33、1972。'],
        ['韓国の住まいの、およそどれだけがアパート？', '約3分の2。', 'アパート共和国。'],
        ['プルーイット・アイゴーと、うまくいった韓国の団地のちがいを3つ。', 'だれが住んだか（最も貧しい人だけか、中流の持ち主か）、手入れと管理のお金（足りないか、足りるか）、近くのサービス（少ないか、店・学校・安全な敷地があるか）。', '人・お金・サービス。'],
        ['リースがせめた二重の長屋とは？ 何が問題だった？', 'はば25フィートのせまい土地に建つ高い長屋で、各階にいくつもの家族が住み、光は細い空気の通り道からだけ。人をものすごい密度でつめこんだ。', '25フィートの土地。'],
        ['2文で書く：プルーイット・アイゴーの話は、高層の住まいが失敗するという証拠になる？', '例：「ならない。似た形の韓国の塔はうまくいったので、失敗の原因はおもに、だれが住み、手入れのお金をどう用意し、どう運営したかにあった。」', '例をくらべる。']]
    },
    las230u10: {
      w: ['Jobs bring people to the city, but if new homes are not built fast enough, more people compete for the same homes and bid up rents faster than wages rise.',
        'Japan sets its zoning categories nationally, and they mostly limit how much nuisance a building may cause rather than banning apartments. Neighbors have fewer ways to block projects that follow the rules.',
        'When a city lets homes be built where people want to live, supply can grow with demand, so prices stay closer to the cost of building rather than rising with scarcity.',
        null,
        'Fewer new households means less pressure on housing. Japan’s slowly shrinking population is one reason Tokyo rents stayed steady, along with building a lot and rebuilding houses often.'],
      wj: ['仕事が人を都市によぶが、新しい家が十分速く建たないと、多くの人が同じ家をとりあい、家賃が賃金より速く上がる。',
        '日本は用途地域の種類を国で決め、それはおもに建物が出してよい迷惑の大きさを制限するもので、マンションを禁止するものではない。決まりを守る計画を、近所の人が止める方法は少ない。',
        '人が住みたい所に家を建てられれば、供給が需要に合わせてふえるので、値段は少なさで上がるのではなく、建てるコストに近いままになる。',
        null,
        '新しい世帯が少なければ、住まいへの圧力は小さい。日本の人口がゆっくりへっていることも、東京の家賃が落ちついていた理由の一つ。たくさん建てること、家をよく建てかえることとならんで。'],
      r: {
        3: ['Suppose jobs pour into a city where most land near work allows only detached houses and neighbors can easily block apartment buildings. What will most likely happen to rents?', 'They will rise faster than wages, because new homes cannot keep up with the people arriving',
          ['They will fall, because new jobs lower rents', 'They will stay the same, because zoning does not affect how many homes are built', 'They will fall, because detached houses are cheap to rent'],
          'Demand rises with the jobs, but the rules hold supply back. People then bid up the price of the homes that exist, so rents outrun wages, the pattern the lecture describes in many successful cities of North America and Europe.']
      },
      rj: {
        3: ['ある都市に仕事がどんどんふえるが、職場の近くの土地のほとんどは一戸建てしか建てられず、近所の人がマンションを簡単に止められるとする。家賃はどうなりそう？', '賃金より速く上がる。新しい家が、来る人に追いつかないから',
          ['下がる。新しい仕事は家賃を下げるから', '変わらない。用途の決まりは建つ家の数に関係ないから', '下がる。一戸建ては安く借りられるから'],
          '仕事とともに需要はふえるが、決まりが供給をおさえる。すると人は今ある家の値段をせり上げ、家賃が賃金を追いこす。北アメリカやヨーロッパのうまくいっている都市の多くで、この講が書いた形。']
      },
      x: [['According to the brochure "Introduction of Urban Land Use Planning System in Japan" from Japan’s Ministry of Land, Infrastructure, Transport and Tourism, how are the regulations of the land use zones applied?', 'Uniformly nationwide, though a municipality can strengthen or relax them in a special land use district',
          ['Each neighborhood writes its own rules from scratch', 'There are no rules about how buildings are used', 'Only Tokyo has land use zones'],
          'The brochure says that "regulations under Land Use Zone are applied uniformly nationwide", while in a Special Land Use District a municipal bylaw can strengthen or relax them. National, rule-based zoning gives local residents fewer ways to block buildings that follow the rules.'],
        ['In The Housing Question (1872), how does Engels define the "housing shortage" that the newspapers of his day talked about?', 'The sharp worsening of workers’ housing caused by a sudden rush of people to the big towns, with huge rent increases and overcrowding',
          ['The fact that workers had always lived in bad housing', 'A lack of building materials after a war', 'Too many empty homes in the countryside'],
          'Engels writes that bad housing is not new; what is meant by the shortage is "the peculiar intensification" of bad conditions from "the sudden rush of population to the big towns; a colossal increase in rents". He describes the same symptom as today’s economists, but argues that only ending capitalism will cure it.']],
      xj: [['日本の国土交通省の冊子「日本の都市の土地利用計画制度」によると、用途地域の決まりはどう当てはめられる？', '全国で同じに当てはめられる。ただし特別用途地区では、市町村が強めたりゆるめたりできる',
          ['それぞれの近所が、一から自分の決まりを作る', '建物の使い方には決まりがない', '用途地域があるのは東京だけ'],
          '冊子は「用途地域の決まりは全国で同じに当てはめられる」と書き、特別用途地区では市町村の条例で強めたりゆるめたりできるとする。国の、決まりにもとづく用途の制度では、決まりを守る建物を近所の人が止める方法が少ない。'],
        ['エンゲルスは『住宅問題』（1872年）で、当時の新聞が話題にした「住宅不足」をどう定める？', '人が急に大きな町へおしよせたことで、働く人の住まいが急に悪くなったこと。家賃の大きな値上がりと、ひどい混みあい',
          ['働く人がいつも悪い住まいに住んできたこと', '戦争のあとの建築の材料の不足', '田舎に空き家が多すぎること'],
          'エンゲルスは、悪い住まいは新しくないと書く。住宅不足とは「大きな町への人口の急なおしよせ、家賃のものすごい値上がり」による悪い状態の「とくべつな強まり」のこと。今の経済学者と同じ症状を書くが、なおすには資本主義をおわらせるしかないと主張する。']],
      f: { tm: 'Example: "I looked up official index numbers for my city, with 2020 = 100. Rent for small apartments rose to about 125 in five years, while the average wage index rose to about 112. Rent grew about twice as fast as wages, so a renter on an average wage now spends a larger share of income on housing. Building permits fell in the same years, which fits the supply-and-demand explanation, but interest rates also changed, so I cannot be sure what caused what."',
        tmj: '例：「自分の市の公式の指数（2020年＝100）を調べた。小さな部屋の家賃は5年で約125に、平均の賃金は約112になった。家賃は賃金の約2倍の速さで上がったので、平均の賃金で借りる人は、収入のより大きな割合を住まいに使っている。同じ年に建築の許可はへった。需要と供給の説明に合うが、金利も変わったので、何が何の原因かは言いきれない。」',
        refs: ['E. Glaeser and J. Gyourko (2018), The Economic Implications of Housing Supply, Journal of Economic Perspectives 32(1)', 'Ministry of Land, Infrastructure, Transport and Tourism, Introduction of Urban Land Use Planning System in Japan', 'F. Engels (1872), The Housing Question'] },
      ...RD(src('Ministry of Land, Infrastructure, Transport and Tourism (Japan), "Introduction of Urban Land Use Planning System in Japan" (English brochure)', '国土交通省「日本の都市の土地利用計画制度の紹介」（英語の冊子）', 'https://www.mlit.go.jp/common/001050453.pdf', 13,
          'Note the two kinds of area (urbanization promotion and urbanization control), the land use zones (twelve in this brochure; a thirteenth, for rural residential areas, was added in 2018) and what the zones limit. Who decides the zones, and what can a municipality change?',
          '2つの区域（市街化区域と市街化調整区域）、用途地域（この冊子では12。2018年に田園住居地域が足されて13）、地域が何を制限するかをメモする。用途地域はだれが決め、市町村は何を変えられる？'),
        src('J. A. Riis (1902), The Battle with the Slum, chapter VI "The Mills Houses"', 'J・A・リース『スラムとのたたかい』（1902年）第6章「ミルズ・ハウス」', RIIS, 31,
          'Note what a lodger got for twenty cents a night, how many rooms the two houses had, and what return they paid their owner. Why did Riis think that decent housing that pays would do more than charity?',
          '一晩20セントで泊まる人が何を得たか、二つの建物の部屋の数、持ち主にどれだけの利益をもたらしたかをメモする。リースは、もうかるまともな住まいが、慈善よりも大きな働きをすると考えた。なぜ？'),
        src('F. Engels (1872), The Housing Question, Part One "How Proudhon Solves the Housing Question"', 'F・エンゲルス『住宅問題』（1872年）第1部「プルードンは住宅問題をどう解決するか」', ENG + 'ch01.htm', 73,
          'Find Engels’ definition of the housing shortage and his view of the proposal that workers should own their homes. Where does he agree with today’s supply-and-demand explanation of high rents, and where does he disagree?',
          'エンゲルスの住宅不足の定めと、働く人が家をもつべきだという案への考えをさがす。高い家賃の今の需要と供給の説明と、どこが同じで、どこがちがう？'),
        tb('ec', '3.3', 'Changes in Equilibrium Price and Quantity: The Four-Step Process', '3-3-changes-in-equilibrium-price-and-quantity-the-four-step-process', 19,
          'Use the four-step process for a city where jobs grow but housing supply cannot. Draw the graph and say what happens to rent and to the number of homes.',
          '仕事がふえるのに住まいの供給がふえない都市で、4つの手順を使う。グラフをかき、家賃と家の数がどうなるか言う。')),
      px: [['Why do rents often rise faster than wages in successful cities?', 'Jobs attract people, but homes are not built fast enough, so people bid up the price of the homes that exist.', 'Supply and demand.'],
        ['In 2014, how many homes did greater Tokyo start building, and how did that compare with California?', 'More than 140,000, more than the whole state of California.', 'More than a state.'],
        ['What do Japan’s land use zones mainly limit?', 'How much nuisance a building may cause, along with its volume and height, rather than banning apartments.', 'Nuisance.'],
        ['Name two factors besides zoning that help keep Tokyo rents steady.', 'Japan’s slowly shrinking population and the habit of rebuilding houses often.', 'Two.'],
        ['What did a lodger at a Mills House get, according to Riis?', 'A small, clean room with a bed for twenty cents a night, baths, reading and smoking rooms, a library and cheap meals.', 'Twenty cents.'],
        ['Rents in your city are rising fast. Write two sentences proposing one policy that adds supply and one that protects tenants.', 'Example: "Allow apartments near subway stations where only houses are now permitted. Limit rent increases for existing tenants at renewal for a few years while the new homes are built."', 'Build and protect.']],
      pxj: [['うまくいっている都市で、家賃がよく賃金より速く上がるのはなぜ？', '仕事が人をよぶが、家が十分速く建たないので、人が今ある家の値段をせり上げるから。', '需要と供給。'],
        ['2014年、東京圏は何戸の家を建てはじめた？ カリフォルニアとくらべると？', '14万戸より多く、カリフォルニア州全体より多い。', '州より多い。'],
        ['日本の用途地域がおもに制限するのは？', 'マンションを禁止することではなく、建物が出してよい迷惑の大きさと、大きさや高さ。', '迷惑。'],
        ['用途の決まりのほかに、東京の家賃を落ちつかせている理由を2つ。', '日本の人口がゆっくりへっていることと、家をよく建てかえること。', '2つ。'],
        ['リースによると、ミルズ・ハウスに泊まる人は何を得た？', '一晩20セントで、ベッドのある小さく清潔な部屋、ふろ、読書室とたばこの部屋、図書室、安い食事。', '20セント。'],
        ['自分の町の家賃が速く上がっている。供給をふやす政策と、借りる人を守る政策を1つずつ、2文で書く。', '例：「今は一戸建てしか建てられない地下鉄の駅の近くに、マンションをみとめる。新しい家が建つまでの数年、今の借り手の更新時の値上げを制限する。」', '建てる・守る。']]
    },
    las230u11: {
      w: ['In 1964 Ruth Glass described how middle-class newcomers moved into working-class districts of London, renovated houses and pushed up rents until many original residents left. She named the process gentrification.',
        'In 2015 Seoul’s Seongdong district passed Korea’s first local ordinance aimed at gentrification, encouraging agreements between landlords and tenants to limit rent increases.',
        null,
        'Small cafés and shops made streets like Gyeongnidan-gil famous. Then visitors and rents rose, and the very owners who had created the attraction often could not afford to stay.',
        'Building more homes overall eases the pressure on rents, and protecting leases keeps existing renters and shops from sudden eviction. Together they spread the gains without stopping investment.'],
      wj: ['1964年、ルース・グラスは、中流の人がロンドンの働く人の地区に入り、家を直し、家賃をおし上げ、もとの住人の多くが出ていくようすを書き、それをジェントリフィケーションと名づけた。',
        '2015年、ソウルの城東区は、ジェントリフィケーションに向けた韓国で最初の地方の条例を作り、家主と借り手が家賃の値上げをおさえる約束をするようすすめた。',
        null,
        '小さなカフェや店が、キョンニダンギルのような通りを有名にした。そのあと客と家賃がふえ、魅力を作った店の持ち主そのものが、いられなくなることが多かった。',
        '全体として家をもっと建てれば家賃への圧力がへり、借りる権利を守れば今の借り手と店が急に追い出されない。二つをあわせれば、投資を止めずに得を分けられる。'],
      r: {
        2: ['A news story says, "Gentrification always forces poor residents out." Based on the research in this lecture, which response is most accurate?', 'It depends: some studies found little extra moving, while others found real displacement where rents were not protected',
          ['It is true everywhere, without exception', 'It never happens; nobody is ever displaced', 'Only homeowners are ever forced out'],
          'Some New York studies found that poor households in gentrifying areas were no more likely to move than poor households elsewhere, while other studies found real displacement, especially where rents were not protected. The evidence is mixed, so "always" goes too far.']
      },
      rj: {
        2: ['ある記事が「ジェントリフィケーションはいつも貧しい住人を追い出す」と書く。この講の研究から、いちばん正確な答えは？', '場合による。よぶんな引っこしはあまりないという研究もあれば、家賃が守られていない所で本当の追い出しを見つけた研究もある',
          ['例外なく、どこでも正しい', 'けっして起きない。追い出される人はいない', '追い出されるのは家の持ち主だけ'],
          'ニューヨークのある研究では、ジェントリフィケーションの進む地域の貧しい世帯は、ほかの地域の貧しい世帯より引っこしやすくはなかった。べつの研究は、とくに家賃が守られていない所で本当の追い出しを見つけた。証拠はまちまちなので、「いつも」は言いすぎ。']
      },
      x: [['In The Housing Question, Engels describes the practice he calls "Haussmann": cutting through working-class quarters for health, beauty, business premises or traffic. What result does he say follows?', 'The bad alleys disappear but appear again immediately somewhere else, often in the immediate neighborhood',
          ['The poor move into the new boulevards', 'The housing problem is solved for good', 'Rents fall everywhere in the city'],
          'Engels writes that the slums "appear again immediately somewhere else and often in the immediate neighborhood", because "the same economic necessity which produced them in the first place, produces them in the next place also". Clearing a place does not house the people who lived there.'],
        ['In chapter XII of The Battle with the Slum, what happens to the tenants of Cat Alley when the alley is sold for the Elm Street widening?', 'They are "scattered to the four winds", and only one old man refuses to leave',
          ['They all move into new homes on Elm Street', 'They buy the alley together', 'The widening is cancelled and they stay'],
          'Riis writes that the alley "was sold", that "thirty dollars was all it brought", and that "the old tenants moved away, and were scattered to the four winds". A street improvement broke up a community, the kind of loss that later studies of displacement try to count.']],
      xj: [['エンゲルスは『住宅問題』で、「オスマン」とよぶやり方を書く。健康・美しさ・会社の建物・交通のために、働く人の地区を切りひらくこと。その結果、何が起こると言う？', 'ひどい路地は消えるが、すぐにどこかほかの所、しばしばすぐとなりにまたあらわれる',
          ['貧しい人が新しい大通りに住む', '住宅の問題が永久に解決する', '町じゅうで家賃が下がる'],
          'エンゲルスは、スラムは「すぐにどこかほかの所に、しばしばすぐとなりに、またあらわれる」と書く。「最初にそれを生んだのと同じお金の必要が、次の場所でもそれを生む」から。場所をきれいにしても、そこに住んでいた人の住まいにはならない。'],
        ['『スラムとのたたかい』第12章で、エルム通りを広げるためにキャット・アレーが売られると、住人はどうなる？', '「四方八方にちりぢり」になり、出ていくのをこばんだのは年をとった男ひとりだけ',
          ['みなエルム通りの新しい家に移る', 'みんなで路地を買いとる', '道を広げる計画がやめになり、のこる'],
          'リースは、路地は「売られ」、「たった30ドルにしかならず」、「もとの住人は出ていき、四方八方にちりぢりになった」と書く。道の改良が一つの地域のつながりをこわした。のちの追い出しの研究が数えようとするのは、こういう失われ方。']],
      f: { tm: 'Example: "A small bookshop near my old school closed after twenty years. The owner told regular customers that the new lease nearly doubled the rent after cafés opened on the street. The space now holds a chain coffee shop. The street became busier and felt safer at night, which helped some residents, but the shop that first drew people there could not stay. A rule limiting rent increases at renewal, or help to buy its space, might have kept it."',
        tmj: '例：「前に通った学校の近くの小さな本屋が、20年でしまった。店主は常連に、通りにカフェができたあと、新しい契約で家賃がほぼ2倍になったと話した。今はチェーンのコーヒー店。通りはにぎやかになり、夜も安全に感じられ、助かった住人もいる。でも、最初に人をよんだ店はいられなかった。更新のときの値上げを制限する決まりや、店の場所を買う手助けがあれば、のこれたかもしれない。」',
        refs: ['R. Glass (1964), Introduction, in London: Aspects of Change', 'L. Freeman and F. Braconi (2004), Gentrification and Displacement: New York City in the 1990s, Journal of the American Planning Association 70(1)', 'F. Engels (1872), The Housing Question, Part Two, section III'] },
      ...RD(src('F. Engels (1872), The Housing Question, Part Two "How the Bourgeoisie Solves the Housing Question", section III', 'F・エンゲルス『住宅問題』（1872年）第2部「ブルジョワジーは住宅問題をどう解決するか」第3節', ENG + 'ch02.htm', 13,
          'Find Engels’ definition of "Haussmann" and the result he says follows. Think of a redevelopment you know: did the old residents move nearby, move far away, or stay?',
          'エンゲルスの「オスマン」の定めと、その結果をさがす。自分の知っている再開発を一つ思いうかべる。もとの住人は近くに移った？ 遠くに移った？ のこった？'),
        src('J. A. Riis (1902), The Battle with the Slum, chapter XII "The Passing of Cat Alley"', 'J・A・リース『スラムとのたたかい』（1902年）第12章「キャット・アレーが消える」', RIIS, 51,
          'Note what Riis valued in the alley’s people and what happened when the alley was sold for the street widening. What did the city gain, and what was lost that no statistics recorded?',
          'リースが路地の人たちの何を大事に思ったか、道を広げるために路地が売られて何が起きたかをメモする。町が得たものは？ どの統計にものらずに失われたものは？'),
        lt('11.04', 'City Life, sections "Gentrification" to "Displacement"', 10, 'Compare the "organic model" and the "rent gap theory" of gentrification. Which better explains the Seoul side streets in the lecture, and why?', 'ジェントリフィケーションの「自然な変化のモデル」と「家賃のすきまの理論」をくらべる。講のソウルの裏通りをよく説明するのはどちら？ なぜ？')),
      px: [['Who coined the word "gentrification", and when?', 'The British sociologist Ruth Glass, in 1964.', '1964.'],
        ['What is the "rent gap" theory of gentrification?', 'Gentrification happens when the rent a place could earn after reinvestment is far above what it earns now, so investors buy and upgrade it.', 'Could earn vs earns.'],
        ['Name two gains and two losses that gentrification can bring.', 'Gains: investment, safer streets, new services, rising values for long-time owners. Losses: renters and small shops priced out, broken community ties.', 'Both sides.'],
        ['What did Seongdong district’s 2015 ordinance encourage?', 'Agreements between landlords and tenants to limit rent increases.', 'Agreements.'],
        ['What does Engels mean by "Haussmann"?', 'Cutting through working-class quarters, especially central ones, for health, beauty, business premises or traffic, which only moves the slums elsewhere.', 'Breaches.'],
        ['Write a short paragraph on one policy your city could use to keep long-time shops on a trendy street.', 'Example: "Protect commercial leases for ten years with limited rent increases, and help long-time shops buy their spaces with low-interest loans."', 'Lease or ownership.']],
      pxj: [['「ジェントリフィケーション」ということばを作ったのはだれ？ いつ？', 'イギリスの社会学者ルース・グラス。1964年。', '1964。'],
        ['ジェントリフィケーションの「家賃のすきまの理論」とは？', 'お金をかけ直したあとに得られる家賃が、今の家賃よりずっと高いとき、投資する人が買って直すので起こる、という考え。', '得られる家賃と今の家賃。'],
        ['ジェントリフィケーションの得を2つ、損を2つ。', '得：投資、安全な通り、新しいサービス、長く住む持ち主の資産の上昇。損：借り手と小さな店が家賃で追い出される、地域のつながりがこわれる。', '両面。'],
        ['城東区の2015年の条例は何をすすめた？', '家主と借り手が、家賃の値上げをおさえる約束をすること。', '約束。'],
        ['エンゲルスの言う「オスマン」とは？', '健康・美しさ・会社の建物・交通のために、とくに中心の働く人の地区を切りひらくこと。スラムをほかへ移すだけ。', '切りひらく。'],
        ['にぎやかになった通りの古い店をのこすために、自分の市ができる政策を一つ、短い段落で書く。', '例：「店の借りる権利を10年守り、値上げを制限する。長く続く店が自分の場所を買えるよう、低い金利で貸す。」', '借りる権利か、持つか。']]
    },
    las230u12: {
      w: ['UN-Habitat counts more than a billion people living in slums or informal settlements, places with weak housing, crowding, poor water and sanitation, or no secure right to the land.',
        null,
        'In 1971 tens of thousands of squatters were moved to an unprepared site outside Seoul without jobs or services, and residents rose in protest. Moving people away from work and services left them worse off.',
        'People come for the city’s jobs, and slums offer the cheapest housing within reach of those jobs. For many migrants it is a first step up, not a final destination.',
        'People in slums depend on nearby work, customers and neighbors. Upgrading with water, sewers, paths and secure land rights improves life without destroying those links.'],
      wj: ['国連ハビタットは、スラムや非正規の居住地に住む人を10億人以上と数える。弱い家、混みあい、悪い水と衛生、土地への確かな権利がない所。',
        null,
        '1971年、何万人もの無許可の住人が、仕事もサービスもない、準備のできていないソウルの外の土地に移され、住人は立ち上がって抗議した。仕事とサービスからはなされて、暮らしは悪くなった。',
        '人は都市の仕事をもとめて来て、スラムはその仕事にとどくいちばん安い住まいになる。多くの移ってきた人にとって、そこは終点ではなく、上へのはじめの一歩。',
        'スラムの人は、近くの仕事・客・近所の人にたよって暮らす。水・下水・道・確かな土地の権利を足して改良すれば、そのつながりをこわさずに暮らしをよくできる。'],
      r: {
        1: ['A city official says, "A slum is just a place of poverty; it produces nothing." Which fact about Dharavi best challenges this?', 'It is a busy economy of leather work, pottery, garment making and recycling, worth by some estimates hundreds of millions of dollars a year',
          ['It covers about 2 square kilometers', 'It is located in Mumbai, India', 'Many people there are crowded into small rooms'],
          'The claim is that slums produce nothing, so the best counter-evidence is what Dharavi produces. Its size, location and crowding are true, but they do not answer the claim.']
      },
      rj: {
        1: ['ある市の役人が「スラムはただの貧しさの場所で、何も生み出さない」と言う。ダラヴィについてのどの事実が、これにいちばん反論できる？', '革・焼き物・服づくり・リサイクルのにぎやかな経済があり、ある見積もりでは年に何億ドルにもなる',
          ['広さが約2平方キロメートル', 'インドのムンバイにある', '多くの人が小さな部屋に混みあって住む'],
          '主張は「スラムは何も生まない」なので、いちばんの反証はダラヴィが生むもの。広さ・場所・混みあいは正しいが、主張への答えにはならない。']
      },
      x: [['According to the opening pages of UN-Habitat’s The Challenge of Slums (2003), about how many people lived in slums in 2001, and what share of the world’s urban population was that?', 'About 924 million, about 32 percent',
          ['About 92 million, about 3 percent', 'About 2 billion, about 70 percent', 'About 500 million, about 10 percent'],
          'The report estimated 924 million slum dwellers in 2001, about 32 percent of the world’s urban population and 43 percent of the urban population of developing regions. Today UN-Habitat counts more than a billion.'],
        ['A newspaper writes that slums are always places of high crime. What does The Challenge of Slums say?', 'High crime is commonly believed but not universal: slums with strong social control often have low crime rates',
          ['Every slum has more crime than every rich district', 'Slums have no crime at all', 'Crime in slums cannot be measured'],
          'The report says slums are "commonly believed to be places with a high incidence of crime, although this is not universally true since slums with strong social control systems will often have low crime rates". It also calls slums "the first stopping point for immigrants".']],
      xj: [['国連ハビタット『スラムという課題』（2003年）のはじめの所によると、2001年にスラムに住んでいた人はおよそ何人で、世界の都市人口のどれだけ？', '約9億2400万人、約32％',
          ['約9200万人、約3％', '約20億人、約70％', '約5億人、約10％'],
          '報告は、2001年のスラムの住人を9億2400万人、世界の都市人口の約32％、途上の地域の都市人口の43％と見つもった。今、国連ハビタットは10億人以上と数える。'],
        ['ある新聞が、スラムはいつも犯罪の多い場所だと書く。『スラムという課題』は何と言っている？', '犯罪が多いとよく思われているが、どこでもそうではない。社会のまとまりが強いスラムは、犯罪が少ないことが多い',
          ['どのスラムも、どの豊かな地区より犯罪が多い', 'スラムには犯罪がまったくない', 'スラムの犯罪ははかれない'],
          '報告は、スラムは「犯罪の多い場所だとよく思われているが、どこでもそうではない。社会のまとまりの強いスラムは、犯罪が少ないことが多い」と書く。スラムを「移ってきた人の最初の立ちよる場所」ともよぶ。']],
      f: { tm: 'Example: "I asked an older neighbor about the hillside near the station where her family rented a room in the 1960s. It was a daldongne of small houses built by migrants, with shared water taps and no sewers. In the 1980s it was cleared for apartment complexes. Some owners received new apartments, but most renters, like her family, could not afford them and moved to cheaper areas farther out. The new buildings are better, but her old neighbors were scattered."',
        tmj: '例：「近所のお年寄りに、1960年代に家族で部屋を借りていた駅の近くの山の斜面のことを聞いた。移ってきた人が建てた小さな家のタルトンネで、水道は共同、下水はなかった。1980年代にアパート団地のために取りこわされた。新しい部屋をもらえた持ち主もいたが、その家族のような借り手のほとんどは買えず、遠くの安い地域に移った。新しい建物はよいが、昔の近所の人はちりぢりになった。」',
        refs: ['UN-Habitat (2003), The Challenge of Slums: Global Report on Human Settlements 2003', 'M. Davis (2006), Planet of Slums', RIISR + ', ch. I'] },
      ...RD(src('UN-Habitat (2003), The Challenge of Slums: Global Report on Human Settlements 2003, foreword and introduction', '国連ハビタット『スラムという課題：世界人間居住報告2003』のまえがきと序', 'https://unhabitat.org/sites/default/files/download-manager-files/The%20Challenge%20of%20Slums%20-%20Global%20Report%20on%20Human%20Settlements%202003.pdf', 32,
          'Note the 2001 estimate of slum dwellers, the negative and the positive sides of slums the report lists, and what it says about crime. Which positive side surprised you, and why?',
          '2001年のスラムの住人の見つもり、報告があげるスラムの悪い面とよい面、犯罪について言うことをメモする。おどろいたよい面はどれ？ なぜ？'),
        src('J. A. Riis (1902), The Battle with the Slum, chapter I "Battling against Heavy Odds"', 'J・A・リース『スラムとのたたかい』（1902年）第1章「不利な中でのたたかい」', RIIS, 43,
          'Note the death rates Riis gives, the tenement laws he describes and how owners fought them. Compare his view of the slum with UN-Habitat’s a century later: what does each see that the other misses?',
          'リースのあげる死亡率、書いている長屋の法律、持ち主がそれにどうさからったかをメモする。100年後の国連ハビタットの見方とくらべる。それぞれが見ていて、相手が見ていないものは？'),
        tb('ec', '15.1', 'Drawing the Poverty Line', '15-1-drawing-the-poverty-line', 8,
          'Read how poverty lines are drawn. Why can a slum dweller with a regular job still be counted as poor, and what does the line leave out?',
          '貧困線がどう引かれるかを読む。決まった仕事のあるスラムの住人が、それでも貧しいと数えられるのはなぜ？ 線にふくまれないものは？'),
        tb('ec', '15.2', 'The Poverty Trap', '15-2-the-poverty-trap', 9,
          'Read how benefit rules can trap people in poverty. How might moving people far from their work create a similar trap?',
          '手当の決まりが人を貧しさにとじこめうることを読む。人を仕事から遠くへ移すと、似たわなができるのはなぜ？'),
        qp('ec', 15, 'ct', 'Answer one question in a short paragraph.', '問いを1つえらび、短い段落で答える。', 5),
        lt('11.04', 'City Life, sections "Homelessness" to "Landscapes of Homelessness"', 9, 'Read about homelessness and "Housing First". Why does Housing First begin with a stable home rather than asking people to solve other problems first?', 'ホームレスと「ハウジング・ファースト」を読む。ハウジング・ファーストが、ほかの問題を先にかたづけさせるのでなく、安定した住まいから始めるのはなぜ？')),
      px: [['What makes a place a slum or informal settlement in UN-Habitat’s terms? Name three features.', 'Weak or unsafe housing, overcrowding, poor water and sanitation, and no secure right to the land (any three).', 'Housing, crowding, water, tenure.'],
        ['About how many people lived in slums in 2001, according to The Challenge of Slums?', 'About 924 million, about 32 percent of the world’s urban population.', '924.'],
        ['What happened in the 1971 Gwangju Grand Complex incident?', 'Tens of thousands of Seoul squatters were moved to an unprepared site without jobs or services, and residents rose in protest; the area later grew into Seongnam.', '1971.'],
        ['Name two positive sides of slums that the UN-Habitat report lists.', 'They are the first stopping point and affordable housing for migrants, and they keep the city running with workers and informal businesses; they can also produce new culture.', 'First stop.'],
        ['What is "Housing First"?', 'An approach that gives homeless people a stable home first, then offers other help, instead of requiring them to solve other problems before they get housing.', 'Home first.'],
        ['A city must decide what to do with a riverside settlement of 5,000 people near the central market. Write two sentences for upgrading in place.', 'Example: "Most residents work at the market, so moving them far away would cut their income. Adding water, sewers, paths and secure land rights would improve health and safety while keeping their jobs and neighbors."', 'Jobs and networks.']],
      pxj: [['国連ハビタットの言うスラム・非正規の居住地の特徴を3つ。', '弱い・危ない家、混みあい、悪い水と衛生、土地への確かな権利がない（どれか3つ）。', '家・混みあい・水・権利。'],
        ['『スラムという課題』によると、2001年にスラムに住んでいた人はおよそ何人？', '約9億2400万人。世界の都市人口の約32％。', '924。'],
        ['1971年の広州大団地事件では何が起きた？', '何万人ものソウルの無許可の住人が、仕事もサービスもない準備のできていない土地に移され、住人が立ち上がって抗議した。のちにそこは城南市に育った。', '1971。'],
        ['国連ハビタットの報告があげるスラムのよい面を2つ。', '移ってきた人の最初の立ちよる場所で、買える住まいであること。働き手と非正規の商売で町を動かしていること。新しい文化を生むことも。', '最初の立ちより所。'],
        ['「ハウジング・ファースト」とは？', '家のない人に、ほかの問題をかたづけることを条件にせず、まず安定した住まいをあたえ、それからほかの助けをするやり方。', 'まず住まい。'],
        ['中央市場の近くの川ぞいに、5,000人の居住地がある。市が決めなければならない。その場での改良をすすめる2文を書く。', '例：「住人の多くは市場で働くので、遠くへ移すと収入がなくなる。水・下水・道・確かな土地の権利を足せば、仕事と近所を守ったまま、健康と安全をよくできる。」', '仕事とつながり。']]
    },
    las230u13: {
      w: [null,
        'In 2014 a policy group led by the former minister Hiroya Masuda warned that 896 municipalities, about half of Japan’s total, might be at risk of disappearing by 2040 as young women moved away.',
        'Toyama opened a modern light rail line in 2006 and encouraged people to live near its stations, gathering homes and services along transit instead of spreading out: a compact city.',
        'Detroit’s roads, pipes and services were built for about 1.85 million people, nearly three times its 2020 population. The upkeep costs remain, while the number of taxpayers sharing them has fallen.',
        'With very low birth rates, whole countries stop growing and begin to shrink, so many towns lose people at once, not only a few cities whose industries left.'],
      wj: [null,
        '2014年、元大臣の増田寛也が中心の政策の集まりは、若い女性が出ていくことで、日本の市町村の約半分の896が、2040年までに消える危険があるかもしれないと警告した。',
        '富山は2006年に新しいライトレールを開き、駅の近くに住むようすすめた。広がるのではなく、家とサービスを交通の線ぞいに集める、コンパクトシティ。',
        'デトロイトの道・管・サービスは約185万人のために作られ、2020年の人口のほぼ3倍。手入れのコストはのこるのに、それを分けてはらう人はへった。',
        '生まれる子どもがとても少ないと、国全体がのびなくなり、へりはじめる。だから、産業の去った一部の都市だけでなく、たくさんの町が同時に人を失う。'],
      r: {
        0: ['A city of 300,000 people still maintains roads, pipes and schools built for 600,000. If the total cost of upkeep stays the same, how does the upkeep cost per resident compare with when the city was full?', 'It is about twice as high',
          ['It is half as high', 'It is the same', 'It is four times as high'],
          'The same total cost is now shared by half as many people, so each resident’s share doubles. That is why Detroit, which fell from about 1.85 million to about 640,000, struggled to pay for infrastructure built for three times as many people.']
      },
      rj: {
        0: ['人口30万人の市が、60万人のために作った道・管・学校を今も手入れしている。手入れの合計のコストが同じなら、住人一人あたりのコストは、市がいっぱいだったころとくらべてどう？', '約2倍',
          ['半分', '同じ', '約4倍'],
          '同じ合計のコストを半分の人数で分けるので、一人分は2倍になる。約185万人から約64万人にへったデトロイトが、3倍の人のために作ったインフラをまかなうのに苦しんだのはこのため。']
      },
      x: [['According to the US Census Bureau’s 2021 story on the 2020 Census, what happened to US counties and metropolitan areas between 2010 and 2020?', 'Less than half of the counties gained people, while about four fifths of metro areas grew',
          ['Every county grew', 'Metro areas shrank while rural counties grew', 'The population of the whole country fell'],
          'The story reports that only 47 percent of counties gained population, while about 81 percent of metro areas grew, and that 86 percent of Americans lived in metro areas in 2020. Shrinking and growth happen side by side in one country.'],
        ['In chapter IV of The Growth of Cities (1899), Weber explains why cities in earlier centuries grew slowly despite steady migration. What reason does he give?', 'Very high death rates meant that migrants mostly filled the places left by the dead',
          ['Nobody wanted to move to cities before 1800', 'Cities did not allow newcomers', 'Birth rates in cities were higher than ever'],
          'Weber writes that migration "did little more than fill the vacant places caused by death". In his own time cities grew fast because death rates fell and births exceeded deaths. With very low birth rates today, the balance is turning the other way.']],
      xj: [['米国国勢調査局の2020年の国勢調査についての2021年の記事によると、2010〜2020年に、アメリカの郡と都市圏はどうなった？', '人口がふえた郡は半分より少ないが、都市圏の約5分の4は大きくなった',
          ['すべての郡がふえた', '都市圏がへり、農村の郡がふえた', '国全体の人口がへった'],
          '記事によると、人口がふえた郡は47％だけだが、都市圏は約81％が大きくなり、2020年には86％の人が都市圏に住んでいた。一つの国の中で、へる所とふえる所がならんでいる。'],
        ['ウェーバーは『19世紀の都市の成長』（1899年）第4章で、昔の都市は人が移ってきても、なぜゆっくりしか大きくならなかったと説明する？', '死亡率がとても高く、移ってきた人はおもに、死んだ人のあとをうめただけだったから',
          ['1800年より前は、だれも都市に移りたがらなかったから', '都市が新しく来る人をみとめなかったから', '都市の出生率がかつてなく高かったから'],
          'ウェーバーは、移ってくる人は「死によってできたあき場所をうめる以上のことはほとんどしなかった」と書く。彼の時代に都市が速く育ったのは、死亡率が下がり、生まれる人が死ぬ人より多かったから。生まれる子がとても少ない今、天びんは逆にかたむいている。']],
      f: { tm: 'Example: "My hometown, a county seat in the south, had about 90,000 people in 1995 and about 62,000 in 2025, a fall of about a third. Two middle schools merged, and the bus to the next city now runs every 40 minutes instead of every 15. Young people leave for university and jobs, and most births now happen in the larger city nearby. A compact plan would gather the clinic, library and market near the bus terminal, so that the people who stay can still reach them on foot."',
        tmj: '例：「南のほうの郡の中心の町、私のふるさとは、1995年に約9万人、2025年に約6万2千人。約3分の1へった。中学校が二つ一つになり、となりの市へのバスは15分おきから40分おきになった。若い人は大学と仕事で出ていき、子どもの多くは近くの大きな市で生まれる。コンパクトな計画なら、病院・図書館・市場をバスターミナルの近くに集め、のこる人が歩いて行けるようにする。」',
        refs: ['U.S. Census Bureau (2021), More Than Half of U.S. Counties Were Smaller in 2020 Than in 2010', 'H. Masuda, ed. (2014), Chihō shōmetsu [The Death of Regional Japan]', WEBR + ', ch. IV'] },
      ...RD(src('A. F. Weber (1899), The Growth of Cities in the Nineteenth Century, chapter IV "Urban Growth and Internal Migration", pages 230–246', 'A・F・ウェーバー『19世紀の都市の成長』（1899年）第4章「都市の成長と国内の移動」230〜246ページ', WEB, 44,
          'Find Weber’s explanation of why cities grew slowly before the nineteenth century and fast during it, and his comparison of natural increase with migration. What happens to a city’s growth when births fall below deaths and fewer people arrive?',
          '19世紀より前に都市がゆっくり、19世紀に速く育った理由の説明と、自然増と移動をくらべる所をさがす。生まれる人が死ぬ人より少なく、来る人もへると、都市の成長はどうなる？'),
        src('U.S. Census Bureau (2021), "More Than Half of U.S. Counties Were Smaller in 2020 Than in 2010"', '米国国勢調査局「アメリカの郡の半分以上が、2010年より2020年に小さくなった」（2021年）', 'https://www.census.gov/library/stories/2021/08/more-than-half-of-united-states-counties-were-smaller-in-2020-than-in-2010.html', 19,
          'Note the share of counties that grew, the shares of metro and micro areas that grew, and which places grew fastest. Where is shrinking happening, and where is growth?',
          'ふえた郡の割合、ふえた都市圏と小都市圏の割合、いちばん速く育った所をメモする。へっているのはどこ？ ふえているのはどこ？'),
        src('United Nations (2019), World Urbanization Prospects 2018: Highlights, the section on cities, including cities with declining populations', '国連「世界都市化予測2018：要点」の都市の節（人口がへる都市をふくむ）', WUP, 20,
          'Find which cities and countries the report says have lost population since 2000, and why. Which Japanese and Korean cities does it name, and which country is projected to lose the most urban dwellers by 2050?',
          '2000年から人口がへった都市と国、その理由を報告からさがす。名前のあがる日本と韓国の都市は？ 2050年までに都市に住む人がいちばんへると見られる国は？'),
        src('O. Goldsmith (1770), "The Deserted Village"', 'O・ゴールドスミス「見すてられた村」（1770年、詩）', GB(50500), 30,
          'Read the poem, some parts aloud. Note what the village used to have, what emptied it, and the line "Where wealth accumulates, and men decay". What does Goldsmith blame, and how is that different from why towns shrink today?',
          '詩を読む。ところどころ声に出して。村にむかし何があったか、何が村をからにしたか、「富がたまり、人がおとろえる所」の行をメモする。ゴールドスミスは何をせめている？ 今の町がへる理由とどうちがう？'),
        tb('ag', '14.5', 'County and City Government', '14-5-county-and-city-government', 7,
          'Read how city and county governments are organized and what services they provide. What happens to those services when a city loses half of its taxpayers?',
          '市と郡の政府のしくみと、どんなサービスをするかを読む。市が税をはらう人の半分を失うと、そのサービスはどうなる？'),
        lt('12.04', 'Free Trade and Protectionism, sections "Capital" and "Motown vs Smalltown"', 10, 'Read how investment capital chooses places and the story of Detroit’s car industry. Why did car factories leave Detroit for smaller towns, and what did that do to Detroit?', '投資のお金がどう場所を選ぶか、デトロイトの自動車産業の話を読む。自動車工場がデトロイトから小さな町へ移ったのはなぜ？ それはデトロイトに何をもたらした？')),
      px: [['How did Detroit’s population change from 1950 to 2020?', 'It fell from about 1.85 million to about 640,000.', 'Almost two thirds lost.'],
        ['What did the 2014 Masuda report warn?', 'About half of Japan’s municipalities, 896 of them, might be at risk of disappearing by 2040 as young women moved away.', '896.'],
        ['Which Japanese and Korean cities does the UN’s 2018 highlights report name as having lost population since 2000?', 'Nagasaki and Busan.', 'Two port cities.'],
        ['What is a compact city, as in Toyama?', 'A city that concentrates homes and services along transit lines instead of spreading out, so people can still reach them as the population falls.', 'Along the line.'],
        ['In "The Deserted Village", what emptied Sweet Auburn?', 'A rich man’s estate took over the land and the villagers were driven away; Goldsmith blames wealth and luxury.', 'One master.'],
        ['Write two sentences: is a shrinking city always a failure?', 'Example: "No. A city that loses people can still offer good lives if it concentrates services, reuses empty land for parks or farms, and keeps transit working. Failure comes from planning as if it were still growing."', 'Plan for fewer.']],
      pxj: [['1950年から2020年に、デトロイトの人口はどう変わった？', '約185万人から約64万人にへった。', 'ほぼ3分の2を失う。'],
        ['2014年の増田レポートは何を警告した？', '若い女性が出ていくことで、日本の市町村の約半分の896が、2040年までに消える危険があるかもしれないこと。', '896。'],
        ['国連の2018年の要点の報告が、2000年から人口がへったとあげる日本と韓国の都市は？', '長崎と釜山。', '二つの港町。'],
        ['富山のようなコンパクトシティとは？', '広がらずに、家とサービスを交通の線ぞいに集め、人口がへっても人がそこへ行けるようにする都市。', '線ぞい。'],
        ['「見すてられた村」で、スウィート・オーバーンをからにしたのは何？', '金持ちの屋敷が土地をのみこみ、村人が追われた。ゴールドスミスは富とぜいたくをせめる。', 'ひとりの主人。'],
        ['2文で書く：へる都市は、いつも失敗？', '例：「そうではない。サービスを集め、あいた土地を公園や畑にし、交通を動かしつづければ、人がへってもよい暮らしができる。失敗は、まだのびているかのように計画することから来る。」', 'へる前提で計画。']]
    },
    las230u14: {
      w: [null,
        'Carlos Moreno proposed in 2016 a city where people can reach work, shops, schools, health care and parks within a 15-minute walk or bike ride from home, so daily life does not depend on long trips.',
        'Improving an area can raise its rents and push out the people it was meant to help, and some jobs are far away whatever the neighborhood offers, so some people still commute far.',
        'Many said Danes would never stroll outside like Italians, yet within a few years the pedestrian street was crowded with people. Giving space to people drew people.',
        'Barcelona groups nine city blocks and pushes through-traffic to the edges, so the inner streets become slow, green and shared by people.'],
      wj: [null,
        'カルロス・モレノは2016年、家から歩くか自転車で15分のうちに、職場・店・学校・病院・公園に行ける都市を提案した。毎日の暮らしが長い移動にたよらないように。',
        '地域をよくすると家賃が上がり、助けるはずの人が出ていかされることがある。そして、近所に何があっても遠い仕事はあるので、遠くに通う人はのこる。',
        'デンマーク人はイタリア人のように外を歩きまわらないと多くの人が言ったが、数年で歩行者の通りは人でいっぱいになった。人に場所をあげると、人が集まった。',
        'バルセロナは9つの区画をひとまとめにし、通りぬける車をまわりに出す。中の通りはゆっくりで、緑があり、人が分けあう場所になる。'],
      r: {
        0: ['Your town redesigned its main square. Which measurement best follows Jan Gehl’s method for judging whether it works?', 'Count how many people walk, stop, sit and talk there at different times of day',
          ['Count how many cars pass per hour', 'Measure how tall the new buildings are', 'Add up how much the new paving cost'],
          'Gehl judged public spaces by people, not by buildings or cars: how many walk, stop, sit and talk, and for how long. Staying shows that people choose to be there.']
      },
      rj: {
        0: ['自分の町が中心の広場を作りかえた。うまくいっているかを判断するのに、ヤン・ゲールの方法にいちばんそったはかり方は？', 'いろいろな時間に、そこを歩き、立ちどまり、すわり、話す人を数える',
          ['1時間に通る車を数える', '新しい建物の高さをはかる', '新しい舗装の費用を足す'],
          'ゲールは公共の場所を、建物や車ではなく人で判断した。何人が歩き、立ちどまり、すわり、話すか、どれくらいいるか。そこにとどまるのは、人がそこにいることを選んでいるしるし。']
      },
      x: [['In their 1858 plan for Central Park, Olmsted and Vaux had to keep four transverse roads open for city traffic across the park. How did they handle them?', 'They sank the roads below the park surface, so that park drives pass over them and planting hides the traffic',
          ['They raised the roads on high causeways across the park', 'They closed the roads to all traffic', 'They let carriages use the park paths instead'],
          'The plan says each transverse road "is intended to be sunk so far below the general surface" that the park drives can be carried over it, with walls and planting that "entirely conceal both the roads and the vehicles". Through-traffic was kept apart from people, an early version of the superblock idea.'],
        ['In "Introducing the 15-Minute City" (2021), Moreno and colleagues name four components a city should have to offer a high-value urban life. Which are they?', 'Proximity, diversity, density and ubiquity',
          ['Speed, size, height and parking', 'Wealth, tourism, towers and highways', 'Silence, distance, privacy and cars'],
          'The paper says the built landscape should be restructured for "proximity, diversity, density and ubiquity", so that residents can carry out six social functions: living, working, commerce, healthcare, education and entertainment.'],
        ['A new district has homes, a supermarket, a school, a clinic and a park within a 15-minute walk, but almost no jobs. Which of Moreno’s six social functions does it fail to provide nearby?', 'Working',
          ['Living', 'Healthcare', 'Education'],
          'Moreno’s six functions are living, working, commerce, healthcare, education and entertainment. A district with no jobs still forces daily commutes, which is one of the main criticisms of 15-minute city plans.']],
      xj: [['1858年のセントラル・パークの計画で、オルムステッドとヴォーは、公園をよこぎる町の交通のために4本の横断道路をのこさなければならなかった。どうした？', '道路を公園の地面より低くほり下げ、公園の道がその上をこえ、植えこみで車がかくれるようにした',
          ['道路を高い土手にのせて公園をわたらせた', '道路をすべての車に閉じた', '代わりに馬車に公園の小道を使わせた'],
          '計画は、それぞれの横断道路を「地面よりずっと低くほり下げ」、公園の道がその上をこえ、かべと植えこみが「道路と車をすっかりかくす」と書く。通りぬける交通を人からはなした。スーパーブロックの考えの、早い形。'],
        ['「15分都市の紹介」（2021年）で、モレノたちは、質の高い都市の暮らしのために都市がもつべき4つの要素をあげる。それは？', '近さ・多様さ・密度・どこでもつながること',
          ['速さ・大きさ・高さ・駐車場', '富・観光・塔・高速道路', '静けさ・遠さ・プライバシー・車'],
          '論文は、建物の景色を「近さ・多様さ・密度・どこでもつながること」に向けて組みかえ、住む人が6つの社会の働き（住む・働く・買う・医療・教育・楽しみ）をはたせるようにすべきだと言う。'],
        ['新しい地区には、歩いて15分のうちに家・スーパー・学校・診療所・公園があるが、仕事はほとんどない。モレノの6つの社会の働きのうち、近くでみたせないのは？', '働く',
          ['住む', '医療', '教育'],
          'モレノの6つの働きは、住む・働く・買う・医療・教育・楽しみ。仕事のない地区では、毎日の通勤がのこる。これは15分都市の計画への主な批判の一つ。']],
      f: { tm: 'Example: "At about 80 meters a minute, 15 minutes is about 1.2 km. Inside my circle: two supermarkets, a clinic, a pharmacy, an elementary and a middle school, a small park and a library. Missing: a high school, a hospital and my workplace, which is 9 km away. So my area works for daily errands but not for work, the same gap critics point to. A bus lane to the job center, or more offices nearby, would close it."',
        tmj: '例：「1分に約80メートルなら、15分で約1.2km。円の中には、スーパー二つ、診療所、薬局、小学校と中学校、小さな公園、図書館。ないもの：高校、大きな病院、9km先の職場。毎日の用事にはよいが、仕事にはとどかない。批判する人の言うすきまと同じ。仕事の集まる所へのバス車線か、近くの事務所がふえれば、うまる。」',
        refs: ['F. L. Olmsted and C. Vaux (1858), Description of a Plan for the Improvement of the Central Park, "Greensward"', 'C. Moreno, Z. Allam, D. Chabaud, C. Gall and F. Pratlong (2021), Introducing the "15-Minute City", Smart Cities 4(1)', 'J. Gehl (2011), Life Between Buildings: Using Public Space'] },
      ...RD(src('F. L. Olmsted and C. Vaux (1858), Description of a Plan for the Improvement of the Central Park, "Greensward"', 'F・L・オルムステッドとC・ヴォー「セントラル・パークの改良の計画の説明（グリーンスウォード）」（1858年）', GB(73830), 75,
          'Note how the plan separates through-traffic, carriages and people on foot, and what the park is meant to give city dwellers. Which of its ideas reappear in Barcelona’s superblocks and in the 15-minute city?',
          '計画が、通りぬける交通・馬車・歩く人をどう分けるか、公園が都市に住む人に何をあたえるはずかをメモする。そのうちバルセロナのスーパーブロックや15分都市にまたあらわれる考えは？'),
        src('C. Moreno, Z. Allam, D. Chabaud, C. Gall and F. Pratlong (2021), "Introducing the ‘15-Minute City’: Sustainability, Resilience and Place Identity in Future Post-Pandemic Cities", Smart Cities 4(1)', 'C・モレノほか「15分都市の紹介：これからの都市の持続性・回復力・場所らしさ」（2021年、Smart Cities 4巻1号）', 'https://www.mdpi.com/2624-6511/4/1/6', 50,
          'Note the four components and the six social functions, and how Paris applied the idea. What does the paper say about place identity, and which criticisms from the lecture does it answer, or leave unanswered?',
          '4つの要素と6つの社会の働き、パリでの使い方をメモする。論文は「場所らしさ」について何と言う？ 講の批判のうち、答えているのはどれ？ 答えていないのは？'),
        lt('11.05', 'City as Place', 5, 'Read how a city becomes a "place" with meaning for the people who live there. What gives your own neighborhood its sense of place?', '都市が、住む人にとって意味のある「場所」になることを読む。自分の近所の「場所らしさ」を作っているのは何？'),
        lt('11.06', 'Sound of the City', 3, 'Read about the sounds of cities. Stand somewhere for two minutes and list what you hear: which sounds come from cars, and which from people?', '都市の音について読む。どこかに2分立ち、聞こえる音を書き出す。車の音はどれ？ 人の音はどれ？')),
      px: [['What did Jan Gehl count to judge public spaces?', 'People who walk, stop, sit and talk, rather than cars that pass.', 'People who stay.'],
        ['What happened after Copenhagen made Strøget a pedestrian street in 1962?', 'Within a few years it was crowded with people, though many had said Danes would never stroll outside.', 'Crowded.'],
        ['List Moreno’s six social functions of the 15-minute city.', 'Living, working, commerce, healthcare, education and entertainment.', 'Six.'],
        ['How did the Greensward plan keep city traffic from disturbing the park?', 'The four transverse roads were sunk below the park surface, with park drives carried over them and planting to hide the traffic.', 'Sunken roads.'],
        ['Name two criticisms of 15-minute city projects.', 'Improved areas may become more expensive, and people whose jobs are far away still commute far.', 'Rent and jobs.'],
        ['Choose one street near your home and write a short proposal to make it more of a place for people, using one idea from this course.', 'Example: "Turn the school street into a play street from 8 to 9 a.m. and 2 to 4 p.m., closing it to through-traffic as in a superblock, and count the people who stay before and after, as Gehl would."', 'Use one idea and a measure.']],
      pxj: [['ヤン・ゲールは公共の場所を判断するのに何を数えた？', '通りすぎる車ではなく、歩き、立ちどまり、すわり、話す人。', 'とどまる人。'],
        ['1962年にコペンハーゲンがストロイエを歩行者の通りにしたあと、どうなった？', 'デンマーク人は外を歩きまわらないと多くの人が言ったのに、数年で人でいっぱいになった。', 'いっぱい。'],
        ['モレノの15分都市の6つの社会の働きを書く。', '住む・働く・買う・医療・教育・楽しみ。', '6つ。'],
        ['グリーンスウォードの計画は、町の交通が公園をみださないよう、どうした？', '4本の横断道路を公園の地面より低くし、公園の道をその上にわたし、植えこみで車をかくした。', 'ほり下げた道。'],
        ['15分都市の計画への批判を2つ。', 'よくなった地域が高くなるかもしれない。仕事が遠い人は、やはり遠くまで通う。', '家賃と仕事。'],
        ['家の近くの通りを1本選び、この科目の考えを一つ使って、もっと人のための場所にする短い提案を書く。', '例：「学校の前の通りを、朝8〜9時と午後2〜4時に遊べる通りにし、スーパーブロックのように通りぬける車を閉め出す。ゲールのように、前とあとでとどまる人を数える。」', '考え一つとはかり方。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
  TW_EDG(ID, ED, ['Use agglomeration, urban scaling and the one-hour travel budget to predict how a city grows and spreads', null, 'Analyze a housing case to judge how building form, management, supply, gentrification and informal settlement affect residents', null],
    ['集積・都市のスケーリング・1日1時間の移動の考えを使い、都市がどう大きくなり広がるかを予測できる', null, '住まいの例を分析し、建物の形・管理・供給・ジェントリフィケーション・非正規の居住地が住む人にどう影響するかを判断できる', null]);
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las230', '2027-04', {
  "las230u1": {
    0: ["How did the share of people living in cities change from 1950 to today?","It rose from about 30 percent to more than half",["It stayed close to 30 percent the whole time","It fell steadily as many people moved back to farms in the countryside","It jumped to 90 percent within ten years"],"About 30% lived in cities in 1950; around 2007 the share passed half, and by 2050 about two thirds are expected."]
  },
  "las230u11": {
    0: ["What is gentrification?","Wealthier newcomers move in, rents rise, and many old residents leave",["A city builds new public housing for families with low incomes","Old districts are torn down to make room for highways and malls","Farming villages slowly grow into small towns around a new factory that opens"],"The word described middle-class newcomers renovating houses in working-class districts, pushing up rents until many original residents left."]
  }
}, {
  "las230u1": {
    0: ["1950年から今まで、都市に住む人の割合はどう変わった？","約30%から、半分をこえるまでふえた",["ずっと30%ぐらいのままで、ほとんど変わらなかった","人が農村にもどり、へっていった","10年のうちに90%までふえた"],"1950年は約30%。2007年ごろ半分をこえ、2050年には約3分の2と見こまれる。"]
  },
  "las230u11": {
    0: ["ジェントリフィケーションとは？","豊かな人が移り住み、家賃が上がって、もとの住民が出ていくこと",["市が、所得の低い家族のために新しい公営住宅を建てること","古い地区をこわして、高速道路や大きな店をつくること","新しくできた工場のまわりで、農村が少しずつ小さな町に育っていくこと"],"中流の人が労働者の地区に移って家を直し、家賃が上がって、もとの住民の多くが出ていくことを言う。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las230', '2027-04', {
  "las230u1": { q: {
    1: "A city always has fewer competitors to worry about, because most game studios prefer to work in quiet small towns where rent is cheap",
    2: "Factories in those towns polluted the air with smoke, so everyone could smell what was made there"
  } },
  "las230u2": { q: {
    0: "They fall by about half, because there are too many people to share them",
    1: "They do not change at all, because a bigger city uses the same roads as before",
    2: "Cities should stay small, so that neither the good nor the bad effects can grow at all",
    3: "About 30 billion dollars, a little less than the first city"
  }, x: {
    0: "All prices are lower in cities, so people can buy more with the same money, and that is the only reason why they feel richer",
    1: "Workers in the city would save more money than those in the country, because city wages are always much higher"
  } },
  "las230u3": { q: {
    0: "Trains always go at exactly 60 kilometers an hour in every country",
    2: "Both are built by the same large company, so their prices always move together in every city",
    3: "Nobody will change where they live, so the city will stay exactly the same size",
    4: "Japan, then Spain"
  }, x: {
    0: "They should all buy horses instead, because horses are faster than streetcars and cost much less to keep and feed in the city every day",
    1: "Trains in his day were slower than walking, so people always arrived later by rail"
  } },
  "las230u4": { q: {
    0: "The road was closed for long repairs and was never opened again to any traffic",
    2: "Only large trucks used the new lanes, while cars stayed in the old ones",
    3: "Fewer people lived in the region after the bridge opened, so the new lanes were simply wasted",
    4: "Traffic always doubles on all the nearby roads when one road is closed"
  }, x: {
    1: "All the new trips are made by trucks, which pay more taxes, so the benefits should really be counted even higher"
  } },
  "las230u5": { q: {
    1: "It was cancelled after just one week because nearly everyone refused to pay the charge",
    2: "It bans all cars from the center, so nobody can drive there at any time of day",
    3: "They are far too expensive for most drivers"
  }, x: {
    0: "Traffic will vanish for the whole day, because drivers will stop using their cars completely after the charge begins",
    1: "Because it waited 5 minutes in the queue, and every minute of waiting must be paid for by the driver who did the waiting"
  } },
  "las230u6": { q: {
    0: "None at all in any city studied",
    2: "Free parking on every street, paid for by the national government",
    4: "They ban apartments in most areas of the city."
  }, x: {
    0: "Owning a car becomes illegal in the whole city, and every driver must sell their car within one year",
    1: "Ban cars from the building completely, so that no family has to pay for parking spaces ever again"
  } },
  "las230u7": { q: {
    0: "A hot spring in a city park where people go to relax in the winter",
    2: "Removing all of the parks and trees in the whole area",
    3: "It reflects all sunlight away during the day, so the air stays hot",
    4: "Young athletes training outdoors in the sun"
  }, x: {
    0: "There was no difference at all between city and country, so the thermometers showed that London had exactly the same weather as the farms around it",
    1: "Electricity use has no link at all to outdoor heat, so more air conditioning cannot change how warm the city gets"
  } },
  "las230u8": { q: {
    0: "Underground trains that run on rails beneath the busiest streets in the town",
    1: "Banning all buses from the city center and building only new subway lines there"
  }, x: {
    0: "Driving slowly and carefully to save fuel and keep the passengers comfortable, with every stop made exactly on time"
  } },
  "las230u9": { q: {
    0: "It was never built at all, because the city ran out of money before the construction began",
    2: "Korean towers had no elevators, so residents met and helped each other on the stairs"
  }, x: {
    0: "The tenants had far too much space and did not use any of it carefully",
    1: "Profit from housing is always wrong, so all homes should be owned by the state and rented out at no cost to anyone"
  } },
  "las230u10": { q: {
    0: "People simply prefer to pay more for their homes in big cities",
    1: "It bans all apartments in every residential area across the entire country by law",
    2: "Building more homes always raises rents, so cities should build fewer to keep prices low"
  }, x: {
    0: "Only Tokyo has land use zones, and the rest of the country has no rules at all about what can be built anywhere",
    1: "Too many empty homes in the countryside, which the newspapers said should be torn down quickly to save money for the towns and their councils"
  } },
  "las230u11": { q: {
    1: "Banned all cafés and restaurants from opening on its streets",
    2: "Only homeowners are ever forced out, so tenants who rent never need to worry about rising prices or rents in their own area",
    3: "Tourists who came only once to take some photos there",
    4: "Raising rents faster so that new shops can open there sooner"
  }, x: {
    0: "Rents fall everywhere in the city, so workers can at last afford much better homes near their jobs and schools",
    1: "They buy the alley together with all their savings and simply refuse to sell it"
  } },
  "las230u12": { q: {
    1: "It is located in Mumbai, India, which is one of the largest and most crowded cities in the whole world, with many millions of residents living nearby"
  }, x: {
    1: "Slums have no crime at all, because the people who live there are too poor to own anything that is worth stealing"
  } },
  "las230u13": { q: {
    1: "All rural towns would grow quickly as young people moved back from Tokyo",
    2: "Closed all of its train lines and asked people to drive cars everywhere instead",
    3: "They were far too new and modern for the city."
  }, x: {
    0: "Every county in the country grew faster than before, and no metropolitan area lost any people",
    1: "Cities did not allow any newcomers to live inside their walls, so migrants stayed outside"
  } },
  "las230u14": { q: {
    0: "Count how many cars pass through the square per hour on busy weekday mornings only",
    2: "They ban all walking and force people to ride bikes everywhere that they go",
    4: "A very tall apartment tower with shops on the ground floor below it"
  }, x: {
    0: "They closed the four roads to all traffic forever, so that no carts or carriages could ever cross the park at all"
  } }
}, {
  "las230u1": { q: {
    1: "都市のほうが競争相手がずっと少ないので、ほかの会社に客や人をとられる心配がなく、安心して仕事ができるから",
    2: "工場のけむりが空気をよごして、何を作っているかがすぐにわかった"
  }, x: {
    0: "もう地元の店や市場はいらなくなり、人びとはみな遠くの町へ買い物に行くようになる"
  } },
  "las230u2": { q: {
    1: "まったく変わらず、前とまったく同じ長さのままで足りる",
    2: "大都市にはどんな問題もまったくないので、何もしないで、そのままどんどん大きくすればよい"
  }, x: {
    0: "都市ではすべての品物の値段がとても安いので、同じお金でも田舎よりずっとたくさん買えるから"
  } },
  "las230u3": { q: {
    1: "都市がだんだん小さく、駅のまわりにまとまるようになった",
    2: "住まいは移動とはまったく関係がなく、家賃の安さだけで住む場所が決まるから"
  }, x: {
    0: "工場はみな都心に移るべきで、働く人は工場のすぐとなりの長屋に住めばよいということ"
  } },
  "las230u4": { q: {
    0: "広げた道がすぐに工事で閉じられ、車がまったく通れなくなった",
    2: "新しい車線は、運転する人の量にまったく何の影響もあたえなかった",
    3: "新しくつくった車線がせますぎて、大きなトラックやバスがうまく通れなかったから",
    4: "交通の量はまったく変わらず、そのまま全部となりの道に残る"
  }, x: {
    1: "ふえた新しい移動はすべてトラックによるもので、トラックは税を多くはらうので、得はもっと大きいはずだから"
  } },
  "las230u5": { q: {
    1: "反対があまりに多すぎて、始めてからたった1週間で中止された",
    2: "料金で集めたお金を使って、いつも混んでいる道を、もっと広く大きくつくりなおすから",
    3: "使う人にとって、道の料金が高すぎるから",
    4: "道がすいている夜だけお金をとり、ラッシュの時間はただにする"
  }, x: {
    0: "一日じゅう交通がすっかり消えてしまい、都心にはもう朝も昼も夜もだれも車で来なくなってしまう",
    1: "5分待ったから。待った時間のぶんだけ、その運転手がお金をはらうべきだというのが、課金のきまりだから"
  } },
  "las230u6": { q: {
    2: "車は駅のまわりの、市が前もって決めた場所でだけ駐車すること",
    4: "住む人にむりに新しい車を何台も買わせるから"
  }, x: {
    0: "車をもつことが市の中では違法になり、みんな1年以内に自分の車を売らなければならない",
    1: "建物から車をすべてしめ出して、住む人がだれも駐車場を使えないようにしてしまう"
  } },
  "las230u7": { q: {
    0: "都市の公園にある、冬に人があたたまりに出かける温泉",
    2: "駐車場や道路をもっとたくさん増やす",
    3: "水の蒸発で、まわりの空気をどんどん冷やしていくから",
    4: "外で練習していた若い運動選手たちだった"
  }, x: {
    0: "都市と田舎の温度には差がまったくなく、ロンドンもまわりの村もまったく同じ気候だということが、何年もの記録ではっきりわかった",
    1: "冷房は家の中だけでなく、外の空気もいっしょに冷やしてくれるので、町全体がすずしくなるから"
  } },
  "las230u8": { q: {
    0: "町のいちばん混んだ通りの地下を走る、レールの上の電車",
    1: "バスをすべて禁じて、そのかわりに新しい地下鉄だけを走らせた",
    4: "混んだ通りから停留所をすべてなくして、バスがそこでとまらないようにする"
  }, x: {
    0: "時刻表をきちんと守り、どの停留所でも決まった時間にとまって、待っている客をていねいに乗せる"
  } },
  "las230u9": { q: {
    0: "お金が足りなくなって、計画だけで、はじめから建てられることがなかった",
    2: "韓国の団地の塔の形がずっと低く、横に広く、ゆったりと建てられていたから"
  }, x: {
    0: "建物が町の中心から遠すぎて、だれもそこに住みたがらず、すぐに人がいなくなった",
    1: "住まいでもうけることはいつも悪いことなので、すべての家を国がもって、ただで貸すべきだから"
  } },
  "las230u10": { q: {
    0: "人はもともと、高い家賃をはらうのが好きな生き物だからというだけ",
    1: "決まりがまったくなく、だれでもどこにでも何でも建てられる",
    2: "家賃は銀行の金利だけで決まり、新しく建てる家の数とはまったく関係がないということ"
  }, x: {
    0: "用途地域があるのは東京だけで、ほかの町や村には建物についての決まりがまったく何もない",
    1: "田舎に空き家が多すぎて、だれも住まない古い家がどんどんふえていることを、当時の新聞が毎日のように大きく問題にしていた"
  } },
  "las230u11": { q: {
    1: "地区の中で、新しいカフェやレストランを開くことをすべて禁じた",
    2: "例外なく、どこでも正しい。ジェントリフィケーションが起きた所では、いつもかならず貧しい住人がみな出ていくことになり、それをふせぐ方法はない",
    3: "大きな会社が新しく建てた、チェーンの大型の店",
    4: "新しい投資をすべて止めて、町をまったく変えない"
  }, x: {
    0: "町じゅうで家賃が大きく下がり、働く人たちがやっとよい家に住めるようになると言う",
    1: "住人みんなでお金を出しあって、路地をまるごと自分たちで買いとり、そこに住みつづける"
  } },
  "las230u12": { q: {
    1: "インドのムンバイという、世界でもとても大きく人の多い都市の中に、もう何十年も前からずっとある",
    2: "住民の抗議はいつもかならず、どんな開発でも止めることができる",
    3: "国の法律で、そこに住むようにとはっきり決められているから"
  }, x: {
    1: "スラムの犯罪は、警察が中に入ることができないので、数えることもはかることもまったくできないのだと書いている"
  } },
  "las230u13": { q: {
    1: "農村の町がすべて、これからどんどん大きく育っていくこと",
    2: "鉄道をすべて閉じて、だれもが自分の車を持って、どこへでも車で移動するようにした"
  }, x: {
    0: "すべての郡で人口がふえ、どの都市圏でも、住む人がまったく減らなかった"
  } },
  "las230u14": { q: {
    0: "1時間に広場のまわりの道を通る車の数を、平日の朝と夕方に分けて数える",
    1: "作られてから、まだたった15分しかたっていない、新しくできた都市",
    2: "すべての住人に車を持たせて、遠くの職場へ毎日車で通うようにさせる",
    4: "下の階に店のある、とても高くて大きい集合住宅の建物"
  }, x: {
    0: "4本の横断道路をすべての車に閉じて、だれも車や馬車で公園をよこぎることができないようにした"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las230', '2027-04', {
  "las230u1": {"now":["A young person moves from a small town to a big city for work.","More than half of humanity now lives in cities, a first in history. Cities still draw people with jobs and chances."],"nowj":["若者が、仕事のため小さな町から大都市へ引っこす。","人類の半分以上が都市に住むのは、歴史で初めてのこと。都市は今も、仕事と機会で人を引きよせる。"]},
  "las230u2": {"now":["A big city has more patents, more restaurants and higher rents than a small one.","West and Bettencourt found that a city twice as big has more than twice as much innovation and income. Scale still makes cities more productive and more costly."],"nowj":["大都市には、小さな都市より多くの特許、レストラン、高い家賃がある。","ウェストとベッテンコートは、2倍の都市ではイノベーションと所得が2倍以上になると見つけた。規模は今も、都市をより生産的に、より高くつくものにする。"]},
  "las230u3": {"now":["A new subway line lets people live farther from work, not commute less.","People tend to spend about an hour a day traveling, as Marchetti's constant suggests. Faster transport still spreads cities out."],"nowj":["新しい地下鉄で人が職場から遠くに住めるようになるが、通勤時間は減らない。","マルケッティ定数が示すように、人は1日約1時間を移動に使う。速い交通は今も、都市を広げる。"]},
  "las230u4": {"now":["A city widens a highway, and in a few years traffic is as bad as before.","Induced demand means new road space fills with new trips. Adding lanes still rarely cures congestion."],"nowj":["市が高速道路を広げても、数年で前と同じ渋滞になる。","誘発需要とは、新しい道路の空きが新しい移動で埋まること。車線を増やしても今も、渋滞はめったに治らない。"]},
  "las230u5": {"now":["A city charges drivers to enter the center at rush hour.","Congestion pricing in Singapore, London and Stockholm cut traffic. Pricing scarce road space still works better than giving it away."],"nowj":["市が、ラッシュ時に中心部に入る車に料金をかける。","シンガポール、ロンドン、ストックホルムの混雑料金は交通を減らした。足りない道路に値段をつけることは今も、ただで配るよりうまくいく。"]},
  "las230u6": {"now":["A new apartment building must include parking spaces, raising its cost.","Shoup showed free parking hides big costs in rents, land and traffic. Parking rules still shape housing prices."],"nowj":["新しいマンションに駐車場が義務づけられ、建設費が上がる。","シャウプは、ただの駐車場が家賃、土地、交通に大きな費用をかくすと示した。駐車場の決まりは今も、住まいの値段を形づくる。"]},
  "las230u7": {"now":["On a summer night, the city center stays much warmer than nearby fields.","Concrete and few trees create the urban heat island. Trees, parks and light roofs still cool cities."],"nowj":["夏の夜、市の中心は近くの畑よりずっと暑いまま。","コンクリートと少ない木が、都市のヒートアイランドを作る。木、公園、明るい屋根は今も、都市を冷やす。"]},
  "las230u8": {"now":["A city adds dedicated bus lanes and boarding platforms instead of a subway.","Curitiba's bus rapid transit gave subway-like speed at low cost. BRT is still used in many cities."],"nowj":["市が、地下鉄のかわりにバス専用車線と乗り場を作る。","クリチバのBRTは、安い費用で地下鉄なみの速さを実現した。BRTは今も、多くの都市で使われる。"]},
  "las230u9": {"now":["High-rise apartment complexes in Seoul are popular, while some elsewhere failed.","Tower blocks failed when isolated and poorly maintained, but succeeded with services and good management. Design and context still decide."],"nowj":["ソウルの高層団地は人気だが、よそでは失敗したものもある。","高層団地は、孤立して手入れが悪いと失敗し、サービスと管理がよいと成功した。設計と環境が今も、結果を決める。"]},
  "las230u10": {"now":["A fast-growing city debates how to keep rents affordable.","Tokyo's flexible zoning allows lots of new housing, keeping rents steady. Building more homes still eases rents."],"nowj":["急成長する都市が、家賃をどう手ごろに保つかを議論する。","東京の柔軟な用途地域は多くの新しい住宅を許し、家賃を安定させる。住まいを多く建てることは今も、家賃をやわらげる。"]},
  "las230u11": {"now":["A neighborhood becomes trendy, and longtime residents can't afford to stay.","Glass named gentrification in 1964. Who benefits from neighborhood change is still debated."],"nowj":["地域がおしゃれになり、長く住んでいた人が住めなくなる。","グラスは1964年にジェントリフィケーションと名づけた。地域の変化でだれが得をするかは今も議論される。"]},
  "las230u12": {"now":["Informal settlements in fast-growing cities have busy markets and small businesses.","Slums are poor, but also places of work and arrival. Upgrading services still helps more than removing them."],"nowj":["急成長する都市の非公式な居住地に、にぎやかな市場や小さな店がある。","スラムは貧しいが、働く場所であり、移り住む入口でもある。サービスをよくすることは今も、取りこわすより助けになる。"]},
  "las230u13": {"now":["A shrinking town turns empty lots into parks and gardens.","Detroit and many other cities lost population and adapted. Planning for decline is still a real urban task."],"nowj":["人口の減る町が、空き地を公園や畑に変える。","デトロイトなど多くの都市は人口を失い、適応した。縮小を計画することは今も、本当の都市の課題だ。"]},
  "las230u14": {"now":["A city plans neighborhoods where shops, schools and parks are a short walk away.","Gehl studied how people use streets, and the 15-minute city builds on such ideas. Walkable design still improves daily life."],"nowj":["市が、店、学校、公園が歩いてすぐの地域を計画する。","ゲールは人が通りをどう使うかを調べ、15分都市はその考えの上に立つ。歩ける設計は今も、毎日の暮らしをよくする。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las230', '2027-04', {
  "las230u1": {"2":["A young engineer moves to a district full of tech firms and learns fast from people nearby. What did Alfred Marshall mean by industry secrets being \"in the air\"?","Where an industry gathers, knowledge spreads easily among people nearby",["Factories in those towns polluted the air with smoke, so everyone could smell what was made there","Secrets were sent by radio","Nobody could learn anything in cities"],"Marshall meant that where one trade gathers, skills and new ideas pass from person to person almost without effort. Children and newcomers pick them up just by being around the work."],"4":["Mina gets a better job by moving to Seoul, but now pays far more rent. Which is a real cost of living close together in cities?","Rent, traffic and pollution",["Fewer kinds of jobs","Ideas spread more slowly","Fewer schools to choose from"],"Many people want the same scarce land, so rent rises, and many trips and engines in one place create traffic and pollution. The other answers describe benefits of cities, not costs."]},
  "las230u2": {"0":["Suppose a town doubles its population. What happens to its total wages and patents?","They rise by about 115 percent, faster than population",["They stay the same","They rise by exactly 100 percent","They fall by about half, because there are too many people to share them"],"Things that come from people interacting grow faster than population. When a city doubles, total wages and patents rise by about 115 percent, so they are called superlinear."],"1":["A city grows from 1 million to 2 million people. What happens to its road length and cables?","They rise by only about 85 percent, so less is needed per person",["They rise by 200 percent","They do not change at all, because a bigger city uses the same roads as before","They rise by exactly 100 percent"],"Roads and cables are shared, so a bigger city uses them more intensively. Doubling the population needs only about 85 percent more, about 15 percent less per person."]},
  "las230u3": {"1":["A new fast train cuts a commute from 60 minutes to 30. What happened in the past when transport got faster?","Cities spread wider instead of people gaining free time",["People traveled for fewer minutes each day","Cities became smaller","Nothing changed"],"If people keep their hour of travel, faster transport lets them reach farther in the same time. So they move farther out, and the city spreads instead of people gaining free time."]},
  "las230u4": {"0":["A city plans to end traffic jams by adding more highway lanes. What happened after Houston widened the Katy Freeway in 2008?","Within a few years, rush-hour travel times on parts of it grew longer again",["Traffic jams disappeared forever","Nobody used the road","The road was closed for long repairs and was never opened again to any traffic"],"Houston widened the Katy Freeway in 2008 at a cost of about 2.8 billion dollars. By 2014, rush-hour travel times on parts of it were 30 to 55 percent longer than in 2011, as traffic grew to fill the new space."]}
}, {
  "las230u1": {"2":["若いエンジニアが、IT企業の集まる地区に移り、近くの人から早く学ぶ。アルフレッド・マーシャルが、産業の秘密は「空気の中にある」と言ったのはどういう意味？","産業が集まる場所では、知識が近くの人どうしに広がりやすい",["工場のけむりが空気をよごして、何を作っているかがすぐにわかった","秘密がラジオで送られた","都市ではだれも何も学べなかった"],"マーシャルが言いたかったのは、一つの仕事が集まる所では、技やアイデアが人から人へほとんど自然に伝わるということ。子どもや新しく来た人も、仕事のそばにいるだけで身につける。"],"4":["ミナはソウルに移ってよい仕事を得たが、家賃がずっと高くなった。都市で近くに集まって住むことの本当のコストはどれ？","家賃・渋滞・汚染",["仕事の種類が少ない","アイデアが広がりにくい","選べる学校が少ない"],"たくさんの人が同じ少ない土地をほしがるので家賃が上がり、一か所に移動とエンジンが集まるので渋滞と汚れた空気が生まれる。ほかの選択肢は都市の利点で、コストではない。"]},
  "las230u2": {"0":["ある町の人口が2倍になるとする。賃金の合計や特許はどうなる？","約115％増え、人口より速い",["変わらない","ちょうど100％増える","半分にへる"],"人のふれあいから生まれるものは、人口より速くふえる。都市が2倍になると、賃金の合計と特許は約115％ふえるので、「比例より大きい」と言われる。"],"1":["ある都市の人口が100万人から200万人になる。道路の長さやケーブルはどうなる？","約85％しか増えず、一人あたりは少なくてすむ",["200％増える","まったく変わらず、前とまったく同じ長さのままで足りる","ちょうど100％増える"],"道や電線はみんなで使うので、大きな都市ほど使い方がむだなくなる。人口が2倍でも約85％ふえるだけで、一人あたりは約15％少なくてすむ。"]},
  "las230u3": {"1":["新しい速い電車で、通勤が60分から30分になる。これまで、交通が速くなると何が起きた？","人が自由な時間を得るのではなく、都市が広がった",["人の1日の移動時間がへった","都市がだんだん小さく、駅のまわりにまとまるようになった","何も変わらなかった"],"移動の1時間をそのままにすると、速い乗り物で同じ時間にもっと遠くまで行ける。だから人はより遠くに住み、自由な時間がふえるのではなく、都市が広がる。"]},
  "las230u4": {"0":["ある市が、高速道路の車線を増やして渋滞をなくそうと計画する。ヒューストンが2008年にケイティ・フリーウェイを広げたあと、何が起きた？","数年のうちに、一部でラッシュの所要時間がまた長くなった",["渋滞が永遠に消えた","だれもその道を使わなかった","広げた道がすぐに工事で閉じられ、車がまったく通れなくなった"],"ヒューストンは2008年、約28億ドルをかけてケイティ高速道路を広げた。2014年には、ところによってラッシュの時間が2011年より30〜55％長くなった。交通がふえて新しい場所をうめたから。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las230', '2027-04', {"las230u1":{"x":{"2":["A country's city population grows the most when it has many people and many of them still live in the countryside. Which three countries would you expect to add the most city dwellers from 2018 to 2050?","India, China and Nigeria",["Japan, Korea and Germany","The United States, Brazil and Russia","Egypt, Mexico and France"],"The UN's World Urbanization Prospects 2018 projects that India, China and Nigeria will together account for about 35 percent of urban growth to 2050. Already urban, slow-growing countries have little room left to urbanize."]}},"las230u3":{"4":["Around 2016, Korean workers had the longest average commute in the OECD, about an hour a day, and long commutes are linked with lower life satisfaction. Which policy goes most directly at the cause?","Making homes people can afford near jobs, or fast transit between them",["Telling workers to leave home earlier every morning so that they are never late for work","Making roads wider in the center only","Raising the price of every bus ticket"],"OECD comparisons around 2016 put South Korea's average daily commute at about an hour. Transport and housing are two sides of one question: where can people afford to live within a reasonable trip of their work?"]},"las230u6":{"0":["In a busy downtown, parking on the street is free, so the spaces are almost always full. What would you expect to see in the traffic there?","Many cars circling the block to find a space, a large share of all traffic",["Fewer cars than usual, because drivers know that the spaces are full and simply stay at home","No effect on traffic","Parking garages full and streets empty"],"Donald Shoup collected studies of congested downtowns and found that on average about 30 percent of cars in traffic were cruising for parking. He argued for prices that leave a few spaces free on each block."],"x":{"0":["A city removes its rule that every new apartment building must include a minimum number of parking spaces. What would you expect developers to do?","Still build parking where buyers want it, often renting it separately from homes",["Stop building any parking at all, so that every car disappears from the city within a few years","Build twice as much parking as before","Leave the land empty"],"Todd Litman writes that \"eliminating parking minimums does not eliminate parking supply; it simply allows developers to provide parking based on market demands\". It tends to lead to unbundling, so households pay only for the spaces they need."]}},"las230u12":{"0":["UN-Habitat counts a place as a slum or informal settlement if it has weak housing, crowded rooms, poor water and sanitation, or no secure right to the land. A neighborhood has solid brick houses and running water, but the families have no legal right to the land. Does it count?","Yes, because lacking a secure right to the land is enough by itself",["No, because the houses are solid and have running water, so none of the problems that matter apply","No, only crowded places count","Only if all four problems are present"],"The list uses \"or\": any one of these problems can make a settlement informal. By this measure, more than a billion people live in slums or informal settlements."],"x":{"0":["In 2001, about 924 million people lived in slums, and about 2.9 billion people lived in cities worldwide. Roughly what share of city dwellers lived in slums?","About a third",["About 3 percent, because 924 million is small compared with the whole world population","About two thirds","Almost all of them"],"UN-Habitat's The Challenge of Slums (2003) gave 924 million, about 32 percent of the world's urban population. Today it counts more than a billion."]}},"las230u13":{"1":["A 2014 Japanese report warned that about half of the country's municipalities might be at risk of disappearing by 2040. Why did it focus on young women moving away to big cities?","Future births depend on them, so when they leave, a town's population falls faster and faster",["Because young women pay most of the local taxes in rural towns, and without them the town hall has to close at once","Because young men never move away","Because cities do not need more people"],"The report, led by the former minister Hiroya Masuda, counted 896 municipalities at risk. Its key measure was the projected number of women aged 20 to 39, because they bear most children."],"x":{"0":["Between 2010 and 2020, only 47 percent of US counties gained people, but about 81 percent of metropolitan areas grew. How can both be true?","Growth gathered in counties in and around cities, while many rural counties shrank",["The census must have counted wrong, because if most metro areas grow then most counties must grow too","Every county grew a little","Metro areas lost people while rural counties grew"],"The US Census Bureau reported these figures in 2021; 86 percent of Americans lived in metro areas in 2020. Shrinking and growth happen side by side in one country."]}}}, {"las230u1":{"x":{"2":["国の都市人口がいちばんふえるのは、人口が多く、その多くがまだ農村に住んでいるとき。2018〜2050年に都市に住む人がいちばんふえそうな3か国は？","インド・中国・ナイジェリア",["日本・韓国・ドイツ","アメリカ・ブラジル・ロシア","エジプト・メキシコ・フランス"],"国連「世界都市化予測2018」は、2050年までの都市の成長の約35％をインド・中国・ナイジェリアがしめると見る。すでに都市化し、人口ののびがおそい国は、都市化する余地が少ない。"]}},"las230u3":{"4":["2016年ごろ、韓国の働き手の平均の通勤は1日約1時間で、OECD でいちばん長かった。長い通勤は生活の満足の低さと結びつく。原因にいちばんまっすぐ向かう政策は？","職場の近くに買える・借りられる家をつくる、またはそこへの速い交通をつくる",["遅刻しないように、毎朝もっと早く家を出るよう、会社がすべての働き手にくりかえし言う","都心の道だけを広くする","バスの切符をすべて値上げする"],"2016年ごろの OECD のくらべで、韓国の1日の平均の通勤は約1時間。交通と住まいは一つの問いの両面：職場まで無理のない時間で、払える家にどこで住めるか。"]},"las230u6":{"0":["こんだ都心で、道ばたの駐車はただなので、いつもほぼうまっている。そこの交通では、何が見られそう？","空きをさがして同じ所をまわる車が多く、交通の大きな割合をしめる",["運転する人は、どうせうまっていると知っているので家にいて、車がふだんより少なくなる","交通には何の影響もない","駐車ビルはいっぱいで、道はがらがら"],"シャウプは混んだ都心の調査を集め、走っている車の平均約30％が駐車場所をさがしてまわっていることを見つけた。各区画に少し空きが残る値段をつけるべきだと論じた。"],"x":{"0":["市が「新しい集合住宅には、決まった数より多くの駐車場を作らなければならない」という決まりをなくす。開発する人はどうしそう？","買う人がほしがる所には駐車場を作り、家とは別に貸すことが多くなる",["駐車場をまったく作らなくなり、数年のうちに市から車がすべて消える","前の2倍の駐車場を作る","土地を空けたままにする"],"リットマンは「最低の数の決まりをなくしても、駐車場がなくなるわけではない。市場の需要に合わせて作れるようになるだけだ」と書く。駐車場を別にする方向に進み、家族は必要な分だけはらう。"]}},"las230u12":{"0":["国連ハビタットは、弱い家、混みあった部屋、悪い水と衛生、土地への確かな権利がない、のどれかがあれば、スラムや非正規の居住地と数える。ある地区はれんがのしっかりした家で水道もあるが、家族には土地への法的な権利がない。数えられる？","はい。土地への確かな権利がないことだけで足りる",["いいえ。家はしっかりしていて水道もあるので、大事な問題はどれも当てはまらない","いいえ。混みあった所だけ","4つの問題がすべてそろったときだけ"],"決まりは「どれか」なので、一つの問題だけで非正規の居住地になる。この数え方で、スラムや非正規の居住地に住む人は10億人をこえる。"],"x":{"0":["2001年、スラムに住む人は約9億2400万人、世界の都市に住む人は約29億人だった。都市に住む人のうち、スラムに住む人はおよそどれくらい？","約3分の1",["世界の人口全体からみると9億2400万は小さいので、約3％","約3分の2","ほとんど全員"],"国連ハビタット『スラムという課題』（2003年）は、9億2400万人、世界の都市人口の約32％とした。今は10億人以上と数える。"]}},"las230u13":{"1":["2014年の日本の報告は、市区町村の約半分が2040年までに消えるおそれがあると警告した。なぜ、大都市へ出ていく若い女性に注目した？","これからの出生は若い女性にかかっていて、出ていくと町の人口はどんどん速くへるから",["農村の町では、若い女性が地元の税金のほとんどをはらっていて、いなくなると役場がすぐに閉まるから","若い男性は決して出ていかないから","都市はこれ以上人がいらないから"],"元大臣の増田寛也が中心の報告は、896の市町村を危ないとした。中心の物差しは20〜39歳の女性の数の見通し。子どもの多くを産む年代だから。"],"x":{"0":["2010〜2020年に、人口がふえたアメリカの郡は47％だけだが、都市圏は約81％が大きくなった。どうして両方が本当になる？","都市とそのまわりの郡に成長が集まり、多くの農村の郡はへったから",["都市圏の多くがふえるなら郡の多くもふえるはずなので、国勢調査の数えまちがい","すべての郡が少しずつふえた","都市圏がへり、農村の郡がふえた"],"米国国勢調査局は2021年にこの数を発表した。2020年には86％の人が都市圏に住んでいた。一つの国の中で、へる所とふえる所がならんでいる。"]}}});
// 国や社会の統計・議員の数を覚えるだけの問いを、考える問いに（2026-12-27 本人がカードで「統計と議員の数を直す」）。数字は「なぜ」に回す
TW_EDR('las230', '2027-04', {
  "las230u9": {"1":["In Korea, high-rise apartments became the homes that many middle-class families most want. A city elsewhere plans to copy only the shape of the buildings. What is the main risk?","Without good upkeep and services, the same shape may fail",["Without the same color and height, the buildings may fail","Tall buildings fail in any country that is not in Asia","Families will refuse to live above the third floor"],"About two thirds of Korean homes are apartments, while Pruitt-Igoe in St. Louis fell apart within about 15 years. Who lives there, who pays for care and how it is run matter as much as the design."]}
}, {
  "las230u9": {"1":["韓国では、高層のアパート団地が、多くの家族がいちばん住みたい家になった。よその国の市が、建物の形だけをまねしようとしている。いちばんの心配は？","手入れやサービスが足りないと、同じ形でも失敗しうること",["色や高さまで同じにしないと、同じ形でも失敗しうること","アジアでない国では、高い建物はどれも失敗すること","4階より上の部屋には、家族が住みたがらないこと"],"韓国の住まいの約3分の2がアパート。一方、セントルイスのプルーイット・アイゴーは15年ほどでこわれていった。だれが住み、だれが手入れのお金をはらい、どう運営するかも、形と同じくらい大事。"]}
});
