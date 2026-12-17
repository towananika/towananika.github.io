/* LIN 110 言語学入門 2027年3月版（2026-12-12、授業の物差し「全科目を95%に」の3月版の9つめ。BIO 110 と同じ形）。
   1月版・2月版がなかった科目なので、なぜ・問い・初見・書く課題と講の課題・期末30を1つの版で入れる。
   12月版から変えるもの（合格線・本文は同じ）：
   ・どの問いにも「なぜ」（w / wj）。各講に2問足して5問（q / qj。1問は「なぜ」、1問は初めて見る場面で使う問い）
   ・期末だけの初見の問いを各講2つ（lln1・lln14 は3つ）＝30（x / xj）。期末は30問
   ・ためしてみよう（tr）と見本の答え（tm）、講ごとの原典（refs）
   ・学習目標の2〜4つめの言い方を上げる（TW_EDG。2026-12-12 カード「目標の言い方も上げる」。前の版の学生には前の目標）
   ・講の課題：📜 原典（Sapir『言語』・Jespersen『言語：その本質・発達・起源』と『外国語の教え方』・Sweet『音声学入門』・Kuhl ら2003・
     Ćwiek ら2022・Plato『クラテュロス』・Hulbert『韓国の滅亡』・Pinker ら2008・Carroll『鏡の国のアリス』・Cook の航海日誌・
     Max Müller『言語学講義』・Trench『ことばの研究』・Herzl『ユダヤ人国家』）と 📘 教科書（OpenStax の Psychology 2e・Lifespan Development・
     Introduction to Anthropology・Anatomy and Physiology 2e・Introduction to Sociology 3e・World History 1・2・Introduction to Philosophy）。
     書いてから答えを見る練習問題6問（1問10分）。URL は 2026-12-12 に開いて確かめた（PMC の論文は Europe PMC で題と DOI を確かめた）。
     分は語数からの見積もり（教科書は約150語/分、今の文書は約130語/分、古い原典は約120語/分、章末の問いは15分）。
     原典と教科書は英語。19〜20世紀はじめの本は、その時代の見方（かたよりをふくむ）として読む。 */
(() => {
  const ID = 'lin110', ED = '2027-03', PM = 10;
  const BK = {
    psy: ['Psychology 2e', 'psychology-2e'], ls: ['Lifespan Development', 'lifespan-development'], an: ['Introduction to Anthropology', 'introduction-anthropology'],
    ap: ['Anatomy and Physiology 2e', 'anatomy-and-physiology-2e'], soc: ['Introduction to Sociology 3e', 'introduction-sociology-3e'],
    wh1: ['World History Volume 1', 'world-history-volume-1'], wh2: ['World History Volume 2', 'world-history-volume-2'], phil: ['Introduction to Philosophy', 'introduction-philosophy']
  };
  const OS = b => 'https://openstax.org/books/' + BK[b][1] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax『${BK[b][0]}』${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = { 'review-questions': 'Review Questions', 'critical-thinking-questions': 'Critical Thinking Questions', 'section-quiz': 'Section Quiz', 'short-answer': 'Short Answer',
    'check-your-understanding-questions': 'Check Your Understanding Questions', 'application-and-reflection-questions': 'Application and Reflection Questions' };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const qp = (b, ch, kind, m) => [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, RQ[0], 'tb'],
    [`OpenStax『${BK[b][0]}』第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const PMC = n => 'https://pmc.ncbi.nlm.nih.gov/articles/' + n + '/';
  const RV = 'review-questions', CTQ = 'critical-thinking-questions', CY = 'check-your-understanding-questions', AR = 'application-and-reflection-questions';
  const SA = (ch, chj, m, q, qj) => src(`Edward Sapir, Language: An Introduction to the Study of Speech (1921), ${ch}`, `エドワード・サピア『言語』（1921年）${chj}（英語）`, GB(12629), m, q, qj);
  const JE = (ch, chj, m, q, qj) => src(`Otto Jespersen, Language: Its Nature, Development and Origin (1922), ${ch}`, `オットー・イェスペルセン『言語：その本質・発達・起源』（1922年）${chj}（英語）`, GB(53038), m, q, qj);
  const SW = (part, partj, m, q, qj) => src(`Henry Sweet, A Primer of Phonetics (2nd ed., 1892), ${part}`, `ヘンリー・スウィート『音声学入門』（第2版、1892年）${partj}（英語）`, 'https://archive.org/details/primerofphonetic00sweeuoft', m, q, qj);
  const D = {
    lln1: {
      w: ['Linguists describe how people really speak and look for the reasons, instead of judging speech as good or bad.',
        'Pragmatics studies how the same words mean different things in different situations, like "It is cold in here" as a request.',
        'Every human language, spoken or signed, has a full system of sounds, grammar and meaning, so none is more primitive than another.'],
      wj: ['言語学者は、話し方をよい・悪いと判断するのでなく、人がほんとうにどう話すかを記述し、その理由をさがす。',
        '語用論は、同じことばが場面によってちがう意味になるしくみを調べる。「ここは寒いね」がたのみごとになるように。',
        '話しことばでも手話でも、人のことばにはどれも音・文法・意味の完全なしくみがあるので、どれもほかより原始的ではない。'],
      q: [['Why do linguists study how people actually speak rather than how a grammar book says they should?', 'Their goal is to explain the real system in people’s heads, and real speech is the evidence for that system', ['Because grammar books are always wrong', 'Because linguists do not care about rules', 'Because only written language matters'], 'Description, not prescription.'],
        ['A friend says, "My grandmother’s dialect has no grammar; she just talks." How would a linguist answer?', 'Every dialect has a full grammar with its own regular rules, even if it differs from the standard', ['The friend is right: dialects have no rules', 'Only written languages have grammar', 'Grammar exists only in textbooks'], 'All varieties are systematic.']],
      qj: [['言語学者が、文法書が言う話し方でなく、人がじっさいにどう話すかを調べるのはなぜ？', '目的は人の頭の中のほんとうのしくみを説明することで、じっさいの話しことばがその証拠だから', ['文法書はいつもまちがっているから', '言語学者はきまりに関心がないから', '書きことばだけが大事だから'], '規範でなく記述。'],
        ['友だちが「おばあちゃんの方言には文法がない。ただ話しているだけ」と言います。言語学者ならどう答える？', 'どの方言にも、標準とちがっても、規則正しいきまりをもつ完全な文法がある', ['友だちが正しい。方言にきまりはない', '書きことばにしか文法はない', '文法は教科書の中にしかない'], 'どの変種にもしくみがある。']],
      x: [['Edward Sapir wrote that walking is an inherited, biological function, but speech is a learned, cultural function. What evidence supports him?', 'A child raised apart from society would still walk but would not speak the language of a community it never heard', ['All babies are born speaking their parents’ language', 'People cannot learn a second language', 'Walking must be taught in school'], 'Language is learned from a community.'],
        ['A newspaper column says a certain island language is "primitive" because it has no word for "computer." What is wrong with this reasoning?', 'Vocabulary grows with need, and any language can add new words, but its grammar and sound system are already complete', ['Nothing; a missing word proves a language is primitive', 'Island languages never change', 'English has a word for everything'], 'Missing words are not missing structure.'],
        ['Sapir defined language as "a purely human and non-instinctive method of communicating ideas, emotions, and desires by means of a system of voluntarily produced symbols." Which part of the definition do sign languages also fit?', 'All of it: signs are voluntarily produced symbols in a system that communicates ideas, emotions and desires', ['None of it, because signs are not sounds', 'Only "non-instinctive"', 'Only "human"'], 'Sign languages are full languages.']],
      xj: [['エドワード・サピアは、歩くことは生まれつきの生物のはたらきだが、話すことは学ぶ文化のはたらきだと書きました。彼を支える証拠は？', '社会からはなれて育った子どもも歩くが、一度も聞いたことのない共同体のことばは話さない', ['どの赤ちゃんも親のことばを話して生まれる', '人は第二言語を学べない', '歩くことは学校で教えなければならない'], 'ことばは共同体から学ぶ。'],
        ['新聞のコラムが、ある島のことばは「コンピューター」の語がないから「原始的」だと書きました。この考え方のどこがまちがい？', '語いは必要に応じてふえ、どの言語も新しい語を足せるが、文法と音のしくみはもう完全である', ['まちがいはない。語がないことは原始的な証拠', '島のことばはけっして変わらない', '英語にはすべての語がある'], '語がないことは、しくみがないことではない。'],
        ['サピアは言語を「意志で作り出す記号のしくみによって、考え・感情・望みを伝える、人だけの本能によらない方法」と定義しました。手話は定義のどの部分に当てはまる？', 'すべて。手話は、考え・感情・望みを伝えるしくみの中の、意志で作り出す記号である', ['音でないので、どこにも当てはまらない', '「本能によらない」だけ', '「人だけの」だけ'], '手話は完全な言語。']],
      f: { tr: 'Write down one sentence you heard today that broke a "rule" you were taught (for example, a casual phrase, a dialect form or slang). Describe it like a linguist in four to six sentences: what the speaker said, what rule it seems to break, what regular pattern it actually follows, and in which situations people use it.',
        trj: '今日聞いた文で、習った「きまり」をやぶっているものを1つ書きとめる（くだけた言い方、方言の形、若者ことばなど）。言語学者のように4〜6文で記述する：話し手が何と言ったか、どのきまりをやぶるように見えるか、じっさいにはどんな規則的な形にしたがっているか、どんな場面で使われるか。',
        tm: 'On the bus I heard a student say, "Me and him are going to the library." A school grammar would say it should be "He and I are going." But this pattern is very regular in casual English: speakers use me, him and her in joined subjects like "me and him," while they still say "I am going" when the pronoun stands alone. So the speaker is not making random errors; they follow a rule of the casual variety. People use it with friends and in relaxed talk, while in a job interview or an essay they would probably switch to "He and I." A linguist would describe both forms and the situations that call for each, instead of calling one simply wrong.',
        tmj: 'バスで、学生が "Me and him are going to the library." と言うのを聞いた。学校の文法なら "He and I are going." であるべきだと言う。でも、くだけた英語ではこの形はとても規則的だ。話し手は "me and him" のように主語をつなぐと me・him・her を使い、代名詞が1つだけなら "I am going" と言う。だからでたらめなまちがいではなく、くだけた変種のきまりにしたがっている。友だちとの気軽な話で使い、就職の面接や作文ではたぶん "He and I" に切りかえる。言語学者なら、片方をただまちがいとよばず、両方の形と、それぞれに合う場面を記述する。',
        refs: ['Edward Sapir, Language: An Introduction to the Study of Speech (1921), Chapter I', 'Ferdinand de Saussure, Course in General Linguistics (1916)', 'OpenStax, Introduction to Anthropology, Chapter 6', 'OpenStax, Psychology 2e, Chapter 7'] },
      ...RD(SA('Chapter I "Introductory: Language Defined"', '1章「はじめに：言語の定義」', 56,
          'Why does Sapir compare speech with walking? Copy his definition of language and explain each part. What does he say about the "speech organs"?', 'サピアはなぜ話すことを歩くことにくらべるのか。言語の定義を写し、それぞれの部分を説明する。「発話器官」について何と言うか。'),
        tb('an', '6.1', 'The Emergence and Development of Language', '6-1-the-emergence-and-development-of-language', 24, 'List the levels of language the section describes (phonology, morphology, syntax, semantics, pragmatics). Give your own example for each.', '節が説明する言語のレベル（音韻・形態・統語・意味・語用）をあげ、それぞれ自分の例を書く。'),
        tb('psy', '7.2', 'Language', '7-2-language', 15, 'What are phonemes, morphemes, syntax and semantics? How does the section describe language development in children?', '音素・形態素・統語・意味とは何か。節は子どものことばの発達をどう説明するか。'),
        qp('psy', 7, RV, 15), qp('an', 6, CTQ, 15)),
      px: [['Define linguistics.', 'The scientific study of language.', 'Description, not judgment.'],
        ['Name the five layers linguists study.', 'Phonetics, phonology, syntax (grammar), semantics and pragmatics.', 'From sounds to meaning in context.'],
        ['What does phonology study?', 'How a language organizes sounds into a system.', 'Different from phonetics, the sounds themselves.'],
        ['Give an example of pragmatics.', '"It is cold in here" used as a request to close the window.', 'Meaning depends on the situation.'],
        ['Is any language more primitive than another?', 'No. Every language has full sound, grammar and meaning systems.', 'Spoken or signed.'],
        ['What does children’s easy learning of any language suggest?', 'The human brain is ready for language from birth.', 'Any child can learn any language.']],
      pxj: [['言語学を定義する。', 'ことばを科学的に研究すること。', '判断でなく記述。'],
        ['言語学者が調べる5つの層をあげる。', '音声・音韻・統語（文法）・意味・語用。', '音から場面の中の意味まで。'],
        ['音韻論は何を調べるか。', 'ある言語が音をどうしくみとして組み立てるか。', '音そのものを調べる音声学とはちがう。'],
        ['語用論の例をあげる。', '「ここは寒いね」を、窓をしめてというたのみとして使うこと。', '意味は場面による。'],
        ['ほかより原始的な言語はあるか。', 'ない。どの言語にも完全な音・文法・意味のしくみがある。', '話しことばでも手話でも。'],
        ['子どもがどの言語もやすやすと学ぶことは何を示すか。', '人の脳は生まれたときからことばの準備ができている。', 'どの子もどの言語でも学べる。']]
    },
    lln5: {
      w: ['When hundreds of deaf children met at school, their home signs mixed on buses and playgrounds and grew into a shared system.',
        'The younger children did not just copy; they regularized the signs and added grammar, such as ways to show who did what to whom.',
        'The case shows that children are not only learners of a finished language but also builders who create structure.'],
      wj: ['何百人ものろうの子どもが学校で出会うと、家の手話がバスや校庭でまざり、共有のしくみに育った。',
        '年下の子どもはただまねたのでなく、手話を規則正しくし、だれがだれに何をしたかを示す方法など、文法を足した。',
        'この例は、子どもが完成したことばを学ぶだけでなく、しくみを作り出す作り手でもあることを示す。'],
      q: [['Why did the younger children make Nicaraguan Sign Language more complex than the older ones had?', 'Young children are especially good at finding and regularizing patterns, so they turned a loose system into a rule-based grammar', ['Because teachers taught them the grammar', 'Because they copied spoken Spanish exactly', 'Because older children forgot the language'], 'Children impose structure on input.'],
        ['On a remote island, children of workers who speak five different languages grow up together and use a simple trade jargon. What do linguists predict will happen in the next generation?', 'The children may turn the jargon into a full language with regular grammar, a creole', ['The jargon will disappear without trace', 'The children will invent five new languages', 'Nobody will speak at all'], 'From pidgin to creole.']],
      qj: [['年下の子どもが、年上の子どもよりニカラグア手話を複雑にしたのはなぜ？', '小さな子どもはとくに形を見つけて規則正しくするのが得意なので、ゆるいしくみをきまりのある文法に変えたから', ['先生が文法を教えたから', '話しことばのスペイン語をそのまままねたから', '年上の子どもがことばを忘れたから'], '子どもは入ってくることばにしくみを与える。'],
        ['ある遠い島で、5つのちがう言語を話す働き手の子どもたちがいっしょに育ち、簡単な取引のことばを使っています。言語学者は次の世代に何が起きると予想する？', '子どもたちが取引のことばを、規則正しい文法をもつ完全な言語、クレオールに変えるかもしれない', ['取引のことばはあとかたもなく消える', '子どもたちが5つの新しい言語を作る', 'だれも話さなくなる'], 'ピジンからクレオールへ。']],
      x: [['Otto Jespersen described twin boys in Denmark who, left much to themselves, spoke a language their family could not understand. Why does this interest linguists?', 'It shows children together can shape their own system of speech, a small-scale case of language creation', ['It proves twins cannot learn languages', 'It shows adults invent all languages', 'It means the boys had no language at all'], 'A small echo of Nicaragua.'],
        ['Researchers compared signers who entered the Managua school early with those who entered later. Later cohorts used more consistent grammar for space and movement. What does this suggest?', 'Each new generation of young learners added structure, so the language grew more systematic over time', ['Older signers were less intelligent', 'Grammar was taught from a textbook', 'The language became simpler each year'], 'Language emerges across generations.']],
      xj: [['オットー・イェスペルセンは、デンマークで、ほとんど2人きりにされた双子の男の子が、家族にはわからないことばを話した例をえがきました。言語学者がこれに関心をもつのはなぜ？', 'いっしょにいる子どもが自分たちの話しことばのしくみを形づくれることを示す、小さな規模のことばの誕生だから', ['双子はことばを学べない証拠だから', '大人がすべてのことばを作ることを示すから', '男の子たちにはまったくことばがなかったから'], 'ニカラグアの小さなこだま。'],
        ['研究者は、マナグアの学校に早く入った手話の使い手と、あとから入った使い手をくらべました。あとの世代ほど、空間と動きの文法を一貫して使っていました。これは何を示す？', '若い学び手の新しい世代ごとにしくみが足され、ことばが時とともにより体系的になった', ['年上の使い手のほうが頭が悪かった', '文法は教科書で教えられた', 'ことばは毎年単純になった'], 'ことばは世代をこえて生まれる。']],
      f: { tr: 'With a friend or family member, invent five gestures for a simple game or chore (for example, "pass," "stop," "my turn," "faster," "done") and use them for ten minutes without speaking. Then write five sentences: which gestures changed or became shorter, whether any "grammar" appeared (order, repetition, direction), and what this tells you about how languages are born.',
        trj: '友だちか家族と、簡単なゲームや家事のための身ぶりを5つ作る（たとえば「わたして」「とまって」「わたしの番」「もっと速く」「おわり」）。話さずに10分使う。そのうえで5文で書く：どの身ぶりが変わったり短くなったりしたか、「文法」（順番・くり返し・方向）が生まれたか、ことばがどう生まれるかについて何がわかるか。',
        tm: 'My sister and I made five gestures for washing dishes: pointing at the rack for "put it there," a flat palm for "stop," tapping the chest for "my turn," circling a finger for "faster," and crossed arms for "done." After a few minutes, the circling became a tiny flick of the finger, and pointing turned into a quick nod toward the rack. A kind of grammar appeared: we tapped the chest and then pointed, meaning "I will put it there," always in that order. We also started repeating the "faster" flick twice to mean "much faster." This shows how quickly shared signs become shorter, more regular and combinable when people use them together, a tiny version of what happened in Nicaragua.',
        tmj: '妹と、皿洗いのための身ぶりを5つ作った。ラックを指さす「そこに置いて」、手のひらを立てる「とまって」、胸をたたく「わたしの番」、指を回す「もっと速く」、うでを組む「おわり」。数分で、指を回すのは指を小さくはじくだけになり、指さしはラックへの短いうなずきになった。文法のようなものも生まれた。胸をたたいてから指さすと「わたしがそこに置く」の意味になり、いつもその順番だった。「速く」のはじきを2回くり返して「ずっと速く」も表すようになった。人がいっしょに使うと、共有の記号がすぐ短く、規則正しく、組み合わせられるようになる。ニカラグアで起きたことの小さな形だ。',
        refs: ['Otto Jespersen, Language: Its Nature, Development and Origin (1922), Chapter X, § 7 "New Languages"', 'Ann Senghas, Sotaro Kita and Aslı Özyürek, "Children Creating Core Properties of Language," Science 305 (2004)', 'OpenStax, Lifespan Development, Chapter 5', 'OpenStax, Introduction to Anthropology, Chapter 6'] },
      ...RD(JE('Chapter X, § 7 "New Languages"', '10章7節「新しいことば」', 30,
          'What cases of children creating their own speech does Jespersen report? How does he judge whether such speech is a real language? What would he think of Nicaraguan Sign Language?', 'イェスペルセンは、子どもが自分たちのことばを作ったどんな例をあげるか。それがほんとうの言語かどうかを、どう判断しているか。ニカラグア手話をどう考えるだろうか。'),
        tb('ls', '5.4', 'Language in Early Childhood', '5-4-language-in-early-childhood', 28, 'How fast does vocabulary grow in early childhood? What is overregularization, and what does it show?', '幼児期に語いはどれくらい速くふえるか。過剰な規則化とは何か。それは何を示すか。'),
        tb('an', '6.2', 'Language and the Mind', '6-2-language-and-the-mind', 24, 'What does the section say about the human capacity for language? Is it innate, learned, or both?', '節は人のことばの力について何と言うか。生まれつきか、学ぶのか、その両方か。'),
        qp('ls', 5, RV, 15), qp('psy', 7, CTQ, 15)),
      px: [['Where and when did Nicaraguan Sign Language arise?', 'In schools for deaf children in Managua, from the late 1970s.', 'Hundreds of children together.'],
        ['What did deaf children use before the schools?', 'Simple home signs, each family its own.', 'No shared system.'],
        ['Where did the children start signing to each other?', 'On the buses and in the playground.', 'Not in lessons.'],
        ['What did younger children add?', 'Regular grammar, such as showing who did what to whom and how things move.', 'More complex than the older version.'],
        ['Name a linguist who studied it for decades.', 'Ann Senghas.', 'With colleagues.'],
        ['What does the case show about children?', 'They do not only learn language; they build it.', 'Language creation in real time.']],
      pxj: [['ニカラグア手話は、どこでいつ生まれたか。', 'マナグアのろう学校で、1970年代おわりから。', '何百人もの子どもがいっしょに。'],
        ['学校の前、ろうの子どもは何を使っていたか。', '家ごとの簡単な手話（ホームサイン）。', '共有のしくみはなかった。'],
        ['子どもたちはどこでたがいに手話を始めたか。', 'バスの中と校庭。', '授業ではない。'],
        ['年下の子どもは何を足したか。', 'だれがだれに何をしたか、物がどう動くかを示すなどの規則正しい文法。', '年上の版より複雑。'],
        ['何十年も研究した言語学者を1人あげる。', 'アン・センガス。', '仲間とともに。'],
        ['この例は子どもについて何を示すか。', 'ことばを学ぶだけでなく、作り出す。', 'ことばの誕生をまのあたりに。']]
    },
    lln6: {
      w: ['A wug is a creature Jean Berko invented, with a made-up name, so no child could have heard its plural before.',
        'Since "wugs" never appeared in anything the children heard, saying it shows they applied a rule rather than repeating a memory.',
        '"I goed" applies the regular past-tense rule to an irregular verb, which shows the child has learned the rule, just too widely.'],
      wj: ['ウグは、ジーン・バーコが作った生き物で、名前も作りものなので、その複数形を前に聞いた子どもはいない。',
        '"wugs" は子どもたちが聞いたものに一度も出てこないので、それを言うのは記憶をくり返すのでなく、きまりを使ったことを示す。',
        '"I goed" は、規則的な過去形のきまりを不規則な動詞に当てはめたもので、きまりを覚えたが、広く使いすぎていることを示す。'],
      q: [['Why do linguists see mistakes like "two mouses" as signs of progress?', 'They show the child has found a general rule and applies it creatively, before learning the exceptions', ['Because the child is copying adults', 'Because mistakes mean the child cannot learn', 'Because "mouses" is the correct form'], 'Overregularization reveals rule learning.'],
        ['A three-year-old says, "I bringed my toy and then I falled." What is the best response for a parent who wants to help?', 'Reply naturally with the correct forms, "Oh, you brought your toy and then you fell?", without scolding', ['Scold the child for every mistake', 'Stop talking until the child speaks perfectly', 'Teach the child a list of 200 irregular verbs'], 'Recasting supports learning.']],
      qj: [['言語学者が "two mouses" のようなまちがいを進歩のしるしと見るのはなぜ？', '子どもが一般のきまりを見つけ、例外を覚える前に、それを創造的に使っていることを示すから', ['子どもが大人をまねているから', 'まちがいは子どもが学べないことを意味するから', '"mouses" が正しい形だから'], '過剰な規則化はきまりの学びを見せる。'],
        ['3歳の子が「おもちゃ、もってったした。そしてころばった」のように、まちがった形で話します。助けたい親にいちばんよい返し方は？', '「おもちゃを持っていって、それから転んだの？」と、しからずに正しい形で自然に返す', ['まちがいのたびにしかる', '完ぺきに話すまで話しかけない', '不規則動詞200の表を教える'], '言いかえて返すことが学びを助ける。']],
      x: [['Jespersen reported children saying "catched," "buyed" and "frowed" for caught, bought and threw. What do these forms have in common with Berko’s "wugs"?', 'In both, children produce forms they never heard by applying a regular pattern', ['Both come from copying adults', 'Both show children cannot learn English', 'Both are invented by the researcher'], 'Rules, not lists.'],
        ['In a test like Berko’s, a child is shown a man who "ricks" every day and asked, "Yesterday he ..." The child says "ricked." What has the test measured?', 'Whether the child has a productive past-tense rule that works on new verbs', ['Whether the child has heard "ricked" before', 'The child’s vocabulary size only', 'Whether the child can read'], 'Productivity of morphology.']],
      xj: [['イェスペルセンは、子どもが caught・bought・threw のかわりに "catched"・"buyed"・"frowed" と言う例を書きました。これらの形と、バーコの "wugs" の共通点は？', 'どちらも、子どもが規則的な形を当てはめて、聞いたことのない形を作っている', ['どちらも大人をまねたもの', 'どちらも子どもが英語を学べない証拠', 'どちらも研究者が作ったもの'], '表でなく、きまり。'],
        ['バーコのようなテストで、子どもに毎日 "rick" する男の絵を見せ、「きのう、彼は…」と聞きます。子どもは "ricked" と言いました。このテストは何をはかった？', '新しい動詞にもはたらく、生産的な過去形のきまりを子どもがもっているか', ['子どもが "ricked" を前に聞いたことがあるか', '子どもの語いの数だけ', '子どもが字を読めるか'], '形態の生産性。']],
      f: { tr: 'Make your own mini wug test. Invent three new nouns and three new verbs, draw or describe a picture for each, and write the test sentences (for example, "This is a blick. Now there are two ..."). Try it with a child, a classmate or a language learner if you can. Write four sentences about which answers you expected, what you got, and what rule each answer shows.',
        trj: '自分の小さなウグ・テストを作る。新しい名詞3つと新しい動詞3つを作り、それぞれ絵を描くか説明し、テストの文を書く（たとえば「これはブリック。今、2つあります。2つの…」）。できれば子ども・同級生・ことばを学ぶ人にためす。どんな答えを予想し、何が返ってきて、それぞれの答えがどんなきまりを示すかを4文で書く。',
        tm: 'I invented the nouns "blick," "tass" and "gurf," and the verbs "spow," "mib" and "zing." For "This is a tass. Now there are two ...," I expected "tasses" with an extra syllable, because English adds -es after s-sounds, and my 7-year-old cousin said exactly that. For "blick" she said "blicks" with an s sound, and for "gurf" she said "gurfs," showing she uses the regular plural rule and adjusts its sound to the last consonant. For "Yesterday he ... (zing)," she said "zinged," but for "spow" she hesitated and then said "spew," which suggests she also knows that some English verbs change their vowel, like "throw, threw." Her answers show both a productive regular rule and an awareness of irregular patterns.',
        tmj: '名詞 "blick"・"tass"・"gurf" と、動詞 "spow"・"mib"・"zing" を作った。「これは tass。今、2つあります。2つの…」では、英語は s の音のあとに -es を足すので、音節がふえる "tasses" を予想し、7歳のいとこはまさにそう言った。"blick" には s の音の "blicks"、"gurf" には "gurfs" と言い、規則的な複数のきまりを使い、最後の子音に合わせて音を変えていることがわかった。「きのう、彼は…（zing）」には "zinged"、でも "spow" ではまよってから "spew" と言った。throw・threw のように母音を変える動詞もあると知っていることを示す。答えは、生産的な規則のきまりと、不規則な形への気づきの両方を見せている。',
        refs: ['Jean Berko, "The Child’s Learning of English Morphology," Word 14 (1958)', 'Otto Jespersen, Language: Its Nature, Development and Origin (1922), Chapters VII and IX', 'OpenStax, Lifespan Development, Chapters 3 and 7'] },
      ...RD(JE('Chapter VII "Grammar"', '7章「文法」', 44,
          'List the children’s forms Jespersen reports for nouns and verbs. Where does he say children learn by analogy? How do children come to know the irregular forms in the end?', 'イェスペルセンがあげる、名詞と動詞の子どもの形を書き出す。子どもは類推で学ぶと、どこで言っているか。最後に子どもはどうやって不規則な形を知るのか。'),
        JE('Chapter IX "The Influence of the Child on Linguistic Development"', '9章「ことばの発達への子どもの影響」', 41,
          'Does Jespersen think children change languages over generations? Give one of his examples and say whether you find it convincing.', 'イェスペルセンは、子どもが世代をこえて言語を変えると考えるか。彼の例を1つあげ、説得力があると思うかを書く。'),
        tb('ls', '3.5', 'Language in Infants and Toddlers', '3-5-language-in-infants-and-toddlers', 40, 'Describe the stages from cooing to two-word sentences. What is "telegraphic speech," and what rules does it already follow?', 'クーイングから2語文までの段階を説明する。「電報文」とは何か。それはすでにどんなきまりにしたがっているか。'),
        qp('ls', 3, RV, 15)),
      px: [['Who created the wug test, and when?', 'Jean Berko, in 1958.', 'With invented words.'],
        ['What did most children answer about two wugs?', '"Wugs."', 'Even four-year-olds.'],
        ['Why couldn’t they be copying?', 'The word was invented, so they had never heard it.', 'They used a rule.'],
        ['What rule did they use?', 'Add an -s sound to make a plural.', 'The regular plural.'],
        ['What does "I goed" show?', 'The child is applying the past-tense rule too widely.', 'Overregularization.'],
        ['Are these mistakes signs of failure?', 'No. They are signs of smart, rule-based learning.', 'Exceptions come later.']],
      pxj: [['ウグ・テストを作ったのはだれで、いつか。', '1958年のジーン・バーコ。', '作った語で。'],
        ['2匹のウグについて、多くの子どもは何と答えたか。', '"wugs"。', '4歳の子でも。'],
        ['なぜまねではありえないのか。', '語が作りものなので、聞いたことがないから。', 'きまりを使った。'],
        ['どんなきまりを使ったか。', '複数にするには -s の音を足す。', '規則的な複数。'],
        ['"I goed" は何を示すか。', '過去形のきまりを広く使いすぎている。', '過剰な規則化。'],
        ['これらのまちがいは失敗のしるしか。', 'いいえ。きまりにもとづくかしこい学びのしるし。', '例外はあとで覚える。']]
    },
    lln7: {
      w: ['Young babies can hear contrasts from any language, including Hindi sounds that English-speaking adults hear as the same.',
        'Through the first year, babies tune in to the contrasts that matter around them and stop attending to ones that do not.',
        'Kuhl found that live play with a Mandarin speaker kept the babies’ ability, while video and audio alone did not.'],
      wj: ['小さな赤ちゃんは、英語を話す大人には同じに聞こえるヒンディー語の音もふくめ、どの言語の音のちがいも聞きとれる。',
        '1年めのあいだに、赤ちゃんはまわりで大事なちがいに耳を合わせ、大事でないちがいには注意しなくなる。',
        'クールは、標準中国語の話し手と生で遊ぶと赤ちゃんの力が保たれ、ビデオや音声だけでは保たれないことを見つけた。'],
      q: [['Why might babies lose the ability to hear contrasts that their language does not use?', 'Attending only to useful contrasts helps them recognize words in their own language faster', ['Because their ears are damaged by noise', 'Because they stop hearing anything at all', 'Because parents teach them to ignore sounds'], 'Perceptual narrowing is a form of specialization.'],
        ['A family wants their baby to keep hearing Korean sounds while living abroad. Based on Kuhl’s study, which plan is best?', 'Regular face-to-face play and talk with Korean speakers, not only Korean videos', ['Play Korean cartoons all day without people', 'Wait until school age to start', 'Use only written Korean cards'], 'Social interaction drives early learning.']],
      qj: [['赤ちゃんが、自分の言語が使わない音のちがいを聞く力を失うことがあるのはなぜ？', '役に立つちがいだけに注意すると、自分の言語の語をより速く聞きわけられるから', ['騒音で耳がいたむから', 'まったく何も聞こえなくなるから', '親が音を無視するよう教えるから'], '知覚のせばまりは一種の専門化。'],
        ['海外に住む家族が、赤ちゃんに韓国語の音を聞きわけつづけてほしいと思っています。クールの研究から、いちばんよい計画は？', '韓国語の動画だけでなく、韓国語を話す人と、決まって顔をあわせて遊んだり話したりする', ['人なしで韓国語のアニメを一日じゅう流す', '学校に入るまで待つ', '韓国語の文字カードだけを使う'], '人とのやりとりが早い学びを動かす。']],
      x: [['In Kuhl’s study, nine-month-old American infants had twelve short Mandarin sessions. One group played with live speakers; another saw the same speakers on video; a third heard audio only. Only the live group kept the Mandarin contrast. What is the most careful conclusion?', 'For infants at this age, social interaction seems to matter for learning speech sounds, more than exposure alone', ['Videos make babies forget all languages', 'Mandarin is easier than English', 'Babies learn nothing from people'], 'Read the design before the conclusion.'],
        ['Jespersen noted that babies first produce many sounds, including ones not in their parents’ language, before settling on the sounds of their community. How does this fit Werker’s findings?', 'Both show an early wide range of sound abilities that narrows to the sounds of the surrounding language', ['Both show babies are born speaking one language', 'Werker found babies hear nothing', 'Jespersen said babies never babble'], 'Production and perception both narrow.']],
      xj: [['クールの研究では、9か月のアメリカの赤ちゃんが、短い標準中国語の時間を12回もちました。1つのグループは生の話し手と遊び、もう1つは同じ話し手をビデオで見て、3つめは音声だけ聞きました。中国語の音のちがいを保ったのは生のグループだけでした。いちばん注意深い結論は？', 'この年の赤ちゃんには、音にふれるだけより、人とのやりとりが話しことばの音を学ぶのに大事らしい', ['ビデオで赤ちゃんはすべての言語を忘れる', '中国語は英語よりやさしい', '赤ちゃんは人から何も学ばない'], '結論の前に、研究の組み立てを読む。'],
        ['イェスペルセンは、赤ちゃんははじめ、親の言語にない音もふくめて多くの音を出し、そのあと共同体の音に落ち着くと書きました。これはワーカーの発見とどう合う？', 'どちらも、はじめは広い音の力があり、まわりの言語の音へとせばまることを示す', ['どちらも、赤ちゃんは1つの言語を話して生まれると示す', 'ワーカーは赤ちゃんは何も聞こえないと見つけた', 'イェスペルセンは赤ちゃんは喃語を話さないと言った'], '出すことも聞くことも、せばまる。']],
      f: { tr: 'Choose two sounds in a foreign language that are hard for you to tell apart (for example, English r and l, or Korean ㄱ, ㄲ and ㅋ). Find recordings or a native speaker, listen to ten pairs, and score yourself. Practice for a few days with a real person if possible, then test again. Write five sentences about the result and connect it to Werker’s and Kuhl’s findings.',
        trj: '外国語で、聞きわけにくい音を2つ選ぶ（英語の r と l、韓国語の ㄱ・ㄲ・ㅋ など）。録音か話し手を見つけ、10組を聞いて点をつける。できれば実際の人と数日練習し、もう一度ためす。結果を5文で書き、ワーカーとクールの発見とつなげる。',
        tm: 'I tested myself on English "light" and "right" with a native-speaker friend reading ten pairs in random order. On the first day I scored 6 out of 10, barely better than guessing. For four days we practiced for ten minutes: she exaggerated the sounds, I watched her mouth and repeated, and she told me at once when I was wrong. On the fifth day I scored 9 out of 10. This fits Werker’s finding that adults lose the ability to hear contrasts their language does not use, but it also shows the ability can be partly rebuilt. Like Kuhl’s babies, I learned faster with a real person giving feedback than I had from listening to recordings alone.',
        tmj: '英語の "light" と "right" を、ネイティブの友だちにでたらめな順で10組読んでもらってためした。1日めは10問中6問で、当てずっぽうとほとんど変わらなかった。4日間、10分ずつ練習した。友だちは音を大げさにし、わたしは口の形を見てくり返し、まちがえるとすぐ教えてもらった。5日めは10問中9問。自分の言語が使わないちがいを大人は聞けなくなるというワーカーの発見に合うが、その力は一部とりもどせることもわかった。クールの赤ちゃんのように、録音を聞くだけより、すぐ返事をくれる実際の人といるほうが速く学べた。',
        refs: ['Patricia K. Kuhl, Feng-Ming Tsao and Huei-Mei Liu, "Foreign-language experience in infancy," PNAS 100 (2003)', 'Janet F. Werker and Richard C. Tees, "Cross-language speech perception," Infant Behavior and Development 7 (1984)', 'Otto Jespersen, Language: Its Nature, Development and Origin (1922), Chapter V', 'OpenStax, Lifespan Development, Chapter 3'] },
      ...RD(src('Patricia K. Kuhl, Feng-Ming Tsao and Huei-Mei Liu, "Foreign-language experience in infancy: Effects of short-term exposure and social interaction on phonetic learning," PNAS 100 (2003)', 'クール、ツァオ、リュウ「乳児期の外国語経験：短い接触と社会的やりとりが音の学習におよぼす影響」PNAS 100（2003年、英語）', PMC('PMC166444'), 30,
          'Describe the three groups in the experiment. What exactly did the researchers measure, and how? What alternative explanations do they consider?', '実験の3つのグループを説明する。研究者は何を、どうはかったか。ほかのどんな説明を検討しているか。'),
        JE('Chapter V "Sounds"', '5章「音」', 35,
          'What does Jespersen say about babies’ first sounds and the move "from screaming to talking"? Which observations still fit modern research?', 'イェスペルセンは、赤ちゃんの最初の音と「さけびから話へ」の移りかわりについて何と言うか。どの観察が今の研究にも合うか。'),
        tb('ls', '3.3', 'Sensory Development in Infants and Toddlers', '3-3-sensory-development-in-infants-and-toddlers', 26, 'What can newborns hear, and how does hearing develop in the first year? Why might early hearing tests matter?', '新生児は何を聞けて、1年めに聴覚はどう育つか。早い聴覚の検査が大事なのはなぜか。'),
        qp('psy', 5, RV, 15), qp('psy', 5, CTQ, 15)),
      px: [['What could six-to-eight-month-olds do in Werker’s tests?', 'Hear differences between sounds from other languages.', 'Like Hindi contrasts.'],
        ['What changed by ten to twelve months?', 'Most stopped noticing differences their language does not use.', 'Perceptual narrowing.'],
        ['Could English-only adults hear the Hindi contrasts?', 'Mostly not.', 'Like the older babies.'],
        ['What did Kuhl compare?', 'Live play with a Mandarin speaker versus video or audio of the same speaker.', 'Nine-month-olds.'],
        ['Which group kept the Mandarin contrast?', 'Only the live-play group.', 'Not video, not audio.'],
        ['What is the lesson?', 'Language is learned socially, through real interaction.', 'People matter more than recordings for babies.']],
      pxj: [['ワーカーのテストで、6〜8か月の赤ちゃんは何ができたか。', 'ほかの言語の音のちがいを聞きとれた。', 'ヒンディー語のちがいなど。'],
        ['10〜12か月までに何が変わったか。', '多くの赤ちゃんが、自分の言語が使わないちがいに気づかなくなった。', '知覚のせばまり。'],
        ['英語だけを話す大人はヒンディー語のちがいを聞けたか。', 'ほとんど聞けなかった。', '年上の赤ちゃんと同じ。'],
        ['クールは何をくらべたか。', '標準中国語の話し手との生の遊びと、同じ話し手のビデオや音声。', '9か月の赤ちゃん。'],
        ['中国語のちがいを保ったのはどのグループか。', '生で遊んだグループだけ。', 'ビデオでも音声でもない。'],
        ['教訓は何か。', 'ことばは、実際のやりとりの中で社会的に学ばれる。', '赤ちゃんには録音より人が大事。']]
    },
    lln2: {
      w: ['In English, p, t and k at the start of a stressed syllable carry a puff of air; without it, listeners may hear b, d or g.',
        'English vowels are longer before voiced consonants like d, and listeners rely on that length more than on the final sound itself.',
        'English packs unstressed syllables short around long, clear stressed ones, so giving every syllable equal time breaks the rhythm.'],
      wj: ['英語では、強い音節の初めの p・t・k に息の破裂がつく。それがないと、聞き手には b・d・g に聞こえることがある。',
        '英語の母音は d のような有声の子音の前で長くなり、聞き手は最後の音そのものより、その長さにたよって聞きわける。',
        '英語は長くはっきりした強い音節のまわりに、弱い音節を短くつめこむので、どの音節にも同じ時間をかけるとリズムがくずれる。'],
      q: [['Why does fixing rhythm and stress often help a learner’s English more than perfecting single sounds?', 'Listeners use stress and timing to find word boundaries and key words, so correct rhythm makes the whole message easier to follow', ['Because single sounds never matter', 'Because rhythm changes the spelling', 'Because native speakers ignore stress'], 'Rhythm carries the message structure.'],
        ['Your friend says "I want a bed" but the listener hears "bet." Based on this lecture, what should your friend change first?', 'Make the vowel in "bed" longer, because English listeners use vowel length to hear a final d', ['Say the final d louder only', 'Add a puff of air after the b', 'Speak every syllable with the same length'], 'Vowel length signals the final consonant.']],
      qj: [['1つ1つの音を完ぺきにするより、リズムと強勢を直すほうが英語をよくすることが多いのはなぜ？', '聞き手は強勢とタイミングで語の切れ目と大事な語を見つけるので、正しいリズムがあれば話全体が追いやすくなるから', ['1つの音はけっして大事でないから', 'リズムがつづりを変えるから', 'ネイティブは強勢を無視するから'], 'リズムが話の組み立てを運ぶ。'],
        ['友だちが "I want a bed" と言ったのに、聞き手には "bet" と聞こえました。この講から、友だちはまず何を変えるべき？', '"bed" の母音を長くする。英語の聞き手は母音の長さで最後の d を聞きとるから', ['最後の d だけを大きく言う', 'b のあとに息の破裂を足す', 'どの音節も同じ長さで言う'], '母音の長さが最後の子音を知らせる。']],
      x: [['Henry Sweet wrote in 1892 that English stressed vowels have "full length" before voiced consonants, as in "seize," and "half-length" before breath consonants, as in "cease." How does this old observation fit modern teaching?', 'It describes the same pattern: vowels are longer before voiced consonants, which helps listeners tell "bead" from "beat"', ['It contradicts modern teaching completely', 'It only applies to French', 'It shows English has no long vowels'], 'A 130-year-old observation that still holds.'],
        ['Otto Jespersen warned that English speakers often turn long vowels in other languages into glides, so that a German long e sounds like English "ay." Which advice follows from his point?', 'Listen to how vowels move in your own language, because your native habits can make a correct-looking sound feel foreign', ['Never practice vowels', 'Use only English vowels in every language', 'Write every word in phonetic symbols forever'], 'Native habits travel into new languages.']],
      xj: [['ヘンリー・スウィートは1892年に、英語の強い母音は "seize" のように有声の子音の前で「全部の長さ」、"cease" のように息の子音の前で「半分の長さ」になると書きました。この古い観察は今の教え方とどう合う？', '同じ形をえがいている。有声の子音の前で母音が長くなり、それが "bead" と "beat" を聞きわける助けになる', ['今の教え方とまったく反対', 'フランス語にしか当てはまらない', '英語に長い母音がないことを示す'], '130年前の観察が今も当てはまる。'],
        ['オットー・イェスペルセンは、英語を話す人は、ほかの言語の長い母音をすべる音（二重母音）にしがちで、ドイツ語の長い e が英語の "ay" のように聞こえると注意しました。彼の指摘から出てくる助言は？', '自分の言語で母音がどう動くかを聞く。母語のくせで、正しく見える音も外国っぽく感じられるから', ['母音はけっして練習しない', 'どの言語でも英語の母音だけを使う', 'すべての語をずっと発音記号で書く'], '母語のくせは新しい言語にもついてくる。']],
      f: { tr: 'Record yourself reading three English sentences, then record a native speaker (or a good audio clip) reading the same sentences. Compare them on three points from this lecture: the puff of air on p, t and k, vowel length before b, d and g, and the long and short syllables. Write five sentences on what was different and which one change made your second recording sound most natural.',
        trj: '英語の3文を読んで録音し、同じ文をネイティブ（またはよい音声）が読んだものも用意する。この講の3点でくらべる：p・t・k の息の破裂、b・d・g の前の母音の長さ、長い音節と短い音節。何がちがったか、2回めの録音ではどの1つの変化がいちばん自然に聞こえさせたかを5文で書く。',
        tm: 'I recorded "Peter put the paper on the table," "I need a bead, not a bat," and "It’s a good idea to take a break." Compared with the native recording, my p and t had almost no puff of air, so "put" sounded close to "but"; holding a tissue in front of my mouth helped me feel the difference. My vowel in "bead" was as short as in "beat," so the d disappeared. The biggest difference was rhythm: I gave "It’s a good idea to take a break" eleven equal beats, while the native speaker stretched "good," "i-DE-a," "take" and "break" and squeezed the rest. In my second recording I changed only the rhythm, and my friend said it sounded much more natural, even though some sounds were still not perfect.',
        tmj: '"Peter put the paper on the table"・"I need a bead, not a bat"・"It’s a good idea to take a break" を録音した。ネイティブの録音とくらべると、わたしの p と t にはほとんど息の破裂がなく、"put" が "but" に近く聞こえた。口の前にティッシュを持つと、ちがいを感じられた。"bead" の母音が "beat" と同じくらい短く、d が消えていた。いちばん大きなちがいはリズムだった。わたしは "It’s a good idea to take a break" を11の同じ長さの拍で言ったが、ネイティブは "good"・"i-DE-a"・"take"・"break" をのばし、ほかをつめていた。2回めの録音ではリズムだけを変えたが、いくつかの音はまだ完ぺきでなくても、友だちはずっと自然に聞こえると言った。',
        refs: ['Henry Sweet, A Primer of Phonetics (2nd ed., 1892), "Quantity," "Force" and "Glides"', 'Otto Jespersen, How to Teach a Foreign Language (1904), Chapter X', 'OpenStax, Psychology 2e, 5.4 Hearing'] },
      ...RD(SW('"Quantity," "Force (Stress)" and "Glides" (§§ 97–135)', '「長さ」「強さ（強勢）」「わたり」（97〜135節）', 32,
          'How does Sweet describe vowel length before voiced and breath consonants? What are his three degrees of stress? How does he explain the puff of breath after English stops?', 'スウィートは、有声の子音と息の子音の前の母音の長さをどう説明するか。強勢の3つの段階は何か。英語の閉鎖音のあとの息の破裂をどう説明するか。'),
        src('Otto Jespersen, How to Teach a Foreign Language (English translation, 1904), Chapter X "Pronunciation"', 'オットー・イェスペルセン『外国語の教え方』（英訳1904年）10章「発音」（英語）', GB(54943), 88,
          'Why does Jespersen say we should learn to pronounce a foreign language well at all? Give his two reasons. What faults of English speakers does he describe, and what does he advise teachers to do?', 'イェスペルセンは、そもそもなぜ外国語の発音をよく学ぶべきだと言うか。2つの理由をあげる。英語を話す人のどんなくせをえがき、先生に何をすすめるか。'),
        tb('psy', '5.4', 'Hearing', '5-4-hearing', 11, 'How does the ear turn sound waves into signals for the brain? What are pitch and loudness in terms of waves?', '耳は音の波をどうやって脳への信号に変えるか。音の高さと大きさは、波の言葉でいうと何か。')),
      px: [['What happens to "pin" without a puff of air after p?', 'It can sound like "bin."', 'Aspiration marks English p, t, k.'],
        ['How can you check the puff of air?', 'Hold a paper in front of your mouth and say "pin"; the paper moves.', 'A simple home test.'],
        ['Which vowel is longer, in "bead" or in "beat"?', 'In "bead."', 'Vowels lengthen before b, d, g.'],
        ['What do listeners mainly use to hear "bead" versus "beat"?', 'The length of the vowel.', 'More than the final consonant.'],
        ['How does English treat stressed syllables?', 'It makes them long, loud and clear, and squeezes the others short.', 'Stress-based rhythm.'],
        ['Why can Japanese or Korean speakers’ English sound foreign even with correct sounds?', 'They often give every syllable the same time, so the rhythm is not English.', 'The music matters.']],
      pxj: [['p のあとに息の破裂がないと "pin" はどうなるか。', '"bin" のように聞こえることがある。', '英語の p・t・k には息がつく。'],
        ['息の破裂はどう確かめられるか。', '口の前に紙を持って "pin" と言うと、紙がゆれる。', '家でできる簡単なテスト。'],
        ['"bead" と "beat" では、どちらの母音が長いか。', '"bead"。', 'b・d・g の前で母音が長くなる。'],
        ['聞き手は "bead" と "beat" をおもに何で聞きわけるか。', '母音の長さ。', '最後の子音より。'],
        ['英語は強い音節をどうあつかうか。', '長く、大きく、はっきりさせ、ほかを短くつめる。', '強勢のリズム。'],
        ['日本語や韓国語を話す人の英語が、音が正しくても外国っぽく聞こえるのはなぜか。', 'どの音節にも同じ時間をかけがちで、リズムが英語にならないから。', '音楽が大事。']]
    },
    lln3: {
      w: ['In linking, a final consonant slides into the next word’s first vowel, so "turn it off" is heard as one smooth unit.',
        'Weak forms shrink grammar words so the stressed content words stand out and carry the message.',
        'A rising tune can turn a statement into a question or signal "there is more," even with no change in the words.'],
      wj: ['リンキングでは、語の最後の子音が次の語の初めの母音にすべりこみ、"turn it off" がひとつのなめらかなまとまりに聞こえる。',
        '弱形は文法の小さな語をちぢめ、強い内容語が目立って話を運ぶようにする。',
        '上がる調子は、ことばを変えなくても、言い切りを問いに変えたり「まだつづく」と知らせたりできる。'],
      q: [['Why is it a mistake to think weak forms like "tuh" for "to" are just lazy speech?', 'They follow regular patterns and help listeners by making the important words stronger by contrast', ['Because weak forms are only used by children', 'Because they make every word equally clear', 'Because they are mistakes in grammar'], 'Weak forms are systematic, not careless.'],
        ['A colleague says, "The meeting is at three," with a rising tune at the end. What does the rise most likely signal?', 'The speaker is checking or asking, not simply stating', ['The speaker is angry', 'The meeting has been canceled', 'Nothing, because tune never changes meaning'], 'Intonation adds meaning beyond the words.']],
      qj: [['"to" を「タ」のように言う弱形を、ただの手抜きの話し方と考えるのがまちがいなのはなぜ？', '規則正しい形にしたがい、くらべて大事な語を強く聞かせることで聞き手を助けるから', ['弱形は子どもしか使わないから', 'どの語も同じようにはっきりさせるから', '文法のまちがいだから'], '弱形はいいかげんでなく、しくみがある。'],
        ['同僚が "The meeting is at three" と、最後を上げる調子で言いました。上がり調子はおそらく何を知らせている？', '言い切りでなく、確かめたり問うたりしている', ['話し手がおこっている', '会議が中止になった', '何も。調子は意味を変えない'], '抑揚はことばの外の意味を足す。']],
      x: [['Henry Sweet wrote that a rising tone is heard "in questions or doubtful hesitating statements," and a falling tone "in answers, commands, or dogmatic assertions." A student ends every sentence of a job interview with a rise. What impression might this give, according to Sweet’s description?', 'That the student is unsure or hesitating, even when giving firm answers', ['That the student is very confident', 'That the student is giving commands', 'No impression, because tune has no meaning'], 'Tune signals certainty.'],
        ['Edward Sapir argued that every language has its own sound pattern, a system in the speaker’s mind, not just a list of sounds. How does this help explain why a learner’s linking sounds unnatural?', 'The learner may produce each sound correctly but still follow the sound pattern of their first language when joining words', ['Learners have no sound pattern at all', 'Linking happens only in writing', 'Every language links words the same way'], 'Patterns, not single sounds.']],
      xj: [['ヘンリー・スウィートは、上がる調子は「問いや、うたがいためらう言い方」で、下がる調子は「答え・命令・決めつけた言い方」で聞かれると書きました。ある学生が、就職面接でどの文も最後を上げて話します。スウィートの説明からすると、どんな印象をあたえうる？', 'しっかり答えているときでも、自信がなくためらっているという印象', ['とても自信があるという印象', '命令しているという印象', '調子に意味はないので、何の印象もない'], '調子は確かさを知らせる。'],
        ['エドワード・サピアは、どの言語にも、音の一覧でなく、話し手の頭の中のしくみとしての独自の音の型があると論じました。これは、学ぶ人のリンキングが不自然に聞こえる理由をどう説明する？', '1つ1つの音は正しく出せても、語をつなぐときに母語の音の型にしたがっているかもしれない', ['学ぶ人には音の型がまったくない', 'リンキングは書きことばにしか起きない', 'どの言語も同じように語をつなぐ'], '1つの音でなく、型。']],
      f: { tr: 'Choose a 30-second clip of natural English conversation (a podcast, a film scene or an interview). Transcribe it, then mark: links between words with a curve, weak forms you can hear (to, and, can, of, for), and a rising ↗ or falling ↘ arrow at the end of each sentence. Then shadow the clip three times. Write four sentences on what surprised you and which feature was hardest to copy.',
        trj: '自然な英会話の30秒（ポッドキャスト、映画の場面、インタビュー）を選ぶ。書きおこし、語のつながりに弧、聞こえた弱形（to・and・can・of・for）に印、各文の最後に上がる↗か下がる↘の矢印をつける。そのあと3回シャドーイングする。何におどろいたか、どの特徴がいちばんまねしにくかったかを4文で書く。',
        tm: 'I used 30 seconds of a travel podcast. In "We ended up at a little café," almost every word linked: "we-en-di-dup-a-ta." I counted eleven weak forms, and "can" in "you can see the sea" was just "kn," which I had never noticed before. Most statements fell at the end, but the host used a rise on "and then we went to the market ↗" to show more was coming, and a fall only when the story ended. Shadowing the melody was the hardest part: I could copy the words, but my voice stayed flat, so I practiced humming the tune first and then adding the words.',
        tmj: '旅のポッドキャストの30秒を使った。"We ended up at a little café" では、ほとんどの語がつながって「ウィ・エン・ディ・ダッ・パ・タ」のようだった。弱形は11個あり、"you can see the sea" の "can" はただの「kn」で、前は気づかなかった。言い切りはほとんど最後が下がったが、話し手は "and then we went to the market ↗" で上げて、まだつづくことを示し、話がおわるときだけ下げた。いちばんむずかしかったのは抑揚のシャドーイングだった。ことばはまねできても、声が平らなままだったので、まずメロディーをハミングし、それからことばを乗せて練習した。',
        refs: ['Henry Sweet, A Primer of Phonetics (2nd ed., 1892), "Intonation" and "Organic Basis"', 'Edward Sapir, Language (1921), Chapter III', 'OpenStax, Lifespan Development, 7.5 Language in Middle Childhood'] },
      ...RD(SW('"Intonation" to "Organic Basis" (§§ 161–183)', '「抑揚」から「発音の基本の構え」まで（161〜183節）', 13,
          'List Sweet’s tones (level, rising, falling, compound) and his example for each. What is the "organic basis" of a language, and why might it explain a foreign accent?', 'スウィートの調子（平ら・上がる・下がる・組み合わせ）と、それぞれの例を書き出す。言語の「発音の基本の構え」とは何か。それが外国なまりを説明するかもしれないのはなぜか。'),
        SA('Chapter III "The Sounds of Language"', '3章「ことばの音」', 43,
          'What does Sapir mean when he says each language has its own sound system or "pattern"? Copy one example he gives. Why can a person who knows the sounds of a language still sound foreign?', 'サピアが、どの言語にも独自の音のしくみや「型」があると言うのはどういう意味か。彼の例を1つ写す。言語の音を知っている人がそれでも外国っぽく聞こえるのはなぜか。'),
        tb('an', '6.3', 'Language, Community, and Culture', '6-3-language-community-and-culture', 10, 'What is a speech community? How do accent and style show which community a speaker belongs to?', '言語共同体とは何か。なまりや話し方は、話し手がどの共同体に属するかをどう示すか。'),
        tb('ls', '7.5', 'Language in Middle Childhood', '7-5-language-in-middle-childhood', 32, 'How do school-age children grow in understanding jokes, figurative language and the way speech changes with context? What does the section say about learning a second language?', '学齢期の子どもは、じょうだん・たとえのことば・場面によって話し方が変わることの理解をどう伸ばすか。第二言語の学びについて、節は何と言うか。'),
        qp('ls', 7, RV, 15)),
      px: [['What is linking?', 'Joining the end of one word to the start of the next, as in "tur-ni-toff."', 'Natural speech is connected.'],
        ['Give two weak forms.', '"to" sounds like "tuh," "and" like "n" (also "can" like "kn").', 'Small grammar words shrink.'],
        ['Why do weak forms exist?', 'To push the important words forward.', 'Not laziness.'],
        ['What is intonation?', 'The rise and fall of the voice.', 'The melody of speech.'],
        ['What does a falling tune often mean?', '"I am sure" or "I am finished."', 'Statements and answers.'],
        ['How can "You are coming" become a question?', 'Say it with a rising tune.', 'Same words, different meaning.']],
      pxj: [['リンキングとは何か。', '1つの語のおわりを次の語の始まりにつなげること。「ター・ニ・トフ」のように。', '自然な話しことばはつながっている。'],
        ['弱形を2つあげる。', '"to" が「タ」、"and" が「ン」（"can" が「kn」も）。', '文法の小さな語はちぢむ。'],
        ['弱形はなぜあるのか。', '大事な語を前に出すため。', '手抜きではない。'],
        ['抑揚とは何か。', '声の上がり下がり。', '話しことばのメロディー。'],
        ['下がる調子はよく何を意味するか。', '「確かだ」や「言いおわった」。', '言い切りや答え。'],
        ['"You are coming" はどうすれば問いになるか。', '上がる調子で言う。', '同じことば、ちがう意味。']]
    },
    lln4: {
      w: ['Fast, shallow breathing high in the chest gives too little air and a tense throat, so the voice thins and breaks off.',
        'When the diaphragm pulls down for a low breath, the belly moves out while the shoulders stay still.',
        'Taking one low breath before one idea gives enough air for the sentence and a calm pause for the listener.'],
      wj: ['胸の高いところで速く浅く息をすると、空気が足りず、のどがかたくなるので、声が細くなってとぎれる。',
        '低い呼吸で横隔膜が下がると、肩は動かずにおなかが前に出る。',
        '1つの考えの前に低い息を1回吸うと、文に足りる空気と、聞き手のためのおちついた間ができる。'],
      q: [['Why does a slow, long out-breath help a nervous speaker?', 'A long exhale calms the body’s stress response and gives steady air for the voice', ['Because it makes the speaker talk faster', 'Because it removes the need to pause', 'Because it changes the language spoken'], 'Breath links body and voice.'],
        ['Suppose you must give a two-minute English self-introduction and your voice always shakes at the start. Which plan best follows this lecture?', 'Before starting, take one slow low breath, then say one short idea per breath with pauses between', ['Memorize the text and say it as fast as possible', 'Hold your breath so the voice cannot shake', 'Speak only from the throat without using the belly'], 'Plan breath like grammar.']],
      qj: [['おちついたゆっくりした長い吐く息が、緊張した話し手を助けるのはなぜ？', '長く吐くと体のストレス反応がしずまり、声に安定した空気が送られるから', ['話し手を速く話させるから', '間をとる必要がなくなるから', '話す言語が変わるから'], '息は体と声をつなぐ。'],
        ['2分の英語の自己紹介をしなければならず、いつも始めに声がふるえるとします。この講にいちばん合う計画は？', '始める前にゆっくり低い息を1回吸い、そのあとは1つの息で短い考えを1つ言い、あいだに間をとる', ['文を暗記して、できるだけ速く言う', '声がふるえないよう息を止める', 'おなかを使わず、のどだけで話す'], '文法のように息を計画する。']],
      x: [['Henry Sweet wrote in 1892 that "the foundation of speech is breath expelled by the lungs and variously modified in the throat and mouth." He also told learners to press their fingers on the larynx while saying v and f. What will they feel, and what does it show?', 'Vibration for v but not for f, showing that voice comes from the vocal cords acting on the breath', ['Vibration for both, showing they are the same sound', 'No vibration at all, because the larynx is not used in speech', 'Pain, showing the sounds are harmful'], 'Breath versus voice.'],
        ['A textbook explains that during quiet breathing the diaphragm and outer rib muscles contract to draw air in, while quiet breathing out is mostly passive. Which speaking tip uses this fact?', 'Breathe in deeply with the diaphragm, then let the out-breath flow steadily while you speak, instead of pushing from the throat', ['Breathe in only through the throat', 'Keep the diaphragm tight while speaking', 'Talk only while breathing in'], 'Anatomy supports technique.']],
      xj: [['ヘンリー・スウィートは1892年に「話しことばの土台は、肺から出され、のどと口でさまざまに変えられる息である」と書きました。また、学ぶ人に、v と f を言いながら指をのどぼとけに当てるよう言いました。何を感じ、それは何を示す？', 'v ではふるえを感じ、f では感じない。声は息にはたらく声帯から生まれることを示す', ['どちらもふるえ、同じ音であることを示す', 'まったくふるえない。のどは話すのに使わないから', 'いたみを感じ、音が体に悪いことを示す'], '息と声。'],
        ['教科書は、静かな呼吸では横隔膜と外側の肋間筋が縮んで空気を入れ、静かに吐くのはほとんど受け身だと説明しています。この事実を使う話し方のこつは？', '横隔膜で深く吸い、話すあいだは、のどからおし出さず、吐く息をなめらかに流す', ['のどだけで吸う', '話すあいだ横隔膜をかたくしておく', '吸いながらだけ話す'], '体のしくみがこつを支える。']],
      f: { tr: 'For three days, practice "4-in, 6-out" breathing for two minutes before speaking practice: breathe in through the nose for four counts with your hand on your belly, then breathe out for six counts. Then read a short English paragraph aloud, one idea per breath, and record it. Compare your first and last recordings and write four sentences about speed, voice quality and how you felt.',
        trj: '3日間、話す練習の前に2分「4で吸って6で吐く」呼吸をする。おなかに手を当て、鼻から4つ数えて吸い、6つ数えて吐く。そのあと短い英語の段落を、1つの息で1つの考えずつ声に出して読み、録音する。最初と最後の録音をくらべ、速さ・声の質・気持ちについて4文で書く。',
        tm: 'On the first day, my recording was fast: I read the 80-word paragraph in about 30 seconds and ran out of air twice in the middle of sentences. After two minutes of 4-in, 6-out breathing and reading one idea per breath, the same paragraph took about 40 seconds, and my voice sounded lower and fuller. By the third day I noticed my shoulders no longer rose when I breathed in. I felt calmer, and listening back, the pauses made me sound more confident, not slower, even though my grammar and words were exactly the same.',
        tmj: '1日めの録音は速く、80語の段落を約30秒で読み、文の途中で2回息が切れた。2分の「4で吸って6で吐く」呼吸のあと、1つの息で1つの考えずつ読むと、同じ段落に約40秒かかり、声は低く豊かに聞こえた。3日めには、吸うときに肩が上がらなくなったのに気づいた。気持ちもおちつき、聞き返すと、文法もことばもまったく同じなのに、間のおかげで遅くではなく自信があるように聞こえた。',
        refs: ['Henry Sweet, A Primer of Phonetics (2nd ed., 1892), Introduction and "Breath, Voice, Whisper"', 'OpenStax, Anatomy and Physiology 2e, 22.1 and 22.3', 'OpenStax, Psychology 2e, 14.4 Regulation of Stress'] },
      ...RD(SW('Introduction §§ 12–14 and Analysis §§ 15–31 ("The Organs of Speech" and "Breath, Voice, Whisper")', '「はじめに」12〜14節と「分析」15〜31節（「発話器官」と「息・声・ささやき」）', 22,
          'Do Sweet’s f–v test with your fingers on your throat. How does he define breath, voice and whisper? What are the "vocal chords" and the glottis?', '指をのどに当ててスウィートの f・v のテストをする。彼は息・声・ささやきをどう定義するか。「声帯」と声門とは何か。'),
        tb('ap', '22.1', 'Organs and Structures of the Respiratory System', '22-1-organs-and-structures-of-the-respiratory-system', 21, 'Trace the path of air from the nose to the lungs. Where is the larynx, and what do the vocal folds do?', '鼻から肺までの空気の道をたどる。喉頭はどこにあり、声帯は何をするか。'),
        tb('ap', '22.3', 'The Process of Breathing', '22-3-the-process-of-breathing', 28, 'Which muscles work when you breathe in quietly and when you breathe out forcefully? Explain why quiet breathing out is mostly passive.', '静かに吸うときと、強く吐くときに、どの筋肉がはたらくか。静かに吐くのがほとんど受け身なのはなぜか。'),
        tb('psy', '14.4', 'Regulation of Stress', '14-4-regulation-of-stress', 31, 'What methods for reducing stress does the section describe? Which of them involve breathing or relaxation, and what is the evidence?', '節はストレスを減らすどんな方法をえがくか。そのうち呼吸やリラックスにかかわるのはどれで、どんな証拠があるか。'),
        qp('ap', 22, RV, 15), qp('psy', 14, CTQ, 15)),
      px: [['What happens to breathing when you are nervous?', 'It becomes fast and shallow, high in the chest.', 'The voice follows.'],
        ['What happens to the voice then?', 'It gets thin, you run out of air and speak faster.', 'Breath shapes voice.'],
        ['In low breathing, what moves when you breathe in?', 'The belly moves out, not the shoulders.', 'The diaphragm moves down.'],
        ['How long should the in-breath be in the exercise?', 'About four counts, through the nose.', 'Then breathe out slowly.'],
        ['What special job does breath have in English?', 'Stressed syllables need a strong push of air, and long sentences need planned pauses.', 'Rhythm needs air.'],
        ['What often sounds more confident than fast, perfect grammar?', 'Short sentences with calm breaths.', 'One idea per breath.']],
      pxj: [['緊張すると呼吸はどうなるか。', '胸の高いところで速く浅くなる。', '声もそれにつづく。'],
        ['そのとき声はどうなるか。', '細くなり、息が足りなくなり、速く話してしまう。', '息が声を形づくる。'],
        ['低い呼吸で吸うとき、何が動くか。', '肩でなく、おなかが前に出る。', '横隔膜が下がる。'],
        ['練習で吸う息はどれくらいか。', '鼻から約4つ数える。', 'そのあとゆっくり吐く。'],
        ['英語で息には何の特別な役目があるか。', '強い音節には強い息のおし出しが、長い文には計画した間がいる。', 'リズムには空気がいる。'],
        ['速く完ぺきな文法より、自信があるように聞こえることが多いのは何か。', 'おちついた息で言う短い文。', '1つの息に1つの考え。']]
    },
    lln9: {
      w: ['Most people match the spiky shape with "kiki," whose sharp k and i sounds seem to fit sharp edges.',
        'Saussure argued that nothing in a word’s sound naturally connects it to its meaning, which is why languages use different words.',
        'Both are true: most vocabulary is arbitrary, yet some sound–meaning links are felt similarly by many people.'],
      wj: ['多くの人は、とがった形を「キキ」と結びつける。k と i のするどい音がとがった角に合うように感じられる。',
        'ソシュールは、語の音には意味と自然に結びつくものはないと論じた。だから言語ごとにちがう語を使う。',
        'どちらも正しい。語いのほとんどは恣意的だが、多くの人が同じように感じる音と意味の結びつきもある。'],
      q: [['Why did researchers want to test the bouba–kiki effect with people who do not use the Latin alphabet?', 'To check whether the effect comes from the shapes of the letters K and B rather than from the sounds themselves', ['Because the effect only works in English', 'Because other alphabets have no letters', 'Because they wanted to prove Saussure right'], 'Rule out the spelling explanation.'],
        ['A company is naming a new, very fizzy lemon drink. Using the bouba–kiki idea, which name would most people expect to taste sharper?', '"Zikki," because sharp consonants and the i vowel feel sharp to many people', ['"Bomoo," because round sounds feel sharp', 'Either name, because sounds never carry feeling', '"Lulu," because l sounds feel spiky'], 'Sound symbolism in naming.']],
      qj: [['研究者が、ラテン文字を使わない人でブーバ・キキ効果をためしたかったのはなぜ？', '効果が音そのものでなく、K や B の文字の形から来ていないかを確かめるため', ['効果は英語でしか起きないから', 'ほかの文字には字がないから', 'ソシュールが正しいと証明したかったから'], 'つづりの説明をとりのぞく。'],
        ['ある会社が、とても炭酸の強いレモンの飲み物に名前をつけます。ブーバ・キキの考えから、多くの人がよりするどい味を予想するのはどちらの名前？', '「ジッキ」。するどい子音と i の母音は、多くの人にするどく感じられるから', ['「ボムー」。丸い音はするどく感じられるから', 'どちらでも。音は気持ちを運ばないから', '「ルル」。l の音はとがって感じられるから'], '名づけの中の音の象徴。']],
      x: [['A 2022 online study tested bouba and kiki with speakers of 25 languages from nine language families, using ten writing systems. People who read Roman scripts were only slightly more likely to show the effect. What is the best conclusion?', 'The effect is mainly about sounds and shapes, not about the look of the letters, and it appears across many cultures', ['The effect exists only among English speakers', 'The effect is caused entirely by the letter K', 'The study proves every word in every language is sound-symbolic'], 'Robust across cultures and scripts.'],
        ['In Plato’s dialogue Cratylus, one speaker argues that names belong to things by nature, and another that names are set by custom and agreement. Which side does Saussure’s idea of the arbitrary sign support, and what does bouba–kiki add?', 'Saussure supports custom and agreement; bouba–kiki shows that some natural sound–meaning links also exist', ['Saussure supports nature; bouba–kiki shows all names are custom', 'Both support nature only', 'Neither topic is about names'], 'An old debate with a modern answer.']],
      xj: [['2022年のオンライン研究は、9つの語族の25言語の話し手で、10の文字体系を使ってブーバとキキをためしました。ローマ字を読む人は、効果を示す見こみがわずかに高いだけでした。いちばんよい結論は？', '効果はおもに音と形の問題で、文字の見た目の問題ではなく、多くの文化に現れる', ['効果は英語を話す人にしかない', '効果はすべて K という字が原因', 'すべての言語のすべての語に音の象徴があると証明した'], '文化と文字をこえて強い。'],
        ['プラトンの対話篇『クラテュロス』では、ひとりは名前は本来ものにそなわると論じ、もうひとりは名前は習わしと取り決めで決まると論じます。ソシュールの恣意的な記号の考えはどちら側を支え、ブーバ・キキは何を足す？', 'ソシュールは習わしと取り決めを支え、ブーバ・キキは自然な音と意味の結びつきもいくらかあることを示す', ['ソシュールは本来説を支え、ブーバ・キキはすべての名前が習わしだと示す', 'どちらも本来説だけを支える', 'どちらも名前についての話ではない'], '古い論争への今の答え。']],
      f: { tr: 'Run a mini bouba–kiki test. Draw one round and one spiky shape, and invent two pairs of new words (for example, "maluma/takete" and your own pair). Ask at least five people, ideally including someone who speaks another language, which word fits which shape, and why. Write five sentences on your results, the reasons people gave, and whether your results fit the 2022 study.',
        trj: '小さなブーバ・キキのテストをする。丸い形ととがった形を1つずつ描き、新しい語の組を2つ作る（たとえば「マルマ／タケテ」と自分の組）。少なくとも5人に、できればほかの言語を話す人もふくめ、どの語がどの形に合うか、なぜかを聞く。結果・人があげた理由・2022年の研究に合うかを5文で書く。',
        tm: 'I drew a cloud-like shape and a star-like shape and used two pairs: "maluma/takete" and my own "lomu/kitsi." I asked seven people: four Korean speakers, two Japanese speakers and one English speaker. Six of seven matched "takete" with the star, and all seven matched "kitsi" with the star. When I asked why, people said "kitsi" sounds "short and sharp," and "lomu" sounds "soft, like a pillow"; nobody mentioned spelling, and one person said she imagined the shape of her mouth. My small result fits the 2022 study, which found the effect across 25 languages and many writing systems, although seven people is far too few to prove anything.',
        tmj: '雲のような形と星のような形を描き、「マルマ／タケテ」と自分で作った「ロム／キツィ」の2組を使った。7人に聞いた。韓国語の話し手4人、日本語の話し手2人、英語の話し手1人。7人中6人が「タケテ」を星に、7人全員が「キツィ」を星に結びつけた。理由を聞くと、「キツィ」は「短くてするどい」、「ロム」は「まくらのようにやわらかい」と言い、つづりにふれた人はいなかった。口の形を思いうかべたと言った人もいた。小さな結果だが、25言語と多くの文字体系で効果を見つけた2022年の研究に合う。ただし7人では何も証明できない。',
        refs: ['Aleksandra Ćwiek et al., "The bouba/kiki effect is robust across cultures and writing systems," Philosophical Transactions of the Royal Society B 377 (2022)', 'Wolfgang Köhler, Gestalt Psychology (1929)', 'Ferdinand de Saussure, Course in General Linguistics (1916)', 'Otto Jespersen, Language (1922), Chapter XX', 'Plato, Cratylus'] },
      ...RD(src('Aleksandra Ćwiek et al., "The bouba/kiki effect is robust across cultures and writing systems," Philosophical Transactions of the Royal Society B 377 (2022)', 'チュヴィエクら「ブーバ・キキ効果は文化と文字体系をこえて強い」英国王立協会紀要B 377（2022年、英語）', PMC('PMC8591387'), 40,
          'Why did the researchers test speakers of many languages and writing systems? How did they check whether letter shapes caused the effect? Which result surprised you?', '研究者はなぜ多くの言語と文字体系の話し手をためしたのか。文字の形が効果の原因かどうかをどう確かめたか。どの結果におどろいたか。'),
        JE('Chapter XX "Sound Symbolism"', '20章「音の象徴」', 59,
          'Which sounds does Jespersen link with smallness, and which with large or heavy things? List five of his examples. Does he think sound symbolism disproves the arbitrariness of words?', 'イェスペルセンは、どの音を小ささと、どの音を大きく重いものと結びつけるか。彼の例を5つ書き出す。音の象徴が語の恣意性をくつがえすと考えているか。'),
        src('Plato, Cratylus (tr. Benjamin Jowett), opening of the dialogue', 'プラトン『クラテュロス』（ジャウエット訳）対話の始まり（英語）', GB(1616), 17,
          'State the two positions of Cratylus and Hermogenes in your own words. Which one is closer to Saussure? Which one is closer to bouba–kiki?', 'クラテュロスとヘルモゲネスの2つの立場を自分のことばで書く。どちらがソシュールに近いか。どちらがブーバ・キキに近いか。'),
        tb('psy', '5.6', 'Gestalt Principles of Perception', '5-6-gestalt-principles-of-perception', 6, 'What did Gestalt psychologists like Köhler study? How do our minds group what we see and hear into wholes?', 'ケーラーのようなゲシュタルト心理学者は何を調べたか。わたしたちの心は、見るものや聞くものを、どうまとまりにするか。')),
      px: [['Which shape do most people call "kiki"?', 'The spiky one.', 'The round one is "bouba."'],
        ['About what share chose this way in the 2001 study?', 'About 95 percent.', 'Later studies across languages found similar results.'],
        ['Who noticed a similar effect in 1929?', 'The psychologist Wolfgang Köhler.', 'With other made-up words.'],
        ['What did Saussure say about sound and meaning?', 'Their link is mostly arbitrary.', 'Like "dog" and its many translations.'],
        ['Give evidence for arbitrariness.', 'Different languages use completely different words for the same thing.', 'Nothing in "dog" looks like a dog.'],
        ['How can both ideas be true?', 'Most words are arbitrary, but some sounds carry feeling.', 'Sharp sounds can feel sharp.']],
      pxj: [['多くの人が「キキ」とよぶのはどちらの形か。', 'とがった形。', '丸いほうは「ブーバ」。'],
        ['2001年の研究で、そう選んだのはおよそどれくらいか。', '約95パーセント。', 'その後、多くの言語でも似た結果。'],
        ['1929年に似た効果に気づいたのはだれか。', '心理学者ヴォルフガング・ケーラー。', 'ほかの作った語で。'],
        ['ソシュールは音と意味について何と言ったか。', 'そのつながりはほとんど恣意的だ。', '"dog" とその多くの訳のように。'],
        ['恣意性の証拠をあげる。', '同じものに、言語ごとにまったくちがう語を使う。', '"dog" には犬に似たところはない。'],
        ['2つの考えがどちらも正しいのはどうしてか。', 'ほとんどの語は恣意的だが、気持ちを運ぶ音もある。', 'するどい音はするどく感じられる。']]
    },
    lln10: {
      w: ['Writing with thousands of Chinese characters took years to learn, so most ordinary people could not read or write.',
        'Each basic consonant letter is a small picture of the speech organs, such as the tongue or lips, making that sound.',
        'Adding a stroke marks a stronger, aspirated version of the same place of sound, so related sounds look related.'],
      wj: ['何千もの漢字を使う書きことばは学ぶのに何年もかかったので、多くのふつうの人は読み書きができなかった。',
        '基本の子音の字は、その音を出すときの舌やくちびるなど、発音器官の小さな絵である。',
        '画を足すと、同じ場所で出す、より強い息をともなう音を示すので、関係のある音が関係のある形に見える。'],
      q: [['Why do linguists call Hangul a "featural" writing system, not just an alphabet?', 'Its letter shapes show features of how sounds are made, such as the place of the tongue and extra breath', ['Because it uses pictures of animals', 'Because each letter is a whole word', 'Because it was copied from Latin letters'], 'Shapes encode phonetic features.'],
        ['A teacher has one hour to teach adults who have never seen Hangul how to read "ㄱ, ㅋ, ㄲ." Which approach uses the design idea of Hangul best?', 'Show ㄱ as the tongue shape, then explain that an added stroke means more breath and a doubled letter means a tense sound', ['Make them memorize the three letters as unrelated pictures', 'Teach only the Chinese characters first', 'Skip the shapes and teach spelling rules only'], 'Teach the system, not a list.']],
      qj: [['言語学者が、ハングルを単なるアルファベットでなく「素性文字」とよぶのはなぜ？', '字の形が、舌の位置や息の強さなど、音の出し方の特徴を示すから', ['動物の絵を使うから', '1つの字が1つの語だから', 'ラテン文字を写したから'], '形が音の特徴を表す。'],
        ['ハングルを見たことのない大人に、1時間で「ㄱ・ㅋ・ㄲ」の読み方を教える先生がいます。ハングルの設計の考えをいちばん生かすやり方は？', 'ㄱ を舌の形として見せ、画を足すと息が強くなり、字を重ねると力の入った音になると説明する', ['3つの字を関係のない絵として暗記させる', '先に漢字だけを教える', '形はとばして、つづりのきまりだけを教える'], '一覧でなく、しくみを教える。']],
      x: [['Homer Hulbert, an American teacher in Korea, wrote in 1906 that the Hangul consonants "are all simplifications of the Thibetan consonants." But the explanation book published with the alphabet in 1446, found again in 1940, says the basic consonants show the shapes of the speech organs. How should a reader treat Hulbert’s claim today?', 'As an older theory from before the 1446 explanation was rediscovered, which the original document does not support', ['As proven fact, because Hulbert lived in Korea', 'As proof that Hangul came from Latin', 'As the official explanation of King Sejong'], 'Check claims against primary documents.'],
        ['Hulbert also wrote that the educated class refused the new alphabet and "relegated" it to women, so its benefit to the people was delayed. Which question best tests his claim?', 'What evidence shows who actually read and wrote Hangul in the following centuries, and in what kinds of texts?', ['Was Hulbert a famous writer?', 'Did Hulbert like Korea?', 'How many pages does his book have?'], 'Ask for evidence, not reputation.']],
      xj: [['韓国にいたアメリカ人教師ホーマー・ハルバートは1906年に、ハングルの子音は「すべてチベット文字の子音を簡単にしたもの」だと書きました。しかし、1446年に文字とともに出た解説書（1940年に再発見）は、基本の子音は発音器官の形を表すと言います。ハルバートの主張を今どう読むべき？', '1446年の解説書が再発見される前の古い説で、もとの文書は支えていない', ['韓国に住んでいたのだから証明された事実', 'ハングルがラテン文字から来た証拠', '世宗大王の公式の説明'], '主張をもとの文書で確かめる。'],
        ['ハルバートは、教育のある層が新しい文字を受け入れず、女性のものに「追いやった」ので、民の役に立つのがおくれたとも書きました。彼の主張をいちばんよくためす問いは？', 'その後の何百年、だれがじっさいにハングルを読み書きし、どんな種類の文書があったかを示す証拠は何か', ['ハルバートは有名な作家だったか', 'ハルバートは韓国が好きだったか', '彼の本は何ページあるか'], '評判でなく証拠を問う。']],
      f: { tr: 'Design three new letters for sounds in a language you know, following Hangul’s logic: one basic letter that pictures the mouth or tongue, one with an added stroke for a stronger sound, and one variation of your choice. Draw them, explain the logic in four sentences, and ask a friend to guess which sound each letter stands for before you explain.',
        trj: 'ハングルの考え方にならい、知っている言語の音のための新しい字を3つ作る。口や舌の絵になる基本の字1つ、より強い音のために画を足した字1つ、自分で選んだ変化の字1つ。描いて、しくみを4文で説明し、説明する前に、それぞれの字がどの音かを友だちに当ててもらう。',
        tm: 'I designed letters for the English sounds f, v and th. For f, I drew a short horizontal line with a small curve under it, picturing the upper teeth resting on the lower lip. For v, which is made in the same place but with voice, I added a small wavy stroke on the right to show the vibrating vocal cords. For th, I drew the same line with the tongue tip poking between, as a small dot between two lines. My friend guessed f correctly from the teeth-and-lip picture, and once I told her the wavy stroke meant "voice," she guessed v at once, which shows how much easier a featural system is to learn than random shapes.',
        tmj: '英語の f・v・th の字を作った。f には、上の歯が下くちびるに乗る様子として、短い横線とその下の小さな曲線を描いた。v は同じ場所で声をともなって出すので、ふるえる声帯を示す小さな波の線を右に足した。th は同じ線のあいだから舌先がのぞく様子として、2本の線のあいだに小さな点を描いた。友だちは歯とくちびるの絵から f を当て、波の線が「声」だと教えるとすぐ v を当てた。素性文字がでたらめな形よりどれほど学びやすいかがわかる。',
        refs: ['Hunminjeongeum Haerye (1446)', 'Homer B. Hulbert, The Passing of Korea (1906), Chapter VI', 'OpenStax, World History Volume 1, 12.3 Border States: Sogdiana, Korea, and Japan'] },
      ...RD(src('Homer B. Hulbert, The Passing of Korea (1906), Chapter VI "The Golden Age of Korea and the Japanese Invasion"', 'ホーマー・ハルバート『韓国の滅亡』（1906年）6章「韓国の黄金時代と日本の侵略」（英語）', 'https://archive.org/details/passingkorea00hulb', 39,
          'What does Hulbert say about the creation of the alphabet and its origin? Why, in his view, did it not spread quickly? Which of his claims can you check against the lecture, and which not?', 'ハルバートは文字の誕生とその起こりについて何と言うか。彼の考えでは、なぜすぐに広まらなかったのか。彼の主張のどれが講で確かめられ、どれが確かめられないか。'),
        tb('wh1', '12.3', 'Border States: Sogdiana, Korea, and Japan', '12-3-border-states-sogdiana-korea-and-japan', 34, 'How did Chinese writing and learning shape early Korea? What does the section say about the role of scholars and the state?', '漢字と学問は、初期の韓国をどう形づくったか。学者と国の役割について、節は何と言うか。'),
        qp('wh1', 12, CY, 15), qp('wh1', 12, AR, 15)),
      px: [['When was Hangul created and published?', 'Created in 1443, published in 1446.', 'By King Sejong and his scholars.'],
        ['What does Hunminjeongeum mean?', '"The correct sounds for teaching the people."', 'Its original name.'],
        ['Why could most Koreans not read before Hangul?', 'Writing used thousands of Chinese characters.', 'Too many to learn.'],
        ['What does ㄴ picture?', 'The tongue touching the ridge behind the teeth.', 'The n sound.'],
        ['What are the vowels built from?', 'A dot for heaven, a flat line for earth and a standing line for a person.', 'Three basic shapes.'],
        ['How fast did the original book say people could learn it?', 'A clever person in a morning, anyone in ten days.', 'Designed for everyone.']],
      pxj: [['ハングルはいつ作られ、出されたか。', '1443年に作られ、1446年に出された。', '世宗大王と学者たちによって。'],
        ['訓民正音とはどういう意味か。', '「民を教える正しい音」。', 'もとの名前。'],
        ['ハングルの前、多くの韓国人が読めなかったのはなぜか。', '書きことばに何千もの漢字を使っていたから。', '学ぶには多すぎた。'],
        ['ㄴ は何の絵か。', '歯のうしろの歯ぐきに舌がつく形。', 'n の音。'],
        ['母音は何から作られているか。', '天を表す点、地を表す横線、人を表す縦線。', '3つの基本の形。'],
        ['もとの本は、どれくらいで覚えられると言ったか。', 'かしこい人は朝のうちに、だれでも10日で。', 'みんなのために作られた。']]
    },
    lln11: {
      w: ['On the surface the letter is all praise, but leaving out everything about philosophy sends the real message.',
        'Grice argued that talk works because speakers and listeners cooperate, expecting each other to be informative, truthful, relevant and clear.',
        'An implicature is what a speaker means beyond the literal words, worked out from the situation and those shared expectations.'],
      wj: ['表面ではほめことばばかりだが、哲学についてすべてを書かないことが、ほんとうの知らせになる。',
        'グライスは、話し手と聞き手が協力し、たがいに十分な情報・本当のこと・関係のあること・わかりやすさを期待するから会話が成り立つと論じた。',
        '含意とは、話し手がことばの文字どおりの意味をこえて伝えるもので、場面と共有の期待から読みとられる。'],
      q: [['Why do listeners search for a hidden meaning when a speaker seems to break a conversational expectation?', 'They assume the speaker is still cooperating, so the "break" must be on purpose and carry a message', ['Because they think the speaker is lying', 'Because grammar requires it', 'Because hidden meanings are always rude'], 'Cooperation is assumed even when it seems broken.'],
        ['You ask a coworker, "How was the new restaurant?" and she answers, "Well, the parking was easy." What is the most likely implicature?', 'The food or service was not very good, since she mentions only something unimportant', ['The restaurant was excellent in every way', 'She did not go to the restaurant', 'The parking lot was the best part of the city'], 'Saying too little carries meaning.']],
      qj: [['話し手が会話の期待をやぶるように見えるとき、聞き手がかくれた意味をさがすのはなぜ？', '話し手がなお協力していると考えるので、その「やぶれ」はわざとで、知らせを運んでいるはずだと考えるから', ['話し手がうそをついていると思うから', '文法がそうさせるから', 'かくれた意味はいつも失礼だから'], 'やぶれたように見えても、協力が前提。'],
        ['同僚に「新しいレストランどうだった？」と聞くと、「まあ、駐車は楽だったよ」と答えました。いちばんありそうな含意は？', '料理やサービスはあまりよくなかった。大事でないことしか言わないから', ['レストランはどこから見ても最高だった', 'レストランに行かなかった', 'その駐車場が町でいちばんよかった'], '言わないことが意味を運ぶ。']],
      x: [['Steven Pinker and colleagues asked why people use indirect speech, such as "Would you like to come up and see my etchings?" or a veiled bribe, "Is there some way we could take care of this here?" What is their main answer?', 'Indirect speech lets a speaker make an offer while keeping deniability, so a refusal does not openly damage the relationship', ['Indirect speech is always more polite and never strategic', 'People use it because they do not know the direct words', 'It is used only in writing'], 'Plausible deniability.'],
        ['Humpty Dumpty tells Alice, "When I use a word, it means just what I choose it to mean—neither more nor less," and says "glory" means "a nice knock-down argument." Why does this fail as communication, in Grice’s terms?', 'Meaning depends on shared expectations; a private meaning the listener cannot work out breaks the cooperation that conversation needs', ['Because "glory" is a difficult word', 'Because Humpty Dumpty speaks too slowly', 'It does not fail; any word can mean anything privately and still communicate'], 'Meaning is public, not private.']],
      xj: [['スティーブン・ピンカーらは、人がなぜ遠回しな言い方を使うのかを問いました。たとえば「上の部屋でわたしの版画を見ない？」や、遠回しなわいろの「ここで何とか片づける方法はありませんか？」です。彼らの主な答えは？', '遠回しな言い方なら、申し出をしながら「そういう意味ではない」と言える余地を残せるので、ことわられても関係をおおっぴらにこわさない', ['遠回しな言い方はいつもていねいなだけで、計算はない', '直接のことばを知らないから使う', '書きことばでしか使わない'], 'ことわられても言いのがれできる。'],
        ['ハンプティ・ダンプティはアリスに「わたしが語を使えば、それはわたしが選んだ意味になる。それ以上でも以下でもない」と言い、"glory" は「みごとな言い負かし」の意味だと言います。グライスの言葉でいうと、これが伝え合いとして失敗するのはなぜ？', '意味は共有の期待による。聞き手が読みとれない自分だけの意味は、会話に必要な協力をこわす', ['"glory" はむずかしい語だから', 'ハンプティ・ダンプティはゆっくり話しすぎるから', '失敗しない。どの語も自分だけの意味で伝わる'], '意味は自分だけのものでなく、共有のもの。']],
      f: { tr: 'For one day, collect five indirect sentences you hear or read (in any language), such as hints, polite requests or vague answers. For each, write the literal meaning, the implied meaning, and which of Grice’s expectations (enough information, truth, relevance, clarity) seems to be broken on purpose. Finish with two sentences on why the speaker chose to be indirect.',
        trj: '1日、聞いたり読んだりした遠回しな文を5つ集める（どの言語でもよい）。ほのめかし、ていねいなたのみ、あいまいな答えなど。それぞれについて、文字どおりの意味、ほのめかされた意味、グライスのどの期待（十分な情報・本当のこと・関係・わかりやすさ）がわざとやぶられているかを書く。最後に、話し手が遠回しにした理由を2文で書く。',
        tm: 'My first example was my roommate saying, "The trash is getting full." Literally it is a fact, but it implies "please take out the trash"; it seems to break relevance, since I had not asked about the trash. Second, a teacher wrote on my essay, "Interesting choice of topic," which says too little about quality and implies the essay was weak. Third, a shop sign said, "We appreciate your patience," which implies "there will be a wait." In all five cases the speakers chose indirect forms to avoid sounding bossy or harsh. As Pinker and colleagues argue, indirectness let them send a message while keeping the relationship comfortable.',
        tmj: '1つめは、ルームメイトの「ごみがいっぱいになってきたね」。文字どおりには事実だが、「ごみを出して」とほのめかしている。ごみのことは聞いていないので、関係の期待をやぶるように見える。2つめは、先生がわたしの作文に書いた「おもしろい題材の選び方だね」。質についてほとんど言わず、作文が弱いとほのめかす。3つめは、店の「ご辛抱に感謝します」という札で、「待ち時間がある」とほのめかす。5つすべてで、話し手はえらそうに、またはきつく聞こえないよう遠回しを選んだ。ピンカーらが論じるように、遠回しにすることで、関係を気まずくせずに知らせを送れた。',
        refs: ['Steven Pinker, Martin A. Nowak and James J. Lee, "The logic of indirect speech," PNAS 105 (2008)', 'H. P. Grice, "Logic and Conversation" (1975)', 'Lewis Carroll, Through the Looking-Glass (1871), Chapter VI', 'OpenStax, Introduction to Philosophy, 5.4'] },
      ...RD(src('Steven Pinker, Martin A. Nowak and James J. Lee, "The logic of indirect speech," PNAS 105 (2008)', 'ピンカー、ノワク、リー「遠回しな言い方の論理」PNAS 105（2008年、英語）', PMC('PMC2242675'), 35,
          'What puzzle about indirect speech do the authors start from? List their examples (bribes, threats, invitations). How do they explain why people use indirect speech even when everyone understands it?', '著者は遠回しな言い方のどんななぞから始めるか。例（わいろ・おどし・さそい）を書き出す。だれもがわかるのに、なぜ人は遠回しな言い方を使うのかを、どう説明するか。'),
        src('Lewis Carroll, Through the Looking-Glass (1871), Chapter VI "Humpty Dumpty"', 'ルイス・キャロル『鏡の国のアリス』（1871年）6章「ハンプティ・ダンプティ」（英語）', GB(12), 25,
          'Copy Humpty Dumpty’s sentence about choosing what words mean. How does Alice react? Which of Grice’s expectations does Humpty Dumpty break, and is it on purpose?', '語の意味を選ぶことについてのハンプティ・ダンプティの文を写す。アリスはどう反応するか。ハンプティ・ダンプティはグライスのどの期待をやぶり、それはわざとか。'),
        tb('an', '6.4', 'Performativity and Ritual', '6-4-performativity-and-ritual', 13, 'What is a performative utterance? Give an example where saying something is doing something, and connect it to pragmatics.', '遂行的な発話とは何か。言うことがすることになる例をあげ、語用論とつなげる。'),
        tb('phil', '5.4', 'Types of Inferences', '5-4-types-of-inferences', 28, 'What is the difference between deductive, inductive and abductive inference? Which kind does a listener use to work out an implicature?', '演繹・帰納・アブダクションの推論のちがいは何か。聞き手が含意を読みとるのに使うのはどの種類か。'),
        qp('phil', 5, RV, 15)),
      px: [['What does the letter about Mr. X really mean?', 'He is not a good philosopher.', 'Praise that says nothing relevant.'],
        ['Who used this example?', 'The philosopher Paul Grice, in the 1970s.', 'In his work on conversation.'],
        ['What did Grice say conversation runs on?', 'Cooperation and shared expectations.', 'Informative, true, relevant, clear.'],
        ['What do listeners do when an expectation seems broken?', 'They look for a hidden meaning.', 'They assume cooperation.'],
        ['What is an implicature?', 'Meaning beyond the literal words.', 'Part of pragmatics.'],
        ['Why is "Can you pass the salt?" a request?', 'Asking about ability would be irrelevant at the table, so the listener reads it as a request.', 'Context decides.']],
      pxj: [['X 氏についての推薦状は、ほんとうは何を意味するか。', '彼はよい哲学者ではない。', '関係のあることを何も言わないほめことば。'],
        ['この例を使ったのはだれか。', '1970年代の哲学者ポール・グライス。', '会話についての研究で。'],
        ['グライスは会話が何で成り立つと言ったか。', '協力と共有の期待。', '十分な情報・本当・関係・わかりやすさ。'],
        ['期待がやぶられたように見えるとき、聞き手は何をするか。', 'かくれた意味をさがす。', '協力を前提にする。'],
        ['含意とは何か。', '文字どおりのことばをこえた意味。', '語用論の一部。'],
        ['「塩をとってもらえますか」がたのみになるのはなぜか。', '食卓で能力を聞くのは関係がないので、聞き手はたのみと読むから。', '場面が決める。']]
    },
    lln12: {
      w: ['Older Guugu Yimithirr speakers locate things with fixed compass directions instead of directions relative to the body.',
        'Since every description needs north, south, east or west, speakers must keep track of their orientation all the time.',
        'The weaker view says language does not lock thought but makes some distinctions habitual, so they become easier to notice.'],
      wj: ['年上のグーグ・イミディル語の話し手は、体を基準にした方向でなく、決まった東西南北で物の場所を言う。',
        'どの説明にも東西南北が要るので、話し手はいつも自分の向きを知っていなければならない。',
        '弱い考えでは、ことばは考えをしばるのではなく、ある区別を習慣にするので、それに気づきやすくなる。'],
      q: [['Why do many linguists reject the strong version of the idea that language shapes thought?', 'People can think about things their language has no word for, and they can learn new concepts and languages', ['Because language has no effect on anything', 'Because only one language exists', 'Because thinking happens without a brain'], 'Weak effect, not a prison.'],
        ['Imagine an experiment: Guugu Yimithirr speakers and Dutch speakers see three toys in a row, then are turned 180 degrees and asked to rebuild the row "the same." What result would support the weaker idea?', 'Guugu Yimithirr speakers keep the compass order, while Dutch speakers keep the left-right order', ['Both groups make random rows', 'Both groups refuse to do the task', 'Only Dutch speakers can remember three toys'], 'Language trains habits of attention.']],
      qj: [['多くの言語学者が、ことばが考えを形づくるという考えの強い版を受け入れないのはなぜ？', '人は自分の言語に語がないことも考えられ、新しい考えや言語も学べるから', ['ことばは何にも影響しないから', '言語は1つしかないから', '考えは脳なしで起きるから'], '弱い影響で、牢屋ではない。'],
        ['こんな実験を考えます。グーグ・イミディル語とオランダ語の話し手が一列の3つのおもちゃを見て、180度向きを変えられてから「同じに」並べ直すよう言われます。弱い考えを支える結果は？', 'グーグ・イミディル語の話し手は東西南北の順を保ち、オランダ語の話し手は左右の順を保つ', ['どちらのグループもでたらめに並べる', 'どちらのグループもやらない', 'オランダ語の話し手しか3つのおもちゃを覚えられない'], 'ことばは注意の習慣をきたえる。']],
      x: [['James Cook wrote in 1770 at the Endeavour River that among the animals was one "called by the Natives Kangooroo, or Kanguru." Later linguists found the word gangurru in Guugu Yimithirr, naming one kind of large kangaroo. What does this show about word borrowing?', 'A word from one local language can spread worldwide through contact and become the general name for a whole group of animals', ['English invented the word kangaroo', 'Guugu Yimithirr borrowed the word from English', 'Cook’s journal has no value for linguists'], 'Contact spreads words, sometimes with new meanings.'],
        ['Cook’s journal also describes a quarrel when local men wanted some of the turtles the ship’s crew had caught, and a later editor added that, in the local view, the turtle "belonged to them." What lesson does this offer for reading historical sources about other cultures?', 'Outsiders’ records show their own point of view, so we should ask how the local people might have understood the same events', ['Historical sources are always neutral', 'Only the editor’s note is reliable', 'Local people had no point of view'], 'Read for perspective.']],
      xj: [['ジェームズ・クックは1770年、エンデバー川で、動物の中に「土地の人にカングールー、またはカングルとよばれる」ものがいると書きました。のちの言語学者は、グーグ・イミディル語に、大型のカンガルーの一種を表す gangurru という語を見つけました。これは語の借用について何を示す？', 'ある土地の言語の語が、接触をとおして世界に広がり、動物のなかま全体の一般の名前になることがある', ['英語がカンガルーという語を作った', 'グーグ・イミディル語が英語からその語を借りた', 'クックの日誌は言語学者には価値がない'], '接触は語を広げ、ときに意味も変える。'],
        ['クックの日誌には、船の乗組員がとったウミガメの一部を土地の男たちがほしがって、もめごとになったこともえがかれ、のちの編者は、土地の人の見方ではウミガメは「彼らのものだった」と注を足しました。ほかの文化についての歴史の資料を読むとき、ここから何を学べる？', 'よそから来た人の記録はその人の見方を示すので、土地の人が同じできごとをどう理解したかを問うべきだ', ['歴史の資料はいつも中立', '編者の注だけが信頼できる', '土地の人には見方がなかった'], '視点を読む。']],
      f: { tr: 'For one day, try to describe locations without "left" and "right," using compass directions or landmarks instead (for example, "the pen is on the north side of the desk"). Check a compass app as needed. At the end of the day, write five sentences: how often you had to check, whether you started to notice directions without checking, and what this suggests about how language trains attention.',
        trj: '1日、「左」「右」を使わず、東西南北や目じるしで場所を言ってみる（たとえば「ペンは机の北側にある」）。必要ならコンパスのアプリで確かめる。1日のおわりに5文で書く：何回確かめなければならなかったか、確かめずに方向に気づくようになったか、ことばが注意をどうきたえるかについて何がわかるか。',
        tm: 'In the morning I checked my compass app about every ten minutes, because I had no idea which way my desk faced. By lunch I had learned that the window in my room faces south, so I could work out other directions from it. In the afternoon, when I walked to the station, I noticed for the first time that the sun was in the southwest and the main road runs east to west. I still made mistakes, especially indoors in a new building. The experience suggests that language does not make us unable to notice directions, but having to talk about them every day trains us to keep track, just as Haviland and Levinson found with Guugu Yimithirr speakers.',
        tmj: '朝は、机がどちらを向いているかまったくわからず、10分ごとにコンパスのアプリを見た。昼までに、部屋の窓が南向きだとわかり、そこからほかの方向を考えられるようになった。午後、駅まで歩いたとき、太陽が南西にあり、大通りが東西に走っていることにはじめて気づいた。新しい建物の中ではとくにまだまちがえた。この体験から、ことばのせいで方向に気づけなくなるのではないが、毎日それについて話さなければならないと、方向を追う力がきたえられることがわかる。ハビランドとレビンソンがグーグ・イミディル語の話し手で見つけたとおりだ。',
        refs: ['Captain Cook’s Journal During His First Voyage Round the World (1768–71), July–August 1770', 'John B. Haviland, "Guugu Yimithirr cardinal directions," Ethos 26 (1998)', 'Stephen C. Levinson, Space in Language and Cognition (2003)', 'Edward Sapir, Language (1921), Chapter X', 'OpenStax, Introduction to Sociology 3e, 3.2'] },
      ...RD(src('Captain Cook’s Journal During His First Voyage Round the World (1768–71), entries for July 1770 to early August 1770 at the Endeavour River', '『クック船長の第1回世界周航日誌』（1768〜71年）1770年7月〜8月はじめ、エンデバー川の記録（英語）', GB(8106), 49,
          'How do the meetings between the crew and the local people develop over these weeks? Find the passage about the "Kangooroo." What does Cook record, and what does he not understand?', 'この数週間で、乗組員と土地の人の出会いはどう進むか。「カングールー」の箇所を見つける。クックは何を記録し、何がわかっていないか。'),
        SA('Chapter X "Language, Race and Culture"', '10章「言語・人種・文化」', 36,
          'Does Sapir think language, race and culture always go together? Give one of his examples. How does his view compare with the "weak" idea that language trains attention?', 'サピアは、言語・人種・文化がいつもいっしょだと考えるか。彼の例を1つあげる。彼の考えは、ことばが注意をきたえるという「弱い」考えとくらべてどうか。'),
        tb('soc', '3.2', 'Elements of Culture', '3-2-elements-of-culture', 27, 'How does the section explain the Sapir–Whorf hypothesis? What examples does it give, and how strongly does it state the idea?', '節はサピア＝ウォーフの仮説をどう説明するか。どんな例をあげ、どれくらい強く述べているか。'),
        qp('soc', 3, 'section-quiz', 15)),
      px: [['Where is Guugu Yimithirr spoken?', 'In Hopevale, in northeastern Australia.', 'Mostly by older speakers.'],
        ['How do its speakers describe locations?', 'With compass directions, not left and right.', '"An ant on your southern leg."'],
        ['What must speakers always know?', 'Which way they are facing.', 'Even indoors.'],
        ['Name two researchers who studied this.', 'John Haviland and Stephen Levinson.', 'They found an "inner compass."'],
        ['What weaker idea do many linguists accept?', 'Language trains our attention.', 'Not a prison for thought.'],
        ['Which English word comes from Guugu Yimithirr?', '"Kangaroo."', 'Recorded by Cook’s crew in 1770.']],
      pxj: [['グーグ・イミディル語はどこで話されているか。', 'オーストラリア北東部のホープベール。', 'おもに年上の話し手。'],
        ['話し手は場所をどう言うか。', '左右でなく東西南北で。', '「南の足にアリがいる」。'],
        ['話し手がいつも知っていなければならないことは。', '自分がどちらを向いているか。', '建物の中でも。'],
        ['これを研究した人を2人あげる。', 'ジョン・ハビランドとスティーブン・レビンソン。', '「内なるコンパス」を見つけた。'],
        ['多くの言語学者が受け入れる弱い考えは。', 'ことばは注意をきたえる。', '考えの牢屋ではない。'],
        ['グーグ・イミディル語から来た英語の語は。', '"kangaroo"。', '1770年にクックの一行が記録した。']]
    },
    lln8: {
      w: ['Jones saw that Sanskrit shared too many words and grammar endings with Latin and Greek for the likeness to be chance.',
        'He proposed a lost common ancestor, the idea behind the Indo-European family.',
        'Sound changes are regular, so matching patterns across many words show relatedness better than a few similar words.'],
      wj: ['ジョーンズは、サンスクリットがラテン語やギリシャ語と、偶然とは言えないほど多くの語と文法の語尾を共有していると見た。',
        '彼は、失われた共通の祖先を考えた。これがインド・ヨーロッパ語族の考えのもとである。',
        '音の変化は規則的なので、多くの語にわたって形が合うことのほうが、少しの似た語より親族関係をよく示す。'],
      q: [['Why are a few similar-sounding words not enough to prove two languages are related?', 'Similar words can come from chance or borrowing, but regular sound correspondences across many basic words are hard to explain any other way', ['Because similar words always prove relation', 'Because languages never borrow words', 'Because only grammar matters, never words'], 'Regularity, not resemblance.'],
        ['Suppose you find that language A has p where language B has f in twenty basic words (like "father/pater"), and the pattern has few exceptions. What is the best conclusion?', 'The two languages are probably related through a regular sound change from a common ancestor', ['Language B borrowed all twenty words yesterday', 'The match is pure coincidence', 'The languages must be the same language'], 'Systematic correspondences.']],
      qj: [['似た音の語が少しあるだけでは、2つの言語が親族だと証明するのに足りないのはなぜ？', '似た語は偶然や借用でも生まれるが、多くの基本語にわたる規則的な音の対応は、ほかに説明しにくいから', ['似た語はいつも親族関係を証明するから', '言語はけっして語を借りないから', '語は大事でなく、文法だけが大事だから'], '似ていることでなく、規則性。'],
        ['言語Aに p があるところで、言語Bには f があることが、20の基本語（"father/pater" のように）で見つかり、例外もほとんどないとします。いちばんよい結論は？', '2つの言語は、共通の祖先からの規則的な音の変化で、おそらく親族である', ['言語Bがきのう20語をすべて借りた', 'ただの偶然', '2つは同じ言語にちがいない'], '体系的な対応。']],
      x: [['Max Müller wrote that as early as 1778, Nathaniel Halhed was "astonished to find this similitude of Sanskrit words with those of Persian and Arabic, and even of Latin and Greek." Why is Jones, not Halhed, usually remembered as the discoverer?', 'Jones went further by proposing a common source and pointing to grammar, not only words', ['Halhed never existed', 'Jones studied only Latin', 'Halhed said the languages were unrelated'], 'An explanation, not just an observation.'],
        ['Otto Jespersen’s 1922 book dates Jones’s famous words to 1796, but Jones gave the speech in 1786. What should a careful student do when two sources disagree on a date?', 'Check a primary source or a reliable reference, and note the error rather than copying either date blindly', ['Always trust the older book', 'Average the two dates', 'Ignore dates, because they never matter'], 'Even great scholars make errors.']],
      xj: [['マックス・ミュラーは、早くも1778年にナサニエル・ハルヘッドが「サンスクリットの語が、ペルシャ語やアラビア語、さらにはラテン語やギリシャ語の語と似ていることにおどろいた」と書きました。それでも、ふつう発見者としてハルヘッドでなくジョーンズが覚えられているのはなぜ？', 'ジョーンズは語だけでなく文法も指摘し、共通のみなもとを考えるところまで進んだから', ['ハルヘッドは実在しなかったから', 'ジョーンズはラテン語しか学ばなかったから', 'ハルヘッドは言語が無関係だと言ったから'], '観察だけでなく説明。'],
        ['オットー・イェスペルセンの1922年の本は、ジョーンズの有名なことばを1796年としていますが、ジョーンズが講演したのは1786年です。2つの資料の年がくいちがうとき、注意深い学生は何をすべき？', 'もとの資料や信頼できる参考書で確かめ、どちらかの年をうのみに写さず、まちがいを書きとめる', ['いつも古い本を信じる', '2つの年の平均をとる', '年は大事でないので無視する'], '大学者もまちがえる。']],
      f: { tr: 'Make a mini comparison table. Choose five basic words (for example, mother, three, new, night, name) and find them in English, German, Spanish or Italian, Russian and Hindi or Persian (use a dictionary). Add Korean and Japanese. Mark the regular similarities you can see, and write five sentences about which languages seem related, which do not, and why five words are not enough to be sure.',
        trj: '小さなくらべ表を作る。基本の語を5つ選び（たとえば mother・three・new・night・name）、英語・ドイツ語・スペイン語かイタリア語・ロシア語・ヒンディー語かペルシャ語で調べる（辞書を使う）。韓国語と日本語も足す。見える規則的な似かたに印をつけ、どの言語が親族らしく、どれがそうでないか、なぜ5語では確かと言えないかを5文で書く。',
        tm: 'I compared mother, three, new, night and name. In English, German, Spanish, Russian and Persian, the words are clearly alike: "three, drei, tres, tri, se," "new, neu, nuevo, novyi, now," "name, Name, nombre, imya, nām." The patterns are regular: night is "Nacht" in German and "noche" in Spanish, showing a regular link between English gh, German ch and Spanish ch. Korean (eomeoni, set, sae, bam, ireum) and Japanese (haha, mittsu, atarashii, yoru, namae) do not fit the pattern, although Japanese "namae" looks a little like "name," which is probably chance. Five words cannot prove anything, because chance and borrowing can produce a few look-alikes; linguists need hundreds of words and regular sound laws.',
        tmj: 'mother・three・new・night・name をくらべた。英語・ドイツ語・スペイン語・ロシア語・ペルシャ語では、語がはっきり似ている。「three, drei, tres, tri, se」「new, neu, nuevo, novyi, now」「name, Name, nombre, imya, nām」。形は規則的で、night はドイツ語で "Nacht"、スペイン語で "noche" となり、英語の gh・ドイツ語の ch・スペイン語の ch のあいだに規則的なつながりがある。韓国語（어머니・셋・새・밤・이름）と日本語（はは・みっつ・あたらしい・よる・なまえ）は形に合わない。日本語の「なまえ」は "name" に少し似ているが、たぶん偶然だ。偶然や借用でも少しの似た語は生まれるので、5語では何も証明できない。言語学者には何百もの語と規則的な音の法則が要る。',
        refs: ['Sir William Jones, "The Third Anniversary Discourse," Asiatic Society, Calcutta (1786)', 'F. Max Müller, Lectures on the Science of Language (1861), Lecture IV', 'Otto Jespersen, Language (1922), Chapter II', 'Edward Sapir, Language (1921), Chapter VIII', 'OpenStax, World History Volume 1, 5.4'] },
      ...RD(JE('Chapter II, § 1 "Introduction. Sanskrit" and § 5 "The Sound Shift"', '2章1節「はじめに：サンスクリット」と5節「音の推移」', 21,
          'Who before Jones noticed the similarity of Sanskrit and Latin, according to Jespersen? What is the "sound shift" (Grimm’s law)? Give two examples. Check the date Jespersen gives for Jones.', 'イェスペルセンによれば、ジョーンズより前に、サンスクリットとラテン語の似かたに気づいたのはだれか。「音の推移」（グリムの法則）とは何か。例を2つあげる。イェスペルセンがジョーンズにつける年を確かめる。'),
        src('F. Max Müller, Lectures on the Science of Language (1861), Lecture IV, from "We have thus seen how the existence of the Sanskrit language…" to the end', 'マックス・ミュラー『言語学講義』（1861年）第4講「こうしてサンスクリットの存在が…」から最後まで（英語）', GB(32856), 16,
          'Which members of the Asiatic Society does Müller name? Copy Halhed’s remark of 1778. How does Müller describe the effect of the discovery on European scholars?', 'ミュラーはアジア協会のどの会員の名をあげるか。1778年のハルヘッドのことばを写す。ミュラーは、この発見がヨーロッパの学者にあたえた影響をどうえがくか。'),
        SA('Chapter VIII "Language as a Historical Product: Phonetic Law"', '8章「歴史の産物としての言語：音の法則」', 55,
          'What does Sapir mean by "phonetic law"? Why are sound changes regular? Write down one example he uses from English and German.', 'サピアのいう「音の法則」とは何か。音の変化はなぜ規則的なのか。彼が英語とドイツ語から使う例を1つ書きとめる。'),
        tb('wh1', '5.4', 'Vedic India to the Fall of the Maurya Empire', '5-4-vedic-india-to-the-fall-of-the-maurya-empire', 32, 'Who were the Indo-Aryans, and what does the section say about Sanskrit and the Vedas? How do historians use language as evidence for migration?', 'インド・アーリア人とはだれか。節はサンスクリットとヴェーダについて何と言うか。歴史家は移動の証拠としてことばをどう使うか。'),
        qp('wh1', 5, CY, 15)),
      px: [['Who gave the famous speech, and when?', 'William Jones, in 1786, in Calcutta.', 'A British judge in India.'],
        ['What did Jones compare?', 'Sanskrit with Latin and Greek.', 'Words and grammar endings.'],
        ['Give the word "mother" in three languages.', 'Sanskrit mātṛ, Latin mater, German Mutter.', 'Too alike to be chance.'],
        ['What did Jones suggest?', 'A common ancestor that perhaps no longer exists.', 'Later named Indo-European.'],
        ['How do linguists rebuild the ancestor?', 'By comparing regular sound changes.', 'Like biologists comparing species.'],
        ['How is Korean often classified?', 'As part of a small family of its own, with Jeju as a close relative.', 'Not Indo-European.']],
      pxj: [['有名な講演をしたのはだれで、いつか。', '1786年、カルカッタのウィリアム・ジョーンズ。', 'インドにいたイギリスの裁判官。'],
        ['ジョーンズは何をくらべたか。', 'サンスクリットとラテン語・ギリシャ語。', '語と文法の語尾。'],
        ['「母」を3つの言語で言う。', 'サンスクリット mātṛ、ラテン語 mater、ドイツ語 Mutter。', '偶然とは言えないほど似ている。'],
        ['ジョーンズは何を考えたか。', 'もう存在しないかもしれない共通の祖先。', 'のちにインド・ヨーロッパ語族とよばれた。'],
        ['言語学者は祖先をどう組み立て直すか。', '規則的な音の変化をくらべて。', '生物学者が種をくらべるように。'],
        ['韓国語はよくどう分類されるか。', '済州語を近い親族とする、小さな独自の語族。', 'インド・ヨーロッパ語族ではない。']]
    },
    lln13: {
      w: ['"Nice" comes from Latin nescius, "not knowing," so its first English sense was foolish or silly.',
        '"Silly" moved from "blessed" to "innocent" to "weak" and finally to "foolish," the opposite direction from "nice."',
        'Linguists see change as normal adaptation, the same process that turned Latin into Spanish, French and Italian.'],
      wj: ['"nice" はラテン語の nescius「知らない」から来たので、英語での最初の意味は、おろかな、ばかな、だった。',
        '"silly" は「祝福された」から「無邪気な」「弱い」へ、そして最後に「おろかな」へと、"nice" と逆の方向に動いた。',
        '言語学者は、変化を、ラテン語をスペイン語・フランス語・イタリア語に変えたのと同じ、ふつうの適応と見る。'],
      q: [['Why do linguists say a dictionary "records" rather than "freezes" a language?', 'Dictionaries are built from evidence of how people use words, and they are updated as usage changes', ['Because dictionaries forbid new words', 'Because dictionaries never change', 'Because people must follow every dictionary entry'], 'Description again.'],
        ['A teenager uses "literally" to mean "very" ("I literally died laughing"), and an older relative says this ruins English. How would a linguist respond?', 'Words often shift toward emphasis over time; this is a normal change, though some listeners may dislike it in formal writing', ['The relative is right: English is dying', 'The teenager has invented a new language', 'Words never change meaning'], 'Intensifiers wear out and shift.']],
      qj: [['言語学者が、辞書は言語を「こおらせる」のでなく「記録する」と言うのはなぜ？', '辞書は人が語をどう使うかの証拠から作られ、使い方が変わると改められるから', ['辞書は新しい語を禁止するから', '辞書はけっして変わらないから', '人は辞書のすべての項目にしたがわなければならないから'], 'ここでも記述。'],
        ['10代の子が "literally" を「とても」の意味で使う（"I literally died laughing"）と、年上の親せきがこれは英語をだめにすると言います。言語学者ならどう答える？', '語は時とともに強調の意味へずれることがよくあり、ふつうの変化だ。ただ、かたい文章ではいやがる読み手もいる', ['親せきが正しい。英語は死にかけている', '10代の子が新しい言語を作った', '語は意味を変えない'], '強めのことばはすりへって、ずれる。']],
      x: [['Richard Trench wrote in 1851 that some words carry "the slime of the serpent’s trail," for example that "prude" once meant virtuous and now means a woman with false modesty, and he blamed the change on moral corruption. How would a modern linguist view his explanation?', 'The change is real and well described, but blaming moral decline is a value judgment that linguists today would not accept as an explanation', ['Trench is right that meaning change proves moral decline', 'The word "prude" never changed', 'Linguists never study word history'], 'Describe, do not moralize.'],
        ['Otto Jespersen asked in 1922 whether language change is "progress or decay," and he argued that many modern changes, such as losing complex endings, made languages more efficient. What does his question show about the debate?', 'The fear that change means decay is old, and scholars have long argued that change can be neutral or even an improvement', ['Everyone in 1922 agreed language was decaying', 'Jespersen thought all change was bad', 'Languages stopped changing in 1922'], 'An old worry, an old answer.']],
      xj: [['リチャード・トレンチは1851年に、ある語には「へびのはったあとのぬめり」がついていると書きました。たとえば "prude" はかつて「貞淑な」の意味だったのが、今は「上品ぶる女性」の意味になったとし、その変化を道徳の堕落のせいにしました。今の言語学者は彼の説明をどう見る？', '変化はほんとうでよく記述されているが、道徳の低下のせいにするのは価値判断で、今の言語学者は説明として受け入れない', ['意味の変化が道徳の低下を証明するというトレンチが正しい', '"prude" は変わっていない', '言語学者は語の歴史を研究しない'], '記述し、説教しない。'],
        ['オットー・イェスペルセンは1922年に、言語の変化は「進歩か衰退か」と問い、複雑な語尾が消えるなど多くの今の変化が言語をより能率的にしたと論じました。彼の問いは、この論争について何を示す？', '変化は衰退だという心配は古く、学者は昔から、変化は中立か、むしろよくなることもあると論じてきた', ['1922年にはだれもが言語は衰えていると考えた', 'イェスペルセンはすべての変化を悪いと考えた', '言語は1922年に変わるのをやめた'], '古い心配と、古い答え。']],
      f: { tr: 'Pick three words in your own language whose meaning has changed within living memory (ask an older relative if you can). For each, write the old meaning, the new meaning, a likely reason (technology, politeness, humor, borrowing) and whether the change "spread" from a particular group. End with two sentences on whether the change made the language worse, better or neither, and why.',
        trj: '自分の言語で、今生きている人の記憶のうちに意味が変わった語を3つ選ぶ（できれば年上の親せきに聞く）。それぞれ、前の意味、新しい意味、ありそうな理由（技術・ていねいさ・ユーモア・借用）、ある集団から「広がった」かを書く。最後に、変化で言語が悪くなったか、よくなったか、どちらでもないか、その理由を2文で書く。',
        tm: 'I chose three Korean words. "대박" used to mean a huge success, like a big catch, but now young people use it as an all-purpose "wow," which spread from online slang and TV. "Cloud" (클라우드) used to mean only the sky’s clouds, but now it also means online file storage, a change driven by technology. "선생님" originally meant a teacher, but people now also use it to address doctors, older strangers and many professionals, out of politeness. My grandmother says the slang use of "대박" sounds childish, but none of these changes broke the language. They made it more flexible for new situations, which is exactly what Jespersen argued.',
        tmj: '韓国語の語を3つ選んだ。「대박」は大もうけ、大当たりの意味だったが、今は若い人が何にでも使う「すごい」になり、ネットの言い方とテレビから広がった。「クラウド（클라우드）」は空の雲だけだったが、今はネットのファイル置き場の意味もあり、技術による変化だ。「선생님」はもともと先生の意味だったが、今は、ていねいさから、医者や年上の知らない人、多くの専門職へのよびかけにも使う。祖母は「대박」の若者の使い方は子どもっぽいと言うが、どの変化も言語をこわしていない。新しい場面に合わせて、言語をより柔軟にした。まさにイェスペルセンが論じたことだ。',
        refs: ['Richard Chenevix Trench, On the Study of Words (1851), Lecture III', 'Otto Jespersen, Language (1922), Chapter XVII "Progress or Decay?"', 'Edward Sapir, Language (1921), Chapter VII "Drift"', 'OpenStax, Introduction to Sociology 3e, 3.3'] },
      ...RD(src('Richard Chenevix Trench, On the Study of Words (1851), Lecture III, from "But I observed just now that there are also words bearing on them the slime of the serpent’s trail" to the end of that argument', 'リチャード・トレンチ『ことばの研究』（1851年）第3講「へびのはったあとのぬめりがついた語もある」から、その議論のおわりまで（英語）', GB(6480), 18,
          'List three words whose history Trench tells, with their old and new meanings (look for "prude" and "silly"). How does he explain the changes? Which parts are good evidence, and which are his moral opinion?', 'トレンチが歴史を語る語を3つ、前の意味と新しい意味とともに書き出す（"prude" と "silly" をさがす）。変化をどう説明するか。どこがよい証拠で、どこが彼の道徳の意見か。'),
        JE('Chapter XVII "Progress or Decay?", §§ 1–5', '17章「進歩か衰退か」1〜5節', 28,
          'Why did many 19th-century scholars think modern languages were decaying? What is Jespersen’s "final answer," and what evidence does he use?', '19世紀の多くの学者は、なぜ今の言語が衰えていると考えたのか。イェスペルセンの「最後の答え」は何で、どんな証拠を使うか。'),
        SA('Chapter VII "Language as a Historical Product: Drift"', '7章「歴史の産物としての言語：流れ（ドリフト）」', 68,
          'What does Sapir mean by "drift"? Explain his example of "whom" in English. Why does he say language "moves down time in a current of its own making"?', 'サピアのいう「流れ（ドリフト）」とは何か。英語の "whom" の例を説明する。なぜ言語は「自分で作る流れにのって時を下る」と言うのか。'),
        tb('soc', '3.3', 'High, Low, Pop, Sub, Counter-culture and Cultural Change', '3-3-high-low-pop-sub-counter-culture-and-cultural-change', 13, 'How does cultural change happen, according to the section (innovation, diffusion, cultural lag)? Apply one idea to a change in language.', '節によれば、文化の変化はどう起きるか（発明・伝播・文化の遅れ）。考えを1つ、ことばの変化に当てはめる。'),
        qp('soc', 3, 'short-answer', 15)),
      px: [['What did "nice" mean around 1300?', 'Foolish or silly.', 'From Latin nescius, "not knowing."'],
        ['When did "nice" come to mean pleasant and kind?', 'By the 1700s.', 'After shy, fussy and delicate.'],
        ['What did the ancestor of "silly" mean in Old English?', 'Happy or blessed.', 'Then innocent, weak, foolish.'],
        ['Name two causes of meaning change.', 'Any two of jokes, politeness, new technology, contact with other languages.', 'Change has many drivers.'],
        ['Give an example from computers.', '"Cloud" or "mouse."', 'Old words, new meanings.'],
        ['Why is change not decay?', 'Latin changed into Spanish, French and Italian, and nobody calls those broken Latin.', 'Change is adaptation.']],
      pxj: [['1300年ごろ "nice" は何の意味だったか。', 'おろかな、ばかな。', 'ラテン語 nescius「知らない」から。'],
        ['"nice" が「感じのよい、親切な」の意味になったのはいつごろか。', '1700年代までに。', '内気な・気むずかしい・繊細な、をへて。'],
        ['"silly" の祖先は古英語で何の意味だったか。', '幸せな、祝福された。', 'そのあと無邪気な・弱い・おろかな。'],
        ['意味の変化の原因を2つあげる。', 'じょうだん・ていねいさ・新しい技術・ほかの言語との接触のうち2つ。', '変化を動かすものは多い。'],
        ['コンピューターの例をあげる。', '"cloud" や "mouse"。', '古い語に新しい意味。'],
        ['変化が衰退でないのはなぜか。', 'ラテン語はスペイン語・フランス語・イタリア語に変わったが、だれもそれをこわれたラテン語とよばない。', '変化は適応。']]
    },
    lln14: {
      w: ['Ben-Yehuda wanted Hebrew, then used mostly for prayer, study and writing, to become an everyday spoken language again.',
        'When children learn a larger language for school and work and stop using the home language, it loses its next generation.',
        'UNESCO classed Jejueo as critically endangered in 2010 because few young people speak it.'],
      wj: ['ベン・イェフダは、おもに祈り・学問・書きことばに使われていたヘブライ語を、ふたたびふだんの話しことばにしたかった。',
        '子どもが学校や仕事のために大きな言語を学び、家のことばを使わなくなると、そのことばは次の世代を失う。',
        'ユネスコは2010年、話す若い人が少ないので、済州語を「極めて深刻な危機」にあると分類した。'],
      q: [['Why was having children grow up speaking Hebrew at home so important for its revival?', 'A language lives when it is passed to children as a first language; without new native speakers, it stays a written or ritual language', ['Because adults cannot learn languages', 'Because dictionaries are not useful', 'Because only children can read'], 'Intergenerational transmission.'],
        ['A small town wants to keep its local dialect alive. Which plan best follows the lesson of Hebrew and Jeju?', 'Give children real reasons to use it every day, such as preschool classes, family programs and local media, not only recordings in a museum', ['Record the oldest speakers and then stop', 'Ban the national language in the town', 'Wait until only a few speakers are left'], 'Use beats archive.']],
      qj: [['ヘブライ語の復活に、子どもが家でヘブライ語を話して育つことがそれほど大事だったのはなぜ？', 'ことばは第一言語として子どもに受けつがれると生きる。新しい母語話者がいなければ、書きことばや儀式のことばのままだから', ['大人はことばを学べないから', '辞書は役に立たないから', '子どもしか読めないから'], '世代から世代への受けわたし。'],
        ['小さな町が、地元の方言を生かしつづけたいと考えています。ヘブライ語と済州語の教訓にいちばん合う計画は？', '博物館の録音だけでなく、保育の時間・家族向けの催し・地元のメディアなど、子どもが毎日使うほんとうの理由を作る', ['いちばん年上の話し手を録音して、それでやめる', '町で国の言語を禁止する', '話し手が数人になるまで待つ'], '保管より使うこと。']],
      x: [['In The Jewish State (1896), Theodor Herzl asked, "Who amongst us has a sufficient acquaintance with Hebrew to ask for a railway ticket in that language?" and expected each person to keep their own language. What does the later history of Hebrew show about predictions like his?', 'Even well-informed people can misjudge language change: within a few decades, Hebrew became an everyday language with native speakers', ['Herzl was right that nobody would ever speak Hebrew', 'Hebrew was already everyone’s home language in 1896', 'Railway tickets cannot be bought in any language'], 'Language futures are hard to predict.'],
        ['Louis Lipsky’s introduction to an English edition of The Jewish State says that in Herzl’s time "the reborn Hebrew was becoming an all-pervading influence," with Hebrew schools and journals. Why is it useful to read this alongside Herzl’s own words?', 'It shows that Herzl’s view was not the only one at the time, so one author’s opinion should be checked against the wider situation', ['It proves Herzl never wrote the book', 'It shows Hebrew schools did not exist', 'It means introductions are always more reliable than authors'], 'Context corrects a single voice.'],
        ['Edward Sapir wrote that languages, like cultures, are "rarely sufficient unto themselves," and that borrowing between them is normal. How might this help a community reviving a language?', 'Borrowing or creating words for modern things is natural, so a revived language can adapt without being "impure"', ['A revived language must never borrow any word', 'Borrowing means the language is already dead', 'Only English borrows words'], 'Contact is normal for living languages.']],
      xj: [['『ユダヤ人国家』（1896年）で、テオドール・ヘルツルは「われわれのうち、ヘブライ語で鉄道の切符を買えるほどそれを知っている者がいるだろうか」と書き、一人ひとりが自分の言語を保つと考えました。のちのヘブライ語の歴史は、彼のような予想について何を示す？', 'よく知る人でも、ことばの変化を見あやまることがある。数十年のうちに、ヘブライ語は母語話者のいるふだんのことばになった', ['だれもヘブライ語を話さないというヘルツルが正しかった', '1896年にはヘブライ語はもうみんなの家のことばだった', '鉄道の切符はどの言語でも買えない'], 'ことばの未来は予想しにくい。'],
        ['『ユダヤ人国家』の英語版につけたルイス・リプスキーのまえがきは、ヘルツルの時代に「よみがえったヘブライ語が、すみずみまで影響を広げつつあった」と書き、ヘブライ語の学校や雑誌があったと言います。これをヘルツル自身のことばとならべて読むのが役に立つのはなぜ？', 'ヘルツルの見方が当時の唯一の見方ではなかったことがわかり、ひとりの著者の意見をもっと広い状況で確かめるべきだとわかるから', ['ヘルツルが本を書かなかった証拠だから', 'ヘブライ語の学校がなかったことを示すから', 'まえがきはいつも著者より信頼できるから'], '背景がひとりの声を正す。'],
        ['エドワード・サピアは、言語は文化と同じく「それだけで足りることはまれ」で、言語どうしの借用はふつうのことだと書きました。これは、ことばをよみがえらせる共同体をどう助けうる？', '今のもののために語を借りたり作ったりするのは自然なので、よみがえったことばは「不純」にならずに適応できる', ['よみがえったことばはけっして語を借りてはいけない', '借用は、ことばがもう死んでいることを意味する', '英語だけが語を借りる'], '生きたことばにとって接触はふつう。']],
      f: { tr: 'Find one endangered language or dialect connected to your region or family (for example, Jejueo, Ainu, or a local dialect). Learn five words or phrases from a reliable source or a speaker, and find out who still speaks it and what is being done to support it. Write a short plan (five to six sentences) for one realistic action a school or town could take, and explain why it might work, using the Hebrew case.',
        trj: '自分の地域や家族につながる、危機にあることばや方言を1つ見つける（済州語、アイヌ語、地元の方言など）。信頼できる資料か話し手から語や言い回しを5つ学び、今だれが話していて、支えるために何が行われているかを調べる。学校や町ができる現実的な行動を1つ、短い計画（5〜6文）にし、ヘブライ語の例を使って、なぜうまくいくかもしれないかを説明する。',
        tm: 'I chose Jejueo, the language of Jeju Island, which UNESCO listed as critically endangered in 2010. I learned five expressions, such as "혼저 옵서예" (welcome, please come in) and "고맙수다" (thank you). Most fluent speakers are elderly, and children mostly speak standard Korean. Some schools and local groups offer Jejueo classes, and there are dictionaries and recordings. My plan is a weekly "grandparent hour" at elementary schools, where elderly speakers tell stories and play games only in Jejueo. Like Ben-Yehuda’s home and the early Hebrew schools, this gives children a real, warm reason to use the language with people, not only to study it from books.',
        tmj: '済州島のことば、済州語を選んだ。ユネスコが2010年に「極めて深刻な危機」とした言語だ。「혼저 옵서예」（ようこそ、どうぞお入りください）や「고맙수다」（ありがとう）など、5つの表現を学んだ。流ちょうな話し手のほとんどはお年よりで、子どもはおもに標準の韓国語を話す。済州語の教室を開く学校や地元の団体があり、辞書や録音もある。わたしの計画は、小学校で週に1回の「おじいちゃん・おばあちゃんの時間」を開き、お年よりが済州語だけで昔話をしたりゲームをしたりすること。ベン・イェフダの家や初期のヘブライ語の学校のように、本で学ぶだけでなく、人とことばを使う、ほんとうのあたたかい理由を子どもにあたえる。',
        refs: ['Theodor Herzl, The Jewish State (1896), section "Language", with the introduction by Louis Lipsky', 'Edward Sapir, Language (1921), Chapter IX', 'UNESCO, Atlas of the World’s Languages in Danger (2010)', 'OpenStax, Introduction to Anthropology, 6.5 Language and Power', 'OpenStax, World History Volume 2, 7.4'] },
      ...RD(src('Theodor Herzl, The Jewish State (1896; English edition with an introduction by Louis Lipsky), the introduction’s pages on "the reborn Hebrew" and the section "Language"', 'テオドール・ヘルツル『ユダヤ人国家』（1896年。ルイス・リプスキーのまえがきつき英語版）まえがきの「よみがえったヘブライ語」の部分と「言語」の節（英語）', GB(25282), 11,
          'Copy Herzl’s sentence about the railway ticket. What language situation did he expect in the new state? How does Lipsky’s introduction judge Herzl’s view of Hebrew?', '鉄道の切符についてのヘルツルの文を写す。彼は新しい国でどんな言語の様子を予想したか。リプスキーのまえがきは、ヘルツルのヘブライ語の見方をどう評価するか。'),
        SA('Chapter IX "How Languages Influence Each Other"', '9章「言語はたがいにどう影響しあうか」', 38,
          'Which kinds of influence does Sapir describe (words, sounds, grammar)? Why does he think borrowing words is easier than borrowing grammar? Give one of his examples.', 'サピアは、どんな種類の影響（語・音・文法）をえがくか。語を借りるほうが文法を借りるよりやさしいと考えるのはなぜか。彼の例を1つあげる。'),
        tb('an', '6.5', 'Language and Power', '6-5-language-and-power', 30, 'How are language shift, endangerment and revitalization explained in the section? What role do schools, governments and power play?', '節は、言語の乗りかえ・危機・再活性化をどう説明するか。学校・政府・力はどんな役割をはたすか。'),
        tb('wh2', '7.4', 'Nationalism, Liberalism, Conservatism, and the Political Order', '7-4-nationalism-liberalism-conservatism-and-the-political-order', 23, 'How did 19th-century nationalism link language with the nation? Give one example from the section and connect it to the Hebrew revival.', '19世紀のナショナリズムは、ことばと国をどう結びつけたか。節から例を1つあげ、ヘブライ語の復活とつなげる。'),
        qp('wh2', 7, CY, 15), qp('wh2', 7, AR, 15)),
      px: [['For how long was Hebrew mainly a language of prayer, study and writing?', 'For almost two thousand years.', 'Hardly spoken at home.'],
        ['When did Ben-Yehuda move to Jerusalem?', 'In 1881.', 'With a plan to revive spoken Hebrew.'],
        ['What two things did Ben-Yehuda do?', 'Raised his son speaking only Hebrew, and worked for decades on a large dictionary.', 'Home and words.'],
        ['About how many languages are there, and what share is endangered?', 'About 7,000; roughly 40 percent.', 'Many are at risk.'],
        ['Why do languages become endangered?', 'Children switch to a larger language for school and work.', 'The next generation is lost.'],
        ['Which Korean language did UNESCO list in 2010?', 'The language of Jeju Island, as critically endangered.', 'Jejueo.']],
      pxj: [['ヘブライ語は、どれくらいのあいだ、おもに祈り・学問・書きことばのことばだったか。', '約2000年近く。', '家ではほとんど話されなかった。'],
        ['ベン・イェフダがエルサレムに移ったのはいつか。', '1881年。', '話しことばのヘブライ語をよみがえらせる計画をもって。'],
        ['ベン・イェフダがしたことを2つあげる。', '息子をヘブライ語だけで育て、何十年も大きな辞書にとりくんだ。', '家と語。'],
        ['言語はおよそいくつあり、どれくらいが危機にあるか。', '約7000で、およそ40パーセント。', '多くがあぶない。'],
        ['言語が危機になるのはなぜか。', '子どもが学校や仕事のために大きな言語に乗りかえるから。', '次の世代を失う。'],
        ['ユネスコが2010年に分類した韓国のことばは。', '済州島のことばを「極めて深刻な危機」に。', '済州語。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDQ(ID, ED, pick('q'), pick('qj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
  TW_EDG(ID, ED,
    [null, 'Analyze speech sounds, rhythm and breath in real speech, and use them to sound clearer in a new language',
      'Interpret hidden meaning in context, and compare how writing systems and languages shape attention and reveal family ties',
      'Evaluate how languages change, disappear and come back, and judge what helps a language survive'],
    [null, '実際の話しことばの音・リズム・息を分析し、新しい言語でよりはっきり話すのに使える',
      '文脈のかくれた意味を読みとき、文字やことばが注意をどう形づくり、どう親族関係を示すかをくらべられる',
      'ことばが変わり、消え、よみがえるしくみを評価し、ことばが生きのびるのに何が役立つかを判断できる']);
})();

// 人物・年代を思い出すだけの問いを、中身を問う問いに（2026-12-17 ひびき「人物とか年代はそんな大事ではないことがある。内容が」）。
// 答えが人名・年のものは中身の問いに書きかえ、問いの文に年がついているだけのものは年を消す（年そのものが要点・計算の問いはそのまま）。前の版の学生には前の問い
TW_EDR('lin110', '2027-03', {
  "lln14": {
    2: ["Which language did UNESCO list as critically endangered?","The language of Jeju Island",["English","Modern Hebrew","Spanish"],"UNESCO classed Jejueo as critically endangered in 2010 because few young people speak it."]
  }
}, {
  "lln14": {
    2: ["ユネスコがきわめて深刻な危機にある言語にあげたのは？","済州島のことば",["英語","現代ヘブライ語","スペイン語"],"ユネスコは2010年、話す若い人が少ないので、済州語を「極めて深刻な危機」にあると分類した。"]
  }
});

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('lin110', '2027-03', {
  "lln1": { q: {
    3: "Because only written language really matters, and speech is just a careless copy of the proper written form found in good books",
    4: "Grammar exists only in textbooks and in the standard language, so a dialect is simply a set of mistakes people have learned"
  }, x: {
    0: "People cannot learn a second language as adults, which shows that speech, like walking, is fixed by biology from the day we are born",
    1: "Nothing is wrong: island languages never change, so a language without modern words cannot express modern ideas or complex thoughts at all",
    2: "Only the word \"human,\" since sign languages use the hands instead of the voice and therefore cannot be a real symbolic system at all"
  } },
  "lln2": { q: {
    0: "The n at the end is too quiet, so listeners mishear the first sound.",
    2: "The letters are written wrongly, so the listener imagines a foreign spelling.",
    3: "Because single sounds never matter at all in English, and listeners only pay attention to the melody of a sentence, not to its words or meaning",
    4: "Say only the final d much louder and longer, so that the listener cannot miss it at the end of the word"
  }, x: {
    0: "It only applies to French, so it has nothing to do with English vowels or with the way English is taught to learners today",
    1: "Never practice vowels at all, because your native vowel habits are fixed by adulthood and will not change however much you listen"
  } },
  "lln3": { q: {
    3: "Because they are mistakes in grammar that teachers should correct, since every word must be said in full in proper English speech"
  }, x: {
    0: "That the student is very confident and is trying to lead the interview like a manager",
    1: "Linking happens only in writing, not in speech, so the learner is joining words that native speakers always keep separate in conversation"
  } },
  "lln4": { q: {
    3: "Because it removes the need to pause at all, so the speaker can finish quickly before nerves take over",
    4: "Hold your breath while you speak, so the voice has no moving air and cannot shake at the start of the talk"
  }, x: {
    1: "Talk only while breathing in, so that the passive out-breath is saved for resting between sentences and the throat can stay relaxed"
  } },
  "lln5": { q: {
    3: "Because their teachers taught them the grammar of Spanish in class, and they copied that grammar into the sign language they used",
    4: "Nobody will speak at all, because young children cannot learn a mixed jargon properly"
  }, x: {
    0: "It shows that adults invent all languages, since the twins' parents must have taught them the secret words on purpose",
    1: "Grammar was taught from a textbook to later signers, so they used it more often than those who came early"
  } },
  "lln6": { q: {
    0: "A kind of soft toy that children play with",
    3: "Because the child is copying adults, who also say \"mouses\" when they speak quickly and do not pay attention to the rules",
    4: "Scold the child for every mistake right away, so that the wrong forms do not become a habit that lasts for years"
  }, x: {
    0: "Both come from copying adults, who often use these forms in quick everyday speech",
    1: "Whether the child can read the new word aloud and spell it correctly on paper"
  } },
  "lln7": { q: {
    0: "Read simple words aloud and point to the right picture",
    1: "They lose all their hearing for sounds from other languages for good.",
    2: "Babies cannot learn new sounds after six months, whatever method is used.",
    3: "Because their ears are slowly damaged by everyday noise, so they lose sounds that they hear only rarely",
    4: "Use only written Korean cards and wait until school, since sounds are best learned with letters"
  }, x: {
    0: "Mandarin sounds are much easier than English sounds, so any group could keep them if the sessions were long enough",
    1: "Werker found that babies hear nothing clearly at all before twelve months, so there is no range left to narrow"
  } },
  "lln8": { q: {
    0: "It had no grammar at all, only lists of words.",
    3: "Because languages never borrow words from each other, so any similar words must show a family link, and more evidence is simply not needed at all",
    4: "The match is pure coincidence, since twenty words are too few to show anything about two languages"
  }, x: {
    0: "Halhed never existed; his name was made up much later by historians to tell a better story",
    1: "Average the two dates and use 1791, since the true year is probably somewhere in the middle of the two given years"
  } },
  "lln9": { q: {
    2: "Shapes have no names until people agree on them by vote.",
    3: "Because other alphabets have no letters at all, so those people could only judge the shapes without any writing to confuse them"
  }, x: {
    0: "The effect exists only among English speakers who learned the Latin alphabet, so the other results must all be errors",
    1: "Both support nature only, since all words in every language come from natural links between sounds and meanings"
  } },
  "lln10": { q: {
    0: "To make writing harder for ordinary people, so that only officials could keep records",
    1: "Numbers used for counting the strokes in each letter",
    2: "It becomes a vowel that is written below the line.",
    3: "Because it uses small pictures of animals and everyday objects, so each letter is a little drawing of one whole word",
    4: "Teach only the Chinese characters first, since Hangul letters were copied from them and make sense only after learning them"
  }, x: {
    0: "As proof that Hangul came from Latin letters, since Hulbert lived later than Sejong and therefore knew more sources about it",
    1: "Did Hulbert like Korea and its people, and did he speak Korean well enough to judge its history and its writing?"
  } },
  "lln11": { q: {
    1: "Loud voices and clear, direct orders",
    2: "A kind of sound in the speaker's voice",
    3: "Because grammar requires it, and every sentence has a hidden second meaning that must always be found",
    4: "She did not actually go to the restaurant at all, and only drove past it on the way home"
  }, x: {
    0: "It is used only in writing, so that a speaker can later show the exact words to others and prove that nothing wrong was said",
    1: "Because \"glory\" is a difficult and old-fashioned word, and most listeners today simply do not know its real meaning in the dictionary"
  } },
  "lln12": { q: {
    0: "With colors and the names of the nearby trees",
    3: "Because only one language really exists in the world, and all the others are simply different ways of writing it",
    4: "Both groups make random rows, because three toys are far too few to show any real pattern in the results"
  }, x: {
    0: "English invented the word kangaroo first, and the local language later borrowed it back from the English settlers who arrived on ships",
    1: "Local people had no point of view of their own, so the outsiders' written records are the only fully reliable history that we have"
  } },
  "lln13": { q: {
    3: "Because dictionaries never change once they are printed, so they keep the language exactly as it was",
    4: "Words never change their meaning in a healthy language, so the older relative is right that this new use is simply a mistake"
  }, x: {
    0: "The word \"prude\" never really changed its meaning at all, so the whole story is simply a mistake made by the writer of the old book about words",
    1: "Languages stopped changing in 1922, so the long debate about decay was finally settled for good by his book on English"
  } },
  "lln14": { q: {
    1: "Dictionaries delete them when too few people still use them.",
    2: "English, in some small villages",
    3: "Because only children could read the old religious texts, and the adults had already forgotten how to read the Hebrew letters long before",
    4: "Ban the national language in the town completely, so that everyone is forced to use only the local dialect at school, at work and at home"
  }, x: {
    0: "Railway tickets cannot be bought in any language at all, so Herzl's view about everyday life was correct in the end, as later history showed",
    1: "It proves that Herzl never wrote the book himself, since another writer described a very different situation in exactly the same years",
    2: "Only English borrows words from other languages, so a revived language must stay pure and unchanged in order to survive"
  } }
}, {
  "lln1": { q: {
    0: "どの文が正しくて、どの文がまちがっていて悪いのか、いつも決めること",
    3: "本当に大事なのは書きことばだけで、話しことばは、よい本にある正しい書き方を不注意にまねたものにすぎないから",
    4: "文法は教科書と標準語にしかないので、方言は、人が覚えてしまったまちがいの集まりにすぎない"
  }, x: {
    0: "大人は第二言語をまったく学べないので、話すことも歩くことと同じく、生まれた日から体で決まっていると分かる",
    1: "まちがいはない。英語にはすべての語がそろっていて、語のない言語は新しい考えをあらわせないので、やはり原始的だと言える",
    2: "「人だけの」の部分だけ。手話は声でなく手を使うので、記号のしくみとは言えないから"
  } },
  "lln2": { q: {
    0: "母音が長すぎて、最初の音がそのぶんぼやけてしまうから。",
    2: "つづりの文字がまちがっていて、聞き手が外国の字を思いうかべるから。",
    3: "リズムを直すとつづりも自然に変わり、聞き手は語の文字を思いうかべながら聞くので、正しいつづりの音に聞こえるから",
    4: "どの音節も同じ長さで、最後の d だけをはっきり強く言い、聞きのがされないようにする"
  }, x: {
    0: "今の教え方とはまったく反対で、今では母音の長さはあとの子音とは関係がないと考えられ、どの語でも同じ長さで言うように教えている",
    1: "母音はけっして練習しない。大人になると母語のくせは固まっていて、どれだけ聞いても変わらないから"
  } },
  "lln3": { q: {
    0: "どの語でも同じように声が上がり、すべての語がはっきり分かれて聞こえる。",
    3: "文法のまちがいで、正しい英語ではどの語もいつも全部はっきり言わなければならないから"
  }, x: {
    0: "面接官に命令をして、話を自分の思うとおりに進めようとしているという印象",
    1: "学ぶ人には頭の中の音の型がまったくなく、だから1つ1つの音をばらばらに出すことしかできない"
  } },
  "lln4": { q: {
    3: "長く吐くと、話すときに使う言語が、母語から外国語に自然に切りかわってくれるから",
    4: "声がふるえないように、話しているあいだはずっと息を止めておき、できるだけ速く最後まで一気に言い切る"
  }, x: {
    0: "のどにいたみを感じる。それは、音を出すことが、のどと体にとってもともと悪いことを示している",
    1: "のどだけを使って短く速く吸い、話すあいだは、のどの力で息を強くおし出しつづける"
  } },
  "lln5": { q: {
    3: "先生が教室でスペイン語の文法をていねいに教え、年下の子どもたちがその文法を、手話にそのままうつして使ったから",
    4: "子どもたちはいくつもの言語がまざったことばを覚えられないので、次の世代ではだれも話さなくなる"
  }, x: {
    0: "双子はふつうのことばを学ぶことができないという証拠で、2人だけでいると、人の言語の力がすっかりなくなることを示すから",
    1: "文法は教科書で教えられ、あとの世代のほうが学校の授業でそれをずっと長い時間習ったから"
  } },
  "lln6": { q: {
    0: "本物の英語で、小さな茶色の鳥をさす名前",
    3: "子どもがまわりの大人をまねているから。大人も速く話すときは \"mouses\" と言うことが多い",
    4: "まちがえるたびにすぐにしかり、正しい形で言えるようになるまで、何回も同じ文をくり返させる"
  }, x: {
    0: "どちらも、まわりの大人がふだん速く話すときの言い方を、そのまままねたもの"
  } },
  "lln7": { q: {
    1: "大人と同じように、もう完全な文で話しはじめる。",
    2: "赤ちゃんはどの方法でも新しい音を学べず、大人だけが中国語の音を学べると分かった。",
    3: "毎日の騒音で耳が少しずついたんでいき、めったに聞かない音から順に聞こえなくなるから",
    4: "音は文字といっしょに学ぶのがいちばんなので、学校に入るまで待ち、それから読み書きで教える"
  }, x: {
    0: "中国語の音は英語よりずっとやさしいので、時間さえ長ければ、どのグループでも同じように保てたはずだ"
  } },
  "lln8": { q: {
    0: "文法がまったくなく、語の長い一覧しかなかった。",
    3: "言語はけっしてほかの言語から語を借りないので、似た語があれば親族のしるしで、それ以上の証拠はいらないから",
    4: "20語ではとても少なすぎるので、これはただの偶然の一致だと考えるべきだ"
  }, x: {
    0: "ハルヘッドは実在しない人で、あとで歴史家が話をおもしろくするために作った名前だから",
    1: "いつも古い本のほうを信じて、そこに書かれている年を、そのまま自分のノートやレポートに写す"
  } },
  "lln9": { q: {
    3: "ほかの文字には字の形がまったくないので、文字にまどわされずに形だけを判断できるから",
    4: "どちらの名前でも同じ。音は、気持ちや味のイメージをまったく運ばないものだから"
  } },
  "lln10": { q: {
    0: "中国の文字を使うのをやめて、西洋のラテン文字をそのまままねるため",
    1: "字を書く順番を表す小さな数字",
    2: "線の下に書く、新しい長い母音になる。",
    3: "動物や道具の小さな絵を使い、1つの字が1つの語をまるごと表すから",
    4: "ハングルは漢字から作られたので、先に漢字だけを教え、そのあとで2つの形をくらべさせて覚えさせる"
  }, x: {
    0: "世宗大王が出した公式の説明で、もとの1446年の文書とまったく同じ内容",
    1: "彼の本は何ページあり、何部売れて、どの国で出版され、何語に訳され、どれだけの人に読まれたか"
  } },
  "lln11": { q: {
    2: "声の高さや強さなど、話し手の音の一種",
    3: "文法がそうさせるから。どの文にも、かならずかくれた2つめの意味があり、聞き手はそれを毎回見つけなければならないので",
    4: "レストランにはじっさいには入らず、帰りにその前を車でちょっと通っただけ"
  }, x: {
    0: "遠回しな言い方は書きことばでしか使わない。あとで正確な文をほかの人に見せて、何も悪いことを言っていないと証明できるようにするため",
    1: "\"glory\" はむずかしくて古い語で、今のほとんどの聞き手が辞書の意味を知らないから"
  } },
  "lln12": { q: {
    0: "色や近くの木の名前で",
    1: "今の時刻と、今日の日づけ",
    3: "本当は世界に言語は1つしかなく、ほかはみなその書き方がちがうだけだから",
    4: "どちらのグループも順番をまったく気にせず、でたらめにおもちゃを並べ直してしまう"
  }, x: {
    0: "英語がカンガルーという語を最初に作り、あとで土地の言語が、船で入ってきた英語からその語を借りた",
    1: "歴史の資料はいつも中立で正確なので、それをだれがどんな立場で書いたのかを考える必要は、まったくない"
  } },
  "lln13": { q: {
    4: "健全な言語では語の意味はけっして変わらないので、年上の親せきの言うとおり、この新しい使い方はただのまちがいだ"
  }, x: {
    0: "言語学者は語の歴史をまったく研究しないので、この話についてはそもそも何の意見ももたないし、説明もしない",
    1: "言語は1922年に変わるのをやめたので、衰退についてのこの長い論争は、彼の本で最後に決着がついた"
  } },
  "lln14": { q: {
    1: "使う人が少なくなると、辞書がそのことばを自動的に消してしまうから。",
    3: "子どもしか古い宗教の文書を読めず、大人たちはずっと前に、ヘブライ語の字の読み方を、もうすっかり忘れてしまっていたから",
    4: "町で国の言語を完全に禁止し、学校でも仕事でも家でも、みなが地元の方言しか使えないように、決まりで強制する"
  }, x: {
    0: "鉄道の切符はどの言語でも買えないので、ヘルツルの予想は、ふだんの暮らしについては最後には正しかったと、のちの歴史で分かった",
    1: "同じころに、べつの人がまったくちがう様子を書いているので、ヘルツルがじつは自分でその本を書かなかったという証拠になるから",
    2: "語をほかの言語から借りるのは英語だけなので、よみがえったことばは純粋なまま、何も新しく変えずにいるべきだ"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('lin110', '2027-03', {
  "lln1": {"now":["Someone online says a common phrase is \"wrong\" or \"lazy\" English.","Linguists describe how people really speak instead of judging it. Every dialect still has its own rules, even when it differs from the textbook."],"nowj":["ネットで、よく使われる言い方が「まちがい」「だらしない英語」と言われる。","言語学者は人の実際の話し方を、裁かずに記述する。どの方言にも、教科書とちがっても今も独自の決まりがある。"]},
  "lln5": {"now":["Kids at a new school make up words and gestures that only their group understands.","Deaf children in Nicaragua built a full sign language together. When people meet and need to talk, they still create grammar together."],"nowj":["新しい学校の子どもたちが、仲間だけにわかる言葉や身ぶりを作る。","ニカラグアのろうの子どもたちは、いっしょに完全な手話を作った。人が出会って話す必要があれば、今も文法をいっしょに作り出す。"]},
  "lln6": {"now":["A child says \"I goed\" or \"two mouses\" and an adult smiles.","Such mistakes show the child has learned a rule and applies it to new words. Children still build grammar from patterns, not only by copying."],"nowj":["子どもが「I goed」や「two mouses」と言い、大人がほほえむ。","こうしたまちがいは、子どもが決まりを覚えて新しい単語に使ったことを示す。子どもは今も、まねだけでなくパターンから文法を作る。"]},
  "lln7": {"now":["An adult learner cannot hear the difference between two English sounds that natives find obvious.","Babies hear all sounds but tune to their own language within a year. Early sound tuning still makes some foreign contrasts hard later."],"nowj":["大人の学習者が、ネイティブには明らかな2つの英語の音の差を聞き分けられない。","赤ちゃんはすべての音を聞き分けるが、1年ほどで自分の言葉に合わせる。早いうちの音の調整は今も、のちの外国語の聞き分けを難しくする。"]},
  "lln2": {"now":["Your English word has the right letters, but listeners still say it sounds a bit off.","Small features like a puff of air after p or t change how a sound feels. Native-like speech still depends on details spelling does not show."],"nowj":["英単語のつづりどおりに言っても、聞き手には少しちがって聞こえると言われる。","pやtのあとの息のような小さな特徴が音の感じを変える。ネイティブらしい発音は今も、つづりに出ない細かいところで決まる。"]},
  "lln3": {"now":["In a song or fast conversation, words seem to melt together and you lose track.","Native speakers link words, weaken small words and use melody. Listening practice still works best on connected speech, not single words."],"nowj":["歌や速い会話で、単語が溶け合って聞き取れなくなる。","ネイティブは単語をつなげ、小さな語を弱め、抑揚をつける。聞く練習は今も、単語1つずつより、つながった話し方でするのがいちばん効く。"]},
  "lln4": {"now":["Before a presentation, your voice shakes and goes thin.","Voice rides on breath, and slow, deep breathing steadies it. Speakers and singers still train breathing first to control their voice."],"nowj":["発表の前に、声がふるえて細くなる。","声は息にのり、ゆっくり深い息が声を安定させる。話す人や歌う人は今も、声を整えるためにまず息をきたえる。"]},
  "lln9": {"now":["A brand names a fizzy drink with sharp sounds and a soft pillow with round ones.","Most people match \"kiki\" with spiky shapes and \"bouba\" with round ones. Sounds still carry feelings that marketers use on purpose."],"nowj":["ブランドが炭酸飲料にとがった音の名前を、やわらかい枕に丸い音の名前をつける。","多くの人は「キキ」をとがった形に、「ブーバ」を丸い形に結びつける。音は今も気持ちを運び、広告の人はそれをわざと使う。"]},
  "lln10": {"now":["A foreign visitor learns to read Korean signs in a few hours.","Hangul letters were designed after the shape of the mouth and grouped by sound. A writing system built on how speech works is still easy to learn."],"nowj":["外国から来た人が、数時間でハングルの看板を読めるようになる。","ハングルの字は口の形をもとに作られ、音ごとにまとめられた。話し方のしくみにもとづく文字は今も覚えやすい。"]},
  "lln11": {"now":["A reference for a job applicant says only that they are \"always on time and polite.\"","By saying less than expected, the writer hints at something they won't say outright. Listeners still read meaning between the lines."],"nowj":["求職者の推薦状に「いつも時間を守り、礼儀正しい」としか書いていない。","期待より少なく言うことで、書き手ははっきり言わないことをほのめかす。聞き手は今も、行間から意味を読みとる。"]},
  "lln12": {"now":["A navigation app can say \"turn left\" or \"head north\", and people prefer one over the other.","Some languages use compass directions instead of left and right, and speakers stay oriented. The words we use can still shape what we notice."],"nowj":["ナビアプリは「左に曲がる」とも「北に向かう」とも言え、人によって好みがちがう。","左右でなく東西南北を使う言葉があり、話し手は方角を見失わない。使う言葉は今も、何に気づくかを形づくりうる。"]},
  "lln8": {"now":["You notice that the word for \"mother\" sounds alike in English, Hindi and Persian.","William Jones saw that languages far apart share old roots and grew from one family. Comparing word patterns still reveals history no book records."],"nowj":["「母」という語が英語、ヒンディー語、ペルシャ語で似た音だと気づく。","ウィリアム・ジョーンズは、遠い言葉が古い根っこを共有し、1つの家族から育ったと見ぬいた。語のパターンの比較は今も、記録にない歴史を明らかにする。"]},
  "lln13": {"now":["Words like \"sick\" or \"awesome\" mean something different now than when your parents were young.","\"Nice\" once meant foolish, and meanings drifted over centuries. Word meanings still change with use, so dictionaries keep updating."],"nowj":["「sick」や「awesome」のような語が、親の若いころと今とでちがう意味を持つ。","「nice」はかつて「おろか」という意味で、意味は何世紀もかけて動いた。語の意味は今も使い方で変わるので、辞書は更新を続ける。"]},
  "lln14": {"now":["A community runs classes so children can speak a language their grandparents nearly lost.","Hebrew came back as a home language because families chose to use it daily. A language still survives when children speak it at home."],"nowj":["地域が教室をひらき、祖父母の代で消えかけた言葉を子どもが話せるようにする。","ヘブライ語は、家族が毎日使うことを選んで家の言葉としてよみがえった。言葉は今も、子どもが家で話すときに生き残る。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('lin110', '2027-03', {
  "lln1": {"1":["A friend says \"Nice job!\" after you trip, and you know they mean the opposite. Which layer of language studies this kind of meaning?","Pragmatics",["Phonetics","Syntax","Spelling"],"Pragmatics studies how the same words mean different things in different situations, like \"It is cold in here\" as a request."]},
  "lln5": {"2":["Imagine deaf children with no shared language meeting at a new school and creating one together. What does Nicaraguan Sign Language show about children like these?","They do not only learn language; they also build it.",["They cannot learn new languages.","They need teachers for every word.","They only copy adults."],"The case shows that children are not only learners of a finished language but also builders who create structure."]},
  "lln6": {"1":["A child who has never heard the word \"wug\" says \"two wugs.\" Why could the child not be copying adults?","They had never heard the word before.",["Adults say \"wugs\" every day.","The children were reading a book.","Berko told them the answer."],"Since \"wugs\" never appeared in anything the children heard, saying it shows they applied a rule rather than repeating a memory."],"2":["A three-year-old says \"I goed to the park.\" What does this show?","The child is applying a rule too widely.",["The child cannot learn language.","The child is copying adults.","The child is being lazy."],"\"I goed\" applies the regular past-tense rule to an irregular verb, which shows the child has learned the rule, just too widely."]},
  "lln7": {"2":["Parents want their baby to learn Mandarin sounds. Based on Kuhl's study, what works and what does not?","Babies kept Mandarin sounds through live play, but not through video.",["Video worked better than people.","Babies cannot learn new sounds after six months, whatever method is used.","Only adults can learn Mandarin."],"Kuhl found that live play with a Mandarin speaker kept the babies’ ability, while video and audio alone did not."]},
  "lln2": {"0":["A Korean learner says \"pin,\" but an English listener hears \"bin.\" Why can this happen?","The small puff of air after p is missing.",["The vowel is too long.","The word has no stress.","The n at the end is too quiet, so listeners mishear the first sound."],"In English, p, t and k at the start of a stressed syllable carry a puff of air; without it, listeners may hear b, d or g."],"1":["Mina cannot tell \"bead\" from \"beat\" in a fast conversation. How do listeners mostly hear the difference?","Mostly by the length of the vowel",["Only by the last letter","By how loud the b is","By the speed of the sentence"],"English vowels are longer before voiced consonants like d, and listeners rely on that length more than on the final sound itself."]}
}, {
  "lln1": {"1":["転んだあと友だちが「よくやったね！」と言い、反対の意味だとわかる。こうした意味を研究する言葉の層は？","語用論",["音声学","統語論","つづり"],"語用論は、同じことばが場面によってちがう意味になるしくみを調べる。「ここは寒いね」がたのみごとになるように。"]},
  "lln5": {"2":["共通の言葉のないろうの子どもたちが新しい学校で出会い、いっしょに言葉を作るとする。ニカラグア手話は、こうした子どもについて何を示している？","言語を学ぶだけでなく、作り上げもする。",["新しい言語を学べない。","すべてのことばに先生が必要だ。","大人のまねをするだけだ。"],"この例は、子どもが完成したことばを学ぶだけでなく、しくみを作り出す作り手でもあることを示す。"]},
  "lln6": {"1":["「wug」という語を聞いたことのない子が「two wugs」と言う。その子が大人をまねているはずがないのはなぜ？","そのことばを一度も聞いたことがなかったから。",["大人は毎日「wugs」と言うから。","子どもが本を読んでいたから。","バーコが答えを教えたから。"],"\"wugs\" は子どもたちが聞いたものに一度も出てこないので、それを言うのは記憶をくり返すのでなく、きまりを使ったことを示す。"],"2":["3歳の子が「I goed to the park」と言う。これは何を示している？","決まりを広く使いすぎている。",["言語を学べない。","大人のまねをしている。","なまけている。"],"\"I goed\" は、規則的な過去形のきまりを不規則な動詞に当てはめたもので、きまりを覚えたが、広く使いすぎていることを示す。"]},
  "lln7": {"2":["親が赤ちゃんに中国語の音を身につけさせたい。クールの研究によると、何が効き、何が効かない？","赤ちゃんは、人との遊びでは中国語の音を保ったが、ビデオでは保てなかった。",["ビデオのほうが人よりよかった。","赤ちゃんは新しい音を学べない。","赤ちゃんはどの方法でも新しい音を学べず、大人だけが中国語の音を学べると分かった。"],"クールは、標準中国語の話し手と生で遊ぶと赤ちゃんの力が保たれ、ビデオや音声だけでは保たれないことを見つけた。"]},
  "lln2": {"0":["韓国語話者の学習者が「pin」と言うと、英語の聞き手には「bin」に聞こえる。これはなぜ起こりうる？","p のあとの小さな息の破裂がないから。",["母音が長すぎて、最初の音がそのぶんぼやけてしまうから。","語に強勢がないから。","n が小さすぎるから。"],"英語では、強い音節の初めの p・t・k に息の破裂がつく。それがないと、聞き手には b・d・g に聞こえることがある。"],"1":["ミナは速い会話で「bead」と「beat」を聞き分けられない。聞き手はおもに何でちがいを聞き分ける？","おもに母音の長さで",["最後の文字だけで","b の大きさで","文の速さで"],"英語の母音は d のような有声の子音の前で長くなり、聞き手は最後の音そのものより、その長さにたよって聞きわける。"]}
});
