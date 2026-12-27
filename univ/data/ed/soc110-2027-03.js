/* SOC 110 社会学入門 2027年3月版（2026-12-12、授業の物差し「全科目を95%に」の3月版の2つめ。
   1月版・2月版がなかった科目なので、PHI 101 の1月版（なぜ・問い・初見・書く課題）と2月版（講の課題・期末30）を1つの版で入れる）。
   12月版から変えるもの（合格線・本文（物語）は同じ）：
   ・どの問いにも「なぜ」（w / wj）。各講に2問足して5問（q / qj。1問は「なぜ」を問う問い、1問は初めて見る場面で使う問い）
   ・期末だけの初見の問いを各講2つ（lso1・lso14 は3つ）＝30（x / xj。練習には出ない）。期末は30問
   ・ためしてみよう（tr）と見本の答え（tm）、講ごとの原典（refs）
   ・学習目標の2つめと4つめの言い方を上げる（TW_EDG。2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
   ・講の課題：📜 原典（Sumner『フォークウェイズ』1906・Veblen『有閑階級の理論』1899 の7章・Emily Post『エチケット』1922 の5章・
     Engels『イギリスにおける労働者階級の状態』1845・F. ルーズベルトの最初の就任演説 1933・ILO 若者の雇用 2024・
     連邦準備制度理事会の SVB の検証 2023・Chetty ら 2016・Bertrand と Mullainathan 2004（J-PAL の要約）・Quillian ら 2017・Du Bois『黒人のたましい』1903・
     ノーベル経済学賞 2023（Goldin）・Kleven ら 2019・Gilman『女性と経済』1898・Lager ら 2024・Taylor『科学的管理法』1911・Ford『わが一生と事業』1922・
     Riis『向こう半分の人々の暮らし』1890・Cheonggyecheon の事例（Landscape Architecture Foundation）・Granovetter 1973・
     キング研究所と米国国立公文書館のモンゴメリーのバス・ボイコット・McCambridge ら 2014・Levitt と List 2011・Tocqueville『アメリカのデモクラシー』2巻・WHO 社会的つながり委員会 2025）
     と 📘 教科書（OpenStax の Introduction to Sociology 3e と Principles of Macroeconomics 3e。どれも CC BY。節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて題を確かめた（PMC の論文は Europe PMC で題を確かめた）。分は語数からの見積もり（教科書は約150語/分、
     今の論文は約130語/分、古い原典は約120語/分、昔の活字の原典は約100語/分、章末の問いは10分）。原典と教科書は英語。 */
(() => {
  const ID = 'soc110', ED = '2027-03', PM = 10;
  const BK = {
    soc: ['Introduction to Sociology 3e', '『Introduction to Sociology 3e』', 'introduction-sociology-3e'],
    mac: ['Principles of Macroeconomics 3e', '『Principles of Macroeconomics 3e』', 'principles-macroeconomics-3e']
  };
  const OS = b => 'https://openstax.org/books/' + BK[b][2] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax${BK[b][1]} ${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = { 'section-quiz': 'Section Quiz', 'short-answer': 'Short Answer', 'review-questions': 'Review Questions', 'critical-thinking-questions': 'Critical Thinking Questions' };
  const RQ = {
    'section-quiz': ['Answer every question before you look anything up; then check your answers with the Answer Key at the end of the book and reread the section for each one you missed.', 'まず何も見ずに全部答え、本の最後の Answer Key で答え合わせをし、まちがえた問いの節を読み直す。'],
    other: ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。']
  };
  const qp = (b, ch, kind, m) => { const r = RQ[kind] || RQ.other; return [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, r[0], 'tb'],
    [`OpenStax${BK[b][1]} 第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, r[1], 'tb']]; };
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const PMC = n => 'https://pmc.ncbi.nlm.nih.gov/articles/PMC' + n + '/';
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const AEA = d => 'https://www.aeaweb.org/articles?id=' + d;
  const D = {
    lso1: {
      w: ['Jennifer led every year from 1970 to 1984: millions of separate, private choices added up to one national pattern.',
        'Names spread like fashions: once a name is everywhere it feels ordinary, so later parents move on, with no advertising needed.',
        'Tastes are learned from the people around us, so even a free choice carries the mark of a social pattern.'],
      wj: ['1970年から1984年まで毎年1位だった。何百万もの別々の、個人的な選択が、国全体の1つのパターンになった。',
        '名前は流行のように広がる。どこにでもある名前はふつうに感じられ、次の親は別の名前に移る。広告は要らない。',
        '好みはまわりの人から学ぶ。だから自由な選択にも、社会のパターンのしるしがある。'],
      q: [['Why did Jennifer fade after being the top girls’ name for 15 years?', 'Once it was everywhere it felt ordinary, so new parents looking for a fresh name chose others', ['A law banned the name', 'Parents forgot how to spell it', 'Advertising for the name stopped'], 'In Lieberson’s fashion cycle, popularity itself makes a name feel common, which pushes the next parents away.'],
        ['In two years, many new cafés in Kai’s neighborhood open with the same white walls and wooden tables, though no company owns them all. How would Durkheim describe this?', 'As a social fact: a real, measurable pattern that no single owner controls', ['As pure chance with no cause', 'As the plan of one secret designer', 'As something sociology cannot study'], 'Durkheim’s social facts are group patterns that can be counted and that press on each person from outside.']],
      qj: [['ジェニファーが15年間1位だったあと、すたれたのはなぜ？', 'どこにでもある名前になってふつうに感じられ、新しさを求める親が別の名前を選んだから', ['法律でその名前が禁止されたから', '親がつづりを忘れたから', 'その名前の広告が止まったから'], 'リーバーソンの流行のサイクルでは、人気そのものが名前をありふれたものにし、次の親を遠ざける。'],
        ['2年のあいだに、カイの町で、白いかべと木のテーブルの同じようなカフェがいくつも開きました。同じ会社の店ではありません。デュルケームならどう説明する？', '社会的事実。だれか1人がコントロールしているのではない、本物の、はかれるパターン', ['原因のないまったくの偶然', 'ひとりの秘密のデザイナーの計画', '社会学では調べられないもの'], 'デュルケームの社会的事実は、数えられる集団のパターンで、外から一人ひとりに力をおよぼす。']],
      x: [['A name that was very common among babies 20 years ago is now rare among newborns, though nothing bad happened to it. Which explanation fits Lieberson’s research best?', 'A fashion cycle: the name spread, became common and then felt ordinary to new parents', ['A government ban', 'Parents stopped liking all names', 'The name became too hard to write'], 'Names rise and fall like fashions, driven by how common they feel.'],
        ['Which of these is the clearest example of a social fact in Durkheim’s sense?', 'The marriage rate of a country, which stays fairly steady from year to year', ['One person’s favorite color', 'A dream you had last night', 'The words of a private diary'], 'A social fact belongs to a group, can be measured, and no single person controls it.'],
        ['Mina says, "Statistics about society can’t tell me anything about my own choices." What is the best sociological reply?', 'They do not decide your choice, but they show the patterns that shape your options and tastes', ['Statistics decide everything you do', 'Your choices have nothing to do with other people', 'Only famous people follow patterns'], 'Sociology looks for patterns that shape choices without fully deciding them.']],
      xj: [['20年前の赤ちゃんにはとても多かった名前が、今の新生児にはほとんどいません。何か悪いことが起きたわけではありません。リーバーソンの研究にいちばん合う説明は？', '流行のサイクル。名前が広がり、ありふれて、新しい親にはふつうに感じられるようになった', ['政府が禁止した', '親がどんな名前も好きでなくなった', '名前が書きにくくなった'], '名前は、どれだけありふれて感じられるかによって、流行のように上がり下がりする。'],
        ['デュルケームの言う社会的事実の、いちばんはっきりした例は？', 'ある国の結婚の率。年によってあまり変わらない', ['ひとりの好きな色', 'ゆうべ見た夢', '人に見せない日記のことば'], '社会的事実は、集団のもので、はかれて、だれか1人がコントロールしていない。'],
        ['ミナは「社会の統計は、わたしの選択について何も教えてくれない」と言います。社会学からのいちばんよい返事は？', '統計があなたの選択を決めるのではないが、選べるものや好みを形づくるパターンを見せてくれる', ['統計があなたのすることを全部決める', 'あなたの選択はほかの人とまったく関係ない', 'パターンにしたがうのは有名人だけ'], '社会学は、選択を完全には決めないが形づくるパターンをさがす。']],
      f: { tr: 'Look up the ten most popular baby names in your country for the year you were born and for last year. Write three sentences: what changed, one name that rose or fell, and one social reason that might explain it.',
        trj: '自分の国で、自分が生まれた年と去年の、赤ちゃんの名前の上位10をしらべる。3文書く：何が変わったか、上がった名前か下がった名前を1つ、それを説明できそうな社会の理由を1つ。',
        tm: 'In my birth year the list was full of names with traditional meanings, while last year’s list has many short names that are easy to say in other languages. One name I knew from my class has dropped out of the top ten completely. A possible reason is that parents now imagine their children studying or working abroad, so names that travel well feel fresh.',
        tmj: '自分が生まれた年の上位には、昔からの意味をもつ名前が多かったが、去年の上位には、外国語でも言いやすい短い名前が多い。クラスにいた名前の1つは、上位10から完全に消えた。考えられる理由は、親が子どもの留学や外国での仕事を思いえがくようになり、外国でも通じる名前が新しく感じられること。',
        refs: ['Stanley Lieberson, A Matter of Taste: How Names, Fashions, and Culture Change (2000)', 'Émile Durkheim, The Rules of Sociological Method (1895)'] },
      ...RD(src('William Graham Sumner, Folkways (1906), §§1–3 "Definition and mode of origin of the folkways", "The folkways are a societal force", "Folkways are made unconsciously"', 'ウィリアム・グレアム・サムナー『フォークウェイズ』（1906年）1〜3節「フォークウェイズの定義と生まれ方」「社会の力」「知らないうちに作られる」（英語）', GB(24253), 12,
          'Sumner says folkways are made "unconsciously". Find his explanation and connect it to the Jennifer story in three sentences.', 'サムナーは、フォークウェイズは「知らないうちに」作られると言う。その説明を見つけ、ジェニファーの話と3文で結びつける。'),
        src('Thorstein Veblen, The Theory of the Leisure Class (1899), Chapter VII "Dress as an Expression of the Pecuniary Culture", first half', 'ソースティン・ヴェブレン『有閑階級の理論』（1899年）7章「お金の文化の表れとしての服」前半（英語）', GB(833), 25,
          'Why, according to Veblen, does fashion keep changing? Do you think his reason also explains baby names? Give one way they are alike and one way they differ.', 'ヴェブレンによると、流行が変わり続けるのはなぜか。その理由は赤ちゃんの名前にも当てはまると思うか。似ている点とちがう点を1つずつ。'),
        tb('soc', '1.1', 'What Is Sociology?', '1-1-what-is-sociology', 8, 'Write the book’s definition of sociology in your own words, and give one example of a pattern from your own daily life.', '本の社会学の定義を自分のことばで書き、自分の毎日からパターンの例を1つあげる。'),
        tb('soc', '1.2', 'The History of Sociology', '1-2-the-history-of-sociology', 22, 'What did Durkheim mean by social facts, and why did he study suicide rates to show them?', 'デュルケームの社会的事実とは何か。それを示すのに自殺の率を調べたのはなぜか。'),
        tb('soc', '3.3', 'High, Low, Pop, Sub, Counter-culture and Cultural Change', '3-3-high-low-pop-sub-counter-culture-and-cultural-change', 13, 'How do new tastes spread through a culture? Use one term from the section to describe how a fashion spreads.', '新しい好みは文化の中をどう広がるか。節の用語を1つ使って、流行の広がり方を説明する。'),
        tb('soc', '5.3', 'Agents of Socialization', '5-3-agents-of-socialization', 17, 'List the agents of socialization. Which one most shaped your own tastes in clothes or music? Explain.', '社会化の担い手をあげる。服や音楽の好みをいちばん形づくったのはどれか。説明する。'),
        qp('soc', 1, 'section-quiz', 10)),
      px: [['What is a social fact? Give one example that is not in the lecture.', 'A pattern of a group that can be measured and that no single person controls, such as the average age at first marriage in a country.', 'Durkheim’s point: such patterns are real and press on people from outside.'],
        ['Explain the fashion cycle of names in three steps.', 'A name is heard and feels fresh; more parents choose it; once it is everywhere it feels ordinary, so new parents avoid it.', 'Popularity itself drives the later fall.'],
        ['Sumner says folkways are made unconsciously. What does that mean?', 'No one plans them; they grow out of many people’s repeated small actions and later feel natural.', 'This matches the Jennifer story: no one decided it.'],
        ['Name one way your own taste in clothes, music or food was shaped by the people around you.', 'For example: I started liking a kind of music because my older cousins played it at every family gathering.', 'Family and friends are agents of socialization.'],
        ['Why would a sociologist rather study 10,000 births than one family’s choice?', 'Patterns only appear when you look at many cases; one family’s choice can have private reasons.', 'Social facts are group-level facts.'],
        ['Does "choices follow patterns" mean people are not free? Answer in two sentences.', 'No. People still choose, but they choose from options and tastes that society has shaped.', 'Sociology adds the pattern to the person; it does not remove the person.']],
      pxj: [['社会的事実とは何か。講に出てこない例を1つあげる。', '集団のパターンで、はかれて、だれか1人がコントロールしていないもの。たとえば、ある国の初婚の平均年齢。', 'デュルケームの要点は、そういうパターンは本物で、外から人に力をおよぼすこと。'],
        ['名前の流行のサイクルを3つの段階で説明する。', '名前を耳にして新しく感じる。多くの親が選ぶ。どこにでもあるとふつうに感じられ、新しい親はさける。', '人気そのものが、あとの下がり方を生む。'],
        ['サムナーは、フォークウェイズは知らないうちに作られると言う。どういう意味か。', 'だれも計画しない。多くの人がくり返す小さな行動から育ち、あとで自然に感じられるようになる。', 'ジェニファーの話と同じで、だれも決めていない。'],
        ['自分の服・音楽・食べ物の好みが、まわりの人に形づくられた例を1つあげる。', 'たとえば、親せきの年上のいとこたちが集まるたびにかけていた音楽を、好きになった。', '家族や友だちは社会化の担い手。'],
        ['社会学者が、1つの家族の選択より1万人の出生を調べたがるのはなぜか。', 'パターンは多くの例を見てはじめて見える。1つの家族の選択には個人の理由があるかもしれない。', '社会的事実は集団のレベルの事実。'],
        ['「選択はパターンにしたがう」なら、人は自由ではないのか。2文で答える。', 'そうではない。人は選ぶが、社会が形づくった選択肢と好みの中から選ぶ。', '社会学は人にパターンを足すのであって、人を消すのではない。']]
    },
    lso2: {
      w: ['Mills named the habit of linking one life to the history and society around it the sociological imagination.',
        'When millions lose work at once, no amount of personal effort explains it; the cause lies in the economy and how society is organized.',
        'Seeing the pattern does not erase personal effort; it adds the wider causes that one person cannot change alone.'],
      wj: ['ひとりの人生を、そのまわりの歴史と社会に結びつけて見る習慣を、ミルズは社会学的想像力と呼んだ。',
        '何百万人もが同時に仕事を失うとき、本人の努力では説明できない。原因は経済と社会のしくみにある。',
        'パターンを見ても、本人の努力が消えるわけではない。ひとりでは変えられない広い原因を足して見るだけ。'],
      q: [['Why did Mills say that 15 million unemployed people in a nation of 50 million is a public issue, not a set of personal troubles?', 'So many people at once cannot be explained by each person’s skills or effort; the cause lies in the economy and society', ['Because the number was a secret', 'Because each person was lazy', 'Because only the government can count people'], 'When a problem is very widespread, the explanation has to be found in the structure, not only in individuals.'],
        ['In one year, the share of young people in Mina’s country who rent a room with no window doubles, while rents in the capital rise 40 percent. Mina feels it is her own failure. Which question would Mills want her to add?', 'How many others are in the same situation, and what changed in housing and jobs around them?', ['Why am I worse than everyone else?', 'Which room has the nicest view?', 'How can I stop thinking about it?'], 'The sociological imagination turns a private trouble into a question about patterns and causes.']],
      qj: [['5000万人の国で1500万人が失業しているのは、個人の困りごとの集まりではなく公的な問題だと、ミルズが言ったのはなぜ？', 'それほど多くの人が同時にというのは、一人ひとりの能力や努力では説明できず、原因は経済と社会にあるから', ['その数が秘密だったから', '一人ひとりがなまけていたから', '人を数えられるのは政府だけだから'], '問題がとても広がっているとき、説明は個人だけでなく、しくみの中にさがすべきだ。'],
        ['ミナの国で、窓のない部屋を借りる若者の割合が1年で2倍になり、首都の家賃は40%上がりました。ミナは自分の失敗だと感じています。ミルズなら、どの問いを足してほしいと思う？', '同じ立場の人は何人いるか。まわりの住まいと仕事で何が変わったか', ['なぜ自分はほかのみんなより劣っているのか', 'どの部屋がいちばん景色がよいか', 'どうすれば考えずにすむか'], '社会学的想像力は、個人の困りごとを、パターンと原因についての問いに変える。']],
      x: [['A student fails one exam after skipping class all month. In the same year, 40 percent of all students in the country fail a new national exam. Using Mills’s terms, which is which?', 'The first is mainly a personal trouble; the second is a public issue', ['Both are only personal troubles', 'Both are only public issues', 'Neither can be studied'], 'Mills’s test is how widespread the problem is and where its cause lies.'],
        ['A news story says, "Young people today just don’t want to work." Which response uses the sociological imagination best?', 'Check youth unemployment and the kinds of jobs available before blaming young people’s character', ['Agree, because one story is enough', 'Ignore all numbers about jobs', 'Blame only the young people’s parents'], 'Look at the pattern and the structure before judging individuals.']],
      xj: [['ある学生は、1か月授業を休んだあと、試験に1つ落ちました。同じ年、国の新しい試験で、全国の学生の40%が落ちました。ミルズの用語で、どちらがどちら？', '1つめはおもに個人の困りごと、2つめは公的な問題', ['どちらも個人の困りごとだけ', 'どちらも公的な問題だけ', 'どちらも調べられない'], 'ミルズの目安は、問題がどれだけ広がっているかと、原因がどこにあるか。'],
        ['ニュースが「今の若者は働きたくないだけだ」と言います。社会学的想像力をいちばんよく使う返事は？', '若者の性格を責める前に、若者の失業率と、ある仕事の種類を確かめる', ['1つのニュースで十分なので賛成する', '仕事についての数字は全部無視する', '若者の親だけを責める'], '個人を判断する前に、パターンとしくみを見る。']],
      f: { tr: 'Choose one worry that many people your age share (jobs, housing, loneliness, money). Write three sentences: one about it as a personal trouble, one about it as a public issue, and one thing that could be changed at each level.',
        trj: '同じ年ごろの多くの人がかかえる心配を1つ選ぶ（仕事、住まい、さびしさ、お金）。3文書く：個人の困りごととして1文、公的な問題として1文、それぞれのレベルで変えられることを1つ。',
        tm: 'As a personal trouble, I worry that I cannot save money because my rent takes almost half of my pay. As a public issue, rents in big cities have risen much faster than young people’s wages for years, so many others face the same problem. I can share a flat to cut costs, while cities can build more small, affordable homes near good jobs.',
        tmj: '個人の困りごととしては、家賃が給料の半分近くになり、お金をためられないのが心配。公的な問題としては、大きな都市の家賃が何年も若者の賃金よりずっと速く上がり、多くの人が同じ問題をかかえている。自分はシェアハウスで費用を下げられるし、都市はよい仕事の近くに小さく安い住まいをふやせる。',
        refs: ['C. Wright Mills, The Sociological Imagination (1959)', 'International Labour Organization, Global Employment Trends for Youth 2024'] },
      ...RD(src('Franklin D. Roosevelt, First Inaugural Address (4 March 1933)', 'フランクリン・D・ルーズベルト「最初の就任演説」（1933年3月4日。英語）', 'https://avalon.law.yale.edu/20th_century/froos1.asp', 15,
          'Roosevelt spoke when about a quarter of American workers had no job. Find two sentences where he treats unemployment as a public issue, not a personal failing.', 'ルーズベルトが話したのは、アメリカの働き手の約4分の1が仕事をもたなかったとき。失業を個人の失敗ではなく公的な問題としてあつかう文を2つ見つける。'),
        src('Friedrich Engels, The Condition of the Working-Class in England in 1844 (1845), chapter "Competition", first third', 'フリードリヒ・エンゲルス『イギリスにおける労働者階級の状態』（1845年）「競争」の章の最初の3分の1（英語）', GB(17306), 25,
          'Engels describes a "surplus population" of workers who cannot find work even when they try. How is his argument like Mills’s idea of a public issue?', 'エンゲルスは、働こうとしても仕事が見つからない「余った人口」を描く。その議論は、ミルズの公的な問題の考えとどこが似ているか。'),
        src('International Labour Organization, Global Employment Trends for Youth 2024 (overview page)', '国際労働機関（ILO）「若者の雇用の世界の動向 2024」概要ページ（英語）', 'https://www.ilo.org/publications/major-publications/global-employment-trends-youth-2024', 15,
          'Write down the youth unemployment rate and the share of young people not in employment, education or training (NEET). Which numbers are personal troubles added up, and which point to structure?', '若者の失業率と、仕事にも学校にも訓練にもついていない若者（NEET）の割合を書き出す。どの数字が個人の困りごとの合計で、どれがしくみを指しているか。'),
        tb('soc', '1.3', 'Theoretical Perspectives in Sociology', '1-3-theoretical-perspectives-in-sociology', 21, 'Explain unemployment in one sentence from each of the three perspectives: functionalism, conflict theory and symbolic interactionism.', '失業を、3つの見方（機能主義・対立理論・シンボリック相互作用論）からそれぞれ1文で説明する。'),
        tb('soc', '18.3', 'Work in the United States', '18-3-work-in-the-united-states', 23, 'What changes in work (for example, jobs moving away or new technology) does the section describe? Which of them are public issues in Mills’s sense?', '節は仕事のどんな変化（仕事が外国へ移る、新しい技術など）を描くか。どれがミルズの意味での公的な問題か。'),
        qp('soc', 1, 'short-answer', 10), qp('soc', 18, 'section-quiz', 10)),
      px: [['Define the sociological imagination in one sentence.', 'The ability to see the link between your own life and the history and society around you.', 'Mills’s phrase from 1959.'],
        ['Give Mills’s test for telling a personal trouble from a public issue.', 'How widespread the problem is and where its cause lies: in the person and their nearby world, or in the structure of society.', 'One unemployed man is a trouble; millions are an issue.'],
        ['Pick one problem in the news today and explain why it is a public issue.', 'For example, high youth unemployment in a region where a big factory closed: many people are hit at once by the same cause.', 'Same cause, many people: that is the mark of a public issue.'],
        ['Why did Mills say personal choices still matter?', 'People still make decisions inside the pattern; seeing both the person and the pattern gives the fullest understanding.', 'The imagination adds the pattern; it does not erase the person.'],
        ['How might blaming only yourself for a public issue harm you?', 'It can lower your confidence and hide the real causes, so you do not seek help or join others to change them.', 'Naming a shared cause can also reduce shame.'],
        ['Write one question you could ask about your own job search using the sociological imagination.', 'For example: How many graduates in my field found work this year, and which industries are hiring?', 'Good questions move from "me" to "how many, and why".']],
      pxj: [['社会学的想像力を1文で定義する。', '自分の人生と、まわりの歴史や社会のつながりを見る力。', 'ミルズの1959年のことば。'],
        ['個人の困りごとと公的な問題を見分けるミルズの目安を書く。', '問題がどれだけ広がっているかと、原因が本人と身近なところにあるか、社会のしくみにあるか。', '失業した1人の男性は困りごと、何百万人なら問題。'],
        ['今日のニュースの問題を1つ選び、公的な問題である理由を説明する。', 'たとえば、大きな工場が閉じた地域の若者の高い失業。同じ原因で多くの人が一度に困る。', '同じ原因で多くの人が困る。それが公的な問題のしるし。'],
        ['ミルズが、それでも個人の選択は大事だと言ったのはなぜか。', '人はパターンの中でも決定をしている。人とパターンの両方を見ると、いちばんよくわかる。', '想像力はパターンを足すのであって、人を消すのではない。'],
        ['公的な問題を自分だけのせいにすると、どんな害があるか。', '自信が下がり、本当の原因が見えなくなり、助けを求めたり、ほかの人と変えようとしたりしなくなる。', '共通の原因に名前をつけると、はずかしさもへる。'],
        ['社会学的想像力を使って、自分の仕事さがしについての問いを1つ書く。', 'たとえば：今年、自分の分野の卒業生は何人仕事を見つけたか。どの業界が人をとっているか。', 'よい問いは「自分」から「何人が、なぜ」へ動く。']]
    },
    lso3: {
      w: ['Merton’s self-fulfilling prophecy is a belief that is false at first but comes true because people act on it.',
        'In March 2023, customers tried to withdraw about 42 billion dollars from SVB in a single day, many from their phones, and the bank was closed the next morning.',
        'A label changes how teachers and students act toward each other, so over time it can bring about the very result it predicted.'],
      wj: ['マートンの自己成就予言は、はじめはまちがっている思いこみが、人がそれにしたがって動くことで本当になること。',
        '2023年3月、SVB の預金者は1日で約420億ドルを引き出そうとした。多くはスマートフォンからだった。銀行は翌朝閉じられた。',
        'レッテルは、先生と生徒のおたがいへのふるまいを変える。だから時間がたつと、予想どおりの結果を生むことがある。'],
      q: [['Why can a rumor sink even a bank that was healthy?', 'A bank lends out most deposits, so if many customers withdraw at once it cannot pay everyone', ['Banks keep no money at all', 'Rumors are always true', 'The government closes any bank that is talked about'], 'Banks hold only part of deposits as cash; a rush to withdraw turns a false fear into a real failure.'],
        ['A new café gets one fake bad review on its first day. Fewer people visit, the owner cuts staff, and the service really gets worse. Which idea describes this chain?', 'A self-fulfilling prophecy: the false belief led to actions that made it true', ['A social fact about names', 'The strength of weak ties', 'The iron cage'], 'The review was false at first; the reactions to it produced the bad service it described.']],
      qj: [['健全だった銀行でさえ、うわさでつぶれることがあるのはなぜ？', '銀行は預金の多くを貸し出しているので、多くの預金者が一度に引き出すと全員には払えない', ['銀行はお金をまったく持っていない', 'うわさはいつも本当', '話題になった銀行は政府が必ず閉じる'], '銀行が現金で持つのは預金の一部だけ。引き出しにかけこむと、まちがった心配が本当の破たんになる。'],
        ['新しいカフェが、開店の日にうその悪い口コミを1つ書かれました。客がへり、店主は人をへらし、サービスが本当に悪くなりました。この流れを表す考えは？', '自己成就予言。まちがった思いこみが、それを本当にする行動を生んだ', ['名前についての社会的事実', '弱いつながりの力', '鉄のおり'], '口コミははじめはうそだった。それへの反応が、口コミどおりの悪いサービスを生んだ。']],
      x: [['Which policy most directly stops a bank rumor from becoming a self-fulfilling prophecy?', 'Deposit insurance, which guarantees savers their money even if the bank fails', ['Banning all talk about banks', 'Closing banks on weekends', 'Letting each bank print its own money'], 'If savers know their money is safe, a rumor no longer makes them rush, so it cannot make itself true.'],
        ['A coach tells a new player, "You are a natural," gives her extra practice time, and she improves quickly. What does this add to Merton’s idea?', 'Expectations can also come true in a good direction, through the extra chances they bring', ['Expectations never matter in sport', 'Only bad predictions come true', 'Practice has no effect on skill'], 'The prophecy works through actions; high expectations can open doors just as low ones can close them.']],
      xj: [['銀行のうわさが自己成就予言になるのを、いちばん直接に止める政策は？', '預金保険。銀行がつぶれても、預金者のお金を保証する', ['銀行についての話を全部禁止する', '週末は銀行を閉じる', 'それぞれの銀行に自分のお金を刷らせる'], '自分のお金は安全だとわかっていれば、うわさを聞いてもかけこまない。だから、うわさは自分を本当にできない。'],
        ['コーチが新しい選手に「きみは天性の才能がある」と言い、練習の時間を多くあたえ、選手はぐんぐんうまくなりました。これはマートンの考えに何を足す？', '期待はよい方向にも本当になりうる。期待がもたらす、より多くのチャンスを通して', ['スポーツでは期待はまったく関係ない', '本当になるのは悪い予想だけ', '練習はうまさに関係ない'], '予言は行動を通してはたらく。高い期待はドアを開け、低い期待はドアを閉じる。']],
      f: { tr: 'Think of a label you were given at school or work (for example "good at math", "shy" or "a leader"). Write three sentences: the label, how people acted toward you because of it, and whether it came true.',
        trj: '学校か職場でつけられたレッテルを1つ思い出す（たとえば「数学ができる」「人見知り」「リーダー」）。3文書く：そのレッテル、そのせいで人がどうふるまったか、それが本当になったか。',
        tm: 'In middle school I was called "the quiet one" after I said little in my first week. Teachers rarely asked me questions, and classmates did not invite me to give presentations. By the end of the year I really did speak less in class, and it took a new teacher who called on me often for the label to fade.',
        tmj: '中学で、最初の週にあまり話さなかったので「おとなしい子」と呼ばれた。先生はほとんどわたしに質問せず、クラスの人も発表にさそわなかった。年の終わりには本当に授業で話さなくなっていて、よく当ててくれる新しい先生が来て、やっとレッテルが消えた。',
        refs: ['Robert K. Merton, "The Self-Fulfilling Prophecy", The Antioch Review (1948)', 'Board of Governors of the Federal Reserve System, Review of the Federal Reserve’s Supervision and Regulation of Silicon Valley Bank (April 2023)'] },
      ...RD(src('Board of Governors of the Federal Reserve System, Review of the Federal Reserve’s Supervision and Regulation of Silicon Valley Bank (April 2023), cover letter and executive summary', '連邦準備制度理事会「シリコンバレー銀行の監督と規制の検証」（2023年4月）送り状と要旨（英語）', 'https://www.federalreserve.gov/publications/files/svb-review-20230428.pdf', 25,
          'List the main reasons the review gives for SVB’s failure. Which were real weaknesses, and which part did fear and speed add?', '検証があげる SVB の破たんのおもな理由を書き出す。どれが本当の弱さで、どの部分を恐れと速さが足したか。'),
        tb('soc', '4.3', 'Social Constructions of Reality', '4-3-social-constructions-of-reality', 11, 'State the Thomas theorem in your own words and connect it to the self-fulfilling prophecy.', 'トマスの公理を自分のことばで書き、自己成就予言と結びつける。'),
        tb('soc', '7.2', 'Theoretical Perspectives on Deviance and Crime', '7-2-theoretical-perspectives-on-deviance-and-crime', 25, 'What does labeling theory say? Give one example of how a label could change a young person’s path.', 'ラベリング理論は何を言うか。レッテルが若者の進む道を変える例を1つあげる。'),
        tb('soc', '21.1', 'Collective Behavior', '21-1-collective-behavior', 10, 'Is a bank run a crowd, a mass or a public in the book’s terms? Explain how a rumor spreads through it.', '本の用語で、取りつけ騒ぎは群衆・大衆・公衆のどれか。うわさがそこをどう広がるか説明する。'),
        tb('mac', '14.3', 'The Role of Banks', '14-3-the-role-of-banks', 23, 'Explain in two sentences why a bank cannot pay all its depositors at once.', '銀行が預金者全員に一度に払えない理由を2文で説明する。'),
        tb('mac', '15.2', 'Bank Regulation', '15-2-bank-regulation', 12, 'How does deposit insurance stop a bank run? Why is it called a guarantee against panic?', '預金保険は取りつけ騒ぎをどう止めるか。パニックへの保証と言われるのはなぜか。'),
        qp('soc', 4, 'section-quiz', 10)),
      px: [['Define the self-fulfilling prophecy and name the sociologist who described it.', 'A belief that is false at first but makes itself come true because people act on it; Robert Merton (1948).', 'The key is the actions in between.'],
        ['Describe a bank run in four steps.', 'A rumor says the bank is weak; customers rush to withdraw; the bank cannot pay everyone because most money is lent out; the bank fails, so the rumor comes true.', 'The cause is the rush, not the original state of the bank.'],
        ['What made the SVB run so fast compared with runs in the past?', 'Fear spread through group chats and social media, and money could be withdrawn from phones in minutes.', 'Technology sped up an old social process.'],
        ['What is the Thomas theorem?', '"If men define situations as real, they are real in their consequences."', 'Merton built the self-fulfilling prophecy on this idea.'],
        ['Give one example of a self-fulfilling prophecy outside banks.', 'For example, a teacher who expects a student to fail calls on him less, so he learns less and does fail.', 'Labels work through how people are treated.'],
        ['Suggest one thing a school could do to avoid harmful labels.', 'For example, avoid naming classes "weak" or "strong", and give every student the same chances to answer and try hard tasks.', 'Change the actions, and the prophecy loses its power.']],
      pxj: [['自己成就予言を定義し、それを説明した社会学者の名前をあげる。', 'はじめはまちがっている思いこみが、人がそれにしたがって動くことで本当になること。ロバート・マートン（1948年）。', 'かぎはあいだにある行動。'],
        ['取りつけ騒ぎを4つの段階で説明する。', '銀行があぶないとうわさが立つ。預金者が引き出しにかけこむ。お金の多くは貸し出されていて全員に払えない。銀行がつぶれ、うわさが本当になる。', '原因は銀行のもとの状態ではなく、かけこみ。'],
        ['SVB の取りつけ騒ぎが、昔より速かったのはなぜか。', '恐れがグループチャットと SNS で広がり、スマートフォンで数分でお金を引き出せたから。', '技術が、昔からある社会の動きを速めた。'],
        ['トマスの公理とは何か。', '「人がある状況を本当だと定義すれば、その結果において本当になる」。', 'マートンはこの考えの上に自己成就予言を作った。'],
        ['銀行の外での自己成就予言の例を1つあげる。', 'たとえば、ある生徒が落ちると思う先生はその生徒をあまり当てず、生徒は学ぶことが少なくなり、本当に落ちる。', 'レッテルは、人のあつかわれ方を通してはたらく。'],
        ['害のあるレッテルをさけるために、学校ができることを1つ提案する。', 'たとえば、クラスを「弱い」「強い」と呼ばず、どの生徒にも答えたり難しい課題にいどんだりする同じチャンスをあたえる。', '行動を変えれば、予言は力を失う。']]
    },
    lso4: {
      w: ['About two thirds of riders gave up or shared their seat, far more than the students had expected.',
        'Asking broke a strong unwritten norm, and the discomfort the students felt shows how firmly norms hold us even when nobody enforces them.',
        'Norms differ from place to place, so an unfamiliar norm can feel uncomfortable even though nobody is breaking a rule.'],
      wj: ['乗客の約3分の2が席をゆずるか、つめてくれた。学生が予想したよりずっと多かった。',
        'たのむことは、強い、書かれていない規範を破ることだった。学生が感じた居心地の悪さは、だれも取りしまらなくても規範がどれほど強く人をしばるかを示す。',
        '規範は場所によってちがう。だから、だれも決まりを破っていなくても、なじみのない規範は落ちつかなく感じる。'],
      q: [['Why did some students act as if they were ill after taking the seat?', 'To make the broken norm look reasonable, so the moment felt normal again', ['Because the subway made everyone sick', 'Because Milgram told them to', 'Because the riders asked them to'], 'When a norm is broken, people work to repair the situation; the students did this almost automatically.'],
        ['In Jun’s new office, everyone stays until the manager leaves, though no rule says so. When Jun leaves on time, people stare at him. What is he running into?', 'An unwritten norm, enforced by informal sanctions such as stares', ['A written law', 'A field experiment', 'A public issue in Mills’s sense'], 'Norms are kept by informal sanctions like looks and comments, not by written rules.']],
      qj: [['席にすわったあと、病気のふりをした学生がいたのはなぜ？', '破った規範をもっともらしく見せて、その場をふつうにもどすため', ['地下鉄でみんなが具合が悪くなったから', 'ミルグラムにそう言われたから', '乗客にたのまれたから'], '規範が破られると、人はその場を直そうとする。学生はそれをほとんど無意識にした。'],
        ['ジュンの新しい職場では、決まりはないのに、みんな部長が帰るまで残ります。ジュンが定時に帰ると、みんながじっと見ます。ジュンがぶつかっているのは？', '書かれていない規範。じっと見るような、ゆるい制裁で守られている', ['書かれた法律', 'フィールド実験', 'ミルズの意味での公的な問題'], '規範は書かれた決まりではなく、視線や一言のようなゆるい制裁で守られる。']],
      x: [['A student wants to show that a hidden norm exists in her school cafeteria. Which method follows Milgram’s idea?', 'Politely break a small, harmless norm, such as sitting at a full table of strangers, and observe how people react', ['Ask the principal for the written rules', 'Count the chairs', 'Read the cafeteria menu'], 'Breaking a norm on purpose makes the hidden rule visible through people’s reactions.'],
        ['In Sumner’s terms, which of these is one of the mores rather than a folkway?', 'Not stealing from others, which people treat as a matter of right and wrong', ['Which hand to hold a fork with', 'Wearing a scarf in winter', 'Saying "hi" instead of "hello"'], 'Mores carry a strong sense of right and wrong; folkways are everyday customs.']],
      xj: [['ある学生が、学校の食堂にかくれた規範があることを示したいと思っています。ミルグラムの考えにしたがう方法は？', '小さく害のない規範を、ていねいに破る（知らない人でいっぱいのテーブルにすわるなど）。そして人の反応を見る', ['校長に書かれた決まりを聞く', 'いすを数える', '食堂のメニューを読む'], 'わざと規範を破ると、人の反応からかくれた決まりが見えてくる。'],
        ['サムナーの用語で、フォークウェイズではなくモーレスにあたるのは？', '人のものをぬすまないこと。人はこれを正しいかまちがいかの問題としてあつかう', ['フォークをどちらの手で持つか', '冬にマフラーをすること', '「こんにちは」の代わりに「やあ」と言うこと'], 'モーレスには正しい・まちがいの強い感覚がある。フォークウェイズは毎日の習わし。']],
      f: { tr: 'For one day, watch for three unwritten rules in public places (an elevator, a bus, a café). For each, write the rule and what happens to someone who breaks it.',
        trj: '1日、公共の場所（エレベーター、バス、カフェ）で、書かれていない決まりを3つさがす。それぞれ、決まりと、破った人に何が起きるかを書く。',
        tm: 'In the elevator, people face the door and do not talk; a man who faced the back got puzzled looks. On the bus, nobody sits next to a stranger while empty pairs of seats remain; when someone did, the other passenger shifted toward the window. In the café, people with laptops avoid sharing a table; a student who asked to share was allowed, but the other person packed up soon after.',
        tmj: 'エレベーターでは、人はドアのほうを向き、話さない。うしろを向いた男性は、ふしぎそうに見られた。バスでは、空いた2人席がある間は知らない人のとなりにすわらない。すわった人がいると、となりの人は窓のほうへよった。カフェでは、ノートパソコンの人はテーブルの相席をさける。相席をたのんだ学生はゆるされたが、相手はすぐに片づけて出ていった。',
        refs: ['Stanley Milgram and John Sabini, "On Maintaining Urban Norms: A Field Experiment in the Subway" (1978)', 'William Graham Sumner, Folkways (1906)'] },
      ...RD(src('William Graham Sumner, Folkways (1906), §34 "Definition of the mores", §§83–84 "Inertia and rigidity of the mores", "Persistency", §88 "Variability" and §91 "Possibility of modifying mores"', 'ウィリアム・グレアム・サムナー『フォークウェイズ』（1906年）34節「モーレスの定義」、83〜84節「モーレスの慣性と固さ」「持続」、88節「変わりやすさ」、91節「モーレスを変えられるか」（英語）', GB(24253), 18,
          'How does Sumner tell mores apart from folkways? Does he think mores can be changed on purpose? Quote one sentence.', 'サムナーはモーレスとフォークウェイズをどう分けるか。モーレスはわざと変えられると考えているか。1文を引用する。'),
        src('Emily Post, Etiquette in Society, in Business, in Politics, and at Home (1922), Chapter V "On the Street and in Public"', 'エミリー・ポスト『エチケット』（1922年）5章「通りと公共の場で」（英語）', GB(14314), 19,
          'Pick three rules from 1922 that are still norms today and two that have disappeared. Why might some norms last longer than others?', '1922年の決まりから、今も規範であるものを3つ、消えたものを2つ選ぶ。長く残る規範とそうでない規範があるのはなぜか。'),
        tb('soc', '3.2', 'Elements of Culture', '3-2-elements-of-culture', 27, 'Explain the difference between formal and informal norms, and between mores and folkways, with one example of each.', 'フォーマルな規範とインフォーマルな規範、モーレスとフォークウェイズのちがいを、それぞれ例をつけて説明する。'),
        tb('soc', '7.1', 'Deviance and Control', '7-1-deviance-and-control', 14, 'What are formal and informal sanctions? Which kind did the students in the subway expect?', 'フォーマルな制裁とインフォーマルな制裁とは何か。地下鉄の学生が予想したのはどちらか。'),
        qp('soc', 3, 'section-quiz', 10), qp('soc', 3, 'short-answer', 10), qp('soc', 7, 'section-quiz', 10)),
      px: [['What is a norm? Give two examples from your own day.', 'An unwritten (or written) rule about how people should act; for example, not talking loudly on the bus, and greeting a teacher first.', 'Norms are noticed most when someone breaks one.'],
        ['Why did Milgram’s students find it so hard to ask for a seat?', 'Asking without a reason broke a strong norm, and breaking a norm brings fear of embarrassment even when nobody punishes you.', 'Norms are held inside us, not only enforced from outside.'],
        ['What is the difference between folkways and mores?', 'Folkways are everyday customs with mild sanctions; mores are norms tied to right and wrong, with strong sanctions.', 'Sumner made this distinction in 1906.'],
        ['Name one norm that differs between Korea and another country you know.', 'For example, in Korea people often pour drinks for elders with two hands, while in many Western countries people pour their own.', 'Norms vary across cultures.'],
        ['What is an informal sanction? Give an example.', 'A reaction that is not written in a law, such as a stare, a joke at your expense, or not being invited again.', 'Most norms are kept this way.'],
        ['Design a small, harmless way to test a norm, and say what you expect to see.', 'For example, face the back of an elevator for one ride; I expect people to look at me, smile nervously, or move away.', 'Keep it polite, short and harmless; that is how breaching studies are done ethically.']],
      pxj: [['規範とは何か。自分の1日から例を2つあげる。', '人がどうふるまうべきかについての、書かれていない（または書かれた）決まり。たとえば、バスで大声で話さない、先生に先にあいさつする。', '規範は、だれかが破ったときにいちばん気づかれる。'],
        ['ミルグラムの学生が、席をたのむのをそれほど難しく感じたのはなぜか。', '理由なくたのむことは強い規範を破ることで、だれも罰しなくても、はずかしさへの恐れが生まれるから。', '規範は外から取りしまられるだけでなく、自分の内にもある。'],
        ['フォークウェイズとモーレスのちがいは何か。', 'フォークウェイズは毎日の習わしで、制裁はゆるい。モーレスは正しい・まちがいにむすびついた規範で、制裁は強い。', 'サムナーが1906年にこの区別をした。'],
        ['韓国とほかの知っている国とでちがう規範を1つあげる。', 'たとえば、韓国では目上の人には両手でお酒をつぐことが多いが、西洋の多くの国では自分でつぐ。', '規範は文化によってちがう。'],
        ['インフォーマルな制裁とは何か。例をあげる。', '法律に書かれていない反応。じっと見る、からかわれる、次からさそわれない、など。', 'たいていの規範はこうして守られる。'],
        ['規範をためす、小さく害のない方法を考え、何が見えると思うか書く。', 'たとえば、エレベーターで1回だけうしろを向く。人がこちらを見たり、気まずそうに笑ったり、はなれたりすると思う。', 'ていねいに、短く、害のないように。それが倫理にかなった規範の実験のやり方。']]
    },
    lso5: {
      w: ['A lottery decided who moved, so the groups were alike at the start and any later difference could be credited to the move.',
        'Children who moved before about age 13 earned around 31 percent more as young adults, while those who moved as teenagers gained little: years of exposure matter.',
        'Because the effect builds up year by year, help that reaches families with young children does the most.'],
      wj: ['くじでだれが引っこすかを決めたので、はじめは2つのグループが似ていて、あとで出たちがいを引っこしのおかげと言えた。',
        '約13歳より前に引っこした子どもは、若い大人になって約31%多くかせいだ。10代で引っこした子どもは、ほとんど得をしなかった。すごした年数が大事。',
        '効果は1年ごとに積み重なるので、小さい子どもがいる家族にとどく助けがいちばん効く。'],
      q: [['Why did the early results of Moving to Opportunity look disappointing?', 'They measured adults’ incomes, which barely changed; the big gains showed up only years later in the children', ['The lottery was unfair', 'Nobody moved at all', 'The data were lost'], 'Effects that build over many years need follow-up over many years.'],
        ['A survey finds that children who grow up in rich neighborhoods earn more later in life. Mina says, "So moving to a rich area causes higher earnings." What is the main problem with her claim?', 'Families in rich areas differ in many other ways, so a survey alone cannot show that the place caused the difference', ['The survey asked too many people', 'Earnings cannot be measured', 'Rich areas have no children'], 'Correlation is not causation; MTO used a lottery precisely to solve this problem.']],
      qj: [['「機会への引っこし」の最初の結果が、がっかりするものに見えたのはなぜ？', '大人の収入を見ていて、それはほとんど変わらなかった。大きな効果は何年もあとに子どもに出た', ['くじが不公平だった', 'だれも引っこさなかった', 'データがなくなった'], '何年もかけて積み重なる効果は、何年も追いかけないとわからない。'],
        ['調査で、ゆたかな地域で育った子どもは、のちに多くかせぐことがわかりました。ミナは「だから、ゆたかな地域に引っこすと収入が上がる」と言います。この主張のおもな問題は？', 'ゆたかな地域の家族はほかにも多くの点でちがうので、調査だけでは場所がちがいを生んだとは言えない', ['調査がたくさんの人にたずねすぎた', '収入ははかれない', 'ゆたかな地域には子どもがいない'], '相関は因果ではない。MTO はまさにこの問題をとくために、くじを使った。']],
      x: [['A city gives housing vouchers to 1,000 families chosen by lottery and also follows 1,000 families who lost the lottery. Why is this design strong?', 'Chance decides who gets a voucher, so the two groups are alike except for the voucher', ['It is cheaper than a survey', 'Only rich families take part', 'It needs no follow-up'], 'Random assignment makes a fair comparison possible.'],
        ['Chetty’s team found that moving at age 8 helps more than moving at 15. Which policy advice follows most directly?', 'Reach families with young children first', ['Help only teenagers', 'Help only adults without children', 'Age makes no difference, so help anyone at random'], 'If benefits grow with years of exposure, earlier moves give more years.']],
      xj: [['ある市が、くじで選んだ1000家族に住まいの補助券をくばり、くじにはずれた1000家族も追いかけます。この設計が強いのはなぜ？', 'だれが補助券をもらうかを偶然が決めるので、2つのグループは補助券のほかは似ている', ['調査より安い', 'ゆたかな家族だけが参加する', 'あとで追いかける必要がない'], '無作為の割り当てで、公平なくらべが可能になる。'],
        ['チェティのチームは、8歳での引っこしは15歳での引っこしより効果が大きいと見つけました。いちばん直接に出てくる政策の助言は？', '小さい子どもがいる家族に先にとどける', ['10代だけを助ける', '子どものいない大人だけを助ける', '年齢は関係ないので、だれでもでたらめに助ける'], '効果がすごした年数で大きくなるなら、早い引っこしほど年数が多い。']],
      f: { tr: 'Think of the neighborhood where you spent most of your childhood. Write three sentences: one resource it gave you (a library, safe streets, a good teacher), one thing it lacked, and how one of them shaped where you are now.',
        trj: '子どものころいちばん長くすごした地域を思いうかべる。3文書く：その地域がくれたもの（図書館、安全な通り、よい先生）を1つ、足りなかったものを1つ、そのどちらかが今の自分をどう形づくったか。',
        tm: 'My neighborhood had a small public library where a librarian kept recommending books to me every week. It lacked places for teenagers to meet, so many older kids spent evenings in internet cafés. The library habit is a big reason I still enjoy studying on my own today.',
        tmj: 'わたしの地域には小さな図書館があり、司書さんが毎週本をすすめてくれた。10代が集まれる場所がなく、年上の子の多くは夜をネットカフェですごしていた。図書館の習慣は、今もひとりで勉強するのが好きな大きな理由になっている。',
        refs: ['Raj Chetty, Nathaniel Hendren and Lawrence F. Katz, "The Effects of Exposure to Better Neighborhoods on Children: New Evidence from the Moving to Opportunity Experiment" (American Economic Review, 2016)', 'Raj Chetty and others, The Opportunity Atlas (2018)'] },
      ...RD(src('Raj Chetty, Nathaniel Hendren and Lawrence F. Katz, "The Effects of Exposure to Better Neighborhoods on Children: New Evidence from the Moving to Opportunity Experiment" (2016): summary page and the paper’s introduction', 'ラージ・チェティ、ナサニエル・ヘンドレン、ローレンス・カッツ「よりよい地域ですごすことの子どもへの効果：機会への引っこし実験からの新しい証拠」（2016年）要約ページと論文の序論（英語）', 'https://opportunityinsights.org/paper/newmto/', 30,
          'Write down the paper’s three main findings. How do they explain why earlier studies found little effect?', '論文のおもな発見を3つ書き出す。それは、前の研究が効果をほとんど見つけなかった理由をどう説明するか。'),
        src('The Opportunity Atlas (Opportunity Insights)', '「機会の地図」（Opportunity Insights。英語）', 'https://www.opportunityatlas.org/', 15,
          'Choose one US city and compare two neighborhoods close together. How different are the average adult incomes of children who grew up there? Suggest one reason.', 'アメリカの都市を1つ選び、近くの2つの地域をくらべる。そこで育った子どもの大人になってからの平均収入は、どれほどちがうか。理由を1つ考える。'),
        tb('soc', '9.1', 'What Is Social Stratification?', '9-1-what-is-social-stratification', 14, 'What are life chances? Explain the difference between a caste system and a class system.', '人生のチャンスとは何か。カースト制と階級制のちがいを説明する。'),
        tb('soc', '9.2', 'Social Stratification and Mobility in the United States', '9-2-social-stratification-and-mobility-in-the-united-states', 22, 'What is intergenerational mobility? How does the MTO study add to the picture in this section?', '世代間移動とは何か。MTO の研究は、この節の絵に何を足すか。'),
        qp('soc', 9, 'section-quiz', 10), qp('soc', 9, 'short-answer', 10)),
      px: [['Why is a lottery a fair way to test the effect of moving?', 'Chance decides who moves, so the movers and stayers are alike at the start; later differences can be credited to the move.', 'This is the logic of a randomized experiment.'],
        ['State the main finding about children in MTO.', 'Children who moved to lower-poverty areas before about 13 earned about 31 percent more as young adults and went to college more often.', 'Teenagers who moved gained little.'],
        ['What does "years of exposure" mean, and why does it matter?', 'The number of childhood years spent in a place; the benefit of a good neighborhood builds up with each year.', 'So earlier moves help more.'],
        ['Define life chances.', 'The opportunities a person has in life (for income, education, health), shaped by where and to whom they are born, not only by effort.', 'A term from Max Weber.'],
        ['Name two things a neighborhood can give a child that may affect later income.', 'For example, good schools and adults with steady jobs who serve as role models.', 'Neighborhoods shape resources and examples.'],
        ['A friend says, "Where you grow up doesn’t matter; only effort counts." Reply in two sentences using MTO.', 'In a fair lottery test, children who moved young to better areas earned more as adults, though their effort was not chosen by the lottery. Effort matters, but place matters too.', 'Evidence from an experiment answers a belief.']],
      pxj: [['引っこしの効果をためすのに、くじが公平な方法なのはなぜか。', 'だれが引っこすかを偶然が決めるので、引っこす人と残る人ははじめは似ている。あとのちがいを引っこしのおかげと言える。', 'これが無作為の実験の考え方。'],
        ['MTO の子どもについてのおもな発見を書く。', '約13歳より前に貧しさの少ない地域へ引っこした子どもは、若い大人になって約31%多くかせぎ、大学にも多く進んだ。', '10代で引っこした子はほとんど得をしなかった。'],
        ['「すごした年数」とは何か。なぜ大事か。', '子ども時代にその場所ですごした年数。よい地域の効果は1年ごとに積み重なる。', 'だから早い引っこしほど効く。'],
        ['人生のチャンスを定義する。', '人が人生でもつ機会（収入・教育・健康など）。努力だけでなく、どこで、だれのもとに生まれたかに形づくられる。', 'マックス・ウェーバーのことば。'],
        ['地域が子どもにあたえ、のちの収入に影響しうるものを2つあげる。', 'たとえば、よい学校と、手本になる安定した仕事をもつ大人。', '地域は、資源とお手本を形づくる。'],
        ['友だちが「どこで育つかは関係ない。努力だけが大事」と言う。MTO を使って2文で返事をする。', '公平なくじの実験で、小さいうちによい地域へ引っこした子どもは大人になって多くかせいだ。努力はくじで決まったわけではない。努力も大事だが、場所も大事。', '実験の証拠で思いこみに答える。']]
    },
    lso6: {
      w: ['The résumés were matched in quality, so the name was the only planned difference and any gap in callbacks could be traced to it.',
        'A field experiment tests what people actually do in a real setting, not what they say they would do in a survey.',
        'Hiding names in the first round removes the cue that triggered the bias, so applicants are judged on their records.'],
      wj: ['履歴書は質をそろえていたので、計画したちがいは名前だけ。返事の差は名前のせいだと言えた。',
        'フィールド実験は、調査で「こうする」と言うことではなく、本当の場で人が実際にすることをためす。',
        '最初の選考で名前をかくすと、かたよりを引き起こす手がかりが消え、応募者は経歴で判断される。'],
      q: [['Why did the researchers send invented résumés instead of simply asking employers whether they discriminate?', 'People often say they treat everyone equally, but a field experiment measures what they actually do', ['Asking employers is against the law', 'Employers never answer surveys', 'Invented résumés are cheaper to print'], 'What people say and what they do can differ; real behavior is the stronger evidence.'],
        ['A company notices that applicants from one district of the city get fewer interviews, though their grades are the same. How could it test whether the address itself causes the gap?', 'Send matched applications that differ only in the address, and compare the callback rates', ['Ask the applicants where they would like to live', 'Stop accepting applications from that district', 'Count how many buses go to that district'], 'The Emily-and-Lakisha design can test any single detail by changing only that detail.']],
      qj: [['研究者が、雇う側に「差別しますか」と聞くのではなく、作った履歴書を送ったのはなぜ？', '人はよく「みんなを平等にあつかう」と言うが、フィールド実験は実際にすることをはかるから', ['雇う側に聞くのは法律違反だから', '雇う側は調査にけっして答えないから', '作った履歴書のほうが印刷が安いから'], '言うこととすることはちがうことがある。本当のふるまいのほうが強い証拠になる。'],
        ['ある会社は、市のある地区から応募した人が、成績は同じなのに面接に呼ばれにくいことに気づきました。住所そのものが差を生んでいるか、どうためせる？', '住所だけがちがう、そろえた応募書類を送り、返事の率をくらべる', ['応募者にどこに住みたいか聞く', 'その地区からの応募を受けつけない', 'その地区へ行くバスの数を数える'], 'エミリーとラキーシャの設計は、1つの点だけを変えることで、どの点でもためせる。']],
      x: [['Which of these is a field experiment?', 'Sending matched fake applications to real job ads and counting the replies', ['Asking students how they would hire if they were managers', 'Reading company websites about their values', 'Interviewing three managers about fairness'], 'A field experiment changes one thing in a real-world setting and measures real behavior.'],
        ['A well-known study found that when orchestras held auditions behind a screen, more women were hired. Which idea from the lecture does this support?', 'Hiding a cue that triggers bias can make choices fairer', ['Musicians cannot hear well', 'Screens make music sound better', 'Bias exists only in written résumés'], 'Like blind hiring, a screen removes information that should not matter.']],
      xj: [['フィールド実験にあたるのは？', '本当の求人に、そろえた作りものの応募書類を送り、返事を数える', ['学生に、自分が管理職ならどう雇うか聞く', '会社のウェブサイトで価値観を読む', '3人の管理職に公平さについて話を聞く'], 'フィールド実験は、現実の場で1つだけを変え、本当のふるまいをはかる。'],
        ['有名な研究で、オーケストラがついたての向こうでオーディションをすると、女性がより多く採用されました。講のどの考えを支える？', 'かたよりを引き起こす手がかりをかくすと、選び方が公平になりうる', ['音楽家は耳がよくない', 'ついたてで音がよくなる', 'かたよりは書いた履歴書にしかない'], '名前をかくす採用と同じく、ついたては関係のないはずの情報を消す。']],
      f: { tr: 'Look at a real job ad or application form. Write three sentences: which details could trigger bias (name, photo, age, address), which of them the employer really needs in the first round, and one change you would make.',
        trj: '本当の求人か応募書類を1つ見る。3文書く：かたよりを引き起こしうる項目（名前、写真、年齢、住所）はどれか、最初の選考で本当に必要なのはどれか、変えたいところを1つ。',
        tm: 'The form asks for a photo, date of birth, home address and the name of my high school. In the first round the employer only needs my skills, experience and a way to contact me. I would remove the photo and birth date and add a short work sample instead.',
        tmj: 'その書類は、写真、生年月日、住所、出身高校の名前を求めている。最初の選考で必要なのは、技能と経験と連絡先だけ。写真と生年月日をなくし、代わりに短い仕事の見本を足したい。',
        refs: ['Marianne Bertrand and Sendhil Mullainathan, "Are Emily and Greg More Employable than Lakisha and Jamal? A Field Experiment on Labor Market Discrimination", American Economic Review 94(4) (2004)', 'Lincoln Quillian and others, "Meta-analysis of field experiments shows no change in racial discrimination in hiring over time", PNAS (2017)'] },
      ...RD(src('J-PAL evaluation summary: "Discrimination in the Job Market in the United States" (Bertrand and Mullainathan)', 'J-PAL の研究の要約「アメリカの仕事の市場での差別」（バートランドとムッライナタン。英語）', 'https://www.povertyactionlab.org/evaluation/discrimination-job-market-united-states', 10,
          'How were the résumés made "high" and "low" quality? Did a better résumé help white-sounding and Black-sounding names equally?', '履歴書の「高い質」と「低い質」はどう作られたか。よい履歴書は、白人らしい名前と黒人らしい名前の両方に同じように役立ったか。'),
        src('Marianne Bertrand and Sendhil Mullainathan, "Are Emily and Greg More Employable than Lakisha and Jamal?" American Economic Review (2004), abstract', 'マリアンヌ・バートランドとセンディル・ムッライナタン「エミリーとグレッグは、ラキーシャとジャマルより雇われやすいか」（2004年）要旨（英語）', AEA('10.1257/0002828042002561'), 5,
          'Copy the one sentence in the abstract that gives the size of the gap, and put it in your own words.', '要旨の中で差の大きさを示す1文を写し、自分のことばで言いかえる。'),
        src('Lincoln Quillian, Devah Pager, Ole Hexel and Arnfinn H. Midtbøen, "Meta-analysis of field experiments shows no change in racial discrimination in hiring over time", PNAS (2017)', 'リンカーン・クイリアンら「フィールド実験のメタ分析：採用での人種差別は時がたっても変わっていない」（PNAS、2017年。英語）', PMC(5642692), 25,
          'What is a meta-analysis? What did combining studies from 1989 to 2015 show, and why is that more convincing than one study?', 'メタ分析とは何か。1989年から2015年の研究を合わせると何がわかったか。それが1つの研究より説得力があるのはなぜか。'),
        src('W. E. B. Du Bois, The Souls of Black Folk (1903), Chapter I "Of Our Spiritual Strivings"', 'W・E・B・デュボイス『黒人のたましい』（1903年）1章「わたしたちの魂のいとなみ」（英語）', GB(408), 26,
          'What does Du Bois mean by "double consciousness"? How might it feel to know that your name alone can change how others see you?', 'デュボイスの「二重の意識」とは何か。名前だけで人の見方が変わると知っているのは、どんな気持ちだろうか。'),
        tb('soc', '11.1', 'Racial, Ethnic, and Minority Groups', '11-1-racial-ethnic-and-minority-groups', 12, 'Why does the book call race a social construction? What makes a group a minority group in sociology?', '本が人種を社会的に作られたものと呼ぶのはなぜか。社会学で少数派の集団と言えるのは何があるときか。'),
        tb('soc', '11.3', 'Prejudice, Discrimination, and Racism', '11-3-prejudice-discrimination-and-racism', 18, 'Explain the difference between prejudice and discrimination, and give an example of institutional discrimination.', '偏見と差別のちがいを説明し、制度による差別の例をあげる。'),
        qp('soc', 11, 'section-quiz', 10)),
      px: [['Describe the Emily-and-Lakisha study in three sentences.', 'About 5,000 invented résumés of matched quality were sent to real job ads in Boston and Chicago. Half had white-sounding names and half Black-sounding names. White-sounding names got about 50 percent more callbacks.', 'The name was the only planned difference.'],
        ['Why is a field experiment stronger than a survey for studying discrimination?', 'It measures what people actually do in a real setting, while people in surveys may say what sounds fair.', 'Behavior beats self-report here.'],
        ['What is the difference between prejudice and discrimination?', 'Prejudice is an attitude or belief about a group; discrimination is unequal treatment, an action.', 'A field experiment measures discrimination.'],
        ['What did the comparison "worth about eight years of experience" show?', 'How large the advantage of a white-sounding name was, put in a unit that employers themselves value.', 'Translating a gap into a familiar unit makes its size clear.'],
        ['Give two other details that similar studies around the world have tested.', 'For example, age, gender, ethnicity or home address on otherwise matched applications.', 'The method can test any single detail.'],
        ['Write one rule for fairer first-round hiring at a small company.', 'For example: reviewers see only skills and experience; names, photos and birth dates are hidden until the interview list is made.', 'Blind first rounds reduce the effect of names.']],
      pxj: [['エミリーとラキーシャの研究を3文で説明する。', '質をそろえた約5000通の作りものの履歴書を、ボストンとシカゴの本当の求人に送った。半分は白人らしい名前、半分は黒人らしい名前だった。白人らしい名前は約50%多く返事をもらった。', '計画したちがいは名前だけ。'],
        ['差別を調べるのに、フィールド実験が調査より強いのはなぜか。', '本当の場で人が実際にすることをはかるから。調査では、人は公平に聞こえることを言うかもしれない。', 'ここでは、自己申告よりふるまい。'],
        ['偏見と差別のちがいは何か。', '偏見はある集団についての態度や思いこみ。差別は不平等なあつかいで、行動。', 'フィールド実験がはかるのは差別。'],
        ['「約8年分の経験に相当する」というくらべは、何を示したか。', '白人らしい名前の有利さがどれほど大きいかを、雇う側自身が大事にする単位で示した。', '差をなじみのある単位にすると、大きさがはっきりする。'],
        ['世界の似た研究がためした、ほかの項目を2つあげる。', 'たとえば、ほかはそろえた応募書類での、年齢・性別・民族・住所。', 'この方法は、どの1つの項目でもためせる。'],
        ['小さな会社の、より公平な最初の選考の決まりを1つ書く。', 'たとえば：選考する人は技能と経験だけを見る。名前・写真・生年月日は、面接に呼ぶ人を決めるまでかくす。', '名前をかくす最初の選考は、名前の影響をへらす。']]
    },
    lso7: {
      w: ['Goldin found that the gap is small at the start of careers and jumps after the first child.',
        'Greedy jobs pay much more per hour to people who are always available, which rewards whoever can give up flexibility.',
        'Sharing leave and flexible work spreads the cost of caring, so one career does not carry it alone.'],
      wj: ['ゴールディンは、差は働きはじめにはわずかで、最初の子のあとに大きくはね上がると見つけた。',
        'グリーディーな仕事は、いつでも対応できる人に時間あたりずっと多く払う。だから、ゆとりをあきらめられる人が得をする。',
        '育児休業と柔軟な働き方を分け合うと、世話の負担が分かれ、1人の仕事だけがそれを背負わずにすむ。'],
      q: [['Why does Goldin say today’s pay gap is mainly not about different pay for the same work?', 'Most of it comes from how jobs reward long, inflexible hours and how couples divide care after a child', ['Because women and men never do the same work', 'Because laws forbid equal pay', 'Because the gap has completely disappeared'], 'Her data show that the jump appears after children, when one partner moves to more flexible work.'],
        ['Two lawyers, Ara and Ben, earn the same until their first child. Ara moves to a job with fixed hours; Ben keeps a job that needs him on call at night. Five years later Ben earns far more. Which idea explains this best?', 'Greedy jobs: the job that demands constant availability pays much more per hour', ['The Matthew effect in names', 'A self-fulfilling prophecy about banks', 'Weak ties in job searches'], 'The difference grew from the kind of job each chose after the child, not from their skill.']],
      qj: [['ゴールディンが、今の賃金の差はおもに「同じ仕事に別の賃金」ではないと言うのはなぜ？', '差の多くは、仕事が長くて融通のきかない時間に多く払うことと、子どものあとに夫婦が世話をどう分けるかから生まれるから', ['女性と男性はけっして同じ仕事をしないから', '法律が同じ賃金を禁じているから', '差は完全に消えたから'], '彼女のデータでは、差は子どものあと、片方がより柔軟な仕事に移るときにはね上がる。'],
        ['2人の弁護士アラとベンは、最初の子までは同じ収入でした。アラは時間の決まった仕事に移り、ベンは夜も呼び出される仕事を続けました。5年後、ベンのほうがずっと多くかせいでいます。いちばんよく説明する考えは？', 'グリーディーな仕事。いつでも対応することを求める仕事は、時間あたりずっと多く払う', ['名前のマタイ効果', '銀行についての自己成就予言', '仕事さがしの弱いつながり'], '差は能力からではなく、子どものあとにそれぞれが選んだ仕事の種類から大きくなった。']],
      x: [['A country introduces parental leave that only fathers can use, and many fathers take it. What would Goldin’s research predict?', 'The gap after the first child should shrink, because care is shared more equally', ['The gap should grow much larger', 'Nothing could change the gap', 'Only mothers’ pay would rise, and fathers’ would fall to zero'], 'If care is shared, one career no longer absorbs the whole cost.'],
        ['A study shows that women’s earnings drop by about 20 percent after a first child while men’s barely change. Which design shows this most clearly?', 'Following the same people’s earnings year by year, before and after the birth', ['Comparing one woman and one man on a single day', 'Asking people how much they think they earn', 'Looking only at people without children'], 'Tracking the same people over time makes the sudden change at the birth stand out.']],
      xj: [['ある国が、父親しか使えない育児休業を作り、多くの父親が使いました。ゴールディンの研究から予想できるのは？', '世話がより平等に分けられるので、最初の子のあとの差は小さくなるはず', ['差はずっと大きくなるはず', '何も差を変えられない', '母親の賃金だけが上がり、父親の賃金はゼロになる'], '世話を分け合えば、1人の仕事だけが負担のすべてを背負わなくなる。'],
        ['ある研究で、最初の子のあと女性の収入は約20%下がり、男性はほとんど変わりませんでした。これをいちばんはっきり示す設計は？', '同じ人たちの収入を、出産の前とあとで1年ごとに追いかける', ['ある1日に1人の女性と1人の男性をくらべる', 'いくらかせいでいると思うか本人に聞く', '子どものいない人だけを見る'], '同じ人を時間で追いかけると、出産のときの急な変化がはっきり見える。']],
      f: { tr: 'Think of a couple you know with children (or your own family). Write three sentences: how work changed for each parent after the first child, who became more flexible, and one policy or workplace change that would have helped.',
        trj: '子どものいる知り合いの夫婦（または自分の家族）を思いうかべる。3文書く：最初の子のあと、それぞれの親の仕事がどう変わったか、だれがより柔軟になったか、助けになったはずの政策か職場の変化を1つ。',
        tm: 'After their first child, my aunt moved from a design agency with late nights to a part-time office job, while my uncle kept his job with long overtime. My aunt became the one who picked up the child from daycare and stayed home when the child was sick. A workplace that let both parents leave at six and share sick days would have let her keep her design career.',
        tmj: '最初の子のあと、おばは夜おそくまでのデザイン事務所から、パートの事務の仕事に移り、おじは残業の多い仕事を続けた。保育園のおむかえも、子どもが病気のときに家にいるのも、おばの役になった。両親とも6時に帰れて、看病の休みを分け合える職場なら、おばはデザインの仕事を続けられただろう。',
        refs: ['Claudia Goldin, Career and Family: Women’s Century-Long Journey toward Equity (2021)', 'Henrik Kleven, Camille Landais and Jakob Egholt Søgaard, "Children and Gender Inequality: Evidence from Denmark", American Economic Journal: Applied Economics (2019)'] },
      ...RD(src('The Royal Swedish Academy of Sciences, "History helps us understand gender differences in the labour market" (popular information on the 2023 Prize in Economic Sciences, Claudia Goldin)', 'スウェーデン王立科学アカデミー「歴史が労働市場の男女のちがいを理解する助けになる」（2023年ノーベル経済学賞クラウディア・ゴールディンの一般向け解説。英語）', 'https://www.nobelprize.org/prizes/economic-sciences/2023/popular-information/', 25,
          'Goldin found that women’s work followed a U-shape over 200 years. Explain the U in three sentences, and say where the first child fits in today’s gap.', 'ゴールディンは、200年の女性の仕事がU字をえがくと見つけた。U字を3文で説明し、今の差のどこに最初の子が入るか書く。'),
        src('Press release: The Prize in Economic Sciences 2023', 'プレスリリース：2023年ノーベル経済学賞（英語）', 'https://www.nobelprize.org/prizes/economic-sciences/2023/press-release/', 5,
          'Write the one-sentence reason the prize was given, in your own words.', '賞があたえられた理由の1文を、自分のことばで書く。'),
        src('Henrik Kleven, Camille Landais and Jakob Egholt Søgaard, "Children and Gender Inequality: Evidence from Denmark" (2019), abstract', 'ヘンリク・クレヴェンら「子どもと男女の不平等：デンマークからの証拠」（2019年）要旨（英語）', AEA('10.1257/app.20180010'), 5,
          'What share of the gender gap in Denmark does the abstract link to children? What does "child penalty" mean?', '要旨は、デンマークの男女の差のどれだけを子どもと結びつけているか。「子どものペナルティ」とは何か。'),
        src('Charlotte Perkins Gilman, Women and Economics (1898), Chapter I', 'シャーロット・パーキンス・ギルマン『女性と経済』（1898年）1章（英語）', GB(57913), 40,
          'Gilman argued that women’s economic dependence on men shaped society. Which of her points still fit the "after the first child" pattern, and which no longer fit?', 'ギルマンは、女性が経済的に男性にたよることが社会を形づくったと論じた。彼女の主張のうち、今の「最初の子のあと」のパターンにまだ合うものと、もう合わないものはどれか。'),
        tb('soc', '12.2', 'Gender and Gender Inequality', '12-2-gender-and-gender-inequality', 31, 'What is the difference between sex and gender in this section? List two ways gender inequality shows up at work.', 'この節での sex と gender のちがいは何か。職場で男女の不平等が表れる形を2つあげる。'),
        tb('soc', '14.3', 'Challenges Families Face', '14-3-challenges-families-face', 25, 'Which challenges in this section connect to work and money after children? How could sharing care change them?', 'この節の課題のうち、子どものあとの仕事とお金にむすびつくものはどれか。世話を分け合うと、どう変わりうるか。'),
        qp('soc', 12, 'section-quiz', 10)),
      px: [['When does the pay gap jump the most, according to Goldin, and why?', 'After the first child, because one partner, usually the woman, moves to more flexible, lower-paid work.', 'The gap is small at the start of careers.'],
        ['Define a greedy job in your own words.', 'A job that pays much more per hour to people who are available at any time, such as late nights and weekends.', 'Goldin’s term from Career and Family.'],
        ['What happened to Danish women’s and men’s earnings after a first child?', 'Women’s fell by about 20 percent and never fully recovered; men’s barely changed.', 'Kleven and colleagues tracked the same people over time.'],
        ['What does the U-shape in Goldin’s history of women’s work mean?', 'Women’s paid work fell as economies moved from farms to factories, then rose again as education and office jobs grew.', 'The 200-year view shows that the gap is not fixed.'],
        ['Name two policies that research suggests can narrow the gap.', 'For example, leave reserved for fathers, and flexible hours that do not cut pay per hour.', 'Both share the cost of care.'],
        ['Explain in two sentences why the gap is "not mainly different pay for the same work".', 'Most of the gap comes from people doing different jobs and hours after children. The cause is how jobs and families are organized.', 'This changes which solutions make sense.']],
      pxj: [['ゴールディンによると、賃金の差がいちばんはね上がるのはいつか。なぜか。', '最初の子のあと。片方（たいてい女性）が、より柔軟で賃金の低い仕事に移るから。', '働きはじめの差はわずか。'],
        ['グリーディーな仕事を自分のことばで定義する。', '夜おそくや週末など、いつでも対応できる人に、時間あたりずっと多く払う仕事。', 'ゴールディンの『キャリアと家族』のことば。'],
        ['最初の子のあと、デンマークの女性と男性の収入はどうなったか。', '女性は約20%下がり、完全にはもどらなかった。男性はほとんど変わらなかった。', 'クレヴェンらは、同じ人たちを時間で追いかけた。'],
        ['ゴールディンの女性の仕事の歴史の「U字」とは何か。', '経済が農業から工場に移ると女性の有給の仕事はへり、教育と事務の仕事がふえると、またふえた。', '200年で見ると、差は固定されたものではない。'],
        ['研究によると差をちぢめられる政策を2つあげる。', 'たとえば、父親のための育児休業と、時間あたりの賃金が下がらない柔軟な働き方。', 'どちらも世話の負担を分け合う。'],
        ['差が「おもに同じ仕事に別の賃金」ではない理由を2文で説明する。', '差の多くは、子どものあとに人がちがう仕事とちがう時間で働くことから生まれる。原因は仕事と家族のしくみにある。', 'これで、どの解決が意味をもつかが変わる。']]
    },
    lso8: {
      w: ['Youth teams grouped children by calendar year, so January-born children were often almost a year older, bigger and more skilled.',
        'The Matthew effect: an early advantage brings better chances, which make the advantage grow.',
        'Taking birth month into account keeps younger children in the game until the age gap stops mattering.'],
      wj: ['子どものチームは生まれた年で分けたので、1月生まれの子はほぼ1歳年上で、体も技術も上のことが多かった。',
        'マタイ効果：はじめの小さな有利さがよりよいチャンスを生み、有利さが大きくなる。',
        '生まれ月を考えに入れると、年のちがいが関係なくなるまで、年下の子どもが続けられる。'],
      q: [['Why did a small age difference at age nine become a big difference among adult players?', 'Older children were picked for the best teams, got better coaching and more games, and the extra practice added up', ['January babies are born stronger', 'Coaches liked January birthdays', 'Younger children never practiced'], 'The first selection gave unequal chances, and unequal chances built unequal skill over the years.'],
        ['In one school, the youngest children in each class are twice as likely to be placed in a slower reading group. What should the school check first?', 'Whether it is mistaking normal age differences for low ability', ['Whether the youngest children are lazy', 'Whether the reading books are too long', 'Whether the teachers like older children better'], 'The relative age effect appears in schools too; comparing children by age within the class avoids the trap.']],
      qj: [['9歳のときの小さな年のちがいが、大人の選手では大きなちがいになったのはなぜ？', '年上の子が強いチームに選ばれ、よいコーチと多くの試合を得て、その練習が積み重なったから', ['1月生まれの赤ちゃんは強く生まれる', 'コーチが1月の誕生日を好きだった', '年下の子はまったく練習しなかった'], '最初の選抜が不平等なチャンスを生み、不平等なチャンスが何年もかけて不平等な技術を作った。'],
        ['ある学校では、各クラスでいちばん年下の子どもが、ゆっくり進む読みのグループに入れられる率が2倍です。学校がまず確かめるべきことは？', 'ふつうの年のちがいを、能力の低さとまちがえていないか', ['年下の子がなまけていないか', '読む本が長すぎないか', '先生が年上の子をひいきしていないか'], '相対年齢効果は学校にも出る。クラスの中で年齢ごとにくらべると、このわなをさけられる。']],
      x: [['A country moves its school-entry cutoff from 1 January to 1 September. What would the relative age effect predict?', 'Children born in September, now the oldest in each group, would be over-represented in top teams and classes', ['January-born children would still always win', 'Birth month would stop mattering completely', 'Only children born in December would benefit'], 'The advantage follows the cutoff, not the month itself.'],
        ['Which example best shows the Matthew effect?', 'A scientist who is already famous gets most of the credit for a finding shared with an unknown co-author', ['Two runners finish in a tie', 'A lottery winner is picked at random', 'Every student in a class gets the same grade'], 'Merton first described the effect in science: those who already have recognition get more.']],
      xj: [['ある国が、入学の区切りを1月1日から9月1日に変えました。相対年齢効果から予想できるのは？', '各グループでいちばん年上になる9月生まれの子が、強いチームや上のクラスに多くなる', ['1月生まれの子がいつまでも勝つ', '生まれ月はまったく関係なくなる', '12月生まれの子だけが得をする'], '有利さは月そのものではなく、区切りについていく。'],
        ['マタイ効果をいちばんよく示す例は？', 'すでに有名な科学者が、無名の共同研究者との発見の手がらの多くを得る', ['2人のランナーが同着になる', 'くじの当選者が無作為に選ばれる', 'クラスの全員が同じ成績をもらう'], 'マートンは最初にこの効果を科学で説明した。すでに認められている人が、もっと得る。']],
      f: { tr: 'Think of a team, class or competition you took part in. Write three sentences: how people were grouped or chosen, who had an early advantage, and whether that advantage grew over time.',
        trj: '参加したチーム、クラス、大会を1つ思いうかべる。3文書く：人がどう分けられ、選ばれたか、だれがはじめに有利だったか、その有利さが時間とともに大きくなったか。',
        tm: 'In my elementary school, the teacher chose a "reading leader" group in the first month based on how fluently we read aloud. The children chosen were mostly the older ones, who simply had more practice. They got harder books and more chances to read in front of the class, and by sixth grade the gap between the groups was much larger than at the start.',
        tmj: '小学校で、先生は最初の月に、音読のなめらかさで「読みのリーダー」のグループを選んだ。選ばれたのは、練習が多かっただけの年上の子がほとんどだった。その子たちはむずかしい本と、クラスの前で読むチャンスを多くもらい、6年生のころにはグループの差は最初よりずっと大きくなっていた。',
        refs: ['Roger H. Barnsley, A. H. Thompson and P. E. Barnsley, "Hockey success and birthdate: The relative age effect", Canadian Association for Health, Physical Education, and Recreation Journal (1985)', 'Robert K. Merton, "The Matthew Effect in Science", Science 159 (1968)'] },
      ...RD(src('Emma Lager, Kimmo Sorjonen and Marika Melin, "The relative age effect in selection of ab initio pilots: Revisiting Gladwell’s famous claims", Heliyon (2024)', 'エマ・ラーゲルら「パイロット候補生の選抜での相対年齢効果：グラッドウェルの有名な主張を見直す」（Heliyon、2024年。英語）', PMC(11422595), 25,
          'This study found no relative age effect among adult pilot applicants. Does that contradict the hockey finding? Suggest why the effect might fade in adults.', 'この研究は、大人のパイロット志願者では相対年齢効果を見つけなかった。これはホッケーの発見と矛盾するか。大人では効果が消えるかもしれない理由を考える。'),
        src('Alberto de la Rubia, Jorge Lorenzo-Calvo and Alberto Lorenzo, "Does the Relative Age Effect Influence Short-Term Performance and Sport Career in Team Sports? A Qualitative Systematic Review", Frontiers in Psychology (2020), Introduction and Discussion', '「相対年齢効果はチームスポーツの短期の成績と競技人生に影響するか：質的なシステマティック・レビュー」（2020年）序論と考察（英語）', PMC(7538615), 25,
          'In which sports and ages is the effect strongest? Write down one way some sports organizations have tried to reduce it.', 'どのスポーツと年齢で効果がいちばん強いか。効果をへらすためにスポーツ団体がためした方法を1つ書く。'),
        tb('soc', '16.2', 'Theoretical Perspectives on Education', '16-2-theoretical-perspectives-on-education', 20, 'What is tracking? How could tracking create a Matthew effect in schools?', 'トラッキング（能力別の振り分け）とは何か。それが学校でマタイ効果を生むのはどうしてか。'),
        tb('soc', '16.3', 'Issues in Education', '16-3-issues-in-education', 16, 'Pick one issue from the section and explain how an early advantage or disadvantage could grow over the years.', '節の問題を1つ選び、はじめの有利さ・不利さが年とともにどう大きくなりうるか説明する。'),
        qp('soc', 16, 'section-quiz', 10), qp('soc', 16, 'short-answer', 10)),
      px: [['Explain the relative age effect in hockey in three steps.', 'Teams group children by calendar year; January-born children are older and bigger, so coaches pick them for top teams; better training makes the gap grow.', 'A small difference becomes a large one through selection.'],
        ['Define the Matthew effect and say who named it.', 'Those who have an advantage get more, so it grows; Robert Merton named it after a line in the Gospel of Matthew.', 'He first saw it in how scientists get credit.'],
        ['How can the relative age effect appear in schools?', 'The youngest children in a class may be judged slower or less able, simply because they are younger, and placed in lower groups.', 'The same mechanism as in sport.'],
        ['Suggest one way a sports club could reduce the effect.', 'For example, compare children only with others born in the same half of the year, or delay selection until age 14 or later.', 'Some clubs use "birthday banding" or later selection.'],
        ['Why might the effect be weaker among adults?', 'At adult ages a one-year difference in birth date no longer means a big difference in size or skill, and other factors matter more.', 'This fits the pilot study.'],
        ['Give one other example of the Matthew effect from daily life.', 'For example, a video with many views is recommended more by an app, so it gets even more views.', 'Early success brings more visibility, which brings more success.']],
      pxj: [['ホッケーでの相対年齢効果を3つの段階で説明する。', 'チームは生まれた年で子どもを分ける。1月生まれの子は年上で大きく、コーチは強いチームに選ぶ。よい練習で差が大きくなる。', '小さなちがいが、選抜を通して大きくなる。'],
        ['マタイ効果を定義し、だれが名づけたか書く。', '有利な人がもっと得て、有利さが大きくなること。ロバート・マートンが、マタイによる福音書の一節から名づけた。', '彼は最初に、科学者の手がらのつき方で見つけた。'],
        ['相対年齢効果は学校でどう表れうるか。', 'クラスでいちばん年下の子は、年下だというだけで遅い・できないと見られ、下のグループに入れられることがある。', 'スポーツと同じしくみ。'],
        ['スポーツクラブが効果をへらす方法を1つ提案する。', 'たとえば、同じ半年に生まれた子どうしだけでくらべる。選抜を14歳以降までおくらせる。', '生まれ月でグループを分けたり、選抜をおくらせたりするクラブがある。'],
        ['大人では効果が弱くなるかもしれないのはなぜか。', '大人になると、1年の生まれのちがいは体や技術の大きなちがいにならず、ほかの要因のほうが大事になる。', 'パイロットの研究と合う。'],
        ['毎日の暮らしからマタイ効果の例を1つあげる。', 'たとえば、再生回数の多い動画はアプリにもっとすすめられ、さらに再生される。', 'はじめの成功が目立つことを生み、目立つことがさらに成功を生む。']]
    },
    lso9: {
      w: ['The brothers cut the menu, split the work into simple exact steps and set rules for each one, like a factory line.',
        'Weber warned that systems built for efficiency could trap people inside them, leaving little freedom or meaning: the iron cage.',
        'Every rational system brings real gains and real costs, so a sociologist asks what each one gains and what it takes away.'],
      wj: ['兄弟はメニューをへらし、仕事をかんたんで正確な手順に分け、1つずつに決まりを作った。工場のラインのように。',
        'ウェーバーは、効率のために作ったしくみが人をとじこめ、自由や意味をほとんど残さなくなると警告した。鉄のおり。',
        'どの合理的なしくみにも本当の得と本当の損がある。だから社会学者は、それぞれが何を得て、何をうばうかを問う。'],
      q: [['Why did Ritzer use a hamburger chain to describe something much bigger than food?', 'Its four goals of efficiency, counting, predictability and control were spreading to schools, offices and many other places', ['Because he only studied restaurants', 'Because hamburgers are the most popular food', 'Because the chain paid for his research'], 'The chain was a clear model of rationalization, a process Weber had seen spreading through modern life.'],
        ['A delivery app times every stop and lowers a rider’s rating if he takes two minutes longer than the map says. Which pair of ideas fits best?', 'Control through technology (McDonaldization) and the risk of Weber’s iron cage', ['Weak ties and social capital', 'The Matthew effect and relative age', 'Folkways and mores'], 'The app counts and controls every step; the cost is the rider’s freedom to work in his own way.']],
      qj: [['リッツアが、食べ物よりずっと大きなものを説明するのに、ハンバーガーのチェーンを使ったのはなぜ？', '効率・計算・予測できること・管理という4つの目標が、学校や職場など多くの場所に広がっていたから', ['レストランしか研究しなかったから', 'ハンバーガーがいちばん人気の食べ物だから', 'チェーンが研究のお金を出したから'], 'チェーンは、ウェーバーが近代の暮らしに広がるのを見た「合理化」の、わかりやすい見本だった。'],
        ['配達アプリが、配達のひとつひとつの時間をはかり、地図の予定より2分おそいと配達員の評価を下げます。いちばん合う2つの考えは？', '技術による管理（マクドナルド化）と、ウェーバーの鉄のおりの危険', ['弱いつながりと社会関係資本', 'マタイ効果と相対年齢', 'フォークウェイズとモーレス'], 'アプリはすべての段階を数え、管理する。その代わりに配達員は、自分なりに働く自由を失う。']],
      x: [['A hospital introduces a strict checklist for every surgery, and mistakes drop sharply. What does this show about rationalization?', 'Rules and set procedures can bring real gains, such as safety and equal treatment', ['Rules always make things worse', 'Doctors no longer need training', 'Hospitals should copy fast-food menus'], 'Weber and Ritzer both saw real benefits in rational systems, not only costs.'],
        ['A city plans to replace all its library staff with self-service machines to save money. Which question would Weber most want it to ask?', 'What will people gain in efficiency, and what will they lose in human contact and meaning?', ['How fast can the machines be installed?', 'Which machine has the brightest screen?', 'How can it add more machines next year?'], 'A sociologist weighs both the gains and the costs of a rational system.']],
      xj: [['ある病院が、すべての手術に厳しいチェックリストを入れ、ミスが大きくへりました。これは合理化について何を示す？', '決まりと決まった手順は、安全や平等なあつかいのような本当の得をもたらしうる', ['決まりはいつも物事を悪くする', '医師はもう訓練がいらない', '病院はファストフードのメニューをまねるべき'], 'ウェーバーもリッツアも、合理的なしくみに損だけでなく本当の得も見た。'],
        ['ある市が、お金をへらすために、図書館の職員を全部セルフサービスの機械に代えようとしています。ウェーバーがいちばん問ってほしいことは？', '人は効率で何を得て、人とのふれあいと意味で何を失うか', ['機械をどれだけ速く入れられるか', 'どの機械の画面がいちばん明るいか', '来年どうやって機械をふやすか'], '社会学者は、合理的なしくみの得と損の両方をはかりにかける。']],
      f: { tr: 'Choose a place you use often (a café chain, a school office, an app). Write three sentences: one sign of efficiency, predictability, counting or control there; one gain it brings you; and one cost.',
        trj: 'よく使う場所を1つ選ぶ（カフェのチェーン、学校の事務室、アプリ）。3文書く：そこにある効率・予測できること・計算・管理のしるしを1つ、それで自分が得るものを1つ、失うものを1つ。',
        tm: 'At the convenience store near my home, the self-checkout tells me each step and the coffee machine makes the same cup every time. I gain speed: I can buy lunch in two minutes, even at midnight. The cost is that I no longer talk with the staff, and the shop feels the same as every other branch.',
        tmj: '家の近くのコンビニでは、セルフレジが手順を1つずつ教え、コーヒーの機械は毎回同じ1杯を作る。得るのは速さで、真夜中でも2分で昼ごはんが買える。失うのは、店の人と話さなくなったことと、店がほかのどの店とも同じに感じられること。',
        refs: ['George Ritzer, The McDonaldization of Society (1993)', 'Max Weber, The Protestant Ethic and the Spirit of Capitalism (1905) and Economy and Society (1922)'] },
      ...RD(src('Frederick Winslow Taylor, The Principles of Scientific Management (1911), Chapter I "Fundamentals of Scientific Management"', 'フレデリック・ウィンズロー・テイラー『科学的管理法』（1911年）1章「科学的管理の基本」（英語）', GB(6435), 45,
          'Taylor promised that scientific management would help both owners and workers. Find his main argument, and name one thing he leaves out that Weber would worry about.', 'テイラーは、科学的管理が持ち主にも働き手にも役立つと約束した。その中心の議論を見つけ、ウェーバーなら心配する、テイラーが書いていないことを1つあげる。'),
        src('Henry Ford with Samuel Crowther, My Life and Work (1922), Chapter V "Getting into Production"', 'ヘンリー・フォード（サミュエル・クラウザーと）『わが一生と事業』（1922年）5章「生産に入る」（英語）', GB(7213), 38,
          'How did the moving assembly line change the time to build one car part? List three of Ford’s rules that the McDonald brothers would later use too.', '動く組み立てラインは、車の部品1つを作る時間をどう変えたか。のちにマクドナルド兄弟も使うフォードの決まりを3つあげる。'),
        tb('soc', '6.3', 'Formal Organizations', '6-3-formal-organizations', 15, 'List the features of Weber’s ideal bureaucracy and the four parts of McDonaldization. Give one example of each from your life.', 'ウェーバーの理念型の官僚制の特徴と、マクドナルド化の4つの要素をあげる。それぞれ自分の暮らしから例を1つ。'),
        qp('soc', 6, 'section-quiz', 10)),
      px: [['Name the four goals of McDonaldization.', 'Efficiency, calculability (counting everything), predictability and control, often through machines.', 'Ritzer, 1993.'],
        ['What did Weber mean by rationalization?', 'The process by which modern life is organized more and more by rules, numbers, procedures and offices.', 'Ritzer built McDonaldization on this idea.'],
        ['What is the iron cage?', 'Weber’s image of systems so efficient and rule-bound that people inside them lose freedom and meaning.', 'It warns about the cost of rationalization.'],
        ['Name one real gain and one real cost of rational systems.', 'Gain: low prices and equal treatment under clear rules. Cost: boring, scripted work and little room for personal judgment.', 'A sociologist looks at both.'],
        ['How was Taylor’s scientific management a step toward McDonaldization?', 'He broke work into small timed steps and set the one best way to do each, which made work efficient and controllable.', 'Ford and the McDonald brothers used the same logic.'],
        ['Describe a "McDonaldized" part of school or work and suggest one way to make it more human.', 'For example, judging classes only by test scores; add teacher comments and student projects so learning is not reduced to numbers.', 'Keep the gains, reduce the costs.']],
      pxj: [['マクドナルド化の4つの目標をあげる。', '効率、計算できること（すべてを数える）、予測できること、管理（機械によることが多い）。', 'リッツア、1993年。'],
        ['ウェーバーの合理化とは何か。', '近代の暮らしが、決まり・数字・手続き・役所によって、ますます組み立てられていく動き。', 'リッツアはこの考えの上にマクドナルド化を作った。'],
        ['鉄のおりとは何か。', 'あまりに効率的で決まりにしばられたしくみの中で、人が自由と意味を失うという、ウェーバーのたとえ。', '合理化の代わりにはらうものへの警告。'],
        ['合理的なしくみの本当の得と本当の損を1つずつあげる。', '得：安い値段と、はっきりした決まりのもとでの平等なあつかい。損：たいくつで台本どおりの仕事と、自分で判断する余地の少なさ。', '社会学者は両方を見る。'],
        ['テイラーの科学的管理は、どうマクドナルド化への一歩だったか。', '仕事を時間をはかった小さな段階に分け、それぞれの唯一最善のやり方を決めた。それで仕事が効率的で管理しやすくなった。', 'フォードもマクドナルド兄弟も同じ考え方を使った。'],
        ['学校か職場の「マクドナルド化」された部分を1つ書き、もっと人間らしくする方法を1つ提案する。', 'たとえば、クラスをテストの点だけで判断すること。先生のコメントや生徒のプロジェクトを足し、学びを数字だけにしない。', '得は残し、損はへらす。']]
    },
    lso10: {
      w: ['Jacobs saw that street safety came mainly from eyes on the street: shopkeepers, neighbors and passers-by watching through the day.',
        'In 2005 Seoul removed an elevated road and restored the Cheonggyecheon stream beneath it, bringing walking life back to the area.',
        'One huge parking lot empties the street of the mixed daily uses that keep people around, so fewer eyes watch it.'],
      wj: ['ジェイコブズは、通りの安全はおもに「通りの目」から来ると見た。店の人、近所の人、通る人が、1日じゅう見ていること。',
        '2005年にソウルは高架道路を取りはらい、その下の清渓川（チョンゲチョン）をよみがえらせ、歩く人のにぎわいをもどした。',
        '大きな駐車場1つは、人をそこにいさせる、いろいろな毎日の使い方を通りからなくす。だから見ている目がへる。'],
      q: [['Why did Jacobs think streets that mixed shops, homes and offices were safer?', 'Different uses bring people at different hours, so someone is almost always there to notice what happens', ['Mixed streets have more police stations', 'Shops are built with stronger walls', 'Offices lock the street at night'], 'Safety comes from a steady flow of ordinary people, which mixed uses create.'],
        ['Mina’s city wants to make a dark underpass safer. Plan A adds police patrols at night. Plan B opens small shops and a café at both ends that stay open late. Which plan follows Jacobs most closely?', 'Plan B, because it brings people and natural watchers to the place through the day and evening', ['Plan A, because only police create safety', 'Neither, because underpasses cannot change', 'Both are the same in Jacobs’s view'], 'Jacobs looked to everyday life, not only to police, for street safety.']],
      qj: [['ジェイコブズが、店・家・事務所がまざった通りのほうが安全だと考えたのはなぜ？', 'ちがう使い方は、ちがう時間に人を呼ぶので、何かが起きればたいていだれかが気づくから', ['まざった通りには交番が多いから', '店はかべがじょうぶだから', '事務所が夜に通りに鍵をかけるから'], '安全は、ふつうの人のたえまない流れから生まれ、まざった使い方がそれを作る。'],
        ['ミナの市は、暗い地下道を安全にしたいと考えています。案Aは夜の警察の見回りをふやす。案Bは両はしに夜おそくまで開く小さな店とカフェを開く。ジェイコブズにいちばん近いのは？', '案B。昼から夜まで人と、自然に見る目を、その場所に呼ぶから', ['案A。安全を作るのは警察だけだから', 'どちらでもない。地下道は変えられないから', 'ジェイコブズの考えではどちらも同じ'], 'ジェイコブズは、通りの安全を警察だけでなく、毎日の暮らしに求めた。']],
      x: [['A new district has wide roads, huge blocks and only office towers. Why would Jacobs expect it to feel unsafe at night?', 'After work hours almost nobody is there, so there are no eyes on the street', ['Office towers attract criminals', 'Wide roads are always dangerous for cars only', 'Nothing; it should feel very safe'], 'A single use empties the street for many hours of the day.'],
        ['Which change would Jacobs most likely support?', 'Turning a highway ramp into a walkable street with shops on both sides', ['Replacing old buildings with one giant tower', 'Closing small shops to widen a road', 'Building a wall around a park'], 'She favored mixed uses, short blocks and street life over large clearance projects.']],
      xj: [['新しい地区は、広い道路、とても大きな区画、オフィスビルだけでできています。ジェイコブズが、そこは夜に安全でないと感じられると予想するのはなぜ？', '仕事の時間が終わるとほとんどだれもいなくなり、通りの目がないから', ['オフィスビルは犯罪者を引きよせる', '広い道路は車にとってだけ危ない', '何もない。とても安全に感じられるはず'], '1つだけの使い方は、1日の多くの時間、通りを空っぽにする。'],
        ['ジェイコブズが支持しそうな変化は？', '高速道路の出入り口を、両側に店がある歩ける通りに変える', ['古い建物を1つの巨大なタワーに建てかえる', '道路を広げるために小さな店を閉じる', '公園のまわりにかべを作る'], '彼女は、大きな取りこわしより、まざった使い方・短い区画・通りのにぎわいを好んだ。']],
      f: { tr: 'Walk along one street near you for 15 minutes. Write three sentences: how many kinds of uses you saw (homes, shops, schools and so on), where people were watching the street, and one place that felt empty and why.',
        trj: '近くの通りを15分歩く。3文書く：何種類の使い方を見たか（家、店、学校など）、どこで人が通りを見ていたか、空っぽに感じた場所を1つとその理由。',
        tm: 'On my street I saw apartments, a convenience store, two cafés, a hair salon, a church and an elementary school. The convenience store clerk and the older people sitting in front of the salon could see the whole crossing. The block next to the new parking garage felt empty, because there were no doors or windows facing the sidewalk.',
        tmj: 'わたしの通りには、アパート、コンビニ、カフェ2つ、美容室、教会、小学校があった。コンビニの店員と、美容室の前にすわるお年よりは、交差点全体が見えていた。新しい立体駐車場のとなりの区画は空っぽに感じた。歩道に向いたドアも窓もなかったから。',
        refs: ['Jane Jacobs, The Death and Life of Great American Cities (1961)', 'Landscape Architecture Foundation, Cheonggyecheon Stream Restoration Project (case study brief)'] },
      ...RD(src('Jacob A. Riis, How the Other Half Lives: Studies among the Tenements of New York (1890), Chapters I "Genesis of the Tenement" and II "The Awakening"', 'ジェイコブ・リース『向こう半分の人々の暮らし：ニューヨークの安アパートの研究』（1890年）1章「安アパートの始まり」と2章「目ざめ」（英語）', GB(45502), 30,
          'How did the tenements of New York come to be so crowded? What would Jacobs agree with in Riis’s account, and what would she question?', 'ニューヨークの安アパートは、どうしてそれほど混み合うようになったか。リースの説明のうち、ジェイコブズが賛成しそうなことと、疑いそうなことは何か。'),
        src('Friedrich Engels, The Condition of the Working-Class in England in 1844 (1845), chapter "The Great Towns", opening pages on London', 'フリードリヒ・エンゲルス『イギリスにおける労働者階級の状態』（1845年）「大都市」の章のはじめ、ロンドンのところ（英語）', GB(17306), 25,
          'Engels describes people in the London crowd passing each other "as though they had nothing in common". How is a crowded street different from a street with eyes on it?', 'エンゲルスは、ロンドンの人ごみで人が「まるで何も共通点がないかのように」すれちがうと書く。混んだ通りと、通りの目がある通りは、どうちがうか。'),
        src('Landscape Architecture Foundation, Cheonggyecheon Stream Restoration Project (Landscape Performance case study brief)', 'ランドスケープ・アーキテクチャー財団「清渓川の復元」（事例のまとめ。英語）', 'https://www.landscapeperformance.org/case-study-briefs/cheonggyecheon-stream-restoration', 12,
          'List three measured results of the restoration. Which of them would Jacobs care most about, and why?', '復元の、はかられた結果を3つあげる。ジェイコブズがいちばん気にかけそうなのはどれで、なぜか。'),
        tb('soc', '20.2', 'Urbanization', '20-2-urbanization', 16, 'What is suburbanization and what is gentrification? Give one gain and one cost of each.', '郊外化とジェントリフィケーションとは何か。それぞれの得と損を1つずつあげる。'),
        qp('soc', 20, 'section-quiz', 10), qp('soc', 20, 'short-answer', 10)),
      px: [['What did Jacobs mean by "eyes on the street"?', 'The natural watching by shopkeepers, residents and passers-by that keeps a busy street safe throughout the day.', 'Safety from everyday life, not only from police.'],
        ['Name three features of streets that Jacobs said stayed lively and safe.', 'Mixed uses (homes, shops, offices), short blocks, and a mix of old and new buildings.', 'Each brings different people at different times.'],
        ['Why did Jacobs oppose many large clearance projects?', 'They destroyed the web of daily life (small shops, neighbors, street activity) that made neighborhoods work.', 'Robert Moses’s highway plans were her famous example.'],
        ['What happened at Cheonggyecheon, and what does it show?', 'In 2005 Seoul removed an elevated road and restored the stream; walking life returned, showing that cities can undo car-centered planning.', 'Many cities have since removed highways.'],
        ['Explain the difference between a crowded street and a street with eyes on it.', 'A crowded street has many people passing without attention; a street with eyes has people who stay, know the place and notice what happens.', 'Engels’s London crowd versus Jacobs’s sidewalk.'],
        ['Suggest one change to a street you know that would add eyes on the street.', 'For example, let the ground floor of a new apartment building have small shops and windows facing the sidewalk.', 'Doors and windows facing the street invite watching.']],
      pxj: [['ジェイコブズの「通りの目」とは何か。', '店の人、住む人、通る人が自然に見ていること。それがにぎやかな通りを1日じゅう安全にする。', '安全は警察だけでなく、毎日の暮らしから。'],
        ['ジェイコブズが、にぎやかで安全なままだと言った通りの特徴を3つあげる。', 'まざった使い方（家・店・事務所）、短い区画、古い建物と新しい建物のまざり。', 'どれも、ちがう時間にちがう人を呼ぶ。'],
        ['ジェイコブズが多くの大きな取りこわしの計画に反対したのはなぜか。', '地域を成り立たせていた毎日の暮らしの網（小さな店、近所の人、通りの動き）をこわしたから。', 'ロバート・モーゼスの高速道路の計画が有名な例。'],
        ['清渓川で何があったか。それは何を示すか。', '2005年にソウルは高架道路を取りはらい、川をよみがえらせた。歩く人のにぎわいがもどり、車中心の都市計画は元にもどせると示した。', 'その後、多くの都市が高速道路を取りはらった。'],
        ['混んだ通りと、通りの目がある通りのちがいを説明する。', '混んだ通りは、多くの人が気にとめずに通りすぎる。通りの目がある通りには、そこにとどまり、場所を知り、何が起きるかに気づく人がいる。', 'エンゲルスのロンドンの人ごみと、ジェイコブズの歩道。'],
        ['知っている通りに、通りの目をふやす変化を1つ提案する。', 'たとえば、新しいマンションの1階に小さな店を入れ、歩道に向いた窓をつける。', '通りに向いたドアと窓が、見ることをさそう。']]
    },
    lso11: {
      w: ['Most people had heard about their new job from an acquaintance they saw only now and then, not from a close friend.',
        'Acquaintances move in other circles, so they carry news that your close friends, who know what you already know, cannot.',
        'Openings in a new field are known in other circles, and weak ties are the bridges that reach them.'],
      wj: ['多くの人は、新しい仕事を、親しい友だちではなく、ときどき会うだけの知り合いから聞いていた。',
        '知り合いはちがう輪の中にいるので、自分と同じことを知っている親しい友だちには運べない知らせを運ぶ。',
        '新しい分野の空きは、ちがう輪の中で知られている。弱いつながりは、そこにとどく橋。'],
      q: [['Why did the LinkedIn experiment raise ethical questions even though its findings were useful?', 'About 20 million users had their suggestions changed as part of an experiment without being told', ['It cost users money', 'It was done only on paper', 'It proved Granovetter completely wrong'], 'Research on real people needs to consider consent, even when the results are valuable.'],
        ['Jun’s five closest friends all work at the same company and live in the same area. He wants a job in a new industry. Why might they be less helpful than he hopes?', 'They hear the same news he does, so they rarely know about openings in other circles', ['Close friends never help each other', 'They are not allowed to talk about jobs', 'Friends always give wrong information'], 'Strong ties overlap; the new information sits outside the circle.']],
      qj: [['LinkedIn の実験が、役に立つ発見をしたのに、倫理の問題を生んだのはなぜ？', '約2000万人の利用者が、知らされないまま実験としておすすめを変えられていたから', ['利用者がお金をとられたから', '紙の上だけで行われたから', 'グラノヴェッターが完全にまちがっていると示したから'], '本当の人についての研究は、結果に価値があっても、同意について考える必要がある。'],
        ['ジュンのいちばん親しい友だち5人は、みな同じ会社で働き、同じ地域に住んでいます。ジュンは新しい業界の仕事がほしいと思っています。友だちが思ったほど助けにならないかもしれないのはなぜ？', '友だちはジュンと同じ知らせを聞いているので、ちがう輪の中の空きをあまり知らないから', ['親しい友だちはけっして助け合わない', '仕事の話をしてはいけない決まりがある', '友だちはいつもまちがった情報をくれる'], '強いつながりは重なり合う。新しい情報は輪の外にある。']],
      x: [['The 2022 study found that people with only a few friends in common helped job seekers more than people with many or none. What does this add to Granovetter’s idea?', 'Ties that are weak but not too weak may be most useful: close enough to help, distant enough to bring new information', ['Strong ties are always the most useful', 'Networks do not matter for jobs', 'Only strangers can help'], 'The best bridges mix some trust with access to different circles.'],
        ['Which plan uses social capital in Granovetter’s sense?', 'Asking a former teacher to introduce you to someone who works in the field you want', ['Saving money in a bank', 'Studying alone for a test', 'Buying a newer phone'], 'Social capital is the resources that come through relationships.']],
      xj: [['2022年の研究は、共通の友だちが少しだけいる人が、多くいる人や0の人より、仕事さがしを助けたと見つけました。これはグラノヴェッターの考えに何を足す？', '弱いが弱すぎないつながりがいちばん役立つかもしれない。助けるほどには近く、新しい情報を運ぶほどには遠い', ['強いつながりがいつもいちばん役立つ', '人のつながりは仕事に関係ない', '知らない人だけが助けになる'], 'いちばんよい橋は、ある程度の信頼と、ちがう輪へのつながりをあわせもつ。'],
        ['グラノヴェッターの意味での社会関係資本を使う計画は？', '前の先生に、行きたい分野で働く人を紹介してもらう', ['銀行にお金をためる', 'ひとりで試験勉強をする', '新しいスマートフォンを買う'], '社会関係資本は、人とのつながりを通して得られる資源。']],
      f: { tr: 'List ten people you could contact this week and mark each as a strong tie (close friend or family) or a weak tie (acquaintance). Write three sentences: how many of each you have, which weak tie could bring you new information, and what you would ask them.',
        trj: '今週連絡できる人を10人書き出し、それぞれ強いつながり（親しい友だち・家族）か弱いつながり（知り合い）かをしるす。3文書く：それぞれ何人か、新しい情報をくれそうな弱いつながりはだれか、何をたずねるか。',
        tm: 'Of my ten people, six are strong ties and four are weak ties. A former classmate who now works at a game company is a weak tie who knows a world my friends do not. I would ask her what skills new staff in her team need and whether she knows anyone hiring.',
        tmj: '10人のうち、強いつながりは6人、弱いつながりは4人。ゲーム会社で働く前の同級生は、友だちの知らない世界を知っている弱いつながり。チームの新しい人にどんな技能が要るか、人をとっている人を知っているかをたずねたい。',
        refs: ['Mark S. Granovetter, "The Strength of Weak Ties", American Journal of Sociology 78(6) (1973)', 'Karthik Rajkumar and others, "A causal test of the strength of weak ties", Science 377 (2022)'] },
      ...RD(src('Mark S. Granovetter, "The Strength of Weak Ties", American Journal of Sociology 78(6) (1973) (scanned PDF)', 'マーク・グラノヴェッター「弱いつながりの強さ」（アメリカ社会学雑誌、1973年。スキャンした PDF。英語）', 'https://snap.stanford.edu/class/cs224w-readings/granovetter73weakties.pdf', 45,
          'What is a "bridge" in Granovetter’s argument, and why can only weak ties be bridges? Draw a small network of eight people to show it.', 'グラノヴェッターの議論の「橋」とは何か。なぜ弱いつながりだけが橋になれるのか。8人の小さな網を絵にして示す。'),
        tb('soc', '6.1', 'Types of Groups', '6-1-types-of-groups', 16, 'What is the difference between primary and secondary groups? Where do weak ties fit?', '一次集団と二次集団のちがいは何か。弱いつながりはどこに入るか。'),
        tb('soc', '6.2', 'Group Size and Structure', '6-2-group-size-and-structure', 16, 'How does a group change when it grows from two to three people? Connect this to how networks spread information.', '2人から3人にふえると、集団はどう変わるか。これを、網が情報を広げるしくみと結びつける。'),
        qp('soc', 6, 'short-answer', 10), qp('soc', 4, 'short-answer', 10)),
      px: [['What did Granovetter find about how people heard about new jobs?', 'Many heard through a personal contact, and the contact was usually an acquaintance, not a close friend.', 'Boston-area study, 1973.'],
        ['Explain why weak ties bring new information.', 'Close friends know the same people and news as you; acquaintances move in other circles and bring news you have not heard.', 'Weak ties act as bridges between circles.'],
        ['Define social capital in Granovetter’s sense.', 'Resources, such as information and help, that come to a person through their relationships.', 'Networks are a kind of capital.'],
        ['What did the LinkedIn study of 20 million users find?', 'Moderately weak ties, people with only a few friends in common, helped users move to new jobs the most.', 'Published in Science in 2022.'],
        ['What is a bridge in a social network?', 'A tie that is the only link between two groups; information can only pass between the groups through it.', 'Granovetter argued bridges are almost always weak ties.'],
        ['Plan two concrete steps to strengthen your weak ties for a job search.', 'For example, send a short message to three former classmates in fields I am curious about, and attend one industry event a month.', 'Weak ties need light but regular contact.']],
      pxj: [['新しい仕事をどうやって聞いたかについて、グラノヴェッターは何を見つけたか。', '多くの人は個人のつながりから聞き、その相手はたいてい親しい友だちではなく知り合いだった。', 'ボストン近くの研究、1973年。'],
        ['弱いつながりが新しい情報を運ぶ理由を説明する。', '親しい友だちは自分と同じ人と知らせを知っている。知り合いはちがう輪にいて、聞いたことのない知らせを運ぶ。', '弱いつながりは輪と輪をつなぐ橋になる。'],
        ['グラノヴェッターの意味での社会関係資本を定義する。', '情報や助けなど、人とのつながりを通してその人にとどく資源。', '人の網は一種の資本。'],
        ['2000万人の LinkedIn の研究は何を見つけたか。', 'ほどほどに弱いつながり、つまり共通の友だちが少しだけいる人が、新しい仕事への移動をいちばん助けた。', '2022年にサイエンス誌に出た。'],
        ['人の網の中の「橋」とは何か。', '2つの集団をつなぐ、ただ1本のつながり。集団と集団の間の情報は、そこしか通れない。', 'グラノヴェッターは、橋はほとんどいつも弱いつながりだと論じた。'],
        ['仕事さがしのために弱いつながりを強める、具体的な2つの手順を計画する。', 'たとえば、気になる分野にいる前の同級生3人に短いメッセージを送り、月に1回、業界の集まりに行く。', '弱いつながりには、軽くて、でも定期的な連絡が要る。']]
    },
    lso12: {
      w: ['Parks was a trained activist and the secretary of the local NAACP, not a stranger to the movement.',
        'The one-day protest grew into a boycott that lasted 381 days, kept alive by walking and a volunteer car-sharing system.',
        'Lasting change usually needs networks, leaders and plans that exist before the famous moment.'],
      wj: ['パークスは訓練を受けた活動家で、地元の NAACP の書記だった。運動の外の人ではなかった。',
        '1日の抗議は381日続くボイコットになった。歩くことと、ボランティアの車の相乗りのしくみが支えた。',
        '長く続く変化には、たいてい、有名な瞬間より前からある人の網とリーダーと計画が要る。'],
      q: [['Why could Jo Ann Robinson’s group call a boycott on the very night of Parks’s arrest?', 'They already had an organization, members and a plan, so they could print and spread tens of thousands of flyers overnight', ['The bus company asked them to', 'Parks had printed the flyers herself in advance', 'The newspapers called the boycott for them'], 'Existing organization turned a single moment into mass action within hours.'],
        ['People in a neighborhood are angry about a dangerous crossing near a school. Many post angry comments online, but nothing changes for a year. Then parents form a group, collect accident data and meet the city council every month, and a crossing light is installed. Which lesson from Montgomery does this show?', 'Anger is common; change usually needs organization, leaders and a plan', ['Online anger alone changes rules quickly', 'Only one brave person can make change', 'Cities never respond to residents'], 'The same pattern appears in research on social movements again and again.']],
      qj: [['ジョー・アン・ロビンソンのグループが、パークスが逮捕されたその夜にボイコットを呼びかけられたのはなぜ？', 'すでに組織とメンバーと計画があったので、ひと晩で何万枚ものビラを刷ってくばれたから', ['バス会社にたのまれたから', 'パークスが前もって自分でビラを刷っていたから', '新聞が代わりにボイコットを呼びかけたから'], 'すでにあった組織が、1つの瞬間を数時間で大勢の行動に変えた。'],
        ['ある地域の人たちが、学校の近くの危ない横断歩道におこっています。多くの人がネットにおこったコメントを書きましたが、1年何も変わりません。そこで親たちがグループを作り、事故のデータを集め、毎月市議会と会い、信号がつきました。モンゴメリーのどの教えを示す？', 'いかりはどこにでもある。変化には、たいてい組織とリーダーと計画が要る', ['ネットのいかりだけで決まりはすぐ変わる', '変化を起こせるのは勇気ある1人だけ', '市は住民にけっしてこたえない'], '社会運動の研究では、同じパターンが何度も見られる。']],
      x: [['In social movement research, which of these is resource mobilization?', 'Gathering money, volunteers, cars and meeting places so a protest can last', ['Feeling angry about an injustice', 'Reading about a protest in a textbook', 'Waiting for the government to act'], 'Movements last when they can gather and use resources.'],
        ['A history book says, "The boycott began because one woman was tired." What is the best correction?', 'Parks was a trained activist, and the boycott was planned and carried out by existing groups and churches', ['The boycott never happened', 'Parks was paid by the bus company', 'The boycott lasted only one day'], 'The real story is about organization that existed before the famous moment.']],
      xj: [['社会運動の研究で、資源動員にあたるのは？', '抗議が続くように、お金・ボランティア・車・集まる場所を集めること', ['不正にいかりを感じること', '教科書で抗議について読むこと', '政府が動くのを待つこと'], '運動は、資源を集めて使えるときに続く。'],
        ['ある歴史の本に「ボイコットは、1人の女性がつかれていたから始まった」とあります。いちばんよい直し方は？', 'パークスは訓練を受けた活動家で、ボイコットはすでにあったグループと教会が計画し、実行した', ['ボイコットは起きなかった', 'パークスはバス会社にお金をもらっていた', 'ボイコットは1日だけだった'], '本当の話は、有名な瞬間より前からあった組織の話。']],
      f: { tr: 'Choose a change you would like in your school, workplace or town. Write three sentences: who already cares about it (a network), who could lead, and the first concrete step of a plan.',
        trj: '学校・職場・町で起こしたい変化を1つ選ぶ。3文書く：すでにそれを気にかけている人（網）はだれか、だれがリーダーになれるか、計画の最初の具体的な一歩。',
        tm: 'I would like my apartment complex to add a safe place to park bicycles. About twenty residents already complain about stolen bikes in the group chat, and the woman who runs the residents’ association could lead. The first step is to collect photos and a list of thefts and bring them to next month’s association meeting.',
        tmj: 'わたしのマンションに、安全な自転車置き場をふやしたい。グループチャットで、もう20人ほどが自転車をぬすまれたと不満を言っていて、住民の会を運営している女性がリーダーになれる。最初の一歩は、写真とぬすまれた記録を集め、来月の住民の会に持っていくこと。',
        refs: ['Aldon D. Morris, The Origins of the Civil Rights Movement (1984)', 'Jo Ann Gibson Robinson, The Montgomery Bus Boycott and the Women Who Started It (1987)'] },
      ...RD(src('The Martin Luther King, Jr. Research and Education Institute (Stanford University), "Montgomery Bus Boycott"', 'スタンフォード大学キング研究所「モンゴメリーのバス・ボイコット」（英語）', 'https://kinginstitute.stanford.edu/montgomery-bus-boycott', 13,
          'List the groups and people who organized the boycott, and the date and result of the court ruling that ended it.', 'ボイコットを組織したグループと人を書き出し、それを終わらせた判決の日付と結果を書く。'),
        src('U.S. National Archives, "The Arrest Records of Rosa Parks" (lesson page with the original documents)', '米国国立公文書館「ローザ・パークスの逮捕の記録」（元の書類つきの教材ページ。英語）', 'https://www.archives.gov/education/lessons/rosa-parks', 8,
          'Look at the original police report. What facts does it record, and what does it leave out that the King Institute page tells you?', '元の警察の調書を見る。何が記録され、キング研究所のページが伝えることのうち何が書かれていないか。'),
        src('W. E. B. Du Bois, The Souls of Black Folk (1903), Chapter III "Of Mr. Booker T. Washington and Others"', 'W・E・B・デュボイス『黒人のたましい』（1903年）3章「ブッカー・T・ワシントン氏とほかの人々について」（英語）', GB(408), 40,
          'Du Bois disagreed with Washington about how to win equal rights. Summarize each side in two sentences. Which side does the Montgomery boycott look more like?', 'デュボイスは、平等な権利の勝ちとり方について、ワシントンと意見がちがった。それぞれの考えを2文でまとめる。モンゴメリーのボイコットは、どちらに近いか。'),
        tb('soc', '21.2', 'Social Movements', '21-2-social-movements', 25, 'Name the types of social movements and the stages a movement goes through. Place the Montgomery boycott in this scheme.', '社会運動の種類と、運動がたどる段階をあげる。モンゴメリーのボイコットを、その中に位置づける。'),
        qp('soc', 21, 'section-quiz', 10), qp('soc', 21, 'short-answer', 10)),
      px: [['What was Rosa Parks’s background before 1 December 1955?', 'She was a trained activist and the secretary of the Montgomery branch of the NAACP.', 'Not "one tired woman acting alone".'],
        ['Who printed the first flyers, and how many?', 'Jo Ann Robinson of the Women’s Political Council and her helpers printed tens of thousands overnight.', 'An existing organization made fast action possible.'],
        ['How did people keep the boycott going for 381 days?', 'They walked long distances and ran a volunteer car-sharing system with hundreds of cars; churches spread news and support.', 'Resources had to be organized for a long struggle.'],
        ['What ended the boycott?', 'In 1956 the US Supreme Court ruled that segregation on buses was unconstitutional.', 'The boycott and the court case worked together.'],
        ['State the main lesson that social movement research draws from cases like Montgomery.', 'Anger is common, but lasting change usually needs networks, leaders and planning that exist before the famous moment.', 'This is the core of resource mobilization theory.'],
        ['Why are popular stories about movements often simplified to one hero?', 'One person’s brave moment is easy to tell and remember, while the slow work of many organizers is less visible.', 'Simplified stories can hide how change really happens.']],
      pxj: [['1955年12月1日より前の、ローザ・パークスの経歴は。', '訓練を受けた活動家で、NAACP モンゴメリー支部の書記だった。', '「ひとりで行動したつかれた女性」ではない。'],
        ['最初のビラを刷ったのはだれで、何枚だったか。', '女性政治評議会のジョー・アン・ロビンソンと協力者が、ひと晩で何万枚も刷った。', 'すでにあった組織が、速い行動を可能にした。'],
        ['人々はどうやって381日ボイコットを続けたか。', '長い道のりを歩き、何百台もの車でボランティアの相乗りのしくみを運営した。教会が知らせと支えを広げた。', '長い戦いのために、資源を組織する必要があった。'],
        ['ボイコットを終わらせたのは何か。', '1956年に、アメリカの最高裁判所がバスの人種分離は憲法違反だと判断した。', 'ボイコットと裁判がいっしょにはたらいた。'],
        ['社会運動の研究が、モンゴメリーのような例から引き出すおもな教えを書く。', 'いかりはどこにでもあるが、長く続く変化には、たいてい有名な瞬間より前からある網とリーダーと計画が要る。', 'これが資源動員論の中心。'],
        ['運動についてのよく知られた話が、1人のヒーローの話にちぢめられがちなのはなぜか。', '1人の勇気ある瞬間は語りやすく覚えやすいが、多くのまとめ役のゆっくりした仕事は見えにくいから。', 'ちぢめた話は、変化が本当はどう起きるかをかくすことがある。']]
    },
    lso13: {
      w: ['The researchers first asked whether brighter lighting raised workers’ output.',
        'When two economists reanalyzed the original data in 2011, the effect looked much weaker than the legend, and things like the day of the week mattered.',
        'Being watched can change behavior, so a fair test compares with a group that gets the same attention but not the change.'],
      wj: ['研究者は、まず明かりを明るくすると働く人の生産が上がるかを調べた。',
        '2011年に2人の経済学者が元のデータを分析し直すと、効果は伝説よりずっと弱く、曜日のようなことが関係していた。',
        '見られていると行動が変わることがある。だから公平なためし方は、同じ注目を受けるが変化は受けないグループとくらべる。'],
      q: [['Why was it puzzling that output rose both when the lights were raised and when they were lowered?', 'It suggested that something other than the lighting, such as attention from the researchers, was changing behavior', ['It proved that light has no effect on anything', 'It showed that workers liked darkness best', 'It meant the factory had no lamps'], 'When results move the same way whatever you change, look for a hidden common cause.'],
        ['A school tests a new homework app with one class, and the principal visits that class every day during the test. Scores go up. What is the best next step?', 'Compare with a similar class that gets the same visits but not the app', ['Give the app to every school at once', 'Stop the principal’s visits and declare success', 'Ignore the scores because tests never mean anything'], 'A comparison group separates the effect of the app from the effect of being watched.']],
      qj: [['明かりを明るくしても暗くしても生産が上がったのが、ふしぎだったのはなぜ？', '明かりではない何か、たとえば研究者からの注目が、行動を変えていると考えられたから', ['光は何にも効果がないと証明したから', '働く人が暗いのをいちばん好んだと示したから', '工場にランプがなかったから'], '何を変えても結果が同じ方向に動くときは、かくれた共通の原因をさがす。'],
        ['ある学校が、1つのクラスで新しい宿題アプリをためし、そのあいだ校長が毎日そのクラスに来ました。点が上がりました。いちばんよい次の一歩は？', '同じように校長が来るが、アプリは使わない似たクラスとくらべる', ['すぐ全部の学校にアプリをくばる', '校長が来るのをやめて成功と発表する', 'テストに意味はないので点を無視する'], 'くらべるグループで、アプリの効果と見られていることの効果を分けられる。']],
      x: [['Which study design best reduces the Hawthorne effect?', 'Using a comparison group that is observed in the same way, and measuring quietly where ethics allow', ['Telling only the test group that they are being studied', 'Watching the test group much more closely than others', 'Using only one group and no comparison'], 'If both groups get the same attention, attention cannot explain the difference.'],
        ['A famous finding has been retold in textbooks for decades. Which step did the 2011 reanalysis show to be valuable?', 'Going back to the original data and analyzing it again', ['Retelling the story more vividly', 'Trusting it because it is famous', 'Deleting the original data'], 'Checking famous results with the original data is part of good science.']],
      xj: [['ホーソン効果をいちばんへらす研究の設計は？', '同じように見られるくらべるグループを置き、倫理がゆるすところでは目立たずにはかる', ['ためすグループにだけ、調べていると伝える', 'ためすグループをほかよりずっと注意して見る', '1つのグループだけでくらべない'], '両方のグループが同じ注目を受ければ、注目ではちがいを説明できない。'],
        ['ある有名な発見が、何十年も教科書でくり返されています。2011年の分析し直しは、どの一歩に価値があると示した？', '元のデータにもどって、もう一度分析すること', ['話をもっといきいきと語り直す', '有名だから信じる', '元のデータを消す'], '有名な結果を元のデータで確かめることは、よい科学の一部。']],
      f: { tr: 'Pick one claim you learned as a fact (from school, the news or social media). Write three sentences: where it came from, what original evidence would show whether it is true, and how you could check it.',
        trj: '事実として学んだ主張を1つ選ぶ（学校、ニュース、SNS から）。3文書く：どこから来たか、本当かどうかを示す元の証拠は何か、どうやって確かめられるか。',
        tm: 'I learned that we use only ten percent of our brains from a TV show when I was a child. Original evidence would be brain-imaging studies that show which areas are active during daily tasks. I could check it by searching a university or medical website, where I found that brain scans show activity across almost all areas.',
        tmj: '子どものころテレビで、人は脳の10%しか使っていないと聞いた。元の証拠になるのは、毎日の作業でどの部分がはたらくかを示す脳の画像の研究。大学か医療のウェブサイトで確かめられる。しらべると、脳の画像ではほとんどすべての部分がはたらいているとわかった。',
        refs: ['Steven D. Levitt and John A. List, "Was There Really a Hawthorne Effect at the Hawthorne Plant? An Analysis of the Original Illumination Experiments", American Economic Journal: Applied Economics 3(1) (2011)', 'Fritz J. Roethlisberger and William J. Dickson, Management and the Worker (1939)'] },
      ...RD(src('Jim McCambridge, John Witton and Diana R. Elbourne, "Systematic review of the Hawthorne effect: New concepts are needed to study research participation effects", Journal of Clinical Epidemiology (2014), Introduction, Results summary and Discussion', 'ジム・マッキャンブリッジら「ホーソン効果のシステマティック・レビュー：研究に参加することの効果を調べる新しい考えが要る」（2014年）序論・結果のまとめ・考察（英語）', PMC(3969247), 35,
          'What did the review conclude about whether the Hawthorne effect exists? Why do the authors suggest a new name and new concepts?', 'レビューは、ホーソン効果があるかどうかについて何と結論したか。著者が新しい名前と考えを提案するのはなぜか。'),
        src('Steven D. Levitt and John A. List, "Was There Really a Hawthorne Effect at the Hawthorne Plant?" (2011), abstract', 'スティーヴン・レヴィットとジョン・リスト「ホーソン工場に、本当にホーソン効果はあったのか」（2011年）要旨（英語）', AEA('10.1257/app.3.1.224'), 5,
          'What did the original data actually show, according to the abstract?', '要旨によると、元のデータは実際に何を示していたか。'),
        tb('soc', '2.1', 'Approaches to Sociological Research', '2-1-approaches-to-sociological-research', 16, 'List the steps of the scientific method as the book gives them. At which step does a comparison group matter?', '本があげる科学的方法の段階を書き出す。くらべるグループが大事になるのは、どの段階か。'),
        tb('soc', '2.2', 'Research Methods', '2-2-research-methods', 37, 'For each method (survey, field research, experiment, secondary data), give one strength and one blind spot. Where does the Hawthorne effect fit?', 'それぞれの方法（調査・フィールド調査・実験・既存のデータ）の強みと死角を1つずつあげる。ホーソン効果はどこに入るか。'),
        tb('soc', '2.3', 'Ethical Concerns', '2-3-ethical-concerns', 7, 'Why might measuring people "quietly" raise ethical concerns? How do researchers balance accuracy and consent?', '人を「目立たずに」はかることが、倫理の問題を生むのはなぜか。研究者は正確さと同意をどうつり合わせるか。'),
        qp('soc', 2, 'section-quiz', 10), qp('soc', 2, 'short-answer', 10)),
      px: [['What is the Hawthorne effect?', 'People change their behavior because they know they are being studied and are getting attention.', 'Named after the Hawthorne Works near Chicago.'],
        ['What did the 2011 reanalysis of the lighting data find?', 'The effect looked much weaker than the legend, and other factors, such as the day of the week, mattered.', 'Levitt and List went back to the original data.'],
        ['Why does a comparison group help?', 'If both groups get the same attention and only one gets the change, the difference between them can be credited to the change.', 'This is the basic logic of an experiment.'],
        ['Name four research methods sociologists use and one blind spot of one of them.', 'Surveys, interviews, experiments and long observation; for example, surveys rely on what people say, which may differ from what they do.', 'Each method has blind spots.'],
        ['Why should famous findings be checked again?', 'They may rest on weak data or be retold in a simplified way; checking with the original data keeps knowledge accurate.', 'Science corrects itself by re-checking.'],
        ['Design a fair one-week test of a new tool at work.', 'Give the tool to one team and not to a similar team, observe both teams in the same way, and compare results.', 'Equal attention, one difference.']],
      pxj: [['ホーソン効果とは何か。', '人は、調べられていて注目されているとわかると、行動を変える。', 'シカゴ近くのホーソン工場にちなむ。'],
        ['2011年の、明かりのデータの分析し直しは何を見つけたか。', '効果は伝説よりずっと弱く、曜日のようなほかの要因が関係していた。', 'レヴィットとリストが元のデータにもどった。'],
        ['くらべるグループが役立つのはなぜか。', '両方のグループが同じ注目を受け、片方だけが変化を受ければ、ちがいを変化のおかげと言えるから。', 'これが実験の基本の考え方。'],
        ['社会学者が使う調べ方を4つあげ、その1つの死角を書く。', '調査、インタビュー、実験、長い観察。たとえば、調査は人が言うことにたよるが、それはすることとちがうかもしれない。', 'どの方法にも死角がある。'],
        ['有名な発見をもう一度確かめるべきなのはなぜか。', '弱いデータにもとづいていたり、ちぢめて語られたりしているかもしれないから。元のデータで確かめると、知識が正確に保たれる。', '科学は確かめ直すことで自分を直す。'],
        ['職場で新しい道具を1週間公平にためす計画を立てる。', '1つのチームに道具を使わせ、似たチームには使わせない。両方を同じように見て、結果をくらべる。', '同じ注目で、ちがいは1つ。']]
    },
    lso14: {
      w: ['More Americans bowled than ever, but far fewer bowled in leagues, the clubs where people met every week.',
        'Social capital is the networks and trust that let people work together.',
        'Friendships grow from repeated contact over time, so a regular group gives the chance to keep meeting the same people.'],
      wj: ['ボウリングをするアメリカ人はかつてなく多かったが、毎週人が会うクラブであるリーグでするのは、ずっと少なくなった。',
        '社会関係資本は、人がいっしょにはたらくのを可能にする、つながりと信頼。',
        '友情は時間をかけたくり返しの出会いから育つ。だから決まったグループは、同じ人に会い続けるチャンスをくれる。'],
      q: [['Why did Putnam care about bowling leagues rather than bowling itself?', 'Leagues brought the same people together every week, building the networks and trust he called social capital', ['Leagues made people better at bowling', 'He wanted to sell bowling balls', 'Bowling alone is against the rules'], 'The point was the weekly meeting, not the sport.'],
        ['A town has many people who live alone. Plan A is a website listing every event in town. Plan B is a weekly cooking club that meets in the same place with the same members. Which plan fits Putnam best for building social capital?', 'Plan B, because regular meetings with the same people build ties and trust', ['Plan A, because more information always means more community', 'Neither, because social capital cannot be built', 'Both are exactly the same'], 'Social capital grows from repeated contact, which a list of events does not guarantee.']],
      qj: [['パットナムが、ボウリングそのものではなくボウリングのリーグを気にしたのはなぜ？', 'リーグは毎週同じ人を集め、彼が社会関係資本と呼んだつながりと信頼を育てたから', ['リーグでボウリングがうまくなったから', 'ボウリングの玉を売りたかったから', 'ひとりでボウリングするのは決まり違反だから'], '大事なのはスポーツではなく、毎週会うこと。'],
        ['ある町には、ひとりで暮らす人がたくさんいます。案Aは町のすべての行事をのせたウェブサイト。案Bは、同じ場所で同じメンバーが毎週集まる料理クラブ。社会関係資本を育てるのに、パットナムにいちばん合うのは？', '案B。同じ人との決まった集まりが、つながりと信頼を育てるから', ['案A。情報が多いほどいつも共同体がふえるから', 'どちらでもない。社会関係資本は育てられないから', '2つはまったく同じ'], '社会関係資本はくり返しの出会いから育つ。行事の一覧は、それを約束しない。']],
      x: [['Two towns have the same average income. Town A has many clubs and volunteer groups; Town B has few. What would Putnam expect?', 'Town A tends to have better schools, safer streets and a government that works better', ['Town B will be happier because people are busier', 'There will be no difference at all', 'Town A will be poorer because clubs cost money'], 'Putnam found that places with more social capital tended to do better on many measures.'],
        ['A critic says, "People are not joining less, just joining in new ways, like online." What would be a fair way to test this claim?', 'Measure both online and in-person participation over time, and compare the trust and help each one brings', ['Count only bowling leagues', 'Ask one friend what they think', 'Assume online groups are worthless'], 'Testing both forms side by side answers the critic with evidence.'],
        ['Which of these is an example of social capital?', 'Neighbors who trust each other enough to watch each other’s children', ['A bank account with savings', 'A new office building', 'A country’s capital city'], 'Social capital lives in relationships and trust, not in money or buildings.']],
      xj: [['2つの町は平均収入が同じです。A町にはクラブやボランティアのグループが多く、B町には少ししかありません。パットナムが予想するのは？', 'A町のほうが、学校がよく、通りが安全で、行政がよくはたらく傾向がある', ['人がいそがしいB町のほうが幸せ', 'まったくちがいはない', 'クラブにお金がかかるのでA町のほうが貧しい'], 'パットナムは、社会関係資本の多い場所は、多くの物差しでよい傾向があると見つけた。'],
        ['ある批判者が「人は参加しなくなったのではなく、ネットのような新しい形で参加しているだけだ」と言います。この主張を公平にためす方法は？', 'ネットと対面の両方の参加を時間を追ってはかり、それぞれがもたらす信頼と助けをくらべる', ['ボウリングのリーグだけを数える', '友だち1人にどう思うか聞く', 'ネットのグループには価値がないと決めつける'], '2つの形をならべてためすと、証拠で批判に答えられる。'],
        ['社会関係資本の例はどれ？', 'おたがいの子どもを見ていてもらえるほど、信頼し合っている近所の人たち', ['貯金の入った銀行口座', '新しいオフィスビル', '国の首都'], '社会関係資本は、お金や建物ではなく、関係と信頼の中にある。']],
      f: { tr: 'Count the groups you meet regularly (a club, a class, a team, a religious group, a regular online game). Write three sentences: how many there are, which one gives you the most trust or help, and one group you could join or rejoin.',
        trj: '決まって会うグループを数える（クラブ、クラス、チーム、宗教のグループ、いつもの オンラインゲーム）。3文書く：いくつあるか、いちばん信頼や助けをくれるのはどれか、入る（またはもどる）ことができるグループを1つ。',
        tm: 'I meet three groups regularly: my study group at work, a weekend futsal team and an online game guild. The futsal team gives me the most trust, because we have played every Saturday for two years and help each other move house. I could rejoin the volunteer group at the community center that I left when I changed jobs.',
        tmj: '決まって会うグループは3つ：職場の勉強会、週末のフットサルのチーム、オンラインゲームのギルド。いちばん信頼をくれるのはフットサルのチーム。2年間毎週土曜に試合をして、引っこしも手伝い合っている。仕事を変えたときにやめた、地域センターのボランティアのグループにもどれそう。',
        refs: ['Robert D. Putnam, Bowling Alone: The Collapse and Revival of American Community (2000)', 'Alexis de Tocqueville, Democracy in America, Volume 2 (1840)'] },
      ...RD(src('Alexis de Tocqueville, Democracy in America, Volume 2 (1840), Book II, Chapters V "Of the Use Which the Americans Make of Public Associations in Civil Life" and VI "Of the Relation Between Public Associations and Newspapers"', 'アレクシ・ド・トクヴィル『アメリカのデモクラシー』2巻（1840年）第2部5章「アメリカ人が市民生活で団体をどう使うか」と6章「団体と新聞の関係」（英語）', GB(816), 25,
          'Why did Tocqueville think associations were so important in a democracy? Find one sentence Putnam could have quoted, and explain why.', 'トクヴィルが、民主主義で団体がとても大事だと考えたのはなぜか。パットナムが引用できそうな1文を見つけ、その理由を書く。'),
        src('World Health Organization, "Social connection linked to improved health and reduced risk of early death" (news release, 30 June 2025, on the report of the WHO Commission on Social Connection)', '世界保健機関「社会的つながりは健康の向上と早死にのリスクの低下にむすびつく」（2025年6月30日のニュース。WHO 社会的つながり委員会の報告について。英語）', 'https://www.who.int/news/item/30-06-2025-social-connection-linked-to-improved-heath-and-reduced-risk-of-early-death', 10,
          'How many people worldwide does the report say feel lonely? List two health effects and two actions it recommends.', '報告は、世界で何人にひとりがさびしさを感じていると言うか。健康への影響を2つと、すすめる行動を2つあげる。'),
        tb('soc', '1.4', 'Why Study Sociology?', '1-4-why-study-sociology', 10, 'Which reason for studying sociology fits this course best for you? Give one way you will use it.', '社会学を学ぶ理由のうち、自分にとってこの授業にいちばん合うのはどれか。どう使うかを1つ書く。'),
        tb('soc', '8.2', 'Media and Technology in Society', '8-2-media-and-technology-in-society', 28, 'Does online technology build or weaken social ties, according to the section? Give one argument for each side.', '節によると、オンラインの技術は社会のつながりを強めるか、弱めるか。それぞれの側の議論を1つずつ。'),
        tb('soc', '13.3', 'Challenges Facing the Elderly', '13-3-challenges-facing-the-elderly', 17, 'Why are older adults especially at risk of social isolation? Suggest one community program that could help.', 'お年よりが特に社会的に孤立しやすいのはなぜか。助けになる地域のとりくみを1つ提案する。'),
        qp('soc', 8, 'section-quiz', 10), qp('soc', 8, 'short-answer', 10)),
      px: [['What did Putnam notice about bowling, and why did it matter?', 'More people bowled, but fewer in leagues; leagues were weekly meetings that built ties and trust.', 'Bowling was a symbol of a wider decline.'],
        ['Define social capital.', 'The networks and trust that let people work together.', 'Putnam’s key term.'],
        ['Name three reasons Putnam gave for the decline in joining.', 'Longer commutes, busier families, television, and a new generation that joined less.', 'Others argued people joined in new ways.'],
        ['What did Tocqueville admire about Americans in the 1830s?', 'How readily they formed associations for every purpose, which taught cooperation and kept democracy alive.', 'Putnam saw this tradition weakening by 2000.'],
        ['Does light online contact fully replace meeting face to face? Answer with care.', 'Some research suggests it does not fully replace it, but online groups can connect people across distance and can lead to real meetings.', 'The evidence is mixed; both forms matter.'],
        ['Plan one concrete way to build social capital where you live in the next month.', 'For example, join the weekly cleanup of a local park and keep going every week, learning the names of the regulars.', 'Communities are built by people who keep showing up.']],
      pxj: [['パットナムはボウリングについて何に気づき、それはなぜ大事だったか。', 'ボウリングをする人はふえたが、リーグでする人はへった。リーグは毎週の集まりで、つながりと信頼を育てていた。', 'ボウリングは、より広いおとろえのしるしだった。'],
        ['社会関係資本を定義する。', '人がいっしょにはたらくのを可能にする、つながりと信頼。', 'パットナムのかぎのことば。'],
        ['人が参加しなくなった理由として、パットナムがあげたものを3つ書く。', '長くなった通勤、いそがしい家族、テレビ、あまり参加しない新しい世代。', 'ほかの人は、人は新しい形で参加していると論じた。'],
        ['トクヴィルは1830年代のアメリカ人の何に感心したか。', 'どんな目的にもすぐ団体を作ること。それが協力を教え、民主主義を生かしていた。', 'パットナムは、2000年までにこの伝統が弱まったと見た。'],
        ['軽いオンラインのつながりは、対面の出会いを完全に代わるか。ていねいに答える。', '完全には代わらないという研究もある。だがオンラインのグループは、遠くの人をつなぎ、本当に会うきっかけにもなる。', '証拠はまちまち。どちらの形も大事。'],
        ['これから1か月で、住んでいる所で社会関係資本を育てる具体的な方法を1つ計画する。', 'たとえば、近くの公園の毎週のそうじに入り、毎週通って、いつもの人の名前を覚える。', '共同体は、来続ける人が作る。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map);
  TW_EDW(ID, ED, pick('w'), pick('wj'));
  TW_EDQ(ID, ED, pick('q'), pick('qj'));
  TW_EDX(ID, ED, pick('x'), pick('xj'));
  TW_EDS(ID, ED, { finN: 30 });
  TW_EDG(ID, ED, [null, 'Use evidence from field and natural experiments to analyze how place, names, gender and timing shape life chances', null, 'Evaluate how people act together for change and how sociologists study them, and plan ways to build community'],
    [null, 'フィールド実験と自然の実験の証拠を使い、育った場所・名前・性別・生まれた時期が人生のチャンスをどう形づくるか分析できる', null, '人がいっしょに社会を変えるしくみと社会学の調べ方を評価し、共同体を作る方法を計画できる']);   // 学習目標の言い方を上げる（2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
})();

// 人物・年代を思い出すだけの問いを、中身を問う問いに（2026-12-17 ひびき「人物とか年代はそんな大事ではないことがある。内容が」）。
// 答えが人名・年のものは中身の問いに書きかえ、問いの文に年がついているだけのものは年を消す（年そのものが要点・計算の問いはそのまま）。前の版の学生には前の問い
TW_EDR('soc110', '2027-03', {
  "lso3": {
    1: ["What happened to Silicon Valley Bank?","Customers tried to take out about 42 billion dollars in a day, and it closed.",["It became the largest bank in the world.","It printed new money.","Nothing; the rumor stopped."],"In March 2023, customers tried to withdraw about 42 billion dollars from SVB in a single day, many from their phones, and the bank was closed the next morning."]
  },
  "lso9": {
    0: ["What did the McDonald brothers do?","Split the work into simple, exact steps like a factory line.",["Opened the first restaurant in history.","Removed all rules.","Made each meal different."],"The brothers cut the menu, split the work into simple exact steps and set rules for each one, like a factory line."]
  }
}, {
  "lso3": {
    1: ["不安が SNS で一気に広まったあと、シリコンバレー銀行に何が起きた？","お客が1日で約420億ドルを引き出そうとし、銀行は閉鎖された。",["世界一大きな銀行になった。","新しいお金を印刷した。","何も起きず、うわさは止まった。"],"2023年3月、SVB の預金者は1日で約420億ドルを引き出そうとした。多くはスマートフォンからだった。銀行は翌朝閉じられた。"]
  },
  "lso9": {
    0: ["ハンバーガーの店の台所を、マクドナルド兄弟はどう変えた？","工場の流れ作業のように、仕事をかんたんで細かい手順に分けた。",["歴史上最初のレストランを開いた。","すべての決まりをなくした。","毎回ちがう料理にした。"],"兄弟はメニューをへらし、仕事をかんたんで正確な手順に分け、1つずつに決まりを作った。工場のラインのように。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('soc110', '2027-03', {
  "lso1": { q: {
    0: "It was used only for boys until the 1960s, and then a famous law changed it to a girls' name.",
    1: "They are chosen only by each family's own taste, so no larger patterns can ever be found in them.",
    3: "A new law banned the name in schools, so parents were no longer allowed to give it to their daughters",
    4: "As pure chance with no cause, since no company planned the cafés and so nothing social is going on"
  }, x: {
    0: "A government ban: officials decided the name was too common and stopped parents from using it for babies",
    1: "A dream you had last night, which belongs to you alone and is shaped by nothing outside your own mind",
    2: "Only famous people follow social patterns, so ordinary people's choices are completely free and cannot be studied at all"
  } },
  "lso2": { q: {
    1: "Never, because unemployment is always each person's own private problem",
    2: "Ignore the economy and simply blame himself more until he works harder.",
    3: "Because each person who lost a job was lazy, and a country can have many lazy people at the same time without any shared cause at all",
    4: "Which room in the apartment has the nicest view, and how could she decorate it to feel happier at home?"
  }, x: {
    0: "Neither can be studied, because exam results are always private and depend only on each student",
    1: "Ignore all numbers about jobs, and simply agree that young people today are lazier than their parents ever were"
  } },
  "lso3": { q: {
    0: "A law passed by the government that says what people must believe about the future",
    1: "It printed new money to pay all of its customers, and then it grew much larger.",
    3: "Rumors are always true, so any bank that is talked about must already have been failing in secret",
    4: "The iron cage: rules and systems became so strict that the café lost its freedom to serve well"
  }, x: {
    0: "Closing banks on weekends so that customers have time to calm down and forget the rumor",
    1: "Only bad predictions can come true, so the coach's words had nothing to do with how the player improved"
  } },
  "lso4": { q: {
    2: "He must be ill, since standing close to others never bothers healthy people anywhere.",
    3: "Because Milgram told them to pretend to be sick, as part of the written instructions for the study",
    4: "A written law with fines for anyone who leaves the office before the manager"
  }, x: {
    0: "Count the chairs and tables in the cafeteria, and write down how many students eat there on each day of the school week",
    1: "Wearing a scarf in winter, which most people do because it is very cold outside"
  } },
  "lso5": { q: {
    0: "It gave every family some money, so they were happy to join the study.",
    2: "Neighborhoods make no difference at all, so the city should spend its money on something else.",
    3: "The data from the study were lost in a fire, so the researchers could only guess at what happened to the families",
    4: "Earnings cannot be measured in a survey, because people never tell the truth about how much money they make each year"
  }, x: {
    0: "It needs no follow-up at all, because the results can be known on the day of the lottery"
  } },
  "lso6": { q: {
    1: "A computer game that tests how players behave",
    3: "Employers never answer surveys of any kind, so researchers had to find another way to get some information",
    4: "Count how many buses go to that district each day, since travel time must explain the whole gap"
  } },
  "lso7": { q: {
    1: "A job with no pay at all, which people do only for the love of it",
    2: "Never talk about it, and let whoever earns less stay home with the baby for good.",
    3: "Because laws now forbid equal pay in most countries, so the gap is caused by the law itself and not by jobs",
    4: "Weak ties in job searches: Ben simply knew more people who could tell him about better jobs"
  }, x: {
    1: "Looking only at people without children, and asking them how they feel about their pay"
  } },
  "lso8": { q: {
    0: "January is a lucky month, so children born then have more talent from birth.",
    1: "Luck never matters, so everyone gets what they work for.",
    2: "Stop all training for the younger children until they grow bigger and stronger.",
    3: "Coaches liked January birthdays best, so they always picked those children first, even when other players were better"
  }, x: {
    0: "Birth month would stop mattering completely, because the new date would make every group exactly equal in age",
    1: "Two runners finish in a tie, and each one gets exactly the same prize and the same amount of attention from the press"
  } },
  "lso9": { q: {
    1: "Prisons in Germany that were built with heavy iron bars and walls",
    2: "How can the school add more tests so the scores become even more exact?",
    3: "Because he only ever studied restaurants, and he mainly wanted to show that hamburgers are unhealthy food for children and adults",
    4: "Folkways and mores: the drivers follow customs and moral rules about being on time"
  }, x: {
    0: "Rules always make things worse, so the hospital was simply lucky that year with its patients",
    1: "How fast can the machines be installed, and how many more of them can be bought next year?"
  } },
  "lso10": { q: {
    0: "High walls and strong locks on every door",
    1: "It was covered over and turned into a large new parking lot for the city.",
    2: "Too many shops crowding the street together, making it noisy",
    3: "Offices lock the street at night, and shop walls are much stronger than the walls of other buildings nearby",
    4: "Both are the same in Jacobs's view, since she cared only about how many trees and benches a park has"
  }, x: {
    0: "Office towers attract criminals, who like to work in tall buildings at night"
  } },
  "lso11": { q: {
    1: "They are always experts in every field, so they know more than friends do.",
    2: "Avoid telling anyone, and only search for jobs online by herself at night.",
    3: "It cost every user a small amount of money without asking them first, which is against the rules",
    4: "Close friends never help each other with jobs, because they are too busy with their own work"
  }, x: {
    0: "Only complete strangers can help in a job search, since people who know you even a little are always biased against you",
    1: "Buying a newer phone with a better camera and more storage, so that you look more successful to others"
  } },
  "lso12": { q: {
    0: "She was a judge who had worked in the city courts for many long years before.",
    3: "The bus company asked them to call the boycott, because it secretly wanted to close down its city routes anyway and save money",
    4: "Cities never respond to residents, so the light came only by good luck"
  }, x: {
    0: "Feeling angry about an injustice and talking about it with friends at home",
    1: "The boycott never happened at all, and the story was made up later by writers who wanted a good tale to tell"
  } },
  "lso13": { q: {
    2: "Ignore all data from that week, because watching never changes how people work.",
    3: "It meant the factory had no lamps at all, so the lighting changes were never really made in the first place, and the report was wrong"
  }, x: {
    0: "Using only one group with no comparison at all, and telling the workers exactly what is being tested each day",
    1: "Deleting the original data so that nobody could check it"
  } },
  "lso14": { q: {
    0: "Nobody bowled anymore, so the bowling alleys closed.",
    1: "The capital city, where the national government works",
    2: "Only watch TV at home alone until he starts to feel better.",
    3: "He wanted to sell more bowling balls and shoes, so he studied which kind of bowling made people buy more of them"
  }, x: {
    0: "There will be no difference at all, since both towns have exactly the same average income",
    1: "Count only the bowling leagues in one small town, and ask the people there what they personally think about the claim",
    2: "A new glass office building in the center of town, built by a large company"
  } }
}, {
  "lso1": { q: {
    0: "1960年代までは男の子だけの名前で、そのあと国の法律で女の子の名前に変えられた。",
    1: "名前は政府が一覧から決めるので、親の好みや流行とはまったく関係がない。",
    2: "靴は社会と関係ないので、ミナの好みはミナだけのもので、まわりとはまったく関係がない。",
    3: "親がつづりを忘れてしまい、役所に出す書類に正しく書けなくなったので、別の名前を選ぶしかなかったから",
    4: "原因のないまったくの偶然。どの会社も計画していないので、社会のパターンではなく、ただ運がかさなっただけ"
  }, x: {
    0: "政府が禁止した。名前がありふれすぎたので、役所が新しい赤ちゃんに使うことをやめさせた",
    1: "ゆうべ見た夢。自分ひとりだけのもので、外の何からも影響を受けていない",
    2: "パターンにしたがうのは有名人だけなので、ふつうの人の選択はまったく自由で、統計とは関係がない"
  } },
  "lso2": { q: {
    0: "常識と、よくある考え",
    2: "努力を完全にやめて、もう仕事をさがすのをきっぱりあきらめる。",
    3: "その数が政府の秘密だったので、だれも本当の原因を調べられず、一人ひとりの問題にするしかなかったからだ"
  }, x: {
    0: "どちらも調べられない。試験の結果はいつも個人のことだから",
    1: "若者の親だけを責める。親のしつけが悪いので、若者が働かなくなったと言う"
  } },
  "lso3": { q: {
    0: "占い師が言う、未来についての予言。かならず当たるとされ、人々がおそれるもの",
    1: "新しいお金を自分で印刷して、お客全員に払い、もっと大きな銀行になった。",
    2: "影響を受けるのは先生だけで、生徒の行動や成績はまったく変わらない。",
    3: "うわさはいつも本当なので、うわさになった銀行は、前からこっそりつぶれかけていたはずだから",
    4: "鉄のおり。決まりやしくみがきびしくなりすぎて、店が自由に動けなくなった"
  }, x: {
    1: "練習の時間はうまさにまったく関係ないので、選手は生まれつきの自分の才能だけでうまくなった"
  } },
  "lso4": { q: {
    2: "列の立ち方は世界のどこでも同じなので、カイの体の調子が悪いだけ。",
    3: "乗客にたのまれたので、その人を安心させるためにしかたなく病気のふりをした",
    4: "書かれた法律。部長より先に帰ると、会社に罰金を払わなければならない"
  }, x: {
    0: "食堂のいすとテーブルの数をていねいに数え、毎日何人の学生がそこで昼ごはんを食べるかを、ノートに書いておく",
    1: "冬にマフラーをすること。外がとても寒いので、町のほとんどの人がそうしている"
  } },
  "lso5": { q: {
    0: "研究が速くなり、お金もあまりかからなくなって、早く終わったから。",
    2: "地域はまったく関係がないので、市はそのお金をほかのことに使えばよい。",
    3: "くじが不公平で、ゆたかな家族だけが当たっていたので、2つのグループにちがいが出なかったから",
    4: "収入は調査でははかれない。人は自分がいくらかせいでいるかを、調査ではいつも正直に言わないからだ"
  }, x: {
    0: "ふつうの調査より安く、家族をあとから追いかける必要もないので、すぐに結果がわかるから"
  } },
  "lso6": { q: {
    3: "雇う側に差別について聞くのは法律違反なので、聞くことができず、別の方法をとるしかなかったから",
    4: "応募した人に、本当はどの地区に住みたいと思っているかを聞いてみる"
  }, x: {
    1: "音楽家は耳があまりよくないので、ふだんは見た目だけで選んでいたから"
  } },
  "lso7": { q: {
    1: "給料がまったくなく、好きだからするだけの、ボランティアの仕事のこと",
    2: "そのことは話さず、給料の少ないほうが仕事をやめて、これからずっと家で赤ちゃんを見る。",
    3: "差はもう完全に消えたので、今の賃金のちがいとされるものは、統計を作る人がうっかりしたただの計算のまちがいにすぎないから",
    4: "名前のマタイ効果。ベンという名前のほうが、雇う人に強くよい印象をあたえつづけたから"
  } },
  "lso8": { q: {
    0: "1月は運のいい月なので、そのころ生まれた子は、生まれつき才能が多くなるから。",
    2: "名前のあいうえお順でチームを選び、生まれ月はまったく気にしない。",
    3: "コーチが1月の誕生日をいちばん好きで、ほかの子がうまくても、いつも1月生まれの子を先に選んだから"
  }, x: {
    0: "1月生まれの子がいつまでも勝ちつづけ、区切りを変えても、強いチームの顔ぶれは何も変わらない",
    1: "2人のランナーが同着になり、同じ賞と、新聞から同じだけの注目をもらう"
  } },
  "lso9": { q: {
    0: "毎回ちがう料理を作り、お客の好みに一つずつていねいに合わせた。",
    1: "ドイツの鉄の刑務所と、そこに入れられた人の暮らし",
    3: "レストランしか研究しなかったので、ハンバーガーが子どもの体に悪いことを示したかっただけだからだ",
    4: "マタイ効果と相対年齢効果。早い配達員ほど、どんどん有利になるから"
  }, x: {
    0: "チェックリストさえあれば、医師はもう訓練も経験もいらないということをはっきり示す",
    1: "来年どうやって機械をもっとふやし、もっと速く入れられるか"
  } },
  "lso10": { q: {
    0: "高いかべと、すべての家の戸のじょうぶなかぎ",
    2: "店が多すぎることだけで、ほかは何も心配しない",
    3: "店のかべはとてもじょうぶで、事務所は夜になると通りの入り口のかぎをしめてくれるから"
  }, x: {
    0: "広い道路は車にとってだけ危なく、歩く人には関係がまったくないから"
  } },
  "lso11": { q: {
    0: "家族と親せきと親しい友だちだけ",
    1: "知り合いは、いつもどの分野でもくわしい専門家だからだ。",
    2: "だれにも言わず、ひとりでネットの求人だけを毎日探しつづける。",
    4: "親しい友だちはけっして助け合わない。みんな自分の仕事でいそがしすぎて、人のことを考えないから"
  }, x: {
    0: "知らない人だけが助けになる。少しでも知っている人は、いつもかたよった見方をしてしまうので、共通の友だちがいるほど役に立たない",
    1: "銀行にお金をたくさんためて、新しいスマホを買っておくこと"
  } },
  "lso12": { q: {
    3: "バス会社にたのまれたので、会社がしたかったことを、かわりに町じゅうに呼びかけただけだから",
    4: "市は住民にけっしてこたえないので、信号はたまたま運よくついただけで、親たちの動きは関係ない"
  }, x: {
    0: "何もせず、政府が自分から動いて変えてくれるのを、だまって待つこと",
    1: "ボイコットは本当は起きなかった。あとの作家が、おもしろい話にするために作ったものにすぎない"
  } },
  "lso13": { q: {
    2: "見られていても人の行動は何も変わらないので、そのことは気にしなくてよい。",
    3: "工場にはランプがもともとなく、明かりを変えたというのは、記録のまちがいだったから",
    4: "点が上がったので、すぐに全部の学校にアプリをくばって使わせる"
  }, x: {
    0: "1つのグループだけをじっと見て、ほかのグループとはまったくくらべないようにすること"
  } },
  "lso14": { q: {
    0: "ボウリングが国の法律で禁止され、みんながやめてしまった。",
    1: "国の首都と、そこに建っている政府の大きな建物",
    3: "ボウリングの玉とくつをもっと売りたかったので、どんな遊び方だとよく売れるかを調べたから"
  }, x: {
    0: "平均収入が同じなので、2つの町のあいだには、学校にも通りにもまったくちがいはない",
    1: "友だち1人にどう思うかを聞いて、その人の答えだけで、主張が正しいかどうかをすぐに決める",
    2: "国の首都と、そこに建っている大きくて新しいガラスのオフィスビルや銀行"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('soc110', '2027-03', {
  "lso1": {"now":["Many babies born in the same year end up with the same \"unique\" name.","Parents choose names freely, yet name trends rise and fall together. Personal choices are still shaped by social patterns."],"nowj":["同じ年に生まれた多くの赤ちゃんが、同じ「めずらしい」名前になる。","親は自由に名前を選ぶが、名前の流行はいっしょに上がり下がりする。個人の選択も今も、社会のパターンに形づくられる。"]},
  "lso2": {"now":["Many young people struggle to find housing and blame themselves.","Mills said personal troubles can be public issues caused by society. Seeing the bigger picture still helps people find real solutions."],"nowj":["多くの若者が住まいを見つけられず、自分のせいだと思う。","ミルズは、個人の悩みが社会が生む公共の問題でありうると言った。大きな絵を見ることは今も、本当の解決を見つける助けになる。"]},
  "lso3": {"now":["A rumor online that a bank is in trouble makes people withdraw money fast.","Merton's self-fulfilling prophecy shows a false belief can make itself true. Bank runs and panic buying still follow this pattern."],"nowj":["銀行が危ないというネットのうわさで、人々が急いでお金を引き出す。","マートンの予言の自己成就は、まちがった思いこみが自らを本当にすると示す。取りつけ騒ぎや買いだめは今も、このパターンに従う。"]},
  "lso4": {"now":["You feel awkward breaking the unspoken rule of not talking in an elevator.","Milgram's students felt strong discomfort just asking for a subway seat. Unwritten social rules still have power over us."],"nowj":["エレベーターで話さないという暗黙の決まりを破るのが気まずい。","ミルグラムの学生は、地下鉄の席を頼むだけで強い不快を感じた。書かれていない社会の決まりは今も、人に力を持つ。"]},
  "lso5": {"now":["A family moves to a new neighborhood for better schools for their children.","Moving to Opportunity found that children who moved young later earned more. Where you grow up still affects your future."],"nowj":["家族が、子どものよりよい学校のために新しい地域へ引っこす。","機会への移住の実験では、小さいうちに引っこした子がのちに多く稼いだ。どこで育つかは今も、将来に影響する。"]},
  "lso6": {"now":["A company hides names on applications to reduce bias in hiring.","Résumés with some names got fewer callbacks than identical ones with others. Hidden bias still affects hiring, so blind review helps."],"nowj":["会社が採用のかたよりを減らすため、応募書類の名前をかくす。","同じ履歴書でも、名前によって返事が少なかった。かくれた偏見は今も採用に影響するので、名前をかくした審査が役立つ。"]},
  "lso7": {"now":["A couple notices that their pay gap widens after their first child.","Goldin found the gender gap grows mainly after children arrive. Parenthood still affects mothers' careers more than fathers'."],"nowj":["夫婦が、最初の子のあとに2人の給料の差が広がったと気づく。","ゴールディンは、男女の差は主に子どもが生まれたあと広がると見つけた。親になることは今も、父より母のキャリアに大きく影響する。"]},
  "lso8": {"now":["In a youth sports team, the oldest kids in the age group get picked most.","Players born just after the cutoff date are bigger and get more training. Small early advantages still grow over time."],"nowj":["少年スポーツのチームで、学年でいちばん早く生まれた子ほど選ばれる。","区切りの日の直後に生まれた選手は体が大きく、練習を多く受ける。早い小さな有利は今も、時とともに大きくなる。"]},
  "lso9": {"now":["A café chain uses the same steps and scripts in every store worldwide.","The McDonald brothers turned cooking into an efficient assembly line. Standardization still shapes many jobs beyond fast food."],"nowj":["カフェチェーンが、世界中のどの店でも同じ手順とせりふを使う。","マクドナルド兄弟は料理を効率のよい流れ作業にした。標準化は今も、ファストフード以外の多くの仕事を形づくる。"]},
  "lso10": {"now":["A neighborhood with shops and people on the street feels safer at night.","Jane Jacobs argued that \"eyes on the street\" keep cities safe. City planners still use her ideas about mixed, walkable streets."],"nowj":["店があって人が通る地域は、夜も安全に感じる。","ジェイン・ジェイコブズは、「通りの目」が都市を安全にすると論じた。都市計画は今も、混ざり歩ける通りという彼女の考えを使う。"]},
  "lso11": {"now":["You hear about a job from an old classmate, not a close friend.","Granovetter found weak ties bring new information that close friends don't. Networking still works best through acquaintances."],"nowj":["仲のいい友だちでなく、昔の同級生から仕事の話を聞く。","グラノヴェッターは、弱いつながりが親しい友にない新しい情報を運ぶと見つけた。人脈づくりは今も、知り合いを通すといちばん効く。"]},
  "lso12": {"now":["Consumers stop buying from a company to protest its policies.","The Montgomery bus boycott lasted 381 days and helped end segregation. Organized boycotts are still a tool for change."],"nowj":["客が、会社の方針に抗議して買うのをやめる。","モンゴメリーのバス・ボイコットは381日続き、人種分離を終わらせる力になった。組織されたボイコットは今も、変化の手段だ。"]},
  "lso13": {"now":["Workers perform better after a manager starts paying attention to them.","At Hawthorne, output rose with almost any change, partly because workers felt watched. Being observed can still change behavior in studies."],"nowj":["上司が気にかけ始めると、社員の成績が上がる。","ホーソンでは、ほとんどどんな変化でも生産が上がり、見られていると感じたことも一因だった。観察されることは今も、研究の中で行動を変えうる。"]},
  "lso14": {"now":["People have hundreds of online followers but few neighbors they know.","Putnam saw people bowling alone as clubs declined and social capital fell. Building local ties still matters for trust and health."],"nowj":["ネットに何百人のフォロワーがいても、知っている近所の人は少ない。","パットナムは、クラブが減って社会関係資本が落ち、人が1人でボウリングすると見た。地域のつながりは今も、信頼と健康に大事だ。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('soc110', '2027-03', {"lso2":{"0":["A graduate cannot find work and blames herself, but millions of young people lost jobs the same year. Which way of seeing her situation did C. Wright Mills recommend?","Link her personal trouble to the wider pattern in society.",["Treat it only as her own personal failure.","Ignore society and blame only bad luck, since the economy is too complex for anyone to understand.","Wait for common sense."],"Mills called this the sociological imagination: we understand our lives better when we see both the person and the pattern."]},"lso13":{"0":["Researchers raised the lights in a factory and output went up. When they lowered the lights, output often went up too. What does this pattern suggest?","Something other than the light, such as being watched, may be changing output.",["Darker rooms always make workers faster.","Light has a strong effect on work.","The output was measured wrong every single day, so all of the numbers should be thrown away."],"If output rises whichever way the light moves, light is not the cause; the Hawthorne effect and, in later reanalysis, other causes such as the day of the week were proposed."]}}, {"lso2":{"0":["卒業した人が仕事を見つけられず自分を責めている。でも同じ年に何百万人もの若者が職を失った。ミルズがすすめた見方は？","個人のなやみを、社会の大きな型に結びつけて見る。",["本人だけの失敗として見る。","経済はだれにも分からないほど複雑なので、社会は見ず、運が悪かったとだけ考える。","常識を待つ。"],"ミルズはこれを社会学的想像力と呼んだ。人と型の両方を見ると、自分の人生がよく分かる。"]},"lso13":{"0":["研究者が工場の明かりを明るくすると、生産が上がった。暗くしても、生産はしばしば上がった。この型は何を示す？","明かりではなく、見られていることなど別のものが生産を変えているのかもしれない。",["暗い部屋だと、働く人はいつも速くなる。","明かりは仕事に強く効く。","毎日の生産のはかり方がまちがっていたので、集めた数字はどれも信用できないので、すべてすてるべきだ。"],"明かりをどちらに動かしても生産が上がるなら、原因は明かりではない。ホーソン効果や、のちの分析では曜日など別の原因があげられた。"]}});
// 数字の暗記だけの問いを、考える問いに（2026-12-27 本人「こういうのは、勉強に不要。記憶力には要るかもだが、教養として怪しい」）。数字は「なぜ」に回す
TW_EDR('soc110', '2027-03', {
  "lso4": {"0":["Students expected that almost nobody would give up a subway seat when simply asked, but most riders did. What does this wrong guess suggest?","We rarely break small norms, so we cannot guess what happens",["Norms on the subway are weak, so people break them quite often","Norms work when a guard is there to make people obey them","Riders gave up seats because they knew it was an experiment"],"About two thirds of riders gave up or shared a seat. What held the students back was mostly their own discomfort. We seldom test such unwritten rules, so our guesses about them can be far off."]}
}, {
  "lso4": {"0":["ニューヨークの地下鉄の実験で、学生は「席をゆずってとたのんでも、だれも応じない」と予想した。でも多くの乗客が応じた。この予想のはずれは、何を示す？","小さな規範はめったに破らないので、破った結果を知らない",["地下鉄の規範は弱いので、人々は毎日のように破っている","規範が働くのは、守らせる係の人がそばにいる時だけだ","乗客は、これが実験だと知っていたので席をゆずった"],"乗客の約3分の2が席をゆずるか、つめてくれた。学生を止めていたのは、おもに自分の気まずさ。書かれていない決まりはためすことが少ないので、予想が大きくはずれることがある。"]}
});
