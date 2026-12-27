/* LAS 260 科学技術社会論 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜255 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを14、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las260u1・las260u14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm）と講ごとの文献（refs）。学習目標はもう「説明する・分析する・くらべる・評価する」なので変えない（TW_EDG なし）
   ・講の課題：📜 原典（ウィラード『車輪の中の車輪』（1895年）・ウォード『女性のための自転車』（1896年）・
     ハーキマー郡歴史協会『タイプライターの物語 1873〜1923』・バイロンの機械打ちこわし法案への貴族院演説（1812年）・マルクス『資本論』第1巻第15章第5〜6節・
     米国公衆衛生局『四エチル鉛ガソリンの会議の記録』（公衆衛生報告第158号、1925年）・米国環境保護庁の1996年の発表・
     欧州環境庁『早い警告からの遅い教訓 II』（2013年）の第3章（ガソリンの鉛）・第5章（水俣病）・第7章（たばこ業界）・第27章・第28章・
     チャレンジャー号事故の大統領委員会報告（1986年）第5章とファインマンの付録F・英国議会の議事録（1986年6月20日・7月24日、チェルノブイリ後の羊）・
     ウェールズ政府の2012年の声明・Galaxy Zoo の論文（リントットほか2008年・2009年）・Foldit のページ・
     たばこ業界「喫煙者への率直な声明」（1954年）・米国公衆衛生局長官報告1964年の解説ページ・米国道路交通安全局の報告（2013年、高齢者と女性の衝突のリスク）・
     米国食品医薬品局のパルスオキシメーターのページ・アシロマ会議のまとめの声明（1975年）・英国王立協会の2015年の遺伝子編集サミットの記事・
     フォースター「機械が止まる」（1909年）・Aeon の「メンテナンス」の論考（2016年）・ジャパンタイムズ（2011年）と IEEE Spectrum（2011年）の50/60ヘルツの記事・
     欧州委員会の共通充電器のページ・日本の環境省『水俣病の教訓と日本の水銀対策』（2002年）・リオ宣言（1992年）・
     米国技術評価局（OTA）の資料室・Participedia のコンセンサス会議の説明）と
     📘 教科書（OpenStax の World History Volume 2 第9・10・15章・American Government 3e 第10章・Business Ethics 第3・4・7章・
     Introduction to Anthropology 第19章・Biology 2e 第3章・Concepts of Biology 第10章・Introductory Statistics 2e 第2章・
     Introduction to Computer Science 第9章・University Physics Volume 2 第15章・College Physics 2e 第20章の節と章末の問い）。書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、報告・ページは約140語/分、古い原典・議事録・論文は約120語/分、
     章末の問いのページは10分）。原典・教科書は英語。
     ほかの科目で読む所はさける（Introduction to Sociology 3e 第8章は LAS 150・SOC 110、Organizational Behavior 6.4・6.6 は ECO 120・LAS 105・LAS 135、
     Business Ethics 4.2 は PHI 115、ファインマン「カーゴ・カルト・サイエンス」は SCI 101・LAS 115）。
     PubMed Central・PNAS・JAMA・NEJM・全米アカデミーズ・欧州議会と EU 理事会のサイトは機械の読み取りを止めるので、論文（バイカー、ウィン、ボースほか、ケアンズほか、
     シオディングほか、バーグほか1974年、カティブほか）は文献だけにした。
     昔の本は、その時代の見方（ウィラードやウォードの女性観、1925年の会議の楽観）もふくめて読み、今の研究とくらべる。 */
(() => {
  const ID = 'las260', ED = '2027-04', PM = 10;
  const BK = {
    wh: ['OpenStax World History, Volume 2', 'https://openstax.org/books/world-history-volume-2/pages/'],
    ag: ['OpenStax American Government 3e', 'https://openstax.org/books/american-government-3e/pages/'],
    be: ['OpenStax Business Ethics', 'https://openstax.org/books/business-ethics/pages/'],
    an: ['OpenStax Introduction to Anthropology', 'https://openstax.org/books/introduction-anthropology/pages/'],
    bi: ['OpenStax Biology 2e', 'https://openstax.org/books/biology-2e/pages/'],
    cb: ['OpenStax Concepts of Biology', 'https://openstax.org/books/concepts-biology/pages/'],
    st: ['OpenStax Introductory Statistics 2e', 'https://openstax.org/books/introductory-statistics-2e/pages/'],
    cs: ['OpenStax Introduction to Computer Science', 'https://openstax.org/books/introduction-computer-science/pages/'],
    up: ['OpenStax University Physics, Volume 2', 'https://openstax.org/books/university-physics-volume-2/pages/'],
    cp: ['OpenStax College Physics 2e', 'https://openstax.org/books/college-physics-2e/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { cu: 'Check Your Understanding Questions', ar: 'Application and Reflection Questions', aq: 'Assessment Questions',
    ct: 'Critical Thinking Questions', hw: 'Homework', cq: 'Conceptual Questions' };
  const QS = { cu: 'check-your-understanding-questions', ar: 'application-and-reflection-questions', aq: 'assessment-questions',
    ct: 'critical-thinking-questions', hw: 'homework', cq: 'conceptual-questions' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 10, q, qj);
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const LL = 'https://www.eea.europa.eu/en/analysis/publications/late-lessons-2/late-lessons-2-full-report/';
  const LLA = LL + 'part-a-lessons-from-health-hazards-1', LLE = LL + 'part-e-implications-for-science-1';
  const LLR = 'European Environment Agency, Late Lessons from Early Warnings: Science, Precaution, Innovation (2013)';
  const LLJ = '欧州環境庁『早い警告からの遅い教訓：科学・予防・イノベーション』（2013年）';
  const HAN = 'https://api.parliament.uk/historic-hansard/';
  const D = {
    las260u1: {
      w: ['Technological determinism treats technology as if it had its own logic: inventors find the best design and society simply adapts. The bicycle story is a test case, because many designs competed for decades and which one "won" depended on who rode, who judged and what they wanted.',
        'The high-wheeler’s huge front wheel made it fast, but the rider sat high above it and could be thrown forward over the handlebars ("taking a header"). It suited daring young men; for older riders, and for women in the long skirts of the time, it was dangerous or nearly impossible to mount.',
        null,
        'The safety bicycle had two wheels of about the same size and a chain that drove the rear wheel, so the rider sat low between the wheels. Air-filled tires, which came later, removed most of the speed advantage of the big wheel and helped settle the new form.',
        'Once women could ride, they demanded clothes that allowed it: shorter skirts, divided skirts and "bloomers". Frances Willard, who learned to ride at 53, and Maria Ward wrote guides that treated cycling as a route to health, independence and a wider world for women.'],
      wj: ['技術決定論は、技術が自分の筋道をもつかのように見る：発明家がいちばんよい形を見つけ、社会はそれに合わせるだけ。自転車はそれを試す例になる。多くの形が何十年も競い、どれが「勝つ」かは、だれが乗り、だれが判断し、何を求めたかで決まったから。',
        'ハイホイーラーの大きな前輪は速いが、乗り手は前輪の高い所に座り、ハンドルの上へ前に投げ出されることがあった（「ヘッダー」）。むこうみずな若い男には合ったが、年をとった人や、当時の長いスカートの女性には、危なかったり、乗ることすらほとんどできなかったりした。',
        null,
        'セーフティ型は、ほぼ同じ大きさの二つの車輪と、後輪を回すチェーンをもち、乗り手は車輪のあいだの低い所に座った。のちに空気入りタイヤが来て、大きな車輪の速さの利点がほとんどなくなり、新しい形が落ち着くのを助けた。',
        '女性が乗れるようになると、乗れる服を求めた：短いスカート、分かれたスカート、「ブルマー」。53歳で乗りかたを覚えたフランシス・ウィラードや、マリア・ウォードは、自転車を女性の健康・自立・広い世界への道として書いた案内を出した。'],
      r: {
        2: ['Imagine that e-scooters in your city come in many forms: some fast with tiny wheels, some with seats, some with big wheels and baskets. Riders, pedestrians, the city council and insurance companies all judge them differently. Following Bijker’s idea, when is one form likely to become "the" e-scooter?',
          'When the main groups who use, judge and regulate e-scooters come to agree on what an e-scooter is for',
          ['As soon as an engineer finds the technically fastest design', 'When the most expensive model sells the most', 'Never, because every technology keeps changing forever'],
          'Bijker’s point is that a design is "closed" socially, not only technically. Different relevant social groups see different problems in a machine; the form settles when their problems are solved or redefined, as when the safety bicycle plus air tires satisfied racers, women and older riders at once.']
      },
      rj: {
        2: ['あなたの町の電動キックボードには、いろいろな形がある：小さな車輪で速いもの、座席つき、大きな車輪とかごつき。乗る人・歩く人・市議会・保険会社は、それぞれちがう見方で判断する。バイカーの考えに従うと、一つの形が「ふつうの」電動キックボードになりやすいのはいつ？',
          '使う人・判断する人・決まりを作る人のおもな集団が、電動キックボードは何のためのものかで一致してきたとき',
          ['技術者が技術的にいちばん速い形を見つけたらすぐ', 'いちばん高い型がいちばん売れたとき', 'けっしてない。どんな技術もずっと変わりつづけるから'],
          'バイカーの言いたいことは、形が技術だけでなく社会的に「閉じる」ということ。関係する社会集団は、同じ機械にちがう問題を見る。その問題が解かれるか言いかえられると、形が落ち着く。セーフティ型と空気入りタイヤが、競走の選手・女性・年をとった乗り手を一度に満たしたように。']
      },
      x: [['In A Wheel within a Wheel (1895), Frances Willard explains why she learned to ride a bicycle. How old was she?',
          '53',
          ['17', '25', '70'],
          'Willard writes that she had loved outdoor activity "up to the ripe age of fifty-three" and took up the bicycle in her fifty-third year, after illness and the loss of her mother. Her point was that the machine opened new freedom even to an older woman.'],
        ['Willard concluded that all her failures while learning came from what?',
          '"a wobbling will rather than a wobbling wheel"',
          ['A badly made bicycle', 'The weather in England', 'Her teachers'],
          'For Willard the bicycle became a lesson in self-mastery: the machine itself was fine, and what had to change was her confidence and persistence. She presents learning to ride as a model for how women could learn new skills in public life.'],
        ['In Bicycling for Ladies (1896), what did Maria Ward list as the essentials of a woman cyclist’s dress?',
          'Knickerbockers, shirt-waist, stockings, shoes, gaiters, sweater and coat, with a skirt optional',
          ['A long skirt that reaches the ground and a corset', 'Only a riding habit like that for horses', 'Whatever a husband chooses'],
          'Ward’s chapter on dress asks for clothing with "no constricting, no tight bands anywhere" and treats the skirt as optional. Such advice shows the bicycle reshaping women’s clothing, an example of technology shaping society back.']],
      xj: [['『車輪の中の車輪』（1895年）で、フランシス・ウィラードは自転車を覚えた理由を説明する。そのとき何歳だった？',
          '53歳',
          ['17歳', '25歳', '70歳'],
          'ウィラードは、「53歳という熟した年」まで外での活動が好きだったと書き、病気と母の死のあと、53歳の年に自転車を始めた。言いたいのは、この機械が年をとった女性にさえ新しい自由を開いたということ。'],
        ['ウィラードは、覚えるあいだの失敗はすべて何から来たと結論した？',
          '「ぐらつく車輪ではなく、ぐらつく意志」',
          ['作りの悪い自転車', 'イギリスの天気', '先生たち'],
          'ウィラードにとって自転車は自分を治める練習になった：機械はわるくなく、変わるべきは自信とねばり強さだった。彼女は、乗りかたを覚えることを、女性が公の暮らしで新しい力を学ぶ手本としてえがく。'],
        ['『女性のための自転車』（1896年）で、マリア・ウォードは女性の自転車の服に欠かせないものとして何をあげた？',
          'ニッカーボッカー・シャツブラウス・くつ下・くつ・ゲートル・セーター・上着。スカートはあってもなくてもよい',
          ['地面までとどく長いスカートとコルセット', '乗馬と同じ乗馬服だけ', '夫が選ぶもの'],
          'ウォードの服の章は、「どこにもしめつけるもの、きついバンドがない」服を求め、スカートを選んでよいものとする。こうした助言は、自転車が女性の服をつくり変えたこと、つまり技術が社会を変え返した例を示す。']],
      f: { tm: 'Example: "No. For about twenty years several designs competed. The high-wheeler was fast but dangerous and suited young men; women and older people saw it as unusable. The safety bicycle solved their problem, and air tires then solved the racers’ problem of speed. The form we know settled when these groups’ needs met. So the design was chosen by people, and then the bicycle changed people back, for example women’s dress and freedom."',
        tmj: '例：「ちがう。約20年、いくつもの形が競った。ハイホイーラーは速いが危なく、若い男に合った。女性や年をとった人には使えないものだった。セーフティ型が彼らの問題を解き、空気入りタイヤが競走の選手の速さの問題を解いた。私たちの知る形は、これらの集団の求めが重なったときに落ち着いた。だから形は人が選び、その後、自転車が人を変え返した。たとえば女性の服と自由。」',
        refs: ['W. Bijker (1995), Of Bicycles, Bakelites, and Bulbs: Toward a Theory of Sociotechnical Change, MIT Press', 'T. Pinch and W. Bijker (1984), The Social Construction of Facts and Artefacts, Social Studies of Science 14(3)', 'L. Winner (1980), Do Artifacts Have Politics?, Daedalus 109(1)'] },
      ...RD(src('Frances E. Willard, A Wheel within a Wheel: How I Learned to Ride the Bicycle (1895), the chapters "Preliminary", "The Process" and "In Conclusion"', 'フランシス・E・ウィラード『車輪の中の車輪：私はどう自転車を覚えたか』（1895年）の章「はじめに」「やり方」「むすび」', GB(60356), 47,
          'Why did Willard decide to learn at 53, and what did people think of women riding? Copy her sentence about the "wobbling will". What does she think the bicycle can do for women, and what did she wear to ride?',
          'ウィラードはなぜ53歳で覚えると決めた？ 女性が乗ることを人はどう思っていた？「ぐらつく意志」の文を書きうつす。自転車が女性に何をしてくれると考え、乗るとき何を着た？'),
        src('Maria E. Ward, Bicycling for Ladies (1896), Chapter III "On Wheels in General and Bicycles in Particular" and Chapter XI "Dress"', 'マリア・E・ウォード『女性のための自転車』（1896年）第3章「車輪一般と、とくに自転車について」と第11章「服」', GB(62227), 33,
          'How does Ward describe the chain-driven rear wheel? Which clothes does she call essential, and why must there be "no constricting" bands? What does this show about the bicycle changing everyday life?',
          'ウォードは、チェーンで回る後輪をどう説明する？ どの服を欠かせないとよび、なぜ「しめつける」バンドがあってはいけない？ 自転車が日々の暮らしを変えたことについて、何が分かる？'),
        tb('wh', '10.1', 'Inventions, Innovations, and Mechanization', '10-1-inventions-innovations-and-mechanization', 36,
          'Which inventions of the industrial age does the section describe? For one of them, who used it first and who benefited? Does the section sound determinist or not?',
          'この節は産業の時代のどんな発明をえがく？ そのうち一つについて、だれが最初に使い、だれが得をした？ この節は決定論のように聞こえる？'),
        qp('wh', 10, 'cu', 'Answer two questions, then add one sentence on who shaped each technology.', '問いを二つ答え、それぞれの技術をだれが形づくったかを一文で足す。')),
      px: [['What is technological determinism?', 'The view that technology develops along its own path and society simply adapts to it.', 'Who drives whom?'],
        ['Why was the high-wheeler hard for many people to use?', 'The rider sat high over a huge front wheel and could be thrown forward; it was very hard to mount in long skirts.', 'Height and skirts.'],
        ['According to Bijker, when does a design stabilize?', 'When the relevant social groups agree on what the artifact is for and their problems are solved.', 'Closure.'],
        ['What two features made the safety bicycle different?', 'Two wheels of similar size and a chain driving the rear wheel.', 'Low and chained.'],
        ['Give one way the bicycle changed society back.', 'It gave women new freedom of movement and changed their dress (shorter or divided skirts).', 'Look at clothes.'],
        ['Write a short paragraph: choose a technology you use and name two groups who see different problems in it.', 'Example: "For e-scooters, riders want speed and cheap rental, while pedestrians want safe sidewalks; the design and rules will settle around both."', 'Two groups, two problems.']],
      pxj: [['技術決定論とは？', '技術が自分の筋道で育ち、社会はそれに合わせるだけだという見方。', 'どちらがどちらを動かす？'],
        ['ハイホイーラーが多くの人に使いにくかったのはなぜ？', '乗り手が大きな前輪の高い所に座り、前に投げ出されることがあり、長いスカートでは乗るのがとてもむずかしかったから。', '高さとスカート。'],
        ['バイカーによると、形が落ち着くのはいつ？', '関係する社会集団が、そのものが何のためかで一致し、それぞれの問題が解けたとき。', '閉じる。'],
        ['セーフティ型をちがうものにした二つの特徴は？', 'ほぼ同じ大きさの二つの車輪と、後輪を回すチェーン。', '低く、チェーン。'],
        ['自転車が社会を変え返した例を一つあげる。', '女性に新しい動く自由を与え、服を変えた（短い、分かれたスカート）。', '服を見る。'],
        ['短い段落で書く：自分が使う技術を一つ選び、そこにちがう問題を見る集団を二つあげる。', '例：「電動キックボードでは、乗る人は速さと安い貸し出しを求め、歩く人は安全な歩道を求める。形と決まりは両方のまわりで落ち着くだろう。」', '二つの集団、二つの問題。']]
    },
    las260u2: {
      w: ['The QWERTY layout was worked out in the early 1870s by Christopher Latham Sholes and James Densmore for the Sholes and Glidden typewriter, which Remington agreed to manufacture in 1873. Phones and computers kept the layout because people had already learned it.',
        null,
        'Railways built early in a region chose a gauge, and every new line wanted to connect with the existing network so that trains and wagons could run through. Once many lines used about 4 feet 8½ inches, switching became extremely costly, so the gauge spread whether or not it was the best.',
        'August Dvorak’s 1936 layout put the most used letters on the home row. Early studies, some run by Dvorak himself, reported large gains, but later and more careful tests found only small or mixed advantages, which is why economists still argue about how "locked in" QWERTY really is.',
        'Path dependence does not say the first choice was bad. It says the past shapes what is possible now: once many people, machines and habits depend on a standard, changing it requires many of them to move together, so even a better alternative may not win.'],
      wj: ['QWERTY の並びは、1870年代のはじめに、クリストファー・レイサム・ショールズとジェームズ・デンスモアが、ショールズ・グリデン型タイプライターのために作った。レミントン社が1873年に製造を引き受けた。電話やコンピューターは、人がもう覚えていたのでこの並びを残した。',
        null,
        'ある地域で早く作られた鉄道は一つの軌間を選び、新しい線はみな、列車や貨車がそのまま走れるよう今の網とつながりたがった。多くの線が約4フィート8.5インチを使うと、変えるのがとても高くつくので、いちばんよいかどうかにかかわらず、その軌間が広がった。',
        'オーガスト・ドヴォラックの1936年の並びは、よく使う文字を真ん中の段に置いた。はじめの研究（ドヴォラック自身のものもある）は大きな得を伝えたが、あとのより注意深い試験では、得は小さいか、結果がまちまちだった。だから経済学者は、QWERTY がどれほど本当に「しばりつけられて」いるかを今も議論する。',
        '経路依存は、最初の選びがわるかったとは言わない。過去が今できることを形づくる、と言う。多くの人・機械・習慣が一つの標準にたよると、変えるには多くの人がいっしょに動く必要があり、よりよいものでも勝てないことがある。'],
      r: {
        1: ['Suppose your country chose a plug for electric-car charging in 2012 that later proved clumsy. By 2030 millions of cars, chargers and repair shops use it, and a better plug exists. Which idea best explains why the old plug may stay?',
          'Path dependence: early choices lock in later ones because so much now depends on them',
          ['Technological determinism: the best design always wins', 'Planned obsolescence: companies make things break on purpose', 'The precautionary principle: wait for proof before acting'],
          'Path dependence means history matters: the more drivers, chargers and skills rely on the 2012 plug, the more costly a switch becomes, even if the new plug is better. A switch usually needs coordination, for example a law or an adapter period, so that many users move together.']
      },
      rj: {
        1: ['あなたの国は2012年に電気自動車の充電のプラグを選んだが、あとで使いにくいと分かった。2030年には何百万台の車・充電器・修理工場がそれを使い、よりよいプラグもある。古いプラグが残りうることをいちばんよく説明する考えは？',
          '経路依存：早い選びが、今多くのものがそれにたよるので、あとの選びをしばる',
          ['技術決定論：いちばんよい形がいつも勝つ', '計画的な陳腐化：会社がわざと壊れるように作る', '予防原則：動く前に証明を待つ'],
          '経路依存とは、歴史が大事だということ。運転する人・充電器・技能が2012年のプラグにたよるほど、新しいほうがよくても、切りかえは高くつく。切りかえにはふつう、法律や変換器の期間のような足なみそろえが必要で、多くの使い手がいっしょに動けるようにする。']
      },
      x: [['According to The Story of the Typewriter, 1873–1923, why was the "universal keyboard" arranged as it was?',
          'Mainly because of mechanical difficulties: the type bars tended to collide and stick, and the arrangement reduced this',
          ['Because it followed the alphabet', 'Because it copied the printer’s type case exactly', 'Because a government committee chose it in 1923'],
          'The 1923 history says Sholes and Densmore, both printers, worked out the arrangement, which is "nothing like" the printer’s case. It concludes the layout was "mainly influenced by the mechanical difficulties" of type bars sticking at the printing point, difficulties that later machines no longer had.'],
        ['The Story of the Typewriter devotes a chapter to how the writing machine changed women’s lives. What change does it describe?',
          'It opened office work to women and gave many of them paid employment and economic independence',
          ['It made all women give up paid work', 'It was used only by men until 1950', 'It ended the need for any office workers'],
          'The chapter "How Women Achieved Economic Emancipation through the Writing Machine" argues that typing gave women a respectable, paid skill and a place in offices. Like the bicycle, the typewriter shows a technology reshaping social roles, though the book tells the story in a celebratory company voice.']],
      xj: [['『タイプライターの物語 1873〜1923』によると、「共通のキーボード」がその並びになったのはなぜ？',
          'おもに機械の難しさのため：活字のアームがぶつかってくっつきやすく、その並びがそれを減らした',
          ['アルファベット順に従ったから', '印刷所の活字ケースをそのまま写したから', '1923年に政府の委員会が選んだから'],
          '1923年の歴史は、どちらも印刷工だったショールズとデンスモアが並びを作り、それは印刷所のケースと「まったく似ていない」と書く。そして、並びは、活字のアームが印字の点でくっつく「機械の難しさにおもに影響された」と結論する。のちの機械にはもうない難しさだった。'],
        ['『タイプライターの物語』は、書く機械が女性の暮らしをどう変えたかに一章をあてる。どんな変化をえがく？',
          '女性に事務の仕事を開き、多くの女性に給料のある仕事と経済的な自立を与えた',
          ['すべての女性に給料のある仕事をやめさせた', '1950年まで男性だけが使った', '事務の働き手がまったくいらなくなった'],
          '章「女性は書く機械でどう経済的な解放をなしとげたか」は、タイプが女性に、ちゃんとした給料のある技能と事務所での場所を与えたと論じる。自転車のように、タイプライターも技術が社会の役割を変えた例。ただし本は会社のほめる声で語る。']],
      f: { tm: 'Example: "Because of path dependence. QWERTY was designed in the 1870s for a typewriter whose type bars stuck if neighbouring keys were hit fast. The machines changed, but by then typists had learned the layout, schools taught it and every new machine copied it so people could switch easily. A phone has no metal arms, yet it keeps QWERTY because our fingers and habits do. Changing would need everyone to move at once."',
        tmj: '例：「経路依存のため。QWERTY は1870年代に、となりのキーを速く打つと活字のアームがくっつくタイプライターのために作られた。機械は変わったが、そのころにはタイピストが並びを覚え、学校が教え、新しい機械はみな人がすぐ移れるようにそれを写した。電話に金属のアームはないが、私たちの指と習慣が QWERTY を残す。変えるには、みながいっせいに動く必要がある。」',
        refs: ['P. David (1985), Clio and the Economics of QWERTY, American Economic Review 75(2)', 'S. Liebowitz and S. Margolis (1990), The Fable of the Keys, Journal of Law and Economics 33(1)', 'W. B. Arthur (1989), Competing Technologies, Increasing Returns, and Lock-In by Historical Events, Economic Journal 99(394)'] },
      ...RD(src('Herkimer County Historical Society, The Story of the Typewriter, 1873–1923 (1923), the chapters "Seeking a Market" and "How Women Achieved Economic Emancipation through the Writing Machine"', 'ハーキマー郡歴史協会『タイプライターの物語 1873〜1923』（1923年）の章「市場をさがす」と「女性は書く機械でどう経済的な解放をなしとげたか」', GB(60794), 47,
          'Who invented the "universal keyboard", according to the book, and why is it arranged as it is? Why did the first machines sell slowly? What did the typewriter change for women?',
          'この本によると、「共通のキーボード」を作ったのはだれで、なぜその並び？ はじめの機械はなぜ売れにくかった？ タイプライターは女性に何を変えた？'),
        tb('wh', '9.1', 'The Second Industrial Revolution', '9-1-the-second-industrial-revolution', 48,
          'Which new technologies and standards spread in the Second Industrial Revolution? Find one example where early choices shaped later ones (for example railways, time zones or electricity).',
          '第二次産業革命で、どんな新しい技術と標準が広がった？ 早い選びがあとの選びを形づくった例（鉄道・時間帯・電気など）を一つ見つける。'),
        qp('wh', 9, 'ar', 'Answer one question, then explain in two sentences how path dependence appears in your answer.', '問いを一つ答え、その答えに経路依存がどう出てくるかを二文で説明する。')),
      px: [['Where does the QWERTY layout come from?', 'The Sholes and Glidden typewriter of the early 1870s, taken up by Remington in 1873.', 'A 19th-century machine.'],
        ['Define path dependence.', 'Early choices lock in later choices, even when the original reasons no longer matter.', 'History matters.'],
        ['Why did the standard rail gauge spread?', 'New lines wanted to connect with existing ones, so the common gauge became ever costlier to change.', 'Connection.'],
        ['What did later tests of the Dvorak layout find?', 'Small or mixed advantages, not the large gains first claimed.', 'Mixed.'],
        ['Does path dependence mean the first choice was bad?', 'No; it means changing needs many users to move together, so history shapes what is possible.', 'Coordination.'],
        ['Write a short paragraph: give a standard you use that might be "locked in" and say what it would take to change it.', 'Example: "Driving on the left in Japan: changing would need new signs, cars and habits for everyone on the same day, so only a strong reason and careful planning could do it."', 'What must move together?']],
      pxj: [['QWERTY の並びはどこから来た？', '1870年代はじめのショールズ・グリデン型タイプライター。1873年にレミントンが製造を引き受けた。', '19世紀の機械。'],
        ['経路依存を定義する。', '早い選びが、もとの理由が意味をなくしても、あとの選びをしばること。', '歴史が大事。'],
        ['標準の軌間が広がったのはなぜ？', '新しい線が今の線とつながりたがったので、共通の軌間を変えるのがどんどん高くついた。', 'つながり。'],
        ['ドヴォラックの並びのあとの試験で何が分かった？', '最初に言われた大きな得ではなく、小さいかまちまちの得。', 'まちまち。'],
        ['経路依存は、最初の選びがわるかったという意味？', 'ちがう。変えるには多くの使い手がいっしょに動く必要があり、歴史ができることを形づくるという意味。', '足なみ。'],
        ['短い段落で書く：「しばりつけられて」いるかもしれない、自分の使う標準をあげ、変えるには何が必要か書く。', '例：「日本の左側通行：変えるには、すべての人の標識・車・習慣を同じ日に変える必要があるので、強い理由と注意深い計画があるときだけできる。」', '何がいっしょに動く？']]
    },
    las260u3: {
      w: ['The Luddites were textile workers in the English Midlands and North, mainly framework knitters, croppers and weavers, who broke machines in organized night raids between 1811 and 1816. They signed their letters in the name of an imaginary leader, "General" or "King" Ned Ludd.',
        null,
        'The same machine can lower or raise wages depending on who owns it, how its gains are shared and what rules govern its use. The Luddites’ demands, for fair prices, decent quality and limits on cheap "cut-up" work, were about these questions, not about technology as such.',
        'Many groups sent warning letters to owners first, and they tended to spare employers who paid the customary rates and kept to the old standards. This selectiveness is evidence that their target was a way of using machines, not machinery in general.',
        'In 1812 Parliament passed the Frame-Breaking Act, which made destroying stocking frames a capital crime, and the government sent thousands of soldiers into the disturbed counties. Lord Byron’s first speech in the House of Lords attacked the bill, asking whether the government would "erect a gibbet in every field".'],
      wj: ['ラッダイトは、イングランドの中部と北部の織物の働き手で、おもに靴下編みの職人・毛羽を刈る職人・織工だった。1811〜1816年に、組織された夜の襲撃で機械を壊した。手紙には、架空の指導者「ネッド・ラッド将軍」や「ラッド王」の名を書いた。',
        null,
        '同じ機械でも、だれが持ち、その得をどう分け、どんな決まりで使うかで、賃金を下げることも上げることもある。ラッダイトの求め（公正な値段・ちゃんとした質・安い「切り縫い」の仕事の制限）は、技術そのものではなく、こうした問いについてだった。',
        '多くの集団は先に持ち主へ警告の手紙を送り、昔からの賃金を払い、昔の基準を守る雇い主は見のがす傾向があった。この選び方は、ねらいが機械全般ではなく、機械の使い方だったことの証拠になる。',
        '1812年、議会は「機械打ちこわし法」を通し、靴下編み機を壊すことを死刑になる罪にし、政府は何千人もの兵を騒ぎの州へ送った。バイロン卿は貴族院の最初の演説でこの法案を攻め、政府は「どの畑にも絞首台を立てる」つもりかと問うた。'],
      r: {
        1: ['Imagine that in 2030 delivery riders in a city start damaging the app-controlled robots of one company, but leave alone the robots of a cooperative that shares its income with riders. Which reading of the original Luddites does this situation match best?',
          'Like many Luddites, they target owners who use machines to cut pay, not machines as such',
          ['Like the Luddites, they hate every new machine', 'The Luddites only attacked farm animals', 'The Luddites wanted Parliament to ban all machines'],
          'Historians stress that many Luddites were selective: they broke the frames of masters who used them to make cheap goods and cut wages, and spared those who paid fair rates. The question was who controls the machine and shares its gains, which is the same question the riders are raising.']
      },
      rj: {
        1: ['2030年、ある町の配達員が、ある会社のアプリで動くロボットを壊しはじめるが、収入を配達員と分ける協同組合のロボットには手を出さない。もとのラッダイトのどの読み方に、この場面がいちばん合う？',
          '多くのラッダイトのように、ねらいは機械そのものではなく、機械で賃金を下げる持ち主',
          ['ラッダイトのように、新しい機械をすべてにくむ', 'ラッダイトは家畜だけをおそった', 'ラッダイトは議会にすべての機械を禁じてほしかった'],
          '歴史家は、多くのラッダイトが選んでいたことを強調する：安い品を作り賃金を下げる親方の機械を壊し、公正な賃金を払う人は見のがした。問いは、だれが機械を管理し、その得を分けるか。配達員が投げかけているのと同じ問い。']
      },
      x: [['In his speech to the House of Lords on 27 February 1812, how did Lord Byron describe the cause of the frame-breaking?',
          'As the result of "the most unparalleled distress" among workers thrown out of work',
          ['As a plot by foreign spies', 'As a harmless joke by young men', 'As the work of factory owners themselves'],
          'Byron did not deny the violence, but he said it had "arisen from circumstances of the most unparalleled distress". He argued that hanging starving men would not answer their need for work and bread, and he called the bill a sanguinary remedy.'],
        ['In Capital, Volume I, chapter 15, section 5, what does Marx say workers had to learn "by time and experience"?',
          'To distinguish between machinery and its use by capital, and to attack the way it is used rather than the machine itself',
          ['How to build better machines than their employers', 'That machines always raise wages', 'That strikes never work'],
          'Marx writes that it took time and experience before workers learned "to distinguish between machinery and its employment by capital". The Luddite risings, in his account, were an early stage before workers organized against the conditions of use, which is close to the lecture’s lesson.']],
      xj: [['1812年2月27日の貴族院の演説で、バイロン卿は機械打ちこわしの原因をどうえがいた？',
          '仕事を失った働き手の「たぐいのない困窮」の結果として',
          ['外国のスパイのたくらみとして', '若者の害のないいたずらとして', '工場の持ち主自身のしわざとして'],
          'バイロンは暴力を否定しなかったが、それは「たぐいのない困窮の事情から生じた」と言った。飢えた人を絞首刑にしても、仕事とパンを求める必要には答えないと論じ、法案を血なまぐさい薬とよんだ。'],
        ['『資本論』第1巻第15章第5節で、マルクスは働き手が「時間と経験」で何を学ばねばならなかったと言う？',
          '機械と、資本による機械の使い方を区別し、機械そのものではなく使われ方を攻めること',
          ['雇い主よりよい機械を作る方法', '機械はいつも賃金を上げるということ', 'ストライキはけっしてうまくいかないこと'],
          'マルクスは、働き手が「機械と、資本によるその使用とを区別する」のに時間と経験がかかったと書く。彼の説明では、ラッダイトの蜂起は、働き手が使われ方の条件に対して組織する前の早い段階で、講の教えに近い。']],
      f: { tm: 'Example: "Not quite. Most Luddites were skilled textile workers who had used machines for generations. What they fought was a particular use of new frames to make cheap goods with unapprenticed labour and lower wages, in a time of war and high food prices. They often warned owners and spared fair employers. The government answered with soldiers and the death penalty. Their real question was who controls technology and who shares its gains."',
        tmj: '例：「そうとは言えない。ラッダイトの多くは、何世代も機械を使ってきた技能のある織物の働き手だった。たたかったのは、戦争と高い食べ物の値段の時代に、見習いを終えていない人と低い賃金で安い品を作る、新しい機械の特定の使い方だった。よく持ち主に警告し、公正な雇い主は見のがした。政府は兵と死刑で答えた。本当の問いは、だれが技術を管理し、だれがその得を分けるかだった。」',
        refs: ['E. P. Thompson (1963), The Making of the English Working Class, Gollancz, chapter 14', 'E. Hobsbawm (1952), The Machine Breakers, Past & Present 1', 'D. Acemoglu and S. Johnson (2023), Power and Progress: Our Thousand-Year Struggle over Technology and Prosperity, PublicAffairs'] },
      ...RD(src('Lord Byron, speech in the House of Lords on the Frame-Work Bill, 27 February 1812 (in The Works of Lord Byron: Letters and Journals, Vol. 2, "Parliamentary Speeches" 1)', 'バイロン卿の機械打ちこわし法案への貴族院演説（1812年2月27日、『バイロン著作集：書簡と日記』第2巻「議会演説」1）', GB(9921), 21,
          'What does Byron say about the cause of the riots? Who, in his account, made the workers redundant and why? Copy his question about "a gibbet in every field". What would he do instead of the death penalty?',
          'バイロンは騒ぎの原因について何と言う？ 彼の説明では、だれがなぜ働き手を余らせた？「どの畑にも絞首台」の問いを書きうつす。死刑のかわりに彼なら何をする？'),
        src('Karl Marx, Capital, Volume I (1867, English translation 1887), Chapter 15, Section 5 "The Strife between Workman and Machine" and Section 6 "The Theory of Compensation as Regards the Workpeople Displaced by Machinery"', 'K・マルクス『資本論』第1巻（1867年、英訳1887年）第15章第5節「労働者と機械とのたたかい」と第6節「機械に追われた労働者についての補償説」', 'https://www.marxists.org/archive/marx/works/1867-c1/ch15.htm', 56,
          'Which early machine-breaking does Marx describe before the Luddites? What does he say workers had to learn? In section 6, why does he reject the claim that displaced workers are automatically "compensated" by new jobs?',
          'ラッダイトより前に、マルクスはどんな機械打ちこわしをえがく？ 働き手は何を学ばねばならなかったと言う？ 第6節で、追われた働き手は新しい仕事で自動的に「補償される」という主張を、なぜ退ける？'),
        tb('wh', '10.5', 'Regulation, Reform, and Revolutionary Ideologies', '10-5-regulation-reform-and-revolutionary-ideologies', 27,
          'How did governments and workers respond to the problems of industrial work? Which responses changed how machines were used rather than whether they were used?',
          '政府と働き手は、産業の仕事の問題にどう対応した？ どの対応が、機械を使うかどうかではなく、どう使うかを変えた？'),
        qp('wh', 10, 'ar', 'Answer two application and reflection questions, then write two sentences on who gained and who lost when machines came to the textile trades.', '応用とふりかえりの問いを二つ答え、織物の仕事に機械が入ったとき、だれが得てだれが失ったかを二文で書く。')),
      px: [['Who were the Luddites?', 'English textile workers who broke machines in organized raids between 1811 and 1816.', 'Ned Ludd.'],
        ['What did many Luddites actually target?', 'Owners who used machines to cut wages and make cheap goods.', 'The use, not the machine.'],
        ['State the lecture’s main lesson.', 'Who controls a technology and shares its gains decides its effects.', 'Control and gains.'],
        ['How did many Luddites treat fair employers?', 'They warned owners first and spared those who paid fair wages.', 'Selective.'],
        ['How did Parliament respond in 1812?', 'It made frame-breaking a capital crime and sent soldiers.', 'Gibbets.'],
        ['Write a short paragraph: describe one present-day conflict over a technology that is really about pay or control.', 'Example: "Drivers protesting a ride app are not against apps; they object that the company alone sets fares and can deactivate them without appeal."', 'Who sets the rules?']],
      pxj: [['ラッダイトとはだれ？', '1811〜1816年に組織された襲撃で機械を壊した、イングランドの織物の働き手。', 'ネッド・ラッド。'],
        ['多くのラッダイトは、実際には何をねらった？', '機械で賃金を下げ、安い品を作る持ち主。', '機械でなく使い方。'],
        ['講のおもな教えを言う。', 'だれが技術を管理し、その得を分けるかが、その効果を決める。', '管理と得。'],
        ['多くのラッダイトは公正な雇い主をどうあつかった？', '先に警告し、公正な賃金を払う人は見のがした。', '選んでいた。'],
        ['1812年、議会はどう対応した？', '機械打ちこわしを死刑の罪にし、兵を送った。', '絞首台。'],
        ['短い段落で書く：実は賃金や管理についての、今の技術をめぐる争いを一つえがく。', '例：「配車アプリに抗議する運転手は、アプリに反対しているのではない。会社だけが運賃を決め、不服の申し立てなしに使えなくできることに反対している。」', 'だれが決まりを作る？']]
    },
    las260u4: {
      w: ['Engines "knocked" when fuel burned unevenly, which limited power and efficiency. In 1921 Thomas Midgley’s team at General Motors found that a small amount of tetraethyl lead stopped knocking cheaply, and because it was patentable it could earn large profits; ethanol also worked but could not be owned.',
        'After workers died at the plants in 1924, sales were paused and the Surgeon General called a conference in May 1925. Industry argued that there was no proof that the small amounts in exhaust harmed the public, and a committee then studied 252 workers for seven months and found "no good grounds" to forbid it, while asking for further research.',
        null,
        'Using ultra-clean laboratory methods, the geochemist Clair Patterson showed in 1965 that lead in modern people and environments was hundreds of times above pre-industrial levels, mostly from human activity. This overturned the industry claim that body lead was "normal and safe".',
        'Midgley also developed chlorofluorocarbons (CFCs) for refrigerators in 1930. They seemed safe and inert, but decades later they were found to destroy the ozone layer and were phased out under the 1987 Montreal Protocol.'],
      wj: ['燃料がむらに燃えるとエンジンが「ノッキング」し、力と効率がおさえられた。1921年、ゼネラルモーターズのトマス・ミジリーのチームは、少しの四エチル鉛が安くノッキングを止めることを見つけた。特許がとれるので大きな利益になった。エタノールも効いたが、だれのものにもできなかった。',
        '1924年に工場で働き手が亡くなると、販売が止まり、公衆衛生局長官が1925年5月に会議を開いた。業界は、排気の少しの量が人々を害する証明はないと論じ、その後、委員会が252人の働き手を7か月調べて、禁じる「十分な理由はない」とし、同時にさらなる研究を求めた。',
        null,
        'とてもきれいな実験室のやり方で、地球化学者クレア・パターソンは1965年に、今の人と環境の鉛が、産業革命の前の水準の何百倍も多く、ほとんどが人の活動から来ていると示した。これは、体の鉛は「ふつうで安全」という業界の主張をくつがえした。',
        'ミジリーは1930年に冷蔵庫用のクロロフルオロカーボン（フロン）も作った。安全で反応しないように見えたが、何十年もあとにオゾン層を壊すことが分かり、1987年のモントリオール議定書でなくされた。'],
      r: {
        2: ['Suppose a new food additive makes bread stay fresh for weeks. Today, before it is widely used, it would be easy to restrict, but nobody knows its long-term effects. In twenty years the effects may be clear, but every bakery and supply chain will depend on it. What is this situation called?',
          'The Collingridge dilemma',
          ['Path dependence of the QWERTY kind only', 'The normalization of deviance', 'The tragedy of the commons'],
          'David Collingridge (1980) described the double bind: early on, a technology is easy to control but its effects are unknown; later, the effects are known but it is entrenched and hard to change. Leaded petrol followed exactly this path, which is why the lecture argues for monitoring and reversible choices early.']
      },
      rj: {
        2: ['新しい食品の添加物で、パンが何週間も新しいままになるとする。広く使われる前の今なら制限は簡単だが、長い目の影響はだれも知らない。20年後には影響がはっきりするかもしれないが、どのパン屋も供給の流れもそれにたよっているだろう。この場面を何とよぶ？',
          'コリングリッジのジレンマ',
          ['QWERTY のような経路依存だけ', '逸脱の常態化', 'コモンズの悲劇'],
          'デイヴィッド・コリングリッジ（1980年）は、この板ばさみをえがいた：はじめは技術を管理しやすいが影響が分からない。あとでは影響が分かるが、根づいて変えにくい。有鉛ガソリンはまさにこの道をたどった。だから講は、早くから見守り、もどせる選び方をすることを勧める。']
      },
      x: [['After the 1925 conference, the Surgeon General’s committee studied 252 workers for seven months. What did it conclude?',
          'That there were "no good grounds" for prohibiting leaded petrol, while warning that the investigation "must not be allowed to lapse"',
          ['That leaded petrol must be banned at once', 'That lead was a health food', 'That no further research would ever be needed'],
          'The EEA chapter shows that the committee worked under time pressure with a small, short study. It allowed sales under regulation but stated that longer exposure might cause disease and that research should continue; in practice, for decades almost all research was done or paid for by industry.'],
        ['When the US EPA announced the final steps of the phase-out in 1996, how much had blood lead levels in American children fallen?',
          'About 70 percent',
          ['About 7 percent', 'Not at all', 'They had doubled'],
          'EPA Administrator Carol Browner called removing lead from gasoline "one of the great environmental achievements of all time" and said children’s blood lead levels were down 70 percent. The fall followed the removal of lead from fuel closely, strong evidence of what the early critics had feared.']],
      xj: [['1925年の会議のあと、公衆衛生局長官の委員会は252人の働き手を7か月調べた。何と結論した？',
          '有鉛ガソリンを禁じる「十分な理由はない」とし、同時に調べを「とぎれさせてはならない」と注意した',
          ['有鉛ガソリンはすぐ禁じなければならない', '鉛は体によい食べ物だ', 'これ以上の研究はけっしていらない'],
          '欧州環境庁の章は、委員会が時間にせかされ、小さく短い調べしかしなかったことを示す。決まりのもとで販売を認めたが、長くさらされると病気になるかもしれないこと、研究を続けるべきことを書いた。実際には何十年も、研究のほとんどは業界がするか、お金を出した。'],
        ['1996年に米国環境保護庁が段階的な廃止の最後の手順を発表したとき、アメリカの子どもの血中の鉛はどれだけ下がっていた？',
          '約70％',
          ['約7％', 'まったく下がっていない', '2倍になっていた'],
          '長官キャロル・ブラウナーは、ガソリンから鉛をなくしたことを「史上もっとも大きな環境の成果の一つ」とよび、子どもの血中の鉛が70％下がったと言った。下がり方は燃料から鉛をぬくのとよく合っていて、早い批判者が恐れたことの強い証拠になった。']],
      f: { tm: 'Example: "Because the burden of proof was put on the public. In 1925 critics like Yandell Henderson and Alice Hamilton warned of harm, but industry said there was no proof of harm from exhaust, a quick study found ‘no good grounds’ to ban it, and for forty years most research was paid for by the industry. Only when independent scientists like Patterson measured lead properly, and catalytic converters needed lead-free fuel, did the phase-out begin."',
        tmj: '例：「証明の重荷が人々の側に置かれたから。1925年、ヤンデル・ヘンダーソンやアリス・ハミルトンのような批判者は害を警告したが、業界は排気の害の証明はないと言い、急いだ調べは禁じる『十分な理由はない』とし、40年間、研究のほとんどは業界がお金を出した。パターソンのような独立した科学者が鉛を正しくはかり、触媒コンバーターが鉛のない燃料を必要としたとき、やっと廃止が始まった。」',
        refs: ['D. Collingridge (1980), The Social Control of Technology, Frances Pinter', 'C. Patterson (1965), Contaminated and Natural Lead Environments of Man, Archives of Environmental Health 11(3)', 'J. Kitman (2000), The Secret History of Lead, The Nation 270(11)'] },
      ...RD(src(LLR + ', Chapter 3 "Lead in petrol \'makes the mind give way\'" by H. Needleman and D. Gee, the summary and sections 3.1–3.5 (pp. 46–57)', LLJ + '第3章「ガソリンの鉛は『心をくじく』」（H・ニードルマンと D・ギー）の要約と3.1〜3.5節（46〜57ページ）', LLA, 60,
          'What warnings about lead were known before 1925? Why was the alcohol additive not chosen? What did the "blue ribbon committee" conclude, and which of its caveats were ignored? What was the "Kehoe paradigm"?',
          '1925年より前に、鉛についてどんな警告が知られていた？ アルコールの添加物はなぜ選ばれなかった？「ブルーリボン委員会」は何と結論し、どの注意が無視された？「キーホーの考え方」とは？'),
        src('US Public Health Service, Proceedings of a Conference to Determine Whether or Not There Is a Public Health Question in the Manufacture, Distribution, or Use of Tetraethyl Lead Gasoline (Public Health Bulletin No. 158, 1925): C. F. Kettering’s history (pp. 4–9) and the discussion from Frank A. Howard’s "apparent gift of God" remarks to the resolution (pp. 105–116)', '米国公衆衛生局『四エチル鉛ガソリンの製造・流通・使用に公衆衛生の問題があるかを決める会議の記録』（公衆衛生報告第158号、1925年）：C・F・ケタリングの歴史（4〜9ページ）と、フランク・A・ハワードの「見かけの神の贈り物」の発言から決議まで（105〜116ページ）', 'https://www.toxicdocs.org/d/LK5LYGeBwEdb3RdJ43onX0Bvq', 38,
          'Why does Howard call tetraethyl lead an "apparent gift of God"? How do Grace Burnham and Yandell Henderson answer him? What does the resolution ask the Surgeon General to do?',
          'ハワードはなぜ四エチル鉛を「見かけの神の贈り物」とよぶ？ グレース・バーナムとヤンデル・ヘンダーソンはどう答える？ 決議は公衆衛生局長官に何を求める？'),
        src('US Environmental Protection Agency, "EPA Takes Final Step in Phaseout of Leaded Gasoline" (press release, 29 January 1996)', '米国環境保護庁「有鉛ガソリンの段階的廃止の最後の一歩」（1996年1月29日の発表）', 'https://www.epa.gov/archive/epa/aboutepa/epa-takes-final-step-phaseout-leaded-gasoline.html', 4,
          'How long did the phase-out take? How much did children’s blood lead fall? What does the release give as the reason lead was first added?',
          '段階的な廃止に何年かかった？ 子どもの血中の鉛はどれだけ下がった？ 発表は、鉛が最初に足された理由を何とする？'),
        tb('ag', '10.4', 'Pathways of Interest Group Influence', '10-4-pathways-of-interest-group-influence', 13,
          'List the pathways by which interest groups influence policy. Which of them did the lead industry use, according to the EEA chapter?',
          '利益団体が政策に影響する道をあげる。欧州環境庁の章によると、鉛の業界はどれを使った？')),
      px: [['Why was lead added to gasoline?', 'It stopped engine knocking cheaply, and it could be patented.', 'Knock and profit.'],
        ['How was continued sale justified after the 1924 deaths?', 'Industry argued there was no proof that small amounts in exhaust harmed the public.', 'Burden of proof.'],
        ['State the Collingridge dilemma.', 'Early on a technology is easy to change but its effects are unknown; once known, it is hard to change.', 'Too early, too late.'],
        ['What did Clair Patterson show?', 'Lead levels in people and environments were far above natural levels because of human activity.', 'Not normal.'],
        ['Which other Midgley invention later caused harm?', 'CFCs, which damaged the ozone layer.', 'Refrigerators.'],
        ['Write a short paragraph: what rule would you have proposed in 1925, knowing only what critics said then?', 'Example: "Allow sales only for a few years while independent scientists measure lead in air and people, and require the company to fund that research through a neutral body; ban it if levels rise."', 'Reversible and monitored.']],
      pxj: [['鉛はなぜガソリンに足された？', '安くノッキングを止め、特許がとれたから。', 'ノッキングと利益。'],
        ['1924年の死のあと、販売を続けることはどう正当化された？', '業界は、排気の少しの量が人々を害する証明はないと論じた。', '証明の重荷。'],
        ['コリングリッジのジレンマを言う。', 'はじめは技術を変えやすいが影響が分からない。分かるころには変えにくい。', '早すぎ・おそすぎ。'],
        ['クレア・パターソンは何を示した？', '人と環境の鉛が、人の活動のせいで自然の水準よりはるかに多いこと。', 'ふつうではない。'],
        ['ミジリーのほかのどの発明が、のちに害をもたらした？', 'オゾン層を壊したフロン。', '冷蔵庫。'],
        ['短い段落で書く：1925年に、批判者の言ったことだけを知っていたら、どんな決まりを提案した？', '例：「数年だけ販売を認め、そのあいだに独立した科学者が空気と人の鉛をはかる。研究費は中立の機関を通して会社に払わせる。水準が上がれば禁じる。」', 'もどせて、見守る。']]
    },
    las260u5: {
      w: ['The shuttle’s solid rocket boosters were built in segments sealed by rubber O-rings. On the morning of 28 January 1986 the temperature at the pad was near freezing; the cold rubber lost its springiness and did not seal in time, hot gas burned through the joint, and the vehicle broke apart 73 seconds after launch.',
        null,
        'In The Challenger Launch Decision (1996), Diane Vaughan found no single villain and no simple rule-breaking. Engineers and managers followed the organization’s routines; step by step, evidence of O-ring erosion was reinterpreted as acceptable risk, so the decision to launch looked normal from the inside.',
        'At a teleconference on the evening of 27 January, Thiokol engineers, including Roger Boisjoly and Arnold Thompson, recommended not launching below 53 °F, the coldest previous launch. NASA managers pushed back; in an off-line caucus Thiokol’s managers reversed the recommendation, and a manager was asked to "take off his engineering hat and put on his management hat".',
        'At a televised hearing, Richard Feynman squeezed a piece of O-ring material in a clamp, dipped it in a glass of ice water and showed that it did not spring back when released. The demonstration made a technical point visible to everyone: in the cold, the seal could not follow the joint.'],
      wj: ['シャトルの固体ロケットブースターは、ゴムの O リングでふさいだいくつかの部分でできていた。1986年1月28日の朝、発射台の気温は氷点に近かった。冷えたゴムは弾みを失い、間に合うようにふさげず、熱いガスが継ぎ目を焼きぬき、機体は発射の73秒後にこわれた。',
        null,
        '『チャレンジャー号の打ち上げの決定』（1996年）で、ダイアン・ヴォーンは、ただ一人の悪者も、単純な規則やぶりも見つけなかった。技術者と管理職は組織の手順に従った。一歩ずつ、O リングがすり減る証拠が、受け入れられるリスクと読みかえられ、打ち上げの決定は中からはふつうに見えた。',
        '1月27日の夜の電話会議で、ロジャー・ボイジョリーやアーノルド・トンプソンらサイオコール社の技術者は、これまででいちばん寒い打ち上げだった53°F（約12℃）より下では打ち上げないよう勧めた。NASA の管理職は押し返した。電話を切った話し合いで、サイオコールの管理職は勧めをひっくり返し、ある管理職は「技術者の帽子をぬいで、管理職の帽子をかぶる」よう求められた。',
        'テレビで流れた公聴会で、リチャード・ファインマンは O リングの材料を締め具ではさみ、氷水のコップにひたし、はなしても元にもどらないことを見せた。この実演は、技術の点をだれにでも見えるようにした：寒さの中では、ふさぐ部品が継ぎ目に追いつけない。'],
      r: {
        1: ['Suppose a hospital alarm that warns of low oxygen goes off many times a week, nearly always without a real problem. Staff begin to silence it without checking, and nothing bad happens for months, so new staff are taught to do the same. Which idea from the Challenger case describes this?',
          'The normalization of deviance',
          ['The Collingridge dilemma', 'Lay expertise', 'Path dependence of a keyboard layout'],
          'Vaughan’s term describes how a departure from the safe standard, repeated without disaster, slowly becomes the new normal. As with the O-ring erosion before Challenger, each "successful" exception is taken as evidence that the risk is acceptable, until the day it is not.']
      },
      rj: {
        1: ['病院で、酸素が少ないと知らせる警報が週に何度も鳴るが、ほとんどいつも本当の問題はないとする。職員は確かめずに止めはじめ、何か月もわるいことは起こらず、新しい職員も同じようにすると教わる。チャレンジャー号の事例のどの考えがこれをえがく？',
          '逸脱の常態化',
          ['コリングリッジのジレンマ', '素人の専門知', 'キーボードの並びの経路依存'],
          'ヴォーンのことばは、安全の基準からのずれが、事故なしにくり返されるうちに、ゆっくり新しいふつうになることをえがく。チャレンジャー号の前の O リングのすり減りのように、「うまくいった」例外のたびに、リスクは受け入れられる証拠とされる。そうでなくなる日まで。']
      },
      x: [['According to Roger Boisjoly’s testimony in the Rogers Commission report, what did Jerald Mason ask Robert Lund to do during Thiokol’s off-line caucus?',
          'To "take off his engineering hat and put on his management hat"',
          ['To cancel the launch immediately', 'To call Richard Feynman', 'To test the O-rings in ice water'],
          'Boisjoly told the Commission that after the engineers had their "last say", Mason said a management decision was needed and turned to Lund. From then on, he testified, no engineer spoke in favour of launching. The Commission concluded there was "a serious flaw in the decision making process".'],
        ['In his appendix to the Rogers report, how did Feynman compare engineers’ and management’s estimates of the chance of losing a shuttle?',
          'Engineers estimated roughly 1 in 100; management claimed about 1 in 100,000',
          ['Both said exactly 1 in 2', 'Engineers were more optimistic than management', 'Nobody had made any estimate'],
          'Feynman found estimates ranging "from roughly 1 in 100 to 1 in 100,000", with working engineers at the risky end. He ended: "For a successful technology, reality must take precedence over public relations, for nature cannot be fooled."']],
      xj: [['ロジャーズ委員会の報告のボイジョリーの証言によると、サイオコールの電話を切った話し合いで、ジェラルド・メイソンはロバート・ランドに何を求めた？',
          '「技術者の帽子をぬいで、管理職の帽子をかぶる」こと',
          ['すぐに打ち上げを取りやめること', 'リチャード・ファインマンに電話すること', 'O リングを氷水で試すこと'],
          'ボイジョリーは委員会に、技術者が「最後のひとこと」を言ったあと、メイソンが管理職の決定が必要だと言ってランドのほうを向いたと話した。それからは、打ち上げに賛成する技術者はだれもいなかったと証言した。委員会は「決定のやり方に重大な欠陥があった」と結論した。'],
        ['ロジャーズ報告への付録で、ファインマンはシャトルを失う見こみについて、技術者と管理職の見積もりをどうくらべた？',
          '技術者はおよそ100回に1回、管理職は約10万回に1回と言った',
          ['どちらもちょうど2回に1回と言った', '技術者のほうが管理職より楽観的だった', 'だれも見積もっていなかった'],
          'ファインマンは、見積もりが「およそ100回に1回から10万回に1回まで」開いていて、現場の技術者が危ないほうの端にいることを見つけた。そして結んだ：「技術が成功するには、現実が広報より優先されなければならない。自然はだませないのだから。」']],
      f: { tm: 'Example: "Because the warning had become normal. O-ring erosion had been seen on earlier flights, and each time the shuttle came back, the damage was reclassified as acceptable. On the night before launch the engineers warned about the cold, but the burden was put on them to prove it unsafe; their managers, under schedule pressure, reversed the recommendation. No one broke a rule; the organization had drifted into accepting the risk."',
        tmj: '例：「警告がふつうになっていたから。O リングのすり減りは前の飛行でも見られ、シャトルがもどるたびに、損傷は受け入れられるものと分けなおされた。打ち上げの前の夜、技術者は寒さを警告したが、危ないと証明する重荷を負わされ、日程にせかされた管理職は勧めをひっくり返した。だれも規則をやぶらなかった。組織がいつのまにかリスクを受け入れるようになっていた。」',
        refs: ['D. Vaughan (1996), The Challenger Launch Decision: Risky Technology, Culture, and Deviance at NASA, University of Chicago Press', 'C. Perrow (1984), Normal Accidents: Living with High-Risk Technologies, Basic Books', 'R. Boisjoly, E. Curtis and E. Mellican (1989), Roger Boisjoly and the Challenger Disaster: The Ethical Dimensions, Journal of Business Ethics 8(4)'] },
      ...RD(src('Report of the Presidential Commission on the Space Shuttle Challenger Accident (1986), Volume 1, Chapter V "The Contributing Cause of the Accident": from the beginning to the end of Roger Boisjoly’s account of the off-line caucus, and the Findings at the end of the chapter', 'スペースシャトル・チャレンジャー号事故の大統領委員会報告（1986年）第1巻第5章「事故の寄与原因」：はじめから、電話を切った話し合いについてのロジャー・ボイジョリーの証言の終わりまでと、章の終わりの「所見」', 'https://history.nasa.gov/rogersrep/v1ch5.htm', 51,
          'What did the Thiokol engineers recommend, and why? Who reversed the recommendation and how? Copy the "management hat" sentence. Which of the four Findings do you think matters most for other organizations?',
          'サイオコールの技術者は何をなぜ勧めた？ だれがどうやって勧めをひっくり返した？「管理職の帽子」の文を書きうつす。四つの所見のうち、ほかの組織にいちばん大事だと思うのはどれ？'),
        src('Richard P. Feynman, "Personal Observations on the Reliability of the Shuttle", Appendix F of the Rogers Commission report (1986)', 'リチャード・P・ファインマン「シャトルの信頼性についての個人的な所見」（ロジャーズ委員会の報告の付録F、1986年）', 'https://history.nasa.gov/rogersrep/v2appf.htm', 46,
          'Why were the estimates of failure so different between engineers and management? How had officials "fooled themselves" about O-ring erosion? What does Feynman say about reality and public relations?',
          '失敗の見積もりが、技術者と管理職でなぜこれほどちがった？ 役人は O リングのすり減りについて、どう「自分をだました」？ ファインマンは現実と広報について何と言う？'),
        tb('be', '7.5', 'Criticism of the Company and Whistleblowing', '7-5-criticism-of-the-company-and-whistleblowing', 27,
          'When should an employee go outside the company with a safety concern? Apply the section’s ideas to Roger Boisjoly’s position on the night before the launch.',
          '働く人はいつ、安全の心配を会社の外へ持ち出すべき？ 打ち上げの前の夜のロジャー・ボイジョリーの立場に、この節の考えをあてはめる。'),
        qp('be', 7, 'aq', 'Answer two questions, then write one rule that would have helped the Challenger engineers be heard.', '問いを二つ答え、チャレンジャー号の技術者の声がとどくのを助けたはずの決まりを一つ書く。')),
      px: [['What physically caused the Challenger disaster?', 'O-rings stiffened in the cold and failed to seal a booster joint.', 'Cold rubber.'],
        ['Define the normalization of deviance.', 'Repeated warning signs without disaster slowly become accepted as normal.', 'Drift.'],
        ['What did Diane Vaughan conclude?', 'There was no single villain; the organization drifted into accepting risk through its normal routines.', 'Culture, not one person.'],
        ['What happened the night before the launch?', 'Engineers warned it was too cold; their managers reversed the recommendation.', 'Management hat.'],
        ['What did Feynman show with ice water?', 'The O-ring material lost its springiness in the cold.', 'A clamp and a glass.'],
        ['Write a short paragraph: design one change in decision-making that would make it harder to normalize a warning sign.', 'Example: "Any launch below the coldest tested temperature needs written approval from the chief engineer, and the burden is on managers to prove it safe, not on engineers to prove it unsafe."', 'Who must prove what?']],
      pxj: [['チャレンジャー号の事故の物の上の原因は？', 'O リングが寒さで固くなり、ブースターの継ぎ目をふさげなかった。', '冷えたゴム。'],
        ['逸脱の常態化を定義する。', '事故なしにくり返される警告のサインが、ゆっくりふつうと受け入れられること。', 'ずれていく。'],
        ['ダイアン・ヴォーンは何と結論した？', 'ただ一人の悪者はいない。組織がふつうの手順の中でリスクを受け入れるようになった。', '一人でなく文化。'],
        ['打ち上げの前の夜に何が起きた？', '技術者は寒すぎると警告したが、管理職が勧めをひっくり返した。', '管理職の帽子。'],
        ['ファインマンは氷水で何を見せた？', 'O リングの材料が寒さで弾みを失うこと。', '締め具とコップ。'],
        ['短い段落で書く：警告のサインをふつうにしにくくする決め方の変化を一つ考える。', '例：「試したいちばん低い温度より寒い打ち上げには、技術の責任者の書面の承認がいる。安全だと証明する重荷は管理職にあり、危ないと証明する重荷は技術者にない。」', 'だれが何を証明する？']]
    },
    las260u6: {
      w: ['After Chernobyl, experts predicted that radioactive caesium would quickly bind to the soil and stop reaching the grass. That model was based on clay soils of lowland farms; on the acidic, peaty soils of the Cumbrian fells, caesium stayed mobile and kept passing into plants and sheep, so contamination lasted for years.',
        'The hill farmers knew how their sheep grazed across open fells, how water drained, which pastures differed, and how impractical some official advice was, such as keeping hill flocks penned on lowland straw. Scientists who ignored this local knowledge designed experiments and rules that did not fit the land.',
        null,
        'In June 1986 the government announced restrictions on moving and slaughtering sheep in parts of Cumbria and north Wales for 21 days, and officials said the levels would soon fall. The restrictions were extended again and again; the last controls on farms in Cumbria and Wales were lifted only in 2012.',
        'The sociologist Brian Wynne found that the farmers’ trust fell not because they were ignorant of science but because experts spoke with false certainty, made predictions that failed and disregarded the farmers’ experience. Admitting uncertainty and listening would have kept trust better than confident claims that turned out wrong.'],
      wj: ['チェルノブイリのあと、専門家は、放射性のセシウムがすぐ土にくっつき、草に届かなくなると予測した。その計算の型は低地の農場の粘土の土をもとにしていた。カンブリアの山の、酸性で泥炭の土では、セシウムが動きつづけ、草と羊に入りつづけたので、汚染は何年も続いた。',
        '山の農家は、羊が開けた山でどう草を食べ、水がどう流れ、どの牧草地がちがうかを知っていた。山の群れを低地のわらの上の囲いに入れておく、という公の助言がどれほど無理かも知っていた。この地元の知識を無視した科学者は、土地に合わない実験と決まりを作った。',
        null,
        '1986年6月、政府はカンブリアと北ウェールズの一部で、羊を動かすことと食肉にすることを21日間制限すると発表し、役人は水準はすぐ下がると言った。制限は何度ものばされ、カンブリアとウェールズの農場の最後の管理が解かれたのは2012年だった。',
        '社会学者ブライアン・ウィンは、農家の信頼が落ちたのは、彼らが科学を知らないからではなく、専門家がまちがった確かさで話し、予測が外れ、農家の経験を軽んじたからだと見つけた。不確かさを認め、耳をかたむけたほうが、外れる自信たっぷりの主張より信頼を守れたはず。'],
      r: {
        2: ['Imagine that engineers plan flood defences for a river town using a national computer model. Older residents say that in heavy rain the water always comes first through an old mill channel the model does not include. What does the lecture suggest the engineers should do?',
          'Treat the residents’ knowledge as real evidence, check the mill channel and include it in the model',
          ['Ignore the residents because they are not scientists', 'Ask the residents to vote on the design instead of using a model', 'Wait until after the next flood to decide'],
          'Lay expertise is real, local knowledge held by non-scientists. In Cumbria, ignoring how farmers knew the land led to wrong predictions and lost trust. Good practice combines expert models with local observation and tests both, rather than ranking one above the other automatically.']
      },
      rj: {
        2: ['技術者が、国のコンピューターの計算の型で、川の町の洪水の守りを計画するとする。年配の住民は、大雨ではいつも、型にふくまれていない古い水車の水路から水が先に来ると言う。講は、技術者は何をすべきだと示す？',
          '住民の知識を本物の証拠としてあつかい、水車の水路を調べて、型に入れる',
          ['住民は科学者ではないので無視する', '型を使うかわりに、住民に形を投票させる', '次の洪水のあとまで決めるのを待つ'],
          '素人の専門知は、科学者でない人がもつ本物の地元の知識。カンブリアでは、農家が土地をどう知っているかを無視したことが、まちがった予測と信頼の喪失につながった。よいやり方は、専門家の型と地元の観察を組み合わせ、どちらかを自動的に上に置かずに、両方を確かめること。']
      },
      x: [['In his statement to the House of Commons on 20 June 1986, what did the Minister of Agriculture announce?',
          'An order prohibiting, for 21 days, the movement and slaughter of sheep in areas of Cumbria and north Wales',
          ['A permanent ban on eating lamb in the whole UK', 'The closure of all nuclear power stations', 'Compensation of £1,000 for every farmer in Britain'],
          'Michael Jopling said food in the shops was safe but young lambs in areas of high rainfall on 2–3 May showed raised radio-caesium. The order was meant to be short and to ensure lambs were below 1,000 Bq/kg when marketed; it became one of the longest food controls in British history.'],
        ['According to the Welsh Government’s statement of March 2012, how many UK holdings had originally been placed under restriction after Chernobyl, and how many farms remained restricted?',
          'About 9,800 holdings originally; 327 farms in north Wales and 8 in Cumbria still remained',
          ['Only 21 holdings, all freed in 1986', '100 holdings, none freed until 2050', 'No holdings were ever restricted'],
          'The statement records that more than 4 million sheep on 9,800 holdings were restricted, that controls ended in Northern Ireland in 2000 and Scotland in 2010, and that the remaining farms could move sheep without monitoring from 1 June 2012, 26 years after a "21-day" order.']],
      xj: [['1986年6月20日の下院への声明で、農業大臣は何を発表した？',
          'カンブリアと北ウェールズの地域で、21日間、羊を動かすことと食肉にすることを禁じる命令',
          ['イギリス全体で子羊を食べることのずっとの禁止', 'すべての原子力発電所の閉鎖', 'イギリスのどの農家にも1,000ポンドの補償'],
          'マイケル・ジョプリングは、店の食べ物は安全だが、5月2〜3日に雨の多かった地域の子羊の放射性セシウムが高いと言った。命令は短いもので、売るときに子羊が1キロあたり1,000ベクレルより下になるようにするためだった。それがイギリスの歴史でもっとも長い食べ物の管理の一つになった。'],
        ['2012年3月のウェールズ政府の声明によると、チェルノブイリのあと最初に制限されたイギリスの農場はいくつで、制限が残っていた農場はいくつ？',
          '最初は約9,800か所。北ウェールズの327の農場とカンブリアの8つが残っていた',
          ['21か所だけで、1986年にすべて解かれた', '100か所で、2050年まで解かれない', '制限された農場はなかった'],
          '声明は、9,800か所の400万頭をこえる羊が制限されたこと、北アイルランドでは2000年、スコットランドでは2010年に管理が終わったこと、残る農場は2012年6月1日から見守りなしに羊を動かせることを記す。「21日」の命令から26年後だった。']],
      f: { tm: 'Example: "Because the experts’ model did not fit the land. They assumed caesium would lock into clay soil within weeks, but the fells had acidic peat, where it stayed available to grass. Farmers knew their land and flocks, but their knowledge was ignored, and some advice was impossible on the hills. When certain-sounding predictions failed again and again, trust collapsed. The lesson is to combine expert and local knowledge and to be honest about uncertainty."',
        tmj: '例：「専門家の型が土地に合わなかったから。彼らはセシウムが数週間で粘土の土に閉じこめられると考えたが、山は酸性の泥炭で、セシウムは草が吸える形で残った。農家は土地と群れを知っていたが、その知識は無視され、助言の中には山では無理なものもあった。確かそうな予測が何度も外れると、信頼がくずれた。教えは、専門家と地元の知識を組み合わせ、不確かさに正直であること。」',
        refs: ['B. Wynne (1992), Misunderstood Misunderstanding: Social Identities and Public Uptake of Science, Public Understanding of Science 1(3)', 'A. Irwin and B. Wynne (eds.) (1996), Misunderstanding Science? The Public Reconstruction of Science and Technology, Cambridge University Press', 'H. Collins and R. Evans (2002), The Third Wave of Science Studies: Studies of Expertise and Experience, Social Studies of Science 32(2)'] },
      ...RD(src('Hansard, House of Commons, 20 June 1986, "Sheepmeat (Caesium Levels)": the Minister of Agriculture’s statement and the questions that follow', '英国下院の議事録（1986年6月20日）「羊肉（セシウムの水準）」：農業大臣の声明とそれに続く質問', HAN + 'commons/1986/jun/20/sheepmeat-caesium-levels', 28,
          'What did the minister announce, and how long was the order to last? Which areas were affected and why? What questions did members ask that the minister could not yet answer?',
          '大臣は何を発表し、命令はどれだけ続くはずだった？ どの地域がなぜ影響を受けた？ 議員は、大臣がまだ答えられないどんな質問をした？'),
        src('Hansard, House of Commons, 24 July 1986, "Sheep (Radioactivity)": the speeches of Dafydd Wigley and John Corrie and the reply of the Under-Secretary of State for Wales', '英国下院の議事録（1986年7月24日）「羊（放射能）」：ダフィッド・ウィグリーとジョン・コリーの演説と、ウェールズ担当政務次官の答え', HAN + 'commons/1986/jul/24/sheep-radioactivity', 57,
          'What did the ban mean for hill farmers’ income and their sheep? What did John Corrie, himself a farmer, notice about which places were contaminated? How does the minister defend the government, and does he admit any uncertainty?',
          '禁止は、山の農家の収入と羊に何を意味した？ 自身も農家のジョン・コリーは、どこが汚染されたかについて何に気づいた？ 大臣は政府をどう弁護し、不確かさを認める？'),
        src('Welsh Government, "Written Statement: Food Standards Agency Board Decision – Post-Chernobyl Sheep Movement Restrictions" (22 March 2012)', 'ウェールズ政府「書面の声明：食品基準庁の理事会の決定　チェルノブイリ後の羊の移動の制限」（2012年3月22日）', 'https://gov.wales/written-statement-food-standards-agency-board-decision-post-chernobyl-sheep-movement-restrictions', 3,
          'How many holdings and sheep were restricted at first, and how many farms remained in 2012? Why were the controls lifted?',
          '最初に何か所・何頭が制限され、2012年に何か所の農場が残っていた？ 管理はなぜ解かれた？'),
        tb('an', '19.4', 'Applied and Public Anthropology and Indigenous Peoples', '19-4-applied-and-public-anthropology-and-indigenous-peoples', 7,
          'How can outsiders work with local communities so that local knowledge shapes decisions? Apply one idea from the section to the Cumbrian farmers.',
          '外の人は、地元の知識が決定を形づくるよう、地域の人々とどう働ける？ 節の考えを一つ、カンブリアの農家にあてはめる。'),
        qp('an', 19, 'ct', 'Answer two critical thinking questions, then write two sentences on what scientists could have learned from the Cumbrian farmers in 1986.', '批判的に考える問いを二つ答え、1986年に科学者がカンブリアの農家から学べたことを二文で書く。')),
      px: [['Why did the radiation problem last much longer than predicted?', 'The model assumed clay soil, but the fells had acidic peaty soil where caesium stayed mobile.', 'Soil type.'],
        ['What did the farmers know that scientists did not?', 'How their sheep moved and grazed and how the local land and water behaved.', 'Local knowledge.'],
        ['Define lay expertise.', 'Real, local knowledge held by people who are not scientists.', 'Not ignorance.'],
        ['What did officials first predict about the restrictions?', 'That they would last only a few weeks (the first order was for 21 days).', '21 days.'],
        ['Why did the farmers’ trust in experts fall?', 'Experts gave certain-sounding answers that turned out wrong and ignored the farmers’ experience.', 'False certainty.'],
        ['Write a short paragraph: how should an agency announce a risk when the science is still uncertain?', 'Example: "Say what is known, what is not, and when the next data will come; give a range rather than one date; and ask local people what they observe."', 'Known, unknown, next.']],
      pxj: [['放射能の問題が予測よりずっと長く続いたのはなぜ？', '型は粘土の土を前提にしたが、山は酸性の泥炭の土で、セシウムが動きつづけたから。', '土の種類。'],
        ['科学者が知らず、農家が知っていたことは？', '羊がどう動き草を食べるか、地元の土地と水がどうふるまうか。', '地元の知識。'],
        ['素人の専門知を定義する。', '科学者でない人がもつ、本物の地元の知識。', '無知ではない。'],
        ['役人は最初、制限についてどう予測した？', '数週間しか続かない（最初の命令は21日）。', '21日。'],
        ['農家の専門家への信頼が落ちたのはなぜ？', '専門家が確かそうな答えを出し、それが外れ、農家の経験を軽んじたから。', 'まちがった確かさ。'],
        ['短い段落で書く：科学がまだ不確かなとき、役所はリスクをどう発表すべき？', '例：「分かっていること、分かっていないこと、次のデータがいつ来るかを言う。一つの日付でなく幅を示す。地元の人に何が見えているかをたずねる。」', '分かる・分からない・次。']]
    },
    las260u7: {
      w: ['Foldit, launched in 2008 by scientists at the University of Washington, turns protein folding into an online puzzle. Players drag and twist a protein chain on screen, and the game scores each shape by how stable it would be, so human spatial intuition can search where computers get stuck.',
        'In 2011 Foldit players produced, within about three weeks, a model of the protease of the Mason-Pfizer monkey virus, an AIDS-like virus in monkeys, that crystallographers had failed to solve for over a decade. The model let researchers determine the structure, and the players’ groups were credited in the paper.',
        null,
        'A protein is a chain of amino acids that must fold into one exact three-dimensional shape, and the number of possible shapes grows astronomically with the length of the chain. Computers must search this huge space step by step; people are good at spotting promising overall shapes.',
        'In 2007 Hanny van Arkel, a Dutch schoolteacher classifying galaxies for Galaxy Zoo, noticed a strange green cloud near the galaxy IC 2497. Follow-up observations suggested it was gas lit up by a quasar that had since faded, a "light echo", and van Arkel is a co-author of the 2009 paper that reported it.'],
      wj: ['Foldit は、ワシントン大学の科学者が2008年に始め、タンパク質の折りたたみをオンラインのパズルにした。遊ぶ人は画面のタンパク質の鎖を引っぱり、ねじる。ゲームはそれぞれの形がどれだけ安定かで点をつけるので、人の空間の勘が、コンピューターが行きづまる所をさがせる。',
        '2011年、Foldit の遊び手は、約3週間で、サルのエイズに似たウイルス（メイソン・ファイザーサルウイルス）のプロテアーゼの型を作った。結晶学者が10年以上解けなかったものだった。この型で研究者は構造を決められ、遊び手のグループは論文で名を記された。',
        null,
        'タンパク質はアミノ酸の鎖で、ただ一つの決まった立体の形に折りたたまれなければならない。ありうる形の数は、鎖が長くなると天文学的にふえる。コンピューターはこの広い空間を一歩ずつさがすしかないが、人は見こみのある全体の形を見つけるのが得意。',
        '2007年、Galaxy Zoo で銀河を分けていたオランダの学校の先生ハンニー・ファン・アルケルは、銀河 IC 2497 の近くにふしぎな緑の雲を見つけた。あとの観測は、それがもう暗くなったクエーサーに照らされたガス、「光のこだま」かもしれないと示した。ファン・アルケルは、それを伝えた2009年の論文の共著者になった。'],
      r: {
        2: ['Your city wants to know where in its rivers invasive crayfish are spreading. It has two scientists and no budget for more. Residents walk along the rivers every day with phones. Which approach fits "citizen science" best?',
          'Train residents to photograph and log crayfish sightings in an app, with scientists checking samples and analysing the data',
          ['Ask residents to vote on whether crayfish are a problem', 'Let residents publish their own conclusions without any checking', 'Wait until the city can hire many more scientists'],
          'Citizen science means members of the public taking part in real research, usually collecting or classifying data under a design that professionals check. Galaxy Zoo combined many volunteers’ classifications and weighted them by reliability; good projects keep both public participation and quality control.']
      },
      rj: {
        2: ['あなたの町は、川のどこで外来のザリガニが広がっているか知りたい。科学者は2人で、ふやすお金はない。住民は毎日スマホを持って川ぞいを歩く。「市民科学」にいちばん合うやり方は？',
          '住民にザリガニを見たら写真をとってアプリに記録するよう教え、科学者がいくつかを確かめ、データを分析する',
          ['ザリガニが問題かどうかを住民に投票させる', '住民に、確かめなしで自分の結論を発表させる', '町がもっと多くの科学者をやとえるまで待つ'],
          '市民科学とは、ふつうの人が本物の研究に加わること。ふつうは、専門家が確かめる設計のもとで、データを集めたり分けたりする。Galaxy Zoo は多くのボランティアの分類を合わせ、信頼の度合いで重みをつけた。よい取り組みは、人々の参加と質の管理の両方を保つ。']
      },
      x: [['According to Lintott and others (2008), how many volunteers took part in the first Galaxy Zoo, and how many galaxies did they classify?',
          'More than 100,000 volunteers classified nearly one million galaxies',
          ['Twelve astronomers classified 500 galaxies', 'About 1,000 students classified 10,000 galaxies', 'One computer classified every galaxy alone'],
          'The paper reports that "more than 100,000 volunteers" provided classifications for "nearly one million galaxies" from the Sloan Digital Sky Survey. Each galaxy was seen by many people, and the team combined and weighted their answers to measure reliability.'],
        ['How did the Galaxy Zoo team make its catalogue more reliable, according to the 2008 paper?',
          'It combined many classifications of each galaxy and gave more weight to volunteers who usually agreed with the majority',
          ['It deleted all classifications by volunteers', 'It trusted only the first answer for each galaxy', 'It asked volunteers to classify only one galaxy each'],
          'Because each galaxy was classified many times, the team could build a "weighted" sample that up-weighted reliable classifiers, and then compared the results with professional catalogues to measure bias. Quality control is what turns many amateurs’ clicks into scientific data.']],
      xj: [['リントットほか（2008年）によると、最初の Galaxy Zoo にはボランティアが何人加わり、銀河をいくつ分けた？',
          '10万人をこえるボランティアが、100万近い銀河を分けた',
          ['12人の天文学者が500の銀河を分けた', '約1,000人の学生が1万の銀河を分けた', '1台のコンピューターがすべての銀河を一人で分けた'],
          '論文は、「10万人をこえるボランティア」が、スローン・デジタル・スカイ・サーベイの「100万近い銀河」の分類を出したと伝える。一つの銀河を多くの人が見て、チームは答えを合わせ、重みをつけて信頼の度合いをはかった。'],
        ['2008年の論文によると、Galaxy Zoo のチームは目録をどうやってより信頼できるものにした？',
          '一つの銀河の多くの分類を合わせ、ふだん多数と一致するボランティアに重みをつけた',
          ['ボランティアの分類をすべて消した', '一つの銀河について最初の答えだけを信じた', 'ボランティアに一つずつしか分けさせなかった'],
          '一つの銀河が何度も分けられたので、チームは信頼できる分類者を重くする「重みつき」の標本を作り、それから専門家の目録とくらべてかたよりをはかった。質の管理が、多くの素人のクリックを科学のデータに変える。']],
      f: { tm: 'Example: "Because the game used what people are good at. Folding a protein means searching an astronomically large space of shapes; computers search it step by step, but players see promising shapes and try bold moves. Foldit scored each move, so thousands of players competed and cooperated, and within weeks they found a model experts had missed for over ten years. Citizen science works when the task is designed well and the results are checked."',
        tmj: '例：「ゲームが人の得意なことを使ったから。タンパク質を折りたたむとは、天文学的に広い形の空間をさがすこと。コンピューターは一歩ずつさがすが、遊び手は見こみのある形を見て、大胆な手を試す。Foldit はそれぞれの手に点をつけたので、何千人もが競い、協力し、数週間で、専門家が10年以上見のがした型を見つけた。市民科学は、課題がよく設計され、結果が確かめられるときにうまくいく。」',
        refs: ['F. Khatib and others (2011), Crystal Structure of a Monomeric Retroviral Protease Solved by Protein Folding Game Players, Nature Structural & Molecular Biology 18(10)', 'S. Cooper and others (2010), Predicting Protein Structures with a Multiplayer Online Game, Nature 466(7307)', 'R. Bonney and others (2014), Next Steps for Citizen Science, Science 343(6178)'] },
      ...RD(src('C. Lintott and others, "Galaxy Zoo: Morphologies Derived from Visual Inspection of Galaxies from the Sloan Digital Sky Survey", Monthly Notices of the Royal Astronomical Society 389 (2008), sections 1–3 and 6 (Conclusion)', 'C・リントットほか「Galaxy Zoo：スローン・デジタル・スカイ・サーベイの銀河を目で見て決めた形」（王立天文学会月報389、2008年）の1〜3節と6節（結論）', 'https://arxiv.org/abs/0804.4483', 41,
          'Why did the astronomers need human eyes rather than a computer program? How were volunteers trained and checked, and how were their votes combined into one classification (section 3)? What do the authors say volunteers contributed?',
          '天文学者はなぜコンピューターのプログラムでなく人の目を必要とした？ ボランティアはどう教えられ、確かめられ、票はどう一つの分類にまとめられた（3節）？ 著者はボランティアが何をもたらしたと言う？'),
        src('C. Lintott and others, "Galaxy Zoo: \'Hanny\'s Voorwerp\', a Quasar Light Echo?", Monthly Notices of the Royal Astronomical Society 399 (2009), abstract, section 1 (Introduction) and section 9 (Conclusion)', 'C・リントットほか「Galaxy Zoo：『ハンニーの天体』はクエーサーの光のこだま？」（王立天文学会月報399、2009年）の要旨・1節（はじめに）・9節（結論）', 'https://arxiv.org/abs/0906.5304', 17,
          'Who found the object and how? What explanation do the authors favour? Look at the author list: what does it tell you about how the project treats volunteers?',
          'だれがどうやってこの天体を見つけた？ 著者はどの説明をとる？ 著者の一覧を見る：取り組みがボランティアをどうあつかうかについて何が分かる？'),
        src('Foldit, "About Foldit"', 'Foldit「Foldit について」', 'https://fold.it/about_foldit', 4,
          'What kinds of research problems do Foldit players work on now? How are players credited?',
          'Foldit の遊び手は今どんな研究の問題に取り組む？ 遊び手はどう名を記される？'),
        tb('bi', '3.4', 'Proteins', '3-4-proteins', 20,
          'What are the four levels of protein structure? Why does a protein’s shape decide its function? Why would a wrongly folded protein cause disease?',
          'タンパク質の構造の四つの段階は？ タンパク質の形がなぜはたらきを決める？ まちがって折りたたまれたタンパク質はなぜ病気を起こしうる？'),
        qp('bi', 3, 'ct', 'Answer two questions about proteins, then explain why folding is a hard search problem.', 'タンパク質について問いを二つ答え、折りたたみがなぜむずかしいさがす問題なのかを説明する。')),
      px: [['What is Foldit?', 'An online puzzle game in which players fold proteins to help research.', 'A game for science.'],
        ['What did Foldit players achieve in 2011?', 'They modelled a monkey-virus protease that had puzzled scientists for over a decade.', 'Weeks vs a decade.'],
        ['Define citizen science.', 'Members of the public taking part in real research.', 'Public + research.'],
        ['Why is protein folding hard for computers?', 'The number of possible shapes is astronomically large.', 'Search space.'],
        ['What did Hanny van Arkel find?', 'A strange green cloud near galaxy IC 2497, probably a quasar light echo.', 'Voorwerp.'],
        ['Write a short paragraph: propose a citizen science project for your town and say how you would check data quality.', 'Example: "Residents photograph street trees with an app to map species and disease; each record needs two matching identifications, and a botanist checks a random sample each month."', 'Task + check.']],
      pxj: [['Foldit とは？', '遊ぶ人がタンパク質を折りたたんで研究を助けるオンラインのパズルゲーム。', '科学のためのゲーム。'],
        ['2011年、Foldit の遊び手は何をなしとげた？', '10年以上科学者を悩ませたサルのウイルスのプロテアーゼの型を作った。', '数週間と10年。'],
        ['市民科学を定義する。', 'ふつうの人が本物の研究に加わること。', '人々＋研究。'],
        ['タンパク質の折りたたみがコンピューターにむずかしいのはなぜ？', 'ありうる形の数が天文学的に多いから。', 'さがす空間。'],
        ['ハンニー・ファン・アルケルは何を見つけた？', '銀河 IC 2497 の近くのふしぎな緑の雲。たぶんクエーサーの光のこだま。', '天体（フォールウェルプ）。'],
        ['短い段落で書く：自分の町の市民科学の取り組みを提案し、データの質をどう確かめるかを書く。', '例：「住民がアプリで街路樹の写真をとって種類と病気の地図を作る。記録ごとに二人の一致した見分けが必要で、植物学者が毎月いくつかを無作為に確かめる。」', '課題＋確かめ。']]
    },
    las260u8: {
      w: ['The industry did not try to prove smoking healthy; it tried to make the science look unsettled. If the public and lawmakers believed the question was still open, they would wait for "more research" before acting, and sales would continue. An internal 1969 Brown & Williamson memo put it as "Doubt is our product".',
        'In 2016 Cristin Kearns and colleagues published documents showing that in the 1960s the Sugar Research Foundation paid Harvard scientists for a review that played down sugar’s role in heart disease and blamed dietary fat. The sponsor helped choose the studies and saw drafts, and the funding was not disclosed.',
        null,
        'Calling for "more research" sounds scientific and responsible, but it delays action. The 1954 "Frank Statement" promised that the industry would fund research and cooperate with public health, while insisting there was no proof that cigarettes caused cancer.',
        'Industry money does not automatically make a study wrong, and much useful research is industry funded. But studies sponsored by industry are more likely to reach conclusions favourable to the sponsor, so readers should check who paid, who designed the study and whether the data and methods are open.'],
      wj: ['業界は、たばこが健康によいと証明しようとしたのではない。科学がまだ決まっていないように見せようとした。人々と議員が、問いはまだ開いていると信じれば、動く前に「もっと研究」を待ち、売り上げは続く。1969年のブラウン・アンド・ウィリアムソン社の内部の覚え書きは「疑いこそが私たちの商品」と書いた。',
        '2016年、クリスティン・カーンズらは、1960年代に砂糖研究財団がハーバードの科学者にお金を払い、心臓病での砂糖の役割を小さく見せ、食べ物の脂肪を責めるまとめを書かせたことを示す文書を発表した。出資者は研究を選ぶのを手伝い、下書きを見たが、資金は明かされなかった。',
        null,
        '「もっと研究を」と求めるのは、科学的で責任あるように聞こえるが、動くのをおくらせる。1954年の「率直な声明」は、業界が研究にお金を出し、公衆衛生に協力すると約束しながら、たばこががんを起こす証明はないと言いはった。',
        '業界のお金だからといって研究が自動的にまちがいになるわけではなく、役に立つ研究の多くは業界が出資している。だが業界が出資した研究は、出資者に有利な結論になりやすい。だから読む人は、だれが払い、だれが研究を設計し、データとやり方が開かれているかを確かめるべき。'],
      r: {
        2: ['Suppose a university researcher studying whether energy drinks harm teenagers’ sleep receives speaking fees and a research grant from an energy-drink company, and her paper finds no harm. Which statement best describes the situation?',
          'She has a conflict of interest, which should be disclosed and makes careful checking of her methods important, though it does not prove the result wrong',
          ['There is no issue, because grants never influence research', 'The paper must be false and should be ignored', 'Only the journal’s editor has a conflict of interest'],
          'A conflict of interest exists when money or relationships could bias judgment, whether or not they actually did. The right response is disclosure and scrutiny of design, data and independent replication, which is exactly what was missing in the sugar and tobacco cases.']
      },
      rj: {
        2: ['エナジードリンクが10代の眠りを害するかを調べる大学の研究者が、エナジードリンクの会社から講演料と研究費を受け取り、論文は害なしと結論したとする。この場面をいちばんよくえがく文は？',
          '利益相反があり、明かすべきで、やり方を注意深く確かめることが大事になる。ただし結果がまちがいだという証明にはならない',
          ['研究費が研究に影響することはないので問題ない', '論文はまちがいなので無視すべき', '利益相反があるのは雑誌の編集者だけ'],
          '利益相反は、お金や関係が判断をかたよらせうるときにある。実際にかたよったかどうかにかかわらない。正しい対応は、明かすことと、設計・データ・独立したくり返しを確かめること。砂糖とたばこの事例で欠けていたのはまさにそれ。']
      },
      x: [['The tobacco companies’ "Frank Statement to Cigarette Smokers" appeared in over 400 US newspapers on 4 January 1954. What did it claim?',
          '"We believe the products we make are not injurious to health", and it promised to fund research through a new committee',
          ['That smoking caused lung cancer and would be stopped', 'That cigarettes would be sold only to doctors', 'That the companies would close their factories'],
          'The statement acknowledged new studies linking smoking and cancer but said they were "not regarded as conclusive" and that eminent doctors questioned them. It set up the Tobacco Industry Research Committee, a body that historians later showed was used mainly to keep the controversy alive.'],
        ['According to the EEA chapter on tobacco industry manipulation, what was the main aim of the scientific consultants the industry organized around the world?',
          'To stimulate controversy about the health effects of second-hand smoke',
          ['To prove that second-hand smoke was harmful', 'To help governments ban smoking indoors', 'To design safer cigarettes'],
          'Industry documents quoted in the chapter describe teams of scientists and lawyers set up in "key countries" to review or carry out work on second-hand smoke "to keep the controversy alive". The chapter also notes that industry sponsorship is associated with outcomes favourable to the sponsor.']],
      xj: [['たばこ会社の「喫煙者への率直な声明」は1954年1月4日、アメリカの400をこえる新聞にのった。何と主張した？',
          '「私たちは、自分たちの作る品が健康を害さないと信じる」。そして新しい委員会を通して研究にお金を出すと約束した',
          ['たばこは肺がんを起こすので止める', 'たばこは医者にだけ売る', '会社は工場を閉める'],
          '声明は、たばことがんを結びつける新しい研究を認めながら、それらは「決定的とは見なされない」と言い、すぐれた医者が疑問を出していると書いた。そしてたばこ業界研究委員会を作った。歴史家はのちに、この組織がおもに論争を生かしつづけるために使われたと示した。'],
        ['たばこ業界の操作についての欧州環境庁の章によると、業界が世界中に組織した科学の相談役のおもなねらいは何だった？',
          '受動喫煙の健康への影響について論争を起こすこと',
          ['受動喫煙が有害だと証明すること', '政府が室内の喫煙を禁じるのを助けること', 'より安全なたばこを設計すること'],
          '章が引く業界の文書は、「主な国」で科学者と弁護士のチームを作り、受動喫煙についての文献を見直したり研究したりして「論争を生かしつづける」ことをえがく。章はまた、業界の出資が出資者に有利な結果と結びついていると記す。']],
      f: { tm: 'Example: "They meant that they did not need to win the scientific argument, only to keep it open. By funding friendly research, publicizing every uncertainty and always asking for more studies, they made the public and politicians wait. Each year of doubt meant another year of sales. The sugar industry did something similar. So when a study supports its sponsor, we should ask who paid, who designed it and whether others have replicated it."',
        tmj: '例：「科学の議論に勝つ必要はなく、開いたままにしておけばよいという意味。好都合な研究にお金を出し、どんな不確かさも広め、いつももっと研究をと求めることで、人々と政治家を待たせた。疑いの1年ごとに、売り上げがもう1年続いた。砂糖の業界も似たことをした。だから研究が出資者を支持するとき、だれが払い、だれが設計し、ほかの人がくり返したかを問うべき。」',
        refs: ['N. Oreskes and E. Conway (2010), Merchants of Doubt, Bloomsbury Press', 'C. Kearns, L. Schmidt and S. Glantz (2016), Sugar Industry and Coronary Heart Disease Research: A Historical Analysis of Internal Industry Documents, JAMA Internal Medicine 176(11)', 'A. Lundh and others (2017), Industry Sponsorship and Research Outcome, Cochrane Database of Systematic Reviews 2'] },
      ...RD(src(LLR + ', Chapter 7 "Tobacco industry manipulation of research" by L. Bero, the summary and sections 7.1–7.3 (pp. 151–166)', LLJ + '第7章「たばこ業界による研究の操作」（L・ベロ）の要約と7.1〜7.3節（151〜166ページ）', LLA, 79,
          'Name three strategies the industry used to subvert science on second-hand smoke. Copy the 1988 sentence about keeping "the controversy alive". What does the chapter say about the link between sponsorship and results?',
          '受動喫煙の科学をゆがめるために業界が使った戦略を三つあげる。「論争を生かしつづける」についての1988年の文を書きうつす。出資と結果の結びつきについて、章は何と言う？'),
        src('Tobacco Industry Research Committee, "A Frank Statement to Cigarette Smokers" (newspaper advertisement, 4 January 1954)', 'たばこ業界研究委員会「喫煙者への率直な声明」（新聞広告、1954年1月4日）', 'https://en.wikisource.org/wiki/A_Frank_Statement_to_Cigarette_Smokers', 6,
          'Which claims in the statement sound reasonable, and which are misleading? What does the industry promise to do?',
          '声明のどの主張がもっともに聞こえ、どれが人をあざむく？ 業界は何をすると約束する？'),
        src('US National Library of Medicine, Profiles in Science, "The 1964 Report on Smoking and Health"', '米国国立医学図書館 Profiles in Science「1964年の喫煙と健康の報告」', 'https://profiles.nlm.nih.gov/spotlight/nn/feature/smoking', 7,
          'How did the committee avoid charges of bias when it was chosen? How many articles did it review, and what did it conclude about lung cancer?',
          '委員会は選ばれるとき、かたよりの非難をどうさけた？ いくつの論文を見直し、肺がんについて何と結論した？'),
        tb('be', '3.3', 'Ethical Decision-Making and Prioritizing Stakeholders', '3-3-ethical-decision-making-and-prioritizing-stakeholders', 17,
          'Which stakeholders did the tobacco companies put first? Use the section’s framework to say what an ethical response to the 1953 evidence would have been.',
          'たばこ会社はどの利害関係者を先にした？ 節の枠組みで、1953年の証拠への倫理的な対応はどうあるべきだったかを言う。'),
        qp('be', 3, 'aq', 'Answer two questions, then write one rule for journals about industry-funded research.', '問いを二つ答え、業界が出資した研究について雑誌のための決まりを一つ書く。')),
      px: [['What was the tobacco industry’s main strategy?', 'To make the public believe the science was unsettled.', 'Doubt.'],
        ['What did the 2016 sugar documents show?', 'A sugar group secretly paid scientists for a review that blamed fat rather than sugar.', 'Hidden funding.'],
        ['Define a conflict of interest.', 'Money or relationships that could bias a researcher’s work.', 'Could, not did.'],
        ['What did tobacco companies ask for before action?', 'More research.', 'Delay.'],
        ['Does industry funding make a study wrong?', 'No, but it is a reason to check who paid, who designed it and whether others replicated it.', 'Check, don’t dismiss.'],
        ['Write a short paragraph: give three questions to ask about any study that supports its sponsor.', 'Example: "Who paid and did they help design or write it? Are the data and methods open? Have independent groups found the same?"', 'Pay, open, replicate.']],
      pxj: [['たばこ業界のおもな戦略は？', '科学がまだ決まっていないと人々に信じさせること。', '疑い。'],
        ['2016年の砂糖の文書は何を示した？', '砂糖の団体がひそかに科学者にお金を払い、砂糖でなく脂肪を責めるまとめを書かせた。', 'かくれた出資。'],
        ['利益相反を定義する。', '研究者の仕事をかたよらせうるお金や関係。', 'うる、であって、した、ではない。'],
        ['たばこ会社は動く前に何を求めた？', 'もっと研究を。', 'おくらせる。'],
        ['業界の出資で研究はまちがいになる？', 'ならない。だが、だれが払い、だれが設計し、ほかの人がくり返したかを確かめる理由になる。', '捨てずに確かめる。'],
        ['短い段落で書く：出資者を支持する研究について問うべき三つの問いをあげる。', '例：「だれが払い、設計や執筆を手伝ったか？ データとやり方は開かれているか？ 独立したグループが同じ結果を見つけたか？」', '払い・公開・くり返し。']]
    },
    las260u9: {
      w: ['For decades the standard crash test dummy, the Hybrid III used in front-impact tests, was modelled on an average ("50th percentile") American man of the 1970s: about 175 cm tall and 78 kg. Seats, belts and airbags were tuned so that this body did well in tests.',
        'Bose, Segui-Gomez and Crandall (2011) studied real US crashes from 1998 to 2008 and found that, after adjusting for crash severity, belted women drivers had about 47 percent higher odds of serious injury than belted men. Women’s different height, seating position, neck strength and body shape were not well covered by the tests.',
        null,
        'A smaller "5th percentile female" dummy was added to US tests in the 2000s, but for years it was often placed only in the passenger seat, while the driver seat was tested mainly with the male dummy. It was also mostly a scaled-down male body rather than a model of a female body.',
        'Sjoding and colleagues (2020) compared fingertip pulse oximeter readings with arterial blood tests and found that Black patients had nearly three times the frequency of hidden low oxygen that the oximeter missed, compared with White patients. The devices had been calibrated mostly on lighter-skinned volunteers; the FDA has since issued draft guidance on testing across skin tones.'],
      wj: ['何十年も、標準の衝突試験の人形（正面衝突の試験に使う Hybrid III）は、1970年代のアメリカの平均の（「50パーセンタイル」の）男性をもとにしていた：身長約175cm、体重78kg。座席・シートベルト・エアバッグは、この体が試験でよい結果になるよう合わせられた。',
        'ボース、セギ・ゴメス、クランドール（2011年）は、1998〜2008年のアメリカの実際の衝突を調べ、衝突の激しさをそろえると、ベルトをした女性の運転手は、ベルトをした男性より重いけがの見こみが約47％高いと見つけた。女性の身長・座る位置・首の強さ・体の形のちがいは、試験で十分にあつかわれていなかった。',
        null,
        'より小さい「5パーセンタイルの女性」の人形は2000年代にアメリカの試験に加わったが、何年も、助手席にだけ置かれることが多く、運転席はおもに男性の人形で試された。それに、おもに男性の体を小さくしたもので、女性の体の型ではなかった。',
        'シオディングら（2020年）は、指先のパルスオキシメーターの値を動脈の血の検査とくらべ、黒人の患者では、オキシメーターが見のがすかくれた低い酸素が、白人の患者の約3倍の頻度で起きると見つけた。機器はおもに肌の色の明るいボランティアで合わせられていた。米国食品医薬品局はその後、肌の色ごとの試験についての指針の案を出した。'],
      r: {
        2: ['Imagine your company is designing a smartwatch that measures heart rate with light through the skin. The engineering team plans to test it on 30 staff volunteers, most of them young men with light skin. Following the lesson of this lecture, what should the team do?',
          'Ask whose bodies the design assumes and test it on a range of real users, including different skin tones, ages, sexes and wrist sizes',
          ['Keep the plan, because an average user is good enough for everyone', 'Skip testing and fix problems after customers complain', 'Test only on the engineers who built it, since they know it best'],
          'The crash dummy and the pulse oximeter show the same pattern: a design tuned to a "default user" can fail for everyone else. The remedy is to name the assumed user and to test with a sample that reflects the people who will actually use the product.']
      },
      rj: {
        2: ['あなたの会社は、肌ごしの光で心拍をはかるスマートウォッチを設計している。技術のチームは、30人の社員ボランティアで試す予定で、ほとんどが肌の色の明るい若い男性。この講の教えに従うと、チームは何をすべき？',
          '設計がだれの体を前提にしているかを問い、肌の色・年齢・性別・手首の大きさのちがう、本物の使い手のはばで試す',
          ['平均の使い手でみなに十分なので、計画のままでよい', '試験をはぶき、客が苦情を言ってから直す', '作った技術者がいちばんよく知っているので、技術者だけで試す'],
          '衝突試験の人形とパルスオキシメーターは同じ型を示す：「ふつうの使い手」に合わせた設計は、それ以外の人にうまくいかないことがある。治し方は、前提の使い手を名ざし、実際に製品を使う人々をうつす標本で試すこと。']
      },
      x: [['According to the 2013 NHTSA report on older occupants and women, how much higher is a woman’s fatality risk than a man’s of the same age, given similar physical impacts, on average?',
          'About 17 percent higher',
          ['About the same', 'About 70 percent lower', 'About five times higher'],
          'Using decades of crash data, the report estimates female occupants’ fatality risk at 17.0 ± 1.5 percent higher than males’ of the same age in comparable crashes, with larger gaps for young adults. Part of this may be anatomy, but the report asks whether vehicle technologies protect women as well as men.'],
        ['The same NHTSA report estimates how fatality risk changes with age for adult car occupants. What does it find?',
          'Risk rises by about 3 percent for each year older, given similar physical impacts',
          ['Risk falls with age', 'Age has no effect', 'Risk doubles every year'],
          'The report finds that fatality risk grows by about 3 percent per year of age from early adulthood, because older bodies are more fragile and frail. This is another way a "standard" test body, a young adult, can miss the people at highest risk.']],
      xj: [['2013年の米国道路交通安全局の高齢者と女性についての報告によると、同じくらいの衝撃で、同じ年の男性にくらべて女性の死亡のリスクは平均でどれだけ高い？',
          '約17％高い',
          ['ほぼ同じ', '約70％低い', '約5倍高い'],
          '何十年もの衝突のデータを使い、報告は、くらべられる衝突で、女性の乗員の死亡のリスクを同じ年の男性より17.0±1.5％高いと見積もる。若い大人では差がもっと大きい。一部は体のつくりかもしれないが、報告は、車の技術が女性を男性と同じくらい守っているかを問う。'],
        ['同じ報告は、大人の乗員の死亡のリスクが年とともにどう変わるかを見積もる。何が分かった？',
          '同じくらいの衝撃で、1歳ごとに約3％上がる',
          ['年とともに下がる', '年は関係ない', '毎年2倍になる'],
          '報告は、大人になってから死亡のリスクが1歳ごとに約3％ずつ上がると見つける。年をとった体はこわれやすく、弱くなるから。これも、「標準の」試験の体（若い大人）がいちばん危ない人を見のがしうる別の形。']],
      f: { tm: 'Example: "Because the tests were built around one body. The standard dummy represented an average man, and cars were tuned to protect it. Women differ in height, seating position, neck strength and body shape, and the smaller ‘female’ dummy was often only a scaled-down man placed in the passenger seat. Real crash data later showed belted women were more likely to be badly hurt. The lesson: ask whose body a design assumes, and test with the full range of users."',
        tmj: '例：「試験が一つの体のまわりに作られていたから。標準の人形は平均の男性をあらわし、車はそれを守るよう合わせられた。女性は身長・座る位置・首の強さ・体の形がちがい、小さい『女性』の人形は、助手席に置かれた男性を小さくしただけのものであることが多かった。のちに実際の衝突のデータが、ベルトをした女性のほうが重いけがをしやすいと示した。教え：設計がだれの体を前提にするかを問い、使い手のはばいっぱいで試す。」',
        refs: ['D. Bose, M. Segui-Gomez and J. Crandall (2011), Vulnerability of Female Drivers Involved in Motor Vehicle Crashes: An Analysis of US Population at Risk, American Journal of Public Health 101(12)', 'M. Sjoding and others (2020), Racial Bias in Pulse Oximetry Measurement, New England Journal of Medicine 383(25)', 'C. Criado Perez (2019), Invisible Women: Exposing Data Bias in a World Designed for Men, Chatto & Windus'] },
      ...RD(src('National Highway Traffic Safety Administration, C. J. Kahane, Injury Vulnerability and Effectiveness of Occupant Protection Technologies for Older Occupants and Women (DOT HS 811 766, 2013), Executive Summary', '米国道路交通安全局 C・J・カヘイン『高齢の乗員と女性のけがのしやすさと、乗員を守る技術の効果』（DOT HS 811 766、2013年）の要旨', 'https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/811766', 43,
          'How much higher is women’s fatality risk than men’s in similar crashes, and how does the gap change with age? Which technologies help women and older people more or less than young men? Why does that matter for "standard" tests?',
          '似た衝突で、女性の死亡のリスクは男性よりどれだけ高く、その差は年でどう変わる？ どの技術が、若い男性より女性や年をとった人を多く、または少なく助ける？ それは「標準の」試験にとってなぜ大事？'),
        src('US Food and Drug Administration, "Pulse Oximeters" (page on use and FDA efforts)', '米国食品医薬品局「パルスオキシメーター」（使い方と局の取り組みのページ）', 'https://www.fda.gov/medical-devices/products-and-medical-procedures/pulse-oximeters', 6,
          'What advice does the FDA give to people using pulse oximeters at home? What steps has the FDA taken about skin pigmentation?',
          '局は家でパルスオキシメーターを使う人にどんな助言をする？ 肌の色について局はどんな手を打った？'),
        tb('st', '2.3', 'Measures of the Location of the Data', '2-3-measures-of-the-location-of-the-data', 39,
          'What does it mean to be at the 50th or the 5th percentile? If a dummy represents the 50th percentile man, what share of men and of women are smaller than it? Why can a design built for the "average" fit few real people?',
          '50パーセンタイルや5パーセンタイルにいるとはどういう意味？ 人形が50パーセンタイルの男性をあらわすなら、男性と女性のどれだけがそれより小さい？「平均」に作った設計が、なぜ本物の人にはあまり合わないことがある？'),
        qp('st', 2, 'hw', 'Do three percentile exercises, then explain in two sentences why a "50th percentile" design leaves half of users outside it.', 'パーセンタイルの練習を三つ解き、「50パーセンタイル」の設計がなぜ使い手の半分を外に残すかを二文で説明する。')),
      px: [['What body was the standard crash test dummy based on?', 'An average (50th percentile) man.', 'Average man.'],
        ['What did the 2011 study find?', 'Belted women drivers had about 47% higher odds of serious injury than belted men.', '47%.'],
        ['State the lesson about the default user.', 'Ask whose body and needs a design assumes, and test with real, varied users.', 'Name the user.'],
        ['Where was the smaller female dummy often placed?', 'In the passenger seat.', 'Not driving.'],
        ['What did the 2020 pulse oximeter study find?', 'Hidden low oxygen was missed about three times as often in Black patients as in White patients.', 'Skin and light.'],
        ['Write a short paragraph: choose an everyday product and describe a user its design may leave out.', 'Example: "Office thermostats are often set by a formula based on a 40-year-old man’s metabolism, so many women find offices too cold."', 'Who was the model?']],
      pxj: [['標準の衝突試験の人形はだれの体をもとにした？', '平均の（50パーセンタイルの）男性。', '平均の男性。'],
        ['2011年の研究は何を見つけた？', 'ベルトをした女性の運転手は、ベルトをした男性より重いけがの見こみが約47％高い。', '47％。'],
        ['ふつうの使い手についての教えを言う。', '設計がだれの体と必要を前提にするかを問い、本物のさまざまな使い手で試す。', '使い手を名ざす。'],
        ['小さい女性の人形はどこに置かれることが多かった？', '助手席。', '運転していない。'],
        ['2020年のパルスオキシメーターの研究は何を見つけた？', 'かくれた低い酸素の見のがしが、黒人の患者で白人の約3倍多かった。', '肌と光。'],
        ['短い段落で書く：身近な製品を選び、その設計がとりこぼしうる使い手をえがく。', '例：「事務所の温度は40歳の男性の代謝をもとにした式で決められることが多く、多くの女性が寒すぎると感じる。」', 'だれが手本だった？']]
    },
    las260u10: {
      w: ['In 1974 Paul Berg and other leading biologists, writing for a committee of the US National Academy of Sciences, asked scientists worldwide to pause certain recombinant DNA experiments, such as putting antibiotic-resistance or tumour-virus genes into bacteria, until the risks could be assessed.',
        null,
        'The Asilomar meeting was organized by scientists for scientists. A few lawyers and journalists attended, but the wider public was barely involved, and questions such as human genetic engineering, biological weapons and the commercial use of biotechnology were deliberately left off the agenda.',
        'Recombinant DNA joins DNA from different sources, for example inserting a gene from one organism into a bacterium’s DNA so that the bacterium copies it. It made genetic engineering possible and later led to products such as human insulin made by bacteria.',
        'In June 1976 the US National Institutes of Health issued Guidelines for Research Involving Recombinant DNA Molecules based on the Asilomar recommendations. With rules for containment in place, the voluntary pause ended and research resumed.'],
      wj: ['1974年、ポール・バーグらすぐれた生物学者は、米国科学アカデミーの委員会として、世界の科学者に、リスクを見きわめられるまで、ある種の組換え DNA の実験（抗生物質に負けない遺伝子やがんのウイルスの遺伝子を細菌に入れるなど）を止めるよう求めた。',
        null,
        'アシロマの会議は、科学者が科学者のために開いた。弁護士と記者が少し出たが、広い人々はほとんど加わらず、人の遺伝子の操作・生物兵器・バイオテクノロジーの商業の使い方のような問いは、わざと議題から外された。',
        '組換え DNA は、ちがう出どころの DNA をつなぐ。たとえば、ある生き物の遺伝子を細菌の DNA に入れ、細菌にそれを写させる。これが遺伝子工学を可能にし、のちに細菌が作る人のインスリンのような製品につながった。',
        '1976年6月、米国国立衛生研究所は、アシロマの勧めをもとに「組換え DNA 分子の研究の指針」を出した。閉じこめの決まりができて、自分たちで決めた休止が終わり、研究が再開した。'],
      r: {
        1: ['Suppose researchers want to modify bird-flu viruses in the lab to see which changes would let them spread between mammals. Following the Asilomar approach, how should the risk of this work be handled?',
          'Match the level of containment to the risk: the more dangerous the possible result, the stronger the physical and biological safeguards, and some experiments may be deferred',
          ['Treat all biology experiments exactly the same', 'Allow the work anywhere, since scientists are always careful', 'Ban all research on viruses permanently'],
          'The Asilomar statement sorted experiments into minimal, low, moderate and high risk, each with matching physical containment and "biological barriers" (weakened hosts that cannot survive outside the lab), and it deferred the most dangerous work. The principle, stronger safeguards for riskier experiments, still guides debates about pathogen research.']
      },
      rj: {
        1: ['研究者が、鳥インフルエンザのウイルスを実験室で変え、どの変化で哺乳類のあいだに広がるかを見たいとする。アシロマのやり方に従うと、この研究のリスクはどうあつかうべき？',
          'リスクに閉じこめの度合いを合わせる：ありうる結果が危ないほど、物と生物の安全の守りを強くし、いくつかの実験は先のばしにする',
          ['生物学の実験をすべてまったく同じにあつかう', '科学者はいつも注意深いので、どこでもやってよい', 'ウイルスの研究をずっとすべて禁じる'],
          'アシロマの声明は、実験を最小・低い・中くらい・高いリスクに分け、それぞれに合う物の閉じこめと「生物の壁」（実験室の外で生きられない弱い宿主）を決め、いちばん危ない研究は先のばしにした。危ない実験ほど強い守り、という原則は、病原体の研究の議論を今も導く。']
      },
      x: [['According to the Asilomar summary statement (1975), which experiments were "to be deferred"?',
          'Cloning DNA from highly pathogenic organisms, DNA containing toxin genes, and large-scale experiments with potentially harmful products',
          ['All experiments with bacteria', 'Only experiments done outside the United States', 'No experiments at all'],
          'The statement judged that some feasible experiments presented "such serious dangers" that they should not be done with the containment then available. Everything else could go ahead with containment matched to risk. Deferring the most dangerous work while allowing the rest was the meeting’s central compromise.'],
        ['After the 2015 International Summit on Human Gene Editing, what did the presidents of the co-hosting academies, including the Royal Society, say they stood ready to do?',
          'Establish a continuing forum to assess the scientific, medical and ethical questions of human gene editing',
          ['Ban all gene editing worldwide immediately', 'Leave decisions entirely to companies', 'Stop holding international meetings'],
          'Forty years after Asilomar, the academies again chose self-governance by scientists, but with a broader promise: an ongoing international forum to "help society develop norms" for acceptable uses. Critics still ask how far the public, not just experts, shapes such norms.']],
      xj: [['アシロマのまとめの声明（1975年）によると、どの実験が「先のばし」にされた？',
          'とても病原性の高い生き物の DNA のクローン作り、毒素の遺伝子をふくむ DNA、害のありうる産物を作る大きな規模の実験',
          ['細菌を使うすべての実験', 'アメリカの外でする実験だけ', 'どの実験も先のばしにしない'],
          '声明は、できるがあまりに「重大な危険」をもつ実験は、そのころの閉じこめではするべきでないとした。そのほかは、リスクに合わせた閉じこめのもとで進めてよい。いちばん危ない研究を先のばしにし、残りを認めることが、会議の中心の歩みよりだった。'],
        ['2015年の人の遺伝子編集の国際サミットのあと、王立協会をふくむ共催のアカデミーの会長たちは、何をする用意があると言った？',
          '人の遺伝子編集の科学・医療・倫理の問いを見きわめる、続く話し合いの場を作ること',
          ['世界中のすべての遺伝子編集をすぐ禁じる', '決定をすべて会社にまかせる', '国際会議を開くのをやめる'],
          'アシロマから40年後、アカデミーはふたたび科学者による自治を選んだが、より広い約束をした：受け入れられる使い方の「規範を社会が作るのを助ける」続く国際的な場。批判する人は、専門家だけでなく人々がどれだけそうした規範を形づくるのかを今も問う。']],
      f: { tm: 'Example: "Because they could see a possible danger before anyone else could. Recombinant DNA let them move genes between organisms, and they did not know whether modified bacteria might escape and cause disease. They paused the riskiest experiments, met at Asilomar and agreed to match containment to risk, which the NIH then turned into guidelines. It worked as safety self-governance, but the public was barely involved and wider ethical questions were left out."',
        tmj: '例：「ほかのだれより先に、ありうる危険が見えたから。組換え DNA で生き物のあいだに遺伝子を動かせるようになり、変えた細菌がにげて病気を起こすかどうか分からなかった。彼らはいちばん危ない実験を止め、アシロマに集まり、リスクに閉じこめを合わせることで一致し、国立衛生研究所がそれを指針にした。安全の自治としてはうまくいったが、人々はほとんど加わらず、広い倫理の問いは外された。」',
        refs: ['P. Berg and others (1974), Potential Biohazards of Recombinant DNA Molecules, Science 185(4148)', 'S. Jasanoff, J. B. Hurlbut and K. Saha (2015), CRISPR Democracy: Gene Editing and the Need for Inclusive Deliberation, Issues in Science and Technology 32(1)', 'S. Wright (1994), Molecular Politics: Developing American and British Regulatory Policy for Genetic Engineering, 1972–1982, University of Chicago Press'] },
      ...RD(src('P. Berg, D. Baltimore, S. Brenner, R. Roblin and M. Singer, "Summary Statement of the Asilomar Conference on Recombinant DNA Molecules", Proceedings of the National Academy of Sciences 72(6) (1975) (scan at the US National Library of Medicine)', 'P・バーグ、D・ボルティモア、S・ブレナー、R・ロブリン、M・シンガー「組換え DNA 分子についてのアシロマ会議のまとめの声明」（米国科学アカデミー紀要72(6)、1975年。米国国立医学図書館の写し）', 'https://collections.nlm.nih.gov/catalog/nlm:nlmuid-101584644X284-doc', 30,
          'What question did the meeting have to answer about the 1974 pause? List the four levels of physical containment. What are "biological barriers"? Which experiments were deferred, and who is to review the rules later?',
          '会議は1974年の休止について何に答えねばならなかった？ 物の閉じこめの四つの段階をあげる。「生物の壁」とは？ どの実験が先のばしにされ、あとでだれが決まりを見直す？'),
        src('The Royal Society, "International Gene Editing Summit" (news, 3 December 2015)', '英国王立協会「国際遺伝子編集サミット」（2015年12月3日のニュース）', 'https://royalsociety.org/news/2015/12/international-gene-editing-summit', 3,
          'What did the academies’ presidents promise? In what ways is this like Asilomar, and in what ways is it different?',
          '会長たちは何を約束した？ どんな点でアシロマに似ていて、どんな点でちがう？'),
        src(LLR + ', Chapter 27 "More or less precaution?" by D. Gee, sections 27.8 "Public participation in hazard and options analysis" and 27.9 "Conclusion" (pp. 659–662)', LLJ + '第27章「予防は多く？少なく？」（D・ギー）の27.8節「危険と選択肢の分析への人々の参加」と27.9節「結論」（659〜662ページ）', LLE, 17,
          'Why does the chapter argue that the public should take part in analysing hazards and options? Which stages of a decision should be open to them? Apply this to the Asilomar meeting.',
          '章はなぜ、人々が危険と選択肢の分析に加わるべきだと論じる？ 決定のどの段階を開くべき？ これをアシロマの会議にあてはめる。'),
        tb('cb', '10.1', 'Cloning and Genetic Engineering', '10-1-cloning-and-genetic-engineering', 18,
          'How is recombinant DNA made, step by step? Give two uses of genetic engineering and one risk that worried scientists in the 1970s.',
          '組換え DNA は一歩ずつどう作る？ 遺伝子工学の使い道を二つと、1970年代に科学者が心配したリスクを一つあげる。'),
        qp('cb', 10, 'ct', 'Answer two questions, then say which experiment today you would "defer", and why.', '問いを二つ答え、今の実験で自分なら何を「先のばし」にするか、理由とともに言う。')),
      px: [['What did scientists ask in 1974 about recombinant DNA?', 'To pause certain experiments until the risks were understood.', 'A voluntary pause.'],
        ['What rule came out of Asilomar?', 'Riskier experiments need stronger containment; the most dangerous were deferred.', 'Match the risk.'],
        ['Give a common criticism of Asilomar.', 'The public was barely involved and big social questions were left out.', 'Who was in the room?'],
        ['What is recombinant DNA?', 'DNA joined from different sources, for example a gene from one organism inserted into a bacterium.', 'Cut and paste.'],
        ['What happened in 1976?', 'The NIH turned Asilomar’s ideas into official guidelines and the pause ended.', 'Guidelines.'],
        ['Write a short paragraph: should scientists govern a risky new technology by themselves? Give one argument for and one against.', 'Example: "For: they understand the risks first and can act fast. Against: those affected by the technology, not only experts, should help decide what risks and uses are acceptable."', 'Speed vs voice.']],
      pxj: [['1974年、科学者は組換え DNA について何を求めた？', 'リスクが分かるまで、ある種の実験を止めること。', '自分で決めた休止。'],
        ['アシロマからどんな決まりが出た？', '危ない実験ほど強い閉じこめが必要。いちばん危ないものは先のばし。', 'リスクに合わせる。'],
        ['アシロマへのよくある批判をあげる。', '人々がほとんど加わらず、大きな社会の問いが外された。', 'その部屋にだれがいた？'],
        ['組換え DNA とは？', 'ちがう出どころからつないだ DNA。たとえば、ある生き物の遺伝子を細菌に入れたもの。', '切って貼る。'],
        ['1976年に何が起きた？', '国立衛生研究所がアシロマの考えを正式な指針にし、休止が終わった。', '指針。'],
        ['短い段落で書く：科学者は、危ない新しい技術を自分たちだけで治めるべき？ 賛成と反対の理由を一つずつ。', '例：「賛成：彼らは最初にリスクを分かり、すばやく動ける。反対：専門家だけでなく、技術に影響される人も、どのリスクと使い方が受け入れられるかを決めるのを手伝うべき。」', '速さと声。']]
    },
    las260u11: {
      w: ['In The Shock of the Old (2006), the historian David Edgerton argues that histories of "innovation" mislead us: what shapes most lives is technology in use, much of it old, such as bicycles, corrugated iron, condoms and diesel engines. Asking what people actually use gives a different history from asking what was invented when.',
        'When COVID-19 brought millions of jobless claims in April 2020, New Jersey’s unemployment system, written in COBOL decades earlier, struggled to cope, and the governor publicly asked for volunteers who knew the old language. The crisis showed how much depends on old code and on the few people who can still maintain it.',
        null,
        'The first B-52 prototype flew in 1952, and the US Air Force plans to keep the bomber flying into the 2050s, a century of service, by replacing engines and electronics rather than the airframe. It is an example of a technology kept alive by continuous maintenance and upgrading.',
        'Asking "what is new?" points attention at inventors and products. Asking "what do we depend on, and who keeps it working?" brings into view water pipes, power lines, old software, repair workers and the budgets that are often cut first, which is where failures and inequalities usually come from.'],
      wj: ['『古いものの衝撃』（2006年）で、歴史家デイヴィッド・エジャートンは、「イノベーション」の歴史は人をまどわすと論じる。多くの暮らしを形づくるのは使われている技術で、その多くは古い：自転車・なみ板・コンドーム・ディーゼルエンジン。人が実際に何を使うかを問うと、何がいつ発明されたかを問うのとはちがう歴史になる。',
        '2020年4月、新型コロナで何百万もの失業の申請が来ると、何十年も前に COBOL で書かれたニュージャージー州の失業の仕組みは追いつけず、知事はこの古い言語を知るボランティアを公に求めた。この危機は、どれほど多くが古いプログラムと、それをまだ保守できるわずかな人にかかっているかを示した。',
        null,
        'B-52 の最初の試作機は1952年に飛び、米空軍は、機体でなくエンジンと電子機器を取りかえながら、2050年代まで、つまり100年使うつもり。続けて保守し、改良することで生かされる技術の例。',
        '「何が新しい？」と問うと、発明家と製品に目が向く。「私たちは何にたよっていて、だれがそれを動かしつづけている？」と問うと、水道管・電線・古いソフト・修理の働き手、そして最初に削られがちな予算が見えてくる。故障と不平等は、たいていそこから来る。'],
      r: {
        2: ['Suppose a city council must choose between two projects with the same budget: a new "smart city" app that shows real-time bus locations, or replacing water pipes that are 80 years old and leak 20 percent of the water. Using the idea of maintenance from this lecture, what should the council weigh most?',
          'What residents depend on every day and the cost of failure if existing systems are not kept working',
          ['Which project sounds more innovative in the press', 'Which project the newest companies prefer', 'Only which project can be finished fastest'],
          'Maintenance is the work of keeping existing things running. It rarely makes headlines, but failures of old pipes, power lines or software can harm everyone, often the poorest first. The lecture asks decision-makers to value upkeep as seriously as novelty.']
      },
      rj: {
        2: ['市議会が、同じ予算で二つの計画から選ばなければならないとする：バスの今の位置を示す新しい「スマートシティ」のアプリか、80年たって水の20％がもれる水道管の取りかえか。この講のメンテナンスの考えを使うと、議会は何をいちばん重く見るべき？',
          '住民が毎日何にたよっているか、そして今ある仕組みを動かしつづけないと、こわれたときに何を失うか',
          ['どちらが新聞でより革新的に聞こえるか', 'どちらを新しい会社が好むか', 'どちらがいちばん早く終わるかだけ'],
          'メンテナンスとは、今あるものを動かしつづける仕事。見出しにはめったにならないが、古い水道管・電線・ソフトの故障はみなを害し、しばしば最も貧しい人を先に害する。講は、決める人に、新しさと同じくらい真剣に保守を重んじるよう求める。']
      },
      x: [['In E. M. Forster’s story "The Machine Stops" (1909), what does the Committee of the Mending Apparatus finally confess?',
          'That the Mending Apparatus was itself in need of repair',
          ['That the Machine had been switched off on purpose', 'That a new Machine had already been built', 'That the surface of the Earth was safe again'],
          'In Forster’s world people depend entirely on a global Machine and have forgotten how it works. When faults spread, nobody can fix them, and the body meant to repair the Machine admits it is broken too. The story is an early warning about depending on systems no one understands or maintains.'],
        ['In "Hail the Maintainers" (Aeon, 2016), roughly what share of the technological workforce do Andrew Russell and Lee Vinsel estimate are inventors and innovators?',
          'Perhaps around one percent',
          ['About half', 'About 90 percent', 'Nobody; all work is now automated'],
          'The authors argue that "the central fact of our industrial civilisation is labour", most of it outside innovation: manufacturing, selling, using and, above all, maintaining and repairing existing things. Inventors are a small slice, yet they receive most of the attention.']],
      xj: [['E・M・フォースターの物語「機械が止まる」（1909年）で、修理装置の委員会は最後に何を打ち明ける？',
          '修理装置そのものが修理を必要としていること',
          ['機械はわざと止められたこと', '新しい機械がもう作られていたこと', '地球の地上がまた安全になったこと'],
          'フォースターの世界では、人々は地球全体の「機械」にすっかりたより、そのしくみを忘れている。故障が広がると、だれも直せず、機械を直すはずの組織も、自分がこわれていると認める。この物語は、だれも分からず、保守しない仕組みにたよることへの早い警告。'],
        ['「メンテナンスをする人をたたえよ」（Aeon、2016年）で、アンドリュー・ラッセルとリー・ヴィンセルは、技術の働き手のうち発明家とイノベーターはおよそどれだけだと見積もる？',
          'たぶん1％くらい',
          ['約半分', '約90％', 'いない。すべての仕事はもう自動化された'],
          '著者は、「私たちの産業文明の中心の事実は労働だ」と論じる。その多くはイノベーションの外にある：作る・売る・使う、そして何より今あるものの保守と修理。発明家は小さな一切れなのに、注目のほとんどを受ける。']],
      f: { tm: 'Example: "Not necessarily. COBOL still runs because banks’ systems work, are reliable and are expensive and risky to replace. Like the B-52 or old water pipes, much of what we depend on is old technology kept running by maintenance. The real failure is when no one funds or trains the people who maintain it, as New Jersey found in 2020. A better question than ‘what is new?’ is ‘what do we depend on, and who keeps it working?’"',
        tmj: '例：「そうとはかぎらない。COBOL がまだ動くのは、銀行の仕組みがはたらき、信頼でき、取りかえが高くて危ないから。B-52 や古い水道管のように、私たちがたよるものの多くは、保守で動きつづける古い技術。本当の失敗は、保守する人にだれもお金を出さず、育てないとき。2020年のニュージャージーがそれに気づいた。『何が新しい？』より、『何にたよっていて、だれがそれを動かしつづける？』がよい問い。」',
        refs: ['D. Edgerton (2006), The Shock of the Old: Technology and Global History since 1900, Profile Books', 'S. Jackson (2014), Rethinking Repair, in T. Gillespie, P. Boczkowski and K. Foot (eds.), Media Technologies, MIT Press', 'A. Russell and L. Vinsel (2018), After Innovation, Turn to Maintenance, Technology and Culture 59(1)'] },
      ...RD(src('E. M. Forster, "The Machine Stops" (1909), in The Eternal Moment and Other Stories (1928), Parts II "The Mending Apparatus" and III "The Homeless"', 'E・M・フォースター「機械が止まる」（1909年、『永遠の瞬間とその他の物語』1928年所収）第2部「修理装置」と第3部「家のない者」', GB(72890), 64,
          'In Part II, why is Kuno threatened with Homelessness after finding his own way to the surface? In Part III, how do people react when the Machine starts to fail? Copy the confession of the Committee of the Mending Apparatus. Why can nobody repair the Machine? Which systems in your own life would be hardest to repair if they failed?',
          '第2部で、クーノーが自分の道で地上へ出たあと、なぜ「家なし」にするとおどされる？ 第3部で、機械がこわれはじめると、人々はどう反応する？ 修理装置の委員会の告白を書きうつす。なぜだれも機械を直せない？ 自分の暮らしで、こわれたらいちばん直しにくい仕組みはどれ？'),
        src('Andrew Russell and Lee Vinsel, "Hail the Maintainers", Aeon (7 April 2016)', 'アンドリュー・ラッセルとリー・ヴィンセル「メンテナンスをする人をたたえよ」（Aeon、2016年4月7日）', 'https://aeon.co/essays/innovation-is-overvalued-maintenance-often-matters-more', 24,
          'What do the authors mean by "innovation-speak"? Give their three reasons for shifting attention from innovation to maintenance. What share of workers do they think are innovators?',
          '著者の言う「イノベーション語り」とは？ イノベーションから保守へ目を移す三つの理由をあげる。働き手のどれだけがイノベーターだと考える？'),
        tb('cs', '9.2', 'Software Engineering Process, the parts "Deployment Framework Activity", "Crosscutting/Umbrella Activities" and "Delivering Viable Systems"', '9-2-software-engineering-process', 19,
          'What happens to software after it is deployed? Which activities in these parts are maintenance? Why might old systems in banks or governments be kept rather than replaced?',
          'ソフトは公開されたあとどうなる？ この部分のどの活動が保守？ 銀行や政府の古い仕組みが、取りかえられずに残されるのはなぜ？')),
      px: [['What is Edgerton’s main argument?', 'Technology in use, often old, matters more than the newest inventions.', 'Use, not invention.'],
        ['Why did New Jersey ask for COBOL volunteers in 2020?', 'Its old unemployment system was overloaded and needed people who could maintain it.', 'Old code, new crisis.'],
        ['What does maintenance mean in this lecture?', 'The work of keeping existing things running.', 'Upkeep.'],
        ['When did the B-52 first fly?', 'In 1952.', 'A century of service.'],
        ['What better question does the lecture suggest than "what is new"?', 'What do we depend on, and who keeps it working?', 'Depend and keep.'],
        ['Write a short paragraph: name one old technology your daily life depends on and who maintains it.', 'Example: "My train line uses signals from the 1970s; a small team of technicians at night keeps them working, and their budget is rarely in the news."', 'Who works at night?']],
      pxj: [['エジャートンのおもな主張は？', '使われている技術（多くは古い）は、いちばん新しい発明より大事。', '発明でなく使用。'],
        ['2020年、ニュージャージーはなぜ COBOL のボランティアを求めた？', '古い失業の仕組みが申請であふれ、保守できる人が必要だったから。', '古いコード、新しい危機。'],
        ['この講でメンテナンスとは？', '今あるものを動かしつづける仕事。', '保守。'],
        ['B-52 が最初に飛んだのはいつ？', '1952年。', '100年使う。'],
        ['「何が新しい？」よりよい問いとして講は何を示す？', '私たちは何にたよっていて、だれがそれを動かしつづけている？', 'たよる・保つ。'],
        ['短い段落で書く：日々の暮らしがたよる古い技術を一つあげ、だれが保守しているか書く。', '例：「私の電車の線は1970年代の信号を使う。夜に少人数の技術者が動かしつづけているが、その予算はめったにニュースにならない。」', 'だれが夜に働く？']]
    },
    las260u12: {
      w: ['In the 1890s, Tokyo’s electric company imported generators from the German firm that became AEG, which ran at 50 hertz, while Osaka’s companies bought American generators from the forerunner of General Electric, which ran at 60 hertz. As the two systems grew, each region kept its own frequency.',
        'After the March 2011 earthquake and tsunami knocked out much of eastern Japan’s generating capacity, the west had spare power, but only three frequency converter stations with a combined capacity of about 1 gigawatt could move it east. Tokyo faced rolling blackouts, and the government later funded major expansions of converter capacity.',
        null,
        'Japan’s utilities chose generators on cost and convenience, without imagining a national grid. Unifying the frequency was discussed in 1939 and 1945 but rejected as too costly, and choosing which side must change would be "a political nightmare". Standards encode past decisions and power, not only engineering.',
        'Directive (EU) 2022/2380 required USB-C as the common charging port for phones, tablets, cameras and similar devices sold in the EU from 28 December 2024, and for laptops from 28 April 2026. The Commission expects it to cut electronic waste and save consumers at least €250 million a year on unnecessary chargers.'],
      wj: ['1890年代、東京の電気の会社は、のちの AEG となるドイツの会社から、50ヘルツで動く発電機を輸入した。大阪の会社は、ゼネラル・エレクトリックの前身からアメリカの60ヘルツの発電機を買った。二つの仕組みが育つと、それぞれの地域が自分の周波数を保った。',
        '2011年3月の地震と津波で東日本の発電の力の多くが失われると、西には余った電気があったが、東へ送れるのは、合わせて約100万キロワットの三つの周波数変換所だけだった。東京は計画停電に直面し、政府はのちに変換の力を大きく広げる費用を出した。',
        null,
        '日本の電力会社は、国全体の電線網を考えずに、費用と便利さで発電機を選んだ。周波数をそろえることは1939年と1945年に話し合われたが、高すぎるとして退けられ、どちらが変えるかを決めるのは「政治の悪夢」になるという。標準には、技術だけでなく、過去の決定と力がうめこまれている。',
        'EU の指令2022/2380は、EU で売られる電話・タブレット・カメラなどに2024年12月28日から、ノートパソコンに2026年4月28日から、共通の充電の口として USB-C を求めた。欧州委員会は、これで電子ごみが減り、消費者がいらない充電器に使うお金を毎年少なくとも2億5000万ユーロ節約すると見こむ。'],
      r: {
        2: ['Imagine two neighbouring countries are about to build a shared high-speed rail line, but each already uses a different signalling system. Engineers say both systems work equally well. Following this lecture, what kind of decision is choosing the common signalling standard?',
          'A social and political decision about costs, who must change and who benefits, not only a technical one',
          ['A purely technical decision that engineers can settle by testing alone', 'A decision that does not matter, since both systems work', 'A decision that should be left to whichever company is cheapest this year'],
          'When options are technically similar, the choice of standard decides who pays to switch, whose industry gains, and how future systems connect. Japan’s 50/60 Hz split and the EU’s USB-C rule both show that standards look technical but are settled through negotiation and law.']
      },
      rj: {
        2: ['となり合う二つの国が、共同の高速鉄道を作ろうとしているが、それぞれもうちがう信号の仕組みを使っているとする。技術者は、どちらも同じくらいよく動くと言う。この講に従うと、共通の信号の標準を選ぶのはどんな決定？',
          '技術だけでなく、費用・だれが変えるか・だれが得をするかについての、社会と政治の決定',
          ['試験だけで技術者が決められる、純粋に技術の決定', 'どちらも動くので、どうでもよい決定', '今年いちばん安い会社にまかせればよい決定'],
          '選択肢が技術的に似ているとき、標準の選びは、だれが切りかえの費用を払い、だれの産業が得をし、将来の仕組みがどうつながるかを決める。日本の50/60ヘルツの分かれと EU の USB-C の決まりは、どちらも、標準は技術に見えても、話し合いと法律で決まることを示す。']
      },
      x: [['According to The Japan Times (2011), where is the border between Japan’s 50 Hz and 60 Hz areas?',
          'Along the Fuji River in Shizuoka Prefecture and the southern border of Niigata Prefecture',
          ['Along the Tone River in Tokyo', 'At the Kanmon Strait between Honshu and Kyushu', 'There is no fixed border'],
          'East of the Fujikawa and the Niigata line the grid runs at 50 Hz, west of it at 60 Hz. Most appliances now work on either frequency, but the grids themselves can exchange power only through converter stations near this border.'],
        ['According to the European Commission, how much electronic waste is the unbundling of chargers from new devices expected to save each year?',
          'About 980 tonnes',
          ['About 1 tonne', 'About 1 million tonnes', 'It is expected to increase waste'],
          'Because a common USB-C port lets consumers reuse chargers, new devices can be sold without one. The Commission estimates this cuts e-waste by about 980 tonnes a year and saves consumers at least €250 million, an example of a standard chosen for social and environmental reasons.']],
      xj: [['ジャパンタイムズ（2011年）によると、日本の50ヘルツと60ヘルツの地域の境はどこ？',
          '静岡県の富士川と新潟県の南の県境にそって',
          ['東京の利根川にそって', '本州と九州のあいだの関門海峡', '決まった境はない'],
          '富士川と新潟の線の東は50ヘルツ、西は60ヘルツで動く。今はほとんどの電気製品がどちらの周波数でも動くが、電線網そのものは、この境の近くの変換所を通してしか電気をやりとりできない。'],
        ['欧州委員会によると、新しい機器から充電器を切りはなして売ることで、毎年どれだけの電子ごみが減ると見こまれる？',
          '約980トン',
          ['約1トン', '約100万トン', 'ごみはふえると見こまれる'],
          '共通の USB-C の口があれば、消費者は充電器を使いまわせるので、新しい機器を充電器なしで売れる。委員会は、これで電子ごみが年に約980トン減り、消費者が少なくとも2億5000万ユーロ節約すると見積もる。社会と環境の理由で選ばれた標準の例。']],
      f: { tm: 'Example: "Because of choices made in the 1890s. Tokyo imported German 50 Hz generators and Osaka American 60 Hz ones, and each grid grew around its own standard. Unifying was always judged too costly, and deciding which half should change was politically impossible. In 2011 that old choice mattered: only about 1 GW could cross the border while the east faced blackouts. Standards look technical, but they lock in history and politics."',
        tmj: '例：「1890年代の選びのため。東京はドイツの50ヘルツの発電機を、大阪はアメリカの60ヘルツのものを輸入し、それぞれの電線網が自分の標準のまわりで育った。そろえることはいつも高すぎるとされ、どちらの半分を変えるか決めるのは政治的にできなかった。2011年、その古い選びが効いた：東が停電に直面するあいだ、境をこえられたのは約100万キロワットだけだった。標準は技術に見えるが、歴史と政治をしばりこむ。」',
        refs: ['T. Hughes (1983), Networks of Power: Electrification in Western Society, 1880–1930, Johns Hopkins University Press', 'L. Busch (2011), Standards: Recipes for Reality, MIT Press', 'J. Yates and C. Murphy (2019), Engineering Rules: Global Standard Setting since 1880, Johns Hopkins University Press'] },
      ...RD(src('Alice Gordenker, "Japan’s incompatible power grids", The Japan Times (19 July 2011)', 'アリス・ゴーデンカー「日本の互換性のない電線網」（ジャパンタイムズ、2011年7月19日）', 'https://www.japantimes.co.jp/news/2011/07/19/reference/japans-incompatible-power-grids/', 10,
          'Why does Japan have two frequencies? Where is the border? Why has unification always been rejected? How much power could the converters move in 2011?',
          '日本にはなぜ二つの周波数がある？ 境はどこ？ そろえることはなぜいつも退けられた？ 2011年に変換所はどれだけの電気を動かせた？'),
        src('Peter Fairley, "Why Japan’s Fragmented Grid Can’t Cope", IEEE Spectrum (6 April 2011)', 'ピーター・フェアリー「なぜ日本のばらばらの電線網は対応できないか」（IEEE Spectrum、2011年4月6日）', 'https://spectrum.ieee.org/why-japans-fragmented-grid-cant-cope', 16,
          'What shortfall did TEPCO expect in summer 2011? What technical options for more conversion does the article describe, and why would they take time?',
          '東京電力は2011年の夏にどれだけの不足を見こんだ？ 記事は、変換をふやすどんな技術の選択肢をえがき、なぜ時間がかかる？'),
        src('European Commission, "One common charging solution for all" (Single Market and Economy page on the common charger)', '欧州委員会「すべてに一つの共通の充電」（単一市場と経済の共通充電器のページ）', 'https://single-market-economy.ec.europa.eu/sectors/electrical-and-electronic-engineering-industries-eei/radio-equipment-directive-red/one-common-charging-solution-all_en', 8,
          'Which devices must use USB-C, and from when? What are the expected benefits for consumers and the environment? Who decided, and how?',
          'どの機器がいつから USB-C を使わなければならない？ 消費者と環境への見こまれる得は？ だれがどうやって決めた？'),
        tb('cp', '20.5', 'Alternating Current versus Direct Current', '20-5-alternating-current-versus-direct-current', 16,
          'What is the frequency of an AC supply, and what values are used in North America and Europe? Why did AC win over DC for power grids?',
          '交流の電気の周波数とは何で、北アメリカとヨーロッパではどんな値が使われる？ 電線網で、交流はなぜ直流に勝った？'),
        tb('up', '15.1', 'AC Sources', '15-1-ac-sources', 6,
          'Write the equation for an AC voltage. What changes if the frequency is 50 Hz instead of 60 Hz?',
          '交流の電圧の式を書く。周波数が60ヘルツでなく50ヘルツだと何が変わる？'),
        qp('cp', 20, 'cq', 'Answer two conceptual questions about current and AC power, then say in one sentence why plugs and voltages differ between countries.', '電流と交流の電気について考える問いを二つ答え、国によってプラグと電圧がちがう理由を一文で書く。'),
        qp('up', 15, 'cq', 'Answer two conceptual questions, then explain in two sentences why two grids at different frequencies cannot simply be joined.', '考える問いを二つ答え、ちがう周波数の二つの電線網をただつなげないのはなぜかを二文で説明する。')),
      px: [['Why does Japan have two electricity frequencies?', 'In the 1890s Tokyo bought German 50 Hz generators and Osaka American 60 Hz ones.', 'Two imports.'],
        ['Why did the split matter in 2011?', 'Only about 1 GW could move from west to east through converters during the shortage.', 'Converters.'],
        ['What does the lecture say about standards?', 'They look technical, but choosing them is a social and political act.', 'Who changes?'],
        ['What frequencies did Tokyo and Osaka use?', 'Tokyo 50 Hz, Osaka 60 Hz.', 'East 50, west 60.'],
        ['What did the EU decide in 2022?', 'USB-C as the common charging port for new phones and similar devices.', 'One port.'],
        ['Write a short paragraph: describe a standard that was changed by law and say who paid the cost.', 'Example: "The EU’s USB-C rule made phone makers redesign ports; companies paid the redesign, while consumers and the environment gained from fewer chargers."', 'Cost and gain.']],
      pxj: [['日本にはなぜ二つの電気の周波数がある？', '1890年代に東京がドイツの50ヘルツの発電機を、大阪がアメリカの60ヘルツのものを買ったから。', '二つの輸入。'],
        ['2011年、分かれていることがなぜ問題になった？', '不足のあいだ、変換所を通して西から東へ動かせたのが約100万キロワットだけだったから。', '変換所。'],
        ['講は標準について何と言う？', '技術に見えるが、選ぶことは社会と政治の行い。', 'だれが変える？'],
        ['東京と大阪はどの周波数を使った？', '東京は50ヘルツ、大阪は60ヘルツ。', '東50、西60。'],
        ['EU は2022年に何を決めた？', '新しい電話などの共通の充電の口として USB-C。', '一つの口。'],
        ['短い段落で書く：法律で変えられた標準をえがき、だれが費用を払ったか書く。', '例：「EU の USB-C の決まりで、電話の会社は口を作りなおした。作りなおしの費用は会社が払い、消費者と環境は充電器が減って得をした。」', '費用と得。']]
    },
    las260u13: {
      w: ['Chisso’s Minamata factory used a mercury compound as a catalyst to make acetaldehyde. A by-product, methylmercury, went out with the waste water into Minamata Bay, built up in fish and shellfish, and reached the people and cats who ate them every day. In 1968 the government finally announced that this was the cause, both at Minamata and on the Agano River in Niigata.',
        null,
        null,
        'On 7 October 1959 Hajime Hosokawa, director of the Chisso factory hospital, gave cat number 400 waste water from acetaldehyde production every day for 78 days, and it developed the disease. When he reported this, the company kept it secret and stopped his experiments. The result became public only years later, and in 1970 Hosokawa testified about it from his hospital bed.',
        'In 1965 patients with the same disease were found along the Agano River in Niigata Prefecture, downstream of a Showa Denko factory that also made acetaldehyde. A second outbreak, nine years after the first was reported, shows the cost of not acting on what was already known.'],
      wj: ['チッソの水俣工場は、アセトアルデヒドをつくるのに水銀の化合物を触媒として使った。副産物のメチル水銀は排水といっしょに水俣湾へ出て、魚や貝にたまり、それを毎日食べた人やネコにとどいた。1968年、政府はやっと、水俣でも新潟の阿賀野川でも、これが原因だと発表した。',
        null,
        null,
        '1959年10月7日、チッソの工場の病院の院長、細川一は、ネコの400号にアセトアルデヒドをつくるときの排水を78日間毎日あたえ、ネコは発病した。報告すると、会社はこれを秘密にし、実験を止めさせた。結果が公になったのは何年もあと。1970年、細川は病院のベッドからこのことを証言した。',
        '1965年、新潟県の阿賀野川ぞいで同じ病気の患者が見つかった。上流には、同じくアセトアルデヒドをつくる昭和電工の工場があった。最初の報告から9年後の2度目の発生は、すでにわかっていたことに手を打たない代償を示す。'],
      r: {
        1: ['Imagine that a company says a link between its product and an illness "is not fully proven" and asks regulators to wait for more studies, while people keep using the product. Which pattern from the Minamata story does this follow?',
          'Demanding ever more proof to delay action while people stay exposed, as Chisso and the ministries did',
          ['Openly sharing all its own test results with researchers', 'Stopping production at once until the question is settled', 'Paying victims before any court case begins'],
          'In 1957 the Ministry of Health and Welfare said there was "no clear evidence that all fish and all shellfish are poisoned" and did not use the Food Sanitation Act. In 1959 a MITI official argued that no way had been shown for inorganic mercury to become organic mercury. The EEA authors call this "analysis by paralysis" and warn regulators to watch for "manufactured doubt" from those who gain from delay.'],
        2: ['Imagine that fish in a lake near a new factory start dying, and several people who eat fish from the lake every day develop numbness in their hands. Scientists suspect the factory’s waste but have not yet identified the exact chemical. Following Principle 15 of the Rio Declaration, what should the authorities do?',
          'Take cost-effective steps now, such as warning residents and limiting the discharge or the fishing, while research continues',
          ['Wait until the exact chemical and how it acts in the body are proven', 'Close every factory in the country at once', 'Let the factory decide, since it knows its own processes best'],
          'Principle 15 says that where there are threats of serious or irreversible damage, "lack of full scientific certainty shall not be used as a reason for postponing cost-effective measures". At Minamata the route of harm, eating fish from the bay, was known in 1956, but the chemical was named only in 1959 and the government accepted the cause only in 1968. The EEA authors conclude that action should not wait until the agent or the biological mechanism is identified.']
      },
      rj: {
        1: ['ある会社が、自社の製品とある病気の関係は「完全には証明されていない」と言い、人々が製品を使いつづけるあいだ、規制する役所にもっと研究を待つようたのむとする。これは水俣の話のどのパターンにしたがっている？',
          '人々がさらされつづけるあいだ、もっともっと証拠を求めて行動を遅らせる。チッソと国の役所がしたように',
          ['自分の試験の結果をすべて研究者に公開する', '問題が決着するまで、すぐに生産を止める', '裁判の前に被害者にはらう'],
          '1957年、厚生省は「すべての魚と貝が毒されているという明らかな証拠はない」と言い、食品衛生法を使わなかった。1959年には通産省の役人が、無機水銀が有機水銀に変わる道すじは示されていないと主張した。欧州環境庁の著者たちはこれを「分析のまひ」とよび、遅れで得をする人がつくる「つくられた疑い」に気をつけるよう規制する人に注意する。'],
        2: ['新しい工場の近くの湖で魚が死にはじめ、その湖の魚を毎日食べる何人かが手のしびれをうったえたとする。科学者は工場の排水をうたがうが、どの化学物質かはまだわかっていない。リオ宣言の第15原則にしたがうと、役所は何をするべき？',
          '研究をつづけながら、住民への警告や、排水や漁を限るなど、費用に見合う手を今うつ',
          ['どの化学物質で、体の中でどうはたらくかが証明されるまで待つ', '国じゅうの工場をすぐにすべて閉める', '工場は自分の作り方をいちばん知っているので、工場に決めさせる'],
          '第15原則は、重大な、またはもとにもどせない害のおそれがあるとき「科学的に完全に確かでないことを、費用に見合う対策を先のばしする理由にしてはならない」と言う。水俣では、害の道すじ（湾の魚を食べること）は1956年にわかっていたが、化学物質の名がわかったのは1959年、政府が原因を認めたのは1968年だった。欧州環境庁の著者たちは、原因物質や体のしくみがわかるまで行動を待つべきではないとまとめる。']
      },
      x: [['According to the EEA chapter, what reason did the Ministry of Health and Welfare give in 1957 for not applying the Food Sanitation Act to fish from Minamata Bay?',
          'There was no clear evidence that all fish and all shellfish in the area were poisoned',
          ['The fish had been tested and found safe', 'The Act applied only to imported food', 'The fishermen had asked for no ban'],
          'The reply admitted the fish might cause the disease, yet said the Act could not cover "all the fish and shellfish" in the area. As a result, residents kept eating contaminated fish without effective information, and poor fishing families could not stop fishing because it was their only living.'],
        ['In Hajime Hosokawa’s 1959 experiment, what was cat number 400 given, and for how long?',
          'Waste water from acetaldehyde production, every day for 78 days',
          ['Fish from the open ocean for a year', 'Vinyl chloride powder for one week', 'Rain water from the factory roof for 400 days'],
          'The experiment showed that the factory’s acetaldehyde waste itself contained the poison. The company kept the result secret and stopped further studies, so the university researchers who were searching for the source never learned of it.']],
      xj: [['欧州環境庁の章によると、1957年に厚生省が水俣湾の魚に食品衛生法を使わなかった理由は？',
          'その地域のすべての魚と貝が毒されているという明らかな証拠はなかったから',
          ['魚を調べたら安全だとわかったから', 'その法律は輸入の食べ物だけに使うものだったから', '漁師が禁止しないでとたのんだから'],
          '答えは、魚が病気を起こすかもしれないと認めながら、その地域の「すべての魚と貝」には法律を使えないとした。その結果、住民は役に立つ知らせのないまま毒された魚を食べつづけ、まずしい漁師の家は、ほかに暮らしの道がないので漁をやめられなかった。'],
        ['1959年の細川一の実験で、ネコの400号には何を、どれだけの期間あたえた？',
          'アセトアルデヒドをつくるときの排水を、78日間毎日',
          ['外海の魚を1年間', '塩化ビニルの粉を1週間', '工場の屋根の雨水を400日間'],
          'この実験は、工場のアセトアルデヒドの排水そのものに毒があることを示した。会社は結果を秘密にし、その先の研究を止めさせたので、原因をさがしていた大学の研究者はそれを知ることがなかった。']],
      f: { tm: 'Example: "Microplastics in drinking water. Some companies and officials say harm to people is not proven yet. Precaution would mean taking cost-effective steps now, such as better filters, fewer single-use plastics and long-term monitoring of people’s health, while research continues. At Minamata, waiting for complete proof meant many more years of poisoning."',
        tmj: '例：「飲み水の中のマイクロプラスチック。会社や役人の中には、人への害はまだ証明されていないと言う人がいる。予防とは、研究をつづけながら、よいフィルター、使いすてのプラスチックをへらすこと、人の健康の長い見守りなど、費用に見合う手を今うつこと。水俣では、完全な証拠を待ったことで、何年も多く毒にさらされた。」',
        refs: ['M. Harada (1995), Minamata disease: methylmercury poisoning in Japan caused by environmental pollution, Critical Reviews in Toxicology 25(1)', 'T. S. George (2001), Minamata: Pollution and the Struggle for Democracy in Postwar Japan, Harvard University Asia Center', 'W. E. Smith and A. M. Smith (1975), Minamata, Holt, Rinehart and Winston'] },
      ...RD(src(LLR + ', Chapter 5 "Minamata disease: a challenge for democracy and justice" by T. Yorifuji, T. Tsuda and M. Harada, the summary and sections 5.1–5.2 and 5.5 (pp. 92–104 and 111–114)', LLJ + '第5章「水俣病：民主主義と正義への問い」（T・頼藤、T・津田、M・原田）の要約と5.1〜5.2節・5.5節（92〜104ページと111〜114ページ）', LLA, 79,
          'Make a timeline from 1956 to 1968. Copy the 1957 reply of the Ministry of Health and Welfare. What arguments did the factory and MITI use to delay? Which lessons in section 5.5 apply to a risk today?',
          '1956年から1968年までの年表をつくる。1957年の厚生省の答えを書きうつす。工場と通産省は、遅らせるためにどんな論を使った？ 5.5節の教訓のうち、今の危険にあてはまるものはどれ？'),
        src('Ministry of the Environment, Japan, "Minamata Disease: The History and Measures" (2002), the summary and chapters 1–6', '環境省「水俣病：その歴史と対策」（2002年、英語版）の要約と1〜6章', 'https://www.env.go.jp/en/chemi/hs/minamata2002/', 33,
          'How does the government’s own account describe the cause and the 1968 opinion? How many patients were certified by 2001? Compare its tone with the EEA chapter: what does each stress or leave out?',
          '政府自身の説明は、原因と1968年の見解をどうえがく？ 2001年までに何人が認定された？ 欧州環境庁の章とくらべ、それぞれが何を強め、何を書かない？'),
        src('United Nations, Rio Declaration on Environment and Development (1992)', '国連「環境と開発に関するリオ宣言」（1992年）', 'https://www.cbd.int/doc/ref/rio-declaration.shtml', 10,
          'Copy Principle 15 word for word. Which other principles (for example 10, 16 and 17) would have changed what happened at Minamata?',
          '第15原則をそのまま書きうつす。ほかのどの原則（たとえば10・16・17）があれば、水俣で起きたことは変わった？'),
        tb('be', '4.3', 'Government and the Private Sector', '4-3-government-and-the-private-sector', 28,
          'What should government regulate, and what should it leave to companies? Which of the section’s arguments did Chisso and MITI rely on, and which would have protected the fishing families?',
          '政府は何を規制し、何を会社にまかせるべき？ この節の論のうち、チッソと通産省がたよったのはどれで、漁師の家を守れたのはどれ？'),
        qp('be', 4, 'aq', 'Answer three assessment questions, then write two sentences on who should carry the burden of proof when a factory’s waste is suspected of harm.', '評価の問いを三つ答え、工場の排水に害のうたがいがあるとき、だれが証明の重みを負うべきかを二文で書く。')),
      px: [['What caused Minamata disease?', 'Methylmercury from Chisso’s acetaldehyde process, eaten through fish and shellfish.', 'Catalyst by-product.'],
        ['When did the government accept the cause?', 'In 1968.', 'Twelve years later.'],
        ['What does Rio Principle 15 say?', 'Lack of full scientific certainty must not delay cost-effective measures against serious or irreversible damage.', 'Not a reason to wait.'],
        ['What did cat number 400 show?', 'The factory’s acetaldehyde waste water caused the disease; the company kept it secret.', 'Hosokawa, 1959.'],
        ['Where was the second outbreak in 1965?', 'Along the Agano River in Niigata, below a Showa Denko factory.', 'Niigata.'],
        ['Write a short paragraph: name one risk today where someone says "it is not proven yet", and say what precaution would mean there.', 'Example: "Microplastics: harm is not proven, but filters, less single-use plastic and health monitoring are cheap steps we can take now."', 'Cost-effective, now.']],
      pxj: [['水俣病の原因は？', 'チッソのアセトアルデヒドの工程から出たメチル水銀を、魚や貝を通して食べたこと。', '触媒の副産物。'],
        ['政府が原因を認めたのはいつ？', '1968年。', '12年後。'],
        ['リオ宣言の第15原則は何と言う？', '重大な、またはもとにもどせない害に対し、科学的に完全に確かでないことで、費用に見合う対策を遅らせてはならない。', '待つ理由にしない。'],
        ['ネコの400号は何を示した？', '工場のアセトアルデヒドの排水が病気を起こすこと。会社は秘密にした。', '細川、1959年。'],
        ['1965年の2度目の発生はどこ？', '新潟の阿賀野川ぞい、昭和電工の工場の下流。', '新潟。'],
        ['短い段落で書く：「まだ証明されていない」と言われる今の危険を一つあげ、そこで予防とは何を意味するか書く。', '例：「マイクロプラスチック：害は証明されていないが、フィルター、使いすてのプラスチックをへらすこと、健康の見守りは、今できる安い手だ。」', '費用に見合う、今。']]
    },
    las260u14: {
      w: [null,
        'The method was developed by the Danish Board of Technology, set up by the Danish Parliament, and the first conference, on gene technology in industry and agriculture, was held in 1987. The Board invites a random sample of about 2,000 citizens, chooses around 14 from the 120 to 150 who apply, mixing ages, jobs and regions, and the panel prepares its questions on preparatory weekends before a four-day public conference with experts. On the last morning the panel reads its final document to the experts, the audience and the press.',
        'The course has shown that technology is shaped by people’s choices, interests and institutions, so it can also be shaped on purpose. The EEA’s concluding chapter adds that, since 2001, there is growing evidence that precautionary measures do not stifle innovation but can encourage it, and that involving a wider range of people improves public trust. Asking who gains, who risks and what can be reversed is easiest early, before a technology is locked in.',
        'From 1972 to 1995 the Office of Technology Assessment advised the US Congress and released over 750 studies on topics from health and the environment to national security. In 1995 it was closed in budget cuts under House Speaker Newt Gingrich. Since then many scholars and politicians have called for it to be re-funded or replaced.',
        null],
      wj: [null,
        'この方法は、デンマーク議会がつくったデンマーク技術委員会が開発し、最初の会議は1987年に「産業と農業の遺伝子技術」について開かれた。委員会は、無作為にえらんだ約2000人の市民に案内を送り、応募した120〜150人から、年れい・仕事・地域をまぜて約14人をえらぶ。市民の会は準備の週末に問いを用意し、そのあと専門家との4日間の公開の会議を開く。最終日の朝、市民の会は最終の文書を専門家・聴衆・記者に読みあげる。',
        'この科目は、技術が人々の選び・利害・制度によって形づくられることを示してきた。だから、意図して形づくることもできる。欧州環境庁のまとめの章は、2001年からの証拠がふえ、予防の対策はイノベーションをつぶさず、むしろうながすこと、そしてより広い人々を加えると社会の信頼が高まることを加える。だれが得をし、だれが危険を負い、何がもとにもどせるかを問うのは、技術がかたまる前の早いうちがいちばんやさしい。',
        '1972年から1995年まで、技術評価局は米国議会に助言し、健康や環境から国の安全まで、750をこえる研究を出した。1995年、下院議長ニュート・ギングリッチのもとでの予算削減で閉じられた。その後、多くの学者や政治家が、予算をもどすか、代わりのものをつくるようよびかけている。',
        null],
      r: {
        0: ['Suppose your country’s parliament must decide whether to allow self-driving buses on public roads next year, and it asks an office of technology assessment for help. What would that office most likely do?',
          'Study the likely effects on safety, jobs, costs and the environment, and set out the options with their pros and cons before the decision',
          ['Choose the cheapest bus company for the parliament', 'Build and test its own buses for sale', 'Wait until accidents happen and then report them'],
          'Technology assessment means studying the likely effects of a technology before it spreads, so that lawmakers can compare options. The US Office of Technology Assessment did this for Congress in over 750 studies. Doing it early matters because of the Collingridge dilemma: once a technology is in wide use, it is much harder to change.'],
        4: ['Suppose your city holds a consensus conference on face-recognition cameras. After months of study, the citizens’ panel recommends a ban near schools, but the city council installs the cameras anyway. Which limit of the method does this show?',
          'The panel’s report is advice, not law, so the bodies that hold power can ignore it',
          ['Ordinary citizens cannot understand technology', 'Experts were not allowed to speak to the panel', 'Consensus conferences always produce perfect answers'],
          'A consensus conference informs a decision but does not make it: parliaments, councils, companies and governments may ignore the panel. The process also takes time, and a small panel may not represent everyone. For this reason, Participedia says a conference should be judged against goals set in advance, including whether the lay panel actually made a difference to the debate.']
      },
      rj: {
        0: ['あなたの国の議会が、来年から自動運転のバスを公道で走らせてよいか決めなければならず、技術評価の機関に助けを求めたとする。その機関はおそらく何をする？',
          '決める前に、安全・仕事・費用・環境へのありそうな影響を調べ、選択肢をよい点と悪い点とともに示す',
          ['議会のためにいちばん安いバス会社をえらぶ', '自分でバスをつくって試し、売る', '事故が起きるまで待ち、それから報告する'],
          '技術評価とは、技術が広がる前にありそうな影響を調べ、議員が選択肢をくらべられるようにすること。米国の技術評価局は、750をこえる研究で議会のためにこれをした。早くするのが大事なのはコリングリッジのジレンマのため：技術が広く使われると、変えるのはずっとむずかしくなる。'],
        4: ['あなたの市が、顔認証カメラについてコンセンサス会議を開くとする。何か月も学んだあと、市民の会は学校の近くでは禁止するよう勧めたが、市議会はそれでもカメラを置いた。これはこの方法のどの限界を示す？',
          '会の報告は法律ではなく助言なので、力をもつ機関は無視できる',
          ['ふつうの市民は技術を理解できない', '専門家は会と話すことを許されなかった', 'コンセンサス会議はいつも完ぺきな答えを出す'],
          'コンセンサス会議は決定に材料をあたえるが、決定はしない：議会・市議会・会社・政府は会を無視できる。手順には時間がかかり、小さな会はみんなを代表していないかもしれない。そのため、パーティシペディアは、会議を前もって決めた目標とくらべて評価するべきで、そこには市民の会が議論を本当に変えたかどうかもふくむと言う。']
      },
      x: [['According to Participedia, how does the Danish Board of Technology form a citizen panel?',
          'It invites a random sample of about 2,000 people, then picks about 14 of the 120 to 150 who apply, mixing ages, jobs and regions',
          ['Parliament appoints 14 of its own members', 'Companies send their best engineers', 'Anyone who arrives on the first day may join'],
          'Random invitation plus a deliberate mix of backgrounds aims at a panel of ordinary people who are not already experts or interested parties. The applicants must write a letter about themselves and their motives.'],
        ['According to the OTA archive, about how many studies did the Office of Technology Assessment release?',
          'Over 750',
          ['About 15', 'About 75', 'Over 7,500'],
          'Over 23 years the OTA covered the environment, national security, health and social issues. Its closure in 1995 left Congress without its own in-house experts on technical questions, a gap many still want to fill.'],
        ['According to the EEA’s concluding chapter, what does growing evidence since 2001 suggest about precaution and innovation?',
          'Precautionary measures do not stifle innovation but can encourage it, especially with smart regulation or well-designed tax changes',
          ['Precaution always stops innovation', 'Innovation should never be regulated at all', 'The two have no connection'],
          'A common fear is that caution kills new technology. The EEA authors cite studies suggesting that smart regulation or well-designed tax changes can push firms toward cleaner and better innovations.']],
      xj: [['パーティシペディアによると、デンマーク技術委員会は市民の会をどうつくる？',
          '無作為にえらんだ約2000人に案内を送り、応募した120〜150人から、年れい・仕事・地域をまぜて約14人をえらぶ',
          ['議会が自分の議員から14人をえらぶ', '会社がいちばんの技術者を送る', '最初の日に来た人はだれでも加われる'],
          '無作為の案内と、背景をわざとまぜることで、すでに専門家や利害のある人ではない、ふつうの人の会をめざす。応募する人は、自分のことと動機を手紙に書く。'],
        ['技術評価局の資料の保管ページによると、技術評価局が出した研究はおよそいくつ？',
          '750をこえる',
          ['約15', '約75', '7500をこえる'],
          '23年のあいだに、技術評価局は環境・国の安全・健康・社会の問題をあつかった。1995年に閉じられ、議会は技術の問いについて自分の専門家を失った。この穴をうめたい人は今も多い。'],
        ['欧州環境庁のまとめの章によると、2001年からふえた証拠は、予防とイノベーションについて何を示す？',
          '予防の対策はイノベーションをつぶさず、とくに賢い規制やよく考えた税の変更があれば、むしろうながせる',
          ['予防はいつもイノベーションを止める', 'イノベーションはまったく規制するべきでない', '二つは関係がない'],
          'よくある心配は、用心が新しい技術をつぶすというもの。著者たちは、賢い規制やよく考えた税の変更が、会社をよりきれいでよいイノベーションへ向かわせうることを示す研究をあげる。']],
      f: { tm: 'Example: "Delivery drones. Who gains: shops and customers far from stores. Who risks: neighbours, through noise, privacy and falling objects. Default user: a healthy adult with a smartphone and a garden. Reversible: hard once flight routes and businesses exist. Who maintains: the operators and aviation regulators. A citizens’ panel should study this before the routes are fixed."',
        tmj: '例：「配達のドローン。だれが得る：店と、店から遠い客。だれが危険を負う：音・のぞき・物の落下で、近所の人。標準の利用者：スマートフォンと庭のある健康な大人。もどせるか：飛ぶ道と商売ができるとむずかしい。だれが保守する：運ぶ会社と航空の役所。飛ぶ道が決まる前に、市民の会が学ぶべき。」',
        refs: ['D. Collingridge (1980), The Social Control of Technology, Frances Pinter', 'S. Jasanoff (2003), Technologies of Humility: Citizen Participation in Governing Science, Minerva 41(3)', 'S. Joss and J. Durant (eds.) (1995), Public Participation in Science: The Role of Consensus Conferences in Europe, Science Museum'] },
      ...RD(src('Federation of American Scientists, "The OTA Legacy" (archive of the Office of Technology Assessment, 1972–1995)', '米国科学者連盟「技術評価局の遺産」（技術評価局 1972〜1995年の資料の保管ページ）', 'https://ota.fas.org/', 13,
          'What did the OTA do, and for whom? How many studies did it release? Why was it closed, and what arguments are given for bringing it back?',
          '技術評価局は何を、だれのためにした？ 研究をいくつ出した？ なぜ閉じられ、もどすためにどんな論があげられている？'),
        src('Participedia, "Participatory Consensus Conference" (method entry)', 'パーティシペディア「参加型コンセンサス会議」（方法の項目）', 'https://participedia.net/method/157', 9,
          'How is the citizen panel chosen? What happens on each of the four days? How should a conference be evaluated?',
          '市民の会はどうえらばれる？ 4日間の毎日に何が起きる？ 会議はどう評価するべき？'),
        src(LLR + ', Chapter 28 "In conclusion" (pp. 670–680)', LLJ + '第28章「まとめ」（670〜680ページ）', LLE, 59,
          'What has improved since 2001, and what has not? What does the chapter say about precaution and innovation? Choose two of its proposals and say who would have to act on them.',
          '2001年から何がよくなり、何がよくなっていない？ 予防とイノベーションについて章は何と言う？ 提案を二つえらび、だれが行う必要があるか書く。'),
        tb('wh', '15.3', 'Science and Technology for Today’s World', '15-3-science-and-technology-for-todays-world', 30,
          'Which technologies does the section describe as shaping today’s world? For one of them, answer the course’s five questions: who gains, who risks, default user, reversible, who maintains?',
          'この節は、どの技術が今の世界を形づくるとえがく？ そのうち一つについて、この科目の五つの問い（だれが得る・だれが危険・標準の利用者・もどせる・だれが保守）に答える。'),
        qp('wh', 15, 'ar', 'Answer two application questions, then propose one technology your city should send to a citizens’ panel, in two sentences.', '応用の問いを二つ答え、あなたの市が市民の会にかけるべき技術を一つ、二文で提案する。')),
      px: [['What is technology assessment?', 'Studying the likely effects of a technology before it spreads, to inform decisions.', 'Before, not after.'],
        ['Who developed the consensus conference, and when was the first one?', 'The Danish Board of Technology; 1987, on gene technology.', 'Denmark.'],
        ['How many citizens sit on a Danish panel?', 'About 14.', 'A jury-sized group.'],
        ['When did the US Office of Technology Assessment close?', 'In 1995, in budget cuts.', '1972–1995.'],
        ['Name one limit of consensus conferences.', 'Their reports are advice and can be ignored; a small panel may not represent everyone.', 'Advice, not law.'],
        ['Write a short paragraph: answer the five questions for one new technology.', 'Example: "Delivery drones: shops gain, neighbours risk noise and privacy, the default user has a smartphone, routes are hard to undo, and operators maintain them."', 'Five questions.']],
      pxj: [['技術評価とは？', '決めるための材料として、技術が広がる前に、ありそうな影響を調べること。', '後でなく前。'],
        ['コンセンサス会議を開発したのはだれで、最初の会議はいつ？', 'デンマーク技術委員会。1987年、遺伝子技術について。', 'デンマーク。'],
        ['デンマークの市民の会は何人？', '約14人。', '陪審くらいの人数。'],
        ['米国の技術評価局が閉じられたのはいつ？', '1995年、予算削減で。', '1972〜1995年。'],
        ['コンセンサス会議の限界を一つあげる。', '報告は助言で無視されうる。小さな会はみんなを代表しないかもしれない。', '法律でなく助言。'],
        ['短い段落で書く：新しい技術を一つえらび、五つの問いに答える。', '例：「配達のドローン：店が得て、近所の人は音とのぞきの危険を負い、標準の利用者はスマートフォンを持ち、飛ぶ道はもどしにくく、運ぶ会社が保守する。」', '五つの問い。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las260', '2027-04', {
  "las260u11": {
    3: ["Why does the lecture mention that the B-52 bomber is planned to fly into the 2050s?","Things built long ago, software too, must be kept up for decades",["Old airplanes are always safer than new ones of any kind","Military software never needs to be changed once it works","New technology always replaces old technology very fast, usually within a few years"],"The B-52 first flew in 1952 and will fly for about a century; old systems, including their software, stay in use and need care."]
  },
  "las260u13": {
    4: ["What does the second outbreak of the disease in Niigata show?","Without quick action, the same harm can happen again elsewhere",["Mercury poisoning can happen only once in each country, so the danger has passed","The first outbreak had been solved completely and quickly","Factories in Niigata were the first to report the problem"],"While the cause in Minamata was not stopped in time, a second outbreak hit Niigata; delay let the same harm repeat."]
  }
}, {
  "las260u11": {
    3: ["この講が、B-52爆撃機が2050年代まで飛ぶ予定だとふれるのはなぜ？","昔つくったものは、ソフトも含めて何十年も手入れが要るから",["古い飛行機は、どんな新しい飛行機よりいつも安全だから","新しい技術は、たいてい数年のうちに、古い技術をすぐに追い出してしまうから","新しい技術は、いつも古い技術をすぐに追い出すから"],"B-52は1952年に初めて飛び、約100年使われる。古いしくみはソフトも含めて使われ続け、手入れが要る。"]
  },
  "las260u13": {
    4: ["熊本の水俣病のあと、新潟でも同じ病気が起きたことは、何を示す？","すぐに手を打たないと、同じ害がほかの場所でもくり返される",["水銀の中毒は、1つの国で1度しか起こらない","最初の発生は、すばやく完全に解決されていた","新潟の工場が、水俣より先に問題を国に知らせていて、もう解決していたから"],"水俣で原因が早く止められないうちに、新潟でも発生した。おくれが、同じ害をくり返させた。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las260', '2027-04', {
  "las260u1": { q: {
    1: "It had no wheels of equal size, so it could not stand up at all when the rider stopped at a corner",
    2: "When the most expensive model sells the most, because buyers always take the price as the best sign of what an e-scooter should be like",
    3: "It had no pedals at all, so the rider pushed it along the road with both feet like a toy",
    4: "It ended all walking in cities, because everyone rode a bicycle to work and to school every day"
  }, x: {
    1: "Her teachers, who did not hold the bicycle steady enough while she was learning to ride it",
    2: "Whatever a husband or father chooses, as long as it includes a long skirt that covers the ankles at all times while riding"
  } },
  "las260u2": { q: {
    4: "Yes, first choices are always wrong, so a society should wait as long as it can before choosing any technology at all"
  }, x: {
    0: "Because it simply followed the order of the alphabet, which typists already knew by heart, so they could learn the keyboard much faster",
    1: "It was used only by men until 1950, because offices did not allow women to touch the machines during working hours"
  } },
  "las260u3": { q: {
    1: "The Luddites only attacked farm animals, never machines, because they believed that animals were taking the jobs of workers on farms",
    2: "Workers never use machines well, so every new machine makes the work slower and worse",
    3: "They ignored all owners and attacked every machine they could find without warning"
  }, x: {
    0: "As a plot by foreign spies who wanted to weaken England during its war, paid in secret by an enemy government",
    1: "That strikes never work, so workers should give up fighting the owners and simply learn to use the new machines faster than before"
  } },
  "las260u4": { q: {
    1: "Lead was proven safe by the workers’ own doctors, so the government saw no reason to stop it",
    3: "CFCs damaged the ozone layer above the South Pole, which let more sunlight reach the ground",
    4: "The O-ring that sealed the joints of rockets and failed in cold weather"
  }, x: {
    0: "That lead was a health food that should be added to more products, and that the investigation could stop at once because there was nothing to fear from it"
  } },
  "las260u5": { q: {
    2: "Space travel is impossible to make safe, so the shuttle program should never have started at all",
    3: "Nobody raised any concern, because every engineer agreed that the cold weather was perfectly safe for the launch"
  }, x: {
    0: "To call Richard Feynman and ask him for his opinion before the vote",
    1: "Both said exactly 1 in 2, because they used the same data and the same method for their estimates"
  } },
  "las260u6": { q: {
    4: "Farmers never met any experts, so they had no chance to learn whom they could trust"
  }, x: {
    0: "The closure of all nuclear power stations in Britain within the next year, with new coal plants to be built in their place",
    1: "No holdings were ever restricted, because the government said that the level of radiation in Britain was always safe"
  } },
  "las260u7": { q: {
    0: "A space telescope that looks for new planets around far stars",
    1: "They cured AIDS in a single year by playing the game every day without any help from scientists",
    2: "Wait until the city can hire many more scientists, because the data from untrained residents can never be trusted for research",
    4: "A lost spacecraft that had been missing for many years in deep space"
  }, x: {
    1: "It deleted all classifications made by volunteers and kept only those made by the professional astronomers on the team itself"
  } },
  "las260u8": { q: {
    1: "Sugar cures heart disease when it is eaten with fat, according to new research",
    2: "The paper must be false and should be ignored, because any money from a company automatically proves that the research was dishonest from the very start, whatever the methods",
    4: "Yes, always; any study paid for by a company must be wrong and can be thrown away"
  }, x: {
    0: "That cigarettes would be sold only to doctors from then on, and that all advertising of cigarettes would end in every newspaper that year",
    1: "To design safer cigarettes with new filters that remove all of the smoke"
  } },
  "las260u9": { q: {
    1: "Seat belts do not work at all for women, so they should stop wearing them",
    2: "Skip testing and fix problems after customers complain, because the employee volunteers already represent the average user well enough",
    4: "They measured blood sugar instead of oxygen, so the readings were wrong for every patient"
  }, x: {
    1: "Age has no effect on the risk, because modern cars protect every adult in exactly the same way"
  } },
  "las260u10": { q: {
    0: "Ignored all risks and sold the technology to companies as fast as they could",
    1: "Ban all research on viruses permanently in every country, and destroy every sample now kept in laboratories around the world, so that no one can ever repeat this kind of work again",
    2: "Only journalists attended, so no scientists could take part in the discussion",
    3: "A kind of protein game that players solve together online",
    4: "Nothing changed, and the pause on experiments lasted for many decades"
  }, x: {
    0: "No experiments at all were deferred, because the meeting decided that every kind of recombinant DNA work was already safe enough to continue",
    1: "Stop holding international meetings on gene editing and leave every decision to each country’s own government"
  } },
  "las260u11": { q: {
    0: "Inventors should be paid less, because the newest inventions add little",
    1: "COBOL was invented that year, so few people knew how to use it",
    2: "Which project the newest companies prefer, because they know best which technologies will matter in the future",
    4: "How fast is it, how new is it, and who invented it first?"
  } },
  "las260u12": { q: {
    0: "Mountains block electricity between the east and the west of Japan, so it cannot flow",
    1: "All plugs stopped working in the east, because the power company changed them"
  }, x: {
    0: "There is no fixed border; each home can choose 50 Hz or 60 Hz from its own local power company"
  } },
  "las260u13": { q: {
    0: "Bad weather that made the fish in the bay sick for many years in a row",
    1: "Paying victims before any court case begins, as Chisso did as soon as the first patients were found in the town",
    2: "Close every factory in the country at once and wait until the research is fully complete before letting any of them open again",
    3: "The waste was safe, because the cat stayed healthy after eating it for weeks"
  }, x: {
    0: "The fishermen had asked for no ban, because they wanted to keep selling their fish in the market"
  } },
  "las260u14": { q: {
    0: "Build and test its own buses for sale to other countries, and then decide on its own, without the parliament, whether the buses may run on public roads",
    1: "Companies decide the prices of new products together with the government, behind closed doors",
    2: "Only new technology matters, so society should adopt it as fast as it can"
  }, x: {
    0: "Companies send their best engineers to the panel, and the board picks the ones with the most experience in the topic being discussed",
    2: "The two have no connection at all: precaution neither helps nor harms innovation, so regulators can ignore one when deciding about the other"
  } }
}, {
  "las260u1": { q: {
    0: "技術を管理するための法律で、新しい発明はすべて国が先にゆるしてからでないと、社会で使えないという決まり",
    1: "車輪がひとつしかなかったので、とまるたびにすぐたおれてしまい、乗る人がいつもけがをしたから",
    2: "いちばん高い型がいちばん売れたとき。買う人は値段を、電動キックボードがどうあるべきかのいちばんの印として見て、それに合わせるから",
    3: "巨大な前輪と、その前輪に直接つけたペダルで、速く走れること",
    4: "車を早く登場させ、町の道がすぐに車でいっぱいになり、人が歩けなくなった"
  }, x: {
    1: "先生たちが自転車をしっかりささえてくれなかったこと",
    2: "夫や父親が選ぶもの。ただし、乗るあいだもいつも足首までかくれる長いスカートは、かならずはかなければならない"
  } },
  "las260u2": { q: {
    1: "予防原則：害がないと証明されるまで動いてはならないので、よりよいプラグがあっても、古いプラグを使いつづけるしかない"
  }, x: {
    0: "アルファベット順に従ったから。タイピストはすでに順番を覚えていたので、キーボードをずっと速く覚えられた",
    1: "1950年まで男性だけが使い、女性は事務所で機械にさわることがゆるされなかった"
  } },
  "las260u3": { q: {
    0: "工場を守った兵士たちで、機械をこわそうとする人から工場の持ち主を守ったイギリスの軍隊",
    1: "ラッダイトは家畜だけをおそい、機械には手を出さなかった。動物が農場の仕事をうばっていると考えたから",
    2: "労働者は機械をうまく使えないので、新しい機械はいつも仕事を遅くする",
    3: "家を焼き、警告もしないで、どの持ち主の機械もすべてこわした",
    4: "新しい機械を禁じ、働き手の賃金を国が決めることにした"
  }, x: {
    0: "外国のスパイのたくらみとして。敵の国がひそかにお金を出していた",
    1: "雇い主よりよい機械を作る方法を学び、自分たちで工場を開いて、もとの持ち主と値段で競うこと"
  } },
  "las260u4": { q: {
    1: "労働者がそれを求め、工場の仕事を続けたいと会社にたのんだから"
  }, x: {
    0: "鉛は体によい食べ物で、もっと多くの品に入れるべきだとし、調べはもう必要ないのですぐに終えてよいと言った"
  } },
  "las260u5": { q: {
    0: "乗組員の操縦ミスで、打ち上げのあとにまちがったボタンをおしたこと",
    2: "宇宙旅行は安全にすることがそもそも不可能なので、シャトルの計画は始めるべきではなかった"
  }, x: {
    1: "だれも見積もっていなかった。どちらも数字を出すことをことわった"
  } },
  "las260u6": { q: {
    2: "住民は科学者ではないので無視し、型の計算だけを信じて、そのまま堤防の高さを決める"
  }, x: {
    0: "イギリスのすべての原子力発電所を1年のうちに閉じ、かわりに新しい石炭の発電所をいくつも作ること",
    1: "制限された農場はひとつもなかった。政府はイギリスの放射線はいつも安全な量だったと言った"
  } },
  "las260u7": { q: {
    0: "宇宙を見る大きな望遠鏡で、遠い星のまわりの星をさがすもの",
    1: "ゲームを毎日遊んで、科学者の助けなしにエイズを1年で治した",
    2: "ザリガニが問題かどうかを住民に投票させ、多数決で決めて、科学者はその結果を何も確かめずにそのまま市に報告する",
    4: "何年も行方不明になっていた、古い小さな宇宙船"
  }, x: {
    1: "ボランティアの分類をすべて消して、チームのプロの天文学者が分けたものだけを残した"
  } },
  "las260u8": { q: {
    1: "砂糖は心臓病を治すので、毎日もっと多く食べるべきだと科学者が新しく示した",
    2: "論文はまちがいなので無視すべき。会社からのお金を受け取った研究は、やり方がどうであれ、どれも最初から不正直だと自動的に決まるから",
    4: "はい、いつもまちがいになるので、読む必要はまったくなく、すぐにすててよい"
  }, x: {
    0: "会社は工場を閉め、これからはたばこを医者にだけ売ると約束し、400の新聞にのせていた広告もすべてやめると言った"
  } },
  "las260u9": { q: {
    2: "試験をはぶき、客が苦情を言ってから直す。社員のボランティアで、ふつうの使い手はもう十分に代表されているから"
  }, x: {
    1: "年は関係なく、どの年れいでも死亡のリスクはまったく同じ"
  } },
  "las260u10": { q: {
    0: "技術をすぐに会社に売り、大きな工場でたくさんの実験を始めた",
    1: "ウイルスの研究をずっとすべて禁じ、世界じゅうの実験室にあるサンプルもすべてこわして、だれも二度と同じ研究ができないようにする",
    2: "記者だけが出席し、科学者はだれも話し合いに入れなかったこと",
    3: "こわれたDNAで、もう二度と生きものの中では使えないもの",
    4: "何も変わらず、一時停止がそのまま何十年もずっと続いた"
  }, x: {
    0: "細菌を使うすべての実験。とくに大学の実験室で行う小さな規模のものは、どれほど安全に見えても、例外なくすべて先のばしにされた",
    1: "国際会議を開くのをやめ、それぞれの国の政府に、遺伝子編集のすべての決定をまかせること"
  } },
  "las260u11": { q: {
    0: "新しい技術だけが大事で、古い技術はできるだけ早くすててしまうべき",
    1: "銀行がコンピュータをやめ、すべて紙で計算するようになったから",
    2: "どちらを新しい会社が好むか。新しい会社がいちばんよく、これから大事になる技術を知っているから、それにしたがう",
    4: "どれだけ速いか、どれだけ新しいか、だれがいちばん先に作ったか"
  } },
  "las260u12": { q: {
    0: "高い山が電気をさえぎるので、東と西で同じ電気が流れられないから",
    1: "西に電気がまったくなく、東に送れる電気がもともと1ワットもなかったから",
    2: "どちらも動くので、どうでもよい決定。技術者がくじで選べば、それで十分で、だれも気にしない"
  } },
  "las260u13": { q: {
    0: "悪い天気が何年も続き、海の魚がみな病気になったこと",
    1: "裁判の前に被害者にはらう。チッソが、最初の患者が町で見つかってすぐに、だれにも言われずにしたように",
    3: "排水は安全で、ネコは何週間たってもずっと元気なままだった"
  }, x: {
    1: "外海でとれたふつうの魚を1年間、毎日少しずつあたえた"
  } },
  "las260u14": { q: {
    0: "自分でバスをつくって試し、ほかの国に売る。そのうえで、公道を走ってよいかを、議会ぬきで機関が自分で決める",
    1: "会社が集まって、新しい品の値段を政府といっしょに、ひそかに決める",
    2: "新しい技術だけが大事で、できるだけ早く取り入れるべき"
  }, x: {
    0: "会社がいちばんの技術者を送り、委員会はそのテーマにいちばんくわしい人を何人か選んで、それを市民の会とよび、そのまま提言を書かせる",
    2: "二つは関係がない。予防はイノベーションを助けも害しもしないので、規制する人は二つを別々に考えればよい"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las260', '2027-04', {
  "las260u1": {"now":["Electric scooters change shape as cities and riders decide what works.","The bicycle's design was settled by social groups, not just engineers. Users still shape technology."],"nowj":["電動キックボードの形が、都市と乗る人の選択で変わっていく。","自転車の形は、技術者だけでなく社会の集団によって決まった。使う人は今も、技術を形づくる。"]},
  "las260u2": {"now":["A better keyboard layout exists, but almost no one switches.","QWERTY stayed because everyone had already learned it. Path dependence still locks in standards."],"nowj":["よりよいキーボードの配列があるのに、ほとんどだれも乗りかえない。","QWERTYは、みんながすでに覚えていたから残った。経路依存は今も、標準を固定する。"]},
  "las260u3": {"now":["Workers protest new software that cuts pay or increases monitoring.","The Luddites opposed how machines were used against them, not machines themselves. Debates about tech and labor still echo this."],"nowj":["働き手が、給料を下げたり監視を強めたりする新しいソフトに抗議する。","ラッダイトは機械そのものでなく、機械が自分たちに不利に使われることに反対した。技術と労働の議論は今も、これを響かせる。"]},
  "las260u4": {"now":["Studies show a common product's chemical is harmful, but the industry resists.","Leaded gasoline lasted decades despite warnings because of industry interests. Phasing out harmful tech still takes long fights."],"nowj":["研究で身近な製品の化学物質が有害とわかるが、業界が抵抗する。","有鉛ガソリンは、警告があっても業界の利益のために何十年も続いた。有害な技術をなくすことは今も、長い戦いを要する。"]},
  "las260u5": {"now":["A team keeps ignoring small warning signs because nothing has gone wrong yet.","Challenger's engineers saw O-ring problems become \"normal.\" Normalized risk still causes disasters."],"nowj":["まだ何も起きていないので、チームが小さな警告を無視し続ける。","チャレンジャー号の技術者は、Oリングの問題が「ふつう」になるのを見た。慣れたリスクは今も、事故を生む。"]},
  "las260u6": {"now":["Local fishers notice changes in the sea before scientists measure them.","Cumbrian sheep farmers knew their land better than the experts after Chernobyl. Local knowledge still complements science."],"nowj":["地元の漁師が、科学者が測る前に海の変化に気づく。","チェルノブイリのあと、カンブリアの羊農家は専門家より自分の土地を知っていた。地元の知恵は今も、科学をおぎなう。"]},
  "las260u7": {"now":["Citizens help scientists by classifying galaxies or bird sounds online.","Foldit players solved a protein structure that stumped researchers. Citizen science still adds human insight."],"nowj":["市民が、ネットで銀河や鳥の声を分類して科学者を手伝う。","フォールドイットのプレイヤーは、研究者が解けなかったたんぱく質の構造を解いた。市民科学は今も、人の洞察を足す。"]},
  "las260u8": {"now":["A study on sugary drinks is funded by a soda company.","The tobacco industry funded research to create doubt. Checking who pays for research is still important."],"nowj":["甘い飲み物の研究を、炭酸飲料の会社が資金を出している。","たばこ業界は疑いを作るために研究に資金を出した。だれが研究にお金を出すかを確かめることは今も大事だ。"]},
  "las260u9": {"now":["A product designed for average male hands doesn't fit many users.","Crash test dummies based on men left women at higher risk. Design data still needs to include everyone."],"nowj":["平均的な男性の手に合わせた製品が、多くの使い手に合わない。","男性をもとにした衝突実験の人形は、女性をより危険にした。設計のデータは今も、すべての人をふくむ必要がある。"]},
  "las260u10": {"now":["AI researchers call for safety rules before releasing powerful models.","At Asilomar, biologists paused their own DNA research to set safety rules. Self-regulation by scientists still matters."],"nowj":["AIの研究者が、強力なモデルを出す前に安全の決まりを求める。","アシロマで、生物学者は自分たちのDNA研究を止めて安全の決まりを作った。科学者の自主規制は今も大事だ。"]},
  "las260u11": {"now":["Many people still rely on old technologies like bicycles and radios.","Edgerton said old technologies in use matter more than new inventions. What we actually use still shapes life most."],"nowj":["多くの人が、今も自転車やラジオのような古い技術にたよる。","エジャートンは、使われている古い技術のほうが新しい発明より大事だと言った。実際に使うものは今も、暮らしをいちばん形づくる。"]},
  "las260u12": {"now":["Travelers need plug adapters in different countries.","Japan's split electricity frequency came from early choices. Standards still lock in long after they are set."],"nowj":["旅行者が、国によってプラグの変換器を必要とする。","日本の電気の周波数の分裂は、初期の選択から来た。標準は今も、決められたあと長く固定される。"]},
  "las260u13": {"now":["Officials wait for full proof before acting on a suspected pollution risk.","At Minamata, waiting for proof let more people suffer. The precautionary principle still guides policy."],"nowj":["当局が、汚染のリスクの疑いに対して、完全な証拠を待ってから動く。","水俣では、証拠を待つあいだにさらに多くの人が苦しんだ。予防原則は今も、政策を導く。"]},
  "las260u14": {"now":["A city holds public meetings before deploying facial recognition cameras.","Society can shape technology through participation and assessment. Public debate still guides tech choices."],"nowj":["市が、顔認識カメラを導入する前に住民の会を開く。","社会は、参加と評価を通じて技術を形づくれる。公の議論は今も、技術の選択を導く。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las260', '2027-04', {
  "las260u1": {"0":["A friend says, \"Smartphones just arrived, and society had to adapt.\" Which view is this?","The view that technology develops on its own path and society simply adopts it",["The view that society chooses and shapes technology","A law that controls technology","A way to measure bicycle speed"],"Technological determinism treats technology as if it had its own logic: inventors find the best design and society simply adapts. The bicycle story is a test case, because many designs competed for decades and which one \"won\" depended on who rode, who judged and what they wanted."],"1":["Around 1880, a woman in a long skirt tries to ride a high-wheeler. Why was the high-wheeler a problem for many people?","It was dangerous and hard to ride, especially in long skirts",["It was too slow for young men","It had no wheels of equal size, so it could not stand up at all when the rider stopped at a corner","It was too cheap to sell"],"The high-wheeler’s huge front wheel made it fast, but the rider sat high above it and could be thrown forward over the handlebars (\"taking a header\"). It suited daring young men; for older riders, and for women in the long skirts of the time, it was dangerous or nearly impossible to mount."]},
  "las260u2": {"2":["A company plans a new railway line next to existing ones. Why did the standard rail gauge spread?","New lines wanted to connect with existing ones",["It was proven best for high-speed trains","Every country chose it independently by testing","It was the cheapest metal"],"Railways built early in a region chose a gauge, and every new line wanted to connect with the existing network so that trains and wagons could run through. Once many lines used about 4 feet 8½ inches, switching became extremely costly, so the gauge spread whether or not it was the best."],"4":["A student says, \"We are stuck with QWERTY, so it must have been a bad choice.\" Does path dependence mean the first choice is always bad?","No; it means history matters and changing requires many people to move together",["Yes, first choices are always wrong, so a society should wait as long as it can before choosing any technology at all","Yes, it means nothing can ever change","No; it means the newest choice always wins"],"Path dependence does not say the first choice was bad. It says the past shapes what is possible now: once many people, machines and habits depend on a standard, changing it requires many of them to move together, so even a better alternative may not win."]},
  "las260u3": {"2":["A factory brings in robots, and workers fear for their jobs. What is the main lesson of the lecture?","Who controls technology and shares its gains decides its effects",["All new technology should be destroyed","Workers never use machines well, so every new machine makes the work slower and worse","Machines always lower wages"],"The same machine can lower or raise wages depending on who owns it, how its gains are shared and what rules govern its use. The Luddites’ demands, for fair prices, decent quality and limits on cheap \"cut-up\" work, were about these questions, not about technology as such."]}
}, {
  "las260u1": {"0":["友だちが「スマホはただやって来て、社会は合わせるしかなかった」と言う。これはどの見方？","技術は自分の道で進み、社会はそれを受け入れるだけだという見方",["社会が技術を選び形づくるという見方","技術を管理するための法律で、新しい発明はすべて国が先にゆるしてからでないと、社会で使えないという決まり","自転車の速さをはかる方法"],"技術決定論は、技術が自分の筋道をもつかのように見る：発明家がいちばんよい形を見つけ、社会はそれに合わせるだけ。自転車はそれを試す例になる。多くの形が何十年も競い、どれが「勝つ」かは、だれが乗り、だれが判断し、何を求めたかで決まったから。"],"1":["1880年ごろ、長いスカートの女性が高輪車に乗ろうとする。高輪車が多くの人にとって問題だったのはなぜ？","危なくて乗りにくく、長いスカートでは特にそうだったから",["若い男性には遅すぎたから","車輪がひとつしかなかったので、とまるたびにすぐたおれてしまい、乗る人がいつもけがをしたから","安すぎて売れなかったから"],"ハイホイーラーの大きな前輪は速いが、乗り手は前輪の高い所に座り、ハンドルの上へ前に投げ出されることがあった（「ヘッダー」）。むこうみずな若い男には合ったが、年をとった人や、当時の長いスカートの女性には、危なかったり、乗ることすらほとんどできなかったりした。"]},
  "las260u2": {"2":["会社が、すでにある線路のとなりに新しい鉄道を計画する。標準の線路の幅が広まったのはなぜ？","新しい線が、すでにある線とつながりたかったから",["高速列車に最善だと証明されたから","どの国もテストして別々に選んだから","いちばん安い金属だったから"],"ある地域で早く作られた鉄道は一つの軌間を選び、新しい線はみな、列車や貨車がそのまま走れるよう今の網とつながりたがった。多くの線が約4フィート8.5インチを使うと、変えるのがとても高くつくので、いちばんよいかどうかにかかわらず、その軌間が広がった。"],"4":["学生が「QWERTYから抜けられないのだから、悪い選択だったにちがいない」と言う。経路依存性は、最初の選択がいつも悪いという意味？","いいえ。歴史が大事で、変えるには多くの人がいっしょに動く必要があるという意味",["はい、最初の選択はいつもまちがい","はい、何も変えられないという意味","いいえ、いちばん新しい選択がいつも勝つという意味"],"経路依存は、最初の選びがわるかったとは言わない。過去が今できることを形づくる、と言う。多くの人・機械・習慣が一つの標準にたよると、変えるには多くの人がいっしょに動く必要があり、よりよいものでも勝てないことがある。"]},
  "las260u3": {"2":["工場がロボットを入れ、働く人は仕事を失うことをおそれる。この講の大事な教えは？","だれが技術を支配し利益を分けるかが、その影響を決める",["新しい技術はすべてこわすべき","労働者は機械をうまく使えないので、新しい機械はいつも仕事を遅くする","機械はいつも賃金を下げる"],"同じ機械でも、だれが持ち、その得をどう分け、どんな決まりで使うかで、賃金を下げることも上げることもある。ラッダイトの求め（公正な値段・ちゃんとした質・安い「切り縫い」の仕事の制限）は、技術そのものではなく、こうした問いについてだった。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las260', '2027-04', {"las260u5":{"x":{"0":["The night before a launch, engineers warn that cold could stop the rubber seals from working. In a private break, a senior manager tells the engineering chief to \"take off his engineering hat and put on his management hat.\" After that, no engineer speaks for launching, but the launch is approved. What does this show?","A framing that put schedule and business above the engineers' safety judgment",["That the engineers had no real data and the managers simply knew the rocket much better than they did","That the decision was made by a fair vote","That managers should never speak in meetings"],"Roger Boisjoly testified to the Rogers Commission that Jerald Mason said this to Robert Lund during Thiokol's off-line caucus before the Challenger launch. The Commission found \"a serious flaw in the decision making process\"."]}},"las260u6":{"x":{"1":["After Chernobyl in 1986, scientists said a ban on selling sheep from some UK hill farms would last only a few weeks. In 2012, 26 years later, the last restrictions on a few hundred farms were finally lifted. What does this show about expert forecasts?","They can be badly wrong when they miss local conditions, such as how the soil held the radioactive material",["That the experts lied on purpose about the danger, so experts should never again be trusted about any kind of risk at all","That the radiation got stronger over time","That farmers asked to keep the ban"],"The Welsh Government's 2012 statement recorded about 9,800 holdings restricted at first, with 327 farms in north Wales and 8 in Cumbria still restricted until 1 June 2012. The peaty upland soils kept caesium available to grass far longer than expected."]}},"las260u7":{"x":{"0":["An astronomy project needs a million galaxy images sorted by shape. Computers of the time sort them poorly, and a few professionals would need years. What approach would work, as citizen science projects found?","Ask huge numbers of online volunteers to sort a few images each, every image seen many times",["Wait until computers become good enough to do it alone, even if it takes several decades of waiting","Sort only 500 galaxies","Ask one expert to work faster"],"The first Galaxy Zoo (Lintott and others, 2008) had more than 100,000 volunteers classify nearly one million galaxies from the Sloan Digital Sky Survey."],"1":["In a citizen science project, each galaxy is classified by many volunteers, and some volunteers are much more careful than others. How could the team make its catalogue more reliable?","Combine many answers per galaxy and give more weight to volunteers who usually agree with the majority",["Delete all classifications made by volunteers and keep only those made by the professional astronomers on the team","Trust only the first answer for each galaxy","Let each volunteer sort only one galaxy"],"The 2008 Galaxy Zoo paper built a \"weighted\" sample that up-weighted reliable classifiers, then compared results with professional catalogues to measure bias. Quality control turns many amateurs' clicks into scientific data."]}},"las260u8":{"x":{"1":["An industry's product is shown by research to harm bystanders. The industry pays scientists in many countries to review the research and publish doubts. If the goal is to delay regulation, what does it need to achieve?","Make the public and lawmakers believe the science is still unsettled",["Prove beyond doubt with new studies that the product is completely safe for everyone","Help governments ban the product","Design a safer product"],"The EEA chapter on tobacco quotes industry documents describing consultants organized \"to keep the controversy alive\" about second-hand smoke. A 1969 memo put it plainly: \"doubt is our product\"."]}},"las260u9":{"1":["For decades, crash-test dummies were built on an average man's body, and seats, belts and airbags were tuned to protect it. In comparable real crashes, what would you predict for belted women compared with belted men?","Higher odds of serious injury",["The same odds, because seat belts work in exactly the same way on every human body","Lower odds of injury","Belts would not work at all for women"],"Bose, Segui-Gomez and Crandall (2011) found belted women drivers had about 47 percent higher odds of serious injury than belted men, after adjusting for crash severity."],"4":["Pulse oximeters shine light through the fingertip to estimate blood oxygen. They were calibrated mostly on volunteers with lighter skin. What problem would you expect?","More missed cases of dangerously low oxygen in patients with darker skin",["The devices would work equally well for everyone, because light passes through all skin in exactly the same way","They would measure blood sugar instead","Only women's readings would be wrong"],"Sjoding and colleagues (2020) found that hidden low oxygen missed by the oximeter happened about three times as often in Black patients as in White patients. The FDA has since issued draft guidance on testing across skin tones."],"x":{"0":["A crash-data report finds that, in comparable crashes, women have about 17 percent higher fatality risk than men of the same age. Which explanation does the lecture's idea of the \"default body\" point to?","Part of the gap may come from cars and tests designed around the average male body",["Women drive much more dangerously than men, so the gap comes only from how they drive","The data must be wrong, because cars protect everyone equally","Women never wear seat belts"],"The 2013 NHTSA report estimated 17.0 ± 1.5 percent higher fatality risk for female occupants, given similar physical impacts. Part may be anatomy, but the report asks whether vehicle safety technology protects women as well as men."],"1":["Fatality risk in car crashes rises by about 3 percent for each year of age in adults. Crash-test dummies represent young adults. Who is most likely to be under-protected by designs tuned only to those dummies?","Older occupants, whose more fragile bodies face higher risk in the same crash",["Young adults, because the tests were designed around a body that is exactly their size and age","Children in proper child seats","Professional racing drivers"],"The 2013 NHTSA report on older occupants and women found risk grows about 3 percent per year of age. A \"standard\" test body can miss the people at highest risk."]}},"las260u12":{"x":{"1":["A law makes one charging port standard for all new phones, so new devices can be sold without a charger. Why would this reduce electronic waste?","People can reuse the chargers they already have instead of collecting a new one with each device",["Because the new port uses less metal inside the phone itself, so each phone becomes much lighter","Because phones will last forever","Because charging will become free"],"The EU made USB-C the common port from the end of 2024. The European Commission estimates unbundling saves about 980 tonnes of e-waste a year and at least €250 million for consumers."]}},"las260u13":{"x":{"0":["In 1957, officials admitted fish from a bay might cause a disease, but refused to ban them because there was no clear proof that all fish and shellfish in the area were poisoned. What was the effect of demanding that level of proof?","People kept eating contaminated fish while the proof was awaited",["The disease stopped at once, because the people who lived there were careful enough to avoid the fish on their own","Fishermen became rich","The factory closed immediately"],"The EEA chapter on Minamata records this reply by the Ministry of Health and Welfare. Residents kept eating fish without effective warnings, and poor fishing families could not stop fishing. A demand for complete proof became a reason for delay."],"1":["In 1959, a factory doctor fed a cat the factory's own waste water every day, and the cat developed the same disease seen in the town. What did this experiment show, and what should have followed?","The factory's waste carried the poison, so it should have been stopped and the result shared",["That cats are far more sensitive than people, so the result said nothing at all about the factory, its waste or the town","That the disease came from ocean fish","That more cats were needed before acting"],"In Hajime Hosokawa's experiment, cat number 400 was fed acetaldehyde waste water for 78 days. The company kept the result secret and stopped further studies, so university researchers never learned of it."]}},"las260u14":{"x":{"1":["A congressional office wrote over 750 careful technology reports in 23 years before it was closed in a budget cut in 1995. What did lawmakers lose?","Their own in-house experts to explain technical questions before they made laws",["Nothing, because lawmakers can always ask the companies that make the technology to explain it fairly","All their power to pass laws","Their offices"],"The Office of Technology Assessment covered the environment, security, health and social issues. Its closure left a gap many still want to fill."],"2":["A government taxes a polluting chemical and sets a clear deadline to phase it out. Firms complain that this will kill innovation. Based on the evidence the lecture cites, what is more likely?","Firms invest in cleaner alternatives, so well-designed rules push innovation in a new direction",["Every firm in the industry stops inventing anything at all, so the country falls behind for decades","Nothing changes at all","Firms keep the old chemical forever"],"The EEA's concluding chapter notes growing evidence since 2001 that precautionary measures, with smart regulation or well-designed tax changes, can encourage innovation rather than stifle it."]}}}, {"las260u5":{"x":{"0":["打ち上げの前の夜、技術者は、寒さでゴムのシールが働かなくなるかもしれないと警告する。内輪の休みの話し合いで、上の管理職が技術の責任者に「技術者の帽子をぬいで、管理職の帽子をかぶれ」と言う。そのあと、打ち上げに賛成する技術者はいないのに、打ち上げは認められる。これは何を示す？","予定と商売を、技術者の安全の判断より上に置く見方への切りかえ",["技術者には本当のデータがなく、管理職のほうがロケットをずっとよく知っていたということ","公平な投票で決まったこと","管理職は会議で決して話すべきでないということ"],"ボイジョリーはロジャーズ委員会で、チャレンジャーの打ち上げ前のサイオコールの話し合いで、メイソンがランドにこう言ったと証言した。委員会は「決定のやり方に重大な欠陥があった」と結論した。"]}},"las260u6":{"x":{"1":["1986年のチェルノブイリのあと、科学者は、イギリスの丘の農場の羊の販売の禁止は数週間で終わると言った。26年後の2012年、数百の農場の最後の制限がやっと解かれた。これは専門家の見通しについて何を示す？","土が放射性の物質をとどめたような地元の条件を見落とすと、大きく外れうる",["専門家はわざとうそをついたので、どんな危険についても専門家を決して信じてはいけない","放射線が時とともに強くなった","農家が禁止を続けてとたのんだ"],"2012年のウェールズ政府の声明は、最初に約9,800か所が制限され、北ウェールズの327とカンブリアの8つの農場が2012年6月1日まで残ったと記す。泥炭の多い高地の土は、セシウムを思ったよりずっと長く草にとどけた。"]}},"las260u7":{"x":{"0":["ある天文学の計画では、100万の銀河の画像を形で分けなければならない。当時のコンピューターは分けるのが下手で、少しのプロでは何年もかかる。市民科学の計画で分かったように、どんなやり方がうまくいく？","ネットの大ぜいのボランティアに少しずつ分けてもらい、一つの画像を何度も見てもらう",["何十年かかっても、コンピューターが一人で分けられるほどよくなるまで、ずっと待つ","500の銀河だけを分ける","一人の専門家にもっと速く働いてもらう"],"最初の Galaxy Zoo（リントットほか、2008年）では、10万人をこえるボランティアが、スローン・デジタル・スカイ・サーベイの100万近い銀河を分けた。"],"1":["ある市民科学の計画で、一つの銀河を多くのボランティアが分け、ボランティアには、とてもていねいな人とそうでない人がいる。チームは目録をどうすれば信頼できるものにできる？","一つの銀河の多くの答えを合わせ、ふだん多数と一致するボランティアに重みをつける",["ボランティアの分類をすべて消して、チームのプロの天文学者が分けたものだけを残す","一つの銀河について最初の答えだけを信じる","ボランティアに一つずつしか分けさせない"],"2008年の Galaxy Zoo の論文は、信頼できる分類者を重くする「重みつき」の標本を作り、専門家の目録とくらべてかたよりをはかった。質の管理が、多くの素人のクリックを科学のデータに変える。"]}},"las260u8":{"x":{"1":["ある業界の製品が、まわりの人を害すると研究で示される。業界は多くの国の科学者にお金を払い、研究を見直して疑いを発表させる。規制をおくらせるのがねらいなら、何ができればよい？","人々と議員に、科学はまだ決着していないと思わせる",["新しい研究で、製品がだれにとっても完全に安全だと、うたがいなく証明する","政府が製品を禁止するのを助ける","より安全な製品を設計する"],"たばこについての欧州環境庁の章は、受動喫煙について「論争を生かしつづける」ために組織された相談役をえがく業界の文書を引く。1969年のメモは「疑いこそわれわれの商品だ」と書いた。"]}},"las260u9":{"1":["何十年も、衝突試験の人形は平均的な男性の体でつくられ、座席・ベルト・エアバッグはその体を守るように合わせられていた。くらべられる実際の衝突で、ベルトをした女性は、ベルトをした男性とくらべてどうなると予想できる？","重いけがをする見こみが高い",["シートベルトはどの体にもまったく同じように働くので、同じ","けがの見こみが低い","女性にはベルトがまったく効かない"],"ボース、セギ・ゴメス、クランドール（2011年）は、衝突の激しさをそろえると、ベルトをした女性の運転手は男性より重いけがの見こみが約47％高いと見つけた。"],"4":["パルスオキシメーターは、指先に光を通して血の酸素を見積もる。機器はおもに肌の色の明るいボランティアで合わせられていた。どんな問題が起きそう？","肌の色のこい患者で、危険な低酸素を見のがすことが多くなる",["光はどの肌もまったく同じように通るので、だれにでも同じようによく働く","血糖をはかってしまう","女性の値だけがまちがう"],"シオディングら（2020年）は、オキシメーターが見のがすかくれた低酸素が、黒人の患者では白人の患者の約3倍起きると見つけた。米国食品医薬品局はその後、肌の色ごとの試験の指針の案を出した。"],"x":{"0":["衝突のデータの報告は、くらべられる衝突で、女性は同じ年の男性より死亡のリスクが約17％高いと見つける。講の「標準の体」の考えは、どんな説明を指す？","差の一部は、車と試験が平均的な男性の体に合わせてあることから来るかも",["女性は男性よりずっと危ない運転をするので、差は運転のしかただけから来る","車はみんなを同じに守るので、データがまちがっている","女性はシートベルトをしない"],"2013年の米国道路交通安全局の報告は、同じくらいの衝撃で女性の乗員の死亡のリスクを17.0±1.5％高いと見積もった。一部は体のつくりかもしれないが、報告は、車の安全技術が女性も同じように守っているかを問う。"],"1":["大人では、車の衝突の死亡のリスクは1歳ごとに約3％上がる。衝突試験の人形は若い大人をあらわす。その人形だけに合わせた設計で、いちばん守られにくいのはだれ？","年をとった乗員。体がこわれやすく、同じ衝突でもリスクが高い",["若い大人。試験はちょうど彼らの大きさと年れいの体に合わせて作られているから","正しいチャイルドシートの子ども","プロのレーサー"],"高齢者と女性についての2013年の米国道路交通安全局の報告は、リスクが1歳ごとに約3％上がると見つけた。「標準の」試験の体は、いちばん危ない人を見のがしうる。"]}},"las260u12":{"x":{"1":["法律で、新しい電話の充電の口を一つの標準にし、新しい機器を充電器なしで売れるようにする。なぜ電子ごみが減る？","新しい充電器がふえず、もっている充電器を使いまわせるから",["新しい口は電話の中の金属が少なくてすみ、一台一台がずっと軽くなるから","電話がずっとこわれなくなるから","充電がただになるから"],"EU は2024年の終わりから USB-C を共通の口にした。欧州委員会は、充電器を切りはなすと電子ごみが年に約980トン減り、消費者が少なくとも2億5000万ユーロ節約すると見積もる。"]}},"las260u13":{"x":{"0":["1957年、役所は湾の魚が病気を起こすかもしれないと認めたが、その地域のすべての魚と貝が毒されているという明らかな証拠がないとして、禁止しなかった。その高さの証拠を求めたことで、何が起きた？","証拠を待つあいだ、人々は毒された魚を食べつづけた",["そこに住む人は自分で気をつけて魚をさけたので、病気はすぐに止まった","漁師がお金持ちになった","工場はすぐ閉まった"],"水俣についての欧州環境庁の章が、厚生省のこの答えを記す。住民は役に立つ知らせのないまま魚を食べつづけ、まずしい漁師の家は漁をやめられなかった。完全な証明を求めることが、おくれの理由になった。"],"1":["1959年、工場の医師はネコに工場自身の排水を毎日あたえ、ネコは町で見られたのと同じ病気になった。この実験は何を示し、そのあと何がされるべきだった？","工場の排水そのものに毒があった。だから排水を止め、結果を知らせるべきだった",["ネコは人よりずっとびんかんなので、工場や町の病気については何も言えないということ","病気は外海の魚から来たということ","動く前にもっと多くのネコが要るということ"],"細川一の実験で、400号のネコはアセトアルデヒドの排水を78日間あたえられた。会社は結果を秘密にし、その先の研究を止めさせたので、大学の研究者は知ることがなかった。"]}},"las260u14":{"x":{"1":["議会のある局は、23年で750をこえるていねいな技術の報告を書いたが、1995年に予算の削減で閉じられた。議員は何を失った？","法律をつくる前に、技術の問いを説明してくれる自分たちの専門家",["何も失っていない。技術をつくる会社に聞けば、いつも公平に説明してくれるから","法律を通すすべての力","自分たちの部屋"],"技術評価局は、環境・安全・健康・社会の問題をあつかった。閉じたことで、今もうめたい人の多い穴ができた。"],"2":["政府が、汚す化学物質に税をかけ、使うのをやめる期限をはっきり決める。会社は、イノベーションがつぶれると文句を言う。講があげる証拠から、どちらがありそう？","会社はきれいな代わりに投資し、決まりがイノベーションの向きを変える",["業界のどの会社も何も発明しなくなり、国はほかの国から何十年もおくれる","まったく何も変わらない","会社は古い物質をずっと使いつづける"],"欧州環境庁のまとめの章は、2001年から、賢い規制やよく考えた税の変更のある予防の対策が、イノベーションをつぶさずうながしうるという証拠がふえていると記す。"]}}});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('las260', '2027-04', {
  "las260u1": {"x":{"0":["In 1895 Frances Willard, a woman in her fifties, wrote about learning to ride a bicycle. Which idea from the lecture does her story support best?","The safety bicycle gave new freedom to people the high-wheeler shut out",["The best form of the bicycle was clear from the start, whoever rode it","The high-wheeler was easy for anyone who practiced for long enough","A machine changes society only if young athletic men are first to use it"],"Willard took up the bicycle in her fifty-third year, after illness and the loss of her mother. Her point was that the machine opened new freedom even to an older woman."]}},
  "las260u4": {"x":{"1":["After lead was removed from gasoline in the US, the lead in children's blood fell sharply, at about the same time. What does this best support?","Gasoline had been a major source of the lead in children",["The small amounts in exhaust had not reached children","Children's bodies had learned to remove lead by themselves","Lead had reached children when they visited factories"],"In 1996 the EPA said that children's blood lead levels were down about 70 percent. The fall closely followed the removal of lead from fuel, strong evidence of what the early critics had feared."]}}
}, {
  "las260u1": {"x":{"0":["1895年、50代の女性フランシス・ウィラードが、自転車に乗れるようになった話を書いた。この話がいちばんよく支える、講の考えは？","安全型自転車は、高輪車に乗れなかった人に新しい自由をひらいた",["自転車のいちばんよい形は、だれが乗るかに関係なく初めから明らかだった","高輪車は、長く練習しさえすれば、だれにでもかんたんに乗れた","機械が社会を変えるのは、若く運動の得意な男性が先に使う時だけだ"],"ウィラードは、病気と母の死のあと、53歳の年に自転車を始めた。言いたいのは、この機械が年をとった女性にさえ新しい自由を開いたということ。"]}},
  "las260u4": {"x":{"1":["アメリカでガソリンから鉛をなくしていくと、同じころに、子どもの血の中の鉛も大きくへった。これがいちばんよく支える考えは？","ガソリンは、子どもの体に入る鉛の大きなもとだった",["排気にふくまれる少しの鉛は、子どもには届いていなかった","子どもの体が、自分で鉛を外に出せるように変わった","子どもの体に鉛が入るのは、工場に行った時だけだった"],"1996年、米国環境保護庁は、子どもの血中の鉛が約70％下がったと言った。下がり方は燃料から鉛をぬくのとよく合っていて、早い批判者が恐れたことの強い証拠になった。"]}}
});
