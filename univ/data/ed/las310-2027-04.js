/* LAS 310 気候変動の学際研究 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜280 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを18、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。各講1つ、4・6・9・13講は2つ。合わせて18。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las310u1・las310u14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm）と講ごとの文献（refs）。学習目標はもう「説明する・解釈する・くらべる・評価する」なので変えない（TW_EDG なし）
   ・講の課題：📜 原典（ティンダル『科学の断片』の「放射」（1865年のリード講演）・キーリングほか（1976年、マウナロアの二酸化炭素）・
     クロール『気候と時間』（1875年）第1章・IPCC 第6次評価報告書の第1・第2・第3作業部会の政策決定者向け要約と第1作業部会のよくある質問・
     NASA アース・オブザーバトリーの氷床コアとミランコビッチの記事・世界気象機関の2024年の発表・Our World in Data の二酸化炭素の排出と再生可能エネルギーの値下がりの記事・
     ノードハウスのノーベル賞講演（2018年）・京都議定書・パリ協定・気候変動枠組条約・モントリオール議定書とキガリ改正（オゾン事務局）・
     オールコット（2009年、近所とくらべる電気の報告）・スタンフォード哲学百科「気候の正義」（ケイニー、2020年）・ツバルとオーストラリアのファレピリ連合の共同声明・
     ナジたち（2013年、ライトの法則）・バングラデシュのサイクロン準備計画の記事と論文・オランダの「川に場所を」・ボイコフとボイコフ（2004年、つり合いという偏り）・
     IPCC の原則・菅首相の所信表明演説（2020年））と
     📘 教科書（OpenStax の Astronomy 2e 第8・10章・Chemistry 2e 14.2・Introductory Statistics 2e 6.1・6.2・12.2・Introduction to Anthropology 15.5・20.1・
     Introduction to Political Science 4.6・6.4・6.5・15.1・15.3・16.6・Principles of Managerial Accounting 11.4・13.3・Principles of Economics 3e 7.5・
     Principles of Management 2.4・Introduction to Sociology 3e 20.3 の節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書と一般向けの記事は約150語/分、
     IPCC のよくある質問は約130語/分、古い原典・論文は約120語/分、条約と IPCC の要約は約100語/分、章末の問いのページは10分）。原典・教科書は英語。
     ほかの科目で読む所はさける（アレニウス『宇宙の成り立ち』第2章の後半と IPCC 統合報告書の要約は HIS 101、ティンダルの「空の青」と「想像力の科学的な使い方」は SCI、
     Biology 2e 44.5・46.3 と Principles of Economics 3e 第12章は ECO 101・LAS 240 など、オストロムとハーディンは ECO 101、Psychology 2e 12.3・12.4 はほかの科目）。
     有料・正規の写しが見つからないもの（フット1856・アレニウス1896・ペティたち1999・レントンたち2008・ウェーバー2006・スペンスたち2012・エベリングとロッツ2015・
     マンたち1998・スターン報告・ファレピリ連合条約の本文（外務貿易省のページに届かない））は文献だけにした。
     昔の本は、その時代の見方（ティンダルの「エーテル」、クロールのまだ証明されていない仮説）もふくめて読み、今の研究とくらべる。 */
(() => {
  const ID = 'las310', ED = '2027-04', PM = 10;
  const BK = {
    as: ['OpenStax Astronomy 2e', 'https://openstax.org/books/astronomy-2e/pages/'],
    ch: ['OpenStax Chemistry 2e', 'https://openstax.org/books/chemistry-2e/pages/'],
    st: ['OpenStax Introductory Statistics 2e', 'https://openstax.org/books/introductory-statistics-2e/pages/'],
    an: ['OpenStax Introduction to Anthropology', 'https://openstax.org/books/introduction-anthropology/pages/'],
    ip: ['OpenStax Introduction to Political Science', 'https://openstax.org/books/introduction-political-science/pages/'],
    ma: ['OpenStax Principles of Managerial Accounting', 'https://openstax.org/books/principles-managerial-accounting/pages/'],
    ec: ['OpenStax Principles of Economics 3e', 'https://openstax.org/books/principles-economics-3e/pages/'],
    pm: ['OpenStax Principles of Management', 'https://openstax.org/books/principles-management/pages/'],
    so: ['OpenStax Introduction to Sociology 3e', 'https://openstax.org/books/introduction-sociology-3e/pages/'],
    en: ['OpenStax Entrepreneurship', 'https://openstax.org/books/entrepreneurship/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { rq: 'Review Questions', ex: 'Exercises', pr: 'Practice', md: 'Managerial Decision Exercises', ct: 'Critical Thinking Questions' };
  const QS = { rq: 'review-questions', ex: 'exercises', pr: 'practice', md: 'managerial-decision-exercises', ct: 'critical-thinking-questions' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 10, q, qj);
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const FAQ = 'https://www.ipcc.ch/report/ar6/wg1/downloads/faqs/IPCC_AR6_WGI_FAQs.pdf';
  const WG1 = 'https://www.ipcc.ch/report/ar6/wg1/downloads/report/IPCC_AR6_WGI_SPM.pdf';
  const WG2 = 'https://www.ipcc.ch/report/ar6/wg2/downloads/report/IPCC_AR6_WGII_SummaryForPolicymakers.pdf';
  const WG3 = 'https://www.ipcc.ch/report/ar6/wg3/downloads/report/IPCC_AR6_WGIII_SummaryForPolicymakers.pdf';
  const faq = (n, t, tj, m, q, qj) => src(`IPCC AR6 Working Group I, Frequently Asked Questions, FAQ ${n} "${t}"`, `IPCC 第6次評価報告書 第1作業部会「よくある質問」FAQ ${n}「${tj}」（英語）`, FAQ, m, q, qj);
  const D = {
    las310u1: {
      w: ['Foote set cylinders of different gases in the sun and found that the one filled with carbon dioxide heated most and cooled slowest. From this she reasoned that more of the gas in the air would mean a warmer Earth.',
        'With no greenhouse gases, the infrared heat from the ground would escape straight to space, and the Earth would settle near minus 18 °C. Greenhouse gases keep the average near 15 °C, about 33 degrees warmer.',
        'The IPCC combines physics, measurements and ancient climates. Its 2021 report gives a best estimate of about 3 °C for doubled carbon dioxide, with a likely range of 2.5 to 4 °C.',
        'Tyndall built an apparatus that sent infrared heat through tubes of gas. He found that air\'s main gases, oxygen and nitrogen, let it pass, while water vapour and carbon dioxide absorbed it strongly.',
        null],
      wj: ['フットは、いろいろな気体を入れた筒を日なたに置き、二酸化炭素の筒がいちばん熱くなり、いちばんゆっくり冷えることを見つけた。そこから、空気にこの気体が多いと地球が暖かくなると考えた。',
        '温室効果ガスがなければ、地面からの赤外線の熱はそのまま宇宙へにげ、地球は約マイナス18度におちつく。温室効果ガスが平均を約15度、つまり約33度暖かく保っている。',
        'IPCC は物理学、観測、昔の気候を組み合わせる。2021年の報告は、二酸化炭素が2倍になったときの最もありそうな値を約3度、ありそうな幅を2.5〜4度とする。',
        'ティンダルは、赤外線の熱を気体の入った管に通す装置を作った。空気の主な気体の酸素と窒素は熱を通すが、水蒸気と二酸化炭素は強く吸収することを見つけた。',
        null],
      r: {
        4: ['A classmate says, "Global warming is a new idea that came out of computer models." Which fact from this lecture answers them best?',
          'The heat-trapping effect of carbon dioxide was measured in the 1850s, and Arrhenius estimated the warming from doubled CO₂ by hand in 1896',
          ['Computers were invented in the 1850s', 'Nobody had any idea about greenhouse gases before 1988', 'Arrhenius used a supercomputer to model the climate'],
          'Foote (1856) and Tyndall (1859) measured how gases trap heat, and Arrhenius spent months calculating by hand. The core physics is older than the light bulb; models came much later and mostly refine the numbers.']
      },
      rj: {
        4: ['クラスメートが「地球温暖化は、コンピューターのモデルから出てきた新しい考えだ」と言う。この講のどの事実がいちばんよい答え？',
          '二酸化炭素が熱をとじこめるはたらきは1850年代に測られ、1896年にアレニウスが手計算で、二酸化炭素が2倍のときの温暖化を見積もった',
          ['コンピューターは1850年代に発明された', '1988年より前、温室効果ガスについてはだれも何も知らなかった', 'アレニウスはスーパーコンピューターで気候のモデルを作った'],
          'フット（1856年）とティンダル（1859年）は気体が熱をとじこめるようすを測り、アレニウスは何か月も手で計算した。物理の芯は電球より古い。モデルはずっとあとに来て、主に数字をくわしくする。']
      },
      x: [['In his lecture "Radiation" (1865), what image does Tyndall use for what water vapour does for the Earth?',
          'It takes up the heat and wraps the earth "like a warm garment", protecting it from a deadly chill',
          ['It acts like a mirror that reflects all sunlight back to space', 'It works like a chimney that carries heat away', 'It is like a hole in a roof through which heat escapes'],
          'Tyndall found that the small, invisible amount of water vapour in the air absorbs far more radiant heat than oxygen and nitrogen. Without it, he wrote, the heat from the ground would be lost to space at night.'],
        ['In Tyndall\'s table of gases, how did "carbonic acid" (carbon dioxide) compare with air in absorbing radiant heat?',
          'It absorbed hundreds of times more (972 units for every 1 unit absorbed by air)',
          ['Exactly the same as air', 'Less than air, because it is invisible', 'It reflected all the heat instead of absorbing it'],
          'Tyndall\'s gases were all transparent to light, but not to heat. Measured against air as 1, carbonic acid gave 972 and some other gases even more. Being invisible to the eye says nothing about invisible infrared.'],
        ['According to the IPCC FAQ on the Earth\'s energy budget, what has been true since at least 1970?',
          'There has been a persistent imbalance, so the climate system has been taking in more energy than it loses',
          ['Incoming and outgoing energy have been exactly balanced', 'The Earth has been losing more energy than it receives', 'The Sun has stopped changing at all'],
          'An energy budget compares energy coming in from the Sun with energy leaving as reflected light and infrared. If greenhouse gases slow the loss, the system gains energy, mostly stored in the ocean, and warms.']],
      xj: [['講演「放射」（1865年）で、ティンダルは水蒸気が地球にしていることを、どんなたとえで言う？',
          '熱を受けとり、地球を「暖かい衣服のように」つつんで、ひどい冷えから守る',
          ['すべての日光を宇宙へはね返す鏡のようにはたらく', '熱を運び去る煙突のようにはたらく', '熱がにげる屋根の穴のようなもの'],
          'ティンダルは、空気の中の少しの目に見えない水蒸気が、酸素や窒素よりはるかに多くの放射熱を吸うことを見つけた。それがなければ、夜に地面の熱は宇宙へ失われると書いた。'],
        ['ティンダルの気体の表で、「炭酸」（二酸化炭素）は、放射熱を吸う力で空気とくらべてどうだった？',
          '何百倍も多く吸った（空気の1に対して972）',
          ['空気とまったく同じ', '目に見えないので、空気より少なかった', '熱を吸わずに、すべてはね返した'],
          'ティンダルの気体はどれも光には透明だが、熱にはそうではなかった。空気を1として、炭酸は972、ほかにもっと大きい気体もあった。目に見えないことは、見えない赤外線について何も言わない。'],
        ['IPCC の地球のエネルギー収支のFAQによると、少なくとも1970年から何が続いている？',
          'ずっとつり合いがくずれていて、気候のしくみは失うより多くのエネルギーをとりこんでいる',
          ['入るエネルギーと出るエネルギーがぴったりつり合っている', '地球は受けとるより多くのエネルギーを失っている', '太陽がまったく変わらなくなった'],
          'エネルギー収支は、太陽から入るエネルギーと、はね返る光や赤外線として出ていくエネルギーをくらべる。温室効果ガスが出ていくのをおそくすると、しくみはエネルギーをため（主に海に）、暖まる。']],
      f: { tm: 'Example: "Sunlight passes through the air and warms the ground. The ground sends heat back up as invisible infrared. Gases like water vapour and carbon dioxide absorb some of it and send part back down, so the surface stays about 33 °C warmer than it would be. Tyndall showed in the lab that oxygen and nitrogen let this heat pass, while these small gases catch it. That is why adding carbon dioxide, even a few hundred parts per million, matters."',
        tmj: '例：「日光は空気を通って地面を暖める。地面は目に見えない赤外線として熱を上へ返す。水蒸気や二酸化炭素のような気体はその一部を吸い、一部を下へ返すので、地表はそれがない場合より約33度暖かい。ティンダルは実験室で、酸素と窒素はこの熱を通し、こうした少ない気体がつかまえることを示した。だから二酸化炭素を数百ppm足すことでも大事になる。」',
        refs: ['E. Foote (1856), Circumstances affecting the heat of the sun\'s rays, American Journal of Science and Arts 22, 382–383', 'S. Arrhenius (1896), On the influence of carbonic acid in the air upon the temperature of the ground, Philosophical Magazine 41, 237–276', 'S. Weart (2008), The Discovery of Global Warming, revised ed., Harvard University Press'] },
      ...RD(src('John Tyndall, "Radiation" (Rede Lecture, 1865), in Fragments of Science, sections 1–4 and 11–16', 'ジョン・ティンダル「放射」（1865年のリード講演）、『科学の断片』所収、第1〜4節と第11〜16節', GB(24527), 71,
          'How did Tyndall test whether a gas absorbs radiant heat? Copy his table entry for "carbonic acid". In section 12, why does he say water vapour matters so much for the Earth\'s temperature? In section 14, what is the link between how well a gas absorbs heat and how well it radiates it? Which of his words (such as "aether") would a scientist not use today?',
          'ティンダルは、気体が放射熱を吸うかどうかをどう確かめた？ 表の「炭酸」の数字を書きうつす。第12節で、水蒸気が地球の気温にとってなぜそれほど大事だと言う？ 第14節で、気体が熱をよく吸うことと、よく出すことは、どうつながる？ 彼の言葉のうち、今の科学者が使わないもの（「エーテル」など）はどれ？'),
        faq('1.1', 'Do we understand climate change better now compared to when the IPCC started?', 'IPCC が始まったころより、気候変動はよくわかるようになったか？', 6,
          'What could the first IPCC report in 1990 not yet confirm? Name two things that improved since then.',
          '1990年の最初の IPCC 報告は何をまだ確かめられなかった？ それからよくなったことを二つあげる。'),
        faq('7.1', 'What is the Earth\'s energy budget, and what does it tell us about climate change?', '地球のエネルギー収支とは何で、気候変動について何を教えるか？', 7,
          'Draw a simple box diagram of energy coming in and going out. Where does most of the extra energy go?',
          '入るエネルギーと出るエネルギーの簡単な箱の図をかく。よけいなエネルギーの大部分はどこへ行く？'),
        tb('as', '8.4', 'Life, Chemical Evolution, and Climate Change', '8-4-life-chemical-evolution-and-climate-change', 17,
          'How does the section explain the greenhouse effect with a car left in the sun? By how much does it say the greenhouse effect raises the Earth\'s surface temperature today?',
          'この節は、日なたに置いた車で温室効果をどう説明する？ いまの地球で、温室効果が地表の気温を何度上げていると言う？'),
        qp('as', 8, 'rq', 'Answer three review questions about Earth\'s atmosphere, then explain in two sentences why the Moon has no greenhouse effect.', '地球の大気についてのふり返りの問いを三つ答え、月に温室効果がないわけを二文で説明する。')),
      px: [['What did Eunice Foote find in 1856?', 'A cylinder of carbon dioxide in the sun grew hotter than other gases.', 'Glass cylinders.'],
        ['What would the Earth\'s average temperature be without a greenhouse effect?', 'About minus 18 °C, instead of about 15 °C.', 'About 33 degrees colder.'],
        ['What did Tyndall measure in 1859?', 'How gases such as water vapour and carbon dioxide absorb infrared heat.', 'Tubes of gas.'],
        ['What is the IPCC\'s best estimate for warming from doubled CO₂?', 'About 3 °C, likely 2.5 to 4 °C.', 'Arrhenius said 5–6.'],
        ['Explain the greenhouse effect in three steps.', 'Sunlight warms the ground; the ground emits infrared; greenhouse gases absorb some and send part back down.', 'In, out, caught.'],
        ['Why is the core physics of climate change not new?', 'It was measured in the 1850s and estimated by hand in 1896.', 'Older than the light bulb.']],
      pxj: [['1856年にユーニス・フットは何を見つけた？', '日なたの二酸化炭素の筒が、ほかの気体より熱くなった。', 'ガラスの筒。'],
        ['温室効果がないと、地球の平均気温は？', '約15度ではなく、約マイナス18度。', '約33度低い。'],
        ['1859年にティンダルは何を測った？', '水蒸気や二酸化炭素のような気体が、赤外線の熱をどう吸うか。', '気体の管。'],
        ['二酸化炭素が2倍のときの温暖化の、IPCC の最もありそうな値は？', '約3度。ありそうな幅は2.5〜4度。', 'アレニウスは5〜6。'],
        ['温室効果を三つの段階で説明する。', '日光が地面を暖める。地面が赤外線を出す。温室効果ガスが一部を吸い、一部を下へ返す。', '入る、出る、つかまる。'],
        ['気候変動の物理の芯が新しくないのはなぜ？', '1850年代に測られ、1896年に手計算で見積もられたから。', '電球より古い。']]
    },
    las310u2: {
      w: ['Keeling\'s monthly average at Mauna Loa passed about 424 ppm in 2024. In 1958 it was about 315 ppm, and before industry about 280 ppm.',
        null,
        'Natural sinks have taken up roughly half of what we emit for decades: the ocean and land plants absorb the rest. So emissions do not vanish, but they do not all stay in the air either.',
        'Ice cores and early measurements show a pre-industrial level of about 280 ppm. Today\'s level is about 50 percent higher.',
        'When carbon dioxide dissolves in seawater it forms carbonic acid, which lowers the pH. Shell-building animals find it harder to make their shells in more acidic water.'],
      wj: ['マウナロアのキーリングの月平均は、2024年に約424ppmをこえた。1958年は約315ppm、産業の前は約280ppmだった。',
        null,
        '自然の吸収源は何十年も、出した量のおよそ半分を吸ってきた：海と陸の植物が残りを吸う。だから出したものは消えないが、全部が空気に残るのでもない。',
        '氷床コアと初期の測定は、産業の前の値を約280ppmと示す。いまの値はそれより約5割高い。',
        '二酸化炭素が海水にとけると炭酸ができ、pH が下がる。殻を作る生き物は、より酸性の水では殻を作りにくくなる。'],
      r: {
        1: ['You plot a full year of carbon dioxide readings from a station in Japan. The level falls from May to September and rises from October to April. What is the best explanation?',
          'Northern Hemisphere plants take in carbon dioxide while growing in spring and summer, and release it as leaves fall and decay',
          ['Factories in Japan close every summer', 'The measuring instrument always drifts in warm weather', 'Volcanoes erupt only in winter'],
          'The Northern Hemisphere has most of the land and forests. As they grow they take in CO₂; in autumn and winter, decay releases it. Keeling saw this "breathing" first at Mauna Loa, but any northern station shows it.']
      },
      rj: {
        1: ['日本の観測所の二酸化炭素の一年分をグラフにする。5月から9月に下がり、10月から4月に上がる。いちばんよい説明は？',
          '北半球の植物が春と夏に育ちながら二酸化炭素を吸い、葉が落ちてくさるときに出す',
          ['日本の工場が毎夏休むから', '暖かいと測る器械がいつもずれるから', '火山が冬だけ噴火するから'],
          '北半球には陸と森の大部分がある。育つときに二酸化炭素を吸い、秋と冬には、くさるときに出す。キーリングはこの「息」をマウナロアで最初に見たが、北のどの観測所でも見える。']
      },
      x: [['In their 1976 paper on Mauna Loa, what did Keeling and colleagues find about the rate of rise of carbon dioxide between 1959 and 1971?',
          'It rose about 3.4 percent overall, but the rate was not steady: it slowed in the mid-1960s and then sped up',
          ['It did not rise at all', 'It rose at exactly the same speed every year', 'It fell after 1965'],
          'The paper reports a 3.4 percent rise in the annual average, with year-to-year changes in the rate. Similar changes at the South Pole showed that the pattern was global, not local to Hawaii.'],
        ['According to the IPCC FAQ on natural carbon removal, roughly how much of human CO₂ emissions has been taken up by vegetation, soils and oceans for decades?',
          'About half',
          ['Almost all of it', 'Almost none of it', 'Exactly one tenth'],
          'Land and ocean sinks have removed about half of human emissions. The FAQ asks whether these sinks will weaken as warming continues, which would leave more CO₂ in the air.']],
      xj: [['1976年のマウナロアの論文で、キーリングたちは1959〜1971年の二酸化炭素の増え方について何を見つけた？',
          '全体で約3.4％上がったが、ペースは一定ではなかった：1960年代半ばにおそくなり、それから速くなった',
          ['まったく上がらなかった', '毎年まったく同じ速さで上がった', '1965年のあと下がった'],
          '論文は年平均の3.4％の上昇と、年ごとのペースの変化を報告する。南極点でも同じような変化があったので、この形はハワイだけでなく地球全体のものだった。'],
        ['自然の炭素の吸収についての IPCC のFAQによると、何十年も、人が出した二酸化炭素のおよそどれだけを植物・土・海が吸ってきた？',
          'およそ半分',
          ['ほとんど全部', 'ほとんどゼロ', 'ちょうど10分の1'],
          '陸と海の吸収源は人の排出のおよそ半分をとりのぞいてきた。FAQ は、温暖化が続くとこの吸収源が弱まるかを問う。弱まれば、より多くの二酸化炭素が空気に残る。']],
      f: { tm: 'Example: "The Keeling Curve has two parts. The zigzag of about 6 ppm each year is the Northern Hemisphere\'s plants breathing in and out. The steady climb from about 315 ppm in 1958 to about 424 ppm in 2024 is fossil fuel burning, because each year adds more CO₂ than plants and oceans take up. If I drew a straight trend line through the points, the seasonal zigzag would sit around it, and the line itself would bend upward because the rise is speeding up."',
        tmj: '例：「キーリング曲線には二つの部分がある。毎年約6ppmのぎざぎざは、北半球の植物の息。1958年の約315ppmから2024年の約424ppmへのたえまない上昇は化石燃料を燃やしたため。毎年、植物と海が吸うより多くの二酸化炭素が足されるから。点のまん中に傾向の線を引くと、季節のぎざぎざはそのまわりにあり、上昇が速くなっているので線そのものは上へ曲がる。」',
        refs: ['C. D. Keeling (1960), The concentration and isotopic abundances of carbon dioxide in the atmosphere, Tellus 12, 200–203', 'R. Revelle and H. E. Suess (1957), Carbon dioxide exchange between atmosphere and ocean, Tellus 9, 18–27', 'C. D. Keeling (1998), Rewards and penalties of monitoring the Earth, Annual Review of Energy and the Environment 23, 25–82'] },
      ...RD(src('C. D. Keeling, R. B. Bacastow, A. E. Bainbridge, C. A. Ekdahl, P. R. Guenther, L. S. Waterman and J. F. S. Chin (1976), Atmospheric carbon dioxide variations at Mauna Loa Observatory, Hawaii, Tellus 28', 'キーリングほか（1976年）「ハワイのマウナロア観測所での大気の二酸化炭素の変化」『テルス』第28巻（英語）', 'https://courses.seas.harvard.edu/climate/eli/Courses/EPS281r/Sources/Keeling-CO2-curve/Keeling-etal-1976.pdf', 50,
          'Read the abstract, introduction and the discussion of the seasonal cycle and long-term trend (you may skim the instrument details). What instrument did they use? By how much did the annual average rise between 1959 and 1971? Why did they compare Mauna Loa with the South Pole?',
          '要旨、はじめに、季節の変化と長い傾向の議論を読む（器械のくわしいところは流し読みでよい）。どんな器械を使った？ 1959〜1971年に年平均はどれだけ上がった？ なぜマウナロアと南極点をくらべた？'),
        src('NOAA Global Monitoring Laboratory, "Trends in Atmospheric Carbon Dioxide" (Mauna Loa)', 'アメリカ海洋大気庁 地球監視研究所「大気の二酸化炭素の傾向」（マウナロア、英語）', 'https://gml.noaa.gov/ccgg/trends/', 5,
          'Write down the latest monthly average and the value one year earlier. How much did it rise in one year?',
          'いちばん新しい月平均と、その一年前の値を書く。一年でどれだけ上がった？'),
        faq('5.1', 'Is the natural removal of carbon from the atmosphere weakening?', '大気から炭素を自然にとりのぞく力は弱まっているか？', 7,
          'Where does the half of our CO₂ that leaves the air go? Why might these sinks take up a smaller share in the future?',
          '空気から出ていく半分の二酸化炭素はどこへ行く？ これらの吸収源が、これから吸う割合が小さくなるかもしれないのはなぜ？'),
        faq('2.2', 'What is the evidence for climate change?', '気候変動の証拠は何か？', 6,
          'List four indicators besides surface temperature that the FAQ uses. Which one surprised you?',
          'FAQ が地表の気温のほかに使う指標を四つあげる。どれにおどろいた？'),
        tb('ch', '14.2', 'pH and pOH', '14-2-ph-and-poh', 15,
          'What does pH measure? If the pH of seawater falls from 8.2 to 8.1, does the hydronium ion concentration go up or down, and by roughly what factor?',
          'pH は何を測る？ 海水の pH が8.2から8.1に下がると、ヒドロニウムイオンの濃さは上がる？下がる？ およそ何倍？'),
        tb('st', '12.2', 'Scatter Plots', '12-2-scatter-plots', 4,
          'What can a scatter plot show that a table cannot? Sketch a scatter plot of year against CO₂ level using three points from this lecture.',
          '散布図は、表では見えない何を見せる？ この講の三つの点を使って、年と二酸化炭素の値の散布図をかく。'),
        qp('ch', 14, 'ex', 'Work three pH exercises, then explain in one sentence why a "small" change in pH is a large change in acidity.', 'pH の練習問題を三つ解き、pH の「小さな」変化が、なぜ酸性の大きな変化なのかを一文で説明する。'),
        qp('st', 12, 'pr', 'Work three practice problems on scatter plots and lines, then describe in one sentence what a straight line would miss in the Keeling Curve.', '散布図と直線の練習問題を三つ解き、直線ではキーリング曲線の何を見のがすかを一文で書く。')),
      px: [['What was the CO₂ level at Mauna Loa in 1958 and in 2024?', 'About 315 ppm and about 424 ppm.', 'Up about 110.'],
        ['Why does the Keeling Curve zigzag?', 'Northern plants take in CO₂ in spring and summer and release it in autumn and winter.', 'The planet breathes.'],
        ['What share of emitted CO₂ stays in the air?', 'About half.', 'Sinks take the rest.'],
        ['What was the pre-industrial CO₂ level?', 'About 280 ppm.', 'From ice cores.'],
        ['What happens to the ocean as it absorbs CO₂?', 'It becomes more acidic.', 'Carbonic acid.'],
        ['What is Keeling\'s lesson about method?', 'Long, careful, boring measurement can change what the whole world knows.', 'Every day since 1958.']],
      pxj: [['1958年と2024年のマウナロアの二酸化炭素の値は？', '約315ppmと約424ppm。', '約110上がった。'],
        ['キーリング曲線がぎざぎざなのはなぜ？', '北の植物が春と夏に二酸化炭素を吸い、秋と冬に出すから。', '地球の息。'],
        ['出した二酸化炭素のどれだけが空気に残る？', 'およそ半分。', '残りは吸収源へ。'],
        ['産業の前の二酸化炭素の値は？', '約280ppm。', '氷床コアから。'],
        ['二酸化炭素を吸うと海はどうなる？', 'より酸性になる。', '炭酸。'],
        ['方法についてのキーリングの教えは？', '長く、ていねいで、退屈な測定が、世界の知っていることを変えうる。', '1958年から毎日。']]
    },
    las310u3: {
      w: [null,
        'In the ice core record, carbon dioxide swung between about 180 ppm in the cold glacial periods and about 280–300 ppm in the warm ones, rising and falling closely with temperature.',
        'Milankovitch calculated how slow, regular changes in the Earth\'s orbit and tilt change the sunlight reaching the northern lands. These changes start each cycle; carbon dioxide and ice then amplify it.',
        'When the snow fell, the mix of heavier and lighter hydrogen and oxygen atoms in it depended on the temperature. Measuring these isotopes in each layer gives a temperature record.',
        'Natural cycles changed carbon dioxide by about 100 ppm over thousands of years. Humans have raised it by more than 140 ppm in about 150 years, far faster and to a level outside the 800,000-year range.'],
      wj: [null,
        '氷床コアの記録では、二酸化炭素は寒い氷期の約180ppmと暖かい時期の約280〜300ppmのあいだをゆれ、気温とぴったり上がり下がりした。',
        'ミランコビッチは、地球の軌道と傾きのゆっくりした規則的な変化が、北の陸地にとどく日光をどう変えるかを計算した。この変化が各サイクルを始め、二酸化炭素と氷がそれを強める。',
        '雪が降ったとき、その中の重い水素・酸素と軽い水素・酸素の割合は気温で決まった。各層のこの同位体を測ると、気温の記録になる。',
        '自然のサイクルは、何千年もかけて二酸化炭素を約100ppm変えた。人は約150年で140ppm以上上げた。ずっと速く、80万年の幅の外の値まで。'],
      r: {
        0: ['A news story says: "Carbon dioxide is higher today than at any time in the last 800,000 years." What kind of evidence makes such a claim possible?',
          'Tiny bubbles of ancient air trapped in Antarctic ice, drilled out as cores and measured layer by layer',
          ['Thermometer readings kept since the Stone Age', 'Computer models alone, with no measurements', 'Old newspaper weather reports'],
          'Snow that never melts piles up and traps air. The EPICA core at Dome C reached ice about 800,000 years old, so scientists can measure the ancient atmosphere directly and compare it with today\'s readings.']
      },
      rj: {
        0: ['ニュースが「二酸化炭素は、この80万年のどの時よりいま高い」と言う。どんな証拠があれば、そう言える？',
          '南極の氷にとじこめられた昔の空気の小さな泡。コアとしてほり出し、層ごとに測る',
          ['石器時代から続く温度計の記録', '測定なしのコンピューターのモデルだけ', '昔の新聞の天気の記事'],
          'とけない雪は積もり、空気をとじこめる。ドームCの EPICA のコアは約80万年前の氷にとどいたので、昔の大気を直接測り、いまの値とくらべられる。']
      },
      x: [['In Climate and Time (1875), how did James Croll think a change in the eccentricity of the Earth\'s orbit could cause a glacial epoch?',
          'Not directly, but indirectly, by setting off physical agents, above all a deflection of ocean currents',
          ['By making the Sun itself hotter and colder', 'By moving the continents every winter', 'By changing the length of the day to 48 hours'],
          'Croll admitted that eccentricity alone changes the total sunlight very little. His key idea was that it could trigger other processes, such as snow, ice and shifting ocean currents, which amplify the effect. Milankovitch later worked out the orbital calculations far more precisely.'],
        ['According to NASA Earth Observatory\'s article on Milankovitch, about how long does a cycle of the Earth\'s orbit between more elliptical and nearly circular take?',
          'Between about 90,000 and 100,000 years',
          ['About one year', 'About 1,000 years', 'About 4.5 billion years'],
          'Eccentricity, tilt and precession each change on cycles of tens of thousands of years. Together they shift how sunlight falls on the northern continents, which is why ice ages came and went over hundreds of thousands of years.']],
      xj: [['『気候と時間』（1875年）で、ジェイムズ・クロールは、地球の軌道の離心率の変化がどうやって氷河期を起こしうると考えた？',
          '直接ではなく、ほかの物理的な原因、とくに海流の向きが変わることを引き起こして、間接に',
          ['太陽そのものを熱くしたり冷たくしたりして', '大陸を毎冬動かして', '一日の長さを48時間に変えて'],
          'クロールは、離心率だけでは日光の合計はほとんど変わらないと認めた。彼のかなめの考えは、それが雪や氷や海流の変化のような、効果を強めるほかのしくみを引き起こしうるということだった。ミランコビッチがあとで、軌道の計算をずっとくわしく行った。'],
        ['NASA アース・オブザーバトリーのミランコビッチの記事によると、地球の軌道がだ円に近い形とほぼ円の形のあいだを変わるサイクルは、およそどれくらい？',
          'およそ9万〜10万年',
          ['約1年', '約1000年', '約45億年'],
          '離心率・傾き・歳差は、どれも何万年のサイクルで変わる。合わさって、北の大陸への日光の当たり方を変える。だから氷河期は何十万年のあいだに来ては去った。']],
      f: { tm: 'Example: "An ice core is a calendar and a thermometer at once. Layers count the years; isotopes in the ice give the temperature; bubbles hold the old air. The record shows that orbit changes start each ice age cycle, but carbon dioxide and ice make it much bigger. That tells us the climate is sensitive: a push of a few ppm and a few degrees in the past grew into whole ice ages. Today\'s 424 ppm is a much bigger push, made much faster."',
        tmj: '例：「氷床コアは、暦と温度計を一度に兼ねる。層が年を数え、氷の同位体が気温を、泡が昔の空気をもつ。記録は、軌道の変化が氷河期の各サイクルを始めるが、二酸化炭素と氷がそれをずっと大きくすることを示す。つまり気候は敏感だ：昔の少しの押しが、氷河期まるごとに育った。いまの424ppmは、ずっと大きな押しで、ずっと速い。」',
        refs: ['J. R. Petit et al. (1999), Climate and atmospheric history of the past 420,000 years from the Vostok ice core, Antarctica, Nature 399, 429–436', 'EPICA community members (2004), Eight glacial cycles from an Antarctic ice core, Nature 429, 623–628', 'R. B. Alley (2000), The Two-Mile Time Machine, Princeton University Press'] },
      ...RD(src('James Croll, Climate and Time in Their Geological Relations (1875), Chapter I, from "Geological Climate depending on Astronomical Causes" to the end of the chapter', 'ジェイムズ・クロール『地質学との関係で見た気候と時間』（1875年）第1章の「天文学の原因による地質の気候」から章の終わりまで', GB(62693), 38,
          'What did geologists in Croll\'s time already suspect about the cause of the glacial epoch? Copy the sentence where he says eccentricity could act "indirectly". Which part of his argument did later science keep, and which did it change?',
          'クロールの時代の地質学者は、氷河期の原因について何をすでに疑っていた？ 離心率が「間接に」はたらきうると言う文を書きうつす。彼の議論のどの部分を後の科学は残し、どこを変えた？'),
        src('NASA Earth Observatory (2005), "Paleoclimatology: The Ice Core Record"', 'NASA アース・オブザーバトリー（2005年）「古気候学：氷床コアの記録」（英語）', 'https://earthobservatory.nasa.gov/features/Paleoclimatology_IceCores', 15,
          'How do scientists tell one year\'s layer from the next? List three kinds of information a single layer can hold.',
          '科学者は一年の層と次の層をどう見分ける？ 一つの層がもちうる情報を三つあげる。'),
        src('NASA Earth Observatory (2000), "Milutin Milankovitch"', 'NASA アース・オブザーバトリー（2000年）「ミルティン・ミランコビッチ」（英語）', 'https://earthobservatory.nasa.gov/features/Milankovitch', 10,
          'Name the three orbital variations and what each one changes. For how long was his theory largely ignored, and what 1976 study changed that?',
          '軌道の三つの変化の名前と、それぞれが何を変えるかを言う。彼の理論はどれくらいのあいだほとんど無視され、1976年のどんな研究がそれを変えた？'),
        faq('1.3', 'What can past climate teach us about the future?', '過去の気候は未来について何を教えるか？', 10,
          'What do past warm periods tell us about how far sea level can eventually rise? Why are past climates not a perfect copy of today?',
          '過去の暖かい時代は、海面が最後にどこまで上がりうるかについて何を教える？ 過去の気候がいまのぴったりの写しでないのはなぜ？'),
        faq('2.1', 'The Earth\'s temperature has varied before. How is the current warming any different?', '地球の気温は前にも変わった。いまの温暖化は何がちがうのか？', 6,
          'Give the two ways the FAQ says recent warming is unusual. Answer a friend who says "the climate has always changed".',
          'FAQ が言う、最近の温暖化がふつうでない二つの点をあげる。「気候はいつも変わってきた」と言う友だちに答える。'),
        tb('an', '20.1', 'Our Challenging World Today', '20-1-our-challenging-world-today', 14,
          'When was the last glacial period, according to the section? How did it affect human ancestors? What does the section mean by the "ethnosphere"?',
          'この節によると、最後の氷期はいつ？ 人の祖先にどう影響した？ この節の言う「エスノスフィア」とは何？'),
        qp('an', 20, 'ct', 'Answer two critical thinking questions, then explain how people in the last glacial period adapted to climate change and what that does and does not tell us about today.', '批判的思考の問いを二つ答え、最後の氷期の人々が気候の変化にどう適応したか、それがいまについて何を教え、何を教えないかを説明する。')),
      px: [['How old is the oldest ice in the EPICA Dome C core?', 'About 800,000 years.', 'Eight cycles.'],
        ['Between which CO₂ levels did ice age cycles swing?', 'About 180 ppm (cold) and 280–300 ppm (warm).', 'Closely with temperature.'],
        ['What starts each ice age cycle?', 'Small regular changes in the Earth\'s orbit and tilt.', 'Milankovitch.'],
        ['How do ice cores record temperature?', 'Through the types of hydrogen and oxygen atoms in the ice.', 'Isotopes.'],
        ['What amplifies the orbital push?', 'Carbon dioxide and ice.', 'Feedbacks.'],
        ['How is today\'s rise different from natural cycles?', 'It reached about 424 ppm in about 150 years, outside the 800,000-year range.', 'Speed and size.']],
      pxj: [['EPICA ドームCのコアのいちばん古い氷は何年前？', '約80万年前。', '八つのサイクル。'],
        ['氷河期のサイクルで、二酸化炭素はどの値のあいだをゆれた？', '約180ppm（寒い）と280〜300ppm（暖かい）。', '気温とぴったり。'],
        ['氷河期の各サイクルを始めるものは？', '地球の軌道と傾きの小さな規則的な変化。', 'ミランコビッチ。'],
        ['氷床コアはどうやって気温を記録する？', '氷の中の水素と酸素の原子の種類で。', '同位体。'],
        ['軌道の押しを強めるものは？', '二酸化炭素と氷。', 'フィードバック。'],
        ['いまの上昇は自然のサイクルとどうちがう？', '約150年で約424ppmに達し、80万年の幅の外にある。', '速さと大きさ。']]
    },
    las310u4: {
      w: ['IPCC Working Group I reports that 2011–2020 was about 1.1 °C (1.09 °C) warmer than 1850–1900, and that each of the last four decades was warmer than any decade before it since 1850.',
        'At the coldest point of the last ice age, about 20,000 years ago, the global average was only about 6 °C below pre-industrial levels, yet ice sheets covered much of North America.',
        null,
        'Melting snow and sea ice expose darker ground and water that absorb more sunlight, and the heat stays near the surface. So the Arctic has warmed three to four times faster than the global average.',
        null],
      wj: ['IPCC 第1作業部会は、2011〜2020年が1850〜1900年より約1.1度（1.09度）暖かく、最近の四つの10年がどれも、1850年以来それより前のどの10年よりも暖かかったと報告する。',
        '約2万年前の最後の氷期のいちばん寒いとき、地球の平均は産業の前より約6度低いだけだったのに、氷床が北アメリカの多くをおおった。',
        null,
        'とける雪や海氷が、より多くの日光を吸う暗い地面や水を出し、熱は地表の近くにとどまる。だから北極は地球の平均の3〜4倍の速さで暖まった。',
        null],
      r: {
        2: ['In a city, a summer day above 35 °C used to come only once every few years. Now the whole range of summer temperatures shifts up by about 1 °C. What happens to those very hot days?',
          'They become much more common, because shifting the whole bell curve moves many more days into the hot tail',
          ['They become exactly 1 percent more common', 'Nothing changes, because 1 °C is too small to feel', 'They disappear, because averages and extremes always move in opposite directions'],
          'Daily temperatures form a bell curve. The far tail holds few days, so a small shift moves many ordinary days past the old extreme. That is why the IPCC finds that a heat extreme that came once in 50 years now comes almost five times as often.'],
        4: ['Someone says that a world a few degrees warmer would hardly be different from today. Which comparison from this lecture answers them best?',
          'The last ice age was only about 6 °C colder on average, yet ice sheets covered much of North America and sea level was about 120 meters lower',
          ['A day with a 6 °C difference between morning and noon', 'The difference between two cities on the same day', 'The temperature inside a refrigerator'],
          'A few degrees of global average, over all land and ocean and all seasons, is huge. The same size of change in the other direction made the world of the ice age, with sea level about 120 meters lower.']
      },
      rj: {
        2: ['ある町では、35度をこえる夏の日は数年に一度しか来なかった。いま、夏の気温の全体が約1度上へずれる。そのとても暑い日はどうなる？',
          'ずっと多くなる。ベル形の全体がずれると、ずっと多くの日が暑いはしへ移るから',
          ['ちょうど1％多くなる', '何も変わらない。1度は小さすぎて感じないから', 'なくなる。平均と極端はいつも逆に動くから'],
          '毎日の気温はベル形の曲線になる。はしにはわずかな日しかないので、少しずれるだけで、ふつうの日の多くが昔の極端をこえる。だから IPCC は、50年に一度の暑さが、いまはほぼ5倍よく来ると見る。'],
        4: ['だれかが「数度暖かい世界は、いまとほとんど変わらない」と言う。この講のどのくらべ方がいちばんよい答え？',
          '最後の氷期は平均で約6度寒いだけだったのに、氷床が北アメリカの多くをおおい、海面は約120メートル低かった',
          ['朝と昼で6度ちがう一日', '同じ日の二つの町のちがい', '冷蔵庫の中の温度'],
          '陸と海、すべての季節をならした地球の平均の数度は、とても大きい。逆向きの同じ大きさの変化が、海面が約120メートル低い氷期の世界を作った。']
      },
      x: [['The World Meteorological Organization said 2024 was about 1.55 °C above 1850–1900. Why did it say this does NOT mean the Paris Agreement goal has failed?',
          'The Paris long-term temperature goals are measured over decades, not a single year',
          ['Because the measurement was wrong', 'Because the Paris goal is 2.5 °C', 'Because 2025 was colder than 1850'],
          'The WMO combined six international datasets. One year above 1.5 °C is a warning, but the goal refers to the long-term average; the WMO also stressed that every fraction of a degree matters.'],
        ['In a normal distribution, about what share of values lie within two standard deviations of the mean, according to the empirical rule?',
          'About 95 percent',
          ['About 50 percent', 'About 68 percent', 'Exactly 100 percent'],
          'The 68-95-99.7 rule says about 68 percent lie within one standard deviation, 95 percent within two and 99.7 percent within three. So values beyond two or three standard deviations are rare, and a small shift of the mean changes how often they happen a great deal.']],
      xj: [['世界気象機関は、2024年は1850〜1900年より約1.55度高かったと言った。これがパリ協定の目標の失敗を意味しないと言ったのはなぜ？',
          'パリ協定の長い期間の気温の目標は、一年ではなく何十年で測るから',
          ['測定がまちがっていたから', 'パリの目標は2.5度だから', '2025年は1850年より寒かったから'],
          'WMO は六つの国際的なデータを合わせた。1.5度をこえる一年は警告だが、目標は長い期間の平均をさす。WMO は、一度のほんの一部でも大事だとも強調した。'],
        ['経験則によると、正規分布では、平均から標準偏差二つ分のうちに、値のおよそどれだけが入る？',
          '約95％',
          ['約50％', '約68％', 'ちょうど100％'],
          '68-95-99.7の規則では、標準偏差一つ分に約68％、二つ分に95％、三つ分に99.7％が入る。だから二つや三つ分の外の値はまれで、平均が少しずれると、その起きる回数は大きく変わる。']],
      f: { tm: 'Example: "One degree sounds small because I compare it with the change from morning to noon. But that is one place on one day. A global average over land, ocean, day, night and all seasons moves very slowly; the whole ice age was only about 6 °C colder. And damage comes from extremes: if the bell curve of daily temperatures shifts right, days that were in the far hot tail become several times more common. So I should ask not only \'how much warmer on average?\' but \'how often will the worst days come?\'"',
        tmj: '例：「1度が小さく聞こえるのは、朝から昼の変化とくらべるから。でもそれは一つの場所の一日。陸・海・昼・夜・すべての季節をならした地球の平均は、とてもゆっくり動く。氷期まるごとでも約6度寒いだけだった。そして被害は極端から来る：毎日の気温のベル形が右へずれると、暑いはしにあった日が何倍もよく来る。だから『平均で何度暖かい？』だけでなく『最悪の日はどれくらいよく来る？』と問うべきだ。」',
        refs: ['IPCC (2018), Global Warming of 1.5 °C, Special Report, Summary for Policymakers', 'J. Hansen, M. Sato and R. Ruedy (2012), Perception of climate change, PNAS 109, E2415–E2423', 'S. Seneviratne et al. (2021), Weather and climate extreme events in a changing climate, IPCC AR6 WGI Chapter 11'] },
      ...RD(src('IPCC (2021), Climate Change 2021: The Physical Science Basis, Summary for Policymakers, Section A.1–A.3 "The Current State of the Climate"', 'IPCC（2021年）『気候変動2021：自然科学的根拠』政策決定者向け要約 A.1〜A.3「気候のいまの状態」（英語）', WG1, 43,
          'Copy the first sentence of A.1. How much warmer was 2011–2020 than 1850–1900? Which changes in extremes does A.3 call "virtually certain"? Notice the confidence words (likely, very likely, virtually certain): what does each mean?',
          'A.1 の最初の文を書きうつす。2011〜2020年は1850〜1900年よりどれだけ暖かかった？ A.3 は極端のどんな変化を「ほぼ確実」とよぶ？ 確からしさの言葉（likely、very likely、virtually certain）に気をつけ、それぞれの意味を言う。'),
        src('World Meteorological Organization (2025), "WMO confirms 2024 as warmest year on record at about 1.55°C above pre-industrial level"', '世界気象機関（2025年）「2024年は記録上最も暖かい年、産業の前より約1.55度高いと確認」（英語）', 'https://wmo.int/news/media-centre/wmo-confirms-2024-warmest-year-record-about-155degc-above-pre-industrial-level', 9,
          'How many datasets did the WMO combine, and what was the margin of uncertainty? Copy the sentence explaining why one year above 1.5 °C does not mean the Paris goal has failed.',
          'WMO はいくつのデータを合わせ、不確かさの幅はどれだけだった？ 1.5度をこえた一年がパリの目標の失敗を意味しないわけを言う文を書きうつす。'),
        src('NASA Science (2019), "A Degree of Concern: Why Global Temperatures Matter"', 'NASA サイエンス（2019年）「1度の心配：地球の気温がなぜ大事か」（英語）', 'https://science.nasa.gov/earth/climate-change/a-degree-of-concern-why-global-temperatures-matter/', 17,
          'Choose three impacts the article compares at 1.5 °C and at 2 °C. Which difference of half a degree seems largest to you? What does the sea turtle example show?',
          'この記事が1.5度と2度でくらべる影響を三つえらぶ。0.5度のちがいでいちばん大きく見えるのはどれ？ ウミガメの例は何を示す？'),
        faq('11.1', 'How do changes in climate extremes compare with changes in climate averages?', '気候の極端の変化は、平均の変化とくらべてどうか？', 6,
          'For temperature, how do changes in extremes follow changes in averages? Why is precipitation different?',
          '気温では、極端の変化は平均の変化にどうついていく？ 降水はなぜちがう？'),
        tb('st', '6.1', 'The Standard Normal Distribution', '6-1-the-standard-normal-distribution', 14,
          'What is a z-score? State the 68-95-99.7 rule. If the mean of daily summer highs rises by half a standard deviation, what happens to the share of days above the old "two standard deviation" line?',
          'z スコアとは？ 68-95-99.7の規則を言う。夏の最高気温の平均が標準偏差の半分だけ上がると、昔の「標準偏差二つ分」の線をこえる日の割合はどうなる？'),
        tb('st', '6.2', 'Using the Normal Distribution', '6-2-using-the-normal-distribution', 13,
          'Work one example in the section that finds the probability above a value. Then explain in your own words why the tail of a normal curve is so sensitive to a shift of the mean.',
          'ある値より上の確率を求める例を一つ解く。それから、正規分布のはしが平均のずれにとても敏感なわけを自分のことばで説明する。'),
        qp('st', 6, 'pr', 'Work three practice problems on z-scores and probabilities, and write one sentence linking them to heat extremes.', 'z スコアと確率の練習問題を三つ解き、暑さの極端とつなげる文を一つ書く。'),
        faq('11.2', 'Will unprecedented extremes occur as a result of human-induced climate change?', '人が起こした気候変動で、前例のない極端は起きるか？', 5,
          'What does "unprecedented" mean in the FAQ? Why do record-breaking extremes become more likely as warming continues?',
          'FAQ の「前例のない」とはどういう意味？ 温暖化が続くと、記録をやぶる極端が起きやすくなるのはなぜ？')),
      px: [['How much warmer was 2011–2020 than 1850–1900?', 'About 1.1 °C.', 'IPCC 2021.'],
        ['How much colder was the last ice age on global average?', 'Only about 6 °C.', 'Ice over North America.'],
        ['Why do extremes change more than averages?', 'Shifting the whole bell curve makes the rare hot tail much more common.', 'The tail.'],
        ['How fast has the Arctic warmed?', 'Three to four times faster than the global average.', 'Ice loss.'],
        ['How much lower was sea level in the last ice age?', 'About 120 meters.', 'Water locked in ice.'],
        ['Why does one year above 1.5 °C not break the Paris goal?', 'The goal is a long-term average over about 20 years.', 'Decades, not a year.']],
      pxj: [['2011〜2020年は1850〜1900年よりどれだけ暖かかった？', '約1.1度。', 'IPCC 2021年。'],
        ['最後の氷期は地球の平均でどれだけ寒かった？', '約6度だけ。', '北アメリカに氷。'],
        ['極端が平均より大きく変わるのはなぜ？', 'ベル形の全体がずれると、まれな暑いはしがずっと多くなるから。', 'はし。'],
        ['北極はどれくらいの速さで暖まった？', '地球の平均の3〜4倍。', '氷が消える。'],
        ['最後の氷期の海面はどれだけ低かった？', '約120メートル。', '水が氷にとじこめられた。'],
        ['1.5度をこえた一年がパリの目標をやぶらないのはなぜ？', '目標は約20年の長い平均だから。', '一年ではなく何十年。']]
    },
    las310u5: {
      w: [null,
        'Bright ice and snow reflect much of the sunlight that hits them. When they melt, the darker ocean or land beneath absorbs more energy, which warms the area and melts still more ice: a reinforcing loop.',
        'AR6 combined physics, observed warming and ancient climates. These lines of evidence agree well enough to give a best estimate of 3 °C and a likely range of 2.5–4 °C, narrower than the 1.5–4.5 °C of the previous report.',
        'The capacity of air to hold water vapour rises by about 7 percent for each degree of warming. Since water vapour is itself a greenhouse gas, this is the largest amplifying feedback.',
        'A tipping point is a threshold after which a system shifts to a new state that is hard to reverse. Losing the Greenland or West Antarctic ice sheets would take centuries to millennia to undo, if it could be undone at all. A seasonal zigzag or a single hot day recovers by itself.'],
      wj: [null,
        '明るい氷と雪は、当たる日光の多くをはね返す。とけると、下の暗い海や陸がより多くのエネルギーを吸い、その場所を暖め、さらに氷をとかす：強め合う輪。',
        '第6次評価報告書は、物理学、観測された温暖化、昔の気候を組み合わせた。これらの証拠がよく合うので、最もありそうな値3度、ありそうな幅2.5〜4度が出せた。前の報告の1.5〜4.5度よりせまい。',
        '空気が水蒸気をふくめる量は、1度暖まるごとに約7％ふえる。水蒸気そのものが温室効果ガスなので、これがいちばん大きな強めるフィードバックだ。',
        'ティッピング・ポイントとは、それをこえるとしくみが新しい状態に移り、もどしにくくなる境目だ。グリーンランドや西南極の氷床を失うと、もどせるとしても何百年から何千年かかる。季節のぎざぎざや一日の暑さは、ひとりでにもとにもどる。'],
      r: {
        0: ['Two classmates argue. One says doubling carbon dioxide would warm the Earth only about 1 °C; the other says about 3 °C. How can both have a point?',
          'Doubling CO₂ alone would warm about 1.2 °C; feedbacks such as water vapour, melting ice and clouds raise the total to about 3 °C',
          ['One of them is reading Fahrenheit and the other Celsius', 'The first is talking about the Moon', 'The warming is 1 °C at night and 3 °C in the day'],
          'The direct effect of the extra CO₂ is modest. Most of the final warming comes from processes that respond to it and change it further. That is why climate sensitivity depends so much on feedbacks, especially clouds.']
      },
      rj: {
        0: ['クラスメート二人が言い合う。一人は、二酸化炭素が2倍になっても地球は約1度しか暖まらないと言い、もう一人は約3度と言う。二人ともどう正しい面がある？',
          '二酸化炭素が2倍になるだけなら約1.2度。水蒸気、とける氷、雲などのフィードバックが合計を約3度に上げる',
          ['一人は華氏、一人は摂氏で読んでいる', '一人目は月の話をしている', '温暖化は夜に1度、昼に3度'],
          'ふえた二酸化炭素の直接の効果はひかえめだ。最後の温暖化の大部分は、それに応えてさらに変えるしくみから来る。だから気候感度は、フィードバック、とくに雲に大きく左右される。']
      },
      x: [['According to the IPCC FAQ on clouds, what are scientists now more confident about?',
          'That changes in clouds will amplify, rather than offset, global warming',
          ['That clouds will stop all warming', 'That clouds have no effect on climate', 'That clouds will disappear completely by 2050'],
          'Low clouds cool by reflecting sunlight and high clouds warm by trapping heat, so the net effect was long uncertain. New observations and models over the past decade point to a net amplifying feedback, which is one reason the range of climate sensitivity narrowed.'],
        ['According to the IPCC FAQ "Will the Gulf Stream shut down?", what is expected in a warming climate?',
          'The Atlantic overturning circulation (AMOC) is expected to slow, but the Gulf Stream would not shut down totally',
          ['The Gulf Stream will reverse direction within ten years', 'Nothing in the North Atlantic will change', 'Europe will immediately enter an ice age'],
          'The FAQ separates the AMOC, which most models project to slow later this century, from the wind-driven Gulf Stream. Popular stories of a sudden shutdown and an instant ice age go beyond what the evidence shows, but a slowdown would still raise sea levels in North America and change European weather.']],
      xj: [['雲についての IPCC のFAQによると、科学者はいま何についてより自信をもっている？',
          '雲の変化が地球温暖化を打ち消すのではなく、強めること',
          ['雲がすべての温暖化を止めること', '雲は気候に何の影響もないこと', '2050年までに雲が完全になくなること'],
          '低い雲は日光をはね返して冷やし、高い雲は熱をとじこめて暖めるので、合計の効果は長く不確かだった。この10年の新しい観測とモデルは、全体として強めるフィードバックをさす。気候感度の幅がせまくなったわけの一つだ。'],
        ['IPCC のFAQ「メキシコ湾流は止まるか？」によると、温暖化する気候で何が予想される？',
          '大西洋の子午面循環（AMOC）はおそくなると予想されるが、メキシコ湾流が完全に止まることはない',
          ['メキシコ湾流は10年以内に向きが逆になる', '北大西洋は何も変わらない', 'ヨーロッパはすぐに氷河期に入る'],
          'FAQ は、多くのモデルが今世紀後半におそくなると見る AMOC と、風が動かすメキシコ湾流を分ける。急に止まってすぐ氷河期になるという話は証拠をこえるが、おそくなるだけでも北アメリカの海面は上がり、ヨーロッパの天気は変わる。']],
      f: { tm: 'Example: "Climate sensitivity is uncertain because of feedbacks, not because the greenhouse effect is in doubt. The direct effect of doubling CO₂ is about 1.2 °C. Water vapour adds the most warming, ice loss adds more, and clouds are the hardest piece. A range of 2.5–4 °C still means real risk: at the high end, and with possible tipping points such as ice sheet loss, the damage could be much worse. Uncertainty is a reason for more caution, not less."',
        tmj: '例：「気候感度が不確かなのはフィードバックのためで、温室効果がうたがわしいからではない。二酸化炭素が2倍になる直接の効果は約1.2度。水蒸気がいちばん多く足し、氷が消えるとさらに足し、雲がいちばんむずかしい。2.5〜4度の幅でも、本当の危険がある：高いほうのはしで、氷床が消えるようなティッピング・ポイントが重なれば、被害はずっと大きくなりうる。不確かさは、より用心するわけであって、用心しないわけではない。」',
        refs: ['T. M. Lenton et al. (2008), Tipping elements in the Earth\'s climate system, PNAS 105, 1786–1793', 'S. C. Sherwood et al. (2020), An assessment of Earth\'s climate sensitivity using multiple lines of evidence, Reviews of Geophysics 58', 'D. I. Armstrong McKay et al. (2022), Exceeding 1.5°C global warming could trigger multiple climate tipping points, Science 377'] },
      ...RD(src('IPCC (2021), Summary for Policymakers, Sections A.4, B.5 and C.3 (climate sensitivity, irreversible changes and low-likelihood, high-impact outcomes)', 'IPCC（2021年）政策決定者向け要約 A.4・B.5・C.3（気候感度、もどせない変化、起きにくいが影響の大きい結果）（英語）', WG1, 39,
          'In A.4, what is the very likely range of equilibrium climate sensitivity, and how did the likely range change from the previous report? Which changes does B.5 call irreversible for centuries to millennia? Give two examples of "low-likelihood, high-impact" outcomes in C.3.',
          'A.4 で、平衡気候感度のほぼ確かな幅はいくつ？ ありそうな幅は前の報告からどう変わった？ B.5 が何百年から何千年もどせないとよぶ変化はどれ？ C.3 の「起きにくいが影響の大きい」結果の例を二つあげる。'),
        faq('7.2', 'Clouds – What is the role in a warming climate?', '雲：温暖化する気候での役わりは？', 7,
          'Why do low and high clouds push in opposite directions? What new evidence changed the assessment?',
          '低い雲と高い雲が逆向きにはたらくのはなぜ？ どんな新しい証拠が評価を変えた？'),
        faq('7.3', 'What is equilibrium climate sensitivity and how does it relate to future warming?', '平衡気候感度とは何で、これからの温暖化とどう関係するか？', 9,
          'Why do some new models run "hotter" than the IPCC assessed range, and why did the IPCC not simply average all models?',
          '新しいモデルのいくつかが IPCC の評価した幅より「暑く」出るのはなぜ？ IPCC がすべてのモデルを単に平均しなかったのはなぜ？'),
        faq('5.2', 'Can thawing permafrost substantially increase global warming?', '永久凍土がとけると、地球温暖化を大きくふやすか？', 7,
          'How much carbon does Arctic permafrost hold compared with the atmosphere? Does the FAQ expect "runaway" warming from it?',
          '北極の永久凍土は大気とくらべてどれだけ炭素をもつ？ FAQ は、それによる「暴走」の温暖化を予想する？'),
        faq('9.3', 'Will the Gulf Stream shut down?', 'メキシコ湾流は止まるか？', 9,
          'What is the difference between the Gulf Stream and the AMOC? What would a slower AMOC mean for North America and Europe?',
          'メキシコ湾流と AMOC はどうちがう？ AMOC がおそくなると、北アメリカとヨーロッパにとって何を意味する？'),
        tb('as', '10.3', 'The Massive Atmosphere of Venus', '10-3-the-massive-atmosphere-of-venus', 9,
          'Explain the runaway greenhouse effect step by step. Why does the section call it irreversible once the water is gone? Does it say the same could happen on Earth?',
          '暴走温室効果を順を追って説明する。水がなくなると、なぜもどせないと言う？ 地球にも同じことが起こりうると言っている？'),
        qp('as', 10, 'rq', 'Answer three review questions on Venus and Mars, then compare one feedback on Venus with one feedback on Earth.', '金星と火星のふり返りの問いを三つ答え、金星のフィードバック一つと地球のフィードバック一つをくらべる。'),
        faq('9.1', 'Can continued melting of the Greenland and Antarctic ice sheets be reversed? How long would it take for them to grow back?', 'グリーンランドと南極の氷床がとけ続けるのを、もとにもどせるか？ もどるのにどれくらいかかるか？', 7,
          'Why would the ice sheets take far longer to grow back than to melt? What does this mean for the idea of a "tipping point"?',
          '氷床がもどるのに、とけるよりずっと長くかかるのはなぜ？ これは「ティッピング・ポイント」の考えにとって何を意味する？')),
      px: [['How much would doubled CO₂ warm without feedbacks?', 'About 1.2 °C.', 'Direct effect.'],
        ['Why does melting ice cause more warming?', 'Darker ocean and land absorb more sunlight than white ice.', 'Albedo.'],
        ['What is the IPCC\'s likely range for climate sensitivity (2021)?', '2.5 to 4 °C, best estimate 3 °C.', 'Narrower than before.'],
        ['How much more moisture does warmer air hold per degree?', 'About 7 percent.', 'Water vapour feedback.'],
        ['Name a candidate tipping point.', 'Loss of the Greenland or West Antarctic ice sheets (also permafrost thaw, a slower Atlantic current).', 'Hard to reverse.'],
        ['What is the largest source of uncertainty in climate sensitivity?', 'How clouds will change.', 'Low cool, high warm.']],
      pxj: [['フィードバックがないと、二酸化炭素が2倍で何度暖まる？', '約1.2度。', '直接の効果。'],
        ['氷がとけると温暖化がふえるのはなぜ？', '暗い海と陸は、白い氷より多くの日光を吸うから。', 'アルベド。'],
        ['IPCC（2021年）の気候感度のありそうな幅は？', '2.5〜4度。最もありそうな値は3度。', '前よりせまい。'],
        ['暖かい空気は1度あたり、どれだけ多く水分をふくめる？', '約7％。', '水蒸気のフィードバック。'],
        ['ティッピング・ポイントの候補を一つあげる。', 'グリーンランドや西南極の氷床が消えること（永久凍土がとける、大西洋の流れがおそくなる、も）。', 'もどしにくい。'],
        ['気候感度でいちばん大きな不確かさは？', '雲がどう変わるか。', '低いと冷やし、高いと暖める。']]
    },
    las310u6: {
      w: ['By cumulative emissions since about 1750, the United States is first with roughly a quarter of the total, because it industrialized early and has emitted heavily for longer than any other country. China, now the largest annual emitter, has about 15 percent of the cumulative total.',
        null,
        'Scientists estimated in 2025 that about 130 billion tonnes of CO₂ could still be emitted for a 50 percent chance of 1.5 °C. At about 40 billion tonnes a year, that is roughly three years.',
        'China\'s emissions grew fast with its industry and population and now make up about 30 percent of the world total each year, more than the next several emitters combined.',
        null],
      wj: ['1750年ごろからの累積排出では、アメリカが全体のおよそ4分の1で1位だ。早く産業化し、どの国より長く多く出してきたから。いま毎年いちばん多く出す中国は、累積ではおよそ15％。',
        null,
        '科学者は2025年に、1.5度を50％の確率で守るには、あと約1300億トンの二酸化炭素しか出せないと見積もった。年に約400億トンなら、およそ3年分だ。',
        '中国の排出は産業と人口とともに速くふえ、いまは毎年世界の約30％をしめる。次のいくつかの国を合わせたより多い。',
        null],
      r: {
        1: ['Country A has emitted 5 billion tonnes of CO₂ a year for the last 20 years. Country B has emitted 3 billion tonnes a year for the last 150 years. Which has caused more of today\'s warming, and why?',
          'Country B, because CO₂ stays in the air for centuries and warming tracks the total ever emitted (about 450 vs 100 billion tonnes)',
          ['Country A, because only this year\'s emissions cause warming', 'Neither, because old CO₂ disappears within a week', 'They have caused exactly the same warming'],
          'Warming is roughly proportional to cumulative CO₂ emissions. 3 × 150 = 450 billion tonnes is far more than 5 × 20 = 100. That is why historical responsibility is measured with cumulative, not annual, numbers.'],
        4: ['At a climate meeting, a delegate says that their country\'s total emissions are large, but each of its people emits far less than people in rich countries. Which way of counting supports this argument?',
          'Emissions per person (per capita)',
          ['Annual national totals only', 'Emissions from a single power plant', 'The remaining carbon budget for 1.5 °C'],
          'Per-capita emissions divide a country\'s total by its population. An average person in India emits about 2 tonnes of CO₂ a year, against about 14 in the United States, even though India\'s national total is large. Each count supports a different argument about fairness.']
      },
      rj: {
        1: ['A国はこの20年、毎年50億トンの二酸化炭素を出してきた。B国はこの150年、毎年30億トンを出してきた。いまの温暖化をより多く起こしたのはどちらで、なぜ？',
          'B国。二酸化炭素は何百年も空気に残り、温暖化はこれまでに出した合計にそうから（約4500億トン対1000億トン）',
          ['A国。今年の排出だけが温暖化を起こすから', 'どちらでもない。古い二酸化炭素は一週間で消えるから', 'ちょうど同じだけ起こした'],
          '温暖化は累積の二酸化炭素の排出にほぼ比例する。3×150＝4500億トンは、5×20＝1000億トンよりずっと多い。だから歴史の責任は、年ではなく累積の数で測る。'],
        4: ['気候の会議で、ある代表が「わが国の排出の合計は大きいが、国民一人ひとりは豊かな国の人よりずっと少なく出している」と言う。この議論を支える数え方はどれ？',
          '一人あたりの排出',
          ['国の年の合計だけ', '一つの発電所の排出', '1.5度のための残りの炭素予算'],
          '一人あたりの排出は、国の合計を人口でわる。インドの平均的な人は年に約2トンの二酸化炭素を出し、アメリカは約14トンだ。インドの国の合計は大きいのに。数え方ごとに、公平についての別の議論を支える。']
      },
      x: [['According to IPCC Working Group I, how much CO₂ did humans emit in total between 1850 and 2019, and how large was the remaining budget from 2020 for a 50 percent chance of 1.5 °C?',
          'About 2,390 billion tonnes emitted, and about 500 billion tonnes remaining from the start of 2020',
          ['About 50 billion emitted, and an unlimited budget remaining', 'About 2,390 billion emitted, and nothing remaining in 2020', 'About 10 billion emitted, and about 10,000 billion remaining'],
          'The 2021 report gives 2,390 ± 240 billion tonnes for 1850–2019 and 500 billion tonnes left from 2020 for a 50 percent chance. At about 40 billion tonnes a year, most of that was used by the mid-2020s, which is why the 2025 estimate was only about 130 billion tonnes.'],
        ['According to IPCC Working Group III, what share of global household emissions comes from the 10 percent of households with the highest per capita emissions?',
          'A disproportionately large share',
          ['Exactly 10 percent, the same as their share of households', 'Almost none', 'Less than the poorest 10 percent'],
          'The report finds that the top 10 percent of households by emissions contribute far more than 10 percent. So inequality in emissions exists within countries as well as between them, and fairness debates must look inside nations too.']],
      xj: [['IPCC 第1作業部会によると、1850〜2019年に人が出した二酸化炭素の合計はどれだけで、2020年からの、1.5度を50％で守る残りの予算はどれだけだった？',
          '約2兆3900億トンを出し、2020年の初めから残りは約5000億トン',
          ['約500億トンを出し、予算はかぎりなく残る', '約2兆3900億トンを出し、2020年に残りはゼロ', '約100億トンを出し、約10兆トン残る'],
          '2021年の報告は、1850〜2019年を2兆3900億±2400億トン、50％の確率で2020年からの残りを5000億トンとする。年に約400億トンなら、その多くは2020年代半ばまでに使われる。だから2025年の見積もりは約1300億トンだけだった。'],
        ['IPCC 第3作業部会によると、一人あたりの排出が最も多い10％の家庭は、世界の家庭の排出のどれだけを出す？',
          'つり合わないほど大きな割合',
          ['ちょうど10％。家庭の数の割合と同じ', 'ほとんどゼロ', 'いちばん貧しい10％より少ない'],
          '報告は、排出の上位10％の家庭が10％よりずっと多くを出すと見る。だから排出の不平等は国と国のあいだだけでなく国の中にもあり、公平の議論は国の中も見なければならない。']],
      f: { tm: 'Example: "If someone says \'Country X is the biggest polluter\', I ask: by which count? By annual emissions it is China, about 30 percent. By cumulative emissions since 1750 it is the United States, about a quarter, and cumulative emissions are what set today\'s warming. By emissions per person, the US is about 14 tonnes, Korea about 12, China and Japan about 8, India about 2. The carbon budget turns this into a question about the future: with only a few years of current emissions left for 1.5 °C, who should cut first and fastest?"',
        tmj: '例：「だれかが『X国がいちばんの汚染国だ』と言ったら、どの数え方で？と聞く。年の排出なら中国で約30％。1750年からの累積ならアメリカで約4分の1。いまの温暖化を決めるのは累積だ。一人あたりなら、アメリカ約14トン、韓国約12、中国と日本約8、インド約2。炭素予算はこれを未来の問いに変える：1.5度にはいまの排出であと数年分しかないなら、だれが先に、速くへらすべきか？」',
        refs: ['P. Friedlingstein et al. (2025), Global Carbon Budget 2024, Earth System Science Data 17, 965–1039', 'H. D. Matthews (2016), Quantifying historical carbon and climate debts among nations, Nature Climate Change 6, 60–64', 'L. Chancel (2022), Global carbon inequality over 1990–2019, Nature Sustainability 5, 931–938'] },
      ...RD(src('Hannah Ritchie and Max Roser, "CO₂ emissions", Our World in Data', 'ハンナ・リッチー、マックス・ローザー「二酸化炭素の排出」Our World in Data（英語）', 'https://ourworldindata.org/co2-emissions', 25,
          'What four ways of comparing emissions does the page name? Use its charts to find the per-capita emissions of Korea, Japan and one country of your choice. Why can countries with similar living standards have very different per-capita emissions?',
          'このページがあげる排出のくらべ方を四つあげる。グラフで韓国、日本、自分でえらんだ国一つの一人あたりの排出を見つける。暮らしの水準が近い国で、一人あたりの排出が大きくちがうことがあるのはなぜ？'),
        src('IPCC (2021), Summary for Policymakers, Section D.1 "Limiting Future Climate Change" (carbon budgets)', 'IPCC（2021年）政策決定者向け要約 D.1「これからの気候変動をおさえる」（炭素予算）（英語）', WG1, 19,
          'Copy the first sentence of D.1. How much CO₂ was emitted in 1850–2019? Read the table of remaining carbon budgets: how does the budget change between a 50 percent and an 83 percent chance?',
          'D.1 の最初の文を書きうつす。1850〜2019年にどれだけ二酸化炭素が出された？ 残りの炭素予算の表を読む：50％と83％の確率で、予算はどう変わる？'),
        faq('5.4', 'What are carbon budgets?', '炭素予算とは何か？', 12,
          'Why can a remaining carbon budget be defined at all? Which "choices and value judgments" does the FAQ say must be made to estimate it?',
          'そもそも残りの炭素予算を定められるのはなぜ？ 見積もるためにどんな「選択と価値判断」が要ると FAQ は言う？'),
        src('IPCC (2022), Climate Change 2022: Mitigation of Climate Change, Summary for Policymakers, Section B.3 (regional contributions)', 'IPCC（2022年）『気候変動2022：気候変動の緩和』政策決定者向け要約 B.3（地域ごとの寄与）（英語）', WG3, 16,
          'What were average global per-capita GHG emissions in 2019, and what was the range across regions? What does B.3 say about the top 10 percent of households? How many countries have cut emissions for more than ten years?',
          '2019年の世界の一人あたりの温室効果ガスの排出の平均と、地域ごとの幅は？ B.3 は上位10％の家庭について何と言う？ 10年をこえて排出をへらし続けた国はいくつ？'),
        tb('ma', '13.3', 'Discuss Examples of Major Sustainability Initiatives', '13-3-discuss-examples-of-major-sustainability-initiatives', 15,
          'Name the three reporting frameworks the section describes. What does "materiality" mean, and why does it matter for which emissions a company reports?',
          'この節があげる三つの報告の枠組みの名前を言う。「重要性（マテリアリティ）」とは何で、会社がどの排出を報告するかになぜ関係する？'),
        src('IPCC (2022), Mitigation of Climate Change, Summary for Policymakers, Section B.1 (emission trends 2010–2019)', 'IPCC（2022年）気候変動の緩和、政策決定者向け要約 B.1（2010〜2019年の排出の傾向）（英語）', WG3, 17,
          'How did total net GHG emissions change in 2010–2019? What share of historical cumulative CO₂ emissions since 1850 had occurred by 2019, and how much of it happened after 1990?',
          '2010〜2019年に温室効果ガスの正味の排出の合計はどう変わった？ 1850年からの歴史の累積の二酸化炭素のうち、2019年までに出たのはどれだけで、そのどれだけが1990年のあと？'),
        faq('4.2', 'How quickly would we see the effects of reducing carbon dioxide emissions?', '二酸化炭素の排出をへらすと、その効果はどれくらい早く見えるか？', 5,
          'Why would the effect of cutting emissions on global temperature take a couple of decades to show clearly? Which changes would we notice sooner?',
          '排出をへらしても、地球の気温への効果がはっきり見えるまでに20年ほどかかるのはなぜ？ より早く気づく変化は何？')),
      px: [['By cumulative emissions since 1750, which country is first?', 'The United States, with roughly a quarter.', 'History.'],
        ['Why do cumulative emissions matter?', 'CO₂ stays for centuries, and warming is roughly proportional to the total ever emitted.', 'Total, not yearly.'],
        ['How long would the remaining 1.5 °C budget last at today\'s rate (2025 estimate)?', 'About three years.', '130 ÷ 40.'],
        ['Which country is the largest annual emitter?', 'China, about 30 percent.', 'This year.'],
        ['About how much CO₂ does an average person in India emit each year?', 'About 2 tonnes.', 'Per capita.'],
        ['Why is there no single right number for "who emitted"?', 'Annual, cumulative and per-person counts each support a different fairness argument.', 'Ask which count.']],
      pxj: [['1750年からの累積排出で1位の国は？', 'アメリカ。およそ4分の1。', '歴史。'],
        ['累積排出が大事なのはなぜ？', '二酸化炭素は何百年も残り、温暖化はこれまでの合計にほぼ比例するから。', '年でなく合計。'],
        ['いまのペースで、1.5度の残りの予算は何年もつ（2025年の見積もり）？', '約3年。', '130÷40。'],
        ['毎年いちばん多く出す国は？', '中国。約30％。', '今年。'],
        ['インドの平均的な人は年に約どれだけ二酸化炭素を出す？', '約2トン。', '一人あたり。'],
        ['「だれが出したか」に正しい数が一つではないのはなぜ？', '年・累積・一人あたりの数が、それぞれ別の公平の議論を支えるから。', 'どの数え方か聞く。']]
    },
    las310u7: {
      w: ['An externality is a cost or benefit that falls on someone outside a deal. The buyer and seller of gasoline do not pay for the climate damage that falls on other people, now and in the future, so the market price is too low.',
        null,
        'Both used similar economics but chose different discount rates. Nordhaus\'s fairly high rate gives future damage less weight, so the best price starts low and rises; Stern\'s very low rate treats future people almost equally, so strong action now looks worth it.',
        'A cap-and-trade system fixes the total amount of emissions and issues permits up to that cap. Firms that can cut cheaply sell spare permits to firms for which cutting is expensive, so the market finds the price.',
        'China\'s national emissions trading system started in 2021 with the power sector, which emits so much that it became the largest system in the world by emissions covered.'],
      wj: ['外部性とは、取り引きの外にいる人にかかる費用や利益だ。ガソリンの買い手と売り手は、いまと未来のほかの人にかかる気候の被害をはらわないので、市場の値段は低すぎる。',
        null,
        '二人とも似た経済学を使ったが、ちがう割引率をえらんだ。ノードハウスのやや高い率は未来の被害を軽く見るので、最もよい値段は低く始まって上がる。スターンのとても低い率は未来の人をほぼ同じに扱うので、いま強く動くことが見合うように見える。',
        'キャップ・アンド・トレードは、排出の合計を決め、その上限まで許可証を出す。安くへらせる会社は、へらすのが高くつく会社に余った許可証を売るので、市場が値段を見つける。',
        '中国の全国の排出量取引は2021年に電力部門から始まった。電力部門はとても多く出すので、対象の排出の量で世界最大の制度になった。'],
      r: {
        1: ['A government wants companies to cut emissions and also wants them to know exactly what each tonne will cost them next year. Which tool fits best?',
          'A carbon tax, because it sets the price directly (the total amount cut is then less certain)',
          ['An emissions trading system, because it fixes the price in law', 'A ban on reporting emissions', 'Paying companies more the more they emit'],
          'A carbon tax fixes the price and lets the quantity adjust; a cap-and-trade system fixes the quantity and lets the price move. Sweden chose a tax in 1991; the EU, Korea and China chose trading systems. Each gives certainty about a different thing.']
      },
      rj: {
        1: ['政府は会社に排出をへらしてほしく、来年1トンあたりいくらかかるかを会社に正確に知ってほしい。いちばん合う道具は？',
          '炭素税。値段を直接決めるから（そのかわり、へる量の合計はより不確か）',
          ['排出量取引。法律で値段を決めるから', '排出の報告を禁止する', '多く出すほど会社にお金をはらう'],
          '炭素税は値段を決め、量が合わせて動く。キャップ・アンド・トレードは量を決め、値段が動く。スウェーデンは1991年に税をえらび、EU・韓国・中国は取引をえらんだ。それぞれ、確かにするものがちがう。']
      },
      x: [['In his 2018 Nobel lecture, what optimal carbon price did Nordhaus report from the standard version of his DICE model (DICE-2016R3)?',
          'About $36 per ton of CO₂',
          ['About $0, because no price is needed', 'About $3,600 per ton', 'He refused to give any number'],
          'Nordhaus explains the social cost of carbon as a "shadow price" from his integrated model. The standard run gives $36 per ton, but he stresses that the number changes a lot with the temperature target, damage estimates and discounting.'],
        ['According to IPCC Working Group III, where carbon pricing has been used, what has it done well and where has it been weaker on its own?',
          'It has encouraged low-cost emission cuts, but has been less effective at prevailing prices in pushing the higher-cost measures needed for deeper cuts',
          ['It has had no effect anywhere', 'It has solved climate change by itself', 'It has only increased emissions'],
          'The report finds that economic instruments have reduced emissions, especially the cheap cuts. Deeper reductions also need regulation, innovation policy and higher prices, which is why the report speaks of "policy packages".']],
      xj: [['2018年のノーベル賞講演で、ノードハウスは DICE モデルの標準版（DICE-2016R3）から、どんな最適な炭素の値段を報告した？',
          '二酸化炭素1トンあたり約36ドル',
          ['約0ドル。値段は要らないから', '1トンあたり約3600ドル', '数をまったく示さなかった'],
          'ノードハウスは炭素の社会的費用を、統合モデルからの「影の価格」として説明する。標準の計算では1トン36ドルだが、気温の目標、被害の見積もり、割引で数が大きく変わると強調する。'],
        ['IPCC 第3作業部会によると、炭素の値段づけを使ったところで、それは何をうまくやり、それだけでは何が弱かった？',
          '安くへらせる排出の削減をうながしたが、当時の値段では、より深い削減に要る高くつく手段をおし進める力は弱かった',
          ['どこでも効果がなかった', 'それだけで気候変動を解決した', '排出をふやしただけだった'],
          '報告は、経済の道具が排出を、とくに安い削減をへらしたと見る。より深い削減には規制、技術革新の政策、より高い値段も要る。だから報告は「政策の組み合わせ」と言う。']],
      f: { tm: 'Example: "A carbon price makes the buyer of fossil fuel pay for harm that would otherwise fall on others, so cleaner choices look cheaper. The hard question is the level. If I discount the future heavily, a tonne of CO₂ that causes damage in 80 years looks almost free today; if I barely discount, it looks expensive. Nordhaus and Stern used the same kind of math but different weights for future people. So choosing a carbon price is partly an ethical choice about how much our grandchildren count."',
        tmj: '例：「炭素の値段は、化石燃料の買い手に、ほうっておけばほかの人にかかる害をはらわせるので、きれいなえらび方が安く見える。むずかしいのは高さだ。未来を強く割り引くと、80年後に害を出す1トンの二酸化炭素は、いまほとんどただに見える。ほとんど割り引かないと高く見える。ノードハウスとスターンは同じ種類の数学を使ったが、未来の人の重みがちがった。だから炭素の値段をえらぶのは、一部は、孫の世代をどれだけ数に入れるかという倫理の選択だ。」',
        refs: ['A. C. Pigou (1920), The Economics of Welfare, Macmillan', 'N. Stern (2007), The Economics of Climate Change: The Stern Review, Cambridge University Press', 'World Bank, State and Trends of Carbon Pricing (annual report)'] },
      ...RD(src('William D. Nordhaus, "Climate Change: The Ultimate Challenge for Economics", Nobel Prize Lecture (2018), from the beginning through "The Conundrum of Discounting"', 'ウィリアム・ノードハウス「気候変動：経済学の究極の挑戦」ノーベル賞講演（2018年）の最初から「割引のなぞ」まで（英語）', 'https://www.nobelprize.org/uploads/2018/10/nordhaus-lecture.pdf', 53,
          'Why does Nordhaus call climate change a "global public good" problem? What is an integrated assessment model? Explain the "social cost of carbon" in your own words. What two discount concepts does he say are often confused?',
          'ノードハウスはなぜ気候変動を「地球規模の公共財」の問題とよぶ？ 統合評価モデルとは何？ 「炭素の社会的費用」を自分のことばで説明する。よく混同されると彼が言う二つの割引の考えは何？'),
        src('Simon Caney, "Climate Justice", Stanford Encyclopedia of Philosophy (2020), Sections 3.1–3.3 (future generations)', 'サイモン・ケイニー「気候の正義」スタンフォード哲学百科（2020年）3.1〜3.3（未来の世代）（英語）', 'https://plato.stanford.edu/entries/justice-climate/', 22,
          'What principles of intergenerational justice does 3.1 describe? What are the components of a social discount rate in 3.2, and which one do many philosophers object to, and why? Pick one objection from 3.3 and answer it.',
          '3.1 は世代をこえる正義のどんな原則をえがく？ 3.2 の社会的割引率はどんな部分からなり、多くの哲学者が反対するのはどの部分で、なぜ？ 3.3 から反論を一つえらび、それに答える。'),
        src('IPCC (2022), Mitigation of Climate Change, Summary for Policymakers, Section E.4 (regulatory and economic instruments)', 'IPCC（2022年）気候変動の緩和、政策決定者向け要約 E.4（規制と経済の道具）（英語）', WG3, 8,
          'What does E.4 say carbon pricing has done well, and where has it been less effective? How can revenue from carbon taxes or permit auctions address equity?',
          'E.4 は、炭素の値段づけが何をうまくやり、どこで効果が弱かったと言う？ 炭素税や許可証のせりの収入で、公平をどう扱える？'),
        tb('ma', '11.4', 'Use Discounted Cash Flow Models to Make Capital Investment Decisions', '11-4-use-discounted-cash-flow-models-to-make-capital-investment-decisions', 25,
          'How is net present value calculated? Work one example. Then recalculate it in your head with a much higher discount rate: does a project whose benefits come far in the future look better or worse?',
          '正味現在価値はどう計算する？ 例を一つ解く。それから、ずっと高い割引率で頭の中で計算しなおす：利益がずっと先に来る計画は、よく見える？悪く見える？')),
      px: [['What is an externality?', 'A cost or benefit that falls on people outside the deal.', 'Climate damage from gasoline.'],
        ['Which country has had a carbon tax since 1991?', 'Sweden.', 'Over 100 euros per tonne.'],
        ['Why did Nordhaus and Stern recommend different carbon prices?', 'They used different discount rates.', 'Weight of the future.'],
        ['How does emissions trading work?', 'A total cap, with permits that companies buy and sell.', 'Quantity fixed.'],
        ['Which is the largest trading system by emissions covered?', 'China\'s, started in 2021.', 'Power sector.'],
        ['What is the social cost of carbon?', 'The damage caused by emitting one more tonne of CO₂.', 'The right price.']],
      pxj: [['外部性とは？', '取り引きの外の人にかかる費用や利益。', 'ガソリンの気候の被害。'],
        ['1991年から炭素税がある国は？', 'スウェーデン。', '1トン100ユーロこえ。'],
        ['ノードハウスとスターンがちがう炭素の値段をすすめたのはなぜ？', 'ちがう割引率を使ったから。', '未来の重み。'],
        ['排出量取引はどうはたらく？', '合計の上限を決め、会社が許可証を売り買いする。', '量を決める。'],
        ['対象の排出で最大の取引制度は？', '2021年に始まった中国の制度。', '電力部門。'],
        ['炭素の社会的費用とは？', '二酸化炭素をもう1トン出すことによる被害。', '正しい値段。']]
    },
    las310u8: {
      w: ['A free rider enjoys a shared benefit without paying for it. A stable climate benefits every country whether or not it cuts its own emissions, so each is tempted to let others do the cutting.',
        'CFCs came from a few products made by a few companies, substitutes were ready, and a fund helped poorer countries switch. Carbon dioxide comes from electricity, steel, cement, transport and farming almost everywhere.',
        'Under the Paris Agreement each country writes its own nationally determined contribution and must communicate a new one every five years, informed by a global stocktake. The idea is to raise ambition step by step.',
        null,
        'Kyoto gave binding targets only to developed (Annex I) countries, about 5 percent below 1990 levels for 2008–2012. Large and growing emitters had no targets, the United States never ratified it, and Canada later withdrew.'],
      wj: ['ただ乗りする人は、共有の利益を、はらわずに受けとる。安定した気候は、自分の排出をへらしてもへらさなくても、どの国にも利益になるので、どの国もへらすのをほかの国にまかせたくなる。',
        'CFC は、少しの会社が作る少しの製品から出て、代わりがあり、基金が貧しい国の切りかえを助けた。二酸化炭素は、ほぼどこでも、電気、鉄、セメント、交通、農業から出る。',
        'パリ協定では、各国が自分で国が決める貢献を書き、世界全体の進みぐあいの点検を参考に、5年ごとに新しいものを出さなければならない。少しずつ目標を高めるねらいだ。',
        null,
        '京都議定書は、先進国（附属書I）にだけ、2008〜2012年に1990年より約5％下げるという拘束力のある目標をあたえた。大きく、ふえている排出国には目標がなく、アメリカは批准せず、カナダはのちにぬけた。'],
      r: {
        3: ['In the 1990s, a refrigerator maker switched from CFCs to HFCs to protect the ozone layer. Why did it face pressure to change again after 2016?',
          'HFCs do not harm ozone but are strong greenhouse gases, and the Kigali Amendment to the Montreal Protocol phases them down',
          ['HFCs turned out to destroy the ozone layer faster than CFCs', 'The Montreal Protocol was cancelled in 2016', 'Refrigerators were banned worldwide'],
          'The Kigali Amendment uses the Montreal Protocol\'s working machinery for a climate goal. Cutting HFCs may avoid up to about 0.4 °C of warming by 2100, a reminder that a solution to one problem can feed another.']
      },
      rj: {
        3: ['1990年代に、ある冷蔵庫の会社はオゾン層を守るため、CFC から HFC に切りかえた。2016年のあと、また変えるようせまられたのはなぜ？',
          'HFC はオゾンをこわさないが強い温室効果ガスで、モントリオール議定書のキガリ改正がそれを段階的にへらすから',
          ['HFC は CFC より速くオゾン層をこわすとわかったから', 'モントリオール議定書が2016年に取り消されたから', '冷蔵庫が世界中で禁止されたから'],
          'キガリ改正は、モントリオール議定書のうまく動くしくみを気候の目標に使う。HFC をへらすと、2100年までに最大で約0.4度の温暖化をさけられるかもしれない。一つの問題の解決が、別の問題を育てることがあるという教えでもある。']
      },
      x: [['Under Article 14 of the Paris Agreement, when was the first global stocktake to take place?',
          'In 2023, and every five years after that',
          ['In 1997, at Kyoto', 'Never; the Agreement has no review', 'Only once the temperature reaches 2 °C'],
          'The global stocktake checks collective progress toward the Agreement\'s goals. Its outcome is meant to inform the next round of national plans, which is how the "ratchet" of rising ambition is supposed to work.'],
        ['In his Nobel lecture, what does Nordhaus propose to overcome free-riding in climate policy?',
          'A climate club: countries that agree on a target carbon price, with penalties such as tariffs on non-members',
          ['Leaving each country to act alone with no penalties', 'Banning all international trade', 'Waiting until technology solves the problem by itself'],
          'Nordhaus argues that voluntary agreements like Kyoto and Paris suffer from free-riding. A club works when members gain from joining and non-members can be penalized at low cost to members, as in trade or military alliances.']],
      xj: [['パリ協定第14条で、最初の世界全体の進みぐあいの点検（グローバル・ストックテイク）はいつ行うことになっていた？',
          '2023年。そのあと5年ごと',
          ['1997年に京都で', '一度もない。協定に見直しはない', '気温が2度に達したときだけ'],
          'グローバル・ストックテイクは、協定の目標への全体の進みぐあいを点検する。その結果が次の各国の計画に生かされることになっていて、それが目標を少しずつ上げる「つめ車」のしくみだ。'],
        ['ノーベル賞講演で、ノードハウスは気候の政策のただ乗りをこえるために何を提案する？',
          '気候クラブ：目標の炭素の値段に合意する国々の集まりで、入らない国には関税のような罰がある',
          ['罰なしで、各国がひとりで動くのにまかせる', 'すべての国際貿易を禁止する', '技術がひとりでに問題を解くまで待つ'],
          'ノードハウスは、京都議定書やパリ協定のような自主的な合意はただ乗りに苦しむと言う。クラブは、入ると得になり、入らない国に、入る国の少ない費用で罰をあたえられるときにうまくいく。貿易や軍事の同盟のように。']],
      f: { tm: 'Example: "Ozone and climate are both global commons, but the ozone case had three advantages: few producers, ready substitutes and money for poorer countries. Climate has none of these in simple form. Kyoto tried binding targets for rich countries only and lost key players; Paris chose universal but voluntary pledges and a five-year review. Neither design yet stops free riding fully. A future design might add what Montreal had and Paris lacks: benefits for joining and costs for staying out, as in Nordhaus\'s climate club."',
        tmj: '例：「オゾンも気候も地球の共有地だが、オゾンには三つの有利さがあった：作る会社が少ない、代わりがある、貧しい国へのお金。気候にはどれも単純な形ではない。京都は豊かな国だけに拘束力のある目標をおき、大事な国をうしなった。パリはすべての国が入るが自主的な約束と5年ごとの見直しをえらんだ。どちらのしくみも、まだただ乗りを止めきれない。これからのしくみは、モントリオールにあってパリにないものを足せるかもしれない：入ると得をし、外にいると損をする。ノードハウスの気候クラブのように。」',
        refs: ['M. Olson (1965), The Logic of Collective Action, Harvard University Press', 'S. Barrett (2003), Environment and Statecraft, Oxford University Press', 'R. O. Keohane and D. G. Victor (2016), Cooperation and discord in global climate policy, Nature Climate Change 6, 570–575'] },
      ...RD(src('Paris Agreement (2015), Articles 2–4 and 13–15', 'パリ協定（2015年）第2〜4条と第13〜15条（英語）', 'https://en.wikisource.org/wiki/Paris_Agreement', 22,
          'Copy the temperature goal in Article 2. What must each Party do every five years under Article 4? What do Articles 13 (transparency) and 14 (global stocktake) add? Is anything in Article 4 a binding emissions target?',
          '第2条の気温の目標を書きうつす。第4条で、各締約国は5年ごとに何をしなければならない？ 第13条（透明性）と第14条（グローバル・ストックテイク）は何を足す？ 第4条に拘束力のある排出の目標はある？'),
        src('Kyoto Protocol (1997), Articles 3 and 17', '京都議定書（1997年）第3条と第17条（英語）', 'https://en.wikisource.org/wiki/Kyoto_Protocol', 13,
          'What target does Article 3.1 set, for whom and for which years? What does Article 17 allow? Compare this design with the Paris Agreement in two sentences.',
          '第3条1は、だれに、どの年の、どんな目標をおく？ 第17条は何をみとめる？ このしくみとパリ協定を二文でくらべる。'),
        src('William D. Nordhaus, Nobel Prize Lecture (2018), from "From National to International Policies" to the end', 'ウィリアム・ノードハウス、ノーベル賞講演（2018年）の「国の政策から国際の政策へ」から終わりまで（英語）', 'https://www.nobelprize.org/uploads/2018/10/nordhaus-lecture.pdf', 34,
          'How does Nordhaus explain the "syndrome of free-riding"? List the conditions he gives for a successful club. What are his "four steps for today"?',
          'ノードハウスは「ただ乗りの症候群」をどう説明する？ うまくいくクラブの条件をあげる。彼の「いまの四つの段階」は何？'),
        src('Ozone Secretariat (UNEP), "The Montreal Protocol on Substances that Deplete the Ozone Layer" and "Article 2A: CFCs"', '国連環境計画オゾン事務局「オゾン層を破壊する物質に関するモントリオール議定書」と「第2A条：CFC」（英語）', 'https://ozone.unep.org/treaties/montreal-protocol', 12,
          'When was the Protocol signed and when did it enter into force? Read Article 2A: what limit did it set first, and what was the base year?',
          '議定書はいつ署名され、いつ発効した？ 第2A条を読む：最初にどんな上限をおき、基準の年はいつだった？'),
        tb('ip', '6.4', 'Collective Action Problems: The Problem of Incentives', '6-4-collective-action-problems-the-problem-of-incentives', 15,
          'Define the tragedy of the commons, the free rider problem and the prisoner\'s dilemma. Which one does the section use for climate change, and why?',
          'コモンズの悲劇、ただ乗り問題、囚人のジレンマを定める。この節は気候変動にどれを使い、なぜ？'),
        tb('ip', '6.5', 'Resolving Collective Action Problems', '6-5-resolving-collective-action-problems', 19,
          'What are the three main ways to resolve a tragedy of the commons, and why is each imperfect? What did Elinor Ostrom propose? Which ways could work for the climate?',
          'コモンズの悲劇を解く三つの主な方法は何で、それぞれなぜ完全ではない？ エリノア・オストロムは何を提案した？ 気候に使えそうなのはどれ？')),
      px: [['What is a free rider in climate politics?', 'A country that enjoys others\' cuts without cutting its own.', 'Shared benefit.'],
        ['Why was the ozone problem easier?', 'Few CFC makers, substitutes existed, and rich countries funded the switch.', 'Three advantages.'],
        ['How does the Paris Agreement work?', 'Each country sets its own plan and updates it every five years.', 'Bottom-up.'],
        ['What does the Kigali Amendment cut?', 'HFCs, strong greenhouse gases.', 'Up to 0.4 °C.'],
        ['What was a weakness of Kyoto?', 'Binding targets only for rich countries; the US never ratified it.', 'Top-down, narrow.'],
        ['What is a climate club?', 'Countries agreeing on a carbon price, with penalties for non-members.', 'Nordhaus.']],
      pxj: [['気候の政治でただ乗りとは？', 'ほかの国の削減を受けとり、自分はへらさない国。', '共有の利益。'],
        ['オゾンの問題がやさしかったのはなぜ？', 'CFC を作る会社が少なく、代わりがあり、豊かな国が切りかえにお金を出したから。', '三つの有利さ。'],
        ['パリ協定はどうはたらく？', '各国が自分の計画を決め、5年ごとに新しくする。', '下から上へ。'],
        ['キガリ改正は何をへらす？', '強い温室効果ガスの HFC。', '最大0.4度。'],
        ['京都議定書の弱さは？', '拘束力のある目標が豊かな国だけで、アメリカは批准しなかった。', '上から、せまい。'],
        ['気候クラブとは？', '炭素の値段に合意し、入らない国に罰をあたえる国々。', 'ノードハウス。']]
    },
    las310u9: {
      w: [null,
        'Opower\'s home energy reports compared each household\'s electricity use with similar neighbours and added simple tips. In a randomized study, this cut use by about 2 percent, small per home but large across millions of homes.',
        'A default is what you get if you do nothing. Most people stay with the pre-selected option, so making green electricity the default raised the share choosing it roughly tenfold in a 2015 experiment.',
        null,
        'Strong fear messages can make people feel powerless, and people who feel they can do nothing tend to look away. Concrete, local, doable actions work better because they give a sense of control.'],
      wj: [null,
        'オーパワーの家庭のエネルギー報告は、各家の電気の使い方を似た近所とくらべ、簡単なこつをそえた。ランダムな研究で、使用を約2％へらした。一軒では小さいが、何百万軒では大きい。',
        '初期設定とは、何もしなければ受けとるものだ。たいていの人は前もってえらばれた選択肢のままにするので、2015年の実験では、緑の電気を初期設定にすると、それをえらぶ割合がおよそ10倍になった。',
        null,
        '強いおそれの言葉は、人に力がないと感じさせることがあり、何もできないと感じる人は目をそらしがちだ。具体的で、身近で、できる行動のほうがよくはたらく。自分で動かせる感じをあたえるから。'],
      r: {
        0: ['Suppose a survey finds that most people rate climate change as very serious for "people in low-lying countries in 2080", but not for "my own family next year". Which idea from this lecture explains this pattern?',
          'Psychological distance: a threat feels less real when it seems far away in time, place, social group or certainty',
          ['The single action bias', 'A default effect', 'The learning curve'],
          'Psychological distance has four parts, and climate harms often seem distant on all of them. Spence and colleagues found that people who felt climate change was closer were more willing to act, so making impacts local and present can help.'],
        3: ['After buying a reusable shopping bag, Mina feels she has "done her part" for the climate and stops thinking about how much electricity and air travel she uses. Which idea from this lecture explains this?',
          'The single action bias: after one action, people feel they have done enough and stop',
          ['The finite pool of worry: she is too worried about the bag', 'A default effect: the bag was pre-selected for her', 'Social norms: her neighbours told her to stop'],
          'Elke Weber described how one visible action can satisfy the feeling of responsibility even when it has a small effect. Knowing the trap helps: a good program points people from the first easy step to the next, bigger one.']
      },
      rj: {
        0: ['ある調査で、多くの人が気候変動を「2080年の低い土地の国の人々」にとってはとても深刻だと答えるが、「来年の自分の家族」にとってはそうでないと答えたとする。この講のどの考えがこの形を説明する？',
          '心理的な距離：時間・場所・社会の集団・確かさで遠く見えると、脅威が本物に感じにくい',
          ['一つの行動のかたより', '初期設定の効果', '学習曲線'],
          '心理的な距離には四つの面があり、気候の害はそのどれでも遠く見えることが多い。スペンスたちは、気候変動を近く感じる人ほど行動しようとすることを見つけたので、影響を身近でいまのものとして示すと助けになりうる。'],
        3: ['くり返し使える買い物ぶくろを買ったあと、ミナは気候のために「自分の分はやった」と感じ、電気や飛行機をどれだけ使うかを考えなくなる。この講のどの考えで説明できる？',
          '一つの行動のかたより：一つのことをすると、もう十分だと感じて止まる',
          ['心配の量にかぎりがある：ふくろのことを心配しすぎている', '初期設定の効果：ふくろが前もってえらばれていた', '社会の規範：近所の人がやめろと言った'],
          'エルケ・ウェーバーは、目に見える一つの行動が、効果は小さくても責任の気持ちを満たしてしまうことを示した。わなを知ると役に立つ：よい仕組みは、最初のやさしい一歩から次のもっと大きな一歩へ人を導く。']
      },
      x: [['In Allcott\'s study of Opower\'s home energy reports, how was the effect measured, and how large was it?',
          'By a randomized field experiment with about 80,000 households in Minnesota; the monthly reports cut energy use by about 2 percent',
          ['By asking ten people what they thought', 'By comparing two different countries; use fell by 50 percent', 'By a computer simulation with no real households'],
          'Households were randomly assigned to receive reports or not, so differences in use can be credited to the reports. Allcott also found that the effect faded between quarterly letters and rose again when the next letter came.'],
        ['According to IPCC Working Group III, by how much could demand-side strategies reduce emissions in buildings, land transport and food by 2050 compared with baseline projections?',
          'By about 40–70 percent',
          ['By about 1 percent', 'Not at all', 'By more than 200 percent'],
          'Demand-side mitigation includes how infrastructure is used, which technologies people adopt and social and behavioural change. The report stresses that this needs policy support and that some groups need more energy, not less.']],
      xj: [['オーパワーの家庭のエネルギー報告についてのオールコットの研究で、効果はどう測られ、どれくらいの大きさだった？',
          'ミネソタの約8万の家庭でのランダムな現場の実験で測り、毎月の報告でエネルギーの使用が約2％へった',
          ['10人に意見を聞いて', 'ちがう二つの国をくらべて。使用は50％へった', '本物の家庭なしのコンピューターのまねで'],
          '家庭は報告を受けとるかどうかをランダムに分けられたので、使い方のちがいを報告のおかげと言える。オールコットは、3か月ごとの手紙のあいだに効果がうすれ、次の手紙が来るとまた上がることも見つけた。'],
        ['IPCC 第3作業部会によると、需要側の戦略は2050年までに、建物・陸の交通・食べ物の排出を、基準の見通しとくらべてどれだけへらしうる？',
          '約40〜70％',
          ['約1％', 'まったくへらさない', '200％をこえて'],
          '需要側の緩和には、インフラの使い方、人が使う技術、社会と行動の変化がふくまれる。報告は、それには政策の支えが要り、エネルギーをへらすのではなくふやす必要のある人々もいると強調する。']],
      f: { tm: 'Example: "Knowing is not doing because climate change feels distant in time, place, people and certainty, because worry is limited, and because one green act can make us feel finished. So I would design for real minds: compare each home with its neighbours, as Opower did, make the low-carbon option the default, and pair any warning with a concrete step people can take this week. These nudges are small, so they support prices and laws rather than replace them."',
        tmj: '例：「知っていてもやらないのは、気候変動が時間・場所・人・確かさで遠く感じられ、心配には量のかぎりがあり、一つの緑の行動で終わった気になるからだ。だから本物の心に合わせて作る：オーパワーのように各家を近所とくらべ、炭素の少ない選択を初期設定にし、どの警告にも今週できる具体的な一歩をそえる。こうした後押しは小さいので、値段や法律に代わるのではなく、それを支える。」',
        refs: ['E. U. Weber (2006), Experience-based and description-based perceptions of long-term risk: why global warming does not scare us (yet), Climatic Change 77, 103–120', 'A. Spence, W. Poortinga and N. Pidgeon (2012), The psychological distance of climate change, Risk Analysis 32, 957–972', 'F. Ebeling and S. Lotz (2015), Domestic uptake of green energy promoted by opt-out tariffs, Nature Climate Change 5, 868–871'] },
      ...RD(src('Hunt Allcott (2009), Social Norms and Energy Conservation, MIT CEEPR Working Paper 09-014, Sections 1–2', 'ハント・オールコット（2009年）「社会の規範と省エネルギー」MIT CEEPR ワーキングペーパー 09-014、第1〜2節（英語）', 'https://ceepr.mit.edu/wp-content/uploads/2021/09/2009-014.pdf', 28,
          'What did the Home Energy Report show each household? Why was the study a "randomized" experiment, and why does that matter? Give the three channels Allcott suggests by which social comparison could change behaviour.',
          '家庭のエネルギー報告は各家に何を見せた？ この研究はなぜ「ランダムな」実験で、それはなぜ大事？ 社会のくらべ合いが行動を変えうる道すじとしてオールコットがあげる三つを言う。'),
        src('IPCC (2022), Mitigation of Climate Change, Summary for Policymakers, Section C.10 (demand-side mitigation)', 'IPCC（2022年）気候変動の緩和、政策決定者向け要約 C.10（需要側の緩和）（英語）', WG3, 15,
          'What three kinds of change does demand-side mitigation include? Pick two examples from C.10 that depend mainly on behaviour and two that depend on infrastructure.',
          '需要側の緩和は、どんな三種類の変化をふくむ？ C.10 から、主に行動による例を二つ、主にインフラによる例を二つえらぶ。'),
        tb('pm', '2.4', 'Barriers to Effective Decision-Making', '2-4-barriers-to-effective-decision-making', 16,
          'List the barriers the section names. Explain confirmation bias, and give one example of how it could shape what a person believes about climate change.',
          'この節があげるさまたげを書き出す。確証バイアスを説明し、それが気候変動について人の信じることをどう形づくりうるか、例を一つあげる。'),
        tb('so', '20.3', 'The Environment and Society', '20-3-the-environment-and-society', 30,
          'What does the section say about how opinions on climate change in the United States have shifted, and how they differ by age? Which explanations does it offer for the difference?',
          'この節は、アメリカでの気候変動についての意見がどう変わり、年齢でどうちがうと言う？ そのちがいにどんな説明をあげる？'),
        qp('pm', 2, 'md', 'Choose one managerial decision exercise and solve it, then name one bias from the chapter that could have spoiled your decision.', '経営の判断の練習問題を一つえらんで解き、自分の判断をゆがめたかもしれない章のかたよりを一つあげる。')),
      px: [['What is psychological distance?', 'A threat feels less real when it seems far in time, place, social group or certainty.', 'Four kinds.'],
        ['What did Opower\'s reports do?', 'Compared homes with neighbours and cut electricity use by about 2 percent.', 'Social norms.'],
        ['What happened when green electricity was the default?', 'The share choosing it rose roughly tenfold.', 'Doing nothing.'],
        ['What is the single action bias?', 'After one action, people feel they have done their part and stop.', 'One and done.'],
        ['What is the finite pool of worry?', 'People can worry about only so much, so a new crisis pushes climate concern aside.', 'Weber.'],
        ['Why does fear alone often backfire?', 'People who feel powerless may stop acting.', 'Give a doable step.']],
      pxj: [['心理的な距離とは？', '時間・場所・社会の集団・確かさで遠く見えると、脅威が本物に感じにくい。', '四種類。'],
        ['オーパワーの報告は何をした？', '家を近所とくらべ、電気の使用を約2％へらした。', '社会の規範。'],
        ['緑の電気を初期設定にすると何が起きた？', 'それをえらぶ割合がおよそ10倍になった。', '何もしない。'],
        ['一つの行動のかたよりとは？', '一つ行動すると、自分の分はやったと感じて止まること。', '一回で終わり。'],
        ['心配の量にかぎりがあるとは？', '人が心配できる量にはかぎりがあり、新しい危機が来ると気候の心配がおしのけられる。', 'ウェーバー。'],
        ['おそれだけだと、よく逆効果になるのはなぜ？', '力がないと感じる人は行動をやめることがあるから。', 'できる一歩をそえる。']]
    },
    las310u10: {
      w: ['Tuvalu\'s highest point is only about 4.6 meters above sea level, and most of its land is under about 2 meters, which is why sea level rise threatens the whole country.',
        'The polluter pays principle assigns burdens in proportion to how much each agent has contributed to the problem, which points to countries with large cumulative emissions.',
        null,
        'Standing knee-deep in the sea where land used to be, the minister showed the world what rising seas mean for Tuvalu, which has emitted almost nothing.',
        'The ability to pay principle looks at present resources rather than history: those who can most easily carry the cost should carry more of it.'],
      wj: ['ツバルのいちばん高い所は海面からわずか約4.6メートルで、陸の大部分は約2メートルより低い。だから海面の上昇が国全体をおびやかす。',
        '汚染者負担の原則は、それぞれが問題にどれだけ加わったかに比例して負担をわりあてる。それは累積の排出が多い国をさす。',
        null,
        '陸だった所で、ひざまで海につかって立ち、大臣は、ほとんど何も出していないツバルにとって海面の上昇が何を意味するかを世界に見せた。',
        '支払い能力の原則は、歴史ではなくいまの資源を見る：負担をいちばん楽に背負える者が、より多く背負うべきだ。'],
      r: {
        2: ['Tuvalu\'s government wants its people to have a safe place to live and work abroad if the islands become harder to live on, while keeping Tuvalu a country. Which agreement already does this?',
          'The Falepili Union with Australia, which offers a special pathway (up to 280 Tuvaluans a year) to live, study and work in Australia',
          ['The Kyoto Protocol, which moves islands to safer oceans', 'The Montreal Protocol, which gives every islander a new passport', 'No agreement anywhere deals with moving people'],
          'The Falepili Union, signed in 2023, combines support for adaptation at home, such as reclaiming land in Funafuti, with a right to move. In the first ballot in 2025, more than a third of the population applied.']
      },
      rj: {
        2: ['ツバルの政府は、島が住みにくくなったら国民が外国で安全に住み、働ける場所をもてるようにし、ツバルを国として保ちたい。すでにそれをしている合意は？',
          'オーストラリアとのファレピリ連合。オーストラリアで住み、学び、働くための特別な道（年に最大280人のツバル人）をあたえる',
          ['京都議定書。島をより安全な海へ動かす', 'モントリオール議定書。島の人みんなに新しい旅券をあたえる', 'どこにも人の移動をあつかう合意はない'],
          '2023年に署名されたファレピリ連合は、フナフティの土地を広げるような国内の適応への支えと、移る権利を組み合わせる。2025年の最初の抽選には、人口の3分の1をこえる人が申しこんだ。']
      },
      x: [['Which principle does Article 3.1 of the UN Framework Convention on Climate Change (1992) put at the center of how countries should share the response?',
          'Common but differentiated responsibilities and respective capabilities, with developed countries taking the lead',
          ['Every country must cut by exactly the same percentage', 'Only small island states are responsible', 'Whoever emits least must pay most'],
          'The phrase mixes the ideas of this lecture: "responsibilities" points to who caused the problem, and "capabilities" to who can pay. Article 3.3 adds that lack of full scientific certainty should not be a reason to postpone action.'],
        ['In the Stanford Encyclopedia entry on climate justice, what is one problem raised for the polluter pays principle?',
          'Many past emitters were "excusably ignorant": they emitted before the harm of greenhouse gases was known',
          ['It ignores who emitted', 'It makes the poorest countries pay most', 'It has never been discussed by philosophers'],
          'Caney explains that it seems unfair to blame people for harms they could not have known about. He also notes that for several decades no one could plausibly claim such ignorance. This is one reason many supplement polluter pays with the beneficiary pays and ability to pay principles.']],
      xj: [['国連気候変動枠組条約（1992年）第3条1は、各国の対応の分け合い方の中心に、どんな原則をおく？',
          '共通だが差異のある責任とそれぞれの能力。先進国が先頭に立つ',
          ['すべての国がちょうど同じ割合でへらす', '小さな島国だけに責任がある', 'いちばん少なく出した者がいちばん多くはらう'],
          'この言い方はこの講の考えを混ぜる：「責任」はだれが問題を起こしたかを、「能力」はだれがはらえるかをさす。第3条3は、科学が完全に確かでないことを、行動を先のばしするわけにしてはならないと足す。'],
        ['スタンフォード哲学百科の気候の正義の項目で、汚染者負担の原則についてあげられる問題の一つは？',
          '昔の排出者の多くは「許される無知」だった：温室効果ガスの害が知られる前に出した',
          ['だれが出したかを無視する', 'いちばん貧しい国にいちばん多くはらわせる', '哲学者は一度も議論していない'],
          'ケイニーは、知りようのなかった害で人をせめるのは不公平に見えると説明する。また、この何十年かは、だれもそうした無知をもっともらしく言えないとも書く。多くの人が汚染者負担を受益者負担と支払い能力の原則でおぎなうわけの一つだ。']],
      f: { tm: 'Example: "For a country like Tuvalu, I would combine the principles. Polluter pays points to the countries with the largest cumulative emissions. Beneficiary pays covers emissions by earlier generations, since today\'s rich countries still benefit from that growth. Ability to pay protects poor countries that emit a lot today. Money for loss and damage should go to harms that adaptation can no longer prevent, and agreements like the Falepili Union show that justice also means a dignified right to move."',
        tmj: '例：「ツバルのような国のためには、原則を組み合わせる。汚染者負担は、累積の排出が最も多い国をさす。受益者負担は、昔の世代の排出をおおう。いまの豊かな国はその成長からまだ利益を受けているから。支払い能力は、いま多く出す貧しい国を守る。損失と損害のお金は、適応ではもうふせげない害へ回すべきだ。ファレピリ連合のような合意は、正義には、尊厳のある移る権利もふくまれることを示す。」',
        refs: ['H. Shue (2014), Climate Justice: Vulnerability and Protection, Oxford University Press', 'S. M. Gardiner (2011), A Perfect Moral Storm, Oxford University Press', 'Australia–Tuvalu Falepili Union Treaty (2023), Department of Foreign Affairs and Trade, Australia'] },
      ...RD(src('Simon Caney, "Climate Justice", Stanford Encyclopedia of Philosophy (2020), Sections 5 and 6.2', 'サイモン・ケイニー「気候の正義」スタンフォード哲学百科（2020年）第5節と6.2（英語）', 'https://plato.stanford.edu/entries/justice-climate/', 31,
          'What are the three burden-sharing principles in 5.2? Give one objection to each. What is the difference between first-order and second-order responsibilities in 5.3? Who are the possible "duty bearers" in 5.4? In 6.2, what would an equal per-capita share of emissions mean, and what objection does it face?',
          '5.2 の負担を分ける三つの原則は何？ それぞれに反論を一つあげる。5.3 の一次の責任と二次の責任のちがいは？ 5.4 の「義務を負う者」の候補はだれ？ 6.2 で、一人あたり同じ排出の分け前とは何を意味し、どんな反論がある？'),
        src('United Nations Framework Convention on Climate Change (1992), Preamble and Articles 2–4', '国連気候変動枠組条約（1992年）前文と第2〜4条（英語）', 'https://en.wikisource.org/wiki/United_Nations_Framework_Convention_on_Climate_Change', 33,
          'Copy the objective in Article 2. Which principles does Article 3 list? What does Article 4 ask of developed countries that it does not ask of others?',
          '第2条の目的を書きうつす。第3条はどんな原則をあげる？ 第4条は、先進国に、ほかの国には求めないどんなことを求める？'),
        src('Paris Agreement (2015), Articles 8–9 (loss and damage, finance)', 'パリ協定（2015年）第8〜9条（損失と損害、資金）（英語）', 'https://en.wikisource.org/wiki/Paris_Agreement', 7,
          'What does Article 8 recognize, and which mechanism does it name? Who "shall provide" financial resources under Article 9?',
          '第8条は何をみとめ、どんなしくみの名前をあげる？ 第9条で、資金を「提供する」のはだれ？'),
        src('Prime Ministers of Australia and Tuvalu (2023), "Joint statement on the Falepili Union between Tuvalu and Australia"', 'オーストラリアとツバルの首相（2023年）「ツバルとオーストラリアのファレピリ連合についての共同声明」（英語）', 'https://www.pm.gov.au/media/joint-statement-falepili-union-between-tuvalu-and-australia', 5,
          'What does "falepili" mean? By how much will the land reclamation project expand Funafuti? What does the statement promise about people who wish to move?',
          '「ファレピリ」とはどんな意味？ 埋め立ての計画でフナフティはどれだけ広がる？ 移りたい人について声明は何を約束する？'),
        tb('ip', '4.6', 'The Right to a Healthy Environment', '4-6-the-right-to-a-healthy-environment', 4,
          'What is the Juliana v. United States case about? What does "threat multiplier" mean?',
          'ジュリアナ対アメリカの裁判は何についてのもの？ 「脅威を何倍にもするもの」とはどういう意味？'),
        tb('ip', '16.6', 'Considering Poverty, Inequality, and the Environmental Crisis', '16-6-considering-poverty-inequality-and-the-environmental-crisis', 18,
          'How does the section connect the environmental crisis with the market economy? What do advocates of "degrowth" argue, and what is one objection to it?',
          'この節は、環境の危機と市場経済をどうつなぐ？ 「脱成長」をとなえる人は何を主張し、それへの反論の一つは何？'),
        qp('ip', 16, 'rq', 'Answer three review questions, then write which burden-sharing principle you find fairest for Tuvalu\'s case and why.', 'ふり返りの問いを三つ答え、ツバルの場合にいちばん公平だと思う負担の分け方の原則とそのわけを書く。')),
      px: [['What is Tuvalu\'s highest point?', 'About 4.6 meters above sea level.', 'Most land under 2 m.'],
        ['What does the polluter pays principle say?', 'Those who caused the emissions should pay.', 'History.'],
        ['What does the Falepili Union offer?', 'Up to 280 Tuvaluans a year the right to live in Australia.', '2023 treaty.'],
        ['What did Tuvalu\'s foreign minister do in 2021?', 'Gave a speech standing in a suit in the sea.', 'Before Glasgow.'],
        ['What is the ability to pay principle?', 'Those with the most resources should carry more, whatever the history.', 'Capacity.'],
        ['What is loss and damage?', 'Harm that adaptation can no longer prevent; a fund was agreed in 2022.', 'Egypt conference.']],
      pxj: [['ツバルのいちばん高い所は？', '海面から約4.6メートル。', '陸の大部分は2メートルより下。'],
        ['汚染者負担の原則は何と言う？', '排出を起こした者がはらうべき。', '歴史。'],
        ['ファレピリ連合は何をあたえる？', '年に最大280人のツバル人に、オーストラリアに住む権利。', '2023年の条約。'],
        ['2021年にツバルの外務大臣は何をした？', 'スーツ姿で海の中に立って演説した。', 'グラスゴーの前。'],
        ['支払い能力の原則とは？', '歴史にかかわらず、資源の最も多い者がより多く背負うべき。', '能力。'],
        ['損失と損害とは？', '適応ではもうふせげない害。2022年に基金に合意。', 'エジプトの会議。']]
    },
    las310u11: {
      w: [null,
        'Since 1976 the price of solar modules has fallen by about 99 percent. Thousands of small improvements, from thinner wafers to automated factories and cheaper installation, added up as production grew.',
        'Large plants built one at a time give few chances to repeat and improve the same steps. Small, modular products like solar panels and batteries are made millions of times, so learning accumulates quickly.',
        'Wright noticed in 1936 that each time a factory\'s total airplane production doubled, the labour needed per plane fell by a steady percentage. Costs fell with experience, not just with time.',
        'Average lithium-ion battery pack prices fell by roughly 90 percent between 2010 and 2024, which is what made electric cars and grid storage practical.'],
      wj: [null,
        '1976年から、太陽光モジュールの値段は約99％下がった。うすいウエハーから自動の工場や安い設置まで、何千もの小さな改良が、生産がふえるにつれて積み重なった。',
        '一つずつ建てる大きな発電所は、同じ手順をくり返して改良する機会が少ない。太陽光パネルや電池のような小さく組み立てやすい製品は何百万回も作られるので、学びが速くたまる。',
        'ライトは1936年に、工場の飛行機の生産の合計が2倍になるたびに、1機あたりに要る労働が一定の割合でへることに気づいた。費用は時間だけでなく経験とともに下がった。',
        'リチウムイオン電池のパックの平均の値段は、2010〜2024年におよそ90％下がった。それで電気自動車と電力網の蓄電が実用になった。'],
      r: {
        0: ['A battery factory has made a total of 1 million battery packs, and each now costs $100 to make. If its learning rate is 20 percent, about what should each pack cost when total production reaches 2 million?',
          'About $80, because each doubling of cumulative production cuts the cost by about 20 percent',
          ['About $50, because the cost halves when production doubles', 'About $100, because costs only fall with time, not with production', 'About $120, because larger factories always cost more'],
          'Wright\'s law ties cost to cumulative production: one doubling (1 to 2 million) means one 20 percent step, so $100 becomes about $80. The next drop to about $64 would need 4 million in total.']
      },
      rj: {
        0: ['ある電池の工場は、電池のパックを合計100万個作り、いまは1個作るのに100ドルかかる。学習率が20％なら、生産の合計が200万個になったとき、1個はおよそいくらになるはず？',
          '約80ドル。生産の累積が2倍になるたびに費用が約20％下がるから',
          ['約50ドル。生産が2倍になると費用は半分になるから', '約100ドル。費用は時間でだけ下がり、生産では下がらないから', '約120ドル。大きい工場はいつも高くつくから'],
          'ライトの法則は費用を生産の累積にむすびつける：一回の2倍（100万から200万）で20％の一段なので、100ドルは約80ドルになる。次の約64ドルへの下がりには、合計400万個が要る。']
      },
      x: [['In the study by Nagy, Farmer, Bui and Trancik (2013) of 62 technologies, which "law" gave the best forecasts of future costs?',
          'Wright\'s law (cost falls as a power of cumulative production), with Moore\'s law close behind',
          ['A law that costs never change', 'A law that costs rise with production', 'None; all forecasts were equally bad'],
          'The authors tested six proposed laws by "hindcasting": using only past data to forecast later years. Wright\'s law did best, partly because production itself tends to grow exponentially, which makes Wright\'s and Moore\'s laws hard to tell apart.'],
        ['According to IPCC Working Group III, how much did the unit costs of solar energy and lithium-ion batteries fall from 2010 to 2019?',
          'About 85 percent each (wind about 55 percent)',
          ['About 5 percent', 'They doubled', 'They did not change'],
          'The report links these falls to a mix of public research, demonstration projects and policies that created demand and scale. It also notes that innovation has lagged in developing countries with weaker enabling conditions.']],
      xj: [['ナジ、ファーマー、ブイ、トランシック（2013年）の62の技術の研究で、これからの費用をいちばんよく予測した「法則」は？',
          'ライトの法則（費用は生産の累積のべき乗で下がる）。ムーアの法則がすぐあと',
          ['費用は決して変わらないという法則', '費用は生産とともに上がるという法則', 'どれでもない。どの予測も同じくらい悪かった'],
          '著者たちは六つの法則を「後ろ向きの予測」で試した：過去のデータだけで、そのあとの年を予測する。ライトの法則がいちばんよかった。生産そのものが指数的にふえがちなので、ライトとムーアの法則は見分けにくい、ということもある。'],
        ['IPCC 第3作業部会によると、2010〜2019年に太陽光とリチウムイオン電池の単位あたりの費用はどれだけ下がった？',
          'それぞれ約85％（風力は約55％）',
          ['約5％', '2倍になった', '変わらなかった'],
          '報告は、この値下がりを、公的な研究、実証の計画、需要と規模を作る政策の組み合わせにむすびつける。技術革新は、条件の弱い途上国でおくれているとも書く。']],
      f: { tm: 'Example: "Solar became cheap because it is a small, modular product made in enormous numbers. Each doubling of installed capacity cut module prices by about 20 percent, so early buyers, helped by programs like Germany\'s feed-in tariffs, paid for learning that made the next panels cheaper. That loop is good news for climate policy: deployment itself lowers costs. But it is not automatic. Large one-off projects like many nuclear plants learn slowly, so policy should ask which technologies can be built many times and improved each time."',
        tmj: '例：「太陽光が安くなったのは、ものすごい数作られる小さく組み立てやすい製品だからだ。設置量が2倍になるたびにモジュールの値段は約20％下がったので、ドイツの固定価格買取のような制度に助けられた早い買い手が、次のパネルを安くする学びの代金をはらった。この輪は気候の政策によい知らせだ：広めることそのものが費用を下げる。でも自動ではない。多くの原子力発電所のような一回きりの大きな計画は学びがおそいので、政策は、どの技術が何度も作れて、そのたびによくなるかを問うべきだ。」',
        refs: ['T. P. Wright (1936), Factors affecting the cost of airplanes, Journal of the Aeronautical Sciences 3, 122–128', 'R. Way, M. C. Ives, P. Mealy and J. D. Farmer (2022), Empirically grounded technology forecasts and the energy transition, Joule 6, 2057–2082', 'A. Grubler (2010), The costs of the French nuclear scale-up: a case of negative learning by doing, Energy Policy 38, 5174–5188'] },
      ...RD(src('Our World in Data (2020), "Why did renewables become so cheap so fast?"', 'Our World in Data（2020年）「再生可能エネルギーはなぜこんなに速く安くなったのか」（英語）', 'https://ourworldindata.org/cheap-renewables-growth', 45,
          'What is a learning rate? What learning rates does the essay give for solar modules and for onshore wind? Why has the price of electricity from new coal plants barely fallen? Copy the sentence describing the "virtuous cycle".',
          '学習率とは？ この文章は、太陽光モジュールと陸上風力の学習率をいくつとする？ 新しい石炭火力の電気の値段がほとんど下がらなかったのはなぜ？ 「よい循環」をえがく文を書きうつす。'),
        src('B. Nagy, J. D. Farmer, Q. M. Bui and J. E. Trancik (2013), Statistical basis for predicting technological progress, PLoS ONE 8(2): e52669, Abstract, Introduction, Results and Discussion', 'ナジ、ファーマー、ブイ、トランシック（2013年）「技術の進歩を予測する統計の土台」PLoS ONE 8(2): e52669、要旨・はじめに・結果・議論（英語）', 'https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0052669', 32,
          'Which six "laws" did the authors test, and how did they test them without waiting for the future? Why are Wright\'s law and Moore\'s law hard to tell apart in their data?',
          '著者たちはどんな六つの「法則」を試し、未来を待たずにどう試した？ 彼らのデータで、ライトの法則とムーアの法則が見分けにくいのはなぜ？'),
        src('IPCC (2022), Mitigation of Climate Change, Summary for Policymakers, Section B.4 (falling costs of low-emission technologies)', 'IPCC（2022年）気候変動の緩和、政策決定者向け要約 B.4（排出の少ない技術の費用の値下がり）（英語）', WG3, 11,
          'By how much did the unit costs of solar, wind and lithium-ion batteries fall in 2010–2019? Which policy instruments does B.4.1 say helped? What does B.4 say about modular, small-unit technologies?',
          '2010〜2019年に太陽光・風力・リチウムイオン電池の単位あたりの費用はどれだけ下がった？ B.4.1 は、どんな政策の道具が役立ったと言う？ B.4 は小さく組み立てやすい技術について何と言う？'),
        tb('ec', '7.5', 'Costs in the Long Run', '7-5-costs-in-the-long-run', 32,
          'What are economies of scale? How is a long-run average cost curve different from learning by doing (Wright\'s law)? Give one example where both help lower the cost of solar panels.',
          '規模の経済とは？ 長期の平均費用の曲線は、やって学ぶこと（ライトの法則）とどうちがう？ 両方が太陽光パネルの費用を下げるのを助ける例を一つあげる。')),
      px: [['What is Wright\'s law?', 'Costs fall by a steady percentage each time total production doubles.', 'Experience, not time.'],
        ['By how much have solar module prices fallen since 1976?', 'About 99 percent.', 'Satellites to rooftops.'],
        ['Why have some nuclear plants not followed the learning curve?', 'They are large and built one at a time, so less repeated learning.', 'Not modular.'],
        ['What did Theodore Wright notice in 1936?', 'Labour per airplane fell by a steady percentage each time total production doubled.', 'Airplanes.'],
        ['By how much did battery pack prices fall in 2010–2024?', 'Roughly 90 percent.', 'Electric cars.'],
        ['What is the "virtuous cycle" of low-carbon technology?', 'More deployment lowers prices, which leads to more deployment.', 'A positive loop.']],
      pxj: [['ライトの法則とは？', '生産の合計が2倍になるたびに、費用が一定の割合で下がる。', '時間でなく経験。'],
        ['1976年から太陽光モジュールの値段はどれだけ下がった？', '約99％。', '人工衛星から屋根へ。'],
        ['一部の原子力発電所が学習曲線にそわなかったのはなぜ？', '大きく、一つずつ建てるので、くり返しの学びが少ないから。', '組み立て式でない。'],
        ['1936年にセオドア・ライトは何に気づいた？', '生産の合計が2倍になるたびに、1機あたりの労働が一定の割合でへった。', '飛行機。'],
        ['2010〜2024年に電池のパックの値段はどれだけ下がった？', 'およそ90％。', '電気自動車。'],
        ['排出の少ない技術の「よい循環」とは？', '広まると値段が下がり、それがさらに広める。', '強め合う輪。']]
    },
    las310u12: {
      w: ['Mitigation reduces the causes, emissions, so that future warming is smaller. Adaptation reduces the harm from changes that are already happening or cannot be avoided. Both are needed at once.',
        'After the 1970 Bhola cyclone, Bangladesh built a warning system run largely by trained community volunteers, with thousands of raised shelters. Storms did not weaken; people got warnings in time and had somewhere safe to go.',
        null,
        'In August 2022, heavy rain flooded semi-basement homes (banjiha) in Seoul, and people died trapped inside. The city then announced plans to phase out such housing for living.',
        'Some losses cannot be adapted to: an island that disappears or a glacier that vanishes cannot be protected by preparation. The more warming, the more such limits are reached, so cutting emissions remains necessary.'],
      wj: ['緩和は原因の排出をへらし、これからの温暖化を小さくする。適応は、すでに起きている変化やさけられない変化の害をへらす。両方が同時に要る。',
        '1970年のボーラ・サイクロンのあと、バングラデシュは、主に訓練された地域のボランティアが動かす警報のしくみと、何千もの高く作った避難所を作った。嵐は弱まらなかった。人が間に合って警報を受け、安全な行き場をもった。',
        null,
        '2022年8月、大雨がソウルの半地下の家（パンジハ）を水びたしにし、中にとじこめられて亡くなった人がいた。市はそのあと、そうした家を住まいとしてなくしていく計画を発表した。',
        'ある損失には適応できない：消える島や、なくなる氷河は、備えでは守れない。温暖化が進むほどそうした限界に多く達するので、排出をへらすことはやはり必要だ。'],
      r: {
        2: ['A river city floods every few years even though its walls have been raised several times. A planner proposes moving a dike hundreds of meters back and digging a new side channel. Which approach is this?',
          'Giving the river more room, as in the Dutch "Room for the River" program (for example at Nijmegen)',
          ['Building ever higher walls', 'Draining the river completely', 'Moving the national capital'],
          'Instead of only fighting water with higher walls, the Dutch program lowered floodplains, moved dikes back and dug side channels at more than 30 places. At Nijmegen, a dike was moved 350 meters inland and a new channel dug, lowering flood levels for the city.']
      },
      rj: {
        2: ['ある川の町は、かべを何度も高くしたのに、数年ごとに水があふれる。計画を立てる人が、堤防を何百メートルも後ろに下げ、新しいわきの水路をほることを提案する。これはどんなやり方？',
          '川にもっと場所をあたえる。オランダの「川に場所を」計画のように（たとえばナイメーヘン）',
          ['かべをどこまでも高くする', '川を完全に干上がらせる', '国の首都を移す'],
          'オランダの計画は、水と高いかべだけで戦うかわりに、30をこえる場所で河川敷を下げ、堤防を後ろに下げ、わきの水路をほった。ナイメーヘンでは堤防を350メートル内陸へ動かし、新しい水路をほって、町の洪水の水位を下げた。']
      },
      x: [['According to IPCC Working Group II, what is the difference between the "soft" and "hard" limits to adaptation that have been reached?',
          'Soft limits can be overcome by addressing financial, governance, institutional and policy constraints; hard limits, already reached in some ecosystems, cannot',
          ['Soft limits apply only to rich countries and hard limits only to poor ones', 'There is no difference; both mean adaptation is impossible everywhere', 'Soft limits are about money and hard limits are about weather forecasts'],
          'Some people cannot adapt now because they lack money or support, which could be fixed. Some ecosystems, such as certain coral reefs, have reached limits no action can overcome. With more warming, more systems will reach their limits.'],
        ['According to the 2022 review of Bangladesh\'s Cyclone Preparedness Programme at 50, what makes the programme unusual among disaster agencies?',
          'More than 90 percent of its staff are community volunteers, and women now make up about half of the volunteers',
          ['It is run entirely by foreign armies', 'It has no volunteers at all', 'It only works after a cyclone has passed'],
          'The authors argue that rooting warnings in local volunteers who know their neighbours is a key reason the programme works. The CPP made gender parity a key principle, with ten women and ten men in each village unit, which matters because women have faced a higher risk of dying in tropical cyclones in less developed countries.']],
      xj: [['IPCC 第2作業部会によると、適応の「やわらかい」限界と「かたい」限界はどうちがう？',
          'やわらかい限界は、お金・統治・制度・政策の制約を解けばこえられる。かたい限界は、一部の生態系ですでに達し、こえられない',
          ['やわらかい限界は豊かな国だけ、かたい限界は貧しい国だけにある', 'ちがいはない。どちらもどこでも適応できないという意味', 'やわらかい限界はお金について、かたい限界は天気予報について'],
          'いまお金や支えがなくて適応できない人がいるが、それは直せる。ある種のサンゴ礁のような生態系は、どんな行動でもこえられない限界に達した。温暖化が進むほど、限界に達するしくみはふえる。'],
        ['2022年の「50年目のバングラデシュのサイクロン準備計画」の論文によると、この計画が防災の機関の中でめずらしいのはなぜ？',
          '職員の90％をこえる人が地域のボランティアで、いまはボランティアの約半分が女性だ',
          ['外国の軍隊だけで動かしている', 'ボランティアがまったくいない', 'サイクロンが去ったあとだけはたらく'],
          '著者たちは、近所を知る地域のボランティアに警報の根をおくことが、計画がうまくいくかなめの理由だと論じる。CPP は男女の同数をかなめの原則にし、村の単位ごとに女性10人と男性10人をおく。開発途上の国では、熱帯低気圧で女性が亡くなる危険がより高かったので、これは大事だ。']],
      f: { tm: 'Example: "Bangladesh shows that deaths from storms are not fixed by nature. The 1970 cyclone killed hundreds of thousands; in 2020 a storm in the same region killed about 26 people in Bangladesh, because trained volunteers spread warnings and people had shelters. The Netherlands shows a different kind of adaptation: giving rivers room instead of only raising walls. But adaptation has limits and can be unfair: the Seoul banjiha deaths show that the poorest often live where the risk is highest. So adaptation must be designed for the most exposed people, and it cannot replace cutting emissions."',
        tmj: '例：「バングラデシュは、嵐の死者が自然に決まっているのではないことを示す。1970年のサイクロンは何十万人を死なせたが、2020年に同じ地域の嵐でバングラデシュで亡くなったのは約26人だった。訓練されたボランティアが警報を広め、人には避難所があったから。オランダは別の適応を示す：かべを高くするだけでなく、川に場所をあたえる。でも適応には限界があり、不公平にもなりうる：ソウルの半地下の死は、いちばん貧しい人がいちばん危ない所に住むことが多いと示す。だから適応は最もさらされた人のために作らなければならず、排出をへらすことの代わりにはならない。」',
        refs: ['B. K. Paul (2009), Why relatively fewer people died? The case of Bangladesh\'s Cyclone Sidr, Natural Hazards 50, 289–304', 'IPCC (2012), Managing the Risks of Extreme Events and Disasters to Advance Climate Change Adaptation (SREX), Cambridge University Press', 'UNDRR (2015), Sendai Framework for Disaster Risk Reduction 2015–2030'] },
      ...RD(src('IPCC (2022), Climate Change 2022: Impacts, Adaptation and Vulnerability, Summary for Policymakers, Sections C.1, C.3 and C.4', 'IPCC（2022年）『気候変動2022：影響・適応・脆弱性』政策決定者向け要約 C.1・C.3・C.4（英語）', WG2, 18,
          'What does C.1 say about the progress of adaptation, and what is an "adaptation gap"? Explain soft and hard limits with one example each from C.3. What is maladaptation (C.4)? Give an example.',
          'C.1 は適応の進みぐあいについて何と言い、「適応のすきま」とは何？ C.3 から、やわらかい限界とかたい限界をそれぞれ例一つで説明する。不適応（C.4）とは？ 例をあげる。'),
        src('A. Haque, D. Haider, M. S. Rahman, L. Kabir and R. P. Lejano (2022), Building Resilience from the Grassroots: The Cyclone Preparedness Programme at 50, International Journal of Environmental Research and Public Health 19(21), 14503', 'ハク、ハイダー、ラフマン、カビール、レハノ（2022年）「草の根からのレジリエンス：50年目のサイクロン準備計画」『国際環境研究・公衆衛生誌』19(21) 14503（英語）', 'https://www.mdpi.com/1660-4601/19/21/14503', 29,
          'When and why was the programme set up? How does a warning travel from the national level to a family? What changed in the role of women? Which lessons do the authors think other countries can learn?',
          'この計画はいつ、なぜ作られた？ 警報は国から家族までどう伝わる？ 女性の役わりはどう変わった？ 著者たちは、ほかの国が何を学べると考える？'),
        src('Humanitarian Practice Network (ODI), "Capitalising on the Cyclone Preparedness Programme (CPP) to build community resilience in Bangladesh"', '人道実践ネットワーク（ODI）「バングラデシュの地域のレジリエンスのためにサイクロン準備計画を生かす」（英語）', 'https://odihpn.org/en/publication/capitalising-on-the-cyclone-preparedness-programme-cpp-to-build-community-resilience-in-bangladesh/', 9,
          'How many volunteers did the CPP have, and how are they selected and trained? Why do volunteers serve without pay?',
          'CPP にはボランティアが何人いて、どうえらばれ、訓練される？ ボランティアが無給でつとめるのはなぜ？'),
        src('Rijkswaterstaat, "Room for the River" and European Climate Adaptation Platform, "Room for the River Waal – protecting the city of Nijmegen"', 'オランダ公共事業・水管理総局「川に場所を」と欧州気候適応プラットフォーム「ワール川に場所を：ナイメーヘンの町を守る」（英語）', 'https://www.rijkswaterstaat.nl/en/water/water-safety/room-for-the-rivers', 21,
          'When did the program run, what did it cost and when was it completed? At Nijmegen, how far was the dike moved and what was built? Why did the project need land to be expropriated, and how were people compensated? (The Nijmegen case study is at climate-adapt.eea.europa.eu.)',
          '計画はいつからいつまでで、いくらかかり、いつ終わった？ ナイメーヘンでは堤防をどれだけ動かし、何を作った？ なぜ土地の収用が要り、人々はどう補償された？（ナイメーヘンの事例は climate-adapt.eea.europa.eu にある。）'),
        faq('8.2', 'Will floods become more severe or more frequent as a result of climate change?', '気候変動で洪水はよりひどく、より多くなるか？', 7,
          'Why does a warmer climate increase heavy rainfall? Why might floods become rarer in some regions even so?',
          '暖かい気候で強い雨がふえるのはなぜ？ それでも洪水が少なくなる地域があるかもしれないのはなぜ？'),
        faq('10.2', 'Why are cities hotspots of global warming?', 'なぜ都市は地球温暖化のホットスポットなのか？', 8,
          'What causes the urban heat island? According to the FAQ, what can counterbalance it?',
          '都市のヒートアイランドを起こすものは？ FAQ によると、何がそれを打ち消しうる？'),
        tb('en', '13.7', 'Mitigating and Managing Risks', '13-7-mitigating-and-managing-risks', 13,
          'What natural causes of risk does the section name, and what does it say businesses should plan? How does insurance spread risk? Which of these ideas also apply to a city preparing for floods?',
          'この節はリスクの自然の原因として何をあげ、会社は何を計画すべきだと言う？ 保険はどうやってリスクを分け合う？ これらの考えのうち、洪水に備える町にもあてはまるのはどれ？'),
        src('IPCC (2022), Impacts, Adaptation and Vulnerability, Summary for Policymakers, Section B.1 (observed impacts)', 'IPCC（2022年）影響・適応・脆弱性、政策決定者向け要約 B.1（観測された影響）（英語）', WG2, 24,
          'Which observed impacts does B.1 attribute to human-induced climate change? Which people and regions does it say are most affected? Choose one impact that is already happening in East Asia.',
          'B.1 は観測されたどの影響を、人が起こした気候変動のせいとする？ どの人々と地域がいちばん影響を受けると言う？ 東アジアですでに起きている影響を一つえらぶ。')),
      px: [['What is the difference between mitigation and adaptation?', 'Mitigation cuts emissions; adaptation prepares for changes that happen anyway.', 'Causes vs harms.'],
        ['Why did cyclone deaths in Bangladesh fall so much?', 'Warnings by trained volunteers and raised shelters.', 'CPP.'],
        ['What did Room for the River do?', 'Gave rivers more space by lowering floodplains and moving dikes back.', 'Not only walls.'],
        ['What happened in Seoul after the 2022 floods?', 'The city announced plans to phase out semi-basement homes.', 'Banjiha.'],
        ['Why can adaptation not replace mitigation?', 'Some losses, like disappearing islands or glaciers, cannot be adapted to.', 'Limits.'],
        ['What is maladaptation?', 'An action meant to reduce risk that increases risk or inequality later.', 'Short-term fix.']],
      pxj: [['緩和と適応はどうちがう？', '緩和は排出をへらし、適応はどうせ起きる変化に備える。', '原因か害か。'],
        ['バングラデシュのサイクロンの死者が大きくへったのはなぜ？', '訓練されたボランティアの警報と、高く作った避難所。', 'CPP。'],
        ['「川に場所を」は何をした？', '河川敷を下げ、堤防を後ろに下げて、川にもっと場所をあたえた。', 'かべだけでない。'],
        ['2022年の洪水のあと、ソウルで何が起きた？', '市が半地下の家をなくしていく計画を発表した。', 'パンジハ。'],
        ['適応が緩和の代わりにならないのはなぜ？', '消える島や氷河のように、適応できない損失があるから。', '限界。'],
        ['不適応とは？', 'リスクをへらすための行動が、あとでリスクや不平等をふやすこと。', 'その場しのぎ。']]
    },
    las310u13: {
      w: ['On a hot June day in 1988, Hansen told a US Senate committee that global warming had begun and that he was 99 percent sure it was not natural variation. His testimony made front pages and helped bring the issue into public life.',
        null,
        'Warming stripes use one coloured stripe per year, from blue (cooler) to red (warmer), with no numbers or axes. They can be read in a second and were printed on clothes, buildings and social media.',
        null,
        'Mann\'s hockey-stick reconstruction was attacked politically, but later studies with more data and methods confirmed its main shape: a long, slightly declining handle and a sharp rise in the 20th century.'],
      wj: ['1988年6月の暑い日、ハンセンはアメリカ上院の委員会で、地球温暖化はもう始まっていて、それが自然のゆらぎでないことに99％確信があると話した。証言は一面にのり、この問題を人々の暮らしの話題にするのを助けた。',
        null,
        '温暖化のしま模様は、一年に一本の色のしまを使い、青（より寒い）から赤（より暖かい）へ、数字も目盛りもない。一目で読め、服や建物や SNS に広がった。',
        null,
        'マンのホッケースティックの復元は政治的に攻撃されたが、より多くのデータと方法を使ったのちの研究が、主な形をみとめた：長く少し下がる柄と、20世紀の急な上昇。'],
      r: {
        1: ['A TV program on whether humans are warming the climate invites one climate scientist and one person who rejects the science, and gives each exactly five minutes. Viewers conclude that "experts are split 50–50". What has gone wrong?',
          'False balance: equal time for a small minority view makes a strong scientific consensus look like an even debate',
          ['Nothing; equal time is always the most accurate way to report science', 'The program gave too much time to the scientist', 'The program should have invited no scientists at all'],
          'Balance is a good norm for political opinions, but for a question of evidence it can mislead. The Boykoffs showed how "balanced" coverage made the science look more uncertain than it was; accurate reporting shows how much agreement exists.'],
        3: ['Suppose you picked 100 articles about global warming at random from major US newspapers between 1988 and 2002. Based on the Boykoffs\' study, about how many would you expect to give roughly equal attention to the view that humans cause warming and the view that they do not?',
          'About half (roughly 50 articles)',
          ['Almost none, because newspapers followed the scientific consensus', 'All 100', 'About 5'],
          'In their random sample of 636 articles, 52.65 percent gave balanced coverage, although scientists overwhelmingly agreed that humans contribute to warming. A random sample lets you expect a similar share in any other random set from the same coverage.']
      },
      rj: {
        1: ['人が気候を暖めているかについての番組が、気候の科学者一人と、その科学をみとめない人一人をよび、それぞれにちょうど5分ずつあたえる。見た人は「専門家は半々に分かれている」と考える。何がまちがった？',
          'うその「つり合い」：小さな少数の見方に同じ時間をあたえると、強い科学の合意が五分五分の議論に見える',
          ['何もまちがっていない。同じ時間はいつも科学をいちばん正確に伝えるから', '番組は科学者に時間をあたえすぎた', '番組は科学者をだれもよぶべきでなかった'],
          'つり合いは政治の意見にはよい決まりだが、証拠の問いでは人をまどわせうる。ボイコフたちは、「つり合った」報道が科学を実際より不確かに見せたことを示した。正確な報道は、どれだけ合意があるかを示す。'],
        3: ['1988〜2002年のアメリカの大手の新聞から、地球温暖化の記事を100本ランダムにえらんだとする。ボイコフたちの研究からすると、人が温暖化を起こすという見方とそうでないという見方に、ほぼ同じ注意をはらう記事は、およそ何本あると予想できる？',
          '約半分（およそ50本）',
          ['ほとんどない。新聞は科学の合意にしたがったから', '100本全部', '約5本'],
          '彼らの636本のランダムな見本では、52.65％がつり合った報道だった。科学者の圧倒的多数は人が温暖化に加わると合意していたのに。ランダムな見本なので、同じ報道からの別のランダムな組でも、似た割合が予想できる。']
      },
      x: [['In Boykoff and Boykoff (2004), which newspapers made up the "US prestige press" they studied, and how many articles were in their sample?',
          'The New York Times, the Washington Post, the Los Angeles Times and the Wall Street Journal; 636 articles',
          ['Only local newspapers in Alaska; 12 articles', 'All newspapers in the world; 1 million articles', 'Only science journals; no newspapers'],
          'They chose these papers for their influence on other media and on policy, and drew a random sample of 636 articles about global warming from 1988 to 2002. Random sampling let them estimate patterns in the whole set of coverage.'],
        ['According to the IPCC FAQ "Are climate models improving?", how did the projections in the first IPCC report of 1990 compare with what happened later?',
          'The actual evolution of the climate since then has confirmed these early projections, once differences between the scenarios and actual emissions are accounted for',
          ['They were completely wrong in every way', 'No one has ever checked them', 'The climate has cooled since 1990, as predicted'],
          'Checking old forecasts against what happened is one of the strongest tests of a model. Early models were simpler but got the main pattern right, which is part of why scientists trust newer, more detailed models.']],
      xj: [['ボイコフとボイコフ（2004年）で、彼らが調べた「アメリカの有力紙」はどの新聞で、見本の記事はいくつだった？',
          'ニューヨーク・タイムズ、ワシントン・ポスト、ロサンゼルス・タイムズ、ウォール・ストリート・ジャーナル。636本',
          ['アラスカの地方紙だけ。12本', '世界のすべての新聞。100万本', '科学の雑誌だけ。新聞はなし'],
          '彼らは、ほかのメディアと政策への影響の大きさでこれらの新聞をえらび、1988〜2002年の地球温暖化の記事から636本をランダムに取り出した。ランダムな見本で、報道全体の形を見積もれた。'],
        ['IPCC のFAQ「気候のモデルはよくなっているか？」によると、1990年の最初の IPCC 報告の予測は、その後起きたこととくらべてどうだった？',
          'シナリオと実際の排出のちがいを考えに入れると、その後の気候の実際の進み方が、この早い予測をみとめた',
          ['どの点でも完全にまちがっていた', 'だれも確かめたことがない', '予測どおり、1990年から気候は冷えた'],
          '昔の予測を実際に起きたこととくらべるのは、モデルのいちばん強い試験の一つだ。早いモデルは単純だったが主な形を正しくとらえた。科学者が新しい、よりくわしいモデルを信頼するわけの一つだ。']],
      f: { tm: 'Example: "Good climate communication is accurate about uncertainty but does not invent it. \'Balance\' works for opinions, but when about half of prestige-press articles from 1988 to 2002 gave equal weight to a small minority, readers learned that scientists were split when they were not. Visuals can help or hurt: the hockey stick became both an icon and a target, while the warming stripes say one thing with no numbers. If I explained climate change to my family, I would start with what is certain, show one clear picture, and then say honestly what is still uncertain."',
        tmj: '例：「よい気候の伝え方は、不確かさについて正確だが、不確かさを作り出さない。『つり合い』は意見にはよいが、1988〜2002年の有力紙の記事の約半分が小さな少数に同じ重みをあたえたとき、読者は、科学者が分かれていないのに分かれていると学んだ。絵は助けにも害にもなる：ホッケースティックは象徴にも標的にもなり、しま模様は数字なしで一つのことを言う。家族に気候変動を説明するなら、確かなことから始め、はっきりした絵を一つ見せ、それからまだ不確かなことを正直に言う。」',
        refs: ['M. E. Mann, R. S. Bradley and M. K. Hughes (1998), Global-scale temperature patterns and climate forcing over the past six centuries, Nature 392, 779–787', 'N. Oreskes (2004), The scientific consensus on climate change, Science 306, 1686', 'N. Oreskes and E. M. Conway (2010), Merchants of Doubt, Bloomsbury Press'] },
      ...RD(src('M. T. Boykoff and J. M. Boykoff (2004), Balance as bias: global warming and the US prestige press, Global Environmental Change 14, 125–136', 'M・T・ボイコフと J・M・ボイコフ（2004年）「偏りとしてのつり合い：地球温暖化とアメリカの有力紙」『地球環境変化』第14巻（英語）', 'https://sciencepolicy.colorado.edu/admin/publication_files/2004.33.pdf', 55,
          'What do the authors mean by "failed discursive translation"? How did they choose their sample? Copy the sentence giving the share of "balanced" articles. Why do they argue that a norm meant to be fair produced bias?',
          '著者たちの言う「言説の翻訳の失敗」とは？ 見本をどうえらんだ？ 「つり合った」記事の割合を示す文を書きうつす。公平のための決まりがかたよりを生んだと、なぜ論じる？'),
        faq('3.1', 'How do we know humans are responsible for climate change?', '人が気候変動に責任があると、どうしてわかるのか？', 6,
          'List the lines of evidence the FAQ combines. Which one would you use in a one-minute explanation to a friend?',
          'FAQ が組み合わせる証拠の筋をあげる。友だちへの1分の説明ではどれを使う？'),
        faq('3.3', 'Are climate models improving?', '気候のモデルはよくなっているか？', 10,
          'How did the projections of the 1990 report compare with what happened later? What are two ways models have improved?',
          '1990年の報告の予測は、その後起きたこととくらべてどうだった？ モデルがよくなった点を二つあげる。'),
        src('Ed Hawkins, "Show Your Stripes" (University of Reading)', 'エド・ホーキンス「しま模様を見せよう」（レディング大学、英語）', 'https://showyourstripes.info/', 5,
          'Make the warming stripes for your own country. Describe in two sentences what a viewer with no science background would understand from them, and what they would miss.',
          '自分の国の温暖化のしま模様を作る。科学を学んでいない人がそこから何を理解し、何を見のがすかを二文で書く。'),
        tb('an', '15.5', 'News Media, the Public Sphere, and Nationalism', '15-5-news-media-the-public-sphere-and-nationalism', 17,
          'What is the public sphere, according to Habermas as the section explains him? What role do news media play in it? Why might a shared picture of climate science matter for a public sphere?',
          'この節が説明するハーバーマスによると、公共圏とは？ ニュースのメディアはそこでどんな役わりをはたす？ 気候の科学について共有された絵が、公共圏にとってなぜ大事かもしれない？'),
        qp('an', 15, 'ct', 'Answer two critical thinking questions, then design a one-minute news segment on a climate study that avoids false balance.', '批判的思考の問いを二つ答え、うその「つり合い」をさける、気候の研究についての1分のニュースのコーナーを組み立てる。')),
      px: [['What did Hansen tell the US Senate in 1988?', 'Global warming had begun, and he was 99 percent sure it was not natural variation.', 'A hot June day.'],
        ['What is false balance?', 'Treating a small minority view as equal to a strong scientific consensus.', 'Equal time, unequal evidence.'],
        ['What are warming stripes?', 'One colored stripe per year from blue to red, with no numbers.', 'Ed Hawkins, 2018.'],
        ['What did the Boykoffs find?', 'About half of articles (1988–2002) gave roughly equal attention to both views.', 'Prestige press.'],
        ['What happened to the hockey stick graph?', 'Later studies with more data confirmed its main shape.', 'Icon and target.'],
        ['What is the rule for communicating uncertainty?', 'Be accurate about it, but do not invent it.', 'Honest, not doubtful.']],
      pxj: [['1988年にハンセンはアメリカ上院に何と言った？', '地球温暖化は始まっていて、自然のゆらぎでないことに99％確信がある。', '6月の暑い日。'],
        ['うその「つり合い」とは？', '小さな少数の見方を、強い科学の合意と同じに扱うこと。', '同じ時間、ちがう証拠。'],
        ['温暖化のしま模様とは？', '一年に一本、青から赤への色のしまで、数字はない。', 'エド・ホーキンス、2018年。'],
        ['ボイコフたちは何を見つけた？', '1988〜2002年の記事の約半分が、二つの見方にほぼ同じ注意をはらった。', '有力紙。'],
        ['ホッケースティックのグラフはどうなった？', 'より多くのデータを使ったのちの研究が主な形をみとめた。', '象徴で標的。'],
        ['不確かさを伝える決まりは？', 'それについて正確に。でも作り出さない。', '正直に、うたがわしくなく。']]
    },
    las310u14: {
      w: ['The IPCC does not run its own research. Thousands of volunteer scientists assess published studies, the drafts go through open review, and governments approve the Summary for Policymakers line by line.',
        'Climate change involves the physical science, the impacts on people and nature and how to adapt, and the many ways to cut emissions. No single field covers all of these, so each working group brings different experts.',
        null,
        'The IPCC was set up in 1988 by the World Meteorological Organization (WMO) and the United Nations Environment Programme (UNEP).',
        'China announced its aim of carbon neutrality before 2060 in September 2020, and Japan and South Korea announced net zero by 2050 in October 2020: within about a month of each other.'],
      wj: ['IPCC は自分では研究をしない。何千人のボランティアの科学者が発表された研究を評価し、下書きは開かれた査読を通り、各国政府が政策決定者向け要約を一行ずつ承認する。',
        '気候変動は、自然科学、人と自然への影響と適応のしかた、排出をへらす多くの方法にかかわる。これを一つの学問ではおおえないので、各作業部会にちがう専門家が集まる。',
        null,
        'IPCC は1988年に、世界気象機関（WMO）と国連環境計画（UNEP）が作った。',
        '中国は2020年9月に2060年までの炭素中立の目標を、日本と韓国は2020年10月に2050年までのネットゼロを発表した：たがいに約1か月のうちに。'],
      r: {
        2: ['A company announces it will reach "net zero by 2050", yet its plan says it will still emit about 10 percent of today\'s emissions in 2050. Is that a contradiction?',
          'Not necessarily: net zero means any remaining emissions are balanced by an equal amount of removals, for example by forests or direct air capture',
          ['Yes, because net zero means no activity at all', 'Yes, because net zero means zero electricity use', 'No, because net zero only means planting one tree per year'],
          'Net zero is about the balance, not about reaching exactly zero emissions. The hard questions are whether the removals are real and lasting, and whether the remaining emissions are truly the hardest to cut.']
      },
      rj: {
        2: ['ある会社が「2050年までにネットゼロ」と発表するが、その計画では2050年にもいまの排出の約10％を出す。これは矛盾？',
          'かならずしもそうではない：ネットゼロとは、残る排出が、森や空気から直接回収するなどの同じ量の除去でつり合うこと',
          ['矛盾だ。ネットゼロは何の活動もしないことだから', '矛盾だ。ネットゼロは電気をまったく使わないことだから', '矛盾ではない。ネットゼロは年に木を一本植えるだけのことだから'],
          'ネットゼロはつり合いのことで、排出をちょうどゼロにすることではない。むずかしい問いは、除去が本物で長続きするか、残る排出が本当にいちばんへらしにくいものか、だ。']
      },
      x: [['According to the "Principles Governing IPCC Work", what should IPCC reports be with respect to policy?',
          'Neutral with respect to policy, although they may deal objectively with factors relevant to particular policies',
          ['They should tell each government exactly which laws to pass', 'They should support whichever party is in power', 'They should avoid all socio-economic information'],
          'The IPCC assesses information on a "comprehensive, objective, open and transparent basis". It lays out options and their consequences but leaves the choice to governments, which is part of why its findings are widely accepted.'],
        ['In his October 2020 policy speech, how did Prime Minister Suga describe the relationship between climate action and the economy?',
          'He declared that Japan would aim for net-zero greenhouse gas emissions by 2050 and said addressing climate change is no longer a constraint on economic growth',
          ['He said climate action must wait until the economy is larger', 'He said Japan would leave the Paris Agreement', 'He did not mention climate change at all'],
          'Suga presented a "virtuous cycle of the economy and the environment" as a pillar of growth strategy. Placing climate in a speech about the whole national agenda shows the many lenses at work: economics, technology and politics at once.'],
        ['According to IPCC Working Group III, what can be used as a basis for evaluating climate action in the context of sustainable development?',
          'The UN Sustainable Development Goals (SDGs)',
          ['The price of gold', 'The number of climate conferences held', 'Only the rate of GDP growth'],
          'Section D.1 notes that climate actions have both synergies and trade-offs with other goals such as health, food and jobs. Using the SDGs helps decision-makers see these links, which is another way of thinking across fields.']],
      xj: [['「IPCC の作業を定める原則」によると、IPCC の報告は政策に対してどうあるべき？',
          '政策に対して中立。ただし、ある政策にかかわる要因を客観的に扱うことはある',
          ['各国政府にどの法律を通すかを正確に言うべき', '政権をにぎる党を支えるべき', '社会と経済の情報はすべてさけるべき'],
          'IPCC は情報を「包括的、客観的、開かれた、透明な」やり方で評価する。選択肢とその結果をならべるが、えらぶのは政府にまかせる。それが、その結論が広く受け入れられるわけの一つだ。'],
        ['2020年10月の所信表明演説で、菅首相は気候の行動と経済の関係をどう言った？',
          '2050年までに温室効果ガスの排出をネットゼロにすると宣言し、気候変動への対応はもう経済成長の制約ではないと言った',
          ['経済がもっと大きくなるまで気候の行動は待つべきだと言った', '日本はパリ協定からぬけると言った', '気候変動にまったくふれなかった'],
          '菅首相は「経済と環境の好循環」を成長戦略の柱としてしめした。国の課題全体の演説の中に気候をおくことは、多くのレンズが同時にはたらくことを示す：経済、技術、政治が一度に。'],
        ['IPCC 第3作業部会によると、持続可能な開発のなかで気候の行動を評価する土台として何を使える？',
          '国連の持続可能な開発目標（SDGs）',
          ['金の値段', '開かれた気候の会議の数', 'GDP の成長率だけ'],
          'D.1 は、気候の行動には、健康、食べ物、仕事のようなほかの目標との相乗効果とトレードオフの両方があると書く。SDGs を使うと決める人がこうしたつながりを見られる。これも分野をこえて考える一つのやり方だ。']],
      f: { tm: 'Example: "Take Korea\'s net zero goal for 2050. Physics sets the budget: warming tracks cumulative CO₂, so the path matters, not only the end year. Engineering sets costs: solar, wind and batteries follow learning curves, but steel and cement are harder. Economics and politics set the rules: a carbon price, the emissions trading system, and international pressure. Psychology decides what people accept, and ethics asks who carries the burden, inside Korea and abroad. Each lens alone gives a partial answer; together they show what a realistic and fair plan needs."',
        tmj: '例：「韓国の2050年ネットゼロの目標をとりあげる。物理学が予算を決める：温暖化は累積の二酸化炭素にそうので、終わりの年だけでなく道すじが大事だ。工学が費用を決める：太陽光、風力、電池は学習曲線にそうが、鉄とセメントはむずかしい。経済学と政治学が決まりを作る：炭素の値段、排出量取引、国際的な圧力。心理学は人が何を受け入れるかを決め、倫理学は、韓国の中と外で、だれが負担を背負うかを問う。一つのレンズだけでは答えの一部しか出ない。合わせると、現実的で公平な計画に何が要るかが見える。」',
        refs: ['IPCC (2023), AR6 Synthesis Report: Climate Change 2023', 'M. Hulme (2009), Why We Disagree About Climate Change, Cambridge University Press', 'C. P. Snow (1959), The Two Cultures and the Scientific Revolution, Cambridge University Press'] },
      ...RD(src('IPCC, "Principles Governing IPCC Work" (1998, amended to 2013)', 'IPCC「IPCC の作業を定める原則」（1998年、2013年までの改正）（英語）', 'https://www.ipcc.ch/site/assets/uploads/2018/09/ipcc-principles.pdf', 7,
          'Copy the sentence describing the role of the IPCC. What must IPCC reports be with respect to policy? Why is review "an essential part of the IPCC process"?',
          'IPCC の役わりをえがく文を書きうつす。IPCC の報告は政策に対してどうあるべき？ なぜ査読は「IPCC の手続きのかなめ」なのか？'),
        src('IPCC (2022), Mitigation of Climate Change, Summary for Policymakers, Sections D.1 and E.1–E.3', 'IPCC（2022年）気候変動の緩和、政策決定者向け要約 D.1 と E.1〜E.3（英語）', WG3, 30,
          'What does D.1 say about synergies and trade-offs between climate action and sustainable development? Which kinds of barriers to feasibility does E.1 list? According to E.3, when is climate governance most effective?',
          'D.1 は、気候の行動と持続可能な開発の相乗効果とトレードオフについて何と言う？ E.1 は実行できるかのどんなさまたげをあげる？ E.3 によると、気候の統治はいつ最もよくはたらく？'),
        src('Prime Minister of Japan, Policy Speech by Prime Minister Suga Yoshihide to the 203rd Session of the Diet (26 October 2020)', '菅義偉首相の第203回国会での所信表明演説（2020年10月26日、首相官邸の英訳）', 'https://japan.kantei.go.jp/99_suga/statement/202010/_00006.html', 35,
          'Read the whole speech. Where does the climate declaration come in the speech, and which other priorities surround it? Copy the declaration about 2050. Which "lenses" from this course (economics, engineering, politics, psychology, ethics) can you find in the speech?',
          '演説の全体を読む。気候の宣言は演説のどこに来て、まわりにどんな優先の課題がある？ 2050年についての宣言を書きうつす。この科目のどの「レンズ」（経済学・工学・政治学・心理学・倫理学）が演説に見つかる？'),
        faq('10.1', 'How can we provide useful climate information for regional stakeholders?', '地域の関係者に役立つ気候の情報をどう提供できるか？', 7,
          'Why is climate information useful only when it is relevant to the people making decisions? Give an example from your own region.',
          '気候の情報が、決める人にとって意味があるときだけ役に立つのはなぜ？ 自分の地域の例をあげる。'),
        tb('ip', '15.1', 'The Problem of Global Governance', '15-1-the-problem-of-global-governance', 4,
          'What is global governance? Why does the anarchic nature of the international system make it hard?',
          'グローバル・ガバナンスとは？ 国際のしくみが無政府であることが、なぜそれをむずかしくする？'),
        tb('ip', '15.3', 'The United Nations and Global Intergovernmental Organizations (IGOs)', '15-3-the-united-nations-and-global-intergovernmental-organizations-igos', 20,
          'What are intergovernmental organizations? What are the sources and limits of the UN\'s power? How does this help explain why the IPCC informs but does not command?',
          '政府間組織とは？ 国連の力の源と限界は何？ それは、IPCC が知らせるが命令はしないわけをどう説明する助けになる？')),
      px: [['How does the IPCC produce its reports?', 'Scientists review published studies, and governments approve the summaries.', 'No own lab.'],
        ['Why does the IPCC have three working groups?', 'Climate change involves physical science, impacts and adaptation, and mitigation.', 'Many fields.'],
        ['What does net zero mean?', 'Remaining emissions are balanced by removals.', 'Balance.'],
        ['Who set up the IPCC in 1988?', 'Two UN bodies: the WMO and UNEP.', 'United Nations.'],
        ['When did China, Japan and Korea announce their neutrality goals?', 'Within about a month in autumn 2020.', '2060 and 2050.'],
        ['Why is thinking across fields necessary for climate?', 'Each lens shows something others miss; the whole problem needs all of them.', 'Ten lenses.']],
      pxj: [['IPCC は報告をどう作る？', '科学者が発表された研究を評価し、政府が要約を承認する。', '自分の研究所はない。'],
        ['IPCC に作業部会が三つあるのはなぜ？', '気候変動は自然科学、影響と適応、緩和にかかわるから。', '多くの分野。'],
        ['ネットゼロとは？', '残る排出が除去でつり合うこと。', 'つり合い。'],
        ['1988年に IPCC を作ったのは？', '国連の二つの機関：WMO と UNEP。', '国連。'],
        ['中国・日本・韓国が中立の目標を発表したのはいつ？', '2020年秋の約1か月のうち。', '2060年と2050年。'],
        ['気候に分野をこえた考えが要るのはなぜ？', 'どのレンズもほかが見落とすものを見せ、問題全体には全部が要るから。', '十のレンズ。']]
    },
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 人物・年代を思い出すだけの問いを、中身を問う問いに（2026-12-17 ひびき「人物とか年代はそんな大事ではないことがある。内容が」）。
// 答えが人名・年のものは中身の問いに書きかえ、問いの文に年がついているだけのものは年を消す（年そのものが要点・計算の問いはそのまま）。前の版の学生には前の問い
TW_EDR('las310', '2027-04', {
  "las310u8": {
    x: {
      0: ["Under Article 14 of the Paris Agreement, what is the global stocktake for?","To assess the world’s collective progress toward the Agreement’s goals",["To fine each country that misses its own national target","To set one single emissions limit for every nation","To decide which countries may leave the Agreement early without paying any penalty"],"Article 14 sets a regular stocktake, first in 2023 and then every five years, to assess collective progress and inform stronger national plans."]
    }
  }
}, {
  "las310u8": {
    x: {
      0: ["パリ協定第14条で、世界全体の進みぐあいの点検（グローバル・ストックテイク）は何のため？","協定の目標に向けて、世界全体がどこまで進んだかを評価するため",["目標にとどかない国それぞれに、罰金を科すため","すべての国に、同じ1つの排出の上限を決めるため","どの国が、罰を受けずに協定から早めにぬけてよいかを決めるため"],"第14条は、2023年に始まり5年ごとに、世界全体の進みを評価する点検を定め、各国のより強い計画に生かす。"]
    }
  }
});

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las310', '2027-04', {
  "las310u14": {
    4: ["What does \"net zero\" mean in the goals China, Japan and South Korea announced?","Remaining emissions are balanced by removals",["All factories stop burning anything at once","Each country plants one tree for every person","Emissions are moved to other countries instead"],"Net zero means any remaining emissions are balanced by removals; the three countries set such goals within about a month in 2020."]
  }
}, {
  "las310u14": {
    4: ["中国・日本・韓国が発表した目標の「正味ゼロ（ネットゼロ）」とは？","残った排出を、取りのぞく量でつり合わせること",["すべての工場が、一度に何も燃やさなくなること","国ごとに、1人あたり木を1本ずつ植えること","排出を、ほかの国にうつしてしまうこと"],"正味ゼロは、残る排出を取りのぞく量でつり合わせること。3か国は2020年に約1か月のうちに発表した。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las310', '2027-04', {
  "las310u1": { q: {
    0: "That the Earth had been slowly cooling since the last ice age ended, year after year",
    3: "The exact speed of light as it passes through water vapor and carbon dioxide gas",
    4: "Computers were already invented in the 1850s, so the first climate models were run on them by Tyndall and Foote, and warming came straight out of those models"
  }, x: {
    2: "The Sun has grown much brighter since 1970, so the Earth has been taking in more energy only because of the Sun and not because of any gases"
  } },
  "las310u2": { q: {
    1: "Volcanoes in the Northern Hemisphere erupt mostly in winter, releasing large amounts of carbon dioxide, and then stay quiet all through the summer months"
  }, x: {
    0: "It fell steadily after 1965, because the air over Mauna Loa was cleaned by new laws on factories and cars across the Pacific"
  } },
  "las310u3": { q: {
    0: "Old newspaper weather reports from around the world, collected and compared year by year over the last 800,000 years",
    1: "It never changed and stayed at about 400 ppm in both cold and warm periods",
    2: "Human farming and the clearing of forests by the first farmers",
    4: "In about 800,000 years, about the same speed as the natural cycles of the past"
  }, x: {
    0: "Directly, by moving the continents closer to the poles every winter and then further away again each summer, so the ice spread",
    1: "About one year, the same as one trip around the Sun"
  } },
  "las310u4": { q: {
    3: "Not at all; it has stayed the same temperature",
    4: "The temperature inside a refrigerator, which is only a few degrees colder than a room but keeps the food inside it much the same, so a few degrees make little difference"
  }, x: {
    0: "Because the Paris goal is really 2.5 °C, so 1.55 °C in one year is still far below the limit that was set"
  } },
  "las310u5": { q: {
    0: "The first is talking about the Moon, which has no air and no water, and the second is talking about the Earth with its air, so both are right about different places",
    1: "Ice blocks the wind, so when it melts the air near the ground cannot cool down",
    2: "0 to 0.5 °C, best estimate 0.2 °C, so doubling does little"
  }, x: {
    1: "Europe will immediately enter an ice age, because the Gulf Stream is expected to stop completely within a few years"
  } },
  "las310u6": { q: {
    0: "China, with more than half of all emissions",
    1: "Country A, because only the yearly amount matters and CO₂ leaves the air within about a year of being emitted, so 5 billion beats 3 billion tonnes each year",
    3: "India, about 50 percent of the world total"
  } },
  "las310u7": { q: {
    0: "A tax on imports that a country puts on goods from outside",
    2: "One of them ignored carbon dioxide and studied only methane from farms",
    3: "It bans all fossil fuels at once and gives no permits to anyone"
  }, x: {
    1: "It has had no effect anywhere it was used, so all carbon prices were removed in every country and replaced with complete bans on cars and on factories"
  } },
  "las310u8": { q: {
    0: "A country that plants trees for free to help others cut their emissions",
    1: "Ozone was not important, so nobody cared whether companies kept making CFCs or not",
    3: "Refrigerators were banned worldwide in 2016, so the company had to stop making them altogether and start selling something completely different",
    4: "It banned CFCs far too quickly, before companies had any substitutes ready to use in their factories"
  }, x: {
    1: "Banning all international trade until every country in the world cuts its emissions by exactly the same amount each year"
  } },
  "las310u9": { q: {
    0: "A default effect: people simply choose whatever answer comes first on the survey form, without thinking about what the question means",
    1: "Had no effect at all, because people never read the reports that came with their bills"
  }, x: {
    0: "By asking ten people in one town what they thought of the reports; they said that the reports had cut their energy use by about half"
  } },
  "las310u10": { q: {
    2: "No agreement anywhere deals with moving people; Tuvalu would have to give up being a country as soon as its people move abroad to live and work",
    4: "Nobody should pay, because the harm is shared by everyone in the world equally"
  }, x: {
    0: "Whoever emits least must pay most, because poor countries have the most to gain from acting first and acting fastest",
    1: "It ignores who emitted, and asks every country to pay exactly the same amount whatever it did in the past"
  } },
  "las310u11": { q: {
    2: "They use solar panels instead of fuel, which follow a completely different curve",
    3: "Batteries lasted longer and longer each time the total production of airplanes doubled"
  }, x: {
    0: "A law that costs never change over time at all, whatever the amount of the technology produced each year",
    1: "They doubled, because the metals became scarce"
  } },
  "las310u12": { q: {
    0: "They mean the same thing: both are just different words for cutting emissions",
    2: "Building ever higher concrete walls along the river, as in the old Dutch dike plans of earlier centuries",
    3: "It moved the capital to a city far from the river and the sea",
    4: "Adaptation is always free, so it should simply be used instead of mitigation"
  }, x: {
    0: "There is no difference; both mean adaptation has already become completely impossible everywhere, in every ecosystem and in every country, whatever is spent on it",
    1: "It has no volunteers at all and is run only by foreign armies, which fly in from abroad after each cyclone has passed"
  } },
  "las310u13": { q: {
    0: "CO₂ was harmless, and the small warming seen so far came only from changes in the Sun",
    2: "A tax table that shows how much the carbon of each single year cost",
    4: "It was banned by the courts and removed from all reports"
  }, x: {
    0: "Only science journals such as Nature and Science, with no newspapers at all; about 6,000 articles in total",
    1: "No one has ever checked them, because the computer models of 1990 were lost long ago and the early reports were never kept anywhere, so there is nothing to compare"
  } },
  "las310u14": { q: {
    0: "Companies write them and pay for them, and then governments simply sign them",
    1: "To compete with each other and decide which group writes the best and most popular report each time",
    2: "Yes, because net zero means no activity of any kind at all, so a company with even a small amount of emissions left in 2050 has broken its promise"
  }, x: {
    0: "They should support whichever party is in power and recommend the policies that party already prefers, without looking at other choices",
    1: "He did not mention climate change at all, and said that the economy must come first and grow again before any action on greenhouse gas emissions could even be discussed"
  } }
}, {
  "las310u1": { q: {
    0: "地球が氷期のあとからずっと少しずつ冷えてきていて、これからも冷えていくこと",
    2: "約20度、可能性が高い範囲は15〜25度で、とても大きい",
    3: "水蒸気や二酸化炭素などの気体の中を、光がどれくらいの速さで進むか、その正確な速さ",
    4: "コンピューターは1850年代にもう発明されていて、ティンダルとフットがそれで最初の気候のモデルを動かし、そのモデルの中から温暖化がはじめて見つかった"
  } },
  "las310u2": { q: {
    1: "日本の工場が毎年夏のあいだ休みになり、秋から春にかけてまた動きだして、二酸化炭素を多く出すから"
  }, x: {
    0: "1965年のあとはまったく上がらず、工場の新しい法律のおかげで、マウナロアの空気の二酸化炭素はずっと下がり続けた"
  } },
  "las310u3": { q: {
    0: "世界中の昔の新聞の天気の記事。この80万年のあいだに書かれたものを集めて、年ごとにくらべる",
    1: "変わらなかった。寒い時期も温かい時期も、ずっと約400 ppmのままだった",
    2: "最初の農民による人の農業と、森を切りひらくこと",
    3: "氷の中にとじこめられた泡の色の、こさのちがいで",
    4: "まったく同じ速さで、自然の周期と同じように何十万年かかって上がった"
  }, x: {
    0: "直接に。冬ごとに大陸を極のほうへ動かし、夏にはまたもとの場所へもどして、氷を広げることで",
    1: "約1年、地球が太陽を一周するのと同じ"
  } },
  "las310u4": { q: {
    2: "ちょうど1％だけ多くなる。気温が1度上がると、暑い日もその割合と同じだけ増えるから",
    4: "冷蔵庫の中の温度。部屋より数度寒いだけで、中の食べ物はほとんど変わらないので、地球でも数度の差はほとんど何も変えないと言える"
  }, x: {
    0: "測定がまちがっていて、本当の気温は1850〜1900年とほとんど同じだったから"
  } },
  "las310u5": { q: {
    0: "一人目は空気のない月の話をしていて、二人目は地球の話をしているので、二人とも別々のものについて、それぞれ正しく言っている",
    1: "氷が風をふさいでいたので、とけると地面の近くの空気が冷えなくなるから",
    2: "0〜0.5度、最良の見積もりは0.2度"
  }, x: {
    1: "北大西洋は何も変わらず、大西洋の子午面循環もメキシコ湾流も、いまとまったく同じ速さで流れ続ける"
  } },
  "las310u6": { q: {
    0: "中国、半分よりずっと多い",
    1: "A国。二酸化炭素は1年ほどで空気から消えるので、温暖化は毎年の排出量だけで決まり、多く出す国が多く起こすから（毎年50億トン対30億トン）",
    3: "米国。世界の約50％"
  } },
  "las310u7": { q: {
    0: "会社が取引の中で自分のために得る利益のこと",
    1: "排出の報告を禁止する。数字が出なければ、会社は来年の値段を心配しなくてよくなるから",
    2: "一方がちがう惑星を調べ、地球の被害を見なかったから"
  }, x: {
    1: "どこでもまったく効果がなかったので、炭素の値段づけはすべてやめられ、車や工場を禁止するきまりに置きかえられた"
  } },
  "las310u8": { q: {
    0: "ほかの国のために、お金をとらずに自分で木を植える国",
    1: "オゾンは大事でなかったので、会社がフロンをつくり続けても、だれも気にしなかったから",
    3: "2016年に冷蔵庫が世界中で禁止されたので、その会社は冷蔵庫をつくるのをやめ、ほかの品物にかえる必要があったから",
    4: "代わりがないうちに、フロンをすぐに禁じてしまった"
  }, x: {
    1: "すべての国が同じだけ排出をへらすまで、すべての国際貿易を禁止して、どの国も外と売り買いできなくする"
  } },
  "las310u9": { q: {
    0: "学習曲線：同じ質問を何度も聞かれると、人はだんだん答えに慣れて、まちがえることが少なくなっていく",
    1: "電気代を上げて、家庭が電気を使いにくくなるようにした",
    4: "おそれると人は動きすぎて、かえってまちがった方向に走るから"
  }, x: {
    0: "1つの町の10人に、報告をどう思うか意見を聞いて測り、その人たちは報告でエネルギーの使用が約半分にへったと答えた"
  } },
  "las310u10": { q: {
    2: "京都議定書。島そのものをより安全な海へ動かし、国民が外国へ行かずに、そのまま島で住み続けられるようにする（年に最大2800人）",
    4: "だれもはらわない。害はみんなで同じに分けるから"
  }, x: {
    1: "だれが出したかを無視して、どの国にも、むかし何をしたかに関係なく、同じだけはらわせることになる"
  } },
  "las310u11": { q: {
    2: "原子力発電所は電気をつくらないので、学習が要らないから",
    3: "飛行機をつくればつくるほど、1機あたりの飛ぶ速さが、だんだんおそくなっていった"
  }, x: {
    0: "費用は生産の量やつくった総数に関係なく、いつまでも決して変わらないという法則",
    1: "約5％だけ下がり、ほとんど変わらなかった"
  } },
  "las310u12": { q: {
    0: "同じ意味で、どちらも排出をへらすことを指す、ちがう呼び方にすぎない",
    1: "海面が下がり、サイクロンがほとんど来なくなったから",
    2: "国の首都を川から遠い高いところへ移し、そこにまったく新しい町をつくって、人々をみんなそちらへ移す",
    3: "国の首都を、ソウルから川のない別の町に移すことを決めた"
  }, x: {
    0: "ちがいはない。どちらも、すべての国とすべての生態系で、お金をいくらかけても、どこでも適応がもうまったくできなくなったという同じ意味",
    1: "外国の軍隊だけで動かしていて、サイクロンのたびに外から飛行機で来て、終わったあとに人々を助ける"
  } },
  "las310u13": { q: {
    0: "CO₂は無害で、それまでのわずかな暖かさは、太陽の変化だけから来ている",
    2: "炭素の税が毎年いくらだったかを、数字で示した表",
    4: "裁判所によって使うことが禁止され、それからすべての報告からけされた"
  }, x: {
    0: "ネイチャーやサイエンスなどの科学の雑誌だけで、新聞はまったく入っていない。調べた記事はぜんぶで約6000本だった",
    1: "だれも確かめたことがない。1990年のコンピューターのモデルはずっと前になくなり、そのころの報告もどこにも残されていないから"
  } },
  "las310u14": { q: {
    0: "会社が書いてお金を出し、そのあと各国の政府がそのまま署名する",
    1: "たがいに競い合い、どの部会がいちばんよい報告を書けるかを毎回決めるため",
    2: "矛盾だ。ネットゼロとは何の活動もまったくしないことなので、2050年に少しでも排出が残る会社は、約束をやぶっていることになる"
  }, x: {
    0: "政権をにぎる党を支え、その党がすでに好んでいる政策を、そのまますすめるべき",
    1: "気候変動にはまったくふれず、温室効果ガスの排出への行動を考えるより先に、まず経済を立て直して成長させることが大事だと言った",
    2: "金の値段と、世界の株の市場の毎日の動き"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las310', '2027-04', {
  "las310u1": {"now":["A parked car in the sun gets much hotter inside than the air outside.","Foote showed in 1856 that carbon dioxide traps heat in sunlight. The greenhouse effect still warms our planet."],"nowj":["日なたにとめた車の中が、外の空気よりずっと熱くなる。","フットは1856年、二酸化炭素が日光の熱をためると示した。温室効果は今も、地球を温める。"]},
  "las310u2": {"now":["A climate dashboard shows carbon dioxide rising year after year.","Keeling's daily measurements created the famous rising curve. Long, careful records still reveal slow changes."],"nowj":["気候のダッシュボードが、二酸化炭素が年々上がるのを示す。","キーリングの毎日の測定が、有名な上がる曲線を作った。長くていねいな記録は今も、ゆっくりした変化を明らかにする。"]},
  "las310u3": {"now":["Scientists drill ice cores to compare today's air with the ancient past.","Antarctic ice holds air bubbles from 800,000 years ago. Ice cores still show today's CO2 is far above natural cycles."],"nowj":["科学者が氷床コアを掘り、今の空気と大昔をくらべる。","南極の氷には、80万年前の空気の泡が残る。氷床コアは今も、今のCO2が自然の周期をはるかにこえていると示す。"]},
  "las310u4": {"now":["A heat wave sets new records, and people ask if 1 degree really matters.","A small rise in average temperature makes extremes much more common. Small averages still hide big shifts at the edges."],"nowj":["熱波が記録を更新し、人が1度で本当にちがうのかと問う。","平均気温の小さな上昇が、極端な気象をずっと起こりやすくする。小さな平均は今も、端の大きな変化をかくす。"]},
  "las310u5": {"now":["Melting Arctic ice exposes dark water that absorbs more heat.","Feedback loops amplify warming beyond the direct effect of CO2. Tipping points still raise the stakes."],"nowj":["北極の氷がとけ、熱を多く吸う暗い海面が出てくる。","フィードバックの輪が、CO2の直接の効果以上に温暖化を強める。転換点は今も、危険を高める。"]},
  "las310u6": {"now":["Countries argue over who should cut emissions most at a climate summit.","Responsibility looks different by annual, per-person or historical emissions. Fairness debates still stall agreements."],"nowj":["気候サミットで、だれがいちばん排出を減らすべきかで国々がもめる。","責任は、年間、1人あたり、歴史的な排出のどれで数えるかで変わる。公平さの議論は今も、合意を止める。"]},
  "las310u7": {"now":["A government adds a carbon price to fuel and returns the money to citizens.","Economists suggest pricing carbon so polluters pay the hidden cost. Carbon pricing still spreads around the world."],"nowj":["政府が燃料に炭素の値段をつけ、そのお金を市民に返す。","経済学者は、汚染する人がかくれた費用を払うよう炭素に値段をつけることを勧める。炭素価格は今も、世界に広がっている。"]},
  "las310u8": {"now":["Nations agree to phase out a harmful chemical, but climate talks drag on.","The Montreal Protocol saved the ozone layer because alternatives were cheap. Climate action is still harder because energy is everywhere."],"nowj":["国々が有害な化学物質をなくすことに合意するが、気候の交渉は長引く。","モントリオール議定書は、代わりが安かったのでオゾン層を救った。エネルギーはどこにでもあるので、気候対策は今もむずかしい。"]},
  "las310u9": {"now":["People know about climate change but still choose to fly or drive.","Climate risk feels distant in time, place and certainty. Psychological distance still slows action."],"nowj":["人は気候変動を知っていても、飛行機や車を選ぶ。","気候のリスクは、時間、場所、確かさで遠く感じる。心理的な距離は今も、行動を遅らせる。"]},
  "las310u10": {"now":["A low-lying island nation asks rich countries for help with rising seas.","Tuvalu faces losing its land through little fault of its own. Climate justice still asks who should pay."],"nowj":["低い島国が、海面上昇への助けを豊かな国に求める。","ツバルは、自分たちのせいではほとんどないのに国土を失いかねない。気候の正義は今も、だれが払うべきかを問う。"]},
  "las310u11": {"now":["Rooftop solar panels become affordable for ordinary homes.","Wright's law says costs fall as production grows, and solar became 99% cheaper. Learning curves still drive clean tech."],"nowj":["屋根の太陽光パネルが、ふつうの家でも手ごろになる。","ライトの法則は生産が増えると費用が下がると言い、太陽光は99%安くなった。学習曲線は今も、きれいな技術を進める。"]},
  "las310u12": {"now":["A city builds early warning systems and shelters for cyclones.","Bangladesh cut cyclone deaths sharply through preparation. Adaptation still saves lives as warming continues."],"nowj":["市が、サイクロンに備えて早期警報と避難所を作る。","バングラデシュは備えでサイクロンの死者を大きく減らした。適応は今も、温暖化が続く中で命を救う。"]},
  "las310u13": {"now":["A weather forecast links a heat wave to climate change.","Hansen's 1988 testimony brought climate science to the public. How it is told still affects how people respond."],"nowj":["天気予報が、熱波と気候変動を結びつけて伝える。","ハンセンの1988年の証言は、気候科学を世の中に知らせた。伝え方は今も、人の反応に影響する。"]},
  "las310u14": {"now":["A school project looks at climate change through science, economics and ethics.","The IPCC brings many fields together in its reports. Big problems still need many lenses."],"nowj":["学校の課題で、気候変動を科学、経済、倫理から見る。","IPCCは報告書で多くの分野をまとめる。大きな問題には今も、多くの目が要る。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las310', '2027-04', {
  "las310u1": {"1":["Imagine the Earth's air had no greenhouse effect at all. What would the Earth's average temperature be?","About minus 18 °C",["About 15 °C","About 50 °C","About 0 °C exactly"],"With no greenhouse gases, the infrared heat from the ground would escape straight to space, and the Earth would settle near minus 18 °C. Greenhouse gases keep the average near 15 °C, about 33 degrees warmer."]},
  "las310u2": {"2":["A country burns fuel and puts 10 tons of CO₂ into the air. About how much of the CO₂ humans emit stays in the air?","About half",["Almost none","All of it","About one percent"],"Natural sinks have taken up roughly half of what we emit for decades: the ocean and land plants absorb the rest. So emissions do not vanish, but they do not all stay in the air either."],"4":["A diver sees coral and shellfish struggling in a sea that takes up more carbon dioxide. What happens to the ocean as it takes up carbon dioxide?","It becomes more acidic",["It becomes saltier","It freezes","It turns green"],"When carbon dioxide dissolves in seawater it forms carbonic acid, which lowers the pH. Shell-building animals find it harder to make their shells in more acidic water."]}
}, {
  "las310u1": {"1":["地球の空気に温室効果がまったくないとする。地球の平均気温はどれくらいになる？","約マイナス18度",["約15度","約50度","ちょうど0度"],"温室効果ガスがなければ、地面からの赤外線の熱はそのまま宇宙へにげ、地球は約マイナス18度におちつく。温室効果ガスが平均を約15度、つまり約33度暖かく保っている。"]},
  "las310u2": {"2":["ある国が燃料を燃やし、10トンのCO₂を空気に出す。人が出すCO₂のうち、空気にとどまるのはおよそどれくらい？","約半分",["ほとんどゼロ","全部","約1％"],"自然の吸収源は何十年も、出した量のおよそ半分を吸ってきた：海と陸の植物が残りを吸う。だから出したものは消えないが、全部が空気に残るのでもない。"],"4":["ダイバーが、二酸化炭素をより多く取りこむ海で、サンゴや貝が弱っているのを見る。海が二酸化炭素を取りこむと、海はどうなる？","酸性に近づく",["もっと塩からくなる","こおる","緑色になる"],"二酸化炭素が海水にとけると炭酸ができ、pH が下がる。殻を作る生き物は、より酸性の水では殻を作りにくくなる。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las310', '2027-04', {"las310u1":{"x":{"2":["Satellites and ocean measurements show that, since about 1970, the Earth has been taking in slightly more energy from the Sun than it sends back to space each year. What should you expect to happen as long as this continues?","The climate system keeps gaining heat, mostly stored in the ocean, and warms",["Nothing, because the extra energy simply leaves the Earth again in the next year without any effect","The Earth cools","Only the Sun gets hotter"],"The IPCC FAQ on the Earth's energy budget describes this persistent imbalance. Greenhouse gases slow the loss of infrared energy, so the system gains energy until it warms enough to restore balance."]}},"las310u2":{"x":{"0":["Carbon dioxide on a Hawaiian volcano rose about 3.4 percent from 1959 to 1971, but the yearly rate sped up and slowed down. Researchers then found very similar changes in the rate at the South Pole. What does the South Pole match tell you?","The pattern was global, not caused by something local to Hawaii",["That the volcano itself was producing all of the carbon dioxide, and the wind carried it straight to the South Pole","That the instruments were broken","That carbon dioxide was falling"],"Keeling and colleagues (1976) reported both records. Matching changes far apart point to a worldwide cause rather than a local one."],"1":["Humans emit about 40 billion tonnes of CO₂ a year, and land and oceans have taken up about half of it for decades. If warming weakened these natural sinks, what would happen?","More of each year's emissions would stay in the air, speeding the rise of CO₂",["Nothing would change, because the oceans are so large that they can always take up any extra CO₂ we add","CO₂ in the air would start to fall","Only the oceans would warm"],"The IPCC FAQ on natural carbon removal notes that sinks have removed about half of human emissions and asks whether they will weaken with continued warming."]}},"las310u3":{"x":{"1":["Ice ages came and went many times over the last 800,000 years, about every 100,000 years. Which explanation fits a cycle that slow?","Slow, regular changes in the shape of the Earth's orbit and its tilt",["Changes in the length of the Earth's year, which grows and shrinks a little every single year","Volcanoes erupting at random","Humans burning fossil fuels"],"NASA Earth Observatory explains that the orbit moves between more elliptical and nearly circular over about 90,000–100,000 years, with tilt and precession on shorter cycles. These Milankovitch cycles shift sunlight on the northern continents."]}},"las310u4":{"0":["The decade 2011–2020 was about 1.1 °C warmer than 1850–1900, and 2024 was about 1.55 °C above that baseline. The Paris goal of 1.5 °C refers to a 20-year average. Has the Paris limit been passed?","Not yet by that definition; one hot year is not a 20-year average",["Yes, clearly, because a single year above 1.5 °C means the long-term goal has already been broken for good","No, because the world is cooling","The question has no answer"],"IPCC Working Group I gives about 1.1 °C for 2011–2020; the WMO reported 2024 at about 1.55 °C. Single years can spike, so the goal is judged on long averages, though the trend is close to it."]},"las310u5":{"x":{"0":["Low clouds cool the Earth by reflecting sunlight; high clouds warm it by trapping heat. New observations show that, as the climate warms, the cooling low clouds tend to thin while high clouds rise. What does this suggest about the cloud feedback?","Clouds will likely amplify warming rather than offset it",["Clouds will stop all warming, because more clouds always means a cooler planet in every case","Clouds have no effect on climate","Clouds will disappear by 2050"],"The IPCC FAQ on clouds says scientists are now more confident that changes in clouds will amplify global warming, one reason the range of climate sensitivity narrowed."]}},"las310u6":{"x":{"0":["From the start of 2020, the world had a remaining carbon budget of about 500 billion tonnes of CO₂ for a 50 percent chance of staying under 1.5 °C. Emissions are about 40 billion tonnes a year. Roughly when would that budget run out?","Around 2032, after about 12 years",["Around 2070, because the budget is so large compared with yearly emissions that there is plenty of time","In 2020 itself","Never"],"500 ÷ 40 ≈ 12.5 years. IPCC Working Group I (2021) gave 2,390 billion tonnes emitted in 1850–2019 and 500 billion left from 2020; by 2025, estimates were down to about 130 billion tonnes."],"1":["Rich households fly more, drive bigger cars and heat larger homes than poorer ones. What share of global household emissions would you expect the 10 percent of households with the highest emissions to produce?","Far more than 10 percent",["Exactly 10 percent, the same as their share of all the households in the world","Almost none","Less than the poorest 10 percent"],"IPCC Working Group III finds the top 10 percent contribute a disproportionately large share. Emissions inequality exists inside countries as well as between them."]}},"las310u7":{"x":{"1":["A country sets a modest carbon price. Switching from coal to gas, or insulating offices, saves money at that price; building a new steel process without coal does not yet pay. What would you expect the price to achieve on its own?","The cheap cuts happen, but the costly deep cuts need more policies too",["Nothing at all, because companies never change what they do because of prices, so the price will be removed","It solves climate change alone","It raises emissions"],"IPCC Working Group III finds carbon pricing has encouraged low-cost cuts but has been weaker at prevailing prices for higher-cost measures. Deeper reductions need \"policy packages\" with regulation and innovation support."]}},"las310u9":{"x":{"0":["A company mails home energy reports comparing each household with similar neighbors. To know whether the reports really cut energy use, which study design is strongest?","Randomly choose which households get the reports, then compare their use with those that do not",["Ask a few people in one town whether they think the reports helped them use less energy at home","Compare two countries","Use a computer simulation with no real homes"],"Hunt Allcott (2011) ran a randomized field experiment with about 80,000 Minnesota households and found the monthly reports cut energy use by about 2 percent."],"1":["Demand-side climate strategies change how people use energy, such as walking, cycling and public transit, better-insulated homes, and less wasted food. Which sectors would such changes most directly reduce emissions in?","Buildings, land transport and food",["Steel mills and cement plants, because how people live at home cannot change the emissions of anything they use","Volcanoes","The deep ocean"],"IPCC Working Group III estimates demand-side strategies could cut emissions in buildings, land transport and food by about 40–70 percent by 2050 compared with baselines, with policy support."]}},"las310u11":{"x":{"1":["Some low-carbon technologies get cheaper as more are built, because makers learn and scale up. From 2010 to 2019, solar panels and lithium-ion batteries were deployed rapidly with public support. What would you expect to have happened to their costs?","They fell steeply, by most of their earlier cost",["They doubled, because high demand from so many buyers always pushes up prices for everyone","They stayed the same","They fell by about 5 percent"],"IPCC Working Group III reports unit costs of solar and lithium-ion batteries fell about 85 percent each from 2010 to 2019 (wind about 55 percent), linked to research, demonstration and demand-creating policies."]}},"las310u12":{"x":{"1":["A cyclone warning system must reach every family in remote coastal villages, quickly and in a way people trust. In some places, women have faced a higher risk of dying in cyclones. Which design would you expect to work best?","Local volunteers who know their neighbors, with women as well as men in each village team",["Foreign soldiers who fly in from abroad after each cyclone has passed and then explain the warnings","Only radio messages from the capital","No warnings, only rebuilding"],"Bangladesh's Cyclone Preparedness Programme: more than 90 percent of its staff are community volunteers, and each village unit has ten women and ten men (review at 50 years, 2022)."]}},"las310u14":{"x":{"2":["A city plans a climate policy that would cut emissions but might raise food prices for poor families, while also cleaning the air. To see both the gains and the costs across health, food and jobs, which framework would help most?","The UN Sustainable Development Goals, which cover many goals together",["The rate of GDP growth only, since money is the one measure that already includes everything people need","The price of gold","The number of climate meetings held"],"IPCC Working Group III suggests the SDGs as a basis for evaluating climate action, because actions have synergies and trade-offs with other goals."]}}}, {"las310u1":{"x":{"2":["衛星と海の測定によると、1970年ごろから地球は毎年、太陽から受けとるエネルギーが、宇宙へ返すエネルギーより少し多い。これが続くかぎり、何が起きると考えられる？","気候のしくみは熱をため続け（多くは海に）、暖まる",["よけいなエネルギーは次の年にそのまま地球から出ていくので、何の影響もない","地球が冷える","太陽だけが熱くなる"],"地球のエネルギー収支についての IPCC のFAQが、このずっと続くつり合いのくずれをえがく。温室効果ガスが赤外線の出ていくのをおそくするので、しくみは、つり合いがもどるほど暖まるまでエネルギーをためる。"]}},"las310u2":{"x":{"0":["ハワイの火山の上の二酸化炭素は、1959〜1971年に約3.4％上がったが、年ごとの上がり方は速くなったりおそくなったりした。研究者はその後、南極点でもとてもよく似た上がり方の変化を見つけた。南極点で合ったことは何を教える？","この形は地球全体のもので、ハワイの地元の何かのせいではない",["火山そのものがすべての二酸化炭素を出し、風がそれをまっすぐ南極点へ運んだということ","測る道具がこわれていたということ","二酸化炭素は下がっていたということ"],"キーリングたち（1976年）が両方の記録を報告した。遠くはなれた所で同じ変化があることは、地元ではなく世界全体の原因をさす。"],"1":["人は年に約400億トンの二酸化炭素を出し、陸と海は何十年も、そのおよそ半分を吸ってきた。温暖化でこの自然の吸収源が弱まると、どうなる？","毎年の排出のより多くが空気に残り、二酸化炭素がもっと速くふえる",["海はとても大きく、足した二酸化炭素をいつでも吸えるので、何も変わらない","空気の二酸化炭素が下がりはじめる","海だけが暖まる"],"自然の炭素の吸収についての IPCC のFAQは、吸収源が人の排出の約半分をとりのぞいてきたと書き、温暖化が続くと弱まるかを問う。"]}},"las310u3":{"x":{"1":["氷河期は、この80万年のあいだに、約10万年ごとに何度も来ては去った。それほどおそいサイクルに合う説明はどれ？","地球の軌道の形と傾きの、ゆっくりとした決まった変化",["地球の1年の長さの変化。毎年少しずつのびたりちぢんだりする","でたらめに起きる火山の噴火","人が化石燃料を燃やすこと"],"NASA アース・オブザーバトリーによると、軌道は約9万〜10万年でだ円に近い形とほぼ円のあいだを動き、傾きと歳差はもっと短いサイクルで変わる。このミランコビッチ・サイクルが、北の大陸への日光を変える。"]}},"las310u4":{"0":["2011〜2020年は1850〜1900年より約1.1度暖かく、2024年はその基準より約1.55度高かった。パリの1.5度の目標は20年の平均をさす。パリの線はもうこえた？","その決まりではまだ。暑い1年は20年の平均ではない",["はっきりこえた。1年でも1.5度をこえれば、長い目の目標はもうずっとやぶれたことになる","こえていない。世界は冷えているから","答えのない問い"],"IPCC 第1作業部会は2011〜2020年を約1.1度、WMO は2024年を約1.55度とした。1年は高くはね上がることがあるので、目標は長い平均で判断する。ただし流れはその近くまで来ている。"]},"las310u5":{"x":{"0":["低い雲は日光をはね返して地球を冷やし、高い雲は熱をとじこめて暖める。新しい観測では、暖まるにつれて冷やす低い雲がうすくなり、高い雲が上がる。雲のフィードバックについて何が言える？","雲は温暖化を打ち消すより、強めそう",["雲がふえればいつも地球はすずしくなるので、雲がすべての温暖化を止める","雲は気候に影響しない","2050年までに雲が消える"],"雲についての IPCC のFAQは、雲の変化が温暖化を強めることに科学者がより自信をもつようになったと書く。気候感度の幅がせまくなったわけの一つ。"]}},"las310u6":{"x":{"0":["2020年の初めから、1.5度より下にとどまる見こみ50％の、残りの炭素予算は約5000億トンの二酸化炭素だった。排出は年に約400億トン。その予算は、およそいつなくなる？","約12年後、2032年ごろ",["年の排出にくらべて予算がとても大きいので、時間はたっぷりあり、2070年ごろ","2020年のうちに","なくならない"],"5000 ÷ 400 ≈ 12.5年。IPCC 第1作業部会（2021年）は、1850〜2019年の排出を2兆3900億トン、2020年からの残りを5000億トンとした。2025年には約1300億トンまで下がった。"],"1":["豊かな家庭は、貧しい家庭より多く飛行機に乗り、大きな車に乗り、広い家を暖める。排出の多い上位10％の家庭は、世界の家庭の排出のどれだけを出すと考えられる？","10％よりずっと多く",["ちょうど10％。世界の家庭の数にしめる割合と同じ","ほとんどゼロ","いちばん貧しい10％より少ない"],"IPCC 第3作業部会は、上位10％がつり合わないほど大きな割合を出すと見る。排出の不平等は、国と国のあいだだけでなく国の中にもある。"]}},"las310u7":{"x":{"1":["ある国が、ほどほどの炭素の値段をつける。石炭からガスへの切りかえや事務所の断熱は、その値段で得になる。石炭を使わない新しい製鉄はまだ得にならない。値段だけで何ができると考えられる？","安い削減は進むが、高くつく深い削減には、ほかの政策も要る",["会社は値段で行動を変えないので、まったく何も起きず、値段はやめられる","それだけで気候変動を解決する","排出をふやす"],"IPCC 第3作業部会は、炭素の値段づけが安い削減をうながしたが、当時の値段では高くつく手段には弱かったと見る。深い削減には、規制や技術革新の支えをふくむ「政策の組み合わせ」が要る。"]}},"las310u9":{"x":{"0":["ある会社が、似た近所とくらべる家庭のエネルギーの報告を送る。報告が本当にエネルギーの使用をへらすか知るには、どの研究の設計がいちばん強い？","報告を受けとる家庭をランダムに決め、受けとらない家庭と使用をくらべる",["1つの町の何人かに、報告で家のエネルギーを使わなくなったと思うか聞く","二つの国をくらべる","本物の家のないコンピューターのまね"],"ハント・オールコット（2011年）は、ミネソタの約8万の家庭でランダムな現場の実験をし、毎月の報告でエネルギーの使用が約2％へったと見つけた。"],"1":["需要側の気候の戦略は、歩く・自転車・公共交通、断熱のよい家、食べ物のむだをへらすなど、人のエネルギーの使い方を変える。こうした変化は、どの部門の排出をいちばんまっすぐへらす？","建物、陸の交通、食べ物",["製鉄所とセメント工場。家での暮らし方は、使う物の排出を何も変えられないから","火山","深い海"],"IPCC 第3作業部会は、政策の支えがあれば、需要側の戦略が2050年までに建物・陸の交通・食べ物の排出を基準より約40〜70％へらしうると見る。"]}},"las310u11":{"x":{"1":["低炭素の技術には、つくる人が学び規模が大きくなるので、たくさんつくるほど安くなるものがある。2010〜2019年、太陽光パネルとリチウムイオン電池は、公の支えで急に広がった。費用はどうなったと考えられる？","前の費用のほとんどの分だけ、大きく下がった",["多くの人が買うと値段はいつも上がるので、2倍になった","変わらなかった","約5％下がった"],"IPCC 第3作業部会によると、2010〜2019年に太陽光とリチウムイオン電池の単位の費用はそれぞれ約85％（風力は約55％）下がった。研究、実証、需要をつくる政策と結びつく。"]}},"las310u12":{"x":{"1":["サイクロンの警報は、遠い海辺の村のどの家族にも、速く、信じられる形でとどかなければならない。女性がサイクロンで亡くなる危険が高かった所もある。どの設計がいちばんうまくいきそう？","近所を知る地域のボランティアで、村のチームに男性だけでなく女性もいる",["サイクロンが去ったあとに外国から飛行機で来て、警報を説明する外国の兵士","首都からのラジオだけ","警報なしで、建てなおしだけ"],"バングラデシュのサイクロン準備計画：職員の90％をこえる人が地域のボランティアで、村の単位ごとに女性10人と男性10人がいる（50年目の論文、2022年）。"]}},"las310u14":{"x":{"2":["ある市が、排出をへらし空気もきれいにするが、貧しい家族の食べ物の値段を上げるかもしれない気候の政策を考える。健康・食べ物・仕事にわたって、得と費用の両方を見るには、どの枠組みがいちばん役立つ？","多くの目標をいっしょにあつかう、国連の持続可能な開発目標",["GDP の成長率だけ。お金は人に要るすべてをもうふくむ物差しだから","金の値段","開かれた気候の会議の数"],"IPCC 第3作業部会は、気候の行動はほかの目標との相乗効果とトレードオフをもつので、SDGs を評価の土台として勧める。"]}}});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('las310', '2027-04', {
  "las310u13": {"x":{"0":["To study how newspapers covered global warming over 15 years, researchers read a few hundred articles picked at random. Why pick them at random?","So that the sample fairly reflects all of the articles",["So that the articles with clear errors are read first","So that the newspapers do not know they are studied","So that each newspaper agrees with the final result"],"Boykoff and Boykoff (2004) drew a random sample of 636 articles from four major US newspapers, 1988 to 2002. Random sampling let them estimate patterns in the whole set of coverage."]}}
}, {
  "las310u13": {"x":{"0":["新聞が15年間、地球温暖化をどう伝えたかを調べるため、研究者は記事を数百本、でたらめに選んで読んだ。でたらめに選ぶのはなぜ？","選んだ記事が、記事全体の様子をかたよりなく表すように",["はっきりしたまちがいのある記事を、先に読めるように","調べられていることに、新聞社が気づかないように","どの新聞社も、最後に出た結果に賛成してくれるように"],"ボイコフとボイコフ（2004年）は、アメリカの4つの有力紙の1988〜2002年の記事から、636本をランダムに取り出した。ランダムな見本なので、報道全体の形を見積もれた。"]}}
});
