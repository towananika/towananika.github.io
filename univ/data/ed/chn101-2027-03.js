/* CHN 101 中国語圏入門 2027年3月版（2026-12-12、授業の物差し「全科目を95%に」の3月版の7つめ。BIO 110 と同じ形）。
   1月版・2月版がなかった科目なので、なぜ・問い・初見・書く課題と講の課題・期末30を1つの版で入れる。
   12月版から変えるもの（学習目標・合格線・本文は同じ。目標の物差しはもう100%なので言いかえない）：
   ・どの問いにも「なぜ」（w / wj）。各講に2問足して5問（q / qj。1問は「なぜ」、1問は初めて見る場面で使う問い）
   ・期末だけの初見の問いを各講2つ（lcn1・lcn14 は3つ）＝30（x / xj）。期末は30問
   ・ためしてみよう（tr）と見本の答え（tm）、講ごとの原典（refs）
   ・講の課題：📜 原典（Giles『中国スケッチ』『中国の文明』・Bacon『ノヴム・オルガヌム』・マルコ・ポーロ（Yule 訳）・Russell『中国の問題』・
     世界銀行・林則徐の手紙・台湾の司法院釈字748号施行法・Keith『黒ひげの野蛮人』（マッケイの伝記）・Chan『中国料理の本』・
     Ji ら「地球最大の季節移動」・中国国家統計局の2022年公報・荘子（Giles 訳）・Pott と Edkins の上海語の本・老子）と
     📘 教科書（OpenStax の World History Volume 1・2、Introduction to Anthropology、Principles of Macroeconomics 3e、
     Psychology 2e、Introduction to Sociology 3e、Principles of Data Science、Introduction to Computer Science。節と章末の問い）。
     書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分、
     今の文書は約130語/分、古い原典は約120語/分、章末の問いは15分）。19世紀の西洋人の本は、その時代の見方（かたよりをふくむ）として読む。
     原典と教科書は英語。 */
(() => {
  const ID = 'chn101', ED = '2027-03', PM = 10;
  const BK = {
    wh1: ['World History Volume 1', '『World History Volume 1』', 'world-history-volume-1'],
    wh2: ['World History Volume 2', '『World History Volume 2』', 'world-history-volume-2'],
    an: ['Introduction to Anthropology', '『Introduction to Anthropology』', 'introduction-anthropology'],
    mac: ['Principles of Macroeconomics 3e', '『Principles of Macroeconomics 3e』', 'principles-macroeconomics-3e'],
    psy: ['Psychology 2e', '『Psychology 2e』', 'psychology-2e'],
    soc: ['Introduction to Sociology 3e', '『Introduction to Sociology 3e』', 'introduction-sociology-3e'],
    ds: ['Principles of Data Science', '『Principles of Data Science』', 'principles-data-science'],
    cs: ['Introduction to Computer Science', '『Introduction to Computer Science』', 'introduction-computer-science']
  };
  const OS = b => 'https://openstax.org/books/' + BK[b][2] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax${BK[b][1]} ${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = { 'review-questions': 'Review Questions', 'check-your-understanding-questions': 'Check Your Understanding Questions',
    'application-and-reflection-questions': 'Application and Reflection Questions', 'critical-thinking-questions': 'Critical Thinking Questions' };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const qp = (b, ch, kind, m) => [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, RQ[0], 'tb'],
    [`OpenStax${BK[b][1]} 第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const RV = 'review-questions', CY = 'check-your-understanding-questions', AR = 'application-and-reflection-questions', CTQ = 'critical-thinking-questions';
  const SK = (ch, chj, m, q, qj) => src(`Herbert A. Giles, Chinese Sketches (1876), "${ch}"`, `ハーバート・ジャイルズ『中国スケッチ』（1876年）「${chj}」（英語）`, GB(2133), m, q, qj);
  const CV = (ch, chj, m, q, qj) => src(`Herbert A. Giles, The Civilization of China (1911), ${ch}`, `ハーバート・ジャイルズ『中国の文明』（1911年）${chj}（英語）`, GB(2076), m, q, qj);
  const D = {
    lcn1: {
      w: ['The first emperor standardized weights, measures, cart axles and the way characters were written, so one empire could work as one.',
        'Characters mostly show meaning rather than exact sound, so speakers who pronounce them differently can still read the same text.',
        'Taiwan, Hong Kong and Macau kept traditional characters, while the mainland introduced simplified characters with fewer strokes in the 1950s and 60s.'],
      wj: ['始皇帝は、度量衡・車の軸のはば・文字の書き方を統一し、1つの帝国が1つのものとして動けるようにした。',
        '漢字はおもに正確な音でなく意味を表すので、ちがう読み方をする人どうしでも同じ文章を読める。',
        '台湾・香港・マカオは繁体字を守り、大陸は1950〜60年代に画数の少ない簡体字を取り入れた。'],
      q: [['Why did mainland China introduce simplified characters in the 1950s and 60s?', 'Characters with fewer strokes were easier to learn, which helped more people learn to read', ['To make Chinese an alphabet', 'Because traditional characters had been lost', 'To copy Japanese writing exactly'], 'Simplification was a literacy policy.'],
        ['A Cantonese-speaking grandmother and a Mandarin-speaking student cannot understand each other’s speech. They need to agree on a meeting time. What is the most likely way they manage it?', 'They write the time and place in characters, which both can read even though they pronounce them differently', ['They both switch to Latin', 'They use only hand signs', 'They cannot communicate at all'], 'Shared writing bridges different spoken languages.']],
      qj: [['大陸の中国が1950〜60年代に簡体字を取り入れたのはなぜ？', '画数の少ない字は覚えやすく、より多くの人が読めるようになるのを助けたから', ['中国語をアルファベットにするため', '繁体字がなくなっていたから', '日本の書き方をそのまままねるため'], '簡体化は、読み書きを広める政策だった。'],
        ['広東語を話すおばあさんと、普通話を話す学生は、話しことばではわかりあえません。会う時間を決めなければなりません。いちばんありそうなやり方は？', '時間と場所を漢字で書く。読み方はちがっても、どちらも読めるから', ['2人ともラテン語に切りかえる', '手のしぐさだけを使う', 'まったくやりとりできない'], '共通の書きことばが、ちがう話しことばをつなぐ。']],
      x: [['Herbert Giles described the 19th-century Chinese custom of carefully burning every scrap of paper with characters on it, then burying or sinking the ashes. What does this custom show?', 'Writing itself was treated as something valuable, even sacred, in Chinese culture', ['Paper was too cheap to keep', 'People wanted to destroy all books', 'Writing was forbidden'], 'Respect for the written character runs deep.'],
        ['The same character for "study," 学, is read xué in Mandarin, hak in Korean and gaku in Japanese. What does this example show?', 'One written character can carry the same meaning across languages with different sounds', ['Korean and Japanese are dialects of Mandarin', 'Characters always have one sound everywhere', 'Only China uses this character'], 'Meaning travels with the character, while sound changes.'],
        ['A sign in Hong Kong and a sign in Shenzhen, just across the border, write the same word differently. Why?', 'Hong Kong uses traditional characters, while Shenzhen, on the mainland, uses simplified ones', ['One of the signs is a spelling mistake', 'Shenzhen uses an alphabet', 'Hong Kong signs are only for tourists'], 'The script boundary follows political history.']],
      xj: [['ハーバート・ジャイルズは、19世紀の中国で、字の書かれた紙のきれはしをていねいに燃やし、灰をうめたり川にしずめたりする習わしをえがきました。この習わしは何を示す？', '中国の文化では、書かれた文字そのものが、大切で神聖なものとさえあつかわれた', ['紙が安すぎてとっておけなかった', '人々はすべての本をこわしたかった', '書くことは禁じられていた'], '文字への敬意は深い。'],
        ['「学ぶ」の字「学」は、普通話で xué、韓国語で hak、日本語で gaku と読みます。この例は何を示す？', '1つの書かれた字が、音のちがう言語をこえて同じ意味を運べる', ['韓国語と日本語は普通話の方言', '漢字はどこでもいつも1つの音', 'この字を使うのは中国だけ'], '意味は字とともに旅をし、音は変わる。'],
        ['国境をはさんだ香港と深圳の看板は、同じ語をちがう形で書きます。なぜ？', '香港は繁体字を、大陸の深圳は簡体字を使うから', ['どちらかの看板のつづりのまちがい', '深圳はアルファベットを使う', '香港の看板は観光客のためだけ'], '文字の境目は、政治の歴史にそっている。']],
      f: { tr: 'Choose five characters you already know from Korean, Japanese or Chinese (for example 学, 人, 山, 大, 国). For each, write its meaning and how it is read in at least two languages. Then explain in three sentences what this shows about how characters work.',
        trj: '韓国語・日本語・中国語で知っている漢字を5つ選ぶ（たとえば 学・人・山・大・国）。それぞれの意味と、少なくとも2つの言語での読み方を書く。そのうえで、漢字のしくみについて何がわかるかを3文で説明する。',
        tm: '学 (study): xué in Mandarin, hak in Korean, gaku in Japanese. 人 (person): rén, in, jin. 山 (mountain): shān, san, san. 大 (big): dà, dae, dai. 国 (country): guó, guk, koku. The meaning stays the same in every language, but the sounds differ, sometimes a lot. This works because characters mainly record meaning, not exact pronunciation, so each language attached its own reading. That is why written Chinese could unite speakers who could not understand each other, and why many words travel across East Asia.',
        tmj: '学（学ぶ）：普通話 xué、韓国語 hak、日本語 gaku。人（ひと）：rén、in、jin。山（やま）：shān、san、san。大（大きい）：dà、dae、dai。国（くに）：guó、guk、koku。どの言語でも意味は同じだが、音はちがい、大きくちがうこともある。漢字はおもに正確な発音でなく意味を記録するので、それぞれの言語が自分の読みをつけられた。だから書かれた中国語は、話してわかりあえない人々をまとめ、多くの語が東アジアを旅した。',
        refs: ['Sima Qian, Records of the Grand Historian, "The Basic Annals of the First Emperor of Qin"', 'Herbert A. Giles, Chinese Sketches (1876), "Respect for the Written Character"', 'Herbert A. Giles, The Civilization of China (1911), Chapter I', 'John DeFrancis, The Chinese Language: Fact and Fantasy (1984)'] },
      ...RD(SK('Respect for the Written Character', '文字への敬意', 8,
          'What did people do with paper that had writing on it, and why? Giles writes as a 19th-century British official: where do you notice an outsider’s view?', '人々は字の書かれた紙をどうしたか。なぜか。ジャイルズは19世紀のイギリスの役人として書いている。外から見る目を感じるのはどこか。'),
        CV('Chapter I "The Feudal Age"', '1章「封建の時代」', 52,
          'What does Giles say the First Emperor changed? Why does he think a shared written language mattered for holding China together?', 'ジャイルズは、始皇帝が何を変えたと言うか。共通の書きことばが中国をまとめるのに大事だったと考えるのはなぜか。'),
        tb('wh1', '5.1', 'Ancient China', '5-1-ancient-china', 48, 'How did the Qin unify China, and what did it standardize? What happened to the Qin dynasty soon after?', '秦はどのように中国を統一し、何を統一したか。そのあと秦の王朝はどうなったか。'),
        qp('wh1', 5, CY, 15)),
      px: [['When did the first emperor unify China?', 'In 221 BCE, when the ruler of Qin conquered his rivals.', 'Qin Shi Huang.'],
        ['Name four things the first emperor standardized.', 'Weights, measures, the width of cart axles, and the way characters were written.', 'One standard for a huge land.'],
        ['Why can Cantonese and Mandarin speakers read the same text?', 'Characters mostly show meaning, not exact sound.', 'Speech differs; writing is shared.'],
        ['Which other countries adopted Chinese characters?', 'Korea, Japan and Vietnam.', 'Characters spread across the region.'],
        ['When and why were simplified characters introduced?', 'In the 1950s and 60s on the mainland, to help more people learn to read.', 'Fewer strokes.'],
        ['Where are traditional characters still used?', 'Taiwan, Hong Kong and Macau.', 'So words can look different in Taipei and Beijing.']],
      pxj: [['始皇帝が中国を統一したのはいつか。', '紀元前221年、秦の王がほかの国々をほろぼしたとき。', '秦の始皇帝。'],
        ['始皇帝が統一したものを4つあげる。', '重さ、長さや量のはかり方、車の軸のはば、文字の書き方。', '広い土地に1つの基準。'],
        ['広東語と普通話の話し手が同じ文章を読めるのはなぜか。', '漢字はおもに正確な音でなく意味を表すから。', '話しことばはちがい、書きことばは共通。'],
        ['ほかに漢字を取り入れた国はどこか。', '韓国（朝鮮）、日本、ベトナム。', '漢字は地域に広がった。'],
        ['簡体字はいつ、なぜ取り入れられたか。', '1950〜60年代の大陸で、より多くの人が読めるようにするため。', '画数が少ない。'],
        ['繁体字が今も使われるのはどこか。', '台湾、香港、マカオ。', 'だから台北と北京で語の形がちがうことがある。']]
    },
    lcn2: {
      w: ['The imperial examination ran from 605 to 1905, about thirteen hundred years.',
        'The Jiangnan examination hall in Nanjing had about 20,000 small cells where candidates lived and wrote for days.',
        'For centuries, passing exams was the main path to office and status, so the gaokao still feels like a turning point.'],
      wj: ['科挙は605年から1905年まで、約1300年続いた。',
        '南京の江南貢院には約2万の小さな部屋があり、受験者はそこで何日も暮らし書いた。',
        '何百年も、試験に受かることが官職と地位へのおもな道だったので、高考は今も人生の分かれ道に感じられる。'],
      q: [['Why was the imperial examination seen as fairer than choosing officials only by family?', 'In theory any man who studied hard could pass and rise, whatever his family', ['Only the emperor’s sons could take it', 'It chose officials by height', 'It had no written part'], 'Merit by examination was the ideal, even if wealth still helped.'],
        ['Your cousin’s family in Shanghai plans the whole year around her gaokao, and neighbors ask about her score. Which explanation from this lecture fits best?', 'A long tradition links exam success to a good future, so families and communities treat it as a turning point', ['The gaokao is a new idea from 2020', 'Only the government cares about the score', 'The exam is optional and easy'], 'Thirteen centuries of exams shaped this attitude.']],
      qj: [['昔の中国の科挙が、家がらだけで役人を選ぶより公平だと見られたのはなぜ？', 'たてまえでは、どんな家の男でも、よく学べば受かって出世できたから', ['皇帝の息子だけが受けられたから', '背の高さで役人を選んだから', '書く部分がなかったから'], '試験による能力主義が理想だった。お金がまだ有利だったとしても。'],
        ['上海のいとこの家族は、彼女の高考に合わせて1年じゅうの予定を立て、近所の人も点数をたずねます。この講のどの説明がいちばん合う？', '試験の成功をよい将来と結びつける長い伝統があるので、家族も地域も分かれ道としてあつかう', ['高考は2020年の新しい考え', '点数を気にするのは政府だけ', '試験は自由参加でやさしい'], '1300年の試験が、この態度を形づくった。']],
      x: [['In the later centuries of the keju, examination essays had to follow a strict form called the "eight-legged essay." What was a common criticism of this?', 'It rewarded memorizing and fitting a fixed pattern more than original thinking', ['It was too short to grade', 'It was written in English', 'It only tested mathematics'], 'Strict forms can be fair to grade but narrow what is learned.'],
        ['Korea held its own state examinations, the gwageo, for about nine hundred years until 1894. What does this show?', 'The idea of choosing officials by exams on the Confucian classics spread beyond China', ['Korea invented exams before China', 'Korea never valued learning', 'Exams were only for soldiers'], 'Exam culture is a shared East Asian heritage.']],
      xj: [['科挙ののちの時代、試験の作文は「八股文」というきびしい形にしたがわなければなりませんでした。これへのよくある批判は？', '自分の考えより、暗記と決まった型に合わせることにほうびを与えた', ['短すぎて採点できなかった', '英語で書かれた', '数学だけをためした'], 'きびしい型は公平に採点できるが、学ぶことをせまくしうる。'],
        ['韓国（朝鮮）も、1894年まで約900年、自分の国家試験「科挙（クァゴ）」を行いました。これは何を示す？', '儒教の古典の試験で役人を選ぶ考えが、中国の外へ広がった', ['韓国が中国より先に試験を発明した', '韓国は学びを大事にしなかった', '試験は兵士のためだけだった'], '試験の文化は、東アジアが共有する遺産。']],
      f: { tr: 'Design a fair national exam for your country in five rules. For each rule, say whether the keju had something similar and whether it would help a student from a poor family.',
        trj: '自分の国のための公平な全国試験を、5つの決まりで作る。それぞれの決まりについて、科挙に似たものがあったか、まずしい家の学生を助けるかを書く。',
        tm: '1. Names are hidden and answers are copied before grading, so graders cannot favor anyone (the keju copied answers in red ink for this reason; it helps poor students). 2. The exam is free and held in every county (keju candidates often traveled far at their own cost; free local exams help the poor). 3. Questions test reasoning, not only memorized texts (the keju relied on memorizing the classics; reasoning helps students who could not afford tutors less than we hope, so free study materials are also needed). 4. Students can retake it once a year (keju exams were held every three years; more chances help everyone). 5. Results are one part of admission, with interviews and school records (the keju was the single gate; several paths help students who have a bad day).',
        tmj: '1. 名前をかくし、答えをうつしてから採点し、採点者がだれもひいきできないようにする（科挙もこの理由で答えを赤い字でうつした。まずしい学生を助ける）。2. 試験は無料で、どの郡でも行う（科挙の受験者は自分のお金で遠くへ旅することが多かった。無料で近くの試験はまずしい人を助ける）。3. 暗記だけでなく考える力をためす（科挙は古典の暗記にたよった。考える問いでも、家庭教師をやとえない学生のためには無料の教材も必要）。4. 1年に1回受け直せる（科挙は3年に1回だった。機会が多いとだれでも助かる）。5. 結果は入学の一部にし、面接と学校の記録もみる（科挙はただ1つの門だった。道がいくつもあれば、調子の悪い日があった学生も助かる）。',
        refs: ['Herbert A. Giles, The Civilization of China (1911), Chapter VI "Literature and Education"', 'Ichisada Miyazaki, China’s Examination Hell, trans. Conrad Schirokauer (1976)', 'Benjamin A. Elman, A Cultural History of Civil Examinations in Late Imperial China (2000)'] },
      ...RD(CV('Chapter VI "Literature and Education"', '6章「文学と教育」', 40,
          'How did a boy prepare for the examinations, and what did the examinations test? What does Giles admire about the system, and what does he criticize?', '少年は試験にどう備えたか。試験は何をためしたか。ジャイルズはこのしくみの何をほめ、何を批判するか。'),
        SK('Educational Literature', '教育の本', 7,
          'Which books did Chinese children learn first? Why would every child across a huge country learning the same books matter?', '中国の子どもはまずどの本を学んだか。広い国じゅうの子どもが同じ本を学ぶことが大事なのはなぜか。'),
        SK('Literature', '文学', 8,
          'What does Giles say about the place of literature and scholars in Chinese society?', 'ジャイルズは、中国の社会での文学と学者の地位について何と言うか。'),
        tb('wh1', '14.1', 'Song China and the Steppe Peoples', '14-1-song-china-and-the-steppe-peoples', 34, 'How did the Song dynasty expand the examination system? Who gained from it, and who was still left out?', '宋の王朝は試験のしくみをどう広げたか。だれが得をし、だれがまだのけものだったか。'),
        qp('wh1', 14, CY, 15)),
      px: [['What was the imperial examination called, and how long was it used?', 'Keju; from 605 to 1905, about 1,300 years.', 'It chose many officials.'],
        ['What did the exams test?', 'The classic books of Confucius and his followers, with essays in strict forms.', 'Memory and form mattered.'],
        ['What was the Jiangnan examination hall?', 'A hall in Nanjing with about 20,000 small cells where candidates stayed for days.', 'Guards watched for cheating.'],
        ['Did many people pass the top levels?', 'No, very few, and some men tried for decades.', 'Competition was fierce.'],
        ['Which other countries shared the idea that learning leads to success?', 'Korea and Vietnam.', 'Exam systems spread.'],
        ['What is the gaokao, and how many take it?', 'China’s national university entrance exam, taken by more than 13 million students each June.', 'Still a turning point.']],
      pxj: [['中国の昔の官吏登用試験は何とよばれ、どれだけ使われたか。', '科挙。605年から1905年まで、約1300年。', '多くの役人を選んだ。'],
        ['試験は何をためしたか。', '孔子とその弟子たちの古典の本と、きびしい形の作文。', '記憶と形が大事だった。'],
        ['江南貢院とは何だったか。', '南京の、約2万の小さな部屋がある建物。受験者は何日もそこにいた。', '見はりがカンニングを見ていた。'],
        ['いちばん上の段階に受かる人は多かったか。', 'いいえ、とても少なく、何十年も挑む男もいた。', '競争ははげしかった。'],
        ['学びが成功につながるという考えを共有した国はどこか。', '韓国（朝鮮）とベトナム。', '試験のしくみが広がった。'],
        ['高考とは何か。何人が受けるか。', '中国の全国大学入試で、毎年6月に1300万人以上が受ける。', '今も人生の分かれ道。']]
    },
    lcn3: {
      w: ['Paper, printing, the compass and gunpowder are often called China’s four great inventions.',
        'Zheng He’s fleets reached India, Arabia and East Africa between 1405 and 1433, decades before European ships arrived there.',
        'Paper and printing began in China and spread west, which shows that key ideas come from many places.'],
      wj: ['紙・印刷・羅針盤・火薬は、中国の四大発明とよばれることが多い。',
        '鄭和の船団は1405〜1433年に、インド・アラビア・東アフリカに達した。ヨーロッパの船が来る何十年も前だった。',
        '紙と印刷は中国で始まり西へ広がった。大事な考えは多くの場所から来ることを示す。'],
      q: [['Why did China’s great voyages stop after Zheng He?', 'The government ended the expeditions and turned its attention inland', ['The ships could not float', 'Zheng He found nothing at all', 'Europe banned Chinese ships'], 'A political choice, not a lack of ability, ended the voyages.'],
        ['A museum label says, "Printing was invented in Europe by Gutenberg around 1450." Using this lecture, how would you improve the label?', 'Add that printing with wooden blocks began earlier in China, and Bi Sheng made movable type from clay around 1040', ['Remove all mention of Gutenberg', 'Say printing was invented in 1900', 'Say printing was never used in Asia'], 'Gutenberg’s press was important, but printing had an earlier history in East Asia.']],
      qj: [['鄭和のあと、中国の大航海が止まったのはなぜ？', '政府が遠征をやめ、内陸に目を向けたから', ['船がうかばなかったから', '鄭和が何も見つけなかったから', 'ヨーロッパが中国の船を禁じたから'], '能力が足りなかったのではなく、政治の選択が航海を終わらせた。'],
        ['博物館の説明に「印刷は1450年ごろヨーロッパでグーテンベルクが発明した」とあります。この講を使うと、説明をどうよくする？', '木版印刷はもっと前に中国で始まり、1040年ごろ畢昇が粘土で活字を作ったことを足す', ['グーテンベルクのことをすべて消す', '印刷は1900年に発明されたと書く', '印刷はアジアで使われなかったと書く'], 'グーテンベルクの印刷機は大事だが、印刷には東アジアでのもっと前の歴史がある。']],
      x: [['In 1620, the English philosopher Francis Bacon wrote that printing, gunpowder and the compass "have changed the appearance and state of the whole world." What did he not mention?', 'That all three had come from China', ['That they were useful', 'That they changed warfare', 'That they changed navigation'], 'Ideas often travel while their origins are forgotten.'],
        ['Marco Polo described the Great Khan’s money made from the bark of mulberry trees, which everyone had to accept. Why did this amaze European readers?', 'Europe still used metal coins, and paper money backed by the ruler’s authority was new to them', ['Europe already used paper money everywhere', 'The money was made of gold', 'Nobody in China used it'], 'Paper money was another Chinese innovation that spread later.']],
      xj: [['1620年、イギリスの哲学者フランシス・ベーコンは、印刷・火薬・羅針盤が「全世界のありさまと状態を変えた」と書きました。彼が書かなかったことは？', '3つとも中国から来たこと', ['それらが役に立つこと', 'それらが戦争を変えたこと', 'それらが航海を変えたこと'], '考えは旅をするが、生まれたところは忘れられがち。'],
        ['マルコ・ポーロは、大ハーンの、桑の木の皮から作ったお金をえがきました。だれもが受け取らなければなりませんでした。これがヨーロッパの読者をおどろかせたのはなぜ？', 'ヨーロッパはまだ金属のお金を使っていて、支配者の権威に支えられた紙のお金は新しかったから', ['ヨーロッパはもうどこでも紙のお金を使っていたから', 'そのお金は金でできていたから', '中国ではだれも使わなかったから'], '紙のお金も、あとで広まった中国の新しい工夫だった。']],
      f: { tr: 'Pick one of the four great inventions. Draw or describe its route from China to Europe in five steps, with approximate dates and places. Then write two sentences on how it changed life in Europe.',
        trj: '四大発明から1つ選ぶ。中国からヨーロッパまでの道を、だいたいの年と場所をつけて5つの段階でえがくか説明する。そのうえで、ヨーロッパの生活をどう変えたかを2文で書く。',
        tm: 'Paper. 1. Around 105, Cai Lun improves papermaking in China. 2. Papermaking spreads within China and to Korea and Japan over the next centuries. 3. Papermaking reaches Samarkand in Central Asia by the 700s. 4. Baghdad has paper mills by about 800, and paper spreads across the Islamic world. 5. Paper mills appear in Spain and Italy around the 1100s–1200s. In Europe, cheap paper made books, letters and records far more common. Together with printing, it helped spread the Reformation and the Scientific Revolution.',
        tmj: '紙。1. 105年ごろ、中国で蔡倫が紙作りを改良する。2. その後の数百年で、紙作りが中国の中と朝鮮・日本に広がる。3. 700年代までに中央アジアのサマルカンドに紙作りが届く。4. 800年ごろまでにバグダッドに製紙所ができ、紙がイスラームの世界に広がる。5. 1100〜1200年代ごろ、スペインとイタリアに製紙所ができる。ヨーロッパでは、安い紙で本・手紙・記録がずっとふえた。印刷とともに、宗教改革と科学革命が広まるのを助けた。',
        refs: ['Francis Bacon, Novum Organum (1620), Book I, Aphorism CXXIX', 'The Travels of Marco Polo, trans. Henry Yule (1903), Book II, Chapter XXIV', 'Joseph Needham, Science and Civilisation in China (1954–)', 'Louise Levathes, When China Ruled the Seas (1994)'] },
      ...RD(src('Francis Bacon, Novum Organum (1620), Book I, Aphorism CXXIX', 'フランシス・ベーコン『ノヴム・オルガヌム』（1620年）第1巻、アフォリズム129（英語）', GB(45988), 9,
          'Copy Bacon’s sentence about the three inventions. Which effects does he list for each? Rewrite the sentence so that it gives credit to where the inventions came from.', '3つの発明についてのベーコンの文を書きうつす。それぞれにどんな影響をあげるか。発明が生まれたところの名をあげるように、文を書き直す。'),
        src('The Travels of Marco Polo, trans. Henry Yule (1903), Book II, Chapter XXIV, on the Great Khan’s paper money (you may skip Yule’s notes)', '『マルコ・ポーロ旅行記』（ユール訳、1903年）第2巻24章、大ハーンの紙のお金について（ユールの注はとばしてよい、英語）', GB(10636), 9,
          'How was the paper money made, and why did merchants accept it? What would happen today if people stopped trusting a currency?', '紙のお金はどう作られ、商人はなぜ受け取ったか。今、人々がある通貨を信じなくなったら何が起きるか。'),
        tb('wh1', '17.2', 'From the Mamluks to Ming China', '17-2-from-the-mamluks-to-ming-china', 37, 'Why did the Ming send Zheng He’s fleets, and why did they stop? Give two reasons from the section.', '明はなぜ鄭和の船団を送り、なぜやめたか。節から理由を2つあげる。'),
        tb('wh2', '2.3', 'Exchange in East Asia', '2-3-exchange-in-east-asia', 47, 'Which goods and ideas moved between China and the wider world, according to the section?', '節によると、中国と広い世界のあいだでどんなものと考えが行き来したか。'),
        qp('wh1', 17, CY, 15)),
      px: [['Name the four great inventions.', 'Paper, printing, the compass and gunpowder.', 'All from China.'],
        ['When was paper improved, and how did it spread?', 'Around the year 105; it spread west through Central Asia, the Middle East and Europe.', 'Slowly, over centuries.'],
        ['Who made movable type from clay, and when?', 'Bi Sheng, around 1040.', 'Centuries before Gutenberg.'],
        ['How did gunpowder begin?', 'As an experiment by people searching for medicine for long life.', 'An accident of alchemy.'],
        ['What was the Silk Road?', 'Trade routes connecting China to Persia and the Mediterranean.', 'Goods and ideas moved along it.'],
        ['When did Zheng He sail, and how many voyages?', 'From 1405 to 1433, seven voyages.', 'Fleets of hundreds of ships.']],
      pxj: [['四大発明をあげる。', '紙、印刷、羅針盤、火薬。', 'すべて中国から。'],
        ['紙はいつ改良され、どう広がったか。', '105年ごろ。中央アジア・中東・ヨーロッパへと西に広がった。', '何百年もかけてゆっくり。'],
        ['粘土で活字を作ったのはだれか。いつか。', '畢昇、1040年ごろ。', 'グーテンベルクの何百年も前。'],
        ['火薬はどう始まったか。', '長生きの薬をさがす人たちの実験から。', '錬金術の思わぬ結果。'],
        ['シルクロードとは何か。', '中国とペルシャ・地中海を結ぶ交易の道。', 'ものと考えが行き来した。'],
        ['鄭和はいつ、何回航海したか。', '1405年から1433年まで、7回。', '何百隻もの船団。']]
    },
    lcn4: {
      w: ['In 1912 the last emperor stepped down, ending more than two thousand years of imperial rule.',
        'From 1978, "reform and opening" let farmers sell extra crops and invited foreign companies into special economic zones.',
        'Shenzhen was a town of about 30,000 people when it became the first big special economic zone after 1980.'],
      wj: ['1912年、最後の皇帝が退位し、2000年以上の皇帝の支配が終わった。',
        '1978年からの「改革開放」で、農家は余った作物を売れるようになり、外国の会社が経済特区に招かれた。',
        '深圳は、1980年のあと最初の大きな経済特区になったとき、約3万人の町だった。'],
      q: [['Why did special economic zones like Shenzhen grow so fast after 1980?', 'They allowed markets and foreign investment, and Shenzhen sat right next to Hong Kong’s capital and know-how', ['They were closed to all trade', 'They were built in the desert far from ports', 'They banned factories'], 'Location next to Hong Kong plus new rules drew investment.'],
        ['A classmate says, "China has always been rich, so its growth since 1978 is nothing special." Which fact from this lecture answers this best?', 'Hundreds of millions of people rose out of extreme poverty after 1978, one of the biggest economic changes in history', ['The last emperor stepped down in 1912', 'Beijing has been a capital for 800 years', 'China invented paper'], 'The scale of poverty reduction is the key point.']],
      qj: [['深圳のような経済特区が1980年のあと急に育ったのはなぜ？', '市場と外国からの投資をみとめ、深圳は香港のお金とノウハウのすぐとなりにあったから', ['あらゆる交易をとざしたから', '港から遠い砂ばくに作られたから', '工場を禁じたから'], '香港のとなりという場所と新しい決まりが投資をよんだ。'],
        ['同級生が「中国はいつも豊かだったから、1978年からの成長は特別ではない」と言います。この講のどの事実がいちばんよい答え？', '1978年のあと何億もの人が極度の貧困からぬけ出した。歴史で最大級の経済の変化', ['最後の皇帝は1912年に退位した', '北京は800年都だった', '中国は紙を発明した'], '貧困がへった規模が、大事な点。']],
      x: [['In 2022, the World Bank reported that China lifted nearly 800 million people out of extreme poverty in 40 years. What share of global poverty reduction was that?', 'More than 75 percent', ['About 5 percent', 'About 25 percent', 'Exactly half'], 'China’s change dominated world poverty reduction in that period.'],
        ['Bertrand Russell visited China in 1920–21, during the decades of war after 1912, and asked what China could learn from the West and the West from China. Why is reading a visitor from that time useful?', 'It shows how China looked before reform and opening, and also how outsiders understood it, with their own limits', ['Russell predicted every event exactly', 'Visitors are always more accurate than local people', 'Nothing changed in China after 1921'], 'Old travelers are sources about both the place and themselves.']],
      xj: [['2022年、世界銀行は、中国が40年で約8億人を極度の貧困からぬけ出させたと報告しました。それは世界の貧困削減のどれだけの割合？', '75%以上', ['約5%', '約25%', 'ちょうど半分'], 'その時期の世界の貧困削減の大部分が中国の変化だった。'],
        ['バートランド・ラッセルは、1912年のあとの戦争の時代の1920〜21年に中国を訪れ、中国が西洋から、西洋が中国から何を学べるかを問いました。その時代の訪問者を読むことが役立つのはなぜ？', '改革開放の前の中国がどう見えたか、そして外の人がどう理解したかを、その限界とともに示すから', ['ラッセルはすべての出来事を正確に予言した', '訪問者はいつも地元の人より正確', '1921年のあと中国は何も変わらなかった'], '昔の旅行者は、その場所と自分自身についての資料。']],
      f: { tr: 'Make a "then and now" table for Shenzhen with five rows: population, main jobs, buildings, transport and what a young person might dream of. Fill in 1979 and today, then write two sentences about who gained most and who may have lost something.',
        trj: '深圳の「むかしと今」の表を5行で作る：人口・おもな仕事・建物・交通・若い人の夢。1979年と今をうめ、いちばん得をした人と、何かを失ったかもしれない人について2文書く。',
        tm: 'Population: about 30,000 in a small town (1979) / more than 17 million (today). Main jobs: fishing and farming / electronics, software, finance, trade. Buildings: low houses and fields / skyscrapers, factories, research parks. Transport: small roads and boats / metro, high-speed rail, a large port and airport. Dreams: a stable farm life or moving to Hong Kong / starting a tech company or working for one. Migrant workers and entrepreneurs gained new chances and incomes. Some original villagers lost their farmland and way of life, and many migrant workers lived far from their families.',
        tmj: '人口：小さな町で約3万人（1979年）／1700万人以上（今）。おもな仕事：漁業と農業／電子機器・ソフトウェア・金融・貿易。建物：低い家と畑／高層ビル・工場・研究団地。交通：小さな道と舟／地下鉄・高速鉄道・大きな港と空港。夢：安定した農家の暮らしか香港へうつること／IT の会社を起こすか、そこで働くこと。出かせぎの働き手と起業家は新しい機会と収入を得た。もとの村人の一部は畑と暮らし方を失い、多くの出かせぎの働き手は家族と遠くはなれて暮らした。',
        refs: ['World Bank and Development Research Center of the State Council, Four Decades of Poverty Reduction in China (2022)', 'Bertrand Russell, The Problem of China (1922)', 'Herbert A. Giles, The Civilization of China (1911), Chapter XII "The Outlook"', 'Ezra F. Vogel, Deng Xiaoping and the Transformation of China (2011)'] },
      ...RD(src('Bertrand Russell, The Problem of China (1922), Chapter I "Questions"', 'バートランド・ラッセル『中国の問題』（1922年）1章「問い」（英語）', GB(13940), 27,
          'Which questions does Russell think matter most for China’s future? Which of them were answered by what happened after 1978?', 'ラッセルは、中国の未来にいちばん大事な問いは何だと考えるか。そのうち、1978年のあとの出来事が答えたものはどれか。'),
        CV('Chapter XII "The Outlook"', '12章「見通し」', 31,
          'Writing in 1911, just before the last emperor stepped down, what did Giles expect for China? Which guesses were right?', '最後の皇帝の退位の直前の1911年に、ジャイルズは中国に何を予想したか。当たった予想はどれか。'),
        src('World Bank, "Lifting 800 Million People Out of Poverty – New Report Looks at Lessons from China’s Experience" (press release, April 1, 2022)', '世界銀行「8億人を貧困から引き上げる：中国の経験からの教訓を見る新しい報告」（プレスリリース、2022年4月1日、英語）', 'https://www.worldbank.org/en/news/press-release/2022/04/01/lifting-800-million-people-out-of-poverty-new-report-looks-at-lessons-from-china-s-experience', 8,
          'Which drivers of poverty reduction does the report name? Which lesson does it say other countries can use, and which cannot be copied?', '報告は、貧困がへった原動力として何をあげるか。ほかの国が使える教訓はどれで、まねできないのはどれか。'),
        tb('mac', '7.1', 'The Relatively Recent Arrival of Economic Growth', '7-1-the-relatively-recent-arrival-of-economic-growth', 13, 'Why is fast, steady economic growth historically new? Where does China’s growth after 1978 fit?', '速く安定した経済成長が、歴史的に新しいのはなぜか。1978年のあとの中国の成長はどこに入るか。'),
        tb('mac', '7.4', 'Economic Convergence', '7-4-economic-convergence', 17, 'What is convergence? Does China’s story support the idea that poorer countries can catch up?', '収束とは何か。中国の話は、まずしい国が追いつけるという考えを支えるか。'),
        qp('mac', 7, CTQ, 15),
        qp('mac', 7, RV, 15)),
      px: [['What happened in 1912?', 'The last emperor stepped down, ending more than two thousand years of imperial rule.', 'Decades of war followed.'],
        ['What happened in 1949?', 'The People’s Republic of China was founded in Beijing, and the Republic of China government moved to Taiwan.', 'Taiwan has been governed separately since then.'],
        ['Who began "reform and opening," and when?', 'Deng Xiaoping, in 1978.', 'Market changes and special economic zones.'],
        ['What could farmers do under reform?', 'Sell extra crops.', 'A small change with huge effects.'],
        ['How did Shenzhen change?', 'From a town of about 30,000 people to a high-tech city of more than 17 million.', 'Next to Hong Kong.'],
        ['What is one of the biggest economic changes in history?', 'Hundreds of millions of people in China rising out of extreme poverty.', 'Nearly 800 million in 40 years, says the World Bank.']],
      pxj: [['1912年に何が起きたか。', '最後の皇帝が退位し、2000年以上の皇帝の支配が終わった。', 'そのあと何十年も戦争が続いた。'],
        ['1949年に何が起きたか。', '北京で中華人民共和国が建てられ、中華民国の政府は台湾にうつった。', 'それ以来、台湾は別に治められている。'],
        ['「改革開放」を始めたのはだれか。いつか。', '鄧小平、1978年。', '市場の改革と経済特区。'],
        ['改革で農家は何ができるようになったか。', '余った作物を売ること。', '小さな変化が大きな結果を生んだ。'],
        ['深圳はどう変わったか。', '約3万人の町から、1700万人以上の先端技術の都市へ。', '香港のとなり。'],
        ['歴史で最大級の経済の変化とは何か。', '中国の何億もの人が極度の貧困からぬけ出したこと。', '世界銀行によると40年で約8億人。']]
    },
    lcn5: {
      w: ['A hutong is a narrow alley lined with courtyard houses, where ordinary people lived around the palace.',
        'Erhua is the Beijing habit of adding an "r" sound to the ends of words, as in "yidianr."',
        'The north traditionally grows more wheat than rice, so noodles, dumplings and steamed buns are everyday food.'],
      wj: ['胡同とは、四合院の家がならぶせまい路地。宮殿のまわりで、ふつうの人々が暮らした。',
        '儿化とは、「一点儿（yidianr）」のように、語の終わりに「r」の音をつける北京のくせ。',
        '北は昔から米より麦を多く育てるので、めん・ギョーザ・まんじゅうがふだんの食べ物。'],
      q: [['Why is Standard Mandarin based mainly on Beijing pronunciation?', 'Beijing was the capital for most of the last 800 years, so its speech became the prestige standard', ['Beijing has the most people in the world', 'Beijing speakers have no accent at all', 'It was chosen by a lottery'], 'The capital’s speech often becomes the national standard.'],
        ['You visit Beijing and hear a taxi driver say "zher" instead of "zhe" for "here." A friend from Shanghai does not. What explains the difference?', 'The driver uses erhua, the Beijing habit of adding an "r" sound, which many southern speakers do not use', ['The driver is speaking English', 'Your friend has a speech problem', 'Mandarin has no regional accents'], 'Even within Mandarin, places have their own accents.']],
      qj: [['標準の普通話が、おもに北京の発音にもとづくのはなぜ？', '北京はこの800年のほとんどで都だったので、そのことばが手本の標準になったから', ['北京は世界でいちばん人が多いから', '北京の人にはなまりがまったくないから', 'くじで選ばれたから'], '都のことばが、国の標準になることが多い。'],
        ['北京で、タクシーの運転手が「ここ」を zhe でなく zher と言うのを聞きます。上海から来た友だちはそう言いません。ちがいを説明するのは？', '運転手は「r」の音をつける北京のくせ、儿化を使い、南の多くの話し手は使わないから', ['運転手は英語を話している', '友だちに発音の問題がある', '普通話には地方のなまりがない'], '普通話の中でも、場所ごとになまりがある。']],
      x: [['Marco Polo described "Cambaluc," the Great Khan’s capital, with straight streets laid out "like a chess-board." Which city was this?', 'Beijing, the capital built by Kublai Khan of the Yuan dynasty', ['Shanghai', 'Guangzhou', 'Taipei'], 'Cambaluc (Khanbaliq) was the Mongol name for the capital that became Beijing.'],
        ['Many hutong were torn down for roads and towers, but some are now protected. What trade-off does this show?', 'Cities must balance modern housing and traffic with keeping historic neighborhoods and the communities in them', ['Old buildings are always worthless', 'New towers are always bad', 'No one lived in the hutong'], 'Development and heritage often pull in different directions.']],
      xj: [['マルコ・ポーロは、大ハーンの都「カンバルク」を、道が「チェス盤のように」まっすぐならぶとえがきました。これはどの都市？', '北京。元の王朝のフビライ・ハーンが建てた都', ['上海', '広州', '台北'], 'カンバルク（ハンバリク）は、のちの北京となった都のモンゴルの名前。'],
        ['多くの胡同は道路や高層ビルのためにこわされましたが、一部は今守られています。これはどんなトレードオフを示す？', '都市は、新しい住まいや交通と、歴史のある地区とそこに住む人々を守ることのつりあいをとらなければならない', ['古い建物はいつも価値がない', '新しい高層ビルはいつも悪い', '胡同にはだれも住んでいなかった'], '開発と遺産は、よくちがう方向に引っぱりあう。']],
      f: { tr: 'Plan a one-day walk in Beijing for a friend who loves history and food. List five stops in order, say what to see or eat at each, and add one phrase in Mandarin with erhua that your friend could try.',
        trj: '歴史と食べ物が好きな友だちのために、北京を1日歩く計画を立てる。5つの立ちよる場所を順にあげ、それぞれで見るものか食べるものを書き、友だちがためせる儿化のある普通話の言い方を1つ足す。',
        tm: '1. Morning: the Forbidden City, the palace where emperors lived for nearly five hundred years; see the main halls. 2. Jingshan Park just north, to look down on the palace roofs. 3. Lunch in a hutong near Nanluoguxiang: jiaozi dumplings and noodles, built on northern wheat. 4. Afternoon: walk the hutong around Houhai lake and watch neighbors playing chess. 5. Dinner: Beijing roast duck with thin pancakes. Phrase: "Lái yìdiǎnr" ("A little more, please"), with the Beijing "r."',
        tmj: '1. 朝：紫禁城。皇帝が500年近く暮らした宮殿で、おもな殿を見る。2. すぐ北の景山公園から、宮殿の屋根を見下ろす。3. 昼：南鑼鼓巷の近くの胡同でギョーザとめん。北の麦の食べ物。4. 午後：后海のまわりの胡同を歩き、近所の人のシャンチーを見る。5. 夜：うすい皮でつつむ北京ダック。言い方：「来一点儿（lái yìdiǎnr）」（もう少しください）。北京の「r」をつけて。',
        refs: ['The Travels of Marco Polo, trans. Henry Yule (1903), Book II, Chapters X–XI', 'Herbert A. Giles, The Civilization of China (1911), Chapter IX "The Mongols, 1260–1368"', 'Frederick W. Mote, Imperial China 900–1800 (1999)'] },
      ...RD(src('The Travels of Marco Polo, trans. Henry Yule (1903), Book II, Chapters X–XI, on the Great Khan’s palace and the city of Cambaluc (you may skip Yule’s notes)', '『マルコ・ポーロ旅行記』（ユール訳、1903年）第2巻10〜11章、大ハーンの宮殿とカンバルクの都（ユールの注はとばしてよい、英語）', GB(10636), 17,
          'How does Polo describe the layout of the city and its gates? Which parts of today’s Beijing still follow this plan?', 'ポーロは都の形と門をどうえがくか。今の北京のどの部分が、まだこの形にそっているか。'),
        CV('Chapter IX "The Mongols, 1260–1368"', '9章「モンゴル、1260〜1368年」', 31,
          'How did Mongol rule change China, and why did Kublai Khan build his capital at what is now Beijing?', 'モンゴルの支配は中国をどう変えたか。フビライ・ハーンが今の北京に都を建てたのはなぜか。'),
        tb('wh1', '14.2', 'Chinggis Khan and the Early Mongol Empire', '14-2-chinggis-khan-and-the-early-mongol-empire', 31, 'How did the Mongol Empire connect East Asia with the rest of Eurasia? Name two effects on trade or ideas.', 'モンゴル帝国は東アジアをユーラシアのほかの地域とどうつないだか。交易や考えへの影響を2つあげる。'),
        tb('an', '14.3', 'Food and Cultural Identity', '14-3-food-and-cultural-identity', 21, 'How can a dish like roast duck or dumplings become a symbol of a city’s identity? Use one idea from the section.', '北京ダックやギョーザのような料理が、都市のアイデンティティの象徴になるのはどうしてか。節の考えを1つ使う。'),
        qp('wh1', 14, AR, 15)),
      px: [['For how long has Beijing been a capital?', 'For most of the last 800 years.', 'Since Mongol times.'],
        ['What is the Forbidden City?', 'The former imperial palace, with close to a thousand buildings, where emperors lived for nearly five hundred years.', 'At the center of Beijing.'],
        ['What is a hutong?', 'A narrow alley lined with courtyard houses.', 'Many were torn down; some are protected.'],
        ['What is Putonghua based on?', 'Mainly Beijing pronunciation.', 'Standard Mandarin on the mainland.'],
        ['What is erhua?', 'Adding an "r" sound to the ends of words, as in "yidianr."', 'A Beijing accent feature.'],
        ['Why are noodles and dumplings everyday food in Beijing?', 'The north traditionally grows more wheat than rice.', 'Wheat-based cooking.']],
      pxj: [['北京はどれだけ都だったか。', 'この800年のほとんど。', 'モンゴルの時代から。'],
        ['紫禁城とは何か。', '千近い建物があるもとの皇帝の宮殿で、皇帝が500年近く暮らした。', '北京のまん中。'],
        ['胡同とは何か。', '四合院の家がならぶせまい路地。', '多くはこわされ、一部は守られている。'],
        ['普通話は何にもとづくか。', 'おもに北京の発音。', '大陸の標準の中国語。'],
        ['儿化とは何か。', '「一点儿（yidianr）」のように、語の終わりに「r」の音をつけること。', '北京のなまりの特徴。'],
        ['北京でめんとギョーザがふだんの食べ物なのはなぜか。', '北は昔から米より麦を多く育てるから。', '麦の料理。']]
    },
    lcn6: {
      w: ['In 1990 much of Pudong was farmland and warehouses, before it became a special development zone.',
        'Shanghainese is a form of Wu Chinese that Mandarin speakers usually cannot understand.',
        'Shanghai food tends to be sweeter and more delicate, as in xiaolongbao, which shows that Chinese food varies by region.'],
      wj: ['1990年、浦東の多くは畑と倉庫だった。そのあと特別な開発区になった。',
        '上海語は呉語の一種で、普通話の話し手にはふつうわからない。',
        '上海の料理は小籠包のように甘めで繊細なことが多い。中国の料理が地方ごとにちがうことを示す。'],
      q: [['Why does the Bund still have European-style banks and hotels?', 'After 1842 Shanghai became a treaty port where foreign countries had their own areas and built them', ['Europeans designed all of China’s cities', 'They were built in 2010 as copies', 'Shanghai was a European colony until 1999'], 'The buildings are a record of the treaty-port era.'],
        ['A company in Shanghai notices that its young staff speak Mandarin at work but their grandparents speak Shanghainese at home. What change does this show?', 'Mandarin is spreading among young people, while the local Wu language is used less in daily life', ['Shanghainese is a new language', 'Grandparents cannot learn languages', 'Mandarin is banned at home'], 'Language shift often happens across generations.']],
      qj: [['外灘に今もヨーロッパ風の銀行やホテルがあるのはなぜ？', '1842年のあと、上海は外国がそれぞれの地区をもつ条約港になり、それらを建てたから', ['ヨーロッパ人が中国のすべての都市を設計したから', '2010年にまねして建てたから', '上海は1999年までヨーロッパの植民地だったから'], '建物は、条約港の時代の記録。'],
        ['上海のある会社で、若い社員は職場で普通話を話すのに、その祖父母は家で上海語を話します。これはどんな変化を示す？', '若い人のあいだで普通話が広まり、地元の呉語はふだんあまり使われなくなっている', ['上海語は新しい言語', '祖父母はことばを学べない', '家では普通話が禁じられている'], '言語の交替は、世代をこえて起きることが多い。']],
      x: [['The 1842 Treaty of Nanjing, which ended the First Opium War, opened five ports to foreign trade. Why do many Chinese call the following decades a "century of humiliation"?', 'Foreign powers forced unequal treaties, took territory and special rights, and China could not resist', ['China won every war in that period', 'Foreign trade was always fair and equal', 'Nothing changed after 1842'], 'Shanghai’s growth came from a painful history.'],
        ['In 1907, an American teacher in Shanghai wrote lessons for learning Shanghainese, starting with its tones. What does this show about the city then?', 'Foreigners living and working there needed the local language, not only Mandarin, for daily life', ['Everyone in Shanghai spoke English', 'Shanghainese had no tones', 'Mandarin was the only language in the city'], 'Local languages ruled everyday life in the treaty port.']],
      xj: [['第一次アヘン戦争を終わらせた1842年の南京条約は、5つの港を外国との交易に開きました。多くの中国人が、そのあとの数十年を「屈辱の百年」とよぶのはなぜ？', '外国の力が不平等な条約をおしつけ、土地と特別な権利をうばい、中国は抵抗できなかったから', ['その時期、中国はすべての戦争に勝った', '外国との交易はいつも公平で対等だった', '1842年のあと何も変わらなかった'], '上海の成長は、つらい歴史から生まれた。'],
        ['1907年、上海のアメリカ人の教師が、声調から始まる上海語の学習の本を書きました。これは当時の都市について何を示す？', 'そこで暮らし働く外国人には、普通話だけでなく、ふだんの生活のために地元のことばが必要だった', ['上海ではだれもが英語を話した', '上海語には声調がなかった', '普通話が都市のただ1つの言語だった'], '条約港でも、ふだんの暮らしは地元のことばで動いていた。']],
      f: { tr: 'Write a short guide (about 150 words) titled "Two Shanghais, one river" for a visitor standing on the Bund at night. Explain what they see on each side of the Huangpu River and how each side came to be.',
        trj: '夜の外灘に立つ旅行者のために、「1本の川と2つの上海」という短い案内（約150語、日本語なら300字ほど）を書く。黄浦江の両岸に見えるものと、それぞれがどうできたかを説明する。',
        tm: 'Stand on the Bund and look at the buildings behind you: grand banks, hotels and customs houses in European styles. They were built after 1842, when Shanghai became a treaty port where foreign countries ran their own areas, and the city grew into Asia’s busiest trading port. Now look across the Huangpu River at Pudong. In 1990 much of it was farmland and warehouses. The government made it a special development zone, and in about thirty years it filled with towers, including the 632-meter Shanghai Tower. One side shows the city’s colonial past; the other shows the speed of China’s reform era. Before you leave, try xiaolongbao, Shanghai’s soup dumplings.',
        tmj: '外灘に立ち、うしろの建物を見てください。ヨーロッパ風の大きな銀行・ホテル・税関です。1842年のあと、上海が外国がそれぞれの地区を治める条約港になり、アジアいちの交易港に育ったころに建てられました。次に、黄浦江の向こうの浦東を見てください。1990年、そこの多くは畑と倉庫でした。政府が特別な開発区にし、約30年で、632メートルの上海タワーをふくむ高層ビルでいっぱいになりました。片方の岸は都市の植民地の過去を、もう片方は改革の時代の速さを見せています。帰る前に、上海の小籠包を食べてみてください。',
        refs: ['Treaty of Nanking (1842)', 'Herbert A. Giles, The Civilization of China (1911), Chapter XI "Chinese and Foreigners"', 'F. L. Hawks Pott, Lessons in the Shanghai Dialect (1907)', 'Marie-Claire Bergère, Shanghai: China’s Gateway to Modernity (2009)'] },
      ...RD(CV('Chapter XI "Chinese and Foreigners"', '11章「中国人と外国人」', 39,
          'How did trade with foreigners change from early times to the treaty ports? Whose side does Giles, a British official, seem to take?', '外国人との交易は、昔から条約港の時代までどう変わったか。イギリスの役人だったジャイルズは、どちらの側に立っているように見えるか。'),
        src('F. L. Hawks Pott, Lessons in the Shanghai Dialect (1907), the introduction before the section on tones', 'F・L・ホークス・ポット『上海語の授業』（1907年）の、声調の節の前の序（英語）', GB(62130), 17,
          'Who were these lessons written for, and why? What does the introduction say about how Shanghainese differs from Mandarin?', 'この授業はだれのために、なぜ書かれたか。序は、上海語が普通話とどうちがうと言うか。'),
        tb('wh2', '9.2', 'Motives and Means of Imperialism', '9-2-motives-and-means-of-imperialism', 18, 'What motives drove European powers into East Asia in the 1800s? How did the Opium Wars fit them?', '1800年代、ヨーロッパの国々を東アジアにかりたてた動機は何か。アヘン戦争はそれにどう合うか。'),
        tb('an', '10.3', 'Peasantry and Urbanization', '10-3-peasantry-and-urbanization', 8, 'Why do farmers move to big cities? Connect the section to Pudong’s change from farmland to towers.', '農家が大都市にうつるのはなぜか。節を、畑から高層ビルへの浦東の変化と結びつける。'),
        qp('wh2', 9, CY, 15),
        qp('an', 10, CTQ, 15)),
      px: [['When did Shanghai become a treaty port?', 'After 1842.', 'Foreign countries had their own areas.'],
        ['What is the Bund?', 'The riverside street of grand European-style banks and hotels from the treaty-port era.', 'Along the Huangpu River.'],
        ['What was much of Pudong like in 1990?', 'Farmland and warehouses.', 'Before the special development zone.'],
        ['How tall is the Shanghai Tower?', '632 meters.', 'One of the tallest buildings in the world.'],
        ['What is Shanghainese?', 'A form of Wu Chinese that Mandarin speakers usually cannot understand.', 'Young people use Mandarin more and more.'],
        ['What is xiaolongbao?', 'Shanghai’s soup dumplings.', 'Shanghai food tends to be sweeter and more delicate.']],
      pxj: [['上海が条約港になったのはいつか。', '1842年のあと。', '外国がそれぞれの地区をもった。'],
        ['外灘とは何か。', '条約港の時代の、ヨーロッパ風の大きな銀行やホテルがならぶ川ぞいの通り。', '黄浦江ぞい。'],
        ['1990年の浦東の多くはどんなところだったか。', '畑と倉庫。', '特別な開発区になる前。'],
        ['上海タワーの高さは。', '632メートル。', '世界でいちばん高い建物の1つ。'],
        ['上海語とは何か。', '呉語の一種で、普通話の話し手にはふつうわからない。', '若い人は普通話をますます使う。'],
        ['小籠包とは何か。', '上海のスープ入りのギョーザ（包子）。', '上海の料理は甘めで繊細なことが多い。']]
    },
    lcn7: {
      w: ['Yum cha, "drinking tea," means a long morning of tea with dim sum, small dishes like shrimp dumplings and barbecued pork buns.',
        'Cantonese is spoken in Guangzhou, Hong Kong and Macau.',
        'Cantonese has six main tones and keeps sounds Mandarin lost, so the two are very different when spoken.'],
      wj: ['飲茶（「お茶を飲む」）とは、エビギョーザやチャーシューまんのような小皿の点心とお茶で、朝を長くすごすこと。',
        '広東語は広州・香港・マカオで話される。',
        '広東語には6つのおもな声調があり、普通話が失った音を残しているので、話すと2つはとてもちがう。'],
      q: [['Why did words like "dim sum" and "wok" enter English from Cantonese rather than Mandarin?', 'Many of the first Chinese migrants to America in the 1800s came from the Cantonese-speaking region', ['English speakers prefer Cantonese sounds', 'Mandarin has no words for food', 'The words were invented in London'], 'Migration history shapes which words travel.'],
        ['A tour company in Guangzhou wants to make foreign visitors feel welcome at breakfast. Which plan fits local culture best?', 'Take them for yum cha: a long morning of tea and dim sum, with time to talk', ['Serve only coffee and toast at 6 a.m.', 'Skip breakfast to save time', 'Serve Beijing roast duck for breakfast'], 'Yum cha is the local way to share a morning.']],
      qj: [['「dim sum（点心）」や「wok（鍋）」のような語が、普通話でなく広東語から英語に入ったのはなぜ？', '1800年代のアメリカへの最初の中国からの移民の多くが、広東語の地域から来たから', ['英語の話し手は広東語の音を好むから', '普通話には食べ物の語がないから', 'その語はロンドンで作られたから'], '移民の歴史が、どの語が旅をするかを決める。'],
        ['広州の旅行会社が、朝ごはんで外国からの客を歓迎したいと考えています。地元の文化にいちばん合う計画は？', '飲茶に連れて行く。お茶と点心で朝を長くすごし、話す時間をとる', ['朝6時にコーヒーとトーストだけを出す', '時間をへらすため朝ごはんをぬく', '朝ごはんに北京ダックを出す'], '飲茶は、朝をいっしょにすごす地元のやり方。']],
      x: [['In 1839, the official Lin Zexu wrote to Queen Victoria asking Britain to stop the opium trade at Canton. What was his main argument?', 'Britain banned opium at home, so it should not send this harmful drug to China', ['Opium was good for trade, so it should grow', 'China wanted to buy more opium', 'Britain should send soldiers to Canton'], 'He appealed to the queen’s own sense of fairness.'],
        ['For nearly a century before 1842, Western merchants were allowed to trade only at Canton. How did this shape the city?', 'It made Canton China’s main window to world trade and brought foreign goods, words and ideas there first', ['It closed Canton to all trade', 'It made Canton the capital', 'It ended the use of Cantonese'], 'Trade rules concentrated contact in one city.']],
      xj: [['1839年、役人の林則徐は、イギリスに広州でのアヘンの交易をやめるよう、ヴィクトリア女王に手紙を書きました。おもな論は何だった？', 'イギリスは自分の国ではアヘンを禁じているのだから、この害のある薬を中国に送るべきでない', ['アヘンは交易によいのでふやすべき', '中国はもっとアヘンを買いたい', 'イギリスは広州に兵を送るべき'], '女王自身の公平さの感覚にうったえた。'],
        ['1842年までの100年近く、西洋の商人は広州でしか交易を許されませんでした。これは都市をどう形づくった？', '広州を中国の世界の交易へのおもな窓にし、外国のもの・ことば・考えがまずそこに来た', ['広州をあらゆる交易にとざした', '広州を都にした', '広東語の使用を終わらせた'], '交易の決まりが、ふれあいを1つの都市に集めた。']],
      f: { tr: 'Write a short dialogue (8 lines) between a visitor and a local friend at a yum cha restaurant in Guangzhou. Include ordering two dishes, pouring tea, one Cantonese phrase, and one fact about Canton’s history of trade.',
        trj: '広州の飲茶の店での、旅行者と地元の友だちの短い会話（8行）を書く。点心を2つたのむ、お茶をつぐ、広東語の言い方を1つ、広州の交易の歴史についての事実を1つ入れる。',
        tm: 'Visitor: So "yum cha" just means drinking tea? Friend: Yes, but really it means a long breakfast with dim sum. Visitor: What should we order? Friend: Har gow, shrimp dumplings, and char siu bao, barbecued pork buns. (Friend pours tea for the visitor.) Visitor: Thank you! Friend: Here you can say "m̀h’gōi." Visitor: M̀h’gōi! Was Guangzhou always this busy? Friend: For a long time before 1842, it was the only port where Western merchants could trade, so the world came here first.',
        tmj: '旅行者：「飲茶」って、お茶を飲むという意味だけ？ 友だち：そう。でも本当は、点心といっしょの長い朝ごはんのこと。旅行者：何をたのもう？ 友だち：エビギョーザ（蝦餃）とチャーシューまん（叉焼包）。（友だちが旅行者にお茶をつぐ）旅行者：ありがとう！ 友だち：ここでは「唔該（m̀h’gōi）」と言えるよ。旅行者：唔該！ 広州はずっとこんなににぎやかだったの？ 友だち：1842年までの長いあいだ、西洋の商人が交易できたのはここだけだったから、世界はまずここに来たんだ。',
        refs: ['Lin Zexu, Letter to Queen Victoria (1839)', 'Herbert A. Giles, Chinese Sketches (1876), "Opium Smoking" and "A Dinner-Party"', 'Paul A. Van Dyke, The Canton Trade: Life and Enterprise on the China Coast, 1700–1845 (2005)'] },
      ...RD(src('Lin Zexu, Letter to Queen Victoria (1839), in the Internet Modern History Sourcebook (Fordham University)', '林則徐「ヴィクトリア女王への手紙」（1839年）、フォーダム大学「インターネット近代史資料集」（英語）', 'https://sourcebooks.fordham.edu/mod/1839lin2.asp', 22,
          'List Lin’s three strongest arguments. Which appeals to law, which to morality and which to self-interest? How might a British merchant have answered?', '林の3つのいちばん強い論をあげる。法・道徳・自分の利益にうったえるのはそれぞれどれか。イギリスの商人ならどう答えたか。'),
        SK('Opium Smoking', 'アヘンを吸うこと', 13,
          'How does Giles, a British official in 1876, describe opium smoking? Compare his view with Lin Zexu’s letter.', '1876年のイギリスの役人ジャイルズは、アヘンを吸うことをどうえがくか。林則徐の手紙とくらべる。'),
        SK('A Dinner-Party', '宴会', 10,
          'Which dishes, manners and customs does Giles describe? Which are still part of Cantonese dining today?', 'ジャイルズは、どんな料理・作法・習わしをえがくか。どれが今も広東の食事の一部か。'),
        tb('an', '14.4', 'The Globalization of Food', '14-4-the-globalization-of-food', 12, 'How do dishes change when they travel with migrants? Use Cantonese food in America as an example.', '料理は移民とともに旅をするとどう変わるか。アメリカの広東料理を例に使う。'),
        tb('an', '6.5', 'Language and Power', '6-5-language-and-power', 30, 'When one language becomes the national standard, what happens to regional languages like Cantonese? Use the section.', '1つの言語が国の標準になると、広東語のような地方の言語はどうなるか。節を使う。'),
        qp('an', 14, CTQ, 15)),
      px: [['What was Guangzhou once called in English?', 'Canton.', 'It has traded with the world for more than a thousand years.'],
        ['What is the Canton Fair?', 'One of China’s biggest trade fairs, held in Guangzhou since 1957.', 'A sign of the city’s trading role.'],
        ['How many main tones does Cantonese have?', 'Six.', 'It keeps sounds Mandarin lost.'],
        ['What is dim sum?', 'Small dishes like shrimp dumplings and barbecued pork buns, eaten with tea.', 'Part of yum cha.'],
        ['What do Cantonese cooks prize?', 'Fresh ingredients and light flavors.', 'Locals joke they eat everything with four legs except the table.'],
        ['Why did early Chinatowns in America speak Cantonese?', 'Many of the first Chinese migrants in the 1800s came from this region.', 'So "dim sum" and "wok" entered English.']],
      pxj: [['広州は昔、英語で何とよばれたか。', 'カントン（Canton）。', '千年以上、世界と交易してきた。'],
        ['広州交易会とは何か。', '1957年から広州で開かれる、中国最大級の見本市。', '都市の交易の役割のしるし。'],
        ['広東語のおもな声調はいくつか。', '6つ。', '普通話が失った音を残している。'],
        ['点心とは何か。', 'エビギョーザやチャーシューまんのような、お茶といっしょに食べる小皿の料理。', '飲茶の一部。'],
        ['広東の料理人は何を大事にするか。', '新鮮な材料とあっさりした味。', '地元の人は「4本足で食べないのは机だけ」と冗談を言う。'],
        ['アメリカの初期のチャイナタウンで広東語が話されたのはなぜか。', '1800年代の最初の中国からの移民の多くが、この地域から来たから。', 'だから「dim sum」や「wok」が英語に入った。']]
    },
    lcn8: {
      w: ['Children in Taiwan learn pronunciation with zhuyin, sound symbols nicknamed bopomofo, instead of the pinyin alphabet.',
        'Bubble tea was created in Taiwanese tea shops in the 1980s and is now sold worldwide.',
        'Taiwan writes Mandarin with traditional characters, so signs in Taipei use the traditional forms.'],
      wj: ['台湾の子どもは、ピンインのアルファベットでなく、ボポモフォとよばれる音の記号、注音で発音を学ぶ。',
        'タピオカミルクティーは1980年代に台湾の茶店で生まれ、今は世界じゅうで売られている。',
        '台湾は普通話（国語）を繁体字で書くので、台北の看板は繁体字を使う。'],
      q: [['Why is Taiwan’s culture often described as a rich mix?', 'Indigenous peoples lived there for thousands of years, Chinese settlers came later, and many people speak both Mandarin and Taiwanese Hokkien', ['Only one group has ever lived there', 'Everyone speaks only English', 'It has no history before 1949'], 'Many layers of people and languages meet in Taiwan.'],
        ['A teacher in Seoul wants to prepare students for a trip to Taipei. Which plan fits what they will meet there?', 'Teach traditional characters for reading signs, a few Mandarin phrases, and a visit to a night market', ['Teach only simplified characters', 'Teach pinyin as the only way to read signs', 'Skip the night markets because they are closed at night'], 'Traditional characters, Mandarin and night markets are part of daily life in Taipei.']],
      qj: [['台湾の文化がよく豊かなまじりあいとえがかれるのはなぜ？', '先住民族が何千年も住み、あとから中国の移住者が来て、多くの人が普通話と台湾語の両方を話すから', ['ただ1つの集団しか住んだことがないから', 'だれもが英語だけを話すから', '1949年より前の歴史がないから'], '台湾では、たくさんの層の人とことばが出会う。'],
        ['ソウルの先生が、台北への旅行に向けて生徒を準備させたいと考えています。現地で出会うことに合う計画は？', '看板を読むための繁体字、普通話の言い方をいくつか、夜市へ行くことを教える', ['簡体字だけを教える', '看板を読むただ1つの方法としてピンインを教える', '夜は閉まっているので夜市はとばす'], '繁体字・普通話・夜市は、台北のふだんの暮らしの一部。']],
      x: [['Taiwan’s 2019 Act for Implementation of J.Y. Interpretation No. 748 lets two persons of the same sex form "a permanent union of intimate and exclusive nature" and register their marriage. Why was this a first?', 'Taiwan became the first place in Asia to legalize same-sex marriage', ['It was the first law in Taiwan', 'It banned all marriage', 'It applied only to foreigners'], 'A constitutional court ruling in 2017 led to the 2019 law.'],
        ['George Leslie Mackay, a Canadian missionary, arrived at Tamsui in northern Taiwan in 1872, learned Taiwanese, pulled teeth and founded a school. Why did learning the local language matter for his work?', 'Without the language most people spoke every day, he could not build trust or teach', ['Everyone in Tamsui spoke English', 'The school taught only in Latin', 'He never spoke to local people'], 'Language opens the door to a community.']],
      xj: [['台湾の2019年の「司法院釈字第748号解釈施行法」は、同性の2人が「親密で排他的な永続の結びつき」をつくり、結婚を登録することをみとめます。これが「初めて」だったのはなぜ？', '台湾がアジアで初めて同性婚をみとめた場所になったから', ['台湾で最初の法律だったから', 'あらゆる結婚を禁じたから', '外国人だけにあてはまったから'], '2017年の憲法の判断が、2019年の法律につながった。'],
        ['カナダの宣教師ジョージ・レスリー・マッケイは、1872年に台湾北部の淡水に着き、台湾語を学び、歯をぬき、学校を建てました。仕事に地元のことばを学ぶことが大事だったのはなぜ？', '多くの人がふだん話すことばなしには、信頼を築くことも教えることもできなかったから', ['淡水ではだれもが英語を話したから', '学校はラテン語だけで教えたから', '地元の人と決して話さなかったから'], 'ことばは、地域への入口。']],
      f: { tr: 'Make a one-page "Taiwan in ten words" card. Choose ten words or names (for example 注音, 夜市, 珍珠奶茶, 台灣話, TSMC) and write one sentence for each explaining why it matters. Mark which ones show history and which show today.',
        trj: '1ページの「10の語でわかる台湾」カードを作る。10の語や名前を選び（たとえば 注音・夜市・珍珠奶茶・台灣話・TSMC）、それぞれがなぜ大事かを1文で書く。歴史を示すものと今を示すものに印をつける。',
        tm: '1. 原住民 Indigenous peoples: sixteen recognized groups who lived here for thousands of years (history). 2. 台灣話 Taiwanese Hokkien: spoken at home by many alongside Mandarin (both). 3. 繁體字 traditional characters: used for all writing (both). 4. 注音 zhuyin: the sound symbols children learn first (today). 5. 夜市 night market: the center of evening life and street food (today). 6. 珍珠奶茶 bubble tea: invented in the 1980s, now worldwide (today). 7. 1949: the year the Republic of China government moved here (history). 8. 淡水 Tamsui: the port where Mackay arrived in 1872 (history). 9. TSMC: makes most of the world’s most advanced chips (today). 10. 2019: the first place in Asia to legalize same-sex marriage (today).',
        tmj: '1. 原住民：何千年もここに住んだ、みとめられた16の民族（歴史）。2. 台灣話：多くの人が普通話とならんで家で話す（両方）。3. 繁體字：すべての書きことばに使う（両方）。4. 注音：子どもが最初に学ぶ音の記号（今）。5. 夜市：夜の暮らしと屋台の食べ物の中心（今）。6. 珍珠奶茶：1980年代に生まれ、今は世界じゅうに（今）。7. 1949：中華民国の政府がここにうつった年（歴史）。8. 淡水：マッケイが1872年に着いた港（歴史）。9. TSMC：世界の最先端の半導体の大部分を作る（今）。10. 2019：アジアで初めて同性婚をみとめた（今）。',
        refs: ['Act for Implementation of J.Y. Interpretation No. 748 (Republic of China, 2019)', 'Judicial Yuan Interpretation No. 748 (May 24, 2017)', 'George Leslie Mackay, From Far Formosa (1895)', 'Marian Keith, The Black-Bearded Barbarian: The Life of George Leslie Mackay of Formosa (1912)'] },
      ...RD(src('Act for Implementation of J.Y. Interpretation No. 748 (2019), Laws & Regulations Database of the Republic of China (Taiwan), English version', '「司法院釈字第748号解釈施行法」（2019年）、中華民国（台湾）法規データベースの英語版（英語）', 'https://law.moj.gov.tw/ENG/LawClass/LawAll.aspx?pcode=B0000008', 10,
          'Read Articles 1–5. What does the law allow, and what conditions does it set? Why do you think the law is linked to a court interpretation?', '第1〜5条を読む。法律は何をみとめ、どんな条件をつけるか。法律が裁判所の解釈と結びついているのはなぜだと思うか。'),
        src('Marian Keith, The Black-Bearded Barbarian: The Life of George Leslie Mackay of Formosa (1912), Chapters II–III', 'マリアン・キース『黒ひげの野蛮人：台湾のジョージ・レスリー・マッケイの生涯』（1912年）2〜3章（英語）', GB(1759), 54,
          'What did Mackay find when he arrived at Tamsui in 1872, and how did he learn the language? The book was written for Western readers about a missionary: which descriptions of Taiwanese people would you question today?', '1872年に淡水に着いたマッケイは何を見たか。どうやってことばを学んだか。この本は宣教師について西洋の読者に向けて書かれた。今なら疑問に思う台湾の人々のえがき方はどれか。'),
        tb('an', '6.3', 'Language, Community, and Culture', '6-3-language-community-and-culture', 10, 'How can using two languages (like Mandarin and Taiwanese Hokkien) show belonging to two communities?', '2つの言語（普通話と台湾語など）を使うことが、2つの共同体への所属をどう示しうるか。'),
        qp('wh2', 9, RV, 15)),
      px: [['About how many people live in Taiwan?', 'About 23 million.', 'Governed separately from the mainland since 1949.'],
        ['How many Indigenous groups are officially recognized in Taiwan?', 'Sixteen.', 'They lived there for thousands of years.'],
        ['What is zhuyin?', 'Sound symbols, nicknamed bopomofo, that children in Taiwan learn for pronunciation.', 'The mainland uses pinyin.'],
        ['When and where was bubble tea created?', 'In Taiwanese tea shops in the 1980s.', 'Now sold worldwide.'],
        ['What does TSMC make?', 'Most of the world’s most advanced computer chips.', 'Taiwan is a high-tech center.'],
        ['What happened in Taiwan in 2019?', 'It became the first place in Asia to legalize same-sex marriage.', 'The Act for Implementation of J.Y. Interpretation No. 748.']],
      pxj: [['台湾にはおよそ何人が住むか。', '約2300万人。', '1949年から大陸とは別に治められている。'],
        ['台湾で公にみとめられた先住民族はいくつか。', '16。', '何千年もそこに住んだ。'],
        ['注音とは何か。', 'ボポモフォとよばれる、台湾の子どもが発音のために学ぶ音の記号。', '大陸はピンインを使う。'],
        ['タピオカミルクティーはいつ、どこで生まれたか。', '1980年代、台湾の茶店で。', '今は世界じゅうで売られる。'],
        ['TSMC は何を作るか。', '世界の最先端の半導体の大部分。', '台湾は先端技術の中心。'],
        ['2019年に台湾で何が起きたか。', 'アジアで初めて同性婚をみとめた。', '司法院釈字第748号解釈施行法。']]
    },
    lcn9: {
      w: ['A super-app is one app that combines chat, payments, taxis, food delivery, bills, appointments and small programs.',
        'China’s high-speed rail network of more than 40,000 kilometers makes the Beijing–Shanghai trip take about four and a half hours.',
        'Because many places expect payment by scanning QR codes with apps, a visitor with only cash may have trouble paying.'],
      wj: ['スーパーアプリとは、チャット・支払い・タクシー・出前・料金の支払い・予約・小さなプログラムを1つにまとめたアプリ。',
        '4万キロをこえる中国の高速鉄道網で、北京から上海まで約4時間半になる。',
        '多くの店がアプリで QR コードを読む支払いを前提にしているので、現金しかない旅行者は払うのに困ることがある。'],
      q: [['Why can putting so many services into one app raise privacy worries?', 'One company can collect data about a person’s messages, spending, travel and health in one place', ['Apps cannot store any data', 'Privacy only matters for cash', 'Super-apps are illegal everywhere'], 'Convenience and concentration of data come together.'],
        ['Your 75-year-old neighbor in Shanghai has no smartphone and needs to see a doctor. Many clinics take appointments only through apps. What is the fairest solution a city could offer?', 'Keep phone and in-person booking and cash payment, and offer staff to help people without apps', ['Tell her to buy a smartphone at once', 'Let only app users see doctors', 'Ban all apps in clinics'], 'Digital convenience should not shut out people without devices.']],
      qj: [['たくさんのサービスを1つのアプリにまとめると、プライバシーの心配がふえうるのはなぜ？', '1つの会社が、人のメッセージ・買い物・移動・健康のデータを1か所に集められるから', ['アプリはデータを保存できないから', 'プライバシーは現金にだけ大事だから', 'スーパーアプリはどこでも違法だから'], '便利さとデータの集中はいっしょに来る。'],
        ['上海に住む75歳の近所の人はスマートフォンをもっておらず、医者にかかる必要があります。多くの診療所はアプリでしか予約を受けつけません。都市がいちばん公平にできる対策は？', '電話と窓口の予約と現金払いを残し、アプリのない人を手伝う係をおく', ['すぐスマートフォンを買うよう言う', 'アプリを使う人だけ医者にかかれるようにする', '診療所でアプリをすべて禁止する'], 'デジタルの便利さが、機器のない人をしめ出してはならない。']],
      x: [['In the 1200s, Marco Polo described the Great Khan’s post stations about every twenty-five miles, with hundreds of horses ready for messengers. What does this have in common with today’s super-apps and high-speed rail?', 'Both are huge networks that let a state or company move information and people quickly across a vast country', ['Both were built by Europeans', 'Both use paper money only', 'Neither connected cities'], 'Fast networks have long held China together.'],
        ['Herbert Giles described Chinese loan societies in which friends each paid in money and took turns borrowing the total, much like the Korean gye. What need do such groups and today’s payment apps both answer?', 'Ordinary people need easy ways to save, borrow and move money without depending on banks or moneylenders', ['People want to avoid all money', 'Banks require everyone to join', 'Money cannot be lent between friends'], 'Financial tools grow from everyday needs.']],
      xj: [['1200年代、マルコ・ポーロは、大ハーンの駅が約25マイルごとにあり、使者のために何百頭もの馬が待っているとえがきました。これは今のスーパーアプリや高速鉄道と何を共有する？', 'どちらも、国や会社が広い国の中で情報と人をすばやく動かすための巨大な網', ['どちらもヨーロッパ人が作った', 'どちらも紙のお金だけを使う', 'どちらも都市をつながなかった'], '速い網は、昔から中国をまとめてきた。'],
        ['ハーバート・ジャイルズは、友だちがそれぞれお金を出し、順番に全額を借りる中国の「会」をえがきました。韓国の계（契）によく似ています。こうした集まりと今の支払いアプリは、どんな必要にこたえる？', 'ふつうの人が、銀行や金貸しにたよらずに、簡単にためて、借りて、お金を動かす方法がいる', ['人はお金をすべてさけたい', '銀行はだれにも加わるよう求める', '友だちのあいだでお金は貸せない'], 'お金の道具は、ふだんの必要から育つ。']],
      f: { tr: 'Plan one ordinary day in a big Chinese city using only a phone. List six things you do from morning to night and the app function you use for each. Then write two risks of living this way and one way to reduce each.',
        trj: 'スマートフォンだけを使う、中国の大都市でのふつうの1日を計画する。朝から夜までにする6つのことと、それぞれに使うアプリの機能をあげる。そのうえで、この暮らし方の危険を2つと、それぞれをへらす方法を1つずつ書く。',
        tm: '1. Breakfast: scan the QR code at a street stall to pay. 2. Commute: open a metro mini-program and scan the gate code. 3. Work: chat with coworkers in the messaging part of the app. 4. Lunch: order food delivery to the office. 5. Afternoon: book a hospital appointment for a parent. 6. Evening: split a dinner bill with friends and send a digital red envelope for a birthday. Risk 1: if the phone is lost or the battery dies, I cannot pay or travel; keep a power bank and a bank card as backup. Risk 2: one company knows almost everything about me; limit permissions, use privacy settings, and keep some activities off the app.',
        tmj: '1. 朝ごはん：屋台で QR コードを読んで払う。2. 通勤：地下鉄のミニプログラムを開いて改札のコードを読む。3. 仕事：アプリのメッセージで同僚と話す。4. 昼ごはん：会社に出前をたのむ。5. 午後：親のために病院の予約をとる。6. 夜：友だちと夕食代をわけ、誕生日にデジタルの紅包を送る。危険1：携帯をなくすか電池が切れると、払うことも移動もできない。モバイルバッテリーと銀行のカードを予備にもつ。危険2：1つの会社がわたしのほとんどすべてを知る。許可をしぼり、プライバシーの設定を使い、いくつかのことはアプリの外でする。',
        refs: ['The Travels of Marco Polo, trans. Henry Yule (1903), Book II, Chapter XXVI', 'Herbert A. Giles, Chinese Sketches (1876), "Postal Service" and "Loan Societies"', 'Tencent, WeChat Pay and Weixin annual reports'] },
      ...RD(src('The Travels of Marco Polo, trans. Henry Yule (1903), Book II, Chapter XXVI, on the Great Khan’s posts and runners (you may skip Yule’s notes)', '『マルコ・ポーロ旅行記』（ユール訳、1903年）第2巻26章、大ハーンの駅と走り使い（ユールの注はとばしてよい、英語）', GB(10636), 11,
          'How did the post system work, and how fast could news travel? Compare it with how news travels in a super-app today.', '駅のしくみはどう動き、知らせはどれだけ速く伝わったか。今のスーパーアプリでの知らせの伝わり方とくらべる。'),
        SK('Postal Service', '郵便', 20,
          'How did people in 1870s China send letters without a government post office for the public? Who ran the service, and how was trust built?', '1870年代の中国の人々は、一般の人のための国の郵便局なしで、どう手紙を送ったか。だれが運び、信頼はどう築かれたか。'),
        SK('Loan Societies', '頼母子の会', 16,
          'How did a loan society work, step by step? Compare it with a Korean gye or a group payment in an app.', '会はどう動いたか、1段ずつ書く。韓国の계やアプリでのグループの支払いとくらべる。'),
        tb('ds', '8.1', 'Ethics in Data Collection', '8-1-ethics-in-data-collection', 35, 'What rules for collecting personal data does the section give? Which would matter most for a super-app?', '節は、個人のデータを集めるどんな決まりをあげるか。スーパーアプリにいちばん大事なのはどれか。'),
        tb('cs', '14.3', 'Governing the Use of Cyber Resources', '14-3-governing-the-use-of-cyber-resources', 16, 'Who should set the rules for apps used by a billion people: companies, governments or users? Use the section.', '10億人が使うアプリの決まりは、会社・政府・使う人のだれが作るべきか。節を使う。'),
        qp('cs', 14, RV, 15)),
      px: [['How do many people in big Chinese cities pay?', 'By scanning QR codes with apps like WeChat Pay or Alipay.', 'Even at small street stalls.'],
        ['How did WeChat grow into a super-app?', 'It began as a messaging app and, with more than a billion users, added payments, taxis, food, bills, appointments and small programs.', 'Many services in one app.'],
        ['What is Singles’ Day?', 'November 11, when online shops hold the biggest shopping event in the world.', 'A date made of ones.'],
        ['How large is China’s high-speed rail network?', 'More than 40,000 kilometers, more than the rest of the world combined.', 'The largest on Earth.'],
        ['Name two costs of this convenience.', 'Questions about privacy, and difficulty for older people and visitors without the apps.', 'Convenience is not equal for all.'],
        ['What have some shops done to help travelers?', 'Accepted foreign cards inside the payment apps.', 'Reducing the gap for visitors.']],
      pxj: [['中国の大都市の多くの人はどう払うか。', 'ウィーチャットペイやアリペイのようなアプリで QR コードを読んで。', '小さな屋台でも。'],
        ['ウィーチャットはどのようにスーパーアプリに育ったか。', 'メッセージのアプリとして始まり、10億人をこえる使い手を得て、支払い・タクシー・出前・料金・予約・小さなプログラムを足した。', '1つのアプリにたくさんのサービス。'],
        ['独身の日とは何か。', '11月11日。ネットの店が世界最大の買い物の催しをする。', '1がならぶ日。'],
        ['中国の高速鉄道網はどれだけ大きいか。', '4万キロ以上で、世界のほかの国の合計より長い。', '地球最大。'],
        ['この便利さの代わりに払うものを2つあげる。', 'プライバシーの問題と、アプリのないお年よりや旅行者の困りごと。', '便利さはみなに同じではない。'],
        ['旅行者を助けるために、一部の店は何をしたか。', '支払いアプリの中で外国のカードを受けつけるようにした。', '旅行者とのへだたりをへらす。']]
    },
    lcn10: {
      w: ['Mala is the mix of chili heat and the numbing tingle of Sichuan pepper.',
        'Talhelm’s team suggested that rice farming, which needs shared water and teamwork, may encourage more relationship-focused thinking.',
        'A common saying lists sweet south, salty north, sour east and spicy west, so "Chinese food" is many cuisines, not one.'],
      wj: ['麻辣とは、唐がらしの辛さと、花椒のしびれるぴりぴりを合わせたもの。',
        'タルヘルムのチームは、水を分けあいチームで働く必要がある米作りが、関係を重んじる考え方をうながすかもしれないと考えた。',
        '「南は甘く、北はしょっぱく、東はすっぱく、西は辛い」という言い方があり、「中国料理」は1つでなくたくさんの料理。'],
      q: [['Why is the rice-and-wheat idea still debated?', 'Many other things also differ between regions, such as history, cities and wealth, so it is hard to prove farming alone shaped thinking', ['Nobody grows rice in China', 'The study was never published', 'Wheat and rice taste the same'], 'Correlation across regions is hard to turn into proof of cause.'],
        ['You are planning a dinner for guests from Chengdu, Shanghai and Beijing. Which menu shows you understand regional flavors?', 'A spicy mala dish, a slightly sweet Shanghai dish, and northern dumplings or noodles', ['Only plain white rice for everyone', 'Only very spicy dishes, since all Chinese food is spicy', 'Only sweet desserts'], 'Different regions, different flavors.']],
      qj: [['「米の地域と麦の地域で考え方がちがう」という中国の研究が、今も議論されているのはなぜ？', '地域のあいだでは歴史・都市・豊かさなどほかの多くのこともちがうので、農業だけが考え方を形づくったと証明するのは難しいから', ['中国ではだれも米を育てないから', '研究は発表されなかったから', '麦と米は同じ味だから'], '地域のあいだの相関を、原因の証明にするのは難しい。'],
        ['成都・上海・北京からの客のために夕食を計画します。地方の味をわかっていると示すメニューは？', '麻辣の辛い料理、少し甘い上海の料理、北のギョーザかめん', ['全員に白いごはんだけ', '中国料理はみな辛いので、とても辛い料理だけ', '甘いデザートだけ'], '地方がちがえば味もちがう。']],
      x: [['A 1917 American cookbook taught "Chinese" dishes like chop suey and egg foo young, which were mostly created for American customers. What does this show?', 'Food changes as it travels with migrants and adapts to new customers, creating new dishes', ['These dishes are the most common food in China', 'Americans never ate Chinese food', 'Recipes never change'], 'Chinese-American food is its own tradition.'],
        ['In a 2018 study, people in rice-growing areas of China were more likely to move a chair out of the way in coffee shops, while people from wheat areas more often moved the chair. Which is the more "individual" behavior, according to the theory?', 'Moving the chair out of your way, which changes the setting to suit yourself', ['Squeezing through without touching the chair', 'Not entering the coffee shop', 'Asking the staff to move it'], 'Adjusting yourself to the setting fits the more relationship-focused style.']],
      xj: [['1917年のアメリカの料理の本は、チャプスイやエッグフーヨンのような「中国料理」を教えました。その多くはアメリカの客のために作られたものでした。これは何を示す？', '料理は移民とともに旅をし、新しい客に合わせて変わり、新しい料理を生む', ['これらは中国でいちばんふつうの料理', 'アメリカ人は中国料理を食べたことがない', 'レシピは決して変わらない'], 'アメリカの中国料理は、それ自体1つの伝統。'],
        ['2018年の研究では、中国の米作りの地域の人は、コーヒー店でいすをどかさずにすり抜けることが多く、麦の地域の人はいすを動かすことが多かった。理論では、より「個人的」なふるまいはどちら？', '自分に合うように場を変える、いすをどかすこと', ['いすにふれずにすり抜けること', 'コーヒー店に入らないこと', '店の人に動かしてもらうこと'], '自分を場に合わせることは、関係を重んじる型に合う。']],
      f: { tr: 'Make a "flavor map" of China with four regions (north, south, east, west or Sichuan). For each, write the typical flavor, one staple food, one famous dish, and one reason (climate, farming or history) for the difference.',
        trj: '中国の「味の地図」を4つの地域（北・南・東・西または四川）で作る。それぞれに、典型的な味、主食1つ、有名な料理1つ、ちがいの理由1つ（気候・農業・歴史）を書く。',
        tm: 'North (Beijing): salty and hearty; staple wheat (noodles, dumplings, steamed buns); famous dish Beijing roast duck; reason: dry, cold climate suits wheat, not rice. South (Guangzhou): light and fresh; staple rice; famous dish dim sum; reason: warm, wet climate for rice and a long history of sea trade bringing ingredients. East (Shanghai): slightly sweet and delicate; staple rice; famous dish xiaolongbao; reason: rich farmland on the Yangtze delta and wealthy trading cities. West (Sichuan): spicy and numbing, mala; staple rice; famous dish mapo tofu; reason: humid weather, where people say spicy food helps, and chili peppers that arrived from the Americas around the 1600s.',
        tmj: '北（北京）：しょっぱくてこってり。主食は麦（めん・ギョーザ・まんじゅう）。有名な料理は北京ダック。理由：かわいて寒い気候は米より麦に合う。南（広州）：あっさりと新鮮。主食は米。有名な料理は点心。理由：あたたかく湿った気候で米が育ち、長い海の交易が材料をもたらした。東（上海）：少し甘く繊細。主食は米。有名な料理は小籠包。理由：長江の三角州のゆたかな畑と、豊かな商業都市。西（四川）：辛くてしびれる麻辣。主食は米。有名な料理は麻婆豆腐。理由：湿気の多い天気で、辛いものがよいと言われ、唐がらしが1600年ごろにアメリカ大陸から伝わった。',
        refs: ['Thomas Talhelm and others, "Large-Scale Psychological Differences Within China Explained by Rice Versus Wheat Agriculture", Science 344 (2014)', 'Thomas Talhelm, Xuemin Zhang and Shigehiro Oishi, "Moving chairs in Starbucks: Observational studies find rice-wheat cultural differences in daily life in China", Science Advances 4 (2018)', 'Vernon Galster, Chinese Cook Book in Plain English (1917)', 'Fuchsia Dunlop, Land of Fish and Rice (2016)'] },
      ...RD(src('Vernon Galster, Chinese Cook Book in Plain English (1917)', 'ヴァーノン・ガルスター『わかりやすい英語の中国料理の本』（1917年、英語）', GB(74369), 22,
          'Which dishes does the book teach, and which ingredients does it expect American cooks to find? Which of these dishes would you actually find in Beijing or Guangzhou today?', '本はどんな料理を教え、アメリカの料理人がどんな材料を手に入れられると考えているか。そのうち、今の北京や広州で実際に見つかる料理はどれか。'),
        tb('an', '14.1', 'Food as a Material Artifact', '14-1-food-as-a-material-artifact', 18, 'How can food be studied like any other object made by a culture? Use one Chinese dish as an example.', '食べ物を、文化が作るほかのものと同じように研究できるのはどうしてか。中国の料理を1つ例に使う。'),
        tb('an', '14.2', 'A Biocultural Approach to Food', '14-2-a-biocultural-approach-to-food', 20, 'How do climate and farming shape what people eat? Connect the section to rice in the south and wheat in the north.', '気候と農業は、人が食べるものをどう形づくるか。節を、南の米と北の麦と結びつける。'),
        tb('psy', '7.1', 'What Is Cognition?', '7-1-what-is-cognition', 14, 'What is cognition? How could culture, such as rice or wheat farming, shape the way people think?', '認知とは何か。米作りや麦作りのような文化が、人の考え方を形づくることはありうるか。'),
        qp('psy', 7, RV, 15)),
      px: [['What does a common saying say about regional flavors?', 'The south likes sweet, the north salty, the east sour and the west spicy.', 'A rough guide, not a rule.'],
        ['What is mala?', 'A mix of chili heat and the numbing tingle of Sichuan pepper.', 'Famous in Sichuan.'],
        ['Where does rice dominate?', 'South of the Yangtze River.', 'Wheat dominates in the north.'],
        ['What did Talhelm’s 2014 study suggest?', 'Rice farming, with shared water and teamwork, may encourage more relationship-focused thinking.', 'Wheat regions tended to be more individual.'],
        ['What was the coffee-shop chair test?', 'People from rice areas were more likely to squeeze through than move chairs out of the way.', 'Behavior in daily life.'],
        ['Is the rice theory settled?', 'No, it is still debated.', 'A striking example of culture growing from farming.']],
      pxj: [['地方の味について、よくある言い方は何と言うか。', '南は甘く、北はしょっぱく、東はすっぱく、西は辛い。', 'おおまかな目安で、決まりではない。'],
        ['麻辣とは何か。', '唐がらしの辛さと花椒のしびれるぴりぴりを合わせたもの。', '四川で有名。'],
        ['米が主なのはどこか。', '長江より南。', '北は麦が主。'],
        ['タルヘルムの2014年の研究は何を示唆したか。', '水を分けあいチームで働く米作りが、関係を重んじる考え方をうながすかもしれない。', '麦の地域はより個人的な傾向。'],
        ['コーヒー店のいすの実験とは何か。', '米の地域の人は、いすをどかすより、すり抜けることが多かった。', 'ふだんの暮らしのふるまい。'],
        ['米の理論は決着したか。', 'いいえ、まだ議論されている。', '農業から文化が育つ、目を引く例。']]
    },
    lcn11: {
      w: ['Hongbao are red envelopes of money given at the New Year, and since 2014 many are also sent digitally through apps.',
        'Chunyun is the huge travel season of about forty days around the Lunar New Year, the biggest annual human migration on Earth.',
        'Because so many people travel at once, train tickets can sell out in minutes, so booking early matters.'],
      wj: ['紅包とは、正月にわたすお金の入った赤い封筒。2014年からはアプリでデジタルでも送られる。',
        '春運とは、旧正月のまわりの約40日の大きな移動の季節で、毎年の人の移動として地球最大。',
        'あまりに多くの人がいっせいに移動するので、列車の切符は数分で売り切れることがあり、早く予約することが大事。'],
      q: [['Why does chunyun happen at all?', 'Many people work far from their hometowns and travel back to gather with family for the reunion dinner', ['The government orders everyone to move', 'Schools close only in the north', 'Trains are free during the holiday'], 'Internal migration for work plus the importance of family reunion.'],
        ['Your friend from Wuhan works in Shenzhen and plans to go home for the New Year. What advice fits this lecture?', 'Book train tickets as early as possible, expect crowds, and consider traveling a few days before the peak', ['Wait until the last day, since trains are empty', 'Do not go, because families do not gather', 'Walk the whole way to avoid crowds'], 'Planning ahead is the key to chunyun.']],
      qj: [['中国の旧正月の大移動「春運」が起きるのはなぜ？', '多くの人がふるさとから遠くで働き、年越しの家族の食事のために帰るから', ['政府が全員に移動を命じるから', '北の学校だけが休みになるから', '休みのあいだ列車が無料だから'], '仕事のための国内の移住と、家族の再会の大切さ。'],
        ['武漢出身の友だちは深圳で働き、正月にふるさとへ帰るつもりです。この講に合うアドバイスは？', 'できるだけ早く列車の切符を予約し、混雑を覚悟し、ピークの数日前に動くことも考える', ['列車はすいているので最後の日まで待つ', '家族は集まらないので帰らない', '混雑をさけるため全部歩いて行く'], '春運では、前もって計画することが大事。']],
      x: [['Researchers used location data from about 200 million smartphones, shown in Baidu’s "migration" map, to trace chunyun. What can such data show that ticket sales cannot?', 'Travel by car and bus and the actual routes between cities, not only train trips', ['The exact feelings of each traveler', 'Nothing beyond what tickets show', 'Only how many people stayed home'], 'New data sources reveal movement at a huge scale, while raising privacy questions.'],
        ['Marco Polo wrote that at the Great Khan’s New Year feast everyone dressed in white because white was thought lucky. Today red is the lucky New Year color. What does this comparison show?', 'New Year customs, including lucky colors, can change over time and differ between peoples who ruled China', ['Colors have no meaning in China', 'Polo must have been wrong about everything', 'New Year was never celebrated before 1900'], 'The Mongol court had its own customs; traditions change.']],
      xj: [['研究者は、百度（バイドゥ）の「移動」地図に示された約2億台のスマートフォンの位置データを使って、春運をたどりました。このようなデータは、切符の売り上げでわからない何を示せる？', '列車だけでなく、車やバスの移動と、都市のあいだの実際の道すじ', ['旅行者一人ひとりの正確な気持ち', '切符でわかること以上は何も', '家にいた人の数だけ'], '新しいデータは大きな規模の移動を見せるが、プライバシーの問題もある。'],
        ['マルコ・ポーロは、大ハーンの正月の宴では、白が縁起がよいと考えられ、だれもが白い服を着たと書きました。今の正月の縁起のよい色は赤です。このくらべは何を示す？', '縁起のよい色をふくむ正月の習わしは、時代とともに変わりうるし、中国を治めた民族によってもちがう', ['中国では色に意味がない', 'ポーロはすべてまちがっていたにちがいない', '1900年より前に正月は祝われなかった'], 'モンゴルの宮廷には自分の習わしがあった。伝統は変わる。']],
      f: { tr: 'Write a short diary entry (about 150 words) as a young worker traveling home from Shenzhen to a village in Hunan for the New Year. Include the ticket, the journey, the reunion dinner, a hongbao and one mixed feeling.',
        trj: '正月に深圳から湖南の村へ帰る若い働き手として、短い日記（約150語、日本語なら300字ほど）を書く。切符・旅・年越しの食事・紅包・まじりあった気持ちを1つ入れる。',
        tm: 'January 26. I set three alarms to buy my train ticket the moment sales opened, and still only got a seat at 6 a.m. The station in Shenzhen was a sea of suitcases and boxes of gifts. Six hours on the high-speed train, then two hours on a crowded bus, and finally my father on his motorbike at the village road. Tonight we ate the reunion dinner: my mother’s fish, because "fish" sounds like "surplus," and dumplings my aunt from the north insisted on. I gave my grandmother a red envelope for the first time, and my little cousins sent me digital hongbao as a joke. Everyone asked about my salary and when I will marry. I was so happy to be home, and so tired of the questions.',
        tmj: '1月26日。発売の瞬間に切符を買おうと目ざましを3つかけたのに、とれたのは朝6時の席だけ。深圳の駅はスーツケースとおみやげの箱の海だった。高速鉄道で6時間、こんだバスで2時間、最後は村の道でバイクの父が待っていた。今夜は年越しの食事。「魚」が「余り」と同じ音なので母の魚料理、それに北から来たおばがゆずらないギョーザ。初めて祖母に紅包をわたし、小さないとこたちは冗談でデジタルの紅包を送ってきた。みんなに給料といつ結婚するかを聞かれた。家に帰れてとてもうれしかったし、質問にはとてもつかれた。',
        refs: ['Xianwen Wang and others, "Tracing The Largest Seasonal Migration on Earth", arXiv:1411.0983 (2014)', 'Herbert A. Giles, Chinese Sketches (1876), "Celebration of the New Year" and "The Feast of Lanterns"', 'The Travels of Marco Polo, trans. Henry Yule (1903), Book II, Chapter XV'] },
      ...RD(src('Xianwen Wang and others, "Tracing The Largest Seasonal Migration on Earth" (2014)', '王賢文ら「地球最大の季節移動をたどる」（2014年、英語）', 'https://arxiv.org/abs/1411.0983', 26,
          'What data did the authors use, and what patterns did they find? Which cities sent the most travelers, and to where?', '著者たちはどんなデータを使い、どんなパターンを見つけたか。いちばん多くの旅行者を出した都市はどこで、どこへ向かったか。'),
        SK('Celebration of the New Year" and "The Feast of Lanterns', '正月の祝い」と「元宵節', 17,
          'Which New Year customs did Giles see in the 1870s? Which ones continue today, and which have changed?', 'ジャイルズは1870年代にどんな正月の習わしを見たか。今も続くもの、変わったものはどれか。'),
        src('The Travels of Marco Polo, trans. Henry Yule (1903), Book II, Chapter XV, on the Great Khan’s New Year festival (you may skip Yule’s notes)', '『マルコ・ポーロ旅行記』（ユール訳、1903年）第2巻15章、大ハーンの正月の祭り（ユールの注はとばしてよい、英語）', GB(10636), 6,
          'How did the court celebrate the New Year, and why was everyone in white? What gifts were given?', '宮廷はどう正月を祝い、なぜみな白い服だったか。どんな贈り物がわたされたか。'),
        tb('an', '13.4', 'Rituals of Transition and Conformity', '13-4-rituals-of-transition-and-conformity', 18, 'Is the New Year reunion a ritual of transition, of conformity, or both? Explain with the section’s terms.', '年越しの再会は、移り変わりの儀礼か、同調の儀礼か、その両方か。節のことばで説明する。'),
        tb('an', '11.1', 'What Is Kinship?', '11-1-what-is-kinship', 8, 'How does the section define kinship? Why does kinship explain why billions of trips happen each year?', '節は親族をどう定義するか。親族が、毎年何十億もの移動が起きる理由を説明するのはなぜか。'),
        qp('an', 13, CTQ, 15)),
      px: [['What is the Lunar New Year called in mainland China?', 'The Spring Festival.', 'The most important holiday across the Chinese-speaking world.'],
        ['What do families eat at the reunion dinner?', 'Often dumplings in the north and fish, whose name sounds like "surplus."', 'For a good year ahead.'],
        ['What are hongbao?', 'Red envelopes of money given at New Year; since 2014 also sent digitally.', 'Often given to children.'],
        ['What is chunyun?', 'The travel season of about forty days around the Lunar New Year, the biggest annual human migration on Earth.', 'Billions of trips.'],
        ['What is the Spring Festival Gala?', 'A New Year TV show watched by hundreds of millions.', 'A shared national moment.'],
        ['Where else is the holiday celebrated?', 'In Taiwan, Hong Kong and Chinatowns around the world, with local food and lion dances.', 'Local styles of one festival.']],
      pxj: [['大陸の中国では旧正月を何とよぶか。', '春節。', '中国語圏でいちばん大事な祝日。'],
        ['家族は年越しの食事で何を食べるか。', '北ではギョーザ、そして「余り」と同じ音の魚が多い。', 'よい1年のために。'],
        ['紅包とは何か。', '正月にわたすお金の入った赤い封筒。2014年からはデジタルでも。', '子どもに配ることが多い。'],
        ['春運とは何か。', '旧正月のまわりの約40日の移動の季節で、毎年の人の移動として地球最大。', '何十億回の移動。'],
        ['春節聯歓晩会とは何か。', '何億人もが見る正月のテレビ番組。', '国じゅうでいっしょにすごすひととき。'],
        ['ほかにどこでこの祝日を祝うか。', '台湾・香港・世界のチャイナタウンで、地元の料理や獅子舞とともに。', '1つの祭りの地元の形。']]
    },
    lcn12: {
      w: ['Involution means everyone works harder and harder, but because all do it, nobody moves ahead, like everyone standing up at a concert to see.',
        'Lying flat meant stepping out of the endless race and living simply instead, as a quiet protest against pressure that never ends.',
        '"996" names the schedule of 9 a.m. to 9 p.m., six days a week, that some tech companies were known for.'],
      wj: ['内巻とは、だれもがますますがんばるのに、みながそうするので、だれも前に進めない状態。コンサートで全員が立ち上がって見るのと同じ。',
        '寝そべりとは、終わりのない競争からおりて、シンプルに生きること。終わらないプレッシャーへの静かな抗議だった。',
        '「996」は、一部のIT企業で知られた、朝9時から夜9時まで週6日の働き方の名前。'],
      q: [['Why can working harder leave everyone in the same place, as the idea of involution says?', 'When everyone adds the same extra effort to compete for the same limited places, the ranking stays the same while everyone pays more', ['Because hard work never has any effect on anything', 'Because only lazy people get the good jobs', 'Because the gaokao was cancelled'], 'Competition for fixed rewards: like everyone standing up at a concert.'],
        ['A company announces that all staff must stay until 9 p.m., six days a week, to "show commitment." Two employees discuss it. Which reply best reflects the debate in this lecture?', 'Long hours may not raise real output and can harm health and family life, so many young people question whether the race is worth it', ['Long hours always double a company’s output', 'This schedule is required by law in China', 'Young people in China never talk about work hours'], 'The 996 debate links work, health and family.']],
      qj: [['内巻の考えのとおり、もっとがんばってもみなが同じ場所にとどまるのはなぜ？', 'かぎられた同じ席を争って、だれもが同じだけ努力を足すと、順位は変わらないまま、みながより多くをはらうから', ['がんばることは何にもまったく効かないから', 'なまけた人だけがよい仕事をとるから', '高考がなくなったから'], '決まったほうびを争う競争：コンサートで全員が立つのと同じ。'],
        ['ある会社が「やる気を見せる」ため、全員に週6日、夜9時まで残るよう求めました。社員2人が話しあいます。この講の議論にいちばん合う返事は？', '長い時間はほんとうの成果を上げるとはかぎらず、健康や家族の暮らしをそこなうこともあるので、多くの若者はこの競争に意味があるのかを問うている', ['長く働けば会社の成果はかならず2倍になる', 'この働き方は中国の法律で決められている', '中国の若者は働く時間の話をまったくしない'], '996の議論は、仕事と健康と家族をつなぐ。']],
      x: [['China’s National Bureau of Statistics reported that in 2022 there were 9.56 million births and 10.41 million deaths. What happened to the population, and why does it matter for young people?', 'It fell by about 0.85 million; fewer young workers will support more older people in the future', ['It doubled, so jobs will be easy to find', 'It stayed exactly the same', 'Births and deaths do not change population'], 'Births below deaths mean a shrinking population and an aging society.'],
        ['In the Zhuangzi, a huge tree survives because it is "useless": its wood is no good for building, so no one cuts it down. Why do some readers connect this old story with "lying flat"?', 'Both question the idea that a life has value only when it is useful for others’ goals, and suggest stepping out of the race can protect you', ['Both tell readers to work 996', 'The Zhuangzi was written about the internet', 'Both say trees are more important than people'], 'An old idea finds a new audience.']],
      xj: [['中国の国家統計局は、2022年の出生が956万人、死亡が1041万人だったと発表しました。人口はどうなり、それが若者にとって大事なのはなぜ？', '約85万人へった。これから、より少ない若い働き手が、より多くの高齢者をささえることになる', ['2倍になったので仕事は見つけやすい', 'まったく同じだった', '出生と死亡は人口を変えない'], '出生が死亡より少なければ、人口はへり、社会は高齢化する。'],
        ['『荘子』では、大きな木が「役に立たない」おかげで生きのびます。材木にならないので、だれも切らないのです。この古い話を「寝そべり」と結びつける読者がいるのはなぜ？', 'どちらも、人の目的に役立つときだけ命に価値があるという考えを問い、競争からおりることが身を守ることもあると示すから', ['どちらも996で働けと教えるから', '『荘子』はインターネットについて書かれたから', 'どちらも木は人より大事だと言うから'], '古い考えが新しい読者を見つける。']],
      f: { tr: 'Write a short letter (6–8 sentences) to a friend who feels trapped in neijuan, whether in school, work or social media. Explain what involution means, give one reason the race feels endless, and suggest one realistic way to step back without giving up on your goals.',
        trj: '学校・仕事・SNSで「内巻」にとらわれていると感じている友だちに、短い手紙（6〜8文）を書く。内巻とは何かを説明し、競争が終わらないと感じる理由を1つあげ、目標をあきらめずに一歩引く、現実的なやり方を1つすすめる。',
        tm: 'Dear Min, you said you study until midnight but your rank never changes. That is what Chinese students call neijuan, involution: when everyone adds more effort to compete for the same few places, the ranking stays the same while everyone pays more in sleep and health. It feels endless because nobody can stop alone; if you rest, you fear others will pass you. Some young people in China answered by "lying flat," refusing the race altogether. I don’t think you have to go that far. Try choosing one goal that matters to you, set a fixed stopping time each night, and judge yourself by what you learned, not by your rank. Sleeping enough is not losing; it is what lets you keep going.',
        tmj: 'ミンへ。夜中まで勉強しても順位が変わらないと言っていたね。それは中国の学生が「内巻」とよぶもの。かぎられた席を争って、だれもが努力を足すと、順位は変わらないまま、みなが睡眠や健康を多くはらうことになる。ひとりではやめられないから、終わりがないように感じる。休めば、ほかの人に追いぬかれるのがこわい。中国の若者の中には「寝そべり」で、競争そのものをことわる人もいた。そこまでしなくてもいいと思う。自分にとって大事な目標を1つ選び、毎晩終わる時間を決め、順位でなく何を学んだかで自分をはかってみて。十分にねることは負けではなく、つづけるための力だよ。',
        refs: ['National Bureau of Statistics of China, Statistical Communiqué on the 2022 National Economic and Social Development (2023)', 'Zhuangzi, trans. Herbert A. Giles, Chuang Tzŭ: Mystic, Moralist, and Social Reformer (1889), Chapters I and IV', 'Xiang Biao and Wu Qi, Self as Method (2022)', 'OpenStax, Psychology 2e, Chapter 14'] },
      ...RD(src('National Bureau of Statistics of China, Statistical Communiqué of the People’s Republic of China on the 2022 National Economic and Social Development (28 February 2023), the opening summary and the population section', '中国国家統計局「2022年国民経済・社会発展統計公報」（2023年2月28日）のはじめのまとめと人口の節（英語）', 'https://www.stats.gov.cn/english/PressRelease/202302/t20230227_1918979.html', 10,
          'Find the total population, births and deaths for 2022. How much did the population change? How many people lived in cities, and what share of the total is that?', '2022年の総人口・出生・死亡を見つける。人口はどれだけ変わったか。都市に住む人は何人で、全体のどれだけの割合か。'),
        src('Zhuangzi, trans. Herbert A. Giles, Chuang Tzŭ: Mystic, Moralist, and Social Reformer (1889), Chapter I "Transcendental Bliss"', '『荘子』（ジャイルズ訳、1889年）1章「逍遥遊」（英語）', GB(59709), 21,
          'Read the closing dialogue about the big tree that "no carpenter will look at." What does Chuang Tzŭ answer Hui Tzŭ? What is "the usefulness of the useless"?', '終わりの、「どの大工も見向きもしない」大きな木の対話を読む。荘子は恵子に何と答えるか。「役に立たないものの役立ち」とは何か。'),
        src('Zhuangzi, trans. Herbert A. Giles (1889), Chapter IV "Man among Men", from the artisan who sees a sacred li tree to the end of the chapter', '『荘子』（ジャイルズ訳）4章「人間世」の、職人が神木の櫟を見るところから章の終わりまで（英語）', GB(59709), 10,
          'Why does the tree say it "aimed at uselessness"? Could this idea be a healthy choice for a person, or only an excuse? Give one argument for each side.', '木はなぜ「役に立たないことをめざした」と言うのか。この考えは人にとって健やかな選び方になりうるか、それともただの言いわけか。両方の側の理由を1つずつあげる。'),
        tb('psy', '14.2', 'Stressors', '14-2-stressors', 19, 'Which stressors in the section fit the gaokao or a 996 job? What is the difference between acute and chronic stress?', '節にあるストレッサーのうち、高考や996の仕事に当てはまるものはどれか。急性と慢性のストレスのちがいは何か。'),
        tb('psy', '14.4', 'Regulation of Stress', '14-4-regulation-of-stress', 31, 'Which ways of coping does the section describe? Which one could a student in neijuan try first, and why?', '節はどんな対処のしかたを説明しているか。内巻の中にいる学生がまずためせるのはどれか。なぜか。'),
        tb('soc', '20.1', 'Demography and Population', '20-1-demography-and-population', 17, 'What are fertility and mortality rates? Using the section’s ideas, explain what happens when births fall below deaths.', '出生率と死亡率とは何か。節の考えを使って、出生が死亡より少なくなると何が起きるかを説明する。'),
        qp('psy', 14, CTQ, 15),
        qp('soc', 20, 'section-quiz', 15)),
      px: [['What is neijuan?', 'Involution: working harder and harder just to stay in the same place, because everyone else does too.', 'Like everyone standing at a concert.'],
        ['What does "996" mean?', 'Working 9 a.m. to 9 p.m., six days a week.', 'Known at some tech companies.'],
        ['What is tangping?', '"Lying flat": refusing endless pressure and living simply; an online post about it went viral in 2021.', 'A quiet protest.'],
        ['When was the one-child policy in force?', 'From 1980 to 2015, for most families.', 'Two children were allowed from 2016 and three from 2021.'],
        ['What happened to China’s population in 2022?', 'It fell for the first time in about sixty years, by about 0.85 million.', '9.56 million births, 10.41 million deaths.'],
        ['Why does a shrinking, aging population matter?', 'Fewer young workers will support more older people.', 'A pressure on young people’s future.']],
      pxj: [['内巻とは何か。', '同じ場所にとどまるためだけに、ますますがんばること。ほかのみなもそうするから。', 'コンサートで全員が立つようなもの。'],
        ['「996」とは何か。', '朝9時から夜9時まで、週6日働くこと。', '一部のIT企業で知られた。'],
        ['寝そべりとは何か。', '終わりのないプレッシャーをことわり、シンプルに生きること。2021年にネットの投稿が広まった。', '静かな抗議。'],
        ['一人っ子政策はいつまで続いたか。', 'ほとんどの家族について1980年から2015年まで。', '2016年から2人、2021年から3人まで。'],
        ['2022年に中国の人口はどうなったか。', '約60年ぶりに初めてへった。約85万人。', '出生956万人、死亡1041万人。'],
        ['人口がへって高齢になることが大事なのはなぜか。', 'より少ない若い働き手が、より多くの高齢者をささえるから。', '若者の未来へのプレッシャー。']]
    },
    lcn13: {
      w: ['Mǎ, said with the dipping tone, means horse; with other tones the same syllable can mean mother, hemp or to scold.',
        'Pinyin, adopted on the mainland in 1958, writes Mandarin sounds in the Latin alphabet with marks that show the tone.',
        'Teachers suggest copying whole phrases, exaggerating the pitch and recording yourself, because tones are learned by ear, and mistakes are part of learning.'],
      wj: ['下がってから上がる声調の mǎ は「馬」。同じ音でも、ほかの声調では「お母さん」「麻」「しかる」になる。',
        'ピンインは1958年に大陸で取り入れられ、標準中国語の音をラテン文字で書き、声調を記号で示す。',
        '先生は、ひとまとまりの言い方をまね、高さを大げさにし、録音することをすすめる。声調は耳で覚えるもので、まちがいも学びの一部だから。'],
      q: [['Why do learners in Taiwan often use zhuyin instead of pinyin?', 'Taiwan kept its own phonetic symbols, created in the 1910s, while pinyin was adopted on the mainland in 1958', ['Zhuyin is the only way to write Cantonese', 'Pinyin is forbidden everywhere outside Beijing', 'Zhuyin has no tone marks'], 'Different histories, different tools for the same sounds.'],
        ['A traveler in Beijing wants to buy a ticket and says mǎi ("buy") with a flat tone. The clerk still understands. What explains this?', 'Context does much of the work, so a small tone mistake in a clear situation is usually understood', ['Tones do not exist in Beijing', 'Mǎi means ticket with every tone', 'Clerks only listen to the first letter'], 'Context helps listeners, and speakers forgive small mistakes.']],
      qj: [['台湾の学習者が、ピンインでなく注音をよく使うのはなぜ？', '台湾は1910年代に作られた自分たちの音の記号を守り、ピンインは1958年に大陸で取り入れられたから', ['注音だけが広東語を書けるから', 'ピンインは北京の外では禁止されているから', '注音には声調の記号がないから'], 'ちがう歴史が、同じ音を書くちがう道具を生んだ。'],
        ['北京の旅行者が切符を買おうとして、mǎi（買う）を平らな声調で言いました。それでも係の人にはわかりました。なぜ？', '場面がことばの多くを助けるので、はっきりした場面での小さな声調のまちがいは、たいてい通じるから', ['北京には声調がないから', 'mǎi はどの声調でも「切符」の意味だから', '係の人は最初の文字しか聞かないから'], '文脈は聞き手を助け、話し手の小さなまちがいは許される。']],
      x: [['In Mandarin, when two third tones come together, as in nǐ hǎo ("hello"), the first one is said as a rising tone: ní hǎo. What does this rule show?', 'Tones can change depending on the tones around them, so learning whole phrases is safer than learning single syllables', ['Nǐ hǎo is always written wrong', 'Third tones are never used', 'Tones only matter in writing'], 'Tone sandhi: phrases, not syllables, are the unit to copy.'],
        ['A 1907 textbook of the Shanghai dialect lists four tone names, 平 even, 上 rising, 去 going and 入 entering, each in a higher and a lower series. What does this suggest about "Chinese tones"?', 'Different Chinese languages have different tone systems; Mandarin’s four tones are one system among several', ['All Chinese speakers use exactly four identical tones', 'Shanghai has no tones at all', 'Tone names were invented in 1958'], 'Shanghainese, Cantonese and Mandarin each count tones differently.']],
      xj: [['標準中国語では、第3声が2つ続くと、nǐ hǎo（こんにちは）のように、前のほうが上がる声調になり、ní hǎo と言います。このきまりは何を示す？', '声調はまわりの声調によって変わることがあるので、1音ずつでなく、ひとまとまりの言い方で覚えるほうが確か', ['nǐ hǎo はいつも書きまちがいである', '第3声はけっして使われない', '声調は書くときだけ大事'], '変調：まねる単位は1音でなく言い方。'],
        ['1907年の上海語の教科書は、平・上・去・入という4つの声調の名前を、高い系列と低い系列に分けてあげています。これは「中国語の声調」について何を示す？', '中国語の言語ごとに声調の仕組みがちがい、標準中国語の4声はいくつかある仕組みの1つ', ['中国語を話す人はみな、まったく同じ4つの声調を使う', '上海語には声調がない', '声調の名前は1958年に作られた'], '上海語・広東語・標準中国語は、声調の数え方がそれぞれちがう。']],
      f: { tr: 'Choose five Mandarin words you want to say well (for example nǐ hǎo, xièxie, mǎi, māma, zàijiàn). Look up the tones, practice each one with an exaggerated pitch, and record yourself. Then write three to five sentences: which tone was hardest, what you noticed when you listened back, and how context might help a listener.',
        trj: 'うまく言いたい標準中国語のことばを5つ選ぶ（たとえば nǐ hǎo・xièxie・mǎi・māma・zàijiàn）。声調を調べ、高さを大げさにして練習し、録音する。そのうえで3〜5文で書く：どの声調がいちばんむずかしかったか、聞き返して何に気づいたか、文脈が聞き手をどう助けそうか。',
        tm: 'I practiced nǐ hǎo, xièxie, mǎi, māma and zàijiàn. The third tone was hardest: when I said nǐ hǎo slowly, both syllables dipped, but recordings of native speakers say ní hǎo, because two third tones in a row change the first into a rising tone. Listening back, my fourth tones were too weak; when I exaggerated the fall in zàijiàn, it sounded much more natural. I also noticed that māma was easy because the first tone is just high and flat. In a shop, even if my mǎi is not perfect, the listener expects "buy," so context will help, but practicing whole phrases makes me clearer.',
        tmj: 'nǐ hǎo・xièxie・mǎi・māma・zàijiàn を練習した。いちばんむずかしかったのは第3声。nǐ hǎo をゆっくり言うと2つとも下がってから上がったが、ネイティブの録音は ní hǎo と言っている。第3声が2つ続くと、前が上がる声調に変わるからだ。聞き返すと、わたしの第4声は弱すぎた。zàijiàn で下がりを大げさにすると、ずっと自然に聞こえた。māma は第1声で高く平らなだけなので楽だった。店では、わたしの mǎi が完ぺきでなくても、聞き手は「買う」と予想しているので文脈が助けてくれる。それでも、ひとまとまりで練習すると、もっとはっきり言える。',
        refs: ['Francis L. Hawks Pott, Lessons in the Shanghai Dialect (1907), "Tones"', 'Joseph Edkins, A Grammar of Colloquial Chinese, as Exhibited in the Shanghai Dialect (2nd ed., 1868), Part I', 'Yuen Ren Chao, Mandarin Primer (1948)', 'OpenStax, Introduction to Anthropology, Chapter 6'] },
      ...RD(src('Francis L. Hawks Pott, Lessons in the Shanghai Dialect (1907), from "Tones" through "Sounds of the Tones" and the "Exercise in Tones"', 'ポット『上海語の課』（1907年）の「Tones」から「Sounds of the Tones」と「Exercise in Tones」まで（英語）', GB(62130), 10,
          'How many tones does the book give for Shanghainese, and what are the upper and lower series? Why does Pott say tones must be learned from a Chinese teacher, not from the page?', 'この本は上海語の声調をいくつとしているか。高い系列と低い系列とは何か。ポットが、声調はページからでなく中国人の先生から学ぶべきだと言うのはなぜか。'),
        src('Joseph Edkins, A Grammar of Colloquial Chinese, as Exhibited in the Shanghai Dialect (2nd ed., 1868), Part I, paragraphs 7–33: the tones, the table of tones in several dialects, and the upper tones (skim the long lists of example words)', 'エドキンズ『上海語に見る中国語口語文法』（第2版、1868年）第1部7〜33節：声調、いくつかの方言の声調の表、高い声調（例の語の長い一覧はざっと見てよい、英語）', GB(62128), 45,
          'Compare the table of tones for Mandarin and for Shanghai. How does Edkins describe a tone in words? What does he say about comparing Chinese tones with Greek accents?', '表で、標準中国語と上海語の声調をくらべる。エドキンズは声調をことばでどう説明するか。声調をギリシャ語のアクセントや音楽とくらべることに、何と言っているか。'),
        tb('an', '6.1', 'The Emergence and Development of Language', '6-1-the-emergence-and-development-of-language', 24, 'What makes human language different from other animal communication? Where do tones fit among the sound features the section describes?', '人のことばが、ほかの動物のコミュニケーションとちがうのは何か。節が説明する音の特徴の中で、声調はどこに入るか。'),
        tb('an', '6.2', 'Language and the Mind', '6-2-language-and-the-mind', 24, 'Does the language we speak shape how we think? How might growing up with a tonal language affect how a person hears pitch?', '話すことばは、考え方を形づくるか。声調のある言語で育つことは、音の高さの聞き方にどう影響しうるか。'),
        qp('an', 6, CTQ, 15)),
      px: [['What does a tone change in Mandarin?', 'The meaning of a word: the pitch of your voice makes mā, má, mǎ and mà different words.', 'Pitch is part of the word.'],
        ['Name the four main tones.', 'High flat, rising, dipping then rising, and sharply falling (plus a light neutral tone).', 'mā, má, mǎ, mà.'],
        ['What is pinyin?', 'An alphabet system for Mandarin sounds with tone marks, adopted on the mainland in 1958.', 'Used by learners and for typing.'],
        ['What does Taiwan use instead?', 'Zhuyin symbols, created in the 1910s.', 'Same job, different tool.'],
        ['How many main tones does Cantonese have?', 'Six.', 'One reason it sounds so different from Mandarin.'],
        ['Give three tips for learning tones.', 'Copy whole phrases, exaggerate the pitch, and record yourself.', 'Context helps, and mistakes are forgiven.']],
      pxj: [['標準中国語で、声調は何を変えるか。', 'ことばの意味。声の高さで mā・má・mǎ・mà はちがうことばになる。', '高さはことばの一部。'],
        ['4つのおもな声調をあげる。', '高く平ら、上がる、下がってから上がる、するどく下がる（それに軽い声）。', 'mā・má・mǎ・mà。'],
        ['ピンインとは何か。', '声調の記号つきで標準中国語の音を書くアルファベットの仕組み。1958年に大陸で取り入れられた。', '学ぶ人や入力に使う。'],
        ['台湾はかわりに何を使うか。', '1910年代に作られた注音の記号。', '同じ役目のちがう道具。'],
        ['広東語のおもな声調はいくつか。', '6つ。', '標準中国語とまったくちがって聞こえる理由の1つ。'],
        ['声調を学ぶコツを3つあげる。', 'ひとまとまりの言い方をまねる、高さを大げさにする、録音する。', '文脈が助け、まちがいは許される。']]
    },
    lcn14: {
      w: ['Bā, eight, sounds like fā, "to become rich," so eight became a lucky number.',
        '520, wǔ èr líng, sounds a little like wǒ ài nǐ, "I love you," so May 20 became a day for couples.',
        'Four, sì, sounds like sǐ, "death," so many buildings skip the fourth floor, as also happens in Korea and Japan.'],
      wj: ['bā（8）は「お金持ちになる」の fā に似ているので、8は縁起のよい数になった。',
        '520（wǔ èr líng）は「愛してる」の wǒ ài nǐ に少し似ているので、5月20日は恋人の日になった。',
        '4（sì）は「死」の sǐ に似ているので、多くの建物は4階をとばす。韓国や日本でも同じ。'],
      q: [['Why do number meanings in Chinese depend so much on sound?', 'Mandarin has many words that sound alike, so a number easily calls to mind another word with a similar sound', ['Because numbers are written with pictures of animals', 'Because the emperor chose the meaning of each number', 'Because Chinese has no words for numbers'], 'Many homophones make sound puns easy.'],
        ['Your Korean friend wants to give a clock to a Chinese colleague who is retiring. What would you advise?', 'Choose another gift, because "giving a clock," sòng zhōng, sounds like attending someone’s death, sòng zhōng', ['A clock is the luckiest gift, so go ahead', 'Give four clocks to be extra polite', 'Clocks are fine as long as they are green'], 'A sound pun turns a gift into a bad omen.']],
      qj: [['中国語で、数の意味がそれほど音に左右されるのはなぜ？', '標準中国語には音の似たことばが多いので、数がにた音のほかのことばを思いおこさせやすいから', ['数が動物の絵で書かれるから', '皇帝がそれぞれの数の意味を決めたから', '中国語には数のことばがないから'], '同音語が多いので、音のしゃれが生まれやすい。'],
        ['韓国人の友だちが、退職する中国人の同僚に時計をおくりたいと言います。どうアドバイスする？', 'ほかの贈り物にする。「時計をおくる」送钟 sòng zhōng は、人の死をみとる送终 sòng zhōng と同じ音だから', ['時計はいちばん縁起のよい贈り物なので、そのまま', 'ていねいに4つおくる', '緑色なら時計でもよい'], '音のしゃれで、贈り物が悪いしるしになる。']],
      x: [['Online, Chinese users type 666 to praise someone’s skill. Liù, six, sounds like liù, "to flow smoothly." What does this show?', 'Number puns keep being invented, so number culture is alive and changing, not only old tradition', ['Six is an unlucky number', '666 is a rude word in Chinese', 'Number meanings never change'], 'Internet slang creates new number meanings.'],
        ['A couple in Taipei register their marriage on January 4, 2014, written 2014-1-4, because "1314" sounds like yīshēng yīshì, "for a whole lifetime." What does this example show?', 'The same sound play is shared across the Chinese-speaking world, so a date can be chosen for its sound', ['Only mainland China uses number puns', 'Weddings are not allowed on other days', '1314 means "four deaths"'], 'Number culture crosses borders with the language.'],
        ['Herbert Giles, a 19th-century British official, wrote about feng-shui and fortune-telling with some scorn. How should a student today read his chapters?', 'As a useful record of customs he saw, while noticing the outsider’s judgments and checking them against other sources', ['As the final truth about Chinese culture', 'As useless, because old books have nothing to teach', 'As a book written by Chinese believers'], 'Read old sources for what they show, and also for who is looking.']],
      xj: [['ネットで中国のユーザーは、人のうまさをほめるのに 666 と打ちます。6（liù）は「なめらかに流れる」の流（liú）に似ています。これは何を示す？', '数のしゃれは今も作られ続けていて、数の文化は古い伝統だけでなく、生きて変わっている', ['6は縁起の悪い数', '666は中国語で失礼なことば', '数の意味はけっして変わらない'], 'ネットのことばが新しい数の意味を生む。'],
        ['台北の2人は、2014年1月4日に結婚届を出しました。2014-1-4 の「1314」が「一生一世（yīshēng yīshì）」に聞こえるからです。この例は何を示す？', '同じ音あそびが中国語圏全体で共有され、日付も音で選ばれることがある', ['数のしゃれを使うのは大陸の中国だけ', 'ほかの日の結婚は許されない', '1314は「4つの死」の意味'], '数の文化は、ことばとともに国境をこえる。'],
        ['19世紀のイギリスの役人ハーバート・ジャイルズは、風水や占いを少し見下して書きました。今の学生は彼の章をどう読むべき？', '彼が見た習わしの役に立つ記録として読みつつ、外から見る人の判断に気づき、ほかの資料とくらべて確かめる', ['中国文化についての最後の真実として', '古い本から学ぶことはないので、役に立たないものとして', '中国の信じる人が書いた本として'], '古い資料は、何を示すかと、だれが見ているかの両方を読む。']],
      f: { tr: 'Design a "lucky" plan for a real situation: a shop opening date and phone number, a wedding date, or a gift for a Chinese friend. Use at least three number or sound meanings from this lecture, and say which choice you would avoid and why. Write five to seven sentences.',
        trj: 'ほんとうの場面の「縁起のよい」計画を立てる：店の開店日と電話番号、結婚式の日、中国の友だちへの贈り物など。この講の数や音の意味を3つ以上使い、さけたい選び方とその理由も書く。5〜7文で。',
        tm: 'I would open a small café in Shanghai on August 8 at 8:08 a.m., because eight, bā, sounds like fā, "to become rich," and an opening full of eights signals success. For the phone number I would try to get one ending in 888 or 168, which can be read as "a road to riches," even if it costs a little more. I would avoid the fourth floor and any number ending in 4, since sì sounds like sǐ, "death." For the opening gift for regular customers, I would not give clocks or cut pears, because "giving a clock" sounds like attending a death and sharing a pear, lí, sounds like separating. Finally, on May 20 I would run a "520" couples’ menu, since 520 sounds like "I love you." These choices are about respect and good wishes, not about whether numbers really bring luck.',
        tmj: '上海に小さなカフェを開くなら、8月8日の朝8時8分にする。8（bā）は「お金持ちになる」の fā に似ていて、8だらけの開店は成功のしるしになるから。電話番号は、少し高くても、888や「168（一路発＝ずっと栄える）」で終わるものをねらう。4階や4で終わる番号はさける。sì は「死」の sǐ に似ているから。常連さんへの開店の贈り物に、時計や切った梨はえらばない。「時計をおくる」は死をみとることに、梨（lí）を分けるのは別れ（離）に聞こえるから。5月20日には「520」の恋人メニューを出す。520は「愛してる」に聞こえるから。どれも、数がほんとうに運をもたらすかどうかではなく、相手への敬意とよい願いの問題だ。',
        refs: ['Herbert A. Giles, Chinese Sketches (1876), "Fortune-telling," "Superstition," "Feng-shui"', 'Herbert A. Giles, The Civilization of China (1911), Chapter III', 'Lao Tzu, The Tao Teh King, trans. James Legge (1891), Chapters 1 and 42', 'OpenStax, Introduction to Anthropology, Chapters 6 and 13'] },
      ...RD(SK('Fortune-telling', '占い', 8,
          'What kinds of fortune-tellers did Giles describe, and who visited them? Where do you notice that he is judging from outside?', 'ジャイルズはどんな占い師をえがき、だれがそこへ行ったか。外から判断していると感じるのはどこか。'),
        SK('Superstition', '迷信', 8,
          'Which beliefs does Giles list? Which ones still have a modern form, such as skipping a floor number or choosing a lucky date?', 'ジャイルズはどんな信じごとをあげているか。階の数をとばす、縁起のよい日を選ぶなど、今の形で残っているものはどれか。'),
        SK('Feng-shui', '風水', 9,
          'How does Giles explain feng-shui? Why did it matter when foreigners wanted to build railways or telegraph lines?', 'ジャイルズは風水をどう説明するか。外国人が鉄道や電信線を作ろうとしたとき、それが問題になったのはなぜか。'),
        CV('Chapter III "Religion and Superstition"', '3章「宗教と迷信」', 41,
          'Giles opens by saying the Chinese are "emphatically not a religious people." What evidence does he give, and what might he be missing?', 'ジャイルズは、中国人は「まったく宗教的な人々ではない」と書きはじめる。どんな証拠をあげ、何を見落としているかもしれないか。'),
        src('Lao Tzu, The Tao Teh King, trans. James Legge (1891), Chapters 1 and 42', '老子『道徳経』（レッグ訳、1891年）1章と42章（英語）', GB(216), 5,
          'Chapter 42 says "The Tao produced One; One produced Two; Two produced Three." How do numbers carry meaning here, not just quantity?', '42章は「道は一を生じ、一は二を生じ、二は三を生ず」と言う。ここで数は、量だけでなくどんな意味を運んでいるか。'),
        tb('an', '6.4', 'Performativity and Ritual', '6-4-performativity-and-ritual', 13, 'How can words do things, not only describe them? Is choosing a lucky date or avoiding a word a kind of performative act?', 'ことばは、説明するだけでなく、どう物事を行うのか。縁起のよい日を選ぶことや、あることばをさけることは、行為としてのことばの一種か。'),
        tb('an', '13.5', 'Other Forms of Religious Practice', '13-5-other-forms-of-religious-practice', 14, 'How does the section describe magic and divination? Where would number luck and feng-shui fit?', '節は呪術や占いをどう説明するか。数の縁起や風水はどこに入るか。'),
        tb('an', '13.2', 'Symbolic and Sacred Space', '13-2-symbolic-and-sacred-space', 10, 'How do people make space meaningful? Use the section to explain why a building might skip a "4" floor.', '人はどうやって空間に意味をもたせるか。節を使って、建物が「4」の階をとばす理由を説明する。')),
      px: [['Why is 8 lucky?', 'Bā sounds like fā, "to become rich."', 'The Beijing Olympics opened on 8/8/08 at 8:08 p.m.'],
        ['Why is 4 avoided?', 'Sì sounds like sǐ, "death."', 'Many buildings skip the fourth floor.'],
        ['What does 520 mean online?', 'It sounds a little like wǒ ài nǐ, "I love you."', 'May 20 is popular with couples.'],
        ['Why should you not give a clock as a gift?', '"Giving a clock," sòng zhōng, sounds like attending a death.', 'A sound pun.'],
        ['How is 学 read in Mandarin, Korean and Japanese?', 'Xué, hak and gaku.', 'One character, many sounds.'],
        ['Where else is the number 4 avoided?', 'In Korea and Japan too.', 'A shared East Asian custom.']],
      pxj: [['8が縁起がよいのはなぜか。', 'bā が「お金持ちになる」の fā に似ているから。', '北京五輪は08年8月8日の夜8時8分に始まった。'],
        ['4がさけられるのはなぜか。', 'sì が「死」の sǐ に似ているから。', '多くの建物が4階をとばす。'],
        ['ネットで520は何を意味するか。', '「愛してる」の wǒ ài nǐ に少し似ている。', '5月20日は恋人に人気。'],
        ['時計を贈り物にしないほうがよいのはなぜか。', '「時計をおくる」送钟 sòng zhōng が、死をみとる送终と同じ音だから。', '音のしゃれ。'],
        ['「学」は標準中国語・韓国語・日本語でどう読むか。', 'xué・hak・gaku。', '1つの字に多くの音。'],
        ['ほかにどこで4がさけられるか。', '韓国や日本でも。', '東アジアに共通の習わし。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDQ(ID, ED, pick('q'), pick('qj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 人物・年代を思い出すだけの問いを、中身を問う問いに（2026-12-17 ひびき「人物とか年代はそんな大事ではないことがある。内容が」）。
// 答えが人名・年のものは中身の問いに書きかえ、問いの文に年がついているだけのものは年を消す（年そのものが要点・計算の問いはそのまま）。前の版の学生には前の問い
TW_EDR('chn101', '2027-03', {
  "lcn4": {
    1: ["What did \"reform and opening\" start?","Market changes and special economic zones for foreign companies",["A new emperor","The end of all trade","A ban on farming"],"From 1978, \"reform and opening\" let farmers sell extra crops and invited foreign companies into special economic zones."]
  }
}, {
  "lcn4": {
    1: ["中国の「改革開放」で、何が始まった？","市場の改革と、外国の会社のための経済特区",["新しい皇帝","すべての交易の終わり","農業の禁止"],"1978年からの「改革開放」で、農家は余った作物を売れるようになり、外国の会社が経済特区に招かれた。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('chn101', '2027-03', {
  "lcn1": { q: {
    0: "The prices of rice, salt and silk in every market, so that no merchant could ever cheat a buyer again",
    2: "Beijing uses a Latin alphabet for most words, and keeps characters only for names and old signs.",
    3: "To turn Chinese into a full alphabet, so that characters would slowly disappear from books and schools within one generation",
    4: "They use only hand signs and pictures drawn in the air, since neither of them can read the other's written characters at all"
  }, x: {
    0: "Writing was forbidden for ordinary people, so any paper with characters had to be destroyed at once",
    1: "Only China uses this character, and Korea and Japan simply borrowed the sound without its meaning",
    2: "Shenzhen uses a Latin alphabet for most public signs, while Hong Kong writes everything in characters only"
  } },
  "lcn2": { q: {
    1: "A large tea market where merchants from all over China met to trade",
    3: "Because it had no written part at all, so anyone who could speak well in front of the judges was able to pass",
    4: "The exam is optional and easy, so the family is only planning a big party to celebrate a result they already know"
  }, x: {
    0: "It was much too short to grade fairly, so examiners could not tell good students from weak ones",
    1: "Korea never valued learning, and only copied the name of the exam without using it to pick officials"
  } },
  "lcn3": { q: {
    2: "Paper was first invented in Europe and later carried east to China by traders on the Silk Road.",
    3: "The ships were too heavy to float in deep water, so they kept sinking near the coast on each trip",
    4: "Remove all mention of Gutenberg from the label, because printing in Europe had nothing to do with the later spread of books"
  }, x: {
    1: "Nobody in China used it at all, since the bark money was only a gift that the Khan showed to foreign visitors"
  } },
  "lcn4": { q: {
    1: "A new emperor who took the throne and ruled from the old palace in Beijing",
    3: "They banned all factories and foreign money, so the towns grew only by building new parks and homes for families",
    4: "China invented paper, so it has always been rich, and growth after 1978 was the same as in any other period of history"
  }, x: {
    1: "Nothing changed in China after 1921, so an old visitor's report is exactly the same as a modern travel guide to China today"
  } },
  "lcn5": { q: {
    0: "A new subway line that runs under the old city center",
    3: "It was chosen by a lottery among many cities, and Beijing simply happened to win the draw that year",
    4: "The driver is speaking English with a strong accent, because many drivers in Beijing learned it for tourists"
  }, x: {
    0: "Taipei, the island capital built by Dutch traders long before the Yuan dynasty",
    1: "New towers are always bad, so every old building must be kept exactly as it is, even if no one can live there anymore"
  } },
  "lcn6": { q: {
    1: "A dialect of English that sailors and traders in the port spoke long ago",
    2: "All Chinese food is spicy, so Shanghai dishes taste just like Sichuan ones.",
    3: "They were built in 2010 as copies for tourists, and no foreign country ever had any area or bank in Shanghai before that",
    4: "Mandarin is banned at home by law, so families must use Shanghainese inside the house and Mandarin only at work"
  }, x: {
    0: "Nothing changed after 1842, so the phrase is only a modern slogan with no real events behind it at all",
    1: "Shanghainese had no tones at all, so the teacher had to invent new tones to make it easier to learn and teach"
  } },
  "lcn7": { q: {
    1: "Only in Taiwan and a few small islands",
    3: "Because Mandarin has no words for food at all, so English speakers had to borrow every food word from Cantonese",
    4: "Skip breakfast to save time, and go straight to the office to start work early"
  }, x: {
    0: "China wanted to buy more opium, so it asked Britain to lower the price and send ships faster",
    1: "It made Canton the new capital of all China, so the emperor moved his whole court and his palace there from Beijing"
  } },
  "lcn8": { q: {
    0: "Hangul, the Korean letters",
    3: "Everyone there speaks only English at home and at school, so many different cultures from abroad meet very easily in daily life, without any language barrier",
    4: "Teach only simplified characters and pinyin, because these are exactly what signs in Taipei use everywhere"
  }, x: {
    0: "It banned all marriage for one year while the law was being written",
    1: "He never spoke to local people, so the language was only useful for reading old books in the library"
  } },
  "lcn9": { q: {
    3: "Apps cannot store any data about users, so privacy worries come only from people who share their own phones",
    4: "Ban all apps in clinics, so that every patient has to stand in a long line at the door each morning"
  }, x: {
    0: "Neither connected cities at all, since both were used only inside the palace walls for the ruler and his own family",
    1: "People want to avoid all money and go back to trading rice and cloth, so the groups were for swapping goods only"
  } },
  "lcn10": { q: {
    0: "A kind of sticky rice that is eaten at the New Year in the south",
    2: "They are right, since every region in China uses lots of chili.",
    3: "Because nobody grows rice in China anymore, so researchers can no longer visit any rice farms to collect new data from farmers or their families"
  }, x: {
    0: "Recipes never change, so these dishes are exactly what people ate in China hundreds of years ago"
  } },
  "lcn11": { q: {
    1: "A big school exam that all children take in winter",
    3: "Because schools close only in the north, so families from the north travel south to visit the warm cities on holiday",
    4: "Walk the whole way home to avoid the crowds on trains, and leave only on the morning of New Year's Day itself"
  }, x: {
    0: "Nothing beyond what tickets show, since phones only record trips taken by train and plane",
    1: "Colors have no meaning in China at all, so people simply wear whatever clothes they like at New Year, as on any other day"
  } },
  "lcn12": { q: {
    0: "A long, quiet vacation that workers take after a busy year",
    1: "Working 996 to get rich as fast as possible",
    3: "Because the gaokao was cancelled, so students have no exam left to study for and simply wait in the same place for a job to come to them",
    4: "This schedule is required by law in China, so the company has no choice at all, and any workers who leave early will be fined by the state"
  }, x: {
    0: "It stayed exactly the same, because births and deaths were equal, so nothing will change for young people",
    1: "Both tell readers to work 996, since the tree survives only because it works much harder than all the other trees growing around it in the forest"
  } },
  "lcn13": { q: {
    1: "A Cantonese tone that is used only in old Hong Kong songs and poems",
    2: "Avoid speaking until your tones are perfect, and only then talk.",
    3: "Because zhuyin has no tone marks at all, which makes it simpler for young children who are just starting to read",
    4: "Tones do not exist in Beijing at all, so any way of saying a word is fine as long as it is said loudly"
  }, x: {
    0: "Third tones are never used in everyday speech, so learners can simply skip them and use only the first, second and fourth tones",
    1: "Shanghai has no tones at all, so the old book was really describing the tones of Mandarin spoken in Beijing"
  } },
  "lcn14": { q: {
    3: "Because Chinese has no words for numbers, so people must use other words that sound a little like each number instead",
    4: "Give four clocks to be extra polite, because four is the luckiest number of all for a retiring person in China"
  }, x: {
    0: "Six is an unlucky number in China, so users type 666 as a kind of joke to tease someone who did badly",
    1: "1314 means \"four deaths,\" so the couple chose that day as a brave joke against all the old superstitions",
    2: "As a book written by Chinese believers in fengshui, so every judgment in it simply shows how Chinese people saw themselves"
  } }
}, {
  "lcn1": { q: {
    0: "米・塩・絹の値段を、国じゅうのすべての市場で同じにした",
    1: "みんなが子どものころから、数字と地名だけを読むように教えられているから。",
    3: "古い繁体字がすでに失われ、もう本の中にも残っていなかったので、新しい字を作るしかなかったから",
    4: "手のしぐさや身ぶりだけを使い、文字はおたがいにまったく読めないので使わない"
  }, x: {
    0: "ふつうの人が字を書くことは禁じられていたので、字のある紙はすぐに消さなければならなかった",
    1: "この字を使うのは中国だけで、韓国と日本は音だけを借りて意味は借りなかった"
  } },
  "lcn2": { q: {
    0: "たった10年ほどの、とても短いあいだだけ",
    1: "皇帝が夏のあいだだけ住んだ、北京の大きな宮殿",
    3: "書く部分がまったくなく、話がうまい人ならだれでも受かることができたから",
    4: "試験は自由参加でとてもやさしいので、家族は結果がわかる前から祝いの会だけを計画している"
  }, x: {
    0: "作文が英語で書かれていたので、ほとんどの受験者は読むことさえできなかった"
  } },
  "lcn3": { q: {
    4: "グーテンベルクのことをすべて説明から消して、ヨーロッパの印刷はまったくなかったことにする"
  }, x: {
    1: "そのお金は本当は金でできていて、ヨーロッパのお金よりずっと重く、値打ちもとても高かったから"
  } },
  "lcn4": { q: {
    1: "古い宮殿で新しい皇帝が、ふたたび国を治める時代",
    2: "昔からだれも住んでいない、ただの古い漁村のあと。",
    3: "工場や外国のお金をすべて禁じたので、町は公園と家族のための家だけを建てて育ったから",
    4: "中国は昔に紙を発明したので、いつの時代もずっと豊かで、1978年のあとも何も変わらなかった"
  }, x: {
    1: "昔の訪問者はいつも地元の人より正確に見ているので、その本を読めば今の中国のことも全部わかるから"
  } },
  "lcn5": { q: {
    3: "いくつもの大きな都市の中からくじで選ばれ、たまたまその年に北京が当たっただけだから",
    4: "運転手は観光客のために習った英語を話していて、その英語に強いなまりがあるだけだから"
  }, x: {
    0: "上海。外国の商人たちが海の近くに建てた港の都",
    1: "古い建物にはいつもまったく価値がないので、すべてこわして新しい高いビルにかえるのが、いちばんよいということ"
  } },
  "lcn6": { q: {
    1: "港の船乗りや商人たちが昔よく話していた、英語の方言の一つ",
    4: "上海語は最近できた新しい言語で、祖父母が若い人より先にそれを学んだということ"
  }, x: {
    0: "1842年のあとは何も変わらなかったので、この言葉は今になって作られた、根拠のない合言葉にすぎないから",
    1: "上海語にはもともと声調がまったくなかったので、教師が学びやすくするために、声調を自分で新しく作った"
  } },
  "lcn7": { q: {
    1: "北京とそのまわりだけ",
    3: "普通話には食べ物を表す語がまったくないので、英語は広東語から借りるしかなかったから"
  }, x: {
    0: "中国はもっとアヘンを買いたいので、イギリスに値段を下げて、船をもっと早く送るようにたのんだ",
    1: "広州を中国の新しい都にしたので、皇帝は北京から宮廷と役所をすべてそこへ移すことになった"
  } },
  "lcn8": { q: {
    0: "韓国で使われている文字のハングル",
    1: "紙と墨と筆の作り方の本",
    3: "だれもが家でも学校でも英語だけを話すので、外国のいろいろな文化がふだんの生活でかんたんにまじりあうから"
  }, x: {
    0: "あらゆる結婚を、法律ができるまでの1年のあいだ禁じたから",
    1: "学校はラテン語だけで教えたので、地元のことばは古い本を読むときにだけ役に立ったから"
  } },
  "lcn9": { q: {
    0: "国の役所の仕事をすべて代わりに行う、政府が新しく作った大きな機関",
    2: "中国では現金は法律で禁止されていて、持っているだけで罰金になる。",
    3: "アプリはデータを保存できないので、心配は自分の電話を人に貸すことからだけ生まれるから"
  }, x: {
    0: "どちらも紙のお金だけを使い、宮殿の中だけで、支配者とその家族のために使われた",
    1: "人はお金をすべてさけたいので、米や布をそのまま交換するためだけに、毎月一度みんなで集まっている"
  } },
  "lcn10": { q: {
    0: "南の地方で正月にだけ食べる、白いもち米の一種",
    1: "麦を食べると背がのびて、米を食べると目がよくなるかもしれない。",
    2: "その通り。中国のどの地域でもとうがらしをたくさん使う料理だけ。",
    3: "麦と米はまったく同じ味なので、どちらを主に食べても考え方にちがいが出るはずがないと、多くの人が昔からかたく思っているから"
  } },
  "lcn11": { q: {
    0: "正月に食べる、白くて大きなまんじゅう",
    1: "冬に子どもたちが受ける学校の試験",
    2: "その時期は国のすべての移動が禁止されるので、家に帰れない。",
    3: "政府が全員に移動を命じるので、だれもが決まった日にふるさとへ帰らなければならないから",
    4: "家族は正月にはもう集まらないので、わざわざふるさとへ帰る必要はまったくないと伝える"
  }, x: {
    0: "正月のあいだ、どこにも行かずに自分の家にずっといた人の数だけ",
    1: "中国では色にまったく意味がないので、人々は正月にも、ほかの日と同じように好きな色の服を自由に着ているということ"
  } },
  "lcn12": { q: {
    0: "いそがしい1年のあとに、会社で働く人がとる長い休み",
    1: "新しい健康の運動で、毎朝みんなで床に寝て体をのばすこと",
    3: "高考がなくなったので、学生にはもう勉強する試験がなく、みな同じ場所でじっと仕事が来るのを待つだけになったから",
    4: "この働き方は中国の法律ではっきり決められているので、会社には選ぶ自由がまったくなく、早く帰った社員は国からきびしい罰金をとられることになる"
  }, x: {
    0: "まったく同じだった。出生と死亡がちょうど同じ数なので、若者にはこれから先も何ひとつ変わらない",
    1: "どちらも996で働けと教えている。その木は森のほかの木よりもずっとよく働いたので、だれにも切られずに生きのびたから"
  } },
  "lcn13": { q: {
    1: "昔の書道で使われていた、漢字を美しく書くための古い書き方の一種で、今は使われない",
    2: "話すのはやめて、書く漢字だけを毎日たくさん学ぶようにする。",
    3: "注音だけが広東語と台湾語の両方の音を正しく書けるので、台湾の人々にとってはどうしてもそれが必要だったから",
    4: "北京のことばにはもともと声調がないので、どんな高さで言っても、大きな声で言えばいつも必ず通じるから"
  }, x: {
    0: "声調は書くときだけ大事で、話すときにはまったく気にしなくてよいので、声の高さはいつも同じままで十分によい"
  } },
  "lcn14": { q: {
    3: "中国語の数は動物の絵で書かれるので、数を見るとその動物の名前の音を思いうかべてしまうから",
    4: "ていねいさをしっかり見せるために、時計を4つまとめておくる。中国では4は、長く働いて退職する人にとっていちばん縁起のよい数だから"
  }, x: {
    0: "6は中国で縁起の悪い数なので、ゲームが下手な人をからかって笑うために、わざと打っている",
    1: "その日以外の結婚は法律で許されないので、カップルはその日を選ぶしかなかった",
    2: "中国の風水を信じる人たちが書いた本として読み、書かれている判断はすべて中国の人自身の考えだとそのまま受けとる"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('chn101', '2027-03', {
  "lcn1": {"now":["People who speak different Chinese dialects can read the same newspaper.","Qin standardized the script, so writing unified people who spoke differently. A shared script still connects speakers of many varieties."],"nowj":["ちがう方言を話す人どうしが、同じ新聞を読める。","秦は文字を統一し、話し方のちがう人を書き言葉でつないだ。共通の文字は今も、多くの方言の話し手をつなぐ。"]},
  "lcn2": {"now":["Millions of students take the gaokao exam each year.","China chose officials through civil exams for about 1,300 years. High-stakes exams still shape education and careers."],"nowj":["毎年何百万人もの学生が、高考を受ける。","中国は約1300年、科挙で官僚を選んだ。大きな試験は今も、教育とキャリアを形づくる。"]},
  "lcn3": {"now":["Navigation apps, paper notebooks and printed books are part of daily life.","Paper, printing and the compass came from China and spread worldwide. Old inventions still sit inside modern tools."],"nowj":["ナビアプリ、紙のノート、印刷された本が毎日の暮らしにある。","紙、印刷、羅針盤は中国から生まれ、世界に広まった。古い発明は今も、現代の道具の中にある。"]},
  "lcn4": {"now":["A small town grows into a tech hub after the government opens it to investment.","Shenzhen grew from a fishing town to a megacity as a special economic zone. Policy choices can still transform places fast."],"nowj":["政府が投資を開放したあと、小さな町が技術の中心地に育つ。","深圳は経済特区として漁村から巨大都市になった。政策の選択は今も、場所をすばやく変えうる。"]},
  "lcn5": {"now":["Old alleys in a capital are preserved while new towers rise around them.","Beijing's hutongs and accent show its long history as a capital. Cities still balance heritage with growth."],"nowj":["首都の古い路地が守られ、そのまわりに新しいビルが建つ。","北京の胡同となまりは、長い都の歴史を示す。都市は今も、遺産と成長のつり合いをとる。"]},
  "lcn6": {"now":["A riverside skyline changes completely within a few decades.","Shanghai's Pudong went from farmland to towers in about thirty years. Fast urban change still reshapes daily life."],"nowj":["川辺の高層ビルのならびが、数十年でまったく変わる。","上海の浦東は、約30年で農地から高層ビル街になった。速い都市の変化は今も、毎日の暮らしを作りかえる。"]},
  "lcn7": {"now":["Friends gather for dim sum on a weekend morning.","Guangzhou's yum cha and Cantonese language reflect a long trading history. Regional food and speech still carry local identity."],"nowj":["友だちが、週末の朝に点心を食べに集まる。","広州の飲茶と広東語は、長い交易の歴史を映す。地域の食べ物と言葉は今も、地元の自分らしさを運ぶ。"]},
  "lcn8": {"now":["Bubble tea shops open in cities around the world.","Taiwan's night markets and drinks spread its food culture abroad. Small foods can still become global trends."],"nowj":["タピオカの店が、世界中の都市にできる。","台湾の夜市と飲み物は、その食文化を海外に広めた。小さな食べ物も今も、世界の流行になりうる。"]},
  "lcn9": {"now":["You pay for coffee, bikes and bills using one app on your phone.","Super-apps in China combine chat, payments and services. One app doing everything still raises questions about convenience and control."],"nowj":["コーヒー、自転車、公共料金を、スマホの1つのアプリで払う。","中国のスーパーアプリは、チャット、支払い、サービスを1つにまとめる。何でもできる1つのアプリは今も、便利さと管理の問いを生む。"]},
  "lcn10": {"now":["A restaurant menu lists noodles from the north and rice dishes from the south.","Climate shaped rice farming in the south and wheat in the north. Regional diets still reflect old farming patterns."],"nowj":["レストランのメニューに、北の麺と南のご飯ものが並ぶ。","気候が、南の稲作と北の麦作を形づくった。地域の食事は今も、昔の農業のパターンを映す。"]},
  "lcn11": {"now":["Train tickets for the Lunar New Year sell out within minutes.","Chunyun is the largest annual human migration. Going home for the new year is still a powerful tradition."],"nowj":["旧正月の列車の切符が数分で売り切れる。","春運は、毎年の世界最大の人の移動だ。新年に帰省することは今も、強い伝統だ。"]},
  "lcn12": {"now":["Young workers talk about burnout and choosing a slower life.","\"Involution\" and \"lying flat\" describe fierce competition and pushing back against it. Young people still question the old path to success."],"nowj":["若い働き手が、燃えつきと、ゆっくりした暮らしを選ぶことを話す。","「内巻」と「寝そべり」は、はげしい競争とそれへの反発を表す。若者は今も、成功への古い道を問いなおす。"]},
  "lcn13": {"now":["A language learner says a word with the wrong tone and means something else.","Mandarin's four tones change a word's meaning. Practicing tones is still key to being understood."],"nowj":["言葉を学ぶ人が、ちがう声調で単語を言い、別の意味になる。","中国語の4つの声調は語の意味を変える。声調の練習は今も、伝わるための鍵だ。"]},
  "lcn14": {"now":["Couples send 520 yuan as a gift on May 20 to say \"I love you.\"","Numbers carry meaning through how they sound. Lucky and unlucky numbers still affect prices and choices."],"nowj":["恋人どうしが、5月20日に「愛してる」の意味で520元を贈る。","数字は、音を通して意味を持つ。縁起のよい数字と悪い数字は今も、値段や選択に影響する。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('chn101', '2027-03', {"lcn10":{"1":["Rice farming needs shared water channels and close teamwork, while wheat can be grown by one family alone. Over generations, what difference in thinking might this create?","Rice regions may lean toward relationships, wheat regions toward independence.",["Wheat makes people taller than rice.","Food has no link to culture.","Rice regions become more individual, because each farmer must manage his own small field and water."],"Talhelm's team suggested that rice farming may encourage relationship-focused thinking; in one test, people from rice areas moved chairs instead of squeezing through."]}}, {"lcn10":{"1":["米づくりは水路を分けあい、みんなで力を合わせる必要があるが、麦は1つの家族だけでも作れる。何世代もたつと、考え方にどんなちがいが生まれるかもしれない？","米の地方は人間関係を、麦の地方は独立を重んじるようになるかもしれない。",["麦を食べると米より背がのびる。","食べ物は文化と関係ない。","米の地方では、それぞれの農家が自分の小さな田と水を管理するので、個人を重んじるようになる。"],"タルヘルムのチームは、米づくりが関係を重んじる考え方をうながすかもしれないと考えた。あるテストでは、米の地方の人はすきまを通らず、いすをどけた。"]}});
