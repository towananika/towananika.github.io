/* LAS 240 食の学 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101〜230 の4月版と同じ形）。
   1月版で問いは各講5問。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・「なぜ」を全部の問いに（w / wj）。覚えるだけの問いを14、初めて見る場面で使う問いに書きかえ（r / rj。TW_EDR。1〜3月版の学生には前の問い）
   ・期末だけの初見の問いを各講2つ（las240u1・las240u14 は3つ）＝30（x / xj）。期末は30問
   ・学習目標は前から「説明する・解釈する・評価する・あてはめる」なので、そのまま
   ・見本の答え（tm）と講ごとの文献（refs）
   ・講の課題：📜 原典（エンゲルス「猿が人間になるについての労働の役割」・モーガン『古代社会』第1部第2章・ブリア＝サヴァラン『美味礼讃』第2・14・27の瞑想・
     ホリングワースとポフェンバーガー『味覚』（1917年）第1・5章・2021年ノーベル生理学・医学賞の発表と科学的な背景・パスツール『発酵の研究』の序文と第6章・
     イタンほか「ヨーロッパのラクターゼ持続の起源」（2009年）・ロバートソン・スミス『セム族の宗教』補注Bと第7講・『マヌ法典』第5章・
     『赤ちゃんの本』（中世の礼儀の詩）・『礼記』曲礼（レッグ英訳）・スパーゴ『子どもたちのにがい叫び』（1906年）・食育基本法（英訳）・
     セン「普遍的な価値としての民主主義」（1999年）・スウィフト『穏健なる提案』・ボーローグ「緑の革命をふりかえる」（2000年）・クルックス『小麦の問題』・
     FAO『NOVA 分類による超加工食品』（2019年）・アッカム『食品の混ぜもの』（1820年）・FAO『世界の食料ロスと食品廃棄』（2011年）・米国環境保護庁「Wasted Food Scale」・
     Our World in Data の食と気候の3本・プルタルコス『食卓歓談集』第2巻の問い10）と
     📘 教科書（OpenStax の Biology 2e・Anatomy and Physiology 2e・Psychology 2e・Microbiology・Principles of Economics 3e・Introduction to Anthropology 第14章と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、報告・ページ・論文は約140語/分、古い原典と詩は約120語/分、
     専門的な解説は約100語/分、章末の問いのページは10分、短い問いのページは5分）。原典・教科書は英語（食育基本法も英訳）。
     ほかの科目で読む原典はさける（『レビ記』11章とタイラーは ANT 110、ブリア＝サヴァランの第5の瞑想と「揚げものの理論」は LAS 120、
     パスツールの分子の非対称と病原菌の説は LAS 120・SCI 101、モーガン『古代社会』第3部は ANT 110、バード『日本奥地紀行』は JPN 101）。
     昔の本は、その時代の見方（モーガンの「野蛮・未開」、エンゲルスの文の一部、ブリア＝サヴァランの女性についての言い方など）もふくめて読み、今の研究とくらべる。 */
(() => {
  const ID = 'las240', ED = '2027-04', PM = 10;
  const BK = {
    bi: ['OpenStax Biology 2e', 'https://openstax.org/books/biology-2e/pages/'],
    ap: ['OpenStax Anatomy and Physiology 2e', 'https://openstax.org/books/anatomy-and-physiology-2e/pages/'],
    ps: ['OpenStax Psychology 2e', 'https://openstax.org/books/psychology-2e/pages/'],
    mi: ['OpenStax Microbiology', 'https://openstax.org/books/microbiology/pages/'],
    ec: ['OpenStax Principles of Economics 3e', 'https://openstax.org/books/principles-economics-3e/pages/']
  };
  const tb = (b, n, t, path, m, q, qj) => [[`${BK[b][0]}, ${n} ${t}`, BK[b][1] + path, m, q, 'tb'],
    [`${BK[b][0]} ${n}「${t}」（英語）`, BK[b][1] + path, m, qj, 'tb']];
  const QN = { rq: 'Review Questions', ct: 'Critical Thinking Questions' };
  const QS = { rq: 'review-questions', ct: 'critical-thinking-questions' };
  const qp = (b, ch, k, q, qj, m) => tb(b, 'Chapter ' + ch, QN[k], ch + '-' + QS[k], m || 10, q, qj);
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const D = {
    las240u1: {
      w: ['Wrangham argues that cooked food gave our ancestors more energy for less chewing and digesting. That fits Homo erectus, which had smaller teeth, jaws and gut than earlier species but a larger brain.',
        null,
        'Clear evidence of controlled fire, in a South African cave, is about a million years old, but Homo erectus appeared about 1.8 million years ago. The gap between the two dates is why the start of cooking is still debated.',
        'Heat breaks down starch and proteins and softens tough fibers, so the gut can absorb more of the energy with less work. Cooking does not remove calories; it makes more of them usable.',
        'Chimpanzees spend hours a day chewing tough raw food. Cooked food is soft, so humans spend only a small fraction of that time, which leaves time and energy for other things.'],
      wj: ['ランガムの考えでは、火を通した食べものは、かむ・消化する手間を少なくして、より多くのエネルギーをくれた。それは、前の種より歯・あご・腸が小さいのに、脳は大きいホモ・エレクトスに合う。',
        null,
        '火を使ったはっきりした証拠は南アフリカの洞くつで約100万年前のもの。でもホモ・エレクトスが現れたのは約180万年前。この二つの年のずれがあるので、料理の始まりは今も議論されている。',
        '熱はでんぷんとたんぱく質を分解し、かたい繊維をやわらかくするので、腸は少ない手間でより多くのエネルギーを吸収できる。料理はカロリーを消すのではなく、使える分をふやす。',
        'チンパンジーは、かたい生の食べものを1日に何時間もかむ。火を通した食べものはやわらかいので、人がかむ時間はそのほんの一部で、そのぶんの時間とエネルギーをほかのことに使える。'],
      r: {
        1: ['A friend plans to eat only raw food for a year because it seems "more natural". Based on the German study of long-term raw-food eaters, which warning is best supported?', 'Many long-term raw-food eaters became underweight, and many women’s menstrual cycles became irregular or stopped, even with plenty of food',
          ['Raw food always gives more energy than cooked food', 'Raw-food eaters in the study all gained weight quickly', 'The study found no effect on the body at all'],
          'In the German study, many people on a long-term raw diet were underweight and many women had irregular or stopped cycles, although food was plentiful. This is evidence that the human body is adapted to cooked food.']
      },
      rj: {
        1: ['友だちが「自然だから」と、1年間生のものだけを食べようとしている。生食を長く続けた人のドイツの研究から、いちばん根拠のある注意は？', '長く生食を続けた人の多くはやせすぎになり、女性の多くは月経が不規則になるか止まった。食べものは十分にあったのに',
          ['生の食べものは、いつも料理したものより多くのエネルギーをくれる', '研究の生食の人は、みんなすぐに太った', '研究では体への影響がまったくなかった'],
          'ドイツの研究では、生食を長く続けた人の多くがやせすぎで、女性の多くは月経が不規則か止まっていた。食べものは十分にあったのに。人の体が、火を通した食べものに合わせてできている証拠になる。']
      },
      x: [['In "The Part Played by Labour in the Transition from Ape to Man" (1876), what did Friedrich Engels say the harnessing of fire did?', 'It shortened the digestive process, because it gave the mouth food that was already, as it were, half-digested',
          ['It made people need more food than before', 'It was useful only for keeping warm at night', 'It had no effect on the human body'],
          'Engels wrote that fire "still further shortened the digestive process, as it provided the mouth with food already, as it were, half-digested." More than a century later, Wrangham turned a similar idea into a theory tested against fossils and diet studies.'],
        ['In Ancient Society (1877), which food did Lewis Henry Morgan call "the first kind of artificial food", and why?', 'Fish, because it was not fully available without cooking',
          ['Bread, because it needed an oven', 'Milk, because it came from tame animals', 'Fruit, because it had to be picked'],
          'Morgan wrote that fish was the first artificial food "because it was not fully available without cooking," and that fire was probably first used for it. His stages of "savagery" and "barbarism" are no longer used, but he already linked fire to a wider diet.'],
        ['A museum wants one sentence comparing Engels’s 1876 essay with Wrangham’s 2009 book on cooking. Which sentence is most accurate?', 'Both link fire and cooked food to easier digestion and human evolution, but Wrangham supports the idea with evidence from anatomy and diet studies',
          ['Engels proved the cooking theory with fossils, and Wrangham only repeated it', 'They disagree: Engels thought fire made digestion harder', 'Neither of them wrote about food'],
          'Engels connected fire with "half-digested" food, but he offered no measurements. Wrangham used the smaller teeth and gut of Homo erectus and studies of raw-food eaters. An old idea becomes science when it is tested.']],
      xj: [['『猿が人間になるについての労働の役割』（1876年）で、エンゲルスは火を使うようになったことが何をしたと言っている？', '口に、いわば半分消化された食べものをとどけるので、消化の手間をさらに短くした',
          ['前より多くの食べものがいるようになった', '夜にあたたまるためだけに役立った', '人の体には何の影響もなかった'],
          'エンゲルスは、火は「口に、いわば半分消化された食べものをとどけたので、消化をさらに短くした」と書いた。100年以上あとに、ランガムは似た考えを、化石と食事の研究でたしかめる理論にした。'],
        ['『古代社会』（1877年）で、ルイス・ヘンリー・モーガンが「最初の人工の食べもの」と呼んだのは何？ それはなぜ？', '魚。火を通さないと十分に食べられないから',
          ['パン。かまどがいるから', '牛乳。飼いならした動物から取るから', '果物。つみとる必要があるから'],
          'モーガンは、魚は「料理しないと十分に食べられない」ので最初の人工の食べものだと書き、火はたぶん最初にそのために使われたと考えた。「野蛮」「未開」という段階の分け方は今は使わないが、彼はすでに火と食べものの広がりを結びつけていた。'],
        ['博物館が、エンゲルスの1876年の文章とランガムの2009年の本をくらべる一文をのせたい。いちばん正確なのは？', 'どちらも火と料理を消化の楽さと人の進化に結びつけるが、ランガムは体のつくりと食事の研究の証拠でささえている',
          ['エンゲルスが化石で料理の説を証明し、ランガムはくり返しただけ', '二人は反対で、エンゲルスは火で消化が難しくなったと考えた', '二人とも食べものについて書いていない'],
          'エンゲルスは火を「半分消化された」食べものに結びつけたが、はかった数字はない。ランガムはホモ・エレクトスの小さな歯と腸、生食の人の研究を使った。古い考えは、たしかめられたときに科学になる。']],
      f: { tm: 'Example: "One bite of cooked rice: 14 chews. One bite of grilled pork: 22 chews. I ate 20 bites in about 12 minutes. A raw carrot took me 40 chews a bite, and raw rice I could not eat at all. If my whole meal were raw and tough like the carrot, it would take about 35 minutes for the same amount, and I would still get less energy from it. Wrangham’s idea made sense to me at the table."',
        tmj: '例：「ご飯ひと口は14回、焼いた豚肉は22回かんだ。20口を約12分で食べた。生のにんじんはひと口40回かかり、生の米はまったく食べられなかった。食事が全部にんじんのように生でかたかったら、同じ量に約35分かかり、しかも得られるエネルギーは少ない。ランガムの考えが、食卓で分かった。」',
        refs: ['R. Wrangham (2009), Catching Fire: How Cooking Made Us Human', 'C. Koebnick, C. Strassner, I. Hoffmann, C. Leitzmann (1999), Consequences of a long-term raw food diet on body weight and menstruation, Annals of Nutrition and Metabolism 43', 'F. Berna et al. (2012), Microstratigraphic evidence of in situ fire in the Acheulean strata of Wonderwerk Cave, PNAS 109'] },
      ...RD(src('F. Engels, "The Part Played by Labour in the Transition from Ape to Man" (written 1876)', 'F・エンゲルス『猿が人間になるについての労働の役割』（1876年に書かれた。英訳）', 'https://www.marxists.org/archive/marx/works/1876/part-played-labour/index.htm', 40,
          'Find the passage on the meat diet, fire and the domestication of animals. Copy the sentence about "half-digested" food. Which of Engels’s claims would a biologist today accept, and which come from 19th-century views?',
          '肉食・火・動物を飼うことの所をさがす。「半分消化された」食べものの文を書きうつす。エンゲルスの言うことのうち、今の生物学者がみとめるのはどれ？ 19世紀の見方から来ているのはどれ？'),
        src('L. H. Morgan, Ancient Society (1877), Part I, chapter II "Arts of Subsistence"', 'L・H・モーガン『古代社会』（1877年）第1部第2章「生活の技術」', GB(45950), 26,
          'List Morgan’s five "arts of subsistence" in order. Why does he connect fish with fire? His words "savagery" and "barbarism" are no longer used; rewrite one of his stages in neutral words.',
          'モーガンの5つの「生活の技術」を順に書き出す。なぜ魚を火と結びつける？ 「野蛮」「未開」という言葉は今は使わない。段階の一つを、かたよらない言葉で書きなおす。'),
        src('J. A. Brillat-Savarin, The Physiology of Taste (1825; English translation), Meditation XXVII "Philosophical History of the Kitchen"', 'J・A・ブリア＝サヴァラン『美味礼讃』（1825年、英訳）第27の瞑想「台所の哲学的な歴史」', GB(5434), 23,
          'Read the sections on the order of foods, the discovery of fire and baking. According to Brillat-Savarin, how did meat change when people began to cook it, and how did the spit come about?',
          '食べものの順番・火の発見・焼くことの節を読む。ブリア＝サヴァランによると、料理を始めて肉はどう変わった？ 串はどうして生まれた？'),
        tb('bi', '34.1', 'Digestive Systems', '34-1-digestive-systems', 27,
          'Compare the digestive systems of herbivores, omnivores and carnivores. Where would humans fit, and what does a shorter gut suggest about our diet?',
          '草食・雑食・肉食の動物の消化のしくみをくらべる。人はどこに入る？ 短い腸は、わたしたちの食事について何を示す？'),
        tb('bi', '34.3', 'Digestive System Processes', '34-3-digestive-system-processes', 11,
          'Follow a mouthful of food from the mouth to the large intestine. At which steps would cooking have already done part of the work?',
          'ひと口の食べものを、口から大腸まで追う。どの段階で、料理がすでに仕事の一部をしていると言える？')),
      px: [['What did Wrangham argue cooking did for human evolution?', 'It released more energy from food with less chewing and digesting, which allowed smaller teeth and gut and supported a larger brain.', 'Energy, gut, brain.'],
        ['According to Engels, which two advances came from the meat diet?', 'The harnessing of fire and the domestication of animals.', 'Fire and animals.'],
        ['Name Morgan’s five arts of subsistence in order.', 'Natural subsistence (fruits and roots), fish, farinaceous food from cultivation, meat and milk, and unlimited subsistence through field agriculture.', 'Five stages.'],
        ['According to Brillat-Savarin, why did people start to cook meat on spits?', 'Meat cooked on the coals picked up bits of coal, so they passed spits through it and held it above the fire, which led to grilling.', 'Dirty coals.'],
        ['Why do many herbivores have long and complex digestive systems (Biology 2e, 34.1)?', 'Plant material is hard to break down, so they need long guts or chambers where microbes help digest cellulose, as in the four-chambered stomach of ruminants.', 'Cellulose.'],
        ['Write a short paragraph: could you stay healthy on raw food only? Use the German study and one fact about chewing.', 'Example: "Probably not easily. In the German study, many long-term raw-food eaters became underweight. I would also have to chew for hours, as chimpanzees do, to get enough energy."', 'One study, one fact.']],
      pxj: [['ランガムは、料理が人の進化に何をしたと考えた？', 'かむ・消化する手間を少なくして食べものから多くのエネルギーを取り出し、歯と腸を小さく、脳を大きくすることをささえた。', 'エネルギー・腸・脳。'],
        ['エンゲルスによると、肉食から生まれた二つの進歩は？', '火を使うことと、動物を飼うこと。', '火と動物。'],
        ['モーガンの5つの生活の技術を順に言う。', '自然のままの食べもの（果物と根）、魚、耕して作る穀物、肉と乳、畑の農業による限りない食べもの。', '5つの段階。'],
        ['ブリア＝サヴァランによると、なぜ肉を串で焼くようになった？', '炭の上で焼くと炭のかけらがつくので、串を通して火の上にささえた。それがグリルになった。', 'よごれる炭。'],
        ['多くの草食動物の消化のしくみが長くて複雑なのはなぜ？（Biology 2e 34.1）', '植物は分解しにくいので、長い腸や、微生物がセルロースの分解を助ける部屋がいる。反すう動物の4つに分かれた胃がその例。', 'セルロース。'],
        ['短い段落で書く：生のものだけで健康でいられる？ ドイツの研究と、かむことの事実を一つ使う。', '例：「たぶん簡単ではない。ドイツの研究では、長く生食を続けた人の多くがやせすぎになった。十分なエネルギーを取るには、チンパンジーのように何時間もかむ必要もある。」', '研究1つ、事実1つ。']]
    },
    las240u2: {
      w: ['When you chew, aromas rise from the back of the mouth into the nose (retronasal smell). The tongue only reports sweet, sour and so on; the smell tells strawberry from mango.',
        null,
        'Taste buds in every taste area of the tongue respond to all the basic tastes. Differences in sensitivity between areas are small, not separate zones.',
        'A blocked nose stops aromas from reaching the smell receptors. Taste on the tongue still works, but the part of flavor that comes from smell is missing, so food seems bland.',
        'A German researcher in 1901 measured only small differences in sensitivity around the tongue. A 1942 graph by an American psychologist made them look like separate zones, and textbooks copied the "map".'],
      wj: ['かむと、香りが口のおくから鼻にのぼる（口から鼻への香り）。舌が伝えるのは甘い・すっぱいなどだけで、いちごとマンゴーを分けるのは香り。',
        null,
        '舌のどの味の場所の味らいも、すべての基本の味に反応する。場所による感じやすさの差は小さく、分かれた区画ではない。',
        '鼻がつまると、香りがにおいの受容体にとどかない。舌の味は働いているが、風味のうち香りから来る部分がなくなるので、味がうすく感じる。',
        '1901年にドイツの研究者は、舌の場所による感じやすさの小さな差をはかっただけだった。1942年にアメリカの心理学者のグラフがそれを分かれた区画のように見せ、教科書がその「地図」を写した。'],
      r: {
        1: ['A chef wants a dessert to taste fruitier without adding more sugar. Based on how flavor works, which change is most likely to help?', 'Make the fruit aroma stronger, for example with ripe fruit or grated peel, because most of flavor comes from smell',
          ['Put the sugar only on the tip of the tongue, where sweetness is tasted', 'Serve the dessert very cold so the tongue tastes more fruit', 'Add salt so the tongue finds the fruit'],
          'The tongue can only report a few basic tastes; which fruit you taste comes mostly from aroma reaching the nose from the mouth. A stronger fruit smell makes the dessert seem fruitier and even sweeter, without extra sugar.']
      },
      rj: {
        1: ['料理人が、砂糖をふやさずにデザートをもっと果物らしい味にしたい。風味のしくみから考えて、いちばん効きそうなのは？', '熟した果物やすりおろした皮などで、果物の香りを強くする。風味の多くは香りから来るから',
          ['甘さを感じる舌の先にだけ砂糖をのせる', '舌が果物の味を多く感じるよう、とても冷たくして出す', '舌が果物を見つけられるよう塩を足す'],
          '舌が伝えるのは少しの基本の味だけ。どの果物の味かは、おもに口から鼻にとどく香りで決まる。果物の香りを強くすると、砂糖をふやさなくても、もっと果物らしく、甘くさえ感じる。']
      },
      x: [['Hollingworth and Poffenberger’s The Sense of Taste (1917) reports what happens when smell is excluded. Which pairs can observers no longer tell apart by taste alone?', 'Quinine and coffee, or apple and onion',
          ['Sugar and salt', 'Lemon juice and water', 'Hot water and cold water'],
          'The authors write that observers are "much amazed" to find that by taste alone they cannot distinguish quinine from coffee or apple from onion. Bitter is bitter and sweet is sweet; what makes coffee coffee is its smell.'],
        ['A cooking-school poster quotes Brillat-Savarin (1825): the mouth is "the laboratory" and the nose "the chimney". Which modern idea does the quote fit best?', 'Flavor combines taste in the mouth with aromas that rise from the mouth into the nose',
          ['Only the nose can taste food', 'Smoke from cooking spoils the flavor of food', 'The tongue has separate zones for each taste'],
          'Brillat-Savarin wrote that taste and smell "form but one sense, of which the mouth is the laboratory and the nose the chimney." Modern research on retronasal smell says much the same: the brain builds flavor from both.']],
      xj: [['ホリングワースとポフェンバーガー『味覚』（1917年）は、においをさえぎったときに何が起こるかを書いている。味だけでは区別できなくなる組み合わせは？', 'キニーネとコーヒー、りんごとたまねぎ',
          ['砂糖と塩', 'レモン汁と水', 'お湯と冷たい水'],
          '著者は、味だけではキニーネとコーヒー、りんごとたまねぎを区別できないことに、人は「とてもおどろく」と書く。苦いものは苦く、甘いものは甘い。コーヒーをコーヒーにしているのは香り。'],
        ['料理学校のポスターが、ブリア＝サヴァラン（1825年）の言葉をのせている：口は「実験室」、鼻は「えんとつ」。今のどの考えにいちばん合う？', '風味は、口の味と、口から鼻にのぼる香りを合わせたもの',
          ['鼻だけが食べものを味わえる', '料理のけむりが味をだめにする', '舌には味ごとに分かれた区画がある'],
          'ブリア＝サヴァランは、味とにおいは「一つの感覚で、口はその実験室、鼻はそのえんとつ」と書いた。口から鼻への香りについての今の研究も、ほぼ同じことを言う。脳は両方から風味をつくる。']],
      f: { tm: 'Example: "I held my nose for the first bite of kimchi stew. I felt salt, a little sour and the heat of the chili, but it could have been any spicy soup. When I let go, the smell of fermented cabbage and garlic came in at once, and it became kimchi stew. The heat stayed the same both times, which makes sense: spiciness is pain, not smell."',
        tmj: '例：「キムチチゲの最初のひと口を、鼻をつまんで食べた。塩からさ、少しのすっぱさ、とうがらしの辛さは分かったが、どの辛いスープでもよかった。はなすと、発酵した白菜とにんにくの香りが一気に来て、キムチチゲになった。辛さはどちらも同じだった。辛さは痛みで、においではないので、なっとくできる。」',
        refs: ['D. P. Hänig (1901), Zur Psychophysik des Geschmackssinnes, Philosophische Studien 17', 'E. G. Boring (1942), Sensation and Perception in the History of Experimental Psychology', 'G. Shepherd (2006), Smell images and the flavour system in the human brain, Nature 444'] },
      ...RD(src('H. L. Hollingworth and A. T. Poffenberger, The Sense of Taste (1917), chapters I "The Qualities of Taste", III "The Sensitiveness of Taste" and V "The Sense Organ of Taste"', 'H・L・ホリングワースとA・T・ポフェンバーガー『味覚』（1917年）第1章「味の性質」・第3章「味の感じやすさ」・第5章「味の感覚器」', 'https://archive.org/details/senseoftaste00holluoft', 102,
          'In chapter I, find how Chevreul’s trick of holding the nose shows that many "tastes" are really smells. In chapter III, note how much more sensitive smell was than taste in Parker and Stabler’s test with alcohol. In chapter V, read "Determination of the Taste Areas": which parts of the mouth can taste? Does the book support a tongue map with separate zones?',
          '第1章で、鼻をつまむシュヴルールの方法が、多くの「味」が本当はにおいだと示す所をさがす。第3章で、パーカーとステイブラーのアルコールの実験で、においが味よりどれだけ感じやすかったかをメモする。第5章の「味の場所を決める」を読む：口のどこで味が分かる？ この本は、分かれた区画のある舌の地図をささえている？'),
        src('J. A. Brillat-Savarin, The Physiology of Taste (1825; English translation), Meditation II "Taste", including "Influence of Smelling on the Taste"', 'J・A・ブリア＝サヴァラン『美味礼讃』（1825年、英訳）第2の瞑想「味」（「においが味にあたえる影響」をふくむ）', GB(5434), 33,
          'Copy the sentence about the mouth as the laboratory and the nose as the chimney. Brillat-Savarin divides taste into impressions that come in order. Describe the order he gives, and test it on one bite of your next meal.',
          '口が実験室で鼻がえんとつ、という文を書きうつす。ブリア＝サヴァランは、味を順にやってくる印象に分ける。彼のあげる順番を説明し、次の食事のひと口でためす。'),
        tb('bi', '36.3', 'Taste and Smell', '36-3-taste-and-smell', 14,
          'Note how taste receptor cells and olfactory neurons detect chemicals. Why can humans tell apart far more smells than tastes?',
          '味の受容細胞と、においの神経細胞が化学物質をどう感じるかをメモする。人が味よりずっと多くのにおいを区別できるのはなぜ？'),
        tb('ps', '5.5', 'The Other Senses', '5-5-the-other-senses', 11,
          'Read the parts on taste (gustation) and smell (olfaction). How does the book describe flavor, and how long does a taste bud live?',
          '味（味覚）とにおい（嗅覚）の所を読む。この本は風味をどう説明している？ 味らいはどれくらい生きる？'),
        qp('bi', 36, 'rq', 'Answer the questions on taste and smell, then check your answers in 36.3.', '味とにおいの問いに答えてから、36.3 で答えをたしかめる。')),
      px: [['Name the five basic tastes that are widely accepted.', 'Sweet, salty, sour, bitter and umami.', 'Five.'],
        ['What is retronasal smell?', 'Smelling aromas that rise from the back of the mouth into the nose while we chew and swallow.', 'From the mouth.'],
        ['What did Chevreul’s simple trick of holding the nose show, according to Hollingworth and Poffenberger?', 'That many so-called tastes are really odors: with the nose closed, substances that seemed to have a distinctive taste lose most of it.', 'Many tastes are smells.'],
        ['According to The Sense of Taste, which parts of the mouth can taste in the average adult?', 'The upper surface of the tongue except a patch just behind the tip, the sides and tip of the tongue, and parts of the soft palate, uvula and tonsils.', 'Tongue, sides, palate.'],
        ['Where are olfactory receptor neurons, and what do odor molecules do there (Biology 2e, 36.3)?', 'In the olfactory epithelium at the top of the nasal cavity. Odor molecules dissolve in the mucus and bind to receptor proteins, which send signals to the olfactory bulb of the brain.', 'Top of the nose.'],
        ['Write a short explanation for a friend who believes the tongue map. Use one historical fact and one simple test.', 'Example: "The map came from small differences measured in 1901 that a 1942 graph turned into zones. Put a little sugar on the back of your tongue: you will taste sweet there too."', 'History plus test.']],
      pxj: [['広くみとめられている5つの基本の味は？', '甘い・塩からい・すっぱい・苦い・うま味。', '5つ。'],
        ['口から鼻への香り（レトロネーザル）とは？', 'かんだりのみこんだりするときに、口のおくから鼻にのぼる香りをかぐこと。', '口から。'],
        ['ホリングワースとポフェンバーガーによると、鼻をつまむシュヴルールの方法は何を示した？', '「味」とよばれるものの多くは本当はにおいだということ。鼻をとじると、はっきりした味がしたものも、その多くを失う。', '味の多くはにおい。'],
        ['『味覚』によると、ふつうの大人では口のどこで味が分かる？', '舌の上の面（先のすぐうしろの小さな所をのぞく）、舌のへりと先、やわらかい上あご・のどちんこ・へんとうの一部。', '舌・へり・上あご。'],
        ['においの受容神経細胞はどこにあり、においの分子はそこで何をする？（Biology 2e 36.3）', '鼻のおくの上の嗅上皮にある。においの分子は粘液にとけて受容体たんぱく質にくっつき、脳の嗅球に信号を送る。', '鼻の上のほう。'],
        ['舌の地図を信じている友だちに、短く説明を書く。歴史の事実を一つと、かんたんなためし方を一つ使う。', '例：「その地図は、1901年にはかった小さな差を、1942年のグラフが区画に見せたもの。舌のおくに砂糖を少しのせてみて。そこでも甘いと分かるよ。」', '歴史とためし方。']]
    },
    las240u3: {
      w: ['TRPV1 normally fires at dangerous heat, above about 43°C. Capsaicin opens the same receptor, so the brain reports burning although the food is not hot.',
        'The bird version of the receptor is barely affected by capsaicin. Birds swallow chili seeds whole and spread them, so the plant does not need to stop them.',
        'Capsaicin dissolves in fat, not in water. Milk or yogurt carries it away from the receptors; water just spreads it around the mouth.',
        'Mammals grind seeds with their teeth, while birds pass them whole. Capsaicin drives away the seed destroyers and leaves the seed spreaders alone.',
        null],
      wj: ['TRPV1 はふつう、43℃ほどより上の危ない熱で反応する。カプサイシンは同じ受容体をひらくので、食べものが熱くなくても、脳は「焼ける」と伝える。',
        '鳥の受容体は、カプサイシンでほとんど反応しない。鳥はとうがらしの種を丸のみして遠くに運ぶので、植物は鳥を止めなくてよい。',
        'カプサイシンは水ではなく油にとける。牛乳やヨーグルトは受容体から運び去るが、水は口の中に広げるだけ。',
        'ほ乳類は歯で種をすりつぶすが、鳥はそのまま運ぶ。カプサイシンは種をこわす動物を追いはらい、種を広げる動物はそのままにする。',
        null],
      r: {
        4: ['Suppose you want to compare the heat of two new hot sauces in the way Wilbur Scoville did in 1912. Which method follows his idea?', 'Dilute each sauce step by step in sugar water and record how much dilution is needed before tasters stop feeling the heat',
          ['Measure the temperature of each sauce with a thermometer', 'Weigh the peppers used in each sauce', 'Count the seeds in each bottle'],
          'Scoville diluted pepper extract until tasters could no longer feel any heat. The more dilution a sauce needs, the more capsaicin it has, and the higher its Scoville number. Heat here is a feeling, not a temperature.']
      },
      rj: {
        4: ['新しいホットソース二つの辛さを、1912年のスコヴィルのやり方でくらべたい。彼の考えに合う方法は？', 'それぞれのソースを砂糖水で少しずつうすめ、辛さを感じなくなるまでにどれだけうすめたかを記録する',
          ['温度計でソースの温度をはかる', 'ソースに使ったとうがらしの重さをはかる', 'びんの中の種を数える'],
          'スコヴィルは、とうがらしのエキスを、辛さを感じなくなるまでうすめた。たくさんうすめる必要があるほどカプサイシンが多く、スコヴィルの数が大きい。ここでの「熱さ」は温度ではなく感覚。']
      },
      x: [['According to the Nobel Assembly’s 2021 press release, how did the 17th-century philosopher René Descartes imagine that a foot touching a flame sends a signal to the brain?', 'Through threads that connect the skin with the brain and carry a mechanical signal',
          ['Through blood that carries the heat to the head', 'Through the eyes, which see the flame first', 'Through a special taste that the skin produces'],
          'The press release says Descartes "envisioned threads connecting different parts of the skin with the brain". Later research found specialized sensory nerves, and in the 1990s and 2000s the receptors themselves, such as TRPV1 and PIEZO.'],
        ['A chewing-gum company wants a flavor that feels cool on the tongue without being cold. According to the Nobel Prize advanced information, which receptor should its ingredient act on?', 'TRPM8, the receptor that menthol activates and that responds to cool temperatures',
          ['TRPV1, the receptor for painful heat', 'PIEZO2, the receptor for touch and pressure', 'The sweet taste receptor'],
          'The advanced information explains that the Julius and Patapoutian laboratories both found TRPM8 by assuming that menthol binds a channel activated by low temperature. Menthol tricks the cold sensor just as capsaicin tricks the heat sensor.']],
      xj: [['2021年のノーベル賞の発表によると、17世紀の哲学者デカルトは、ほのおにふれた足からどうやって脳に信号が行くと考えた？', '皮ふと脳をつなぐ糸が、機械のような信号を運ぶ',
          ['血が熱を頭に運ぶ', 'まず目がほのおを見る', '皮ふが特別な味を出す'],
          '発表は、デカルトが「皮ふのいろいろな所と脳をつなぐ糸」を考えたと書く。のちに特別な感覚の神経が見つかり、1990〜2000年代には TRPV1 や PIEZO などの受容体そのものが見つかった。'],
        ['ガムの会社が、冷たくはないのに舌がすっとする味をつくりたい。ノーベル賞の専門的な解説によると、その成分はどの受容体に働けばよい？', 'TRPM8。メントールが反応させ、すずしい温度に反応する受容体',
          ['TRPV1。痛いほどの熱の受容体', 'PIEZO2。さわる・おす感覚の受容体', '甘い味の受容体'],
          '解説は、ジュリアスとパタプティアンの研究室が、メントールは低い温度で働くチャネルにくっつくと考えて、どちらも TRPM8 を見つけたと説明する。カプサイシンが熱の感覚をだますように、メントールは冷たさの感覚をだます。']],
      f: { tm: 'Example: "I ate tteokbokki. I felt the heat first on my lips and the tip of my tongue, then at the back of my throat. My nose started running and my eyes watered a little. My forehead was sweating, which the Nobel information calls gustatory sweating. The burn was strongest where the skin is thinnest, so I think the heat sensors there are closest to the surface."',
        tmj: '例：「トッポッキを食べた。最初にくちびると舌の先、次にのどのおくで辛さを感じた。鼻水が出て、目も少しうるんだ。ひたいに汗が出た。ノーベル賞の解説で『味の汗』とよばれるもの。皮ふがいちばんうすい所でいちばん焼けたので、そこでは熱のセンサーが表面に近いのだと思う。」',
        refs: ['M. Caterina, M. Schumacher, M. Tominaga, T. Rosen, J. Levine, D. Julius (1997), The capsaicin receptor: a heat-activated ion channel in the pain pathway, Nature 389', 'J. Tewksbury, G. Nabhan (2001), Directed deterrence by capsaicin in chillies, Nature 412', 'P. Rozin et al. (2013), Glad to be sad, and other examples of benign masochism, Judgment and Decision Making 8'] },
      ...RD(src('The Nobel Assembly at Karolinska Institutet (2021), press release: The Nobel Prize in Physiology or Medicine 2021 (receptors for temperature and touch)', 'カロリンスカ研究所ノーベル会議（2021年）発表「2021年ノーベル生理学・医学賞」（温度とさわる感覚の受容体）', 'https://www.nobelprize.org/prizes/medicine/2021/press-release/', 11,
          'Write down what David Julius used to find the heat sensor and what Ardem Patapoutian used to find the touch sensor. Copy one sentence that explains why the discoveries matter.',
          'ジュリアスが熱のセンサーを見つけるのに何を使ったか、パタプティアンがさわる感覚のセンサーを見つけるのに何を使ったかを書く。発見がなぜ大切かを説明する文を一つ書きうつす。'),
        src('Nobel Committee for Physiology or Medicine (2021), Scientific background: Discoveries of receptors for temperature and touch (main text, before the references)', 'ノーベル生理学・医学賞委員会（2021年）「科学的な背景：温度とさわる感覚の受容体の発見」（本文、文献の前まで）', 'https://www.nobelprize.org/uploads/2021/10/advanced-medicine-2021.pdf', 50,
          'Read the prelude on capsaicin and the discovery of TRPV1, then the part on menthol and TRPM8. Draw a simple diagram: chemical, receptor, temperature range, feeling. Skip the details of the experiments if they are too technical, but keep the logic of the screen.',
          'カプサイシンの前置きと TRPV1 の発見、次にメントールと TRPM8 の所を読む。かんたんな図をかく：化学物質・受容体・温度のはんい・感じ方。実験のくわしい所がむずかしければとばしてよいが、さがし方の筋道はつかむ。'),
        tb('bi', '36.2', 'Somatosensation', '36-2-somatosensation', 14,
          'List the kinds of somatosensory receptors. Which kind responds to painful heat, and why is pain useful to an animal?',
          '体の感覚の受容体の種類を書き出す。痛いほどの熱に反応するのはどれ？ 痛みは動物にとってなぜ役に立つ？'),
        qp('bi', 36, 'ct', 'Answer two questions in writing before checking the text again.', '2問を書いて答えてから、本文を見なおす。')),
      px: [['What does capsaicin bind to, and what does that receptor normally detect?', 'TRPV1, a receptor on nerve endings that normally detects painful heat, above about 43°C.', 'Heat sensor.'],
        ['How did David Julius’s team find the capsaicin receptor?', 'They made a library of genes active in sensory neurons and tested them in cells that normally ignore capsaicin, until one gene made the cells respond.', 'Gene screen.'],
        ['What did Ardem Patapoutian discover?', 'PIEZO1 and PIEZO2, ion channels that open when cells are pressed or stretched, which give us touch and the sense of body position.', 'Pressure.'],
        ['What is "gustatory sweating", according to the Nobel advanced information?', 'Sweating of the head when hot peppers touch the mouth or lips, described in studies from the 1950s.', 'Sweaty forehead.'],
        ['Name the main kinds of somatosensory receptors (Biology 2e, 36.2).', 'Mechanoreceptors for touch and pressure, thermoreceptors for temperature, and nociceptors for pain; proprioceptors also tell body position.', 'Touch, temperature, pain.'],
        ['Write a short paragraph: why do you think people enjoy spicy food although it hurts? Use Rozin’s idea of benign masochism.', 'Example: "Spicy food sets off an alarm that my body knows is not real danger, like a roller coaster. The thrill and the relief afterward feel good, and eating it with friends makes it a game."', 'Safe alarm.']],
      pxj: [['カプサイシンは何にくっつく？ その受容体はふつう何を感じる？', 'TRPV1。神経の先にあり、ふつうは43℃ほどより上の痛いほどの熱を感じる。', '熱のセンサー。'],
        ['ジュリアスのチームは、カプサイシンの受容体をどうやって見つけた？', '感覚の神経細胞で働く遺伝子を集め、ふつうはカプサイシンに反応しない細胞に入れてためし、細胞が反応するようになる遺伝子を一つ見つけた。', '遺伝子さがし。'],
        ['パタプティアンは何を見つけた？', 'PIEZO1 と PIEZO2。細胞がおされたりのびたりするとひらくイオンチャネルで、さわる感覚と体の位置の感覚をつくる。', 'おす力。'],
        ['ノーベル賞の解説の「味の汗（gustatory sweating）」とは？', 'とうがらしが口やくちびるにふれると頭に汗が出ること。1950年代の研究で書かれた。', 'ひたいの汗。'],
        ['体の感覚のおもな受容体の種類は？（Biology 2e 36.2）', 'さわる・おす感覚の機械受容体、温度の温度受容体、痛みの侵害受容体。体の位置を伝える受容体もある。', 'さわる・温度・痛み。'],
        ['短い段落で書く：痛いのに辛いものを楽しむのはなぜだと思う？ ロジンの「安全な自虐」の考えを使う。', '例：「辛いものは、本当は危なくないと体が知っている警報を鳴らす。ジェットコースターのように、どきどきとあとのほっとする感じが楽しい。友だちと食べるとゲームにもなる。」', '安全な警報。']]
    },
    las240u4: {
      w: ['Pasteur showed that fermentation is the work of living microbes, and that each kind of microbe gives its own products: alcohol from yeast, lactic acid from certain bacteria.',
        'Koji mold is the starting point of soy sauce, miso, sake and rice vinegar. Chocolate, coffee and bread use other microbes or none at all.',
        'Microbes in fermentation make acids and alcohol. These stop many harmful bacteria from growing, so fermented food keeps for months without a refrigerator.',
        'Yeast eats sugar and releases carbon dioxide. The gas is trapped in the dough as bubbles, so the bread rises; lactic acid comes from bacteria, not from yeast.',
        null],
      wj: ['パスツールは、発酵が生きた微生物の働きで、微生物の種類ごとにできるものがちがう（酵母からアルコール、ある細菌から乳酸）ことを示した。',
        '麹かびは、しょうゆ・みそ・酒・米酢のもと。チョコレート・コーヒー・パンは別の微生物を使うか、使わない。',
        '発酵の微生物は酸とアルコールをつくる。それが多くの悪い細菌がふえるのをおさえるので、発酵した食べものは冷蔵庫なしで何か月ももつ。',
        '酵母は糖を食べて二酸化炭素を出す。そのガスが生地の中に泡としてとじこめられるので、パンがふくらむ。乳酸をつくるのは細菌で、酵母ではない。',
        null],
      r: {
        4: ['A brewer has steamed rice, but yeast cannot turn starch into alcohol directly. Based on how koji works, which step should come first?', 'Add koji (or Korean nuruk), whose enzymes break the starch into sugar that the yeast can then ferment',
          ['Add salt so that the starch dissolves into alcohol', 'Freeze the rice so that the starch turns into sugar', 'Add vinegar so that the yeast learns to eat starch'],
          'Koji breaks starch into sugar and proteins into savory amino acids. In sake, makgeolli and rice vinegar, this sugar then feeds yeast or bacteria. The mold does the first step that yeast cannot do.']
      },
      rj: {
        4: ['酒をつくる人が米をむしたが、酵母はでんぷんをそのままアルコールにできない。麹の働きから考えて、最初にすることは？', '麹（韓国ならヌルク）を入れる。その酵素がでんぷんを糖に分け、それを酵母が発酵させられる',
          ['でんぷんがアルコールにとけるよう塩を入れる', 'でんぷんが糖になるよう米をこおらせる', '酵母がでんぷんを食べられるよう酢を入れる'],
          '麹はでんぷんを糖に、たんぱく質をうま味のアミノ酸に分ける。酒・マッコリ・米酢では、その糖を酵母や細菌が食べる。酵母にできない最初の一歩を、かびがする。']
      },
      x: [['In the author’s preface to Studies on Fermentation (dated 1876; English translation 1879), why did Louis Pasteur say he began his research on beer?', 'After the war of 1870, he wanted to improve French brewing, an industry in which he believed France was surpassed by Germany',
          ['A brewery paid him to prove that beer was healthy', 'He wanted to show that fermentation is caused by the Moon', 'He had retired and brewing was his hobby'],
          'Pasteur writes, "Our misfortunes inspired me with the idea of these researches," and names the war of 1870. He hoped for a brewing process "independent of season and locality" that would keep beer from spoiling. Science and national pride were mixed together.'],
        ['In chapter VI of Studies on Fermentation, which two "singular properties" does Pasteur give for the alcoholic ferments (yeasts)?', 'They can live without air, that is, without oxygen, and they can break down an amount of sugar far out of proportion to their own weight',
          ['They glow in the dark and grow only in summer', 'They need strong sunlight and cannot live in liquid', 'They turn alcohol back into sugar'],
          'Pasteur writes that yeasts "can live without air, that is, without oxygen", and cause decomposition "out of all proportion to the weight of their own substance". This is why biology books still describe fermentation as a way of getting energy without oxygen.']],
      xj: [['『発酵の研究』（序文は1876年、英訳は1879年）の著者の序文で、パスツールはビールの研究を始めた理由を何と言っている？', '1870年の戦争のあと、フランスがドイツにおくれていると考えたビールづくりをよくしたかった',
          ['ビール会社にお金をもらい、ビールが体によいと示すため', '発酵が月のせいだと示すため', '引退して、ビールづくりがしゅみだったため'],
          'パスツールは「わたしたちの不幸が、この研究を思いつかせた」と書き、1870年の戦争をあげる。季節と土地に左右されず、ビールがくさらないつくり方を求めた。科学と国の誇りがまざっていた。'],
        ['『発酵の研究』第6章で、パスツールはアルコール発酵の酵母の「ふしぎな性質」を二つあげる。何と何？', '空気、つまり酸素なしで生きられることと、自分の重さとくらべものにならないほど多くの糖を分解できること',
          ['暗いところで光り、夏だけふえる', '強い日光がいり、液体の中では生きられない', 'アルコールを糖にもどす'],
          'パスツールは、酵母は「空気なしで、つまり酸素なしで生きられる」、そして「自分の体の重さとくらべものにならない」ほど分解すると書く。だから今の生物の本も、発酵を酸素なしでエネルギーを得るしくみと説明する。']],
      f: { tm: 'Example: "In my kitchen I found nine foods made with microbes: soy sauce, doenjang, gochujang, kimchi, vinegar, bread, yogurt, cheese slices and a bottle of makgeolli. Five of them use koji or nuruk molds, three use bacteria that make lactic acid, and bread and makgeolli use yeast. Almost every meal I eat has an invisible cook in it."',
        tmj: '例：「台所で、微生物がつくった食べものを9つ見つけた。しょうゆ・テンジャン・コチュジャン・キムチ・酢・パン・ヨーグルト・スライスチーズ・マッコリ。5つは麹やヌルクのかび、3つは乳酸をつくる細菌、パンとマッコリは酵母を使う。わたしの食事には、ほとんどいつも目に見えない料理人がいる。」',
        refs: ['L. Pasteur (1876), Études sur la bière (English: Studies on Fermentation, 1879)', 'M. Machida et al. (2005), Genome sequencing and analysis of Aspergillus oryzae, Nature 438', 'S. E. Katz (2012), The Art of Fermentation'] },
      ...RD(src('L. Pasteur, Studies on Fermentation: The Diseases of Beer (English translation by F. Faulkner and D. C. Robb, 1879), author’s preface and chapter VI § I "On the Relations existing between Oxygen and Yeast", up to his reply to Schützenberger', 'L・パスツール『発酵の研究：ビールの病気』（英訳1879年）著者の序文と第6章第1節「酸素と酵母の関係」（シュッツェンベルジェへの答えまで）', GB(63355), 55,
          'In the preface, note why Pasteur started this work. In chapter VI, copy the two "singular properties" of yeast, then explain his reasoning about wine made in closed vats with little oxygen. Which of his claims are still in biology books today?',
          '序文で、パスツールがこの研究を始めた理由をメモする。第6章で酵母の二つの「ふしぎな性質」を書きうつし、酸素の少ないとじたおけでつくるワインについての考えの筋道を説明する。今も生物の本にのっているのはどの主張？'),
        tb('mi', '8.4', 'Fermentation', '8-4-fermentation', 13,
          'List the main kinds of fermentation and their products (lactic acid, alcohol and others). Which ones are used to make yogurt, kimchi, bread and soy sauce?',
          'おもな発酵の種類と、できるもの（乳酸・アルコールなど）を書き出す。ヨーグルト・キムチ・パン・しょうゆには、どれが使われる？'),
        tb('bi', '7.5', 'Metabolism without Oxygen', '7-5-metabolism-without-oxygen', 7,
          'Explain why a cell that ferments gets much less energy from sugar than a cell that uses oxygen. What does this mean for the amount of sugar yeast must break down?',
          '発酵する細胞は、酸素を使う細胞より、糖から得るエネルギーがずっと少ない。なぜ？ それは酵母が分解しなければならない糖の量について何を意味する？'),
        qp('bi', 7, 'ct', 'Answer one question on fermentation or metabolism without oxygen in writing.', '発酵か、酸素なしの代謝の問いに一つ書いて答える。'),
        [['OpenStax Microbiology, Chapter 8 Critical Thinking', 'https://openstax.org/books/microbiology/pages/8-critical-thinking', 10, 'Answer two questions in writing before checking the text again.', 'tb'],
          ['OpenStax Microbiology 第8章「Critical Thinking」（英語）', 'https://openstax.org/books/microbiology/pages/8-critical-thinking', 10, '2問を書いて答えてから、本文を見なおす。', 'tb']]),
      px: [['What did Louis Pasteur show about fermentation?', 'That it is caused by living microbes, and that different microbes produce different products.', 'Living microbes.'],
        ['Why does yeast break down so much sugar compared with its own weight?', 'Without oxygen it gets only a little energy from each sugar molecule, so it must process a great deal of sugar to live.', 'Little energy each time.'],
        ['What does lactic acid fermentation produce, and which foods use it?', 'Lactic acid, which makes food sour and safer; it is used for yogurt, kimchi, sauerkraut and many pickles.', 'Sour foods.'],
        ['What does koji do in making soy sauce or miso?', 'Its enzymes break starch into sugar and proteins into amino acids, which give the savory taste and feed other microbes.', 'Enzymes.'],
        ['Why did Pasteur want a brewing process "independent of season and locality"?', 'Because beer often spoiled, and brewers relied on costly cooling; he wanted beer that would keep anywhere, at any time of year.', 'No spoiling.'],
        ['Write a short paragraph: choose one fermented food you eat and explain what the microbes do and why the food keeps longer.', 'Example: "Kimchi: lactic acid bacteria eat the sugars in the cabbage and make lactic acid. The sour acid stops many harmful bacteria, so kimchi keeps for months and its flavor deepens."', 'Microbe, product, keeping.']],
      pxj: [['パスツールは発酵について何を示した？', '生きた微生物が起こすことと、微生物によってできるものがちがうこと。', '生きた微生物。'],
        ['酵母が自分の重さにくらべてとても多くの糖を分解するのはなぜ？', '酸素がないと、糖1つから少しのエネルギーしか得られないので、生きるにはたくさんの糖を処理しなければならないから。', '1回は少しのエネルギー。'],
        ['乳酸発酵では何ができる？ どんな食べものに使われる？', '乳酸。食べものをすっぱく、安全にする。ヨーグルト・キムチ・ザワークラウト・多くのつけものに使う。', 'すっぱい食べもの。'],
        ['しょうゆやみそづくりで、麹は何をする？', 'その酵素がでんぷんを糖に、たんぱく質をアミノ酸に分け、うま味を出し、ほかの微生物のえさにもなる。', '酵素。'],
        ['パスツールが「季節と土地に左右されない」ビールづくりを求めたのはなぜ？', 'ビールはよくくさり、高い冷やす方法にたよっていたので、いつでもどこでももつビールがほしかったから。', 'くさらない。'],
        ['短い段落で書く：食べている発酵食品を一つえらび、微生物が何をするか、なぜ長もちするかを説明する。', '例：「キムチ：乳酸菌が白菜の糖を食べて乳酸をつくる。すっぱい酸が多くの悪い細菌をおさえるので、キムチは何か月ももち、味が深くなる。」', '微生物・できるもの・長もち。']]
    },
    las240u5: {
      w: ['Like other mammals, most humans stop making lactase after weaning. Lifelong lactase is the newer pattern, found mainly in some milk-drinking populations.',
        'Lactase persistence helps only where fresh milk is available. In dairying cultures, adults who could digest milk got more food and nutrients, survived and had more children, so the gene variant spread.',
        'In cheese and yogurt, microbes have already eaten much of the lactose. So there is little left for a person without lactase to digest.',
        null,
        'The pots have holes like a cheese strainer, and chemical analysis found milk fat in them. So people were making cheese, which has less lactose, about 7,000 years ago.'],
      wj: ['ほかのほ乳類と同じく、多くの人は乳ばなれのあとラクターゼをつくらなくなる。一生ラクターゼをつくるのは新しい型で、おもに乳を飲む一部の人々に見られる。',
        'ラクターゼが続くことは、新しい乳がある所でだけ役に立つ。乳を利用する文化では、乳を消化できる大人が多くの食べものと栄養を得て生きのび、子どもを多く残したので、その遺伝子の変化が広がった。',
        'チーズやヨーグルトでは、微生物がもう乳糖の多くを食べている。だからラクターゼのない人が消化しなければならない分は少ない。',
        null,
        'つぼにはチーズのこし器のような穴があり、化学の分析で乳の脂が見つかった。約7000年前に、乳糖の少ないチーズをつくっていたことになる。'],
      r: {
        3: ['A student from Korea gets gas and stomach pain after a large milk latte, but feels fine after eating cheese. Which explanation fits best?', 'Like most adults, the student makes little lactase, so gut bacteria ferment the lactose in the milk, while cheese has little lactose left',
          ['Cheese has more lactose than milk, and lactose protects the stomach', 'Coffee is the only cause; milk never matters', 'The student is allergic to every food made from milk'],
          'Without lactase, lactose reaches the large intestine, where bacteria eat it and make gas. Cheese is made with microbes that have already eaten most of the lactose, so it causes far less trouble.']
      },
      rj: {
        3: ['韓国から来た学生が、大きな牛乳入りラテのあとはおなかがはってお腹が痛くなるが、チーズを食べても平気。いちばん合う説明は？', '多くの大人と同じくラクターゼが少ないので、牛乳の乳糖を腸の細菌が発酵させる。チーズには乳糖がほとんど残っていない',
          ['チーズは牛乳より乳糖が多く、乳糖が胃を守る', '原因はコーヒーだけで、牛乳は関係ない', 'その学生は、乳からできた食べものすべてのアレルギー'],
          'ラクターゼがないと、乳糖は大腸までとどき、細菌が食べてガスをつくる。チーズは、微生物が乳糖の多くをもう食べたものなので、ずっと問題が少ない。']
      },
      x: [['According to Itan and colleagues’ 2009 study, where and when did the main European lactase-persistence variant (−13,910*T) first come under natural selection?', 'Among dairying farmers about 7,500 years ago, in a region between the central Balkans and central Europe',
          ['Among hunters in Scandinavia about 40,000 years ago', 'Among rice farmers in East Asia about 2,000 years ago', 'In Britain after the year 1500'],
          'Using computer simulations and data on gene frequencies and farming dates, the authors infer selection about 7,500 years ago between the central Balkans and central Europe, possibly with the spread of the early farming culture called Linearbandkeramik.'],
        ['A newspaper claims that northern Europeans digest milk because they needed its vitamin D in dark winters. What did Itan and colleagues’ model suggest?', 'Selection for lactase persistence was not stronger in northern latitudes because of vitamin D, so the study does not support the claim',
          ['The study proved the vitamin D explanation', 'The study found that milk has no vitamin D', 'The study said lactase persistence began in Africa only'],
          'The authors write that natural selection favoring the variant "was not higher in northern latitudes through an increased requirement for dietary vitamin D". The high frequency in the north may come from where and when dairying farmers spread instead.']],
      xj: [['イタンらの2009年の研究によると、ヨーロッパのおもなラクターゼ持続の変化（−13,910*T）が自然選択を受けはじめたのは、いつ・どこ？', '約7500年前、バルカン半島の中部と中央ヨーロッパのあいだの地域で、乳を利用する農民のあいだで',
          ['約4万年前、スカンジナビアの狩りをする人々のあいだで', '約2000年前、東アジアの米をつくる人々のあいだで', '1500年よりあとのイギリスで'],
          '著者は、コンピューターのシミュレーションと、遺伝子の割合・農業が来た年のデータから、約7500年前のバルカン中部と中央ヨーロッパのあいだでの選択を推定する。線帯文土器とよばれる初期の農業文化の広がりと関係するかもしれない。'],
        ['新聞が「北ヨーロッパの人が牛乳を消化できるのは、暗い冬に乳のビタミンDが必要だったから」と書いた。イタンらのモデルは何を示した？', 'ビタミンDのせいで北のほうでラクターゼ持続の選択が強かったわけではない。だからこの研究はその主張をささえない',
          ['研究はビタミンDの説明を証明した', '研究は乳にビタミンDがないことを見つけた', '研究はラクターゼ持続がアフリカだけで始まったと言った'],
          '著者は、この変化を有利にした自然選択は「ビタミンDがより必要だったために、北で強かったわけではない」と書く。北で割合が高いのは、乳を利用する農民がいつどこに広がったかによるのかもしれない。']],
      f: { tm: 'Example: "I asked three people. My father gets a stomachache from a glass of milk but eats cheese and yogurt every day without trouble. My mother drinks milk in coffee but only a little. My younger brother drinks a whole glass and is fine, at least for now. Two of three match the lecture: milk causes trouble, fermented milk does not. My brother may still be producing some lactase, or he may become more sensitive as he gets older."',
        tmj: '例：「3人にきいた。父は牛乳1ぱいでお腹が痛くなるが、チーズとヨーグルトは毎日食べても平気。母はコーヒーに少しだけ牛乳を入れる。弟は1ぱい飲んでも、今は平気。3人中2人が授業と同じ：牛乳は問題になり、発酵した乳は大丈夫。弟はまだラクターゼを少しつくっているのかもしれないし、年をとると敏感になるかもしれない。」',
        refs: ['Y. Itan, A. Powell, M. Beaumont, J. Burger, M. Thomas (2009), The origins of lactase persistence in Europe, PLoS Computational Biology 5', 'M. Salque et al. (2012), Earliest evidence for cheese making in the sixth millennium BC in northern Europe, Nature 493', 'S. Tishkoff et al. (2007), Convergent adaptation of human lactase persistence in Africa and Europe, Nature Genetics 39'] },
      ...RD(src('Y. Itan, A. Powell, M. Beaumont, J. Burger and M. Thomas (2009), "The Origins of Lactase Persistence in Europe", PLoS Computational Biology: abstract, author summary, introduction and discussion', 'Y・イタンほか（2009年）「ヨーロッパのラクターゼ持続の起源」（PLoS Computational Biology）の要旨・著者のまとめ・はじめに・考察', 'https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1000491', 45,
          'Write down how often lactase persistence is found in eastern and southern Europe, central and western Europe, and the British Isles and Scandinavia. Then explain "gene-culture coevolution" in your own words, and note what the authors conclude about vitamin D.',
          '東・南ヨーロッパ、中央・西ヨーロッパ、イギリス諸島とスカンジナビアで、ラクターゼ持続がどれくらいの割合か書き出す。「遺伝子と文化の共進化」を自分の言葉で説明し、ビタミンDについての著者の結論をメモする。'),
        tb('bi', '19.1', 'Population Evolution', '19-1-population-evolution', 12,
          'Read about allele frequencies and natural selection. Use these terms to explain how the lactase-persistence variant could rise from rare to common in a few thousand years.',
          'アレル（対立遺伝子）の割合と自然選択を読む。その言葉を使って、ラクターゼ持続の変化が数千年でめずらしいものからふつうのものになりうることを説明する。'),
        tb('ap', '23.7', 'Chemical Digestion and Absorption: A Closer Look', '23-7-chemical-digestion-and-absorption-a-closer-look', 20,
          'Find where lactase works in the digestive tract and what it splits lactose into. What happens to sugars that are not broken down and absorbed?',
          'ラクターゼが消化管のどこで働き、乳糖を何に分けるかをさがす。分解・吸収されない糖はどうなる？'),
        qp('bi', 19, 'rq', 'Answer the questions on natural selection and allele frequency.', '自然選択とアレルの割合の問いに答える。'),
        [['OpenStax Introduction to Anthropology, 14.2 A Biocultural Approach to Food', 'https://openstax.org/books/introduction-anthropology/pages/14-2-a-biocultural-approach-to-food', 20, 'Read "Food and the Biocultural Approach" and "Subsistence and Biocultural Adaptation". Use the biocultural approach to explain lactase persistence: which part is biology, and which part is culture?', 'tb'],
          ['OpenStax Introduction to Anthropology 14.2「食べものへの生物文化的なアプローチ」（英語）', 'https://openstax.org/books/introduction-anthropology/pages/14-2-a-biocultural-approach-to-food', 20, '「食べものと生物文化的なアプローチ」と「生業と生物文化的な適応」を読む。この考え方でラクターゼ持続を説明する：どこが生物で、どこが文化？', 'tb']]),
      px: [['What does lactase do, and when do most mammals stop making it?', 'It breaks the milk sugar lactose into simpler sugars that can be absorbed; most mammals stop making it after weaning.', 'After weaning.'],
        ['Roughly what share of adults worldwide have reduced lactase, and what is the share often estimated for East Asia?', 'Around two thirds worldwide, and often over 90 percent in East Asia.', 'Two numbers.'],
        ['What is gene-culture coevolution? Use milk as the example.', 'Culture and genes change each other: keeping animals for milk made the ability to digest it valuable, so the gene spread, and lactase-persistent people kept more dairy animals.', 'Both directions.'],
        ['In which places outside Europe did separate mutations for lactase persistence arise?', 'Among cattle-herding peoples in East Africa and in the Middle East.', 'Herders.'],
        ['According to Anatomy and Physiology 2e (23.7), what does lactase split lactose into?', 'Glucose and galactose.', 'Two sugars.'],
        ['Write a short paragraph explaining to a friend why their stomach hurts after milk but not after yogurt.', 'Example: "Like most adults, you probably make little lactase. In milk, the lactose reaches gut bacteria, which make gas. In yogurt, microbes have already eaten much of the lactose."', 'Lactase plus microbes.']],
      pxj: [['ラクターゼは何をする？ 多くのほ乳類はいつそれをつくらなくなる？', '乳の糖（乳糖）を、吸収できるもっと小さな糖に分ける。多くのほ乳類は乳ばなれのあとにつくらなくなる。', '乳ばなれのあと。'],
        ['世界の大人のどれくらいがラクターゼが少ない？ 東アジアではよくどれくらいと見つもられる？', '世界で約3分の2、東アジアではよく90％以上。', '数字2つ。'],
        ['遺伝子と文化の共進化とは？ 乳を例にする。', '文化と遺伝子がたがいを変える：乳のために動物を飼うと乳を消化する力が役に立ち遺伝子が広がり、その人々はさらに乳の動物を飼った。', '両方向。'],
        ['ヨーロッパ以外で、ラクターゼ持続の別の突然変異が生まれたのはどこ？', '東アフリカと中東の、牛を飼う人々のあいだ。', '牧畜の人々。'],
        ['Anatomy and Physiology 2e（23.7）によると、ラクターゼは乳糖を何に分ける？', 'グルコースとガラクトース。', '2つの糖。'],
        ['友だちに、牛乳ではお腹が痛くなるのにヨーグルトでは平気な理由を、短い段落で説明する。', '例：「たぶん多くの大人と同じで、ラクターゼが少ない。牛乳だと乳糖が腸の細菌にとどき、ガスができる。ヨーグルトでは微生物が乳糖の多くをもう食べている。」', 'ラクターゼと微生物。']]
    },
    las240u6: {
      w: ['For Douglas, "dirt" is not about germs. Something seems unclean when it falls between or across the categories a society uses to order the world.',
        'Leviticus defines clean land animals by two marks: split hooves and chewing the cud. The pig has only the first, so it breaks the category, which in Douglas’s reading makes it unclean.',
        'Shared food rules let members eat together with confidence and set them apart from others. They build belonging inside the group and a boundary around it.',
        null,
        'Korean temple cuisine avoids five pungent vegetables, including garlic and green onion. Monks believed these stirred up anger and desire, which would disturb meditation.'],
      wj: ['ダグラスにとって「よごれ」はばい菌の話ではない。社会が世界を整理する区分のあいだに落ちたり、区分をまたいだりするものが、けがれて見える。',
        'レビ記は、食べてよい陸の動物を二つのしるしで決める：ひづめが割れていることと、反すうすること。豚は一つめしかないので区分にあわず、ダグラスの読み方ではけがれたものになる。',
        '同じ食べものの決まりがあると、仲間は安心していっしょに食べられ、ほかの人と区別される。中のつながりと、まわりの線を同時につくる。',
        null,
        '韓国の寺の料理は、にんにくやねぎなど5つの香りの強い野菜をさける。僧はそれが怒りと欲を起こし、修行のじゃまになると考えた。'],
      r: {
        3: ['A camel chews the cud, but its hoof is not split like a cow’s. Using Douglas’s reading of the categories in Leviticus, how would it be classed?', 'Unclean, because it has only one of the two marks that define a clean land animal',
          ['Clean, because chewing the cud is enough', 'Clean, because it can live in the desert', 'Neither, because the rules only cover pigs'],
          'Clean land animals must both split the hoof and chew the cud. Like the pig, the camel has only one of the two marks, so it does not fit the category. Leviticus in fact lists the camel as unclean for this reason.']
      },
      rj: {
        3: ['らくだは反すうするが、ひづめは牛のように割れていない。ダグラスのレビ記の区分の読み方では、どう分けられる？', 'けがれた動物。食べてよい陸の動物を決める二つのしるしのうち、一つしかないから',
          ['食べてよい。反すうすれば十分だから', '食べてよい。さばくで生きられるから', 'どちらでもない。決まりは豚だけのものだから'],
          '食べてよい陸の動物は、ひづめが割れていて、しかも反すうしなければならない。豚と同じく、らくだは二つのしるしの一つしかないので、区分にあわない。じっさいレビ記は、この理由でらくだをけがれた動物にあげている。']
      },
      x: [['Which vegetables do the Laws of Manu (chapter V, verse 5, in Bühler’s 1886 translation) declare unfit to be eaten by "twice-born" men?', 'Garlic, leeks, onions and mushrooms',
          ['Rice, wheat and barley', 'Mangoes and bananas', 'Beans and lentils'],
          'Manu V.5 reads: "Garlic, leeks and onions, mushrooms and (all plants), springing from impure (substances), are unfit to be eaten by twice-born men." Indian and Korean Buddhist traditions both treat strong-smelling alliums as a problem, for different stated reasons.'],
        ['In his Additional Note on "Holiness, Uncleanness and Taboo", how does William Robertson Smith describe Semitic rules against eating certain animals, such as the pig?', 'They belong to a doubtful ground between the unclean and the holy, because holiness and uncleanness both grew out of taboo',
          ['They were simple health rules against diseases from meat', 'They were invented to keep meat prices high', 'They had no religious meaning at all'],
          'Robertson Smith writes that such prohibitions belong "to a sort of doubtful ground between the unclean and the holy", and that holy and unclean things are "in their origin indistinguishable". Douglas later took a different path, explaining uncleanness through categories.']],
      xj: [['『マヌ法典』第5章5節（ビューラーの1886年の英訳）は、「再生族（二度生まれた者）」の男性が食べるのにふさわしくない野菜をどれとしている？', 'にんにく・ポロねぎ・たまねぎ・きのこ',
          ['米・小麦・大麦', 'マンゴーとバナナ', '豆とレンズ豆'],
          'マヌ法典5章5節：「にんにく、ポロねぎとたまねぎ、きのこ、そして不浄なものから生える（すべての植物）は、再生族の男性が食べるのにふさわしくない」。インドと韓国の仏教の伝統は、理由はちがうが、どちらも香りの強いねぎの仲間を問題にする。'],
        ['ロバートソン・スミスは補注「聖・不浄・タブー」で、豚のような動物を食べるのを禁じるセム系の決まりをどう説明する？', '不浄と聖のあいだのあいまいな所にある。聖も不浄もタブーから生まれたから',
          ['肉の病気をふせぐ、ただの健康の決まりだった', '肉の値段を高くたもつために作られた', '宗教の意味はまったくなかった'],
          'ロバートソン・スミスは、そうした禁止は「不浄と聖のあいだの、あいまいな所」にあり、聖なるものと不浄なものは「起源では区別できない」と書く。のちにダグラスは別の道をとり、不浄を区分で説明した。']],
      f: { tm: 'Example: "I would not eat dog meat, although it is safe and was eaten in Korea in the past. The rule did not come from religion. It came from my family keeping dogs as pets, from news stories, and from friends who think of dogs as family members. In Douglas’s terms, a dog is in the category \'family\', not \'food\', so eating it feels wrong. The rule changed within one generation in Korea, which shows food rules are not fixed."',
        tmj: '例：「犬の肉は、安全で、昔は韓国でも食べられていたが、わたしは食べない。この決まりは宗教から来たのではない。家で犬を飼っていたこと、ニュース、犬を家族と思う友だちから来た。ダグラスの言い方なら、犬は『食べもの』ではなく『家族』の区分にあるので、食べるのはおかしく感じる。韓国ではこの決まりが一世代で変わった。食べものの決まりは固定していないと分かる。」',
        refs: ['M. Douglas (1966), Purity and Danger: An Analysis of Concepts of Pollution and Taboo, ch. 3 "The Abominations of Leviticus"', 'M. Harris (1985), Good to Eat: Riddles of Food and Culture', 'W. Robertson Smith (1889; 3rd ed. 1927), Lectures on the Religion of the Semites'] },
      ...RD(src('W. Robertson Smith, Lectures on the Religion of the Semites (3rd ed., 1927), Additional Note B "Holiness, Uncleanness and Taboo"', 'W・ロバートソン・スミス『セム族の宗教』（1927年の第3版）補注B「聖・不浄・タブー」', 'https://archive.org/details/lecturesonreligi0000smit_p1y2', 31,
          'List three examples Robertson Smith gives to show that holy and unclean things "have this in common". Copy his sentence about the pig. Then compare his explanation with Douglas’s: what does each one think a food rule is for?',
          '聖なるものと不浄なものに「共通すること」を示す例を3つ書き出す。豚についての文を書きうつす。それからダグラスの説明とくらべる：それぞれ、食べものの決まりは何のためにあると考えている？'),
        src('The Laws of Manu, chapter V, verses 1–56 "Lawful and Forbidden Food" (trans. G. Bühler, Sacred Books of the East 25, 1886)', '『マヌ法典』第5章1〜56節「食べてよいもの・いけないもの」（G・ビューラー英訳、『東方聖典』第25巻、1886年）', 'https://archive.org/details/lawsofmanu00manuuoft', 20,
          'Make two lists: foods forbidden and the reasons given. Find the play on the word for "flesh" (verse 55) and the last verse on eating meat (56). Which rules are about purity, and which about not harming living beings?',
          '二つの表をつくる：禁じられた食べものと、あげられた理由。「肉」という言葉のしゃれ（55節）と、肉を食べることについての最後の節（56節）をさがす。きよさの決まりはどれで、生きものを傷つけない決まりはどれ？'),
        [['OpenStax Introduction to Anthropology, 14.3 Food and Cultural Identity, section "Food Prescriptions and Proscriptions"', 'https://openstax.org/books/introduction-anthropology/pages/14-3-food-and-cultural-identity', 8, 'Note the difference between food prescriptions and proscriptions, with one example of each. Why do the authors say food rules help maintain a group’s identity?', 'tb'],
          ['OpenStax Introduction to Anthropology 14.3「食べものと文化のアイデンティティ」の節「食べるべきもの・食べてはいけないもの」（英語）', 'https://openstax.org/books/introduction-anthropology/pages/14-3-food-and-cultural-identity', 8, '食べるべきものの決まりと、食べてはいけないものの決まりのちがいを、例一つずつでメモする。食べものの決まりがグループのアイデンティティをたもつと著者が言うのはなぜ？', 'tb']],
        [['OpenStax Introduction to Anthropology, Chapter 14 Critical Thinking Questions', 'https://openstax.org/books/introduction-anthropology/pages/14-critical-thinking-questions', 5, 'Answer the question on food taboos or food and identity in writing, using one example from this lecture.', 'tb'],
          ['OpenStax Introduction to Anthropology 第14章「Critical Thinking Questions」（英語）', 'https://openstax.org/books/introduction-anthropology/pages/14-critical-thinking-questions', 5, '食べもののタブーか、食べものとアイデンティティの問いに、この講の例を一つ使って書いて答える。', 'tb']]),
      px: [['What did Mary Douglas mean by "matter out of place"?', 'Something seems dirty or unclean when it breaks a society’s system of categories, not because of germs.', 'Categories.'],
        ['What two marks does Leviticus require for a clean land animal?', 'Split hooves and chewing the cud.', 'Two marks.'],
        ['What does Robertson Smith say holy and unclean things have in common?', 'In both cases there are restrictions on how people may use or touch them, and both can be "contagious"; he argues both come from taboo.', 'Restrictions.'],
        ['What reason does Manu give in verse 48 for avoiding meat?', 'Meat can never be obtained without injury to living creatures, and injuring living beings blocks heavenly bliss.', 'Injury.'],
        ['What is the difference between a food prescription and a food proscription (Anthropology 14.3)?', 'A prescription says what should be eaten, often at certain times; a proscription (taboo) says what must not be eaten.', 'Should vs must not.'],
        ['Write a short paragraph: describe a food rule in your community and the social work it does.', 'Example: "At my company, no one starts eating before the most senior person picks up chopsticks. It shows respect and makes everyone feel the order of the group."', 'Rule plus social work.']],
      pxj: [['メアリー・ダグラスの「場ちがいなもの」とはどういう意味？', 'ばい菌のせいではなく、社会の区分のしくみをこわすものが、よごれている・けがれていると見えること。', '区分。'],
        ['レビ記で、食べてよい陸の動物の二つのしるしは？', 'ひづめが割れていることと、反すうすること。', 'しるし2つ。'],
        ['ロバートソン・スミスによると、聖なるものと不浄なものに共通するのは？', 'どちらも人が使ったりふれたりすることに制限があり、どちらも「うつる」。どちらもタブーから来たと彼は考える。', '制限。'],
        ['マヌ法典の48節は、肉をさける理由を何と言っている？', '肉は生きものを傷つけずには得られず、生きものを傷つけると天の幸せがさまたげられる。', '傷つけること。'],
        ['食べるべきものの決まりと、食べてはいけないものの決まりのちがいは？（人類学14.3）', '前者は何を（よく決まった時に）食べるべきかを言い、後者（タブー）は何を食べてはいけないかを言う。', 'べき／いけない。'],
        ['短い段落で書く：自分のまわりの食べものの決まりを一つ書き、それがどんな社会の働きをしているか説明する。', '例：「会社では、いちばん上の人がはしを取るまでだれも食べはじめない。敬意を示し、みんながグループの順番を感じる。」', '決まりと働き。']]
    },
    las240u7: {
      w: ['With chopsticks, food has to arrive in pieces you can pick up. So the cutting moved from the table to the kitchen, and the table knife was not needed.',
        null,
        'Elias read centuries of etiquette books and saw rules grow stricter: no blowing your nose on the cloth, no knife to the mouth. He argued that people learned more self-control and new feelings of shame and disgust.',
        'Japanese meals often include fish served whole or on the bone, and each person eats from their own dishes. Short, pointed chopsticks are good for picking out small bones.',
        'In 11th-century Europe, eating with the fingers was normal. A church writer saw the princess’s golden fork as vain and too delicate, a luxury that set her apart from ordinary pious life.'],
      wj: ['はしで食べるには、食べものがつまめる大きさで出てこなければならない。だから切るのは食卓ではなく台所になり、食卓のナイフはいらなくなった。',
        null,
        'エリアスは何世紀もの礼儀の本を読み、決まりがきびしくなっていくのを見た：テーブルクロスで鼻をかまない、ナイフを口に入れない。人がより自分をおさえることと、新しいはずかしさ・いやな感じを身につけたと考えた。',
        '日本の食事には、まるごとや骨つきの魚がよく出て、一人ずつ自分の皿から食べる。短くて先のとがったはしは、小さな骨を取るのに向いている。',
        '11世紀のヨーロッパでは手で食べるのがふつうだった。教会の書き手は、王女の金のフォークを、見えっぱりで、ひよわすぎるぜいたくだと見た。ふつうのつつましい暮らしからはずれたものとして。'],
      r: {
        1: ['A visitor at a Korean restaurant tries to eat rice with only the metal chopsticks and keeps dropping it. Which advice best fits Korean custom?', 'Use the spoon of the sujeo for rice and soup, and the chopsticks for the side dishes',
          ['Ask for a fork, because Koreans usually eat rice with forks', 'Eat the rice with your fingers, which is polite in Korea', 'Stand the chopsticks upright in the rice while resting'],
          'Korea uses sujeo, a set of a spoon and flat metal chopsticks. Rice and soup are usually eaten with the spoon, and the chopsticks pick up banchan. Standing chopsticks upright in rice is avoided, because it recalls offerings to the dead.']
      },
      rj: {
        1: ['韓国の食堂で、旅行者が金属のはしだけでご飯を食べようとして、何度も落としている。韓国の習慣にいちばん合う助言は？', 'スジョのスプーンでご飯と汁を食べ、はしはおかずに使う',
          ['韓国ではふつうフォークでご飯を食べるので、フォークをたのむ', '韓国では手で食べるのが礼儀なので、手で食べる', '休むときは、はしをご飯に立てておく'],
          '韓国では、スプーンと平たい金属のはしの組、スジョを使う。ご飯と汁はふつうスプーンで食べ、はしはおかずをつまむ。はしをご飯に立てるのは、死者へのそなえものを思わせるのでさける。']
      },
      x: [['In James Legge’s translation of the Book of Rites (Khü Lî, Section I, Part III), which rule is given for people eating together from the same dishes?', 'Do not roll the rice into a ball, and do not use chopsticks in eating millet',
          ['Always eat rice with a fork', 'Throw the bones to the dogs to keep the table clean', 'Make loud noises to show you enjoy the food'],
          'The Li Ki says: "Do not roll the rice into a ball; do not bolt down the various dishes; do not swill down (the soup)... do not use chopsticks in eating millet." Legge notes that a spoon was the proper tool for millet, and that people ate rice from a shared dish with their hands.'],
        ['A medieval English manners book tells children not to touch the salt in the salt-cellar with their meat, and to wipe their mouth before drinking so that no companion will be "loth to drink" after them. Which idea of Norbert Elias do these rules support best?', 'Manners grew around shared dishes and cups, teaching self-control and new feelings of disgust about other people’s bodies',
          ['Table manners have never changed since the Middle Ages', 'Medieval people ate alone, so manners did not matter', 'The rules were mainly about saving salt because it was expensive'],
          'In The Babees’ Book, the shared salt-cellar and cup are the reason for the rules: others must not be disgusted by what your mouth or food has touched. Elias argued that such rules, repeated over centuries, made people watch their own bodies more closely.']],
      xj: [['レッグの『礼記』の英訳（曲礼 上 第3部）で、同じ皿から食べる人にどんな決まりがある？', 'ご飯を丸めない。きびをはしで食べない',
          ['ご飯はいつもフォークで食べる', '食卓をきれいにするため、骨は犬に投げる', 'おいしいと示すため大きな音を立てる'],
          '『礼記』には「ご飯を丸めるな。料理をがつがつ食べるな。汁をすすりこむな……きびをはしで食べるな」とある。レッグの注によると、きびにはさじを使うのが正しく、ご飯は同じ皿から手で食べた。'],
        ['中世イギリスの礼儀の本は子どもに、塩入れの塩に肉でふれないこと、飲む前に口をふき、仲間があとで「飲むのをいやがらない」ようにすることを教える。これはノルベルト・エリアスのどの考えをいちばんささえる？', '礼儀は、みんなで使う皿や杯のまわりで育ち、自分をおさえることと、ほかの人の体へのあらたないやな感じを教えた',
          ['テーブルマナーは中世から変わっていない', '中世の人は一人で食べたので、礼儀は関係なかった', '塩が高かったので、決まりはおもに塩の節約のためだった'],
          '『赤ちゃんの本』では、みんなで使う塩入れと杯が決まりの理由。自分の口や食べものがふれたものを、ほかの人がいやがってはいけない。エリアスは、そうした決まりが何世紀もくり返され、人が自分の体をよりきびしく見るようになったと考えた。']],
      f: { tm: 'Example: "I never start eating before my grandmother picks up her spoon. I learned it at about six, at my grandparents’ house at Chuseok, when my uncle gently stopped my hand. Nobody explained it; I copied the adults. Elias would say this is self-control learned so early that it now feels natural, not like a rule."',
        tmj: '例：「祖母がスプーンを取るまで、わたしは食べはじめない。6さいごろ、秋夕の祖父母の家で、おじにそっと手を止められて覚えた。だれも説明しなかった。大人をまねた。エリアスなら、とても早く覚えた自分をおさえる力で、今は決まりではなく自然に感じる、と言うだろう。」',
        refs: ['N. Elias (1939), The Civilizing Process (Über den Prozess der Zivilisation), vol. 1, part II on table manners', 'Q. E. Wang (2015), Chopsticks: A Cultural and Culinary History', 'E. Rickert, ed. (1908), The Babees’ Book: Medieval Manners for the Young'] },
      ...RD(src('E. Rickert, ed., The Babees’ Book: Medieval Manners for the Young (1908, modern English): "The Babees’ Book", "The A B C of Aristotle", "Urbanitatis", "The Little Children’s Little Book", "The Young Children’s Book" and "Stans Puer ad Mensam"', 'E・リッカート編『赤ちゃんの本：中世の子どもの礼儀』（1908年、今の英語）より「赤ちゃんの本」「アリストテレスのABC」「礼儀について」「小さな子のための小さな本」「子どもの本」「食卓に立つ子」', GB(58985), 42,
          'Make a list of ten table rules from these poems and sort them into groups: shared food, the body (nose, teeth, mouth), the knife, and respect for the lord. Which rules would still be taught today, and which have disappeared?',
          'この詩から食卓の決まりを10こ書き出し、グループに分ける：みんなの食べもの・体（鼻・歯・口）・ナイフ・主人への敬意。今も教えるのはどれ？ なくなったのはどれ？'),
        src('The Li Ki (Book of Rites), Khü Lî "Summary of the Rules of Propriety", Section I, Part III (trans. J. Legge, Sacred Books of the East 27, 1885)', '『礼記』曲礼 上 第3部（J・レッグ英訳、『東方聖典』第27巻、1885年）', 'https://archive.org/details/sacredbookschin01legggoog', 28,
          'Read paragraphs 47–60 on a feast and on eating together. List the rules about rice, soup, bones and chopsticks, and read Legge’s notes. Compare them with the rules in The Babees’ Book: what worries do both societies share?',
          '宴と、いっしょに食べることの47〜60節を読む。ご飯・汁・骨・はしの決まりを書き出し、レッグの注も読む。『赤ちゃんの本』の決まりとくらべる：二つの社会に共通する心配は何？'),
        [['OpenStax Introduction to Anthropology, 14.1 Food as a Material Artifact', 'https://openstax.org/books/introduction-anthropology/pages/14-1-food-as-a-material-artifact', 18, 'Read "Early Archaeological Sites and Food Utensils". Why, according to the authors, have utensils and food preparation received little attention from scholars, and why does that matter?', 'tb'],
          ['OpenStax Introduction to Anthropology 14.1「もの（遺物）としての食べもの」（英語）', 'https://openstax.org/books/introduction-anthropology/pages/14-1-food-as-a-material-artifact', 18, '「初期の遺跡と食べものの道具」を読む。道具と料理が研究者にあまり注目されなかったのはなぜだと著者は言う？ それはなぜ問題？', 'tb']]),
      px: [['Where were early bronze chopsticks found, and about how old are they?', 'At Yinxu, a late Shang dynasty site in China, about 3,000 years old.', 'Shang.'],
        ['Why is no table knife needed in chopstick cultures?', 'Because cooks cut food into bite-sized pieces in the kitchen.', 'Kitchen.'],
        ['What does The Babees’ Book say about the knife?', 'Keep your own knife clean and sharp to carve your meat, cut bread with it, but never carry it to your mouth with food.', 'Not to the mouth.'],
        ['According to Legge’s note on the Li Ki, why did diners need clean hands when eating rice?', 'Because everyone ate rice from the same dish with their hands, without chopsticks or spoons.', 'Shared dish.'],
        ['According to Anthropology 14.1, why have utensils and food preparation received little scholarly attention?', 'Daily food preparation was domestic work, often done by women in private households, so scholars overlooked it.', 'Domestic work.'],
        ['Write a short paragraph: choose one dish and compare eating it with a spoon and chopsticks, with a fork and knife, and with your hand.', 'Example: "Bibimbap: with a spoon it mixes and scoops easily; with a fork and knife there is nothing to cut and the rice falls through; by hand it would be messy and hot. The dish was made for the spoon."', 'Three tools.']],
      pxj: [['はじめのころの青銅のはしはどこで見つかった？ だいたい何年前のもの？', '中国の殷（商）の終わりの遺跡、殷墟。約3000年前。', '商。'],
        ['はしの文化で、食卓のナイフがいらないのはなぜ？', '料理人が台所で、ひと口の大きさに切るから。', '台所。'],
        ['『赤ちゃんの本』は、ナイフについて何と言っている？', '自分のナイフをきれいでよく切れるようにして肉を切り、パンも切るが、食べものをのせて口に運んではいけない。', '口に入れない。'],
        ['『礼記』へのレッグの注によると、ご飯を食べるとき手をきれいにする必要があったのはなぜ？', 'はしやさじを使わず、みんなが同じ皿から手でご飯を食べたから。', '同じ皿。'],
        ['人類学14.1によると、道具と料理が研究者にあまり注目されなかったのはなぜ？', '毎日の料理は家の中の仕事で、多くは女性が家の中でしていたので、研究者が見すごした。', '家の仕事。'],
        ['短い段落で書く：料理を一つえらび、スプーンとはし、フォークとナイフ、手で食べるのをくらべる。', '例：「ビビンバ：スプーンならまぜてすくいやすい。フォークとナイフだと切るものがなく、ご飯がこぼれる。手だと、よごれて熱い。この料理はスプーンのためにできている。」', '3つの道具。']]
    },
    las240u8: {
      w: ['The Tsuruoka school, run at a Buddhist temple, fed children from poor families so that they could attend and learn. It is usually named as the start of school lunch in Japan.',
        null,
        'Turnout was about 26 percent, below the one third needed, so the votes were not even counted. Mayor Oh Se-hoon, who had staked his job on the vote, resigned, and free lunch for all spread.',
        'The meals were simple Japanese food: rice balls, grilled fish and pickles. Bread and milk came later, after World War II, with food aid from abroad.',
        'Supporters saw lunch as part of free education, like textbooks. If only poor children got free meals, everyone would know who was poor, so a universal system avoids labeling them.'],
      wj: ['鶴岡の学校は寺でひらかれ、貧しい家の子どもが通って学べるよう、食事を出した。日本の給食の始まりとしてよくあげられる。',
        null,
        '投票率は約26％で、必要な3分の1にとどかず、票は開けられもしなかった。この投票に職をかけていた呉世勲市長はやめ、全員への無償給食が広がった。',
        '食事は日本のかんたんな料理だった：おにぎり・焼き魚・つけもの。パンと牛乳は、第二次世界大戦のあと、外国からの食料の援助とともに来た。',
        '賛成の人は、給食を教科書のように無償の教育の一部と考えた。貧しい子だけが無償なら、だれが貧しいかみんなに分かってしまうので、全員にすればしるしをつけずにすむ。'],
      r: {
        1: ['A Japanese school wants lunch to teach students about local farming. Which activity best fits shokuiku?', 'Serve a dish made from vegetables grown nearby and have students learn who grew them and how',
          ['Let each student buy snacks from a shop instead', 'Shorten lunch to ten minutes to save class time', 'Give an entrance exam about lunch menus'],
          'Shokuiku, food education, uses meals to teach nutrition, local food and manners. Eating local vegetables and meeting the farmers connects lunch with the region and with where food comes from.']
      },
      rj: {
        1: ['日本の学校が、給食で地元の農業を教えたい。いちばん食育に合う活動は？', '近くでとれた野菜で料理を出し、だれがどう育てたかを生徒が学ぶ',
          ['かわりに各自が店でおかしを買う', '授業の時間をふやすため、昼食を10分にする', '給食の献立の入学試験をする'],
          '食育は、食事を使って栄養・地元の食べもの・マナーを教える。地元の野菜を食べ、作った人に会うと、給食が地域と、食べものがどこから来るかにつながる。']
      },
      x: [['In The Bitter Cry of the Children (1906), John Spargo describes how Christiania (Oslo) and other Norwegian cities fed schoolchildren. What was their system?', 'The city gave a nutritious midday meal to every child who wanted it, whatever the family could pay, and paid for it with taxes',
          ['Only children who passed a test of poverty were fed', 'Parents had to cook at the school in turns', 'Children were fed only on holidays'],
          'Spargo reports that the Norwegian authorities wanted to avoid creating "a distinct class of beneficiaries": "Where all are equally welcome none are paupers." The same argument appeared in Korea’s free lunch debate a century later.'],
        ['A city council is debating whether free lunch should go to all students or only to poor ones. Which point from Spargo’s account of the Paris school canteens supports the universal side best?', 'In Paris no child knew whether the child next to them had paid, so poor children were not marked as paupers',
          ['Paris canteens served only the richest children', 'Paris closed its canteens because they cost too much', 'Paris children cooked their own lunches'],
          'Spargo writes that in Paris "No child knows whether the child next it has paid for its dinner or not"; tickets were issued through a little box office one child at a time. The design protected children from the shame of being seen as poor.']],
      xj: [['ジョン・スパーゴは『子どもたちのにがい叫び』（1906年）で、クリスチャニア（オスロ）などノルウェーの市が子どもにどう食事を出したかを書く。そのしくみは？', '家がはらえるかにかかわらず、のぞむ子ども全員に栄養のある昼食を出し、費用は税でまかなった',
          ['貧しさの審査に通った子だけに出した', '親が順番に学校で料理した', '休みの日だけ出した'],
          'スパーゴは、ノルウェーの役所が「めぐみを受ける別の階層」をつくるのをさけたかったと書く：「みんなが同じように歓迎される所では、だれも貧民ではない」。同じ主張が、100年あとの韓国の無償給食の議論にも出てきた。'],
        ['市議会が、無償給食を全員にするか、貧しい生徒だけにするかを議論している。スパーゴの書くパリの学校食堂のどの点が、全員の側をいちばんささえる？', 'パリでは、となりの子がはらったかどうかだれも知らず、貧しい子に貧民のしるしがつかなかった',
          ['パリの食堂はいちばん豊かな子だけに出した', 'パリは費用が高すぎて食堂をとじた', 'パリの子どもは自分の昼食を自分で作った'],
          'スパーゴは、パリでは「となりの子が昼食代をはらったかどうか、だれも知らない」と書く。券は小さな窓口から一人ずつわたされた。貧しいと見られるはずかしさから子どもを守るしくみだった。']],
      f: { tm: 'Example: "I remember the fried fish with sweet-and-sour sauce from middle school. Besides being food, it taught me to finish what was on my tray, because the teacher checked. It also taught me fairness: everyone got the same portion, and the students who served it were watched by the whole line. My friend whose family had little money ate the same meal as me, and nobody knew."',
        tmj: '例：「中学校の、魚のフライに甘ずっぱいソースをかけた給食を覚えている。食べもの以外に、トレーのものを残さないことを教わった。先生が見ていたから。公平さも学んだ：みんなが同じ量で、配る係は列のみんなに見られていた。家にお金の少ない友だちも、わたしと同じものを食べ、だれも知らなかった。」',
        refs: ['J. Spargo (1906), The Bitter Cry of the Children', 'Japan, Basic Act on Shokuiku (Act No. 63 of 2005); School Lunch Act (Act No. 160 of 1954)', 'Seoul Metropolitan Government (2011), referendum on the scope of free school meals'] },
      ...RD(src('J. Spargo, The Bitter Cry of the Children (1906), chapter II "The School Child", sections VI–XI', 'J・スパーゴ『子どもたちのにがい叫び』（1906年）第2章「学校の子ども」第6〜11節', GB(57125), 79,
          'Note how many children in New York, Philadelphia, Buffalo and Chicago went to school without breakfast or with a poor one, and why Spargo says the figures are only rough. Copy his summary in section XI. Which of his claims would need better evidence today?',
          'ニューヨーク・フィラデルフィア・バッファロー・シカゴで、朝食なしか、まずしい朝食で学校に行った子どもの数と、スパーゴがその数字はおおまかだと言う理由をメモする。第11節のまとめを書きうつす。今ならもっとよい証拠がいるのはどの主張？'),
        src('J. Spargo, The Bitter Cry of the Children (1906), appendix "How Foreign Municipalities Feed Their School Children"', 'J・スパーゴ『子どもたちのにがい叫び』（1906年）付録「外国の市は学校の子どもにどう食事を出しているか」', GB(57125), 36,
          'Make a table of the systems in Paris, Brussels, Norway and Birmingham: who pays, who eats, and how poor children are protected from shame. Which system is closest to school lunch in Korea or Japan today?',
          'パリ・ブリュッセル・ノルウェー・バーミンガムのしくみを表にする：だれがはらい、だれが食べ、貧しい子をはずかしさからどう守るか。今の韓国や日本の給食にいちばん近いのはどれ？'),
        src('Japan, Basic Act on Shokuiku (Food and Nutrition Education), Act No. 63 of 2005 (English translation, Ministry of Agriculture, Forestry and Fisheries): preamble and chapter I', '「食育基本法」（平成17年法律第63号、農林水産省の英訳）前文と第1章', 'https://www.maff.go.jp/e/policies/tech_res/attach/pdf/shokuiku-19.pdf', 13,
          'Find the sentence that places shokuiku at the basis of intellectual, moral and physical education. List three problems with eating habits that the preamble names. Which of them do you see around you?',
          '食育を知育・徳育・体育の基礎に位置づける文をさがす。前文があげる食生活の問題を3つ書き出す。まわりで見かけるのはどれ？'),
        tb('ec', '15.3', 'The Safety Net', '15-3-the-safety-net', 16,
          'Note which programs provide food in the United States (SNAP, school meals, WIC). Why do economists worry that aid only for low-income families can create a "poverty trap"?',
          'アメリカで食べものをとどける制度（SNAP・学校の食事・WIC）をメモする。低い所得の家だけへの援助が「貧困のわな」をつくりうると経済学者が心配するのはなぜ？'),
        qp('ec', 15, 'ct', 'Answer one question about the safety net in writing, and add one example from school lunch.', '安全網についての問いに一つ書いて答え、給食の例を一つ足す。')),
      px: [['Where and when is Japanese school lunch usually said to have started, and for whom?', 'In 1889 at a private school in Tsuruoka, Yamagata, for children from poor families.', '1889.'],
        ['According to the Basic Act on Shokuiku, shokuiku is the basis of which three kinds of education?', 'Intellectual education, moral education and physical education.', 'Three.'],
        ['What share of 40,746 children examined in four US cities went to school without breakfast or with a poor one, according to Spargo?', 'About 35 percent (14,121 children, or 34.65 percent).', 'About a third.'],
        ['What did the Seoul referendum of 2011 need in order to count, and what happened?', 'At least one third of voters had to vote; turnout was about 26 percent, so it did not count, and the mayor resigned.', 'One third.'],
        ['Name two US safety-net programs that provide food (Principles of Economics 3e, 15.3).', 'SNAP ("food stamps") and subsidized school lunches and breakfasts; WIC is another.', 'Two programs.'],
        ['Write a short paragraph: should free school lunch be for all students or only for those in need? Give one argument for each side and your view.', 'Example: "For all: no child is labeled poor, as Spargo saw in Norway. Only for those in need: the money could buy better food for the poorest. I prefer free lunch for all, because shame keeps some hungry children from eating."', 'Both sides.']],
      pxj: [['日本の給食は、いつ・どこで・だれのために始まったとよく言われる？', '1889年、山形県鶴岡の私立の学校で、貧しい家の子どものために。', '1889年。'],
        ['食育基本法によると、食育は3つのどの教育の基礎？', '知育・徳育・体育。', '3つ。'],
        ['スパーゴによると、アメリカの4つの市で調べた40,746人の子どものうち、朝食なしか、まずしい朝食で学校に行ったのはどれくらい？', '約35％（14,121人、34.65％）。', '約3分の1。'],
        ['2011年のソウルの住民投票が成り立つには何が必要で、どうなった？', '有権者の3分の1以上の投票が必要だったが、投票率は約26％で成り立たず、市長がやめた。', '3分の1。'],
        ['食べものをとどけるアメリカの安全網の制度を二つあげる（Principles of Economics 3e 15.3）。', 'SNAP（「フードスタンプ」）と、補助のある学校の昼食・朝食。WIC もある。', '二つ。'],
        ['短い段落で書く：無償給食は全員にするべき？ 必要な生徒だけにするべき？ それぞれの理由を一つずつと、自分の考えを書く。', '例：「全員：スパーゴがノルウェーで見たように、だれも貧しいとしるしをつけられない。必要な人だけ：お金をいちばん貧しい子のよい食べものにまわせる。わたしは全員がよい。はずかしさで食べない子がいるから。」', '両方の側。']]
    },
    las240u9: {
      w: ['Sen found that Bengal’s total food supply in 1943 was not unusually low. The disaster was that many people lost the ability to buy food that existed.',
        null,
        'In a democracy with a free press, newspapers report hunger early and voters can punish leaders. So governments have strong reasons to act, by creating jobs, moving food or controlling prices.',
        'Wartime prices rose sharply, but the wages of rural laborers and fishermen did not. With the same money they could buy much less, so they starved although food was in the markets.',
        'If people starve because they cannot buy food, giving them cash or paid work restores what they can get. Shipping food alone may not reach those who have no money.'],
      wj: ['センは、1943年のベンガルの食料の総量は、とくに少なくなかったと見つけた。災いは、多くの人が、そこにある食べものを買う力を失ったことだった。',
        null,
        '報道の自由のある民主国家では、新聞が早く飢えを伝え、有権者は指導者を罰することができる。だから政府には、仕事をつくる・食べものを運ぶ・値段をおさえるなど、動く強い理由がある。',
        '戦争中に値段は大きく上がったが、農村の労働者や漁師の賃金は上がらなかった。同じお金でずっと少ししか買えず、市場に食べものがあっても飢えた。',
        '人が食べものを買えなくて飢えるなら、お金やお金をもらえる仕事をわたすと、手に入れる力がもどる。食べものを送るだけでは、お金のない人にとどかないことがある。'],
      r: {
        1: ['A flood destroys the boats of a fishing village. Markets nearby still have plenty of rice, but the fishing families go hungry. Which idea of Sen’s best explains this?', 'A collapse of entitlements: they have lost the income they need to buy food that exists',
          ['A fall in the total food supply of the country', 'Too many people for the land to feed', 'A free press that reported the flood'],
          'There is rice in the market, so the problem is not supply. The fishermen’s way of getting food, selling fish for money, has been destroyed. Sen calls this a collapse of entitlements, and it is why cash or work can help.']
      },
      rj: {
        1: ['洪水で漁村の船がこわれた。近くの市場には米がたくさんあるのに、漁師の家族は飢えている。センのどの考えがいちばんよく説明する？', '権原（エンタイトルメント）の崩壊。そこにある食べものを買うための収入を失った',
          ['国の食料の総量がへった', '土地がやしなえる以上に人が多い', '報道の自由が洪水を伝えた'],
          '市場に米はあるので、問題は量ではない。漁師が食べものを手に入れる方法、つまり魚を売ってお金を得ることがこわされた。センはこれを権原の崩壊とよぶ。だからお金や仕事が役に立つ。']
      },
      x: [['In "Democracy as a Universal Value" (1999), which famine does Amartya Sen call the largest in world history, and why does he say its policies went uncorrected for three years?', 'China’s famine of 1958–61, because there were no opposition parties, no free press and no multiparty elections to challenge the policies',
          ['The Irish famine of the 1840s, because of bad weather alone', 'The Bengal famine of 1943, because India was a democracy', 'A famine in Norway, because its newspapers were too critical'],
          'Sen writes that nearly 30 million people died in 1958–61 while "faulty governmental policies remained uncorrected for three full years", because nobody could publicly challenge them. This is his strongest example of the "instrumental" value of democracy.'],
        ['A student reads Jonathan Swift’s A Modest Proposal (1729) and thinks Swift really wanted poor Irish families to sell their babies as food. Which reading is best?', 'It is satire: by proposing something monstrous in calm, economic language, Swift attacks landlords and policies that treated the Irish poor as mere numbers',
          ['It is a serious cookbook from the 18th century', 'It is a scientific report on nutrition', 'It praises the landlords of Ireland'],
          'Swift’s narrator calculates weights and prices like an economist, then says the food will suit landlords, "who, as they have already devoured most of the parents, seem to have the best title to the children." The horror of the plan points to the real cruelty of hunger and neglect.']],
      xj: [['「普遍的な価値としての民主主義」（1999年）で、アマルティア・センが世界史で最大とよぶ飢饉はどれ？ その政策が3年も直されなかったのはなぜだと言う？', '1958〜61年の中国の飢饉。政策に異をとなえる野党も、自由な報道も、複数政党の選挙もなかったから',
          ['1840年代のアイルランドの飢饉。悪い天気だけのせい', '1943年のベンガルの飢饉。インドが民主国家だったから', 'ノルウェーの飢饉。新聞がきびしすぎたから'],
          'センは、1958〜61年に3000万人近くが死んだのに「まちがった政策が3年まるまる直されなかった」と書く。だれも公に反対できなかったから。民主主義の「道具としての」価値の、いちばん強い例。'],
        ['学生が、スウィフト『穏健なる提案』（1729年）を読み、スウィフトは本気で貧しいアイルランドの家族に赤ちゃんを食べものとして売らせたかったと考えた。いちばんよい読み方は？', '風刺。おそろしい案を、落ち着いた経済の言葉で出すことで、アイルランドの貧しい人をただの数として扱う地主と政策をせめている',
          ['18世紀のまじめな料理の本', '栄養の科学の報告', 'アイルランドの地主をほめている'],
          'スウィフトの語り手は、経済学者のように重さと値段を計算し、この食べものは地主にふさわしいと言う。「地主はもう親のほとんどを食べつくしたのだから、子どもにいちばん権利がある」。案のおそろしさが、飢えと放置の本当の残酷さを指さす。']],
      f: { tm: 'Example: "A 10 kg bag of rice cost about 29,000 won five years ago at our local mart; now it is about 34,000 won, roughly 17 percent more. My part-time hourly wage rose from 8,720 to 10,030 won, about 15 percent. So for me rice became slightly harder to afford. Sen’s point is that for someone whose wage did not rise at all, or who lost a job, the same price rise could mean hunger even with full shelves."',
        tmj: '例：「近くのマートで、米10キロは5年前に約2万9000ウォン、今は約3万4000ウォンで、約17％高い。アルバイトの時給は8720ウォンから1万30ウォンへ約15％上がった。だから、わたしには米が少し買いにくくなった。センの言いたいことは、賃金がまったく上がらなかった人や仕事を失った人には、同じ値上がりが、たなに食べものがあっても飢えを意味しうるということ。」',
        refs: ['A. Sen (1981), Poverty and Famines: An Essay on Entitlement and Deprivation', 'J. Drèze, A. Sen (1989), Hunger and Public Action', 'C. Ó Gráda (2009), Famine: A Short History'] },
      ...RD(src('A. Sen, "Democracy as a Universal Value", Journal of Democracy 10(3), 1999', 'A・セン「普遍的な価値としての民主主義」（Journal of Democracy、1999年）', 'https://www.journalofdemocracy.org/articles/democracy-as-a-universal-value/', 49,
          'Copy Sen’s sentence about famines and democracies with a relatively free press. List his examples. Then write his three ways democracy enriches lives (intrinsic, instrumental, constructive) in your own words. What is the "Lee hypothesis", and why does Sen reject it?',
          '飢饉と、ある程度自由な報道のある民主国家についてのセンの文を書きうつす。例を書き出す。それから民主主義が暮らしを豊かにする3つの道（それ自体の価値・道具としての価値・つくる価値）を自分の言葉で書く。「リー仮説」とは何で、センはなぜしりぞける？'),
        src('J. Swift, A Modest Proposal (1729)', 'J・スウィフト『穏健なる提案』（1729年）', GB(1080), 29,
          'Find the numbers Swift’s narrator uses (children born each year, weights, prices). Who does the narrator say will buy the "food"? List the real remedies he says no one should talk about, near the end. Why does satire work better here than a plain complaint?',
          'スウィフトの語り手が使う数（毎年生まれる子ども・重さ・値段）をさがす。語り手は、だれがその「食べもの」を買うと言う？ 終わり近くで「だれも話すな」という本当の対策を書き出す。ここでは、ふつうの不満より風刺のほうが効くのはなぜ？'),
        tb('ec', '3.4', 'Price Ceilings and Price Floors', '3-4-price-ceilings-and-price-floors', 11,
          'Draw the supply and demand diagram for a price ceiling below the equilibrium. What happens to the quantity supplied and demanded? Would capping rice prices during a famine help the hungry or create a shortage?',
          '均衡より低い上限価格の需要と供給の図をかく。供給量と需要量はどうなる？ 飢饉のとき米の値段に上限をつけると、飢えた人を助ける？ それとも品不足をつくる？'),
        tb('ec', '15.1', 'Drawing the Poverty Line', '15-1-drawing-the-poverty-line', 7,
          'Note how the US poverty line was first based on the cost of food. Why is food spending a sensible but imperfect way to measure poverty?',
          'アメリカの貧困線が、最初は食べものの値段をもとにしたことをメモする。食費で貧しさをはかるのが、筋は通るが完全ではないのはなぜ？'),
        qp('ec', 3, 'ct', 'Answer one question on price controls in writing, and connect it to food prices during a famine.', '価格の規制の問いに一つ書いて答え、飢饉のときの食べものの値段と結びつける。')),
      px: [['What does Sen mean by "entitlement"?', 'The set of food and goods a person can command through what they own, their work, trade or legal rights, for example their wages.', 'What you can get.'],
        ['Name three famines Sen lists as happening without democracy or a free press.', 'Any three of: recent famines in Ethiopia and Somalia, the Soviet Union in the 1930s, China in 1958–61, and earlier famines in Ireland and India under foreign rule.', 'Three.'],
        ['What are Sen’s three ways in which democracy enriches people’s lives?', 'Intrinsic value (political participation is part of a good life), instrumental value (it makes governments respond to needs) and constructive value (public discussion helps form values and needs).', 'Three values.'],
        ['What does Swift’s narrator actually propose, and whom is he attacking?', 'That poor Irish families sell their one-year-old babies as food for the rich; he is attacking landlords and policies that let the Irish poor starve.', 'Satire target.'],
        ['What does a price ceiling below the equilibrium price cause (Principles of Economics 3e, 3.4)?', 'A shortage: the quantity demanded is greater than the quantity supplied.', 'Shortage.'],
        ['Write a short paragraph: Sen says famines can happen while food exists. Describe one modern situation where people might go hungry in a country with plenty of food.', 'Example: "During a pandemic lockdown, day laborers lost their income at once. Supermarkets were full, but they could not pay. Cash transfers or food vouchers would reach them faster than shipping more rice."', 'Income, not supply.']],
      pxj: [['センの言う「権原（エンタイトルメント）」とは？', '持ち物・仕事・取り引き・法の権利（たとえば賃金）を通して、人が手に入れられる食べものやものの全体。', '手に入るもの。'],
        ['民主主義や報道の自由のないところで起きたとセンがあげる飢饉を3つあげる。', '次から3つ：最近のエチオピアとソマリア、1930年代のソ連、1958〜61年の中国、それより前の外国の支配下のアイルランドとインド。', '3つ。'],
        ['民主主義が人の暮らしを豊かにするセンの3つの道は？', 'それ自体の価値（政治に参加することはよい暮らしの一部）、道具としての価値（政府を必要にこたえさせる）、つくる価値（公の話し合いが価値と必要を形づくる）。', '3つの価値。'],
        ['スウィフトの語り手は本当は何を提案している？ だれをせめている？', '貧しいアイルランドの家族が、1さいの赤ちゃんを豊かな人の食べものとして売ること。アイルランドの貧しい人を飢えさせる地主と政策をせめている。', '風刺の的。'],
        ['均衡より低い上限価格は何を起こす？（Principles of Economics 3e 3.4）', '品不足：需要量が供給量より大きくなる。', '品不足。'],
        ['短い段落で書く：センは、食べものがあっても飢饉が起こると言う。食べものが十分な国で人が飢えうる今の場面を一つ書く。', '例：「感染症のロックダウンで、日やといの人の収入が一気になくなった。スーパーはいっぱいでも、はらえない。米をもっと送るより、お金や食券をわたすほうが早くとどく。」', '量ではなく収入。']]
    },
    las240u10: {
      w: ['Fertilizer made wheat heads heavier, but tall stalks then bent and fell over, called lodging, and the grain was lost. Short, strong stems solved this.',
        'With the new wheat, fertilizer and irrigation, harvests in India and Pakistan nearly doubled within a few years in the late 1960s. That is why famine was avoided there.',
        null,
        'Borlaug crossed his Mexican wheat with Japanese semi-dwarf varieties. Their short, strong stems came from wheat bred in Japan, not from genetic engineering.',
        'Tongil rice gave big harvests and helped Korea become self-sufficient in rice around 1977. But many people found it less tasty, so farmers went back to traditional varieties as incomes rose.'],
      wj: ['肥料で小麦の穂は重くなったが、背の高い茎は曲がってたおれ（倒伏）、実がだめになった。短くて強い茎がこれを解決した。',
        '新しい小麦と肥料と水を引くことで、1960年代の終わりに、インドとパキスタンの小麦の収穫は数年でほぼ2倍になった。だからそこで飢饉がさけられた。',
        null,
        'ボーローグはメキシコの小麦を日本の半わい性の品種とかけ合わせた。短くて強い茎は、日本で育てられた小麦から来た。遺伝子組みかえではない。',
        '統一米は多くとれ、1977年ごろ韓国が米を自給するのを助けた。でも多くの人にとって味がよくなかったので、収入がふえると農家は昔からの品種にもどった。'],
      r: {
        2: ['A region plans to copy the Green Revolution with high-yield seeds, heavy irrigation and much fertilizer. Which risk should it plan for most carefully?', 'Falling groundwater and polluted rivers from heavy irrigation, fertilizer and pesticides',
          ['That the new short plants will grow too tall and fall over', 'That the harvest will immediately fall by half', 'That every other crop will disappear from the world'],
          'The Green Revolution raised harvests, but in places such as Indian Punjab heavy pumping lowered groundwater, and fertilizer and pesticides polluted rivers. Farmers also grew fewer kinds of crops. A plan that copies it must count these costs from the start.']
      },
      rj: {
        2: ['ある地域が、多くとれる種・たくさんの水・多くの肥料で緑の革命をまねしようとしている。いちばんよく備えるべき危険は？', '水を多く使うことと肥料・農薬で、地下水がへり、川がよごれること',
          ['新しい短い作物が高くのびすぎてたおれること', '収穫がすぐに半分になること', 'ほかの作物が世界からすべて消えること'],
          '緑の革命は収穫をふやしたが、インドのパンジャブなどでは、たくさんくみ上げて地下水が下がり、肥料と農薬が川をよごした。作る作物の種類もへった。まねする計画は、はじめからこのコストを数に入れなければならない。']
      },
      x: [['In his 2000 lecture "The Green Revolution Revisited and the Road Ahead", how much more land does Norman Borlaug say the world would have needed in 1999 if cereal yields had stayed at 1950 levels?', 'Nearly 1.8 billion more hectares of the same quality, instead of the 600 million that were used',
          ['About 10 million more hectares', 'No extra land at all', 'Exactly the same 600 million hectares'],
          'Borlaug uses this to answer critics concerned with the environment: without higher yields, forests and grasslands would have been ploughed up. His critics answer that the yields came with water, fertilizer and diversity costs. Both points can be true.'],
        ['In his 1898 presidential address to the British Association, which advance did William Crookes call one of "the great discoveries awaiting the ingenuity of chemists"?', 'The fixation of nitrogen from the air, to make fertilizer for wheat',
          ['A machine for harvesting wheat faster', 'A way to grow wheat without soil', 'A cure for the potato blight'],
          'Crookes warned that wheat land and natural nitrate supplies would not feed a growing world. Wheat needs fixed nitrogen, and the air holds plenty in a useless form. Fritz Haber and Carl Bosch solved the problem about fifteen years later, making today’s fertilizer possible.']],
      xj: [['2000年の講演「緑の革命をふりかえり、これからの道を考える」で、ボーローグは、穀物の収量が1950年のままだったら1999年に世界はどれだけ多くの土地が必要だったと言う？', '同じ質の土地がほぼ18億ヘクタール多く（じっさいに使ったのは6億ヘクタール）',
          ['約1000万ヘクタール多く', 'まったく必要ない', 'ちょうど同じ6億ヘクタール'],
          'ボーローグは、環境を心配する批判者にこう答える：収量が上がらなければ、森や草原がたがやされていた。批判者は、収量は水・肥料・多様さのコストとともに来たと答える。どちらも正しくありうる。'],
        ['1898年の英国学術協会の会長講演で、ウィリアム・クルックスが「化学者のくふうを待つ大きな発見」の一つとよんだのは？', '空気中の窒素を固定し、小麦の肥料をつくること',
          ['小麦を速くかり取る機械', '土なしで小麦を育てる方法', 'じゃがいもの病気をなおす方法'],
          'クルックスは、小麦の土地と天然の硝酸塩では、ふえる世界をやしなえないと警告した。小麦は固定された窒素がいるが、空気にはたくさんあっても使えない形でしかない。約15年後にハーバーとボッシュがこれを解き、今の肥料ができた。']],
      f: { tm: 'Example: "My bowl of rice: Borlaug did not breed rice, but the same idea of short, strong stems was used for rice at IRRI and for Tongil in Korea. I also thought of Fritz Haber, whose method of fixing nitrogen makes the fertilizer for the paddy. And of the farmer in Gimpo whose name is printed on the rice bag, who planted, watered and harvested it."',
        tmj: '例：「ご飯一ぱい：ボーローグは米を育種しなかったが、短く強い茎の同じ考えが、国際稲研究所の米と韓国の統一米に使われた。窒素を固定する方法で田んぼの肥料をつくれるようにしたフリッツ・ハーバーも思った。それに、米のふくろに名前がある金浦の農家。植え、水をやり、かり取った人。」',
        refs: ['N. E. Borlaug (1970), The Green Revolution, Peace, and Humanity, Nobel lecture', 'P. Pingali (2012), Green Revolution: Impacts, limits, and the path ahead, PNAS 109', 'V. Smil (2001), Enriching the Earth: Fritz Haber, Carl Bosch, and the Transformation of World Food Production'] },
      ...RD(src('N. E. Borlaug, "The Green Revolution Revisited and the Road Ahead", special 30th anniversary lecture, Norwegian Nobel Institute, Oslo, 8 September 2000', 'N・E・ボーローグ「緑の革命をふりかえり、これからの道を考える」（2000年9月8日、オスロのノーベル研究所での30周年記念講演）', 'https://www.nobelprize.org/uploads/2018/06/borlaug-lecture.pdf', 55,
          'Read Table 1 and write down how cereal production changed in China and India from 1961 to 1999. Copy his warning from 1970 about a "temporary success". Then list his answers to the critics. Which of their concerns does he take seriously, and which does he dismiss?',
          '表1を読み、1961〜1999年に中国とインドの穀物の生産がどう変わったか書く。1970年の「一時の成功」という警告を書きうつす。批判者への答えを書き出す。彼がまじめに受けとめる心配はどれで、しりぞけるのはどれ？'),
        src('W. Crookes, The Wheat Problem (3rd ed., 1917), part I, his 1898 presidential address to the British Association, "Statement of the Problem": pp. 1–12 and the passage on fixing atmospheric nitrogen (pp. 36–40)', 'W・クルックス『小麦の問題』（1917年の第3版）第1部、1898年の英国学術協会の会長講演「問題の説明」より1〜12ページと、空気の窒素を固定する所（36〜40ページ）', 'https://archive.org/details/problemwheat00croorich', 32,
          'Copy the sentence "As mouths multiply, food resources dwindle." What is Crookes’s argument, and what solution does he propose? Was he right, wrong, or both? Use what happened after Haber and Bosch.',
          '「口がふえるにつれ、食べものの資源はへる」という文を書きうつす。クルックスの主張は何で、どんな解決を出す？ 彼は正しかった？ まちがっていた？ 両方？ ハーバーとボッシュのあとに起きたことを使う。'),
        tb('bi', '46.3', 'Biogeochemical Cycles', '46-3-biogeochemical-cycles', 28,
          'Focus on the nitrogen cycle. How does nitrogen get into living things without human help, and how has synthetic fertilizer changed the cycle? What happens when too much nitrogen reaches rivers and the sea?',
          '窒素の循環に集中する。人の助けなしに窒素はどう生きものに入る？ 化学肥料は循環をどう変えた？ 川や海に窒素が多すぎるとどうなる？'),
        qp('bi', 46, 'ct', 'Answer one question on nutrient cycles in writing.', '物質の循環の問いに一つ書いて答える。')),
      px: [['What is lodging, and why did fertilizer make it worse?', 'Lodging is when stalks bend or fall over; fertilizer made the grain heads heavier, so tall stalks collapsed.', 'Heavy heads.'],
        ['What did Borlaug warn in his 1970 acceptance speech, as he recalled in 2000?', 'That the Green Revolution had won only a temporary success, which would be short-lived unless population growth was curbed.', 'Temporary.'],
        ['Why did Crookes think fixed nitrogen was so important?', 'Wheat needs nitrogen in a fixed form; the air contains huge amounts of free nitrogen that plants cannot use, and natural nitrate supplies were limited.', 'Free vs fixed.'],
        ['How does nitrogen enter living things naturally (Biology 2e, 46.3)?', 'Nitrogen-fixing bacteria, some living in the roots of legumes, turn nitrogen gas into ammonia that plants can use; lightning also fixes a little.', 'Bacteria.'],
        ['Which country does Borlaug call the "greatest success story" since 1980?', 'China, the world’s biggest food producer.', 'One country.'],
        ['Write a short paragraph: was the Green Revolution a success? Give one gain and one cost.', 'Example: "Mostly yes: wheat harvests in India and Pakistan nearly doubled and famine was avoided. But in Punjab groundwater fell sharply, so the success must be paid for by farmers today."', 'Gain and cost.']],
      pxj: [['倒伏とは何？ 肥料でそれがひどくなったのはなぜ？', '茎が曲がったりたおれたりすること。肥料で穂が重くなり、高い茎がたおれた。', '重い穂。'],
        ['ボーローグが2000年にふりかえった、1970年の受賞講演の警告は？', '緑の革命は一時の成功にすぎず、人口の増加がおさえられなければ長つづきしない。', '一時の成功。'],
        ['クルックスが、固定された窒素をとても大切だと考えたのはなぜ？', '小麦は固定された形の窒素がいる。空気には植物が使えない窒素がたくさんあるが、天然の硝酸塩には限りがあった。', '自由と固定。'],
        ['窒素は自然にどうやって生きものに入る？（Biology 2e 46.3）', '窒素固定細菌（豆の根にすむものもいる）が、窒素ガスを植物が使えるアンモニアに変える。かみなりも少し固定する。', '細菌。'],
        ['ボーローグが1980年からの「いちばんの成功物語」とよぶ国は？', '中国。世界最大の食料生産国。', '一つの国。'],
        ['短い段落で書く：緑の革命は成功だった？ 得たものを一つ、コストを一つあげる。', '例：「おおむね成功：インドとパキスタンの小麦の収穫はほぼ2倍になり、飢饉がさけられた。でもパンジャブでは地下水が大きく下がり、今の農家がその代金をはらっている。」', '得とコスト。']]
    },
    las240u11: {
      w: ['NOVA sorts foods by the nature, extent and purpose of processing, from unprocessed foods to ultra-processed products. It does not sort them by color, price or country.',
        'Offered as much as they liked, people on the ultra-processed diet ate about 500 more calories a day and gained about 0.9 kg in two weeks. On the minimally processed diet they lost weight.',
        'Only 20 adults took part, for four weeks in total, and the study could not show which feature of the food mattered: softness, eating speed, energy density or flavor design.',
        null,
        'The researchers matched the two diets for the calories, sugar, fat, salt and fiber on offer. So the difference in how much people ate came from how the food was made, not from what it offered.'],
      wj: ['NOVA は、加工の中身・程度・目的で食べものを分ける。加工していないものから超加工の製品まで。色・値段・国では分けない。',
        '好きなだけ食べてよいとき、超加工の食事の人は1日に約500キロカロリー多く食べ、2週間で約0.9キロふえた。加工の少ない食事のときは体重がへった。',
        '参加したのは大人20人だけで、全部で4週間。食べもののどの特徴が効いたのか（やわらかさ・食べる速さ・エネルギーのこさ・味の設計）は分からなかった。',
        null,
        '研究者は二つの食事で、出すカロリー・砂糖・脂・塩・食物繊維をそろえた。だから食べた量のちがいは、出したものではなく、食べもののつくり方から来た。'],
      r: {
        3: ['A student’s lunch choices are rice with grilled fish, an apple, two boiled eggs, or a packaged snack cake made with flavorings and emulsifiers. Which would the NOVA system classify as ultra-processed?', 'The packaged snack cake',
          ['The rice with grilled fish', 'The apple', 'The boiled eggs'],
          'Ultra-processed foods are industrial products made mostly from extracted ingredients and additives such as flavorings and emulsifiers. Cooked rice, grilled fish, fruit and boiled eggs are unprocessed or minimally processed foods prepared in a kitchen.']
      },
      rj: {
        3: ['学生の昼食のえらべるものは、ご飯と焼き魚、りんご、ゆで卵2こ、香料と乳化剤の入った袋入りのケーキ菓子。NOVA で超加工に分けられるのはどれ？', '袋入りのケーキ菓子',
          ['ご飯と焼き魚', 'りんご', 'ゆで卵'],
          '超加工食品は、おもに取り出した原料と、香料や乳化剤などの添加物でつくる工場の製品。ご飯・焼き魚・果物・ゆで卵は、台所でととのえた、加工していないか少しだけ加工した食べもの。']
      },
      x: [['According to the FAO report Ultra-processed foods, diet quality, and health using the NOVA classification system (Monteiro et al., 2019), which methods and ingredients typically mark ultra-processed foods?', 'Industrial techniques such as extrusion, moulding and pre-frying, with colours, flavours, emulsifiers and other additives that make the product hyper-palatable',
          ['Boiling, drying and freezing whole foods at home', 'Adding only salt to vegetables', 'Fermenting milk with bacteria'],
          'The report describes ultra-processed foods as made by a series of industrial processes from substances extracted from foods, with additives to make them "palatable or hyper-palatable" and attractive packaging. Drying, freezing or fermenting a whole food does not by itself make it ultra-processed.'],
        ['In A Treatise on Adulterations of Food, and Culinary Poisons (1820), what does Fredrick Accum say bakers rely on to make light, white bread from poor flour?', 'Alum, bought in flour sold as "sharp whites"',
          ['Fresh eggs and milk', 'Pure sea salt', 'Extra yeast from breweries'],
          'Accum writes that the baker "asserts that he does not put alum into bread", yet must buy flour mixed with alum, without which he could not make "light, white, and porous bread" from half-spoiled flour. Worry about what industry adds to food is two centuries old.']],
      xj: [['FAO の報告『NOVA 分類による超加工食品・食事の質・健康』（モンテイロほか、2019年）によると、超加工食品のしるしになる方法と材料は？', '押し出し成形・型ぬき・前もってあげるなど工場の技術と、色・香り・乳化剤など、とてもおいしく感じさせる添加物',
          ['家で丸ごとの食べものをゆでる・ほす・こおらせる', '野菜に塩だけを足す', '細菌で乳を発酵させる'],
          '報告は、超加工食品を、食べものから取り出した物質で工場の工程を重ねてつくり、「おいしく、またはおいしすぎるように」添加物を加え、目を引く包装をしたものと説明する。丸ごとの食べものをほす・こおらせる・発酵させるだけでは、超加工にはならない。'],
        ['『食品の混ぜものと料理の毒についての論』（1820年）で、フレデリック・アッカムは、パン屋が悪い小麦粉から軽く白いパンをつくるのに何にたよると言う？', 'みょうばん。「シャープ・ホワイト」という名で売られる小麦粉に入っている',
          ['新しい卵と牛乳', '純粋な海の塩', 'ビール工場の酵母を多めに'],
          'アッカムは、パン屋は「パンにみょうばんを入れていない」と言いはるが、みょうばんのまざった粉を買わねばならず、それなしでは半分いたんだ粉から「軽く、白く、穴の多いパン」はできないと書く。工場が食べものに何を加えるかという心配は、200年前からある。']],
      f: { tm: 'Example: "Monday lunch, a convenience-store sandwich and a sweet drink: 7 minutes. I was still hungry and bought a snack at 3 pm. Wednesday, rice, soup and three side dishes eaten at half speed: 21 minutes. I felt full about 15 minutes in and left some rice. Eating slowly did not make me eat less of everything, but it made me notice fullness before the plate was empty."',
        tmj: '例：「月曜の昼、コンビニのサンドイッチと甘い飲みもの：7分。まだおなかがすいていて、3時におかしを買った。水曜、ご飯・汁・おかず3つを半分の速さで：21分。15分ごろおなかいっぱいに感じ、ご飯を少し残した。ゆっくり食べても全部へるわけではないが、皿が空になる前に満腹に気づけた。」',
        refs: ['C. Monteiro, G. Cannon, M. Lawrence, M. L. da Costa Louzada, P. Pereira Machado (2019), Ultra-processed foods, diet quality, and health using the NOVA classification system, FAO', 'K. Hall et al. (2019), Ultra-processed diets cause excess calorie intake and weight gain: an inpatient randomized controlled trial of ad libitum food intake, Cell Metabolism 30', 'F. Accum (1820), A Treatise on Adulterations of Food, and Culinary Poisons'] },
      ...RD(src('C. A. Monteiro, G. Cannon, M. Lawrence, M. L. da Costa Louzada and P. Pereira Machado, Ultra-processed foods, diet quality, and health using the NOVA classification system (FAO, 2019): sections 1, 2, 3 and 5', 'C・A・モンテイロほか『NOVA 分類による超加工食品・食事の質・健康』（FAO、2019年）第1・2・3・5節', 'https://www.fao.org/3/ca5644en/ca5644en.pdf', 84,
          'Write the four NOVA groups with two examples each. In section 3, note what happens to diet quality as the share of ultra-processed food rises. Find the description of the Hall 2019 study in the report. Then look at your own last day of meals: which group did each item belong to?',
          'NOVA の4つのグループを、例を二つずつつけて書く。第3節で、超加工食品の割合がふえると食事の質がどうなるかをメモする。報告の中で、2019年のホールの研究を説明している所をさがす。それから自分の昨日の食事を見る：それぞれどのグループだった？'),
        src('F. Accum, A Treatise on Adulterations of Food, and Culinary Poisons (1820), "Culinary Poisons: Preliminary Observations"', 'F・アッカム『食品の混ぜものと料理の毒についての論』（1820年）「料理の毒：前おき」', GB(19031), 31,
          'List the adulterations Accum names (bread, beer, wine, tea, pickles and others) and the tricks used. Which problems did later food laws solve, and which worries about industrial food remain today in a new form?',
          'アッカムのあげる混ぜもの（パン・ビール・ワイン・茶・つけものなど）と、そのやり方を書き出す。のちの食品の法律で解決したのはどれ？ 工場の食べものへの心配で、形を変えて今も残るのはどれ？'),
        tb('ap', '24.7', 'Nutrition and Diet', '24-7-nutrition-and-diet', 15,
          'Note the main nutrients and what the body uses each one for. Why can two diets with the same nutrients on paper still lead people to eat different amounts?',
          'おもな栄養素と、体がそれぞれを何に使うかをメモする。紙の上で同じ栄養素の二つの食事でも、食べる量がちがってくることがあるのはなぜ？'),
        qp('ap', 24, 'ct', 'Answer one question on nutrition and diet in writing.', '栄養と食事の問いに一つ書いて答える。')),
      px: [['Name the four NOVA groups.', 'Unprocessed or minimally processed foods; processed culinary ingredients (such as oil, sugar, salt); processed foods; ultra-processed foods.', 'Four.'],
        ['In the 2019 NIH study, how much more did people eat on the ultra-processed diet, and what happened to their weight?', 'About 500 more calories a day; they gained about 0.9 kg in two weeks, and lost weight on the minimally processed diet.', '500 and 0.9.'],
        ['Why does the FAO report say most national dietary guidelines miss something important?', 'Because they focus on nutrients and food groups and do not address how processing affects the nature and quality of food; Brazil’s 2014 guidelines were an exception.', 'Processing.'],
        ['According to Accum, why was food adulteration spreading in his time?', 'Because it was hard to detect, and dealers could buy ready-made mixtures from druggists who supplied brewers, grocers and others.', 'Hard to detect.'],
        ['What are the three macronutrients (Anatomy and Physiology 2e, 24.7)?', 'Carbohydrates, lipids (fats) and proteins.', 'Three.'],
        ['Write a short paragraph: name one ultra-processed food you eat often and one change that would replace it.', 'Example: "I eat instant noodles about three times a week. I could cook a big pot of noodle soup with vegetables on Sunday and reheat it, which takes about the same time on weekdays."', 'Food plus swap.']],
      pxj: [['NOVA の4つのグループは？', '加工していないか少しだけ加工した食べもの、料理用の加工材料（油・砂糖・塩など）、加工食品、超加工食品。', '4つ。'],
        ['2019年の米国立衛生研究所の研究で、超加工の食事の人はどれだけ多く食べ、体重はどうなった？', '1日に約500キロカロリー多く食べ、2週間で約0.9キロふえた。加工の少ない食事ではへった。', '500と0.9。'],
        ['FAO の報告は、多くの国の食事の指針が大切なことを見落としていると言う。何を？', '栄養素と食品のグループに集中し、加工が食べものの性質と質をどう変えるかをあつかっていないこと。ブラジルの2014年の指針は例外。', '加工。'],
        ['アッカムによると、なぜ当時、食べものの混ぜものが広がっていた？', '見つけにくかったし、ビール屋・食料品屋などに混ぜものを用意する薬屋から、できあいのものを買えたから。', '見つけにくい。'],
        ['3つの主要栄養素は？（Anatomy and Physiology 2e 24.7）', '炭水化物・脂質（脂肪）・たんぱく質。', '3つ。'],
        ['短い段落で書く：よく食べる超加工食品を一つと、それにかわるものを一つ書く。', '例：「インスタントラーメンを週に3回くらい食べる。日曜に野菜入りのめんスープを大なべで作って温めなおせば、平日もほぼ同じ時間ですむ。」', '食べものとかわり。']]
    },
    las240u12: {
      w: ['The FAO estimated in 2011 that roughly one third of food produced for people, about 1.3 billion tonnes a year, was lost or wasted along the supply chain.',
        'Later UN reports, which measured waste in shops, restaurants and homes, found that households throw away more food than any other single sector.',
        'Since 2013, Korean households have paid by the amount of food waste they throw away, often in prepaid bags or in card-reader bins that weigh each family’s waste.',
        null,
        'France’s 2016 law bans large supermarkets from destroying unsold food that is still edible. They must sign agreements to donate it to charities instead.'],
      wj: ['FAO は2011年に、人のためにつくられた食べもののおよそ3分の1、年に約13億トンが、届くまでのあいだに失われたり捨てられたりしていると見積もった。',
        'あとの国連の報告は、店・飲食店・家庭のむだをはかり、家庭がほかのどの部門より多く捨てていると分かった。',
        '2013年から、韓国の家庭は捨てる生ごみの量に応じてはらう。前ばらいのふくろや、家ごとに量をはかるカード読みとりの箱を使うことが多い。',
        null,
        'フランスの2016年の法律は、大きなスーパーが、まだ食べられる売れ残りをすてることを禁じる。かわりに慈善団体に寄付する約束をしなければならない。'],
      r: {
        3: ['A country loses a large share of its tomatoes between the farm and the market, because there is no cold storage and the trucks are slow. Which action fits the FAO’s analysis best?', 'Invest in storage, cooling and transport after harvest',
          ['Run campaigns telling households to finish their plates', 'Ban supermarkets from selling imperfect fruit', 'Grow fewer tomatoes so that less is lost'],
          'The FAO found that in low-income countries most losses happen early, from harvest to processing, because of weak storage, cooling and transport. Household campaigns fit rich countries, where most waste happens at the end of the chain.']
      },
      rj: {
        3: ['ある国では、畑から市場までのあいだにトマトの多くが失われる。冷やしておく場所がなく、トラックもおそいから。FAO の分析にいちばん合う対策は？', '収穫のあとの保存・冷やすこと・運ぶことに投資する',
          ['家庭に残さず食べるよう呼びかける', 'スーパーが形の悪い果物を売るのを禁じる', '失う分がへるよう、トマトを少なく作る'],
          'FAO は、所得の低い国では、むだの多くが収穫から加工までの早い段階で、保存・冷やすこと・運ぶことの弱さから起こると見つけた。家庭への呼びかけは、むだの多くが最後に起こる豊かな国に合う。']
      },
      x: [['According to the FAO’s 2011 study Global Food Losses and Food Waste, how much food per person per year do consumers waste in Europe and North America, compared with sub-Saharan Africa and South/Southeast Asia?', 'About 95–115 kg in Europe and North America, but only 6–11 kg in sub-Saharan Africa and South/Southeast Asia',
          ['About the same amount everywhere', 'More in sub-Saharan Africa than in Europe', 'Less than 1 kg everywhere'],
          'The study estimates consumer waste of 95–115 kg per person per year in Europe and North America and 6–11 kg in sub-Saharan Africa and South/Southeast Asia. Poorer regions lose food early in the chain; richer ones waste it at the end.'],
        ['A supermarket chain rejects carrots that are slightly bent or not bright orange, although they are safe to eat. According to the FAO report’s example from a British farm, what happens to such carrots?', 'They are graded out by sensor machines before reaching shops and sent off as animal feed',
          ['They are sold at the same price in the same shops', 'They are always given to food banks', 'They are exported to other countries'],
          'In Box 2, the report describes a farm supplying the chain Asda, where photographic sensors swept carrots with a bend, blemish or break into a livestock feed container. Appearance standards create waste before food ever reaches a shelf.']],
      xj: [['FAO の2011年の研究『世界の食料ロスと食品廃棄』によると、ヨーロッパと北アメリカの消費者は1人1年にどれくらい食べものを捨て、サハラ以南のアフリカと南・東南アジアではどれくらい？', 'ヨーロッパと北アメリカでは約95〜115キロ、サハラ以南のアフリカと南・東南アジアでは6〜11キロだけ',
          ['どこでもほぼ同じ', 'サハラ以南のアフリカのほうがヨーロッパより多い', 'どこでも1キロより少ない'],
          '研究は、消費者のむだを、ヨーロッパと北アメリカで1人1年95〜115キロ、サハラ以南のアフリカと南・東南アジアで6〜11キロと見積もる。貧しい地域は早い段階で失い、豊かな地域は最後に捨てる。'],
        ['スーパーのチェーンが、少し曲がったり、あざやかなオレンジ色でなかったりするにんじんを、食べても安全なのに受けとらない。FAO の報告のイギリスの農場の例では、そういうにんじんはどうなる？', '店に届く前にセンサーの機械ではじかれ、家畜のえさに回される',
          ['同じ店で同じ値段で売られる', 'いつもフードバンクに寄付される', 'ほかの国に輸出される'],
          '報告の囲み2は、チェーンのアズダに出す農場で、写真のセンサーが、曲がり・きず・折れのあるにんじんを家畜のえさの入れものに落としていたと書く。見た目の基準が、たなに届く前からむだをつくる。']],
      f: { tm: 'Example: "Day 1: half a bowl of rice (cooked too much) and the outer leaves of a cabbage. Day 2: two slices of bread that went moldy, and a yogurt past its date. Day 3: leftover tteokbokki I forgot in the fridge. The bread and the tteokbokki were avoidable: I could freeze bread when I buy it and put leftovers at the front of the fridge. The cabbage leaves could become soup."',
        tmj: '例：「1日目：ご飯半分（たきすぎ）とキャベツの外の葉。2日目：かびたパン2まいと、期限切れのヨーグルト。3日目：冷蔵庫でわすれていた残りのトッポッキ。パンとトッポッキはさけられた。パンは買ったときに冷凍し、残りものは冷蔵庫の手前におけばよい。キャベツの葉はスープにできた。」',
        refs: ['J. Gustavsson, C. Cederberg, U. Sonesson, R. van Otterdijk, A. Meybeck (2011), Global Food Losses and Food Waste: Extent, Causes and Prevention, FAO', 'UNEP (2021), Food Waste Index Report 2021', 'France, Loi n° 2016-138 relative à la lutte contre le gaspillage alimentaire (Garot law)'] },
      ...RD(src('J. Gustavsson, C. Cederberg, U. Sonesson, R. van Otterdijk and A. Meybeck, Global Food Losses and Food Waste: Extent, Causes and Prevention (FAO, 2011), sections 1–5', 'J・グスタフソンほか『世界の食料ロスと食品廃棄：規模・原因・ふせぎ方』（FAO、2011年）第1〜5節', 'https://www.fao.org/4/mb060e/mb060e00.pdf', 47,
          'Note the difference between "food loss" and "food waste" as the report defines them. Make a two-column table of the main causes in low-income and in medium- and high-income countries, with one way to prevent each. Read Box 2 on carrots.',
          '報告の定める「食料ロス」と「食品廃棄」のちがいをメモする。所得の低い国と、中・高所得の国のおもな原因を2列の表にし、それぞれのふせぎ方を一つ書く。にんじんの囲み2を読む。'),
        src('US Environmental Protection Agency, "Wasted Food Scale" (2023)', '米国環境保護庁「むだになった食べもののはしご（Wasted Food Scale）」（2023年）', 'https://www.epa.gov/sustainable-management-food/wasted-food-scale', 11,
          'Draw the scale from the most preferred to the least preferred pathway. Where do Korean food-waste feed and compost and France’s donation law fit on it?',
          'いちばんのぞましい道から、いちばんのぞましくない道まで、はしごを図にする。韓国の生ごみの飼料・たい肥や、フランスの寄付の法律は、どこに入る？'),
        tb('ec', '12.1', 'The Economics of Pollution', '12-1-the-economics-of-pollution', 11,
          'Read about negative externalities. Explain how charging households by the amount of food waste makes them pay part of the social cost of what they throw away.',
          '負の外部性を読む。生ごみの量に応じて家庭にはらわせると、捨てるものの社会のコストの一部を家庭がはらうことになる。それを説明する。'),
        tb('ec', '12.3', 'Market-Oriented Environmental Tools', '12-3-market-oriented-environmental-tools', 15,
          'Compare pollution charges with command-and-control rules. Is Korea’s pay-by-weight food-waste fee closer to a pollution charge or to a rule? What are its advantages?',
          '汚染への料金と、命令と規制の決まりをくらべる。韓国の重さに応じた生ごみの料金は、汚染への料金と決まりのどちらに近い？ その長所は？'),
        qp('ec', 12, 'ct', 'Answer one question in writing, using food waste as your example.', '生ごみを例にして、一つ書いて答える。')),
      px: [['About how much food did the FAO estimate is lost or wasted each year, and what share is that?', 'About 1.3 billion tonnes a year, roughly one third of food produced for people.', 'One third.'],
        ['What is the difference between food loss and food waste in the FAO report?', 'Food loss happens in production, post-harvest and processing; food waste happens at the end of the chain, in retail and by consumers.', 'Early vs late.'],
        ['Why does wasted food harm the climate even after it is thrown away?', 'Rotting food in landfills releases methane, and all the water, land, energy and labor used to grow it were also wasted.', 'Methane.'],
        ['How do many Korean apartment complexes measure household food waste?', 'With bins that read a resident card and weigh each family’s waste, so the fee matches the amount.', 'Card bins.'],
        ['What is a negative externality (Principles of Economics 3e, 12.1)?', 'A cost that falls on people outside a transaction, who did not agree to it, such as pollution from a factory.', 'Cost to others.'],
        ['Write a short paragraph: which policy would cut food waste most where you live, and why?', 'Example: "Pay-as-you-throw fees: when waste has a visible price, people buy and cook less. Korea’s weighing bins show the idea works in apartment buildings."', 'Policy plus reason.']],
      pxj: [['FAO は、毎年どれだけの食べものが失われたり捨てられたりしていると見積もった？ それは何割？', '年に約13億トン。人のためにつくられた食べもののおよそ3分の1。', '3分の1。'],
        ['FAO の報告で、食料ロスと食品廃棄のちがいは？', '食料ロスは生産・収穫のあと・加工で起こり、食品廃棄は鎖の最後、店と消費者で起こる。', '早いか、おそいか。'],
        ['捨てた食べものが、捨てたあとも気候に悪いのはなぜ？', 'うめ立て地でくさるとメタンが出るうえ、育てるのに使った水・土地・エネルギー・労働もむだになるから。', 'メタン。'],
        ['韓国の多くのマンションは、家庭の生ごみをどうはかる？', '住民カードを読みとり、家ごとの量をはかる箱で。料金が量に合う。', 'カードの箱。'],
        ['負の外部性とは？（Principles of Economics 3e 12.1）', '取り引きの外にいて、同意していない人にかかるコスト。工場の汚染など。', 'ほかの人へのコスト。'],
        ['短い段落で書く：自分の住む所で生ごみをいちばんへらす政策はどれ？ それはなぜ？', '例：「捨てた量に応じた料金。むだに見える値段がつくと、買う量と作る量をへらす。韓国の量をはかる箱は、マンションでこの考えが働くことを示す。」', '政策と理由。']]
    },
    las240u13: {
      w: ['Our World in Data, using Poore and Nemecek’s data, puts food systems at about 26 percent of global greenhouse-gas emissions, counting land use, farming, processing, transport and retail.',
        'Beef from beef herds averaged around 100 kg of CO2-equivalent per kilogram, mainly from land use and methane from cattle digestion. Peas, beans and tofu were often around 1 to 3 kg.',
        null,
        'In flooded paddies, microbes that live without oxygen break down organic matter and release methane. Wheat fields are not flooded, so this source is missing.',
        'Among farms producing the same food, the most polluting beef farms emitted many times more than the cleanest. So how food is produced also matters, not only which food.'],
      wj: ['Our World in Data は、プアとネメチェクのデータを使い、食のしくみを世界の温室効果ガスの約26％とする。土地の利用・農業・加工・輸送・小売りをふくむ。',
        '肉牛の群れからの牛肉は、1キロあたり平均で約100キロの二酸化炭素相当を出した。おもに土地の利用と、牛の消化から出るメタン。豆・豆類・とうふは多くが1〜3キロほど。',
        null,
        '水をはった田では、酸素なしで生きる微生物が有機物を分解し、メタンを出す。小麦の畑は水をはらないので、このもとがない。',
        '同じ食べものをつくる農場のあいだでも、いちばん多く出す牛肉の農場は、いちばん少ない農場の何倍も出した。だから、どの食べものかだけでなく、どうつくるかも大切。'],
      r: {
        2: ['A shopper must choose between beef from a nearby farm and dried peas shipped by sea from another continent. Based on Poore and Nemecek’s findings, which choice lowers emissions more?', 'The imported peas, because what the food is matters far more than how far it traveled',
          ['The local beef, because transport is the largest part of every food’s footprint', 'Both are the same, because all food has equal emissions', 'Neither, because food has no emissions at all'],
          'For most foods transport is a small share of emissions, around 6 percent on average and only about 0.5 percent for beef from beef herds. Beef’s footprint comes mainly from land use and methane, so even local beef emits far more than peas from far away. Air-freighted food is the exception.']
      },
      rj: {
        2: ['買いものをする人が、近くの農場の牛肉と、ほかの大陸から船で運ばれた乾燥えんどう豆のどちらかをえらぶ。プアとネメチェクの結果から、排出がより少ないのは？', '輸入のえんどう豆。どれだけ遠くから来たかより、何の食べものかのほうがずっと大切だから',
          ['近くの牛肉。輸送がどの食べものでもいちばん大きな部分だから', 'どちらも同じ。どの食べものも排出は等しいから', 'どちらでもない。食べものは排出しないから'],
          'ほとんどの食べもので、輸送は排出の小さな部分で、平均で約6％、肉牛の群れの牛肉では約0.5％だけ。牛肉の排出はおもに土地とメタンから来るので、近くの牛肉でも、遠くから来た豆よりずっと多く出す。飛行機で運ぶ食べものは例外。']
      },
      x: [['According to Our World in Data’s page "Environmental Impacts of Food Production", what share of global greenhouse-gas emissions comes from food production, and how much of the world’s habitable land is used for agriculture?', 'Over a quarter (26 percent) of emissions, and half of the world’s habitable land',
          ['About 1 percent of emissions and a tenth of the land', 'Three quarters of emissions and almost all land', 'No emissions, and only cities’ land'],
          'The page also notes that 70 percent of global freshwater withdrawals are used for agriculture. Food touches climate, land and water at the same time, which is why diet changes can matter.'],
        ['A café wants to cut its carbon footprint. It plans to buy only local ingredients but keep its beef burgers. Based on Our World in Data’s article on eating local, what is the best advice?', 'Cutting beef would matter far more, because transport is usually under 10 percent of a food’s emissions and only about 0.5 percent for beef; avoid air-freighted foods',
          ['Buying local is the most important step, so the plan is perfect', 'Switch to air-freighted vegetables, which have the lowest emissions', 'Packaging is the biggest part of every food’s emissions'],
          'The article says "eating local" is often misguided advice: land use and farm-stage emissions make up more than 80 percent of most foods’ footprint. Avocados shipped by boat from Mexico to the UK add only about 8 percent in transport.']],
      xj: [['Our World in Data の「食料生産の環境への影響」によると、世界の温室効果ガスのどれだけが食料生産から来る？ 人が住める土地のどれだけが農業に使われている？', '排出の4分の1以上（26％）と、住める土地の半分',
          ['排出の約1％と、土地の10分の1', '排出の4分の3と、ほぼすべての土地', '排出はなく、都市の土地だけ'],
          'このページは、世界でくみ上げる淡水の70％が農業に使われるとも書く。食べものは気候・土地・水に同時にふれるので、食事を変えることに意味がある。'],
        ['カフェが二酸化炭素をへらしたい。地元の材料だけを買うが、牛肉のハンバーガーは残すつもり。Our World in Data の「地元で食べる」についての記事から、いちばんよい助言は？', '牛肉をへらすほうがずっと効く。輸送はふつう食べものの排出の10％未満で、牛肉では約0.5％だけ。飛行機で運ぶ食べものはさける',
          ['地元で買うのがいちばん大切なので、計画は完ぺき', '飛行機で運ぶ野菜がいちばん排出が少ないので、それにかえる', 'どの食べものでも、包装が排出のいちばん大きな部分'],
          '記事は、「地元で食べる」はしばしば的はずれな助言だと言う。多くの食べものでは、土地の利用と農場での排出が80％以上をしめる。メキシコからイギリスへ船で運ぶアボカドでも、輸送は約8％だけ。']],
      f: { tm: 'Example: "This week I ate beef twice: bulgogi on Tuesday and a burger on Saturday. I can swap the Saturday burger for a chicken burger, or bean-and-tofu jjigae at home. If a beef burger patty is about 150 g, swapping it for tofu saves around 14 kg of CO2-equivalent, about what a car emits driving 80 to 100 km."',
        tmj: '例：「今週は牛肉を2回食べた。火曜のプルコギと土曜のハンバーガー。土曜のハンバーガーは、チキンバーガーか、家での豆ととうふのチゲにかえられる。牛肉のパティが約150グラムなら、とうふにかえると約14キロの二酸化炭素相当がへる。車で80〜100キロ走るのと同じくらい。」',
        refs: ['J. Poore, T. Nemecek (2018), Reducing food’s environmental impacts through producers and consumers, Science 360', 'H. Ritchie, P. Rosado, M. Roser, Environmental Impacts of Food Production, Our World in Data', 'IPCC (2019), Climate Change and Land: Summary for Policymakers'] },
      ...RD(src('H. Ritchie, P. Rosado and M. Roser, "Environmental Impacts of Food Production", Our World in Data', 'H・リッチーほか「食料生産の環境への影響」（Our World in Data）', 'https://ourworldindata.org/environmental-impacts-of-food', 30,
          'Write down the shares of emissions, habitable land and freshwater used by agriculture. Look at the chart of greenhouse-gas emissions per kilogram of food: which three foods are highest, which three lowest?',
          '農業がしめる排出・住める土地・淡水の割合を書く。食べもの1キロあたりの温室効果ガスのグラフを見る：いちばん高い3つと、いちばん低い3つは？'),
        src('H. Ritchie, "You want to reduce the carbon footprint of your food? Focus on what you eat, not whether your food is local", Our World in Data', 'H・リッチー「食べものの炭素の足あとをへらしたい？ 地元かどうかより、何を食べるかに集中しよう」（Our World in Data）', 'https://ourworldindata.org/food-choice-vs-eating-local', 19,
          'Copy the figures for transport’s share of emissions. Why are air-freighted foods the exception, and which foods are usually flown?',
          '排出のうち輸送がしめる割合の数字を書きうつす。飛行機で運ぶ食べものが例外なのはなぜ？ ふつう飛行機で運ぶのはどんな食べもの？'),
        src('H. Ritchie, "Food production is responsible for one-quarter of the world’s greenhouse gas emissions", Our World in Data', 'H・リッチー「食料生産は世界の温室効果ガスの4分の1をしめる」（Our World in Data）', 'https://ourworldindata.org/food-ghg-emissions', 8,
          'List the four categories of food emissions and their shares (livestock and fisheries, crops, land use, supply chains).',
          '食の排出の4つの部分とその割合（家畜と漁業・作物・土地の利用・供給の鎖）を書き出す。'),
        tb('bi', '44.5', 'Climate and the Effects of Global Climate Change', '44-5-climate-and-the-effects-of-global-climate-change', 20,
          'Note how methane and carbon dioxide act as greenhouse gases. Which human activities in this section relate to food and farming?',
          'メタンと二酸化炭素が温室効果ガスとしてどう働くかをメモする。この節の人の活動のうち、食べものと農業に関係するのはどれ？'),
        tb('ec', '12.5', 'International Environmental Issues', '12-5-international-environmental-issues', 5,
          'Why is climate change harder to solve than local pollution? Use the idea that each country, or each eater, bears only a small part of the cost.',
          '気候変動が、地域の汚染より解決しにくいのはなぜ？ 国ひとつ、食べる人ひとりがコストの小さな部分しか負わない、という考えを使う。'),
        qp('bi', 44, 'ct', 'Answer one question in writing, and connect it to one food you eat.', '一つ書いて答え、自分の食べる食べもの一つと結びつける。')),
      px: [['About what share of global greenhouse-gas emissions comes from food systems?', 'About a quarter (26 percent).', 'A quarter.'],
        ['What are the two main sources of beef’s footprint?', 'Land use (including clearing forests for pasture and feed) and methane from cattle digestion.', 'Land and methane.'],
        ['What share of food emissions comes from supply chains, including transport, according to Our World in Data?', 'About 18 percent, which includes processing, transport, packaging and retail; transport alone is about 6 percent.', 'Under a fifth.'],
        ['Why do flooded rice paddies release methane?', 'Microbes in the waterlogged, oxygen-poor soil break down organic matter and produce methane.', 'No oxygen.'],
        ['Why is methane important for climate (Biology 2e, 44.5)?', 'It is a greenhouse gas that traps heat much more strongly than carbon dioxide per molecule, although it lasts a shorter time.', 'Strong greenhouse gas.'],
        ['Write a short paragraph: which one change in your eating would cut emissions most, and what would make it easy to keep?', 'Example: "Eating beef once a week instead of three times. It would be easy if I learned two tofu or chicken dishes I really like."', 'Change plus habit.']],
      pxj: [['世界の温室効果ガスのどれくらいが食のしくみから来る？', '約4分の1（26％）。', '4分の1。'],
        ['牛肉の排出のおもな二つのもとは？', '土地の利用（牧草地とえさのために森をきりひらくことをふくむ）と、牛の消化から出るメタン。', '土地とメタン。'],
        ['Our World in Data によると、輸送をふくむ供給の鎖は、食の排出のどれだけをしめる？', '約18％。加工・輸送・包装・小売りをふくみ、輸送だけでは約6％。', '5分の1未満。'],
        ['水をはった田がメタンを出すのはなぜ？', '水につかって酸素の少ない土の中で、微生物が有機物を分解してメタンをつくるから。', '酸素がない。'],
        ['メタンが気候に大切なのはなぜ？（Biology 2e 44.5）', '温室効果ガスで、1分子あたり二酸化炭素よりずっと強く熱をとじこめる。ただし残る時間は短い。', '強い温室効果ガス。'],
        ['短い段落で書く：食べ方で排出をいちばんへらす変化を一つと、それを続けやすくするものを書く。', '例：「牛肉を週3回から1回にする。本当に好きなとうふか鶏の料理を二つ覚えれば、続けやすい。」', '変化と習慣。']]
    },
    las240u14: {
      w: ['Sikgu is written with the characters for "eat" and "mouth". Family members are the people who eat together, which shows how closely Korean culture ties family to shared meals.',
        'In the British survey Dunbar analyzed, people who ate with others more often said they were happier and more satisfied with life, trusted others more and had more close friends.',
        'The data come from one survey at one time. They show a link but not its direction: happier, more sociable people may simply be invited to eat with others more often.',
        null,
        'Koshoku, "solitary eating", was coined in the 1980s for children who ate alone because their parents worked late. Today the concern includes older people who live alone.'],
      wj: ['食口（シック）は「食べる」と「口」の字で書く。家族とはいっしょに食べる人で、韓国の文化が家族と食事をどれほど強く結びつけるかが分かる。',
        'ダンバーが分析したイギリスの調査では、人といっしょに食べることが多い人ほど、幸せで生活に満足していると答え、人を信頼し、親しい友だちが多かった。',
        'データは一回の調査からのもの。つながりは示すが、その向きは示さない。もともと幸せで人づきあいのよい人が、食事にさそわれやすいだけかもしれない。',
        null,
        '孤食という言葉は1980年代に、親がおそくまで働くので一人で食べる子どものために生まれた。今は一人ぐらしのお年よりへの心配もふくむ。'],
      r: {
        3: ['A company wants new team members to trust each other quickly. Which plan uses the idea of commensality?', 'Have the team share lunch together regularly, at one table',
          ['Give each new member a private office with no shared space', 'Send longer and more detailed emails', 'Hold a written test on company rules'],
          'Commensality means eating together. Sharing a meal takes time, trust and coordination, so it signals that a relationship matters and gives people a regular chance to talk. That is why so many cultures use meals to build bonds.']
      },
      rj: {
        3: ['会社が、新しいチームの人どうしに早く信頼し合ってほしい。共食の考えを使う計画は？', 'チームで、ひとつのテーブルで、定期的にいっしょに昼食をとる',
          ['新しい人それぞれに、みんなの場所のない個室をわたす', 'もっと長くくわしいメールを送る', '会社の決まりの筆記試験をする'],
          '共食とは、いっしょに食べること。食事を分け合うには時間・信頼・調整がいるので、その関係が大切だというしるしになり、話す機会が定期的にできる。だから多くの文化が、食事できずなをつくる。']
      },
      x: [['In Plutarch’s Symposiacs (Table-Talk), Book II, Question 10, why does Hagias object to giving every guest a separate portion?', 'Because "we invite one another not barely to eat and drink, but to eat and drink together", and separate portions take away all fellowship',
          ['Because separate portions cost much more money', 'Because guests in his city were not allowed to use plates', 'Because he wanted to eat less than the others'],
          'Hagias says that separate messes make "many suppers, and many eaters, but no one sups with another." Plutarch answers that equal portions also have value, because equality is what "fastens towns to towns, and friends to friends." Both sides treat the meal as a way to build a community.'],
        ['In Lecture VII of his Lectures on the Religion of the Semites, what does William Robertson Smith say eating and drinking together did, "according to antique ideas"?', 'It tied those who shared the meal to one another by a bond of friendship and mutual obligation',
          ['It was only a way to save food', 'It made guests enemies of the host', 'It had no social meaning'],
          'Robertson Smith writes that "those who eat and drink together are by this very act tied to one another by a bond of friendship and mutual obligation," which is why the sacrificial meal expressed that a community shared one life. Modern anthropology calls this commensality.'],
        ['A host plans a dinner for 20 guests at one long table and wants a lively conversation that everyone can join. Which of Brillat-Savarin’s rules in Meditation XIV would you point out?', 'Never let the number of guests exceed twelve, so that the conversation may be general',
          ['Serve as many dishes as possible at the first course', 'Seat people with exactly the same job together', 'Keep the room as cold as possible'],
          'Brillat-Savarin’s first rule for the pleasures of the table is "Let the number of guests never exceed twelve, so that the conversation may be general." Modern research on group size agrees that conversations split when groups become large. Two tables of ten might work better.']],
      xj: [['プルタルコス『食卓歓談集』第2巻の問い10で、ハギアスは客一人ずつに別の取り分を出すことに、なぜ反対する？', '「わたしたちはただ食べたり飲んだりするためでなく、いっしょに食べたり飲んだりするために、たがいをまねく」のに、別の取り分は仲間らしさをすべてうばうから',
          ['別の取り分はお金がずっとかかるから', 'その町では客が皿を使えなかったから', '自分がほかの人より少なく食べたかったから'],
          'ハギアスは、別々の取り分は「夕食がたくさん、食べる人もたくさん、でもだれもいっしょに食べない」ようにすると言う。プルタルコスは、等しい取り分にも価値があり、平等こそ「町と町、友と友を結ぶ」と答える。どちらの側も、食事を共同体をつくる方法と見ている。'],
        ['『セム族の宗教』の第7講で、ロバートソン・スミスは、「古い考えでは」いっしょに食べたり飲んだりすることが何をしたと言う？', '食事を分け合った人どうしを、友情とたがいの義務のきずなで結んだ',
          ['食べものを節約するためだけだった', '客を主人の敵にした', '社会の意味はなかった'],
          'ロバートソン・スミスは「いっしょに食べ飲む者は、まさにその行いによって、友情とたがいの義務のきずなで結ばれる」と書く。だから神へのそなえものの食事は、共同体が一つのいのちを分け合うことを表した。今の人類学はこれを共食とよぶ。'],
        ['主人が、長いテーブル一つで20人の夕食会をひらき、みんなが加われるにぎやかな会話にしたい。ブリア＝サヴァランの第14の瞑想のどの決まりを伝える？', '会話がみんなのものになるよう、客は12人をこえないこと',
          ['最初の皿でできるだけ多くの料理を出す', 'まったく同じ仕事の人をいっしょにすわらせる', '部屋をできるだけ寒くする'],
          'ブリア＝サヴァランの食卓の楽しみの最初の決まりは「会話がみんなのものになるよう、客は12人をこえないこと」。グループの大きさについての今の研究も、人数が多いと会話が分かれると言う。10人のテーブル二つのほうがよいかもしれない。']],
      f: { tm: 'Example: "I invited a coworker I rarely talk to for kimbap at lunch. For the first ten minutes we talked about work, then about her hometown in Jeonju and the best bibimbap there. She offered me some of her side dish, and I felt the meal change from \'lunch with a coworker\' to \'lunch with a person\'. We agreed to try a Jeonju restaurant together next month."',
        tmj: '例：「ふだんあまり話さない同僚を、昼にキンパにさそった。最初の10分は仕事の話、それから彼女のふるさとの全州と、そこでいちばんのビビンバの話。彼女がおかずを分けてくれて、食事が『同僚との昼食』から『人との昼食』に変わった気がした。来月いっしょに全州料理の店に行くことにした。」',
        refs: ['R. Dunbar (2017), Breaking bread: the functions of social eating, Adaptive Human Behavior and Physiology 3', 'C. Fischler (2011), Commensality, society and culture, Social Science Information 50', 'J. A. Brillat-Savarin (1825), Physiologie du goût, Meditation XIV'] },
      ...RD(src('W. Robertson Smith, Lectures on the Religion of the Semites (3rd ed., 1927), Lecture VII "First-fruits, Tithes and Sacrificial Meals", pp. 254–268 (festivals, sacrificial feasts and the social element of worship)', 'W・ロバートソン・スミス『セム族の宗教』（1927年の第3版）第7講「初物・十分の一税・神への食事」254〜268ページ（祭り・そなえものの宴・礼拝の社会の面）', 'https://archive.org/details/lecturesonreligi0000smit_p1y2', 40,
          'Copy the sentence about those who eat and drink together. How does Robertson Smith describe the mood of ancient sacrificial feasts? Compare one of his examples with a holiday meal in your own family.',
          'いっしょに食べ飲む者についての文を書きうつす。ロバートソン・スミスは、昔のそなえものの宴のふんいきをどう書く？ 彼の例を一つ、自分の家の祝日の食事とくらべる。'),
        src('J. A. Brillat-Savarin, The Physiology of Taste (1825; English translation), Meditation XIV "On the Pleasures of the Table"', 'J・A・ブリア＝サヴァラン『美味礼讃』（1825年、英訳）第14の瞑想「食卓の楽しみについて」', GB(5434), 25,
          'Copy his distinction between "the pleasure of eating" and "the pleasures of the table". List his rules for a good dinner party. Which still work, and which show the views of his time (for example about women)?',
          '「食べる楽しみ」と「食卓の楽しみ」の区別を書きうつす。よい夕食会の決まりを書き出す。今も役に立つのはどれ？ 当時の見方（たとえば女性について）を表しているのはどれ？'),
        src('Plutarch, Symposiacs (Table-Talk), Book I, Question 2 "Whether the entertainer should seat the guests" and Book II, Question 10 "Whether the Ancients, who provided every one his mess, did better than we, who set many to the same dish" (Goodwin ed., Plutarch’s Essays and Miscellanies, vol. 3)', 'プルタルコス『食卓歓談集』第1巻の問い2「主人が客の席を決めるべきか」と第2巻の問い10「客一人ずつに取り分を出した昔の人と、大ぜいで同じ皿を囲むわたしたちと、どちらがよいか」（グッドウィン編の英訳、第3巻）', GB(78851), 31,
          'In Book I, Question 2, note why a guest left Timon’s feast and what Plutarch’s father says about seating. Then summarize Hagias’s argument and Plutarch’s reply in two sentences each. Which side would a Korean family sharing banchan take? Which side fits a Japanese set meal with individual dishes?',
          '第1巻の問い2で、客がティモンの宴から帰った理由と、席の決め方についてのプルタルコスの父の考えをメモする。それから、ハギアスの主張とプルタルコスの答えを、それぞれ2文でまとめる。おかずを分け合う韓国の家族はどちらの側？ 一人ずつの器の日本の定食はどちらに合う？'),
        [['OpenStax Introduction to Anthropology, 14.3 Food and Cultural Identity, sections "Food and Cultural Identity" and "Food and Gender"', 'https://openstax.org/books/introduction-anthropology/pages/14-3-food-and-cultural-identity', 13, 'Find the example of rice in Japanese commensal life. How does food mark who belongs to a group, and how is food work divided by gender in the examples given?', 'tb'],
          ['OpenStax Introduction to Anthropology 14.3「食べものと文化のアイデンティティ」の節「食べものと文化のアイデンティティ」「食べものとジェンダー」（英語）', 'https://openstax.org/books/introduction-anthropology/pages/14-3-food-and-cultural-identity', 13, '日本の共食の暮らしでの米の例をさがす。食べものは、だれがグループの仲間かをどう示す？ あげられた例で、食べものの仕事はジェンダーでどう分かれている？', 'tb']]),
      px: [['What does the Korean word sikgu literally mean?', 'Eating mouths: the people who eat together, used for family members.', 'Eat plus mouth.'],
        ['What did Dunbar’s 2017 analysis find, and what can it not prove?', 'People who ate with others more often reported more happiness, trust and close friends; it cannot prove that eating together causes these benefits.', 'Link, not cause.'],
        ['How does Brillat-Savarin distinguish the pleasure of eating from the pleasures of the table?', 'The pleasure of eating satisfies a need and is shared with animals; the pleasures of the table are a reflected feeling that comes from the place, the things and the people, and belong only to humans.', 'Need vs company.'],
        ['What does Plutarch answer to Hagias?', 'That equal portions have their own value, because equality binds friends and towns, and that sharing one dish leads greedy eaters to take more than their share.', 'Equality.'],
        ['What did koshoku first describe, and whom does the concern include today?', 'Children eating alone while their parents worked late; today it also includes older people living alone.', 'Alone.'],
        ['Write a short paragraph: what does sharing a meal do that sending a message cannot?', 'Example: "A meal takes an hour and gives us food to share, so we relax and talk about things we would never write. Offering someone the last piece shows care in a way no emoji can."', 'Time, sharing, care.']],
      pxj: [['韓国語の食口（シック）は、字のとおりだと何という意味？', '食べる口：いっしょに食べる人。家族のことに使う。', '食べる＋口。'],
        ['ダンバーの2017年の分析は何を見つけ、何は証明できない？', '人といっしょに食べることが多い人ほど、幸せ・信頼・親しい友だちが多いと答えた。いっしょに食べることがそれを起こすとは証明できない。', 'つながり、原因ではない。'],
        ['ブリア＝サヴァランは、食べる楽しみと食卓の楽しみをどう分ける？', '食べる楽しみは必要をみたすもので動物も持つ。食卓の楽しみは、場所・もの・人から来るふりかえる感じで、人だけのもの。', '必要と、なかま。'],
        ['プルタルコスはハギアスに何と答える？', '等しい取り分にも価値がある。平等が友と町を結ぶから。同じ皿だと、食いしんぼうが取り分より多く取ってしまう。', '平等。'],
        ['孤食は、はじめ何を表した？ 今はだれへの心配もふくむ？', '親がおそくまで働くあいだに一人で食べる子ども。今は一人ぐらしのお年よりもふくむ。', '一人。'],
        ['短い段落で書く：食事を分け合うことには、メッセージを送ることにできない何がある？', '例：「食事は1時間かかり、分け合う食べものがあるので、気が楽になり、書かないようなことも話す。最後のひと切れをすすめることは、どの絵文字よりも思いやりを伝える。」', '時間・分け合い・思いやり。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDR(ID, ED, pick('r'), pick('rj')); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las240', '2027-04', {
  "las240u8": {
    0: ["What was the first purpose of school lunch in Japan?","To feed children from poor families",["To teach table manners to rich children","To sell local farm products to parents","To let teachers eat with their students"],"It began with a school giving free meals to poor children; after World War II lunches spread and became part of education."]
  }
}, {
  "las240u8": {
    0: ["日本の学校給食のはじめの目的は？","貧しい家の子どもに食べさせること",["豊かな子どもに食事の作法を教えること","地元の農産物を親たちに売ること","先生が生徒といっしょに食べること"],"ある学校が貧しい子どもに無料で食事を出したのが始まり。戦後に広がり、教育の一部になった。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las240', '2027-04', {
  "las240u1": { q: {
    0: "It had no effect on the body at all, because people kept eating the same amount of raw food as before",
    1: "The study found no effect on the body at all, since raw food gives exactly the same energy as cooked food in every case, so eating raw is completely safe",
    2: "Whether chimpanzees chew their food or swallow it whole",
    3: "It removes all of the calories, so the gut has much less work left to do later",
    4: "Both chew for about the same time each day, since their teeth are almost the same size"
  }, x: {
    0: "It had no effect on the human body, because people used fire only to keep warm at night and to scare away wild animals",
    2: "Neither of them wrote about food or cooking at all, so the museum should not compare them, since one was a philosopher and the other studies only apes"
  } },
  "las240u2": { q: {
    1: "Add more salt to the dessert so that the tongue can find the fruit taste more easily and clearly, without needing any extra sugar at all",
    2: "Only for children, whose tongues still have separate taste zones",
    3: "A cold damages the taste buds on the tongue for several weeks or even months",
    4: "An old Chinese cookbook that divided the tongue into five regions for five tastes"
  }, x: {
    1: "Only the nose can taste food, while the mouth just helps with chewing and with swallowing"
  } },
  "las240u3": { q: {
    0: "Chilies are always warm when they are picked fresh from the plant in the sun",
    1: "Birds have no tongues, so they cannot feel any kind of taste at all",
    2: "Hot tea, because heat washes the chili away faster",
    3: "To attract mammals that will carry its seeds far away",
    4: "Count the seeds in each bottle carefully, because more seeds always means a hotter sauce for every type of chili pepper that is used"
  }, x: {
    0: "Through the eyes, which see the flame first and then tell the brain to move the foot away",
    1: "The sweet taste receptor, which is found all over the tongue and makes gum feel fresh"
  } },
  "las240u4": { q: {
    0: "Bread rises because of heat alone, and microbes have nothing to do with it at all",
    1: "Only bread and cakes in Western bakeries",
    2: "It removed all the calories from food, so people could eat much less and still survive",
    4: "Add salt so that the starch dissolves directly into alcohol, without needing any sugar at all in between"
  }, x: {
    0: "He had retired from teaching at the university, and brewing beer at home was simply his favorite hobby during many quiet years in the country",
    1: "They turn alcohol back into sugar whenever the air is cold, and they need a great deal of fresh oxygen to stay alive in the closed glass jar"
  } },
  "las240u5": { q: {
    0: "Humans never digested milk at any age, even as small babies",
    1: "People ate less meat and needed another source of protein from plants and grains",
    3: "Coffee is the only cause of the pain, and milk never matters at all, since the human body digests milk easily at every age and in every country",
    4: "Early chopsticks made of clay and of animal bone, for eating"
  }, x: {
    0: "In Britain after the year 1500, when cows were first brought to the islands by farmers who came from France",
    1: "The study proved the vitamin D explanation completely, showing that northern people needed milk because their long winters were so dark"
  } },
  "las240u6": { q: {
    0: "Dirt is always full of germs that can make all of us very sick",
    1: "Pigs were far too expensive for ordinary families to raise and to eat very often",
    2: "They make food cheaper and easier to buy for everyone in the group, rich or poor.",
    3: "Clean, because chewing the cud is enough by itself to make any land animal fit to eat",
    4: "They were poisonous when eaten raw in large amounts by anyone at all"
  }, x: {
    0: "Beans and lentils, which were eaten only by servants",
    1: "They had no religious meaning at all, and the rules were made only because pigs carried disease in the very hot weather of the region"
  } },
  "las240u7": { q: {
    0: "Everything had to be cooked as a soup or a stew so that it could be eaten easily with a spoon",
    2: "Manners never change from one century to the next, so table rules are the same everywhere"
  }, x: {
    1: "Medieval people always ate alone in their own rooms, so manners at the table did not matter to anyone at that time in history"
  } },
  "las240u8": { q: {
    1: "Give the students an entrance exam about the school lunch menus for the whole of the school year",
    2: "The referendum was never held, because the courts stopped it before the vote",
    3: "Curry rice with a big glass of cold milk",
    4: "Shops near the schools asked for it, because they wanted to sell more food to the city"
  }, x: {
    0: "Children were fed only on holidays and festival days, and their families paid the full cost of each meal in advance to the city",
    1: "Paris children cooked their own lunches at school, so every child learned to make healthy food for the family"
  } },
  "las240u9": { q: {
    0: "Nobody died in the famine, because the government gave food to every family in time",
    1: "Too many people for the land to feed, so the whole region simply ran out of rice that year",
    2: "They ban all food imports to protect their own farmers from low foreign prices and competition",
    4: "Aid agencies stopped helping hungry people and left all the work to markets"
  }, x: {
    0: "The Bengal famine of 1943, because India was a democracy with a free press that criticized the government too harshly to let it act at all",
    1: "It praises the landlords of Ireland for finding a clever new way to feed the poor, and Swift sincerely hoped that Parliament would make his plan into law that year"
  } },
  "las240u10": { x: {
    0: "No extra land at all, because farmers would simply have worked longer and harder on the same fields",
    1: "A cure for the potato blight that had destroyed many crops in Ireland"
  } },
  "las240u11": { q: {
    1: "People refused to eat the food and lost weight very quickly",
    2: "It used no real food at all, only special drinks and pills",
    4: "By color, price and the brand name printed on the box"
  }, x: {
    0: "Fermenting milk with bacteria to make yogurt or cheese at home, and drying fruit slowly in the sun so that it keeps longer through the cold winter months of the year",
    1: "Pure sea salt from the coast, mixed into the dough"
  } },
  "las240u12": { q: {
    2: "Only restaurants pay a fee, while homes throw food away for free",
    4: "Stop selling meat and dairy products in every shop"
  }, x: {
    0: "Less than 1 kg everywhere in the world, because almost all of the food that is bought is eaten in the end by someone",
    1: "They are always given to food banks so that poor families nearby can cook and eat them at home"
  } },
  "las240u13": { q: {
    1: "Peas and beans from farms"
  }, x: {
    1: "Packaging is the biggest part of every food's emissions, so the best advice is to buy food without plastic and to keep eating the local beef burgers exactly as planned"
  } },
  "las240u14": { q: {
    0: "A rice field that a family owns together with friends.",
    1: "Eating alone always causes illness, so people should never eat by themselves at all, even once",
    2: "It did not ask the people anything about their meals or their eating at all",
    4: "Monks eating their meals without any garlic or green onions"
  }, x: {
    0: "Because he wanted to eat much less than the others at the table, and separate portions would show everyone exactly how little he really ate",
    1: "It had no social meaning at all in ancient times, and people ate together only because there was one fire",
    2: "Keep the dining room as cold as possible so that all of the guests stay wide awake all night"
  } }
}, {
  "las240u1": { q: {
    0: "かむ時間をずっと長くしたので、あごと歯がどんどん大きく強くなり、脳はそのぶん小さくなった",
    1: "研究で長く生食を続けた人は、みんなすぐに太って体重がふえたので、生のものだけを食べると太りすぎになるという注意がいちばん大事になる",
    3: "熱がたんぱく質をすべて糖に変えて、そのまま血に入れるようにするから",
    4: "どちらも1日にほとんど同じ時間かむ。歯の大きさがほぼ同じだから"
  }, x: {
    0: "人の体には何の影響もなかった。火は夜にあたたまるためと、けものを追いはらうためだけに使われたから",
    2: "二人とも食べものや料理についてはまったく書いていないので、博物館はこの二人をくらべるべきではなく、別の人の本を使ったほうがよい"
  } },
  "las240u2": { q: {
    0: "目が色と形を見て、ほとんどすべての区別をしているから",
    1: "舌が果物の味をもっと見つけやすくなるように、デザートに塩を少しずつ、たくさん足していく",
    2: "子どものときだけ正しく、大人になると舌の地図はだんだん消えてしまう",
    3: "かぜのウイルスが、舌の上の味蕾を直接いためてしまうから",
    4: "最新の脳の画像研究で、舌の場所ごとに別の脳の部分が働くことがはっきりとわかった"
  }, x: {
    0: "砂糖と塩、それに冷たい水とあたたかいお湯",
    1: "鼻だけが食べものを味わうことができ、口はかむためだけにある"
  } },
  "las240u3": { q: {
    0: "舌に、辛味だけを感じるとくべつな味蕾がたくさんならんでいて、それが熱を感じるから",
    1: "鳥には舌がまったくないので、どんな味も何ひとつ感じないから",
    2: "熱いお茶。お茶の熱でトウガラシが流れていくから",
    4: "びんの中の種の数をひとつずつていねいに数える。種がたくさん入っているソースほど、いつもかならず辛くなるから"
  }, x: {
    0: "血が足から熱を頭までいっしょに運んでいくと考えた",
    1: "甘い味の受容体。舌のどこにでもあって、ガムをさわやかにするから"
  } },
  "las240u4": { q: {
    0: "発酵は月の満ち欠けが起こすもので、微生物はまったく関係がない",
    2: "発酵した食品は食べなくてもよいので、ほかの食べものを長く残せたから",
    4: "でんぷんが糖になるように、むした米をいったんこおらせてから、時間をかけてゆっくりとかしていく"
  }, x: {
    0: "発酵が月の満ち欠けのせいだということを、ビールの実験を使って世界の学者にはっきり示したかったから",
    1: "アルコールをまた糖にもどすことができることと、たくさんの新しい酸素がないと一日も生きていられないこと"
  } },
  "las240u5": { q: {
    0: "だれでも一生のあいだ、乳をまったく問題なく、年をとってもいつまでも消化できる",
    1: "人がそのころ肉を食べなくなって、ほかの食べものが必要になったから",
    3: "原因はコーヒーだけで、牛乳は関係ない。牛乳はどの年でも体がかんたんに消化できるので、チーズとのちがいも意味がない",
    4: "土と動物の骨でできた、とても古い初期の箸"
  }, x: {
    0: "1500年よりあとのイギリスで、フランスから牛がはじめて運ばれてきたときに、その農民たちのあいだで",
    1: "研究はビタミンDの説明を完全に証明した。北の人は冬が暗いので、乳を消化できる人だけが生きのこったとはっきり示した"
  } },
  "las240u6": { q: {
    1: "豚はとても高すぎて、ふつうの家族には買うことができなかったから",
    2: "食べものを安くして、みんなが手に入りやすくする",
    3: "食べてよい。反すうさえすれば、ひづめの形はまったく関係なく、それだけで十分だから",
    4: "においの強い野菜は、寺で毎日買うには高すぎたから"
  }, x: {
    0: "豆とレンズ豆、それに米と麦で作ったパン",
    1: "宗教の意味はまったくなく、暑い国では豚が病気を運ぶので、そのために禁じただけだった"
  } },
  "las240u7": { q: {
    2: "作法は決して変わらず、どの時代のどの国でもまったく同じままだったということ"
  }, x: {
    1: "テーブルマナーは中世からまったく変わっていないので、今の作法もそのころの作法とまったく同じだということになる"
  } },
  "las240u8": { q: {
    2: "学校給食がすべて止まり、子どもは家から弁当を持ってくるようになった",
    3: "パンと牛乳、それにいちごジャム",
    4: "学校の近くの店が、もっとたくさんの食べものを売りたいと、市にくりかえしたのんだから"
  }, x: {
    0: "休みの日と祭りの日だけ食事を出し、その費用は子どもの家族が前もってすべてはらうしくみだった",
    1: "パリは食堂の費用があまりに高すぎたので、学校の食堂をたった数年でとじてしまったということ"
  } },
  "las240u9": { q: {
    0: "政府がすぐに食料を配ったので、ベンガルではだれひとり亡くならなかった",
    1: "国全体の食料の総量が大きくへって、近くの市場の米もすべてなくなってしまったから",
    2: "自分の国の農家を守るために、外国からの安い食料の輸入を法律ですべて禁じる",
    4: "援助は民主主義の国にだけ行き、ほかの国にはまったく送らないようになった"
  }, x: {
    0: "ノルウェーの飢饉。新聞が政府をあまりにきびしく批判しすぎたので、政府が政策を直すことができなかったから",
    1: "栄養の科学の報告で、スウィフトは本気で、赤ちゃんを売れば貧しい家族がお金と食べものを両方とも得られると、ていねいに計算している"
  } },
  "las240u10": { x: {
    0: "まったく必要なかった。農民が同じ畑でもっと長い時間働けば、それでよかったから"
  } },
  "las240u11": { q: {
    0: "色と形、それにお店の値段",
    1: "少なく食べて、2週間でかなりやせていった",
    4: "色と値段と、箱にのっている会社の名前やマーク"
  }, x: {
    0: "野菜に塩だけを足して、家でそのままつけものにするような、昔からある方法と、どこの家の台所にでもあるふつうの材料",
    1: "純粋な海の塩。遠い海辺から運ばれてきて、パンの生地にたくさん混ぜこまれる"
  } },
  "las240u12": { q: {
    2: "どの家も、捨てる量にはまったく関係なく、全員がまったく同じ料金",
    4: "肉と乳製品を売ることを、すべて完全にやめる"
  }, x: {
    0: "どこでもほぼ同じで、1人1年に約50キロずつ、世界のどの地域でもだいたい同じくらいの量の食べものを捨てている",
    1: "ほかの国に輸出されて、そこの市場でふつうの値段で売られている"
  } },
  "las240u13": { q: {
    4: "運ぶ距離の長さだけが、農場どうしの大きな差を生んでいた"
  }, x: {
    1: "地元で買うことがいちばん大切なので、その計画は完ぺき。牛肉のハンバーガーも地元の店で買えば、排出はほとんどなくなるので変えなくてよい"
  } },
  "las240u14": { q: {
    0: "家族みんなでいっしょにもつ田んぼのこと",
    1: "食事は人と人の関係とは、まったく何も結びつかないことがはっきりわかった",
    4: "学校で給食を配る係をする、当番の生徒のこと"
  }, x: {
    0: "別の取り分を出すと、料理にお金がずっと多くかかってしまうので、主人がとてもこまるから。ハギアスはお金のむだを何よりもきらい、いつも客に節約をすすめていた",
    1: "客を主人の敵にして、食事のあいだにたがいにはげしく争い合うようにさせた"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las240', '2027-04', {
  "las240u1": {"now":["Cooking shows and meal kits help people make food at home.","Wrangham argues cooking let our ancestors get more energy and grow bigger brains. Cooking still shapes how we live together."],"nowj":["料理番組やミールキットが、家で料理をする手助けになる。","ランガムは、料理で祖先がより多くのエネルギーを得て脳を大きくしたと論じる。料理は今も、いっしょの暮らし方を形づくる。"]},
  "las240u2": {"now":["With a stuffy nose from a cold, your food tastes bland.","Most of flavor comes from smell, not the tongue. Food makers still design aromas carefully."],"nowj":["かぜで鼻がつまると、食べ物の味がうすく感じる。","味の多くは舌でなく鼻から来る。食品会社は今も、香りをていねいに設計する。"]},
  "las240u3": {"now":["Spicy food challenges go viral online.","Capsaicin triggers pain receptors, not taste. People still enjoy this \"safe pain.\""],"nowj":["激辛チャレンジがネットで話題になる。","カプサイシンは味でなく痛みの受容体を刺激する。人は今も、この「安全な痛み」を楽しむ。"]},
  "las240u4": {"now":["Fermented foods like kimchi, yogurt and kombucha are popular for health.","Microbes make bread, cheese, kimchi and more. Fermentation is still a key part of food culture."],"nowj":["キムチ、ヨーグルト、コンブチャなどの発酵食品が健康のため人気だ。","微生物がパン、チーズ、キムチなどを作る。発酵は今も、食文化の大事な一部だ。"]},
  "las240u5": {"now":["Lactose-free milk sits on supermarket shelves.","Most adults worldwide can't fully digest milk; only some populations evolved to. Food products still adapt to our genes."],"nowj":["スーパーの棚に乳糖ゼロの牛乳が並ぶ。","世界の大人の多くは牛乳を十分に消化できず、一部の人々だけが進化でそうなった。食品は今も、遺伝子に合わせる。"]},
  "las240u6": {"now":["Restaurants label halal, kosher or vegetarian options.","Food taboos come from religion, identity and history, not only health. Respecting them is still part of hospitality."],"nowj":["レストランが、ハラール、コーシャ、ベジタリアンの料理を表示する。","食べ物の禁忌は健康だけでなく、宗教、自分らしさ、歴史から来る。それを尊重することは今も、もてなしの一部だ。"]},
  "las240u7": {"now":["Foreign visitors learn to use chopsticks at a Korean restaurant.","Utensils shape cooking styles and manners. Eating tools still reflect cultural history."],"nowj":["外国からの客が、韓国料理店で箸の使い方を覚える。","食器は料理の仕方とマナーを形づくる。食べる道具は今も、文化の歴史を映す。"]},
  "las240u8": {"now":["A city debates whether to offer free school lunches to all students.","School lunch raises questions of who should be fed and what is healthy. It is still a political issue."],"nowj":["市が、全生徒に無料の給食を出すかを議論する。","給食は、だれを食べさせるか、何が健康かという問いを生む。今も、政治の問題だ。"]},
  "las240u9": {"now":["Food prices spike, and poor families can't afford meals even with full shops.","Sen showed famines come from lost access to food, not just shortage. Income and rights still decide who eats."],"nowj":["食べ物の値段が急に上がり、店に品物はあっても貧しい家庭は買えない。","センは、飢饉は品不足だけでなく、食べ物を手に入れる力の喪失から来ると示した。収入と権利は今も、だれが食べられるかを決める。"]},
  "las240u10": {"now":["Scientists develop crops that resist drought and heat.","Borlaug's short wheat boosted yields and fed millions. Plant breeding still matters for food security."],"nowj":["科学者が、干ばつや暑さに強い作物を開発する。","ボーローグの短い小麦は収穫を増やし、何百万人を養った。品種改良は今も、食料の安全に大事だ。"]},
  "las240u11": {"now":["You finish a bag of chips without noticing.","Hall's study found people ate more calories on an ultra-processed diet. Food design still affects how much we eat."],"nowj":["気づかないうちにポテトチップスを1袋食べ終える。","ホールの研究では、超加工食品の食事でより多くのカロリーをとった。食べ物の設計は今も、食べる量に影響する。"]},
  "las240u12": {"now":["A supermarket sells \"ugly\" vegetables at a discount instead of throwing them away.","About a third of food is lost or wasted. Cutting waste still saves money and emissions."],"nowj":["スーパーが、形の悪い野菜を捨てずに値引きして売る。","食べ物の約3分の1が失われたり捨てられたりする。むだを減らすことは今も、お金と排出を節約する。"]},
  "las240u13": {"now":["A menu shows the carbon footprint of each dish.","Poore and Nemecek found some foods, like beef, emit far more than others. Food choices still affect the climate."],"nowj":["メニューに、料理ごとの炭素の足あとが表示される。","プーアとネメチェクは、牛肉など一部の食べ物は他よりずっと多く排出すると見つけた。食べ物の選択は今も、気候に影響する。"]},
  "las240u14": {"now":["Coworkers who eat lunch together build closer bonds.","The Korean word sikgu means \"those who eat together.\" Shared meals still create belonging."],"nowj":["いっしょに昼食をとる同僚は、より親しくなる。","韓国語の「食口」は「いっしょに食べる人」という意味。食事を共にすることは今も、所属感を作る。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las240', '2027-04', {
  "las240u1": {"3":["A cook boils a hard potato until it turns soft. How does heat make food easier to digest?","It breaks down starch and proteins so the gut can absorb them more easily",["It removes all of the calories, so the gut has much less work left to do later","It turns protein into sugar","It kills the taste buds"],"Heat breaks down starch and proteins and softens tough fibers, so the gut can absorb more of the energy with less work. Cooking does not remove calories; it makes more of them usable."]},
  "las240u2": {"0":["Mina closes her eyes and still tells a strawberry from a mango at once. Why is this so easy?","Most of flavor comes from smell rising into the nose as you chew",["The tongue has a special zone for each fruit","The eyes do all the work","Strawberries are always sweeter"],"When you chew, aromas rise from the back of the mouth into the nose (retronasal smell). The tongue only reports sweet, sour and so on; the smell tells strawberry from mango."],"2":["A textbook shows sweetness sensed only at the tip of the tongue. Is this \"tongue map\" correct?","No; every taste area of the tongue can detect all basic tastes",["Yes, sweet is only at the tip","Yes, bitter is only at the back","Only for children, whose tongues still have separate taste zones"],"Taste buds in every taste area of the tongue respond to all the basic tastes. Differences in sensitivity between areas are small, not separate zones."],"3":["Your nose is blocked by a cold, and your favorite soup tastes of almost nothing. Why does food seem bland?","Most of flavor comes from smell, which the blocked nose cannot reach",["A cold damages the taste buds on the tongue for several weeks or even months","The food really loses its sugar","The brain stops tasting salt"],"A blocked nose stops aromas from reaching the smell receptors. Taste on the tongue still works, but the part of flavor that comes from smell is missing, so food seems bland."]},
  "las240u3": {"0":["Mina eats a chili in a cold dish and feels as if her mouth is on fire. Why does chili feel hot?","Capsaicin triggers TRPV1, the receptor that warns of dangerous heat",["Chilies are always warm when they are picked fresh from the plant in the sun","The tongue has a spicy taste bud","Chili contains real fire"],"TRPV1 normally fires at dangerous heat, above about 43°C. Capsaicin opens the same receptor, so the brain reports burning although the food is not hot."],"1":["A farmer sees birds eating chili peppers off the plant with no trouble. Why can birds eat chilies happily?","Their version of the receptor is barely affected by capsaicin",["Birds have no tongues, so they cannot feel any kind of taste at all","Birds like pain more than mammals","Chilies are sweet for birds"],"The bird version of the receptor is barely affected by capsaicin. Birds swallow chili seeds whole and spread them, so the plant does not need to stop them."],"2":["Your mouth burns after a plate of spicy tteokbokki. What cools a mouth burning from chili best?","Milk or yogurt, because capsaicin dissolves in fat",["A glass of water","Hot tea, because heat washes the chili away faster","More chili"],"Capsaicin dissolves in fat, not in water. Milk or yogurt carries it away from the receptors; water just spreads it around the mouth."]}
}, {
  "las240u1": {"3":["料理人が、かたいじゃがいもをやわらかくなるまでゆでる。熱はどうやって食べ物を消化しやすくする？","でんぷんとたんぱく質をほどき、腸が吸収しやすくなるから",["カロリーをすべて取りのぞくから","熱がたんぱく質をすべて糖に変えて、そのまま血に入れるようにするから","味を感じる細胞をこわすから"],"熱はでんぷんとたんぱく質を分解し、かたい繊維をやわらかくするので、腸は少ない手間でより多くのエネルギーを吸収できる。料理はカロリーを消すのではなく、使える分をふやす。"]},
  "las240u2": {"0":["ミナは目を閉じても、いちごとマンゴーをすぐ見分ける。なぜこんなに簡単なの？","風味の多くは、かむときに鼻へのぼるにおいから来るから",["舌には果物ごとの区域があるから","目が色と形を見て、ほとんどすべての区別をしているから","イチゴはいつもより甘いから"],"かむと、香りが口のおくから鼻にのぼる（口から鼻への香り）。舌が伝えるのは甘い・すっぱいなどだけで、いちごとマンゴーを分けるのは香り。"],"2":["教科書に、甘みは舌の先だけで感じると描いてある。この「舌の地図」は正しい？","いいえ。舌の味を感じる場所はどこも、すべての基本の味を感じとれる",["はい、甘味は先だけ","はい、苦味はおくだけ","子どものときだけ正しく、大人になると舌の地図はだんだん消えてしまう"],"舌のどの味の場所の味らいも、すべての基本の味に反応する。場所による感じやすさの差は小さく、分かれた区画ではない。"],"3":["かぜで鼻がつまり、好きなスープの味がほとんどしない。食べ物の味がうすく感じるのはなぜ？","風味の多くはにおいからで、つまった鼻にはとどかないから",["かぜのウイルスが、舌の上の味蕾を直接いためてしまうから","食べものの糖分が本当に減るから","脳が塩味を感じなくなるから"],"鼻がつまると、香りがにおいの受容体にとどかない。舌の味は働いているが、風味のうち香りから来る部分がなくなるので、味がうすく感じる。"]},
  "las240u3": {"0":["ミナは冷たい料理に入ったトウガラシを食べて、口が燃えるように感じる。トウガラシが熱く感じるのはなぜ？","カプサイシンが、危ない熱を知らせる受容体TRPV1を働かせるから",["トウガラシはいつもあたたかいから","舌に、辛味だけを感じるとくべつな味蕾がたくさんならんでいて、それが熱を感じるから","トウガラシに本物の火が入っているから"],"TRPV1 はふつう、43℃ほどより上の危ない熱で反応する。カプサイシンは同じ受容体をひらくので、食べものが熱くなくても、脳は「焼ける」と伝える。"],"1":["農家が、鳥がトウガラシを平気でついばむのを見る。鳥がトウガラシを平気で食べられるのはなぜ？","鳥の受容体には、カプサイシンがほとんど効かないから",["鳥には舌がまったくないので、どんな味も何ひとつ感じないから","鳥は哺乳類より痛みが好きだから","鳥にはトウガラシが甘いから"],"鳥の受容体は、カプサイシンでほとんど反応しない。鳥はとうがらしの種を丸のみして遠くに運ぶので、植物は鳥を止めなくてよい。"],"2":["辛いトッポッキを食べたあと、口が焼けるように熱い。トウガラシで焼ける口をいちばんよく冷ますのは？","カプサイシンは脂にとけるので、牛乳やヨーグルト",["コップの水","熱いお茶。お茶の熱でトウガラシが流れていくから","もっとトウガラシ"],"カプサイシンは水ではなく油にとける。牛乳やヨーグルトは受容体から運び去るが、水は口の中に広げるだけ。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las240', '2027-04', {"las240u5":{"x":{"0":["The gene variant that lets adults digest milk spread in Europe through natural selection, which works only where drinking milk gives an advantage. Where and when would you expect that selection to begin?","Among early dairy farmers, about 7,500 years ago, in central Europe",["Among hunters in Scandinavia about 40,000 years ago, long before anyone kept cows, goats or sheep for their milk","Among rice farmers in East Asia about 2,000 years ago","In Britain after the year 1500"],"Itan and colleagues (2009) inferred that the main European variant (−13,910*T) came under selection about 7,500 years ago between the central Balkans and central Europe, perhaps with the early Linearbandkeramik farmers."]}},"las240u11":{"1":["Twenty adults lived in a research center. For two weeks they could eat as much as they liked of ultra-processed food, and for two weeks of minimally processed food, with the same calories, sugar, fat, salt and fiber on offer. If ultra-processed food leads people to overeat, what should the results show?","More calories eaten and weight gained on the ultra-processed diet",["The same amount eaten on both diets, because the calories, sugar, fat and salt offered were the same","Less eaten on the ultra-processed diet","Weight gained on the minimally processed diet only"],"In Kevin Hall's 2019 NIH study, people ate about 500 more calories a day on the ultra-processed diet and gained about 0.9 kg in two weeks; on the minimally processed diet they lost weight."],"4":["Researchers compared an ultra-processed diet with a minimally processed one. They made sure both offered the same calories, sugar, fat, salt and fiber. Why?","So that any difference in eating would come from how the food was made, not from its nutrients",["To make the two diets cost exactly the same, so that the research center could stay inside its budget for the study","To make the food taste the same","Because the law requires it"],"Matching the nutrients on offer is a control. In the 2019 NIH study, people still ate about 500 more calories a day on the ultra-processed diet, so processing itself mattered."],"x":{"0":["NOVA groups foods by how much they are processed. Ultra-processed foods are industrial products made mostly from extracted ingredients and additives. Which of these is ultra-processed?","A packaged snack extruded from starch and oil, with colours, flavours and emulsifiers",["Frozen peas, picked and frozen within hours so that they keep longer","Yogurt made at home by fermenting milk with bacteria, as families have done for centuries","Fruit dried slowly in the sun on racks outside so that it keeps through the winter"],"The FAO report by Monteiro and colleagues (2019) marks ultra-processed foods by industrial techniques such as extrusion and pre-frying, plus additives that make them hyper-palatable. Freezing, drying or fermenting a whole food does not."]}},"las240u12":{"x":{"0":["In poorer regions, much food is lost early, through poor storage, pests and no cold transport. In richer regions, much more is thrown away at the end, by shops and households. What pattern in consumer waste per person would you expect?","Far more in Europe and North America than in sub-Saharan Africa and South Asia",["About the same everywhere, around 50 kg per person a year, because people everywhere eat about the same amount","More in sub-Saharan Africa than in Europe","Almost none anywhere"],"The FAO's 2011 study estimated consumer waste of 95–115 kg per person per year in Europe and North America and only 6–11 kg in sub-Saharan Africa and South/Southeast Asia."]}},"las240u14":{"1":["A large survey finds that people who eat with others more often report more happiness, more trust and more close friends. What is the most careful conclusion?","Eating together is linked with well-being, but happier people may also simply be invited more",["Eating together has been proven to cause happiness, so lonely people should be required to join shared meals","Eating alone always causes illness","Meals have no link to relationships"],"Robin Dunbar's 2017 analysis of a British survey found this link. A survey cannot prove the cause: the arrow may run both ways."]}}, {"las240u5":{"x":{"0":["大人が乳を消化できる遺伝子の変化は、ヨーロッパで自然選択によって広がった。自然選択は、乳を飲むことが得になる所でしか働かない。その選択はいつ・どこで始まったと考えられる？","約7500年前、中央ヨーロッパの初期の乳を利用する農民のあいだで",["牛・ヤギ・羊を乳のために飼う人がまだだれもいなかった約4万年前、スカンジナビアの狩りをする人々のあいだで","約2000年前、東アジアの米をつくる人々のあいだで","1500年よりあとのイギリスで"],"イタンら（2009年）は、ヨーロッパのおもな変化（−13,910*T）が、約7500年前にバルカン中部と中央ヨーロッパのあいだで選択を受けはじめたと推定した。初期の農業文化（線帯文土器）と関係するかもしれない。"]}},"las240u11":{"1":["20人の大人が研究施設でくらした。2週間は超加工の食事、2週間は加工の少ない食事を好きなだけ食べてよく、出されるカロリー・糖・脂肪・塩・食物繊維は同じ。超加工の食べものが食べすぎにつながるなら、結果は？","超加工の食事のときに、多く食べて体重がふえる",["出したカロリー・糖・脂肪・塩が同じなので、どちらの食事でも同じ量を食べる","超加工の食事のときに少なく食べる","加工の少ない食事のときだけ体重がふえる"],"ケビン・ホールの2019年の NIH の研究では、超加工の食事で1日に約500キロカロリー多く食べ、2週間で約0.9キロふえた。加工の少ない食事のときは体重がへった。"],"4":["研究者は、超加工の食事と加工の少ない食事をくらべた。どちらも出すカロリー・糖・脂肪・塩・食物繊維を同じにした。なぜ？","食べた量のちがいが、栄養ではなく、食べもののつくり方から来たと言えるように",["二つの食事の値段をぴったり同じにして、研究施設が研究の予算の中におさまるように","味を同じにするため","法律で決まっているから"],"出す栄養をそろえるのは対照のため。2019年の NIH の研究でも、超加工の食事で1日に約500キロカロリー多く食べたので、加工そのものが効いていた。"],"x":{"0":["NOVA は、加工の度合いで食べものを分ける。超加工食品は、おもに取り出した材料と添加物で工場でつくる製品。次のうち超加工食品はどれ？","でんぷんと油を押し出し成形し、色・香り・乳化剤を足した袋入りのおかし",["とってすぐにこおらせ、長くもつようにしたグリーンピース","何百年も前から家庭でしてきたように、家で細菌で乳を発酵させたヨーグルト","冬までもつように、外の台で日にあててゆっくりほした果物"],"モンテイロらの FAO の報告（2019年）は、押し出し成形や前もってあげる工場の技術と、おいしすぎるようにする添加物を超加工のしるしとする。丸ごとの食べものをこおらせる・ほす・発酵させるだけではならない。"]}},"las240u12":{"x":{"0":["貧しい地域では、保存の悪さ・虫・冷やして運べないことで、多くの食べものが早い段階で失われる。豊かな地域では、店や家庭が最後にずっと多く捨てる。消費者1人あたりの食品廃棄は、どうなっていそう？","ヨーロッパと北アメリカのほうが、サハラ以南のアフリカや南アジアよりずっと多い",["世界中の人がだいたい同じ量を食べるので、どこでも1人1年に約50キロでほぼ同じ","サハラ以南のアフリカのほうがヨーロッパより多い","どこでもほとんどない"],"FAO の2011年の研究は、消費者のむだを、ヨーロッパと北アメリカで1人1年95〜115キロ、サハラ以南のアフリカと南・東南アジアで6〜11キロと見積もった。"]}},"las240u14":{"1":["大きな調査で、人といっしょに食べることが多い人ほど、幸せ・信頼・親しい友だちが多いと答えた。いちばん慎重な結論は？","いっしょに食べることは幸せと結びつくが、幸せな人がよくさそわれるだけかもしれない",["いっしょに食べると幸せになると証明されたので、さびしい人はみんなの食事に出るよう決めるべきだ","ひとりで食べるといつも病気になる","食事は人の関係と結びつかない"],"ロビン・ダンバーの2017年のイギリスの調査の分析で、この結びつきが見つかった。調査だけでは原因は証明できず、向きは両方ありうる。"]}});
