/* LAS 110 数学的思考入門 2027年4月版（2026-12-12、授業の物差し「全科目を95%に」の4〜5月版。LAS 101・105 の4月版と同じ形）。
   1月版で問いは各講5問。考える問いはもう100%なので書きかえはしない。この版で足すもの（合格線・本文・問いの数は同じ）：
   ・どの問いにも「なぜ」（w / wj。5問ぶん）
   ・期末だけの初見の問いを各講2つ（lsb1・lsb14 は3つ）＝30（x / xj）。期末は30問
   ・見本の答え（tm。「ためしてみよう」はいまのまま）と講ごとの文献（refs）
   ・学習目標の2つめと3つめの言い方を上げる（TW_EDG。2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
   ・講の課題：📜 原典（ヒース『アルキメデス』の「砂粒を数える者」とギリシア幾何・ガリレオ『新科学対話』・ラッセル『数理哲学入門』・
     ダーウィン『種の起源』第3章・ジェイムズ『心理学原理』第13章（ウェーバーとフェヒナー）・ニューカム「自然数の各数字の使われ方」（1881）・
     ラプラス『確率の哲学的試論』・ポアンカレ「数学的推論の本性」「解析と物理」・ユークリッド『原論』I.47 と IX.20・
     リヴェスト、シャミア、エーデルマン（1978）・ラウス・ボール『数学のたのしみ』のオイラーの問題・アインシュタイン『相対性理論』）と
     📘 教科書（OpenStax の Contemporary Mathematics と College Algebra 2e の節と練習問題）。書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、古い原典は約120語/分、式の多い原典は約100語/分）。原典と教科書は英語。
     100年以上前の本は、その時代の見方もふくめて読み、今の研究とくらべる。 */
(() => {
  const ID = 'las110', ED = '2027-04', PM = 10;
  const BK = { cm: ['Contemporary Mathematics', 'contemporary-mathematics'], ca: ['College Algebra 2e', 'college-algebra-2e'] };
  const OS = b => 'https://openstax.org/books/' + BK[b][1] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax『${BK[b][0]}』${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const D = {
    lsb1: {
      w: ['A Fermi estimate replaces one question you cannot look up with several smaller ones you can guess, then combines them.',
        'Some guesses come out too high and others too low, so their errors partly cancel when they are multiplied together.',
        '50 million bowls for 1 million people is 50 bowls per person per day, which nobody could eat.',
        'Fermi watched how far small pieces of paper moved as the blast wave passed and worked back to the energy.',
        'Saying each assumption aloud lets you and others check every part; fast arithmetic cannot fix a bad part.'],
      wj: ['フェルミ推定は、調べられない1つの問いを、見当をつけられる小さな問いいくつかに置きかえ、それを組み合わせる。',
        '大きすぎる見当も小さすぎる見当もあるので、かけ合わせると誤差がある程度打ち消し合う。',
        '人口100万の町で5,000万杯は、1人1日50杯。だれにも食べられない。',
        'フェルミは、爆風が通ったとき小さな紙きれがどれだけ動いたかを見て、エネルギーを逆算した。',
        '前提を声に出すと、自分もほかの人も1つ1つの部分を確かめられる。計算が速くても、まちがった部分は直らない。'],
      x: [['In The Sand-Reckoner, Archimedes estimated how many grains of sand would fill the universe. He started from the size of a poppy seed and multiplied the diameter of a sphere by 100 again and again, reaching about 10^63 grains. Which method from this lecture does his work resemble?', 'A Fermi estimate: break a huge question into steps you can reason about', ['Counting every grain one by one', 'Looking up the answer in a table', 'Guessing one number without reasons'],
        'Like Fermi, Archimedes chained small, checkable steps to put a bound on a number nobody could count.'],
        ['A start-up says it will sell 2 million umbrellas a year in a city of 500,000 people. What does a quick estimate show?', 'That is 4 umbrellas per person per year, which is very unlikely', ['The number is reasonable for a rainy city', 'It is impossible to check without data', 'Umbrellas are too cheap to estimate'],
        'Dividing by the population turns a big number into a per-person number you can judge.'],
        ['Two friends estimate the number of convenience stores in Korea. One gets 5,000 and the other 50,000. What is the best next step?', 'Compare the parts and assumptions of both estimates to find the step where they differ', ['Average the two numbers and stop', 'Trust the bigger number', 'Give up, because estimates are useless'],
        'Because each estimate is built from stated parts, you can find exactly which guess causes the gap.']],
      xj: [['アルキメデスは『砂粒を数える者』で、宇宙をうめる砂粒の数を見積もった。ケシつぶの大きさから始め、球の直径を何度も100倍して、約10の63乗粒に達した。この講のどの方法に似ている？', 'フェルミ推定：大きな問いを、考えられる段階に分ける', ['1粒ずつ数える', '表で答えを調べる', '理由なしに1つの数を当てる'],
        'フェルミと同じく、アルキメデスは小さな確かめられる段階をつなぎ、だれも数えられない数の上限を出した。'],
        ['あるスタートアップが、人口50万の町でかさを年200万本売ると言っています。ざっと見積もると？', '1人あたり年4本で、とてもありそうにない', ['雨の多い町なら妥当な数', 'データなしでは確かめられない', 'かさは安すぎて見積もれない'],
        '人口でわると、大きな数が、判断できる1人あたりの数になる。'],
        ['2人の友だちが韓国のコンビニの数を見積もった。1人は5,000、もう1人は50,000。いちばんよい次の一歩は？', '2つの見積もりの部分と前提をくらべ、ちがう段階を見つける', ['2つを平均してやめる', '大きいほうを信じる', '見積もりは役に立たないのであきらめる'],
        'どちらの見積もりも言葉にした部分でできているので、差を生む見当がどれかを正確に見つけられる。']],
      f: { tm: 'City: Seoul, about 9.4 million people. Guess 1: about 60% are adults who drink coffee, 5.6 million. Guess 2: they drink about 1.5 cups a day, 8.4 million cups. Guess 3: about half are bought, not made at home, 4.2 million cups sold. Guess 4: commuters and tourists add about 10%, so about 4.6 million cups a day. The weakest guess is "half are bought": at 30% or 70% the answer moves between about 2.8 and 6.4 million, still the same range.',
        tmj: '町：ソウル、人口約940万人。見当1：約6割がコーヒーを飲む大人で560万人。見当2：1日に約1.5杯飲むので840万杯。見当3：約半分は家でいれずに買うので420万杯が売れる。見当4：通勤の人と観光客で約1割ふえ、1日約460万杯。いちばん弱い見当は「半分は買う」。3割や7割なら答えは約280万〜640万杯に動くが、同じけたのまま。',
        refs: ['Enrico Fermi’s estimate at the Trinity test (16 July 1945)', 'T. L. Heath, Archimedes (1920), Chapter V, "The Sandreckoner"', 'OpenStax Contemporary Mathematics, 3.9 Scientific Notation'] },
      ...RD(src('T. L. Heath, Archimedes (1920), Chapter V, "The Sandreckoner"', 'T・L・ヒース『アルキメデス』（1920年）第5章「砂粒を数える者」（英語）', GB(35550), 14,
        'Follow Archimedes from a poppy seed to the universe. Write his chain of steps as a Fermi estimate: which guesses did he make, and why did he state each one as "not greater than"?',
        'ケシつぶから宇宙までのアルキメデスの道をたどる。その段階をフェルミ推定の形に書く：どんな見当を置いたか。なぜそれぞれを「より大きくない」と言ったのか。'),
        tb('cm', '3.9', 'Scientific Notation', '3-9-scientific-notation', 50,
          'Write 10^63, the population of Korea and the thickness of a sheet of paper in scientific notation. Why does scientific notation make estimates easier to compare?',
          '10の63乗、韓国の人口、紙1枚の厚さを科学的表記で書く。科学的表記だと見積もりがくらべやすくなるのはなぜか。'),
        tb('cm', '9.1', 'The Metric System', '9-1-the-metric-system', 20,
          'Which metric prefixes would you use for a grain of sand, a city and the distance to the Moon? Do one conversion for each.',
          '砂粒・町・月までの距離には、どのメートル法の接頭語を使うか。それぞれ1つずつ換算する。'),
        tb('cm', '9.3', 'Measuring Volume', '9-3-measuring-volume', 30,
          'Estimate the volume of your room in cubic meters, then how many 1-liter bottles would fill it. Write each guess.',
          '自分の部屋の体積を立方メートルで見積もり、1リットルのボトルが何本で満ちるかを出す。見当を1つずつ書く。')),
      px: [['Write the four guesses of the piano-tuner estimate and the result.', 'About 4 million households; 1 in 20 owns a piano, 200,000 pianos; each tuned once a year; one tuner does about 1,000 a year. So about 200 tuners.', 'Households, pianos, tunings, capacity.'],
        ['Why does a Fermi estimate rarely miss by a factor of 100?', 'Errors in the separate guesses tend to cancel, because some are too high and some too low.', 'Cancelling errors.'],
        ['Estimate how many liters of water a family of four uses in a year. Show each guess.', 'Example: 4 people × 150 liters a day × 365 days ≈ 220,000 liters. The key guess is liters per person per day.', 'Say your assumptions.'],
        ['Check the claim: "Seoul’s subway carries 7 billion trips a day."', '7 billion is nearly the world’s population; for about 9.4 million residents that is about 750 trips each a day. The claim is wrong by far.', 'Per person.'],
        ['How close was Fermi’s paper estimate?', 'About 10,000 tons of TNT against a measured value of about 21,000 tons: off by a factor of two, but the right range.', 'Right range is the goal.'],
        ['From Heath’s account, how did Archimedes go from a poppy seed to the universe?', 'A sphere one dactylus wide holds at most 64,000 poppy seeds, so at most about 10^9 grains; multiplying the diameter by 100 multiplies the grains by 10^6; this leads to about 10^51 grains for the "so-called universe" and 10^63 for the larger one.', 'Multiply step by step.']],
      pxj: [['ピアノ調律師の見積もりの4つの見当と結果を書く。', '約400万世帯。20世帯に1台で20万台。1年に1回調律。1人で年約1,000台。だから約200人。', '世帯・ピアノ・調律・こなせる数。'],
        ['フェルミ推定が100倍もはずれることがめったにないのはなぜか。', 'ばらばらの見当の誤差は、大きすぎるものと小さすぎるものがあるので、打ち消し合いやすいから。', '打ち消し合う誤差。'],
        ['4人家族が1年に使う水の量（リットル）を見積もる。見当を1つずつ示す。', '例：4人×1日150リットル×365日≒22万リットル。かぎになる見当は1人1日あたりのリットル数。', '前提を言う。'],
        ['「ソウルの地下鉄は1日70億回の乗車を運ぶ」を確かめる。', '70億は世界の人口に近い。住民約940万人なら1人1日約750回になる。大きくまちがっている。', '1人あたり。'],
        ['フェルミの紙の見積もりはどれくらい近かったか。', 'TNT 約1万トンと見積もり、測った値は約2万1,000トン。2倍ずれたが、けたは合っていた。', 'けたが合えばよい。'],
        ['ヒースの説明で、アルキメデスはケシつぶから宇宙へどう進んだか。', '直径1ダクテュロスの球にはケシつぶが6万4,000個以下、だから砂粒は約10の9乗以下。直径を100倍すると粒は10の6乗倍。「いわゆる宇宙」で約10の51乗、もっと大きな宇宙で10の63乗。', '1段ずつかける。']]
    },
    lsb2: {
      w: ['Weight follows volume, and doubling every length multiplies volume by 2 × 2 × 2 = 8.',
        'Ten times taller means 1,000 times the weight but bone cross-sections only 100 times larger, so each step puts ten times the stress on the bones.',
        'Weight grows with the cube of size while strength grows with the square, so a small model that holds says little about the full-size bridge.',
        'Haldane’s 1926 essay explains that air resistance depends on area and weight on volume, so small animals fall softly.',
        'A small body has more skin, an area, for each kilogram, a volume, so heat escapes faster.'],
      wj: ['重さは体積にしたがい、長さを全部2倍にすると体積は2×2×2＝8倍になる。',
        '10倍の背は重さ1,000倍なのに、骨の断面は100倍。だから1歩ごとに骨にかかる負担は10倍になる。',
        '重さは大きさの3乗、強さは2乗でふえる。だから小さな模型がもっても、実物の橋がもつとは言えない。',
        'ホールデンの1926年の随筆は、空気の抵抗は面積に、重さは体積によるので、小さな動物はやわらかく落ちると説明する。',
        '小さな体は1キロあたりの皮ふ（面積）が多いので、熱が早くにげる。'],
      x: [['In Two New Sciences (1638), Galileo says nature cannot produce "a giant ten times taller than an ordinary man unless by miracle," and he sketched a bone made three times longer and much thicker. Why must the bigger bone be relatively thicker?', 'Weight grows faster than the cross-section of a bone, so a larger animal needs relatively thicker bones', ['Longer bones are weaker in every way', 'Galileo wanted the drawing to look strange', 'Thicker bones are lighter'],
        'Galileo is stating the square-cube law: to carry a cube-growing weight, the square-growing cross-section must grow faster than the length.'],
        ['A recipe for a 15 cm round cake pan is used for a 30 cm pan of the same depth. About how much batter is needed?', 'About 4 times as much, because the area of the pan grows with the square of its width', ['Twice as much', '8 times as much', 'The same amount'],
        'Doubling the width doubles both directions of the base, so the area, and the batter at the same depth, grows 2 × 2 = 4 times.']],
      xj: [['ガリレオは『新科学対話』（1638年）で、自然は「奇跡によらなければ、ふつうの人の10倍の背の巨人」を作れないと言い、長さを3倍にしてずっと太くした骨をえがいた。大きな骨が、割合として太くなければならないのはなぜ？', '重さは骨の断面より速くふえるので、大きな動物ほど割合として太い骨が要る', ['長い骨は、あらゆる点で弱い', 'ガリレオは絵をふしぎに見せたかった', '太い骨のほうが軽い'],
        'ガリレオは二乗三乗の法則を言っている。3乗でふえる重さを支えるには、2乗でふえる断面が、長さより速く大きくならなければならない。'],
        ['直径15センチの丸いケーキ型のレシピを、深さが同じ直径30センチの型に使う。生地はおよそどれだけ要る？', '約4倍。型の面積ははばの2乗でふえるから', ['2倍', '8倍', '同じ'],
        'はばを2倍にすると底のたても横も2倍で、面積（同じ深さなら生地）は2×2＝4倍。']],
      f: { tm: 'Object: a round cake. If I double the width and keep the height, the batter grows 4 times. But the baking time does not simply stay the same: heat enters through the surface, and the center is now twice as far from the hot side of the pan. So a big cake needs a lower temperature and a longer time, or the edge burns before the middle is done. Here the volume grows faster than the outside surface (the top and bottom grow 4 times, but the side only 2 times).',
        tmj: '対象：丸いケーキ。高さはそのまま、はばを2倍にすると、生地は4倍になる。でも焼き時間は同じではすまない。熱は表面から入り、中心は型の熱い側面から2倍遠くなる。だから大きなケーキは温度を下げて長く焼かないと、まん中が焼ける前にふちがこげる。体積は外側の面より速くふえる（上と下は4倍、横の面は2倍だけ）。',
        refs: ['Galileo Galilei, Dialogues Concerning Two New Sciences (1638), trans. H. Crew and A. de Salvio (1914)', 'J. B. S. Haldane, "On Being the Right Size" (1926)', 'OpenStax Contemporary Mathematics, 10.7 Volume and Surface Area'] },
      ...RD(src('Galileo Galilei, Dialogues Concerning Two New Sciences (1638; trans. H. Crew and A. de Salvio, 1914), First Day, pp. 1–7, and Second Day, pp. 125–135, on the size of machines, trees and animals', 'ガリレオ・ガリレイ『新科学対話』（1638年。クルーとデ・サルヴィオ訳、1914年）第1日 1〜7ページと第2日 125〜135ページ：機械・木・動物の大きさ（英語）', 'https://archive.org/details/dialoguesconcern010660mbp', 51,
        'In the First Day the speakers ask why large machines fail when small models work. Find the oak tree and the giant, and explain each with the square-cube law in your own words.',
        '第1日で話し手たちは、小さな模型はうまくいくのに大きな機械はなぜこわれるのかを問う。カシの木と巨人の例を見つけ、それぞれを二乗三乗の法則で自分のことばで説明する。'),
        tb('cm', '10.7', 'Volume and Surface Area', '10-7-volume-and-surface-area', 30,
          'Take a cube of side 1 and a cube of side 3. Compute the surface area, the volume and the ratio of area to volume for each. What happens to the ratio as the cube grows?',
          '1辺1と1辺3の立方体で、それぞれ表面積・体積・面積と体積の比を求める。立方体が大きくなると比はどうなるか。'),
        tb('cm', '9.2', 'Measuring Area', '9-2-measuring-area', 24,
          'A photo is printed at twice the width and twice the height. How much more paper area does it need? Check with the section’s area rules.',
          '写真をはばも高さも2倍で印刷する。紙の面積は何倍要るか。節の面積の決まりで確かめる。')),
      px: [['State the square-cube law.', 'If a shape is scaled by a factor k, its areas grow by k² and its volume (and weight) by k³.', 'Square for area, cube for volume.'],
        ['A statue is made 3 times taller with the same shape. How do its surface and its weight change?', 'Surface × 9; weight × 27.', '3² and 3³.'],
        ['Why do elephants have thick, pillar-like legs?', 'Their weight grows with volume, so their leg cross-sections must be much larger in proportion than a small animal’s.', 'Thicker in proportion.'],
        ['Explain the mouse and the horse in the mine shaft.', 'Air resistance depends on area and weight on volume; a mouse has much more area per unit of weight, so it falls slowly and lands softly.', 'Haldane 1926.'],
        ['Why do babies lose heat faster than adults?', 'Smaller bodies have more skin area per kilogram, so heat escapes faster.', 'Area per volume.'],
        ['A 1 cm ice cube and a 10 cm ice cube: which melts faster for each gram, and why?', 'The small one: its area-to-volume ratio is 6 per cm, while the large one’s is 0.6 per cm, ten times less.', 'Surface lets heat in.']],
      pxj: [['二乗三乗の法則を言う。', '形を k 倍にすると、面積は k の2乗、体積（と重さ）は k の3乗でふえる。', '面積は2乗、体積は3乗。'],
        ['像を形はそのままで3倍の高さにする。表面と重さはどう変わるか。', '表面は9倍、重さは27倍。', '3の2乗と3の3乗。'],
        ['ゾウの脚が太い柱のようなのはなぜか。', '重さは体積でふえるので、脚の断面は小さな動物よりずっと大きな割合で要る。', '割合として太い。'],
        ['坑道に落ちたネズミと馬を説明する。', '空気の抵抗は面積に、重さは体積による。ネズミは重さあたりの面積がずっと大きいので、ゆっくり落ち、やわらかく着く。', 'ホールデン1926年。'],
        ['赤ちゃんが大人より早く熱をうしなうのはなぜか。', '小さな体は1キロあたりの皮ふの面積が多いので、熱が早くにげる。', '体積あたりの面積。'],
        ['1センチの氷と10センチの氷：1グラムあたり早くとけるのはどちらか。理由も。', '小さいほう。面積と体積の比は1センチあたり6で、大きいほうは0.6、10分の1。', '表面から熱が入る。']]
    },
    lsb3: {
      w: ['Fifty pairs that each add up to 101 give 50 × 101 = 5,050.',
        'Pairing the two ends turns a hundred additions into one multiplication: the structure removes the work.',
        'Each of 10 teams plays 9 others, which counts every game twice, so 10 × 9 ÷ 2 = 45.',
        'Pairing 1 to n from both ends gives n ÷ 2 pairs, each adding to n + 1, so the total is n × (n + 1) ÷ 2.',
        '1, 3, 6, 10 and 15 dots can be stacked in rows of 1, 2, 3, 4 and 5, which makes triangles.'],
      wj: ['どれも101になる組が50あるので、50×101＝5,050。',
        '両はしを組にすると、100回の足し算が1回のかけ算になる。構造が手間を消す。',
        '10チームはそれぞれ9チームと戦うが、それでは1試合を2回数えるので、10×9÷2＝45。',
        '1から n を両はしから組にすると、n＋1 になる組が n÷2 できる。だから合計は n×（n＋1）÷2。',
        '1・3・6・10・15個の点は、1・2・3・4・5個の列に積めて三角形になる。'],
      x: [['Thomas Heath writes that the Pythagoreans showed "the connexion between numbers and geometry" by means of figured numbers, "represented by dots arranged in the form of the various figures." Which of these is a triangle number?', '28', ['26', '30', '32'],
        '28 = 1 + 2 + … + 7 = 7 × 8 ÷ 2, so 28 dots make a triangle with rows of 1 to 7.'],
        ['A tournament has 16 teams, and every pair of teams plays once. How many games are there?', '120', ['256', '240', '16'],
        'Each team plays 15 others, and each game is counted twice: 16 × 15 ÷ 2 = 120.']],
      xj: [['トマス・ヒースは、ピタゴラス派が「図形の形にならべた点で表した」図形数によって「数と幾何のつながり」を示したと書く。三角数はどれ？', '28', ['26', '30', '32'],
        '28＝1＋2＋…＋7＝7×8÷2。28個の点は1〜7個の列の三角形になる。'],
        ['16チームの大会で、どの2チームも1回ずつ戦う。試合は何回？', '120', ['256', '240', '16'],
        '各チームは15チームと戦い、1試合を2回数えているので、16×15÷2＝120。']],
      f: { tm: 'My study group has 7 people. Each person can pair with 6 others, which counts every pair twice: 7 × 6 ÷ 2 = 21 pairs. My class of 32: 32 × 31 ÷ 2 = 496 pairs. If everyone wanted to study once with everyone else, and we made 16 pairs a week, it would take 496 ÷ 16 = 31 weeks. The rule turned a counting job into one line.',
        tmj: '勉強会は7人。1人がほかの6人と組めるが、それでは1組を2回数えるので、7×6÷2＝21組。クラスは32人：32×31÷2＝496組。全員が全員と1回ずつ勉強するなら、1週に16組つくって、496÷16＝31週かかる。決まりのおかげで、数える仕事が1行になった。',
        refs: ['The story of the young C. F. Gauss and the sum 1 to 100 (told in many versions)', 'T. L. Heath, Archimedes (1920), Chapter II, "Greek Geometry to Archimedes"', 'Bertrand Russell, Introduction to Mathematical Philosophy (1919), Chapter I'] },
      ...RD(src('T. L. Heath, Archimedes (1920), Chapter II, "Greek Geometry to Archimedes"', 'T・L・ヒース『アルキメデス』（1920年）第2章「アルキメデスまでのギリシア幾何」（英語）', GB(35550), 44,
        'Find the passage on the Pythagoreans’ figured numbers. Draw the first five triangle numbers and the first five square numbers. What do you get when you add two neighbouring triangle numbers?',
        'ピタゴラス派の図形数のところを見つける。三角数と四角数をそれぞれ5つずつかく。となり合う三角数を2つ足すと何になるか。'),
        src('Bertrand Russell, Introduction to Mathematical Philosophy (1919), Chapter I, "The Series of Natural Numbers"', 'バートランド・ラッセル『数理哲学入門』（1919年）第1章「自然数の列」（英語）', 'https://www.gutenberg.org/files/41654/41654-h/41654-h.htm', 26,
          'Russell describes the natural numbers by "0," "number," "successor" and the principle of induction. How could induction show that 1 + 2 + … + n = n(n + 1) ÷ 2 for every n, and not only for n = 100?',
          'ラッセルは自然数を「0」「数」「次の数」と帰納法の原理で表す。帰納法を使うと、1＋2＋…＋n＝n（n＋1）÷2 が、n＝100だけでなくすべての n で成り立つことを、どう示せるか。'),
        tb('cm', '3.10', 'Arithmetic Sequences', '3-10-arithmetic-sequences', 32,
          'Use the section’s formula for the sum of an arithmetic sequence to check 1 + 2 + … + 100 = 5,050. Then find 2 + 4 + … + 200 in two ways.',
          '節の等差数列の和の式で、1＋2＋…＋100＝5,050 を確かめる。次に 2＋4＋…＋200 を2通りで求める。')),
      px: [['Explain Gauss’s pairing for 1 to 100.', '1 + 100, 2 + 99, 3 + 98 … each pair is 101; there are 50 pairs, so 50 × 101 = 5,050.', 'Same sum for every pair.'],
        ['Use the rule to add 1 to 50.', '50 × 51 ÷ 2 = 1,275.', 'n × (n + 1) ÷ 2.'],
        ['30 people shake hands once with each other. How many handshakes, and why divide by 2?', 'Each shakes 29 hands, 30 × 29 = 870, but that counts each handshake from both sides, so 435.', 'Counted twice.'],
        ['Write the triangle numbers up to 15 and the next two.', '1, 3, 6, 10, 15, then 21 and 28.', 'Add 6, then 7.'],
        ['Add neighbouring triangle numbers: 1 + 3, 3 + 6, 6 + 10, 10 + 15. What do you get?', '4, 9, 16, 25: the square numbers.', 'Two triangles make a square.'],
        ['Find 1 + 3 + 5 + … + 99.', 'Fifty odd numbers; pair the ends, 1 + 99 = 100, 25 pairs, so 2,500 (also 50 × 50).', 'Pair the ends again.']],
      pxj: [['1から100までのガウスの組み方を説明する。', '1＋100、2＋99、3＋98…どの組も101。組は50なので、50×101＝5,050。', 'どの組も同じ合計。'],
        ['決まりを使い、1から50まで足す。', '50×51÷2＝1,275。', 'n×（n＋1）÷2。'],
        ['30人がたがいに1回ずつあく手する。何回か、2でわるのはなぜか。', '1人29回で 30×29＝870。でもこれは1回のあく手を両側から数えているので、435。', '2回数えている。'],
        ['15までの三角数と、その次の2つを書く。', '1・3・6・10・15、次は21と28。', '6を足し、次に7を足す。'],
        ['となりの三角数を足す：1＋3、3＋6、6＋10、10＋15。何になるか。', '4・9・16・25：四角数。', '三角形2つで四角形。'],
        ['1＋3＋5＋…＋99 を求める。', '奇数が50個。両はしを組にして 1＋99＝100 が25組で2,500（50×50でもある）。', 'また両はしを組にする。']]
    },
    lsb4: {
      w: ['Exponential growth multiplies by the same factor at each step, such as doubling, instead of adding the same amount.',
        'If the lilies double every day, the day before the pond is full it was half covered: day 29.',
        'Ten doublings multiply by 1,024, so 100 views become about 100,000.',
        'We expect each step to add about as much as the last, but in doubling each new step adds as much as all the earlier steps together.',
        'Ten doublings are about 1,000 times, so 0.1 mm becomes about 10 cm.'],
      wj: ['指数関数的な伸びは、毎回同じ量を足すのではなく、2倍のように同じ倍率でかける。',
        'スイレンが毎日2倍なら、池がいっぱいになる前の日は半分：29日目。',
        '10回の倍々は1,024倍なので、100回は約10万回になる。',
        '私たちは次の一歩も前と同じくらいふえると思う。でも倍々では、新しい一歩が、それまでの全部と同じだけふえる。',
        '10回の倍々は約1,000倍なので、0.1ミリは約10センチになる。'],
      x: [['In On the Origin of Species (1859), Darwin estimated that even the elephant, "the slowest breeder of all known animals," would leave about fifteen million descendants from one pair after five centuries. What was his point?', 'Every species tends to increase in a geometrical ratio, so without checks it would quickly fill the world', ['Elephants are the fastest-growing species', 'Darwin counted real elephants in Africa', 'Growth in nature is always linear'],
        'Darwin used the slowest breeder on purpose: if even it explodes by doubling, every species must be held back by a struggle for existence.'],
        ['Cases of a disease in a city double every 3 days. Today there are 1,000. If nothing changes, about how many will there be in 30 days?', 'About 1 million', ['About 10,000', 'About 2,000', 'About 30,000'],
        'Thirty days is 10 doublings, about 1,024 times, so 1,000 becomes about 1 million.']],
      xj: [['ダーウィンは『種の起源』（1859年）で、「知られているすべての動物でいちばん繁殖のおそい」ゾウでさえ、1組から5世紀後には約1,500万頭の子孫になると見積もった。言いたかったことは？', 'どの種も等比級数的にふえようとするので、おさえがなければすぐに世界をうめる', ['ゾウはいちばん速くふえる種', 'ダーウィンはアフリカの本物のゾウを数えた', '自然の伸びはいつも直線的'],
        'ダーウィンはわざといちばんおそい動物を使った。それさえ倍々で爆発するなら、どの種も生存競争でおさえられているはずだ。'],
        ['ある町の病気の患者が3日ごとに2倍になる。今日は1,000人。何も変わらなければ、30日後はおよそ何人？', '約100万人', ['約1万人', '約2,000人', '約3万人'],
        '30日は10回の倍々で約1,024倍。1,000人は約100万人になる。']],
      f: { tm: 'My savings account pays 3% a year. To double, 1.03 must be multiplied by itself until it reaches 2: after 10 years it is 1.34, after 20 years 1.81, after 24 years about 2.03. So about 24 years. The rule of 72 gives 72 ÷ 3 = 24, the same. If I also add money every month, the total grows faster, but the interest alone takes about a generation to double.',
        tmj: '自分の貯金は年3%の利子。2倍になるには、1.03 を何回もかけて2に届くまで：10年で1.34、20年で1.81、24年で約2.03。だから約24年。「72の法則」でも 72÷3＝24 で同じ。毎月お金を足せば合計はもっと速くふえるが、利子だけで2倍になるには約1世代かかる。',
        refs: ['Charles Darwin, On the Origin of Species (1859), Chapter III, "Struggle for Existence"', 'Britney Gallivan’s paper-folding record (12 folds, 2002)', 'OpenStax Contemporary Mathematics, 3.11 Geometric Sequences'] },
      ...RD(src('Charles Darwin, On the Origin of Species (1859, first edition), Chapter III, "Struggle for Existence," from the beginning through the geometrical ratio of increase and the elephant', 'チャールズ・ダーウィン『種の起源』（1859年、初版）第3章「生存競争」の、はじめから、等比級数的な増加とゾウの例まで（英語）', GB(1228), 30,
        'Darwin says the result of the geometrical ratio of increase "never fails to be surprising." Check his elephant reasoning: one pair has three pairs of young in 60 years. Roughly how much does the population multiply each generation, and why does that lead to millions?',
        'ダーウィンは、等比級数的な増加の結果は「いつもおどろかされる」と言う。ゾウの理屈を確かめる：1組が60年で3組の子を生む。1世代ごとに数はおよそ何倍になり、なぜそれが何百万になるのか。'),
        tb('cm', '3.11', 'Geometric Sequences', '3-11-geometric-sequences', 35,
          'Write the rice on the chessboard as a geometric sequence. Use the section’s sum formula to find how many grains are on the first 10 squares and on the first 20.',
          'チェス盤の米を等比数列で書く。節の和の式で、はじめの10ますと20ますの米つぶの数を求める。'),
        tb('cm', '3.8', 'Exponents', '3-8-exponents', 34,
          'Write 2^10, 2^20 and 2^42 approximately as powers of 10, and check the paper-folding numbers (0.1 mm × 2^42).',
          '2の10乗・20乗・42乗をおよそ10のべき乗で書き、紙を折る数（0.1ミリ×2の42乗）を確かめる。'),
        tb('cm', '6.4', 'Compound Interest', '6-4-compound-interest', 36,
          'With the compound interest formula, how long does money take to double at 5% a year? Compare it with simple interest at the same rate.',
          '複利の式で、年5%ならお金が2倍になるのに何年かかるか。同じ率の単利とくらべる。')),
      px: [['Define exponential and linear growth, with one example each.', 'Linear: the same amount each step (adding 1,000 won a week). Exponential: the same factor each step (doubling views every day).', 'Add versus multiply.'],
        ['A sheet 0.1 mm thick: about how thick after 20 folds?', 'About 100 meters (0.1 mm × about 1,000,000).', '2^20 ≈ 10^6.'],
        ['The lilies cover the pond on day 30, doubling daily. When is it a quarter covered?', 'Day 28.', 'Go back two doublings.'],
        ['On the chessboard, how many grains are on square 11?', '2^10 = 1,024.', 'Square n has 2^(n−1).'],
        ['Why does exponential growth fool us in both directions?', 'It looks small for a long time, so we ignore it, and then it suddenly becomes huge, so we are shocked.', 'Slow, then sudden.'],
        ['What was Darwin’s point with the elephant?', 'Even the slowest breeder would reach millions in a few centuries, so every species must be held back by checks: the struggle for existence.', 'Origin, Chapter III.']],
      pxj: [['指数関数的な伸びと直線的な伸びを、例1つずつで定義する。', '直線的：毎回同じ量（毎週1,000ウォン足す）。指数関数的：毎回同じ倍率（再生数が毎日2倍）。', '足すか、かけるか。'],
        ['厚さ0.1ミリの紙：20回折るとおよそ何の厚さか。', '約100メートル（0.1ミリ×約100万）。', '2の20乗≒10の6乗。'],
        ['毎日2倍のスイレンが30日目に池をおおう。4分の1おおうのはいつか。', '28日目。', '倍々を2回もどる。'],
        ['チェス盤で、11ますめの米つぶはいくつか。', '2の10乗＝1,024。', 'n ますめは2の（n−1）乗。'],
        ['指数関数的な伸びが、両方向に私たちをだますのはなぜか。', '長いあいだ小さく見えるので気にせず、そして急に巨大になっておどろく。', 'ゆっくり、そして急に。'],
        ['ゾウでダーウィンが言いたかったことは？', 'いちばんおそい動物でも数世紀で何百万になる。だからどの種もおさえ（生存競争）で止められているはず。', '『種の起源』第3章。']]
    },
    lsb5: {
      w: ['On a logarithmic scale each step multiplies the quantity by the same factor instead of adding the same amount.',
        'Two steps of magnitude are about 32 × 32, roughly 1,000 times the energy.',
        '20 decibels is two steps of 10, each ten times the energy, so 10 × 10 = 100 times.',
        'Each 10 decibels multiplies sound energy by ten, which lets one scale cover both whispers and jet engines.',
        'We notice change in proportion: going from 1 to 2 candles doubles the light, but 100 to 101 adds only 1%.'],
      wj: ['対数のものさしでは、1目盛りごとに同じ量を足すのではなく、同じ倍率でかける。',
        'マグニチュード2つ分は約32×32で、エネルギーはおよそ1,000倍。',
        '20デシベルは10の2段で、1段ごとにエネルギー10倍なので、10×10＝100倍。',
        '10デシベルごとに音のエネルギーが10倍。だから1つのものさしで、ささやきもジェット機もあつかえる。',
        '私たちは変化を割合で感じる。ろうそく1本から2本は光が2倍だが、100本から101本は1%ふえるだけ。'],
      x: [['In The Principles of Psychology (1890), William James summarised Fechner’s law, "the sensations increase proportionally to the logarithms of their exciting causes," but judged that the outcome of the long debate for psychology was "just nothing." What is the best way to read this?', 'The logarithmic pattern was a real finding, but how far it measures feelings was disputed even then', ['James proved that logarithms do not exist', 'Fechner measured feelings exactly in units', 'The law applies only to earthquakes'],
        'An old text can show both the idea and the argument around it: a pattern in data is not the same as a measure of experience.'],
        ['Earthquake A has magnitude 5.0 and earthquake B 6.0. A news report says "B was 20% stronger." What is wrong?', 'One step of magnitude is about 32 times the energy, not 20% more', ['Nothing; 6 is 20% more than 5', 'Magnitudes cannot be compared', 'B was weaker, because the scale runs backwards'],
        'The report reads a logarithmic scale as if it were an adding scale.']],
      xj: [['ウィリアム・ジェイムズは『心理学原理』（1890年）でフェヒナーの法則を「感覚は、それを起こす原因の対数に比例してふえる」とまとめたが、長い論争が心理学にもたらしたものは「まったく何もない」と判断した。いちばんよい読み方は？', '対数の型は本物の発見だったが、それで感じ方がどこまで測れるかは、当時から争われていた', ['ジェイムズは対数が存在しないと証明した', 'フェヒナーは感じ方を単位で正確に測った', 'この法則は地震にしか当てはまらない'],
        '古い文章は、考えとそのまわりの論争の両方を見せてくれる。データの型は、体験の物差しと同じではない。'],
        ['地震Aはマグニチュード5.0、地震Bは6.0。ニュースが「Bは20%強かった」と言う。何がまちがい？', 'マグニチュード1つ分はエネルギー約32倍で、20%増しではない', ['何もない。6は5より20%大きい', 'マグニチュードはくらべられない', 'ものさしが逆向きなのでBのほうが弱い'],
        'このニュースは、対数のものさしを足し算のものさしのように読んでいる。']],
      f: { tm: 'Scale: pH. Lemon juice is about pH 2, black coffee about 5, pure water 7. Each step down means ten times more acidic. So lemon juice, three steps below coffee, is about 10 × 10 × 10 = 1,000 times more acidic, not "a bit more." Before this lecture I read the numbers as if each step added the same amount.',
        tmj: 'ものさし：pH。レモン汁は約pH2、ブラックコーヒーは約5、純水は7。1つ下がるごとに酸性が10倍。だからコーヒーより3つ下のレモン汁は、約10×10×10＝1,000倍酸性で、「少し」ではない。この講の前は、1目盛りごとに同じ量がふえるように読んでいた。',
        refs: ['William James, The Principles of Psychology (1890), Chapter XIII, "Discrimination and Comparison"', 'OpenStax College Algebra 2e, 6.3 Logarithmic Functions and 6.7 Exponential and Logarithmic Models'] },
      ...RD(src('William James, The Principles of Psychology (1890), Chapter XIII, the section "The Measure of Discriminative Sensibility," through Wundt’s account of Weber’s law', 'ウィリアム・ジェイムズ『心理学原理』（1890年）第13章の節「弁別の感度の測り方」の、ヴントによるウェーバーの法則の説明まで（英語）', 'https://psychclassics.yorku.ca/James/Principles/prin13.htm', 17,
        'Wundt’s example in this passage: the stars are invisible by day but visible at twilight. Explain it with Weber’s law: why does the same added light matter in one case and not the other?',
        'この部分のヴントの例：星は昼には見えないが、たそがれには見える。ウェーバーの法則で説明する：同じだけ光が足されても、一方では分かり、もう一方では分からないのはなぜか。'),
        tb('ca', '6.3', 'Logarithmic Functions', '6-3-logarithmic-functions', 37,
          'Work through the section’s examples of converting between logarithmic and exponential form. Then use the idea to explain why magnitude 9 releases about 1,000 times the energy of magnitude 7.',
          '節の、対数の形と指数の形を行き来する例を解く。次にその考えで、マグニチュード9が7の約1,000倍のエネルギーを出す理由を説明する。'),
        tb('ca', '6.7', 'Exponential and Logarithmic Models', '6-7-exponential-and-logarithmic-models', 58,
          'Choose one model in the section (decay, growth, earthquakes or sound) and say what one step on its scale multiplies.',
          '節のモデルを1つ選び（減衰・増加・地震・音など）、そのものさしの1目盛りが何をかけるのかを言う。')),
      px: [['Define a logarithmic scale.', 'A scale on which each equal step multiplies the quantity by the same factor.', 'Multiply, not add.'],
        ['How much more energy: magnitude 8 against 6? 9 against 8?', 'About 1,000 times; about 32 times.', 'Each step ≈ 32.'],
        ['Talking at 60 dB and a busy road at 80 dB: what is the energy ratio, and how much louder does it feel?', '100 times the sound energy; it feels only about four times as loud.', 'Energy versus feeling.'],
        ['State the idea of the Weber–Fechner law with candles.', 'We notice the step from 1 to 2 candles but not from 100 to 101: we sense changes in proportion, not in amount.', 'Proportion.'],
        ['Name two other logarithmic scales from the lecture.', 'pH for acids; the brightness of stars.', 'Many steps, each a multiple.'],
        ['Why use a logarithmic scale for something that varies over billions of times?', 'On an ordinary scale the small values would all crowd near zero; a logarithmic scale gives each factor of ten the same space.', 'Room for every size.']],
      pxj: [['対数のものさしを定義する。', '1目盛りごとに、同じ倍率でかけるものさし。', '足すのでなく、かける。'],
        ['マグニチュード8は6の何倍のエネルギーか。9は8の何倍か。', '約1,000倍。約32倍。', '1目盛り≒32倍。'],
        ['話し声60デシベルと、にぎやかな道路80デシベル：エネルギーの比と、感じる大きさは？', '音のエネルギーは100倍。感じる大きさは約4倍だけ。', 'エネルギーと感じ方。'],
        ['ウェーバー・フェヒナーの法則の考えを、ろうそくで言う。', '1本から2本は気づくが、100本から101本は気づかない。量でなく割合で変化を感じる。', '割合。'],
        ['講に出てきたほかの対数のものさしを2つあげる。', '酸のpH、星の明るさ。', '何段も、1段ごとに倍。'],
        ['何十億倍も変わるものに対数のものさしを使うのはなぜか。', 'ふつうのものさしでは小さな値がみんな0の近くにかたまる。対数のものさしなら10倍ごとに同じはばがある。', 'どの大きさにも場所がある。']]
    },
    lsb6: {
      w: ['Benford’s law says about 30% of real-world numbers start with 1, not the 11% you might expect.',
        'A quantity growing by percentages must double to leave the 1s but only grow about 11% to leave the 9s, so it stays longer among the 1s.',
        'Invented numbers often spread digits evenly, so an even spread is a reason to look closer; but some honest data do not follow the law either.',
        'Newcomb noticed that the first pages of logarithm books, for numbers starting with 1, were the most worn.',
        'Phone numbers are assigned in a narrow pattern, not grown by percentages across many sizes, so their first digits do not follow the law.'],
      wj: ['ベンフォードの法則では、本物の数の約30%が1で始まる。予想しがちな11%ではない。',
        '割合でふえる量は、1から出るには2倍が要るが、9から出るには約11%でよい。だから1のあいだに長くいる。',
        '作った数は数字が均等にちらばりやすいので、均等なら調べる理由になる。でも、法則にしたがわない正直なデータもある。',
        'ニューカムは、対数表の本の最初のページ（1で始まる数）がいちばんすり切れていることに気づいた。',
        '電話番号はせまい決まりで割り当てられ、いろいろな大きさに割合でふえたものではないので、法則にしたがわない。'],
      x: [['Simon Newcomb wrote in 1881 that the ten digits do not occur equally often, as "must be evident to any one making much use of logarithmic tables, and noticing how much faster the first pages wear out than the last ones." What kind of evidence was this?', 'An everyday observation that later became a testable law', ['A controlled experiment with 20,000 numbers', 'A proof from axioms', 'A government statistic'],
        'Newcomb started from worn pages; Benford later tested the pattern on more than 20,000 numbers.'],
        ['Which data set is most likely to follow Benford’s law?', 'The populations of all the towns in a country', ['The ages of the students in one class', 'Lottery numbers drawn from 1 to 45', 'The last four digits of phone numbers'],
        'Town populations range over many sizes and grow by percentages; the others are narrow ranges or assigned numbers.']],
      xj: [['サイモン・ニューカムは1881年に、10の数字は同じ回数あらわれないと書いた。それは「対数表をよく使い、最初のページが最後のページよりずっと早くすり切れるのに気づく人なら、だれにでも明らか」だという。これはどんな種類の証拠？', '日々の観察で、のちに確かめられる法則になったもの', ['2万の数でのきちんとした実験', '公理からの証明', '政府の統計'],
        'ニューカムはすり切れたページから始めた。のちにベンフォードが2万をこえる数でためした。'],
        ['ベンフォードの法則にいちばんしたがいそうなデータは？', 'ある国のすべての町の人口', ['1クラスの学生の年れい', '1〜45から引かれる宝くじの数', '電話番号の下4けた'],
        '町の人口はいろいろな大きさにわたり、割合でふえる。ほかはせまいはんいか、割り当てられた数。']],
      f: { tm: 'I took 30 amounts from my bank app for November, from 1,200 won to 89,000 won. First digits: 1 nine times, 2 five, 3 four, 4 three, 5 two, 6 two, 7 two, 8 two, 9 once. So 30% start with 1 and about 3% with 9, close to Benford’s 30% and 5%. With only 30 numbers the match could be partly luck, and many café prices are set at round amounts, so I would need more data to be sure.',
        tmj: '銀行アプリから11月の金額を30こ取った（1,200ウォン〜89,000ウォン）。最初の数字：1が9回、2が5回、3が4回、4が3回、5・6・7・8が2回ずつ、9が1回。1で始まるのが30%、9は約3%で、ベンフォードの30%と5%に近い。でも30こだけでは合ったのは運かもしれず、カフェの値段はきりのいい額が多いので、確かめるにはもっとデータが要る。',
        refs: ['S. Newcomb, "Note on the frequency of use of the different digits in natural numbers," American Journal of Mathematics 4 (1881)', 'F. Benford, "The law of anomalous numbers," Proceedings of the American Philosophical Society 78 (1938)', 'OpenStax Contemporary Mathematics, 8.1 and 8.2'] },
      ...RD(src('Simon Newcomb, "Note on the Frequency of Use of the Different Digits in Natural Numbers," American Journal of Mathematics 4 (1881), the whole note', 'サイモン・ニューカム「自然数における各数字の使われ方についての覚え書き」（『アメリカ数学雑誌』第4巻、1881年）全文（英語）', 'https://archive.org/details/jstor-2369148', 8,
        'Newcomb’s rule is that "all mantissas of their logarithms are equally probable." In plain words, why does that make 1 the most common first digit? Hint: on a logarithmic scale from 1 to 10, how much of the length lies between 1 and 2?',
        'ニューカムの決まりは「対数の仮数はどれも同じくらい起こりやすい」。ふつうのことばで、それがなぜ1をいちばん多い最初の数字にするのか。ヒント：1から10の対数のものさしで、1と2のあいだは長さのどれくらいか。'),
        tb('cm', '8.1', 'Gathering and Organizing Data', '8-1-gathering-and-organizing-data', 37,
          'Collect 30 numbers from a news article and organise their first digits in a frequency table, as the section shows.',
          'ニュース記事から数を30こ集め、節のやり方で最初の数字の度数表を作る。'),
        tb('cm', '8.2', 'Visualizing Data', '8-2-visualizing-data', 49,
          'Draw a bar chart of your first-digit table next to Benford’s expected shares (about 30, 18, 12, 10, 8, 7, 6, 5 and 5%). What does the chart show?',
          '最初の数字の表を、ベンフォードの予想の割合（約30・18・12・10・8・7・6・5・5%）とならべて棒グラフにする。グラフから何が分かるか。')),
      px: [['State Benford’s law with the shares for 1 and for 9.', 'In many real-world data sets about 30% of numbers start with 1 and only about 5% with 9.', 'Not 11% each.'],
        ['Why does growth by percentages produce the law?', 'From 1,000 to 2,000 a number must double; from 9,000 to 10,000 it needs only about 11%, so numbers spend longer with first digit 1.', 'Time spent at each digit.'],
        ['Who noticed the pattern first, and how?', 'Simon Newcomb in 1881, from the worn first pages of logarithm tables; Frank Benford tested it on more than 20,000 numbers in 1938.', 'Two discoverers.'],
        ['An auditor finds that expense numbers start with each digit equally often. What should they conclude?', 'It is a warning sign worth checking, not proof of fraud.', 'Sign, not proof.'],
        ['Give two kinds of data that do not follow the law.', 'Phone numbers; prices set at fixed amounts such as 9,900 won; also narrow ranges such as adult heights.', 'Assigned or narrow.'],
        ['On a logarithmic scale from 1 to 10, what fraction lies between 1 and 2?', 'log 2 ≈ 0.30, about 30%, the same as the share of first digit 1.', 'Newcomb’s rule in one line.']],
      pxj: [['ベンフォードの法則を、1と9の割合とともに言う。', '多くの本物のデータで、約30%が1で始まり、9は約5%だけ。', '11%ずつではない。'],
        ['割合でふえると、なぜこの法則が生まれるのか。', '1,000から2,000は2倍が要るが、9,000から10,000は約11%でよい。だから最初の数字が1のあいだに長くいる。', '各数字にいる時間。'],
        ['だれがどうやって最初に気づいたか。', '1881年のサイモン・ニューカム。対数表の最初のページのすり切れから。1938年にフランク・ベンフォードが2万をこえる数でためした。', '2人の発見者。'],
        ['監査役が、経費の数の最初の数字が均等だと気づいた。どう結論すべきか。', '調べる価値のある警告で、不正の証明ではない。', '証明でなく、しるし。'],
        ['法則にしたがわないデータを2種類あげる。', '電話番号。9,900ウォンのように決めた値段。大人の身長のようなせまいはんいのもの。', '割り当てか、せまいか。'],
        ['1から10の対数のものさしで、1と2のあいだは全体のどれくらいか。', 'log 2≒0.30、約30%。最初の数字が1の割合と同じ。', 'ニューカムの決まりを1行で。']]
    },
    lsb7: {
      w: ['Your first pick is right only 1 time in 3, so switching wins the other 2 times in 3.',
        'The host never opens the car door, so his choice carries information: the 2-in-3 chance of the doors you did not pick all moves to the one he leaves closed.',
        'Your first pick keeps its 1-in-100 chance, and the 99-in-100 chance of all the other doors is left on the one door the host skipped.',
        'Even a great mathematician trusted many trials more than his first intuition; Erdős changed his mind only after watching the simulation.',
        'Before the host does anything, the car is equally likely to be behind each of the three doors.'],
      wj: ['最初に選んだ扉が当たりなのは3回に1回だけ。だから変えると残りの3回に2回勝つ。',
        '司会者は車の扉をけっして開けないので、その選び方には情報がある。選ばなかった扉の「3分の2」が、ぜんぶ閉じたまま残った扉に移る。',
        '最初の扉は100分の1のまま。ほかの扉ぜんぶの「100分の99」は、司会者が開けなかった1つの扉に残る。',
        'すぐれた数学者でも、最初の直感よりたくさんの試行を信じた。エルデシュはシミュレーションを見てはじめて考えを変えた。',
        '司会者が何かする前は、車は3つの扉のどれにも同じくらいありうる。'],
      x: [['In his Philosophical Essay on Probabilities, Laplace asks for the chance of at least one head in two throws of a coin. D’Alembert counted three cases (heads at once; tails then heads; tails twice) and got 2 in 3. Laplace got 3 in 4. Where did d’Alembert go wrong?', 'His three cases were not equally possible: heads at once has chance 1/2, the other two 1/4 each', ['He forgot that coins can land on their edge', 'Nothing; both answers are correct', 'Laplace counted the throws twice'],
        'Counting cases works only when every case is equally possible, the same trap as "two doors are left, so it is 50-50".'],
        ['A game has four doors and one car. You pick one; the host, who knows where the car is, opens two goat doors and offers you the last closed door. What is your chance of winning if you switch?', 'Three in four', ['One in two', 'One in four', 'Two in three'],
        'Your first pick wins only 1 time in 4; the other 3 in 4 all stay on the one door the host skips.']],
      xj: [['ラプラスは『確率の哲学的試論』で、コインを2回投げて少なくとも1回表が出る確率を考える。ダランベールは3つの場合（1回目に表／裏のあと表／2回とも裏）を数えて3分の2とした。ラプラスは4分の3。ダランベールのどこがまちがい？', '3つの場合は同じくらい起こりやすくない。1回目に表は2分の1、ほかの2つは4分の1ずつ', ['コインが立つことを忘れた', 'まちがいはない。どちらも正しい', 'ラプラスが投げる回数を2回数えた'],
        '場合を数える方法は、どの場合も同じくらい起こりやすいときだけ使える。「扉が2つ残ったから五分五分」と同じわな。'],
        ['扉が4つ、車は1台。1つ選ぶと、車の場所を知っている司会者がヤギの扉を2つ開け、閉じた最後の扉に変えるかと聞く。変えると当たる確率は？', '4分の3', ['2分の1', '4分の1', '3分の2'],
        '最初の扉が当たりなのは4回に1回だけ。残りの4分の3は、司会者が開けなかった1つの扉にぜんぶ残る。']],
      f: { tm: 'I played 40 rounds with three cups and a coin. My friend hid the coin and, after my pick, always lifted an empty cup I had not chosen. In 20 rounds I always switched and won 13 times (65%); in the other 20 I always stayed and won 6 times (30%). Theory says about 67% and 33%, so the results are close; with only 20 tries a gap of a few rounds is normal. What convinced me was listing the three places the coin can be: staying wins in only one of them.',
        tmj: 'コップ3つとコインで40回やった。友だちがコインをかくし、わたしが選んだあと、選んでいない空のコップをいつも1つ開ける。20回はいつも変えて13回勝った（65%）。残りの20回はいつも変えずに6回勝った（30%）。理屈では約67%と33%なので近い。20回だけなら数回のずれはふつう。決め手は、コインのありうる3つの場所をならべたこと：変えない人が勝つのは、そのうち1つだけ。',
        refs: ['Marilyn vos Savant, "Ask Marilyn", Parade magazine (1990)', 'P.-S. Laplace, A Philosophical Essay on Probabilities (1814; English translation 1902), Chapters II–III', 'OpenStax Contemporary Mathematics, 7.5 Basic Concepts of Probability and 7.9 Conditional Probability and the Multiplication Rule'] },
      ...RD(src('P.-S. Laplace, A Philosophical Essay on Probabilities (1814; English translation 1902), Chapters II–III, "Concerning Probability" and "General Principles of the Calculus of Probabilities"', 'P・S・ラプラス『確率の哲学的試論』（1814年、英訳1902年）第2〜3章「確率について」「確率計算の一般原理」（英語）', 'https://archive.org/details/philosophicaless00lapliala', 37,
        'Copy Laplace’s definition of probability and the words "equally possible". Then copy his example of heads at least once in two throws, with d’Alembert’s three cases. How is d’Alembert’s mistake like saying the three-door game is 50-50?',
        'ラプラスの確率の定義と「同じくらい起こりうる」という言葉を写す。次に、2回投げて少なくとも1回表の例と、ダランベールの3つの場合を写す。ダランベールのまちがいは、3つの扉を「五分五分」と言うのとどこが似ているか。'),
        tb('cm', '7.5', 'Basic Concepts of Probability', '7-5-basic-concepts-of-probability', 37,
          'Work two examples from the section. Then list the sample space of the three-door game as (car door, your pick) pairs and find the share of pairs where switching wins.',
          '節の例を2つ解く。次に3つの扉のゲームの標本空間を（車の扉、自分の選び）の組でならべ、変えると勝つ組の割合を求める。'),
        tb('cm', '7.9', 'Conditional Probability and the Multiplication Rule', '7-9-conditional-probability-and-the-multiplication-rule', 38,
          'Use the multiplication rule to find the chance that you first pick a goat door and then switch to the car. Why is it 2/3 × 1?',
          '乗法定理で、最初にヤギの扉を選び、変えて車に当たる確率を求める。なぜ 3分の2×1 になるのか。')),
      px: [['State the three-door answer with the reason in one sentence.', 'Switch: you win 2 times in 3, because your first pick is right only 1 time in 3 and the host never reveals the car.', 'Two facts.'],
        ['The host does not know where the car is and opens a door at random; it happens to show a goat. Now what is the chance that switching wins?', '1 in 2. The host’s choice carries no information, so the two closed doors are equally likely.', 'Knowledge matters.'],
        ['List the cases for "car behind door 1, 2 or 3" when you always pick door 1 and always switch.', 'Car at 1: switching loses. Car at 2: wins. Car at 3: wins. So 2 wins out of 3 equally likely cases.', 'Three rows.'],
        ['Why is "two doors are left, so 50-50" a mistake?', 'The two doors are not equally possible: the host’s choice depended on where the car was.', 'Laplace’s condition.'],
        ['You simulate 300 rounds of always switching. About how many wins do you expect?', 'About 200, since 300 × 2/3 = 200; a result such as 190 or 210 is normal.', 'Expected count.'],
        ['A bag has 2 red and 1 blue ball. You take one without looking. What is the chance it is red, and why does this match the game?', '2/3. Picking a goat door at first is like drawing red: 2 of 3 equally likely balls.', 'Same 2 in 3.']],
      pxj: [['3つの扉の答えを、理由といっしょに1文で言う。', '変える。最初の選びが当たりなのは3回に1回だけで、司会者は車をけっして見せないので、変えると3回に2回勝つ。', '2つの事実。'],
        ['司会者が車の場所を知らず、でたらめに扉を開けたら、たまたまヤギだった。変えて勝つ確率は？', '2分の1。司会者の選び方に情報がないので、閉じた2つの扉は同じくらいありうる。', '知っているかどうか。'],
        ['いつも扉1を選びいつも変えるとき、「車が扉1・2・3」の場合をならべる。', '車が1：変えると負け。2：勝ち。3：勝ち。同じくらいありうる3つのうち2つで勝つ。', '3行。'],
        ['「扉が2つ残ったから五分五分」がまちがいなのはなぜ？', '2つの扉は同じくらい起こりやすくない。司会者の選び方が車の場所によって変わったから。', 'ラプラスの条件。'],
        ['いつも変える作戦で300回シミュレーションする。勝ちは何回くらい？', '300×3分の2＝200回くらい。190回や210回もふつう。', '期待される回数。'],
        ['ふくろに赤玉2つ、青玉1つ。見ずに1つ取る。赤の確率は？ ゲームとどう同じ？', '3分の2。最初にヤギの扉を選ぶのは、赤を引くのと同じ：同じくらいの3つのうち2つ。', '同じ3分の2。']]
    },
    lsb8: {
      w: ['Each result should count in proportion to how often it happens, so you weight each one by its probability and add.',
        'Only about half of ticket sales is paid back as prizes; the rest goes to costs and public funds, so on average you get back about half.',
        'You pay a small, certain cost to avoid a rare loss you could not survive; the average is not the only thing that matters.',
        'There are 8,145,060 ways to choose 6 numbers out of 45, and only one of them matches all six.',
        '3,000 won × 1/4 = 750 won; the other 3/4 of the time you get nothing.'],
      wj: ['それぞれの結果は、起こる割合に合わせて数えるべき。だから確率で重みをつけて足す。',
        '売り上げのうち賞金として返るのは約半分だけで、残りは経費や公の資金に回る。だから平均すると約半分しか返らない。',
        '小さな確かな費用をはらい、たえられないまれな損をさける。大事なのは平均だけではない。',
        '45から6つの数を選ぶ方法は8,145,060通りあり、6つぜんぶ合うのはそのうち1つだけ。',
        '3,000ウォン×4分の1＝750ウォン。残りの4分の3は0ウォン。'],
      x: [['Laplace separated "mathematical hope", the sum hoped for times its probability, from "moral hope", which also depends on how much the sum means to a person with a given fortune. Which situation does moral hope explain best?', 'A family with small savings refuses a fair bet that could double or wipe out those savings', ['A casino prefers many small bets', 'A fair coin lands heads half the time', 'A lottery prints more tickets before a holiday'],
        'The same sum matters much more to someone with little, so losing it hurts more than winning it helps.'],
        ['Phone insurance costs 60,000 won a year. The chance of breaking your phone in a year is 1 in 10, and a repair costs 450,000 won. What does expected value say?', 'The expected repair cost is 45,000 won, so on average the insurance costs 15,000 won more than it saves', ['On average the insurance saves 390,000 won', 'The expected cost is 450,000 won', 'Expected value cannot be used for insurance'],
        '450,000 × 1/10 = 45,000, less than the 60,000 premium; buying it makes sense only if a 450,000-won bill would really hurt you.']],
      xj: [['ラプラスは、「数学的な期待」（望む金額×その確率）と、「心の期待」（その人の財産から見て、その金額がどれだけ大事か）を分けた。心の期待がいちばんよく説明するのは？', '貯金の少ない家族が、貯金を2倍にするか失うかの公平な賭けをことわる', ['カジノは小さな賭けをたくさん好む', '公平なコインは半分表が出る', '宝くじは休みの前にたくさん刷る'],
        '同じ金額でも、少ししか持たない人にはずっと大事。だから失う痛みのほうが、得る喜びより大きい。'],
        ['スマホの保険は年60,000ウォン。1年にこわす確率は10分の1、修理代は450,000ウォン。期待値から何が言える？', '修理代の期待値は45,000ウォン。平均すると保険のほうが15,000ウォン高い', ['平均すると保険で390,000ウォン得する', '期待値は450,000ウォン', '保険に期待値は使えない'],
        '450,000×10分の1＝45,000で、保険料の60,000より少ない。買う意味があるのは、450,000ウォンの請求が本当に苦しいときだけ。']],
      f: { tm: 'Choice: a 5,000-won latte at a café on about 175 study days a year, so 875,000 won a year. What I get: on about 7 in 10 café days I really study 15 minutes longer than at home. Expected extra study = 175 × 0.7 × 15 minutes ≈ 1,840 minutes, about 31 hours a year. So each extra hour costs about 28,600 won. That is more than an hour of part-time pay, so I will keep the café for hard days only and study at home on easy days.',
        tmj: '選択：勉強する日の約175日、カフェで5,000ウォンのラテを買う。年に875,000ウォン。得るもの：カフェの日の約10回に7回は、家より本当に15分長く勉強する。のびる勉強時間の期待値＝175×0.7×15分≒1,840分、年に約31時間。のびた1時間あたり約28,600ウォン。アルバイト1時間分より高いので、カフェはむずかしい日だけにして、楽な日は家で勉強する。',
        refs: ['P.-S. Laplace, A Philosophical Essay on Probabilities (1814; English translation 1902), Chapters IV and XV', 'OpenStax Contemporary Mathematics, 7.11 Expected Value and 7.6 Probability with Permutations and Combinations'] },
      ...RD(src('P.-S. Laplace, A Philosophical Essay on Probabilities (1814; English translation 1902), Chapter IV, "Concerning Hope"', 'P・S・ラプラス『確率の哲学的試論』（1814年、英訳1902年）第4章「期待について」（英語）', 'https://archive.org/details/philosophicaless00lapliala', 11,
        'Copy Laplace’s definition of "mathematical hope" and his idea of "moral hope". Why might two people with different fortunes judge the same bet differently?',
        'ラプラスの「数学的な期待」の定義と「心の期待」の考えを写す。財産のちがう2人が、同じ賭けを別々に判断するのはなぜか。'),
        src('P.-S. Laplace, A Philosophical Essay on Probabilities, Chapter XV, "Concerning the Benefits of Institutions which Depend upon the Probability of Events"', 'P・S・ラプラス『確率の哲学的試論』第15章「出来事の確率にもとづく制度の利点について」（英語）', 'https://archive.org/details/philosophicaless00lapliala', 24,
          'Laplace applies expected value to life annuities, tontines, savings banks and "assurance societies". Pick one: who pays, who receives, and why can it be wise even when its expected value is a little below what you pay in?',
          'ラプラスは期待値を、終身年金・トンチン・貯蓄銀行・「保障の会」に使う。1つ選ぶ：だれがはらい、だれが受け取るか。期待値がはらう額より少し低くても、かしこい選択になりうるのはなぜか。'),
        tb('cm', '7.11', 'Expected Value', '7-11-expected-value', 37,
          'Work the section’s examples, then find the expected value of a game you invent with three prizes. Is it worth its price?',
          '節の例を解き、賞が3つある自分で作ったゲームの期待値を求める。その値段の価値はあるか。'),
        tb('cm', '7.6', 'Probability with Permutations and Combinations', '7-6-probability-with-permutations-and-combinations', 16,
          'Use combinations to check that there are 8,145,060 ways to choose 6 numbers from 45.',
          '組み合わせを使い、45から6つ選ぶ方法が8,145,060通りあることを確かめる。'),
        tb('cm', 'Chapter 7', 'Test', '7-chapter-test', 15,
          'Do the expected-value and lottery items of the chapter test without looking back, then check them. Which mistake did you make most often?',
          '章末テストの期待値とくじの問題を、見返さずに解いてから確かめる。いちばん多かったまちがいは？')),
      px: [['Define expected value in one sentence.', 'The average result per try over many tries: each result times its probability, added up.', 'Weighted average.'],
        ['A ticket costs 1,000 won and returns 500 won on average. What is the expected gain per ticket, and over 100 tickets?', '−500 won per ticket, about −50,000 won over 100 tickets.', 'Price minus return.'],
        ['Roll a die: you win 600 won on a 6, nothing otherwise. What is the expected prize? Is 150 won a fair price?', '600 × 1/6 = 100 won, so 150 won is too much.', 'Compare to price.'],
        ['Why can a person with expected loss still sensibly buy insurance?', 'Because a rare, huge loss could ruin them; paying a little more on average removes that risk.', 'Moral hope.'],
        ['Why is "I almost won: I had 5 of 6 numbers" not evidence the next ticket is better?', 'Each draw is independent; a near miss does not change the next draw’s chance.', 'No memory.'],
        ['How many ways are there to choose 2 numbers from 5? List them or use the formula.', '10 = 5 × 4 ÷ 2.', 'Small check of the formula.']],
      pxj: [['期待値を1文で定義する。', '何回もくり返したときの1回あたりの平均の結果。結果×確率を足したもの。', '重みつきの平均。'],
        ['1,000ウォンのくじで、平均500ウォン返る。1枚あたりの得の期待値は？ 100枚では？', '1枚あたり−500ウォン、100枚で約−50,000ウォン。', '値段から返りを引く。'],
        ['サイコロで6なら600ウォン、ほかは0。賞の期待値は？ 150ウォンは公平な値段？', '600×6分の1＝100ウォン。150ウォンは高すぎる。', '値段とくらべる。'],
        ['損の期待値なのに、保険を買うのがかしこいことがあるのはなぜ？', 'まれな大きな損で生活がこわれうるから。平均で少し多くはらって、その危険を消す。', '心の期待。'],
        ['「6つのうち5つ合った。おしかった」が、次のくじがよい証拠にならないのはなぜ？', '1回1回の抽選は独立。おしかったことは次の確率を変えない。', '記憶はない。'],
        ['5つの数から2つ選ぶ方法は何通り？ ならべるか式で。', '10通り＝5×4÷2。', '式の小さな確かめ。']]
    },
    lsb9: {
      w: ['In a truly random shuffle, two songs by the same artist come up together fairly often, and people read that clump as a pattern.',
        'Clarke divided south London into small equal squares; the numbers of squares hit 0, 1, 2 or more times matched what random hits would give.',
        'Some street somewhere will have a cluster just by chance, so chance must be ruled out before you look for a cause.',
        'People expect randomness to look evenly spread, so spreading songs out made the shuffle feel more random even though it was less random.',
        'In a long series of independent shots, streaks of four come up often, so a streak alone is weak evidence.'],
      wj: ['本当にランダムなシャッフルでは、同じ歌手の曲がつづくことはけっこうある。人はそのむらをパターンと読む。',
        'クラークは南ロンドンを同じ大きさの小さなます目に分けた。0回・1回・2回以上当たったます目の数は、でたらめに落ちたときの予想と合った。',
        'どこかの通りには、偶然だけでかたまりができる。だから原因をさがす前に、偶然を外す必要がある。',
        '人はランダムが均等に散らばると思う。だから曲を散らすと、ランダムさは減ったのに、よりランダムに感じた。',
        '独立したシュートを長くつづけると、4本つづく成功はよく起こる。つづいたことだけでは弱い証拠。'],
      x: [['Laplace wrote that when a number in the lottery of France "has not been drawn for a long time the crowd is eager to cover it with stakes". What mistake was he describing?', 'Believing that a long gap makes a number "due", although each draw is independent', ['Believing that lotteries are always fair', 'Believing that the crowd always wins', 'Believing that old numbers wear out and stop appearing'],
        'The balls have no memory: a long wait does not raise a number’s chance at the next draw.'],
        ['You toss a fair coin 20 times and somewhere get four of the same side in a row. A friend says the coin must be unfair. What is the best reply?', 'About 3 in 4 sequences of 20 fair tosses contain such a run, so it is no evidence', ['Four in a row is very rare, so the coin is unfair', 'The next toss must break the run', 'With a fair coin, at most three in a row can happen'],
        'Runs feel unusual, but in 20 tosses a run of four or more of one side appears about 77% of the time.']],
      xj: [['ラプラスは、フランスの宝くじで「長いあいだ出ていない数があると、人びとはそこに賭けたがる」と書いた。どんなまちがいか。', '長く出ていない数は「そろそろ出る」と思うこと。1回1回の抽選は独立なのに', ['宝くじはいつも公平だと思うこと', '人びとはいつも勝つと思うこと', '古い数はすり切れて出なくなると思うこと'],
        '玉には記憶がない。長く待っても、次の抽選でその数が出る確率は上がらない。'],
        ['公平なコインを20回投げたら、どこかで同じ面が4回つづいた。友だちは「このコインはおかしい」と言う。いちばんよい返事は？', '公平なコインの20回の約4分の3に、そのくらいのつづきが入る。証拠にならない', ['4回つづくのはとてもまれなので、コインはおかしい', '次は必ずつづきが切れる', '公平なコインなら3回までしかつづかない'],
        'つづきはめずらしく感じるが、20回投げると、どちらかの面が4回以上つづくのは約77%。']],
      f: { tm: 'My invented list of 20: H T H H T H T T H T H H T T H T H T T H. My longest run was 2: I avoided runs because they "looked unrandom". My 20 real tosses: H H T H T T T T H H T H H T H T T H H T. Longest run: 4 tails. The real tosses were clumpier than my fake ones. This is the same mistake as the shuffle complaints: real randomness has more streaks than we expect.',
        tmj: '自分で書いた20個：表裏表表裏表裏裏表裏表表裏裏表裏表裏裏表。いちばん長いつづきは2。「ランダムに見えない」と思ってつづきをさけた。本当に20回投げた結果：表表裏表裏裏裏裏表表裏表表裏表裏裏表表裏。いちばん長いつづきは裏の4。本物のほうがむらがあった。シャッフルへの不満と同じまちがい：本当のランダムには、思うよりつづきが多い。',
        refs: ['R. D. Clarke, "An application of the Poisson distribution", Journal of the Institute of Actuaries 72 (1946): 481', 'P.-S. Laplace, A Philosophical Essay on Probabilities (1814; English translation 1902), Chapter XVI', 'OpenStax Contemporary Mathematics, 7.10 The Binomial Distribution and 7.4 Tree Diagrams, Tables, and Outcomes'] },
      ...RD(src('P.-S. Laplace, A Philosophical Essay on Probabilities (1814; English translation 1902), Chapter XVI, "Concerning Illusions in the Estimation of Probabilities"', 'P・S・ラプラス『確率の哲学的試論』（1814年、英訳1902年）第16章「確率の見積もりの錯覚について」（英語）', 'https://archive.org/details/philosophicaless00lapliala', 37,
        'Find the lottery of France and the coin that showed heads nine times. What does Laplace say the crowd believes, and what does he say the past really suggests about the coin? Then find one illusion in the chapter that you have seen in daily life.',
        'フランスの宝くじと、9回表が出たコインの話を見つける。人びとは何を信じると言い、ラプラスは、過去がコインについて本当は何を示すと言うか。次に、この章の錯覚で、ふだん見たことのあるものを1つ見つける。'),
        tb('cm', '7.10', 'The Binomial Distribution', '7-10-the-binomial-distribution', 32,
          'Use the binomial distribution to find the chance of exactly 5 heads in 10 tosses. Why is it only about 25%, even though 5 is the "expected" number?',
          '二項分布で、10回中ちょうど5回表の確率を求める。5回が「期待される」数なのに、約25%しかないのはなぜか。'),
        tb('cm', '7.4', 'Tree Diagrams, Tables, and Outcomes', '7-4-tree-diagrams-tables-and-outcomes', 27,
          'Draw the tree for four coin tosses. How many of the 16 outcomes contain three heads in a row?',
          'コイン4回の樹形図をかく。16の結果のうち、表が3回つづくものはいくつか。')),
      px: [['Why does real randomness look clumpy?', 'Independent events often repeat by chance, so runs and clusters are normal.', 'Runs are normal.'],
        ['Of the 16 outcomes of four tosses, how many contain HHH? List them.', '3: HHHH, HHHT, THHH.', 'Count carefully.'],
        ['A coin shows heads 9 times in a row. Following Laplace, what should you think about the 10th toss?', 'Not that tails is "due"; if anything, the past hints the coin may favor heads.', 'Laplace’s turn.'],
        ['In a city with 300 school classes, 3 classes have many left-handed students. Is this surprising?', 'Not by itself: among many classes, a few will have clusters by chance.', 'Many chances.'],
        ['Why is "the number has not come up for weeks, so it is due" wrong?', 'Each draw is independent; past draws do not change the next chance.', 'No memory.'],
        ['What should a fair test of a "hot hand" compare?', 'Players’ success right after a streak with their usual success rate, over many shots.', 'Compare to the base rate.']],
      pxj: [['本当のランダムにむらがあるように見えるのはなぜ？', '独立な出来事も偶然でよくくり返すので、つづきやかたまりはふつう。', 'つづきはふつう。'],
        ['4回投げた16の結果のうち、表が3回つづくものは？ ならべる。', '3つ：表表表表、表表表裏、裏表表表。', 'ていねいに数える。'],
        ['コインが9回つづけて表。ラプラスにしたがうと、10回目をどう考えるべき？', '裏が「そろそろ出る」ではない。むしろ、過去はコインが表に出やすいかもしれないと示す。', 'ラプラスのひねり。'],
        ['ある町の300クラスのうち、3クラスで左ききが多い。おどろくべきこと？', 'それだけではおどろかない。クラスが多ければ、いくつかは偶然でかたまる。', '機会が多い。'],
        ['「何週も出ていないから、そろそろ出る」がまちがいなのはなぜ？', '1回1回の抽選は独立。過去は次の確率を変えない。', '記憶はない。'],
        ['「ホットハンド」の公平なためし方は、何をくらべる？', 'つづけて入ったすぐあとの成功率と、ふだんの成功率を、たくさんのシュートでくらべる。', 'ふだんの割合とくらべる。']]
    },
    lsb10: {
      w: ['A proof covers every case at once by logic, while examples cover only the cases you checked.',
        'At n = 40: 40 × 40 + 40 + 41 = 1,600 + 81 = 1,681 = 41 × 41.',
        'The next case could still fail, as n × n + n + 41 did at n = 40, so many examples make only a conjecture.',
        'The big square can be filled in two ways with the same four triangles; comparing what is left over gives a² + b² = c².',
        'A correct proof does not depend on time or on new measurements, so it never needs to be redone.'],
      wj: ['証明は、論理ですべての場合を一度におおう。例は確かめた場合しかおおわない。',
        'n＝40 のとき：40×40＋40＋41＝1,600＋81＝1,681＝41×41。',
        'n×n＋n＋41 が n＝40 で失敗したように、次の場合がはずれるかもしれない。だから例がたくさんあっても予想どまり。',
        '大きな正方形を、同じ4つの三角形で2通りにうめられる。残りの部分をくらべると a²＋b²＝c² になる。',
        '正しい証明は、時間にも新しい測定にもよらない。だからやり直す必要がない。'],
      x: [['Poincaré asked why mathematics is not "an immense tautology" and pointed to "reasoning by recurrence" (mathematical induction): show a rule holds for 1, then show that if it holds for n it also holds for n + 1. Why does this give more than checking many cases?', 'The two steps together reach every whole number, not only the ones checked', ['It checks the first million numbers very fast', 'It needs a computer to run', 'It works only for even numbers'],
        'It is like a row of dominoes: the first one falls, and each one knocks over the next, so all of them fall.'],
        ['1 = 1, 1 + 3 = 4, 1 + 3 + 5 = 9, 1 + 3 + 5 + 7 = 16. A student concludes: "The sum of the first n odd numbers is always n²." What is the status of this claim right now?', 'A conjecture until it is proved; it is in fact true and can be proved, for example by induction', ['Proved, because four cases work', 'False, because 16 is even', 'Not mathematics, because it comes from a pattern'],
        'Four cases make a good guess; a proof (each new odd number adds an L-shaped border to the square) shows it for every n.']],
      xj: [['ポアンカレは、数学がなぜ「巨大な同語反復」にならないのかと問い、「くり返しによる推論」（数学的帰納法）を挙げた：1で成り立つことを示し、n で成り立てば n＋1 でも成り立つことを示す。これが、たくさんの場合を確かめるより強いのはなぜ？', '2つの段階を合わせると、確かめた数だけでなく、すべての自然数にとどく', ['最初の100万の数をとても速く確かめる', '計算機がないと使えない', '偶数にしか使えない'],
        'ドミノのならびと同じ。最初の1枚がたおれ、どの1枚も次をたおすので、ぜんぶたおれる。'],
        ['1＝1、1＋3＝4、1＋3＋5＝9、1＋3＋5＋7＝16。ある学生が「最初の n 個の奇数の和は、いつも n² だ」と結論した。いまの時点で、この主張は何？', '証明されるまでは予想。じっさいには正しく、帰納法などで証明できる', ['4つの場合で成り立つので証明ずみ', '16は偶数なのでまちがい', 'パターンから来たので数学ではない'],
        '4つの場合はよい予想になる。証明（新しい奇数は正方形にL字のふちを足す）で、すべての n について示せる。']],
      f: { tm: 'Rule: "The bus is always late on Mondays." I could remember 6 Mondays, and it was late on 5. So the rule already failed once, and I may remember late days better than on-time ones. Six cases cannot prove "always", and a single counter-example disproves it. A fairer claim: "On Mondays the bus is often late, 5 of the 6 times I remember." To test it, I will write down the arrival time for the next 8 Mondays.',
        tmj: '決まり：「月曜はいつもバスがおくれる」。思い出せた月曜は6回で、おくれたのは5回。だから決まりはもう1回はずれている。それに、おくれた日のほうが記憶に残りやすいかもしれない。6回では「いつも」を証明できず、反例が1つあれば決まりはくずれる。もっと公平な言い方：「月曜はバスがよくおくれる。覚えている6回のうち5回」。ためすために、次の8回の月曜に着いた時刻を書く。',
        refs: ['H. Poincaré, Science and Hypothesis (1902; English translation by G. B. Halsted, 1913), Chapter I, "On the Nature of Mathematical Reasoning"', 'Euclid, Elements, Book I, Proposition 47 (about 300 BCE), D. E. Joyce’s online edition', 'OpenStax Contemporary Mathematics, 10.3 Triangles and 2.1 Statements and Quantifiers'] },
      ...RD(src('H. Poincaré, Science and Hypothesis (1902; in The Foundations of Science, 1913), Part I, Chapter I, "On the Nature of Mathematical Reasoning"', 'H・ポアンカレ『科学と仮説』（1902年。『科学の基礎』1913年に所収）第1部第1章「数学的推論の本性について」（英語）', GB(39713), 33,
        'Find the question about "an immense tautology" and the passage on "reasoning by recurrence". In your own words: how can induction prove a rule for infinitely many numbers in a few lines?',
        '「巨大な同語反復」の問いと「くり返しによる推論」の部分を見つける。自分の言葉で：帰納法は、どうして数行で無限にたくさんの数についての決まりを証明できるのか。'),
        src('Euclid, Elements, Book I, Proposition 47 (about 300 BCE), D. E. Joyce’s online edition', 'ユークリッド『原論』第1巻 命題47（紀元前300年ごろ）、D・E・ジョイスのオンライン版（英語）', 'https://mathcs.clarku.edu/~djoyce/elements/bookI/propI47.html', 13,
          'Euclid proves the Pythagorean theorem differently from the lecture’s square picture: he splits the big square into two rectangles and shows each equals one small square. Which earlier propositions does each step rely on, and why does that matter for a proof?',
          'ユークリッドは、講の正方形の絵とはちがう方法でピタゴラスの定理を証明する：大きな正方形を2つの長方形に分け、それぞれが小さな正方形の1つと等しいと示す。各段階はどの前の命題にたよるか。それが証明にとってなぜ大事か。'),
        tb('cm', '10.3', 'Triangles', '10-3-triangles', 28,
          'Work the section’s Pythagorean theorem examples, then check whether a triangle with sides 7, 24 and 25 has a right angle.',
          '節のピタゴラスの定理の例を解き、辺が7・24・25の三角形に直角があるか確かめる。'),
        tb('cm', '2.1', 'Statements and Quantifiers', '2-1-statements-and-quantifiers', 33,
          'Write "all", "some" and "none" versions of a claim about prime numbers. How many examples does it take to disprove an "all" claim, and why?',
          '素数についての主張を、「すべて」「ある」「1つもない」の形で書く。「すべて」の主張をくずすには例がいくつ要るか。なぜか。')),
      px: [['What is the difference between a conjecture and a theorem?', 'A conjecture is a claim supported by examples; a theorem has a proof that covers every case.', 'Proof is the line.'],
        ['Compute n × n + n + 41 for n = 40 and n = 41, and factor each.', '1,681 = 41 × 41 and 1,763 = 41 × 43; neither is prime.', 'Two failures.'],
        ['Prove that the sum of two even numbers is even.', 'Write them as 2a and 2b; the sum 2a + 2b = 2(a + b) is a multiple of 2.', 'Use a letter for every case.'],
        ['How many counter-examples does it take to disprove "every odd number is prime"?', 'One, for example 9 = 3 × 3.', 'One is enough.'],
        ['Check that 3, 4, 5 fits a² + b² = c². Why does this one check not prove the theorem?', '9 + 16 = 25. It is one example; the proof must work for every right triangle.', 'Example vs proof.'],
        ['In the induction for 1 + 3 + … + (2n − 1) = n², what is the step from n to n + 1?', 'Add the next odd number 2n + 1: n² + 2n + 1 = (n + 1)².', 'The domino step.']],
      pxj: [['予想と定理のちがいは？', '予想は例にささえられた主張。定理は、すべての場合をおおう証明がある。', '証明が線。'],
        ['n×n＋n＋41 を n＝40 と n＝41 で計算し、それぞれ因数分解する。', '1,681＝41×41、1,763＝41×43。どちらも素数ではない。', '2つの失敗。'],
        ['2つの偶数の和は偶数であることを証明する。', '2a と 2b と書く。和 2a＋2b＝2(a＋b) は2の倍数。', '文字ですべての場合を。'],
        ['「すべての奇数は素数」をくずすには、反例がいくつ要る？', '1つ。たとえば 9＝3×3。', '1つで足りる。'],
        ['3・4・5 が a²＋b²＝c² に合うか確かめる。この1回の確かめで定理が証明されないのはなぜ？', '9＋16＝25。1つの例にすぎず、証明はすべての直角三角形で成り立つ必要がある。', '例と証明。'],
        ['1＋3＋…＋(2n−1)＝n² の帰納法で、n から n＋1 への段階は？', '次の奇数 2n＋1 を足す：n²＋2n＋1＝(n＋1)²。', 'ドミノの段階。']]
    },
    lsb11: {
      w: ['A prime has exactly two divisors, 1 and itself; a number with more divisors is composite, and 1 is not prime.',
        'N is the product of all the listed primes plus 1, so dividing it by any of them leaves exactly 1 left over.',
        'Multiplying two huge primes is quick, but no known method can find the two primes again from a product hundreds of digits long in a reasonable time.',
        'Euclid assumed a last prime existed and built a number that no listed prime divides, which contradicts the assumption.',
        'In A Mathematician’s Apology (1940), Hardy was proud that number theory seemed far from war and practical use.'],
      wj: ['素数の約数は、1と自分自身のちょうど2つ。約数がもっとある数は合成数で、1は素数ではない。',
        'N は表の素数ぜんぶの積に1を足した数。だから表のどの素数でわっても、ちょうど1あまる。',
        '大きな素数2つをかけるのはすぐできる。でも何百けたもの積から、もとの2つの素数を、ふつうの時間で見つける方法は知られていない。',
        'ユークリッドは最後の素数があると仮定し、表のどの素数でもわりきれない数を作った。それが仮定とぶつかる。',
        'ハーディは『ある数学者の弁明』（1940年）で、整数論が戦争や実用から遠いことをほこった。'],
      x: [['Euclid states Book IX, Proposition 20 as: "Prime numbers are more than any assigned multitude of prime numbers." What does this mean in modern words?', 'Given any finite list of primes, there is always another prime not on it', ['There are more primes than other numbers', 'Every number is a multiple of a prime', 'Primes get closer together as numbers grow'],
        'Euclid never says "infinite"; he says any list you name can be beaten, and that is still how the proof goes.'],
        ['Take the primes 2, 3, 5, 7, 11 and 13. Their product plus 1 is 30,031 = 59 × 509. Does this break Euclid’s proof?', 'No: N need not be prime, but its prime factors 59 and 509 are not on the list, which is all the proof needs', ['Yes: N should always be prime', 'Yes: 30,031 can be divided by 13', 'No, because 30,031 is even'],
        'The proof only shows that some prime outside the list divides N; here those primes are 59 and 509.']],
      xj: [['ユークリッドは第9巻 命題20を「素数は、どんなにあたえられた素数の数よりも多い」と書く。今の言葉では？', 'どんな有限の素数の表にも、のっていない素数がいつもある', ['素数はほかの数より多い', 'どの数も素数の倍数', '数が大きくなると素数どうしは近づく'],
        'ユークリッドは「無限」とは言わない。どんな表を出しても上回れると言う。証明は今もその形。'],
        ['素数2・3・5・7・11・13 の積に1を足すと 30,031＝59×509。これはユークリッドの証明をこわす？', 'こわさない。N が素数である必要はなく、その素因数59と509が表にないことだけが要る', ['こわす。N はいつも素数のはず', 'こわす。30,031は13でわりきれる', 'こわさない。30,031は偶数だから'],
        '証明が示すのは、表の外の素数が N をわりきることだけ。ここでは59と509。']],
      f: { tm: 'Claim: "There is a largest number." Assume it is true, and call the largest number L. But L + 1 is also a number, and it is bigger than L. That contradicts the assumption that L was the largest, so the claim is false: there is no largest number. This has the same shape as Euclid’s proof: assume a last one exists, then build a new one from it.',
        tmj: '主張：「いちばん大きな数がある」。正しいと仮定し、いちばん大きな数を L とよぶ。でも L＋1 も数で、L より大きい。L がいちばん大きいという仮定とぶつかるので、主張はまちがい：いちばん大きな数はない。ユークリッドの証明と同じ形：最後のものがあると仮定し、そこから新しいものを作る。',
        refs: ['Euclid, Elements, Book IX, Proposition 20, and Book VII, Definition 11 (about 300 BCE), D. E. Joyce’s online edition', 'R. L. Rivest, A. Shamir and L. Adleman, "A Method for Obtaining Digital Signatures and Public-Key Cryptosystems", Communications of the ACM 21 (1978): 120–126', 'G. H. Hardy, A Mathematician’s Apology (1940)', 'OpenStax Contemporary Mathematics, 3.1 Prime and Composite Numbers and 3.7 Clock Arithmetic'] },
      ...RD(src('Euclid, Elements, Book IX, Proposition 20 (about 300 BCE), D. E. Joyce’s online edition', 'ユークリッド『原論』第9巻 命題20（紀元前300年ごろ）、D・E・ジョイスのオンライン版（英語）', 'https://mathcs.clarku.edu/~djoyce/elements/bookIX/propIX20.html', 5,
        'Read the proposition, its proof and Joyce’s guide. Euclid’s proof starts with only three primes, A, B and C, and then looks at two cases: EF is prime, or it is not. Why is that enough to prove the claim for every list?',
        '命題と証明とジョイスの手引きを読む。ユークリッドの証明は A・B・C の3つの素数だけで始まり、EF が素数の場合とそうでない場合の2つを見る。それでもどんな表にも通用するのはなぜか。'),
        src('Euclid, Elements, Book VII, Definition 11 (about 300 BCE), D. E. Joyce’s online edition', 'ユークリッド『原論』第7巻 定義11（紀元前300年ごろ）、D・E・ジョイスのオンライン版（英語）', 'https://mathcs.clarku.edu/~djoyce/elements/bookVII/defVII11.html', 2,
          'Copy the definition "A prime number is that which is measured by a unit alone" and Joyce’s note. Rewrite it in today’s words. Why does Euclid not call 1 a prime?',
          '定義「素数とは、単位だけではかられる数」とジョイスの注を写す。今の言葉に書きかえる。ユークリッドが1を素数とよばないのはなぜか。'),
        src('R. L. Rivest, A. Shamir and L. Adleman, "A Method for Obtaining Digital Signatures and Public-Key Cryptosystems" (1978), Abstract and Sections I–IV', 'R・L・リヴェスト、A・シャミア、L・エーデルマン「デジタル署名と公開鍵暗号を得る方法」（1978年）要旨と第1〜4節（英語）', 'https://people.csail.mit.edu/rivest/Rsapaper.pdf', 23,
          'Find the sentence saying the security rests on "the difficulty of factoring the published divisor, n". In your own words, why is it easy to multiply two primes but hard to undo?',
          '安全が「公開された除数 n を因数分解するむずかしさ」によると言う文を見つける。自分の言葉で：素数2つをかけるのはやさしいのに、もどすのがむずかしいのはなぜか。'),
        tb('cm', '3.1', 'Prime and Composite Numbers', '3-1-prime-and-composite-numbers', 58,
          'Use the sieve of Eratosthenes up to 100, then find the prime factorization of 360 and of 1,001.',
          '100までエラトステネスのふるいを使い、360と1,001を素因数分解する。'),
        tb('cm', '3.7', 'Clock Arithmetic', '3-7-clock-arithmetic', 19,
          'Work three clock-arithmetic examples. RSA does its calculations "around a clock" of size n; why does wrapping around make it hard to work backwards?',
          '時計の計算の例を3つ解く。RSA は大きさ n の「時計」の上で計算する。ぐるっと回ることで、逆にたどるのがむずかしくなるのはなぜか。')),
      px: [['Is 91 prime? Show how you know.', 'No: 91 = 7 × 13.', 'Try small primes.'],
        ['Why is 1 not counted as a prime?', 'It has only one divisor; leaving it out keeps each number’s prime factorization unique.', 'Exactly two divisors.'],
        ['List the primes below 30.', '2, 3, 5, 7, 11, 13, 17, 19, 23, 29: ten of them.', 'The sieve.'],
        ['Compute 2 × 3 × 5 + 1. Is it prime? What does this show about Euclid’s N?', '31, which is prime; here N itself is a new prime, but sometimes, as with 30,031, it only has new prime factors.', 'Either way, a new prime.'],
        ['On a 12-hour clock, what time is it 29 hours after 9 o’clock?', '29 = 24 + 5, so 5 hours later: 2 o’clock.', 'Wrap around.'],
        ['To test whether 97 is prime, which divisions do you need, and why?', 'Only by primes up to √97 ≈ 9.8: 2, 3, 5 and 7; none divides it, so 97 is prime.', 'A factor pair has one member below the square root.']],
      pxj: [['91は素数か。どうして分かるか示す。', '素数ではない：91＝7×13。', '小さな素数でためす。'],
        ['1を素数に入れないのはなぜ？', '約数が1つしかない。入れないことで、どの数の素因数分解もただ1通りになる。', '約数はちょうど2つ。'],
        ['30より小さい素数をならべる。', '2・3・5・7・11・13・17・19・23・29の10こ。', 'ふるい。'],
        ['2×3×5＋1 を計算する。素数か。ユークリッドの N について何が分かる？', '31で素数。ここでは N 自体が新しい素数。でも 30,031 のように、新しい素因数をもつだけのこともある。', 'どちらにしても新しい素数。'],
        ['12時間の時計で、9時の29時間後は何時？', '29＝24＋5 なので5時間後：2時。', 'ぐるっと回る。'],
        ['97が素数か調べるには、どの数でわればよいか。なぜか。', '√97≒9.8 までの素数、2・3・5・7だけ。どれもわりきれないので97は素数。', '約数の組の片方は平方根より小さい。']]
    },
    lsb12: {
      w: ['Only which land areas are joined, and by how many bridges, decides the answer; shapes, lengths and names do not.',
        'Every stop in the middle of a walk uses one bridge in and one out, so only the start and the end may have an odd number of bridges, and Königsberg had four odd areas.',
        'Stations are points and the tracks between them are lines, so finding a route is a question about a graph.',
        'Each time you arrive by one bridge you must leave by another, so bridges at a middle stop are used in pairs.',
        'After 1945 the city became part of the Soviet Union and was renamed Kaliningrad; it is now in Russia.'],
      wj: ['答えを決めるのは、どの陸地がつながっているかと、橋の数だけ。形や長さや名前は関係ない。',
        '歩く道のとちゅうの場所では、入る橋と出る橋を1本ずつ使う。だから橋の数が奇数でいいのは出発点と終点だけ。ケーニヒスベルクは奇数の陸地が4つあった。',
        '駅が点で、駅のあいだの線路が線。だから道順さがしはグラフの問い。',
        'ある橋で着いたら、別の橋で出なければならない。だからとちゅうの場所の橋は2本ずつ使われる。',
        '1945年のあと、町はソ連の一部になり、カリーニングラードと名前が変わった。今はロシアにある。'],
      x: [['In Mathematical Recreations and Essays (1905), Rouse Ball writes that the Königsberg bridges give a network with "four odd nodes", so it "cannot be described unicursally in a single journey, though it can be traversed completely in two separate routes". Why two routes?', 'Each route can begin and end at odd nodes, so two routes can use up all four odd nodes', ['Because there are two islands', 'Because the river splits into two branches', 'Because seven bridges are almost eight'],
        'One route can have at most two odd nodes, at its two ends; four odd nodes need two routes.'],
        ['A park map has five areas, joined by paths so that 2, 4, 2, 3 and 3 paths meet at them, and you can get from any area to any other. Can you walk every path exactly once, and where must you start?', 'Yes, starting at one area with 3 paths and ending at the other', ['No, because there are five areas', 'Yes, starting anywhere you like', 'No, because one area has 4 paths'],
        'Exactly two areas have an odd number of paths, so a walk using every path once exists, and it must run between those two.']],
      xj: [['ラウス・ボールは『数学のたのしみ』（1905年）で、ケーニヒスベルクの橋は「奇数の点が4つ」の網なので「1回の旅で一筆がきにはできないが、2つの別の道でならすべてを通れる」と書く。なぜ2つの道か。', '1つの道は奇数の点で始まり終わることができるので、2つの道で奇数の点4つを使いきれる', ['島が2つあるから', '川が2本に分かれるから', '7本の橋はほぼ8本だから'],
        '1つの道がもてる奇数の点は、両はしの2つまで。奇数の点が4つなら2つの道が要る。'],
        ['公園の地図に5つの場所があり、そこに集まる小道の数は2・4・2・3・3。どの場所からどの場所へも行ける。どの小道もちょうど1回ずつ歩ける？ どこから出発する？', '歩ける。小道が3本の場所の1つから出発し、もう1つで終わる', ['歩けない。場所が5つだから', '歩ける。どこから出発してもいい', '歩けない。小道が4本の場所があるから'],
        '小道の数が奇数の場所がちょうど2つなので、どの小道も1回ずつ通る道があり、その2つのあいだを結ぶ。']],
      f: { tm: 'Points: Home, Bus stop, Station, Office, Café, Supermarket. Lines: Home–Bus stop, Bus stop–Station, Station–Office, Station–Café, Café–Office, Home–Supermarket, Supermarket–Station. What I dropped: distances, hills, traffic lights, the time of day and which side of the street things are on. The graph is enough to see that there are four ways from Home to the Office and that every one passes the Station. It is not enough to choose the fastest way, because I dropped the times. For that I would add a number to each line.',
        tmj: '点：家・バス停・駅・会社・カフェ・スーパー。線：家–バス停、バス停–駅、駅–会社、駅–カフェ、カフェ–会社、家–スーパー、スーパー–駅。捨てたもの：きょり、坂、信号、時間帯、道のどちら側か。このグラフで、家から会社への道が4つあり、どれも駅を通ると分かる。でも、時間を捨てたので、いちばん速い道は選べない。そのためには、線ごとに数をそえる。',
        refs: ['L. Euler, "Solutio problematis ad geometriam situs pertinentis" (presented 1736; Commentarii Academiae Scientiarum Petropolitanae 8, 1741)', 'W. W. Rouse Ball, Mathematical Recreations and Essays, 4th ed. (1905), Chapter VI', 'OpenStax Contemporary Mathematics, 12.4 Navigating Graphs, 12.5 Euler Circuits and 12.6 Euler Trails'] },
      ...RD(src('W. W. Rouse Ball, Mathematical Recreations and Essays, 4th ed. (1905), Chapter VI "Unicursal Problems", Euler’s problem, pp. 143–149 (Project Gutenberg PDF)', 'W・W・ラウス・ボール『数学のたのしみ』第4版（1905年）第6章「一筆がきの問題」のオイラーの問題、143〜149ページ（プロジェクト・グーテンベルクの PDF、英語）', GB(26839), 22,
        'Find the river Pregel, the island of Kneiphof and Euler’s rule about odd nodes. Redraw Ball’s diagram as points and lines, mark the number of bridges at each land area, and say which bridge you would add to make a single walk possible.',
        'プレーゲル川、クナイプホーフ島、奇数の点についてのオイラーの決まりを見つける。ボールの図を点と線でかき直し、各陸地の橋の数を書く。1回の散歩をできるようにするには、どの橋を足すか言う。'),
        tb('cm', '12.5', 'Euler Circuits', '12-5-euler-circuits', 36,
          'Work the section’s examples, then decide which of your own route graph’s points have odd degree.',
          '節の例を解き、自分の道のグラフで次数が奇数の点はどれか決める。'),
        tb('cm', '12.6', 'Euler Trails', '12-6-euler-trails', 28,
          'Use Fleury’s algorithm on one example. Why must an Euler trail start at an odd vertex?',
          '例を1つ、フルーリーの方法で解く。オイラーの道が奇数の点から始まらなければならないのはなぜか。'),
        tb('cm', '12.4', 'Navigating Graphs', '12-4-navigating-graphs', 47,
          'Work two examples of walks, trails and paths. Which of them matches a delivery route, and which matches a subway trip?',
          '歩道・小道・道の例を2つ解く。配達の道順に合うのはどれで、地下鉄の旅に合うのはどれか。')),
      px: [['What is the degree of a point in a graph?', 'The number of lines that meet at it.', 'Count ends.'],
        ['When does a connected graph have an Euler circuit?', 'When every point has even degree.', 'All even.'],
        ['When does it have an Euler trail but no circuit, and where does the trail start?', 'When exactly two points have odd degree; the trail starts at one and ends at the other.', 'Two odd.'],
        ['Give the degrees of Königsberg’s four land areas.', 'The island of Kneiphof 5, and the other three 3 each: four odd degrees.', 'Five bridges on the island.'],
        ['Which single new bridge would make a Königsberg walk possible?', 'Any bridge joining two of the odd areas; then only two odd areas are left.', 'Fix two odd degrees.'],
        ['Why is the total of all degrees always even?', 'Each line adds 1 to the degree at each of its two ends, so it adds 2 to the total; so the number of odd points is always even.', 'Each line counts twice.']],
      pxj: [['グラフの点の次数とは？', 'その点に集まる線の数。', 'はしを数える。'],
        ['つながったグラフに、オイラーの回路があるのはいつ？', 'どの点の次数も偶数のとき。', 'ぜんぶ偶数。'],
        ['回路はないがオイラーの道があるのはいつ？ 道はどこから始まる？', '次数が奇数の点がちょうど2つのとき。その1つから始まり、もう1つで終わる。', '奇数が2つ。'],
        ['ケーニヒスベルクの4つの陸地の次数を言う。', 'クナイプホーフ島が5、ほかの3つは3ずつ。奇数が4つ。', '島には橋が5本。'],
        ['ケーニヒスベルクの散歩をできるようにするには、橋を1本どこに足す？', '奇数の陸地2つを結ぶ橋ならどれでも。すると奇数の陸地は2つだけになる。', '奇数を2つ直す。'],
        ['次数をぜんぶ足すと、いつも偶数になるのはなぜ？', '線は両はしの点の次数を1ずつ足すので、合計に2を足す。だから奇数の点の数はいつも偶数。', '線は2回数えられる。']]
    },
    lsb13: {
      w: ['Every guest has a next room, so moving everyone up by one leaves room 1 empty without sending anyone away.',
        'Doubling sends every guest to an even room, so every odd room is left free for the new guests.',
        'Cantor proved that any attempted list of the numbers on the number line misses some, so they cannot be matched one-to-one with 1, 2, 3, …',
        '2n is always even, so nobody ends up in an odd room.',
        'Changing the n-th digit of the n-th number on the list builds a number that differs from every number on the list.'],
      wj: ['どの客にも次の部屋があるので、全員が1つずつ移れば、だれも追い出さずに1号室があく。',
        '2倍にすると全員が偶数の部屋に入るので、奇数の部屋がぜんぶ新しい客のためにあく。',
        'カントールは、数直線の数を表にしようとしても、どの表にも入らない数があることを示した。だから 1・2・3… と1対1には組めない。',
        '2n はいつも偶数なので、奇数の部屋に入る人はいない。',
        '表の n 番目の数の n けた目を変えると、表のどの数ともちがう数ができる。'],
      x: [['Russell defines a "reflexive" class as "one which is similar to a proper part of itself": it can be matched one-to-one with a part of itself. Which example from this lecture is a reflexive class?', 'The whole numbers, which can be paired with the even numbers by n ↔ 2n', ['The 10 rooms of an ordinary hotel', 'The letters of the alphabet', 'The days of a week'],
        'Only infinite collections can be matched with a proper part of themselves; Russell uses this to define what infinite means.'],
        ['A full Hilbert’s hotel receives a bus with 5 new guests. What is the simplest instruction to the guests already there?', 'Everyone moves from room n to room n + 5, so rooms 1 to 5 become free', ['Nothing can be done, because the hotel is full', 'Everyone moves from room n to room n − 5', 'Five guests must share room 1'],
        'Each guest can shift up by 5 and still has a room, and the first five rooms are freed.']],
      xj: [['ラッセルは「反射的」な集まりを「自分の真部分と相似なもの」と定義する。つまり自分の一部と1対1に組める。この講の例で反射的な集まりは？', '自然数。n と 2n で偶数と組める', ['ふつうのホテルの10室', 'アルファベットの文字', '1週間の曜日'],
        '自分の真部分と組めるのは無限の集まりだけ。ラッセルはこれで「無限」を定義する。'],
        ['満室のヒルベルトのホテルに、新しい客5人のバスが来た。もういる客へのいちばん簡単な指示は？', '全員が n 号室から n＋5 号室へ移る。1〜5号室があく', ['満室なのでどうにもできない', '全員が n 号室から n−5 号室へ移る', '5人で1号室を使う'],
        'どの客も5つずつ移っても部屋があり、最初の5室があく。']],
      f: { tm: 'Pairs: 1–2, 2–4, 3–6, 4–8, and in general n–2n. Every whole number gets exactly one even partner, and every even number is used exactly once. So by pairing, there are "as many" even numbers as whole numbers, even though the even numbers are only part of the whole numbers. Galileo noticed the same puzzle with square numbers in 1638. My conclusion: for infinite collections, "a part is smaller than the whole" stops being true when size means pairing.',
        tmj: '組：1と2、2と4、3と6、4と8、ふつうに書くと n と 2n。どの自然数にもちょうど1つの偶数の相手がいて、どの偶数もちょうど1回使われる。だから組で見ると、偶数は自然数と「同じだけ」ある。偶数は自然数の一部なのに。ガリレオは1638年に平方数で同じなぞに気づいた。結論：無限の集まりでは、大きさを組で決めると、「部分は全体より小さい」が成り立たなくなる。',
        refs: ['B. Russell, Introduction to Mathematical Philosophy (1919), Chapter VIII, "Infinite Cardinal Numbers"', 'G. Cantor, "Über eine elementare Frage der Mannigfaltigkeitslehre" (1891), the diagonal argument', 'Galileo Galilei, Dialogues Concerning Two New Sciences (1638), First Day', 'OpenStax Contemporary Mathematics, 1.1 Basic Set Concepts and 1.2 Subsets'] },
      ...RD(src('B. Russell, Introduction to Mathematical Philosophy (1919), Chapter VIII, "Infinite Cardinal Numbers"', 'バートランド・ラッセル『数理哲学入門』（1919年）第8章「無限の基数」（英語）', 'https://www.gutenberg.org/files/41654/41654-h/41654-h.htm', 35,
        'Copy Russell’s definition of a "reflexive" class. Then find how he shows that the natural numbers are reflexive. Which room move of Hilbert’s hotel is the same idea?',
        'ラッセルの「反射的」な集まりの定義を写す。次に、自然数が反射的であることを、どう示すか見つける。ヒルベルトのホテルのどの部屋の移り方が同じ考えか。'),
        tb('cm', '1.1', 'Basic Set Concepts', '1-1-basic-set-concepts', 32,
          'Work the section’s examples, then decide which of these sets are finite and which infinite: the hotel’s rooms, the stars you can see tonight, the even numbers.',
          '節の例を解き、次の集合が有限か無限か決める：ホテルの部屋、今夜見える星、偶数。'),
        tb('cm', '1.2', 'Subsets', '1-2-subsets', 25,
          'List all the subsets of {a, b, c}. Then explain how the even numbers can be a proper subset of the whole numbers and still be matched with them one-to-one.',
          '{a, b, c} の部分集合をぜんぶならべる。次に、偶数が自然数の真部分集合なのに、自然数と1対1に組めるのはどうしてかを説明する。'),
        tb('cm', 'Chapter 1', 'Test', '1-chapter-test', 15,
          'Do the items on set notation, subsets and counting subsets without looking back, then check them. Which idea do you still need to review?',
          '集合の書き方・部分集合・部分集合の数の問題を、見返さずに解いてから確かめる。まだ復習が要る考えは？')),
      px: [['What does it mean for two sets to have the same size, in Cantor’s sense?', 'Their members can be paired one-to-one with none left over on either side.', 'Pairing, not counting.'],
        ['Pair the whole numbers with the square numbers.', 'n ↔ n²: 1–1, 2–4, 3–9, 4–16, …', 'Galileo’s pairing.'],
        ['Pair the whole numbers 1, 2, 3, … with all the integers, including 0 and the negatives.', '1→0, 2→1, 3→−1, 4→2, 5→−2, … : alternate between positive and negative.', 'Zig-zag.'],
        ['How many subsets does {a, b, c} have?', '8 = 2³: each member is either in or out.', 'In or out.'],
        ['A list starts 0.123…, 0.456…, 0.789…. Build the start of a number that is not on the list.', 'Change the 1st digit of the 1st number, the 2nd of the 2nd and the 3rd of the 3rd, for example 0.260…, which differs from each listed number in at least one place.', 'The diagonal.'],
        ['Why can’t an ordinary hotel with 100 rooms play Hilbert’s trick?', 'The guest in room 100 has no room 101 to move to; only an infinite hotel has a next room for everyone.', 'No last room.']],
      pxj: [['カントールの意味で、2つの集合が同じ大きさとはどういうことか。', 'どちらにもあまりを出さずに、メンバーを1対1に組めること。', '数えず、組む。'],
        ['自然数と平方数を組にする。', 'n と n²：1–1、2–4、3–9、4–16、…', 'ガリレオの組。'],
        ['自然数 1・2・3… と、0と負の数をふくむ整数ぜんぶを組にする。', '1→0、2→1、3→−1、4→2、5→−2、… 正と負を交互に。', 'ジグザグ。'],
        ['{a, b, c} の部分集合はいくつ？', '8＝2³。どのメンバーも、入るか入らないか。', '入るか、入らないか。'],
        ['表が 0.123…、0.456…、0.789… で始まる。表にない数の始まりを作る。', '1番目の数の1けた目、2番目の2けた目、3番目の3けた目を変える。たとえば 0.260… は、表のどの数とも少なくとも1か所ちがう。', '対角線。'],
        ['100室のふつうのホテルで、ヒルベルトの手が使えないのはなぜ？', '100号室の客には移る101号室がない。全員に次の部屋があるのは無限のホテルだけ。', '最後の部屋がない。']]
    },
    lsb14: {
      w: ['Mathematicians often build structures for their beauty, and physicists later find those same structures in nature; Wigner called this "unreasonable effectiveness".',
        'Relativity makes the satellite clocks gain about 38 microseconds a day, and light travels about 300 meters in a microsecond, so positions would drift by about 11 kilometers a day.',
        'Hardy thought number theory was useless, yet the difficulty of factoring large numbers now protects online payments.',
        'Imaginary numbers make alternating current easy to calculate, because one complex number can hold both the size and the timing of a wave.',
        'Riemann developed curved geometry in 1854 for its own sake, and about 60 years later Einstein used it to describe gravity as curved space-time.'],
      wj: ['数学者は美しさのために構造を作ることが多く、あとで物理学者が同じ構造を自然の中に見つける。ウィグナーはこれを「不合理なほどの有効性」とよんだ。',
        '相対性理論のため、衛星の時計は1日に約38マイクロ秒進む。光は1マイクロ秒に約300メートル進むので、位置は1日に約11キロずれる。',
        'ハーディは整数論を役に立たないと考えたが、大きな数の因数分解のむずかしさが、今はネットの支払いを守っている。',
        '虚数を使うと交流の計算がやさしくなる。1つの複素数で、波の大きさとタイミングの両方をもてるから。',
        'リーマンは1854年に、それ自体のために曲がった幾何学を作った。約60年後、アインシュタインがそれで重力を曲がった時空として表した。'],
      x: [['In The Value of Science, Poincaré says "Mathematics has a triple aim": a tool for studying nature, a philosophic aim and an aesthetic aim. He then says the physical and aesthetic aims are "inseparable". Which view is closest to his?', 'Working on mathematics for its beauty often produces the very tools physics later needs', ['Mathematics should be studied only when it already has a use', 'Physics and mathematics should be kept apart', 'Beauty in mathematics is an illusion'],
        'He argues that aiming at one aim is the best way to reach the other, which fits Wigner’s later puzzle.'],
        ['Einstein imagines covering a marble table with tiny equal rods laid out in squares, then heating the middle of the table so the rods there expand. What does he use this to show?', 'Whether a surface counts as Euclidean depends on how lengths are measured on it, so geometry becomes a question about the physical world', ['That marble is a poor material for tables', 'That heat has no effect on measurement', 'That every surface is flat'],
        'With heated rods the squares no longer fit together, so Euclidean geometry fails for those rods; this prepares the curved space-time of general relativity.'],
        ['Without the relativity correction, a GPS satellite clock gains about 38 microseconds a day. Light travels about 300 meters in one microsecond. About how far would positions drift in one day?', 'About 11 kilometers', ['About 38 meters', 'About 300 meters', 'Less than 1 meter'],
        '38 × 300 m ≈ 11,400 m: a tiny time error becomes a large distance error because light is so fast.']],
      xj: [['ポアンカレは『科学の価値』で「数学には3つの目的がある」と言う：自然を調べる道具、哲学の目的、美の目的。そして、物理の目的と美の目的は「切りはなせない」と言う。かれの考えにいちばん近いのは？', '美しさのために数学をすると、あとで物理が必要とする道具ができることが多い', ['数学は、もう使い道があるときだけ学ぶべき', '物理と数学ははなしておくべき', '数学の美しさは錯覚'],
        'かれは、片方の目的をめざすことが、もう片方にとどく最良の道だと論じる。のちのウィグナーのなぞに合う。'],
        ['アインシュタインは、大理石の机を同じ長さの小さな棒で正方形にしきつめ、机のまん中を温めてそこの棒をのびさせる場面を考える。これで何を示すのか。', '面がユークリッド的かどうかは、その上で長さをどうはかるかによる。だから幾何学は物の世界についての問いになる', ['大理石は机にむかない', '熱は測定に関係ない', 'どの面も平ら'],
        '温めた棒では正方形がうまく合わなくなり、その棒にとってユークリッド幾何学は成り立たない。これが一般相対性理論の曲がった時空への準備になる。'],
        ['相対性理論の補正がないと、GPS 衛星の時計は1日に約38マイクロ秒進む。光は1マイクロ秒に約300メートル進む。位置は1日にどれくらいずれる？', '約11キロメートル', ['約38メートル', '約300メートル', '1メートル未満'],
        '38×300メートル≒11,400メートル。光がとても速いので、小さな時間のずれが大きな距離のずれになる。']],
      f: { tm: 'Idea: expected value. Situation: my phone plan offers insurance at 6,000 won a month, 72,000 won a year. I will estimate the chance that I break my phone this year (I broke one in the last 4 years, so about 1 in 4) and the repair cost (about 200,000 won). Expected cost: 200,000 × 1/4 = 50,000 won, less than 72,000. Then I will ask the second question from this course: would a 200,000-won bill really hurt me? If not, I will skip the insurance and keep the money aside.',
        tmj: '考え：期待値。場面：スマホの契約に、月6,000ウォン、年72,000ウォンの保険がある。今年こわす確率（この4年で1回こわしたので約4分の1）と修理代（約200,000ウォン）を見積もる。期待される費用：200,000×4分の1＝50,000ウォンで、72,000より少ない。次に、この科目の2つめの問いを考える：200,000ウォンの請求は本当に苦しいか。苦しくなければ、保険には入らず、そのお金を別にとっておく。',
        refs: ['E. P. Wigner, "The Unreasonable Effectiveness of Mathematics in the Natural Sciences", Communications on Pure and Applied Mathematics 13 (1960): 1–14', 'H. Poincaré, The Value of Science (1905; English translation by G. B. Halsted, 1913), Part I, Chapter V, "Analysis and Physics"', 'A. Einstein, Relativity: The Special and General Theory (1916; English translation 1920), Chapters I, XXIV and XXV', 'OpenStax Contemporary Mathematics, 13.2–13.4'] },
      ...RD(src('H. Poincaré, The Value of Science (1905; in The Foundations of Science, 1913), Part I, Chapter V, "Analysis and Physics"', 'H・ポアンカレ『科学の価値』（1905年。『科学の基礎』1913年に所収）第1部第5章「解析と物理学」（英語）', GB(39713), 29,
        'Find "Mathematics has a triple aim" and the "delicate harmony of numbers and forms". Then find one example Poincaré gives of physics giving mathematics a new problem. Does his view answer Wigner’s puzzle, or only describe it?',
        '「数学には3つの目的がある」と「数と形の繊細な調和」を見つける。次に、物理が数学に新しい問題をあたえた例を1つ見つける。かれの考えはウィグナーのなぞに答えているか、それとも説明しているだけか。'),
        src('A. Einstein, Relativity: The Special and General Theory (1916; English translation 1920), Chapter I, "Physical Meaning of Geometrical Propositions"', 'A・アインシュタイン『相対性理論 特殊と一般』（1916年、英訳1920年）第1章「幾何学の命題の物理的な意味」（英語）', GB(30155), 7,
          'Einstein asks in what sense a theorem of geometry is "true". What does he say we must add to geometry before it says anything about real objects?',
          'アインシュタインは、幾何学の定理がどんな意味で「正しい」のかを問う。幾何学が本物の物について何かを言うには、何を足さなければならないと言うか。'),
        src('A. Einstein, Relativity: The Special and General Theory, Chapters XXIV–XXV, "Euclidean and Non-Euclidean Continuum" and "Gaussian Co-ordinates"', 'A・アインシュタイン『相対性理論 特殊と一般』第24〜25章「ユークリッド的・非ユークリッド的な連続体」「ガウス座標」（英語）', GB(30155), 17,
          'Follow the marble table and the heated rods. Why do the squares stop fitting, and why does Einstein then need the older mathematics of Gauss and Riemann?',
          '大理石の机と温めた棒をたどる。正方形が合わなくなるのはなぜか。そこでアインシュタインに、ガウスとリーマンの前からある数学が必要になるのはなぜか。'),
        tb('cm', '13.4', 'Math and Music', '13-4-math-and-music', 18,
          'Why does each octave double the frequency? Find the frequency two octaves above 220 Hz.',
          'オクターブごとに周波数が2倍になるのはなぜか。220ヘルツの2オクターブ上の周波数を求める。'),
        tb('cm', '13.3', 'Math and Medicine', '13-3-math-and-medicine', 21,
          'Work one dosage example. Which idea from this course (ratios, doubling or expected value) does it use?',
          '薬の量の例を1つ解く。この科目のどの考え（比・倍々・期待値）を使っているか。'),
        tb('cm', '13.2', 'Math and the Environment', '13-2-math-and-the-environment', 21,
          'Work one example and connect it to a lecture of this course: which lecture’s idea does it use?',
          '例を1つ解き、この科目の講と結びつける：どの講の考えを使っているか。')),
      px: [['State Wigner’s puzzle in one sentence.', 'Mathematics invented for its own sake keeps turning out to describe nature with great accuracy, and nobody fully knows why.', 'Unreasonable effectiveness.'],
        ['Compute the GPS drift per day from 38 microseconds and 300 meters per microsecond.', '38 × 300 = 11,400 meters, about 11 km.', 'Time × speed of light.'],
        ['Give two examples of "useless" mathematics that became useful, with the use.', 'Number theory → online encryption; curved geometry → general relativity and GPS; imaginary numbers → electrical engineering; graph theory → route-finding.', 'Any two.'],
        ['A medicine has a half-life of 6 hours. Starting from 200 mg, how much remains after 18 hours?', '200 → 100 → 50 → 25 mg: three halvings.', 'Halving is doubling backwards.'],
        ['The note A is 440 Hz. What is the frequency of the A one octave lower?', '220 Hz: one octave halves the frequency.', 'Ratio 2.'],
        ['Write one situation in which you will use an idea from this course next month.', 'For example: estimating a trip’s total cost before booking, or computing the expected value of a phone insurance plan.', 'Specific and soon.']],
      pxj: [['ウィグナーのなぞを1文で言う。', 'それ自体のために作られた数学が、自然をとても正確に表すことがくり返し分かる。なぜかはだれにも完全には分からない。', '不合理なほどの有効性。'],
        ['38マイクロ秒と1マイクロ秒あたり300メートルから、GPS の1日のずれを計算する。', '38×300＝11,400メートル、約11キロ。', '時間×光の速さ。'],
        ['「役に立たない」数学が役立つようになった例を2つ、使い道とともにあげる。', '整数論→ネットの暗号。曲がった幾何学→一般相対性理論と GPS。虚数→電気工学。グラフ理論→道順さがし。', 'どれでも2つ。'],
        ['ある薬の半減期は6時間。200mg から始めて、18時間後にいくら残る？', '200→100→50→25mg。3回半分になる。', '半分は、倍々の逆。'],
        ['ラの音は440ヘルツ。1オクターブ下のラの周波数は？', '220ヘルツ。1オクターブで周波数は半分。', '比は2。'],
        ['来月この科目の考えを使う場面を1つ書く。', 'たとえば：予約する前に旅行の費用の合計を見積もる。スマホの保険の期待値を計算する。', '具体的で、すぐ。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).filter(([, v]) => v[k]).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
  TW_EDG(ID, ED, [null, 'Use exponential growth and logarithmic scales to judge real data, from doubling to earthquake magnitudes and first digits', 'Calculate probabilities and expected values, and judge whether a pattern could be chance', null],
    [null, '指数関数的な伸びと対数のものさしを使い、倍々の伸びから地震の大きさ、最初の数字まで、本物のデータを判断できる', '確率と期待値を計算し、あるパターンが偶然でありうるかを判断できる', null]);
})();

// 2026-12-17 中身を問う問いに書きかえた問い（前の版で入れた）を、この版の「なぜ」・ちがう答えの書きかえのあとにもどす（この版の書きかえは前の問い向けだった）
TW_EDR('las110', '2027-04', {
  "lsb6": {
    3: ["Why were the first pages of old books of logarithm tables the most worn?","More real numbers start with 1 than with 8 or 9",["Printers put the most useful tables at the end","Students always started reading from page one and rarely got any further","The first pages were printed on cheaper paper"],"Benford’s law: in many real data sets about 30% of numbers start with 1, so people looked up those pages most."]
  },
  "lsb7": {
    3: ["Even a great mathematician doubted the three-door answer until he saw a simulation. What does this show?","Probability can fool experts, and many trials can settle it",["Simulations are always more exact than mathematical proofs","The three-door answer is still an open question that experts argue about today","Only famous mathematicians can judge probability problems"],"Intuition about chance often fails, even for experts; running many trials shows that switching wins about two times in three."]
  }
}, {
  "lsb6": {
    3: ["古い対数表の本で、最初のページがいちばんよごれていたのはなぜ？","1で始まる数のほうが、8や9で始まる数より多いから",["印刷する人が、よく使う表を最後にまとめたから","学生がいつも1ページ目から読みはじめ、あまり先まで進まなかったから","最初のページだけ、安い紙で刷られていたから"],"ベンフォードの法則：実際の数の多くは1で始まる（約30%）ので、そのページがいちばん引かれた。"]
  },
  "lsb7": {
    3: ["すぐれた数学者でも、シミュレーションを見るまで3つの扉の答えに納得しなかった。ここから言えることは？","確率は専門家でもまちがえやすく、何度もためすとはっきりする",["シミュレーションは、いつも数学の証明より正しい","3つの扉の答えは、今もまだ専門家のあいだで決まっていない問題だ","確率の問題は、有名な数学者にしか判断できない"],"確率の直感は専門家でもはずれる。何度もためすと、変えたほうが3回に2回勝つとわかる。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('las110', '2027-04', {
  "lsb1": { q: {
    0: "Looking up the exact answer online and then rounding it to the nearest hundred or thousand",
    1: "Fermi checked every single number against official records before he gave his answer",
    2: "It is too small, so the real number of noodle bowls must be much higher than anyone thought",
    3: "He measured the size of the crater the next day with a long tape and a team of helpers",
    4: "Remembering exact statistics from books and repeating them without any changes"
  }, x: {
    0: "Counting every grain of sand one by one until the whole sphere had been filled with them",
    1: "Umbrellas are too cheap and too common to estimate in any useful way at all",
    2: "Trust the bigger number, since estimates of shops almost always come out far too small"
  } },
  "lsb2": { q: {
    1: "Giants would need to eat far too much food every day to stay alive for long",
    2: "Real bridges have no weight that matters, so only the shape needs to be copied exactly",
    3: "The Italian scientist Galileo Galilei"
  }, x: {
    0: "Thicker bones are lighter than thin ones, so a large animal can run and jump faster when its bones are made wide",
    1: "About twice as much batter, because the new pan is exactly twice as wide as the old one in every direction"
  } },
  "lsb3": { q: {
    1: "Guess and check each total until one of the numbers looks right"
  } },
  "lsb4": { q: {
    3: "It always grows slowly at first and then stops, so we never see the large numbers coming"
  }, x: {
    0: "Growth in nature is always linear, so even elephants only add the same small number of young in each new century"
  } },
  "lsb5": { q: {
    4: "Bright stars are always closer to Earth than dim ones, so we see them as larger and stronger"
  }, x: {
    0: "The law applies only to earthquakes and sound, so it has nothing to say about human feelings at all"
  } },
  "lsb6": { q: {
    1: "People simply prefer the number one, so they choose prices and amounts that start with it",
    2: "Benford's law is wrong for money, so the pattern tells us nothing about the books"
  } },
  "lsb7": { q: {
    1: "He opens doors completely at random, so the car is equally likely to be behind either of the two closed doors"
  }, x: {
    0: "Laplace counted the throws twice by mistake, so his answer of three quarters was the one that was really wrong"
  } },
  "lsb8": { q: {
    0: "Count how many people played the game and divide the prize by that number",
    2: "Rare events never happen to careful people, so insurance is only for others"
  }, x: {
    0: "A casino prefers many small bets from many different players instead of a few very large bets from one player",
    1: "The expected cost is 450,000 won each year, so the insurance is a very good deal for almost everyone who buys it"
  } },
  "lsb9": { q: {
    0: "The app had only one song by each artist in its whole library, so repeats were impossible",
    1: "No bombs hit London at all in any of the squares that were studied by the researchers",
    4: "Which shoes he wore and what he ate before the game"
  }, x: {
    0: "Believing that the crowd always wins in the end, so people should bet on the most popular numbers",
    1: "The next toss must break the run, so the coin will soon show the other side many times in a row"
  } },
  "lsb10": { q: {
    0: "A strong opinion from a well-known expert that almost all other people in the field already accept as true",
    1: "It gives zero when n is forty, so the rule stops",
    2: "It must be false, because no rule can hold for a thousand examples in a row",
    3: "A graph of a squared against b squared, drawn carefully on paper with a ruler and pencil",
    4: "Old ideas are always correct, because they were made by the first great thinkers"
  }, x: {
    0: "It needs a computer to run every case, which is faster than checking by hand",
    1: "False, because 16 is an even number and not an odd one, so the pattern clearly breaks at the fourth step of the list"
  } },
  "lsb11": { q: {
    0: "Any odd number that is larger than one, such as 9, 15 or 21",
    3: "Running a computer simulation that lists primes until it finds the largest one"
  }, x: {
    0: "Every whole number is a multiple of some prime, so primes are the largest numbers of all",
    1: "Yes, because 30,031 is not a prime number, so Euclid's whole argument falls apart at exactly this step of the proof"
  } },
  "lsb12": { q: {
    1: "The bridges were closed on Sundays, so no one could walk the full route"
  }, x: {
    0: "Because there are two islands in the river, and each route has to start on one of them",
    1: "Yes, starting anywhere you like, because every place is connected to the others"
  } },
  "lsb13": { q: {
    0: "A new building is added next to the hotel for the guest",
    1: "It cannot fit them, because a full hotel has no empty rooms at all",
    2: "Infinity does not exist in mathematics at all, so no infinite set can ever be bigger than another one",
    4: "Hilbert's hotel can be completely full with no room left over"
  }, x: {
    0: "The days of a week, which can be paired one to one with the months of the year",
    1: "Five guests must share room 1, and the others stay exactly where they are"
  } },
  "lsb14": { q: {
    0: "Math is useless for science until an experiment shows which rule is right",
    1: "They stop at night when the satellites move into the shadow of the Earth for a while, and then start again later",
    3: "Benford's law and the rule about first digits in data",
    4: "The decibel scale for measuring how loud sound is"
  }, x: {
    0: "Beauty in mathematics is an illusion, so physicists should only use tools that come from experiments",
    1: "That every surface is perfectly flat, whatever kind of rods are used to measure it and however warm the marble table becomes in the middle"
  } }
}, {
  "lsb1": { q: {
    3: "あとで爆弾を作った技術者に、どれだけの力があったかを直接きいた",
    4: "計算をとても速くして、数字をいくつもすぐに出すこと"
  }, x: {
    0: "砂を1粒ずつ数えて、ぜんぶの数を正確に足していく方法",
    2: "大きいほうの数を信じる。見積もりはいつも小さく出すぎるものだから"
  } },
  "lsb2": { q: {
    1: "巨人は食べる量が多すぎて、毎日の食べ物が足りなくなってしまうから",
    4: "血がとても冷たく、体があたたまらないから"
  }, x: {
    0: "太い骨のほうが細い骨より軽いので、大きな動物はそのほうが速く動けるから",
    1: "約2倍。型のはばが2倍になるので、生地も同じだけ"
  } },
  "lsb3": { q: {
    1: "電卓を使って、1から順番に一つずつ全部足していく"
  } },
  "lsb4": { q: {
    3: "いつもゆっくり増えてから止まるので、大きくなるとは思わないから"
  }, x: {
    0: "自然の伸びはいつも直線的なので、ゾウでさえ毎世紀同じ数ずつしかふえていかない"
  } },
  "lsb5": { q: {
    1: "約2倍から3倍",
    4: "明るい星はいつも地球に近いところにあるので、暗い星よりもずっと大きく強く見えるということ"
  }, x: {
    0: "この法則は地震と音の大きさにしか当てはまらないので、人の感じ方とはまったく関係がない",
    1: "マグニチュードは国ごとにちがうので、2つの地震はくらべられない"
  } },
  "lsb6": { q: {
    1: "自然の中には9という数がもともととても少なく、人は1という数をとくに好んで書類や値段に使うから"
  }, x: {
    0: "政府が毎年まとめて出している、公式の統計の数字の表"
  } },
  "lsb7": { q: {
    1: "選んだあとに車がこっそり別の扉のうしろへ動くので、残りの扉のほうが当たりやすくなるから"
  }, x: {
    0: "コインが立つ場合を数えるのを忘れていたので、本当の答えは3分の2よりもずっと小さくなる"
  } },
  "lsb8": { q: {
    2: "保険会社は利益を出さないので、払ったお金がいつも返ってくるから",
    3: "約45分の1ほどの当たる確率"
  }, x: {
    0: "公平なコインを何度も投げつづけると、そのうちほぼ半分が表になるということ",
    1: "保険には期待値の考えは使えないので、何も言えない。そのときの気持ちで決めるしかない"
  } },
  "lsb9": { q: {
    0: "アプリに入っている曲が、それぞれの歌手ごとに1つしかなかったから",
    1: "当たったのは1マスだけで、ほかはまったく当たっていなかった",
    3: "はじめて本当にランダムにして、かたまりがもっと出るようにした",
    4: "選手の背の高さと、その日にはいていたくつの色"
  }, x: {
    0: "人びとはいつも勝つと思いこみ、どの数にも同じだけたくさん賭けてしまうこと",
    1: "次は必ずつづきが切れるので、そのあとは反対の面が何回もつづいて出てくるはずだ"
  } },
  "lsb10": { q: {
    0: "その分野でいちばん有名な専門家が、自信をもって強く言いきっている意見のことをいう",
    1: "答えがちょうど0になって、そこで計算が止まる",
    2: "1,000もの例で成り立ったので、もう定理として正式に認められる",
    3: "三角形をぴったり囲む円と、その円の中心から三つの角へまっすぐ引いた線",
    4: "古い考えはいつも正しく、昔の学者がまちがえることはないから"
  }, x: {
    0: "偶数にしか使えないが、そのぶん一つずつ確かめていくよりもずっと速く終わる",
    1: "16は偶数なので、そこで決まりがくずれていて、まちがいだとわかる"
  } },
  "lsb11": { q: {
    0: "2で割り切れない奇数のことすべて",
    2: "素数はほんの少ししかないので、全部を一つずつ調べるのに時間がかかるから"
  }, x: {
    0: "どの数も、かならずある大きな素数の倍数になっているということ",
    1: "こわす。N はいつも素数になるはずなのに、ここでは素数ではないので、証明がなりたたない"
  } },
  "lsb12": { q: {
    1: "島と陸の数が多すぎて、一日のうちに全部の橋を歩ききることができなかったから",
    2: "古い詩を、ほかの国の言葉に正しく美しく訳すこと",
    3: "奇数は縁起が悪いので、町の人がきらったから"
  }, x: {
    0: "川に島が2つあるので、それぞれの島から1つずつ道を始めなければならないと決まっているから",
    1: "歩けない。場所が5つあり、5は奇数なので、どうしても一筆がきにならない"
  } },
  "lsb13": { q: {
    1: "客が交代で眠ることにして、一つの部屋を二人で半分ずつ分け合う",
    2: "無限は数学にはもともと存在しないので、その大きさをくらべることもできない"
  }, x: {
    0: "1週間の7つの曜日と、1年の12の月",
    1: "新しい5人はみんなで1号室を使い、ほかの客はそのままの部屋にいる"
  } },
  "lsb14": { q: {
    0: "数学は科学には役立たず、いつも実験のほうが先に正しい答えを出してしまう",
    1: "衛星が地球のかげに入ると、夜のあいだだけ時計がしばらく止まってしまうから"
  }, x: {
    0: "数学の美しさはただの錯覚で、物理の研究の役にはまったく立たないという考え",
    1: "どの面もいつも平らで、温めても棒の長さはまったく変わらないということ。だから幾何学は物の世界とは関係がない"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('las110', '2027-04', {
  "lsb1": {"now":["Before a meeting, you estimate how many customers a new café might get.","Fermi estimates break big unknowns into rough, simple steps. Quick estimates still guide decisions before data arrives."],"nowj":["会議の前に、新しいカフェにどれくらい客が来るかを見積もる。","フェルミ推定は、大きな未知を大まかで簡単な段階に分ける。すばやい見積もりは今も、データが来る前の判断を導く。"]},
  "lsb2": {"now":["Ants carry many times their weight, but a giant robot would collapse under itself.","The square-cube law limits how big living things and machines can get. Size still changes what is possible."],"nowj":["アリは体重の何倍も運べるが、巨大ロボットは自分の重さでつぶれる。","二乗三乗の法則は、生き物や機械の大きさに限界をつける。大きさは今も、何ができるかを変える。"]},
  "lsb3": {"now":["A cashier quickly adds prices by pairing numbers that make round totals.","Gauss saw pairs summing to 101 instead of adding one by one. Spotting structure still makes calculations easy."],"nowj":["レジ係が、きりのよい合計になる数を組にしてすばやく足す。","ガウスは、1つずつ足すかわりに101になる組を見つけた。構造を見ぬくことは今も、計算を簡単にする。"]},
  "lsb4": {"now":["A video goes viral, with views doubling every hour.","Doubling grows so fast that 42 paper folds would reach the Moon. Exponential growth still surprises us in viruses, debts and trends."],"nowj":["動画がバズり、再生数が1時間ごとに倍になる。","倍々の増え方はとても速く、紙を42回折ると月に届く。指数の増加は今も、ウイルス、借金、流行で人をおどろかせる。"]},
  "lsb5": {"now":["News reports an earthquake of magnitude 6 versus 7.","Log scales compress huge ranges, so each step is many times bigger. Earthquake and sound scales still use them."],"nowj":["ニュースが、マグニチュード6と7の地震を伝える。","対数のものさしは大きな幅をちぢめ、1段ごとに何倍も大きくなる。地震や音のものさしは今も、これを使う。"]},
  "lsb6": {"now":["Auditors check company accounts for numbers that look too evenly spread.","Benford's law says first digits are more often 1 than 9. It is still used to spot fake data."],"nowj":["監査人が、会社の帳簿に数字が均等すぎないかを調べる。","ベンフォードの法則は、最初の数字は9より1が多いと言う。今も、にせのデータを見つけるのに使われる。"]},
  "lsb7": {"now":["A game offers you the chance to switch your choice after revealing a losing option.","In the Monty Hall problem, switching doubles your chance of winning. Updating with new information still beats sticking with a guess."],"nowj":["ゲームで、はずれの選択肢を見せたあと、選びなおすチャンスが出される。","モンティ・ホール問題では、変えると当たる確率が2倍になる。新しい情報で考えなおすことは今も、最初の勘に固執するより勝る。"]},
  "lsb8": {"now":["You compare buying a lottery ticket with saving the same money.","Expected value shows lotteries return less than you pay on average. It still helps compare insurance, games and investments."],"nowj":["宝くじを買うことと、同じお金を貯めることをくらべる。","期待値は、宝くじが平均では払った額より少なく返すと示す。今も、保険、ゲーム、投資をくらべる助けになる。"]},
  "lsb9": {"now":["Your playlist plays two songs by the same artist in a row and you think shuffle is broken.","True randomness creates clumps, so Spotify made shuffle less random. We still expect randomness to look evenly spread."],"nowj":["プレイリストで同じ歌手の曲が2つ続き、シャッフルがこわれたと思う。","本当のランダムはむらを作るので、スポティファイはシャッフルをランダムでなくした。人は今も、ランダムが均等に見えると思いこむ。"]},
  "lsb10": {"now":["A pattern holds for many cases, and someone claims it is always true.","A pattern true 39 times can fail at the 40th; proofs cover every case. Math still demands proof, not just examples."],"nowj":["あるパターンが多くの場合に成り立ち、だれかがいつも正しいと言う。","39回正しいパターンが40回目でくずれることがあり、証明はすべての場合をおおう。数学は今も、例でなく証明を求める。"]},
  "lsb11": {"now":["Your online banking is protected by encryption based on huge prime numbers.","Euclid proved primes never end. Primes still secure the internet."],"nowj":["ネットバンキングは、巨大な素数を使った暗号で守られている。","ユークリッドは素数が終わらないと証明した。素数は今も、インターネットを守る。"]},
  "lsb12": {"now":["A delivery app plans the shortest route through many stops.","Euler's bridges problem started graph theory. Networks of roads, flights and friends are still studied with graphs."],"nowj":["配達アプリが、多くの立ち寄り先を通る最短ルートを計画する。","オイラーの橋の問題がグラフ理論を始めた。道路、飛行機、友だちのネットワークは今も、グラフで調べられる。"]},
  "lsb13": {"now":["A streaming service says it has \"unlimited\" content.","Hilbert's hotel shows infinity behaves strangely, as a full hotel can take more guests. Infinity still defies everyday intuition."],"nowj":["配信サービスが「無制限」のコンテンツがあると言う。","ヒルベルトのホテルは、満室でも客を入れられるように無限が奇妙にふるまうと示す。無限は今も、日常の直感をくつがえす。"]},
  "lsb14": {"now":["Engineers use equations to predict how a bridge will hold up before building it.","Wigner wondered why math describes nature so well. It still lets us predict the world before we test it."],"nowj":["技術者が、橋を作る前に方程式でどれだけもつかを予測する。","ウィグナーは、なぜ数学が自然をこれほどよく表すのかと不思議がった。数学は今も、試す前に世界を予測させてくれる。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('las110', '2027-04', {
  "lsb1": {"0":["A friend asks how many piano tuners work in Seoul, and nobody can look it up. What would a Fermi estimate do?","Breaking a question you cannot look up into smaller parts you can guess",["Looking up the exact answer online and then rounding it to the nearest hundred or thousand","Guessing one number with no reasons","Measuring everything with instruments"],"A Fermi estimate replaces one question you cannot look up with several smaller ones you can guess, then combines them."],"4":["A student wants to estimate how many cups of coffee a city drinks each day. According to the lecture, what is the real skill they need?","Choosing good parts and saying your assumptions out loud",["Doing the arithmetic very fast","Remembering exact statistics from books and repeating them without any changes","Using a calculator for every step"],"Saying each assumption aloud lets you and others check every part; fast arithmetic cannot fix a bad part."]},
  "lsb2": {"4":["A mother and her baby go out into the same cold wind. Why does the baby lose heat faster?","They have more skin per kilogram of body",["Their blood is colder","They breathe more slowly","Their clothes are thinner by law"],"A small body has more skin, an area, for each kilogram, a volume, so heat escapes faster."]},
  "lsb3": {"1":["A teacher tells a class to add the numbers from 1 to 100, and Gauss finishes in seconds. What was his key idea?","Pair the numbers from both ends so every pair has the same sum",["Add the numbers one by one very fast","Use a calculator","Guess and check each total until one of the numbers looks right"],"Pairing the two ends turns a hundred additions into one multiplication: the structure removes the work."]}
}, {
  "lsb1": {"0":["ソウルでピアノ調律師が何人働いているか友だちに聞かれたが、だれも調べられない。フェルミ推定ならどうする？","調べられない問いを、見当のつく小さな部分に分けること",["ネットで正確な答えを調べること","理由なしに数を1つ当てずっぽうで言うこと","すべてを機械で測ること"],"フェルミ推定は、調べられない1つの問いを、見当をつけられる小さな問いいくつかに置きかえ、それを組み合わせる。"],"4":["ある学生が、ある町で1日に飲まれるコーヒーの杯数を見積もりたい。講によると、必要な本当の技は何？","よい部分に分け、自分の仮定を口に出して言うこと",["計算をとても速くして、数字をいくつもすぐに出すこと","正確な統計を覚えていること","どの段階でも電卓を使うこと"],"前提を声に出すと、自分もほかの人も1つ1つの部分を確かめられる。計算が速くても、まちがった部分は直らない。"]},
  "lsb2": {"4":["母親と赤ちゃんが同じ冷たい風の中に出る。赤ちゃんのほうが早く体温をうしなうのはなぜ？","体重1キロあたりの皮ふが多いから",["血がとても冷たく、体があたたまらないから","息がゆっくりだから","法律で服がうすいから"],"小さな体は1キロあたりの皮ふ（面積）が多いので、熱が早くにげる。"]},
  "lsb3": {"1":["先生がクラスに1から100までを足させ、ガウスは数秒で終える。かぎになった考えは？","両はしから数を組にすると、どの組も同じ合計になる",["1つずつとても速く足す","電卓を使って、1から順番に一つずつ全部足していく","当てずっぽうで確かめる"],"両はしを組にすると、100回の足し算が1回のかけ算になる。構造が手間を消す。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('las110', '2027-04', {"lsb6":{"0":["In real accounts, about 30 percent of numbers start with 1. In one employee's expense claims, each first digit from 1 to 9 appears about equally often. What might this suggest?","The numbers may be invented, since people who make up numbers spread digits evenly.",["The employee is very honest.","Real accounts always start evenly with each digit from 1 to 9, so nothing here is wrong at all.","The calculator is broken."],"Benford's law says real-world numbers start with 1 far more often than 11 percent; auditors use this to spot invented figures."]}}, {"lsb6":{"0":["本物の帳簿では、数の約30%が1で始まる。ある社員の経費の申請では、1から9までの最初の数字が、ほぼ同じ回数ずつ出てくる。これは何を示すかもしれない？","数を作った人は数字を均等に散らしがちなので、作り話の数かもしれない。",["その社員はとても正直だ。","本物の帳簿はいつも1から9まで均等に始まるので、ここには何もおかしいところはない。","電卓がこわれている。"],"ベンフォードの法則では、本物の数は11%よりずっと多く1で始まる。監査する人は、作られた数を見つけるのにこれを使う。"]}});
