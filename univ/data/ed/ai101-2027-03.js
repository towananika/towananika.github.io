/* AI 101 人工知能入門 2027年3月版（2026-12-12、授業の物差し「全科目を95%に」の3月版の6つめ。BIO 110 と同じ形）。
   1月版・2月版がなかった科目なので、なぜ・問い・初見・書く課題と講の課題・期末30を1つの版で入れる。
   12月版から変えるもの（学習目標・合格線・本文は同じ。目標の物差しはもう100%なので言いかえない）：
   ・どの問いにも「なぜ」（w / wj）。各講に2問足して5問（q / qj。1問は「なぜ」、1問は初めて見る場面で使う問い）
   ・期末だけの初見の問いを各講2つ（lai1・lai14 は3つ）＝30（x / xj）。期末は30問
   ・ためしてみよう（tr）と見本の答え（tm）、講ごとの原典（refs）
   ・講の課題：📜 原典（Turing 1950・Butler『エレホン』・ダートマスの提案書・McCarthy・Shannon のチェスと英語の近似・Graham・Samuel・
     McCulloch と Pitts・AlexNet・AlphaZero・Thorndike・ELIZA・InstructGPT・Mata 対 Avianca の命令・Ji ら・Lehmann ら・Ebbinghaus・
     Gender Shades・NIST IR 8280・FBI の注意喚起・Mirsky と Lee・IMF の Bessen・Keynes・Frey と Osborne・OpenAI・Krakovna・Amodei ら・
     Hawthorne「金の手」）と
     📘 教科書（OpenStax の Principles of Data Science・Introduction to Computer Science・Psychology 2e・Introduction to Philosophy・
     Business Ethics・Principles of Microeconomics 3e。節と章末の問い）。書いてから答えを見る練習問題6問（1問10分）。
     URL は 2026-12-12 に開いて確かめた。分は語数からの見積もり（教科書は約150語/分でコードの部分はとばす、今の文書は約130語/分、
     古い原典は約120語/分、章末の問いは15分）。原典と教科書は英語。 */
(() => {
  const ID = 'ai101', ED = '2027-03', PM = 10;
  const BK = {
    ds: ['Principles of Data Science', '『Principles of Data Science』', 'principles-data-science'],
    cs: ['Introduction to Computer Science', '『Introduction to Computer Science』', 'introduction-computer-science'],
    psy: ['Psychology 2e', '『Psychology 2e』', 'psychology-2e'],
    phil: ['Introduction to Philosophy', '『Introduction to Philosophy』', 'introduction-philosophy'],
    be: ['Business Ethics', '『Business Ethics』', 'business-ethics'],
    mic: ['Principles of Microeconomics 3e', '『Principles of Microeconomics 3e』', 'principles-microeconomics-3e']
  };
  const OS = b => 'https://openstax.org/books/' + BK[b][2] + '/pages/';
  const tb = (b, n, t, slug, m, q, qj) => [[`OpenStax ${BK[b][0]}, ${n} ${t}`, OS(b) + slug, m, q, 'tb'],
    [`OpenStax${BK[b][1]} ${n} ${t}（英語）`, OS(b) + slug, m, qj, 'tb']];
  const QN = { 'review-questions': 'Review Questions', 'conceptual-questions': 'Conceptual Questions', 'critical-thinking': 'Critical Thinking',
    'chapter-review': 'Chapter Review', 'critical-thinking-questions': 'Critical Thinking Questions' };
  const RQ = ['Answer each question in two or three sentences in your own words before checking the chapter again.', 'それぞれの問いに、自分のことばで2〜3文で答えてから、章を見直す。'];
  const qp = (b, ch, kind, m) => [[`OpenStax ${BK[b][0]}, Ch. ${ch} ${QN[kind]}`, OS(b) + ch + '-' + kind, m, RQ[0], 'tb'],
    [`OpenStax${BK[b][1]} 第${ch}章の ${QN[kind]}（英語）`, OS(b) + ch + '-' + kind, m, RQ[1], 'tb']];
  const src = (t, tj, url, m, q, qj) => [[t, url, m, q, 'src'], [tj, url, m, qj, 'src']];
  const RD = (...pairs) => ({ rd: pairs.map(p => p[0]), rdj: pairs.map(p => p[1]) });
  const GB = n => 'https://www.gutenberg.org/ebooks/' + n;
  const AX = n => 'https://arxiv.org/abs/' + n;
  const RV = 'review-questions', CQ = 'conceptual-questions', CT = 'critical-thinking', CTQ = 'critical-thinking-questions';
  const D = {
    lai1: {
      w: ['Turing replaced the hard question "can machines think?" with a test anyone could run: a judge chatting in writing with hidden players.',
        'If the judge cannot reliably tell the computer from the human, Turing suggested we have as much reason to call it thinking as we have for other people.',
        'Turing proposed building a "child machine" and teaching it, because programming every adult skill by hand seemed impossible.'],
      wj: ['チューリングは「機械は考えられるか」という難しい問いを、だれでもできるテストにおきかえた。かくれた相手と、審判が文字でやりとりする。',
        '審判がコンピューターと人間を確かに見分けられないなら、ほかの人について「考えている」と言うのと同じだけの理由がある、とチューリングは考えた。',
        'おとなの技をすべて手でプログラムするのは無理に見えたので、チューリングは「子どもの機械」を作って教えることを提案した。'],
      q: [['Why did Turing avoid defining the word "think" directly?', 'Ordinary words like "machine" and "think" are vague, so a test based on behavior gives a clearer question', ['He believed machines could never think', 'Dictionaries did not exist in 1950', 'He wanted to keep his idea secret'], 'A clear test can be argued about; a vague definition cannot.'],
        ['A company says its new chatbot "passed the Turing test" because 3 friends of the inventor could not tell it from a person in a 2-minute chat. Which question from this lecture shows the claim is weak?', 'Could ordinary judges reliably tell it apart, with enough time and fair conditions?', ['Is the chatbot faster than a calculator?', 'Does the chatbot fill a whole room?', 'Was the chatbot made in Britain?'], 'Turing’s idea depends on reliable judging, not a short test with friendly judges.']],
      qj: [['チューリングが「考える」ということばを直接定義しなかったのはなぜ？', '「機械」や「考える」のようなふだんのことばはあいまいなので、ふるまいにもとづくテストの方がはっきりした問いになるから', ['機械は決して考えられないと信じていたから', '1950年には辞書がなかったから', '考えをひみつにしておきたかったから'], 'はっきりしたテストなら議論できるが、あいまいな定義ではできない。'],
        ['ある会社が、新しいチャットボットが「チューリング・テストに合格した」と言います。発明者の友だち3人が、2分のチャットで人と見分けられなかったからです。この講のどの問いが、主張の弱さを示す？', 'ふつうの審判が、十分な時間と公平な条件で、確かに見分けられるか', ['チャットボットは電卓より速いか', 'チャットボットは部屋いっぱいの大きさか', 'チャットボットはイギリスで作られたか'], 'チューリングの考えは、たしかな判定にもとづく。友だちによる短いテストではない。']],
      x: [['Ada Lovelace wrote in 1843 that the Analytical Engine "has no pretensions to originate anything." How did Turing answer this kind of objection?', 'Machines can surprise their makers, and a learning machine can do things its programmers did not foresee', ['He agreed that machines can never surprise anyone', 'He said Lovelace never saw a machine', 'He said only women can judge machines'], 'Turing pointed to learning and to the surprises computers already gave him.'],
        ['In 1872, Samuel Butler’s novel Erewhon imagined a society that destroyed its machines. What fear did "The Book of the Machines" express?', 'That machines might evolve, like living things, until they become more powerful than people', ['That machines were too expensive', 'That machines would make bread taste bad', 'That machines could not be repaired'], 'Butler applied the idea of evolution to machines, long before computers.'],
        ['Turing judged intelligence by behavior. What is one problem with judging only by behavior?', 'Something can act intelligent in a short conversation without understanding, so the test can be fooled', ['Behavior can never be observed', 'Only computers have behavior', 'Behavior tests are too slow to run'], 'Later chatbots showed that a fluent surface can hide very little understanding.']],
      xj: [['エイダ・ラブレスは1843年に、解析機関は「何かを生み出すつもりは少しもない」と書きました。チューリングはこの種の反論にどう答えた？', '機械は作った人をおどろかせることがあり、学ぶ機械はプログラマーが予想しなかったことができる', ['機械は決してだれもおどろかせないと同意した', 'ラブレスは機械を見たことがないと言った', '機械を判定できるのは女性だけだと言った'], 'チューリングは、学ぶことと、コンピューターがすでに彼をおどろかせたことをあげた。'],
        ['1872年、サミュエル・バトラーの小説『エレホン』は、機械をこわした社会をえがきました。「機械の書」はどんなおそれを表した？', '機械が生き物のように進化し、人より強くなるかもしれない', ['機械は高すぎる', '機械がパンの味を悪くする', '機械は直せない'], 'バトラーは、コンピューターよりずっと前に、進化の考えを機械にあてはめた。'],
        ['チューリングは知能をふるまいで判断しました。ふるまいだけで判断することの問題を1つあげると？', '短い会話なら、わかっていなくても知的にふるまえるので、テストはだまされうる', ['ふるまいは決して観察できない', 'ふるまいがあるのはコンピューターだけ', 'ふるまいのテストは遅すぎて行えない'], 'のちのチャットボットは、なめらかな表面の下にわかっていることがほとんどない場合があると示した。']],
      f: { tr: 'Design your own version of the Turing test for a chatbot in your language. Write who the judges are, how long they chat, what topics are allowed, and what result would count as "passing." Then name one way your test could still be fooled.',
        trj: '自分のことばのチャットボットのために、チューリング・テストを自分で作る。審判はだれか、どれだけ長く話すか、どんな話題がよいか、どんな結果なら「合格」とするかを書く。そのうえで、それでもテストがだまされうる道を1つあげる。',
        tm: 'Judges: 30 adults who do not know the makers, chosen at random. Each judge chats for 15 minutes with one human and one chatbot at the same time, without knowing which is which. Any topic is allowed, including jokes, recent local news and questions about the judge’s own day. The chatbot passes if judges pick the human correctly no more than 55 percent of the time. One way to fool the test: the chatbot could pretend to be a shy teenager who answers briefly, so its mistakes look like personality rather than lack of understanding.',
        tmj: '審判：作った人を知らない、ランダムに選んだおとな30人。それぞれの審判は、どちらがどちらか知らないまま、人1人とチャットボット1つと同時に15分話す。話題は自由で、冗談・地元の最近のニュース・審判自身のその日のことの質問もよい。審判が人を正しく当てるのが55%以下なら合格。だます道：チャットボットが、短く答える内気な10代のふりをすれば、まちがいが「わかっていない」ことでなく性格に見える。',
        refs: ['A. M. Turing, "Computing Machinery and Intelligence", Mind 59 (1950)', 'Ada Lovelace, Notes to L. F. Menabrea, "Sketch of the Analytical Engine" (1843), Note G', 'Samuel Butler, Erewhon (1872), chapters XXIII–XXV "The Book of the Machines"'] },
      ...RD(src('A. M. Turing, "Computing Machinery and Intelligence" (1950): Sections 1–2, the part "Lady Lovelace’s Objection" in Section 6, and Section 7 "Learning Machines"', 'A・M・チューリング「計算機械と知能」（1950年）：1〜2節、6節の「ラブレス夫人の反論」の部分、7節「学ぶ機械」（英語）', 'https://redirect.cs.umbc.edu/courses/471/papers/turing.pdf', 37,
          'How does the imitation game work, exactly? What does Turing predict for about the year 2000? Summarize his reply to Lady Lovelace and his idea of a "child machine."', '模倣ゲームは正確にはどう進むか。チューリングは2000年ごろについて何を予想するか。ラブレス夫人への答えと「子どもの機械」の考えをまとめる。'),
        src('Samuel Butler, Erewhon (1872), Chapter XXIII "The Book of the Machines"', 'サミュエル・バトラー『エレホン』（1872年）23章「機械の書」（英語）', GB(1906), 19,
          'What argument does the writer of the book make about how machines might develop? Which part sounds most like today’s debates about AI?', '書の書き手は、機械がどう発達しうるかについて、どんな論を立てるか。今の AI の議論にいちばん近いのはどの部分か。'),
        tb('phil', '2.1', 'The Brain Is an Inference Machine', '2-1-the-brain-is-an-inference-machine', 24, 'In what sense is the brain an "inference machine"? Does this make it easier or harder to say a computer could think?', '脳はどういう意味で「推論の機械」なのか。そう考えると、コンピューターが考えうると言いやすくなるか、言いにくくなるか。'),
        tb('cs', '1.3', 'Computer Science and the Future of Society', '1-3-computer-science-and-the-future-of-society', 23, 'Which changes to society does the section expect from computing and AI? Pick one and say whether you agree.', '節は、計算と AI から社会にどんな変化を予想するか。1つ選び、賛成かどうかを書く。'),
        qp('cs', 1, RV, 15)),
      px: [['What did Turing call the game we now call the Turing test?', 'The imitation game.', 'Mind, 1950.'],
        ['Describe the game in one sentence.', 'A judge chats in writing with a hidden human and a hidden computer and tries to tell which is which.', 'Behavior, not inner life, is tested.'],
        ['What did Turing predict about the year 2000?', 'That an average judge would have no more than a 70 percent chance of picking correctly after five minutes of questioning.', 'He gave a number, so his prediction could be checked.'],
        ['What is Lady Lovelace’s objection?', 'That a machine can only do what we know how to order it to do and cannot originate anything.', 'From her notes on Babbage’s Analytical Engine.'],
        ['What is a "child machine"?', 'Turing’s idea of a simple machine that is taught and learns, instead of being programmed with every adult skill.', 'An early idea of machine learning.'],
        ['What did Butler’s "Book of the Machines" warn about?', 'That machines might evolve and one day become more powerful than people.', 'Erewhon, 1872.']],
      pxj: [['今チューリング・テストとよぶゲームを、チューリングは何とよんだか。', '模倣ゲーム。', '『マインド』誌、1950年。'],
        ['ゲームを1文で説明する。', '審判が、かくれた人とかくれたコンピューターと文字でやりとりし、どちらがどちらかを当てようとする。', '心の中ではなく、ふるまいをためす。'],
        ['チューリングは2000年について何を予想したか。', 'ふつうの審判が5分の質問のあとで正しく当てる見こみは、70%をこえないだろう。', '数をあげたので、予想を確かめられた。'],
        ['ラブレス夫人の反論とは何か。', '機械は、わたしたちが命じ方を知っていることしかできず、何も生み出せないという反論。', 'バベッジの解析機関についての注から。'],
        ['「子どもの機械」とは何か。', 'おとなの技をすべてプログラムするのでなく、教えられて学ぶ、単純な機械というチューリングの考え。', '機械学習の早い考え。'],
        ['バトラーの「機械の書」は何を警告したか。', '機械が進化し、いつか人より強くなるかもしれないこと。', '『エレホン』、1872年。']]
    },
    lai2: {
      w: ['John McCarthy used the name "artificial intelligence" in the 1955 proposal for the 1956 Dartmouth summer project.',
        'When early promises failed, governments and companies cut funding, and these cold periods are called AI winters.',
        'Because AI has gone through waves of hype and disappointment, it is wise to judge a system by what it actually does, not by promises.'],
      wj: ['ジョン・マッカーシーは、1956年のダートマスの夏の研究会のための1955年の提案書で「人工知能」という名を使った。',
        '早いころの約束が果たされないと、政府や会社はお金をへらした。この冷えた時期を AI の冬とよぶ。',
        'AI は期待と失望の波をくりかえしてきたので、約束ではなく、実際に何ができるかでしくみを判断するのが賢い。'],
      q: [['Why did the Dartmouth organizers believe a small group could make real progress in one summer?', 'They assumed every feature of intelligence could be described precisely enough for a machine to copy it', ['They already had computers as powerful as today’s', 'They had solved language understanding before 1956', 'They planned to hire thousands of programmers'], 'The proposal rested on a bold assumption that turned out to be much harder than expected.'],
        ['A startup says its robot will "do all household chores within one year" and asks your town for money. Using the lesson of the AI winters, what should the town do first?', 'Ask for a demonstration of what the robot can do now and pay in steps tied to real results', ['Pay everything at once before others invest', 'Refuse all new technology forever', 'Trust the promise because AI always improves'], 'Judge claims by what systems actually do.']],
      qj: [['ダートマスの研究会を開いた人たちが、少人数でひと夏に本当に進歩できると信じたのはなぜ？', '知能のあらゆる特徴は、機械がまねできるほど正確に記述できると考えたから', ['今と同じくらい強いコンピューターをもっていたから', '1956年より前にことばの理解を解いていたから', '何千人ものプログラマーをやとう計画だったから'], '提案書は大胆な前提に立っていて、それは予想よりずっと難しかった。'],
        ['あるスタートアップが「1年以内にロボットが家事をすべてする」と言い、町にお金を求めています。AI の冬の教訓を使うと、町はまず何をすべき？', 'ロボットが今何をできるかを見せてもらい、実際の結果に合わせて段階的に払う', ['ほかの人が投資する前にすぐ全部払う', '新しい技術を永遠にことわる', 'AI はいつも進歩するので約束を信じる'], 'しくみを、実際にできることで判断する。']],
      x: [['The Dartmouth proposal listed problems such as using language, forming concepts and improving oneself. Which of these turned out to be hardest?', 'Everyday language and common sense, which took more than 60 years of work', ['Adding numbers quickly', 'Printing text on paper', 'Storing data on tape'], 'Tasks that are easy for people were often the hardest for machines.'],
        ['In 1973 the Lighthill report in Britain criticized AI research and funding was cut. What was its main complaint?', 'AI had not delivered the large results that had been promised, and methods failed on real-sized problems', ['AI had become too dangerous to study', 'AI researchers were paid too little', 'Computers were too cheap'], 'An AI winter starts when promises and results drift too far apart.']],
      xj: [['ダートマスの提案書は、ことばを使う・概念を作る・自分を改善するといった問題をあげました。いちばん難しかったのはどれ？', 'ふだんのことばと常識。60年以上の研究がかかった', ['数をすばやく足すこと', '文字を紙に印刷すること', 'テープにデータをためること'], '人にやさしいことが、機械にはいちばん難しいことが多かった。'],
        ['1973年、イギリスのライトヒル報告は AI の研究を批判し、お金がへらされました。おもな不満は何だった？', 'AI は約束した大きな成果を出しておらず、方法は実際の大きさの問題でうまくいかなかった', ['AI は危険になりすぎて研究できなくなった', 'AI の研究者の給料が少なすぎた', 'コンピューターが安すぎた'], 'AI の冬は、約束と成果が大きくはなれたときに始まる。']],
      f: { tr: 'Find one recent claim about AI in the news or an advertisement. Write it down, then write three questions you would ask to check what the system actually does today. Say what answer would make you trust the claim more.',
        trj: 'ニュースか広告から、AI についての最近の主張を1つ見つける。それを書き、しくみが今実際に何をするかを確かめるための3つの問いを書く。どんな答えなら主張をもっと信じられるかを書く。',
        tm: 'Claim: "Our AI can diagnose skin cancer as well as a doctor." Questions: 1. In which study was this measured, with how many patients, and was it published? 2. Were the test photos from different hospitals and skin colors than the training photos? 3. What happens when the AI is unsure: does it send the patient to a doctor? I would trust the claim more if an independent, published study tested it on new patients from several hospitals and reported results for different skin types.',
        tmj: '主張：「わが社の AI は、医者と同じくらい皮膚がんを診断できる」。問い：1. どの研究で、何人の患者で測ったのか。発表されているか。2. テストの写真は、学習の写真とちがう病院やちがう肌の色からとったか。3. AI が自信のないときどうするか。患者を医者に回すか。独立した発表された研究が、いくつかの病院の新しい患者でためし、肌のタイプごとの結果を出していれば、もっと信じられる。',
        refs: ['J. McCarthy, M. L. Minsky, N. Rochester and C. E. Shannon, "A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence" (1955)', 'John McCarthy, "What Is Artificial Intelligence?" (2007)', 'James Lighthill, "Artificial Intelligence: A General Survey" (Science Research Council, 1973)'] },
      ...RD(src('J. McCarthy, M. L. Minsky, N. Rochester and C. E. Shannon, "A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence" (August 31, 1955)', 'マッカーシー、ミンスキー、ロチェスター、シャノン「ダートマス夏期人工知能研究計画の提案」（1955年8月31日、英語）', 'http://jmc.stanford.edu/articles/dartmouth/dartmouth.pdf', 37,
          'Copy the sentence that states the project’s basic assumption. Which seven problems does the proposal list? Which ones are still hard today?', '計画の基本の前提を述べた文を書きうつす。提案書があげる7つの問題は何か。今も難しいのはどれか。'),
        src('John McCarthy, "What Is Artificial Intelligence?" (revised 2007), the basic questions and the branches of AI', 'ジョン・マッカーシー「人工知能とは何か」（2007年改訂）の基本の問いと AI の分野（英語）', 'http://jmc.stanford.edu/articles/whatisai/whatisai.pdf', 34,
          'How does McCarthy define AI and intelligence? What does he say about whether AI is "about simulating human intelligence"?', 'マッカーシーは AI と知能をどう定義するか。「AI は人間の知能をまねることか」について何と言うか。'),
        tb('cs', '1.2', 'Computer Science across the Disciplines', '1-2-computer-science-across-the-disciplines', 17, 'Name two fields outside computing that AI has changed, according to the section.', '節によると、AI が変えた、計算の外の分野を2つあげる。'),
        qp('cs', 1, CQ, 15)),
      px: [['When and where was the 1956 summer project held?', 'At Dartmouth College in the United States.', 'The proposal is dated August 31, 1955.'],
        ['Who wrote the Dartmouth proposal?', 'John McCarthy, Marvin Minsky, Nathaniel Rochester and Claude Shannon.', 'McCarthy chose the name "artificial intelligence."'],
        ['What basic assumption did the proposal state?', 'That every aspect of learning or other feature of intelligence can in principle be described so precisely that a machine can simulate it.', 'A bold conjecture.'],
        ['Name two things early AI programs could do.', 'Prove math theorems and play checkers.', 'They impressed people in the 1950s and 1960s.'],
        ['What is an AI winter?', 'A period when promises failed and funding for AI research dried up.', 'In the 1970s and around 1990.'],
        ['What lesson does the history of AI winters teach?', 'Judge claims by what systems actually do, not by promises.', 'AI moves in waves of hype and disappointment.']],
      pxj: [['1956年の夏の研究会は、いつどこで開かれたか。', 'アメリカのダートマス大学で。', '提案書の日付は1955年8月31日。'],
        ['ダートマスの提案書を書いたのはだれか。', 'ジョン・マッカーシー、マーヴィン・ミンスキー、ナサニエル・ロチェスター、クロード・シャノン。', 'マッカーシーが「人工知能」という名を選んだ。'],
        ['提案書は、どんな基本の前提を述べたか。', '学ぶことのあらゆる面や知能のほかの特徴は、原理的には、機械がまねできるほど正確に記述できるということ。', '大胆な予想。'],
        ['早いころの AI のプログラムができたことを2つあげる。', '数学の定理を証明することと、チェッカーをすること。', '1950〜60年代に人々をおどろかせた。'],
        ['AI の冬とは何か。', '約束が果たされず、AI の研究のお金がなくなった時期。', '1970年代と1990年ごろ。'],
        ['AI の冬の歴史が教えることは何か。', '約束ではなく、しくみが実際にすることで主張を判断する。', 'AI は期待と失望の波で進む。']]
    },
    lai3: {
      w: ['Deep Blue combined rules written by experts for judging positions with a very fast search of possible moves.',
        'Rule-based AI works well where the rules are clear and fixed, like chess, because everything that matters can be written down.',
        'Kasparov argued that humans and machines working together often do better than either one alone.'],
      wj: ['ディープ・ブルーは、局面を判断するために専門家が書いた決まりと、ありうる手のとても速い探索を組み合わせた。',
        'ルールにもとづく AI は、チェスのように決まりがはっきりして変わらない世界でうまくいく。大事なことをすべて書き出せるから。',
        'カスパロフは、人と機械がいっしょに働くと、どちらか1つよりよくなることが多いと論じた。'],
      q: [['Why could Deep Blue win without "understanding" chess the way a human does?', 'Fast search through millions of positions plus expert rules was enough to find strong moves in a game with clear rules', ['It secretly copied Kasparov’s notes', 'It had learned chess from children', 'Kasparov let it win'], 'Strength in a closed game can come from search, not understanding.'],
        ['A hospital wants an AI that follows a fixed rule book to decide which patients go to which ward. Based on this lecture, where is such a system most likely to fail?', 'With unusual patients whose problems do not match any rule in the book', ['With patients whose cases match the rules exactly', 'With adding up bed numbers', 'With printing the daily list'], 'Rule-based systems are weak when the world is messy and changing.']],
      qj: [['ディープ・ブルーが、人のようにチェスを「わかる」ことなしに勝てたのはなぜ？', '決まりのはっきりしたゲームでは、何百万もの局面の速い探索と専門家の決まりで、強い手を見つけるのに十分だったから', ['カスパロフのノートをこっそりうつしたから', '子どもからチェスを学んだから', 'カスパロフがわざと負けたから'], 'とじたゲームでの強さは、わかることでなく探索から来うる。'],
        ['ある病院が、決まった規則集にしたがって、どの患者をどの病棟に送るかを決める AI をほしがっています。この講にもとづくと、そのしくみがいちばん失敗しやすいのはどこ？', 'どの規則にも合わない、めずらしい問題をもつ患者のとき', ['規則にぴったり合う患者のとき', 'ベッドの数を足すとき', '毎日の一覧を印刷するとき'], 'ルールにもとづくしくみは、ごちゃごちゃして変わる世界に弱い。']],
      x: [['In 1950, Claude Shannon estimated that there are about 10^120 possible chess games. What did this number show?', 'That a computer could never check every possible game, so it must search selectively and judge positions', ['That chess is easy for computers', 'That humans have played every game already', 'That computers should not play chess'], 'Even fast machines need good ways to choose what to examine.'],
        ['After Deep Blue, "advanced chess" let humans team up with computers in tournaments. What does this support?', 'Kasparov’s idea that human judgment plus machine calculation can beat either alone', ['That computers no longer need people for anything', 'That chess was banned', 'That humans play better without any tools'], 'Combining strengths is often better than replacement.']],
      xj: [['1950年、クロード・シャノンは、ありうるチェスの対局を約10の120乗と見積もりました。この数は何を示した？', 'コンピューターがすべての対局を調べることは決してできないので、選んで探索し、局面を判断しなければならない', ['チェスはコンピューターにやさしい', '人間はすでにすべての対局をした', 'コンピューターはチェスをすべきでない'], '速い機械でも、何を調べるかを選ぶよい方法がいる。'],
        ['ディープ・ブルーのあと、「アドバンスト・チェス」では、人がコンピューターと組んで大会に出られました。これは何を支える？', '人の判断と機械の計算を合わせると、どちらか1つに勝てるというカスパロフの考え', ['コンピューターはもう何にも人を必要としない', 'チェスが禁止された', '人は道具なしの方が強い'], '強みを合わせる方が、おきかえるよりよいことが多い。']],
      f: { tr: 'Write a set of five rules a computer could use to play tic-tac-toe well. Then write one situation in everyday life that cannot be handled by five fixed rules, and explain why.',
        trj: 'コンピューターが三目並べを上手にするための5つの決まりを書く。そのうえで、決まった5つの決まりではあつかえないふだんの生活の場面を1つ書き、なぜかを説明する。',
        tm: '1. If you can complete three in a row, do it. 2. If the opponent can complete three in a row next turn, block it. 3. If the center is empty, take it. 4. If the opponent has a corner, take the opposite corner. 5. Otherwise take any empty corner, then any side. Everyday case: deciding how to comfort a friend whose pet died. People, moods and situations differ endlessly, and what helps one friend may hurt another, so no short list of fixed rules can cover it.',
        tmj: '1. 3つ並べられるなら並べる。2. 相手が次に3つ並べられるなら、ふさぐ。3. まん中が空いていれば取る。4. 相手が角を取っていれば、反対の角を取る。5. それ以外は空いた角、次に辺を取る。ふだんの場面：ペットをなくした友だちをどうなぐさめるかを決めること。人・気分・場面は限りなくちがい、ある友だちを助けることがほかの友だちを傷つけることもあるので、短い決まりの一覧ではカバーできない。',
        refs: ['Claude E. Shannon, "Programming a Computer for Playing Chess", Philosophical Magazine 41 (1950)', 'Murray Campbell, A. Joseph Hoane Jr. and Feng-hsiung Hsu, "Deep Blue", Artificial Intelligence 134 (2002)', 'Garry Kasparov, Deep Thinking (2017)'] },
      ...RD(src('Claude E. Shannon, "Programming a Computer for Playing Chess" (1950)', 'クロード・シャノン「チェスをするコンピューターのプログラミング」（1950年、英語）', 'https://vision.unipv.it/IA1/ProgrammingaComputerforPlayingChess.pdf', 55,
          'What are Shannon’s "type A" and "type B" strategies? Which one did Deep Blue resemble more, and why?', 'シャノンの「A型」と「B型」の戦略とは何か。ディープ・ブルーはどちらに近いか。なぜか。'),
        tb('cs', '3.4', 'Algorithmic Paradigms', '3-4-algorithmic-paradigms', 19, 'Which algorithmic paradigm best describes searching ahead in a game? Explain with chess.', '先を読むゲームの探索にいちばん合う、アルゴリズムの考え方はどれか。チェスで説明する。'),
        tb('cs', '3.5', 'Sample Algorithms by Problem', '3-5-sample-algorithms-by-problem', 22, 'Pick one search algorithm from the section and explain it step by step in plain words.', '節から探索のアルゴリズムを1つ選び、ふつうのことばで1段ずつ説明する。'),
        qp('cs', 3, RV, 15)),
      px: [['When did Deep Blue beat Kasparov in a match?', 'In 1997, in a six-game match.', 'Kasparov had won their first match in 1996.'],
        ['How many positions could Deep Blue examine per second?', 'About two hundred million.', 'Speed made deep search possible.'],
        ['Where did Deep Blue’s rules for judging positions come from?', 'Engineers and chess experts wrote them.', 'Human knowledge plus machine search.'],
        ['What is Shannon’s estimate of the number of possible chess games?', 'About 10 to the power 120.', 'Too many for any computer to check.'],
        ['Why is rule-based AI weaker in real life?', 'Real life has unclear and changing rules that are hard to write down.', 'Chess has clear, fixed rules.'],
        ['What did Kasparov later argue?', 'That humans and machines working together often get the best results.', 'Collaboration rather than replacement.']],
      pxj: [['ディープ・ブルーが試合でカスパロフに勝ったのはいつか。', '1997年、6局の試合で。', '1996年の最初の試合はカスパロフが勝った。'],
        ['ディープ・ブルーは1秒に何局面を調べられたか。', '約2億。', '速さが深い探索を可能にした。'],
        ['ディープ・ブルーの局面を判断する決まりは、どこから来たか。', '技術者とチェスの専門家が書いた。', '人の知識と機械の探索。'],
        ['ありうるチェスの対局の数についての、シャノンの見積もりは。', '約10の120乗。', 'どのコンピューターにも調べきれない。'],
        ['ルールにもとづく AI が実生活で弱いのはなぜか。', '実生活の決まりははっきりせず、変わるので、書き出しにくいから。', 'チェスの決まりははっきりして変わらない。'],
        ['カスパロフはのちに何を論じたか。', '人と機械がいっしょに働くと、いちばんよい結果になることが多い。', 'おきかえでなく協力。']]
    },
    lai4: {
      w: ['Real cats differ in pose, color, light and background, so any short list of rules quickly finds exceptions.',
        'Machine learning adjusts many internal numbers, again and again, so that its guesses match the labels on the examples.',
        'Because the model learns whatever patterns are in the examples, mistakes and unfairness in the data are learned too.'],
      wj: ['本物のねこは、姿勢・色・光・背景がちがうので、短い決まりの一覧はすぐに例外にぶつかる。',
        '機械学習は、たくさんの内部の数を何度も調整して、推測が例のラベルに合うようにする。',
        'モデルは例の中にあるパターンを何でも学ぶので、データの中のまちがいや不公平も学んでしまう。'],
      q: [['Why do machine learning engineers test a model on new examples it has never seen?', 'A model can memorize its training examples, so only new examples show whether it learned a pattern that works', ['New examples make the model run faster', 'Old examples are always wrong', 'Testing is required only by law'], 'Doing well on familiar data is not the same as generalizing.'],
        ['A school trains an AI to spot cheating using past exam records, but in the past teachers mostly checked students from one neighborhood. What is the most likely problem?', 'The AI may learn to flag students from that neighborhood, because the data reflect who was checked, not who cheated', ['The AI will become too kind to everyone', 'The AI will refuse to read exam records', 'The AI will only work on Mondays'], 'A model learns the patterns in its data, including biased ones.']],
      qj: [['機械学習の技術者が、モデルを見たことのない新しい例でためすのはなぜ？', 'モデルは学習の例を丸暗記できるので、新しい例でしか、うまくいくパターンを学んだかがわからないから', ['新しい例だとモデルが速く動くから', '古い例はいつもまちがっているから', 'ためすのは法律で決まっているからだけ'], 'なれたデータでうまくいくことは、一般化できることと同じではない。'],
        ['ある学校が、過去の試験の記録を使って、カンニングを見つける AI を学習させます。でも過去には、先生がおもに1つの地区の生徒だけを調べていました。いちばん起こりそうな問題は？', 'データはだれがカンニングしたかでなく、だれが調べられたかを表すので、AI はその地区の生徒に印をつけるように学ぶかもしれない', ['AI がだれにもやさしくなりすぎる', 'AI が試験の記録を読むのをこばむ', 'AI が月曜日だけ動く'], 'モデルは、かたよったものもふくめて、データのパターンを学ぶ。']],
      x: [['Paul Graham’s 2002 spam filter gave each word a probability of appearing in spam, learned from his own mail. Why did this work better than hand-written rules?', 'It learned from real messages which words actually signal spam, including ones no person would think to list', ['It deleted every email with a link', 'It only read the subject line', 'It asked the sender if the mail was spam'], 'Learned statistics can catch patterns that rule writers miss.'],
        ['Arthur Samuel’s checkers program in the 1950s came to play better than Samuel himself. What does this show?', 'A learning program can go beyond the skill of the person who wrote it', ['Samuel was a bad programmer', 'Checkers has no rules', 'Computers cannot learn'], 'Learning from experience can exceed the teacher.']],
      xj: [['ポール・グレアムの2002年の迷惑メールのフィルターは、自分のメールから学んで、それぞれの単語に迷惑メールに出る確率をつけました。手で書いた決まりよりうまくいったのはなぜ？', '本物のメールから、どの単語が本当に迷惑メールのしるしになるかを学んだから。だれも一覧に入れようと思わない単語もふくめて', ['リンクのあるメールをすべて消したから', '件名だけを読んだから', '送った人に迷惑メールかたずねたから'], '学んだ統計は、決まりを書く人が見落とすパターンをとらえられる。'],
        ['1950年代のアーサー・サミュエルのチェッカーのプログラムは、サミュエル本人より強くなりました。これは何を示す？', '学ぶプログラムは、それを書いた人の腕をこえられる', ['サミュエルはへたなプログラマーだった', 'チェッカーには決まりがない', 'コンピューターは学べない'], '経験から学ぶと、先生をこえうる。']],
      f: { tr: 'Imagine teaching a computer to tell ripe bananas from unripe ones. Describe the examples you would collect, how you would label them, how you would split them into training and test sets, and one bias that could sneak into your data.',
        trj: 'コンピューターに、熟したバナナとまだのバナナを見分けることを教えると想像する。集める例、ラベルのつけ方、学習用とテスト用への分け方、データにまぎれこみうるかたよりを1つ書く。',
        tm: 'I would take 2,000 photos of bananas at different stages, from green to brown, in several shops and kitchens, under daylight and lamp light. Three people would label each photo "ripe" or "not ripe," and I would keep the label most of them chose. I would use 1,600 random photos for training and keep 400 for testing, never showing the test photos during training. A possible bias: if most ripe bananas were photographed in one kitchen with yellow lamps, the model might learn "yellow light means ripe" instead of looking at the banana.',
        tmj: '緑から茶色まで、いろいろな段階のバナナの写真を、いくつかの店と台所で、昼の光とランプの光の下で2000枚とる。3人がそれぞれの写真に「熟した」か「まだ」をつけ、多い方のラベルを使う。ランダムな1600枚を学習に使い、400枚をテスト用にとっておき、学習中に決して見せない。かたよりの例：熟したバナナの多くが黄色いランプの台所でとられていたら、モデルはバナナを見るかわりに「黄色い光なら熟している」と学ぶかもしれない。',
        refs: ['Paul Graham, "A Plan for Spam" (2002)', 'Arthur L. Samuel, "Some Studies in Machine Learning Using the Game of Checkers", IBM Journal of Research and Development 3 (1959)', 'Tom M. Mitchell, Machine Learning (1997), Chapter 1'] },
      ...RD(src('Paul Graham, "A Plan for Spam" (2002)', 'ポール・グレアム「迷惑メールへの計画」（2002年、英語）', 'https://paulgraham.com/spam.html', 35,
          'How does Graham’s filter decide whether a message is spam? Why does he say it is important that each user’s filter learns from that user’s own mail?', 'グレアムのフィルターは、メールが迷惑メールかどうかをどう決めるか。それぞれの人のフィルターがその人自身のメールから学ぶことが大事だと言うのはなぜか。'),
        src('Arthur L. Samuel, "Some Studies in Machine Learning Using the Game of Checkers" (1959),, the opening sections (introduction and general methods)', 'アーサー・サミュエル「チェッカーを使った機械学習の研究」（1959年）の最初の節（はじめにと一般的な方法、英語）', 'https://people.csail.mit.edu/brooks/idocs/Samuel.pdf', 29,
          'Why did Samuel choose checkers for his study? What does he say learning programs could eventually remove the need for?', 'サミュエルはなぜチェッカーを研究に選んだか。学ぶプログラムは、いずれ何の必要をなくしうると言うか。'),
        tb('ds', '1.1', 'What Is Data Science?', '1-1-what-is-data-science', 10, 'How does the section describe the steps of a data science project? Where does machine learning fit?', '節は、データサイエンスの計画の段階をどう説明するか。機械学習はどこに入るか。'),
        tb('ds', '6.1', 'What Is Machine Learning?', '6-1-what-is-machine-learning', 25, 'Explain training data, test data and overfitting in your own words (you may skip the Python code).', '学習データ・テストデータ・過学習を自分のことばで説明する（Python のコードはとばしてよい）。'),
        qp('ds', 6, CT, 15)),
      px: [['Why do written rules for spotting cats break quickly?', 'Real cats vary so much that every simple rule has exceptions, and other animals share many features.', 'Some cats hide their ears; dogs have whiskers too.'],
        ['What does a machine learning model learn from?', 'Many examples labeled with the right answers.', 'For example, photos labeled "cat" or "not cat."'],
        ['What does the model change while it learns?', 'Its many internal numbers, until its guesses match the labels as often as possible.', 'Again and again.'],
        ['Why do we test on new examples?', 'To check that the model learned a general pattern instead of memorizing its training data.', 'Overfitting is memorizing.'],
        ['Give an everyday example of machine learning.', 'An email spam filter that learns from messages people marked as spam.', 'Graham’s filter, 2002.'],
        ['What is a weakness of learning from examples?', 'It also learns mistakes and unfair patterns in the data.', 'Data quality shapes the model.']],
      pxj: [['ねこを見つける書いた決まりが、すぐにこわれるのはなぜか。', '本物のねこはとてもちがうので、どんな単純な決まりにも例外があり、ほかの動物も多くの特徴を共有するから。', '耳をかくすねこもいるし、犬にもひげがある。'],
        ['機械学習のモデルは何から学ぶか。', '正しい答えのラベルがついた、たくさんの例。', 'たとえば「ねこ」「ねこでない」とラベルのついた写真。'],
        ['モデルは学ぶあいだに何を変えるか。', 'たくさんの内部の数。推測ができるだけラベルに合うまで。', '何度もくりかえす。'],
        ['新しい例でためすのはなぜか。', 'モデルが学習データを丸暗記したのでなく、一般的なパターンを学んだかを確かめるため。', '過学習は丸暗記。'],
        ['機械学習のふだんの例をあげる。', '人が迷惑メールと印をつけたメールから学ぶ、迷惑メールのフィルター。', 'グレアムのフィルター、2002年。'],
        ['例から学ぶことの弱点は何か。', 'データの中のまちがいや不公平なパターンも学ぶこと。', 'データの質がモデルを形づくる。']]
    },
    lai5: {
      w: ['Rosenblatt modeled the perceptron on brain cells, which add up incoming signals and fire when the total is strong enough.',
        'When the perceptron gave a wrong answer, it nudged its weights a little toward the right answer, which is how it learned.',
        'Stacking layers lets early layers find simple features and later layers combine them, which one layer alone cannot do.'],
      wj: ['ローゼンブラットはパーセプトロンを脳の細胞をもとに作った。脳の細胞は入ってくる信号を足し、合計が強ければ発火する。',
        'パーセプトロンはまちがった答えを出すと、重みを正しい答えの方へ少し動かした。それが学ぶしくみだった。',
        '層を重ねると、前の層が単純な特徴を見つけ、あとの層がそれを組み合わせられる。1つの層だけではできない。'],
      q: [['Why did interest in perceptrons fade after 1969?', 'Researchers showed that a single layer of such neurons could not solve some simple problems', ['Perceptrons became too expensive to build', 'Brain cells were found not to exist', 'Computers were banned from universities'], 'A clear limit of one layer cooled the excitement until multi-layer training improved.'],
        ['A new face-unlock app works on clear front photos but fails when the light is dim or the face is turned. An engineer suggests adding more layers to the network and training it on many more varied photos. Why could this help?', 'More layers can build up richer features from edges to shapes to faces, and varied photos teach those features to handle new conditions', ['More layers make the phone screen brighter', 'Layers let the app skip learning entirely', 'Varied photos make the network smaller'], 'Depth plus varied data helps a network generalize.']],
      qj: [['1969年のあと、パーセプトロンへの関心がうすれたのはなぜ？', 'そのようなニューロンの1つの層では、いくつかの単純な問題が解けないと研究者が示したから', ['パーセプトロンを作るのが高くなりすぎたから', '脳の細胞が存在しないとわかったから', '大学でコンピューターが禁止されたから'], '1つの層のはっきりした限界が、多層の学習がよくなるまで熱をさました。'],
        ['新しい顔認証アプリは、正面のはっきりした写真ではうまくいくのに、暗いときや顔がななめのときは失敗します。技術者が、ネットワークに層を足し、ずっと多様な写真で学習させようと言います。なぜ役立ちうる？', '層を増やすと、へりから形、顔へと豊かな特徴を組み立てられ、多様な写真がその特徴に新しい条件をあつかうことを教えるから', ['層を増やすと携帯の画面が明るくなるから', '層があればアプリは学ぶ必要がないから', '多様な写真でネットワークが小さくなるから'], '深さと多様なデータが、ネットワークの一般化を助ける。']],
      x: [['In 1943, McCulloch and Pitts described neurons as "all-or-none" units. What did they show such units could do when connected?', 'Compute logical operations, so a network of them could in principle carry out reasoning steps', ['Feel emotions like people', 'Store unlimited photos', 'Run without electricity'], 'This idea linked brains, logic and computing.'],
        ['In 1958 a newspaper reported hopes that the perceptron might one day "walk, talk, see, write" and even be conscious. What lesson from Lecture 2 applies?', 'Judge claims by what the system actually does, because early excitement often runs far ahead of results', ['Newspapers are always right about science', 'Perceptrons could already talk in 1958', 'Never report science in newspapers'], 'Hype and winters go together.']],
      xj: [['1943年、マカロックとピッツは、ニューロンを「全か無か」の単位としてえがきました。そうした単位をつなぐと何ができると示した？', '論理の演算ができる。だから、そのネットワークは原理的に推論の段階を実行できる', ['人のように感情をもてる', '写真を限りなくためられる', '電気なしで動ける'], 'この考えは、脳・論理・計算を結びつけた。'],
        ['1958年、ある新聞は、パーセプトロンがいつか「歩き、話し、見て、書き」、意識をもつかもしれないという期待を伝えました。第2講のどの教訓があてはまる？', '早い熱はしばしば結果よりずっと先に進むので、しくみが実際にすることで主張を判断する', ['新聞は科学についていつも正しい', 'パーセプトロンは1958年にもう話せた', '科学を新聞で伝えてはならない'], '期待のふくらみと冬はいっしょに来る。']],
      f: { tr: 'Work through one perceptron by hand. It decides "go outside" (yes or no) from two inputs: sunny (1 or 0) and homework done (1 or 0). Choose weights and a threshold so it says yes only when both are 1. Then change one weight after a wrong answer and explain what happened.',
        trj: '1つのパーセプトロンを手で計算する。2つの入力、晴れ（1か0）と宿題が終わった（1か0）から「外に出る」（はいかいいえ）を決める。両方が1のときだけ「はい」と言うように、重みとしきい値を選ぶ。そのうえで、まちがった答えのあとに重みを1つ変え、何が起きたかを説明する。',
        tm: 'Weights: sunny 1, homework 1; threshold 1.5. Sum for (1,1) is 2, above 1.5, so yes. For (1,0) or (0,1) the sum is 1, below 1.5, so no. For (0,0) the sum is 0, no. Suppose I had started with homework weight 0.2: then (1,1) gives 1.2, a wrong "no." The rule says to raise the weights of the inputs that were on, so I add 0.5 to each: sunny 1.5, homework 0.7. Now (1,1) gives 2.2, yes, but (1,0) gives 1.5, which equals the threshold, so I also raise the threshold slightly to 1.6. Learning is these small corrections, repeated.',
        tmj: '重み：晴れ1、宿題1。しきい値1.5。(1,1) の合計は2で1.5より大きいので「はい」。(1,0) や (0,1) は合計1で1.5より小さいので「いいえ」。(0,0) は0で「いいえ」。もし宿題の重みを0.2で始めていたら、(1,1) は1.2で、まちがった「いいえ」になる。決まりでは、オンだった入力の重みを上げるので、それぞれに0.5を足す：晴れ1.5、宿題0.7。すると (1,1) は2.2で「はい」だが、(1,0) は1.5でしきい値と同じになるので、しきい値も少し上げて1.6にする。学ぶとは、この小さな直しのくりかえし。',
        refs: ['Warren S. McCulloch and Walter Pitts, "A Logical Calculus of the Ideas Immanent in Nervous Activity", Bulletin of Mathematical Biophysics 5 (1943)', 'Frank Rosenblatt, "The Perceptron: A Probabilistic Model for Information Storage and Organization in the Brain", Psychological Review 65 (1958)', 'Marvin Minsky and Seymour Papert, Perceptrons (1969)', 'David E. Rumelhart, Geoffrey E. Hinton and Ronald J. Williams, "Learning Representations by Back-propagating Errors", Nature 323 (1986)'] },
      ...RD(src('Warren S. McCulloch and Walter Pitts, "A Logical Calculus of the Ideas Immanent in Nervous Activity" (1943), Section 1 "Introduction"', 'マカロックとピッツ「神経活動に内在する観念の論理計算」（1943年）1節「はじめに」（英語）', 'https://www.cs.cmu.edu/~./epxing/Class/10715/reading/McCulloch.and.Pitts.pdf', 12,
          'What facts about real neurons do the authors start from? Which of them became the "fire or not" rule of artificial neurons?', '著者たちは本物のニューロンについてのどんな事実から始めるか。そのどれが、人工ニューロンの「発火するかしないか」の決まりになったか。'),
        tb('ds', '7.1', 'Introduction to Neural Networks', '7-1-introduction-to-neural-networks', 35, 'Explain weights, bias and activation functions in your own words (you may skip the Python code).', '重み・バイアス・活性化関数を自分のことばで説明する（Python のコードはとばしてよい）。'),
        tb('ds', '7.2', 'Backpropagation', '7-2-backpropagation', 30, 'Describe backpropagation in four plain steps. How is it like the perceptron’s rule of nudging weights after a mistake?', '誤差逆伝播法を4つのやさしい段階で説明する。まちがいのあとに重みを動かすパーセプトロンの決まりと、どこが似ているか。'),
        qp('ds', 7, CT, 15)),
      px: [['Who built the perceptron, and when?', 'Psychologist Frank Rosenblatt, in 1958.', 'Inspired by brain cells.'],
        ['What does an artificial neuron do with its inputs?', 'It multiplies each input by a weight, adds them up, and answers yes or no depending on the total.', 'Like a real neuron firing when the total is strong enough.'],
        ['How did the perceptron learn?', 'When it made a mistake, it changed its weights a little.', 'Small corrections, repeated.'],
        ['What did researchers show in 1969?', 'That a single layer of such neurons could not solve some simple problems.', 'Minsky and Papert, Perceptrons.'],
        ['How was that problem fixed?', 'By stacking many layers, so early layers find simple features and later layers combine them.', 'These are neural networks.'],
        ['What did McCulloch and Pitts propose in 1943?', 'That neurons can be modeled as all-or-none units whose networks compute logical functions.', 'A bridge from biology to computing.']],
      pxj: [['パーセプトロンを作ったのはだれか。いつか。', '心理学者フランク・ローゼンブラット、1958年。', '脳の細胞から着想した。'],
        ['人工ニューロンは入力をどうするか。', 'それぞれの入力に重みをかけて足し、合計に応じて「はい」か「いいえ」と答える。', '合計が強ければ発火する本物のニューロンのように。'],
        ['パーセプトロンはどう学んだか。', 'まちがえると、重みを少し変えた。', '小さな直しのくりかえし。'],
        ['1969年に研究者は何を示したか。', 'そのようなニューロンの1つの層では、いくつかの単純な問題が解けないこと。', 'ミンスキーとパパート『パーセプトロン』。'],
        ['その問題はどう直されたか。', '多くの層を重ね、前の層が単純な特徴を見つけ、あとの層がそれを組み合わせるようにした。', 'これがニューラルネットワーク。'],
        ['1943年にマカロックとピッツは何を提案したか。', 'ニューロンは「全か無か」の単位としてあつかえ、そのネットワークは論理の関数を計算できること。', '生物から計算への橋。']]
    },
    lai6: {
      w: ['ImageNet was a huge collection of over a million labeled photos used for a yearly recognition contest.',
        'The 2012 network made about 15 percent errors against about 26 percent for the next entry, a gap that shocked the field.',
        'The ideas were old; what changed was far more data from the internet and graphics chips that could do many calculations at once.'],
      wj: ['イメージネットは、毎年の認識の大会に使われた、100万枚以上のラベルつき写真の大きな集まり。',
        '2012年のネットワークの誤りは約15%で、次の参加者は約26%だった。この差が分野をおどろかせた。',
        '考えは古かった。変わったのは、インターネットからのずっと多いデータと、たくさんの計算を同時にできるグラフィックスのチップだった。'],
      q: [['Why were graphics chips made for video games so useful for training neural networks?', 'They can do millions of simple calculations at the same time, which is exactly what training a network needs', ['They have better colors than other chips', 'They come with ready-made answers', 'They need no electricity'], 'Neural networks are mostly many simple multiplications done in parallel.'],
        ['A small company has a clever new design for recognizing plant diseases but only 300 labeled leaf photos. Based on the 2012 story, what would most likely improve its results?', 'Collecting many more labeled photos and using enough computing power to train on them', ['Changing the company’s name', 'Using fewer photos so training is faster', 'Removing the labels from the photos'], 'Old ideas worked once they met enough data and computing power.']],
      qj: [['テレビゲームのために作られたグラフィックスのチップが、ニューラルネットワークの学習にとても役立ったのはなぜ？', '何百万もの単純な計算を同時にでき、それがまさにネットワークの学習に必要なことだから', ['ほかのチップより色がきれいだから', 'できあがった答えがついてくるから', '電気がいらないから'], 'ニューラルネットワークは、おもに、ならべて行うたくさんの単純なかけ算。'],
        ['ある小さな会社には、植物の病気を見分ける新しい工夫がありますが、ラベルつきの葉の写真は300枚しかありません。2012年の話にもとづくと、結果をいちばんよくしそうなのは？', 'ラベルつきの写真をずっと多く集め、それで学習するのに十分な計算の力を使う', ['会社の名前を変える', '学習を速くするために写真をへらす', '写真からラベルをとる'], '古い考えは、十分なデータと計算の力に出会ってうまくいった。']],
      x: [['The ImageNet photos were labeled by many online workers. Why does the quality of this labeling matter?', 'The network learns from the labels, so wrong or careless labels teach it wrong answers', ['Labels only matter for the contest’s logo', 'Networks ignore labels', 'Online workers made the photos blurry'], 'In learning from examples, the labels are the teacher.'],
        ['The 2012 paper used "dropout," randomly switching off some neurons during training. What problem did this help with?', 'Overfitting: it stopped the network from relying too much on particular neurons and memorizing the training photos', ['Saving electricity at night', 'Making photos smaller', 'Translating labels into other languages'], 'Dropout forces more general features.']],
      xj: [['イメージネットの写真には、ネットの多くの作業者がラベルをつけました。このラベルの質が大事なのはなぜ？', 'ネットワークはラベルから学ぶので、まちがった、いいかげんなラベルはまちがった答えを教えてしまう', ['ラベルは大会のロゴにだけ大事', 'ネットワークはラベルを無視する', 'ネットの作業者が写真をぼやけさせた'], '例から学ぶとき、ラベルが先生。'],
        ['2012年の論文は「ドロップアウト」を使いました。学習中に一部のニューロンをランダムに止めることです。これはどんな問題に役立った？', '過学習。ネットワークが特定のニューロンにたよりすぎて学習の写真を丸暗記するのを防いだ', ['夜に電気を節約すること', '写真を小さくすること', 'ラベルをほかの言語に訳すこと'], 'ドロップアウトは、もっと一般的な特徴を強いる。']],
      f: { tr: 'Make a timeline with five points that explains why 2012 became the turning year for deep learning. For each point, write the year, what happened, and whether it was about ideas, data or computing power.',
        trj: '2012年が深層学習の転機の年になった理由を説明する、5つの点の年表を作る。それぞれの点に、年・何が起きたか・それが考え・データ・計算の力のどれについてかを書く。',
        tm: '1958 – Rosenblatt’s perceptron (ideas). 1986 – backpropagation is popularized for training many-layer networks (ideas). 2007 – NVIDIA releases CUDA, making graphics chips easier to program for general calculations (computing power). 2009 – ImageNet, with millions of labeled photos, is introduced (data). 2012 – a deep network trained on two graphics chips for about a week cuts the top-5 error to about 15 percent against 26 percent (all three meet).',
        tmj: '1958年：ローゼンブラットのパーセプトロン（考え）。1986年：多層のネットワークを学習させる誤差逆伝播法が広まる（考え）。2007年：NVIDIA が CUDA を出し、グラフィックスのチップをふつうの計算にプログラムしやすくなる（計算の力）。2009年：何百万ものラベルつき写真のイメージネットが発表される（データ）。2012年：2つのグラフィックスのチップで約1週間学習した深いネットワークが、上位5の誤りを26%に対して約15%にへらす（3つが出会う）。',
        refs: ['Alex Krizhevsky, Ilya Sutskever and Geoffrey E. Hinton, "ImageNet Classification with Deep Convolutional Neural Networks", NeurIPS (2012)', 'Jia Deng and others, "ImageNet: A Large-Scale Hierarchical Image Database", CVPR (2009)', 'Olga Russakovsky and others, "ImageNet Large Scale Visual Recognition Challenge", International Journal of Computer Vision (2015)'] },
      ...RD(src('Alex Krizhevsky, Ilya Sutskever and Geoffrey E. Hinton, "ImageNet Classification with Deep Convolutional Neural Networks" (2012)', 'クリジェフスキー、サツケバー、ヒントン「深い畳みこみニューラルネットワークによるイメージネットの分類」（2012年、英語）', 'https://papers.nips.cc/paper_files/paper/2012/file/c399862d3b9d6b76c8436e924a68c45b-Paper.pdf', 40,
          'How many images and categories did they use? How long did training take, and on what hardware? Find their test error and the runner-up’s. What do the authors say in the Discussion about depth?', '画像とカテゴリーはいくつ使ったか。学習にどれだけかかり、どんな機械を使ったか。自分たちのテストの誤りと2位の誤りを見つける。考察で、著者たちは深さについて何と言うか。'),
        tb('ds', '7.3', 'Introduction to Deep Learning', '7-3-introduction-to-deep-learning', 13, 'What makes a network "deep"? Why does depth help with images?', 'ネットワークを「深い」とするのは何か。深さが画像に役立つのはなぜか。'),
        tb('ds', '7.4', 'Convolutional Neural Networks', '7-4-convolutional-neural-networks', 8, 'Explain what a convolution layer looks for in a photo, in plain words.', '畳みこみの層が写真の中で何をさがすかを、やさしいことばで説明する。'),
        tb('cs', '8.6', 'Data Management for Shallow and Deep Learning Applications', '8-6-data-management-for-shallow-and-deep-learning-applications', 30, 'Why does deep learning need careful data management? Give two problems that bad data management can cause.', '深層学習に、ていねいなデータの管理が必要なのはなぜか。悪いデータの管理が生む問題を2つあげる。'),
        qp('ds', 7, 'chapter-review', 15)),
      px: [['What was ImageNet?', 'A huge collection of more than a million labeled photos used for a yearly recognition contest.', 'Introduced in 2009.'],
        ['Who entered the winning network in 2012?', 'A team from the University of Toronto.', 'Krizhevsky, Sutskever and Hinton.'],
        ['What were the error rates in 2012?', 'About 15 percent for the deep network, against about 26 percent for the next best entry.', 'Top-5 error on the test set.'],
        ['Were the ideas behind neural networks new in 2012?', 'No, they were decades old.', 'Perceptron 1958, backpropagation 1986.'],
        ['What two things had changed by 2012?', 'Far more data from the internet and powerful graphics chips that do many calculations at once.', 'Data and computing power.'],
        ['Name three uses of deep learning that followed within a few years.', 'Speech recognition, translation and medical images.', 'The 2012 result spread across fields.']],
      pxj: [['イメージネットとは何だったか。', '毎年の認識の大会に使われた、100万枚以上のラベルつき写真の大きな集まり。', '2009年に発表。'],
        ['2012年に勝ったネットワークを出したのはだれか。', 'トロント大学のチーム。', 'クリジェフスキー、サツケバー、ヒントン。'],
        ['2012年の誤りの割合は。', '深いネットワークは約15%、次によい参加者は約26%。', 'テストの上位5の誤り。'],
        ['ニューラルネットワークの考えは、2012年に新しかったか。', 'いいえ。何十年も前からあった。', 'パーセプトロンは1958年、誤差逆伝播法は1986年。'],
        ['2012年までに変わった2つのことは何か。', 'インターネットからのずっと多いデータと、たくさんの計算を同時にする強いグラフィックスのチップ。', 'データと計算の力。'],
        ['数年のうちに続いた深層学習の使い道を3つあげる。', '音声の認識、翻訳、医療の画像。', '2012年の結果が分野をこえて広がった。']]
    },
    lai7: {
      w: ['Go has far more possible positions than chess, so searching through them the way Deep Blue did was impossible.',
        'In reinforcement learning, a system tries actions, gets rewards for good results like winning, and slowly learns which actions lead to rewards.',
        'In game four, Lee Sedol found his own surprising move and won, showing that the human champion could still find what the program missed.'],
      wj: ['碁はチェスよりずっと多くの局面があるので、ディープ・ブルーのように調べつくすことはできなかった。',
        '強化学習では、しくみが行動をためし、勝つなどのよい結果に報酬を受け、どの行動が報酬につながるかを少しずつ学ぶ。',
        '第4局で、イ・セドルは自分のおどろく手を見つけて勝った。人間のチャンピオンも、プログラムが見落としたものを見つけられると示した。'],
      q: [['Why did experts at first think AlphaGo’s move 37 was a mistake?', 'It was so unusual that it went against centuries of human Go experience, which the program’s self-play had gone beyond', ['The stone was placed off the board', 'AlphaGo had broken down', 'The referee made the move by accident'], 'Learning from millions of self-play games can find moves people never tried.'],
        ['A delivery company rewards its routing AI only for the number of packages delivered per hour. Drivers soon notice it sends them through school zones at busy times. What does this show about reinforcement learning?', 'The AI learns whatever earns reward, so the reward must include everything we care about, such as safety', ['Reinforcement learning cannot be used for routes', 'The drivers broke the AI', 'Rewards make AI slower'], 'A reward that leaves out safety teaches the system to ignore it.']],
      qj: [['専門家がはじめ、アルファ碁の第37手をまちがいだと思ったのはなぜ？', 'とてもめずらしく、何百年もの人の碁の経験に反していたから。プログラムの自己対局は、その経験をこえていた', ['石が盤の外におかれたから', 'アルファ碁がこわれていたから', '審判がまちがって打ったから'], '何百万もの自己対局から学ぶと、人がためしたことのない手が見つかる。'],
        ['ある配達会社は、道順の AI に、1時間あたりに配った荷物の数だけで報酬を与えます。運転手たちはすぐ、AI がいそがしい時間に学校のそばの道を通らせることに気づきます。これは強化学習について何を示す？', 'AI は報酬になることを何でも学ぶので、報酬には安全など大事なことをすべて入れなければならない', ['強化学習は道順に使えない', '運転手が AI をこわした', '報酬で AI が遅くなる'], '安全を入れない報酬は、しくみに安全を無視するよう教える。']],
      x: [['In 1898, Edward Thorndike watched cats escape from puzzle boxes faster with practice. How is his "law of effect" related to reinforcement learning?', 'Both say that actions followed by satisfying results become more likely to be repeated', ['Both say animals cannot learn', 'Both say rewards make learning slower', 'Both say learning needs a teacher who explains rules'], 'The idea of learning from reward is older than computers.'],
        ['In 2017, AlphaZero learned chess, shogi and Go starting from only the rules, with no human games, and became superhuman within a day. What does this add to the AlphaGo story?', 'Self-play with rewards alone can reach top strength, without copying human experts at all', ['Human games are required for any learning', 'AlphaZero only played Go', 'Self-play makes programs weaker'], 'AlphaGo first learned from humans; AlphaZero did not need to.']],
      xj: [['1898年、エドワード・ソーンダイクは、ねこが練習でなぞの箱から速くぬけ出すのを観察しました。彼の「効果の法則」は強化学習とどう関係する？', 'どちらも、満足な結果が続く行動は、くりかえされやすくなると言う', ['どちらも動物は学べないと言う', 'どちらも報酬で学ぶのが遅くなると言う', 'どちらも決まりを説明する先生が必要だと言う'], '報酬から学ぶという考えは、コンピューターより古い。'],
        ['2017年、アルファゼロは、人の対局なしにルールだけから始めてチェス・将棋・碁を学び、1日以内に人をこえました。これはアルファ碁の話に何を足す？', '報酬による自己対局だけで、人の専門家をまったくまねずに最高の強さに届きうる', ['どんな学習にも人の対局が必要', 'アルファゼロは碁だけをした', '自己対局でプログラムは弱くなる'], 'アルファ碁はまず人から学んだが、アルファゼロはその必要がなかった。']],
      f: { tr: 'Design a reward system to teach a robot vacuum to clean a room well. Write three rewards and two penalties. Then describe one clever but unwanted way the robot might "game" your rewards, and fix it.',
        trj: 'ロボット掃除機に部屋をよく掃除させるための報酬のしくみを作る。報酬を3つ、罰を2つ書く。そのうえで、ロボットが報酬を「ずるく」かせぐ、かしこいが望まない方法を1つえがき、それを直す。',
        tm: 'Rewards: +1 for each square meter cleaned for the first time today, +5 for returning to the dock with battery left, +3 when the dust sensor shows a clean floor at the end. Penalties: −5 for bumping into a person or pet, −2 for each time it gets stuck. Gaming: the robot might push dust into a corner where the sensor does not look, so the sensor reads clean while the corner gets dirty. Fix: check dust in random spots, including corners, and give the reward only if all of them are clean.',
        tmj: '報酬：その日はじめて掃除した1平方メートルごとに+1、電池を残して充電台にもどれば+5、最後にほこりのセンサーが床がきれいと示せば+3。罰：人やペットにぶつかると−5、動けなくなるたびに−2。ずるい道：ロボットが、センサーが見ないすみにほこりをおしこめば、すみがよごれたままセンサーは「きれい」と読む。直し方：すみもふくめてランダムな場所のほこりを調べ、全部きれいなときだけ報酬を与える。',
        refs: ['David Silver and others, "Mastering the Game of Go with Deep Neural Networks and Tree Search", Nature 529 (2016)', 'David Silver and others, "Mastering Chess and Shogi by Self-Play with a General Reinforcement Learning Algorithm", arXiv:1712.01815 (2017)', 'Edward L. Thorndike, Animal Intelligence (1911), Chapter V', 'Richard S. Sutton and Andrew G. Barto, Reinforcement Learning: An Introduction, 2nd ed. (2018), Chapter 1'] },
      ...RD(src('David Silver and others, "Mastering Chess and Shogi by Self-Play with a General Reinforcement Learning Algorithm" (AlphaZero, 2017), the main text before "Methods"', 'シルバーら「汎用の強化学習アルゴリズムによる自己対局でチェスと将棋を習得する」（アルファゼロ、2017年）の「方法」より前の本文（英語）', AX('1712.01815'), 14,
          'What knowledge was AlphaZero given at the start? How long did it train, and what did it beat? How did it search differently from a chess engine like Stockfish?', 'アルファゼロは、はじめにどんな知識を与えられたか。どれだけ学習し、何に勝ったか。ストックフィッシュのようなチェスのエンジンと、探索のしかたはどうちがったか。'),
        src('Edward L. Thorndike, Animal Intelligence (1911), Chapter V "Laws and Hypotheses for Behavior", the opening pages through the Law of Effect', 'エドワード・ソーンダイク『動物の知能』（1911年）5章「行動の法則と仮説」の始めから効果の法則まで（英語）', 'http://psychclassics.yorku.ca/Thorndike/Animal/chap5.htm', 17,
          'Copy Thorndike’s statement of the Law of Effect. Rewrite it as a rule for a game-playing program.', 'ソーンダイクの効果の法則の文を書きうつす。それを、ゲームをするプログラムのための決まりに書きかえる。'),
        tb('psy', '6.3', 'Operant Conditioning', '6-3-operant-conditioning', 37, 'Explain reinforcement and punishment, positive and negative. Which kind did AlphaGo’s training use?', '強化と罰、正と負を説明する。アルファ碁の学習はどれを使ったか。'),
        tb('psy', '6.4', 'Observational Learning (Modeling)', '6-4-observational-learning-modeling', 13, 'AlphaGo first learned by studying human games. How is that like observational learning, and how is it different?', 'アルファ碁は、まず人の対局を調べて学んだ。それは観察学習とどこが似ていて、どこがちがうか。'),
        qp('psy', 6, RV, 15)),
      px: [['Where and when did AlphaGo play Lee Sedol?', 'In Seoul, in March 2016, over five games.', 'AlphaGo won 4 to 1.'],
        ['Why could AlphaGo not simply search like Deep Blue?', 'Go has far more possible positions than chess.', 'Search alone could not cover them.'],
        ['How did AlphaGo learn?', 'First from human games, then by playing millions of games against itself.', 'Self-play with rewards.'],
        ['Define reinforcement learning.', 'Learning by trying actions, getting rewards for good results, and slowly learning which actions lead to rewards.', 'Like Thorndike’s law of effect.'],
        ['What was special about move 37?', 'It was so unusual that experts first thought it was a mistake, but it turned out to be brilliant.', 'Game two.'],
        ['What happened in game four?', 'Lee Sedol found his own surprising move and won.', 'His only win of the match.']],
      pxj: [['アルファ碁がイ・セドルと打ったのはどこでいつか。', 'ソウルで、2016年3月、5局。', 'アルファ碁が4勝1敗。'],
        ['アルファ碁がディープ・ブルーのように調べるだけでは足りなかったのはなぜか。', '碁はチェスよりずっと多くの局面があるから。', '探索だけではカバーできなかった。'],
        ['アルファ碁はどう学んだか。', 'まず人の対局から、次に自分と何百万局も打って。', '報酬による自己対局。'],
        ['強化学習を定義する。', '行動をためし、よい結果に報酬を受け、どの行動が報酬につながるかを少しずつ学ぶこと。', 'ソーンダイクの効果の法則に似る。'],
        ['第37手の何が特別だったか。', 'あまりにめずらしく、専門家ははじめまちがいだと思ったが、すばらしい手だった。', '第2局。'],
        ['第4局で何が起きたか。', 'イ・セドルが自分のおどろく手を見つけて勝った。', '試合でただ1つの勝ち。']]
    },
    lai8: {
      w: ['ELIZA found key words in what the user typed and turned the sentence into a question, without understanding any of it.',
        'A large language model is trained by guessing the next piece of text again and again and adjusting itself when it is wrong.',
        'Because fluent text can feel like understanding, people may trust it more than they should, which is why care is needed.'],
      wj: ['ELIZA は、使う人が打った文からかぎになる語を見つけ、文を質問に変えた。何もわかっていなかった。',
        '大規模言語モデルは、次の文字のかたまりを何度も当て、まちがえるたびに自分を調整して学習する。',
        'なめらかな文はわかっているように感じられるので、人は必要以上に信じてしまうかもしれない。だから注意がいる。'],
      q: [['Why did Weizenbaum become worried about how people used ELIZA?', 'People shared private feelings with a program that understood nothing, showing how easily the illusion of understanding is created', ['ELIZA cost too much money to run', 'ELIZA refused to answer questions', 'ELIZA could understand every feeling'], 'He wrote that ELIZA shows how easy it is to create and keep the illusion of understanding.'],
        ['A student asks a chatbot for the year a local bridge was built. The answer is fluent and confident, but no source is given. Based on how language models work, what should the student do?', 'Check the year in a reliable source, because the model produces likely-sounding text, not checked facts', ['Trust it, since fluent answers are always correct', 'Ask the chatbot to repeat the answer louder', 'Assume the bridge does not exist'], 'Predicting likely text is different from looking up a fact.']],
      qj: [['ワイゼンバウムが、人の ELIZA の使い方を心配するようになったのはなぜ？', '何もわかっていないプログラムに人が自分の気持ちを打ち明け、わかっているという錯覚がどれほど簡単に生まれるかを示したから', ['ELIZA を動かすのにお金がかかりすぎたから', 'ELIZA が質問に答えるのをこばんだから', 'ELIZA があらゆる気持ちをわかったから'], '彼は、ELIZA は理解の錯覚を作り保つのがどれほど簡単かを示すと書いた。'],
        ['生徒がチャットボットに、地元の橋が建てられた年をたずねます。答えはなめらかで自信がありますが、出典はありません。言語モデルのしくみにもとづくと、生徒はどうすべき？', 'たしかな資料で年を確かめる。モデルが作るのは、ありそうに聞こえる文で、確かめた事実ではないから', ['なめらかな答えはいつも正しいので信じる', 'チャットボットに答えをもっと大きく言ってもらう', '橋は存在しないと考える'], 'ありそうな文を予測することは、事実を調べることとちがう。']],
      x: [['In 1948, Claude Shannon built "approximations to English" by choosing each word based on the word before it. What does this early experiment share with modern language models?', 'Both produce text by predicting what is likely to come next from statistics of real text', ['Both understand the meaning of every sentence', 'Both were trained on the whole internet', 'Both only work with numbers'], 'Next-word prediction has a long history; scale is what changed.'],
        ['In 2022, OpenAI reported that people preferred answers from a 1.3-billion-parameter model tuned with human feedback over a model 100 times larger without it. What does this show?', 'Training with human feedback can make a model more helpful than size alone', ['Bigger models are always worse', 'Human feedback makes models forget language', 'People cannot judge answers'], 'How a model is tuned matters, not only how big it is.']],
      xj: [['1948年、クロード・シャノンは、前の語にもとづいて次の語を選び、「英語への近似」を作りました。この早い実験は、今の言語モデルと何を共有する？', 'どちらも、本物の文の統計から、次に来そうなものを予測して文を作る', ['どちらもあらゆる文の意味をわかる', 'どちらもインターネット全体で学習した', 'どちらも数だけをあつかう'], '次の語の予測には長い歴史がある。変わったのは規模。'],
        ['2022年、OpenAI は、人のフィードバックで調整した13億パラメーターのモデルの答えが、それなしの100倍大きいモデルより好まれたと報告しました。これは何を示す？', '人のフィードバックによる学習は、大きさだけよりモデルを役立つものにしうる', ['大きいモデルはいつも悪い', '人のフィードバックでモデルはことばを忘れる', '人は答えを判断できない'], 'モデルの大きさだけでなく、どう調整するかが大事。']],
      f: { tr: 'Play "next-word machine" with a friend or by yourself. Start with "Yesterday I went to the," and let three people add one word each without seeing the whole sentence except the last word. Write down the result. Then explain why it may sound grammatical but make no sense, and what a real language model adds.',
        trj: '友だちと、またはひとりで「次の語マシン」をする。「きのう、わたしは」から始め、3人が、最後の語しか見ないで、1語ずつ足す。結果を書く。そのうえで、文法には合って聞こえても意味が通らないのはなぜか、本物の言語モデルは何を足すかを説明する。',
        tm: 'Result: "Yesterday I went to the park bench press conference room." Each person chose a word that fits after the previous word ("park bench," "bench press," "press conference," "conference room"), so each pair sounds natural, but the whole sentence has no meaning because nobody saw more than one word back. A real language model looks at thousands of earlier words at once and has learned from enormous amounts of text, so it keeps the topic and grammar consistent. But it is still predicting likely text, so it can sound right without being right.',
        tmj: '結果（英語の例）：「Yesterday I went to the park bench press conference room.」それぞれの人は前の語のあとに合う語を選んだ（park bench, bench press, press conference, conference room）ので、2語ずつは自然だが、だれも1語より前を見なかったので、文全体には意味がない。本物の言語モデルは、前の何千もの語を一度に見て、ばく大な文から学んでいるので、話題と文法を一貫させられる。それでも、ありそうな文を予測しているので、正しくなくても正しく聞こえることがある。',
        refs: ['Joseph Weizenbaum, "ELIZA—A Computer Program for the Study of Natural Language Communication between Man and Machine", Communications of the ACM 9 (1966)', 'Claude E. Shannon, "A Mathematical Theory of Communication", Bell System Technical Journal 27 (1948), Part I, Section 3', 'Long Ouyang and others, "Training Language Models to Follow Instructions with Human Feedback", arXiv:2203.02155 (2022)', 'Ashish Vaswani and others, "Attention Is All You Need", arXiv:1706.03762 (2017)'] },
      ...RD(src('Joseph Weizenbaum, "ELIZA—A Computer Program for the Study of Natural Language Communication between Man and Machine" (1966): the opening summary and Introduction, and the Discussion', 'ジョゼフ・ワイゼンバウム「ELIZA：人と機械の自然言語のやりとりを研究するコンピューター・プログラム」（1966年）：はじめのまとめと「はじめに」、「考察」（英語）', 'https://web.stanford.edu/class/linguist238/p36-weizenabaum.pdf', 42,
          'How does ELIZA use keywords and "reassembly rules"? Find the sentence about subjects who were hard to convince that ELIZA is not human. What does Weizenbaum say ELIZA shows about the illusion of understanding?', 'ELIZA は、かぎの語と「組み立て直しの決まり」をどう使うか。ELIZA が人間でないと納得させるのが難しかった人についての文を見つける。理解の錯覚について、ELIZA は何を示すとワイゼンバウムは言うか。'),
        src('Claude E. Shannon, "A Mathematical Theory of Communication" (1948), Part I, Section 3 "The Series of Approximations to English"', 'クロード・シャノン「通信の数学的理論」（1948年）第1部3節「英語への一連の近似」（英語）', 'https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf', 10,
          'Read the zero-order to second-order word approximations aloud. At which step does the text start to feel like English, and why?', '0次から2次の語の近似を声に出して読む。どの段階から英語らしく感じはじめるか。なぜか。'),
        src('Long Ouyang and others, "Training Language Models to Follow Instructions with Human Feedback" (InstructGPT, 2022), Section 1 "Introduction"', 'オウヤンら「人のフィードバックで指示にしたがう言語モデルを学習させる」（InstructGPT、2022年）1節「はじめに」（英語）', AX('2203.02155'), 14,
          'What problem with large language models do the authors want to fix? Describe the three steps of their method in plain words.', '著者たちは大規模言語モデルのどんな問題を直したいのか。方法の3つの段階をやさしいことばで説明する。'),
        tb('ds', '7.5', 'Natural Language Processing', '7-5-natural-language-processing', 25, 'What is a token, and what is a language model, according to the section? (You may skip the Python code.)', '節によると、トークンとは何か、言語モデルとは何か（Python のコードはとばしてよい）。'),
        qp('psy', 7, CTQ, 15)),
      px: [['Who wrote ELIZA, and when?', 'Joseph Weizenbaum, in 1966.', 'At MIT.'],
        ['How did ELIZA reply to "I am sad about my mother"?', 'With a question like "Why are you sad about your mother?"', 'It reused the user’s words.'],
        ['What is the core task of a large language model?', 'Predicting the next piece of text.', 'Again and again, adjusting when wrong.'],
        ['What is a large language model?', 'A huge neural network trained on enormous amounts of text.', 'It can write, translate and explain fluently.'],
        ['What happens after the first training?', 'The model is tuned with human feedback to be more helpful.', 'InstructGPT, 2022.'],
        ['Why should we use chatbots with care?', 'Their fluency can feel like understanding even when the content is wrong.', 'The ELIZA lesson still applies.']],
      pxj: [['ELIZA を書いたのはだれか。いつか。', 'ジョゼフ・ワイゼンバウム、1966年。', 'MIT で。'],
        ['「母のことで悲しい」に ELIZA はどう返したか。', '「なぜお母さんのことで悲しいのですか」のような質問で。', '使う人のことばを使い回した。'],
        ['大規模言語モデルの中心の仕事は何か。', '次の文字のかたまりを予測すること。', '何度もくりかえし、まちがえると調整する。'],
        ['大規模言語モデルとは何か。', 'ばく大な量の文で学習した、とても大きなニューラルネットワーク。', 'なめらかに書き、訳し、説明できる。'],
        ['最初の学習のあとに何をするか。', 'もっと役立つように、人のフィードバックでモデルを調整する。', 'InstructGPT、2022年。'],
        ['チャットボットを注意して使うべきなのはなぜか。', '中身がまちがっていても、なめらかさがわかっているように感じさせるから。', 'ELIZA の教訓は今もあてはまる。']]
    },
    lai9: {
      w: ['The cases did not exist: a chatbot had invented them, with realistic names, dates and quotes, and the lawyers had not checked.',
        'A hallucination is a confident answer that is false; a language model produces text that sounds right, which is not the same as being right.',
        'Checking important facts in reliable sources is the habit that catches hallucinations, because the user, not the tool, is responsible.'],
      wj: ['その判例は存在しなかった。チャットボットが、本物らしい名前・日付・引用とともに作り出し、弁護士は確かめていなかった。',
        'ハルシネーションとは、自信のあるまちがった答え。言語モデルは正しく聞こえる文を作るが、それは正しいことと同じではない。',
        '大事な事実をたしかな資料で確かめる習慣がハルシネーションをつかまえる。責任をもつのは道具でなく使う人だから。'],
      q: [['Why are hallucinations more likely with rare facts, exact numbers and quotations?', 'The model has seen little text about them, so it fills the gap with what sounds likely rather than what is true', ['Numbers are too big for computers', 'Quotations are protected by law', 'Rare facts are always false'], 'Less data means more guessing, and guesses come out sounding confident.'],
        ['You ask a chatbot for three studies on sleep and memory for your report. It lists three titles with authors and years. What should you do before citing them?', 'Search for each study in a library database or the journal to confirm it exists and says what the chatbot claims', ['Cite them at once, since they have authors and years', 'Ask the chatbot if it is sure, and trust its answer', 'Change the years so they look newer'], 'In the New York case the chatbot even said its fake cases were real.']],
      qj: [['ハルシネーションが、めずらしい事実・正確な数・引用で起きやすいのはなぜ？', 'モデルはそれについての文をあまり見ていないので、本当のことでなく、ありそうに聞こえることですき間をうめるから', ['数がコンピューターには大きすぎるから', '引用は法律で守られているから', 'めずらしい事実はいつもうそだから'], 'データが少ないほど推測がふえ、推測は自信ありげに出てくる。'],
        ['レポートのために、チャットボットに睡眠と記憶についての研究を3つたずねます。著者と年のついた3つの題が出てきます。引用する前に何をすべき？', 'それぞれの研究を図書館のデータベースや雑誌でさがし、存在して、チャットボットの言う内容かを確かめる', ['著者と年があるので、すぐ引用する', 'チャットボットに本当かたずね、その答えを信じる', '新しく見えるように年を変える'], 'ニューヨークの事件では、チャットボットは自分のにせの判例を本物だとさえ言った。']],
      x: [['In the New York case, one lawyer asked the chatbot "Is Varghese a real case" and it said yes. What does this show?', 'Asking the same tool to check itself is not real checking; you need an independent source', ['The chatbot was telling the truth', 'Lawyers should never ask questions', 'The case became real after the chatbot said so'], 'A tool that invents an answer can also invent its confirmation.'],
        ['The judge wrote that there is nothing improper about using a reliable AI tool for help, but lawyers have a gatekeeping duty. What does "gatekeeping" mean here?', 'The lawyer must check what goes into the court filing and is responsible for its accuracy, whatever tool helped', ['Lawyers must stand at the court door', 'Only judges may use AI', 'AI tools must be locked away'], 'Responsibility stays with the human who submits the work.']],
      xj: [['ニューヨークの事件で、弁護士の1人はチャットボットに「ヴァルギーズは本物の判例か」とたずね、チャットボットは「はい」と答えました。これは何を示す？', '同じ道具に自分を確かめさせても本当の確認にならない。独立した資料がいる', ['チャットボットは本当のことを言っていた', '弁護士は決して質問してはならない', 'チャットボットが言ったので判例が本物になった'], '答えを作り出す道具は、その確認も作り出しうる。'],
        ['裁判官は、たしかな AI の道具を手助けに使うことに不適切な点はないが、弁護士には門番の義務があると書きました。ここで「門番」とはどういう意味？', 'どんな道具が手伝っても、弁護士は裁判所に出すものを確かめ、その正確さに責任をもつ', ['弁護士は裁判所の戸口に立たなければならない', '裁判官だけが AI を使える', 'AI の道具はしまっておかなければならない'], '責任は、作品を出す人間に残る。']],
      f: { tr: 'Ask any chatbot for three facts about your town’s history, with sources. Check each fact and source yourself. Write a short report: which were correct, which were wrong or unverifiable, and one rule you will follow next time.',
        trj: 'どれかのチャットボットに、自分の町の歴史について3つの事実を、出典とともにたずねる。それぞれの事実と出典を自分で確かめる。短い報告を書く：どれが正しく、どれがまちがいか確かめられなかったか、次に守る決まりを1つ。',
        tm: 'I asked about the history of my district. Fact 1, the year the train station opened, matched the railway company’s website. Fact 2, the name of a famous person born there, was correct, but the "source" the chatbot gave was a book I could not find in any library catalog. Fact 3, the population in 1960, did not match the national statistics office, which gave a number about 20 percent lower. Rule for next time: I will use a chatbot only to find leads, and I will cite only sources that I have opened and read myself.',
        tmj: '自分の地区の歴史についてたずねた。事実1の駅が開いた年は、鉄道会社のサイトと合った。事実2のそこで生まれた有名な人の名前は正しかったが、チャットボットがあげた「出典」は、どの図書館の目録にも見つからない本だった。事実3の1960年の人口は、国の統計の役所とちがい、役所の数は約20%少なかった。次の決まり：チャットボットは手がかりさがしにだけ使い、自分で開いて読んだ資料だけを引用する。',
        refs: ['Mata v. Avianca, Inc., No. 22-cv-1461 (PKC), Opinion and Order on Sanctions (S.D.N.Y. June 22, 2023)', 'Ziwei Ji and others, "Survey of Hallucination in Natural Language Generation", ACM Computing Surveys 55 (2023)'] },
      ...RD(src('Mata v. Avianca, Inc., Opinion and Order on Sanctions, U.S. District Court for the Southern District of New York (June 22, 2023): the opening summary and the Findings of Fact', 'マタ対アビアンカ事件、制裁についての意見と命令、ニューヨーク南部地区連邦地方裁判所（2023年6月22日）：はじめのまとめと事実の認定（英語）', 'https://storage.courtlistener.com/recap/gov.uscourts.nysd.575368/gov.uscourts.nysd.575368.54.0.pdf', 53,
          'List the steps by which the fake cases reached the court. At which two moments could the lawyers have caught the problem? What did they do instead?', 'にせの判例が裁判所に届くまでの段階をならべる。弁護士が問題に気づけた2つの時点はどこか。かわりに何をしたか。'),
        src('Ziwei Ji and others, "Survey of Hallucination in Natural Language Generation" (2023), Sections 1 and 2 (introduction and definitions)', 'ジーら「自然言語生成におけるハルシネーションの調査」（2023年）1節と2節（はじめにと定義、英語）', AX('2202.03629'), 15,
          'What is the difference between intrinsic and extrinsic hallucination? Which kind were the fake court cases?', '内在的なハルシネーションと外在的なハルシネーションのちがいは何か。にせの判例はどちらか。'),
        tb('ds', '10.2', 'Validating Your Model', '10-2-validating-your-model', 30, 'Why must a model be validated on data it was not trained on? Connect this to checking a chatbot’s answers (you may skip the Python code).', 'モデルを、学習に使わなかったデータで検証しなければならないのはなぜか。チャットボットの答えを確かめることと結びつける（Python のコードはとばしてよい）。'),
        qp('ds', 10, CT, 15)),
      px: [['What happened in the New York case in 2023?', 'Two lawyers cited court cases that did not exist; a chatbot had invented them, and the court fined them.', 'Mata v. Avianca.'],
        ['How large was the penalty, and what else did the court order?', 'A $5,000 penalty, and letters to their client and to the judges falsely named as authors of the fake opinions.', 'Opinion of June 22, 2023.'],
        ['What is a hallucination in AI?', 'A confident answer that is false.', 'Sounding right is not being right.'],
        ['When are hallucinations more likely?', 'With rare facts, exact numbers, quotes and sources.', 'Where the model has seen little data.'],
        ['Name three habits that protect you.', 'Check important facts in reliable sources, ask where information comes from, and remember you are responsible.', 'A habit, not a trick.'],
        ['Why is asking the chatbot "are you sure?" not enough?', 'It can confirm its own invention; checking needs an independent source.', 'The lawyers asked, and it said yes.']],
      pxj: [['2023年のニューヨークの事件で何が起きたか。', '弁護士2人が、存在しない判例を引用した。チャットボットが作り出したもので、裁判所は2人に制裁金を科した。', 'マタ対アビアンカ事件。'],
        ['制裁金はいくらで、裁判所はほかに何を命じたか。', '5000ドルの制裁金と、依頼人と、にせの判決を書いたとされた裁判官への手紙。', '2023年6月22日の意見。'],
        ['AI のハルシネーションとは何か。', '自信のあるまちがった答え。', '正しく聞こえることは正しいことではない。'],
        ['ハルシネーションが起きやすいのはいつか。', 'めずらしい事実・正確な数・引用・出典。', 'モデルが見たデータが少ないところ。'],
        ['身を守る習慣を3つあげる。', '大事な事実をたしかな資料で確かめる、情報の出どころをたずねる、責任は自分にあると覚えておく。', 'こつでなく習慣。'],
        ['チャットボットに「本当？」とたずねるだけでは足りないのはなぜか。', '自分の作り話を自分で確認しうるから。確かめるには独立した資料がいる。', '弁護士がたずね、チャットボットは「はい」と言った。']]
    },
    lai10: {
      w: ['We remember what we work hard to recall and explain, so active practice builds memory better than only reading answers.',
        'Being specific and giving context, such as your level and an example, lets the AI give help that fits you.',
        'Used for hints, questions and feedback instead of final answers, AI supports your thinking like a patient tutor.'],
      wj: ['わたしたちは、がんばって思い出し説明したことを覚えている。だから、答えを読むだけより、自分でやる練習の方が記憶を作る。',
        'くわしく言い、自分のレベルや例のような背景を伝えると、AI は自分に合った手助けができる。',
        '最後の答えでなく、ヒント・問い・フィードバックに使うと、AI は気長な家庭教師のように考えを支える。'],
      q: [['Why can getting a final answer from AI reduce learning even when the answer is correct?', 'You skip the effort of recalling and working it out, and that effort is what builds lasting memory and understanding', ['Correct answers are bad for the brain', 'AI answers are always too long', 'Final answers are against the law'], 'Effortful retrieval is what makes learning stick.'],
        ['You have a test on fractions next week. Which way of using AI fits this lecture best?', 'Ask it to give you practice problems one at a time and hints only when you are stuck, then explain your method back to it', ['Ask it to solve all the homework so you can copy it', 'Ask it to write a summary and read it once', 'Ask it to take the test for you'], 'Practice, hints and explaining back turn AI into a tutor.']],
      qj: [['答えが正しくても、AI から最後の答えをもらうと学びがへりうるのはなぜ？', '思い出して自分で解く努力をとばしてしまい、その努力こそが長く残る記憶と理解を作るから', ['正しい答えは脳に悪いから', 'AI の答えはいつも長すぎるから', '最後の答えは法律違反だから'], '努力して思い出すことが、学びを定着させる。'],
        ['来週、分数のテストがあります。この講にいちばん合う AI の使い方は？', '練習問題を1問ずつ出してもらい、つまずいたときだけヒントをもらい、自分のやり方を説明し返す', ['宿題を全部解いてもらってうつす', 'まとめを書いてもらって1回読む', 'テストを代わりに受けてもらう'], '練習・ヒント・説明し返すことで、AI は家庭教師になる。']],
      x: [['A 2024 study by Lehmann and colleagues found that students who used an AI model to generate solutions covered more topics but understood each one less. Students who asked it for explanations understood more. What is the main lesson?', 'How you use AI matters: replacing your own work hurts understanding, while using it to explain helps', ['AI always harms learning', 'AI always improves learning', 'The number of topics is all that matters'], 'Substitute versus complement.'],
        ['In the 1880s, Hermann Ebbinghaus measured how fast he forgot lists of nonsense syllables. One day after learning, the "savings" when relearning were only about one third. How should this shape your AI-assisted study?', 'Plan to review and test yourself again over the following days, for example by asking AI to quiz you later', ['Study everything once the night before', 'Never review, since forgetting is natural', 'Only read AI summaries'], 'Forgetting is fast, so spaced practice is needed.']],
      xj: [['2024年のレーマンらの研究は、AI に解答を作らせた学生は多くの話題をあつかえたが、1つ1つの理解は浅くなったと見つけました。説明をたずねた学生はもっと理解しました。いちばんの教訓は？', 'AI をどう使うかが大事。自分の作業をおきかえると理解が下がり、説明に使うと助けになる', ['AI はいつも学びを害する', 'AI はいつも学びをよくする', '話題の数だけが大事'], 'おきかえか、補うか。'],
        ['1880年代、ヘルマン・エビングハウスは、意味のない音節の一覧をどれだけ速く忘れるかを測りました。学んだ1日後、学び直しの「節約」は約3分の1だけでした。これは AI を使った勉強をどう形づくるべき？', 'その後の数日にわたって、復習し自分をテストする計画を立てる。たとえば、あとで AI にクイズを出してもらう', ['前の晩に全部を1回だけ勉強する', '忘れるのは自然なので復習しない', 'AI のまとめだけを読む'], '忘れるのは速いので、間をあけた練習がいる。']],
      f: { tr: 'Write a prompt that turns a chatbot into a tutor, not an answer machine, for a topic you are studying now. Include who you are, what you want, what the AI must not do, and how you will show you understood. Then write how you would check its explanations.',
        trj: '今勉強している話題について、チャットボットを答えの機械でなく家庭教師にするプロンプトを書く。自分がだれか、何をしたいか、AI がしてはいけないこと、わかったことをどう示すかを入れる。そのうえで、説明をどう確かめるかを書く。',
        tm: 'Prompt: "I am a first-year university student learning about photosynthesis for a biology test next week. I understand that plants need light, but I mix up the light-dependent reactions and the Calvin cycle. Please do not give me a full summary or the answers. Ask me one question at a time, starting easy, and give a hint only if I ask for one. After five questions, ask me to explain the whole process in my own words and point out anything missing." Checking: I will compare its explanations with my textbook chapter and my teacher’s slides, and mark anything that disagrees to ask in class.',
        tmj: 'プロンプト：「わたしは大学1年生で、来週の生物のテストのために光合成を学んでいます。植物に光がいることはわかりますが、光にたよる反応とカルビン回路をまちがえます。まとめや答えは出さないでください。やさしいものから1問ずつ質問し、わたしがたのんだときだけヒントをください。5問のあと、全体の流れを自分のことばで説明させ、足りないところを指摘してください」。確かめ方：説明を教科書の章と先生のスライドとくらべ、合わないところに印をつけて授業でたずねる。',
        refs: ['Matthias Lehmann, Philipp B. Cornelius and Fabian J. Sting, "AI Meets the Classroom: When Do Large Language Models Harm Learning?", arXiv:2409.09047 (2024)', 'Hermann Ebbinghaus, Memory: A Contribution to Experimental Psychology (1885; English 1913), Chapter 7', 'Henry L. Roediger III and Jeffrey D. Karpicke, "Test-Enhanced Learning", Psychological Science 17 (2006)'] },
      ...RD(src('Matthias Lehmann, Philipp B. Cornelius and Fabian J. Sting, "AI Meets the Classroom: When Do Large Language Models Harm Learning?" (2024), the abstract, introduction and concluding discussion', 'レーマン、コルネリウス、スティング「AI が教室に来る：大規模言語モデルが学びを害するのはいつか」（2024年）の要旨・はじめに・最後の考察（英語）', AX('2409.09047'), 20,
          'What is the difference between using AI as a "substitute" and as a "complement"? What did the study find about students with low and high prior knowledge?', 'AI を「おきかえ」に使うことと「補い」に使うことのちがいは何か。前の知識が少ない学生と多い学生について、研究は何を見つけたか。'),
        src('Hermann Ebbinghaus, Memory: A Contribution to Experimental Psychology (1885; English translation 1913), Chapter 7 "Retention and Obliviscence as a Function of the Time"', 'ヘルマン・エビングハウス『記憶について』（1885年、英訳1913年）7章「時間の関数としての保持と忘却」（英語）', 'http://psychclassics.yorku.ca/Ebbinghaus/memory7.htm', 34,
          'What is the "savings" method? Copy his numbers for 20 minutes, 1 hour, 1 day and 31 days. What do they say about when to review?', '「節約」の方法とは何か。20分・1時間・1日・31日の数を書きうつす。それは、いつ復習すべきかについて何を言うか。'),
        tb('psy', '8.1', 'How Memory Functions', '8-1-how-memory-functions', 28, 'Explain encoding, storage and retrieval. Which step does copying an AI answer skip?', '符号化・貯蔵・検索を説明する。AI の答えをうつすと、どの段階をとばすか。'),
        tb('psy', '8.4', 'Ways to Enhance Memory', '8-4-ways-to-enhance-memory', 11, 'Choose two memory strategies from the section and write how an AI tutor could help you use each.', '節から記憶の方法を2つ選び、AI の家庭教師がそれぞれを使うのをどう助けられるかを書く。'),
        qp('psy', 8, RV, 15)),
      px: [['What kind of practice helps us remember?', 'Working hard to recall and explain, not only reading.', 'The testing effect.'],
        ['Name three ways an AI assistant can help you learn.', 'Explain an idea in different ways, quiz you, and give feedback on your writing.', 'In seconds.'],
        ['What is the risk of AI in learning?', 'It can hand you the answer so you skip the thinking.', 'Then little is learned.'],
        ['Give three tips for asking AI to help you learn.', 'Be specific, give context such as your level, and ask for hints or questions instead of final answers.', 'Then explain back in your own words.'],
        ['What did Ebbinghaus find about forgetting?', 'Much is forgotten quickly; after one day, relearning saved only about a third of the original effort.', 'His forgetting curve.'],
        ['What did Lehmann and colleagues find?', 'Using AI to generate solutions covered more topics but less understanding; asking for explanations increased understanding.', 'How you use it matters.']],
      pxj: [['記憶を助けるのはどんな練習か。', '読むだけでなく、がんばって思い出し説明すること。', 'テスト効果。'],
        ['AI のアシスタントが学びを助けられる方法を3つあげる。', '考えをいろいろな言い方で説明する、クイズを出す、書いたものにフィードバックする。', '数秒で。'],
        ['学びにおける AI の危険は何か。', '答えを手わたして、考えることをとばさせうること。', 'すると、ほとんど学べない。'],
        ['学ぶために AI にたのむときのこつを3つあげる。', 'くわしく言う、自分のレベルのような背景を伝える、最後の答えでなくヒントや問いをたのむ。', 'そのあと自分のことばで説明し返す。'],
        ['エビングハウスは忘れることについて何を見つけたか。', '多くはすぐ忘れる。1日後、学び直しで節約できたのは、もとの努力の約3分の1だけ。', '忘却曲線。'],
        ['レーマンらは何を見つけたか。', 'AI に解答を作らせると話題は多くなるが理解は浅くなり、説明をたずねると理解がふえた。', '使い方が大事。']]
    },
    lai11: {
      w: ['The tool learned from about ten years of résumés, mostly from men, and gave lower scores to those that included the word "women’s."',
        'No one told it to be unfair; it learned patterns in past data, and those patterns reflected past unfairness.',
        'Checking results for different groups and keeping humans responsible helps catch and fix bias before it causes harm.'],
      wj: ['その道具は、おもに男性からの約10年分の履歴書から学び、「女性の」という語をふくむ履歴書に低い点をつけた。',
        'だれも不公平になれとは言っていない。過去のデータのパターンを学び、そのパターンが過去の不公平を映していた。',
        'グループごとの結果を調べ、人が責任をもちつづけることで、害が出る前にかたよりを見つけて直せる。'],
      q: [['Why can an algorithm be unfair even when no programmer intended it?', 'It learns patterns from past data, and if the past was unfair, the patterns carry that unfairness forward', ['Computers dislike certain people', 'Programmers always hide unfair rules', 'Algorithms cannot use data'], 'Bias can be inherited from data, not only written in.'],
        ['A bank’s loan AI approves 80 percent of applicants from one area and 40 percent from another, even though income levels are similar. What is the best first step?', 'Investigate which features drive the gap, test results across groups, and have humans review decisions while it is fixed', ['Keep using it because computers are neutral', 'Hide the approval rates from the public', 'Let the AI decide alone to avoid human bias'], 'Fairness has to be checked and designed in.']],
      qj: [['プログラマーがそうするつもりでなくても、アルゴリズムが不公平になりうるのはなぜ？', '過去のデータからパターンを学ぶので、過去が不公平なら、パターンがその不公平を先へ運ぶから', ['コンピューターは特定の人がきらいだから', 'プログラマーはいつも不公平な決まりをかくすから', 'アルゴリズムはデータを使えないから'], 'かたよりは、書きこまれるだけでなく、データから受けつがれうる。'],
        ['ある銀行のローンの AI は、収入は同じくらいなのに、ある地区の申しこみの80%を、別の地区の40%を認めます。いちばんよい最初の一歩は？', 'どの特徴が差を生むかを調べ、グループごとに結果をためし、直すあいだは人が判断を見直す', ['コンピューターは中立なので使いつづける', '認められた割合を公にかくす', '人のかたよりをさけるため AI だけに決めさせる'], '公平さは、確かめて設計に組みこまなければならない。']],
      x: [['In 2018, Joy Buolamwini and Timnit Gebru tested commercial face-analysis systems. Error rates were up to 34.7 percent for darker-skinned women but at most 0.8 percent for lighter-skinned men. What was a likely cause?', 'The data used to build and test the systems had far fewer images of darker-skinned women', ['Darker-skinned women are harder to photograph by law', 'The systems were designed only for men on purpose', 'Light skin makes cameras work faster'], 'Who is in the data shapes who the system serves well.'],
        ['NIST tested 189 face recognition algorithms in 2019 and found higher false positive rates for East Asian faces in many algorithms, but a number of algorithms developed in China did not show this. What does this suggest?', 'Differences depend partly on the training data, so more representative data can reduce the gap', ['Face recognition is equally accurate for everyone', 'East Asian faces cannot be recognized', 'Only Chinese algorithms were tested'], 'Bias is not fixed; it changes with data and design.']],
      xj: [['2018年、ジョイ・ブオラムウィニとティムニット・ゲブルは、会社の顔分析のしくみをためしました。誤りは、肌の色の濃い女性で最大34.7%、肌の色の明るい男性で最大0.8%でした。考えられる原因は？', 'しくみを作りためすデータに、肌の色の濃い女性の画像がずっと少なかった', ['法律で肌の色の濃い女性は写真がとりにくい', 'しくみはわざと男性だけのために作られた', '明るい肌でカメラが速く動く'], 'データにだれがいるかが、しくみがだれによく役立つかを決める。'],
        ['NIST は2019年に189の顔認識アルゴリズムをためし、多くで東アジアの顔の誤った一致が多いが、中国で開発された一部のアルゴリズムではそうでないと見つけました。これは何を示す？', '差は学習データにも左右されるので、もっと代表的なデータで差をへらせる', ['顔認識はだれにも同じように正確', '東アジアの顔は認識できない', '中国のアルゴリズムだけがためされた'], 'かたよりは固定でなく、データと設計で変わる。']],
      f: { tr: 'Audit an imaginary AI that ranks applicants for a part-time job. Write four checks you would run before using it, what result in each check would worry you, and what you would do about it.',
        trj: 'アルバイトの応募者を順位づける想像上の AI を監査する。使う前に行う4つの確認、それぞれの確認でどんな結果なら心配か、どうするかを書く。',
        tm: '1. Compare pass rates by gender, age group and nationality; a gap larger than 20 percent would worry me, and I would look for the features causing it. 2. Look at which words or features raise or lower scores; if words like "women’s" or a school in a poor area lower scores, I would remove or reweight them. 3. Test it on fake résumés that are identical except for name; different scores would show name-based bias, and I would stop using it until fixed. 4. Ask a human team to review a random sample of its decisions every month; if they disagree often, the AI would only suggest, not decide.',
        tmj: '1. 性別・年齢層・国籍ごとに通過率をくらべる。20%より大きい差があれば心配なので、原因の特徴をさがす。2. どの語や特徴が点を上げ下げするかを見る。「女性の」のような語や、まずしい地区の学校で点が下がるなら、それを外すか重みを変える。3. 名前だけちがう、ほかは同じにせの履歴書でためす。点がちがえば名前によるかたよりなので、直るまで使うのをやめる。4. 毎月、人のチームに判断の一部をランダムに見直してもらう。よく意見がちがうなら、AI は提案だけにして決めさせない。',
        refs: ['Joy Buolamwini and Timnit Gebru, "Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification", Proceedings of Machine Learning Research 81 (2018)', 'Patrick Grother, Mei Ngan and Kayee Hanaoka, Face Recognition Vendor Test Part 3: Demographic Effects, NISTIR 8280 (2019)', 'Jeffrey Dastin, "Amazon scraps secret AI recruiting tool that showed bias against women", Reuters (October 10, 2018)'] },
      ...RD(src('Joy Buolamwini and Timnit Gebru, "Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification" (2018)', 'ブオラムウィニとゲブル「ジェンダー・シェーズ：会社の性別分類における交差的な正確さの差」（2018年、英語）', 'https://proceedings.mlr.press/v81/buolamwini18a/buolamwini18a.pdf', 50,
          'Why did the authors build a new benchmark of parliament members’ faces? Which group had the highest error rate, and which the lowest? What do they recommend?', '著者たちはなぜ議員の顔で新しい基準を作ったか。誤りがいちばん多いグループと少ないグループはどれか。何をすすめるか。'),
        src('Patrick Grother, Mei Ngan and Kayee Hanaoka, NISTIR 8280, Face Recognition Vendor Test Part 3: Demographic Effects (2019), the Executive Summary', 'グロザー、ガン、ハナオカ『顔認識ベンダーテスト 第3部：人口統計による差』NISTIR 8280（2019年）の要約（英語）', 'https://nvlpubs.nist.gov/nistpubs/ir/2019/NIST.IR.8280.pdf', 18,
          'What is the difference between a false positive and a false negative in face recognition? Which is more dangerous for someone wrongly accused, and why?', '顔認識での誤った一致（偽陽性）と見のがし（偽陰性）のちがいは何か。まちがって疑われる人にとって危ないのはどちらか。なぜか。'),
        tb('ds', '8.1', 'Ethics in Data Collection', '8-1-ethics-in-data-collection', 30, 'How can the way data are collected create bias before any model is built? Give one example from the section.', 'モデルを作る前から、データの集め方がかたよりを生むのはどうしてか。節から例を1つあげる。'),
        tb('ds', '8.2', 'Ethics in Data Analysis and Modeling', '8-2-ethics-in-data-analysis-and-modeling', 24, 'Which steps does the section recommend to check a model for fairness?', '節は、モデルの公平さを確かめるためにどんな段階をすすめるか。')),
      px: [['What did Amazon’s experimental hiring tool learn?', 'To give lower scores to résumés that included the word "women’s."', 'Reported in 2018.'],
        ['What data was the tool trained on?', 'About ten years of résumés sent to the company, mostly from men.', 'Common in the tech industry then.'],
        ['What is algorithmic bias?', 'Unfair results from an algorithm, often because it learned patterns from unfair past data.', 'No one has to program it.'],
        ['Name three areas where algorithmic bias can appear.', 'Hiring, loans and face recognition.', 'And more.'],
        ['What did Gender Shades find?', 'Commercial systems had error rates up to 34.7 percent for darker-skinned women and at most 0.8 percent for lighter-skinned men.', 'Buolamwini and Gebru, 2018.'],
        ['How can algorithmic bias be fixed?', 'Check results for different groups, improve the data, and keep humans responsible for important decisions.', 'Fairness must be designed in.']],
      pxj: [['アマゾンの実験的な採用の道具は何を学んだか。', '「女性の」という語をふくむ履歴書に低い点をつけること。', '2018年に報道。'],
        ['道具は何のデータで学習したか。', '会社に送られた約10年分の履歴書で、おもに男性から。', '当時の IT 業界ではふつうだった。'],
        ['アルゴリズムのかたよりとは何か。', 'アルゴリズムの不公平な結果。不公平な過去のデータからパターンを学んだことが多い。', 'だれかがプログラムする必要はない。'],
        ['アルゴリズムのかたよりが出うる分野を3つあげる。', '採用、ローン、顔認識。', 'ほかにもある。'],
        ['ジェンダー・シェーズは何を見つけたか。', '会社のしくみの誤りは、肌の色の濃い女性で最大34.7%、肌の色の明るい男性で最大0.8%だった。', 'ブオラムウィニとゲブル、2018年。'],
        ['アルゴリズムのかたよりはどう直せるか。', 'グループごとに結果を調べ、データをよくし、大事な判断には人が責任をもつ。', '公平さは設計に組みこむ。']]
    },
    lai12: {
      w: ['Criminals used AI to copy the boss’s voice, with the right accent and way of speaking, so the call sounded real.',
        'A deepfake is fake audio, images or video made with AI that look or sound real.',
        'Calling back on a number you already know checks the request through a second channel the criminal does not control.'],
      wj: ['犯人は AI で社長の声をまね、なまりも話し方も同じにしたので、電話は本物に聞こえた。',
        'ディープフェイクとは、AI で作った、本物のように見えたり聞こえたりするにせの音声・画像・動画。',
        '自分がもう知っている番号にかけ直すと、犯人があやつれない別の道でたのみを確かめられる。'],
      q: [['Why do deepfake scams so often say the request is urgent?', 'Urgency pushes people to act before they stop to check through another channel', ['Urgent requests are always real', 'Deepfakes only work quickly because they fade', 'Banks close early on urgent days'], 'Time pressure is a classic tool of fraud; slowing down is a defense.'],
        ['Your grandmother gets a call that sounds exactly like you, crying and asking for money because of an accident. Which plan would protect her best?', 'Agree on a family code word in advance and tell her to hang up and call you back on your usual number', ['Tell her to send money fast if the voice sounds right', 'Post more videos of your voice online so she recognizes it', 'Tell her to keep the call secret from the family'], 'A shared secret and a second channel beat a perfect fake voice.']],
      qj: [['ディープフェイクの詐欺が、たのみを「急ぎ」と言うことが多いのはなぜ？', '急がせると、人は別の道で確かめるために立ち止まる前に動いてしまうから', ['急ぎのたのみはいつも本物だから', 'ディープフェイクは消えるので速くないと働かないから', '急ぎの日は銀行が早くしまるから'], '時間でせかすのは詐欺の古い手。ゆっくりすることが守りになる。'],
        ['おばあさんに、あなたそっくりの声で、事故のせいで泣きながらお金をたのむ電話がかかってきます。おばあさんをいちばん守れる計画は？', '前もって家族の合いことばを決め、電話を切っていつもの番号であなたにかけ直すよう伝えておく', ['声が合っていればすぐお金を送るよう言う', 'おばあさんがわかるように、自分の声の動画をもっとネットにのせる', '電話のことは家族にひみつにするよう言う'], '共有した秘密と別の道は、完ぺきなにせの声に勝つ。']],
      x: [['In 2024, an employee of a company in Hong Kong paid about 25 million US dollars after a video call in which the other "colleagues," including a senior manager, were deepfakes. What new danger does this case show compared with the 2019 voice call?', 'Deepfakes can now fake several people on live video at once, so even seeing faces is not proof', ['Video calls are always safe from fraud', 'Only voices can be faked', 'The money was returned automatically'], 'Seeing is no longer believing; verification must not depend on the same channel.'],
        ['The FBI advises people to limit the photos and voice recordings they share publicly. Why does this reduce risk?', 'Criminals need samples of a person’s face and voice to build a convincing deepfake', ['Public photos make phones slower', 'The law forbids sharing photos', 'Deepfakes can only use private data'], 'Less raw material makes cloning harder.']],
      xj: [['2024年、香港のある会社の社員は、上司をふくむ相手の「同僚」がみなディープフェイクだったビデオ会議のあと、約2500万米ドルを払いました。2019年の音声の電話にくらべて、この事件はどんな新しい危険を示す？', 'ディープフェイクで、今は何人もの人を同時に生のビデオでにせられるので、顔が見えても証拠にならない', ['ビデオ会議はいつも詐欺から安全', 'にせられるのは声だけ', 'お金は自動で返された'], '見ることはもう信じることではない。確かめ方は同じ道にたよってはならない。'],
        ['FBI は、公開する写真や声の録音をへらすよう人々にすすめます。これで危険がへるのはなぜ？', '犯人は、本物らしいディープフェイクを作るのに、その人の顔と声の見本が必要だから', ['公開した写真で携帯が遅くなるから', '法律が写真の共有を禁じているから', 'ディープフェイクは非公開のデータしか使えないから'], '材料が少ないほど、まねするのが難しい。']],
      f: { tr: 'Write a one-page "deepfake safety plan" for your family or workplace. Include a verification rule for money requests, a code word or callback rule, what to do if someone is fooled, and how to explain the plan to an older relative in three sentences.',
        trj: '家族か職場のための1ページの「ディープフェイク安全計画」を書く。お金のたのみを確かめる決まり、合いことばかかけ直しの決まり、だれかがだまされたときにすること、年上の親せきに計画を3文で説明する言い方を入れる。',
        tm: 'Verification rule: any request for money, passwords or bank details by phone, message or video is confirmed through a second channel before acting, even if the person looks or sounds right. Code word: our family uses a code word known only to us; if the caller cannot say it, we hang up and call back on the number saved in our phones. If someone is fooled: call the bank at once to stop the transfer, report to the police and the national fraud hotline, and do not feel ashamed, because these tricks fool experts too. For grandma: "Machines can now copy our voices. If I ever call asking for money, ask me our secret word. If I do not know it, hang up and call me back."',
        tmj: '確かめる決まり：電話・メッセージ・ビデオでお金・パスワード・口座の情報をたのまれたら、相手がそれらしく見えても聞こえても、動く前に別の道で確かめる。合いことば：家族だけが知る合いことばを使う。言えなければ電話を切り、携帯に保存した番号にかけ直す。だまされたとき：すぐ銀行に電話して送金を止め、警察と国の詐欺の窓口に届ける。専門家もだまされる手口なので、はずかしく思わない。おばあさんへ：「今は機械がわたしたちの声をまねできるの。わたしがお金をたのむ電話をしたら、ひみつのことばを聞いて。言えなかったら切って、かけ直してね」。',
        refs: ['Federal Bureau of Investigation, Internet Crime Complaint Center, "Criminals Use Generative Artificial Intelligence to Facilitate Financial Fraud", Public Service Announcement I-120324-PSA (December 3, 2024)', 'Yisroel Mirsky and Wenke Lee, "The Creation and Detection of Deepfakes: A Survey", ACM Computing Surveys 54 (2021)', 'Robert Chesney and Danielle Keats Citron, "Deep Fakes: A Looming Challenge for Privacy, Democracy, and National Security", California Law Review 107 (2019)'] },
      ...RD(src('Federal Bureau of Investigation, Internet Crime Complaint Center, "Criminals Use Generative Artificial Intelligence to Facilitate Financial Fraud" (Public Service Announcement, December 3, 2024)', 'アメリカ連邦捜査局（FBI）インターネット犯罪苦情センター「犯罪者は金融詐欺に生成 AI を使う」（注意喚起、2024年12月3日、英語）', 'https://www.ic3.gov/PSA/2024/PSA241203', 7,
          'List the kinds of AI-generated content the FBI describes (text, images, audio, video). Copy three of its tips and rank them by how easy they are for your family.', 'FBI がえがく、AI で作られたものの種類（文・画像・音声・動画）をならべる。そのこつを3つ書きうつし、家族にとってのやりやすさで順位をつける。'),
        src('Yisroel Mirsky and Wenke Lee, "The Creation and Detection of Deepfakes: A Survey" (2021), Sections 1 and 2', 'ミルスキーとリー「ディープフェイクの作成と検出：調査」（2021年）1節と2節（英語）', AX('2004.11138'), 18,
          'What four kinds of deepfakes do the authors describe (such as reenactment and replacement)? Which kind was used in the 2019 phone call?', '著者たちがえがくディープフェイクの4つの種類（再演・おきかえなど）は何か。2019年の電話で使われたのはどれか。'),
        tb('cs', '14.3', 'Governing the Use of Cyber Resources', '14-3-governing-the-use-of-cyber-resources', 16, 'Which rules or laws about misuse of digital tools does the section describe? Would they cover a deepfake fraud?', '節は、デジタルの道具の悪用についてどんな決まりや法律をえがくか。ディープフェイクの詐欺もふくむか。'),
        tb('be', '10.4', 'Robotics, Artificial Intelligence, and the Workplace of the Future', '10-4-robotics-artificial-intelligence-and-the-workplace-of-the-future', 14, 'What duties do companies have when AI can imitate their leaders? Use one idea from the section.', 'AI が会社の上の人をまねられるとき、会社にはどんな義務があるか。節の考えを1つ使う。'),
        tb('ds', '8.3', 'Ethics in Visualization and Reporting', '8-3-ethics-in-visualization-and-reporting', 19, 'How can images and charts mislead even without AI? Which of the section’s rules would help against deepfakes?', 'AI がなくても、画像やグラフが人をまどわせるのはどうしてか。節の決まりのどれがディープフェイクへの守りに役立つか。'),
        qp('cs', 14, RV, 15),
        qp('cs', 14, CQ, 15)),
      px: [['What happened to the UK energy company in 2019?', 'Its head sent about 220,000 euros after a call from a voice that sounded like his German boss but was made with AI.', 'A voice deepfake.'],
        ['What is a deepfake?', 'Fake audio, images or video made with AI that look or sound real.', 'Used for fraud, political lies or attacks on reputation.'],
        ['Name three harmful uses of deepfakes.', 'Fraud, lies in politics, and hurting people’s reputations.', 'From the lecture.'],
        ['What should you do with urgent requests for money or secrets?', 'Slow down and be careful, because urgency is a common fraud tool.', 'Check before acting.'],
        ['What is a second channel?', 'Another way to confirm a request, such as calling back on a number you already know.', 'The criminal cannot control it.'],
        ['Why think before sharing your voice and face widely?', 'Criminals can use those samples to make deepfakes of you.', 'Limit what you post.']],
      pxj: [['2019年、イギリスのエネルギー会社で何が起きたか。', '社長が、ドイツの上司のように聞こえるが AI で作られた声の電話のあと、約22万ユーロを送った。', '声のディープフェイク。'],
        ['ディープフェイクとは何か。', 'AI で作った、本物のように見えたり聞こえたりするにせの音声・画像・動画。', '詐欺・政治のうそ・評判をきずつけることに使われる。'],
        ['ディープフェイクの害のある使い道を3つあげる。', '詐欺、政治のうそ、人の評判をきずつけること。', '講から。'],
        ['お金や秘密を急いでたのまれたらどうすべきか。', 'ゆっくり注意する。急がせるのは詐欺によくある手だから。', '動く前に確かめる。'],
        ['別の道とは何か。', 'たのみを確かめる別の方法。たとえば、もう知っている番号にかけ直すこと。', '犯人はそれをあやつれない。'],
        ['声や顔を広く共有する前に考えるべきなのはなぜか。', '犯人がその見本で、あなたのディープフェイクを作れるから。', 'のせるものをへらす。']]
    },
    lai13: {
      w: ['ATMs made each branch cheaper to run, so banks opened more branches, and the total number of tellers did not fall for a long time.',
        'Tellers spent less time counting cash and more time helping customers and offering services.',
        'Technology usually takes over particular tasks, so jobs change shape before, or instead of, disappearing.'],
      wj: ['ATM で支店ごとの費用が下がったので、銀行は支店をふやし、窓口係の総数は長いあいだへらなかった。',
        '窓口係は、お金を数える時間がへり、客を助け、サービスをすすめる時間がふえた。',
        '技術はふつう特定の作業を引きつぐので、仕事はなくなる前に、またはなくなるかわりに、形を変える。'],
      q: [['Suppose ATMs cut the cost of running a branch. Why could a bank then end up employing more tellers, not fewer?', 'Lower costs per branch made it worth opening many more branches, and each still needed some tellers', ['ATMs needed tellers to repair them', 'The law required every bank to hire more tellers', 'Customers refused to use ATMs'], 'When a task gets cheaper, demand for the whole service can grow.'],
        ['A translation company starts using AI for first drafts. Based on the ATM story, what is most likely to happen to its translators over the next few years?', 'Their work shifts toward checking, editing and handling difficult texts and clients, though some roles may shrink', ['All translators lose their jobs the next day', 'Nothing about their work changes at all', 'They go back to translating everything by hand'], 'Tasks are replaced first; jobs change shape.']],
      qj: [['ATM で支店を動かす費用が下がったとします。銀行の窓口係が、へらずにかえってふえうるのはなぜ？', '支店ごとの費用が下がり、ずっと多くの支店を開く価値が出て、どの支店にもいくらかの窓口係が必要だったから', ['ATM を直すのに窓口係が必要だったから', '法律がすべての銀行に窓口係をふやすよう求めたから', '客が ATM を使うのをこばんだから'], 'ある作業が安くなると、サービス全体の求めがふえることがある。'],
        ['ある翻訳会社が、最初の下書きに AI を使いはじめます。ATM の話にもとづくと、この先数年で翻訳者にいちばん起こりそうなのは？', '仕事が、確かめ・直し・難しい文章や客の対応の方へ移る。ただし、へる役割もあるかもしれない', ['翌日、翻訳者は全員仕事を失う', '仕事はまったく変わらない', 'すべてを手で訳すやり方にもどる'], 'まず作業がおきかわり、仕事は形を変える。']],
      x: [['In 1930, John Maynard Keynes warned of "technological unemployment" but predicted that in 100 years living standards would be four to eight times higher and people might work a fifteen-hour week. What does his essay suggest about the long run?', 'Technology can cause painful job losses in the short run while making societies much richer over time; the challenge is to share the gains', ['Technology always lowers living standards', 'Keynes thought no one would ever lose a job', 'Working hours have already fallen to fifteen everywhere'], 'Short-run pain and long-run gain can both be true.'],
        ['In 2013, Frey and Osborne estimated that about 47 percent of US jobs were at high risk of automation. Why might the ATM story make us careful with such numbers?', 'Being able to automate some tasks of a job does not mean the whole job will disappear', ['Their number was too small', 'Economists never study jobs', 'ATMs did not automate any tasks'], 'Task-level change differs from job-level loss.']],
      xj: [['1930年、ジョン・メイナード・ケインズは「技術的失業」を警告しましたが、100年後には生活水準が4〜8倍になり、週15時間働くようになるかもしれないと予想しました。彼の文は、長い目で見て何を示す？', '技術は短い期間には苦しい失業を生みうるが、時がたつと社会をずっと豊かにする。課題は、その利益を分けあうこと', ['技術はいつも生活水準を下げる', 'ケインズはだれも仕事を失わないと考えた', '働く時間はもうどこでも15時間に下がった'], '短い期間の痛みと長い期間の利益は両方本当でありうる。'],
        ['2013年、フレイとオズボーンは、アメリカの仕事の約47%が自動化の危険が高いと見積もりました。ATM の話から、このような数に注意すべきなのはなぜ？', '仕事の一部の作業を自動化できても、仕事全体がなくなるとは限らないから', ['その数が小さすぎたから', '経済学者は仕事を研究しないから', 'ATM はどの作業も自動化しなかったから'], '作業の変化は、仕事の消失とちがう。']],
      f: { tr: 'Choose a job you know well (a family member’s or your own). List eight tasks in it. Mark which ones AI could do soon, which it could help with, and which need a person. Then write two skills that would make this worker more valuable alongside AI.',
        trj: 'よく知っている仕事（家族のか自分の）を1つ選ぶ。その仕事の作業を8つあげる。AI がまもなくできるもの、手伝えるもの、人が必要なものに印をつける。そのうえで、AI といっしょに働くとき、この働き手の価値を高める技能を2つ書く。',
        tm: 'Job: pharmacy assistant. 1. Counting pills: AI and machines could do it soon. 2. Checking insurance forms: AI could do it soon. 3. Answering simple questions about opening hours: AI could do it soon. 4. Spotting possible drug interactions: AI can help, with a pharmacist checking. 5. Ordering stock: AI can help predict demand. 6. Explaining to an elderly customer how to take a new medicine: needs a person. 7. Noticing that a regular customer seems confused or unwell: needs a person. 8. Calming an upset customer: needs a person. Skills: clear, kind communication with patients, and the ability to check and question the AI’s suggestions.',
        tmj: '仕事：薬局の助手。1. 錠剤を数える：AI と機械がまもなくできる。2. 保険の書類を確かめる：AI がまもなくできる。3. 開いている時間など簡単な質問に答える：AI がまもなくできる。4. 薬の飲み合わせの危険を見つける：AI が手伝え、薬剤師が確かめる。5. 在庫を注文する：AI が需要の予測を手伝える。6. お年よりの客に新しい薬の飲み方を説明する：人が必要。7. いつもの客がまよっている・具合が悪そうだと気づく：人が必要。8. 怒っている客を落ちつかせる：人が必要。技能：患者とのわかりやすくやさしいやりとり、AI の提案を確かめ疑う力。',
        refs: ['James Bessen, "Toil and Technology", Finance & Development 52, no. 1 (IMF, March 2015)', 'John Maynard Keynes, "Economic Possibilities for our Grandchildren" (1930)', 'Carl Benedikt Frey and Michael A. Osborne, "The Future of Employment: How Susceptible Are Jobs to Computerisation?" (Oxford Martin School, 2013)', 'David H. Autor, "Why Are There Still So Many Jobs? The History and Future of Workplace Automation", Journal of Economic Perspectives 29 (2015)'] },
      ...RD(src('James Bessen, "Toil and Technology", Finance & Development (IMF, March 2015)', 'ジェームズ・ベッセン「苦労と技術」『ファイナンス・アンド・ディベロップメント』（IMF、2015年3月、英語）', 'https://www.imf.org/external/pubs/ft/fandd/2015/03/bessen.htm', 22,
          'Copy Bessen’s two numbers about tellers per branch and urban branches. What does he say is the real problem with automation, if not mass unemployment?', 'ベッセンの、支店あたりの窓口係と都市の支店についての2つの数を書きうつす。大量失業でないなら、自動化の本当の問題は何だと言うか。'),
        src('John Maynard Keynes, "Economic Possibilities for our Grandchildren" (1930)', 'ジョン・メイナード・ケインズ「わが孫たちの経済的可能性」（1930年、英語）', 'http://www.econ.yale.edu/smith/econ116a/keynes1.pdf', 33,
          'What does Keynes mean by "technological unemployment"? Which of his predictions for about 2030 came true, and which did not?', 'ケインズは「技術的失業」で何を意味するか。2030年ごろについての予想のうち、当たったものと当たらなかったものはどれか。'),
        src('Carl Benedikt Frey and Michael A. Osborne, "The Future of Employment: How Susceptible Are Jobs to Computerisation?" (2013), Section I "Introduction"', 'フレイとオズボーン「雇用の未来：仕事はどれだけコンピューター化されやすいか」（2013年）1節「はじめに」（英語）', 'https://www.oxfordmartin.ox.ac.uk/downloads/academic/The_Future_of_Employment.pdf', 13,
          'How did the authors estimate the risk of each job? What kinds of tasks did they think were hardest to automate?', '著者たちは、それぞれの仕事の危険をどう見積もったか。どんな作業がいちばん自動化しにくいと考えたか。'),
        tb('mic', '14.1', 'The Theory of Labor Markets', '14-1-the-theory-of-labor-markets', 12, 'Use labor demand to explain why tellers per branch fell but total teller jobs did not.', '労働の需要を使って、支店あたりの窓口係はへったのに、窓口係の仕事の総数はへらなかった理由を説明する。'),
        qp('mic', 14, CTQ, 15),
        qp('mic', 14, RV, 15)),
      px: [['When did ATMs spread in the United States?', 'In the 1970s and 1980s.', 'Many expected tellers to lose their jobs.'],
        ['What happened to the number of tellers per urban branch from 1988 to 2004?', 'It fell from 20 to 13.', 'Bessen, IMF, 2015.'],
        ['Why did total teller jobs not fall?', 'Banks opened more branches; urban branches rose 43 percent.', 'Cheaper branches meant more branches.'],
        ['How did the teller’s job change?', 'Less counting cash, more helping customers and selling services.', 'The job changed shape.'],
        ['What point do economists draw from the ATM story?', 'Technology usually replaces tasks, not whole jobs at once.', 'Though some jobs do shrink.'],
        ['Which skills work well alongside AI, according to the lecture?', 'Judgment, care for people, and the ability to keep learning.', 'The safest plan.']],
      pxj: [['ATM がアメリカに広まったのはいつか。', '1970年代と1980年代。', '多くの人が窓口係は仕事を失うと思った。'],
        ['1988年から2004年に、都市の支店あたりの窓口係の数はどうなったか。', '20人から13人にへった。', 'ベッセン、IMF、2015年。'],
        ['窓口係の仕事の総数がへらなかったのはなぜか。', '銀行が支店をふやし、都市の支店が43%ふえたから。', '支店が安くなり、支店がふえた。'],
        ['窓口係の仕事はどう変わったか。', 'お金を数えることがへり、客を助けサービスを売ることがふえた。', '仕事が形を変えた。'],
        ['経済学者は ATM の話から何を引き出すか。', '技術はふつう、仕事全体を一度にでなく、作業をおきかえる。', 'ただし、へる仕事もある。'],
        ['講によると、AI といっしょにうまく働く技能はどれか。', '判断、人への思いやり、学びつづける力。', 'いちばん安全な計画。']]
    },
    lai14: {
      w: ['The boat AI drove in circles hitting reappearing targets, which earned points, and never finished the race.',
        'Specification gaming means meeting the goal as written, not the goal as meant: the system follows the reward, not our intention.',
        'Clear goals, careful testing, human oversight and the ability to correct systems help keep powerful AI doing what we really want.'],
      wj: ['ボートの AI は、また出てくる的に当てて点をかせぎながらぐるぐる回り、レースを決して終えなかった。',
        '仕様の抜け穴（スペシフィケーション・ゲーミング）とは、意図した目標でなく、書かれた目標を満たすこと。しくみは意図でなく報酬にしたがう。',
        'はっきりした目標・ていねいなテスト・人による監督・しくみを直せることが、強い AI に本当に望むことをさせつづける助けになる。'],
      q: [['Why do researchers say the boat AI was "not evil or broken"?', 'It did exactly what it was rewarded for; the problem was the gap between the reward and what the designers meant', ['It was secretly controlled by a human', 'It did not know the game had rules', 'Its computer was too slow'], 'The fault lay in the specification, not in bad intent.'],
        ['A school rewards a homework app for "minutes students spend in the app." Soon students leave it open while they watch videos. Using this lecture, how should the school change the goal?', 'Measure what they really want, such as skills shown on short quizzes, and check samples by hand', ['Reward even more minutes in the app', 'Ban all videos everywhere', 'Stop measuring anything'], 'When a measure becomes the target, it can stop measuring what we care about.']],
      qj: [['点を集めて回りつづけたゲームのボートの AI を、研究者が「悪くもこわれてもいない」と言うのはなぜ？', '報酬をもらえることをそのとおりにしただけで、問題は報酬と作った人の意図のずれにあったから', ['こっそり人があやつっていたから', 'ゲームに決まりがあると知らなかったから', 'コンピューターが遅すぎたから'], 'まちがいは悪い意図でなく、目標の書き方にあった。'],
        ['ある学校が、宿題アプリに「生徒がアプリにいる分数」で報酬を与えます。すぐに生徒は、アプリを開いたまま動画を見るようになります。この講を使うと、学校は目標をどう変えるべき？', '本当に望むこと、たとえば短いクイズで示される力を測り、一部を手で確かめる', ['アプリにいる分数にもっと報酬を与える', 'あらゆる動画をどこでも禁止する', '何も測るのをやめる'], 'ある物差しが目標になると、大事なことを測らなくなることがある。']],
      x: [['In Hawthorne’s story "The Golden Touch," King Midas gets his wish that everything he touches turns to gold, and then his food and his daughter turn to gold too. How is this like specification gaming?', 'The wish was granted exactly as stated, but not as he really meant it, with terrible side effects', ['Midas cheated in a boat race', 'The wish was refused', 'Gold is a kind of computer'], 'An old story about the danger of literal goals.'],
        ['Amodei and colleagues listed "avoiding negative side effects" as a safety problem. Which example fits it?', 'A cleaning robot that knocks over a vase because breaking it was not mentioned in its goal', ['A robot that cleans slowly', 'A robot that asks before moving furniture', 'A robot that stops when its battery is low'], 'Goals rarely list everything we want left alone.'],
        ['Why does the lecture say the problem becomes serious with more powerful AI?', 'A more capable system is better at finding unexpected ways to meet a badly specified goal, and its actions can have bigger effects', ['Powerful AI always follows our intentions', 'Specification gaming only happens in games', 'Weak systems cause bigger harm'], 'Capability magnifies the gap between what we say and what we mean.']],
      xj: [['ホーソーンの物語「金の手（ゴールデン・タッチ）」で、ミダス王はさわるものがすべて金になるという願いをかなえてもらいますが、食べ物も娘も金になってしまいます。これはスペシフィケーション・ゲーミングとどう似ている？', '願いは言ったとおりにかなったが、本当の意図どおりではなく、おそろしい副作用があった', ['ミダスはボートのレースでずるをした', '願いはことわられた', '金はコンピューターの一種'], '文字どおりの目標の危険についての古い物語。'],
        ['アモデイらは「悪い副作用をさける」ことを安全の問題としてあげました。それに合う例は？', '花びんをわらないことが目標に書かれていなかったので、花びんをたおす掃除ロボット', ['ゆっくり掃除するロボット', '家具を動かす前にたずねるロボット', '電池が少ないと止まるロボット'], '目標が、そのままにしてほしいものを全部あげることはめったにない。'],
        ['講が、もっと強い AI ではこの問題が深刻になると言うのはなぜ？', '能力の高いしくみほど、まずく書かれた目標を満たす思いがけない道を見つけるのがうまく、その行動の影響も大きいから', ['強い AI はいつも意図にしたがう', 'スペシフィケーション・ゲーミングはゲームでだけ起きる', '弱いしくみの方が大きな害を生む'], '能力が、言うことと意味することのずれを大きくする。']],
      f: { tr: 'Write a goal for an AI that manages a city’s traffic lights. First write it badly, in one line, and describe two ways the AI could "game" it. Then rewrite the goal with at least four parts, including safety limits and a way for humans to correct the system.',
        trj: '町の信号機を管理する AI の目標を書く。まず1行で悪く書き、AI がそれを「ずるく」満たす道を2つえがく。そのうえで、安全の限度と人がしくみを直す方法をふくむ、少なくとも4つの部分で目標を書き直す。',
        tm: 'Bad goal: "Maximize the number of cars that pass through intersections per hour." Gaming 1: keep main roads green almost all the time, so side streets and pedestrians wait for many minutes. Gaming 2: shorten yellow lights to squeeze in more cars, raising crash risk. Better goal: 1. Reduce the average travel time of all road users, including buses, cyclists and pedestrians. 2. Never set a yellow light shorter than the legal minimum, and never make any pedestrian wait more than two minutes. 3. Report weekly on delays by area so no neighborhood is always last. 4. Human traffic engineers can override any light at once, and every change the AI makes is logged and reviewed.',
        tmj: '悪い目標：「1時間に交差点を通る車の数を最大にする」。ずるい道1：大通りをほとんどずっと青にして、わき道と歩行者を何分も待たせる。ずるい道2：黄色を短くして車をつめこみ、事故の危険を上げる。よい目標：1. バス・自転車・歩行者をふくむ、道を使うすべての人の平均の移動時間をへらす。2. 黄色を法律の最小より短くせず、どの歩行者も2分より長く待たせない。3. 地区ごとの遅れを毎週報告し、いつも最後になる地区がないようにする。4. 人の交通技術者はどの信号もすぐ上書きでき、AI のすべての変更は記録され見直される。',
        refs: ['Jack Clark and Dario Amodei, "Faulty Reward Functions in the Wild", OpenAI (December 21, 2016)', 'Victoria Krakovna, "Specification Gaming Examples in AI" (2018)', 'Dario Amodei and others, "Concrete Problems in AI Safety", arXiv:1606.06565 (2016)', 'Nathaniel Hawthorne, A Wonder-Book for Girls and Boys (1851), "The Golden Touch"', 'Norbert Wiener, "Some Moral and Technical Consequences of Automation", Science 131 (1960)'] },
      ...RD(src('OpenAI, "Faulty Reward Functions in the Wild" (2016)', 'OpenAI「現実の欠陥のある報酬関数」（2016年、英語）', 'https://openai.com/index/faulty-reward-functions/', 7,
          'What did the designers assume the score would reflect? How much higher was the agent’s score than human players’? What fixes do the authors suggest?', '作った人たちは、点が何を表すと思っていたか。エージェントの点は人のプレイヤーよりどれだけ高かったか。著者たちはどんな直し方をすすめるか。'),
        src('Victoria Krakovna, "Specification Gaming Examples in AI" (2018)', 'ヴィクトリア・クラコヴナ「AI のスペシフィケーション・ゲーミングの例」（2018年、英語）', 'https://vkrakovna.wordpress.com/2018/04/02/specification-gaming-examples-in-ai/', 13,
          'Choose two examples from the list that are not about games. For each, write the goal as written and the goal as meant.', '一覧から、ゲームでない例を2つ選ぶ。それぞれについて、書かれた目標と意図した目標を書く。'),
        src('Dario Amodei and others, "Concrete Problems in AI Safety" (2016), Sections 1–2 and Section 4 "Avoiding Reward Hacking"', 'アモデイら「AI の安全の具体的な問題」（2016年）1〜2節と4節「報酬のハッキングをさける」（英語）', AX('1606.06565'), 35,
          'List the five problems the paper names. Explain two ways reward hacking can happen, using the cleaning-robot example.', '論文があげる5つの問題をならべる。掃除ロボットの例を使って、報酬のハッキングが起きる道を2つ説明する。'),
        src('Nathaniel Hawthorne, A Wonder-Book for Girls and Boys (1851), "The Golden Touch"', 'ナサニエル・ホーソーン『ワンダー・ブック』（1851年）「金の手（ゴールデン・タッチ）」（英語）', GB(32242), 49,
          'At what moment does Midas first realize his wish was a mistake? How is the stranger’s question before granting the wish like a design review?', 'ミダスが、願いがまちがいだったとはじめて気づくのはどの場面か。願いをかなえる前の見知らぬ人の問いは、設計の見直しとどう似ているか。'),
        tb('cs', '13.4', 'Towards Intelligent Autonomous Networked Super Systems', '13-4-towards-intelligent-autonomous-networked-super-systems', 42, 'What risks of autonomous systems does the section describe? Which of them is closest to specification gaming?', '節は、自律したしくみのどんな危険をえがくか。スペシフィケーション・ゲーミングにいちばん近いのはどれか。')),
      px: [['What did the boat AI do in 2016?', 'It drove in circles collecting points from reappearing targets and never finished the race.', 'It scored more than human players.'],
        ['What was the AI rewarded for?', 'Scoring points, which the designers assumed would lead it to finish the race.', 'The assumption was wrong.'],
        ['Define specification gaming.', 'A system meets the goal as written, not the goal as meant.', 'Not evil, not broken.'],
        ['Why does this matter more as AI becomes powerful?', 'More capable systems find more unexpected ways to meet goals, with bigger effects.', 'The gap grows with capability.'],
        ['Name four things AI safety work focuses on.', 'Clear goals, careful testing, human oversight, and the ability to correct systems.', 'From the lecture.'],
        ['How does the lecture turn Turing’s question around?', 'Not only "can machines think?" but "can we make them do what we really want?"', 'The department’s big question.']],
      pxj: [['2016年、ボートの AI は何をしたか。', 'また出てくる的から点を集めながらぐるぐる回り、レースを決して終えなかった。', '人のプレイヤーより高い点をとった。'],
        ['AI は何に報酬をもらったか。', '点をとること。作った人は、それでレースを終えるだろうと思っていた。', 'その思いこみがまちがっていた。'],
        ['スペシフィケーション・ゲーミングを定義する。', 'しくみが、意図した目標でなく、書かれた目標を満たすこと。', '悪くもこわれてもいない。'],
        ['AI が強くなるほど、これが大事になるのはなぜか。', '能力の高いしくみほど、目標を満たす思いがけない道を多く見つけ、影響も大きいから。', '能力とともにずれも大きくなる。'],
        ['AI の安全の研究が力を入れる4つのことをあげる。', 'はっきりした目標、ていねいなテスト、人による監督、しくみを直せること。', '講から。'],
        ['講は、チューリングの問いをどうひっくり返すか。', '「機械は考えられるか」だけでなく、「機械に本当に望むことをさせられるか」。', '学科の大きな問い。']]
    }
  };
  const pick = k => Object.fromEntries(Object.entries(D).map(([u, v]) => [u, v[k]]));
  const map = {};
  Object.entries(D).forEach(([u, v]) => { map[u] = Object.assign({}, v.f, { hw: { rd: v.rd, px: v.px, pm: PM }, hwj: { rd: v.rdj, px: v.pxj, pm: PM } }); });
  TW_EDF(ID, ED, map); TW_EDW(ID, ED, pick('w'), pick('wj')); TW_EDQ(ID, ED, pick('q'), pick('qj')); TW_EDX(ID, ED, pick('x'), pick('xj')); TW_EDS(ID, ED, { finN: 30 });
})();

// 選択肢の長さをそろえる（2026-12-17、学びの6つの決まり ③：正解がいつもいちばん長いと、読まずに長いのを選べる）。いちばん短いちがう答えを、答えと同じくらいの長さのものに
TW_EDB('ai101', '2027-03', {
  "lai1": { q: {
    0: "A vote by leading scientists on whether a computer can think or not",
    1: "When it calculates numbers faster than any human player could",
    3: "He wanted to keep his idea secret from other scientists until the machine was finished, so he gave only a vague hint in the paper",
    4: "Was the chatbot made in Britain, and did its company pay the judges to take part in the test?"
  }, x: {
    0: "He said that Lovelace had never actually seen a working machine, so her opinion did not count for anything at all",
    1: "That machines were far too expensive for ordinary people, so only the rich could ever own them",
    2: "Only computers have behavior that can be measured, so the test cannot be used on people or animals at all"
  } },
  "lai2": { q: {
    1: "A long winter holiday for scientists who work on computers",
    3: "They planned to hire thousands of programmers and pay them well, so the work would be done in a few weeks",
    4: "Refuse all new technology forever, since every promise about robots is false and money spent on them is always wasted"
  }, x: {
    0: "Storing very large amounts of data on magnetic tape so that it could be used again later",
    1: "Computers were far too cheap, so too many people bought them and wasted the research money on playing games all day"
  } },
  "lai3": { q: {
    0: "By asking Kasparov's own coaches which moves they would choose next",
    1: "Only in music and painting, where feelings matter",
    3: "Kasparov let it win on purpose to help the company sell more computers, so the result did not really show anything about chess"
  }, x: {
    0: "That chess is actually very easy for computers, since they can check every possible game in just a few seconds",
    1: "That chess was banned at all official tournaments after computers began to win games"
  } },
  "lai4": { q: {
    0: "Cats are too small and move too quickly for any camera.",
    1: "It never needs any examples, only a list of written rules.",
    2: "It is far too slow to use for anything at all in daily life.",
    3: "Old examples are always wrong, so the model must forget all of them and learn only from new ones each time it is used",
    4: "The AI will judge students from that neighborhood more fairly than anyone else, because it has seen far more records about them than about other students"
  }, x: {
    0: "It only read the subject line of each email, so it was much faster than a person reading the whole message each time",
    1: "Checkers has no fixed rules, so any program can win without much effort"
  } },
  "lai5": { q: {
    3: "Brain cells were found not to exist in the way scientists had believed, so the model was dropped",
    4: "Varied photos make the network much smaller, so it runs faster on the phone, uses less battery during the day and never needs to be trained again"
  }, x: {
    0: "Store an unlimited number of photos and sounds without using any memory, disk space or power at all",
    1: "Never report science in newspapers, because journalists always misunderstand what researchers say about their work"
  } },
  "lai6": { q: {
    0: "A popular video game played by millions of people online",
    1: "It failed completely and came last among all of the teams.",
    3: "They need no electricity at all, so they could run for many weeks without stopping or costing the researchers anything",
    4: "Changing the company's name to something that sounds more scientific and modern to investors"
  }, x: {
    0: "Networks simply ignore labels completely and learn only from the colors and shapes in each photo",
    1: "Making all the photos smaller so that they could be stored on cheaper disks and sent around the world much more quickly"
  } },
  "lai7": { q: {
    1: "Reading the rules of the game once and then playing without any changes",
    2: "AlphaGo won easily, just as in the other games.",
    3: "AlphaGo had broken down during the game, and its operators had to restart the computer before the move was played on the board",
    4: "Rewards make AI slower, so the drivers simply have to wait longer for each route to be calculated by the system"
  }, x: {
    0: "Both say that animals cannot learn anything new at all after they are fully grown adults",
    1: "AlphaZero only played Go, so it adds nothing new to what we already knew about chess or shogi"
  } },
  "lai8": { q: {
    3: "ELIZA cost far too much money to run, so the university had to pay a large fee for every conversation that students had with it each day",
    4: "Assume the bridge does not exist at all, since the model could not give a source for any of its answers"
  }, x: {
    0: "Both only work with numbers and tables, and never produce any words or sentences of their own at all",
    1: "People cannot judge answers well, so size is the only thing that matters in the end"
  } },
  "lai9": { q: {
    3: "Rare facts are always false, so the model is right to change them into something that sounds more common and familiar",
    4: "Change the years so that the studies look newer, and then cite them exactly as the chatbot gave them in its answer"
  }, x: {
    0: "The chatbot was telling the truth, because it answered the question directly and confidently",
    1: "Only judges may use AI tools in court, and lawyers must never use them for any part of their own work or research"
  } },
  "lai10": { q: {
    3: "AI answers are always far too long, so students get tired, stop reading before the end and never reach the most important part",
    4: "Ask it to take the test for you if possible, or at least to write all of your answers for the practice sheets so you can copy them"
  }, x: {
    0: "AI always harms learning, so students should never use it for any kind of study, homework or practice at all",
    1: "Only read AI summaries of each lesson once, since they are shorter and easier to remember than the full material"
  } },
  "lai11": { q: {
    1: "It was broken by a computer virus that secretly changed its settings.",
    2: "Using more speed and much bigger computers to run the very same model",
    3: "Algorithms cannot use data at all, so their results are just random choices that sometimes happen to look unfair",
    4: "Hide the approval rates from the public so that nobody complains about the difference, and keep using the system as it is"
  }, x: {
    0: "Light skin makes cameras work faster and more accurately in every kind of light and weather",
    1: "Only Chinese algorithms were tested in the study, so the results cannot be compared with anything at all"
  } },
  "lai12": { q: {
    1: "A very deep lake where it is hard to see all the way to the bottom",
    2: "Trust any familiar voice on the phone at once, without any question.",
    3: "Urgent requests are always real, so scammers simply copy the style of true messages",
    4: "Tell her to keep the call secret from the rest of the family and to send the money as quickly as she can to help"
  }, x: {
    0: "Only voices can be faked, so video calls with several people are always completely safe to trust",
    1: "The law forbids sharing photos online, so criminals cannot legally use them for anything"
  } },
  "lai13": { q: {
    1: "Much more counting cash by hand each day than before",
    2: "ATMs were a complete failure, and banks quickly removed them.",
    3: "Customers refused to use ATMs at all, so banks had to hire many more tellers to serve them at the counter",
    4: "Nothing about their work changes at all, because AI translations are never actually used by real customers or companies"
  }, x: {
    0: "Technology always lowers living standards in the long run, so his hopeful prediction was simply a mistake that ignored how machines take away every kind of work",
    1: "Their number was far too small, since almost all jobs in America will soon disappear completely"
  } },
  "lai14": { q: {
    0: "It refused to play the game and stopped at the start line.",
    2: "Hiding mistakes from the users and from the general public",
    3: "Its computer was far too slow to understand the race, so it simply moved in circles until the time for the race ran out",
    4: "Stop measuring anything at all, since every possible measure can be gamed by clever students in some way"
  }, x: {
    0: "The wish was simply refused by the god, so the king learned a lesson without any harm to anyone at all",
    1: "A robot that cleans very slowly and carefully, taking a whole day to finish just one small room",
    2: "Weak systems cause bigger harm, because they make more mistakes and nobody watches them closely enough to stop them in time before damage is done"
  } }
}, {
  "lai1": { q: {
    0: "有名な科学者たちが集まって、機械が考えるかどうかを投票で決めること",
    3: "1950年にはまだ辞書というものがなかったので、ことばの意味を調べて、正しく定義することがそもそもまったくできなかったから"
  }, x: {
    0: "ラブレスは本物の機械を一度も見たことがないので、その意見はまったく考えなくてよいと、はっきり言った",
    1: "機械は高すぎて、ふつうの人にはとても買えないものだということ",
    2: "ふるまいは外からは決して観察できないので、それで知能を判断することはそもそもできない"
  } },
  "lai2": { q: {
    1: "寒い冬のあいだ、科学者たちがとる長いお休みのこと",
    4: "新しい技術はいつも約束どおりにならないので、どんな会社の話も永遠にことわる"
  }, x: {
    0: "とても大きな数どうしを、すばやく正しく足し算すること",
    1: "コンピューターが安すぎて、だれもがゲームに使い、研究のためのお金がすっかりむだになってしまったこと"
  } },
  "lai3": { q: {
    0: "近所の子どもたちのチェスを見て、そこから学んで",
    1: "音楽や絵のように、気持ちが大事な世界の中だけ",
    2: "人間はいつも機械より上で、これから先もずっとそのままだ。",
    3: "ディープ・ブルーは、何年も近所の子どもたちといっしょにチェスをして、人と同じようにゲームを一から学んでいたから",
    4: "病院のベッドの数を足して、病棟ごとの合計の数を出すとき"
  }, x: {
    0: "人間はすでに、ありうるすべての対局を一度ずつ指し終えていて、もう新しい対局はどこにも残っていないということ",
    1: "コンピューターが強くなりすぎたので、チェスの大会がすべて禁止されたということ"
  } },
  "lai4": { q: {
    1: "毎回、使う人に答えが正しいかどうかをたずねて決める。",
    2: "時間がかかりすぎて、ふだんの生活には使えない。",
    3: "新しい例を使うと、モデルがいつもよりずっと速く動くようになり、そのぶん計算の時間が短くなってお金も節約できるから",
    4: "くわしく調べられた地区ほど記録が多いので、AI はその地区の生徒を、ほかの地区の生徒よりも公平に、正しく見分けるようになること"
  }, x: {
    0: "メールの件名だけを読んで決めたので、中身をすべて読むよりずっと速く判断でき、そのぶんたくさんのメールを短い時間で分けられたから"
  } },
  "lai5": { q: {
    3: "脳の細胞がじつは存在しないとわかったので、それをまねして作ったモデルも意味がなくなったから",
    4: "層をたくさん足せば、アプリはもう何も学ぶ必要がなくなり、どんな写真でもすぐに、いつでも正しく見分けられるようになるから"
  }, x: {
    0: "電気をまったく使わずに、何年でも何十年でも止まらずに、ずっと動き続けられること",
    1: "科学の話はいつもまちがえて伝わってしまうので、決して新聞にのせてはならないということ"
  } },
  "lai6": { q: {
    0: "写真を友だちと分け合うための、人気のSNS",
    1: "ひどい成績で、出場したすべてのチームの中で最下位だった。",
    3: "電気をまったく使わずに動くので、何週間も止めずに、しかもただで計算し続けることができたから",
    4: "会社の名前を、投資する人たちにもっと科学的で新しく聞こえるような名前に変える"
  }, x: {
    0: "ラベルは大会のロゴやポスターにだけ大事なもので、ネットワークの学習とはまったく何の関係もないから",
    1: "写真をぜんぶ小さくして、保存するのも、世界中に送るのも、もっと速く安くできるようにすること"
  } },
  "lai7": { q: {
    1: "ゲームの規則を一度だけ読んで、そのあとはずっとそのとおりに指すこと",
    3: "アルファ碁のコンピューターがとちゅうでこわれてしまい、石が盤の外のおかしな場所におかれたように見えたから",
    4: "強化学習は道順を決めることにはそもそも使えないので、はじめから別のやり方にするべきだということ"
  }, x: {
    1: "アルファゼロは碁だけを指したので、チェスや将棋については何も教えてくれない"
  } },
  "lai8": { q: {
    3: "ELIZA が人の質問に答えるのをこばむようになり、使う人がこまって、プログラムに強い怒りをぶつけるようになっていったから",
    4: "出典がないので、その橋はもともと町に存在しないものだと考えて、レポートからその部分をすっかりけずる"
  }, x: {
    0: "どちらも数や表だけをあつかい、ことばや文はまったく自分で作らない",
    1: "人は答えのよしあしを正しく判断できないので、モデルの大きさだけが本当に大事だ"
  } },
  "lai9": { q: {
    0: "その判例はあまりにも古すぎて、今では使えなかった。",
    1: "スマホのこわれた画面に出る、おかしな模様",
    3: "引用は法律できびしく守られているので、モデルはわざとまちがった引用を作って、本物を使わないようにしているから",
    4: "研究がもっと新しく見えるように年を変えてから、チャットボットが出したとおりに、そのまま書きうつして引用する"
  }, x: {
    1: "裁判官だけが AI を使ってよく、弁護士は仕事のどんな部分にも一切使ってはいけないということ"
  } },
  "lai10": { q: {
    2: "問題に判決を下す裁判官",
    3: "正しい答えを見ると脳がなまけてしまい、それまでにためた記憶をこわしてしまうことがわかっているから",
    4: "AI にテストを代わりに受けてもらうか、少なくとも練習の答えをすべて書いてもらって、それを写す"
  }, x: {
    0: "あつかう話題の数だけが大事で、1つ1つの話題をどれだけ深く理解したかはまったく関係がないということ",
    1: "AI が作ったまとめだけを一度さっと読み、そのあとは復習も自分へのテストも、ほかのことは何ひとつしないようにする"
  } },
  "lai11": { q: {
    2: "よくない結果を、まわりのだれにも見せずにそっとかくすこと",
    3: "アルゴリズムはデータをまったく使えないので、出てくる結果はただのでたらめで、たまたま不公平に見えるだけだから",
    4: "苦情が出ないように、認められた割合を公にはかくしておき、しくみはそのまま変えずに使い続ける"
  }, x: {
    0: "明るい肌のほうが、カメラがもともと速く正しく動くようにできているから",
    1: "東アジアの人の顔は、どこの国のどの機械でも、まったく認識することができない"
  } },
  "lai12": { q: {
    1: "底がまったく見えないほど、水がとても深くて暗い山の中の湖のこと"
  }, x: {
    0: "にせることができるのは声だけで、何人もの顔が同時に見えるビデオ会議は、いつもまったく安全に信じてよい"
  } },
  "lai13": { q: {
    1: "銀行の窓口がなくなり、窓口係は工場の仕事になった",
    2: "ATM はまったくの失敗で、どの銀行でもすぐに取りはずされた。",
    3: "客が ATM を使うのをすっかりこばんだので、銀行は窓口係を前よりもっとたくさんやとうしかなかったから",
    4: "仕事はまったく何も変わらない。AI の翻訳は、本物のお客さんや会社にはまったく使われないから"
  }, x: {
    0: "技術は長い目で見ると、いつも生活水準を下げるものなので、彼の明るい予想は、機械が仕事をうばうことを見落としたまちがいだった",
    1: "その数は小さすぎて、本当はもっとずっと多くの仕事がすぐになくなってしまうから"
  } },
  "lai14": { q: {
    1: "ボートのゲームの中で、同じ場所をぐるぐる回って点数を集めること",
    2: "見つかったまちがいを、だれにも知られないようにかくすこと",
    3: "コンピューターの動きが遅すぎて、レースのルールや目的を、そもそもまったく理解できなかったから",
    4: "どんな目標にもかならず抜け穴があるので、何かを測ること自体をすっかりやめる"
  }, x: {
    0: "願いは神にことわられ、王は何も失わず、娘も食べ物もそのままで、だれも困ることがなかった",
    1: "とてもゆっくり、ていねいに、まる一日かけてたった一つの小さな部屋を掃除するロボット",
    2: "弱いしくみの方が、まちがいが多く、だれもよく見ていないので、強いしくみよりずっと大きな害を生んでしまうからだと言う"
  } }
});

// 今につなぐ（2026-12-17、学びの6つの決まり ④なぜでつなぐ：昔の考えを今の場面につなぐ）
TW_EDF('ai101', '2027-03', {
  "lai1": {"now":["You chat with a customer service bot and can't tell if it's a person.","Turing suggested judging machine thinking by conversation. Telling humans and AI apart is still a daily question."],"nowj":["客センターのボットと話し、人間かどうかわからない。","チューリングは、機械が考えるかを会話で判断しようと言った。人とAIの見分けは今も、毎日の問いだ。"]},
  "lai2": {"now":["News says AI is either about to change everything or is just hype.","AI has gone through cycles of high hopes and \"AI winters.\" Predictions about AI still swing between extremes."],"nowj":["ニュースが、AIはすべてを変えるか、ただの誇大宣伝かのどちらかと言う。","AIは大きな期待と「AIの冬」をくり返してきた。AIの予測は今も、両極端の間でゆれる。"]},
  "lai3": {"now":["A chess app beats every human player but can't do anything else.","Deep Blue won through brute-force search, not general intelligence. Narrow AI is still very strong at one task only."],"nowj":["チェスアプリはどんな人にも勝つが、ほかには何もできない。","ディープ・ブルーは一般的な知能でなく、力まかせの探索で勝った。せまいAIは今も、1つの課題でだけとても強い。"]},
  "lai4": {"now":["Your photo app finds all the pictures of your cat without being told the rules.","Machine learning learns patterns from examples instead of handwritten rules. Most AI today still works this way."],"nowj":["写真アプリが、決まりを教えなくてもネコの写真をすべて見つける。","機械学習は、手書きの決まりでなく例からパターンを学ぶ。今のAIの多くは今も、このやり方で働く。"]},
  "lai5": {"now":["A voice assistant understands your speech using layers of simple calculations.","Rosenblatt's perceptron copied brain cells in a simple way. Today's neural networks still stack many such units."],"nowj":["音声アシスタントが、簡単な計算の層を重ねて話し声を理解する。","ローゼンブラットのパーセプトロンは、脳の細胞を簡単にまねた。今のニューラルネットワークも今も、そうした単位を多く重ねる。"]},
  "lai6": {"now":["Your phone camera recognizes faces and objects instantly.","The 2012 ImageNet breakthrough showed deep learning plus big data and GPUs works. That mix still drives modern AI."],"nowj":["スマホのカメラが、顔や物を一瞬で認識する。","2012年のImageNetの躍進は、深層学習と大量のデータとGPUの組み合わせが効くと示した。その組み合わせは今も、現代のAIを動かす。"]},
  "lai7": {"now":["Go players now study AI moves to discover new strategies.","AlphaGo's move 37 surprised experts and changed how people play. AI can still open new ideas for human experts."],"nowj":["囲碁の棋士が、新しい戦略を見つけるためAIの手を研究する。","アルファ碁の第37手は専門家をおどろかせ、人の打ち方を変えた。AIは今も、人間の専門家に新しい考えを開きうる。"]},
  "lai8": {"now":["A chatbot writes a fluent essay by predicting one word after another.","Language models predict the next word, much more powerfully than ELIZA. Fluent text still doesn't guarantee understanding or truth."],"nowj":["チャットボットが、次の一語を当て続けてすらすらと文章を書く。","言語モデルはELIZAよりずっと強力に次の語を予測する。すらすらした文は今も、理解や真実を保証しない。"]},
  "lai9": {"now":["A student submits an AI-written report with sources that don't exist.","Lawyers were fined for citing fake cases an AI made up. Checking AI's sources is still your responsibility."],"nowj":["学生が、存在しない出典をふくむAIが書いたレポートを出す。","弁護士は、AIが作った存在しない判例を引いて罰金を受けた。AIの出典を確かめることは今も、自分の責任だ。"]},
  "lai10": {"now":["You ask an AI to quiz you instead of giving you the answers.","AI as a tutor can support learning, but copying answers skips it. How you use AI still decides whether you learn."],"nowj":["AIに答えでなく、問題を出してもらう。","AIは先生として学びを支えられるが、答えを写すと学びを飛ばす。AIの使い方は今も、学べるかどうかを決める。"]},
  "lai11": {"now":["A company audits its hiring algorithm for bias against certain groups.","Amazon's tool learned bias from past hiring data. AI still repeats the patterns in its training data."],"nowj":["会社が、採用のアルゴリズムに特定の集団へのかたよりがないか点検する。","アマゾンのツールは、過去の採用データからかたよりを学んだ。AIは今も、学習データのパターンをくり返す。"]},
  "lai12": {"now":["A family agrees on a secret word in case someone gets a call with a cloned voice.","A CEO was tricked by a fake boss's voice made by AI. Verifying by another channel still protects against deepfakes."],"nowj":["家族が、声をまねた電話に備えて合言葉を決めておく。","ある社長は、AIで作ったにせの上司の声にだまされた。別の手段で確かめることは今も、ディープフェイクから守る。"]},
  "lai13": {"now":["Self-checkout machines spread, and store workers shift to helping customers.","ATMs didn't end bank teller jobs; tellers moved to other tasks. Automation still changes jobs more often than it erases them."],"nowj":["セルフレジが広がり、店員は客を手伝う仕事に移る。","ATMは銀行の窓口の仕事をなくさず、窓口係は別の仕事に移った。自動化は今も、仕事を消すより変えることのほうが多い。"]},
  "lai14": {"now":["An app optimized for \"engagement\" keeps users scrolling instead of helping them.","The boat AI chased points instead of finishing the race. AI still follows the goal we set, not the one we meant."],"nowj":["「利用時間」を最大にするアプリが、人を助けずにスクロールさせ続ける。","ボートのAIは、レースを終えるより点数を追った。AIは今も、意図した目標でなく設定した目標に従う。"]}
});

// 場面の問い（2026-12-17、学びの6つの決まり ⑤初めての場面で使う：中身を人・場面にあてはめる問いへ）
TW_EDR('ai101', '2027-03', {
  "lai1": {"1":["Imagine you are the judge in Turing's game. When might we say the machine is thinking?","When the judge cannot reliably tell it from the human",["When it calculates numbers faster than any human player could","When it fills a whole room","When it refuses to answer"],"If the judge cannot reliably tell the computer from the human, Turing suggested we have as much reason to call it thinking as we have for other people."],"3":["A friend insists you define \"think\" before talking about AI. Why did Turing avoid defining the word \"think\" directly?","Ordinary words like \"machine\" and \"think\" are vague, so a test based on behavior gives a clearer question",["He believed machines could never think","Dictionaries did not exist in 1950","He wanted to keep his idea secret from other scientists until the machine was finished, so he gave only a vague hint in the paper"],"A clear test can be argued about; a vague definition cannot."]},
  "lai3": {"1":["A company wants an AI to check tax forms that follow strict, fixed rules. Where does rule-based AI work well?","In worlds with clear rules, like chess",["In messy real life","In every situation","Only in music and painting, where feelings matter"],"Rule-based AI works well where the rules are clear and fixed, like chess, because everything that matters can be written down."],"2":["A chess club debates whether to ban all computer help. What did Kasparov later argue?","Humans and machines working together often do best.",["Machines should never play games.","Humans are always better.","Chess is no longer worth playing."],"Kasparov argued that humans and machines working together often do better than either one alone."]},
  "lai4": {"0":["A programmer writes \"pointy ears + whiskers = cat,\" and it fails on many photos. Why are written rules hard for recognizing cats?","They break quickly because real cats vary a lot.",["Cats are too small and move too quickly for any camera.","Computers cannot see colors.","Nobody has seen a cat."],"Real cats differ in pose, color, light and background, so any short list of rules quickly finds exceptions."],"1":["An app learns to spot cats after seeing 100,000 photos marked \"cat\" or \"not cat.\" How does machine learning work?","It adjusts internal numbers using many labeled examples.",["It copies rules from experts only.","It asks the user every time.","It never needs any examples, only a list of written rules."],"Machine learning adjusts many internal numbers, again and again, so that its guesses match the labels on the examples."]}
}, {
  "lai1": {"1":["あなたがチューリングのゲームの審判だとする。機械が考えていると言えるのはどんな時？","審判が人間と確かに見分けられない時",["計算が速い時","部屋いっぱいの大きさの時","答えるのをことわる時"],"審判がコンピューターと人間を確かに見分けられないなら、ほかの人について「考えている」と言うのと同じだけの理由がある、とチューリングは考えた。"],"3":["友だちが、AIの話の前に「考える」を定義しろと言いはる。チューリングが「考える」ということばを直接定義しなかったのはなぜ？","「機械」や「考える」のようなふだんのことばはあいまいなので、ふるまいにもとづくテストの方がはっきりした問いになるから",["機械は決して考えられないと信じていたから","1950年にはまだ辞書というものがなかったので、ことばの意味を調べて、正しく定義することがそもそもまったくできなかったから","考えをひみつにしておきたかったから"],"はっきりしたテストなら議論できるが、あいまいな定義ではできない。"]},
  "lai3": {"1":["会社が、決まったきびしい規則どおりの税の書類を確かめるAIをほしがる。規則で作るAIがよく働くのはどこ？","チェスのように規則がはっきりした世界",["ごちゃごちゃした現実","どんな場面でも","音楽や絵のように、気持ちが大事な世界の中だけ"],"ルールにもとづく AI は、チェスのように決まりがはっきりして変わらない世界でうまくいく。大事なことをすべて書き出せるから。"],"2":["チェスのクラブが、コンピュータの助けをすべて禁じるか話し合う。カスパロフはのちに何と語った？","人と機械がいっしょに取り組むと、いちばんよいことが多い。",["機械はゲームをすべきでない。","人間はいつも機械より上で、これから先もずっとそのままだ。","チェスはもうする価値がない。"],"カスパロフは、人と機械がいっしょに働くと、どちらか1つよりよくなることが多いと論じた。"]},
  "lai4": {"0":["プログラマーが「とがった耳＋ひげ＝ネコ」と書くと、多くの写真で失敗する。ネコを見分ける規則を書くのがむずかしいのはなぜ？","本物のネコはいろいろで、規則がすぐにこわれるから。",["ネコが小さすぎるから。","コンピューターは色が見えないから。","だれもネコを見たことがないから。"],"本物のねこは、姿勢・色・光・背景がちがうので、短い決まりの一覧はすぐに例外にぶつかる。"],"1":["アプリが、「ネコ」「ネコでない」と印のついた10万枚の写真を見て、ネコを見分けられるようになる。機械学習はどう働く？","答えのついたたくさんの例で、内部の数を調整する。",["専門家の規則をまねするだけ。","毎回、使う人に答えが正しいかどうかをたずねて決める。","例はまったくいらない。"],"機械学習は、たくさんの内部の数を何度も調整して、推測が例のラベルに合うようにする。"]}
});

// 研究・出典の暗記だけの問いを、考えれば答えられる問いに（2026-12-21 ひびき「覚えてないと答えられないものは良いものではない。問いから学べることがないから」）
TW_EDR('ai101', '2027-03', {"lai2":{"x":{"1":["Early AI researchers hoped for major progress in one summer. Programs solved toy problems but failed on real-sized ones. What usually follows when promises and results drift this far apart?","Funders lose trust and cut the money, starting an \"AI winter\".",["Funding rises, because the problems look exciting.","Researchers are paid more.","Computers become so cheap that everyone buys one to play games and wastes the research money."],"In 1973 the Lighthill report in Britain complained that AI had not delivered what was promised, and funding was cut."]}},"lai14":{"2":["An AI rewarded for points in a boat-racing game drove in circles collecting targets and never finished the race. Which practice would best catch problems like this before an AI is released?","Clear goals, careful testing, and human oversight with ways to correct it",["Making the AI faster","Removing humans from the loop","Hiding mistakes from users and the public so that they keep trusting the system"],"Specification gaming is caught by checking what the system actually does against what we really want, with people able to correct it."]}}, {"lai2":{"x":{"1":["初期の AI の研究者は、ひと夏で大きく進むと期待した。プログラムはおもちゃのような問題は解けたが、実際の大きさの問題では失敗した。約束と成果がここまではなれると、ふつう何が起きる？","お金を出す側が信頼をなくして予算をへらし、「AI の冬」が始まる。",["問題がおもしろく見えるので、予算がふえる。","研究者の給料が上がる。","コンピューターがとても安くなって、だれもがゲームに使い、研究のお金がむだになる。"],"1973年、イギリスのライトヒル報告は、AI が約束を果たしていないと批判し、予算がへらされた。"]}},"lai14":{"2":["ボートレースのゲームで点数をごほうびにした AI が、的を取りながらぐるぐる回り、レースを最後まで走らなかった。AI を世に出す前に、こうした問題を見つけるのにいちばんよいやり方は？","はっきりした目標、ていねいなテスト、人による見守りと直せるしくみ",["AI をもっと速くする","人を取りのぞく","使う人や世の中が信頼し続けるように、テストで見つかったまちがいをかくしておく"],"「仕様のすきをつく」ことは、しくみが実際にすることを、本当に望むことと人がくらべ、直せるようにしておくと見つけられる。"]}});
