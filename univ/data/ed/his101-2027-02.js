/* HIS 101 ビッグヒストリー入門 2027年2月版（2026-12-12、授業の物差し「全科目を95%に」。形は phi101-2027-02.js と同じ）。
   1月版（his101-2027-01.js）に足すもの（学習目標・合格線・本文は同じ）：
   ・講の課題：📜 原典（Eddington『星と原子』・Hutton『地球の理論』・Darwin『種の起源』『人間の由来』・Priestley・Cuvier・Osborn・
     Göbekli Tepe の発掘者の報告（Antiquity 2012）・『ギルガメシュ』・『ハンムラビ法典』・直指の世界記録遺産の登録書とフランス国立図書館・Bacon・
     Boccaccio『デカメロン』・労働者規制法（1351）・Columbus の航海日誌・Engels・Arrhenius・ブルントラント報告（1987）・IPCC 第6次統合報告書（2023））と
     📘 教科書（OpenStax の World History 1・2、Astronomy 2e、Biology 2e、Introduction to Anthropology。どれも CC BY。節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて題を確かめた。分は語数からの見積もり（教科書は約150語/分、古い原典は約120語/分、新しい報告は約130〜140語/分、章末の問いは15分）。原典と教科書は英語。
   ・期末だけの初見の問いを各講にもう1つ（lhi1・lhi14 は2つ）＝ 1月版とあわせて30。期末は30問。
   考える問いは1月版ですでに100%なので、問いの書きかえ（TW_EDR）はしない。 */
(() => {
  const ID = 'his101', ED = '2027-02', PM = 10;
  const BK = {
    wh1: ['World History, Volume 1', '『World History, Volume 1』', 'world-history-volume-1'],
    wh2: ['World History, Volume 2', '『World History, Volume 2』', 'world-history-volume-2'],
    ast: ['Astronomy 2e', '『Astronomy 2e』', 'astronomy-2e'],
    bio: ['Biology 2e', '『Biology 2e』', 'biology-2e'],
    ant: ['Introduction to Anthropology', '『Introduction to Anthropology』', 'introduction-anthropology']
  };
  const OS = b => 'https://openstax.org/books/' + BK[b][2] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax${BK[b][1]} ${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = {
    'review-questions': ['Review Questions', 'Review Questions'],
    'critical-thinking-questions': ['Critical Thinking Questions', 'Critical Thinking Questions'],
    'check-your-understanding-questions': ['Check Your Understanding Questions', 'Check Your Understanding Questions'],
    'application-and-reflection-questions': ['Application and Reflection Questions', 'Application and Reflection Questions']
  };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const qp = (b, ch, kind, m) => [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind][0]}`, OS(b) + ch + '-' + kind, m, RQ[0], 'tb'],
    [`OpenStax${BK[b][1]} 第${ch}章の ${QN[kind][1]}（英語）`, OS(b) + ch + '-' + kind, m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const DAR = ['Charles Darwin, On the Origin of Species (1859)', 'チャールズ・ダーウィン『種の起源』（1859）'];
  const D = {
    lhi1: {
      ...RD(src('Arthur Stanley Eddington, Stars and Atoms (1927), Lecture III, the sections "The Contraction Hypothesis" and "Subatomic Energy"', 'アーサー・エディントン『星と原子』（1927）第3講の「収縮説」と「原子の中のエネルギー」の節（英語）', GB(73362), 26,
        'Why could shrinking under gravity not explain how long the Sun has shone? Which two possible sources of energy does Eddington leave open, and which one turned out to be right?', '重力でちぢむことでは、太陽が光ってきた長さを説明できないのはなぜか。エディントンは2つのエネルギー源の可能性を残すが、それは何で、どちらが正しかったか。'),
        tb('ast', '29.3', 'The Beginning of the Universe', '29-3-the-beginning-of-the-universe', 19, 'Which elements were made in the first few minutes after the Big Bang, and why were heavier elements not made then?', 'ビッグバンのあとの数分でできた元素はどれか。重い元素がそのときできなかったのはなぜか。'),
        tb('ast', '23.2', 'Evolution of Massive Stars: An Explosive Finish', '23-2-evolution-of-massive-stars-an-explosive-finish', 25, 'Trace how a massive star builds heavier elements in layers, and explain why the chain stops at iron.', '重い星が層になって重い元素をつくっていく流れをたどり、その流れが鉄で止まるわけを説明する。'),
        tb('ast', '30.1', 'The Cosmic Context for Life', '30-1-the-cosmic-context-for-life', 10, 'What does it mean to say we are "star stuff"? Name three elements in your body and where each was made.', '「わたしたちは星のかけら」とはどういう意味か。からだの中の元素を3つあげ、それぞれがどこでつくられたかを書く。'),
        qp('ast', 23, 'review-questions', 15), qp('ast', 29, 'review-questions', 15)),
      px: [['Hydrogen in your body is almost as old as the universe, but carbon is younger. Explain why.', 'Hydrogen was made in the first minutes after the Big Bang; carbon was made later, inside stars that formed hundreds of millions of years afterward.', 'Different elements were made at different times and in different places.'],
        ['Why could the very first stars not have rocky planets like the Earth?', 'They formed from almost pure hydrogen and helium; there were not yet enough heavier elements such as silicon, iron and oxygen to build rocks.', 'Rocky planets need elements made by earlier generations of stars.'],
        ['Astronomers call the Sun a later-generation star. What does that tell us about the cloud it formed from?', 'The cloud already contained heavier elements made by earlier stars that had lived and died before the Sun formed.', 'The Sun\'s heavy elements are a record of stars that came before it.'],
        ['Eddington wrote in 1927, before the exact reactions inside stars were known. Which part of his reasoning still holds, and what did later science add?', 'His argument that gravity alone cannot power the Sun for billions of years still holds; later work (Hans Bethe, 1939) worked out the fusion reactions that turn hydrogen into helium.', 'Good reasoning can point to the right answer before all the details are known.'],
        ['How do astronomers know which elements are in a star they can never visit?', 'They spread its light into a spectrum; each element absorbs or gives off light at its own set of colors, like a fingerprint.', 'Spectra let us read the make-up of objects from far away.'],
        ['Explain "we are made of star dust" to a ten-year-old in two or three sentences.', 'For example: "Long ago, big stars cooked small atoms into bigger ones, like carbon and oxygen. When they exploded, those atoms flew into space, and later some of them became the Earth and you."', 'Explaining simply checks the whole chain: Big Bang, stars, explosions, Sun and Earth, us.']],
      pxj: [['からだの水素は宇宙とほとんど同じくらい古いが、炭素はもっと新しい。なぜか説明する。', '水素はビッグバンのあとの数分でできた。炭素はもっとあとに、数億年たってから生まれた星の中でつくられた。', '元素ごとに、できた時と場所がちがう。'],
        ['いちばん初めの星たちが、地球のような岩の惑星を持てなかったのはなぜか。', 'ほとんど水素とヘリウムだけからできたから。岩をつくるケイ素・鉄・酸素のような重い元素が、まだ十分になかった。', '岩の惑星には、前の世代の星がつくった元素が要る。'],
        ['天文学者は、太陽をあとの世代の星と呼ぶ。太陽が生まれた雲について、何がわかるか。', 'その雲には、太陽より前に生きて死んだ星たちがつくった重い元素が、すでにふくまれていた。', '太陽の重い元素は、前にあった星たちの記録。'],
        ['エディントンは、星の中の正確な反応がわかる前の1927年に書いた。彼の考えのどこが今も正しく、あとの科学は何を足したか。', '重力だけでは太陽を何十億年も光らせられない、という議論は今も正しい。あとでハンス・ベーテ（1939）が、水素をヘリウムに変える核融合の反応を明らかにした。', 'よい推論は、細かいことがわかる前に、正しい答えを指せることがある。'],
        ['行くことのできない星にどんな元素があるか、天文学者はどうやって知るのか。', '星の光をスペクトルに分ける。元素はそれぞれ決まった色の光を吸ったり出したりするので、指紋のように見分けられる。', 'スペクトルを使うと、遠くのもののなかみを読める。'],
        ['「わたしたちは星くずでできている」を、10才の子に2〜3文で説明する。', 'たとえば「むかし、大きな星が小さな原子を料理して、炭素や酸素のような大きな原子にした。星が爆発すると、その原子が宇宙に飛び出して、そのあと一部が地球やあなたになった」。', 'かんたんに説明すると、ビッグバン → 星 → 爆発 → 太陽と地球 → わたしたち、の流れ全体がわかっているかためせる。']],
      x: [['A science magazine claims, "The iron in your blood was made in the Big Bang." Which correction is best?', 'Only the lightest elements came from the Big Bang; iron was made inside massive stars and spread by their explosions.', ['The claim is right; all elements came from the Big Bang.', 'Iron was made inside the Earth\'s core.', 'Iron was made by living things over time.'], 'The Big Bang made mostly hydrogen and helium. Iron is the last element a massive star builds before it explodes.'],
        ['Astronomers find a very old star with almost no carbon or iron in it. What is the best explanation?', 'It formed early, before many earlier stars had died and spread heavy elements into space.', ['It burned up all its iron.', 'It is too far away for its iron to be seen.', 'It formed after the Earth, from leftover gas.'], 'Each generation of stars adds heavy elements to the gas that later stars form from, so the oldest stars have the fewest.']],
      xj: [['科学の雑誌が「血の中の鉄はビッグバンでつくられた」と書いている。いちばんよい直し方は？', 'ビッグバンからできたのはいちばん軽い元素だけ。鉄は重い星の中でつくられ、その爆発でまき散らされた。', ['正しい。すべての元素はビッグバンからできた。', '鉄は地球の中心でつくられた。', '鉄は生きものが長い時間をかけてつくった。'], 'ビッグバンがつくったのは、おもに水素とヘリウム。鉄は、重い星が爆発する前に最後につくる元素。'],
        ['天文学者が、炭素や鉄をほとんどふくまない、とても古い星を見つけた。いちばんよい説明は？', '多くの星が死んで重い元素を宇宙にまき散らす前の、早い時期に生まれたから。', ['鉄を全部燃やしてしまったから。', '遠すぎて鉄が見えないから。', '地球よりあとに、残りのガスから生まれたから。'], '星の世代ごとに、あとの星のもとになるガスに重い元素が足される。だから、いちばん古い星には重い元素がいちばん少ない。']]
    },
    lhi4: {
      ...RD(src('James Hutton, Theory of the Earth (1795), Volume 1, Chapter I, Section IV: "System of Decay and Renovation observed in the Earth"', 'ジェームズ・ハットン『地球の理論』（1795）第1巻 第1章 第4節「地球に見られる、こわれと作り直しのしくみ」（英語）', GB(12861), 59,
        'What evidence in rocks made Hutton think the Earth was far older than people believed? Find his famous last sentence and explain it in your own words.', '岩のどんな証拠から、ハットンは地球が人々の思うよりずっと古いと考えたか。有名な最後の文を見つけ、自分のことばで説明する。'),
        src(DAR[0] + ', Chapter IX, the section "On the lapse of Time"', DAR[1] + ' 第9章「時の経過について」の節（英語）', GB(1228), 14,
          'How does Darwin use the slow wearing-away of land to argue for an immense span of time? Why does he say our minds can hardly grasp it?', 'ダーウィンは、陸がゆっくりけずられることを使って、どのように時間がとても長いと論じるか。わたしたちの頭ではほとんどつかめない、と言うのはなぜか。'),
        tb('ast', '29.1', 'The Age of the Universe', '29-1-the-age-of-the-universe', 25, 'Describe two independent ways astronomers estimate the age of the universe. Why does it matter that they agree?', '天文学者が宇宙の年齢を見積もる、べつべつの方法を2つ書く。それらが合うことがなぜ大事なのか。'),
        tb('wh1', '1.1', 'Developing a Global Perspective', '1-1-developing-a-global-perspective', 15, 'How does looking at history on a very large scale change the questions historians ask?', 'とても大きなスケールで歴史を見ると、歴史家の問いはどう変わるか。'),
        qp('wh1', 1, 'application-and-reflection-questions', 15)),
      px: [['On the cosmic calendar, one day is about 38 million years. On what date does the extinction of the dinosaurs, 66 million years ago, fall?', '66 ÷ 38 ≈ 1.7 days before the end of the year, so about December 30.', 'Divide the time by the length of one day and count back from midnight on December 31.'],
        ['One second on the cosmic calendar is about 437 years. About how many seconds before midnight did the Black Death (about 680 years ago) happen?', 'About 680 ÷ 437 ≈ 1.5 seconds before midnight.', 'All of written history fits in the last few seconds.'],
        ['Why do very large numbers like 13.8 billion "stop making sense", and how does the calendar help?', 'We have no everyday experience of such sizes; the calendar turns them into a familiar scale so that proportions can be felt.', 'Models translate the unfamiliar into the familiar.'],
        ['Hutton wrote, "no vestige of a beginning, no prospect of an end." Was he right about the Earth? What do we know now?', 'He was right that the Earth is far older than people thought, but the Earth did have a beginning, about 4.5 billion years ago, measured by radioactive dating.', 'A good idea can be partly right; new methods refine it.'],
        ['Make a calendar of your own life so far, squeezed into one year. On which date did you start school?', 'For example, at age 20, starting school at 6 is 6/20 of the year, about mid-April.', 'The same method works for any time scale: divide, then place on the calendar.'],
        ['What can a time-scale model like the cosmic calendar hide or distort?', 'It can make early periods seem empty, hide how uncertain some dates are, and make recent events seem tiny even when they changed a lot.', 'Every model simplifies; ask what it leaves out.']],
      pxj: [['宇宙カレンダーでは、1日がおよそ3800万年。6600万年前の恐竜の絶滅は何月何日になるか。', '66 ÷ 38 ≈ 1.7日、年の終わりの前。だいたい12月30日。', '時間を1日の長さでわって、12月31日の真夜中から数えもどす。'],
        ['宇宙カレンダーの1秒はおよそ437年。黒死病（およそ680年前）は、真夜中の何秒くらい前か。', 'およそ680 ÷ 437 ≈ 1.5秒前。', '書かれた歴史はすべて、最後の数秒に入る。'],
        ['138億のような大きな数が「わからなくなる」のはなぜか。カレンダーはどう助けるか。', 'そんな大きさを、ふだん体験することがないから。カレンダーは、なじみのある大きさに直して、割合を感じられるようにする。', 'モデルは、なじみのないものをなじみのあるものに置きかえる。'],
        ['ハットンは「始まりのあとはなく、終わりの見こみもない」と書いた。地球について正しかったか。今は何がわかっているか。', '地球が人々の思うよりずっと古い、という点は正しい。でも地球には始まりがあり、放射年代測定でおよそ45億年前とわかっている。', 'よい考えが一部だけ正しいこともある。新しい方法がそれを直していく。'],
        ['これまでの自分の人生を、1年のカレンダーにちぢめる。学校に入ったのは何月何日か。', 'たとえば20才で、6才で入学なら、1年の6/20、だいたい4月の中ごろ。', '同じ方法は、どんな時間の長さにも使える。わってから、カレンダーに置く。'],
        ['宇宙カレンダーのような時間のモデルは、何をかくしたり、ゆがめたりするか。', '昔の時代がからっぽに見えたり、年代の不確かさがかくれたり、大きく変わった最近のできごとが小さく見えたりする。', 'モデルはどれも単純にしている。何がぬけているかを問う。']],
      x: [['A museum shows all 4.6 billion years of Earth\'s history on a 46-meter wall, so 1 meter equals 100 million years. How much of the wall does all of written history (about 5,000 years) take?', 'About 0.05 millimeters, thinner than a hair', ['About 5 meters', 'About 50 centimeters', 'About 5 centimeters'], '5,000 years ÷ 100,000,000 years per meter = 0.00005 m = 0.05 mm.']],
      xj: [['博物館が、地球の46億年の歴史を46メートルのかべで見せる。1メートルが1億年。書かれた歴史（およそ5000年）は、かべのどのくらいの長さになるか。', 'およそ0.05ミリ。かみの毛より細い', ['およそ5メートル', 'およそ50センチ', 'およそ5センチ'], '5000年 ÷ 1メートルあたり1億年 = 0.00005メートル = 0.05ミリ。']]
    },
    lhi5: {
      ...RD(src('Joseph Priestley, Experiments and Observations on Different Kinds of Air (2nd edition, 1775), Part I, Section II: "Of Air in which a Candle, or Brimstone, has burned out"', 'ジョセフ・プリーストリー『さまざまな種類の空気についての実験と観察』（第2版、1775）第1部 第2節「ろうそくや硫黄が燃えつきた空気について」（英語）', GB(29734), 23,
        'Describe Priestley\'s experiment with the sprig of mint. What did he conclude plants do to "injured" air, and what did he not yet know?', 'ミントの小枝を使ったプリーストリーの実験を説明する。植物が「いためられた」空気に何をすると結論したか。まだ知らなかったことは何か。'),
        tb('bio', '22.1', 'Prokaryotic Diversity', '22-1-prokaryotic-diversity', 19, 'What are stromatolites and microbial mats, and why are they evidence of very early life?', 'ストロマトライトと微生物マットとは何か。なぜとても早い時期の生命の証拠になるのか。'),
        tb('bio', '8.1', 'Overview of Photosynthesis', '8-1-overview-of-photosynthesis', 10, 'Write the overall equation of photosynthesis in words. Where does the oxygen come from?', '光合成の全体の式をことばで書く。酸素はどこから来るか。'),
        tb('ast', '30.2', 'Astrobiology', '30-2-astrobiology', 29, 'Why does the rise of oxygen about 2.4 billion years ago show that oxygen-making photosynthesis had already evolved?', 'およそ24億年前に酸素がふえたことは、なぜ酸素をつくる光合成がもう生まれていたことを示すのか。'),
        qp('bio', 22, 'critical-thinking-questions', 15)),
      px: [['Priestley found that a mouse could live in air that a mint plant had "restored". Explain this in modern words.', 'The plant\'s photosynthesis released oxygen into the closed jar, replacing the oxygen that the candle or the mouse had used up.', 'Old observations can be re-explained with new knowledge.'],
        ['Why did oxygen take hundreds of millions of years to build up in the air after cyanobacteria began making it?', 'Oxygen first reacted with iron in the seas and with rocks and gases, so it was absorbed until those "sinks" were filled.', 'A change can be hidden for a long time before it shows.'],
        ['Oxygen was a poison for many early microbes. How can the same gas be harmful and helpful?', 'Oxygen reacts strongly and damages cells not adapted to it; but living things that evolved to use it get much more energy from food.', 'Whether something helps or harms depends on who is adapted to it.'],
        ['How does the ozone layer connect to life moving onto land?', 'Ozone, made from oxygen, blocks much harmful ultraviolet light, which made the land surface safer for living things.', 'One change in the air opened new places to live.'],
        ['Stromatolites in Shark Bay are alive today. Why are living examples useful to scientists who study ancient ones?', 'They show how the layers form, so scientists can compare them with fossil layers and judge whether ancient structures were made by life.', 'The present helps explain the past.'],
        ['How does the Great Oxidation Event show that tiny organisms can change a whole planet?', 'Microbes too small to see, working over a very long time, changed the gases in the whole atmosphere, which changed which life could exist.', 'Small causes repeated for a long time can have planet-sized effects.']],
      pxj: [['プリーストリーは、ミントが「もどした」空気の中でネズミが生きられると見つけた。今のことばで説明する。', '植物の光合成が、とじたびんの中に酸素を出し、ろうそくやネズミが使った酸素をおぎなった。', '昔の観察は、新しい知識で説明しなおせる。'],
        ['シアノバクテリアが酸素をつくり始めてから、空気に酸素がたまるまで何億年もかかったのはなぜか。', '酸素はまず海の鉄や岩やガスと反応して、すいこまれていた。その「すいこみ先」がいっぱいになるまで、たまらなかった。', '変化は、表に出るまで長いあいだかくれていることがある。'],
        ['酸素は、多くの古い微生物には毒だった。同じ気体が、なぜ害にも助けにもなるのか。', '酸素は強く反応し、なれていない細胞をこわす。でも、酸素を使えるように進化した生きものは、食べ物からずっと多くのエネルギーを取り出せる。', '助けになるか害になるかは、だれがそれになれているかで決まる。'],
        ['オゾン層は、生きものが陸に上がったことと、どうつながるか。', '酸素からできるオゾンが、有害な紫外線の多くをさえぎり、陸の上が生きものにとって安全になった。', '空気の1つの変化が、新しい住む場所を開いた。'],
        ['シャーク湾のストロマトライトは今も生きている。昔のものを調べる科学者に、なぜ役に立つのか。', '層ができるようすがわかるので、化石の層とくらべ、昔の形が生きものによってできたかどうかを判断できる。', '今が、過去を説明する助けになる。'],
        ['大酸化イベントは、小さな生きものが惑星全体を変えられることをどう示すか。', '目に見えないほど小さな微生物が、とても長い時間はたらいて、大気全体の気体を変えた。それが、生きられる生命の種類を変えた。', '小さな原因も、長く続けば惑星ほど大きな結果になる。']],
      x: [['A green plant and a burning candle are sealed in a glass jar in the light. The candle goes out. Days later, a new candle burns well in the same jar. Which explanation is best?', 'The plant used light to make oxygen, replacing what the first candle used up.', ['The first candle made new air as it burned.', 'Fresh air leaked in through the glass.', 'The plant soaked up all the oxygen in the jar.'], 'This is Priestley\'s experiment: photosynthesis gives off oxygen, which a flame needs.']],
      xj: [['緑の植物と燃えているろうそくを、明るい所でガラスのびんにとじこめる。ろうそくは消えた。数日後、同じびんで新しいろうそくがよく燃えた。いちばんよい説明は？', '植物が光を使って酸素をつくり、最初のろうそくが使った分をおぎなった。', ['最初のろうそくが、燃えながら新しい空気をつくった。', 'ガラスを通って外の空気が入った。', '植物がびんの酸素を全部すいこんだ。'], 'これはプリーストリーの実験。光合成は、ほのおに要る酸素を出す。']]
    },
    lhi6: {
      ...RD(src('Georges Cuvier, Essay on the Theory of the Earth (English translation, 5th edition, 1827), from "First proofs of Revolutions on the surface of the Globe" to the end of "Proofs that these Revolutions have been sudden"', 'ジョルジュ・キュヴィエ『地球の理論についての試論』（英訳、第5版、1827）「地表の大変動の最初の証拠」から「その大変動が急だった証拠」の終わりまで（英語）', GB(62918), 17,
        'What evidence made Cuvier believe that the Earth\'s surface had suffered sudden catastrophes? Which of his examples still seem convincing?', 'キュヴィエは、どんな証拠から、地表が急な大変動を受けたと考えたか。今も説得力のある例はどれか。'),
        src(DAR[0] + ', Chapter X, the section "On Extinction"', DAR[1] + ' 第10章「絶滅について」の節（英語）', GB(1228), 13,
          'How did Darwin think species went extinct? How might the asteroid discovery of 1980 have surprised him?', 'ダーウィンは、種がどのように絶滅すると考えたか。1980年の小惑星の発見は、彼をどうおどろかせたかもしれないか。'),
        tb('ast', '8.5', 'Cosmic Influences on the Evolution of Earth', '8-5-cosmic-influences-on-the-evolution-of-earth', 17, 'Summarize the evidence for the impact 66 million years ago: the clay layer, the iridium and the crater.', '6600万年前の衝突の証拠をまとめる。粘土の層、イリジウム、クレーター。'),
        tb('bio', '47.1', 'The Biodiversity Crisis', '47-1-the-biodiversity-crisis', 34, 'What are the five mass extinctions, and why do some scientists say a sixth is happening now?', '5回の大絶滅とは何か。いま6回目が起きている、と言う科学者がいるのはなぜか。'),
        qp('bio', 47, 'critical-thinking-questions', 15)),
      px: [['Why was iridium a clue that something came from space?', 'Iridium is rare in Earth\'s crust, because most of it sank to the core, but it is more common in asteroids; a thin layer rich in it pointed to an impact.', 'An unusual amount of something rare is a clue to an unusual source.'],
        ['Many scientists doubted the Alvarez idea at first. Was that doubt reasonable? What changed their minds?', 'Yes: a bold claim needs strong evidence. Finding the Chicxulub crater of the right age and size, plus the same layer around the world, convinced most of them.', 'Healthy doubt asks for evidence, then changes when the evidence comes.'],
        ['Cuvier thought in sudden catastrophes; Darwin thought in slow change. Who was right about extinction?', 'Both, partly: most change is slow, but rare catastrophes like the impact also cause sudden mass extinctions.', 'Two views can each capture part of the truth.'],
        ['Why did small mammals survive better than large dinosaurs?', 'Small animals need less food, can hide underground, breed quickly, and can eat seeds and insects when plants die back.', 'In a crisis, being small and flexible can be an advantage.'],
        ['Explain the sentence "Without that asteroid, humans might never have appeared."', 'The extinction emptied many ways of living; mammals spread into them, and over 66 million years one line led to primates and humans.', 'History depends on chance events (it is contingent).'],
        ['Some scientists speak of a "sixth mass extinction" caused by humans. How is it like the asteroid, and how is it different?', 'Like it: many species lost quickly in geological terms. Different: the cause is human activity, such as habitat loss and climate change, and we can choose to slow it.', 'Comparing with the past helps us see the size of a present change.']],
      pxj: [['イリジウムが、何かが宇宙から来た手がかりになったのはなぜか。', 'イリジウムは、ほとんどが地球の中心にしずんだので地表には少ないが、小惑星には多い。それが多い薄い層は、衝突を指していた。', 'めずらしいものがふつうでない量あるのは、ふつうでない出どころの手がかり。'],
        ['アルバレスの考えを、初めは多くの科学者がうたがった。そのうたがいはもっともだったか。何が考えを変えたか。', 'もっともだった。大胆な主張には強い証拠が要る。年代と大きさが合うチクシュルーブ・クレーターと、世界中の同じ層が見つかって、多くの人が納得した。', '健全なうたがいは証拠を求め、証拠が来れば考えを変える。'],
        ['キュヴィエは急な大変動で、ダーウィンはゆっくりした変化で考えた。絶滅について正しかったのはどちらか。', 'どちらも一部正しい。多くの変化はゆっくりだが、衝突のようなまれな大変動も急な大絶滅を起こす。', '2つの見方が、それぞれ本当のことの一部をとらえていることがある。'],
        ['小さなほにゅう類が、大きな恐竜より生きのびやすかったのはなぜか。', '小さな動物は食べ物が少なくてすみ、地下にかくれられ、早く子をふやし、植物がかれても種や虫を食べられる。', '危機のときは、小さくて変化に強いことが有利になる。'],
        ['「その小惑星がなければ、人間は生まれなかったかもしれない」という文を説明する。', '絶滅で多くの生き方があき、ほにゅう類がそこに広がった。6600万年のあいだに、その1つの流れが霊長類と人間につながった。', '歴史は偶然のできごとに左右される。'],
        ['人間が起こす「6回目の大絶滅」を言う科学者がいる。小惑星とどこが似ていて、どこがちがうか。', '似ている点：地質の時間で見ると、多くの種が急に失われる。ちがう点：原因はすみかの破壊や気候変動のような人間の活動で、それを遅くすることを人間がえらべる。', '過去とくらべると、今の変化の大きさが見える。']],
      x: [['A museum label says, "The dinosaurs died out slowly over millions of years because mammals ate their eggs." Which evidence most strongly challenges this label?', 'A worldwide iridium-rich layer and a crater of the same age, with many groups of living things vanishing at that same time', ['Some mammals ate eggs.', 'Dinosaur eggs have been found as fossils.', 'Some dinosaurs were small.'], 'Many unrelated groups, including sea creatures, vanished together at a layer that marks an impact, which egg-eating cannot explain.']],
      xj: [['博物館の説明に「恐竜は、ほにゅう類に卵を食べられて、何百万年もかけてゆっくり絶滅した」とある。この説明にいちばん強く反する証拠は？', '世界中にあるイリジウムの多い層と、同じ年代のクレーター。そしてその同じときに、多くのグループの生きものが消えたこと', ['卵を食べるほにゅう類がいた。', '恐竜の卵の化石が見つかっている。', '小さな恐竜もいた。'], '海の生きものをふくむ、関係のない多くのグループが、衝突を示す層でいっしょに消えた。卵を食べたことでは説明できない。']]
    },
    lhi2: {
      ...RD(src('Charles Darwin, The Descent of Man (2nd edition, 1874), Chapter III, the section "Language"', 'チャールズ・ダーウィン『人間の由来』（第2版、1874）第3章「言語」の節（英語）', GB(2300), 30,
        'What does Darwin say makes human language different from animal calls? How does he think language and the mind grew together?', 'ダーウィンは、人間のことばが動物の鳴き声とどうちがうと言うか。ことばと心がどのようにいっしょに育ったと考えるか。'),
        tb('ant', '5.2', 'Tools and Brains: Homo habilis, Homo ergaster, and Homo erectus', '5-2-tools-and-brains-homo-habilis-homo-ergaster-and-homo-erectus', 15, 'How did tools and brain size change from Homo habilis to Homo erectus?', 'ホモ・ハビリスからホモ・エレクトスまでに、道具と脳の大きさはどう変わったか。'),
        tb('ant', '6.1', 'The Emergence and Development of Language', '6-1-the-emergence-and-development-of-language', 24, 'Speech leaves no fossils. What evidence do scientists use to guess when language began?', '話しことばは化石を残さない。ことばがいつ始まったかを推しはかるのに、科学者はどんな証拠を使うか。'),
        tb('wh1', '2.1', 'Early Human Evolution and Migration', '2-1-early-human-evolution-and-migration', 34, 'Trace how Homo sapiens spread out of Africa. What helped them live in so many different environments?', 'ホモ・サピエンスがアフリカから広がった道すじをたどる。とてもちがう多くの環境で生きられたのは、何のおかげか。'),
        qp('ant', 5, 'critical-thinking-questions', 15)),
      px: [['A chimpanzee learns to crack nuts with a stone; a human learns to make a stone tool. What extra step makes human knowledge build up?', 'Humans teach and copy precisely, often with language, so improvements are passed on and added to by the next learner.', 'Cumulative culture works like a ratchet: gains are kept, not lost.'],
        ['Give an example from your own life of something you could never have invented alone but learned easily.', 'For example, reading, arithmetic or using a smartphone; each was built by many people over generations.', 'Almost everything we know came from others.'],
        ['If a group of people became isolated and very small, what might happen to their collective knowledge?', 'They could lose skills, because fewer people means fewer teachers and inventors and a bigger chance that knowledge is forgotten.', 'Collective learning depends on the size and connection of the group.'],
        ['Darwin argued the difference between humans and animals is "of degree, not of kind". Does collective learning support or challenge this?', 'Both: our abilities grew from animal ones (degree), but cumulative culture produces results so different that it can look like a difference in kind.', 'Small differences, added up, can produce huge results.'],
        ['Why does fire matter for collective learning, not only for warmth?', 'Cooking gave more energy for bigger brains, and fires gathered groups at night for talk and teaching.', 'A technology can change both the body and social life.'],
        ['Name one modern tool that speeds collective learning and one risk it brings.', 'For example, the internet spreads knowledge fast but also spreads mistakes and false information fast.', 'Faster sharing works for good and bad ideas alike.']],
      pxj: [['チンパンジーは石で木の実をわることを学ぶ。人間は石の道具を作ることを学ぶ。人間の知識が積み重なるのは、どんな一歩が加わるからか。', '人間は、ことばを使って、くわしく教えたりまねたりする。だから改良が受けつがれ、次に学ぶ人がさらに足せる。', '積み重なる文化は、つめ車のように、得たものを失わずに残す。'],
        ['自分ひとりでは発明できなかったが、かんたんに学べたものの例を、自分の生活から1つあげる。', 'たとえば、読み書き、計算、スマホの使い方。どれも、たくさんの人が何世代もかけてつくった。', 'わたしたちが知っていることのほとんどは、ほかの人から来た。'],
        ['ある人々のグループが孤立して、とても少なくなったら、そのグループの知識はどうなるかもしれないか。', '技を失うかもしれない。人が少ないと、教える人も発明する人も少なく、知識が忘れられやすいから。', 'みんなで学ぶ力は、グループの大きさとつながりで決まる。'],
        ['ダーウィンは、人間と動物のちがいは「種類ではなく程度のちがい」だと論じた。みんなで学ぶ力は、この考えを支えるか、くつがえすか。', 'どちらでもある。わたしたちの力は動物の力から育った（程度）。でも、積み重なる文化はとてもちがう結果を生むので、種類のちがいのようにも見える。', '小さなちがいも、積み重なればとても大きな結果になる。'],
        ['火は、あたたかさだけでなく、みんなで学ぶことにとって、なぜ大事なのか。', '料理で、大きな脳のためのエネルギーがふえた。夜の火のまわりにグループが集まり、話したり教えたりした。', '1つの技術が、からだと社会の両方を変えることがある。'],
        ['みんなで学ぶのを速くする今の道具を1つと、それがもたらす危険を1つあげる。', 'たとえばインターネットは、知識を速く広げるが、まちがいやうその情報も速く広げる。', '速く分かち合えることは、よい考えにも悪い考えにも同じようにはたらく。']],
      x: [['In a class experiment, Group A solves a building puzzle from scratch every round. Group B can see the best solution from the previous round before starting. After ten rounds, which result is most likely?', 'Group B\'s solutions improve much more, because each round builds on the last.', ['Both groups improve equally.', 'Group A improves more, because it has more freedom.', 'Neither group improves at all.'], 'This is collective learning in small form: when each generation starts where the last one stopped, improvements add up.']],
      xj: [['授業の実験で、グループAは毎回ゼロから組み立てのパズルをとく。グループBは、始める前に前の回のいちばんよい答えを見られる。10回のあと、いちばんありそうな結果は？', '前の回の上に積み重ねられるので、グループBの答えのほうがずっとよくなる。', ['どちらも同じだけよくなる。', '自由が多いので、グループAのほうがよくなる。', 'どちらもまったくよくならない。'], 'これは小さな形の「みんなで学ぶ力」。それぞれの世代が前の世代の終わったところから始めると、改良が積み重なる。']]
    },
    lhi7: {
      ...RD(src('Henry Fairfield Osborn, Men of the Old Stone Age (1915), Chapter V, from "Beginnings of Painting" to the end of "Drawings and Paintings of the End of the Middle Magdalenian"', 'ヘンリー・フェアフィールド・オズボーン『旧石器時代の人々』（1915）第5章「絵のはじまり」から「中期マドレーヌ文化の終わりの線画と絵」の終わりまで（英語）', GB(43820), 30,
        'How did Osborn think cave painting developed, step by step? He wrote before Lascaux was found in 1940: which of his ideas would you check against newer dating?', 'オズボーンは、洞窟の絵がどう段階をふんで発達したと考えたか。彼はラスコーが見つかった1940年より前に書いた。新しい年代測定でたしかめたい考えはどれか。'),
        tb('wh1', '2.2', 'People in the Paleolithic Age', '2-2-people-in-the-paleolithic-age', 23, 'What do cave art, burials and ornaments tell us about how Paleolithic people thought?', '洞窟の絵、埋葬、かざりは、旧石器時代の人々の考え方について何を教えるか。'),
        tb('ant', '16.1', 'Anthropology of the Arts', '16-1-anthropology-of-the-arts', 24, 'How do anthropologists define art? Why is it hard to know what cave paintings meant to their makers?', '人類学者は芸術をどう定義するか。洞窟の絵が、かいた人にとって何を意味したかを知るのは、なぜむずかしいのか。'),
        qp('wh1', 2, 'check-your-understanding-questions', 15), qp('wh1', 2, 'application-and-reflection-questions', 15)),
      px: [['Why do painted animals in caves tell us more about the human mind than stone tools do?', 'Tools show practical skill; paintings show symbols, imagination and the wish to share ideas about things that are not present.', 'Symbols are evidence of a mind that can think beyond the here and now.'],
        ['Lascaux was closed in 1963 because visitors damaged it. Give one reason for and one against closing it.', 'For: it protects an irreplaceable record for future generations. Against: people lose direct contact, and copies may not feel the same.', 'Protecting heritage often means balancing access and preservation.'],
        ['Chauvet\'s paintings may be over 30,000 years old; Lascaux\'s are about 17,000. What does this say about the idea that art "improved" steadily?', 'Very skilled art appeared early; art did not simply progress from rough to refined in a straight line.', 'History rarely follows a neat line of progress.'],
        ['How do scientists date cave paintings?', 'By radiocarbon dating of charcoal in the paint, and by dating thin mineral crusts that formed on top of the paint.', 'Dates come from measurable materials, not from style alone.'],
        ['Give two possible meanings of the animal paintings and a kind of evidence that could help choose between them.', 'For example, hunting magic or ritual storytelling. Comparing painted animals with the animal bones people ate, or noting paintings deep in hard-to-reach places, can help.', 'Good interpretation tests ideas against patterns in the evidence.'],
        ['Osborn wrote in 1915. Name one danger in relying on an old expert source.', 'Its facts and dates may be outdated, and it may carry the biases of its time; read it as evidence of what people thought then, and check newer work.', 'A source is also a record of its own time.']],
      pxj: [['洞窟にかかれた動物は、なぜ石の道具より人間の心について多くを教えるのか。', '道具は実用の技を示す。絵は、記号、想像、そしてその場にないものについての考えを分かち合いたい気持ちを示す。', '記号は、今ここをこえて考えられる心の証拠。'],
        ['ラスコーは、見に来た人がいためたので1963年にとじられた。とじることに賛成の理由と反対の理由を1つずつあげる。', '賛成：かけがえのない記録を、これからの世代のために守れる。反対：本物にふれられなくなり、複製では同じに感じないかもしれない。', '遺産を守るには、見られることと残すことのつり合いが要る。'],
        ['ショーヴェの絵は3万年より古いかもしれず、ラスコーはおよそ1万7000年前。芸術が少しずつ「上手になった」という考えについて、これは何を示すか。', 'とても上手な絵が早くに現れた。芸術は、あらいものからみがかれたものへ、一直線に進んだわけではない。', '歴史が、きれいな一本の進歩の線をたどることはめったにない。'],
        ['科学者は洞窟の絵の年代をどうやって測るか。', '絵の具の木炭を放射性炭素で測ったり、絵の上にできた薄い鉱物の層の年代を測ったりする。', '年代は、絵のスタイルだけでなく、測れる材料から出す。'],
        ['動物の絵の意味として考えられるものを2つあげ、どちらかをえらぶ助けになる証拠の種類を書く。', 'たとえば、狩りのまじない、または儀式の物語。かかれた動物と人々が食べた動物の骨をくらべたり、行きにくい奥に絵があることに注目したりすると助けになる。', 'よい解釈は、証拠のパターンで考えをためす。'],
        ['オズボーンは1915年に書いた。古い専門家の資料にたよる危険を1つあげる。', '事実や年代が古くなっていたり、その時代のかたよりをふくんでいたりする。当時の人がどう考えたかの証拠として読み、新しい研究でたしかめる。', '資料は、それが書かれた時代の記録でもある。']],
      x: [['Archaeologists find a cave where paintings appear only in the deepest, darkest rooms, far from where people cooked and slept. Which conclusion is most reasonable?', 'The paintings probably had a special meaning, such as ritual, beyond decorating a home.', ['People lived in the darkest rooms.', 'The paintings were made by accident.', 'The paintings must be modern fakes.'], 'Where art is placed is evidence: hard-to-reach places suggest a special purpose, not everyday decoration.']],
      xj: [['考古学者が、人々が料理したりねたりした場所から遠い、いちばん奥の暗い部屋だけに絵がある洞窟を見つけた。いちばん筋の通った結論は？', 'その絵には、家のかざりをこえた、儀式のような特別な意味があったのだろう。', ['人々はいちばん暗い部屋に住んでいた。', '絵はぐうぜんできた。', '絵は今の時代のにせものにちがいない。'], '絵がどこにあるかも証拠になる。行きにくい場所は、ふだんのかざりではない特別な目的を思わせる。']]
    },
    lhi8: {
      ...RD(src('Oliver Dietrich, Manfred Heun, Jens Notroff, Klaus Schmidt and Martin Zarnkow, "The role of cult and feasting in the emergence of Neolithic communities: new evidence from Göbekli Tepe, south-eastern Turkey", Antiquity 86 (2012), the article without the references', 'オリバー・ディートリッヒ、クラウス・シュミットほか「新石器時代の共同体の始まりにおける祭儀と宴：ギョベクリ・テペからの新しい証拠」『Antiquity』86号（2012）、参考文献をのぞく本文（英語）', 'https://mediatum.ub.tum.de/doc/1315510/1315510.pdf', 40,
        'What evidence do the excavators give for feasting, and perhaps beer, at Göbekli Tepe? Sort their claims into firm evidence and interpretation.', '発掘者たちは、ギョベクリ・テペでの宴（そしてたぶんビール）について、どんな証拠をあげるか。主張を、たしかな証拠と解釈に分ける。'),
        tb('wh1', '2.3', 'The Neolithic Revolution', '2-3-the-neolithic-revolution', 27, 'Why did people start farming? List two explanations the section gives.', '人々はなぜ農業を始めたのか。この節があげる説明を2つ書く。'),
        tb('ant', '2.1', 'Archaeological Research Methods', '2-1-archaeological-research-methods', 15, 'How do archaeologists date a site and decide what a building was used for?', '考古学者は、遺跡の年代をどう決め、建物が何に使われたかをどう判断するか。'),
        tb('ant', '13.2', 'Symbolic and Sacred Space', '13-2-symbolic-and-sacred-space', 10, 'What makes a place "sacred"? Use one example.', 'ある場所を「聖なる」場所にするのは何か。例を1つ使う。'),
        qp('ant', 13, 'critical-thinking-questions', 15)),
      px: [['Why is it surprising that hunter-gatherers built Göbekli Tepe?', 'Big monuments were thought to need settled farming societies with food surplus and leaders; here they came before farming.', 'A surprise shows which assumption was wrong.'],
        ['Explain "First came the temple, then the city" in your own words.', 'Gathering many people for shared rituals needed a lot of food, which may have pushed people to tend wild grains, leading toward farming and villages.', 'Ideas and beliefs can drive economic change, not only the other way round.'],
        ['What kind of evidence would weaken Schmidt\'s idea?', 'For example, finding ordinary houses and daily life at the site, or evidence that farming began earlier nearby.', 'A good hypothesis says what would count against it.'],
        ['Later digs found signs that people may have lived at Göbekli Tepe, not only visited. How should we treat the "temple" label now?', 'As a hypothesis to revise: the site may have been both a place to live and a place for ritual.', 'Labels can shape how we see evidence; hold them loosely.'],
        ['Why do archaeologists say "interpretation" when they talk about the meaning of the carvings?', 'The builders left no writing; meanings are inferred from patterns, comparisons and context, so several readings are possible.', 'Without texts, meaning is reasoned, not read.'],
        ['Name another case in this course where a new discovery changed a "textbook order" of events.', 'For example, Jikji was printed before Gutenberg\'s Bible, or very skilled art at Chauvet appeared early.', 'History is revised as evidence grows.']],
      pxj: [['狩りと採集の人々がギョベクリ・テペを建てたことが、なぜおどろきなのか。', '大きな建造物には、食べ物のあまりと指導者のいる、定住した農業社会が要ると考えられていた。ここでは、それが農業より前に来た。', 'おどろきは、どの思いこみがまちがっていたかを示す。'],
        ['「まず神殿、それから都市」を、自分のことばで説明する。', '儀式のために多くの人を集めるには、たくさんの食べ物が要った。それが野生の穀物を育てることをうながし、農業と村へつながったのかもしれない。', '考えや信仰が、経済の変化を動かすこともある。その逆だけではない。'],
        ['シュミットの考えを弱めるのは、どんな種類の証拠か。', 'たとえば、遺跡でふつうの家や日々の暮らしのあとが見つかること。近くで農業がもっと早く始まっていた証拠。', 'よい仮説は、何が反証になるかを言える。'],
        ['あとの発掘で、人々がギョベクリ・テペに来ただけでなく住んでいたかもしれない、というあとが見つかった。「神殿」という名前を今どうあつかうべきか。', '直していく仮説としてあつかう。住む場所でも儀式の場所でもあったのかもしれない。', '名前は、証拠の見え方を形づくる。ゆるく持つ。'],
        ['考古学者は、彫刻の意味を話すとき、なぜ「解釈」と言うのか。', '建てた人は文字を残さなかった。意味は、パターン、比較、まわりの状況から推しはかるので、いくつもの読み方ができる。', '文字がないとき、意味は読むものではなく、推しはかるもの。'],
        ['新しい発見が「教科書の順番」を変えた例を、この科目からもう1つあげる。', 'たとえば、直指がグーテンベルクの聖書より前に印刷されたこと。ショーヴェのとても上手な絵が早くに現れたこと。', '歴史は、証拠がふえると書き直される。']],
      x: [['A team digs a site older than farming. They find huge carved pillars and thousands of bones of wild animals, but almost no farmed crops. Which conclusion fits best?', 'Hunter-gatherers could organize large group projects and feasts before farming.', ['Farming must have started there much earlier than anywhere else.', 'The pillars must have been built by a later farming people.', 'The site was a small home for one family.'], 'Wild-animal bones and no crops point to hunter-gatherers; huge pillars point to many people working together.']],
      xj: [['チームが、農業より古い遺跡をほる。大きな彫刻のある柱と、何千もの野生動物の骨が見つかったが、育てた作物はほとんどない。いちばん合う結論は？', '狩りと採集の人々は、農業より前に、大勢の共同作業や宴を組み立てられた。', ['そこでは、どこよりずっと早く農業が始まったにちがいない。', '柱は、あとの時代の農業の人々が建てたにちがいない。', '1つの家族の小さな家だった。'], '野生動物の骨と作物のなさは狩りと採集の人々を、大きな柱は多くの人の共同作業を指す。']]
    },
    lhi3: {
      ...RD(src('An Old Babylonian Version of the Gilgamesh Epic (translated by Morris Jastrow and Albert T. Clay, 1920), the translation of the Pennsylvania Tablet', '『ギルガメシュ叙事詩』古バビロニア版（ジャストロウとクレイ英訳、1920）のペンシルベニア粘土板の訳（英語）', GB(11000), 12,
        'How does Enkidu become "like a man"? What does the story suggest the people of Mesopotamia thought separated city life from wild life?', 'エンキドゥは、どのようにして「人のよう」になるか。メソポタミアの人々は、都市の暮らしと野生の暮らしを何が分けると考えていた、と物語は示すか。'),
        tb('wh1', '3.1', 'Early Civilizations', '3-1-early-civilizations', 13, 'What features do historians use to call a society a "civilization"? Which one do you think matters most?', '歴史家は、ある社会を「文明」と呼ぶのに、どんな特徴を使うか。どれがいちばん大事だと思うか。'),
        tb('ant', '7.5', 'Plant Cultivation: Horticulture and Agriculture', '7-5-plant-cultivation-horticulture-and-agriculture', 32, 'What is the difference between horticulture and intensive agriculture? What did each change about work and land?', '園耕と集約農業のちがいは何か。それぞれが、仕事と土地について何を変えたか。'),
        tb('bio', '45.5', 'Human Population Growth', '45-5-human-population-growth', 9, 'How did farming, and later industry, change the growth of the human population?', '農業、そしてあとの工業は、人口のふえ方をどう変えたか。'),
        qp('ant', 7, 'critical-thinking-questions', 15), qp('wh1', 3, 'check-your-understanding-questions', 15)),
      px: [['Farming produced more food, but early farmers were often shorter and less healthy than hunter-gatherers. How can both be true?', 'Total food rose and fed more people, but diets were narrower (mostly grain), work was harder, and crowding spread disease.', 'Averages for a group and the health of each person can move in different directions.'],
        ['Explain how a food surplus leads to specialists such as potters and priests.', 'If farmers grow more than they need, others can be fed in exchange for goods or services, so they can spend all their time on one craft.', 'Specialization needs someone else to produce the food.'],
        ['Why did writing, laws and governments appear with cities rather than with small bands?', 'Large groups of strangers need records, rules and organization that memory and personal trust cannot handle.', 'Size changes what a society needs.'],
        ['In the Gilgamesh story, bread and beer help turn Enkidu into a man. What does this tell us about how Mesopotamians saw farming?', 'They saw food made from grain as a mark of civilized life, separating city people from the wild.', 'Stories show the values of the people who told them.'],
        ['Was farming "progress"? Give one argument each way.', 'For: it supported more people, cities, writing and science. Against: it brought more inequality, disease and harder work for many.', 'Big changes bring both gains and costs, often for different people.'],
        ['Farming began separately in several places, such as Southwest Asia, China and Mesoamerica. What does this independent invention suggest?', 'Under similar conditions, such as the warmer, steadier climate after the Ice Age and useful wild plants, people in different places found similar solutions.', 'Similar results in separate places suggest shared causes.']],
      pxj: [['農業で食べ物はふえたが、初期の農民は、狩りと採集の人より背が低く、健康でないことが多かった。どちらも本当でありうるのはなぜか。', '食べ物の合計はふえて多くの人をやしなったが、食事の種類はへり（おもに穀物）、仕事はきつくなり、人が集まって病気が広がった。', 'グループの合計と、一人ひとりの健康は、べつの方向に動くことがある。'],
        ['食べ物のあまりが、つぼ作りや神官のような専門の人を生むしくみを説明する。', '農民が必要より多く作れば、ほかの人は品物や仕事とひきかえに食べ物をもらえる。だから1つの仕事に全部の時間を使える。', '専門の仕事には、だれかほかの人が食べ物を作ることが要る。'],
        ['文字・法律・政府が、小さな群れではなく都市といっしょに現れたのはなぜか。', '知らない人どうしの大きなグループには、記憶や個人の信頼ではあつかえない、記録・きまり・組織が要るから。', '大きさが、社会に必要なものを変える。'],
        ['ギルガメシュの物語では、パンとビールがエンキドゥを人にする助けになる。メソポタミアの人々が農業をどう見ていたかについて、何がわかるか。', '穀物から作る食べ物を、文明の暮らしのしるしと見ていた。それが都市の人と野生を分けた。', '物語は、それを語った人々の価値観を示す。'],
        ['農業は「進歩」だったか。それぞれの側の理由を1つずつあげる。', '進歩：多くの人、都市、文字、科学を支えた。そうでない：多くの人にとって、不平等、病気、きつい仕事がふえた。', '大きな変化は、得るものと失うものの両方をもたらし、それをになう人がちがうことが多い。'],
        ['農業は、西アジア、中国、メソアメリカなど、いくつもの場所でべつべつに始まった。このべつべつの発明は何を示すか。', '氷河期のあとのあたたかく安定した気候や、役に立つ野生の植物のような、似た条件があると、ちがう場所の人々が似た答えを見つけた。', 'はなれた場所で似た結果が出るのは、共通の原因があるしるし。']],
      x: [['A village begins to grow more grain than it eats. Within a few generations, which change is most likely?', 'Some people stop farming and become full-time craftspeople, traders or leaders.', ['Everyone goes back to hunting.', 'The village becomes smaller and poorer.', 'People stop storing food.'], 'A surplus can feed people who do not farm, which allows specialization.']],
      xj: [['ある村が、食べる量より多くの穀物を作り始める。数世代のうちに、いちばん起こりそうな変化は？', '農業をやめて、専門の職人・商人・指導者になる人が出てくる。', ['みんなが狩りにもどる。', '村が小さく貧しくなる。', '人々が食べ物をたくわえなくなる。'], 'あまった食べ物で、農業をしない人をやしなえる。それが仕事の分かれを生む。']]
    },
    lhi9: {
      ...RD(src('The Oldest Code of Laws in the World: The Code of Laws promulgated by Hammurabi (translated by C. H. W. Johns, 1903), the Introduction and laws §§42–126', '『世界最古の法典：ハンムラビ法典』（ジョンズ英訳、1903）の序文と第42〜126条（英語）', GB(17150), 32,
          'Find the laws about merchants, agents and deposits (§§100–126). Why do so many of them require a sealed document or witnesses?', '商人・代理人・あずけものについての条（第100〜126条）を見つける。なぜ多くの条が、封印した書きつけや証人を求めるのか。'),
        tb('wh1', '3.2', 'Ancient Mesopotamia', '3-2-ancient-mesopotamia', 36, 'How did cuneiform develop from accounting marks into a full writing system?', 'くさび形文字は、帳簿のしるしから、どのように文字のしくみ全体へと発達したか。'),
        tb('wh1', '1.2', 'Primary Sources', '1-2-primary-sources', 35, 'What is the difference between a primary and a secondary source? Why are "boring" records like receipts valuable to historians?', '一次資料と二次資料のちがいは何か。受け取りのような「つまらない」記録が、なぜ歴史家にとって価値があるのか。'),
        qp('wh1', 1, 'check-your-understanding-questions', 15), qp('wh1', 3, 'application-and-reflection-questions', 15)),
      px: [['Why would a growing city need writing more than a small village?', 'There are too many people, goods and debts to remember; writing gives a lasting record that others can check.', 'Writing extends memory beyond what one person can hold.'],
        ['Hammurabi\'s law says an agent who forgets to take a sealed receipt cannot count the money. What problem does this solve?', 'It prevents arguments and cheating: only written proof counts, so both sides have evidence.', 'Rules about records create trust between strangers.'],
        ['Why do historians value ordinary records like ration lists more than kings\' boasts for some questions?', 'They were made for practical use, not for show, so they reveal daily life, prices and work more honestly.', 'Ask why a source was made before trusting it.'],
        ['Kushim may be one of the first personal names ever written. Why is it notable that it appears on an account and not in a poem?', 'It shows that writing\'s early purpose was administration; literature came later.', 'The first uses of a technology are often practical.'],
        ['Writing was invented separately in Mesopotamia, Egypt, China and Central America. What common needs might have led to it?', 'Large states with taxes, trade, temples and calendars needed lasting records.', 'Similar needs can lead to similar inventions.'],
        ['How did writing change collective learning?', 'Knowledge could be stored outside human memory, survive its authors, and be checked and built on by distant people and later generations.', 'Writing is a giant step in how ideas are kept and passed on.']],
      pxj: [['大きくなる都市が、小さな村より文字を必要としたのはなぜか。', '人・品物・借りが多すぎて、おぼえきれない。文字は、ほかの人もたしかめられる、長く残る記録になる。', '文字は、一人がおぼえられる量をこえて記憶をのばす。'],
        ['ハンムラビの法は、封印した受け取りをもらいわすれた代理人は、そのお金を数えに入れられないと言う。これはどんな問題をふせぐか。', '言い争いやごまかしをふせぐ。書いた証拠だけが数に入るので、両方に証拠がある。', '記録についてのきまりが、知らない人どうしの信頼をつくる。'],
        ['ある問いについては、王の自まんより、配給の表のようなふつうの記録を歴史家が大事にするのはなぜか。', '見せるためでなく、実際に使うために作られたので、日々の暮らし・ねだん・仕事をより正直に示すから。', '資料を信じる前に、なぜ作られたかを問う。'],
        ['「クシム」は、書かれた最初の人の名前の1つかもしれない。それが詩ではなく帳簿にあることが、なぜ注目すべきなのか。', '文字の初めの目的が、管理のための記録だったことを示すから。文学はあとから来た。', '技術の最初の使い道は、実用であることが多い。'],
        ['文字は、メソポタミア、エジプト、中国、中央アメリカで、べつべつに発明された。どんな共通の必要が、それを生んだのかもしれないか。', '税・交易・神殿・こよみのある大きな国が、長く残る記録を必要とした。', '似た必要は、似た発明を生むことがある。'],
        ['文字は、みんなで学ぶことをどう変えたか。', '知識を人の記憶の外にためられ、書いた人が死んでも残り、遠くの人やあとの世代がたしかめて積み重ねられるようになった。', '文字は、考えを残して伝えるやり方の大きな一歩。']],
      x: [['Archaeologists find thousands of clay tablets in an ancient city. Most list grain, sheep and workers\' rations. What is the best conclusion about writing in that city?', 'Writing was used mainly for keeping records in an organized economy.', ['The city had no stories or religion at all.', 'Writing was invented only for poetry.', 'The tablets must be children\'s school games.'], 'What most texts are about shows what writing was mainly used for, but it does not prove other things did not exist.']],
      xj: [['考古学者が、古い都市で何千枚もの粘土板を見つける。ほとんどは、穀物・羊・働く人の配給の表だ。その都市の文字について、いちばんよい結論は？', '文字は、組織された経済の記録のために、おもに使われていた。', ['その都市には、物語も宗教もまったくなかった。', '文字は詩のためだけに発明された。', '粘土板は子どもの学校の遊びにちがいない。'], 'ほとんどの書きものの中身は、文字がおもに何に使われたかを示す。でも、ほかのものがなかった証明にはならない。']]
    },
    lhi11: {
      ...RD(src('UNESCO Memory of the World Register, Nomination Form: Buljo jikji simche yo jeol (vol. II), Republic of Korea, from Part A to the end of section 3.4 "History"', 'ユネスコ「世界の記憶」登録の推薦書：『仏祖直指心体要節』下巻（大韓民国）、パートAから3.4「歴史」の終わりまで（英語）', 'https://media.unesco.org/sites/default/files/webform/mow001/korea_buljo_jikj_simch_yo_jeol.pdf', 17,
          'How does the nomination show that Jikji was printed with metal type in 1377? How did the book come to be in France?', '推薦書は、直指が1377年に金属活字で印刷されたことをどう示すか。この本は、どうしてフランスにあるのか。'),
        src('Bibliothèque nationale de France, "Jikji, a treasure of the world of printing"', 'フランス国立図書館「直指、世界の印刷の宝」（英語）', 'https://www.bnf.fr/en/jikji-treasure-world-printing', 5,
          'How does the library that keeps Jikji describe it? Compare its wording with the Korean nomination: what does each side stress?', '直指を持つ図書館は、どう説明しているか。韓国の推薦書のことばとくらべ、それぞれが何を強調しているか。'),
        src('Francis Bacon, Novum Organum (1620), Book I, aphorism CXXIX (English translation)', 'フランシス・ベーコン『ノヴム・オルガヌム』（1620）第1巻 アフォリズム129（英訳）', GB(45988), 7,
          'Bacon names printing, gunpowder and the compass as inventions that changed the world. Does he say where they came from? What did he leave out?', 'ベーコンは、印刷・火薬・羅針盤を、世界を変えた発明としてあげる。それらがどこから来たか言っているか。何がぬけているか。'),
        tb('wh2', '5.1', 'The Protestant Reformation', '5-1-the-protestant-reformation', 29, 'How did the printing press help Luther\'s ideas spread so fast?', '印刷機は、ルターの考えがとても速く広がるのを、どう助けたか。'),
        tb('wh1', '12.3', 'Border States: Sogdiana, Korea, and Japan', '12-3-border-states-sogdiana-korea-and-japan', 34, 'What does this section tell you about Goryeo Korea, the dynasty in which Jikji was printed?', 'この節は、直指が印刷された高麗について何を教えるか。'),
        qp('wh2', 5, 'check-your-understanding-questions', 15)),
      px: [['If Korea printed with metal type earlier, why did printing change Europe faster?', 'An alphabet needs few pieces of type; Europe had many competing cities and a large book market; in Korea, printing served mainly the state and temples, and Chinese characters needed thousands of pieces.', 'The same technology has different effects in different settings.'],
        ['Why is it more accurate to say "Gutenberg developed a printing system" than "Gutenberg invented printing"?', 'Printing (woodblocks, and movable type in China and Korea) existed earlier; Gutenberg combined a press, a way to cast type and oil-based ink into an efficient system.', 'Many "inventions" are new combinations of older parts.'],
        ['King Sejong created Hangul in the 1440s. How is this, like the press, about collective learning?', 'It let ordinary people read and write easily, spreading knowledge beyond a small educated group.', 'Making knowledge easier to share widens who can learn.'],
        ['The only known copy of Jikji is in France. Give one argument for returning it to Korea and one for keeping it where it is.', 'Return: cultural heritage belongs to its place of origin. Keep: it was bought by a collector and is well cared for; loans and shared access are possible. Both views are held.', 'Heritage disputes involve law, history and feelings at once.'],
        ['Bacon (1620) praised these inventions but said nothing about China or Korea. What does this tell us about his view of the world?', 'European writers then knew little about East Asian contributions; history written from one region can miss others.', 'Ask whose story a source leaves out.'],
        ['The internet is sometimes compared to the printing press. Give one similarity and one difference.', 'Similar: it makes copying and sharing cheap and weakens old gatekeepers. Different: it is instant and global, and anyone can publish and reply.', 'Comparisons help, but each new medium also has new features.']],
      pxj: [['韓国のほうが早く金属活字で印刷したのに、印刷がヨーロッパをより速く変えたのはなぜか。', 'アルファベットは活字が少なくてすむ。ヨーロッパには競い合う都市が多く、本の大きな市場があった。韓国では、印刷はおもに国や寺のためで、漢字には何千もの活字が要った。', '同じ技術も、場所がちがえばちがう結果を生む。'],
        ['「グーテンベルクが印刷を発明した」より「グーテンベルクが印刷のしくみを作り上げた」のほうが正確なのはなぜか。', '印刷（木版、そして中国と韓国の活字）はもっと前からあった。グーテンベルクは、印刷機、活字を鋳る方法、油の入ったインクを組み合わせて、効率のよいしくみにした。', '多くの「発明」は、古い部品の新しい組み合わせ。'],
        ['世宗大王は1440年代にハングルを作った。これは印刷機と同じように、みんなで学ぶことと、どう関係するか。', 'ふつうの人がかんたんに読み書きできるようになり、知識が少数の学のある人の外へ広がった。', '知識を分かち合いやすくすると、学べる人が広がる。'],
        ['知られている直指はフランスにある1冊だけ。韓国に返すことに賛成の理由と、今の場所に置くことに賛成の理由を1つずつあげる。', '返す：文化遺産は生まれた場所のもの。置く：収集家が買ったもので、大切に保管されている。貸し出しや共同の利用もできる。どちらの考えもある。', '遺産の争いには、法律・歴史・気持ちが同時にからむ。'],
        ['ベーコン（1620）はこれらの発明をほめたが、中国や韓国にはふれなかった。彼の世界の見方について何がわかるか。', '当時のヨーロッパの書き手は、東アジアの貢献をほとんど知らなかった。1つの地域から書いた歴史は、ほかを見落とすことがある。', '資料がだれの物語をぬかしているかを問う。'],
        ['インターネットは、印刷機にたとえられることがある。似ている点とちがう点を1つずつあげる。', '似ている：写して分かち合うのが安くなり、古い門番の力が弱まる。ちがう：一瞬で世界に届き、だれでも発信して返事ができる。', 'たとえは助けになるが、新しいメディアには新しい特徴もある。']],
      x: [['A historian asks why Gutenberg\'s printing spread faster in Europe than metal type did in Korea. Which pair of reasons fits the lecture best?', 'Europe\'s alphabet needed only a few dozen kinds of type, and many competing cities created a large market for books.', ['Korea had no paper, and Europe had more temples.', 'Gutenberg\'s type was older, and Koreans did not read.', 'Metal type does not work for any Asian language.'], 'The number of different pieces needed and the size of the market both shaped how fast printing spread.']],
      xj: [['歴史家が、グーテンベルクの印刷がヨーロッパで広がったのが、韓国の金属活字より速かったのはなぜかとたずねる。講にいちばん合う2つの理由の組み合わせは？', 'ヨーロッパのアルファベットは数十種類の活字ですみ、競い合う多くの都市が本の大きな市場をつくった。', ['韓国には紙がなく、ヨーロッパには寺が多かった。', 'グーテンベルクの活字のほうが古く、韓国の人は本を読まなかった。', '金属活字は、アジアのどのことばにも使えない。'], '要る活字の種類の数と、市場の大きさの両方が、印刷の広がる速さを決めた。']]
    },
    lhi10: {
      ...RD(src('Giovanni Boccaccio, The Decameron (translated by John Payne), the introduction to the First Day, from the beginning to the meeting of the seven young ladies in Santa Maria Novella', 'ジョヴァンニ・ボッカッチョ『デカメロン』（ペイン英訳）第1日の序、始めからサンタ・マリア・ノヴェッラ教会で7人の若い女性が出会うところまで（英語）', GB(23700), 31,
          'List three ways the people of Florence behaved during the plague, as Boccaccio describes. Which did he see as wise, and which as foolish?', 'ボッカッチョが書く、疫病のときのフィレンツェの人々のふるまいを3つあげる。彼はどれをかしこく、どれをおろかと見たか。'),
        src('The Statute of Laborers, 1351 (Avalon Project, Yale Law School)', '労働者規制法（1351）（イェール大学ロースクール、アヴァロン・プロジェクト）（英語）', 'https://avalon.law.yale.edu/medieval/statlab.asp', 10,
          'What exactly does this law order workers and employers to do? Why would a government pass such a law after the plague?', 'この法律は、働く人とやとう人に、正確には何を命じているか。疫病のあと、政府がなぜこんな法律を作るのか。'),
        tb('wh1', '16.2', 'Famine, Climate Change, and Migration', '16-2-famine-climate-change-and-migration', 21, 'What problems had already weakened Europe before 1347?', '1347年より前に、ヨーロッパをすでに弱らせていた問題は何か。'),
        tb('wh1', '16.3', 'The Black Death from East to West', '16-3-the-black-death-from-east-to-west', 29, 'How did the plague travel from Central Asia to Europe? What role did trade play?', '疫病は、中央アジアからヨーロッパまでどう伝わったか。交易はどんな役割をはたしたか。'),
        tb('wh1', '16.4', 'The Long-Term Effects of Global Transformation', '16-4-the-long-term-effects-of-global-transformation', 16, 'Name two long-term changes that followed the plague.', '疫病のあとに続いた長い目で見た変化を2つあげる。'),
        qp('wh1', 16, 'check-your-understanding-questions', 15)),
      px: [['Use supply and demand to explain why wages rose after the Black Death.', 'The supply of workers fell sharply while land and work remained, so the price of labor went up.', 'Scarcity raises price, for work as for goods.'],
        ['The labor law ordered workers to accept the old wages. Why did such laws mostly fail?', 'Employers who needed workers competed and quietly paid more; the law was hard to enforce; workers moved to better offers.', 'Laws that fight strong economic pressure are hard to keep.'],
        ['Boccaccio says some people fled, some feasted and some prayed. Why do people react so differently to the same crisis?', 'They had different beliefs about the cause, different resources (the rich could flee), different fears, and no reliable knowledge.', 'Behavior in a crisis depends on beliefs and means.'],
        ['Nobody in 1347 knew about bacteria. What explanations did people use instead, and what harm did some of them cause?', 'God\'s punishment, bad air, or the stars; some people blamed minorities, which led to attacks on Jewish communities.', 'When causes are unknown, blame can fall on the vulnerable.'],
        ['Compare the Black Death with COVID-19: give one similarity and one difference.', 'Similar: both spread along trade and travel routes and changed work. Different: COVID-19 killed a far smaller share of people, and science quickly identified the virus and made vaccines.', 'Comparison shows both what has changed and what has not.'],
        ['Why might the plague be called a turning point for European peasants?', 'Labor shortages gave them bargaining power, weakened serfdom in Western Europe, and fed revolts such as the one in England in 1381.', 'A disaster can shift power between social groups.']],
      pxj: [['需要と供給を使って、黒死病のあとに給料が上がったわけを説明する。', '働く人の供給が大きくへったのに、土地と仕事は残ったので、働くことのねだんが上がった。', 'たりないものはねだんが上がる。品物も仕事も同じ。'],
        ['労働の法律は、働く人に前の給料を受け入れるよう命じた。こうした法律がたいてい失敗したのはなぜか。', '働く人がほしいやとい主は競い合い、こっそり多く払った。法律を守らせるのはむずかしく、働く人はよい条件のほうへ移った。', '強い経済の力にさからう法律は、守らせにくい。'],
        ['ボッカッチョは、にげる人、宴をする人、いのる人がいたと言う。同じ危機に、人がこれほどちがう反応をするのはなぜか。', '原因についての考え、持っているもの（お金持ちはにげられた）、こわさがちがい、たしかな知識がなかったから。', '危機の中のふるまいは、考えと手段で決まる。'],
        ['1347年には、だれも細菌を知らなかった。かわりにどんな説明を使い、そのいくつかはどんな害を生んだか。', '神のばつ、悪い空気、星。少数派のせいにする人もいて、ユダヤ人の共同体がおそわれた。', '原因がわからないとき、責めは弱い立場の人に向かいやすい。'],
        ['黒死病と新型コロナをくらべ、似ている点とちがう点を1つずつあげる。', '似ている：どちらも交易と旅の道にそって広がり、働き方を変えた。ちがう：コロナで亡くなった人の割合はずっと小さく、科学がすぐにウイルスをつきとめ、ワクチンを作った。', 'くらべると、変わったことと変わらないことの両方が見える。'],
        ['疫病が、ヨーロッパの農民にとって転換点と呼ばれるのはなぜか。', '働き手がたりなくなって交渉する力がつき、西ヨーロッパの農奴制が弱まり、1381年のイングランドのような反乱につながったから。', '災害は、社会のグループのあいだの力を動かすことがある。']],
      x: [['A city in 1348 has no idea what causes the plague. Officials must choose one policy. Based on what we know now, which would have helped most even without knowing about germs?', 'Keeping sick people apart from healthy people and limiting contact (quarantine)', ['Ringing church bells to clean the air', 'Holding large public gatherings to pray', 'Blaming and expelling foreigners'], 'Separating the sick cuts the chain of spread, whatever the cause is called; Ragusa and Venice began quarantines in the 1300s and 1400s.']],
      xj: [['1348年のある都市は、疫病の原因がまったくわからない。役人は1つの方針をえらばなければならない。今わかっていることからみて、病原体を知らなくても、いちばん役に立ったのはどれか。', '病気の人を健康な人からはなし、ふれあいをへらす（隔離）', ['教会のかねを鳴らして空気をきれいにする', '大勢で集まっていのる', '外国人のせいにして追い出す'], '病気の人をはなせば、原因を何と呼んでも、うつる流れが切れる。ラグーサやヴェネツィアは1300〜1400年代に隔離を始めた。']]
    },
    lhi12: {
      ...RD(src('The Journal of the First Voyage of Christopher Columbus (abstract by Bartolomé de las Casas), in The Northmen, Columbus and Cabot, 985–1503 (ed. Julius E. Olson and Edward Gaylord Bourne, 1906), the entries for 11–14 October 1492 and 13–15 January 1493', 'コロンブス『第1回航海日誌』（ラス・カサスの要約）、『ノルマン人、コロンブス、カボット』（オルソンとボーン編、1906）所収、1492年10月11〜14日と1493年1月13〜15日の記事（英語）', GB(18571), 35,
          'What does Columbus notice first about the people and plants he meets? Find the entry about ají. What does he want from these lands?', 'コロンブスは、出会った人々と植物について、まず何に気づくか。アヒ（トウガラシ）についての記事を見つける。彼はこの土地から何をほしがっているか。'),
        tb('wh2', '6.1', 'European Colonization in the Americas', '6-1-european-colonization-in-the-americas', 34, 'How did disease shape the conquest of the Americas?', '病気は、アメリカ大陸の征服をどう形づくったか。'),
        tb('ant', '14.4', 'The Globalization of Food', '14-4-the-globalization-of-food', 12, 'Choose one food mentioned and trace how it travelled across the world.', '出てくる食べ物を1つえらび、それが世界をどう旅したかをたどる。'),
        qp('wh2', 6, 'check-your-understanding-questions', 15), qp('ant', 14, 'critical-thinking-questions', 15)),
      px: [['Name two foods from the Americas and two from Afro-Eurasia that crossed in the Columbian Exchange, and one effect of each.', 'For example: potatoes fed Europe\'s growing population; maize fed people in China and Africa; wheat spread in the Americas; sugar plantations relied on enslaved labor.', 'Each crop had effects far beyond the kitchen.'],
        ['Why did smallpox kill so many Native Americans but not as many Europeans?', 'Europeans had lived with the disease for centuries, so many had immunity; people in the Americas had never been exposed.', 'Immunity is built by past exposure, not by any group being stronger.'],
        ['Red kimchi became common only in the 1700s. What does this tell us about "traditional" foods?', 'Traditions can be newer than they seem and are often the result of global exchange.', 'Ask when a "tradition" began.'],
        ['Columbus wrote that fifty ships a year could be loaded with ají. What does this sentence show about his goals?', 'He was looking for profitable goods to please his sponsors, seeing the land mainly as a source of wealth.', 'Read a source for what the writer wanted.'],
        ['Columbus\'s journal survives only in a summary by Las Casas. Why should a historian care?', 'Las Casas chose, shortened and sometimes reworded passages; these are not always Columbus\'s exact words, so the summarizer\'s views matter too.', 'Know how a source reached you.'],
        ['Was the Columbian Exchange good or bad? Explain why a simple answer is not enough.', 'It brought new foods and population growth, but also mass death, conquest and slavery; the gains and costs fell on different peoples.', 'Ask: good for whom, and at whose cost?']],
      pxj: [['コロンブス交換で行き来した、アメリカ大陸の食べ物を2つと、アフリカ・ユーラシアの食べ物を2つあげ、それぞれの影響を1つずつ書く。', 'たとえば、ジャガイモはヨーロッパの人口がふえるのを支え、トウモロコシは中国やアフリカの人々を食べさせた。小麦はアメリカ大陸に広がり、砂糖の大農園はどれいにされた人の労働にたよった。', 'どの作物も、台所をこえた影響を持った。'],
        ['天然痘が、ヨーロッパの人よりアメリカ大陸の先住民をはるかに多く死なせたのはなぜか。', 'ヨーロッパの人は何百年もこの病気とともに暮らし、免疫のある人が多かった。アメリカ大陸の人々は一度もふれたことがなかった。', '免疫は、前にふれたことでつく。どちらかのグループが強いからではない。'],
        ['赤いキムチがふつうになったのは1700年代になってから。「伝統の」食べ物について、これは何を教えるか。', '伝統は見た目より新しいことがあり、世界の行き来から生まれたことが多い。', '「伝統」がいつ始まったかを問う。'],
        ['コロンブスは、1年に50そうの船にアヒをつめると書いた。この文は、彼の目的について何を示すか。', '後ろだての王たちをよろこばせる、もうかる品物をさがしていた。土地をおもに富の出どころと見ていた。', '書き手が何をほしがっていたかを読む。'],
        ['コロンブスの日誌は、ラス・カサスの要約でしか残っていない。歴史家がそれを気にするべきなのはなぜか。', 'ラス・カサスは、えらび、短くし、ときに言いかえた。いつもコロンブス自身のことばとはかぎらないので、要約した人の考えも大事になる。', '資料がどうやって手もとに来たかを知る。'],
        ['コロンブス交換はよかったか、悪かったか。かんたんな答えではたりないわけを説明する。', '新しい食べ物と人口の増加をもたらしたが、大量の死、征服、どれい制ももたらした。得たものと失ったものが、ちがう人々にかかった。', 'だれにとってよく、だれが代わりに払ったのかを問う。']],
      x: [['In 1600, farmers in Northern Europe begin to grow potatoes, which give much more food per field than grain. Over the next 200 years, what is the most likely large effect?', 'More food from the same land helps the population grow.', ['The population falls because potatoes are new.', 'Nothing changes, because food does not affect population.', 'Farmers stop growing any other crop worldwide.'], 'Crops from the Americas, such as potatoes and maize, raised food supply and supported population growth in Europe and Asia.']],
      xj: [['1600年、北ヨーロッパの農民がジャガイモを育て始める。ジャガイモは、同じ畑で穀物よりずっと多くの食べ物になる。その後200年で、いちばんありそうな大きな影響は？', '同じ土地からとれる食べ物がふえ、人口がふえるのを助ける。', ['ジャガイモが新しいので人口がへる。', '食べ物は人口に関係しないので、何も変わらない。', '世界中で農民がほかの作物を作らなくなる。'], 'ジャガイモやトウモロコシのようなアメリカ大陸の作物が、食べ物をふやし、ヨーロッパやアジアの人口の増加を支えた。']]
    },
    lhi13: {
      ...RD(src('Friedrich Engels, The Condition of the Working-Class in England in 1844 (translated by Florence Kelley Wischnewetzky), Introduction', 'フリードリヒ・エンゲルス『イギリスにおける労働者階級の状態』（フローレンス・ケリー英訳）序論（英語）', GB(17306), 53,
          'How does Engels describe the change from weaving at home to working in factories? Which details are facts, and which are his judgments?', 'エンゲルスは、家での機織りから工場の仕事への変化をどう書いているか。どこが事実で、どこが彼の判断か。'),
        src('Svante Arrhenius, Worlds in the Making (1908; translated by H. Borns), Chapter II, from "That the atmospheric envelopes limit the heat losses from the planets" to the end of the chapter', 'スヴァンテ・アレニウス『宇宙の成り立ち』（1908、ボーンズ英訳）第2章「大気の層が惑星の熱がにげるのをおさえることは」から章の終わりまで（英語）', GB(69022), 30,
          'What did Arrhenius predict about burning coal and the carbon dioxide in the air? Did he think the warming would be good or bad, and why?', 'アレニウスは、石炭を燃やすことと空気の二酸化炭素について、何を予測したか。あたたまることを、よいと考えたか悪いと考えたか。なぜか。'),
        tb('wh2', '6.3', 'Capitalism and the First Industrial Revolution', '6-3-capitalism-and-the-first-industrial-revolution', 28, 'Why did the Industrial Revolution begin in Britain? List three reasons.', '産業革命がイギリスで始まったのはなぜか。理由を3つ書く。'),
        tb('wh2', '10.2', 'Life in the Industrial City', '10-2-life-in-the-industrial-city', 32, 'What were living conditions like in early industrial cities? What reforms followed?', '初期の工業都市の暮らしはどんなようすだったか。そのあとにどんな改革が続いたか。')),
      px: [['Why are fossil fuels called "ancient sunlight"?', 'They formed from plants and tiny organisms that captured sunlight by photosynthesis millions of years ago; burning them releases that stored energy.', 'Energy can be stored for millions of years and released in seconds.'],
        ['One worker with a steam-powered machine could spin as much as many hand-spinners. What happened to hand-spinners, and what new jobs appeared?', 'Many lost income or moved into factories; new jobs appeared for factory workers, engineers, miners and railway workers.', 'New technology destroys some jobs and creates others, often for different people.'],
        ['The world population grew from about 1 billion (around 1800) to 8 billion (2022). Name two ways cheap energy helped.', 'For example, machines and fertilizer raised food production, and railways and ships moved food; industry also built water and sewer systems.', 'Energy is behind food, transport and health.'],
        ['In 1908 Arrhenius thought rising carbon dioxide might be good. Why might a scientist in cold Sweden think so, and what did he miss?', 'A warmer climate might bring better harvests in cold lands; he did not foresee how fast emissions would grow, or the harm from heat, sea-level rise and extreme weather.', 'Who benefits from a change depends on where you stand.'],
        ['Engels was a factory owner\'s son who criticized capitalism. How should that affect how we read his book?', 'He saw conditions first-hand, which is valuable, but he wrote to make a political case; check his claims against other sources.', 'Know the author\'s position, then weigh the evidence.'],
        ['Fossil fuels made modern life possible and now threaten it. Suggest one way to keep the benefits while reducing the harm.', 'For example, switch to low-carbon energy such as solar, wind or nuclear, use energy more efficiently, and electrify transport.', 'The goal is energy without the carbon, not a return to the past.']],
      pxj: [['化石燃料が「大昔の太陽の光」と呼ばれるのはなぜか。', '何百万年も前に、光合成で日の光をとりこんだ植物や小さな生きものからできたから。燃やすと、そのためたエネルギーが出る。', 'エネルギーは何百万年もためられ、数秒で出せる。'],
        ['蒸気の機械を使う一人の働き手が、手で糸をつむぐ多くの人と同じだけつむげた。手でつむぐ人はどうなり、どんな新しい仕事が生まれたか。', '多くの人が収入を失ったり工場に移ったりした。工場の働き手、技術者、鉱山の人、鉄道の人という新しい仕事ができた。', '新しい技術は、ある仕事をなくし、べつの仕事をつくる。それをになう人はちがうことが多い。'],
        ['世界の人口は、およそ10億人（1800年ごろ）から80億人（2022年）にふえた。安いエネルギーが助けたことを2つあげる。', 'たとえば、機械と肥料で食べ物の生産がふえ、鉄道と船で食べ物を運べた。工業は水道と下水も作った。', 'エネルギーは、食べ物・交通・健康のうしろにある。'],
        ['1908年、アレニウスは二酸化炭素がふえるのはよいことかもしれないと考えた。寒いスウェーデンの科学者がそう思ったのはなぜか。何を見落としたか。', 'あたたかい気候は、寒い国の収穫をよくするかもしれない。でも、排出がどれほど速くふえるか、暑さ・海面の上昇・はげしい天気の害は見通せなかった。', '変化でだれが得をするかは、どこに立っているかで変わる。'],
        ['エンゲルスは工場主のむすこで、資本主義を批判した。それは、彼の本の読み方にどうかかわるべきか。', '自分の目で見た点は価値がある。でも政治の主張のために書いたので、ほかの資料とくらべてたしかめる。', '書き手の立場を知ってから、証拠をはかる。'],
        ['化石燃料は今の暮らしを可能にし、今それをおびやかしている。よい点を残しながら害をへらす方法を1つあげる。', 'たとえば、太陽光・風力・原子力のような炭素の少ないエネルギーに切りかえる。エネルギーをむだなく使う。乗り物を電気にする。', 'めざすのは、炭素のないエネルギー。昔にもどることではない。']],
      x: [['A country begins burning much more coal to power its factories. Which long-term effect had Arrhenius already foreseen in 1908?', 'The carbon dioxide in the air would rise noticeably, warming the climate.', ['The air would lose all its oxygen within a year.', 'The Earth would quickly become colder.', 'Coal smoke would have no effect on the atmosphere.'], 'Arrhenius calculated that industry could change the air\'s carbon dioxide noticeably within a few centuries; it happened faster.']],
      xj: [['ある国が、工場を動かすために、ずっと多くの石炭を燃やし始める。アレニウスが1908年にすでに見通していた長い目での影響は？', '空気の二酸化炭素がはっきりふえ、気候があたたまる。', ['1年のうちに空気の酸素が全部なくなる。', '地球がすぐに寒くなる。', '石炭のけむりは大気に何の影響もない。'], 'アレニウスは、産業が数百年で空気の二酸化炭素をはっきり変えうると計算した。実際はもっと速く起きた。']]
    },
    lhi14: {
      ...RD(src('World Commission on Environment and Development, Our Common Future (1987), Overview "From One Earth to One World", from the beginning to the section "Sustainable Development"', '環境と開発に関する世界委員会『われら共有の未来』（1987）概要「1つの地球から1つの世界へ」、始めから「持続可能な開発」の節の前まで（英語）', 'http://www.un-documents.net/ocf-ov.htm', 22,
          'The overview begins with the view of Earth from space. How does it link that image to the crises it describes?', '概要は、宇宙から見た地球から始まる。その姿を、書かれている危機とどうつなげているか。'),
        src('IPCC, Climate Change 2023: Synthesis Report, Summary for Policymakers, sections A.1 and A.2', 'IPCC『気候変動2023：統合報告書』政策決定者向け要約、A.1とA.2（英語）', 'https://www.ipcc.ch/report/ar6/syr/downloads/report/IPCC_AR6_SYR_SPM.pdf', 20,
          'Find two statements marked "unequivocal" or "high confidence". What do they say about humans and warming?', '「疑う余地がない」や「確信度が高い」とある文を2つ見つける。人間とあたたまりについて、何を言っているか。'),
        tb('wh2', '15.2', 'Debates about the Environment', '15-2-debates-about-the-environment', 23, 'What different positions on the environment and development does the section describe?', 'この節は、環境と開発について、どんなちがう立場を書いているか。'),
        tb('bio', '44.5', 'Climate and the Effects of Global Climate Change', '44-5-climate-and-the-effects-of-global-climate-change', 20, 'How do scientists know past carbon dioxide levels and temperatures?', '科学者は、昔の二酸化炭素の量や気温を、どうやって知るのか。'),
        tb('bio', '47.3', 'Threats to Biodiversity', '47-3-threats-to-biodiversity', 21, 'Name the main human threats to biodiversity. Which is the largest?', '人間による、生物多様性へのおもなおびやかしをあげる。いちばん大きいのはどれか。'),
        qp('wh2', 15, 'application-and-reflection-questions', 15)),
      px: [['Why might a single photograph change how millions of people think, when numbers and reports had not?', 'Images are emotional and easy to grasp; seeing the Earth whole and small made its limits and fragility felt.', 'How information is shown affects how it is felt.'],
        ['What does "Anthropocene" mean, and why did geologists in 2024 decide not to make it an official unit?', 'It names an age in which humans are a planet-changing force; the committee rejected the formal unit, partly over how to fix a clear starting point, but did not deny the human impact.', 'A label being rejected is not the same as the facts being rejected.'],
        ['The IPCC uses words like "likely" and "high confidence". Why do careful scientists state how certain they are?', 'To be honest about the strength of the evidence, so readers can weigh each conclusion.', 'Stating uncertainty is a sign of care, not of weakness.'],
        ['The Brundtland report defined sustainable development as meeting today\'s needs without harming future generations\' ability to meet theirs. Give one choice that passes and one that fails this test.', 'For example, managed fishing with catch limits passes; catching fish faster than they can breed fails.', 'Turn a definition into a test you can apply.'],
        ['Big History ends with "What will we do with this power?" Answer in three sentences.', 'Answers vary. A strong answer names a specific power (energy, knowledge, technology), a risk, and one action.', 'The course ends with a question because the future is still open.'],
        ['Connect the course: name three earlier lectures that help explain the Anthropocene, and how.', 'For example, collective learning (knowledge keeps growing), farming (land use and population), and fossil fuels (energy and carbon dioxide).', 'The Anthropocene is the result of the whole story, not one event.']],
      pxj: [['数字や報告が変えられなかったのに、1枚の写真が何百万人もの考え方を変えたのはなぜか。', '写真は気持ちに届き、すぐにわかる。地球をまるごと小さく見ることで、その限りともろさが感じられた。', '情報の見せ方が、感じ方を変える。'],
        ['「人新世」とはどういう意味か。2024年に地質学者が正式な単位にしないと決めたのはなぜか。', '人間が惑星を変える力になった時代をさす。委員会は正式な単位にすることを退けた。はっきりした始まりの決め方が一因で、人間の影響を否定したわけではない。', '名前が退けられることは、事実が退けられることと同じではない。'],
        ['IPCC は「可能性が高い」「確信度が高い」のようなことばを使う。注意深い科学者が、どれだけたしかかを書くのはなぜか。', '証拠の強さについて正直であるため。読む人が、一つひとつの結論をはかれるように。', '不確かさを書くのは、弱さではなく注意深さのしるし。'],
        ['ブルントラント報告は、持続可能な開発を「未来の世代が自分たちの必要をみたす力をそこなわずに、今の必要をみたすこと」と定義した。このテストに合う選択と合わない選択を1つずつあげる。', 'たとえば、とる量を決めた漁業は合う。魚がふえるより速くとる漁業は合わない。', '定義を、使えるテストに変える。'],
        ['ビッグヒストリーは「この力で何をするのか」という問いで終わる。3文で答える。', '答えはいろいろ。よい答えは、具体的な力（エネルギー・知識・技術）、危険、そして1つの行動を言う。', '未来はまだ決まっていないから、この科目は問いで終わる。'],
        ['科目をつなげる：人新世を説明する助けになる前の講を3つあげ、どう助けるかを書く。', 'たとえば、みんなで学ぶ力（知識がふえ続ける）、農業（土地の使い方と人口）、化石燃料（エネルギーと二酸化炭素）。', '人新世は、1つのできごとではなく、物語全体の結果。']],
      x: [['A politician says, "Humans are too small to change the whole planet." Which reply best uses evidence from this course?', 'Human activity has raised carbon dioxide and global temperature, moved species across oceans and changed land on a planetary scale.', ['Only volcanoes can change the climate.', 'The planet is too big for anything to change it.', 'Only asteroids can cause big changes.'], 'The Anthropocene idea rests on measured, planet-wide changes caused by people.'],
        ['A news report says, "Scientists are still unsure whether humans are warming the planet." Based on the IPCC report, what is the best correction?', 'The IPCC states that it is unequivocal that human influence has warmed the atmosphere, ocean and land.', ['The IPCC says the planet is cooling.', 'The IPCC says warming is caused only by the Sun.', 'The IPCC has not studied this question.'], 'Some details of future change are uncertain, but the human cause of past warming is stated as unequivocal.']],
      xj: [['政治家が「人間は小さすぎて、惑星全体を変えることはできない」と言う。この科目の証拠をいちばんよく使った返事は？', '人間の活動は、二酸化炭素と世界の気温を上げ、生きものを海の向こうへ動かし、惑星の大きさで土地を変えてきた。', ['気候を変えられるのは火山だけ。', '惑星は大きすぎて、何も変えられない。', '大きな変化を起こせるのは小惑星だけ。'], '人新世の考えは、人間が起こした、測られた、惑星全体の変化にもとづく。'],
        ['ニュースが「人間が地球をあたためているのか、科学者はまだわからない」と言う。IPCC の報告から、いちばんよい直し方は？', 'IPCC は、人間の影響が大気・海・陸をあたためてきたことは「疑う余地がない」と書いている。', ['IPCC は、地球が冷えていると言っている。', 'IPCC は、あたたまりの原因は太陽だけだと言っている。', 'IPCC はこの問いを調べていない。'], 'これからの変化の細かい点には不確かさがあるが、これまでのあたたまりの原因が人間であることは「疑う余地がない」とされている。']]
    }
  };
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }; });
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  TW_EDF(ID, ED, map);
  TW_EDX(ID, ED, pick('x'), pick('xj'));
  TW_EDS(ID, ED, { finN: 30 });
  TW_EDG(ID, ED, [null, 'Explain what made humans different, and compare how farming and cities began in different places', null, 'Explain how fossil fuels changed life, and evaluate choices for a planet that humans now shape'],
    [null, '人間らしさを説明し、農業と町が各地でどう始まったかをくらべられる', null, '化石燃料が暮らしをどう変えたか説明し、人間が形づくる地球のための選択を評価できる']);   // 学習目標の言い方を上げる（2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
})();

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('his101', '2027-02', {
  "lhi1": { q: {
    4: "Their explosions ended the Big Bang and made the young universe cool down enough for the Earth to form."
  }, x: {
    0: "How old is the ring, and which volcano on Earth made the gold inside it long ago?",
    1: "Iron was made inside the Earth's hot core, and it rose up into our food and blood through volcanoes over millions of years.",
    2: "It burned up all of its iron and carbon very quickly, so nothing heavy is left inside it now."
  } },
  "lhi2": { q: {
    0: "Forgetting old ideas quickly so that each generation can start fresh on its own",
    2: "Better spears and stronger hunting tools",
    4: "Humans stopped using simple tools, so each new person had to invent everything alone."
  }, x: {
    1: "Both groups improve by exactly the same amount, because practice alone is what makes people better at puzzles."
  } },
  "lhi3": { q: {
    1: "Writing disappeared because people were too busy in the fields.",
    2: "Cities came long before farming and made people start growing food.",
    4: "People stopped trading with each other, so each family had to keep whatever it could grow alone."
  }, x: {
    0: "Farming made everyone equal, and fast growth always does the same today",
    1: "People stop storing food and go back to hunting, since the extra grain spoils too quickly to keep."
  } },
  "lhi4": { q: {
    1: "In the spring, at about the same time as the first plants",
    2: "It shows that humans are very old and were there from the start.",
    3: "Only the last week, since the most recent memories always feel the biggest",
    4: "It proves humans came first, before the stars and planets were made."
  }, x: {
    0: "Yes: they are both in December, so they must have lived at the same time and sometimes met each other.",
    1: "About 5 meters, roughly a tenth of the whole wall"
  } },
  "lhi5": { q: {
    0: "Large sea animals that pile up their shells over time",
    2: "It had no effect on life at all; it only changed the color of the sky.",
    3: "The planet has no water at all, so nothing can live there",
    4: "Humans and animals used it up as fast as it was made."
  }, x: {
    0: "We cannot say anything about oxygen, since no one was there to see",
    1: "Fresh air slowly leaked in through the glass of the jar, so the candle could burn again."
  } },
  "lhi6": { q: {
    0: "Gold coins and old dinosaur bones",
    1: "It is made only by dinosaurs, so it shows where they lived.",
    3: "Vote among famous scientists and accept whatever most of them decide"
  }, x: {
    0: "Decide that it must be from an asteroid, since that is the most famous explanation for such layers",
    1: "Some small mammals at that time really did eat dinosaur eggs, and fossils of them have been found, which proves that the slow-decline story is correct."
  } },
  "lhi7": { q: {
    1: "They already had metal tools, cars and written books.",
    2: "The cave was much too cold and dark for most of the visitors to enjoy.",
    4: "They show that humans already had large farms and kept many animals there."
  }, x: {
    0: "It must be a modern fake, since no one so long ago could have made such fine lines",
    1: "People lived in the darkest rooms because those rooms were the safest from wild animals."
  } },
  "lhi8": { q: {
    0: "It is made entirely of gold and silver from distant lands.",
    2: "Textbooks are always correct, so new finds should be ignored."
  }, x: {
    0: "Neither idea can ever be tested, so the question is not worth asking"
  } },
  "lhi9": { q: {
    0: "Love poems and songs written for kings and queens",
    1: "They were bored and wanted to write stories.",
    2: "It made people forget faster, since they stopped remembering.",
    3: "They will write poems about the snacks first, since people always write for fun before writing records",
    4: "He invented cuneiform and taught it to the whole city himself."
  }, x: {
    1: "Writing was invented only for poetry, myths and religious songs at the temple."
  } },
  "lhi10": { q: {
    1: "Rats did most of the farm work in the empty fields.",
    2: "Wages and power never change, whatever a disease does to people.",
    4: "Money had disappeared, so wages had to be paid in bread."
  }, x: {
    0: "Kings were not real people, so they could not change any history",
    1: "Blaming and expelling foreigners, since outsiders were thought to carry the plague"
  } },
  "lhi11": { q: {
    0: "A German Bible printed long ago with carved wooden blocks",
    1: "Europe had no paper at all, so printing was the only way to make books there.",
    3: "Printing did not matter anywhere, because most people in both places could not read at all",
    4: "Chinese books were much longer than European books, so more type was used."
  }, x: {
    0: "Only handwritten copies, made slowly and carefully by trained experts",
    1: "Korea had no paper at all, and Europe had many more temples where monks could set the metal type by hand every single day."
  } },
  "lhi12": { q: {
    0: "A large bank in Spain that lent money to the explorers who sailed west across the ocean to the Americas",
    2: "Nobody shared any food at all, so both sides went hungry for years.",
    3: "The menu is right, since chili peppers have always grown in Korea",
    4: "They had eaten too much of the new sugar, which weakened their bodies."
  }, x: {
    0: "Only whether it tastes good, since tasty crops always spread safely to new lands"
  } },
  "lhi13": { q: {
    0: "They come from the Moon and fall to Earth inside rocks, which then get buried underground.",
    2: "It makes food disappear from the shops and the oceans dry up.",
    3: "Use more steam engines, which are older, simpler and cheaper to run",
    4: "Coal glows brightly like the Sun when it burns, so the fire looks just like real sunlight."
  }, x: {
    0: "They had no benefits at all, and every factory ever built with them was simply a mistake from the start"
  } },
  "lhi14": { q: {
    1: "The age of the dinosaurs, long before any humans had existed",
    3: "Nothing, the headline is correct; the vote showed that humans have very little effect on Earth",
    4: "It made space travel cheap, so many more people could go and see the Earth."
  }, x: {
    0: "Which mall brand is the most popular in town, and how many shops and parking spaces it will have?",
    1: "Only asteroids and volcanoes can cause big changes to a whole planet, so humans are far too small to matter and should not worry about it.",
    2: "The IPCC says the planet is actually cooling, so the news is far too worried about human influence on climate."
  } }
}, {
  "lhi1": { q: {
    2: "磁力と風",
    3: "重力はいつも熱よりずっと弱く、ものの形を変えられない",
    4: "その爆発でビッグバンが終わり、宇宙が冷えて、地球がまわるのが速くなり、生命が生まれやすくなったから。"
  }, x: {
    0: "その指輪はいつごろ作られたのか、そしてどの火山が中の金をつくったのか？",
    1: "鉄は地球の熱い中心でつくられ、何百万年もかけて火山からわき上がり、土と食べ物を通って、わたしたちの血に入った。",
    2: "とても遠くにあるので、今の望遠鏡では、中にある炭素や鉄がよく見えないだけだから。"
  } },
  "lhi2": { q: {
    0: "古い考えを早く忘れ、どの世代も自分たちだけで一から新しく始めること",
    2: "よりよい槍と強い狩りの道具",
    4: "人間がかんたんな道具を使わなくなり、一人ひとりが全部を自分で考えるようになったから。"
  }, x: {
    0: "人が少ないほど一人ひとりがよく考えるので、前より速く技術がふえていく",
    1: "パズルがうまくなるのは練習の回数だけで決まるので、どちらのグループも同じだけよくなる。"
  } },
  "lhi3": { q: {
    2: "都市が農業よりずっと先にでき、都市の人が食べ物を育てはじめた。",
    3: "食べ物をさがして、村全体で毎週ちがう場所へ移動しなければならなくなる",
    4: "まだお金がなかったので、人びとがおたがいに品物を交換するのをやめ、それぞれの家族が自分の分だけを持ったから。"
  }, x: {
    0: "農業は全員を平等にしたので、速い成長も今の町の人をみな平等にする",
    1: "あまった穀物はすぐにくさるので、みんなが畑をやめて狩りにもどる。"
  } },
  "lhi4": { q: {
    1: "春、地球で最初の植物が生えたのと同じころ",
    2: "人間がとても古く、宇宙のはじまりからずっとそこにいたことを示している。",
    3: "最後の1週間だけ。いちばん最近の思い出ほど、いつも大きく感じるから",
    4: "宇宙を実際よりずっと若く見せて、長い時間を短く感じさせるから。"
  }, x: {
    0: "はい。どちらも同じ12月にいるので、同じ時代に生きていて、ときどき出会っていた",
    1: "およそ5センチ。手のひらくらいの長さ"
  } },
  "lhi5": { q: {
    0: "何千年も岩にぶつかり続けて形を作った海の波",
    2: "海と空の色を変えただけで、生きものには何の影響もなかったから。",
    3: "その惑星には水がまったくないので、どんな生きものもそこにはいない"
  } },
  "lhi6": { q: {
    0: "金貨と、大きな恐竜の古い骨のかけら",
    1: "どの岩にも同じだけあるので、層の年代を測りやすいから。",
    3: "あまりにおどろくような考えなので、証拠を見る前にすぐに退ける"
  }, x: {
    0: "どの説明がいちばん好きかを周りの人に聞いて、いちばん多かったものに決める",
    1: "小さな恐竜やほにゅう類もいて、卵を食べるほにゅう類がいたことが化石から分かっている。だから、ゆっくり絶滅したという説明が正しい。"
  } },
  "lhi7": { q: {
    1: "何も想像できず、見たものをそのままうつしただけだった。",
    2: "絵の一部がぬすまれ、外国でこっそり売られてしまったから。",
    3: "寺を永遠に閉じて、だれにも何も見せないようにし、写真も残さない"
  }, x: {
    0: "肉や魚を切るための、ふつうの毎日の台所の道具だった",
    1: "絵は、水が岩を流れるうちにぐうぜんできたもので、人が描いたものではない。"
  } },
  "lhi8": { q: {
    0: "すべてが遠い国から運ばれた金と銀でできていること。",
    2: "教科書はいつも正しいので、新しい発見はみな無視してよい。"
  }, x: {
    0: "ひとりめの考えが正しいと、もうはっきりと証明されている"
  } },
  "lhi9": { q: {
    0: "王と王妃にささげた美しい恋の詩",
    1: "たいくつで、楽しい物語を書いて、みんなで読み合いたかったから。",
    2: "数を数えることだけに使われ、知識はひとつも残らなかった。",
    3: "まず、みんなで好きなおやつについての詩を書きはじめる",
    4: "ウルクの町を治めた、いちばん有名で強い王だったから。"
  } },
  "lhi10": { q: {
    1: "ネズミが畑の仕事をたくさん手伝ってくれるようになったから。",
    2: "疫病は多くの人の命をうばっても、社会のしくみにはまったく影響しない。",
    4: "国じゅうからお金がすっかり消えてしまい、はらえなくなったから。"
  } },
  "lhi11": { q: {
    0: "ほった木の板で刷られた、ドイツでいちばん古い手書き風の聖書",
    3: "印刷はどこでも大事ではなかった。どちらの国でも、ほとんどの人が字を読めなかったから",
    4: "中国の本がヨーロッパの本よりずっと長く、ページが多かったから。"
  }, x: {
    0: "読むのは役人だけに許し、写しのまちがいを前もって防ぐ",
    1: "金属活字は、アジアのどのことばにも使うことができず、しかも韓国では紙がとても高くて、本を作るお金がなかったから。"
  } },
  "lhi12": { q: {
    0: "スペインとアメリカ大陸のあいだで、大きな船で運んだ金と銀だけを取引したこと",
    2: "トマトがヨーロッパに着くと、なぜか毒に変わってしまった。",
    3: "メニューは正しい。トウガラシは2000年前から、ずっと韓国の畑で育っていたから",
    4: "新しく来たさとうを食べすぎて、体がとても弱ってしまったから。"
  }, x: {
    0: "おいしいかどうかだけ。おいしい作物は、いつも安全に新しい土地へ広がるから"
  } },
  "lhi13": { q: {
    0: "月の岩から来て、地面のふかいところにうまったものだから。",
    2: "食べ物がなくなり、海の水がかわいてしまうこと。",
    3: "古くてかんたんで安い蒸気機関を、工場でもっとたくさん使う",
    4: "工場の蒸気機関が石炭を燃やすときに、太陽のように明るい新しい光を作るから。"
  }, x: {
    0: "問題はまったくなく、人類にとっては、いつもいいことだけをずっともたらしてきた"
  } },
  "lhi14": { q: {
    1: "人間が生まれるよりずっと前の、恐竜の時代",
    3: "人新世はもう正式な区分になったので、見出しが言っていることは逆になっている",
    4: "月が青いことをはじめて示し、世界じゅうの人びとをおどろかせたから。"
  }, x: {
    0: "湿地の写真は何枚あるか？モールには店がいくつ入り、駐車場は車何台分あるのか？",
    1: "地球の気候を変えられるのは火山と小惑星だけで、人間の活動は小さすぎて、惑星全体の変化とはまったく関係がない。",
    2: "IPCC はこの問いをまだ調べておらず、人間の影響についてはっきりした答えを何も出していない。"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('his101', '2027-02', {
  "lhi1": {"now":["A phone's metal, a ring's gold and the iron in your blood are all part of what you touch every day.","Those atoms were made in old stars and exploded supernovas. Big History still links your body to the history of the universe."],"nowj":["スマホの金属、指輪の金、血の中の鉄に、毎日ふれている。","その原子は昔の星や超新星の爆発で作られた。ビッグヒストリーは今も、自分の体を宇宙の歴史につなぐ。"]},
  "lhi4": {"now":["News says an empire lasted \"a long time\" or a company is \"old\", and you try to picture it.","Shrinking time to one calendar year still helps. On that scale all human history is the last seconds, so scale changes how big things look."],"nowj":["ニュースで「長く続いた帝国」「古い会社」と聞き、どのくらいかを想像する。","時間を1年のカレンダーに縮めると今もわかりやすい。その目盛りでは人の歴史は最後の数秒で、目盛りが大きさの感じ方を変える。"]},
  "lhi5": {"now":["Every breath you take today has oxygen in it, even indoors in a city.","That oxygen began with tiny microbes in shallow seas billions of years ago. Small living things can still change a whole planet over time."],"nowj":["都会の部屋の中でも、毎回の息に酸素が入っている。","その酸素は何十億年も前、浅い海の小さな微生物から始まった。小さな生き物が長い時間で星全体を変えることは今も起こりうる。"]},
  "lhi6": {"now":["Space agencies track asteroids and in 2022 tested pushing one off course with a spacecraft.","One rock from space ended the dinosaurs and opened the way for mammals. A rare event can still reshape life, so people now watch the sky."],"nowj":["宇宙機関は小惑星を見はり、2022年には探査機で小惑星の進路をずらす実験をした。","宇宙からの1つの石が恐竜を終わらせ、ほ乳類に道をひらいた。まれな出来事は今も生き物を作りかえうるので、人は空を見はる。"]},
  "lhi2": {"now":["You look up how to fix a bike in a video someone else made years ago.","Humans pile up knowledge and pass it on, so each generation starts where the last one stopped. Collective learning still makes us different."],"nowj":["何年も前にだれかが作った動画で、自転車の直し方を調べる。","人は知識を積み重ねて渡すので、次の世代は前の世代の続きから始められる。集団で学ぶ力が今も人間を特別にしている。"]},
  "lhi7": {"now":["A famous cave is closed to visitors, and people see a copy built nearby instead.","Old cave paintings show that people made art and shared stories long ago. People still protect such places because breath and light can damage them."],"nowj":["有名な洞窟は見学禁止で、人々は近くに作られた複製を見る。","古い洞窟の絵は、大昔から人が絵をかき物語を分け合ったことを示す。息や光で傷むので、人は今もそうした場所を守る。"]},
  "lhi8": {"now":["People travel far to festivals, concerts and religious sites and meet strangers there.","Göbekli Tepe suggests gatherings and shared beliefs may have come before farming. Shared meaning still pulls people together in big groups."],"nowj":["人は遠くの祭り、コンサート、聖地まで出かけ、知らない人と出会う。","ギョベクリ・テペは、集まりと共通の信仰が農業より先だったかもしれないと示す。共通の意味は今も人を大きな集団に引き寄せる。"]},
  "lhi3": {"now":["A supermarket in a big city is full of food that a few farmers grew far away.","Farming made extra food, which let cities, jobs and rulers appear. A food surplus still lets most people do work other than growing food."],"nowj":["大都会のスーパーは、遠くの少しの農家が育てた食べ物でいっぱいだ。","農業が食べ物の余りを生み、都市や仕事や支配者が生まれた。食べ物の余りは今も、多くの人が農業以外の仕事をすることを可能にする。"]},
  "lhi9": {"now":["A shop's records, an online receipt and a bank app keep track of who owes what.","The first writing in Uruk was used to count goods and debts. Writing still often begins with keeping records that people can trust."],"nowj":["お店の記録、ネットの領収書、銀行アプリが、だれが何を借りているかを記録する。","ウルクの最初の文字は、品物と借りを数えるために使われた。書くことは今も、人が信じられる記録から始まることが多い。"]},
  "lhi11": {"now":["A new technology is credited to one famous company, though others built it earlier.","Jikji was printed with metal type before Gutenberg, but Gutenberg's press spread faster. Who spreads an idea still often matters as much as who was first."],"nowj":["新しい技術が有名な1社の手柄とされるが、実は他の人が先に作っていた。","直指はグーテンベルクより先に金属活字で刷られたが、広まったのはグーテンベルクの印刷機だった。だれが広めるかは今も、だれが最初かと同じくらい大事なことが多い。"]},
  "lhi10": {"now":["After a pandemic, some workers ask for higher pay and more flexible jobs.","After the Black Death, fewer workers meant higher wages and weaker old rules. A big shock to population can still shift power between workers and owners."],"nowj":["パンデミックのあと、給料の上げや柔軟な働き方を求める人が出る。","黒死病のあと、働き手が減って賃金が上がり、古い決まりが弱まった。人口への大きな打撃は今も、働く人と持つ人の力関係を動かしうる。"]},
  "lhi12": {"now":["A Korean meal with red chili kimchi sits next to potatoes and corn from the Americas.","The Columbian Exchange moved plants, animals and diseases between continents. Foods we call traditional are still often products of global trade."],"nowj":["赤いトウガラシのキムチと、アメリカ大陸から来たジャガイモやトウモロコシが同じ食卓にある。","コロンブス交換は植物、動物、病気を大陸の間で動かした。伝統的と呼ぶ食べ物も、今も世界の交易から生まれたものが多い。"]},
  "lhi13": {"now":["Electricity bills, gas prices and debates about climate change are in the news.","Fossil fuels are stored ancient sunlight, and burning them powered modern life. Energy choices still shape both the economy and the climate."],"nowj":["電気代、ガソリン代、気候変動の議論がニュースに出る。","化石燃料はたくわえられた大昔の太陽の光で、それを燃やして近代の暮らしが動いた。エネルギーの選び方は今も経済と気候の両方を形づくる。"]},
  "lhi14": {"now":["A satellite photo shows wildfire smoke crossing borders between countries.","Earthrise showed Earth as one small shared home. Seeing the whole planet still helps people think about problems no single country can solve."],"nowj":["衛星写真で、山火事の煙が国境をこえて広がるのが見える。","「地球の出」は地球を1つの小さな共通の家として見せた。星全体を見ることは今も、1つの国では解けない問題を考える助けになる。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('his101', '2027-02', {
  "lhi1": {"1":["A science museum poster says \"you are made of star dust.\" What does this mean?","The elements in our bodies came from old stars.",["Humans can live in space.","Stars are made of people.","Dust falls from the sky every day."],"The carbon and oxygen in our bodies were made in stars that died before the Earth existed, so we are literally built from their remains."],"2":["Imagine a cloud of gas in space slowly clumping into a new star. What pulls the gas together?","Gravity",["Wind","Fire","Water"],"Gravity pulls matter together. Clouds of gas collapsed under their own weight until they became hot enough to shine."]},
  "lhi4": {"4":["A teacher shrinks the 13.8-billion-year history of the universe into one calendar year. Why does this help students understand time?","Huge numbers are hard to feel, but a year is a scale we know well.",["It makes the universe younger.","It shows the exact date of each event.","It proves humans came first, before the stars and planets were made."],"People cannot feel the difference between a million and a billion years. Turning it into days and minutes gives us a sense of scale."]},
  "lhi6": {"1":["A geologist finds a thin layer rich in iridium in a cliff. Why would this suggest an asteroid impact?","It is common in asteroids but rare on Earth’s surface.",["It is made only by dinosaurs, so it shows where they lived.","It is found in every rock.","It comes from volcanoes only."],"Iridium is rare at Earth’s surface but common in asteroids, so a big spike suggests something came from space."],"4":["A huge volcanic eruption fills the sky with ash, and the next summer is cooler. Why did the asteroid impact cool the planet in a similar way?","Dust and gases blocked sunlight.",["It moved the Earth farther from the Sun.","It brought ice from space.","It stopped the Earth from turning."],"The impact threw dust and gases high into the sky. With less sunlight reaching the ground, the Earth cooled and plants and food chains collapsed."]},
  "lhi2": {"1":["A chimpanzee finds a new way to crack nuts, but the trick disappears when she dies. Why can a discovery like this be lost?","It cannot be shared and passed down in detail.",["Chimpanzees never discover anything.","Other chimpanzees hide it.","It is written down wrong."],"Without detailed language to share and store it, a clever discovery can disappear with the one who made it."]},
  "lhi9": {"1":["Imagine a village growing into a city of thousands who trade grain and sheep every day. Why would such a city need writing?","Cities had grown too large for memory alone.",["They were bored and wanted to write stories.","A king ordered it for fun.","They wanted to send emails."],"When cities grew large, too many goods and people had to be tracked for memory alone."]}
}, {
  "lhi1": {"1":["科学館のポスターに「あなたは星くずでできている」とある。これはどういう意味？","からだの元素は昔の星から来た。",["人は宇宙で暮らせる。","星は人でできている。","毎日空からちりが落ちてくる。"],"からだの炭素や酸素は、地球ができる前に死んだ星の中でつくられた。だから、わたしたちは文字どおり星の残りからできている。"],"2":["宇宙のガスの雲が、ゆっくり集まって新しい星になるところを考える。ガスを集めるのは何？","重力",["磁力と風","火","水"],"重力はものを引き寄せる。ガスの雲が自分の重さでちぢみ、光るほど熱くなって星になった。"]},
  "lhi4": {"4":["先生が、138億年の宇宙の歴史を1年のカレンダーに縮める。これが時間の理解を助けるのはなぜ？","大きな数は感じにくいが、1年はよく知っている大きさだから。",["宇宙を実際よりずっと若く見せて、長い時間を短く感じさせるから。","できごとの正確な日を示すから。","人間が最初だったと示すから。"],"人は100万年と10億年のちがいを感じられない。それを日や分にすると、大きさの感覚がつかめる。"]},
  "lhi6": {"1":["地質学者が、崖にイリジウムの多い薄い層を見つける。これが小惑星の衝突を示すのはなぜ？","小惑星には多いが、地球の表面ではめずらしいから。",["恐竜が作るものだから。","どの岩にも同じだけあるので、層の年代を測りやすいから。","火山からだけ出るから。"],"イリジウムは地球の表面ではめずらしいが、小惑星には多い。だから急にふえていれば、宇宙から来たものが考えられる。"],"4":["巨大な噴火で空が灰でおおわれ、次の夏が涼しくなる。小惑星の衝突が同じように地球を冷やしたのはなぜ？","ちりやガスが日光をさえぎったから。",["地球を太陽から遠ざけたから。","宇宙から氷を運んだから。","地球の回転を止めたから。"],"衝突でちりやガスが空高く舞い上がった。地面に届く日光がへり、地球は冷え、植物と食べ物のつながりがくずれた。"]},
  "lhi2": {"1":["チンパンジーが木の実を割る新しい方法を見つけたが、死ぬとその技は消える。こうした発見が消えてしまうのはなぜ？","くわしく伝えて受け継ぐことができないから。",["チンパンジーは何も発見しないから。","ほかのチンパンジーがかくすから。","まちがって書かれるから。"],"くわしく伝えて残す言葉がなければ、かしこい発見も、見つけた本人と一緒に消えてしまう。"]},
  "lhi9": {"1":["村が、毎日穀物や羊を取引する何千人もの町に育つとする。そうした町に文字が必要になるのはなぜ？","町が大きくなりすぎて、記憶だけではたりなくなったから。",["たいくつで、楽しい物語を書いて、みんなで読み合いたかったから。","王さまが遊びで命じたから。","メールを送りたかったから。"],"町が大きくなると、記憶だけでは追いきれないほどのものと人を記録する必要が出た。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('his101', '2027-02', {"lhi6":{"0":["Iridium is rare on Earth's surface but common in asteroids. A thin clay layer laid down exactly when the dinosaurs vanished holds far more iridium than normal rock. What does this point to?","A large asteroid may have hit Earth at that moment.",["Dinosaurs ate iridium.","The clay formed slowly over millions of years, long after the dinosaurs were gone.","Early humans mined iridium."],"Luis and Walter Alvarez reasoned that so much iridium, at exactly that time, most likely came from a huge asteroid impact."]}}, {"lhi6":{"0":["イリジウムは地球の表面では少ないが、小惑星には多い。恐竜が消えたちょうどその時にできた薄い粘土の層に、ふつうの岩よりずっと多いイリジウムがある。これは何を指している？","その時、大きな小惑星が地球にぶつかったのかもしれない。",["恐竜がイリジウムを食べた。","粘土は恐竜がいなくなったずっとあとに、何百万年もかけてゆっくりできた。","昔の人がイリジウムをほった。"],"ルイスとウォルターのアルバレス親子は、ちょうどその時の多くのイリジウムは、大きな小惑星の衝突から来たと考えた。"]}});
